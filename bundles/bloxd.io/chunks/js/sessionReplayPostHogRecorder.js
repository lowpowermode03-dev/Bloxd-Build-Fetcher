export const id = 72;
export const ids = [72];
export const modules = {
  43393: () => {
    ! function() {
      function ZZ(fZ) {
        return (ZZ = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ZZ) {
          return typeof ZZ
        } : function(ZZ) {
          return ZZ && "function" == typeof Symbol && ZZ.constructor === Symbol && ZZ !== Symbol.prototype ? "symbol" : typeof ZZ
        })(fZ)
      }

      function fZ(fZ, QZ, aZ) {
        return (QZ = function(fZ) {
          var QZ = function(fZ) {
            if ("object" != ZZ(fZ) || !fZ) return fZ;
            var QZ = fZ[Symbol.toPrimitive];
            if (void 0 !== QZ) {
              var aZ = QZ.call(fZ, "string");
              if ("object" != ZZ(aZ)) return aZ;
              throw new TypeError("@@toPrimitive must return a primitive value.")
            }
            return String(fZ)
          }(fZ);
          return "symbol" == ZZ(QZ) ? QZ : QZ + ""
        }(QZ)) in fZ ? Object.defineProperty(fZ, QZ, {
          value: aZ,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : fZ[QZ] = aZ, fZ
      }

      function QZ(ZZ, fZ) {
        var QZ = Object.keys(ZZ);
        if (Object.getOwnPropertySymbols) {
          var aZ = Object.getOwnPropertySymbols(ZZ);
          fZ && (aZ = aZ.filter((function(fZ) {
            return Object.getOwnPropertyDescriptor(ZZ, fZ).enumerable
          }))), QZ.push.apply(QZ, aZ)
        }
        return QZ
      }

      function aZ(ZZ) {
        for (var aZ = 1; arguments.length > aZ; aZ++) {
          var sZ = null != arguments[aZ] ? arguments[aZ] : {};
          aZ % 2 ? QZ(Object(sZ), !0).forEach((function(QZ) {
            fZ(ZZ, QZ, sZ[QZ])
          })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ZZ, Object.getOwnPropertyDescriptors(sZ)) : QZ(Object(sZ)).forEach((function(fZ) {
            Object.defineProperty(ZZ, fZ, Object.getOwnPropertyDescriptor(sZ, fZ))
          }))
        }
        return ZZ
      }

      function sZ(ZZ, fZ, QZ, aZ, sZ, GZ, pZ) {
        try {
          var yZ = ZZ[GZ](pZ),
            rZ = yZ.value
        } catch (ZZ) {
          return void QZ(ZZ)
        }
        yZ.done ? fZ(rZ) : Promise.resolve(rZ).then(aZ, sZ)
      }

      function GZ(ZZ) {
        return function() {
          var fZ = this,
            QZ = arguments;
          return new Promise((function(aZ, GZ) {
            var pZ = ZZ.apply(fZ, QZ);

            function yZ(ZZ) {
              sZ(pZ, aZ, GZ, yZ, rZ, "next", ZZ)
            }

            function rZ(ZZ) {
              sZ(pZ, aZ, GZ, yZ, rZ, "throw", ZZ)
            }
            yZ(void 0)
          }))
        }
      }
      const pZ = ["type"];
      var yZ = function(ZZ) {
          return ZZ[ZZ.DomContentLoaded = 0] = "DomContentLoaded", ZZ[ZZ.Load = 1] = "Load", ZZ[ZZ.FullSnapshot = 2] = "FullSnapshot", ZZ[ZZ.IncrementalSnapshot = 3] = "IncrementalSnapshot", ZZ[ZZ.Meta = 4] = "Meta", ZZ[ZZ.Custom = 5] = "Custom", ZZ[ZZ.Plugin = 6] = "Plugin", ZZ
        }({}),
        rZ = function(ZZ) {
          return ZZ[ZZ.Mutation = 0] = "Mutation", ZZ[ZZ.MouseMove = 1] = "MouseMove", ZZ[ZZ.MouseInteraction = 2] = "MouseInteraction", ZZ[ZZ.Scroll = 3] = "Scroll", ZZ[ZZ.ViewportResize = 4] = "ViewportResize", ZZ[ZZ.Input = 5] = "Input", ZZ[ZZ.TouchMove = 6] = "TouchMove", ZZ[ZZ.MediaInteraction = 7] = "MediaInteraction", ZZ[ZZ.StyleSheetRule = 8] = "StyleSheetRule", ZZ[ZZ.CanvasMutation = 9] = "CanvasMutation", ZZ[ZZ.Font = 10] = "Font", ZZ[ZZ.Log = 11] = "Log", ZZ[ZZ.Drag = 12] = "Drag", ZZ[ZZ.StyleDeclaration = 13] = "StyleDeclaration", ZZ[ZZ.Selection = 14] = "Selection", ZZ[ZZ.AdoptedStyleSheet = 15] = "AdoptedStyleSheet", ZZ[ZZ.CustomElement = 16] = "CustomElement", ZZ
        }({}),
        NZ = function(ZZ) {
          return ZZ[ZZ.MouseUp = 0] = "MouseUp", ZZ[ZZ.MouseDown = 1] = "MouseDown", ZZ[ZZ.Click = 2] = "Click", ZZ[ZZ.ContextMenu = 3] = "ContextMenu", ZZ[ZZ.DblClick = 4] = "DblClick", ZZ[ZZ.Focus = 5] = "Focus", ZZ[ZZ.Blur = 6] = "Blur", ZZ[ZZ.TouchStart = 7] = "TouchStart", ZZ[ZZ.TouchMove_Departed = 8] = "TouchMove_Departed", ZZ[ZZ.TouchEnd = 9] = "TouchEnd", ZZ[ZZ.TouchCancel = 10] = "TouchCancel", ZZ
        }({}),
        gZ = function(ZZ) {
          return ZZ[ZZ.Mouse = 0] = "Mouse", ZZ[ZZ.Pen = 1] = "Pen", ZZ[ZZ.Touch = 2] = "Touch", ZZ
        }({}),
        IZ = function(ZZ) {
          return ZZ[ZZ["2D"] = 0] = "2D", ZZ[ZZ.WebGL = 1] = "WebGL", ZZ[ZZ.WebGL2 = 2] = "WebGL2", ZZ
        }({}),
        CZ = function(ZZ) {
          return ZZ[ZZ.Play = 0] = "Play", ZZ[ZZ.Pause = 1] = "Pause", ZZ[ZZ.Seeked = 2] = "Seeked", ZZ[ZZ.VolumeChange = 3] = "VolumeChange", ZZ[ZZ.RateChange = 4] = "RateChange", ZZ
        }({}),
        KZ = function(ZZ) {
          return ZZ[ZZ.Document = 0] = "Document", ZZ[ZZ.DocumentType = 1] = "DocumentType", ZZ[ZZ.Element = 2] = "Element", ZZ[ZZ.Text = 3] = "Text", ZZ[ZZ.CDATA = 4] = "CDATA", ZZ[ZZ.Comment = 5] = "Comment", ZZ
        }({});

      function vZ(ZZ, fZ) {
        return -1 !== ZZ.indexOf(fZ)
      }
      "Mobile".toLowerCase(), "Tablet".toLowerCase(), new RegExp("Xbox", "i"), new RegExp("Nintendo", "i"), new RegExp("PlayStation", "i"), new RegExp("Windows", "i"), Date, Date, new RegExp(/[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi.source, "i");
      var uZ = /[a-z][a-z0-9+.-]{0,63}:\/\//i;
      new RegExp(`^${uZ.source}`, "i"), new RegExp(uZ.source, "gi"), "0".repeat(32), "0".repeat(16);
      var qZ = {
          Node: ["childNodes", "parentNode", "parentElement", "textContent"],
          ShadowRoot: ["host", "styleSheets"],
          Element: ["shadowRoot"],
          MutationObserver: []
        },
        zZ = {
          Node: ["contains", "getRootNode"],
          ShadowRoot: ["getSelection"],
          Element: ["querySelector", "querySelectorAll"],
          MutationObserver: ["constructor"]
        },
        hZ = {};

      function oZ(ZZ) {
        if (hZ[ZZ]) return hZ[ZZ];
        const fZ = function(ZZ) {
            var fZ, QZ;
            const aZ = null === (fZ = globalThis) || void 0 === fZ || null === (fZ = fZ.Zone) || void 0 === fZ || null === (QZ = fZ.__symbol__) || void 0 === QZ ? void 0 : QZ.call(fZ, ZZ);
            return aZ && globalThis[aZ] ? globalThis[aZ] : void 0
          }(ZZ) || globalThis[ZZ],
          QZ = fZ.prototype,
          aZ = ZZ in qZ ? qZ[ZZ] : void 0,
          sZ = Boolean(aZ && aZ.every((ZZ => {
            var fZ;
            return Boolean(null === (fZ = Object.getOwnPropertyDescriptor(QZ, ZZ)) || void 0 === fZ || null === (fZ = fZ.get) || void 0 === fZ ? void 0 : fZ.toString().includes("[native code]"))
          }))),
          GZ = ZZ in zZ ? zZ[ZZ] : void 0,
          pZ = Boolean(GZ && GZ.every((ZZ => {
            var fZ;
            return "function" == typeof QZ[ZZ] && (null === (fZ = QZ[ZZ]) || void 0 === fZ ? void 0 : fZ.toString().includes("[native code]"))
          })));
        if (sZ && pZ) return hZ[ZZ] = fZ.prototype, fZ.prototype;
        const yZ = document.createElement("iframe");
        yZ.style.display = "none";
        let rZ = !1;
        try {
          document.body.appendChild(yZ);
          const aZ = yZ.contentWindow;
          if (!aZ) return fZ.prototype;
          const sZ = aZ[ZZ].prototype;
          return sZ ? (vZ(NZ = navigator.userAgent, "AppleWebKit") && !vZ(NZ, "Chrome") && (yZ.classList.add("rr-block", "ph-no-capture"), yZ.setAttribute("__rrwebUntaintedPrototype", ZZ), rZ = !0), hZ[ZZ] = sZ) : QZ
        } catch (ZZ) {
          return QZ
        } finally {
          !rZ && yZ.parentNode && document.body.removeChild(yZ)
        }
        var NZ
      }
      var nZ = Object.create(null);

      function JZ(ZZ, fZ, QZ) {
        var aZ;
        const sZ = nZ[ZZ],
          GZ = sZ[QZ];
        if (GZ) return GZ.call(fZ);
        const pZ = oZ(ZZ),
          yZ = null === (aZ = Object.getOwnPropertyDescriptor(pZ, QZ)) || void 0 === aZ ? void 0 : aZ.get;
        return yZ ? (sZ[QZ] = yZ, yZ.call(fZ)) : fZ[QZ]
      }
      nZ.Node = Object.create(null), nZ.ShadowRoot = Object.create(null), nZ.MutationObserver = Object.create(null), nZ.Element = Object.create(null);
      var cZ, bZ = {};

      function AZ(ZZ, fZ, QZ) {
        const aZ = `${ZZ}.${String(QZ)}`;
        if (bZ[aZ]) return bZ[aZ].bind(fZ);
        const sZ = oZ(ZZ)[QZ];
        return "function" != typeof sZ ? fZ[QZ] : (bZ[aZ] = sZ, sZ.bind(fZ))
      }

      function WZ() {
        return oZ("MutationObserver").constructor
      }

      function SZ(ZZ, fZ, QZ) {
        try {
          if (!(fZ in ZZ)) return () => {};
          const aZ = ZZ[fZ],
            sZ = {
              next: aZ
            },
            GZ = QZ((function() {
              for (var ZZ = arguments.length, fZ = new Array(ZZ), QZ = 0; QZ < ZZ; QZ++) fZ[QZ] = arguments[QZ];
              return sZ.next.apply(this, fZ)
            }));
          return "function" == typeof GZ && (GZ.prototype = GZ.prototype || {}, Object.defineProperties(GZ, {
            __rrweb_original__: {
              enumerable: !1,
              value: aZ
            },
            __rrweb_layer__: {
              enumerable: !1,
              value: sZ
            }
          })), ZZ[fZ] = GZ, () => {
            if (ZZ[fZ] === GZ) return void(ZZ[fZ] = sZ.next);
            const QZ = ZZ => {
              var fZ;
              return "function" == typeof ZZ ? null !== (fZ = ZZ.__rrweb_layer__) && void 0 !== fZ ? fZ : ZZ.__posthog_layer__ : void 0
            };
            let aZ = ZZ[fZ],
              pZ = QZ(aZ);
            for (; pZ;) {
              if (pZ.next === GZ) return void(pZ.next = sZ.next);
              aZ = pZ.next, pZ = QZ(aZ)
            }
          }
        } catch (ZZ) {
          return () => {}
        }
      }
      var LZ = {
        childNodes: ZZ => JZ("Node", ZZ, "childNodes"),
        parentNode: ZZ => JZ("Node", ZZ, "parentNode"),
        parentElement: ZZ => JZ("Node", ZZ, "parentElement"),
        textContent: ZZ => JZ("Node", ZZ, "textContent"),
        isConnected(ZZ) {
          if (void 0 === cZ) {
            var fZ;
            const ZZ = null === (fZ = Object.getOwnPropertyDescriptor(oZ("Node"), "isConnected")) || void 0 === fZ ? void 0 : fZ.get;
            cZ = (null == ZZ ? void 0 : ZZ.toString().includes("[native code]")) ? ZZ : null
          }
          return null == cZ ? void 0 : cZ.call(ZZ)
        },
        contains: (ZZ, fZ) => AZ("Node", ZZ, "contains")(fZ),
        getRootNode: ZZ => AZ("Node", ZZ, "getRootNode")(),
        host: ZZ => ZZ && "host" in ZZ ? JZ("ShadowRoot", ZZ, "host") : null,
        styleSheets: ZZ => ZZ.styleSheets,
        shadowRoot: ZZ => ZZ && "shadowRoot" in ZZ ? JZ("Element", ZZ, "shadowRoot") : null,
        querySelector: (ZZ, fZ) => AZ("Element", ZZ, "querySelector")(fZ),
        querySelectorAll: (ZZ, fZ) => AZ("Element", ZZ, "querySelectorAll")(fZ),
        mutationObserver: WZ,
        patch: SZ
      };

      function eZ() {
        try {
          if ("undefined" != typeof performance && performance.now) return performance.now()
        } catch (ZZ) {}
        return Date.now()
      }
      var MZ = 0,
        XZ = 0;

      function dZ() {
        MZ += 1
      }

      function EZ() {
        return MZ
      }

      function tZ(ZZ, fZ) {
        return (fZ !== MZ || ZZ > 6e4) && (XZ += 1, !0)
      }
      var iZ = 0,
        HZ = 0,
        PZ = 0,
        UZ = {
          durationMs: 0,
          stylesheetMs: 0,
          nodeCount: 0,
          cssRuleCount: 0,
          nonDeferrableCssRuleCount: 0,
          deferredStylesheetCount: 0
        },
        kZ = null,
        VZ = null,
        DZ = [],
        YZ = 0,
        OZ = 0,
        FZ = {
          slowestBatchMs: 0
        },
        TZ = {
          deferredCount: 0,
          failedCount: 0,
          abandonedCount: 0,
          totalMs: 0,
          slowestSliceMs: 0
        };

      function RZ(ZZ) {
        var fZ;
        (iZ += 1) > 1 || (UZ = {
          durationMs: 0,
          stylesheetMs: 0,
          nodeCount: 0,
          cssRuleCount: 0,
          nonDeferrableCssRuleCount: 0,
          deferredStylesheetCount: 0
        }, DZ = [], YZ = 0, VZ = (fZ = ZZ) && fZ > 0 ? fZ : null, HZ = eZ(), PZ = MZ)
      }

      function mZ() {
        return 0 === iZ ? kZ || {
          durationMs: 0,
          stylesheetMs: 0,
          nodeCount: 0,
          cssRuleCount: 0,
          nonDeferrableCssRuleCount: 0,
          deferredStylesheetCount: 0
        } : (iZ -= 1) > 0 ? UZ : (UZ.durationMs = eZ() - HZ, UZ.deferredStylesheetCount = YZ, TZ.deferredCount += YZ, VZ = null, tZ(UZ.durationMs, PZ) ? UZ : kZ = UZ)
      }

      function lZ(ZZ, fZ, QZ) {
        let aZ = ZZ.length;
        if (QZ >= 32) return aZ;
        for (let sZ = 0; ZZ.length > sZ; sZ++) {
          const GZ = ZZ[sZ];
          try {
            const ZZ = GZ.cssRules;
            if (ZZ && ZZ.length) aZ += lZ(ZZ, fZ, QZ + 1);
            else if (fZ && GZ.styleSheet) {
              const ZZ = GZ.styleSheet;
              if (!fZ.has(ZZ)) {
                fZ.add(ZZ);
                const sZ = ZZ.rules || ZZ.cssRules;
                sZ && (aZ += lZ(sZ, fZ, QZ + 1))
              }
            }
          } catch (ZZ) {}
        }
        return aZ
      }

      function xZ(ZZ) {
        if (0 === iZ) return;
        const fZ = lZ(ZZ, null, 0);
        UZ.cssRuleCount += fZ, OZ > 0 && (UZ.nonDeferrableCssRuleCount += fZ)
      }

      function wZ(ZZ) {
        OZ += 1;
        try {
          return ZZ()
        } finally {
          OZ -= 1
        }
      }

      function jZ(ZZ) {
        iZ > 0 && (UZ.stylesheetMs += ZZ)
      }

      function BZ(ZZ) {
        if (0 === iZ || null === VZ) return !1;
        const fZ = UZ.cssRuleCount - UZ.nonDeferrableCssRuleCount;
        return fZ >= VZ || fZ + function(ZZ) {
          try {
            const fZ = ZZ && (ZZ.rules || ZZ.cssRules);
            if (!fZ) return 0;
            const QZ = new WeakSet;
            return QZ.add(ZZ), lZ(fZ, QZ, 0)
          } catch (ZZ) {
            return 0
          }
        }(ZZ) > VZ
      }

      function Zf() {
        const ZZ = DZ;
        return DZ = [], ZZ
      }

      function ff() {
        TZ.failedCount += 1
      }

      function Qf(ZZ) {
        ZZ > 0 && (TZ.abandonedCount += ZZ)
      }

      function af(ZZ) {
        return af = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ZZ) {
          return typeof ZZ
        } : function(ZZ) {
          return ZZ && "function" == typeof Symbol && ZZ.constructor === Symbol && ZZ !== Symbol.prototype ? "symbol" : typeof ZZ
        }, af(ZZ)
      }

      function sf(ZZ, fZ, QZ) {
        return (fZ = function(ZZ) {
          var fZ = function(ZZ) {
            if ("object" != af(ZZ) || !ZZ) return ZZ;
            var fZ = ZZ[Symbol.toPrimitive];
            if (void 0 !== fZ) {
              var QZ = fZ.call(ZZ, "string");
              if ("object" != af(QZ)) return QZ;
              throw new TypeError("@@toPrimitive must return a primitive value.")
            }
            return String(ZZ)
          }(ZZ);
          return "symbol" == af(fZ) ? fZ : fZ + ""
        }(fZ)) in ZZ ? Object.defineProperty(ZZ, fZ, {
          value: QZ,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : ZZ[fZ] = QZ, ZZ
      }

      function Gf(ZZ) {
        return ZZ.nodeType === ZZ.ELEMENT_NODE
      }

      function pf(ZZ) {
        const fZ = ZZ && "host" in ZZ && "mode" in ZZ && LZ.host(ZZ) || null;
        return Boolean(fZ && "shadowRoot" in fZ && LZ.shadowRoot(fZ) === ZZ)
      }

      function yf(ZZ) {
        return "[object ShadowRoot]" === {}.toString.call(ZZ)
      }

      function rf(ZZ) {
        return ZZ.includes(" background-clip: text;") && !ZZ.includes(" -webkit-background-clip: text;") && (ZZ = ZZ.replace(/\sbackground-clip:\s*text;/g, " -webkit-background-clip: text; background-clip: text;")), ZZ
      }

      function Nf(ZZ) {
        const {
          cssText: fZ
        } = ZZ;
        if (3 > fZ.split('"').length) return fZ;
        const QZ = ["@import", `url(${JSON.stringify(ZZ.href)})`];
        return "" === ZZ.layerName ? QZ.push("layer") : ZZ.layerName && QZ.push(`layer(${ZZ.layerName})`), ZZ.supportsText && QZ.push(`supports(${ZZ.supportsText})`), ZZ.media.length && QZ.push(ZZ.media.mediaText), QZ.join(" ") + ";"
      }
      var gf = 0;

      function If(ZZ) {
        const fZ = 0 === gf,
          QZ = fZ ? eZ() : 0;
        gf += 1;
        try {
          const fZ = ZZ.rules || ZZ.cssRules;
          if (!fZ) return null;
          xZ(fZ);
          let QZ = ZZ.href;
          return !QZ && ZZ.ownerNode && (QZ = ZZ.ownerNode.baseURI), rf(Array.from(fZ, (ZZ => Cf(ZZ, QZ))).join(""))
        } catch (ZZ) {
          return null
        } finally {
          gf -= 1, fZ && jZ(eZ() - QZ)
        }
      }

      function Cf(ZZ, fZ) {
        if (vf(ZZ)) {
          let fZ;
          try {
            fZ = If(ZZ.styleSheet) || Nf(ZZ)
          } catch (QZ) {
            fZ = ZZ.cssText
          }
          try {
            var QZ;
            if (fZ && (null === (QZ = ZZ.styleSheet) || void 0 === QZ ? void 0 : QZ.href)) return Xf(fZ, ZZ.styleSheet.href)
          } catch (ZZ) {}
          return fZ
        } {
          let QZ = ZZ.cssText;
          return uf(ZZ) && ZZ.selectorText.includes(":") && (QZ = Kf(QZ)), fZ ? Xf(QZ, fZ) : QZ
        }
      }

      function Kf(ZZ) {
        return ZZ.replace(/(\[(?:[\w-]+)[^\\])(:(?:[\w-]+)\])/gm, "$1\\$2")
      }

      function vf(ZZ) {
        return "styleSheet" in ZZ
      }

      function uf(ZZ) {
        return "selectorText" in ZZ
      }
      var qf = /^-?[A-Za-z_][\w-]*$/,
        zf = /^-?[A-Za-z_][\w-]*(\.-?[A-Za-z_][\w-]*)*$/;
      var hf = class {
        constructor() {
          sf(this, "idNodeMap", new Map), sf(this, "nodeMetaMap", new WeakMap)
        }
        getId(ZZ) {
          var fZ, QZ;
          return ZZ && null !== (fZ = null === (QZ = this.getMeta(ZZ)) || void 0 === QZ ? void 0 : QZ.id) && void 0 !== fZ ? fZ : -1
        }
        getNode(ZZ) {
          return this.idNodeMap.get(ZZ) || null
        }
        getIds() {
          return Array.from(this.idNodeMap.keys())
        }
        getMeta(ZZ) {
          return this.nodeMetaMap.get(ZZ) || null
        }
        removeNodeFromMap(ZZ) {
          const fZ = this.getId(ZZ);
          if (this.idNodeMap.delete(fZ), ZZ.childNodes && ZZ.childNodes.forEach((ZZ => this.removeNodeFromMap(ZZ))), Gf(ZZ)) {
            const fZ = LZ.shadowRoot(ZZ);
            fZ && this.removeNodeFromMap(fZ), "IFRAME" === ZZ.nodeName && ZZ.contentDocument && this.removeNodeFromMap(ZZ.contentDocument)
          }
        }
        has(ZZ) {
          return this.idNodeMap.has(ZZ)
        }
        hasNode(ZZ) {
          return this.nodeMetaMap.has(ZZ)
        }
        add(ZZ, fZ) {
          this.idNodeMap.set(fZ.id, ZZ), this.nodeMetaMap.set(ZZ, fZ)
        }
        replace(ZZ, fZ) {
          const QZ = this.getNode(ZZ);
          if (QZ) {
            const ZZ = this.nodeMetaMap.get(QZ);
            ZZ && this.nodeMetaMap.set(fZ, ZZ)
          }
          this.idNodeMap.set(ZZ, fZ)
        }
        reset() {
          this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
        }
      };

      function of(ZZ) {
        let {
          element: fZ,
          maskInputOptions: QZ,
          tagName: aZ,
          type: sZ,
          value: GZ,
          maskInputFn: pZ
        } = ZZ, yZ = GZ || "";
        const rZ = sZ && nf(sZ);
        return (QZ[aZ.toLowerCase()] || rZ && QZ[rZ]) && (yZ = pZ ? pZ(yZ, fZ) : "*".repeat(yZ.length)), yZ
      }

      function nf(ZZ) {
        return ZZ.toLowerCase()
      }
      var Jf = new Set(["rr_width", "rr_height", "rr_left", "rr_top", "rr_position", "rr_transform", "rr_display", "rr_scrollleft", "rr_scrolltop", "rr_mediastate", "rr_open_mode"]);

      function bf(ZZ) {
        let {
          element: fZ,
          name: QZ,
          value: aZ,
          maskAllElementAttributes: sZ,
          maskAttributeFn: GZ,
          isGenerated: pZ = !1
        } = ZZ;
        return aZ ? sZ ? pZ && Jf.has(nf(QZ)) ? aZ : "*".repeat(aZ.length) : GZ ? GZ(QZ, aZ, fZ) : aZ : aZ
      }
      var Af = "__rrweb_original__";

      function Wf(ZZ) {
        try {
          const fZ = ZZ.type;
          return ZZ.hasAttribute("data-rr-is-password") ? "password" : fZ ? nf(fZ) : null
        } catch (ZZ) {
          return null
        }
      }
      var Sf = /url\((?:(')([^']*)'|(")(.*?)"|([^)]*))\)/gm,
        Lf = /^(?:[a-z+]+:)?\/\//i,
        ef = /^www\..*/i,
        Mf = /^(data:)([^,]*),(.*)/i;

      function Xf(ZZ, fZ) {
        return (ZZ || "").replace(Sf, ((ZZ, QZ, aZ, sZ, GZ, pZ) => {
          const yZ = aZ || GZ || pZ,
            rZ = QZ || sZ || "";
          if (!yZ) return ZZ;
          if (Lf.test(yZ) || ef.test(yZ)) return `url(${rZ}${yZ}${rZ})`;
          if (Mf.test(yZ)) return `url(${rZ}${yZ}${rZ})`;
          if ("/" === yZ[0]) return `url(${rZ}${function(ZZ){let fZ="";return fZ=ZZ.indexOf("//")>-1?ZZ.split("/").slice(0,3).join("/"):ZZ.split("/")[0],fZ=fZ.split("?")[0],fZ}(fZ)+yZ}${rZ})`;
          const NZ = fZ.split("/"),
            gZ = yZ.split("/");
          NZ.pop();
          for (const fZ of gZ) "." !== fZ && (".." === fZ ? NZ.pop() : NZ.push(fZ));
          return `url(${rZ}${NZ.join("/")}${rZ})`
        }))
      }
      var df, Ef, tf = new Map,
        Hf = 1,
        Pf = new RegExp("[^a-z0-9-_:]");

      function Uf() {
        return Hf++
      }
      var kf = !1,
        Vf = /^[^ \t\n\r\u000c]+/,
        Df = /^[, \t\n\r\u000c]+/,
        Yf = new WeakMap;

      function Of(ZZ, fZ) {
        return fZ && "" !== fZ.trim() ? Ff(ZZ, fZ) : fZ
      }

      function Ff(ZZ, fZ) {
        let QZ = Yf.get(ZZ);
        if (QZ || (QZ = ZZ.createElement("a"), Yf.set(ZZ, QZ)), fZ) {
          if (fZ.startsWith("blob:") || fZ.startsWith("data:")) return fZ
        } else fZ = "";
        return QZ.setAttribute("href", fZ), QZ.href
      }

      function Tf(ZZ, fZ) {
        return (null == fZ ? void 0 : fZ.maxBase64ImageLength) ? function(ZZ, fZ) {
          return fZ && ZZ.length > fZ ? "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPgogIDxkZWZzPgogICAgPHBhdHRlcm4gaWQ9InN0cmlwZXMiIHBhdHRlcm5Vbml0cz0idXNlclNwYWNlT25Vc2UiIHdpZHRoPSIxNiIgaGVpZ2h0PSIxNiI+CiAgICAgIDxyZWN0IHdpZHRoPSIxNiIgaGVpZ2h0PSIxNiIgZmlsbD0iYmxhY2siLz4KICAgICAgPHBhdGggZD0iTTggMEgxNkwwIDE2VjhMOCAwWiIgZmlsbD0iIzJEMkQyRCIvPgogICAgICA8cGF0aCBkPSJNMTYgOFYxNkg4TDE2IDhaIiBmaWxsPSIjMkQyRDJEIi8+CiAgICA8L3BhdHRlcm4+CiAgPC9kZWZzPgogIDxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjc3RyaXBlcykiLz4KPC9zdmc+Cg==" : ZZ
        }(ZZ, fZ.maxBase64ImageLength) : ZZ
      }

      function Rf(ZZ, fZ, QZ, aZ, sZ, GZ) {
        if (!aZ) return aZ;
        if ("src" === QZ || "href" === QZ && ("use" !== fZ || "#" !== aZ[0])) {
          if ("link" === fZ && sZ) {
            var pZ;
            const ZZ = null === (pZ = sZ.sheet) || void 0 === pZ ? void 0 : pZ.href;
            if (ZZ) return ZZ
          }
          const QZ = Of(ZZ, aZ);
          if (QZ.startsWith("data:")) {
            if ("img" === fZ && sZ) {
              let ZZ = QZ;
              return ((null == GZ ? void 0 : GZ.type) || void 0 !== (null == GZ ? void 0 : GZ.quality)) && (ZZ = function(ZZ, fZ, QZ, aZ) {
                if (1e5 > fZ.length) return fZ;
                if (!ZZ.complete || 0 === ZZ.naturalWidth) return fZ;
                if (ZZ.naturalWidth > 4096 || ZZ.naturalHeight > 4096) return fZ;
                const sZ = tf.get(fZ);
                if (sZ && sZ.type === QZ && sZ.quality === aZ) return sZ.result;
                try {
                  const sZ = document.createElement("canvas");
                  sZ.width = ZZ.naturalWidth, sZ.height = ZZ.naturalHeight;
                  const GZ = sZ.getContext("2d");
                  if (!GZ) return fZ;
                  GZ.drawImage(ZZ, 0, 0);
                  const pZ = sZ.toDataURL(QZ || "image/webp", null != aZ ? aZ : .4),
                    yZ = fZ.length > pZ.length ? pZ : fZ;
                  if (tf.size >= 10) {
                    const ZZ = tf.keys().next().value;
                    void 0 !== ZZ && tf.delete(ZZ)
                  }
                  return tf.set(fZ, {
                    type: QZ,
                    quality: aZ,
                    result: yZ
                  }), yZ
                } catch (ZZ) {
                  return fZ
                }
              }(sZ, QZ, GZ.type, GZ.quality)), Tf(ZZ, GZ)
            }
            if ("image" === fZ) return Tf(QZ, GZ)
          }
          return QZ
        }
        if ("xlink:href" === QZ && "#" !== aZ[0]) {
          const QZ = Of(ZZ, aZ);
          return "image" === fZ && QZ.startsWith("data:") ? Tf(QZ, GZ) : QZ
        }
        return "background" !== QZ || "table" !== fZ && "td" !== fZ && "th" !== fZ ? "srcset" === QZ ? function(ZZ, fZ) {
          if ("" === fZ.trim()) return fZ;
          let QZ = 0;

          function aZ(ZZ) {
            let aZ;
            const sZ = ZZ.exec(fZ.substring(QZ));
            return sZ ? (aZ = sZ[0], QZ += aZ.length, aZ) : ""
          }
          const sZ = [];
          for (; aZ(Df), fZ.length > QZ;) {
            let GZ = aZ(Vf);
            if ("," === GZ.slice(-1)) GZ = Of(ZZ, GZ.substring(0, GZ.length - 1)), sZ.push(GZ);
            else {
              let aZ = "";
              GZ = Of(ZZ, GZ);
              let pZ = !1;
              for (;;) {
                const ZZ = fZ.charAt(QZ);
                if ("" === ZZ) {
                  sZ.push((GZ + aZ).trim());
                  break
                }
                if (pZ) ")" === ZZ && (pZ = !1);
                else {
                  if ("," === ZZ) {
                    QZ += 1, sZ.push((GZ + aZ).trim());
                    break
                  }
                  "(" === ZZ && (pZ = !0)
                }
                aZ += ZZ, QZ += 1
              }
            }
          }
          return sZ.join(", ")
        }(ZZ, aZ) : "style" === QZ ? Xf(aZ, Ff(ZZ)) : "object" === fZ && "data" === QZ ? Of(ZZ, aZ) : aZ : Of(ZZ, aZ)
      }

      function mf(ZZ, fZ, QZ) {
        return ("video" === ZZ || "audio" === ZZ) && "autoplay" === nf(fZ)
      }

      function lf(ZZ) {
        return "string" == typeof ZZ && nf(ZZ).split(/\s+/).includes("stylesheet")
      }

      function xf(ZZ, fZ, QZ) {
        if (!ZZ) return !1;
        if (ZZ.nodeType !== ZZ.ELEMENT_NODE) return !!QZ && xf(LZ.parentNode(ZZ), fZ, QZ);
        for (let aZ = ZZ.classList.length; aZ--;)
          if (fZ.test(ZZ.classList[aZ])) return !0;
        return !!QZ && xf(LZ.parentNode(ZZ), fZ, QZ)
      }

      function wf(ZZ, fZ, QZ, aZ) {
        let sZ;
        if (Gf(ZZ)) {
          if (sZ = ZZ, !LZ.childNodes(sZ).length) return !1
        } else {
          if (null === LZ.parentElement(ZZ)) return !1;
          sZ = LZ.parentElement(ZZ)
        }
        try {
          if ("string" == typeof fZ) {
            if (aZ) {
              if (sZ.closest(`.${fZ}`)) return !0
            } else if (sZ.classList.contains(fZ)) return !0
          } else if (xf(sZ, fZ, aZ)) return !0;
          if (QZ)
            if (aZ) {
              if (sZ.closest(QZ)) return !0
            } else if (sZ.matches(QZ)) return !0
        } catch (ZZ) {}
        return !1
      }

      function jf(ZZ, fZ, QZ) {
        const aZ = ZZ.removeEventListener;
        "function" == typeof aZ && aZ.call(ZZ, fZ, QZ)
      }
      var Bf = new Map;

      function ZQ(ZZ, fZ) {
        return Array.from(ZZ.styleSheets).find((ZZ => ZZ.href === fZ))
      }

      function fQ(ZZ) {
        return null == ZZ ? "" : ZZ.toLowerCase()
      }
      var QQ = !1,
        aQ = !1;

      function sQ(ZZ, fZ) {
        const {
          doc: QZ,
          mirror: aZ,
          blockClass: sZ,
          blockSelector: GZ,
          maskTextClass: pZ,
          maskTextSelector: yZ,
          skipChild: rZ = !1,
          inlineStylesheet: NZ = !0,
          maskInputOptions: gZ = {},
          maskTextFn: IZ,
          maskInputFn: CZ,
          maskAllElementAttributes: vZ = !1,
          maskAttributeFn: uZ,
          slimDOMOptions: qZ,
          dataURLOptions: zZ = {},
          inlineImages: hZ = !1,
          recordCanvas: oZ = !1,
          canvasMaskingConfigured: nZ,
          onSerialize: JZ,
          onIframeLoad: cZ,
          iframeLoadTimeout: bZ = 5e3,
          onIframeListenerRegistered: AZ,
          onStylesheetLoad: WZ,
          stylesheetLoadTimeout: SZ = 5e3,
          keepIframeSrcFn: eZ = () => !1,
          newlyAddedElement: MZ = !1,
          depth: XZ = 0,
          maxDepth: dZ = 50
        } = fZ;
        let {
          needsMask: EZ
        } = fZ, {
          preserveWhiteSpace: tZ = !0
        } = fZ;
        if (XZ >= dZ) return aQ = !0, QQ || (QQ = !0, console.warn(`[rrweb-snapshot] DOM tree depth exceeded max depth of ${dZ}. Children beyond this depth will not be recorded. This may indicate deeply nested DOM structures.`)), null;
        EZ || (EZ = wf(ZZ, pZ, yZ, void 0 === EZ)), iZ > 0 && (UZ.nodeCount += 1);
        const HZ = function(ZZ, fZ) {
          const {
            doc: QZ,
            mirror: aZ,
            blockClass: sZ,
            blockSelector: GZ,
            needsMask: pZ,
            inlineStylesheet: yZ,
            maskInputOptions: rZ = {},
            maskTextFn: NZ,
            maskInputFn: gZ,
            maskAllElementAttributes: IZ = !1,
            maskAttributeFn: CZ,
            dataURLOptions: vZ = {},
            inlineImages: uZ,
            recordCanvas: qZ,
            canvasMaskingConfigured: zZ,
            keepIframeSrcFn: hZ,
            newlyAddedElement: oZ = !1
          } = fZ, nZ = function(ZZ, fZ) {
            if (!fZ.hasNode(ZZ)) return;
            const QZ = fZ.getId(ZZ);
            return 1 === QZ ? void 0 : QZ
          }(QZ, aZ);
          switch (ZZ.nodeType) {
            case ZZ.DOCUMENT_NODE:
              return "CSS1Compat" !== ZZ.compatMode ? {
                type: KZ.Document,
                childNodes: [],
                compatMode: ZZ.compatMode
              } : {
                type: KZ.Document,
                childNodes: []
              };
            case ZZ.DOCUMENT_TYPE_NODE:
              return {
                type: KZ.DocumentType, name: ZZ.name, publicId: ZZ.publicId, systemId: ZZ.systemId, rootId: nZ
              };
            case ZZ.ELEMENT_NODE:
              return function(ZZ, fZ) {
                const {
                  doc: QZ,
                  blockClass: aZ,
                  blockSelector: sZ,
                  inlineStylesheet: GZ,
                  maskInputOptions: pZ = {},
                  maskInputFn: yZ,
                  maskAllElementAttributes: rZ = !1,
                  maskAttributeFn: NZ,
                  dataURLOptions: gZ = {},
                  inlineImages: IZ,
                  recordCanvas: CZ,
                  canvasMaskingConfigured: vZ,
                  keepIframeSrcFn: uZ,
                  newlyAddedElement: qZ = !1,
                  rootId: zZ
                } = fZ, hZ = function(ZZ, fZ, QZ) {
                  try {
                    if ("string" == typeof fZ) {
                      if (ZZ.classList.contains(fZ)) return !0
                    } else
                      for (let QZ = ZZ.classList.length; QZ--;)
                        if (fZ.test(ZZ.classList[QZ])) return !0;
                    if (QZ) return ZZ.matches(QZ)
                  } catch (ZZ) {}
                  return !1
                }(ZZ, aZ, sZ), oZ = function(ZZ) {
                  if (ZZ instanceof HTMLFormElement) return "form";
                  const fZ = nf(ZZ.tagName);
                  return Pf.test(fZ) ? "div" : fZ
                }(ZZ), nZ = new Set;
                let JZ = {};
                const cZ = ZZ.attributes.length;
                for (let KZ = 0; cZ > KZ; KZ++) {
                  const fZ = ZZ.attributes[KZ];
                  mf(oZ, fZ.name) || (JZ[fZ.name] = Rf(QZ, oZ, nf(fZ.name), fZ.value, ZZ, gZ))
                }
                if ("link" === oZ && GZ && !hZ && lf(JZ.rel)) {
                  let fZ = ZZ.sheet;
                  if (!fZ) {
                    const aZ = function(ZZ) {
                      return ZZ.href
                    }(ZZ);
                    aZ && (fZ = ZQ(QZ, aZ), !fZ && aZ.includes(".css")) && (fZ = ZQ(QZ, window.location.origin + "/" + aZ.replace(window.location.href, "")))
                  }
                  let aZ = null;
                  fZ && (BZ(fZ) ? iZ > 0 && (DZ.push(ZZ), YZ += 1) : aZ = If(fZ)), aZ && (delete JZ.rel, delete JZ.href, JZ._cssText = aZ)
                }
                var bZ;
                if ("style" === oZ && ZZ.sheet && !(ZZ.innerText || LZ.textContent(ZZ) || "").trim().length) {
                  const fZ = wZ((() => If(ZZ.sheet)));
                  fZ && (JZ._cssText = fZ)
                }
                if ("input" === oZ || "textarea" === oZ || "select" === oZ) {
                  const fZ = ZZ.value,
                    QZ = ZZ.checked;
                  "radio" !== JZ.type && "checkbox" !== JZ.type && "submit" !== JZ.type && "button" !== JZ.type && fZ ? JZ.value = of({
                    element: ZZ,
                    type: Wf(ZZ),
                    tagName: oZ,
                    value: fZ,
                    maskInputOptions: pZ,
                    maskInputFn: yZ
                  }) : QZ && (JZ.checked = QZ)
                }
                if ("option" === oZ && (ZZ.selected && !pZ.select ? JZ.selected = !0 : delete JZ.selected), "dialog" === oZ && ZZ.open) {
                  try {
                    JZ.rr_open_mode = ZZ.matches("dialog:modal") ? "modal" : "non-modal"
                  } catch (ZZ) {
                    JZ.rr_open_mode = "modal", JZ.ph_rr_could_not_detect_modal = !0
                  }
                  nZ.add("rr_open_mode")
                }
                if ("canvas" === oZ && CZ && !(null == vZ ? void 0 : vZ())) try {
                  if ("2d" === ZZ.__context)(function(ZZ) {
                    const fZ = ZZ.getContext("2d");
                    if (!fZ) return !0;
                    for (let QZ = 0; ZZ.width > QZ; QZ += 50)
                      for (let aZ = 0; ZZ.height > aZ; aZ += 50) {
                        const sZ = fZ.getImageData,
                          GZ = Af in sZ ? sZ[Af] : sZ;
                        let pZ;
                        try {
                          pZ = GZ.call(fZ, QZ, aZ, Math.min(50, ZZ.width - QZ), Math.min(50, ZZ.height - aZ))
                        } catch (ZZ) {
                          return !1
                        }
                        if (new Uint32Array(pZ.data.buffer).some((ZZ => 0 !== ZZ))) return !1
                      }
                    return !0
                  })(ZZ) || (JZ.rr_dataURL = ZZ.toDataURL(gZ.type, gZ.quality));
                  else if (!("__context" in ZZ)) {
                    const fZ = ZZ.toDataURL(gZ.type, gZ.quality),
                      aZ = QZ.createElement("canvas");
                    aZ.width = ZZ.width, aZ.height = ZZ.height, fZ !== aZ.toDataURL(gZ.type, gZ.quality) && (JZ.rr_dataURL = fZ)
                  }
                } catch (ZZ) {
                  "SecurityError" === (null == (bZ = ZZ) ? void 0 : bZ.name) ? kf || (kf = !0, console.warn("Cannot read canvas pixels, so this canvas is left out of the recording. A cross-origin image or video drawn into it taints it.", bZ)): console.warn("Cannot read canvas pixels, so this canvas is left out of the recording.", bZ)
                }
                let AZ, WZ = !1;
                if ("img" === oZ && IZ) {
                  df || (df = QZ.createElement("canvas"), Ef = df.getContext("2d"));
                  const fZ = ZZ,
                    aZ = fZ.currentSrc || fZ.getAttribute("src") || "<unknown-src>",
                    sZ = fZ.crossOrigin,
                    GZ = (fZ, QZ) => WZ ? bf({
                      element: ZZ,
                      name: fZ,
                      value: QZ,
                      maskAllElementAttributes: rZ,
                      maskAttributeFn: NZ
                    }) : QZ,
                    pZ = () => {
                      jf(fZ, "load", pZ);
                      try {
                        df.width = fZ.naturalWidth, df.height = fZ.naturalHeight, Ef.drawImage(fZ, 0, 0);
                        const ZZ = df.toDataURL(gZ.type, gZ.quality);
                        JZ.rr_dataURL = GZ("rr_dataURL", ZZ)
                      } catch (ZZ) {
                        if ("anonymous" !== fZ.crossOrigin) return fZ.crossOrigin = "anonymous", void(fZ.complete && 0 !== fZ.naturalWidth ? pZ() : fZ.addEventListener("load", pZ));
                        console.warn(`Cannot inline img src=${aZ}! Error: ${ZZ}`)
                      }
                      "anonymous" === fZ.crossOrigin && (sZ ? JZ.crossOrigin = GZ("crossOrigin", sZ) : fZ.removeAttribute("crossorigin"))
                    };
                  fZ.complete && 0 !== fZ.naturalWidth ? pZ() : fZ.addEventListener("load", pZ)
                }
                if ("audio" === oZ || "video" === oZ) {
                  const fZ = JZ;
                  fZ.rr_mediaState = ZZ.paused ? "paused" : "played", nZ.add("rr_mediaState"), fZ.rr_mediaCurrentTime = ZZ.currentTime, fZ.rr_mediaPlaybackRate = ZZ.playbackRate, fZ.rr_mediaMuted = ZZ.muted, fZ.rr_mediaLoop = ZZ.loop, fZ.rr_mediaVolume = ZZ.volume
                }
                if (qZ || (ZZ.scrollLeft && (JZ.rr_scrollLeft = ZZ.scrollLeft), ZZ.scrollTop && (JZ.rr_scrollTop = ZZ.scrollTop)), hZ) {
                  var SZ, eZ, MZ;
                  const {
                    width: fZ,
                    height: aZ,
                    left: sZ,
                    top: GZ
                  } = ZZ.getBoundingClientRect(), pZ = null === (SZ = QZ.defaultView) || void 0 === SZ ? void 0 : SZ.getComputedStyle(ZZ);
                  JZ = {
                    class: JZ.class,
                    rr_width: `${fZ}px`,
                    rr_height: `${aZ}px`,
                    rr_left: `${Math.floor(sZ+((null===(eZ=QZ.defaultView)||void 0===eZ?void 0:eZ.scrollX)||0))}px`,
                    rr_top: `${Math.floor(GZ+((null===(MZ=QZ.defaultView)||void 0===MZ?void 0:MZ.scrollY)||0))}px`
                  }, nZ.add("rr_width"), nZ.add("rr_height"), nZ.add("rr_left"), nZ.add("rr_top"), pZ && (JZ.rr_position = pZ.position || "static", nZ.add("rr_position"), pZ.transform && "none" !== pZ.transform && (JZ.rr_transform = pZ.transform, nZ.add("rr_transform")), pZ.display && pZ.display.startsWith("inline") && (JZ.rr_display = pZ.display, nZ.add("rr_display")))
                }
                if ("iframe" !== oZ || uZ(JZ.src) || (ZZ.contentDocument || (JZ.rr_src = JZ.src), delete JZ.src), rZ || NZ)
                  for (const [KZ, LZ] of Object.entries(JZ)) "string" != typeof LZ && null !== LZ || (JZ[KZ] = bf({
                    element: ZZ,
                    name: KZ,
                    value: LZ,
                    maskAllElementAttributes: rZ,
                    maskAttributeFn: NZ,
                    isGenerated: nZ.has(KZ)
                  }));
                WZ = !0;
                try {
                  customElements.get(oZ) && (AZ = !0)
                } catch (ZZ) {}
                return {
                  type: KZ.Element,
                  tagName: oZ,
                  attributes: JZ,
                  childNodes: [],
                  isSVG: (XZ = ZZ, Boolean("svg" === XZ.tagName || XZ.ownerSVGElement) || void 0),
                  needBlock: hZ,
                  rootId: zZ,
                  isCustom: AZ
                };
                var XZ
              }(ZZ, {
                doc: QZ,
                blockClass: sZ,
                blockSelector: GZ,
                inlineStylesheet: yZ,
                maskInputOptions: rZ,
                maskInputFn: gZ,
                maskAllElementAttributes: IZ,
                maskAttributeFn: CZ,
                dataURLOptions: vZ,
                inlineImages: uZ,
                recordCanvas: qZ,
                canvasMaskingConfigured: zZ,
                keepIframeSrcFn: hZ,
                newlyAddedElement: oZ,
                rootId: nZ
              });
            case ZZ.TEXT_NODE:
              return function(ZZ, fZ) {
                const {
                  needsMask: QZ,
                  maskTextFn: aZ,
                  rootId: sZ
                } = fZ, GZ = LZ.parentNode(ZZ), pZ = GZ && GZ.tagName;
                let yZ = LZ.textContent(ZZ);
                const rZ = "STYLE" === pZ || void 0,
                  NZ = "SCRIPT" === pZ || void 0;
                if (rZ && yZ) {
                  try {
                    var gZ;
                    if (ZZ.nextSibling || ZZ.previousSibling);
                    else if (BZ(GZ.sheet));
                    else if (null === (gZ = GZ.sheet) || void 0 === gZ ? void 0 : gZ.cssRules) {
                      const ZZ = If(GZ.sheet);
                      ZZ && !/(?:^|[\s;{}])-?[a-zA-Z][\w-]*\s*:\s*;/.test(ZZ) && (yZ = ZZ)
                    }
                  } catch (fZ) {
                    console.warn(`Cannot get CSS styles from text's parentNode. Error: ${fZ}`, ZZ)
                  }
                  yZ = Xf(yZ, Ff(fZ.doc))
                }
                return NZ && (yZ = "SCRIPT_PLACEHOLDER"), !rZ && !NZ && yZ && QZ && (yZ = aZ ? aZ(yZ, LZ.parentElement(ZZ)) : yZ.replace(/[\S]/g, "*")), {
                  type: KZ.Text,
                  textContent: yZ || "",
                  isStyle: rZ,
                  rootId: sZ
                }
              }(ZZ, {
                doc: QZ,
                needsMask: pZ,
                maskTextFn: NZ,
                rootId: nZ
              });
            case ZZ.CDATA_SECTION_NODE:
              return {
                type: KZ.CDATA, textContent: "", rootId: nZ
              };
            case ZZ.COMMENT_NODE:
              return {
                type: KZ.Comment, textContent: LZ.textContent(ZZ) || "", rootId: nZ
              };
            default:
              return !1
          }
        }(ZZ, {
          doc: QZ,
          mirror: aZ,
          blockClass: sZ,
          blockSelector: GZ,
          needsMask: EZ,
          inlineStylesheet: NZ,
          maskInputOptions: gZ,
          maskTextFn: IZ,
          maskInputFn: CZ,
          maskAllElementAttributes: vZ,
          maskAttributeFn: uZ,
          dataURLOptions: zZ,
          inlineImages: hZ,
          recordCanvas: oZ,
          canvasMaskingConfigured: nZ,
          keepIframeSrcFn: eZ,
          newlyAddedElement: MZ
        });
        if (!HZ) return console.warn(ZZ, "not serialized"), null;
        let PZ;
        PZ = aZ.hasNode(ZZ) ? aZ.getId(ZZ) : function(ZZ, fZ) {
          if (fZ.comment && ZZ.type === KZ.Comment) return !0;
          if (ZZ.type === KZ.Element) {
            if (fZ.script && ("script" === ZZ.tagName || "link" === ZZ.tagName && ("preload" === ZZ.attributes.rel && "script" === ZZ.attributes.as || "modulepreload" === ZZ.attributes.rel) || "link" === ZZ.tagName && "prefetch" === ZZ.attributes.rel && "string" == typeof ZZ.attributes.href && "js" === function(ZZ) {
                var fZ;
                let QZ;
                try {
                  QZ = new URL(ZZ, window.location.href)
                } catch (ZZ) {
                  return null
                }
                const aZ = QZ.pathname.match(/\.([0-9a-z]+)(?:$)/i);
                return null !== (fZ = null == aZ ? void 0 : aZ[1]) && void 0 !== fZ ? fZ : null
              }(ZZ.attributes.href))) return !0;
            if (fZ.headFavicon && ("link" === ZZ.tagName && "shortcut icon" === ZZ.attributes.rel || "meta" === ZZ.tagName && (fQ(ZZ.attributes.name).match(/^msapplication-tile(image|color)$/) || "application-name" === fQ(ZZ.attributes.name) || ["icon", "apple-touch-icon", "shortcut icon"].includes(fQ(ZZ.attributes.rel))))) return !0;
            if ("meta" === ZZ.tagName) {
              if (fZ.headMetaDescKeywords && fQ(ZZ.attributes.name).match(/^description|keywords$/)) return !0;
              if (fZ.headMetaSocial && (fQ(ZZ.attributes.property).match(/^(og|twitter|fb):/) || fQ(ZZ.attributes.name).match(/^(og|twitter):/) || "pinterest" === fQ(ZZ.attributes.name))) return !0;
              if (fZ.headMetaRobots && ["robots", "googlebot", "bingbot"].includes(fQ(ZZ.attributes.name))) return !0;
              if (fZ.headMetaHttpEquiv && void 0 !== ZZ.attributes["http-equiv"]) return !0;
              if (fZ.headMetaAuthorship && (["author", "generator", "framework", "publisher", "progid"].includes(fQ(ZZ.attributes.name)) || fQ(ZZ.attributes.property).match(/^article:/) || fQ(ZZ.attributes.property).match(/^product:/))) return !0;
              if (fZ.headMetaVerification && ["google-site-verification", "yandex-verification", "csrf-token", "p:domain_verify", "verify-v1", "verification", "shopify-checkout-api-token"].includes(fQ(ZZ.attributes.name))) return !0
            }
          }
          return !1
        }(HZ, qZ) || !tZ && HZ.type === KZ.Text && !HZ.isStyle && !HZ.textContent.replace(/^\s+|\s+$/gm, "").length ? -2 : Uf();
        const kZ = Object.assign(HZ, {
          id: PZ
        });
        if (aZ.add(ZZ, kZ), -2 === PZ) return null;
        JZ && JZ(ZZ);
        let VZ = !rZ;
        if (kZ.type === KZ.Element) {
          VZ = VZ && !kZ.needBlock, delete kZ.needBlock;
          const fZ = LZ.shadowRoot(ZZ);
          fZ && yf(fZ) && (kZ.isShadowHost = !0)
        }
        if ((kZ.type === KZ.Document || kZ.type === KZ.Element) && VZ) {
          qZ.headWhitespace && kZ.type === KZ.Element && "head" === kZ.tagName && (tZ = !1);
          const fZ = {
            doc: QZ,
            mirror: aZ,
            blockClass: sZ,
            blockSelector: GZ,
            needsMask: EZ,
            maskTextClass: pZ,
            maskTextSelector: yZ,
            skipChild: rZ,
            inlineStylesheet: NZ,
            maskInputOptions: gZ,
            maskTextFn: IZ,
            maskInputFn: CZ,
            maskAllElementAttributes: vZ,
            maskAttributeFn: uZ,
            slimDOMOptions: qZ,
            dataURLOptions: zZ,
            inlineImages: hZ,
            recordCanvas: oZ,
            canvasMaskingConfigured: nZ,
            preserveWhiteSpace: tZ,
            onSerialize: JZ,
            onIframeLoad: cZ,
            iframeLoadTimeout: bZ,
            onIframeListenerRegistered: AZ,
            onStylesheetLoad: WZ,
            stylesheetLoadTimeout: SZ,
            keepIframeSrcFn: eZ,
            depth: XZ + 1,
            maxDepth: dZ
          };
          if (kZ.type === KZ.Element && "textarea" === kZ.tagName && void 0 !== kZ.attributes.value);
          else
            for (const QZ of Array.from(LZ.childNodes(ZZ))) {
              const ZZ = sQ(QZ, fZ);
              ZZ && kZ.childNodes.push(ZZ)
            }
          let MZ = null;
          if (Gf(ZZ) && (MZ = LZ.shadowRoot(ZZ)))
            for (const ZZ of Array.from(LZ.childNodes(MZ))) {
              const QZ = sQ(ZZ, fZ);
              QZ && (yf(MZ) && (QZ.isShadow = !0), kZ.childNodes.push(QZ))
            }
        }
        const OZ = LZ.parentNode(ZZ);
        if (OZ && pf(OZ) && yf(OZ) && (kZ.isShadow = !0), kZ.type === KZ.Element && "iframe" === kZ.tagName) {
          const fZ = function(ZZ, fZ, QZ) {
            const aZ = () => {},
              sZ = ZZ.contentWindow;
            if (!sZ) return aZ;
            let GZ;
            try {
              GZ = sZ.document.readyState
            } catch (ZZ) {
              return aZ
            }
            const pZ = () => fZ();
            if ("complete" !== GZ) {
              let aZ = !1,
                sZ = null;
              const GZ = () => {
                  aZ || (aZ = !0, null !== sZ && (clearTimeout(sZ), sZ = null), jf(ZZ, "load", yZ), ZZ.addEventListener("load", pZ), fZ())
                },
                yZ = () => GZ();
              return sZ = setTimeout(GZ, QZ), ZZ.addEventListener("load", yZ), () => {
                null !== sZ && (clearTimeout(sZ), sZ = null), aZ ? jf(ZZ, "load", pZ) : (aZ = !0, jf(ZZ, "load", yZ))
              }
            }
            const yZ = "about:blank";
            let rZ;
            try {
              rZ = sZ.location.href
            } catch (ZZ) {
              return aZ
            }
            if (rZ !== yZ || ZZ.src === yZ || "" === ZZ.src) {
              const QZ = setTimeout(fZ, 0);
              return ZZ.addEventListener("load", pZ), () => {
                clearTimeout(QZ), jf(ZZ, "load", pZ)
              }
            }
            return ZZ.addEventListener("load", pZ), () => {
              jf(ZZ, "load", pZ)
            }
          }(ZZ, (() => {
            const fZ = ZZ.contentDocument;
            if (fZ && cZ) {
              const QZ = sQ(fZ, {
                doc: fZ,
                mirror: aZ,
                blockClass: sZ,
                blockSelector: GZ,
                needsMask: EZ,
                maskTextClass: pZ,
                maskTextSelector: yZ,
                skipChild: !1,
                inlineStylesheet: NZ,
                maskInputOptions: gZ,
                maskTextFn: IZ,
                maskInputFn: CZ,
                maskAllElementAttributes: vZ,
                maskAttributeFn: uZ,
                slimDOMOptions: qZ,
                dataURLOptions: zZ,
                inlineImages: hZ,
                recordCanvas: oZ,
                canvasMaskingConfigured: nZ,
                preserveWhiteSpace: tZ,
                onSerialize: JZ,
                onIframeLoad: cZ,
                iframeLoadTimeout: bZ,
                onIframeListenerRegistered: AZ,
                onStylesheetLoad: WZ,
                stylesheetLoadTimeout: SZ,
                keepIframeSrcFn: eZ,
                depth: XZ + 1,
                maxDepth: dZ
              });
              QZ && cZ(ZZ, QZ)
            }
          }), bZ);
          null == AZ || AZ(ZZ, fZ)
        }
        return kZ.type === KZ.Element && "link" === kZ.tagName && lf(kZ.attributes.rel) && function(fZ, rZ, KZ) {
          if (Bf.has(fZ)) return;
          let AZ;
          try {
            AZ = fZ.sheet
          } catch (ZZ) {
            return
          }
          if (AZ) return;
          const LZ = new AbortController;
          let MZ = !1;
          const iZ = () => {
              if (!MZ) {
                MZ = !0;
                try {
                  (() => {
                    if (WZ) {
                      const fZ = sQ(ZZ, {
                        doc: QZ,
                        mirror: aZ,
                        blockClass: sZ,
                        blockSelector: GZ,
                        needsMask: EZ,
                        maskTextClass: pZ,
                        maskTextSelector: yZ,
                        skipChild: !1,
                        inlineStylesheet: NZ,
                        maskInputOptions: gZ,
                        maskTextFn: IZ,
                        maskInputFn: CZ,
                        maskAllElementAttributes: vZ,
                        maskAttributeFn: uZ,
                        slimDOMOptions: qZ,
                        dataURLOptions: zZ,
                        inlineImages: hZ,
                        recordCanvas: oZ,
                        canvasMaskingConfigured: nZ,
                        preserveWhiteSpace: tZ,
                        onSerialize: JZ,
                        onIframeLoad: cZ,
                        iframeLoadTimeout: bZ,
                        onStylesheetLoad: WZ,
                        stylesheetLoadTimeout: SZ,
                        keepIframeSrcFn: eZ,
                        depth: XZ,
                        maxDepth: dZ
                      });
                      fZ && WZ(ZZ, fZ)
                    }
                  })()
                } finally {
                  Bf.delete(fZ), LZ.abort()
                }
              }
            },
            HZ = setTimeout(iZ, KZ);
          LZ.signal.addEventListener("abort", (() => clearTimeout(HZ)), {
            once: !0
          }), fZ.addEventListener("load", iZ, {
            signal: LZ.signal,
            once: !0
          }), Bf.set(fZ, LZ)
        }(ZZ, 0, SZ), kZ
      }

      function GQ(ZZ) {
        return !0 === ZZ || "all" === ZZ ? {
          script: !0,
          comment: !0,
          headFavicon: !0,
          headWhitespace: !0,
          headMetaSocial: !0,
          headMetaRobots: !0,
          headMetaHttpEquiv: !0,
          headMetaVerification: !0,
          headMetaAuthorship: "all" === ZZ,
          headMetaDescKeywords: "all" === ZZ,
          headTitleMutations: "all" === ZZ
        } : !1 === ZZ ? {} : ZZ
      }
      var pQ = class ZZ {
        constructor() {
          sf(this, "parentElement", null), sf(this, "parentNode", null), sf(this, "ownerDocument", void 0), sf(this, "firstChild", null), sf(this, "lastChild", null), sf(this, "previousSibling", null), sf(this, "nextSibling", null), sf(this, "ELEMENT_NODE", 1), sf(this, "TEXT_NODE", 3), sf(this, "nodeType", void 0), sf(this, "nodeName", void 0), sf(this, "RRNodeType", void 0)
        }
        get childNodes() {
          const ZZ = [];
          let fZ = this.firstChild;
          for (; fZ;) ZZ.push(fZ), fZ = fZ.nextSibling;
          return ZZ
        }
        contains(fZ) {
          if (!(fZ instanceof ZZ)) return !1;
          if (fZ.ownerDocument !== this.ownerDocument) return !1;
          if (fZ === this) return !0;
          for (; fZ.parentNode;) {
            if (fZ.parentNode === this) return !0;
            fZ = fZ.parentNode
          }
          return !1
        }
        appendChild(ZZ) {
          throw new Error("RRDomException: Failed to execute 'appendChild' on 'RRNode': This RRNode type does not support this method.")
        }
        insertBefore(ZZ, fZ) {
          throw new Error("RRDomException: Failed to execute 'insertBefore' on 'RRNode': This RRNode type does not support this method.")
        }
        removeChild(ZZ) {
          throw new Error("RRDomException: Failed to execute 'removeChild' on 'RRNode': This RRNode type does not support this method.")
        }
        toString() {
          return "RRNode"
        }
      };

      function yQ(ZZ, fZ) {
        let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : document;
        const aZ = {
          capture: !0,
          passive: !0
        };
        return QZ.addEventListener(ZZ, fZ, aZ), () => rQ(QZ, ZZ, fZ, aZ)
      }

      function rQ(ZZ, fZ, QZ, aZ) {
        NQ((() => {
          const sZ = ZZ.removeEventListener;
          "function" == typeof sZ && (void 0 !== aZ ? sZ.call(ZZ, fZ, QZ, aZ) : sZ.call(ZZ, fZ, QZ))
        }))
      }

      function NQ(ZZ) {
        try {
          ZZ()
        } catch (ZZ) {
          if (!(ZZ instanceof DOMException && "SecurityError" === ZZ.name)) throw ZZ
        }
      }

      function gQ(ZZ) {
        ZZ.forEach((ZZ => {
          if ("function" == typeof ZZ) try {
            ZZ()
          } catch (ZZ) {}
        }))
      }
      var IQ = "Please stop import mirror directly. Instead of that,\r\nnow you can use replayer.getMirror() to access the mirror instance of a replayer,\r\nor you can use record.mirror to access the mirror instance during recording.",
        CQ = {
          map: {},
          getId: () => (console.warn(IQ), -1),
          getNode: () => (console.warn(IQ), null),
          removeNodeFromMap() {
            console.warn(IQ)
          },
          has: () => (console.warn(IQ), !1),
          reset() {
            console.warn(IQ)
          }
        };

      function KQ(ZZ, fZ) {
        let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
          aZ = null,
          sZ = 0;
        return function() {
          for (var GZ = arguments.length, pZ = new Array(GZ), yZ = 0; yZ < GZ; yZ++) pZ[yZ] = arguments[yZ];
          const rZ = Date.now();
          sZ || !1 !== QZ.leading || (sZ = rZ);
          const NZ = fZ - (rZ - sZ),
            gZ = this;
          0 >= NZ || NZ > fZ ? (aZ && (clearTimeout(aZ), aZ = null), sZ = rZ, ZZ.apply(gZ, pZ)) : aZ || !1 === QZ.trailing || (aZ = setTimeout((() => {
            sZ = !1 === QZ.leading ? 0 : Date.now(), aZ = null, ZZ.apply(gZ, pZ)
          }), NZ))
        }
      }

      function vQ(ZZ, fZ, QZ, aZ) {
        let sZ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : window;
        const GZ = sZ.Object.getOwnPropertyDescriptor(ZZ, fZ),
          pZ = () => vQ(ZZ, fZ, GZ || {}, !0);
        if (aZ) return sZ.Object.defineProperty(ZZ, fZ, QZ), pZ;
        const yZ = function(ZZ) {
          let fZ = "function" == typeof ZZ.setTimeout ? ZZ.setTimeout : void 0;
          try {
            var QZ, aZ;
            const sZ = null === (QZ = ZZ.Zone) || void 0 === QZ || null === (aZ = QZ.__symbol__) || void 0 === aZ ? void 0 : aZ.call(QZ, "setTimeout"),
              GZ = sZ ? ZZ[sZ] : void 0;
            "function" == typeof GZ && (fZ = GZ)
          } catch (ZZ) {}
          if (!fZ) return () => {};
          const sZ = fZ;
          return fZ => {
            try {
              sZ.call(ZZ, fZ, 0)
            } catch (ZZ) {}
          }
        }(sZ);
        return sZ.Object.defineProperty(ZZ, fZ, {
          set(ZZ) {
            if (yZ((() => {
                try {
                  QZ.set.call(this, ZZ)
                } catch (ZZ) {}
              })), GZ && GZ.set) {
              if (GZ.get) try {
                GZ.get.call(this)
              } catch (ZZ) {
                return
              }
              GZ.set.call(this, ZZ)
            }
          }
        }), pZ
      }
      "undefined" != typeof window && window.Proxy && window.Reflect && (CQ = new Proxy(CQ, {
        get: (ZZ, fZ, QZ) => ("map" === fZ && console.warn(IQ), Reflect.get(ZZ, fZ, QZ))
      }));
      var uQ = Date.now;

      function qQ(ZZ) {
        var fZ, QZ, aZ, sZ;
        const GZ = ZZ.document;
        return {
          left: GZ.scrollingElement ? GZ.scrollingElement.scrollLeft : void 0 !== ZZ.pageXOffset ? ZZ.pageXOffset : GZ.documentElement.scrollLeft || (null == GZ ? void 0 : GZ.body) && (null === (fZ = LZ.parentElement(GZ.body)) || void 0 === fZ ? void 0 : fZ.scrollLeft) || (null == GZ || null === (QZ = GZ.body) || void 0 === QZ ? void 0 : QZ.scrollLeft) || 0,
          top: GZ.scrollingElement ? GZ.scrollingElement.scrollTop : void 0 !== ZZ.pageYOffset ? ZZ.pageYOffset : (null == GZ ? void 0 : GZ.documentElement.scrollTop) || (null == GZ ? void 0 : GZ.body) && (null === (aZ = LZ.parentElement(GZ.body)) || void 0 === aZ ? void 0 : aZ.scrollTop) || (null == GZ || null === (sZ = GZ.body) || void 0 === sZ ? void 0 : sZ.scrollTop) || 0
        }
      }

      function zQ() {
        return window.innerHeight || document.documentElement && document.documentElement.clientHeight || document.body && document.body.clientHeight
      }

      function hQ() {
        return window.innerWidth || document.documentElement && document.documentElement.clientWidth || document.body && document.body.clientWidth
      }

      function oQ(ZZ) {
        return ZZ ? ZZ.nodeType === ZZ.ELEMENT_NODE ? ZZ : LZ.parentElement(ZZ) : null
      }

      function nQ(ZZ, fZ, QZ, aZ) {
        if (!ZZ) return !1;
        const sZ = oQ(ZZ);
        if (!sZ) return !1;
        try {
          if ("string" == typeof fZ) {
            if (sZ.classList.contains(fZ)) return !0;
            if (aZ && null !== sZ.closest("." + fZ)) return !0
          } else if (xf(sZ, fZ, aZ)) return !0
        } catch (ZZ) {}
        if (QZ) {
          if (sZ.matches(QZ)) return !0;
          if (aZ && null !== sZ.closest(QZ)) return !0
        }
        return !1
      }

      function JQ(ZZ, fZ, QZ) {
        return !("TITLE" !== ZZ.tagName || !QZ.headTitleMutations) || -2 === fZ.getId(ZZ)
      }

      function cQ(ZZ, fZ) {
        if (pf(ZZ)) return !1;
        const QZ = fZ.getId(ZZ);
        if (!fZ.has(QZ)) return !0;
        const aZ = LZ.parentNode(ZZ);
        return (!aZ || aZ.nodeType !== ZZ.DOCUMENT_NODE) && (!aZ || cQ(aZ, fZ))
      }

      function bQ(ZZ) {
        return Boolean(ZZ.changedTouches)
      }

      function AQ(ZZ, fZ) {
        return Boolean("IFRAME" === ZZ.nodeName && fZ.getMeta(ZZ))
      }

      function WQ(ZZ, fZ) {
        return Boolean("LINK" === ZZ.nodeName && ZZ.nodeType === ZZ.ELEMENT_NODE && ZZ.getAttribute && "stylesheet" === ZZ.getAttribute("rel") && fZ.getMeta(ZZ))
      }

      function SQ(ZZ) {
        return !!ZZ && (ZZ instanceof pQ && "shadowRoot" in ZZ ? Boolean(ZZ.shadowRoot) : Boolean(LZ.shadowRoot(ZZ)))
      }
      /[1-9][0-9]{12}/.test(Date.now().toString()) || (uQ = () => (new Date).getTime());
      var LQ = class {
        constructor() {
          sf(this, "id", 1), sf(this, "styleIDMap", new WeakMap), sf(this, "idStyleMap", new Map)
        }
        getId(ZZ) {
          var fZ;
          return null !== (fZ = this.styleIDMap.get(ZZ)) && void 0 !== fZ ? fZ : -1
        }
        has(ZZ) {
          return this.styleIDMap.has(ZZ)
        }
        add(ZZ, fZ) {
          if (this.has(ZZ)) return this.getId(ZZ);
          let QZ;
          return QZ = void 0 === fZ ? this.id++ : fZ, this.styleIDMap.set(ZZ, QZ), this.idStyleMap.set(QZ, ZZ), QZ
        }
        getStyle(ZZ) {
          return this.idStyleMap.get(ZZ) || null
        }
        reset() {
          this.styleIDMap = new WeakMap, this.idStyleMap = new Map, this.id = 1
        }
        generateId() {
          return this.id++
        }
      };

      function eQ(ZZ) {
        var fZ;
        let QZ = null;
        return "getRootNode" in ZZ && (null === (fZ = LZ.getRootNode(ZZ)) || void 0 === fZ ? void 0 : fZ.nodeType) === Node.DOCUMENT_FRAGMENT_NODE && LZ.host(LZ.getRootNode(ZZ)) && (QZ = LZ.host(LZ.getRootNode(ZZ))), QZ
      }

      function MQ(ZZ) {
        const fZ = ZZ.ownerDocument;
        if (!fZ) return !1;
        if (LZ.contains(fZ, ZZ)) return !0;
        const QZ = LZ.isConnected(ZZ);
        return "boolean" == typeof QZ ? QZ : function(ZZ) {
          const fZ = ZZ.ownerDocument;
          if (!fZ) return !1;
          const QZ = function(ZZ) {
            let fZ, QZ = ZZ;
            for (; fZ = eQ(QZ);) QZ = fZ;
            return QZ
          }(ZZ);
          return LZ.contains(fZ, QZ)
        }(ZZ)
      }

      function XQ(ZZ) {
        return "__ln" in ZZ
      }
      var dQ, EQ = class {
          constructor() {
            sf(this, "length", 0), sf(this, "head", null), sf(this, "tail", null)
          }
          get(ZZ) {
            if (ZZ >= this.length) throw new Error("Position outside of list range");
            let fZ = this.head;
            for (let QZ = 0; ZZ > QZ; QZ++) fZ = (null == fZ ? void 0 : fZ.next) || null;
            return fZ
          }
          addNode(ZZ) {
            const fZ = {
              value: ZZ,
              previous: null,
              next: null
            };
            if (ZZ.__ln = fZ, ZZ.previousSibling && XQ(ZZ.previousSibling)) {
              const QZ = ZZ.previousSibling.__ln.next;
              fZ.next = QZ, fZ.previous = ZZ.previousSibling.__ln, ZZ.previousSibling.__ln.next = fZ, QZ && (QZ.previous = fZ)
            } else if (ZZ.nextSibling && XQ(ZZ.nextSibling) && ZZ.nextSibling.__ln.previous) {
              const QZ = ZZ.nextSibling.__ln.previous;
              fZ.previous = QZ, fZ.next = ZZ.nextSibling.__ln, ZZ.nextSibling.__ln.previous = fZ, QZ && (QZ.next = fZ)
            } else this.head && (this.head.previous = fZ), fZ.next = this.head, this.head = fZ;
            null === fZ.next && (this.tail = fZ), this.length++
          }
          removeNode(ZZ) {
            const fZ = ZZ.__ln;
            this.head && (fZ.previous ? (fZ.previous.next = fZ.next, fZ.next ? fZ.next.previous = fZ.previous : this.tail = fZ.previous) : (this.head = fZ.next, this.head ? this.head.previous = null : this.tail = null), ZZ.__ln && delete ZZ.__ln, this.length--)
          }
        },
        tQ = (ZZ, fZ) => `${ZZ}@${fZ}`,
        iQ = class {
          constructor() {
            sf(this, "frozen", !1), sf(this, "locked", !1), sf(this, "texts", []), sf(this, "attributes", []), sf(this, "attributeMap", new WeakMap), sf(this, "generatedAttributes", new WeakMap), sf(this, "removes", []), sf(this, "mapRemoves", new Set), sf(this, "movedMap", {}), sf(this, "addedSet", new Set), sf(this, "movedSet", new Set), sf(this, "droppedSet", new Set), sf(this, "removesSubTreeCache", new Set), sf(this, "mutationCb", void 0), sf(this, "blockClass", void 0), sf(this, "blockSelector", void 0), sf(this, "maskTextClass", void 0), sf(this, "maskTextSelector", void 0), sf(this, "inlineStylesheet", void 0), sf(this, "maskInputOptions", void 0), sf(this, "maskTextFn", void 0), sf(this, "maskInputFn", void 0), sf(this, "maskAllElementAttributes", void 0), sf(this, "maskAttributeFn", void 0), sf(this, "keepIframeSrcFn", void 0), sf(this, "recordCanvas", void 0), sf(this, "canvasMaskingConfigured", void 0), sf(this, "inlineImages", void 0), sf(this, "slimDOMOptions", void 0), sf(this, "dataURLOptions", void 0), sf(this, "doc", void 0), sf(this, "mirror", void 0), sf(this, "iframeManager", void 0), sf(this, "stylesheetManager", void 0), sf(this, "shadowDomManager", void 0), sf(this, "canvasManager", void 0), sf(this, "processedNodeManager", void 0), sf(this, "unattachedDoc", void 0), sf(this, "canvasManagerReleased", !1), sf(this, "processMutations", (ZZ => {
              ZZ.forEach(this.processMutation), this.emit()
            })), sf(this, "emit", (() => {
              if (this.frozen || this.locked) return;
              const ZZ = eZ(),
                fZ = EZ();
              try {
                this.processBufferedMutations()
              } finally {
                QZ = eZ() - ZZ, aZ = fZ, iZ > 0 || tZ(QZ, null != aZ ? aZ : MZ) || QZ > FZ.slowestBatchMs && (FZ.slowestBatchMs = QZ)
              }
              var QZ, aZ
            })), sf(this, "processBufferedMutations", (() => {
              const ZZ = [],
                fZ = new Set,
                QZ = new EQ,
                aZ = ZZ => {
                  let fZ = ZZ,
                    QZ = -2;
                  for (; - 2 === QZ;) fZ = fZ && fZ.nextSibling, QZ = fZ && this.mirror.getId(fZ);
                  return QZ
                };
              let sZ;
              const GZ = GZ => {
                var pZ;
                const yZ = LZ.parentNode(GZ);
                if (!yZ || !MQ(GZ) || "TEXTAREA" === yZ.tagName) return;
                if (this.isBlockedAtEmission(yZ)) return;
                const rZ = pf(yZ) ? this.mirror.getId(eQ(GZ)) : this.mirror.getId(yZ),
                  NZ = aZ(GZ);
                if (-1 === rZ || -1 === NZ) return QZ.addNode(GZ);
                null !== (pZ = sZ) && void 0 !== pZ || (sZ = {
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
                  onSerialize: ZZ => {
                    AQ(ZZ, this.mirror) && this.iframeManager.addIframe(ZZ), WQ(ZZ, this.mirror) && this.stylesheetManager.trackLinkElement(ZZ), SQ(ZZ) && !nQ(ZZ, this.blockClass, this.blockSelector, !0) && this.shadowDomManager.addShadowRoot(LZ.shadowRoot(ZZ), this.doc)
                  },
                  onIframeLoad: (ZZ, fZ) => {
                    this.iframeManager.attachIframe(ZZ, fZ), this.shadowDomManager.observeAttachShadow(ZZ)
                  },
                  onIframeListenerRegistered: (ZZ, fZ) => {
                    this.iframeManager.registerLoadListenerDisposer(ZZ, fZ)
                  },
                  onStylesheetLoad: (ZZ, fZ) => {
                    this.stylesheetManager.attachLinkElement(ZZ, fZ)
                  }
                });
                const gZ = sQ(GZ, sZ);
                gZ && (ZZ.push({
                  parentId: rZ,
                  nextId: NZ,
                  node: gZ
                }), fZ.add(gZ.id))
              };
              for (const rZ of this.mapRemoves) this.mapRemoves.delete(rZ), this.mirror.removeNodeFromMap(rZ);
              for (const rZ of this.movedSet) PQ(this.removesSubTreeCache, rZ) && !this.movedSet.has(LZ.parentNode(rZ)) || GZ(rZ);
              for (const rZ of this.addedSet) UQ(this.droppedSet, rZ) || PQ(this.removesSubTreeCache, rZ) ? UQ(this.movedSet, rZ) ? GZ(rZ) : this.droppedSet.add(rZ) : GZ(rZ);
              let pZ = null;
              for (; QZ.length;) {
                let ZZ = null;
                if (pZ) {
                  const fZ = this.mirror.getId(LZ.parentNode(pZ.value)),
                    QZ = aZ(pZ.value); - 1 !== fZ && -1 !== QZ && (ZZ = pZ)
                }
                if (!ZZ) {
                  let fZ = QZ.tail;
                  for (; fZ;) {
                    const QZ = fZ;
                    if (fZ = fZ.previous, QZ) {
                      const fZ = this.mirror.getId(LZ.parentNode(QZ.value));
                      if (-1 === aZ(QZ.value)) continue;
                      if (-1 !== fZ) {
                        ZZ = QZ;
                        break
                      } {
                        const fZ = LZ.parentNode(QZ.value);
                        if (fZ && fZ.nodeType === Node.DOCUMENT_FRAGMENT_NODE) {
                          const aZ = LZ.host(fZ);
                          if (-1 !== this.mirror.getId(aZ)) {
                            ZZ = QZ;
                            break
                          }
                        }
                      }
                    }
                  }
                }
                if (!ZZ) {
                  for (; QZ.head;) QZ.removeNode(QZ.head.value);
                  break
                }
                pZ = ZZ.previous, QZ.removeNode(ZZ.value), GZ(ZZ.value)
              }
              const yZ = {
                texts: this.texts.filter((ZZ => !this.isBlockedAtEmission(ZZ.node))).map((ZZ => {
                  const fZ = ZZ.node,
                    QZ = LZ.parentNode(fZ);
                  return QZ && "TEXTAREA" === QZ.tagName && this.genTextAreaValueMutation(QZ), {
                    id: this.mirror.getId(fZ),
                    value: ZZ.value
                  }
                })).filter((ZZ => !fZ.has(ZZ.id))).filter((ZZ => this.mirror.has(ZZ.id))),
                attributes: this.attributes.filter((ZZ => !this.isBlockedAtEmission(ZZ.node))).map((ZZ => {
                  const {
                    attributes: fZ
                  } = ZZ;
                  if (!this.maskAllElementAttributes && !this.maskAttributeFn && "string" == typeof fZ.style) {
                    const QZ = JSON.stringify(ZZ.styleDiff),
                      aZ = JSON.stringify(ZZ._unchangedStyles);
                    fZ.style.length > QZ.length && (QZ + aZ).split("var(").length === fZ.style.split("var(").length && (fZ.style = ZZ.styleDiff)
                  }
                  if (this.maskAllElementAttributes || this.maskAttributeFn)
                    for (const [aZ, sZ] of Object.entries(fZ))
                      if ("string" == typeof sZ || null === sZ) {
                        var QZ;
                        fZ[aZ] = bf({
                          element: ZZ.node,
                          name: aZ,
                          value: sZ,
                          maskAllElementAttributes: this.maskAllElementAttributes,
                          maskAttributeFn: this.maskAttributeFn,
                          isGenerated: null === (QZ = this.generatedAttributes.get(ZZ.node)) || void 0 === QZ ? void 0 : QZ.has(aZ)
                        })
                      } return {
                    id: this.mirror.getId(ZZ.node),
                    attributes: fZ
                  }
                })).filter((ZZ => !fZ.has(ZZ.id))).filter((ZZ => this.mirror.has(ZZ.id))),
                removes: this.removes,
                adds: ZZ
              };
              this.texts = [], this.attributes = [], this.attributeMap = new WeakMap, this.generatedAttributes = new WeakMap, this.removes = [], this.addedSet = new Set, this.movedSet = new Set, this.droppedSet = new Set, this.removesSubTreeCache = new Set, this.movedMap = {}, (yZ.texts.length || yZ.attributes.length || yZ.removes.length || yZ.adds.length) && this.mutationCb(yZ)
            })), sf(this, "bufferBelongsToIframe", (ZZ => this.doc === ZZ.contentDocument)), sf(this, "genTextAreaValueMutation", (ZZ => {
              let fZ = this.attributeMap.get(ZZ);
              fZ || (fZ = {
                node: ZZ,
                attributes: {},
                styleDiff: {},
                _unchangedStyles: {}
              }, this.attributes.push(fZ), this.attributeMap.set(ZZ, fZ));
              const QZ = Array.from(LZ.childNodes(ZZ), (ZZ => LZ.textContent(ZZ) || "")).join("");
              fZ.attributes.value = of({
                element: ZZ,
                maskInputOptions: this.maskInputOptions,
                tagName: ZZ.tagName,
                type: Wf(ZZ),
                value: QZ,
                maskInputFn: this.maskInputFn
              })
            })), sf(this, "processMutation", (ZZ => {
              if (!JQ(ZZ.target, this.mirror, this.slimDOMOptions)) switch (ZZ.type) {
                case "characterData": {
                  const fZ = LZ.textContent(ZZ.target);
                  nQ(ZZ.target, this.blockClass, this.blockSelector, !1) || fZ === ZZ.oldValue || this.texts.push({
                    value: wf(ZZ.target, this.maskTextClass, this.maskTextSelector, !0) && fZ ? this.maskTextFn ? this.maskTextFn(fZ, oQ(ZZ.target)) : fZ.replace(/[\S]/g, "*") : fZ,
                    node: ZZ.target
                  });
                  break
                }
                case "attributes": {
                  var fZ;
                  const aZ = ZZ.target,
                    sZ = nf(aZ.tagName),
                    GZ = ZZ.attributeName,
                    pZ = null !== (fZ = ZZ.attributeNamespace) && void 0 !== fZ ? fZ : null;
                  let yZ = function(ZZ, fZ, QZ) {
                      if (!QZ) return fZ;
                      const aZ = ZZ.getAttributeNodeNS(QZ, fZ);
                      if (aZ) return aZ.name;
                      if ("http://www.w3.org/1999/xlink" === QZ) return `xlink:${fZ}`;
                      if ("http://www.w3.org/XML/1998/namespace" === QZ) return `xml:${fZ}`;
                      if ("http://www.w3.org/2000/xmlns/" === QZ) return "xmlns" === fZ ? fZ : `xmlns:${fZ}`;
                      const sZ = ZZ.lookupPrefix(QZ);
                      return sZ ? `${sZ}:${fZ}` : fZ
                    }(aZ, GZ, pZ),
                    rZ = pZ ? aZ.getAttributeNS(pZ, GZ) : ZZ.target.getAttribute(GZ);
                  if ("value" === yZ) {
                    const ZZ = aZ,
                      fZ = Wf(ZZ);
                    rZ = of({
                      element: ZZ,
                      maskInputOptions: this.maskInputOptions,
                      tagName: aZ.tagName,
                      type: fZ,
                      value: rZ,
                      maskInputFn: this.maskInputFn
                    })
                  }
                  if (nQ(ZZ.target, this.blockClass, this.blockSelector, !1) || rZ === ZZ.oldValue) return;
                  let NZ = this.attributeMap.get(ZZ.target);
                  const gZ = "iframe" === sZ && "src" === yZ;
                  if (gZ && !this.keepIframeSrcFn(rZ) && aZ.contentDocument) return;
                  if ("type" === yZ && "input" === sZ && "password" === (ZZ.oldValue || "").toLowerCase() && aZ.setAttribute("data-rr-is-password", "true"), !mf(sZ, yZ)) {
                    var QZ;
                    NZ || (NZ = {
                      node: ZZ.target,
                      attributes: {},
                      styleDiff: {},
                      _unchangedStyles: {}
                    }, this.attributes.push(NZ), this.attributeMap.set(ZZ.target, NZ));
                    const fZ = Rf(this.doc, sZ, nf(yZ), rZ, aZ, this.dataURLOptions);
                    if (gZ && !this.keepIframeSrcFn(rZ) && (yZ = "rr_src"), NZ.attributes[yZ] = fZ, null === (QZ = this.generatedAttributes.get(ZZ.target)) || void 0 === QZ || QZ.delete(yZ), "style" === yZ) {
                      if (!this.unattachedDoc) try {
                        this.unattachedDoc = document.implementation.createHTMLDocument()
                      } catch (ZZ) {
                        this.unattachedDoc = this.doc
                      }
                      const fZ = this.unattachedDoc.createElement("span"),
                        QZ = aZ.style;
                      ZZ.oldValue && (fZ.style.cssText = ZZ.oldValue);
                      for (const ZZ of Array.from(QZ)) {
                        const aZ = QZ.getPropertyValue(ZZ),
                          sZ = QZ.getPropertyPriority(ZZ);
                        aZ !== fZ.style.getPropertyValue(ZZ) || sZ !== fZ.style.getPropertyPriority(ZZ) ? NZ.styleDiff[ZZ] = "" === sZ ? aZ : [aZ, sZ] : NZ._unchangedStyles[ZZ] = [aZ, sZ]
                      }
                      for (const ZZ of Array.from(fZ.style)) "" === QZ.getPropertyValue(ZZ) && (NZ.styleDiff[ZZ] = !1)
                    } else if ("open" === yZ && "dialog" === sZ) {
                      NZ.attributes.rr_open_mode = aZ.matches("dialog:modal") ? "modal" : "non-modal";
                      let fZ = this.generatedAttributes.get(ZZ.target);
                      fZ || (fZ = new Set, this.generatedAttributes.set(ZZ.target, fZ)), fZ.add("rr_open_mode")
                    }
                  }
                  break
                }
                case "childList":
                  if (nQ(ZZ.target, this.blockClass, this.blockSelector, !0)) return;
                  if ("TEXTAREA" === ZZ.target.tagName) return void this.genTextAreaValueMutation(ZZ.target);
                  ZZ.addedNodes.forEach((fZ => this.genAdds(fZ, ZZ.target))), ZZ.removedNodes.forEach((fZ => {
                    const QZ = this.mirror.getId(fZ),
                      aZ = pf(ZZ.target) ? this.mirror.getId(LZ.host(ZZ.target)) : this.mirror.getId(ZZ.target);
                    nQ(ZZ.target, this.blockClass, this.blockSelector, !1) || JQ(fZ, this.mirror, this.slimDOMOptions) || ! function(ZZ, fZ) {
                      return -1 !== fZ.getId(ZZ)
                    }(fZ, this.mirror) || (this.addedSet.has(fZ) ? (HQ(this.addedSet, fZ), this.droppedSet.add(fZ)) : this.addedSet.has(ZZ.target) && -1 === QZ || cQ(ZZ.target, this.mirror) || (this.movedSet.has(fZ) && this.movedMap[tQ(QZ, aZ)] ? HQ(this.movedSet, fZ) : (this.removes.push({
                      parentId: aZ,
                      id: QZ,
                      isShadow: !(!pf(ZZ.target) || !yf(ZZ.target)) || void 0
                    }), function(ZZ, fZ) {
                      const QZ = [ZZ];
                      for (; QZ.length;) {
                        const ZZ = QZ.pop();
                        fZ.has(ZZ) || (fZ.add(ZZ), LZ.childNodes(ZZ).forEach((ZZ => QZ.push(ZZ))))
                      }
                    }(fZ, this.removesSubTreeCache))), this.mapRemoves.add(fZ))
                  }))
              }
            })), sf(this, "genAdds", ((ZZ, fZ) => {
              if (!this.processedNodeManager.inOtherBuffer(ZZ, this)) {
                if (this.addedSet.has(ZZ)) return this.addedSet.delete(ZZ), void this.addedSet.add(ZZ);
                if (!this.movedSet.has(ZZ)) {
                  if (this.mirror.hasNode(ZZ)) {
                    if (JQ(ZZ, this.mirror, this.slimDOMOptions)) return;
                    this.movedSet.add(ZZ);
                    let QZ = null;
                    fZ && this.mirror.hasNode(fZ) && (QZ = this.mirror.getId(fZ)), QZ && -1 !== QZ && (this.movedMap[tQ(this.mirror.getId(ZZ), QZ)] = !0)
                  } else this.addedSet.add(ZZ), this.droppedSet.delete(ZZ);
                  if (!nQ(ZZ, this.blockClass, this.blockSelector, !1)) {
                    if (ZZ.nodeType === ZZ.TEXT_NODE) return;
                    const fZ = LZ.childNodes(ZZ);
                    for (let ZZ = 0, QZ = fZ.length; QZ > ZZ; ZZ++) {
                      const QZ = fZ[ZZ];
                      QZ && this.genAdds(QZ)
                    }
                    if (SQ(ZZ)) {
                      const fZ = LZ.childNodes(LZ.shadowRoot(ZZ));
                      for (let QZ = 0, aZ = fZ.length; aZ > QZ; QZ++) {
                        const aZ = fZ[QZ];
                        aZ && (this.processedNodeManager.add(aZ, this), this.genAdds(aZ, ZZ))
                      }
                    }
                  }
                }
              }
            }))
          }
          init(ZZ) {
            ["mutationCb", "blockClass", "blockSelector", "maskTextClass", "maskTextSelector", "inlineStylesheet", "maskInputOptions", "maskTextFn", "maskInputFn", "maskAllElementAttributes", "maskAttributeFn", "keepIframeSrcFn", "recordCanvas", "canvasMaskingConfigured", "inlineImages", "slimDOMOptions", "dataURLOptions", "doc", "mirror", "iframeManager", "stylesheetManager", "shadowDomManager", "canvasManager", "processedNodeManager"].forEach((fZ => {
              this[fZ] = ZZ[fZ]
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
            for (const ZZ of this.mapRemoves) this.mapRemoves.delete(ZZ), this.mirror.removeNodeFromMap(ZZ)
          }
          isBlockedAtEmission(ZZ) {
            const fZ = this.blockClass,
              QZ = fZ && "string" != typeof fZ && (fZ.global || fZ.sticky) ? new RegExp(fZ) : null;
            for (; ZZ;) {
              if (QZ && (QZ.lastIndex = 0), nQ(ZZ, QZ || fZ, this.blockSelector, !0)) return !0;
              const aZ = "getRootNode" in ZZ ? LZ.getRootNode(ZZ) : null;
              ZZ = (null == aZ ? void 0 : aZ.nodeType) === Node.DOCUMENT_FRAGMENT_NODE ? LZ.host(aZ) : null
            }
            return !1
          }
        };

      function HQ(ZZ, fZ) {
        const QZ = [fZ];
        for (; QZ.length;) {
          const fZ = QZ.pop();
          if (ZZ.delete(fZ), fZ.nodeType === fZ.TEXT_NODE) continue;
          const aZ = LZ.childNodes(fZ);
          for (let ZZ = 0, sZ = aZ.length; sZ > ZZ; ZZ++) {
            const fZ = aZ[ZZ];
            fZ && QZ.push(fZ)
          }
        }
      }

      function PQ(ZZ, fZ, QZ) {
        return 0 !== ZZ.size && function(ZZ, fZ) {
          const QZ = LZ.parentNode(fZ);
          return !!QZ && ZZ.has(QZ)
        }(ZZ, fZ)
      }

      function UQ(ZZ, fZ) {
        if (0 === ZZ.size) return !1;
        let QZ = LZ.parentNode(fZ);
        for (; QZ;) {
          if (ZZ.has(QZ)) return !0;
          QZ = LZ.parentNode(QZ)
        }
        return !1
      }
      var kQ = function(ZZ) {
          let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "rrweb";
          return dQ ? function() {
            try {
              return ZZ(...arguments)
            } catch (ZZ) {
              if (dQ && !0 === dQ(ZZ, fZ)) return;
              throw ZZ
            }
          } : ZZ
        },
        VQ = [];

      function DQ(ZZ) {
        try {
          if ("composedPath" in ZZ) {
            const fZ = ZZ.composedPath();
            if (fZ.length) return fZ[0]
          } else if ("path" in ZZ && ZZ.path.length) return ZZ.path[0]
        } catch (ZZ) {}
        return ZZ && ZZ.target
      }

      function YQ(ZZ, fZ) {
        const QZ = new iQ;
        let aZ;
        QZ.init(ZZ);
        try {
          aZ = new(WZ())(kQ(QZ.processMutations.bind(QZ)));
          const sZ = {
            attributes: !0,
            attributeOldValue: !0,
            characterData: !0,
            characterDataOldValue: !0,
            childList: !0,
            subtree: !0
          };
          return ZZ.attributeFilter && ZZ.attributeFilter.length > 0 && (sZ.attributeFilter = ZZ.attributeFilter), aZ.observe(fZ, sZ), VQ.push(QZ), {
            observer: aZ,
            buffer: QZ
          }
        } catch (ZZ) {
          try {
            null == aZ || aZ.disconnect(), QZ.destroy(), QZ.reset()
          } catch (ZZ) {}
          throw ZZ
        }
      }

      function OQ(ZZ) {
        let {
          scrollCb: fZ,
          doc: QZ,
          mirror: aZ,
          blockClass: sZ,
          blockSelector: GZ,
          sampling: pZ
        } = ZZ;
        const yZ = new Map,
          rZ = ZZ => {
            const pZ = DQ(ZZ);
            if (!pZ || nQ(pZ, sZ, GZ, !0)) return;
            const rZ = aZ.getId(pZ);
            let NZ, gZ;
            if (pZ === QZ && QZ.defaultView) {
              const ZZ = qQ(QZ.defaultView);
              NZ = ZZ.left, gZ = ZZ.top
            } else NZ = pZ.scrollLeft, gZ = pZ.scrollTop;
            const IZ = `${NZ},${gZ}`;
            yZ.get(rZ) !== IZ && (yZ.set(rZ, IZ), fZ({
              id: rZ,
              x: NZ,
              y: gZ
            }))
          },
          NZ = [yQ("scroll", kQ(KQ(kQ((ZZ => rZ(ZZ))), pZ.scroll || 100)), QZ)];
        return "onscrollend" in QZ && NZ.push(yQ("scrollend", kQ(rZ), QZ)), () => NZ.forEach((ZZ => ZZ()))
      }

      function FQ(ZZ, fZ) {
        for (let QZ = VQ.length - 1; QZ >= 0; QZ--) {
          const aZ = VQ[QZ];
          if (!aZ) continue;
          let sZ = aZ.bufferBelongsToIframe(ZZ);
          !sZ && fZ && fZ.has(aZ.bufferDoc()) && (sZ = !0), sZ && (aZ.reset(), VQ.splice(QZ, 1))
        }
      }
      var TQ = ["INPUT", "TEXTAREA", "SELECT"],
        RQ = new WeakMap;

      function mQ(ZZ) {
        return function ZZ(fZ, QZ) {
          if (BQ("CSSGroupingRule") && fZ.parentRule instanceof CSSGroupingRule || BQ("CSSMediaRule") && fZ.parentRule instanceof CSSMediaRule || BQ("CSSSupportsRule") && fZ.parentRule instanceof CSSSupportsRule || BQ("CSSConditionRule") && fZ.parentRule instanceof CSSConditionRule) {
            const aZ = Array.from(fZ.parentRule.cssRules).indexOf(fZ);
            return QZ.unshift(aZ), ZZ(fZ.parentRule, QZ)
          }
          if (fZ.parentStyleSheet) {
            const ZZ = Array.from(fZ.parentStyleSheet.cssRules).indexOf(fZ);
            QZ.unshift(ZZ)
          }
          return QZ
        }(ZZ, [])
      }

      function lQ(ZZ, fZ, QZ) {
        let aZ, sZ;
        return ZZ ? (ZZ.ownerNode ? aZ = fZ.getId(ZZ.ownerNode) : sZ = QZ.getId(ZZ), {
          styleId: sZ,
          id: aZ
        }) : {}
      }

      function xQ(ZZ, fZ) {
        let {
          mirror: QZ,
          stylesheetManager: aZ
        } = ZZ;
        var sZ, GZ;
        let pZ = null;
        pZ = QZ.getId("#document" === fZ.nodeName ? fZ : LZ.host(fZ));
        const yZ = "#document" === fZ.nodeName ? null === (sZ = fZ.defaultView) || void 0 === sZ ? void 0 : sZ.Document : null === (GZ = fZ.ownerDocument) || void 0 === GZ || null === (GZ = GZ.defaultView) || void 0 === GZ ? void 0 : GZ.ShadowRoot,
          rZ = (null == yZ ? void 0 : yZ.prototype) ? Object.getOwnPropertyDescriptor(null == yZ ? void 0 : yZ.prototype, "adoptedStyleSheets") : void 0;
        return null !== pZ && -1 !== pZ && yZ && rZ ? (Object.defineProperty(fZ, "adoptedStyleSheets", {
          configurable: rZ.configurable,
          enumerable: rZ.enumerable,
          get() {
            var ZZ;
            return null === (ZZ = rZ.get) || void 0 === ZZ ? void 0 : ZZ.call(this)
          },
          set(ZZ) {
            let fZ;
            try {
              var QZ;
              fZ = null === (QZ = rZ.set) || void 0 === QZ ? void 0 : QZ.call(this, ZZ)
            } catch (ZZ) {
              if (ZZ && "object" == typeof ZZ && "NotAllowedError" === ZZ.name) return;
              throw ZZ
            }
            if (null !== pZ && -1 !== pZ) try {
              aZ.adoptStyleSheets(ZZ, pZ)
            } catch (ZZ) {}
            return fZ
          }
        }), kQ((() => {
          Object.defineProperty(fZ, "adoptedStyleSheets", {
            configurable: rZ.configurable,
            enumerable: rZ.enumerable,
            get: rZ.get,
            set: rZ.set
          })
        }))) : () => {}
      }
      var wQ = new Set;

      function jQ(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const QZ = ZZ.doc.defaultView;
        if (!QZ) return () => {};
        let sZ, GZ;
        ! function(ZZ, fZ) {
          const {
            mutationCb: QZ,
            mousemoveCb: aZ,
            mouseInteractionCb: sZ,
            scrollCb: GZ,
            viewportResizeCb: pZ,
            inputCb: yZ,
            mediaInteractionCb: rZ,
            styleSheetRuleCb: NZ,
            styleDeclarationCb: gZ,
            canvasMutationCb: IZ,
            fontCb: CZ,
            selectionCb: KZ,
            customElementCb: vZ
          } = ZZ;
          ZZ.mutationCb = function() {
            fZ.mutation && fZ.mutation(...arguments), QZ(...arguments)
          }, ZZ.mousemoveCb = function() {
            fZ.mousemove && fZ.mousemove(...arguments), aZ(...arguments)
          }, ZZ.mouseInteractionCb = function() {
            fZ.mouseInteraction && fZ.mouseInteraction(...arguments), sZ(...arguments)
          }, ZZ.scrollCb = function() {
            fZ.scroll && fZ.scroll(...arguments), GZ(...arguments)
          }, ZZ.viewportResizeCb = function() {
            fZ.viewportResize && fZ.viewportResize(...arguments), pZ(...arguments)
          }, ZZ.inputCb = function() {
            fZ.input && fZ.input(...arguments), yZ(...arguments)
          }, ZZ.mediaInteractionCb = function() {
            fZ.mediaInteaction && fZ.mediaInteaction(...arguments), rZ(...arguments)
          }, ZZ.styleSheetRuleCb = function() {
            fZ.styleSheetRule && fZ.styleSheetRule(...arguments), NZ(...arguments)
          }, ZZ.styleDeclarationCb = function() {
            fZ.styleDeclaration && fZ.styleDeclaration(...arguments), gZ(...arguments)
          }, ZZ.canvasMutationCb = function() {
            fZ.canvasMutation && fZ.canvasMutation(...arguments), IZ(...arguments)
          }, ZZ.fontCb = function() {
            fZ.font && fZ.font(...arguments), CZ(...arguments)
          }, ZZ.selectionCb = function() {
            fZ.selection && fZ.selection(...arguments), KZ(...arguments)
          }, ZZ.customElementCb = function() {
            fZ.customElement && fZ.customElement(...arguments), vZ(...arguments)
          }
        }(ZZ, fZ);
        const pZ = [],
          yZ = kQ((() => {
            try {
              if (GZ) try {
                GZ.destroy(), GZ.reset()
              } finally {
                const ZZ = VQ.indexOf(GZ); - 1 !== ZZ && VQ.splice(ZZ, 1)
              }
              ZZ.shadowDomManager.resetForDoc(ZZ.doc), null == sZ || sZ.disconnect()
            } finally {
              gQ(pZ)
            }
          })),
          IZ = (ZZ, fZ) => {
            const QZ = kQ((() => {
              try {
                return fZ()
              } catch (fZ) {
                throw wQ.add(ZZ), fZ
              }
            }))();
            "function" == typeof QZ && pZ.push(QZ)
          };
        try {
          if (ZZ.recordDOM && IZ("mutation", (() => {
              const fZ = YQ(ZZ, ZZ.doc);
              sZ = fZ.observer, GZ = fZ.buffer
            })), IZ("move", (() => function(ZZ) {
              let {
                mousemoveCb: fZ,
                sampling: QZ,
                doc: aZ,
                mirror: sZ
              } = ZZ;
              if (!1 === QZ.mousemove) return () => {};
              const GZ = "number" == typeof QZ.mousemove ? QZ.mousemove : 50,
                pZ = "number" == typeof QZ.mousemoveCallback ? QZ.mousemoveCallback : 500;
              let yZ, NZ = [];
              const gZ = KQ(kQ((ZZ => {
                  const QZ = Date.now() - yZ;
                  fZ(NZ.map((ZZ => (ZZ.timeOffset -= QZ, ZZ))), ZZ), NZ = [], yZ = null
                })), pZ),
                IZ = kQ(KQ(kQ((ZZ => {
                  const fZ = DQ(ZZ),
                    {
                      clientX: QZ,
                      clientY: aZ
                    } = bQ(ZZ) ? ZZ.changedTouches[0] : ZZ;
                  yZ || (yZ = uQ()), NZ.push({
                    x: QZ,
                    y: aZ,
                    id: sZ.getId(fZ),
                    timeOffset: uQ() - yZ
                  }), gZ("undefined" != typeof DragEvent && ZZ instanceof DragEvent ? rZ.Drag : ZZ instanceof MouseEvent ? rZ.MouseMove : rZ.TouchMove)
                })), GZ, {
                  trailing: !1
                })),
                CZ = [yQ("mousemove", IZ, aZ), yQ("touchmove", IZ, aZ), yQ("drag", IZ, aZ)];
              return kQ((() => {
                CZ.forEach((ZZ => ZZ()))
              }))
            }(ZZ))), IZ("mouseInteraction", (() => function(ZZ) {
              let {
                mouseInteractionCb: fZ,
                doc: QZ,
                mirror: sZ,
                blockClass: GZ,
                blockSelector: pZ,
                sampling: yZ
              } = ZZ;
              if (!1 === yZ.mouseInteraction) return () => {};
              const rZ = !0 === yZ.mouseInteraction || void 0 === yZ.mouseInteraction ? {} : yZ.mouseInteraction,
                IZ = [];
              let CZ = null;
              return Object.keys(NZ).filter((ZZ => Number.isNaN(Number(ZZ)) && !ZZ.endsWith("_Departed") && !1 !== rZ[ZZ])).forEach((ZZ => {
                let yZ = nf(ZZ);
                const rZ = (ZZ => QZ => {
                  const yZ = DQ(QZ);
                  if (nQ(yZ, GZ, pZ, !0)) return;
                  let rZ = null,
                    IZ = ZZ;
                  if ("pointerType" in QZ) {
                    switch (QZ.pointerType) {
                      case "mouse":
                        rZ = gZ.Mouse;
                        break;
                      case "touch":
                        rZ = gZ.Touch;
                        break;
                      case "pen":
                        rZ = gZ.Pen
                    }
                    rZ === gZ.Touch && (NZ[ZZ] === NZ.MouseDown ? IZ = "TouchStart" : NZ[ZZ] === NZ.MouseUp && (IZ = "TouchEnd"))
                  } else bQ(QZ) && (rZ = gZ.Touch);
                  null !== rZ ? (CZ = rZ, (IZ.startsWith("Touch") && rZ === gZ.Touch || IZ.startsWith("Mouse") && rZ === gZ.Mouse) && (rZ = null)) : NZ[ZZ] === NZ.Click && (rZ = CZ, CZ = null);
                  const KZ = bQ(QZ) ? QZ.changedTouches[0] : QZ;
                  if (!KZ) return;
                  const vZ = sZ.getId(yZ),
                    {
                      clientX: uZ,
                      clientY: qZ
                    } = KZ;
                  kQ(fZ)(aZ({
                    type: NZ[IZ],
                    id: vZ,
                    x: uZ,
                    y: qZ
                  }, null !== rZ && {
                    pointerType: rZ
                  }))
                })(ZZ);
                if (window.PointerEvent) switch (NZ[ZZ]) {
                  case NZ.MouseDown:
                  case NZ.MouseUp:
                    yZ = yZ.replace("mouse", "pointer");
                    break;
                  case NZ.TouchStart:
                  case NZ.TouchEnd:
                    return
                }
                IZ.push(yQ(yZ, rZ, QZ))
              })), kQ((() => {
                IZ.forEach((ZZ => ZZ()))
              }))
            }(ZZ))), IZ("scroll", (() => OQ(ZZ))), IZ("viewportResize", (() => function(ZZ, fZ) {
              let {
                viewportResizeCb: QZ
              } = ZZ, {
                win: aZ
              } = fZ, sZ = -1, GZ = -1;
              return yQ("resize", kQ(KQ(kQ((() => {
                const ZZ = zQ(),
                  fZ = hQ();
                sZ === ZZ && GZ === fZ || (QZ({
                  width: Number(fZ),
                  height: Number(ZZ)
                }), sZ = ZZ, GZ = fZ)
              })), 200)), aZ)
            }(ZZ, {
              win: QZ
            }))), IZ("input", (() => function(ZZ) {
              let {
                inputCb: fZ,
                doc: QZ,
                mirror: sZ,
                blockClass: GZ,
                blockSelector: pZ,
                ignoreClass: yZ,
                ignoreSelector: rZ,
                maskInputOptions: NZ,
                maskInputFn: gZ,
                sampling: IZ,
                userTriggeredOnInput: CZ
              } = ZZ;

              function KZ(ZZ) {
                let fZ = DQ(ZZ);
                const aZ = ZZ.isTrusted,
                  sZ = QZ.defaultView;
                if (fZ && sZ && !(fZ instanceof sZ.HTMLElement)) return;
                const IZ = fZ && fZ.tagName;
                if (fZ && "OPTION" === IZ && (fZ = LZ.parentElement(fZ)), !fZ || !IZ || 0 > TQ.indexOf(IZ) || nQ(fZ, GZ, pZ, !0)) return;
                if (fZ.classList.contains(yZ) || rZ && fZ.matches(rZ)) return;
                let KZ = fZ.value,
                  uZ = !1;
                const qZ = Wf(fZ) || "";
                "radio" === qZ || "checkbox" === qZ ? uZ = fZ.checked : (NZ[IZ.toLowerCase()] || NZ[qZ]) && (KZ = of({
                  element: fZ,
                  maskInputOptions: NZ,
                  tagName: IZ,
                  type: qZ,
                  value: KZ,
                  maskInputFn: gZ
                })), vZ(fZ, CZ ? {
                  text: KZ,
                  isChecked: uZ,
                  userTriggered: aZ
                } : {
                  text: KZ,
                  isChecked: uZ
                });
                const zZ = fZ.name;
                "radio" === qZ && zZ && uZ && QZ.querySelectorAll(`input[type="radio"][name="${zZ}"]`).forEach((ZZ => {
                  if (ZZ !== fZ) {
                    const fZ = ZZ.value;
                    vZ(ZZ, CZ ? {
                      text: fZ,
                      isChecked: !uZ,
                      userTriggered: !1
                    } : {
                      text: fZ,
                      isChecked: !uZ
                    })
                  }
                }))
              }

              function vZ(ZZ, QZ) {
                const GZ = RQ.get(ZZ);
                if (!GZ || GZ.text !== QZ.text || GZ.isChecked !== QZ.isChecked) {
                  RQ.set(ZZ, QZ);
                  const GZ = sZ.getId(ZZ);
                  kQ(fZ)(aZ(aZ({}, QZ), {}, {
                    id: GZ
                  }))
                }
              }
              const uZ = ("last" === IZ.input ? ["change"] : ["input", "change"]).map((ZZ => yQ(ZZ, kQ(KZ), QZ))),
                qZ = QZ.defaultView;
              if (!qZ) return () => {
                uZ.forEach((ZZ => ZZ()))
              };
              const zZ = qZ.Object.getOwnPropertyDescriptor(qZ.HTMLInputElement.prototype, "value");
              return zZ && zZ.set && uZ.push(...[
                [qZ.HTMLInputElement.prototype, "value"],
                [qZ.HTMLInputElement.prototype, "checked"],
                [qZ.HTMLSelectElement.prototype, "value"],
                [qZ.HTMLTextAreaElement.prototype, "value"],
                [qZ.HTMLSelectElement.prototype, "selectedIndex"],
                [qZ.HTMLOptionElement.prototype, "selected"]
              ].map((ZZ => vQ(ZZ[0], ZZ[1], {
                set() {
                  kQ(KZ)({
                    target: this,
                    isTrusted: !1
                  })
                }
              }, !1, qZ)))), kQ((() => {
                gQ(uZ)
              }))
            }(ZZ))), IZ("mediaInteraction", (() => function(ZZ) {
              let {
                mediaInteractionCb: fZ,
                blockClass: QZ,
                blockSelector: aZ,
                mirror: sZ,
                sampling: GZ,
                doc: pZ
              } = ZZ;
              const yZ = kQ((ZZ => KQ(kQ((GZ => {
                  const pZ = DQ(GZ);
                  if (!pZ || nQ(pZ, QZ, aZ, !0)) return;
                  const {
                    currentTime: yZ,
                    volume: rZ,
                    muted: NZ,
                    playbackRate: gZ,
                    loop: IZ
                  } = pZ;
                  fZ({
                    type: ZZ,
                    id: sZ.getId(pZ),
                    currentTime: yZ,
                    volume: rZ,
                    muted: NZ,
                    playbackRate: gZ,
                    loop: IZ
                  })
                })), GZ.media || 500))),
                rZ = [yQ("play", yZ(CZ.Play), pZ), yQ("pause", yZ(CZ.Pause), pZ), yQ("seeked", yZ(CZ.Seeked), pZ), yQ("volumechange", yZ(CZ.VolumeChange), pZ), yQ("ratechange", yZ(CZ.RateChange), pZ)];
              return kQ((() => {
                rZ.forEach((ZZ => ZZ()))
              }))
            }(ZZ))), ZZ.recordDOM) {
            const fZ = function(ZZ) {
              const fZ = new Map,
                QZ = new Set;
              let aZ = !0;
              const sZ = ZZ => {
                  if (aZ) try {
                    ZZ()
                  } catch (ZZ) {}
                },
                GZ = ZZ => {
                  var QZ;
                  const aZ = fZ.get(ZZ);
                  if (aZ) {
                    for (; null === (QZ = aZ[0]) || void 0 === QZ ? void 0 : QZ.ready;) {
                      const ZZ = aZ.shift();
                      (null == ZZ ? void 0 : ZZ.emit) && sZ(ZZ.emit)
                    }
                    0 === aZ.length && fZ.delete(ZZ)
                  }
                };
              return {
                queueMutation(ZZ, QZ) {
                  if (!ZZ) return void sZ(QZ);
                  const aZ = fZ.get(ZZ);
                  aZ ? (aZ.push({
                    emit: QZ,
                    ready: !0
                  }), GZ(ZZ)) : sZ(QZ)
                },
                queuePendingMutation(pZ, yZ, rZ) {
                  if (!aZ) return () => {};
                  let NZ = fZ.get(pZ);
                  NZ || (NZ = [], fZ.set(pZ, NZ));
                  const gZ = {
                    emit: yZ,
                    ready: !1
                  };
                  NZ.push(gZ);
                  let IZ, CZ = !1,
                    KZ = !1;
                  const vZ = () => {
                    CZ || KZ || (CZ = !0, void 0 !== IZ && QZ.delete(IZ), gZ.ready = !0, gZ.emit = void 0, GZ(pZ))
                  };
                  try {
                    IZ = ZZ.setTimeout(vZ, 5e3), CZ || KZ ? ZZ.clearTimeout(IZ) : QZ.add(IZ)
                  } catch (ZZ) {
                    vZ()
                  }
                  return fZ => {
                    !KZ && aZ && (KZ = !0, void 0 !== IZ && (ZZ.clearTimeout(IZ), QZ.delete(IZ)), CZ ? fZ && sZ(rZ) : (gZ.ready = !0, fZ || (gZ.emit = void 0), GZ(pZ)))
                  }
                },
                reset() {
                  aZ = !1, QZ.forEach((fZ => ZZ.clearTimeout(fZ))), QZ.clear(), fZ.clear()
                }
              }
            }(QZ);
            pZ.push(fZ.reset), IZ("styleSheet", (() => function(ZZ, fZ) {
              let {
                styleSheetRuleCb: QZ,
                mirror: aZ,
                stylesheetManager: sZ
              } = ZZ, {
                win: GZ,
                mutationQueue: pZ
              } = fZ;
              if (!GZ.CSSStyleSheet || !GZ.CSSStyleSheet.prototype) return () => {};
              const yZ = GZ.CSSStyleSheet.prototype.insertRule;
              GZ.CSSStyleSheet.prototype.insertRule = new Proxy(yZ, {
                apply: kQ(((ZZ, fZ, GZ) => {
                  const [yZ] = GZ, rZ = ZZ.apply(fZ, GZ);
                  sZ.onCssomSheetMutation(fZ);
                  const {
                    id: NZ,
                    styleId: gZ
                  } = lQ(fZ, aZ, sZ.styleMirror);
                  return (NZ && -1 !== NZ || gZ && -1 !== gZ) && pZ.queueMutation(fZ, (() => QZ({
                    id: NZ,
                    styleId: gZ,
                    adds: [{
                      rule: yZ,
                      index: rZ
                    }]
                  }))), rZ
                }), "host")
              }), GZ.CSSStyleSheet.prototype.addRule = function(ZZ, fZ) {
                let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.cssRules.length;
                return GZ.CSSStyleSheet.prototype.insertRule.apply(this, [`${ZZ} { ${fZ} }`, QZ])
              };
              const rZ = GZ.CSSStyleSheet.prototype.deleteRule;
              let NZ, gZ;
              GZ.CSSStyleSheet.prototype.deleteRule = new Proxy(rZ, {
                apply: kQ(((ZZ, fZ, GZ) => {
                  const [yZ] = GZ, rZ = ZZ.apply(fZ, GZ);
                  sZ.onCssomSheetMutation(fZ);
                  const {
                    id: NZ,
                    styleId: gZ
                  } = lQ(fZ, aZ, sZ.styleMirror);
                  return (NZ && -1 !== NZ || gZ && -1 !== gZ) && pZ.queueMutation(fZ, (() => QZ({
                    id: NZ,
                    styleId: gZ,
                    removes: [{
                      index: yZ
                    }]
                  }))), rZ
                }), "host")
              }), GZ.CSSStyleSheet.prototype.removeRule = function(ZZ) {
                return GZ.CSSStyleSheet.prototype.deleteRule.apply(this, [ZZ])
              }, GZ.CSSStyleSheet.prototype.replace && (NZ = GZ.CSSStyleSheet.prototype.replace, GZ.CSSStyleSheet.prototype.replace = new Proxy(NZ, {
                apply: kQ(((ZZ, fZ, GZ) => {
                  const [yZ] = GZ, rZ = ZZ.apply(fZ, GZ);
                  try {
                    const ZZ = null == rZ ? void 0 : rZ.then;
                    if (fZ.ownerNode || !rZ || "function" != typeof ZZ) return rZ;
                    sZ.onCssomSheetMutation(fZ);
                    const {
                      id: GZ,
                      styleId: NZ
                    } = lQ(fZ, aZ, sZ.styleMirror);
                    if (!(GZ && -1 !== GZ || NZ && -1 !== NZ)) return rZ;
                    const gZ = pZ.queuePendingMutation(fZ, (() => QZ({
                      id: GZ,
                      styleId: NZ,
                      replace: yZ
                    })), (() => {
                      const ZZ = If(fZ);
                      null !== ZZ && QZ({
                        id: GZ,
                        styleId: NZ,
                        replace: ZZ
                      })
                    }));
                    try {
                      ZZ.call(rZ, (() => gZ(!0)), (() => gZ(!1)))
                    } catch (QZ) {
                      gZ(!1)
                    }
                  } catch (QZ) {}
                  return rZ
                }), "host")
              })), GZ.CSSStyleSheet.prototype.replaceSync && (gZ = GZ.CSSStyleSheet.prototype.replaceSync, GZ.CSSStyleSheet.prototype.replaceSync = new Proxy(gZ, {
                apply: kQ(((ZZ, fZ, GZ) => {
                  const [yZ] = GZ, rZ = ZZ.apply(fZ, GZ);
                  sZ.onCssomSheetMutation(fZ);
                  const {
                    id: NZ,
                    styleId: gZ
                  } = lQ(fZ, aZ, sZ.styleMirror);
                  return (NZ && -1 !== NZ || gZ && -1 !== gZ) && pZ.queueMutation(fZ, (() => QZ({
                    id: NZ,
                    styleId: gZ,
                    replaceSync: yZ
                  }))), rZ
                }), "host")
              }));
              const IZ = {};
              Za("CSSGroupingRule") ? IZ.CSSGroupingRule = GZ.CSSGroupingRule : (Za("CSSMediaRule") && (IZ.CSSMediaRule = GZ.CSSMediaRule), Za("CSSConditionRule") && (IZ.CSSConditionRule = GZ.CSSConditionRule), Za("CSSSupportsRule") && (IZ.CSSSupportsRule = GZ.CSSSupportsRule));
              const CZ = {};
              return Object.entries(IZ).forEach((ZZ => {
                let [fZ, GZ] = ZZ;
                CZ[fZ] = {
                  insertRule: GZ.prototype.insertRule,
                  deleteRule: GZ.prototype.deleteRule
                }, GZ.prototype.insertRule = new Proxy(CZ[fZ].insertRule, {
                  apply: kQ(((ZZ, fZ, GZ) => {
                    const [yZ] = GZ, rZ = ZZ.apply(fZ, GZ);
                    sZ.onCssomSheetMutation(fZ.parentStyleSheet);
                    const {
                      id: NZ,
                      styleId: gZ
                    } = lQ(fZ.parentStyleSheet, aZ, sZ.styleMirror);
                    if (fZ.parentStyleSheet && (NZ && -1 !== NZ || gZ && -1 !== gZ)) {
                      const ZZ = [...mQ(fZ), rZ];
                      pZ.queueMutation(fZ.parentStyleSheet, (() => QZ({
                        id: NZ,
                        styleId: gZ,
                        adds: [{
                          rule: yZ,
                          index: ZZ
                        }]
                      })))
                    }
                    return rZ
                  }), "host")
                }), GZ.prototype.deleteRule = new Proxy(CZ[fZ].deleteRule, {
                  apply: kQ(((ZZ, fZ, GZ) => {
                    const [yZ] = GZ, rZ = ZZ.apply(fZ, GZ);
                    sZ.onCssomSheetMutation(fZ.parentStyleSheet);
                    const {
                      id: NZ,
                      styleId: gZ
                    } = lQ(fZ.parentStyleSheet, aZ, sZ.styleMirror);
                    if (fZ.parentStyleSheet && (NZ && -1 !== NZ || gZ && -1 !== gZ)) {
                      const ZZ = [...mQ(fZ), yZ];
                      pZ.queueMutation(fZ.parentStyleSheet, (() => QZ({
                        id: NZ,
                        styleId: gZ,
                        removes: [{
                          index: ZZ
                        }]
                      })))
                    }
                    return rZ
                  }), "host")
                })
              })), kQ((() => {
                GZ.CSSStyleSheet.prototype.insertRule = yZ, GZ.CSSStyleSheet.prototype.deleteRule = rZ, NZ && (GZ.CSSStyleSheet.prototype.replace = NZ), gZ && (GZ.CSSStyleSheet.prototype.replaceSync = gZ), Object.entries(IZ).forEach((ZZ => {
                  let [fZ, QZ] = ZZ;
                  QZ.prototype.insertRule = CZ[fZ].insertRule, QZ.prototype.deleteRule = CZ[fZ].deleteRule
                }))
              }))
            }(ZZ, {
              win: QZ,
              mutationQueue: fZ
            }))), IZ("adoptedStyleSheet", (() => xQ(ZZ, ZZ.doc))), IZ("styleDeclaration", (() => function(ZZ, fZ) {
              let {
                styleDeclarationCb: QZ,
                mirror: aZ,
                ignoreCSSAttributes: sZ,
                stylesheetManager: GZ
              } = ZZ, {
                win: pZ,
                mutationQueue: yZ
              } = fZ;
              const rZ = pZ.CSSStyleDeclaration.prototype.setProperty;
              pZ.CSSStyleDeclaration.prototype.setProperty = new Proxy(rZ, {
                apply: kQ(((ZZ, fZ, pZ) => {
                  var rZ;
                  const [NZ, gZ, IZ] = pZ, CZ = ZZ.apply(fZ, pZ);
                  if (sZ.has(NZ)) return CZ;
                  const KZ = null === (rZ = fZ.parentRule) || void 0 === rZ ? void 0 : rZ.parentStyleSheet;
                  GZ.onCssomSheetMutation(KZ);
                  const {
                    id: vZ,
                    styleId: uZ
                  } = lQ(KZ, aZ, GZ.styleMirror);
                  if (vZ && -1 !== vZ || uZ && -1 !== uZ) {
                    const ZZ = mQ(fZ.parentRule);
                    yZ.queueMutation(KZ, (() => QZ({
                      id: vZ,
                      styleId: uZ,
                      set: {
                        property: NZ,
                        value: gZ,
                        priority: IZ
                      },
                      index: ZZ
                    })))
                  }
                  return CZ
                }), "host")
              });
              const NZ = pZ.CSSStyleDeclaration.prototype.removeProperty;
              return pZ.CSSStyleDeclaration.prototype.removeProperty = new Proxy(NZ, {
                apply: kQ(((ZZ, fZ, pZ) => {
                  var rZ;
                  const [NZ] = pZ, gZ = ZZ.apply(fZ, pZ);
                  if (sZ.has(NZ)) return gZ;
                  const IZ = null === (rZ = fZ.parentRule) || void 0 === rZ ? void 0 : rZ.parentStyleSheet;
                  GZ.onCssomSheetMutation(IZ);
                  const {
                    id: CZ,
                    styleId: KZ
                  } = lQ(IZ, aZ, GZ.styleMirror);
                  if (CZ && -1 !== CZ || KZ && -1 !== KZ) {
                    const ZZ = mQ(fZ.parentRule);
                    yZ.queueMutation(IZ, (() => QZ({
                      id: CZ,
                      styleId: KZ,
                      remove: {
                        property: NZ
                      },
                      index: ZZ
                    })))
                  }
                  return gZ
                }), "host")
              }), kQ((() => {
                pZ.CSSStyleDeclaration.prototype.setProperty = rZ, pZ.CSSStyleDeclaration.prototype.removeProperty = NZ
              }))
            }(ZZ, {
              win: QZ,
              mutationQueue: fZ
            }))), ZZ.collectFonts && IZ("font", (() => function(ZZ) {
              let {
                fontCb: fZ,
                doc: QZ
              } = ZZ;
              const aZ = QZ.defaultView;
              if (!aZ) return () => {};
              const sZ = [],
                GZ = new WeakMap,
                pZ = aZ.FontFace;
              aZ.FontFace = function(ZZ, fZ, QZ) {
                const aZ = new pZ(ZZ, fZ, QZ);
                return GZ.set(aZ, {
                  family: ZZ,
                  buffer: "string" != typeof fZ,
                  descriptors: QZ,
                  fontSource: "string" == typeof fZ ? fZ : JSON.stringify(Array.from(new Uint8Array(fZ)))
                }), aZ
              };
              const yZ = SZ(QZ.fonts, "add", (function(ZZ) {
                return function(QZ) {
                  return setTimeout(kQ((() => {
                    const ZZ = GZ.get(QZ);
                    ZZ && (fZ(ZZ), GZ.delete(QZ))
                  })), 0), ZZ.apply(this, [QZ])
                }
              }));
              return sZ.push((() => {
                aZ.FontFace = pZ
              })), sZ.push(yZ), kQ((() => {
                sZ.forEach((ZZ => ZZ()))
              }))
            }(ZZ)))
          }
          IZ("selection", (() => function(ZZ) {
            const {
              doc: fZ,
              mirror: QZ,
              blockClass: aZ,
              blockSelector: sZ,
              selectionCb: GZ
            } = ZZ;
            let pZ = !0;
            const yZ = kQ((() => {
              const ZZ = fZ.getSelection();
              if (!ZZ || pZ && (null == ZZ ? void 0 : ZZ.isCollapsed)) return;
              pZ = ZZ.isCollapsed || !1;
              const yZ = [],
                rZ = ZZ.rangeCount || 0;
              for (let fZ = 0; rZ > fZ; fZ++) {
                const {
                  startContainer: GZ,
                  startOffset: pZ,
                  endContainer: rZ,
                  endOffset: NZ
                } = ZZ.getRangeAt(fZ);
                nQ(GZ, aZ, sZ, !0) || nQ(rZ, aZ, sZ, !0) || yZ.push({
                  start: QZ.getId(GZ),
                  startOffset: pZ,
                  end: QZ.getId(rZ),
                  endOffset: NZ
                })
              }
              GZ({
                PC: yZ
              })
            }));
            return yZ(), yQ("selectionchange", yZ)
          }(ZZ))), IZ("customElement", (() => function(ZZ) {
            let {
              doc: fZ,
              customElementCb: QZ
            } = ZZ;
            const aZ = fZ.defaultView;
            return aZ && aZ.customElements ? SZ(aZ.customElements, "define", (function(ZZ) {
              return function(fZ, aZ, sZ) {
                try {
                  QZ({
                    define: {
                      name: fZ
                    }
                  })
                } catch (ZZ) {
                  console.warn(`Custom element callback failed for ${fZ}`)
                }
                return ZZ.apply(this, [fZ, aZ, sZ])
              }
            })) : () => {}
          }(ZZ)));
          for (const fZ of ZZ.plugins) IZ(`plugin:${fZ.name}`, (() => fZ.observer(fZ.callback, QZ, fZ.options)))
        } catch (ZZ) {
          try {
            yZ()
          } catch (ZZ) {}
          throw ZZ
        }
        return yZ
      }

      function BQ(ZZ) {
        return void 0 !== window[ZZ]
      }

      function Za(ZZ) {
        return Boolean(void 0 !== window[ZZ] && window[ZZ].prototype && "insertRule" in window[ZZ].prototype && "deleteRule" in window[ZZ].prototype)
      }
      var fa = class {
          constructor(ZZ) {
            sf(this, "generateIdFn", void 0), sf(this, "iframeRemoteIdToLocalIdMap", new WeakMap), sf(this, "iframeLocalIdToRemoteIdMap", new WeakMap), this.generateIdFn = ZZ
          }
          getId(ZZ, fZ, QZ, aZ) {
            if (0 > fZ) return fZ;
            const sZ = QZ || this.getRemoteIdToLocalIdMap(ZZ),
              GZ = aZ || this.getLocalIdToRemoteIdMap(ZZ);
            let pZ = sZ.get(fZ);
            return void 0 === pZ && (pZ = this.generateIdFn(), sZ.set(fZ, pZ), GZ.set(pZ, fZ)), pZ
          }
          getIds(ZZ, fZ) {
            const QZ = this.getRemoteIdToLocalIdMap(ZZ),
              aZ = this.getLocalIdToRemoteIdMap(ZZ);
            return fZ.map((fZ => this.getId(ZZ, fZ, QZ, aZ)))
          }
          getRemoteId(ZZ, fZ, QZ) {
            var aZ;
            return "number" != typeof fZ || 0 > fZ ? fZ : null !== (aZ = (QZ || this.getLocalIdToRemoteIdMap(ZZ)).get(fZ)) && void 0 !== aZ ? aZ : -1
          }
          getRemoteIds(ZZ, fZ) {
            const QZ = this.getLocalIdToRemoteIdMap(ZZ);
            return fZ.map((fZ => this.getRemoteId(ZZ, fZ, QZ)))
          }
          reset(ZZ) {
            if (!ZZ) return this.iframeRemoteIdToLocalIdMap = new WeakMap, void(this.iframeLocalIdToRemoteIdMap = new WeakMap);
            this.iframeRemoteIdToLocalIdMap.delete(ZZ), this.iframeLocalIdToRemoteIdMap.delete(ZZ)
          }
          getRemoteIdToLocalIdMap(ZZ) {
            let fZ = this.iframeRemoteIdToLocalIdMap.get(ZZ);
            return fZ || (fZ = new Map, this.iframeRemoteIdToLocalIdMap.set(ZZ, fZ)), fZ
          }
          getLocalIdToRemoteIdMap(ZZ) {
            let fZ = this.iframeLocalIdToRemoteIdMap.get(ZZ);
            return fZ || (fZ = new Map, this.iframeLocalIdToRemoteIdMap.set(ZZ, fZ)), fZ
          }
        },
        Qa = class {
          constructor(ZZ) {
            sf(this, "iframes", new WeakMap), sf(this, "crossOriginIframeMap", new WeakMap), sf(this, "crossOriginIframeMirror", new fa(Uf)), sf(this, "crossOriginIframeStyleMirror", void 0), sf(this, "crossOriginIframeRootIdMap", new WeakMap), sf(this, "mirror", void 0), sf(this, "mutationCb", void 0), sf(this, "wrappedEmit", void 0), sf(this, "loadListener", void 0), sf(this, "pageHideListener", void 0), sf(this, "stylesheetManager", void 0), sf(this, "recordCrossOriginIframes", void 0), sf(this, "messageHandler", void 0), sf(this, "nestedIframeListeners", new Map), sf(this, "attachedWindows", new WeakMap), sf(this, "attachedDocuments", new WeakMap), sf(this, "attachedIframes", new Map), sf(this, "loadListenerDisposers", new WeakMap), sf(this, "iframeElementsById", new Map), sf(this, "pageHideHandlers", new WeakMap), this.mutationCb = ZZ.mutationCb, this.wrappedEmit = ZZ.wrappedEmit, this.stylesheetManager = ZZ.stylesheetManager, this.recordCrossOriginIframes = ZZ.recordCrossOriginIframes, this.crossOriginIframeStyleMirror = new fa(this.stylesheetManager.styleMirror.generateId.bind(this.stylesheetManager.styleMirror)), this.mirror = ZZ.mirror, this.messageHandler = this.handleMessage.bind(this), this.recordCrossOriginIframes && window.addEventListener("message", this.messageHandler)
          }
          addIframe(ZZ) {
            this.iframes.set(ZZ, !0), ZZ.contentWindow && this.crossOriginIframeMap.set(ZZ.contentWindow, ZZ)
          }
          registerLoadListenerDisposer(ZZ, fZ) {
            let QZ = this.loadListenerDisposers.get(ZZ);
            QZ || (QZ = new Set, this.loadListenerDisposers.set(ZZ, QZ)), QZ.add(fZ);
            const aZ = this.mirror.getId(ZZ); - 1 !== aZ && this.iframeElementsById.set(aZ, ZZ)
          }
          getIframeElementById(ZZ) {
            var fZ, QZ, aZ;
            return null !== (fZ = null !== (QZ = null === (aZ = this.attachedIframes.get(ZZ)) || void 0 === aZ ? void 0 : aZ.element) && void 0 !== QZ ? QZ : this.iframeElementsById.get(ZZ)) && void 0 !== fZ ? fZ : null
          }
          forgetIframeId(ZZ) {
            this.attachedIframes.delete(ZZ), this.iframeElementsById.delete(ZZ)
          }
          disposeLoadListeners(ZZ) {
            const fZ = this.loadListenerDisposers.get(ZZ);
            fZ && (fZ.forEach((ZZ => NQ(ZZ))), this.loadListenerDisposers.delete(ZZ))
          }
          removePageHideListener(ZZ) {
            const fZ = this.pageHideHandlers.get(ZZ);
            fZ && (fZ.forEach((ZZ => {
              let {
                win: fZ,
                handler: QZ
              } = ZZ;
              rQ(fZ, "pagehide", QZ)
            })), this.pageHideHandlers.delete(ZZ))
          }
          addLoadListener(ZZ) {
            this.loadListener = ZZ
          }
          addPageHideListener(ZZ) {
            this.pageHideListener = ZZ
          }
          removeLoadListener() {
            this.loadListener = void 0
          }
          trackIframeContent(ZZ, fZ) {
            const QZ = this.mirror.getId(ZZ);
            return this.attachedIframes.set(QZ, {
              element: ZZ,
              content: fZ
            }), QZ
          }
          attachIframe(ZZ, fZ) {
            var QZ;
            const aZ = this.trackIframeContent(ZZ, fZ);
            if (ZZ.contentDocument) {
              let fZ = this.attachedDocuments.get(ZZ);
              fZ || (fZ = new Set, this.attachedDocuments.set(ZZ, fZ)), fZ.add(ZZ.contentDocument)
            }
            this.mutationCb({
              adds: [{
                parentId: aZ,
                nextId: null,
                node: fZ
              }],
              removes: [],
              texts: [],
              attributes: [],
              isAttachIframe: !0
            });
            const sZ = ZZ.contentWindow;
            if (this.recordCrossOriginIframes && sZ && !this.nestedIframeListeners.has(sZ)) {
              const fZ = this.handleMessage.bind(this);
              NQ((() => {
                sZ.addEventListener("message", fZ), this.nestedIframeListeners.set(sZ, fZ);
                let QZ = this.attachedWindows.get(ZZ);
                QZ || (QZ = new Set, this.attachedWindows.set(ZZ, QZ)), QZ.add(sZ)
              }))
            }
            NQ((() => {
              const fZ = ZZ.contentWindow;
              if (!fZ) return;
              let QZ = this.pageHideHandlers.get(ZZ);
              if (QZ)
                for (const ZZ of QZ)
                  if (ZZ.win === fZ) return;
              const aZ = () => {
                var fZ;
                null === (fZ = this.pageHideListener) || void 0 === fZ || fZ.call(this, ZZ), ZZ.contentDocument && this.mirror.removeNodeFromMap(ZZ.contentDocument)
              };
              fZ.addEventListener("pagehide", aZ), QZ || (QZ = new Set, this.pageHideHandlers.set(ZZ, QZ)), QZ.add({
                win: fZ,
                handler: aZ
              })
            })), null === (QZ = this.loadListener) || void 0 === QZ || QZ.call(this, ZZ), ZZ.contentDocument && ZZ.contentDocument.adoptedStyleSheets && ZZ.contentDocument.adoptedStyleSheets.length > 0 && this.stylesheetManager.adoptStyleSheets(ZZ.contentDocument.adoptedStyleSheets, this.mirror.getId(ZZ.contentDocument))
          }
          handleMessage(ZZ) {
            const fZ = ZZ;
            if ("rrweb" !== fZ.data.type || fZ.origin !== fZ.data.origin) return;
            if (!ZZ.source) return;
            const QZ = this.crossOriginIframeMap.get(ZZ.source);
            if (!QZ) return;
            const aZ = this.transformCrossOriginEvent(QZ, fZ.data.event);
            aZ && this.wrappedEmit(aZ, fZ.data.isCheckout)
          }
          transformCrossOriginEvent(ZZ, fZ) {
            switch (fZ.type) {
              case yZ.FullSnapshot: {
                this.crossOriginIframeMirror.reset(ZZ), this.crossOriginIframeStyleMirror.reset(ZZ), this.replaceIdOnNode(fZ.data.node, ZZ);
                const QZ = fZ.data.node.id;
                return this.crossOriginIframeRootIdMap.set(ZZ, QZ), this.patchRootIdOnNode(fZ.data.node, QZ), this.trackIframeContent(ZZ, fZ.data.node), {
                  timestamp: fZ.timestamp,
                  type: yZ.IncrementalSnapshot,
                  data: {
                    source: rZ.Mutation,
                    adds: [{
                      parentId: this.mirror.getId(ZZ),
                      nextId: null,
                      node: fZ.data.node
                    }],
                    removes: [],
                    texts: [],
                    attributes: [],
                    isAttachIframe: !0
                  }
                }
              }
              case yZ.Meta:
              case yZ.Load:
              case yZ.DomContentLoaded:
                return !1;
              case yZ.Plugin:
                return fZ;
              case yZ.Custom:
                return this.replaceIds(fZ.data.payload, ZZ, ["id", "parentId", "previousId", "nextId"]), fZ;
              case yZ.IncrementalSnapshot:
                switch (fZ.data.source) {
                  case rZ.Mutation:
                    return fZ.data.adds.forEach((fZ => {
                      this.replaceIds(fZ, ZZ, ["parentId", "nextId", "previousId"]), this.replaceIdOnNode(fZ.node, ZZ);
                      const QZ = this.crossOriginIframeRootIdMap.get(ZZ);
                      QZ && this.patchRootIdOnNode(fZ.node, QZ)
                    })), fZ.data.removes.forEach((fZ => {
                      this.replaceIds(fZ, ZZ, ["parentId", "id"])
                    })), fZ.data.attributes.forEach((fZ => {
                      this.replaceIds(fZ, ZZ, ["id"])
                    })), fZ.data.texts.forEach((fZ => {
                      this.replaceIds(fZ, ZZ, ["id"])
                    })), fZ;
                  case rZ.Drag:
                  case rZ.TouchMove:
                  case rZ.MouseMove:
                    return fZ.data.positions.forEach((fZ => {
                      this.replaceIds(fZ, ZZ, ["id"])
                    })), fZ;
                  case rZ.ViewportResize:
                    return !1;
                  case rZ.MediaInteraction:
                  case rZ.MouseInteraction:
                  case rZ.Scroll:
                  case rZ.CanvasMutation:
                  case rZ.Input:
                    return this.replaceIds(fZ.data, ZZ, ["id"]), fZ;
                  case rZ.StyleSheetRule:
                  case rZ.StyleDeclaration:
                    return this.replaceIds(fZ.data, ZZ, ["id"]), this.replaceStyleIds(fZ.data, ZZ, ["styleId"]), fZ;
                  case rZ.Font:
                    return fZ;
                  case rZ.Selection:
                    return fZ.data.PC.forEach((fZ => {
                      this.replaceIds(fZ, ZZ, ["start", "end"])
                    })), fZ;
                  case rZ.AdoptedStyleSheet:
                    var QZ;
                    return this.replaceIds(fZ.data, ZZ, ["id"]), this.replaceStyleIds(fZ.data, ZZ, ["styleIds"]), null === (QZ = fZ.data.styles) || void 0 === QZ || QZ.forEach((fZ => {
                      this.replaceStyleIds(fZ, ZZ, ["styleId"])
                    })), fZ
                }
            }
            return !1
          }
          replace(ZZ, fZ, QZ, aZ) {
            for (const sZ of aZ)(Array.isArray(fZ[sZ]) || "number" == typeof fZ[sZ]) && (fZ[sZ] = Array.isArray(fZ[sZ]) ? ZZ.getIds(QZ, fZ[sZ]) : ZZ.getId(QZ, fZ[sZ]));
            return fZ
          }
          replaceIds(ZZ, fZ, QZ) {
            return this.replace(this.crossOriginIframeMirror, ZZ, fZ, QZ)
          }
          replaceStyleIds(ZZ, fZ, QZ) {
            return this.replace(this.crossOriginIframeStyleMirror, ZZ, fZ, QZ)
          }
          replaceIdOnNode(ZZ, fZ) {
            this.replaceIds(ZZ, fZ, ["id", "rootId"]), "childNodes" in ZZ && ZZ.childNodes.forEach((ZZ => {
              this.replaceIdOnNode(ZZ, fZ)
            }))
          }
          patchRootIdOnNode(ZZ, fZ) {
            ZZ.type === KZ.Document || ZZ.rootId || (ZZ.rootId = fZ), "childNodes" in ZZ && ZZ.childNodes.forEach((ZZ => {
              this.patchRootIdOnNode(ZZ, fZ)
            }))
          }
          removeIframeById(ZZ) {
            const fZ = this.attachedIframes.get(ZZ),
              QZ = (null == fZ ? void 0 : fZ.element) || this.iframeElementsById.get(ZZ) || this.mirror.getNode(ZZ);
            if (this.iframeElementsById.delete(ZZ), QZ) {
              const ZZ = QZ.contentWindow,
                fZ = this.attachedWindows.get(QZ);
              fZ && (fZ.forEach((ZZ => {
                const fZ = this.nestedIframeListeners.get(ZZ);
                fZ && (rQ(ZZ, "message", fZ), this.nestedIframeListeners.delete(ZZ)), this.crossOriginIframeMap.delete(ZZ)
              })), this.attachedWindows.delete(QZ)), ZZ && this.nestedIframeListeners.has(ZZ) && (rQ(ZZ, "message", this.nestedIframeListeners.get(ZZ)), this.nestedIframeListeners.delete(ZZ)), ZZ && this.crossOriginIframeMap.delete(ZZ), this.iframes.delete(QZ), this.disposeLoadListeners(QZ), this.removePageHideListener(QZ);
              const aZ = this.attachedDocuments.get(QZ);
              aZ && (aZ.forEach((ZZ => {
                NQ((() => this.mirror.removeNodeFromMap(ZZ)))
              })), NQ((() => FQ(QZ, aZ))), this.attachedDocuments.delete(QZ))
            }
            fZ && this.attachedIframes.delete(ZZ)
          }
          cleanupDetachedIframes() {
            if (0 === this.attachedIframes.size) return;
            const ZZ = [];
            this.attachedIframes.forEach(((fZ, QZ) => {
              this.mirror.has(QZ) || ZZ.push(QZ)
            })), ZZ.forEach((ZZ => this.removeIframeById(ZZ)))
          }
          reattachIframes() {
            this.attachedIframes.forEach(((ZZ, fZ) => {
              let {
                content: QZ
              } = ZZ;
              this.mirror.has(fZ) ? this.mutationCb({
                adds: [{
                  parentId: fZ,
                  nextId: null,
                  node: QZ
                }],
                removes: [],
                texts: [],
                attributes: [],
                isAttachIframe: !0
              }) : this.attachedIframes.delete(fZ)
            }))
          }
          destroy() {
            this.recordCrossOriginIframes && rQ(window, "message", this.messageHandler), this.nestedIframeListeners.forEach(((ZZ, fZ) => {
              rQ(fZ, "message", ZZ)
            })), this.nestedIframeListeners.clear();
            const ZZ = new Set;
            this.iframeElementsById.forEach((fZ => ZZ.add(fZ))), this.attachedIframes.forEach((fZ => {
              let {
                element: QZ
              } = fZ;
              return ZZ.add(QZ)
            })), ZZ.forEach((ZZ => {
              this.disposeLoadListeners(ZZ), this.removePageHideListener(ZZ)
            })), this.crossOriginIframeMirror.reset(), this.crossOriginIframeStyleMirror.reset(), this.attachedIframes.clear(), this.crossOriginIframeMap = new WeakMap, this.iframes = new WeakMap, this.crossOriginIframeRootIdMap = new WeakMap, this.loadListenerDisposers = new WeakMap, this.pageHideHandlers = new WeakMap, this.attachedDocuments = new WeakMap, this.attachedWindows = new WeakMap, this.iframeElementsById = new Map
          }
        },
        aa = class {
          constructor(ZZ) {
            sf(this, "shadowDoms", new WeakSet), sf(this, "mutationCb", void 0), sf(this, "scrollCb", void 0), sf(this, "bypassOptions", void 0), sf(this, "mirror", void 0), sf(this, "restoreHandlers", []), this.mutationCb = ZZ.mutationCb, this.scrollCb = ZZ.scrollCb, this.bypassOptions = ZZ.bypassOptions, this.mirror = ZZ.mirror, this.init()
          }
          init() {
            this.reset(), this.patchAttachShadow(Element, document)
          }
          addShadowRoot(ZZ, fZ) {
            var QZ, sZ;
            if (!yf(ZZ)) return;
            if (this.shadowDoms.has(ZZ)) return;
            this.shadowDoms.add(ZZ);
            const GZ = null !== (QZ = null === (sZ = LZ.host(ZZ)) || void 0 === sZ ? void 0 : sZ.ownerDocument) && void 0 !== QZ ? QZ : fZ,
              {
                observer: pZ,
                buffer: yZ
              } = YQ(aZ(aZ({}, this.bypassOptions), {}, {
                doc: GZ,
                mutationCb: this.mutationCb,
                mirror: this.mirror,
                shadowDomManager: this
              }), ZZ);
            this.restoreHandlers.push({
              doc: GZ,
              handler() {
                pZ.disconnect(), yZ.destroy(), yZ.releaseCanvasManager();
                const ZZ = VQ.indexOf(yZ); - 1 !== ZZ && VQ.splice(ZZ, 1)
              }
            }), this.restoreHandlers.push({
              doc: GZ,
              handler: OQ(aZ(aZ({}, this.bypassOptions), {}, {
                scrollCb: this.scrollCb,
                doc: ZZ,
                mirror: this.mirror
              }))
            }), setTimeout((() => {
              ZZ.adoptedStyleSheets && ZZ.adoptedStyleSheets.length > 0 && this.bypassOptions.stylesheetManager.adoptStyleSheets(ZZ.adoptedStyleSheets, this.mirror.getId(LZ.host(ZZ))), this.restoreHandlers.push({
                doc: GZ,
                handler: xQ({
                  mirror: this.mirror,
                  stylesheetManager: this.bypassOptions.stylesheetManager
                }, ZZ)
              })
            }), 0)
          }
          observeAttachShadow(ZZ) {
            NQ((() => {
              const fZ = ZZ.contentWindow,
                QZ = ZZ.contentDocument;
              fZ && QZ && this.patchAttachShadow(fZ.Element, QZ)
            }))
          }
          patchAttachShadow(ZZ, fZ) {
            const QZ = this;
            this.restoreHandlers.push({
              doc: fZ,
              handler: SZ(ZZ.prototype, "attachShadow", (function(ZZ) {
                return function(aZ) {
                  const sZ = ZZ.call(this, aZ),
                    GZ = LZ.shadowRoot(this);
                  return GZ && MQ(this) && QZ.addShadowRoot(GZ, fZ), sZ
                }
              }))
            })
          }
          reset() {
            this.restoreHandlers.forEach((ZZ => {
              let {
                handler: fZ
              } = ZZ;
              try {
                fZ()
              } catch (fZ) {}
            })), this.restoreHandlers = [], this.shadowDoms = new WeakSet
          }
          resetForDoc(ZZ) {
            const fZ = [];
            for (const QZ of this.restoreHandlers)
              if (QZ.doc === ZZ) try {
                QZ.handler()
              } catch (ZZ) {} else fZ.push(QZ);
            this.restoreHandlers = fZ
          }
        },
        sa = "skip-frame";

      function Ga(ZZ) {
        if ("object" != typeof ZZ || null === ZZ) return !1;
        const {
          x: fZ,
          y: QZ,
          width: aZ,
          height: sZ
        } = ZZ;
        return Number.isFinite(fZ) && Number.isFinite(QZ) && Number.isFinite(aZ) && Number.isFinite(sZ) && aZ >= 0 && sZ >= 0
      }
      for (var pa = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", ya = "undefined" == typeof Uint8Array ? [] : new Uint8Array(256), ra = 0; 64 > ra; ra++) ya[pa.charCodeAt(ra)] = ra;
      var Na = function(ZZ) {
          var fZ, QZ = new Uint8Array(ZZ),
            aZ = QZ.length,
            sZ = "";
          for (fZ = 0; aZ > fZ; fZ += 3) sZ += pa[QZ[fZ] >> 2], sZ += pa[(3 & QZ[fZ]) << 4 | QZ[fZ + 1] >> 4], sZ += pa[(15 & QZ[fZ + 1]) << 2 | QZ[fZ + 2] >> 6], sZ += pa[63 & QZ[fZ + 2]];
          return aZ % 3 == 2 ? sZ = sZ.substring(0, sZ.length - 1) + "=" : aZ % 3 == 1 && (sZ = sZ.substring(0, sZ.length - 2) + "=="), sZ
        },
        ga = !1,
        Ia = new Map,
        Ca = (ZZ, fZ, QZ) => {
          if (!ZZ || !ua(ZZ, fZ) && "object" != typeof ZZ) return;
          const aZ = function(ZZ, fZ) {
            let QZ = Ia.get(ZZ);
            return QZ || (QZ = new Map, Ia.set(ZZ, QZ)), QZ.has(fZ) || QZ.set(fZ, []), QZ.get(fZ)
          }(QZ, ZZ.constructor.name);
          let sZ = aZ.indexOf(ZZ);
          return -1 === sZ && (sZ = aZ.length, aZ.push(ZZ)), sZ
        };

      function Ka(ZZ, fZ, QZ, aZ) {
        if (ZZ instanceof Array) return ZZ.map((ZZ => Ka(ZZ, fZ, QZ, aZ)));
        if (null === ZZ) return ZZ;
        if (ZZ instanceof Float32Array || ZZ instanceof Float64Array || ZZ instanceof Int32Array || ZZ instanceof Uint32Array || ZZ instanceof Uint8Array || ZZ instanceof Uint16Array || ZZ instanceof Int16Array || ZZ instanceof Int8Array || ZZ instanceof Uint8ClampedArray) return {
          rr_type: ZZ.constructor.name,
          args: [Object.values(ZZ)]
        };
        if (ZZ instanceof ArrayBuffer) return {
          rr_type: ZZ.constructor.name,
          base64: Na(ZZ)
        };
        if (ZZ instanceof DataView) return {
          rr_type: ZZ.constructor.name,
          args: [Ka(ZZ.buffer, fZ, QZ, aZ), ZZ.byteOffset, ZZ.byteLength]
        };
        if (ZZ instanceof HTMLImageElement) {
          const fZ = ZZ.constructor.name,
            {
              src: QZ
            } = ZZ;
          return {
            rr_type: fZ,
            src: QZ
          }
        }
        if (ZZ instanceof HTMLCanvasElement) {
          const fZ = "HTMLImageElement";
          let QZ;
          try {
            QZ = ZZ.toDataURL(aZ.type, aZ.quality)
          } catch (ZZ) {
            throw function(ZZ) {
              "SecurityError" === (null == ZZ ? void 0 : ZZ.name) ? ga || (ga = !0, console.warn("[replay] canvas capture: skipping a canvas draw because its pixels cannot be read. A cross-origin image or video drawn into it taints it.", ZZ)): console.warn("[replay] canvas capture: skipping a canvas draw because its pixels cannot be read.", ZZ)
            }(ZZ), ZZ
          }
          return {
            rr_type: fZ,
            src: QZ
          }
        }
        return ZZ instanceof ImageData ? {
          rr_type: ZZ.constructor.name,
          args: [Ka(ZZ.data, fZ, QZ, aZ), ZZ.width, ZZ.height]
        } : ua(ZZ, fZ) || "object" == typeof ZZ ? {
          rr_type: ZZ.constructor.name,
          index: Ca(ZZ, fZ, QZ)
        } : ZZ
      }
      var va = (ZZ, fZ, QZ, aZ) => ZZ.map((ZZ => Ka(ZZ, fZ, QZ, aZ))),
        ua = (ZZ, fZ) => {
          const QZ = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject", "WebGLVertexArrayObjectOES"].filter((ZZ => "function" == typeof fZ[ZZ]));
          return Boolean(QZ.find((QZ => ZZ instanceof fZ[QZ])))
        },
        qa = ["webgl", "webgl2"];

      function za(ZZ) {
        return "nodeType" in ZZ
      }

      function ha(ZZ, fZ, QZ, sZ) {
        const GZ = [];
        try {
          if (sZ) {
            const sZ = function(ZZ, fZ, QZ) {
              const sZ = ZZ.GPUCanvasContext;
              if ((null == sZ ? void 0 : sZ.prototype) && "function" == typeof sZ.prototype.configure) return SZ(sZ.prototype, "configure", (function(sZ) {
                return function(GZ) {
                  const pZ = function(ZZ) {
                    const {
                      canvas: fZ
                    } = ZZ;
                    return fZ && "object" == typeof fZ ? fZ : null
                  }(this);
                  if (!pZ || za(pZ) && nQ(pZ, fZ, QZ, !0)) return sZ.call(this, GZ);
                  za(pZ) && !("__context" in pZ) && (pZ.__context = "webgpu");
                  const yZ = function(ZZ) {
                    const fZ = ZZ.GPUTextureUsage;
                    return fZ ? fZ.COPY_SRC | fZ.RENDER_ATTACHMENT : null
                  }(ZZ);
                  return sZ.call(this, null !== yZ && GZ ? aZ(aZ({}, GZ), {}, {
                    usage: "number" == typeof GZ.usage ? GZ.usage | yZ : yZ
                  }) : GZ)
                }
              }))
            }(ZZ, fZ, QZ);
            sZ && GZ.push(sZ)
          }
          const pZ = SZ(ZZ.HTMLCanvasElement.prototype, "getContext", (function(ZZ) {
            return function(aZ) {
              const GZ = function(ZZ) {
                return "experimental-webgl" === ZZ ? "webgl" : ZZ
              }(aZ);
              for (var pZ = arguments.length, yZ = new Array(pZ > 1 ? pZ - 1 : 0), rZ = 1; rZ < pZ; rZ++) yZ[rZ - 1] = arguments[rZ];
              if (!nQ(this, fZ, QZ, !0) && ("__context" in this || (this.__context = GZ), sZ && qa.includes(GZ)))
                if (yZ[0] && "object" == typeof yZ[0]) {
                  const ZZ = yZ[0];
                  ZZ.preserveDrawingBuffer || (ZZ.preserveDrawingBuffer = !0)
                } else yZ.splice(0, 1, {
                  preserveDrawingBuffer: !0
                });
              return ZZ.apply(this, [aZ, ...yZ])
            }
          }));
          GZ.push(pZ)
        } catch (ZZ) {
          console.warn("failed to patch HTMLCanvasElement.prototype.getContext")
        }
        return () => {
          GZ.forEach((ZZ => ZZ()))
        }
      }

      function oa(ZZ, fZ, QZ, aZ, sZ, GZ, pZ) {
        const yZ = [],
          rZ = Object.getOwnPropertyNames(ZZ);
        for (const NZ of rZ)
          if (!["isContextLost", "canvas", "drawingBufferWidth", "drawingBufferHeight"].includes(NZ)) try {
            if ("function" != typeof ZZ[NZ]) continue;
            const rZ = SZ(ZZ, NZ, (function(ZZ) {
              return function() {
                for (var yZ = arguments.length, rZ = new Array(yZ), gZ = 0; gZ < yZ; gZ++) rZ[gZ] = arguments[gZ];
                const IZ = ZZ.apply(this, rZ);
                if (Ca(IZ, GZ, this), this.canvas && "tagName" in this.canvas && !nQ(this.canvas, aZ, sZ, !0)) {
                  let aZ;
                  try {
                    aZ = va(rZ, GZ, this, pZ)
                  } catch (ZZ) {}
                  aZ && QZ(this.canvas, {
                    type: fZ,
                    property: NZ,
                    args: aZ
                  })
                }
                return IZ
              }
            }));
            yZ.push(rZ)
          } catch (GZ) {
            const pZ = vQ(ZZ, NZ, {
              set(ZZ) {
                this.canvas && "tagName" in this.canvas && !nQ(this.canvas, aZ, sZ, !0) && QZ(this.canvas, {
                  type: fZ,
                  property: NZ,
                  args: [ZZ],
                  setter: !0
                })
              }
            });
            yZ.push(pZ)
          }
        return yZ
      }
      var na = '(function() {\n\t//#region ../../../../../../setup-pnpm/node_modules/.bin/store/v11/links/@/base64-arraybuffer/1.0.2/f63fa6b5c318cf1c9f6bdd1d4292ad2f15f76f2ec78475025a2d44070e896fe9/node_modules/base64-arraybuffer/dist/base64-arraybuffer.es5.js\n\tvar chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";\n\tvar lookup = typeof Uint8Array === "undefined" ? [] : /* @__PURE__ */ new Uint8Array(256);\n\tfor (var i = 0; i < chars.length; i++) lookup[chars.charCodeAt(i)] = i;\n\tvar encode = function(arraybuffer) {\n\t\tvar bytes = new Uint8Array(arraybuffer), i, len = bytes.length, base64 = "";\n\t\tfor (i = 0; i < len; i += 3) {\n\t\t\tbase64 += chars[bytes[i] >> 2];\n\t\t\tbase64 += chars[(bytes[i] & 3) << 4 | bytes[i + 1] >> 4];\n\t\t\tbase64 += chars[(bytes[i + 1] & 15) << 2 | bytes[i + 2] >> 6];\n\t\t\tbase64 += chars[bytes[i + 2] & 63];\n\t\t}\n\t\tif (len % 3 === 2) base64 = base64.substring(0, base64.length - 1) + "=";\n\t\telse if (len % 3 === 1) base64 = base64.substring(0, base64.length - 2) + "==";\n\t\treturn base64;\n\t};\n\t//#endregion\n\t//#region ../rrweb/src/record/workers/image-bitmap-data-url-worker.ts\n\tconst lastFingerprintMap = /* @__PURE__ */ new Map();\n\tconst transparentFingerprintMap = /* @__PURE__ */ new Map();\n\tconst lastSentAtMap = /* @__PURE__ */ new Map();\n\tconst PROVIDER_KEYFRAME_INTERVAL_MS = 3e4;\n\tfunction hashPixels(data) {\n\t\tconst view = new Uint32Array(data.buffer, data.byteOffset, data.byteLength >>> 2);\n\t\tlet primaryHash = 2166136261;\n\t\tlet secondaryHash = 2654435769;\n\t\tfor (let i = 0; i < view.length; i++) {\n\t\t\tprimaryHash ^= view[i];\n\t\t\tprimaryHash = Math.imul(primaryHash, 16777619);\n\t\t\tsecondaryHash ^= view[i];\n\t\t\tsecondaryHash = Math.imul(secondaryHash, 2246822507);\n\t\t}\n\t\treturn `${(primaryHash >>> 0).toString(16)}:${(secondaryHash >>> 0).toString(16)}`;\n\t}\n\tfunction frameFingerprint(width, height, data) {\n\t\treturn `${width}x${height}:${hashPixels(data)}`;\n\t}\n\tfunction transparentFingerprint(width, height) {\n\t\tconst pixelCount = width * height;\n\t\tlet hash = transparentFingerprintMap.get(pixelCount);\n\t\tif (hash === void 0) {\n\t\t\thash = hashPixels(new Uint8ClampedArray(pixelCount * 4));\n\t\t\ttransparentFingerprintMap.set(pixelCount, hash);\n\t\t}\n\t\treturn `${width}x${height}:${hash}`;\n\t}\n\tconst worker = self;\n\tlet reusableCanvas = null;\n\tlet reusableCtx = null;\n\tworker.onmessage = async function(e) {\n\t\tif ("resetFrameDedup" in e.data) {\n\t\t\tlastFingerprintMap.clear();\n\t\t\treturn;\n\t\t}\n\t\tif ("OffscreenCanvas" in globalThis) {\n\t\t\tconst { id, bitmap, width, height, displayWidth, displayHeight, dataURLOptions, maskRegions } = e.data;\n\t\t\ttry {\n\t\t\t\tif (!reusableCanvas || reusableCanvas.width !== width || reusableCanvas.height !== height) {\n\t\t\t\t\treusableCanvas = new OffscreenCanvas(width, height);\n\t\t\t\t\treusableCtx = reusableCanvas.getContext("2d", { willReadFrequently: true });\n\t\t\t\t}\n\t\t\t\tconst ctx = reusableCtx;\n\t\t\t\tctx.clearRect(0, 0, width, height);\n\t\t\t\tctx.drawImage(bitmap, 0, 0);\n\t\t\t\tbitmap.close();\n\t\t\t\tif (maskRegions) {\n\t\t\t\t\tctx.fillStyle = "black";\n\t\t\t\t\tfor (const region of maskRegions) ctx.fillRect(region.x, region.y, region.width, region.height);\n\t\t\t\t}\n\t\t\t\tconst fingerprint = frameFingerprint(width, height, ctx.getImageData(0, 0, width, height).data);\n\t\t\t\tif (fingerprint === (lastFingerprintMap.get(id) ?? transparentFingerprint(width, height))) {\n\t\t\t\t\tconst lastSentAt = lastSentAtMap.get(id);\n\t\t\t\t\tif (!(maskRegions !== void 0 && lastSentAt !== void 0 && Date.now() - lastSentAt >= PROVIDER_KEYFRAME_INTERVAL_MS)) return worker.postMessage({ id });\n\t\t\t\t}\n\t\t\t\tconst blob = await reusableCanvas.convertToBlob(dataURLOptions);\n\t\t\t\tconst arrayBuffer = await blob.arrayBuffer();\n\t\t\t\tworker.postMessage({\n\t\t\t\t\tid,\n\t\t\t\t\ttype: blob.type,\n\t\t\t\t\tbase64: encode(arrayBuffer),\n\t\t\t\t\tdisplayWidth,\n\t\t\t\t\tdisplayHeight\n\t\t\t\t});\n\t\t\t\tlastFingerprintMap.set(id, fingerprint);\n\t\t\t\tlastSentAtMap.set(id, Date.now());\n\t\t\t} catch {\n\t\t\t\tworker.postMessage({ id });\n\t\t\t}\n\t\t} else {\n\t\t\te.data.bitmap.close();\n\t\t\treturn worker.postMessage({ id: e.data.id });\n\t\t}\n\t};\n\t//#endregion\n})();\n',
        Ja = "undefined" != typeof self && self.Blob && new Blob(["(self.URL || self.webkitURL).revokeObjectURL(self.location.href);", na], {
          type: "text/javascript;charset=utf-8"
        });

      function ca(ZZ) {
        let fZ;
        try {
          if (fZ = Ja && (self.URL || self.webkitURL).createObjectURL(Ja), !fZ) throw "";
          const QZ = new Worker(fZ, {
            name: null == ZZ ? void 0 : ZZ.name
          });
          return QZ.addEventListener("error", (() => {
            (self.URL || self.webkitURL).revokeObjectURL(fZ)
          })), QZ
        } catch (fZ) {
          return new Worker("data:text/javascript;charset=utf-8," + encodeURIComponent(na), {
            name: null == ZZ ? void 0 : ZZ.name
          })
        }
      }
      var ba = "A page CSP that omits blob: from worker-src or script-src blocks it";

      function Aa(ZZ) {
        for (var fZ = arguments.length, QZ = new Array(fZ > 1 ? fZ - 1 : 0), aZ = 1; aZ < fZ; aZ++) QZ[aZ - 1] = arguments[aZ];
        console.warn(`[replay] canvas capture: ${ZZ}`, ...QZ)
      }
      var Wa, Sa, La, ea = class {
          onFullSnapshot() {
            var ZZ;
            null === (ZZ = this.resetFrameDedup) || void 0 === ZZ || ZZ.call(this)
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
          constructor(ZZ) {
            sf(this, "pendingCanvasMutations", new Map), sf(this, "rafStamps", {
              latestId: 0,
              invokeId: null
            }), sf(this, "mirror", void 0), sf(this, "mutationCb", void 0), sf(this, "resetObservers", void 0), sf(this, "frozen", !1), sf(this, "locked", !1), sf(this, "rafIdTimestamp", null), sf(this, "rafIdFlush", null), sf(this, "refCount", 0), sf(this, "torndown", !1), sf(this, "resetFrameDedup", null), sf(this, "processMutation", ((ZZ, fZ) => {
              (this.rafStamps.invokeId && this.rafStamps.latestId !== this.rafStamps.invokeId || !this.rafStamps.invokeId) && (this.rafStamps.invokeId = this.rafStamps.latestId), this.pendingCanvasMutations.has(ZZ) || this.pendingCanvasMutations.set(ZZ, []), this.pendingCanvasMutations.get(ZZ).push(fZ)
            }));
            const {
              sampling: fZ = "all",
              win: QZ,
              blockClass: aZ,
              blockSelector: sZ,
              recordCanvas: GZ,
              dataURLOptions: pZ,
              resolutionScale: yZ,
              canvasMasking: rZ
            } = ZZ;
            this.mutationCb = ZZ.mutationCb, this.mirror = ZZ.mirror, GZ && "all" === fZ && this.initCanvasMutationObserver(QZ, aZ, sZ, pZ), GZ && "number" == typeof fZ && this.initCanvasFPSObserver(fZ, QZ, aZ, sZ, {
              dataURLOptions: pZ,
              resolutionScale: yZ,
              canvasMasking: rZ
            })
          }
          initCanvasFPSObserver(ZZ, fZ, QZ, aZ, sZ) {
            var pZ = this;
            if (!("OffscreenCanvas" in fZ)) return void Aa("disabled because this browser does not support OffscreenCanvas");
            const yZ = "number" == typeof sZ.resolutionScale && Number.isFinite(sZ.resolutionScale) ? Math.min(1, Math.max(.1, sZ.resolutionScale)) : 1,
              rZ = ha(fZ, QZ, aZ, !0),
              NZ = new Map;
            let gZ;
            try {
              gZ = new ca
            } catch (ZZ) {
              return Aa(`disabled because the encode worker did not start. ${ba}`, ZZ), void rZ()
            }
            let CZ = !1;
            gZ.onerror = ZZ => {
              var fZ;
              CZ = !0, Aa(`stopped because the encode worker failed. ${ba}`, ZZ), cancelAnimationFrame(qZ), null === (fZ = gZ.terminate) || void 0 === fZ || fZ.call(gZ), this.resetFrameDedup = null
            }, this.resetFrameDedup = () => {
              gZ.postMessage({
                resetFrameDedup: !0
              })
            }, gZ.onmessage = ZZ => {
              const {
                id: fZ
              } = ZZ.data;
              if (NZ.set(fZ, !1), !("base64" in ZZ.data)) return;
              const {
                base64: QZ,
                type: aZ,
                displayWidth: sZ,
                displayHeight: GZ
              } = ZZ.data;
              this.mutationCb({
                id: fZ,
                type: IZ["2D"],
                commands: [{
                  property: "clearRect",
                  args: [0, 0, sZ, GZ]
                }, {
                  property: "drawImage",
                  args: [{
                    rr_type: "ImageBitmap",
                    args: [{
                      rr_type: "Blob",
                      data: [{
                        rr_type: "ArrayBuffer",
                        base64: QZ
                      }],
                      type: aZ
                    }]
                  }, 0, 0, sZ, GZ]
                }],
                displayWidth: sZ,
                displayHeight: GZ
              })
            };
            let KZ = !1,
              vZ = !1;
            const uZ = 1e3 / ZZ;
            let qZ, zZ = 0;
            const hZ = ZZ => {
              var rZ;
              CZ || (zZ && uZ > ZZ - zZ || (zZ = ZZ, (() => {
                const ZZ = [],
                  sZ = fZ => {
                    try {
                      fZ.querySelectorAll("canvas").forEach((fZ => {
                        nQ(fZ, QZ, aZ, !0) || ZZ.push(fZ)
                      })), fZ.querySelectorAll("*").forEach((ZZ => {
                        ZZ.shadowRoot && sZ(ZZ.shadowRoot)
                      }))
                    } catch (ZZ) {}
                  };
                return sZ(fZ.document), ZZ
              })().forEach((rZ = GZ((function*(ZZ) {
                const fZ = pZ.mirror.getId(ZZ);
                if (-1 !== fZ && !NZ.get(fZ) && 0 !== ZZ.width && 0 !== ZZ.height) {
                  NZ.set(fZ, !0);
                  try {
                    if (["webgl", "webgl2"].includes(ZZ.__context)) {
                      var QZ, aZ;
                      const sZ = ZZ.getContext(ZZ.__context);
                      if (null == sZ || null === (QZ = sZ.isContextLost) || void 0 === QZ ? void 0 : QZ.call(sZ)) return void NZ.set(fZ, !1);
                      !1 === (null == sZ || null === (aZ = sZ.getContextAttributes()) || void 0 === aZ ? void 0 : aZ.preserveDrawingBuffer) && sZ.clear(sZ.COLOR_BUFFER_BIT)
                    }
                    const GZ = ZZ.clientWidth || ZZ.width,
                      pZ = ZZ.clientHeight || ZZ.height,
                      rZ = Math.max(1, Math.round(GZ * yZ)),
                      IZ = Math.max(1, Math.round(pZ * yZ)),
                      CZ = function(ZZ, fZ, QZ, aZ, sZ, GZ) {
                        if (!ZZ || "function" != typeof ZZ.regionsFn) return;
                        let pZ;
                        try {
                          pZ = ZZ.regionsFn(fZ)
                        } catch (ZZ) {
                          return sa
                        }
                        if (void 0 === pZ) return;
                        if (!Array.isArray(pZ) || !pZ.every(Ga)) return sa;
                        const yZ = QZ / sZ,
                          rZ = aZ / GZ;
                        return pZ.filter((ZZ => ZZ.width > 0 && ZZ.height > 0)).map((ZZ => {
                          const fZ = Math.floor(ZZ.x * yZ),
                            QZ = Math.floor(ZZ.y * rZ);
                          return {
                            x: fZ,
                            y: QZ,
                            width: Math.ceil((ZZ.x + ZZ.width) * yZ) - fZ,
                            height: Math.ceil((ZZ.y + ZZ.height) * rZ) - QZ
                          }
                        }))
                      }(sZ.canvasMasking, ZZ, rZ, IZ, GZ, pZ);
                    if ("skip-frame" === CZ) return KZ || (KZ = !0, Aa("dropped a frame because the mask provider did not return valid regions. A provider that always fails records no canvas frames at all")), void NZ.set(fZ, !1);
                    const vZ = yield createImageBitmap(ZZ, 1 > yZ ? {
                      resizeWidth: rZ,
                      resizeHeight: IZ,
                      resizeQuality: "medium"
                    } : {
                      resizeWidth: rZ,
                      resizeHeight: IZ
                    });
                    gZ.postMessage({
                      id: fZ,
                      bitmap: vZ,
                      width: rZ,
                      height: IZ,
                      displayWidth: GZ,
                      displayHeight: pZ,
                      dataURLOptions: sZ.dataURLOptions,
                      maskRegions: CZ
                    }, [vZ])
                  } catch (ZZ) {
                    vZ || (vZ = !0, Aa("dropped a frame because the snapshot failed. A canvas that fails every frame records no canvas frames at all", ZZ)), NZ.set(fZ, !1)
                  }
                }
              })), function(ZZ) {
                return rZ.apply(this, arguments)
              }))), qZ = requestAnimationFrame(hZ))
            };
            qZ = requestAnimationFrame(hZ), this.resetObservers = () => {
              var ZZ;
              rZ(), cancelAnimationFrame(qZ), null === (ZZ = gZ.terminate) || void 0 === ZZ || ZZ.call(gZ), this.resetFrameDedup = null
            }
          }
          initCanvasMutationObserver(ZZ, fZ, QZ, aZ) {
            this.startRAFTimestamping(), this.startPendingCanvasMutationFlusher();
            const sZ = ha(ZZ, fZ, QZ, !1),
              GZ = function(ZZ, fZ, QZ, aZ, sZ) {
                const GZ = [],
                  pZ = Object.getOwnPropertyNames(fZ.CanvasRenderingContext2D.prototype);
                for (const yZ of pZ) try {
                  if ("function" != typeof fZ.CanvasRenderingContext2D.prototype[yZ]) continue;
                  const pZ = SZ(fZ.CanvasRenderingContext2D.prototype, yZ, (function(GZ) {
                    return function() {
                      for (var pZ = arguments.length, rZ = new Array(pZ), NZ = 0; NZ < pZ; NZ++) rZ[NZ] = arguments[NZ];
                      return nQ(this.canvas, QZ, aZ, !0) || setTimeout((() => {
                        let QZ;
                        try {
                          QZ = va(rZ, fZ, this, sZ)
                        } catch (ZZ) {
                          return
                        }
                        ZZ(this.canvas, {
                          type: IZ["2D"],
                          property: yZ,
                          args: QZ
                        })
                      }), 0), GZ.apply(this, rZ)
                    }
                  }));
                  GZ.push(pZ)
                } catch (sZ) {
                  const pZ = vQ(fZ.CanvasRenderingContext2D.prototype, yZ, {
                    set(fZ) {
                      nQ(this.canvas, QZ, aZ, !0) || ZZ(this.canvas, {
                        type: IZ["2D"],
                        property: yZ,
                        args: [fZ],
                        setter: !0
                      })
                    }
                  });
                  GZ.push(pZ)
                }
                return () => {
                  GZ.forEach((ZZ => ZZ()))
                }
              }(this.processMutation.bind(this), ZZ, fZ, QZ, aZ),
              pZ = function(ZZ, fZ, QZ, aZ, sZ) {
                const GZ = [];
                return void 0 !== fZ.WebGLRenderingContext && GZ.push(...oa(fZ.WebGLRenderingContext.prototype, IZ.WebGL, ZZ, QZ, aZ, fZ, sZ)), void 0 !== fZ.WebGL2RenderingContext && GZ.push(...oa(fZ.WebGL2RenderingContext.prototype, IZ.WebGL2, ZZ, QZ, aZ, fZ, sZ)), () => {
                  GZ.forEach((ZZ => ZZ()))
                }
              }(this.processMutation.bind(this), ZZ, fZ, QZ, aZ);
            this.resetObservers = () => {
              sZ(), GZ(), pZ()
            }
          }
          startPendingCanvasMutationFlusher() {
            this.rafIdFlush = requestAnimationFrame((() => this.flushPendingCanvasMutations()))
          }
          startRAFTimestamping() {
            const ZZ = fZ => {
              this.rafStamps.latestId = fZ, this.rafIdTimestamp = requestAnimationFrame(ZZ)
            };
            this.rafIdTimestamp = requestAnimationFrame(ZZ)
          }
          flushPendingCanvasMutations() {
            this.pendingCanvasMutations.forEach(((ZZ, fZ) => {
              const QZ = this.mirror.getId(fZ);
              this.flushPendingCanvasMutationFor(fZ, QZ)
            })), this.rafIdFlush = requestAnimationFrame((() => this.flushPendingCanvasMutations()))
          }
          flushPendingCanvasMutationFor(ZZ, fZ) {
            if (this.frozen || this.locked) return;
            const QZ = this.pendingCanvasMutations.get(ZZ);
            if (!QZ || -1 === fZ) return;
            const aZ = QZ.map((ZZ => function(ZZ, fZ) {
                if (null == ZZ) return {};
                var QZ, aZ, sZ = function(ZZ, fZ) {
                  if (null == ZZ) return {};
                  var QZ = {};
                  for (var aZ in ZZ)
                    if ({}.hasOwnProperty.call(ZZ, aZ)) {
                      if (fZ.includes(aZ)) continue;
                      QZ[aZ] = ZZ[aZ]
                    } return QZ
                }(ZZ, fZ);
                if (Object.getOwnPropertySymbols) {
                  var GZ = Object.getOwnPropertySymbols(ZZ);
                  for (aZ = 0; GZ.length > aZ; aZ++) fZ.includes(QZ = GZ[aZ]) || {}.propertyIsEnumerable.call(ZZ, QZ) && (sZ[QZ] = ZZ[QZ])
                }
                return sZ
              }(ZZ, pZ))),
              {
                type: sZ
              } = QZ[0];
            this.mutationCb({
              id: fZ,
              type: sZ,
              commands: aZ
            }), this.pendingCanvasMutations.delete(ZZ)
          }
        },
        Ma = class {
          constructor(ZZ) {
            var fZ;
            sf(this, "trackedLinkElements", new WeakSet), sf(this, "pendingDeferredSheets", new Set), sf(this, "mutationCb", void 0), sf(this, "adoptedStyleSheetCb", void 0), sf(this, "maskAllElementAttributes", void 0), sf(this, "maskAttributeFn", void 0), sf(this, "styleMirror", new LQ), this.mutationCb = ZZ.mutationCb, this.adoptedStyleSheetCb = ZZ.adoptedStyleSheetCb, this.maskAllElementAttributes = null !== (fZ = ZZ.maskAllElementAttributes) && void 0 !== fZ && fZ, this.maskAttributeFn = ZZ.maskAttributeFn
          }
          attachLinkElement(ZZ, fZ) {
            "_cssText" in fZ.attributes && this.mutationCb({
              adds: [],
              removes: [],
              texts: [],
              attributes: [{
                id: fZ.id,
                attributes: fZ.attributes
              }]
            }), this.trackLinkElement(ZZ)
          }
          beginDeferredLinkInlining(ZZ, fZ) {
            if (-1 === fZ || !ZZ.isConnected) return null;
            let QZ = null,
              aZ = null;
            try {
              aZ = ZZ.sheet, aZ && (QZ = function(ZZ) {
                const fZ = [];
                let QZ = !1,
                  aZ = null;
                const sZ = new Map;

                function GZ(ZZ) {
                  const sZ = fZ.pop();
                  if ("group" === sZ.kind) {
                    if (null === ZZ) {
                      for (; fZ.length > 0 && "group" === fZ[fZ.length - 1].kind;) fZ.pop();
                      return void GZ(null)
                    }
                    const QZ = fZ[fZ.length - 1];
                    return QZ.parts.push(ZZ), void(QZ.index += 1)
                  }
                  if (!sZ.importRule) return QZ = !0, void(aZ = ZZ);
                  pZ(fZ[fZ.length - 1], sZ.importRule, ZZ)
                }

                function pZ(ZZ, fZ, QZ) {
                  try {
                    let sZ;
                    try {
                      sZ = QZ || Nf(fZ)
                    } catch (ZZ) {
                      sZ = fZ.cssText
                    }
                    try {
                      var aZ;
                      sZ && (null === (aZ = fZ.styleSheet) || void 0 === aZ ? void 0 : aZ.href) && (sZ = Xf(sZ, fZ.styleSheet.href))
                    } catch (ZZ) {}
                    sZ && ZZ.parts.push(sZ), ZZ.index += 1
                  } catch (ZZ) {
                    GZ(null)
                  }
                }

                function yZ(ZZ) {
                  const QZ = ZZ.rules[ZZ.index];
                  if ("sheet" === ZZ.kind && vf(QZ)) {
                    const aZ = sZ.get(QZ);
                    return null === aZ ? (ZZ.parts.push(QZ.cssText), void(ZZ.index += 1)) : aZ ? void fZ.push({
                      kind: "sheet",
                      sheet: aZ.sheet,
                      rules: aZ.rules,
                      sheetHref: aZ.sheetHref,
                      index: 0,
                      parts: [],
                      importRule: QZ
                    }) : void pZ(ZZ, QZ, null)
                  }
                  if (function(ZZ, QZ) {
                      try {
                        const aZ = function(ZZ) {
                          const fZ = ZZ;
                          if (!fZ.cssRules || 0 === fZ.cssRules.length) return null;
                          if (fZ.media && "string" == typeof fZ.media.mediaText) return `@media ${fZ.media.mediaText} {`;
                          if (uf(ZZ)) {
                            if ("number" == typeof fZ.type && 1 !== fZ.type) return null;
                            const QZ = fZ.style ? fZ.style.cssText : "";
                            return `${ZZ.selectorText} {${QZ?" "+QZ:""}`
                          }
                          if ("containerName" in fZ) return "string" != typeof fZ.containerQuery || fZ.containerName && !qf.test(fZ.containerName) ? null : `@container ${fZ.containerName?`${fZ.containerName} `:""}${fZ.containerQuery} {`;
                          if ("string" == typeof fZ.conditionText) {
                            let aZ = "";
                            try {
                              var QZ;
                              aZ = (null === (QZ = ZZ.constructor) || void 0 === QZ ? void 0 : QZ.name) || ""
                            } catch (ZZ) {
                              return null
                            }
                            return "" === aZ || "Object" === aZ || "CSSSupportsRule" === aZ ? `@supports ${fZ.conditionText} {` : null
                          }
                          return "string" == typeof fZ.name ? "keyText" in fZ.cssRules[0] ? qf.test(fZ.name) ? `@keyframes ${fZ.name} {` : null : "" === fZ.name ? "@layer {" : zf.test(fZ.name) ? `@layer ${fZ.name} {` : null : null
                        }(ZZ);
                        if (null === aZ) return !1;
                        const sZ = QZ.sheetHref;
                        return fZ.push({
                          kind: "group",
                          rules: Array.from(ZZ.cssRules),
                          sheetHref: sZ,
                          index: 0,
                          parts: [],
                          prelude: sZ ? Xf(aZ, sZ) : aZ,
                          fixColons: "sheet" === QZ.kind && uf(ZZ) && ZZ.selectorText.includes(":")
                        }), !0
                      } catch (ZZ) {
                        return !1
                      }
                    }(QZ, ZZ)) return;
                  let aZ = QZ.cssText;
                  "sheet" === ZZ.kind && uf(QZ) && QZ.selectorText.includes(":") && (aZ = Kf(aZ)), ZZ.parts.push(ZZ.sheetHref ? Xf(aZ, ZZ.sheetHref) : aZ), ZZ.index += 1
                }
                return function(ZZ) {
                  try {
                    const QZ = ZZ.rules || ZZ.cssRules;
                    if (!QZ) return !1;
                    xZ(QZ);
                    let aZ = ZZ.href;
                    !aZ && ZZ.ownerNode && (aZ = ZZ.ownerNode.baseURI);
                    const GZ = Array.from(QZ);
                    return fZ.push({
                        kind: "sheet",
                        sheet: ZZ,
                        rules: GZ,
                        sheetHref: aZ,
                        index: 0,
                        parts: [],
                        importRule: null
                      }),
                      function(ZZ, fZ) {
                        const QZ = [{
                          sheet: fZ,
                          rules: ZZ,
                          index: 0
                        }];
                        for (; QZ.length > 0;) {
                          const fZ = QZ[QZ.length - 1];
                          if (fZ.index >= fZ.rules.length) {
                            QZ.pop();
                            continue
                          }
                          const aZ = fZ.rules[fZ.index];
                          if (fZ.index += 1, !vf(aZ) || sZ.has(aZ)) continue;
                          let GZ = null;
                          try {
                            GZ = aZ.styleSheet
                          } catch (ZZ) {
                            sZ.set(aZ, null);
                            continue
                          }
                          if (GZ && !QZ.some((ZZ => ZZ.sheet === GZ))) try {
                            const ZZ = GZ.rules || GZ.cssRules;
                            if (!ZZ) continue;
                            xZ(ZZ);
                            let fZ = GZ.href;
                            !fZ && GZ.ownerNode && (fZ = GZ.ownerNode.baseURI);
                            const pZ = Array.from(ZZ);
                            sZ.set(aZ, {
                              sheet: GZ,
                              rules: pZ,
                              sheetHref: fZ
                            }), QZ.push({
                              sheet: GZ,
                              rules: pZ,
                              index: 0
                            })
                          } catch (ZZ) {}
                        }
                      }(GZ, ZZ), !0
                  } catch (ZZ) {
                    return !1
                  }
                }(ZZ) || (QZ = !0), {
                  advance(ZZ) {
                    if (QZ) return !0;
                    const sZ = eZ();
                    let pZ = ZZ > 0 ? ZZ : 1;
                    try {
                      for (; !QZ && pZ > 0;) {
                        const QZ = fZ[fZ.length - 1];
                        if (QZ.index >= QZ.rules.length) {
                          let fZ = null;
                          try {
                            if ("group" === QZ.kind) {
                              const ZZ = QZ.prelude + QZ.parts.join("") + "}";
                              fZ = QZ.fixColons ? Kf(ZZ) : ZZ
                            } else fZ = rf(QZ.parts.join(""))
                          } catch (ZZ) {}
                          GZ(fZ)
                        } else {
                          pZ -= 1;
                          try {
                            yZ(QZ)
                          } catch (ZZ) {
                            GZ(null)
                          }
                        }
                      }
                    } catch (ZZ) {
                      QZ = !0, aZ = null
                    } finally {
                      jZ(eZ() - sZ)
                    }
                    return QZ
                  },
                  text: () => QZ ? aZ : null,
                  remainingRules() {
                    if (QZ) return 0;
                    let ZZ = 0;
                    for (const QZ of fZ) ZZ += QZ.rules.length - QZ.index;
                    return ZZ
                  }
                }
              }(aZ))
            } catch (ZZ) {}
            if (!QZ || !aZ) return ff(), null;
            const sZ = QZ;
            let GZ = !1;
            const pZ = {
              sheet: aZ,
              invalidate() {
                GZ = !0
              }
            };
            this.pendingDeferredSheets.add(pZ);
            let yZ = !1;
            return {
              advance: QZ => {
                if (yZ) return !0;
                const rZ = eZ(),
                  NZ = EZ();
                let gZ = !0;
                try {
                  if (GZ) return yZ = !0, ff(), !0;
                  if (!sZ.advance(QZ)) return gZ = !1, !1;
                  yZ = !0;
                  const pZ = sZ.text();
                  if (!ZZ.isConnected) return !0;
                  let rZ = null;
                  try {
                    rZ = ZZ.sheet
                  } catch (ZZ) {}
                  return rZ !== aZ ? (ff(), !0) : pZ ? (this.emitCssTextMutation(ZZ, fZ, pZ), !0) : (ff(), !0)
                } finally {
                  gZ && this.pendingDeferredSheets.delete(pZ), tZ(IZ = eZ() - rZ, null != (CZ = NZ) ? CZ : MZ) || (TZ.totalMs += IZ, IZ > TZ.slowestSliceMs && (TZ.slowestSliceMs = IZ))
                }
                var IZ, CZ
              },
              remainingRules: () => sZ.remainingRules(),
              discard: () => {
                this.pendingDeferredSheets.delete(pZ)
              }
            }
          }
          onCssomSheetMutation(ZZ) {
            if (ZZ && 0 !== this.pendingDeferredSheets.size)
              for (const fZ of this.pendingDeferredSheets) fZ.sheet === ZZ && (this.pendingDeferredSheets.delete(fZ), fZ.invalidate())
          }
          inlineDeferredLinkElement(ZZ, fZ) {
            var QZ;
            null === (QZ = this.beginDeferredLinkInlining(ZZ, fZ)) || void 0 === QZ || QZ.advance(1 / 0)
          }
          emitCssTextMutation(ZZ, fZ, QZ) {
            this.mutationCb({
              adds: [],
              removes: [],
              texts: [],
              attributes: [{
                id: fZ,
                attributes: {
                  _cssText: bf({
                    element: ZZ,
                    name: "_cssText",
                    value: QZ,
                    maskAllElementAttributes: this.maskAllElementAttributes,
                    maskAttributeFn: this.maskAttributeFn
                  })
                }
              }]
            })
          }
          trackLinkElement(ZZ) {
            this.trackedLinkElements.has(ZZ) || (this.trackedLinkElements.add(ZZ), this.trackStylesheetInLinkElement(ZZ))
          }
          adoptStyleSheets(ZZ, fZ) {
            if (0 === ZZ.length) return;
            const QZ = {
                id: fZ,
                styleIds: []
              },
              aZ = [];
            for (const sZ of ZZ) {
              let ZZ;
              if (this.styleMirror.has(sZ)) ZZ = this.styleMirror.getId(sZ);
              else {
                const fZ = this.styleMirror.add(sZ);
                ZZ = fZ;
                const QZ = eZ();
                try {
                  wZ((() => {
                    try {
                      const ZZ = sZ.rules || sZ.cssRules;
                      ZZ && xZ(ZZ)
                    } catch (ZZ) {}
                    aZ.push({
                      styleId: fZ,
                      rules: Array.from(sZ.rules || CSSRule, ((ZZ, fZ) => ({
                        rule: Cf(ZZ, sZ.href),
                        index: fZ
                      })))
                    })
                  }))
                } finally {
                  jZ(eZ() - QZ)
                }
              }
              QZ.styleIds.push(ZZ)
            }
            aZ.length > 0 && (QZ.styles = aZ), this.adoptedStyleSheetCb(QZ)
          }
          reset() {
            this.styleMirror.reset(), this.trackedLinkElements = new WeakSet, this.pendingDeferredSheets.clear(), Bf.forEach((ZZ => ZZ.abort())), Bf.clear()
          }
          trackStylesheetInLinkElement(ZZ) {}
        },
        Xa = class {
          constructor() {
            sf(this, "nodeMap", new WeakMap), sf(this, "active", !1)
          }
          inOtherBuffer(ZZ, fZ) {
            const QZ = this.nodeMap.get(ZZ);
            return QZ && Array.from(QZ).some((ZZ => ZZ !== fZ))
          }
          add(ZZ, fZ) {
            this.active || (this.active = !0, requestAnimationFrame((() => {
              this.nodeMap = new WeakMap, this.active = !1
            }))), this.nodeMap.set(ZZ, (this.nodeMap.get(ZZ) || new Set).add(fZ))
          }
          destroy() {}
        },
        da = !1;
      try {
        if (2 !== Array.from([1], (ZZ => 2 * ZZ))[0]) {
          var Ea;
          const ZZ = document.createElement("iframe");
          document.body.appendChild(ZZ), Array.from = (null === (Ea = ZZ.contentWindow) || void 0 === Ea ? void 0 : Ea.Array.from) || Array.from, document.body.removeChild(ZZ)
        }
      } catch (ZZ) {
        console.debug("Unable to override Array.from", ZZ)
      }
      var ta = new hf,
        ia = new Set([rZ.Mutation, rZ.MediaInteraction, rZ.StyleSheetRule, rZ.CanvasMutation, rZ.Font, rZ.Log, rZ.StyleDeclaration, rZ.AdoptedStyleSheet]);

      function Ha(ZZ) {
        const fZ = window;
        if ("function" == typeof fZ.requestIdleCallback) {
          const QZ = fZ.requestIdleCallback(ZZ, {
            timeout: 2e3
          });
          return {
            cancel() {
              var ZZ;
              return null === (ZZ = fZ.cancelIdleCallback) || void 0 === ZZ ? void 0 : ZZ.call(fZ, QZ)
            }
          }
        }
        const QZ = setTimeout(ZZ, 250);
        return {
          cancel: () => clearTimeout(QZ)
        }
      }

      function Pa() {
        let ZZ, fZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          QZ = !1,
          sZ = !1;
        const {
          emit: GZ,
          checkoutEveryNms: pZ,
          checkoutEveryNth: NZ,
          blockClass: gZ = "rr-block",
          blockSelector: IZ = null,
          ignoreClass: CZ = "rr-ignore",
          ignoreSelector: KZ = null,
          maskTextClass: vZ = "rr-mask",
          maskTextSelector: uZ = null,
          inlineStylesheet: qZ = !0,
          inlineStylesheetBudgetRules: zZ,
          maskAllInputs: hZ,
          maskInputOptions: oZ,
          slimDOMOptions: nZ,
          maskInputFn: JZ,
          maskTextFn: cZ,
          maskAllElementAttributes: bZ = !1,
          maskAttributeFn: AZ,
          hooks: WZ,
          packFn: SZ,
          sampling: eZ = {},
          dataURLOptions: MZ = {},
          canvasResolutionScale: XZ,
          canvasMasking: EZ,
          mousemoveWait: tZ,
          recordDOM: iZ = !0,
          recordCanvas: HZ = !1,
          recordCrossOriginIframes: PZ = !1,
          recordAfter: UZ = ("DOMContentLoaded" === fZ.recordAfter ? fZ.recordAfter : "load"),
          userTriggeredOnInput: kZ = !1,
          collectFonts: VZ = !1,
          inlineImages: DZ = !1,
          plugins: YZ,
          keepIframeSrcFn: OZ = () => !1,
          ignoreCSSAttributes: FZ = new Set([]),
          attributeFilter: TZ,
          errorHandler: lZ
        } = fZ;
        ! function(ZZ) {
          dQ = ZZ
        }(lZ);
        const xZ = aZ({
            type: "image/webp",
            quality: .4,
            maxBase64ImageLength: 1048576
          }, MZ),
          wZ = !PZ || window.parent === window;
        let jZ = !1;
        if (!wZ) try {
          window.parent.document && (jZ = !1)
        } catch (fZ) {
          jZ = !0
        }
        if (wZ && !GZ) throw new Error("emit function is required");
        if (!wZ && !jZ) return () => {};
        void 0 !== tZ && void 0 === eZ.mousemove && (eZ.mousemove = tZ), ta.reset();
        const BZ = !0 === hZ ? {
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
          } : void 0 !== oZ ? oZ : {
            password: !0
          },
          ff = GQ(void 0 !== nZ && nZ);
        let af;
        ! function() {
          let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
          "NodeList" in ZZ && !ZZ.NodeList.prototype.forEach && (ZZ.NodeList.prototype.forEach = [].forEach), "DOMTokenList" in ZZ && !ZZ.DOMTokenList.prototype.forEach && (ZZ.DOMTokenList.prototype.forEach = [].forEach)
        }();
        let sf = 0;
        const Gf = new Map;
        let pf, yf;
        const rf = ZZ => {
          for (const fZ of YZ || []) fZ.eventProcessor && (ZZ = fZ.eventProcessor(ZZ));
          return SZ && !jZ && (ZZ = SZ(ZZ)), ZZ
        };
        Wa = (ZZ, fZ) => {
          var QZ;
          const aZ = ZZ;
          if (aZ.timestamp = uQ(), !(null === (QZ = VQ[0]) || void 0 === QZ ? void 0 : QZ.isFrozen()) || aZ.type === yZ.FullSnapshot || aZ.type === yZ.IncrementalSnapshot && ia.has(aZ.data.source) || VQ.forEach((ZZ => ZZ.unfreeze())), wZ) null == GZ || GZ(rf(aZ), fZ);
          else if (jZ) {
            const ZZ = {
              type: "rrweb",
              event: rf(aZ),
              origin: window.location.origin,
              isCheckout: fZ
            };
            window.parent.postMessage(ZZ, "*")
          }
          if (aZ.type === yZ.FullSnapshot) af = aZ, sf = 0;
          else if (aZ.type === yZ.IncrementalSnapshot) {
            if (aZ.data.source === rZ.Mutation && aZ.data.isAttachIframe) return;
            sf++, (NZ && sf >= NZ || pZ && aZ.timestamp - af.timestamp > pZ) && Sa(!0)
          }
        };
        const Nf = ZZ => {
            if (ZZ.removes && ZZ.removes.length > 0) {
              const fZ = ZZ.adds.length > 0 ? new Set(ZZ.adds.map((ZZ => ZZ.node.id))) : null,
                QZ = new Set;
              if (ZZ.adds.length > 0)
                for (const aZ of ZZ.adds) {
                  const ZZ = ta.getNode(aZ.node.id);
                  ZZ && "IFRAME" === ZZ.nodeName && QZ.add(ZZ)
                }
              ZZ.removes.forEach((ZZ => {
                let {
                  id: aZ
                } = ZZ;
                if (fZ && fZ.has(aZ)) return;
                const sZ = Kf.getIframeElementById(aZ);
                sZ && QZ.has(sZ) ? Kf.forgetIframeId(aZ) : (null == pf || pf(aZ), Kf.removeIframeById(aZ))
              })), null == yf || yf(), Kf.cleanupDetachedIframes()
            }
            Wa({
              type: yZ.IncrementalSnapshot,
              data: aZ({
                source: rZ.Mutation
              }, ZZ)
            })
          },
          gf = ZZ => Wa({
            type: yZ.IncrementalSnapshot,
            data: aZ({
              source: rZ.Scroll
            }, ZZ)
          }),
          If = ZZ => Wa({
            type: yZ.IncrementalSnapshot,
            data: aZ({
              source: rZ.CanvasMutation
            }, ZZ)
          }),
          Cf = new Ma({
            mutationCb: Nf,
            adoptedStyleSheetCb: ZZ => Wa({
              type: yZ.IncrementalSnapshot,
              data: aZ({
                source: rZ.AdoptedStyleSheet
              }, ZZ)
            }),
            maskAllElementAttributes: bZ,
            maskAttributeFn: AZ
          }),
          Kf = new Qa({
            mirror: ta,
            mutationCb: Nf,
            stylesheetManager: Cf,
            recordCrossOriginIframes: PZ,
            wrappedEmit: Wa
          });
        for (const aZ of YZ || []) aZ.getMirror && aZ.getMirror({
          nodeMirror: ta,
          crossOriginIframeMirror: Kf.crossOriginIframeMirror,
          crossOriginIframeStyleMirror: Kf.crossOriginIframeStyleMirror
        });
        const vf = new Xa,
          uf = null == EZ ? void 0 : EZ.configured;
        La = new ea({
          recordCanvas: HZ,
          mutationCb: If,
          win: window,
          blockClass: gZ,
          blockSelector: IZ,
          mirror: ta,
          sampling: eZ.canvas,
          dataURLOptions: xZ,
          resolutionScale: XZ,
          canvasMasking: EZ
        });
        const qf = new aa({
          mutationCb: Nf,
          scrollCb: gf,
          bypassOptions: {
            blockClass: gZ,
            blockSelector: IZ,
            maskTextClass: vZ,
            maskTextSelector: uZ,
            inlineStylesheet: qZ,
            maskInputOptions: BZ,
            dataURLOptions: xZ,
            maskTextFn: cZ,
            maskInputFn: JZ,
            maskAllElementAttributes: bZ,
            maskAttributeFn: AZ,
            recordCanvas: HZ,
            canvasMaskingConfigured: uf,
            inlineImages: DZ,
            sampling: eZ,
            slimDOMOptions: ff,
            iframeManager: Kf,
            stylesheetManager: Cf,
            canvasManager: La,
            keepIframeSrcFn: OZ,
            processedNodeManager: vf,
            attributeFilter: TZ
          },
          mirror: ta
        });
        Sa = function() {
          let fZ = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          if (iZ) {
            RZ(zZ);
            try {
              if (Wa({
                  type: yZ.Meta,
                  data: {
                    href: window.location.href,
                    width: hQ(),
                    height: zQ()
                  }
                }, fZ), QZ) return;
              null == ZZ || ZZ.cancel(), ZZ = void 0, Cf.reset(), qf.init(), VQ.forEach((ZZ => ZZ.lock()));
              let aZ = null,
                sZ = [];
              try {
                aZ = function(ZZ, fZ) {
                  const {
                    mirror: QZ = new hf,
                    blockClass: aZ = "rr-block",
                    blockSelector: sZ = null,
                    maskTextClass: GZ = "rr-mask",
                    maskTextSelector: pZ = null,
                    inlineStylesheet: yZ = !0,
                    inlineImages: rZ = !1,
                    recordCanvas: NZ = !1,
                    canvasMaskingConfigured: gZ,
                    maskAllInputs: IZ = !1,
                    maskTextFn: CZ,
                    maskInputFn: KZ,
                    maskAllElementAttributes: vZ = !1,
                    maskAttributeFn: uZ,
                    slimDOM: qZ = !1,
                    dataURLOptions: zZ,
                    preserveWhiteSpace: hZ,
                    onSerialize: oZ,
                    onIframeLoad: nZ,
                    iframeLoadTimeout: JZ,
                    onIframeListenerRegistered: cZ,
                    onStylesheetLoad: bZ,
                    stylesheetLoadTimeout: AZ,
                    keepIframeSrcFn: WZ = () => !1,
                    maxDepth: SZ,
                    inlineStylesheetBudgetRules: LZ
                  } = fZ || {}, eZ = !0 === IZ ? {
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
                  } : !1 === IZ ? {
                    password: !0
                  } : IZ, MZ = GQ(qZ);
                  RZ(LZ);
                  try {
                    return sQ(ZZ, {
                      doc: ZZ,
                      mirror: QZ,
                      blockClass: aZ,
                      blockSelector: sZ,
                      maskTextClass: GZ,
                      maskTextSelector: pZ,
                      skipChild: !1,
                      inlineStylesheet: yZ,
                      maskInputOptions: eZ,
                      maskTextFn: CZ,
                      maskInputFn: KZ,
                      maskAllElementAttributes: vZ,
                      maskAttributeFn: uZ,
                      slimDOMOptions: MZ,
                      dataURLOptions: zZ,
                      inlineImages: rZ,
                      recordCanvas: NZ,
                      canvasMaskingConfigured: gZ,
                      preserveWhiteSpace: hZ,
                      onSerialize: oZ,
                      onIframeLoad: nZ,
                      iframeLoadTimeout: JZ,
                      onIframeListenerRegistered: cZ,
                      onStylesheetLoad: bZ,
                      stylesheetLoadTimeout: AZ,
                      keepIframeSrcFn: WZ,
                      newlyAddedElement: !1,
                      maxDepth: SZ
                    })
                  } finally {
                    mZ()
                  }
                }(document, {
                  mirror: ta,
                  blockClass: gZ,
                  blockSelector: IZ,
                  maskTextClass: vZ,
                  maskTextSelector: uZ,
                  inlineStylesheet: qZ,
                  maskAllInputs: BZ,
                  inlineStylesheetBudgetRules: zZ,
                  maskTextFn: cZ,
                  maskInputFn: JZ,
                  maskAllElementAttributes: bZ,
                  maskAttributeFn: AZ,
                  slimDOM: ff,
                  dataURLOptions: xZ,
                  recordCanvas: HZ,
                  canvasMaskingConfigured: uf,
                  inlineImages: DZ,
                  onSerialize(ZZ) {
                    AQ(ZZ, ta) && Kf.addIframe(ZZ), WQ(ZZ, ta) && Cf.trackLinkElement(ZZ), SQ(ZZ) && qf.addShadowRoot(LZ.shadowRoot(ZZ), document)
                  },
                  onIframeLoad(ZZ, fZ) {
                    Kf.attachIframe(ZZ, fZ), qf.observeAttachShadow(ZZ)
                  },
                  onIframeListenerRegistered(ZZ, fZ) {
                    Kf.registerLoadListenerDisposer(ZZ, fZ)
                  },
                  onStylesheetLoad(ZZ, fZ) {
                    Cf.attachLinkElement(ZZ, fZ)
                  },
                  keepIframeSrcFn: OZ
                })
              } finally {
                sZ = Zf()
              }
              if (QZ) return;
              if (!aZ) return console.warn("Failed to snapshot the document");
              if (Wa({
                  type: yZ.FullSnapshot,
                  data: {
                    node: aZ,
                    initialOffset: qQ(window)
                  }
                }, fZ), QZ) return;
              if (VQ.forEach((ZZ => ZZ.unlock())), La.onFullSnapshot(), sZ.length) {
                const fZ = function(ZZ, fZ, QZ) {
                  let aZ = !1,
                    sZ = null,
                    GZ = 0,
                    pZ = null;
                  const yZ = () => null !== pZ || ZZ.length > GZ,
                    rZ = () => {
                      const QZ = ZZ[GZ];
                      ZZ[GZ] = null, GZ += 1, QZ && NQ((() => {
                        pZ = fZ.beginDeferredLinkInlining(QZ, ta.getId(QZ))
                      }))
                    },
                    NZ = () => {
                      if (!pZ) return;
                      const ZZ = pZ;
                      let fZ = !0;
                      NQ((() => {
                        fZ = ZZ.advance(200)
                      })), fZ && (pZ = null)
                    },
                    gZ = ZZ => {
                      if (sZ = null, aZ) return;
                      let fZ = 0;
                      do {
                        try {
                          pZ || rZ(), NZ()
                        } catch (ZZ) {
                          null == pZ || pZ.discard(), pZ = null, Qf(1)
                        }
                        fZ += 1
                      } while (!aZ && yZ() && (ZZ ? !ZZ.didTimeout && ZZ.timeRemaining() > 5 : 10 > fZ));
                      aZ || (yZ() ? sZ = Ha(gZ) : QZ())
                    };
                  return sZ = Ha(gZ), {
                    cancel() {
                      aZ = !0, null == pZ || pZ.discard(), pZ = null, null == sZ || sZ.cancel(), sZ = null
                    },
                    flush() {
                      if (aZ) return;
                      aZ = !0, null == sZ || sZ.cancel(), sZ = null;
                      let fZ = 0,
                        gZ = 0;
                      for (; yZ() && 50 > fZ;) {
                        pZ || rZ();
                        const QZ = pZ;
                        if (QZ)
                          if (Math.floor(QZ.remainingRules() / 200) + 1 > 50 - fZ) QZ.discard(), pZ = null, gZ += 1;
                          else {
                            try {
                              NZ()
                            } catch (ZZ) {
                              null == pZ || pZ.discard(), pZ = null, gZ += 1
                            }
                            fZ += 1
                          }
                      }
                      if (yZ() || gZ > 0) {
                        let fZ = gZ + (null !== pZ ? 1 : 0);
                        for (let QZ = GZ; ZZ.length > QZ; QZ++) null !== ZZ[QZ] && (fZ += 1);
                        Qf(fZ), null == pZ || pZ.discard(), pZ = null
                      }
                      QZ()
                    }
                  }
                }(sZ, Cf, (() => {
                  ZZ === fZ && (ZZ = void 0)
                }));
                ZZ = fZ
              }
              PZ && Kf.reattachIframes(), document.adoptedStyleSheets && document.adoptedStyleSheets.length > 0 && Cf.adoptStyleSheets(document.adoptedStyleSheets, ta.getId(document))
            } finally {
              mZ()
            }
          }
        };
        try {
          const fZ = [];
          fZ.push(yQ("pagehide", (() => {
            try {
              null == ZZ || ZZ.flush()
            } catch (fZ) {}
            ZZ = void 0
          }), window));
          for (const ZZ of ["visibilitychange", "freeze", "resume"]) fZ.push(yQ(ZZ, dZ, document));
          pf = ZZ => {
            const QZ = Gf.get(ZZ);
            QZ && (QZ.forEach((ZZ => {
              NQ(ZZ);
              const QZ = fZ.indexOf(ZZ); - 1 !== QZ && fZ.splice(QZ, 1)
            })), Gf.delete(ZZ))
          }, yf = () => {
            for (const [fZ] of Gf) {
              const QZ = ta.getNode(fZ);
              if (QZ) try {
                QZ.contentDocument && QZ.contentDocument.defaultView || null == pf || pf(fZ)
              } catch (ZZ) {
                null == pf || pf(fZ)
              } else null == pf || pf(fZ)
            }
          };
          const GZ = ZZ => {
            var fZ;
            return kQ(jQ)({
              mutationCb: Nf,
              mousemoveCb: (ZZ, fZ) => Wa({
                type: yZ.IncrementalSnapshot,
                data: {
                  source: fZ,
                  positions: ZZ
                }
              }),
              mouseInteractionCb: ZZ => Wa({
                type: yZ.IncrementalSnapshot,
                data: aZ({
                  source: rZ.MouseInteraction
                }, ZZ)
              }),
              scrollCb: gf,
              viewportResizeCb: ZZ => Wa({
                type: yZ.IncrementalSnapshot,
                data: aZ({
                  source: rZ.ViewportResize
                }, ZZ)
              }),
              inputCb: ZZ => Wa({
                type: yZ.IncrementalSnapshot,
                data: aZ({
                  source: rZ.Input
                }, ZZ)
              }),
              mediaInteractionCb: ZZ => Wa({
                type: yZ.IncrementalSnapshot,
                data: aZ({
                  source: rZ.MediaInteraction
                }, ZZ)
              }),
              styleSheetRuleCb: ZZ => Wa({
                type: yZ.IncrementalSnapshot,
                data: aZ({
                  source: rZ.StyleSheetRule
                }, ZZ)
              }),
              styleDeclarationCb: ZZ => Wa({
                type: yZ.IncrementalSnapshot,
                data: aZ({
                  source: rZ.StyleDeclaration
                }, ZZ)
              }),
              canvasMutationCb: If,
              fontCb: ZZ => Wa({
                type: yZ.IncrementalSnapshot,
                data: aZ({
                  source: rZ.Font
                }, ZZ)
              }),
              selectionCb(ZZ) {
                Wa({
                  type: yZ.IncrementalSnapshot,
                  data: aZ({
                    source: rZ.Selection
                  }, ZZ)
                })
              },
              customElementCb(ZZ) {
                Wa({
                  type: yZ.IncrementalSnapshot,
                  data: aZ({
                    source: rZ.CustomElement
                  }, ZZ)
                })
              },
              blockClass: gZ,
              ignoreClass: CZ,
              ignoreSelector: KZ,
              maskTextClass: vZ,
              maskTextSelector: uZ,
              maskInputOptions: BZ,
              inlineStylesheet: qZ,
              sampling: eZ,
              recordDOM: iZ,
              recordCanvas: HZ,
              canvasMaskingConfigured: uf,
              inlineImages: DZ,
              userTriggeredOnInput: kZ,
              collectFonts: VZ,
              doc: ZZ,
              maskInputFn: JZ,
              maskTextFn: cZ,
              maskAllElementAttributes: bZ,
              maskAttributeFn: AZ,
              keepIframeSrcFn: OZ,
              blockSelector: IZ,
              slimDOMOptions: ff,
              dataURLOptions: xZ,
              mirror: ta,
              iframeManager: Kf,
              stylesheetManager: Cf,
              shadowDomManager: qf,
              processedNodeManager: vf,
              canvasManager: La,
              ignoreCSSAttributes: FZ,
              attributeFilter: TZ,
              plugins: (null == YZ || null === (fZ = YZ.filter((ZZ => ZZ.observer))) || void 0 === fZ ? void 0 : fZ.map((ZZ => ({
                name: ZZ.name,
                observer: ZZ.observer,
                options: ZZ.options,
                callback: fZ => Wa({
                  type: yZ.Plugin,
                  data: {
                    plugin: ZZ.name,
                    payload: fZ
                  }
                })
              })))) || []
            }, WZ)
          };
          Kf.addLoadListener((ZZ => {
            try {
              const QZ = ta.getId(ZZ),
                aZ = GZ(ZZ.contentDocument);
              if ("function" == typeof aZ && (fZ.push(aZ), -1 !== QZ)) {
                let ZZ = Gf.get(QZ);
                ZZ || (ZZ = new Set, Gf.set(QZ, ZZ)), ZZ.add(aZ)
              }
            } catch (fZ) {
              console.warn(fZ)
            }
          })), Kf.addPageHideListener((ZZ => {
            const fZ = ta.getId(ZZ);
            null == pf || pf(fZ), FQ(ZZ)
          }));
          let pZ = -1;
          const NZ = ZZ => Wa({
              type: yZ.Custom,
              data: {
                tag: "rrweb/fullscreen",
                payload: ZZ
              }
            }),
            zZ = () => {
              var ZZ, fZ, QZ, aZ;
              const sZ = document,
                GZ = null !== (ZZ = null !== (fZ = null !== (QZ = null !== (aZ = sZ.fullscreenElement) && void 0 !== aZ ? aZ : sZ.webkitFullscreenElement) && void 0 !== QZ ? QZ : sZ.mozFullScreenElement) && void 0 !== fZ ? fZ : sZ.msFullscreenElement) && void 0 !== ZZ ? ZZ : null,
                yZ = GZ ? ta.getId(GZ) : -1;
              yZ !== pZ && (-1 !== pZ && NZ({
                id: pZ,
                enter: !1
              }), pZ = yZ, -1 !== yZ && NZ({
                id: yZ,
                enter: !0
              }))
            },
            hZ = () => {
              if (QZ || sZ) return;
              if (sZ = !0, Sa(), QZ) return;
              const ZZ = GZ(document);
              QZ ? "function" == typeof ZZ && gQ([ZZ]) : ("function" == typeof ZZ && fZ.push(ZZ), fZ.push(yQ("fullscreenchange", zZ)), fZ.push(yQ("webkitfullscreenchange", zZ)), fZ.push(yQ("mozfullscreenchange", zZ)), fZ.push(yQ("MSFullscreenChange", zZ)), da = !0)
            };
          return ["interactive", "complete"].includes(document.readyState) ? hZ() : (fZ.push(yQ("DOMContentLoaded", (() => {
            Wa({
              type: yZ.DomContentLoaded,
              data: {}
            }), "DOMContentLoaded" === UZ && setTimeout(hZ, 0)
          }))), fZ.push(yQ("load", (() => {
            Wa({
              type: yZ.Load,
              data: {}
            }), "load" === UZ && hZ()
          }), window))), () => {
            QZ = !0;
            try {
              null == ZZ || ZZ.flush()
            } catch (fZ) {}
            ZZ = void 0, gQ(fZ), vf.destroy(), Kf.removeLoadListener(), Kf.destroy(), Gf.clear(), qf.reset(), ta.reset(), da = !1, dQ = void 0
          }
        } catch (fZ) {
          console.warn(fZ)
        }
      }
      Pa.addCustomEvent = (ZZ, fZ) => {
        if (!da) throw new Error("please add custom event after start recording");
        Wa({
          type: yZ.Custom,
          data: {
            tag: ZZ,
            payload: fZ
          }
        })
      }, Pa.freezePage = () => {
        VQ.forEach((ZZ => ZZ.freeze()))
      }, Pa.takeFullSnapshot = ZZ => {
        if (!da) throw new Error("please take full snapshot after start recording");
        Sa(ZZ)
      }, Pa.isRecording = () => da, Pa.mirror = ta, "Mobile".toLowerCase(), "Tablet".toLowerCase(), new RegExp("Xbox", "i"), new RegExp("Nintendo", "i"), new RegExp("PlayStation", "i"), new RegExp("Windows", "i"), Date, Date, new RegExp(/[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi.source, "i");
      var Ua = /[a-z][a-z0-9+.-]{0,63}:\/\//i;
      new RegExp(`^${Ua.source}`, "i"), new RegExp(Ua.source, "gi"), "0".repeat(32), "0".repeat(16);
      var ka = Object.create(null);

      function Va(ZZ) {
        return Va = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ZZ) {
          return typeof ZZ
        } : function(ZZ) {
          return ZZ && "function" == typeof Symbol && ZZ.constructor === Symbol && ZZ !== Symbol.prototype ? "symbol" : typeof ZZ
        }, Va(ZZ)
      }

      function Da(ZZ, fZ, QZ) {
        return (fZ = function(ZZ) {
          var fZ = function(ZZ) {
            if ("object" != Va(ZZ) || !ZZ) return ZZ;
            var fZ = ZZ[Symbol.toPrimitive];
            if (void 0 !== fZ) {
              var QZ = fZ.call(ZZ, "string");
              if ("object" != Va(QZ)) return QZ;
              throw new TypeError("@@toPrimitive must return a primitive value.")
            }
            return String(ZZ)
          }(ZZ);
          return "symbol" == Va(fZ) ? fZ : fZ + ""
        }(fZ)) in ZZ ? Object.defineProperty(ZZ, fZ, {
          value: QZ,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : ZZ[fZ] = QZ, ZZ
      }
      ka.Node = Object.create(null), ka.ShadowRoot = Object.create(null), ka.MutationObserver = Object.create(null), ka.Element = Object.create(null);
      var Ya = class {
          constructor(ZZ) {
            Da(this, "fileName", void 0), Da(this, "functionName", void 0), Da(this, "lineNumber", void 0), Da(this, "columnNumber", void 0), this.fileName = ZZ.fileName || "", this.functionName = ZZ.functionName || "", this.lineNumber = ZZ.lineNumber, this.columnNumber = ZZ.columnNumber
          }
          toString() {
            const ZZ = this.lineNumber || "",
              fZ = this.columnNumber || "";
            return this.functionName ? `${this.functionName} (${this.fileName}:${ZZ}:${fZ})` : `${this.fileName}:${ZZ}:${fZ}`
          }
        },
        Oa = /(^|@)\S+:\d+/,
        Fa = /^\s*at .*(\S+:\d+|\(native\))/m,
        Ta = /^(eval@)?(\[native code])?$/,
        Ra = {
          parse(ZZ) {
            return ZZ ? void 0 !== ZZ.stacktrace || void 0 !== ZZ["opera#sourceloc"] ? this.parseOpera(ZZ) : ZZ.stack && ZZ.stack.match(Fa) ? this.parseV8OrIE(ZZ) : ZZ.stack ? this.parseFFOrSafari(ZZ) : [] : []
          },
          extractLocation(ZZ) {
            if (-1 === ZZ.indexOf(":")) return [ZZ];
            const fZ = /(.+?)(?::(\d+))?(?::(\d+))?$/.exec(ZZ.replace(/[()]/g, ""));
            if (!fZ) throw new Error(`Cannot parse given url: ${ZZ}`);
            return [fZ[1], fZ[2] || void 0, fZ[3] || void 0]
          },
          parseV8OrIE(ZZ) {
            return ZZ.stack.split("\n").filter((function(ZZ) {
              return !!ZZ.match(Fa)
            }), this).map((function(ZZ) {
              ZZ.indexOf("(eval ") > -1 && (ZZ = ZZ.replace(/eval code/g, "eval").replace(/(\(eval at [^()]*)|(\),.*$)/g, ""));
              let fZ = ZZ.replace(/^\s+/, "").replace(/\(eval code/g, "(");
              const QZ = fZ.match(/ (\((.+):(\d+):(\d+)\)$)/);
              fZ = QZ ? fZ.replace(QZ[0], "") : fZ;
              const aZ = fZ.split(/\s+/).slice(1),
                sZ = this.extractLocation(QZ ? QZ[1] : aZ.pop());
              return new Ya({
                functionName: aZ.join(" ") || void 0,
                fileName: ["eval", "<anonymous>"].indexOf(sZ[0]) > -1 ? void 0 : sZ[0],
                lineNumber: sZ[1],
                columnNumber: sZ[2]
              })
            }), this)
          },
          parseFFOrSafari(ZZ) {
            return ZZ.stack.split("\n").filter((function(ZZ) {
              return !ZZ.match(Ta)
            }), this).map((function(ZZ) {
              if (ZZ.indexOf(" > eval") > -1 && (ZZ = ZZ.replace(/ line (\d+)(?: > eval line \d+)* > eval:\d+:\d+/g, ":$1")), -1 === ZZ.indexOf("@") && -1 === ZZ.indexOf(":")) return new Ya({
                functionName: ZZ
              });
              {
                const fZ = /((.*".+"[^@]*)?[^@]*)(?:@)/,
                  QZ = ZZ.match(fZ),
                  aZ = QZ && QZ[1] ? QZ[1] : void 0,
                  sZ = this.extractLocation(ZZ.replace(fZ, ""));
                return new Ya({
                  functionName: aZ,
                  fileName: sZ[0],
                  lineNumber: sZ[1],
                  columnNumber: sZ[2]
                })
              }
            }), this)
          },
          parseOpera(ZZ) {
            return !ZZ.stacktrace || ZZ.message.indexOf("\n") > -1 && ZZ.message.split("\n").length > ZZ.stacktrace.split("\n").length ? this.parseOpera9(ZZ) : ZZ.stack ? this.parseOpera11(ZZ) : this.parseOpera10(ZZ)
          },
          parseOpera9(ZZ) {
            const fZ = /Line (\d+).*script (?:in )?(\S+)/i,
              QZ = ZZ.message.split("\n"),
              aZ = [];
            for (let sZ = 2, GZ = QZ.length; GZ > sZ; sZ += 2) {
              const ZZ = fZ.exec(QZ[sZ]);
              ZZ && aZ.push(new Ya({
                fileName: ZZ[2],
                lineNumber: parseFloat(ZZ[1])
              }))
            }
            return aZ
          },
          parseOpera10(ZZ) {
            const fZ = /Line (\d+).*script (?:in )?(\S+)(?:: In function (\S+))?$/i,
              QZ = ZZ.stacktrace.split("\n"),
              aZ = [];
            for (let sZ = 0, GZ = QZ.length; GZ > sZ; sZ += 2) {
              const ZZ = fZ.exec(QZ[sZ]);
              ZZ && aZ.push(new Ya({
                functionName: ZZ[3] || void 0,
                fileName: ZZ[2],
                lineNumber: parseFloat(ZZ[1])
              }))
            }
            return aZ
          },
          parseOpera11(ZZ) {
            return ZZ.stack.split("\n").filter((function(ZZ) {
              return !!ZZ.match(Oa) && !ZZ.match(/^Error created at/)
            }), this).map((function(ZZ) {
              const fZ = ZZ.split("@"),
                QZ = this.extractLocation(fZ.pop());
              return new Ya({
                functionName: (fZ.shift() || "").replace(/<anonymous function(: (\w+))?>/, "$2").replace(/\([^)]*\)/g, "") || void 0,
                fileName: QZ[0],
                lineNumber: QZ[1],
                columnNumber: QZ[2]
              })
            }), this)
          }
        };

      function ma(ZZ) {
        if (!ZZ || !ZZ.outerHTML) return "";
        let fZ = "";
        for (; ZZ.parentElement;) {
          let QZ = ZZ.localName;
          if (!QZ) break;
          QZ = QZ.toLowerCase();
          const aZ = ZZ.parentElement,
            sZ = [];
          if (aZ.children && aZ.children.length > 0)
            for (let ZZ = 0; aZ.children.length > ZZ; ZZ++) {
              const fZ = aZ.children[ZZ];
              fZ.localName && fZ.localName.toLowerCase && fZ.localName.toLowerCase() === QZ && sZ.push(fZ)
            }
          sZ.length > 1 && (QZ += `:eq(${sZ.indexOf(ZZ)})`), fZ = QZ + (fZ ? ">" + fZ : ""), ZZ = aZ
        }
        return fZ
      }

      function la(ZZ) {
        return Array.isArray(ZZ)
      }

      function xa(ZZ) {
        return "object" == typeof ZZ && null !== ZZ && !la(ZZ)
      }

      function wa(ZZ, fZ) {
        if (0 === fZ) return !0;
        const QZ = Object.keys(ZZ);
        for (const aZ of QZ)
          if (xa(ZZ[aZ]) && wa(ZZ[aZ], fZ - 1)) return !0;
        return !1
      }

      function ja(ZZ, fZ) {
        const QZ = {
          numOfKeysLimit: 50,
          depthOfLimit: 4
        };
        Object.assign(QZ, fZ);
        const aZ = [],
          sZ = [];
        return JSON.stringify(ZZ, (function(ZZ, fZ) {
          if (aZ.length > 0) {
            const QZ = aZ.indexOf(this);
            ~QZ ? aZ.splice(QZ + 1) : aZ.push(this), ~QZ ? sZ.splice(QZ, 1 / 0, ZZ) : sZ.push(ZZ), ~aZ.indexOf(fZ) && (fZ = aZ[0] === fZ ? "[Circular ~]" : "[Circular ~." + sZ.slice(0, aZ.indexOf(fZ)).join(".") + "]")
          } else aZ.push(fZ);
          if (null === fZ) return fZ;
          if (void 0 === fZ) return "undefined";
          if (xa(GZ = fZ) && Object.keys(GZ).length > QZ.numOfKeysLimit || "function" == typeof GZ || xa(GZ) && wa(GZ, QZ.depthOfLimit)) return function(ZZ) {
            let fZ = ZZ.toString();
            return QZ.stringLengthLimit && fZ.length > QZ.stringLengthLimit && (fZ = `${fZ.slice(0,QZ.stringLengthLimit)}...`), fZ
          }(fZ);
          var GZ;
          if ("bigint" == typeof fZ) return fZ.toString() + "n";
          if (fZ instanceof Event) {
            const ZZ = {};
            for (const QZ in fZ) {
              const aZ = fZ[QZ];
              ZZ[QZ] = la(aZ) ? ma(aZ.length ? aZ[0] : null) : aZ
            }
            return ZZ
          }
          return fZ instanceof Node ? fZ instanceof HTMLElement ? fZ ? fZ.outerHTML : "" : fZ.nodeName : fZ instanceof Error ? fZ.stack ? fZ.stack + "\nEnd of stack for Error object" : fZ.name + ": " + fZ.message : fZ
        }))
      }
      var Ba = {
        level: ["assert", "clear", "count", "countReset", "debug", "dir", "dirxml", "error", "group", "groupCollapsed", "groupEnd", "info", "log", "table", "time", "timeEnd", "timeLog", "trace", "warn"],
        lengthThreshold: 1e3,
        logger: "console"
      };

      function Zs(ZZ, fZ, QZ) {
        const aZ = QZ ? Object.assign({}, Ba, QZ) : Ba,
          sZ = aZ.logger;
        if (!sZ) return () => {};
        let GZ;
        GZ = "string" == typeof sZ ? fZ[sZ] : sZ;
        let pZ = 0,
          yZ = !1,
          rZ = !0;
        const NZ = [];
        if (aZ.level.includes("error")) {
          const QZ = fZ => {
            const QZ = fZ.message;
            ZZ({
              level: "error",
              trace: Ra.parse(fZ.error).map((ZZ => ZZ.toString())),
              payload: [ja(QZ, aZ.stringifyOptions)]
            })
          };
          fZ.addEventListener("error", QZ), NZ.push((() => {
            fZ.removeEventListener("error", QZ)
          }));
          const sZ = fZ => {
            let QZ, sZ;
            fZ.reason instanceof Error ? (QZ = fZ.reason, sZ = [ja(`Uncaught (in promise) ${QZ.name}: ${QZ.message}`, aZ.stringifyOptions)]) : (QZ = new Error, sZ = [ja("Uncaught (in promise)", aZ.stringifyOptions), ja(fZ.reason, aZ.stringifyOptions)]), ZZ({
              level: "error",
              trace: Ra.parse(QZ).map((ZZ => ZZ.toString())),
              payload: sZ
            })
          };
          fZ.addEventListener("unhandledrejection", sZ), NZ.push((() => {
            fZ.removeEventListener("unhandledrejection", sZ)
          }))
        }
        for (const IZ of aZ.level) NZ.push(gZ(GZ, IZ));
        return () => {
          rZ = !1, NZ.forEach((ZZ => ZZ()))
        };

        function gZ(fZ, QZ) {
          return fZ[QZ] ? function(sZ, GZ) {
            try {
              if (!(GZ in sZ)) return () => {};
              const NZ = sZ[GZ],
                gZ = {
                  next: NZ
                },
                IZ = (sZ => function() {
                  for (var GZ = arguments.length, NZ = new Array(GZ), gZ = 0; gZ < GZ; gZ++) NZ[gZ] = arguments[gZ];
                  if (sZ.apply(fZ, NZ), rZ && !("assert" === QZ && NZ[0] || yZ)) {
                    yZ = !0;
                    try {
                      const fZ = Ra.parse(new Error).map((ZZ => ZZ.toString())).splice(1),
                        sZ = ("assert" === QZ ? NZ.slice(1) : NZ).map((ZZ => ja(ZZ, aZ.stringifyOptions)));
                      pZ++, aZ.lengthThreshold > pZ ? ZZ({
                        level: QZ,
                        trace: fZ,
                        payload: sZ
                      }) : pZ === aZ.lengthThreshold && ZZ({
                        level: "warn",
                        trace: [],
                        payload: [ja("The number of log records reached the threshold.")]
                      })
                    } catch (ZZ) {
                      sZ.apply(fZ, ["rrweb logger error:", ZZ, ...NZ])
                    } finally {
                      yZ = !1
                    }
                  }
                })((function() {
                  for (var ZZ = arguments.length, fZ = new Array(ZZ), QZ = 0; QZ < ZZ; QZ++) fZ[QZ] = arguments[QZ];
                  return gZ.next.apply(this, fZ)
                }));
              return "function" == typeof IZ && (IZ.prototype = IZ.prototype || {}, Object.defineProperties(IZ, {
                __rrweb_original__: {
                  enumerable: !1,
                  value: NZ
                },
                __rrweb_layer__: {
                  enumerable: !1,
                  value: gZ
                }
              })), sZ[GZ] = IZ, () => {
                if (sZ[GZ] === IZ) return void(sZ[GZ] = gZ.next);
                const ZZ = ZZ => {
                  var fZ;
                  return "function" == typeof ZZ ? null !== (fZ = ZZ.__rrweb_layer__) && void 0 !== fZ ? fZ : ZZ.__posthog_layer__ : void 0
                };
                let fZ = sZ[GZ],
                  QZ = ZZ(fZ);
                for (; QZ;) {
                  if (QZ.next === IZ) return void(QZ.next = gZ.next);
                  fZ = QZ.next, QZ = ZZ(fZ)
                }
              }
            } catch (ZZ) {
              return () => {}
            }
          }(fZ, QZ) : () => {}
        }
      }
      const fs = "u" > typeof window ? window : void 0,
        Qs = "u" > typeof globalThis ? globalThis : fs,
        as = null == Qs ? void 0 : Qs.document,
        ss = null == Qs ? void 0 : Qs.location;
      null != Qs && Qs.XMLHttpRequest && new Qs.XMLHttpRequest;
      const Gs = "undefined" != typeof globalThis ? globalThis : fs;
      Gs && "undefined" == typeof self && (Gs.self = Gs), Gs && "undefined" == typeof File && (Gs.File = function() {});
      const ps = null != fs ? fs : {},
        ys = Object.prototype,
        rs = ys.hasOwnProperty,
        Ns = ys.toString,
        gs = Array.isArray || function(ZZ) {
          return "[object Array]" === Ns.call(ZZ)
        },
        Is = ZZ => "function" == typeof ZZ,
        Cs = ZZ => ZZ === Object(ZZ) && !gs(ZZ),
        Ks = ZZ => void 0 === ZZ,
        vs = ZZ => "[object String]" == Ns.call(ZZ),
        us = ZZ => null === ZZ,
        qs = ZZ => Ks(ZZ) || us(ZZ),
        zs = ZZ => "[object Number]" == Ns.call(ZZ) && ZZ == ZZ,
        hs = ZZ => "[object Boolean]" === Ns.call(ZZ),
        os = ZZ => ZZ instanceof FormData;

      function ns(ZZ, fZ, QZ, aZ, sZ) {
        return fZ > QZ && (aZ.warn("min cannot be greater than max."), fZ = QZ), zs(ZZ) ? ZZ > QZ ? (aZ.warn(" cannot be  greater than max: " + QZ + ". Using max value instead."), QZ) : fZ > ZZ ? (aZ.warn(" cannot be less than min: " + fZ + ". Using min value instead."), fZ) : ZZ : (aZ.warn(" must be a number. using max or fallback. max: " + QZ + ", fallback: " + sZ), ns(null != sZ ? sZ : QZ, fZ, QZ, aZ))
      }
      var cs = class {
        constructor(ZZ) {
          this.C = {}, this.I = ZZ.I, this.R = ns(ZZ.bucketSize, 0, 100, ZZ.A), this.$ = ns(ZZ.refillRate, 0, this.R, ZZ.A), this.O = ns(ZZ.refillInterval, 0, 864e5, ZZ.A)
        }
        F(ZZ, fZ) {
          const QZ = Math.floor((fZ - ZZ.lastAccess) / this.O);
          QZ > 0 && (ZZ.tokens = Math.min(ZZ.tokens + QZ * this.$, this.R), ZZ.lastAccess = ZZ.lastAccess + QZ * this.O)
        }
        consumeRateLimit(ZZ) {
          var fZ;
          const QZ = Date.now(),
            aZ = String(ZZ);
          let sZ = this.C[aZ];
          return sZ ? this.F(sZ, QZ) : (sZ = {
            tokens: this.R,
            lastAccess: QZ
          }, this.C[aZ] = sZ), 0 === sZ.tokens || (sZ.tokens--, 0 === sZ.tokens && (null === (fZ = this.I) || void 0 === fZ || fZ.call(this, ZZ)), 0 === sZ.tokens)
        }
        stop() {
          this.C = {}
        }
      };

      function bs(ZZ) {
        return ZZ ? ZZ.split("#")[0] : ZZ
      }
      const As = "NativeGzipValidationError";
      let Ws;
      const Ss = ZZ => {
          throw function(ZZ, fZ) {
            const QZ = new Error(fZ);
            try {
              Object.defineProperty(QZ, "name", {
                value: ZZ,
                writable: !0,
                enumerable: !0,
                configurable: !0
              })
            } catch (ZZ) {}
            return QZ
          }(As, `Native gzip produced invalid output: ${ZZ}`)
        },
        Ls = (es = GZ((function*(ZZ, fZ) {
          18 > ZZ.size && Ss("too-short");
          const QZ = new Uint8Array(yield ZZ.slice(0, 10).arrayBuffer());
          var aZ;
          (2 > (aZ = QZ).length || 31 !== aZ[0] || 139 !== aZ[1] || 8 !== QZ[2]) && Ss("invalid-header");
          const sZ = new DataView(yield ZZ.slice(ZZ.size - 8).arrayBuffer());
          sZ.getUint32(0, !0) !== (ZZ => {
            const fZ = (() => {
              if (Ws) return Ws;
              Ws = [];
              for (let ZZ = 0; 256 > ZZ; ZZ++) {
                let fZ = ZZ;
                for (let ZZ = 0; 8 > ZZ; ZZ++) fZ = 1 & fZ ? 3988292384 ^ fZ >>> 1 : fZ >>> 1;
                Ws[ZZ] = fZ >>> 0
              }
              return Ws
            })();
            let QZ = 4294967295;
            for (let aZ = 0; ZZ.length > aZ; aZ++) QZ = fZ[255 & (QZ ^ ZZ[aZ])] ^ QZ >>> 8;
            return (4294967295 ^ QZ) >>> 0
          })(fZ) && Ss("invalid-crc");
          const GZ = fZ.length >>> 0;
          sZ.getUint32(4, !0) !== GZ && Ss("invalid-size")
        })), function(ZZ, fZ) {
          return es.apply(this, arguments)
        });
      var es;

      function Ms() {
        return Ms = GZ((function*(ZZ) {
          let fZ = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
            QZ = arguments.length > 2 ? arguments[2] : void 0;
          try {
            const fZ = (new TextEncoder).encode(ZZ),
              QZ = new globalThis.CompressionStream("gzip"),
              sZ = QZ.writable.getWriter(),
              pZ = sZ.write(fZ).then((() => sZ.close())).catch((aZ = GZ((function*(ZZ) {
                try {
                  yield sZ.abort(ZZ)
                } catch (ZZ) {}
                throw ZZ
              })), function(ZZ) {
                return aZ.apply(this, arguments)
              })),
              yZ = new Response(QZ.readable).blob(),
              [rZ] = yield Promise.all([yZ, pZ]);
            return yield Ls(rZ, fZ), rZ
          } catch (ZZ) {
            if (null == QZ ? void 0 : QZ.rethrow) throw ZZ;
            return fZ && console.error("Failed to gzip compress data", ZZ), null
          }
          var aZ
        })), Ms.apply(this, arguments)
      }
      const Xs = "0.9.4",
        ds = {
          DEBUG: !1,
          LIB_VERSION: Xs,
          LIB_NAME: "browser-common",
          JS_SDK_VERSION: Xs
        },
        Es = function(ZZ) {
          let {
            debugEnabled: fZ
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          const QZ = {
            N(QZ) {
              let aZ;
              try {
                aZ = typeof window > "u" ? void 0 : window
              } catch (ZZ) {
                return
              }
              for (var sZ = arguments.length, GZ = new Array(sZ > 1 ? sZ - 1 : 0), pZ = 1; pZ < sZ; pZ++) GZ[pZ - 1] = arguments[pZ];
              aZ && (ds.DEBUG || aZ.POSTHOG_DEBUG || fZ) && !Ks(aZ.console) && aZ.console && ("__rrweb_original__" in aZ.console[QZ] ? aZ.console[QZ].__rrweb_original__ : aZ.console[QZ])(ZZ, ...GZ)
            },
            debug() {
              for (var ZZ = arguments.length, fZ = new Array(ZZ), aZ = 0; aZ < ZZ; aZ++) fZ[aZ] = arguments[aZ];
              QZ.N("debug", ...fZ)
            },
            info() {
              for (var ZZ = arguments.length, fZ = new Array(ZZ), aZ = 0; aZ < ZZ; aZ++) fZ[aZ] = arguments[aZ];
              QZ.N("log", ...fZ)
            },
            warn() {
              for (var ZZ = arguments.length, fZ = new Array(ZZ), aZ = 0; aZ < ZZ; aZ++) fZ[aZ] = arguments[aZ];
              QZ.N("warn", ...fZ)
            },
            error() {
              for (var ZZ = arguments.length, fZ = new Array(ZZ), aZ = 0; aZ < ZZ; aZ++) fZ[aZ] = arguments[aZ];
              QZ.N("error", ...fZ)
            },
            critical() {
              for (var fZ = arguments.length, QZ = new Array(fZ), aZ = 0; aZ < fZ; aZ++) QZ[aZ] = arguments[aZ];
              console.error(ZZ, ...QZ)
            },
            uninitializedWarning(ZZ) {
              QZ.error(`You must initialize PostHog before calling ${ZZ}`)
            },
            createLogger: (fZ, QZ) => Es(`${ZZ} ${fZ}`, QZ)
          };
          return QZ
        },
        ts = Es("[PostHog.js]"),
        Hs = ts.createLogger;

      function Ps(ZZ, fZ) {
        if (!qs(ZZ))
          if (gs(ZZ)) ZZ.forEach(fZ);
          else if (os(ZZ)) ZZ.forEach(((ZZ, QZ) => fZ(ZZ, QZ)));
        else
          for (const QZ in ZZ) rs.call(ZZ, QZ) && fZ(ZZ[QZ], QZ)
      }

      function Us(ZZ, fZ, QZ, aZ) {
        const {
          capture: sZ = !1,
          passive: GZ = !0
        } = null != aZ ? aZ : {};
        null == ZZ || ZZ.addEventListener(fZ, QZ, {
          capture: sZ,
          passive: GZ
        })
      }
      const ks = ["localhost", "127.0.0.1"],
        Vs = ZZ => {
          const fZ = null == as ? void 0 : as.createElement("a");
          return Ks(fZ) ? null : (fZ.href = ZZ, fZ)
        },
        Ds = () => {},
        Ys = ZZ => {
          var fZ;
          if (Is(ZZ)) return null !== (fZ = ZZ.__posthog_layer__) && void 0 !== fZ ? fZ : ZZ.__rrweb_layer__
        };

      function Os(ZZ, fZ, QZ) {
        try {
          if (!(fZ in ZZ)) return Ds;
          const aZ = {
              next: ZZ[fZ]
            },
            sZ = QZ((function() {
              for (var ZZ = arguments.length, fZ = new Array(ZZ), QZ = 0; QZ < ZZ; QZ++) fZ[QZ] = arguments[QZ];
              return aZ.next.apply(this, fZ)
            }));
          return Is(sZ) && (sZ.prototype = sZ.prototype || {}, Object.defineProperties(sZ, {
            __posthog_wrapped__: {
              enumerable: !1,
              value: !0
            },
            __posthog_layer__: {
              enumerable: !1,
              value: aZ
            }
          })), ZZ[fZ] = sZ, () => {
            if (ZZ[fZ] === sZ) return void(ZZ[fZ] = aZ.next);
            let QZ = ZZ[fZ],
              GZ = Ys(QZ);
            for (; GZ;) {
              if (GZ.next === sZ) return void(GZ.next = aZ.next);
              QZ = GZ.next, GZ = Ys(QZ)
            }
          }
        } catch (ZZ) {
          return Ds
        }
      }

      function Fs(ZZ, fZ) {
        var QZ;
        const aZ = function(ZZ) {
            try {
              return "string" == typeof ZZ ? new URL(ZZ).hostname : "url" in ZZ ? new URL(ZZ.url).hostname : ZZ.hostname
            } catch (ZZ) {
              return null
            }
          }(ZZ),
          sZ = {
            hostname: aZ,
            isHostDenied: !1
          };
        if (!(null === (QZ = fZ.payloadHostDenyList) || void 0 === QZ ? void 0 : QZ.length) || !(null == aZ ? void 0 : aZ.trim().length)) return sZ;
        for (const GZ of fZ.payloadHostDenyList)
          if (aZ.endsWith(GZ)) return {
            hostname: aZ,
            isHostDenied: !0
          };
        return sZ
      }

      function Ts(ZZ) {
        var fZ;
        const QZ = null == fs || null === (fZ = fs.location) || void 0 === fZ ? void 0 : fZ.href;
        return Ks(QZ) ? void 0 : function(ZZ, fZ) {
          var QZ;
          const aZ = null == ZZ || null === (QZ = ZZ.config) || void 0 === QZ ? void 0 : QZ.get_current_url;
          if (!Is(aZ)) return fZ;
          try {
            const ZZ = aZ(fZ);
            return vs(ZZ) && ZZ ? ZZ : fZ
          } catch (ZZ) {
            return ts.error("Error in get_current_url, falling back to window.location.href", ZZ), fZ
          }
        }(ZZ, QZ)
      }
      const Rs = "$stored_person_properties",
        ms = new RegExp("^(?:(4[0-9]{12}(?:[0-9]{3})?)|(5[1-5][0-9]{14})|(6(?:011|5[0-9]{2})[0-9]{12})|(3[47][0-9]{13})|(3(?:0[0-5]|[68][0-9])[0-9]{11})|((?:2131|1800|35[0-9]{3})[0-9]{11}))$"),
        ls = /(^|[^0-9A-Za-z_])([0-9][0-9 -]*[0-9])(?=$|[^0-9A-Za-z_])/g,
        xs = [16, 15, 14, 13],
        ws = new RegExp("^(\\d{3}-?\\d{2}-?\\d{4})$"),
        Bs = new RegExp("(^|[^0-9])((?!000|666)[0-9]{3}-?(?!00)[0-9]{2}-?(?!0000)[0-9]{4})(?=$|([^0-9]))", "g"),
        ZG = /[0-9A-Za-z_]/;

      function fG(ZZ) {
        let fZ = 0,
          QZ = !1;
        for (let aZ = ZZ.length - 1; aZ >= 0; aZ--) {
          let sZ = ZZ.charCodeAt(aZ) - 48;
          QZ && (sZ *= 2, sZ > 9 && (sZ -= 9)), fZ += sZ, QZ = !QZ
        }
        return fZ % 10 == 0
      }
      const QG = 1e6;

      function aG(ZZ) {
        var fZ;
        return Math.min(QG, null !== (fZ = ZZ.payloadSizeLimitBytes) && void 0 !== fZ ? fZ : QG)
      }
      const sG = {
          initiatorTypes: ["audio", "beacon", "body", "css", "early-hint", "embed", "fetch", "frame", "iframe", "icon", "image", "img", "input", "link", "navigation", "object", "ping", "script", "track", "video", "xmlhttprequest"],
          maskRequestFn: ZZ => ZZ,
          recordHeaders: !1,
          recordBody: !1,
          recordInitialRequests: !1,
          recordPerformance: !1,
          performanceEntryTypeToObserve: ["first-input", "navigation", "paint", "resource"],
          payloadSizeLimitBytes: QG,
          payloadHostDenyList: [".lr-ingest.io", ".ingest.sentry.io", ".clarity.ms", "google-analytics.com", "analytics.google.com", "nr-data.net", "datadoghq.com", "datadoghq.eu", "ddog-gov.com", "segment.io", "rudderstack.com", "amplitude.com", "mixpanel.com", "hotjar.com", "hotjar.io", "fullstory.com"],
          streamNetworkBody: !1
        },
        GG = ["authorization", "x-forwarded-for", "authorization", "cookie", "set-cookie", "x-api-key", "x-real-ip", "remote-addr", "forwarded", "proxy-authorization", "x-csrf-token", "x-csrftoken", "x-xsrf-token"],
        pG = ["password", "secret", "passwd", "api_key", "apikey", "auth", "credentials", "mysql_pwd", "privatekey", "private_key", "token"],
        yG = ["auth", "token", "secret", "session", "api-key", "apikey", "api_key", "credential", "password", "passwd", "cookie", "csrf", "xsrf"],
        rG = ZZ => {
          qs(ZZ) || Ps(Object.keys(ZZ), (fZ => {
            (ZZ => {
              const fZ = ZZ.toLowerCase();
              return GG.includes(fZ) || yG.some((ZZ => fZ.includes(ZZ)))
            })(fZ) && (ZZ[fZ] = "redacted")
          }))
        },
        NG = ["/s/", "/e/", "/i/"];

      function gG(ZZ, fZ, QZ, aZ) {
        if (qs(ZZ)) return ZZ;
        let sZ = (null == fZ ? void 0 : fZ["content-length"]) || function(ZZ) {
          return new Blob([ZZ]).size
        }(ZZ);
        return vs(sZ) && (sZ = parseInt(sZ)), sZ > QZ ? `[SessionRecording] ${aZ} body too large to record (${sZ} bytes)` : ZZ
      }

      function IG(ZZ, fZ) {
        if (qs(ZZ)) return ZZ;
        let QZ = ZZ;
        return function(ZZ) {
          let fZ = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          if (qs(ZZ)) return !1;
          if (vs(ZZ)) {
            if (ZZ = ZZ.trim(), fZ ? ms.test((ZZ || "").replace(/[- ]/g, "")) : function(ZZ) {
                let fZ;
                for (ls.lastIndex = 0; fZ = ls.exec(ZZ);) {
                  const ZZ = fZ[2];
                  if (!ZZ) continue;
                  const QZ = ZZ.replace(/[- ]/g, "");
                  for (let fZ = 0; QZ.length > fZ; fZ++)
                    for (const ZZ of xs) {
                      const aZ = fZ + ZZ;
                      if (QZ.length >= aZ) {
                        const ZZ = QZ.slice(fZ, aZ);
                        if (ms.test(ZZ) && fG(ZZ)) return !0
                      }
                    }
                }
                return !1
              }(ZZ)) return !1;
            if (fZ ? ws.test(ZZ) : function(ZZ) {
                let fZ;
                for (Bs.lastIndex = 0; fZ = Bs.exec(ZZ);) {
                  const ZZ = fZ[1],
                    QZ = fZ[3];
                  if (!(ZZ && QZ && ZG.test(ZZ) && ZG.test(QZ))) return !0
                }
                return !1
              }(ZZ)) return !1
          }
          return !0
        }(QZ, !1) || (QZ = "[SessionRecording] " + fZ + " body redacted"), Ps(pG, (ZZ => {
          (null == QZ ? void 0 : QZ.length) && -1 !== (null == QZ ? void 0 : QZ.indexOf(ZZ)) && (QZ = "[SessionRecording] " + fZ + " body redacted as might contain: " + ZZ)
        })), QZ
      }
      const CG = new WeakSet,
        KG = Hs("[Recorder]"),
        vG = ZZ => "navigation" === ZZ.entryType,
        uG = ZZ => "resource" === ZZ.entryType,
        qG = () => {};

      function zG(ZZ, fZ) {
        var QZ;
        return vG(fZ) && "complete" === (null === (QZ = ZZ.document) || void 0 === QZ ? void 0 : QZ.readyState) && fZ.loadEventEnd > 0
      }

      function hG(ZZ, fZ) {
        return fZ.recordInitialRequests ? ZZ.performance.getEntries().filter((QZ => zG(ZZ, QZ) || uG(QZ) && fZ.initiatorTypes.includes(QZ.initiatorType))) : fZ.performanceEntryTypeToObserve.includes("navigation") ? function(ZZ) {
          var fZ;
          return "complete" !== (null === (fZ = ZZ.document) || void 0 === fZ ? void 0 : fZ.readyState) ? [] : ZZ.performance.getEntriesByType("navigation").filter((fZ => zG(ZZ, fZ)))
        }(ZZ) : []
      }

      function oG(ZZ, fZ) {
        return !!fZ && (hs(fZ) || fZ[ZZ])
      }

      function nG(ZZ) {
        if ("undefined" == typeof Request) return !1;
        if (ZZ instanceof Request) return !0;
        try {
          return "[object Request]" === {}.toString.call(ZZ)
        } catch (ZZ) {
          return !1
        }
      }
      const JG = ["image/", "video/", "audio/", "font/", "application/octet-stream", "application/pdf", "application/zip", "application/wasm"];

      function cG(ZZ) {
        let {
          type: fZ,
          recordBody: QZ,
          headers: aZ,
          url: sZ
        } = ZZ;

        function GZ(ZZ) {
          const fZ = Object.keys(aZ).find((ZZ => "content-type" === ZZ.toLowerCase())),
            QZ = fZ && aZ[fZ];
          return ZZ.some((ZZ => null == QZ ? void 0 : QZ.toLowerCase().includes(ZZ)))
        }
        if (!QZ) return !1;
        if (function ZZ(fZ) {
            try {
              return "string" == typeof fZ ? fZ.startsWith("blob:") : fZ instanceof URL ? "blob:" === fZ.protocol : !!nG(fZ) && ZZ(fZ.url)
            } catch (ZZ) {
              return !1
            }
          }(sZ)) return !1;
        if (GZ(JG)) return !1;
        if (hs(QZ)) return !0;
        if (gs(QZ)) return GZ(QZ);
        const pZ = QZ[fZ];
        return hs(pZ) ? pZ : GZ(pZ)
      }

      function bG(ZZ, fZ, QZ, aZ, sZ) {
        return AG.apply(this, arguments)
      }

      function AG() {
        return AG = GZ((function*(ZZ, fZ, QZ, aZ, sZ) {
          let GZ = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
          if (GZ > 10) return KG.warn("Failed to get performance entry for request", {
            url: QZ,
            initiatorType: fZ
          }), null;
          const pZ = function(ZZ, fZ) {
            for (let QZ = ZZ.length - 1; QZ >= 0; QZ -= 1)
              if (fZ(ZZ[QZ])) return ZZ[QZ]
          }(ZZ.performance.getEntriesByName(QZ), (ZZ => uG(ZZ) && ZZ.initiatorType === fZ && (Ks(aZ) || ZZ.startTime >= aZ) && (Ks(sZ) || sZ >= ZZ.startTime)));
          return pZ || (yield new Promise((ZZ => setTimeout(ZZ, 50 * GZ))), bG(ZZ, fZ, QZ, aZ, sZ, GZ + 1))
        })), AG.apply(this, arguments)
      }

      function WG(ZZ) {
        let {
          body: fZ,
          options: QZ,
          url: aZ
        } = ZZ;
        if (qs(fZ)) return null;
        const {
          hostname: sZ,
          isHostDenied: GZ
        } = Fs(aZ, QZ);
        if (GZ) return sZ + " is in deny list";
        if (vs(fZ)) return fZ;
        if ((ZZ => "u" > typeof Document && ZZ instanceof Document)(fZ)) return fZ.textContent;
        if (os(fZ)) return function(ZZ) {
          let fZ, QZ, aZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "&";
          const sZ = [];
          return Ps(ZZ, (function(ZZ, aZ) {
            Ks(ZZ) || Ks(aZ) || "undefined" === aZ || (fZ = encodeURIComponent((ZZ => ZZ instanceof File)(ZZ) ? ZZ.name : ZZ.toString()), QZ = encodeURIComponent(aZ), sZ[sZ.length] = QZ + "=" + fZ)
          })), sZ.join(aZ)
        }(fZ);
        if (Cs(fZ)) try {
          return JSON.stringify(fZ)
        } catch (fZ) {
          return "[SessionReplay] Failed to stringify response object"
        }
        return "[SessionReplay] Cannot read body of type " + toString.call(fZ)
      }

      function SG(ZZ, fZ) {
        let {
          entry: QZ,
          method: sZ,
          status: GZ,
          networkRequest: pZ,
          isInitial: yZ,
          start: rZ,
          end: NZ,
          url: gZ,
          initiatorType: IZ
        } = fZ;
        rZ = QZ ? QZ.startTime : rZ, NZ = QZ ? QZ.responseEnd : NZ;
        const CZ = Math.floor(Date.now() - ZZ.performance.now()),
          KZ = Math.floor(CZ + (rZ || 0)),
          vZ = [aZ(aZ({}, QZ ? JSON.parse(JSON.stringify(QZ.toJSON())) : {
            name: gZ
          }), {}, {
            startTime: Ks(rZ) ? void 0 : Math.round(rZ),
            endTime: Ks(NZ) ? void 0 : Math.round(NZ),
            timeOrigin: CZ,
            timestamp: KZ,
            method: sZ,
            initiatorType: IZ || (QZ ? QZ.initiatorType : void 0),
            status: GZ,
            requestHeaders: pZ.requestHeaders,
            requestBody: pZ.requestBody,
            responseHeaders: pZ.responseHeaders,
            responseBody: pZ.responseBody,
            isInitial: yZ
          })];
        if ((ZZ => !us(ZZ) && ("navigation" === ZZ.entryType || "resource" === ZZ.entryType))(QZ))
          for (const aZ of QZ.serverTiming || []) vZ.push({
            timeOrigin: CZ,
            timestamp: KZ,
            startTime: Math.round(QZ.startTime),
            name: aZ.name,
            duration: aZ.duration,
            entryType: "serverTiming"
          });
        return vZ
      }
      const LG = ["video/", "audio/"];

      function eG(ZZ) {
        return Cs(ZZ) && Is(ZZ.getReader) && Is(ZZ.tee)
      }
      const MG = "[SessionReplay] Timeout while trying to read body",
        XG = "[SessionReplay] Failed to read body";

      function dG(ZZ) {
        return `${XG}: ${ZZ}`
      }

      function EG(ZZ) {
        return `[SessionReplay] Body too large to record (> ${ZZ} bytes)`
      }

      function tG(ZZ, fZ) {
        if (!fZ.streamNetworkBody) return function(ZZ) {
          return new Promise((fZ => {
            const QZ = setTimeout((() => fZ(MG)), 500);
            try {
              ZZ.clone().text().then((ZZ => fZ(ZZ)), (ZZ => fZ(dG(ZZ)))).finally((() => clearTimeout(QZ)))
            } catch (ZZ) {
              clearTimeout(QZ), fZ(XG)
            }
          }))
        }(ZZ);
        const QZ = aG(fZ);
        return function(ZZ, fZ) {
          try {
            var QZ, aZ;
            const sZ = null === (QZ = ZZ.headers) || void 0 === QZ || null === (aZ = QZ.get) || void 0 === aZ ? void 0 : aZ.call(QZ, "content-length");
            if (!sZ) return !1;
            const GZ = parseInt(sZ, 10);
            return Number.isFinite(GZ) && GZ > fZ
          } catch (ZZ) {
            return !1
          }
        }(ZZ, QZ) ? Promise.resolve(EG(QZ)) : function(ZZ, fZ) {
          return new Promise((QZ => {
            let aZ, sZ = !1;

            function GZ() {
              try {
                null == aZ || aZ.cancel().catch((() => {}))
              } catch (ZZ) {}
            }

            function pZ(ZZ) {
              sZ || (sZ = !0, clearTimeout(yZ), GZ(), QZ(ZZ))
            }
            const yZ = setTimeout((() => pZ(MG)), 500);
            let rZ;
            try {
              rZ = ZZ.clone()
            } catch (ZZ) {
              return void pZ(XG)
            }
            const NZ = rZ.body;
            if (!eG(NZ) || "undefined" == typeof TextDecoder) {
              try {
                rZ.text().then((ZZ => pZ(ZZ)), (ZZ => pZ(dG(ZZ))))
              } catch (ZZ) {
                pZ(XG)
              }
              return
            }
            try {
              aZ = NZ.getReader()
            } catch (ZZ) {
              return void pZ(XG)
            }
            const gZ = [];
            let IZ = 0;
            ! function ZZ() {
              aZ.read().then((QZ => {
                let {
                  done: aZ,
                  value: yZ
                } = QZ;
                if (sZ) GZ();
                else if (aZ) pZ((new TextDecoder).decode(function(ZZ, fZ) {
                  const QZ = new Uint8Array(fZ);
                  let aZ = 0;
                  for (const sZ of ZZ) QZ.set(sZ, aZ), aZ += sZ.byteLength;
                  return QZ
                }(gZ, IZ)));
                else {
                  if (yZ) {
                    if (IZ + yZ.byteLength > fZ) return void pZ(EG(fZ));
                    IZ += yZ.byteLength, gZ.push(yZ)
                  }
                  ZZ()
                }
              }), (ZZ => pZ(dG(ZZ))))
            }()
          }))
        }(ZZ, QZ)
      }

      function iG(ZZ) {
        return HG.apply(this, arguments)
      }

      function HG() {
        return (HG = GZ((function*(ZZ) {
          let {
            r: fZ,
            options: QZ,
            url: aZ
          } = ZZ;
          const {
            hostname: sZ,
            isHostDenied: GZ
          } = Fs(aZ, QZ);
          return GZ ? Promise.resolve(sZ + " is in deny list") : tG(fZ, QZ)
        }))).apply(this, arguments)
      }

      function PG(ZZ) {
        return UG.apply(this, arguments)
      }

      function UG() {
        return (UG = GZ((function*(ZZ) {
          let {
            r: fZ,
            options: QZ,
            url: aZ
          } = ZZ;
          const sZ = function(ZZ) {
            let {
              r: fZ,
              options: QZ,
              url: aZ
            } = ZZ;
            var sZ;
            if ("chunked" === fZ.headers.get("Transfer-Encoding")) return "Chunked Transfer-Encoding is not supported";
            const GZ = null === (sZ = fZ.headers.get("Content-Type")) || void 0 === sZ ? void 0 : sZ.toLowerCase(),
              pZ = LG.some((ZZ => null == GZ ? void 0 : GZ.startsWith(ZZ)));
            if (GZ && pZ) return `Content-Type ${GZ} is not supported`;
            const {
              hostname: yZ,
              isHostDenied: rZ
            } = Fs(aZ, QZ);
            return rZ ? yZ + " is in deny list" : null
          }({
            r: fZ,
            options: QZ,
            url: aZ
          });
          return us(sZ) ? tG(fZ, QZ) : Promise.resolve(sZ)
        }))).apply(this, arguments)
      }
      let kG = null;

      function VG(ZZ, fZ, QZ) {
        if (!("performance" in fZ)) return () => {};
        if (kG) return KG.warn("Network observer already initialised, doing nothing"), () => {};
        const sZ = QZ ? Object.assign({}, sG, QZ) : sG;
        let pZ = !0,
          yZ = !1;
        const rZ = fZ => {
            if (!pZ) return;
            const QZ = [];
            let GZ = !1;
            fZ.requests.forEach((ZZ => {
              const fZ = "serverTiming" === ZZ.entryType;
              if (fZ && GZ) return;
              let aZ;
              try {
                aZ = sZ.maskRequestFn(ZZ)
              } catch (ZZ) {
                return yZ || (yZ = !0, KG.warn("Network capture masking callback failed; dropping the record. Further masking failures will not be logged for this observer.")), void(fZ || (GZ = !0))
              }
              fZ || (GZ = !aZ || (ZZ => !!ZZ && CG.has(ZZ))(aZ)), aZ && QZ.push(aZ)
            })), QZ.length > 0 && ZZ(aZ(aZ({}, fZ), {}, {
              requests: QZ
            }))
          },
          NZ = function(ZZ, fZ, QZ) {
            try {
              ZZ({
                requests: hG(fZ, QZ).flatMap((ZZ => SG(fZ, {
                  entry: ZZ,
                  method: void 0,
                  status: void 0,
                  networkRequest: {},
                  isInitial: !0
                }))),
                isInitial: !0
              })
            } catch (ZZ) {
              KG.error("Failed to capture initial performance entries for network capture", ZZ)
            }
            const aZ = fZ.PerformanceObserver,
              sZ = null == aZ ? void 0 : aZ.supportedEntryTypes;
            if (!aZ || !gs(sZ)) return;
            const GZ = sZ.filter((ZZ => QZ.performanceEntryTypeToObserve.includes(ZZ)));
            if (!GZ.length) return;
            const pZ = new aZ((aZ => {
              ZZ({
                requests: aZ.getEntries().filter((ZZ => vG(ZZ) || uG(ZZ) && QZ.initiatorTypes.includes(ZZ.initiatorType) && (ZZ => !QZ.recordBody && !QZ.recordHeaders || "xmlhttprequest" !== ZZ.initiatorType && "fetch" !== ZZ.initiatorType)(ZZ))).flatMap((ZZ => SG(fZ, {
                  entry: ZZ,
                  method: void 0,
                  status: void 0,
                  networkRequest: {}
                })))
              })
            }));
            return pZ.observe({
              entryTypes: GZ
            }), () => {
              pZ.disconnect()
            }
          }(rZ, fZ, sZ),
          gZ = sZ.recordHeaders || sZ.recordBody;
        if (!NZ && !gZ) return pZ = !1, qG;
        let IZ = () => {},
          CZ = () => {};
        return gZ && (IZ = function(ZZ, fZ, QZ) {
          if (!QZ.initiatorTypes.includes("xmlhttprequest")) return () => {};
          const aZ = oG("request", QZ.recordHeaders),
            sZ = oG("response", QZ.recordHeaders),
            GZ = Os(fZ.XMLHttpRequest.prototype, "open", (GZ => function(pZ, yZ) {
              let rZ = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
                NZ = arguments.length > 3 ? arguments[3] : void 0,
                gZ = arguments.length > 4 ? arguments[4] : void 0;
              const IZ = this;
              try {
                const GZ = new Request(yZ),
                  rZ = {};
                let NZ, gZ;
                const CZ = {},
                  KZ = IZ.setRequestHeader.bind(IZ);
                IZ.setRequestHeader = (ZZ, fZ) => (CZ[ZZ] = fZ, KZ(ZZ, fZ)), aZ && (rZ.requestHeaders = CZ);
                const vZ = IZ.send.bind(IZ);
                IZ.send = ZZ => (cG({
                  type: "request",
                  headers: CZ,
                  url: yZ,
                  recordBody: QZ.recordBody
                }) && (rZ.requestBody = WG({
                  body: ZZ,
                  options: QZ,
                  url: yZ
                })), NZ = fZ.performance.now(), vZ(ZZ));
                const uZ = () => {
                    IZ.removeEventListener("readystatechange", qZ), IZ.removeEventListener("error", uZ), IZ.removeEventListener("abort", uZ), IZ.removeEventListener("timeout", uZ)
                  },
                  qZ = () => {
                    if (IZ.readyState !== IZ.DONE) return;
                    uZ(), gZ = fZ.performance.now();
                    const aZ = {};
                    IZ.getAllResponseHeaders().trim().split(/[\r\n]+/).forEach((ZZ => {
                      const fZ = ZZ.split(": "),
                        QZ = fZ.shift(),
                        sZ = fZ.join(": ");
                      QZ && (aZ[QZ] = sZ)
                    })), sZ && (rZ.responseHeaders = aZ), cG({
                      type: "response",
                      headers: aZ,
                      url: yZ,
                      recordBody: QZ.recordBody
                    }) && (rZ.responseBody = WG({
                      body: IZ.response,
                      options: QZ,
                      url: yZ
                    })), bG(fZ, "xmlhttprequest", GZ.url, NZ, gZ).then((QZ => {
                      ZZ({
                        requests: SG(fZ, {
                          entry: QZ,
                          method: pZ,
                          status: null == IZ ? void 0 : IZ.status,
                          networkRequest: rZ,
                          start: NZ,
                          end: gZ,
                          url: yZ.toString(),
                          initiatorType: "xmlhttprequest"
                        })
                      })
                    })).catch((() => {}))
                  };
                IZ.addEventListener("readystatechange", qZ), IZ.addEventListener("error", uZ), IZ.addEventListener("abort", uZ), IZ.addEventListener("timeout", uZ)
              } catch (ZZ) {
                KG.error("Failed to instrument XHR for network capture", ZZ)
              }
              GZ.call(IZ, pZ, yZ.toString(), rZ, NZ, gZ)
            }));
          return () => {
            GZ()
          }
        }(rZ, fZ, sZ), CZ = !0 === sZ.captureFetchSynchronously ? function(ZZ, fZ, QZ) {
          if (!QZ.initiatorTypes.includes("fetch")) return () => {};
          const aZ = oG("request", QZ.recordHeaders),
            sZ = oG("response", QZ.recordHeaders),
            pZ = Os(fZ, "fetch", (pZ => function(yZ, rZ) {
              let NZ;
              try {
                NZ = new Request(yZ, rZ)
              } catch (ZZ) {
                KG.error("Failed to instrument fetch for network capture", ZZ);
                try {
                  return Promise.resolve(pZ(yZ, rZ))
                } catch (ZZ) {
                  return new Promise(((QZ, aZ) => aZ(ZZ)))
                }
              }
              const gZ = {};
              let IZ, CZ;
              const KZ = GZ((function*() {
                  try {
                    const ZZ = {};
                    NZ.headers.forEach(((fZ, QZ) => {
                      ZZ[QZ] = fZ
                    })), aZ && (gZ.requestHeaders = ZZ), !eG(null == rZ ? void 0 : rZ.body) && cG({
                      type: "request",
                      headers: ZZ,
                      url: yZ,
                      recordBody: QZ.recordBody
                    }) && (gZ.requestBody = yield iG({
                      r: NZ,
                      options: QZ,
                      url: yZ
                    }))
                  } catch (ZZ) {
                    KG.error("Failed to record fetch request for network capture", ZZ)
                  }
                }))(),
                vZ = (uZ = GZ((function*(ZZ) {
                  try {
                    const fZ = {};
                    ZZ.headers.forEach(((ZZ, QZ) => {
                      fZ[QZ] = ZZ
                    })), sZ && (gZ.responseHeaders = fZ), cG({
                      type: "response",
                      headers: fZ,
                      url: yZ,
                      recordBody: QZ.recordBody
                    }) && (gZ.responseBody = yield PG({
                      r: ZZ,
                      options: QZ,
                      url: yZ
                    }))
                  } catch (ZZ) {
                    KG.error("Failed to record fetch response for network capture", ZZ)
                  }
                })), function(ZZ) {
                  return uZ.apply(this, arguments)
                });
              var uZ;
              try {
                IZ = fZ.performance.now()
              } catch (ZZ) {}
              let qZ;
              try {
                qZ = nG(yZ) ? pZ(NZ) : pZ(yZ, rZ)
              } catch (ZZ) {
                qZ = new Promise(((QZ, aZ) => aZ(ZZ)))
              }
              const zZ = Promise.resolve(qZ).then((ZZ => {
                try {
                  CZ = fZ.performance.now()
                } catch (ZZ) {}
                return {
                  status: "fulfilled",
                  response: ZZ
                }
              }), (ZZ => ({
                status: "rejected",
                error: ZZ
              })));
              return GZ((function*() {
                let QZ;
                try {
                  yield KZ;
                  const ZZ = yield zZ;
                  if ("rejected" === ZZ.status) throw ZZ.error;
                  return QZ = ZZ.response, yield vZ(QZ), QZ
                } finally {
                  (aZ = QZ, bG(fZ, "fetch", NZ.url, IZ, CZ).then((QZ => {
                    ZZ({
                      requests: SG(fZ, {
                        entry: QZ,
                        method: NZ.method,
                        status: null == aZ ? void 0 : aZ.status,
                        networkRequest: gZ,
                        start: IZ,
                        end: CZ,
                        url: NZ.url,
                        initiatorType: "fetch"
                      })
                    })
                  }))).catch((() => {}))
                }
                var aZ
              }))()
            }));
          return () => {
            pZ()
          }
        }(rZ, fZ, sZ) : function(ZZ, fZ, QZ) {
          if (!QZ.initiatorTypes.includes("fetch")) return () => {};
          const aZ = oG("request", QZ.recordHeaders),
            sZ = oG("response", QZ.recordHeaders),
            pZ = Os(fZ, "fetch", (pZ => function() {
              var yZ = GZ((function*(GZ, yZ) {
                let rZ, NZ;
                try {
                  rZ = new Request(GZ, yZ)
                } catch (ZZ) {
                  return KG.error("Failed to instrument fetch for network capture", ZZ), pZ(GZ, yZ)
                }
                const gZ = {};
                let IZ, CZ;
                try {
                  try {
                    const ZZ = {};
                    rZ.headers.forEach(((fZ, QZ) => {
                      ZZ[QZ] = fZ
                    })), aZ && (gZ.requestHeaders = ZZ), !eG(null == yZ ? void 0 : yZ.body) && cG({
                      type: "request",
                      headers: ZZ,
                      url: GZ,
                      recordBody: QZ.recordBody
                    }) && (gZ.requestBody = yield iG({
                      r: rZ,
                      options: QZ,
                      url: GZ
                    }))
                  } catch (ZZ) {
                    KG.error("Failed to record fetch request for network capture", ZZ)
                  }
                  IZ = fZ.performance.now(), NZ = nG(GZ) ? yield pZ(rZ): yield pZ(GZ, yZ), CZ = fZ.performance.now();
                  try {
                    const ZZ = {};
                    NZ.headers.forEach(((fZ, QZ) => {
                      ZZ[QZ] = fZ
                    })), sZ && (gZ.responseHeaders = ZZ), cG({
                      type: "response",
                      headers: ZZ,
                      url: GZ,
                      recordBody: QZ.recordBody
                    }) && (gZ.responseBody = yield PG({
                      r: NZ,
                      options: QZ,
                      url: GZ
                    }))
                  } catch (ZZ) {
                    KG.error("Failed to record fetch response for network capture", ZZ)
                  }
                  return NZ
                } finally {
                  bG(fZ, "fetch", rZ.url, IZ, CZ).then((QZ => {
                    ZZ({
                      requests: SG(fZ, {
                        entry: QZ,
                        method: rZ.method,
                        status: null == NZ ? void 0 : NZ.status,
                        networkRequest: gZ,
                        start: IZ,
                        end: CZ,
                        url: rZ.url,
                        initiatorType: "fetch"
                      })
                    })
                  })).catch((() => {}))
                }
              }));
              return function(ZZ, fZ) {
                return yZ.apply(this, arguments)
              }
            }()));
          return () => {
            pZ()
          }
        }(rZ, fZ, sZ)), kG = () => {
          pZ = !1, null == NZ || NZ(), IZ(), CZ(), kG = null
        }, kG
      }
      const DG = "$replay_override_sampling",
        YG = "$replay_override_linked_flag",
        OG = "$replay_override_url_trigger",
        FG = "$replay_override_event_trigger",
        TG = "$session_is_sampled",
        RG = "$session_recording_url_trigger_activated_session",
        mG = "$session_recording_event_trigger_activated_session",
        lG = "$posthog_sr_group_event_trigger_",
        xG = "$posthog_sr_group_url_trigger_",
        wG = "$sess_rec_flush_size",
        jG = "$sdk_debug_replay_event_trigger_status",
        BG = "$sdk_debug_replay_linked_flag_trigger_status",
        Zp = "$sdk_debug_replay_matched_recording_trigger_groups",
        fp = "$sdk_debug_replay_pending_trigger_conditions",
        Qp = "$sdk_debug_replay_remote_trigger_matching_config",
        ap = "$sdk_debug_replay_trigger_groups_count",
        sp = "$sdk_debug_replay_url_trigger_status",
        Gp = "$sdk_debug_rrweb_attached",
        pp = "$sdk_debug_rrweb_start_attempted",
        yp = "$session_recording_start_reason",
        rp = "disabled",
        Np = "sampled",
        gp = "active",
        Ip = "buffering",
        Cp = "paused",
        Kp = "rrweb_error",
        vp = "trigger_activated",
        qp = "trigger_pending",
        zp = "trigger_disabled";

      function hp(ZZ, fZ, QZ, aZ, sZ, GZ) {
        return 0 === fZ ? zp : (null == ZZ ? void 0 : ZZ.get_property(QZ ? aZ + QZ : sZ)) === GZ ? vp : qp
      }

      function op(ZZ, fZ, QZ) {
        return fZ.some((fZ => {
          var aZ;
          return "regex" === fZ.matching && (null !== (aZ = null == QZ ? void 0 : QZ.get(fZ.url)) && void 0 !== aZ ? aZ : new RegExp(fZ.url)).test(ZZ)
        }))
      }

      function np(ZZ) {
        return ZZ.includes("trigger_activated") ? vp : ZZ.includes("trigger_pending") ? qp : zp
      }

      function Jp(ZZ) {
        const fZ = new Set(ZZ);
        switch (fZ.delete(zp), fZ.size) {
          case 0:
            return zp;
          case 1:
            return Array.from(fZ)[0];
          default:
            return qp
        }
      }
      var cp = class {
          constructor(ZZ) {
            this.q = ZZ
          }
          triggerStatus(ZZ) {
            return np(this.q.map((fZ => fZ.triggerStatus(ZZ))))
          }
          triggerStatusNoSideEffects(ZZ) {
            return np(this.q.map((fZ => fZ.triggerStatusNoSideEffects(ZZ))))
          }
          stop() {
            this.q.forEach((ZZ => ZZ.stop()))
          }
        },
        bp = class {
          constructor(ZZ) {
            this.q = ZZ
          }
          triggerStatus(ZZ) {
            return Jp(this.q.map((fZ => fZ.triggerStatus(ZZ))))
          }
          triggerStatusNoSideEffects(ZZ) {
            return Jp(this.q.map((fZ => fZ.triggerStatusNoSideEffects(ZZ))))
          }
          stop() {
            this.q.forEach((ZZ => ZZ.stop()))
          }
        },
        Ap = class {
          triggerStatus() {
            return this.triggerStatusNoSideEffects()
          }
          triggerStatusNoSideEffects() {
            return vp
          }
          stop() {}
        };
      const Wp = ZZ => "sessionRecording" in ZZ;
      var Sp = class {
          constructor(ZZ, fZ) {
            this._instance = ZZ, this.j = [], this.B = [], this.H = new Map, this.U = new Map, this.W = "", this.urlBlocked = !1, this.V = fZ
          }
          onConfig(ZZ) {
            var fZ, QZ;
            this.j = (Wp(ZZ) ? Cs(ZZ.sessionRecording) ? null === (fZ = ZZ.sessionRecording) || void 0 === fZ ? void 0 : fZ.urlTriggers : [] : null == ZZ ? void 0 : ZZ.urlTriggers) || [], this.B = (Wp(ZZ) ? Cs(ZZ.sessionRecording) ? null === (QZ = ZZ.sessionRecording) || void 0 === QZ ? void 0 : QZ.urlBlocklist : [] : null == ZZ ? void 0 : ZZ.urlBlocklist) || [], this.G()
          }
          G() {
            this.H.clear(), this.U.clear();
            for (const ZZ of this.j)
              if ("regex" === ZZ.matching && !this.H.has(ZZ.url)) try {
                this.H.set(ZZ.url, new RegExp(ZZ.url))
              } catch (fZ) {
                ts.error("Invalid URL trigger regex pattern:", ZZ.url, fZ)
              }
            for (const ZZ of this.B)
              if ("regex" === ZZ.matching && !this.U.has(ZZ.url)) try {
                this.U.set(ZZ.url, new RegExp(ZZ.url))
              } catch (fZ) {
                ts.error("Invalid URL blocklist regex pattern:", ZZ.url, fZ)
              }
          }
          onRemoteConfig(ZZ) {
            this.onConfig(ZZ)
          }
          Z(ZZ) {
            return hp(this._instance, this.j.length, this.V, xG, RG, ZZ)
          }
          triggerStatus(ZZ) {
            const fZ = this.triggerStatusNoSideEffects(ZZ);
            return this._instance.register_for_session({
              [sp]: fZ
            }), fZ
          }
          triggerStatusNoSideEffects(ZZ) {
            return this.Z(ZZ)
          }
          isCurrentUrlBlocked() {
            const ZZ = Ts(this._instance);
            if (!ZZ) return !1;
            try {
              return op(ZZ, this.B, this.U)
            } catch (ZZ) {
              return !0
            }
          }
          checkUrlBlocklist(ZZ, fZ) {
            const QZ = Ts(this._instance);
            if (!QZ) return;
            if (QZ === this.W) return;
            this.W = QZ;
            const aZ = this.urlBlocked,
              sZ = op(QZ, this.B, this.U);
            aZ && sZ || (sZ && !aZ ? ZZ() : !sZ && aZ && fZ())
          }
          checkUrlTriggerConditions(ZZ, fZ, QZ, aZ) {
            const sZ = Ts(this._instance);
            if (!sZ) return;
            if (sZ === this.W) return;
            this.W = sZ;
            const GZ = this.urlBlocked,
              pZ = op(sZ, this.B, this.U);
            pZ && !GZ ? ZZ() : !pZ && GZ && fZ();
            const yZ = this.Z(aZ) === vp,
              rZ = op(sZ, this.j, this.H);
            !yZ && rZ && QZ("url", sZ)
          }
          stop() {
            this.W = ""
          }
        },
        Lp = class {
          constructor(ZZ) {
            this._instance = ZZ, this.linkedFlag = null, this.linkedFlagSeen = !1, this.J = () => {}
          }
          triggerStatus() {
            const ZZ = this.triggerStatusNoSideEffects();
            return this._instance.register_for_session({
              [BG]: ZZ
            }), ZZ
          }
          triggerStatusNoSideEffects() {
            let ZZ = qp;
            return qs(this.linkedFlag) && (ZZ = zp), this.linkedFlagSeen && (ZZ = vp), ZZ
          }
          onConfig(ZZ, fZ) {
            var QZ;
            if (this.linkedFlag = (Wp(ZZ) ? Cs(ZZ.sessionRecording) ? null === (QZ = ZZ.sessionRecording) || void 0 === QZ ? void 0 : QZ.linkedFlag : null : null == ZZ ? void 0 : ZZ.linkedFlag) || null, !qs(this.linkedFlag) && !this.linkedFlagSeen) {
              const ZZ = vs(this.linkedFlag) ? this.linkedFlag : this.linkedFlag.flag,
                QZ = vs(this.linkedFlag) ? null : this.linkedFlag.variant;
              this.J = this._instance.onFeatureFlags(((aZ, sZ) => {
                let GZ = !1;
                if (Cs(sZ) && ZZ in sZ) {
                  const fZ = sZ[ZZ];
                  GZ = hs(fZ) ? !0 === fZ : QZ ? fZ === QZ : !!fZ
                }
                const pZ = GZ && !this.linkedFlagSeen;
                this.linkedFlagSeen = GZ, pZ && fZ(ZZ, QZ)
              }))
            }
          }
          onRemoteConfig(ZZ, fZ) {
            this.onConfig(ZZ, fZ)
          }
          stop() {
            this.J()
          }
        },
        ep = class {
          constructor(ZZ, fZ) {
            this._instance = ZZ, this.K = [], this.V = fZ
          }
          onConfig(ZZ) {
            var fZ;
            this.K = (Wp(ZZ) ? Cs(ZZ.sessionRecording) ? null === (fZ = ZZ.sessionRecording) || void 0 === fZ ? void 0 : fZ.eventTriggers : [] : null == ZZ ? void 0 : ZZ.eventTriggers) || []
          }
          onRemoteConfig(ZZ) {
            this.onConfig(ZZ)
          }
          X(ZZ) {
            return hp(this._instance, this.K.length, this.V, lG, mG, ZZ)
          }
          triggerStatus(ZZ) {
            const fZ = this.triggerStatusNoSideEffects(ZZ);
            return this._instance.register_for_session({
              [jG]: fZ
            }), fZ
          }
          triggerStatusNoSideEffects(ZZ) {
            return this.X(ZZ)
          }
          checkEventTriggerConditions(ZZ, fZ, QZ) {
            if (0 === this.K.length) return;
            const aZ = this.X(QZ) === vp,
              sZ = this.K.includes(ZZ);
            !aZ && sZ && fZ("event", ZZ)
          }
          stop() {}
        },
        Mp = class {
          constructor(ZZ, fZ, QZ) {
            if (this._instance = ZZ, this.group = fZ, this.Y = new Sp(ZZ, fZ.id), this.tt = new ep(ZZ, fZ.id), this.et = new Lp(ZZ), fZ.conditions.events && fZ.conditions.events.length > 0 || fZ.conditions.urls && fZ.conditions.urls.length > 0 || fZ.conditions.flag) {
              const ZZ = (fZ.conditions.events || []).map((ZZ => ZZ.name)),
                aZ = {
                  urlTriggers: fZ.conditions.urls || [],
                  eventTriggers: ZZ,
                  linkedFlag: fZ.conditions.flag || null,
                  urlBlocklist: []
                };
              this.Y.onConfig(aZ), this.tt.onConfig(aZ), this.et.onConfig(aZ, QZ);
              const sZ = [this.tt, this.Y, this.et];
              this.nt = "any" === fZ.conditions.matchType ? new cp(sZ) : new bp(sZ)
            } else this.nt = new Ap
          }
          triggerStatus(ZZ) {
            return this.nt.triggerStatus(ZZ)
          }
          triggerStatusNoSideEffects(ZZ) {
            return this.nt.triggerStatusNoSideEffects(ZZ)
          }
          getPendingTriggerConditions(ZZ) {
            return "trigger_pending" !== this.triggerStatusNoSideEffects(ZZ) ? [] : [{
              label: "URL condition not matched",
              status: this.Y.triggerStatusNoSideEffects(ZZ)
            }, {
              label: "event condition not matched",
              status: this.tt.triggerStatusNoSideEffects(ZZ)
            }, {
              label: "linked flag condition not matched",
              status: this.et.triggerStatusNoSideEffects()
            }].filter((ZZ => {
              let {
                status: fZ
              } = ZZ;
              return fZ === qp
            })).map((ZZ => {
              let {
                label: fZ
              } = ZZ;
              return fZ
            }))
          }
          checkEventTriggerConditions(ZZ, fZ, QZ) {
            this.tt.checkEventTriggerConditions(ZZ, fZ, QZ)
          }
          checkUrlTriggerConditions(ZZ, fZ, QZ, aZ) {
            this.Y.checkUrlTriggerConditions(ZZ, fZ, QZ, aZ)
          }
          activateTrigger(ZZ, fZ) {
            var QZ;
            const aZ = "url" === ZZ ? xG + this.group.id : lG + this.group.id;
            null === (QZ = this._instance.persistence) || void 0 === QZ || QZ.register({
              [aZ]: fZ
            })
          }
          stop() {
            this.Y.stop(), this.tt.stop(), this.et.stop()
          }
        };

      function Xp(ZZ) {
        if (ZZ.rrwebError) return Kp;
        if (!ZZ.receivedFlags) return Ip;
        if (!ZZ.isRecordingEnabled) return rp;
        if (ZZ.urlTriggerMatching.urlBlocked) return Cp;
        const fZ = !0 === ZZ.isSampled,
          QZ = new cp([ZZ.eventTriggerMatching, ZZ.urlTriggerMatching, ZZ.linkedFlagMatching]).triggerStatus(ZZ.sessionId);
        return fZ ? Np : "trigger_activated" === QZ ? gp : "trigger_pending" === QZ ? Ip : !1 === ZZ.isSampled ? rp : gp
      }

      function dp(ZZ) {
        if (ZZ.rrwebError) return Kp;
        if (!ZZ.receivedFlags) return Ip;
        if (!ZZ.isRecordingEnabled) return rp;
        if (ZZ.urlTriggerMatching.urlBlocked) return Cp;
        const fZ = new bp([ZZ.eventTriggerMatching, ZZ.urlTriggerMatching, ZZ.linkedFlagMatching]).triggerStatus(ZZ.sessionId),
          QZ = fZ !== zp,
          aZ = hs(ZZ.isSampled);
        return QZ && "trigger_pending" === fZ ? Ip : QZ && "trigger_disabled" === fZ || aZ && !ZZ.isSampled ? rp : !0 === ZZ.isSampled ? Np : gp
      }

      function Ep() {
        const ZZ = [];
        return function(fZ, QZ) {
          if (Cs(QZ) || gs(QZ)) {
            for (; ZZ.length > 0 && ZZ[ZZ.length - 1] !== this;) ZZ.pop();
            return ZZ.includes(QZ) ? "[Circular]" : (ZZ.push(QZ), QZ)
          }
          return QZ
        }
      }

      function tp(ZZ) {
        try {
          const fZ = JSON.stringify(ZZ, Ep());
          return fZ ? new Blob([fZ]).size : 0
        } catch (ZZ) {
          return -1
        }
      }

      function ip(ZZ) {
        if (us(ZZ)) return 4;
        if (Ks(ZZ)) return 0;
        switch (typeof ZZ) {
          case "string":
            return ZZ.length + 2;
          case "number":
            return String(ZZ).length;
          case "boolean":
            return ZZ ? 4 : 5;
          case "object": {
            if (gs(ZZ)) {
              let fZ = 2;
              for (let QZ = 0; ZZ.length > QZ; QZ++) {
                QZ > 0 && (fZ += 1);
                const aZ = ZZ[QZ];
                fZ += Ks(aZ) || us(aZ) ? 4 : ip(aZ)
              }
              return fZ
            }
            const fZ = ZZ;
            let QZ = 2,
              aZ = !0;
            for (const ZZ in fZ) {
              if (!{}.hasOwnProperty.call(fZ, ZZ)) continue;
              const sZ = fZ[ZZ];
              Ks(sZ) || (aZ || (QZ += 1), aZ = !1, QZ += ZZ.length + 3 + ip(sZ))
            }
            return QZ
          }
          default:
            return 0
        }
      }

      function Hp(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 6606028.8;
        if (ZZ.size >= fZ && ZZ.data.length > 1) {
          const fZ = Math.floor(ZZ.data.length / 2),
            QZ = ZZ.sizes.slice(0, fZ),
            aZ = ZZ.sizes.slice(fZ);
          return [Hp({
            size: QZ.reduce(((ZZ, fZ) => ZZ + fZ), 0),
            data: ZZ.data.slice(0, fZ),
            sizes: QZ,
            sessionId: ZZ.sessionId,
            windowId: ZZ.windowId
          }), Hp({
            size: aZ.reduce(((ZZ, fZ) => ZZ + fZ), 0),
            data: ZZ.data.slice(fZ),
            sizes: aZ,
            sessionId: ZZ.sessionId,
            windowId: ZZ.windowId
          })].flatMap((ZZ => ZZ))
        }
        return [ZZ]
      }
      var Pp = Uint8Array,
        Up = Uint16Array,
        kp = Uint32Array,
        Vp = new Pp([0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0, 0, 0, 0]),
        Dp = new Pp([0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13, 0, 0]),
        Yp = new Pp([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]),
        Op = function(ZZ, fZ) {
          for (var QZ = new Up(31), aZ = 0; 31 > aZ; ++aZ) QZ[aZ] = fZ += 1 << ZZ[aZ - 1];
          var sZ = new kp(QZ[30]);
          for (aZ = 1; 30 > aZ; ++aZ)
            for (var GZ = QZ[aZ]; QZ[aZ + 1] > GZ; ++GZ) sZ[GZ] = GZ - QZ[aZ] << 5 | aZ;
          return [QZ, sZ]
        },
        Fp = Op(Vp, 2),
        Tp = Fp[1];
      Fp[0][28] = 258, Tp[258] = 28;
      for (var Rp = Op(Dp, 0)[1], mp = new Up(32768), lp = 0; 32768 > lp; ++lp) {
        var xp = (43690 & lp) >>> 1 | (21845 & lp) << 1;
        mp[lp] = ((65280 & (xp = (61680 & (xp = (52428 & xp) >>> 2 | (13107 & xp) << 2)) >>> 4 | (3855 & xp) << 4)) >>> 8 | (255 & xp) << 8) >>> 1
      }
      var wp = function(ZZ, fZ, QZ) {
          for (var aZ = ZZ.length, sZ = 0, GZ = new Up(fZ); aZ > sZ; ++sZ) ++GZ[ZZ[sZ] - 1];
          var pZ, yZ = new Up(fZ);
          for (sZ = 0; fZ > sZ; ++sZ) yZ[sZ] = yZ[sZ - 1] + GZ[sZ - 1] << 1;
          if (QZ) {
            pZ = new Up(1 << fZ);
            var rZ = 15 - fZ;
            for (sZ = 0; aZ > sZ; ++sZ)
              if (ZZ[sZ])
                for (var NZ = sZ << 4 | ZZ[sZ], gZ = fZ - ZZ[sZ], IZ = yZ[ZZ[sZ] - 1]++ << gZ, CZ = IZ | (1 << gZ) - 1; CZ >= IZ; ++IZ) pZ[mp[IZ] >>> rZ] = NZ
          } else
            for (pZ = new Up(aZ), sZ = 0; aZ > sZ; ++sZ) pZ[sZ] = mp[yZ[ZZ[sZ] - 1]++] >>> 15 - ZZ[sZ];
          return pZ
        },
        jp = new Pp(288);
      for (lp = 0; 144 > lp; ++lp) jp[lp] = 8;
      for (lp = 144; 256 > lp; ++lp) jp[lp] = 9;
      for (lp = 256; 280 > lp; ++lp) jp[lp] = 7;
      for (lp = 280; 288 > lp; ++lp) jp[lp] = 8;
      var Bp = new Pp(32);
      for (lp = 0; 32 > lp; ++lp) Bp[lp] = 5;
      var Zy = wp(jp, 9, 0),
        fy = wp(Bp, 5, 0),
        Qy = function(ZZ) {
          return (ZZ / 8 | 0) + (7 & ZZ && 1)
        },
        ay = function(ZZ, fZ, QZ) {
          (null == fZ || 0 > fZ) && (fZ = 0), (null == QZ || QZ > ZZ.length) && (QZ = ZZ.length);
          var aZ = new(ZZ instanceof Up ? Up : ZZ instanceof kp ? kp : Pp)(QZ - fZ);
          return aZ.set(ZZ.subarray(fZ, QZ)), aZ
        },
        sy = function(ZZ, fZ, QZ) {
          var aZ = fZ / 8 | 0;
          ZZ[aZ] |= QZ <<= 7 & fZ, ZZ[aZ + 1] |= QZ >>> 8
        },
        Gy = function(ZZ, fZ, QZ) {
          var aZ = fZ / 8 | 0;
          ZZ[aZ] |= QZ <<= 7 & fZ, ZZ[aZ + 1] |= QZ >>> 8, ZZ[aZ + 2] |= QZ >>> 16
        },
        py = function(ZZ, fZ) {
          for (var QZ = [], aZ = 0; ZZ.length > aZ; ++aZ) ZZ[aZ] && QZ.push({
            s: aZ,
            f: ZZ[aZ]
          });
          var sZ = QZ.length,
            GZ = QZ.slice();
          if (!sZ) return [new Pp(0), 0];
          if (1 == sZ) {
            var pZ = new Pp(QZ[0].s + 1);
            return pZ[QZ[0].s] = 1, [pZ, 1]
          }
          QZ.sort((function(ZZ, fZ) {
            return ZZ.f - fZ.f
          })), QZ.push({
            s: -1,
            f: 25001
          });
          var yZ = QZ[0],
            rZ = QZ[1],
            NZ = 0,
            gZ = 1,
            IZ = 2;
          for (QZ[0] = {
              s: -1,
              f: yZ.f + rZ.f,
              l: yZ,
              r: rZ
            }; gZ != sZ - 1;) yZ = QZ[QZ[IZ].f > QZ[NZ].f ? NZ++ : IZ++], rZ = QZ[NZ != gZ && QZ[IZ].f > QZ[NZ].f ? NZ++ : IZ++], QZ[gZ++] = {
            s: -1,
            f: yZ.f + rZ.f,
            l: yZ,
            r: rZ
          };
          var CZ = GZ[0].s;
          for (aZ = 1; sZ > aZ; ++aZ) GZ[aZ].s > CZ && (CZ = GZ[aZ].s);
          var KZ = new Up(CZ + 1),
            vZ = yy(QZ[gZ - 1], KZ, 0);
          if (vZ > fZ) {
            aZ = 0;
            var uZ = 0,
              qZ = vZ - fZ,
              zZ = 1 << qZ;
            for (GZ.sort((function(ZZ, fZ) {
                return KZ[fZ.s] - KZ[ZZ.s] || ZZ.f - fZ.f
              })); sZ > aZ; ++aZ) {
              var hZ = GZ[aZ].s;
              if (fZ >= KZ[hZ]) break;
              uZ += zZ - (1 << vZ - KZ[hZ]), KZ[hZ] = fZ
            }
            for (uZ >>>= qZ; uZ > 0;) {
              var oZ = GZ[aZ].s;
              fZ > KZ[oZ] ? uZ -= 1 << fZ - KZ[oZ]++ - 1 : ++aZ
            }
            for (; aZ >= 0 && uZ; --aZ) {
              var nZ = GZ[aZ].s;
              KZ[nZ] == fZ && (--KZ[nZ], ++uZ)
            }
            vZ = fZ
          }
          return [new Pp(KZ), vZ]
        },
        yy = function(ZZ, fZ, QZ) {
          return -1 == ZZ.s ? Math.max(yy(ZZ.l, fZ, QZ + 1), yy(ZZ.r, fZ, QZ + 1)) : fZ[ZZ.s] = QZ
        },
        ry = function(ZZ) {
          for (var fZ = ZZ.length; fZ && !ZZ[--fZ];);
          for (var QZ = new Up(++fZ), aZ = 0, sZ = ZZ[0], GZ = 1, pZ = function(ZZ) {
              QZ[aZ++] = ZZ
            }, yZ = 1; fZ >= yZ; ++yZ)
            if (ZZ[yZ] == sZ && yZ != fZ) ++GZ;
            else {
              if (!sZ && GZ > 2) {
                for (; GZ > 138; GZ -= 138) pZ(32754);
                GZ > 2 && (pZ(GZ > 10 ? GZ - 11 << 5 | 28690 : GZ - 3 << 5 | 12305), GZ = 0)
              } else if (GZ > 3) {
                for (pZ(sZ), --GZ; GZ > 6; GZ -= 6) pZ(8304);
                GZ > 2 && (pZ(GZ - 3 << 5 | 8208), GZ = 0)
              }
              for (; GZ--;) pZ(sZ);
              GZ = 1, sZ = ZZ[yZ]
            } return [QZ.subarray(0, aZ), fZ]
        },
        Ny = function(ZZ, fZ) {
          for (var QZ = 0, aZ = 0; fZ.length > aZ; ++aZ) QZ += ZZ[aZ] * fZ[aZ];
          return QZ
        },
        gy = function(ZZ, fZ, QZ) {
          var aZ = QZ.length,
            sZ = Qy(fZ + 2);
          ZZ[sZ] = 255 & aZ, ZZ[sZ + 1] = aZ >>> 8, ZZ[sZ + 2] = 255 ^ ZZ[sZ], ZZ[sZ + 3] = 255 ^ ZZ[sZ + 1];
          for (var GZ = 0; aZ > GZ; ++GZ) ZZ[sZ + GZ + 4] = QZ[GZ];
          return 8 * (sZ + 4 + aZ)
        },
        Iy = function(ZZ, fZ, QZ, aZ, sZ, GZ, pZ, yZ, rZ, NZ, gZ) {
          sy(fZ, gZ++, QZ), ++sZ[256];
          for (var IZ = py(sZ, 15), CZ = IZ[0], KZ = IZ[1], vZ = py(GZ, 15), uZ = vZ[0], qZ = vZ[1], zZ = ry(CZ), hZ = zZ[0], oZ = zZ[1], nZ = ry(uZ), JZ = nZ[0], cZ = nZ[1], bZ = new Up(19), AZ = 0; hZ.length > AZ; ++AZ) bZ[31 & hZ[AZ]]++;
          for (AZ = 0; JZ.length > AZ; ++AZ) bZ[31 & JZ[AZ]]++;
          for (var WZ = py(bZ, 7), SZ = WZ[0], LZ = WZ[1], eZ = 19; eZ > 4 && !SZ[Yp[eZ - 1]]; --eZ);
          var MZ, XZ, dZ, EZ, tZ = NZ + 5 << 3,
            iZ = Ny(sZ, jp) + Ny(GZ, Bp) + pZ,
            HZ = Ny(sZ, CZ) + Ny(GZ, uZ) + pZ + 14 + 3 * eZ + Ny(bZ, SZ) + (2 * bZ[16] + 3 * bZ[17] + 7 * bZ[18]);
          if (iZ >= tZ && HZ >= tZ) return gy(fZ, gZ, ZZ.subarray(rZ, rZ + NZ));
          if (sy(fZ, gZ, 1 + (iZ > HZ)), gZ += 2, iZ > HZ) {
            MZ = wp(CZ, KZ, 0), XZ = CZ, dZ = wp(uZ, qZ, 0), EZ = uZ;
            var PZ = wp(SZ, LZ, 0);
            for (sy(fZ, gZ, oZ - 257), sy(fZ, gZ + 5, cZ - 1), sy(fZ, gZ + 10, eZ - 4), gZ += 14, AZ = 0; eZ > AZ; ++AZ) sy(fZ, gZ + 3 * AZ, SZ[Yp[AZ]]);
            gZ += 3 * eZ;
            for (var UZ = [hZ, JZ], kZ = 0; 2 > kZ; ++kZ) {
              var VZ = UZ[kZ];
              for (AZ = 0; VZ.length > AZ; ++AZ) sy(fZ, gZ, PZ[DZ = 31 & VZ[AZ]]), gZ += SZ[DZ], DZ > 15 && (sy(fZ, gZ, VZ[AZ] >>> 5 & 127), gZ += VZ[AZ] >>> 12)
            }
          } else MZ = Zy, XZ = jp, dZ = fy, EZ = Bp;
          for (AZ = 0; yZ > AZ; ++AZ)
            if (aZ[AZ] > 255) {
              var DZ;
              Gy(fZ, gZ, MZ[257 + (DZ = aZ[AZ] >>> 18 & 31)]), gZ += XZ[DZ + 257], DZ > 7 && (sy(fZ, gZ, aZ[AZ] >>> 23 & 31), gZ += Vp[DZ]);
              var YZ = 31 & aZ[AZ];
              Gy(fZ, gZ, dZ[YZ]), gZ += EZ[YZ], YZ > 3 && (Gy(fZ, gZ, aZ[AZ] >>> 5 & 8191), gZ += Dp[YZ])
            } else Gy(fZ, gZ, MZ[aZ[AZ]]), gZ += XZ[aZ[AZ]];
          return Gy(fZ, gZ, MZ[256]), gZ + XZ[256]
        },
        Cy = new kp([65540, 131080, 131088, 131104, 262176, 1048704, 1048832, 2114560, 2117632]),
        Ky = (new Pp(0), function() {
          for (var ZZ = new kp(256), fZ = 0; 256 > fZ; ++fZ) {
            for (var QZ = fZ, aZ = 9; --aZ;) QZ = (1 & QZ && 3988292384) ^ QZ >>> 1;
            ZZ[fZ] = QZ
          }
          return ZZ
        }()),
        vy = function(ZZ, fZ, QZ) {
          for (; QZ; ++fZ) ZZ[fZ] = QZ, QZ >>>= 8
        };

      function uy(ZZ, fZ) {
        var QZ = "";
        if (!fZ && "undefined" != typeof TextDecoder) return (new TextDecoder).decode(ZZ);
        for (var aZ = 0; ZZ.length > aZ;) {
          var sZ = ZZ[aZ++];
          128 > sZ || fZ ? QZ += String.fromCharCode(sZ) : 224 > sZ ? QZ += String.fromCharCode((31 & sZ) << 6 | 63 & ZZ[aZ++]) : 240 > sZ ? QZ += String.fromCharCode((15 & sZ) << 12 | (63 & ZZ[aZ++]) << 6 | 63 & ZZ[aZ++]) : (sZ = ((15 & sZ) << 18 | (63 & ZZ[aZ++]) << 12 | (63 & ZZ[aZ++]) << 6 | 63 & ZZ[aZ++]) - 65536, QZ += String.fromCharCode(55296 | sZ >> 10, 56320 | 1023 & sZ))
        }
        return QZ
      }
      var qy = class {
        constructor(ZZ) {
          let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          var QZ, aZ, sZ, GZ;
          this._rrweb = ZZ, this.it = fZ, this.rt = {}, this.ot = Date.now(), this.st = -1 / 0, this.ut = () => {
            const ZZ = Date.now(),
              fZ = ZZ - this.ot;
            fZ > 0 ? (this.ct = Math.min(this.dt, this.ct + fZ / 1e3 * this.ht), this.ot = ZZ) : this.ot = ZZ
          }, this.ft = ZZ => {
            if (!this.rt[ZZ]) {
              var fZ, QZ;
              this.rt[ZZ] = !0;
              const aZ = this.vt(ZZ);
              null === (fZ = (QZ = this.it).onBlockedNode) || void 0 === fZ || fZ.call(QZ, ZZ, aZ)
            }
          }, this.yt = ZZ => {
            const fZ = this.vt(ZZ);
            if ("svg" !== (null == fZ ? void 0 : fZ.nodeName) && fZ instanceof Element) {
              const ZZ = fZ.closest("svg");
              if (ZZ) return [this._rrweb.mirror.getId(ZZ), ZZ]
            }
            return [ZZ, fZ]
          }, this.vt = ZZ => this._rrweb.mirror.getNode(ZZ), this.bt = ZZ => {
            var fZ, QZ, aZ, sZ, GZ, pZ, yZ, rZ;
            return (null !== (fZ = null === (QZ = ZZ.removes) || void 0 === QZ ? void 0 : QZ.length) && void 0 !== fZ ? fZ : 0) + (null !== (aZ = null === (sZ = ZZ.attributes) || void 0 === sZ ? void 0 : sZ.length) && void 0 !== aZ ? aZ : 0) + (null !== (GZ = null === (pZ = ZZ.texts) || void 0 === pZ ? void 0 : pZ.length) && void 0 !== GZ ? GZ : 0) + (null !== (yZ = null === (rZ = ZZ.adds) || void 0 === rZ ? void 0 : rZ.length) && void 0 !== yZ ? yZ : 0)
          }, this.throttleMutations = ZZ => {
            if (3 !== ZZ.type || 0 !== ZZ.data.source) return ZZ;
            const fZ = ZZ.data,
              QZ = this.bt(fZ);
            if (fZ.attributes) {
              const ZZ = fZ.attributes.length;
              fZ.attributes = fZ.attributes.filter((ZZ => {
                const [fZ] = this.yt(ZZ.id);
                return !this.wt.consumeRateLimit(fZ) && ZZ
              }));
              const QZ = ZZ - fZ.attributes.length;
              var aZ, sZ;
              QZ > 0 && (null === (aZ = (sZ = this.it).onDroppedAttributeMutations) || void 0 === aZ || aZ.call(sZ, QZ))
            }
            const GZ = this.bt(fZ);
            if (0 === GZ && QZ !== GZ) return;
            if (this.kt) return ZZ;
            this.ut();
            const pZ = ip(ZZ);
            var yZ, rZ;
            return pZ > this.ct ? (null === (yZ = (rZ = this.it).onDroppedOversizedMutation) || void 0 === yZ || yZ.call(rZ, pZ), void this._t()) : (this.ct -= pZ, ZZ)
          }, this._t = () => {
            if (this.St) return;
            const ZZ = Math.max(0, this.xt - (Date.now() - this.st));
            this.St = setTimeout((() => {
              var ZZ, fZ;
              this.St = void 0, this.st = Date.now(), null === (ZZ = (fZ = this.it).requestFullSnapshot) || void 0 === ZZ || ZZ.call(fZ)
            }), ZZ)
          }, this.wt = new cs({
            bucketSize: null !== (QZ = this.it.bucketSize) && void 0 !== QZ ? QZ : 100,
            refillRate: null !== (aZ = this.it.refillRate) && void 0 !== aZ ? aZ : 10,
            refillInterval: 1e3,
            I: this.ft,
            A: ts
          }), this.dt = null !== (sZ = this.it.bytesBucketSize) && void 0 !== sZ ? sZ : 0, this.ht = null !== (GZ = this.it.bytesRefillRate) && void 0 !== GZ ? GZ : 25600, this.kt = !Number.isFinite(this.dt) || 0 >= this.dt, this.ct = this.dt;
          const pZ = this.it.resyncIntervalMs;
          this.xt = zs(pZ) && Number.isFinite(pZ) && pZ > 0 ? pZ : 3e5
        }
        reset() {
          this.rt = {}, this.St && (clearTimeout(this.St), this.St = void 0), this.st = Date.now()
        }
        stop() {
          this.wt.stop(), this.reset(), this.ct = this.dt, this.ot = Date.now(), this.st = -1 / 0
        }
      };
      Math.trunc || (Math.trunc = function(ZZ) {
        return 0 > ZZ ? Math.ceil(ZZ) : Math.floor(ZZ)
      }), Number.isInteger || (Number.isInteger = function(ZZ) {
        return zs(ZZ) && isFinite(ZZ) && Math.floor(ZZ) === ZZ
      }), fs && !Ks(fs.crypto) && crypto;
      let zy = null;
      const hy = {
        At() {
          if (!us(zy)) return zy;
          if (zy = !0, Ks(fs)) zy = !1;
          else try {
            const ZZ = "__support__";
            hy.$t(ZZ, "xyz"), '"xyz"' !== hy.Ot(ZZ) && (zy = !1), hy.Pt(ZZ)
          } catch (ZZ) {
            zy = !1
          }
          return zy
        },
        Lt(ZZ) {
          ts.error("sessionStorage error: ", ZZ)
        },
        Ot(ZZ) {
          try {
            return null == fs ? void 0 : fs.sessionStorage.getItem(ZZ)
          } catch (ZZ) {
            hy.Lt(ZZ)
          }
          return null
        },
        Dt(ZZ) {
          try {
            return JSON.parse(hy.Ot(ZZ)) || null
          } catch (ZZ) {}
          return null
        },
        $t(ZZ, fZ) {
          try {
            return null == fs || fs.sessionStorage.setItem(ZZ, JSON.stringify(fZ)), !0
          } catch (ZZ) {
            hy.Lt(ZZ)
          }
          return !1
        },
        Pt(ZZ) {
          try {
            null == fs || fs.sessionStorage.removeItem(ZZ)
          } catch (ZZ) {
            hy.Lt(ZZ)
          }
        }
      };
      ds.DEBUG = !1, ds.LIB_VERSION = "1.438.7", ds.LIB_NAME = "web";
      var oy = ds,
        ny = class {
          constructor(ZZ) {
            if (!ZZ.persistence) throw new Error("it is not valid to not have persistence and be this far into setting up the application");
            this.Ft = ZZ.get_property.bind(ZZ), this.Nt = ZZ.persistence.set_property.bind(ZZ.persistence)
          }
          trackSize(ZZ, fZ) {
            this.Nt(wG, {
              sessionId: ZZ,
              size: this.currentTrackedSize(ZZ) + fZ
            })
          }
          currentTrackedSize(ZZ) {
            const fZ = this.Ft(wG);
            return Cs(QZ = fZ) && vs(QZ.sessionId) && zs(QZ.size) && fZ.sessionId === ZZ ? fZ.size : 0;
            var QZ
          }
        };

      function Jy(ZZ, fZ) {
        return function(ZZ) {
          let fZ = 0;
          for (let QZ = 0; ZZ.length > QZ; QZ++) fZ = (fZ << 5) - fZ + ZZ.charCodeAt(QZ), fZ |= 0;
          return Math.abs(fZ)
        }(ZZ) % 100 < ns(100 * fZ, 0, 100, ts)
      }
      const cy = (ZZ, fZ) => {
          if (!(ZZ => {
              try {
                new RegExp(ZZ)
              } catch (ZZ) {
                return !1
              }
              return !0
            })(fZ)) return !1;
          try {
            return new RegExp(fZ).test(ZZ)
          } catch (ZZ) {
            return !1
          }
        },
        by = ZZ => ZZ.toLowerCase(),
        Ay = {
          exact: (ZZ, fZ) => fZ.some((fZ => ZZ.some((ZZ => fZ === ZZ)))),
          is_not: (ZZ, fZ) => fZ.every((fZ => ZZ.every((ZZ => fZ !== ZZ)))),
          regex: (ZZ, fZ) => fZ.some((fZ => ZZ.some((ZZ => cy(fZ, ZZ))))),
          not_regex: (ZZ, fZ) => fZ.every((fZ => ZZ.every((ZZ => !cy(fZ, ZZ))))),
          icontains: (ZZ, fZ) => fZ.map(by).some((fZ => ZZ.map(by).some((ZZ => fZ.includes(ZZ))))),
          not_icontains: (ZZ, fZ) => fZ.map(by).every((fZ => ZZ.map(by).every((ZZ => !fZ.includes(ZZ))))),
          gt: (ZZ, fZ) => fZ.some((fZ => {
            const QZ = parseFloat(fZ);
            return !isNaN(QZ) && ZZ.some((ZZ => QZ > parseFloat(ZZ)))
          })),
          lt: (ZZ, fZ) => fZ.some((fZ => {
            const QZ = parseFloat(fZ);
            return !isNaN(QZ) && ZZ.some((ZZ => QZ < parseFloat(ZZ)))
          }))
        },
        Wy = new Set(["is_not", "not_icontains", "not_regex"]);

      function Sy(ZZ, fZ, QZ) {
        return !ZZ || 0 === ZZ.length || ZZ.every((ZZ => {
          const aZ = "person" === ZZ.type ? QZ : fZ,
            sZ = null == aZ ? void 0 : aZ[ZZ.key],
            GZ = ZZ.operator || "exact";
          if (Ks(sZ) || us(sZ)) return Wy.has(GZ);
          const pZ = Ay[GZ];
          return !!pZ && !Ks(ZZ.value) && !us(ZZ.value) && pZ(gs(ZZ.value) ? ZZ.value.map(String) : [String(ZZ.value)], gs(sZ) ? sZ.map(String) : [String(sZ)])
        }))
      }
      const Ly = Hs("[SessionRecording]");

      function ey(ZZ, fZ) {
        return fZ ? ZZ : "!" + ZZ
      }

      function My(ZZ, fZ) {
        return ZZ === fZ || ZZ !== "!" + fZ && null
      }
      var Xy = class {
          constructor(ZZ, fZ, QZ, aZ, sZ, GZ, pZ) {
            this._instance = ZZ, this.Y = fZ, this.tt = QZ, this.et = aZ, this.qt = sZ, this.jt = GZ, this.Bt = pZ, this.zt = null, this.Ht = dp
          }
          onRemoteConfig(ZZ) {
            this.zt = zs(ZZ.sampleRate) ? ZZ.sampleRate : null, "any" === ZZ.triggerMatchType ? (this.Ut = new cp([this.tt, this.Y]), this.Ht = Xp) : (this.Ut = new bp([this.tt, this.Y]), this.Ht = dp), this._instance.register_for_session({
              [Qp]: ZZ.triggerMatchType
            }), this.Y.onConfig(ZZ), this.tt.onConfig(ZZ), this.et.onConfig(ZZ, ((ZZ, fZ) => {
              this.qt("linked_flag_matched", {
                flag: ZZ,
                variant: fZ
              }), this.Bt()
            }))
          }
          getStatus(ZZ) {
            return this.Ht({
              receivedFlags: !0,
              isRecordingEnabled: !0,
              isSampled: ZZ.isSampled,
              rrwebError: ZZ.rrwebError,
              urlTriggerMatching: ZZ.urlTriggerMatching,
              eventTriggerMatching: ZZ.eventTriggerMatching,
              linkedFlagMatching: ZZ.linkedFlagMatching,
              sessionId: ZZ.sessionId
            })
          }
          getMinimumDuration(ZZ) {
            const fZ = this._instance.get_property("$session_recording_remote_config"),
              QZ = null == fZ ? void 0 : fZ.minimumDurationMilliseconds;
            return zs(QZ) ? QZ : null
          }
          checkUrlTriggers(ZZ, fZ, QZ, aZ) {
            this.Y.checkUrlTriggerConditions(fZ, QZ, aZ, ZZ)
          }
          setupEventTriggerListeners(ZZ, fZ, QZ) {
            if (0 !== this.tt.K.length && qs(this.Wt)) return this.Wt = ZZ((ZZ => {
              try {
                this.tt.checkEventTriggerConditions(ZZ.event, QZ, fZ)
              } catch (ZZ) {
                Ly.error("Could not activate event trigger", ZZ)
              }
            })), this.Wt
          }
          makeSamplingDecisions(ZZ) {
            var fZ;
            const QZ = this.zt;
            var aZ, sZ;
            if (!zs(QZ)) return null === (aZ = this._instance.persistence) || void 0 === aZ || aZ.unregister("$session_is_sampled"), void(null === (sZ = this._instance.persistence) || void 0 === sZ || sZ.unregister("$replay_sample_rate"));
            const GZ = this._instance.get_property(TG),
              pZ = this._instance.get_property("$replay_sample_rate"),
              yZ = My(GZ, ZZ),
              rZ = zs(pZ) && pZ !== QZ,
              NZ = Ks(pZ) && GZ === ZZ,
              gZ = rZ || NZ || !hs(yZ),
              IZ = gZ ? Jy(ZZ, QZ) : yZ;
            gZ && (IZ ? this.qt("sampled") : Ly.warn(`Sample rate (${QZ}) has determined that this sessionId (${ZZ}) will not be sent to the server.`)), null === (fZ = this._instance.persistence) || void 0 === fZ || fZ.register({
              $session_is_sampled: ey(ZZ, IZ),
              $replay_sample_rate: us(pZ) && GZ === ZZ ? null : QZ
            })
          }
          ensureSamplingDecision(ZZ) {
            if (!zs(this.zt)) return;
            const fZ = this._instance.get_property(TG);
            hs(My(fZ, ZZ)) || this.makeSamplingDecisions(ZZ)
          }
          onFlushComplete() {}
          clearConditionalRecordingPersistence() {
            var ZZ, fZ, QZ, aZ, sZ;
            null === (ZZ = this._instance.persistence) || void 0 === ZZ || ZZ.unregister("$session_recording_event_trigger_activated_session"), null === (fZ = this._instance.persistence) || void 0 === fZ || fZ.unregister("$session_recording_url_trigger_activated_session"), null === (QZ = this._instance.persistence) || void 0 === QZ || QZ.unregister("$session_is_sampled"), null === (aZ = this._instance.persistence) || void 0 === aZ || aZ.unregister("$replay_sample_rate"), null === (sZ = this._instance.persistence) || void 0 === sZ || sZ.unregister("$session_past_minimum_duration")
          }
          updateActiveTriggers(ZZ) {}
          hasPendingTriggers(ZZ) {
            var fZ;
            return (null === (fZ = this.Ut) || void 0 === fZ ? void 0 : fZ.triggerStatus(ZZ)) === qp
          }
          getPendingTriggerConditions(ZZ) {
            return [{
              label: "URL condition not matched",
              status: this.Y.triggerStatusNoSideEffects(ZZ)
            }, {
              label: "event condition not matched",
              status: this.tt.triggerStatusNoSideEffects(ZZ)
            }, {
              label: "linked flag condition not matched",
              status: this.et.triggerStatusNoSideEffects()
            }].filter((ZZ => {
              let {
                status: fZ
              } = ZZ;
              return fZ === qp
            })).map((ZZ => {
              let {
                label: fZ
              } = ZZ;
              return fZ
            }))
          }
          stop() {
            var ZZ;
            null === (ZZ = this.Wt) || void 0 === ZZ || ZZ.call(this), this.Wt = void 0, this.tt.stop(), this.Y.stop(), this.et.stop()
          }
        },
        dy = class {
          constructor(ZZ, fZ, QZ, aZ, sZ) {
            this._instance = ZZ, this.Y = fZ, this.qt = QZ, this.Vt = aZ, this.Bt = sZ, this.Gt = [], this.Qt = new Map, this.Zt = !1
          }
          onRemoteConfig(ZZ) {
            ZZ.triggerGroups && 0 !== ZZ.triggerGroups.length ? (this.Jt(ZZ.triggerGroups), this._instance.register_for_session({
              [Qp]: "v2_trigger_groups",
              [ap]: ZZ.triggerGroups.length
            }), this.Y.onConfig(ZZ)) : Ly.warn("[V2Strategy] No trigger groups configured")
          }
          getStatus(ZZ) {
            return function(ZZ) {
              if (ZZ.rrwebError) return Kp;
              if (!ZZ.receivedFlags) return Ip;
              if (!ZZ.isRecordingEnabled) return rp;
              if (ZZ.urlTriggerMatching.urlBlocked) return Cp;
              const fZ = ZZ.triggerGroupMatchers,
                QZ = ZZ.triggerGroupSamplingResults;
              if (0 === fZ.length) return rp;
              let aZ = !1,
                sZ = !1;
              for (const GZ of fZ) {
                const fZ = GZ.triggerStatus(ZZ.sessionId);
                if ("trigger_activated" === fZ) {
                  const ZZ = GZ.group.id,
                    fZ = QZ.get(ZZ);
                  Ks(fZ) ? ts.warn("[V2 Triggers] Group activated but no sampling decision found", {
                    groupId: ZZ
                  }) : !0 === fZ && (sZ = !0)
                } else "trigger_pending" === fZ && (aZ = !0)
              }
              return sZ ? Np : aZ ? Ip : rp
            }({
              receivedFlags: !0,
              isRecordingEnabled: !0,
              isSampled: ZZ.isSampled,
              rrwebError: ZZ.rrwebError,
              urlTriggerMatching: ZZ.urlTriggerMatching,
              eventTriggerMatching: ZZ.eventTriggerMatching,
              linkedFlagMatching: ZZ.linkedFlagMatching,
              sessionId: ZZ.sessionId,
              triggerGroupMatchers: this.Gt,
              triggerGroupSamplingResults: this.Qt,
              minimumDuration: this.getMinimumDuration(ZZ.sessionId)
            })
          }
          getMinimumDuration(ZZ) {
            let fZ = null;
            for (const QZ of this.Gt)
              if ("trigger_activated" === QZ.triggerStatus(ZZ)) {
                const ZZ = QZ.group.minDurationMs;
                zs(ZZ) && (us(fZ) || fZ > ZZ) && (fZ = ZZ)
              } return fZ
          }
          checkUrlTriggers(ZZ, fZ, QZ, aZ) {
            this.Y.checkUrlBlocklist(fZ, QZ);
            for (const sZ of this.Gt) sZ.checkUrlTriggerConditions(fZ, QZ, (fZ => {
              this.Kt(sZ, void 0) && (sZ.activateTrigger(fZ, ZZ), this.updateActiveTriggers(ZZ), this.Bt(fZ))
            }), ZZ)
          }
          setupEventTriggerListeners(ZZ, fZ, QZ) {
            return this.Wt = ZZ((ZZ => {
              var QZ;
              if (this.Zt) return Ly.info("[SessionRecorder] Stopping trigger checks - initial buffer flushed"), null === (QZ = this.Wt) || void 0 === QZ || QZ.call(this), void(this.Wt = void 0);
              try {
                for (const QZ of this.Gt) QZ.checkEventTriggerConditions(ZZ.event, (aZ => {
                  if (!this.Kt(QZ, ZZ.properties)) return;
                  const sZ = (QZ.group.conditions.events || []).filter((fZ => fZ.name === ZZ.event)),
                    GZ = this._instance.get_property(Rs);
                  sZ.some((fZ => !fZ.properties || 0 === fZ.properties.length || Sy(fZ.properties, ZZ.properties, GZ))) && (QZ.activateTrigger(aZ, fZ), this.updateActiveTriggers(fZ), this.Bt(aZ))
                }), fZ)
              } catch (ZZ) {
                Ly.error("Could not activate event trigger for trigger groups", ZZ)
              }
            })), this.Wt
          }
          makeSamplingDecisions(ZZ) {
            for (const QZ of this.Gt) {
              var fZ;
              const aZ = QZ.group,
                sZ = aZ.id,
                GZ = aZ.sampleRate,
                pZ = "$posthog_sr_group_sampling_" + sZ,
                yZ = this._instance.get_property(pZ);
              let rZ = null,
                NZ = !1,
                gZ = !1,
                IZ = !1;
              if (Cs(yZ)) {
                const fZ = yZ.sessionId,
                  QZ = yZ.sampleRate,
                  aZ = yZ.sampled;
                NZ = "string" == typeof fZ && fZ !== ZZ, gZ = zs(QZ) && QZ !== GZ, rZ = fZ === ZZ && zs(QZ) && QZ === GZ && hs(aZ) ? aZ : null
              } else rZ = yZ === ZZ || null, NZ = "string" == typeof yZ && yZ !== ZZ, IZ = yZ === ZZ;
              const CZ = NZ || gZ || IZ || !hs(rZ),
                KZ = CZ ? Jy(ZZ + sZ, GZ) : rZ;
              CZ && this.Vt("triggerGroupSamplingDecisionMade", {
                group_id: sZ,
                group_name: aZ.name,
                sampleRate: GZ,
                isSampled: KZ
              }), this.Qt.set(sZ, KZ), null === (fZ = this._instance.persistence) || void 0 === fZ || fZ.register({
                [pZ]: {
                  sessionId: ZZ,
                  sampleRate: GZ,
                  sampled: KZ
                }
              })
            }
            this.updateActiveTriggers(ZZ)
          }
          ensureSamplingDecision(ZZ) {}
          onFlushComplete() {
            this.Zt = !0
          }
          clearConditionalRecordingPersistence() {
            var ZZ, fZ, QZ;
            null === (ZZ = this._instance.persistence) || void 0 === ZZ || ZZ.unregister("$session_is_sampled"), null === (fZ = this._instance.persistence) || void 0 === fZ || fZ.unregister("$replay_sample_rate"), null === (QZ = this._instance.persistence) || void 0 === QZ || QZ.unregister("$session_past_minimum_duration");
            for (const pZ of this.Gt) {
              var aZ, sZ, GZ;
              const ZZ = pZ.group.id;
              null === (aZ = this._instance.persistence) || void 0 === aZ || aZ.unregister("$posthog_sr_group_event_trigger_" + ZZ), null === (sZ = this._instance.persistence) || void 0 === sZ || sZ.unregister("$posthog_sr_group_url_trigger_" + ZZ), null === (GZ = this._instance.persistence) || void 0 === GZ || GZ.unregister("$posthog_sr_group_sampling_" + ZZ)
            }
          }
          updateActiveTriggers(ZZ) {
            const fZ = [];
            for (const QZ of this.Gt) {
              const aZ = QZ.group,
                sZ = aZ.id,
                GZ = "trigger_activated" === QZ.triggerStatus(ZZ),
                pZ = !0 === this.Qt.get(sZ);
              GZ && fZ.push({
                id: sZ,
                name: aZ.name,
                matched: !0,
                sampled: pZ
              })
            }
            this._instance.register_for_session({
              [Zp]: fZ
            })
          }
          hasPendingTriggers(ZZ) {
            for (const fZ of this.Gt)
              if ("trigger_pending" === fZ.triggerStatus(ZZ)) return !0;
            return !1
          }
          getPendingTriggerConditions(ZZ) {
            return this.Gt.flatMap((fZ => "trigger_pending" !== fZ.triggerStatusNoSideEffects(ZZ) ? [] : fZ.getPendingTriggerConditions(ZZ).map((ZZ => `trigger group "${fZ.group.name}": ${ZZ}`))))
          }
          stop() {
            var ZZ;
            null === (ZZ = this.Wt) || void 0 === ZZ || ZZ.call(this), this.Wt = void 0, this.Gt.forEach((ZZ => ZZ.stop())), this.Gt = [], this.Qt.clear(), this.Y.stop()
          }
          Kt(ZZ, fZ) {
            const QZ = ZZ.group.conditions.properties;
            return !QZ || 0 === QZ.length || Sy(QZ, fZ, this._instance.get_property(Rs))
          }
          Jt(ZZ) {
            this.Gt.forEach((ZZ => ZZ.stop())), this.Gt = [], this.Qt.clear();
            for (const fZ of ZZ) {
              const ZZ = new Mp(this._instance, fZ, ((ZZ, QZ) => {
                this.qt("linked_flag_matched", {
                  flag: ZZ,
                  variant: QZ,
                  group_id: fZ.id,
                  group_name: fZ.name
                }), this.Bt()
              }));
              this.Gt.push(ZZ)
            }
          }
        };
      const Ey = ["gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "irclid", "_kx"],
        ty = 1e5,
        iy = /^[A-Za-z0-9]*[A-Za-z][A-Za-z0-9]*$/,
        Hy = [],
        Py = () => !1,
        Uy = "@type @id actionStatus availability bestRating contentRating encodingFormat eventAttendanceMode eventStatus highPrice inLanguage isAccessibleForFree isFamilyFriendly itemCondition itemListOrder lowPrice maximumAttendeeCapacity nonprofitStatus numberOfItems offerCount position price priceCurrency priceValidUntil publicAccess ratingCount ratingValue reviewCount smokingAllowed worstRating".split(" "),
        ky = "Action BorrowAction ReadAction SearchAction SeekToAction SolveMathAction WatchAction".split(" "),
        Vy = "AutoDealer Bakery BarOrPub CafeOrCoffeeShop CollegeOrUniversity Corporation DaySpa Dentist EducationalOrganization Electrician FoodEstablishment GovernmentOrganization HealthClub Hotel LegalService Library LibrarySystem LocalBusiness Locksmith LodgingBusiness MedicalBusiness NGO OnlineStore Organization PerformingGroup Pharmacy Physician Plumber RealEstateAgent Restaurant School SportsOrganization Store".split(" "),
        Dy = "Accommodation AdministrativeArea Country Place State".split(" "),
        Yy = {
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
            potentialAction: ky,
            publisher: Vy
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
            item: Hy
          },
          Offer: {
            seller: Vy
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
            manufacturer: Vy,
            offers: ["Offer", "AggregateOffer"],
            aggregateRating: ["AggregateRating"]
          },
          Service: {
            name: !0,
            serviceType: !0,
            category: !0,
            provider: Vy,
            areaServed: Dy,
            offers: ["AggregateOffer", "Offer"],
            aggregateRating: ["AggregateRating"]
          },
          OfferCatalog: {
            name: !0,
            itemListElement: Hy
          }
        },
        Oy = [
          ["3DModel AboutPage Answer Article AudioObject Blog BlogPosting Book Clip CollectionPage Comment ContactPage Course CreativeWorkSeason CreativeWorkSeries DataCatalog DataDownload DataFeed Dataset DiscussionForumPosting Episode FAQPage Game HowTo HowToDirection HowToSection HowToStep HowToTip ImageObject LearningResource MediaObject Message MobileApplication Movie MusicPlaylist MusicRecording NewsArticle Photograph PodcastEpisode PodcastSeries ProfilePage QAPage Question Quiz Recipe Review ScholarlyArticle SearchResultsPage SiteNavigationElement SocialMediaPosting SoftwareApplication TVEpisode TVSeries TechArticle VacationRental VideoGame VideoObject WebApplication WebPage WebPageElement WebSite".split(" "), Yy.CreativeWork],
          ["BroadcastEvent BusinessEvent EducationEvent Festival MusicEvent SportsEvent TheaterEvent".split(" "), Yy.Event],
          [Vy, Yy.Organization],
          [Dy, Yy.Place],
          ["Car IndividualProduct ProductGroup ProductModel".split(" "), Yy.Product]
        ];

      function Fy(ZZ, fZ) {
        return rs.call(ZZ, fZ) ? ZZ[fZ] : void 0
      }

      function Ty(ZZ) {
        const fZ = typeof ZZ;
        return us(ZZ) || "string" === fZ || "number" === fZ || "boolean" === fZ
      }

      function Ry(ZZ, fZ) {
        return fZ && function(ZZ) {
          return vs(ZZ) && /^(https?:\/\/|\/|\.\.?\/)/i.test(ZZ.trim())
        }(ZZ) ? fZ(ZZ.trim()) || void 0 : ZZ
      }

      function my(ZZ, fZ) {
        return gs(ZZ) && ZZ.every(Ty) ? ZZ.map((ZZ => Ry(ZZ, fZ))).filter((ZZ => !Ks(ZZ))) : Ty(ZZ) ? Ry(ZZ, fZ) : void 0
      }

      function ly(ZZ, fZ) {
        if ("string" != typeof ZZ) return;
        const QZ = ZZ.trim(),
          aZ = QZ.indexOf("#"),
          sZ = 0 > aZ ? QZ : QZ.slice(aZ + 1);
        if (sZ && !(0 > aZ && (/^[a-z][a-z\d+.-]*:/i.test(QZ) || QZ.includes("/") || QZ.includes("?")))) try {
          return fZ(sZ) ? sZ : void 0
        } catch (ZZ) {
          return
        }
      }

      function xy(ZZ) {
        if (rs.call(Yy, ZZ)) return Yy[ZZ];
        for (const [fZ, QZ] of Oy)
          if (fZ.includes(ZZ)) return QZ
      }

      function wy(ZZ, fZ, QZ) {
        Object.defineProperty(ZZ, fZ, {
          configurable: !0,
          enumerable: !0,
          value: QZ,
          writable: !0
        })
      }

      function jy(ZZ, fZ, QZ, aZ) {
        if (gs(ZZ)) {
          const sZ = ZZ.map((ZZ => jy(ZZ, fZ, QZ, aZ))).filter((ZZ => !Ks(ZZ)));
          return sZ.length ? sZ : void 0
        }
        return By(ZZ, fZ, QZ, aZ) || void 0
      }

      function By(ZZ, fZ, QZ, aZ) {
        if (!Cs(ZZ) || ! function(ZZ) {
            return ZZ.remainingNodes ? (ZZ.remainingNodes--, !0) : (ZZ.exceeded = !0, !1)
          }(QZ)) return null;
        const sZ = Fy(ZZ, "@type"),
          GZ = function(ZZ) {
            const fZ = new Set,
              QZ = "string" == typeof ZZ ? [ZZ] : gs(ZZ) ? ZZ : [],
              aZ = [];
            for (const sZ of QZ) {
              if ("string" != typeof sZ) continue;
              const ZZ = sZ.replace(/^https?:\/\/schema\.org\//, "");
              if (100 >= ZZ.length && iy.test(ZZ) && !fZ.has(ZZ) && (fZ.add(ZZ), aZ.push(ZZ), 20 === aZ.length)) break
            }
            return aZ
          }(sZ),
          pZ = GZ.filter((ZZ => !!xy(ZZ) && (!aZ || !aZ.length || aZ.includes(ZZ)))),
          yZ = {};
        for (const NZ of Uy) {
          const aZ = "@type" === NZ ? GZ.length ? "string" == typeof sZ ? GZ[0] : GZ : void 0 : "@id" === NZ ? ly(Fy(ZZ, NZ), fZ) : my(Fy(ZZ, NZ), QZ.maskUrl);
          Ks(aZ) || wy(yZ, NZ, aZ)
        }
        for (const NZ of pZ) {
          const aZ = xy(NZ);
          for (const sZ of Object.keys(aZ)) {
            const GZ = Fy(ZZ, sZ),
              pZ = aZ[sZ];
            if (!0 === pZ) {
              const ZZ = my(GZ, QZ.maskUrl);
              Ks(ZZ) || wy(yZ, sZ, ZZ)
            } else {
              const ZZ = jy(GZ, fZ, QZ, pZ);
              Ks(ZZ) || wy(yZ, sZ, ZZ)
            }
          }
        }
        const rZ = jy(Fy(ZZ, "@graph"), fZ, QZ);
        return Ks(rZ) || wy(yZ, "@graph", rZ), Object.keys(yZ).length ? yZ : null
      }

      function Zr(ZZ, fZ, QZ) {
        if (!Cs(ZZ)) return null;
        const sZ = Fy(ZZ, "@context");
        if ("string" != typeof sZ || !/^https?:\/\/schema\.org\/?$/.test(sZ)) return null;
        const GZ = By(ZZ, fZ, QZ);
        return GZ ? aZ({
          "@context": "https://schema.org"
        }, GZ) : null
      }

      function fr(ZZ) {
        var fZ;
        return "SCRIPT" === ZZ.nodeName && "application/ld+json" === (null === (fZ = ZZ.getAttribute("type")) || void 0 === fZ ? void 0 : fZ.trim().toLowerCase())
      }

      function Qr(ZZ, fZ, QZ) {
        if ("string" == typeof fZ ? ZZ.classList.contains(fZ) : fZ && Array.from(ZZ.classList).some((ZZ => (fZ.lastIndex = 0, fZ.test(ZZ))))) return !0;
        try {
          return !!QZ && ZZ.matches(QZ)
        } catch (ZZ) {
          return !1
        }
      }

      function ar(ZZ, fZ, QZ) {
        for (let aZ = ZZ; aZ;) {
          if (Qr(aZ, fZ, QZ)) return !0;
          const ZZ = aZ.parentNode;
          aZ = aZ.parentElement || (ZZ && ZZ.nodeType === ZZ.DOCUMENT_FRAGMENT_NODE ? ZZ.host : null)
        }
        return !1
      }

      function sr(ZZ) {
        return fr(ZZ) ? [ZZ] : ZZ.nodeType !== ZZ.ELEMENT_NODE ? [] : Array.from(ZZ.querySelectorAll("script")).filter(fr)
      }

      function Gr(ZZ) {
        return Cs(ZZ) ? ZZ.network_timing : ZZ
      }
      const pr = Hs("[SessionRecording]"),
        yr = [1, 2, 3, 4, 5, 6, 7, 12],
        rr = ZZ => ({
          rrwebMethod: ZZ,
          enqueuedAt: Date.now(),
          attempt: 1
        });

      function Nr() {
        var ZZ;
        return null == ps || null === (ZZ = ps.__PosthogExtensions__) || void 0 === ZZ ? void 0 : ZZ.rrweb
      }

      function gr() {
        var ZZ;
        return null === (ZZ = Nr()) || void 0 === ZZ ? void 0 : ZZ.record
      }

      function Ir(ZZ) {
        try {
          return JSON.stringify(ZZ)
        } catch (fZ) {
          if (fZ instanceof RangeError) throw fZ;
          return JSON.stringify(ZZ, Ep())
        }
      }

      function Cr(ZZ) {
        return uy(function(ZZ, fZ) {
          void 0 === fZ && (fZ = {});
          var QZ = function() {
              var ZZ = 4294967295;
              return {
                p(fZ) {
                  for (var QZ = ZZ, aZ = 0; fZ.length > aZ; ++aZ) QZ = Ky[255 & QZ ^ fZ[aZ]] ^ QZ >>> 8;
                  ZZ = QZ
                },
                d: () => 4294967295 ^ ZZ
              }
            }(),
            aZ = ZZ.length;
          QZ.p(ZZ);
          var sZ, GZ, pZ, yZ, rZ = (yZ = 10 + ((sZ = fZ).filename && sZ.filename.length + 1 || 0), function(ZZ, fZ, QZ, aZ, sZ, GZ) {
              var pZ = ZZ.length,
                yZ = new Pp(aZ + pZ + 5 * (1 + Math.floor(pZ / 7e3)) + 8),
                rZ = yZ.subarray(aZ, yZ.length - 8),
                NZ = 0;
              if (!fZ || 8 > pZ)
                for (var gZ = 0; pZ >= gZ; gZ += 65535) {
                  var IZ = gZ + 65535;
                  pZ > IZ ? NZ = gy(rZ, NZ, ZZ.subarray(gZ, IZ)) : (rZ[gZ] = GZ, NZ = gy(rZ, NZ, ZZ.subarray(gZ, pZ)))
                } else {
                  for (var CZ = Cy[fZ - 1], KZ = CZ >>> 13, vZ = 8191 & CZ, uZ = (1 << QZ) - 1, qZ = new Up(32768), zZ = new Up(uZ + 1), hZ = Math.ceil(QZ / 3), oZ = 2 * hZ, nZ = function(fZ) {
                      return (ZZ[fZ] ^ ZZ[fZ + 1] << hZ ^ ZZ[fZ + 2] << oZ) & uZ
                    }, JZ = new kp(25e3), cZ = new Up(288), bZ = new Up(32), AZ = 0, WZ = 0, SZ = (gZ = 0, 0), LZ = 0, eZ = 0; pZ > gZ; ++gZ) {
                    var MZ = nZ(gZ),
                      XZ = 32767 & gZ,
                      dZ = zZ[MZ];
                    if (qZ[XZ] = dZ, zZ[MZ] = XZ, gZ >= LZ) {
                      var EZ = pZ - gZ;
                      if ((AZ > 7e3 || SZ > 24576) && EZ > 423) {
                        NZ = Iy(ZZ, rZ, 0, JZ, cZ, bZ, WZ, SZ, eZ, gZ - eZ, NZ), SZ = AZ = WZ = 0, eZ = gZ;
                        for (var tZ = 0; 286 > tZ; ++tZ) cZ[tZ] = 0;
                        for (tZ = 0; 30 > tZ; ++tZ) bZ[tZ] = 0
                      }
                      var iZ = 2,
                        HZ = 0,
                        PZ = vZ,
                        UZ = XZ - dZ & 32767;
                      if (EZ > 2 && MZ == nZ(gZ - UZ))
                        for (var kZ = Math.min(KZ, EZ) - 1, VZ = Math.min(32767, gZ), DZ = Math.min(258, EZ); VZ >= UZ && --PZ && XZ != dZ;) {
                          if (ZZ[gZ + iZ] == ZZ[gZ + iZ - UZ]) {
                            for (var YZ = 0; DZ > YZ && ZZ[gZ + YZ] == ZZ[gZ + YZ - UZ]; ++YZ);
                            if (YZ > iZ) {
                              if (iZ = YZ, HZ = UZ, YZ > kZ) break;
                              var OZ = Math.min(UZ, YZ - 2),
                                FZ = 0;
                              for (tZ = 0; OZ > tZ; ++tZ) {
                                var TZ = gZ - UZ + tZ + 32768 & 32767,
                                  RZ = TZ - qZ[TZ] + 32768 & 32767;
                                RZ > FZ && (FZ = RZ, dZ = TZ)
                              }
                            }
                          }
                          UZ += (XZ = dZ) - (dZ = qZ[XZ]) + 32768 & 32767
                        }
                      if (HZ) {
                        JZ[SZ++] = 268435456 | Tp[iZ] << 18 | Rp[HZ];
                        var mZ = 31 & Tp[iZ],
                          lZ = 31 & Rp[HZ];
                        WZ += Vp[mZ] + Dp[lZ], ++cZ[257 + mZ], ++bZ[lZ], LZ = gZ + iZ, ++AZ
                      } else JZ[SZ++] = ZZ[gZ], ++cZ[ZZ[gZ]]
                    }
                  }
                  NZ = Iy(ZZ, rZ, GZ, JZ, cZ, bZ, WZ, SZ, eZ, gZ - eZ, NZ)
                }
              return ay(yZ, 0, aZ + Qy(NZ) + 8)
            }(GZ = ZZ, null == (pZ = fZ).level ? 6 : pZ.level, null == pZ.mem ? Math.ceil(1.5 * Math.max(8, Math.min(13, Math.log(GZ.length)))) : 12 + pZ.mem, yZ, 0, !0)),
            NZ = rZ.length;
          return function(ZZ, fZ) {
            var QZ = fZ.filename;
            if (ZZ[0] = 31, ZZ[1] = 139, ZZ[2] = 8, ZZ[8] = 2 > fZ.level ? 4 : 9 == fZ.level ? 2 : 0, ZZ[9] = 3, 0 != fZ.mtime && vy(ZZ, 4, Math.floor(new Date(fZ.mtime || Date.now()) / 1e3)), QZ) {
              ZZ[3] = 8;
              for (var aZ = 0; QZ.length >= aZ; ++aZ) ZZ[aZ + 10] = QZ.charCodeAt(aZ)
            }
          }(rZ, fZ), vy(rZ, NZ - 8, QZ.d()), vy(rZ, NZ - 4, aZ), rZ
        }(function(ZZ) {
          var fZ = ZZ.length;
          if ("undefined" != typeof TextEncoder) return (new TextEncoder).encode(ZZ);
          for (var QZ = new Pp(ZZ.length + (ZZ.length >>> 1)), aZ = 0, sZ = function(ZZ) {
              QZ[aZ++] = ZZ
            }, GZ = 0; fZ > GZ; ++GZ) {
            if (aZ + 5 > QZ.length) {
              var pZ = new Pp(aZ + 8 + (fZ - GZ << 1));
              pZ.set(QZ), QZ = pZ
            }
            var yZ = ZZ.charCodeAt(GZ);
            128 > yZ ? sZ(yZ) : 2048 > yZ ? (sZ(192 | yZ >>> 6), sZ(128 | 63 & yZ)) : yZ > 55295 && 57344 > yZ ? (sZ(240 | (yZ = 65536 + (1047552 & yZ) | 1023 & ZZ.charCodeAt(++GZ)) >>> 18), sZ(128 | yZ >>> 12 & 63), sZ(128 | yZ >>> 6 & 63), sZ(128 | 63 & yZ)) : (sZ(224 | yZ >>> 12), sZ(128 | yZ >>> 6 & 63), sZ(128 | 63 & yZ))
          }
          return ay(QZ, 0, aZ)
        }(Ir(ZZ))), !0)
      }

      function Kr(ZZ) {
        return vr.apply(this, arguments)
      }

      function vr() {
        return vr = GZ((function*(ZZ) {
          const fZ = yield function(ZZ) {
            return Ms.apply(this, arguments)
          }(Ir(ZZ), oy.DEBUG, {
            rethrow: !0
          });
          return uy(new Uint8Array(yield fZ.arrayBuffer()), !0)
        })), vr.apply(this, arguments)
      }
      let ur, qr;
      const zr = "undefined" != typeof globalThis && "CompressionStream" in globalThis && "TextEncoder" in globalThis && "Response" in globalThis && "function" == typeof Response.prototype.blob;
      let hr = !1;

      function or(ZZ) {
        var fZ;
        return gs(ZZ) && 0 === ZZ.length ? (ur = null !== (fZ = ur) && void 0 !== fZ ? fZ : Cr([]), ur) : Cr(ZZ)
      }

      function nr(ZZ) {
        return Jr.apply(this, arguments)
      }

      function Jr() {
        return (Jr = GZ((function*(ZZ) {
          var fZ;
          return gs(ZZ) && 0 === ZZ.length ? ur || (qr = null !== (fZ = qr) && void 0 !== fZ ? fZ : Kr([]).then((ZZ => (ur = ZZ, ZZ))).catch((ZZ => {
            throw ur = void 0, qr = void 0, ZZ
          })), qr) : Kr(ZZ)
        }))).apply(this, arguments)
      }

      function cr(ZZ) {
        return zr && !hr && function(ZZ) {
          return 2 === ZZ.type || 3 === ZZ.type && (0 === ZZ.data.source || 8 === ZZ.data.source)
        }(ZZ)
      }

      function br(ZZ) {
        return {
          event: ZZ,
          size: ip(ZZ)
        }
      }

      function Ar(ZZ, fZ) {
        return aZ(aZ({}, ZZ), {}, {
          data: fZ,
          cv: "2024-10"
        })
      }

      function Wr(ZZ, fZ) {
        return aZ(aZ({}, ZZ), {}, {
          cv: "2024-10",
          data: aZ(aZ({}, ZZ.data), fZ)
        })
      }

      function Sr(ZZ) {
        try {
          if (2 === ZZ.type) return br(Ar(ZZ, Cr(ZZ.data)));
          if (3 === ZZ.type && 0 === ZZ.data.source) return br(Wr(ZZ, {
            texts: or(ZZ.data.texts),
            attributes: or(ZZ.data.attributes),
            removes: or(ZZ.data.removes),
            adds: or(ZZ.data.adds)
          }));
          if (3 === ZZ.type && 8 === ZZ.data.source) return br(Wr(ZZ, {
            adds: ZZ.data.adds ? Cr(ZZ.data.adds) : void 0,
            removes: ZZ.data.removes ? Cr(ZZ.data.removes) : void 0
          }))
        } catch (ZZ) {
          pr.warn("could not compress event - will use uncompressed event", ZZ)
        }
        return {
          event: ZZ,
          size: tp(ZZ)
        }
      }

      function Lr() {
        return (Lr = GZ((function*(ZZ) {
          try {
            if (2 === ZZ.type) return br(Ar(ZZ, yield Kr(ZZ.data)));
            if (3 === ZZ.type && 0 === ZZ.data.source) {
              const [fZ, QZ, aZ, sZ] = yield Promise.all([nr(ZZ.data.texts), nr(ZZ.data.attributes), nr(ZZ.data.removes), nr(ZZ.data.adds)]);
              return br(Wr(ZZ, {
                texts: fZ,
                attributes: QZ,
                removes: aZ,
                adds: sZ
              }))
            }
            if (3 === ZZ.type && 8 === ZZ.data.source) {
              const [fZ, QZ] = yield Promise.all([ZZ.data.adds ? Kr(ZZ.data.adds) : void 0, ZZ.data.removes ? Kr(ZZ.data.removes) : void 0]);
              return br(Wr(ZZ, {
                adds: fZ,
                removes: QZ
              }))
            }
          } catch (fZ) {
            return (ZZ => {
              if (!ZZ || "object" != typeof ZZ) return !1;
              const fZ = "name" in ZZ ? String(ZZ.name) : "";
              return (ZZ => !(!ZZ || "object" != typeof ZZ) && "NotReadableError" === ("name" in ZZ ? String(ZZ.name) : ""))(ZZ) || fZ === As
            })(fZ) && (hr = !0), pr.warn("could not compress event asynchronously - trying synchronous compression", fZ), Sr(ZZ)
          }
          return {
            event: ZZ,
            size: tp(ZZ)
          }
        }))).apply(this, arguments)
      }

      function er(ZZ, fZ) {
        return 5 === ZZ.type && ZZ.data.tag === fZ
      }

      function Mr(ZZ) {
        return er(ZZ, "sessionIdle")
      }

      function Xr(ZZ) {
        return er(ZZ, "$session_ending")
      }

      function dr(ZZ) {
        return er(ZZ, "$session_starting")
      }
      var Er = class {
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
          return My(this._instance.get_property(TG), this.sessionId)
        }
        get zt() {
          var ZZ;
          const fZ = null === (ZZ = this.ne) || void 0 === ZZ ? void 0 : ZZ.sampleRate;
          return zs(fZ) ? fZ : null
        }
        get ie() {
          var ZZ, fZ;
          return null !== (ZZ = null === (fZ = this.re) || void 0 === fZ ? void 0 : fZ.getMinimumDuration(this.sessionId)) && void 0 !== ZZ ? ZZ : null
        }
        constructor(ZZ, fZ) {
          this._instance = ZZ, this.oe = "/s/", this._forceAllowLocalhostNetworkCapture = !1, this.se = void 0, this.ae = !1, this.le = Date.now(), this.ue = !1, this.ce = [], this.de = "unknown", this.he = 0, this.fe = 0, this.ve = 0, this.pe = 0, this.me = 0, this.ge = !1, this.ye = !1, this.be = !1, this.we = !1, this.ke = !1, this._e = !1, this.Se = !1, this.xe = !1, this.Ce = !1, this.Ie = !1, this.Me = !1, this.Te = void 0, this.Re = void 0, this.Ee = !1, this.Ae = [], this.$e = 0, this.Oe = 0, this.Pe = !1, this.Le = void 0, this.Wt = void 0, this.De = void 0, this.Fe = void 0, this.Ne = void 0, this.qe = (ZZ, fZ, QZ) => {
            var aZ, sZ, GZ, pZ;
            if (!QZ) return;
            if (ZZ === this.Xt && fZ === this.je) return;
            const yZ = !QZ.noSessionId && (QZ.activityTimeout || QZ.sessionPastMaximumLength),
              rZ = this.Xt,
              NZ = this.je;
            var gZ;
            if (yZ && this.Vt("$session_ending", {
                currentSessionId: rZ,
                currentWindowId: NZ,
                nextSessionId: ZZ,
                nextWindowId: fZ,
                changeReason: QZ,
                lastActivityTimestamp: this.le,
                flushed_size: null === (gZ = this.Be) || void 0 === gZ ? void 0 : gZ.currentTrackedSize(rZ)
              }), null === (aZ = this._instance.persistence) || void 0 === aZ || aZ.unregister("$debug_first_full_snapshot_timestamp"), null === (sZ = Nr()) || void 0 === sZ || null === (GZ = sZ.resetMaxDepthState) || void 0 === GZ || GZ.call(sZ), this.Vt("$session_id_change", {
                sessionId: ZZ,
                windowId: fZ,
                changeReason: QZ
              }), this.ze(), !(!1 === this.de && this.isStarted || this.Xt === ZZ && this.je === fZ)) {
              const fZ = this.Xt !== ZZ && !1 !== this.de;
              this.de = "unknown", this.He(fZ)
            }
            yZ && this.Vt("$session_starting", {
              previousSessionId: rZ,
              previousWindowId: NZ,
              nextSessionId: ZZ,
              nextWindowId: fZ,
              changeReason: QZ,
              lastActivityTimestamp: this.le
            }), null === (pZ = this.re) || void 0 === pZ || pZ.makeSamplingDecisions(ZZ)
          }, this.Ue = !1, this.We = () => {
            var ZZ;
            return (null === (ZZ = this._instance.persistence) || void 0 === ZZ ? void 0 : ZZ.props.$session_past_minimum_duration) === this.Xt
          }, this.Ve = () => {
            var ZZ, fZ;
            if (0 === this.Rt.data.length) return null;
            const QZ = null === (ZZ = this.Rt.data[0]) || void 0 === ZZ ? void 0 : ZZ.timestamp,
              aZ = null === (fZ = this.Rt.data[this.Rt.data.length - 1]) || void 0 === fZ ? void 0 : fZ.timestamp;
            return zs(QZ) && zs(aZ) ? aZ - QZ : null
          }, this.Ge = () => {
            var ZZ, fZ;
            const QZ = this.ie;
            if (!zs(QZ)) return !1;
            if (null === (ZZ = null === (fZ = this._instance.config.session_recording) || void 0 === fZ ? void 0 : fZ.strictMinimumDuration) || void 0 === ZZ || !ZZ) {
              const ZZ = this.Qe;
              return zs(ZZ) && ZZ >= 0 && QZ > ZZ
            }
            if (this.We()) return !1;
            const aZ = this.Ve();
            return !!us(aZ) || QZ > aZ || (null === (sZ = this._instance.persistence) || void 0 === sZ || sZ.register({
              $session_past_minimum_duration: this.Xt
            }), !1);
            var sZ
          }, this.Ze = () => {
            "buffering" !== this.status ? (this.ge && this.ye && this.Je && (this.Ke(void 0), this.be && (this.be = !1, this.jt())), this.Xe(), this.Ye(!0)) : this.tn()
          }, this.en = () => {
            this.Ze()
          }, this.nn = () => {
            this.Vt("browser offline", {})
          }, this.rn = () => {
            this.Vt("browser online", {})
          }, this.sn = () => {
            (null == as ? void 0 : as.visibilityState) && ("visible" === as.visibilityState && (this.Je = !0), this.Vt("window " + as.visibilityState, {}))
          }, this.Je = null == fZ || fZ;
          const {
            sessionId: QZ,
            windowId: aZ,
            sessionStartTimestamp: sZ
          } = this.Yt.checkAndGetSessionAndWindowId();
          this.Xt = QZ, this.je = aZ, this._sessionStartTimestamp = sZ, this.et = new Lp(this._instance), this.Y = new Sp(this._instance), this.tt = new ep(this._instance), this.Rt = this.tn(), this.an = "ph_replay_pending_buffer_" + JSON.stringify([this._instance.config.persistence_name || this._instance.config.token, this._instance.config.token]), this.Yt.sessionTimeoutMs > this.te || pr.warn(`session_idle_threshold_ms (${this.te}) is greater than the session timeout (${this.Yt.sessionTimeoutMs}). Session will never be detected as idle`), this.Be = new ny(this._instance)
        }
        setDocumentWasEverVisible(ZZ) {
          ZZ && (this.Je = !0)
        }
        get ln() {
          var ZZ, fZ, QZ, aZ, sZ, GZ, pZ, yZ, rZ;
          const NZ = null === (ZZ = this.ne) || void 0 === ZZ ? void 0 : ZZ.masking,
            gZ = {
              maskAllInputs: null === (fZ = this._instance.config.session_recording) || void 0 === fZ ? void 0 : fZ.maskAllInputs,
              maskTextSelector: null === (QZ = this._instance.config.session_recording) || void 0 === QZ ? void 0 : QZ.maskTextSelector,
              blockSelector: null === (aZ = this._instance.config.session_recording) || void 0 === aZ ? void 0 : aZ.blockSelector,
              maskAllElementAttributes: null === (sZ = this._instance.config.session_recording) || void 0 === sZ ? void 0 : sZ.maskAllElementAttributes
            },
            IZ = null !== (GZ = null == gZ ? void 0 : gZ.maskAllInputs) && void 0 !== GZ ? GZ : null == NZ ? void 0 : NZ.maskAllInputs,
            CZ = null !== (pZ = null == gZ ? void 0 : gZ.maskTextSelector) && void 0 !== pZ ? pZ : null == NZ ? void 0 : NZ.maskTextSelector,
            KZ = null !== (yZ = null == gZ ? void 0 : gZ.blockSelector) && void 0 !== yZ ? yZ : null == NZ ? void 0 : NZ.blockSelector,
            vZ = null !== (rZ = null == gZ ? void 0 : gZ.maskAllElementAttributes) && void 0 !== rZ ? rZ : null == NZ ? void 0 : NZ.maskAllElementAttributes;
          return Ks(IZ) && Ks(CZ) && Ks(KZ) && Ks(vZ) ? void 0 : {
            maskAllInputs: null == IZ || IZ,
            maskTextSelector: CZ,
            blockSelector: KZ,
            maskAllElementAttributes: vZ
          }
        }
        un() {
          var ZZ;
          if (this.xe) return;
          const fZ = null === (ZZ = this.ne) || void 0 === ZZ ? void 0 : ZZ.masking;
          if (qs(fZ)) return;
          const QZ = this._instance.config.session_recording,
            aZ = ["maskAllInputs", "maskTextSelector", "blockSelector", "maskAllElementAttributes"].filter((ZZ => {
              const aZ = null == QZ ? void 0 : QZ[ZZ],
                sZ = fZ[ZZ];
              return !Ks(aZ) && aZ !== sZ
            }));
          0 !== aZ.length && (this.xe = !0, pr.warn('Session recording masking is configured both in `posthog.init` and in your project settings, and they differ. The `session_recording` options in `posthog.init` take precedence, so the project ("Privacy and masking") setting is ignored for: ' + aZ.join(", ") + ". Remove these masking options from `posthog.init` to use the project setting instead. See https://posthog.com/docs/session-replay/privacy", {
            client: {
              maskAllInputs: null == QZ ? void 0 : QZ.maskAllInputs,
              maskTextSelector: null == QZ ? void 0 : QZ.maskTextSelector,
              blockSelector: null == QZ ? void 0 : QZ.blockSelector,
              maskAllElementAttributes: null == QZ ? void 0 : QZ.maskAllElementAttributes
            },
            project: fZ
          }))
        }
        get cn() {
          var ZZ;
          return ns(null === (ZZ = this._instance.config.session_recording.canvasCapture) || void 0 === ZZ ? void 0 : ZZ.resolutionScale, .1, 1, Hs("canvas recording resolution scale"), 1)
        }
        get dn() {
          var ZZ, fZ, QZ, aZ, sZ, GZ, pZ;
          const yZ = this._instance.config.session_recording.captureCanvas,
            rZ = null === (ZZ = this.ne) || void 0 === ZZ ? void 0 : ZZ.canvasRecording,
            NZ = null !== (fZ = null !== (QZ = null == yZ ? void 0 : yZ.recordCanvas) && void 0 !== QZ ? QZ : null == rZ ? void 0 : rZ.enabled) && void 0 !== fZ && fZ,
            gZ = null !== (aZ = null !== (sZ = null == yZ ? void 0 : yZ.canvasFps) && void 0 !== sZ ? sZ : null == rZ ? void 0 : rZ.fps) && void 0 !== aZ ? aZ : 4;
          let IZ = null !== (GZ = null !== (pZ = null == yZ ? void 0 : yZ.canvasQuality) && void 0 !== pZ ? pZ : null == rZ ? void 0 : rZ.quality) && void 0 !== GZ ? GZ : .4;
          if ("string" == typeof IZ) {
            const ZZ = parseFloat(IZ);
            IZ = isNaN(ZZ) ? .4 : ZZ
          }
          return {
            enabled: NZ,
            fps: ns(gZ, 0, 12, Hs("canvas recording fps"), 4),
            quality: ns(IZ, 0, 1, Hs("canvas recording quality"), .4)
          }
        }
        get hn() {
          var ZZ;
          const fZ = !!(null === (ZZ = this.ne) || void 0 === ZZ ? void 0 : ZZ.consoleLogRecordingEnabled),
            QZ = this._instance.config.enable_recording_console_log;
          return null != QZ ? QZ : fZ
        }
        get fn() {
          var ZZ, fZ, QZ;
          const aZ = null === (ZZ = this.ne) || void 0 === ZZ ? void 0 : ZZ.networkPayloadCapture,
            sZ = {
              recordHeaders: null === (fZ = this._instance.config.session_recording) || void 0 === fZ ? void 0 : fZ.recordHeaders,
              recordBody: null === (QZ = this._instance.config.session_recording) || void 0 === QZ ? void 0 : QZ.recordBody
            },
            GZ = (null == sZ ? void 0 : sZ.recordHeaders) || (null == aZ ? void 0 : aZ.recordHeaders),
            pZ = (null == sZ ? void 0 : sZ.recordBody) || (null == aZ ? void 0 : aZ.recordBody),
            yZ = Gr(this._instance.config.capture_performance),
            rZ = Gr(null == aZ ? void 0 : aZ.capturePerformance),
            NZ = !!(hs(yZ) ? yZ : rZ);
          return GZ || pZ || NZ ? {
            recordHeaders: GZ,
            recordBody: pZ,
            recordPerformance: NZ
          } : void 0
        }
        vn() {
          var ZZ, fZ;
          const QZ = [],
            sZ = null === (ZZ = ps.__PosthogExtensions__) || void 0 === ZZ || null === (ZZ = ZZ.rrwebPlugins) || void 0 === ZZ ? void 0 : ZZ.getRecordConsolePlugin;
          sZ && this.hn && QZ.push(sZ());
          const GZ = null === (fZ = ps.__PosthogExtensions__) || void 0 === fZ || null === (fZ = fZ.rrwebPlugins) || void 0 === fZ ? void 0 : fZ.getRecordNetworkPlugin;
          if (this.fn && Is(GZ))
            if (!ks.includes(ss.hostname) || this._forceAllowLocalhostNetworkCapture) {
              const ZZ = Is(this._instance.requestRouter.isIngestionEndpoint) ? this._instance.requestRouter.isIngestionEndpoint.bind(this._instance.requestRouter) : void 0;
              QZ.push(GZ(aZ(aZ({}, ((ZZ, fZ, QZ) => {
                const sZ = {
                    payloadSizeLimitBytes: sG.payloadSizeLimitBytes,
                    performanceEntryTypeToObserve: [...sG.performanceEntryTypeToObserve],
                    payloadHostDenyList: [...fZ.payloadHostDenyList || [], ...sG.payloadHostDenyList]
                  },
                  GZ = !1 !== ZZ.session_recording.recordHeaders && fZ.recordHeaders,
                  pZ = !1 !== ZZ.session_recording.recordBody && fZ.recordBody,
                  yZ = !1 !== ZZ.capture_performance && fZ.recordPerformance,
                  rZ = (ZZ => {
                    const fZ = aG(ZZ);
                    return ZZ => ((null == ZZ ? void 0 : ZZ.requestBody) && (ZZ.requestBody = gG(ZZ.requestBody, ZZ.requestHeaders, fZ, "Request")), (null == ZZ ? void 0 : ZZ.responseBody) && (ZZ.responseBody = gG(ZZ.responseBody, ZZ.responseHeaders, fZ, "Response")), ZZ)
                  })(sZ),
                  NZ = fZ => {
                    return rZ(((ZZ, fZ, QZ) => {
                      var aZ;
                      if (null == QZ ? void 0 : QZ(ZZ.name)) return;
                      const sZ = Vs(ZZ.name);
                      let GZ = 0 === fZ.indexOf("http") ? null === (aZ = Vs(fZ)) || void 0 === aZ ? void 0 : aZ.pathname : fZ;
                      "/" === GZ && (GZ = "");
                      const pZ = null == sZ ? void 0 : sZ.pathname.replace(GZ || "", "");
                      return sZ && pZ && NG.some((ZZ => 0 === pZ.indexOf(ZZ))) ? void 0 : ZZ
                    })((rG((aZ = fZ).requestHeaders), rG(aZ.responseHeaders), aZ), ZZ.api_host, QZ));
                    var aZ
                  },
                  gZ = Is(ZZ.session_recording.maskNetworkRequestFn);
                return gZ && Is(ZZ.session_recording.maskCapturedNetworkRequestFn) ? ts.warn("Both `maskNetworkRequestFn` and `maskCapturedNetworkRequestFn` are defined. `maskNetworkRequestFn` will be ignored.") : gZ && (ZZ.session_recording.maskCapturedNetworkRequestFn = fZ => {
                  const QZ = ZZ.session_recording.maskNetworkRequestFn({
                    url: fZ.name
                  });
                  return !QZ && fZ.isInitial ? QZ : aZ(aZ({}, fZ), {}, {
                    name: null == QZ ? void 0 : QZ.url
                  })
                }), sZ.maskRequestFn = Is(ZZ.session_recording.maskCapturedNetworkRequestFn) ? fZ => {
                  var QZ, aZ;
                  const sZ = NZ(fZ);
                  if (!sZ) return;
                  const GZ = sZ.isInitial ? {
                      name: "",
                      entryType: sZ.entryType,
                      startTime: sZ.startTime,
                      duration: sZ.duration,
                      endTime: sZ.endTime,
                      timeOrigin: sZ.timeOrigin,
                      timestamp: sZ.timestamp,
                      isInitial: !0
                    } : void 0,
                    pZ = null === (QZ = (aZ = ZZ.session_recording).maskCapturedNetworkRequestFn) || void 0 === QZ ? void 0 : QZ.call(aZ, sZ);
                  return qs(pZ) && GZ ? (CG.add(GZ), GZ) : null != pZ ? pZ : void 0
                } : ZZ => function(ZZ) {
                  if (!Ks(ZZ)) return ZZ.requestBody = IG(ZZ.requestBody, "Request"), ZZ.responseBody = IG(ZZ.responseBody, "Response"), ZZ
                }(NZ(ZZ)), aZ(aZ(aZ({}, sG), sZ), {}, {
                  recordHeaders: GZ,
                  recordBody: pZ,
                  recordPerformance: yZ,
                  recordInitialRequests: yZ,
                  streamNetworkBody: !0 === ZZ.session_recording.streamNetworkBody
                })
              })(this._instance.config, this.fn, ZZ)), {}, {
                captureFetchSynchronously: !0 === this._instance.config.__preview_replay_sync_fetch
              })))
            } else pr.info("NetworkCapture not started because we are on localhost.");
          return QZ
        }
        pn(ZZ) {
          return this._instance.config.disable_capture_url_hashes ? bs(ZZ) : ZZ
        }
        mn(ZZ) {
          const fZ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? bs(ZZ) : this.pn(ZZ),
            QZ = this._instance.config.mask_personal_data_properties ? [...Ey, ...this._instance.config.custom_personal_data_properties || []] : [];
          return this.gn(function(ZZ, fZ) {
            if (!ZZ || !fZ || !fZ.length) return ZZ;
            const QZ = ZZ.split("#"),
              aZ = QZ[1],
              sZ = (QZ[0] || "").split("?"),
              GZ = sZ[1],
              pZ = sZ[0],
              yZ = (GZ || "").split("&"),
              rZ = [];
            for (let gZ = 0; yZ.length > gZ; gZ++) {
              const ZZ = yZ[gZ].split("=");
              gs(ZZ) && (fZ.includes(ZZ[0]) ? rZ.push(ZZ[0] + "=<masked>") : rZ.push(yZ[gZ]))
            }
            let NZ = pZ;
            return null != GZ && (NZ += "?" + rZ.join("&")), null != aZ && (NZ += "#" + aZ), NZ
          }(fZ, QZ))
        }
        gn(ZZ) {
          const fZ = this._instance.config.session_recording;
          if (fZ.maskCapturedNetworkRequestFn) {
            var QZ;
            const aZ = fZ.maskCapturedNetworkRequestFn({
              name: ZZ
            });
            return null !== (QZ = null == aZ ? void 0 : aZ.name) && void 0 !== QZ ? QZ : null == aZ ? void 0 : aZ.url
          }
          if (fZ.maskNetworkRequestFn) {
            const QZ = fZ.maskNetworkRequestFn({
              url: ZZ
            });
            return null == QZ ? void 0 : QZ.url
          }
          return ZZ
        }
        yn(ZZ) {
          try {
            return ZZ.rrwebMethod(), !0
          } catch (fZ) {
            return 10 > this.ce.length ? this.ce.push({
              enqueuedAt: ZZ.enqueuedAt || Date.now(),
              attempt: ZZ.attempt + 1,
              rrwebMethod: ZZ.rrwebMethod
            }) : pr.warn("could not emit queued rrweb event.", fZ, ZZ), !1
          }
        }
        Vt(ZZ, fZ) {
          return this.yn(rr((() => gr().addCustomEvent(ZZ, fZ))))
        }
        bn() {
          var ZZ;
          return this.ae && !0 === (null === (ZZ = this._instance.config.session_recording) || void 0 === ZZ ? void 0 : ZZ.captureJsonLd) && !this.Y.urlBlocked && !0 !== this.de
        }
        wn(ZZ) {
          if (!this.bn()) return !1;
          try {
            const fZ = gr();
            return !!fZ && (fZ.addCustomEvent("$json_ld", ZZ), this.bn())
          } catch (ZZ) {
            return !1
          }
        }
        kn() {
          let ZZ = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          Promise.resolve().then((() => {
            var fZ;
            return null === (fZ = this._n) || void 0 === fZ ? void 0 : fZ.scan(ZZ)
          }))
        }
        Sn() {
          try {
            if (this._instance.config.capture_pageview || !fs) return;
            const ZZ = new URL(fs.location.href),
              fZ = this.mn(ZZ.origin + ZZ.pathname + ZZ.search);
            this.xn !== fZ && (this.xn = fZ, this.Vt("$url_changed", {
              href: fZ
            }))
          } catch (ZZ) {}
        }
        Cn() {
          if (this.ce.length) {
            const ZZ = [...this.ce];
            this.ce = [], ZZ.forEach((ZZ => {
              Date.now() - ZZ.enqueuedAt > 2e3 || this.yn(ZZ)
            }))
          }
        }
        jt() {
          return this.yn(rr((() => gr().takeFullSnapshot())))
        }
        get In() {
          var ZZ, fZ, QZ;
          if ((null === (ZZ = this.re) || void 0 === ZZ ? void 0 : ZZ.hasPendingTriggers(this.sessionId)) && !["sampled", "active"].includes(this.status)) {
            var aZ;
            const ZZ = null === (aZ = this._instance.config.session_recording) || void 0 === aZ ? void 0 : aZ.trigger_pending_buffer_interval_millis;
            return zs(ZZ) && Number.isFinite(ZZ) && ZZ >= 1e3 && 36e5 >= ZZ ? ZZ : 6e4
          }
          return null !== (fZ = null === (QZ = this._instance.config.session_recording) || void 0 === QZ ? void 0 : QZ.full_snapshot_interval_millis) && void 0 !== fZ ? fZ : 3e5
        }
        Mn() {
          if (this.Tn && clearInterval(this.Tn), !0 === this.de) return;
          const ZZ = this.In;
          ZZ && (this.Tn = setInterval((() => {
            this.jt()
          }), ZZ))
        }
        Bt(ZZ) {
          "event" === ZZ && this.Rn(), !this.Y.urlBlocked && ["sampled", "active"].includes(this.status) && this.Mn()
        }
        En() {
          var ZZ;
          this.Y.urlBlocked || (this.Y.urlBlocked = !0, null === (ZZ = this._n) || void 0 === ZZ || ZZ.scan(), clearInterval(this.Tn), pr.info("recording paused due to URL blocker"), this.Vt("recording paused", {
            reason: "url blocker"
          }))
        }
        An() {
          var ZZ;
          this.Y.urlBlocked && (null === (ZZ = this._n) || void 0 === ZZ || ZZ.scan(), this.Y.urlBlocked = !1, this.jt(), this.kn(), this.Mn(), this.Vt("recording resumed", {
            reason: "left blocked url"
          }), pr.info("recording resumed"))
        }
        $n(ZZ, fZ) {
          var QZ;
          if ("event" === ZZ && this.Rn(), !this.ue && (null === (QZ = this.re) || void 0 === QZ ? void 0 : QZ.hasPendingTriggers(this.sessionId))) {
            this.ue = !0;
            try {
              var aZ, sZ;
              const QZ = "url" === ZZ ? RG : mG;
              null === (aZ = this._instance.persistence) || void 0 === aZ || aZ.register({
                [QZ]: this.sessionId
              }), null === (sZ = this.re) || void 0 === sZ || sZ.updateActiveTriggers(this.sessionId), this.Bt(), this.Ye(), this.qt(ZZ + "_trigger_matched", {
                ["url" === ZZ ? "matchedUrl" : "matchedEvent"]: fZ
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
          const ZZ = this._instance.get_property("$session_recording_remote_config");
          if (!ZZ) return;
          let fZ;
          try {
            fZ = Cs(ZZ) ? ZZ : JSON.parse(ZZ)
          } catch (ZZ) {
            return void pr.warn("persisted remote config for session recording is invalid and will be ignored", ZZ)
          }
          if (!this.isStarted && !this.Ue) {
            var QZ;
            const aZ = null !== (QZ = fZ.cache_timestamp) && void 0 !== QZ ? QZ : Date.now();
            if (Date.now() - aZ > 36e5) return void pr.info("persisted remote config for session recording is stale and will be ignored", {
              cacheTimestamp: aZ,
              persistedConfig: ZZ
            })
          }
          return fZ
        }
        On(ZZ, fZ, QZ) {
          this._instance.get_property(ZZ) && (fZ(), QZ())
        }
        start(ZZ) {
          var fZ, QZ;
          const aZ = this.ne;
          if (!aZ) return void pr.info("remote config must be stored in persistence before recording can start");
          if (!this.isStarted) {
            const ZZ = !1 !== this.de && !this.we;
            this.Ke(ZZ ? "no_interaction_since_recording_started" : void 0), this.we = !1, this.ye = ZZ, this.be = !1
          }
          this.Pe && (this.Pn(), this.tn());
          const {
            sessionId: sZ,
            windowId: GZ,
            sessionStartTimestamp: pZ
          } = this.Yt.checkAndGetSessionAndWindowId();
          this.Xt = sZ, this.je = GZ, this._sessionStartTimestamp = pZ, this.Ln(), null === (fZ = this._instance.persistence) || void 0 === fZ || fZ.unregister("$debug_first_full_snapshot_timestamp"), (null == aZ ? void 0 : aZ.endpoint) && (this.oe = null == aZ ? void 0 : aZ.endpoint), this.re = 2 === (null == aZ ? void 0 : aZ.version) && (null == aZ ? void 0 : aZ.triggerGroups) && aZ.triggerGroups.length > 0 ? new dy(this._instance, this.Y, this.qt.bind(this), this.Vt.bind(this), this.Bt.bind(this)) : new Xy(this._instance, this.Y, this.tt, this.et, this.qt.bind(this), this.jt.bind(this), this.Bt.bind(this)), this.re.onRemoteConfig(aZ), null === (QZ = this.Wt) || void 0 === QZ || QZ.call(this), this.Wt = this.re.setupEventTriggerListeners(this._instance.on.bind(this._instance, "eventCaptured"), this.sessionId, ((ZZ, fZ) => this.$n(ZZ, fZ))), this.On(DG, (() => {
            this.overrideSampling()
          }), (() => {
            var ZZ;
            return null === (ZZ = this._instance.persistence) || void 0 === ZZ ? void 0 : ZZ.unregister(DG)
          })), this.On(YG, (() => {
            this.overrideLinkedFlag()
          }), (() => {
            var ZZ;
            return null === (ZZ = this._instance.persistence) || void 0 === ZZ ? void 0 : ZZ.unregister(YG)
          })), this.On(FG, (() => {
            this.overrideTrigger("event")
          }), (() => {
            var ZZ;
            return null === (ZZ = this._instance.persistence) || void 0 === ZZ ? void 0 : ZZ.unregister(FG)
          })), this.On(OG, (() => {
            this.overrideTrigger("url")
          }), (() => {
            var ZZ;
            return null === (ZZ = this._instance.persistence) || void 0 === ZZ ? void 0 : ZZ.unregister(OG)
          })), this.re.makeSamplingDecisions(this.sessionId), this.Dn(), this.ke || (Us(fs, "beforeunload", this.Ze), Us(fs, "pagehide", this.en), Us(fs, "offline", this.nn), Us(fs, "online", this.rn), Us(as, "visibilitychange", this.sn), !this.De && Is(this.Yt.onSessionId) && (this.De = this.Yt.onSessionId(this.qe)), !this.Fe && Is(this.Yt.on) ? this.Fe = this.Yt.on("forcedIdleReset", (() => {
            this.ze(), this.de = "unknown", this.stop(), this.Ne = this.Yt.onSessionId(((ZZ, fZ, QZ) => {
              var aZ;
              null === (aZ = this.Ne) || void 0 === aZ || aZ.call(this), this.Ne = void 0, this.qe(ZZ, fZ, QZ)
            }))
          })) : Is(this.Yt.on) || pr.warn("bundled core has no SessionIdManager.on (requires posthog-js >= 1.268.6); recording will start but skip forced-idle-reset handling"), qs(this.Le) && (this.Le = this._instance.on("eventCaptured", (ZZ => {
            try {
              if ("$pageview" === ZZ.event) {
                const fZ = (null == ZZ ? void 0 : ZZ.properties.$current_url) ? this.mn(ZZ.properties.$current_url) : "";
                if (!fZ) return;
                this.Vt("$pageview", {
                  href: fZ
                })
              }
            } catch (ZZ) {
              pr.error("Could not add $pageview to rrweb session", ZZ)
            }
          }))), "active" === this.status && this.qt(ZZ || "recording_initialized"))
        }
        Fn() {
          var ZZ, fZ, QZ, aZ, sZ, GZ;
          null == fs || fs.removeEventListener("beforeunload", this.Ze), null == fs || fs.removeEventListener("pagehide", this.en), null == fs || fs.removeEventListener("offline", this.nn), null == fs || fs.removeEventListener("online", this.rn), null == as || as.removeEventListener("visibilitychange", this.sn), clearInterval(this.Tn), this.Nn(), null === (ZZ = this.Le) || void 0 === ZZ || ZZ.call(this), this.Le = void 0, null === (fZ = this.Wt) || void 0 === fZ || fZ.call(this), this.Wt = void 0, null === (QZ = this.De) || void 0 === QZ || QZ.call(this), this.De = void 0, null === (aZ = this.Fe) || void 0 === aZ || aZ.call(this), this.Fe = void 0, null === (sZ = this.Ne) || void 0 === sZ || sZ.call(this), this.Ne = void 0, null === (GZ = this.re) || void 0 === GZ || GZ.stop(), this.qn(), this.Pn()
        }
        Pn() {
          this.Oe += 1, this.Ae = [], this.$e = 0, this.jn = void 0, this.Pe = !1
        }
        qn() {
          var ZZ, fZ;
          null === (ZZ = this.Bn) || void 0 === ZZ || ZZ.stop(), this.ce = [], null === (fZ = this._n) || void 0 === fZ || fZ.stop(), this._n = void 0, this.ae = !1;
          try {
            var QZ;
            null === (QZ = this.se) || void 0 === QZ || QZ.call(this)
          } catch (ZZ) {
            pr.warn("could not stop rrweb", ZZ)
          }
          this.se = void 0
        }
        zn() {
          if (!this.jn || 0 === this.$e) return !1;
          if (this.Pe) return !0;
          this.Pe = !0, this.Hn = void 0;
          const ZZ = this.Oe;
          return this.Nn(), this.qn(), this.jn.catch((() => {})).then((() => {
            ZZ === this.Oe && (this.Pe = !1, this.Ye(), this.tn(), this.Un(), this.Fn(), pr.info("stopped"))
          })).catch((() => {
            this.Pe = !1, this.Un(), this.Fn(), pr.info("stopped")
          })), !0
        }
        stop() {
          if (this.qn(), this.Ue) this.Xe();
          else if (this.zn()) return;
          this.Ye(), this.tn(), this.Un(), this.Fn(), pr.info("stopped")
        }
        Un() {
          this.Ke(void 0, {
            preserveLogDedup: this.Ue
          }), this.ye = !1
        }
        flushBeforeIdentityReset() {
          (this.isStarted || this.Pe) && (this.Xe(), this.Ye())
        }
        He(ZZ) {
          this.Ue = !0, this.le = Date.now();
          try {
            var fZ, QZ;
            this.stop(), this.Wn = void 0, this.me = 0, this.fe = 0, this.ve = 0, this.pe = 0, null === (fZ = Nr()) || void 0 === fZ || null === (QZ = fZ.resetSnapshotCostState) || void 0 === QZ || QZ.call(fZ), this.start("session_id_changed")
          } finally {
            this.Ue = !1
          }
          this.Ke(ZZ ? "no_interaction_since_session_rotated" : void 0), this.ye = !1
        }
        Ke(ZZ) {
          let {
            preserveLogDedup: fZ = !1
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.ge = !Ks(ZZ), this.Hn = ZZ, Ks(ZZ)) return void(fZ || (this.Vn = void 0));
          if (this.Ue) return;
          const QZ = `${this.sessionId}:${ZZ}`;
          QZ !== this.Vn && (this.Vn = QZ, pr.info(`holding buffer: ${ZZ}. nothing is uploaded until the user interacts with the page`))
        }
        Rn() {
          this.isStarted || (this.we = !0), this.ge && (this.Ke(void 0), this.ye = !1, this.be && (this.be = !1, this.jt()), this.Gn())
        }
        discard() {
          let {
            discardProducerEvents: ZZ = !1
          } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          this.ge = !0, ZZ && (this.tn(), this.qn()), this.tn(), this.Fn(), this.tn(), this.Un(), pr.info("discarded")
        }
        Qn(ZZ, fZ, QZ, aZ, sZ) {
          if (-1 === QZ) return this.me += 1, void pr.warn("could not stringify event - dropping it to keep the rest of the recording");
          const GZ = {
            $snapshot_bytes: QZ,
            $snapshot_data: fZ,
            $session_id: aZ,
            $window_id: sZ
          };
          "disabled" !== this.status ? (this.Zn(ZZ, aZ), this.Jn(GZ)) : this.tn()
        }
        Kn() {
          try {
            this.Xn()
          } catch (ZZ) {
            this.Se || (this.Se = !0, pr.error("could not track full snapshot cost", ZZ))
          }
        }
        Xn() {
          var ZZ, fZ;
          const QZ = null === (ZZ = Nr()) || void 0 === ZZ || null === (fZ = ZZ.getLastSnapshotCost) || void 0 === fZ ? void 0 : fZ.call(ZZ);
          QZ && QZ !== this.Wn && (this.Wn = QZ, 500 > QZ.durationMs || pr.warn("full snapshot was slow, the page may have been unresponsive while it ran", {
            durationMs: Math.round(QZ.durationMs),
            stylesheetMs: Math.round(QZ.stylesheetMs),
            nodeCount: QZ.nodeCount,
            cssRuleCount: QZ.cssRuleCount,
            nonDeferrableCssRuleCount: QZ.nonDeferrableCssRuleCount,
            deferredStylesheetCount: QZ.deferredStylesheetCount
          }))
        }
        Zn(ZZ, fZ) {
          2 !== ZZ.type ? 3 === ZZ.type && (Ks(this.Te) || this.Te === fZ || this.Re === fZ || (this.Re = fZ, pr.info("incremental snapshot for a session with no full snapshot - requesting one", {
            sessionId: fZ
          }), this.jt())) : this.Te = fZ
        }
        Yn(ZZ) {
          ZZ.counted && ZZ.generation === this.Oe && (this.$e = Math.max(0, this.$e - 1)), ZZ.counted = !1, this.Ae = this.Ae.filter((fZ => fZ !== ZZ))
        }
        ti(ZZ, fZ, QZ) {
          ZZ.processed || ZZ.generation !== this.Oe || (ZZ.processed = !0, this.Qn(ZZ.event, fZ, QZ, ZZ.targetSessionId, ZZ.targetWindowId))
        }
        ei(ZZ) {
          try {
            let fZ, QZ = ZZ.event;
            if (ZZ.compressionEnabled) try {
              ({
                event: QZ,
                size: fZ
              } = Sr(ZZ.event))
            } catch (ZZ) {
              pr.warn("could not process queued compression event - will use uncompressed event", ZZ)
            }
            Ks(fZ) && (fZ = tp(ZZ.event));
            try {
              this.ti(ZZ, QZ, fZ)
            } catch (ZZ) {
              pr.warn("could not capture queued compression event", ZZ)
            }
          } finally {
            this.Yn(ZZ)
          }
        }
        Xe() {
          [...this.Ae].forEach((ZZ => {
            try {
              this.ei(ZZ)
            } catch (ZZ) {
              pr.warn("could not drain queued compression event", ZZ)
            }
          }))
        }
        ni(ZZ, fZ, QZ, aZ) {
          var sZ = this;
          const pZ = {
            event: ZZ,
            compressionEnabled: fZ,
            targetSessionId: QZ,
            targetWindowId: aZ,
            generation: this.Oe,
            processed: !1,
            counted: !0
          };
          this.Ae.push(pZ), this.$e += 1;
          const yZ = (rZ = GZ((function*() {
            try {
              if (pZ.processed) return;
              let QZ, aZ;
              try {
                const sZ = fZ ? cr(ZZ) ? yield function(ZZ) {
                  return Lr.apply(this, arguments)
                }(ZZ): Sr(ZZ): {
                  event: ZZ,
                  size: tp(ZZ)
                };
                QZ = sZ.event, aZ = sZ.size
              } catch (fZ) {
                pr.warn("could not process queued compression event - will use uncompressed event", fZ), QZ = ZZ, aZ = tp(ZZ)
              }
              sZ.ti(pZ, QZ, aZ)
            } finally {
              sZ.Yn(pZ)
            }
          })), function() {
            return rZ.apply(this, arguments)
          });
          var rZ;
          this.jn = this.jn ? this.jn.catch((() => {})).then(yZ) : yZ()
        }
        onRRwebEmit(ZZ) {
          var fZ, QZ, aZ, sZ, GZ, pZ, yZ, rZ, NZ, gZ, IZ, CZ;
          if (!this._instance.sessionManager) return;
          if (this.Cn(), !ZZ || !Cs(ZZ)) return;
          if (4 === ZZ.type) {
            const fZ = this.mn(ZZ.data.href);
            if (this.xn = fZ, !fZ) return;
            ZZ.data.href = fZ
          } else this.Sn();
          if (null === (fZ = this.re) || void 0 === fZ || fZ.checkUrlTriggers(this.sessionId, (() => this.En()), (() => this.An()), ((ZZ, fZ) => this.$n(ZZ, fZ))), this.Y.urlBlocked && (5 !== (gZ = ZZ).type || "recording paused" !== gZ.data.tag)) return;
          2 === ZZ.type && (this.Kn(), Promise.resolve().then((() => this.Kn())), this.Mn(), null === (IZ = this.Bn) || void 0 === IZ || IZ.reset(), null === (CZ = this._instance.persistence) || void 0 === CZ || CZ.register_once({
            $debug_first_full_snapshot_timestamp: ZZ.timestamp
          }, void 0));
          const KZ = 2 === ZZ.type && (null === (QZ = this.re) || void 0 === QZ ? void 0 : QZ.hasPendingTriggers(this.sessionId));
          KZ && this.ii();
          const vZ = this.Bn ? this.Bn.throttleMutations(ZZ) : ZZ;
          if (!vZ) return void(!0 === this.de && this.he++);
          const uZ = function(ZZ) {
              const fZ = ZZ;
              if (fZ && Cs(fZ) && 6 === fZ.type && Cs(fZ.data) && "rrweb/console@1" === fZ.data.plugin) {
                fZ.data.payload.payload.length > 10 && (fZ.data.payload.payload = fZ.data.payload.payload.slice(0, 10), fZ.data.payload.payload.push("...[truncated]"));
                const QZ = [];
                for (let ZZ = 0; fZ.data.payload.payload.length > ZZ; ZZ++) QZ.push(fZ.data.payload.payload[ZZ] && fZ.data.payload.payload[ZZ].length > 2e3 ? fZ.data.payload.payload[ZZ].slice(0, 2e3) + "...[truncated]" : fZ.data.payload.payload[ZZ]);
                return fZ.data.payload.payload = QZ, ZZ
              }
              return ZZ
            }(vZ),
            qZ = function(ZZ) {
              return Xr(ZZ) ? ZZ.data.payload : null
            }(uZ),
            zZ = function(ZZ) {
              return dr(ZZ) ? ZZ.data.payload : null
            }(uZ),
            hZ = function(ZZ) {
              return Mr(ZZ) ? ZZ.data.payload : null
            }(uZ);
          qZ || zZ ? (null == qZ ? void 0 : qZ.lastActivityTimestamp) && (uZ.timestamp = qZ.lastActivityTimestamp) : (null == hZ ? void 0 : hZ.sessionId) || this.ri(uZ);
          const oZ = null !== (aZ = null !== (sZ = null !== (GZ = null == qZ ? void 0 : qZ.currentSessionId) && void 0 !== GZ ? GZ : null == zZ ? void 0 : zZ.nextSessionId) && void 0 !== sZ ? sZ : null == hZ ? void 0 : hZ.sessionId) && void 0 !== aZ ? aZ : this.Xt,
            nZ = null !== (pZ = null !== (yZ = null !== (rZ = null == qZ ? void 0 : qZ.currentWindowId) && void 0 !== rZ ? rZ : null == zZ ? void 0 : zZ.nextWindowId) && void 0 !== yZ ? yZ : null == hZ ? void 0 : hZ.windowId) && void 0 !== pZ ? pZ : this.je;
          if (!0 === this.de && ! function(ZZ) {
              return Mr(ZZ) || Xr(ZZ) || dr(ZZ)
            }(uZ)) return void(function(ZZ) {
            return 2 === ZZ.type || 4 === ZZ.type || 3 === ZZ.type && 9 !== ZZ.data.source
          }(uZ) && this.he++);
          2 === uZ.type && (this.he = 0), hZ && (uZ.timestamp = hZ.lastActivityTimestamp + hZ.threshold);
          const JZ = this.ae;
          this.ae = !0, KZ ? this.kn(!0) : JZ || this.kn();
          const cZ = null === (NZ = this._instance.config.session_recording.compress_events) || void 0 === NZ || NZ;
          if (5 === uZ.type && "$json_ld" === uZ.data.tag) {
            let fZ;
            try {
              fZ = fs ? this.mn(fs.location.href) : void 0
            } catch (ZZ) {}
            uZ.data.href = fZ
          }
          if (this.$e > 0 || cZ && cr(uZ)) return void this.ni(uZ, cZ, oZ, nZ);
          const {
            event: bZ,
            size: AZ
          } = cZ ? Sr(uZ) : {
            event: uZ,
            size: tp(uZ)
          };
          this.Qn(uZ, bZ, AZ, oZ, nZ)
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
          }) : rp
        }
        log(ZZ) {
          let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "log";
          var QZ;
          null === (QZ = this._instance.sessionRecording) || void 0 === QZ || QZ.onRRwebEmit({
            type: 6,
            data: {
              plugin: "rrweb/console@1",
              payload: {
                level: fZ,
                trace: [],
                payload: [JSON.stringify(ZZ)]
              }
            },
            timestamp: Date.now()
          })
        }
        overrideLinkedFlag() {
          this.et.linkedFlagSeen = !0, this.jt(), this.Rn(), this.qt("linked_flag_overridden")
        }
        overrideSampling() {
          var ZZ;
          null === (ZZ = this._instance.persistence) || void 0 === ZZ || ZZ.register({
            $session_is_sampled: this.sessionId,
            $replay_sample_rate: null
          }), this.jt(), this.Rn(), this.qt("sampling_overridden")
        }
        overrideTrigger(ZZ) {
          this.$n(ZZ), this.Rn()
        }
        oi() {
          try {
            var ZZ;
            const fZ = null == fs || null === (ZZ = fs.location) || void 0 === ZZ ? void 0 : ZZ.href;
            if (!fZ) return;
            const QZ = this.mn(fZ);
            if (!QZ) return;
            return new URL(QZ).hostname || void 0
          } catch (ZZ) {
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
          return this.Te !== this.Rt.sessionId && 0 !== this.Rt.data.length && this.Rt.data.every((ZZ => 5 === (null == ZZ ? void 0 : ZZ.type) && !Xr(ZZ) && !dr(ZZ)))
        }
        li() {
          var ZZ, fZ;
          return null !== (ZZ = null === (fZ = this.re) || void 0 === fZ ? void 0 : fZ.getPendingTriggerConditions(this.sessionId)) && void 0 !== ZZ ? ZZ : []
        }
        ui(ZZ) {
          if ("buffering" !== ZZ) return Ks(this.ci) || this._instance.register_for_session({
            [fp]: []
          }), void(this.ci = void 0);
          const fZ = this.li();
          if (0 === fZ.length) return Ks(this.ci) || this._instance.register_for_session({
            [fp]: []
          }), void(this.ci = void 0);
          const QZ = fZ.join(", "),
            aZ = `${this.sessionId}:${QZ}`;
          aZ !== this.ci && (this.ci = aZ, this._instance.register_for_session({
            [fp]: fZ
          }), pr.info(`buffering: ${QZ}`))
        }
        di() {
          var ZZ;
          return "memory" !== this._instance.config.persistence && !0 !== (null === (ZZ = this._instance.persistence) || void 0 === ZZ ? void 0 : ZZ.hi) && hy.At()
        }
        fi() {
          0 !== this.Rt.data.length && this.Rt.size !== this.pi && 943718.4 >= this.Rt.size && this.di() && (this.pi = this.Rt.size, hy.$t(this.an, this.Rt))
        }
        Ln() {
          if (this.Ee || !this.di()) return;
          this.Ee = !0;
          const ZZ = hy.Dt(this.an);
          hy.Pt(this.an), Cs(ZZ) && gs(ZZ.data) && 0 !== ZZ.data.length && gs(ZZ.sizes) && ZZ.sizes.length === ZZ.data.length && zs(ZZ.size) && ZZ.sessionId === this.Xt && ZZ.windowId === this.je && (this.Rt.data.length > 0 || (this.Rt = ZZ))
        }
        Ye() {
          let ZZ = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          var fZ;
          if (this.Nn(), this.ge) return this.Rt;
          if (this.ai()) return this.Rt.size > 943718.4 ? this.tn() : (ZZ && this.fi(), this.Rt);
          const QZ = this.Rt;
          null === (fZ = this.re) || void 0 === fZ || fZ.ensureSamplingDecision(this.sessionId);
          const sZ = this.Ge(),
            GZ = this.status;
          if (this.ui(GZ), "buffering" === GZ || "paused" === GZ || "disabled" === GZ || sZ) return !ZZ || "active" !== GZ && "sampled" !== GZ || this.fi(), this.Gn(), this.Rt;
          if (this.Rt !== QZ) return this.Rt;
          if (QZ.data.length > 0) {
            var pZ;
            const ZZ = this.oi();
            Hp(QZ).forEach((fZ => {
              try {
                var QZ;
                null === (QZ = this.Be) || void 0 === QZ || QZ.trackSize(fZ.sessionId, fZ.size), this.mi(aZ(aZ(aZ(aZ({
                  $snapshot_bytes: fZ.size,
                  $snapshot_data: fZ.data,
                  $session_id: fZ.sessionId,
                  $window_id: fZ.windowId,
                  $lib: oy.LIB_NAME,
                  $lib_version: oy.LIB_VERSION,
                  $snapshot_host: ZZ
                }, this.fe > 0 ? {
                  $sdk_debug_replay_throttled_mutations_dropped: this.fe
                } : {}), this.ve > 0 ? {
                  $sdk_debug_replay_oversized_mutations_dropped: this.ve
                } : {}), this.pe > 0 ? {
                  $sdk_debug_replay_oversized_mutation_bytes_dropped: this.pe
                } : {}), this.me > 0 ? {
                  $sdk_debug_replay_unstringifiable_events_dropped: this.me
                } : {}))
              } catch (ZZ) {
                pr.warn("could not capture snapshot chunk - skipping it", ZZ)
              }
            })), Ks(this.pi) || (hy.Pt(this.an), this.pi = void 0), null === (pZ = this.re) || void 0 === pZ || pZ.onFlushComplete()
          }
          return this.tn()
        }
        Jn(ZZ) {
          var fZ;
          const QZ = 2 + ((null === (fZ = this.Rt) || void 0 === fZ ? void 0 : fZ.data.length) || 0),
            aZ = ZZ.$session_id,
            sZ = this.Rt.sessionId !== aZ;
          if (sZ || !0 !== this.de && !this.ge && this.Rt.size + ZZ.$snapshot_bytes + QZ > 943718.4) {
            const fZ = this.Xt;
            if (this.Rt = this.Ye(), this.Xt !== fZ) return;
            sZ && this.Rt.data.length > 0 && (this.Rt = this.tn()), this.Rt.sessionId = aZ, this.Rt.windowId = ZZ.$window_id
          }
          this.ge && (this.be || this.Rt.size + ZZ.$snapshot_bytes + QZ > 943718.4) ? this.be = !0 : (this.Rt.size += ZZ.$snapshot_bytes, this.Rt.data.push(ZZ.$snapshot_data), this.Rt.sizes.push(ZZ.$snapshot_bytes), !0 === this.de || this.ge || this.Gn())
        }
        mi(ZZ) {
          this._instance.capture("$snapshot", ZZ, {
            _url: this._instance.requestRouter.endpointFor("api", this.oe),
            _noTruncate: !0,
            _batchKey: "recordings",
            skip_client_rate_limiting: !0
          })
        }
        get Qe() {
          var ZZ, fZ;
          const QZ = null === (ZZ = this.Rt) || void 0 === ZZ ? void 0 : ZZ.data[(null === (fZ = this.Rt) || void 0 === fZ ? void 0 : fZ.data.length) - 1];
          return QZ ? QZ.timestamp - this._sessionStartTimestamp : null
        }
        ii() {
          if (!this.Rt || 0 === this.Rt.data.length) return this.tn();
          let ZZ = -1;
          for (let fZ = this.Rt.data.length - 1; fZ >= 0; fZ--)
            if (4 === this.Rt.data[fZ].type) {
              ZZ = fZ;
              break
            } return 0 > ZZ ? this.tn() : (this.Rt.data = this.Rt.data.slice(ZZ), this.Rt.sizes = this.Rt.sizes.slice(ZZ), this.Rt.size = this.Rt.sizes.reduce(((ZZ, fZ) => ZZ + fZ), 0), this.Rt)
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
        qt(ZZ, fZ) {
          this._instance.register_for_session({
            [yp]: ZZ
          }), pr.info(ZZ.replace("_", " "), fZ), "session_id_changed" !== ZZ && this.Vt("$recording_started", aZ({
            reason: ZZ
          }, fZ))
        }
        gi(ZZ) {
          var fZ;
          return 3 === ZZ.type && -1 !== yr.indexOf(null === (fZ = ZZ.data) || void 0 === fZ ? void 0 : fZ.source)
        }
        ri(ZZ) {
          const fZ = this.gi(ZZ);
          fZ || !0 === this.de || ZZ.timestamp - this.le > this.te && (this.de = !0, clearInterval(this.Tn), this.Vt("sessionIdle", {
            eventTimestamp: ZZ.timestamp,
            lastActivityTimestamp: this.le,
            threshold: this.te,
            bufferLength: this.Rt.data.length,
            bufferSize: this.Rt.size,
            sessionId: this.Xt,
            windowId: this.je
          }), this.Ye());
          const {
            windowId: QZ,
            sessionId: aZ
          } = this.Yt.checkAndGetSessionAndWindowId(!fZ, ZZ.timestamp);
          let sZ = !1;
          if (fZ && (this.le = ZZ.timestamp, this.de)) {
            const fZ = "unknown" === this.de;
            this.de = !1, fZ || (this.Vt("sessionNoLongerIdle", {
              reason: "user activity",
              type: ZZ.type
            }), sZ = !0)
          }
          const GZ = this.Xt !== aZ,
            pZ = this.je !== QZ;
          if (this.je = QZ, this.Xt = aZ, GZ || pZ) {
            const ZZ = GZ && !1 !== this.de;
            ZZ && (this.de = "unknown"), this.He(ZZ)
          } else if (fZ && this.Rn(), sZ) {
            var yZ;
            const ZZ = ["sampled", "active"].includes(this.status) || (null === (yZ = this.re) || void 0 === yZ ? void 0 : yZ.hasPendingTriggers(this.sessionId));
            this.he > 0 && ZZ && this.jt(), this.kn(), this.Mn()
          }
        }
        ze() {
          var ZZ;
          null === (ZZ = this.re) || void 0 === ZZ || ZZ.clearConditionalRecordingPersistence()
        }
        get sdkDebugProperties() {
          var ZZ;
          return {
            $recording_status: this.status,
            $sdk_debug_replay_flush_hold_reason: this.Hn,
            $sdk_debug_replay_internal_buffer_length: this.Rt.data.length,
            $sdk_debug_replay_internal_buffer_size: this.Rt.size,
            $sdk_debug_session_start: this._sessionStartTimestamp,
            $sdk_debug_replay_flushed_size: null === (ZZ = this.Be) || void 0 === ZZ ? void 0 : ZZ.currentTrackedSize(this.sessionId),
            $sdk_debug_replay_rrweb_error: this.ke,
            [Gp]: this.yi,
            [pp]: this._e
          }
        }
        get yi() {
          var ZZ, fZ, QZ;
          return !!this.se && (null === (ZZ = null === (fZ = gr()) || void 0 === fZ || null === (QZ = fZ.isRecording) || void 0 === QZ ? void 0 : QZ.call(fZ)) || void 0 === ZZ || ZZ)
        }
        Dn() {
          var ZZ;
          if (this.se) return;
          this._e = !0;
          const fZ = {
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
            QZ = this._instance.config.session_recording;
          for (const [gZ, IZ] of Object.entries(QZ || {}))
            if (gZ in fZ)
              if ("maskInputOptions" === gZ) fZ.maskInputOptions = aZ({
                password: !0
              }, IZ);
              else if ("sampling" === gZ) {
            const ZZ = null != IZ ? IZ : {},
              QZ = {};
            Ks(ZZ.mousemove) || (QZ.mousemove = ZZ.mousemove), Ks(ZZ.mouseInteraction) || (QZ.mouseInteraction = ZZ.mouseInteraction), fZ.sampling = QZ
          } else fZ[gZ] = IZ;
          var sZ, GZ, pZ, yZ;
          !0 === (null == QZ ? void 0 : QZ.captureJsonLd) && !0 !== fZ.slimDOMOptions && "all" !== fZ.slimDOMOptions && (fZ.slimDOMOptions = aZ(aZ({}, fZ.slimDOMOptions), {}, {
            script: !0
          })), this.dn && this.dn.enabled && (fZ.recordCanvas = !0, fZ.sampling = aZ(aZ({}, fZ.sampling), {}, {
            canvas: this.dn.fps
          }), fZ.dataURLOptions = {
            type: "image/webp",
            quality: this.dn.quality
          }, fZ.canvasResolutionScale = this.cn, fZ.canvasMasking = {
            configured: () => {
              var ZZ;
              return Is(null === (ZZ = this._instance.config.session_recording) || void 0 === ZZ || null === (ZZ = ZZ.canvasCapture) || void 0 === ZZ ? void 0 : ZZ.maskRegionsFn)
            },
            regionsFn: ZZ => {
              var fZ;
              const QZ = null === (fZ = this._instance.config.session_recording) || void 0 === fZ || null === (fZ = fZ.canvasCapture) || void 0 === fZ ? void 0 : fZ.maskRegionsFn;
              if (Is(QZ)) try {
                var aZ;
                return null !== (aZ = QZ(ZZ)) && void 0 !== aZ ? aZ : null
              } catch (ZZ) {
                return this.Ie || (this.Ie = !0, pr.warn("canvasCapture.maskRegionsFn threw, canvas frames will be skipped", ZZ)), null
              }
            }
          }), this.ln && (fZ.maskAllInputs = null === (sZ = this.ln.maskAllInputs) || void 0 === sZ || sZ, fZ.maskTextSelector = null !== (GZ = this.ln.maskTextSelector) && void 0 !== GZ ? GZ : void 0, fZ.blockSelector = null !== (pZ = this.ln.blockSelector) && void 0 !== pZ ? pZ : void 0, fZ.maskAllElementAttributes = null !== (yZ = this.ln.maskAllElementAttributes) && void 0 !== yZ && yZ), fZ.maskAllElementAttributes && fZ.maskAttributeFn && (fZ.maskAttributeFn = void 0, this.Ce || (this.Ce = !0, pr.warn('`maskAllElementAttributes` and `maskAttributeFn` are mutually exclusive, and `maskAttributeFn` is being ignored. Remove one of the two. Note that `maskAllElementAttributes` can also come from your project\'s "Privacy and masking" settings. See https://posthog.com/docs/session-replay/privacy'))), this.un();
          const rZ = gr();
          if (!rZ) return void pr.error("_startRecorder was called but rrwebRecord is not available. This indicates something has gone wrong.");
          this.Bn = null !== (ZZ = this.Bn) && void 0 !== ZZ ? ZZ : new qy(rZ, {
            refillRate: this._instance.config.session_recording.__mutationThrottlerRefillRate,
            bucketSize: this._instance.config.session_recording.__mutationThrottlerBucketSize,
            onBlockedNode: (ZZ, fZ) => {
              const QZ = `Too many mutations on node '${ZZ}'. Rate limiting. This could be due to SVG animations or something similar`;
              pr.info(QZ, {
                node: fZ
              }), this.log("[SessionRecording] " + QZ, "warn")
            },
            onDroppedAttributeMutations: ZZ => this.fe += ZZ,
            bytesRefillRate: this._instance.config.session_recording.__mutationBytesRefillRate,
            bytesBucketSize: this._instance.config.session_recording.__mutationBytesBucketSize,
            resyncIntervalMs: this.In,
            onDroppedOversizedMutation: ZZ => {
              0 === this.ve && this.log("[SessionRecording] Dropped an oversized DOM mutation to keep the recording playable. The recording will resync with a full snapshot.", "warn"), this.ve += 1, this.pe += ZZ
            },
            requestFullSnapshot: () => this.jt()
          });
          const NZ = this.vn();
          if (this.se = rZ(aZ(aZ({
              emit: ZZ => {
                this.onRRwebEmit(ZZ)
              },
              plugins: NZ,
              errorHandler: (ZZ, fZ) => "rrweb" === fZ && (this.Me || (this.Me = !0, pr.error("rrweb internal error - recording will continue but may be incomplete", ZZ)), !0)
            }, fZ), {}, {
              recordAfter: "DOMContentLoaded"
            })), !this.se) return this.ke = !0, void pr.error("rrweb failed to start - Loss of recording data is possible. Check the browser console for rrweb errors.");
          this.ke = !1, !0 === (null == QZ ? void 0 : QZ.captureJsonLd) && as && (null == fs ? void 0 : fs.MutationObserver) && !this._n && (this._n = function(ZZ, fZ, QZ) {
            const aZ = new WeakMap,
              sZ = QZ.getCaptureState || (() => !0);
            let GZ = ty;
            const pZ = function(ZZ, fZ) {
                const QZ = fZ.attributeFilter;
                return fZ.maskAllElementAttributes || fZ.maskAttributeFn || (null == QZ ? void 0 : QZ.length) && !QZ.includes("id") ? Py : QZ => {
                  const aZ = ZZ.getElementById(QZ);
                  return !!aZ && "SCRIPT" !== aZ.nodeName && (!fZ.isRecordedElement || fZ.isRecordedElement(aZ)) && !ar(aZ, fZ.blockClass, fZ.blockSelector)
                }
              }(ZZ, QZ),
              yZ = fZ => {
                try {
                  const yZ = sZ();
                  if (!GZ || !1 === yZ || !fZ.isConnected || fZ.ownerDocument !== ZZ || function(ZZ, fZ) {
                      return ar(ZZ, fZ.blockClass, fZ.blockSelector) || ar(ZZ, fZ.maskTextClass, fZ.maskTextSelector)
                    }(fZ, QZ)) return;
                  const rZ = function(ZZ) {
                    let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Py,
                      QZ = arguments.length > 2 ? arguments[2] : void 0;
                    if (!ZZ || ZZ.length > ty) return null;
                    try {
                      const aZ = JSON.parse(ZZ),
                        sZ = {
                          maskUrl: QZ,
                          remainingNodes: 2048,
                          exceeded: !1
                        },
                        GZ = gs(aZ) ? aZ.map((ZZ => Zr(ZZ, fZ, sZ))) : Zr(aZ, fZ, sZ);
                      if (sZ.exceeded || us(GZ) || gs(GZ) && (!GZ.length || GZ.some(us))) return null;
                      const pZ = JSON.stringify(GZ);
                      return pZ.length > 2e4 ? null : [GZ, pZ]
                    } catch (ZZ) {
                      return null
                    }
                  }(fZ.text, pZ, QZ.maskUrl);
                  if (!rZ) return void aZ.delete(fZ);
                  const [NZ, gZ] = rZ;
                  if (us(yZ)) return void aZ.set(fZ, gZ);
                  if (aZ.get(fZ) !== gZ) {
                    if (gZ.length > GZ) return void(GZ = 0);
                    QZ.emit(NZ) && (aZ.set(fZ, gZ), GZ -= gZ.length)
                  }
                } catch (ZZ) {
                  return
                }
              };
            try {
              const QZ = new fZ((ZZ => {
                try {
                  if (!GZ || !1 === sZ()) return;
                  const fZ = ZZ => {
                    for (const fZ of sr(ZZ)) yZ(fZ)
                  };
                  for (const QZ of ZZ)
                    if ("childList" === QZ.type) fr(QZ.target) && yZ(QZ.target), QZ.addedNodes.forEach(fZ);
                    else if ("characterData" === QZ.type) {
                    const ZZ = QZ.target.parentNode;
                    ZZ && fr(ZZ) && yZ(ZZ)
                  } else "attributes" === QZ.type && fr(QZ.target) && yZ(QZ.target)
                } catch (ZZ) {
                  return
                }
              }));
              return QZ.observe(ZZ, {
                attributes: !0,
                attributeFilter: ["type"],
                characterData: !0,
                childList: !0,
                subtree: !0
              }), {
                scan() {
                  let fZ = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
                  GZ && !1 !== sZ() && sr(ZZ.documentElement).forEach((ZZ => {
                    fZ && aZ.delete(ZZ), yZ(ZZ)
                  }))
                },
                stop: () => QZ.disconnect()
              }
            } catch (ZZ) {
              return {
                scan() {},
                stop() {}
              }
            }
          }(as, fs.MutationObserver, {
            maskUrl: ZZ => this.mn(ZZ),
            attributeFilter: fZ.attributeFilter,
            blockClass: fZ.blockClass,
            blockSelector: fZ.blockSelector,
            isRecordedElement: ZZ => rZ.mirror.getId(ZZ) > 0,
            maskAllElementAttributes: fZ.maskAllElementAttributes,
            maskAttributeFn: fZ.maskAttributeFn,
            maskTextClass: fZ.maskTextClass,
            maskTextSelector: fZ.maskTextSelector,
            getCaptureState: () => {
              var ZZ;
              return !0 !== (null === (ZZ = this._instance.config.session_recording) || void 0 === ZZ ? void 0 : ZZ.captureJsonLd) || this.Y.urlBlocked || this.Y.isCurrentUrlBlocked() ? null : this.bn()
            },
            emit: ZZ => this.wn(ZZ)
          }), this.Y.isCurrentUrlBlocked() && this._n.scan()), this.le = Date.now(), this.de = hs(this.de) ? this.de : "unknown", this.tryAddCustomEvent("$remote_config_received", this.ne), this.Vt("$session_options", {
            sessionRecordingOptions: fZ,
            activePlugins: NZ.map((ZZ => null == ZZ ? void 0 : ZZ.name))
          }), this.Vt("$posthog_config", {
            config: this._instance.config
          })
        }
        tryAddCustomEvent(ZZ, fZ) {
          return this.Vt(ZZ, fZ)
        }
      };
      ps.__PosthogExtensions__ = ps.__PosthogExtensions__ || {}, ps.__PosthogExtensions__.rrwebPlugins = {
        getRecordConsolePlugin: ZZ => ({
          name: "rrweb/console@1",
          observer: Zs,
          options: ZZ
        }),
        getRecordNetworkPlugin: ZZ => ({
          name: "rrweb/network@1",
          observer: VG,
          options: ZZ
        })
      }, ps.__PosthogExtensions__.rrweb = {
        record: Pa,
        version: "v2",
        wasMaxDepthReached: () => aQ,
        resetMaxDepthState() {
          aQ = !1, QQ = !1
        },
        getLastSnapshotCost: () => kZ,
        getMutationCost: () => aZ({}, FZ),
        getDeferredStylesheetStats: () => aZ({}, TZ),
        getDiscardedDurationSamples: () => XZ,
        getObserverInitFailures: () => wQ.size ? Array.from(wQ) : void 0,
        resetSnapshotCostState() {
          iZ = 0, HZ = 0, PZ = 0, MZ = 0, XZ = 0, UZ = {
            durationMs: 0,
            stylesheetMs: 0,
            nodeCount: 0,
            cssRuleCount: 0,
            nonDeferrableCssRuleCount: 0,
            deferredStylesheetCount: 0
          }, kZ = null, VZ = null, DZ = [], YZ = 0, OZ = 0, FZ = {
            slowestBatchMs: 0
          }, TZ = {
            deferredCount: 0,
            failedCount: 0,
            abandonedCount: 0,
            totalMs: 0,
            slowestSliceMs: 0
          }
        }
      }, ps.__PosthogExtensions__.initSessionRecording = (ZZ, fZ) => new Er(ZZ, fZ)
    }()
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);