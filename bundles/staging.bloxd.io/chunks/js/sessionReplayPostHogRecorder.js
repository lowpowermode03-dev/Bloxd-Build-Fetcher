export const id = 73;
export const ids = [73];
export const modules = {
  43617: () => {
    ! function() {
      function CC(FC) {
        return (CC = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(CC) {
          return typeof CC
        } : function(CC) {
          return CC && "function" == typeof Symbol && CC.constructor === Symbol && CC !== Symbol.prototype ? "symbol" : typeof CC
        })(FC)
      }

      function FC(FC, zC, IC) {
        return (zC = function(FC) {
          var zC = function(FC) {
            if ("object" != CC(FC) || !FC) return FC;
            var zC = FC[Symbol.toPrimitive];
            if (void 0 !== zC) {
              var IC = zC.call(FC, "string");
              if ("object" != CC(IC)) return IC;
              throw new TypeError("@@toPrimitive must return a primitive value.")
            }
            return String(FC)
          }(FC);
          return "symbol" == CC(zC) ? zC : zC + ""
        }(zC)) in FC ? Object.defineProperty(FC, zC, {
          value: IC,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : FC[zC] = IC, FC
      }

      function zC(CC, FC) {
        var zC = Object.keys(CC);
        if (Object.getOwnPropertySymbols) {
          var IC = Object.getOwnPropertySymbols(CC);
          FC && (IC = IC.filter((function(FC) {
            return Object.getOwnPropertyDescriptor(CC, FC).enumerable
          }))), zC.push.apply(zC, IC)
        }
        return zC
      }

      function IC(CC) {
        for (var IC = 1; arguments.length > IC; IC++) {
          var wC = null != arguments[IC] ? arguments[IC] : {};
          IC % 2 ? zC(Object(wC), !0).forEach((function(zC) {
            FC(CC, zC, wC[zC])
          })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(CC, Object.getOwnPropertyDescriptors(wC)) : zC(Object(wC)).forEach((function(FC) {
            Object.defineProperty(CC, FC, Object.getOwnPropertyDescriptor(wC, FC))
          }))
        }
        return CC
      }

      function wC(CC, FC, zC, IC, wC, cC, gC) {
        try {
          var yC = CC[cC](gC),
            kC = yC.value
        } catch (CC) {
          return void zC(CC)
        }
        yC.done ? FC(kC) : Promise.resolve(kC).then(IC, wC)
      }

      function cC(CC) {
        return function() {
          var FC = this,
            zC = arguments;
          return new Promise((function(IC, cC) {
            var gC = CC.apply(FC, zC);

            function yC(CC) {
              wC(gC, IC, cC, yC, kC, "next", CC)
            }

            function kC(CC) {
              wC(gC, IC, cC, yC, kC, "throw", CC)
            }
            yC(void 0)
          }))
        }
      }
      const gC = ["type"];
      var yC = function(CC) {
          return CC[CC.DomContentLoaded = 0] = "DomContentLoaded", CC[CC.Load = 1] = "Load", CC[CC.FullSnapshot = 2] = "FullSnapshot", CC[CC.IncrementalSnapshot = 3] = "IncrementalSnapshot", CC[CC.Meta = 4] = "Meta", CC[CC.Custom = 5] = "Custom", CC[CC.Plugin = 6] = "Plugin", CC
        }({}),
        kC = function(CC) {
          return CC[CC.Mutation = 0] = "Mutation", CC[CC.MouseMove = 1] = "MouseMove", CC[CC.MouseInteraction = 2] = "MouseInteraction", CC[CC.Scroll = 3] = "Scroll", CC[CC.ViewportResize = 4] = "ViewportResize", CC[CC.Input = 5] = "Input", CC[CC.TouchMove = 6] = "TouchMove", CC[CC.MediaInteraction = 7] = "MediaInteraction", CC[CC.StyleSheetRule = 8] = "StyleSheetRule", CC[CC.CanvasMutation = 9] = "CanvasMutation", CC[CC.Font = 10] = "Font", CC[CC.Log = 11] = "Log", CC[CC.Drag = 12] = "Drag", CC[CC.StyleDeclaration = 13] = "StyleDeclaration", CC[CC.Selection = 14] = "Selection", CC[CC.AdoptedStyleSheet = 15] = "AdoptedStyleSheet", CC[CC.CustomElement = 16] = "CustomElement", CC
        }({}),
        GC = function(CC) {
          return CC[CC.MouseUp = 0] = "MouseUp", CC[CC.MouseDown = 1] = "MouseDown", CC[CC.Click = 2] = "Click", CC[CC.ContextMenu = 3] = "ContextMenu", CC[CC.DblClick = 4] = "DblClick", CC[CC.Focus = 5] = "Focus", CC[CC.Blur = 6] = "Blur", CC[CC.TouchStart = 7] = "TouchStart", CC[CC.TouchMove_Departed = 8] = "TouchMove_Departed", CC[CC.TouchEnd = 9] = "TouchEnd", CC[CC.TouchCancel = 10] = "TouchCancel", CC
        }({}),
        vC = function(CC) {
          return CC[CC.Mouse = 0] = "Mouse", CC[CC.Pen = 1] = "Pen", CC[CC.Touch = 2] = "Touch", CC
        }({}),
        pC = function(CC) {
          return CC[CC["2D"] = 0] = "2D", CC[CC.WebGL = 1] = "WebGL", CC[CC.WebGL2 = 2] = "WebGL2", CC
        }({}),
        nC = function(CC) {
          return CC[CC.Play = 0] = "Play", CC[CC.Pause = 1] = "Pause", CC[CC.Seeked = 2] = "Seeked", CC[CC.VolumeChange = 3] = "VolumeChange", CC[CC.RateChange = 4] = "RateChange", CC
        }({}),
        MC = function(CC) {
          return CC[CC.Document = 0] = "Document", CC[CC.DocumentType = 1] = "DocumentType", CC[CC.Element = 2] = "Element", CC[CC.Text = 3] = "Text", CC[CC.CDATA = 4] = "CDATA", CC[CC.Comment = 5] = "Comment", CC
        }({});

      function NC(CC, FC) {
        return -1 !== CC.indexOf(FC)
      }
      "Mobile".toLowerCase(), "Tablet".toLowerCase(), new RegExp("Xbox", "i"), new RegExp("Nintendo", "i"), new RegExp("PlayStation", "i"), new RegExp("Windows", "i"), Date, Date, new RegExp(/[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi.source, "i");
      var iC = /[a-z][a-z0-9+.-]{0,63}:\/\//i;
      new RegExp(`^${iC.source}`, "i"), new RegExp(iC.source, "gi"), "0".repeat(32), "0".repeat(16);
      var tC = {
          Node: ["childNodes", "parentNode", "parentElement", "textContent"],
          ShadowRoot: ["host", "styleSheets"],
          Element: ["shadowRoot"],
          MutationObserver: []
        },
        JC = {
          Node: ["contains", "getRootNode"],
          ShadowRoot: ["getSelection"],
          Element: ["querySelector", "querySelectorAll"],
          MutationObserver: ["constructor"]
        },
        fC = {};

      function UC(CC) {
        if (fC[CC]) return fC[CC];
        const FC = function(CC) {
            var FC, zC;
            const IC = null === (FC = globalThis) || void 0 === FC || null === (FC = FC.Zone) || void 0 === FC || null === (zC = FC.__symbol__) || void 0 === zC ? void 0 : zC.call(FC, CC);
            return IC && globalThis[IC] ? globalThis[IC] : void 0
          }(CC) || globalThis[CC],
          zC = FC.prototype,
          IC = CC in tC ? tC[CC] : void 0,
          wC = Boolean(IC && IC.every((CC => {
            var FC;
            return Boolean(null === (FC = Object.getOwnPropertyDescriptor(zC, CC)) || void 0 === FC || null === (FC = FC.get) || void 0 === FC ? void 0 : FC.toString().includes("[native code]"))
          }))),
          cC = CC in JC ? JC[CC] : void 0,
          gC = Boolean(cC && cC.every((CC => {
            var FC;
            return "function" == typeof zC[CC] && (null === (FC = zC[CC]) || void 0 === FC ? void 0 : FC.toString().includes("[native code]"))
          })));
        if (wC && gC) return fC[CC] = FC.prototype, FC.prototype;
        const yC = document.createElement("iframe");
        yC.style.display = "none";
        let kC = !1;
        try {
          document.body.appendChild(yC);
          const IC = yC.contentWindow;
          if (!IC) return FC.prototype;
          const wC = IC[CC].prototype;
          return wC ? (NC(GC = navigator.userAgent, "AppleWebKit") && !NC(GC, "Chrome") && (yC.classList.add("rr-block", "ph-no-capture"), yC.setAttribute("__rrwebUntaintedPrototype", CC), kC = !0), fC[CC] = wC) : zC
        } catch (CC) {
          return zC
        } finally {
          !kC && yC.parentNode && document.body.removeChild(yC)
        }
        var GC
      }
      var SC = Object.create(null);

      function PC(CC, FC, zC) {
        var IC;
        const wC = SC[CC],
          cC = wC[zC];
        if (cC) return cC.call(FC);
        const gC = UC(CC),
          yC = null === (IC = Object.getOwnPropertyDescriptor(gC, zC)) || void 0 === IC ? void 0 : IC.get;
        return yC ? (wC[zC] = yC, yC.call(FC)) : FC[zC]
      }
      SC.Node = Object.create(null), SC.ShadowRoot = Object.create(null), SC.MutationObserver = Object.create(null), SC.Element = Object.create(null);
      var WC, VC = {};

      function aC(CC, FC, zC) {
        const IC = `${CC}.${String(zC)}`;
        if (VC[IC]) return VC[IC].bind(FC);
        const wC = UC(CC)[zC];
        return "function" != typeof wC ? FC[zC] : (VC[IC] = wC, wC.bind(FC))
      }

      function HC() {
        return UC("MutationObserver").constructor
      }

      function RC(CC, FC, zC) {
        try {
          if (!(FC in CC)) return () => {};
          const IC = CC[FC],
            wC = {
              next: IC
            },
            cC = zC((function() {
              for (var CC = arguments.length, FC = new Array(CC), zC = 0; zC < CC; zC++) FC[zC] = arguments[zC];
              return wC.next.apply(this, FC)
            }));
          return "function" == typeof cC && (cC.prototype = cC.prototype || {}, Object.defineProperties(cC, {
            __rrweb_original__: {
              enumerable: !1,
              value: IC
            },
            __rrweb_layer__: {
              enumerable: !1,
              value: wC
            }
          })), CC[FC] = cC, () => {
            if (CC[FC] === cC) return void(CC[FC] = wC.next);
            const zC = CC => {
              var FC;
              return "function" == typeof CC ? null !== (FC = CC.__rrweb_layer__) && void 0 !== FC ? FC : CC.__posthog_layer__ : void 0
            };
            let IC = CC[FC],
              gC = zC(IC);
            for (; gC;) {
              if (gC.next === cC) return void(gC.next = wC.next);
              IC = gC.next, gC = zC(IC)
            }
          }
        } catch (CC) {
          return () => {}
        }
      }
      var OC = {
        childNodes: CC => PC("Node", CC, "childNodes"),
        parentNode: CC => PC("Node", CC, "parentNode"),
        parentElement: CC => PC("Node", CC, "parentElement"),
        textContent: CC => PC("Node", CC, "textContent"),
        isConnected(CC) {
          if (void 0 === WC) {
            var FC;
            const CC = null === (FC = Object.getOwnPropertyDescriptor(UC("Node"), "isConnected")) || void 0 === FC ? void 0 : FC.get;
            WC = (null == CC ? void 0 : CC.toString().includes("[native code]")) ? CC : null
          }
          return null == WC ? void 0 : WC.call(CC)
        },
        contains: (CC, FC) => aC("Node", CC, "contains")(FC),
        getRootNode: CC => aC("Node", CC, "getRootNode")(),
        host: CC => CC && "host" in CC ? PC("ShadowRoot", CC, "host") : null,
        styleSheets: CC => CC.styleSheets,
        shadowRoot: CC => CC && "shadowRoot" in CC ? PC("Element", CC, "shadowRoot") : null,
        querySelector: (CC, FC) => aC("Element", CC, "querySelector")(FC),
        querySelectorAll: (CC, FC) => aC("Element", CC, "querySelectorAll")(FC),
        mutationObserver: HC,
        patch: RC
      };

      function bC() {
        try {
          if ("undefined" != typeof performance && performance.now) return performance.now()
        } catch (CC) {}
        return Date.now()
      }
      var xC = 0,
        ZC = 0;

      function EC() {
        xC += 1
      }

      function QC() {
        return xC
      }

      function DC(CC, FC) {
        return (FC !== xC || CC > 6e4) && (ZC += 1, !0)
      }
      var uC = 0,
        qC = 0,
        dC = 0,
        hC = {
          durationMs: 0,
          stylesheetMs: 0,
          nodeCount: 0,
          cssRuleCount: 0,
          nonDeferrableCssRuleCount: 0,
          deferredStylesheetCount: 0
        },
        TC = null,
        BC = null,
        XC = [],
        mC = 0,
        LC = 0,
        lC = {
          slowestBatchMs: 0
        },
        eC = {
          deferredCount: 0,
          failedCount: 0,
          abandonedCount: 0,
          totalMs: 0,
          slowestSliceMs: 0
        };

      function sC(CC) {
        var FC;
        (uC += 1) > 1 || (hC = {
          durationMs: 0,
          stylesheetMs: 0,
          nodeCount: 0,
          cssRuleCount: 0,
          nonDeferrableCssRuleCount: 0,
          deferredStylesheetCount: 0
        }, XC = [], mC = 0, BC = (FC = CC) && FC > 0 ? FC : null, qC = bC(), dC = xC)
      }

      function jC() {
        return 0 === uC ? TC || {
          durationMs: 0,
          stylesheetMs: 0,
          nodeCount: 0,
          cssRuleCount: 0,
          nonDeferrableCssRuleCount: 0,
          deferredStylesheetCount: 0
        } : (uC -= 1) > 0 ? hC : (hC.durationMs = bC() - qC, hC.deferredStylesheetCount = mC, eC.deferredCount += mC, BC = null, DC(hC.durationMs, dC) ? hC : TC = hC)
      }

      function KC(CC, FC, zC) {
        let IC = CC.length;
        if (zC >= 32) return IC;
        for (let wC = 0; CC.length > wC; wC++) {
          const cC = CC[wC];
          try {
            const CC = cC.cssRules;
            if (CC && CC.length) IC += KC(CC, FC, zC + 1);
            else if (FC && cC.styleSheet) {
              const CC = cC.styleSheet;
              if (!FC.has(CC)) {
                FC.add(CC);
                const wC = CC.rules || CC.cssRules;
                wC && (IC += KC(wC, FC, zC + 1))
              }
            }
          } catch (CC) {}
        }
        return IC
      }

      function YC(CC) {
        if (0 === uC) return;
        const FC = KC(CC, null, 0);
        hC.cssRuleCount += FC, LC > 0 && (hC.nonDeferrableCssRuleCount += FC)
      }

      function rC(CC) {
        LC += 1;
        try {
          return CC()
        } finally {
          LC -= 1
        }
      }

      function AC(CC) {
        uC > 0 && (hC.stylesheetMs += CC)
      }

      function oC(CC) {
        if (0 === uC || null === BC) return !1;
        const FC = hC.cssRuleCount - hC.nonDeferrableCssRuleCount;
        return FC >= BC || FC + function(CC) {
          try {
            const FC = CC && (CC.rules || CC.cssRules);
            if (!FC) return 0;
            const zC = new WeakSet;
            return zC.add(CC), KC(FC, zC, 0)
          } catch (CC) {
            return 0
          }
        }(CC) > BC
      }

      function CF() {
        const CC = XC;
        return XC = [], CC
      }

      function FF() {
        eC.failedCount += 1
      }

      function zF(CC) {
        CC > 0 && (eC.abandonedCount += CC)
      }

      function IF(CC) {
        return IF = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(CC) {
          return typeof CC
        } : function(CC) {
          return CC && "function" == typeof Symbol && CC.constructor === Symbol && CC !== Symbol.prototype ? "symbol" : typeof CC
        }, IF(CC)
      }

      function wF(CC, FC, zC) {
        return (FC = function(CC) {
          var FC = function(CC) {
            if ("object" != IF(CC) || !CC) return CC;
            var FC = CC[Symbol.toPrimitive];
            if (void 0 !== FC) {
              var zC = FC.call(CC, "string");
              if ("object" != IF(zC)) return zC;
              throw new TypeError("@@toPrimitive must return a primitive value.")
            }
            return String(CC)
          }(CC);
          return "symbol" == IF(FC) ? FC : FC + ""
        }(FC)) in CC ? Object.defineProperty(CC, FC, {
          value: zC,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : CC[FC] = zC, CC
      }

      function cF(CC) {
        return CC.nodeType === CC.ELEMENT_NODE
      }

      function gF(CC) {
        const FC = CC && "host" in CC && "mode" in CC && OC.host(CC) || null;
        return Boolean(FC && "shadowRoot" in FC && OC.shadowRoot(FC) === CC)
      }

      function yF(CC) {
        return "[object ShadowRoot]" === {}.toString.call(CC)
      }

      function kF(CC) {
        return CC.includes(" background-clip: text;") && !CC.includes(" -webkit-background-clip: text;") && (CC = CC.replace(/\sbackground-clip:\s*text;/g, " -webkit-background-clip: text; background-clip: text;")), CC
      }

      function GF(CC) {
        const {
          cssText: FC
        } = CC;
        if (3 > FC.split('"').length) return FC;
        const zC = ["@import", `url(${JSON.stringify(CC.href)})`];
        return "" === CC.layerName ? zC.push("layer") : CC.layerName && zC.push(`layer(${CC.layerName})`), CC.supportsText && zC.push(`supports(${CC.supportsText})`), CC.media.length && zC.push(CC.media.mediaText), zC.join(" ") + ";"
      }
      var vF = 0;

      function pF(CC) {
        const FC = 0 === vF,
          zC = FC ? bC() : 0;
        vF += 1;
        try {
          const FC = CC.rules || CC.cssRules;
          if (!FC) return null;
          YC(FC);
          let zC = CC.href;
          return !zC && CC.ownerNode && (zC = CC.ownerNode.baseURI), kF(Array.from(FC, (CC => nF(CC, zC))).join(""))
        } catch (CC) {
          return null
        } finally {
          vF -= 1, FC && AC(bC() - zC)
        }
      }

      function nF(CC, FC) {
        if (NF(CC)) {
          let FC;
          try {
            FC = pF(CC.styleSheet) || GF(CC)
          } catch (zC) {
            FC = CC.cssText
          }
          try {
            var zC;
            if (FC && (null === (zC = CC.styleSheet) || void 0 === zC ? void 0 : zC.href)) return ZF(FC, CC.styleSheet.href)
          } catch (CC) {}
          return FC
        } {
          let zC = CC.cssText;
          return iF(CC) && CC.selectorText.includes(":") && (zC = MF(zC)), FC ? ZF(zC, FC) : zC
        }
      }

      function MF(CC) {
        return CC.replace(/(\[(?:[\w-]+)[^\\])(:(?:[\w-]+)\])/gm, "$1\\$2")
      }

      function NF(CC) {
        return "styleSheet" in CC
      }

      function iF(CC) {
        return "selectorText" in CC
      }
      var tF = /^-?[A-Za-z_][\w-]*$/,
        JF = /^-?[A-Za-z_][\w-]*(\.-?[A-Za-z_][\w-]*)*$/;

      function fF(CC) {
        const FC = [];
        let zC = !1,
          IC = null;
        const wC = new Map;

        function cC(CC) {
          const wC = FC.pop();
          if ("group" === wC.kind) {
            if (null === CC) {
              for (; FC.length > 0 && "group" === FC[FC.length - 1].kind;) FC.pop();
              return void cC(null)
            }
            const zC = FC[FC.length - 1];
            return zC.parts.push(CC), void(zC.index += 1)
          }
          if (!wC.importRule) return zC = !0, void(IC = CC);
          gC(FC[FC.length - 1], wC.importRule, CC)
        }

        function gC(CC, FC, zC) {
          try {
            let wC;
            try {
              wC = zC || GF(FC)
            } catch (CC) {
              wC = FC.cssText
            }
            try {
              var IC;
              wC && (null === (IC = FC.styleSheet) || void 0 === IC ? void 0 : IC.href) && (wC = ZF(wC, FC.styleSheet.href))
            } catch (CC) {}
            wC && CC.parts.push(wC), CC.index += 1
          } catch (CC) {
            cC(null)
          }
        }

        function yC(CC) {
          const zC = CC.rules[CC.index];
          if ("sheet" === CC.kind && NF(zC)) {
            const IC = wC.get(zC);
            return null === IC ? (CC.parts.push(zC.cssText), void(CC.index += 1)) : IC ? void FC.push({
              kind: "sheet",
              sheet: IC.sheet,
              rules: IC.rules,
              sheetHref: IC.sheetHref,
              index: 0,
              parts: [],
              importRule: zC
            }) : void gC(CC, zC, null)
          }
          if (function(CC, zC) {
              try {
                const IC = function(CC) {
                  const FC = CC;
                  if (!FC.cssRules || 0 === FC.cssRules.length) return null;
                  if (FC.media && "string" == typeof FC.media.mediaText) return `@media ${FC.media.mediaText} {`;
                  if (iF(CC)) {
                    if ("number" == typeof FC.type && 1 !== FC.type) return null;
                    const zC = FC.style ? FC.style.cssText : "";
                    return `${CC.selectorText} {${zC?" "+zC:""}`
                  }
                  if ("containerName" in FC) return "string" != typeof FC.containerQuery || FC.containerName && !tF.test(FC.containerName) ? null : `@container ${FC.containerName?`${FC.containerName} `:""}${FC.containerQuery} {`;
                  if ("string" == typeof FC.conditionText) {
                    let IC = "";
                    try {
                      var zC;
                      IC = (null === (zC = CC.constructor) || void 0 === zC ? void 0 : zC.name) || ""
                    } catch (CC) {
                      return null
                    }
                    return "" === IC || "Object" === IC || "CSSSupportsRule" === IC ? `@supports ${FC.conditionText} {` : null
                  }
                  return "string" == typeof FC.name ? "keyText" in FC.cssRules[0] ? tF.test(FC.name) ? `@keyframes ${FC.name} {` : null : "" === FC.name ? "@layer {" : JF.test(FC.name) ? `@layer ${FC.name} {` : null : null
                }(CC);
                if (null === IC) return !1;
                const wC = zC.sheetHref;
                return FC.push({
                  kind: "group",
                  rules: Array.from(CC.cssRules),
                  sheetHref: wC,
                  index: 0,
                  parts: [],
                  prelude: wC ? ZF(IC, wC) : IC,
                  fixColons: "sheet" === zC.kind && iF(CC) && CC.selectorText.includes(":")
                }), !0
              } catch (CC) {
                return !1
              }
            }(zC, CC)) return;
          let IC = zC.cssText;
          "sheet" === CC.kind && iF(zC) && zC.selectorText.includes(":") && (IC = MF(IC)), CC.parts.push(CC.sheetHref ? ZF(IC, CC.sheetHref) : IC), CC.index += 1
        }
        return function(CC) {
          try {
            const zC = CC.rules || CC.cssRules;
            if (!zC) return !1;
            YC(zC);
            let IC = CC.href;
            !IC && CC.ownerNode && (IC = CC.ownerNode.baseURI);
            const cC = Array.from(zC);
            return FC.push({
                kind: "sheet",
                sheet: CC,
                rules: cC,
                sheetHref: IC,
                index: 0,
                parts: [],
                importRule: null
              }),
              function(CC, FC) {
                const zC = [{
                  sheet: FC,
                  rules: CC,
                  index: 0
                }];
                for (; zC.length > 0;) {
                  const FC = zC[zC.length - 1];
                  if (FC.index >= FC.rules.length) {
                    zC.pop();
                    continue
                  }
                  const IC = FC.rules[FC.index];
                  if (FC.index += 1, !NF(IC) || wC.has(IC)) continue;
                  let cC = null;
                  try {
                    cC = IC.styleSheet
                  } catch (CC) {
                    wC.set(IC, null);
                    continue
                  }
                  if (cC && !zC.some((CC => CC.sheet === cC))) try {
                    const CC = cC.rules || cC.cssRules;
                    if (!CC) continue;
                    YC(CC);
                    let FC = cC.href;
                    !FC && cC.ownerNode && (FC = cC.ownerNode.baseURI);
                    const gC = Array.from(CC);
                    wC.set(IC, {
                      sheet: cC,
                      rules: gC,
                      sheetHref: FC
                    }), zC.push({
                      sheet: cC,
                      rules: gC,
                      index: 0
                    })
                  } catch (CC) {}
                }
              }(cC, CC), !0
          } catch (CC) {
            return !1
          }
        }(CC) || (zC = !0), {
          advance(CC) {
            if (zC) return !0;
            const wC = bC();
            let gC = CC > 0 ? CC : 1;
            try {
              for (; !zC && gC > 0;) {
                const zC = FC[FC.length - 1];
                if (zC.index >= zC.rules.length) {
                  let FC = null;
                  try {
                    if ("group" === zC.kind) {
                      const CC = zC.prelude + zC.parts.join("") + "}";
                      FC = zC.fixColons ? MF(CC) : CC
                    } else FC = kF(zC.parts.join(""))
                  } catch (CC) {}
                  cC(FC)
                } else {
                  gC -= 1;
                  try {
                    yC(zC)
                  } catch (CC) {
                    cC(null)
                  }
                }
              }
            } catch (CC) {
              zC = !0, IC = null
            } finally {
              AC(bC() - wC)
            }
            return zC
          },
          text: () => zC ? IC : null,
          remainingRules() {
            if (zC) return 0;
            let CC = 0;
            for (const zC of FC) CC += zC.rules.length - zC.index;
            return CC
          }
        }
      }
      var UF = class {
        constructor() {
          wF(this, "idNodeMap", new Map), wF(this, "nodeMetaMap", new WeakMap)
        }
        getId(CC) {
          var FC, zC;
          return CC && null !== (FC = null === (zC = this.getMeta(CC)) || void 0 === zC ? void 0 : zC.id) && void 0 !== FC ? FC : -1
        }
        getNode(CC) {
          return this.idNodeMap.get(CC) || null
        }
        getIds() {
          return Array.from(this.idNodeMap.keys())
        }
        getMeta(CC) {
          return this.nodeMetaMap.get(CC) || null
        }
        removeNodeFromMap(CC) {
          const FC = this.getId(CC);
          if (this.idNodeMap.delete(FC), CC.childNodes && CC.childNodes.forEach((CC => this.removeNodeFromMap(CC))), cF(CC)) {
            const FC = OC.shadowRoot(CC);
            FC && this.removeNodeFromMap(FC), "IFRAME" === CC.nodeName && CC.contentDocument && this.removeNodeFromMap(CC.contentDocument)
          }
        }
        has(CC) {
          return this.idNodeMap.has(CC)
        }
        hasNode(CC) {
          return this.nodeMetaMap.has(CC)
        }
        add(CC, FC) {
          this.idNodeMap.set(FC.id, CC), this.nodeMetaMap.set(CC, FC)
        }
        replace(CC, FC) {
          const zC = this.getNode(CC);
          if (zC) {
            const CC = this.nodeMetaMap.get(zC);
            CC && this.nodeMetaMap.set(FC, CC)
          }
          this.idNodeMap.set(CC, FC)
        }
        reset() {
          this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
        }
      };

      function SF(CC) {
        let {
          element: FC,
          maskInputOptions: zC,
          tagName: IC,
          type: wC,
          value: cC,
          maskInputFn: gC
        } = CC, yC = cC || "";
        const kC = wC && PF(wC);
        return (zC[IC.toLowerCase()] || kC && zC[kC]) && (yC = gC ? gC(yC, FC) : "*".repeat(yC.length)), yC
      }

      function PF(CC) {
        return CC.toLowerCase()
      }
      var WF = new Set(["rr_width", "rr_height", "rr_left", "rr_top", "rr_position", "rr_transform", "rr_display", "rr_scrollleft", "rr_scrolltop", "rr_mediastate", "rr_open_mode"]);

      function VF(CC) {
        let {
          element: FC,
          name: zC,
          value: IC,
          maskAllElementAttributes: wC,
          maskAttributeFn: cC,
          isGenerated: gC = !1
        } = CC;
        return IC ? wC ? gC && WF.has(PF(zC)) ? IC : "*".repeat(IC.length) : cC ? cC(zC, IC, FC) : IC : IC
      }
      var aF = "__rrweb_original__";

      function HF(CC) {
        try {
          const FC = CC.type;
          return CC.hasAttribute("data-rr-is-password") ? "password" : FC ? PF(FC) : null
        } catch (CC) {
          return null
        }
      }
      var RF = /url\((?:(')([^']*)'|(")(.*?)"|([^)]*))\)/gm,
        OF = /^(?:[a-z+]+:)?\/\//i,
        bF = /^www\..*/i,
        xF = /^(data:)([^,]*),(.*)/i;

      function ZF(CC, FC) {
        return (CC || "").replace(RF, ((CC, zC, IC, wC, cC, gC) => {
          const yC = IC || cC || gC,
            kC = zC || wC || "";
          if (!yC) return CC;
          if (OF.test(yC) || bF.test(yC)) return `url(${kC}${yC}${kC})`;
          if (xF.test(yC)) return `url(${kC}${yC}${kC})`;
          if ("/" === yC[0]) return `url(${kC}${function(CC){let FC="";return FC=CC.indexOf("//")>-1?CC.split("/").slice(0,3).join("/"):CC.split("/")[0],FC=FC.split("?")[0],FC}(FC)+yC}${kC})`;
          const GC = FC.split("/"),
            vC = yC.split("/");
          GC.pop();
          for (const FC of vC) "." !== FC && (".." === FC ? GC.pop() : GC.push(FC));
          return `url(${kC}${GC.join("/")}${kC})`
        }))
      }
      var EF, QF, DF = new Map,
        uF = 1,
        qF = new RegExp("[^a-z0-9-_:]");

      function dF() {
        return uF++
      }
      var hF = !1,
        TF = /^[^ \t\n\r\u000c]+/,
        BF = /^[, \t\n\r\u000c]+/,
        XF = new WeakMap;

      function mF(CC, FC) {
        return FC && "" !== FC.trim() ? LF(CC, FC) : FC
      }

      function LF(CC, FC) {
        let zC = XF.get(CC);
        if (zC || (zC = CC.createElement("a"), XF.set(CC, zC)), FC) {
          if (FC.startsWith("blob:") || FC.startsWith("data:")) return FC
        } else FC = "";
        return zC.setAttribute("href", FC), zC.href
      }

      function lF(CC, FC) {
        return (null == FC ? void 0 : FC.maxBase64ImageLength) ? function(CC, FC) {
          return FC && CC.length > FC ? "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPgogIDxkZWZzPgogICAgPHBhdHRlcm4gaWQ9InN0cmlwZXMiIHBhdHRlcm5Vbml0cz0idXNlclNwYWNlT25Vc2UiIHdpZHRoPSIxNiIgaGVpZ2h0PSIxNiI+CiAgICAgIDxyZWN0IHdpZHRoPSIxNiIgaGVpZ2h0PSIxNiIgZmlsbD0iYmxhY2siLz4KICAgICAgPHBhdGggZD0iTTggMEgxNkwwIDE2VjhMOCAwWiIgZmlsbD0iIzJEMkQyRCIvPgogICAgICA8cGF0aCBkPSJNMTYgOFYxNkg4TDE2IDhaIiBmaWxsPSIjMkQyRDJEIi8+CiAgICA8L3BhdHRlcm4+CiAgPC9kZWZzPgogIDxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjc3RyaXBlcykiLz4KPC9zdmc+Cg==" : CC
        }(CC, FC.maxBase64ImageLength) : CC
      }

      function eF(CC, FC, zC, IC, wC, cC) {
        if (!IC) return IC;
        if ("src" === zC || "href" === zC && ("use" !== FC || "#" !== IC[0])) {
          if ("link" === FC && wC) {
            var gC;
            const CC = null === (gC = wC.sheet) || void 0 === gC ? void 0 : gC.href;
            if (CC) return CC
          }
          const zC = mF(CC, IC);
          if (zC.startsWith("data:")) {
            if ("img" === FC && wC) {
              let CC = zC;
              return ((null == cC ? void 0 : cC.type) || void 0 !== (null == cC ? void 0 : cC.quality)) && (CC = function(CC, FC, zC, IC) {
                if (1e5 > FC.length) return FC;
                if (!CC.complete || 0 === CC.naturalWidth) return FC;
                if (CC.naturalWidth > 4096 || CC.naturalHeight > 4096) return FC;
                const wC = DF.get(FC);
                if (wC && wC.type === zC && wC.quality === IC) return wC.result;
                try {
                  const wC = document.createElement("canvas");
                  wC.width = CC.naturalWidth, wC.height = CC.naturalHeight;
                  const cC = wC.getContext("2d");
                  if (!cC) return FC;
                  cC.drawImage(CC, 0, 0);
                  const gC = wC.toDataURL(zC || "image/webp", null != IC ? IC : .4),
                    yC = FC.length > gC.length ? gC : FC;
                  if (DF.size >= 10) {
                    const CC = DF.keys().next().value;
                    void 0 !== CC && DF.delete(CC)
                  }
                  return DF.set(FC, {
                    type: zC,
                    quality: IC,
                    result: yC
                  }), yC
                } catch (CC) {
                  return FC
                }
              }(wC, zC, cC.type, cC.quality)), lF(CC, cC)
            }
            if ("image" === FC) return lF(zC, cC)
          }
          return zC
        }
        if ("xlink:href" === zC && "#" !== IC[0]) {
          const zC = mF(CC, IC);
          return "image" === FC && zC.startsWith("data:") ? lF(zC, cC) : zC
        }
        return "background" !== zC || "table" !== FC && "td" !== FC && "th" !== FC ? "srcset" === zC ? function(CC, FC) {
          if ("" === FC.trim()) return FC;
          let zC = 0;

          function IC(CC) {
            let IC;
            const wC = CC.exec(FC.substring(zC));
            return wC ? (IC = wC[0], zC += IC.length, IC) : ""
          }
          const wC = [];
          for (; IC(BF), FC.length > zC;) {
            let cC = IC(TF);
            if ("," === cC.slice(-1)) cC = mF(CC, cC.substring(0, cC.length - 1)), wC.push(cC);
            else {
              let IC = "";
              cC = mF(CC, cC);
              let gC = !1;
              for (;;) {
                const CC = FC.charAt(zC);
                if ("" === CC) {
                  wC.push((cC + IC).trim());
                  break
                }
                if (gC) ")" === CC && (gC = !1);
                else {
                  if ("," === CC) {
                    zC += 1, wC.push((cC + IC).trim());
                    break
                  }
                  "(" === CC && (gC = !0)
                }
                IC += CC, zC += 1
              }
            }
          }
          return wC.join(", ")
        }(CC, IC) : "style" === zC ? ZF(IC, LF(CC)) : "object" === FC && "data" === zC ? mF(CC, IC) : IC : mF(CC, IC)
      }

      function sF(CC, FC, zC) {
        return ("video" === CC || "audio" === CC) && "autoplay" === PF(FC)
      }

      function jF(CC) {
        return "string" == typeof CC && PF(CC).split(/\s+/).includes("stylesheet")
      }

      function KF(CC, FC, zC) {
        if (!CC) return !1;
        if (CC.nodeType !== CC.ELEMENT_NODE) return !!zC && KF(OC.parentNode(CC), FC, zC);
        for (let IC = CC.classList.length; IC--;)
          if (FC.test(CC.classList[IC])) return !0;
        return !!zC && KF(OC.parentNode(CC), FC, zC)
      }

      function YF(CC, FC, zC, IC) {
        let wC;
        if (cF(CC)) {
          if (wC = CC, !OC.childNodes(wC).length) return !1
        } else {
          if (null === OC.parentElement(CC)) return !1;
          wC = OC.parentElement(CC)
        }
        try {
          if ("string" == typeof FC) {
            if (IC) {
              if (wC.closest(`.${FC}`)) return !0
            } else if (wC.classList.contains(FC)) return !0
          } else if (KF(wC, FC, IC)) return !0;
          if (zC)
            if (IC) {
              if (wC.closest(zC)) return !0
            } else if (wC.matches(zC)) return !0
        } catch (CC) {}
        return !1
      }

      function rF(CC, FC, zC) {
        const IC = CC.removeEventListener;
        "function" == typeof IC && IC.call(CC, FC, zC)
      }
      var AF = new Map;

      function oF(CC, FC) {
        return Array.from(CC.styleSheets).find((CC => CC.href === FC))
      }

      function Cz(CC) {
        return null == CC ? "" : CC.toLowerCase()
      }
      var Fz = !1,
        zz = !1;

      function Iz(CC, FC) {
        const {
          doc: zC,
          mirror: IC,
          blockClass: wC,
          blockSelector: cC,
          maskTextClass: gC,
          maskTextSelector: yC,
          skipChild: kC = !1,
          inlineStylesheet: GC = !0,
          maskInputOptions: vC = {},
          maskTextFn: pC,
          maskInputFn: nC,
          maskAllElementAttributes: NC = !1,
          maskAttributeFn: iC,
          slimDOMOptions: tC,
          dataURLOptions: JC = {},
          inlineImages: fC = !1,
          recordCanvas: UC = !1,
          canvasMaskingConfigured: SC,
          onSerialize: PC,
          onIframeLoad: WC,
          iframeLoadTimeout: VC = 5e3,
          onIframeListenerRegistered: aC,
          onStylesheetLoad: HC,
          stylesheetLoadTimeout: RC = 5e3,
          keepIframeSrcFn: bC = () => !1,
          newlyAddedElement: xC = !1,
          depth: ZC = 0,
          maxDepth: EC = 50
        } = FC;
        let {
          needsMask: QC
        } = FC, {
          preserveWhiteSpace: DC = !0
        } = FC;
        if (ZC >= EC) return zz = !0, Fz || (Fz = !0, console.warn(`[rrweb-snapshot] DOM tree depth exceeded max depth of ${EC}. Children beyond this depth will not be recorded. This may indicate deeply nested DOM structures.`)), null;
        QC || (QC = YF(CC, gC, yC, void 0 === QC)), uC > 0 && (hC.nodeCount += 1);
        const qC = function(CC, FC) {
          const {
            doc: zC,
            mirror: IC,
            blockClass: wC,
            blockSelector: cC,
            needsMask: gC,
            inlineStylesheet: yC,
            maskInputOptions: kC = {},
            maskTextFn: GC,
            maskInputFn: vC,
            maskAllElementAttributes: pC = !1,
            maskAttributeFn: nC,
            dataURLOptions: NC = {},
            inlineImages: iC,
            recordCanvas: tC,
            canvasMaskingConfigured: JC,
            keepIframeSrcFn: fC,
            newlyAddedElement: UC = !1
          } = FC, SC = function(CC, FC) {
            if (!FC.hasNode(CC)) return;
            const zC = FC.getId(CC);
            return 1 === zC ? void 0 : zC
          }(zC, IC);
          switch (CC.nodeType) {
            case CC.DOCUMENT_NODE:
              return "CSS1Compat" !== CC.compatMode ? {
                type: MC.Document,
                childNodes: [],
                compatMode: CC.compatMode
              } : {
                type: MC.Document,
                childNodes: []
              };
            case CC.DOCUMENT_TYPE_NODE:
              return {
                type: MC.DocumentType, name: CC.name, publicId: CC.publicId, systemId: CC.systemId, rootId: SC
              };
            case CC.ELEMENT_NODE:
              return function(CC, FC) {
                const {
                  doc: zC,
                  blockClass: IC,
                  blockSelector: wC,
                  inlineStylesheet: cC,
                  maskInputOptions: gC = {},
                  maskInputFn: yC,
                  maskAllElementAttributes: kC = !1,
                  maskAttributeFn: GC,
                  dataURLOptions: vC = {},
                  inlineImages: pC,
                  recordCanvas: nC,
                  canvasMaskingConfigured: NC,
                  keepIframeSrcFn: iC,
                  newlyAddedElement: tC = !1,
                  rootId: JC
                } = FC, fC = function(CC, FC, zC) {
                  try {
                    if ("string" == typeof FC) {
                      if (CC.classList.contains(FC)) return !0
                    } else
                      for (let zC = CC.classList.length; zC--;)
                        if (FC.test(CC.classList[zC])) return !0;
                    if (zC) return CC.matches(zC)
                  } catch (CC) {}
                  return !1
                }(CC, IC, wC), UC = function(CC) {
                  if (CC instanceof HTMLFormElement) return "form";
                  const FC = PF(CC.tagName);
                  return qF.test(FC) ? "div" : FC
                }(CC), SC = new Set;
                let PC = {};
                const WC = CC.attributes.length;
                for (let MC = 0; WC > MC; MC++) {
                  const FC = CC.attributes[MC];
                  sF(UC, FC.name) || (PC[FC.name] = eF(zC, UC, PF(FC.name), FC.value, CC, vC))
                }
                if ("link" === UC && cC && !fC && jF(PC.rel)) {
                  let FC = CC.sheet;
                  if (!FC) {
                    const IC = function(CC) {
                      return CC.href
                    }(CC);
                    IC && (FC = oF(zC, IC), !FC && IC.includes(".css")) && (FC = oF(zC, window.location.origin + "/" + IC.replace(window.location.href, "")))
                  }
                  let IC = null;
                  FC && (oC(FC) ? uC > 0 && (XC.push(CC), mC += 1) : IC = pF(FC)), IC && (delete PC.rel, delete PC.href, PC._cssText = IC)
                }
                var VC;
                if ("style" === UC && CC.sheet && !(CC.innerText || OC.textContent(CC) || "").trim().length) {
                  const FC = rC((() => pF(CC.sheet)));
                  FC && (PC._cssText = FC)
                }
                if ("input" === UC || "textarea" === UC || "select" === UC) {
                  const FC = CC.value,
                    zC = CC.checked;
                  "radio" !== PC.type && "checkbox" !== PC.type && "submit" !== PC.type && "button" !== PC.type && FC ? PC.value = SF({
                    element: CC,
                    type: HF(CC),
                    tagName: UC,
                    value: FC,
                    maskInputOptions: gC,
                    maskInputFn: yC
                  }) : zC && (PC.checked = zC)
                }
                if ("option" === UC && (CC.selected && !gC.select ? PC.selected = !0 : delete PC.selected), "dialog" === UC && CC.open) {
                  try {
                    PC.rr_open_mode = CC.matches("dialog:modal") ? "modal" : "non-modal"
                  } catch (CC) {
                    PC.rr_open_mode = "modal", PC.ph_rr_could_not_detect_modal = !0
                  }
                  SC.add("rr_open_mode")
                }
                if ("canvas" === UC && nC && !(null == NC ? void 0 : NC())) try {
                  if ("2d" === CC.__context)(function(CC) {
                    const FC = CC.getContext("2d");
                    if (!FC) return !0;
                    for (let zC = 0; CC.width > zC; zC += 50)
                      for (let IC = 0; CC.height > IC; IC += 50) {
                        const wC = FC.getImageData,
                          cC = aF in wC ? wC[aF] : wC;
                        let gC;
                        try {
                          gC = cC.call(FC, zC, IC, Math.min(50, CC.width - zC), Math.min(50, CC.height - IC))
                        } catch (CC) {
                          return !1
                        }
                        if (new Uint32Array(gC.data.buffer).some((CC => 0 !== CC))) return !1
                      }
                    return !0
                  })(CC) || (PC.rr_dataURL = CC.toDataURL(vC.type, vC.quality));
                  else if (!("__context" in CC)) {
                    const FC = CC.toDataURL(vC.type, vC.quality),
                      IC = zC.createElement("canvas");
                    IC.width = CC.width, IC.height = CC.height, FC !== IC.toDataURL(vC.type, vC.quality) && (PC.rr_dataURL = FC)
                  }
                } catch (CC) {
                  "SecurityError" === (null == (VC = CC) ? void 0 : VC.name) ? hF || (hF = !0, console.warn("Cannot read canvas pixels, so this canvas is left out of the recording. A cross-origin image or video drawn into it taints it.", VC)): console.warn("Cannot read canvas pixels, so this canvas is left out of the recording.", VC)
                }
                let aC, HC = !1;
                if ("img" === UC && pC) {
                  EF || (EF = zC.createElement("canvas"), QF = EF.getContext("2d"));
                  const FC = CC,
                    IC = FC.currentSrc || FC.getAttribute("src") || "<unknown-src>",
                    wC = FC.crossOrigin,
                    cC = (FC, zC) => HC ? VF({
                      element: CC,
                      name: FC,
                      value: zC,
                      maskAllElementAttributes: kC,
                      maskAttributeFn: GC
                    }) : zC,
                    gC = () => {
                      rF(FC, "load", gC);
                      try {
                        EF.width = FC.naturalWidth, EF.height = FC.naturalHeight, QF.drawImage(FC, 0, 0);
                        const CC = EF.toDataURL(vC.type, vC.quality);
                        PC.rr_dataURL = cC("rr_dataURL", CC)
                      } catch (CC) {
                        if ("anonymous" !== FC.crossOrigin) return FC.crossOrigin = "anonymous", void(FC.complete && 0 !== FC.naturalWidth ? gC() : FC.addEventListener("load", gC));
                        console.warn(`Cannot inline img src=${IC}! Error: ${CC}`)
                      }
                      "anonymous" === FC.crossOrigin && (wC ? PC.crossOrigin = cC("crossOrigin", wC) : FC.removeAttribute("crossorigin"))
                    };
                  FC.complete && 0 !== FC.naturalWidth ? gC() : FC.addEventListener("load", gC)
                }
                if ("audio" === UC || "video" === UC) {
                  const FC = PC;
                  FC.rr_mediaState = CC.paused ? "paused" : "played", SC.add("rr_mediaState"), FC.rr_mediaCurrentTime = CC.currentTime, FC.rr_mediaPlaybackRate = CC.playbackRate, FC.rr_mediaMuted = CC.muted, FC.rr_mediaLoop = CC.loop, FC.rr_mediaVolume = CC.volume
                }
                if (tC || (CC.scrollLeft && (PC.rr_scrollLeft = CC.scrollLeft), CC.scrollTop && (PC.rr_scrollTop = CC.scrollTop)), fC) {
                  var RC, bC, xC;
                  const {
                    width: FC,
                    height: IC,
                    left: wC,
                    top: cC
                  } = CC.getBoundingClientRect(), gC = null === (RC = zC.defaultView) || void 0 === RC ? void 0 : RC.getComputedStyle(CC);
                  PC = {
                    class: PC.class,
                    rr_width: `${FC}px`,
                    rr_height: `${IC}px`,
                    rr_left: `${Math.floor(wC+((null===(bC=zC.defaultView)||void 0===bC?void 0:bC.scrollX)||0))}px`,
                    rr_top: `${Math.floor(cC+((null===(xC=zC.defaultView)||void 0===xC?void 0:xC.scrollY)||0))}px`
                  }, SC.add("rr_width"), SC.add("rr_height"), SC.add("rr_left"), SC.add("rr_top"), gC && (PC.rr_position = gC.position || "static", SC.add("rr_position"), gC.transform && "none" !== gC.transform && (PC.rr_transform = gC.transform, SC.add("rr_transform")), gC.display && gC.display.startsWith("inline") && (PC.rr_display = gC.display, SC.add("rr_display")))
                }
                if ("iframe" !== UC || iC(PC.src) || (CC.contentDocument || (PC.rr_src = PC.src), delete PC.src), kC || GC)
                  for (const [MC, OC] of Object.entries(PC)) "string" != typeof OC && null !== OC || (PC[MC] = VF({
                    element: CC,
                    name: MC,
                    value: OC,
                    maskAllElementAttributes: kC,
                    maskAttributeFn: GC,
                    isGenerated: SC.has(MC)
                  }));
                HC = !0;
                try {
                  customElements.get(UC) && (aC = !0)
                } catch (CC) {}
                return {
                  type: MC.Element,
                  tagName: UC,
                  attributes: PC,
                  childNodes: [],
                  isSVG: (ZC = CC, Boolean("svg" === ZC.tagName || ZC.ownerSVGElement) || void 0),
                  needBlock: fC,
                  rootId: JC,
                  isCustom: aC
                };
                var ZC
              }(CC, {
                doc: zC,
                blockClass: wC,
                blockSelector: cC,
                inlineStylesheet: yC,
                maskInputOptions: kC,
                maskInputFn: vC,
                maskAllElementAttributes: pC,
                maskAttributeFn: nC,
                dataURLOptions: NC,
                inlineImages: iC,
                recordCanvas: tC,
                canvasMaskingConfigured: JC,
                keepIframeSrcFn: fC,
                newlyAddedElement: UC,
                rootId: SC
              });
            case CC.TEXT_NODE:
              return function(CC, FC) {
                const {
                  needsMask: zC,
                  maskTextFn: IC,
                  rootId: wC
                } = FC, cC = OC.parentNode(CC), gC = cC && cC.tagName;
                let yC = OC.textContent(CC);
                const kC = "STYLE" === gC || void 0,
                  GC = "SCRIPT" === gC || void 0;
                if (kC && yC) {
                  try {
                    var vC;
                    if (CC.nextSibling || CC.previousSibling);
                    else if (oC(cC.sheet));
                    else if (null === (vC = cC.sheet) || void 0 === vC ? void 0 : vC.cssRules) {
                      const CC = pF(cC.sheet);
                      CC && !/(?:^|[\s;{}])-?[a-zA-Z][\w-]*\s*:\s*;/.test(CC) && (yC = CC)
                    }
                  } catch (FC) {
                    console.warn(`Cannot get CSS styles from text's parentNode. Error: ${FC}`, CC)
                  }
                  yC = ZF(yC, LF(FC.doc))
                }
                return GC && (yC = "SCRIPT_PLACEHOLDER"), !kC && !GC && yC && zC && (yC = IC ? IC(yC, OC.parentElement(CC)) : yC.replace(/[\S]/g, "*")), {
                  type: MC.Text,
                  textContent: yC || "",
                  isStyle: kC,
                  rootId: wC
                }
              }(CC, {
                doc: zC,
                needsMask: gC,
                maskTextFn: GC,
                rootId: SC
              });
            case CC.CDATA_SECTION_NODE:
              return {
                type: MC.CDATA, textContent: "", rootId: SC
              };
            case CC.COMMENT_NODE:
              return {
                type: MC.Comment, textContent: OC.textContent(CC) || "", rootId: SC
              };
            default:
              return !1
          }
        }(CC, {
          doc: zC,
          mirror: IC,
          blockClass: wC,
          blockSelector: cC,
          needsMask: QC,
          inlineStylesheet: GC,
          maskInputOptions: vC,
          maskTextFn: pC,
          maskInputFn: nC,
          maskAllElementAttributes: NC,
          maskAttributeFn: iC,
          dataURLOptions: JC,
          inlineImages: fC,
          recordCanvas: UC,
          canvasMaskingConfigured: SC,
          keepIframeSrcFn: bC,
          newlyAddedElement: xC
        });
        if (!qC) return console.warn(CC, "not serialized"), null;
        let dC;
        dC = IC.hasNode(CC) ? IC.getId(CC) : function(CC, FC) {
          if (FC.comment && CC.type === MC.Comment) return !0;
          if (CC.type === MC.Element) {
            if (FC.script && ("script" === CC.tagName || "link" === CC.tagName && ("preload" === CC.attributes.rel && "script" === CC.attributes.as || "modulepreload" === CC.attributes.rel) || "link" === CC.tagName && "prefetch" === CC.attributes.rel && "string" == typeof CC.attributes.href && "js" === function(CC) {
                var FC;
                let zC;
                try {
                  zC = new URL(CC, window.location.href)
                } catch (CC) {
                  return null
                }
                const IC = zC.pathname.match(/\.([0-9a-z]+)(?:$)/i);
                return null !== (FC = null == IC ? void 0 : IC[1]) && void 0 !== FC ? FC : null
              }(CC.attributes.href))) return !0;
            if (FC.headFavicon && ("link" === CC.tagName && "shortcut icon" === CC.attributes.rel || "meta" === CC.tagName && (Cz(CC.attributes.name).match(/^msapplication-tile(image|color)$/) || "application-name" === Cz(CC.attributes.name) || ["icon", "apple-touch-icon", "shortcut icon"].includes(Cz(CC.attributes.rel))))) return !0;
            if ("meta" === CC.tagName) {
              if (FC.headMetaDescKeywords && Cz(CC.attributes.name).match(/^description|keywords$/)) return !0;
              if (FC.headMetaSocial && (Cz(CC.attributes.property).match(/^(og|twitter|fb):/) || Cz(CC.attributes.name).match(/^(og|twitter):/) || "pinterest" === Cz(CC.attributes.name))) return !0;
              if (FC.headMetaRobots && ["robots", "googlebot", "bingbot"].includes(Cz(CC.attributes.name))) return !0;
              if (FC.headMetaHttpEquiv && void 0 !== CC.attributes["http-equiv"]) return !0;
              if (FC.headMetaAuthorship && (["author", "generator", "framework", "publisher", "progid"].includes(Cz(CC.attributes.name)) || Cz(CC.attributes.property).match(/^article:/) || Cz(CC.attributes.property).match(/^product:/))) return !0;
              if (FC.headMetaVerification && ["google-site-verification", "yandex-verification", "csrf-token", "p:domain_verify", "verify-v1", "verification", "shopify-checkout-api-token"].includes(Cz(CC.attributes.name))) return !0
            }
          }
          return !1
        }(qC, tC) || !DC && qC.type === MC.Text && !qC.isStyle && !qC.textContent.replace(/^\s+|\s+$/gm, "").length ? -2 : dF();
        const TC = Object.assign(qC, {
          id: dC
        });
        if (IC.add(CC, TC), -2 === dC) return null;
        PC && PC(CC);
        let BC = !kC;
        if (TC.type === MC.Element) {
          BC = BC && !TC.needBlock, delete TC.needBlock;
          const FC = OC.shadowRoot(CC);
          FC && yF(FC) && (TC.isShadowHost = !0)
        }
        if ((TC.type === MC.Document || TC.type === MC.Element) && BC) {
          tC.headWhitespace && TC.type === MC.Element && "head" === TC.tagName && (DC = !1);
          const FC = {
            doc: zC,
            mirror: IC,
            blockClass: wC,
            blockSelector: cC,
            needsMask: QC,
            maskTextClass: gC,
            maskTextSelector: yC,
            skipChild: kC,
            inlineStylesheet: GC,
            maskInputOptions: vC,
            maskTextFn: pC,
            maskInputFn: nC,
            maskAllElementAttributes: NC,
            maskAttributeFn: iC,
            slimDOMOptions: tC,
            dataURLOptions: JC,
            inlineImages: fC,
            recordCanvas: UC,
            canvasMaskingConfigured: SC,
            preserveWhiteSpace: DC,
            onSerialize: PC,
            onIframeLoad: WC,
            iframeLoadTimeout: VC,
            onIframeListenerRegistered: aC,
            onStylesheetLoad: HC,
            stylesheetLoadTimeout: RC,
            keepIframeSrcFn: bC,
            depth: ZC + 1,
            maxDepth: EC
          };
          if (TC.type === MC.Element && "textarea" === TC.tagName && void 0 !== TC.attributes.value);
          else
            for (const zC of Array.from(OC.childNodes(CC))) {
              const CC = Iz(zC, FC);
              CC && TC.childNodes.push(CC)
            }
          let xC = null;
          if (cF(CC) && (xC = OC.shadowRoot(CC)))
            for (const CC of Array.from(OC.childNodes(xC))) {
              const zC = Iz(CC, FC);
              zC && (yF(xC) && (zC.isShadow = !0), TC.childNodes.push(zC))
            }
        }
        const LC = OC.parentNode(CC);
        if (LC && gF(LC) && yF(LC) && (TC.isShadow = !0), TC.type === MC.Element && "iframe" === TC.tagName) {
          const FC = function(CC, FC, zC) {
            const IC = () => {},
              wC = CC.contentWindow;
            if (!wC) return IC;
            let cC;
            try {
              cC = wC.document.readyState
            } catch (CC) {
              return IC
            }
            const gC = () => FC();
            if ("complete" !== cC) {
              let IC = !1,
                wC = null;
              const cC = () => {
                  IC || (IC = !0, null !== wC && (clearTimeout(wC), wC = null), rF(CC, "load", yC), CC.addEventListener("load", gC), FC())
                },
                yC = () => cC();
              return wC = setTimeout(cC, zC), CC.addEventListener("load", yC), () => {
                null !== wC && (clearTimeout(wC), wC = null), IC ? rF(CC, "load", gC) : (IC = !0, rF(CC, "load", yC))
              }
            }
            const yC = "about:blank";
            let kC;
            try {
              kC = wC.location.href
            } catch (CC) {
              return IC
            }
            if (kC !== yC || CC.src === yC || "" === CC.src) {
              const zC = setTimeout(FC, 0);
              return CC.addEventListener("load", gC), () => {
                clearTimeout(zC), rF(CC, "load", gC)
              }
            }
            return CC.addEventListener("load", gC), () => {
              rF(CC, "load", gC)
            }
          }(CC, (() => {
            const FC = CC.contentDocument;
            if (FC && WC) {
              const zC = Iz(FC, {
                doc: FC,
                mirror: IC,
                blockClass: wC,
                blockSelector: cC,
                needsMask: QC,
                maskTextClass: gC,
                maskTextSelector: yC,
                skipChild: !1,
                inlineStylesheet: GC,
                maskInputOptions: vC,
                maskTextFn: pC,
                maskInputFn: nC,
                maskAllElementAttributes: NC,
                maskAttributeFn: iC,
                slimDOMOptions: tC,
                dataURLOptions: JC,
                inlineImages: fC,
                recordCanvas: UC,
                canvasMaskingConfigured: SC,
                preserveWhiteSpace: DC,
                onSerialize: PC,
                onIframeLoad: WC,
                iframeLoadTimeout: VC,
                onIframeListenerRegistered: aC,
                onStylesheetLoad: HC,
                stylesheetLoadTimeout: RC,
                keepIframeSrcFn: bC,
                depth: ZC + 1,
                maxDepth: EC
              });
              zC && WC(CC, zC)
            }
          }), VC);
          null == aC || aC(CC, FC)
        }
        return TC.type === MC.Element && "link" === TC.tagName && jF(TC.attributes.rel) && function(FC, kC, MC) {
          if (AF.has(FC)) return;
          let aC;
          try {
            aC = FC.sheet
          } catch (CC) {
            return
          }
          if (aC) return;
          const OC = new AbortController;
          let xC = !1;
          const uC = () => {
              if (!xC) {
                xC = !0;
                try {
                  (() => {
                    if (HC) {
                      const FC = Iz(CC, {
                        doc: zC,
                        mirror: IC,
                        blockClass: wC,
                        blockSelector: cC,
                        needsMask: QC,
                        maskTextClass: gC,
                        maskTextSelector: yC,
                        skipChild: !1,
                        inlineStylesheet: GC,
                        maskInputOptions: vC,
                        maskTextFn: pC,
                        maskInputFn: nC,
                        maskAllElementAttributes: NC,
                        maskAttributeFn: iC,
                        slimDOMOptions: tC,
                        dataURLOptions: JC,
                        inlineImages: fC,
                        recordCanvas: UC,
                        canvasMaskingConfigured: SC,
                        preserveWhiteSpace: DC,
                        onSerialize: PC,
                        onIframeLoad: WC,
                        iframeLoadTimeout: VC,
                        onStylesheetLoad: HC,
                        stylesheetLoadTimeout: RC,
                        keepIframeSrcFn: bC,
                        depth: ZC,
                        maxDepth: EC
                      });
                      FC && HC(CC, FC)
                    }
                  })()
                } finally {
                  AF.delete(FC), OC.abort()
                }
              }
            },
            qC = setTimeout(uC, MC);
          OC.signal.addEventListener("abort", (() => clearTimeout(qC)), {
            once: !0
          }), FC.addEventListener("load", uC, {
            signal: OC.signal,
            once: !0
          }), AF.set(FC, OC)
        }(CC, 0, RC), TC
      }

      function wz(CC) {
        return !0 === CC || "all" === CC ? {
          script: !0,
          comment: !0,
          headFavicon: !0,
          headWhitespace: !0,
          headMetaSocial: !0,
          headMetaRobots: !0,
          headMetaHttpEquiv: !0,
          headMetaVerification: !0,
          headMetaAuthorship: "all" === CC,
          headMetaDescKeywords: "all" === CC,
          headTitleMutations: "all" === CC
        } : !1 === CC ? {} : CC
      }
      var cz = class CC {
        constructor() {
          wF(this, "parentElement", null), wF(this, "parentNode", null), wF(this, "ownerDocument", void 0), wF(this, "firstChild", null), wF(this, "lastChild", null), wF(this, "previousSibling", null), wF(this, "nextSibling", null), wF(this, "ELEMENT_NODE", 1), wF(this, "TEXT_NODE", 3), wF(this, "nodeType", void 0), wF(this, "nodeName", void 0), wF(this, "RRNodeType", void 0)
        }
        get childNodes() {
          const CC = [];
          let FC = this.firstChild;
          for (; FC;) CC.push(FC), FC = FC.nextSibling;
          return CC
        }
        contains(FC) {
          if (!(FC instanceof CC)) return !1;
          if (FC.ownerDocument !== this.ownerDocument) return !1;
          if (FC === this) return !0;
          for (; FC.parentNode;) {
            if (FC.parentNode === this) return !0;
            FC = FC.parentNode
          }
          return !1
        }
        appendChild(CC) {
          throw new Error("RRDomException: Failed to execute 'appendChild' on 'RRNode': This RRNode type does not support this method.")
        }
        insertBefore(CC, FC) {
          throw new Error("RRDomException: Failed to execute 'insertBefore' on 'RRNode': This RRNode type does not support this method.")
        }
        removeChild(CC) {
          throw new Error("RRDomException: Failed to execute 'removeChild' on 'RRNode': This RRNode type does not support this method.")
        }
        toString() {
          return "RRNode"
        }
      };

      function gz(CC, FC) {
        let zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : document;
        const IC = {
          capture: !0,
          passive: !0
        };
        return zC.addEventListener(CC, FC, IC), () => yz(zC, CC, FC, IC)
      }

      function yz(CC, FC, zC, IC) {
        kz((() => {
          const wC = CC.removeEventListener;
          "function" == typeof wC && (void 0 !== IC ? wC.call(CC, FC, zC, IC) : wC.call(CC, FC, zC))
        }))
      }

      function kz(CC) {
        try {
          CC()
        } catch (CC) {
          if (!(CC instanceof DOMException && "SecurityError" === CC.name)) throw CC
        }
      }

      function Gz(CC) {
        CC.forEach((CC => {
          if ("function" == typeof CC) try {
            CC()
          } catch (CC) {}
        }))
      }
      var vz = "Please stop import mirror directly. Instead of that,\r\nnow you can use replayer.getMirror() to access the mirror instance of a replayer,\r\nor you can use record.mirror to access the mirror instance during recording.",
        pz = {
          map: {},
          getId: () => (console.warn(vz), -1),
          getNode: () => (console.warn(vz), null),
          removeNodeFromMap() {
            console.warn(vz)
          },
          has: () => (console.warn(vz), !1),
          reset() {
            console.warn(vz)
          }
        };

      function nz(CC, FC) {
        let zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
          IC = null,
          wC = 0;
        return function() {
          for (var cC = arguments.length, gC = new Array(cC), yC = 0; yC < cC; yC++) gC[yC] = arguments[yC];
          const kC = Date.now();
          wC || !1 !== zC.leading || (wC = kC);
          const GC = FC - (kC - wC),
            vC = this;
          0 >= GC || GC > FC ? (IC && (clearTimeout(IC), IC = null), wC = kC, CC.apply(vC, gC)) : IC || !1 === zC.trailing || (IC = setTimeout((() => {
            wC = !1 === zC.leading ? 0 : Date.now(), IC = null, CC.apply(vC, gC)
          }), GC))
        }
      }

      function Mz(CC, FC, zC, IC) {
        let wC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : window;
        const cC = wC.Object.getOwnPropertyDescriptor(CC, FC),
          gC = () => Mz(CC, FC, cC || {}, !0);
        if (IC) return wC.Object.defineProperty(CC, FC, zC), gC;
        const yC = function(CC) {
          let FC = "function" == typeof CC.setTimeout ? CC.setTimeout : void 0;
          try {
            var zC, IC;
            const wC = null === (zC = CC.Zone) || void 0 === zC || null === (IC = zC.__symbol__) || void 0 === IC ? void 0 : IC.call(zC, "setTimeout"),
              cC = wC ? CC[wC] : void 0;
            "function" == typeof cC && (FC = cC)
          } catch (CC) {}
          if (!FC) return () => {};
          const wC = FC;
          return FC => {
            try {
              wC.call(CC, FC, 0)
            } catch (CC) {}
          }
        }(wC);
        return wC.Object.defineProperty(CC, FC, {
          set(CC) {
            if (yC((() => {
                try {
                  zC.set.call(this, CC)
                } catch (CC) {}
              })), cC && cC.set) {
              if (cC.get) try {
                cC.get.call(this)
              } catch (CC) {
                return
              }
              cC.set.call(this, CC)
            }
          }
        }), gC
      }
      "undefined" != typeof window && window.Proxy && window.Reflect && (pz = new Proxy(pz, {
        get: (CC, FC, zC) => ("map" === FC && console.warn(vz), Reflect.get(CC, FC, zC))
      }));
      var Nz = Date.now;

      function iz(CC) {
        var FC, zC, IC, wC;
        const cC = CC.document;
        return {
          left: cC.scrollingElement ? cC.scrollingElement.scrollLeft : void 0 !== CC.pageXOffset ? CC.pageXOffset : cC.documentElement.scrollLeft || (null == cC ? void 0 : cC.body) && (null === (FC = OC.parentElement(cC.body)) || void 0 === FC ? void 0 : FC.scrollLeft) || (null == cC || null === (zC = cC.body) || void 0 === zC ? void 0 : zC.scrollLeft) || 0,
          top: cC.scrollingElement ? cC.scrollingElement.scrollTop : void 0 !== CC.pageYOffset ? CC.pageYOffset : (null == cC ? void 0 : cC.documentElement.scrollTop) || (null == cC ? void 0 : cC.body) && (null === (IC = OC.parentElement(cC.body)) || void 0 === IC ? void 0 : IC.scrollTop) || (null == cC || null === (wC = cC.body) || void 0 === wC ? void 0 : wC.scrollTop) || 0
        }
      }

      function tz() {
        return window.innerHeight || document.documentElement && document.documentElement.clientHeight || document.body && document.body.clientHeight
      }

      function Jz() {
        return window.innerWidth || document.documentElement && document.documentElement.clientWidth || document.body && document.body.clientWidth
      }

      function fz(CC) {
        return CC ? CC.nodeType === CC.ELEMENT_NODE ? CC : OC.parentElement(CC) : null
      }

      function Uz(CC, FC, zC, IC) {
        if (!CC) return !1;
        const wC = fz(CC);
        if (!wC) return !1;
        try {
          if ("string" == typeof FC) {
            if (wC.classList.contains(FC)) return !0;
            if (IC && null !== wC.closest("." + FC)) return !0
          } else if (KF(wC, FC, IC)) return !0
        } catch (CC) {}
        if (zC) {
          if (wC.matches(zC)) return !0;
          if (IC && null !== wC.closest(zC)) return !0
        }
        return !1
      }

      function Sz(CC, FC, zC) {
        return !("TITLE" !== CC.tagName || !zC.headTitleMutations) || -2 === FC.getId(CC)
      }

      function Pz(CC, FC) {
        if (gF(CC)) return !1;
        const zC = FC.getId(CC);
        if (!FC.has(zC)) return !0;
        const IC = OC.parentNode(CC);
        return (!IC || IC.nodeType !== CC.DOCUMENT_NODE) && (!IC || Pz(IC, FC))
      }

      function Wz(CC) {
        return Boolean(CC.changedTouches)
      }

      function Vz(CC, FC) {
        return Boolean("IFRAME" === CC.nodeName && FC.getMeta(CC))
      }

      function az(CC, FC) {
        return Boolean("LINK" === CC.nodeName && CC.nodeType === CC.ELEMENT_NODE && CC.getAttribute && "stylesheet" === CC.getAttribute("rel") && FC.getMeta(CC))
      }

      function Hz(CC) {
        return !!CC && (CC instanceof cz && "shadowRoot" in CC ? Boolean(CC.shadowRoot) : Boolean(OC.shadowRoot(CC)))
      }
      /[1-9][0-9]{12}/.test(Date.now().toString()) || (Nz = () => (new Date).getTime());
      var Rz = class {
        constructor() {
          wF(this, "id", 1), wF(this, "styleIDMap", new WeakMap), wF(this, "idStyleMap", new Map)
        }
        getId(CC) {
          var FC;
          return null !== (FC = this.styleIDMap.get(CC)) && void 0 !== FC ? FC : -1
        }
        has(CC) {
          return this.styleIDMap.has(CC)
        }
        add(CC, FC) {
          if (this.has(CC)) return this.getId(CC);
          let zC;
          return zC = void 0 === FC ? this.id++ : FC, this.styleIDMap.set(CC, zC), this.idStyleMap.set(zC, CC), zC
        }
        getStyle(CC) {
          return this.idStyleMap.get(CC) || null
        }
        reset() {
          this.styleIDMap = new WeakMap, this.idStyleMap = new Map, this.id = 1
        }
        generateId() {
          return this.id++
        }
      };

      function Oz(CC) {
        var FC;
        let zC = null;
        return "getRootNode" in CC && (null === (FC = OC.getRootNode(CC)) || void 0 === FC ? void 0 : FC.nodeType) === Node.DOCUMENT_FRAGMENT_NODE && OC.host(OC.getRootNode(CC)) && (zC = OC.host(OC.getRootNode(CC))), zC
      }

      function bz(CC) {
        const FC = CC.ownerDocument;
        if (!FC) return !1;
        if (OC.contains(FC, CC)) return !0;
        const zC = OC.isConnected(CC);
        return "boolean" == typeof zC ? zC : function(CC) {
          const FC = CC.ownerDocument;
          if (!FC) return !1;
          const zC = function(CC) {
            let FC, zC = CC;
            for (; FC = Oz(zC);) zC = FC;
            return zC
          }(CC);
          return OC.contains(FC, zC)
        }(CC)
      }

      function xz(CC) {
        return "__ln" in CC
      }
      var Zz, Ez = class {
          constructor() {
            wF(this, "length", 0), wF(this, "head", null), wF(this, "tail", null)
          }
          get(CC) {
            if (CC >= this.length) throw new Error("Position outside of list range");
            let FC = this.head;
            for (let zC = 0; CC > zC; zC++) FC = (null == FC ? void 0 : FC.next) || null;
            return FC
          }
          addNode(CC) {
            const FC = {
              value: CC,
              previous: null,
              next: null
            };
            if (CC.__ln = FC, CC.previousSibling && xz(CC.previousSibling)) {
              const zC = CC.previousSibling.__ln.next;
              FC.next = zC, FC.previous = CC.previousSibling.__ln, CC.previousSibling.__ln.next = FC, zC && (zC.previous = FC)
            } else if (CC.nextSibling && xz(CC.nextSibling) && CC.nextSibling.__ln.previous) {
              const zC = CC.nextSibling.__ln.previous;
              FC.previous = zC, FC.next = CC.nextSibling.__ln, CC.nextSibling.__ln.previous = FC, zC && (zC.next = FC)
            } else this.head && (this.head.previous = FC), FC.next = this.head, this.head = FC;
            null === FC.next && (this.tail = FC), this.length++
          }
          removeNode(CC) {
            const FC = CC.__ln;
            this.head && (FC.previous ? (FC.previous.next = FC.next, FC.next ? FC.next.previous = FC.previous : this.tail = FC.previous) : (this.head = FC.next, this.head ? this.head.previous = null : this.tail = null), CC.__ln && delete CC.__ln, this.length--)
          }
        },
        Qz = (CC, FC) => `${CC}@${FC}`,
        Dz = class {
          constructor() {
            wF(this, "frozen", !1), wF(this, "locked", !1), wF(this, "texts", []), wF(this, "attributes", []), wF(this, "attributeMap", new WeakMap), wF(this, "generatedAttributes", new WeakMap), wF(this, "removes", []), wF(this, "mapRemoves", new Set), wF(this, "movedMap", {}), wF(this, "addedSet", new Set), wF(this, "movedSet", new Set), wF(this, "droppedSet", new Set), wF(this, "removesSubTreeCache", new Set), wF(this, "mutationCb", void 0), wF(this, "blockClass", void 0), wF(this, "blockSelector", void 0), wF(this, "maskTextClass", void 0), wF(this, "maskTextSelector", void 0), wF(this, "inlineStylesheet", void 0), wF(this, "maskInputOptions", void 0), wF(this, "maskTextFn", void 0), wF(this, "maskInputFn", void 0), wF(this, "maskAllElementAttributes", void 0), wF(this, "maskAttributeFn", void 0), wF(this, "keepIframeSrcFn", void 0), wF(this, "recordCanvas", void 0), wF(this, "canvasMaskingConfigured", void 0), wF(this, "inlineImages", void 0), wF(this, "slimDOMOptions", void 0), wF(this, "dataURLOptions", void 0), wF(this, "doc", void 0), wF(this, "mirror", void 0), wF(this, "iframeManager", void 0), wF(this, "stylesheetManager", void 0), wF(this, "shadowDomManager", void 0), wF(this, "canvasManager", void 0), wF(this, "processedNodeManager", void 0), wF(this, "unattachedDoc", void 0), wF(this, "canvasManagerReleased", !1), wF(this, "processMutations", (CC => {
              CC.forEach(this.processMutation), this.emit()
            })), wF(this, "emit", (() => {
              if (this.frozen || this.locked) return;
              const CC = bC(),
                FC = QC();
              try {
                this.processBufferedMutations()
              } finally {
                zC = bC() - CC, IC = FC, uC > 0 || DC(zC, null != IC ? IC : xC) || zC > lC.slowestBatchMs && (lC.slowestBatchMs = zC)
              }
              var zC, IC
            })), wF(this, "processBufferedMutations", (() => {
              const CC = [],
                FC = new Set,
                zC = new Ez,
                IC = CC => {
                  let FC = CC,
                    zC = -2;
                  for (; - 2 === zC;) FC = FC && FC.nextSibling, zC = FC && this.mirror.getId(FC);
                  return zC
                };
              let wC;
              const cC = cC => {
                var gC;
                const yC = OC.parentNode(cC);
                if (!yC || !bz(cC) || "TEXTAREA" === yC.tagName) return;
                if (this.isBlockedAtEmission(yC)) return;
                const kC = gF(yC) ? this.mirror.getId(Oz(cC)) : this.mirror.getId(yC),
                  GC = IC(cC);
                if (-1 === kC || -1 === GC) return zC.addNode(cC);
                null !== (gC = wC) && void 0 !== gC || (wC = {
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
                  onSerialize: CC => {
                    Vz(CC, this.mirror) && this.iframeManager.addIframe(CC), az(CC, this.mirror) && this.stylesheetManager.trackLinkElement(CC), Hz(CC) && !Uz(CC, this.blockClass, this.blockSelector, !0) && this.shadowDomManager.addShadowRoot(OC.shadowRoot(CC), this.doc)
                  },
                  onIframeLoad: (CC, FC) => {
                    this.iframeManager.attachIframe(CC, FC), this.shadowDomManager.observeAttachShadow(CC)
                  },
                  onIframeListenerRegistered: (CC, FC) => {
                    this.iframeManager.registerLoadListenerDisposer(CC, FC)
                  },
                  onStylesheetLoad: (CC, FC) => {
                    this.stylesheetManager.attachLinkElement(CC, FC)
                  }
                });
                const vC = Iz(cC, wC);
                vC && (CC.push({
                  parentId: kC,
                  nextId: GC,
                  node: vC
                }), FC.add(vC.id))
              };
              for (const kC of this.mapRemoves) this.mapRemoves.delete(kC), this.mirror.removeNodeFromMap(kC);
              for (const kC of this.movedSet) qz(this.removesSubTreeCache, kC) && !this.movedSet.has(OC.parentNode(kC)) || cC(kC);
              for (const kC of this.addedSet) dz(this.droppedSet, kC) || qz(this.removesSubTreeCache, kC) ? dz(this.movedSet, kC) ? cC(kC) : this.droppedSet.add(kC) : cC(kC);
              let gC = null;
              for (; zC.length;) {
                let CC = null;
                if (gC) {
                  const FC = this.mirror.getId(OC.parentNode(gC.value)),
                    zC = IC(gC.value); - 1 !== FC && -1 !== zC && (CC = gC)
                }
                if (!CC) {
                  let FC = zC.tail;
                  for (; FC;) {
                    const zC = FC;
                    if (FC = FC.previous, zC) {
                      const FC = this.mirror.getId(OC.parentNode(zC.value));
                      if (-1 === IC(zC.value)) continue;
                      if (-1 !== FC) {
                        CC = zC;
                        break
                      } {
                        const FC = OC.parentNode(zC.value);
                        if (FC && FC.nodeType === Node.DOCUMENT_FRAGMENT_NODE) {
                          const IC = OC.host(FC);
                          if (-1 !== this.mirror.getId(IC)) {
                            CC = zC;
                            break
                          }
                        }
                      }
                    }
                  }
                }
                if (!CC) {
                  for (; zC.head;) zC.removeNode(zC.head.value);
                  break
                }
                gC = CC.previous, zC.removeNode(CC.value), cC(CC.value)
              }
              const yC = {
                texts: this.texts.filter((CC => !this.isBlockedAtEmission(CC.node))).map((CC => {
                  const FC = CC.node,
                    zC = OC.parentNode(FC);
                  return zC && "TEXTAREA" === zC.tagName && this.genTextAreaValueMutation(zC), {
                    id: this.mirror.getId(FC),
                    value: CC.value
                  }
                })).filter((CC => !FC.has(CC.id))).filter((CC => this.mirror.has(CC.id))),
                attributes: this.attributes.filter((CC => !this.isBlockedAtEmission(CC.node))).map((CC => {
                  const {
                    attributes: FC
                  } = CC;
                  if (!this.maskAllElementAttributes && !this.maskAttributeFn && "string" == typeof FC.style) {
                    const zC = JSON.stringify(CC.styleDiff),
                      IC = JSON.stringify(CC._unchangedStyles);
                    FC.style.length > zC.length && (zC + IC).split("var(").length === FC.style.split("var(").length && (FC.style = CC.styleDiff)
                  }
                  if (this.maskAllElementAttributes || this.maskAttributeFn)
                    for (const [IC, wC] of Object.entries(FC))
                      if ("string" == typeof wC || null === wC) {
                        var zC;
                        FC[IC] = VF({
                          element: CC.node,
                          name: IC,
                          value: wC,
                          maskAllElementAttributes: this.maskAllElementAttributes,
                          maskAttributeFn: this.maskAttributeFn,
                          isGenerated: null === (zC = this.generatedAttributes.get(CC.node)) || void 0 === zC ? void 0 : zC.has(IC)
                        })
                      } return {
                    id: this.mirror.getId(CC.node),
                    attributes: FC
                  }
                })).filter((CC => !FC.has(CC.id))).filter((CC => this.mirror.has(CC.id))),
                removes: this.removes,
                adds: CC
              };
              this.texts = [], this.attributes = [], this.attributeMap = new WeakMap, this.generatedAttributes = new WeakMap, this.removes = [], this.addedSet = new Set, this.movedSet = new Set, this.droppedSet = new Set, this.removesSubTreeCache = new Set, this.movedMap = {}, (yC.texts.length || yC.attributes.length || yC.removes.length || yC.adds.length) && this.mutationCb(yC)
            })), wF(this, "bufferBelongsToIframe", (CC => this.doc === CC.contentDocument)), wF(this, "genTextAreaValueMutation", (CC => {
              let FC = this.attributeMap.get(CC);
              FC || (FC = {
                node: CC,
                attributes: {},
                styleDiff: {},
                _unchangedStyles: {}
              }, this.attributes.push(FC), this.attributeMap.set(CC, FC));
              const zC = Array.from(OC.childNodes(CC), (CC => OC.textContent(CC) || "")).join("");
              FC.attributes.value = SF({
                element: CC,
                maskInputOptions: this.maskInputOptions,
                tagName: CC.tagName,
                type: HF(CC),
                value: zC,
                maskInputFn: this.maskInputFn
              })
            })), wF(this, "processMutation", (CC => {
              if (!Sz(CC.target, this.mirror, this.slimDOMOptions)) switch (CC.type) {
                case "characterData": {
                  const FC = OC.textContent(CC.target);
                  Uz(CC.target, this.blockClass, this.blockSelector, !1) || FC === CC.oldValue || this.texts.push({
                    value: YF(CC.target, this.maskTextClass, this.maskTextSelector, !0) && FC ? this.maskTextFn ? this.maskTextFn(FC, fz(CC.target)) : FC.replace(/[\S]/g, "*") : FC,
                    node: CC.target
                  });
                  break
                }
                case "attributes": {
                  var FC;
                  const IC = CC.target,
                    wC = PF(IC.tagName),
                    cC = CC.attributeName,
                    gC = null !== (FC = CC.attributeNamespace) && void 0 !== FC ? FC : null;
                  let yC = function(CC, FC, zC) {
                      if (!zC) return FC;
                      const IC = CC.getAttributeNodeNS(zC, FC);
                      if (IC) return IC.name;
                      if ("http://www.w3.org/1999/xlink" === zC) return `xlink:${FC}`;
                      if ("http://www.w3.org/XML/1998/namespace" === zC) return `xml:${FC}`;
                      if ("http://www.w3.org/2000/xmlns/" === zC) return "xmlns" === FC ? FC : `xmlns:${FC}`;
                      const wC = CC.lookupPrefix(zC);
                      return wC ? `${wC}:${FC}` : FC
                    }(IC, cC, gC),
                    kC = gC ? IC.getAttributeNS(gC, cC) : CC.target.getAttribute(cC);
                  if ("value" === yC) {
                    const CC = IC,
                      FC = HF(CC);
                    kC = SF({
                      element: CC,
                      maskInputOptions: this.maskInputOptions,
                      tagName: IC.tagName,
                      type: FC,
                      value: kC,
                      maskInputFn: this.maskInputFn
                    })
                  }
                  if (Uz(CC.target, this.blockClass, this.blockSelector, !1) || kC === CC.oldValue) return;
                  let GC = this.attributeMap.get(CC.target);
                  const vC = "iframe" === wC && "src" === yC;
                  if (vC && !this.keepIframeSrcFn(kC) && IC.contentDocument) return;
                  if ("type" === yC && "input" === wC && "password" === (CC.oldValue || "").toLowerCase() && IC.setAttribute("data-rr-is-password", "true"), !sF(wC, yC)) {
                    var zC;
                    GC || (GC = {
                      node: CC.target,
                      attributes: {},
                      styleDiff: {},
                      _unchangedStyles: {}
                    }, this.attributes.push(GC), this.attributeMap.set(CC.target, GC));
                    const FC = eF(this.doc, wC, PF(yC), kC, IC, this.dataURLOptions);
                    if (vC && !this.keepIframeSrcFn(kC) && (yC = "rr_src"), GC.attributes[yC] = FC, null === (zC = this.generatedAttributes.get(CC.target)) || void 0 === zC || zC.delete(yC), "style" === yC) {
                      if (!this.unattachedDoc) try {
                        this.unattachedDoc = document.implementation.createHTMLDocument()
                      } catch (CC) {
                        this.unattachedDoc = this.doc
                      }
                      const FC = this.unattachedDoc.createElement("span"),
                        zC = IC.style;
                      CC.oldValue && (FC.style.cssText = CC.oldValue);
                      for (const CC of Array.from(zC)) {
                        const IC = zC.getPropertyValue(CC),
                          wC = zC.getPropertyPriority(CC);
                        IC !== FC.style.getPropertyValue(CC) || wC !== FC.style.getPropertyPriority(CC) ? GC.styleDiff[CC] = "" === wC ? IC : [IC, wC] : GC._unchangedStyles[CC] = [IC, wC]
                      }
                      for (const CC of Array.from(FC.style)) "" === zC.getPropertyValue(CC) && (GC.styleDiff[CC] = !1)
                    } else if ("open" === yC && "dialog" === wC) {
                      GC.attributes.rr_open_mode = IC.matches("dialog:modal") ? "modal" : "non-modal";
                      let FC = this.generatedAttributes.get(CC.target);
                      FC || (FC = new Set, this.generatedAttributes.set(CC.target, FC)), FC.add("rr_open_mode")
                    }
                  }
                  break
                }
                case "childList":
                  if (Uz(CC.target, this.blockClass, this.blockSelector, !0)) return;
                  if ("TEXTAREA" === CC.target.tagName) return void this.genTextAreaValueMutation(CC.target);
                  CC.addedNodes.forEach((FC => this.genAdds(FC, CC.target))), CC.removedNodes.forEach((FC => {
                    const zC = this.mirror.getId(FC),
                      IC = gF(CC.target) ? this.mirror.getId(OC.host(CC.target)) : this.mirror.getId(CC.target);
                    Uz(CC.target, this.blockClass, this.blockSelector, !1) || Sz(FC, this.mirror, this.slimDOMOptions) || ! function(CC, FC) {
                      return -1 !== FC.getId(CC)
                    }(FC, this.mirror) || (this.addedSet.has(FC) ? (uz(this.addedSet, FC), this.droppedSet.add(FC)) : this.addedSet.has(CC.target) && -1 === zC || Pz(CC.target, this.mirror) || (this.movedSet.has(FC) && this.movedMap[Qz(zC, IC)] ? uz(this.movedSet, FC) : (this.removes.push({
                      parentId: IC,
                      id: zC,
                      isShadow: !(!gF(CC.target) || !yF(CC.target)) || void 0
                    }), function(CC, FC) {
                      const zC = [CC];
                      for (; zC.length;) {
                        const CC = zC.pop();
                        FC.has(CC) || (FC.add(CC), OC.childNodes(CC).forEach((CC => zC.push(CC))))
                      }
                    }(FC, this.removesSubTreeCache))), this.mapRemoves.add(FC))
                  }))
              }
            })), wF(this, "genAdds", ((CC, FC) => {
              if (!this.processedNodeManager.inOtherBuffer(CC, this)) {
                if (this.addedSet.has(CC)) return this.addedSet.delete(CC), void this.addedSet.add(CC);
                if (!this.movedSet.has(CC)) {
                  if (this.mirror.hasNode(CC)) {
                    if (Sz(CC, this.mirror, this.slimDOMOptions)) return;
                    this.movedSet.add(CC);
                    let zC = null;
                    FC && this.mirror.hasNode(FC) && (zC = this.mirror.getId(FC)), zC && -1 !== zC && (this.movedMap[Qz(this.mirror.getId(CC), zC)] = !0)
                  } else this.addedSet.add(CC), this.droppedSet.delete(CC);
                  if (!Uz(CC, this.blockClass, this.blockSelector, !1)) {
                    if (CC.nodeType === CC.TEXT_NODE) return;
                    const FC = OC.childNodes(CC);
                    for (let CC = 0, zC = FC.length; zC > CC; CC++) {
                      const zC = FC[CC];
                      zC && this.genAdds(zC)
                    }
                    if (Hz(CC)) {
                      const FC = OC.childNodes(OC.shadowRoot(CC));
                      for (let zC = 0, IC = FC.length; IC > zC; zC++) {
                        const IC = FC[zC];
                        IC && (this.processedNodeManager.add(IC, this), this.genAdds(IC, CC))
                      }
                    }
                  }
                }
              }
            }))
          }
          init(CC) {
            ["mutationCb", "blockClass", "blockSelector", "maskTextClass", "maskTextSelector", "inlineStylesheet", "maskInputOptions", "maskTextFn", "maskInputFn", "maskAllElementAttributes", "maskAttributeFn", "keepIframeSrcFn", "recordCanvas", "canvasMaskingConfigured", "inlineImages", "slimDOMOptions", "dataURLOptions", "doc", "mirror", "iframeManager", "stylesheetManager", "shadowDomManager", "canvasManager", "processedNodeManager"].forEach((FC => {
              this[FC] = CC[FC]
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
            for (const CC of this.mapRemoves) this.mapRemoves.delete(CC), this.mirror.removeNodeFromMap(CC)
          }
          isBlockedAtEmission(CC) {
            const FC = this.blockClass,
              zC = FC && "string" != typeof FC && (FC.global || FC.sticky) ? new RegExp(FC) : null;
            for (; CC;) {
              if (zC && (zC.lastIndex = 0), Uz(CC, zC || FC, this.blockSelector, !0)) return !0;
              const IC = "getRootNode" in CC ? OC.getRootNode(CC) : null;
              CC = (null == IC ? void 0 : IC.nodeType) === Node.DOCUMENT_FRAGMENT_NODE ? OC.host(IC) : null
            }
            return !1
          }
        };

      function uz(CC, FC) {
        const zC = [FC];
        for (; zC.length;) {
          const FC = zC.pop();
          if (CC.delete(FC), FC.nodeType === FC.TEXT_NODE) continue;
          const IC = OC.childNodes(FC);
          for (let CC = 0, wC = IC.length; wC > CC; CC++) {
            const FC = IC[CC];
            FC && zC.push(FC)
          }
        }
      }

      function qz(CC, FC, zC) {
        return 0 !== CC.size && function(CC, FC) {
          const zC = OC.parentNode(FC);
          return !!zC && CC.has(zC)
        }(CC, FC)
      }

      function dz(CC, FC) {
        if (0 === CC.size) return !1;
        let zC = OC.parentNode(FC);
        for (; zC;) {
          if (CC.has(zC)) return !0;
          zC = OC.parentNode(zC)
        }
        return !1
      }

      function hz(CC) {
        Zz = CC
      }
      var Tz = function(CC) {
          let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "rrweb";
          return Zz ? function() {
            try {
              return CC(...arguments)
            } catch (CC) {
              if (Zz && !0 === Zz(CC, FC)) return;
              throw CC
            }
          } : CC
        },
        Bz = [];

      function Xz(CC) {
        try {
          if ("composedPath" in CC) {
            const FC = CC.composedPath();
            if (FC.length) return FC[0]
          } else if ("path" in CC && CC.path.length) return CC.path[0]
        } catch (CC) {}
        return CC && CC.target
      }

      function mz(CC, FC) {
        const zC = new Dz;
        let IC;
        zC.init(CC);
        try {
          IC = new(HC())(Tz(zC.processMutations.bind(zC)));
          const wC = {
            attributes: !0,
            attributeOldValue: !0,
            characterData: !0,
            characterDataOldValue: !0,
            childList: !0,
            subtree: !0
          };
          return CC.attributeFilter && CC.attributeFilter.length > 0 && (wC.attributeFilter = CC.attributeFilter), IC.observe(FC, wC), Bz.push(zC), {
            observer: IC,
            buffer: zC
          }
        } catch (CC) {
          try {
            null == IC || IC.disconnect(), zC.destroy(), zC.reset()
          } catch (CC) {}
          throw CC
        }
      }

      function Lz(CC) {
        let {
          scrollCb: FC,
          doc: zC,
          mirror: IC,
          blockClass: wC,
          blockSelector: cC,
          sampling: gC
        } = CC;
        const yC = new Map,
          kC = CC => {
            const gC = Xz(CC);
            if (!gC || Uz(gC, wC, cC, !0)) return;
            const kC = IC.getId(gC);
            let GC, vC;
            if (gC === zC && zC.defaultView) {
              const CC = iz(zC.defaultView);
              GC = CC.left, vC = CC.top
            } else GC = gC.scrollLeft, vC = gC.scrollTop;
            const pC = `${GC},${vC}`;
            yC.get(kC) !== pC && (yC.set(kC, pC), FC({
              id: kC,
              x: GC,
              y: vC
            }))
          },
          GC = [gz("scroll", Tz(nz(Tz((CC => kC(CC))), gC.scroll || 100)), zC)];
        return "onscrollend" in zC && GC.push(gz("scrollend", Tz(kC), zC)), () => GC.forEach((CC => CC()))
      }

      function lz(CC, FC) {
        for (let zC = Bz.length - 1; zC >= 0; zC--) {
          const IC = Bz[zC];
          if (!IC) continue;
          let wC = IC.bufferBelongsToIframe(CC);
          !wC && FC && FC.has(IC.bufferDoc()) && (wC = !0), wC && (IC.reset(), Bz.splice(zC, 1))
        }
      }
      var ez = ["INPUT", "TEXTAREA", "SELECT"],
        sz = new WeakMap;

      function jz(CC) {
        return function CC(FC, zC) {
          if (oz("CSSGroupingRule") && FC.parentRule instanceof CSSGroupingRule || oz("CSSMediaRule") && FC.parentRule instanceof CSSMediaRule || oz("CSSSupportsRule") && FC.parentRule instanceof CSSSupportsRule || oz("CSSConditionRule") && FC.parentRule instanceof CSSConditionRule) {
            const IC = Array.from(FC.parentRule.cssRules).indexOf(FC);
            return zC.unshift(IC), CC(FC.parentRule, zC)
          }
          if (FC.parentStyleSheet) {
            const CC = Array.from(FC.parentStyleSheet.cssRules).indexOf(FC);
            zC.unshift(CC)
          }
          return zC
        }(CC, [])
      }

      function Kz(CC, FC, zC) {
        let IC, wC;
        return CC ? (CC.ownerNode ? IC = FC.getId(CC.ownerNode) : wC = zC.getId(CC), {
          styleId: wC,
          id: IC
        }) : {}
      }

      function Yz(CC, FC) {
        let {
          mirror: zC,
          stylesheetManager: IC
        } = CC;
        var wC, cC;
        let gC = null;
        gC = zC.getId("#document" === FC.nodeName ? FC : OC.host(FC));
        const yC = "#document" === FC.nodeName ? null === (wC = FC.defaultView) || void 0 === wC ? void 0 : wC.Document : null === (cC = FC.ownerDocument) || void 0 === cC || null === (cC = cC.defaultView) || void 0 === cC ? void 0 : cC.ShadowRoot,
          kC = (null == yC ? void 0 : yC.prototype) ? Object.getOwnPropertyDescriptor(null == yC ? void 0 : yC.prototype, "adoptedStyleSheets") : void 0;
        return null !== gC && -1 !== gC && yC && kC ? (Object.defineProperty(FC, "adoptedStyleSheets", {
          configurable: kC.configurable,
          enumerable: kC.enumerable,
          get() {
            var CC;
            return null === (CC = kC.get) || void 0 === CC ? void 0 : CC.call(this)
          },
          set(CC) {
            let FC;
            try {
              var zC;
              FC = null === (zC = kC.set) || void 0 === zC ? void 0 : zC.call(this, CC)
            } catch (CC) {
              if (CC && "object" == typeof CC && "NotAllowedError" === CC.name) return;
              throw CC
            }
            if (null !== gC && -1 !== gC) try {
              IC.adoptStyleSheets(CC, gC)
            } catch (CC) {}
            return FC
          }
        }), Tz((() => {
          Object.defineProperty(FC, "adoptedStyleSheets", {
            configurable: kC.configurable,
            enumerable: kC.enumerable,
            get: kC.get,
            set: kC.set
          })
        }))) : () => {}
      }
      var rz = new Set;

      function Az(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const zC = CC.doc.defaultView;
        if (!zC) return () => {};
        let wC, cC;
        ! function(CC, FC) {
          const {
            mutationCb: zC,
            mousemoveCb: IC,
            mouseInteractionCb: wC,
            scrollCb: cC,
            viewportResizeCb: gC,
            inputCb: yC,
            mediaInteractionCb: kC,
            styleSheetRuleCb: GC,
            styleDeclarationCb: vC,
            canvasMutationCb: pC,
            fontCb: nC,
            selectionCb: MC,
            customElementCb: NC
          } = CC;
          CC.mutationCb = function() {
            FC.mutation && FC.mutation(...arguments), zC(...arguments)
          }, CC.mousemoveCb = function() {
            FC.mousemove && FC.mousemove(...arguments), IC(...arguments)
          }, CC.mouseInteractionCb = function() {
            FC.mouseInteraction && FC.mouseInteraction(...arguments), wC(...arguments)
          }, CC.scrollCb = function() {
            FC.scroll && FC.scroll(...arguments), cC(...arguments)
          }, CC.viewportResizeCb = function() {
            FC.viewportResize && FC.viewportResize(...arguments), gC(...arguments)
          }, CC.inputCb = function() {
            FC.input && FC.input(...arguments), yC(...arguments)
          }, CC.mediaInteractionCb = function() {
            FC.mediaInteaction && FC.mediaInteaction(...arguments), kC(...arguments)
          }, CC.styleSheetRuleCb = function() {
            FC.styleSheetRule && FC.styleSheetRule(...arguments), GC(...arguments)
          }, CC.styleDeclarationCb = function() {
            FC.styleDeclaration && FC.styleDeclaration(...arguments), vC(...arguments)
          }, CC.canvasMutationCb = function() {
            FC.canvasMutation && FC.canvasMutation(...arguments), pC(...arguments)
          }, CC.fontCb = function() {
            FC.font && FC.font(...arguments), nC(...arguments)
          }, CC.selectionCb = function() {
            FC.selection && FC.selection(...arguments), MC(...arguments)
          }, CC.customElementCb = function() {
            FC.customElement && FC.customElement(...arguments), NC(...arguments)
          }
        }(CC, FC);
        const gC = [],
          yC = Tz((() => {
            try {
              if (cC) try {
                cC.destroy(), cC.reset()
              } finally {
                const CC = Bz.indexOf(cC); - 1 !== CC && Bz.splice(CC, 1)
              }
              CC.shadowDomManager.resetForDoc(CC.doc), null == wC || wC.disconnect()
            } finally {
              Gz(gC)
            }
          })),
          pC = (CC, FC) => {
            const zC = Tz((() => {
              try {
                return FC()
              } catch (FC) {
                throw rz.add(CC), FC
              }
            }))();
            "function" == typeof zC && gC.push(zC)
          };
        try {
          if (CC.recordDOM && pC("mutation", (() => {
              const FC = mz(CC, CC.doc);
              wC = FC.observer, cC = FC.buffer
            })), pC("move", (() => function(CC) {
              let {
                mousemoveCb: FC,
                sampling: zC,
                doc: IC,
                mirror: wC
              } = CC;
              if (!1 === zC.mousemove) return () => {};
              const cC = "number" == typeof zC.mousemove ? zC.mousemove : 50,
                gC = "number" == typeof zC.mousemoveCallback ? zC.mousemoveCallback : 500;
              let yC, GC = [];
              const vC = nz(Tz((CC => {
                  const zC = Date.now() - yC;
                  FC(GC.map((CC => (CC.timeOffset -= zC, CC))), CC), GC = [], yC = null
                })), gC),
                pC = Tz(nz(Tz((CC => {
                  const FC = Xz(CC),
                    {
                      clientX: zC,
                      clientY: IC
                    } = Wz(CC) ? CC.changedTouches[0] : CC;
                  yC || (yC = Nz()), GC.push({
                    x: zC,
                    y: IC,
                    id: wC.getId(FC),
                    timeOffset: Nz() - yC
                  }), vC("undefined" != typeof DragEvent && CC instanceof DragEvent ? kC.Drag : CC instanceof MouseEvent ? kC.MouseMove : kC.TouchMove)
                })), cC, {
                  trailing: !1
                })),
                nC = [gz("mousemove", pC, IC), gz("touchmove", pC, IC), gz("drag", pC, IC)];
              return Tz((() => {
                nC.forEach((CC => CC()))
              }))
            }(CC))), pC("mouseInteraction", (() => function(CC) {
              let {
                mouseInteractionCb: FC,
                doc: zC,
                mirror: wC,
                blockClass: cC,
                blockSelector: gC,
                sampling: yC
              } = CC;
              if (!1 === yC.mouseInteraction) return () => {};
              const kC = !0 === yC.mouseInteraction || void 0 === yC.mouseInteraction ? {} : yC.mouseInteraction,
                pC = [];
              let nC = null;
              return Object.keys(GC).filter((CC => Number.isNaN(Number(CC)) && !CC.endsWith("_Departed") && !1 !== kC[CC])).forEach((CC => {
                let yC = PF(CC);
                const kC = (CC => zC => {
                  const yC = Xz(zC);
                  if (Uz(yC, cC, gC, !0)) return;
                  let kC = null,
                    pC = CC;
                  if ("pointerType" in zC) {
                    switch (zC.pointerType) {
                      case "mouse":
                        kC = vC.Mouse;
                        break;
                      case "touch":
                        kC = vC.Touch;
                        break;
                      case "pen":
                        kC = vC.Pen
                    }
                    kC === vC.Touch && (GC[CC] === GC.MouseDown ? pC = "TouchStart" : GC[CC] === GC.MouseUp && (pC = "TouchEnd"))
                  } else Wz(zC) && (kC = vC.Touch);
                  null !== kC ? (nC = kC, (pC.startsWith("Touch") && kC === vC.Touch || pC.startsWith("Mouse") && kC === vC.Mouse) && (kC = null)) : GC[CC] === GC.Click && (kC = nC, nC = null);
                  const MC = Wz(zC) ? zC.changedTouches[0] : zC;
                  if (!MC) return;
                  const NC = wC.getId(yC),
                    {
                      clientX: iC,
                      clientY: tC
                    } = MC;
                  Tz(FC)(IC({
                    type: GC[pC],
                    id: NC,
                    x: iC,
                    y: tC
                  }, null !== kC && {
                    pointerType: kC
                  }))
                })(CC);
                if (window.PointerEvent) switch (GC[CC]) {
                  case GC.MouseDown:
                  case GC.MouseUp:
                    yC = yC.replace("mouse", "pointer");
                    break;
                  case GC.TouchStart:
                  case GC.TouchEnd:
                    return
                }
                pC.push(gz(yC, kC, zC))
              })), Tz((() => {
                pC.forEach((CC => CC()))
              }))
            }(CC))), pC("scroll", (() => Lz(CC))), pC("viewportResize", (() => function(CC, FC) {
              let {
                viewportResizeCb: zC
              } = CC, {
                win: IC
              } = FC, wC = -1, cC = -1;
              return gz("resize", Tz(nz(Tz((() => {
                const CC = tz(),
                  FC = Jz();
                wC === CC && cC === FC || (zC({
                  width: Number(FC),
                  height: Number(CC)
                }), wC = CC, cC = FC)
              })), 200)), IC)
            }(CC, {
              win: zC
            }))), pC("input", (() => function(CC) {
              let {
                inputCb: FC,
                doc: zC,
                mirror: wC,
                blockClass: cC,
                blockSelector: gC,
                ignoreClass: yC,
                ignoreSelector: kC,
                maskInputOptions: GC,
                maskInputFn: vC,
                sampling: pC,
                userTriggeredOnInput: nC
              } = CC;

              function MC(CC) {
                let FC = Xz(CC);
                const IC = CC.isTrusted,
                  wC = zC.defaultView;
                if (FC && wC && !(FC instanceof wC.HTMLElement)) return;
                const pC = FC && FC.tagName;
                if (FC && "OPTION" === pC && (FC = OC.parentElement(FC)), !FC || !pC || 0 > ez.indexOf(pC) || Uz(FC, cC, gC, !0)) return;
                if (FC.classList.contains(yC) || kC && FC.matches(kC)) return;
                let MC = FC.value,
                  iC = !1;
                const tC = HF(FC) || "";
                "radio" === tC || "checkbox" === tC ? iC = FC.checked : (GC[pC.toLowerCase()] || GC[tC]) && (MC = SF({
                  element: FC,
                  maskInputOptions: GC,
                  tagName: pC,
                  type: tC,
                  value: MC,
                  maskInputFn: vC
                })), NC(FC, nC ? {
                  text: MC,
                  isChecked: iC,
                  userTriggered: IC
                } : {
                  text: MC,
                  isChecked: iC
                });
                const JC = FC.name;
                "radio" === tC && JC && iC && zC.querySelectorAll(`input[type="radio"][name="${JC}"]`).forEach((CC => {
                  if (CC !== FC) {
                    const FC = CC.value;
                    NC(CC, nC ? {
                      text: FC,
                      isChecked: !iC,
                      userTriggered: !1
                    } : {
                      text: FC,
                      isChecked: !iC
                    })
                  }
                }))
              }

              function NC(CC, zC) {
                const cC = sz.get(CC);
                if (!cC || cC.text !== zC.text || cC.isChecked !== zC.isChecked) {
                  sz.set(CC, zC);
                  const cC = wC.getId(CC);
                  Tz(FC)(IC(IC({}, zC), {}, {
                    id: cC
                  }))
                }
              }
              const iC = ("last" === pC.input ? ["change"] : ["input", "change"]).map((CC => gz(CC, Tz(MC), zC))),
                tC = zC.defaultView;
              if (!tC) return () => {
                iC.forEach((CC => CC()))
              };
              const JC = tC.Object.getOwnPropertyDescriptor(tC.HTMLInputElement.prototype, "value");
              return JC && JC.set && iC.push(...[
                [tC.HTMLInputElement.prototype, "value"],
                [tC.HTMLInputElement.prototype, "checked"],
                [tC.HTMLSelectElement.prototype, "value"],
                [tC.HTMLTextAreaElement.prototype, "value"],
                [tC.HTMLSelectElement.prototype, "selectedIndex"],
                [tC.HTMLOptionElement.prototype, "selected"]
              ].map((CC => Mz(CC[0], CC[1], {
                set() {
                  Tz(MC)({
                    target: this,
                    isTrusted: !1
                  })
                }
              }, !1, tC)))), Tz((() => {
                Gz(iC)
              }))
            }(CC))), pC("mediaInteraction", (() => function(CC) {
              let {
                mediaInteractionCb: FC,
                blockClass: zC,
                blockSelector: IC,
                mirror: wC,
                sampling: cC,
                doc: gC
              } = CC;
              const yC = Tz((CC => nz(Tz((cC => {
                  const gC = Xz(cC);
                  if (!gC || Uz(gC, zC, IC, !0)) return;
                  const {
                    currentTime: yC,
                    volume: kC,
                    muted: GC,
                    playbackRate: vC,
                    loop: pC
                  } = gC;
                  FC({
                    type: CC,
                    id: wC.getId(gC),
                    currentTime: yC,
                    volume: kC,
                    muted: GC,
                    playbackRate: vC,
                    loop: pC
                  })
                })), cC.media || 500))),
                kC = [gz("play", yC(nC.Play), gC), gz("pause", yC(nC.Pause), gC), gz("seeked", yC(nC.Seeked), gC), gz("volumechange", yC(nC.VolumeChange), gC), gz("ratechange", yC(nC.RateChange), gC)];
              return Tz((() => {
                kC.forEach((CC => CC()))
              }))
            }(CC))), CC.recordDOM) {
            const FC = function(CC) {
              const FC = new Map,
                zC = new Set;
              let IC = !0;
              const wC = CC => {
                  if (IC) try {
                    CC()
                  } catch (CC) {}
                },
                cC = CC => {
                  var zC;
                  const IC = FC.get(CC);
                  if (IC) {
                    for (; null === (zC = IC[0]) || void 0 === zC ? void 0 : zC.ready;) {
                      const CC = IC.shift();
                      (null == CC ? void 0 : CC.emit) && wC(CC.emit)
                    }
                    0 === IC.length && FC.delete(CC)
                  }
                };
              return {
                queueMutation(CC, zC) {
                  if (!CC) return void wC(zC);
                  const IC = FC.get(CC);
                  IC ? (IC.push({
                    emit: zC,
                    ready: !0
                  }), cC(CC)) : wC(zC)
                },
                queuePendingMutation(gC, yC, kC) {
                  if (!IC) return () => {};
                  let GC = FC.get(gC);
                  GC || (GC = [], FC.set(gC, GC));
                  const vC = {
                    emit: yC,
                    ready: !1
                  };
                  GC.push(vC);
                  let pC, nC = !1,
                    MC = !1;
                  const NC = () => {
                    nC || MC || (nC = !0, void 0 !== pC && zC.delete(pC), vC.ready = !0, vC.emit = void 0, cC(gC))
                  };
                  try {
                    pC = CC.setTimeout(NC, 5e3), nC || MC ? CC.clearTimeout(pC) : zC.add(pC)
                  } catch (CC) {
                    NC()
                  }
                  return FC => {
                    !MC && IC && (MC = !0, void 0 !== pC && (CC.clearTimeout(pC), zC.delete(pC)), nC ? FC && wC(kC) : (vC.ready = !0, FC || (vC.emit = void 0), cC(gC)))
                  }
                },
                reset() {
                  IC = !1, zC.forEach((FC => CC.clearTimeout(FC))), zC.clear(), FC.clear()
                }
              }
            }(zC);
            gC.push(FC.reset), pC("styleSheet", (() => function(CC, FC) {
              let {
                styleSheetRuleCb: zC,
                mirror: IC,
                stylesheetManager: wC
              } = CC, {
                win: cC,
                mutationQueue: gC
              } = FC;
              if (!cC.CSSStyleSheet || !cC.CSSStyleSheet.prototype) return () => {};
              const yC = cC.CSSStyleSheet.prototype.insertRule;
              cC.CSSStyleSheet.prototype.insertRule = new Proxy(yC, {
                apply: Tz(((CC, FC, cC) => {
                  const [yC] = cC, kC = CC.apply(FC, cC);
                  wC.onCssomSheetMutation(FC);
                  const {
                    id: GC,
                    styleId: vC
                  } = Kz(FC, IC, wC.styleMirror);
                  return (GC && -1 !== GC || vC && -1 !== vC) && gC.queueMutation(FC, (() => zC({
                    id: GC,
                    styleId: vC,
                    adds: [{
                      rule: yC,
                      index: kC
                    }]
                  }))), kC
                }), "host")
              }), cC.CSSStyleSheet.prototype.addRule = function(CC, FC) {
                let zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.cssRules.length;
                return cC.CSSStyleSheet.prototype.insertRule.apply(this, [`${CC} { ${FC} }`, zC])
              };
              const kC = cC.CSSStyleSheet.prototype.deleteRule;
              let GC, vC;
              cC.CSSStyleSheet.prototype.deleteRule = new Proxy(kC, {
                apply: Tz(((CC, FC, cC) => {
                  const [yC] = cC, kC = CC.apply(FC, cC);
                  wC.onCssomSheetMutation(FC);
                  const {
                    id: GC,
                    styleId: vC
                  } = Kz(FC, IC, wC.styleMirror);
                  return (GC && -1 !== GC || vC && -1 !== vC) && gC.queueMutation(FC, (() => zC({
                    id: GC,
                    styleId: vC,
                    removes: [{
                      index: yC
                    }]
                  }))), kC
                }), "host")
              }), cC.CSSStyleSheet.prototype.removeRule = function(CC) {
                return cC.CSSStyleSheet.prototype.deleteRule.apply(this, [CC])
              }, cC.CSSStyleSheet.prototype.replace && (GC = cC.CSSStyleSheet.prototype.replace, cC.CSSStyleSheet.prototype.replace = new Proxy(GC, {
                apply: Tz(((CC, FC, cC) => {
                  const [yC] = cC, kC = CC.apply(FC, cC);
                  try {
                    const CC = null == kC ? void 0 : kC.then;
                    if (FC.ownerNode || !kC || "function" != typeof CC) return kC;
                    wC.onCssomSheetMutation(FC);
                    const {
                      id: cC,
                      styleId: GC
                    } = Kz(FC, IC, wC.styleMirror);
                    if (!(cC && -1 !== cC || GC && -1 !== GC)) return kC;
                    const vC = gC.queuePendingMutation(FC, (() => zC({
                      id: cC,
                      styleId: GC,
                      replace: yC
                    })), (() => {
                      const CC = pF(FC);
                      null !== CC && zC({
                        id: cC,
                        styleId: GC,
                        replace: CC
                      })
                    }));
                    try {
                      CC.call(kC, (() => vC(!0)), (() => vC(!1)))
                    } catch (zC) {
                      vC(!1)
                    }
                  } catch (zC) {}
                  return kC
                }), "host")
              })), cC.CSSStyleSheet.prototype.replaceSync && (vC = cC.CSSStyleSheet.prototype.replaceSync, cC.CSSStyleSheet.prototype.replaceSync = new Proxy(vC, {
                apply: Tz(((CC, FC, cC) => {
                  const [yC] = cC, kC = CC.apply(FC, cC);
                  wC.onCssomSheetMutation(FC);
                  const {
                    id: GC,
                    styleId: vC
                  } = Kz(FC, IC, wC.styleMirror);
                  return (GC && -1 !== GC || vC && -1 !== vC) && gC.queueMutation(FC, (() => zC({
                    id: GC,
                    styleId: vC,
                    replaceSync: yC
                  }))), kC
                }), "host")
              }));
              const pC = {};
              CI("CSSGroupingRule") ? pC.CSSGroupingRule = cC.CSSGroupingRule : (CI("CSSMediaRule") && (pC.CSSMediaRule = cC.CSSMediaRule), CI("CSSConditionRule") && (pC.CSSConditionRule = cC.CSSConditionRule), CI("CSSSupportsRule") && (pC.CSSSupportsRule = cC.CSSSupportsRule));
              const nC = {};
              return Object.entries(pC).forEach((CC => {
                let [FC, cC] = CC;
                nC[FC] = {
                  insertRule: cC.prototype.insertRule,
                  deleteRule: cC.prototype.deleteRule
                }, cC.prototype.insertRule = new Proxy(nC[FC].insertRule, {
                  apply: Tz(((CC, FC, cC) => {
                    const [yC] = cC, kC = CC.apply(FC, cC);
                    wC.onCssomSheetMutation(FC.parentStyleSheet);
                    const {
                      id: GC,
                      styleId: vC
                    } = Kz(FC.parentStyleSheet, IC, wC.styleMirror);
                    if (FC.parentStyleSheet && (GC && -1 !== GC || vC && -1 !== vC)) {
                      const CC = [...jz(FC), kC];
                      gC.queueMutation(FC.parentStyleSheet, (() => zC({
                        id: GC,
                        styleId: vC,
                        adds: [{
                          rule: yC,
                          index: CC
                        }]
                      })))
                    }
                    return kC
                  }), "host")
                }), cC.prototype.deleteRule = new Proxy(nC[FC].deleteRule, {
                  apply: Tz(((CC, FC, cC) => {
                    const [yC] = cC, kC = CC.apply(FC, cC);
                    wC.onCssomSheetMutation(FC.parentStyleSheet);
                    const {
                      id: GC,
                      styleId: vC
                    } = Kz(FC.parentStyleSheet, IC, wC.styleMirror);
                    if (FC.parentStyleSheet && (GC && -1 !== GC || vC && -1 !== vC)) {
                      const CC = [...jz(FC), yC];
                      gC.queueMutation(FC.parentStyleSheet, (() => zC({
                        id: GC,
                        styleId: vC,
                        removes: [{
                          index: CC
                        }]
                      })))
                    }
                    return kC
                  }), "host")
                })
              })), Tz((() => {
                cC.CSSStyleSheet.prototype.insertRule = yC, cC.CSSStyleSheet.prototype.deleteRule = kC, GC && (cC.CSSStyleSheet.prototype.replace = GC), vC && (cC.CSSStyleSheet.prototype.replaceSync = vC), Object.entries(pC).forEach((CC => {
                  let [FC, zC] = CC;
                  zC.prototype.insertRule = nC[FC].insertRule, zC.prototype.deleteRule = nC[FC].deleteRule
                }))
              }))
            }(CC, {
              win: zC,
              mutationQueue: FC
            }))), pC("adoptedStyleSheet", (() => Yz(CC, CC.doc))), pC("styleDeclaration", (() => function(CC, FC) {
              let {
                styleDeclarationCb: zC,
                mirror: IC,
                ignoreCSSAttributes: wC,
                stylesheetManager: cC
              } = CC, {
                win: gC,
                mutationQueue: yC
              } = FC;
              const kC = gC.CSSStyleDeclaration.prototype.setProperty;
              gC.CSSStyleDeclaration.prototype.setProperty = new Proxy(kC, {
                apply: Tz(((CC, FC, gC) => {
                  var kC;
                  const [GC, vC, pC] = gC, nC = CC.apply(FC, gC);
                  if (wC.has(GC)) return nC;
                  const MC = null === (kC = FC.parentRule) || void 0 === kC ? void 0 : kC.parentStyleSheet;
                  cC.onCssomSheetMutation(MC);
                  const {
                    id: NC,
                    styleId: iC
                  } = Kz(MC, IC, cC.styleMirror);
                  if (NC && -1 !== NC || iC && -1 !== iC) {
                    const CC = jz(FC.parentRule);
                    yC.queueMutation(MC, (() => zC({
                      id: NC,
                      styleId: iC,
                      set: {
                        property: GC,
                        value: vC,
                        priority: pC
                      },
                      index: CC
                    })))
                  }
                  return nC
                }), "host")
              });
              const GC = gC.CSSStyleDeclaration.prototype.removeProperty;
              return gC.CSSStyleDeclaration.prototype.removeProperty = new Proxy(GC, {
                apply: Tz(((CC, FC, gC) => {
                  var kC;
                  const [GC] = gC, vC = CC.apply(FC, gC);
                  if (wC.has(GC)) return vC;
                  const pC = null === (kC = FC.parentRule) || void 0 === kC ? void 0 : kC.parentStyleSheet;
                  cC.onCssomSheetMutation(pC);
                  const {
                    id: nC,
                    styleId: MC
                  } = Kz(pC, IC, cC.styleMirror);
                  if (nC && -1 !== nC || MC && -1 !== MC) {
                    const CC = jz(FC.parentRule);
                    yC.queueMutation(pC, (() => zC({
                      id: nC,
                      styleId: MC,
                      remove: {
                        property: GC
                      },
                      index: CC
                    })))
                  }
                  return vC
                }), "host")
              }), Tz((() => {
                gC.CSSStyleDeclaration.prototype.setProperty = kC, gC.CSSStyleDeclaration.prototype.removeProperty = GC
              }))
            }(CC, {
              win: zC,
              mutationQueue: FC
            }))), CC.collectFonts && pC("font", (() => function(CC) {
              let {
                fontCb: FC,
                doc: zC
              } = CC;
              const IC = zC.defaultView;
              if (!IC) return () => {};
              const wC = [],
                cC = new WeakMap,
                gC = IC.FontFace;
              IC.FontFace = function(CC, FC, zC) {
                const IC = new gC(CC, FC, zC);
                return cC.set(IC, {
                  family: CC,
                  buffer: "string" != typeof FC,
                  descriptors: zC,
                  fontSource: "string" == typeof FC ? FC : JSON.stringify(Array.from(new Uint8Array(FC)))
                }), IC
              };
              const yC = RC(zC.fonts, "add", (function(CC) {
                return function(zC) {
                  return setTimeout(Tz((() => {
                    const CC = cC.get(zC);
                    CC && (FC(CC), cC.delete(zC))
                  })), 0), CC.apply(this, [zC])
                }
              }));
              return wC.push((() => {
                IC.FontFace = gC
              })), wC.push(yC), Tz((() => {
                wC.forEach((CC => CC()))
              }))
            }(CC)))
          }
          pC("selection", (() => function(CC) {
            const {
              doc: FC,
              mirror: zC,
              blockClass: IC,
              blockSelector: wC,
              selectionCb: cC
            } = CC;
            let gC = !0;
            const yC = Tz((() => {
              const CC = FC.getSelection();
              if (!CC || gC && (null == CC ? void 0 : CC.isCollapsed)) return;
              gC = CC.isCollapsed || !1;
              const yC = [],
                kC = CC.rangeCount || 0;
              for (let FC = 0; kC > FC; FC++) {
                const {
                  startContainer: cC,
                  startOffset: gC,
                  endContainer: kC,
                  endOffset: GC
                } = CC.getRangeAt(FC);
                Uz(cC, IC, wC, !0) || Uz(kC, IC, wC, !0) || yC.push({
                  start: zC.getId(cC),
                  startOffset: gC,
                  end: zC.getId(kC),
                  endOffset: GC
                })
              }
              cC({
                Tn: yC
              })
            }));
            return yC(), gz("selectionchange", yC)
          }(CC))), pC("customElement", (() => function(CC) {
            let {
              doc: FC,
              customElementCb: zC
            } = CC;
            const IC = FC.defaultView;
            return IC && IC.customElements ? RC(IC.customElements, "define", (function(CC) {
              return function(FC, IC, wC) {
                try {
                  zC({
                    define: {
                      name: FC
                    }
                  })
                } catch (CC) {
                  console.warn(`Custom element callback failed for ${FC}`)
                }
                return CC.apply(this, [FC, IC, wC])
              }
            })) : () => {}
          }(CC)));
          for (const FC of CC.plugins) pC(`plugin:${FC.name}`, (() => FC.observer(FC.callback, zC, FC.options)))
        } catch (CC) {
          try {
            yC()
          } catch (CC) {}
          throw CC
        }
        return yC
      }

      function oz(CC) {
        return void 0 !== window[CC]
      }

      function CI(CC) {
        return Boolean(void 0 !== window[CC] && window[CC].prototype && "insertRule" in window[CC].prototype && "deleteRule" in window[CC].prototype)
      }
      var FI = class {
          constructor(CC) {
            wF(this, "generateIdFn", void 0), wF(this, "iframeRemoteIdToLocalIdMap", new WeakMap), wF(this, "iframeLocalIdToRemoteIdMap", new WeakMap), this.generateIdFn = CC
          }
          getId(CC, FC, zC, IC) {
            if (0 > FC) return FC;
            const wC = zC || this.getRemoteIdToLocalIdMap(CC),
              cC = IC || this.getLocalIdToRemoteIdMap(CC);
            let gC = wC.get(FC);
            return void 0 === gC && (gC = this.generateIdFn(), wC.set(FC, gC), cC.set(gC, FC)), gC
          }
          getIds(CC, FC) {
            const zC = this.getRemoteIdToLocalIdMap(CC),
              IC = this.getLocalIdToRemoteIdMap(CC);
            return FC.map((FC => this.getId(CC, FC, zC, IC)))
          }
          getRemoteId(CC, FC, zC) {
            var IC;
            return "number" != typeof FC || 0 > FC ? FC : null !== (IC = (zC || this.getLocalIdToRemoteIdMap(CC)).get(FC)) && void 0 !== IC ? IC : -1
          }
          getRemoteIds(CC, FC) {
            const zC = this.getLocalIdToRemoteIdMap(CC);
            return FC.map((FC => this.getRemoteId(CC, FC, zC)))
          }
          reset(CC) {
            if (!CC) return this.iframeRemoteIdToLocalIdMap = new WeakMap, void(this.iframeLocalIdToRemoteIdMap = new WeakMap);
            this.iframeRemoteIdToLocalIdMap.delete(CC), this.iframeLocalIdToRemoteIdMap.delete(CC)
          }
          getRemoteIdToLocalIdMap(CC) {
            let FC = this.iframeRemoteIdToLocalIdMap.get(CC);
            return FC || (FC = new Map, this.iframeRemoteIdToLocalIdMap.set(CC, FC)), FC
          }
          getLocalIdToRemoteIdMap(CC) {
            let FC = this.iframeLocalIdToRemoteIdMap.get(CC);
            return FC || (FC = new Map, this.iframeLocalIdToRemoteIdMap.set(CC, FC)), FC
          }
        },
        zI = class {
          constructor(CC) {
            wF(this, "iframes", new WeakMap), wF(this, "crossOriginIframeMap", new WeakMap), wF(this, "crossOriginIframeMirror", new FI(dF)), wF(this, "crossOriginIframeStyleMirror", void 0), wF(this, "crossOriginIframeRootIdMap", new WeakMap), wF(this, "mirror", void 0), wF(this, "mutationCb", void 0), wF(this, "wrappedEmit", void 0), wF(this, "loadListener", void 0), wF(this, "pageHideListener", void 0), wF(this, "stylesheetManager", void 0), wF(this, "recordCrossOriginIframes", void 0), wF(this, "messageHandler", void 0), wF(this, "nestedIframeListeners", new Map), wF(this, "attachedWindows", new WeakMap), wF(this, "attachedDocuments", new WeakMap), wF(this, "attachedIframes", new Map), wF(this, "loadListenerDisposers", new WeakMap), wF(this, "iframeElementsById", new Map), wF(this, "pageHideHandlers", new WeakMap), this.mutationCb = CC.mutationCb, this.wrappedEmit = CC.wrappedEmit, this.stylesheetManager = CC.stylesheetManager, this.recordCrossOriginIframes = CC.recordCrossOriginIframes, this.crossOriginIframeStyleMirror = new FI(this.stylesheetManager.styleMirror.generateId.bind(this.stylesheetManager.styleMirror)), this.mirror = CC.mirror, this.messageHandler = this.handleMessage.bind(this), this.recordCrossOriginIframes && window.addEventListener("message", this.messageHandler)
          }
          addIframe(CC) {
            this.iframes.set(CC, !0), CC.contentWindow && this.crossOriginIframeMap.set(CC.contentWindow, CC)
          }
          registerLoadListenerDisposer(CC, FC) {
            let zC = this.loadListenerDisposers.get(CC);
            zC || (zC = new Set, this.loadListenerDisposers.set(CC, zC)), zC.add(FC);
            const IC = this.mirror.getId(CC); - 1 !== IC && this.iframeElementsById.set(IC, CC)
          }
          getIframeElementById(CC) {
            var FC, zC, IC;
            return null !== (FC = null !== (zC = null === (IC = this.attachedIframes.get(CC)) || void 0 === IC ? void 0 : IC.element) && void 0 !== zC ? zC : this.iframeElementsById.get(CC)) && void 0 !== FC ? FC : null
          }
          forgetIframeId(CC) {
            this.attachedIframes.delete(CC), this.iframeElementsById.delete(CC)
          }
          disposeLoadListeners(CC) {
            const FC = this.loadListenerDisposers.get(CC);
            FC && (FC.forEach((CC => kz(CC))), this.loadListenerDisposers.delete(CC))
          }
          removePageHideListener(CC) {
            const FC = this.pageHideHandlers.get(CC);
            FC && (FC.forEach((CC => {
              let {
                win: FC,
                handler: zC
              } = CC;
              yz(FC, "pagehide", zC)
            })), this.pageHideHandlers.delete(CC))
          }
          addLoadListener(CC) {
            this.loadListener = CC
          }
          addPageHideListener(CC) {
            this.pageHideListener = CC
          }
          removeLoadListener() {
            this.loadListener = void 0
          }
          trackIframeContent(CC, FC) {
            const zC = this.mirror.getId(CC);
            return this.attachedIframes.set(zC, {
              element: CC,
              content: FC
            }), zC
          }
          attachIframe(CC, FC) {
            var zC;
            const IC = this.trackIframeContent(CC, FC);
            if (CC.contentDocument) {
              let FC = this.attachedDocuments.get(CC);
              FC || (FC = new Set, this.attachedDocuments.set(CC, FC)), FC.add(CC.contentDocument)
            }
            this.mutationCb({
              adds: [{
                parentId: IC,
                nextId: null,
                node: FC
              }],
              removes: [],
              texts: [],
              attributes: [],
              isAttachIframe: !0
            });
            const wC = CC.contentWindow;
            if (this.recordCrossOriginIframes && wC && !this.nestedIframeListeners.has(wC)) {
              const FC = this.handleMessage.bind(this);
              kz((() => {
                wC.addEventListener("message", FC), this.nestedIframeListeners.set(wC, FC);
                let zC = this.attachedWindows.get(CC);
                zC || (zC = new Set, this.attachedWindows.set(CC, zC)), zC.add(wC)
              }))
            }
            kz((() => {
              const FC = CC.contentWindow;
              if (!FC) return;
              let zC = this.pageHideHandlers.get(CC);
              if (zC)
                for (const CC of zC)
                  if (CC.win === FC) return;
              const IC = () => {
                var FC;
                null === (FC = this.pageHideListener) || void 0 === FC || FC.call(this, CC), CC.contentDocument && this.mirror.removeNodeFromMap(CC.contentDocument)
              };
              FC.addEventListener("pagehide", IC), zC || (zC = new Set, this.pageHideHandlers.set(CC, zC)), zC.add({
                win: FC,
                handler: IC
              })
            })), null === (zC = this.loadListener) || void 0 === zC || zC.call(this, CC), CC.contentDocument && CC.contentDocument.adoptedStyleSheets && CC.contentDocument.adoptedStyleSheets.length > 0 && this.stylesheetManager.adoptStyleSheets(CC.contentDocument.adoptedStyleSheets, this.mirror.getId(CC.contentDocument))
          }
          handleMessage(CC) {
            const FC = CC;
            if ("rrweb" !== FC.data.type || FC.origin !== FC.data.origin) return;
            if (!CC.source) return;
            const zC = this.crossOriginIframeMap.get(CC.source);
            if (!zC) return;
            const IC = this.transformCrossOriginEvent(zC, FC.data.event);
            IC && this.wrappedEmit(IC, FC.data.isCheckout)
          }
          transformCrossOriginEvent(CC, FC) {
            switch (FC.type) {
              case yC.FullSnapshot: {
                this.crossOriginIframeMirror.reset(CC), this.crossOriginIframeStyleMirror.reset(CC), this.replaceIdOnNode(FC.data.node, CC);
                const zC = FC.data.node.id;
                return this.crossOriginIframeRootIdMap.set(CC, zC), this.patchRootIdOnNode(FC.data.node, zC), this.trackIframeContent(CC, FC.data.node), {
                  timestamp: FC.timestamp,
                  type: yC.IncrementalSnapshot,
                  data: {
                    source: kC.Mutation,
                    adds: [{
                      parentId: this.mirror.getId(CC),
                      nextId: null,
                      node: FC.data.node
                    }],
                    removes: [],
                    texts: [],
                    attributes: [],
                    isAttachIframe: !0
                  }
                }
              }
              case yC.Meta:
              case yC.Load:
              case yC.DomContentLoaded:
                return !1;
              case yC.Plugin:
                return FC;
              case yC.Custom:
                return this.replaceIds(FC.data.payload, CC, ["id", "parentId", "previousId", "nextId"]), FC;
              case yC.IncrementalSnapshot:
                switch (FC.data.source) {
                  case kC.Mutation:
                    return FC.data.adds.forEach((FC => {
                      this.replaceIds(FC, CC, ["parentId", "nextId", "previousId"]), this.replaceIdOnNode(FC.node, CC);
                      const zC = this.crossOriginIframeRootIdMap.get(CC);
                      zC && this.patchRootIdOnNode(FC.node, zC)
                    })), FC.data.removes.forEach((FC => {
                      this.replaceIds(FC, CC, ["parentId", "id"])
                    })), FC.data.attributes.forEach((FC => {
                      this.replaceIds(FC, CC, ["id"])
                    })), FC.data.texts.forEach((FC => {
                      this.replaceIds(FC, CC, ["id"])
                    })), FC;
                  case kC.Drag:
                  case kC.TouchMove:
                  case kC.MouseMove:
                    return FC.data.positions.forEach((FC => {
                      this.replaceIds(FC, CC, ["id"])
                    })), FC;
                  case kC.ViewportResize:
                    return !1;
                  case kC.MediaInteraction:
                  case kC.MouseInteraction:
                  case kC.Scroll:
                  case kC.CanvasMutation:
                  case kC.Input:
                    return this.replaceIds(FC.data, CC, ["id"]), FC;
                  case kC.StyleSheetRule:
                  case kC.StyleDeclaration:
                    return this.replaceIds(FC.data, CC, ["id"]), this.replaceStyleIds(FC.data, CC, ["styleId"]), FC;
                  case kC.Font:
                    return FC;
                  case kC.Selection:
                    return FC.data.Tn.forEach((FC => {
                      this.replaceIds(FC, CC, ["start", "end"])
                    })), FC;
                  case kC.AdoptedStyleSheet:
                    var zC;
                    return this.replaceIds(FC.data, CC, ["id"]), this.replaceStyleIds(FC.data, CC, ["styleIds"]), null === (zC = FC.data.styles) || void 0 === zC || zC.forEach((FC => {
                      this.replaceStyleIds(FC, CC, ["styleId"])
                    })), FC
                }
            }
            return !1
          }
          replace(CC, FC, zC, IC) {
            for (const wC of IC)(Array.isArray(FC[wC]) || "number" == typeof FC[wC]) && (FC[wC] = Array.isArray(FC[wC]) ? CC.getIds(zC, FC[wC]) : CC.getId(zC, FC[wC]));
            return FC
          }
          replaceIds(CC, FC, zC) {
            return this.replace(this.crossOriginIframeMirror, CC, FC, zC)
          }
          replaceStyleIds(CC, FC, zC) {
            return this.replace(this.crossOriginIframeStyleMirror, CC, FC, zC)
          }
          replaceIdOnNode(CC, FC) {
            this.replaceIds(CC, FC, ["id", "rootId"]), "childNodes" in CC && CC.childNodes.forEach((CC => {
              this.replaceIdOnNode(CC, FC)
            }))
          }
          patchRootIdOnNode(CC, FC) {
            CC.type === MC.Document || CC.rootId || (CC.rootId = FC), "childNodes" in CC && CC.childNodes.forEach((CC => {
              this.patchRootIdOnNode(CC, FC)
            }))
          }
          removeIframeById(CC) {
            const FC = this.attachedIframes.get(CC),
              zC = (null == FC ? void 0 : FC.element) || this.iframeElementsById.get(CC) || this.mirror.getNode(CC);
            if (this.iframeElementsById.delete(CC), zC) {
              const CC = zC.contentWindow,
                FC = this.attachedWindows.get(zC);
              FC && (FC.forEach((CC => {
                const FC = this.nestedIframeListeners.get(CC);
                FC && (yz(CC, "message", FC), this.nestedIframeListeners.delete(CC)), this.crossOriginIframeMap.delete(CC)
              })), this.attachedWindows.delete(zC)), CC && this.nestedIframeListeners.has(CC) && (yz(CC, "message", this.nestedIframeListeners.get(CC)), this.nestedIframeListeners.delete(CC)), CC && this.crossOriginIframeMap.delete(CC), this.iframes.delete(zC), this.disposeLoadListeners(zC), this.removePageHideListener(zC);
              const IC = this.attachedDocuments.get(zC);
              IC && (IC.forEach((CC => {
                kz((() => this.mirror.removeNodeFromMap(CC)))
              })), kz((() => lz(zC, IC))), this.attachedDocuments.delete(zC))
            }
            FC && this.attachedIframes.delete(CC)
          }
          cleanupDetachedIframes() {
            if (0 === this.attachedIframes.size) return;
            const CC = [];
            this.attachedIframes.forEach(((FC, zC) => {
              this.mirror.has(zC) || CC.push(zC)
            })), CC.forEach((CC => this.removeIframeById(CC)))
          }
          reattachIframes() {
            this.attachedIframes.forEach(((CC, FC) => {
              let {
                content: zC
              } = CC;
              this.mirror.has(FC) ? this.mutationCb({
                adds: [{
                  parentId: FC,
                  nextId: null,
                  node: zC
                }],
                removes: [],
                texts: [],
                attributes: [],
                isAttachIframe: !0
              }) : this.attachedIframes.delete(FC)
            }))
          }
          destroy() {
            this.recordCrossOriginIframes && yz(window, "message", this.messageHandler), this.nestedIframeListeners.forEach(((CC, FC) => {
              yz(FC, "message", CC)
            })), this.nestedIframeListeners.clear();
            const CC = new Set;
            this.iframeElementsById.forEach((FC => CC.add(FC))), this.attachedIframes.forEach((FC => {
              let {
                element: zC
              } = FC;
              return CC.add(zC)
            })), CC.forEach((CC => {
              this.disposeLoadListeners(CC), this.removePageHideListener(CC)
            })), this.crossOriginIframeMirror.reset(), this.crossOriginIframeStyleMirror.reset(), this.attachedIframes.clear(), this.crossOriginIframeMap = new WeakMap, this.iframes = new WeakMap, this.crossOriginIframeRootIdMap = new WeakMap, this.loadListenerDisposers = new WeakMap, this.pageHideHandlers = new WeakMap, this.attachedDocuments = new WeakMap, this.attachedWindows = new WeakMap, this.iframeElementsById = new Map
          }
        },
        II = class {
          constructor(CC) {
            wF(this, "shadowDoms", new WeakSet), wF(this, "mutationCb", void 0), wF(this, "scrollCb", void 0), wF(this, "bypassOptions", void 0), wF(this, "mirror", void 0), wF(this, "restoreHandlers", []), this.mutationCb = CC.mutationCb, this.scrollCb = CC.scrollCb, this.bypassOptions = CC.bypassOptions, this.mirror = CC.mirror, this.init()
          }
          init() {
            this.reset(), this.patchAttachShadow(Element, document)
          }
          addShadowRoot(CC, FC) {
            var zC, wC;
            if (!yF(CC)) return;
            if (this.shadowDoms.has(CC)) return;
            this.shadowDoms.add(CC);
            const cC = null !== (zC = null === (wC = OC.host(CC)) || void 0 === wC ? void 0 : wC.ownerDocument) && void 0 !== zC ? zC : FC,
              {
                observer: gC,
                buffer: yC
              } = mz(IC(IC({}, this.bypassOptions), {}, {
                doc: cC,
                mutationCb: this.mutationCb,
                mirror: this.mirror,
                shadowDomManager: this
              }), CC);
            this.restoreHandlers.push({
              doc: cC,
              handler() {
                gC.disconnect(), yC.destroy(), yC.releaseCanvasManager();
                const CC = Bz.indexOf(yC); - 1 !== CC && Bz.splice(CC, 1)
              }
            }), this.restoreHandlers.push({
              doc: cC,
              handler: Lz(IC(IC({}, this.bypassOptions), {}, {
                scrollCb: this.scrollCb,
                doc: CC,
                mirror: this.mirror
              }))
            }), setTimeout((() => {
              CC.adoptedStyleSheets && CC.adoptedStyleSheets.length > 0 && this.bypassOptions.stylesheetManager.adoptStyleSheets(CC.adoptedStyleSheets, this.mirror.getId(OC.host(CC))), this.restoreHandlers.push({
                doc: cC,
                handler: Yz({
                  mirror: this.mirror,
                  stylesheetManager: this.bypassOptions.stylesheetManager
                }, CC)
              })
            }), 0)
          }
          observeAttachShadow(CC) {
            kz((() => {
              const FC = CC.contentWindow,
                zC = CC.contentDocument;
              FC && zC && this.patchAttachShadow(FC.Element, zC)
            }))
          }
          patchAttachShadow(CC, FC) {
            const zC = this;
            this.restoreHandlers.push({
              doc: FC,
              handler: RC(CC.prototype, "attachShadow", (function(CC) {
                return function(IC) {
                  const wC = CC.call(this, IC),
                    cC = OC.shadowRoot(this);
                  return cC && bz(this) && zC.addShadowRoot(cC, FC), wC
                }
              }))
            })
          }
          reset() {
            this.restoreHandlers.forEach((CC => {
              let {
                handler: FC
              } = CC;
              try {
                FC()
              } catch (FC) {}
            })), this.restoreHandlers = [], this.shadowDoms = new WeakSet
          }
          resetForDoc(CC) {
            const FC = [];
            for (const zC of this.restoreHandlers)
              if (zC.doc === CC) try {
                zC.handler()
              } catch (CC) {} else FC.push(zC);
            this.restoreHandlers = FC
          }
        },
        wI = "skip-frame";

      function cI(CC) {
        if ("object" != typeof CC || null === CC) return !1;
        const {
          x: FC,
          y: zC,
          width: IC,
          height: wC
        } = CC;
        return Number.isFinite(FC) && Number.isFinite(zC) && Number.isFinite(IC) && Number.isFinite(wC) && IC >= 0 && wC >= 0
      }
      for (var gI = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", yI = "undefined" == typeof Uint8Array ? [] : new Uint8Array(256), kI = 0; 64 > kI; kI++) yI[gI.charCodeAt(kI)] = kI;
      var GI = function(CC) {
          var FC, zC = new Uint8Array(CC),
            IC = zC.length,
            wC = "";
          for (FC = 0; IC > FC; FC += 3) wC += gI[zC[FC] >> 2], wC += gI[(3 & zC[FC]) << 4 | zC[FC + 1] >> 4], wC += gI[(15 & zC[FC + 1]) << 2 | zC[FC + 2] >> 6], wC += gI[63 & zC[FC + 2]];
          return IC % 3 == 2 ? wC = wC.substring(0, wC.length - 1) + "=" : IC % 3 == 1 && (wC = wC.substring(0, wC.length - 2) + "=="), wC
        },
        vI = !1,
        pI = new Map,
        nI = (CC, FC, zC) => {
          if (!CC || !iI(CC, FC) && "object" != typeof CC) return;
          const IC = function(CC, FC) {
            let zC = pI.get(CC);
            return zC || (zC = new Map, pI.set(CC, zC)), zC.has(FC) || zC.set(FC, []), zC.get(FC)
          }(zC, CC.constructor.name);
          let wC = IC.indexOf(CC);
          return -1 === wC && (wC = IC.length, IC.push(CC)), wC
        };

      function MI(CC, FC, zC, IC) {
        if (CC instanceof Array) return CC.map((CC => MI(CC, FC, zC, IC)));
        if (null === CC) return CC;
        if (CC instanceof Float32Array || CC instanceof Float64Array || CC instanceof Int32Array || CC instanceof Uint32Array || CC instanceof Uint8Array || CC instanceof Uint16Array || CC instanceof Int16Array || CC instanceof Int8Array || CC instanceof Uint8ClampedArray) return {
          rr_type: CC.constructor.name,
          args: [Object.values(CC)]
        };
        if (CC instanceof ArrayBuffer) return {
          rr_type: CC.constructor.name,
          base64: GI(CC)
        };
        if (CC instanceof DataView) return {
          rr_type: CC.constructor.name,
          args: [MI(CC.buffer, FC, zC, IC), CC.byteOffset, CC.byteLength]
        };
        if (CC instanceof HTMLImageElement) {
          const FC = CC.constructor.name,
            {
              src: zC
            } = CC;
          return {
            rr_type: FC,
            src: zC
          }
        }
        if (CC instanceof HTMLCanvasElement) {
          const FC = "HTMLImageElement";
          let zC;
          try {
            zC = CC.toDataURL(IC.type, IC.quality)
          } catch (CC) {
            throw function(CC) {
              "SecurityError" === (null == CC ? void 0 : CC.name) ? vI || (vI = !0, console.warn("[replay] canvas capture: skipping a canvas draw because its pixels cannot be read. A cross-origin image or video drawn into it taints it.", CC)): console.warn("[replay] canvas capture: skipping a canvas draw because its pixels cannot be read.", CC)
            }(CC), CC
          }
          return {
            rr_type: FC,
            src: zC
          }
        }
        return CC instanceof ImageData ? {
          rr_type: CC.constructor.name,
          args: [MI(CC.data, FC, zC, IC), CC.width, CC.height]
        } : iI(CC, FC) || "object" == typeof CC ? {
          rr_type: CC.constructor.name,
          index: nI(CC, FC, zC)
        } : CC
      }
      var NI = (CC, FC, zC, IC) => CC.map((CC => MI(CC, FC, zC, IC))),
        iI = (CC, FC) => {
          const zC = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject", "WebGLVertexArrayObjectOES"].filter((CC => "function" == typeof FC[CC]));
          return Boolean(zC.find((zC => CC instanceof FC[zC])))
        },
        tI = ["webgl", "webgl2"];

      function JI(CC) {
        return "nodeType" in CC
      }

      function fI(CC, FC, zC, wC) {
        const cC = [];
        try {
          if (wC) {
            const wC = function(CC, FC, zC) {
              const wC = CC.GPUCanvasContext;
              if ((null == wC ? void 0 : wC.prototype) && "function" == typeof wC.prototype.configure) return RC(wC.prototype, "configure", (function(wC) {
                return function(cC) {
                  const gC = function(CC) {
                    const {
                      canvas: FC
                    } = CC;
                    return FC && "object" == typeof FC ? FC : null
                  }(this);
                  if (!gC || JI(gC) && Uz(gC, FC, zC, !0)) return wC.call(this, cC);
                  JI(gC) && !("__context" in gC) && (gC.__context = "webgpu");
                  const yC = function(CC) {
                    const FC = CC.GPUTextureUsage;
                    return FC ? FC.COPY_SRC | FC.RENDER_ATTACHMENT : null
                  }(CC);
                  return wC.call(this, null !== yC && cC ? IC(IC({}, cC), {}, {
                    usage: "number" == typeof cC.usage ? cC.usage | yC : yC
                  }) : cC)
                }
              }))
            }(CC, FC, zC);
            wC && cC.push(wC)
          }
          const gC = RC(CC.HTMLCanvasElement.prototype, "getContext", (function(CC) {
            return function(IC) {
              const cC = function(CC) {
                return "experimental-webgl" === CC ? "webgl" : CC
              }(IC);
              for (var gC = arguments.length, yC = new Array(gC > 1 ? gC - 1 : 0), kC = 1; kC < gC; kC++) yC[kC - 1] = arguments[kC];
              if (!Uz(this, FC, zC, !0) && ("__context" in this || (this.__context = cC), wC && tI.includes(cC)))
                if (yC[0] && "object" == typeof yC[0]) {
                  const CC = yC[0];
                  CC.preserveDrawingBuffer || (CC.preserveDrawingBuffer = !0)
                } else yC.splice(0, 1, {
                  preserveDrawingBuffer: !0
                });
              return CC.apply(this, [IC, ...yC])
            }
          }));
          cC.push(gC)
        } catch (CC) {
          console.warn("failed to patch HTMLCanvasElement.prototype.getContext")
        }
        return () => {
          cC.forEach((CC => CC()))
        }
      }

      function UI(CC, FC, zC, IC, wC, cC, gC) {
        const yC = [],
          kC = Object.getOwnPropertyNames(CC);
        for (const GC of kC)
          if (!["isContextLost", "canvas", "drawingBufferWidth", "drawingBufferHeight"].includes(GC)) try {
            if ("function" != typeof CC[GC]) continue;
            const kC = RC(CC, GC, (function(CC) {
              return function() {
                for (var yC = arguments.length, kC = new Array(yC), vC = 0; vC < yC; vC++) kC[vC] = arguments[vC];
                const pC = CC.apply(this, kC);
                if (nI(pC, cC, this), this.canvas && "tagName" in this.canvas && !Uz(this.canvas, IC, wC, !0)) {
                  let IC;
                  try {
                    IC = NI(kC, cC, this, gC)
                  } catch (CC) {}
                  IC && zC(this.canvas, {
                    type: FC,
                    property: GC,
                    args: IC
                  })
                }
                return pC
              }
            }));
            yC.push(kC)
          } catch (cC) {
            const gC = Mz(CC, GC, {
              set(CC) {
                this.canvas && "tagName" in this.canvas && !Uz(this.canvas, IC, wC, !0) && zC(this.canvas, {
                  type: FC,
                  property: GC,
                  args: [CC],
                  setter: !0
                })
              }
            });
            yC.push(gC)
          }
        return yC
      }
      var SI = '(function() {\n\t//#region ../../../../../../setup-pnpm/node_modules/.bin/store/v11/links/@/base64-arraybuffer/1.0.2/f63fa6b5c318cf1c9f6bdd1d4292ad2f15f76f2ec78475025a2d44070e896fe9/node_modules/base64-arraybuffer/dist/base64-arraybuffer.es5.js\n\tvar chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";\n\tvar lookup = typeof Uint8Array === "undefined" ? [] : /* @__PURE__ */ new Uint8Array(256);\n\tfor (var i = 0; i < chars.length; i++) lookup[chars.charCodeAt(i)] = i;\n\tvar encode = function(arraybuffer) {\n\t\tvar bytes = new Uint8Array(arraybuffer), i, len = bytes.length, base64 = "";\n\t\tfor (i = 0; i < len; i += 3) {\n\t\t\tbase64 += chars[bytes[i] >> 2];\n\t\t\tbase64 += chars[(bytes[i] & 3) << 4 | bytes[i + 1] >> 4];\n\t\t\tbase64 += chars[(bytes[i + 1] & 15) << 2 | bytes[i + 2] >> 6];\n\t\t\tbase64 += chars[bytes[i + 2] & 63];\n\t\t}\n\t\tif (len % 3 === 2) base64 = base64.substring(0, base64.length - 1) + "=";\n\t\telse if (len % 3 === 1) base64 = base64.substring(0, base64.length - 2) + "==";\n\t\treturn base64;\n\t};\n\t//#endregion\n\t//#region ../rrweb/src/record/workers/image-bitmap-data-url-worker.ts\n\tconst lastFingerprintMap = /* @__PURE__ */ new Map();\n\tconst transparentFingerprintMap = /* @__PURE__ */ new Map();\n\tconst lastSentAtMap = /* @__PURE__ */ new Map();\n\tconst PROVIDER_KEYFRAME_INTERVAL_MS = 3e4;\n\tfunction hashPixels(data) {\n\t\tconst view = new Uint32Array(data.buffer, data.byteOffset, data.byteLength >>> 2);\n\t\tlet primaryHash = 2166136261;\n\t\tlet secondaryHash = 2654435769;\n\t\tfor (let i = 0; i < view.length; i++) {\n\t\t\tprimaryHash ^= view[i];\n\t\t\tprimaryHash = Math.imul(primaryHash, 16777619);\n\t\t\tsecondaryHash ^= view[i];\n\t\t\tsecondaryHash = Math.imul(secondaryHash, 2246822507);\n\t\t}\n\t\treturn `${(primaryHash >>> 0).toString(16)}:${(secondaryHash >>> 0).toString(16)}`;\n\t}\n\tfunction frameFingerprint(width, height, data) {\n\t\treturn `${width}x${height}:${hashPixels(data)}`;\n\t}\n\tfunction transparentFingerprint(width, height) {\n\t\tconst pixelCount = width * height;\n\t\tlet hash = transparentFingerprintMap.get(pixelCount);\n\t\tif (hash === void 0) {\n\t\t\thash = hashPixels(new Uint8ClampedArray(pixelCount * 4));\n\t\t\ttransparentFingerprintMap.set(pixelCount, hash);\n\t\t}\n\t\treturn `${width}x${height}:${hash}`;\n\t}\n\tconst worker = self;\n\tlet reusableCanvas = null;\n\tlet reusableCtx = null;\n\tworker.onmessage = async function(e) {\n\t\tif ("resetFrameDedup" in e.data) {\n\t\t\tlastFingerprintMap.clear();\n\t\t\treturn;\n\t\t}\n\t\tif ("OffscreenCanvas" in globalThis) {\n\t\t\tconst { id, bitmap, width, height, displayWidth, displayHeight, dataURLOptions, maskRegions } = e.data;\n\t\t\ttry {\n\t\t\t\tif (!reusableCanvas || reusableCanvas.width !== width || reusableCanvas.height !== height) {\n\t\t\t\t\treusableCanvas = new OffscreenCanvas(width, height);\n\t\t\t\t\treusableCtx = reusableCanvas.getContext("2d", { willReadFrequently: true });\n\t\t\t\t}\n\t\t\t\tconst ctx = reusableCtx;\n\t\t\t\tctx.clearRect(0, 0, width, height);\n\t\t\t\tctx.drawImage(bitmap, 0, 0);\n\t\t\t\tbitmap.close();\n\t\t\t\tif (maskRegions) {\n\t\t\t\t\tctx.fillStyle = "black";\n\t\t\t\t\tfor (const region of maskRegions) ctx.fillRect(region.x, region.y, region.width, region.height);\n\t\t\t\t}\n\t\t\t\tconst fingerprint = frameFingerprint(width, height, ctx.getImageData(0, 0, width, height).data);\n\t\t\t\tif (fingerprint === (lastFingerprintMap.get(id) ?? transparentFingerprint(width, height))) {\n\t\t\t\t\tconst lastSentAt = lastSentAtMap.get(id);\n\t\t\t\t\tif (!(maskRegions !== void 0 && lastSentAt !== void 0 && Date.now() - lastSentAt >= PROVIDER_KEYFRAME_INTERVAL_MS)) return worker.postMessage({ id });\n\t\t\t\t}\n\t\t\t\tconst blob = await reusableCanvas.convertToBlob(dataURLOptions);\n\t\t\t\tconst arrayBuffer = await blob.arrayBuffer();\n\t\t\t\tworker.postMessage({\n\t\t\t\t\tid,\n\t\t\t\t\ttype: blob.type,\n\t\t\t\t\tbase64: encode(arrayBuffer),\n\t\t\t\t\tdisplayWidth,\n\t\t\t\t\tdisplayHeight\n\t\t\t\t});\n\t\t\t\tlastFingerprintMap.set(id, fingerprint);\n\t\t\t\tlastSentAtMap.set(id, Date.now());\n\t\t\t} catch {\n\t\t\t\tworker.postMessage({ id });\n\t\t\t}\n\t\t} else {\n\t\t\te.data.bitmap.close();\n\t\t\treturn worker.postMessage({ id: e.data.id });\n\t\t}\n\t};\n\t//#endregion\n})();\n',
        PI = "undefined" != typeof self && self.Blob && new Blob(["(self.URL || self.webkitURL).revokeObjectURL(self.location.href);", SI], {
          type: "text/javascript;charset=utf-8"
        });

      function WI(CC) {
        let FC;
        try {
          if (FC = PI && (self.URL || self.webkitURL).createObjectURL(PI), !FC) throw "";
          const zC = new Worker(FC, {
            name: null == CC ? void 0 : CC.name
          });
          return zC.addEventListener("error", (() => {
            (self.URL || self.webkitURL).revokeObjectURL(FC)
          })), zC
        } catch (FC) {
          return new Worker("data:text/javascript;charset=utf-8," + encodeURIComponent(SI), {
            name: null == CC ? void 0 : CC.name
          })
        }
      }
      var VI = "A page CSP that omits blob: from worker-src or script-src blocks it";

      function aI(CC) {
        for (var FC = arguments.length, zC = new Array(FC > 1 ? FC - 1 : 0), IC = 1; IC < FC; IC++) zC[IC - 1] = arguments[IC];
        console.warn(`[replay] canvas capture: ${CC}`, ...zC)
      }
      var HI, RI, OI, bI = class {
          onFullSnapshot() {
            var CC;
            null === (CC = this.resetFrameDedup) || void 0 === CC || CC.call(this)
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
          constructor(CC) {
            wF(this, "pendingCanvasMutations", new Map), wF(this, "rafStamps", {
              latestId: 0,
              invokeId: null
            }), wF(this, "mirror", void 0), wF(this, "mutationCb", void 0), wF(this, "resetObservers", void 0), wF(this, "frozen", !1), wF(this, "locked", !1), wF(this, "rafIdTimestamp", null), wF(this, "rafIdFlush", null), wF(this, "refCount", 0), wF(this, "torndown", !1), wF(this, "resetFrameDedup", null), wF(this, "processMutation", ((CC, FC) => {
              (this.rafStamps.invokeId && this.rafStamps.latestId !== this.rafStamps.invokeId || !this.rafStamps.invokeId) && (this.rafStamps.invokeId = this.rafStamps.latestId), this.pendingCanvasMutations.has(CC) || this.pendingCanvasMutations.set(CC, []), this.pendingCanvasMutations.get(CC).push(FC)
            }));
            const {
              sampling: FC = "all",
              win: zC,
              blockClass: IC,
              blockSelector: wC,
              recordCanvas: cC,
              dataURLOptions: gC,
              resolutionScale: yC,
              canvasMasking: kC
            } = CC;
            this.mutationCb = CC.mutationCb, this.mirror = CC.mirror, cC && "all" === FC && this.initCanvasMutationObserver(zC, IC, wC, gC), cC && "number" == typeof FC && this.initCanvasFPSObserver(FC, zC, IC, wC, {
              dataURLOptions: gC,
              resolutionScale: yC,
              canvasMasking: kC
            })
          }
          initCanvasFPSObserver(CC, FC, zC, IC, wC) {
            var gC = this;
            if (!("OffscreenCanvas" in FC)) return void aI("disabled because this browser does not support OffscreenCanvas");
            const yC = "number" == typeof wC.resolutionScale && Number.isFinite(wC.resolutionScale) ? Math.min(1, Math.max(.1, wC.resolutionScale)) : 1,
              kC = fI(FC, zC, IC, !0),
              GC = new Map;
            let vC;
            try {
              vC = new WI
            } catch (CC) {
              return aI(`disabled because the encode worker did not start. ${VI}`, CC), void kC()
            }
            let nC = !1;
            vC.onerror = CC => {
              var FC;
              nC = !0, aI(`stopped because the encode worker failed. ${VI}`, CC), cancelAnimationFrame(tC), null === (FC = vC.terminate) || void 0 === FC || FC.call(vC), this.resetFrameDedup = null
            }, this.resetFrameDedup = () => {
              vC.postMessage({
                resetFrameDedup: !0
              })
            }, vC.onmessage = CC => {
              const {
                id: FC
              } = CC.data;
              if (GC.set(FC, !1), !("base64" in CC.data)) return;
              const {
                base64: zC,
                type: IC,
                displayWidth: wC,
                displayHeight: cC
              } = CC.data;
              this.mutationCb({
                id: FC,
                type: pC["2D"],
                commands: [{
                  property: "clearRect",
                  args: [0, 0, wC, cC]
                }, {
                  property: "drawImage",
                  args: [{
                    rr_type: "ImageBitmap",
                    args: [{
                      rr_type: "Blob",
                      data: [{
                        rr_type: "ArrayBuffer",
                        base64: zC
                      }],
                      type: IC
                    }]
                  }, 0, 0, wC, cC]
                }],
                displayWidth: wC,
                displayHeight: cC
              })
            };
            let MC = !1,
              NC = !1;
            const iC = 1e3 / CC;
            let tC, JC = 0;
            const fC = CC => {
              var kC;
              nC || (JC && iC > CC - JC || (JC = CC, (() => {
                const CC = [],
                  wC = FC => {
                    try {
                      FC.querySelectorAll("canvas").forEach((FC => {
                        Uz(FC, zC, IC, !0) || CC.push(FC)
                      })), FC.querySelectorAll("*").forEach((CC => {
                        CC.shadowRoot && wC(CC.shadowRoot)
                      }))
                    } catch (CC) {}
                  };
                return wC(FC.document), CC
              })().forEach((kC = cC((function*(CC) {
                const FC = gC.mirror.getId(CC);
                if (-1 !== FC && !GC.get(FC) && 0 !== CC.width && 0 !== CC.height) {
                  GC.set(FC, !0);
                  try {
                    if (["webgl", "webgl2"].includes(CC.__context)) {
                      var zC, IC;
                      const wC = CC.getContext(CC.__context);
                      if (null == wC || null === (zC = wC.isContextLost) || void 0 === zC ? void 0 : zC.call(wC)) return void GC.set(FC, !1);
                      !1 === (null == wC || null === (IC = wC.getContextAttributes()) || void 0 === IC ? void 0 : IC.preserveDrawingBuffer) && wC.clear(wC.COLOR_BUFFER_BIT)
                    }
                    const cC = CC.clientWidth || CC.width,
                      gC = CC.clientHeight || CC.height,
                      kC = Math.max(1, Math.round(cC * yC)),
                      pC = Math.max(1, Math.round(gC * yC)),
                      nC = function(CC, FC, zC, IC, wC, cC) {
                        if (!CC || "function" != typeof CC.regionsFn) return;
                        let gC;
                        try {
                          gC = CC.regionsFn(FC)
                        } catch (CC) {
                          return wI
                        }
                        if (void 0 === gC) return;
                        if (!Array.isArray(gC) || !gC.every(cI)) return wI;
                        const yC = zC / wC,
                          kC = IC / cC;
                        return gC.filter((CC => CC.width > 0 && CC.height > 0)).map((CC => {
                          const FC = Math.floor(CC.x * yC),
                            zC = Math.floor(CC.y * kC);
                          return {
                            x: FC,
                            y: zC,
                            width: Math.ceil((CC.x + CC.width) * yC) - FC,
                            height: Math.ceil((CC.y + CC.height) * kC) - zC
                          }
                        }))
                      }(wC.canvasMasking, CC, kC, pC, cC, gC);
                    if ("skip-frame" === nC) return MC || (MC = !0, aI("dropped a frame because the mask provider did not return valid regions. A provider that always fails records no canvas frames at all")), void GC.set(FC, !1);
                    const NC = yield createImageBitmap(CC, 1 > yC ? {
                      resizeWidth: kC,
                      resizeHeight: pC,
                      resizeQuality: "medium"
                    } : {
                      resizeWidth: kC,
                      resizeHeight: pC
                    });
                    vC.postMessage({
                      id: FC,
                      bitmap: NC,
                      width: kC,
                      height: pC,
                      displayWidth: cC,
                      displayHeight: gC,
                      dataURLOptions: wC.dataURLOptions,
                      maskRegions: nC
                    }, [NC])
                  } catch (CC) {
                    NC || (NC = !0, aI("dropped a frame because the snapshot failed. A canvas that fails every frame records no canvas frames at all", CC)), GC.set(FC, !1)
                  }
                }
              })), function(CC) {
                return kC.apply(this, arguments)
              }))), tC = requestAnimationFrame(fC))
            };
            tC = requestAnimationFrame(fC), this.resetObservers = () => {
              var CC;
              kC(), cancelAnimationFrame(tC), null === (CC = vC.terminate) || void 0 === CC || CC.call(vC), this.resetFrameDedup = null
            }
          }
          initCanvasMutationObserver(CC, FC, zC, IC) {
            this.startRAFTimestamping(), this.startPendingCanvasMutationFlusher();
            const wC = fI(CC, FC, zC, !1),
              cC = function(CC, FC, zC, IC, wC) {
                const cC = [],
                  gC = Object.getOwnPropertyNames(FC.CanvasRenderingContext2D.prototype);
                for (const yC of gC) try {
                  if ("function" != typeof FC.CanvasRenderingContext2D.prototype[yC]) continue;
                  const gC = RC(FC.CanvasRenderingContext2D.prototype, yC, (function(cC) {
                    return function() {
                      for (var gC = arguments.length, kC = new Array(gC), GC = 0; GC < gC; GC++) kC[GC] = arguments[GC];
                      return Uz(this.canvas, zC, IC, !0) || setTimeout((() => {
                        let zC;
                        try {
                          zC = NI(kC, FC, this, wC)
                        } catch (CC) {
                          return
                        }
                        CC(this.canvas, {
                          type: pC["2D"],
                          property: yC,
                          args: zC
                        })
                      }), 0), cC.apply(this, kC)
                    }
                  }));
                  cC.push(gC)
                } catch (wC) {
                  const gC = Mz(FC.CanvasRenderingContext2D.prototype, yC, {
                    set(FC) {
                      Uz(this.canvas, zC, IC, !0) || CC(this.canvas, {
                        type: pC["2D"],
                        property: yC,
                        args: [FC],
                        setter: !0
                      })
                    }
                  });
                  cC.push(gC)
                }
                return () => {
                  cC.forEach((CC => CC()))
                }
              }(this.processMutation.bind(this), CC, FC, zC, IC),
              gC = function(CC, FC, zC, IC, wC) {
                const cC = [];
                return void 0 !== FC.WebGLRenderingContext && cC.push(...UI(FC.WebGLRenderingContext.prototype, pC.WebGL, CC, zC, IC, FC, wC)), void 0 !== FC.WebGL2RenderingContext && cC.push(...UI(FC.WebGL2RenderingContext.prototype, pC.WebGL2, CC, zC, IC, FC, wC)), () => {
                  cC.forEach((CC => CC()))
                }
              }(this.processMutation.bind(this), CC, FC, zC, IC);
            this.resetObservers = () => {
              wC(), cC(), gC()
            }
          }
          startPendingCanvasMutationFlusher() {
            this.rafIdFlush = requestAnimationFrame((() => this.flushPendingCanvasMutations()))
          }
          startRAFTimestamping() {
            const CC = FC => {
              this.rafStamps.latestId = FC, this.rafIdTimestamp = requestAnimationFrame(CC)
            };
            this.rafIdTimestamp = requestAnimationFrame(CC)
          }
          flushPendingCanvasMutations() {
            this.pendingCanvasMutations.forEach(((CC, FC) => {
              const zC = this.mirror.getId(FC);
              this.flushPendingCanvasMutationFor(FC, zC)
            })), this.rafIdFlush = requestAnimationFrame((() => this.flushPendingCanvasMutations()))
          }
          flushPendingCanvasMutationFor(CC, FC) {
            if (this.frozen || this.locked) return;
            const zC = this.pendingCanvasMutations.get(CC);
            if (!zC || -1 === FC) return;
            const IC = zC.map((CC => function(CC, FC) {
                if (null == CC) return {};
                var zC, IC, wC = function(CC, FC) {
                  if (null == CC) return {};
                  var zC = {};
                  for (var IC in CC)
                    if ({}.hasOwnProperty.call(CC, IC)) {
                      if (FC.includes(IC)) continue;
                      zC[IC] = CC[IC]
                    } return zC
                }(CC, FC);
                if (Object.getOwnPropertySymbols) {
                  var cC = Object.getOwnPropertySymbols(CC);
                  for (IC = 0; cC.length > IC; IC++) FC.includes(zC = cC[IC]) || {}.propertyIsEnumerable.call(CC, zC) && (wC[zC] = CC[zC])
                }
                return wC
              }(CC, gC))),
              {
                type: wC
              } = zC[0];
            this.mutationCb({
              id: FC,
              type: wC,
              commands: IC
            }), this.pendingCanvasMutations.delete(CC)
          }
        },
        xI = class {
          constructor(CC) {
            var FC;
            wF(this, "trackedLinkElements", new WeakSet), wF(this, "pendingDeferredSheets", new Set), wF(this, "mutationCb", void 0), wF(this, "adoptedStyleSheetCb", void 0), wF(this, "maskAllElementAttributes", void 0), wF(this, "maskAttributeFn", void 0), wF(this, "styleMirror", new Rz), this.mutationCb = CC.mutationCb, this.adoptedStyleSheetCb = CC.adoptedStyleSheetCb, this.maskAllElementAttributes = null !== (FC = CC.maskAllElementAttributes) && void 0 !== FC && FC, this.maskAttributeFn = CC.maskAttributeFn
          }
          attachLinkElement(CC, FC) {
            "_cssText" in FC.attributes && this.mutationCb({
              adds: [],
              removes: [],
              texts: [],
              attributes: [{
                id: FC.id,
                attributes: FC.attributes
              }]
            }), this.trackLinkElement(CC)
          }
          beginDeferredLinkInlining(CC, FC) {
            if (-1 === FC || !CC.isConnected) return null;
            let zC = null,
              IC = null;
            try {
              IC = CC.sheet, IC && (zC = fF(IC))
            } catch (CC) {}
            if (!zC || !IC) return FF(), null;
            const wC = zC;
            let cC = !1;
            const gC = {
              sheet: IC,
              invalidate() {
                cC = !0
              }
            };
            this.pendingDeferredSheets.add(gC);
            let yC = !1;
            return {
              advance: zC => {
                if (yC) return !0;
                const kC = bC(),
                  GC = QC();
                let vC = !0;
                try {
                  if (cC) return yC = !0, FF(), !0;
                  if (!wC.advance(zC)) return vC = !1, !1;
                  yC = !0;
                  const gC = wC.text();
                  if (!CC.isConnected) return !0;
                  let kC = null;
                  try {
                    kC = CC.sheet
                  } catch (CC) {}
                  return kC !== IC ? (FF(), !0) : gC ? (this.emitCssTextMutation(CC, FC, gC), !0) : (FF(), !0)
                } finally {
                  vC && this.pendingDeferredSheets.delete(gC), DC(pC = bC() - kC, null != (nC = GC) ? nC : xC) || (eC.totalMs += pC, pC > eC.slowestSliceMs && (eC.slowestSliceMs = pC))
                }
                var pC, nC
              },
              remainingRules: () => wC.remainingRules(),
              discard: () => {
                this.pendingDeferredSheets.delete(gC)
              }
            }
          }
          onCssomSheetMutation(CC) {
            if (CC && 0 !== this.pendingDeferredSheets.size)
              for (const FC of this.pendingDeferredSheets) FC.sheet === CC && (this.pendingDeferredSheets.delete(FC), FC.invalidate())
          }
          inlineDeferredLinkElement(CC, FC) {
            var zC;
            null === (zC = this.beginDeferredLinkInlining(CC, FC)) || void 0 === zC || zC.advance(1 / 0)
          }
          emitCssTextMutation(CC, FC, zC) {
            this.mutationCb({
              adds: [],
              removes: [],
              texts: [],
              attributes: [{
                id: FC,
                attributes: {
                  _cssText: VF({
                    element: CC,
                    name: "_cssText",
                    value: zC,
                    maskAllElementAttributes: this.maskAllElementAttributes,
                    maskAttributeFn: this.maskAttributeFn
                  })
                }
              }]
            })
          }
          trackLinkElement(CC) {
            this.trackedLinkElements.has(CC) || (this.trackedLinkElements.add(CC), this.trackStylesheetInLinkElement(CC))
          }
          adoptStyleSheets(CC, FC) {
            if (0 === CC.length) return;
            const zC = {
                id: FC,
                styleIds: []
              },
              IC = [];
            for (const wC of CC) {
              let CC;
              if (this.styleMirror.has(wC)) CC = this.styleMirror.getId(wC);
              else {
                const FC = this.styleMirror.add(wC);
                CC = FC;
                const zC = bC();
                try {
                  rC((() => {
                    try {
                      const CC = wC.rules || wC.cssRules;
                      CC && YC(CC)
                    } catch (CC) {}
                    IC.push({
                      styleId: FC,
                      rules: Array.from(wC.rules || CSSRule, ((CC, FC) => ({
                        rule: nF(CC, wC.href),
                        index: FC
                      })))
                    })
                  }))
                } finally {
                  AC(bC() - zC)
                }
              }
              zC.styleIds.push(CC)
            }
            IC.length > 0 && (zC.styles = IC), this.adoptedStyleSheetCb(zC)
          }
          reset() {
            this.styleMirror.reset(), this.trackedLinkElements = new WeakSet, this.pendingDeferredSheets.clear(), AF.forEach((CC => CC.abort())), AF.clear()
          }
          trackStylesheetInLinkElement(CC) {}
        },
        ZI = class {
          constructor() {
            wF(this, "nodeMap", new WeakMap), wF(this, "active", !1)
          }
          inOtherBuffer(CC, FC) {
            const zC = this.nodeMap.get(CC);
            return zC && Array.from(zC).some((CC => CC !== FC))
          }
          add(CC, FC) {
            this.active || (this.active = !0, requestAnimationFrame((() => {
              this.nodeMap = new WeakMap, this.active = !1
            }))), this.nodeMap.set(CC, (this.nodeMap.get(CC) || new Set).add(FC))
          }
          destroy() {}
        },
        EI = !1;
      try {
        if (2 !== Array.from([1], (CC => 2 * CC))[0]) {
          var QI;
          const CC = document.createElement("iframe");
          document.body.appendChild(CC), Array.from = (null === (QI = CC.contentWindow) || void 0 === QI ? void 0 : QI.Array.from) || Array.from, document.body.removeChild(CC)
        }
      } catch (CC) {
        console.debug("Unable to override Array.from", CC)
      }
      var DI = new UF,
        uI = new Set([kC.Mutation, kC.MediaInteraction, kC.StyleSheetRule, kC.CanvasMutation, kC.Font, kC.Log, kC.StyleDeclaration, kC.AdoptedStyleSheet]);

      function qI(CC) {
        const FC = window;
        if ("function" == typeof FC.requestIdleCallback) {
          const zC = FC.requestIdleCallback(CC, {
            timeout: 2e3
          });
          return {
            cancel() {
              var CC;
              return null === (CC = FC.cancelIdleCallback) || void 0 === CC ? void 0 : CC.call(FC, zC)
            }
          }
        }
        const zC = setTimeout(CC, 250);
        return {
          cancel: () => clearTimeout(zC)
        }
      }

      function dI() {
        let CC, FC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          zC = !1,
          wC = !1;
        const {
          emit: cC,
          checkoutEveryNms: gC,
          checkoutEveryNth: GC,
          blockClass: vC = "rr-block",
          blockSelector: pC = null,
          ignoreClass: nC = "rr-ignore",
          ignoreSelector: MC = null,
          maskTextClass: NC = "rr-mask",
          maskTextSelector: iC = null,
          inlineStylesheet: tC = !0,
          inlineStylesheetBudgetRules: JC,
          maskAllInputs: fC,
          maskInputOptions: UC,
          slimDOMOptions: SC,
          maskInputFn: PC,
          maskTextFn: WC,
          maskAllElementAttributes: VC = !1,
          maskAttributeFn: aC,
          hooks: HC,
          packFn: RC,
          sampling: bC = {},
          dataURLOptions: xC = {},
          canvasResolutionScale: ZC,
          canvasMasking: QC,
          mousemoveWait: DC,
          recordDOM: uC = !0,
          recordCanvas: qC = !1,
          recordCrossOriginIframes: dC = !1,
          recordAfter: hC = ("DOMContentLoaded" === FC.recordAfter ? FC.recordAfter : "load"),
          userTriggeredOnInput: TC = !1,
          collectFonts: BC = !1,
          inlineImages: XC = !1,
          plugins: mC,
          keepIframeSrcFn: LC = () => !1,
          ignoreCSSAttributes: lC = new Set([]),
          attributeFilter: eC,
          errorHandler: KC
        } = FC;
        hz(KC);
        const YC = IC({
            type: "image/webp",
            quality: .4,
            maxBase64ImageLength: 1048576
          }, xC),
          rC = !dC || window.parent === window;
        let AC = !1;
        if (!rC) try {
          window.parent.document && (AC = !1)
        } catch (FC) {
          AC = !0
        }
        if (rC && !cC) throw new Error("emit function is required");
        if (!rC && !AC) return () => {};
        void 0 !== DC && void 0 === bC.mousemove && (bC.mousemove = DC), DI.reset();
        const oC = !0 === fC ? {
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
          } : void 0 !== UC ? UC : {
            password: !0
          },
          FF = wz(void 0 !== SC && SC);
        let IF;
        ! function() {
          let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
          "NodeList" in CC && !CC.NodeList.prototype.forEach && (CC.NodeList.prototype.forEach = [].forEach), "DOMTokenList" in CC && !CC.DOMTokenList.prototype.forEach && (CC.DOMTokenList.prototype.forEach = [].forEach)
        }();
        let wF = 0;
        const cF = new Map;
        let gF, yF;
        const kF = CC => {
          for (const FC of mC || []) FC.eventProcessor && (CC = FC.eventProcessor(CC));
          return RC && !AC && (CC = RC(CC)), CC
        };
        HI = (CC, FC) => {
          var zC;
          const IC = CC;
          if (IC.timestamp = Nz(), !(null === (zC = Bz[0]) || void 0 === zC ? void 0 : zC.isFrozen()) || IC.type === yC.FullSnapshot || IC.type === yC.IncrementalSnapshot && uI.has(IC.data.source) || Bz.forEach((CC => CC.unfreeze())), rC) null == cC || cC(kF(IC), FC);
          else if (AC) {
            const CC = {
              type: "rrweb",
              event: kF(IC),
              origin: window.location.origin,
              isCheckout: FC
            };
            window.parent.postMessage(CC, "*")
          }
          if (IC.type === yC.FullSnapshot) IF = IC, wF = 0;
          else if (IC.type === yC.IncrementalSnapshot) {
            if (IC.data.source === kC.Mutation && IC.data.isAttachIframe) return;
            wF++, (GC && wF >= GC || gC && IC.timestamp - IF.timestamp > gC) && RI(!0)
          }
        };
        const GF = CC => {
            if (CC.removes && CC.removes.length > 0) {
              const FC = CC.adds.length > 0 ? new Set(CC.adds.map((CC => CC.node.id))) : null,
                zC = new Set;
              if (CC.adds.length > 0)
                for (const IC of CC.adds) {
                  const CC = DI.getNode(IC.node.id);
                  CC && "IFRAME" === CC.nodeName && zC.add(CC)
                }
              CC.removes.forEach((CC => {
                let {
                  id: IC
                } = CC;
                if (FC && FC.has(IC)) return;
                const wC = MF.getIframeElementById(IC);
                wC && zC.has(wC) ? MF.forgetIframeId(IC) : (null == gF || gF(IC), MF.removeIframeById(IC))
              })), null == yF || yF(), MF.cleanupDetachedIframes()
            }
            HI({
              type: yC.IncrementalSnapshot,
              data: IC({
                source: kC.Mutation
              }, CC)
            })
          },
          vF = CC => HI({
            type: yC.IncrementalSnapshot,
            data: IC({
              source: kC.Scroll
            }, CC)
          }),
          pF = CC => HI({
            type: yC.IncrementalSnapshot,
            data: IC({
              source: kC.CanvasMutation
            }, CC)
          }),
          nF = new xI({
            mutationCb: GF,
            adoptedStyleSheetCb: CC => HI({
              type: yC.IncrementalSnapshot,
              data: IC({
                source: kC.AdoptedStyleSheet
              }, CC)
            }),
            maskAllElementAttributes: VC,
            maskAttributeFn: aC
          }),
          MF = new zI({
            mirror: DI,
            mutationCb: GF,
            stylesheetManager: nF,
            recordCrossOriginIframes: dC,
            wrappedEmit: HI
          });
        for (const IC of mC || []) IC.getMirror && IC.getMirror({
          nodeMirror: DI,
          crossOriginIframeMirror: MF.crossOriginIframeMirror,
          crossOriginIframeStyleMirror: MF.crossOriginIframeStyleMirror
        });
        const NF = new ZI,
          iF = null == QC ? void 0 : QC.configured;
        OI = new bI({
          recordCanvas: qC,
          mutationCb: pF,
          win: window,
          blockClass: vC,
          blockSelector: pC,
          mirror: DI,
          sampling: bC.canvas,
          dataURLOptions: YC,
          resolutionScale: ZC,
          canvasMasking: QC
        });
        const tF = new II({
          mutationCb: GF,
          scrollCb: vF,
          bypassOptions: {
            blockClass: vC,
            blockSelector: pC,
            maskTextClass: NC,
            maskTextSelector: iC,
            inlineStylesheet: tC,
            maskInputOptions: oC,
            dataURLOptions: YC,
            maskTextFn: WC,
            maskInputFn: PC,
            maskAllElementAttributes: VC,
            maskAttributeFn: aC,
            recordCanvas: qC,
            canvasMaskingConfigured: iF,
            inlineImages: XC,
            sampling: bC,
            slimDOMOptions: FF,
            iframeManager: MF,
            stylesheetManager: nF,
            canvasManager: OI,
            keepIframeSrcFn: LC,
            processedNodeManager: NF,
            attributeFilter: eC
          },
          mirror: DI
        });
        RI = function() {
          let FC = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          if (uC) {
            sC(JC);
            try {
              if (HI({
                  type: yC.Meta,
                  data: {
                    href: window.location.href,
                    width: Jz(),
                    height: tz()
                  }
                }, FC), zC) return;
              null == CC || CC.cancel(), CC = void 0, nF.reset(), tF.init(), Bz.forEach((CC => CC.lock()));
              let IC = null,
                wC = [];
              try {
                IC = function(CC, FC) {
                  const {
                    mirror: zC = new UF,
                    blockClass: IC = "rr-block",
                    blockSelector: wC = null,
                    maskTextClass: cC = "rr-mask",
                    maskTextSelector: gC = null,
                    inlineStylesheet: yC = !0,
                    inlineImages: kC = !1,
                    recordCanvas: GC = !1,
                    canvasMaskingConfigured: vC,
                    maskAllInputs: pC = !1,
                    maskTextFn: nC,
                    maskInputFn: MC,
                    maskAllElementAttributes: NC = !1,
                    maskAttributeFn: iC,
                    slimDOM: tC = !1,
                    dataURLOptions: JC,
                    preserveWhiteSpace: fC,
                    onSerialize: UC,
                    onIframeLoad: SC,
                    iframeLoadTimeout: PC,
                    onIframeListenerRegistered: WC,
                    onStylesheetLoad: VC,
                    stylesheetLoadTimeout: aC,
                    keepIframeSrcFn: HC = () => !1,
                    maxDepth: RC,
                    inlineStylesheetBudgetRules: OC
                  } = FC || {}, bC = !0 === pC ? {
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
                  } : !1 === pC ? {
                    password: !0
                  } : pC, xC = wz(tC);
                  sC(OC);
                  try {
                    return Iz(CC, {
                      doc: CC,
                      mirror: zC,
                      blockClass: IC,
                      blockSelector: wC,
                      maskTextClass: cC,
                      maskTextSelector: gC,
                      skipChild: !1,
                      inlineStylesheet: yC,
                      maskInputOptions: bC,
                      maskTextFn: nC,
                      maskInputFn: MC,
                      maskAllElementAttributes: NC,
                      maskAttributeFn: iC,
                      slimDOMOptions: xC,
                      dataURLOptions: JC,
                      inlineImages: kC,
                      recordCanvas: GC,
                      canvasMaskingConfigured: vC,
                      preserveWhiteSpace: fC,
                      onSerialize: UC,
                      onIframeLoad: SC,
                      iframeLoadTimeout: PC,
                      onIframeListenerRegistered: WC,
                      onStylesheetLoad: VC,
                      stylesheetLoadTimeout: aC,
                      keepIframeSrcFn: HC,
                      newlyAddedElement: !1,
                      maxDepth: RC
                    })
                  } finally {
                    jC()
                  }
                }(document, {
                  mirror: DI,
                  blockClass: vC,
                  blockSelector: pC,
                  maskTextClass: NC,
                  maskTextSelector: iC,
                  inlineStylesheet: tC,
                  maskAllInputs: oC,
                  inlineStylesheetBudgetRules: JC,
                  maskTextFn: WC,
                  maskInputFn: PC,
                  maskAllElementAttributes: VC,
                  maskAttributeFn: aC,
                  slimDOM: FF,
                  dataURLOptions: YC,
                  recordCanvas: qC,
                  canvasMaskingConfigured: iF,
                  inlineImages: XC,
                  onSerialize(CC) {
                    Vz(CC, DI) && MF.addIframe(CC), az(CC, DI) && nF.trackLinkElement(CC), Hz(CC) && tF.addShadowRoot(OC.shadowRoot(CC), document)
                  },
                  onIframeLoad(CC, FC) {
                    MF.attachIframe(CC, FC), tF.observeAttachShadow(CC)
                  },
                  onIframeListenerRegistered(CC, FC) {
                    MF.registerLoadListenerDisposer(CC, FC)
                  },
                  onStylesheetLoad(CC, FC) {
                    nF.attachLinkElement(CC, FC)
                  },
                  keepIframeSrcFn: LC
                })
              } finally {
                wC = CF()
              }
              if (zC) return;
              if (!IC) return console.warn("Failed to snapshot the document");
              if (HI({
                  type: yC.FullSnapshot,
                  data: {
                    node: IC,
                    initialOffset: iz(window)
                  }
                }, FC), zC) return;
              if (Bz.forEach((CC => CC.unlock())), OI.onFullSnapshot(), wC.length) {
                const FC = function(CC, FC, zC) {
                  let IC = !1,
                    wC = null,
                    cC = 0,
                    gC = null;
                  const yC = () => null !== gC || CC.length > cC,
                    kC = () => {
                      const zC = CC[cC];
                      CC[cC] = null, cC += 1, zC && kz((() => {
                        gC = FC.beginDeferredLinkInlining(zC, DI.getId(zC))
                      }))
                    },
                    GC = () => {
                      if (!gC) return;
                      const CC = gC;
                      let FC = !0;
                      kz((() => {
                        FC = CC.advance(200)
                      })), FC && (gC = null)
                    },
                    vC = CC => {
                      if (wC = null, IC) return;
                      let FC = 0;
                      do {
                        try {
                          gC || kC(), GC()
                        } catch (CC) {
                          null == gC || gC.discard(), gC = null, zF(1)
                        }
                        FC += 1
                      } while (!IC && yC() && (CC ? !CC.didTimeout && CC.timeRemaining() > 5 : 10 > FC));
                      IC || (yC() ? wC = qI(vC) : zC())
                    };
                  return wC = qI(vC), {
                    cancel() {
                      IC = !0, null == gC || gC.discard(), gC = null, null == wC || wC.cancel(), wC = null
                    },
                    flush() {
                      if (IC) return;
                      IC = !0, null == wC || wC.cancel(), wC = null;
                      let FC = 0,
                        vC = 0;
                      for (; yC() && 50 > FC;) {
                        gC || kC();
                        const zC = gC;
                        if (zC)
                          if (Math.floor(zC.remainingRules() / 200) + 1 > 50 - FC) zC.discard(), gC = null, vC += 1;
                          else {
                            try {
                              GC()
                            } catch (CC) {
                              null == gC || gC.discard(), gC = null, vC += 1
                            }
                            FC += 1
                          }
                      }
                      if (yC() || vC > 0) {
                        let FC = vC + (null !== gC ? 1 : 0);
                        for (let zC = cC; CC.length > zC; zC++) null !== CC[zC] && (FC += 1);
                        zF(FC), null == gC || gC.discard(), gC = null
                      }
                      zC()
                    }
                  }
                }(wC, nF, (() => {
                  CC === FC && (CC = void 0)
                }));
                CC = FC
              }
              dC && MF.reattachIframes(), document.adoptedStyleSheets && document.adoptedStyleSheets.length > 0 && nF.adoptStyleSheets(document.adoptedStyleSheets, DI.getId(document))
            } finally {
              jC()
            }
          }
        };
        try {
          const FC = [];
          FC.push(gz("pagehide", (() => {
            try {
              null == CC || CC.flush()
            } catch (FC) {}
            CC = void 0
          }), window));
          for (const CC of ["visibilitychange", "freeze", "resume"]) FC.push(gz(CC, EC, document));
          gF = CC => {
            const zC = cF.get(CC);
            zC && (zC.forEach((CC => {
              kz(CC);
              const zC = FC.indexOf(CC); - 1 !== zC && FC.splice(zC, 1)
            })), cF.delete(CC))
          }, yF = () => {
            for (const [FC] of cF) {
              const zC = DI.getNode(FC);
              if (zC) try {
                zC.contentDocument && zC.contentDocument.defaultView || null == gF || gF(FC)
              } catch (CC) {
                null == gF || gF(FC)
              } else null == gF || gF(FC)
            }
          };
          const cC = CC => {
            var FC;
            return Tz(Az)({
              mutationCb: GF,
              mousemoveCb: (CC, FC) => HI({
                type: yC.IncrementalSnapshot,
                data: {
                  source: FC,
                  positions: CC
                }
              }),
              mouseInteractionCb: CC => HI({
                type: yC.IncrementalSnapshot,
                data: IC({
                  source: kC.MouseInteraction
                }, CC)
              }),
              scrollCb: vF,
              viewportResizeCb: CC => HI({
                type: yC.IncrementalSnapshot,
                data: IC({
                  source: kC.ViewportResize
                }, CC)
              }),
              inputCb: CC => HI({
                type: yC.IncrementalSnapshot,
                data: IC({
                  source: kC.Input
                }, CC)
              }),
              mediaInteractionCb: CC => HI({
                type: yC.IncrementalSnapshot,
                data: IC({
                  source: kC.MediaInteraction
                }, CC)
              }),
              styleSheetRuleCb: CC => HI({
                type: yC.IncrementalSnapshot,
                data: IC({
                  source: kC.StyleSheetRule
                }, CC)
              }),
              styleDeclarationCb: CC => HI({
                type: yC.IncrementalSnapshot,
                data: IC({
                  source: kC.StyleDeclaration
                }, CC)
              }),
              canvasMutationCb: pF,
              fontCb: CC => HI({
                type: yC.IncrementalSnapshot,
                data: IC({
                  source: kC.Font
                }, CC)
              }),
              selectionCb(CC) {
                HI({
                  type: yC.IncrementalSnapshot,
                  data: IC({
                    source: kC.Selection
                  }, CC)
                })
              },
              customElementCb(CC) {
                HI({
                  type: yC.IncrementalSnapshot,
                  data: IC({
                    source: kC.CustomElement
                  }, CC)
                })
              },
              blockClass: vC,
              ignoreClass: nC,
              ignoreSelector: MC,
              maskTextClass: NC,
              maskTextSelector: iC,
              maskInputOptions: oC,
              inlineStylesheet: tC,
              sampling: bC,
              recordDOM: uC,
              recordCanvas: qC,
              canvasMaskingConfigured: iF,
              inlineImages: XC,
              userTriggeredOnInput: TC,
              collectFonts: BC,
              doc: CC,
              maskInputFn: PC,
              maskTextFn: WC,
              maskAllElementAttributes: VC,
              maskAttributeFn: aC,
              keepIframeSrcFn: LC,
              blockSelector: pC,
              slimDOMOptions: FF,
              dataURLOptions: YC,
              mirror: DI,
              iframeManager: MF,
              stylesheetManager: nF,
              shadowDomManager: tF,
              processedNodeManager: NF,
              canvasManager: OI,
              ignoreCSSAttributes: lC,
              attributeFilter: eC,
              plugins: (null == mC || null === (FC = mC.filter((CC => CC.observer))) || void 0 === FC ? void 0 : FC.map((CC => ({
                name: CC.name,
                observer: CC.observer,
                options: CC.options,
                callback: FC => HI({
                  type: yC.Plugin,
                  data: {
                    plugin: CC.name,
                    payload: FC
                  }
                })
              })))) || []
            }, HC)
          };
          MF.addLoadListener((CC => {
            try {
              const zC = DI.getId(CC),
                IC = cC(CC.contentDocument);
              if ("function" == typeof IC && (FC.push(IC), -1 !== zC)) {
                let CC = cF.get(zC);
                CC || (CC = new Set, cF.set(zC, CC)), CC.add(IC)
              }
            } catch (FC) {
              console.warn(FC)
            }
          })), MF.addPageHideListener((CC => {
            const FC = DI.getId(CC);
            null == gF || gF(FC), lz(CC)
          }));
          let gC = -1;
          const GC = CC => HI({
              type: yC.Custom,
              data: {
                tag: "rrweb/fullscreen",
                payload: CC
              }
            }),
            JC = () => {
              var CC, FC, zC, IC;
              const wC = document,
                cC = null !== (CC = null !== (FC = null !== (zC = null !== (IC = wC.fullscreenElement) && void 0 !== IC ? IC : wC.webkitFullscreenElement) && void 0 !== zC ? zC : wC.mozFullScreenElement) && void 0 !== FC ? FC : wC.msFullscreenElement) && void 0 !== CC ? CC : null,
                yC = cC ? DI.getId(cC) : -1;
              yC !== gC && (-1 !== gC && GC({
                id: gC,
                enter: !1
              }), gC = yC, -1 !== yC && GC({
                id: yC,
                enter: !0
              }))
            },
            fC = () => {
              if (zC || wC) return;
              if (wC = !0, RI(), zC) return;
              const CC = cC(document);
              zC ? "function" == typeof CC && Gz([CC]) : ("function" == typeof CC && FC.push(CC), FC.push(gz("fullscreenchange", JC)), FC.push(gz("webkitfullscreenchange", JC)), FC.push(gz("mozfullscreenchange", JC)), FC.push(gz("MSFullscreenChange", JC)), EI = !0)
            };
          return ["interactive", "complete"].includes(document.readyState) ? fC() : (FC.push(gz("DOMContentLoaded", (() => {
            HI({
              type: yC.DomContentLoaded,
              data: {}
            }), "DOMContentLoaded" === hC && setTimeout(fC, 0)
          }))), FC.push(gz("load", (() => {
            HI({
              type: yC.Load,
              data: {}
            }), "load" === hC && fC()
          }), window))), () => {
            zC = !0;
            try {
              null == CC || CC.flush()
            } catch (FC) {}
            CC = void 0, Gz(FC), NF.destroy(), MF.removeLoadListener(), MF.destroy(), cF.clear(), tF.reset(), DI.reset(), EI = !1, Zz = void 0
          }
        } catch (FC) {
          console.warn(FC)
        }
      }
      dI.addCustomEvent = (CC, FC) => {
        if (!EI) throw new Error("please add custom event after start recording");
        HI({
          type: yC.Custom,
          data: {
            tag: CC,
            payload: FC
          }
        })
      }, dI.freezePage = () => {
        Bz.forEach((CC => CC.freeze()))
      }, dI.takeFullSnapshot = CC => {
        if (!EI) throw new Error("please take full snapshot after start recording");
        RI(CC)
      }, dI.isRecording = () => EI, dI.mirror = DI, "Mobile".toLowerCase(), "Tablet".toLowerCase(), new RegExp("Xbox", "i"), new RegExp("Nintendo", "i"), new RegExp("PlayStation", "i"), new RegExp("Windows", "i"), Date, Date, new RegExp(/[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi.source, "i");
      var hI = /[a-z][a-z0-9+.-]{0,63}:\/\//i;
      new RegExp(`^${hI.source}`, "i"), new RegExp(hI.source, "gi"), "0".repeat(32), "0".repeat(16);
      var TI = Object.create(null);

      function BI(CC) {
        return BI = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(CC) {
          return typeof CC
        } : function(CC) {
          return CC && "function" == typeof Symbol && CC.constructor === Symbol && CC !== Symbol.prototype ? "symbol" : typeof CC
        }, BI(CC)
      }

      function XI(CC, FC, zC) {
        return (FC = function(CC) {
          var FC = function(CC) {
            if ("object" != BI(CC) || !CC) return CC;
            var FC = CC[Symbol.toPrimitive];
            if (void 0 !== FC) {
              var zC = FC.call(CC, "string");
              if ("object" != BI(zC)) return zC;
              throw new TypeError("@@toPrimitive must return a primitive value.")
            }
            return String(CC)
          }(CC);
          return "symbol" == BI(FC) ? FC : FC + ""
        }(FC)) in CC ? Object.defineProperty(CC, FC, {
          value: zC,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : CC[FC] = zC, CC
      }
      TI.Node = Object.create(null), TI.ShadowRoot = Object.create(null), TI.MutationObserver = Object.create(null), TI.Element = Object.create(null);
      var mI = class {
          constructor(CC) {
            XI(this, "fileName", void 0), XI(this, "functionName", void 0), XI(this, "lineNumber", void 0), XI(this, "columnNumber", void 0), this.fileName = CC.fileName || "", this.functionName = CC.functionName || "", this.lineNumber = CC.lineNumber, this.columnNumber = CC.columnNumber
          }
          toString() {
            const CC = this.lineNumber || "",
              FC = this.columnNumber || "";
            return this.functionName ? `${this.functionName} (${this.fileName}:${CC}:${FC})` : `${this.fileName}:${CC}:${FC}`
          }
        },
        LI = /(^|@)\S+:\d+/,
        lI = /^\s*at .*(\S+:\d+|\(native\))/m,
        eI = /^(eval@)?(\[native code])?$/,
        sI = {
          parse(CC) {
            return CC ? void 0 !== CC.stacktrace || void 0 !== CC["opera#sourceloc"] ? this.parseOpera(CC) : CC.stack && CC.stack.match(lI) ? this.parseV8OrIE(CC) : CC.stack ? this.parseFFOrSafari(CC) : [] : []
          },
          extractLocation(CC) {
            if (-1 === CC.indexOf(":")) return [CC];
            const FC = /(.+?)(?::(\d+))?(?::(\d+))?$/.exec(CC.replace(/[()]/g, ""));
            if (!FC) throw new Error(`Cannot parse given url: ${CC}`);
            return [FC[1], FC[2] || void 0, FC[3] || void 0]
          },
          parseV8OrIE(CC) {
            return CC.stack.split("\n").filter((function(CC) {
              return !!CC.match(lI)
            }), this).map((function(CC) {
              CC.indexOf("(eval ") > -1 && (CC = CC.replace(/eval code/g, "eval").replace(/(\(eval at [^()]*)|(\),.*$)/g, ""));
              let FC = CC.replace(/^\s+/, "").replace(/\(eval code/g, "(");
              const zC = FC.match(/ (\((.+):(\d+):(\d+)\)$)/);
              FC = zC ? FC.replace(zC[0], "") : FC;
              const IC = FC.split(/\s+/).slice(1),
                wC = this.extractLocation(zC ? zC[1] : IC.pop());
              return new mI({
                functionName: IC.join(" ") || void 0,
                fileName: ["eval", "<anonymous>"].indexOf(wC[0]) > -1 ? void 0 : wC[0],
                lineNumber: wC[1],
                columnNumber: wC[2]
              })
            }), this)
          },
          parseFFOrSafari(CC) {
            return CC.stack.split("\n").filter((function(CC) {
              return !CC.match(eI)
            }), this).map((function(CC) {
              if (CC.indexOf(" > eval") > -1 && (CC = CC.replace(/ line (\d+)(?: > eval line \d+)* > eval:\d+:\d+/g, ":$1")), -1 === CC.indexOf("@") && -1 === CC.indexOf(":")) return new mI({
                functionName: CC
              });
              {
                const FC = /((.*".+"[^@]*)?[^@]*)(?:@)/,
                  zC = CC.match(FC),
                  IC = zC && zC[1] ? zC[1] : void 0,
                  wC = this.extractLocation(CC.replace(FC, ""));
                return new mI({
                  functionName: IC,
                  fileName: wC[0],
                  lineNumber: wC[1],
                  columnNumber: wC[2]
                })
              }
            }), this)
          },
          parseOpera(CC) {
            return !CC.stacktrace || CC.message.indexOf("\n") > -1 && CC.message.split("\n").length > CC.stacktrace.split("\n").length ? this.parseOpera9(CC) : CC.stack ? this.parseOpera11(CC) : this.parseOpera10(CC)
          },
          parseOpera9(CC) {
            const FC = /Line (\d+).*script (?:in )?(\S+)/i,
              zC = CC.message.split("\n"),
              IC = [];
            for (let wC = 2, cC = zC.length; cC > wC; wC += 2) {
              const CC = FC.exec(zC[wC]);
              CC && IC.push(new mI({
                fileName: CC[2],
                lineNumber: parseFloat(CC[1])
              }))
            }
            return IC
          },
          parseOpera10(CC) {
            const FC = /Line (\d+).*script (?:in )?(\S+)(?:: In function (\S+))?$/i,
              zC = CC.stacktrace.split("\n"),
              IC = [];
            for (let wC = 0, cC = zC.length; cC > wC; wC += 2) {
              const CC = FC.exec(zC[wC]);
              CC && IC.push(new mI({
                functionName: CC[3] || void 0,
                fileName: CC[2],
                lineNumber: parseFloat(CC[1])
              }))
            }
            return IC
          },
          parseOpera11(CC) {
            return CC.stack.split("\n").filter((function(CC) {
              return !!CC.match(LI) && !CC.match(/^Error created at/)
            }), this).map((function(CC) {
              const FC = CC.split("@"),
                zC = this.extractLocation(FC.pop());
              return new mI({
                functionName: (FC.shift() || "").replace(/<anonymous function(: (\w+))?>/, "$2").replace(/\([^)]*\)/g, "") || void 0,
                fileName: zC[0],
                lineNumber: zC[1],
                columnNumber: zC[2]
              })
            }), this)
          }
        };

      function jI(CC) {
        if (!CC || !CC.outerHTML) return "";
        let FC = "";
        for (; CC.parentElement;) {
          let zC = CC.localName;
          if (!zC) break;
          zC = zC.toLowerCase();
          const IC = CC.parentElement,
            wC = [];
          if (IC.children && IC.children.length > 0)
            for (let CC = 0; IC.children.length > CC; CC++) {
              const FC = IC.children[CC];
              FC.localName && FC.localName.toLowerCase && FC.localName.toLowerCase() === zC && wC.push(FC)
            }
          wC.length > 1 && (zC += `:eq(${wC.indexOf(CC)})`), FC = zC + (FC ? ">" + FC : ""), CC = IC
        }
        return FC
      }

      function KI(CC) {
        return Array.isArray(CC)
      }

      function YI(CC) {
        return "object" == typeof CC && null !== CC && !KI(CC)
      }

      function rI(CC, FC) {
        if (0 === FC) return !0;
        const zC = Object.keys(CC);
        for (const IC of zC)
          if (YI(CC[IC]) && rI(CC[IC], FC - 1)) return !0;
        return !1
      }

      function AI(CC, FC) {
        const zC = {
          numOfKeysLimit: 50,
          depthOfLimit: 4
        };
        Object.assign(zC, FC);
        const IC = [],
          wC = [];
        return JSON.stringify(CC, (function(CC, FC) {
          if (IC.length > 0) {
            const zC = IC.indexOf(this);
            ~zC ? IC.splice(zC + 1) : IC.push(this), ~zC ? wC.splice(zC, 1 / 0, CC) : wC.push(CC), ~IC.indexOf(FC) && (FC = IC[0] === FC ? "[Circular ~]" : "[Circular ~." + wC.slice(0, IC.indexOf(FC)).join(".") + "]")
          } else IC.push(FC);
          if (null === FC) return FC;
          if (void 0 === FC) return "undefined";
          if (YI(cC = FC) && Object.keys(cC).length > zC.numOfKeysLimit || "function" == typeof cC || YI(cC) && rI(cC, zC.depthOfLimit)) return function(CC) {
            let FC = CC.toString();
            return zC.stringLengthLimit && FC.length > zC.stringLengthLimit && (FC = `${FC.slice(0,zC.stringLengthLimit)}...`), FC
          }(FC);
          var cC;
          if ("bigint" == typeof FC) return FC.toString() + "n";
          if (FC instanceof Event) {
            const CC = {};
            for (const zC in FC) {
              const IC = FC[zC];
              CC[zC] = KI(IC) ? jI(IC.length ? IC[0] : null) : IC
            }
            return CC
          }
          return FC instanceof Node ? FC instanceof HTMLElement ? FC ? FC.outerHTML : "" : FC.nodeName : FC instanceof Error ? FC.stack ? FC.stack + "\nEnd of stack for Error object" : FC.name + ": " + FC.message : FC
        }))
      }
      var oI = {
        level: ["assert", "clear", "count", "countReset", "debug", "dir", "dirxml", "error", "group", "groupCollapsed", "groupEnd", "info", "log", "table", "time", "timeEnd", "timeLog", "trace", "warn"],
        lengthThreshold: 1e3,
        logger: "console"
      };

      function Cw(CC, FC, zC) {
        const IC = zC ? Object.assign({}, oI, zC) : oI,
          wC = IC.logger;
        if (!wC) return () => {};
        let cC;
        cC = "string" == typeof wC ? FC[wC] : wC;
        let gC = 0,
          yC = !1,
          kC = !0;
        const GC = [];
        if (IC.level.includes("error")) {
          const zC = FC => {
            const zC = FC.message;
            CC({
              level: "error",
              trace: sI.parse(FC.error).map((CC => CC.toString())),
              payload: [AI(zC, IC.stringifyOptions)]
            })
          };
          FC.addEventListener("error", zC), GC.push((() => {
            FC.removeEventListener("error", zC)
          }));
          const wC = FC => {
            let zC, wC;
            FC.reason instanceof Error ? (zC = FC.reason, wC = [AI(`Uncaught (in promise) ${zC.name}: ${zC.message}`, IC.stringifyOptions)]) : (zC = new Error, wC = [AI("Uncaught (in promise)", IC.stringifyOptions), AI(FC.reason, IC.stringifyOptions)]), CC({
              level: "error",
              trace: sI.parse(zC).map((CC => CC.toString())),
              payload: wC
            })
          };
          FC.addEventListener("unhandledrejection", wC), GC.push((() => {
            FC.removeEventListener("unhandledrejection", wC)
          }))
        }
        for (const pC of IC.level) GC.push(vC(cC, pC));
        return () => {
          kC = !1, GC.forEach((CC => CC()))
        };

        function vC(FC, zC) {
          return FC[zC] ? function(wC, cC) {
            try {
              if (!(cC in wC)) return () => {};
              const GC = wC[cC],
                vC = {
                  next: GC
                },
                pC = (wC => function() {
                  for (var cC = arguments.length, GC = new Array(cC), vC = 0; vC < cC; vC++) GC[vC] = arguments[vC];
                  if (wC.apply(FC, GC), kC && !("assert" === zC && GC[0] || yC)) {
                    yC = !0;
                    try {
                      const FC = sI.parse(new Error).map((CC => CC.toString())).splice(1),
                        wC = ("assert" === zC ? GC.slice(1) : GC).map((CC => AI(CC, IC.stringifyOptions)));
                      gC++, IC.lengthThreshold > gC ? CC({
                        level: zC,
                        trace: FC,
                        payload: wC
                      }) : gC === IC.lengthThreshold && CC({
                        level: "warn",
                        trace: [],
                        payload: [AI("The number of log records reached the threshold.")]
                      })
                    } catch (CC) {
                      wC.apply(FC, ["rrweb logger error:", CC, ...GC])
                    } finally {
                      yC = !1
                    }
                  }
                })((function() {
                  for (var CC = arguments.length, FC = new Array(CC), zC = 0; zC < CC; zC++) FC[zC] = arguments[zC];
                  return vC.next.apply(this, FC)
                }));
              return "function" == typeof pC && (pC.prototype = pC.prototype || {}, Object.defineProperties(pC, {
                __rrweb_original__: {
                  enumerable: !1,
                  value: GC
                },
                __rrweb_layer__: {
                  enumerable: !1,
                  value: vC
                }
              })), wC[cC] = pC, () => {
                if (wC[cC] === pC) return void(wC[cC] = vC.next);
                const CC = CC => {
                  var FC;
                  return "function" == typeof CC ? null !== (FC = CC.__rrweb_layer__) && void 0 !== FC ? FC : CC.__posthog_layer__ : void 0
                };
                let FC = wC[cC],
                  zC = CC(FC);
                for (; zC;) {
                  if (zC.next === pC) return void(zC.next = vC.next);
                  FC = zC.next, zC = CC(FC)
                }
              }
            } catch (CC) {
              return () => {}
            }
          }(FC, zC) : () => {}
        }
      }
      const Fw = "u" > typeof window ? window : void 0,
        zw = "u" > typeof globalThis ? globalThis : Fw,
        Iw = null == zw ? void 0 : zw.document,
        ww = null == zw ? void 0 : zw.location;
      null != zw && zw.XMLHttpRequest && new zw.XMLHttpRequest;
      const gw = "undefined" != typeof globalThis ? globalThis : Fw;
      gw && "undefined" == typeof self && (gw.self = gw), gw && "undefined" == typeof File && (gw.File = function() {});
      const yw = null != Fw ? Fw : {},
        kw = Object.prototype,
        Gw = kw.hasOwnProperty,
        vw = kw.toString,
        pw = Array.isArray || function(CC) {
          return "[object Array]" === vw.call(CC)
        },
        nw = CC => "function" == typeof CC,
        Mw = CC => CC === Object(CC) && !pw(CC),
        Nw = CC => void 0 === CC,
        iw = CC => "[object String]" == vw.call(CC),
        tw = CC => null === CC,
        Jw = CC => Nw(CC) || tw(CC),
        fw = CC => "[object Number]" == vw.call(CC) && CC == CC,
        Uw = CC => "[object Boolean]" === vw.call(CC),
        Sw = CC => CC instanceof FormData;

      function Pw(CC, FC, zC, IC, wC) {
        return FC > zC && (IC.warn("min cannot be greater than max."), FC = zC), fw(CC) ? CC > zC ? (IC.warn(" cannot be  greater than max: " + zC + ". Using max value instead."), zC) : FC > CC ? (IC.warn(" cannot be less than min: " + FC + ". Using min value instead."), FC) : CC : (IC.warn(" must be a number. using max or fallback. max: " + zC + ", fallback: " + wC), Pw(null != wC ? wC : zC, FC, zC, IC))
      }
      var Ww = class {
        constructor(CC) {
          this.C = {}, this.I = CC.I, this.R = Pw(CC.bucketSize, 0, 100, CC.A), this.$ = Pw(CC.refillRate, 0, this.R, CC.A), this.O = Pw(CC.refillInterval, 0, 864e5, CC.A)
        }
        F(CC, FC) {
          const zC = Math.floor((FC - CC.lastAccess) / this.O);
          zC > 0 && (CC.tokens = Math.min(CC.tokens + zC * this.$, this.R), CC.lastAccess = CC.lastAccess + zC * this.O)
        }
        consumeRateLimit(CC) {
          var FC;
          const zC = Date.now(),
            IC = String(CC);
          let wC = this.C[IC];
          return wC ? this.F(wC, zC) : (wC = {
            tokens: this.R,
            lastAccess: zC
          }, this.C[IC] = wC), 0 === wC.tokens || (wC.tokens--, 0 === wC.tokens && (null === (FC = this.I) || void 0 === FC || FC.call(this, CC)), 0 === wC.tokens)
        }
        stop() {
          this.C = {}
        }
      };

      function Vw(CC) {
        return CC ? CC.split("#")[0] : CC
      }
      const aw = "NativeGzipValidationError";
      let Hw;
      const Rw = CC => {
          throw function(CC, FC) {
            const zC = new Error(FC);
            try {
              Object.defineProperty(zC, "name", {
                value: CC,
                writable: !0,
                enumerable: !0,
                configurable: !0
              })
            } catch (CC) {}
            return zC
          }(aw, `Native gzip produced invalid output: ${CC}`)
        },
        Ow = (bw = cC((function*(CC, FC) {
          18 > CC.size && Rw("too-short");
          const zC = new Uint8Array(yield CC.slice(0, 10).arrayBuffer());
          var IC;
          (2 > (IC = zC).length || 31 !== IC[0] || 139 !== IC[1] || 8 !== zC[2]) && Rw("invalid-header");
          const wC = new DataView(yield CC.slice(CC.size - 8).arrayBuffer());
          wC.getUint32(0, !0) !== (CC => {
            const FC = (() => {
              if (Hw) return Hw;
              Hw = [];
              for (let CC = 0; 256 > CC; CC++) {
                let FC = CC;
                for (let CC = 0; 8 > CC; CC++) FC = 1 & FC ? 3988292384 ^ FC >>> 1 : FC >>> 1;
                Hw[CC] = FC >>> 0
              }
              return Hw
            })();
            let zC = 4294967295;
            for (let IC = 0; CC.length > IC; IC++) zC = FC[255 & (zC ^ CC[IC])] ^ zC >>> 8;
            return (4294967295 ^ zC) >>> 0
          })(FC) && Rw("invalid-crc");
          const cC = FC.length >>> 0;
          wC.getUint32(4, !0) !== cC && Rw("invalid-size")
        })), function(CC, FC) {
          return bw.apply(this, arguments)
        });
      var bw;

      function xw() {
        return xw = cC((function*(CC) {
          let FC = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
            zC = arguments.length > 2 ? arguments[2] : void 0;
          try {
            const FC = (new TextEncoder).encode(CC),
              zC = new globalThis.CompressionStream("gzip"),
              wC = zC.writable.getWriter(),
              gC = wC.write(FC).then((() => wC.close())).catch((IC = cC((function*(CC) {
                try {
                  yield wC.abort(CC)
                } catch (CC) {}
                throw CC
              })), function(CC) {
                return IC.apply(this, arguments)
              })),
              yC = new Response(zC.readable).blob(),
              [kC] = yield Promise.all([yC, gC]);
            return yield Ow(kC, FC), kC
          } catch (CC) {
            if (null == zC ? void 0 : zC.rethrow) throw CC;
            return FC && console.error("Failed to gzip compress data", CC), null
          }
          var IC
        })), xw.apply(this, arguments)
      }
      const Zw = "0.9.4",
        Ew = {
          DEBUG: !1,
          LIB_VERSION: Zw,
          LIB_NAME: "browser-common",
          JS_SDK_VERSION: Zw
        },
        Qw = function(CC) {
          let {
            debugEnabled: FC
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          const zC = {
            N(zC) {
              let IC;
              try {
                IC = typeof window > "u" ? void 0 : window
              } catch (CC) {
                return
              }
              for (var wC = arguments.length, cC = new Array(wC > 1 ? wC - 1 : 0), gC = 1; gC < wC; gC++) cC[gC - 1] = arguments[gC];
              IC && (Ew.DEBUG || IC.POSTHOG_DEBUG || FC) && !Nw(IC.console) && IC.console && ("__rrweb_original__" in IC.console[zC] ? IC.console[zC].__rrweb_original__ : IC.console[zC])(CC, ...cC)
            },
            debug() {
              for (var CC = arguments.length, FC = new Array(CC), IC = 0; IC < CC; IC++) FC[IC] = arguments[IC];
              zC.N("debug", ...FC)
            },
            info() {
              for (var CC = arguments.length, FC = new Array(CC), IC = 0; IC < CC; IC++) FC[IC] = arguments[IC];
              zC.N("log", ...FC)
            },
            warn() {
              for (var CC = arguments.length, FC = new Array(CC), IC = 0; IC < CC; IC++) FC[IC] = arguments[IC];
              zC.N("warn", ...FC)
            },
            error() {
              for (var CC = arguments.length, FC = new Array(CC), IC = 0; IC < CC; IC++) FC[IC] = arguments[IC];
              zC.N("error", ...FC)
            },
            critical() {
              for (var FC = arguments.length, zC = new Array(FC), IC = 0; IC < FC; IC++) zC[IC] = arguments[IC];
              console.error(CC, ...zC)
            },
            uninitializedWarning(CC) {
              zC.error(`You must initialize PostHog before calling ${CC}`)
            },
            createLogger: (FC, zC) => Qw(`${CC} ${FC}`, zC)
          };
          return zC
        },
        Dw = Qw("[PostHog.js]"),
        uw = Dw.createLogger;

      function qw(CC, FC) {
        if (!Jw(CC))
          if (pw(CC)) CC.forEach(FC);
          else if (Sw(CC)) CC.forEach(((CC, zC) => FC(CC, zC)));
        else
          for (const zC in CC) Gw.call(CC, zC) && FC(CC[zC], zC)
      }

      function dw(CC, FC, zC, IC) {
        const {
          capture: wC = !1,
          passive: cC = !0
        } = null != IC ? IC : {};
        null == CC || CC.addEventListener(FC, zC, {
          capture: wC,
          passive: cC
        })
      }
      const hw = ["localhost", "127.0.0.1"],
        Tw = CC => {
          const FC = null == Iw ? void 0 : Iw.createElement("a");
          return Nw(FC) ? null : (FC.href = CC, FC)
        },
        Bw = () => {},
        Xw = CC => {
          var FC;
          if (nw(CC)) return null !== (FC = CC.__posthog_layer__) && void 0 !== FC ? FC : CC.__rrweb_layer__
        };

      function mw(CC, FC, zC) {
        try {
          if (!(FC in CC)) return Bw;
          const IC = {
              next: CC[FC]
            },
            wC = zC((function() {
              for (var CC = arguments.length, FC = new Array(CC), zC = 0; zC < CC; zC++) FC[zC] = arguments[zC];
              return IC.next.apply(this, FC)
            }));
          return nw(wC) && (wC.prototype = wC.prototype || {}, Object.defineProperties(wC, {
            __posthog_wrapped__: {
              enumerable: !1,
              value: !0
            },
            __posthog_layer__: {
              enumerable: !1,
              value: IC
            }
          })), CC[FC] = wC, () => {
            if (CC[FC] === wC) return void(CC[FC] = IC.next);
            let zC = CC[FC],
              cC = Xw(zC);
            for (; cC;) {
              if (cC.next === wC) return void(cC.next = IC.next);
              zC = cC.next, cC = Xw(zC)
            }
          }
        } catch (CC) {
          return Bw
        }
      }

      function Lw(CC, FC) {
        var zC;
        const IC = function(CC) {
            try {
              return "string" == typeof CC ? new URL(CC).hostname : "url" in CC ? new URL(CC.url).hostname : CC.hostname
            } catch (CC) {
              return null
            }
          }(CC),
          wC = {
            hostname: IC,
            isHostDenied: !1
          };
        if (!(null === (zC = FC.payloadHostDenyList) || void 0 === zC ? void 0 : zC.length) || !(null == IC ? void 0 : IC.trim().length)) return wC;
        for (const cC of FC.payloadHostDenyList)
          if (IC.endsWith(cC)) return {
            hostname: IC,
            isHostDenied: !0
          };
        return wC
      }

      function lw(CC) {
        var FC;
        const zC = null == Fw || null === (FC = Fw.location) || void 0 === FC ? void 0 : FC.href;
        return Nw(zC) ? void 0 : function(CC, FC) {
          var zC;
          const IC = null == CC || null === (zC = CC.config) || void 0 === zC ? void 0 : zC.get_current_url;
          if (!nw(IC)) return FC;
          try {
            const CC = IC(FC);
            return iw(CC) && CC ? CC : FC
          } catch (CC) {
            return Dw.error("Error in get_current_url, falling back to window.location.href", CC), FC
          }
        }(CC, zC)
      }
      const ew = "$stored_person_properties",
        sw = new RegExp("^(?:(4[0-9]{12}(?:[0-9]{3})?)|(5[1-5][0-9]{14})|(6(?:011|5[0-9]{2})[0-9]{12})|(3[47][0-9]{13})|(3(?:0[0-5]|[68][0-9])[0-9]{11})|((?:2131|1800|35[0-9]{3})[0-9]{11}))$"),
        jw = /(^|[^0-9A-Za-z_])([0-9][0-9 -]*[0-9])(?=$|[^0-9A-Za-z_])/g,
        Kw = [16, 15, 14, 13],
        Yw = new RegExp("^(\\d{3}-?\\d{2}-?\\d{4})$"),
        rw = new RegExp("(^|[^0-9])((?!000|666)[0-9]{3}-?(?!00)[0-9]{2}-?(?!0000)[0-9]{4})(?=$|([^0-9]))", "g"),
        Aw = /[0-9A-Za-z_]/;

      function ow(CC) {
        let FC = 0,
          zC = !1;
        for (let IC = CC.length - 1; IC >= 0; IC--) {
          let wC = CC.charCodeAt(IC) - 48;
          zC && (wC *= 2, wC > 9 && (wC -= 9)), FC += wC, zC = !zC
        }
        return FC % 10 == 0
      }
      const Cc = 1e6;

      function Fc(CC) {
        var FC;
        return Math.min(Cc, null !== (FC = CC.payloadSizeLimitBytes) && void 0 !== FC ? FC : Cc)
      }
      const zc = {
          initiatorTypes: ["audio", "beacon", "body", "css", "early-hint", "embed", "fetch", "frame", "iframe", "icon", "image", "img", "input", "link", "navigation", "object", "ping", "script", "track", "video", "xmlhttprequest"],
          maskRequestFn: CC => CC,
          recordHeaders: !1,
          recordBody: !1,
          recordInitialRequests: !1,
          recordPerformance: !1,
          performanceEntryTypeToObserve: ["first-input", "navigation", "paint", "resource"],
          payloadSizeLimitBytes: Cc,
          payloadHostDenyList: [".lr-ingest.io", ".ingest.sentry.io", ".clarity.ms", "google-analytics.com", "analytics.google.com", "nr-data.net", "datadoghq.com", "datadoghq.eu", "ddog-gov.com", "segment.io", "rudderstack.com", "amplitude.com", "mixpanel.com", "hotjar.com", "hotjar.io", "fullstory.com"],
          streamNetworkBody: !1
        },
        Ic = ["authorization", "x-forwarded-for", "authorization", "cookie", "set-cookie", "x-api-key", "x-real-ip", "remote-addr", "forwarded", "proxy-authorization", "x-csrf-token", "x-csrftoken", "x-xsrf-token"],
        wc = ["password", "secret", "passwd", "api_key", "apikey", "auth", "credentials", "mysql_pwd", "privatekey", "private_key", "token"],
        cc = ["auth", "token", "secret", "session", "api-key", "apikey", "api_key", "credential", "password", "passwd", "cookie", "csrf", "xsrf"],
        gc = CC => {
          Jw(CC) || qw(Object.keys(CC), (FC => {
            (CC => {
              const FC = CC.toLowerCase();
              return Ic.includes(FC) || cc.some((CC => FC.includes(CC)))
            })(FC) && (CC[FC] = "redacted")
          }))
        },
        yc = ["/s/", "/e/", "/i/"];

      function kc(CC, FC, zC, IC) {
        if (Jw(CC)) return CC;
        let wC = (null == FC ? void 0 : FC["content-length"]) || function(CC) {
          return new Blob([CC]).size
        }(CC);
        return iw(wC) && (wC = parseInt(wC)), wC > zC ? `[SessionRecording] ${IC} body too large to record (${wC} bytes)` : CC
      }

      function Gc(CC, FC) {
        if (Jw(CC)) return CC;
        let zC = CC;
        return function(CC) {
          let FC = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          if (Jw(CC)) return !1;
          if (iw(CC)) {
            if (CC = CC.trim(), FC ? sw.test((CC || "").replace(/[- ]/g, "")) : function(CC) {
                let FC;
                for (jw.lastIndex = 0; FC = jw.exec(CC);) {
                  const CC = FC[2];
                  if (!CC) continue;
                  const zC = CC.replace(/[- ]/g, "");
                  for (let FC = 0; zC.length > FC; FC++)
                    for (const CC of Kw) {
                      const IC = FC + CC;
                      if (zC.length >= IC) {
                        const CC = zC.slice(FC, IC);
                        if (sw.test(CC) && ow(CC)) return !0
                      }
                    }
                }
                return !1
              }(CC)) return !1;
            if (FC ? Yw.test(CC) : function(CC) {
                let FC;
                for (rw.lastIndex = 0; FC = rw.exec(CC);) {
                  const CC = FC[1],
                    zC = FC[3];
                  if (!(CC && zC && Aw.test(CC) && Aw.test(zC))) return !0
                }
                return !1
              }(CC)) return !1
          }
          return !0
        }(zC, !1) || (zC = "[SessionRecording] " + FC + " body redacted"), qw(wc, (CC => {
          (null == zC ? void 0 : zC.length) && -1 !== (null == zC ? void 0 : zC.indexOf(CC)) && (zC = "[SessionRecording] " + FC + " body redacted as might contain: " + CC)
        })), zC
      }
      const vc = new WeakSet,
        pc = uw("[Recorder]"),
        nc = CC => "navigation" === CC.entryType,
        Mc = CC => "resource" === CC.entryType,
        Nc = () => {};

      function ic(CC, FC) {
        var zC;
        return nc(FC) && "complete" === (null === (zC = CC.document) || void 0 === zC ? void 0 : zC.readyState) && FC.loadEventEnd > 0
      }

      function tc(CC, FC) {
        return FC.recordInitialRequests ? CC.performance.getEntries().filter((zC => ic(CC, zC) || Mc(zC) && FC.initiatorTypes.includes(zC.initiatorType))) : FC.performanceEntryTypeToObserve.includes("navigation") ? function(CC) {
          var FC;
          return "complete" !== (null === (FC = CC.document) || void 0 === FC ? void 0 : FC.readyState) ? [] : CC.performance.getEntriesByType("navigation").filter((FC => ic(CC, FC)))
        }(CC) : []
      }

      function Jc(CC, FC) {
        return !!FC && (Uw(FC) || FC[CC])
      }

      function fc(CC) {
        if ("undefined" == typeof Request) return !1;
        if (CC instanceof Request) return !0;
        try {
          return "[object Request]" === {}.toString.call(CC)
        } catch (CC) {
          return !1
        }
      }
      const Uc = ["image/", "video/", "audio/", "font/", "application/octet-stream", "application/pdf", "application/zip", "application/wasm"];

      function Sc(CC) {
        let {
          type: FC,
          recordBody: zC,
          headers: IC,
          url: wC
        } = CC;

        function cC(CC) {
          const FC = Object.keys(IC).find((CC => "content-type" === CC.toLowerCase())),
            zC = FC && IC[FC];
          return CC.some((CC => null == zC ? void 0 : zC.toLowerCase().includes(CC)))
        }
        if (!zC) return !1;
        if (function CC(FC) {
            try {
              return "string" == typeof FC ? FC.startsWith("blob:") : FC instanceof URL ? "blob:" === FC.protocol : !!fc(FC) && CC(FC.url)
            } catch (CC) {
              return !1
            }
          }(wC)) return !1;
        if (cC(Uc)) return !1;
        if (Uw(zC)) return !0;
        if (pw(zC)) return cC(zC);
        const gC = zC[FC];
        return Uw(gC) ? gC : cC(gC)
      }

      function Pc(CC, FC, zC, IC, wC) {
        return Wc.apply(this, arguments)
      }

      function Wc() {
        return Wc = cC((function*(CC, FC, zC, IC, wC) {
          let cC = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
          if (cC > 10) return pc.warn("Failed to get performance entry for request", {
            url: zC,
            initiatorType: FC
          }), null;
          const gC = function(CC, FC) {
            for (let zC = CC.length - 1; zC >= 0; zC -= 1)
              if (FC(CC[zC])) return CC[zC]
          }(CC.performance.getEntriesByName(zC), (CC => Mc(CC) && CC.initiatorType === FC && (Nw(IC) || CC.startTime >= IC) && (Nw(wC) || wC >= CC.startTime)));
          return gC || (yield new Promise((CC => setTimeout(CC, 50 * cC))), Pc(CC, FC, zC, IC, wC, cC + 1))
        })), Wc.apply(this, arguments)
      }

      function Vc(CC) {
        let {
          body: FC,
          options: zC,
          url: IC
        } = CC;
        if (Jw(FC)) return null;
        const {
          hostname: wC,
          isHostDenied: cC
        } = Lw(IC, zC);
        if (cC) return wC + " is in deny list";
        if (iw(FC)) return FC;
        if ((CC => "u" > typeof Document && CC instanceof Document)(FC)) return FC.textContent;
        if (Sw(FC)) return function(CC) {
          let FC, zC, IC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "&";
          const wC = [];
          return qw(CC, (function(CC, IC) {
            Nw(CC) || Nw(IC) || "undefined" === IC || (FC = encodeURIComponent((CC => CC instanceof File)(CC) ? CC.name : CC.toString()), zC = encodeURIComponent(IC), wC[wC.length] = zC + "=" + FC)
          })), wC.join(IC)
        }(FC);
        if (Mw(FC)) try {
          return JSON.stringify(FC)
        } catch (FC) {
          return "[SessionReplay] Failed to stringify response object"
        }
        return "[SessionReplay] Cannot read body of type " + toString.call(FC)
      }
      const ac = CC => !tw(CC) && ("navigation" === CC.entryType || "resource" === CC.entryType);

      function Hc(CC, FC) {
        let {
          entry: zC,
          method: wC,
          status: cC,
          networkRequest: gC,
          isInitial: yC,
          start: kC,
          end: GC,
          url: vC,
          initiatorType: pC
        } = FC;
        kC = zC ? zC.startTime : kC, GC = zC ? zC.responseEnd : GC;
        const nC = Math.floor(Date.now() - CC.performance.now()),
          MC = Math.floor(nC + (kC || 0)),
          NC = [IC(IC({}, zC ? JSON.parse(JSON.stringify(zC.toJSON())) : {
            name: vC
          }), {}, {
            startTime: Nw(kC) ? void 0 : Math.round(kC),
            endTime: Nw(GC) ? void 0 : Math.round(GC),
            timeOrigin: nC,
            timestamp: MC,
            method: wC,
            initiatorType: pC || (zC ? zC.initiatorType : void 0),
            status: cC,
            requestHeaders: gC.requestHeaders,
            requestBody: gC.requestBody,
            responseHeaders: gC.responseHeaders,
            responseBody: gC.responseBody,
            isInitial: yC
          })];
        if (ac(zC))
          for (const IC of zC.serverTiming || []) NC.push({
            timeOrigin: nC,
            timestamp: MC,
            startTime: Math.round(zC.startTime),
            name: IC.name,
            duration: IC.duration,
            entryType: "serverTiming"
          });
        return NC
      }
      const Rc = ["video/", "audio/"];

      function Oc(CC) {
        return Mw(CC) && nw(CC.getReader) && nw(CC.tee)
      }
      const bc = "[SessionReplay] Timeout while trying to read body",
        xc = "[SessionReplay] Failed to read body";

      function Zc(CC) {
        return `${xc}: ${CC}`
      }

      function Ec(CC) {
        return `[SessionReplay] Body too large to record (> ${CC} bytes)`
      }

      function Qc(CC, FC) {
        if (!FC.streamNetworkBody) return function(CC) {
          return new Promise((FC => {
            const zC = setTimeout((() => FC(bc)), 500);
            try {
              CC.clone().text().then((CC => FC(CC)), (CC => FC(Zc(CC)))).finally((() => clearTimeout(zC)))
            } catch (CC) {
              clearTimeout(zC), FC(xc)
            }
          }))
        }(CC);
        const zC = Fc(FC);
        return function(CC, FC) {
          try {
            var zC, IC;
            const wC = null === (zC = CC.headers) || void 0 === zC || null === (IC = zC.get) || void 0 === IC ? void 0 : IC.call(zC, "content-length");
            if (!wC) return !1;
            const cC = parseInt(wC, 10);
            return Number.isFinite(cC) && cC > FC
          } catch (CC) {
            return !1
          }
        }(CC, zC) ? Promise.resolve(Ec(zC)) : function(CC, FC) {
          return new Promise((zC => {
            let IC, wC = !1;

            function cC() {
              try {
                null == IC || IC.cancel().catch((() => {}))
              } catch (CC) {}
            }

            function gC(CC) {
              wC || (wC = !0, clearTimeout(yC), cC(), zC(CC))
            }
            const yC = setTimeout((() => gC(bc)), 500);
            let kC;
            try {
              kC = CC.clone()
            } catch (CC) {
              return void gC(xc)
            }
            const GC = kC.body;
            if (!Oc(GC) || "undefined" == typeof TextDecoder) {
              try {
                kC.text().then((CC => gC(CC)), (CC => gC(Zc(CC))))
              } catch (CC) {
                gC(xc)
              }
              return
            }
            try {
              IC = GC.getReader()
            } catch (CC) {
              return void gC(xc)
            }
            const vC = [];
            let pC = 0;
            ! function CC() {
              IC.read().then((zC => {
                let {
                  done: IC,
                  value: yC
                } = zC;
                if (wC) cC();
                else if (IC) gC((new TextDecoder).decode(function(CC, FC) {
                  const zC = new Uint8Array(FC);
                  let IC = 0;
                  for (const wC of CC) zC.set(wC, IC), IC += wC.byteLength;
                  return zC
                }(vC, pC)));
                else {
                  if (yC) {
                    if (pC + yC.byteLength > FC) return void gC(Ec(FC));
                    pC += yC.byteLength, vC.push(yC)
                  }
                  CC()
                }
              }), (CC => gC(Zc(CC))))
            }()
          }))
        }(CC, zC)
      }

      function Dc(CC) {
        return uc.apply(this, arguments)
      }

      function uc() {
        return (uc = cC((function*(CC) {
          let {
            r: FC,
            options: zC,
            url: IC
          } = CC;
          const {
            hostname: wC,
            isHostDenied: cC
          } = Lw(IC, zC);
          return cC ? Promise.resolve(wC + " is in deny list") : Qc(FC, zC)
        }))).apply(this, arguments)
      }

      function qc(CC) {
        return dc.apply(this, arguments)
      }

      function dc() {
        return (dc = cC((function*(CC) {
          let {
            r: FC,
            options: zC,
            url: IC
          } = CC;
          const wC = function(CC) {
            let {
              r: FC,
              options: zC,
              url: IC
            } = CC;
            var wC;
            if ("chunked" === FC.headers.get("Transfer-Encoding")) return "Chunked Transfer-Encoding is not supported";
            const cC = null === (wC = FC.headers.get("Content-Type")) || void 0 === wC ? void 0 : wC.toLowerCase(),
              gC = Rc.some((CC => null == cC ? void 0 : cC.startsWith(CC)));
            if (cC && gC) return `Content-Type ${cC} is not supported`;
            const {
              hostname: yC,
              isHostDenied: kC
            } = Lw(IC, zC);
            return kC ? yC + " is in deny list" : null
          }({
            r: FC,
            options: zC,
            url: IC
          });
          return tw(wC) ? Qc(FC, zC) : Promise.resolve(wC)
        }))).apply(this, arguments)
      }
      let hc = null;

      function Tc(CC, FC, zC) {
        if (!("performance" in FC)) return () => {};
        if (hc) return pc.warn("Network observer already initialised, doing nothing"), () => {};
        const wC = zC ? Object.assign({}, zc, zC) : zc;
        let gC = !0,
          yC = !1;
        const kC = FC => {
            if (!gC) return;
            const zC = [];
            let cC = !1;
            FC.requests.forEach((CC => {
              const FC = "serverTiming" === CC.entryType;
              if (FC && cC) return;
              let IC;
              try {
                IC = wC.maskRequestFn(CC)
              } catch (CC) {
                return yC || (yC = !0, pc.warn("Network capture masking callback failed; dropping the record. Further masking failures will not be logged for this observer.")), void(FC || (cC = !0))
              }
              FC || (cC = !IC || (CC => !!CC && vc.has(CC))(IC)), IC && zC.push(IC)
            })), zC.length > 0 && CC(IC(IC({}, FC), {}, {
              requests: zC
            }))
          },
          GC = function(CC, FC, zC) {
            try {
              CC({
                requests: tc(FC, zC).flatMap((CC => Hc(FC, {
                  entry: CC,
                  method: void 0,
                  status: void 0,
                  networkRequest: {},
                  isInitial: !0
                }))),
                isInitial: !0
              })
            } catch (CC) {
              pc.error("Failed to capture initial performance entries for network capture", CC)
            }
            const IC = FC.PerformanceObserver,
              wC = null == IC ? void 0 : IC.supportedEntryTypes;
            if (!IC || !pw(wC)) return;
            const cC = wC.filter((CC => zC.performanceEntryTypeToObserve.includes(CC)));
            if (!cC.length) return;
            const gC = new IC((IC => {
              CC({
                requests: IC.getEntries().filter((CC => nc(CC) || Mc(CC) && zC.initiatorTypes.includes(CC.initiatorType) && (CC => !zC.recordBody && !zC.recordHeaders || "xmlhttprequest" !== CC.initiatorType && "fetch" !== CC.initiatorType)(CC))).flatMap((CC => Hc(FC, {
                  entry: CC,
                  method: void 0,
                  status: void 0,
                  networkRequest: {}
                })))
              })
            }));
            return gC.observe({
              entryTypes: cC
            }), () => {
              gC.disconnect()
            }
          }(kC, FC, wC),
          vC = wC.recordHeaders || wC.recordBody;
        if (!GC && !vC) return gC = !1, Nc;
        let pC = () => {},
          nC = () => {};
        return vC && (pC = function(CC, FC, zC) {
          if (!zC.initiatorTypes.includes("xmlhttprequest")) return () => {};
          const IC = Jc("request", zC.recordHeaders),
            wC = Jc("response", zC.recordHeaders),
            cC = mw(FC.XMLHttpRequest.prototype, "open", (cC => function(gC, yC) {
              let kC = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
                GC = arguments.length > 3 ? arguments[3] : void 0,
                vC = arguments.length > 4 ? arguments[4] : void 0;
              const pC = this;
              try {
                const cC = new Request(yC),
                  kC = {};
                let GC, vC;
                const nC = {},
                  MC = pC.setRequestHeader.bind(pC);
                pC.setRequestHeader = (CC, FC) => (nC[CC] = FC, MC(CC, FC)), IC && (kC.requestHeaders = nC);
                const NC = pC.send.bind(pC);
                pC.send = CC => (Sc({
                  type: "request",
                  headers: nC,
                  url: yC,
                  recordBody: zC.recordBody
                }) && (kC.requestBody = Vc({
                  body: CC,
                  options: zC,
                  url: yC
                })), GC = FC.performance.now(), NC(CC));
                const iC = () => {
                    pC.removeEventListener("readystatechange", tC), pC.removeEventListener("error", iC), pC.removeEventListener("abort", iC), pC.removeEventListener("timeout", iC)
                  },
                  tC = () => {
                    if (pC.readyState !== pC.DONE) return;
                    iC(), vC = FC.performance.now();
                    const IC = {};
                    pC.getAllResponseHeaders().trim().split(/[\r\n]+/).forEach((CC => {
                      const FC = CC.split(": "),
                        zC = FC.shift(),
                        wC = FC.join(": ");
                      zC && (IC[zC] = wC)
                    })), wC && (kC.responseHeaders = IC), Sc({
                      type: "response",
                      headers: IC,
                      url: yC,
                      recordBody: zC.recordBody
                    }) && (kC.responseBody = Vc({
                      body: pC.response,
                      options: zC,
                      url: yC
                    })), Pc(FC, "xmlhttprequest", cC.url, GC, vC).then((zC => {
                      CC({
                        requests: Hc(FC, {
                          entry: zC,
                          method: gC,
                          status: null == pC ? void 0 : pC.status,
                          networkRequest: kC,
                          start: GC,
                          end: vC,
                          url: yC.toString(),
                          initiatorType: "xmlhttprequest"
                        })
                      })
                    })).catch((() => {}))
                  };
                pC.addEventListener("readystatechange", tC), pC.addEventListener("error", iC), pC.addEventListener("abort", iC), pC.addEventListener("timeout", iC)
              } catch (CC) {
                pc.error("Failed to instrument XHR for network capture", CC)
              }
              cC.call(pC, gC, yC.toString(), kC, GC, vC)
            }));
          return () => {
            cC()
          }
        }(kC, FC, wC), nC = !0 === wC.captureFetchSynchronously ? function(CC, FC, zC) {
          if (!zC.initiatorTypes.includes("fetch")) return () => {};
          const IC = Jc("request", zC.recordHeaders),
            wC = Jc("response", zC.recordHeaders),
            gC = mw(FC, "fetch", (gC => function(yC, kC) {
              let GC;
              try {
                GC = new Request(yC, kC)
              } catch (CC) {
                pc.error("Failed to instrument fetch for network capture", CC);
                try {
                  return Promise.resolve(gC(yC, kC))
                } catch (CC) {
                  return new Promise(((zC, IC) => IC(CC)))
                }
              }
              const vC = {};
              let pC, nC;
              const MC = cC((function*() {
                  try {
                    const CC = {};
                    GC.headers.forEach(((FC, zC) => {
                      CC[zC] = FC
                    })), IC && (vC.requestHeaders = CC), !Oc(null == kC ? void 0 : kC.body) && Sc({
                      type: "request",
                      headers: CC,
                      url: yC,
                      recordBody: zC.recordBody
                    }) && (vC.requestBody = yield Dc({
                      r: GC,
                      options: zC,
                      url: yC
                    }))
                  } catch (CC) {
                    pc.error("Failed to record fetch request for network capture", CC)
                  }
                }))(),
                NC = (iC = cC((function*(CC) {
                  try {
                    const FC = {};
                    CC.headers.forEach(((CC, zC) => {
                      FC[zC] = CC
                    })), wC && (vC.responseHeaders = FC), Sc({
                      type: "response",
                      headers: FC,
                      url: yC,
                      recordBody: zC.recordBody
                    }) && (vC.responseBody = yield qc({
                      r: CC,
                      options: zC,
                      url: yC
                    }))
                  } catch (CC) {
                    pc.error("Failed to record fetch response for network capture", CC)
                  }
                })), function(CC) {
                  return iC.apply(this, arguments)
                });
              var iC;
              try {
                pC = FC.performance.now()
              } catch (CC) {}
              let tC;
              try {
                tC = fc(yC) ? gC(GC) : gC(yC, kC)
              } catch (CC) {
                tC = new Promise(((zC, IC) => IC(CC)))
              }
              const JC = Promise.resolve(tC).then((CC => {
                try {
                  nC = FC.performance.now()
                } catch (CC) {}
                return {
                  status: "fulfilled",
                  response: CC
                }
              }), (CC => ({
                status: "rejected",
                error: CC
              })));
              return cC((function*() {
                let zC;
                try {
                  yield MC;
                  const CC = yield JC;
                  if ("rejected" === CC.status) throw CC.error;
                  return zC = CC.response, yield NC(zC), zC
                } finally {
                  (IC = zC, Pc(FC, "fetch", GC.url, pC, nC).then((zC => {
                    CC({
                      requests: Hc(FC, {
                        entry: zC,
                        method: GC.method,
                        status: null == IC ? void 0 : IC.status,
                        networkRequest: vC,
                        start: pC,
                        end: nC,
                        url: GC.url,
                        initiatorType: "fetch"
                      })
                    })
                  }))).catch((() => {}))
                }
                var IC
              }))()
            }));
          return () => {
            gC()
          }
        }(kC, FC, wC) : function(CC, FC, zC) {
          if (!zC.initiatorTypes.includes("fetch")) return () => {};
          const IC = Jc("request", zC.recordHeaders),
            wC = Jc("response", zC.recordHeaders),
            gC = mw(FC, "fetch", (gC => function() {
              var yC = cC((function*(cC, yC) {
                let kC, GC;
                try {
                  kC = new Request(cC, yC)
                } catch (CC) {
                  return pc.error("Failed to instrument fetch for network capture", CC), gC(cC, yC)
                }
                const vC = {};
                let pC, nC;
                try {
                  try {
                    const CC = {};
                    kC.headers.forEach(((FC, zC) => {
                      CC[zC] = FC
                    })), IC && (vC.requestHeaders = CC), !Oc(null == yC ? void 0 : yC.body) && Sc({
                      type: "request",
                      headers: CC,
                      url: cC,
                      recordBody: zC.recordBody
                    }) && (vC.requestBody = yield Dc({
                      r: kC,
                      options: zC,
                      url: cC
                    }))
                  } catch (CC) {
                    pc.error("Failed to record fetch request for network capture", CC)
                  }
                  pC = FC.performance.now(), GC = fc(cC) ? yield gC(kC): yield gC(cC, yC), nC = FC.performance.now();
                  try {
                    const CC = {};
                    GC.headers.forEach(((FC, zC) => {
                      CC[zC] = FC
                    })), wC && (vC.responseHeaders = CC), Sc({
                      type: "response",
                      headers: CC,
                      url: cC,
                      recordBody: zC.recordBody
                    }) && (vC.responseBody = yield qc({
                      r: GC,
                      options: zC,
                      url: cC
                    }))
                  } catch (CC) {
                    pc.error("Failed to record fetch response for network capture", CC)
                  }
                  return GC
                } finally {
                  Pc(FC, "fetch", kC.url, pC, nC).then((zC => {
                    CC({
                      requests: Hc(FC, {
                        entry: zC,
                        method: kC.method,
                        status: null == GC ? void 0 : GC.status,
                        networkRequest: vC,
                        start: pC,
                        end: nC,
                        url: kC.url,
                        initiatorType: "fetch"
                      })
                    })
                  })).catch((() => {}))
                }
              }));
              return function(CC, FC) {
                return yC.apply(this, arguments)
              }
            }()));
          return () => {
            gC()
          }
        }(kC, FC, wC)), hc = () => {
          gC = !1, null == GC || GC(), pC(), nC(), hc = null
        }, hc
      }
      const Bc = "$replay_override_sampling",
        Xc = "$replay_override_linked_flag",
        mc = "$replay_override_url_trigger",
        Lc = "$replay_override_event_trigger",
        lc = "$session_is_sampled",
        ec = "$session_recording_url_trigger_activated_session",
        sc = "$session_recording_event_trigger_activated_session",
        jc = "$posthog_sr_group_event_trigger_",
        Kc = "$posthog_sr_group_url_trigger_",
        Yc = "$sess_rec_flush_size",
        rc = "$sdk_debug_replay_event_trigger_status",
        Ac = "$sdk_debug_replay_linked_flag_trigger_status",
        oc = "$sdk_debug_replay_matched_recording_trigger_groups",
        Cg = "$sdk_debug_replay_pending_trigger_conditions",
        Fg = "$sdk_debug_replay_remote_trigger_matching_config",
        zg = "$sdk_debug_replay_trigger_groups_count",
        Ig = "$sdk_debug_replay_url_trigger_status",
        wg = "$sdk_debug_rrweb_attached",
        cg = "$sdk_debug_rrweb_start_attempted",
        gg = "$session_recording_start_reason",
        yg = "disabled",
        kg = "sampled",
        Gg = "active",
        vg = "buffering",
        pg = "paused",
        ng = "rrweb_error",
        Mg = "trigger_activated",
        Ng = "trigger_pending",
        ig = "trigger_disabled";

      function tg(CC, FC, zC, IC, wC, cC) {
        return 0 === FC ? ig : (null == CC ? void 0 : CC.get_property(zC ? IC + zC : wC)) === cC ? Mg : Ng
      }

      function Jg(CC, FC, zC) {
        return FC.some((FC => {
          var IC;
          return "regex" === FC.matching && (null !== (IC = null == zC ? void 0 : zC.get(FC.url)) && void 0 !== IC ? IC : new RegExp(FC.url)).test(CC)
        }))
      }

      function fg(CC) {
        return CC.includes("trigger_activated") ? Mg : CC.includes("trigger_pending") ? Ng : ig
      }

      function Ug(CC) {
        const FC = new Set(CC);
        switch (FC.delete(ig), FC.size) {
          case 0:
            return ig;
          case 1:
            return Array.from(FC)[0];
          default:
            return Ng
        }
      }
      var Sg = class {
          constructor(CC) {
            this.q = CC
          }
          triggerStatus(CC) {
            return fg(this.q.map((FC => FC.triggerStatus(CC))))
          }
          triggerStatusNoSideEffects(CC) {
            return fg(this.q.map((FC => FC.triggerStatusNoSideEffects(CC))))
          }
          stop() {
            this.q.forEach((CC => CC.stop()))
          }
        },
        Pg = class {
          constructor(CC) {
            this.q = CC
          }
          triggerStatus(CC) {
            return Ug(this.q.map((FC => FC.triggerStatus(CC))))
          }
          triggerStatusNoSideEffects(CC) {
            return Ug(this.q.map((FC => FC.triggerStatusNoSideEffects(CC))))
          }
          stop() {
            this.q.forEach((CC => CC.stop()))
          }
        },
        Wg = class {
          triggerStatus() {
            return this.triggerStatusNoSideEffects()
          }
          triggerStatusNoSideEffects() {
            return Mg
          }
          stop() {}
        };
      const Vg = CC => "sessionRecording" in CC;
      var ag = class {
          constructor(CC, FC) {
            this._instance = CC, this.j = [], this.B = [], this.H = new Map, this.U = new Map, this.W = "", this.urlBlocked = !1, this.V = FC
          }
          onConfig(CC) {
            var FC, zC;
            this.j = (Vg(CC) ? Mw(CC.sessionRecording) ? null === (FC = CC.sessionRecording) || void 0 === FC ? void 0 : FC.urlTriggers : [] : null == CC ? void 0 : CC.urlTriggers) || [], this.B = (Vg(CC) ? Mw(CC.sessionRecording) ? null === (zC = CC.sessionRecording) || void 0 === zC ? void 0 : zC.urlBlocklist : [] : null == CC ? void 0 : CC.urlBlocklist) || [], this.G()
          }
          G() {
            this.H.clear(), this.U.clear();
            for (const CC of this.j)
              if ("regex" === CC.matching && !this.H.has(CC.url)) try {
                this.H.set(CC.url, new RegExp(CC.url))
              } catch (FC) {
                Dw.error("Invalid URL trigger regex pattern:", CC.url, FC)
              }
            for (const CC of this.B)
              if ("regex" === CC.matching && !this.U.has(CC.url)) try {
                this.U.set(CC.url, new RegExp(CC.url))
              } catch (FC) {
                Dw.error("Invalid URL blocklist regex pattern:", CC.url, FC)
              }
          }
          onRemoteConfig(CC) {
            this.onConfig(CC)
          }
          Z(CC) {
            return tg(this._instance, this.j.length, this.V, Kc, ec, CC)
          }
          triggerStatus(CC) {
            const FC = this.triggerStatusNoSideEffects(CC);
            return this._instance.register_for_session({
              [Ig]: FC
            }), FC
          }
          triggerStatusNoSideEffects(CC) {
            return this.Z(CC)
          }
          isCurrentUrlBlocked() {
            const CC = lw(this._instance);
            if (!CC) return !1;
            try {
              return Jg(CC, this.B, this.U)
            } catch (CC) {
              return !0
            }
          }
          checkUrlBlocklist(CC, FC) {
            const zC = lw(this._instance);
            if (!zC) return;
            if (zC === this.W) return;
            this.W = zC;
            const IC = this.urlBlocked,
              wC = Jg(zC, this.B, this.U);
            IC && wC || (wC && !IC ? CC() : !wC && IC && FC())
          }
          checkUrlTriggerConditions(CC, FC, zC, IC) {
            const wC = lw(this._instance);
            if (!wC) return;
            if (wC === this.W) return;
            this.W = wC;
            const cC = this.urlBlocked,
              gC = Jg(wC, this.B, this.U);
            gC && !cC ? CC() : !gC && cC && FC();
            const yC = this.Z(IC) === Mg,
              kC = Jg(wC, this.j, this.H);
            !yC && kC && zC("url", wC)
          }
          stop() {
            this.W = ""
          }
        },
        Hg = class {
          constructor(CC) {
            this._instance = CC, this.linkedFlag = null, this.linkedFlagSeen = !1, this.J = () => {}
          }
          triggerStatus() {
            const CC = this.triggerStatusNoSideEffects();
            return this._instance.register_for_session({
              [Ac]: CC
            }), CC
          }
          triggerStatusNoSideEffects() {
            let CC = Ng;
            return Jw(this.linkedFlag) && (CC = ig), this.linkedFlagSeen && (CC = Mg), CC
          }
          onConfig(CC, FC) {
            var zC;
            if (this.linkedFlag = (Vg(CC) ? Mw(CC.sessionRecording) ? null === (zC = CC.sessionRecording) || void 0 === zC ? void 0 : zC.linkedFlag : null : null == CC ? void 0 : CC.linkedFlag) || null, !Jw(this.linkedFlag) && !this.linkedFlagSeen) {
              const CC = iw(this.linkedFlag) ? this.linkedFlag : this.linkedFlag.flag,
                zC = iw(this.linkedFlag) ? null : this.linkedFlag.variant;
              this.J = this._instance.onFeatureFlags(((IC, wC) => {
                let cC = !1;
                if (Mw(wC) && CC in wC) {
                  const FC = wC[CC];
                  cC = Uw(FC) ? !0 === FC : zC ? FC === zC : !!FC
                }
                const gC = cC && !this.linkedFlagSeen;
                this.linkedFlagSeen = cC, gC && FC(CC, zC)
              }))
            }
          }
          onRemoteConfig(CC, FC) {
            this.onConfig(CC, FC)
          }
          stop() {
            this.J()
          }
        },
        Rg = class {
          constructor(CC, FC) {
            this._instance = CC, this.K = [], this.V = FC
          }
          onConfig(CC) {
            var FC;
            this.K = (Vg(CC) ? Mw(CC.sessionRecording) ? null === (FC = CC.sessionRecording) || void 0 === FC ? void 0 : FC.eventTriggers : [] : null == CC ? void 0 : CC.eventTriggers) || []
          }
          onRemoteConfig(CC) {
            this.onConfig(CC)
          }
          X(CC) {
            return tg(this._instance, this.K.length, this.V, jc, sc, CC)
          }
          triggerStatus(CC) {
            const FC = this.triggerStatusNoSideEffects(CC);
            return this._instance.register_for_session({
              [rc]: FC
            }), FC
          }
          triggerStatusNoSideEffects(CC) {
            return this.X(CC)
          }
          checkEventTriggerConditions(CC, FC, zC) {
            if (0 === this.K.length) return;
            const IC = this.X(zC) === Mg,
              wC = this.K.includes(CC);
            !IC && wC && FC("event", CC)
          }
          stop() {}
        },
        Og = class {
          constructor(CC, FC, zC) {
            if (this._instance = CC, this.group = FC, this.Y = new ag(CC, FC.id), this.tt = new Rg(CC, FC.id), this.et = new Hg(CC), FC.conditions.events && FC.conditions.events.length > 0 || FC.conditions.urls && FC.conditions.urls.length > 0 || FC.conditions.flag) {
              const CC = (FC.conditions.events || []).map((CC => CC.name)),
                IC = {
                  urlTriggers: FC.conditions.urls || [],
                  eventTriggers: CC,
                  linkedFlag: FC.conditions.flag || null,
                  urlBlocklist: []
                };
              this.Y.onConfig(IC), this.tt.onConfig(IC), this.et.onConfig(IC, zC);
              const wC = [this.tt, this.Y, this.et];
              this.nt = "any" === FC.conditions.matchType ? new Sg(wC) : new Pg(wC)
            } else this.nt = new Wg
          }
          triggerStatus(CC) {
            return this.nt.triggerStatus(CC)
          }
          triggerStatusNoSideEffects(CC) {
            return this.nt.triggerStatusNoSideEffects(CC)
          }
          getPendingTriggerConditions(CC) {
            return "trigger_pending" !== this.triggerStatusNoSideEffects(CC) ? [] : [{
              label: "URL condition not matched",
              status: this.Y.triggerStatusNoSideEffects(CC)
            }, {
              label: "event condition not matched",
              status: this.tt.triggerStatusNoSideEffects(CC)
            }, {
              label: "linked flag condition not matched",
              status: this.et.triggerStatusNoSideEffects()
            }].filter((CC => {
              let {
                status: FC
              } = CC;
              return FC === Ng
            })).map((CC => {
              let {
                label: FC
              } = CC;
              return FC
            }))
          }
          checkEventTriggerConditions(CC, FC, zC) {
            this.tt.checkEventTriggerConditions(CC, FC, zC)
          }
          checkUrlTriggerConditions(CC, FC, zC, IC) {
            this.Y.checkUrlTriggerConditions(CC, FC, zC, IC)
          }
          activateTrigger(CC, FC) {
            var zC;
            const IC = "url" === CC ? Kc + this.group.id : jc + this.group.id;
            null === (zC = this._instance.persistence) || void 0 === zC || zC.register({
              [IC]: FC
            })
          }
          stop() {
            this.Y.stop(), this.tt.stop(), this.et.stop()
          }
        };

      function bg(CC) {
        if (CC.rrwebError) return ng;
        if (!CC.receivedFlags) return vg;
        if (!CC.isRecordingEnabled) return yg;
        if (CC.urlTriggerMatching.urlBlocked) return pg;
        const FC = !0 === CC.isSampled,
          zC = new Sg([CC.eventTriggerMatching, CC.urlTriggerMatching, CC.linkedFlagMatching]).triggerStatus(CC.sessionId);
        return FC ? kg : "trigger_activated" === zC ? Gg : "trigger_pending" === zC ? vg : !1 === CC.isSampled ? yg : Gg
      }

      function xg(CC) {
        if (CC.rrwebError) return ng;
        if (!CC.receivedFlags) return vg;
        if (!CC.isRecordingEnabled) return yg;
        if (CC.urlTriggerMatching.urlBlocked) return pg;
        const FC = new Pg([CC.eventTriggerMatching, CC.urlTriggerMatching, CC.linkedFlagMatching]).triggerStatus(CC.sessionId),
          zC = FC !== ig,
          IC = Uw(CC.isSampled);
        return zC && "trigger_pending" === FC ? vg : zC && "trigger_disabled" === FC || IC && !CC.isSampled ? yg : !0 === CC.isSampled ? kg : Gg
      }

      function Zg() {
        const CC = [];
        return function(FC, zC) {
          if (Mw(zC) || pw(zC)) {
            for (; CC.length > 0 && CC[CC.length - 1] !== this;) CC.pop();
            return CC.includes(zC) ? "[Circular]" : (CC.push(zC), zC)
          }
          return zC
        }
      }

      function Eg(CC) {
        try {
          const FC = JSON.stringify(CC, Zg());
          return FC ? new Blob([FC]).size : 0
        } catch (CC) {
          return -1
        }
      }

      function Qg(CC) {
        if (tw(CC)) return 4;
        if (Nw(CC)) return 0;
        switch (typeof CC) {
          case "string":
            return CC.length + 2;
          case "number":
            return String(CC).length;
          case "boolean":
            return CC ? 4 : 5;
          case "object": {
            if (pw(CC)) {
              let FC = 2;
              for (let zC = 0; CC.length > zC; zC++) {
                zC > 0 && (FC += 1);
                const IC = CC[zC];
                FC += Nw(IC) || tw(IC) ? 4 : Qg(IC)
              }
              return FC
            }
            const FC = CC;
            let zC = 2,
              IC = !0;
            for (const CC in FC) {
              if (!{}.hasOwnProperty.call(FC, CC)) continue;
              const wC = FC[CC];
              Nw(wC) || (IC || (zC += 1), IC = !1, zC += CC.length + 3 + Qg(wC))
            }
            return zC
          }
          default:
            return 0
        }
      }

      function Dg(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 6606028.8;
        if (CC.size >= FC && CC.data.length > 1) {
          const FC = Math.floor(CC.data.length / 2),
            zC = CC.sizes.slice(0, FC),
            IC = CC.sizes.slice(FC);
          return [Dg({
            size: zC.reduce(((CC, FC) => CC + FC), 0),
            data: CC.data.slice(0, FC),
            sizes: zC,
            sessionId: CC.sessionId,
            windowId: CC.windowId
          }), Dg({
            size: IC.reduce(((CC, FC) => CC + FC), 0),
            data: CC.data.slice(FC),
            sizes: IC,
            sessionId: CC.sessionId,
            windowId: CC.windowId
          })].flatMap((CC => CC))
        }
        return [CC]
      }
      var ug = Uint8Array,
        qg = Uint16Array,
        dg = Uint32Array,
        hg = new ug([0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0, 0, 0, 0]),
        Tg = new ug([0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13, 0, 0]),
        Bg = new ug([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]),
        Xg = function(CC, FC) {
          for (var zC = new qg(31), IC = 0; 31 > IC; ++IC) zC[IC] = FC += 1 << CC[IC - 1];
          var wC = new dg(zC[30]);
          for (IC = 1; 30 > IC; ++IC)
            for (var cC = zC[IC]; zC[IC + 1] > cC; ++cC) wC[cC] = cC - zC[IC] << 5 | IC;
          return [zC, wC]
        },
        mg = Xg(hg, 2),
        Lg = mg[1];
      mg[0][28] = 258, Lg[258] = 28;
      for (var lg = Xg(Tg, 0)[1], eg = new qg(32768), sg = 0; 32768 > sg; ++sg) {
        var jg = (43690 & sg) >>> 1 | (21845 & sg) << 1;
        eg[sg] = ((65280 & (jg = (61680 & (jg = (52428 & jg) >>> 2 | (13107 & jg) << 2)) >>> 4 | (3855 & jg) << 4)) >>> 8 | (255 & jg) << 8) >>> 1
      }
      var Kg = function(CC, FC, zC) {
          for (var IC = CC.length, wC = 0, cC = new qg(FC); IC > wC; ++wC) ++cC[CC[wC] - 1];
          var gC, yC = new qg(FC);
          for (wC = 0; FC > wC; ++wC) yC[wC] = yC[wC - 1] + cC[wC - 1] << 1;
          if (zC) {
            gC = new qg(1 << FC);
            var kC = 15 - FC;
            for (wC = 0; IC > wC; ++wC)
              if (CC[wC])
                for (var GC = wC << 4 | CC[wC], vC = FC - CC[wC], pC = yC[CC[wC] - 1]++ << vC, nC = pC | (1 << vC) - 1; nC >= pC; ++pC) gC[eg[pC] >>> kC] = GC
          } else
            for (gC = new qg(IC), wC = 0; IC > wC; ++wC) gC[wC] = eg[yC[CC[wC] - 1]++] >>> 15 - CC[wC];
          return gC
        },
        Yg = new ug(288);
      for (sg = 0; 144 > sg; ++sg) Yg[sg] = 8;
      for (sg = 144; 256 > sg; ++sg) Yg[sg] = 9;
      for (sg = 256; 280 > sg; ++sg) Yg[sg] = 7;
      for (sg = 280; 288 > sg; ++sg) Yg[sg] = 8;
      var rg = new ug(32);
      for (sg = 0; 32 > sg; ++sg) rg[sg] = 5;
      var Ag = Kg(Yg, 9, 0),
        og = Kg(rg, 5, 0),
        Cy = function(CC) {
          return (CC / 8 | 0) + (7 & CC && 1)
        },
        Fy = function(CC, FC, zC) {
          (null == FC || 0 > FC) && (FC = 0), (null == zC || zC > CC.length) && (zC = CC.length);
          var IC = new(CC instanceof qg ? qg : CC instanceof dg ? dg : ug)(zC - FC);
          return IC.set(CC.subarray(FC, zC)), IC
        },
        zy = function(CC, FC, zC) {
          var IC = FC / 8 | 0;
          CC[IC] |= zC <<= 7 & FC, CC[IC + 1] |= zC >>> 8
        },
        Iy = function(CC, FC, zC) {
          var IC = FC / 8 | 0;
          CC[IC] |= zC <<= 7 & FC, CC[IC + 1] |= zC >>> 8, CC[IC + 2] |= zC >>> 16
        },
        wy = function(CC, FC) {
          for (var zC = [], IC = 0; CC.length > IC; ++IC) CC[IC] && zC.push({
            s: IC,
            f: CC[IC]
          });
          var wC = zC.length,
            cC = zC.slice();
          if (!wC) return [new ug(0), 0];
          if (1 == wC) {
            var gC = new ug(zC[0].s + 1);
            return gC[zC[0].s] = 1, [gC, 1]
          }
          zC.sort((function(CC, FC) {
            return CC.f - FC.f
          })), zC.push({
            s: -1,
            f: 25001
          });
          var yC = zC[0],
            kC = zC[1],
            GC = 0,
            vC = 1,
            pC = 2;
          for (zC[0] = {
              s: -1,
              f: yC.f + kC.f,
              l: yC,
              r: kC
            }; vC != wC - 1;) yC = zC[zC[pC].f > zC[GC].f ? GC++ : pC++], kC = zC[GC != vC && zC[pC].f > zC[GC].f ? GC++ : pC++], zC[vC++] = {
            s: -1,
            f: yC.f + kC.f,
            l: yC,
            r: kC
          };
          var nC = cC[0].s;
          for (IC = 1; wC > IC; ++IC) cC[IC].s > nC && (nC = cC[IC].s);
          var MC = new qg(nC + 1),
            NC = cy(zC[vC - 1], MC, 0);
          if (NC > FC) {
            IC = 0;
            var iC = 0,
              tC = NC - FC,
              JC = 1 << tC;
            for (cC.sort((function(CC, FC) {
                return MC[FC.s] - MC[CC.s] || CC.f - FC.f
              })); wC > IC; ++IC) {
              var fC = cC[IC].s;
              if (FC >= MC[fC]) break;
              iC += JC - (1 << NC - MC[fC]), MC[fC] = FC
            }
            for (iC >>>= tC; iC > 0;) {
              var UC = cC[IC].s;
              FC > MC[UC] ? iC -= 1 << FC - MC[UC]++ - 1 : ++IC
            }
            for (; IC >= 0 && iC; --IC) {
              var SC = cC[IC].s;
              MC[SC] == FC && (--MC[SC], ++iC)
            }
            NC = FC
          }
          return [new ug(MC), NC]
        },
        cy = function(CC, FC, zC) {
          return -1 == CC.s ? Math.max(cy(CC.l, FC, zC + 1), cy(CC.r, FC, zC + 1)) : FC[CC.s] = zC
        },
        gy = function(CC) {
          for (var FC = CC.length; FC && !CC[--FC];);
          for (var zC = new qg(++FC), IC = 0, wC = CC[0], cC = 1, gC = function(CC) {
              zC[IC++] = CC
            }, yC = 1; FC >= yC; ++yC)
            if (CC[yC] == wC && yC != FC) ++cC;
            else {
              if (!wC && cC > 2) {
                for (; cC > 138; cC -= 138) gC(32754);
                cC > 2 && (gC(cC > 10 ? cC - 11 << 5 | 28690 : cC - 3 << 5 | 12305), cC = 0)
              } else if (cC > 3) {
                for (gC(wC), --cC; cC > 6; cC -= 6) gC(8304);
                cC > 2 && (gC(cC - 3 << 5 | 8208), cC = 0)
              }
              for (; cC--;) gC(wC);
              cC = 1, wC = CC[yC]
            } return [zC.subarray(0, IC), FC]
        },
        yy = function(CC, FC) {
          for (var zC = 0, IC = 0; FC.length > IC; ++IC) zC += CC[IC] * FC[IC];
          return zC
        },
        ky = function(CC, FC, zC) {
          var IC = zC.length,
            wC = Cy(FC + 2);
          CC[wC] = 255 & IC, CC[wC + 1] = IC >>> 8, CC[wC + 2] = 255 ^ CC[wC], CC[wC + 3] = 255 ^ CC[wC + 1];
          for (var cC = 0; IC > cC; ++cC) CC[wC + cC + 4] = zC[cC];
          return 8 * (wC + 4 + IC)
        },
        Gy = function(CC, FC, zC, IC, wC, cC, gC, yC, kC, GC, vC) {
          zy(FC, vC++, zC), ++wC[256];
          for (var pC = wy(wC, 15), nC = pC[0], MC = pC[1], NC = wy(cC, 15), iC = NC[0], tC = NC[1], JC = gy(nC), fC = JC[0], UC = JC[1], SC = gy(iC), PC = SC[0], WC = SC[1], VC = new qg(19), aC = 0; fC.length > aC; ++aC) VC[31 & fC[aC]]++;
          for (aC = 0; PC.length > aC; ++aC) VC[31 & PC[aC]]++;
          for (var HC = wy(VC, 7), RC = HC[0], OC = HC[1], bC = 19; bC > 4 && !RC[Bg[bC - 1]]; --bC);
          var xC, ZC, EC, QC, DC = GC + 5 << 3,
            uC = yy(wC, Yg) + yy(cC, rg) + gC,
            qC = yy(wC, nC) + yy(cC, iC) + gC + 14 + 3 * bC + yy(VC, RC) + (2 * VC[16] + 3 * VC[17] + 7 * VC[18]);
          if (uC >= DC && qC >= DC) return ky(FC, vC, CC.subarray(kC, kC + GC));
          if (zy(FC, vC, 1 + (uC > qC)), vC += 2, uC > qC) {
            xC = Kg(nC, MC, 0), ZC = nC, EC = Kg(iC, tC, 0), QC = iC;
            var dC = Kg(RC, OC, 0);
            for (zy(FC, vC, UC - 257), zy(FC, vC + 5, WC - 1), zy(FC, vC + 10, bC - 4), vC += 14, aC = 0; bC > aC; ++aC) zy(FC, vC + 3 * aC, RC[Bg[aC]]);
            vC += 3 * bC;
            for (var hC = [fC, PC], TC = 0; 2 > TC; ++TC) {
              var BC = hC[TC];
              for (aC = 0; BC.length > aC; ++aC) zy(FC, vC, dC[XC = 31 & BC[aC]]), vC += RC[XC], XC > 15 && (zy(FC, vC, BC[aC] >>> 5 & 127), vC += BC[aC] >>> 12)
            }
          } else xC = Ag, ZC = Yg, EC = og, QC = rg;
          for (aC = 0; yC > aC; ++aC)
            if (IC[aC] > 255) {
              var XC;
              Iy(FC, vC, xC[257 + (XC = IC[aC] >>> 18 & 31)]), vC += ZC[XC + 257], XC > 7 && (zy(FC, vC, IC[aC] >>> 23 & 31), vC += hg[XC]);
              var mC = 31 & IC[aC];
              Iy(FC, vC, EC[mC]), vC += QC[mC], mC > 3 && (Iy(FC, vC, IC[aC] >>> 5 & 8191), vC += Tg[mC])
            } else Iy(FC, vC, xC[IC[aC]]), vC += ZC[IC[aC]];
          return Iy(FC, vC, xC[256]), vC + ZC[256]
        },
        vy = new dg([65540, 131080, 131088, 131104, 262176, 1048704, 1048832, 2114560, 2117632]),
        py = (new ug(0), function() {
          for (var CC = new dg(256), FC = 0; 256 > FC; ++FC) {
            for (var zC = FC, IC = 9; --IC;) zC = (1 & zC && 3988292384) ^ zC >>> 1;
            CC[FC] = zC
          }
          return CC
        }()),
        ny = function(CC, FC, zC) {
          for (; zC; ++FC) CC[FC] = zC, zC >>>= 8
        };

      function My(CC, FC) {
        void 0 === FC && (FC = {});
        var zC = function() {
            var CC = 4294967295;
            return {
              p(FC) {
                for (var zC = CC, IC = 0; FC.length > IC; ++IC) zC = py[255 & zC ^ FC[IC]] ^ zC >>> 8;
                CC = zC
              },
              d: () => 4294967295 ^ CC
            }
          }(),
          IC = CC.length;
        zC.p(CC);
        var wC, cC, gC, yC, kC = (yC = 10 + ((wC = FC).filename && wC.filename.length + 1 || 0), function(CC, FC, zC, IC, wC, cC) {
            var gC = CC.length,
              yC = new ug(IC + gC + 5 * (1 + Math.floor(gC / 7e3)) + 8),
              kC = yC.subarray(IC, yC.length - 8),
              GC = 0;
            if (!FC || 8 > gC)
              for (var vC = 0; gC >= vC; vC += 65535) {
                var pC = vC + 65535;
                gC > pC ? GC = ky(kC, GC, CC.subarray(vC, pC)) : (kC[vC] = cC, GC = ky(kC, GC, CC.subarray(vC, gC)))
              } else {
                for (var nC = vy[FC - 1], MC = nC >>> 13, NC = 8191 & nC, iC = (1 << zC) - 1, tC = new qg(32768), JC = new qg(iC + 1), fC = Math.ceil(zC / 3), UC = 2 * fC, SC = function(FC) {
                    return (CC[FC] ^ CC[FC + 1] << fC ^ CC[FC + 2] << UC) & iC
                  }, PC = new dg(25e3), WC = new qg(288), VC = new qg(32), aC = 0, HC = 0, RC = (vC = 0, 0), OC = 0, bC = 0; gC > vC; ++vC) {
                  var xC = SC(vC),
                    ZC = 32767 & vC,
                    EC = JC[xC];
                  if (tC[ZC] = EC, JC[xC] = ZC, vC >= OC) {
                    var QC = gC - vC;
                    if ((aC > 7e3 || RC > 24576) && QC > 423) {
                      GC = Gy(CC, kC, 0, PC, WC, VC, HC, RC, bC, vC - bC, GC), RC = aC = HC = 0, bC = vC;
                      for (var DC = 0; 286 > DC; ++DC) WC[DC] = 0;
                      for (DC = 0; 30 > DC; ++DC) VC[DC] = 0
                    }
                    var uC = 2,
                      qC = 0,
                      dC = NC,
                      hC = ZC - EC & 32767;
                    if (QC > 2 && xC == SC(vC - hC))
                      for (var TC = Math.min(MC, QC) - 1, BC = Math.min(32767, vC), XC = Math.min(258, QC); BC >= hC && --dC && ZC != EC;) {
                        if (CC[vC + uC] == CC[vC + uC - hC]) {
                          for (var mC = 0; XC > mC && CC[vC + mC] == CC[vC + mC - hC]; ++mC);
                          if (mC > uC) {
                            if (uC = mC, qC = hC, mC > TC) break;
                            var LC = Math.min(hC, mC - 2),
                              lC = 0;
                            for (DC = 0; LC > DC; ++DC) {
                              var eC = vC - hC + DC + 32768 & 32767,
                                sC = eC - tC[eC] + 32768 & 32767;
                              sC > lC && (lC = sC, EC = eC)
                            }
                          }
                        }
                        hC += (ZC = EC) - (EC = tC[ZC]) + 32768 & 32767
                      }
                    if (qC) {
                      PC[RC++] = 268435456 | Lg[uC] << 18 | lg[qC];
                      var jC = 31 & Lg[uC],
                        KC = 31 & lg[qC];
                      HC += hg[jC] + Tg[KC], ++WC[257 + jC], ++VC[KC], OC = vC + uC, ++aC
                    } else PC[RC++] = CC[vC], ++WC[CC[vC]]
                  }
                }
                GC = Gy(CC, kC, cC, PC, WC, VC, HC, RC, bC, vC - bC, GC)
              }
            return Fy(yC, 0, IC + Cy(GC) + 8)
          }(cC = CC, null == (gC = FC).level ? 6 : gC.level, null == gC.mem ? Math.ceil(1.5 * Math.max(8, Math.min(13, Math.log(cC.length)))) : 12 + gC.mem, yC, 0, !0)),
          GC = kC.length;
        return function(CC, FC) {
          var zC = FC.filename;
          if (CC[0] = 31, CC[1] = 139, CC[2] = 8, CC[8] = 2 > FC.level ? 4 : 9 == FC.level ? 2 : 0, CC[9] = 3, 0 != FC.mtime && ny(CC, 4, Math.floor(new Date(FC.mtime || Date.now()) / 1e3)), zC) {
            CC[3] = 8;
            for (var IC = 0; zC.length >= IC; ++IC) CC[IC + 10] = zC.charCodeAt(IC)
          }
        }(kC, FC), ny(kC, GC - 8, zC.d()), ny(kC, GC - 4, IC), kC
      }

      function Ny(CC, FC) {
        var zC = "";
        if (!FC && "undefined" != typeof TextDecoder) return (new TextDecoder).decode(CC);
        for (var IC = 0; CC.length > IC;) {
          var wC = CC[IC++];
          128 > wC || FC ? zC += String.fromCharCode(wC) : 224 > wC ? zC += String.fromCharCode((31 & wC) << 6 | 63 & CC[IC++]) : 240 > wC ? zC += String.fromCharCode((15 & wC) << 12 | (63 & CC[IC++]) << 6 | 63 & CC[IC++]) : (wC = ((15 & wC) << 18 | (63 & CC[IC++]) << 12 | (63 & CC[IC++]) << 6 | 63 & CC[IC++]) - 65536, zC += String.fromCharCode(55296 | wC >> 10, 56320 | 1023 & wC))
        }
        return zC
      }
      var iy = class {
        constructor(CC) {
          let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          var zC, IC, wC, cC;
          this._rrweb = CC, this.it = FC, this.rt = {}, this.ot = Date.now(), this.st = -1 / 0, this.ut = () => {
            const CC = Date.now(),
              FC = CC - this.ot;
            FC > 0 ? (this.ct = Math.min(this.dt, this.ct + FC / 1e3 * this.ht), this.ot = CC) : this.ot = CC
          }, this.ft = CC => {
            if (!this.rt[CC]) {
              var FC, zC;
              this.rt[CC] = !0;
              const IC = this.vt(CC);
              null === (FC = (zC = this.it).onBlockedNode) || void 0 === FC || FC.call(zC, CC, IC)
            }
          }, this.yt = CC => {
            const FC = this.vt(CC);
            if ("svg" !== (null == FC ? void 0 : FC.nodeName) && FC instanceof Element) {
              const CC = FC.closest("svg");
              if (CC) return [this._rrweb.mirror.getId(CC), CC]
            }
            return [CC, FC]
          }, this.vt = CC => this._rrweb.mirror.getNode(CC), this.bt = CC => {
            var FC, zC, IC, wC, cC, gC, yC, kC;
            return (null !== (FC = null === (zC = CC.removes) || void 0 === zC ? void 0 : zC.length) && void 0 !== FC ? FC : 0) + (null !== (IC = null === (wC = CC.attributes) || void 0 === wC ? void 0 : wC.length) && void 0 !== IC ? IC : 0) + (null !== (cC = null === (gC = CC.texts) || void 0 === gC ? void 0 : gC.length) && void 0 !== cC ? cC : 0) + (null !== (yC = null === (kC = CC.adds) || void 0 === kC ? void 0 : kC.length) && void 0 !== yC ? yC : 0)
          }, this.throttleMutations = CC => {
            if (3 !== CC.type || 0 !== CC.data.source) return CC;
            const FC = CC.data,
              zC = this.bt(FC);
            if (FC.attributes) {
              const CC = FC.attributes.length;
              FC.attributes = FC.attributes.filter((CC => {
                const [FC] = this.yt(CC.id);
                return !this.wt.consumeRateLimit(FC) && CC
              }));
              const zC = CC - FC.attributes.length;
              var IC, wC;
              zC > 0 && (null === (IC = (wC = this.it).onDroppedAttributeMutations) || void 0 === IC || IC.call(wC, zC))
            }
            const cC = this.bt(FC);
            if (0 === cC && zC !== cC) return;
            if (this.kt) return CC;
            this.ut();
            const gC = Qg(CC);
            var yC, kC;
            return gC > this.ct ? (null === (yC = (kC = this.it).onDroppedOversizedMutation) || void 0 === yC || yC.call(kC, gC), void this._t()) : (this.ct -= gC, CC)
          }, this._t = () => {
            if (this.St) return;
            const CC = Math.max(0, this.xt - (Date.now() - this.st));
            this.St = setTimeout((() => {
              var CC, FC;
              this.St = void 0, this.st = Date.now(), null === (CC = (FC = this.it).requestFullSnapshot) || void 0 === CC || CC.call(FC)
            }), CC)
          }, this.wt = new Ww({
            bucketSize: null !== (zC = this.it.bucketSize) && void 0 !== zC ? zC : 100,
            refillRate: null !== (IC = this.it.refillRate) && void 0 !== IC ? IC : 10,
            refillInterval: 1e3,
            I: this.ft,
            A: Dw
          }), this.dt = null !== (wC = this.it.bytesBucketSize) && void 0 !== wC ? wC : 0, this.ht = null !== (cC = this.it.bytesRefillRate) && void 0 !== cC ? cC : 25600, this.kt = !Number.isFinite(this.dt) || 0 >= this.dt, this.ct = this.dt;
          const gC = this.it.resyncIntervalMs;
          this.xt = fw(gC) && Number.isFinite(gC) && gC > 0 ? gC : 3e5
        }
        reset() {
          this.rt = {}, this.St && (clearTimeout(this.St), this.St = void 0), this.st = Date.now()
        }
        stop() {
          this.wt.stop(), this.reset(), this.ct = this.dt, this.ot = Date.now(), this.st = -1 / 0
        }
      };
      Math.trunc || (Math.trunc = function(CC) {
        return 0 > CC ? Math.ceil(CC) : Math.floor(CC)
      }), Number.isInteger || (Number.isInteger = function(CC) {
        return fw(CC) && isFinite(CC) && Math.floor(CC) === CC
      }), Fw && !Nw(Fw.crypto) && crypto;
      let ty = null;
      const Jy = {
        At() {
          if (!tw(ty)) return ty;
          if (ty = !0, Nw(Fw)) ty = !1;
          else try {
            const CC = "__support__";
            Jy.$t(CC, "xyz"), '"xyz"' !== Jy.Ot(CC) && (ty = !1), Jy.Pt(CC)
          } catch (CC) {
            ty = !1
          }
          return ty
        },
        Lt(CC) {
          Dw.error("sessionStorage error: ", CC)
        },
        Ot(CC) {
          try {
            return null == Fw ? void 0 : Fw.sessionStorage.getItem(CC)
          } catch (CC) {
            Jy.Lt(CC)
          }
          return null
        },
        Dt(CC) {
          try {
            return JSON.parse(Jy.Ot(CC)) || null
          } catch (CC) {}
          return null
        },
        $t(CC, FC) {
          try {
            return null == Fw || Fw.sessionStorage.setItem(CC, JSON.stringify(FC)), !0
          } catch (CC) {
            Jy.Lt(CC)
          }
          return !1
        },
        Pt(CC) {
          try {
            null == Fw || Fw.sessionStorage.removeItem(CC)
          } catch (CC) {
            Jy.Lt(CC)
          }
        }
      };
      Ew.DEBUG = !1, Ew.LIB_VERSION = "1.438.7", Ew.LIB_NAME = "web";
      var fy = Ew,
        Uy = class {
          constructor(CC) {
            if (!CC.persistence) throw new Error("it is not valid to not have persistence and be this far into setting up the application");
            this.Ft = CC.get_property.bind(CC), this.Nt = CC.persistence.set_property.bind(CC.persistence)
          }
          trackSize(CC, FC) {
            this.Nt(Yc, {
              sessionId: CC,
              size: this.currentTrackedSize(CC) + FC
            })
          }
          currentTrackedSize(CC) {
            const FC = this.Ft(Yc);
            return Mw(zC = FC) && iw(zC.sessionId) && fw(zC.size) && FC.sessionId === CC ? FC.size : 0;
            var zC
          }
        };

      function Sy(CC, FC) {
        return function(CC) {
          let FC = 0;
          for (let zC = 0; CC.length > zC; zC++) FC = (FC << 5) - FC + CC.charCodeAt(zC), FC |= 0;
          return Math.abs(FC)
        }(CC) % 100 < Pw(100 * FC, 0, 100, Dw)
      }
      const Py = (CC, FC) => {
          if (!(CC => {
              try {
                new RegExp(CC)
              } catch (CC) {
                return !1
              }
              return !0
            })(FC)) return !1;
          try {
            return new RegExp(FC).test(CC)
          } catch (CC) {
            return !1
          }
        },
        Wy = CC => CC.toLowerCase(),
        Vy = {
          exact: (CC, FC) => FC.some((FC => CC.some((CC => FC === CC)))),
          is_not: (CC, FC) => FC.every((FC => CC.every((CC => FC !== CC)))),
          regex: (CC, FC) => FC.some((FC => CC.some((CC => Py(FC, CC))))),
          not_regex: (CC, FC) => FC.every((FC => CC.every((CC => !Py(FC, CC))))),
          icontains: (CC, FC) => FC.map(Wy).some((FC => CC.map(Wy).some((CC => FC.includes(CC))))),
          not_icontains: (CC, FC) => FC.map(Wy).every((FC => CC.map(Wy).every((CC => !FC.includes(CC))))),
          gt: (CC, FC) => FC.some((FC => {
            const zC = parseFloat(FC);
            return !isNaN(zC) && CC.some((CC => zC > parseFloat(CC)))
          })),
          lt: (CC, FC) => FC.some((FC => {
            const zC = parseFloat(FC);
            return !isNaN(zC) && CC.some((CC => zC < parseFloat(CC)))
          }))
        },
        ay = new Set(["is_not", "not_icontains", "not_regex"]);

      function Hy(CC, FC, zC) {
        return !CC || 0 === CC.length || CC.every((CC => {
          const IC = "person" === CC.type ? zC : FC,
            wC = null == IC ? void 0 : IC[CC.key],
            cC = CC.operator || "exact";
          if (Nw(wC) || tw(wC)) return ay.has(cC);
          const gC = Vy[cC];
          return !!gC && !Nw(CC.value) && !tw(CC.value) && gC(pw(CC.value) ? CC.value.map(String) : [String(CC.value)], pw(wC) ? wC.map(String) : [String(wC)])
        }))
      }
      const Ry = uw("[SessionRecording]");

      function Oy(CC, FC) {
        return FC ? CC : "!" + CC
      }

      function by(CC, FC) {
        return CC === FC || CC !== "!" + FC && null
      }
      var xy = class {
          constructor(CC, FC, zC, IC, wC, cC, gC) {
            this._instance = CC, this.Y = FC, this.tt = zC, this.et = IC, this.qt = wC, this.jt = cC, this.Bt = gC, this.zt = null, this.Ht = xg
          }
          onRemoteConfig(CC) {
            this.zt = fw(CC.sampleRate) ? CC.sampleRate : null, "any" === CC.triggerMatchType ? (this.Ut = new Sg([this.tt, this.Y]), this.Ht = bg) : (this.Ut = new Pg([this.tt, this.Y]), this.Ht = xg), this._instance.register_for_session({
              [Fg]: CC.triggerMatchType
            }), this.Y.onConfig(CC), this.tt.onConfig(CC), this.et.onConfig(CC, ((CC, FC) => {
              this.qt("linked_flag_matched", {
                flag: CC,
                variant: FC
              }), this.Bt()
            }))
          }
          getStatus(CC) {
            return this.Ht({
              receivedFlags: !0,
              isRecordingEnabled: !0,
              isSampled: CC.isSampled,
              rrwebError: CC.rrwebError,
              urlTriggerMatching: CC.urlTriggerMatching,
              eventTriggerMatching: CC.eventTriggerMatching,
              linkedFlagMatching: CC.linkedFlagMatching,
              sessionId: CC.sessionId
            })
          }
          getMinimumDuration(CC) {
            const FC = this._instance.get_property("$session_recording_remote_config"),
              zC = null == FC ? void 0 : FC.minimumDurationMilliseconds;
            return fw(zC) ? zC : null
          }
          checkUrlTriggers(CC, FC, zC, IC) {
            this.Y.checkUrlTriggerConditions(FC, zC, IC, CC)
          }
          setupEventTriggerListeners(CC, FC, zC) {
            if (0 !== this.tt.K.length && Jw(this.Wt)) return this.Wt = CC((CC => {
              try {
                this.tt.checkEventTriggerConditions(CC.event, zC, FC)
              } catch (CC) {
                Ry.error("Could not activate event trigger", CC)
              }
            })), this.Wt
          }
          makeSamplingDecisions(CC) {
            var FC;
            const zC = this.zt;
            var IC, wC;
            if (!fw(zC)) return null === (IC = this._instance.persistence) || void 0 === IC || IC.unregister("$session_is_sampled"), void(null === (wC = this._instance.persistence) || void 0 === wC || wC.unregister("$replay_sample_rate"));
            const cC = this._instance.get_property(lc),
              gC = this._instance.get_property("$replay_sample_rate"),
              yC = by(cC, CC),
              kC = fw(gC) && gC !== zC,
              GC = Nw(gC) && cC === CC,
              vC = kC || GC || !Uw(yC),
              pC = vC ? Sy(CC, zC) : yC;
            vC && (pC ? this.qt("sampled") : Ry.warn(`Sample rate (${zC}) has determined that this sessionId (${CC}) will not be sent to the server.`)), null === (FC = this._instance.persistence) || void 0 === FC || FC.register({
              $session_is_sampled: Oy(CC, pC),
              $replay_sample_rate: tw(gC) && cC === CC ? null : zC
            })
          }
          ensureSamplingDecision(CC) {
            if (!fw(this.zt)) return;
            const FC = this._instance.get_property(lc);
            Uw(by(FC, CC)) || this.makeSamplingDecisions(CC)
          }
          onFlushComplete() {}
          clearConditionalRecordingPersistence() {
            var CC, FC, zC, IC, wC;
            null === (CC = this._instance.persistence) || void 0 === CC || CC.unregister("$session_recording_event_trigger_activated_session"), null === (FC = this._instance.persistence) || void 0 === FC || FC.unregister("$session_recording_url_trigger_activated_session"), null === (zC = this._instance.persistence) || void 0 === zC || zC.unregister("$session_is_sampled"), null === (IC = this._instance.persistence) || void 0 === IC || IC.unregister("$replay_sample_rate"), null === (wC = this._instance.persistence) || void 0 === wC || wC.unregister("$session_past_minimum_duration")
          }
          updateActiveTriggers(CC) {}
          hasPendingTriggers(CC) {
            var FC;
            return (null === (FC = this.Ut) || void 0 === FC ? void 0 : FC.triggerStatus(CC)) === Ng
          }
          getPendingTriggerConditions(CC) {
            return [{
              label: "URL condition not matched",
              status: this.Y.triggerStatusNoSideEffects(CC)
            }, {
              label: "event condition not matched",
              status: this.tt.triggerStatusNoSideEffects(CC)
            }, {
              label: "linked flag condition not matched",
              status: this.et.triggerStatusNoSideEffects()
            }].filter((CC => {
              let {
                status: FC
              } = CC;
              return FC === Ng
            })).map((CC => {
              let {
                label: FC
              } = CC;
              return FC
            }))
          }
          stop() {
            var CC;
            null === (CC = this.Wt) || void 0 === CC || CC.call(this), this.Wt = void 0, this.tt.stop(), this.Y.stop(), this.et.stop()
          }
        },
        Zy = class {
          constructor(CC, FC, zC, IC, wC) {
            this._instance = CC, this.Y = FC, this.qt = zC, this.Vt = IC, this.Bt = wC, this.Gt = [], this.Qt = new Map, this.Zt = !1
          }
          onRemoteConfig(CC) {
            CC.triggerGroups && 0 !== CC.triggerGroups.length ? (this.Jt(CC.triggerGroups), this._instance.register_for_session({
              [Fg]: "v2_trigger_groups",
              [zg]: CC.triggerGroups.length
            }), this.Y.onConfig(CC)) : Ry.warn("[V2Strategy] No trigger groups configured")
          }
          getStatus(CC) {
            return function(CC) {
              if (CC.rrwebError) return ng;
              if (!CC.receivedFlags) return vg;
              if (!CC.isRecordingEnabled) return yg;
              if (CC.urlTriggerMatching.urlBlocked) return pg;
              const FC = CC.triggerGroupMatchers,
                zC = CC.triggerGroupSamplingResults;
              if (0 === FC.length) return yg;
              let IC = !1,
                wC = !1;
              for (const cC of FC) {
                const FC = cC.triggerStatus(CC.sessionId);
                if ("trigger_activated" === FC) {
                  const CC = cC.group.id,
                    FC = zC.get(CC);
                  Nw(FC) ? Dw.warn("[V2 Triggers] Group activated but no sampling decision found", {
                    groupId: CC
                  }) : !0 === FC && (wC = !0)
                } else "trigger_pending" === FC && (IC = !0)
              }
              return wC ? kg : IC ? vg : yg
            }({
              receivedFlags: !0,
              isRecordingEnabled: !0,
              isSampled: CC.isSampled,
              rrwebError: CC.rrwebError,
              urlTriggerMatching: CC.urlTriggerMatching,
              eventTriggerMatching: CC.eventTriggerMatching,
              linkedFlagMatching: CC.linkedFlagMatching,
              sessionId: CC.sessionId,
              triggerGroupMatchers: this.Gt,
              triggerGroupSamplingResults: this.Qt,
              minimumDuration: this.getMinimumDuration(CC.sessionId)
            })
          }
          getMinimumDuration(CC) {
            let FC = null;
            for (const zC of this.Gt)
              if ("trigger_activated" === zC.triggerStatus(CC)) {
                const CC = zC.group.minDurationMs;
                fw(CC) && (tw(FC) || FC > CC) && (FC = CC)
              } return FC
          }
          checkUrlTriggers(CC, FC, zC, IC) {
            this.Y.checkUrlBlocklist(FC, zC);
            for (const wC of this.Gt) wC.checkUrlTriggerConditions(FC, zC, (FC => {
              this.Kt(wC, void 0) && (wC.activateTrigger(FC, CC), this.updateActiveTriggers(CC), this.Bt(FC))
            }), CC)
          }
          setupEventTriggerListeners(CC, FC, zC) {
            return this.Wt = CC((CC => {
              var zC;
              if (this.Zt) return Ry.info("[SessionRecorder] Stopping trigger checks - initial buffer flushed"), null === (zC = this.Wt) || void 0 === zC || zC.call(this), void(this.Wt = void 0);
              try {
                for (const zC of this.Gt) zC.checkEventTriggerConditions(CC.event, (IC => {
                  if (!this.Kt(zC, CC.properties)) return;
                  const wC = (zC.group.conditions.events || []).filter((FC => FC.name === CC.event)),
                    cC = this._instance.get_property(ew);
                  wC.some((FC => !FC.properties || 0 === FC.properties.length || Hy(FC.properties, CC.properties, cC))) && (zC.activateTrigger(IC, FC), this.updateActiveTriggers(FC), this.Bt(IC))
                }), FC)
              } catch (CC) {
                Ry.error("Could not activate event trigger for trigger groups", CC)
              }
            })), this.Wt
          }
          makeSamplingDecisions(CC) {
            for (const zC of this.Gt) {
              var FC;
              const IC = zC.group,
                wC = IC.id,
                cC = IC.sampleRate,
                gC = "$posthog_sr_group_sampling_" + wC,
                yC = this._instance.get_property(gC);
              let kC = null,
                GC = !1,
                vC = !1,
                pC = !1;
              if (Mw(yC)) {
                const FC = yC.sessionId,
                  zC = yC.sampleRate,
                  IC = yC.sampled;
                GC = "string" == typeof FC && FC !== CC, vC = fw(zC) && zC !== cC, kC = FC === CC && fw(zC) && zC === cC && Uw(IC) ? IC : null
              } else kC = yC === CC || null, GC = "string" == typeof yC && yC !== CC, pC = yC === CC;
              const nC = GC || vC || pC || !Uw(kC),
                MC = nC ? Sy(CC + wC, cC) : kC;
              nC && this.Vt("triggerGroupSamplingDecisionMade", {
                group_id: wC,
                group_name: IC.name,
                sampleRate: cC,
                isSampled: MC
              }), this.Qt.set(wC, MC), null === (FC = this._instance.persistence) || void 0 === FC || FC.register({
                [gC]: {
                  sessionId: CC,
                  sampleRate: cC,
                  sampled: MC
                }
              })
            }
            this.updateActiveTriggers(CC)
          }
          ensureSamplingDecision(CC) {}
          onFlushComplete() {
            this.Zt = !0
          }
          clearConditionalRecordingPersistence() {
            var CC, FC, zC;
            null === (CC = this._instance.persistence) || void 0 === CC || CC.unregister("$session_is_sampled"), null === (FC = this._instance.persistence) || void 0 === FC || FC.unregister("$replay_sample_rate"), null === (zC = this._instance.persistence) || void 0 === zC || zC.unregister("$session_past_minimum_duration");
            for (const gC of this.Gt) {
              var IC, wC, cC;
              const CC = gC.group.id;
              null === (IC = this._instance.persistence) || void 0 === IC || IC.unregister("$posthog_sr_group_event_trigger_" + CC), null === (wC = this._instance.persistence) || void 0 === wC || wC.unregister("$posthog_sr_group_url_trigger_" + CC), null === (cC = this._instance.persistence) || void 0 === cC || cC.unregister("$posthog_sr_group_sampling_" + CC)
            }
          }
          updateActiveTriggers(CC) {
            const FC = [];
            for (const zC of this.Gt) {
              const IC = zC.group,
                wC = IC.id,
                cC = "trigger_activated" === zC.triggerStatus(CC),
                gC = !0 === this.Qt.get(wC);
              cC && FC.push({
                id: wC,
                name: IC.name,
                matched: !0,
                sampled: gC
              })
            }
            this._instance.register_for_session({
              [oc]: FC
            })
          }
          hasPendingTriggers(CC) {
            for (const FC of this.Gt)
              if ("trigger_pending" === FC.triggerStatus(CC)) return !0;
            return !1
          }
          getPendingTriggerConditions(CC) {
            return this.Gt.flatMap((FC => "trigger_pending" !== FC.triggerStatusNoSideEffects(CC) ? [] : FC.getPendingTriggerConditions(CC).map((CC => `trigger group "${FC.group.name}": ${CC}`))))
          }
          stop() {
            var CC;
            null === (CC = this.Wt) || void 0 === CC || CC.call(this), this.Wt = void 0, this.Gt.forEach((CC => CC.stop())), this.Gt = [], this.Qt.clear(), this.Y.stop()
          }
          Kt(CC, FC) {
            const zC = CC.group.conditions.properties;
            return !zC || 0 === zC.length || Hy(zC, FC, this._instance.get_property(ew))
          }
          Jt(CC) {
            this.Gt.forEach((CC => CC.stop())), this.Gt = [], this.Qt.clear();
            for (const FC of CC) {
              const CC = new Og(this._instance, FC, ((CC, zC) => {
                this.qt("linked_flag_matched", {
                  flag: CC,
                  variant: zC,
                  group_id: FC.id,
                  group_name: FC.name
                }), this.Bt()
              }));
              this.Gt.push(CC)
            }
          }
        };
      const Ey = ["gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "irclid", "_kx"],
        Qy = 1e5,
        Dy = /^[A-Za-z0-9]*[A-Za-z][A-Za-z0-9]*$/,
        uy = [],
        qy = () => !1,
        dy = "@type @id actionStatus availability bestRating contentRating encodingFormat eventAttendanceMode eventStatus highPrice inLanguage isAccessibleForFree isFamilyFriendly itemCondition itemListOrder lowPrice maximumAttendeeCapacity nonprofitStatus numberOfItems offerCount position price priceCurrency priceValidUntil publicAccess ratingCount ratingValue reviewCount smokingAllowed worstRating".split(" "),
        hy = "Action BorrowAction ReadAction SearchAction SeekToAction SolveMathAction WatchAction".split(" "),
        Ty = "AutoDealer Bakery BarOrPub CafeOrCoffeeShop CollegeOrUniversity Corporation DaySpa Dentist EducationalOrganization Electrician FoodEstablishment GovernmentOrganization HealthClub Hotel LegalService Library LibrarySystem LocalBusiness Locksmith LodgingBusiness MedicalBusiness NGO OnlineStore Organization PerformingGroup Pharmacy Physician Plumber RealEstateAgent Restaurant School SportsOrganization Store".split(" "),
        By = "Accommodation AdministrativeArea Country Place State".split(" "),
        Xy = {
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
            potentialAction: hy,
            publisher: Ty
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
            item: uy
          },
          Offer: {
            seller: Ty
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
            manufacturer: Ty,
            offers: ["Offer", "AggregateOffer"],
            aggregateRating: ["AggregateRating"]
          },
          Service: {
            name: !0,
            serviceType: !0,
            category: !0,
            provider: Ty,
            areaServed: By,
            offers: ["AggregateOffer", "Offer"],
            aggregateRating: ["AggregateRating"]
          },
          OfferCatalog: {
            name: !0,
            itemListElement: uy
          }
        },
        my = [
          ["3DModel AboutPage Answer Article AudioObject Blog BlogPosting Book Clip CollectionPage Comment ContactPage Course CreativeWorkSeason CreativeWorkSeries DataCatalog DataDownload DataFeed Dataset DiscussionForumPosting Episode FAQPage Game HowTo HowToDirection HowToSection HowToStep HowToTip ImageObject LearningResource MediaObject Message MobileApplication Movie MusicPlaylist MusicRecording NewsArticle Photograph PodcastEpisode PodcastSeries ProfilePage QAPage Question Quiz Recipe Review ScholarlyArticle SearchResultsPage SiteNavigationElement SocialMediaPosting SoftwareApplication TVEpisode TVSeries TechArticle VacationRental VideoGame VideoObject WebApplication WebPage WebPageElement WebSite".split(" "), Xy.CreativeWork],
          ["BroadcastEvent BusinessEvent EducationEvent Festival MusicEvent SportsEvent TheaterEvent".split(" "), Xy.Event],
          [Ty, Xy.Organization],
          [By, Xy.Place],
          ["Car IndividualProduct ProductGroup ProductModel".split(" "), Xy.Product]
        ];

      function Ly(CC, FC) {
        return Gw.call(CC, FC) ? CC[FC] : void 0
      }

      function ly(CC) {
        const FC = typeof CC;
        return tw(CC) || "string" === FC || "number" === FC || "boolean" === FC
      }

      function ey(CC, FC) {
        return FC && function(CC) {
          return iw(CC) && /^(https?:\/\/|\/|\.\.?\/)/i.test(CC.trim())
        }(CC) ? FC(CC.trim()) || void 0 : CC
      }

      function sy(CC, FC) {
        return pw(CC) && CC.every(ly) ? CC.map((CC => ey(CC, FC))).filter((CC => !Nw(CC))) : ly(CC) ? ey(CC, FC) : void 0
      }

      function jy(CC, FC) {
        if ("string" != typeof CC) return;
        const zC = CC.trim(),
          IC = zC.indexOf("#"),
          wC = 0 > IC ? zC : zC.slice(IC + 1);
        if (wC && !(0 > IC && (/^[a-z][a-z\d+.-]*:/i.test(zC) || zC.includes("/") || zC.includes("?")))) try {
          return FC(wC) ? wC : void 0
        } catch (CC) {
          return
        }
      }

      function Ky(CC) {
        if (Gw.call(Xy, CC)) return Xy[CC];
        for (const [FC, zC] of my)
          if (FC.includes(CC)) return zC
      }

      function Yy(CC, FC, zC) {
        Object.defineProperty(CC, FC, {
          configurable: !0,
          enumerable: !0,
          value: zC,
          writable: !0
        })
      }

      function ry(CC, FC, zC, IC) {
        if (pw(CC)) {
          const wC = CC.map((CC => ry(CC, FC, zC, IC))).filter((CC => !Nw(CC)));
          return wC.length ? wC : void 0
        }
        return Ay(CC, FC, zC, IC) || void 0
      }

      function Ay(CC, FC, zC, IC) {
        if (!Mw(CC) || ! function(CC) {
            return CC.remainingNodes ? (CC.remainingNodes--, !0) : (CC.exceeded = !0, !1)
          }(zC)) return null;
        const wC = Ly(CC, "@type"),
          cC = function(CC) {
            const FC = new Set,
              zC = "string" == typeof CC ? [CC] : pw(CC) ? CC : [],
              IC = [];
            for (const wC of zC) {
              if ("string" != typeof wC) continue;
              const CC = wC.replace(/^https?:\/\/schema\.org\//, "");
              if (100 >= CC.length && Dy.test(CC) && !FC.has(CC) && (FC.add(CC), IC.push(CC), 20 === IC.length)) break
            }
            return IC
          }(wC),
          gC = cC.filter((CC => !!Ky(CC) && (!IC || !IC.length || IC.includes(CC)))),
          yC = {};
        for (const GC of dy) {
          const IC = "@type" === GC ? cC.length ? "string" == typeof wC ? cC[0] : cC : void 0 : "@id" === GC ? jy(Ly(CC, GC), FC) : sy(Ly(CC, GC), zC.maskUrl);
          Nw(IC) || Yy(yC, GC, IC)
        }
        for (const GC of gC) {
          const IC = Ky(GC);
          for (const wC of Object.keys(IC)) {
            const cC = Ly(CC, wC),
              gC = IC[wC];
            if (!0 === gC) {
              const CC = sy(cC, zC.maskUrl);
              Nw(CC) || Yy(yC, wC, CC)
            } else {
              const CC = ry(cC, FC, zC, gC);
              Nw(CC) || Yy(yC, wC, CC)
            }
          }
        }
        const kC = ry(Ly(CC, "@graph"), FC, zC);
        return Nw(kC) || Yy(yC, "@graph", kC), Object.keys(yC).length ? yC : null
      }

      function oy(CC, FC, zC) {
        if (!Mw(CC)) return null;
        const wC = Ly(CC, "@context");
        if ("string" != typeof wC || !/^https?:\/\/schema\.org\/?$/.test(wC)) return null;
        const cC = Ay(CC, FC, zC);
        return cC ? IC({
          "@context": "https://schema.org"
        }, cC) : null
      }

      function Ck(CC) {
        var FC;
        return "SCRIPT" === CC.nodeName && "application/ld+json" === (null === (FC = CC.getAttribute("type")) || void 0 === FC ? void 0 : FC.trim().toLowerCase())
      }

      function Fk(CC, FC, zC) {
        if ("string" == typeof FC ? CC.classList.contains(FC) : FC && Array.from(CC.classList).some((CC => (FC.lastIndex = 0, FC.test(CC))))) return !0;
        try {
          return !!zC && CC.matches(zC)
        } catch (CC) {
          return !1
        }
      }

      function zk(CC, FC, zC) {
        for (let IC = CC; IC;) {
          if (Fk(IC, FC, zC)) return !0;
          const CC = IC.parentNode;
          IC = IC.parentElement || (CC && CC.nodeType === CC.DOCUMENT_FRAGMENT_NODE ? CC.host : null)
        }
        return !1
      }

      function Ik(CC) {
        return Ck(CC) ? [CC] : CC.nodeType !== CC.ELEMENT_NODE ? [] : Array.from(CC.querySelectorAll("script")).filter(Ck)
      }

      function wk(CC) {
        return Mw(CC) ? CC.network_timing : CC
      }
      const ck = uw("[SessionRecording]"),
        gk = [1, 2, 3, 4, 5, 6, 7, 12],
        yk = CC => ({
          rrwebMethod: CC,
          enqueuedAt: Date.now(),
          attempt: 1
        });

      function kk() {
        var CC;
        return null == yw || null === (CC = yw.__PosthogExtensions__) || void 0 === CC ? void 0 : CC.rrweb
      }

      function Gk() {
        var CC;
        return null === (CC = kk()) || void 0 === CC ? void 0 : CC.record
      }

      function vk(CC) {
        try {
          return JSON.stringify(CC)
        } catch (FC) {
          if (FC instanceof RangeError) throw FC;
          return JSON.stringify(CC, Zg())
        }
      }

      function pk(CC) {
        return Ny(My(function(CC) {
          var FC = CC.length;
          if ("undefined" != typeof TextEncoder) return (new TextEncoder).encode(CC);
          for (var zC = new ug(CC.length + (CC.length >>> 1)), IC = 0, wC = function(CC) {
              zC[IC++] = CC
            }, cC = 0; FC > cC; ++cC) {
            if (IC + 5 > zC.length) {
              var gC = new ug(IC + 8 + (FC - cC << 1));
              gC.set(zC), zC = gC
            }
            var yC = CC.charCodeAt(cC);
            128 > yC ? wC(yC) : 2048 > yC ? (wC(192 | yC >>> 6), wC(128 | 63 & yC)) : yC > 55295 && 57344 > yC ? (wC(240 | (yC = 65536 + (1047552 & yC) | 1023 & CC.charCodeAt(++cC)) >>> 18), wC(128 | yC >>> 12 & 63), wC(128 | yC >>> 6 & 63), wC(128 | 63 & yC)) : (wC(224 | yC >>> 12), wC(128 | yC >>> 6 & 63), wC(128 | 63 & yC))
          }
          return Fy(zC, 0, IC)
        }(vk(CC))), !0)
      }

      function nk(CC) {
        return Mk.apply(this, arguments)
      }

      function Mk() {
        return Mk = cC((function*(CC) {
          const FC = yield function(CC) {
            return xw.apply(this, arguments)
          }(vk(CC), fy.DEBUG, {
            rethrow: !0
          });
          return Ny(new Uint8Array(yield FC.arrayBuffer()), !0)
        })), Mk.apply(this, arguments)
      }
      let Nk, ik;
      const tk = "undefined" != typeof globalThis && "CompressionStream" in globalThis && "TextEncoder" in globalThis && "Response" in globalThis && "function" == typeof Response.prototype.blob;
      let Jk = !1;

      function fk(CC) {
        var FC;
        return pw(CC) && 0 === CC.length ? (Nk = null !== (FC = Nk) && void 0 !== FC ? FC : pk([]), Nk) : pk(CC)
      }

      function Uk(CC) {
        return Sk.apply(this, arguments)
      }

      function Sk() {
        return (Sk = cC((function*(CC) {
          var FC;
          return pw(CC) && 0 === CC.length ? Nk || (ik = null !== (FC = ik) && void 0 !== FC ? FC : nk([]).then((CC => (Nk = CC, CC))).catch((CC => {
            throw Nk = void 0, ik = void 0, CC
          })), ik) : nk(CC)
        }))).apply(this, arguments)
      }

      function Pk(CC) {
        return tk && !Jk && function(CC) {
          return 2 === CC.type || 3 === CC.type && (0 === CC.data.source || 8 === CC.data.source)
        }(CC)
      }

      function Wk(CC) {
        return {
          event: CC,
          size: Qg(CC)
        }
      }

      function Vk(CC, FC) {
        return IC(IC({}, CC), {}, {
          data: FC,
          cv: "2024-10"
        })
      }

      function ak(CC, FC) {
        return IC(IC({}, CC), {}, {
          cv: "2024-10",
          data: IC(IC({}, CC.data), FC)
        })
      }

      function Hk(CC) {
        try {
          if (2 === CC.type) return Wk(Vk(CC, pk(CC.data)));
          if (3 === CC.type && 0 === CC.data.source) return Wk(ak(CC, {
            texts: fk(CC.data.texts),
            attributes: fk(CC.data.attributes),
            removes: fk(CC.data.removes),
            adds: fk(CC.data.adds)
          }));
          if (3 === CC.type && 8 === CC.data.source) return Wk(ak(CC, {
            adds: CC.data.adds ? pk(CC.data.adds) : void 0,
            removes: CC.data.removes ? pk(CC.data.removes) : void 0
          }))
        } catch (CC) {
          ck.warn("could not compress event - will use uncompressed event", CC)
        }
        return {
          event: CC,
          size: Eg(CC)
        }
      }

      function Rk() {
        return (Rk = cC((function*(CC) {
          try {
            if (2 === CC.type) return Wk(Vk(CC, yield nk(CC.data)));
            if (3 === CC.type && 0 === CC.data.source) {
              const [FC, zC, IC, wC] = yield Promise.all([Uk(CC.data.texts), Uk(CC.data.attributes), Uk(CC.data.removes), Uk(CC.data.adds)]);
              return Wk(ak(CC, {
                texts: FC,
                attributes: zC,
                removes: IC,
                adds: wC
              }))
            }
            if (3 === CC.type && 8 === CC.data.source) {
              const [FC, zC] = yield Promise.all([CC.data.adds ? nk(CC.data.adds) : void 0, CC.data.removes ? nk(CC.data.removes) : void 0]);
              return Wk(ak(CC, {
                adds: FC,
                removes: zC
              }))
            }
          } catch (FC) {
            return (CC => {
              if (!CC || "object" != typeof CC) return !1;
              const FC = "name" in CC ? String(CC.name) : "";
              return (CC => !(!CC || "object" != typeof CC) && "NotReadableError" === ("name" in CC ? String(CC.name) : ""))(CC) || FC === aw
            })(FC) && (Jk = !0), ck.warn("could not compress event asynchronously - trying synchronous compression", FC), Hk(CC)
          }
          return {
            event: CC,
            size: Eg(CC)
          }
        }))).apply(this, arguments)
      }

      function Ok(CC, FC) {
        return 5 === CC.type && CC.data.tag === FC
      }

      function bk(CC) {
        return Ok(CC, "sessionIdle")
      }

      function xk(CC) {
        return Ok(CC, "$session_ending")
      }

      function Zk(CC) {
        return Ok(CC, "$session_starting")
      }
      var Ek = class {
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
          return by(this._instance.get_property(lc), this.sessionId)
        }
        get zt() {
          var CC;
          const FC = null === (CC = this.ne) || void 0 === CC ? void 0 : CC.sampleRate;
          return fw(FC) ? FC : null
        }
        get ie() {
          var CC, FC;
          return null !== (CC = null === (FC = this.re) || void 0 === FC ? void 0 : FC.getMinimumDuration(this.sessionId)) && void 0 !== CC ? CC : null
        }
        constructor(CC, FC) {
          this._instance = CC, this.oe = "/s/", this._forceAllowLocalhostNetworkCapture = !1, this.se = void 0, this.ae = !1, this.le = Date.now(), this.ue = !1, this.ce = [], this.de = "unknown", this.he = 0, this.fe = 0, this.ve = 0, this.pe = 0, this.me = 0, this.ge = !1, this.ye = !1, this.be = !1, this.we = !1, this.ke = !1, this._e = !1, this.Se = !1, this.xe = !1, this.Ce = !1, this.Ie = !1, this.Me = !1, this.Te = void 0, this.Re = void 0, this.Ee = !1, this.Ae = [], this.$e = 0, this.Oe = 0, this.Pe = !1, this.Le = void 0, this.Wt = void 0, this.De = void 0, this.Fe = void 0, this.Ne = void 0, this.qe = (CC, FC, zC) => {
            var IC, wC, cC, gC;
            if (!zC) return;
            if (CC === this.Xt && FC === this.je) return;
            const yC = !zC.noSessionId && (zC.activityTimeout || zC.sessionPastMaximumLength),
              kC = this.Xt,
              GC = this.je;
            var vC;
            if (yC && this.Vt("$session_ending", {
                currentSessionId: kC,
                currentWindowId: GC,
                nextSessionId: CC,
                nextWindowId: FC,
                changeReason: zC,
                lastActivityTimestamp: this.le,
                flushed_size: null === (vC = this.Be) || void 0 === vC ? void 0 : vC.currentTrackedSize(kC)
              }), null === (IC = this._instance.persistence) || void 0 === IC || IC.unregister("$debug_first_full_snapshot_timestamp"), null === (wC = kk()) || void 0 === wC || null === (cC = wC.resetMaxDepthState) || void 0 === cC || cC.call(wC), this.Vt("$session_id_change", {
                sessionId: CC,
                windowId: FC,
                changeReason: zC
              }), this.ze(), !(!1 === this.de && this.isStarted || this.Xt === CC && this.je === FC)) {
              const FC = this.Xt !== CC && !1 !== this.de;
              this.de = "unknown", this.He(FC)
            }
            yC && this.Vt("$session_starting", {
              previousSessionId: kC,
              previousWindowId: GC,
              nextSessionId: CC,
              nextWindowId: FC,
              changeReason: zC,
              lastActivityTimestamp: this.le
            }), null === (gC = this.re) || void 0 === gC || gC.makeSamplingDecisions(CC)
          }, this.Ue = !1, this.We = () => {
            var CC;
            return (null === (CC = this._instance.persistence) || void 0 === CC ? void 0 : CC.props.$session_past_minimum_duration) === this.Xt
          }, this.Ve = () => {
            var CC, FC;
            if (0 === this.Rt.data.length) return null;
            const zC = null === (CC = this.Rt.data[0]) || void 0 === CC ? void 0 : CC.timestamp,
              IC = null === (FC = this.Rt.data[this.Rt.data.length - 1]) || void 0 === FC ? void 0 : FC.timestamp;
            return fw(zC) && fw(IC) ? IC - zC : null
          }, this.Ge = () => {
            var CC, FC;
            const zC = this.ie;
            if (!fw(zC)) return !1;
            if (null === (CC = null === (FC = this._instance.config.session_recording) || void 0 === FC ? void 0 : FC.strictMinimumDuration) || void 0 === CC || !CC) {
              const CC = this.Qe;
              return fw(CC) && CC >= 0 && zC > CC
            }
            if (this.We()) return !1;
            const IC = this.Ve();
            return !!tw(IC) || zC > IC || (null === (wC = this._instance.persistence) || void 0 === wC || wC.register({
              $session_past_minimum_duration: this.Xt
            }), !1);
            var wC
          }, this.Ze = () => {
            "buffering" !== this.status ? (this.ge && this.ye && this.Je && (this.Ke(void 0), this.be && (this.be = !1, this.jt())), this.Xe(), this.Ye(!0)) : this.tn()
          }, this.en = () => {
            this.Ze()
          }, this.nn = () => {
            this.Vt("browser offline", {})
          }, this.rn = () => {
            this.Vt("browser online", {})
          }, this.sn = () => {
            (null == Iw ? void 0 : Iw.visibilityState) && ("visible" === Iw.visibilityState && (this.Je = !0), this.Vt("window " + Iw.visibilityState, {}))
          }, this.Je = null == FC || FC;
          const {
            sessionId: zC,
            windowId: IC,
            sessionStartTimestamp: wC
          } = this.Yt.checkAndGetSessionAndWindowId();
          this.Xt = zC, this.je = IC, this._sessionStartTimestamp = wC, this.et = new Hg(this._instance), this.Y = new ag(this._instance), this.tt = new Rg(this._instance), this.Rt = this.tn(), this.an = "ph_replay_pending_buffer_" + JSON.stringify([this._instance.config.persistence_name || this._instance.config.token, this._instance.config.token]), this.Yt.sessionTimeoutMs > this.te || ck.warn(`session_idle_threshold_ms (${this.te}) is greater than the session timeout (${this.Yt.sessionTimeoutMs}). Session will never be detected as idle`), this.Be = new Uy(this._instance)
        }
        setDocumentWasEverVisible(CC) {
          CC && (this.Je = !0)
        }
        get ln() {
          var CC, FC, zC, IC, wC, cC, gC, yC, kC;
          const GC = null === (CC = this.ne) || void 0 === CC ? void 0 : CC.masking,
            vC = {
              maskAllInputs: null === (FC = this._instance.config.session_recording) || void 0 === FC ? void 0 : FC.maskAllInputs,
              maskTextSelector: null === (zC = this._instance.config.session_recording) || void 0 === zC ? void 0 : zC.maskTextSelector,
              blockSelector: null === (IC = this._instance.config.session_recording) || void 0 === IC ? void 0 : IC.blockSelector,
              maskAllElementAttributes: null === (wC = this._instance.config.session_recording) || void 0 === wC ? void 0 : wC.maskAllElementAttributes
            },
            pC = null !== (cC = null == vC ? void 0 : vC.maskAllInputs) && void 0 !== cC ? cC : null == GC ? void 0 : GC.maskAllInputs,
            nC = null !== (gC = null == vC ? void 0 : vC.maskTextSelector) && void 0 !== gC ? gC : null == GC ? void 0 : GC.maskTextSelector,
            MC = null !== (yC = null == vC ? void 0 : vC.blockSelector) && void 0 !== yC ? yC : null == GC ? void 0 : GC.blockSelector,
            NC = null !== (kC = null == vC ? void 0 : vC.maskAllElementAttributes) && void 0 !== kC ? kC : null == GC ? void 0 : GC.maskAllElementAttributes;
          return Nw(pC) && Nw(nC) && Nw(MC) && Nw(NC) ? void 0 : {
            maskAllInputs: null == pC || pC,
            maskTextSelector: nC,
            blockSelector: MC,
            maskAllElementAttributes: NC
          }
        }
        un() {
          var CC;
          if (this.xe) return;
          const FC = null === (CC = this.ne) || void 0 === CC ? void 0 : CC.masking;
          if (Jw(FC)) return;
          const zC = this._instance.config.session_recording,
            IC = ["maskAllInputs", "maskTextSelector", "blockSelector", "maskAllElementAttributes"].filter((CC => {
              const IC = null == zC ? void 0 : zC[CC],
                wC = FC[CC];
              return !Nw(IC) && IC !== wC
            }));
          0 !== IC.length && (this.xe = !0, ck.warn('Session recording masking is configured both in `posthog.init` and in your project settings, and they differ. The `session_recording` options in `posthog.init` take precedence, so the project ("Privacy and masking") setting is ignored for: ' + IC.join(", ") + ". Remove these masking options from `posthog.init` to use the project setting instead. See https://posthog.com/docs/session-replay/privacy", {
            client: {
              maskAllInputs: null == zC ? void 0 : zC.maskAllInputs,
              maskTextSelector: null == zC ? void 0 : zC.maskTextSelector,
              blockSelector: null == zC ? void 0 : zC.blockSelector,
              maskAllElementAttributes: null == zC ? void 0 : zC.maskAllElementAttributes
            },
            project: FC
          }))
        }
        get cn() {
          var CC;
          return Pw(null === (CC = this._instance.config.session_recording.canvasCapture) || void 0 === CC ? void 0 : CC.resolutionScale, .1, 1, uw("canvas recording resolution scale"), 1)
        }
        get dn() {
          var CC, FC, zC, IC, wC, cC, gC;
          const yC = this._instance.config.session_recording.captureCanvas,
            kC = null === (CC = this.ne) || void 0 === CC ? void 0 : CC.canvasRecording,
            GC = null !== (FC = null !== (zC = null == yC ? void 0 : yC.recordCanvas) && void 0 !== zC ? zC : null == kC ? void 0 : kC.enabled) && void 0 !== FC && FC,
            vC = null !== (IC = null !== (wC = null == yC ? void 0 : yC.canvasFps) && void 0 !== wC ? wC : null == kC ? void 0 : kC.fps) && void 0 !== IC ? IC : 4;
          let pC = null !== (cC = null !== (gC = null == yC ? void 0 : yC.canvasQuality) && void 0 !== gC ? gC : null == kC ? void 0 : kC.quality) && void 0 !== cC ? cC : .4;
          if ("string" == typeof pC) {
            const CC = parseFloat(pC);
            pC = isNaN(CC) ? .4 : CC
          }
          return {
            enabled: GC,
            fps: Pw(vC, 0, 12, uw("canvas recording fps"), 4),
            quality: Pw(pC, 0, 1, uw("canvas recording quality"), .4)
          }
        }
        get hn() {
          var CC;
          const FC = !!(null === (CC = this.ne) || void 0 === CC ? void 0 : CC.consoleLogRecordingEnabled),
            zC = this._instance.config.enable_recording_console_log;
          return null != zC ? zC : FC
        }
        get fn() {
          var CC, FC, zC;
          const IC = null === (CC = this.ne) || void 0 === CC ? void 0 : CC.networkPayloadCapture,
            wC = {
              recordHeaders: null === (FC = this._instance.config.session_recording) || void 0 === FC ? void 0 : FC.recordHeaders,
              recordBody: null === (zC = this._instance.config.session_recording) || void 0 === zC ? void 0 : zC.recordBody
            },
            cC = (null == wC ? void 0 : wC.recordHeaders) || (null == IC ? void 0 : IC.recordHeaders),
            gC = (null == wC ? void 0 : wC.recordBody) || (null == IC ? void 0 : IC.recordBody),
            yC = wk(this._instance.config.capture_performance),
            kC = wk(null == IC ? void 0 : IC.capturePerformance),
            GC = !!(Uw(yC) ? yC : kC);
          return cC || gC || GC ? {
            recordHeaders: cC,
            recordBody: gC,
            recordPerformance: GC
          } : void 0
        }
        vn() {
          var CC, FC;
          const zC = [],
            wC = null === (CC = yw.__PosthogExtensions__) || void 0 === CC || null === (CC = CC.rrwebPlugins) || void 0 === CC ? void 0 : CC.getRecordConsolePlugin;
          wC && this.hn && zC.push(wC());
          const cC = null === (FC = yw.__PosthogExtensions__) || void 0 === FC || null === (FC = FC.rrwebPlugins) || void 0 === FC ? void 0 : FC.getRecordNetworkPlugin;
          if (this.fn && nw(cC))
            if (!hw.includes(ww.hostname) || this._forceAllowLocalhostNetworkCapture) {
              const CC = nw(this._instance.requestRouter.isIngestionEndpoint) ? this._instance.requestRouter.isIngestionEndpoint.bind(this._instance.requestRouter) : void 0;
              zC.push(cC(IC(IC({}, ((CC, FC, zC) => {
                const wC = {
                    payloadSizeLimitBytes: zc.payloadSizeLimitBytes,
                    performanceEntryTypeToObserve: [...zc.performanceEntryTypeToObserve],
                    payloadHostDenyList: [...FC.payloadHostDenyList || [], ...zc.payloadHostDenyList]
                  },
                  cC = !1 !== CC.session_recording.recordHeaders && FC.recordHeaders,
                  gC = !1 !== CC.session_recording.recordBody && FC.recordBody,
                  yC = !1 !== CC.capture_performance && FC.recordPerformance,
                  kC = (CC => {
                    const FC = Fc(CC);
                    return CC => ((null == CC ? void 0 : CC.requestBody) && (CC.requestBody = kc(CC.requestBody, CC.requestHeaders, FC, "Request")), (null == CC ? void 0 : CC.responseBody) && (CC.responseBody = kc(CC.responseBody, CC.responseHeaders, FC, "Response")), CC)
                  })(wC),
                  GC = FC => {
                    return kC(((CC, FC, zC) => {
                      var IC;
                      if (null == zC ? void 0 : zC(CC.name)) return;
                      const wC = Tw(CC.name);
                      let cC = 0 === FC.indexOf("http") ? null === (IC = Tw(FC)) || void 0 === IC ? void 0 : IC.pathname : FC;
                      "/" === cC && (cC = "");
                      const gC = null == wC ? void 0 : wC.pathname.replace(cC || "", "");
                      return wC && gC && yc.some((CC => 0 === gC.indexOf(CC))) ? void 0 : CC
                    })((gc((IC = FC).requestHeaders), gc(IC.responseHeaders), IC), CC.api_host, zC));
                    var IC
                  },
                  vC = nw(CC.session_recording.maskNetworkRequestFn);
                return vC && nw(CC.session_recording.maskCapturedNetworkRequestFn) ? Dw.warn("Both `maskNetworkRequestFn` and `maskCapturedNetworkRequestFn` are defined. `maskNetworkRequestFn` will be ignored.") : vC && (CC.session_recording.maskCapturedNetworkRequestFn = FC => {
                  const zC = CC.session_recording.maskNetworkRequestFn({
                    url: FC.name
                  });
                  return !zC && FC.isInitial ? zC : IC(IC({}, FC), {}, {
                    name: null == zC ? void 0 : zC.url
                  })
                }), wC.maskRequestFn = nw(CC.session_recording.maskCapturedNetworkRequestFn) ? FC => {
                  var zC, IC;
                  const wC = GC(FC);
                  if (!wC) return;
                  const cC = wC.isInitial ? {
                      name: "",
                      entryType: wC.entryType,
                      startTime: wC.startTime,
                      duration: wC.duration,
                      endTime: wC.endTime,
                      timeOrigin: wC.timeOrigin,
                      timestamp: wC.timestamp,
                      isInitial: !0
                    } : void 0,
                    gC = null === (zC = (IC = CC.session_recording).maskCapturedNetworkRequestFn) || void 0 === zC ? void 0 : zC.call(IC, wC);
                  return Jw(gC) && cC ? (vc.add(cC), cC) : null != gC ? gC : void 0
                } : CC => function(CC) {
                  if (!Nw(CC)) return CC.requestBody = Gc(CC.requestBody, "Request"), CC.responseBody = Gc(CC.responseBody, "Response"), CC
                }(GC(CC)), IC(IC(IC({}, zc), wC), {}, {
                  recordHeaders: cC,
                  recordBody: gC,
                  recordPerformance: yC,
                  recordInitialRequests: yC,
                  streamNetworkBody: !0 === CC.session_recording.streamNetworkBody
                })
              })(this._instance.config, this.fn, CC)), {}, {
                captureFetchSynchronously: !0 === this._instance.config.__preview_replay_sync_fetch
              })))
            } else ck.info("NetworkCapture not started because we are on localhost.");
          return zC
        }
        pn(CC) {
          return this._instance.config.disable_capture_url_hashes ? Vw(CC) : CC
        }
        mn(CC) {
          const FC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? Vw(CC) : this.pn(CC),
            zC = this._instance.config.mask_personal_data_properties ? [...Ey, ...this._instance.config.custom_personal_data_properties || []] : [];
          return this.gn(function(CC, FC) {
            if (!CC || !FC || !FC.length) return CC;
            const zC = CC.split("#"),
              IC = zC[1],
              wC = (zC[0] || "").split("?"),
              cC = wC[1],
              gC = wC[0],
              yC = (cC || "").split("&"),
              kC = [];
            for (let vC = 0; yC.length > vC; vC++) {
              const CC = yC[vC].split("=");
              pw(CC) && (FC.includes(CC[0]) ? kC.push(CC[0] + "=<masked>") : kC.push(yC[vC]))
            }
            let GC = gC;
            return null != cC && (GC += "?" + kC.join("&")), null != IC && (GC += "#" + IC), GC
          }(FC, zC))
        }
        gn(CC) {
          const FC = this._instance.config.session_recording;
          if (FC.maskCapturedNetworkRequestFn) {
            var zC;
            const IC = FC.maskCapturedNetworkRequestFn({
              name: CC
            });
            return null !== (zC = null == IC ? void 0 : IC.name) && void 0 !== zC ? zC : null == IC ? void 0 : IC.url
          }
          if (FC.maskNetworkRequestFn) {
            const zC = FC.maskNetworkRequestFn({
              url: CC
            });
            return null == zC ? void 0 : zC.url
          }
          return CC
        }
        yn(CC) {
          try {
            return CC.rrwebMethod(), !0
          } catch (FC) {
            return 10 > this.ce.length ? this.ce.push({
              enqueuedAt: CC.enqueuedAt || Date.now(),
              attempt: CC.attempt + 1,
              rrwebMethod: CC.rrwebMethod
            }) : ck.warn("could not emit queued rrweb event.", FC, CC), !1
          }
        }
        Vt(CC, FC) {
          return this.yn(yk((() => Gk().addCustomEvent(CC, FC))))
        }
        bn() {
          var CC;
          return this.ae && !0 === (null === (CC = this._instance.config.session_recording) || void 0 === CC ? void 0 : CC.captureJsonLd) && !this.Y.urlBlocked && !0 !== this.de
        }
        wn(CC) {
          if (!this.bn()) return !1;
          try {
            const FC = Gk();
            return !!FC && (FC.addCustomEvent("$json_ld", CC), this.bn())
          } catch (CC) {
            return !1
          }
        }
        kn() {
          let CC = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          Promise.resolve().then((() => {
            var FC;
            return null === (FC = this._n) || void 0 === FC ? void 0 : FC.scan(CC)
          }))
        }
        Sn() {
          try {
            if (this._instance.config.capture_pageview || !Fw) return;
            const CC = new URL(Fw.location.href),
              FC = this.mn(CC.origin + CC.pathname + CC.search);
            this.xn !== FC && (this.xn = FC, this.Vt("$url_changed", {
              href: FC
            }))
          } catch (CC) {}
        }
        Cn() {
          if (this.ce.length) {
            const CC = [...this.ce];
            this.ce = [], CC.forEach((CC => {
              Date.now() - CC.enqueuedAt > 2e3 || this.yn(CC)
            }))
          }
        }
        jt() {
          return this.yn(yk((() => Gk().takeFullSnapshot())))
        }
        get In() {
          var CC, FC, zC;
          if ((null === (CC = this.re) || void 0 === CC ? void 0 : CC.hasPendingTriggers(this.sessionId)) && !["sampled", "active"].includes(this.status)) {
            var IC;
            const CC = null === (IC = this._instance.config.session_recording) || void 0 === IC ? void 0 : IC.trigger_pending_buffer_interval_millis;
            return fw(CC) && Number.isFinite(CC) && CC >= 1e3 && 36e5 >= CC ? CC : 6e4
          }
          return null !== (FC = null === (zC = this._instance.config.session_recording) || void 0 === zC ? void 0 : zC.full_snapshot_interval_millis) && void 0 !== FC ? FC : 3e5
        }
        Mn() {
          if (this.Tn && clearInterval(this.Tn), !0 === this.de) return;
          const CC = this.In;
          CC && (this.Tn = setInterval((() => {
            this.jt()
          }), CC))
        }
        Bt(CC) {
          "event" === CC && this.Rn(), !this.Y.urlBlocked && ["sampled", "active"].includes(this.status) && this.Mn()
        }
        En() {
          var CC;
          this.Y.urlBlocked || (this.Y.urlBlocked = !0, null === (CC = this._n) || void 0 === CC || CC.scan(), clearInterval(this.Tn), ck.info("recording paused due to URL blocker"), this.Vt("recording paused", {
            reason: "url blocker"
          }))
        }
        An() {
          var CC;
          this.Y.urlBlocked && (null === (CC = this._n) || void 0 === CC || CC.scan(), this.Y.urlBlocked = !1, this.jt(), this.kn(), this.Mn(), this.Vt("recording resumed", {
            reason: "left blocked url"
          }), ck.info("recording resumed"))
        }
        $n(CC, FC) {
          var zC;
          if ("event" === CC && this.Rn(), !this.ue && (null === (zC = this.re) || void 0 === zC ? void 0 : zC.hasPendingTriggers(this.sessionId))) {
            this.ue = !0;
            try {
              var IC, wC;
              const zC = "url" === CC ? ec : sc;
              null === (IC = this._instance.persistence) || void 0 === IC || IC.register({
                [zC]: this.sessionId
              }), null === (wC = this.re) || void 0 === wC || wC.updateActiveTriggers(this.sessionId), this.Bt(), this.Ye(), this.qt(CC + "_trigger_matched", {
                ["url" === CC ? "matchedUrl" : "matchedEvent"]: FC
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
          const CC = this._instance.get_property("$session_recording_remote_config");
          if (!CC) return;
          let FC;
          try {
            FC = Mw(CC) ? CC : JSON.parse(CC)
          } catch (CC) {
            return void ck.warn("persisted remote config for session recording is invalid and will be ignored", CC)
          }
          if (!this.isStarted && !this.Ue) {
            var zC;
            const IC = null !== (zC = FC.cache_timestamp) && void 0 !== zC ? zC : Date.now();
            if (Date.now() - IC > 36e5) return void ck.info("persisted remote config for session recording is stale and will be ignored", {
              cacheTimestamp: IC,
              persistedConfig: CC
            })
          }
          return FC
        }
        On(CC, FC, zC) {
          this._instance.get_property(CC) && (FC(), zC())
        }
        start(CC) {
          var FC, zC;
          const IC = this.ne;
          if (!IC) return void ck.info("remote config must be stored in persistence before recording can start");
          if (!this.isStarted) {
            const CC = !1 !== this.de && !this.we;
            this.Ke(CC ? "no_interaction_since_recording_started" : void 0), this.we = !1, this.ye = CC, this.be = !1
          }
          this.Pe && (this.Pn(), this.tn());
          const {
            sessionId: wC,
            windowId: cC,
            sessionStartTimestamp: gC
          } = this.Yt.checkAndGetSessionAndWindowId();
          this.Xt = wC, this.je = cC, this._sessionStartTimestamp = gC, this.Ln(), null === (FC = this._instance.persistence) || void 0 === FC || FC.unregister("$debug_first_full_snapshot_timestamp"), (null == IC ? void 0 : IC.endpoint) && (this.oe = null == IC ? void 0 : IC.endpoint), this.re = 2 === (null == IC ? void 0 : IC.version) && (null == IC ? void 0 : IC.triggerGroups) && IC.triggerGroups.length > 0 ? new Zy(this._instance, this.Y, this.qt.bind(this), this.Vt.bind(this), this.Bt.bind(this)) : new xy(this._instance, this.Y, this.tt, this.et, this.qt.bind(this), this.jt.bind(this), this.Bt.bind(this)), this.re.onRemoteConfig(IC), null === (zC = this.Wt) || void 0 === zC || zC.call(this), this.Wt = this.re.setupEventTriggerListeners(this._instance.on.bind(this._instance, "eventCaptured"), this.sessionId, ((CC, FC) => this.$n(CC, FC))), this.On(Bc, (() => {
            this.overrideSampling()
          }), (() => {
            var CC;
            return null === (CC = this._instance.persistence) || void 0 === CC ? void 0 : CC.unregister(Bc)
          })), this.On(Xc, (() => {
            this.overrideLinkedFlag()
          }), (() => {
            var CC;
            return null === (CC = this._instance.persistence) || void 0 === CC ? void 0 : CC.unregister(Xc)
          })), this.On(Lc, (() => {
            this.overrideTrigger("event")
          }), (() => {
            var CC;
            return null === (CC = this._instance.persistence) || void 0 === CC ? void 0 : CC.unregister(Lc)
          })), this.On(mc, (() => {
            this.overrideTrigger("url")
          }), (() => {
            var CC;
            return null === (CC = this._instance.persistence) || void 0 === CC ? void 0 : CC.unregister(mc)
          })), this.re.makeSamplingDecisions(this.sessionId), this.Dn(), this.ke || (dw(Fw, "beforeunload", this.Ze), dw(Fw, "pagehide", this.en), dw(Fw, "offline", this.nn), dw(Fw, "online", this.rn), dw(Iw, "visibilitychange", this.sn), !this.De && nw(this.Yt.onSessionId) && (this.De = this.Yt.onSessionId(this.qe)), !this.Fe && nw(this.Yt.on) ? this.Fe = this.Yt.on("forcedIdleReset", (() => {
            this.ze(), this.de = "unknown", this.stop(), this.Ne = this.Yt.onSessionId(((CC, FC, zC) => {
              var IC;
              null === (IC = this.Ne) || void 0 === IC || IC.call(this), this.Ne = void 0, this.qe(CC, FC, zC)
            }))
          })) : nw(this.Yt.on) || ck.warn("bundled core has no SessionIdManager.on (requires posthog-js >= 1.268.6); recording will start but skip forced-idle-reset handling"), Jw(this.Le) && (this.Le = this._instance.on("eventCaptured", (CC => {
            try {
              if ("$pageview" === CC.event) {
                const FC = (null == CC ? void 0 : CC.properties.$current_url) ? this.mn(CC.properties.$current_url) : "";
                if (!FC) return;
                this.Vt("$pageview", {
                  href: FC
                })
              }
            } catch (CC) {
              ck.error("Could not add $pageview to rrweb session", CC)
            }
          }))), "active" === this.status && this.qt(CC || "recording_initialized"))
        }
        Fn() {
          var CC, FC, zC, IC, wC, cC;
          null == Fw || Fw.removeEventListener("beforeunload", this.Ze), null == Fw || Fw.removeEventListener("pagehide", this.en), null == Fw || Fw.removeEventListener("offline", this.nn), null == Fw || Fw.removeEventListener("online", this.rn), null == Iw || Iw.removeEventListener("visibilitychange", this.sn), clearInterval(this.Tn), this.Nn(), null === (CC = this.Le) || void 0 === CC || CC.call(this), this.Le = void 0, null === (FC = this.Wt) || void 0 === FC || FC.call(this), this.Wt = void 0, null === (zC = this.De) || void 0 === zC || zC.call(this), this.De = void 0, null === (IC = this.Fe) || void 0 === IC || IC.call(this), this.Fe = void 0, null === (wC = this.Ne) || void 0 === wC || wC.call(this), this.Ne = void 0, null === (cC = this.re) || void 0 === cC || cC.stop(), this.qn(), this.Pn()
        }
        Pn() {
          this.Oe += 1, this.Ae = [], this.$e = 0, this.jn = void 0, this.Pe = !1
        }
        qn() {
          var CC, FC;
          null === (CC = this.Bn) || void 0 === CC || CC.stop(), this.ce = [], null === (FC = this._n) || void 0 === FC || FC.stop(), this._n = void 0, this.ae = !1;
          try {
            var zC;
            null === (zC = this.se) || void 0 === zC || zC.call(this)
          } catch (CC) {
            ck.warn("could not stop rrweb", CC)
          }
          this.se = void 0
        }
        zn() {
          if (!this.jn || 0 === this.$e) return !1;
          if (this.Pe) return !0;
          this.Pe = !0, this.Hn = void 0;
          const CC = this.Oe;
          return this.Nn(), this.qn(), this.jn.catch((() => {})).then((() => {
            CC === this.Oe && (this.Pe = !1, this.Ye(), this.tn(), this.Un(), this.Fn(), ck.info("stopped"))
          })).catch((() => {
            this.Pe = !1, this.Un(), this.Fn(), ck.info("stopped")
          })), !0
        }
        stop() {
          if (this.qn(), this.Ue) this.Xe();
          else if (this.zn()) return;
          this.Ye(), this.tn(), this.Un(), this.Fn(), ck.info("stopped")
        }
        Un() {
          this.Ke(void 0, {
            preserveLogDedup: this.Ue
          }), this.ye = !1
        }
        flushBeforeIdentityReset() {
          (this.isStarted || this.Pe) && (this.Xe(), this.Ye())
        }
        He(CC) {
          this.Ue = !0, this.le = Date.now();
          try {
            var FC, zC;
            this.stop(), this.Wn = void 0, this.me = 0, this.fe = 0, this.ve = 0, this.pe = 0, null === (FC = kk()) || void 0 === FC || null === (zC = FC.resetSnapshotCostState) || void 0 === zC || zC.call(FC), this.start("session_id_changed")
          } finally {
            this.Ue = !1
          }
          this.Ke(CC ? "no_interaction_since_session_rotated" : void 0), this.ye = !1
        }
        Ke(CC) {
          let {
            preserveLogDedup: FC = !1
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.ge = !Nw(CC), this.Hn = CC, Nw(CC)) return void(FC || (this.Vn = void 0));
          if (this.Ue) return;
          const zC = `${this.sessionId}:${CC}`;
          zC !== this.Vn && (this.Vn = zC, ck.info(`holding buffer: ${CC}. nothing is uploaded until the user interacts with the page`))
        }
        Rn() {
          this.isStarted || (this.we = !0), this.ge && (this.Ke(void 0), this.ye = !1, this.be && (this.be = !1, this.jt()), this.Gn())
        }
        discard() {
          let {
            discardProducerEvents: CC = !1
          } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          this.ge = !0, CC && (this.tn(), this.qn()), this.tn(), this.Fn(), this.tn(), this.Un(), ck.info("discarded")
        }
        Qn(CC, FC, zC, IC, wC) {
          if (-1 === zC) return this.me += 1, void ck.warn("could not stringify event - dropping it to keep the rest of the recording");
          const cC = {
            $snapshot_bytes: zC,
            $snapshot_data: FC,
            $session_id: IC,
            $window_id: wC
          };
          "disabled" !== this.status ? (this.Zn(CC, IC), this.Jn(cC)) : this.tn()
        }
        Kn() {
          try {
            this.Xn()
          } catch (CC) {
            this.Se || (this.Se = !0, ck.error("could not track full snapshot cost", CC))
          }
        }
        Xn() {
          var CC, FC;
          const zC = null === (CC = kk()) || void 0 === CC || null === (FC = CC.getLastSnapshotCost) || void 0 === FC ? void 0 : FC.call(CC);
          zC && zC !== this.Wn && (this.Wn = zC, 500 > zC.durationMs || ck.warn("full snapshot was slow, the page may have been unresponsive while it ran", {
            durationMs: Math.round(zC.durationMs),
            stylesheetMs: Math.round(zC.stylesheetMs),
            nodeCount: zC.nodeCount,
            cssRuleCount: zC.cssRuleCount,
            nonDeferrableCssRuleCount: zC.nonDeferrableCssRuleCount,
            deferredStylesheetCount: zC.deferredStylesheetCount
          }))
        }
        Zn(CC, FC) {
          2 !== CC.type ? 3 === CC.type && (Nw(this.Te) || this.Te === FC || this.Re === FC || (this.Re = FC, ck.info("incremental snapshot for a session with no full snapshot - requesting one", {
            sessionId: FC
          }), this.jt())) : this.Te = FC
        }
        Yn(CC) {
          CC.counted && CC.generation === this.Oe && (this.$e = Math.max(0, this.$e - 1)), CC.counted = !1, this.Ae = this.Ae.filter((FC => FC !== CC))
        }
        ti(CC, FC, zC) {
          CC.processed || CC.generation !== this.Oe || (CC.processed = !0, this.Qn(CC.event, FC, zC, CC.targetSessionId, CC.targetWindowId))
        }
        ei(CC) {
          try {
            let FC, zC = CC.event;
            if (CC.compressionEnabled) try {
              ({
                event: zC,
                size: FC
              } = Hk(CC.event))
            } catch (CC) {
              ck.warn("could not process queued compression event - will use uncompressed event", CC)
            }
            Nw(FC) && (FC = Eg(CC.event));
            try {
              this.ti(CC, zC, FC)
            } catch (CC) {
              ck.warn("could not capture queued compression event", CC)
            }
          } finally {
            this.Yn(CC)
          }
        }
        Xe() {
          [...this.Ae].forEach((CC => {
            try {
              this.ei(CC)
            } catch (CC) {
              ck.warn("could not drain queued compression event", CC)
            }
          }))
        }
        ni(CC, FC, zC, IC) {
          var wC = this;
          const gC = {
            event: CC,
            compressionEnabled: FC,
            targetSessionId: zC,
            targetWindowId: IC,
            generation: this.Oe,
            processed: !1,
            counted: !0
          };
          this.Ae.push(gC), this.$e += 1;
          const yC = (kC = cC((function*() {
            try {
              if (gC.processed) return;
              let zC, IC;
              try {
                const wC = FC ? Pk(CC) ? yield function(CC) {
                  return Rk.apply(this, arguments)
                }(CC): Hk(CC): {
                  event: CC,
                  size: Eg(CC)
                };
                zC = wC.event, IC = wC.size
              } catch (FC) {
                ck.warn("could not process queued compression event - will use uncompressed event", FC), zC = CC, IC = Eg(CC)
              }
              wC.ti(gC, zC, IC)
            } finally {
              wC.Yn(gC)
            }
          })), function() {
            return kC.apply(this, arguments)
          });
          var kC;
          this.jn = this.jn ? this.jn.catch((() => {})).then(yC) : yC()
        }
        onRRwebEmit(CC) {
          var FC, zC, IC, wC, cC, gC, yC, kC, GC, vC, pC, nC;
          if (!this._instance.sessionManager) return;
          if (this.Cn(), !CC || !Mw(CC)) return;
          if (4 === CC.type) {
            const FC = this.mn(CC.data.href);
            if (this.xn = FC, !FC) return;
            CC.data.href = FC
          } else this.Sn();
          if (null === (FC = this.re) || void 0 === FC || FC.checkUrlTriggers(this.sessionId, (() => this.En()), (() => this.An()), ((CC, FC) => this.$n(CC, FC))), this.Y.urlBlocked && (5 !== (vC = CC).type || "recording paused" !== vC.data.tag)) return;
          2 === CC.type && (this.Kn(), Promise.resolve().then((() => this.Kn())), this.Mn(), null === (pC = this.Bn) || void 0 === pC || pC.reset(), null === (nC = this._instance.persistence) || void 0 === nC || nC.register_once({
            $debug_first_full_snapshot_timestamp: CC.timestamp
          }, void 0));
          const MC = 2 === CC.type && (null === (zC = this.re) || void 0 === zC ? void 0 : zC.hasPendingTriggers(this.sessionId));
          MC && this.ii();
          const NC = this.Bn ? this.Bn.throttleMutations(CC) : CC;
          if (!NC) return void(!0 === this.de && this.he++);
          const iC = function(CC) {
              const FC = CC;
              if (FC && Mw(FC) && 6 === FC.type && Mw(FC.data) && "rrweb/console@1" === FC.data.plugin) {
                FC.data.payload.payload.length > 10 && (FC.data.payload.payload = FC.data.payload.payload.slice(0, 10), FC.data.payload.payload.push("...[truncated]"));
                const zC = [];
                for (let CC = 0; FC.data.payload.payload.length > CC; CC++) zC.push(FC.data.payload.payload[CC] && FC.data.payload.payload[CC].length > 2e3 ? FC.data.payload.payload[CC].slice(0, 2e3) + "...[truncated]" : FC.data.payload.payload[CC]);
                return FC.data.payload.payload = zC, CC
              }
              return CC
            }(NC),
            tC = function(CC) {
              return xk(CC) ? CC.data.payload : null
            }(iC),
            JC = function(CC) {
              return Zk(CC) ? CC.data.payload : null
            }(iC),
            fC = function(CC) {
              return bk(CC) ? CC.data.payload : null
            }(iC);
          tC || JC ? (null == tC ? void 0 : tC.lastActivityTimestamp) && (iC.timestamp = tC.lastActivityTimestamp) : (null == fC ? void 0 : fC.sessionId) || this.ri(iC);
          const UC = null !== (IC = null !== (wC = null !== (cC = null == tC ? void 0 : tC.currentSessionId) && void 0 !== cC ? cC : null == JC ? void 0 : JC.nextSessionId) && void 0 !== wC ? wC : null == fC ? void 0 : fC.sessionId) && void 0 !== IC ? IC : this.Xt,
            SC = null !== (gC = null !== (yC = null !== (kC = null == tC ? void 0 : tC.currentWindowId) && void 0 !== kC ? kC : null == JC ? void 0 : JC.nextWindowId) && void 0 !== yC ? yC : null == fC ? void 0 : fC.windowId) && void 0 !== gC ? gC : this.je;
          if (!0 === this.de && ! function(CC) {
              return bk(CC) || xk(CC) || Zk(CC)
            }(iC)) return void(function(CC) {
            return 2 === CC.type || 4 === CC.type || 3 === CC.type && 9 !== CC.data.source
          }(iC) && this.he++);
          2 === iC.type && (this.he = 0), fC && (iC.timestamp = fC.lastActivityTimestamp + fC.threshold);
          const PC = this.ae;
          this.ae = !0, MC ? this.kn(!0) : PC || this.kn();
          const WC = null === (GC = this._instance.config.session_recording.compress_events) || void 0 === GC || GC;
          if (5 === iC.type && "$json_ld" === iC.data.tag) {
            let FC;
            try {
              FC = Fw ? this.mn(Fw.location.href) : void 0
            } catch (CC) {}
            iC.data.href = FC
          }
          if (this.$e > 0 || WC && Pk(iC)) return void this.ni(iC, WC, UC, SC);
          const {
            event: VC,
            size: aC
          } = WC ? Hk(iC) : {
            event: iC,
            size: Eg(iC)
          };
          this.Qn(iC, VC, aC, UC, SC)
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
          }) : yg
        }
        log(CC) {
          let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "log";
          var zC;
          null === (zC = this._instance.sessionRecording) || void 0 === zC || zC.onRRwebEmit({
            type: 6,
            data: {
              plugin: "rrweb/console@1",
              payload: {
                level: FC,
                trace: [],
                payload: [JSON.stringify(CC)]
              }
            },
            timestamp: Date.now()
          })
        }
        overrideLinkedFlag() {
          this.et.linkedFlagSeen = !0, this.jt(), this.Rn(), this.qt("linked_flag_overridden")
        }
        overrideSampling() {
          var CC;
          null === (CC = this._instance.persistence) || void 0 === CC || CC.register({
            $session_is_sampled: this.sessionId,
            $replay_sample_rate: null
          }), this.jt(), this.Rn(), this.qt("sampling_overridden")
        }
        overrideTrigger(CC) {
          this.$n(CC), this.Rn()
        }
        oi() {
          try {
            var CC;
            const FC = null == Fw || null === (CC = Fw.location) || void 0 === CC ? void 0 : CC.href;
            if (!FC) return;
            const zC = this.mn(FC);
            if (!zC) return;
            return new URL(zC).hostname || void 0
          } catch (CC) {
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
          return this.Te !== this.Rt.sessionId && 0 !== this.Rt.data.length && this.Rt.data.every((CC => 5 === (null == CC ? void 0 : CC.type) && !xk(CC) && !Zk(CC)))
        }
        li() {
          var CC, FC;
          return null !== (CC = null === (FC = this.re) || void 0 === FC ? void 0 : FC.getPendingTriggerConditions(this.sessionId)) && void 0 !== CC ? CC : []
        }
        ui(CC) {
          if ("buffering" !== CC) return Nw(this.ci) || this._instance.register_for_session({
            [Cg]: []
          }), void(this.ci = void 0);
          const FC = this.li();
          if (0 === FC.length) return Nw(this.ci) || this._instance.register_for_session({
            [Cg]: []
          }), void(this.ci = void 0);
          const zC = FC.join(", "),
            IC = `${this.sessionId}:${zC}`;
          IC !== this.ci && (this.ci = IC, this._instance.register_for_session({
            [Cg]: FC
          }), ck.info(`buffering: ${zC}`))
        }
        di() {
          var CC;
          return "memory" !== this._instance.config.persistence && !0 !== (null === (CC = this._instance.persistence) || void 0 === CC ? void 0 : CC.hi) && Jy.At()
        }
        fi() {
          0 !== this.Rt.data.length && this.Rt.size !== this.pi && 943718.4 >= this.Rt.size && this.di() && (this.pi = this.Rt.size, Jy.$t(this.an, this.Rt))
        }
        Ln() {
          if (this.Ee || !this.di()) return;
          this.Ee = !0;
          const CC = Jy.Dt(this.an);
          Jy.Pt(this.an), Mw(CC) && pw(CC.data) && 0 !== CC.data.length && pw(CC.sizes) && CC.sizes.length === CC.data.length && fw(CC.size) && CC.sessionId === this.Xt && CC.windowId === this.je && (this.Rt.data.length > 0 || (this.Rt = CC))
        }
        Ye() {
          let CC = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          var FC;
          if (this.Nn(), this.ge) return this.Rt;
          if (this.ai()) return this.Rt.size > 943718.4 ? this.tn() : (CC && this.fi(), this.Rt);
          const zC = this.Rt;
          null === (FC = this.re) || void 0 === FC || FC.ensureSamplingDecision(this.sessionId);
          const wC = this.Ge(),
            cC = this.status;
          if (this.ui(cC), "buffering" === cC || "paused" === cC || "disabled" === cC || wC) return !CC || "active" !== cC && "sampled" !== cC || this.fi(), this.Gn(), this.Rt;
          if (this.Rt !== zC) return this.Rt;
          if (zC.data.length > 0) {
            var gC;
            const CC = this.oi();
            Dg(zC).forEach((FC => {
              try {
                var zC;
                null === (zC = this.Be) || void 0 === zC || zC.trackSize(FC.sessionId, FC.size), this.mi(IC(IC(IC(IC({
                  $snapshot_bytes: FC.size,
                  $snapshot_data: FC.data,
                  $session_id: FC.sessionId,
                  $window_id: FC.windowId,
                  $lib: fy.LIB_NAME,
                  $lib_version: fy.LIB_VERSION,
                  $snapshot_host: CC
                }, this.fe > 0 ? {
                  $sdk_debug_replay_throttled_mutations_dropped: this.fe
                } : {}), this.ve > 0 ? {
                  $sdk_debug_replay_oversized_mutations_dropped: this.ve
                } : {}), this.pe > 0 ? {
                  $sdk_debug_replay_oversized_mutation_bytes_dropped: this.pe
                } : {}), this.me > 0 ? {
                  $sdk_debug_replay_unstringifiable_events_dropped: this.me
                } : {}))
              } catch (CC) {
                ck.warn("could not capture snapshot chunk - skipping it", CC)
              }
            })), Nw(this.pi) || (Jy.Pt(this.an), this.pi = void 0), null === (gC = this.re) || void 0 === gC || gC.onFlushComplete()
          }
          return this.tn()
        }
        Jn(CC) {
          var FC;
          const zC = 2 + ((null === (FC = this.Rt) || void 0 === FC ? void 0 : FC.data.length) || 0),
            IC = CC.$session_id,
            wC = this.Rt.sessionId !== IC;
          if (wC || !0 !== this.de && !this.ge && this.Rt.size + CC.$snapshot_bytes + zC > 943718.4) {
            const FC = this.Xt;
            if (this.Rt = this.Ye(), this.Xt !== FC) return;
            wC && this.Rt.data.length > 0 && (this.Rt = this.tn()), this.Rt.sessionId = IC, this.Rt.windowId = CC.$window_id
          }
          this.ge && (this.be || this.Rt.size + CC.$snapshot_bytes + zC > 943718.4) ? this.be = !0 : (this.Rt.size += CC.$snapshot_bytes, this.Rt.data.push(CC.$snapshot_data), this.Rt.sizes.push(CC.$snapshot_bytes), !0 === this.de || this.ge || this.Gn())
        }
        mi(CC) {
          this._instance.capture("$snapshot", CC, {
            _url: this._instance.requestRouter.endpointFor("api", this.oe),
            _noTruncate: !0,
            _batchKey: "recordings",
            skip_client_rate_limiting: !0
          })
        }
        get Qe() {
          var CC, FC;
          const zC = null === (CC = this.Rt) || void 0 === CC ? void 0 : CC.data[(null === (FC = this.Rt) || void 0 === FC ? void 0 : FC.data.length) - 1];
          return zC ? zC.timestamp - this._sessionStartTimestamp : null
        }
        ii() {
          if (!this.Rt || 0 === this.Rt.data.length) return this.tn();
          let CC = -1;
          for (let FC = this.Rt.data.length - 1; FC >= 0; FC--)
            if (4 === this.Rt.data[FC].type) {
              CC = FC;
              break
            } return 0 > CC ? this.tn() : (this.Rt.data = this.Rt.data.slice(CC), this.Rt.sizes = this.Rt.sizes.slice(CC), this.Rt.size = this.Rt.sizes.reduce(((CC, FC) => CC + FC), 0), this.Rt)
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
        qt(CC, FC) {
          this._instance.register_for_session({
            [gg]: CC
          }), ck.info(CC.replace("_", " "), FC), "session_id_changed" !== CC && this.Vt("$recording_started", IC({
            reason: CC
          }, FC))
        }
        gi(CC) {
          var FC;
          return 3 === CC.type && -1 !== gk.indexOf(null === (FC = CC.data) || void 0 === FC ? void 0 : FC.source)
        }
        ri(CC) {
          const FC = this.gi(CC);
          FC || !0 === this.de || CC.timestamp - this.le > this.te && (this.de = !0, clearInterval(this.Tn), this.Vt("sessionIdle", {
            eventTimestamp: CC.timestamp,
            lastActivityTimestamp: this.le,
            threshold: this.te,
            bufferLength: this.Rt.data.length,
            bufferSize: this.Rt.size,
            sessionId: this.Xt,
            windowId: this.je
          }), this.Ye());
          const {
            windowId: zC,
            sessionId: IC
          } = this.Yt.checkAndGetSessionAndWindowId(!FC, CC.timestamp);
          let wC = !1;
          if (FC && (this.le = CC.timestamp, this.de)) {
            const FC = "unknown" === this.de;
            this.de = !1, FC || (this.Vt("sessionNoLongerIdle", {
              reason: "user activity",
              type: CC.type
            }), wC = !0)
          }
          const cC = this.Xt !== IC,
            gC = this.je !== zC;
          if (this.je = zC, this.Xt = IC, cC || gC) {
            const CC = cC && !1 !== this.de;
            CC && (this.de = "unknown"), this.He(CC)
          } else if (FC && this.Rn(), wC) {
            var yC;
            const CC = ["sampled", "active"].includes(this.status) || (null === (yC = this.re) || void 0 === yC ? void 0 : yC.hasPendingTriggers(this.sessionId));
            this.he > 0 && CC && this.jt(), this.kn(), this.Mn()
          }
        }
        ze() {
          var CC;
          null === (CC = this.re) || void 0 === CC || CC.clearConditionalRecordingPersistence()
        }
        get sdkDebugProperties() {
          var CC;
          return {
            $recording_status: this.status,
            $sdk_debug_replay_flush_hold_reason: this.Hn,
            $sdk_debug_replay_internal_buffer_length: this.Rt.data.length,
            $sdk_debug_replay_internal_buffer_size: this.Rt.size,
            $sdk_debug_session_start: this._sessionStartTimestamp,
            $sdk_debug_replay_flushed_size: null === (CC = this.Be) || void 0 === CC ? void 0 : CC.currentTrackedSize(this.sessionId),
            $sdk_debug_replay_rrweb_error: this.ke,
            [wg]: this.yi,
            [cg]: this._e
          }
        }
        get yi() {
          var CC, FC, zC;
          return !!this.se && (null === (CC = null === (FC = Gk()) || void 0 === FC || null === (zC = FC.isRecording) || void 0 === zC ? void 0 : zC.call(FC)) || void 0 === CC || CC)
        }
        Dn() {
          var CC;
          if (this.se) return;
          this._e = !0;
          const FC = {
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
            zC = this._instance.config.session_recording;
          for (const [vC, pC] of Object.entries(zC || {}))
            if (vC in FC)
              if ("maskInputOptions" === vC) FC.maskInputOptions = IC({
                password: !0
              }, pC);
              else if ("sampling" === vC) {
            const CC = null != pC ? pC : {},
              zC = {};
            Nw(CC.mousemove) || (zC.mousemove = CC.mousemove), Nw(CC.mouseInteraction) || (zC.mouseInteraction = CC.mouseInteraction), FC.sampling = zC
          } else FC[vC] = pC;
          var wC, cC, gC, yC;
          !0 === (null == zC ? void 0 : zC.captureJsonLd) && !0 !== FC.slimDOMOptions && "all" !== FC.slimDOMOptions && (FC.slimDOMOptions = IC(IC({}, FC.slimDOMOptions), {}, {
            script: !0
          })), this.dn && this.dn.enabled && (FC.recordCanvas = !0, FC.sampling = IC(IC({}, FC.sampling), {}, {
            canvas: this.dn.fps
          }), FC.dataURLOptions = {
            type: "image/webp",
            quality: this.dn.quality
          }, FC.canvasResolutionScale = this.cn, FC.canvasMasking = {
            configured: () => {
              var CC;
              return nw(null === (CC = this._instance.config.session_recording) || void 0 === CC || null === (CC = CC.canvasCapture) || void 0 === CC ? void 0 : CC.maskRegionsFn)
            },
            regionsFn: CC => {
              var FC;
              const zC = null === (FC = this._instance.config.session_recording) || void 0 === FC || null === (FC = FC.canvasCapture) || void 0 === FC ? void 0 : FC.maskRegionsFn;
              if (nw(zC)) try {
                var IC;
                return null !== (IC = zC(CC)) && void 0 !== IC ? IC : null
              } catch (CC) {
                return this.Ie || (this.Ie = !0, ck.warn("canvasCapture.maskRegionsFn threw, canvas frames will be skipped", CC)), null
              }
            }
          }), this.ln && (FC.maskAllInputs = null === (wC = this.ln.maskAllInputs) || void 0 === wC || wC, FC.maskTextSelector = null !== (cC = this.ln.maskTextSelector) && void 0 !== cC ? cC : void 0, FC.blockSelector = null !== (gC = this.ln.blockSelector) && void 0 !== gC ? gC : void 0, FC.maskAllElementAttributes = null !== (yC = this.ln.maskAllElementAttributes) && void 0 !== yC && yC), FC.maskAllElementAttributes && FC.maskAttributeFn && (FC.maskAttributeFn = void 0, this.Ce || (this.Ce = !0, ck.warn('`maskAllElementAttributes` and `maskAttributeFn` are mutually exclusive, and `maskAttributeFn` is being ignored. Remove one of the two. Note that `maskAllElementAttributes` can also come from your project\'s "Privacy and masking" settings. See https://posthog.com/docs/session-replay/privacy'))), this.un();
          const kC = Gk();
          if (!kC) return void ck.error("_startRecorder was called but rrwebRecord is not available. This indicates something has gone wrong.");
          this.Bn = null !== (CC = this.Bn) && void 0 !== CC ? CC : new iy(kC, {
            refillRate: this._instance.config.session_recording.__mutationThrottlerRefillRate,
            bucketSize: this._instance.config.session_recording.__mutationThrottlerBucketSize,
            onBlockedNode: (CC, FC) => {
              const zC = `Too many mutations on node '${CC}'. Rate limiting. This could be due to SVG animations or something similar`;
              ck.info(zC, {
                node: FC
              }), this.log("[SessionRecording] " + zC, "warn")
            },
            onDroppedAttributeMutations: CC => this.fe += CC,
            bytesRefillRate: this._instance.config.session_recording.__mutationBytesRefillRate,
            bytesBucketSize: this._instance.config.session_recording.__mutationBytesBucketSize,
            resyncIntervalMs: this.In,
            onDroppedOversizedMutation: CC => {
              0 === this.ve && this.log("[SessionRecording] Dropped an oversized DOM mutation to keep the recording playable. The recording will resync with a full snapshot.", "warn"), this.ve += 1, this.pe += CC
            },
            requestFullSnapshot: () => this.jt()
          });
          const GC = this.vn();
          if (this.se = kC(IC(IC({
              emit: CC => {
                this.onRRwebEmit(CC)
              },
              plugins: GC,
              errorHandler: (CC, FC) => "rrweb" === FC && (this.Me || (this.Me = !0, ck.error("rrweb internal error - recording will continue but may be incomplete", CC)), !0)
            }, FC), {}, {
              recordAfter: "DOMContentLoaded"
            })), !this.se) return this.ke = !0, void ck.error("rrweb failed to start - Loss of recording data is possible. Check the browser console for rrweb errors.");
          this.ke = !1, !0 === (null == zC ? void 0 : zC.captureJsonLd) && Iw && (null == Fw ? void 0 : Fw.MutationObserver) && !this._n && (this._n = function(CC, FC, zC) {
            const IC = new WeakMap,
              wC = zC.getCaptureState || (() => !0);
            let cC = Qy;
            const gC = function(CC, FC) {
                const zC = FC.attributeFilter;
                return FC.maskAllElementAttributes || FC.maskAttributeFn || (null == zC ? void 0 : zC.length) && !zC.includes("id") ? qy : zC => {
                  const IC = CC.getElementById(zC);
                  return !!IC && "SCRIPT" !== IC.nodeName && (!FC.isRecordedElement || FC.isRecordedElement(IC)) && !zk(IC, FC.blockClass, FC.blockSelector)
                }
              }(CC, zC),
              yC = FC => {
                try {
                  const yC = wC();
                  if (!cC || !1 === yC || !FC.isConnected || FC.ownerDocument !== CC || function(CC, FC) {
                      return zk(CC, FC.blockClass, FC.blockSelector) || zk(CC, FC.maskTextClass, FC.maskTextSelector)
                    }(FC, zC)) return;
                  const kC = function(CC) {
                    let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : qy,
                      zC = arguments.length > 2 ? arguments[2] : void 0;
                    if (!CC || CC.length > Qy) return null;
                    try {
                      const IC = JSON.parse(CC),
                        wC = {
                          maskUrl: zC,
                          remainingNodes: 2048,
                          exceeded: !1
                        },
                        cC = pw(IC) ? IC.map((CC => oy(CC, FC, wC))) : oy(IC, FC, wC);
                      if (wC.exceeded || tw(cC) || pw(cC) && (!cC.length || cC.some(tw))) return null;
                      const gC = JSON.stringify(cC);
                      return gC.length > 2e4 ? null : [cC, gC]
                    } catch (CC) {
                      return null
                    }
                  }(FC.text, gC, zC.maskUrl);
                  if (!kC) return void IC.delete(FC);
                  const [GC, vC] = kC;
                  if (tw(yC)) return void IC.set(FC, vC);
                  if (IC.get(FC) !== vC) {
                    if (vC.length > cC) return void(cC = 0);
                    zC.emit(GC) && (IC.set(FC, vC), cC -= vC.length)
                  }
                } catch (CC) {
                  return
                }
              };
            try {
              const zC = new FC((CC => {
                try {
                  if (!cC || !1 === wC()) return;
                  const FC = CC => {
                    for (const FC of Ik(CC)) yC(FC)
                  };
                  for (const zC of CC)
                    if ("childList" === zC.type) Ck(zC.target) && yC(zC.target), zC.addedNodes.forEach(FC);
                    else if ("characterData" === zC.type) {
                    const CC = zC.target.parentNode;
                    CC && Ck(CC) && yC(CC)
                  } else "attributes" === zC.type && Ck(zC.target) && yC(zC.target)
                } catch (CC) {
                  return
                }
              }));
              return zC.observe(CC, {
                attributes: !0,
                attributeFilter: ["type"],
                characterData: !0,
                childList: !0,
                subtree: !0
              }), {
                scan() {
                  let FC = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
                  cC && !1 !== wC() && Ik(CC.documentElement).forEach((CC => {
                    FC && IC.delete(CC), yC(CC)
                  }))
                },
                stop: () => zC.disconnect()
              }
            } catch (CC) {
              return {
                scan() {},
                stop() {}
              }
            }
          }(Iw, Fw.MutationObserver, {
            maskUrl: CC => this.mn(CC),
            attributeFilter: FC.attributeFilter,
            blockClass: FC.blockClass,
            blockSelector: FC.blockSelector,
            isRecordedElement: CC => kC.mirror.getId(CC) > 0,
            maskAllElementAttributes: FC.maskAllElementAttributes,
            maskAttributeFn: FC.maskAttributeFn,
            maskTextClass: FC.maskTextClass,
            maskTextSelector: FC.maskTextSelector,
            getCaptureState: () => {
              var CC;
              return !0 !== (null === (CC = this._instance.config.session_recording) || void 0 === CC ? void 0 : CC.captureJsonLd) || this.Y.urlBlocked || this.Y.isCurrentUrlBlocked() ? null : this.bn()
            },
            emit: CC => this.wn(CC)
          }), this.Y.isCurrentUrlBlocked() && this._n.scan()), this.le = Date.now(), this.de = Uw(this.de) ? this.de : "unknown", this.tryAddCustomEvent("$remote_config_received", this.ne), this.Vt("$session_options", {
            sessionRecordingOptions: FC,
            activePlugins: GC.map((CC => null == CC ? void 0 : CC.name))
          }), this.Vt("$posthog_config", {
            config: this._instance.config
          })
        }
        tryAddCustomEvent(CC, FC) {
          return this.Vt(CC, FC)
        }
      };
      yw.__PosthogExtensions__ = yw.__PosthogExtensions__ || {}, yw.__PosthogExtensions__.rrwebPlugins = {
        getRecordConsolePlugin: CC => ({
          name: "rrweb/console@1",
          observer: Cw,
          options: CC
        }),
        getRecordNetworkPlugin: CC => ({
          name: "rrweb/network@1",
          observer: Tc,
          options: CC
        })
      }, yw.__PosthogExtensions__.rrweb = {
        record: dI,
        version: "v2",
        wasMaxDepthReached: () => zz,
        resetMaxDepthState() {
          zz = !1, Fz = !1
        },
        getLastSnapshotCost: () => TC,
        getMutationCost: () => IC({}, lC),
        getDeferredStylesheetStats: () => IC({}, eC),
        getDiscardedDurationSamples: () => ZC,
        getObserverInitFailures: () => rz.size ? Array.from(rz) : void 0,
        resetSnapshotCostState() {
          uC = 0, qC = 0, dC = 0, xC = 0, ZC = 0, hC = {
            durationMs: 0,
            stylesheetMs: 0,
            nodeCount: 0,
            cssRuleCount: 0,
            nonDeferrableCssRuleCount: 0,
            deferredStylesheetCount: 0
          }, TC = null, BC = null, XC = [], mC = 0, LC = 0, lC = {
            slowestBatchMs: 0
          }, eC = {
            deferredCount: 0,
            failedCount: 0,
            abandonedCount: 0,
            totalMs: 0,
            slowestSliceMs: 0
          }
        }
      }, yw.__PosthogExtensions__.initSessionRecording = (CC, FC) => new Ek(CC, FC)
    }()
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);