export const id = 73;
export const ids = [73];
export const modules = {
  43828: () => {
    ! function() {
      function UU(pU) {
        return (UU = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
          return typeof UU
        } : function(UU) {
          return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
        })(pU)
      }

      function pU(pU, aU, EU) {
        return (aU = function(pU) {
          var aU = function(pU) {
            if ("object" != UU(pU) || !pU) return pU;
            var aU = pU[Symbol.toPrimitive];
            if (void 0 !== aU) {
              var EU = aU.call(pU, "string");
              if ("object" != UU(EU)) return EU;
              throw new TypeError("@@toPrimitive must return a primitive value.")
            }
            return String(pU)
          }(pU);
          return "symbol" == UU(aU) ? aU : aU + ""
        }(aU)) in pU ? Object.defineProperty(pU, aU, {
          value: EU,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : pU[aU] = EU, pU
      }

      function aU(UU, pU) {
        var aU = Object.keys(UU);
        if (Object.getOwnPropertySymbols) {
          var EU = Object.getOwnPropertySymbols(UU);
          pU && (EU = EU.filter((function(pU) {
            return Object.getOwnPropertyDescriptor(UU, pU).enumerable
          }))), aU.push.apply(aU, EU)
        }
        return aU
      }

      function EU(UU) {
        for (var EU = 1; arguments.length > EU; EU++) {
          var cU = null != arguments[EU] ? arguments[EU] : {};
          EU % 2 ? aU(Object(cU), !0).forEach((function(aU) {
            pU(UU, aU, cU[aU])
          })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(UU, Object.getOwnPropertyDescriptors(cU)) : aU(Object(cU)).forEach((function(pU) {
            Object.defineProperty(UU, pU, Object.getOwnPropertyDescriptor(cU, pU))
          }))
        }
        return UU
      }

      function cU(UU, pU, aU, EU, cU, XU, dU) {
        try {
          var HU = UU[XU](dU),
            sU = HU.value
        } catch (UU) {
          return void aU(UU)
        }
        HU.done ? pU(sU) : Promise.resolve(sU).then(EU, cU)
      }

      function XU(UU) {
        return function() {
          var pU = this,
            aU = arguments;
          return new Promise((function(EU, XU) {
            var dU = UU.apply(pU, aU);

            function HU(UU) {
              cU(dU, EU, XU, HU, sU, "next", UU)
            }

            function sU(UU) {
              cU(dU, EU, XU, HU, sU, "throw", UU)
            }
            HU(void 0)
          }))
        }
      }
      const dU = ["type"];
      var HU = function(UU) {
          return UU[UU.DomContentLoaded = 0] = "DomContentLoaded", UU[UU.Load = 1] = "Load", UU[UU.FullSnapshot = 2] = "FullSnapshot", UU[UU.IncrementalSnapshot = 3] = "IncrementalSnapshot", UU[UU.Meta = 4] = "Meta", UU[UU.Custom = 5] = "Custom", UU[UU.Plugin = 6] = "Plugin", UU
        }({}),
        sU = function(UU) {
          return UU[UU.Mutation = 0] = "Mutation", UU[UU.MouseMove = 1] = "MouseMove", UU[UU.MouseInteraction = 2] = "MouseInteraction", UU[UU.Scroll = 3] = "Scroll", UU[UU.ViewportResize = 4] = "ViewportResize", UU[UU.Input = 5] = "Input", UU[UU.TouchMove = 6] = "TouchMove", UU[UU.MediaInteraction = 7] = "MediaInteraction", UU[UU.StyleSheetRule = 8] = "StyleSheetRule", UU[UU.CanvasMutation = 9] = "CanvasMutation", UU[UU.Font = 10] = "Font", UU[UU.Log = 11] = "Log", UU[UU.Drag = 12] = "Drag", UU[UU.StyleDeclaration = 13] = "StyleDeclaration", UU[UU.Selection = 14] = "Selection", UU[UU.AdoptedStyleSheet = 15] = "AdoptedStyleSheet", UU[UU.CustomElement = 16] = "CustomElement", UU
        }({}),
        hU = function(UU) {
          return UU[UU.MouseUp = 0] = "MouseUp", UU[UU.MouseDown = 1] = "MouseDown", UU[UU.Click = 2] = "Click", UU[UU.ContextMenu = 3] = "ContextMenu", UU[UU.DblClick = 4] = "DblClick", UU[UU.Focus = 5] = "Focus", UU[UU.Blur = 6] = "Blur", UU[UU.TouchStart = 7] = "TouchStart", UU[UU.TouchMove_Departed = 8] = "TouchMove_Departed", UU[UU.TouchEnd = 9] = "TouchEnd", UU[UU.TouchCancel = 10] = "TouchCancel", UU
        }({}),
        DU = function(UU) {
          return UU[UU.Mouse = 0] = "Mouse", UU[UU.Pen = 1] = "Pen", UU[UU.Touch = 2] = "Touch", UU
        }({}),
        vU = function(UU) {
          return UU[UU["2D"] = 0] = "2D", UU[UU.WebGL = 1] = "WebGL", UU[UU.WebGL2 = 2] = "WebGL2", UU
        }({}),
        AU = function(UU) {
          return UU[UU.Play = 0] = "Play", UU[UU.Pause = 1] = "Pause", UU[UU.Seeked = 2] = "Seeked", UU[UU.VolumeChange = 3] = "VolumeChange", UU[UU.RateChange = 4] = "RateChange", UU
        }({}),
        nU = function(UU) {
          return UU[UU.Document = 0] = "Document", UU[UU.DocumentType = 1] = "DocumentType", UU[UU.Element = 2] = "Element", UU[UU.Text = 3] = "Text", UU[UU.CDATA = 4] = "CDATA", UU[UU.Comment = 5] = "Comment", UU
        }({});

      function MU(UU, pU) {
        return -1 !== UU.indexOf(pU)
      }
      "Mobile".toLowerCase(), "Tablet".toLowerCase(), new RegExp("Xbox", "i"), new RegExp("Nintendo", "i"), new RegExp("PlayStation", "i"), new RegExp("Windows", "i"), Date, Date, new RegExp(/[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi.source, "i");
      var KU = /[a-z][a-z0-9+.-]{0,63}:\/\//i;
      new RegExp(`^${KU.source}`, "i"), new RegExp(KU.source, "gi"), "0".repeat(32), "0".repeat(16);
      var VU = {
          Node: ["childNodes", "parentNode", "parentElement", "textContent"],
          ShadowRoot: ["host", "styleSheets"],
          Element: ["shadowRoot"],
          MutationObserver: []
        },
        bU = {
          Node: ["contains", "getRootNode"],
          ShadowRoot: ["getSelection"],
          Element: ["querySelector", "querySelectorAll"],
          MutationObserver: ["constructor"]
        },
        CU = {};

      function rU(UU) {
        if (CU[UU]) return CU[UU];
        const pU = function(UU) {
            var pU, aU;
            const EU = null === (pU = globalThis) || void 0 === pU || null === (pU = pU.Zone) || void 0 === pU || null === (aU = pU.__symbol__) || void 0 === aU ? void 0 : aU.call(pU, UU);
            return EU && globalThis[EU] ? globalThis[EU] : void 0
          }(UU) || globalThis[UU],
          aU = pU.prototype,
          EU = UU in VU ? VU[UU] : void 0,
          cU = Boolean(EU && EU.every((UU => {
            var pU;
            return Boolean(null === (pU = Object.getOwnPropertyDescriptor(aU, UU)) || void 0 === pU || null === (pU = pU.get) || void 0 === pU ? void 0 : pU.toString().includes("[native code]"))
          }))),
          XU = UU in bU ? bU[UU] : void 0,
          dU = Boolean(XU && XU.every((UU => {
            var pU;
            return "function" == typeof aU[UU] && (null === (pU = aU[UU]) || void 0 === pU ? void 0 : pU.toString().includes("[native code]"))
          })));
        if (cU && dU) return CU[UU] = pU.prototype, pU.prototype;
        const HU = document.createElement("iframe");
        HU.style.display = "none";
        let sU = !1;
        try {
          document.body.appendChild(HU);
          const EU = HU.contentWindow;
          if (!EU) return pU.prototype;
          const cU = EU[UU].prototype;
          return cU ? (MU(hU = navigator.userAgent, "AppleWebKit") && !MU(hU, "Chrome") && (HU.classList.add("rr-block", "ph-no-capture"), HU.setAttribute("__rrwebUntaintedPrototype", UU), sU = !0), CU[UU] = cU) : aU
        } catch (UU) {
          return aU
        } finally {
          !sU && HU.parentNode && document.body.removeChild(HU)
        }
        var hU
      }
      var TU = Object.create(null);

      function fU(UU, pU, aU) {
        var EU;
        const cU = TU[UU],
          XU = cU[aU];
        if (XU) return XU.call(pU);
        const dU = rU(UU),
          HU = null === (EU = Object.getOwnPropertyDescriptor(dU, aU)) || void 0 === EU ? void 0 : EU.get;
        return HU ? (cU[aU] = HU, HU.call(pU)) : pU[aU]
      }
      TU.Node = Object.create(null), TU.ShadowRoot = Object.create(null), TU.MutationObserver = Object.create(null), TU.Element = Object.create(null);
      var WU, qU = {};

      function lU(UU, pU, aU) {
        const EU = `${UU}.${String(aU)}`;
        if (qU[EU]) return qU[EU].bind(pU);
        const cU = rU(UU)[aU];
        return "function" != typeof cU ? pU[aU] : (qU[EU] = cU, cU.bind(pU))
      }

      function RU() {
        return rU("MutationObserver").constructor
      }

      function FU(UU, pU, aU) {
        try {
          if (!(pU in UU)) return () => {};
          const EU = UU[pU],
            cU = {
              next: EU
            },
            XU = aU((function() {
              for (var UU = arguments.length, pU = new Array(UU), aU = 0; aU < UU; aU++) pU[aU] = arguments[aU];
              return cU.next.apply(this, pU)
            }));
          return "function" == typeof XU && (XU.prototype = XU.prototype || {}, Object.defineProperties(XU, {
            __rrweb_original__: {
              enumerable: !1,
              value: EU
            },
            __rrweb_layer__: {
              enumerable: !1,
              value: cU
            }
          })), UU[pU] = XU, () => {
            if (UU[pU] === XU) return void(UU[pU] = cU.next);
            const aU = UU => {
              var pU;
              return "function" == typeof UU ? null !== (pU = UU.__rrweb_layer__) && void 0 !== pU ? pU : UU.__posthog_layer__ : void 0
            };
            let EU = UU[pU],
              dU = aU(EU);
            for (; dU;) {
              if (dU.next === XU) return void(dU.next = cU.next);
              EU = dU.next, dU = aU(EU)
            }
          }
        } catch (UU) {
          return () => {}
        }
      }
      var PU = {
        childNodes: UU => fU("Node", UU, "childNodes"),
        parentNode: UU => fU("Node", UU, "parentNode"),
        parentElement: UU => fU("Node", UU, "parentElement"),
        textContent: UU => fU("Node", UU, "textContent"),
        isConnected(UU) {
          if (void 0 === WU) {
            var pU;
            const UU = null === (pU = Object.getOwnPropertyDescriptor(rU("Node"), "isConnected")) || void 0 === pU ? void 0 : pU.get;
            WU = (null == UU ? void 0 : UU.toString().includes("[native code]")) ? UU : null
          }
          return null == WU ? void 0 : WU.call(UU)
        },
        contains: (UU, pU) => lU("Node", UU, "contains")(pU),
        getRootNode: UU => lU("Node", UU, "getRootNode")(),
        host: UU => UU && "host" in UU ? fU("ShadowRoot", UU, "host") : null,
        styleSheets: UU => UU.styleSheets,
        shadowRoot: UU => UU && "shadowRoot" in UU ? fU("Element", UU, "shadowRoot") : null,
        querySelector: (UU, pU) => lU("Element", UU, "querySelector")(pU),
        querySelectorAll: (UU, pU) => lU("Element", UU, "querySelectorAll")(pU),
        mutationObserver: RU,
        patch: FU
      };

      function IU() {
        try {
          if ("undefined" != typeof performance && performance.now) return performance.now()
        } catch (UU) {}
        return Date.now()
      }
      var ZU = 0,
        xU = 0;

      function zU() {
        ZU += 1
      }

      function BU() {
        return ZU
      }

      function uU(UU, pU) {
        return (pU !== ZU || UU > 6e4) && (xU += 1, !0)
      }
      var YU = 0,
        NU = 0,
        LU = 0,
        GU = {
          durationMs: 0,
          stylesheetMs: 0,
          nodeCount: 0,
          cssRuleCount: 0,
          nonDeferrableCssRuleCount: 0,
          deferredStylesheetCount: 0
        },
        SU = null,
        iU = null,
        jU = [],
        eU = 0,
        QU = 0,
        tU = {
          slowestBatchMs: 0
        },
        JU = {
          deferredCount: 0,
          failedCount: 0,
          abandonedCount: 0,
          totalMs: 0,
          slowestSliceMs: 0
        };

      function yU(UU) {
        var pU;
        (YU += 1) > 1 || (GU = {
          durationMs: 0,
          stylesheetMs: 0,
          nodeCount: 0,
          cssRuleCount: 0,
          nonDeferrableCssRuleCount: 0,
          deferredStylesheetCount: 0
        }, jU = [], eU = 0, iU = (pU = UU) && pU > 0 ? pU : null, NU = IU(), LU = ZU)
      }

      function kU() {
        return 0 === YU ? SU || {
          durationMs: 0,
          stylesheetMs: 0,
          nodeCount: 0,
          cssRuleCount: 0,
          nonDeferrableCssRuleCount: 0,
          deferredStylesheetCount: 0
        } : (YU -= 1) > 0 ? GU : (GU.durationMs = IU() - NU, GU.deferredStylesheetCount = eU, JU.deferredCount += eU, iU = null, uU(GU.durationMs, LU) ? GU : SU = GU)
      }

      function oU(UU, pU, aU) {
        let EU = UU.length;
        if (aU >= 32) return EU;
        for (let cU = 0; UU.length > cU; cU++) {
          const XU = UU[cU];
          try {
            const UU = XU.cssRules;
            if (UU && UU.length) EU += oU(UU, pU, aU + 1);
            else if (pU && XU.styleSheet) {
              const UU = XU.styleSheet;
              if (!pU.has(UU)) {
                pU.add(UU);
                const cU = UU.rules || UU.cssRules;
                cU && (EU += oU(cU, pU, aU + 1))
              }
            }
          } catch (UU) {}
        }
        return EU
      }

      function gU(UU) {
        if (0 === YU) return;
        const pU = oU(UU, null, 0);
        GU.cssRuleCount += pU, QU > 0 && (GU.nonDeferrableCssRuleCount += pU)
      }

      function mU(UU) {
        QU += 1;
        try {
          return UU()
        } finally {
          QU -= 1
        }
      }

      function wU(UU) {
        YU > 0 && (GU.stylesheetMs += UU)
      }

      function OU(UU) {
        if (0 === YU || null === iU) return !1;
        const pU = GU.cssRuleCount - GU.nonDeferrableCssRuleCount;
        return pU >= iU || pU + function(UU) {
          try {
            const pU = UU && (UU.rules || UU.cssRules);
            if (!pU) return 0;
            const aU = new WeakSet;
            return aU.add(UU), oU(pU, aU, 0)
          } catch (UU) {
            return 0
          }
        }(UU) > iU
      }

      function Up() {
        const UU = jU;
        return jU = [], UU
      }

      function pp() {
        JU.failedCount += 1
      }

      function ap(UU) {
        UU > 0 && (JU.abandonedCount += UU)
      }

      function Ep(UU) {
        return Ep = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
          return typeof UU
        } : function(UU) {
          return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
        }, Ep(UU)
      }

      function cp(UU, pU, aU) {
        return (pU = function(UU) {
          var pU = function(UU) {
            if ("object" != Ep(UU) || !UU) return UU;
            var pU = UU[Symbol.toPrimitive];
            if (void 0 !== pU) {
              var aU = pU.call(UU, "string");
              if ("object" != Ep(aU)) return aU;
              throw new TypeError("@@toPrimitive must return a primitive value.")
            }
            return String(UU)
          }(UU);
          return "symbol" == Ep(pU) ? pU : pU + ""
        }(pU)) in UU ? Object.defineProperty(UU, pU, {
          value: aU,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : UU[pU] = aU, UU
      }

      function Xp(UU) {
        return UU.nodeType === UU.ELEMENT_NODE
      }

      function dp(UU) {
        const pU = UU && "host" in UU && "mode" in UU && PU.host(UU) || null;
        return Boolean(pU && "shadowRoot" in pU && PU.shadowRoot(pU) === UU)
      }

      function Hp(UU) {
        return "[object ShadowRoot]" === {}.toString.call(UU)
      }

      function sp(UU) {
        return UU.includes(" background-clip: text;") && !UU.includes(" -webkit-background-clip: text;") && (UU = UU.replace(/\sbackground-clip:\s*text;/g, " -webkit-background-clip: text; background-clip: text;")), UU
      }

      function hp(UU) {
        const {
          cssText: pU
        } = UU;
        if (3 > pU.split('"').length) return pU;
        const aU = ["@import", `url(${JSON.stringify(UU.href)})`];
        return "" === UU.layerName ? aU.push("layer") : UU.layerName && aU.push(`layer(${UU.layerName})`), UU.supportsText && aU.push(`supports(${UU.supportsText})`), UU.media.length && aU.push(UU.media.mediaText), aU.join(" ") + ";"
      }
      var Dp = 0;

      function vp(UU) {
        const pU = 0 === Dp,
          aU = pU ? IU() : 0;
        Dp += 1;
        try {
          const pU = UU.rules || UU.cssRules;
          if (!pU) return null;
          gU(pU);
          let aU = UU.href;
          return !aU && UU.ownerNode && (aU = UU.ownerNode.baseURI), sp(Array.from(pU, (UU => Ap(UU, aU))).join(""))
        } catch (UU) {
          return null
        } finally {
          Dp -= 1, pU && wU(IU() - aU)
        }
      }

      function Ap(UU, pU) {
        if (Mp(UU)) {
          let pU;
          try {
            pU = vp(UU.styleSheet) || hp(UU)
          } catch (aU) {
            pU = UU.cssText
          }
          try {
            var aU;
            if (pU && (null === (aU = UU.styleSheet) || void 0 === aU ? void 0 : aU.href)) return xp(pU, UU.styleSheet.href)
          } catch (UU) {}
          return pU
        } {
          let aU = UU.cssText;
          return Kp(UU) && UU.selectorText.includes(":") && (aU = np(aU)), pU ? xp(aU, pU) : aU
        }
      }

      function np(UU) {
        return UU.replace(/(\[(?:[\w-]+)[^\\])(:(?:[\w-]+)\])/gm, "$1\\$2")
      }

      function Mp(UU) {
        return "styleSheet" in UU
      }

      function Kp(UU) {
        return "selectorText" in UU
      }
      var Vp = /^-?[A-Za-z_][\w-]*$/,
        bp = /^-?[A-Za-z_][\w-]*(\.-?[A-Za-z_][\w-]*)*$/;

      function Cp(UU) {
        const pU = [];
        let aU = !1,
          EU = null;
        const cU = new Map;

        function XU(UU) {
          const cU = pU.pop();
          if ("group" === cU.kind) {
            if (null === UU) {
              for (; pU.length > 0 && "group" === pU[pU.length - 1].kind;) pU.pop();
              return void XU(null)
            }
            const aU = pU[pU.length - 1];
            return aU.parts.push(UU), void(aU.index += 1)
          }
          if (!cU.importRule) return aU = !0, void(EU = UU);
          dU(pU[pU.length - 1], cU.importRule, UU)
        }

        function dU(UU, pU, aU) {
          try {
            let cU;
            try {
              cU = aU || hp(pU)
            } catch (UU) {
              cU = pU.cssText
            }
            try {
              var EU;
              cU && (null === (EU = pU.styleSheet) || void 0 === EU ? void 0 : EU.href) && (cU = xp(cU, pU.styleSheet.href))
            } catch (UU) {}
            cU && UU.parts.push(cU), UU.index += 1
          } catch (UU) {
            XU(null)
          }
        }

        function HU(UU) {
          const aU = UU.rules[UU.index];
          if ("sheet" === UU.kind && Mp(aU)) {
            const EU = cU.get(aU);
            return null === EU ? (UU.parts.push(aU.cssText), void(UU.index += 1)) : EU ? void pU.push({
              kind: "sheet",
              sheet: EU.sheet,
              rules: EU.rules,
              sheetHref: EU.sheetHref,
              index: 0,
              parts: [],
              importRule: aU
            }) : void dU(UU, aU, null)
          }
          if (function(UU, aU) {
              try {
                const EU = function(UU) {
                  const pU = UU;
                  if (!pU.cssRules || 0 === pU.cssRules.length) return null;
                  if (pU.media && "string" == typeof pU.media.mediaText) return `@media ${pU.media.mediaText} {`;
                  if (Kp(UU)) {
                    if ("number" == typeof pU.type && 1 !== pU.type) return null;
                    const aU = pU.style ? pU.style.cssText : "";
                    return `${UU.selectorText} {${aU?" "+aU:""}`
                  }
                  if ("containerName" in pU) return "string" != typeof pU.containerQuery || pU.containerName && !Vp.test(pU.containerName) ? null : `@container ${pU.containerName?`${pU.containerName} `:""}${pU.containerQuery} {`;
                  if ("string" == typeof pU.conditionText) {
                    let EU = "";
                    try {
                      var aU;
                      EU = (null === (aU = UU.constructor) || void 0 === aU ? void 0 : aU.name) || ""
                    } catch (UU) {
                      return null
                    }
                    return "" === EU || "Object" === EU || "CSSSupportsRule" === EU ? `@supports ${pU.conditionText} {` : null
                  }
                  return "string" == typeof pU.name ? "keyText" in pU.cssRules[0] ? Vp.test(pU.name) ? `@keyframes ${pU.name} {` : null : "" === pU.name ? "@layer {" : bp.test(pU.name) ? `@layer ${pU.name} {` : null : null
                }(UU);
                if (null === EU) return !1;
                const cU = aU.sheetHref;
                return pU.push({
                  kind: "group",
                  rules: Array.from(UU.cssRules),
                  sheetHref: cU,
                  index: 0,
                  parts: [],
                  prelude: cU ? xp(EU, cU) : EU,
                  fixColons: "sheet" === aU.kind && Kp(UU) && UU.selectorText.includes(":")
                }), !0
              } catch (UU) {
                return !1
              }
            }(aU, UU)) return;
          let EU = aU.cssText;
          "sheet" === UU.kind && Kp(aU) && aU.selectorText.includes(":") && (EU = np(EU)), UU.parts.push(UU.sheetHref ? xp(EU, UU.sheetHref) : EU), UU.index += 1
        }
        return function(UU) {
          try {
            const aU = UU.rules || UU.cssRules;
            if (!aU) return !1;
            gU(aU);
            let EU = UU.href;
            !EU && UU.ownerNode && (EU = UU.ownerNode.baseURI);
            const XU = Array.from(aU);
            return pU.push({
                kind: "sheet",
                sheet: UU,
                rules: XU,
                sheetHref: EU,
                index: 0,
                parts: [],
                importRule: null
              }),
              function(UU, pU) {
                const aU = [{
                  sheet: pU,
                  rules: UU,
                  index: 0
                }];
                for (; aU.length > 0;) {
                  const pU = aU[aU.length - 1];
                  if (pU.index >= pU.rules.length) {
                    aU.pop();
                    continue
                  }
                  const EU = pU.rules[pU.index];
                  if (pU.index += 1, !Mp(EU) || cU.has(EU)) continue;
                  let XU = null;
                  try {
                    XU = EU.styleSheet
                  } catch (UU) {
                    cU.set(EU, null);
                    continue
                  }
                  if (XU && !aU.some((UU => UU.sheet === XU))) try {
                    const UU = XU.rules || XU.cssRules;
                    if (!UU) continue;
                    gU(UU);
                    let pU = XU.href;
                    !pU && XU.ownerNode && (pU = XU.ownerNode.baseURI);
                    const dU = Array.from(UU);
                    cU.set(EU, {
                      sheet: XU,
                      rules: dU,
                      sheetHref: pU
                    }), aU.push({
                      sheet: XU,
                      rules: dU,
                      index: 0
                    })
                  } catch (UU) {}
                }
              }(XU, UU), !0
          } catch (UU) {
            return !1
          }
        }(UU) || (aU = !0), {
          advance(UU) {
            if (aU) return !0;
            const cU = IU();
            let dU = UU > 0 ? UU : 1;
            try {
              for (; !aU && dU > 0;) {
                const aU = pU[pU.length - 1];
                if (aU.index >= aU.rules.length) {
                  let pU = null;
                  try {
                    if ("group" === aU.kind) {
                      const UU = aU.prelude + aU.parts.join("") + "}";
                      pU = aU.fixColons ? np(UU) : UU
                    } else pU = sp(aU.parts.join(""))
                  } catch (UU) {}
                  XU(pU)
                } else {
                  dU -= 1;
                  try {
                    HU(aU)
                  } catch (UU) {
                    XU(null)
                  }
                }
              }
            } catch (UU) {
              aU = !0, EU = null
            } finally {
              wU(IU() - cU)
            }
            return aU
          },
          text: () => aU ? EU : null,
          remainingRules() {
            if (aU) return 0;
            let UU = 0;
            for (const aU of pU) UU += aU.rules.length - aU.index;
            return UU
          }
        }
      }
      var rp = class {
        constructor() {
          cp(this, "idNodeMap", new Map), cp(this, "nodeMetaMap", new WeakMap)
        }
        getId(UU) {
          var pU, aU;
          return UU && null !== (pU = null === (aU = this.getMeta(UU)) || void 0 === aU ? void 0 : aU.id) && void 0 !== pU ? pU : -1
        }
        getNode(UU) {
          return this.idNodeMap.get(UU) || null
        }
        getIds() {
          return Array.from(this.idNodeMap.keys())
        }
        getMeta(UU) {
          return this.nodeMetaMap.get(UU) || null
        }
        removeNodeFromMap(UU) {
          const pU = this.getId(UU);
          if (this.idNodeMap.delete(pU), UU.childNodes && UU.childNodes.forEach((UU => this.removeNodeFromMap(UU))), Xp(UU)) {
            const pU = PU.shadowRoot(UU);
            pU && this.removeNodeFromMap(pU), "IFRAME" === UU.nodeName && UU.contentDocument && this.removeNodeFromMap(UU.contentDocument)
          }
        }
        has(UU) {
          return this.idNodeMap.has(UU)
        }
        hasNode(UU) {
          return this.nodeMetaMap.has(UU)
        }
        add(UU, pU) {
          this.idNodeMap.set(pU.id, UU), this.nodeMetaMap.set(UU, pU)
        }
        replace(UU, pU) {
          const aU = this.getNode(UU);
          if (aU) {
            const UU = this.nodeMetaMap.get(aU);
            UU && this.nodeMetaMap.set(pU, UU)
          }
          this.idNodeMap.set(UU, pU)
        }
        reset() {
          this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
        }
      };

      function Tp(UU) {
        let {
          element: pU,
          maskInputOptions: aU,
          tagName: EU,
          type: cU,
          value: XU,
          maskInputFn: dU
        } = UU, HU = XU || "";
        const sU = cU && fp(cU);
        return (aU[EU.toLowerCase()] || sU && aU[sU]) && (HU = dU ? dU(HU, pU) : "*".repeat(HU.length)), HU
      }

      function fp(UU) {
        return UU.toLowerCase()
      }
      var Wp = new Set(["rr_width", "rr_height", "rr_left", "rr_top", "rr_position", "rr_transform", "rr_display", "rr_scrollleft", "rr_scrolltop", "rr_mediastate", "rr_open_mode"]);

      function qp(UU) {
        let {
          element: pU,
          name: aU,
          value: EU,
          maskAllElementAttributes: cU,
          maskAttributeFn: XU,
          isGenerated: dU = !1
        } = UU;
        return EU ? cU ? dU && Wp.has(fp(aU)) ? EU : "*".repeat(EU.length) : XU ? XU(aU, EU, pU) : EU : EU
      }
      var lp = "__rrweb_original__";

      function Rp(UU) {
        try {
          const pU = UU.type;
          return UU.hasAttribute("data-rr-is-password") ? "password" : pU ? fp(pU) : null
        } catch (UU) {
          return null
        }
      }
      var Fp = /url\((?:(')([^']*)'|(")(.*?)"|([^)]*))\)/gm,
        Pp = /^(?:[a-z+]+:)?\/\//i,
        Ip = /^www\..*/i,
        Zp = /^(data:)([^,]*),(.*)/i;

      function xp(UU, pU) {
        return (UU || "").replace(Fp, ((UU, aU, EU, cU, XU, dU) => {
          const HU = EU || XU || dU,
            sU = aU || cU || "";
          if (!HU) return UU;
          if (Pp.test(HU) || Ip.test(HU)) return `url(${sU}${HU}${sU})`;
          if (Zp.test(HU)) return `url(${sU}${HU}${sU})`;
          if ("/" === HU[0]) return `url(${sU}${function(UU){let pU="";return pU=UU.indexOf("//")>-1?UU.split("/").slice(0,3).join("/"):UU.split("/")[0],pU=pU.split("?")[0],pU}(pU)+HU}${sU})`;
          const hU = pU.split("/"),
            DU = HU.split("/");
          hU.pop();
          for (const pU of DU) "." !== pU && (".." === pU ? hU.pop() : hU.push(pU));
          return `url(${sU}${hU.join("/")}${sU})`
        }))
      }
      var zp, Bp, Yp = new Map,
        Np = 1,
        Lp = new RegExp("[^a-z0-9-_:]");

      function Gp() {
        return Np++
      }
      var Sp = !1,
        ip = /^[^ \t\n\r\u000c]+/,
        jp = /^[, \t\n\r\u000c]+/,
        ep = new WeakMap;

      function Qp(UU, pU) {
        return pU && "" !== pU.trim() ? tp(UU, pU) : pU
      }

      function tp(UU, pU) {
        let aU = ep.get(UU);
        if (aU || (aU = UU.createElement("a"), ep.set(UU, aU)), pU) {
          if (pU.startsWith("blob:") || pU.startsWith("data:")) return pU
        } else pU = "";
        return aU.setAttribute("href", pU), aU.href
      }

      function Jp(UU, pU) {
        return (null == pU ? void 0 : pU.maxBase64ImageLength) ? function(UU, pU) {
          return pU && UU.length > pU ? "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPgogIDxkZWZzPgogICAgPHBhdHRlcm4gaWQ9InN0cmlwZXMiIHBhdHRlcm5Vbml0cz0idXNlclNwYWNlT25Vc2UiIHdpZHRoPSIxNiIgaGVpZ2h0PSIxNiI+CiAgICAgIDxyZWN0IHdpZHRoPSIxNiIgaGVpZ2h0PSIxNiIgZmlsbD0iYmxhY2siLz4KICAgICAgPHBhdGggZD0iTTggMEgxNkwwIDE2VjhMOCAwWiIgZmlsbD0iIzJEMkQyRCIvPgogICAgICA8cGF0aCBkPSJNMTYgOFYxNkg4TDE2IDhaIiBmaWxsPSIjMkQyRDJEIi8+CiAgICA8L3BhdHRlcm4+CiAgPC9kZWZzPgogIDxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjc3RyaXBlcykiLz4KPC9zdmc+Cg==" : UU
        }(UU, pU.maxBase64ImageLength) : UU
      }

      function yp(UU, pU, aU, EU, cU, XU) {
        if (!EU) return EU;
        if ("src" === aU || "href" === aU && ("use" !== pU || "#" !== EU[0])) {
          if ("link" === pU && cU) {
            var dU;
            const UU = null === (dU = cU.sheet) || void 0 === dU ? void 0 : dU.href;
            if (UU) return UU
          }
          const aU = Qp(UU, EU);
          if (aU.startsWith("data:")) {
            if ("img" === pU && cU) {
              let UU = aU;
              return ((null == XU ? void 0 : XU.type) || void 0 !== (null == XU ? void 0 : XU.quality)) && (UU = function(UU, pU, aU, EU) {
                if (1e5 > pU.length) return pU;
                if (!UU.complete || 0 === UU.naturalWidth) return pU;
                if (UU.naturalWidth > 4096 || UU.naturalHeight > 4096) return pU;
                const cU = Yp.get(pU);
                if (cU && cU.type === aU && cU.quality === EU) return cU.result;
                try {
                  const cU = document.createElement("canvas");
                  cU.width = UU.naturalWidth, cU.height = UU.naturalHeight;
                  const XU = cU.getContext("2d");
                  if (!XU) return pU;
                  XU.drawImage(UU, 0, 0);
                  const dU = cU.toDataURL(aU || "image/webp", null != EU ? EU : .4),
                    HU = pU.length > dU.length ? dU : pU;
                  if (Yp.size >= 10) {
                    const UU = Yp.keys().next().value;
                    void 0 !== UU && Yp.delete(UU)
                  }
                  return Yp.set(pU, {
                    type: aU,
                    quality: EU,
                    result: HU
                  }), HU
                } catch (UU) {
                  return pU
                }
              }(cU, aU, XU.type, XU.quality)), Jp(UU, XU)
            }
            if ("image" === pU) return Jp(aU, XU)
          }
          return aU
        }
        if ("xlink:href" === aU && "#" !== EU[0]) {
          const aU = Qp(UU, EU);
          return "image" === pU && aU.startsWith("data:") ? Jp(aU, XU) : aU
        }
        return "background" !== aU || "table" !== pU && "td" !== pU && "th" !== pU ? "srcset" === aU ? function(UU, pU) {
          if ("" === pU.trim()) return pU;
          let aU = 0;

          function EU(UU) {
            let EU;
            const cU = UU.exec(pU.substring(aU));
            return cU ? (EU = cU[0], aU += EU.length, EU) : ""
          }
          const cU = [];
          for (; EU(jp), pU.length > aU;) {
            let XU = EU(ip);
            if ("," === XU.slice(-1)) XU = Qp(UU, XU.substring(0, XU.length - 1)), cU.push(XU);
            else {
              let EU = "";
              XU = Qp(UU, XU);
              let dU = !1;
              for (;;) {
                const UU = pU.charAt(aU);
                if ("" === UU) {
                  cU.push((XU + EU).trim());
                  break
                }
                if (dU) ")" === UU && (dU = !1);
                else {
                  if ("," === UU) {
                    aU += 1, cU.push((XU + EU).trim());
                    break
                  }
                  "(" === UU && (dU = !0)
                }
                EU += UU, aU += 1
              }
            }
          }
          return cU.join(", ")
        }(UU, EU) : "style" === aU ? xp(EU, tp(UU)) : "object" === pU && "data" === aU ? Qp(UU, EU) : EU : Qp(UU, EU)
      }

      function kp(UU, pU, aU) {
        return ("video" === UU || "audio" === UU) && "autoplay" === fp(pU)
      }

      function op(UU) {
        return "string" == typeof UU && fp(UU).split(/\s+/).includes("stylesheet")
      }

      function gp(UU, pU, aU) {
        if (!UU) return !1;
        if (UU.nodeType !== UU.ELEMENT_NODE) return !!aU && gp(PU.parentNode(UU), pU, aU);
        for (let EU = UU.classList.length; EU--;)
          if (pU.test(UU.classList[EU])) return !0;
        return !!aU && gp(PU.parentNode(UU), pU, aU)
      }

      function mp(UU, pU, aU, EU) {
        let cU;
        if (Xp(UU)) {
          if (cU = UU, !PU.childNodes(cU).length) return !1
        } else {
          if (null === PU.parentElement(UU)) return !1;
          cU = PU.parentElement(UU)
        }
        try {
          if ("string" == typeof pU) {
            if (EU) {
              if (cU.closest(`.${pU}`)) return !0
            } else if (cU.classList.contains(pU)) return !0
          } else if (gp(cU, pU, EU)) return !0;
          if (aU)
            if (EU) {
              if (cU.closest(aU)) return !0
            } else if (cU.matches(aU)) return !0
        } catch (UU) {}
        return !1
      }

      function wp(UU, pU, aU) {
        const EU = UU.removeEventListener;
        "function" == typeof EU && EU.call(UU, pU, aU)
      }
      var Op = new Map;

      function Ua(UU, pU) {
        return Array.from(UU.styleSheets).find((UU => UU.href === pU))
      }

      function pa(UU) {
        return null == UU ? "" : UU.toLowerCase()
      }
      var aa = !1,
        Ea = !1;

      function ca(UU, pU) {
        const {
          doc: aU,
          mirror: EU,
          blockClass: cU,
          blockSelector: XU,
          maskTextClass: dU,
          maskTextSelector: HU,
          skipChild: sU = !1,
          inlineStylesheet: hU = !0,
          maskInputOptions: DU = {},
          maskTextFn: vU,
          maskInputFn: AU,
          maskAllElementAttributes: MU = !1,
          maskAttributeFn: KU,
          slimDOMOptions: VU,
          dataURLOptions: bU = {},
          inlineImages: CU = !1,
          recordCanvas: rU = !1,
          canvasMaskingConfigured: TU,
          onSerialize: fU,
          onIframeLoad: WU,
          iframeLoadTimeout: qU = 5e3,
          onIframeListenerRegistered: lU,
          onStylesheetLoad: RU,
          stylesheetLoadTimeout: FU = 5e3,
          keepIframeSrcFn: IU = () => !1,
          newlyAddedElement: ZU = !1,
          depth: xU = 0,
          maxDepth: zU = 50
        } = pU;
        let {
          needsMask: BU
        } = pU, {
          preserveWhiteSpace: uU = !0
        } = pU;
        if (xU >= zU) return Ea = !0, aa || (aa = !0, console.warn(`[rrweb-snapshot] DOM tree depth exceeded max depth of ${zU}. Children beyond this depth will not be recorded. This may indicate deeply nested DOM structures.`)), null;
        BU || (BU = mp(UU, dU, HU, void 0 === BU)), YU > 0 && (GU.nodeCount += 1);
        const NU = function(UU, pU) {
          const {
            doc: aU,
            mirror: EU,
            blockClass: cU,
            blockSelector: XU,
            needsMask: dU,
            inlineStylesheet: HU,
            maskInputOptions: sU = {},
            maskTextFn: hU,
            maskInputFn: DU,
            maskAllElementAttributes: vU = !1,
            maskAttributeFn: AU,
            dataURLOptions: MU = {},
            inlineImages: KU,
            recordCanvas: VU,
            canvasMaskingConfigured: bU,
            keepIframeSrcFn: CU,
            newlyAddedElement: rU = !1
          } = pU, TU = function(UU, pU) {
            if (!pU.hasNode(UU)) return;
            const aU = pU.getId(UU);
            return 1 === aU ? void 0 : aU
          }(aU, EU);
          switch (UU.nodeType) {
            case UU.DOCUMENT_NODE:
              return "CSS1Compat" !== UU.compatMode ? {
                type: nU.Document,
                childNodes: [],
                compatMode: UU.compatMode
              } : {
                type: nU.Document,
                childNodes: []
              };
            case UU.DOCUMENT_TYPE_NODE:
              return {
                type: nU.DocumentType, name: UU.name, publicId: UU.publicId, systemId: UU.systemId, rootId: TU
              };
            case UU.ELEMENT_NODE:
              return function(UU, pU) {
                const {
                  doc: aU,
                  blockClass: EU,
                  blockSelector: cU,
                  inlineStylesheet: XU,
                  maskInputOptions: dU = {},
                  maskInputFn: HU,
                  maskAllElementAttributes: sU = !1,
                  maskAttributeFn: hU,
                  dataURLOptions: DU = {},
                  inlineImages: vU,
                  recordCanvas: AU,
                  canvasMaskingConfigured: MU,
                  keepIframeSrcFn: KU,
                  newlyAddedElement: VU = !1,
                  rootId: bU
                } = pU, CU = function(UU, pU, aU) {
                  try {
                    if ("string" == typeof pU) {
                      if (UU.classList.contains(pU)) return !0
                    } else
                      for (let aU = UU.classList.length; aU--;)
                        if (pU.test(UU.classList[aU])) return !0;
                    if (aU) return UU.matches(aU)
                  } catch (UU) {}
                  return !1
                }(UU, EU, cU), rU = function(UU) {
                  if (UU instanceof HTMLFormElement) return "form";
                  const pU = fp(UU.tagName);
                  return Lp.test(pU) ? "div" : pU
                }(UU), TU = new Set;
                let fU = {};
                const WU = UU.attributes.length;
                for (let nU = 0; WU > nU; nU++) {
                  const pU = UU.attributes[nU];
                  kp(rU, pU.name) || (fU[pU.name] = yp(aU, rU, fp(pU.name), pU.value, UU, DU))
                }
                if ("link" === rU && XU && !CU && op(fU.rel)) {
                  let pU = UU.sheet;
                  if (!pU) {
                    const EU = function(UU) {
                      return UU.href
                    }(UU);
                    EU && (pU = Ua(aU, EU), !pU && EU.includes(".css")) && (pU = Ua(aU, window.location.origin + "/" + EU.replace(window.location.href, "")))
                  }
                  let EU = null;
                  pU && (OU(pU) ? YU > 0 && (jU.push(UU), eU += 1) : EU = vp(pU)), EU && (delete fU.rel, delete fU.href, fU._cssText = EU)
                }
                var qU;
                if ("style" === rU && UU.sheet && !(UU.innerText || PU.textContent(UU) || "").trim().length) {
                  const pU = mU((() => vp(UU.sheet)));
                  pU && (fU._cssText = pU)
                }
                if ("input" === rU || "textarea" === rU || "select" === rU) {
                  const pU = UU.value,
                    aU = UU.checked;
                  "radio" !== fU.type && "checkbox" !== fU.type && "submit" !== fU.type && "button" !== fU.type && pU ? fU.value = Tp({
                    element: UU,
                    type: Rp(UU),
                    tagName: rU,
                    value: pU,
                    maskInputOptions: dU,
                    maskInputFn: HU
                  }) : aU && (fU.checked = aU)
                }
                if ("option" === rU && (UU.selected && !dU.select ? fU.selected = !0 : delete fU.selected), "dialog" === rU && UU.open) {
                  try {
                    fU.rr_open_mode = UU.matches("dialog:modal") ? "modal" : "non-modal"
                  } catch (UU) {
                    fU.rr_open_mode = "modal", fU.ph_rr_could_not_detect_modal = !0
                  }
                  TU.add("rr_open_mode")
                }
                if ("canvas" === rU && AU && !(null == MU ? void 0 : MU())) try {
                  if ("2d" === UU.__context)(function(UU) {
                    const pU = UU.getContext("2d");
                    if (!pU) return !0;
                    for (let aU = 0; UU.width > aU; aU += 50)
                      for (let EU = 0; UU.height > EU; EU += 50) {
                        const cU = pU.getImageData,
                          XU = lp in cU ? cU[lp] : cU;
                        let dU;
                        try {
                          dU = XU.call(pU, aU, EU, Math.min(50, UU.width - aU), Math.min(50, UU.height - EU))
                        } catch (UU) {
                          return !1
                        }
                        if (new Uint32Array(dU.data.buffer).some((UU => 0 !== UU))) return !1
                      }
                    return !0
                  })(UU) || (fU.rr_dataURL = UU.toDataURL(DU.type, DU.quality));
                  else if (!("__context" in UU)) {
                    const pU = UU.toDataURL(DU.type, DU.quality),
                      EU = aU.createElement("canvas");
                    EU.width = UU.width, EU.height = UU.height, pU !== EU.toDataURL(DU.type, DU.quality) && (fU.rr_dataURL = pU)
                  }
                } catch (UU) {
                  "SecurityError" === (null == (qU = UU) ? void 0 : qU.name) ? Sp || (Sp = !0, console.warn("Cannot read canvas pixels, so this canvas is left out of the recording. A cross-origin image or video drawn into it taints it.", qU)): console.warn("Cannot read canvas pixels, so this canvas is left out of the recording.", qU)
                }
                let lU, RU = !1;
                if ("img" === rU && vU) {
                  zp || (zp = aU.createElement("canvas"), Bp = zp.getContext("2d"));
                  const pU = UU,
                    EU = pU.currentSrc || pU.getAttribute("src") || "<unknown-src>",
                    cU = pU.crossOrigin,
                    XU = (pU, aU) => RU ? qp({
                      element: UU,
                      name: pU,
                      value: aU,
                      maskAllElementAttributes: sU,
                      maskAttributeFn: hU
                    }) : aU,
                    dU = () => {
                      wp(pU, "load", dU);
                      try {
                        zp.width = pU.naturalWidth, zp.height = pU.naturalHeight, Bp.drawImage(pU, 0, 0);
                        const UU = zp.toDataURL(DU.type, DU.quality);
                        fU.rr_dataURL = XU("rr_dataURL", UU)
                      } catch (UU) {
                        if ("anonymous" !== pU.crossOrigin) return pU.crossOrigin = "anonymous", void(pU.complete && 0 !== pU.naturalWidth ? dU() : pU.addEventListener("load", dU));
                        console.warn(`Cannot inline img src=${EU}! Error: ${UU}`)
                      }
                      "anonymous" === pU.crossOrigin && (cU ? fU.crossOrigin = XU("crossOrigin", cU) : pU.removeAttribute("crossorigin"))
                    };
                  pU.complete && 0 !== pU.naturalWidth ? dU() : pU.addEventListener("load", dU)
                }
                if ("audio" === rU || "video" === rU) {
                  const pU = fU;
                  pU.rr_mediaState = UU.paused ? "paused" : "played", TU.add("rr_mediaState"), pU.rr_mediaCurrentTime = UU.currentTime, pU.rr_mediaPlaybackRate = UU.playbackRate, pU.rr_mediaMuted = UU.muted, pU.rr_mediaLoop = UU.loop, pU.rr_mediaVolume = UU.volume
                }
                if (VU || (UU.scrollLeft && (fU.rr_scrollLeft = UU.scrollLeft), UU.scrollTop && (fU.rr_scrollTop = UU.scrollTop)), CU) {
                  var FU, IU, ZU;
                  const {
                    width: pU,
                    height: EU,
                    left: cU,
                    top: XU
                  } = UU.getBoundingClientRect(), dU = null === (FU = aU.defaultView) || void 0 === FU ? void 0 : FU.getComputedStyle(UU);
                  fU = {
                    class: fU.class,
                    rr_width: `${pU}px`,
                    rr_height: `${EU}px`,
                    rr_left: `${Math.floor(cU+((null===(IU=aU.defaultView)||void 0===IU?void 0:IU.scrollX)||0))}px`,
                    rr_top: `${Math.floor(XU+((null===(ZU=aU.defaultView)||void 0===ZU?void 0:ZU.scrollY)||0))}px`
                  }, TU.add("rr_width"), TU.add("rr_height"), TU.add("rr_left"), TU.add("rr_top"), dU && (fU.rr_position = dU.position || "static", TU.add("rr_position"), dU.transform && "none" !== dU.transform && (fU.rr_transform = dU.transform, TU.add("rr_transform")), dU.display && dU.display.startsWith("inline") && (fU.rr_display = dU.display, TU.add("rr_display")))
                }
                if ("iframe" !== rU || KU(fU.src) || (UU.contentDocument || (fU.rr_src = fU.src), delete fU.src), sU || hU)
                  for (const [nU, PU] of Object.entries(fU)) "string" != typeof PU && null !== PU || (fU[nU] = qp({
                    element: UU,
                    name: nU,
                    value: PU,
                    maskAllElementAttributes: sU,
                    maskAttributeFn: hU,
                    isGenerated: TU.has(nU)
                  }));
                RU = !0;
                try {
                  customElements.get(rU) && (lU = !0)
                } catch (UU) {}
                return {
                  type: nU.Element,
                  tagName: rU,
                  attributes: fU,
                  childNodes: [],
                  isSVG: (xU = UU, Boolean("svg" === xU.tagName || xU.ownerSVGElement) || void 0),
                  needBlock: CU,
                  rootId: bU,
                  isCustom: lU
                };
                var xU
              }(UU, {
                doc: aU,
                blockClass: cU,
                blockSelector: XU,
                inlineStylesheet: HU,
                maskInputOptions: sU,
                maskInputFn: DU,
                maskAllElementAttributes: vU,
                maskAttributeFn: AU,
                dataURLOptions: MU,
                inlineImages: KU,
                recordCanvas: VU,
                canvasMaskingConfigured: bU,
                keepIframeSrcFn: CU,
                newlyAddedElement: rU,
                rootId: TU
              });
            case UU.TEXT_NODE:
              return function(UU, pU) {
                const {
                  needsMask: aU,
                  maskTextFn: EU,
                  rootId: cU
                } = pU, XU = PU.parentNode(UU), dU = XU && XU.tagName;
                let HU = PU.textContent(UU);
                const sU = "STYLE" === dU || void 0,
                  hU = "SCRIPT" === dU || void 0;
                if (sU && HU) {
                  try {
                    var DU;
                    if (UU.nextSibling || UU.previousSibling);
                    else if (OU(XU.sheet));
                    else if (null === (DU = XU.sheet) || void 0 === DU ? void 0 : DU.cssRules) {
                      const UU = vp(XU.sheet);
                      UU && !/(?:^|[\s;{}])-?[a-zA-Z][\w-]*\s*:\s*;/.test(UU) && (HU = UU)
                    }
                  } catch (pU) {
                    console.warn(`Cannot get CSS styles from text's parentNode. Error: ${pU}`, UU)
                  }
                  HU = xp(HU, tp(pU.doc))
                }
                return hU && (HU = "SCRIPT_PLACEHOLDER"), !sU && !hU && HU && aU && (HU = EU ? EU(HU, PU.parentElement(UU)) : HU.replace(/[\S]/g, "*")), {
                  type: nU.Text,
                  textContent: HU || "",
                  isStyle: sU,
                  rootId: cU
                }
              }(UU, {
                doc: aU,
                needsMask: dU,
                maskTextFn: hU,
                rootId: TU
              });
            case UU.CDATA_SECTION_NODE:
              return {
                type: nU.CDATA, textContent: "", rootId: TU
              };
            case UU.COMMENT_NODE:
              return {
                type: nU.Comment, textContent: PU.textContent(UU) || "", rootId: TU
              };
            default:
              return !1
          }
        }(UU, {
          doc: aU,
          mirror: EU,
          blockClass: cU,
          blockSelector: XU,
          needsMask: BU,
          inlineStylesheet: hU,
          maskInputOptions: DU,
          maskTextFn: vU,
          maskInputFn: AU,
          maskAllElementAttributes: MU,
          maskAttributeFn: KU,
          dataURLOptions: bU,
          inlineImages: CU,
          recordCanvas: rU,
          canvasMaskingConfigured: TU,
          keepIframeSrcFn: IU,
          newlyAddedElement: ZU
        });
        if (!NU) return console.warn(UU, "not serialized"), null;
        let LU;
        LU = EU.hasNode(UU) ? EU.getId(UU) : function(UU, pU) {
          if (pU.comment && UU.type === nU.Comment) return !0;
          if (UU.type === nU.Element) {
            if (pU.script && ("script" === UU.tagName || "link" === UU.tagName && ("preload" === UU.attributes.rel && "script" === UU.attributes.as || "modulepreload" === UU.attributes.rel) || "link" === UU.tagName && "prefetch" === UU.attributes.rel && "string" == typeof UU.attributes.href && "js" === function(UU) {
                var pU;
                let aU;
                try {
                  aU = new URL(UU, window.location.href)
                } catch (UU) {
                  return null
                }
                const EU = aU.pathname.match(/\.([0-9a-z]+)(?:$)/i);
                return null !== (pU = null == EU ? void 0 : EU[1]) && void 0 !== pU ? pU : null
              }(UU.attributes.href))) return !0;
            if (pU.headFavicon && ("link" === UU.tagName && "shortcut icon" === UU.attributes.rel || "meta" === UU.tagName && (pa(UU.attributes.name).match(/^msapplication-tile(image|color)$/) || "application-name" === pa(UU.attributes.name) || ["icon", "apple-touch-icon", "shortcut icon"].includes(pa(UU.attributes.rel))))) return !0;
            if ("meta" === UU.tagName) {
              if (pU.headMetaDescKeywords && pa(UU.attributes.name).match(/^description|keywords$/)) return !0;
              if (pU.headMetaSocial && (pa(UU.attributes.property).match(/^(og|twitter|fb):/) || pa(UU.attributes.name).match(/^(og|twitter):/) || "pinterest" === pa(UU.attributes.name))) return !0;
              if (pU.headMetaRobots && ["robots", "googlebot", "bingbot"].includes(pa(UU.attributes.name))) return !0;
              if (pU.headMetaHttpEquiv && void 0 !== UU.attributes["http-equiv"]) return !0;
              if (pU.headMetaAuthorship && (["author", "generator", "framework", "publisher", "progid"].includes(pa(UU.attributes.name)) || pa(UU.attributes.property).match(/^article:/) || pa(UU.attributes.property).match(/^product:/))) return !0;
              if (pU.headMetaVerification && ["google-site-verification", "yandex-verification", "csrf-token", "p:domain_verify", "verify-v1", "verification", "shopify-checkout-api-token"].includes(pa(UU.attributes.name))) return !0
            }
          }
          return !1
        }(NU, VU) || !uU && NU.type === nU.Text && !NU.isStyle && !NU.textContent.replace(/^\s+|\s+$/gm, "").length ? -2 : Gp();
        const SU = Object.assign(NU, {
          id: LU
        });
        if (EU.add(UU, SU), -2 === LU) return null;
        fU && fU(UU);
        let iU = !sU;
        if (SU.type === nU.Element) {
          iU = iU && !SU.needBlock, delete SU.needBlock;
          const pU = PU.shadowRoot(UU);
          pU && Hp(pU) && (SU.isShadowHost = !0)
        }
        if ((SU.type === nU.Document || SU.type === nU.Element) && iU) {
          VU.headWhitespace && SU.type === nU.Element && "head" === SU.tagName && (uU = !1);
          const pU = {
            doc: aU,
            mirror: EU,
            blockClass: cU,
            blockSelector: XU,
            needsMask: BU,
            maskTextClass: dU,
            maskTextSelector: HU,
            skipChild: sU,
            inlineStylesheet: hU,
            maskInputOptions: DU,
            maskTextFn: vU,
            maskInputFn: AU,
            maskAllElementAttributes: MU,
            maskAttributeFn: KU,
            slimDOMOptions: VU,
            dataURLOptions: bU,
            inlineImages: CU,
            recordCanvas: rU,
            canvasMaskingConfigured: TU,
            preserveWhiteSpace: uU,
            onSerialize: fU,
            onIframeLoad: WU,
            iframeLoadTimeout: qU,
            onIframeListenerRegistered: lU,
            onStylesheetLoad: RU,
            stylesheetLoadTimeout: FU,
            keepIframeSrcFn: IU,
            depth: xU + 1,
            maxDepth: zU
          };
          if (SU.type === nU.Element && "textarea" === SU.tagName && void 0 !== SU.attributes.value);
          else
            for (const aU of Array.from(PU.childNodes(UU))) {
              const UU = ca(aU, pU);
              UU && SU.childNodes.push(UU)
            }
          let ZU = null;
          if (Xp(UU) && (ZU = PU.shadowRoot(UU)))
            for (const UU of Array.from(PU.childNodes(ZU))) {
              const aU = ca(UU, pU);
              aU && (Hp(ZU) && (aU.isShadow = !0), SU.childNodes.push(aU))
            }
        }
        const QU = PU.parentNode(UU);
        if (QU && dp(QU) && Hp(QU) && (SU.isShadow = !0), SU.type === nU.Element && "iframe" === SU.tagName) {
          const pU = function(UU, pU, aU) {
            const EU = () => {},
              cU = UU.contentWindow;
            if (!cU) return EU;
            let XU;
            try {
              XU = cU.document.readyState
            } catch (UU) {
              return EU
            }
            const dU = () => pU();
            if ("complete" !== XU) {
              let EU = !1,
                cU = null;
              const XU = () => {
                  EU || (EU = !0, null !== cU && (clearTimeout(cU), cU = null), wp(UU, "load", HU), UU.addEventListener("load", dU), pU())
                },
                HU = () => XU();
              return cU = setTimeout(XU, aU), UU.addEventListener("load", HU), () => {
                null !== cU && (clearTimeout(cU), cU = null), EU ? wp(UU, "load", dU) : (EU = !0, wp(UU, "load", HU))
              }
            }
            const HU = "about:blank";
            let sU;
            try {
              sU = cU.location.href
            } catch (UU) {
              return EU
            }
            if (sU !== HU || UU.src === HU || "" === UU.src) {
              const aU = setTimeout(pU, 0);
              return UU.addEventListener("load", dU), () => {
                clearTimeout(aU), wp(UU, "load", dU)
              }
            }
            return UU.addEventListener("load", dU), () => {
              wp(UU, "load", dU)
            }
          }(UU, (() => {
            const pU = UU.contentDocument;
            if (pU && WU) {
              const aU = ca(pU, {
                doc: pU,
                mirror: EU,
                blockClass: cU,
                blockSelector: XU,
                needsMask: BU,
                maskTextClass: dU,
                maskTextSelector: HU,
                skipChild: !1,
                inlineStylesheet: hU,
                maskInputOptions: DU,
                maskTextFn: vU,
                maskInputFn: AU,
                maskAllElementAttributes: MU,
                maskAttributeFn: KU,
                slimDOMOptions: VU,
                dataURLOptions: bU,
                inlineImages: CU,
                recordCanvas: rU,
                canvasMaskingConfigured: TU,
                preserveWhiteSpace: uU,
                onSerialize: fU,
                onIframeLoad: WU,
                iframeLoadTimeout: qU,
                onIframeListenerRegistered: lU,
                onStylesheetLoad: RU,
                stylesheetLoadTimeout: FU,
                keepIframeSrcFn: IU,
                depth: xU + 1,
                maxDepth: zU
              });
              aU && WU(UU, aU)
            }
          }), qU);
          null == lU || lU(UU, pU)
        }
        return SU.type === nU.Element && "link" === SU.tagName && op(SU.attributes.rel) && function(pU, sU, nU) {
          if (Op.has(pU)) return;
          let lU;
          try {
            lU = pU.sheet
          } catch (UU) {
            return
          }
          if (lU) return;
          const PU = new AbortController;
          let ZU = !1;
          const YU = () => {
              if (!ZU) {
                ZU = !0;
                try {
                  (() => {
                    if (RU) {
                      const pU = ca(UU, {
                        doc: aU,
                        mirror: EU,
                        blockClass: cU,
                        blockSelector: XU,
                        needsMask: BU,
                        maskTextClass: dU,
                        maskTextSelector: HU,
                        skipChild: !1,
                        inlineStylesheet: hU,
                        maskInputOptions: DU,
                        maskTextFn: vU,
                        maskInputFn: AU,
                        maskAllElementAttributes: MU,
                        maskAttributeFn: KU,
                        slimDOMOptions: VU,
                        dataURLOptions: bU,
                        inlineImages: CU,
                        recordCanvas: rU,
                        canvasMaskingConfigured: TU,
                        preserveWhiteSpace: uU,
                        onSerialize: fU,
                        onIframeLoad: WU,
                        iframeLoadTimeout: qU,
                        onStylesheetLoad: RU,
                        stylesheetLoadTimeout: FU,
                        keepIframeSrcFn: IU,
                        depth: xU,
                        maxDepth: zU
                      });
                      pU && RU(UU, pU)
                    }
                  })()
                } finally {
                  Op.delete(pU), PU.abort()
                }
              }
            },
            NU = setTimeout(YU, nU);
          PU.signal.addEventListener("abort", (() => clearTimeout(NU)), {
            once: !0
          }), pU.addEventListener("load", YU, {
            signal: PU.signal,
            once: !0
          }), Op.set(pU, PU)
        }(UU, 0, FU), SU
      }

      function Xa(UU) {
        return !0 === UU || "all" === UU ? {
          script: !0,
          comment: !0,
          headFavicon: !0,
          headWhitespace: !0,
          headMetaSocial: !0,
          headMetaRobots: !0,
          headMetaHttpEquiv: !0,
          headMetaVerification: !0,
          headMetaAuthorship: "all" === UU,
          headMetaDescKeywords: "all" === UU,
          headTitleMutations: "all" === UU
        } : !1 === UU ? {} : UU
      }
      var da = class UU {
        constructor() {
          cp(this, "parentElement", null), cp(this, "parentNode", null), cp(this, "ownerDocument", void 0), cp(this, "firstChild", null), cp(this, "lastChild", null), cp(this, "previousSibling", null), cp(this, "nextSibling", null), cp(this, "ELEMENT_NODE", 1), cp(this, "TEXT_NODE", 3), cp(this, "nodeType", void 0), cp(this, "nodeName", void 0), cp(this, "RRNodeType", void 0)
        }
        get childNodes() {
          const UU = [];
          let pU = this.firstChild;
          for (; pU;) UU.push(pU), pU = pU.nextSibling;
          return UU
        }
        contains(pU) {
          if (!(pU instanceof UU)) return !1;
          if (pU.ownerDocument !== this.ownerDocument) return !1;
          if (pU === this) return !0;
          for (; pU.parentNode;) {
            if (pU.parentNode === this) return !0;
            pU = pU.parentNode
          }
          return !1
        }
        appendChild(UU) {
          throw new Error("RRDomException: Failed to execute 'appendChild' on 'RRNode': This RRNode type does not support this method.")
        }
        insertBefore(UU, pU) {
          throw new Error("RRDomException: Failed to execute 'insertBefore' on 'RRNode': This RRNode type does not support this method.")
        }
        removeChild(UU) {
          throw new Error("RRDomException: Failed to execute 'removeChild' on 'RRNode': This RRNode type does not support this method.")
        }
        toString() {
          return "RRNode"
        }
      };

      function Ha(UU, pU) {
        let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : document;
        const EU = {
          capture: !0,
          passive: !0
        };
        return aU.addEventListener(UU, pU, EU), () => sa(aU, UU, pU, EU)
      }

      function sa(UU, pU, aU, EU) {
        ha((() => {
          const cU = UU.removeEventListener;
          "function" == typeof cU && (void 0 !== EU ? cU.call(UU, pU, aU, EU) : cU.call(UU, pU, aU))
        }))
      }

      function ha(UU) {
        try {
          UU()
        } catch (UU) {
          if (!(UU instanceof DOMException && "SecurityError" === UU.name)) throw UU
        }
      }

      function Da(UU) {
        UU.forEach((UU => {
          if ("function" == typeof UU) try {
            UU()
          } catch (UU) {}
        }))
      }
      var va = "Please stop import mirror directly. Instead of that,\r\nnow you can use replayer.getMirror() to access the mirror instance of a replayer,\r\nor you can use record.mirror to access the mirror instance during recording.",
        Aa = {
          map: {},
          getId: () => (console.warn(va), -1),
          getNode: () => (console.warn(va), null),
          removeNodeFromMap() {
            console.warn(va)
          },
          has: () => (console.warn(va), !1),
          reset() {
            console.warn(va)
          }
        };

      function na(UU, pU) {
        let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
          EU = null,
          cU = 0;
        return function() {
          for (var XU = arguments.length, dU = new Array(XU), HU = 0; HU < XU; HU++) dU[HU] = arguments[HU];
          const sU = Date.now();
          cU || !1 !== aU.leading || (cU = sU);
          const hU = pU - (sU - cU),
            DU = this;
          0 >= hU || hU > pU ? (EU && (clearTimeout(EU), EU = null), cU = sU, UU.apply(DU, dU)) : EU || !1 === aU.trailing || (EU = setTimeout((() => {
            cU = !1 === aU.leading ? 0 : Date.now(), EU = null, UU.apply(DU, dU)
          }), hU))
        }
      }

      function Ma(UU, pU, aU, EU) {
        let cU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : window;
        const XU = cU.Object.getOwnPropertyDescriptor(UU, pU),
          dU = () => Ma(UU, pU, XU || {}, !0);
        if (EU) return cU.Object.defineProperty(UU, pU, aU), dU;
        const HU = function(UU) {
          let pU = "function" == typeof UU.setTimeout ? UU.setTimeout : void 0;
          try {
            var aU, EU;
            const cU = null === (aU = UU.Zone) || void 0 === aU || null === (EU = aU.__symbol__) || void 0 === EU ? void 0 : EU.call(aU, "setTimeout"),
              XU = cU ? UU[cU] : void 0;
            "function" == typeof XU && (pU = XU)
          } catch (UU) {}
          if (!pU) return () => {};
          const cU = pU;
          return pU => {
            try {
              cU.call(UU, pU, 0)
            } catch (UU) {}
          }
        }(cU);
        return cU.Object.defineProperty(UU, pU, {
          set(UU) {
            if (HU((() => {
                try {
                  aU.set.call(this, UU)
                } catch (UU) {}
              })), XU && XU.set) {
              if (XU.get) try {
                XU.get.call(this)
              } catch (UU) {
                return
              }
              XU.set.call(this, UU)
            }
          }
        }), dU
      }
      "undefined" != typeof window && window.Proxy && window.Reflect && (Aa = new Proxy(Aa, {
        get: (UU, pU, aU) => ("map" === pU && console.warn(va), Reflect.get(UU, pU, aU))
      }));
      var Ka = Date.now;

      function Va(UU) {
        var pU, aU, EU, cU;
        const XU = UU.document;
        return {
          left: XU.scrollingElement ? XU.scrollingElement.scrollLeft : void 0 !== UU.pageXOffset ? UU.pageXOffset : XU.documentElement.scrollLeft || (null == XU ? void 0 : XU.body) && (null === (pU = PU.parentElement(XU.body)) || void 0 === pU ? void 0 : pU.scrollLeft) || (null == XU || null === (aU = XU.body) || void 0 === aU ? void 0 : aU.scrollLeft) || 0,
          top: XU.scrollingElement ? XU.scrollingElement.scrollTop : void 0 !== UU.pageYOffset ? UU.pageYOffset : (null == XU ? void 0 : XU.documentElement.scrollTop) || (null == XU ? void 0 : XU.body) && (null === (EU = PU.parentElement(XU.body)) || void 0 === EU ? void 0 : EU.scrollTop) || (null == XU || null === (cU = XU.body) || void 0 === cU ? void 0 : cU.scrollTop) || 0
        }
      }

      function ba() {
        return window.innerHeight || document.documentElement && document.documentElement.clientHeight || document.body && document.body.clientHeight
      }

      function Ca() {
        return window.innerWidth || document.documentElement && document.documentElement.clientWidth || document.body && document.body.clientWidth
      }

      function ra(UU) {
        return UU ? UU.nodeType === UU.ELEMENT_NODE ? UU : PU.parentElement(UU) : null
      }

      function Ta(UU, pU, aU, EU) {
        if (!UU) return !1;
        const cU = ra(UU);
        if (!cU) return !1;
        try {
          if ("string" == typeof pU) {
            if (cU.classList.contains(pU)) return !0;
            if (EU && null !== cU.closest("." + pU)) return !0
          } else if (gp(cU, pU, EU)) return !0
        } catch (UU) {}
        if (aU) {
          if (cU.matches(aU)) return !0;
          if (EU && null !== cU.closest(aU)) return !0
        }
        return !1
      }

      function fa(UU, pU, aU) {
        return !("TITLE" !== UU.tagName || !aU.headTitleMutations) || -2 === pU.getId(UU)
      }

      function Wa(UU, pU) {
        if (dp(UU)) return !1;
        const aU = pU.getId(UU);
        if (!pU.has(aU)) return !0;
        const EU = PU.parentNode(UU);
        return (!EU || EU.nodeType !== UU.DOCUMENT_NODE) && (!EU || Wa(EU, pU))
      }

      function qa(UU) {
        return Boolean(UU.changedTouches)
      }

      function la(UU, pU) {
        return Boolean("IFRAME" === UU.nodeName && pU.getMeta(UU))
      }

      function Ra(UU, pU) {
        return Boolean("LINK" === UU.nodeName && UU.nodeType === UU.ELEMENT_NODE && UU.getAttribute && "stylesheet" === UU.getAttribute("rel") && pU.getMeta(UU))
      }

      function Fa(UU) {
        return !!UU && (UU instanceof da && "shadowRoot" in UU ? Boolean(UU.shadowRoot) : Boolean(PU.shadowRoot(UU)))
      }
      /[1-9][0-9]{12}/.test(Date.now().toString()) || (Ka = () => (new Date).getTime());
      var Pa = class {
        constructor() {
          cp(this, "id", 1), cp(this, "styleIDMap", new WeakMap), cp(this, "idStyleMap", new Map)
        }
        getId(UU) {
          var pU;
          return null !== (pU = this.styleIDMap.get(UU)) && void 0 !== pU ? pU : -1
        }
        has(UU) {
          return this.styleIDMap.has(UU)
        }
        add(UU, pU) {
          if (this.has(UU)) return this.getId(UU);
          let aU;
          return aU = void 0 === pU ? this.id++ : pU, this.styleIDMap.set(UU, aU), this.idStyleMap.set(aU, UU), aU
        }
        getStyle(UU) {
          return this.idStyleMap.get(UU) || null
        }
        reset() {
          this.styleIDMap = new WeakMap, this.idStyleMap = new Map, this.id = 1
        }
        generateId() {
          return this.id++
        }
      };

      function Ia(UU) {
        var pU;
        let aU = null;
        return "getRootNode" in UU && (null === (pU = PU.getRootNode(UU)) || void 0 === pU ? void 0 : pU.nodeType) === Node.DOCUMENT_FRAGMENT_NODE && PU.host(PU.getRootNode(UU)) && (aU = PU.host(PU.getRootNode(UU))), aU
      }

      function Za(UU) {
        const pU = UU.ownerDocument;
        if (!pU) return !1;
        if (PU.contains(pU, UU)) return !0;
        const aU = PU.isConnected(UU);
        return "boolean" == typeof aU ? aU : function(UU) {
          const pU = UU.ownerDocument;
          if (!pU) return !1;
          const aU = function(UU) {
            let pU, aU = UU;
            for (; pU = Ia(aU);) aU = pU;
            return aU
          }(UU);
          return PU.contains(pU, aU)
        }(UU)
      }

      function xa(UU) {
        return "__ln" in UU
      }
      var za, Ba = class {
          constructor() {
            cp(this, "length", 0), cp(this, "head", null), cp(this, "tail", null)
          }
          get(UU) {
            if (UU >= this.length) throw new Error("Position outside of list range");
            let pU = this.head;
            for (let aU = 0; UU > aU; aU++) pU = (null == pU ? void 0 : pU.next) || null;
            return pU
          }
          addNode(UU) {
            const pU = {
              value: UU,
              previous: null,
              next: null
            };
            if (UU.__ln = pU, UU.previousSibling && xa(UU.previousSibling)) {
              const aU = UU.previousSibling.__ln.next;
              pU.next = aU, pU.previous = UU.previousSibling.__ln, UU.previousSibling.__ln.next = pU, aU && (aU.previous = pU)
            } else if (UU.nextSibling && xa(UU.nextSibling) && UU.nextSibling.__ln.previous) {
              const aU = UU.nextSibling.__ln.previous;
              pU.previous = aU, pU.next = UU.nextSibling.__ln, UU.nextSibling.__ln.previous = pU, aU && (aU.next = pU)
            } else this.head && (this.head.previous = pU), pU.next = this.head, this.head = pU;
            null === pU.next && (this.tail = pU), this.length++
          }
          removeNode(UU) {
            const pU = UU.__ln;
            this.head && (pU.previous ? (pU.previous.next = pU.next, pU.next ? pU.next.previous = pU.previous : this.tail = pU.previous) : (this.head = pU.next, this.head ? this.head.previous = null : this.tail = null), UU.__ln && delete UU.__ln, this.length--)
          }
        },
        ua = (UU, pU) => `${UU}@${pU}`,
        Ya = class {
          constructor() {
            cp(this, "frozen", !1), cp(this, "locked", !1), cp(this, "texts", []), cp(this, "attributes", []), cp(this, "attributeMap", new WeakMap), cp(this, "generatedAttributes", new WeakMap), cp(this, "removes", []), cp(this, "mapRemoves", new Set), cp(this, "movedMap", {}), cp(this, "addedSet", new Set), cp(this, "movedSet", new Set), cp(this, "droppedSet", new Set), cp(this, "removesSubTreeCache", new Set), cp(this, "mutationCb", void 0), cp(this, "blockClass", void 0), cp(this, "blockSelector", void 0), cp(this, "maskTextClass", void 0), cp(this, "maskTextSelector", void 0), cp(this, "inlineStylesheet", void 0), cp(this, "maskInputOptions", void 0), cp(this, "maskTextFn", void 0), cp(this, "maskInputFn", void 0), cp(this, "maskAllElementAttributes", void 0), cp(this, "maskAttributeFn", void 0), cp(this, "keepIframeSrcFn", void 0), cp(this, "recordCanvas", void 0), cp(this, "canvasMaskingConfigured", void 0), cp(this, "inlineImages", void 0), cp(this, "slimDOMOptions", void 0), cp(this, "dataURLOptions", void 0), cp(this, "doc", void 0), cp(this, "mirror", void 0), cp(this, "iframeManager", void 0), cp(this, "stylesheetManager", void 0), cp(this, "shadowDomManager", void 0), cp(this, "canvasManager", void 0), cp(this, "processedNodeManager", void 0), cp(this, "unattachedDoc", void 0), cp(this, "canvasManagerReleased", !1), cp(this, "processMutations", (UU => {
              UU.forEach(this.processMutation), this.emit()
            })), cp(this, "emit", (() => {
              if (this.frozen || this.locked) return;
              const UU = IU(),
                pU = BU();
              try {
                this.processBufferedMutations()
              } finally {
                aU = IU() - UU, EU = pU, YU > 0 || uU(aU, null != EU ? EU : ZU) || aU > tU.slowestBatchMs && (tU.slowestBatchMs = aU)
              }
              var aU, EU
            })), cp(this, "processBufferedMutations", (() => {
              const UU = [],
                pU = new Set,
                aU = new Ba,
                EU = UU => {
                  let pU = UU,
                    aU = -2;
                  for (; - 2 === aU;) pU = pU && pU.nextSibling, aU = pU && this.mirror.getId(pU);
                  return aU
                };
              let cU;
              const XU = XU => {
                var dU;
                const HU = PU.parentNode(XU);
                if (!HU || !Za(XU) || "TEXTAREA" === HU.tagName) return;
                if (this.isBlockedAtEmission(HU)) return;
                const sU = dp(HU) ? this.mirror.getId(Ia(XU)) : this.mirror.getId(HU),
                  hU = EU(XU);
                if (-1 === sU || -1 === hU) return aU.addNode(XU);
                null !== (dU = cU) && void 0 !== dU || (cU = {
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
                  onSerialize: UU => {
                    la(UU, this.mirror) && this.iframeManager.addIframe(UU), Ra(UU, this.mirror) && this.stylesheetManager.trackLinkElement(UU), Fa(UU) && !Ta(UU, this.blockClass, this.blockSelector, !0) && this.shadowDomManager.addShadowRoot(PU.shadowRoot(UU), this.doc)
                  },
                  onIframeLoad: (UU, pU) => {
                    this.iframeManager.attachIframe(UU, pU), this.shadowDomManager.observeAttachShadow(UU)
                  },
                  onIframeListenerRegistered: (UU, pU) => {
                    this.iframeManager.registerLoadListenerDisposer(UU, pU)
                  },
                  onStylesheetLoad: (UU, pU) => {
                    this.stylesheetManager.attachLinkElement(UU, pU)
                  }
                });
                const DU = ca(XU, cU);
                DU && (UU.push({
                  parentId: sU,
                  nextId: hU,
                  node: DU
                }), pU.add(DU.id))
              };
              for (const sU of this.mapRemoves) this.mapRemoves.delete(sU), this.mirror.removeNodeFromMap(sU);
              for (const sU of this.movedSet) La(this.removesSubTreeCache, sU) && !this.movedSet.has(PU.parentNode(sU)) || XU(sU);
              for (const sU of this.addedSet) Ga(this.droppedSet, sU) || La(this.removesSubTreeCache, sU) ? Ga(this.movedSet, sU) ? XU(sU) : this.droppedSet.add(sU) : XU(sU);
              let dU = null;
              for (; aU.length;) {
                let UU = null;
                if (dU) {
                  const pU = this.mirror.getId(PU.parentNode(dU.value)),
                    aU = EU(dU.value); - 1 !== pU && -1 !== aU && (UU = dU)
                }
                if (!UU) {
                  let pU = aU.tail;
                  for (; pU;) {
                    const aU = pU;
                    if (pU = pU.previous, aU) {
                      const pU = this.mirror.getId(PU.parentNode(aU.value));
                      if (-1 === EU(aU.value)) continue;
                      if (-1 !== pU) {
                        UU = aU;
                        break
                      } {
                        const pU = PU.parentNode(aU.value);
                        if (pU && pU.nodeType === Node.DOCUMENT_FRAGMENT_NODE) {
                          const EU = PU.host(pU);
                          if (-1 !== this.mirror.getId(EU)) {
                            UU = aU;
                            break
                          }
                        }
                      }
                    }
                  }
                }
                if (!UU) {
                  for (; aU.head;) aU.removeNode(aU.head.value);
                  break
                }
                dU = UU.previous, aU.removeNode(UU.value), XU(UU.value)
              }
              const HU = {
                texts: this.texts.filter((UU => !this.isBlockedAtEmission(UU.node))).map((UU => {
                  const pU = UU.node,
                    aU = PU.parentNode(pU);
                  return aU && "TEXTAREA" === aU.tagName && this.genTextAreaValueMutation(aU), {
                    id: this.mirror.getId(pU),
                    value: UU.value
                  }
                })).filter((UU => !pU.has(UU.id))).filter((UU => this.mirror.has(UU.id))),
                attributes: this.attributes.filter((UU => !this.isBlockedAtEmission(UU.node))).map((UU => {
                  const {
                    attributes: pU
                  } = UU;
                  if (!this.maskAllElementAttributes && !this.maskAttributeFn && "string" == typeof pU.style) {
                    const aU = JSON.stringify(UU.styleDiff),
                      EU = JSON.stringify(UU._unchangedStyles);
                    pU.style.length > aU.length && (aU + EU).split("var(").length === pU.style.split("var(").length && (pU.style = UU.styleDiff)
                  }
                  if (this.maskAllElementAttributes || this.maskAttributeFn)
                    for (const [EU, cU] of Object.entries(pU))
                      if ("string" == typeof cU || null === cU) {
                        var aU;
                        pU[EU] = qp({
                          element: UU.node,
                          name: EU,
                          value: cU,
                          maskAllElementAttributes: this.maskAllElementAttributes,
                          maskAttributeFn: this.maskAttributeFn,
                          isGenerated: null === (aU = this.generatedAttributes.get(UU.node)) || void 0 === aU ? void 0 : aU.has(EU)
                        })
                      } return {
                    id: this.mirror.getId(UU.node),
                    attributes: pU
                  }
                })).filter((UU => !pU.has(UU.id))).filter((UU => this.mirror.has(UU.id))),
                removes: this.removes,
                adds: UU
              };
              this.texts = [], this.attributes = [], this.attributeMap = new WeakMap, this.generatedAttributes = new WeakMap, this.removes = [], this.addedSet = new Set, this.movedSet = new Set, this.droppedSet = new Set, this.removesSubTreeCache = new Set, this.movedMap = {}, (HU.texts.length || HU.attributes.length || HU.removes.length || HU.adds.length) && this.mutationCb(HU)
            })), cp(this, "bufferBelongsToIframe", (UU => this.doc === UU.contentDocument)), cp(this, "genTextAreaValueMutation", (UU => {
              let pU = this.attributeMap.get(UU);
              pU || (pU = {
                node: UU,
                attributes: {},
                styleDiff: {},
                _unchangedStyles: {}
              }, this.attributes.push(pU), this.attributeMap.set(UU, pU));
              const aU = Array.from(PU.childNodes(UU), (UU => PU.textContent(UU) || "")).join("");
              pU.attributes.value = Tp({
                element: UU,
                maskInputOptions: this.maskInputOptions,
                tagName: UU.tagName,
                type: Rp(UU),
                value: aU,
                maskInputFn: this.maskInputFn
              })
            })), cp(this, "processMutation", (UU => {
              if (!fa(UU.target, this.mirror, this.slimDOMOptions)) switch (UU.type) {
                case "characterData": {
                  const pU = PU.textContent(UU.target);
                  Ta(UU.target, this.blockClass, this.blockSelector, !1) || pU === UU.oldValue || this.texts.push({
                    value: mp(UU.target, this.maskTextClass, this.maskTextSelector, !0) && pU ? this.maskTextFn ? this.maskTextFn(pU, ra(UU.target)) : pU.replace(/[\S]/g, "*") : pU,
                    node: UU.target
                  });
                  break
                }
                case "attributes": {
                  var pU;
                  const EU = UU.target,
                    cU = fp(EU.tagName),
                    XU = UU.attributeName,
                    dU = null !== (pU = UU.attributeNamespace) && void 0 !== pU ? pU : null;
                  let HU = function(UU, pU, aU) {
                      if (!aU) return pU;
                      const EU = UU.getAttributeNodeNS(aU, pU);
                      if (EU) return EU.name;
                      if ("http://www.w3.org/1999/xlink" === aU) return `xlink:${pU}`;
                      if ("http://www.w3.org/XML/1998/namespace" === aU) return `xml:${pU}`;
                      if ("http://www.w3.org/2000/xmlns/" === aU) return "xmlns" === pU ? pU : `xmlns:${pU}`;
                      const cU = UU.lookupPrefix(aU);
                      return cU ? `${cU}:${pU}` : pU
                    }(EU, XU, dU),
                    sU = dU ? EU.getAttributeNS(dU, XU) : UU.target.getAttribute(XU);
                  if ("value" === HU) {
                    const UU = EU,
                      pU = Rp(UU);
                    sU = Tp({
                      element: UU,
                      maskInputOptions: this.maskInputOptions,
                      tagName: EU.tagName,
                      type: pU,
                      value: sU,
                      maskInputFn: this.maskInputFn
                    })
                  }
                  if (Ta(UU.target, this.blockClass, this.blockSelector, !1) || sU === UU.oldValue) return;
                  let hU = this.attributeMap.get(UU.target);
                  const DU = "iframe" === cU && "src" === HU;
                  if (DU && !this.keepIframeSrcFn(sU) && EU.contentDocument) return;
                  if ("type" === HU && "input" === cU && "password" === (UU.oldValue || "").toLowerCase() && EU.setAttribute("data-rr-is-password", "true"), !kp(cU, HU)) {
                    var aU;
                    hU || (hU = {
                      node: UU.target,
                      attributes: {},
                      styleDiff: {},
                      _unchangedStyles: {}
                    }, this.attributes.push(hU), this.attributeMap.set(UU.target, hU));
                    const pU = yp(this.doc, cU, fp(HU), sU, EU, this.dataURLOptions);
                    if (DU && !this.keepIframeSrcFn(sU) && (HU = "rr_src"), hU.attributes[HU] = pU, null === (aU = this.generatedAttributes.get(UU.target)) || void 0 === aU || aU.delete(HU), "style" === HU) {
                      if (!this.unattachedDoc) try {
                        this.unattachedDoc = document.implementation.createHTMLDocument()
                      } catch (UU) {
                        this.unattachedDoc = this.doc
                      }
                      const pU = this.unattachedDoc.createElement("span"),
                        aU = EU.style;
                      UU.oldValue && (pU.style.cssText = UU.oldValue);
                      for (const UU of Array.from(aU)) {
                        const EU = aU.getPropertyValue(UU),
                          cU = aU.getPropertyPriority(UU);
                        EU !== pU.style.getPropertyValue(UU) || cU !== pU.style.getPropertyPriority(UU) ? hU.styleDiff[UU] = "" === cU ? EU : [EU, cU] : hU._unchangedStyles[UU] = [EU, cU]
                      }
                      for (const UU of Array.from(pU.style)) "" === aU.getPropertyValue(UU) && (hU.styleDiff[UU] = !1)
                    } else if ("open" === HU && "dialog" === cU) {
                      hU.attributes.rr_open_mode = EU.matches("dialog:modal") ? "modal" : "non-modal";
                      let pU = this.generatedAttributes.get(UU.target);
                      pU || (pU = new Set, this.generatedAttributes.set(UU.target, pU)), pU.add("rr_open_mode")
                    }
                  }
                  break
                }
                case "childList":
                  if (Ta(UU.target, this.blockClass, this.blockSelector, !0)) return;
                  if ("TEXTAREA" === UU.target.tagName) return void this.genTextAreaValueMutation(UU.target);
                  UU.addedNodes.forEach((pU => this.genAdds(pU, UU.target))), UU.removedNodes.forEach((pU => {
                    const aU = this.mirror.getId(pU),
                      EU = dp(UU.target) ? this.mirror.getId(PU.host(UU.target)) : this.mirror.getId(UU.target);
                    Ta(UU.target, this.blockClass, this.blockSelector, !1) || fa(pU, this.mirror, this.slimDOMOptions) || ! function(UU, pU) {
                      return -1 !== pU.getId(UU)
                    }(pU, this.mirror) || (this.addedSet.has(pU) ? (Na(this.addedSet, pU), this.droppedSet.add(pU)) : this.addedSet.has(UU.target) && -1 === aU || Wa(UU.target, this.mirror) || (this.movedSet.has(pU) && this.movedMap[ua(aU, EU)] ? Na(this.movedSet, pU) : (this.removes.push({
                      parentId: EU,
                      id: aU,
                      isShadow: !(!dp(UU.target) || !Hp(UU.target)) || void 0
                    }), function(UU, pU) {
                      const aU = [UU];
                      for (; aU.length;) {
                        const UU = aU.pop();
                        pU.has(UU) || (pU.add(UU), PU.childNodes(UU).forEach((UU => aU.push(UU))))
                      }
                    }(pU, this.removesSubTreeCache))), this.mapRemoves.add(pU))
                  }))
              }
            })), cp(this, "genAdds", ((UU, pU) => {
              if (!this.processedNodeManager.inOtherBuffer(UU, this)) {
                if (this.addedSet.has(UU)) return this.addedSet.delete(UU), void this.addedSet.add(UU);
                if (!this.movedSet.has(UU)) {
                  if (this.mirror.hasNode(UU)) {
                    if (fa(UU, this.mirror, this.slimDOMOptions)) return;
                    this.movedSet.add(UU);
                    let aU = null;
                    pU && this.mirror.hasNode(pU) && (aU = this.mirror.getId(pU)), aU && -1 !== aU && (this.movedMap[ua(this.mirror.getId(UU), aU)] = !0)
                  } else this.addedSet.add(UU), this.droppedSet.delete(UU);
                  if (!Ta(UU, this.blockClass, this.blockSelector, !1)) {
                    if (UU.nodeType === UU.TEXT_NODE) return;
                    const pU = PU.childNodes(UU);
                    for (let UU = 0, aU = pU.length; aU > UU; UU++) {
                      const aU = pU[UU];
                      aU && this.genAdds(aU)
                    }
                    if (Fa(UU)) {
                      const pU = PU.childNodes(PU.shadowRoot(UU));
                      for (let aU = 0, EU = pU.length; EU > aU; aU++) {
                        const EU = pU[aU];
                        EU && (this.processedNodeManager.add(EU, this), this.genAdds(EU, UU))
                      }
                    }
                  }
                }
              }
            }))
          }
          init(UU) {
            ["mutationCb", "blockClass", "blockSelector", "maskTextClass", "maskTextSelector", "inlineStylesheet", "maskInputOptions", "maskTextFn", "maskInputFn", "maskAllElementAttributes", "maskAttributeFn", "keepIframeSrcFn", "recordCanvas", "canvasMaskingConfigured", "inlineImages", "slimDOMOptions", "dataURLOptions", "doc", "mirror", "iframeManager", "stylesheetManager", "shadowDomManager", "canvasManager", "processedNodeManager"].forEach((pU => {
              this[pU] = UU[pU]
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
            for (const UU of this.mapRemoves) this.mapRemoves.delete(UU), this.mirror.removeNodeFromMap(UU)
          }
          isBlockedAtEmission(UU) {
            const pU = this.blockClass,
              aU = pU && "string" != typeof pU && (pU.global || pU.sticky) ? new RegExp(pU) : null;
            for (; UU;) {
              if (aU && (aU.lastIndex = 0), Ta(UU, aU || pU, this.blockSelector, !0)) return !0;
              const EU = "getRootNode" in UU ? PU.getRootNode(UU) : null;
              UU = (null == EU ? void 0 : EU.nodeType) === Node.DOCUMENT_FRAGMENT_NODE ? PU.host(EU) : null
            }
            return !1
          }
        };

      function Na(UU, pU) {
        const aU = [pU];
        for (; aU.length;) {
          const pU = aU.pop();
          if (UU.delete(pU), pU.nodeType === pU.TEXT_NODE) continue;
          const EU = PU.childNodes(pU);
          for (let UU = 0, cU = EU.length; cU > UU; UU++) {
            const pU = EU[UU];
            pU && aU.push(pU)
          }
        }
      }

      function La(UU, pU, aU) {
        return 0 !== UU.size && function(UU, pU) {
          const aU = PU.parentNode(pU);
          return !!aU && UU.has(aU)
        }(UU, pU)
      }

      function Ga(UU, pU) {
        if (0 === UU.size) return !1;
        let aU = PU.parentNode(pU);
        for (; aU;) {
          if (UU.has(aU)) return !0;
          aU = PU.parentNode(aU)
        }
        return !1
      }

      function Sa(UU) {
        za = UU
      }
      var ia = function(UU) {
          let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "rrweb";
          return za ? function() {
            try {
              return UU(...arguments)
            } catch (UU) {
              if (za && !0 === za(UU, pU)) return;
              throw UU
            }
          } : UU
        },
        ja = [];

      function ea(UU) {
        try {
          if ("composedPath" in UU) {
            const pU = UU.composedPath();
            if (pU.length) return pU[0]
          } else if ("path" in UU && UU.path.length) return UU.path[0]
        } catch (UU) {}
        return UU && UU.target
      }

      function Qa(UU, pU) {
        const aU = new Ya;
        let EU;
        aU.init(UU);
        try {
          EU = new(RU())(ia(aU.processMutations.bind(aU)));
          const cU = {
            attributes: !0,
            attributeOldValue: !0,
            characterData: !0,
            characterDataOldValue: !0,
            childList: !0,
            subtree: !0
          };
          return UU.attributeFilter && UU.attributeFilter.length > 0 && (cU.attributeFilter = UU.attributeFilter), EU.observe(pU, cU), ja.push(aU), {
            observer: EU,
            buffer: aU
          }
        } catch (UU) {
          try {
            null == EU || EU.disconnect(), aU.destroy(), aU.reset()
          } catch (UU) {}
          throw UU
        }
      }

      function ta(UU) {
        let {
          scrollCb: pU,
          doc: aU,
          mirror: EU,
          blockClass: cU,
          blockSelector: XU,
          sampling: dU
        } = UU;
        const HU = new Map,
          sU = UU => {
            const dU = ea(UU);
            if (!dU || Ta(dU, cU, XU, !0)) return;
            const sU = EU.getId(dU);
            let hU, DU;
            if (dU === aU && aU.defaultView) {
              const UU = Va(aU.defaultView);
              hU = UU.left, DU = UU.top
            } else hU = dU.scrollLeft, DU = dU.scrollTop;
            const vU = `${hU},${DU}`;
            HU.get(sU) !== vU && (HU.set(sU, vU), pU({
              id: sU,
              x: hU,
              y: DU
            }))
          },
          hU = [Ha("scroll", ia(na(ia((UU => sU(UU))), dU.scroll || 100)), aU)];
        return "onscrollend" in aU && hU.push(Ha("scrollend", ia(sU), aU)), () => hU.forEach((UU => UU()))
      }

      function Ja(UU, pU) {
        for (let aU = ja.length - 1; aU >= 0; aU--) {
          const EU = ja[aU];
          if (!EU) continue;
          let cU = EU.bufferBelongsToIframe(UU);
          !cU && pU && pU.has(EU.bufferDoc()) && (cU = !0), cU && (EU.reset(), ja.splice(aU, 1))
        }
      }
      var ya = ["INPUT", "TEXTAREA", "SELECT"],
        ka = new WeakMap;

      function oa(UU) {
        return function UU(pU, aU) {
          if (UE("CSSGroupingRule") && pU.parentRule instanceof CSSGroupingRule || UE("CSSMediaRule") && pU.parentRule instanceof CSSMediaRule || UE("CSSSupportsRule") && pU.parentRule instanceof CSSSupportsRule || UE("CSSConditionRule") && pU.parentRule instanceof CSSConditionRule) {
            const EU = Array.from(pU.parentRule.cssRules).indexOf(pU);
            return aU.unshift(EU), UU(pU.parentRule, aU)
          }
          if (pU.parentStyleSheet) {
            const UU = Array.from(pU.parentStyleSheet.cssRules).indexOf(pU);
            aU.unshift(UU)
          }
          return aU
        }(UU, [])
      }

      function ga(UU, pU, aU) {
        let EU, cU;
        return UU ? (UU.ownerNode ? EU = pU.getId(UU.ownerNode) : cU = aU.getId(UU), {
          styleId: cU,
          id: EU
        }) : {}
      }

      function ma(UU, pU) {
        let {
          mirror: aU,
          stylesheetManager: EU
        } = UU;
        var cU, XU;
        let dU = null;
        dU = aU.getId("#document" === pU.nodeName ? pU : PU.host(pU));
        const HU = "#document" === pU.nodeName ? null === (cU = pU.defaultView) || void 0 === cU ? void 0 : cU.Document : null === (XU = pU.ownerDocument) || void 0 === XU || null === (XU = XU.defaultView) || void 0 === XU ? void 0 : XU.ShadowRoot,
          sU = (null == HU ? void 0 : HU.prototype) ? Object.getOwnPropertyDescriptor(null == HU ? void 0 : HU.prototype, "adoptedStyleSheets") : void 0;
        return null !== dU && -1 !== dU && HU && sU ? (Object.defineProperty(pU, "adoptedStyleSheets", {
          configurable: sU.configurable,
          enumerable: sU.enumerable,
          get() {
            var UU;
            return null === (UU = sU.get) || void 0 === UU ? void 0 : UU.call(this)
          },
          set(UU) {
            let pU;
            try {
              var aU;
              pU = null === (aU = sU.set) || void 0 === aU ? void 0 : aU.call(this, UU)
            } catch (UU) {
              if (UU && "object" == typeof UU && "NotAllowedError" === UU.name) return;
              throw UU
            }
            if (null !== dU && -1 !== dU) try {
              EU.adoptStyleSheets(UU, dU)
            } catch (UU) {}
            return pU
          }
        }), ia((() => {
          Object.defineProperty(pU, "adoptedStyleSheets", {
            configurable: sU.configurable,
            enumerable: sU.enumerable,
            get: sU.get,
            set: sU.set
          })
        }))) : () => {}
      }
      var wa = new Set;

      function Oa(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const aU = UU.doc.defaultView;
        if (!aU) return () => {};
        let cU, XU;
        ! function(UU, pU) {
          const {
            mutationCb: aU,
            mousemoveCb: EU,
            mouseInteractionCb: cU,
            scrollCb: XU,
            viewportResizeCb: dU,
            inputCb: HU,
            mediaInteractionCb: sU,
            styleSheetRuleCb: hU,
            styleDeclarationCb: DU,
            canvasMutationCb: vU,
            fontCb: AU,
            selectionCb: nU,
            customElementCb: MU
          } = UU;
          UU.mutationCb = function() {
            pU.mutation && pU.mutation(...arguments), aU(...arguments)
          }, UU.mousemoveCb = function() {
            pU.mousemove && pU.mousemove(...arguments), EU(...arguments)
          }, UU.mouseInteractionCb = function() {
            pU.mouseInteraction && pU.mouseInteraction(...arguments), cU(...arguments)
          }, UU.scrollCb = function() {
            pU.scroll && pU.scroll(...arguments), XU(...arguments)
          }, UU.viewportResizeCb = function() {
            pU.viewportResize && pU.viewportResize(...arguments), dU(...arguments)
          }, UU.inputCb = function() {
            pU.input && pU.input(...arguments), HU(...arguments)
          }, UU.mediaInteractionCb = function() {
            pU.mediaInteaction && pU.mediaInteaction(...arguments), sU(...arguments)
          }, UU.styleSheetRuleCb = function() {
            pU.styleSheetRule && pU.styleSheetRule(...arguments), hU(...arguments)
          }, UU.styleDeclarationCb = function() {
            pU.styleDeclaration && pU.styleDeclaration(...arguments), DU(...arguments)
          }, UU.canvasMutationCb = function() {
            pU.canvasMutation && pU.canvasMutation(...arguments), vU(...arguments)
          }, UU.fontCb = function() {
            pU.font && pU.font(...arguments), AU(...arguments)
          }, UU.selectionCb = function() {
            pU.selection && pU.selection(...arguments), nU(...arguments)
          }, UU.customElementCb = function() {
            pU.customElement && pU.customElement(...arguments), MU(...arguments)
          }
        }(UU, pU);
        const dU = [],
          HU = ia((() => {
            try {
              if (XU) try {
                XU.destroy(), XU.reset()
              } finally {
                const UU = ja.indexOf(XU); - 1 !== UU && ja.splice(UU, 1)
              }
              UU.shadowDomManager.resetForDoc(UU.doc), null == cU || cU.disconnect()
            } finally {
              Da(dU)
            }
          })),
          vU = (UU, pU) => {
            const aU = ia((() => {
              try {
                return pU()
              } catch (pU) {
                throw wa.add(UU), pU
              }
            }))();
            "function" == typeof aU && dU.push(aU)
          };
        try {
          if (UU.recordDOM && vU("mutation", (() => {
              const pU = Qa(UU, UU.doc);
              cU = pU.observer, XU = pU.buffer
            })), vU("move", (() => function(UU) {
              let {
                mousemoveCb: pU,
                sampling: aU,
                doc: EU,
                mirror: cU
              } = UU;
              if (!1 === aU.mousemove) return () => {};
              const XU = "number" == typeof aU.mousemove ? aU.mousemove : 50,
                dU = "number" == typeof aU.mousemoveCallback ? aU.mousemoveCallback : 500;
              let HU, hU = [];
              const DU = na(ia((UU => {
                  const aU = Date.now() - HU;
                  pU(hU.map((UU => (UU.timeOffset -= aU, UU))), UU), hU = [], HU = null
                })), dU),
                vU = ia(na(ia((UU => {
                  const pU = ea(UU),
                    {
                      clientX: aU,
                      clientY: EU
                    } = qa(UU) ? UU.changedTouches[0] : UU;
                  HU || (HU = Ka()), hU.push({
                    x: aU,
                    y: EU,
                    id: cU.getId(pU),
                    timeOffset: Ka() - HU
                  }), DU("undefined" != typeof DragEvent && UU instanceof DragEvent ? sU.Drag : UU instanceof MouseEvent ? sU.MouseMove : sU.TouchMove)
                })), XU, {
                  trailing: !1
                })),
                AU = [Ha("mousemove", vU, EU), Ha("touchmove", vU, EU), Ha("drag", vU, EU)];
              return ia((() => {
                AU.forEach((UU => UU()))
              }))
            }(UU))), vU("mouseInteraction", (() => function(UU) {
              let {
                mouseInteractionCb: pU,
                doc: aU,
                mirror: cU,
                blockClass: XU,
                blockSelector: dU,
                sampling: HU
              } = UU;
              if (!1 === HU.mouseInteraction) return () => {};
              const sU = !0 === HU.mouseInteraction || void 0 === HU.mouseInteraction ? {} : HU.mouseInteraction,
                vU = [];
              let AU = null;
              return Object.keys(hU).filter((UU => Number.isNaN(Number(UU)) && !UU.endsWith("_Departed") && !1 !== sU[UU])).forEach((UU => {
                let HU = fp(UU);
                const sU = (UU => aU => {
                  const HU = ea(aU);
                  if (Ta(HU, XU, dU, !0)) return;
                  let sU = null,
                    vU = UU;
                  if ("pointerType" in aU) {
                    switch (aU.pointerType) {
                      case "mouse":
                        sU = DU.Mouse;
                        break;
                      case "touch":
                        sU = DU.Touch;
                        break;
                      case "pen":
                        sU = DU.Pen
                    }
                    sU === DU.Touch && (hU[UU] === hU.MouseDown ? vU = "TouchStart" : hU[UU] === hU.MouseUp && (vU = "TouchEnd"))
                  } else qa(aU) && (sU = DU.Touch);
                  null !== sU ? (AU = sU, (vU.startsWith("Touch") && sU === DU.Touch || vU.startsWith("Mouse") && sU === DU.Mouse) && (sU = null)) : hU[UU] === hU.Click && (sU = AU, AU = null);
                  const nU = qa(aU) ? aU.changedTouches[0] : aU;
                  if (!nU) return;
                  const MU = cU.getId(HU),
                    {
                      clientX: KU,
                      clientY: VU
                    } = nU;
                  ia(pU)(EU({
                    type: hU[vU],
                    id: MU,
                    x: KU,
                    y: VU
                  }, null !== sU && {
                    pointerType: sU
                  }))
                })(UU);
                if (window.PointerEvent) switch (hU[UU]) {
                  case hU.MouseDown:
                  case hU.MouseUp:
                    HU = HU.replace("mouse", "pointer");
                    break;
                  case hU.TouchStart:
                  case hU.TouchEnd:
                    return
                }
                vU.push(Ha(HU, sU, aU))
              })), ia((() => {
                vU.forEach((UU => UU()))
              }))
            }(UU))), vU("scroll", (() => ta(UU))), vU("viewportResize", (() => function(UU, pU) {
              let {
                viewportResizeCb: aU
              } = UU, {
                win: EU
              } = pU, cU = -1, XU = -1;
              return Ha("resize", ia(na(ia((() => {
                const UU = ba(),
                  pU = Ca();
                cU === UU && XU === pU || (aU({
                  width: Number(pU),
                  height: Number(UU)
                }), cU = UU, XU = pU)
              })), 200)), EU)
            }(UU, {
              win: aU
            }))), vU("input", (() => function(UU) {
              let {
                inputCb: pU,
                doc: aU,
                mirror: cU,
                blockClass: XU,
                blockSelector: dU,
                ignoreClass: HU,
                ignoreSelector: sU,
                maskInputOptions: hU,
                maskInputFn: DU,
                sampling: vU,
                userTriggeredOnInput: AU
              } = UU;

              function nU(UU) {
                let pU = ea(UU);
                const EU = UU.isTrusted,
                  cU = aU.defaultView;
                if (pU && cU && !(pU instanceof cU.HTMLElement)) return;
                const vU = pU && pU.tagName;
                if (pU && "OPTION" === vU && (pU = PU.parentElement(pU)), !pU || !vU || 0 > ya.indexOf(vU) || Ta(pU, XU, dU, !0)) return;
                if (pU.classList.contains(HU) || sU && pU.matches(sU)) return;
                let nU = pU.value,
                  KU = !1;
                const VU = Rp(pU) || "";
                "radio" === VU || "checkbox" === VU ? KU = pU.checked : (hU[vU.toLowerCase()] || hU[VU]) && (nU = Tp({
                  element: pU,
                  maskInputOptions: hU,
                  tagName: vU,
                  type: VU,
                  value: nU,
                  maskInputFn: DU
                })), MU(pU, AU ? {
                  text: nU,
                  isChecked: KU,
                  userTriggered: EU
                } : {
                  text: nU,
                  isChecked: KU
                });
                const bU = pU.name;
                "radio" === VU && bU && KU && aU.querySelectorAll(`input[type="radio"][name="${bU}"]`).forEach((UU => {
                  if (UU !== pU) {
                    const pU = UU.value;
                    MU(UU, AU ? {
                      text: pU,
                      isChecked: !KU,
                      userTriggered: !1
                    } : {
                      text: pU,
                      isChecked: !KU
                    })
                  }
                }))
              }

              function MU(UU, aU) {
                const XU = ka.get(UU);
                if (!XU || XU.text !== aU.text || XU.isChecked !== aU.isChecked) {
                  ka.set(UU, aU);
                  const XU = cU.getId(UU);
                  ia(pU)(EU(EU({}, aU), {}, {
                    id: XU
                  }))
                }
              }
              const KU = ("last" === vU.input ? ["change"] : ["input", "change"]).map((UU => Ha(UU, ia(nU), aU))),
                VU = aU.defaultView;
              if (!VU) return () => {
                KU.forEach((UU => UU()))
              };
              const bU = VU.Object.getOwnPropertyDescriptor(VU.HTMLInputElement.prototype, "value");
              return bU && bU.set && KU.push(...[
                [VU.HTMLInputElement.prototype, "value"],
                [VU.HTMLInputElement.prototype, "checked"],
                [VU.HTMLSelectElement.prototype, "value"],
                [VU.HTMLTextAreaElement.prototype, "value"],
                [VU.HTMLSelectElement.prototype, "selectedIndex"],
                [VU.HTMLOptionElement.prototype, "selected"]
              ].map((UU => Ma(UU[0], UU[1], {
                set() {
                  ia(nU)({
                    target: this,
                    isTrusted: !1
                  })
                }
              }, !1, VU)))), ia((() => {
                Da(KU)
              }))
            }(UU))), vU("mediaInteraction", (() => function(UU) {
              let {
                mediaInteractionCb: pU,
                blockClass: aU,
                blockSelector: EU,
                mirror: cU,
                sampling: XU,
                doc: dU
              } = UU;
              const HU = ia((UU => na(ia((XU => {
                  const dU = ea(XU);
                  if (!dU || Ta(dU, aU, EU, !0)) return;
                  const {
                    currentTime: HU,
                    volume: sU,
                    muted: hU,
                    playbackRate: DU,
                    loop: vU
                  } = dU;
                  pU({
                    type: UU,
                    id: cU.getId(dU),
                    currentTime: HU,
                    volume: sU,
                    muted: hU,
                    playbackRate: DU,
                    loop: vU
                  })
                })), XU.media || 500))),
                sU = [Ha("play", HU(AU.Play), dU), Ha("pause", HU(AU.Pause), dU), Ha("seeked", HU(AU.Seeked), dU), Ha("volumechange", HU(AU.VolumeChange), dU), Ha("ratechange", HU(AU.RateChange), dU)];
              return ia((() => {
                sU.forEach((UU => UU()))
              }))
            }(UU))), UU.recordDOM) {
            const pU = function(UU) {
              const pU = new Map,
                aU = new Set;
              let EU = !0;
              const cU = UU => {
                  if (EU) try {
                    UU()
                  } catch (UU) {}
                },
                XU = UU => {
                  var aU;
                  const EU = pU.get(UU);
                  if (EU) {
                    for (; null === (aU = EU[0]) || void 0 === aU ? void 0 : aU.ready;) {
                      const UU = EU.shift();
                      (null == UU ? void 0 : UU.emit) && cU(UU.emit)
                    }
                    0 === EU.length && pU.delete(UU)
                  }
                };
              return {
                queueMutation(UU, aU) {
                  if (!UU) return void cU(aU);
                  const EU = pU.get(UU);
                  EU ? (EU.push({
                    emit: aU,
                    ready: !0
                  }), XU(UU)) : cU(aU)
                },
                queuePendingMutation(dU, HU, sU) {
                  if (!EU) return () => {};
                  let hU = pU.get(dU);
                  hU || (hU = [], pU.set(dU, hU));
                  const DU = {
                    emit: HU,
                    ready: !1
                  };
                  hU.push(DU);
                  let vU, AU = !1,
                    nU = !1;
                  const MU = () => {
                    AU || nU || (AU = !0, void 0 !== vU && aU.delete(vU), DU.ready = !0, DU.emit = void 0, XU(dU))
                  };
                  try {
                    vU = UU.setTimeout(MU, 5e3), AU || nU ? UU.clearTimeout(vU) : aU.add(vU)
                  } catch (UU) {
                    MU()
                  }
                  return pU => {
                    !nU && EU && (nU = !0, void 0 !== vU && (UU.clearTimeout(vU), aU.delete(vU)), AU ? pU && cU(sU) : (DU.ready = !0, pU || (DU.emit = void 0), XU(dU)))
                  }
                },
                reset() {
                  EU = !1, aU.forEach((pU => UU.clearTimeout(pU))), aU.clear(), pU.clear()
                }
              }
            }(aU);
            dU.push(pU.reset), vU("styleSheet", (() => function(UU, pU) {
              let {
                styleSheetRuleCb: aU,
                mirror: EU,
                stylesheetManager: cU
              } = UU, {
                win: XU,
                mutationQueue: dU
              } = pU;
              if (!XU.CSSStyleSheet || !XU.CSSStyleSheet.prototype) return () => {};
              const HU = XU.CSSStyleSheet.prototype.insertRule;
              XU.CSSStyleSheet.prototype.insertRule = new Proxy(HU, {
                apply: ia(((UU, pU, XU) => {
                  const [HU] = XU, sU = UU.apply(pU, XU);
                  cU.onCssomSheetMutation(pU);
                  const {
                    id: hU,
                    styleId: DU
                  } = ga(pU, EU, cU.styleMirror);
                  return (hU && -1 !== hU || DU && -1 !== DU) && dU.queueMutation(pU, (() => aU({
                    id: hU,
                    styleId: DU,
                    adds: [{
                      rule: HU,
                      index: sU
                    }]
                  }))), sU
                }), "host")
              }), XU.CSSStyleSheet.prototype.addRule = function(UU, pU) {
                let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.cssRules.length;
                return XU.CSSStyleSheet.prototype.insertRule.apply(this, [`${UU} { ${pU} }`, aU])
              };
              const sU = XU.CSSStyleSheet.prototype.deleteRule;
              let hU, DU;
              XU.CSSStyleSheet.prototype.deleteRule = new Proxy(sU, {
                apply: ia(((UU, pU, XU) => {
                  const [HU] = XU, sU = UU.apply(pU, XU);
                  cU.onCssomSheetMutation(pU);
                  const {
                    id: hU,
                    styleId: DU
                  } = ga(pU, EU, cU.styleMirror);
                  return (hU && -1 !== hU || DU && -1 !== DU) && dU.queueMutation(pU, (() => aU({
                    id: hU,
                    styleId: DU,
                    removes: [{
                      index: HU
                    }]
                  }))), sU
                }), "host")
              }), XU.CSSStyleSheet.prototype.removeRule = function(UU) {
                return XU.CSSStyleSheet.prototype.deleteRule.apply(this, [UU])
              }, XU.CSSStyleSheet.prototype.replace && (hU = XU.CSSStyleSheet.prototype.replace, XU.CSSStyleSheet.prototype.replace = new Proxy(hU, {
                apply: ia(((UU, pU, XU) => {
                  const [HU] = XU, sU = UU.apply(pU, XU);
                  try {
                    const UU = null == sU ? void 0 : sU.then;
                    if (pU.ownerNode || !sU || "function" != typeof UU) return sU;
                    cU.onCssomSheetMutation(pU);
                    const {
                      id: XU,
                      styleId: hU
                    } = ga(pU, EU, cU.styleMirror);
                    if (!(XU && -1 !== XU || hU && -1 !== hU)) return sU;
                    const DU = dU.queuePendingMutation(pU, (() => aU({
                      id: XU,
                      styleId: hU,
                      replace: HU
                    })), (() => {
                      const UU = vp(pU);
                      null !== UU && aU({
                        id: XU,
                        styleId: hU,
                        replace: UU
                      })
                    }));
                    try {
                      UU.call(sU, (() => DU(!0)), (() => DU(!1)))
                    } catch (aU) {
                      DU(!1)
                    }
                  } catch (aU) {}
                  return sU
                }), "host")
              })), XU.CSSStyleSheet.prototype.replaceSync && (DU = XU.CSSStyleSheet.prototype.replaceSync, XU.CSSStyleSheet.prototype.replaceSync = new Proxy(DU, {
                apply: ia(((UU, pU, XU) => {
                  const [HU] = XU, sU = UU.apply(pU, XU);
                  cU.onCssomSheetMutation(pU);
                  const {
                    id: hU,
                    styleId: DU
                  } = ga(pU, EU, cU.styleMirror);
                  return (hU && -1 !== hU || DU && -1 !== DU) && dU.queueMutation(pU, (() => aU({
                    id: hU,
                    styleId: DU,
                    replaceSync: HU
                  }))), sU
                }), "host")
              }));
              const vU = {};
              pE("CSSGroupingRule") ? vU.CSSGroupingRule = XU.CSSGroupingRule : (pE("CSSMediaRule") && (vU.CSSMediaRule = XU.CSSMediaRule), pE("CSSConditionRule") && (vU.CSSConditionRule = XU.CSSConditionRule), pE("CSSSupportsRule") && (vU.CSSSupportsRule = XU.CSSSupportsRule));
              const AU = {};
              return Object.entries(vU).forEach((UU => {
                let [pU, XU] = UU;
                AU[pU] = {
                  insertRule: XU.prototype.insertRule,
                  deleteRule: XU.prototype.deleteRule
                }, XU.prototype.insertRule = new Proxy(AU[pU].insertRule, {
                  apply: ia(((UU, pU, XU) => {
                    const [HU] = XU, sU = UU.apply(pU, XU);
                    cU.onCssomSheetMutation(pU.parentStyleSheet);
                    const {
                      id: hU,
                      styleId: DU
                    } = ga(pU.parentStyleSheet, EU, cU.styleMirror);
                    if (pU.parentStyleSheet && (hU && -1 !== hU || DU && -1 !== DU)) {
                      const UU = [...oa(pU), sU];
                      dU.queueMutation(pU.parentStyleSheet, (() => aU({
                        id: hU,
                        styleId: DU,
                        adds: [{
                          rule: HU,
                          index: UU
                        }]
                      })))
                    }
                    return sU
                  }), "host")
                }), XU.prototype.deleteRule = new Proxy(AU[pU].deleteRule, {
                  apply: ia(((UU, pU, XU) => {
                    const [HU] = XU, sU = UU.apply(pU, XU);
                    cU.onCssomSheetMutation(pU.parentStyleSheet);
                    const {
                      id: hU,
                      styleId: DU
                    } = ga(pU.parentStyleSheet, EU, cU.styleMirror);
                    if (pU.parentStyleSheet && (hU && -1 !== hU || DU && -1 !== DU)) {
                      const UU = [...oa(pU), HU];
                      dU.queueMutation(pU.parentStyleSheet, (() => aU({
                        id: hU,
                        styleId: DU,
                        removes: [{
                          index: UU
                        }]
                      })))
                    }
                    return sU
                  }), "host")
                })
              })), ia((() => {
                XU.CSSStyleSheet.prototype.insertRule = HU, XU.CSSStyleSheet.prototype.deleteRule = sU, hU && (XU.CSSStyleSheet.prototype.replace = hU), DU && (XU.CSSStyleSheet.prototype.replaceSync = DU), Object.entries(vU).forEach((UU => {
                  let [pU, aU] = UU;
                  aU.prototype.insertRule = AU[pU].insertRule, aU.prototype.deleteRule = AU[pU].deleteRule
                }))
              }))
            }(UU, {
              win: aU,
              mutationQueue: pU
            }))), vU("adoptedStyleSheet", (() => ma(UU, UU.doc))), vU("styleDeclaration", (() => function(UU, pU) {
              let {
                styleDeclarationCb: aU,
                mirror: EU,
                ignoreCSSAttributes: cU,
                stylesheetManager: XU
              } = UU, {
                win: dU,
                mutationQueue: HU
              } = pU;
              const sU = dU.CSSStyleDeclaration.prototype.setProperty;
              dU.CSSStyleDeclaration.prototype.setProperty = new Proxy(sU, {
                apply: ia(((UU, pU, dU) => {
                  var sU;
                  const [hU, DU, vU] = dU, AU = UU.apply(pU, dU);
                  if (cU.has(hU)) return AU;
                  const nU = null === (sU = pU.parentRule) || void 0 === sU ? void 0 : sU.parentStyleSheet;
                  XU.onCssomSheetMutation(nU);
                  const {
                    id: MU,
                    styleId: KU
                  } = ga(nU, EU, XU.styleMirror);
                  if (MU && -1 !== MU || KU && -1 !== KU) {
                    const UU = oa(pU.parentRule);
                    HU.queueMutation(nU, (() => aU({
                      id: MU,
                      styleId: KU,
                      set: {
                        property: hU,
                        value: DU,
                        priority: vU
                      },
                      index: UU
                    })))
                  }
                  return AU
                }), "host")
              });
              const hU = dU.CSSStyleDeclaration.prototype.removeProperty;
              return dU.CSSStyleDeclaration.prototype.removeProperty = new Proxy(hU, {
                apply: ia(((UU, pU, dU) => {
                  var sU;
                  const [hU] = dU, DU = UU.apply(pU, dU);
                  if (cU.has(hU)) return DU;
                  const vU = null === (sU = pU.parentRule) || void 0 === sU ? void 0 : sU.parentStyleSheet;
                  XU.onCssomSheetMutation(vU);
                  const {
                    id: AU,
                    styleId: nU
                  } = ga(vU, EU, XU.styleMirror);
                  if (AU && -1 !== AU || nU && -1 !== nU) {
                    const UU = oa(pU.parentRule);
                    HU.queueMutation(vU, (() => aU({
                      id: AU,
                      styleId: nU,
                      remove: {
                        property: hU
                      },
                      index: UU
                    })))
                  }
                  return DU
                }), "host")
              }), ia((() => {
                dU.CSSStyleDeclaration.prototype.setProperty = sU, dU.CSSStyleDeclaration.prototype.removeProperty = hU
              }))
            }(UU, {
              win: aU,
              mutationQueue: pU
            }))), UU.collectFonts && vU("font", (() => function(UU) {
              let {
                fontCb: pU,
                doc: aU
              } = UU;
              const EU = aU.defaultView;
              if (!EU) return () => {};
              const cU = [],
                XU = new WeakMap,
                dU = EU.FontFace;
              EU.FontFace = function(UU, pU, aU) {
                const EU = new dU(UU, pU, aU);
                return XU.set(EU, {
                  family: UU,
                  buffer: "string" != typeof pU,
                  descriptors: aU,
                  fontSource: "string" == typeof pU ? pU : JSON.stringify(Array.from(new Uint8Array(pU)))
                }), EU
              };
              const HU = FU(aU.fonts, "add", (function(UU) {
                return function(aU) {
                  return setTimeout(ia((() => {
                    const UU = XU.get(aU);
                    UU && (pU(UU), XU.delete(aU))
                  })), 0), UU.apply(this, [aU])
                }
              }));
              return cU.push((() => {
                EU.FontFace = dU
              })), cU.push(HU), ia((() => {
                cU.forEach((UU => UU()))
              }))
            }(UU)))
          }
          vU("selection", (() => function(UU) {
            const {
              doc: pU,
              mirror: aU,
              blockClass: EU,
              blockSelector: cU,
              selectionCb: XU
            } = UU;
            let dU = !0;
            const HU = ia((() => {
              const UU = pU.getSelection();
              if (!UU || dU && (null == UU ? void 0 : UU.isCollapsed)) return;
              dU = UU.isCollapsed || !1;
              const HU = [],
                sU = UU.rangeCount || 0;
              for (let pU = 0; sU > pU; pU++) {
                const {
                  startContainer: XU,
                  startOffset: dU,
                  endContainer: sU,
                  endOffset: hU
                } = UU.getRangeAt(pU);
                Ta(XU, EU, cU, !0) || Ta(sU, EU, cU, !0) || HU.push({
                  start: aU.getId(XU),
                  startOffset: dU,
                  end: aU.getId(sU),
                  endOffset: hU
                })
              }
              XU({
                LA: HU
              })
            }));
            return HU(), Ha("selectionchange", HU)
          }(UU))), vU("customElement", (() => function(UU) {
            let {
              doc: pU,
              customElementCb: aU
            } = UU;
            const EU = pU.defaultView;
            return EU && EU.customElements ? FU(EU.customElements, "define", (function(UU) {
              return function(pU, EU, cU) {
                try {
                  aU({
                    define: {
                      name: pU
                    }
                  })
                } catch (UU) {
                  console.warn(`Custom element callback failed for ${pU}`)
                }
                return UU.apply(this, [pU, EU, cU])
              }
            })) : () => {}
          }(UU)));
          for (const pU of UU.plugins) vU(`plugin:${pU.name}`, (() => pU.observer(pU.callback, aU, pU.options)))
        } catch (UU) {
          try {
            HU()
          } catch (UU) {}
          throw UU
        }
        return HU
      }

      function UE(UU) {
        return void 0 !== window[UU]
      }

      function pE(UU) {
        return Boolean(void 0 !== window[UU] && window[UU].prototype && "insertRule" in window[UU].prototype && "deleteRule" in window[UU].prototype)
      }
      var aE = class {
          constructor(UU) {
            cp(this, "generateIdFn", void 0), cp(this, "iframeRemoteIdToLocalIdMap", new WeakMap), cp(this, "iframeLocalIdToRemoteIdMap", new WeakMap), this.generateIdFn = UU
          }
          getId(UU, pU, aU, EU) {
            if (0 > pU) return pU;
            const cU = aU || this.getRemoteIdToLocalIdMap(UU),
              XU = EU || this.getLocalIdToRemoteIdMap(UU);
            let dU = cU.get(pU);
            return void 0 === dU && (dU = this.generateIdFn(), cU.set(pU, dU), XU.set(dU, pU)), dU
          }
          getIds(UU, pU) {
            const aU = this.getRemoteIdToLocalIdMap(UU),
              EU = this.getLocalIdToRemoteIdMap(UU);
            return pU.map((pU => this.getId(UU, pU, aU, EU)))
          }
          getRemoteId(UU, pU, aU) {
            var EU;
            return "number" != typeof pU || 0 > pU ? pU : null !== (EU = (aU || this.getLocalIdToRemoteIdMap(UU)).get(pU)) && void 0 !== EU ? EU : -1
          }
          getRemoteIds(UU, pU) {
            const aU = this.getLocalIdToRemoteIdMap(UU);
            return pU.map((pU => this.getRemoteId(UU, pU, aU)))
          }
          reset(UU) {
            if (!UU) return this.iframeRemoteIdToLocalIdMap = new WeakMap, void(this.iframeLocalIdToRemoteIdMap = new WeakMap);
            this.iframeRemoteIdToLocalIdMap.delete(UU), this.iframeLocalIdToRemoteIdMap.delete(UU)
          }
          getRemoteIdToLocalIdMap(UU) {
            let pU = this.iframeRemoteIdToLocalIdMap.get(UU);
            return pU || (pU = new Map, this.iframeRemoteIdToLocalIdMap.set(UU, pU)), pU
          }
          getLocalIdToRemoteIdMap(UU) {
            let pU = this.iframeLocalIdToRemoteIdMap.get(UU);
            return pU || (pU = new Map, this.iframeLocalIdToRemoteIdMap.set(UU, pU)), pU
          }
        },
        EE = class {
          constructor(UU) {
            cp(this, "iframes", new WeakMap), cp(this, "crossOriginIframeMap", new WeakMap), cp(this, "crossOriginIframeMirror", new aE(Gp)), cp(this, "crossOriginIframeStyleMirror", void 0), cp(this, "crossOriginIframeRootIdMap", new WeakMap), cp(this, "mirror", void 0), cp(this, "mutationCb", void 0), cp(this, "wrappedEmit", void 0), cp(this, "loadListener", void 0), cp(this, "pageHideListener", void 0), cp(this, "stylesheetManager", void 0), cp(this, "recordCrossOriginIframes", void 0), cp(this, "messageHandler", void 0), cp(this, "nestedIframeListeners", new Map), cp(this, "attachedWindows", new WeakMap), cp(this, "attachedDocuments", new WeakMap), cp(this, "attachedIframes", new Map), cp(this, "loadListenerDisposers", new WeakMap), cp(this, "iframeElementsById", new Map), cp(this, "pageHideHandlers", new WeakMap), this.mutationCb = UU.mutationCb, this.wrappedEmit = UU.wrappedEmit, this.stylesheetManager = UU.stylesheetManager, this.recordCrossOriginIframes = UU.recordCrossOriginIframes, this.crossOriginIframeStyleMirror = new aE(this.stylesheetManager.styleMirror.generateId.bind(this.stylesheetManager.styleMirror)), this.mirror = UU.mirror, this.messageHandler = this.handleMessage.bind(this), this.recordCrossOriginIframes && window.addEventListener("message", this.messageHandler)
          }
          addIframe(UU) {
            this.iframes.set(UU, !0), UU.contentWindow && this.crossOriginIframeMap.set(UU.contentWindow, UU)
          }
          registerLoadListenerDisposer(UU, pU) {
            let aU = this.loadListenerDisposers.get(UU);
            aU || (aU = new Set, this.loadListenerDisposers.set(UU, aU)), aU.add(pU);
            const EU = this.mirror.getId(UU); - 1 !== EU && this.iframeElementsById.set(EU, UU)
          }
          getIframeElementById(UU) {
            var pU, aU, EU;
            return null !== (pU = null !== (aU = null === (EU = this.attachedIframes.get(UU)) || void 0 === EU ? void 0 : EU.element) && void 0 !== aU ? aU : this.iframeElementsById.get(UU)) && void 0 !== pU ? pU : null
          }
          forgetIframeId(UU) {
            this.attachedIframes.delete(UU), this.iframeElementsById.delete(UU)
          }
          disposeLoadListeners(UU) {
            const pU = this.loadListenerDisposers.get(UU);
            pU && (pU.forEach((UU => ha(UU))), this.loadListenerDisposers.delete(UU))
          }
          removePageHideListener(UU) {
            const pU = this.pageHideHandlers.get(UU);
            pU && (pU.forEach((UU => {
              let {
                win: pU,
                handler: aU
              } = UU;
              sa(pU, "pagehide", aU)
            })), this.pageHideHandlers.delete(UU))
          }
          addLoadListener(UU) {
            this.loadListener = UU
          }
          addPageHideListener(UU) {
            this.pageHideListener = UU
          }
          removeLoadListener() {
            this.loadListener = void 0
          }
          trackIframeContent(UU, pU) {
            const aU = this.mirror.getId(UU);
            return this.attachedIframes.set(aU, {
              element: UU,
              content: pU
            }), aU
          }
          attachIframe(UU, pU) {
            var aU;
            const EU = this.trackIframeContent(UU, pU);
            if (UU.contentDocument) {
              let pU = this.attachedDocuments.get(UU);
              pU || (pU = new Set, this.attachedDocuments.set(UU, pU)), pU.add(UU.contentDocument)
            }
            this.mutationCb({
              adds: [{
                parentId: EU,
                nextId: null,
                node: pU
              }],
              removes: [],
              texts: [],
              attributes: [],
              isAttachIframe: !0
            });
            const cU = UU.contentWindow;
            if (this.recordCrossOriginIframes && cU && !this.nestedIframeListeners.has(cU)) {
              const pU = this.handleMessage.bind(this);
              ha((() => {
                cU.addEventListener("message", pU), this.nestedIframeListeners.set(cU, pU);
                let aU = this.attachedWindows.get(UU);
                aU || (aU = new Set, this.attachedWindows.set(UU, aU)), aU.add(cU)
              }))
            }
            ha((() => {
              const pU = UU.contentWindow;
              if (!pU) return;
              let aU = this.pageHideHandlers.get(UU);
              if (aU)
                for (const UU of aU)
                  if (UU.win === pU) return;
              const EU = () => {
                var pU;
                null === (pU = this.pageHideListener) || void 0 === pU || pU.call(this, UU), UU.contentDocument && this.mirror.removeNodeFromMap(UU.contentDocument)
              };
              pU.addEventListener("pagehide", EU), aU || (aU = new Set, this.pageHideHandlers.set(UU, aU)), aU.add({
                win: pU,
                handler: EU
              })
            })), null === (aU = this.loadListener) || void 0 === aU || aU.call(this, UU), UU.contentDocument && UU.contentDocument.adoptedStyleSheets && UU.contentDocument.adoptedStyleSheets.length > 0 && this.stylesheetManager.adoptStyleSheets(UU.contentDocument.adoptedStyleSheets, this.mirror.getId(UU.contentDocument))
          }
          handleMessage(UU) {
            const pU = UU;
            if ("rrweb" !== pU.data.type || pU.origin !== pU.data.origin) return;
            if (!UU.source) return;
            const aU = this.crossOriginIframeMap.get(UU.source);
            if (!aU) return;
            const EU = this.transformCrossOriginEvent(aU, pU.data.event);
            EU && this.wrappedEmit(EU, pU.data.isCheckout)
          }
          transformCrossOriginEvent(UU, pU) {
            switch (pU.type) {
              case HU.FullSnapshot: {
                this.crossOriginIframeMirror.reset(UU), this.crossOriginIframeStyleMirror.reset(UU), this.replaceIdOnNode(pU.data.node, UU);
                const aU = pU.data.node.id;
                return this.crossOriginIframeRootIdMap.set(UU, aU), this.patchRootIdOnNode(pU.data.node, aU), this.trackIframeContent(UU, pU.data.node), {
                  timestamp: pU.timestamp,
                  type: HU.IncrementalSnapshot,
                  data: {
                    source: sU.Mutation,
                    adds: [{
                      parentId: this.mirror.getId(UU),
                      nextId: null,
                      node: pU.data.node
                    }],
                    removes: [],
                    texts: [],
                    attributes: [],
                    isAttachIframe: !0
                  }
                }
              }
              case HU.Meta:
              case HU.Load:
              case HU.DomContentLoaded:
                return !1;
              case HU.Plugin:
                return pU;
              case HU.Custom:
                return this.replaceIds(pU.data.payload, UU, ["id", "parentId", "previousId", "nextId"]), pU;
              case HU.IncrementalSnapshot:
                switch (pU.data.source) {
                  case sU.Mutation:
                    return pU.data.adds.forEach((pU => {
                      this.replaceIds(pU, UU, ["parentId", "nextId", "previousId"]), this.replaceIdOnNode(pU.node, UU);
                      const aU = this.crossOriginIframeRootIdMap.get(UU);
                      aU && this.patchRootIdOnNode(pU.node, aU)
                    })), pU.data.removes.forEach((pU => {
                      this.replaceIds(pU, UU, ["parentId", "id"])
                    })), pU.data.attributes.forEach((pU => {
                      this.replaceIds(pU, UU, ["id"])
                    })), pU.data.texts.forEach((pU => {
                      this.replaceIds(pU, UU, ["id"])
                    })), pU;
                  case sU.Drag:
                  case sU.TouchMove:
                  case sU.MouseMove:
                    return pU.data.positions.forEach((pU => {
                      this.replaceIds(pU, UU, ["id"])
                    })), pU;
                  case sU.ViewportResize:
                    return !1;
                  case sU.MediaInteraction:
                  case sU.MouseInteraction:
                  case sU.Scroll:
                  case sU.CanvasMutation:
                  case sU.Input:
                    return this.replaceIds(pU.data, UU, ["id"]), pU;
                  case sU.StyleSheetRule:
                  case sU.StyleDeclaration:
                    return this.replaceIds(pU.data, UU, ["id"]), this.replaceStyleIds(pU.data, UU, ["styleId"]), pU;
                  case sU.Font:
                    return pU;
                  case sU.Selection:
                    return pU.data.LA.forEach((pU => {
                      this.replaceIds(pU, UU, ["start", "end"])
                    })), pU;
                  case sU.AdoptedStyleSheet:
                    var aU;
                    return this.replaceIds(pU.data, UU, ["id"]), this.replaceStyleIds(pU.data, UU, ["styleIds"]), null === (aU = pU.data.styles) || void 0 === aU || aU.forEach((pU => {
                      this.replaceStyleIds(pU, UU, ["styleId"])
                    })), pU
                }
            }
            return !1
          }
          replace(UU, pU, aU, EU) {
            for (const cU of EU)(Array.isArray(pU[cU]) || "number" == typeof pU[cU]) && (pU[cU] = Array.isArray(pU[cU]) ? UU.getIds(aU, pU[cU]) : UU.getId(aU, pU[cU]));
            return pU
          }
          replaceIds(UU, pU, aU) {
            return this.replace(this.crossOriginIframeMirror, UU, pU, aU)
          }
          replaceStyleIds(UU, pU, aU) {
            return this.replace(this.crossOriginIframeStyleMirror, UU, pU, aU)
          }
          replaceIdOnNode(UU, pU) {
            this.replaceIds(UU, pU, ["id", "rootId"]), "childNodes" in UU && UU.childNodes.forEach((UU => {
              this.replaceIdOnNode(UU, pU)
            }))
          }
          patchRootIdOnNode(UU, pU) {
            UU.type === nU.Document || UU.rootId || (UU.rootId = pU), "childNodes" in UU && UU.childNodes.forEach((UU => {
              this.patchRootIdOnNode(UU, pU)
            }))
          }
          removeIframeById(UU) {
            const pU = this.attachedIframes.get(UU),
              aU = (null == pU ? void 0 : pU.element) || this.iframeElementsById.get(UU) || this.mirror.getNode(UU);
            if (this.iframeElementsById.delete(UU), aU) {
              const UU = aU.contentWindow,
                pU = this.attachedWindows.get(aU);
              pU && (pU.forEach((UU => {
                const pU = this.nestedIframeListeners.get(UU);
                pU && (sa(UU, "message", pU), this.nestedIframeListeners.delete(UU)), this.crossOriginIframeMap.delete(UU)
              })), this.attachedWindows.delete(aU)), UU && this.nestedIframeListeners.has(UU) && (sa(UU, "message", this.nestedIframeListeners.get(UU)), this.nestedIframeListeners.delete(UU)), UU && this.crossOriginIframeMap.delete(UU), this.iframes.delete(aU), this.disposeLoadListeners(aU), this.removePageHideListener(aU);
              const EU = this.attachedDocuments.get(aU);
              EU && (EU.forEach((UU => {
                ha((() => this.mirror.removeNodeFromMap(UU)))
              })), ha((() => Ja(aU, EU))), this.attachedDocuments.delete(aU))
            }
            pU && this.attachedIframes.delete(UU)
          }
          cleanupDetachedIframes() {
            if (0 === this.attachedIframes.size) return;
            const UU = [];
            this.attachedIframes.forEach(((pU, aU) => {
              this.mirror.has(aU) || UU.push(aU)
            })), UU.forEach((UU => this.removeIframeById(UU)))
          }
          reattachIframes() {
            this.attachedIframes.forEach(((UU, pU) => {
              let {
                content: aU
              } = UU;
              this.mirror.has(pU) ? this.mutationCb({
                adds: [{
                  parentId: pU,
                  nextId: null,
                  node: aU
                }],
                removes: [],
                texts: [],
                attributes: [],
                isAttachIframe: !0
              }) : this.attachedIframes.delete(pU)
            }))
          }
          destroy() {
            this.recordCrossOriginIframes && sa(window, "message", this.messageHandler), this.nestedIframeListeners.forEach(((UU, pU) => {
              sa(pU, "message", UU)
            })), this.nestedIframeListeners.clear();
            const UU = new Set;
            this.iframeElementsById.forEach((pU => UU.add(pU))), this.attachedIframes.forEach((pU => {
              let {
                element: aU
              } = pU;
              return UU.add(aU)
            })), UU.forEach((UU => {
              this.disposeLoadListeners(UU), this.removePageHideListener(UU)
            })), this.crossOriginIframeMirror.reset(), this.crossOriginIframeStyleMirror.reset(), this.attachedIframes.clear(), this.crossOriginIframeMap = new WeakMap, this.iframes = new WeakMap, this.crossOriginIframeRootIdMap = new WeakMap, this.loadListenerDisposers = new WeakMap, this.pageHideHandlers = new WeakMap, this.attachedDocuments = new WeakMap, this.attachedWindows = new WeakMap, this.iframeElementsById = new Map
          }
        },
        cE = class {
          constructor(UU) {
            cp(this, "shadowDoms", new WeakSet), cp(this, "mutationCb", void 0), cp(this, "scrollCb", void 0), cp(this, "bypassOptions", void 0), cp(this, "mirror", void 0), cp(this, "restoreHandlers", []), this.mutationCb = UU.mutationCb, this.scrollCb = UU.scrollCb, this.bypassOptions = UU.bypassOptions, this.mirror = UU.mirror, this.init()
          }
          init() {
            this.reset(), this.patchAttachShadow(Element, document)
          }
          addShadowRoot(UU, pU) {
            var aU, cU;
            if (!Hp(UU)) return;
            if (this.shadowDoms.has(UU)) return;
            this.shadowDoms.add(UU);
            const XU = null !== (aU = null === (cU = PU.host(UU)) || void 0 === cU ? void 0 : cU.ownerDocument) && void 0 !== aU ? aU : pU,
              {
                observer: dU,
                buffer: HU
              } = Qa(EU(EU({}, this.bypassOptions), {}, {
                doc: XU,
                mutationCb: this.mutationCb,
                mirror: this.mirror,
                shadowDomManager: this
              }), UU);
            this.restoreHandlers.push({
              doc: XU,
              handler() {
                dU.disconnect(), HU.destroy(), HU.releaseCanvasManager();
                const UU = ja.indexOf(HU); - 1 !== UU && ja.splice(UU, 1)
              }
            }), this.restoreHandlers.push({
              doc: XU,
              handler: ta(EU(EU({}, this.bypassOptions), {}, {
                scrollCb: this.scrollCb,
                doc: UU,
                mirror: this.mirror
              }))
            }), setTimeout((() => {
              UU.adoptedStyleSheets && UU.adoptedStyleSheets.length > 0 && this.bypassOptions.stylesheetManager.adoptStyleSheets(UU.adoptedStyleSheets, this.mirror.getId(PU.host(UU))), this.restoreHandlers.push({
                doc: XU,
                handler: ma({
                  mirror: this.mirror,
                  stylesheetManager: this.bypassOptions.stylesheetManager
                }, UU)
              })
            }), 0)
          }
          observeAttachShadow(UU) {
            ha((() => {
              const pU = UU.contentWindow,
                aU = UU.contentDocument;
              pU && aU && this.patchAttachShadow(pU.Element, aU)
            }))
          }
          patchAttachShadow(UU, pU) {
            const aU = this;
            this.restoreHandlers.push({
              doc: pU,
              handler: FU(UU.prototype, "attachShadow", (function(UU) {
                return function(EU) {
                  const cU = UU.call(this, EU),
                    XU = PU.shadowRoot(this);
                  return XU && Za(this) && aU.addShadowRoot(XU, pU), cU
                }
              }))
            })
          }
          reset() {
            this.restoreHandlers.forEach((UU => {
              let {
                handler: pU
              } = UU;
              try {
                pU()
              } catch (pU) {}
            })), this.restoreHandlers = [], this.shadowDoms = new WeakSet
          }
          resetForDoc(UU) {
            const pU = [];
            for (const aU of this.restoreHandlers)
              if (aU.doc === UU) try {
                aU.handler()
              } catch (UU) {} else pU.push(aU);
            this.restoreHandlers = pU
          }
        },
        XE = "skip-frame";

      function dE(UU) {
        if ("object" != typeof UU || null === UU) return !1;
        const {
          x: pU,
          y: aU,
          width: EU,
          height: cU
        } = UU;
        return Number.isFinite(pU) && Number.isFinite(aU) && Number.isFinite(EU) && Number.isFinite(cU) && EU >= 0 && cU >= 0
      }
      for (var HE = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", sE = "undefined" == typeof Uint8Array ? [] : new Uint8Array(256), hE = 0; 64 > hE; hE++) sE[HE.charCodeAt(hE)] = hE;
      var DE = function(UU) {
          var pU, aU = new Uint8Array(UU),
            EU = aU.length,
            cU = "";
          for (pU = 0; EU > pU; pU += 3) cU += HE[aU[pU] >> 2], cU += HE[(3 & aU[pU]) << 4 | aU[pU + 1] >> 4], cU += HE[(15 & aU[pU + 1]) << 2 | aU[pU + 2] >> 6], cU += HE[63 & aU[pU + 2]];
          return EU % 3 == 2 ? cU = cU.substring(0, cU.length - 1) + "=" : EU % 3 == 1 && (cU = cU.substring(0, cU.length - 2) + "=="), cU
        },
        vE = !1,
        AE = new Map,
        nE = (UU, pU, aU) => {
          if (!UU || !VE(UU, pU) && "object" != typeof UU) return;
          const EU = function(UU, pU) {
            let aU = AE.get(UU);
            return aU || (aU = new Map, AE.set(UU, aU)), aU.has(pU) || aU.set(pU, []), aU.get(pU)
          }(aU, UU.constructor.name);
          let cU = EU.indexOf(UU);
          return -1 === cU && (cU = EU.length, EU.push(UU)), cU
        };

      function ME(UU, pU, aU, EU) {
        if (UU instanceof Array) return UU.map((UU => ME(UU, pU, aU, EU)));
        if (null === UU) return UU;
        if (UU instanceof Float32Array || UU instanceof Float64Array || UU instanceof Int32Array || UU instanceof Uint32Array || UU instanceof Uint8Array || UU instanceof Uint16Array || UU instanceof Int16Array || UU instanceof Int8Array || UU instanceof Uint8ClampedArray) return {
          rr_type: UU.constructor.name,
          args: [Object.values(UU)]
        };
        if (UU instanceof ArrayBuffer) return {
          rr_type: UU.constructor.name,
          base64: DE(UU)
        };
        if (UU instanceof DataView) return {
          rr_type: UU.constructor.name,
          args: [ME(UU.buffer, pU, aU, EU), UU.byteOffset, UU.byteLength]
        };
        if (UU instanceof HTMLImageElement) {
          const pU = UU.constructor.name,
            {
              src: aU
            } = UU;
          return {
            rr_type: pU,
            src: aU
          }
        }
        if (UU instanceof HTMLCanvasElement) {
          const pU = "HTMLImageElement";
          let aU;
          try {
            aU = UU.toDataURL(EU.type, EU.quality)
          } catch (UU) {
            throw function(UU) {
              "SecurityError" === (null == UU ? void 0 : UU.name) ? vE || (vE = !0, console.warn("[replay] canvas capture: skipping a canvas draw because its pixels cannot be read. A cross-origin image or video drawn into it taints it.", UU)): console.warn("[replay] canvas capture: skipping a canvas draw because its pixels cannot be read.", UU)
            }(UU), UU
          }
          return {
            rr_type: pU,
            src: aU
          }
        }
        return UU instanceof ImageData ? {
          rr_type: UU.constructor.name,
          args: [ME(UU.data, pU, aU, EU), UU.width, UU.height]
        } : VE(UU, pU) || "object" == typeof UU ? {
          rr_type: UU.constructor.name,
          index: nE(UU, pU, aU)
        } : UU
      }
      var KE = (UU, pU, aU, EU) => UU.map((UU => ME(UU, pU, aU, EU))),
        VE = (UU, pU) => {
          const aU = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject", "WebGLVertexArrayObjectOES"].filter((UU => "function" == typeof pU[UU]));
          return Boolean(aU.find((aU => UU instanceof pU[aU])))
        },
        bE = ["webgl", "webgl2"];

      function CE(UU) {
        return "nodeType" in UU
      }

      function rE(UU, pU, aU, cU) {
        const XU = [];
        try {
          if (cU) {
            const cU = function(UU, pU, aU) {
              const cU = UU.GPUCanvasContext;
              if ((null == cU ? void 0 : cU.prototype) && "function" == typeof cU.prototype.configure) return FU(cU.prototype, "configure", (function(cU) {
                return function(XU) {
                  const dU = function(UU) {
                    const {
                      canvas: pU
                    } = UU;
                    return pU && "object" == typeof pU ? pU : null
                  }(this);
                  if (!dU || CE(dU) && Ta(dU, pU, aU, !0)) return cU.call(this, XU);
                  CE(dU) && !("__context" in dU) && (dU.__context = "webgpu");
                  const HU = function(UU) {
                    const pU = UU.GPUTextureUsage;
                    return pU ? pU.COPY_SRC | pU.RENDER_ATTACHMENT : null
                  }(UU);
                  return cU.call(this, null !== HU && XU ? EU(EU({}, XU), {}, {
                    usage: "number" == typeof XU.usage ? XU.usage | HU : HU
                  }) : XU)
                }
              }))
            }(UU, pU, aU);
            cU && XU.push(cU)
          }
          const dU = FU(UU.HTMLCanvasElement.prototype, "getContext", (function(UU) {
            return function(EU) {
              const XU = function(UU) {
                return "experimental-webgl" === UU ? "webgl" : UU
              }(EU);
              for (var dU = arguments.length, HU = new Array(dU > 1 ? dU - 1 : 0), sU = 1; sU < dU; sU++) HU[sU - 1] = arguments[sU];
              if (!Ta(this, pU, aU, !0) && ("__context" in this || (this.__context = XU), cU && bE.includes(XU)))
                if (HU[0] && "object" == typeof HU[0]) {
                  const UU = HU[0];
                  UU.preserveDrawingBuffer || (UU.preserveDrawingBuffer = !0)
                } else HU.splice(0, 1, {
                  preserveDrawingBuffer: !0
                });
              return UU.apply(this, [EU, ...HU])
            }
          }));
          XU.push(dU)
        } catch (UU) {
          console.warn("failed to patch HTMLCanvasElement.prototype.getContext")
        }
        return () => {
          XU.forEach((UU => UU()))
        }
      }

      function TE(UU, pU, aU, EU, cU, XU, dU) {
        const HU = [],
          sU = Object.getOwnPropertyNames(UU);
        for (const hU of sU)
          if (!["isContextLost", "canvas", "drawingBufferWidth", "drawingBufferHeight"].includes(hU)) try {
            if ("function" != typeof UU[hU]) continue;
            const sU = FU(UU, hU, (function(UU) {
              return function() {
                for (var HU = arguments.length, sU = new Array(HU), DU = 0; DU < HU; DU++) sU[DU] = arguments[DU];
                const vU = UU.apply(this, sU);
                if (nE(vU, XU, this), this.canvas && "tagName" in this.canvas && !Ta(this.canvas, EU, cU, !0)) {
                  let EU;
                  try {
                    EU = KE(sU, XU, this, dU)
                  } catch (UU) {}
                  EU && aU(this.canvas, {
                    type: pU,
                    property: hU,
                    args: EU
                  })
                }
                return vU
              }
            }));
            HU.push(sU)
          } catch (XU) {
            const dU = Ma(UU, hU, {
              set(UU) {
                this.canvas && "tagName" in this.canvas && !Ta(this.canvas, EU, cU, !0) && aU(this.canvas, {
                  type: pU,
                  property: hU,
                  args: [UU],
                  setter: !0
                })
              }
            });
            HU.push(dU)
          }
        return HU
      }
      var fE = '(function() {\n\t//#region ../../../../../../setup-pnpm/node_modules/.bin/store/v11/links/@/base64-arraybuffer/1.0.2/f63fa6b5c318cf1c9f6bdd1d4292ad2f15f76f2ec78475025a2d44070e896fe9/node_modules/base64-arraybuffer/dist/base64-arraybuffer.es5.js\n\tvar chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";\n\tvar lookup = typeof Uint8Array === "undefined" ? [] : /* @__PURE__ */ new Uint8Array(256);\n\tfor (var i = 0; i < chars.length; i++) lookup[chars.charCodeAt(i)] = i;\n\tvar encode = function(arraybuffer) {\n\t\tvar bytes = new Uint8Array(arraybuffer), i, len = bytes.length, base64 = "";\n\t\tfor (i = 0; i < len; i += 3) {\n\t\t\tbase64 += chars[bytes[i] >> 2];\n\t\t\tbase64 += chars[(bytes[i] & 3) << 4 | bytes[i + 1] >> 4];\n\t\t\tbase64 += chars[(bytes[i + 1] & 15) << 2 | bytes[i + 2] >> 6];\n\t\t\tbase64 += chars[bytes[i + 2] & 63];\n\t\t}\n\t\tif (len % 3 === 2) base64 = base64.substring(0, base64.length - 1) + "=";\n\t\telse if (len % 3 === 1) base64 = base64.substring(0, base64.length - 2) + "==";\n\t\treturn base64;\n\t};\n\t//#endregion\n\t//#region ../rrweb/src/record/workers/image-bitmap-data-url-worker.ts\n\tconst lastFingerprintMap = /* @__PURE__ */ new Map();\n\tconst transparentFingerprintMap = /* @__PURE__ */ new Map();\n\tconst lastSentAtMap = /* @__PURE__ */ new Map();\n\tconst PROVIDER_KEYFRAME_INTERVAL_MS = 3e4;\n\tfunction hashPixels(data) {\n\t\tconst view = new Uint32Array(data.buffer, data.byteOffset, data.byteLength >>> 2);\n\t\tlet primaryHash = 2166136261;\n\t\tlet secondaryHash = 2654435769;\n\t\tfor (let i = 0; i < view.length; i++) {\n\t\t\tprimaryHash ^= view[i];\n\t\t\tprimaryHash = Math.imul(primaryHash, 16777619);\n\t\t\tsecondaryHash ^= view[i];\n\t\t\tsecondaryHash = Math.imul(secondaryHash, 2246822507);\n\t\t}\n\t\treturn `${(primaryHash >>> 0).toString(16)}:${(secondaryHash >>> 0).toString(16)}`;\n\t}\n\tfunction frameFingerprint(width, height, data) {\n\t\treturn `${width}x${height}:${hashPixels(data)}`;\n\t}\n\tfunction transparentFingerprint(width, height) {\n\t\tconst pixelCount = width * height;\n\t\tlet hash = transparentFingerprintMap.get(pixelCount);\n\t\tif (hash === void 0) {\n\t\t\thash = hashPixels(new Uint8ClampedArray(pixelCount * 4));\n\t\t\ttransparentFingerprintMap.set(pixelCount, hash);\n\t\t}\n\t\treturn `${width}x${height}:${hash}`;\n\t}\n\tconst worker = self;\n\tlet reusableCanvas = null;\n\tlet reusableCtx = null;\n\tworker.onmessage = async function(e) {\n\t\tif ("resetFrameDedup" in e.data) {\n\t\t\tlastFingerprintMap.clear();\n\t\t\treturn;\n\t\t}\n\t\tif ("OffscreenCanvas" in globalThis) {\n\t\t\tconst { id, bitmap, width, height, displayWidth, displayHeight, dataURLOptions, maskRegions } = e.data;\n\t\t\ttry {\n\t\t\t\tif (!reusableCanvas || reusableCanvas.width !== width || reusableCanvas.height !== height) {\n\t\t\t\t\treusableCanvas = new OffscreenCanvas(width, height);\n\t\t\t\t\treusableCtx = reusableCanvas.getContext("2d", { willReadFrequently: true });\n\t\t\t\t}\n\t\t\t\tconst ctx = reusableCtx;\n\t\t\t\tctx.clearRect(0, 0, width, height);\n\t\t\t\tctx.drawImage(bitmap, 0, 0);\n\t\t\t\tbitmap.close();\n\t\t\t\tif (maskRegions) {\n\t\t\t\t\tctx.fillStyle = "black";\n\t\t\t\t\tfor (const region of maskRegions) ctx.fillRect(region.x, region.y, region.width, region.height);\n\t\t\t\t}\n\t\t\t\tconst fingerprint = frameFingerprint(width, height, ctx.getImageData(0, 0, width, height).data);\n\t\t\t\tif (fingerprint === (lastFingerprintMap.get(id) ?? transparentFingerprint(width, height))) {\n\t\t\t\t\tconst lastSentAt = lastSentAtMap.get(id);\n\t\t\t\t\tif (!(maskRegions !== void 0 && lastSentAt !== void 0 && Date.now() - lastSentAt >= PROVIDER_KEYFRAME_INTERVAL_MS)) return worker.postMessage({ id });\n\t\t\t\t}\n\t\t\t\tconst blob = await reusableCanvas.convertToBlob(dataURLOptions);\n\t\t\t\tconst arrayBuffer = await blob.arrayBuffer();\n\t\t\t\tworker.postMessage({\n\t\t\t\t\tid,\n\t\t\t\t\ttype: blob.type,\n\t\t\t\t\tbase64: encode(arrayBuffer),\n\t\t\t\t\tdisplayWidth,\n\t\t\t\t\tdisplayHeight\n\t\t\t\t});\n\t\t\t\tlastFingerprintMap.set(id, fingerprint);\n\t\t\t\tlastSentAtMap.set(id, Date.now());\n\t\t\t} catch {\n\t\t\t\tworker.postMessage({ id });\n\t\t\t}\n\t\t} else {\n\t\t\te.data.bitmap.close();\n\t\t\treturn worker.postMessage({ id: e.data.id });\n\t\t}\n\t};\n\t//#endregion\n})();\n',
        WE = "undefined" != typeof self && self.Blob && new Blob(["(self.URL || self.webkitURL).revokeObjectURL(self.location.href);", fE], {
          type: "text/javascript;charset=utf-8"
        });

      function qE(UU) {
        let pU;
        try {
          if (pU = WE && (self.URL || self.webkitURL).createObjectURL(WE), !pU) throw "";
          const aU = new Worker(pU, {
            name: null == UU ? void 0 : UU.name
          });
          return aU.addEventListener("error", (() => {
            (self.URL || self.webkitURL).revokeObjectURL(pU)
          })), aU
        } catch (pU) {
          return new Worker("data:text/javascript;charset=utf-8," + encodeURIComponent(fE), {
            name: null == UU ? void 0 : UU.name
          })
        }
      }
      var lE = "A page CSP that omits blob: from worker-src or script-src blocks it";

      function RE(UU) {
        for (var pU = arguments.length, aU = new Array(pU > 1 ? pU - 1 : 0), EU = 1; EU < pU; EU++) aU[EU - 1] = arguments[EU];
        console.warn(`[replay] canvas capture: ${UU}`, ...aU)
      }
      var FE, PE, IE, ZE = class {
          onFullSnapshot() {
            var UU;
            null === (UU = this.resetFrameDedup) || void 0 === UU || UU.call(this)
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
          constructor(UU) {
            cp(this, "pendingCanvasMutations", new Map), cp(this, "rafStamps", {
              latestId: 0,
              invokeId: null
            }), cp(this, "mirror", void 0), cp(this, "mutationCb", void 0), cp(this, "resetObservers", void 0), cp(this, "frozen", !1), cp(this, "locked", !1), cp(this, "rafIdTimestamp", null), cp(this, "rafIdFlush", null), cp(this, "refCount", 0), cp(this, "torndown", !1), cp(this, "resetFrameDedup", null), cp(this, "processMutation", ((UU, pU) => {
              (this.rafStamps.invokeId && this.rafStamps.latestId !== this.rafStamps.invokeId || !this.rafStamps.invokeId) && (this.rafStamps.invokeId = this.rafStamps.latestId), this.pendingCanvasMutations.has(UU) || this.pendingCanvasMutations.set(UU, []), this.pendingCanvasMutations.get(UU).push(pU)
            }));
            const {
              sampling: pU = "all",
              win: aU,
              blockClass: EU,
              blockSelector: cU,
              recordCanvas: XU,
              dataURLOptions: dU,
              resolutionScale: HU,
              canvasMasking: sU
            } = UU;
            this.mutationCb = UU.mutationCb, this.mirror = UU.mirror, XU && "all" === pU && this.initCanvasMutationObserver(aU, EU, cU, dU), XU && "number" == typeof pU && this.initCanvasFPSObserver(pU, aU, EU, cU, {
              dataURLOptions: dU,
              resolutionScale: HU,
              canvasMasking: sU
            })
          }
          initCanvasFPSObserver(UU, pU, aU, EU, cU) {
            var dU = this;
            if (!("OffscreenCanvas" in pU)) return void RE("disabled because this browser does not support OffscreenCanvas");
            const HU = "number" == typeof cU.resolutionScale && Number.isFinite(cU.resolutionScale) ? Math.min(1, Math.max(.1, cU.resolutionScale)) : 1,
              sU = rE(pU, aU, EU, !0),
              hU = new Map;
            let DU;
            try {
              DU = new qE
            } catch (UU) {
              return RE(`disabled because the encode worker did not start. ${lE}`, UU), void sU()
            }
            let AU = !1;
            DU.onerror = UU => {
              var pU;
              AU = !0, RE(`stopped because the encode worker failed. ${lE}`, UU), cancelAnimationFrame(VU), null === (pU = DU.terminate) || void 0 === pU || pU.call(DU), this.resetFrameDedup = null
            }, this.resetFrameDedup = () => {
              DU.postMessage({
                resetFrameDedup: !0
              })
            }, DU.onmessage = UU => {
              const {
                id: pU
              } = UU.data;
              if (hU.set(pU, !1), !("base64" in UU.data)) return;
              const {
                base64: aU,
                type: EU,
                displayWidth: cU,
                displayHeight: XU
              } = UU.data;
              this.mutationCb({
                id: pU,
                type: vU["2D"],
                commands: [{
                  property: "clearRect",
                  args: [0, 0, cU, XU]
                }, {
                  property: "drawImage",
                  args: [{
                    rr_type: "ImageBitmap",
                    args: [{
                      rr_type: "Blob",
                      data: [{
                        rr_type: "ArrayBuffer",
                        base64: aU
                      }],
                      type: EU
                    }]
                  }, 0, 0, cU, XU]
                }],
                displayWidth: cU,
                displayHeight: XU
              })
            };
            let nU = !1,
              MU = !1;
            const KU = 1e3 / UU;
            let VU, bU = 0;
            const CU = UU => {
              var sU;
              AU || (bU && KU > UU - bU || (bU = UU, (() => {
                const UU = [],
                  cU = pU => {
                    try {
                      pU.querySelectorAll("canvas").forEach((pU => {
                        Ta(pU, aU, EU, !0) || UU.push(pU)
                      })), pU.querySelectorAll("*").forEach((UU => {
                        UU.shadowRoot && cU(UU.shadowRoot)
                      }))
                    } catch (UU) {}
                  };
                return cU(pU.document), UU
              })().forEach((sU = XU((function*(UU) {
                const pU = dU.mirror.getId(UU);
                if (-1 !== pU && !hU.get(pU) && 0 !== UU.width && 0 !== UU.height) {
                  hU.set(pU, !0);
                  try {
                    if (["webgl", "webgl2"].includes(UU.__context)) {
                      var aU, EU;
                      const cU = UU.getContext(UU.__context);
                      if (null == cU || null === (aU = cU.isContextLost) || void 0 === aU ? void 0 : aU.call(cU)) return void hU.set(pU, !1);
                      !1 === (null == cU || null === (EU = cU.getContextAttributes()) || void 0 === EU ? void 0 : EU.preserveDrawingBuffer) && cU.clear(cU.COLOR_BUFFER_BIT)
                    }
                    const XU = UU.clientWidth || UU.width,
                      dU = UU.clientHeight || UU.height,
                      sU = Math.max(1, Math.round(XU * HU)),
                      vU = Math.max(1, Math.round(dU * HU)),
                      AU = function(UU, pU, aU, EU, cU, XU) {
                        if (!UU || "function" != typeof UU.regionsFn) return;
                        let dU;
                        try {
                          dU = UU.regionsFn(pU)
                        } catch (UU) {
                          return XE
                        }
                        if (void 0 === dU) return;
                        if (!Array.isArray(dU) || !dU.every(dE)) return XE;
                        const HU = aU / cU,
                          sU = EU / XU;
                        return dU.filter((UU => UU.width > 0 && UU.height > 0)).map((UU => {
                          const pU = Math.floor(UU.x * HU),
                            aU = Math.floor(UU.y * sU);
                          return {
                            x: pU,
                            y: aU,
                            width: Math.ceil((UU.x + UU.width) * HU) - pU,
                            height: Math.ceil((UU.y + UU.height) * sU) - aU
                          }
                        }))
                      }(cU.canvasMasking, UU, sU, vU, XU, dU);
                    if ("skip-frame" === AU) return nU || (nU = !0, RE("dropped a frame because the mask provider did not return valid regions. A provider that always fails records no canvas frames at all")), void hU.set(pU, !1);
                    const MU = yield createImageBitmap(UU, 1 > HU ? {
                      resizeWidth: sU,
                      resizeHeight: vU,
                      resizeQuality: "medium"
                    } : {
                      resizeWidth: sU,
                      resizeHeight: vU
                    });
                    DU.postMessage({
                      id: pU,
                      bitmap: MU,
                      width: sU,
                      height: vU,
                      displayWidth: XU,
                      displayHeight: dU,
                      dataURLOptions: cU.dataURLOptions,
                      maskRegions: AU
                    }, [MU])
                  } catch (UU) {
                    MU || (MU = !0, RE("dropped a frame because the snapshot failed. A canvas that fails every frame records no canvas frames at all", UU)), hU.set(pU, !1)
                  }
                }
              })), function(UU) {
                return sU.apply(this, arguments)
              }))), VU = requestAnimationFrame(CU))
            };
            VU = requestAnimationFrame(CU), this.resetObservers = () => {
              var UU;
              sU(), cancelAnimationFrame(VU), null === (UU = DU.terminate) || void 0 === UU || UU.call(DU), this.resetFrameDedup = null
            }
          }
          initCanvasMutationObserver(UU, pU, aU, EU) {
            this.startRAFTimestamping(), this.startPendingCanvasMutationFlusher();
            const cU = rE(UU, pU, aU, !1),
              XU = function(UU, pU, aU, EU, cU) {
                const XU = [],
                  dU = Object.getOwnPropertyNames(pU.CanvasRenderingContext2D.prototype);
                for (const HU of dU) try {
                  if ("function" != typeof pU.CanvasRenderingContext2D.prototype[HU]) continue;
                  const dU = FU(pU.CanvasRenderingContext2D.prototype, HU, (function(XU) {
                    return function() {
                      for (var dU = arguments.length, sU = new Array(dU), hU = 0; hU < dU; hU++) sU[hU] = arguments[hU];
                      return Ta(this.canvas, aU, EU, !0) || setTimeout((() => {
                        let aU;
                        try {
                          aU = KE(sU, pU, this, cU)
                        } catch (UU) {
                          return
                        }
                        UU(this.canvas, {
                          type: vU["2D"],
                          property: HU,
                          args: aU
                        })
                      }), 0), XU.apply(this, sU)
                    }
                  }));
                  XU.push(dU)
                } catch (cU) {
                  const dU = Ma(pU.CanvasRenderingContext2D.prototype, HU, {
                    set(pU) {
                      Ta(this.canvas, aU, EU, !0) || UU(this.canvas, {
                        type: vU["2D"],
                        property: HU,
                        args: [pU],
                        setter: !0
                      })
                    }
                  });
                  XU.push(dU)
                }
                return () => {
                  XU.forEach((UU => UU()))
                }
              }(this.processMutation.bind(this), UU, pU, aU, EU),
              dU = function(UU, pU, aU, EU, cU) {
                const XU = [];
                return void 0 !== pU.WebGLRenderingContext && XU.push(...TE(pU.WebGLRenderingContext.prototype, vU.WebGL, UU, aU, EU, pU, cU)), void 0 !== pU.WebGL2RenderingContext && XU.push(...TE(pU.WebGL2RenderingContext.prototype, vU.WebGL2, UU, aU, EU, pU, cU)), () => {
                  XU.forEach((UU => UU()))
                }
              }(this.processMutation.bind(this), UU, pU, aU, EU);
            this.resetObservers = () => {
              cU(), XU(), dU()
            }
          }
          startPendingCanvasMutationFlusher() {
            this.rafIdFlush = requestAnimationFrame((() => this.flushPendingCanvasMutations()))
          }
          startRAFTimestamping() {
            const UU = pU => {
              this.rafStamps.latestId = pU, this.rafIdTimestamp = requestAnimationFrame(UU)
            };
            this.rafIdTimestamp = requestAnimationFrame(UU)
          }
          flushPendingCanvasMutations() {
            this.pendingCanvasMutations.forEach(((UU, pU) => {
              const aU = this.mirror.getId(pU);
              this.flushPendingCanvasMutationFor(pU, aU)
            })), this.rafIdFlush = requestAnimationFrame((() => this.flushPendingCanvasMutations()))
          }
          flushPendingCanvasMutationFor(UU, pU) {
            if (this.frozen || this.locked) return;
            const aU = this.pendingCanvasMutations.get(UU);
            if (!aU || -1 === pU) return;
            const EU = aU.map((UU => function(UU, pU) {
                if (null == UU) return {};
                var aU, EU, cU = function(UU, pU) {
                  if (null == UU) return {};
                  var aU = {};
                  for (var EU in UU)
                    if ({}.hasOwnProperty.call(UU, EU)) {
                      if (pU.includes(EU)) continue;
                      aU[EU] = UU[EU]
                    } return aU
                }(UU, pU);
                if (Object.getOwnPropertySymbols) {
                  var XU = Object.getOwnPropertySymbols(UU);
                  for (EU = 0; XU.length > EU; EU++) pU.includes(aU = XU[EU]) || {}.propertyIsEnumerable.call(UU, aU) && (cU[aU] = UU[aU])
                }
                return cU
              }(UU, dU))),
              {
                type: cU
              } = aU[0];
            this.mutationCb({
              id: pU,
              type: cU,
              commands: EU
            }), this.pendingCanvasMutations.delete(UU)
          }
        },
        xE = class {
          constructor(UU) {
            var pU;
            cp(this, "trackedLinkElements", new WeakSet), cp(this, "pendingDeferredSheets", new Set), cp(this, "mutationCb", void 0), cp(this, "adoptedStyleSheetCb", void 0), cp(this, "maskAllElementAttributes", void 0), cp(this, "maskAttributeFn", void 0), cp(this, "styleMirror", new Pa), this.mutationCb = UU.mutationCb, this.adoptedStyleSheetCb = UU.adoptedStyleSheetCb, this.maskAllElementAttributes = null !== (pU = UU.maskAllElementAttributes) && void 0 !== pU && pU, this.maskAttributeFn = UU.maskAttributeFn
          }
          attachLinkElement(UU, pU) {
            "_cssText" in pU.attributes && this.mutationCb({
              adds: [],
              removes: [],
              texts: [],
              attributes: [{
                id: pU.id,
                attributes: pU.attributes
              }]
            }), this.trackLinkElement(UU)
          }
          beginDeferredLinkInlining(UU, pU) {
            if (-1 === pU || !UU.isConnected) return null;
            let aU = null,
              EU = null;
            try {
              EU = UU.sheet, EU && (aU = Cp(EU))
            } catch (UU) {}
            if (!aU || !EU) return pp(), null;
            const cU = aU;
            let XU = !1;
            const dU = {
              sheet: EU,
              invalidate() {
                XU = !0
              }
            };
            this.pendingDeferredSheets.add(dU);
            let HU = !1;
            return {
              advance: aU => {
                if (HU) return !0;
                const sU = IU(),
                  hU = BU();
                let DU = !0;
                try {
                  if (XU) return HU = !0, pp(), !0;
                  if (!cU.advance(aU)) return DU = !1, !1;
                  HU = !0;
                  const dU = cU.text();
                  if (!UU.isConnected) return !0;
                  let sU = null;
                  try {
                    sU = UU.sheet
                  } catch (UU) {}
                  return sU !== EU ? (pp(), !0) : dU ? (this.emitCssTextMutation(UU, pU, dU), !0) : (pp(), !0)
                } finally {
                  DU && this.pendingDeferredSheets.delete(dU), uU(vU = IU() - sU, null != (AU = hU) ? AU : ZU) || (JU.totalMs += vU, vU > JU.slowestSliceMs && (JU.slowestSliceMs = vU))
                }
                var vU, AU
              },
              remainingRules: () => cU.remainingRules(),
              discard: () => {
                this.pendingDeferredSheets.delete(dU)
              }
            }
          }
          onCssomSheetMutation(UU) {
            if (UU && 0 !== this.pendingDeferredSheets.size)
              for (const pU of this.pendingDeferredSheets) pU.sheet === UU && (this.pendingDeferredSheets.delete(pU), pU.invalidate())
          }
          inlineDeferredLinkElement(UU, pU) {
            var aU;
            null === (aU = this.beginDeferredLinkInlining(UU, pU)) || void 0 === aU || aU.advance(1 / 0)
          }
          emitCssTextMutation(UU, pU, aU) {
            this.mutationCb({
              adds: [],
              removes: [],
              texts: [],
              attributes: [{
                id: pU,
                attributes: {
                  _cssText: qp({
                    element: UU,
                    name: "_cssText",
                    value: aU,
                    maskAllElementAttributes: this.maskAllElementAttributes,
                    maskAttributeFn: this.maskAttributeFn
                  })
                }
              }]
            })
          }
          trackLinkElement(UU) {
            this.trackedLinkElements.has(UU) || (this.trackedLinkElements.add(UU), this.trackStylesheetInLinkElement(UU))
          }
          adoptStyleSheets(UU, pU) {
            if (0 === UU.length) return;
            const aU = {
                id: pU,
                styleIds: []
              },
              EU = [];
            for (const cU of UU) {
              let UU;
              if (this.styleMirror.has(cU)) UU = this.styleMirror.getId(cU);
              else {
                const pU = this.styleMirror.add(cU);
                UU = pU;
                const aU = IU();
                try {
                  mU((() => {
                    try {
                      const UU = cU.rules || cU.cssRules;
                      UU && gU(UU)
                    } catch (UU) {}
                    EU.push({
                      styleId: pU,
                      rules: Array.from(cU.rules || CSSRule, ((UU, pU) => ({
                        rule: Ap(UU, cU.href),
                        index: pU
                      })))
                    })
                  }))
                } finally {
                  wU(IU() - aU)
                }
              }
              aU.styleIds.push(UU)
            }
            EU.length > 0 && (aU.styles = EU), this.adoptedStyleSheetCb(aU)
          }
          reset() {
            this.styleMirror.reset(), this.trackedLinkElements = new WeakSet, this.pendingDeferredSheets.clear(), Op.forEach((UU => UU.abort())), Op.clear()
          }
          trackStylesheetInLinkElement(UU) {}
        },
        zE = class {
          constructor() {
            cp(this, "nodeMap", new WeakMap), cp(this, "active", !1)
          }
          inOtherBuffer(UU, pU) {
            const aU = this.nodeMap.get(UU);
            return aU && Array.from(aU).some((UU => UU !== pU))
          }
          add(UU, pU) {
            this.active || (this.active = !0, requestAnimationFrame((() => {
              this.nodeMap = new WeakMap, this.active = !1
            }))), this.nodeMap.set(UU, (this.nodeMap.get(UU) || new Set).add(pU))
          }
          destroy() {}
        },
        BE = !1;
      try {
        if (2 !== Array.from([1], (UU => 2 * UU))[0]) {
          var uE;
          const UU = document.createElement("iframe");
          document.body.appendChild(UU), Array.from = (null === (uE = UU.contentWindow) || void 0 === uE ? void 0 : uE.Array.from) || Array.from, document.body.removeChild(UU)
        }
      } catch (UU) {
        console.debug("Unable to override Array.from", UU)
      }
      var YE = new rp,
        NE = new Set([sU.Mutation, sU.MediaInteraction, sU.StyleSheetRule, sU.CanvasMutation, sU.Font, sU.Log, sU.StyleDeclaration, sU.AdoptedStyleSheet]);

      function LE(UU) {
        const pU = window;
        if ("function" == typeof pU.requestIdleCallback) {
          const aU = pU.requestIdleCallback(UU, {
            timeout: 2e3
          });
          return {
            cancel() {
              var UU;
              return null === (UU = pU.cancelIdleCallback) || void 0 === UU ? void 0 : UU.call(pU, aU)
            }
          }
        }
        const aU = setTimeout(UU, 250);
        return {
          cancel: () => clearTimeout(aU)
        }
      }

      function GE() {
        let UU, pU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          aU = !1,
          cU = !1;
        const {
          emit: XU,
          checkoutEveryNms: dU,
          checkoutEveryNth: hU,
          blockClass: DU = "rr-block",
          blockSelector: vU = null,
          ignoreClass: AU = "rr-ignore",
          ignoreSelector: nU = null,
          maskTextClass: MU = "rr-mask",
          maskTextSelector: KU = null,
          inlineStylesheet: VU = !0,
          inlineStylesheetBudgetRules: bU,
          maskAllInputs: CU,
          maskInputOptions: rU,
          slimDOMOptions: TU,
          maskInputFn: fU,
          maskTextFn: WU,
          maskAllElementAttributes: qU = !1,
          maskAttributeFn: lU,
          hooks: RU,
          packFn: FU,
          sampling: IU = {},
          dataURLOptions: ZU = {},
          canvasResolutionScale: xU,
          canvasMasking: BU,
          mousemoveWait: uU,
          recordDOM: YU = !0,
          recordCanvas: NU = !1,
          recordCrossOriginIframes: LU = !1,
          recordAfter: GU = ("DOMContentLoaded" === pU.recordAfter ? pU.recordAfter : "load"),
          userTriggeredOnInput: SU = !1,
          collectFonts: iU = !1,
          inlineImages: jU = !1,
          plugins: eU,
          keepIframeSrcFn: QU = () => !1,
          ignoreCSSAttributes: tU = new Set([]),
          attributeFilter: JU,
          errorHandler: oU
        } = pU;
        Sa(oU);
        const gU = EU({
            type: "image/webp",
            quality: .4,
            maxBase64ImageLength: 1048576
          }, ZU),
          mU = !LU || window.parent === window;
        let wU = !1;
        if (!mU) try {
          window.parent.document && (wU = !1)
        } catch (pU) {
          wU = !0
        }
        if (mU && !XU) throw new Error("emit function is required");
        if (!mU && !wU) return () => {};
        void 0 !== uU && void 0 === IU.mousemove && (IU.mousemove = uU), YE.reset();
        const OU = !0 === CU ? {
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
          } : void 0 !== rU ? rU : {
            password: !0
          },
          pp = Xa(void 0 !== TU && TU);
        let Ep;
        ! function() {
          let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
          "NodeList" in UU && !UU.NodeList.prototype.forEach && (UU.NodeList.prototype.forEach = [].forEach), "DOMTokenList" in UU && !UU.DOMTokenList.prototype.forEach && (UU.DOMTokenList.prototype.forEach = [].forEach)
        }();
        let cp = 0;
        const Xp = new Map;
        let dp, Hp;
        const sp = UU => {
          for (const pU of eU || []) pU.eventProcessor && (UU = pU.eventProcessor(UU));
          return FU && !wU && (UU = FU(UU)), UU
        };
        FE = (UU, pU) => {
          var aU;
          const EU = UU;
          if (EU.timestamp = Ka(), !(null === (aU = ja[0]) || void 0 === aU ? void 0 : aU.isFrozen()) || EU.type === HU.FullSnapshot || EU.type === HU.IncrementalSnapshot && NE.has(EU.data.source) || ja.forEach((UU => UU.unfreeze())), mU) null == XU || XU(sp(EU), pU);
          else if (wU) {
            const UU = {
              type: "rrweb",
              event: sp(EU),
              origin: window.location.origin,
              isCheckout: pU
            };
            window.parent.postMessage(UU, "*")
          }
          if (EU.type === HU.FullSnapshot) Ep = EU, cp = 0;
          else if (EU.type === HU.IncrementalSnapshot) {
            if (EU.data.source === sU.Mutation && EU.data.isAttachIframe) return;
            cp++, (hU && cp >= hU || dU && EU.timestamp - Ep.timestamp > dU) && PE(!0)
          }
        };
        const hp = UU => {
            if (UU.removes && UU.removes.length > 0) {
              const pU = UU.adds.length > 0 ? new Set(UU.adds.map((UU => UU.node.id))) : null,
                aU = new Set;
              if (UU.adds.length > 0)
                for (const EU of UU.adds) {
                  const UU = YE.getNode(EU.node.id);
                  UU && "IFRAME" === UU.nodeName && aU.add(UU)
                }
              UU.removes.forEach((UU => {
                let {
                  id: EU
                } = UU;
                if (pU && pU.has(EU)) return;
                const cU = np.getIframeElementById(EU);
                cU && aU.has(cU) ? np.forgetIframeId(EU) : (null == dp || dp(EU), np.removeIframeById(EU))
              })), null == Hp || Hp(), np.cleanupDetachedIframes()
            }
            FE({
              type: HU.IncrementalSnapshot,
              data: EU({
                source: sU.Mutation
              }, UU)
            })
          },
          Dp = UU => FE({
            type: HU.IncrementalSnapshot,
            data: EU({
              source: sU.Scroll
            }, UU)
          }),
          vp = UU => FE({
            type: HU.IncrementalSnapshot,
            data: EU({
              source: sU.CanvasMutation
            }, UU)
          }),
          Ap = new xE({
            mutationCb: hp,
            adoptedStyleSheetCb: UU => FE({
              type: HU.IncrementalSnapshot,
              data: EU({
                source: sU.AdoptedStyleSheet
              }, UU)
            }),
            maskAllElementAttributes: qU,
            maskAttributeFn: lU
          }),
          np = new EE({
            mirror: YE,
            mutationCb: hp,
            stylesheetManager: Ap,
            recordCrossOriginIframes: LU,
            wrappedEmit: FE
          });
        for (const EU of eU || []) EU.getMirror && EU.getMirror({
          nodeMirror: YE,
          crossOriginIframeMirror: np.crossOriginIframeMirror,
          crossOriginIframeStyleMirror: np.crossOriginIframeStyleMirror
        });
        const Mp = new zE,
          Kp = null == BU ? void 0 : BU.configured;
        IE = new ZE({
          recordCanvas: NU,
          mutationCb: vp,
          win: window,
          blockClass: DU,
          blockSelector: vU,
          mirror: YE,
          sampling: IU.canvas,
          dataURLOptions: gU,
          resolutionScale: xU,
          canvasMasking: BU
        });
        const Vp = new cE({
          mutationCb: hp,
          scrollCb: Dp,
          bypassOptions: {
            blockClass: DU,
            blockSelector: vU,
            maskTextClass: MU,
            maskTextSelector: KU,
            inlineStylesheet: VU,
            maskInputOptions: OU,
            dataURLOptions: gU,
            maskTextFn: WU,
            maskInputFn: fU,
            maskAllElementAttributes: qU,
            maskAttributeFn: lU,
            recordCanvas: NU,
            canvasMaskingConfigured: Kp,
            inlineImages: jU,
            sampling: IU,
            slimDOMOptions: pp,
            iframeManager: np,
            stylesheetManager: Ap,
            canvasManager: IE,
            keepIframeSrcFn: QU,
            processedNodeManager: Mp,
            attributeFilter: JU
          },
          mirror: YE
        });
        PE = function() {
          let pU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          if (YU) {
            yU(bU);
            try {
              if (FE({
                  type: HU.Meta,
                  data: {
                    href: window.location.href,
                    width: Ca(),
                    height: ba()
                  }
                }, pU), aU) return;
              null == UU || UU.cancel(), UU = void 0, Ap.reset(), Vp.init(), ja.forEach((UU => UU.lock()));
              let EU = null,
                cU = [];
              try {
                EU = function(UU, pU) {
                  const {
                    mirror: aU = new rp,
                    blockClass: EU = "rr-block",
                    blockSelector: cU = null,
                    maskTextClass: XU = "rr-mask",
                    maskTextSelector: dU = null,
                    inlineStylesheet: HU = !0,
                    inlineImages: sU = !1,
                    recordCanvas: hU = !1,
                    canvasMaskingConfigured: DU,
                    maskAllInputs: vU = !1,
                    maskTextFn: AU,
                    maskInputFn: nU,
                    maskAllElementAttributes: MU = !1,
                    maskAttributeFn: KU,
                    slimDOM: VU = !1,
                    dataURLOptions: bU,
                    preserveWhiteSpace: CU,
                    onSerialize: rU,
                    onIframeLoad: TU,
                    iframeLoadTimeout: fU,
                    onIframeListenerRegistered: WU,
                    onStylesheetLoad: qU,
                    stylesheetLoadTimeout: lU,
                    keepIframeSrcFn: RU = () => !1,
                    maxDepth: FU,
                    inlineStylesheetBudgetRules: PU
                  } = pU || {}, IU = !0 === vU ? {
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
                  } : !1 === vU ? {
                    password: !0
                  } : vU, ZU = Xa(VU);
                  yU(PU);
                  try {
                    return ca(UU, {
                      doc: UU,
                      mirror: aU,
                      blockClass: EU,
                      blockSelector: cU,
                      maskTextClass: XU,
                      maskTextSelector: dU,
                      skipChild: !1,
                      inlineStylesheet: HU,
                      maskInputOptions: IU,
                      maskTextFn: AU,
                      maskInputFn: nU,
                      maskAllElementAttributes: MU,
                      maskAttributeFn: KU,
                      slimDOMOptions: ZU,
                      dataURLOptions: bU,
                      inlineImages: sU,
                      recordCanvas: hU,
                      canvasMaskingConfigured: DU,
                      preserveWhiteSpace: CU,
                      onSerialize: rU,
                      onIframeLoad: TU,
                      iframeLoadTimeout: fU,
                      onIframeListenerRegistered: WU,
                      onStylesheetLoad: qU,
                      stylesheetLoadTimeout: lU,
                      keepIframeSrcFn: RU,
                      newlyAddedElement: !1,
                      maxDepth: FU
                    })
                  } finally {
                    kU()
                  }
                }(document, {
                  mirror: YE,
                  blockClass: DU,
                  blockSelector: vU,
                  maskTextClass: MU,
                  maskTextSelector: KU,
                  inlineStylesheet: VU,
                  maskAllInputs: OU,
                  inlineStylesheetBudgetRules: bU,
                  maskTextFn: WU,
                  maskInputFn: fU,
                  maskAllElementAttributes: qU,
                  maskAttributeFn: lU,
                  slimDOM: pp,
                  dataURLOptions: gU,
                  recordCanvas: NU,
                  canvasMaskingConfigured: Kp,
                  inlineImages: jU,
                  onSerialize(UU) {
                    la(UU, YE) && np.addIframe(UU), Ra(UU, YE) && Ap.trackLinkElement(UU), Fa(UU) && Vp.addShadowRoot(PU.shadowRoot(UU), document)
                  },
                  onIframeLoad(UU, pU) {
                    np.attachIframe(UU, pU), Vp.observeAttachShadow(UU)
                  },
                  onIframeListenerRegistered(UU, pU) {
                    np.registerLoadListenerDisposer(UU, pU)
                  },
                  onStylesheetLoad(UU, pU) {
                    Ap.attachLinkElement(UU, pU)
                  },
                  keepIframeSrcFn: QU
                })
              } finally {
                cU = Up()
              }
              if (aU) return;
              if (!EU) return console.warn("Failed to snapshot the document");
              if (FE({
                  type: HU.FullSnapshot,
                  data: {
                    node: EU,
                    initialOffset: Va(window)
                  }
                }, pU), aU) return;
              if (ja.forEach((UU => UU.unlock())), IE.onFullSnapshot(), cU.length) {
                const pU = function(UU, pU, aU) {
                  let EU = !1,
                    cU = null,
                    XU = 0,
                    dU = null;
                  const HU = () => null !== dU || UU.length > XU,
                    sU = () => {
                      const aU = UU[XU];
                      UU[XU] = null, XU += 1, aU && ha((() => {
                        dU = pU.beginDeferredLinkInlining(aU, YE.getId(aU))
                      }))
                    },
                    hU = () => {
                      if (!dU) return;
                      const UU = dU;
                      let pU = !0;
                      ha((() => {
                        pU = UU.advance(200)
                      })), pU && (dU = null)
                    },
                    DU = UU => {
                      if (cU = null, EU) return;
                      let pU = 0;
                      do {
                        try {
                          dU || sU(), hU()
                        } catch (UU) {
                          null == dU || dU.discard(), dU = null, ap(1)
                        }
                        pU += 1
                      } while (!EU && HU() && (UU ? !UU.didTimeout && UU.timeRemaining() > 5 : 10 > pU));
                      EU || (HU() ? cU = LE(DU) : aU())
                    };
                  return cU = LE(DU), {
                    cancel() {
                      EU = !0, null == dU || dU.discard(), dU = null, null == cU || cU.cancel(), cU = null
                    },
                    flush() {
                      if (EU) return;
                      EU = !0, null == cU || cU.cancel(), cU = null;
                      let pU = 0,
                        DU = 0;
                      for (; HU() && 50 > pU;) {
                        dU || sU();
                        const aU = dU;
                        if (aU)
                          if (Math.floor(aU.remainingRules() / 200) + 1 > 50 - pU) aU.discard(), dU = null, DU += 1;
                          else {
                            try {
                              hU()
                            } catch (UU) {
                              null == dU || dU.discard(), dU = null, DU += 1
                            }
                            pU += 1
                          }
                      }
                      if (HU() || DU > 0) {
                        let pU = DU + (null !== dU ? 1 : 0);
                        for (let aU = XU; UU.length > aU; aU++) null !== UU[aU] && (pU += 1);
                        ap(pU), null == dU || dU.discard(), dU = null
                      }
                      aU()
                    }
                  }
                }(cU, Ap, (() => {
                  UU === pU && (UU = void 0)
                }));
                UU = pU
              }
              LU && np.reattachIframes(), document.adoptedStyleSheets && document.adoptedStyleSheets.length > 0 && Ap.adoptStyleSheets(document.adoptedStyleSheets, YE.getId(document))
            } finally {
              kU()
            }
          }
        };
        try {
          const pU = [];
          pU.push(Ha("pagehide", (() => {
            try {
              null == UU || UU.flush()
            } catch (pU) {}
            UU = void 0
          }), window));
          for (const UU of ["visibilitychange", "freeze", "resume"]) pU.push(Ha(UU, zU, document));
          dp = UU => {
            const aU = Xp.get(UU);
            aU && (aU.forEach((UU => {
              ha(UU);
              const aU = pU.indexOf(UU); - 1 !== aU && pU.splice(aU, 1)
            })), Xp.delete(UU))
          }, Hp = () => {
            for (const [pU] of Xp) {
              const aU = YE.getNode(pU);
              if (aU) try {
                aU.contentDocument && aU.contentDocument.defaultView || null == dp || dp(pU)
              } catch (UU) {
                null == dp || dp(pU)
              } else null == dp || dp(pU)
            }
          };
          const XU = UU => {
            var pU;
            return ia(Oa)({
              mutationCb: hp,
              mousemoveCb: (UU, pU) => FE({
                type: HU.IncrementalSnapshot,
                data: {
                  source: pU,
                  positions: UU
                }
              }),
              mouseInteractionCb: UU => FE({
                type: HU.IncrementalSnapshot,
                data: EU({
                  source: sU.MouseInteraction
                }, UU)
              }),
              scrollCb: Dp,
              viewportResizeCb: UU => FE({
                type: HU.IncrementalSnapshot,
                data: EU({
                  source: sU.ViewportResize
                }, UU)
              }),
              inputCb: UU => FE({
                type: HU.IncrementalSnapshot,
                data: EU({
                  source: sU.Input
                }, UU)
              }),
              mediaInteractionCb: UU => FE({
                type: HU.IncrementalSnapshot,
                data: EU({
                  source: sU.MediaInteraction
                }, UU)
              }),
              styleSheetRuleCb: UU => FE({
                type: HU.IncrementalSnapshot,
                data: EU({
                  source: sU.StyleSheetRule
                }, UU)
              }),
              styleDeclarationCb: UU => FE({
                type: HU.IncrementalSnapshot,
                data: EU({
                  source: sU.StyleDeclaration
                }, UU)
              }),
              canvasMutationCb: vp,
              fontCb: UU => FE({
                type: HU.IncrementalSnapshot,
                data: EU({
                  source: sU.Font
                }, UU)
              }),
              selectionCb(UU) {
                FE({
                  type: HU.IncrementalSnapshot,
                  data: EU({
                    source: sU.Selection
                  }, UU)
                })
              },
              customElementCb(UU) {
                FE({
                  type: HU.IncrementalSnapshot,
                  data: EU({
                    source: sU.CustomElement
                  }, UU)
                })
              },
              blockClass: DU,
              ignoreClass: AU,
              ignoreSelector: nU,
              maskTextClass: MU,
              maskTextSelector: KU,
              maskInputOptions: OU,
              inlineStylesheet: VU,
              sampling: IU,
              recordDOM: YU,
              recordCanvas: NU,
              canvasMaskingConfigured: Kp,
              inlineImages: jU,
              userTriggeredOnInput: SU,
              collectFonts: iU,
              doc: UU,
              maskInputFn: fU,
              maskTextFn: WU,
              maskAllElementAttributes: qU,
              maskAttributeFn: lU,
              keepIframeSrcFn: QU,
              blockSelector: vU,
              slimDOMOptions: pp,
              dataURLOptions: gU,
              mirror: YE,
              iframeManager: np,
              stylesheetManager: Ap,
              shadowDomManager: Vp,
              processedNodeManager: Mp,
              canvasManager: IE,
              ignoreCSSAttributes: tU,
              attributeFilter: JU,
              plugins: (null == eU || null === (pU = eU.filter((UU => UU.observer))) || void 0 === pU ? void 0 : pU.map((UU => ({
                name: UU.name,
                observer: UU.observer,
                options: UU.options,
                callback: pU => FE({
                  type: HU.Plugin,
                  data: {
                    plugin: UU.name,
                    payload: pU
                  }
                })
              })))) || []
            }, RU)
          };
          np.addLoadListener((UU => {
            try {
              const aU = YE.getId(UU),
                EU = XU(UU.contentDocument);
              if ("function" == typeof EU && (pU.push(EU), -1 !== aU)) {
                let UU = Xp.get(aU);
                UU || (UU = new Set, Xp.set(aU, UU)), UU.add(EU)
              }
            } catch (pU) {
              console.warn(pU)
            }
          })), np.addPageHideListener((UU => {
            const pU = YE.getId(UU);
            null == dp || dp(pU), Ja(UU)
          }));
          let dU = -1;
          const hU = UU => FE({
              type: HU.Custom,
              data: {
                tag: "rrweb/fullscreen",
                payload: UU
              }
            }),
            bU = () => {
              var UU, pU, aU, EU;
              const cU = document,
                XU = null !== (UU = null !== (pU = null !== (aU = null !== (EU = cU.fullscreenElement) && void 0 !== EU ? EU : cU.webkitFullscreenElement) && void 0 !== aU ? aU : cU.mozFullScreenElement) && void 0 !== pU ? pU : cU.msFullscreenElement) && void 0 !== UU ? UU : null,
                HU = XU ? YE.getId(XU) : -1;
              HU !== dU && (-1 !== dU && hU({
                id: dU,
                enter: !1
              }), dU = HU, -1 !== HU && hU({
                id: HU,
                enter: !0
              }))
            },
            CU = () => {
              if (aU || cU) return;
              if (cU = !0, PE(), aU) return;
              const UU = XU(document);
              aU ? "function" == typeof UU && Da([UU]) : ("function" == typeof UU && pU.push(UU), pU.push(Ha("fullscreenchange", bU)), pU.push(Ha("webkitfullscreenchange", bU)), pU.push(Ha("mozfullscreenchange", bU)), pU.push(Ha("MSFullscreenChange", bU)), BE = !0)
            };
          return ["interactive", "complete"].includes(document.readyState) ? CU() : (pU.push(Ha("DOMContentLoaded", (() => {
            FE({
              type: HU.DomContentLoaded,
              data: {}
            }), "DOMContentLoaded" === GU && setTimeout(CU, 0)
          }))), pU.push(Ha("load", (() => {
            FE({
              type: HU.Load,
              data: {}
            }), "load" === GU && CU()
          }), window))), () => {
            aU = !0;
            try {
              null == UU || UU.flush()
            } catch (pU) {}
            UU = void 0, Da(pU), Mp.destroy(), np.removeLoadListener(), np.destroy(), Xp.clear(), Vp.reset(), YE.reset(), BE = !1, za = void 0
          }
        } catch (pU) {
          console.warn(pU)
        }
      }
      GE.addCustomEvent = (UU, pU) => {
        if (!BE) throw new Error("please add custom event after start recording");
        FE({
          type: HU.Custom,
          data: {
            tag: UU,
            payload: pU
          }
        })
      }, GE.freezePage = () => {
        ja.forEach((UU => UU.freeze()))
      }, GE.takeFullSnapshot = UU => {
        if (!BE) throw new Error("please take full snapshot after start recording");
        PE(UU)
      }, GE.isRecording = () => BE, GE.mirror = YE, "Mobile".toLowerCase(), "Tablet".toLowerCase(), new RegExp("Xbox", "i"), new RegExp("Nintendo", "i"), new RegExp("PlayStation", "i"), new RegExp("Windows", "i"), Date, Date, new RegExp(/[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi.source, "i");
      var SE = /[a-z][a-z0-9+.-]{0,63}:\/\//i;
      new RegExp(`^${SE.source}`, "i"), new RegExp(SE.source, "gi"), "0".repeat(32), "0".repeat(16);
      var iE = Object.create(null);

      function jE(UU) {
        return jE = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(UU) {
          return typeof UU
        } : function(UU) {
          return UU && "function" == typeof Symbol && UU.constructor === Symbol && UU !== Symbol.prototype ? "symbol" : typeof UU
        }, jE(UU)
      }

      function eE(UU, pU, aU) {
        return (pU = function(UU) {
          var pU = function(UU) {
            if ("object" != jE(UU) || !UU) return UU;
            var pU = UU[Symbol.toPrimitive];
            if (void 0 !== pU) {
              var aU = pU.call(UU, "string");
              if ("object" != jE(aU)) return aU;
              throw new TypeError("@@toPrimitive must return a primitive value.")
            }
            return String(UU)
          }(UU);
          return "symbol" == jE(pU) ? pU : pU + ""
        }(pU)) in UU ? Object.defineProperty(UU, pU, {
          value: aU,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : UU[pU] = aU, UU
      }
      iE.Node = Object.create(null), iE.ShadowRoot = Object.create(null), iE.MutationObserver = Object.create(null), iE.Element = Object.create(null);
      var QE = class {
          constructor(UU) {
            eE(this, "fileName", void 0), eE(this, "functionName", void 0), eE(this, "lineNumber", void 0), eE(this, "columnNumber", void 0), this.fileName = UU.fileName || "", this.functionName = UU.functionName || "", this.lineNumber = UU.lineNumber, this.columnNumber = UU.columnNumber
          }
          toString() {
            const UU = this.lineNumber || "",
              pU = this.columnNumber || "";
            return this.functionName ? `${this.functionName} (${this.fileName}:${UU}:${pU})` : `${this.fileName}:${UU}:${pU}`
          }
        },
        tE = /(^|@)\S+:\d+/,
        JE = /^\s*at .*(\S+:\d+|\(native\))/m,
        yE = /^(eval@)?(\[native code])?$/,
        kE = {
          parse(UU) {
            return UU ? void 0 !== UU.stacktrace || void 0 !== UU["opera#sourceloc"] ? this.parseOpera(UU) : UU.stack && UU.stack.match(JE) ? this.parseV8OrIE(UU) : UU.stack ? this.parseFFOrSafari(UU) : [] : []
          },
          extractLocation(UU) {
            if (-1 === UU.indexOf(":")) return [UU];
            const pU = /(.+?)(?::(\d+))?(?::(\d+))?$/.exec(UU.replace(/[()]/g, ""));
            if (!pU) throw new Error(`Cannot parse given url: ${UU}`);
            return [pU[1], pU[2] || void 0, pU[3] || void 0]
          },
          parseV8OrIE(UU) {
            return UU.stack.split("\n").filter((function(UU) {
              return !!UU.match(JE)
            }), this).map((function(UU) {
              UU.indexOf("(eval ") > -1 && (UU = UU.replace(/eval code/g, "eval").replace(/(\(eval at [^()]*)|(\),.*$)/g, ""));
              let pU = UU.replace(/^\s+/, "").replace(/\(eval code/g, "(");
              const aU = pU.match(/ (\((.+):(\d+):(\d+)\)$)/);
              pU = aU ? pU.replace(aU[0], "") : pU;
              const EU = pU.split(/\s+/).slice(1),
                cU = this.extractLocation(aU ? aU[1] : EU.pop());
              return new QE({
                functionName: EU.join(" ") || void 0,
                fileName: ["eval", "<anonymous>"].indexOf(cU[0]) > -1 ? void 0 : cU[0],
                lineNumber: cU[1],
                columnNumber: cU[2]
              })
            }), this)
          },
          parseFFOrSafari(UU) {
            return UU.stack.split("\n").filter((function(UU) {
              return !UU.match(yE)
            }), this).map((function(UU) {
              if (UU.indexOf(" > eval") > -1 && (UU = UU.replace(/ line (\d+)(?: > eval line \d+)* > eval:\d+:\d+/g, ":$1")), -1 === UU.indexOf("@") && -1 === UU.indexOf(":")) return new QE({
                functionName: UU
              });
              {
                const pU = /((.*".+"[^@]*)?[^@]*)(?:@)/,
                  aU = UU.match(pU),
                  EU = aU && aU[1] ? aU[1] : void 0,
                  cU = this.extractLocation(UU.replace(pU, ""));
                return new QE({
                  functionName: EU,
                  fileName: cU[0],
                  lineNumber: cU[1],
                  columnNumber: cU[2]
                })
              }
            }), this)
          },
          parseOpera(UU) {
            return !UU.stacktrace || UU.message.indexOf("\n") > -1 && UU.message.split("\n").length > UU.stacktrace.split("\n").length ? this.parseOpera9(UU) : UU.stack ? this.parseOpera11(UU) : this.parseOpera10(UU)
          },
          parseOpera9(UU) {
            const pU = /Line (\d+).*script (?:in )?(\S+)/i,
              aU = UU.message.split("\n"),
              EU = [];
            for (let cU = 2, XU = aU.length; XU > cU; cU += 2) {
              const UU = pU.exec(aU[cU]);
              UU && EU.push(new QE({
                fileName: UU[2],
                lineNumber: parseFloat(UU[1])
              }))
            }
            return EU
          },
          parseOpera10(UU) {
            const pU = /Line (\d+).*script (?:in )?(\S+)(?:: In function (\S+))?$/i,
              aU = UU.stacktrace.split("\n"),
              EU = [];
            for (let cU = 0, XU = aU.length; XU > cU; cU += 2) {
              const UU = pU.exec(aU[cU]);
              UU && EU.push(new QE({
                functionName: UU[3] || void 0,
                fileName: UU[2],
                lineNumber: parseFloat(UU[1])
              }))
            }
            return EU
          },
          parseOpera11(UU) {
            return UU.stack.split("\n").filter((function(UU) {
              return !!UU.match(tE) && !UU.match(/^Error created at/)
            }), this).map((function(UU) {
              const pU = UU.split("@"),
                aU = this.extractLocation(pU.pop());
              return new QE({
                functionName: (pU.shift() || "").replace(/<anonymous function(: (\w+))?>/, "$2").replace(/\([^)]*\)/g, "") || void 0,
                fileName: aU[0],
                lineNumber: aU[1],
                columnNumber: aU[2]
              })
            }), this)
          }
        };

      function oE(UU) {
        if (!UU || !UU.outerHTML) return "";
        let pU = "";
        for (; UU.parentElement;) {
          let aU = UU.localName;
          if (!aU) break;
          aU = aU.toLowerCase();
          const EU = UU.parentElement,
            cU = [];
          if (EU.children && EU.children.length > 0)
            for (let UU = 0; EU.children.length > UU; UU++) {
              const pU = EU.children[UU];
              pU.localName && pU.localName.toLowerCase && pU.localName.toLowerCase() === aU && cU.push(pU)
            }
          cU.length > 1 && (aU += `:eq(${cU.indexOf(UU)})`), pU = aU + (pU ? ">" + pU : ""), UU = EU
        }
        return pU
      }

      function gE(UU) {
        return Array.isArray(UU)
      }

      function mE(UU) {
        return "object" == typeof UU && null !== UU && !gE(UU)
      }

      function wE(UU, pU) {
        if (0 === pU) return !0;
        const aU = Object.keys(UU);
        for (const EU of aU)
          if (mE(UU[EU]) && wE(UU[EU], pU - 1)) return !0;
        return !1
      }

      function OE(UU, pU) {
        const aU = {
          numOfKeysLimit: 50,
          depthOfLimit: 4
        };
        Object.assign(aU, pU);
        const EU = [],
          cU = [];
        return JSON.stringify(UU, (function(UU, pU) {
          if (EU.length > 0) {
            const aU = EU.indexOf(this);
            ~aU ? EU.splice(aU + 1) : EU.push(this), ~aU ? cU.splice(aU, 1 / 0, UU) : cU.push(UU), ~EU.indexOf(pU) && (pU = EU[0] === pU ? "[Circular ~]" : "[Circular ~." + cU.slice(0, EU.indexOf(pU)).join(".") + "]")
          } else EU.push(pU);
          if (null === pU) return pU;
          if (void 0 === pU) return "undefined";
          if (mE(XU = pU) && Object.keys(XU).length > aU.numOfKeysLimit || "function" == typeof XU || mE(XU) && wE(XU, aU.depthOfLimit)) return function(UU) {
            let pU = UU.toString();
            return aU.stringLengthLimit && pU.length > aU.stringLengthLimit && (pU = `${pU.slice(0,aU.stringLengthLimit)}...`), pU
          }(pU);
          var XU;
          if ("bigint" == typeof pU) return pU.toString() + "n";
          if (pU instanceof Event) {
            const UU = {};
            for (const aU in pU) {
              const EU = pU[aU];
              UU[aU] = gE(EU) ? oE(EU.length ? EU[0] : null) : EU
            }
            return UU
          }
          return pU instanceof Node ? pU instanceof HTMLElement ? pU ? pU.outerHTML : "" : pU.nodeName : pU instanceof Error ? pU.stack ? pU.stack + "\nEnd of stack for Error object" : pU.name + ": " + pU.message : pU
        }))
      }
      var Uc = {
        level: ["assert", "clear", "count", "countReset", "debug", "dir", "dirxml", "error", "group", "groupCollapsed", "groupEnd", "info", "log", "table", "time", "timeEnd", "timeLog", "trace", "warn"],
        lengthThreshold: 1e3,
        logger: "console"
      };

      function pc(UU, pU, aU) {
        const EU = aU ? Object.assign({}, Uc, aU) : Uc,
          cU = EU.logger;
        if (!cU) return () => {};
        let XU;
        XU = "string" == typeof cU ? pU[cU] : cU;
        let dU = 0,
          HU = !1,
          sU = !0;
        const hU = [];
        if (EU.level.includes("error")) {
          const aU = pU => {
            const aU = pU.message;
            UU({
              level: "error",
              trace: kE.parse(pU.error).map((UU => UU.toString())),
              payload: [OE(aU, EU.stringifyOptions)]
            })
          };
          pU.addEventListener("error", aU), hU.push((() => {
            pU.removeEventListener("error", aU)
          }));
          const cU = pU => {
            let aU, cU;
            pU.reason instanceof Error ? (aU = pU.reason, cU = [OE(`Uncaught (in promise) ${aU.name}: ${aU.message}`, EU.stringifyOptions)]) : (aU = new Error, cU = [OE("Uncaught (in promise)", EU.stringifyOptions), OE(pU.reason, EU.stringifyOptions)]), UU({
              level: "error",
              trace: kE.parse(aU).map((UU => UU.toString())),
              payload: cU
            })
          };
          pU.addEventListener("unhandledrejection", cU), hU.push((() => {
            pU.removeEventListener("unhandledrejection", cU)
          }))
        }
        for (const vU of EU.level) hU.push(DU(XU, vU));
        return () => {
          sU = !1, hU.forEach((UU => UU()))
        };

        function DU(pU, aU) {
          return pU[aU] ? function(cU, XU) {
            try {
              if (!(XU in cU)) return () => {};
              const hU = cU[XU],
                DU = {
                  next: hU
                },
                vU = (cU => function() {
                  for (var XU = arguments.length, hU = new Array(XU), DU = 0; DU < XU; DU++) hU[DU] = arguments[DU];
                  if (cU.apply(pU, hU), sU && !("assert" === aU && hU[0] || HU)) {
                    HU = !0;
                    try {
                      const pU = kE.parse(new Error).map((UU => UU.toString())).splice(1),
                        cU = ("assert" === aU ? hU.slice(1) : hU).map((UU => OE(UU, EU.stringifyOptions)));
                      dU++, EU.lengthThreshold > dU ? UU({
                        level: aU,
                        trace: pU,
                        payload: cU
                      }) : dU === EU.lengthThreshold && UU({
                        level: "warn",
                        trace: [],
                        payload: [OE("The number of log records reached the threshold.")]
                      })
                    } catch (UU) {
                      cU.apply(pU, ["rrweb logger error:", UU, ...hU])
                    } finally {
                      HU = !1
                    }
                  }
                })((function() {
                  for (var UU = arguments.length, pU = new Array(UU), aU = 0; aU < UU; aU++) pU[aU] = arguments[aU];
                  return DU.next.apply(this, pU)
                }));
              return "function" == typeof vU && (vU.prototype = vU.prototype || {}, Object.defineProperties(vU, {
                __rrweb_original__: {
                  enumerable: !1,
                  value: hU
                },
                __rrweb_layer__: {
                  enumerable: !1,
                  value: DU
                }
              })), cU[XU] = vU, () => {
                if (cU[XU] === vU) return void(cU[XU] = DU.next);
                const UU = UU => {
                  var pU;
                  return "function" == typeof UU ? null !== (pU = UU.__rrweb_layer__) && void 0 !== pU ? pU : UU.__posthog_layer__ : void 0
                };
                let pU = cU[XU],
                  aU = UU(pU);
                for (; aU;) {
                  if (aU.next === vU) return void(aU.next = DU.next);
                  pU = aU.next, aU = UU(pU)
                }
              }
            } catch (UU) {
              return () => {}
            }
          }(pU, aU) : () => {}
        }
      }
      const ac = "u" > typeof window ? window : void 0,
        Ec = "u" > typeof globalThis ? globalThis : ac,
        cc = null == Ec ? void 0 : Ec.document,
        Xc = null == Ec ? void 0 : Ec.location;
      null != Ec && Ec.XMLHttpRequest && new Ec.XMLHttpRequest;
      const dc = "undefined" != typeof globalThis ? globalThis : ac;
      dc && "undefined" == typeof self && (dc.self = dc), dc && "undefined" == typeof File && (dc.File = function() {});
      const Hc = null != ac ? ac : {},
        sc = Object.prototype,
        hc = sc.hasOwnProperty,
        Dc = sc.toString,
        vc = Array.isArray || function(UU) {
          return "[object Array]" === Dc.call(UU)
        },
        Ac = UU => "function" == typeof UU,
        nc = UU => UU === Object(UU) && !vc(UU),
        Mc = UU => void 0 === UU,
        Kc = UU => "[object String]" == Dc.call(UU),
        Vc = UU => null === UU,
        bc = UU => Mc(UU) || Vc(UU),
        Cc = UU => "[object Number]" == Dc.call(UU) && UU == UU,
        rc = UU => "[object Boolean]" === Dc.call(UU),
        Tc = UU => UU instanceof FormData;

      function fc(UU, pU, aU, EU, cU) {
        return pU > aU && (EU.warn("min cannot be greater than max."), pU = aU), Cc(UU) ? UU > aU ? (EU.warn(" cannot be  greater than max: " + aU + ". Using max value instead."), aU) : pU > UU ? (EU.warn(" cannot be less than min: " + pU + ". Using min value instead."), pU) : UU : (EU.warn(" must be a number. using max or fallback. max: " + aU + ", fallback: " + cU), fc(null != cU ? cU : aU, pU, aU, EU))
      }
      var Wc = class {
        constructor(UU) {
          this.C = {}, this.I = UU.I, this.R = fc(UU.bucketSize, 0, 100, UU.A), this.$ = fc(UU.refillRate, 0, this.R, UU.A), this.O = fc(UU.refillInterval, 0, 864e5, UU.A)
        }
        F(UU, pU) {
          const aU = Math.floor((pU - UU.lastAccess) / this.O);
          aU > 0 && (UU.tokens = Math.min(UU.tokens + aU * this.$, this.R), UU.lastAccess = UU.lastAccess + aU * this.O)
        }
        consumeRateLimit(UU) {
          var pU;
          const aU = Date.now(),
            EU = String(UU);
          let cU = this.C[EU];
          return cU ? this.F(cU, aU) : (cU = {
            tokens: this.R,
            lastAccess: aU
          }, this.C[EU] = cU), 0 === cU.tokens || (cU.tokens--, 0 === cU.tokens && (null === (pU = this.I) || void 0 === pU || pU.call(this, UU)), 0 === cU.tokens)
        }
        stop() {
          this.C = {}
        }
      };

      function qc(UU) {
        return UU ? UU.split("#")[0] : UU
      }
      const lc = "NativeGzipValidationError";
      let Rc;
      const Fc = UU => {
          throw function(UU, pU) {
            const aU = new Error(pU);
            try {
              Object.defineProperty(aU, "name", {
                value: UU,
                writable: !0,
                enumerable: !0,
                configurable: !0
              })
            } catch (UU) {}
            return aU
          }(lc, `Native gzip produced invalid output: ${UU}`)
        },
        Pc = (Ic = XU((function*(UU, pU) {
          18 > UU.size && Fc("too-short");
          const aU = new Uint8Array(yield UU.slice(0, 10).arrayBuffer());
          var EU;
          (2 > (EU = aU).length || 31 !== EU[0] || 139 !== EU[1] || 8 !== aU[2]) && Fc("invalid-header");
          const cU = new DataView(yield UU.slice(UU.size - 8).arrayBuffer());
          cU.getUint32(0, !0) !== (UU => {
            const pU = (() => {
              if (Rc) return Rc;
              Rc = [];
              for (let UU = 0; 256 > UU; UU++) {
                let pU = UU;
                for (let UU = 0; 8 > UU; UU++) pU = 1 & pU ? 3988292384 ^ pU >>> 1 : pU >>> 1;
                Rc[UU] = pU >>> 0
              }
              return Rc
            })();
            let aU = 4294967295;
            for (let EU = 0; UU.length > EU; EU++) aU = pU[255 & (aU ^ UU[EU])] ^ aU >>> 8;
            return (4294967295 ^ aU) >>> 0
          })(pU) && Fc("invalid-crc");
          const XU = pU.length >>> 0;
          cU.getUint32(4, !0) !== XU && Fc("invalid-size")
        })), function(UU, pU) {
          return Ic.apply(this, arguments)
        });
      var Ic;

      function Zc() {
        return Zc = XU((function*(UU) {
          let pU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
            aU = arguments.length > 2 ? arguments[2] : void 0;
          try {
            const pU = (new TextEncoder).encode(UU),
              aU = new globalThis.CompressionStream("gzip"),
              cU = aU.writable.getWriter(),
              dU = cU.write(pU).then((() => cU.close())).catch((EU = XU((function*(UU) {
                try {
                  yield cU.abort(UU)
                } catch (UU) {}
                throw UU
              })), function(UU) {
                return EU.apply(this, arguments)
              })),
              HU = new Response(aU.readable).blob(),
              [sU] = yield Promise.all([HU, dU]);
            return yield Pc(sU, pU), sU
          } catch (UU) {
            if (null == aU ? void 0 : aU.rethrow) throw UU;
            return pU && console.error("Failed to gzip compress data", UU), null
          }
          var EU
        })), Zc.apply(this, arguments)
      }
      const xc = "0.9.4",
        zc = {
          DEBUG: !1,
          LIB_VERSION: xc,
          LIB_NAME: "browser-common",
          JS_SDK_VERSION: xc
        },
        Bc = function(UU) {
          let {
            debugEnabled: pU
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          const aU = {
            N(aU) {
              let EU;
              try {
                EU = typeof window > "u" ? void 0 : window
              } catch (UU) {
                return
              }
              for (var cU = arguments.length, XU = new Array(cU > 1 ? cU - 1 : 0), dU = 1; dU < cU; dU++) XU[dU - 1] = arguments[dU];
              EU && (zc.DEBUG || EU.POSTHOG_DEBUG || pU) && !Mc(EU.console) && EU.console && ("__rrweb_original__" in EU.console[aU] ? EU.console[aU].__rrweb_original__ : EU.console[aU])(UU, ...XU)
            },
            debug() {
              for (var UU = arguments.length, pU = new Array(UU), EU = 0; EU < UU; EU++) pU[EU] = arguments[EU];
              aU.N("debug", ...pU)
            },
            info() {
              for (var UU = arguments.length, pU = new Array(UU), EU = 0; EU < UU; EU++) pU[EU] = arguments[EU];
              aU.N("log", ...pU)
            },
            warn() {
              for (var UU = arguments.length, pU = new Array(UU), EU = 0; EU < UU; EU++) pU[EU] = arguments[EU];
              aU.N("warn", ...pU)
            },
            error() {
              for (var UU = arguments.length, pU = new Array(UU), EU = 0; EU < UU; EU++) pU[EU] = arguments[EU];
              aU.N("error", ...pU)
            },
            critical() {
              for (var pU = arguments.length, aU = new Array(pU), EU = 0; EU < pU; EU++) aU[EU] = arguments[EU];
              console.error(UU, ...aU)
            },
            uninitializedWarning(UU) {
              aU.error(`You must initialize PostHog before calling ${UU}`)
            },
            createLogger: (pU, aU) => Bc(`${UU} ${pU}`, aU)
          };
          return aU
        },
        uc = Bc("[PostHog.js]"),
        Yc = uc.createLogger;

      function Nc(UU, pU) {
        if (!bc(UU))
          if (vc(UU)) UU.forEach(pU);
          else if (Tc(UU)) UU.forEach(((UU, aU) => pU(UU, aU)));
        else
          for (const aU in UU) hc.call(UU, aU) && pU(UU[aU], aU)
      }

      function Lc(UU, pU, aU, EU) {
        const {
          capture: cU = !1,
          passive: XU = !0
        } = null != EU ? EU : {};
        null == UU || UU.addEventListener(pU, aU, {
          capture: cU,
          passive: XU
        })
      }
      const Gc = ["localhost", "127.0.0.1"],
        Sc = UU => {
          const pU = null == cc ? void 0 : cc.createElement("a");
          return Mc(pU) ? null : (pU.href = UU, pU)
        },
        ic = () => {},
        jc = UU => {
          var pU;
          if (Ac(UU)) return null !== (pU = UU.__posthog_layer__) && void 0 !== pU ? pU : UU.__rrweb_layer__
        };

      function ec(UU, pU, aU) {
        try {
          if (!(pU in UU)) return ic;
          const EU = {
              next: UU[pU]
            },
            cU = aU((function() {
              for (var UU = arguments.length, pU = new Array(UU), aU = 0; aU < UU; aU++) pU[aU] = arguments[aU];
              return EU.next.apply(this, pU)
            }));
          return Ac(cU) && (cU.prototype = cU.prototype || {}, Object.defineProperties(cU, {
            __posthog_wrapped__: {
              enumerable: !1,
              value: !0
            },
            __posthog_layer__: {
              enumerable: !1,
              value: EU
            }
          })), UU[pU] = cU, () => {
            if (UU[pU] === cU) return void(UU[pU] = EU.next);
            let aU = UU[pU],
              XU = jc(aU);
            for (; XU;) {
              if (XU.next === cU) return void(XU.next = EU.next);
              aU = XU.next, XU = jc(aU)
            }
          }
        } catch (UU) {
          return ic
        }
      }

      function Qc(UU, pU) {
        var aU;
        const EU = function(UU) {
            try {
              return "string" == typeof UU ? new URL(UU).hostname : "url" in UU ? new URL(UU.url).hostname : UU.hostname
            } catch (UU) {
              return null
            }
          }(UU),
          cU = {
            hostname: EU,
            isHostDenied: !1
          };
        if (!(null === (aU = pU.payloadHostDenyList) || void 0 === aU ? void 0 : aU.length) || !(null == EU ? void 0 : EU.trim().length)) return cU;
        for (const XU of pU.payloadHostDenyList)
          if (EU.endsWith(XU)) return {
            hostname: EU,
            isHostDenied: !0
          };
        return cU
      }

      function tc(UU) {
        var pU;
        const aU = null == ac || null === (pU = ac.location) || void 0 === pU ? void 0 : pU.href;
        return Mc(aU) ? void 0 : function(UU, pU) {
          var aU;
          const EU = null == UU || null === (aU = UU.config) || void 0 === aU ? void 0 : aU.get_current_url;
          if (!Ac(EU)) return pU;
          try {
            const UU = EU(pU);
            return Kc(UU) && UU ? UU : pU
          } catch (UU) {
            return uc.error("Error in get_current_url, falling back to window.location.href", UU), pU
          }
        }(UU, aU)
      }
      const Jc = "$stored_person_properties",
        yc = new RegExp("^(?:(4[0-9]{12}(?:[0-9]{3})?)|(5[1-5][0-9]{14})|(6(?:011|5[0-9]{2})[0-9]{12})|(3[47][0-9]{13})|(3(?:0[0-5]|[68][0-9])[0-9]{11})|((?:2131|1800|35[0-9]{3})[0-9]{11}))$"),
        kc = /(^|[^0-9A-Za-z_])([0-9][0-9 -]*[0-9])(?=$|[^0-9A-Za-z_])/g,
        oc = [16, 15, 14, 13],
        gc = new RegExp("^(\\d{3}-?\\d{2}-?\\d{4})$"),
        mc = new RegExp("(^|[^0-9])((?!000|666)[0-9]{3}-?(?!00)[0-9]{2}-?(?!0000)[0-9]{4})(?=$|([^0-9]))", "g"),
        wc = /[0-9A-Za-z_]/;

      function Oc(UU) {
        let pU = 0,
          aU = !1;
        for (let EU = UU.length - 1; EU >= 0; EU--) {
          let cU = UU.charCodeAt(EU) - 48;
          aU && (cU *= 2, cU > 9 && (cU -= 9)), pU += cU, aU = !aU
        }
        return pU % 10 == 0
      }
      const UX = 1e6;

      function pX(UU) {
        var pU;
        return Math.min(UX, null !== (pU = UU.payloadSizeLimitBytes) && void 0 !== pU ? pU : UX)
      }
      const aX = {
          initiatorTypes: ["audio", "beacon", "body", "css", "early-hint", "embed", "fetch", "frame", "iframe", "icon", "image", "img", "input", "link", "navigation", "object", "ping", "script", "track", "video", "xmlhttprequest"],
          maskRequestFn: UU => UU,
          recordHeaders: !1,
          recordBody: !1,
          recordInitialRequests: !1,
          recordPerformance: !1,
          performanceEntryTypeToObserve: ["first-input", "navigation", "paint", "resource"],
          payloadSizeLimitBytes: UX,
          payloadHostDenyList: [".lr-ingest.io", ".ingest.sentry.io", ".clarity.ms", "google-analytics.com", "analytics.google.com", "nr-data.net", "datadoghq.com", "datadoghq.eu", "ddog-gov.com", "segment.io", "rudderstack.com", "amplitude.com", "mixpanel.com", "hotjar.com", "hotjar.io", "fullstory.com"],
          streamNetworkBody: !1
        },
        EX = ["authorization", "x-forwarded-for", "authorization", "cookie", "set-cookie", "x-api-key", "x-real-ip", "remote-addr", "forwarded", "proxy-authorization", "x-csrf-token", "x-csrftoken", "x-xsrf-token"],
        cX = ["password", "secret", "passwd", "api_key", "apikey", "auth", "credentials", "mysql_pwd", "privatekey", "private_key", "token"],
        XX = ["auth", "token", "secret", "session", "api-key", "apikey", "api_key", "credential", "password", "passwd", "cookie", "csrf", "xsrf"],
        dX = UU => {
          bc(UU) || Nc(Object.keys(UU), (pU => {
            (UU => {
              const pU = UU.toLowerCase();
              return EX.includes(pU) || XX.some((UU => pU.includes(UU)))
            })(pU) && (UU[pU] = "redacted")
          }))
        },
        HX = ["/s/", "/e/", "/i/"];

      function sX(UU, pU, aU, EU) {
        if (bc(UU)) return UU;
        let cU = (null == pU ? void 0 : pU["content-length"]) || function(UU) {
          return new Blob([UU]).size
        }(UU);
        return Kc(cU) && (cU = parseInt(cU)), cU > aU ? `[SessionRecording] ${EU} body too large to record (${cU} bytes)` : UU
      }

      function hX(UU, pU) {
        if (bc(UU)) return UU;
        let aU = UU;
        return function(UU) {
          let pU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          if (bc(UU)) return !1;
          if (Kc(UU)) {
            if (UU = UU.trim(), pU ? yc.test((UU || "").replace(/[- ]/g, "")) : function(UU) {
                let pU;
                for (kc.lastIndex = 0; pU = kc.exec(UU);) {
                  const UU = pU[2];
                  if (!UU) continue;
                  const aU = UU.replace(/[- ]/g, "");
                  for (let pU = 0; aU.length > pU; pU++)
                    for (const UU of oc) {
                      const EU = pU + UU;
                      if (aU.length >= EU) {
                        const UU = aU.slice(pU, EU);
                        if (yc.test(UU) && Oc(UU)) return !0
                      }
                    }
                }
                return !1
              }(UU)) return !1;
            if (pU ? gc.test(UU) : function(UU) {
                let pU;
                for (mc.lastIndex = 0; pU = mc.exec(UU);) {
                  const UU = pU[1],
                    aU = pU[3];
                  if (!(UU && aU && wc.test(UU) && wc.test(aU))) return !0
                }
                return !1
              }(UU)) return !1
          }
          return !0
        }(aU, !1) || (aU = "[SessionRecording] " + pU + " body redacted"), Nc(cX, (UU => {
          (null == aU ? void 0 : aU.length) && -1 !== (null == aU ? void 0 : aU.indexOf(UU)) && (aU = "[SessionRecording] " + pU + " body redacted as might contain: " + UU)
        })), aU
      }
      const DX = new WeakSet,
        vX = Yc("[Recorder]"),
        AX = UU => "navigation" === UU.entryType,
        nX = UU => "resource" === UU.entryType,
        MX = () => {};

      function KX(UU, pU) {
        var aU;
        return AX(pU) && "complete" === (null === (aU = UU.document) || void 0 === aU ? void 0 : aU.readyState) && pU.loadEventEnd > 0
      }

      function VX(UU, pU) {
        return pU.recordInitialRequests ? UU.performance.getEntries().filter((aU => KX(UU, aU) || nX(aU) && pU.initiatorTypes.includes(aU.initiatorType))) : pU.performanceEntryTypeToObserve.includes("navigation") ? function(UU) {
          var pU;
          return "complete" !== (null === (pU = UU.document) || void 0 === pU ? void 0 : pU.readyState) ? [] : UU.performance.getEntriesByType("navigation").filter((pU => KX(UU, pU)))
        }(UU) : []
      }

      function bX(UU, pU) {
        return !!pU && (rc(pU) || pU[UU])
      }

      function CX(UU) {
        if ("undefined" == typeof Request) return !1;
        if (UU instanceof Request) return !0;
        try {
          return "[object Request]" === {}.toString.call(UU)
        } catch (UU) {
          return !1
        }
      }
      const rX = ["image/", "video/", "audio/", "font/", "application/octet-stream", "application/pdf", "application/zip", "application/wasm"];

      function TX(UU) {
        let {
          type: pU,
          recordBody: aU,
          headers: EU,
          url: cU
        } = UU;

        function XU(UU) {
          const pU = Object.keys(EU).find((UU => "content-type" === UU.toLowerCase())),
            aU = pU && EU[pU];
          return UU.some((UU => null == aU ? void 0 : aU.toLowerCase().includes(UU)))
        }
        if (!aU) return !1;
        if (function UU(pU) {
            try {
              return "string" == typeof pU ? pU.startsWith("blob:") : pU instanceof URL ? "blob:" === pU.protocol : !!CX(pU) && UU(pU.url)
            } catch (UU) {
              return !1
            }
          }(cU)) return !1;
        if (XU(rX)) return !1;
        if (rc(aU)) return !0;
        if (vc(aU)) return XU(aU);
        const dU = aU[pU];
        return rc(dU) ? dU : XU(dU)
      }

      function fX(UU, pU, aU, EU, cU) {
        return WX.apply(this, arguments)
      }

      function WX() {
        return WX = XU((function*(UU, pU, aU, EU, cU) {
          let XU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
          if (XU > 10) return vX.warn("Failed to get performance entry for request", {
            url: aU,
            initiatorType: pU
          }), null;
          const dU = function(UU, pU) {
            for (let aU = UU.length - 1; aU >= 0; aU -= 1)
              if (pU(UU[aU])) return UU[aU]
          }(UU.performance.getEntriesByName(aU), (UU => nX(UU) && UU.initiatorType === pU && (Mc(EU) || UU.startTime >= EU) && (Mc(cU) || cU >= UU.startTime)));
          return dU || (yield new Promise((UU => setTimeout(UU, 50 * XU))), fX(UU, pU, aU, EU, cU, XU + 1))
        })), WX.apply(this, arguments)
      }

      function qX(UU) {
        let {
          body: pU,
          options: aU,
          url: EU
        } = UU;
        if (bc(pU)) return null;
        const {
          hostname: cU,
          isHostDenied: XU
        } = Qc(EU, aU);
        if (XU) return cU + " is in deny list";
        if (Kc(pU)) return pU;
        if ((UU => "u" > typeof Document && UU instanceof Document)(pU)) return pU.textContent;
        if (Tc(pU)) return function(UU) {
          let pU, aU, EU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "&";
          const cU = [];
          return Nc(UU, (function(UU, EU) {
            Mc(UU) || Mc(EU) || "undefined" === EU || (pU = encodeURIComponent((UU => UU instanceof File)(UU) ? UU.name : UU.toString()), aU = encodeURIComponent(EU), cU[cU.length] = aU + "=" + pU)
          })), cU.join(EU)
        }(pU);
        if (nc(pU)) try {
          return JSON.stringify(pU)
        } catch (pU) {
          return "[SessionReplay] Failed to stringify response object"
        }
        return "[SessionReplay] Cannot read body of type " + toString.call(pU)
      }
      const lX = UU => !Vc(UU) && ("navigation" === UU.entryType || "resource" === UU.entryType);

      function RX(UU, pU) {
        let {
          entry: aU,
          method: cU,
          status: XU,
          networkRequest: dU,
          isInitial: HU,
          start: sU,
          end: hU,
          url: DU,
          initiatorType: vU
        } = pU;
        sU = aU ? aU.startTime : sU, hU = aU ? aU.responseEnd : hU;
        const AU = Math.floor(Date.now() - UU.performance.now()),
          nU = Math.floor(AU + (sU || 0)),
          MU = [EU(EU({}, aU ? JSON.parse(JSON.stringify(aU.toJSON())) : {
            name: DU
          }), {}, {
            startTime: Mc(sU) ? void 0 : Math.round(sU),
            endTime: Mc(hU) ? void 0 : Math.round(hU),
            timeOrigin: AU,
            timestamp: nU,
            method: cU,
            initiatorType: vU || (aU ? aU.initiatorType : void 0),
            status: XU,
            requestHeaders: dU.requestHeaders,
            requestBody: dU.requestBody,
            responseHeaders: dU.responseHeaders,
            responseBody: dU.responseBody,
            isInitial: HU
          })];
        if (lX(aU))
          for (const EU of aU.serverTiming || []) MU.push({
            timeOrigin: AU,
            timestamp: nU,
            startTime: Math.round(aU.startTime),
            name: EU.name,
            duration: EU.duration,
            entryType: "serverTiming"
          });
        return MU
      }
      const FX = ["video/", "audio/"];

      function PX(UU) {
        return nc(UU) && Ac(UU.getReader) && Ac(UU.tee)
      }
      const IX = "[SessionReplay] Timeout while trying to read body",
        ZX = "[SessionReplay] Failed to read body";

      function xX(UU) {
        return `${ZX}: ${UU}`
      }

      function zX(UU) {
        return `[SessionReplay] Body too large to record (> ${UU} bytes)`
      }

      function BX(UU, pU) {
        if (!pU.streamNetworkBody) return function(UU) {
          return new Promise((pU => {
            const aU = setTimeout((() => pU(IX)), 500);
            try {
              UU.clone().text().then((UU => pU(UU)), (UU => pU(xX(UU)))).finally((() => clearTimeout(aU)))
            } catch (UU) {
              clearTimeout(aU), pU(ZX)
            }
          }))
        }(UU);
        const aU = pX(pU);
        return function(UU, pU) {
          try {
            var aU, EU;
            const cU = null === (aU = UU.headers) || void 0 === aU || null === (EU = aU.get) || void 0 === EU ? void 0 : EU.call(aU, "content-length");
            if (!cU) return !1;
            const XU = parseInt(cU, 10);
            return Number.isFinite(XU) && XU > pU
          } catch (UU) {
            return !1
          }
        }(UU, aU) ? Promise.resolve(zX(aU)) : function(UU, pU) {
          return new Promise((aU => {
            let EU, cU = !1;

            function XU() {
              try {
                null == EU || EU.cancel().catch((() => {}))
              } catch (UU) {}
            }

            function dU(UU) {
              cU || (cU = !0, clearTimeout(HU), XU(), aU(UU))
            }
            const HU = setTimeout((() => dU(IX)), 500);
            let sU;
            try {
              sU = UU.clone()
            } catch (UU) {
              return void dU(ZX)
            }
            const hU = sU.body;
            if (!PX(hU) || "undefined" == typeof TextDecoder) {
              try {
                sU.text().then((UU => dU(UU)), (UU => dU(xX(UU))))
              } catch (UU) {
                dU(ZX)
              }
              return
            }
            try {
              EU = hU.getReader()
            } catch (UU) {
              return void dU(ZX)
            }
            const DU = [];
            let vU = 0;
            ! function UU() {
              EU.read().then((aU => {
                let {
                  done: EU,
                  value: HU
                } = aU;
                if (cU) XU();
                else if (EU) dU((new TextDecoder).decode(function(UU, pU) {
                  const aU = new Uint8Array(pU);
                  let EU = 0;
                  for (const cU of UU) aU.set(cU, EU), EU += cU.byteLength;
                  return aU
                }(DU, vU)));
                else {
                  if (HU) {
                    if (vU + HU.byteLength > pU) return void dU(zX(pU));
                    vU += HU.byteLength, DU.push(HU)
                  }
                  UU()
                }
              }), (UU => dU(xX(UU))))
            }()
          }))
        }(UU, aU)
      }

      function uX(UU) {
        return YX.apply(this, arguments)
      }

      function YX() {
        return (YX = XU((function*(UU) {
          let {
            r: pU,
            options: aU,
            url: EU
          } = UU;
          const {
            hostname: cU,
            isHostDenied: XU
          } = Qc(EU, aU);
          return XU ? Promise.resolve(cU + " is in deny list") : BX(pU, aU)
        }))).apply(this, arguments)
      }

      function NX(UU) {
        return LX.apply(this, arguments)
      }

      function LX() {
        return (LX = XU((function*(UU) {
          let {
            r: pU,
            options: aU,
            url: EU
          } = UU;
          const cU = function(UU) {
            let {
              r: pU,
              options: aU,
              url: EU
            } = UU;
            var cU;
            if ("chunked" === pU.headers.get("Transfer-Encoding")) return "Chunked Transfer-Encoding is not supported";
            const XU = null === (cU = pU.headers.get("Content-Type")) || void 0 === cU ? void 0 : cU.toLowerCase(),
              dU = FX.some((UU => null == XU ? void 0 : XU.startsWith(UU)));
            if (XU && dU) return `Content-Type ${XU} is not supported`;
            const {
              hostname: HU,
              isHostDenied: sU
            } = Qc(EU, aU);
            return sU ? HU + " is in deny list" : null
          }({
            r: pU,
            options: aU,
            url: EU
          });
          return Vc(cU) ? BX(pU, aU) : Promise.resolve(cU)
        }))).apply(this, arguments)
      }
      let GX = null;

      function SX(UU, pU, aU) {
        if (!("performance" in pU)) return () => {};
        if (GX) return vX.warn("Network observer already initialised, doing nothing"), () => {};
        const cU = aU ? Object.assign({}, aX, aU) : aX;
        let dU = !0,
          HU = !1;
        const sU = pU => {
            if (!dU) return;
            const aU = [];
            let XU = !1;
            pU.requests.forEach((UU => {
              const pU = "serverTiming" === UU.entryType;
              if (pU && XU) return;
              let EU;
              try {
                EU = cU.maskRequestFn(UU)
              } catch (UU) {
                return HU || (HU = !0, vX.warn("Network capture masking callback failed; dropping the record. Further masking failures will not be logged for this observer.")), void(pU || (XU = !0))
              }
              pU || (XU = !EU || (UU => !!UU && DX.has(UU))(EU)), EU && aU.push(EU)
            })), aU.length > 0 && UU(EU(EU({}, pU), {}, {
              requests: aU
            }))
          },
          hU = function(UU, pU, aU) {
            try {
              UU({
                requests: VX(pU, aU).flatMap((UU => RX(pU, {
                  entry: UU,
                  method: void 0,
                  status: void 0,
                  networkRequest: {},
                  isInitial: !0
                }))),
                isInitial: !0
              })
            } catch (UU) {
              vX.error("Failed to capture initial performance entries for network capture", UU)
            }
            const EU = pU.PerformanceObserver,
              cU = null == EU ? void 0 : EU.supportedEntryTypes;
            if (!EU || !vc(cU)) return;
            const XU = cU.filter((UU => aU.performanceEntryTypeToObserve.includes(UU)));
            if (!XU.length) return;
            const dU = new EU((EU => {
              UU({
                requests: EU.getEntries().filter((UU => AX(UU) || nX(UU) && aU.initiatorTypes.includes(UU.initiatorType) && (UU => !aU.recordBody && !aU.recordHeaders || "xmlhttprequest" !== UU.initiatorType && "fetch" !== UU.initiatorType)(UU))).flatMap((UU => RX(pU, {
                  entry: UU,
                  method: void 0,
                  status: void 0,
                  networkRequest: {}
                })))
              })
            }));
            return dU.observe({
              entryTypes: XU
            }), () => {
              dU.disconnect()
            }
          }(sU, pU, cU),
          DU = cU.recordHeaders || cU.recordBody;
        if (!hU && !DU) return dU = !1, MX;
        let vU = () => {},
          AU = () => {};
        return DU && (vU = function(UU, pU, aU) {
          if (!aU.initiatorTypes.includes("xmlhttprequest")) return () => {};
          const EU = bX("request", aU.recordHeaders),
            cU = bX("response", aU.recordHeaders),
            XU = ec(pU.XMLHttpRequest.prototype, "open", (XU => function(dU, HU) {
              let sU = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
                hU = arguments.length > 3 ? arguments[3] : void 0,
                DU = arguments.length > 4 ? arguments[4] : void 0;
              const vU = this;
              try {
                const XU = new Request(HU),
                  sU = {};
                let hU, DU;
                const AU = {},
                  nU = vU.setRequestHeader.bind(vU);
                vU.setRequestHeader = (UU, pU) => (AU[UU] = pU, nU(UU, pU)), EU && (sU.requestHeaders = AU);
                const MU = vU.send.bind(vU);
                vU.send = UU => (TX({
                  type: "request",
                  headers: AU,
                  url: HU,
                  recordBody: aU.recordBody
                }) && (sU.requestBody = qX({
                  body: UU,
                  options: aU,
                  url: HU
                })), hU = pU.performance.now(), MU(UU));
                const KU = () => {
                    vU.removeEventListener("readystatechange", VU), vU.removeEventListener("error", KU), vU.removeEventListener("abort", KU), vU.removeEventListener("timeout", KU)
                  },
                  VU = () => {
                    if (vU.readyState !== vU.DONE) return;
                    KU(), DU = pU.performance.now();
                    const EU = {};
                    vU.getAllResponseHeaders().trim().split(/[\r\n]+/).forEach((UU => {
                      const pU = UU.split(": "),
                        aU = pU.shift(),
                        cU = pU.join(": ");
                      aU && (EU[aU] = cU)
                    })), cU && (sU.responseHeaders = EU), TX({
                      type: "response",
                      headers: EU,
                      url: HU,
                      recordBody: aU.recordBody
                    }) && (sU.responseBody = qX({
                      body: vU.response,
                      options: aU,
                      url: HU
                    })), fX(pU, "xmlhttprequest", XU.url, hU, DU).then((aU => {
                      UU({
                        requests: RX(pU, {
                          entry: aU,
                          method: dU,
                          status: null == vU ? void 0 : vU.status,
                          networkRequest: sU,
                          start: hU,
                          end: DU,
                          url: HU.toString(),
                          initiatorType: "xmlhttprequest"
                        })
                      })
                    })).catch((() => {}))
                  };
                vU.addEventListener("readystatechange", VU), vU.addEventListener("error", KU), vU.addEventListener("abort", KU), vU.addEventListener("timeout", KU)
              } catch (UU) {
                vX.error("Failed to instrument XHR for network capture", UU)
              }
              XU.call(vU, dU, HU.toString(), sU, hU, DU)
            }));
          return () => {
            XU()
          }
        }(sU, pU, cU), AU = !0 === cU.captureFetchSynchronously ? function(UU, pU, aU) {
          if (!aU.initiatorTypes.includes("fetch")) return () => {};
          const EU = bX("request", aU.recordHeaders),
            cU = bX("response", aU.recordHeaders),
            dU = ec(pU, "fetch", (dU => function(HU, sU) {
              let hU;
              try {
                hU = new Request(HU, sU)
              } catch (UU) {
                vX.error("Failed to instrument fetch for network capture", UU);
                try {
                  return Promise.resolve(dU(HU, sU))
                } catch (UU) {
                  return new Promise(((aU, EU) => EU(UU)))
                }
              }
              const DU = {};
              let vU, AU;
              const nU = XU((function*() {
                  try {
                    const UU = {};
                    hU.headers.forEach(((pU, aU) => {
                      UU[aU] = pU
                    })), EU && (DU.requestHeaders = UU), !PX(null == sU ? void 0 : sU.body) && TX({
                      type: "request",
                      headers: UU,
                      url: HU,
                      recordBody: aU.recordBody
                    }) && (DU.requestBody = yield uX({
                      r: hU,
                      options: aU,
                      url: HU
                    }))
                  } catch (UU) {
                    vX.error("Failed to record fetch request for network capture", UU)
                  }
                }))(),
                MU = (KU = XU((function*(UU) {
                  try {
                    const pU = {};
                    UU.headers.forEach(((UU, aU) => {
                      pU[aU] = UU
                    })), cU && (DU.responseHeaders = pU), TX({
                      type: "response",
                      headers: pU,
                      url: HU,
                      recordBody: aU.recordBody
                    }) && (DU.responseBody = yield NX({
                      r: UU,
                      options: aU,
                      url: HU
                    }))
                  } catch (UU) {
                    vX.error("Failed to record fetch response for network capture", UU)
                  }
                })), function(UU) {
                  return KU.apply(this, arguments)
                });
              var KU;
              try {
                vU = pU.performance.now()
              } catch (UU) {}
              let VU;
              try {
                VU = CX(HU) ? dU(hU) : dU(HU, sU)
              } catch (UU) {
                VU = new Promise(((aU, EU) => EU(UU)))
              }
              const bU = Promise.resolve(VU).then((UU => {
                try {
                  AU = pU.performance.now()
                } catch (UU) {}
                return {
                  status: "fulfilled",
                  response: UU
                }
              }), (UU => ({
                status: "rejected",
                error: UU
              })));
              return XU((function*() {
                let aU;
                try {
                  yield nU;
                  const UU = yield bU;
                  if ("rejected" === UU.status) throw UU.error;
                  return aU = UU.response, yield MU(aU), aU
                } finally {
                  (EU = aU, fX(pU, "fetch", hU.url, vU, AU).then((aU => {
                    UU({
                      requests: RX(pU, {
                        entry: aU,
                        method: hU.method,
                        status: null == EU ? void 0 : EU.status,
                        networkRequest: DU,
                        start: vU,
                        end: AU,
                        url: hU.url,
                        initiatorType: "fetch"
                      })
                    })
                  }))).catch((() => {}))
                }
                var EU
              }))()
            }));
          return () => {
            dU()
          }
        }(sU, pU, cU) : function(UU, pU, aU) {
          if (!aU.initiatorTypes.includes("fetch")) return () => {};
          const EU = bX("request", aU.recordHeaders),
            cU = bX("response", aU.recordHeaders),
            dU = ec(pU, "fetch", (dU => function() {
              var HU = XU((function*(XU, HU) {
                let sU, hU;
                try {
                  sU = new Request(XU, HU)
                } catch (UU) {
                  return vX.error("Failed to instrument fetch for network capture", UU), dU(XU, HU)
                }
                const DU = {};
                let vU, AU;
                try {
                  try {
                    const UU = {};
                    sU.headers.forEach(((pU, aU) => {
                      UU[aU] = pU
                    })), EU && (DU.requestHeaders = UU), !PX(null == HU ? void 0 : HU.body) && TX({
                      type: "request",
                      headers: UU,
                      url: XU,
                      recordBody: aU.recordBody
                    }) && (DU.requestBody = yield uX({
                      r: sU,
                      options: aU,
                      url: XU
                    }))
                  } catch (UU) {
                    vX.error("Failed to record fetch request for network capture", UU)
                  }
                  vU = pU.performance.now(), hU = CX(XU) ? yield dU(sU): yield dU(XU, HU), AU = pU.performance.now();
                  try {
                    const UU = {};
                    hU.headers.forEach(((pU, aU) => {
                      UU[aU] = pU
                    })), cU && (DU.responseHeaders = UU), TX({
                      type: "response",
                      headers: UU,
                      url: XU,
                      recordBody: aU.recordBody
                    }) && (DU.responseBody = yield NX({
                      r: hU,
                      options: aU,
                      url: XU
                    }))
                  } catch (UU) {
                    vX.error("Failed to record fetch response for network capture", UU)
                  }
                  return hU
                } finally {
                  fX(pU, "fetch", sU.url, vU, AU).then((aU => {
                    UU({
                      requests: RX(pU, {
                        entry: aU,
                        method: sU.method,
                        status: null == hU ? void 0 : hU.status,
                        networkRequest: DU,
                        start: vU,
                        end: AU,
                        url: sU.url,
                        initiatorType: "fetch"
                      })
                    })
                  })).catch((() => {}))
                }
              }));
              return function(UU, pU) {
                return HU.apply(this, arguments)
              }
            }()));
          return () => {
            dU()
          }
        }(sU, pU, cU)), GX = () => {
          dU = !1, null == hU || hU(), vU(), AU(), GX = null
        }, GX
      }
      const iX = "$replay_override_sampling",
        jX = "$replay_override_linked_flag",
        eX = "$replay_override_url_trigger",
        QX = "$replay_override_event_trigger",
        tX = "$session_is_sampled",
        JX = "$session_recording_url_trigger_activated_session",
        yX = "$session_recording_event_trigger_activated_session",
        kX = "$posthog_sr_group_event_trigger_",
        oX = "$posthog_sr_group_url_trigger_",
        gX = "$sess_rec_flush_size",
        mX = "$sdk_debug_replay_event_trigger_status",
        wX = "$sdk_debug_replay_linked_flag_trigger_status",
        OX = "$sdk_debug_replay_matched_recording_trigger_groups",
        Ud = "$sdk_debug_replay_pending_trigger_conditions",
        pd = "$sdk_debug_replay_remote_trigger_matching_config",
        Ed = "$sdk_debug_replay_trigger_groups_count",
        cd = "$sdk_debug_replay_url_trigger_status",
        Xd = "$sdk_debug_rrweb_attached",
        dd = "$sdk_debug_rrweb_start_attempted",
        Hd = "$session_recording_start_reason",
        sd = "disabled",
        hd = "sampled",
        Dd = "active",
        vd = "buffering",
        Ad = "paused",
        nd = "rrweb_error",
        Md = "trigger_activated",
        Kd = "trigger_pending",
        Vd = "trigger_disabled";

      function bd(UU, pU, aU, EU, cU, XU) {
        return 0 === pU ? Vd : (null == UU ? void 0 : UU.get_property(aU ? EU + aU : cU)) === XU ? Md : Kd
      }

      function Cd(UU, pU, aU) {
        return pU.some((pU => {
          var EU;
          return "regex" === pU.matching && (null !== (EU = null == aU ? void 0 : aU.get(pU.url)) && void 0 !== EU ? EU : new RegExp(pU.url)).test(UU)
        }))
      }

      function rd(UU) {
        return UU.includes("trigger_activated") ? Md : UU.includes("trigger_pending") ? Kd : Vd
      }

      function Td(UU) {
        const pU = new Set(UU);
        switch (pU.delete(Vd), pU.size) {
          case 0:
            return Vd;
          case 1:
            return Array.from(pU)[0];
          default:
            return Kd
        }
      }
      var fd = class {
          constructor(UU) {
            this.q = UU
          }
          triggerStatus(UU) {
            return rd(this.q.map((pU => pU.triggerStatus(UU))))
          }
          triggerStatusNoSideEffects(UU) {
            return rd(this.q.map((pU => pU.triggerStatusNoSideEffects(UU))))
          }
          stop() {
            this.q.forEach((UU => UU.stop()))
          }
        },
        Wd = class {
          constructor(UU) {
            this.q = UU
          }
          triggerStatus(UU) {
            return Td(this.q.map((pU => pU.triggerStatus(UU))))
          }
          triggerStatusNoSideEffects(UU) {
            return Td(this.q.map((pU => pU.triggerStatusNoSideEffects(UU))))
          }
          stop() {
            this.q.forEach((UU => UU.stop()))
          }
        },
        qd = class {
          triggerStatus() {
            return this.triggerStatusNoSideEffects()
          }
          triggerStatusNoSideEffects() {
            return Md
          }
          stop() {}
        };
      const ld = UU => "sessionRecording" in UU;
      var Rd = class {
          constructor(UU, pU) {
            this._instance = UU, this.j = [], this.B = [], this.H = new Map, this.U = new Map, this.W = "", this.urlBlocked = !1, this.V = pU
          }
          onConfig(UU) {
            var pU, aU;
            this.j = (ld(UU) ? nc(UU.sessionRecording) ? null === (pU = UU.sessionRecording) || void 0 === pU ? void 0 : pU.urlTriggers : [] : null == UU ? void 0 : UU.urlTriggers) || [], this.B = (ld(UU) ? nc(UU.sessionRecording) ? null === (aU = UU.sessionRecording) || void 0 === aU ? void 0 : aU.urlBlocklist : [] : null == UU ? void 0 : UU.urlBlocklist) || [], this.G()
          }
          G() {
            this.H.clear(), this.U.clear();
            for (const UU of this.j)
              if ("regex" === UU.matching && !this.H.has(UU.url)) try {
                this.H.set(UU.url, new RegExp(UU.url))
              } catch (pU) {
                uc.error("Invalid URL trigger regex pattern:", UU.url, pU)
              }
            for (const UU of this.B)
              if ("regex" === UU.matching && !this.U.has(UU.url)) try {
                this.U.set(UU.url, new RegExp(UU.url))
              } catch (pU) {
                uc.error("Invalid URL blocklist regex pattern:", UU.url, pU)
              }
          }
          onRemoteConfig(UU) {
            this.onConfig(UU)
          }
          Z(UU) {
            return bd(this._instance, this.j.length, this.V, oX, JX, UU)
          }
          triggerStatus(UU) {
            const pU = this.triggerStatusNoSideEffects(UU);
            return this._instance.register_for_session({
              [cd]: pU
            }), pU
          }
          triggerStatusNoSideEffects(UU) {
            return this.Z(UU)
          }
          isCurrentUrlBlocked() {
            const UU = tc(this._instance);
            if (!UU) return !1;
            try {
              return Cd(UU, this.B, this.U)
            } catch (UU) {
              return !0
            }
          }
          checkUrlBlocklist(UU, pU) {
            const aU = tc(this._instance);
            if (!aU) return;
            if (aU === this.W) return;
            this.W = aU;
            const EU = this.urlBlocked,
              cU = Cd(aU, this.B, this.U);
            EU && cU || (cU && !EU ? UU() : !cU && EU && pU())
          }
          checkUrlTriggerConditions(UU, pU, aU, EU) {
            const cU = tc(this._instance);
            if (!cU) return;
            if (cU === this.W) return;
            this.W = cU;
            const XU = this.urlBlocked,
              dU = Cd(cU, this.B, this.U);
            dU && !XU ? UU() : !dU && XU && pU();
            const HU = this.Z(EU) === Md,
              sU = Cd(cU, this.j, this.H);
            !HU && sU && aU("url", cU)
          }
          stop() {
            this.W = ""
          }
        },
        Fd = class {
          constructor(UU) {
            this._instance = UU, this.linkedFlag = null, this.linkedFlagSeen = !1, this.J = () => {}
          }
          triggerStatus() {
            const UU = this.triggerStatusNoSideEffects();
            return this._instance.register_for_session({
              [wX]: UU
            }), UU
          }
          triggerStatusNoSideEffects() {
            let UU = Kd;
            return bc(this.linkedFlag) && (UU = Vd), this.linkedFlagSeen && (UU = Md), UU
          }
          onConfig(UU, pU) {
            var aU;
            if (this.linkedFlag = (ld(UU) ? nc(UU.sessionRecording) ? null === (aU = UU.sessionRecording) || void 0 === aU ? void 0 : aU.linkedFlag : null : null == UU ? void 0 : UU.linkedFlag) || null, !bc(this.linkedFlag) && !this.linkedFlagSeen) {
              const UU = Kc(this.linkedFlag) ? this.linkedFlag : this.linkedFlag.flag,
                aU = Kc(this.linkedFlag) ? null : this.linkedFlag.variant;
              this.J = this._instance.onFeatureFlags(((EU, cU) => {
                let XU = !1;
                if (nc(cU) && UU in cU) {
                  const pU = cU[UU];
                  XU = rc(pU) ? !0 === pU : aU ? pU === aU : !!pU
                }
                const dU = XU && !this.linkedFlagSeen;
                this.linkedFlagSeen = XU, dU && pU(UU, aU)
              }))
            }
          }
          onRemoteConfig(UU, pU) {
            this.onConfig(UU, pU)
          }
          stop() {
            this.J()
          }
        },
        Pd = class {
          constructor(UU, pU) {
            this._instance = UU, this.K = [], this.V = pU
          }
          onConfig(UU) {
            var pU;
            this.K = (ld(UU) ? nc(UU.sessionRecording) ? null === (pU = UU.sessionRecording) || void 0 === pU ? void 0 : pU.eventTriggers : [] : null == UU ? void 0 : UU.eventTriggers) || []
          }
          onRemoteConfig(UU) {
            this.onConfig(UU)
          }
          X(UU) {
            return bd(this._instance, this.K.length, this.V, kX, yX, UU)
          }
          triggerStatus(UU) {
            const pU = this.triggerStatusNoSideEffects(UU);
            return this._instance.register_for_session({
              [mX]: pU
            }), pU
          }
          triggerStatusNoSideEffects(UU) {
            return this.X(UU)
          }
          checkEventTriggerConditions(UU, pU, aU) {
            if (0 === this.K.length) return;
            const EU = this.X(aU) === Md,
              cU = this.K.includes(UU);
            !EU && cU && pU("event", UU)
          }
          stop() {}
        },
        Id = class {
          constructor(UU, pU, aU) {
            if (this._instance = UU, this.group = pU, this.Y = new Rd(UU, pU.id), this.tt = new Pd(UU, pU.id), this.et = new Fd(UU), pU.conditions.events && pU.conditions.events.length > 0 || pU.conditions.urls && pU.conditions.urls.length > 0 || pU.conditions.flag) {
              const UU = (pU.conditions.events || []).map((UU => UU.name)),
                EU = {
                  urlTriggers: pU.conditions.urls || [],
                  eventTriggers: UU,
                  linkedFlag: pU.conditions.flag || null,
                  urlBlocklist: []
                };
              this.Y.onConfig(EU), this.tt.onConfig(EU), this.et.onConfig(EU, aU);
              const cU = [this.tt, this.Y, this.et];
              this.nt = "any" === pU.conditions.matchType ? new fd(cU) : new Wd(cU)
            } else this.nt = new qd
          }
          triggerStatus(UU) {
            return this.nt.triggerStatus(UU)
          }
          triggerStatusNoSideEffects(UU) {
            return this.nt.triggerStatusNoSideEffects(UU)
          }
          getPendingTriggerConditions(UU) {
            return "trigger_pending" !== this.triggerStatusNoSideEffects(UU) ? [] : [{
              label: "URL condition not matched",
              status: this.Y.triggerStatusNoSideEffects(UU)
            }, {
              label: "event condition not matched",
              status: this.tt.triggerStatusNoSideEffects(UU)
            }, {
              label: "linked flag condition not matched",
              status: this.et.triggerStatusNoSideEffects()
            }].filter((UU => {
              let {
                status: pU
              } = UU;
              return pU === Kd
            })).map((UU => {
              let {
                label: pU
              } = UU;
              return pU
            }))
          }
          checkEventTriggerConditions(UU, pU, aU) {
            this.tt.checkEventTriggerConditions(UU, pU, aU)
          }
          checkUrlTriggerConditions(UU, pU, aU, EU) {
            this.Y.checkUrlTriggerConditions(UU, pU, aU, EU)
          }
          activateTrigger(UU, pU) {
            var aU;
            const EU = "url" === UU ? oX + this.group.id : kX + this.group.id;
            null === (aU = this._instance.persistence) || void 0 === aU || aU.register({
              [EU]: pU
            })
          }
          stop() {
            this.Y.stop(), this.tt.stop(), this.et.stop()
          }
        };

      function Zd(UU) {
        if (UU.rrwebError) return nd;
        if (!UU.receivedFlags) return vd;
        if (!UU.isRecordingEnabled) return sd;
        if (UU.urlTriggerMatching.urlBlocked) return Ad;
        const pU = !0 === UU.isSampled,
          aU = new fd([UU.eventTriggerMatching, UU.urlTriggerMatching, UU.linkedFlagMatching]).triggerStatus(UU.sessionId);
        return pU ? hd : "trigger_activated" === aU ? Dd : "trigger_pending" === aU ? vd : !1 === UU.isSampled ? sd : Dd
      }

      function xd(UU) {
        if (UU.rrwebError) return nd;
        if (!UU.receivedFlags) return vd;
        if (!UU.isRecordingEnabled) return sd;
        if (UU.urlTriggerMatching.urlBlocked) return Ad;
        const pU = new Wd([UU.eventTriggerMatching, UU.urlTriggerMatching, UU.linkedFlagMatching]).triggerStatus(UU.sessionId),
          aU = pU !== Vd,
          EU = rc(UU.isSampled);
        return aU && "trigger_pending" === pU ? vd : aU && "trigger_disabled" === pU || EU && !UU.isSampled ? sd : !0 === UU.isSampled ? hd : Dd
      }

      function zd() {
        const UU = [];
        return function(pU, aU) {
          if (nc(aU) || vc(aU)) {
            for (; UU.length > 0 && UU[UU.length - 1] !== this;) UU.pop();
            return UU.includes(aU) ? "[Circular]" : (UU.push(aU), aU)
          }
          return aU
        }
      }

      function Bd(UU) {
        try {
          const pU = JSON.stringify(UU, zd());
          return pU ? new Blob([pU]).size : 0
        } catch (UU) {
          return -1
        }
      }

      function ud(UU) {
        if (Vc(UU)) return 4;
        if (Mc(UU)) return 0;
        switch (typeof UU) {
          case "string":
            return UU.length + 2;
          case "number":
            return String(UU).length;
          case "boolean":
            return UU ? 4 : 5;
          case "object": {
            if (vc(UU)) {
              let pU = 2;
              for (let aU = 0; UU.length > aU; aU++) {
                aU > 0 && (pU += 1);
                const EU = UU[aU];
                pU += Mc(EU) || Vc(EU) ? 4 : ud(EU)
              }
              return pU
            }
            const pU = UU;
            let aU = 2,
              EU = !0;
            for (const UU in pU) {
              if (!{}.hasOwnProperty.call(pU, UU)) continue;
              const cU = pU[UU];
              Mc(cU) || (EU || (aU += 1), EU = !1, aU += UU.length + 3 + ud(cU))
            }
            return aU
          }
          default:
            return 0
        }
      }

      function Yd(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 6606028.8;
        if (UU.size >= pU && UU.data.length > 1) {
          const pU = Math.floor(UU.data.length / 2),
            aU = UU.sizes.slice(0, pU),
            EU = UU.sizes.slice(pU);
          return [Yd({
            size: aU.reduce(((UU, pU) => UU + pU), 0),
            data: UU.data.slice(0, pU),
            sizes: aU,
            sessionId: UU.sessionId,
            windowId: UU.windowId
          }), Yd({
            size: EU.reduce(((UU, pU) => UU + pU), 0),
            data: UU.data.slice(pU),
            sizes: EU,
            sessionId: UU.sessionId,
            windowId: UU.windowId
          })].flatMap((UU => UU))
        }
        return [UU]
      }
      var Nd = Uint8Array,
        Ld = Uint16Array,
        Gd = Uint32Array,
        Sd = new Nd([0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0, 0, 0, 0]),
        jd = new Nd([0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13, 0, 0]),
        ed = new Nd([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]),
        Qd = function(UU, pU) {
          for (var aU = new Ld(31), EU = 0; 31 > EU; ++EU) aU[EU] = pU += 1 << UU[EU - 1];
          var cU = new Gd(aU[30]);
          for (EU = 1; 30 > EU; ++EU)
            for (var XU = aU[EU]; aU[EU + 1] > XU; ++XU) cU[XU] = XU - aU[EU] << 5 | EU;
          return [aU, cU]
        },
        td = Qd(Sd, 2),
        Jd = td[1];
      td[0][28] = 258, Jd[258] = 28;
      for (var yd = Qd(jd, 0)[1], kd = new Ld(32768), od = 0; 32768 > od; ++od) {
        var gd = (43690 & od) >>> 1 | (21845 & od) << 1;
        kd[od] = ((65280 & (gd = (61680 & (gd = (52428 & gd) >>> 2 | (13107 & gd) << 2)) >>> 4 | (3855 & gd) << 4)) >>> 8 | (255 & gd) << 8) >>> 1
      }
      var md = function(UU, pU, aU) {
          for (var EU = UU.length, cU = 0, XU = new Ld(pU); EU > cU; ++cU) ++XU[UU[cU] - 1];
          var dU, HU = new Ld(pU);
          for (cU = 0; pU > cU; ++cU) HU[cU] = HU[cU - 1] + XU[cU - 1] << 1;
          if (aU) {
            dU = new Ld(1 << pU);
            var sU = 15 - pU;
            for (cU = 0; EU > cU; ++cU)
              if (UU[cU])
                for (var hU = cU << 4 | UU[cU], DU = pU - UU[cU], vU = HU[UU[cU] - 1]++ << DU, AU = vU | (1 << DU) - 1; AU >= vU; ++vU) dU[kd[vU] >>> sU] = hU
          } else
            for (dU = new Ld(EU), cU = 0; EU > cU; ++cU) dU[cU] = kd[HU[UU[cU] - 1]++] >>> 15 - UU[cU];
          return dU
        },
        wd = new Nd(288);
      for (od = 0; 144 > od; ++od) wd[od] = 8;
      for (od = 144; 256 > od; ++od) wd[od] = 9;
      for (od = 256; 280 > od; ++od) wd[od] = 7;
      for (od = 280; 288 > od; ++od) wd[od] = 8;
      var Od = new Nd(32);
      for (od = 0; 32 > od; ++od) Od[od] = 5;
      var UH = md(wd, 9, 0),
        pH = md(Od, 5, 0),
        aH = function(UU) {
          return (UU / 8 | 0) + (7 & UU && 1)
        },
        EH = function(UU, pU, aU) {
          (null == pU || 0 > pU) && (pU = 0), (null == aU || aU > UU.length) && (aU = UU.length);
          var EU = new(UU instanceof Ld ? Ld : UU instanceof Gd ? Gd : Nd)(aU - pU);
          return EU.set(UU.subarray(pU, aU)), EU
        },
        cH = function(UU, pU, aU) {
          var EU = pU / 8 | 0;
          UU[EU] |= aU <<= 7 & pU, UU[EU + 1] |= aU >>> 8
        },
        XH = function(UU, pU, aU) {
          var EU = pU / 8 | 0;
          UU[EU] |= aU <<= 7 & pU, UU[EU + 1] |= aU >>> 8, UU[EU + 2] |= aU >>> 16
        },
        dH = function(UU, pU) {
          for (var aU = [], EU = 0; UU.length > EU; ++EU) UU[EU] && aU.push({
            s: EU,
            f: UU[EU]
          });
          var cU = aU.length,
            XU = aU.slice();
          if (!cU) return [new Nd(0), 0];
          if (1 == cU) {
            var dU = new Nd(aU[0].s + 1);
            return dU[aU[0].s] = 1, [dU, 1]
          }
          aU.sort((function(UU, pU) {
            return UU.f - pU.f
          })), aU.push({
            s: -1,
            f: 25001
          });
          var HU = aU[0],
            sU = aU[1],
            hU = 0,
            DU = 1,
            vU = 2;
          for (aU[0] = {
              s: -1,
              f: HU.f + sU.f,
              l: HU,
              r: sU
            }; DU != cU - 1;) HU = aU[aU[vU].f > aU[hU].f ? hU++ : vU++], sU = aU[hU != DU && aU[vU].f > aU[hU].f ? hU++ : vU++], aU[DU++] = {
            s: -1,
            f: HU.f + sU.f,
            l: HU,
            r: sU
          };
          var AU = XU[0].s;
          for (EU = 1; cU > EU; ++EU) XU[EU].s > AU && (AU = XU[EU].s);
          var nU = new Ld(AU + 1),
            MU = HH(aU[DU - 1], nU, 0);
          if (MU > pU) {
            EU = 0;
            var KU = 0,
              VU = MU - pU,
              bU = 1 << VU;
            for (XU.sort((function(UU, pU) {
                return nU[pU.s] - nU[UU.s] || UU.f - pU.f
              })); cU > EU; ++EU) {
              var CU = XU[EU].s;
              if (pU >= nU[CU]) break;
              KU += bU - (1 << MU - nU[CU]), nU[CU] = pU
            }
            for (KU >>>= VU; KU > 0;) {
              var rU = XU[EU].s;
              pU > nU[rU] ? KU -= 1 << pU - nU[rU]++ - 1 : ++EU
            }
            for (; EU >= 0 && KU; --EU) {
              var TU = XU[EU].s;
              nU[TU] == pU && (--nU[TU], ++KU)
            }
            MU = pU
          }
          return [new Nd(nU), MU]
        },
        HH = function(UU, pU, aU) {
          return -1 == UU.s ? Math.max(HH(UU.l, pU, aU + 1), HH(UU.r, pU, aU + 1)) : pU[UU.s] = aU
        },
        sH = function(UU) {
          for (var pU = UU.length; pU && !UU[--pU];);
          for (var aU = new Ld(++pU), EU = 0, cU = UU[0], XU = 1, dU = function(UU) {
              aU[EU++] = UU
            }, HU = 1; pU >= HU; ++HU)
            if (UU[HU] == cU && HU != pU) ++XU;
            else {
              if (!cU && XU > 2) {
                for (; XU > 138; XU -= 138) dU(32754);
                XU > 2 && (dU(XU > 10 ? XU - 11 << 5 | 28690 : XU - 3 << 5 | 12305), XU = 0)
              } else if (XU > 3) {
                for (dU(cU), --XU; XU > 6; XU -= 6) dU(8304);
                XU > 2 && (dU(XU - 3 << 5 | 8208), XU = 0)
              }
              for (; XU--;) dU(cU);
              XU = 1, cU = UU[HU]
            } return [aU.subarray(0, EU), pU]
        },
        hH = function(UU, pU) {
          for (var aU = 0, EU = 0; pU.length > EU; ++EU) aU += UU[EU] * pU[EU];
          return aU
        },
        DH = function(UU, pU, aU) {
          var EU = aU.length,
            cU = aH(pU + 2);
          UU[cU] = 255 & EU, UU[cU + 1] = EU >>> 8, UU[cU + 2] = 255 ^ UU[cU], UU[cU + 3] = 255 ^ UU[cU + 1];
          for (var XU = 0; EU > XU; ++XU) UU[cU + XU + 4] = aU[XU];
          return 8 * (cU + 4 + EU)
        },
        vH = function(UU, pU, aU, EU, cU, XU, dU, HU, sU, hU, DU) {
          cH(pU, DU++, aU), ++cU[256];
          for (var vU = dH(cU, 15), AU = vU[0], nU = vU[1], MU = dH(XU, 15), KU = MU[0], VU = MU[1], bU = sH(AU), CU = bU[0], rU = bU[1], TU = sH(KU), fU = TU[0], WU = TU[1], qU = new Ld(19), lU = 0; CU.length > lU; ++lU) qU[31 & CU[lU]]++;
          for (lU = 0; fU.length > lU; ++lU) qU[31 & fU[lU]]++;
          for (var RU = dH(qU, 7), FU = RU[0], PU = RU[1], IU = 19; IU > 4 && !FU[ed[IU - 1]]; --IU);
          var ZU, xU, zU, BU, uU = hU + 5 << 3,
            YU = hH(cU, wd) + hH(XU, Od) + dU,
            NU = hH(cU, AU) + hH(XU, KU) + dU + 14 + 3 * IU + hH(qU, FU) + (2 * qU[16] + 3 * qU[17] + 7 * qU[18]);
          if (YU >= uU && NU >= uU) return DH(pU, DU, UU.subarray(sU, sU + hU));
          if (cH(pU, DU, 1 + (YU > NU)), DU += 2, YU > NU) {
            ZU = md(AU, nU, 0), xU = AU, zU = md(KU, VU, 0), BU = KU;
            var LU = md(FU, PU, 0);
            for (cH(pU, DU, rU - 257), cH(pU, DU + 5, WU - 1), cH(pU, DU + 10, IU - 4), DU += 14, lU = 0; IU > lU; ++lU) cH(pU, DU + 3 * lU, FU[ed[lU]]);
            DU += 3 * IU;
            for (var GU = [CU, fU], SU = 0; 2 > SU; ++SU) {
              var iU = GU[SU];
              for (lU = 0; iU.length > lU; ++lU) cH(pU, DU, LU[jU = 31 & iU[lU]]), DU += FU[jU], jU > 15 && (cH(pU, DU, iU[lU] >>> 5 & 127), DU += iU[lU] >>> 12)
            }
          } else ZU = UH, xU = wd, zU = pH, BU = Od;
          for (lU = 0; HU > lU; ++lU)
            if (EU[lU] > 255) {
              var jU;
              XH(pU, DU, ZU[257 + (jU = EU[lU] >>> 18 & 31)]), DU += xU[jU + 257], jU > 7 && (cH(pU, DU, EU[lU] >>> 23 & 31), DU += Sd[jU]);
              var eU = 31 & EU[lU];
              XH(pU, DU, zU[eU]), DU += BU[eU], eU > 3 && (XH(pU, DU, EU[lU] >>> 5 & 8191), DU += jd[eU])
            } else XH(pU, DU, ZU[EU[lU]]), DU += xU[EU[lU]];
          return XH(pU, DU, ZU[256]), DU + xU[256]
        },
        AH = new Gd([65540, 131080, 131088, 131104, 262176, 1048704, 1048832, 2114560, 2117632]),
        nH = (new Nd(0), function() {
          for (var UU = new Gd(256), pU = 0; 256 > pU; ++pU) {
            for (var aU = pU, EU = 9; --EU;) aU = (1 & aU && 3988292384) ^ aU >>> 1;
            UU[pU] = aU
          }
          return UU
        }()),
        MH = function(UU, pU, aU) {
          for (; aU; ++pU) UU[pU] = aU, aU >>>= 8
        };

      function KH(UU, pU) {
        void 0 === pU && (pU = {});
        var aU = function() {
            var UU = 4294967295;
            return {
              p(pU) {
                for (var aU = UU, EU = 0; pU.length > EU; ++EU) aU = nH[255 & aU ^ pU[EU]] ^ aU >>> 8;
                UU = aU
              },
              d: () => 4294967295 ^ UU
            }
          }(),
          EU = UU.length;
        aU.p(UU);
        var cU, XU, dU, HU, sU = (HU = 10 + ((cU = pU).filename && cU.filename.length + 1 || 0), function(UU, pU, aU, EU, cU, XU) {
            var dU = UU.length,
              HU = new Nd(EU + dU + 5 * (1 + Math.floor(dU / 7e3)) + 8),
              sU = HU.subarray(EU, HU.length - 8),
              hU = 0;
            if (!pU || 8 > dU)
              for (var DU = 0; dU >= DU; DU += 65535) {
                var vU = DU + 65535;
                dU > vU ? hU = DH(sU, hU, UU.subarray(DU, vU)) : (sU[DU] = XU, hU = DH(sU, hU, UU.subarray(DU, dU)))
              } else {
                for (var AU = AH[pU - 1], nU = AU >>> 13, MU = 8191 & AU, KU = (1 << aU) - 1, VU = new Ld(32768), bU = new Ld(KU + 1), CU = Math.ceil(aU / 3), rU = 2 * CU, TU = function(pU) {
                    return (UU[pU] ^ UU[pU + 1] << CU ^ UU[pU + 2] << rU) & KU
                  }, fU = new Gd(25e3), WU = new Ld(288), qU = new Ld(32), lU = 0, RU = 0, FU = (DU = 0, 0), PU = 0, IU = 0; dU > DU; ++DU) {
                  var ZU = TU(DU),
                    xU = 32767 & DU,
                    zU = bU[ZU];
                  if (VU[xU] = zU, bU[ZU] = xU, DU >= PU) {
                    var BU = dU - DU;
                    if ((lU > 7e3 || FU > 24576) && BU > 423) {
                      hU = vH(UU, sU, 0, fU, WU, qU, RU, FU, IU, DU - IU, hU), FU = lU = RU = 0, IU = DU;
                      for (var uU = 0; 286 > uU; ++uU) WU[uU] = 0;
                      for (uU = 0; 30 > uU; ++uU) qU[uU] = 0
                    }
                    var YU = 2,
                      NU = 0,
                      LU = MU,
                      GU = xU - zU & 32767;
                    if (BU > 2 && ZU == TU(DU - GU))
                      for (var SU = Math.min(nU, BU) - 1, iU = Math.min(32767, DU), jU = Math.min(258, BU); iU >= GU && --LU && xU != zU;) {
                        if (UU[DU + YU] == UU[DU + YU - GU]) {
                          for (var eU = 0; jU > eU && UU[DU + eU] == UU[DU + eU - GU]; ++eU);
                          if (eU > YU) {
                            if (YU = eU, NU = GU, eU > SU) break;
                            var QU = Math.min(GU, eU - 2),
                              tU = 0;
                            for (uU = 0; QU > uU; ++uU) {
                              var JU = DU - GU + uU + 32768 & 32767,
                                yU = JU - VU[JU] + 32768 & 32767;
                              yU > tU && (tU = yU, zU = JU)
                            }
                          }
                        }
                        GU += (xU = zU) - (zU = VU[xU]) + 32768 & 32767
                      }
                    if (NU) {
                      fU[FU++] = 268435456 | Jd[YU] << 18 | yd[NU];
                      var kU = 31 & Jd[YU],
                        oU = 31 & yd[NU];
                      RU += Sd[kU] + jd[oU], ++WU[257 + kU], ++qU[oU], PU = DU + YU, ++lU
                    } else fU[FU++] = UU[DU], ++WU[UU[DU]]
                  }
                }
                hU = vH(UU, sU, XU, fU, WU, qU, RU, FU, IU, DU - IU, hU)
              }
            return EH(HU, 0, EU + aH(hU) + 8)
          }(XU = UU, null == (dU = pU).level ? 6 : dU.level, null == dU.mem ? Math.ceil(1.5 * Math.max(8, Math.min(13, Math.log(XU.length)))) : 12 + dU.mem, HU, 0, !0)),
          hU = sU.length;
        return function(UU, pU) {
          var aU = pU.filename;
          if (UU[0] = 31, UU[1] = 139, UU[2] = 8, UU[8] = 2 > pU.level ? 4 : 9 == pU.level ? 2 : 0, UU[9] = 3, 0 != pU.mtime && MH(UU, 4, Math.floor(new Date(pU.mtime || Date.now()) / 1e3)), aU) {
            UU[3] = 8;
            for (var EU = 0; aU.length >= EU; ++EU) UU[EU + 10] = aU.charCodeAt(EU)
          }
        }(sU, pU), MH(sU, hU - 8, aU.d()), MH(sU, hU - 4, EU), sU
      }

      function VH(UU, pU) {
        var aU = "";
        if (!pU && "undefined" != typeof TextDecoder) return (new TextDecoder).decode(UU);
        for (var EU = 0; UU.length > EU;) {
          var cU = UU[EU++];
          128 > cU || pU ? aU += String.fromCharCode(cU) : 224 > cU ? aU += String.fromCharCode((31 & cU) << 6 | 63 & UU[EU++]) : 240 > cU ? aU += String.fromCharCode((15 & cU) << 12 | (63 & UU[EU++]) << 6 | 63 & UU[EU++]) : (cU = ((15 & cU) << 18 | (63 & UU[EU++]) << 12 | (63 & UU[EU++]) << 6 | 63 & UU[EU++]) - 65536, aU += String.fromCharCode(55296 | cU >> 10, 56320 | 1023 & cU))
        }
        return aU
      }
      var bH = class {
        constructor(UU) {
          let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          var aU, EU, cU, XU;
          this._rrweb = UU, this.it = pU, this.rt = {}, this.ot = Date.now(), this.st = -1 / 0, this.ut = () => {
            const UU = Date.now(),
              pU = UU - this.ot;
            pU > 0 ? (this.ct = Math.min(this.dt, this.ct + pU / 1e3 * this.ht), this.ot = UU) : this.ot = UU
          }, this.ft = UU => {
            if (!this.rt[UU]) {
              var pU, aU;
              this.rt[UU] = !0;
              const EU = this.vt(UU);
              null === (pU = (aU = this.it).onBlockedNode) || void 0 === pU || pU.call(aU, UU, EU)
            }
          }, this.yt = UU => {
            const pU = this.vt(UU);
            if ("svg" !== (null == pU ? void 0 : pU.nodeName) && pU instanceof Element) {
              const UU = pU.closest("svg");
              if (UU) return [this._rrweb.mirror.getId(UU), UU]
            }
            return [UU, pU]
          }, this.vt = UU => this._rrweb.mirror.getNode(UU), this.bt = UU => {
            var pU, aU, EU, cU, XU, dU, HU, sU;
            return (null !== (pU = null === (aU = UU.removes) || void 0 === aU ? void 0 : aU.length) && void 0 !== pU ? pU : 0) + (null !== (EU = null === (cU = UU.attributes) || void 0 === cU ? void 0 : cU.length) && void 0 !== EU ? EU : 0) + (null !== (XU = null === (dU = UU.texts) || void 0 === dU ? void 0 : dU.length) && void 0 !== XU ? XU : 0) + (null !== (HU = null === (sU = UU.adds) || void 0 === sU ? void 0 : sU.length) && void 0 !== HU ? HU : 0)
          }, this.throttleMutations = UU => {
            if (3 !== UU.type || 0 !== UU.data.source) return UU;
            const pU = UU.data,
              aU = this.bt(pU);
            if (pU.attributes) {
              const UU = pU.attributes.length;
              pU.attributes = pU.attributes.filter((UU => {
                const [pU] = this.yt(UU.id);
                return !this.wt.consumeRateLimit(pU) && UU
              }));
              const aU = UU - pU.attributes.length;
              var EU, cU;
              aU > 0 && (null === (EU = (cU = this.it).onDroppedAttributeMutations) || void 0 === EU || EU.call(cU, aU))
            }
            const XU = this.bt(pU);
            if (0 === XU && aU !== XU) return;
            if (this.kt) return UU;
            this.ut();
            const dU = ud(UU);
            var HU, sU;
            return dU > this.ct ? (null === (HU = (sU = this.it).onDroppedOversizedMutation) || void 0 === HU || HU.call(sU, dU), void this._t()) : (this.ct -= dU, UU)
          }, this._t = () => {
            if (this.St) return;
            const UU = Math.max(0, this.xt - (Date.now() - this.st));
            this.St = setTimeout((() => {
              var UU, pU;
              this.St = void 0, this.st = Date.now(), null === (UU = (pU = this.it).requestFullSnapshot) || void 0 === UU || UU.call(pU)
            }), UU)
          }, this.wt = new Wc({
            bucketSize: null !== (aU = this.it.bucketSize) && void 0 !== aU ? aU : 100,
            refillRate: null !== (EU = this.it.refillRate) && void 0 !== EU ? EU : 10,
            refillInterval: 1e3,
            I: this.ft,
            A: uc
          }), this.dt = null !== (cU = this.it.bytesBucketSize) && void 0 !== cU ? cU : 0, this.ht = null !== (XU = this.it.bytesRefillRate) && void 0 !== XU ? XU : 25600, this.kt = !Number.isFinite(this.dt) || 0 >= this.dt, this.ct = this.dt;
          const dU = this.it.resyncIntervalMs;
          this.xt = Cc(dU) && Number.isFinite(dU) && dU > 0 ? dU : 3e5
        }
        reset() {
          this.rt = {}, this.St && (clearTimeout(this.St), this.St = void 0), this.st = Date.now()
        }
        stop() {
          this.wt.stop(), this.reset(), this.ct = this.dt, this.ot = Date.now(), this.st = -1 / 0
        }
      };
      Math.trunc || (Math.trunc = function(UU) {
        return 0 > UU ? Math.ceil(UU) : Math.floor(UU)
      }), Number.isInteger || (Number.isInteger = function(UU) {
        return Cc(UU) && isFinite(UU) && Math.floor(UU) === UU
      }), ac && !Mc(ac.crypto) && crypto;
      let CH = null;
      const rH = {
        At() {
          if (!Vc(CH)) return CH;
          if (CH = !0, Mc(ac)) CH = !1;
          else try {
            const UU = "__support__";
            rH.$t(UU, "xyz"), '"xyz"' !== rH.Ot(UU) && (CH = !1), rH.Pt(UU)
          } catch (UU) {
            CH = !1
          }
          return CH
        },
        Lt(UU) {
          uc.error("sessionStorage error: ", UU)
        },
        Ot(UU) {
          try {
            return null == ac ? void 0 : ac.sessionStorage.getItem(UU)
          } catch (UU) {
            rH.Lt(UU)
          }
          return null
        },
        Dt(UU) {
          try {
            return JSON.parse(rH.Ot(UU)) || null
          } catch (UU) {}
          return null
        },
        $t(UU, pU) {
          try {
            return null == ac || ac.sessionStorage.setItem(UU, JSON.stringify(pU)), !0
          } catch (UU) {
            rH.Lt(UU)
          }
          return !1
        },
        Pt(UU) {
          try {
            null == ac || ac.sessionStorage.removeItem(UU)
          } catch (UU) {
            rH.Lt(UU)
          }
        }
      };
      zc.DEBUG = !1, zc.LIB_VERSION = "1.438.7", zc.LIB_NAME = "web";
      var TH = zc,
        fH = class {
          constructor(UU) {
            if (!UU.persistence) throw new Error("it is not valid to not have persistence and be this far into setting up the application");
            this.Ft = UU.get_property.bind(UU), this.Nt = UU.persistence.set_property.bind(UU.persistence)
          }
          trackSize(UU, pU) {
            this.Nt(gX, {
              sessionId: UU,
              size: this.currentTrackedSize(UU) + pU
            })
          }
          currentTrackedSize(UU) {
            const pU = this.Ft(gX);
            return nc(aU = pU) && Kc(aU.sessionId) && Cc(aU.size) && pU.sessionId === UU ? pU.size : 0;
            var aU
          }
        };

      function WH(UU, pU) {
        return function(UU) {
          let pU = 0;
          for (let aU = 0; UU.length > aU; aU++) pU = (pU << 5) - pU + UU.charCodeAt(aU), pU |= 0;
          return Math.abs(pU)
        }(UU) % 100 < fc(100 * pU, 0, 100, uc)
      }
      const qH = (UU, pU) => {
          if (!(UU => {
              try {
                new RegExp(UU)
              } catch (UU) {
                return !1
              }
              return !0
            })(pU)) return !1;
          try {
            return new RegExp(pU).test(UU)
          } catch (UU) {
            return !1
          }
        },
        lH = UU => UU.toLowerCase(),
        RH = {
          exact: (UU, pU) => pU.some((pU => UU.some((UU => pU === UU)))),
          is_not: (UU, pU) => pU.every((pU => UU.every((UU => pU !== UU)))),
          regex: (UU, pU) => pU.some((pU => UU.some((UU => qH(pU, UU))))),
          not_regex: (UU, pU) => pU.every((pU => UU.every((UU => !qH(pU, UU))))),
          icontains: (UU, pU) => pU.map(lH).some((pU => UU.map(lH).some((UU => pU.includes(UU))))),
          not_icontains: (UU, pU) => pU.map(lH).every((pU => UU.map(lH).every((UU => !pU.includes(UU))))),
          gt: (UU, pU) => pU.some((pU => {
            const aU = parseFloat(pU);
            return !isNaN(aU) && UU.some((UU => aU > parseFloat(UU)))
          })),
          lt: (UU, pU) => pU.some((pU => {
            const aU = parseFloat(pU);
            return !isNaN(aU) && UU.some((UU => aU < parseFloat(UU)))
          }))
        },
        FH = new Set(["is_not", "not_icontains", "not_regex"]);

      function PH(UU, pU, aU) {
        return !UU || 0 === UU.length || UU.every((UU => {
          const EU = "person" === UU.type ? aU : pU,
            cU = null == EU ? void 0 : EU[UU.key],
            XU = UU.operator || "exact";
          if (Mc(cU) || Vc(cU)) return FH.has(XU);
          const dU = RH[XU];
          return !!dU && !Mc(UU.value) && !Vc(UU.value) && dU(vc(UU.value) ? UU.value.map(String) : [String(UU.value)], vc(cU) ? cU.map(String) : [String(cU)])
        }))
      }
      const IH = Yc("[SessionRecording]");

      function ZH(UU, pU) {
        return pU ? UU : "!" + UU
      }

      function xH(UU, pU) {
        return UU === pU || UU !== "!" + pU && null
      }
      var zH = class {
          constructor(UU, pU, aU, EU, cU, XU, dU) {
            this._instance = UU, this.Y = pU, this.tt = aU, this.et = EU, this.qt = cU, this.jt = XU, this.Bt = dU, this.zt = null, this.Ht = xd
          }
          onRemoteConfig(UU) {
            this.zt = Cc(UU.sampleRate) ? UU.sampleRate : null, "any" === UU.triggerMatchType ? (this.Ut = new fd([this.tt, this.Y]), this.Ht = Zd) : (this.Ut = new Wd([this.tt, this.Y]), this.Ht = xd), this._instance.register_for_session({
              [pd]: UU.triggerMatchType
            }), this.Y.onConfig(UU), this.tt.onConfig(UU), this.et.onConfig(UU, ((UU, pU) => {
              this.qt("linked_flag_matched", {
                flag: UU,
                variant: pU
              }), this.Bt()
            }))
          }
          getStatus(UU) {
            return this.Ht({
              receivedFlags: !0,
              isRecordingEnabled: !0,
              isSampled: UU.isSampled,
              rrwebError: UU.rrwebError,
              urlTriggerMatching: UU.urlTriggerMatching,
              eventTriggerMatching: UU.eventTriggerMatching,
              linkedFlagMatching: UU.linkedFlagMatching,
              sessionId: UU.sessionId
            })
          }
          getMinimumDuration(UU) {
            const pU = this._instance.get_property("$session_recording_remote_config"),
              aU = null == pU ? void 0 : pU.minimumDurationMilliseconds;
            return Cc(aU) ? aU : null
          }
          checkUrlTriggers(UU, pU, aU, EU) {
            this.Y.checkUrlTriggerConditions(pU, aU, EU, UU)
          }
          setupEventTriggerListeners(UU, pU, aU) {
            if (0 !== this.tt.K.length && bc(this.Wt)) return this.Wt = UU((UU => {
              try {
                this.tt.checkEventTriggerConditions(UU.event, aU, pU)
              } catch (UU) {
                IH.error("Could not activate event trigger", UU)
              }
            })), this.Wt
          }
          makeSamplingDecisions(UU) {
            var pU;
            const aU = this.zt;
            var EU, cU;
            if (!Cc(aU)) return null === (EU = this._instance.persistence) || void 0 === EU || EU.unregister("$session_is_sampled"), void(null === (cU = this._instance.persistence) || void 0 === cU || cU.unregister("$replay_sample_rate"));
            const XU = this._instance.get_property(tX),
              dU = this._instance.get_property("$replay_sample_rate"),
              HU = xH(XU, UU),
              sU = Cc(dU) && dU !== aU,
              hU = Mc(dU) && XU === UU,
              DU = sU || hU || !rc(HU),
              vU = DU ? WH(UU, aU) : HU;
            DU && (vU ? this.qt("sampled") : IH.warn(`Sample rate (${aU}) has determined that this sessionId (${UU}) will not be sent to the server.`)), null === (pU = this._instance.persistence) || void 0 === pU || pU.register({
              $session_is_sampled: ZH(UU, vU),
              $replay_sample_rate: Vc(dU) && XU === UU ? null : aU
            })
          }
          ensureSamplingDecision(UU) {
            if (!Cc(this.zt)) return;
            const pU = this._instance.get_property(tX);
            rc(xH(pU, UU)) || this.makeSamplingDecisions(UU)
          }
          onFlushComplete() {}
          clearConditionalRecordingPersistence() {
            var UU, pU, aU, EU, cU;
            null === (UU = this._instance.persistence) || void 0 === UU || UU.unregister("$session_recording_event_trigger_activated_session"), null === (pU = this._instance.persistence) || void 0 === pU || pU.unregister("$session_recording_url_trigger_activated_session"), null === (aU = this._instance.persistence) || void 0 === aU || aU.unregister("$session_is_sampled"), null === (EU = this._instance.persistence) || void 0 === EU || EU.unregister("$replay_sample_rate"), null === (cU = this._instance.persistence) || void 0 === cU || cU.unregister("$session_past_minimum_duration")
          }
          updateActiveTriggers(UU) {}
          hasPendingTriggers(UU) {
            var pU;
            return (null === (pU = this.Ut) || void 0 === pU ? void 0 : pU.triggerStatus(UU)) === Kd
          }
          getPendingTriggerConditions(UU) {
            return [{
              label: "URL condition not matched",
              status: this.Y.triggerStatusNoSideEffects(UU)
            }, {
              label: "event condition not matched",
              status: this.tt.triggerStatusNoSideEffects(UU)
            }, {
              label: "linked flag condition not matched",
              status: this.et.triggerStatusNoSideEffects()
            }].filter((UU => {
              let {
                status: pU
              } = UU;
              return pU === Kd
            })).map((UU => {
              let {
                label: pU
              } = UU;
              return pU
            }))
          }
          stop() {
            var UU;
            null === (UU = this.Wt) || void 0 === UU || UU.call(this), this.Wt = void 0, this.tt.stop(), this.Y.stop(), this.et.stop()
          }
        },
        BH = class {
          constructor(UU, pU, aU, EU, cU) {
            this._instance = UU, this.Y = pU, this.qt = aU, this.Vt = EU, this.Bt = cU, this.Gt = [], this.Qt = new Map, this.Zt = !1
          }
          onRemoteConfig(UU) {
            UU.triggerGroups && 0 !== UU.triggerGroups.length ? (this.Jt(UU.triggerGroups), this._instance.register_for_session({
              [pd]: "v2_trigger_groups",
              [Ed]: UU.triggerGroups.length
            }), this.Y.onConfig(UU)) : IH.warn("[V2Strategy] No trigger groups configured")
          }
          getStatus(UU) {
            return function(UU) {
              if (UU.rrwebError) return nd;
              if (!UU.receivedFlags) return vd;
              if (!UU.isRecordingEnabled) return sd;
              if (UU.urlTriggerMatching.urlBlocked) return Ad;
              const pU = UU.triggerGroupMatchers,
                aU = UU.triggerGroupSamplingResults;
              if (0 === pU.length) return sd;
              let EU = !1,
                cU = !1;
              for (const XU of pU) {
                const pU = XU.triggerStatus(UU.sessionId);
                if ("trigger_activated" === pU) {
                  const UU = XU.group.id,
                    pU = aU.get(UU);
                  Mc(pU) ? uc.warn("[V2 Triggers] Group activated but no sampling decision found", {
                    groupId: UU
                  }) : !0 === pU && (cU = !0)
                } else "trigger_pending" === pU && (EU = !0)
              }
              return cU ? hd : EU ? vd : sd
            }({
              receivedFlags: !0,
              isRecordingEnabled: !0,
              isSampled: UU.isSampled,
              rrwebError: UU.rrwebError,
              urlTriggerMatching: UU.urlTriggerMatching,
              eventTriggerMatching: UU.eventTriggerMatching,
              linkedFlagMatching: UU.linkedFlagMatching,
              sessionId: UU.sessionId,
              triggerGroupMatchers: this.Gt,
              triggerGroupSamplingResults: this.Qt,
              minimumDuration: this.getMinimumDuration(UU.sessionId)
            })
          }
          getMinimumDuration(UU) {
            let pU = null;
            for (const aU of this.Gt)
              if ("trigger_activated" === aU.triggerStatus(UU)) {
                const UU = aU.group.minDurationMs;
                Cc(UU) && (Vc(pU) || pU > UU) && (pU = UU)
              } return pU
          }
          checkUrlTriggers(UU, pU, aU, EU) {
            this.Y.checkUrlBlocklist(pU, aU);
            for (const cU of this.Gt) cU.checkUrlTriggerConditions(pU, aU, (pU => {
              this.Kt(cU, void 0) && (cU.activateTrigger(pU, UU), this.updateActiveTriggers(UU), this.Bt(pU))
            }), UU)
          }
          setupEventTriggerListeners(UU, pU, aU) {
            return this.Wt = UU((UU => {
              var aU;
              if (this.Zt) return IH.info("[SessionRecorder] Stopping trigger checks - initial buffer flushed"), null === (aU = this.Wt) || void 0 === aU || aU.call(this), void(this.Wt = void 0);
              try {
                for (const aU of this.Gt) aU.checkEventTriggerConditions(UU.event, (EU => {
                  if (!this.Kt(aU, UU.properties)) return;
                  const cU = (aU.group.conditions.events || []).filter((pU => pU.name === UU.event)),
                    XU = this._instance.get_property(Jc);
                  cU.some((pU => !pU.properties || 0 === pU.properties.length || PH(pU.properties, UU.properties, XU))) && (aU.activateTrigger(EU, pU), this.updateActiveTriggers(pU), this.Bt(EU))
                }), pU)
              } catch (UU) {
                IH.error("Could not activate event trigger for trigger groups", UU)
              }
            })), this.Wt
          }
          makeSamplingDecisions(UU) {
            for (const aU of this.Gt) {
              var pU;
              const EU = aU.group,
                cU = EU.id,
                XU = EU.sampleRate,
                dU = "$posthog_sr_group_sampling_" + cU,
                HU = this._instance.get_property(dU);
              let sU = null,
                hU = !1,
                DU = !1,
                vU = !1;
              if (nc(HU)) {
                const pU = HU.sessionId,
                  aU = HU.sampleRate,
                  EU = HU.sampled;
                hU = "string" == typeof pU && pU !== UU, DU = Cc(aU) && aU !== XU, sU = pU === UU && Cc(aU) && aU === XU && rc(EU) ? EU : null
              } else sU = HU === UU || null, hU = "string" == typeof HU && HU !== UU, vU = HU === UU;
              const AU = hU || DU || vU || !rc(sU),
                nU = AU ? WH(UU + cU, XU) : sU;
              AU && this.Vt("triggerGroupSamplingDecisionMade", {
                group_id: cU,
                group_name: EU.name,
                sampleRate: XU,
                isSampled: nU
              }), this.Qt.set(cU, nU), null === (pU = this._instance.persistence) || void 0 === pU || pU.register({
                [dU]: {
                  sessionId: UU,
                  sampleRate: XU,
                  sampled: nU
                }
              })
            }
            this.updateActiveTriggers(UU)
          }
          ensureSamplingDecision(UU) {}
          onFlushComplete() {
            this.Zt = !0
          }
          clearConditionalRecordingPersistence() {
            var UU, pU, aU;
            null === (UU = this._instance.persistence) || void 0 === UU || UU.unregister("$session_is_sampled"), null === (pU = this._instance.persistence) || void 0 === pU || pU.unregister("$replay_sample_rate"), null === (aU = this._instance.persistence) || void 0 === aU || aU.unregister("$session_past_minimum_duration");
            for (const dU of this.Gt) {
              var EU, cU, XU;
              const UU = dU.group.id;
              null === (EU = this._instance.persistence) || void 0 === EU || EU.unregister("$posthog_sr_group_event_trigger_" + UU), null === (cU = this._instance.persistence) || void 0 === cU || cU.unregister("$posthog_sr_group_url_trigger_" + UU), null === (XU = this._instance.persistence) || void 0 === XU || XU.unregister("$posthog_sr_group_sampling_" + UU)
            }
          }
          updateActiveTriggers(UU) {
            const pU = [];
            for (const aU of this.Gt) {
              const EU = aU.group,
                cU = EU.id,
                XU = "trigger_activated" === aU.triggerStatus(UU),
                dU = !0 === this.Qt.get(cU);
              XU && pU.push({
                id: cU,
                name: EU.name,
                matched: !0,
                sampled: dU
              })
            }
            this._instance.register_for_session({
              [OX]: pU
            })
          }
          hasPendingTriggers(UU) {
            for (const pU of this.Gt)
              if ("trigger_pending" === pU.triggerStatus(UU)) return !0;
            return !1
          }
          getPendingTriggerConditions(UU) {
            return this.Gt.flatMap((pU => "trigger_pending" !== pU.triggerStatusNoSideEffects(UU) ? [] : pU.getPendingTriggerConditions(UU).map((UU => `trigger group "${pU.group.name}": ${UU}`))))
          }
          stop() {
            var UU;
            null === (UU = this.Wt) || void 0 === UU || UU.call(this), this.Wt = void 0, this.Gt.forEach((UU => UU.stop())), this.Gt = [], this.Qt.clear(), this.Y.stop()
          }
          Kt(UU, pU) {
            const aU = UU.group.conditions.properties;
            return !aU || 0 === aU.length || PH(aU, pU, this._instance.get_property(Jc))
          }
          Jt(UU) {
            this.Gt.forEach((UU => UU.stop())), this.Gt = [], this.Qt.clear();
            for (const pU of UU) {
              const UU = new Id(this._instance, pU, ((UU, aU) => {
                this.qt("linked_flag_matched", {
                  flag: UU,
                  variant: aU,
                  group_id: pU.id,
                  group_name: pU.name
                }), this.Bt()
              }));
              this.Gt.push(UU)
            }
          }
        };
      const uH = ["gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "irclid", "_kx"],
        YH = 1e5,
        NH = /^[A-Za-z0-9]*[A-Za-z][A-Za-z0-9]*$/,
        LH = [],
        GH = () => !1,
        SH = "@type @id actionStatus availability bestRating contentRating encodingFormat eventAttendanceMode eventStatus highPrice inLanguage isAccessibleForFree isFamilyFriendly itemCondition itemListOrder lowPrice maximumAttendeeCapacity nonprofitStatus numberOfItems offerCount position price priceCurrency priceValidUntil publicAccess ratingCount ratingValue reviewCount smokingAllowed worstRating".split(" "),
        iH = "Action BorrowAction ReadAction SearchAction SeekToAction SolveMathAction WatchAction".split(" "),
        jH = "AutoDealer Bakery BarOrPub CafeOrCoffeeShop CollegeOrUniversity Corporation DaySpa Dentist EducationalOrganization Electrician FoodEstablishment GovernmentOrganization HealthClub Hotel LegalService Library LibrarySystem LocalBusiness Locksmith LodgingBusiness MedicalBusiness NGO OnlineStore Organization PerformingGroup Pharmacy Physician Plumber RealEstateAgent Restaurant School SportsOrganization Store".split(" "),
        eH = "Accommodation AdministrativeArea Country Place State".split(" "),
        QH = {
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
            potentialAction: iH,
            publisher: jH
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
            item: LH
          },
          Offer: {
            seller: jH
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
            manufacturer: jH,
            offers: ["Offer", "AggregateOffer"],
            aggregateRating: ["AggregateRating"]
          },
          Service: {
            name: !0,
            serviceType: !0,
            category: !0,
            provider: jH,
            areaServed: eH,
            offers: ["AggregateOffer", "Offer"],
            aggregateRating: ["AggregateRating"]
          },
          OfferCatalog: {
            name: !0,
            itemListElement: LH
          }
        },
        tH = [
          ["3DModel AboutPage Answer Article AudioObject Blog BlogPosting Book Clip CollectionPage Comment ContactPage Course CreativeWorkSeason CreativeWorkSeries DataCatalog DataDownload DataFeed Dataset DiscussionForumPosting Episode FAQPage Game HowTo HowToDirection HowToSection HowToStep HowToTip ImageObject LearningResource MediaObject Message MobileApplication Movie MusicPlaylist MusicRecording NewsArticle Photograph PodcastEpisode PodcastSeries ProfilePage QAPage Question Quiz Recipe Review ScholarlyArticle SearchResultsPage SiteNavigationElement SocialMediaPosting SoftwareApplication TVEpisode TVSeries TechArticle VacationRental VideoGame VideoObject WebApplication WebPage WebPageElement WebSite".split(" "), QH.CreativeWork],
          ["BroadcastEvent BusinessEvent EducationEvent Festival MusicEvent SportsEvent TheaterEvent".split(" "), QH.Event],
          [jH, QH.Organization],
          [eH, QH.Place],
          ["Car IndividualProduct ProductGroup ProductModel".split(" "), QH.Product]
        ];

      function JH(UU, pU) {
        return hc.call(UU, pU) ? UU[pU] : void 0
      }

      function yH(UU) {
        const pU = typeof UU;
        return Vc(UU) || "string" === pU || "number" === pU || "boolean" === pU
      }

      function kH(UU, pU) {
        return pU && function(UU) {
          return Kc(UU) && /^(https?:\/\/|\/|\.\.?\/)/i.test(UU.trim())
        }(UU) ? pU(UU.trim()) || void 0 : UU
      }

      function oH(UU, pU) {
        return vc(UU) && UU.every(yH) ? UU.map((UU => kH(UU, pU))).filter((UU => !Mc(UU))) : yH(UU) ? kH(UU, pU) : void 0
      }

      function gH(UU, pU) {
        if ("string" != typeof UU) return;
        const aU = UU.trim(),
          EU = aU.indexOf("#"),
          cU = 0 > EU ? aU : aU.slice(EU + 1);
        if (cU && !(0 > EU && (/^[a-z][a-z\d+.-]*:/i.test(aU) || aU.includes("/") || aU.includes("?")))) try {
          return pU(cU) ? cU : void 0
        } catch (UU) {
          return
        }
      }

      function mH(UU) {
        if (hc.call(QH, UU)) return QH[UU];
        for (const [pU, aU] of tH)
          if (pU.includes(UU)) return aU
      }

      function wH(UU, pU, aU) {
        Object.defineProperty(UU, pU, {
          configurable: !0,
          enumerable: !0,
          value: aU,
          writable: !0
        })
      }

      function OH(UU, pU, aU, EU) {
        if (vc(UU)) {
          const cU = UU.map((UU => OH(UU, pU, aU, EU))).filter((UU => !Mc(UU)));
          return cU.length ? cU : void 0
        }
        return Us(UU, pU, aU, EU) || void 0
      }

      function Us(UU, pU, aU, EU) {
        if (!nc(UU) || ! function(UU) {
            return UU.remainingNodes ? (UU.remainingNodes--, !0) : (UU.exceeded = !0, !1)
          }(aU)) return null;
        const cU = JH(UU, "@type"),
          XU = function(UU) {
            const pU = new Set,
              aU = "string" == typeof UU ? [UU] : vc(UU) ? UU : [],
              EU = [];
            for (const cU of aU) {
              if ("string" != typeof cU) continue;
              const UU = cU.replace(/^https?:\/\/schema\.org\//, "");
              if (100 >= UU.length && NH.test(UU) && !pU.has(UU) && (pU.add(UU), EU.push(UU), 20 === EU.length)) break
            }
            return EU
          }(cU),
          dU = XU.filter((UU => !!mH(UU) && (!EU || !EU.length || EU.includes(UU)))),
          HU = {};
        for (const hU of SH) {
          const EU = "@type" === hU ? XU.length ? "string" == typeof cU ? XU[0] : XU : void 0 : "@id" === hU ? gH(JH(UU, hU), pU) : oH(JH(UU, hU), aU.maskUrl);
          Mc(EU) || wH(HU, hU, EU)
        }
        for (const hU of dU) {
          const EU = mH(hU);
          for (const cU of Object.keys(EU)) {
            const XU = JH(UU, cU),
              dU = EU[cU];
            if (!0 === dU) {
              const UU = oH(XU, aU.maskUrl);
              Mc(UU) || wH(HU, cU, UU)
            } else {
              const UU = OH(XU, pU, aU, dU);
              Mc(UU) || wH(HU, cU, UU)
            }
          }
        }
        const sU = OH(JH(UU, "@graph"), pU, aU);
        return Mc(sU) || wH(HU, "@graph", sU), Object.keys(HU).length ? HU : null
      }

      function ps(UU, pU, aU) {
        if (!nc(UU)) return null;
        const cU = JH(UU, "@context");
        if ("string" != typeof cU || !/^https?:\/\/schema\.org\/?$/.test(cU)) return null;
        const XU = Us(UU, pU, aU);
        return XU ? EU({
          "@context": "https://schema.org"
        }, XU) : null
      }

      function as(UU) {
        var pU;
        return "SCRIPT" === UU.nodeName && "application/ld+json" === (null === (pU = UU.getAttribute("type")) || void 0 === pU ? void 0 : pU.trim().toLowerCase())
      }

      function Es(UU, pU, aU) {
        if ("string" == typeof pU ? UU.classList.contains(pU) : pU && Array.from(UU.classList).some((UU => (pU.lastIndex = 0, pU.test(UU))))) return !0;
        try {
          return !!aU && UU.matches(aU)
        } catch (UU) {
          return !1
        }
      }

      function cs(UU, pU, aU) {
        for (let EU = UU; EU;) {
          if (Es(EU, pU, aU)) return !0;
          const UU = EU.parentNode;
          EU = EU.parentElement || (UU && UU.nodeType === UU.DOCUMENT_FRAGMENT_NODE ? UU.host : null)
        }
        return !1
      }

      function Xs(UU) {
        return as(UU) ? [UU] : UU.nodeType !== UU.ELEMENT_NODE ? [] : Array.from(UU.querySelectorAll("script")).filter(as)
      }

      function ds(UU) {
        return nc(UU) ? UU.network_timing : UU
      }
      const Hs = Yc("[SessionRecording]"),
        ss = [1, 2, 3, 4, 5, 6, 7, 12],
        hs = UU => ({
          rrwebMethod: UU,
          enqueuedAt: Date.now(),
          attempt: 1
        });

      function Ds() {
        var UU;
        return null == Hc || null === (UU = Hc.__PosthogExtensions__) || void 0 === UU ? void 0 : UU.rrweb
      }

      function vs() {
        var UU;
        return null === (UU = Ds()) || void 0 === UU ? void 0 : UU.record
      }

      function As(UU) {
        try {
          return JSON.stringify(UU)
        } catch (pU) {
          if (pU instanceof RangeError) throw pU;
          return JSON.stringify(UU, zd())
        }
      }

      function ns(UU) {
        return VH(KH(function(UU) {
          var pU = UU.length;
          if ("undefined" != typeof TextEncoder) return (new TextEncoder).encode(UU);
          for (var aU = new Nd(UU.length + (UU.length >>> 1)), EU = 0, cU = function(UU) {
              aU[EU++] = UU
            }, XU = 0; pU > XU; ++XU) {
            if (EU + 5 > aU.length) {
              var dU = new Nd(EU + 8 + (pU - XU << 1));
              dU.set(aU), aU = dU
            }
            var HU = UU.charCodeAt(XU);
            128 > HU ? cU(HU) : 2048 > HU ? (cU(192 | HU >>> 6), cU(128 | 63 & HU)) : HU > 55295 && 57344 > HU ? (cU(240 | (HU = 65536 + (1047552 & HU) | 1023 & UU.charCodeAt(++XU)) >>> 18), cU(128 | HU >>> 12 & 63), cU(128 | HU >>> 6 & 63), cU(128 | 63 & HU)) : (cU(224 | HU >>> 12), cU(128 | HU >>> 6 & 63), cU(128 | 63 & HU))
          }
          return EH(aU, 0, EU)
        }(As(UU))), !0)
      }

      function Ms(UU) {
        return Ks.apply(this, arguments)
      }

      function Ks() {
        return Ks = XU((function*(UU) {
          const pU = yield function(UU) {
            return Zc.apply(this, arguments)
          }(As(UU), TH.DEBUG, {
            rethrow: !0
          });
          return VH(new Uint8Array(yield pU.arrayBuffer()), !0)
        })), Ks.apply(this, arguments)
      }
      let Vs, bs;
      const Cs = "undefined" != typeof globalThis && "CompressionStream" in globalThis && "TextEncoder" in globalThis && "Response" in globalThis && "function" == typeof Response.prototype.blob;
      let rs = !1;

      function Ts(UU) {
        var pU;
        return vc(UU) && 0 === UU.length ? (Vs = null !== (pU = Vs) && void 0 !== pU ? pU : ns([]), Vs) : ns(UU)
      }

      function fs(UU) {
        return Ws.apply(this, arguments)
      }

      function Ws() {
        return (Ws = XU((function*(UU) {
          var pU;
          return vc(UU) && 0 === UU.length ? Vs || (bs = null !== (pU = bs) && void 0 !== pU ? pU : Ms([]).then((UU => (Vs = UU, UU))).catch((UU => {
            throw Vs = void 0, bs = void 0, UU
          })), bs) : Ms(UU)
        }))).apply(this, arguments)
      }

      function qs(UU) {
        return Cs && !rs && function(UU) {
          return 2 === UU.type || 3 === UU.type && (0 === UU.data.source || 8 === UU.data.source)
        }(UU)
      }

      function ls(UU) {
        return {
          event: UU,
          size: ud(UU)
        }
      }

      function Rs(UU, pU) {
        return EU(EU({}, UU), {}, {
          data: pU,
          cv: "2024-10"
        })
      }

      function Fs(UU, pU) {
        return EU(EU({}, UU), {}, {
          cv: "2024-10",
          data: EU(EU({}, UU.data), pU)
        })
      }

      function Ps(UU) {
        try {
          if (2 === UU.type) return ls(Rs(UU, ns(UU.data)));
          if (3 === UU.type && 0 === UU.data.source) return ls(Fs(UU, {
            texts: Ts(UU.data.texts),
            attributes: Ts(UU.data.attributes),
            removes: Ts(UU.data.removes),
            adds: Ts(UU.data.adds)
          }));
          if (3 === UU.type && 8 === UU.data.source) return ls(Fs(UU, {
            adds: UU.data.adds ? ns(UU.data.adds) : void 0,
            removes: UU.data.removes ? ns(UU.data.removes) : void 0
          }))
        } catch (UU) {
          Hs.warn("could not compress event - will use uncompressed event", UU)
        }
        return {
          event: UU,
          size: Bd(UU)
        }
      }

      function Is() {
        return (Is = XU((function*(UU) {
          try {
            if (2 === UU.type) return ls(Rs(UU, yield Ms(UU.data)));
            if (3 === UU.type && 0 === UU.data.source) {
              const [pU, aU, EU, cU] = yield Promise.all([fs(UU.data.texts), fs(UU.data.attributes), fs(UU.data.removes), fs(UU.data.adds)]);
              return ls(Fs(UU, {
                texts: pU,
                attributes: aU,
                removes: EU,
                adds: cU
              }))
            }
            if (3 === UU.type && 8 === UU.data.source) {
              const [pU, aU] = yield Promise.all([UU.data.adds ? Ms(UU.data.adds) : void 0, UU.data.removes ? Ms(UU.data.removes) : void 0]);
              return ls(Fs(UU, {
                adds: pU,
                removes: aU
              }))
            }
          } catch (pU) {
            return (UU => {
              if (!UU || "object" != typeof UU) return !1;
              const pU = "name" in UU ? String(UU.name) : "";
              return (UU => !(!UU || "object" != typeof UU) && "NotReadableError" === ("name" in UU ? String(UU.name) : ""))(UU) || pU === lc
            })(pU) && (rs = !0), Hs.warn("could not compress event asynchronously - trying synchronous compression", pU), Ps(UU)
          }
          return {
            event: UU,
            size: Bd(UU)
          }
        }))).apply(this, arguments)
      }

      function Zs(UU, pU) {
        return 5 === UU.type && UU.data.tag === pU
      }

      function xs(UU) {
        return Zs(UU, "sessionIdle")
      }

      function zs(UU) {
        return Zs(UU, "$session_ending")
      }

      function Bs(UU) {
        return Zs(UU, "$session_starting")
      }
      var us = class {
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
          return xH(this._instance.get_property(tX), this.sessionId)
        }
        get zt() {
          var UU;
          const pU = null === (UU = this.ne) || void 0 === UU ? void 0 : UU.sampleRate;
          return Cc(pU) ? pU : null
        }
        get ie() {
          var UU, pU;
          return null !== (UU = null === (pU = this.re) || void 0 === pU ? void 0 : pU.getMinimumDuration(this.sessionId)) && void 0 !== UU ? UU : null
        }
        constructor(UU, pU) {
          this._instance = UU, this.oe = "/s/", this._forceAllowLocalhostNetworkCapture = !1, this.se = void 0, this.ae = !1, this.le = Date.now(), this.ue = !1, this.ce = [], this.de = "unknown", this.he = 0, this.fe = 0, this.ve = 0, this.pe = 0, this.me = 0, this.ge = !1, this.ye = !1, this.be = !1, this.we = !1, this.ke = !1, this._e = !1, this.Se = !1, this.xe = !1, this.Ce = !1, this.Ie = !1, this.Me = !1, this.Te = void 0, this.Re = void 0, this.Ee = !1, this.Ae = [], this.$e = 0, this.Oe = 0, this.Pe = !1, this.Le = void 0, this.Wt = void 0, this.De = void 0, this.Fe = void 0, this.Ne = void 0, this.qe = (UU, pU, aU) => {
            var EU, cU, XU, dU;
            if (!aU) return;
            if (UU === this.Xt && pU === this.je) return;
            const HU = !aU.noSessionId && (aU.activityTimeout || aU.sessionPastMaximumLength),
              sU = this.Xt,
              hU = this.je;
            var DU;
            if (HU && this.Vt("$session_ending", {
                currentSessionId: sU,
                currentWindowId: hU,
                nextSessionId: UU,
                nextWindowId: pU,
                changeReason: aU,
                lastActivityTimestamp: this.le,
                flushed_size: null === (DU = this.Be) || void 0 === DU ? void 0 : DU.currentTrackedSize(sU)
              }), null === (EU = this._instance.persistence) || void 0 === EU || EU.unregister("$debug_first_full_snapshot_timestamp"), null === (cU = Ds()) || void 0 === cU || null === (XU = cU.resetMaxDepthState) || void 0 === XU || XU.call(cU), this.Vt("$session_id_change", {
                sessionId: UU,
                windowId: pU,
                changeReason: aU
              }), this.ze(), !(!1 === this.de && this.isStarted || this.Xt === UU && this.je === pU)) {
              const pU = this.Xt !== UU && !1 !== this.de;
              this.de = "unknown", this.He(pU)
            }
            HU && this.Vt("$session_starting", {
              previousSessionId: sU,
              previousWindowId: hU,
              nextSessionId: UU,
              nextWindowId: pU,
              changeReason: aU,
              lastActivityTimestamp: this.le
            }), null === (dU = this.re) || void 0 === dU || dU.makeSamplingDecisions(UU)
          }, this.Ue = !1, this.We = () => {
            var UU;
            return (null === (UU = this._instance.persistence) || void 0 === UU ? void 0 : UU.props.$session_past_minimum_duration) === this.Xt
          }, this.Ve = () => {
            var UU, pU;
            if (0 === this.Rt.data.length) return null;
            const aU = null === (UU = this.Rt.data[0]) || void 0 === UU ? void 0 : UU.timestamp,
              EU = null === (pU = this.Rt.data[this.Rt.data.length - 1]) || void 0 === pU ? void 0 : pU.timestamp;
            return Cc(aU) && Cc(EU) ? EU - aU : null
          }, this.Ge = () => {
            var UU, pU;
            const aU = this.ie;
            if (!Cc(aU)) return !1;
            if (null === (UU = null === (pU = this._instance.config.session_recording) || void 0 === pU ? void 0 : pU.strictMinimumDuration) || void 0 === UU || !UU) {
              const UU = this.Qe;
              return Cc(UU) && UU >= 0 && aU > UU
            }
            if (this.We()) return !1;
            const EU = this.Ve();
            return !!Vc(EU) || aU > EU || (null === (cU = this._instance.persistence) || void 0 === cU || cU.register({
              $session_past_minimum_duration: this.Xt
            }), !1);
            var cU
          }, this.Ze = () => {
            "buffering" !== this.status ? (this.ge && this.ye && this.Je && (this.Ke(void 0), this.be && (this.be = !1, this.jt())), this.Xe(), this.Ye(!0)) : this.tn()
          }, this.en = () => {
            this.Ze()
          }, this.nn = () => {
            this.Vt("browser offline", {})
          }, this.rn = () => {
            this.Vt("browser online", {})
          }, this.sn = () => {
            (null == cc ? void 0 : cc.visibilityState) && ("visible" === cc.visibilityState && (this.Je = !0), this.Vt("window " + cc.visibilityState, {}))
          }, this.Je = null == pU || pU;
          const {
            sessionId: aU,
            windowId: EU,
            sessionStartTimestamp: cU
          } = this.Yt.checkAndGetSessionAndWindowId();
          this.Xt = aU, this.je = EU, this._sessionStartTimestamp = cU, this.et = new Fd(this._instance), this.Y = new Rd(this._instance), this.tt = new Pd(this._instance), this.Rt = this.tn(), this.an = "ph_replay_pending_buffer_" + JSON.stringify([this._instance.config.persistence_name || this._instance.config.token, this._instance.config.token]), this.Yt.sessionTimeoutMs > this.te || Hs.warn(`session_idle_threshold_ms (${this.te}) is greater than the session timeout (${this.Yt.sessionTimeoutMs}). Session will never be detected as idle`), this.Be = new fH(this._instance)
        }
        setDocumentWasEverVisible(UU) {
          UU && (this.Je = !0)
        }
        get ln() {
          var UU, pU, aU, EU, cU, XU, dU, HU, sU;
          const hU = null === (UU = this.ne) || void 0 === UU ? void 0 : UU.masking,
            DU = {
              maskAllInputs: null === (pU = this._instance.config.session_recording) || void 0 === pU ? void 0 : pU.maskAllInputs,
              maskTextSelector: null === (aU = this._instance.config.session_recording) || void 0 === aU ? void 0 : aU.maskTextSelector,
              blockSelector: null === (EU = this._instance.config.session_recording) || void 0 === EU ? void 0 : EU.blockSelector,
              maskAllElementAttributes: null === (cU = this._instance.config.session_recording) || void 0 === cU ? void 0 : cU.maskAllElementAttributes
            },
            vU = null !== (XU = null == DU ? void 0 : DU.maskAllInputs) && void 0 !== XU ? XU : null == hU ? void 0 : hU.maskAllInputs,
            AU = null !== (dU = null == DU ? void 0 : DU.maskTextSelector) && void 0 !== dU ? dU : null == hU ? void 0 : hU.maskTextSelector,
            nU = null !== (HU = null == DU ? void 0 : DU.blockSelector) && void 0 !== HU ? HU : null == hU ? void 0 : hU.blockSelector,
            MU = null !== (sU = null == DU ? void 0 : DU.maskAllElementAttributes) && void 0 !== sU ? sU : null == hU ? void 0 : hU.maskAllElementAttributes;
          return Mc(vU) && Mc(AU) && Mc(nU) && Mc(MU) ? void 0 : {
            maskAllInputs: null == vU || vU,
            maskTextSelector: AU,
            blockSelector: nU,
            maskAllElementAttributes: MU
          }
        }
        un() {
          var UU;
          if (this.xe) return;
          const pU = null === (UU = this.ne) || void 0 === UU ? void 0 : UU.masking;
          if (bc(pU)) return;
          const aU = this._instance.config.session_recording,
            EU = ["maskAllInputs", "maskTextSelector", "blockSelector", "maskAllElementAttributes"].filter((UU => {
              const EU = null == aU ? void 0 : aU[UU],
                cU = pU[UU];
              return !Mc(EU) && EU !== cU
            }));
          0 !== EU.length && (this.xe = !0, Hs.warn('Session recording masking is configured both in `posthog.init` and in your project settings, and they differ. The `session_recording` options in `posthog.init` take precedence, so the project ("Privacy and masking") setting is ignored for: ' + EU.join(", ") + ". Remove these masking options from `posthog.init` to use the project setting instead. See https://posthog.com/docs/session-replay/privacy", {
            client: {
              maskAllInputs: null == aU ? void 0 : aU.maskAllInputs,
              maskTextSelector: null == aU ? void 0 : aU.maskTextSelector,
              blockSelector: null == aU ? void 0 : aU.blockSelector,
              maskAllElementAttributes: null == aU ? void 0 : aU.maskAllElementAttributes
            },
            project: pU
          }))
        }
        get cn() {
          var UU;
          return fc(null === (UU = this._instance.config.session_recording.canvasCapture) || void 0 === UU ? void 0 : UU.resolutionScale, .1, 1, Yc("canvas recording resolution scale"), 1)
        }
        get dn() {
          var UU, pU, aU, EU, cU, XU, dU;
          const HU = this._instance.config.session_recording.captureCanvas,
            sU = null === (UU = this.ne) || void 0 === UU ? void 0 : UU.canvasRecording,
            hU = null !== (pU = null !== (aU = null == HU ? void 0 : HU.recordCanvas) && void 0 !== aU ? aU : null == sU ? void 0 : sU.enabled) && void 0 !== pU && pU,
            DU = null !== (EU = null !== (cU = null == HU ? void 0 : HU.canvasFps) && void 0 !== cU ? cU : null == sU ? void 0 : sU.fps) && void 0 !== EU ? EU : 4;
          let vU = null !== (XU = null !== (dU = null == HU ? void 0 : HU.canvasQuality) && void 0 !== dU ? dU : null == sU ? void 0 : sU.quality) && void 0 !== XU ? XU : .4;
          if ("string" == typeof vU) {
            const UU = parseFloat(vU);
            vU = isNaN(UU) ? .4 : UU
          }
          return {
            enabled: hU,
            fps: fc(DU, 0, 12, Yc("canvas recording fps"), 4),
            quality: fc(vU, 0, 1, Yc("canvas recording quality"), .4)
          }
        }
        get hn() {
          var UU;
          const pU = !!(null === (UU = this.ne) || void 0 === UU ? void 0 : UU.consoleLogRecordingEnabled),
            aU = this._instance.config.enable_recording_console_log;
          return null != aU ? aU : pU
        }
        get fn() {
          var UU, pU, aU;
          const EU = null === (UU = this.ne) || void 0 === UU ? void 0 : UU.networkPayloadCapture,
            cU = {
              recordHeaders: null === (pU = this._instance.config.session_recording) || void 0 === pU ? void 0 : pU.recordHeaders,
              recordBody: null === (aU = this._instance.config.session_recording) || void 0 === aU ? void 0 : aU.recordBody
            },
            XU = (null == cU ? void 0 : cU.recordHeaders) || (null == EU ? void 0 : EU.recordHeaders),
            dU = (null == cU ? void 0 : cU.recordBody) || (null == EU ? void 0 : EU.recordBody),
            HU = ds(this._instance.config.capture_performance),
            sU = ds(null == EU ? void 0 : EU.capturePerformance),
            hU = !!(rc(HU) ? HU : sU);
          return XU || dU || hU ? {
            recordHeaders: XU,
            recordBody: dU,
            recordPerformance: hU
          } : void 0
        }
        vn() {
          var UU, pU;
          const aU = [],
            cU = null === (UU = Hc.__PosthogExtensions__) || void 0 === UU || null === (UU = UU.rrwebPlugins) || void 0 === UU ? void 0 : UU.getRecordConsolePlugin;
          cU && this.hn && aU.push(cU());
          const XU = null === (pU = Hc.__PosthogExtensions__) || void 0 === pU || null === (pU = pU.rrwebPlugins) || void 0 === pU ? void 0 : pU.getRecordNetworkPlugin;
          if (this.fn && Ac(XU))
            if (!Gc.includes(Xc.hostname) || this._forceAllowLocalhostNetworkCapture) {
              const UU = Ac(this._instance.requestRouter.isIngestionEndpoint) ? this._instance.requestRouter.isIngestionEndpoint.bind(this._instance.requestRouter) : void 0;
              aU.push(XU(EU(EU({}, ((UU, pU, aU) => {
                const cU = {
                    payloadSizeLimitBytes: aX.payloadSizeLimitBytes,
                    performanceEntryTypeToObserve: [...aX.performanceEntryTypeToObserve],
                    payloadHostDenyList: [...pU.payloadHostDenyList || [], ...aX.payloadHostDenyList]
                  },
                  XU = !1 !== UU.session_recording.recordHeaders && pU.recordHeaders,
                  dU = !1 !== UU.session_recording.recordBody && pU.recordBody,
                  HU = !1 !== UU.capture_performance && pU.recordPerformance,
                  sU = (UU => {
                    const pU = pX(UU);
                    return UU => ((null == UU ? void 0 : UU.requestBody) && (UU.requestBody = sX(UU.requestBody, UU.requestHeaders, pU, "Request")), (null == UU ? void 0 : UU.responseBody) && (UU.responseBody = sX(UU.responseBody, UU.responseHeaders, pU, "Response")), UU)
                  })(cU),
                  hU = pU => {
                    return sU(((UU, pU, aU) => {
                      var EU;
                      if (null == aU ? void 0 : aU(UU.name)) return;
                      const cU = Sc(UU.name);
                      let XU = 0 === pU.indexOf("http") ? null === (EU = Sc(pU)) || void 0 === EU ? void 0 : EU.pathname : pU;
                      "/" === XU && (XU = "");
                      const dU = null == cU ? void 0 : cU.pathname.replace(XU || "", "");
                      return cU && dU && HX.some((UU => 0 === dU.indexOf(UU))) ? void 0 : UU
                    })((dX((EU = pU).requestHeaders), dX(EU.responseHeaders), EU), UU.api_host, aU));
                    var EU
                  },
                  DU = Ac(UU.session_recording.maskNetworkRequestFn);
                return DU && Ac(UU.session_recording.maskCapturedNetworkRequestFn) ? uc.warn("Both `maskNetworkRequestFn` and `maskCapturedNetworkRequestFn` are defined. `maskNetworkRequestFn` will be ignored.") : DU && (UU.session_recording.maskCapturedNetworkRequestFn = pU => {
                  const aU = UU.session_recording.maskNetworkRequestFn({
                    url: pU.name
                  });
                  return !aU && pU.isInitial ? aU : EU(EU({}, pU), {}, {
                    name: null == aU ? void 0 : aU.url
                  })
                }), cU.maskRequestFn = Ac(UU.session_recording.maskCapturedNetworkRequestFn) ? pU => {
                  var aU, EU;
                  const cU = hU(pU);
                  if (!cU) return;
                  const XU = cU.isInitial ? {
                      name: "",
                      entryType: cU.entryType,
                      startTime: cU.startTime,
                      duration: cU.duration,
                      endTime: cU.endTime,
                      timeOrigin: cU.timeOrigin,
                      timestamp: cU.timestamp,
                      isInitial: !0
                    } : void 0,
                    dU = null === (aU = (EU = UU.session_recording).maskCapturedNetworkRequestFn) || void 0 === aU ? void 0 : aU.call(EU, cU);
                  return bc(dU) && XU ? (DX.add(XU), XU) : null != dU ? dU : void 0
                } : UU => function(UU) {
                  if (!Mc(UU)) return UU.requestBody = hX(UU.requestBody, "Request"), UU.responseBody = hX(UU.responseBody, "Response"), UU
                }(hU(UU)), EU(EU(EU({}, aX), cU), {}, {
                  recordHeaders: XU,
                  recordBody: dU,
                  recordPerformance: HU,
                  recordInitialRequests: HU,
                  streamNetworkBody: !0 === UU.session_recording.streamNetworkBody
                })
              })(this._instance.config, this.fn, UU)), {}, {
                captureFetchSynchronously: !0 === this._instance.config.__preview_replay_sync_fetch
              })))
            } else Hs.info("NetworkCapture not started because we are on localhost.");
          return aU
        }
        pn(UU) {
          return this._instance.config.disable_capture_url_hashes ? qc(UU) : UU
        }
        mn(UU) {
          const pU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? qc(UU) : this.pn(UU),
            aU = this._instance.config.mask_personal_data_properties ? [...uH, ...this._instance.config.custom_personal_data_properties || []] : [];
          return this.gn(function(UU, pU) {
            if (!UU || !pU || !pU.length) return UU;
            const aU = UU.split("#"),
              EU = aU[1],
              cU = (aU[0] || "").split("?"),
              XU = cU[1],
              dU = cU[0],
              HU = (XU || "").split("&"),
              sU = [];
            for (let DU = 0; HU.length > DU; DU++) {
              const UU = HU[DU].split("=");
              vc(UU) && (pU.includes(UU[0]) ? sU.push(UU[0] + "=<masked>") : sU.push(HU[DU]))
            }
            let hU = dU;
            return null != XU && (hU += "?" + sU.join("&")), null != EU && (hU += "#" + EU), hU
          }(pU, aU))
        }
        gn(UU) {
          const pU = this._instance.config.session_recording;
          if (pU.maskCapturedNetworkRequestFn) {
            var aU;
            const EU = pU.maskCapturedNetworkRequestFn({
              name: UU
            });
            return null !== (aU = null == EU ? void 0 : EU.name) && void 0 !== aU ? aU : null == EU ? void 0 : EU.url
          }
          if (pU.maskNetworkRequestFn) {
            const aU = pU.maskNetworkRequestFn({
              url: UU
            });
            return null == aU ? void 0 : aU.url
          }
          return UU
        }
        yn(UU) {
          try {
            return UU.rrwebMethod(), !0
          } catch (pU) {
            return 10 > this.ce.length ? this.ce.push({
              enqueuedAt: UU.enqueuedAt || Date.now(),
              attempt: UU.attempt + 1,
              rrwebMethod: UU.rrwebMethod
            }) : Hs.warn("could not emit queued rrweb event.", pU, UU), !1
          }
        }
        Vt(UU, pU) {
          return this.yn(hs((() => vs().addCustomEvent(UU, pU))))
        }
        bn() {
          var UU;
          return this.ae && !0 === (null === (UU = this._instance.config.session_recording) || void 0 === UU ? void 0 : UU.captureJsonLd) && !this.Y.urlBlocked && !0 !== this.de
        }
        wn(UU) {
          if (!this.bn()) return !1;
          try {
            const pU = vs();
            return !!pU && (pU.addCustomEvent("$json_ld", UU), this.bn())
          } catch (UU) {
            return !1
          }
        }
        kn() {
          let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          Promise.resolve().then((() => {
            var pU;
            return null === (pU = this._n) || void 0 === pU ? void 0 : pU.scan(UU)
          }))
        }
        Sn() {
          try {
            if (this._instance.config.capture_pageview || !ac) return;
            const UU = new URL(ac.location.href),
              pU = this.mn(UU.origin + UU.pathname + UU.search);
            this.xn !== pU && (this.xn = pU, this.Vt("$url_changed", {
              href: pU
            }))
          } catch (UU) {}
        }
        Cn() {
          if (this.ce.length) {
            const UU = [...this.ce];
            this.ce = [], UU.forEach((UU => {
              Date.now() - UU.enqueuedAt > 2e3 || this.yn(UU)
            }))
          }
        }
        jt() {
          return this.yn(hs((() => vs().takeFullSnapshot())))
        }
        get In() {
          var UU, pU, aU;
          if ((null === (UU = this.re) || void 0 === UU ? void 0 : UU.hasPendingTriggers(this.sessionId)) && !["sampled", "active"].includes(this.status)) {
            var EU;
            const UU = null === (EU = this._instance.config.session_recording) || void 0 === EU ? void 0 : EU.trigger_pending_buffer_interval_millis;
            return Cc(UU) && Number.isFinite(UU) && UU >= 1e3 && 36e5 >= UU ? UU : 6e4
          }
          return null !== (pU = null === (aU = this._instance.config.session_recording) || void 0 === aU ? void 0 : aU.full_snapshot_interval_millis) && void 0 !== pU ? pU : 3e5
        }
        Mn() {
          if (this.Tn && clearInterval(this.Tn), !0 === this.de) return;
          const UU = this.In;
          UU && (this.Tn = setInterval((() => {
            this.jt()
          }), UU))
        }
        Bt(UU) {
          "event" === UU && this.Rn(), !this.Y.urlBlocked && ["sampled", "active"].includes(this.status) && this.Mn()
        }
        En() {
          var UU;
          this.Y.urlBlocked || (this.Y.urlBlocked = !0, null === (UU = this._n) || void 0 === UU || UU.scan(), clearInterval(this.Tn), Hs.info("recording paused due to URL blocker"), this.Vt("recording paused", {
            reason: "url blocker"
          }))
        }
        An() {
          var UU;
          this.Y.urlBlocked && (null === (UU = this._n) || void 0 === UU || UU.scan(), this.Y.urlBlocked = !1, this.jt(), this.kn(), this.Mn(), this.Vt("recording resumed", {
            reason: "left blocked url"
          }), Hs.info("recording resumed"))
        }
        $n(UU, pU) {
          var aU;
          if ("event" === UU && this.Rn(), !this.ue && (null === (aU = this.re) || void 0 === aU ? void 0 : aU.hasPendingTriggers(this.sessionId))) {
            this.ue = !0;
            try {
              var EU, cU;
              const aU = "url" === UU ? JX : yX;
              null === (EU = this._instance.persistence) || void 0 === EU || EU.register({
                [aU]: this.sessionId
              }), null === (cU = this.re) || void 0 === cU || cU.updateActiveTriggers(this.sessionId), this.Bt(), this.Ye(), this.qt(UU + "_trigger_matched", {
                ["url" === UU ? "matchedUrl" : "matchedEvent"]: pU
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
          const UU = this._instance.get_property("$session_recording_remote_config");
          if (!UU) return;
          let pU;
          try {
            pU = nc(UU) ? UU : JSON.parse(UU)
          } catch (UU) {
            return void Hs.warn("persisted remote config for session recording is invalid and will be ignored", UU)
          }
          if (!this.isStarted && !this.Ue) {
            var aU;
            const EU = null !== (aU = pU.cache_timestamp) && void 0 !== aU ? aU : Date.now();
            if (Date.now() - EU > 36e5) return void Hs.info("persisted remote config for session recording is stale and will be ignored", {
              cacheTimestamp: EU,
              persistedConfig: UU
            })
          }
          return pU
        }
        On(UU, pU, aU) {
          this._instance.get_property(UU) && (pU(), aU())
        }
        start(UU) {
          var pU, aU;
          const EU = this.ne;
          if (!EU) return void Hs.info("remote config must be stored in persistence before recording can start");
          if (!this.isStarted) {
            const UU = !1 !== this.de && !this.we;
            this.Ke(UU ? "no_interaction_since_recording_started" : void 0), this.we = !1, this.ye = UU, this.be = !1
          }
          this.Pe && (this.Pn(), this.tn());
          const {
            sessionId: cU,
            windowId: XU,
            sessionStartTimestamp: dU
          } = this.Yt.checkAndGetSessionAndWindowId();
          this.Xt = cU, this.je = XU, this._sessionStartTimestamp = dU, this.Ln(), null === (pU = this._instance.persistence) || void 0 === pU || pU.unregister("$debug_first_full_snapshot_timestamp"), (null == EU ? void 0 : EU.endpoint) && (this.oe = null == EU ? void 0 : EU.endpoint), this.re = 2 === (null == EU ? void 0 : EU.version) && (null == EU ? void 0 : EU.triggerGroups) && EU.triggerGroups.length > 0 ? new BH(this._instance, this.Y, this.qt.bind(this), this.Vt.bind(this), this.Bt.bind(this)) : new zH(this._instance, this.Y, this.tt, this.et, this.qt.bind(this), this.jt.bind(this), this.Bt.bind(this)), this.re.onRemoteConfig(EU), null === (aU = this.Wt) || void 0 === aU || aU.call(this), this.Wt = this.re.setupEventTriggerListeners(this._instance.on.bind(this._instance, "eventCaptured"), this.sessionId, ((UU, pU) => this.$n(UU, pU))), this.On(iX, (() => {
            this.overrideSampling()
          }), (() => {
            var UU;
            return null === (UU = this._instance.persistence) || void 0 === UU ? void 0 : UU.unregister(iX)
          })), this.On(jX, (() => {
            this.overrideLinkedFlag()
          }), (() => {
            var UU;
            return null === (UU = this._instance.persistence) || void 0 === UU ? void 0 : UU.unregister(jX)
          })), this.On(QX, (() => {
            this.overrideTrigger("event")
          }), (() => {
            var UU;
            return null === (UU = this._instance.persistence) || void 0 === UU ? void 0 : UU.unregister(QX)
          })), this.On(eX, (() => {
            this.overrideTrigger("url")
          }), (() => {
            var UU;
            return null === (UU = this._instance.persistence) || void 0 === UU ? void 0 : UU.unregister(eX)
          })), this.re.makeSamplingDecisions(this.sessionId), this.Dn(), this.ke || (Lc(ac, "beforeunload", this.Ze), Lc(ac, "pagehide", this.en), Lc(ac, "offline", this.nn), Lc(ac, "online", this.rn), Lc(cc, "visibilitychange", this.sn), !this.De && Ac(this.Yt.onSessionId) && (this.De = this.Yt.onSessionId(this.qe)), !this.Fe && Ac(this.Yt.on) ? this.Fe = this.Yt.on("forcedIdleReset", (() => {
            this.ze(), this.de = "unknown", this.stop(), this.Ne = this.Yt.onSessionId(((UU, pU, aU) => {
              var EU;
              null === (EU = this.Ne) || void 0 === EU || EU.call(this), this.Ne = void 0, this.qe(UU, pU, aU)
            }))
          })) : Ac(this.Yt.on) || Hs.warn("bundled core has no SessionIdManager.on (requires posthog-js >= 1.268.6); recording will start but skip forced-idle-reset handling"), bc(this.Le) && (this.Le = this._instance.on("eventCaptured", (UU => {
            try {
              if ("$pageview" === UU.event) {
                const pU = (null == UU ? void 0 : UU.properties.$current_url) ? this.mn(UU.properties.$current_url) : "";
                if (!pU) return;
                this.Vt("$pageview", {
                  href: pU
                })
              }
            } catch (UU) {
              Hs.error("Could not add $pageview to rrweb session", UU)
            }
          }))), "active" === this.status && this.qt(UU || "recording_initialized"))
        }
        Fn() {
          var UU, pU, aU, EU, cU, XU;
          null == ac || ac.removeEventListener("beforeunload", this.Ze), null == ac || ac.removeEventListener("pagehide", this.en), null == ac || ac.removeEventListener("offline", this.nn), null == ac || ac.removeEventListener("online", this.rn), null == cc || cc.removeEventListener("visibilitychange", this.sn), clearInterval(this.Tn), this.Nn(), null === (UU = this.Le) || void 0 === UU || UU.call(this), this.Le = void 0, null === (pU = this.Wt) || void 0 === pU || pU.call(this), this.Wt = void 0, null === (aU = this.De) || void 0 === aU || aU.call(this), this.De = void 0, null === (EU = this.Fe) || void 0 === EU || EU.call(this), this.Fe = void 0, null === (cU = this.Ne) || void 0 === cU || cU.call(this), this.Ne = void 0, null === (XU = this.re) || void 0 === XU || XU.stop(), this.qn(), this.Pn()
        }
        Pn() {
          this.Oe += 1, this.Ae = [], this.$e = 0, this.jn = void 0, this.Pe = !1
        }
        qn() {
          var UU, pU;
          null === (UU = this.Bn) || void 0 === UU || UU.stop(), this.ce = [], null === (pU = this._n) || void 0 === pU || pU.stop(), this._n = void 0, this.ae = !1;
          try {
            var aU;
            null === (aU = this.se) || void 0 === aU || aU.call(this)
          } catch (UU) {
            Hs.warn("could not stop rrweb", UU)
          }
          this.se = void 0
        }
        zn() {
          if (!this.jn || 0 === this.$e) return !1;
          if (this.Pe) return !0;
          this.Pe = !0, this.Hn = void 0;
          const UU = this.Oe;
          return this.Nn(), this.qn(), this.jn.catch((() => {})).then((() => {
            UU === this.Oe && (this.Pe = !1, this.Ye(), this.tn(), this.Un(), this.Fn(), Hs.info("stopped"))
          })).catch((() => {
            this.Pe = !1, this.Un(), this.Fn(), Hs.info("stopped")
          })), !0
        }
        stop() {
          if (this.qn(), this.Ue) this.Xe();
          else if (this.zn()) return;
          this.Ye(), this.tn(), this.Un(), this.Fn(), Hs.info("stopped")
        }
        Un() {
          this.Ke(void 0, {
            preserveLogDedup: this.Ue
          }), this.ye = !1
        }
        flushBeforeIdentityReset() {
          (this.isStarted || this.Pe) && (this.Xe(), this.Ye())
        }
        He(UU) {
          this.Ue = !0, this.le = Date.now();
          try {
            var pU, aU;
            this.stop(), this.Wn = void 0, this.me = 0, this.fe = 0, this.ve = 0, this.pe = 0, null === (pU = Ds()) || void 0 === pU || null === (aU = pU.resetSnapshotCostState) || void 0 === aU || aU.call(pU), this.start("session_id_changed")
          } finally {
            this.Ue = !1
          }
          this.Ke(UU ? "no_interaction_since_session_rotated" : void 0), this.ye = !1
        }
        Ke(UU) {
          let {
            preserveLogDedup: pU = !1
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.ge = !Mc(UU), this.Hn = UU, Mc(UU)) return void(pU || (this.Vn = void 0));
          if (this.Ue) return;
          const aU = `${this.sessionId}:${UU}`;
          aU !== this.Vn && (this.Vn = aU, Hs.info(`holding buffer: ${UU}. nothing is uploaded until the user interacts with the page`))
        }
        Rn() {
          this.isStarted || (this.we = !0), this.ge && (this.Ke(void 0), this.ye = !1, this.be && (this.be = !1, this.jt()), this.Gn())
        }
        discard() {
          let {
            discardProducerEvents: UU = !1
          } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          this.ge = !0, UU && (this.tn(), this.qn()), this.tn(), this.Fn(), this.tn(), this.Un(), Hs.info("discarded")
        }
        Qn(UU, pU, aU, EU, cU) {
          if (-1 === aU) return this.me += 1, void Hs.warn("could not stringify event - dropping it to keep the rest of the recording");
          const XU = {
            $snapshot_bytes: aU,
            $snapshot_data: pU,
            $session_id: EU,
            $window_id: cU
          };
          "disabled" !== this.status ? (this.Zn(UU, EU), this.Jn(XU)) : this.tn()
        }
        Kn() {
          try {
            this.Xn()
          } catch (UU) {
            this.Se || (this.Se = !0, Hs.error("could not track full snapshot cost", UU))
          }
        }
        Xn() {
          var UU, pU;
          const aU = null === (UU = Ds()) || void 0 === UU || null === (pU = UU.getLastSnapshotCost) || void 0 === pU ? void 0 : pU.call(UU);
          aU && aU !== this.Wn && (this.Wn = aU, 500 > aU.durationMs || Hs.warn("full snapshot was slow, the page may have been unresponsive while it ran", {
            durationMs: Math.round(aU.durationMs),
            stylesheetMs: Math.round(aU.stylesheetMs),
            nodeCount: aU.nodeCount,
            cssRuleCount: aU.cssRuleCount,
            nonDeferrableCssRuleCount: aU.nonDeferrableCssRuleCount,
            deferredStylesheetCount: aU.deferredStylesheetCount
          }))
        }
        Zn(UU, pU) {
          2 !== UU.type ? 3 === UU.type && (Mc(this.Te) || this.Te === pU || this.Re === pU || (this.Re = pU, Hs.info("incremental snapshot for a session with no full snapshot - requesting one", {
            sessionId: pU
          }), this.jt())) : this.Te = pU
        }
        Yn(UU) {
          UU.counted && UU.generation === this.Oe && (this.$e = Math.max(0, this.$e - 1)), UU.counted = !1, this.Ae = this.Ae.filter((pU => pU !== UU))
        }
        ti(UU, pU, aU) {
          UU.processed || UU.generation !== this.Oe || (UU.processed = !0, this.Qn(UU.event, pU, aU, UU.targetSessionId, UU.targetWindowId))
        }
        ei(UU) {
          try {
            let pU, aU = UU.event;
            if (UU.compressionEnabled) try {
              ({
                event: aU,
                size: pU
              } = Ps(UU.event))
            } catch (UU) {
              Hs.warn("could not process queued compression event - will use uncompressed event", UU)
            }
            Mc(pU) && (pU = Bd(UU.event));
            try {
              this.ti(UU, aU, pU)
            } catch (UU) {
              Hs.warn("could not capture queued compression event", UU)
            }
          } finally {
            this.Yn(UU)
          }
        }
        Xe() {
          [...this.Ae].forEach((UU => {
            try {
              this.ei(UU)
            } catch (UU) {
              Hs.warn("could not drain queued compression event", UU)
            }
          }))
        }
        ni(UU, pU, aU, EU) {
          var cU = this;
          const dU = {
            event: UU,
            compressionEnabled: pU,
            targetSessionId: aU,
            targetWindowId: EU,
            generation: this.Oe,
            processed: !1,
            counted: !0
          };
          this.Ae.push(dU), this.$e += 1;
          const HU = (sU = XU((function*() {
            try {
              if (dU.processed) return;
              let aU, EU;
              try {
                const cU = pU ? qs(UU) ? yield function(UU) {
                  return Is.apply(this, arguments)
                }(UU): Ps(UU): {
                  event: UU,
                  size: Bd(UU)
                };
                aU = cU.event, EU = cU.size
              } catch (pU) {
                Hs.warn("could not process queued compression event - will use uncompressed event", pU), aU = UU, EU = Bd(UU)
              }
              cU.ti(dU, aU, EU)
            } finally {
              cU.Yn(dU)
            }
          })), function() {
            return sU.apply(this, arguments)
          });
          var sU;
          this.jn = this.jn ? this.jn.catch((() => {})).then(HU) : HU()
        }
        onRRwebEmit(UU) {
          var pU, aU, EU, cU, XU, dU, HU, sU, hU, DU, vU, AU;
          if (!this._instance.sessionManager) return;
          if (this.Cn(), !UU || !nc(UU)) return;
          if (4 === UU.type) {
            const pU = this.mn(UU.data.href);
            if (this.xn = pU, !pU) return;
            UU.data.href = pU
          } else this.Sn();
          if (null === (pU = this.re) || void 0 === pU || pU.checkUrlTriggers(this.sessionId, (() => this.En()), (() => this.An()), ((UU, pU) => this.$n(UU, pU))), this.Y.urlBlocked && (5 !== (DU = UU).type || "recording paused" !== DU.data.tag)) return;
          2 === UU.type && (this.Kn(), Promise.resolve().then((() => this.Kn())), this.Mn(), null === (vU = this.Bn) || void 0 === vU || vU.reset(), null === (AU = this._instance.persistence) || void 0 === AU || AU.register_once({
            $debug_first_full_snapshot_timestamp: UU.timestamp
          }, void 0));
          const nU = 2 === UU.type && (null === (aU = this.re) || void 0 === aU ? void 0 : aU.hasPendingTriggers(this.sessionId));
          nU && this.ii();
          const MU = this.Bn ? this.Bn.throttleMutations(UU) : UU;
          if (!MU) return void(!0 === this.de && this.he++);
          const KU = function(UU) {
              const pU = UU;
              if (pU && nc(pU) && 6 === pU.type && nc(pU.data) && "rrweb/console@1" === pU.data.plugin) {
                pU.data.payload.payload.length > 10 && (pU.data.payload.payload = pU.data.payload.payload.slice(0, 10), pU.data.payload.payload.push("...[truncated]"));
                const aU = [];
                for (let UU = 0; pU.data.payload.payload.length > UU; UU++) aU.push(pU.data.payload.payload[UU] && pU.data.payload.payload[UU].length > 2e3 ? pU.data.payload.payload[UU].slice(0, 2e3) + "...[truncated]" : pU.data.payload.payload[UU]);
                return pU.data.payload.payload = aU, UU
              }
              return UU
            }(MU),
            VU = function(UU) {
              return zs(UU) ? UU.data.payload : null
            }(KU),
            bU = function(UU) {
              return Bs(UU) ? UU.data.payload : null
            }(KU),
            CU = function(UU) {
              return xs(UU) ? UU.data.payload : null
            }(KU);
          VU || bU ? (null == VU ? void 0 : VU.lastActivityTimestamp) && (KU.timestamp = VU.lastActivityTimestamp) : (null == CU ? void 0 : CU.sessionId) || this.ri(KU);
          const rU = null !== (EU = null !== (cU = null !== (XU = null == VU ? void 0 : VU.currentSessionId) && void 0 !== XU ? XU : null == bU ? void 0 : bU.nextSessionId) && void 0 !== cU ? cU : null == CU ? void 0 : CU.sessionId) && void 0 !== EU ? EU : this.Xt,
            TU = null !== (dU = null !== (HU = null !== (sU = null == VU ? void 0 : VU.currentWindowId) && void 0 !== sU ? sU : null == bU ? void 0 : bU.nextWindowId) && void 0 !== HU ? HU : null == CU ? void 0 : CU.windowId) && void 0 !== dU ? dU : this.je;
          if (!0 === this.de && ! function(UU) {
              return xs(UU) || zs(UU) || Bs(UU)
            }(KU)) return void(function(UU) {
            return 2 === UU.type || 4 === UU.type || 3 === UU.type && 9 !== UU.data.source
          }(KU) && this.he++);
          2 === KU.type && (this.he = 0), CU && (KU.timestamp = CU.lastActivityTimestamp + CU.threshold);
          const fU = this.ae;
          this.ae = !0, nU ? this.kn(!0) : fU || this.kn();
          const WU = null === (hU = this._instance.config.session_recording.compress_events) || void 0 === hU || hU;
          if (5 === KU.type && "$json_ld" === KU.data.tag) {
            let pU;
            try {
              pU = ac ? this.mn(ac.location.href) : void 0
            } catch (UU) {}
            KU.data.href = pU
          }
          if (this.$e > 0 || WU && qs(KU)) return void this.ni(KU, WU, rU, TU);
          const {
            event: qU,
            size: lU
          } = WU ? Ps(KU) : {
            event: KU,
            size: Bd(KU)
          };
          this.Qn(KU, qU, lU, rU, TU)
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
          }) : sd
        }
        log(UU) {
          let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "log";
          var aU;
          null === (aU = this._instance.sessionRecording) || void 0 === aU || aU.onRRwebEmit({
            type: 6,
            data: {
              plugin: "rrweb/console@1",
              payload: {
                level: pU,
                trace: [],
                payload: [JSON.stringify(UU)]
              }
            },
            timestamp: Date.now()
          })
        }
        overrideLinkedFlag() {
          this.et.linkedFlagSeen = !0, this.jt(), this.Rn(), this.qt("linked_flag_overridden")
        }
        overrideSampling() {
          var UU;
          null === (UU = this._instance.persistence) || void 0 === UU || UU.register({
            $session_is_sampled: this.sessionId,
            $replay_sample_rate: null
          }), this.jt(), this.Rn(), this.qt("sampling_overridden")
        }
        overrideTrigger(UU) {
          this.$n(UU), this.Rn()
        }
        oi() {
          try {
            var UU;
            const pU = null == ac || null === (UU = ac.location) || void 0 === UU ? void 0 : UU.href;
            if (!pU) return;
            const aU = this.mn(pU);
            if (!aU) return;
            return new URL(aU).hostname || void 0
          } catch (UU) {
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
          return this.Te !== this.Rt.sessionId && 0 !== this.Rt.data.length && this.Rt.data.every((UU => 5 === (null == UU ? void 0 : UU.type) && !zs(UU) && !Bs(UU)))
        }
        li() {
          var UU, pU;
          return null !== (UU = null === (pU = this.re) || void 0 === pU ? void 0 : pU.getPendingTriggerConditions(this.sessionId)) && void 0 !== UU ? UU : []
        }
        ui(UU) {
          if ("buffering" !== UU) return Mc(this.ci) || this._instance.register_for_session({
            [Ud]: []
          }), void(this.ci = void 0);
          const pU = this.li();
          if (0 === pU.length) return Mc(this.ci) || this._instance.register_for_session({
            [Ud]: []
          }), void(this.ci = void 0);
          const aU = pU.join(", "),
            EU = `${this.sessionId}:${aU}`;
          EU !== this.ci && (this.ci = EU, this._instance.register_for_session({
            [Ud]: pU
          }), Hs.info(`buffering: ${aU}`))
        }
        di() {
          var UU;
          return "memory" !== this._instance.config.persistence && !0 !== (null === (UU = this._instance.persistence) || void 0 === UU ? void 0 : UU.hi) && rH.At()
        }
        fi() {
          0 !== this.Rt.data.length && this.Rt.size !== this.pi && 943718.4 >= this.Rt.size && this.di() && (this.pi = this.Rt.size, rH.$t(this.an, this.Rt))
        }
        Ln() {
          if (this.Ee || !this.di()) return;
          this.Ee = !0;
          const UU = rH.Dt(this.an);
          rH.Pt(this.an), nc(UU) && vc(UU.data) && 0 !== UU.data.length && vc(UU.sizes) && UU.sizes.length === UU.data.length && Cc(UU.size) && UU.sessionId === this.Xt && UU.windowId === this.je && (this.Rt.data.length > 0 || (this.Rt = UU))
        }
        Ye() {
          let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          var pU;
          if (this.Nn(), this.ge) return this.Rt;
          if (this.ai()) return this.Rt.size > 943718.4 ? this.tn() : (UU && this.fi(), this.Rt);
          const aU = this.Rt;
          null === (pU = this.re) || void 0 === pU || pU.ensureSamplingDecision(this.sessionId);
          const cU = this.Ge(),
            XU = this.status;
          if (this.ui(XU), "buffering" === XU || "paused" === XU || "disabled" === XU || cU) return !UU || "active" !== XU && "sampled" !== XU || this.fi(), this.Gn(), this.Rt;
          if (this.Rt !== aU) return this.Rt;
          if (aU.data.length > 0) {
            var dU;
            const UU = this.oi();
            Yd(aU).forEach((pU => {
              try {
                var aU;
                null === (aU = this.Be) || void 0 === aU || aU.trackSize(pU.sessionId, pU.size), this.mi(EU(EU(EU(EU({
                  $snapshot_bytes: pU.size,
                  $snapshot_data: pU.data,
                  $session_id: pU.sessionId,
                  $window_id: pU.windowId,
                  $lib: TH.LIB_NAME,
                  $lib_version: TH.LIB_VERSION,
                  $snapshot_host: UU
                }, this.fe > 0 ? {
                  $sdk_debug_replay_throttled_mutations_dropped: this.fe
                } : {}), this.ve > 0 ? {
                  $sdk_debug_replay_oversized_mutations_dropped: this.ve
                } : {}), this.pe > 0 ? {
                  $sdk_debug_replay_oversized_mutation_bytes_dropped: this.pe
                } : {}), this.me > 0 ? {
                  $sdk_debug_replay_unstringifiable_events_dropped: this.me
                } : {}))
              } catch (UU) {
                Hs.warn("could not capture snapshot chunk - skipping it", UU)
              }
            })), Mc(this.pi) || (rH.Pt(this.an), this.pi = void 0), null === (dU = this.re) || void 0 === dU || dU.onFlushComplete()
          }
          return this.tn()
        }
        Jn(UU) {
          var pU;
          const aU = 2 + ((null === (pU = this.Rt) || void 0 === pU ? void 0 : pU.data.length) || 0),
            EU = UU.$session_id,
            cU = this.Rt.sessionId !== EU;
          if (cU || !0 !== this.de && !this.ge && this.Rt.size + UU.$snapshot_bytes + aU > 943718.4) {
            const pU = this.Xt;
            if (this.Rt = this.Ye(), this.Xt !== pU) return;
            cU && this.Rt.data.length > 0 && (this.Rt = this.tn()), this.Rt.sessionId = EU, this.Rt.windowId = UU.$window_id
          }
          this.ge && (this.be || this.Rt.size + UU.$snapshot_bytes + aU > 943718.4) ? this.be = !0 : (this.Rt.size += UU.$snapshot_bytes, this.Rt.data.push(UU.$snapshot_data), this.Rt.sizes.push(UU.$snapshot_bytes), !0 === this.de || this.ge || this.Gn())
        }
        mi(UU) {
          this._instance.capture("$snapshot", UU, {
            _url: this._instance.requestRouter.endpointFor("api", this.oe),
            _noTruncate: !0,
            _batchKey: "recordings",
            skip_client_rate_limiting: !0
          })
        }
        get Qe() {
          var UU, pU;
          const aU = null === (UU = this.Rt) || void 0 === UU ? void 0 : UU.data[(null === (pU = this.Rt) || void 0 === pU ? void 0 : pU.data.length) - 1];
          return aU ? aU.timestamp - this._sessionStartTimestamp : null
        }
        ii() {
          if (!this.Rt || 0 === this.Rt.data.length) return this.tn();
          let UU = -1;
          for (let pU = this.Rt.data.length - 1; pU >= 0; pU--)
            if (4 === this.Rt.data[pU].type) {
              UU = pU;
              break
            } return 0 > UU ? this.tn() : (this.Rt.data = this.Rt.data.slice(UU), this.Rt.sizes = this.Rt.sizes.slice(UU), this.Rt.size = this.Rt.sizes.reduce(((UU, pU) => UU + pU), 0), this.Rt)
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
        qt(UU, pU) {
          this._instance.register_for_session({
            [Hd]: UU
          }), Hs.info(UU.replace("_", " "), pU), "session_id_changed" !== UU && this.Vt("$recording_started", EU({
            reason: UU
          }, pU))
        }
        gi(UU) {
          var pU;
          return 3 === UU.type && -1 !== ss.indexOf(null === (pU = UU.data) || void 0 === pU ? void 0 : pU.source)
        }
        ri(UU) {
          const pU = this.gi(UU);
          pU || !0 === this.de || UU.timestamp - this.le > this.te && (this.de = !0, clearInterval(this.Tn), this.Vt("sessionIdle", {
            eventTimestamp: UU.timestamp,
            lastActivityTimestamp: this.le,
            threshold: this.te,
            bufferLength: this.Rt.data.length,
            bufferSize: this.Rt.size,
            sessionId: this.Xt,
            windowId: this.je
          }), this.Ye());
          const {
            windowId: aU,
            sessionId: EU
          } = this.Yt.checkAndGetSessionAndWindowId(!pU, UU.timestamp);
          let cU = !1;
          if (pU && (this.le = UU.timestamp, this.de)) {
            const pU = "unknown" === this.de;
            this.de = !1, pU || (this.Vt("sessionNoLongerIdle", {
              reason: "user activity",
              type: UU.type
            }), cU = !0)
          }
          const XU = this.Xt !== EU,
            dU = this.je !== aU;
          if (this.je = aU, this.Xt = EU, XU || dU) {
            const UU = XU && !1 !== this.de;
            UU && (this.de = "unknown"), this.He(UU)
          } else if (pU && this.Rn(), cU) {
            var HU;
            const UU = ["sampled", "active"].includes(this.status) || (null === (HU = this.re) || void 0 === HU ? void 0 : HU.hasPendingTriggers(this.sessionId));
            this.he > 0 && UU && this.jt(), this.kn(), this.Mn()
          }
        }
        ze() {
          var UU;
          null === (UU = this.re) || void 0 === UU || UU.clearConditionalRecordingPersistence()
        }
        get sdkDebugProperties() {
          var UU;
          return {
            $recording_status: this.status,
            $sdk_debug_replay_flush_hold_reason: this.Hn,
            $sdk_debug_replay_internal_buffer_length: this.Rt.data.length,
            $sdk_debug_replay_internal_buffer_size: this.Rt.size,
            $sdk_debug_session_start: this._sessionStartTimestamp,
            $sdk_debug_replay_flushed_size: null === (UU = this.Be) || void 0 === UU ? void 0 : UU.currentTrackedSize(this.sessionId),
            $sdk_debug_replay_rrweb_error: this.ke,
            [Xd]: this.yi,
            [dd]: this._e
          }
        }
        get yi() {
          var UU, pU, aU;
          return !!this.se && (null === (UU = null === (pU = vs()) || void 0 === pU || null === (aU = pU.isRecording) || void 0 === aU ? void 0 : aU.call(pU)) || void 0 === UU || UU)
        }
        Dn() {
          var UU;
          if (this.se) return;
          this._e = !0;
          const pU = {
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
            aU = this._instance.config.session_recording;
          for (const [DU, vU] of Object.entries(aU || {}))
            if (DU in pU)
              if ("maskInputOptions" === DU) pU.maskInputOptions = EU({
                password: !0
              }, vU);
              else if ("sampling" === DU) {
            const UU = null != vU ? vU : {},
              aU = {};
            Mc(UU.mousemove) || (aU.mousemove = UU.mousemove), Mc(UU.mouseInteraction) || (aU.mouseInteraction = UU.mouseInteraction), pU.sampling = aU
          } else pU[DU] = vU;
          var cU, XU, dU, HU;
          !0 === (null == aU ? void 0 : aU.captureJsonLd) && !0 !== pU.slimDOMOptions && "all" !== pU.slimDOMOptions && (pU.slimDOMOptions = EU(EU({}, pU.slimDOMOptions), {}, {
            script: !0
          })), this.dn && this.dn.enabled && (pU.recordCanvas = !0, pU.sampling = EU(EU({}, pU.sampling), {}, {
            canvas: this.dn.fps
          }), pU.dataURLOptions = {
            type: "image/webp",
            quality: this.dn.quality
          }, pU.canvasResolutionScale = this.cn, pU.canvasMasking = {
            configured: () => {
              var UU;
              return Ac(null === (UU = this._instance.config.session_recording) || void 0 === UU || null === (UU = UU.canvasCapture) || void 0 === UU ? void 0 : UU.maskRegionsFn)
            },
            regionsFn: UU => {
              var pU;
              const aU = null === (pU = this._instance.config.session_recording) || void 0 === pU || null === (pU = pU.canvasCapture) || void 0 === pU ? void 0 : pU.maskRegionsFn;
              if (Ac(aU)) try {
                var EU;
                return null !== (EU = aU(UU)) && void 0 !== EU ? EU : null
              } catch (UU) {
                return this.Ie || (this.Ie = !0, Hs.warn("canvasCapture.maskRegionsFn threw, canvas frames will be skipped", UU)), null
              }
            }
          }), this.ln && (pU.maskAllInputs = null === (cU = this.ln.maskAllInputs) || void 0 === cU || cU, pU.maskTextSelector = null !== (XU = this.ln.maskTextSelector) && void 0 !== XU ? XU : void 0, pU.blockSelector = null !== (dU = this.ln.blockSelector) && void 0 !== dU ? dU : void 0, pU.maskAllElementAttributes = null !== (HU = this.ln.maskAllElementAttributes) && void 0 !== HU && HU), pU.maskAllElementAttributes && pU.maskAttributeFn && (pU.maskAttributeFn = void 0, this.Ce || (this.Ce = !0, Hs.warn('`maskAllElementAttributes` and `maskAttributeFn` are mutually exclusive, and `maskAttributeFn` is being ignored. Remove one of the two. Note that `maskAllElementAttributes` can also come from your project\'s "Privacy and masking" settings. See https://posthog.com/docs/session-replay/privacy'))), this.un();
          const sU = vs();
          if (!sU) return void Hs.error("_startRecorder was called but rrwebRecord is not available. This indicates something has gone wrong.");
          this.Bn = null !== (UU = this.Bn) && void 0 !== UU ? UU : new bH(sU, {
            refillRate: this._instance.config.session_recording.__mutationThrottlerRefillRate,
            bucketSize: this._instance.config.session_recording.__mutationThrottlerBucketSize,
            onBlockedNode: (UU, pU) => {
              const aU = `Too many mutations on node '${UU}'. Rate limiting. This could be due to SVG animations or something similar`;
              Hs.info(aU, {
                node: pU
              }), this.log("[SessionRecording] " + aU, "warn")
            },
            onDroppedAttributeMutations: UU => this.fe += UU,
            bytesRefillRate: this._instance.config.session_recording.__mutationBytesRefillRate,
            bytesBucketSize: this._instance.config.session_recording.__mutationBytesBucketSize,
            resyncIntervalMs: this.In,
            onDroppedOversizedMutation: UU => {
              0 === this.ve && this.log("[SessionRecording] Dropped an oversized DOM mutation to keep the recording playable. The recording will resync with a full snapshot.", "warn"), this.ve += 1, this.pe += UU
            },
            requestFullSnapshot: () => this.jt()
          });
          const hU = this.vn();
          if (this.se = sU(EU(EU({
              emit: UU => {
                this.onRRwebEmit(UU)
              },
              plugins: hU,
              errorHandler: (UU, pU) => "rrweb" === pU && (this.Me || (this.Me = !0, Hs.error("rrweb internal error - recording will continue but may be incomplete", UU)), !0)
            }, pU), {}, {
              recordAfter: "DOMContentLoaded"
            })), !this.se) return this.ke = !0, void Hs.error("rrweb failed to start - Loss of recording data is possible. Check the browser console for rrweb errors.");
          this.ke = !1, !0 === (null == aU ? void 0 : aU.captureJsonLd) && cc && (null == ac ? void 0 : ac.MutationObserver) && !this._n && (this._n = function(UU, pU, aU) {
            const EU = new WeakMap,
              cU = aU.getCaptureState || (() => !0);
            let XU = YH;
            const dU = function(UU, pU) {
                const aU = pU.attributeFilter;
                return pU.maskAllElementAttributes || pU.maskAttributeFn || (null == aU ? void 0 : aU.length) && !aU.includes("id") ? GH : aU => {
                  const EU = UU.getElementById(aU);
                  return !!EU && "SCRIPT" !== EU.nodeName && (!pU.isRecordedElement || pU.isRecordedElement(EU)) && !cs(EU, pU.blockClass, pU.blockSelector)
                }
              }(UU, aU),
              HU = pU => {
                try {
                  const HU = cU();
                  if (!XU || !1 === HU || !pU.isConnected || pU.ownerDocument !== UU || function(UU, pU) {
                      return cs(UU, pU.blockClass, pU.blockSelector) || cs(UU, pU.maskTextClass, pU.maskTextSelector)
                    }(pU, aU)) return;
                  const sU = function(UU) {
                    let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : GH,
                      aU = arguments.length > 2 ? arguments[2] : void 0;
                    if (!UU || UU.length > YH) return null;
                    try {
                      const EU = JSON.parse(UU),
                        cU = {
                          maskUrl: aU,
                          remainingNodes: 2048,
                          exceeded: !1
                        },
                        XU = vc(EU) ? EU.map((UU => ps(UU, pU, cU))) : ps(EU, pU, cU);
                      if (cU.exceeded || Vc(XU) || vc(XU) && (!XU.length || XU.some(Vc))) return null;
                      const dU = JSON.stringify(XU);
                      return dU.length > 2e4 ? null : [XU, dU]
                    } catch (UU) {
                      return null
                    }
                  }(pU.text, dU, aU.maskUrl);
                  if (!sU) return void EU.delete(pU);
                  const [hU, DU] = sU;
                  if (Vc(HU)) return void EU.set(pU, DU);
                  if (EU.get(pU) !== DU) {
                    if (DU.length > XU) return void(XU = 0);
                    aU.emit(hU) && (EU.set(pU, DU), XU -= DU.length)
                  }
                } catch (UU) {
                  return
                }
              };
            try {
              const aU = new pU((UU => {
                try {
                  if (!XU || !1 === cU()) return;
                  const pU = UU => {
                    for (const pU of Xs(UU)) HU(pU)
                  };
                  for (const aU of UU)
                    if ("childList" === aU.type) as(aU.target) && HU(aU.target), aU.addedNodes.forEach(pU);
                    else if ("characterData" === aU.type) {
                    const UU = aU.target.parentNode;
                    UU && as(UU) && HU(UU)
                  } else "attributes" === aU.type && as(aU.target) && HU(aU.target)
                } catch (UU) {
                  return
                }
              }));
              return aU.observe(UU, {
                attributes: !0,
                attributeFilter: ["type"],
                characterData: !0,
                childList: !0,
                subtree: !0
              }), {
                scan() {
                  let pU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
                  XU && !1 !== cU() && Xs(UU.documentElement).forEach((UU => {
                    pU && EU.delete(UU), HU(UU)
                  }))
                },
                stop: () => aU.disconnect()
              }
            } catch (UU) {
              return {
                scan() {},
                stop() {}
              }
            }
          }(cc, ac.MutationObserver, {
            maskUrl: UU => this.mn(UU),
            attributeFilter: pU.attributeFilter,
            blockClass: pU.blockClass,
            blockSelector: pU.blockSelector,
            isRecordedElement: UU => sU.mirror.getId(UU) > 0,
            maskAllElementAttributes: pU.maskAllElementAttributes,
            maskAttributeFn: pU.maskAttributeFn,
            maskTextClass: pU.maskTextClass,
            maskTextSelector: pU.maskTextSelector,
            getCaptureState: () => {
              var UU;
              return !0 !== (null === (UU = this._instance.config.session_recording) || void 0 === UU ? void 0 : UU.captureJsonLd) || this.Y.urlBlocked || this.Y.isCurrentUrlBlocked() ? null : this.bn()
            },
            emit: UU => this.wn(UU)
          }), this.Y.isCurrentUrlBlocked() && this._n.scan()), this.le = Date.now(), this.de = rc(this.de) ? this.de : "unknown", this.tryAddCustomEvent("$remote_config_received", this.ne), this.Vt("$session_options", {
            sessionRecordingOptions: pU,
            activePlugins: hU.map((UU => null == UU ? void 0 : UU.name))
          }), this.Vt("$posthog_config", {
            config: this._instance.config
          })
        }
        tryAddCustomEvent(UU, pU) {
          return this.Vt(UU, pU)
        }
      };
      Hc.__PosthogExtensions__ = Hc.__PosthogExtensions__ || {}, Hc.__PosthogExtensions__.rrwebPlugins = {
        getRecordConsolePlugin: UU => ({
          name: "rrweb/console@1",
          observer: pc,
          options: UU
        }),
        getRecordNetworkPlugin: UU => ({
          name: "rrweb/network@1",
          observer: SX,
          options: UU
        })
      }, Hc.__PosthogExtensions__.rrweb = {
        record: GE,
        version: "v2",
        wasMaxDepthReached: () => Ea,
        resetMaxDepthState() {
          Ea = !1, aa = !1
        },
        getLastSnapshotCost: () => SU,
        getMutationCost: () => EU({}, tU),
        getDeferredStylesheetStats: () => EU({}, JU),
        getDiscardedDurationSamples: () => xU,
        getObserverInitFailures: () => wa.size ? Array.from(wa) : void 0,
        resetSnapshotCostState() {
          YU = 0, NU = 0, LU = 0, ZU = 0, xU = 0, GU = {
            durationMs: 0,
            stylesheetMs: 0,
            nodeCount: 0,
            cssRuleCount: 0,
            nonDeferrableCssRuleCount: 0,
            deferredStylesheetCount: 0
          }, SU = null, iU = null, jU = [], eU = 0, QU = 0, tU = {
            slowestBatchMs: 0
          }, JU = {
            deferredCount: 0,
            failedCount: 0,
            abandonedCount: 0,
            totalMs: 0,
            slowestSliceMs: 0
          }
        }
      }, Hc.__PosthogExtensions__.initSessionRecording = (UU, pU) => new us(UU, pU)
    }()
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);