export const id = 73;
export const ids = [73];
export const modules = {
  43627: () => {
    ! function() {
      function DD(ED) {
        return (DD = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(DD) {
          return typeof DD
        } : function(DD) {
          return DD && "function" == typeof Symbol && DD.constructor === Symbol && DD !== Symbol.prototype ? "symbol" : typeof DD
        })(ED)
      }

      function ED(ED, aD, cD) {
        return (aD = function(ED) {
          var aD = function(ED) {
            if ("object" != DD(ED) || !ED) return ED;
            var aD = ED[Symbol.toPrimitive];
            if (void 0 !== aD) {
              var cD = aD.call(ED, "string");
              if ("object" != DD(cD)) return cD;
              throw new TypeError("@@toPrimitive must return a primitive value.")
            }
            return String(ED)
          }(ED);
          return "symbol" == DD(aD) ? aD : aD + ""
        }(aD)) in ED ? Object.defineProperty(ED, aD, {
          value: cD,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : ED[aD] = cD, ED
      }

      function aD(DD, ED) {
        var aD = Object.keys(DD);
        if (Object.getOwnPropertySymbols) {
          var cD = Object.getOwnPropertySymbols(DD);
          ED && (cD = cD.filter((function(ED) {
            return Object.getOwnPropertyDescriptor(DD, ED).enumerable
          }))), aD.push.apply(aD, cD)
        }
        return aD
      }

      function cD(DD) {
        for (var cD = 1; arguments.length > cD; cD++) {
          var mD = null != arguments[cD] ? arguments[cD] : {};
          cD % 2 ? aD(Object(mD), !0).forEach((function(aD) {
            ED(DD, aD, mD[aD])
          })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(DD, Object.getOwnPropertyDescriptors(mD)) : aD(Object(mD)).forEach((function(ED) {
            Object.defineProperty(DD, ED, Object.getOwnPropertyDescriptor(mD, ED))
          }))
        }
        return DD
      }

      function mD(DD, ED, aD, cD, mD, kD, TD) {
        try {
          var vD = DD[kD](TD),
            nD = vD.value
        } catch (DD) {
          return void aD(DD)
        }
        vD.done ? ED(nD) : Promise.resolve(nD).then(cD, mD)
      }

      function kD(DD) {
        return function() {
          var ED = this,
            aD = arguments;
          return new Promise((function(cD, kD) {
            var TD = DD.apply(ED, aD);

            function vD(DD) {
              mD(TD, cD, kD, vD, nD, "next", DD)
            }

            function nD(DD) {
              mD(TD, cD, kD, vD, nD, "throw", DD)
            }
            vD(void 0)
          }))
        }
      }
      const TD = ["type"];
      var vD = function(DD) {
          return DD[DD.DomContentLoaded = 0] = "DomContentLoaded", DD[DD.Load = 1] = "Load", DD[DD.FullSnapshot = 2] = "FullSnapshot", DD[DD.IncrementalSnapshot = 3] = "IncrementalSnapshot", DD[DD.Meta = 4] = "Meta", DD[DD.Custom = 5] = "Custom", DD[DD.Plugin = 6] = "Plugin", DD
        }({}),
        nD = function(DD) {
          return DD[DD.Mutation = 0] = "Mutation", DD[DD.MouseMove = 1] = "MouseMove", DD[DD.MouseInteraction = 2] = "MouseInteraction", DD[DD.Scroll = 3] = "Scroll", DD[DD.ViewportResize = 4] = "ViewportResize", DD[DD.Input = 5] = "Input", DD[DD.TouchMove = 6] = "TouchMove", DD[DD.MediaInteraction = 7] = "MediaInteraction", DD[DD.StyleSheetRule = 8] = "StyleSheetRule", DD[DD.CanvasMutation = 9] = "CanvasMutation", DD[DD.Font = 10] = "Font", DD[DD.Log = 11] = "Log", DD[DD.Drag = 12] = "Drag", DD[DD.StyleDeclaration = 13] = "StyleDeclaration", DD[DD.Selection = 14] = "Selection", DD[DD.AdoptedStyleSheet = 15] = "AdoptedStyleSheet", DD[DD.CustomElement = 16] = "CustomElement", DD
        }({}),
        sD = function(DD) {
          return DD[DD.MouseUp = 0] = "MouseUp", DD[DD.MouseDown = 1] = "MouseDown", DD[DD.Click = 2] = "Click", DD[DD.ContextMenu = 3] = "ContextMenu", DD[DD.DblClick = 4] = "DblClick", DD[DD.Focus = 5] = "Focus", DD[DD.Blur = 6] = "Blur", DD[DD.TouchStart = 7] = "TouchStart", DD[DD.TouchMove_Departed = 8] = "TouchMove_Departed", DD[DD.TouchEnd = 9] = "TouchEnd", DD[DD.TouchCancel = 10] = "TouchCancel", DD
        }({}),
        ID = function(DD) {
          return DD[DD.Mouse = 0] = "Mouse", DD[DD.Pen = 1] = "Pen", DD[DD.Touch = 2] = "Touch", DD
        }({}),
        uD = function(DD) {
          return DD[DD["2D"] = 0] = "2D", DD[DD.WebGL = 1] = "WebGL", DD[DD.WebGL2 = 2] = "WebGL2", DD
        }({}),
        yD = function(DD) {
          return DD[DD.Play = 0] = "Play", DD[DD.Pause = 1] = "Pause", DD[DD.Seeked = 2] = "Seeked", DD[DD.VolumeChange = 3] = "VolumeChange", DD[DD.RateChange = 4] = "RateChange", DD
        }({}),
        SD = function(DD) {
          return DD[DD.Document = 0] = "Document", DD[DD.DocumentType = 1] = "DocumentType", DD[DD.Element = 2] = "Element", DD[DD.Text = 3] = "Text", DD[DD.CDATA = 4] = "CDATA", DD[DD.Comment = 5] = "Comment", DD
        }({});

      function CD(DD, ED) {
        return -1 !== DD.indexOf(ED)
      }
      "Mobile".toLowerCase(), "Tablet".toLowerCase(), new RegExp("Xbox", "i"), new RegExp("Nintendo", "i"), new RegExp("PlayStation", "i"), new RegExp("Windows", "i"), Date, Date, new RegExp(/[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi.source, "i");
      var FD = /[a-z][a-z0-9+.-]{0,63}:\/\//i;
      new RegExp(`^${FD.source}`, "i"), new RegExp(FD.source, "gi"), "0".repeat(32), "0".repeat(16);
      var jD = {
          Node: ["childNodes", "parentNode", "parentElement", "textContent"],
          ShadowRoot: ["host", "styleSheets"],
          Element: ["shadowRoot"],
          MutationObserver: []
        },
        VD = {
          Node: ["contains", "getRootNode"],
          ShadowRoot: ["getSelection"],
          Element: ["querySelector", "querySelectorAll"],
          MutationObserver: ["constructor"]
        },
        eD = {};

      function bD(DD) {
        if (eD[DD]) return eD[DD];
        const ED = function(DD) {
            var ED, aD;
            const cD = null === (ED = globalThis) || void 0 === ED || null === (ED = ED.Zone) || void 0 === ED || null === (aD = ED.__symbol__) || void 0 === aD ? void 0 : aD.call(ED, DD);
            return cD && globalThis[cD] ? globalThis[cD] : void 0
          }(DD) || globalThis[DD],
          aD = ED.prototype,
          cD = DD in jD ? jD[DD] : void 0,
          mD = Boolean(cD && cD.every((DD => {
            var ED;
            return Boolean(null === (ED = Object.getOwnPropertyDescriptor(aD, DD)) || void 0 === ED || null === (ED = ED.get) || void 0 === ED ? void 0 : ED.toString().includes("[native code]"))
          }))),
          kD = DD in VD ? VD[DD] : void 0,
          TD = Boolean(kD && kD.every((DD => {
            var ED;
            return "function" == typeof aD[DD] && (null === (ED = aD[DD]) || void 0 === ED ? void 0 : ED.toString().includes("[native code]"))
          })));
        if (mD && TD) return eD[DD] = ED.prototype, ED.prototype;
        const vD = document.createElement("iframe");
        vD.style.display = "none";
        let nD = !1;
        try {
          document.body.appendChild(vD);
          const cD = vD.contentWindow;
          if (!cD) return ED.prototype;
          const mD = cD[DD].prototype;
          return mD ? (CD(sD = navigator.userAgent, "AppleWebKit") && !CD(sD, "Chrome") && (vD.classList.add("rr-block", "ph-no-capture"), vD.setAttribute("__rrwebUntaintedPrototype", DD), nD = !0), eD[DD] = mD) : aD
        } catch (DD) {
          return aD
        } finally {
          !nD && vD.parentNode && document.body.removeChild(vD)
        }
        var sD
      }
      var WD = Object.create(null);

      function wD(DD, ED, aD) {
        var cD;
        const mD = WD[DD],
          kD = mD[aD];
        if (kD) return kD.call(ED);
        const TD = bD(DD),
          vD = null === (cD = Object.getOwnPropertyDescriptor(TD, aD)) || void 0 === cD ? void 0 : cD.get;
        return vD ? (mD[aD] = vD, vD.call(ED)) : ED[aD]
      }
      WD.Node = Object.create(null), WD.ShadowRoot = Object.create(null), WD.MutationObserver = Object.create(null), WD.Element = Object.create(null);
      var MD, AD = {};

      function PD(DD, ED, aD) {
        const cD = `${DD}.${String(aD)}`;
        if (AD[cD]) return AD[cD].bind(ED);
        const mD = bD(DD)[aD];
        return "function" != typeof mD ? ED[aD] : (AD[cD] = mD, mD.bind(ED))
      }

      function ND() {
        return bD("MutationObserver").constructor
      }

      function GD(DD, ED, aD) {
        try {
          if (!(ED in DD)) return () => {};
          const cD = DD[ED],
            mD = {
              next: cD
            },
            kD = aD((function() {
              for (var DD = arguments.length, ED = new Array(DD), aD = 0; aD < DD; aD++) ED[aD] = arguments[aD];
              return mD.next.apply(this, ED)
            }));
          return "function" == typeof kD && (kD.prototype = kD.prototype || {}, Object.defineProperties(kD, {
            __rrweb_original__: {
              enumerable: !1,
              value: cD
            },
            __rrweb_layer__: {
              enumerable: !1,
              value: mD
            }
          })), DD[ED] = kD, () => {
            if (DD[ED] === kD) return void(DD[ED] = mD.next);
            const aD = DD => {
              var ED;
              return "function" == typeof DD ? null !== (ED = DD.__rrweb_layer__) && void 0 !== ED ? ED : DD.__posthog_layer__ : void 0
            };
            let cD = DD[ED],
              TD = aD(cD);
            for (; TD;) {
              if (TD.next === kD) return void(TD.next = mD.next);
              cD = TD.next, TD = aD(cD)
            }
          }
        } catch (DD) {
          return () => {}
        }
      }
      var tD = {
        childNodes: DD => wD("Node", DD, "childNodes"),
        parentNode: DD => wD("Node", DD, "parentNode"),
        parentElement: DD => wD("Node", DD, "parentElement"),
        textContent: DD => wD("Node", DD, "textContent"),
        isConnected(DD) {
          if (void 0 === MD) {
            var ED;
            const DD = null === (ED = Object.getOwnPropertyDescriptor(bD("Node"), "isConnected")) || void 0 === ED ? void 0 : ED.get;
            MD = (null == DD ? void 0 : DD.toString().includes("[native code]")) ? DD : null
          }
          return null == MD ? void 0 : MD.call(DD)
        },
        contains: (DD, ED) => PD("Node", DD, "contains")(ED),
        getRootNode: DD => PD("Node", DD, "getRootNode")(),
        host: DD => DD && "host" in DD ? wD("ShadowRoot", DD, "host") : null,
        styleSheets: DD => DD.styleSheets,
        shadowRoot: DD => DD && "shadowRoot" in DD ? wD("Element", DD, "shadowRoot") : null,
        querySelector: (DD, ED) => PD("Element", DD, "querySelector")(ED),
        querySelectorAll: (DD, ED) => PD("Element", DD, "querySelectorAll")(ED),
        mutationObserver: ND,
        patch: GD
      };

      function KD() {
        try {
          if ("undefined" != typeof performance && performance.now) return performance.now()
        } catch (DD) {}
        return Date.now()
      }
      var HD = 0,
        QD = 0;

      function rD() {
        HD += 1
      }

      function qD() {
        return HD
      }

      function BD(DD, ED) {
        return (ED !== HD || DD > 6e4) && (QD += 1, !0)
      }
      var JD = 0,
        RD = 0,
        XD = 0,
        oD = {
          durationMs: 0,
          stylesheetMs: 0,
          nodeCount: 0,
          cssRuleCount: 0,
          nonDeferrableCssRuleCount: 0,
          deferredStylesheetCount: 0
        },
        LD = null,
        xD = null,
        iD = [],
        zD = 0,
        fD = 0,
        lD = {
          slowestBatchMs: 0
        },
        hD = {
          deferredCount: 0,
          failedCount: 0,
          abandonedCount: 0,
          totalMs: 0,
          slowestSliceMs: 0
        };

      function YD(DD) {
        var ED;
        (JD += 1) > 1 || (oD = {
          durationMs: 0,
          stylesheetMs: 0,
          nodeCount: 0,
          cssRuleCount: 0,
          nonDeferrableCssRuleCount: 0,
          deferredStylesheetCount: 0
        }, iD = [], zD = 0, xD = (ED = DD) && ED > 0 ? ED : null, RD = KD(), XD = HD)
      }

      function UD() {
        return 0 === JD ? LD || {
          durationMs: 0,
          stylesheetMs: 0,
          nodeCount: 0,
          cssRuleCount: 0,
          nonDeferrableCssRuleCount: 0,
          deferredStylesheetCount: 0
        } : (JD -= 1) > 0 ? oD : (oD.durationMs = KD() - RD, oD.deferredStylesheetCount = zD, hD.deferredCount += zD, xD = null, BD(oD.durationMs, XD) ? oD : LD = oD)
      }

      function pD(DD, ED, aD) {
        let cD = DD.length;
        if (aD >= 32) return cD;
        for (let mD = 0; DD.length > mD; mD++) {
          const kD = DD[mD];
          try {
            const DD = kD.cssRules;
            if (DD && DD.length) cD += pD(DD, ED, aD + 1);
            else if (ED && kD.styleSheet) {
              const DD = kD.styleSheet;
              if (!ED.has(DD)) {
                ED.add(DD);
                const mD = DD.rules || DD.cssRules;
                mD && (cD += pD(mD, ED, aD + 1))
              }
            }
          } catch (DD) {}
        }
        return cD
      }

      function gD(DD) {
        if (0 === JD) return;
        const ED = pD(DD, null, 0);
        oD.cssRuleCount += ED, fD > 0 && (oD.nonDeferrableCssRuleCount += ED)
      }

      function ZD(DD) {
        fD += 1;
        try {
          return DD()
        } finally {
          fD -= 1
        }
      }

      function OD(DD) {
        JD > 0 && (oD.stylesheetMs += DD)
      }

      function dD(DD) {
        if (0 === JD || null === xD) return !1;
        const ED = oD.cssRuleCount - oD.nonDeferrableCssRuleCount;
        return ED >= xD || ED + function(DD) {
          try {
            const ED = DD && (DD.rules || DD.cssRules);
            if (!ED) return 0;
            const aD = new WeakSet;
            return aD.add(DD), pD(ED, aD, 0)
          } catch (DD) {
            return 0
          }
        }(DD) > xD
      }

      function DE() {
        const DD = iD;
        return iD = [], DD
      }

      function EE() {
        hD.failedCount += 1
      }

      function aE(DD) {
        DD > 0 && (hD.abandonedCount += DD)
      }

      function cE(DD) {
        return cE = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(DD) {
          return typeof DD
        } : function(DD) {
          return DD && "function" == typeof Symbol && DD.constructor === Symbol && DD !== Symbol.prototype ? "symbol" : typeof DD
        }, cE(DD)
      }

      function mE(DD, ED, aD) {
        return (ED = function(DD) {
          var ED = function(DD) {
            if ("object" != cE(DD) || !DD) return DD;
            var ED = DD[Symbol.toPrimitive];
            if (void 0 !== ED) {
              var aD = ED.call(DD, "string");
              if ("object" != cE(aD)) return aD;
              throw new TypeError("@@toPrimitive must return a primitive value.")
            }
            return String(DD)
          }(DD);
          return "symbol" == cE(ED) ? ED : ED + ""
        }(ED)) in DD ? Object.defineProperty(DD, ED, {
          value: aD,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : DD[ED] = aD, DD
      }

      function kE(DD) {
        return DD.nodeType === DD.ELEMENT_NODE
      }

      function TE(DD) {
        const ED = DD && "host" in DD && "mode" in DD && tD.host(DD) || null;
        return Boolean(ED && "shadowRoot" in ED && tD.shadowRoot(ED) === DD)
      }

      function vE(DD) {
        return "[object ShadowRoot]" === {}.toString.call(DD)
      }

      function nE(DD) {
        return DD.includes(" background-clip: text;") && !DD.includes(" -webkit-background-clip: text;") && (DD = DD.replace(/\sbackground-clip:\s*text;/g, " -webkit-background-clip: text; background-clip: text;")), DD
      }

      function sE(DD) {
        const {
          cssText: ED
        } = DD;
        if (3 > ED.split('"').length) return ED;
        const aD = ["@import", `url(${JSON.stringify(DD.href)})`];
        return "" === DD.layerName ? aD.push("layer") : DD.layerName && aD.push(`layer(${DD.layerName})`), DD.supportsText && aD.push(`supports(${DD.supportsText})`), DD.media.length && aD.push(DD.media.mediaText), aD.join(" ") + ";"
      }
      var IE = 0;

      function uE(DD) {
        const ED = 0 === IE,
          aD = ED ? KD() : 0;
        IE += 1;
        try {
          const ED = DD.rules || DD.cssRules;
          if (!ED) return null;
          gD(ED);
          let aD = DD.href;
          return !aD && DD.ownerNode && (aD = DD.ownerNode.baseURI), nE(Array.from(ED, (DD => yE(DD, aD))).join(""))
        } catch (DD) {
          return null
        } finally {
          IE -= 1, ED && OD(KD() - aD)
        }
      }

      function yE(DD, ED) {
        if (CE(DD)) {
          let ED;
          try {
            ED = uE(DD.styleSheet) || sE(DD)
          } catch (aD) {
            ED = DD.cssText
          }
          try {
            var aD;
            if (ED && (null === (aD = DD.styleSheet) || void 0 === aD ? void 0 : aD.href)) return HE(ED, DD.styleSheet.href)
          } catch (DD) {}
          return ED
        } {
          let aD = DD.cssText;
          return FE(DD) && DD.selectorText.includes(":") && (aD = SE(aD)), ED ? HE(aD, ED) : aD
        }
      }

      function SE(DD) {
        return DD.replace(/(\[(?:[\w-]+)[^\\])(:(?:[\w-]+)\])/gm, "$1\\$2")
      }

      function CE(DD) {
        return "styleSheet" in DD
      }

      function FE(DD) {
        return "selectorText" in DD
      }
      var jE = /^-?[A-Za-z_][\w-]*$/,
        VE = /^-?[A-Za-z_][\w-]*(\.-?[A-Za-z_][\w-]*)*$/;
      var eE = class {
        constructor() {
          mE(this, "idNodeMap", new Map), mE(this, "nodeMetaMap", new WeakMap)
        }
        getId(DD) {
          var ED, aD;
          return DD && null !== (ED = null === (aD = this.getMeta(DD)) || void 0 === aD ? void 0 : aD.id) && void 0 !== ED ? ED : -1
        }
        getNode(DD) {
          return this.idNodeMap.get(DD) || null
        }
        getIds() {
          return Array.from(this.idNodeMap.keys())
        }
        getMeta(DD) {
          return this.nodeMetaMap.get(DD) || null
        }
        removeNodeFromMap(DD) {
          const ED = this.getId(DD);
          if (this.idNodeMap.delete(ED), DD.childNodes && DD.childNodes.forEach((DD => this.removeNodeFromMap(DD))), kE(DD)) {
            const ED = tD.shadowRoot(DD);
            ED && this.removeNodeFromMap(ED), "IFRAME" === DD.nodeName && DD.contentDocument && this.removeNodeFromMap(DD.contentDocument)
          }
        }
        has(DD) {
          return this.idNodeMap.has(DD)
        }
        hasNode(DD) {
          return this.nodeMetaMap.has(DD)
        }
        add(DD, ED) {
          this.idNodeMap.set(ED.id, DD), this.nodeMetaMap.set(DD, ED)
        }
        replace(DD, ED) {
          const aD = this.getNode(DD);
          if (aD) {
            const DD = this.nodeMetaMap.get(aD);
            DD && this.nodeMetaMap.set(ED, DD)
          }
          this.idNodeMap.set(DD, ED)
        }
        reset() {
          this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
        }
      };

      function bE(DD) {
        let {
          element: ED,
          maskInputOptions: aD,
          tagName: cD,
          type: mD,
          value: kD,
          maskInputFn: TD
        } = DD, vD = kD || "";
        const nD = mD && WE(mD);
        return (aD[cD.toLowerCase()] || nD && aD[nD]) && (vD = TD ? TD(vD, ED) : "*".repeat(vD.length)), vD
      }

      function WE(DD) {
        return DD.toLowerCase()
      }
      var wE = new Set(["rr_width", "rr_height", "rr_left", "rr_top", "rr_position", "rr_transform", "rr_display", "rr_scrollleft", "rr_scrolltop", "rr_mediastate", "rr_open_mode"]);

      function ME(DD) {
        let {
          element: ED,
          name: aD,
          value: cD,
          maskAllElementAttributes: mD,
          maskAttributeFn: kD,
          isGenerated: TD = !1
        } = DD;
        return cD ? mD ? TD && wE.has(WE(aD)) ? cD : "*".repeat(cD.length) : kD ? kD(aD, cD, ED) : cD : cD
      }
      var AE = "__rrweb_original__";

      function PE(DD) {
        try {
          const ED = DD.type;
          return DD.hasAttribute("data-rr-is-password") ? "password" : ED ? WE(ED) : null
        } catch (DD) {
          return null
        }
      }
      var NE = /url\((?:(')([^']*)'|(")(.*?)"|([^)]*))\)/gm,
        GE = /^(?:[a-z+]+:)?\/\//i,
        tE = /^www\..*/i,
        KE = /^(data:)([^,]*),(.*)/i;

      function HE(DD, ED) {
        return (DD || "").replace(NE, ((DD, aD, cD, mD, kD, TD) => {
          const vD = cD || kD || TD,
            nD = aD || mD || "";
          if (!vD) return DD;
          if (GE.test(vD) || tE.test(vD)) return `url(${nD}${vD}${nD})`;
          if (KE.test(vD)) return `url(${nD}${vD}${nD})`;
          if ("/" === vD[0]) return `url(${nD}${function(DD){let ED="";return ED=DD.indexOf("//")>-1?DD.split("/").slice(0,3).join("/"):DD.split("/")[0],ED=ED.split("?")[0],ED}(ED)+vD}${nD})`;
          const sD = ED.split("/"),
            ID = vD.split("/");
          sD.pop();
          for (const ED of ID) "." !== ED && (".." === ED ? sD.pop() : sD.push(ED));
          return `url(${nD}${sD.join("/")}${nD})`
        }))
      }
      var QE, rE, qE = new Map,
        BE = 1,
        JE = new RegExp("[^a-z0-9-_:]");

      function RE() {
        return BE++
      }
      var XE = !1,
        oE = /^[^ \t\n\r\u000c]+/,
        LE = /^[, \t\n\r\u000c]+/,
        xE = new WeakMap;

      function iE(DD, ED) {
        return ED && "" !== ED.trim() ? zE(DD, ED) : ED
      }

      function zE(DD, ED) {
        let aD = xE.get(DD);
        if (aD || (aD = DD.createElement("a"), xE.set(DD, aD)), ED) {
          if (ED.startsWith("blob:") || ED.startsWith("data:")) return ED
        } else ED = "";
        return aD.setAttribute("href", ED), aD.href
      }

      function fE(DD, ED) {
        return (null == ED ? void 0 : ED.maxBase64ImageLength) ? function(DD, ED) {
          return ED && DD.length > ED ? "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPgogIDxkZWZzPgogICAgPHBhdHRlcm4gaWQ9InN0cmlwZXMiIHBhdHRlcm5Vbml0cz0idXNlclNwYWNlT25Vc2UiIHdpZHRoPSIxNiIgaGVpZ2h0PSIxNiI+CiAgICAgIDxyZWN0IHdpZHRoPSIxNiIgaGVpZ2h0PSIxNiIgZmlsbD0iYmxhY2siLz4KICAgICAgPHBhdGggZD0iTTggMEgxNkwwIDE2VjhMOCAwWiIgZmlsbD0iIzJEMkQyRCIvPgogICAgICA8cGF0aCBkPSJNMTYgOFYxNkg4TDE2IDhaIiBmaWxsPSIjMkQyRDJEIi8+CiAgICA8L3BhdHRlcm4+CiAgPC9kZWZzPgogIDxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjc3RyaXBlcykiLz4KPC9zdmc+Cg==" : DD
        }(DD, ED.maxBase64ImageLength) : DD
      }

      function lE(DD, ED, aD, cD, mD, kD) {
        if (!cD) return cD;
        if ("src" === aD || "href" === aD && ("use" !== ED || "#" !== cD[0])) {
          if ("link" === ED && mD) {
            var TD;
            const DD = null === (TD = mD.sheet) || void 0 === TD ? void 0 : TD.href;
            if (DD) return DD
          }
          const aD = iE(DD, cD);
          if (aD.startsWith("data:")) {
            if ("img" === ED && mD) {
              let DD = aD;
              return ((null == kD ? void 0 : kD.type) || void 0 !== (null == kD ? void 0 : kD.quality)) && (DD = function(DD, ED, aD, cD) {
                if (1e5 > ED.length) return ED;
                if (!DD.complete || 0 === DD.naturalWidth) return ED;
                if (DD.naturalWidth > 4096 || DD.naturalHeight > 4096) return ED;
                const mD = qE.get(ED);
                if (mD && mD.type === aD && mD.quality === cD) return mD.result;
                try {
                  const mD = document.createElement("canvas");
                  mD.width = DD.naturalWidth, mD.height = DD.naturalHeight;
                  const kD = mD.getContext("2d");
                  if (!kD) return ED;
                  kD.drawImage(DD, 0, 0);
                  const TD = mD.toDataURL(aD || "image/webp", null != cD ? cD : .4),
                    vD = ED.length > TD.length ? TD : ED;
                  if (qE.size >= 10) {
                    const DD = qE.keys().next().value;
                    void 0 !== DD && qE.delete(DD)
                  }
                  return qE.set(ED, {
                    type: aD,
                    quality: cD,
                    result: vD
                  }), vD
                } catch (DD) {
                  return ED
                }
              }(mD, aD, kD.type, kD.quality)), fE(DD, kD)
            }
            if ("image" === ED) return fE(aD, kD)
          }
          return aD
        }
        if ("xlink:href" === aD && "#" !== cD[0]) {
          const aD = iE(DD, cD);
          return "image" === ED && aD.startsWith("data:") ? fE(aD, kD) : aD
        }
        return "background" !== aD || "table" !== ED && "td" !== ED && "th" !== ED ? "srcset" === aD ? function(DD, ED) {
          if ("" === ED.trim()) return ED;
          let aD = 0;

          function cD(DD) {
            let cD;
            const mD = DD.exec(ED.substring(aD));
            return mD ? (cD = mD[0], aD += cD.length, cD) : ""
          }
          const mD = [];
          for (; cD(LE), ED.length > aD;) {
            let kD = cD(oE);
            if ("," === kD.slice(-1)) kD = iE(DD, kD.substring(0, kD.length - 1)), mD.push(kD);
            else {
              let cD = "";
              kD = iE(DD, kD);
              let TD = !1;
              for (;;) {
                const DD = ED.charAt(aD);
                if ("" === DD) {
                  mD.push((kD + cD).trim());
                  break
                }
                if (TD) ")" === DD && (TD = !1);
                else {
                  if ("," === DD) {
                    aD += 1, mD.push((kD + cD).trim());
                    break
                  }
                  "(" === DD && (TD = !0)
                }
                cD += DD, aD += 1
              }
            }
          }
          return mD.join(", ")
        }(DD, cD) : "style" === aD ? HE(cD, zE(DD)) : "object" === ED && "data" === aD ? iE(DD, cD) : cD : iE(DD, cD)
      }

      function hE(DD, ED, aD) {
        return ("video" === DD || "audio" === DD) && "autoplay" === WE(ED)
      }

      function YE(DD) {
        return "string" == typeof DD && WE(DD).split(/\s+/).includes("stylesheet")
      }

      function UE(DD, ED, aD) {
        if (!DD) return !1;
        if (DD.nodeType !== DD.ELEMENT_NODE) return !!aD && UE(tD.parentNode(DD), ED, aD);
        for (let cD = DD.classList.length; cD--;)
          if (ED.test(DD.classList[cD])) return !0;
        return !!aD && UE(tD.parentNode(DD), ED, aD)
      }

      function pE(DD, ED, aD, cD) {
        let mD;
        if (kE(DD)) {
          if (mD = DD, !tD.childNodes(mD).length) return !1
        } else {
          if (null === tD.parentElement(DD)) return !1;
          mD = tD.parentElement(DD)
        }
        try {
          if ("string" == typeof ED) {
            if (cD) {
              if (mD.closest(`.${ED}`)) return !0
            } else if (mD.classList.contains(ED)) return !0
          } else if (UE(mD, ED, cD)) return !0;
          if (aD)
            if (cD) {
              if (mD.closest(aD)) return !0
            } else if (mD.matches(aD)) return !0
        } catch (DD) {}
        return !1
      }

      function gE(DD, ED, aD) {
        const cD = DD.removeEventListener;
        "function" == typeof cD && cD.call(DD, ED, aD)
      }
      var ZE = new Map;

      function OE(DD, ED) {
        return Array.from(DD.styleSheets).find((DD => DD.href === ED))
      }

      function dE(DD) {
        return null == DD ? "" : DD.toLowerCase()
      }
      var Da = !1,
        Ea = !1;

      function aa(DD, ED) {
        const {
          doc: aD,
          mirror: cD,
          blockClass: mD,
          blockSelector: kD,
          maskTextClass: TD,
          maskTextSelector: vD,
          skipChild: nD = !1,
          inlineStylesheet: sD = !0,
          maskInputOptions: ID = {},
          maskTextFn: uD,
          maskInputFn: yD,
          maskAllElementAttributes: CD = !1,
          maskAttributeFn: FD,
          slimDOMOptions: jD,
          dataURLOptions: VD = {},
          inlineImages: eD = !1,
          recordCanvas: bD = !1,
          canvasMaskingConfigured: WD,
          onSerialize: wD,
          onIframeLoad: MD,
          iframeLoadTimeout: AD = 5e3,
          onIframeListenerRegistered: PD,
          onStylesheetLoad: ND,
          stylesheetLoadTimeout: GD = 5e3,
          keepIframeSrcFn: KD = () => !1,
          newlyAddedElement: HD = !1,
          depth: QD = 0,
          maxDepth: rD = 50
        } = ED;
        let {
          needsMask: qD
        } = ED, {
          preserveWhiteSpace: BD = !0
        } = ED;
        if (QD >= rD) return Ea = !0, Da || (Da = !0, console.warn(`[rrweb-snapshot] DOM tree depth exceeded max depth of ${rD}. Children beyond this depth will not be recorded. This may indicate deeply nested DOM structures.`)), null;
        qD || (qD = pE(DD, TD, vD, void 0 === qD)), JD > 0 && (oD.nodeCount += 1);
        const RD = function(DD, ED) {
          const {
            doc: aD,
            mirror: cD,
            blockClass: mD,
            blockSelector: kD,
            needsMask: TD,
            inlineStylesheet: vD,
            maskInputOptions: nD = {},
            maskTextFn: sD,
            maskInputFn: ID,
            maskAllElementAttributes: uD = !1,
            maskAttributeFn: yD,
            dataURLOptions: CD = {},
            inlineImages: FD,
            recordCanvas: jD,
            canvasMaskingConfigured: VD,
            keepIframeSrcFn: eD,
            newlyAddedElement: bD = !1
          } = ED, WD = function(DD, ED) {
            if (!ED.hasNode(DD)) return;
            const aD = ED.getId(DD);
            return 1 === aD ? void 0 : aD
          }(aD, cD);
          switch (DD.nodeType) {
            case DD.DOCUMENT_NODE:
              return "CSS1Compat" !== DD.compatMode ? {
                type: SD.Document,
                childNodes: [],
                compatMode: DD.compatMode
              } : {
                type: SD.Document,
                childNodes: []
              };
            case DD.DOCUMENT_TYPE_NODE:
              return {
                type: SD.DocumentType, name: DD.name, publicId: DD.publicId, systemId: DD.systemId, rootId: WD
              };
            case DD.ELEMENT_NODE:
              return function(DD, ED) {
                const {
                  doc: aD,
                  blockClass: cD,
                  blockSelector: mD,
                  inlineStylesheet: kD,
                  maskInputOptions: TD = {},
                  maskInputFn: vD,
                  maskAllElementAttributes: nD = !1,
                  maskAttributeFn: sD,
                  dataURLOptions: ID = {},
                  inlineImages: uD,
                  recordCanvas: yD,
                  canvasMaskingConfigured: CD,
                  keepIframeSrcFn: FD,
                  newlyAddedElement: jD = !1,
                  rootId: VD
                } = ED, eD = function(DD, ED, aD) {
                  try {
                    if ("string" == typeof ED) {
                      if (DD.classList.contains(ED)) return !0
                    } else
                      for (let aD = DD.classList.length; aD--;)
                        if (ED.test(DD.classList[aD])) return !0;
                    if (aD) return DD.matches(aD)
                  } catch (DD) {}
                  return !1
                }(DD, cD, mD), bD = function(DD) {
                  if (DD instanceof HTMLFormElement) return "form";
                  const ED = WE(DD.tagName);
                  return JE.test(ED) ? "div" : ED
                }(DD), WD = new Set;
                let wD = {};
                const MD = DD.attributes.length;
                for (let SD = 0; MD > SD; SD++) {
                  const ED = DD.attributes[SD];
                  hE(bD, ED.name) || (wD[ED.name] = lE(aD, bD, WE(ED.name), ED.value, DD, ID))
                }
                if ("link" === bD && kD && !eD && YE(wD.rel)) {
                  let ED = DD.sheet;
                  if (!ED) {
                    const cD = function(DD) {
                      return DD.href
                    }(DD);
                    cD && (ED = OE(aD, cD), !ED && cD.includes(".css")) && (ED = OE(aD, window.location.origin + "/" + cD.replace(window.location.href, "")))
                  }
                  let cD = null;
                  ED && (dD(ED) ? JD > 0 && (iD.push(DD), zD += 1) : cD = uE(ED)), cD && (delete wD.rel, delete wD.href, wD._cssText = cD)
                }
                var AD;
                if ("style" === bD && DD.sheet && !(DD.innerText || tD.textContent(DD) || "").trim().length) {
                  const ED = ZD((() => uE(DD.sheet)));
                  ED && (wD._cssText = ED)
                }
                if ("input" === bD || "textarea" === bD || "select" === bD) {
                  const ED = DD.value,
                    aD = DD.checked;
                  "radio" !== wD.type && "checkbox" !== wD.type && "submit" !== wD.type && "button" !== wD.type && ED ? wD.value = bE({
                    element: DD,
                    type: PE(DD),
                    tagName: bD,
                    value: ED,
                    maskInputOptions: TD,
                    maskInputFn: vD
                  }) : aD && (wD.checked = aD)
                }
                if ("option" === bD && (DD.selected && !TD.select ? wD.selected = !0 : delete wD.selected), "dialog" === bD && DD.open) {
                  try {
                    wD.rr_open_mode = DD.matches("dialog:modal") ? "modal" : "non-modal"
                  } catch (DD) {
                    wD.rr_open_mode = "modal", wD.ph_rr_could_not_detect_modal = !0
                  }
                  WD.add("rr_open_mode")
                }
                if ("canvas" === bD && yD && !(null == CD ? void 0 : CD())) try {
                  if ("2d" === DD.__context)(function(DD) {
                    const ED = DD.getContext("2d");
                    if (!ED) return !0;
                    for (let aD = 0; DD.width > aD; aD += 50)
                      for (let cD = 0; DD.height > cD; cD += 50) {
                        const mD = ED.getImageData,
                          kD = AE in mD ? mD[AE] : mD;
                        let TD;
                        try {
                          TD = kD.call(ED, aD, cD, Math.min(50, DD.width - aD), Math.min(50, DD.height - cD))
                        } catch (DD) {
                          return !1
                        }
                        if (new Uint32Array(TD.data.buffer).some((DD => 0 !== DD))) return !1
                      }
                    return !0
                  })(DD) || (wD.rr_dataURL = DD.toDataURL(ID.type, ID.quality));
                  else if (!("__context" in DD)) {
                    const ED = DD.toDataURL(ID.type, ID.quality),
                      cD = aD.createElement("canvas");
                    cD.width = DD.width, cD.height = DD.height, ED !== cD.toDataURL(ID.type, ID.quality) && (wD.rr_dataURL = ED)
                  }
                } catch (DD) {
                  "SecurityError" === (null == (AD = DD) ? void 0 : AD.name) ? XE || (XE = !0, console.warn("Cannot read canvas pixels, so this canvas is left out of the recording. A cross-origin image or video drawn into it taints it.", AD)): console.warn("Cannot read canvas pixels, so this canvas is left out of the recording.", AD)
                }
                let PD, ND = !1;
                if ("img" === bD && uD) {
                  QE || (QE = aD.createElement("canvas"), rE = QE.getContext("2d"));
                  const ED = DD,
                    cD = ED.currentSrc || ED.getAttribute("src") || "<unknown-src>",
                    mD = ED.crossOrigin,
                    kD = (ED, aD) => ND ? ME({
                      element: DD,
                      name: ED,
                      value: aD,
                      maskAllElementAttributes: nD,
                      maskAttributeFn: sD
                    }) : aD,
                    TD = () => {
                      gE(ED, "load", TD);
                      try {
                        QE.width = ED.naturalWidth, QE.height = ED.naturalHeight, rE.drawImage(ED, 0, 0);
                        const DD = QE.toDataURL(ID.type, ID.quality);
                        wD.rr_dataURL = kD("rr_dataURL", DD)
                      } catch (DD) {
                        if ("anonymous" !== ED.crossOrigin) return ED.crossOrigin = "anonymous", void(ED.complete && 0 !== ED.naturalWidth ? TD() : ED.addEventListener("load", TD));
                        console.warn(`Cannot inline img src=${cD}! Error: ${DD}`)
                      }
                      "anonymous" === ED.crossOrigin && (mD ? wD.crossOrigin = kD("crossOrigin", mD) : ED.removeAttribute("crossorigin"))
                    };
                  ED.complete && 0 !== ED.naturalWidth ? TD() : ED.addEventListener("load", TD)
                }
                if ("audio" === bD || "video" === bD) {
                  const ED = wD;
                  ED.rr_mediaState = DD.paused ? "paused" : "played", WD.add("rr_mediaState"), ED.rr_mediaCurrentTime = DD.currentTime, ED.rr_mediaPlaybackRate = DD.playbackRate, ED.rr_mediaMuted = DD.muted, ED.rr_mediaLoop = DD.loop, ED.rr_mediaVolume = DD.volume
                }
                if (jD || (DD.scrollLeft && (wD.rr_scrollLeft = DD.scrollLeft), DD.scrollTop && (wD.rr_scrollTop = DD.scrollTop)), eD) {
                  var GD, KD, HD;
                  const {
                    width: ED,
                    height: cD,
                    left: mD,
                    top: kD
                  } = DD.getBoundingClientRect(), TD = null === (GD = aD.defaultView) || void 0 === GD ? void 0 : GD.getComputedStyle(DD);
                  wD = {
                    class: wD.class,
                    rr_width: `${ED}px`,
                    rr_height: `${cD}px`,
                    rr_left: `${Math.floor(mD+((null===(KD=aD.defaultView)||void 0===KD?void 0:KD.scrollX)||0))}px`,
                    rr_top: `${Math.floor(kD+((null===(HD=aD.defaultView)||void 0===HD?void 0:HD.scrollY)||0))}px`
                  }, WD.add("rr_width"), WD.add("rr_height"), WD.add("rr_left"), WD.add("rr_top"), TD && (wD.rr_position = TD.position || "static", WD.add("rr_position"), TD.transform && "none" !== TD.transform && (wD.rr_transform = TD.transform, WD.add("rr_transform")), TD.display && TD.display.startsWith("inline") && (wD.rr_display = TD.display, WD.add("rr_display")))
                }
                if ("iframe" !== bD || FD(wD.src) || (DD.contentDocument || (wD.rr_src = wD.src), delete wD.src), nD || sD)
                  for (const [SD, tD] of Object.entries(wD)) "string" != typeof tD && null !== tD || (wD[SD] = ME({
                    element: DD,
                    name: SD,
                    value: tD,
                    maskAllElementAttributes: nD,
                    maskAttributeFn: sD,
                    isGenerated: WD.has(SD)
                  }));
                ND = !0;
                try {
                  customElements.get(bD) && (PD = !0)
                } catch (DD) {}
                return {
                  type: SD.Element,
                  tagName: bD,
                  attributes: wD,
                  childNodes: [],
                  isSVG: (QD = DD, Boolean("svg" === QD.tagName || QD.ownerSVGElement) || void 0),
                  needBlock: eD,
                  rootId: VD,
                  isCustom: PD
                };
                var QD
              }(DD, {
                doc: aD,
                blockClass: mD,
                blockSelector: kD,
                inlineStylesheet: vD,
                maskInputOptions: nD,
                maskInputFn: ID,
                maskAllElementAttributes: uD,
                maskAttributeFn: yD,
                dataURLOptions: CD,
                inlineImages: FD,
                recordCanvas: jD,
                canvasMaskingConfigured: VD,
                keepIframeSrcFn: eD,
                newlyAddedElement: bD,
                rootId: WD
              });
            case DD.TEXT_NODE:
              return function(DD, ED) {
                const {
                  needsMask: aD,
                  maskTextFn: cD,
                  rootId: mD
                } = ED, kD = tD.parentNode(DD), TD = kD && kD.tagName;
                let vD = tD.textContent(DD);
                const nD = "STYLE" === TD || void 0,
                  sD = "SCRIPT" === TD || void 0;
                if (nD && vD) {
                  try {
                    var ID;
                    if (DD.nextSibling || DD.previousSibling);
                    else if (dD(kD.sheet));
                    else if (null === (ID = kD.sheet) || void 0 === ID ? void 0 : ID.cssRules) {
                      const DD = uE(kD.sheet);
                      DD && !/(?:^|[\s;{}])-?[a-zA-Z][\w-]*\s*:\s*;/.test(DD) && (vD = DD)
                    }
                  } catch (ED) {
                    console.warn(`Cannot get CSS styles from text's parentNode. Error: ${ED}`, DD)
                  }
                  vD = HE(vD, zE(ED.doc))
                }
                return sD && (vD = "SCRIPT_PLACEHOLDER"), !nD && !sD && vD && aD && (vD = cD ? cD(vD, tD.parentElement(DD)) : vD.replace(/[\S]/g, "*")), {
                  type: SD.Text,
                  textContent: vD || "",
                  isStyle: nD,
                  rootId: mD
                }
              }(DD, {
                doc: aD,
                needsMask: TD,
                maskTextFn: sD,
                rootId: WD
              });
            case DD.CDATA_SECTION_NODE:
              return {
                type: SD.CDATA, textContent: "", rootId: WD
              };
            case DD.COMMENT_NODE:
              return {
                type: SD.Comment, textContent: tD.textContent(DD) || "", rootId: WD
              };
            default:
              return !1
          }
        }(DD, {
          doc: aD,
          mirror: cD,
          blockClass: mD,
          blockSelector: kD,
          needsMask: qD,
          inlineStylesheet: sD,
          maskInputOptions: ID,
          maskTextFn: uD,
          maskInputFn: yD,
          maskAllElementAttributes: CD,
          maskAttributeFn: FD,
          dataURLOptions: VD,
          inlineImages: eD,
          recordCanvas: bD,
          canvasMaskingConfigured: WD,
          keepIframeSrcFn: KD,
          newlyAddedElement: HD
        });
        if (!RD) return console.warn(DD, "not serialized"), null;
        let XD;
        XD = cD.hasNode(DD) ? cD.getId(DD) : function(DD, ED) {
          if (ED.comment && DD.type === SD.Comment) return !0;
          if (DD.type === SD.Element) {
            if (ED.script && ("script" === DD.tagName || "link" === DD.tagName && ("preload" === DD.attributes.rel && "script" === DD.attributes.as || "modulepreload" === DD.attributes.rel) || "link" === DD.tagName && "prefetch" === DD.attributes.rel && "string" == typeof DD.attributes.href && "js" === function(DD) {
                var ED;
                let aD;
                try {
                  aD = new URL(DD, window.location.href)
                } catch (DD) {
                  return null
                }
                const cD = aD.pathname.match(/\.([0-9a-z]+)(?:$)/i);
                return null !== (ED = null == cD ? void 0 : cD[1]) && void 0 !== ED ? ED : null
              }(DD.attributes.href))) return !0;
            if (ED.headFavicon && ("link" === DD.tagName && "shortcut icon" === DD.attributes.rel || "meta" === DD.tagName && (dE(DD.attributes.name).match(/^msapplication-tile(image|color)$/) || "application-name" === dE(DD.attributes.name) || ["icon", "apple-touch-icon", "shortcut icon"].includes(dE(DD.attributes.rel))))) return !0;
            if ("meta" === DD.tagName) {
              if (ED.headMetaDescKeywords && dE(DD.attributes.name).match(/^description|keywords$/)) return !0;
              if (ED.headMetaSocial && (dE(DD.attributes.property).match(/^(og|twitter|fb):/) || dE(DD.attributes.name).match(/^(og|twitter):/) || "pinterest" === dE(DD.attributes.name))) return !0;
              if (ED.headMetaRobots && ["robots", "googlebot", "bingbot"].includes(dE(DD.attributes.name))) return !0;
              if (ED.headMetaHttpEquiv && void 0 !== DD.attributes["http-equiv"]) return !0;
              if (ED.headMetaAuthorship && (["author", "generator", "framework", "publisher", "progid"].includes(dE(DD.attributes.name)) || dE(DD.attributes.property).match(/^article:/) || dE(DD.attributes.property).match(/^product:/))) return !0;
              if (ED.headMetaVerification && ["google-site-verification", "yandex-verification", "csrf-token", "p:domain_verify", "verify-v1", "verification", "shopify-checkout-api-token"].includes(dE(DD.attributes.name))) return !0
            }
          }
          return !1
        }(RD, jD) || !BD && RD.type === SD.Text && !RD.isStyle && !RD.textContent.replace(/^\s+|\s+$/gm, "").length ? -2 : RE();
        const LD = Object.assign(RD, {
          id: XD
        });
        if (cD.add(DD, LD), -2 === XD) return null;
        wD && wD(DD);
        let xD = !nD;
        if (LD.type === SD.Element) {
          xD = xD && !LD.needBlock, delete LD.needBlock;
          const ED = tD.shadowRoot(DD);
          ED && vE(ED) && (LD.isShadowHost = !0)
        }
        if ((LD.type === SD.Document || LD.type === SD.Element) && xD) {
          jD.headWhitespace && LD.type === SD.Element && "head" === LD.tagName && (BD = !1);
          const ED = {
            doc: aD,
            mirror: cD,
            blockClass: mD,
            blockSelector: kD,
            needsMask: qD,
            maskTextClass: TD,
            maskTextSelector: vD,
            skipChild: nD,
            inlineStylesheet: sD,
            maskInputOptions: ID,
            maskTextFn: uD,
            maskInputFn: yD,
            maskAllElementAttributes: CD,
            maskAttributeFn: FD,
            slimDOMOptions: jD,
            dataURLOptions: VD,
            inlineImages: eD,
            recordCanvas: bD,
            canvasMaskingConfigured: WD,
            preserveWhiteSpace: BD,
            onSerialize: wD,
            onIframeLoad: MD,
            iframeLoadTimeout: AD,
            onIframeListenerRegistered: PD,
            onStylesheetLoad: ND,
            stylesheetLoadTimeout: GD,
            keepIframeSrcFn: KD,
            depth: QD + 1,
            maxDepth: rD
          };
          if (LD.type === SD.Element && "textarea" === LD.tagName && void 0 !== LD.attributes.value);
          else
            for (const aD of Array.from(tD.childNodes(DD))) {
              const DD = aa(aD, ED);
              DD && LD.childNodes.push(DD)
            }
          let HD = null;
          if (kE(DD) && (HD = tD.shadowRoot(DD)))
            for (const DD of Array.from(tD.childNodes(HD))) {
              const aD = aa(DD, ED);
              aD && (vE(HD) && (aD.isShadow = !0), LD.childNodes.push(aD))
            }
        }
        const fD = tD.parentNode(DD);
        if (fD && TE(fD) && vE(fD) && (LD.isShadow = !0), LD.type === SD.Element && "iframe" === LD.tagName) {
          const ED = function(DD, ED, aD) {
            const cD = () => {},
              mD = DD.contentWindow;
            if (!mD) return cD;
            let kD;
            try {
              kD = mD.document.readyState
            } catch (DD) {
              return cD
            }
            const TD = () => ED();
            if ("complete" !== kD) {
              let cD = !1,
                mD = null;
              const kD = () => {
                  cD || (cD = !0, null !== mD && (clearTimeout(mD), mD = null), gE(DD, "load", vD), DD.addEventListener("load", TD), ED())
                },
                vD = () => kD();
              return mD = setTimeout(kD, aD), DD.addEventListener("load", vD), () => {
                null !== mD && (clearTimeout(mD), mD = null), cD ? gE(DD, "load", TD) : (cD = !0, gE(DD, "load", vD))
              }
            }
            const vD = "about:blank";
            let nD;
            try {
              nD = mD.location.href
            } catch (DD) {
              return cD
            }
            if (nD !== vD || DD.src === vD || "" === DD.src) {
              const aD = setTimeout(ED, 0);
              return DD.addEventListener("load", TD), () => {
                clearTimeout(aD), gE(DD, "load", TD)
              }
            }
            return DD.addEventListener("load", TD), () => {
              gE(DD, "load", TD)
            }
          }(DD, (() => {
            const ED = DD.contentDocument;
            if (ED && MD) {
              const aD = aa(ED, {
                doc: ED,
                mirror: cD,
                blockClass: mD,
                blockSelector: kD,
                needsMask: qD,
                maskTextClass: TD,
                maskTextSelector: vD,
                skipChild: !1,
                inlineStylesheet: sD,
                maskInputOptions: ID,
                maskTextFn: uD,
                maskInputFn: yD,
                maskAllElementAttributes: CD,
                maskAttributeFn: FD,
                slimDOMOptions: jD,
                dataURLOptions: VD,
                inlineImages: eD,
                recordCanvas: bD,
                canvasMaskingConfigured: WD,
                preserveWhiteSpace: BD,
                onSerialize: wD,
                onIframeLoad: MD,
                iframeLoadTimeout: AD,
                onIframeListenerRegistered: PD,
                onStylesheetLoad: ND,
                stylesheetLoadTimeout: GD,
                keepIframeSrcFn: KD,
                depth: QD + 1,
                maxDepth: rD
              });
              aD && MD(DD, aD)
            }
          }), AD);
          null == PD || PD(DD, ED)
        }
        return LD.type === SD.Element && "link" === LD.tagName && YE(LD.attributes.rel) && function(ED, nD, SD) {
          if (ZE.has(ED)) return;
          let PD;
          try {
            PD = ED.sheet
          } catch (DD) {
            return
          }
          if (PD) return;
          const tD = new AbortController;
          let HD = !1;
          const JD = () => {
              if (!HD) {
                HD = !0;
                try {
                  (() => {
                    if (ND) {
                      const ED = aa(DD, {
                        doc: aD,
                        mirror: cD,
                        blockClass: mD,
                        blockSelector: kD,
                        needsMask: qD,
                        maskTextClass: TD,
                        maskTextSelector: vD,
                        skipChild: !1,
                        inlineStylesheet: sD,
                        maskInputOptions: ID,
                        maskTextFn: uD,
                        maskInputFn: yD,
                        maskAllElementAttributes: CD,
                        maskAttributeFn: FD,
                        slimDOMOptions: jD,
                        dataURLOptions: VD,
                        inlineImages: eD,
                        recordCanvas: bD,
                        canvasMaskingConfigured: WD,
                        preserveWhiteSpace: BD,
                        onSerialize: wD,
                        onIframeLoad: MD,
                        iframeLoadTimeout: AD,
                        onStylesheetLoad: ND,
                        stylesheetLoadTimeout: GD,
                        keepIframeSrcFn: KD,
                        depth: QD,
                        maxDepth: rD
                      });
                      ED && ND(DD, ED)
                    }
                  })()
                } finally {
                  ZE.delete(ED), tD.abort()
                }
              }
            },
            RD = setTimeout(JD, SD);
          tD.signal.addEventListener("abort", (() => clearTimeout(RD)), {
            once: !0
          }), ED.addEventListener("load", JD, {
            signal: tD.signal,
            once: !0
          }), ZE.set(ED, tD)
        }(DD, 0, GD), LD
      }

      function ca(DD) {
        return !0 === DD || "all" === DD ? {
          script: !0,
          comment: !0,
          headFavicon: !0,
          headWhitespace: !0,
          headMetaSocial: !0,
          headMetaRobots: !0,
          headMetaHttpEquiv: !0,
          headMetaVerification: !0,
          headMetaAuthorship: "all" === DD,
          headMetaDescKeywords: "all" === DD,
          headTitleMutations: "all" === DD
        } : !1 === DD ? {} : DD
      }
      var ma = class DD {
        constructor() {
          mE(this, "parentElement", null), mE(this, "parentNode", null), mE(this, "ownerDocument", void 0), mE(this, "firstChild", null), mE(this, "lastChild", null), mE(this, "previousSibling", null), mE(this, "nextSibling", null), mE(this, "ELEMENT_NODE", 1), mE(this, "TEXT_NODE", 3), mE(this, "nodeType", void 0), mE(this, "nodeName", void 0), mE(this, "RRNodeType", void 0)
        }
        get childNodes() {
          const DD = [];
          let ED = this.firstChild;
          for (; ED;) DD.push(ED), ED = ED.nextSibling;
          return DD
        }
        contains(ED) {
          if (!(ED instanceof DD)) return !1;
          if (ED.ownerDocument !== this.ownerDocument) return !1;
          if (ED === this) return !0;
          for (; ED.parentNode;) {
            if (ED.parentNode === this) return !0;
            ED = ED.parentNode
          }
          return !1
        }
        appendChild(DD) {
          throw new Error("RRDomException: Failed to execute 'appendChild' on 'RRNode': This RRNode type does not support this method.")
        }
        insertBefore(DD, ED) {
          throw new Error("RRDomException: Failed to execute 'insertBefore' on 'RRNode': This RRNode type does not support this method.")
        }
        removeChild(DD) {
          throw new Error("RRDomException: Failed to execute 'removeChild' on 'RRNode': This RRNode type does not support this method.")
        }
        toString() {
          return "RRNode"
        }
      };

      function ka(DD, ED) {
        let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : document;
        const cD = {
          capture: !0,
          passive: !0
        };
        return aD.addEventListener(DD, ED, cD), () => Ta(aD, DD, ED, cD)
      }

      function Ta(DD, ED, aD, cD) {
        va((() => {
          const mD = DD.removeEventListener;
          "function" == typeof mD && (void 0 !== cD ? mD.call(DD, ED, aD, cD) : mD.call(DD, ED, aD))
        }))
      }

      function va(DD) {
        try {
          DD()
        } catch (DD) {
          if (!(DD instanceof DOMException && "SecurityError" === DD.name)) throw DD
        }
      }

      function na(DD) {
        DD.forEach((DD => {
          if ("function" == typeof DD) try {
            DD()
          } catch (DD) {}
        }))
      }
      var sa = "Please stop import mirror directly. Instead of that,\r\nnow you can use replayer.getMirror() to access the mirror instance of a replayer,\r\nor you can use record.mirror to access the mirror instance during recording.",
        Ia = {
          map: {},
          getId: () => (console.warn(sa), -1),
          getNode: () => (console.warn(sa), null),
          removeNodeFromMap() {
            console.warn(sa)
          },
          has: () => (console.warn(sa), !1),
          reset() {
            console.warn(sa)
          }
        };

      function ua(DD, ED) {
        let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
          cD = null,
          mD = 0;
        return function() {
          for (var kD = arguments.length, TD = new Array(kD), vD = 0; vD < kD; vD++) TD[vD] = arguments[vD];
          const nD = Date.now();
          mD || !1 !== aD.leading || (mD = nD);
          const sD = ED - (nD - mD),
            ID = this;
          0 >= sD || sD > ED ? (cD && (clearTimeout(cD), cD = null), mD = nD, DD.apply(ID, TD)) : cD || !1 === aD.trailing || (cD = setTimeout((() => {
            mD = !1 === aD.leading ? 0 : Date.now(), cD = null, DD.apply(ID, TD)
          }), sD))
        }
      }

      function ya(DD, ED, aD, cD) {
        let mD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : window;
        const kD = mD.Object.getOwnPropertyDescriptor(DD, ED),
          TD = () => ya(DD, ED, kD || {}, !0);
        if (cD) return mD.Object.defineProperty(DD, ED, aD), TD;
        const vD = function(DD) {
          let ED = "function" == typeof DD.setTimeout ? DD.setTimeout : void 0;
          try {
            var aD, cD;
            const mD = null === (aD = DD.Zone) || void 0 === aD || null === (cD = aD.__symbol__) || void 0 === cD ? void 0 : cD.call(aD, "setTimeout"),
              kD = mD ? DD[mD] : void 0;
            "function" == typeof kD && (ED = kD)
          } catch (DD) {}
          if (!ED) return () => {};
          const mD = ED;
          return ED => {
            try {
              mD.call(DD, ED, 0)
            } catch (DD) {}
          }
        }(mD);
        return mD.Object.defineProperty(DD, ED, {
          set(DD) {
            if (vD((() => {
                try {
                  aD.set.call(this, DD)
                } catch (DD) {}
              })), kD && kD.set) {
              if (kD.get) try {
                kD.get.call(this)
              } catch (DD) {
                return
              }
              kD.set.call(this, DD)
            }
          }
        }), TD
      }
      "undefined" != typeof window && window.Proxy && window.Reflect && (Ia = new Proxy(Ia, {
        get: (DD, ED, aD) => ("map" === ED && console.warn(sa), Reflect.get(DD, ED, aD))
      }));
      var Sa = Date.now;

      function Ca(DD) {
        var ED, aD, cD, mD;
        const kD = DD.document;
        return {
          left: kD.scrollingElement ? kD.scrollingElement.scrollLeft : void 0 !== DD.pageXOffset ? DD.pageXOffset : kD.documentElement.scrollLeft || (null == kD ? void 0 : kD.body) && (null === (ED = tD.parentElement(kD.body)) || void 0 === ED ? void 0 : ED.scrollLeft) || (null == kD || null === (aD = kD.body) || void 0 === aD ? void 0 : aD.scrollLeft) || 0,
          top: kD.scrollingElement ? kD.scrollingElement.scrollTop : void 0 !== DD.pageYOffset ? DD.pageYOffset : (null == kD ? void 0 : kD.documentElement.scrollTop) || (null == kD ? void 0 : kD.body) && (null === (cD = tD.parentElement(kD.body)) || void 0 === cD ? void 0 : cD.scrollTop) || (null == kD || null === (mD = kD.body) || void 0 === mD ? void 0 : mD.scrollTop) || 0
        }
      }

      function Fa() {
        return window.innerHeight || document.documentElement && document.documentElement.clientHeight || document.body && document.body.clientHeight
      }

      function ja() {
        return window.innerWidth || document.documentElement && document.documentElement.clientWidth || document.body && document.body.clientWidth
      }

      function Va(DD) {
        return DD ? DD.nodeType === DD.ELEMENT_NODE ? DD : tD.parentElement(DD) : null
      }

      function ea(DD, ED, aD, cD) {
        if (!DD) return !1;
        const mD = Va(DD);
        if (!mD) return !1;
        try {
          if ("string" == typeof ED) {
            if (mD.classList.contains(ED)) return !0;
            if (cD && null !== mD.closest("." + ED)) return !0
          } else if (UE(mD, ED, cD)) return !0
        } catch (DD) {}
        if (aD) {
          if (mD.matches(aD)) return !0;
          if (cD && null !== mD.closest(aD)) return !0
        }
        return !1
      }

      function ba(DD, ED, aD) {
        return !("TITLE" !== DD.tagName || !aD.headTitleMutations) || -2 === ED.getId(DD)
      }

      function Wa(DD, ED) {
        if (TE(DD)) return !1;
        const aD = ED.getId(DD);
        if (!ED.has(aD)) return !0;
        const cD = tD.parentNode(DD);
        return (!cD || cD.nodeType !== DD.DOCUMENT_NODE) && (!cD || Wa(cD, ED))
      }

      function wa(DD) {
        return Boolean(DD.changedTouches)
      }

      function Ma(DD, ED) {
        return Boolean("IFRAME" === DD.nodeName && ED.getMeta(DD))
      }

      function Aa(DD, ED) {
        return Boolean("LINK" === DD.nodeName && DD.nodeType === DD.ELEMENT_NODE && DD.getAttribute && "stylesheet" === DD.getAttribute("rel") && ED.getMeta(DD))
      }

      function Pa(DD) {
        return !!DD && (DD instanceof ma && "shadowRoot" in DD ? Boolean(DD.shadowRoot) : Boolean(tD.shadowRoot(DD)))
      }
      /[1-9][0-9]{12}/.test(Date.now().toString()) || (Sa = () => (new Date).getTime());
      var Na = class {
        constructor() {
          mE(this, "id", 1), mE(this, "styleIDMap", new WeakMap), mE(this, "idStyleMap", new Map)
        }
        getId(DD) {
          var ED;
          return null !== (ED = this.styleIDMap.get(DD)) && void 0 !== ED ? ED : -1
        }
        has(DD) {
          return this.styleIDMap.has(DD)
        }
        add(DD, ED) {
          if (this.has(DD)) return this.getId(DD);
          let aD;
          return aD = void 0 === ED ? this.id++ : ED, this.styleIDMap.set(DD, aD), this.idStyleMap.set(aD, DD), aD
        }
        getStyle(DD) {
          return this.idStyleMap.get(DD) || null
        }
        reset() {
          this.styleIDMap = new WeakMap, this.idStyleMap = new Map, this.id = 1
        }
        generateId() {
          return this.id++
        }
      };

      function Ga(DD) {
        var ED;
        let aD = null;
        return "getRootNode" in DD && (null === (ED = tD.getRootNode(DD)) || void 0 === ED ? void 0 : ED.nodeType) === Node.DOCUMENT_FRAGMENT_NODE && tD.host(tD.getRootNode(DD)) && (aD = tD.host(tD.getRootNode(DD))), aD
      }

      function ta(DD) {
        const ED = DD.ownerDocument;
        if (!ED) return !1;
        if (tD.contains(ED, DD)) return !0;
        const aD = tD.isConnected(DD);
        return "boolean" == typeof aD ? aD : function(DD) {
          const ED = DD.ownerDocument;
          if (!ED) return !1;
          const aD = function(DD) {
            let ED, aD = DD;
            for (; ED = Ga(aD);) aD = ED;
            return aD
          }(DD);
          return tD.contains(ED, aD)
        }(DD)
      }

      function Ka(DD) {
        return "__ln" in DD
      }
      var Ha, Qa = class {
          constructor() {
            mE(this, "length", 0), mE(this, "head", null), mE(this, "tail", null)
          }
          get(DD) {
            if (DD >= this.length) throw new Error("Position outside of list range");
            let ED = this.head;
            for (let aD = 0; DD > aD; aD++) ED = (null == ED ? void 0 : ED.next) || null;
            return ED
          }
          addNode(DD) {
            const ED = {
              value: DD,
              previous: null,
              next: null
            };
            if (DD.__ln = ED, DD.previousSibling && Ka(DD.previousSibling)) {
              const aD = DD.previousSibling.__ln.next;
              ED.next = aD, ED.previous = DD.previousSibling.__ln, DD.previousSibling.__ln.next = ED, aD && (aD.previous = ED)
            } else if (DD.nextSibling && Ka(DD.nextSibling) && DD.nextSibling.__ln.previous) {
              const aD = DD.nextSibling.__ln.previous;
              ED.previous = aD, ED.next = DD.nextSibling.__ln, DD.nextSibling.__ln.previous = ED, aD && (aD.next = ED)
            } else this.head && (this.head.previous = ED), ED.next = this.head, this.head = ED;
            null === ED.next && (this.tail = ED), this.length++
          }
          removeNode(DD) {
            const ED = DD.__ln;
            this.head && (ED.previous ? (ED.previous.next = ED.next, ED.next ? ED.next.previous = ED.previous : this.tail = ED.previous) : (this.head = ED.next, this.head ? this.head.previous = null : this.tail = null), DD.__ln && delete DD.__ln, this.length--)
          }
        },
        ra = (DD, ED) => `${DD}@${ED}`,
        qa = class {
          constructor() {
            mE(this, "frozen", !1), mE(this, "locked", !1), mE(this, "texts", []), mE(this, "attributes", []), mE(this, "attributeMap", new WeakMap), mE(this, "generatedAttributes", new WeakMap), mE(this, "removes", []), mE(this, "mapRemoves", new Set), mE(this, "movedMap", {}), mE(this, "addedSet", new Set), mE(this, "movedSet", new Set), mE(this, "droppedSet", new Set), mE(this, "removesSubTreeCache", new Set), mE(this, "mutationCb", void 0), mE(this, "blockClass", void 0), mE(this, "blockSelector", void 0), mE(this, "maskTextClass", void 0), mE(this, "maskTextSelector", void 0), mE(this, "inlineStylesheet", void 0), mE(this, "maskInputOptions", void 0), mE(this, "maskTextFn", void 0), mE(this, "maskInputFn", void 0), mE(this, "maskAllElementAttributes", void 0), mE(this, "maskAttributeFn", void 0), mE(this, "keepIframeSrcFn", void 0), mE(this, "recordCanvas", void 0), mE(this, "canvasMaskingConfigured", void 0), mE(this, "inlineImages", void 0), mE(this, "slimDOMOptions", void 0), mE(this, "dataURLOptions", void 0), mE(this, "doc", void 0), mE(this, "mirror", void 0), mE(this, "iframeManager", void 0), mE(this, "stylesheetManager", void 0), mE(this, "shadowDomManager", void 0), mE(this, "canvasManager", void 0), mE(this, "processedNodeManager", void 0), mE(this, "unattachedDoc", void 0), mE(this, "canvasManagerReleased", !1), mE(this, "processMutations", (DD => {
              DD.forEach(this.processMutation), this.emit()
            })), mE(this, "emit", (() => {
              if (this.frozen || this.locked) return;
              const DD = KD(),
                ED = qD();
              try {
                this.processBufferedMutations()
              } finally {
                aD = KD() - DD, cD = ED, JD > 0 || BD(aD, null != cD ? cD : HD) || aD > lD.slowestBatchMs && (lD.slowestBatchMs = aD)
              }
              var aD, cD
            })), mE(this, "processBufferedMutations", (() => {
              const DD = [],
                ED = new Set,
                aD = new Qa,
                cD = DD => {
                  let ED = DD,
                    aD = -2;
                  for (; - 2 === aD;) ED = ED && ED.nextSibling, aD = ED && this.mirror.getId(ED);
                  return aD
                };
              let mD;
              const kD = kD => {
                var TD;
                const vD = tD.parentNode(kD);
                if (!vD || !ta(kD) || "TEXTAREA" === vD.tagName) return;
                if (this.isBlockedAtEmission(vD)) return;
                const nD = TE(vD) ? this.mirror.getId(Ga(kD)) : this.mirror.getId(vD),
                  sD = cD(kD);
                if (-1 === nD || -1 === sD) return aD.addNode(kD);
                null !== (TD = mD) && void 0 !== TD || (mD = {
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
                  onSerialize: DD => {
                    Ma(DD, this.mirror) && this.iframeManager.addIframe(DD), Aa(DD, this.mirror) && this.stylesheetManager.trackLinkElement(DD), Pa(DD) && !ea(DD, this.blockClass, this.blockSelector, !0) && this.shadowDomManager.addShadowRoot(tD.shadowRoot(DD), this.doc)
                  },
                  onIframeLoad: (DD, ED) => {
                    this.iframeManager.attachIframe(DD, ED), this.shadowDomManager.observeAttachShadow(DD)
                  },
                  onIframeListenerRegistered: (DD, ED) => {
                    this.iframeManager.registerLoadListenerDisposer(DD, ED)
                  },
                  onStylesheetLoad: (DD, ED) => {
                    this.stylesheetManager.attachLinkElement(DD, ED)
                  }
                });
                const ID = aa(kD, mD);
                ID && (DD.push({
                  parentId: nD,
                  nextId: sD,
                  node: ID
                }), ED.add(ID.id))
              };
              for (const nD of this.mapRemoves) this.mapRemoves.delete(nD), this.mirror.removeNodeFromMap(nD);
              for (const nD of this.movedSet) Ja(this.removesSubTreeCache, nD) && !this.movedSet.has(tD.parentNode(nD)) || kD(nD);
              for (const nD of this.addedSet) Ra(this.droppedSet, nD) || Ja(this.removesSubTreeCache, nD) ? Ra(this.movedSet, nD) ? kD(nD) : this.droppedSet.add(nD) : kD(nD);
              let TD = null;
              for (; aD.length;) {
                let DD = null;
                if (TD) {
                  const ED = this.mirror.getId(tD.parentNode(TD.value)),
                    aD = cD(TD.value); - 1 !== ED && -1 !== aD && (DD = TD)
                }
                if (!DD) {
                  let ED = aD.tail;
                  for (; ED;) {
                    const aD = ED;
                    if (ED = ED.previous, aD) {
                      const ED = this.mirror.getId(tD.parentNode(aD.value));
                      if (-1 === cD(aD.value)) continue;
                      if (-1 !== ED) {
                        DD = aD;
                        break
                      } {
                        const ED = tD.parentNode(aD.value);
                        if (ED && ED.nodeType === Node.DOCUMENT_FRAGMENT_NODE) {
                          const cD = tD.host(ED);
                          if (-1 !== this.mirror.getId(cD)) {
                            DD = aD;
                            break
                          }
                        }
                      }
                    }
                  }
                }
                if (!DD) {
                  for (; aD.head;) aD.removeNode(aD.head.value);
                  break
                }
                TD = DD.previous, aD.removeNode(DD.value), kD(DD.value)
              }
              const vD = {
                texts: this.texts.filter((DD => !this.isBlockedAtEmission(DD.node))).map((DD => {
                  const ED = DD.node,
                    aD = tD.parentNode(ED);
                  return aD && "TEXTAREA" === aD.tagName && this.genTextAreaValueMutation(aD), {
                    id: this.mirror.getId(ED),
                    value: DD.value
                  }
                })).filter((DD => !ED.has(DD.id))).filter((DD => this.mirror.has(DD.id))),
                attributes: this.attributes.filter((DD => !this.isBlockedAtEmission(DD.node))).map((DD => {
                  const {
                    attributes: ED
                  } = DD;
                  if (!this.maskAllElementAttributes && !this.maskAttributeFn && "string" == typeof ED.style) {
                    const aD = JSON.stringify(DD.styleDiff),
                      cD = JSON.stringify(DD._unchangedStyles);
                    ED.style.length > aD.length && (aD + cD).split("var(").length === ED.style.split("var(").length && (ED.style = DD.styleDiff)
                  }
                  if (this.maskAllElementAttributes || this.maskAttributeFn)
                    for (const [cD, mD] of Object.entries(ED))
                      if ("string" == typeof mD || null === mD) {
                        var aD;
                        ED[cD] = ME({
                          element: DD.node,
                          name: cD,
                          value: mD,
                          maskAllElementAttributes: this.maskAllElementAttributes,
                          maskAttributeFn: this.maskAttributeFn,
                          isGenerated: null === (aD = this.generatedAttributes.get(DD.node)) || void 0 === aD ? void 0 : aD.has(cD)
                        })
                      } return {
                    id: this.mirror.getId(DD.node),
                    attributes: ED
                  }
                })).filter((DD => !ED.has(DD.id))).filter((DD => this.mirror.has(DD.id))),
                removes: this.removes,
                adds: DD
              };
              this.texts = [], this.attributes = [], this.attributeMap = new WeakMap, this.generatedAttributes = new WeakMap, this.removes = [], this.addedSet = new Set, this.movedSet = new Set, this.droppedSet = new Set, this.removesSubTreeCache = new Set, this.movedMap = {}, (vD.texts.length || vD.attributes.length || vD.removes.length || vD.adds.length) && this.mutationCb(vD)
            })), mE(this, "bufferBelongsToIframe", (DD => this.doc === DD.contentDocument)), mE(this, "genTextAreaValueMutation", (DD => {
              let ED = this.attributeMap.get(DD);
              ED || (ED = {
                node: DD,
                attributes: {},
                styleDiff: {},
                _unchangedStyles: {}
              }, this.attributes.push(ED), this.attributeMap.set(DD, ED));
              const aD = Array.from(tD.childNodes(DD), (DD => tD.textContent(DD) || "")).join("");
              ED.attributes.value = bE({
                element: DD,
                maskInputOptions: this.maskInputOptions,
                tagName: DD.tagName,
                type: PE(DD),
                value: aD,
                maskInputFn: this.maskInputFn
              })
            })), mE(this, "processMutation", (DD => {
              if (!ba(DD.target, this.mirror, this.slimDOMOptions)) switch (DD.type) {
                case "characterData": {
                  const ED = tD.textContent(DD.target);
                  ea(DD.target, this.blockClass, this.blockSelector, !1) || ED === DD.oldValue || this.texts.push({
                    value: pE(DD.target, this.maskTextClass, this.maskTextSelector, !0) && ED ? this.maskTextFn ? this.maskTextFn(ED, Va(DD.target)) : ED.replace(/[\S]/g, "*") : ED,
                    node: DD.target
                  });
                  break
                }
                case "attributes": {
                  var ED;
                  const cD = DD.target,
                    mD = WE(cD.tagName),
                    kD = DD.attributeName,
                    TD = null !== (ED = DD.attributeNamespace) && void 0 !== ED ? ED : null;
                  let vD = function(DD, ED, aD) {
                      if (!aD) return ED;
                      const cD = DD.getAttributeNodeNS(aD, ED);
                      if (cD) return cD.name;
                      if ("http://www.w3.org/1999/xlink" === aD) return `xlink:${ED}`;
                      if ("http://www.w3.org/XML/1998/namespace" === aD) return `xml:${ED}`;
                      if ("http://www.w3.org/2000/xmlns/" === aD) return "xmlns" === ED ? ED : `xmlns:${ED}`;
                      const mD = DD.lookupPrefix(aD);
                      return mD ? `${mD}:${ED}` : ED
                    }(cD, kD, TD),
                    nD = TD ? cD.getAttributeNS(TD, kD) : DD.target.getAttribute(kD);
                  if ("value" === vD) {
                    const DD = cD,
                      ED = PE(DD);
                    nD = bE({
                      element: DD,
                      maskInputOptions: this.maskInputOptions,
                      tagName: cD.tagName,
                      type: ED,
                      value: nD,
                      maskInputFn: this.maskInputFn
                    })
                  }
                  if (ea(DD.target, this.blockClass, this.blockSelector, !1) || nD === DD.oldValue) return;
                  let sD = this.attributeMap.get(DD.target);
                  const ID = "iframe" === mD && "src" === vD;
                  if (ID && !this.keepIframeSrcFn(nD) && cD.contentDocument) return;
                  if ("type" === vD && "input" === mD && "password" === (DD.oldValue || "").toLowerCase() && cD.setAttribute("data-rr-is-password", "true"), !hE(mD, vD)) {
                    var aD;
                    sD || (sD = {
                      node: DD.target,
                      attributes: {},
                      styleDiff: {},
                      _unchangedStyles: {}
                    }, this.attributes.push(sD), this.attributeMap.set(DD.target, sD));
                    const ED = lE(this.doc, mD, WE(vD), nD, cD, this.dataURLOptions);
                    if (ID && !this.keepIframeSrcFn(nD) && (vD = "rr_src"), sD.attributes[vD] = ED, null === (aD = this.generatedAttributes.get(DD.target)) || void 0 === aD || aD.delete(vD), "style" === vD) {
                      if (!this.unattachedDoc) try {
                        this.unattachedDoc = document.implementation.createHTMLDocument()
                      } catch (DD) {
                        this.unattachedDoc = this.doc
                      }
                      const ED = this.unattachedDoc.createElement("span"),
                        aD = cD.style;
                      DD.oldValue && (ED.style.cssText = DD.oldValue);
                      for (const DD of Array.from(aD)) {
                        const cD = aD.getPropertyValue(DD),
                          mD = aD.getPropertyPriority(DD);
                        cD !== ED.style.getPropertyValue(DD) || mD !== ED.style.getPropertyPriority(DD) ? sD.styleDiff[DD] = "" === mD ? cD : [cD, mD] : sD._unchangedStyles[DD] = [cD, mD]
                      }
                      for (const DD of Array.from(ED.style)) "" === aD.getPropertyValue(DD) && (sD.styleDiff[DD] = !1)
                    } else if ("open" === vD && "dialog" === mD) {
                      sD.attributes.rr_open_mode = cD.matches("dialog:modal") ? "modal" : "non-modal";
                      let ED = this.generatedAttributes.get(DD.target);
                      ED || (ED = new Set, this.generatedAttributes.set(DD.target, ED)), ED.add("rr_open_mode")
                    }
                  }
                  break
                }
                case "childList":
                  if (ea(DD.target, this.blockClass, this.blockSelector, !0)) return;
                  if ("TEXTAREA" === DD.target.tagName) return void this.genTextAreaValueMutation(DD.target);
                  DD.addedNodes.forEach((ED => this.genAdds(ED, DD.target))), DD.removedNodes.forEach((ED => {
                    const aD = this.mirror.getId(ED),
                      cD = TE(DD.target) ? this.mirror.getId(tD.host(DD.target)) : this.mirror.getId(DD.target);
                    ea(DD.target, this.blockClass, this.blockSelector, !1) || ba(ED, this.mirror, this.slimDOMOptions) || ! function(DD, ED) {
                      return -1 !== ED.getId(DD)
                    }(ED, this.mirror) || (this.addedSet.has(ED) ? (Ba(this.addedSet, ED), this.droppedSet.add(ED)) : this.addedSet.has(DD.target) && -1 === aD || Wa(DD.target, this.mirror) || (this.movedSet.has(ED) && this.movedMap[ra(aD, cD)] ? Ba(this.movedSet, ED) : (this.removes.push({
                      parentId: cD,
                      id: aD,
                      isShadow: !(!TE(DD.target) || !vE(DD.target)) || void 0
                    }), function(DD, ED) {
                      const aD = [DD];
                      for (; aD.length;) {
                        const DD = aD.pop();
                        ED.has(DD) || (ED.add(DD), tD.childNodes(DD).forEach((DD => aD.push(DD))))
                      }
                    }(ED, this.removesSubTreeCache))), this.mapRemoves.add(ED))
                  }))
              }
            })), mE(this, "genAdds", ((DD, ED) => {
              if (!this.processedNodeManager.inOtherBuffer(DD, this)) {
                if (this.addedSet.has(DD)) return this.addedSet.delete(DD), void this.addedSet.add(DD);
                if (!this.movedSet.has(DD)) {
                  if (this.mirror.hasNode(DD)) {
                    if (ba(DD, this.mirror, this.slimDOMOptions)) return;
                    this.movedSet.add(DD);
                    let aD = null;
                    ED && this.mirror.hasNode(ED) && (aD = this.mirror.getId(ED)), aD && -1 !== aD && (this.movedMap[ra(this.mirror.getId(DD), aD)] = !0)
                  } else this.addedSet.add(DD), this.droppedSet.delete(DD);
                  if (!ea(DD, this.blockClass, this.blockSelector, !1)) {
                    if (DD.nodeType === DD.TEXT_NODE) return;
                    const ED = tD.childNodes(DD);
                    for (let DD = 0, aD = ED.length; aD > DD; DD++) {
                      const aD = ED[DD];
                      aD && this.genAdds(aD)
                    }
                    if (Pa(DD)) {
                      const ED = tD.childNodes(tD.shadowRoot(DD));
                      for (let aD = 0, cD = ED.length; cD > aD; aD++) {
                        const cD = ED[aD];
                        cD && (this.processedNodeManager.add(cD, this), this.genAdds(cD, DD))
                      }
                    }
                  }
                }
              }
            }))
          }
          init(DD) {
            ["mutationCb", "blockClass", "blockSelector", "maskTextClass", "maskTextSelector", "inlineStylesheet", "maskInputOptions", "maskTextFn", "maskInputFn", "maskAllElementAttributes", "maskAttributeFn", "keepIframeSrcFn", "recordCanvas", "canvasMaskingConfigured", "inlineImages", "slimDOMOptions", "dataURLOptions", "doc", "mirror", "iframeManager", "stylesheetManager", "shadowDomManager", "canvasManager", "processedNodeManager"].forEach((ED => {
              this[ED] = DD[ED]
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
            for (const DD of this.mapRemoves) this.mapRemoves.delete(DD), this.mirror.removeNodeFromMap(DD)
          }
          isBlockedAtEmission(DD) {
            const ED = this.blockClass,
              aD = ED && "string" != typeof ED && (ED.global || ED.sticky) ? new RegExp(ED) : null;
            for (; DD;) {
              if (aD && (aD.lastIndex = 0), ea(DD, aD || ED, this.blockSelector, !0)) return !0;
              const cD = "getRootNode" in DD ? tD.getRootNode(DD) : null;
              DD = (null == cD ? void 0 : cD.nodeType) === Node.DOCUMENT_FRAGMENT_NODE ? tD.host(cD) : null
            }
            return !1
          }
        };

      function Ba(DD, ED) {
        const aD = [ED];
        for (; aD.length;) {
          const ED = aD.pop();
          if (DD.delete(ED), ED.nodeType === ED.TEXT_NODE) continue;
          const cD = tD.childNodes(ED);
          for (let DD = 0, mD = cD.length; mD > DD; DD++) {
            const ED = cD[DD];
            ED && aD.push(ED)
          }
        }
      }

      function Ja(DD, ED, aD) {
        return 0 !== DD.size && function(DD, ED) {
          const aD = tD.parentNode(ED);
          return !!aD && DD.has(aD)
        }(DD, ED)
      }

      function Ra(DD, ED) {
        if (0 === DD.size) return !1;
        let aD = tD.parentNode(ED);
        for (; aD;) {
          if (DD.has(aD)) return !0;
          aD = tD.parentNode(aD)
        }
        return !1
      }
      var Xa = function(DD) {
          let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "rrweb";
          return Ha ? function() {
            try {
              return DD(...arguments)
            } catch (DD) {
              if (Ha && !0 === Ha(DD, ED)) return;
              throw DD
            }
          } : DD
        },
        oa = [];

      function La(DD) {
        try {
          if ("composedPath" in DD) {
            const ED = DD.composedPath();
            if (ED.length) return ED[0]
          } else if ("path" in DD && DD.path.length) return DD.path[0]
        } catch (DD) {}
        return DD && DD.target
      }

      function xa(DD, ED) {
        const aD = new qa;
        let cD;
        aD.init(DD);
        try {
          cD = new(ND())(Xa(aD.processMutations.bind(aD)));
          const mD = {
            attributes: !0,
            attributeOldValue: !0,
            characterData: !0,
            characterDataOldValue: !0,
            childList: !0,
            subtree: !0
          };
          return DD.attributeFilter && DD.attributeFilter.length > 0 && (mD.attributeFilter = DD.attributeFilter), cD.observe(ED, mD), oa.push(aD), {
            observer: cD,
            buffer: aD
          }
        } catch (DD) {
          try {
            null == cD || cD.disconnect(), aD.destroy(), aD.reset()
          } catch (DD) {}
          throw DD
        }
      }

      function ia(DD) {
        let {
          scrollCb: ED,
          doc: aD,
          mirror: cD,
          blockClass: mD,
          blockSelector: kD,
          sampling: TD
        } = DD;
        const vD = new Map,
          nD = DD => {
            const TD = La(DD);
            if (!TD || ea(TD, mD, kD, !0)) return;
            const nD = cD.getId(TD);
            let sD, ID;
            if (TD === aD && aD.defaultView) {
              const DD = Ca(aD.defaultView);
              sD = DD.left, ID = DD.top
            } else sD = TD.scrollLeft, ID = TD.scrollTop;
            const uD = `${sD},${ID}`;
            vD.get(nD) !== uD && (vD.set(nD, uD), ED({
              id: nD,
              x: sD,
              y: ID
            }))
          },
          sD = [ka("scroll", Xa(ua(Xa((DD => nD(DD))), TD.scroll || 100)), aD)];
        return "onscrollend" in aD && sD.push(ka("scrollend", Xa(nD), aD)), () => sD.forEach((DD => DD()))
      }

      function za(DD, ED) {
        for (let aD = oa.length - 1; aD >= 0; aD--) {
          const cD = oa[aD];
          if (!cD) continue;
          let mD = cD.bufferBelongsToIframe(DD);
          !mD && ED && ED.has(cD.bufferDoc()) && (mD = !0), mD && (cD.reset(), oa.splice(aD, 1))
        }
      }
      var fa = ["INPUT", "TEXTAREA", "SELECT"],
        la = new WeakMap;

      function ha(DD) {
        return function DD(ED, aD) {
          if (Za("CSSGroupingRule") && ED.parentRule instanceof CSSGroupingRule || Za("CSSMediaRule") && ED.parentRule instanceof CSSMediaRule || Za("CSSSupportsRule") && ED.parentRule instanceof CSSSupportsRule || Za("CSSConditionRule") && ED.parentRule instanceof CSSConditionRule) {
            const cD = Array.from(ED.parentRule.cssRules).indexOf(ED);
            return aD.unshift(cD), DD(ED.parentRule, aD)
          }
          if (ED.parentStyleSheet) {
            const DD = Array.from(ED.parentStyleSheet.cssRules).indexOf(ED);
            aD.unshift(DD)
          }
          return aD
        }(DD, [])
      }

      function Ya(DD, ED, aD) {
        let cD, mD;
        return DD ? (DD.ownerNode ? cD = ED.getId(DD.ownerNode) : mD = aD.getId(DD), {
          styleId: mD,
          id: cD
        }) : {}
      }

      function Ua(DD, ED) {
        let {
          mirror: aD,
          stylesheetManager: cD
        } = DD;
        var mD, kD;
        let TD = null;
        TD = aD.getId("#document" === ED.nodeName ? ED : tD.host(ED));
        const vD = "#document" === ED.nodeName ? null === (mD = ED.defaultView) || void 0 === mD ? void 0 : mD.Document : null === (kD = ED.ownerDocument) || void 0 === kD || null === (kD = kD.defaultView) || void 0 === kD ? void 0 : kD.ShadowRoot,
          nD = (null == vD ? void 0 : vD.prototype) ? Object.getOwnPropertyDescriptor(null == vD ? void 0 : vD.prototype, "adoptedStyleSheets") : void 0;
        return null !== TD && -1 !== TD && vD && nD ? (Object.defineProperty(ED, "adoptedStyleSheets", {
          configurable: nD.configurable,
          enumerable: nD.enumerable,
          get() {
            var DD;
            return null === (DD = nD.get) || void 0 === DD ? void 0 : DD.call(this)
          },
          set(DD) {
            let ED;
            try {
              var aD;
              ED = null === (aD = nD.set) || void 0 === aD ? void 0 : aD.call(this, DD)
            } catch (DD) {
              if (DD && "object" == typeof DD && "NotAllowedError" === DD.name) return;
              throw DD
            }
            if (null !== TD && -1 !== TD) try {
              cD.adoptStyleSheets(DD, TD)
            } catch (DD) {}
            return ED
          }
        }), Xa((() => {
          Object.defineProperty(ED, "adoptedStyleSheets", {
            configurable: nD.configurable,
            enumerable: nD.enumerable,
            get: nD.get,
            set: nD.set
          })
        }))) : () => {}
      }
      var pa = new Set;

      function ga(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const aD = DD.doc.defaultView;
        if (!aD) return () => {};
        let mD, kD;
        ! function(DD, ED) {
          const {
            mutationCb: aD,
            mousemoveCb: cD,
            mouseInteractionCb: mD,
            scrollCb: kD,
            viewportResizeCb: TD,
            inputCb: vD,
            mediaInteractionCb: nD,
            styleSheetRuleCb: sD,
            styleDeclarationCb: ID,
            canvasMutationCb: uD,
            fontCb: yD,
            selectionCb: SD,
            customElementCb: CD
          } = DD;
          DD.mutationCb = function() {
            ED.mutation && ED.mutation(...arguments), aD(...arguments)
          }, DD.mousemoveCb = function() {
            ED.mousemove && ED.mousemove(...arguments), cD(...arguments)
          }, DD.mouseInteractionCb = function() {
            ED.mouseInteraction && ED.mouseInteraction(...arguments), mD(...arguments)
          }, DD.scrollCb = function() {
            ED.scroll && ED.scroll(...arguments), kD(...arguments)
          }, DD.viewportResizeCb = function() {
            ED.viewportResize && ED.viewportResize(...arguments), TD(...arguments)
          }, DD.inputCb = function() {
            ED.input && ED.input(...arguments), vD(...arguments)
          }, DD.mediaInteractionCb = function() {
            ED.mediaInteaction && ED.mediaInteaction(...arguments), nD(...arguments)
          }, DD.styleSheetRuleCb = function() {
            ED.styleSheetRule && ED.styleSheetRule(...arguments), sD(...arguments)
          }, DD.styleDeclarationCb = function() {
            ED.styleDeclaration && ED.styleDeclaration(...arguments), ID(...arguments)
          }, DD.canvasMutationCb = function() {
            ED.canvasMutation && ED.canvasMutation(...arguments), uD(...arguments)
          }, DD.fontCb = function() {
            ED.font && ED.font(...arguments), yD(...arguments)
          }, DD.selectionCb = function() {
            ED.selection && ED.selection(...arguments), SD(...arguments)
          }, DD.customElementCb = function() {
            ED.customElement && ED.customElement(...arguments), CD(...arguments)
          }
        }(DD, ED);
        const TD = [],
          vD = Xa((() => {
            try {
              if (kD) try {
                kD.destroy(), kD.reset()
              } finally {
                const DD = oa.indexOf(kD); - 1 !== DD && oa.splice(DD, 1)
              }
              DD.shadowDomManager.resetForDoc(DD.doc), null == mD || mD.disconnect()
            } finally {
              na(TD)
            }
          })),
          uD = (DD, ED) => {
            const aD = Xa((() => {
              try {
                return ED()
              } catch (ED) {
                throw pa.add(DD), ED
              }
            }))();
            "function" == typeof aD && TD.push(aD)
          };
        try {
          if (DD.recordDOM && uD("mutation", (() => {
              const ED = xa(DD, DD.doc);
              mD = ED.observer, kD = ED.buffer
            })), uD("move", (() => function(DD) {
              let {
                mousemoveCb: ED,
                sampling: aD,
                doc: cD,
                mirror: mD
              } = DD;
              if (!1 === aD.mousemove) return () => {};
              const kD = "number" == typeof aD.mousemove ? aD.mousemove : 50,
                TD = "number" == typeof aD.mousemoveCallback ? aD.mousemoveCallback : 500;
              let vD, sD = [];
              const ID = ua(Xa((DD => {
                  const aD = Date.now() - vD;
                  ED(sD.map((DD => (DD.timeOffset -= aD, DD))), DD), sD = [], vD = null
                })), TD),
                uD = Xa(ua(Xa((DD => {
                  const ED = La(DD),
                    {
                      clientX: aD,
                      clientY: cD
                    } = wa(DD) ? DD.changedTouches[0] : DD;
                  vD || (vD = Sa()), sD.push({
                    x: aD,
                    y: cD,
                    id: mD.getId(ED),
                    timeOffset: Sa() - vD
                  }), ID("undefined" != typeof DragEvent && DD instanceof DragEvent ? nD.Drag : DD instanceof MouseEvent ? nD.MouseMove : nD.TouchMove)
                })), kD, {
                  trailing: !1
                })),
                yD = [ka("mousemove", uD, cD), ka("touchmove", uD, cD), ka("drag", uD, cD)];
              return Xa((() => {
                yD.forEach((DD => DD()))
              }))
            }(DD))), uD("mouseInteraction", (() => function(DD) {
              let {
                mouseInteractionCb: ED,
                doc: aD,
                mirror: mD,
                blockClass: kD,
                blockSelector: TD,
                sampling: vD
              } = DD;
              if (!1 === vD.mouseInteraction) return () => {};
              const nD = !0 === vD.mouseInteraction || void 0 === vD.mouseInteraction ? {} : vD.mouseInteraction,
                uD = [];
              let yD = null;
              return Object.keys(sD).filter((DD => Number.isNaN(Number(DD)) && !DD.endsWith("_Departed") && !1 !== nD[DD])).forEach((DD => {
                let vD = WE(DD);
                const nD = (DD => aD => {
                  const vD = La(aD);
                  if (ea(vD, kD, TD, !0)) return;
                  let nD = null,
                    uD = DD;
                  if ("pointerType" in aD) {
                    switch (aD.pointerType) {
                      case "mouse":
                        nD = ID.Mouse;
                        break;
                      case "touch":
                        nD = ID.Touch;
                        break;
                      case "pen":
                        nD = ID.Pen
                    }
                    nD === ID.Touch && (sD[DD] === sD.MouseDown ? uD = "TouchStart" : sD[DD] === sD.MouseUp && (uD = "TouchEnd"))
                  } else wa(aD) && (nD = ID.Touch);
                  null !== nD ? (yD = nD, (uD.startsWith("Touch") && nD === ID.Touch || uD.startsWith("Mouse") && nD === ID.Mouse) && (nD = null)) : sD[DD] === sD.Click && (nD = yD, yD = null);
                  const SD = wa(aD) ? aD.changedTouches[0] : aD;
                  if (!SD) return;
                  const CD = mD.getId(vD),
                    {
                      clientX: FD,
                      clientY: jD
                    } = SD;
                  Xa(ED)(cD({
                    type: sD[uD],
                    id: CD,
                    x: FD,
                    y: jD
                  }, null !== nD && {
                    pointerType: nD
                  }))
                })(DD);
                if (window.PointerEvent) switch (sD[DD]) {
                  case sD.MouseDown:
                  case sD.MouseUp:
                    vD = vD.replace("mouse", "pointer");
                    break;
                  case sD.TouchStart:
                  case sD.TouchEnd:
                    return
                }
                uD.push(ka(vD, nD, aD))
              })), Xa((() => {
                uD.forEach((DD => DD()))
              }))
            }(DD))), uD("scroll", (() => ia(DD))), uD("viewportResize", (() => function(DD, ED) {
              let {
                viewportResizeCb: aD
              } = DD, {
                win: cD
              } = ED, mD = -1, kD = -1;
              return ka("resize", Xa(ua(Xa((() => {
                const DD = Fa(),
                  ED = ja();
                mD === DD && kD === ED || (aD({
                  width: Number(ED),
                  height: Number(DD)
                }), mD = DD, kD = ED)
              })), 200)), cD)
            }(DD, {
              win: aD
            }))), uD("input", (() => function(DD) {
              let {
                inputCb: ED,
                doc: aD,
                mirror: mD,
                blockClass: kD,
                blockSelector: TD,
                ignoreClass: vD,
                ignoreSelector: nD,
                maskInputOptions: sD,
                maskInputFn: ID,
                sampling: uD,
                userTriggeredOnInput: yD
              } = DD;

              function SD(DD) {
                let ED = La(DD);
                const cD = DD.isTrusted,
                  mD = aD.defaultView;
                if (ED && mD && !(ED instanceof mD.HTMLElement)) return;
                const uD = ED && ED.tagName;
                if (ED && "OPTION" === uD && (ED = tD.parentElement(ED)), !ED || !uD || 0 > fa.indexOf(uD) || ea(ED, kD, TD, !0)) return;
                if (ED.classList.contains(vD) || nD && ED.matches(nD)) return;
                let SD = ED.value,
                  FD = !1;
                const jD = PE(ED) || "";
                "radio" === jD || "checkbox" === jD ? FD = ED.checked : (sD[uD.toLowerCase()] || sD[jD]) && (SD = bE({
                  element: ED,
                  maskInputOptions: sD,
                  tagName: uD,
                  type: jD,
                  value: SD,
                  maskInputFn: ID
                })), CD(ED, yD ? {
                  text: SD,
                  isChecked: FD,
                  userTriggered: cD
                } : {
                  text: SD,
                  isChecked: FD
                });
                const VD = ED.name;
                "radio" === jD && VD && FD && aD.querySelectorAll(`input[type="radio"][name="${VD}"]`).forEach((DD => {
                  if (DD !== ED) {
                    const ED = DD.value;
                    CD(DD, yD ? {
                      text: ED,
                      isChecked: !FD,
                      userTriggered: !1
                    } : {
                      text: ED,
                      isChecked: !FD
                    })
                  }
                }))
              }

              function CD(DD, aD) {
                const kD = la.get(DD);
                if (!kD || kD.text !== aD.text || kD.isChecked !== aD.isChecked) {
                  la.set(DD, aD);
                  const kD = mD.getId(DD);
                  Xa(ED)(cD(cD({}, aD), {}, {
                    id: kD
                  }))
                }
              }
              const FD = ("last" === uD.input ? ["change"] : ["input", "change"]).map((DD => ka(DD, Xa(SD), aD))),
                jD = aD.defaultView;
              if (!jD) return () => {
                FD.forEach((DD => DD()))
              };
              const VD = jD.Object.getOwnPropertyDescriptor(jD.HTMLInputElement.prototype, "value");
              return VD && VD.set && FD.push(...[
                [jD.HTMLInputElement.prototype, "value"],
                [jD.HTMLInputElement.prototype, "checked"],
                [jD.HTMLSelectElement.prototype, "value"],
                [jD.HTMLTextAreaElement.prototype, "value"],
                [jD.HTMLSelectElement.prototype, "selectedIndex"],
                [jD.HTMLOptionElement.prototype, "selected"]
              ].map((DD => ya(DD[0], DD[1], {
                set() {
                  Xa(SD)({
                    target: this,
                    isTrusted: !1
                  })
                }
              }, !1, jD)))), Xa((() => {
                na(FD)
              }))
            }(DD))), uD("mediaInteraction", (() => function(DD) {
              let {
                mediaInteractionCb: ED,
                blockClass: aD,
                blockSelector: cD,
                mirror: mD,
                sampling: kD,
                doc: TD
              } = DD;
              const vD = Xa((DD => ua(Xa((kD => {
                  const TD = La(kD);
                  if (!TD || ea(TD, aD, cD, !0)) return;
                  const {
                    currentTime: vD,
                    volume: nD,
                    muted: sD,
                    playbackRate: ID,
                    loop: uD
                  } = TD;
                  ED({
                    type: DD,
                    id: mD.getId(TD),
                    currentTime: vD,
                    volume: nD,
                    muted: sD,
                    playbackRate: ID,
                    loop: uD
                  })
                })), kD.media || 500))),
                nD = [ka("play", vD(yD.Play), TD), ka("pause", vD(yD.Pause), TD), ka("seeked", vD(yD.Seeked), TD), ka("volumechange", vD(yD.VolumeChange), TD), ka("ratechange", vD(yD.RateChange), TD)];
              return Xa((() => {
                nD.forEach((DD => DD()))
              }))
            }(DD))), DD.recordDOM) {
            const ED = function(DD) {
              const ED = new Map,
                aD = new Set;
              let cD = !0;
              const mD = DD => {
                  if (cD) try {
                    DD()
                  } catch (DD) {}
                },
                kD = DD => {
                  var aD;
                  const cD = ED.get(DD);
                  if (cD) {
                    for (; null === (aD = cD[0]) || void 0 === aD ? void 0 : aD.ready;) {
                      const DD = cD.shift();
                      (null == DD ? void 0 : DD.emit) && mD(DD.emit)
                    }
                    0 === cD.length && ED.delete(DD)
                  }
                };
              return {
                queueMutation(DD, aD) {
                  if (!DD) return void mD(aD);
                  const cD = ED.get(DD);
                  cD ? (cD.push({
                    emit: aD,
                    ready: !0
                  }), kD(DD)) : mD(aD)
                },
                queuePendingMutation(TD, vD, nD) {
                  if (!cD) return () => {};
                  let sD = ED.get(TD);
                  sD || (sD = [], ED.set(TD, sD));
                  const ID = {
                    emit: vD,
                    ready: !1
                  };
                  sD.push(ID);
                  let uD, yD = !1,
                    SD = !1;
                  const CD = () => {
                    yD || SD || (yD = !0, void 0 !== uD && aD.delete(uD), ID.ready = !0, ID.emit = void 0, kD(TD))
                  };
                  try {
                    uD = DD.setTimeout(CD, 5e3), yD || SD ? DD.clearTimeout(uD) : aD.add(uD)
                  } catch (DD) {
                    CD()
                  }
                  return ED => {
                    !SD && cD && (SD = !0, void 0 !== uD && (DD.clearTimeout(uD), aD.delete(uD)), yD ? ED && mD(nD) : (ID.ready = !0, ED || (ID.emit = void 0), kD(TD)))
                  }
                },
                reset() {
                  cD = !1, aD.forEach((ED => DD.clearTimeout(ED))), aD.clear(), ED.clear()
                }
              }
            }(aD);
            TD.push(ED.reset), uD("styleSheet", (() => function(DD, ED) {
              let {
                styleSheetRuleCb: aD,
                mirror: cD,
                stylesheetManager: mD
              } = DD, {
                win: kD,
                mutationQueue: TD
              } = ED;
              if (!kD.CSSStyleSheet || !kD.CSSStyleSheet.prototype) return () => {};
              const vD = kD.CSSStyleSheet.prototype.insertRule;
              kD.CSSStyleSheet.prototype.insertRule = new Proxy(vD, {
                apply: Xa(((DD, ED, kD) => {
                  const [vD] = kD, nD = DD.apply(ED, kD);
                  mD.onCssomSheetMutation(ED);
                  const {
                    id: sD,
                    styleId: ID
                  } = Ya(ED, cD, mD.styleMirror);
                  return (sD && -1 !== sD || ID && -1 !== ID) && TD.queueMutation(ED, (() => aD({
                    id: sD,
                    styleId: ID,
                    adds: [{
                      rule: vD,
                      index: nD
                    }]
                  }))), nD
                }), "host")
              }), kD.CSSStyleSheet.prototype.addRule = function(DD, ED) {
                let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.cssRules.length;
                return kD.CSSStyleSheet.prototype.insertRule.apply(this, [`${DD} { ${ED} }`, aD])
              };
              const nD = kD.CSSStyleSheet.prototype.deleteRule;
              let sD, ID;
              kD.CSSStyleSheet.prototype.deleteRule = new Proxy(nD, {
                apply: Xa(((DD, ED, kD) => {
                  const [vD] = kD, nD = DD.apply(ED, kD);
                  mD.onCssomSheetMutation(ED);
                  const {
                    id: sD,
                    styleId: ID
                  } = Ya(ED, cD, mD.styleMirror);
                  return (sD && -1 !== sD || ID && -1 !== ID) && TD.queueMutation(ED, (() => aD({
                    id: sD,
                    styleId: ID,
                    removes: [{
                      index: vD
                    }]
                  }))), nD
                }), "host")
              }), kD.CSSStyleSheet.prototype.removeRule = function(DD) {
                return kD.CSSStyleSheet.prototype.deleteRule.apply(this, [DD])
              }, kD.CSSStyleSheet.prototype.replace && (sD = kD.CSSStyleSheet.prototype.replace, kD.CSSStyleSheet.prototype.replace = new Proxy(sD, {
                apply: Xa(((DD, ED, kD) => {
                  const [vD] = kD, nD = DD.apply(ED, kD);
                  try {
                    const DD = null == nD ? void 0 : nD.then;
                    if (ED.ownerNode || !nD || "function" != typeof DD) return nD;
                    mD.onCssomSheetMutation(ED);
                    const {
                      id: kD,
                      styleId: sD
                    } = Ya(ED, cD, mD.styleMirror);
                    if (!(kD && -1 !== kD || sD && -1 !== sD)) return nD;
                    const ID = TD.queuePendingMutation(ED, (() => aD({
                      id: kD,
                      styleId: sD,
                      replace: vD
                    })), (() => {
                      const DD = uE(ED);
                      null !== DD && aD({
                        id: kD,
                        styleId: sD,
                        replace: DD
                      })
                    }));
                    try {
                      DD.call(nD, (() => ID(!0)), (() => ID(!1)))
                    } catch (aD) {
                      ID(!1)
                    }
                  } catch (aD) {}
                  return nD
                }), "host")
              })), kD.CSSStyleSheet.prototype.replaceSync && (ID = kD.CSSStyleSheet.prototype.replaceSync, kD.CSSStyleSheet.prototype.replaceSync = new Proxy(ID, {
                apply: Xa(((DD, ED, kD) => {
                  const [vD] = kD, nD = DD.apply(ED, kD);
                  mD.onCssomSheetMutation(ED);
                  const {
                    id: sD,
                    styleId: ID
                  } = Ya(ED, cD, mD.styleMirror);
                  return (sD && -1 !== sD || ID && -1 !== ID) && TD.queueMutation(ED, (() => aD({
                    id: sD,
                    styleId: ID,
                    replaceSync: vD
                  }))), nD
                }), "host")
              }));
              const uD = {};
              Oa("CSSGroupingRule") ? uD.CSSGroupingRule = kD.CSSGroupingRule : (Oa("CSSMediaRule") && (uD.CSSMediaRule = kD.CSSMediaRule), Oa("CSSConditionRule") && (uD.CSSConditionRule = kD.CSSConditionRule), Oa("CSSSupportsRule") && (uD.CSSSupportsRule = kD.CSSSupportsRule));
              const yD = {};
              return Object.entries(uD).forEach((DD => {
                let [ED, kD] = DD;
                yD[ED] = {
                  insertRule: kD.prototype.insertRule,
                  deleteRule: kD.prototype.deleteRule
                }, kD.prototype.insertRule = new Proxy(yD[ED].insertRule, {
                  apply: Xa(((DD, ED, kD) => {
                    const [vD] = kD, nD = DD.apply(ED, kD);
                    mD.onCssomSheetMutation(ED.parentStyleSheet);
                    const {
                      id: sD,
                      styleId: ID
                    } = Ya(ED.parentStyleSheet, cD, mD.styleMirror);
                    if (ED.parentStyleSheet && (sD && -1 !== sD || ID && -1 !== ID)) {
                      const DD = [...ha(ED), nD];
                      TD.queueMutation(ED.parentStyleSheet, (() => aD({
                        id: sD,
                        styleId: ID,
                        adds: [{
                          rule: vD,
                          index: DD
                        }]
                      })))
                    }
                    return nD
                  }), "host")
                }), kD.prototype.deleteRule = new Proxy(yD[ED].deleteRule, {
                  apply: Xa(((DD, ED, kD) => {
                    const [vD] = kD, nD = DD.apply(ED, kD);
                    mD.onCssomSheetMutation(ED.parentStyleSheet);
                    const {
                      id: sD,
                      styleId: ID
                    } = Ya(ED.parentStyleSheet, cD, mD.styleMirror);
                    if (ED.parentStyleSheet && (sD && -1 !== sD || ID && -1 !== ID)) {
                      const DD = [...ha(ED), vD];
                      TD.queueMutation(ED.parentStyleSheet, (() => aD({
                        id: sD,
                        styleId: ID,
                        removes: [{
                          index: DD
                        }]
                      })))
                    }
                    return nD
                  }), "host")
                })
              })), Xa((() => {
                kD.CSSStyleSheet.prototype.insertRule = vD, kD.CSSStyleSheet.prototype.deleteRule = nD, sD && (kD.CSSStyleSheet.prototype.replace = sD), ID && (kD.CSSStyleSheet.prototype.replaceSync = ID), Object.entries(uD).forEach((DD => {
                  let [ED, aD] = DD;
                  aD.prototype.insertRule = yD[ED].insertRule, aD.prototype.deleteRule = yD[ED].deleteRule
                }))
              }))
            }(DD, {
              win: aD,
              mutationQueue: ED
            }))), uD("adoptedStyleSheet", (() => Ua(DD, DD.doc))), uD("styleDeclaration", (() => function(DD, ED) {
              let {
                styleDeclarationCb: aD,
                mirror: cD,
                ignoreCSSAttributes: mD,
                stylesheetManager: kD
              } = DD, {
                win: TD,
                mutationQueue: vD
              } = ED;
              const nD = TD.CSSStyleDeclaration.prototype.setProperty;
              TD.CSSStyleDeclaration.prototype.setProperty = new Proxy(nD, {
                apply: Xa(((DD, ED, TD) => {
                  var nD;
                  const [sD, ID, uD] = TD, yD = DD.apply(ED, TD);
                  if (mD.has(sD)) return yD;
                  const SD = null === (nD = ED.parentRule) || void 0 === nD ? void 0 : nD.parentStyleSheet;
                  kD.onCssomSheetMutation(SD);
                  const {
                    id: CD,
                    styleId: FD
                  } = Ya(SD, cD, kD.styleMirror);
                  if (CD && -1 !== CD || FD && -1 !== FD) {
                    const DD = ha(ED.parentRule);
                    vD.queueMutation(SD, (() => aD({
                      id: CD,
                      styleId: FD,
                      set: {
                        property: sD,
                        value: ID,
                        priority: uD
                      },
                      index: DD
                    })))
                  }
                  return yD
                }), "host")
              });
              const sD = TD.CSSStyleDeclaration.prototype.removeProperty;
              return TD.CSSStyleDeclaration.prototype.removeProperty = new Proxy(sD, {
                apply: Xa(((DD, ED, TD) => {
                  var nD;
                  const [sD] = TD, ID = DD.apply(ED, TD);
                  if (mD.has(sD)) return ID;
                  const uD = null === (nD = ED.parentRule) || void 0 === nD ? void 0 : nD.parentStyleSheet;
                  kD.onCssomSheetMutation(uD);
                  const {
                    id: yD,
                    styleId: SD
                  } = Ya(uD, cD, kD.styleMirror);
                  if (yD && -1 !== yD || SD && -1 !== SD) {
                    const DD = ha(ED.parentRule);
                    vD.queueMutation(uD, (() => aD({
                      id: yD,
                      styleId: SD,
                      remove: {
                        property: sD
                      },
                      index: DD
                    })))
                  }
                  return ID
                }), "host")
              }), Xa((() => {
                TD.CSSStyleDeclaration.prototype.setProperty = nD, TD.CSSStyleDeclaration.prototype.removeProperty = sD
              }))
            }(DD, {
              win: aD,
              mutationQueue: ED
            }))), DD.collectFonts && uD("font", (() => function(DD) {
              let {
                fontCb: ED,
                doc: aD
              } = DD;
              const cD = aD.defaultView;
              if (!cD) return () => {};
              const mD = [],
                kD = new WeakMap,
                TD = cD.FontFace;
              cD.FontFace = function(DD, ED, aD) {
                const cD = new TD(DD, ED, aD);
                return kD.set(cD, {
                  family: DD,
                  buffer: "string" != typeof ED,
                  descriptors: aD,
                  fontSource: "string" == typeof ED ? ED : JSON.stringify(Array.from(new Uint8Array(ED)))
                }), cD
              };
              const vD = GD(aD.fonts, "add", (function(DD) {
                return function(aD) {
                  return setTimeout(Xa((() => {
                    const DD = kD.get(aD);
                    DD && (ED(DD), kD.delete(aD))
                  })), 0), DD.apply(this, [aD])
                }
              }));
              return mD.push((() => {
                cD.FontFace = TD
              })), mD.push(vD), Xa((() => {
                mD.forEach((DD => DD()))
              }))
            }(DD)))
          }
          uD("selection", (() => function(DD) {
            const {
              doc: ED,
              mirror: aD,
              blockClass: cD,
              blockSelector: mD,
              selectionCb: kD
            } = DD;
            let TD = !0;
            const vD = Xa((() => {
              const DD = ED.getSelection();
              if (!DD || TD && (null == DD ? void 0 : DD.isCollapsed)) return;
              TD = DD.isCollapsed || !1;
              const vD = [],
                nD = DD.rangeCount || 0;
              for (let ED = 0; nD > ED; ED++) {
                const {
                  startContainer: kD,
                  startOffset: TD,
                  endContainer: nD,
                  endOffset: sD
                } = DD.getRangeAt(ED);
                ea(kD, cD, mD, !0) || ea(nD, cD, mD, !0) || vD.push({
                  start: aD.getId(kD),
                  startOffset: TD,
                  end: aD.getId(nD),
                  endOffset: sD
                })
              }
              kD({
                zy: vD
              })
            }));
            return vD(), ka("selectionchange", vD)
          }(DD))), uD("customElement", (() => function(DD) {
            let {
              doc: ED,
              customElementCb: aD
            } = DD;
            const cD = ED.defaultView;
            return cD && cD.customElements ? GD(cD.customElements, "define", (function(DD) {
              return function(ED, cD, mD) {
                try {
                  aD({
                    define: {
                      name: ED
                    }
                  })
                } catch (DD) {
                  console.warn(`Custom element callback failed for ${ED}`)
                }
                return DD.apply(this, [ED, cD, mD])
              }
            })) : () => {}
          }(DD)));
          for (const ED of DD.plugins) uD(`plugin:${ED.name}`, (() => ED.observer(ED.callback, aD, ED.options)))
        } catch (DD) {
          try {
            vD()
          } catch (DD) {}
          throw DD
        }
        return vD
      }

      function Za(DD) {
        return void 0 !== window[DD]
      }

      function Oa(DD) {
        return Boolean(void 0 !== window[DD] && window[DD].prototype && "insertRule" in window[DD].prototype && "deleteRule" in window[DD].prototype)
      }
      var da = class {
          constructor(DD) {
            mE(this, "generateIdFn", void 0), mE(this, "iframeRemoteIdToLocalIdMap", new WeakMap), mE(this, "iframeLocalIdToRemoteIdMap", new WeakMap), this.generateIdFn = DD
          }
          getId(DD, ED, aD, cD) {
            if (0 > ED) return ED;
            const mD = aD || this.getRemoteIdToLocalIdMap(DD),
              kD = cD || this.getLocalIdToRemoteIdMap(DD);
            let TD = mD.get(ED);
            return void 0 === TD && (TD = this.generateIdFn(), mD.set(ED, TD), kD.set(TD, ED)), TD
          }
          getIds(DD, ED) {
            const aD = this.getRemoteIdToLocalIdMap(DD),
              cD = this.getLocalIdToRemoteIdMap(DD);
            return ED.map((ED => this.getId(DD, ED, aD, cD)))
          }
          getRemoteId(DD, ED, aD) {
            var cD;
            return "number" != typeof ED || 0 > ED ? ED : null !== (cD = (aD || this.getLocalIdToRemoteIdMap(DD)).get(ED)) && void 0 !== cD ? cD : -1
          }
          getRemoteIds(DD, ED) {
            const aD = this.getLocalIdToRemoteIdMap(DD);
            return ED.map((ED => this.getRemoteId(DD, ED, aD)))
          }
          reset(DD) {
            if (!DD) return this.iframeRemoteIdToLocalIdMap = new WeakMap, void(this.iframeLocalIdToRemoteIdMap = new WeakMap);
            this.iframeRemoteIdToLocalIdMap.delete(DD), this.iframeLocalIdToRemoteIdMap.delete(DD)
          }
          getRemoteIdToLocalIdMap(DD) {
            let ED = this.iframeRemoteIdToLocalIdMap.get(DD);
            return ED || (ED = new Map, this.iframeRemoteIdToLocalIdMap.set(DD, ED)), ED
          }
          getLocalIdToRemoteIdMap(DD) {
            let ED = this.iframeLocalIdToRemoteIdMap.get(DD);
            return ED || (ED = new Map, this.iframeLocalIdToRemoteIdMap.set(DD, ED)), ED
          }
        },
        Dc = class {
          constructor(DD) {
            mE(this, "iframes", new WeakMap), mE(this, "crossOriginIframeMap", new WeakMap), mE(this, "crossOriginIframeMirror", new da(RE)), mE(this, "crossOriginIframeStyleMirror", void 0), mE(this, "crossOriginIframeRootIdMap", new WeakMap), mE(this, "mirror", void 0), mE(this, "mutationCb", void 0), mE(this, "wrappedEmit", void 0), mE(this, "loadListener", void 0), mE(this, "pageHideListener", void 0), mE(this, "stylesheetManager", void 0), mE(this, "recordCrossOriginIframes", void 0), mE(this, "messageHandler", void 0), mE(this, "nestedIframeListeners", new Map), mE(this, "attachedWindows", new WeakMap), mE(this, "attachedDocuments", new WeakMap), mE(this, "attachedIframes", new Map), mE(this, "loadListenerDisposers", new WeakMap), mE(this, "iframeElementsById", new Map), mE(this, "pageHideHandlers", new WeakMap), this.mutationCb = DD.mutationCb, this.wrappedEmit = DD.wrappedEmit, this.stylesheetManager = DD.stylesheetManager, this.recordCrossOriginIframes = DD.recordCrossOriginIframes, this.crossOriginIframeStyleMirror = new da(this.stylesheetManager.styleMirror.generateId.bind(this.stylesheetManager.styleMirror)), this.mirror = DD.mirror, this.messageHandler = this.handleMessage.bind(this), this.recordCrossOriginIframes && window.addEventListener("message", this.messageHandler)
          }
          addIframe(DD) {
            this.iframes.set(DD, !0), DD.contentWindow && this.crossOriginIframeMap.set(DD.contentWindow, DD)
          }
          registerLoadListenerDisposer(DD, ED) {
            let aD = this.loadListenerDisposers.get(DD);
            aD || (aD = new Set, this.loadListenerDisposers.set(DD, aD)), aD.add(ED);
            const cD = this.mirror.getId(DD); - 1 !== cD && this.iframeElementsById.set(cD, DD)
          }
          getIframeElementById(DD) {
            var ED, aD, cD;
            return null !== (ED = null !== (aD = null === (cD = this.attachedIframes.get(DD)) || void 0 === cD ? void 0 : cD.element) && void 0 !== aD ? aD : this.iframeElementsById.get(DD)) && void 0 !== ED ? ED : null
          }
          forgetIframeId(DD) {
            this.attachedIframes.delete(DD), this.iframeElementsById.delete(DD)
          }
          disposeLoadListeners(DD) {
            const ED = this.loadListenerDisposers.get(DD);
            ED && (ED.forEach((DD => va(DD))), this.loadListenerDisposers.delete(DD))
          }
          removePageHideListener(DD) {
            const ED = this.pageHideHandlers.get(DD);
            ED && (ED.forEach((DD => {
              let {
                win: ED,
                handler: aD
              } = DD;
              Ta(ED, "pagehide", aD)
            })), this.pageHideHandlers.delete(DD))
          }
          addLoadListener(DD) {
            this.loadListener = DD
          }
          addPageHideListener(DD) {
            this.pageHideListener = DD
          }
          removeLoadListener() {
            this.loadListener = void 0
          }
          trackIframeContent(DD, ED) {
            const aD = this.mirror.getId(DD);
            return this.attachedIframes.set(aD, {
              element: DD,
              content: ED
            }), aD
          }
          attachIframe(DD, ED) {
            var aD;
            const cD = this.trackIframeContent(DD, ED);
            if (DD.contentDocument) {
              let ED = this.attachedDocuments.get(DD);
              ED || (ED = new Set, this.attachedDocuments.set(DD, ED)), ED.add(DD.contentDocument)
            }
            this.mutationCb({
              adds: [{
                parentId: cD,
                nextId: null,
                node: ED
              }],
              removes: [],
              texts: [],
              attributes: [],
              isAttachIframe: !0
            });
            const mD = DD.contentWindow;
            if (this.recordCrossOriginIframes && mD && !this.nestedIframeListeners.has(mD)) {
              const ED = this.handleMessage.bind(this);
              va((() => {
                mD.addEventListener("message", ED), this.nestedIframeListeners.set(mD, ED);
                let aD = this.attachedWindows.get(DD);
                aD || (aD = new Set, this.attachedWindows.set(DD, aD)), aD.add(mD)
              }))
            }
            va((() => {
              const ED = DD.contentWindow;
              if (!ED) return;
              let aD = this.pageHideHandlers.get(DD);
              if (aD)
                for (const DD of aD)
                  if (DD.win === ED) return;
              const cD = () => {
                var ED;
                null === (ED = this.pageHideListener) || void 0 === ED || ED.call(this, DD), DD.contentDocument && this.mirror.removeNodeFromMap(DD.contentDocument)
              };
              ED.addEventListener("pagehide", cD), aD || (aD = new Set, this.pageHideHandlers.set(DD, aD)), aD.add({
                win: ED,
                handler: cD
              })
            })), null === (aD = this.loadListener) || void 0 === aD || aD.call(this, DD), DD.contentDocument && DD.contentDocument.adoptedStyleSheets && DD.contentDocument.adoptedStyleSheets.length > 0 && this.stylesheetManager.adoptStyleSheets(DD.contentDocument.adoptedStyleSheets, this.mirror.getId(DD.contentDocument))
          }
          handleMessage(DD) {
            const ED = DD;
            if ("rrweb" !== ED.data.type || ED.origin !== ED.data.origin) return;
            if (!DD.source) return;
            const aD = this.crossOriginIframeMap.get(DD.source);
            if (!aD) return;
            const cD = this.transformCrossOriginEvent(aD, ED.data.event);
            cD && this.wrappedEmit(cD, ED.data.isCheckout)
          }
          transformCrossOriginEvent(DD, ED) {
            switch (ED.type) {
              case vD.FullSnapshot: {
                this.crossOriginIframeMirror.reset(DD), this.crossOriginIframeStyleMirror.reset(DD), this.replaceIdOnNode(ED.data.node, DD);
                const aD = ED.data.node.id;
                return this.crossOriginIframeRootIdMap.set(DD, aD), this.patchRootIdOnNode(ED.data.node, aD), this.trackIframeContent(DD, ED.data.node), {
                  timestamp: ED.timestamp,
                  type: vD.IncrementalSnapshot,
                  data: {
                    source: nD.Mutation,
                    adds: [{
                      parentId: this.mirror.getId(DD),
                      nextId: null,
                      node: ED.data.node
                    }],
                    removes: [],
                    texts: [],
                    attributes: [],
                    isAttachIframe: !0
                  }
                }
              }
              case vD.Meta:
              case vD.Load:
              case vD.DomContentLoaded:
                return !1;
              case vD.Plugin:
                return ED;
              case vD.Custom:
                return this.replaceIds(ED.data.payload, DD, ["id", "parentId", "previousId", "nextId"]), ED;
              case vD.IncrementalSnapshot:
                switch (ED.data.source) {
                  case nD.Mutation:
                    return ED.data.adds.forEach((ED => {
                      this.replaceIds(ED, DD, ["parentId", "nextId", "previousId"]), this.replaceIdOnNode(ED.node, DD);
                      const aD = this.crossOriginIframeRootIdMap.get(DD);
                      aD && this.patchRootIdOnNode(ED.node, aD)
                    })), ED.data.removes.forEach((ED => {
                      this.replaceIds(ED, DD, ["parentId", "id"])
                    })), ED.data.attributes.forEach((ED => {
                      this.replaceIds(ED, DD, ["id"])
                    })), ED.data.texts.forEach((ED => {
                      this.replaceIds(ED, DD, ["id"])
                    })), ED;
                  case nD.Drag:
                  case nD.TouchMove:
                  case nD.MouseMove:
                    return ED.data.positions.forEach((ED => {
                      this.replaceIds(ED, DD, ["id"])
                    })), ED;
                  case nD.ViewportResize:
                    return !1;
                  case nD.MediaInteraction:
                  case nD.MouseInteraction:
                  case nD.Scroll:
                  case nD.CanvasMutation:
                  case nD.Input:
                    return this.replaceIds(ED.data, DD, ["id"]), ED;
                  case nD.StyleSheetRule:
                  case nD.StyleDeclaration:
                    return this.replaceIds(ED.data, DD, ["id"]), this.replaceStyleIds(ED.data, DD, ["styleId"]), ED;
                  case nD.Font:
                    return ED;
                  case nD.Selection:
                    return ED.data.zy.forEach((ED => {
                      this.replaceIds(ED, DD, ["start", "end"])
                    })), ED;
                  case nD.AdoptedStyleSheet:
                    var aD;
                    return this.replaceIds(ED.data, DD, ["id"]), this.replaceStyleIds(ED.data, DD, ["styleIds"]), null === (aD = ED.data.styles) || void 0 === aD || aD.forEach((ED => {
                      this.replaceStyleIds(ED, DD, ["styleId"])
                    })), ED
                }
            }
            return !1
          }
          replace(DD, ED, aD, cD) {
            for (const mD of cD)(Array.isArray(ED[mD]) || "number" == typeof ED[mD]) && (ED[mD] = Array.isArray(ED[mD]) ? DD.getIds(aD, ED[mD]) : DD.getId(aD, ED[mD]));
            return ED
          }
          replaceIds(DD, ED, aD) {
            return this.replace(this.crossOriginIframeMirror, DD, ED, aD)
          }
          replaceStyleIds(DD, ED, aD) {
            return this.replace(this.crossOriginIframeStyleMirror, DD, ED, aD)
          }
          replaceIdOnNode(DD, ED) {
            this.replaceIds(DD, ED, ["id", "rootId"]), "childNodes" in DD && DD.childNodes.forEach((DD => {
              this.replaceIdOnNode(DD, ED)
            }))
          }
          patchRootIdOnNode(DD, ED) {
            DD.type === SD.Document || DD.rootId || (DD.rootId = ED), "childNodes" in DD && DD.childNodes.forEach((DD => {
              this.patchRootIdOnNode(DD, ED)
            }))
          }
          removeIframeById(DD) {
            const ED = this.attachedIframes.get(DD),
              aD = (null == ED ? void 0 : ED.element) || this.iframeElementsById.get(DD) || this.mirror.getNode(DD);
            if (this.iframeElementsById.delete(DD), aD) {
              const DD = aD.contentWindow,
                ED = this.attachedWindows.get(aD);
              ED && (ED.forEach((DD => {
                const ED = this.nestedIframeListeners.get(DD);
                ED && (Ta(DD, "message", ED), this.nestedIframeListeners.delete(DD)), this.crossOriginIframeMap.delete(DD)
              })), this.attachedWindows.delete(aD)), DD && this.nestedIframeListeners.has(DD) && (Ta(DD, "message", this.nestedIframeListeners.get(DD)), this.nestedIframeListeners.delete(DD)), DD && this.crossOriginIframeMap.delete(DD), this.iframes.delete(aD), this.disposeLoadListeners(aD), this.removePageHideListener(aD);
              const cD = this.attachedDocuments.get(aD);
              cD && (cD.forEach((DD => {
                va((() => this.mirror.removeNodeFromMap(DD)))
              })), va((() => za(aD, cD))), this.attachedDocuments.delete(aD))
            }
            ED && this.attachedIframes.delete(DD)
          }
          cleanupDetachedIframes() {
            if (0 === this.attachedIframes.size) return;
            const DD = [];
            this.attachedIframes.forEach(((ED, aD) => {
              this.mirror.has(aD) || DD.push(aD)
            })), DD.forEach((DD => this.removeIframeById(DD)))
          }
          reattachIframes() {
            this.attachedIframes.forEach(((DD, ED) => {
              let {
                content: aD
              } = DD;
              this.mirror.has(ED) ? this.mutationCb({
                adds: [{
                  parentId: ED,
                  nextId: null,
                  node: aD
                }],
                removes: [],
                texts: [],
                attributes: [],
                isAttachIframe: !0
              }) : this.attachedIframes.delete(ED)
            }))
          }
          destroy() {
            this.recordCrossOriginIframes && Ta(window, "message", this.messageHandler), this.nestedIframeListeners.forEach(((DD, ED) => {
              Ta(ED, "message", DD)
            })), this.nestedIframeListeners.clear();
            const DD = new Set;
            this.iframeElementsById.forEach((ED => DD.add(ED))), this.attachedIframes.forEach((ED => {
              let {
                element: aD
              } = ED;
              return DD.add(aD)
            })), DD.forEach((DD => {
              this.disposeLoadListeners(DD), this.removePageHideListener(DD)
            })), this.crossOriginIframeMirror.reset(), this.crossOriginIframeStyleMirror.reset(), this.attachedIframes.clear(), this.crossOriginIframeMap = new WeakMap, this.iframes = new WeakMap, this.crossOriginIframeRootIdMap = new WeakMap, this.loadListenerDisposers = new WeakMap, this.pageHideHandlers = new WeakMap, this.attachedDocuments = new WeakMap, this.attachedWindows = new WeakMap, this.iframeElementsById = new Map
          }
        },
        Ec = class {
          constructor(DD) {
            mE(this, "shadowDoms", new WeakSet), mE(this, "mutationCb", void 0), mE(this, "scrollCb", void 0), mE(this, "bypassOptions", void 0), mE(this, "mirror", void 0), mE(this, "restoreHandlers", []), this.mutationCb = DD.mutationCb, this.scrollCb = DD.scrollCb, this.bypassOptions = DD.bypassOptions, this.mirror = DD.mirror, this.init()
          }
          init() {
            this.reset(), this.patchAttachShadow(Element, document)
          }
          addShadowRoot(DD, ED) {
            var aD, mD;
            if (!vE(DD)) return;
            if (this.shadowDoms.has(DD)) return;
            this.shadowDoms.add(DD);
            const kD = null !== (aD = null === (mD = tD.host(DD)) || void 0 === mD ? void 0 : mD.ownerDocument) && void 0 !== aD ? aD : ED,
              {
                observer: TD,
                buffer: vD
              } = xa(cD(cD({}, this.bypassOptions), {}, {
                doc: kD,
                mutationCb: this.mutationCb,
                mirror: this.mirror,
                shadowDomManager: this
              }), DD);
            this.restoreHandlers.push({
              doc: kD,
              handler() {
                TD.disconnect(), vD.destroy(), vD.releaseCanvasManager();
                const DD = oa.indexOf(vD); - 1 !== DD && oa.splice(DD, 1)
              }
            }), this.restoreHandlers.push({
              doc: kD,
              handler: ia(cD(cD({}, this.bypassOptions), {}, {
                scrollCb: this.scrollCb,
                doc: DD,
                mirror: this.mirror
              }))
            }), setTimeout((() => {
              DD.adoptedStyleSheets && DD.adoptedStyleSheets.length > 0 && this.bypassOptions.stylesheetManager.adoptStyleSheets(DD.adoptedStyleSheets, this.mirror.getId(tD.host(DD))), this.restoreHandlers.push({
                doc: kD,
                handler: Ua({
                  mirror: this.mirror,
                  stylesheetManager: this.bypassOptions.stylesheetManager
                }, DD)
              })
            }), 0)
          }
          observeAttachShadow(DD) {
            va((() => {
              const ED = DD.contentWindow,
                aD = DD.contentDocument;
              ED && aD && this.patchAttachShadow(ED.Element, aD)
            }))
          }
          patchAttachShadow(DD, ED) {
            const aD = this;
            this.restoreHandlers.push({
              doc: ED,
              handler: GD(DD.prototype, "attachShadow", (function(DD) {
                return function(cD) {
                  const mD = DD.call(this, cD),
                    kD = tD.shadowRoot(this);
                  return kD && ta(this) && aD.addShadowRoot(kD, ED), mD
                }
              }))
            })
          }
          reset() {
            this.restoreHandlers.forEach((DD => {
              let {
                handler: ED
              } = DD;
              try {
                ED()
              } catch (ED) {}
            })), this.restoreHandlers = [], this.shadowDoms = new WeakSet
          }
          resetForDoc(DD) {
            const ED = [];
            for (const aD of this.restoreHandlers)
              if (aD.doc === DD) try {
                aD.handler()
              } catch (DD) {} else ED.push(aD);
            this.restoreHandlers = ED
          }
        },
        ac = "skip-frame";

      function cc(DD) {
        if ("object" != typeof DD || null === DD) return !1;
        const {
          x: ED,
          y: aD,
          width: cD,
          height: mD
        } = DD;
        return Number.isFinite(ED) && Number.isFinite(aD) && Number.isFinite(cD) && Number.isFinite(mD) && cD >= 0 && mD >= 0
      }
      for (var mc = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", kc = "undefined" == typeof Uint8Array ? [] : new Uint8Array(256), Tc = 0; 64 > Tc; Tc++) kc[mc.charCodeAt(Tc)] = Tc;
      var vc = function(DD) {
          var ED, aD = new Uint8Array(DD),
            cD = aD.length,
            mD = "";
          for (ED = 0; cD > ED; ED += 3) mD += mc[aD[ED] >> 2], mD += mc[(3 & aD[ED]) << 4 | aD[ED + 1] >> 4], mD += mc[(15 & aD[ED + 1]) << 2 | aD[ED + 2] >> 6], mD += mc[63 & aD[ED + 2]];
          return cD % 3 == 2 ? mD = mD.substring(0, mD.length - 1) + "=" : cD % 3 == 1 && (mD = mD.substring(0, mD.length - 2) + "=="), mD
        },
        nc = !1,
        sc = new Map,
        Ic = (DD, ED, aD) => {
          if (!DD || !Sc(DD, ED) && "object" != typeof DD) return;
          const cD = function(DD, ED) {
            let aD = sc.get(DD);
            return aD || (aD = new Map, sc.set(DD, aD)), aD.has(ED) || aD.set(ED, []), aD.get(ED)
          }(aD, DD.constructor.name);
          let mD = cD.indexOf(DD);
          return -1 === mD && (mD = cD.length, cD.push(DD)), mD
        };

      function uc(DD, ED, aD, cD) {
        if (DD instanceof Array) return DD.map((DD => uc(DD, ED, aD, cD)));
        if (null === DD) return DD;
        if (DD instanceof Float32Array || DD instanceof Float64Array || DD instanceof Int32Array || DD instanceof Uint32Array || DD instanceof Uint8Array || DD instanceof Uint16Array || DD instanceof Int16Array || DD instanceof Int8Array || DD instanceof Uint8ClampedArray) return {
          rr_type: DD.constructor.name,
          args: [Object.values(DD)]
        };
        if (DD instanceof ArrayBuffer) return {
          rr_type: DD.constructor.name,
          base64: vc(DD)
        };
        if (DD instanceof DataView) return {
          rr_type: DD.constructor.name,
          args: [uc(DD.buffer, ED, aD, cD), DD.byteOffset, DD.byteLength]
        };
        if (DD instanceof HTMLImageElement) {
          const ED = DD.constructor.name,
            {
              src: aD
            } = DD;
          return {
            rr_type: ED,
            src: aD
          }
        }
        if (DD instanceof HTMLCanvasElement) {
          const ED = "HTMLImageElement";
          let aD;
          try {
            aD = DD.toDataURL(cD.type, cD.quality)
          } catch (DD) {
            throw function(DD) {
              "SecurityError" === (null == DD ? void 0 : DD.name) ? nc || (nc = !0, console.warn("[replay] canvas capture: skipping a canvas draw because its pixels cannot be read. A cross-origin image or video drawn into it taints it.", DD)): console.warn("[replay] canvas capture: skipping a canvas draw because its pixels cannot be read.", DD)
            }(DD), DD
          }
          return {
            rr_type: ED,
            src: aD
          }
        }
        return DD instanceof ImageData ? {
          rr_type: DD.constructor.name,
          args: [uc(DD.data, ED, aD, cD), DD.width, DD.height]
        } : Sc(DD, ED) || "object" == typeof DD ? {
          rr_type: DD.constructor.name,
          index: Ic(DD, ED, aD)
        } : DD
      }
      var yc = (DD, ED, aD, cD) => DD.map((DD => uc(DD, ED, aD, cD))),
        Sc = (DD, ED) => {
          const aD = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject", "WebGLVertexArrayObjectOES"].filter((DD => "function" == typeof ED[DD]));
          return Boolean(aD.find((aD => DD instanceof ED[aD])))
        },
        Cc = ["webgl", "webgl2"];

      function Fc(DD) {
        return "nodeType" in DD
      }

      function jc(DD, ED, aD, mD) {
        const kD = [];
        try {
          if (mD) {
            const mD = function(DD, ED, aD) {
              const mD = DD.GPUCanvasContext;
              if ((null == mD ? void 0 : mD.prototype) && "function" == typeof mD.prototype.configure) return GD(mD.prototype, "configure", (function(mD) {
                return function(kD) {
                  const TD = function(DD) {
                    const {
                      canvas: ED
                    } = DD;
                    return ED && "object" == typeof ED ? ED : null
                  }(this);
                  if (!TD || Fc(TD) && ea(TD, ED, aD, !0)) return mD.call(this, kD);
                  Fc(TD) && !("__context" in TD) && (TD.__context = "webgpu");
                  const vD = function(DD) {
                    const ED = DD.GPUTextureUsage;
                    return ED ? ED.COPY_SRC | ED.RENDER_ATTACHMENT : null
                  }(DD);
                  return mD.call(this, null !== vD && kD ? cD(cD({}, kD), {}, {
                    usage: "number" == typeof kD.usage ? kD.usage | vD : vD
                  }) : kD)
                }
              }))
            }(DD, ED, aD);
            mD && kD.push(mD)
          }
          const TD = GD(DD.HTMLCanvasElement.prototype, "getContext", (function(DD) {
            return function(cD) {
              const kD = function(DD) {
                return "experimental-webgl" === DD ? "webgl" : DD
              }(cD);
              for (var TD = arguments.length, vD = new Array(TD > 1 ? TD - 1 : 0), nD = 1; nD < TD; nD++) vD[nD - 1] = arguments[nD];
              if (!ea(this, ED, aD, !0) && ("__context" in this || (this.__context = kD), mD && Cc.includes(kD)))
                if (vD[0] && "object" == typeof vD[0]) {
                  const DD = vD[0];
                  DD.preserveDrawingBuffer || (DD.preserveDrawingBuffer = !0)
                } else vD.splice(0, 1, {
                  preserveDrawingBuffer: !0
                });
              return DD.apply(this, [cD, ...vD])
            }
          }));
          kD.push(TD)
        } catch (DD) {
          console.warn("failed to patch HTMLCanvasElement.prototype.getContext")
        }
        return () => {
          kD.forEach((DD => DD()))
        }
      }

      function Vc(DD, ED, aD, cD, mD, kD, TD) {
        const vD = [],
          nD = Object.getOwnPropertyNames(DD);
        for (const sD of nD)
          if (!["isContextLost", "canvas", "drawingBufferWidth", "drawingBufferHeight"].includes(sD)) try {
            if ("function" != typeof DD[sD]) continue;
            const nD = GD(DD, sD, (function(DD) {
              return function() {
                for (var vD = arguments.length, nD = new Array(vD), ID = 0; ID < vD; ID++) nD[ID] = arguments[ID];
                const uD = DD.apply(this, nD);
                if (Ic(uD, kD, this), this.canvas && "tagName" in this.canvas && !ea(this.canvas, cD, mD, !0)) {
                  let cD;
                  try {
                    cD = yc(nD, kD, this, TD)
                  } catch (DD) {}
                  cD && aD(this.canvas, {
                    type: ED,
                    property: sD,
                    args: cD
                  })
                }
                return uD
              }
            }));
            vD.push(nD)
          } catch (kD) {
            const TD = ya(DD, sD, {
              set(DD) {
                this.canvas && "tagName" in this.canvas && !ea(this.canvas, cD, mD, !0) && aD(this.canvas, {
                  type: ED,
                  property: sD,
                  args: [DD],
                  setter: !0
                })
              }
            });
            vD.push(TD)
          }
        return vD
      }
      var ec = '(function() {\n\t//#region ../../../../../../setup-pnpm/node_modules/.bin/store/v11/links/@/base64-arraybuffer/1.0.2/f63fa6b5c318cf1c9f6bdd1d4292ad2f15f76f2ec78475025a2d44070e896fe9/node_modules/base64-arraybuffer/dist/base64-arraybuffer.es5.js\n\tvar chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";\n\tvar lookup = typeof Uint8Array === "undefined" ? [] : /* @__PURE__ */ new Uint8Array(256);\n\tfor (var i = 0; i < chars.length; i++) lookup[chars.charCodeAt(i)] = i;\n\tvar encode = function(arraybuffer) {\n\t\tvar bytes = new Uint8Array(arraybuffer), i, len = bytes.length, base64 = "";\n\t\tfor (i = 0; i < len; i += 3) {\n\t\t\tbase64 += chars[bytes[i] >> 2];\n\t\t\tbase64 += chars[(bytes[i] & 3) << 4 | bytes[i + 1] >> 4];\n\t\t\tbase64 += chars[(bytes[i + 1] & 15) << 2 | bytes[i + 2] >> 6];\n\t\t\tbase64 += chars[bytes[i + 2] & 63];\n\t\t}\n\t\tif (len % 3 === 2) base64 = base64.substring(0, base64.length - 1) + "=";\n\t\telse if (len % 3 === 1) base64 = base64.substring(0, base64.length - 2) + "==";\n\t\treturn base64;\n\t};\n\t//#endregion\n\t//#region ../rrweb/src/record/workers/image-bitmap-data-url-worker.ts\n\tconst lastFingerprintMap = /* @__PURE__ */ new Map();\n\tconst transparentFingerprintMap = /* @__PURE__ */ new Map();\n\tconst lastSentAtMap = /* @__PURE__ */ new Map();\n\tconst PROVIDER_KEYFRAME_INTERVAL_MS = 3e4;\n\tfunction hashPixels(data) {\n\t\tconst view = new Uint32Array(data.buffer, data.byteOffset, data.byteLength >>> 2);\n\t\tlet primaryHash = 2166136261;\n\t\tlet secondaryHash = 2654435769;\n\t\tfor (let i = 0; i < view.length; i++) {\n\t\t\tprimaryHash ^= view[i];\n\t\t\tprimaryHash = Math.imul(primaryHash, 16777619);\n\t\t\tsecondaryHash ^= view[i];\n\t\t\tsecondaryHash = Math.imul(secondaryHash, 2246822507);\n\t\t}\n\t\treturn `${(primaryHash >>> 0).toString(16)}:${(secondaryHash >>> 0).toString(16)}`;\n\t}\n\tfunction frameFingerprint(width, height, data) {\n\t\treturn `${width}x${height}:${hashPixels(data)}`;\n\t}\n\tfunction transparentFingerprint(width, height) {\n\t\tconst pixelCount = width * height;\n\t\tlet hash = transparentFingerprintMap.get(pixelCount);\n\t\tif (hash === void 0) {\n\t\t\thash = hashPixels(new Uint8ClampedArray(pixelCount * 4));\n\t\t\ttransparentFingerprintMap.set(pixelCount, hash);\n\t\t}\n\t\treturn `${width}x${height}:${hash}`;\n\t}\n\tconst worker = self;\n\tlet reusableCanvas = null;\n\tlet reusableCtx = null;\n\tworker.onmessage = async function(e) {\n\t\tif ("resetFrameDedup" in e.data) {\n\t\t\tlastFingerprintMap.clear();\n\t\t\treturn;\n\t\t}\n\t\tif ("OffscreenCanvas" in globalThis) {\n\t\t\tconst { id, bitmap, width, height, displayWidth, displayHeight, dataURLOptions, maskRegions } = e.data;\n\t\t\ttry {\n\t\t\t\tif (!reusableCanvas || reusableCanvas.width !== width || reusableCanvas.height !== height) {\n\t\t\t\t\treusableCanvas = new OffscreenCanvas(width, height);\n\t\t\t\t\treusableCtx = reusableCanvas.getContext("2d", { willReadFrequently: true });\n\t\t\t\t}\n\t\t\t\tconst ctx = reusableCtx;\n\t\t\t\tctx.clearRect(0, 0, width, height);\n\t\t\t\tctx.drawImage(bitmap, 0, 0);\n\t\t\t\tbitmap.close();\n\t\t\t\tif (maskRegions) {\n\t\t\t\t\tctx.fillStyle = "black";\n\t\t\t\t\tfor (const region of maskRegions) ctx.fillRect(region.x, region.y, region.width, region.height);\n\t\t\t\t}\n\t\t\t\tconst fingerprint = frameFingerprint(width, height, ctx.getImageData(0, 0, width, height).data);\n\t\t\t\tif (fingerprint === (lastFingerprintMap.get(id) ?? transparentFingerprint(width, height))) {\n\t\t\t\t\tconst lastSentAt = lastSentAtMap.get(id);\n\t\t\t\t\tif (!(maskRegions !== void 0 && lastSentAt !== void 0 && Date.now() - lastSentAt >= PROVIDER_KEYFRAME_INTERVAL_MS)) return worker.postMessage({ id });\n\t\t\t\t}\n\t\t\t\tconst blob = await reusableCanvas.convertToBlob(dataURLOptions);\n\t\t\t\tconst arrayBuffer = await blob.arrayBuffer();\n\t\t\t\tworker.postMessage({\n\t\t\t\t\tid,\n\t\t\t\t\ttype: blob.type,\n\t\t\t\t\tbase64: encode(arrayBuffer),\n\t\t\t\t\tdisplayWidth,\n\t\t\t\t\tdisplayHeight\n\t\t\t\t});\n\t\t\t\tlastFingerprintMap.set(id, fingerprint);\n\t\t\t\tlastSentAtMap.set(id, Date.now());\n\t\t\t} catch {\n\t\t\t\tworker.postMessage({ id });\n\t\t\t}\n\t\t} else {\n\t\t\te.data.bitmap.close();\n\t\t\treturn worker.postMessage({ id: e.data.id });\n\t\t}\n\t};\n\t//#endregion\n})();\n',
        bc = "undefined" != typeof self && self.Blob && new Blob(["(self.URL || self.webkitURL).revokeObjectURL(self.location.href);", ec], {
          type: "text/javascript;charset=utf-8"
        });

      function Wc(DD) {
        let ED;
        try {
          if (ED = bc && (self.URL || self.webkitURL).createObjectURL(bc), !ED) throw "";
          const aD = new Worker(ED, {
            name: null == DD ? void 0 : DD.name
          });
          return aD.addEventListener("error", (() => {
            (self.URL || self.webkitURL).revokeObjectURL(ED)
          })), aD
        } catch (ED) {
          return new Worker("data:text/javascript;charset=utf-8," + encodeURIComponent(ec), {
            name: null == DD ? void 0 : DD.name
          })
        }
      }
      var wc = "A page CSP that omits blob: from worker-src or script-src blocks it";

      function Mc(DD) {
        for (var ED = arguments.length, aD = new Array(ED > 1 ? ED - 1 : 0), cD = 1; cD < ED; cD++) aD[cD - 1] = arguments[cD];
        console.warn(`[replay] canvas capture: ${DD}`, ...aD)
      }
      var Ac, Pc, Nc, Gc = class {
          onFullSnapshot() {
            var DD;
            null === (DD = this.resetFrameDedup) || void 0 === DD || DD.call(this)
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
          constructor(DD) {
            mE(this, "pendingCanvasMutations", new Map), mE(this, "rafStamps", {
              latestId: 0,
              invokeId: null
            }), mE(this, "mirror", void 0), mE(this, "mutationCb", void 0), mE(this, "resetObservers", void 0), mE(this, "frozen", !1), mE(this, "locked", !1), mE(this, "rafIdTimestamp", null), mE(this, "rafIdFlush", null), mE(this, "refCount", 0), mE(this, "torndown", !1), mE(this, "resetFrameDedup", null), mE(this, "processMutation", ((DD, ED) => {
              (this.rafStamps.invokeId && this.rafStamps.latestId !== this.rafStamps.invokeId || !this.rafStamps.invokeId) && (this.rafStamps.invokeId = this.rafStamps.latestId), this.pendingCanvasMutations.has(DD) || this.pendingCanvasMutations.set(DD, []), this.pendingCanvasMutations.get(DD).push(ED)
            }));
            const {
              sampling: ED = "all",
              win: aD,
              blockClass: cD,
              blockSelector: mD,
              recordCanvas: kD,
              dataURLOptions: TD,
              resolutionScale: vD,
              canvasMasking: nD
            } = DD;
            this.mutationCb = DD.mutationCb, this.mirror = DD.mirror, kD && "all" === ED && this.initCanvasMutationObserver(aD, cD, mD, TD), kD && "number" == typeof ED && this.initCanvasFPSObserver(ED, aD, cD, mD, {
              dataURLOptions: TD,
              resolutionScale: vD,
              canvasMasking: nD
            })
          }
          initCanvasFPSObserver(DD, ED, aD, cD, mD) {
            var TD = this;
            if (!("OffscreenCanvas" in ED)) return void Mc("disabled because this browser does not support OffscreenCanvas");
            const vD = "number" == typeof mD.resolutionScale && Number.isFinite(mD.resolutionScale) ? Math.min(1, Math.max(.1, mD.resolutionScale)) : 1,
              nD = jc(ED, aD, cD, !0),
              sD = new Map;
            let ID;
            try {
              ID = new Wc
            } catch (DD) {
              return Mc(`disabled because the encode worker did not start. ${wc}`, DD), void nD()
            }
            let yD = !1;
            ID.onerror = DD => {
              var ED;
              yD = !0, Mc(`stopped because the encode worker failed. ${wc}`, DD), cancelAnimationFrame(jD), null === (ED = ID.terminate) || void 0 === ED || ED.call(ID), this.resetFrameDedup = null
            }, this.resetFrameDedup = () => {
              ID.postMessage({
                resetFrameDedup: !0
              })
            }, ID.onmessage = DD => {
              const {
                id: ED
              } = DD.data;
              if (sD.set(ED, !1), !("base64" in DD.data)) return;
              const {
                base64: aD,
                type: cD,
                displayWidth: mD,
                displayHeight: kD
              } = DD.data;
              this.mutationCb({
                id: ED,
                type: uD["2D"],
                commands: [{
                  property: "clearRect",
                  args: [0, 0, mD, kD]
                }, {
                  property: "drawImage",
                  args: [{
                    rr_type: "ImageBitmap",
                    args: [{
                      rr_type: "Blob",
                      data: [{
                        rr_type: "ArrayBuffer",
                        base64: aD
                      }],
                      type: cD
                    }]
                  }, 0, 0, mD, kD]
                }],
                displayWidth: mD,
                displayHeight: kD
              })
            };
            let SD = !1,
              CD = !1;
            const FD = 1e3 / DD;
            let jD, VD = 0;
            const eD = DD => {
              var nD;
              yD || (VD && FD > DD - VD || (VD = DD, (() => {
                const DD = [],
                  mD = ED => {
                    try {
                      ED.querySelectorAll("canvas").forEach((ED => {
                        ea(ED, aD, cD, !0) || DD.push(ED)
                      })), ED.querySelectorAll("*").forEach((DD => {
                        DD.shadowRoot && mD(DD.shadowRoot)
                      }))
                    } catch (DD) {}
                  };
                return mD(ED.document), DD
              })().forEach((nD = kD((function*(DD) {
                const ED = TD.mirror.getId(DD);
                if (-1 !== ED && !sD.get(ED) && 0 !== DD.width && 0 !== DD.height) {
                  sD.set(ED, !0);
                  try {
                    if (["webgl", "webgl2"].includes(DD.__context)) {
                      var aD, cD;
                      const mD = DD.getContext(DD.__context);
                      if (null == mD || null === (aD = mD.isContextLost) || void 0 === aD ? void 0 : aD.call(mD)) return void sD.set(ED, !1);
                      !1 === (null == mD || null === (cD = mD.getContextAttributes()) || void 0 === cD ? void 0 : cD.preserveDrawingBuffer) && mD.clear(mD.COLOR_BUFFER_BIT)
                    }
                    const kD = DD.clientWidth || DD.width,
                      TD = DD.clientHeight || DD.height,
                      nD = Math.max(1, Math.round(kD * vD)),
                      uD = Math.max(1, Math.round(TD * vD)),
                      yD = function(DD, ED, aD, cD, mD, kD) {
                        if (!DD || "function" != typeof DD.regionsFn) return;
                        let TD;
                        try {
                          TD = DD.regionsFn(ED)
                        } catch (DD) {
                          return ac
                        }
                        if (void 0 === TD) return;
                        if (!Array.isArray(TD) || !TD.every(cc)) return ac;
                        const vD = aD / mD,
                          nD = cD / kD;
                        return TD.filter((DD => DD.width > 0 && DD.height > 0)).map((DD => {
                          const ED = Math.floor(DD.x * vD),
                            aD = Math.floor(DD.y * nD);
                          return {
                            x: ED,
                            y: aD,
                            width: Math.ceil((DD.x + DD.width) * vD) - ED,
                            height: Math.ceil((DD.y + DD.height) * nD) - aD
                          }
                        }))
                      }(mD.canvasMasking, DD, nD, uD, kD, TD);
                    if ("skip-frame" === yD) return SD || (SD = !0, Mc("dropped a frame because the mask provider did not return valid regions. A provider that always fails records no canvas frames at all")), void sD.set(ED, !1);
                    const CD = yield createImageBitmap(DD, 1 > vD ? {
                      resizeWidth: nD,
                      resizeHeight: uD,
                      resizeQuality: "medium"
                    } : {
                      resizeWidth: nD,
                      resizeHeight: uD
                    });
                    ID.postMessage({
                      id: ED,
                      bitmap: CD,
                      width: nD,
                      height: uD,
                      displayWidth: kD,
                      displayHeight: TD,
                      dataURLOptions: mD.dataURLOptions,
                      maskRegions: yD
                    }, [CD])
                  } catch (DD) {
                    CD || (CD = !0, Mc("dropped a frame because the snapshot failed. A canvas that fails every frame records no canvas frames at all", DD)), sD.set(ED, !1)
                  }
                }
              })), function(DD) {
                return nD.apply(this, arguments)
              }))), jD = requestAnimationFrame(eD))
            };
            jD = requestAnimationFrame(eD), this.resetObservers = () => {
              var DD;
              nD(), cancelAnimationFrame(jD), null === (DD = ID.terminate) || void 0 === DD || DD.call(ID), this.resetFrameDedup = null
            }
          }
          initCanvasMutationObserver(DD, ED, aD, cD) {
            this.startRAFTimestamping(), this.startPendingCanvasMutationFlusher();
            const mD = jc(DD, ED, aD, !1),
              kD = function(DD, ED, aD, cD, mD) {
                const kD = [],
                  TD = Object.getOwnPropertyNames(ED.CanvasRenderingContext2D.prototype);
                for (const vD of TD) try {
                  if ("function" != typeof ED.CanvasRenderingContext2D.prototype[vD]) continue;
                  const TD = GD(ED.CanvasRenderingContext2D.prototype, vD, (function(kD) {
                    return function() {
                      for (var TD = arguments.length, nD = new Array(TD), sD = 0; sD < TD; sD++) nD[sD] = arguments[sD];
                      return ea(this.canvas, aD, cD, !0) || setTimeout((() => {
                        let aD;
                        try {
                          aD = yc(nD, ED, this, mD)
                        } catch (DD) {
                          return
                        }
                        DD(this.canvas, {
                          type: uD["2D"],
                          property: vD,
                          args: aD
                        })
                      }), 0), kD.apply(this, nD)
                    }
                  }));
                  kD.push(TD)
                } catch (mD) {
                  const TD = ya(ED.CanvasRenderingContext2D.prototype, vD, {
                    set(ED) {
                      ea(this.canvas, aD, cD, !0) || DD(this.canvas, {
                        type: uD["2D"],
                        property: vD,
                        args: [ED],
                        setter: !0
                      })
                    }
                  });
                  kD.push(TD)
                }
                return () => {
                  kD.forEach((DD => DD()))
                }
              }(this.processMutation.bind(this), DD, ED, aD, cD),
              TD = function(DD, ED, aD, cD, mD) {
                const kD = [];
                return void 0 !== ED.WebGLRenderingContext && kD.push(...Vc(ED.WebGLRenderingContext.prototype, uD.WebGL, DD, aD, cD, ED, mD)), void 0 !== ED.WebGL2RenderingContext && kD.push(...Vc(ED.WebGL2RenderingContext.prototype, uD.WebGL2, DD, aD, cD, ED, mD)), () => {
                  kD.forEach((DD => DD()))
                }
              }(this.processMutation.bind(this), DD, ED, aD, cD);
            this.resetObservers = () => {
              mD(), kD(), TD()
            }
          }
          startPendingCanvasMutationFlusher() {
            this.rafIdFlush = requestAnimationFrame((() => this.flushPendingCanvasMutations()))
          }
          startRAFTimestamping() {
            const DD = ED => {
              this.rafStamps.latestId = ED, this.rafIdTimestamp = requestAnimationFrame(DD)
            };
            this.rafIdTimestamp = requestAnimationFrame(DD)
          }
          flushPendingCanvasMutations() {
            this.pendingCanvasMutations.forEach(((DD, ED) => {
              const aD = this.mirror.getId(ED);
              this.flushPendingCanvasMutationFor(ED, aD)
            })), this.rafIdFlush = requestAnimationFrame((() => this.flushPendingCanvasMutations()))
          }
          flushPendingCanvasMutationFor(DD, ED) {
            if (this.frozen || this.locked) return;
            const aD = this.pendingCanvasMutations.get(DD);
            if (!aD || -1 === ED) return;
            const cD = aD.map((DD => function(DD, ED) {
                if (null == DD) return {};
                var aD, cD, mD = function(DD, ED) {
                  if (null == DD) return {};
                  var aD = {};
                  for (var cD in DD)
                    if ({}.hasOwnProperty.call(DD, cD)) {
                      if (ED.includes(cD)) continue;
                      aD[cD] = DD[cD]
                    } return aD
                }(DD, ED);
                if (Object.getOwnPropertySymbols) {
                  var kD = Object.getOwnPropertySymbols(DD);
                  for (cD = 0; kD.length > cD; cD++) ED.includes(aD = kD[cD]) || {}.propertyIsEnumerable.call(DD, aD) && (mD[aD] = DD[aD])
                }
                return mD
              }(DD, TD))),
              {
                type: mD
              } = aD[0];
            this.mutationCb({
              id: ED,
              type: mD,
              commands: cD
            }), this.pendingCanvasMutations.delete(DD)
          }
        },
        tc = class {
          constructor(DD) {
            var ED;
            mE(this, "trackedLinkElements", new WeakSet), mE(this, "pendingDeferredSheets", new Set), mE(this, "mutationCb", void 0), mE(this, "adoptedStyleSheetCb", void 0), mE(this, "maskAllElementAttributes", void 0), mE(this, "maskAttributeFn", void 0), mE(this, "styleMirror", new Na), this.mutationCb = DD.mutationCb, this.adoptedStyleSheetCb = DD.adoptedStyleSheetCb, this.maskAllElementAttributes = null !== (ED = DD.maskAllElementAttributes) && void 0 !== ED && ED, this.maskAttributeFn = DD.maskAttributeFn
          }
          attachLinkElement(DD, ED) {
            "_cssText" in ED.attributes && this.mutationCb({
              adds: [],
              removes: [],
              texts: [],
              attributes: [{
                id: ED.id,
                attributes: ED.attributes
              }]
            }), this.trackLinkElement(DD)
          }
          beginDeferredLinkInlining(DD, ED) {
            if (-1 === ED || !DD.isConnected) return null;
            let aD = null,
              cD = null;
            try {
              cD = DD.sheet, cD && (aD = function(DD) {
                const ED = [];
                let aD = !1,
                  cD = null;
                const mD = new Map;

                function kD(DD) {
                  const mD = ED.pop();
                  if ("group" === mD.kind) {
                    if (null === DD) {
                      for (; ED.length > 0 && "group" === ED[ED.length - 1].kind;) ED.pop();
                      return void kD(null)
                    }
                    const aD = ED[ED.length - 1];
                    return aD.parts.push(DD), void(aD.index += 1)
                  }
                  if (!mD.importRule) return aD = !0, void(cD = DD);
                  TD(ED[ED.length - 1], mD.importRule, DD)
                }

                function TD(DD, ED, aD) {
                  try {
                    let mD;
                    try {
                      mD = aD || sE(ED)
                    } catch (DD) {
                      mD = ED.cssText
                    }
                    try {
                      var cD;
                      mD && (null === (cD = ED.styleSheet) || void 0 === cD ? void 0 : cD.href) && (mD = HE(mD, ED.styleSheet.href))
                    } catch (DD) {}
                    mD && DD.parts.push(mD), DD.index += 1
                  } catch (DD) {
                    kD(null)
                  }
                }

                function vD(DD) {
                  const aD = DD.rules[DD.index];
                  if ("sheet" === DD.kind && CE(aD)) {
                    const cD = mD.get(aD);
                    return null === cD ? (DD.parts.push(aD.cssText), void(DD.index += 1)) : cD ? void ED.push({
                      kind: "sheet",
                      sheet: cD.sheet,
                      rules: cD.rules,
                      sheetHref: cD.sheetHref,
                      index: 0,
                      parts: [],
                      importRule: aD
                    }) : void TD(DD, aD, null)
                  }
                  if (function(DD, aD) {
                      try {
                        const cD = function(DD) {
                          const ED = DD;
                          if (!ED.cssRules || 0 === ED.cssRules.length) return null;
                          if (ED.media && "string" == typeof ED.media.mediaText) return `@media ${ED.media.mediaText} {`;
                          if (FE(DD)) {
                            if ("number" == typeof ED.type && 1 !== ED.type) return null;
                            const aD = ED.style ? ED.style.cssText : "";
                            return `${DD.selectorText} {${aD?" "+aD:""}`
                          }
                          if ("containerName" in ED) return "string" != typeof ED.containerQuery || ED.containerName && !jE.test(ED.containerName) ? null : `@container ${ED.containerName?`${ED.containerName} `:""}${ED.containerQuery} {`;
                          if ("string" == typeof ED.conditionText) {
                            let cD = "";
                            try {
                              var aD;
                              cD = (null === (aD = DD.constructor) || void 0 === aD ? void 0 : aD.name) || ""
                            } catch (DD) {
                              return null
                            }
                            return "" === cD || "Object" === cD || "CSSSupportsRule" === cD ? `@supports ${ED.conditionText} {` : null
                          }
                          return "string" == typeof ED.name ? "keyText" in ED.cssRules[0] ? jE.test(ED.name) ? `@keyframes ${ED.name} {` : null : "" === ED.name ? "@layer {" : VE.test(ED.name) ? `@layer ${ED.name} {` : null : null
                        }(DD);
                        if (null === cD) return !1;
                        const mD = aD.sheetHref;
                        return ED.push({
                          kind: "group",
                          rules: Array.from(DD.cssRules),
                          sheetHref: mD,
                          index: 0,
                          parts: [],
                          prelude: mD ? HE(cD, mD) : cD,
                          fixColons: "sheet" === aD.kind && FE(DD) && DD.selectorText.includes(":")
                        }), !0
                      } catch (DD) {
                        return !1
                      }
                    }(aD, DD)) return;
                  let cD = aD.cssText;
                  "sheet" === DD.kind && FE(aD) && aD.selectorText.includes(":") && (cD = SE(cD)), DD.parts.push(DD.sheetHref ? HE(cD, DD.sheetHref) : cD), DD.index += 1
                }
                return function(DD) {
                  try {
                    const aD = DD.rules || DD.cssRules;
                    if (!aD) return !1;
                    gD(aD);
                    let cD = DD.href;
                    !cD && DD.ownerNode && (cD = DD.ownerNode.baseURI);
                    const kD = Array.from(aD);
                    return ED.push({
                        kind: "sheet",
                        sheet: DD,
                        rules: kD,
                        sheetHref: cD,
                        index: 0,
                        parts: [],
                        importRule: null
                      }),
                      function(DD, ED) {
                        const aD = [{
                          sheet: ED,
                          rules: DD,
                          index: 0
                        }];
                        for (; aD.length > 0;) {
                          const ED = aD[aD.length - 1];
                          if (ED.index >= ED.rules.length) {
                            aD.pop();
                            continue
                          }
                          const cD = ED.rules[ED.index];
                          if (ED.index += 1, !CE(cD) || mD.has(cD)) continue;
                          let kD = null;
                          try {
                            kD = cD.styleSheet
                          } catch (DD) {
                            mD.set(cD, null);
                            continue
                          }
                          if (kD && !aD.some((DD => DD.sheet === kD))) try {
                            const DD = kD.rules || kD.cssRules;
                            if (!DD) continue;
                            gD(DD);
                            let ED = kD.href;
                            !ED && kD.ownerNode && (ED = kD.ownerNode.baseURI);
                            const TD = Array.from(DD);
                            mD.set(cD, {
                              sheet: kD,
                              rules: TD,
                              sheetHref: ED
                            }), aD.push({
                              sheet: kD,
                              rules: TD,
                              index: 0
                            })
                          } catch (DD) {}
                        }
                      }(kD, DD), !0
                  } catch (DD) {
                    return !1
                  }
                }(DD) || (aD = !0), {
                  advance(DD) {
                    if (aD) return !0;
                    const mD = KD();
                    let TD = DD > 0 ? DD : 1;
                    try {
                      for (; !aD && TD > 0;) {
                        const aD = ED[ED.length - 1];
                        if (aD.index >= aD.rules.length) {
                          let ED = null;
                          try {
                            if ("group" === aD.kind) {
                              const DD = aD.prelude + aD.parts.join("") + "}";
                              ED = aD.fixColons ? SE(DD) : DD
                            } else ED = nE(aD.parts.join(""))
                          } catch (DD) {}
                          kD(ED)
                        } else {
                          TD -= 1;
                          try {
                            vD(aD)
                          } catch (DD) {
                            kD(null)
                          }
                        }
                      }
                    } catch (DD) {
                      aD = !0, cD = null
                    } finally {
                      OD(KD() - mD)
                    }
                    return aD
                  },
                  text: () => aD ? cD : null,
                  remainingRules() {
                    if (aD) return 0;
                    let DD = 0;
                    for (const aD of ED) DD += aD.rules.length - aD.index;
                    return DD
                  }
                }
              }(cD))
            } catch (DD) {}
            if (!aD || !cD) return EE(), null;
            const mD = aD;
            let kD = !1;
            const TD = {
              sheet: cD,
              invalidate() {
                kD = !0
              }
            };
            this.pendingDeferredSheets.add(TD);
            let vD = !1;
            return {
              advance: aD => {
                if (vD) return !0;
                const nD = KD(),
                  sD = qD();
                let ID = !0;
                try {
                  if (kD) return vD = !0, EE(), !0;
                  if (!mD.advance(aD)) return ID = !1, !1;
                  vD = !0;
                  const TD = mD.text();
                  if (!DD.isConnected) return !0;
                  let nD = null;
                  try {
                    nD = DD.sheet
                  } catch (DD) {}
                  return nD !== cD ? (EE(), !0) : TD ? (this.emitCssTextMutation(DD, ED, TD), !0) : (EE(), !0)
                } finally {
                  ID && this.pendingDeferredSheets.delete(TD), BD(uD = KD() - nD, null != (yD = sD) ? yD : HD) || (hD.totalMs += uD, uD > hD.slowestSliceMs && (hD.slowestSliceMs = uD))
                }
                var uD, yD
              },
              remainingRules: () => mD.remainingRules(),
              discard: () => {
                this.pendingDeferredSheets.delete(TD)
              }
            }
          }
          onCssomSheetMutation(DD) {
            if (DD && 0 !== this.pendingDeferredSheets.size)
              for (const ED of this.pendingDeferredSheets) ED.sheet === DD && (this.pendingDeferredSheets.delete(ED), ED.invalidate())
          }
          inlineDeferredLinkElement(DD, ED) {
            var aD;
            null === (aD = this.beginDeferredLinkInlining(DD, ED)) || void 0 === aD || aD.advance(1 / 0)
          }
          emitCssTextMutation(DD, ED, aD) {
            this.mutationCb({
              adds: [],
              removes: [],
              texts: [],
              attributes: [{
                id: ED,
                attributes: {
                  _cssText: ME({
                    element: DD,
                    name: "_cssText",
                    value: aD,
                    maskAllElementAttributes: this.maskAllElementAttributes,
                    maskAttributeFn: this.maskAttributeFn
                  })
                }
              }]
            })
          }
          trackLinkElement(DD) {
            this.trackedLinkElements.has(DD) || (this.trackedLinkElements.add(DD), this.trackStylesheetInLinkElement(DD))
          }
          adoptStyleSheets(DD, ED) {
            if (0 === DD.length) return;
            const aD = {
                id: ED,
                styleIds: []
              },
              cD = [];
            for (const mD of DD) {
              let DD;
              if (this.styleMirror.has(mD)) DD = this.styleMirror.getId(mD);
              else {
                const ED = this.styleMirror.add(mD);
                DD = ED;
                const aD = KD();
                try {
                  ZD((() => {
                    try {
                      const DD = mD.rules || mD.cssRules;
                      DD && gD(DD)
                    } catch (DD) {}
                    cD.push({
                      styleId: ED,
                      rules: Array.from(mD.rules || CSSRule, ((DD, ED) => ({
                        rule: yE(DD, mD.href),
                        index: ED
                      })))
                    })
                  }))
                } finally {
                  OD(KD() - aD)
                }
              }
              aD.styleIds.push(DD)
            }
            cD.length > 0 && (aD.styles = cD), this.adoptedStyleSheetCb(aD)
          }
          reset() {
            this.styleMirror.reset(), this.trackedLinkElements = new WeakSet, this.pendingDeferredSheets.clear(), ZE.forEach((DD => DD.abort())), ZE.clear()
          }
          trackStylesheetInLinkElement(DD) {}
        },
        Kc = class {
          constructor() {
            mE(this, "nodeMap", new WeakMap), mE(this, "active", !1)
          }
          inOtherBuffer(DD, ED) {
            const aD = this.nodeMap.get(DD);
            return aD && Array.from(aD).some((DD => DD !== ED))
          }
          add(DD, ED) {
            this.active || (this.active = !0, requestAnimationFrame((() => {
              this.nodeMap = new WeakMap, this.active = !1
            }))), this.nodeMap.set(DD, (this.nodeMap.get(DD) || new Set).add(ED))
          }
          destroy() {}
        },
        Hc = !1;
      try {
        if (2 !== Array.from([1], (DD => 2 * DD))[0]) {
          var Qc;
          const DD = document.createElement("iframe");
          document.body.appendChild(DD), Array.from = (null === (Qc = DD.contentWindow) || void 0 === Qc ? void 0 : Qc.Array.from) || Array.from, document.body.removeChild(DD)
        }
      } catch (DD) {
        console.debug("Unable to override Array.from", DD)
      }
      var rc = new eE,
        qc = new Set([nD.Mutation, nD.MediaInteraction, nD.StyleSheetRule, nD.CanvasMutation, nD.Font, nD.Log, nD.StyleDeclaration, nD.AdoptedStyleSheet]);

      function Bc(DD) {
        const ED = window;
        if ("function" == typeof ED.requestIdleCallback) {
          const aD = ED.requestIdleCallback(DD, {
            timeout: 2e3
          });
          return {
            cancel() {
              var DD;
              return null === (DD = ED.cancelIdleCallback) || void 0 === DD ? void 0 : DD.call(ED, aD)
            }
          }
        }
        const aD = setTimeout(DD, 250);
        return {
          cancel: () => clearTimeout(aD)
        }
      }

      function Jc() {
        let DD, ED = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          aD = !1,
          mD = !1;
        const {
          emit: kD,
          checkoutEveryNms: TD,
          checkoutEveryNth: sD,
          blockClass: ID = "rr-block",
          blockSelector: uD = null,
          ignoreClass: yD = "rr-ignore",
          ignoreSelector: SD = null,
          maskTextClass: CD = "rr-mask",
          maskTextSelector: FD = null,
          inlineStylesheet: jD = !0,
          inlineStylesheetBudgetRules: VD,
          maskAllInputs: eD,
          maskInputOptions: bD,
          slimDOMOptions: WD,
          maskInputFn: wD,
          maskTextFn: MD,
          maskAllElementAttributes: AD = !1,
          maskAttributeFn: PD,
          hooks: ND,
          packFn: GD,
          sampling: KD = {},
          dataURLOptions: HD = {},
          canvasResolutionScale: QD,
          canvasMasking: qD,
          mousemoveWait: BD,
          recordDOM: JD = !0,
          recordCanvas: RD = !1,
          recordCrossOriginIframes: XD = !1,
          recordAfter: oD = ("DOMContentLoaded" === ED.recordAfter ? ED.recordAfter : "load"),
          userTriggeredOnInput: LD = !1,
          collectFonts: xD = !1,
          inlineImages: iD = !1,
          plugins: zD,
          keepIframeSrcFn: fD = () => !1,
          ignoreCSSAttributes: lD = new Set([]),
          attributeFilter: hD,
          errorHandler: pD
        } = ED;
        ! function(DD) {
          Ha = DD
        }(pD);
        const gD = cD({
            type: "image/webp",
            quality: .4,
            maxBase64ImageLength: 1048576
          }, HD),
          ZD = !XD || window.parent === window;
        let OD = !1;
        if (!ZD) try {
          window.parent.document && (OD = !1)
        } catch (ED) {
          OD = !0
        }
        if (ZD && !kD) throw new Error("emit function is required");
        if (!ZD && !OD) return () => {};
        void 0 !== BD && void 0 === KD.mousemove && (KD.mousemove = BD), rc.reset();
        const dD = !0 === eD ? {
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
          } : void 0 !== bD ? bD : {
            password: !0
          },
          EE = ca(void 0 !== WD && WD);
        let cE;
        ! function() {
          let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
          "NodeList" in DD && !DD.NodeList.prototype.forEach && (DD.NodeList.prototype.forEach = [].forEach), "DOMTokenList" in DD && !DD.DOMTokenList.prototype.forEach && (DD.DOMTokenList.prototype.forEach = [].forEach)
        }();
        let mE = 0;
        const kE = new Map;
        let TE, vE;
        const nE = DD => {
          for (const ED of zD || []) ED.eventProcessor && (DD = ED.eventProcessor(DD));
          return GD && !OD && (DD = GD(DD)), DD
        };
        Ac = (DD, ED) => {
          var aD;
          const cD = DD;
          if (cD.timestamp = Sa(), !(null === (aD = oa[0]) || void 0 === aD ? void 0 : aD.isFrozen()) || cD.type === vD.FullSnapshot || cD.type === vD.IncrementalSnapshot && qc.has(cD.data.source) || oa.forEach((DD => DD.unfreeze())), ZD) null == kD || kD(nE(cD), ED);
          else if (OD) {
            const DD = {
              type: "rrweb",
              event: nE(cD),
              origin: window.location.origin,
              isCheckout: ED
            };
            window.parent.postMessage(DD, "*")
          }
          if (cD.type === vD.FullSnapshot) cE = cD, mE = 0;
          else if (cD.type === vD.IncrementalSnapshot) {
            if (cD.data.source === nD.Mutation && cD.data.isAttachIframe) return;
            mE++, (sD && mE >= sD || TD && cD.timestamp - cE.timestamp > TD) && Pc(!0)
          }
        };
        const sE = DD => {
            if (DD.removes && DD.removes.length > 0) {
              const ED = DD.adds.length > 0 ? new Set(DD.adds.map((DD => DD.node.id))) : null,
                aD = new Set;
              if (DD.adds.length > 0)
                for (const cD of DD.adds) {
                  const DD = rc.getNode(cD.node.id);
                  DD && "IFRAME" === DD.nodeName && aD.add(DD)
                }
              DD.removes.forEach((DD => {
                let {
                  id: cD
                } = DD;
                if (ED && ED.has(cD)) return;
                const mD = SE.getIframeElementById(cD);
                mD && aD.has(mD) ? SE.forgetIframeId(cD) : (null == TE || TE(cD), SE.removeIframeById(cD))
              })), null == vE || vE(), SE.cleanupDetachedIframes()
            }
            Ac({
              type: vD.IncrementalSnapshot,
              data: cD({
                source: nD.Mutation
              }, DD)
            })
          },
          IE = DD => Ac({
            type: vD.IncrementalSnapshot,
            data: cD({
              source: nD.Scroll
            }, DD)
          }),
          uE = DD => Ac({
            type: vD.IncrementalSnapshot,
            data: cD({
              source: nD.CanvasMutation
            }, DD)
          }),
          yE = new tc({
            mutationCb: sE,
            adoptedStyleSheetCb: DD => Ac({
              type: vD.IncrementalSnapshot,
              data: cD({
                source: nD.AdoptedStyleSheet
              }, DD)
            }),
            maskAllElementAttributes: AD,
            maskAttributeFn: PD
          }),
          SE = new Dc({
            mirror: rc,
            mutationCb: sE,
            stylesheetManager: yE,
            recordCrossOriginIframes: XD,
            wrappedEmit: Ac
          });
        for (const cD of zD || []) cD.getMirror && cD.getMirror({
          nodeMirror: rc,
          crossOriginIframeMirror: SE.crossOriginIframeMirror,
          crossOriginIframeStyleMirror: SE.crossOriginIframeStyleMirror
        });
        const CE = new Kc,
          FE = null == qD ? void 0 : qD.configured;
        Nc = new Gc({
          recordCanvas: RD,
          mutationCb: uE,
          win: window,
          blockClass: ID,
          blockSelector: uD,
          mirror: rc,
          sampling: KD.canvas,
          dataURLOptions: gD,
          resolutionScale: QD,
          canvasMasking: qD
        });
        const jE = new Ec({
          mutationCb: sE,
          scrollCb: IE,
          bypassOptions: {
            blockClass: ID,
            blockSelector: uD,
            maskTextClass: CD,
            maskTextSelector: FD,
            inlineStylesheet: jD,
            maskInputOptions: dD,
            dataURLOptions: gD,
            maskTextFn: MD,
            maskInputFn: wD,
            maskAllElementAttributes: AD,
            maskAttributeFn: PD,
            recordCanvas: RD,
            canvasMaskingConfigured: FE,
            inlineImages: iD,
            sampling: KD,
            slimDOMOptions: EE,
            iframeManager: SE,
            stylesheetManager: yE,
            canvasManager: Nc,
            keepIframeSrcFn: fD,
            processedNodeManager: CE,
            attributeFilter: hD
          },
          mirror: rc
        });
        Pc = function() {
          let ED = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          if (JD) {
            YD(VD);
            try {
              if (Ac({
                  type: vD.Meta,
                  data: {
                    href: window.location.href,
                    width: ja(),
                    height: Fa()
                  }
                }, ED), aD) return;
              null == DD || DD.cancel(), DD = void 0, yE.reset(), jE.init(), oa.forEach((DD => DD.lock()));
              let cD = null,
                mD = [];
              try {
                cD = function(DD, ED) {
                  const {
                    mirror: aD = new eE,
                    blockClass: cD = "rr-block",
                    blockSelector: mD = null,
                    maskTextClass: kD = "rr-mask",
                    maskTextSelector: TD = null,
                    inlineStylesheet: vD = !0,
                    inlineImages: nD = !1,
                    recordCanvas: sD = !1,
                    canvasMaskingConfigured: ID,
                    maskAllInputs: uD = !1,
                    maskTextFn: yD,
                    maskInputFn: SD,
                    maskAllElementAttributes: CD = !1,
                    maskAttributeFn: FD,
                    slimDOM: jD = !1,
                    dataURLOptions: VD,
                    preserveWhiteSpace: eD,
                    onSerialize: bD,
                    onIframeLoad: WD,
                    iframeLoadTimeout: wD,
                    onIframeListenerRegistered: MD,
                    onStylesheetLoad: AD,
                    stylesheetLoadTimeout: PD,
                    keepIframeSrcFn: ND = () => !1,
                    maxDepth: GD,
                    inlineStylesheetBudgetRules: tD
                  } = ED || {}, KD = !0 === uD ? {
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
                  } : !1 === uD ? {
                    password: !0
                  } : uD, HD = ca(jD);
                  YD(tD);
                  try {
                    return aa(DD, {
                      doc: DD,
                      mirror: aD,
                      blockClass: cD,
                      blockSelector: mD,
                      maskTextClass: kD,
                      maskTextSelector: TD,
                      skipChild: !1,
                      inlineStylesheet: vD,
                      maskInputOptions: KD,
                      maskTextFn: yD,
                      maskInputFn: SD,
                      maskAllElementAttributes: CD,
                      maskAttributeFn: FD,
                      slimDOMOptions: HD,
                      dataURLOptions: VD,
                      inlineImages: nD,
                      recordCanvas: sD,
                      canvasMaskingConfigured: ID,
                      preserveWhiteSpace: eD,
                      onSerialize: bD,
                      onIframeLoad: WD,
                      iframeLoadTimeout: wD,
                      onIframeListenerRegistered: MD,
                      onStylesheetLoad: AD,
                      stylesheetLoadTimeout: PD,
                      keepIframeSrcFn: ND,
                      newlyAddedElement: !1,
                      maxDepth: GD
                    })
                  } finally {
                    UD()
                  }
                }(document, {
                  mirror: rc,
                  blockClass: ID,
                  blockSelector: uD,
                  maskTextClass: CD,
                  maskTextSelector: FD,
                  inlineStylesheet: jD,
                  maskAllInputs: dD,
                  inlineStylesheetBudgetRules: VD,
                  maskTextFn: MD,
                  maskInputFn: wD,
                  maskAllElementAttributes: AD,
                  maskAttributeFn: PD,
                  slimDOM: EE,
                  dataURLOptions: gD,
                  recordCanvas: RD,
                  canvasMaskingConfigured: FE,
                  inlineImages: iD,
                  onSerialize(DD) {
                    Ma(DD, rc) && SE.addIframe(DD), Aa(DD, rc) && yE.trackLinkElement(DD), Pa(DD) && jE.addShadowRoot(tD.shadowRoot(DD), document)
                  },
                  onIframeLoad(DD, ED) {
                    SE.attachIframe(DD, ED), jE.observeAttachShadow(DD)
                  },
                  onIframeListenerRegistered(DD, ED) {
                    SE.registerLoadListenerDisposer(DD, ED)
                  },
                  onStylesheetLoad(DD, ED) {
                    yE.attachLinkElement(DD, ED)
                  },
                  keepIframeSrcFn: fD
                })
              } finally {
                mD = DE()
              }
              if (aD) return;
              if (!cD) return console.warn("Failed to snapshot the document");
              if (Ac({
                  type: vD.FullSnapshot,
                  data: {
                    node: cD,
                    initialOffset: Ca(window)
                  }
                }, ED), aD) return;
              if (oa.forEach((DD => DD.unlock())), Nc.onFullSnapshot(), mD.length) {
                const ED = function(DD, ED, aD) {
                  let cD = !1,
                    mD = null,
                    kD = 0,
                    TD = null;
                  const vD = () => null !== TD || DD.length > kD,
                    nD = () => {
                      const aD = DD[kD];
                      DD[kD] = null, kD += 1, aD && va((() => {
                        TD = ED.beginDeferredLinkInlining(aD, rc.getId(aD))
                      }))
                    },
                    sD = () => {
                      if (!TD) return;
                      const DD = TD;
                      let ED = !0;
                      va((() => {
                        ED = DD.advance(200)
                      })), ED && (TD = null)
                    },
                    ID = DD => {
                      if (mD = null, cD) return;
                      let ED = 0;
                      do {
                        try {
                          TD || nD(), sD()
                        } catch (DD) {
                          null == TD || TD.discard(), TD = null, aE(1)
                        }
                        ED += 1
                      } while (!cD && vD() && (DD ? !DD.didTimeout && DD.timeRemaining() > 5 : 10 > ED));
                      cD || (vD() ? mD = Bc(ID) : aD())
                    };
                  return mD = Bc(ID), {
                    cancel() {
                      cD = !0, null == TD || TD.discard(), TD = null, null == mD || mD.cancel(), mD = null
                    },
                    flush() {
                      if (cD) return;
                      cD = !0, null == mD || mD.cancel(), mD = null;
                      let ED = 0,
                        ID = 0;
                      for (; vD() && 50 > ED;) {
                        TD || nD();
                        const aD = TD;
                        if (aD)
                          if (Math.floor(aD.remainingRules() / 200) + 1 > 50 - ED) aD.discard(), TD = null, ID += 1;
                          else {
                            try {
                              sD()
                            } catch (DD) {
                              null == TD || TD.discard(), TD = null, ID += 1
                            }
                            ED += 1
                          }
                      }
                      if (vD() || ID > 0) {
                        let ED = ID + (null !== TD ? 1 : 0);
                        for (let aD = kD; DD.length > aD; aD++) null !== DD[aD] && (ED += 1);
                        aE(ED), null == TD || TD.discard(), TD = null
                      }
                      aD()
                    }
                  }
                }(mD, yE, (() => {
                  DD === ED && (DD = void 0)
                }));
                DD = ED
              }
              XD && SE.reattachIframes(), document.adoptedStyleSheets && document.adoptedStyleSheets.length > 0 && yE.adoptStyleSheets(document.adoptedStyleSheets, rc.getId(document))
            } finally {
              UD()
            }
          }
        };
        try {
          const ED = [];
          ED.push(ka("pagehide", (() => {
            try {
              null == DD || DD.flush()
            } catch (ED) {}
            DD = void 0
          }), window));
          for (const DD of ["visibilitychange", "freeze", "resume"]) ED.push(ka(DD, rD, document));
          TE = DD => {
            const aD = kE.get(DD);
            aD && (aD.forEach((DD => {
              va(DD);
              const aD = ED.indexOf(DD); - 1 !== aD && ED.splice(aD, 1)
            })), kE.delete(DD))
          }, vE = () => {
            for (const [ED] of kE) {
              const aD = rc.getNode(ED);
              if (aD) try {
                aD.contentDocument && aD.contentDocument.defaultView || null == TE || TE(ED)
              } catch (DD) {
                null == TE || TE(ED)
              } else null == TE || TE(ED)
            }
          };
          const kD = DD => {
            var ED;
            return Xa(ga)({
              mutationCb: sE,
              mousemoveCb: (DD, ED) => Ac({
                type: vD.IncrementalSnapshot,
                data: {
                  source: ED,
                  positions: DD
                }
              }),
              mouseInteractionCb: DD => Ac({
                type: vD.IncrementalSnapshot,
                data: cD({
                  source: nD.MouseInteraction
                }, DD)
              }),
              scrollCb: IE,
              viewportResizeCb: DD => Ac({
                type: vD.IncrementalSnapshot,
                data: cD({
                  source: nD.ViewportResize
                }, DD)
              }),
              inputCb: DD => Ac({
                type: vD.IncrementalSnapshot,
                data: cD({
                  source: nD.Input
                }, DD)
              }),
              mediaInteractionCb: DD => Ac({
                type: vD.IncrementalSnapshot,
                data: cD({
                  source: nD.MediaInteraction
                }, DD)
              }),
              styleSheetRuleCb: DD => Ac({
                type: vD.IncrementalSnapshot,
                data: cD({
                  source: nD.StyleSheetRule
                }, DD)
              }),
              styleDeclarationCb: DD => Ac({
                type: vD.IncrementalSnapshot,
                data: cD({
                  source: nD.StyleDeclaration
                }, DD)
              }),
              canvasMutationCb: uE,
              fontCb: DD => Ac({
                type: vD.IncrementalSnapshot,
                data: cD({
                  source: nD.Font
                }, DD)
              }),
              selectionCb(DD) {
                Ac({
                  type: vD.IncrementalSnapshot,
                  data: cD({
                    source: nD.Selection
                  }, DD)
                })
              },
              customElementCb(DD) {
                Ac({
                  type: vD.IncrementalSnapshot,
                  data: cD({
                    source: nD.CustomElement
                  }, DD)
                })
              },
              blockClass: ID,
              ignoreClass: yD,
              ignoreSelector: SD,
              maskTextClass: CD,
              maskTextSelector: FD,
              maskInputOptions: dD,
              inlineStylesheet: jD,
              sampling: KD,
              recordDOM: JD,
              recordCanvas: RD,
              canvasMaskingConfigured: FE,
              inlineImages: iD,
              userTriggeredOnInput: LD,
              collectFonts: xD,
              doc: DD,
              maskInputFn: wD,
              maskTextFn: MD,
              maskAllElementAttributes: AD,
              maskAttributeFn: PD,
              keepIframeSrcFn: fD,
              blockSelector: uD,
              slimDOMOptions: EE,
              dataURLOptions: gD,
              mirror: rc,
              iframeManager: SE,
              stylesheetManager: yE,
              shadowDomManager: jE,
              processedNodeManager: CE,
              canvasManager: Nc,
              ignoreCSSAttributes: lD,
              attributeFilter: hD,
              plugins: (null == zD || null === (ED = zD.filter((DD => DD.observer))) || void 0 === ED ? void 0 : ED.map((DD => ({
                name: DD.name,
                observer: DD.observer,
                options: DD.options,
                callback: ED => Ac({
                  type: vD.Plugin,
                  data: {
                    plugin: DD.name,
                    payload: ED
                  }
                })
              })))) || []
            }, ND)
          };
          SE.addLoadListener((DD => {
            try {
              const aD = rc.getId(DD),
                cD = kD(DD.contentDocument);
              if ("function" == typeof cD && (ED.push(cD), -1 !== aD)) {
                let DD = kE.get(aD);
                DD || (DD = new Set, kE.set(aD, DD)), DD.add(cD)
              }
            } catch (ED) {
              console.warn(ED)
            }
          })), SE.addPageHideListener((DD => {
            const ED = rc.getId(DD);
            null == TE || TE(ED), za(DD)
          }));
          let TD = -1;
          const sD = DD => Ac({
              type: vD.Custom,
              data: {
                tag: "rrweb/fullscreen",
                payload: DD
              }
            }),
            VD = () => {
              var DD, ED, aD, cD;
              const mD = document,
                kD = null !== (DD = null !== (ED = null !== (aD = null !== (cD = mD.fullscreenElement) && void 0 !== cD ? cD : mD.webkitFullscreenElement) && void 0 !== aD ? aD : mD.mozFullScreenElement) && void 0 !== ED ? ED : mD.msFullscreenElement) && void 0 !== DD ? DD : null,
                vD = kD ? rc.getId(kD) : -1;
              vD !== TD && (-1 !== TD && sD({
                id: TD,
                enter: !1
              }), TD = vD, -1 !== vD && sD({
                id: vD,
                enter: !0
              }))
            },
            eD = () => {
              if (aD || mD) return;
              if (mD = !0, Pc(), aD) return;
              const DD = kD(document);
              aD ? "function" == typeof DD && na([DD]) : ("function" == typeof DD && ED.push(DD), ED.push(ka("fullscreenchange", VD)), ED.push(ka("webkitfullscreenchange", VD)), ED.push(ka("mozfullscreenchange", VD)), ED.push(ka("MSFullscreenChange", VD)), Hc = !0)
            };
          return ["interactive", "complete"].includes(document.readyState) ? eD() : (ED.push(ka("DOMContentLoaded", (() => {
            Ac({
              type: vD.DomContentLoaded,
              data: {}
            }), "DOMContentLoaded" === oD && setTimeout(eD, 0)
          }))), ED.push(ka("load", (() => {
            Ac({
              type: vD.Load,
              data: {}
            }), "load" === oD && eD()
          }), window))), () => {
            aD = !0;
            try {
              null == DD || DD.flush()
            } catch (ED) {}
            DD = void 0, na(ED), CE.destroy(), SE.removeLoadListener(), SE.destroy(), kE.clear(), jE.reset(), rc.reset(), Hc = !1, Ha = void 0
          }
        } catch (ED) {
          console.warn(ED)
        }
      }
      Jc.addCustomEvent = (DD, ED) => {
        if (!Hc) throw new Error("please add custom event after start recording");
        Ac({
          type: vD.Custom,
          data: {
            tag: DD,
            payload: ED
          }
        })
      }, Jc.freezePage = () => {
        oa.forEach((DD => DD.freeze()))
      }, Jc.takeFullSnapshot = DD => {
        if (!Hc) throw new Error("please take full snapshot after start recording");
        Pc(DD)
      }, Jc.isRecording = () => Hc, Jc.mirror = rc, "Mobile".toLowerCase(), "Tablet".toLowerCase(), new RegExp("Xbox", "i"), new RegExp("Nintendo", "i"), new RegExp("PlayStation", "i"), new RegExp("Windows", "i"), Date, Date, new RegExp(/[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi.source, "i");
      var Rc = /[a-z][a-z0-9+.-]{0,63}:\/\//i;
      new RegExp(`^${Rc.source}`, "i"), new RegExp(Rc.source, "gi"), "0".repeat(32), "0".repeat(16);
      var Xc = Object.create(null);

      function oc(DD) {
        return oc = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(DD) {
          return typeof DD
        } : function(DD) {
          return DD && "function" == typeof Symbol && DD.constructor === Symbol && DD !== Symbol.prototype ? "symbol" : typeof DD
        }, oc(DD)
      }

      function Lc(DD, ED, aD) {
        return (ED = function(DD) {
          var ED = function(DD) {
            if ("object" != oc(DD) || !DD) return DD;
            var ED = DD[Symbol.toPrimitive];
            if (void 0 !== ED) {
              var aD = ED.call(DD, "string");
              if ("object" != oc(aD)) return aD;
              throw new TypeError("@@toPrimitive must return a primitive value.")
            }
            return String(DD)
          }(DD);
          return "symbol" == oc(ED) ? ED : ED + ""
        }(ED)) in DD ? Object.defineProperty(DD, ED, {
          value: aD,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : DD[ED] = aD, DD
      }
      Xc.Node = Object.create(null), Xc.ShadowRoot = Object.create(null), Xc.MutationObserver = Object.create(null), Xc.Element = Object.create(null);
      var xc = class {
          constructor(DD) {
            Lc(this, "fileName", void 0), Lc(this, "functionName", void 0), Lc(this, "lineNumber", void 0), Lc(this, "columnNumber", void 0), this.fileName = DD.fileName || "", this.functionName = DD.functionName || "", this.lineNumber = DD.lineNumber, this.columnNumber = DD.columnNumber
          }
          toString() {
            const DD = this.lineNumber || "",
              ED = this.columnNumber || "";
            return this.functionName ? `${this.functionName} (${this.fileName}:${DD}:${ED})` : `${this.fileName}:${DD}:${ED}`
          }
        },
        ic = /(^|@)\S+:\d+/,
        zc = /^\s*at .*(\S+:\d+|\(native\))/m,
        fc = /^(eval@)?(\[native code])?$/,
        lc = {
          parse(DD) {
            return DD ? void 0 !== DD.stacktrace || void 0 !== DD["opera#sourceloc"] ? this.parseOpera(DD) : DD.stack && DD.stack.match(zc) ? this.parseV8OrIE(DD) : DD.stack ? this.parseFFOrSafari(DD) : [] : []
          },
          extractLocation(DD) {
            if (-1 === DD.indexOf(":")) return [DD];
            const ED = /(.+?)(?::(\d+))?(?::(\d+))?$/.exec(DD.replace(/[()]/g, ""));
            if (!ED) throw new Error(`Cannot parse given url: ${DD}`);
            return [ED[1], ED[2] || void 0, ED[3] || void 0]
          },
          parseV8OrIE(DD) {
            return DD.stack.split("\n").filter((function(DD) {
              return !!DD.match(zc)
            }), this).map((function(DD) {
              DD.indexOf("(eval ") > -1 && (DD = DD.replace(/eval code/g, "eval").replace(/(\(eval at [^()]*)|(\),.*$)/g, ""));
              let ED = DD.replace(/^\s+/, "").replace(/\(eval code/g, "(");
              const aD = ED.match(/ (\((.+):(\d+):(\d+)\)$)/);
              ED = aD ? ED.replace(aD[0], "") : ED;
              const cD = ED.split(/\s+/).slice(1),
                mD = this.extractLocation(aD ? aD[1] : cD.pop());
              return new xc({
                functionName: cD.join(" ") || void 0,
                fileName: ["eval", "<anonymous>"].indexOf(mD[0]) > -1 ? void 0 : mD[0],
                lineNumber: mD[1],
                columnNumber: mD[2]
              })
            }), this)
          },
          parseFFOrSafari(DD) {
            return DD.stack.split("\n").filter((function(DD) {
              return !DD.match(fc)
            }), this).map((function(DD) {
              if (DD.indexOf(" > eval") > -1 && (DD = DD.replace(/ line (\d+)(?: > eval line \d+)* > eval:\d+:\d+/g, ":$1")), -1 === DD.indexOf("@") && -1 === DD.indexOf(":")) return new xc({
                functionName: DD
              });
              {
                const ED = /((.*".+"[^@]*)?[^@]*)(?:@)/,
                  aD = DD.match(ED),
                  cD = aD && aD[1] ? aD[1] : void 0,
                  mD = this.extractLocation(DD.replace(ED, ""));
                return new xc({
                  functionName: cD,
                  fileName: mD[0],
                  lineNumber: mD[1],
                  columnNumber: mD[2]
                })
              }
            }), this)
          },
          parseOpera(DD) {
            return !DD.stacktrace || DD.message.indexOf("\n") > -1 && DD.message.split("\n").length > DD.stacktrace.split("\n").length ? this.parseOpera9(DD) : DD.stack ? this.parseOpera11(DD) : this.parseOpera10(DD)
          },
          parseOpera9(DD) {
            const ED = /Line (\d+).*script (?:in )?(\S+)/i,
              aD = DD.message.split("\n"),
              cD = [];
            for (let mD = 2, kD = aD.length; kD > mD; mD += 2) {
              const DD = ED.exec(aD[mD]);
              DD && cD.push(new xc({
                fileName: DD[2],
                lineNumber: parseFloat(DD[1])
              }))
            }
            return cD
          },
          parseOpera10(DD) {
            const ED = /Line (\d+).*script (?:in )?(\S+)(?:: In function (\S+))?$/i,
              aD = DD.stacktrace.split("\n"),
              cD = [];
            for (let mD = 0, kD = aD.length; kD > mD; mD += 2) {
              const DD = ED.exec(aD[mD]);
              DD && cD.push(new xc({
                functionName: DD[3] || void 0,
                fileName: DD[2],
                lineNumber: parseFloat(DD[1])
              }))
            }
            return cD
          },
          parseOpera11(DD) {
            return DD.stack.split("\n").filter((function(DD) {
              return !!DD.match(ic) && !DD.match(/^Error created at/)
            }), this).map((function(DD) {
              const ED = DD.split("@"),
                aD = this.extractLocation(ED.pop());
              return new xc({
                functionName: (ED.shift() || "").replace(/<anonymous function(: (\w+))?>/, "$2").replace(/\([^)]*\)/g, "") || void 0,
                fileName: aD[0],
                lineNumber: aD[1],
                columnNumber: aD[2]
              })
            }), this)
          }
        };

      function hc(DD) {
        if (!DD || !DD.outerHTML) return "";
        let ED = "";
        for (; DD.parentElement;) {
          let aD = DD.localName;
          if (!aD) break;
          aD = aD.toLowerCase();
          const cD = DD.parentElement,
            mD = [];
          if (cD.children && cD.children.length > 0)
            for (let DD = 0; cD.children.length > DD; DD++) {
              const ED = cD.children[DD];
              ED.localName && ED.localName.toLowerCase && ED.localName.toLowerCase() === aD && mD.push(ED)
            }
          mD.length > 1 && (aD += `:eq(${mD.indexOf(DD)})`), ED = aD + (ED ? ">" + ED : ""), DD = cD
        }
        return ED
      }

      function Yc(DD) {
        return Array.isArray(DD)
      }

      function Uc(DD) {
        return "object" == typeof DD && null !== DD && !Yc(DD)
      }

      function pc(DD, ED) {
        if (0 === ED) return !0;
        const aD = Object.keys(DD);
        for (const cD of aD)
          if (Uc(DD[cD]) && pc(DD[cD], ED - 1)) return !0;
        return !1
      }

      function gc(DD, ED) {
        const aD = {
          numOfKeysLimit: 50,
          depthOfLimit: 4
        };
        Object.assign(aD, ED);
        const cD = [],
          mD = [];
        return JSON.stringify(DD, (function(DD, ED) {
          if (cD.length > 0) {
            const aD = cD.indexOf(this);
            ~aD ? cD.splice(aD + 1) : cD.push(this), ~aD ? mD.splice(aD, 1 / 0, DD) : mD.push(DD), ~cD.indexOf(ED) && (ED = cD[0] === ED ? "[Circular ~]" : "[Circular ~." + mD.slice(0, cD.indexOf(ED)).join(".") + "]")
          } else cD.push(ED);
          if (null === ED) return ED;
          if (void 0 === ED) return "undefined";
          if (Uc(kD = ED) && Object.keys(kD).length > aD.numOfKeysLimit || "function" == typeof kD || Uc(kD) && pc(kD, aD.depthOfLimit)) return function(DD) {
            let ED = DD.toString();
            return aD.stringLengthLimit && ED.length > aD.stringLengthLimit && (ED = `${ED.slice(0,aD.stringLengthLimit)}...`), ED
          }(ED);
          var kD;
          if ("bigint" == typeof ED) return ED.toString() + "n";
          if (ED instanceof Event) {
            const DD = {};
            for (const aD in ED) {
              const cD = ED[aD];
              DD[aD] = Yc(cD) ? hc(cD.length ? cD[0] : null) : cD
            }
            return DD
          }
          return ED instanceof Node ? ED instanceof HTMLElement ? ED ? ED.outerHTML : "" : ED.nodeName : ED instanceof Error ? ED.stack ? ED.stack + "\nEnd of stack for Error object" : ED.name + ": " + ED.message : ED
        }))
      }
      var Zc = {
        level: ["assert", "clear", "count", "countReset", "debug", "dir", "dirxml", "error", "group", "groupCollapsed", "groupEnd", "info", "log", "table", "time", "timeEnd", "timeLog", "trace", "warn"],
        lengthThreshold: 1e3,
        logger: "console"
      };

      function Oc(DD, ED, aD) {
        const cD = aD ? Object.assign({}, Zc, aD) : Zc,
          mD = cD.logger;
        if (!mD) return () => {};
        let kD;
        kD = "string" == typeof mD ? ED[mD] : mD;
        let TD = 0,
          vD = !1,
          nD = !0;
        const sD = [];
        if (cD.level.includes("error")) {
          const aD = ED => {
            const aD = ED.message;
            DD({
              level: "error",
              trace: lc.parse(ED.error).map((DD => DD.toString())),
              payload: [gc(aD, cD.stringifyOptions)]
            })
          };
          ED.addEventListener("error", aD), sD.push((() => {
            ED.removeEventListener("error", aD)
          }));
          const mD = ED => {
            let aD, mD;
            ED.reason instanceof Error ? (aD = ED.reason, mD = [gc(`Uncaught (in promise) ${aD.name}: ${aD.message}`, cD.stringifyOptions)]) : (aD = new Error, mD = [gc("Uncaught (in promise)", cD.stringifyOptions), gc(ED.reason, cD.stringifyOptions)]), DD({
              level: "error",
              trace: lc.parse(aD).map((DD => DD.toString())),
              payload: mD
            })
          };
          ED.addEventListener("unhandledrejection", mD), sD.push((() => {
            ED.removeEventListener("unhandledrejection", mD)
          }))
        }
        for (const uD of cD.level) sD.push(ID(kD, uD));
        return () => {
          nD = !1, sD.forEach((DD => DD()))
        };

        function ID(ED, aD) {
          return ED[aD] ? function(mD, kD) {
            try {
              if (!(kD in mD)) return () => {};
              const sD = mD[kD],
                ID = {
                  next: sD
                },
                uD = (mD => function() {
                  for (var kD = arguments.length, sD = new Array(kD), ID = 0; ID < kD; ID++) sD[ID] = arguments[ID];
                  if (mD.apply(ED, sD), nD && !("assert" === aD && sD[0] || vD)) {
                    vD = !0;
                    try {
                      const ED = lc.parse(new Error).map((DD => DD.toString())).splice(1),
                        mD = ("assert" === aD ? sD.slice(1) : sD).map((DD => gc(DD, cD.stringifyOptions)));
                      TD++, cD.lengthThreshold > TD ? DD({
                        level: aD,
                        trace: ED,
                        payload: mD
                      }) : TD === cD.lengthThreshold && DD({
                        level: "warn",
                        trace: [],
                        payload: [gc("The number of log records reached the threshold.")]
                      })
                    } catch (DD) {
                      mD.apply(ED, ["rrweb logger error:", DD, ...sD])
                    } finally {
                      vD = !1
                    }
                  }
                })((function() {
                  for (var DD = arguments.length, ED = new Array(DD), aD = 0; aD < DD; aD++) ED[aD] = arguments[aD];
                  return ID.next.apply(this, ED)
                }));
              return "function" == typeof uD && (uD.prototype = uD.prototype || {}, Object.defineProperties(uD, {
                __rrweb_original__: {
                  enumerable: !1,
                  value: sD
                },
                __rrweb_layer__: {
                  enumerable: !1,
                  value: ID
                }
              })), mD[kD] = uD, () => {
                if (mD[kD] === uD) return void(mD[kD] = ID.next);
                const DD = DD => {
                  var ED;
                  return "function" == typeof DD ? null !== (ED = DD.__rrweb_layer__) && void 0 !== ED ? ED : DD.__posthog_layer__ : void 0
                };
                let ED = mD[kD],
                  aD = DD(ED);
                for (; aD;) {
                  if (aD.next === uD) return void(aD.next = ID.next);
                  ED = aD.next, aD = DD(ED)
                }
              }
            } catch (DD) {
              return () => {}
            }
          }(ED, aD) : () => {}
        }
      }
      const dc = "u" > typeof window ? window : void 0,
        Dm = "u" > typeof globalThis ? globalThis : dc,
        Em = null == Dm ? void 0 : Dm.document,
        am = null == Dm ? void 0 : Dm.location;
      null != Dm && Dm.XMLHttpRequest && new Dm.XMLHttpRequest;
      const cm = "undefined" != typeof globalThis ? globalThis : dc;
      cm && "undefined" == typeof self && (cm.self = cm), cm && "undefined" == typeof File && (cm.File = function() {});
      const mm = null != dc ? dc : {},
        km = Object.prototype,
        Tm = km.hasOwnProperty,
        nm = km.toString,
        sm = Array.isArray || function(DD) {
          return "[object Array]" === nm.call(DD)
        },
        Im = DD => "function" == typeof DD,
        um = DD => DD === Object(DD) && !sm(DD),
        ym = DD => void 0 === DD,
        Sm = DD => "[object String]" == nm.call(DD),
        Cm = DD => null === DD,
        Fm = DD => ym(DD) || Cm(DD),
        jm = DD => "[object Number]" == nm.call(DD) && DD == DD,
        Vm = DD => "[object Boolean]" === nm.call(DD),
        em = DD => DD instanceof FormData;

      function bm(DD, ED, aD, cD, mD) {
        return ED > aD && (cD.warn("min cannot be greater than max."), ED = aD), jm(DD) ? DD > aD ? (cD.warn(" cannot be  greater than max: " + aD + ". Using max value instead."), aD) : ED > DD ? (cD.warn(" cannot be less than min: " + ED + ". Using min value instead."), ED) : DD : (cD.warn(" must be a number. using max or fallback. max: " + aD + ", fallback: " + mD), bm(null != mD ? mD : aD, ED, aD, cD))
      }
      var Wm = class {
        constructor(DD) {
          this.C = {}, this.I = DD.I, this.R = bm(DD.bucketSize, 0, 100, DD.A), this.$ = bm(DD.refillRate, 0, this.R, DD.A), this.O = bm(DD.refillInterval, 0, 864e5, DD.A)
        }
        F(DD, ED) {
          const aD = Math.floor((ED - DD.lastAccess) / this.O);
          aD > 0 && (DD.tokens = Math.min(DD.tokens + aD * this.$, this.R), DD.lastAccess = DD.lastAccess + aD * this.O)
        }
        consumeRateLimit(DD) {
          var ED;
          const aD = Date.now(),
            cD = String(DD);
          let mD = this.C[cD];
          return mD ? this.F(mD, aD) : (mD = {
            tokens: this.R,
            lastAccess: aD
          }, this.C[cD] = mD), 0 === mD.tokens || (mD.tokens--, 0 === mD.tokens && (null === (ED = this.I) || void 0 === ED || ED.call(this, DD)), 0 === mD.tokens)
        }
        stop() {
          this.C = {}
        }
      };

      function wm(DD) {
        return DD ? DD.split("#")[0] : DD
      }
      const Mm = "NativeGzipValidationError";
      let Am;
      const Pm = DD => {
          throw function(DD, ED) {
            const aD = new Error(ED);
            try {
              Object.defineProperty(aD, "name", {
                value: DD,
                writable: !0,
                enumerable: !0,
                configurable: !0
              })
            } catch (DD) {}
            return aD
          }(Mm, `Native gzip produced invalid output: ${DD}`)
        },
        Nm = (Gm = kD((function*(DD, ED) {
          18 > DD.size && Pm("too-short");
          const aD = new Uint8Array(yield DD.slice(0, 10).arrayBuffer());
          var cD;
          (2 > (cD = aD).length || 31 !== cD[0] || 139 !== cD[1] || 8 !== aD[2]) && Pm("invalid-header");
          const mD = new DataView(yield DD.slice(DD.size - 8).arrayBuffer());
          mD.getUint32(0, !0) !== (DD => {
            const ED = (() => {
              if (Am) return Am;
              Am = [];
              for (let DD = 0; 256 > DD; DD++) {
                let ED = DD;
                for (let DD = 0; 8 > DD; DD++) ED = 1 & ED ? 3988292384 ^ ED >>> 1 : ED >>> 1;
                Am[DD] = ED >>> 0
              }
              return Am
            })();
            let aD = 4294967295;
            for (let cD = 0; DD.length > cD; cD++) aD = ED[255 & (aD ^ DD[cD])] ^ aD >>> 8;
            return (4294967295 ^ aD) >>> 0
          })(ED) && Pm("invalid-crc");
          const kD = ED.length >>> 0;
          mD.getUint32(4, !0) !== kD && Pm("invalid-size")
        })), function(DD, ED) {
          return Gm.apply(this, arguments)
        });
      var Gm;

      function tm() {
        return tm = kD((function*(DD) {
          let ED = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
            aD = arguments.length > 2 ? arguments[2] : void 0;
          try {
            const ED = (new TextEncoder).encode(DD),
              aD = new globalThis.CompressionStream("gzip"),
              mD = aD.writable.getWriter(),
              TD = mD.write(ED).then((() => mD.close())).catch((cD = kD((function*(DD) {
                try {
                  yield mD.abort(DD)
                } catch (DD) {}
                throw DD
              })), function(DD) {
                return cD.apply(this, arguments)
              })),
              vD = new Response(aD.readable).blob(),
              [nD] = yield Promise.all([vD, TD]);
            return yield Nm(nD, ED), nD
          } catch (DD) {
            if (null == aD ? void 0 : aD.rethrow) throw DD;
            return ED && console.error("Failed to gzip compress data", DD), null
          }
          var cD
        })), tm.apply(this, arguments)
      }
      const Km = "0.9.4",
        Hm = {
          DEBUG: !1,
          LIB_VERSION: Km,
          LIB_NAME: "browser-common",
          JS_SDK_VERSION: Km
        },
        Qm = function(DD) {
          let {
            debugEnabled: ED
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          const aD = {
            N(aD) {
              let cD;
              try {
                cD = typeof window > "u" ? void 0 : window
              } catch (DD) {
                return
              }
              for (var mD = arguments.length, kD = new Array(mD > 1 ? mD - 1 : 0), TD = 1; TD < mD; TD++) kD[TD - 1] = arguments[TD];
              cD && (Hm.DEBUG || cD.POSTHOG_DEBUG || ED) && !ym(cD.console) && cD.console && ("__rrweb_original__" in cD.console[aD] ? cD.console[aD].__rrweb_original__ : cD.console[aD])(DD, ...kD)
            },
            debug() {
              for (var DD = arguments.length, ED = new Array(DD), cD = 0; cD < DD; cD++) ED[cD] = arguments[cD];
              aD.N("debug", ...ED)
            },
            info() {
              for (var DD = arguments.length, ED = new Array(DD), cD = 0; cD < DD; cD++) ED[cD] = arguments[cD];
              aD.N("log", ...ED)
            },
            warn() {
              for (var DD = arguments.length, ED = new Array(DD), cD = 0; cD < DD; cD++) ED[cD] = arguments[cD];
              aD.N("warn", ...ED)
            },
            error() {
              for (var DD = arguments.length, ED = new Array(DD), cD = 0; cD < DD; cD++) ED[cD] = arguments[cD];
              aD.N("error", ...ED)
            },
            critical() {
              for (var ED = arguments.length, aD = new Array(ED), cD = 0; cD < ED; cD++) aD[cD] = arguments[cD];
              console.error(DD, ...aD)
            },
            uninitializedWarning(DD) {
              aD.error(`You must initialize PostHog before calling ${DD}`)
            },
            createLogger: (ED, aD) => Qm(`${DD} ${ED}`, aD)
          };
          return aD
        },
        rm = Qm("[PostHog.js]"),
        qm = rm.createLogger;

      function Bm(DD, ED) {
        if (!Fm(DD))
          if (sm(DD)) DD.forEach(ED);
          else if (em(DD)) DD.forEach(((DD, aD) => ED(DD, aD)));
        else
          for (const aD in DD) Tm.call(DD, aD) && ED(DD[aD], aD)
      }

      function Jm(DD, ED, aD, cD) {
        const {
          capture: mD = !1,
          passive: kD = !0
        } = null != cD ? cD : {};
        null == DD || DD.addEventListener(ED, aD, {
          capture: mD,
          passive: kD
        })
      }
      const Rm = ["localhost", "127.0.0.1"],
        Xm = DD => {
          const ED = null == Em ? void 0 : Em.createElement("a");
          return ym(ED) ? null : (ED.href = DD, ED)
        },
        om = () => {},
        Lm = DD => {
          var ED;
          if (Im(DD)) return null !== (ED = DD.__posthog_layer__) && void 0 !== ED ? ED : DD.__rrweb_layer__
        };

      function xm(DD, ED, aD) {
        try {
          if (!(ED in DD)) return om;
          const cD = {
              next: DD[ED]
            },
            mD = aD((function() {
              for (var DD = arguments.length, ED = new Array(DD), aD = 0; aD < DD; aD++) ED[aD] = arguments[aD];
              return cD.next.apply(this, ED)
            }));
          return Im(mD) && (mD.prototype = mD.prototype || {}, Object.defineProperties(mD, {
            __posthog_wrapped__: {
              enumerable: !1,
              value: !0
            },
            __posthog_layer__: {
              enumerable: !1,
              value: cD
            }
          })), DD[ED] = mD, () => {
            if (DD[ED] === mD) return void(DD[ED] = cD.next);
            let aD = DD[ED],
              kD = Lm(aD);
            for (; kD;) {
              if (kD.next === mD) return void(kD.next = cD.next);
              aD = kD.next, kD = Lm(aD)
            }
          }
        } catch (DD) {
          return om
        }
      }

      function im(DD, ED) {
        var aD;
        const cD = function(DD) {
            try {
              return "string" == typeof DD ? new URL(DD).hostname : "url" in DD ? new URL(DD.url).hostname : DD.hostname
            } catch (DD) {
              return null
            }
          }(DD),
          mD = {
            hostname: cD,
            isHostDenied: !1
          };
        if (!(null === (aD = ED.payloadHostDenyList) || void 0 === aD ? void 0 : aD.length) || !(null == cD ? void 0 : cD.trim().length)) return mD;
        for (const kD of ED.payloadHostDenyList)
          if (cD.endsWith(kD)) return {
            hostname: cD,
            isHostDenied: !0
          };
        return mD
      }

      function zm(DD) {
        var ED;
        const aD = null == dc || null === (ED = dc.location) || void 0 === ED ? void 0 : ED.href;
        return ym(aD) ? void 0 : function(DD, ED) {
          var aD;
          const cD = null == DD || null === (aD = DD.config) || void 0 === aD ? void 0 : aD.get_current_url;
          if (!Im(cD)) return ED;
          try {
            const DD = cD(ED);
            return Sm(DD) && DD ? DD : ED
          } catch (DD) {
            return rm.error("Error in get_current_url, falling back to window.location.href", DD), ED
          }
        }(DD, aD)
      }
      const fm = "$stored_person_properties",
        lm = new RegExp("^(?:(4[0-9]{12}(?:[0-9]{3})?)|(5[1-5][0-9]{14})|(6(?:011|5[0-9]{2})[0-9]{12})|(3[47][0-9]{13})|(3(?:0[0-5]|[68][0-9])[0-9]{11})|((?:2131|1800|35[0-9]{3})[0-9]{11}))$"),
        hm = /(^|[^0-9A-Za-z_])([0-9][0-9 -]*[0-9])(?=$|[^0-9A-Za-z_])/g,
        Ym = [16, 15, 14, 13],
        Um = new RegExp("^(\\d{3}-?\\d{2}-?\\d{4})$"),
        pm = new RegExp("(^|[^0-9])((?!000|666)[0-9]{3}-?(?!00)[0-9]{2}-?(?!0000)[0-9]{4})(?=$|([^0-9]))", "g"),
        gm = /[0-9A-Za-z_]/;

      function Zm(DD) {
        let ED = 0,
          aD = !1;
        for (let cD = DD.length - 1; cD >= 0; cD--) {
          let mD = DD.charCodeAt(cD) - 48;
          aD && (mD *= 2, mD > 9 && (mD -= 9)), ED += mD, aD = !aD
        }
        return ED % 10 == 0
      }
      const Om = 1e6;

      function dm(DD) {
        var ED;
        return Math.min(Om, null !== (ED = DD.payloadSizeLimitBytes) && void 0 !== ED ? ED : Om)
      }
      const Dk = {
          initiatorTypes: ["audio", "beacon", "body", "css", "early-hint", "embed", "fetch", "frame", "iframe", "icon", "image", "img", "input", "link", "navigation", "object", "ping", "script", "track", "video", "xmlhttprequest"],
          maskRequestFn: DD => DD,
          recordHeaders: !1,
          recordBody: !1,
          recordInitialRequests: !1,
          recordPerformance: !1,
          performanceEntryTypeToObserve: ["first-input", "navigation", "paint", "resource"],
          payloadSizeLimitBytes: Om,
          payloadHostDenyList: [".lr-ingest.io", ".ingest.sentry.io", ".clarity.ms", "google-analytics.com", "analytics.google.com", "nr-data.net", "datadoghq.com", "datadoghq.eu", "ddog-gov.com", "segment.io", "rudderstack.com", "amplitude.com", "mixpanel.com", "hotjar.com", "hotjar.io", "fullstory.com"],
          streamNetworkBody: !1
        },
        Ek = ["authorization", "x-forwarded-for", "authorization", "cookie", "set-cookie", "x-api-key", "x-real-ip", "remote-addr", "forwarded", "proxy-authorization", "x-csrf-token", "x-csrftoken", "x-xsrf-token"],
        ak = ["password", "secret", "passwd", "api_key", "apikey", "auth", "credentials", "mysql_pwd", "privatekey", "private_key", "token"],
        ck = ["auth", "token", "secret", "session", "api-key", "apikey", "api_key", "credential", "password", "passwd", "cookie", "csrf", "xsrf"],
        mk = DD => {
          Fm(DD) || Bm(Object.keys(DD), (ED => {
            (DD => {
              const ED = DD.toLowerCase();
              return Ek.includes(ED) || ck.some((DD => ED.includes(DD)))
            })(ED) && (DD[ED] = "redacted")
          }))
        },
        kk = ["/s/", "/e/", "/i/"];

      function Tk(DD, ED, aD, cD) {
        if (Fm(DD)) return DD;
        let mD = (null == ED ? void 0 : ED["content-length"]) || function(DD) {
          return new Blob([DD]).size
        }(DD);
        return Sm(mD) && (mD = parseInt(mD)), mD > aD ? `[SessionRecording] ${cD} body too large to record (${mD} bytes)` : DD
      }

      function vk(DD, ED) {
        if (Fm(DD)) return DD;
        let aD = DD;
        return function(DD) {
          let ED = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          if (Fm(DD)) return !1;
          if (Sm(DD)) {
            if (DD = DD.trim(), ED ? lm.test((DD || "").replace(/[- ]/g, "")) : function(DD) {
                let ED;
                for (hm.lastIndex = 0; ED = hm.exec(DD);) {
                  const DD = ED[2];
                  if (!DD) continue;
                  const aD = DD.replace(/[- ]/g, "");
                  for (let ED = 0; aD.length > ED; ED++)
                    for (const DD of Ym) {
                      const cD = ED + DD;
                      if (aD.length >= cD) {
                        const DD = aD.slice(ED, cD);
                        if (lm.test(DD) && Zm(DD)) return !0
                      }
                    }
                }
                return !1
              }(DD)) return !1;
            if (ED ? Um.test(DD) : function(DD) {
                let ED;
                for (pm.lastIndex = 0; ED = pm.exec(DD);) {
                  const DD = ED[1],
                    aD = ED[3];
                  if (!(DD && aD && gm.test(DD) && gm.test(aD))) return !0
                }
                return !1
              }(DD)) return !1
          }
          return !0
        }(aD, !1) || (aD = "[SessionRecording] " + ED + " body redacted"), Bm(ak, (DD => {
          (null == aD ? void 0 : aD.length) && -1 !== (null == aD ? void 0 : aD.indexOf(DD)) && (aD = "[SessionRecording] " + ED + " body redacted as might contain: " + DD)
        })), aD
      }
      const nk = new WeakSet,
        sk = qm("[Recorder]"),
        Ik = DD => "navigation" === DD.entryType,
        uk = DD => "resource" === DD.entryType,
        yk = () => {};

      function Sk(DD, ED) {
        var aD;
        return Ik(ED) && "complete" === (null === (aD = DD.document) || void 0 === aD ? void 0 : aD.readyState) && ED.loadEventEnd > 0
      }

      function Ck(DD, ED) {
        return ED.recordInitialRequests ? DD.performance.getEntries().filter((aD => Sk(DD, aD) || uk(aD) && ED.initiatorTypes.includes(aD.initiatorType))) : ED.performanceEntryTypeToObserve.includes("navigation") ? function(DD) {
          var ED;
          return "complete" !== (null === (ED = DD.document) || void 0 === ED ? void 0 : ED.readyState) ? [] : DD.performance.getEntriesByType("navigation").filter((ED => Sk(DD, ED)))
        }(DD) : []
      }

      function Fk(DD, ED) {
        return !!ED && (Vm(ED) || ED[DD])
      }

      function jk(DD) {
        if ("undefined" == typeof Request) return !1;
        if (DD instanceof Request) return !0;
        try {
          return "[object Request]" === {}.toString.call(DD)
        } catch (DD) {
          return !1
        }
      }
      const Vk = ["image/", "video/", "audio/", "font/", "application/octet-stream", "application/pdf", "application/zip", "application/wasm"];

      function ek(DD) {
        let {
          type: ED,
          recordBody: aD,
          headers: cD,
          url: mD
        } = DD;

        function kD(DD) {
          const ED = Object.keys(cD).find((DD => "content-type" === DD.toLowerCase())),
            aD = ED && cD[ED];
          return DD.some((DD => null == aD ? void 0 : aD.toLowerCase().includes(DD)))
        }
        if (!aD) return !1;
        if (function DD(ED) {
            try {
              return "string" == typeof ED ? ED.startsWith("blob:") : ED instanceof URL ? "blob:" === ED.protocol : !!jk(ED) && DD(ED.url)
            } catch (DD) {
              return !1
            }
          }(mD)) return !1;
        if (kD(Vk)) return !1;
        if (Vm(aD)) return !0;
        if (sm(aD)) return kD(aD);
        const TD = aD[ED];
        return Vm(TD) ? TD : kD(TD)
      }

      function bk(DD, ED, aD, cD, mD) {
        return Wk.apply(this, arguments)
      }

      function Wk() {
        return Wk = kD((function*(DD, ED, aD, cD, mD) {
          let kD = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
          if (kD > 10) return sk.warn("Failed to get performance entry for request", {
            url: aD,
            initiatorType: ED
          }), null;
          const TD = function(DD, ED) {
            for (let aD = DD.length - 1; aD >= 0; aD -= 1)
              if (ED(DD[aD])) return DD[aD]
          }(DD.performance.getEntriesByName(aD), (DD => uk(DD) && DD.initiatorType === ED && (ym(cD) || DD.startTime >= cD) && (ym(mD) || mD >= DD.startTime)));
          return TD || (yield new Promise((DD => setTimeout(DD, 50 * kD))), bk(DD, ED, aD, cD, mD, kD + 1))
        })), Wk.apply(this, arguments)
      }

      function wk(DD) {
        let {
          body: ED,
          options: aD,
          url: cD
        } = DD;
        if (Fm(ED)) return null;
        const {
          hostname: mD,
          isHostDenied: kD
        } = im(cD, aD);
        if (kD) return mD + " is in deny list";
        if (Sm(ED)) return ED;
        if ((DD => "u" > typeof Document && DD instanceof Document)(ED)) return ED.textContent;
        if (em(ED)) return function(DD) {
          let ED, aD, cD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "&";
          const mD = [];
          return Bm(DD, (function(DD, cD) {
            ym(DD) || ym(cD) || "undefined" === cD || (ED = encodeURIComponent((DD => DD instanceof File)(DD) ? DD.name : DD.toString()), aD = encodeURIComponent(cD), mD[mD.length] = aD + "=" + ED)
          })), mD.join(cD)
        }(ED);
        if (um(ED)) try {
          return JSON.stringify(ED)
        } catch (ED) {
          return "[SessionReplay] Failed to stringify response object"
        }
        return "[SessionReplay] Cannot read body of type " + toString.call(ED)
      }

      function Mk(DD, ED) {
        let {
          entry: aD,
          method: mD,
          status: kD,
          networkRequest: TD,
          isInitial: vD,
          start: nD,
          end: sD,
          url: ID,
          initiatorType: uD
        } = ED;
        nD = aD ? aD.startTime : nD, sD = aD ? aD.responseEnd : sD;
        const yD = Math.floor(Date.now() - DD.performance.now()),
          SD = Math.floor(yD + (nD || 0)),
          CD = [cD(cD({}, aD ? JSON.parse(JSON.stringify(aD.toJSON())) : {
            name: ID
          }), {}, {
            startTime: ym(nD) ? void 0 : Math.round(nD),
            endTime: ym(sD) ? void 0 : Math.round(sD),
            timeOrigin: yD,
            timestamp: SD,
            method: mD,
            initiatorType: uD || (aD ? aD.initiatorType : void 0),
            status: kD,
            requestHeaders: TD.requestHeaders,
            requestBody: TD.requestBody,
            responseHeaders: TD.responseHeaders,
            responseBody: TD.responseBody,
            isInitial: vD
          })];
        if ((DD => !Cm(DD) && ("navigation" === DD.entryType || "resource" === DD.entryType))(aD))
          for (const cD of aD.serverTiming || []) CD.push({
            timeOrigin: yD,
            timestamp: SD,
            startTime: Math.round(aD.startTime),
            name: cD.name,
            duration: cD.duration,
            entryType: "serverTiming"
          });
        return CD
      }
      const Ak = ["video/", "audio/"];

      function Pk(DD) {
        return um(DD) && Im(DD.getReader) && Im(DD.tee)
      }
      const Nk = "[SessionReplay] Timeout while trying to read body",
        Gk = "[SessionReplay] Failed to read body";

      function tk(DD) {
        return `${Gk}: ${DD}`
      }

      function Kk(DD) {
        return `[SessionReplay] Body too large to record (> ${DD} bytes)`
      }

      function Hk(DD, ED) {
        if (!ED.streamNetworkBody) return function(DD) {
          return new Promise((ED => {
            const aD = setTimeout((() => ED(Nk)), 500);
            try {
              DD.clone().text().then((DD => ED(DD)), (DD => ED(tk(DD)))).finally((() => clearTimeout(aD)))
            } catch (DD) {
              clearTimeout(aD), ED(Gk)
            }
          }))
        }(DD);
        const aD = dm(ED);
        return function(DD, ED) {
          try {
            var aD, cD;
            const mD = null === (aD = DD.headers) || void 0 === aD || null === (cD = aD.get) || void 0 === cD ? void 0 : cD.call(aD, "content-length");
            if (!mD) return !1;
            const kD = parseInt(mD, 10);
            return Number.isFinite(kD) && kD > ED
          } catch (DD) {
            return !1
          }
        }(DD, aD) ? Promise.resolve(Kk(aD)) : function(DD, ED) {
          return new Promise((aD => {
            let cD, mD = !1;

            function kD() {
              try {
                null == cD || cD.cancel().catch((() => {}))
              } catch (DD) {}
            }

            function TD(DD) {
              mD || (mD = !0, clearTimeout(vD), kD(), aD(DD))
            }
            const vD = setTimeout((() => TD(Nk)), 500);
            let nD;
            try {
              nD = DD.clone()
            } catch (DD) {
              return void TD(Gk)
            }
            const sD = nD.body;
            if (!Pk(sD) || "undefined" == typeof TextDecoder) {
              try {
                nD.text().then((DD => TD(DD)), (DD => TD(tk(DD))))
              } catch (DD) {
                TD(Gk)
              }
              return
            }
            try {
              cD = sD.getReader()
            } catch (DD) {
              return void TD(Gk)
            }
            const ID = [];
            let uD = 0;
            ! function DD() {
              cD.read().then((aD => {
                let {
                  done: cD,
                  value: vD
                } = aD;
                if (mD) kD();
                else if (cD) TD((new TextDecoder).decode(function(DD, ED) {
                  const aD = new Uint8Array(ED);
                  let cD = 0;
                  for (const mD of DD) aD.set(mD, cD), cD += mD.byteLength;
                  return aD
                }(ID, uD)));
                else {
                  if (vD) {
                    if (uD + vD.byteLength > ED) return void TD(Kk(ED));
                    uD += vD.byteLength, ID.push(vD)
                  }
                  DD()
                }
              }), (DD => TD(tk(DD))))
            }()
          }))
        }(DD, aD)
      }

      function Qk(DD) {
        return rk.apply(this, arguments)
      }

      function rk() {
        return (rk = kD((function*(DD) {
          let {
            r: ED,
            options: aD,
            url: cD
          } = DD;
          const {
            hostname: mD,
            isHostDenied: kD
          } = im(cD, aD);
          return kD ? Promise.resolve(mD + " is in deny list") : Hk(ED, aD)
        }))).apply(this, arguments)
      }

      function qk(DD) {
        return Bk.apply(this, arguments)
      }

      function Bk() {
        return (Bk = kD((function*(DD) {
          let {
            r: ED,
            options: aD,
            url: cD
          } = DD;
          const mD = function(DD) {
            let {
              r: ED,
              options: aD,
              url: cD
            } = DD;
            var mD;
            if ("chunked" === ED.headers.get("Transfer-Encoding")) return "Chunked Transfer-Encoding is not supported";
            const kD = null === (mD = ED.headers.get("Content-Type")) || void 0 === mD ? void 0 : mD.toLowerCase(),
              TD = Ak.some((DD => null == kD ? void 0 : kD.startsWith(DD)));
            if (kD && TD) return `Content-Type ${kD} is not supported`;
            const {
              hostname: vD,
              isHostDenied: nD
            } = im(cD, aD);
            return nD ? vD + " is in deny list" : null
          }({
            r: ED,
            options: aD,
            url: cD
          });
          return Cm(mD) ? Hk(ED, aD) : Promise.resolve(mD)
        }))).apply(this, arguments)
      }
      let Jk = null;

      function Rk(DD, ED, aD) {
        if (!("performance" in ED)) return () => {};
        if (Jk) return sk.warn("Network observer already initialised, doing nothing"), () => {};
        const mD = aD ? Object.assign({}, Dk, aD) : Dk;
        let TD = !0,
          vD = !1;
        const nD = ED => {
            if (!TD) return;
            const aD = [];
            let kD = !1;
            ED.requests.forEach((DD => {
              const ED = "serverTiming" === DD.entryType;
              if (ED && kD) return;
              let cD;
              try {
                cD = mD.maskRequestFn(DD)
              } catch (DD) {
                return vD || (vD = !0, sk.warn("Network capture masking callback failed; dropping the record. Further masking failures will not be logged for this observer.")), void(ED || (kD = !0))
              }
              ED || (kD = !cD || (DD => !!DD && nk.has(DD))(cD)), cD && aD.push(cD)
            })), aD.length > 0 && DD(cD(cD({}, ED), {}, {
              requests: aD
            }))
          },
          sD = function(DD, ED, aD) {
            try {
              DD({
                requests: Ck(ED, aD).flatMap((DD => Mk(ED, {
                  entry: DD,
                  method: void 0,
                  status: void 0,
                  networkRequest: {},
                  isInitial: !0
                }))),
                isInitial: !0
              })
            } catch (DD) {
              sk.error("Failed to capture initial performance entries for network capture", DD)
            }
            const cD = ED.PerformanceObserver,
              mD = null == cD ? void 0 : cD.supportedEntryTypes;
            if (!cD || !sm(mD)) return;
            const kD = mD.filter((DD => aD.performanceEntryTypeToObserve.includes(DD)));
            if (!kD.length) return;
            const TD = new cD((cD => {
              DD({
                requests: cD.getEntries().filter((DD => Ik(DD) || uk(DD) && aD.initiatorTypes.includes(DD.initiatorType) && (DD => !aD.recordBody && !aD.recordHeaders || "xmlhttprequest" !== DD.initiatorType && "fetch" !== DD.initiatorType)(DD))).flatMap((DD => Mk(ED, {
                  entry: DD,
                  method: void 0,
                  status: void 0,
                  networkRequest: {}
                })))
              })
            }));
            return TD.observe({
              entryTypes: kD
            }), () => {
              TD.disconnect()
            }
          }(nD, ED, mD),
          ID = mD.recordHeaders || mD.recordBody;
        if (!sD && !ID) return TD = !1, yk;
        let uD = () => {},
          yD = () => {};
        return ID && (uD = function(DD, ED, aD) {
          if (!aD.initiatorTypes.includes("xmlhttprequest")) return () => {};
          const cD = Fk("request", aD.recordHeaders),
            mD = Fk("response", aD.recordHeaders),
            kD = xm(ED.XMLHttpRequest.prototype, "open", (kD => function(TD, vD) {
              let nD = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
                sD = arguments.length > 3 ? arguments[3] : void 0,
                ID = arguments.length > 4 ? arguments[4] : void 0;
              const uD = this;
              try {
                const kD = new Request(vD),
                  nD = {};
                let sD, ID;
                const yD = {},
                  SD = uD.setRequestHeader.bind(uD);
                uD.setRequestHeader = (DD, ED) => (yD[DD] = ED, SD(DD, ED)), cD && (nD.requestHeaders = yD);
                const CD = uD.send.bind(uD);
                uD.send = DD => (ek({
                  type: "request",
                  headers: yD,
                  url: vD,
                  recordBody: aD.recordBody
                }) && (nD.requestBody = wk({
                  body: DD,
                  options: aD,
                  url: vD
                })), sD = ED.performance.now(), CD(DD));
                const FD = () => {
                    uD.removeEventListener("readystatechange", jD), uD.removeEventListener("error", FD), uD.removeEventListener("abort", FD), uD.removeEventListener("timeout", FD)
                  },
                  jD = () => {
                    if (uD.readyState !== uD.DONE) return;
                    FD(), ID = ED.performance.now();
                    const cD = {};
                    uD.getAllResponseHeaders().trim().split(/[\r\n]+/).forEach((DD => {
                      const ED = DD.split(": "),
                        aD = ED.shift(),
                        mD = ED.join(": ");
                      aD && (cD[aD] = mD)
                    })), mD && (nD.responseHeaders = cD), ek({
                      type: "response",
                      headers: cD,
                      url: vD,
                      recordBody: aD.recordBody
                    }) && (nD.responseBody = wk({
                      body: uD.response,
                      options: aD,
                      url: vD
                    })), bk(ED, "xmlhttprequest", kD.url, sD, ID).then((aD => {
                      DD({
                        requests: Mk(ED, {
                          entry: aD,
                          method: TD,
                          status: null == uD ? void 0 : uD.status,
                          networkRequest: nD,
                          start: sD,
                          end: ID,
                          url: vD.toString(),
                          initiatorType: "xmlhttprequest"
                        })
                      })
                    })).catch((() => {}))
                  };
                uD.addEventListener("readystatechange", jD), uD.addEventListener("error", FD), uD.addEventListener("abort", FD), uD.addEventListener("timeout", FD)
              } catch (DD) {
                sk.error("Failed to instrument XHR for network capture", DD)
              }
              kD.call(uD, TD, vD.toString(), nD, sD, ID)
            }));
          return () => {
            kD()
          }
        }(nD, ED, mD), yD = !0 === mD.captureFetchSynchronously ? function(DD, ED, aD) {
          if (!aD.initiatorTypes.includes("fetch")) return () => {};
          const cD = Fk("request", aD.recordHeaders),
            mD = Fk("response", aD.recordHeaders),
            TD = xm(ED, "fetch", (TD => function(vD, nD) {
              let sD;
              try {
                sD = new Request(vD, nD)
              } catch (DD) {
                sk.error("Failed to instrument fetch for network capture", DD);
                try {
                  return Promise.resolve(TD(vD, nD))
                } catch (DD) {
                  return new Promise(((aD, cD) => cD(DD)))
                }
              }
              const ID = {};
              let uD, yD;
              const SD = kD((function*() {
                  try {
                    const DD = {};
                    sD.headers.forEach(((ED, aD) => {
                      DD[aD] = ED
                    })), cD && (ID.requestHeaders = DD), !Pk(null == nD ? void 0 : nD.body) && ek({
                      type: "request",
                      headers: DD,
                      url: vD,
                      recordBody: aD.recordBody
                    }) && (ID.requestBody = yield Qk({
                      r: sD,
                      options: aD,
                      url: vD
                    }))
                  } catch (DD) {
                    sk.error("Failed to record fetch request for network capture", DD)
                  }
                }))(),
                CD = (FD = kD((function*(DD) {
                  try {
                    const ED = {};
                    DD.headers.forEach(((DD, aD) => {
                      ED[aD] = DD
                    })), mD && (ID.responseHeaders = ED), ek({
                      type: "response",
                      headers: ED,
                      url: vD,
                      recordBody: aD.recordBody
                    }) && (ID.responseBody = yield qk({
                      r: DD,
                      options: aD,
                      url: vD
                    }))
                  } catch (DD) {
                    sk.error("Failed to record fetch response for network capture", DD)
                  }
                })), function(DD) {
                  return FD.apply(this, arguments)
                });
              var FD;
              try {
                uD = ED.performance.now()
              } catch (DD) {}
              let jD;
              try {
                jD = jk(vD) ? TD(sD) : TD(vD, nD)
              } catch (DD) {
                jD = new Promise(((aD, cD) => cD(DD)))
              }
              const VD = Promise.resolve(jD).then((DD => {
                try {
                  yD = ED.performance.now()
                } catch (DD) {}
                return {
                  status: "fulfilled",
                  response: DD
                }
              }), (DD => ({
                status: "rejected",
                error: DD
              })));
              return kD((function*() {
                let aD;
                try {
                  yield SD;
                  const DD = yield VD;
                  if ("rejected" === DD.status) throw DD.error;
                  return aD = DD.response, yield CD(aD), aD
                } finally {
                  (cD = aD, bk(ED, "fetch", sD.url, uD, yD).then((aD => {
                    DD({
                      requests: Mk(ED, {
                        entry: aD,
                        method: sD.method,
                        status: null == cD ? void 0 : cD.status,
                        networkRequest: ID,
                        start: uD,
                        end: yD,
                        url: sD.url,
                        initiatorType: "fetch"
                      })
                    })
                  }))).catch((() => {}))
                }
                var cD
              }))()
            }));
          return () => {
            TD()
          }
        }(nD, ED, mD) : function(DD, ED, aD) {
          if (!aD.initiatorTypes.includes("fetch")) return () => {};
          const cD = Fk("request", aD.recordHeaders),
            mD = Fk("response", aD.recordHeaders),
            TD = xm(ED, "fetch", (TD => function() {
              var vD = kD((function*(kD, vD) {
                let nD, sD;
                try {
                  nD = new Request(kD, vD)
                } catch (DD) {
                  return sk.error("Failed to instrument fetch for network capture", DD), TD(kD, vD)
                }
                const ID = {};
                let uD, yD;
                try {
                  try {
                    const DD = {};
                    nD.headers.forEach(((ED, aD) => {
                      DD[aD] = ED
                    })), cD && (ID.requestHeaders = DD), !Pk(null == vD ? void 0 : vD.body) && ek({
                      type: "request",
                      headers: DD,
                      url: kD,
                      recordBody: aD.recordBody
                    }) && (ID.requestBody = yield Qk({
                      r: nD,
                      options: aD,
                      url: kD
                    }))
                  } catch (DD) {
                    sk.error("Failed to record fetch request for network capture", DD)
                  }
                  uD = ED.performance.now(), sD = jk(kD) ? yield TD(nD): yield TD(kD, vD), yD = ED.performance.now();
                  try {
                    const DD = {};
                    sD.headers.forEach(((ED, aD) => {
                      DD[aD] = ED
                    })), mD && (ID.responseHeaders = DD), ek({
                      type: "response",
                      headers: DD,
                      url: kD,
                      recordBody: aD.recordBody
                    }) && (ID.responseBody = yield qk({
                      r: sD,
                      options: aD,
                      url: kD
                    }))
                  } catch (DD) {
                    sk.error("Failed to record fetch response for network capture", DD)
                  }
                  return sD
                } finally {
                  bk(ED, "fetch", nD.url, uD, yD).then((aD => {
                    DD({
                      requests: Mk(ED, {
                        entry: aD,
                        method: nD.method,
                        status: null == sD ? void 0 : sD.status,
                        networkRequest: ID,
                        start: uD,
                        end: yD,
                        url: nD.url,
                        initiatorType: "fetch"
                      })
                    })
                  })).catch((() => {}))
                }
              }));
              return function(DD, ED) {
                return vD.apply(this, arguments)
              }
            }()));
          return () => {
            TD()
          }
        }(nD, ED, mD)), Jk = () => {
          TD = !1, null == sD || sD(), uD(), yD(), Jk = null
        }, Jk
      }
      const Xk = "$replay_override_sampling",
        Lk = "$replay_override_linked_flag",
        xk = "$replay_override_url_trigger",
        ik = "$replay_override_event_trigger",
        zk = "$session_is_sampled",
        fk = "$session_recording_url_trigger_activated_session",
        lk = "$session_recording_event_trigger_activated_session",
        hk = "$posthog_sr_group_event_trigger_",
        Yk = "$posthog_sr_group_url_trigger_",
        Uk = "$sess_rec_flush_size",
        pk = "$sdk_debug_replay_event_trigger_status",
        gk = "$sdk_debug_replay_linked_flag_trigger_status",
        Zk = "$sdk_debug_replay_matched_recording_trigger_groups",
        Ok = "$sdk_debug_replay_pending_trigger_conditions",
        dk = "$sdk_debug_replay_remote_trigger_matching_config",
        DT = "$sdk_debug_replay_trigger_groups_count",
        ET = "$sdk_debug_replay_url_trigger_status",
        aT = "$sdk_debug_rrweb_attached",
        cT = "$sdk_debug_rrweb_start_attempted",
        mT = "$session_recording_start_reason",
        kT = "disabled",
        TT = "sampled",
        vT = "active",
        nT = "buffering",
        sT = "paused",
        IT = "rrweb_error",
        uT = "trigger_activated",
        yT = "trigger_pending",
        ST = "trigger_disabled";

      function CT(DD, ED, aD, cD, mD, kD) {
        return 0 === ED ? ST : (null == DD ? void 0 : DD.get_property(aD ? cD + aD : mD)) === kD ? uT : yT
      }

      function FT(DD, ED, aD) {
        return ED.some((ED => {
          var cD;
          return "regex" === ED.matching && (null !== (cD = null == aD ? void 0 : aD.get(ED.url)) && void 0 !== cD ? cD : new RegExp(ED.url)).test(DD)
        }))
      }

      function jT(DD) {
        return DD.includes("trigger_activated") ? uT : DD.includes("trigger_pending") ? yT : ST
      }

      function VT(DD) {
        const ED = new Set(DD);
        switch (ED.delete(ST), ED.size) {
          case 0:
            return ST;
          case 1:
            return Array.from(ED)[0];
          default:
            return yT
        }
      }
      var eT = class {
          constructor(DD) {
            this.q = DD
          }
          triggerStatus(DD) {
            return jT(this.q.map((ED => ED.triggerStatus(DD))))
          }
          triggerStatusNoSideEffects(DD) {
            return jT(this.q.map((ED => ED.triggerStatusNoSideEffects(DD))))
          }
          stop() {
            this.q.forEach((DD => DD.stop()))
          }
        },
        bT = class {
          constructor(DD) {
            this.q = DD
          }
          triggerStatus(DD) {
            return VT(this.q.map((ED => ED.triggerStatus(DD))))
          }
          triggerStatusNoSideEffects(DD) {
            return VT(this.q.map((ED => ED.triggerStatusNoSideEffects(DD))))
          }
          stop() {
            this.q.forEach((DD => DD.stop()))
          }
        },
        WT = class {
          triggerStatus() {
            return this.triggerStatusNoSideEffects()
          }
          triggerStatusNoSideEffects() {
            return uT
          }
          stop() {}
        };
      const wT = DD => "sessionRecording" in DD;
      var MT = class {
          constructor(DD, ED) {
            this._instance = DD, this.j = [], this.B = [], this.H = new Map, this.U = new Map, this.W = "", this.urlBlocked = !1, this.V = ED
          }
          onConfig(DD) {
            var ED, aD;
            this.j = (wT(DD) ? um(DD.sessionRecording) ? null === (ED = DD.sessionRecording) || void 0 === ED ? void 0 : ED.urlTriggers : [] : null == DD ? void 0 : DD.urlTriggers) || [], this.B = (wT(DD) ? um(DD.sessionRecording) ? null === (aD = DD.sessionRecording) || void 0 === aD ? void 0 : aD.urlBlocklist : [] : null == DD ? void 0 : DD.urlBlocklist) || [], this.G()
          }
          G() {
            this.H.clear(), this.U.clear();
            for (const DD of this.j)
              if ("regex" === DD.matching && !this.H.has(DD.url)) try {
                this.H.set(DD.url, new RegExp(DD.url))
              } catch (ED) {
                rm.error("Invalid URL trigger regex pattern:", DD.url, ED)
              }
            for (const DD of this.B)
              if ("regex" === DD.matching && !this.U.has(DD.url)) try {
                this.U.set(DD.url, new RegExp(DD.url))
              } catch (ED) {
                rm.error("Invalid URL blocklist regex pattern:", DD.url, ED)
              }
          }
          onRemoteConfig(DD) {
            this.onConfig(DD)
          }
          Z(DD) {
            return CT(this._instance, this.j.length, this.V, Yk, fk, DD)
          }
          triggerStatus(DD) {
            const ED = this.triggerStatusNoSideEffects(DD);
            return this._instance.register_for_session({
              [ET]: ED
            }), ED
          }
          triggerStatusNoSideEffects(DD) {
            return this.Z(DD)
          }
          isCurrentUrlBlocked() {
            const DD = zm(this._instance);
            if (!DD) return !1;
            try {
              return FT(DD, this.B, this.U)
            } catch (DD) {
              return !0
            }
          }
          checkUrlBlocklist(DD, ED) {
            const aD = zm(this._instance);
            if (!aD) return;
            if (aD === this.W) return;
            this.W = aD;
            const cD = this.urlBlocked,
              mD = FT(aD, this.B, this.U);
            cD && mD || (mD && !cD ? DD() : !mD && cD && ED())
          }
          checkUrlTriggerConditions(DD, ED, aD, cD) {
            const mD = zm(this._instance);
            if (!mD) return;
            if (mD === this.W) return;
            this.W = mD;
            const kD = this.urlBlocked,
              TD = FT(mD, this.B, this.U);
            TD && !kD ? DD() : !TD && kD && ED();
            const vD = this.Z(cD) === uT,
              nD = FT(mD, this.j, this.H);
            !vD && nD && aD("url", mD)
          }
          stop() {
            this.W = ""
          }
        },
        AT = class {
          constructor(DD) {
            this._instance = DD, this.linkedFlag = null, this.linkedFlagSeen = !1, this.J = () => {}
          }
          triggerStatus() {
            const DD = this.triggerStatusNoSideEffects();
            return this._instance.register_for_session({
              [gk]: DD
            }), DD
          }
          triggerStatusNoSideEffects() {
            let DD = yT;
            return Fm(this.linkedFlag) && (DD = ST), this.linkedFlagSeen && (DD = uT), DD
          }
          onConfig(DD, ED) {
            var aD;
            if (this.linkedFlag = (wT(DD) ? um(DD.sessionRecording) ? null === (aD = DD.sessionRecording) || void 0 === aD ? void 0 : aD.linkedFlag : null : null == DD ? void 0 : DD.linkedFlag) || null, !Fm(this.linkedFlag) && !this.linkedFlagSeen) {
              const DD = Sm(this.linkedFlag) ? this.linkedFlag : this.linkedFlag.flag,
                aD = Sm(this.linkedFlag) ? null : this.linkedFlag.variant;
              this.J = this._instance.onFeatureFlags(((cD, mD) => {
                let kD = !1;
                if (um(mD) && DD in mD) {
                  const ED = mD[DD];
                  kD = Vm(ED) ? !0 === ED : aD ? ED === aD : !!ED
                }
                const TD = kD && !this.linkedFlagSeen;
                this.linkedFlagSeen = kD, TD && ED(DD, aD)
              }))
            }
          }
          onRemoteConfig(DD, ED) {
            this.onConfig(DD, ED)
          }
          stop() {
            this.J()
          }
        },
        PT = class {
          constructor(DD, ED) {
            this._instance = DD, this.K = [], this.V = ED
          }
          onConfig(DD) {
            var ED;
            this.K = (wT(DD) ? um(DD.sessionRecording) ? null === (ED = DD.sessionRecording) || void 0 === ED ? void 0 : ED.eventTriggers : [] : null == DD ? void 0 : DD.eventTriggers) || []
          }
          onRemoteConfig(DD) {
            this.onConfig(DD)
          }
          X(DD) {
            return CT(this._instance, this.K.length, this.V, hk, lk, DD)
          }
          triggerStatus(DD) {
            const ED = this.triggerStatusNoSideEffects(DD);
            return this._instance.register_for_session({
              [pk]: ED
            }), ED
          }
          triggerStatusNoSideEffects(DD) {
            return this.X(DD)
          }
          checkEventTriggerConditions(DD, ED, aD) {
            if (0 === this.K.length) return;
            const cD = this.X(aD) === uT,
              mD = this.K.includes(DD);
            !cD && mD && ED("event", DD)
          }
          stop() {}
        },
        NT = class {
          constructor(DD, ED, aD) {
            if (this._instance = DD, this.group = ED, this.Y = new MT(DD, ED.id), this.tt = new PT(DD, ED.id), this.et = new AT(DD), ED.conditions.events && ED.conditions.events.length > 0 || ED.conditions.urls && ED.conditions.urls.length > 0 || ED.conditions.flag) {
              const DD = (ED.conditions.events || []).map((DD => DD.name)),
                cD = {
                  urlTriggers: ED.conditions.urls || [],
                  eventTriggers: DD,
                  linkedFlag: ED.conditions.flag || null,
                  urlBlocklist: []
                };
              this.Y.onConfig(cD), this.tt.onConfig(cD), this.et.onConfig(cD, aD);
              const mD = [this.tt, this.Y, this.et];
              this.nt = "any" === ED.conditions.matchType ? new eT(mD) : new bT(mD)
            } else this.nt = new WT
          }
          triggerStatus(DD) {
            return this.nt.triggerStatus(DD)
          }
          triggerStatusNoSideEffects(DD) {
            return this.nt.triggerStatusNoSideEffects(DD)
          }
          getPendingTriggerConditions(DD) {
            return "trigger_pending" !== this.triggerStatusNoSideEffects(DD) ? [] : [{
              label: "URL condition not matched",
              status: this.Y.triggerStatusNoSideEffects(DD)
            }, {
              label: "event condition not matched",
              status: this.tt.triggerStatusNoSideEffects(DD)
            }, {
              label: "linked flag condition not matched",
              status: this.et.triggerStatusNoSideEffects()
            }].filter((DD => {
              let {
                status: ED
              } = DD;
              return ED === yT
            })).map((DD => {
              let {
                label: ED
              } = DD;
              return ED
            }))
          }
          checkEventTriggerConditions(DD, ED, aD) {
            this.tt.checkEventTriggerConditions(DD, ED, aD)
          }
          checkUrlTriggerConditions(DD, ED, aD, cD) {
            this.Y.checkUrlTriggerConditions(DD, ED, aD, cD)
          }
          activateTrigger(DD, ED) {
            var aD;
            const cD = "url" === DD ? Yk + this.group.id : hk + this.group.id;
            null === (aD = this._instance.persistence) || void 0 === aD || aD.register({
              [cD]: ED
            })
          }
          stop() {
            this.Y.stop(), this.tt.stop(), this.et.stop()
          }
        };

      function GT(DD) {
        if (DD.rrwebError) return IT;
        if (!DD.receivedFlags) return nT;
        if (!DD.isRecordingEnabled) return kT;
        if (DD.urlTriggerMatching.urlBlocked) return sT;
        const ED = !0 === DD.isSampled,
          aD = new eT([DD.eventTriggerMatching, DD.urlTriggerMatching, DD.linkedFlagMatching]).triggerStatus(DD.sessionId);
        return ED ? TT : "trigger_activated" === aD ? vT : "trigger_pending" === aD ? nT : !1 === DD.isSampled ? kT : vT
      }

      function tT(DD) {
        if (DD.rrwebError) return IT;
        if (!DD.receivedFlags) return nT;
        if (!DD.isRecordingEnabled) return kT;
        if (DD.urlTriggerMatching.urlBlocked) return sT;
        const ED = new bT([DD.eventTriggerMatching, DD.urlTriggerMatching, DD.linkedFlagMatching]).triggerStatus(DD.sessionId),
          aD = ED !== ST,
          cD = Vm(DD.isSampled);
        return aD && "trigger_pending" === ED ? nT : aD && "trigger_disabled" === ED || cD && !DD.isSampled ? kT : !0 === DD.isSampled ? TT : vT
      }

      function KT() {
        const DD = [];
        return function(ED, aD) {
          if (um(aD) || sm(aD)) {
            for (; DD.length > 0 && DD[DD.length - 1] !== this;) DD.pop();
            return DD.includes(aD) ? "[Circular]" : (DD.push(aD), aD)
          }
          return aD
        }
      }

      function HT(DD) {
        try {
          const ED = JSON.stringify(DD, KT());
          return ED ? new Blob([ED]).size : 0
        } catch (DD) {
          return -1
        }
      }

      function QT(DD) {
        if (Cm(DD)) return 4;
        if (ym(DD)) return 0;
        switch (typeof DD) {
          case "string":
            return DD.length + 2;
          case "number":
            return String(DD).length;
          case "boolean":
            return DD ? 4 : 5;
          case "object": {
            if (sm(DD)) {
              let ED = 2;
              for (let aD = 0; DD.length > aD; aD++) {
                aD > 0 && (ED += 1);
                const cD = DD[aD];
                ED += ym(cD) || Cm(cD) ? 4 : QT(cD)
              }
              return ED
            }
            const ED = DD;
            let aD = 2,
              cD = !0;
            for (const DD in ED) {
              if (!{}.hasOwnProperty.call(ED, DD)) continue;
              const mD = ED[DD];
              ym(mD) || (cD || (aD += 1), cD = !1, aD += DD.length + 3 + QT(mD))
            }
            return aD
          }
          default:
            return 0
        }
      }

      function rT(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 6606028.8;
        if (DD.size >= ED && DD.data.length > 1) {
          const ED = Math.floor(DD.data.length / 2),
            aD = DD.sizes.slice(0, ED),
            cD = DD.sizes.slice(ED);
          return [rT({
            size: aD.reduce(((DD, ED) => DD + ED), 0),
            data: DD.data.slice(0, ED),
            sizes: aD,
            sessionId: DD.sessionId,
            windowId: DD.windowId
          }), rT({
            size: cD.reduce(((DD, ED) => DD + ED), 0),
            data: DD.data.slice(ED),
            sizes: cD,
            sessionId: DD.sessionId,
            windowId: DD.windowId
          })].flatMap((DD => DD))
        }
        return [DD]
      }
      var qT = Uint8Array,
        BT = Uint16Array,
        JT = Uint32Array,
        RT = new qT([0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0, 0, 0, 0]),
        XT = new qT([0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13, 0, 0]),
        oT = new qT([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]),
        LT = function(DD, ED) {
          for (var aD = new BT(31), cD = 0; 31 > cD; ++cD) aD[cD] = ED += 1 << DD[cD - 1];
          var mD = new JT(aD[30]);
          for (cD = 1; 30 > cD; ++cD)
            for (var kD = aD[cD]; aD[cD + 1] > kD; ++kD) mD[kD] = kD - aD[cD] << 5 | cD;
          return [aD, mD]
        },
        xT = LT(RT, 2),
        iT = xT[1];
      xT[0][28] = 258, iT[258] = 28;
      for (var zT = LT(XT, 0)[1], fT = new BT(32768), lT = 0; 32768 > lT; ++lT) {
        var hT = (43690 & lT) >>> 1 | (21845 & lT) << 1;
        fT[lT] = ((65280 & (hT = (61680 & (hT = (52428 & hT) >>> 2 | (13107 & hT) << 2)) >>> 4 | (3855 & hT) << 4)) >>> 8 | (255 & hT) << 8) >>> 1
      }
      var YT = function(DD, ED, aD) {
          for (var cD = DD.length, mD = 0, kD = new BT(ED); cD > mD; ++mD) ++kD[DD[mD] - 1];
          var TD, vD = new BT(ED);
          for (mD = 0; ED > mD; ++mD) vD[mD] = vD[mD - 1] + kD[mD - 1] << 1;
          if (aD) {
            TD = new BT(1 << ED);
            var nD = 15 - ED;
            for (mD = 0; cD > mD; ++mD)
              if (DD[mD])
                for (var sD = mD << 4 | DD[mD], ID = ED - DD[mD], uD = vD[DD[mD] - 1]++ << ID, yD = uD | (1 << ID) - 1; yD >= uD; ++uD) TD[fT[uD] >>> nD] = sD
          } else
            for (TD = new BT(cD), mD = 0; cD > mD; ++mD) TD[mD] = fT[vD[DD[mD] - 1]++] >>> 15 - DD[mD];
          return TD
        },
        UT = new qT(288);
      for (lT = 0; 144 > lT; ++lT) UT[lT] = 8;
      for (lT = 144; 256 > lT; ++lT) UT[lT] = 9;
      for (lT = 256; 280 > lT; ++lT) UT[lT] = 7;
      for (lT = 280; 288 > lT; ++lT) UT[lT] = 8;
      var pT = new qT(32);
      for (lT = 0; 32 > lT; ++lT) pT[lT] = 5;
      var gT = YT(UT, 9, 0),
        ZT = YT(pT, 5, 0),
        OT = function(DD) {
          return (DD / 8 | 0) + (7 & DD && 1)
        },
        dT = function(DD, ED, aD) {
          (null == ED || 0 > ED) && (ED = 0), (null == aD || aD > DD.length) && (aD = DD.length);
          var cD = new(DD instanceof BT ? BT : DD instanceof JT ? JT : qT)(aD - ED);
          return cD.set(DD.subarray(ED, aD)), cD
        },
        Dv = function(DD, ED, aD) {
          var cD = ED / 8 | 0;
          DD[cD] |= aD <<= 7 & ED, DD[cD + 1] |= aD >>> 8
        },
        Ev = function(DD, ED, aD) {
          var cD = ED / 8 | 0;
          DD[cD] |= aD <<= 7 & ED, DD[cD + 1] |= aD >>> 8, DD[cD + 2] |= aD >>> 16
        },
        av = function(DD, ED) {
          for (var aD = [], cD = 0; DD.length > cD; ++cD) DD[cD] && aD.push({
            s: cD,
            f: DD[cD]
          });
          var mD = aD.length,
            kD = aD.slice();
          if (!mD) return [new qT(0), 0];
          if (1 == mD) {
            var TD = new qT(aD[0].s + 1);
            return TD[aD[0].s] = 1, [TD, 1]
          }
          aD.sort((function(DD, ED) {
            return DD.f - ED.f
          })), aD.push({
            s: -1,
            f: 25001
          });
          var vD = aD[0],
            nD = aD[1],
            sD = 0,
            ID = 1,
            uD = 2;
          for (aD[0] = {
              s: -1,
              f: vD.f + nD.f,
              l: vD,
              r: nD
            }; ID != mD - 1;) vD = aD[aD[uD].f > aD[sD].f ? sD++ : uD++], nD = aD[sD != ID && aD[uD].f > aD[sD].f ? sD++ : uD++], aD[ID++] = {
            s: -1,
            f: vD.f + nD.f,
            l: vD,
            r: nD
          };
          var yD = kD[0].s;
          for (cD = 1; mD > cD; ++cD) kD[cD].s > yD && (yD = kD[cD].s);
          var SD = new BT(yD + 1),
            CD = cv(aD[ID - 1], SD, 0);
          if (CD > ED) {
            cD = 0;
            var FD = 0,
              jD = CD - ED,
              VD = 1 << jD;
            for (kD.sort((function(DD, ED) {
                return SD[ED.s] - SD[DD.s] || DD.f - ED.f
              })); mD > cD; ++cD) {
              var eD = kD[cD].s;
              if (ED >= SD[eD]) break;
              FD += VD - (1 << CD - SD[eD]), SD[eD] = ED
            }
            for (FD >>>= jD; FD > 0;) {
              var bD = kD[cD].s;
              ED > SD[bD] ? FD -= 1 << ED - SD[bD]++ - 1 : ++cD
            }
            for (; cD >= 0 && FD; --cD) {
              var WD = kD[cD].s;
              SD[WD] == ED && (--SD[WD], ++FD)
            }
            CD = ED
          }
          return [new qT(SD), CD]
        },
        cv = function(DD, ED, aD) {
          return -1 == DD.s ? Math.max(cv(DD.l, ED, aD + 1), cv(DD.r, ED, aD + 1)) : ED[DD.s] = aD
        },
        mv = function(DD) {
          for (var ED = DD.length; ED && !DD[--ED];);
          for (var aD = new BT(++ED), cD = 0, mD = DD[0], kD = 1, TD = function(DD) {
              aD[cD++] = DD
            }, vD = 1; ED >= vD; ++vD)
            if (DD[vD] == mD && vD != ED) ++kD;
            else {
              if (!mD && kD > 2) {
                for (; kD > 138; kD -= 138) TD(32754);
                kD > 2 && (TD(kD > 10 ? kD - 11 << 5 | 28690 : kD - 3 << 5 | 12305), kD = 0)
              } else if (kD > 3) {
                for (TD(mD), --kD; kD > 6; kD -= 6) TD(8304);
                kD > 2 && (TD(kD - 3 << 5 | 8208), kD = 0)
              }
              for (; kD--;) TD(mD);
              kD = 1, mD = DD[vD]
            } return [aD.subarray(0, cD), ED]
        },
        kv = function(DD, ED) {
          for (var aD = 0, cD = 0; ED.length > cD; ++cD) aD += DD[cD] * ED[cD];
          return aD
        },
        Tv = function(DD, ED, aD) {
          var cD = aD.length,
            mD = OT(ED + 2);
          DD[mD] = 255 & cD, DD[mD + 1] = cD >>> 8, DD[mD + 2] = 255 ^ DD[mD], DD[mD + 3] = 255 ^ DD[mD + 1];
          for (var kD = 0; cD > kD; ++kD) DD[mD + kD + 4] = aD[kD];
          return 8 * (mD + 4 + cD)
        },
        vv = function(DD, ED, aD, cD, mD, kD, TD, vD, nD, sD, ID) {
          Dv(ED, ID++, aD), ++mD[256];
          for (var uD = av(mD, 15), yD = uD[0], SD = uD[1], CD = av(kD, 15), FD = CD[0], jD = CD[1], VD = mv(yD), eD = VD[0], bD = VD[1], WD = mv(FD), wD = WD[0], MD = WD[1], AD = new BT(19), PD = 0; eD.length > PD; ++PD) AD[31 & eD[PD]]++;
          for (PD = 0; wD.length > PD; ++PD) AD[31 & wD[PD]]++;
          for (var ND = av(AD, 7), GD = ND[0], tD = ND[1], KD = 19; KD > 4 && !GD[oT[KD - 1]]; --KD);
          var HD, QD, rD, qD, BD = sD + 5 << 3,
            JD = kv(mD, UT) + kv(kD, pT) + TD,
            RD = kv(mD, yD) + kv(kD, FD) + TD + 14 + 3 * KD + kv(AD, GD) + (2 * AD[16] + 3 * AD[17] + 7 * AD[18]);
          if (JD >= BD && RD >= BD) return Tv(ED, ID, DD.subarray(nD, nD + sD));
          if (Dv(ED, ID, 1 + (JD > RD)), ID += 2, JD > RD) {
            HD = YT(yD, SD, 0), QD = yD, rD = YT(FD, jD, 0), qD = FD;
            var XD = YT(GD, tD, 0);
            for (Dv(ED, ID, bD - 257), Dv(ED, ID + 5, MD - 1), Dv(ED, ID + 10, KD - 4), ID += 14, PD = 0; KD > PD; ++PD) Dv(ED, ID + 3 * PD, GD[oT[PD]]);
            ID += 3 * KD;
            for (var oD = [eD, wD], LD = 0; 2 > LD; ++LD) {
              var xD = oD[LD];
              for (PD = 0; xD.length > PD; ++PD) Dv(ED, ID, XD[iD = 31 & xD[PD]]), ID += GD[iD], iD > 15 && (Dv(ED, ID, xD[PD] >>> 5 & 127), ID += xD[PD] >>> 12)
            }
          } else HD = gT, QD = UT, rD = ZT, qD = pT;
          for (PD = 0; vD > PD; ++PD)
            if (cD[PD] > 255) {
              var iD;
              Ev(ED, ID, HD[257 + (iD = cD[PD] >>> 18 & 31)]), ID += QD[iD + 257], iD > 7 && (Dv(ED, ID, cD[PD] >>> 23 & 31), ID += RT[iD]);
              var zD = 31 & cD[PD];
              Ev(ED, ID, rD[zD]), ID += qD[zD], zD > 3 && (Ev(ED, ID, cD[PD] >>> 5 & 8191), ID += XT[zD])
            } else Ev(ED, ID, HD[cD[PD]]), ID += QD[cD[PD]];
          return Ev(ED, ID, HD[256]), ID + QD[256]
        },
        nv = new JT([65540, 131080, 131088, 131104, 262176, 1048704, 1048832, 2114560, 2117632]),
        sv = (new qT(0), function() {
          for (var DD = new JT(256), ED = 0; 256 > ED; ++ED) {
            for (var aD = ED, cD = 9; --cD;) aD = (1 & aD && 3988292384) ^ aD >>> 1;
            DD[ED] = aD
          }
          return DD
        }()),
        Iv = function(DD, ED, aD) {
          for (; aD; ++ED) DD[ED] = aD, aD >>>= 8
        };

      function uv(DD, ED) {
        var aD = "";
        if (!ED && "undefined" != typeof TextDecoder) return (new TextDecoder).decode(DD);
        for (var cD = 0; DD.length > cD;) {
          var mD = DD[cD++];
          128 > mD || ED ? aD += String.fromCharCode(mD) : 224 > mD ? aD += String.fromCharCode((31 & mD) << 6 | 63 & DD[cD++]) : 240 > mD ? aD += String.fromCharCode((15 & mD) << 12 | (63 & DD[cD++]) << 6 | 63 & DD[cD++]) : (mD = ((15 & mD) << 18 | (63 & DD[cD++]) << 12 | (63 & DD[cD++]) << 6 | 63 & DD[cD++]) - 65536, aD += String.fromCharCode(55296 | mD >> 10, 56320 | 1023 & mD))
        }
        return aD
      }
      var yv = class {
        constructor(DD) {
          let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          var aD, cD, mD, kD;
          this._rrweb = DD, this.it = ED, this.rt = {}, this.ot = Date.now(), this.st = -1 / 0, this.ut = () => {
            const DD = Date.now(),
              ED = DD - this.ot;
            ED > 0 ? (this.ct = Math.min(this.dt, this.ct + ED / 1e3 * this.ht), this.ot = DD) : this.ot = DD
          }, this.ft = DD => {
            if (!this.rt[DD]) {
              var ED, aD;
              this.rt[DD] = !0;
              const cD = this.vt(DD);
              null === (ED = (aD = this.it).onBlockedNode) || void 0 === ED || ED.call(aD, DD, cD)
            }
          }, this.yt = DD => {
            const ED = this.vt(DD);
            if ("svg" !== (null == ED ? void 0 : ED.nodeName) && ED instanceof Element) {
              const DD = ED.closest("svg");
              if (DD) return [this._rrweb.mirror.getId(DD), DD]
            }
            return [DD, ED]
          }, this.vt = DD => this._rrweb.mirror.getNode(DD), this.bt = DD => {
            var ED, aD, cD, mD, kD, TD, vD, nD;
            return (null !== (ED = null === (aD = DD.removes) || void 0 === aD ? void 0 : aD.length) && void 0 !== ED ? ED : 0) + (null !== (cD = null === (mD = DD.attributes) || void 0 === mD ? void 0 : mD.length) && void 0 !== cD ? cD : 0) + (null !== (kD = null === (TD = DD.texts) || void 0 === TD ? void 0 : TD.length) && void 0 !== kD ? kD : 0) + (null !== (vD = null === (nD = DD.adds) || void 0 === nD ? void 0 : nD.length) && void 0 !== vD ? vD : 0)
          }, this.throttleMutations = DD => {
            if (3 !== DD.type || 0 !== DD.data.source) return DD;
            const ED = DD.data,
              aD = this.bt(ED);
            if (ED.attributes) {
              const DD = ED.attributes.length;
              ED.attributes = ED.attributes.filter((DD => {
                const [ED] = this.yt(DD.id);
                return !this.wt.consumeRateLimit(ED) && DD
              }));
              const aD = DD - ED.attributes.length;
              var cD, mD;
              aD > 0 && (null === (cD = (mD = this.it).onDroppedAttributeMutations) || void 0 === cD || cD.call(mD, aD))
            }
            const kD = this.bt(ED);
            if (0 === kD && aD !== kD) return;
            if (this.kt) return DD;
            this.ut();
            const TD = QT(DD);
            var vD, nD;
            return TD > this.ct ? (null === (vD = (nD = this.it).onDroppedOversizedMutation) || void 0 === vD || vD.call(nD, TD), void this._t()) : (this.ct -= TD, DD)
          }, this._t = () => {
            if (this.St) return;
            const DD = Math.max(0, this.xt - (Date.now() - this.st));
            this.St = setTimeout((() => {
              var DD, ED;
              this.St = void 0, this.st = Date.now(), null === (DD = (ED = this.it).requestFullSnapshot) || void 0 === DD || DD.call(ED)
            }), DD)
          }, this.wt = new Wm({
            bucketSize: null !== (aD = this.it.bucketSize) && void 0 !== aD ? aD : 100,
            refillRate: null !== (cD = this.it.refillRate) && void 0 !== cD ? cD : 10,
            refillInterval: 1e3,
            I: this.ft,
            A: rm
          }), this.dt = null !== (mD = this.it.bytesBucketSize) && void 0 !== mD ? mD : 0, this.ht = null !== (kD = this.it.bytesRefillRate) && void 0 !== kD ? kD : 25600, this.kt = !Number.isFinite(this.dt) || 0 >= this.dt, this.ct = this.dt;
          const TD = this.it.resyncIntervalMs;
          this.xt = jm(TD) && Number.isFinite(TD) && TD > 0 ? TD : 3e5
        }
        reset() {
          this.rt = {}, this.St && (clearTimeout(this.St), this.St = void 0), this.st = Date.now()
        }
        stop() {
          this.wt.stop(), this.reset(), this.ct = this.dt, this.ot = Date.now(), this.st = -1 / 0
        }
      };
      Math.trunc || (Math.trunc = function(DD) {
        return 0 > DD ? Math.ceil(DD) : Math.floor(DD)
      }), Number.isInteger || (Number.isInteger = function(DD) {
        return jm(DD) && isFinite(DD) && Math.floor(DD) === DD
      }), dc && !ym(dc.crypto) && crypto;
      let Sv = null;
      const Cv = {
        At() {
          if (!Cm(Sv)) return Sv;
          if (Sv = !0, ym(dc)) Sv = !1;
          else try {
            const DD = "__support__";
            Cv.$t(DD, "xyz"), '"xyz"' !== Cv.Ot(DD) && (Sv = !1), Cv.Pt(DD)
          } catch (DD) {
            Sv = !1
          }
          return Sv
        },
        Lt(DD) {
          rm.error("sessionStorage error: ", DD)
        },
        Ot(DD) {
          try {
            return null == dc ? void 0 : dc.sessionStorage.getItem(DD)
          } catch (DD) {
            Cv.Lt(DD)
          }
          return null
        },
        Dt(DD) {
          try {
            return JSON.parse(Cv.Ot(DD)) || null
          } catch (DD) {}
          return null
        },
        $t(DD, ED) {
          try {
            return null == dc || dc.sessionStorage.setItem(DD, JSON.stringify(ED)), !0
          } catch (DD) {
            Cv.Lt(DD)
          }
          return !1
        },
        Pt(DD) {
          try {
            null == dc || dc.sessionStorage.removeItem(DD)
          } catch (DD) {
            Cv.Lt(DD)
          }
        }
      };
      Hm.DEBUG = !1, Hm.LIB_VERSION = "1.438.7", Hm.LIB_NAME = "web";
      var Fv = Hm,
        jv = class {
          constructor(DD) {
            if (!DD.persistence) throw new Error("it is not valid to not have persistence and be this far into setting up the application");
            this.Ft = DD.get_property.bind(DD), this.Nt = DD.persistence.set_property.bind(DD.persistence)
          }
          trackSize(DD, ED) {
            this.Nt(Uk, {
              sessionId: DD,
              size: this.currentTrackedSize(DD) + ED
            })
          }
          currentTrackedSize(DD) {
            const ED = this.Ft(Uk);
            return um(aD = ED) && Sm(aD.sessionId) && jm(aD.size) && ED.sessionId === DD ? ED.size : 0;
            var aD
          }
        };

      function Vv(DD, ED) {
        return function(DD) {
          let ED = 0;
          for (let aD = 0; DD.length > aD; aD++) ED = (ED << 5) - ED + DD.charCodeAt(aD), ED |= 0;
          return Math.abs(ED)
        }(DD) % 100 < bm(100 * ED, 0, 100, rm)
      }
      const ev = (DD, ED) => {
          if (!(DD => {
              try {
                new RegExp(DD)
              } catch (DD) {
                return !1
              }
              return !0
            })(ED)) return !1;
          try {
            return new RegExp(ED).test(DD)
          } catch (DD) {
            return !1
          }
        },
        bv = DD => DD.toLowerCase(),
        Wv = {
          exact: (DD, ED) => ED.some((ED => DD.some((DD => ED === DD)))),
          is_not: (DD, ED) => ED.every((ED => DD.every((DD => ED !== DD)))),
          regex: (DD, ED) => ED.some((ED => DD.some((DD => ev(ED, DD))))),
          not_regex: (DD, ED) => ED.every((ED => DD.every((DD => !ev(ED, DD))))),
          icontains: (DD, ED) => ED.map(bv).some((ED => DD.map(bv).some((DD => ED.includes(DD))))),
          not_icontains: (DD, ED) => ED.map(bv).every((ED => DD.map(bv).every((DD => !ED.includes(DD))))),
          gt: (DD, ED) => ED.some((ED => {
            const aD = parseFloat(ED);
            return !isNaN(aD) && DD.some((DD => aD > parseFloat(DD)))
          })),
          lt: (DD, ED) => ED.some((ED => {
            const aD = parseFloat(ED);
            return !isNaN(aD) && DD.some((DD => aD < parseFloat(DD)))
          }))
        },
        wv = new Set(["is_not", "not_icontains", "not_regex"]);

      function Mv(DD, ED, aD) {
        return !DD || 0 === DD.length || DD.every((DD => {
          const cD = "person" === DD.type ? aD : ED,
            mD = null == cD ? void 0 : cD[DD.key],
            kD = DD.operator || "exact";
          if (ym(mD) || Cm(mD)) return wv.has(kD);
          const TD = Wv[kD];
          return !!TD && !ym(DD.value) && !Cm(DD.value) && TD(sm(DD.value) ? DD.value.map(String) : [String(DD.value)], sm(mD) ? mD.map(String) : [String(mD)])
        }))
      }
      const Av = qm("[SessionRecording]");

      function Pv(DD, ED) {
        return ED ? DD : "!" + DD
      }

      function Nv(DD, ED) {
        return DD === ED || DD !== "!" + ED && null
      }
      var Gv = class {
          constructor(DD, ED, aD, cD, mD, kD, TD) {
            this._instance = DD, this.Y = ED, this.tt = aD, this.et = cD, this.qt = mD, this.jt = kD, this.Bt = TD, this.zt = null, this.Ht = tT
          }
          onRemoteConfig(DD) {
            this.zt = jm(DD.sampleRate) ? DD.sampleRate : null, "any" === DD.triggerMatchType ? (this.Ut = new eT([this.tt, this.Y]), this.Ht = GT) : (this.Ut = new bT([this.tt, this.Y]), this.Ht = tT), this._instance.register_for_session({
              [dk]: DD.triggerMatchType
            }), this.Y.onConfig(DD), this.tt.onConfig(DD), this.et.onConfig(DD, ((DD, ED) => {
              this.qt("linked_flag_matched", {
                flag: DD,
                variant: ED
              }), this.Bt()
            }))
          }
          getStatus(DD) {
            return this.Ht({
              receivedFlags: !0,
              isRecordingEnabled: !0,
              isSampled: DD.isSampled,
              rrwebError: DD.rrwebError,
              urlTriggerMatching: DD.urlTriggerMatching,
              eventTriggerMatching: DD.eventTriggerMatching,
              linkedFlagMatching: DD.linkedFlagMatching,
              sessionId: DD.sessionId
            })
          }
          getMinimumDuration(DD) {
            const ED = this._instance.get_property("$session_recording_remote_config"),
              aD = null == ED ? void 0 : ED.minimumDurationMilliseconds;
            return jm(aD) ? aD : null
          }
          checkUrlTriggers(DD, ED, aD, cD) {
            this.Y.checkUrlTriggerConditions(ED, aD, cD, DD)
          }
          setupEventTriggerListeners(DD, ED, aD) {
            if (0 !== this.tt.K.length && Fm(this.Wt)) return this.Wt = DD((DD => {
              try {
                this.tt.checkEventTriggerConditions(DD.event, aD, ED)
              } catch (DD) {
                Av.error("Could not activate event trigger", DD)
              }
            })), this.Wt
          }
          makeSamplingDecisions(DD) {
            var ED;
            const aD = this.zt;
            var cD, mD;
            if (!jm(aD)) return null === (cD = this._instance.persistence) || void 0 === cD || cD.unregister("$session_is_sampled"), void(null === (mD = this._instance.persistence) || void 0 === mD || mD.unregister("$replay_sample_rate"));
            const kD = this._instance.get_property(zk),
              TD = this._instance.get_property("$replay_sample_rate"),
              vD = Nv(kD, DD),
              nD = jm(TD) && TD !== aD,
              sD = ym(TD) && kD === DD,
              ID = nD || sD || !Vm(vD),
              uD = ID ? Vv(DD, aD) : vD;
            ID && (uD ? this.qt("sampled") : Av.warn(`Sample rate (${aD}) has determined that this sessionId (${DD}) will not be sent to the server.`)), null === (ED = this._instance.persistence) || void 0 === ED || ED.register({
              $session_is_sampled: Pv(DD, uD),
              $replay_sample_rate: Cm(TD) && kD === DD ? null : aD
            })
          }
          ensureSamplingDecision(DD) {
            if (!jm(this.zt)) return;
            const ED = this._instance.get_property(zk);
            Vm(Nv(ED, DD)) || this.makeSamplingDecisions(DD)
          }
          onFlushComplete() {}
          clearConditionalRecordingPersistence() {
            var DD, ED, aD, cD, mD;
            null === (DD = this._instance.persistence) || void 0 === DD || DD.unregister("$session_recording_event_trigger_activated_session"), null === (ED = this._instance.persistence) || void 0 === ED || ED.unregister("$session_recording_url_trigger_activated_session"), null === (aD = this._instance.persistence) || void 0 === aD || aD.unregister("$session_is_sampled"), null === (cD = this._instance.persistence) || void 0 === cD || cD.unregister("$replay_sample_rate"), null === (mD = this._instance.persistence) || void 0 === mD || mD.unregister("$session_past_minimum_duration")
          }
          updateActiveTriggers(DD) {}
          hasPendingTriggers(DD) {
            var ED;
            return (null === (ED = this.Ut) || void 0 === ED ? void 0 : ED.triggerStatus(DD)) === yT
          }
          getPendingTriggerConditions(DD) {
            return [{
              label: "URL condition not matched",
              status: this.Y.triggerStatusNoSideEffects(DD)
            }, {
              label: "event condition not matched",
              status: this.tt.triggerStatusNoSideEffects(DD)
            }, {
              label: "linked flag condition not matched",
              status: this.et.triggerStatusNoSideEffects()
            }].filter((DD => {
              let {
                status: ED
              } = DD;
              return ED === yT
            })).map((DD => {
              let {
                label: ED
              } = DD;
              return ED
            }))
          }
          stop() {
            var DD;
            null === (DD = this.Wt) || void 0 === DD || DD.call(this), this.Wt = void 0, this.tt.stop(), this.Y.stop(), this.et.stop()
          }
        },
        tv = class {
          constructor(DD, ED, aD, cD, mD) {
            this._instance = DD, this.Y = ED, this.qt = aD, this.Vt = cD, this.Bt = mD, this.Gt = [], this.Qt = new Map, this.Zt = !1
          }
          onRemoteConfig(DD) {
            DD.triggerGroups && 0 !== DD.triggerGroups.length ? (this.Jt(DD.triggerGroups), this._instance.register_for_session({
              [dk]: "v2_trigger_groups",
              [DT]: DD.triggerGroups.length
            }), this.Y.onConfig(DD)) : Av.warn("[V2Strategy] No trigger groups configured")
          }
          getStatus(DD) {
            return function(DD) {
              if (DD.rrwebError) return IT;
              if (!DD.receivedFlags) return nT;
              if (!DD.isRecordingEnabled) return kT;
              if (DD.urlTriggerMatching.urlBlocked) return sT;
              const ED = DD.triggerGroupMatchers,
                aD = DD.triggerGroupSamplingResults;
              if (0 === ED.length) return kT;
              let cD = !1,
                mD = !1;
              for (const kD of ED) {
                const ED = kD.triggerStatus(DD.sessionId);
                if ("trigger_activated" === ED) {
                  const DD = kD.group.id,
                    ED = aD.get(DD);
                  ym(ED) ? rm.warn("[V2 Triggers] Group activated but no sampling decision found", {
                    groupId: DD
                  }) : !0 === ED && (mD = !0)
                } else "trigger_pending" === ED && (cD = !0)
              }
              return mD ? TT : cD ? nT : kT
            }({
              receivedFlags: !0,
              isRecordingEnabled: !0,
              isSampled: DD.isSampled,
              rrwebError: DD.rrwebError,
              urlTriggerMatching: DD.urlTriggerMatching,
              eventTriggerMatching: DD.eventTriggerMatching,
              linkedFlagMatching: DD.linkedFlagMatching,
              sessionId: DD.sessionId,
              triggerGroupMatchers: this.Gt,
              triggerGroupSamplingResults: this.Qt,
              minimumDuration: this.getMinimumDuration(DD.sessionId)
            })
          }
          getMinimumDuration(DD) {
            let ED = null;
            for (const aD of this.Gt)
              if ("trigger_activated" === aD.triggerStatus(DD)) {
                const DD = aD.group.minDurationMs;
                jm(DD) && (Cm(ED) || ED > DD) && (ED = DD)
              } return ED
          }
          checkUrlTriggers(DD, ED, aD, cD) {
            this.Y.checkUrlBlocklist(ED, aD);
            for (const mD of this.Gt) mD.checkUrlTriggerConditions(ED, aD, (ED => {
              this.Kt(mD, void 0) && (mD.activateTrigger(ED, DD), this.updateActiveTriggers(DD), this.Bt(ED))
            }), DD)
          }
          setupEventTriggerListeners(DD, ED, aD) {
            return this.Wt = DD((DD => {
              var aD;
              if (this.Zt) return Av.info("[SessionRecorder] Stopping trigger checks - initial buffer flushed"), null === (aD = this.Wt) || void 0 === aD || aD.call(this), void(this.Wt = void 0);
              try {
                for (const aD of this.Gt) aD.checkEventTriggerConditions(DD.event, (cD => {
                  if (!this.Kt(aD, DD.properties)) return;
                  const mD = (aD.group.conditions.events || []).filter((ED => ED.name === DD.event)),
                    kD = this._instance.get_property(fm);
                  mD.some((ED => !ED.properties || 0 === ED.properties.length || Mv(ED.properties, DD.properties, kD))) && (aD.activateTrigger(cD, ED), this.updateActiveTriggers(ED), this.Bt(cD))
                }), ED)
              } catch (DD) {
                Av.error("Could not activate event trigger for trigger groups", DD)
              }
            })), this.Wt
          }
          makeSamplingDecisions(DD) {
            for (const aD of this.Gt) {
              var ED;
              const cD = aD.group,
                mD = cD.id,
                kD = cD.sampleRate,
                TD = "$posthog_sr_group_sampling_" + mD,
                vD = this._instance.get_property(TD);
              let nD = null,
                sD = !1,
                ID = !1,
                uD = !1;
              if (um(vD)) {
                const ED = vD.sessionId,
                  aD = vD.sampleRate,
                  cD = vD.sampled;
                sD = "string" == typeof ED && ED !== DD, ID = jm(aD) && aD !== kD, nD = ED === DD && jm(aD) && aD === kD && Vm(cD) ? cD : null
              } else nD = vD === DD || null, sD = "string" == typeof vD && vD !== DD, uD = vD === DD;
              const yD = sD || ID || uD || !Vm(nD),
                SD = yD ? Vv(DD + mD, kD) : nD;
              yD && this.Vt("triggerGroupSamplingDecisionMade", {
                group_id: mD,
                group_name: cD.name,
                sampleRate: kD,
                isSampled: SD
              }), this.Qt.set(mD, SD), null === (ED = this._instance.persistence) || void 0 === ED || ED.register({
                [TD]: {
                  sessionId: DD,
                  sampleRate: kD,
                  sampled: SD
                }
              })
            }
            this.updateActiveTriggers(DD)
          }
          ensureSamplingDecision(DD) {}
          onFlushComplete() {
            this.Zt = !0
          }
          clearConditionalRecordingPersistence() {
            var DD, ED, aD;
            null === (DD = this._instance.persistence) || void 0 === DD || DD.unregister("$session_is_sampled"), null === (ED = this._instance.persistence) || void 0 === ED || ED.unregister("$replay_sample_rate"), null === (aD = this._instance.persistence) || void 0 === aD || aD.unregister("$session_past_minimum_duration");
            for (const TD of this.Gt) {
              var cD, mD, kD;
              const DD = TD.group.id;
              null === (cD = this._instance.persistence) || void 0 === cD || cD.unregister("$posthog_sr_group_event_trigger_" + DD), null === (mD = this._instance.persistence) || void 0 === mD || mD.unregister("$posthog_sr_group_url_trigger_" + DD), null === (kD = this._instance.persistence) || void 0 === kD || kD.unregister("$posthog_sr_group_sampling_" + DD)
            }
          }
          updateActiveTriggers(DD) {
            const ED = [];
            for (const aD of this.Gt) {
              const cD = aD.group,
                mD = cD.id,
                kD = "trigger_activated" === aD.triggerStatus(DD),
                TD = !0 === this.Qt.get(mD);
              kD && ED.push({
                id: mD,
                name: cD.name,
                matched: !0,
                sampled: TD
              })
            }
            this._instance.register_for_session({
              [Zk]: ED
            })
          }
          hasPendingTriggers(DD) {
            for (const ED of this.Gt)
              if ("trigger_pending" === ED.triggerStatus(DD)) return !0;
            return !1
          }
          getPendingTriggerConditions(DD) {
            return this.Gt.flatMap((ED => "trigger_pending" !== ED.triggerStatusNoSideEffects(DD) ? [] : ED.getPendingTriggerConditions(DD).map((DD => `trigger group "${ED.group.name}": ${DD}`))))
          }
          stop() {
            var DD;
            null === (DD = this.Wt) || void 0 === DD || DD.call(this), this.Wt = void 0, this.Gt.forEach((DD => DD.stop())), this.Gt = [], this.Qt.clear(), this.Y.stop()
          }
          Kt(DD, ED) {
            const aD = DD.group.conditions.properties;
            return !aD || 0 === aD.length || Mv(aD, ED, this._instance.get_property(fm))
          }
          Jt(DD) {
            this.Gt.forEach((DD => DD.stop())), this.Gt = [], this.Qt.clear();
            for (const ED of DD) {
              const DD = new NT(this._instance, ED, ((DD, aD) => {
                this.qt("linked_flag_matched", {
                  flag: DD,
                  variant: aD,
                  group_id: ED.id,
                  group_name: ED.name
                }), this.Bt()
              }));
              this.Gt.push(DD)
            }
          }
        };
      const Kv = ["gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "irclid", "_kx"],
        Hv = 1e5,
        Qv = /^[A-Za-z0-9]*[A-Za-z][A-Za-z0-9]*$/,
        rv = [],
        qv = () => !1,
        Bv = "@type @id actionStatus availability bestRating contentRating encodingFormat eventAttendanceMode eventStatus highPrice inLanguage isAccessibleForFree isFamilyFriendly itemCondition itemListOrder lowPrice maximumAttendeeCapacity nonprofitStatus numberOfItems offerCount position price priceCurrency priceValidUntil publicAccess ratingCount ratingValue reviewCount smokingAllowed worstRating".split(" "),
        Jv = "Action BorrowAction ReadAction SearchAction SeekToAction SolveMathAction WatchAction".split(" "),
        Rv = "AutoDealer Bakery BarOrPub CafeOrCoffeeShop CollegeOrUniversity Corporation DaySpa Dentist EducationalOrganization Electrician FoodEstablishment GovernmentOrganization HealthClub Hotel LegalService Library LibrarySystem LocalBusiness Locksmith LodgingBusiness MedicalBusiness NGO OnlineStore Organization PerformingGroup Pharmacy Physician Plumber RealEstateAgent Restaurant School SportsOrganization Store".split(" "),
        Xv = "Accommodation AdministrativeArea Country Place State".split(" "),
        ov = {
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
            potentialAction: Jv,
            publisher: Rv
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
            item: rv
          },
          Offer: {
            seller: Rv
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
            manufacturer: Rv,
            offers: ["Offer", "AggregateOffer"],
            aggregateRating: ["AggregateRating"]
          },
          Service: {
            name: !0,
            serviceType: !0,
            category: !0,
            provider: Rv,
            areaServed: Xv,
            offers: ["AggregateOffer", "Offer"],
            aggregateRating: ["AggregateRating"]
          },
          OfferCatalog: {
            name: !0,
            itemListElement: rv
          }
        },
        Lv = [
          ["3DModel AboutPage Answer Article AudioObject Blog BlogPosting Book Clip CollectionPage Comment ContactPage Course CreativeWorkSeason CreativeWorkSeries DataCatalog DataDownload DataFeed Dataset DiscussionForumPosting Episode FAQPage Game HowTo HowToDirection HowToSection HowToStep HowToTip ImageObject LearningResource MediaObject Message MobileApplication Movie MusicPlaylist MusicRecording NewsArticle Photograph PodcastEpisode PodcastSeries ProfilePage QAPage Question Quiz Recipe Review ScholarlyArticle SearchResultsPage SiteNavigationElement SocialMediaPosting SoftwareApplication TVEpisode TVSeries TechArticle VacationRental VideoGame VideoObject WebApplication WebPage WebPageElement WebSite".split(" "), ov.CreativeWork],
          ["BroadcastEvent BusinessEvent EducationEvent Festival MusicEvent SportsEvent TheaterEvent".split(" "), ov.Event],
          [Rv, ov.Organization],
          [Xv, ov.Place],
          ["Car IndividualProduct ProductGroup ProductModel".split(" "), ov.Product]
        ];

      function xv(DD, ED) {
        return Tm.call(DD, ED) ? DD[ED] : void 0
      }

      function iv(DD) {
        const ED = typeof DD;
        return Cm(DD) || "string" === ED || "number" === ED || "boolean" === ED
      }

      function zv(DD, ED) {
        return ED && function(DD) {
          return Sm(DD) && /^(https?:\/\/|\/|\.\.?\/)/i.test(DD.trim())
        }(DD) ? ED(DD.trim()) || void 0 : DD
      }

      function fv(DD, ED) {
        return sm(DD) && DD.every(iv) ? DD.map((DD => zv(DD, ED))).filter((DD => !ym(DD))) : iv(DD) ? zv(DD, ED) : void 0
      }

      function lv(DD, ED) {
        if ("string" != typeof DD) return;
        const aD = DD.trim(),
          cD = aD.indexOf("#"),
          mD = 0 > cD ? aD : aD.slice(cD + 1);
        if (mD && !(0 > cD && (/^[a-z][a-z\d+.-]*:/i.test(aD) || aD.includes("/") || aD.includes("?")))) try {
          return ED(mD) ? mD : void 0
        } catch (DD) {
          return
        }
      }

      function hv(DD) {
        if (Tm.call(ov, DD)) return ov[DD];
        for (const [ED, aD] of Lv)
          if (ED.includes(DD)) return aD
      }

      function Yv(DD, ED, aD) {
        Object.defineProperty(DD, ED, {
          configurable: !0,
          enumerable: !0,
          value: aD,
          writable: !0
        })
      }

      function Uv(DD, ED, aD, cD) {
        if (sm(DD)) {
          const mD = DD.map((DD => Uv(DD, ED, aD, cD))).filter((DD => !ym(DD)));
          return mD.length ? mD : void 0
        }
        return pv(DD, ED, aD, cD) || void 0
      }

      function pv(DD, ED, aD, cD) {
        if (!um(DD) || ! function(DD) {
            return DD.remainingNodes ? (DD.remainingNodes--, !0) : (DD.exceeded = !0, !1)
          }(aD)) return null;
        const mD = xv(DD, "@type"),
          kD = function(DD) {
            const ED = new Set,
              aD = "string" == typeof DD ? [DD] : sm(DD) ? DD : [],
              cD = [];
            for (const mD of aD) {
              if ("string" != typeof mD) continue;
              const DD = mD.replace(/^https?:\/\/schema\.org\//, "");
              if (100 >= DD.length && Qv.test(DD) && !ED.has(DD) && (ED.add(DD), cD.push(DD), 20 === cD.length)) break
            }
            return cD
          }(mD),
          TD = kD.filter((DD => !!hv(DD) && (!cD || !cD.length || cD.includes(DD)))),
          vD = {};
        for (const sD of Bv) {
          const cD = "@type" === sD ? kD.length ? "string" == typeof mD ? kD[0] : kD : void 0 : "@id" === sD ? lv(xv(DD, sD), ED) : fv(xv(DD, sD), aD.maskUrl);
          ym(cD) || Yv(vD, sD, cD)
        }
        for (const sD of TD) {
          const cD = hv(sD);
          for (const mD of Object.keys(cD)) {
            const kD = xv(DD, mD),
              TD = cD[mD];
            if (!0 === TD) {
              const DD = fv(kD, aD.maskUrl);
              ym(DD) || Yv(vD, mD, DD)
            } else {
              const DD = Uv(kD, ED, aD, TD);
              ym(DD) || Yv(vD, mD, DD)
            }
          }
        }
        const nD = Uv(xv(DD, "@graph"), ED, aD);
        return ym(nD) || Yv(vD, "@graph", nD), Object.keys(vD).length ? vD : null
      }

      function gv(DD, ED, aD) {
        if (!um(DD)) return null;
        const mD = xv(DD, "@context");
        if ("string" != typeof mD || !/^https?:\/\/schema\.org\/?$/.test(mD)) return null;
        const kD = pv(DD, ED, aD);
        return kD ? cD({
          "@context": "https://schema.org"
        }, kD) : null
      }

      function Zv(DD) {
        var ED;
        return "SCRIPT" === DD.nodeName && "application/ld+json" === (null === (ED = DD.getAttribute("type")) || void 0 === ED ? void 0 : ED.trim().toLowerCase())
      }

      function Ov(DD, ED, aD) {
        if ("string" == typeof ED ? DD.classList.contains(ED) : ED && Array.from(DD.classList).some((DD => (ED.lastIndex = 0, ED.test(DD))))) return !0;
        try {
          return !!aD && DD.matches(aD)
        } catch (DD) {
          return !1
        }
      }

      function dv(DD, ED, aD) {
        for (let cD = DD; cD;) {
          if (Ov(cD, ED, aD)) return !0;
          const DD = cD.parentNode;
          cD = cD.parentElement || (DD && DD.nodeType === DD.DOCUMENT_FRAGMENT_NODE ? DD.host : null)
        }
        return !1
      }

      function Dn(DD) {
        return Zv(DD) ? [DD] : DD.nodeType !== DD.ELEMENT_NODE ? [] : Array.from(DD.querySelectorAll("script")).filter(Zv)
      }

      function En(DD) {
        return um(DD) ? DD.network_timing : DD
      }
      const an = qm("[SessionRecording]"),
        cn = [1, 2, 3, 4, 5, 6, 7, 12],
        mn = DD => ({
          rrwebMethod: DD,
          enqueuedAt: Date.now(),
          attempt: 1
        });

      function kn() {
        var DD;
        return null == mm || null === (DD = mm.__PosthogExtensions__) || void 0 === DD ? void 0 : DD.rrweb
      }

      function Tn() {
        var DD;
        return null === (DD = kn()) || void 0 === DD ? void 0 : DD.record
      }

      function vn(DD) {
        try {
          return JSON.stringify(DD)
        } catch (ED) {
          if (ED instanceof RangeError) throw ED;
          return JSON.stringify(DD, KT())
        }
      }

      function nn(DD) {
        return uv(function(DD, ED) {
          void 0 === ED && (ED = {});
          var aD = function() {
              var DD = 4294967295;
              return {
                p(ED) {
                  for (var aD = DD, cD = 0; ED.length > cD; ++cD) aD = sv[255 & aD ^ ED[cD]] ^ aD >>> 8;
                  DD = aD
                },
                d: () => 4294967295 ^ DD
              }
            }(),
            cD = DD.length;
          aD.p(DD);
          var mD, kD, TD, vD, nD = (vD = 10 + ((mD = ED).filename && mD.filename.length + 1 || 0), function(DD, ED, aD, cD, mD, kD) {
              var TD = DD.length,
                vD = new qT(cD + TD + 5 * (1 + Math.floor(TD / 7e3)) + 8),
                nD = vD.subarray(cD, vD.length - 8),
                sD = 0;
              if (!ED || 8 > TD)
                for (var ID = 0; TD >= ID; ID += 65535) {
                  var uD = ID + 65535;
                  TD > uD ? sD = Tv(nD, sD, DD.subarray(ID, uD)) : (nD[ID] = kD, sD = Tv(nD, sD, DD.subarray(ID, TD)))
                } else {
                  for (var yD = nv[ED - 1], SD = yD >>> 13, CD = 8191 & yD, FD = (1 << aD) - 1, jD = new BT(32768), VD = new BT(FD + 1), eD = Math.ceil(aD / 3), bD = 2 * eD, WD = function(ED) {
                      return (DD[ED] ^ DD[ED + 1] << eD ^ DD[ED + 2] << bD) & FD
                    }, wD = new JT(25e3), MD = new BT(288), AD = new BT(32), PD = 0, ND = 0, GD = (ID = 0, 0), tD = 0, KD = 0; TD > ID; ++ID) {
                    var HD = WD(ID),
                      QD = 32767 & ID,
                      rD = VD[HD];
                    if (jD[QD] = rD, VD[HD] = QD, ID >= tD) {
                      var qD = TD - ID;
                      if ((PD > 7e3 || GD > 24576) && qD > 423) {
                        sD = vv(DD, nD, 0, wD, MD, AD, ND, GD, KD, ID - KD, sD), GD = PD = ND = 0, KD = ID;
                        for (var BD = 0; 286 > BD; ++BD) MD[BD] = 0;
                        for (BD = 0; 30 > BD; ++BD) AD[BD] = 0
                      }
                      var JD = 2,
                        RD = 0,
                        XD = CD,
                        oD = QD - rD & 32767;
                      if (qD > 2 && HD == WD(ID - oD))
                        for (var LD = Math.min(SD, qD) - 1, xD = Math.min(32767, ID), iD = Math.min(258, qD); xD >= oD && --XD && QD != rD;) {
                          if (DD[ID + JD] == DD[ID + JD - oD]) {
                            for (var zD = 0; iD > zD && DD[ID + zD] == DD[ID + zD - oD]; ++zD);
                            if (zD > JD) {
                              if (JD = zD, RD = oD, zD > LD) break;
                              var fD = Math.min(oD, zD - 2),
                                lD = 0;
                              for (BD = 0; fD > BD; ++BD) {
                                var hD = ID - oD + BD + 32768 & 32767,
                                  YD = hD - jD[hD] + 32768 & 32767;
                                YD > lD && (lD = YD, rD = hD)
                              }
                            }
                          }
                          oD += (QD = rD) - (rD = jD[QD]) + 32768 & 32767
                        }
                      if (RD) {
                        wD[GD++] = 268435456 | iT[JD] << 18 | zT[RD];
                        var UD = 31 & iT[JD],
                          pD = 31 & zT[RD];
                        ND += RT[UD] + XT[pD], ++MD[257 + UD], ++AD[pD], tD = ID + JD, ++PD
                      } else wD[GD++] = DD[ID], ++MD[DD[ID]]
                    }
                  }
                  sD = vv(DD, nD, kD, wD, MD, AD, ND, GD, KD, ID - KD, sD)
                }
              return dT(vD, 0, cD + OT(sD) + 8)
            }(kD = DD, null == (TD = ED).level ? 6 : TD.level, null == TD.mem ? Math.ceil(1.5 * Math.max(8, Math.min(13, Math.log(kD.length)))) : 12 + TD.mem, vD, 0, !0)),
            sD = nD.length;
          return function(DD, ED) {
            var aD = ED.filename;
            if (DD[0] = 31, DD[1] = 139, DD[2] = 8, DD[8] = 2 > ED.level ? 4 : 9 == ED.level ? 2 : 0, DD[9] = 3, 0 != ED.mtime && Iv(DD, 4, Math.floor(new Date(ED.mtime || Date.now()) / 1e3)), aD) {
              DD[3] = 8;
              for (var cD = 0; aD.length >= cD; ++cD) DD[cD + 10] = aD.charCodeAt(cD)
            }
          }(nD, ED), Iv(nD, sD - 8, aD.d()), Iv(nD, sD - 4, cD), nD
        }(function(DD) {
          var ED = DD.length;
          if ("undefined" != typeof TextEncoder) return (new TextEncoder).encode(DD);
          for (var aD = new qT(DD.length + (DD.length >>> 1)), cD = 0, mD = function(DD) {
              aD[cD++] = DD
            }, kD = 0; ED > kD; ++kD) {
            if (cD + 5 > aD.length) {
              var TD = new qT(cD + 8 + (ED - kD << 1));
              TD.set(aD), aD = TD
            }
            var vD = DD.charCodeAt(kD);
            128 > vD ? mD(vD) : 2048 > vD ? (mD(192 | vD >>> 6), mD(128 | 63 & vD)) : vD > 55295 && 57344 > vD ? (mD(240 | (vD = 65536 + (1047552 & vD) | 1023 & DD.charCodeAt(++kD)) >>> 18), mD(128 | vD >>> 12 & 63), mD(128 | vD >>> 6 & 63), mD(128 | 63 & vD)) : (mD(224 | vD >>> 12), mD(128 | vD >>> 6 & 63), mD(128 | 63 & vD))
          }
          return dT(aD, 0, cD)
        }(vn(DD))), !0)
      }

      function sn(DD) {
        return In.apply(this, arguments)
      }

      function In() {
        return In = kD((function*(DD) {
          const ED = yield function(DD) {
            return tm.apply(this, arguments)
          }(vn(DD), Fv.DEBUG, {
            rethrow: !0
          });
          return uv(new Uint8Array(yield ED.arrayBuffer()), !0)
        })), In.apply(this, arguments)
      }
      let un, yn;
      const Sn = "undefined" != typeof globalThis && "CompressionStream" in globalThis && "TextEncoder" in globalThis && "Response" in globalThis && "function" == typeof Response.prototype.blob;
      let Cn = !1;

      function Fn(DD) {
        var ED;
        return sm(DD) && 0 === DD.length ? (un = null !== (ED = un) && void 0 !== ED ? ED : nn([]), un) : nn(DD)
      }

      function jn(DD) {
        return Vn.apply(this, arguments)
      }

      function Vn() {
        return (Vn = kD((function*(DD) {
          var ED;
          return sm(DD) && 0 === DD.length ? un || (yn = null !== (ED = yn) && void 0 !== ED ? ED : sn([]).then((DD => (un = DD, DD))).catch((DD => {
            throw un = void 0, yn = void 0, DD
          })), yn) : sn(DD)
        }))).apply(this, arguments)
      }

      function en(DD) {
        return Sn && !Cn && function(DD) {
          return 2 === DD.type || 3 === DD.type && (0 === DD.data.source || 8 === DD.data.source)
        }(DD)
      }

      function bn(DD) {
        return {
          event: DD,
          size: QT(DD)
        }
      }

      function Wn(DD, ED) {
        return cD(cD({}, DD), {}, {
          data: ED,
          cv: "2024-10"
        })
      }

      function wn(DD, ED) {
        return cD(cD({}, DD), {}, {
          cv: "2024-10",
          data: cD(cD({}, DD.data), ED)
        })
      }

      function Mn(DD) {
        try {
          if (2 === DD.type) return bn(Wn(DD, nn(DD.data)));
          if (3 === DD.type && 0 === DD.data.source) return bn(wn(DD, {
            texts: Fn(DD.data.texts),
            attributes: Fn(DD.data.attributes),
            removes: Fn(DD.data.removes),
            adds: Fn(DD.data.adds)
          }));
          if (3 === DD.type && 8 === DD.data.source) return bn(wn(DD, {
            adds: DD.data.adds ? nn(DD.data.adds) : void 0,
            removes: DD.data.removes ? nn(DD.data.removes) : void 0
          }))
        } catch (DD) {
          an.warn("could not compress event - will use uncompressed event", DD)
        }
        return {
          event: DD,
          size: HT(DD)
        }
      }

      function An() {
        return (An = kD((function*(DD) {
          try {
            if (2 === DD.type) return bn(Wn(DD, yield sn(DD.data)));
            if (3 === DD.type && 0 === DD.data.source) {
              const [ED, aD, cD, mD] = yield Promise.all([jn(DD.data.texts), jn(DD.data.attributes), jn(DD.data.removes), jn(DD.data.adds)]);
              return bn(wn(DD, {
                texts: ED,
                attributes: aD,
                removes: cD,
                adds: mD
              }))
            }
            if (3 === DD.type && 8 === DD.data.source) {
              const [ED, aD] = yield Promise.all([DD.data.adds ? sn(DD.data.adds) : void 0, DD.data.removes ? sn(DD.data.removes) : void 0]);
              return bn(wn(DD, {
                adds: ED,
                removes: aD
              }))
            }
          } catch (ED) {
            return (DD => {
              if (!DD || "object" != typeof DD) return !1;
              const ED = "name" in DD ? String(DD.name) : "";
              return (DD => !(!DD || "object" != typeof DD) && "NotReadableError" === ("name" in DD ? String(DD.name) : ""))(DD) || ED === Mm
            })(ED) && (Cn = !0), an.warn("could not compress event asynchronously - trying synchronous compression", ED), Mn(DD)
          }
          return {
            event: DD,
            size: HT(DD)
          }
        }))).apply(this, arguments)
      }

      function Pn(DD, ED) {
        return 5 === DD.type && DD.data.tag === ED
      }

      function Nn(DD) {
        return Pn(DD, "sessionIdle")
      }

      function Gn(DD) {
        return Pn(DD, "$session_ending")
      }

      function tn(DD) {
        return Pn(DD, "$session_starting")
      }
      var Kn = class {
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
          return Nv(this._instance.get_property(zk), this.sessionId)
        }
        get zt() {
          var DD;
          const ED = null === (DD = this.ne) || void 0 === DD ? void 0 : DD.sampleRate;
          return jm(ED) ? ED : null
        }
        get ie() {
          var DD, ED;
          return null !== (DD = null === (ED = this.re) || void 0 === ED ? void 0 : ED.getMinimumDuration(this.sessionId)) && void 0 !== DD ? DD : null
        }
        constructor(DD, ED) {
          this._instance = DD, this.oe = "/s/", this._forceAllowLocalhostNetworkCapture = !1, this.se = void 0, this.ae = !1, this.le = Date.now(), this.ue = !1, this.ce = [], this.de = "unknown", this.he = 0, this.fe = 0, this.ve = 0, this.pe = 0, this.me = 0, this.ge = !1, this.ye = !1, this.be = !1, this.we = !1, this.ke = !1, this._e = !1, this.Se = !1, this.xe = !1, this.Ce = !1, this.Ie = !1, this.Me = !1, this.Te = void 0, this.Re = void 0, this.Ee = !1, this.Ae = [], this.$e = 0, this.Oe = 0, this.Pe = !1, this.Le = void 0, this.Wt = void 0, this.De = void 0, this.Fe = void 0, this.Ne = void 0, this.qe = (DD, ED, aD) => {
            var cD, mD, kD, TD;
            if (!aD) return;
            if (DD === this.Xt && ED === this.je) return;
            const vD = !aD.noSessionId && (aD.activityTimeout || aD.sessionPastMaximumLength),
              nD = this.Xt,
              sD = this.je;
            var ID;
            if (vD && this.Vt("$session_ending", {
                currentSessionId: nD,
                currentWindowId: sD,
                nextSessionId: DD,
                nextWindowId: ED,
                changeReason: aD,
                lastActivityTimestamp: this.le,
                flushed_size: null === (ID = this.Be) || void 0 === ID ? void 0 : ID.currentTrackedSize(nD)
              }), null === (cD = this._instance.persistence) || void 0 === cD || cD.unregister("$debug_first_full_snapshot_timestamp"), null === (mD = kn()) || void 0 === mD || null === (kD = mD.resetMaxDepthState) || void 0 === kD || kD.call(mD), this.Vt("$session_id_change", {
                sessionId: DD,
                windowId: ED,
                changeReason: aD
              }), this.ze(), !(!1 === this.de && this.isStarted || this.Xt === DD && this.je === ED)) {
              const ED = this.Xt !== DD && !1 !== this.de;
              this.de = "unknown", this.He(ED)
            }
            vD && this.Vt("$session_starting", {
              previousSessionId: nD,
              previousWindowId: sD,
              nextSessionId: DD,
              nextWindowId: ED,
              changeReason: aD,
              lastActivityTimestamp: this.le
            }), null === (TD = this.re) || void 0 === TD || TD.makeSamplingDecisions(DD)
          }, this.Ue = !1, this.We = () => {
            var DD;
            return (null === (DD = this._instance.persistence) || void 0 === DD ? void 0 : DD.props.$session_past_minimum_duration) === this.Xt
          }, this.Ve = () => {
            var DD, ED;
            if (0 === this.Rt.data.length) return null;
            const aD = null === (DD = this.Rt.data[0]) || void 0 === DD ? void 0 : DD.timestamp,
              cD = null === (ED = this.Rt.data[this.Rt.data.length - 1]) || void 0 === ED ? void 0 : ED.timestamp;
            return jm(aD) && jm(cD) ? cD - aD : null
          }, this.Ge = () => {
            var DD, ED;
            const aD = this.ie;
            if (!jm(aD)) return !1;
            if (null === (DD = null === (ED = this._instance.config.session_recording) || void 0 === ED ? void 0 : ED.strictMinimumDuration) || void 0 === DD || !DD) {
              const DD = this.Qe;
              return jm(DD) && DD >= 0 && aD > DD
            }
            if (this.We()) return !1;
            const cD = this.Ve();
            return !!Cm(cD) || aD > cD || (null === (mD = this._instance.persistence) || void 0 === mD || mD.register({
              $session_past_minimum_duration: this.Xt
            }), !1);
            var mD
          }, this.Ze = () => {
            "buffering" !== this.status ? (this.ge && this.ye && this.Je && (this.Ke(void 0), this.be && (this.be = !1, this.jt())), this.Xe(), this.Ye(!0)) : this.tn()
          }, this.en = () => {
            this.Ze()
          }, this.nn = () => {
            this.Vt("browser offline", {})
          }, this.rn = () => {
            this.Vt("browser online", {})
          }, this.sn = () => {
            (null == Em ? void 0 : Em.visibilityState) && ("visible" === Em.visibilityState && (this.Je = !0), this.Vt("window " + Em.visibilityState, {}))
          }, this.Je = null == ED || ED;
          const {
            sessionId: aD,
            windowId: cD,
            sessionStartTimestamp: mD
          } = this.Yt.checkAndGetSessionAndWindowId();
          this.Xt = aD, this.je = cD, this._sessionStartTimestamp = mD, this.et = new AT(this._instance), this.Y = new MT(this._instance), this.tt = new PT(this._instance), this.Rt = this.tn(), this.an = "ph_replay_pending_buffer_" + JSON.stringify([this._instance.config.persistence_name || this._instance.config.token, this._instance.config.token]), this.Yt.sessionTimeoutMs > this.te || an.warn(`session_idle_threshold_ms (${this.te}) is greater than the session timeout (${this.Yt.sessionTimeoutMs}). Session will never be detected as idle`), this.Be = new jv(this._instance)
        }
        setDocumentWasEverVisible(DD) {
          DD && (this.Je = !0)
        }
        get ln() {
          var DD, ED, aD, cD, mD, kD, TD, vD, nD;
          const sD = null === (DD = this.ne) || void 0 === DD ? void 0 : DD.masking,
            ID = {
              maskAllInputs: null === (ED = this._instance.config.session_recording) || void 0 === ED ? void 0 : ED.maskAllInputs,
              maskTextSelector: null === (aD = this._instance.config.session_recording) || void 0 === aD ? void 0 : aD.maskTextSelector,
              blockSelector: null === (cD = this._instance.config.session_recording) || void 0 === cD ? void 0 : cD.blockSelector,
              maskAllElementAttributes: null === (mD = this._instance.config.session_recording) || void 0 === mD ? void 0 : mD.maskAllElementAttributes
            },
            uD = null !== (kD = null == ID ? void 0 : ID.maskAllInputs) && void 0 !== kD ? kD : null == sD ? void 0 : sD.maskAllInputs,
            yD = null !== (TD = null == ID ? void 0 : ID.maskTextSelector) && void 0 !== TD ? TD : null == sD ? void 0 : sD.maskTextSelector,
            SD = null !== (vD = null == ID ? void 0 : ID.blockSelector) && void 0 !== vD ? vD : null == sD ? void 0 : sD.blockSelector,
            CD = null !== (nD = null == ID ? void 0 : ID.maskAllElementAttributes) && void 0 !== nD ? nD : null == sD ? void 0 : sD.maskAllElementAttributes;
          return ym(uD) && ym(yD) && ym(SD) && ym(CD) ? void 0 : {
            maskAllInputs: null == uD || uD,
            maskTextSelector: yD,
            blockSelector: SD,
            maskAllElementAttributes: CD
          }
        }
        un() {
          var DD;
          if (this.xe) return;
          const ED = null === (DD = this.ne) || void 0 === DD ? void 0 : DD.masking;
          if (Fm(ED)) return;
          const aD = this._instance.config.session_recording,
            cD = ["maskAllInputs", "maskTextSelector", "blockSelector", "maskAllElementAttributes"].filter((DD => {
              const cD = null == aD ? void 0 : aD[DD],
                mD = ED[DD];
              return !ym(cD) && cD !== mD
            }));
          0 !== cD.length && (this.xe = !0, an.warn('Session recording masking is configured both in `posthog.init` and in your project settings, and they differ. The `session_recording` options in `posthog.init` take precedence, so the project ("Privacy and masking") setting is ignored for: ' + cD.join(", ") + ". Remove these masking options from `posthog.init` to use the project setting instead. See https://posthog.com/docs/session-replay/privacy", {
            client: {
              maskAllInputs: null == aD ? void 0 : aD.maskAllInputs,
              maskTextSelector: null == aD ? void 0 : aD.maskTextSelector,
              blockSelector: null == aD ? void 0 : aD.blockSelector,
              maskAllElementAttributes: null == aD ? void 0 : aD.maskAllElementAttributes
            },
            project: ED
          }))
        }
        get cn() {
          var DD;
          return bm(null === (DD = this._instance.config.session_recording.canvasCapture) || void 0 === DD ? void 0 : DD.resolutionScale, .1, 1, qm("canvas recording resolution scale"), 1)
        }
        get dn() {
          var DD, ED, aD, cD, mD, kD, TD;
          const vD = this._instance.config.session_recording.captureCanvas,
            nD = null === (DD = this.ne) || void 0 === DD ? void 0 : DD.canvasRecording,
            sD = null !== (ED = null !== (aD = null == vD ? void 0 : vD.recordCanvas) && void 0 !== aD ? aD : null == nD ? void 0 : nD.enabled) && void 0 !== ED && ED,
            ID = null !== (cD = null !== (mD = null == vD ? void 0 : vD.canvasFps) && void 0 !== mD ? mD : null == nD ? void 0 : nD.fps) && void 0 !== cD ? cD : 4;
          let uD = null !== (kD = null !== (TD = null == vD ? void 0 : vD.canvasQuality) && void 0 !== TD ? TD : null == nD ? void 0 : nD.quality) && void 0 !== kD ? kD : .4;
          if ("string" == typeof uD) {
            const DD = parseFloat(uD);
            uD = isNaN(DD) ? .4 : DD
          }
          return {
            enabled: sD,
            fps: bm(ID, 0, 12, qm("canvas recording fps"), 4),
            quality: bm(uD, 0, 1, qm("canvas recording quality"), .4)
          }
        }
        get hn() {
          var DD;
          const ED = !!(null === (DD = this.ne) || void 0 === DD ? void 0 : DD.consoleLogRecordingEnabled),
            aD = this._instance.config.enable_recording_console_log;
          return null != aD ? aD : ED
        }
        get fn() {
          var DD, ED, aD;
          const cD = null === (DD = this.ne) || void 0 === DD ? void 0 : DD.networkPayloadCapture,
            mD = {
              recordHeaders: null === (ED = this._instance.config.session_recording) || void 0 === ED ? void 0 : ED.recordHeaders,
              recordBody: null === (aD = this._instance.config.session_recording) || void 0 === aD ? void 0 : aD.recordBody
            },
            kD = (null == mD ? void 0 : mD.recordHeaders) || (null == cD ? void 0 : cD.recordHeaders),
            TD = (null == mD ? void 0 : mD.recordBody) || (null == cD ? void 0 : cD.recordBody),
            vD = En(this._instance.config.capture_performance),
            nD = En(null == cD ? void 0 : cD.capturePerformance),
            sD = !!(Vm(vD) ? vD : nD);
          return kD || TD || sD ? {
            recordHeaders: kD,
            recordBody: TD,
            recordPerformance: sD
          } : void 0
        }
        vn() {
          var DD, ED;
          const aD = [],
            mD = null === (DD = mm.__PosthogExtensions__) || void 0 === DD || null === (DD = DD.rrwebPlugins) || void 0 === DD ? void 0 : DD.getRecordConsolePlugin;
          mD && this.hn && aD.push(mD());
          const kD = null === (ED = mm.__PosthogExtensions__) || void 0 === ED || null === (ED = ED.rrwebPlugins) || void 0 === ED ? void 0 : ED.getRecordNetworkPlugin;
          if (this.fn && Im(kD))
            if (!Rm.includes(am.hostname) || this._forceAllowLocalhostNetworkCapture) {
              const DD = Im(this._instance.requestRouter.isIngestionEndpoint) ? this._instance.requestRouter.isIngestionEndpoint.bind(this._instance.requestRouter) : void 0;
              aD.push(kD(cD(cD({}, ((DD, ED, aD) => {
                const mD = {
                    payloadSizeLimitBytes: Dk.payloadSizeLimitBytes,
                    performanceEntryTypeToObserve: [...Dk.performanceEntryTypeToObserve],
                    payloadHostDenyList: [...ED.payloadHostDenyList || [], ...Dk.payloadHostDenyList]
                  },
                  kD = !1 !== DD.session_recording.recordHeaders && ED.recordHeaders,
                  TD = !1 !== DD.session_recording.recordBody && ED.recordBody,
                  vD = !1 !== DD.capture_performance && ED.recordPerformance,
                  nD = (DD => {
                    const ED = dm(DD);
                    return DD => ((null == DD ? void 0 : DD.requestBody) && (DD.requestBody = Tk(DD.requestBody, DD.requestHeaders, ED, "Request")), (null == DD ? void 0 : DD.responseBody) && (DD.responseBody = Tk(DD.responseBody, DD.responseHeaders, ED, "Response")), DD)
                  })(mD),
                  sD = ED => {
                    return nD(((DD, ED, aD) => {
                      var cD;
                      if (null == aD ? void 0 : aD(DD.name)) return;
                      const mD = Xm(DD.name);
                      let kD = 0 === ED.indexOf("http") ? null === (cD = Xm(ED)) || void 0 === cD ? void 0 : cD.pathname : ED;
                      "/" === kD && (kD = "");
                      const TD = null == mD ? void 0 : mD.pathname.replace(kD || "", "");
                      return mD && TD && kk.some((DD => 0 === TD.indexOf(DD))) ? void 0 : DD
                    })((mk((cD = ED).requestHeaders), mk(cD.responseHeaders), cD), DD.api_host, aD));
                    var cD
                  },
                  ID = Im(DD.session_recording.maskNetworkRequestFn);
                return ID && Im(DD.session_recording.maskCapturedNetworkRequestFn) ? rm.warn("Both `maskNetworkRequestFn` and `maskCapturedNetworkRequestFn` are defined. `maskNetworkRequestFn` will be ignored.") : ID && (DD.session_recording.maskCapturedNetworkRequestFn = ED => {
                  const aD = DD.session_recording.maskNetworkRequestFn({
                    url: ED.name
                  });
                  return !aD && ED.isInitial ? aD : cD(cD({}, ED), {}, {
                    name: null == aD ? void 0 : aD.url
                  })
                }), mD.maskRequestFn = Im(DD.session_recording.maskCapturedNetworkRequestFn) ? ED => {
                  var aD, cD;
                  const mD = sD(ED);
                  if (!mD) return;
                  const kD = mD.isInitial ? {
                      name: "",
                      entryType: mD.entryType,
                      startTime: mD.startTime,
                      duration: mD.duration,
                      endTime: mD.endTime,
                      timeOrigin: mD.timeOrigin,
                      timestamp: mD.timestamp,
                      isInitial: !0
                    } : void 0,
                    TD = null === (aD = (cD = DD.session_recording).maskCapturedNetworkRequestFn) || void 0 === aD ? void 0 : aD.call(cD, mD);
                  return Fm(TD) && kD ? (nk.add(kD), kD) : null != TD ? TD : void 0
                } : DD => function(DD) {
                  if (!ym(DD)) return DD.requestBody = vk(DD.requestBody, "Request"), DD.responseBody = vk(DD.responseBody, "Response"), DD
                }(sD(DD)), cD(cD(cD({}, Dk), mD), {}, {
                  recordHeaders: kD,
                  recordBody: TD,
                  recordPerformance: vD,
                  recordInitialRequests: vD,
                  streamNetworkBody: !0 === DD.session_recording.streamNetworkBody
                })
              })(this._instance.config, this.fn, DD)), {}, {
                captureFetchSynchronously: !0 === this._instance.config.__preview_replay_sync_fetch
              })))
            } else an.info("NetworkCapture not started because we are on localhost.");
          return aD
        }
        pn(DD) {
          return this._instance.config.disable_capture_url_hashes ? wm(DD) : DD
        }
        mn(DD) {
          const ED = arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? wm(DD) : this.pn(DD),
            aD = this._instance.config.mask_personal_data_properties ? [...Kv, ...this._instance.config.custom_personal_data_properties || []] : [];
          return this.gn(function(DD, ED) {
            if (!DD || !ED || !ED.length) return DD;
            const aD = DD.split("#"),
              cD = aD[1],
              mD = (aD[0] || "").split("?"),
              kD = mD[1],
              TD = mD[0],
              vD = (kD || "").split("&"),
              nD = [];
            for (let ID = 0; vD.length > ID; ID++) {
              const DD = vD[ID].split("=");
              sm(DD) && (ED.includes(DD[0]) ? nD.push(DD[0] + "=<masked>") : nD.push(vD[ID]))
            }
            let sD = TD;
            return null != kD && (sD += "?" + nD.join("&")), null != cD && (sD += "#" + cD), sD
          }(ED, aD))
        }
        gn(DD) {
          const ED = this._instance.config.session_recording;
          if (ED.maskCapturedNetworkRequestFn) {
            var aD;
            const cD = ED.maskCapturedNetworkRequestFn({
              name: DD
            });
            return null !== (aD = null == cD ? void 0 : cD.name) && void 0 !== aD ? aD : null == cD ? void 0 : cD.url
          }
          if (ED.maskNetworkRequestFn) {
            const aD = ED.maskNetworkRequestFn({
              url: DD
            });
            return null == aD ? void 0 : aD.url
          }
          return DD
        }
        yn(DD) {
          try {
            return DD.rrwebMethod(), !0
          } catch (ED) {
            return 10 > this.ce.length ? this.ce.push({
              enqueuedAt: DD.enqueuedAt || Date.now(),
              attempt: DD.attempt + 1,
              rrwebMethod: DD.rrwebMethod
            }) : an.warn("could not emit queued rrweb event.", ED, DD), !1
          }
        }
        Vt(DD, ED) {
          return this.yn(mn((() => Tn().addCustomEvent(DD, ED))))
        }
        bn() {
          var DD;
          return this.ae && !0 === (null === (DD = this._instance.config.session_recording) || void 0 === DD ? void 0 : DD.captureJsonLd) && !this.Y.urlBlocked && !0 !== this.de
        }
        wn(DD) {
          if (!this.bn()) return !1;
          try {
            const ED = Tn();
            return !!ED && (ED.addCustomEvent("$json_ld", DD), this.bn())
          } catch (DD) {
            return !1
          }
        }
        kn() {
          let DD = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          Promise.resolve().then((() => {
            var ED;
            return null === (ED = this._n) || void 0 === ED ? void 0 : ED.scan(DD)
          }))
        }
        Sn() {
          try {
            if (this._instance.config.capture_pageview || !dc) return;
            const DD = new URL(dc.location.href),
              ED = this.mn(DD.origin + DD.pathname + DD.search);
            this.xn !== ED && (this.xn = ED, this.Vt("$url_changed", {
              href: ED
            }))
          } catch (DD) {}
        }
        Cn() {
          if (this.ce.length) {
            const DD = [...this.ce];
            this.ce = [], DD.forEach((DD => {
              Date.now() - DD.enqueuedAt > 2e3 || this.yn(DD)
            }))
          }
        }
        jt() {
          return this.yn(mn((() => Tn().takeFullSnapshot())))
        }
        get In() {
          var DD, ED, aD;
          if ((null === (DD = this.re) || void 0 === DD ? void 0 : DD.hasPendingTriggers(this.sessionId)) && !["sampled", "active"].includes(this.status)) {
            var cD;
            const DD = null === (cD = this._instance.config.session_recording) || void 0 === cD ? void 0 : cD.trigger_pending_buffer_interval_millis;
            return jm(DD) && Number.isFinite(DD) && DD >= 1e3 && 36e5 >= DD ? DD : 6e4
          }
          return null !== (ED = null === (aD = this._instance.config.session_recording) || void 0 === aD ? void 0 : aD.full_snapshot_interval_millis) && void 0 !== ED ? ED : 3e5
        }
        Mn() {
          if (this.Tn && clearInterval(this.Tn), !0 === this.de) return;
          const DD = this.In;
          DD && (this.Tn = setInterval((() => {
            this.jt()
          }), DD))
        }
        Bt(DD) {
          "event" === DD && this.Rn(), !this.Y.urlBlocked && ["sampled", "active"].includes(this.status) && this.Mn()
        }
        En() {
          var DD;
          this.Y.urlBlocked || (this.Y.urlBlocked = !0, null === (DD = this._n) || void 0 === DD || DD.scan(), clearInterval(this.Tn), an.info("recording paused due to URL blocker"), this.Vt("recording paused", {
            reason: "url blocker"
          }))
        }
        An() {
          var DD;
          this.Y.urlBlocked && (null === (DD = this._n) || void 0 === DD || DD.scan(), this.Y.urlBlocked = !1, this.jt(), this.kn(), this.Mn(), this.Vt("recording resumed", {
            reason: "left blocked url"
          }), an.info("recording resumed"))
        }
        $n(DD, ED) {
          var aD;
          if ("event" === DD && this.Rn(), !this.ue && (null === (aD = this.re) || void 0 === aD ? void 0 : aD.hasPendingTriggers(this.sessionId))) {
            this.ue = !0;
            try {
              var cD, mD;
              const aD = "url" === DD ? fk : lk;
              null === (cD = this._instance.persistence) || void 0 === cD || cD.register({
                [aD]: this.sessionId
              }), null === (mD = this.re) || void 0 === mD || mD.updateActiveTriggers(this.sessionId), this.Bt(), this.Ye(), this.qt(DD + "_trigger_matched", {
                ["url" === DD ? "matchedUrl" : "matchedEvent"]: ED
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
          const DD = this._instance.get_property("$session_recording_remote_config");
          if (!DD) return;
          let ED;
          try {
            ED = um(DD) ? DD : JSON.parse(DD)
          } catch (DD) {
            return void an.warn("persisted remote config for session recording is invalid and will be ignored", DD)
          }
          if (!this.isStarted && !this.Ue) {
            var aD;
            const cD = null !== (aD = ED.cache_timestamp) && void 0 !== aD ? aD : Date.now();
            if (Date.now() - cD > 36e5) return void an.info("persisted remote config for session recording is stale and will be ignored", {
              cacheTimestamp: cD,
              persistedConfig: DD
            })
          }
          return ED
        }
        On(DD, ED, aD) {
          this._instance.get_property(DD) && (ED(), aD())
        }
        start(DD) {
          var ED, aD;
          const cD = this.ne;
          if (!cD) return void an.info("remote config must be stored in persistence before recording can start");
          if (!this.isStarted) {
            const DD = !1 !== this.de && !this.we;
            this.Ke(DD ? "no_interaction_since_recording_started" : void 0), this.we = !1, this.ye = DD, this.be = !1
          }
          this.Pe && (this.Pn(), this.tn());
          const {
            sessionId: mD,
            windowId: kD,
            sessionStartTimestamp: TD
          } = this.Yt.checkAndGetSessionAndWindowId();
          this.Xt = mD, this.je = kD, this._sessionStartTimestamp = TD, this.Ln(), null === (ED = this._instance.persistence) || void 0 === ED || ED.unregister("$debug_first_full_snapshot_timestamp"), (null == cD ? void 0 : cD.endpoint) && (this.oe = null == cD ? void 0 : cD.endpoint), this.re = 2 === (null == cD ? void 0 : cD.version) && (null == cD ? void 0 : cD.triggerGroups) && cD.triggerGroups.length > 0 ? new tv(this._instance, this.Y, this.qt.bind(this), this.Vt.bind(this), this.Bt.bind(this)) : new Gv(this._instance, this.Y, this.tt, this.et, this.qt.bind(this), this.jt.bind(this), this.Bt.bind(this)), this.re.onRemoteConfig(cD), null === (aD = this.Wt) || void 0 === aD || aD.call(this), this.Wt = this.re.setupEventTriggerListeners(this._instance.on.bind(this._instance, "eventCaptured"), this.sessionId, ((DD, ED) => this.$n(DD, ED))), this.On(Xk, (() => {
            this.overrideSampling()
          }), (() => {
            var DD;
            return null === (DD = this._instance.persistence) || void 0 === DD ? void 0 : DD.unregister(Xk)
          })), this.On(Lk, (() => {
            this.overrideLinkedFlag()
          }), (() => {
            var DD;
            return null === (DD = this._instance.persistence) || void 0 === DD ? void 0 : DD.unregister(Lk)
          })), this.On(ik, (() => {
            this.overrideTrigger("event")
          }), (() => {
            var DD;
            return null === (DD = this._instance.persistence) || void 0 === DD ? void 0 : DD.unregister(ik)
          })), this.On(xk, (() => {
            this.overrideTrigger("url")
          }), (() => {
            var DD;
            return null === (DD = this._instance.persistence) || void 0 === DD ? void 0 : DD.unregister(xk)
          })), this.re.makeSamplingDecisions(this.sessionId), this.Dn(), this.ke || (Jm(dc, "beforeunload", this.Ze), Jm(dc, "pagehide", this.en), Jm(dc, "offline", this.nn), Jm(dc, "online", this.rn), Jm(Em, "visibilitychange", this.sn), !this.De && Im(this.Yt.onSessionId) && (this.De = this.Yt.onSessionId(this.qe)), !this.Fe && Im(this.Yt.on) ? this.Fe = this.Yt.on("forcedIdleReset", (() => {
            this.ze(), this.de = "unknown", this.stop(), this.Ne = this.Yt.onSessionId(((DD, ED, aD) => {
              var cD;
              null === (cD = this.Ne) || void 0 === cD || cD.call(this), this.Ne = void 0, this.qe(DD, ED, aD)
            }))
          })) : Im(this.Yt.on) || an.warn("bundled core has no SessionIdManager.on (requires posthog-js >= 1.268.6); recording will start but skip forced-idle-reset handling"), Fm(this.Le) && (this.Le = this._instance.on("eventCaptured", (DD => {
            try {
              if ("$pageview" === DD.event) {
                const ED = (null == DD ? void 0 : DD.properties.$current_url) ? this.mn(DD.properties.$current_url) : "";
                if (!ED) return;
                this.Vt("$pageview", {
                  href: ED
                })
              }
            } catch (DD) {
              an.error("Could not add $pageview to rrweb session", DD)
            }
          }))), "active" === this.status && this.qt(DD || "recording_initialized"))
        }
        Fn() {
          var DD, ED, aD, cD, mD, kD;
          null == dc || dc.removeEventListener("beforeunload", this.Ze), null == dc || dc.removeEventListener("pagehide", this.en), null == dc || dc.removeEventListener("offline", this.nn), null == dc || dc.removeEventListener("online", this.rn), null == Em || Em.removeEventListener("visibilitychange", this.sn), clearInterval(this.Tn), this.Nn(), null === (DD = this.Le) || void 0 === DD || DD.call(this), this.Le = void 0, null === (ED = this.Wt) || void 0 === ED || ED.call(this), this.Wt = void 0, null === (aD = this.De) || void 0 === aD || aD.call(this), this.De = void 0, null === (cD = this.Fe) || void 0 === cD || cD.call(this), this.Fe = void 0, null === (mD = this.Ne) || void 0 === mD || mD.call(this), this.Ne = void 0, null === (kD = this.re) || void 0 === kD || kD.stop(), this.qn(), this.Pn()
        }
        Pn() {
          this.Oe += 1, this.Ae = [], this.$e = 0, this.jn = void 0, this.Pe = !1
        }
        qn() {
          var DD, ED;
          null === (DD = this.Bn) || void 0 === DD || DD.stop(), this.ce = [], null === (ED = this._n) || void 0 === ED || ED.stop(), this._n = void 0, this.ae = !1;
          try {
            var aD;
            null === (aD = this.se) || void 0 === aD || aD.call(this)
          } catch (DD) {
            an.warn("could not stop rrweb", DD)
          }
          this.se = void 0
        }
        zn() {
          if (!this.jn || 0 === this.$e) return !1;
          if (this.Pe) return !0;
          this.Pe = !0, this.Hn = void 0;
          const DD = this.Oe;
          return this.Nn(), this.qn(), this.jn.catch((() => {})).then((() => {
            DD === this.Oe && (this.Pe = !1, this.Ye(), this.tn(), this.Un(), this.Fn(), an.info("stopped"))
          })).catch((() => {
            this.Pe = !1, this.Un(), this.Fn(), an.info("stopped")
          })), !0
        }
        stop() {
          if (this.qn(), this.Ue) this.Xe();
          else if (this.zn()) return;
          this.Ye(), this.tn(), this.Un(), this.Fn(), an.info("stopped")
        }
        Un() {
          this.Ke(void 0, {
            preserveLogDedup: this.Ue
          }), this.ye = !1
        }
        flushBeforeIdentityReset() {
          (this.isStarted || this.Pe) && (this.Xe(), this.Ye())
        }
        He(DD) {
          this.Ue = !0, this.le = Date.now();
          try {
            var ED, aD;
            this.stop(), this.Wn = void 0, this.me = 0, this.fe = 0, this.ve = 0, this.pe = 0, null === (ED = kn()) || void 0 === ED || null === (aD = ED.resetSnapshotCostState) || void 0 === aD || aD.call(ED), this.start("session_id_changed")
          } finally {
            this.Ue = !1
          }
          this.Ke(DD ? "no_interaction_since_session_rotated" : void 0), this.ye = !1
        }
        Ke(DD) {
          let {
            preserveLogDedup: ED = !1
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.ge = !ym(DD), this.Hn = DD, ym(DD)) return void(ED || (this.Vn = void 0));
          if (this.Ue) return;
          const aD = `${this.sessionId}:${DD}`;
          aD !== this.Vn && (this.Vn = aD, an.info(`holding buffer: ${DD}. nothing is uploaded until the user interacts with the page`))
        }
        Rn() {
          this.isStarted || (this.we = !0), this.ge && (this.Ke(void 0), this.ye = !1, this.be && (this.be = !1, this.jt()), this.Gn())
        }
        discard() {
          let {
            discardProducerEvents: DD = !1
          } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          this.ge = !0, DD && (this.tn(), this.qn()), this.tn(), this.Fn(), this.tn(), this.Un(), an.info("discarded")
        }
        Qn(DD, ED, aD, cD, mD) {
          if (-1 === aD) return this.me += 1, void an.warn("could not stringify event - dropping it to keep the rest of the recording");
          const kD = {
            $snapshot_bytes: aD,
            $snapshot_data: ED,
            $session_id: cD,
            $window_id: mD
          };
          "disabled" !== this.status ? (this.Zn(DD, cD), this.Jn(kD)) : this.tn()
        }
        Kn() {
          try {
            this.Xn()
          } catch (DD) {
            this.Se || (this.Se = !0, an.error("could not track full snapshot cost", DD))
          }
        }
        Xn() {
          var DD, ED;
          const aD = null === (DD = kn()) || void 0 === DD || null === (ED = DD.getLastSnapshotCost) || void 0 === ED ? void 0 : ED.call(DD);
          aD && aD !== this.Wn && (this.Wn = aD, 500 > aD.durationMs || an.warn("full snapshot was slow, the page may have been unresponsive while it ran", {
            durationMs: Math.round(aD.durationMs),
            stylesheetMs: Math.round(aD.stylesheetMs),
            nodeCount: aD.nodeCount,
            cssRuleCount: aD.cssRuleCount,
            nonDeferrableCssRuleCount: aD.nonDeferrableCssRuleCount,
            deferredStylesheetCount: aD.deferredStylesheetCount
          }))
        }
        Zn(DD, ED) {
          2 !== DD.type ? 3 === DD.type && (ym(this.Te) || this.Te === ED || this.Re === ED || (this.Re = ED, an.info("incremental snapshot for a session with no full snapshot - requesting one", {
            sessionId: ED
          }), this.jt())) : this.Te = ED
        }
        Yn(DD) {
          DD.counted && DD.generation === this.Oe && (this.$e = Math.max(0, this.$e - 1)), DD.counted = !1, this.Ae = this.Ae.filter((ED => ED !== DD))
        }
        ti(DD, ED, aD) {
          DD.processed || DD.generation !== this.Oe || (DD.processed = !0, this.Qn(DD.event, ED, aD, DD.targetSessionId, DD.targetWindowId))
        }
        ei(DD) {
          try {
            let ED, aD = DD.event;
            if (DD.compressionEnabled) try {
              ({
                event: aD,
                size: ED
              } = Mn(DD.event))
            } catch (DD) {
              an.warn("could not process queued compression event - will use uncompressed event", DD)
            }
            ym(ED) && (ED = HT(DD.event));
            try {
              this.ti(DD, aD, ED)
            } catch (DD) {
              an.warn("could not capture queued compression event", DD)
            }
          } finally {
            this.Yn(DD)
          }
        }
        Xe() {
          [...this.Ae].forEach((DD => {
            try {
              this.ei(DD)
            } catch (DD) {
              an.warn("could not drain queued compression event", DD)
            }
          }))
        }
        ni(DD, ED, aD, cD) {
          var mD = this;
          const TD = {
            event: DD,
            compressionEnabled: ED,
            targetSessionId: aD,
            targetWindowId: cD,
            generation: this.Oe,
            processed: !1,
            counted: !0
          };
          this.Ae.push(TD), this.$e += 1;
          const vD = (nD = kD((function*() {
            try {
              if (TD.processed) return;
              let aD, cD;
              try {
                const mD = ED ? en(DD) ? yield function(DD) {
                  return An.apply(this, arguments)
                }(DD): Mn(DD): {
                  event: DD,
                  size: HT(DD)
                };
                aD = mD.event, cD = mD.size
              } catch (ED) {
                an.warn("could not process queued compression event - will use uncompressed event", ED), aD = DD, cD = HT(DD)
              }
              mD.ti(TD, aD, cD)
            } finally {
              mD.Yn(TD)
            }
          })), function() {
            return nD.apply(this, arguments)
          });
          var nD;
          this.jn = this.jn ? this.jn.catch((() => {})).then(vD) : vD()
        }
        onRRwebEmit(DD) {
          var ED, aD, cD, mD, kD, TD, vD, nD, sD, ID, uD, yD;
          if (!this._instance.sessionManager) return;
          if (this.Cn(), !DD || !um(DD)) return;
          if (4 === DD.type) {
            const ED = this.mn(DD.data.href);
            if (this.xn = ED, !ED) return;
            DD.data.href = ED
          } else this.Sn();
          if (null === (ED = this.re) || void 0 === ED || ED.checkUrlTriggers(this.sessionId, (() => this.En()), (() => this.An()), ((DD, ED) => this.$n(DD, ED))), this.Y.urlBlocked && (5 !== (ID = DD).type || "recording paused" !== ID.data.tag)) return;
          2 === DD.type && (this.Kn(), Promise.resolve().then((() => this.Kn())), this.Mn(), null === (uD = this.Bn) || void 0 === uD || uD.reset(), null === (yD = this._instance.persistence) || void 0 === yD || yD.register_once({
            $debug_first_full_snapshot_timestamp: DD.timestamp
          }, void 0));
          const SD = 2 === DD.type && (null === (aD = this.re) || void 0 === aD ? void 0 : aD.hasPendingTriggers(this.sessionId));
          SD && this.ii();
          const CD = this.Bn ? this.Bn.throttleMutations(DD) : DD;
          if (!CD) return void(!0 === this.de && this.he++);
          const FD = function(DD) {
              const ED = DD;
              if (ED && um(ED) && 6 === ED.type && um(ED.data) && "rrweb/console@1" === ED.data.plugin) {
                ED.data.payload.payload.length > 10 && (ED.data.payload.payload = ED.data.payload.payload.slice(0, 10), ED.data.payload.payload.push("...[truncated]"));
                const aD = [];
                for (let DD = 0; ED.data.payload.payload.length > DD; DD++) aD.push(ED.data.payload.payload[DD] && ED.data.payload.payload[DD].length > 2e3 ? ED.data.payload.payload[DD].slice(0, 2e3) + "...[truncated]" : ED.data.payload.payload[DD]);
                return ED.data.payload.payload = aD, DD
              }
              return DD
            }(CD),
            jD = function(DD) {
              return Gn(DD) ? DD.data.payload : null
            }(FD),
            VD = function(DD) {
              return tn(DD) ? DD.data.payload : null
            }(FD),
            eD = function(DD) {
              return Nn(DD) ? DD.data.payload : null
            }(FD);
          jD || VD ? (null == jD ? void 0 : jD.lastActivityTimestamp) && (FD.timestamp = jD.lastActivityTimestamp) : (null == eD ? void 0 : eD.sessionId) || this.ri(FD);
          const bD = null !== (cD = null !== (mD = null !== (kD = null == jD ? void 0 : jD.currentSessionId) && void 0 !== kD ? kD : null == VD ? void 0 : VD.nextSessionId) && void 0 !== mD ? mD : null == eD ? void 0 : eD.sessionId) && void 0 !== cD ? cD : this.Xt,
            WD = null !== (TD = null !== (vD = null !== (nD = null == jD ? void 0 : jD.currentWindowId) && void 0 !== nD ? nD : null == VD ? void 0 : VD.nextWindowId) && void 0 !== vD ? vD : null == eD ? void 0 : eD.windowId) && void 0 !== TD ? TD : this.je;
          if (!0 === this.de && ! function(DD) {
              return Nn(DD) || Gn(DD) || tn(DD)
            }(FD)) return void(function(DD) {
            return 2 === DD.type || 4 === DD.type || 3 === DD.type && 9 !== DD.data.source
          }(FD) && this.he++);
          2 === FD.type && (this.he = 0), eD && (FD.timestamp = eD.lastActivityTimestamp + eD.threshold);
          const wD = this.ae;
          this.ae = !0, SD ? this.kn(!0) : wD || this.kn();
          const MD = null === (sD = this._instance.config.session_recording.compress_events) || void 0 === sD || sD;
          if (5 === FD.type && "$json_ld" === FD.data.tag) {
            let ED;
            try {
              ED = dc ? this.mn(dc.location.href) : void 0
            } catch (DD) {}
            FD.data.href = ED
          }
          if (this.$e > 0 || MD && en(FD)) return void this.ni(FD, MD, bD, WD);
          const {
            event: AD,
            size: PD
          } = MD ? Mn(FD) : {
            event: FD,
            size: HT(FD)
          };
          this.Qn(FD, AD, PD, bD, WD)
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
          }) : kT
        }
        log(DD) {
          let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "log";
          var aD;
          null === (aD = this._instance.sessionRecording) || void 0 === aD || aD.onRRwebEmit({
            type: 6,
            data: {
              plugin: "rrweb/console@1",
              payload: {
                level: ED,
                trace: [],
                payload: [JSON.stringify(DD)]
              }
            },
            timestamp: Date.now()
          })
        }
        overrideLinkedFlag() {
          this.et.linkedFlagSeen = !0, this.jt(), this.Rn(), this.qt("linked_flag_overridden")
        }
        overrideSampling() {
          var DD;
          null === (DD = this._instance.persistence) || void 0 === DD || DD.register({
            $session_is_sampled: this.sessionId,
            $replay_sample_rate: null
          }), this.jt(), this.Rn(), this.qt("sampling_overridden")
        }
        overrideTrigger(DD) {
          this.$n(DD), this.Rn()
        }
        oi() {
          try {
            var DD;
            const ED = null == dc || null === (DD = dc.location) || void 0 === DD ? void 0 : DD.href;
            if (!ED) return;
            const aD = this.mn(ED);
            if (!aD) return;
            return new URL(aD).hostname || void 0
          } catch (DD) {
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
          return this.Te !== this.Rt.sessionId && 0 !== this.Rt.data.length && this.Rt.data.every((DD => 5 === (null == DD ? void 0 : DD.type) && !Gn(DD) && !tn(DD)))
        }
        li() {
          var DD, ED;
          return null !== (DD = null === (ED = this.re) || void 0 === ED ? void 0 : ED.getPendingTriggerConditions(this.sessionId)) && void 0 !== DD ? DD : []
        }
        ui(DD) {
          if ("buffering" !== DD) return ym(this.ci) || this._instance.register_for_session({
            [Ok]: []
          }), void(this.ci = void 0);
          const ED = this.li();
          if (0 === ED.length) return ym(this.ci) || this._instance.register_for_session({
            [Ok]: []
          }), void(this.ci = void 0);
          const aD = ED.join(", "),
            cD = `${this.sessionId}:${aD}`;
          cD !== this.ci && (this.ci = cD, this._instance.register_for_session({
            [Ok]: ED
          }), an.info(`buffering: ${aD}`))
        }
        di() {
          var DD;
          return "memory" !== this._instance.config.persistence && !0 !== (null === (DD = this._instance.persistence) || void 0 === DD ? void 0 : DD.hi) && Cv.At()
        }
        fi() {
          0 !== this.Rt.data.length && this.Rt.size !== this.pi && 943718.4 >= this.Rt.size && this.di() && (this.pi = this.Rt.size, Cv.$t(this.an, this.Rt))
        }
        Ln() {
          if (this.Ee || !this.di()) return;
          this.Ee = !0;
          const DD = Cv.Dt(this.an);
          Cv.Pt(this.an), um(DD) && sm(DD.data) && 0 !== DD.data.length && sm(DD.sizes) && DD.sizes.length === DD.data.length && jm(DD.size) && DD.sessionId === this.Xt && DD.windowId === this.je && (this.Rt.data.length > 0 || (this.Rt = DD))
        }
        Ye() {
          let DD = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          var ED;
          if (this.Nn(), this.ge) return this.Rt;
          if (this.ai()) return this.Rt.size > 943718.4 ? this.tn() : (DD && this.fi(), this.Rt);
          const aD = this.Rt;
          null === (ED = this.re) || void 0 === ED || ED.ensureSamplingDecision(this.sessionId);
          const mD = this.Ge(),
            kD = this.status;
          if (this.ui(kD), "buffering" === kD || "paused" === kD || "disabled" === kD || mD) return !DD || "active" !== kD && "sampled" !== kD || this.fi(), this.Gn(), this.Rt;
          if (this.Rt !== aD) return this.Rt;
          if (aD.data.length > 0) {
            var TD;
            const DD = this.oi();
            rT(aD).forEach((ED => {
              try {
                var aD;
                null === (aD = this.Be) || void 0 === aD || aD.trackSize(ED.sessionId, ED.size), this.mi(cD(cD(cD(cD({
                  $snapshot_bytes: ED.size,
                  $snapshot_data: ED.data,
                  $session_id: ED.sessionId,
                  $window_id: ED.windowId,
                  $lib: Fv.LIB_NAME,
                  $lib_version: Fv.LIB_VERSION,
                  $snapshot_host: DD
                }, this.fe > 0 ? {
                  $sdk_debug_replay_throttled_mutations_dropped: this.fe
                } : {}), this.ve > 0 ? {
                  $sdk_debug_replay_oversized_mutations_dropped: this.ve
                } : {}), this.pe > 0 ? {
                  $sdk_debug_replay_oversized_mutation_bytes_dropped: this.pe
                } : {}), this.me > 0 ? {
                  $sdk_debug_replay_unstringifiable_events_dropped: this.me
                } : {}))
              } catch (DD) {
                an.warn("could not capture snapshot chunk - skipping it", DD)
              }
            })), ym(this.pi) || (Cv.Pt(this.an), this.pi = void 0), null === (TD = this.re) || void 0 === TD || TD.onFlushComplete()
          }
          return this.tn()
        }
        Jn(DD) {
          var ED;
          const aD = 2 + ((null === (ED = this.Rt) || void 0 === ED ? void 0 : ED.data.length) || 0),
            cD = DD.$session_id,
            mD = this.Rt.sessionId !== cD;
          if (mD || !0 !== this.de && !this.ge && this.Rt.size + DD.$snapshot_bytes + aD > 943718.4) {
            const ED = this.Xt;
            if (this.Rt = this.Ye(), this.Xt !== ED) return;
            mD && this.Rt.data.length > 0 && (this.Rt = this.tn()), this.Rt.sessionId = cD, this.Rt.windowId = DD.$window_id
          }
          this.ge && (this.be || this.Rt.size + DD.$snapshot_bytes + aD > 943718.4) ? this.be = !0 : (this.Rt.size += DD.$snapshot_bytes, this.Rt.data.push(DD.$snapshot_data), this.Rt.sizes.push(DD.$snapshot_bytes), !0 === this.de || this.ge || this.Gn())
        }
        mi(DD) {
          this._instance.capture("$snapshot", DD, {
            _url: this._instance.requestRouter.endpointFor("api", this.oe),
            _noTruncate: !0,
            _batchKey: "recordings",
            skip_client_rate_limiting: !0
          })
        }
        get Qe() {
          var DD, ED;
          const aD = null === (DD = this.Rt) || void 0 === DD ? void 0 : DD.data[(null === (ED = this.Rt) || void 0 === ED ? void 0 : ED.data.length) - 1];
          return aD ? aD.timestamp - this._sessionStartTimestamp : null
        }
        ii() {
          if (!this.Rt || 0 === this.Rt.data.length) return this.tn();
          let DD = -1;
          for (let ED = this.Rt.data.length - 1; ED >= 0; ED--)
            if (4 === this.Rt.data[ED].type) {
              DD = ED;
              break
            } return 0 > DD ? this.tn() : (this.Rt.data = this.Rt.data.slice(DD), this.Rt.sizes = this.Rt.sizes.slice(DD), this.Rt.size = this.Rt.sizes.reduce(((DD, ED) => DD + ED), 0), this.Rt)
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
        qt(DD, ED) {
          this._instance.register_for_session({
            [mT]: DD
          }), an.info(DD.replace("_", " "), ED), "session_id_changed" !== DD && this.Vt("$recording_started", cD({
            reason: DD
          }, ED))
        }
        gi(DD) {
          var ED;
          return 3 === DD.type && -1 !== cn.indexOf(null === (ED = DD.data) || void 0 === ED ? void 0 : ED.source)
        }
        ri(DD) {
          const ED = this.gi(DD);
          ED || !0 === this.de || DD.timestamp - this.le > this.te && (this.de = !0, clearInterval(this.Tn), this.Vt("sessionIdle", {
            eventTimestamp: DD.timestamp,
            lastActivityTimestamp: this.le,
            threshold: this.te,
            bufferLength: this.Rt.data.length,
            bufferSize: this.Rt.size,
            sessionId: this.Xt,
            windowId: this.je
          }), this.Ye());
          const {
            windowId: aD,
            sessionId: cD
          } = this.Yt.checkAndGetSessionAndWindowId(!ED, DD.timestamp);
          let mD = !1;
          if (ED && (this.le = DD.timestamp, this.de)) {
            const ED = "unknown" === this.de;
            this.de = !1, ED || (this.Vt("sessionNoLongerIdle", {
              reason: "user activity",
              type: DD.type
            }), mD = !0)
          }
          const kD = this.Xt !== cD,
            TD = this.je !== aD;
          if (this.je = aD, this.Xt = cD, kD || TD) {
            const DD = kD && !1 !== this.de;
            DD && (this.de = "unknown"), this.He(DD)
          } else if (ED && this.Rn(), mD) {
            var vD;
            const DD = ["sampled", "active"].includes(this.status) || (null === (vD = this.re) || void 0 === vD ? void 0 : vD.hasPendingTriggers(this.sessionId));
            this.he > 0 && DD && this.jt(), this.kn(), this.Mn()
          }
        }
        ze() {
          var DD;
          null === (DD = this.re) || void 0 === DD || DD.clearConditionalRecordingPersistence()
        }
        get sdkDebugProperties() {
          var DD;
          return {
            $recording_status: this.status,
            $sdk_debug_replay_flush_hold_reason: this.Hn,
            $sdk_debug_replay_internal_buffer_length: this.Rt.data.length,
            $sdk_debug_replay_internal_buffer_size: this.Rt.size,
            $sdk_debug_session_start: this._sessionStartTimestamp,
            $sdk_debug_replay_flushed_size: null === (DD = this.Be) || void 0 === DD ? void 0 : DD.currentTrackedSize(this.sessionId),
            $sdk_debug_replay_rrweb_error: this.ke,
            [aT]: this.yi,
            [cT]: this._e
          }
        }
        get yi() {
          var DD, ED, aD;
          return !!this.se && (null === (DD = null === (ED = Tn()) || void 0 === ED || null === (aD = ED.isRecording) || void 0 === aD ? void 0 : aD.call(ED)) || void 0 === DD || DD)
        }
        Dn() {
          var DD;
          if (this.se) return;
          this._e = !0;
          const ED = {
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
            aD = this._instance.config.session_recording;
          for (const [ID, uD] of Object.entries(aD || {}))
            if (ID in ED)
              if ("maskInputOptions" === ID) ED.maskInputOptions = cD({
                password: !0
              }, uD);
              else if ("sampling" === ID) {
            const DD = null != uD ? uD : {},
              aD = {};
            ym(DD.mousemove) || (aD.mousemove = DD.mousemove), ym(DD.mouseInteraction) || (aD.mouseInteraction = DD.mouseInteraction), ED.sampling = aD
          } else ED[ID] = uD;
          var mD, kD, TD, vD;
          !0 === (null == aD ? void 0 : aD.captureJsonLd) && !0 !== ED.slimDOMOptions && "all" !== ED.slimDOMOptions && (ED.slimDOMOptions = cD(cD({}, ED.slimDOMOptions), {}, {
            script: !0
          })), this.dn && this.dn.enabled && (ED.recordCanvas = !0, ED.sampling = cD(cD({}, ED.sampling), {}, {
            canvas: this.dn.fps
          }), ED.dataURLOptions = {
            type: "image/webp",
            quality: this.dn.quality
          }, ED.canvasResolutionScale = this.cn, ED.canvasMasking = {
            configured: () => {
              var DD;
              return Im(null === (DD = this._instance.config.session_recording) || void 0 === DD || null === (DD = DD.canvasCapture) || void 0 === DD ? void 0 : DD.maskRegionsFn)
            },
            regionsFn: DD => {
              var ED;
              const aD = null === (ED = this._instance.config.session_recording) || void 0 === ED || null === (ED = ED.canvasCapture) || void 0 === ED ? void 0 : ED.maskRegionsFn;
              if (Im(aD)) try {
                var cD;
                return null !== (cD = aD(DD)) && void 0 !== cD ? cD : null
              } catch (DD) {
                return this.Ie || (this.Ie = !0, an.warn("canvasCapture.maskRegionsFn threw, canvas frames will be skipped", DD)), null
              }
            }
          }), this.ln && (ED.maskAllInputs = null === (mD = this.ln.maskAllInputs) || void 0 === mD || mD, ED.maskTextSelector = null !== (kD = this.ln.maskTextSelector) && void 0 !== kD ? kD : void 0, ED.blockSelector = null !== (TD = this.ln.blockSelector) && void 0 !== TD ? TD : void 0, ED.maskAllElementAttributes = null !== (vD = this.ln.maskAllElementAttributes) && void 0 !== vD && vD), ED.maskAllElementAttributes && ED.maskAttributeFn && (ED.maskAttributeFn = void 0, this.Ce || (this.Ce = !0, an.warn('`maskAllElementAttributes` and `maskAttributeFn` are mutually exclusive, and `maskAttributeFn` is being ignored. Remove one of the two. Note that `maskAllElementAttributes` can also come from your project\'s "Privacy and masking" settings. See https://posthog.com/docs/session-replay/privacy'))), this.un();
          const nD = Tn();
          if (!nD) return void an.error("_startRecorder was called but rrwebRecord is not available. This indicates something has gone wrong.");
          this.Bn = null !== (DD = this.Bn) && void 0 !== DD ? DD : new yv(nD, {
            refillRate: this._instance.config.session_recording.__mutationThrottlerRefillRate,
            bucketSize: this._instance.config.session_recording.__mutationThrottlerBucketSize,
            onBlockedNode: (DD, ED) => {
              const aD = `Too many mutations on node '${DD}'. Rate limiting. This could be due to SVG animations or something similar`;
              an.info(aD, {
                node: ED
              }), this.log("[SessionRecording] " + aD, "warn")
            },
            onDroppedAttributeMutations: DD => this.fe += DD,
            bytesRefillRate: this._instance.config.session_recording.__mutationBytesRefillRate,
            bytesBucketSize: this._instance.config.session_recording.__mutationBytesBucketSize,
            resyncIntervalMs: this.In,
            onDroppedOversizedMutation: DD => {
              0 === this.ve && this.log("[SessionRecording] Dropped an oversized DOM mutation to keep the recording playable. The recording will resync with a full snapshot.", "warn"), this.ve += 1, this.pe += DD
            },
            requestFullSnapshot: () => this.jt()
          });
          const sD = this.vn();
          if (this.se = nD(cD(cD({
              emit: DD => {
                this.onRRwebEmit(DD)
              },
              plugins: sD,
              errorHandler: (DD, ED) => "rrweb" === ED && (this.Me || (this.Me = !0, an.error("rrweb internal error - recording will continue but may be incomplete", DD)), !0)
            }, ED), {}, {
              recordAfter: "DOMContentLoaded"
            })), !this.se) return this.ke = !0, void an.error("rrweb failed to start - Loss of recording data is possible. Check the browser console for rrweb errors.");
          this.ke = !1, !0 === (null == aD ? void 0 : aD.captureJsonLd) && Em && (null == dc ? void 0 : dc.MutationObserver) && !this._n && (this._n = function(DD, ED, aD) {
            const cD = new WeakMap,
              mD = aD.getCaptureState || (() => !0);
            let kD = Hv;
            const TD = function(DD, ED) {
                const aD = ED.attributeFilter;
                return ED.maskAllElementAttributes || ED.maskAttributeFn || (null == aD ? void 0 : aD.length) && !aD.includes("id") ? qv : aD => {
                  const cD = DD.getElementById(aD);
                  return !!cD && "SCRIPT" !== cD.nodeName && (!ED.isRecordedElement || ED.isRecordedElement(cD)) && !dv(cD, ED.blockClass, ED.blockSelector)
                }
              }(DD, aD),
              vD = ED => {
                try {
                  const vD = mD();
                  if (!kD || !1 === vD || !ED.isConnected || ED.ownerDocument !== DD || function(DD, ED) {
                      return dv(DD, ED.blockClass, ED.blockSelector) || dv(DD, ED.maskTextClass, ED.maskTextSelector)
                    }(ED, aD)) return;
                  const nD = function(DD) {
                    let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : qv,
                      aD = arguments.length > 2 ? arguments[2] : void 0;
                    if (!DD || DD.length > Hv) return null;
                    try {
                      const cD = JSON.parse(DD),
                        mD = {
                          maskUrl: aD,
                          remainingNodes: 2048,
                          exceeded: !1
                        },
                        kD = sm(cD) ? cD.map((DD => gv(DD, ED, mD))) : gv(cD, ED, mD);
                      if (mD.exceeded || Cm(kD) || sm(kD) && (!kD.length || kD.some(Cm))) return null;
                      const TD = JSON.stringify(kD);
                      return TD.length > 2e4 ? null : [kD, TD]
                    } catch (DD) {
                      return null
                    }
                  }(ED.text, TD, aD.maskUrl);
                  if (!nD) return void cD.delete(ED);
                  const [sD, ID] = nD;
                  if (Cm(vD)) return void cD.set(ED, ID);
                  if (cD.get(ED) !== ID) {
                    if (ID.length > kD) return void(kD = 0);
                    aD.emit(sD) && (cD.set(ED, ID), kD -= ID.length)
                  }
                } catch (DD) {
                  return
                }
              };
            try {
              const aD = new ED((DD => {
                try {
                  if (!kD || !1 === mD()) return;
                  const ED = DD => {
                    for (const ED of Dn(DD)) vD(ED)
                  };
                  for (const aD of DD)
                    if ("childList" === aD.type) Zv(aD.target) && vD(aD.target), aD.addedNodes.forEach(ED);
                    else if ("characterData" === aD.type) {
                    const DD = aD.target.parentNode;
                    DD && Zv(DD) && vD(DD)
                  } else "attributes" === aD.type && Zv(aD.target) && vD(aD.target)
                } catch (DD) {
                  return
                }
              }));
              return aD.observe(DD, {
                attributes: !0,
                attributeFilter: ["type"],
                characterData: !0,
                childList: !0,
                subtree: !0
              }), {
                scan() {
                  let ED = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
                  kD && !1 !== mD() && Dn(DD.documentElement).forEach((DD => {
                    ED && cD.delete(DD), vD(DD)
                  }))
                },
                stop: () => aD.disconnect()
              }
            } catch (DD) {
              return {
                scan() {},
                stop() {}
              }
            }
          }(Em, dc.MutationObserver, {
            maskUrl: DD => this.mn(DD),
            attributeFilter: ED.attributeFilter,
            blockClass: ED.blockClass,
            blockSelector: ED.blockSelector,
            isRecordedElement: DD => nD.mirror.getId(DD) > 0,
            maskAllElementAttributes: ED.maskAllElementAttributes,
            maskAttributeFn: ED.maskAttributeFn,
            maskTextClass: ED.maskTextClass,
            maskTextSelector: ED.maskTextSelector,
            getCaptureState: () => {
              var DD;
              return !0 !== (null === (DD = this._instance.config.session_recording) || void 0 === DD ? void 0 : DD.captureJsonLd) || this.Y.urlBlocked || this.Y.isCurrentUrlBlocked() ? null : this.bn()
            },
            emit: DD => this.wn(DD)
          }), this.Y.isCurrentUrlBlocked() && this._n.scan()), this.le = Date.now(), this.de = Vm(this.de) ? this.de : "unknown", this.tryAddCustomEvent("$remote_config_received", this.ne), this.Vt("$session_options", {
            sessionRecordingOptions: ED,
            activePlugins: sD.map((DD => null == DD ? void 0 : DD.name))
          }), this.Vt("$posthog_config", {
            config: this._instance.config
          })
        }
        tryAddCustomEvent(DD, ED) {
          return this.Vt(DD, ED)
        }
      };
      mm.__PosthogExtensions__ = mm.__PosthogExtensions__ || {}, mm.__PosthogExtensions__.rrwebPlugins = {
        getRecordConsolePlugin: DD => ({
          name: "rrweb/console@1",
          observer: Oc,
          options: DD
        }),
        getRecordNetworkPlugin: DD => ({
          name: "rrweb/network@1",
          observer: Rk,
          options: DD
        })
      }, mm.__PosthogExtensions__.rrweb = {
        record: Jc,
        version: "v2",
        wasMaxDepthReached: () => Ea,
        resetMaxDepthState() {
          Ea = !1, Da = !1
        },
        getLastSnapshotCost: () => LD,
        getMutationCost: () => cD({}, lD),
        getDeferredStylesheetStats: () => cD({}, hD),
        getDiscardedDurationSamples: () => QD,
        getObserverInitFailures: () => pa.size ? Array.from(pa) : void 0,
        resetSnapshotCostState() {
          JD = 0, RD = 0, XD = 0, HD = 0, QD = 0, oD = {
            durationMs: 0,
            stylesheetMs: 0,
            nodeCount: 0,
            cssRuleCount: 0,
            nonDeferrableCssRuleCount: 0,
            deferredStylesheetCount: 0
          }, LD = null, xD = null, iD = [], zD = 0, fD = 0, lD = {
            slowestBatchMs: 0
          }, hD = {
            deferredCount: 0,
            failedCount: 0,
            abandonedCount: 0,
            totalMs: 0,
            slowestSliceMs: 0
          }
        }
      }, mm.__PosthogExtensions__.initSessionRecording = (DD, ED) => new Kn(DD, ED)
    }()
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);