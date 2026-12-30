export const id = 73;
export const ids = [73];
export const modules = {
  43643: () => {
    ! function() {
      function mm(Hm) {
        return (mm = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(mm) {
          return typeof mm
        } : function(mm) {
          return mm && "function" == typeof Symbol && mm.constructor === Symbol && mm !== Symbol.prototype ? "symbol" : typeof mm
        })(Hm)
      }

      function Hm(Hm, Um, dm) {
        return (Um = function(Hm) {
          var Um = function(Hm) {
            if ("object" != mm(Hm) || !Hm) return Hm;
            var Um = Hm[Symbol.toPrimitive];
            if (void 0 !== Um) {
              var dm = Um.call(Hm, "string");
              if ("object" != mm(dm)) return dm;
              throw new TypeError("@@toPrimitive must return a primitive value.")
            }
            return String(Hm)
          }(Hm);
          return "symbol" == mm(Um) ? Um : Um + ""
        }(Um)) in Hm ? Object.defineProperty(Hm, Um, {
          value: dm,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : Hm[Um] = dm, Hm
      }

      function Um(mm, Hm) {
        var Um = Object.keys(mm);
        if (Object.getOwnPropertySymbols) {
          var dm = Object.getOwnPropertySymbols(mm);
          Hm && (dm = dm.filter((function(Hm) {
            return Object.getOwnPropertyDescriptor(mm, Hm).enumerable
          }))), Um.push.apply(Um, dm)
        }
        return Um
      }

      function dm(mm) {
        for (var dm = 1; arguments.length > dm; dm++) {
          var xm = null != arguments[dm] ? arguments[dm] : {};
          dm % 2 ? Um(Object(xm), !0).forEach((function(Um) {
            Hm(mm, Um, xm[Um])
          })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(mm, Object.getOwnPropertyDescriptors(xm)) : Um(Object(xm)).forEach((function(Hm) {
            Object.defineProperty(mm, Hm, Object.getOwnPropertyDescriptor(xm, Hm))
          }))
        }
        return mm
      }

      function xm(mm, Hm, Um, dm, xm, Am, Dm) {
        try {
          var Bm = mm[Am](Dm),
            Pm = Bm.value
        } catch (mm) {
          return void Um(mm)
        }
        Bm.done ? Hm(Pm) : Promise.resolve(Pm).then(dm, xm)
      }

      function Am(mm) {
        return function() {
          var Hm = this,
            Um = arguments;
          return new Promise((function(dm, Am) {
            var Dm = mm.apply(Hm, Um);

            function Bm(mm) {
              xm(Dm, dm, Am, Bm, Pm, "next", mm)
            }

            function Pm(mm) {
              xm(Dm, dm, Am, Bm, Pm, "throw", mm)
            }
            Bm(void 0)
          }))
        }
      }
      const Dm = ["type"];
      var Bm = function(mm) {
          return mm[mm.DomContentLoaded = 0] = "DomContentLoaded", mm[mm.Load = 1] = "Load", mm[mm.FullSnapshot = 2] = "FullSnapshot", mm[mm.IncrementalSnapshot = 3] = "IncrementalSnapshot", mm[mm.Meta = 4] = "Meta", mm[mm.Custom = 5] = "Custom", mm[mm.Plugin = 6] = "Plugin", mm
        }({}),
        Pm = function(mm) {
          return mm[mm.Mutation = 0] = "Mutation", mm[mm.MouseMove = 1] = "MouseMove", mm[mm.MouseInteraction = 2] = "MouseInteraction", mm[mm.Scroll = 3] = "Scroll", mm[mm.ViewportResize = 4] = "ViewportResize", mm[mm.Input = 5] = "Input", mm[mm.TouchMove = 6] = "TouchMove", mm[mm.MediaInteraction = 7] = "MediaInteraction", mm[mm.StyleSheetRule = 8] = "StyleSheetRule", mm[mm.CanvasMutation = 9] = "CanvasMutation", mm[mm.Font = 10] = "Font", mm[mm.Log = 11] = "Log", mm[mm.Drag = 12] = "Drag", mm[mm.StyleDeclaration = 13] = "StyleDeclaration", mm[mm.Selection = 14] = "Selection", mm[mm.AdoptedStyleSheet = 15] = "AdoptedStyleSheet", mm[mm.CustomElement = 16] = "CustomElement", mm
        }({}),
        Lm = function(mm) {
          return mm[mm.MouseUp = 0] = "MouseUp", mm[mm.MouseDown = 1] = "MouseDown", mm[mm.Click = 2] = "Click", mm[mm.ContextMenu = 3] = "ContextMenu", mm[mm.DblClick = 4] = "DblClick", mm[mm.Focus = 5] = "Focus", mm[mm.Blur = 6] = "Blur", mm[mm.TouchStart = 7] = "TouchStart", mm[mm.TouchMove_Departed = 8] = "TouchMove_Departed", mm[mm.TouchEnd = 9] = "TouchEnd", mm[mm.TouchCancel = 10] = "TouchCancel", mm
        }({}),
        Fm = function(mm) {
          return mm[mm.Mouse = 0] = "Mouse", mm[mm.Pen = 1] = "Pen", mm[mm.Touch = 2] = "Touch", mm
        }({}),
        hm = function(mm) {
          return mm[mm["2D"] = 0] = "2D", mm[mm.WebGL = 1] = "WebGL", mm[mm.WebGL2 = 2] = "WebGL2", mm
        }({}),
        bm = function(mm) {
          return mm[mm.Play = 0] = "Play", mm[mm.Pause = 1] = "Pause", mm[mm.Seeked = 2] = "Seeked", mm[mm.VolumeChange = 3] = "VolumeChange", mm[mm.RateChange = 4] = "RateChange", mm
        }({}),
        am = function(mm) {
          return mm[mm.Document = 0] = "Document", mm[mm.DocumentType = 1] = "DocumentType", mm[mm.Element = 2] = "Element", mm[mm.Text = 3] = "Text", mm[mm.CDATA = 4] = "CDATA", mm[mm.Comment = 5] = "Comment", mm
        }({});

      function km(mm, Hm) {
        return -1 !== mm.indexOf(Hm)
      }
      "Mobile".toLowerCase(), "Tablet".toLowerCase(), new RegExp("Xbox", "i"), new RegExp("Nintendo", "i"), new RegExp("PlayStation", "i"), new RegExp("Windows", "i"), Date, Date, new RegExp(/[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi.source, "i");
      var Rm = /[a-z][a-z0-9+.-]{0,63}:\/\//i;
      new RegExp(`^${Rm.source}`, "i"), new RegExp(Rm.source, "gi"), "0".repeat(32), "0".repeat(16);
      var lm = {
          Node: ["childNodes", "parentNode", "parentElement", "textContent"],
          ShadowRoot: ["host", "styleSheets"],
          Element: ["shadowRoot"],
          MutationObserver: []
        },
        Im = {
          Node: ["contains", "getRootNode"],
          ShadowRoot: ["getSelection"],
          Element: ["querySelector", "querySelectorAll"],
          MutationObserver: ["constructor"]
        },
        Nm = {};

      function sm(mm) {
        if (Nm[mm]) return Nm[mm];
        const Hm = function(mm) {
            var Hm, Um;
            const dm = null === (Hm = globalThis) || void 0 === Hm || null === (Hm = Hm.Zone) || void 0 === Hm || null === (Um = Hm.__symbol__) || void 0 === Um ? void 0 : Um.call(Hm, mm);
            return dm && globalThis[dm] ? globalThis[dm] : void 0
          }(mm) || globalThis[mm],
          Um = Hm.prototype,
          dm = mm in lm ? lm[mm] : void 0,
          xm = Boolean(dm && dm.every((mm => {
            var Hm;
            return Boolean(null === (Hm = Object.getOwnPropertyDescriptor(Um, mm)) || void 0 === Hm || null === (Hm = Hm.get) || void 0 === Hm ? void 0 : Hm.toString().includes("[native code]"))
          }))),
          Am = mm in Im ? Im[mm] : void 0,
          Dm = Boolean(Am && Am.every((mm => {
            var Hm;
            return "function" == typeof Um[mm] && (null === (Hm = Um[mm]) || void 0 === Hm ? void 0 : Hm.toString().includes("[native code]"))
          })));
        if (xm && Dm) return Nm[mm] = Hm.prototype, Hm.prototype;
        const Bm = document.createElement("iframe");
        Bm.style.display = "none";
        let Pm = !1;
        try {
          document.body.appendChild(Bm);
          const dm = Bm.contentWindow;
          if (!dm) return Hm.prototype;
          const xm = dm[mm].prototype;
          return xm ? (km(Lm = navigator.userAgent, "AppleWebKit") && !km(Lm, "Chrome") && (Bm.classList.add("rr-block", "ph-no-capture"), Bm.setAttribute("__rrwebUntaintedPrototype", mm), Pm = !0), Nm[mm] = xm) : Um
        } catch (mm) {
          return Um
        } finally {
          !Pm && Bm.parentNode && document.body.removeChild(Bm)
        }
        var Lm
      }
      var pm = Object.create(null);

      function Mm(mm, Hm, Um) {
        var dm;
        const xm = pm[mm],
          Am = xm[Um];
        if (Am) return Am.call(Hm);
        const Dm = sm(mm),
          Bm = null === (dm = Object.getOwnPropertyDescriptor(Dm, Um)) || void 0 === dm ? void 0 : dm.get;
        return Bm ? (xm[Um] = Bm, Bm.call(Hm)) : Hm[Um]
      }
      pm.Node = Object.create(null), pm.ShadowRoot = Object.create(null), pm.MutationObserver = Object.create(null), pm.Element = Object.create(null);
      var Km, Qm = {};

      function qm(mm, Hm, Um) {
        const dm = `${mm}.${String(Um)}`;
        if (Qm[dm]) return Qm[dm].bind(Hm);
        const xm = sm(mm)[Um];
        return "function" != typeof xm ? Hm[Um] : (Qm[dm] = xm, xm.bind(Hm))
      }

      function cm() {
        return sm("MutationObserver").constructor
      }

      function Xm(mm, Hm, Um) {
        try {
          if (!(Hm in mm)) return () => {};
          const dm = mm[Hm],
            xm = {
              next: dm
            },
            Am = Um((function() {
              for (var mm = arguments.length, Hm = new Array(mm), Um = 0; Um < mm; Um++) Hm[Um] = arguments[Um];
              return xm.next.apply(this, Hm)
            }));
          return "function" == typeof Am && (Am.prototype = Am.prototype || {}, Object.defineProperties(Am, {
            __rrweb_original__: {
              enumerable: !1,
              value: dm
            },
            __rrweb_layer__: {
              enumerable: !1,
              value: xm
            }
          })), mm[Hm] = Am, () => {
            if (mm[Hm] === Am) return void(mm[Hm] = xm.next);
            const Um = mm => {
              var Hm;
              return "function" == typeof mm ? null !== (Hm = mm.__rrweb_layer__) && void 0 !== Hm ? Hm : mm.__posthog_layer__ : void 0
            };
            let dm = mm[Hm],
              Dm = Um(dm);
            for (; Dm;) {
              if (Dm.next === Am) return void(Dm.next = xm.next);
              dm = Dm.next, Dm = Um(dm)
            }
          }
        } catch (mm) {
          return () => {}
        }
      }
      var tm = {
        childNodes: mm => Mm("Node", mm, "childNodes"),
        parentNode: mm => Mm("Node", mm, "parentNode"),
        parentElement: mm => Mm("Node", mm, "parentElement"),
        textContent: mm => Mm("Node", mm, "textContent"),
        isConnected(mm) {
          if (void 0 === Km) {
            var Hm;
            const mm = null === (Hm = Object.getOwnPropertyDescriptor(sm("Node"), "isConnected")) || void 0 === Hm ? void 0 : Hm.get;
            Km = (null == mm ? void 0 : mm.toString().includes("[native code]")) ? mm : null
          }
          return null == Km ? void 0 : Km.call(mm)
        },
        contains: (mm, Hm) => qm("Node", mm, "contains")(Hm),
        getRootNode: mm => qm("Node", mm, "getRootNode")(),
        host: mm => mm && "host" in mm ? Mm("ShadowRoot", mm, "host") : null,
        styleSheets: mm => mm.styleSheets,
        shadowRoot: mm => mm && "shadowRoot" in mm ? Mm("Element", mm, "shadowRoot") : null,
        querySelector: (mm, Hm) => qm("Element", mm, "querySelector")(Hm),
        querySelectorAll: (mm, Hm) => qm("Element", mm, "querySelectorAll")(Hm),
        mutationObserver: cm,
        patch: Xm
      };

      function jm() {
        try {
          if ("undefined" != typeof performance && performance.now) return performance.now()
        } catch (mm) {}
        return Date.now()
      }
      var Zm = 0,
        Cm = 0;

      function nm() {
        Zm += 1
      }

      function om() {
        return Zm
      }

      function zm(mm, Hm) {
        return (Hm !== Zm || mm > 6e4) && (Cm += 1, !0)
      }
      var Jm = 0,
        um = 0,
        Tm = 0,
        em = {
          durationMs: 0,
          stylesheetMs: 0,
          nodeCount: 0,
          cssRuleCount: 0,
          nonDeferrableCssRuleCount: 0,
          deferredStylesheetCount: 0
        },
        Sm = null,
        rm = null,
        gm = [],
        ym = 0,
        Em = 0,
        Vm = {
          slowestBatchMs: 0
        },
        Wm = {
          deferredCount: 0,
          failedCount: 0,
          abandonedCount: 0,
          totalMs: 0,
          slowestSliceMs: 0
        };

      function Om(mm) {
        var Hm;
        (Jm += 1) > 1 || (em = {
          durationMs: 0,
          stylesheetMs: 0,
          nodeCount: 0,
          cssRuleCount: 0,
          nonDeferrableCssRuleCount: 0,
          deferredStylesheetCount: 0
        }, gm = [], ym = 0, rm = (Hm = mm) && Hm > 0 ? Hm : null, um = jm(), Tm = Zm)
      }

      function fm() {
        return 0 === Jm ? Sm || {
          durationMs: 0,
          stylesheetMs: 0,
          nodeCount: 0,
          cssRuleCount: 0,
          nonDeferrableCssRuleCount: 0,
          deferredStylesheetCount: 0
        } : (Jm -= 1) > 0 ? em : (em.durationMs = jm() - um, em.deferredStylesheetCount = ym, Wm.deferredCount += ym, rm = null, zm(em.durationMs, Tm) ? em : Sm = em)
      }

      function Gm(mm, Hm, Um) {
        let dm = mm.length;
        if (Um >= 32) return dm;
        for (let xm = 0; mm.length > xm; xm++) {
          const Am = mm[xm];
          try {
            const mm = Am.cssRules;
            if (mm && mm.length) dm += Gm(mm, Hm, Um + 1);
            else if (Hm && Am.styleSheet) {
              const mm = Am.styleSheet;
              if (!Hm.has(mm)) {
                Hm.add(mm);
                const xm = mm.rules || mm.cssRules;
                xm && (dm += Gm(xm, Hm, Um + 1))
              }
            }
          } catch (mm) {}
        }
        return dm
      }

      function wm(mm) {
        if (0 === Jm) return;
        const Hm = Gm(mm, null, 0);
        em.cssRuleCount += Hm, Em > 0 && (em.nonDeferrableCssRuleCount += Hm)
      }

      function Ym(mm) {
        Em += 1;
        try {
          return mm()
        } finally {
          Em -= 1
        }
      }

      function im(mm) {
        Jm > 0 && (em.stylesheetMs += mm)
      }

      function mH(mm) {
        if (0 === Jm || null === rm) return !1;
        const Hm = em.cssRuleCount - em.nonDeferrableCssRuleCount;
        return Hm >= rm || Hm + function(mm) {
          try {
            const Hm = mm && (mm.rules || mm.cssRules);
            if (!Hm) return 0;
            const Um = new WeakSet;
            return Um.add(mm), Gm(Hm, Um, 0)
          } catch (mm) {
            return 0
          }
        }(mm) > rm
      }

      function HH() {
        const mm = gm;
        return gm = [], mm
      }

      function UH() {
        Wm.failedCount += 1
      }

      function dH(mm) {
        mm > 0 && (Wm.abandonedCount += mm)
      }

      function xH(mm) {
        return xH = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(mm) {
          return typeof mm
        } : function(mm) {
          return mm && "function" == typeof Symbol && mm.constructor === Symbol && mm !== Symbol.prototype ? "symbol" : typeof mm
        }, xH(mm)
      }

      function AH(mm, Hm, Um) {
        return (Hm = function(mm) {
          var Hm = function(mm) {
            if ("object" != xH(mm) || !mm) return mm;
            var Hm = mm[Symbol.toPrimitive];
            if (void 0 !== Hm) {
              var Um = Hm.call(mm, "string");
              if ("object" != xH(Um)) return Um;
              throw new TypeError("@@toPrimitive must return a primitive value.")
            }
            return String(mm)
          }(mm);
          return "symbol" == xH(Hm) ? Hm : Hm + ""
        }(Hm)) in mm ? Object.defineProperty(mm, Hm, {
          value: Um,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : mm[Hm] = Um, mm
      }

      function DH(mm) {
        return mm.nodeType === mm.ELEMENT_NODE
      }

      function BH(mm) {
        const Hm = mm && "host" in mm && "mode" in mm && tm.host(mm) || null;
        return Boolean(Hm && "shadowRoot" in Hm && tm.shadowRoot(Hm) === mm)
      }

      function PH(mm) {
        return "[object ShadowRoot]" === {}.toString.call(mm)
      }

      function LH(mm) {
        return mm.includes(" background-clip: text;") && !mm.includes(" -webkit-background-clip: text;") && (mm = mm.replace(/\sbackground-clip:\s*text;/g, " -webkit-background-clip: text; background-clip: text;")), mm
      }

      function FH(mm) {
        const {
          cssText: Hm
        } = mm;
        if (3 > Hm.split('"').length) return Hm;
        const Um = ["@import", `url(${JSON.stringify(mm.href)})`];
        return "" === mm.layerName ? Um.push("layer") : mm.layerName && Um.push(`layer(${mm.layerName})`), mm.supportsText && Um.push(`supports(${mm.supportsText})`), mm.media.length && Um.push(mm.media.mediaText), Um.join(" ") + ";"
      }
      var hH = 0;

      function bH(mm) {
        const Hm = 0 === hH,
          Um = Hm ? jm() : 0;
        hH += 1;
        try {
          const Hm = mm.rules || mm.cssRules;
          if (!Hm) return null;
          wm(Hm);
          let Um = mm.href;
          return !Um && mm.ownerNode && (Um = mm.ownerNode.baseURI), LH(Array.from(Hm, (mm => aH(mm, Um))).join(""))
        } catch (mm) {
          return null
        } finally {
          hH -= 1, Hm && im(jm() - Um)
        }
      }

      function aH(mm, Hm) {
        if (RH(mm)) {
          let Hm;
          try {
            Hm = bH(mm.styleSheet) || FH(mm)
          } catch (Um) {
            Hm = mm.cssText
          }
          try {
            var Um;
            if (Hm && (null === (Um = mm.styleSheet) || void 0 === Um ? void 0 : Um.href)) return ZH(Hm, mm.styleSheet.href)
          } catch (mm) {}
          return Hm
        } {
          let Um = mm.cssText;
          return lH(mm) && mm.selectorText.includes(":") && (Um = kH(Um)), Hm ? ZH(Um, Hm) : Um
        }
      }

      function kH(mm) {
        return mm.replace(/(\[(?:[\w-]+)[^\\])(:(?:[\w-]+)\])/gm, "$1\\$2")
      }

      function RH(mm) {
        return "styleSheet" in mm
      }

      function lH(mm) {
        return "selectorText" in mm
      }
      var IH = /^-?[A-Za-z_][\w-]*$/,
        NH = /^-?[A-Za-z_][\w-]*(\.-?[A-Za-z_][\w-]*)*$/;
      var sH = class {
        constructor() {
          AH(this, "idNodeMap", new Map), AH(this, "nodeMetaMap", new WeakMap)
        }
        getId(mm) {
          var Hm, Um;
          return mm && null !== (Hm = null === (Um = this.getMeta(mm)) || void 0 === Um ? void 0 : Um.id) && void 0 !== Hm ? Hm : -1
        }
        getNode(mm) {
          return this.idNodeMap.get(mm) || null
        }
        getIds() {
          return Array.from(this.idNodeMap.keys())
        }
        getMeta(mm) {
          return this.nodeMetaMap.get(mm) || null
        }
        removeNodeFromMap(mm) {
          const Hm = this.getId(mm);
          if (this.idNodeMap.delete(Hm), mm.childNodes && mm.childNodes.forEach((mm => this.removeNodeFromMap(mm))), DH(mm)) {
            const Hm = tm.shadowRoot(mm);
            Hm && this.removeNodeFromMap(Hm), "IFRAME" === mm.nodeName && mm.contentDocument && this.removeNodeFromMap(mm.contentDocument)
          }
        }
        has(mm) {
          return this.idNodeMap.has(mm)
        }
        hasNode(mm) {
          return this.nodeMetaMap.has(mm)
        }
        add(mm, Hm) {
          this.idNodeMap.set(Hm.id, mm), this.nodeMetaMap.set(mm, Hm)
        }
        replace(mm, Hm) {
          const Um = this.getNode(mm);
          if (Um) {
            const mm = this.nodeMetaMap.get(Um);
            mm && this.nodeMetaMap.set(Hm, mm)
          }
          this.idNodeMap.set(mm, Hm)
        }
        reset() {
          this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
        }
      };

      function pH(mm) {
        let {
          element: Hm,
          maskInputOptions: Um,
          tagName: dm,
          type: xm,
          value: Am,
          maskInputFn: Dm
        } = mm, Bm = Am || "";
        const Pm = xm && MH(xm);
        return (Um[dm.toLowerCase()] || Pm && Um[Pm]) && (Bm = Dm ? Dm(Bm, Hm) : "*".repeat(Bm.length)), Bm
      }

      function MH(mm) {
        return mm.toLowerCase()
      }
      var KH = new Set(["rr_width", "rr_height", "rr_left", "rr_top", "rr_position", "rr_transform", "rr_display", "rr_scrollleft", "rr_scrolltop", "rr_mediastate", "rr_open_mode"]);

      function QH(mm) {
        let {
          element: Hm,
          name: Um,
          value: dm,
          maskAllElementAttributes: xm,
          maskAttributeFn: Am,
          isGenerated: Dm = !1
        } = mm;
        return dm ? xm ? Dm && KH.has(MH(Um)) ? dm : "*".repeat(dm.length) : Am ? Am(Um, dm, Hm) : dm : dm
      }
      var qH = "__rrweb_original__";

      function cH(mm) {
        try {
          const Hm = mm.type;
          return mm.hasAttribute("data-rr-is-password") ? "password" : Hm ? MH(Hm) : null
        } catch (mm) {
          return null
        }
      }
      var vH = /url\((?:(')([^']*)'|(")(.*?)"|([^)]*))\)/gm,
        XH = /^(?:[a-z+]+:)?\/\//i,
        tH = /^www\..*/i,
        jH = /^(data:)([^,]*),(.*)/i;

      function ZH(mm, Hm) {
        return (mm || "").replace(vH, ((mm, Um, dm, xm, Am, Dm) => {
          const Bm = dm || Am || Dm,
            Pm = Um || xm || "";
          if (!Bm) return mm;
          if (XH.test(Bm) || tH.test(Bm)) return `url(${Pm}${Bm}${Pm})`;
          if (jH.test(Bm)) return `url(${Pm}${Bm}${Pm})`;
          if ("/" === Bm[0]) return `url(${Pm}${function(mm){let Hm="";return Hm=mm.indexOf("//")>-1?mm.split("/").slice(0,3).join("/"):mm.split("/")[0],Hm=Hm.split("?")[0],Hm}(Hm)+Bm}${Pm})`;
          const Lm = Hm.split("/"),
            Fm = Bm.split("/");
          Lm.pop();
          for (const Hm of Fm) "." !== Hm && (".." === Hm ? Lm.pop() : Lm.push(Hm));
          return `url(${Pm}${Lm.join("/")}${Pm})`
        }))
      }
      var CH, nH, oH = new Map,
        zH = 1,
        JH = new RegExp("[^a-z0-9-_:]");

      function uH() {
        return zH++
      }
      var TH = !1,
        eH = /^[^ \t\n\r\u000c]+/,
        SH = /^[, \t\n\r\u000c]+/,
        rH = new WeakMap;

      function gH(mm, Hm) {
        return Hm && "" !== Hm.trim() ? yH(mm, Hm) : Hm
      }

      function yH(mm, Hm) {
        let Um = rH.get(mm);
        if (Um || (Um = mm.createElement("a"), rH.set(mm, Um)), Hm) {
          if (Hm.startsWith("blob:") || Hm.startsWith("data:")) return Hm
        } else Hm = "";
        return Um.setAttribute("href", Hm), Um.href
      }

      function EH(mm, Hm) {
        return (null == Hm ? void 0 : Hm.maxBase64ImageLength) ? function(mm, Hm) {
          return Hm && mm.length > Hm ? "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPgogIDxkZWZzPgogICAgPHBhdHRlcm4gaWQ9InN0cmlwZXMiIHBhdHRlcm5Vbml0cz0idXNlclNwYWNlT25Vc2UiIHdpZHRoPSIxNiIgaGVpZ2h0PSIxNiI+CiAgICAgIDxyZWN0IHdpZHRoPSIxNiIgaGVpZ2h0PSIxNiIgZmlsbD0iYmxhY2siLz4KICAgICAgPHBhdGggZD0iTTggMEgxNkwwIDE2VjhMOCAwWiIgZmlsbD0iIzJEMkQyRCIvPgogICAgICA8cGF0aCBkPSJNMTYgOFYxNkg4TDE2IDhaIiBmaWxsPSIjMkQyRDJEIi8+CiAgICA8L3BhdHRlcm4+CiAgPC9kZWZzPgogIDxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjc3RyaXBlcykiLz4KPC9zdmc+Cg==" : mm
        }(mm, Hm.maxBase64ImageLength) : mm
      }

      function VH(mm, Hm, Um, dm, xm, Am) {
        if (!dm) return dm;
        if ("src" === Um || "href" === Um && ("use" !== Hm || "#" !== dm[0])) {
          if ("link" === Hm && xm) {
            var Dm;
            const mm = null === (Dm = xm.sheet) || void 0 === Dm ? void 0 : Dm.href;
            if (mm) return mm
          }
          const Um = gH(mm, dm);
          if (Um.startsWith("data:")) {
            if ("img" === Hm && xm) {
              let mm = Um;
              return ((null == Am ? void 0 : Am.type) || void 0 !== (null == Am ? void 0 : Am.quality)) && (mm = function(mm, Hm, Um, dm) {
                if (1e5 > Hm.length) return Hm;
                if (!mm.complete || 0 === mm.naturalWidth) return Hm;
                if (mm.naturalWidth > 4096 || mm.naturalHeight > 4096) return Hm;
                const xm = oH.get(Hm);
                if (xm && xm.type === Um && xm.quality === dm) return xm.result;
                try {
                  const xm = document.createElement("canvas");
                  xm.width = mm.naturalWidth, xm.height = mm.naturalHeight;
                  const Am = xm.getContext("2d");
                  if (!Am) return Hm;
                  Am.drawImage(mm, 0, 0);
                  const Dm = xm.toDataURL(Um || "image/webp", null != dm ? dm : .4),
                    Bm = Hm.length > Dm.length ? Dm : Hm;
                  if (oH.size >= 10) {
                    const mm = oH.keys().next().value;
                    void 0 !== mm && oH.delete(mm)
                  }
                  return oH.set(Hm, {
                    type: Um,
                    quality: dm,
                    result: Bm
                  }), Bm
                } catch (mm) {
                  return Hm
                }
              }(xm, Um, Am.type, Am.quality)), EH(mm, Am)
            }
            if ("image" === Hm) return EH(Um, Am)
          }
          return Um
        }
        if ("xlink:href" === Um && "#" !== dm[0]) {
          const Um = gH(mm, dm);
          return "image" === Hm && Um.startsWith("data:") ? EH(Um, Am) : Um
        }
        return "background" !== Um || "table" !== Hm && "td" !== Hm && "th" !== Hm ? "srcset" === Um ? function(mm, Hm) {
          if ("" === Hm.trim()) return Hm;
          let Um = 0;

          function dm(mm) {
            let dm;
            const xm = mm.exec(Hm.substring(Um));
            return xm ? (dm = xm[0], Um += dm.length, dm) : ""
          }
          const xm = [];
          for (; dm(SH), Hm.length > Um;) {
            let Am = dm(eH);
            if ("," === Am.slice(-1)) Am = gH(mm, Am.substring(0, Am.length - 1)), xm.push(Am);
            else {
              let dm = "";
              Am = gH(mm, Am);
              let Dm = !1;
              for (;;) {
                const mm = Hm.charAt(Um);
                if ("" === mm) {
                  xm.push((Am + dm).trim());
                  break
                }
                if (Dm) ")" === mm && (Dm = !1);
                else {
                  if ("," === mm) {
                    Um += 1, xm.push((Am + dm).trim());
                    break
                  }
                  "(" === mm && (Dm = !0)
                }
                dm += mm, Um += 1
              }
            }
          }
          return xm.join(", ")
        }(mm, dm) : "style" === Um ? ZH(dm, yH(mm)) : "object" === Hm && "data" === Um ? gH(mm, dm) : dm : gH(mm, dm)
      }

      function WH(mm, Hm, Um) {
        return ("video" === mm || "audio" === mm) && "autoplay" === MH(Hm)
      }

      function OH(mm) {
        return "string" == typeof mm && MH(mm).split(/\s+/).includes("stylesheet")
      }

      function fH(mm, Hm, Um) {
        if (!mm) return !1;
        if (mm.nodeType !== mm.ELEMENT_NODE) return !!Um && fH(tm.parentNode(mm), Hm, Um);
        for (let dm = mm.classList.length; dm--;)
          if (Hm.test(mm.classList[dm])) return !0;
        return !!Um && fH(tm.parentNode(mm), Hm, Um)
      }

      function GH(mm, Hm, Um, dm) {
        let xm;
        if (DH(mm)) {
          if (xm = mm, !tm.childNodes(xm).length) return !1
        } else {
          if (null === tm.parentElement(mm)) return !1;
          xm = tm.parentElement(mm)
        }
        try {
          if ("string" == typeof Hm) {
            if (dm) {
              if (xm.closest(`.${Hm}`)) return !0
            } else if (xm.classList.contains(Hm)) return !0
          } else if (fH(xm, Hm, dm)) return !0;
          if (Um)
            if (dm) {
              if (xm.closest(Um)) return !0
            } else if (xm.matches(Um)) return !0
        } catch (mm) {}
        return !1
      }

      function wH(mm, Hm, Um) {
        const dm = mm.removeEventListener;
        "function" == typeof dm && dm.call(mm, Hm, Um)
      }
      var YH = new Map;

      function iH(mm, Hm) {
        return Array.from(mm.styleSheets).find((mm => mm.href === Hm))
      }

      function mU(mm) {
        return null == mm ? "" : mm.toLowerCase()
      }
      var HU = !1,
        UU = !1;

      function dU(mm, Hm) {
        const {
          doc: Um,
          mirror: dm,
          blockClass: xm,
          blockSelector: Am,
          maskTextClass: Dm,
          maskTextSelector: Bm,
          skipChild: Pm = !1,
          inlineStylesheet: Lm = !0,
          maskInputOptions: Fm = {},
          maskTextFn: hm,
          maskInputFn: bm,
          maskAllElementAttributes: km = !1,
          maskAttributeFn: Rm,
          slimDOMOptions: lm,
          dataURLOptions: Im = {},
          inlineImages: Nm = !1,
          recordCanvas: sm = !1,
          canvasMaskingConfigured: pm,
          onSerialize: Mm,
          onIframeLoad: Km,
          iframeLoadTimeout: Qm = 5e3,
          onIframeListenerRegistered: qm,
          onStylesheetLoad: cm,
          stylesheetLoadTimeout: Xm = 5e3,
          keepIframeSrcFn: jm = () => !1,
          newlyAddedElement: Zm = !1,
          depth: Cm = 0,
          maxDepth: nm = 50
        } = Hm;
        let {
          needsMask: om
        } = Hm, {
          preserveWhiteSpace: zm = !0
        } = Hm;
        if (Cm >= nm) return UU = !0, HU || (HU = !0, console.warn(`[rrweb-snapshot] DOM tree depth exceeded max depth of ${nm}. Children beyond this depth will not be recorded. This may indicate deeply nested DOM structures.`)), null;
        om || (om = GH(mm, Dm, Bm, void 0 === om)), Jm > 0 && (em.nodeCount += 1);
        const um = function(mm, Hm) {
          const {
            doc: Um,
            mirror: dm,
            blockClass: xm,
            blockSelector: Am,
            needsMask: Dm,
            inlineStylesheet: Bm,
            maskInputOptions: Pm = {},
            maskTextFn: Lm,
            maskInputFn: Fm,
            maskAllElementAttributes: hm = !1,
            maskAttributeFn: bm,
            dataURLOptions: km = {},
            inlineImages: Rm,
            recordCanvas: lm,
            canvasMaskingConfigured: Im,
            keepIframeSrcFn: Nm,
            newlyAddedElement: sm = !1
          } = Hm, pm = function(mm, Hm) {
            if (!Hm.hasNode(mm)) return;
            const Um = Hm.getId(mm);
            return 1 === Um ? void 0 : Um
          }(Um, dm);
          switch (mm.nodeType) {
            case mm.DOCUMENT_NODE:
              return "CSS1Compat" !== mm.compatMode ? {
                type: am.Document,
                childNodes: [],
                compatMode: mm.compatMode
              } : {
                type: am.Document,
                childNodes: []
              };
            case mm.DOCUMENT_TYPE_NODE:
              return {
                type: am.DocumentType, name: mm.name, publicId: mm.publicId, systemId: mm.systemId, rootId: pm
              };
            case mm.ELEMENT_NODE:
              return function(mm, Hm) {
                const {
                  doc: Um,
                  blockClass: dm,
                  blockSelector: xm,
                  inlineStylesheet: Am,
                  maskInputOptions: Dm = {},
                  maskInputFn: Bm,
                  maskAllElementAttributes: Pm = !1,
                  maskAttributeFn: Lm,
                  dataURLOptions: Fm = {},
                  inlineImages: hm,
                  recordCanvas: bm,
                  canvasMaskingConfigured: km,
                  keepIframeSrcFn: Rm,
                  newlyAddedElement: lm = !1,
                  rootId: Im
                } = Hm, Nm = function(mm, Hm, Um) {
                  try {
                    if ("string" == typeof Hm) {
                      if (mm.classList.contains(Hm)) return !0
                    } else
                      for (let Um = mm.classList.length; Um--;)
                        if (Hm.test(mm.classList[Um])) return !0;
                    if (Um) return mm.matches(Um)
                  } catch (mm) {}
                  return !1
                }(mm, dm, xm), sm = function(mm) {
                  if (mm instanceof HTMLFormElement) return "form";
                  const Hm = MH(mm.tagName);
                  return JH.test(Hm) ? "div" : Hm
                }(mm), pm = new Set;
                let Mm = {};
                const Km = mm.attributes.length;
                for (let am = 0; Km > am; am++) {
                  const Hm = mm.attributes[am];
                  WH(sm, Hm.name) || (Mm[Hm.name] = VH(Um, sm, MH(Hm.name), Hm.value, mm, Fm))
                }
                if ("link" === sm && Am && !Nm && OH(Mm.rel)) {
                  let Hm = mm.sheet;
                  if (!Hm) {
                    const dm = function(mm) {
                      return mm.href
                    }(mm);
                    dm && (Hm = iH(Um, dm), !Hm && dm.includes(".css")) && (Hm = iH(Um, window.location.origin + "/" + dm.replace(window.location.href, "")))
                  }
                  let dm = null;
                  Hm && (mH(Hm) ? Jm > 0 && (gm.push(mm), ym += 1) : dm = bH(Hm)), dm && (delete Mm.rel, delete Mm.href, Mm._cssText = dm)
                }
                var Qm;
                if ("style" === sm && mm.sheet && !(mm.innerText || tm.textContent(mm) || "").trim().length) {
                  const Hm = Ym((() => bH(mm.sheet)));
                  Hm && (Mm._cssText = Hm)
                }
                if ("input" === sm || "textarea" === sm || "select" === sm) {
                  const Hm = mm.value,
                    Um = mm.checked;
                  "radio" !== Mm.type && "checkbox" !== Mm.type && "submit" !== Mm.type && "button" !== Mm.type && Hm ? Mm.value = pH({
                    element: mm,
                    type: cH(mm),
                    tagName: sm,
                    value: Hm,
                    maskInputOptions: Dm,
                    maskInputFn: Bm
                  }) : Um && (Mm.checked = Um)
                }
                if ("option" === sm && (mm.selected && !Dm.select ? Mm.selected = !0 : delete Mm.selected), "dialog" === sm && mm.open) {
                  try {
                    Mm.rr_open_mode = mm.matches("dialog:modal") ? "modal" : "non-modal"
                  } catch (mm) {
                    Mm.rr_open_mode = "modal", Mm.ph_rr_could_not_detect_modal = !0
                  }
                  pm.add("rr_open_mode")
                }
                if ("canvas" === sm && bm && !(null == km ? void 0 : km())) try {
                  if ("2d" === mm.__context)(function(mm) {
                    const Hm = mm.getContext("2d");
                    if (!Hm) return !0;
                    for (let Um = 0; mm.width > Um; Um += 50)
                      for (let dm = 0; mm.height > dm; dm += 50) {
                        const xm = Hm.getImageData,
                          Am = qH in xm ? xm[qH] : xm;
                        let Dm;
                        try {
                          Dm = Am.call(Hm, Um, dm, Math.min(50, mm.width - Um), Math.min(50, mm.height - dm))
                        } catch (mm) {
                          return !1
                        }
                        if (new Uint32Array(Dm.data.buffer).some((mm => 0 !== mm))) return !1
                      }
                    return !0
                  })(mm) || (Mm.rr_dataURL = mm.toDataURL(Fm.type, Fm.quality));
                  else if (!("__context" in mm)) {
                    const Hm = mm.toDataURL(Fm.type, Fm.quality),
                      dm = Um.createElement("canvas");
                    dm.width = mm.width, dm.height = mm.height, Hm !== dm.toDataURL(Fm.type, Fm.quality) && (Mm.rr_dataURL = Hm)
                  }
                } catch (mm) {
                  "SecurityError" === (null == (Qm = mm) ? void 0 : Qm.name) ? TH || (TH = !0, console.warn("Cannot read canvas pixels, so this canvas is left out of the recording. A cross-origin image or video drawn into it taints it.", Qm)): console.warn("Cannot read canvas pixels, so this canvas is left out of the recording.", Qm)
                }
                let qm, cm = !1;
                if ("img" === sm && hm) {
                  CH || (CH = Um.createElement("canvas"), nH = CH.getContext("2d"));
                  const Hm = mm,
                    dm = Hm.currentSrc || Hm.getAttribute("src") || "<unknown-src>",
                    xm = Hm.crossOrigin,
                    Am = (Hm, Um) => cm ? QH({
                      element: mm,
                      name: Hm,
                      value: Um,
                      maskAllElementAttributes: Pm,
                      maskAttributeFn: Lm
                    }) : Um,
                    Dm = () => {
                      wH(Hm, "load", Dm);
                      try {
                        CH.width = Hm.naturalWidth, CH.height = Hm.naturalHeight, nH.drawImage(Hm, 0, 0);
                        const mm = CH.toDataURL(Fm.type, Fm.quality);
                        Mm.rr_dataURL = Am("rr_dataURL", mm)
                      } catch (mm) {
                        if ("anonymous" !== Hm.crossOrigin) return Hm.crossOrigin = "anonymous", void(Hm.complete && 0 !== Hm.naturalWidth ? Dm() : Hm.addEventListener("load", Dm));
                        console.warn(`Cannot inline img src=${dm}! Error: ${mm}`)
                      }
                      "anonymous" === Hm.crossOrigin && (xm ? Mm.crossOrigin = Am("crossOrigin", xm) : Hm.removeAttribute("crossorigin"))
                    };
                  Hm.complete && 0 !== Hm.naturalWidth ? Dm() : Hm.addEventListener("load", Dm)
                }
                if ("audio" === sm || "video" === sm) {
                  const Hm = Mm;
                  Hm.rr_mediaState = mm.paused ? "paused" : "played", pm.add("rr_mediaState"), Hm.rr_mediaCurrentTime = mm.currentTime, Hm.rr_mediaPlaybackRate = mm.playbackRate, Hm.rr_mediaMuted = mm.muted, Hm.rr_mediaLoop = mm.loop, Hm.rr_mediaVolume = mm.volume
                }
                if (lm || (mm.scrollLeft && (Mm.rr_scrollLeft = mm.scrollLeft), mm.scrollTop && (Mm.rr_scrollTop = mm.scrollTop)), Nm) {
                  var Xm, jm, Zm;
                  const {
                    width: Hm,
                    height: dm,
                    left: xm,
                    top: Am
                  } = mm.getBoundingClientRect(), Dm = null === (Xm = Um.defaultView) || void 0 === Xm ? void 0 : Xm.getComputedStyle(mm);
                  Mm = {
                    class: Mm.class,
                    rr_width: `${Hm}px`,
                    rr_height: `${dm}px`,
                    rr_left: `${Math.floor(xm+((null===(jm=Um.defaultView)||void 0===jm?void 0:jm.scrollX)||0))}px`,
                    rr_top: `${Math.floor(Am+((null===(Zm=Um.defaultView)||void 0===Zm?void 0:Zm.scrollY)||0))}px`
                  }, pm.add("rr_width"), pm.add("rr_height"), pm.add("rr_left"), pm.add("rr_top"), Dm && (Mm.rr_position = Dm.position || "static", pm.add("rr_position"), Dm.transform && "none" !== Dm.transform && (Mm.rr_transform = Dm.transform, pm.add("rr_transform")), Dm.display && Dm.display.startsWith("inline") && (Mm.rr_display = Dm.display, pm.add("rr_display")))
                }
                if ("iframe" !== sm || Rm(Mm.src) || (mm.contentDocument || (Mm.rr_src = Mm.src), delete Mm.src), Pm || Lm)
                  for (const [am, tm] of Object.entries(Mm)) "string" != typeof tm && null !== tm || (Mm[am] = QH({
                    element: mm,
                    name: am,
                    value: tm,
                    maskAllElementAttributes: Pm,
                    maskAttributeFn: Lm,
                    isGenerated: pm.has(am)
                  }));
                cm = !0;
                try {
                  customElements.get(sm) && (qm = !0)
                } catch (mm) {}
                return {
                  type: am.Element,
                  tagName: sm,
                  attributes: Mm,
                  childNodes: [],
                  isSVG: (Cm = mm, Boolean("svg" === Cm.tagName || Cm.ownerSVGElement) || void 0),
                  needBlock: Nm,
                  rootId: Im,
                  isCustom: qm
                };
                var Cm
              }(mm, {
                doc: Um,
                blockClass: xm,
                blockSelector: Am,
                inlineStylesheet: Bm,
                maskInputOptions: Pm,
                maskInputFn: Fm,
                maskAllElementAttributes: hm,
                maskAttributeFn: bm,
                dataURLOptions: km,
                inlineImages: Rm,
                recordCanvas: lm,
                canvasMaskingConfigured: Im,
                keepIframeSrcFn: Nm,
                newlyAddedElement: sm,
                rootId: pm
              });
            case mm.TEXT_NODE:
              return function(mm, Hm) {
                const {
                  needsMask: Um,
                  maskTextFn: dm,
                  rootId: xm
                } = Hm, Am = tm.parentNode(mm), Dm = Am && Am.tagName;
                let Bm = tm.textContent(mm);
                const Pm = "STYLE" === Dm || void 0,
                  Lm = "SCRIPT" === Dm || void 0;
                if (Pm && Bm) {
                  try {
                    var Fm;
                    if (mm.nextSibling || mm.previousSibling);
                    else if (mH(Am.sheet));
                    else if (null === (Fm = Am.sheet) || void 0 === Fm ? void 0 : Fm.cssRules) {
                      const mm = bH(Am.sheet);
                      mm && !/(?:^|[\s;{}])-?[a-zA-Z][\w-]*\s*:\s*;/.test(mm) && (Bm = mm)
                    }
                  } catch (Hm) {
                    console.warn(`Cannot get CSS styles from text's parentNode. Error: ${Hm}`, mm)
                  }
                  Bm = ZH(Bm, yH(Hm.doc))
                }
                return Lm && (Bm = "SCRIPT_PLACEHOLDER"), !Pm && !Lm && Bm && Um && (Bm = dm ? dm(Bm, tm.parentElement(mm)) : Bm.replace(/[\S]/g, "*")), {
                  type: am.Text,
                  textContent: Bm || "",
                  isStyle: Pm,
                  rootId: xm
                }
              }(mm, {
                doc: Um,
                needsMask: Dm,
                maskTextFn: Lm,
                rootId: pm
              });
            case mm.CDATA_SECTION_NODE:
              return {
                type: am.CDATA, textContent: "", rootId: pm
              };
            case mm.COMMENT_NODE:
              return {
                type: am.Comment, textContent: tm.textContent(mm) || "", rootId: pm
              };
            default:
              return !1
          }
        }(mm, {
          doc: Um,
          mirror: dm,
          blockClass: xm,
          blockSelector: Am,
          needsMask: om,
          inlineStylesheet: Lm,
          maskInputOptions: Fm,
          maskTextFn: hm,
          maskInputFn: bm,
          maskAllElementAttributes: km,
          maskAttributeFn: Rm,
          dataURLOptions: Im,
          inlineImages: Nm,
          recordCanvas: sm,
          canvasMaskingConfigured: pm,
          keepIframeSrcFn: jm,
          newlyAddedElement: Zm
        });
        if (!um) return console.warn(mm, "not serialized"), null;
        let Tm;
        Tm = dm.hasNode(mm) ? dm.getId(mm) : function(mm, Hm) {
          if (Hm.comment && mm.type === am.Comment) return !0;
          if (mm.type === am.Element) {
            if (Hm.script && ("script" === mm.tagName || "link" === mm.tagName && ("preload" === mm.attributes.rel && "script" === mm.attributes.as || "modulepreload" === mm.attributes.rel) || "link" === mm.tagName && "prefetch" === mm.attributes.rel && "string" == typeof mm.attributes.href && "js" === function(mm) {
                var Hm;
                let Um;
                try {
                  Um = new URL(mm, window.location.href)
                } catch (mm) {
                  return null
                }
                const dm = Um.pathname.match(/\.([0-9a-z]+)(?:$)/i);
                return null !== (Hm = null == dm ? void 0 : dm[1]) && void 0 !== Hm ? Hm : null
              }(mm.attributes.href))) return !0;
            if (Hm.headFavicon && ("link" === mm.tagName && "shortcut icon" === mm.attributes.rel || "meta" === mm.tagName && (mU(mm.attributes.name).match(/^msapplication-tile(image|color)$/) || "application-name" === mU(mm.attributes.name) || ["icon", "apple-touch-icon", "shortcut icon"].includes(mU(mm.attributes.rel))))) return !0;
            if ("meta" === mm.tagName) {
              if (Hm.headMetaDescKeywords && mU(mm.attributes.name).match(/^description|keywords$/)) return !0;
              if (Hm.headMetaSocial && (mU(mm.attributes.property).match(/^(og|twitter|fb):/) || mU(mm.attributes.name).match(/^(og|twitter):/) || "pinterest" === mU(mm.attributes.name))) return !0;
              if (Hm.headMetaRobots && ["robots", "googlebot", "bingbot"].includes(mU(mm.attributes.name))) return !0;
              if (Hm.headMetaHttpEquiv && void 0 !== mm.attributes["http-equiv"]) return !0;
              if (Hm.headMetaAuthorship && (["author", "generator", "framework", "publisher", "progid"].includes(mU(mm.attributes.name)) || mU(mm.attributes.property).match(/^article:/) || mU(mm.attributes.property).match(/^product:/))) return !0;
              if (Hm.headMetaVerification && ["google-site-verification", "yandex-verification", "csrf-token", "p:domain_verify", "verify-v1", "verification", "shopify-checkout-api-token"].includes(mU(mm.attributes.name))) return !0
            }
          }
          return !1
        }(um, lm) || !zm && um.type === am.Text && !um.isStyle && !um.textContent.replace(/^\s+|\s+$/gm, "").length ? -2 : uH();
        const Sm = Object.assign(um, {
          id: Tm
        });
        if (dm.add(mm, Sm), -2 === Tm) return null;
        Mm && Mm(mm);
        let rm = !Pm;
        if (Sm.type === am.Element) {
          rm = rm && !Sm.needBlock, delete Sm.needBlock;
          const Hm = tm.shadowRoot(mm);
          Hm && PH(Hm) && (Sm.isShadowHost = !0)
        }
        if ((Sm.type === am.Document || Sm.type === am.Element) && rm) {
          lm.headWhitespace && Sm.type === am.Element && "head" === Sm.tagName && (zm = !1);
          const Hm = {
            doc: Um,
            mirror: dm,
            blockClass: xm,
            blockSelector: Am,
            needsMask: om,
            maskTextClass: Dm,
            maskTextSelector: Bm,
            skipChild: Pm,
            inlineStylesheet: Lm,
            maskInputOptions: Fm,
            maskTextFn: hm,
            maskInputFn: bm,
            maskAllElementAttributes: km,
            maskAttributeFn: Rm,
            slimDOMOptions: lm,
            dataURLOptions: Im,
            inlineImages: Nm,
            recordCanvas: sm,
            canvasMaskingConfigured: pm,
            preserveWhiteSpace: zm,
            onSerialize: Mm,
            onIframeLoad: Km,
            iframeLoadTimeout: Qm,
            onIframeListenerRegistered: qm,
            onStylesheetLoad: cm,
            stylesheetLoadTimeout: Xm,
            keepIframeSrcFn: jm,
            depth: Cm + 1,
            maxDepth: nm
          };
          if (Sm.type === am.Element && "textarea" === Sm.tagName && void 0 !== Sm.attributes.value);
          else
            for (const Um of Array.from(tm.childNodes(mm))) {
              const mm = dU(Um, Hm);
              mm && Sm.childNodes.push(mm)
            }
          let Zm = null;
          if (DH(mm) && (Zm = tm.shadowRoot(mm)))
            for (const mm of Array.from(tm.childNodes(Zm))) {
              const Um = dU(mm, Hm);
              Um && (PH(Zm) && (Um.isShadow = !0), Sm.childNodes.push(Um))
            }
        }
        const Em = tm.parentNode(mm);
        if (Em && BH(Em) && PH(Em) && (Sm.isShadow = !0), Sm.type === am.Element && "iframe" === Sm.tagName) {
          const Hm = function(mm, Hm, Um) {
            const dm = () => {},
              xm = mm.contentWindow;
            if (!xm) return dm;
            let Am;
            try {
              Am = xm.document.readyState
            } catch (mm) {
              return dm
            }
            const Dm = () => Hm();
            if ("complete" !== Am) {
              let dm = !1,
                xm = null;
              const Am = () => {
                  dm || (dm = !0, null !== xm && (clearTimeout(xm), xm = null), wH(mm, "load", Bm), mm.addEventListener("load", Dm), Hm())
                },
                Bm = () => Am();
              return xm = setTimeout(Am, Um), mm.addEventListener("load", Bm), () => {
                null !== xm && (clearTimeout(xm), xm = null), dm ? wH(mm, "load", Dm) : (dm = !0, wH(mm, "load", Bm))
              }
            }
            const Bm = "about:blank";
            let Pm;
            try {
              Pm = xm.location.href
            } catch (mm) {
              return dm
            }
            if (Pm !== Bm || mm.src === Bm || "" === mm.src) {
              const Um = setTimeout(Hm, 0);
              return mm.addEventListener("load", Dm), () => {
                clearTimeout(Um), wH(mm, "load", Dm)
              }
            }
            return mm.addEventListener("load", Dm), () => {
              wH(mm, "load", Dm)
            }
          }(mm, (() => {
            const Hm = mm.contentDocument;
            if (Hm && Km) {
              const Um = dU(Hm, {
                doc: Hm,
                mirror: dm,
                blockClass: xm,
                blockSelector: Am,
                needsMask: om,
                maskTextClass: Dm,
                maskTextSelector: Bm,
                skipChild: !1,
                inlineStylesheet: Lm,
                maskInputOptions: Fm,
                maskTextFn: hm,
                maskInputFn: bm,
                maskAllElementAttributes: km,
                maskAttributeFn: Rm,
                slimDOMOptions: lm,
                dataURLOptions: Im,
                inlineImages: Nm,
                recordCanvas: sm,
                canvasMaskingConfigured: pm,
                preserveWhiteSpace: zm,
                onSerialize: Mm,
                onIframeLoad: Km,
                iframeLoadTimeout: Qm,
                onIframeListenerRegistered: qm,
                onStylesheetLoad: cm,
                stylesheetLoadTimeout: Xm,
                keepIframeSrcFn: jm,
                depth: Cm + 1,
                maxDepth: nm
              });
              Um && Km(mm, Um)
            }
          }), Qm);
          null == qm || qm(mm, Hm)
        }
        return Sm.type === am.Element && "link" === Sm.tagName && OH(Sm.attributes.rel) && function(Hm, Pm, am) {
          if (YH.has(Hm)) return;
          let qm;
          try {
            qm = Hm.sheet
          } catch (mm) {
            return
          }
          if (qm) return;
          const tm = new AbortController;
          let Zm = !1;
          const Jm = () => {
              if (!Zm) {
                Zm = !0;
                try {
                  (() => {
                    if (cm) {
                      const Hm = dU(mm, {
                        doc: Um,
                        mirror: dm,
                        blockClass: xm,
                        blockSelector: Am,
                        needsMask: om,
                        maskTextClass: Dm,
                        maskTextSelector: Bm,
                        skipChild: !1,
                        inlineStylesheet: Lm,
                        maskInputOptions: Fm,
                        maskTextFn: hm,
                        maskInputFn: bm,
                        maskAllElementAttributes: km,
                        maskAttributeFn: Rm,
                        slimDOMOptions: lm,
                        dataURLOptions: Im,
                        inlineImages: Nm,
                        recordCanvas: sm,
                        canvasMaskingConfigured: pm,
                        preserveWhiteSpace: zm,
                        onSerialize: Mm,
                        onIframeLoad: Km,
                        iframeLoadTimeout: Qm,
                        onStylesheetLoad: cm,
                        stylesheetLoadTimeout: Xm,
                        keepIframeSrcFn: jm,
                        depth: Cm,
                        maxDepth: nm
                      });
                      Hm && cm(mm, Hm)
                    }
                  })()
                } finally {
                  YH.delete(Hm), tm.abort()
                }
              }
            },
            um = setTimeout(Jm, am);
          tm.signal.addEventListener("abort", (() => clearTimeout(um)), {
            once: !0
          }), Hm.addEventListener("load", Jm, {
            signal: tm.signal,
            once: !0
          }), YH.set(Hm, tm)
        }(mm, 0, Xm), Sm
      }

      function xU(mm) {
        return !0 === mm || "all" === mm ? {
          script: !0,
          comment: !0,
          headFavicon: !0,
          headWhitespace: !0,
          headMetaSocial: !0,
          headMetaRobots: !0,
          headMetaHttpEquiv: !0,
          headMetaVerification: !0,
          headMetaAuthorship: "all" === mm,
          headMetaDescKeywords: "all" === mm,
          headTitleMutations: "all" === mm
        } : !1 === mm ? {} : mm
      }
      var AU = class mm {
        constructor() {
          AH(this, "parentElement", null), AH(this, "parentNode", null), AH(this, "ownerDocument", void 0), AH(this, "firstChild", null), AH(this, "lastChild", null), AH(this, "previousSibling", null), AH(this, "nextSibling", null), AH(this, "ELEMENT_NODE", 1), AH(this, "TEXT_NODE", 3), AH(this, "nodeType", void 0), AH(this, "nodeName", void 0), AH(this, "RRNodeType", void 0)
        }
        get childNodes() {
          const mm = [];
          let Hm = this.firstChild;
          for (; Hm;) mm.push(Hm), Hm = Hm.nextSibling;
          return mm
        }
        contains(Hm) {
          if (!(Hm instanceof mm)) return !1;
          if (Hm.ownerDocument !== this.ownerDocument) return !1;
          if (Hm === this) return !0;
          for (; Hm.parentNode;) {
            if (Hm.parentNode === this) return !0;
            Hm = Hm.parentNode
          }
          return !1
        }
        appendChild(mm) {
          throw new Error("RRDomException: Failed to execute 'appendChild' on 'RRNode': This RRNode type does not support this method.")
        }
        insertBefore(mm, Hm) {
          throw new Error("RRDomException: Failed to execute 'insertBefore' on 'RRNode': This RRNode type does not support this method.")
        }
        removeChild(mm) {
          throw new Error("RRDomException: Failed to execute 'removeChild' on 'RRNode': This RRNode type does not support this method.")
        }
        toString() {
          return "RRNode"
        }
      };

      function DU(mm, Hm) {
        let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : document;
        const dm = {
          capture: !0,
          passive: !0
        };
        return Um.addEventListener(mm, Hm, dm), () => BU(Um, mm, Hm, dm)
      }

      function BU(mm, Hm, Um, dm) {
        PU((() => {
          const xm = mm.removeEventListener;
          "function" == typeof xm && (void 0 !== dm ? xm.call(mm, Hm, Um, dm) : xm.call(mm, Hm, Um))
        }))
      }

      function PU(mm) {
        try {
          mm()
        } catch (mm) {
          if (!(mm instanceof DOMException && "SecurityError" === mm.name)) throw mm
        }
      }

      function LU(mm) {
        mm.forEach((mm => {
          if ("function" == typeof mm) try {
            mm()
          } catch (mm) {}
        }))
      }
      var FU = "Please stop import mirror directly. Instead of that,\r\nnow you can use replayer.getMirror() to access the mirror instance of a replayer,\r\nor you can use record.mirror to access the mirror instance during recording.",
        hU = {
          map: {},
          getId: () => (console.warn(FU), -1),
          getNode: () => (console.warn(FU), null),
          removeNodeFromMap() {
            console.warn(FU)
          },
          has: () => (console.warn(FU), !1),
          reset() {
            console.warn(FU)
          }
        };

      function bU(mm, Hm) {
        let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
          dm = null,
          xm = 0;
        return function() {
          for (var Am = arguments.length, Dm = new Array(Am), Bm = 0; Bm < Am; Bm++) Dm[Bm] = arguments[Bm];
          const Pm = Date.now();
          xm || !1 !== Um.leading || (xm = Pm);
          const Lm = Hm - (Pm - xm),
            Fm = this;
          0 >= Lm || Lm > Hm ? (dm && (clearTimeout(dm), dm = null), xm = Pm, mm.apply(Fm, Dm)) : dm || !1 === Um.trailing || (dm = setTimeout((() => {
            xm = !1 === Um.leading ? 0 : Date.now(), dm = null, mm.apply(Fm, Dm)
          }), Lm))
        }
      }

      function aU(mm, Hm, Um, dm) {
        let xm = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : window;
        const Am = xm.Object.getOwnPropertyDescriptor(mm, Hm),
          Dm = () => aU(mm, Hm, Am || {}, !0);
        if (dm) return xm.Object.defineProperty(mm, Hm, Um), Dm;
        const Bm = function(mm) {
          let Hm = "function" == typeof mm.setTimeout ? mm.setTimeout : void 0;
          try {
            var Um, dm;
            const xm = null === (Um = mm.Zone) || void 0 === Um || null === (dm = Um.__symbol__) || void 0 === dm ? void 0 : dm.call(Um, "setTimeout"),
              Am = xm ? mm[xm] : void 0;
            "function" == typeof Am && (Hm = Am)
          } catch (mm) {}
          if (!Hm) return () => {};
          const xm = Hm;
          return Hm => {
            try {
              xm.call(mm, Hm, 0)
            } catch (mm) {}
          }
        }(xm);
        return xm.Object.defineProperty(mm, Hm, {
          set(mm) {
            if (Bm((() => {
                try {
                  Um.set.call(this, mm)
                } catch (mm) {}
              })), Am && Am.set) {
              if (Am.get) try {
                Am.get.call(this)
              } catch (mm) {
                return
              }
              Am.set.call(this, mm)
            }
          }
        }), Dm
      }
      "undefined" != typeof window && window.Proxy && window.Reflect && (hU = new Proxy(hU, {
        get: (mm, Hm, Um) => ("map" === Hm && console.warn(FU), Reflect.get(mm, Hm, Um))
      }));
      var kU = Date.now;

      function RU(mm) {
        var Hm, Um, dm, xm;
        const Am = mm.document;
        return {
          left: Am.scrollingElement ? Am.scrollingElement.scrollLeft : void 0 !== mm.pageXOffset ? mm.pageXOffset : Am.documentElement.scrollLeft || (null == Am ? void 0 : Am.body) && (null === (Hm = tm.parentElement(Am.body)) || void 0 === Hm ? void 0 : Hm.scrollLeft) || (null == Am || null === (Um = Am.body) || void 0 === Um ? void 0 : Um.scrollLeft) || 0,
          top: Am.scrollingElement ? Am.scrollingElement.scrollTop : void 0 !== mm.pageYOffset ? mm.pageYOffset : (null == Am ? void 0 : Am.documentElement.scrollTop) || (null == Am ? void 0 : Am.body) && (null === (dm = tm.parentElement(Am.body)) || void 0 === dm ? void 0 : dm.scrollTop) || (null == Am || null === (xm = Am.body) || void 0 === xm ? void 0 : xm.scrollTop) || 0
        }
      }

      function lU() {
        return window.innerHeight || document.documentElement && document.documentElement.clientHeight || document.body && document.body.clientHeight
      }

      function IU() {
        return window.innerWidth || document.documentElement && document.documentElement.clientWidth || document.body && document.body.clientWidth
      }

      function NU(mm) {
        return mm ? mm.nodeType === mm.ELEMENT_NODE ? mm : tm.parentElement(mm) : null
      }

      function sU(mm, Hm, Um, dm) {
        if (!mm) return !1;
        const xm = NU(mm);
        if (!xm) return !1;
        try {
          if ("string" == typeof Hm) {
            if (xm.classList.contains(Hm)) return !0;
            if (dm && null !== xm.closest("." + Hm)) return !0
          } else if (fH(xm, Hm, dm)) return !0
        } catch (mm) {}
        if (Um) {
          if (xm.matches(Um)) return !0;
          if (dm && null !== xm.closest(Um)) return !0
        }
        return !1
      }

      function pU(mm, Hm, Um) {
        return !("TITLE" !== mm.tagName || !Um.headTitleMutations) || -2 === Hm.getId(mm)
      }

      function MU(mm, Hm) {
        if (BH(mm)) return !1;
        const Um = Hm.getId(mm);
        if (!Hm.has(Um)) return !0;
        const dm = tm.parentNode(mm);
        return (!dm || dm.nodeType !== mm.DOCUMENT_NODE) && (!dm || MU(dm, Hm))
      }

      function KU(mm) {
        return Boolean(mm.changedTouches)
      }

      function QU(mm, Hm) {
        return Boolean("IFRAME" === mm.nodeName && Hm.getMeta(mm))
      }

      function qU(mm, Hm) {
        return Boolean("LINK" === mm.nodeName && mm.nodeType === mm.ELEMENT_NODE && mm.getAttribute && "stylesheet" === mm.getAttribute("rel") && Hm.getMeta(mm))
      }

      function cU(mm) {
        return !!mm && (mm instanceof AU && "shadowRoot" in mm ? Boolean(mm.shadowRoot) : Boolean(tm.shadowRoot(mm)))
      }
      /[1-9][0-9]{12}/.test(Date.now().toString()) || (kU = () => (new Date).getTime());
      var vU = class {
        constructor() {
          AH(this, "id", 1), AH(this, "styleIDMap", new WeakMap), AH(this, "idStyleMap", new Map)
        }
        getId(mm) {
          var Hm;
          return null !== (Hm = this.styleIDMap.get(mm)) && void 0 !== Hm ? Hm : -1
        }
        has(mm) {
          return this.styleIDMap.has(mm)
        }
        add(mm, Hm) {
          if (this.has(mm)) return this.getId(mm);
          let Um;
          return Um = void 0 === Hm ? this.id++ : Hm, this.styleIDMap.set(mm, Um), this.idStyleMap.set(Um, mm), Um
        }
        getStyle(mm) {
          return this.idStyleMap.get(mm) || null
        }
        reset() {
          this.styleIDMap = new WeakMap, this.idStyleMap = new Map, this.id = 1
        }
        generateId() {
          return this.id++
        }
      };

      function XU(mm) {
        var Hm;
        let Um = null;
        return "getRootNode" in mm && (null === (Hm = tm.getRootNode(mm)) || void 0 === Hm ? void 0 : Hm.nodeType) === Node.DOCUMENT_FRAGMENT_NODE && tm.host(tm.getRootNode(mm)) && (Um = tm.host(tm.getRootNode(mm))), Um
      }

      function tU(mm) {
        const Hm = mm.ownerDocument;
        if (!Hm) return !1;
        if (tm.contains(Hm, mm)) return !0;
        const Um = tm.isConnected(mm);
        return "boolean" == typeof Um ? Um : function(mm) {
          const Hm = mm.ownerDocument;
          if (!Hm) return !1;
          const Um = function(mm) {
            let Hm, Um = mm;
            for (; Hm = XU(Um);) Um = Hm;
            return Um
          }(mm);
          return tm.contains(Hm, Um)
        }(mm)
      }

      function jU(mm) {
        return "__ln" in mm
      }
      var ZU, CU = class {
          constructor() {
            AH(this, "length", 0), AH(this, "head", null), AH(this, "tail", null)
          }
          get(mm) {
            if (mm >= this.length) throw new Error("Position outside of list range");
            let Hm = this.head;
            for (let Um = 0; mm > Um; Um++) Hm = (null == Hm ? void 0 : Hm.next) || null;
            return Hm
          }
          addNode(mm) {
            const Hm = {
              value: mm,
              previous: null,
              next: null
            };
            if (mm.__ln = Hm, mm.previousSibling && jU(mm.previousSibling)) {
              const Um = mm.previousSibling.__ln.next;
              Hm.next = Um, Hm.previous = mm.previousSibling.__ln, mm.previousSibling.__ln.next = Hm, Um && (Um.previous = Hm)
            } else if (mm.nextSibling && jU(mm.nextSibling) && mm.nextSibling.__ln.previous) {
              const Um = mm.nextSibling.__ln.previous;
              Hm.previous = Um, Hm.next = mm.nextSibling.__ln, mm.nextSibling.__ln.previous = Hm, Um && (Um.next = Hm)
            } else this.head && (this.head.previous = Hm), Hm.next = this.head, this.head = Hm;
            null === Hm.next && (this.tail = Hm), this.length++
          }
          removeNode(mm) {
            const Hm = mm.__ln;
            this.head && (Hm.previous ? (Hm.previous.next = Hm.next, Hm.next ? Hm.next.previous = Hm.previous : this.tail = Hm.previous) : (this.head = Hm.next, this.head ? this.head.previous = null : this.tail = null), mm.__ln && delete mm.__ln, this.length--)
          }
        },
        nU = (mm, Hm) => `${mm}@${Hm}`,
        oU = class {
          constructor() {
            AH(this, "frozen", !1), AH(this, "locked", !1), AH(this, "texts", []), AH(this, "attributes", []), AH(this, "attributeMap", new WeakMap), AH(this, "generatedAttributes", new WeakMap), AH(this, "removes", []), AH(this, "mapRemoves", new Set), AH(this, "movedMap", {}), AH(this, "addedSet", new Set), AH(this, "movedSet", new Set), AH(this, "droppedSet", new Set), AH(this, "removesSubTreeCache", new Set), AH(this, "mutationCb", void 0), AH(this, "blockClass", void 0), AH(this, "blockSelector", void 0), AH(this, "maskTextClass", void 0), AH(this, "maskTextSelector", void 0), AH(this, "inlineStylesheet", void 0), AH(this, "maskInputOptions", void 0), AH(this, "maskTextFn", void 0), AH(this, "maskInputFn", void 0), AH(this, "maskAllElementAttributes", void 0), AH(this, "maskAttributeFn", void 0), AH(this, "keepIframeSrcFn", void 0), AH(this, "recordCanvas", void 0), AH(this, "canvasMaskingConfigured", void 0), AH(this, "inlineImages", void 0), AH(this, "slimDOMOptions", void 0), AH(this, "dataURLOptions", void 0), AH(this, "doc", void 0), AH(this, "mirror", void 0), AH(this, "iframeManager", void 0), AH(this, "stylesheetManager", void 0), AH(this, "shadowDomManager", void 0), AH(this, "canvasManager", void 0), AH(this, "processedNodeManager", void 0), AH(this, "unattachedDoc", void 0), AH(this, "canvasManagerReleased", !1), AH(this, "processMutations", (mm => {
              mm.forEach(this.processMutation), this.emit()
            })), AH(this, "emit", (() => {
              if (this.frozen || this.locked) return;
              const mm = jm(),
                Hm = om();
              try {
                this.processBufferedMutations()
              } finally {
                Um = jm() - mm, dm = Hm, Jm > 0 || zm(Um, null != dm ? dm : Zm) || Um > Vm.slowestBatchMs && (Vm.slowestBatchMs = Um)
              }
              var Um, dm
            })), AH(this, "processBufferedMutations", (() => {
              const mm = [],
                Hm = new Set,
                Um = new CU,
                dm = mm => {
                  let Hm = mm,
                    Um = -2;
                  for (; - 2 === Um;) Hm = Hm && Hm.nextSibling, Um = Hm && this.mirror.getId(Hm);
                  return Um
                };
              let xm;
              const Am = Am => {
                var Dm;
                const Bm = tm.parentNode(Am);
                if (!Bm || !tU(Am) || "TEXTAREA" === Bm.tagName) return;
                if (this.isBlockedAtEmission(Bm)) return;
                const Pm = BH(Bm) ? this.mirror.getId(XU(Am)) : this.mirror.getId(Bm),
                  Lm = dm(Am);
                if (-1 === Pm || -1 === Lm) return Um.addNode(Am);
                null !== (Dm = xm) && void 0 !== Dm || (xm = {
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
                  onSerialize: mm => {
                    QU(mm, this.mirror) && this.iframeManager.addIframe(mm), qU(mm, this.mirror) && this.stylesheetManager.trackLinkElement(mm), cU(mm) && !sU(mm, this.blockClass, this.blockSelector, !0) && this.shadowDomManager.addShadowRoot(tm.shadowRoot(mm), this.doc)
                  },
                  onIframeLoad: (mm, Hm) => {
                    this.iframeManager.attachIframe(mm, Hm), this.shadowDomManager.observeAttachShadow(mm)
                  },
                  onIframeListenerRegistered: (mm, Hm) => {
                    this.iframeManager.registerLoadListenerDisposer(mm, Hm)
                  },
                  onStylesheetLoad: (mm, Hm) => {
                    this.stylesheetManager.attachLinkElement(mm, Hm)
                  }
                });
                const Fm = dU(Am, xm);
                Fm && (mm.push({
                  parentId: Pm,
                  nextId: Lm,
                  node: Fm
                }), Hm.add(Fm.id))
              };
              for (const Pm of this.mapRemoves) this.mapRemoves.delete(Pm), this.mirror.removeNodeFromMap(Pm);
              for (const Pm of this.movedSet) JU(this.removesSubTreeCache, Pm) && !this.movedSet.has(tm.parentNode(Pm)) || Am(Pm);
              for (const Pm of this.addedSet) uU(this.droppedSet, Pm) || JU(this.removesSubTreeCache, Pm) ? uU(this.movedSet, Pm) ? Am(Pm) : this.droppedSet.add(Pm) : Am(Pm);
              let Dm = null;
              for (; Um.length;) {
                let mm = null;
                if (Dm) {
                  const Hm = this.mirror.getId(tm.parentNode(Dm.value)),
                    Um = dm(Dm.value); - 1 !== Hm && -1 !== Um && (mm = Dm)
                }
                if (!mm) {
                  let Hm = Um.tail;
                  for (; Hm;) {
                    const Um = Hm;
                    if (Hm = Hm.previous, Um) {
                      const Hm = this.mirror.getId(tm.parentNode(Um.value));
                      if (-1 === dm(Um.value)) continue;
                      if (-1 !== Hm) {
                        mm = Um;
                        break
                      } {
                        const Hm = tm.parentNode(Um.value);
                        if (Hm && Hm.nodeType === Node.DOCUMENT_FRAGMENT_NODE) {
                          const dm = tm.host(Hm);
                          if (-1 !== this.mirror.getId(dm)) {
                            mm = Um;
                            break
                          }
                        }
                      }
                    }
                  }
                }
                if (!mm) {
                  for (; Um.head;) Um.removeNode(Um.head.value);
                  break
                }
                Dm = mm.previous, Um.removeNode(mm.value), Am(mm.value)
              }
              const Bm = {
                texts: this.texts.filter((mm => !this.isBlockedAtEmission(mm.node))).map((mm => {
                  const Hm = mm.node,
                    Um = tm.parentNode(Hm);
                  return Um && "TEXTAREA" === Um.tagName && this.genTextAreaValueMutation(Um), {
                    id: this.mirror.getId(Hm),
                    value: mm.value
                  }
                })).filter((mm => !Hm.has(mm.id))).filter((mm => this.mirror.has(mm.id))),
                attributes: this.attributes.filter((mm => !this.isBlockedAtEmission(mm.node))).map((mm => {
                  const {
                    attributes: Hm
                  } = mm;
                  if (!this.maskAllElementAttributes && !this.maskAttributeFn && "string" == typeof Hm.style) {
                    const Um = JSON.stringify(mm.styleDiff),
                      dm = JSON.stringify(mm._unchangedStyles);
                    Hm.style.length > Um.length && (Um + dm).split("var(").length === Hm.style.split("var(").length && (Hm.style = mm.styleDiff)
                  }
                  if (this.maskAllElementAttributes || this.maskAttributeFn)
                    for (const [dm, xm] of Object.entries(Hm))
                      if ("string" == typeof xm || null === xm) {
                        var Um;
                        Hm[dm] = QH({
                          element: mm.node,
                          name: dm,
                          value: xm,
                          maskAllElementAttributes: this.maskAllElementAttributes,
                          maskAttributeFn: this.maskAttributeFn,
                          isGenerated: null === (Um = this.generatedAttributes.get(mm.node)) || void 0 === Um ? void 0 : Um.has(dm)
                        })
                      } return {
                    id: this.mirror.getId(mm.node),
                    attributes: Hm
                  }
                })).filter((mm => !Hm.has(mm.id))).filter((mm => this.mirror.has(mm.id))),
                removes: this.removes,
                adds: mm
              };
              this.texts = [], this.attributes = [], this.attributeMap = new WeakMap, this.generatedAttributes = new WeakMap, this.removes = [], this.addedSet = new Set, this.movedSet = new Set, this.droppedSet = new Set, this.removesSubTreeCache = new Set, this.movedMap = {}, (Bm.texts.length || Bm.attributes.length || Bm.removes.length || Bm.adds.length) && this.mutationCb(Bm)
            })), AH(this, "bufferBelongsToIframe", (mm => this.doc === mm.contentDocument)), AH(this, "genTextAreaValueMutation", (mm => {
              let Hm = this.attributeMap.get(mm);
              Hm || (Hm = {
                node: mm,
                attributes: {},
                styleDiff: {},
                _unchangedStyles: {}
              }, this.attributes.push(Hm), this.attributeMap.set(mm, Hm));
              const Um = Array.from(tm.childNodes(mm), (mm => tm.textContent(mm) || "")).join("");
              Hm.attributes.value = pH({
                element: mm,
                maskInputOptions: this.maskInputOptions,
                tagName: mm.tagName,
                type: cH(mm),
                value: Um,
                maskInputFn: this.maskInputFn
              })
            })), AH(this, "processMutation", (mm => {
              if (!pU(mm.target, this.mirror, this.slimDOMOptions)) switch (mm.type) {
                case "characterData": {
                  const Hm = tm.textContent(mm.target);
                  sU(mm.target, this.blockClass, this.blockSelector, !1) || Hm === mm.oldValue || this.texts.push({
                    value: GH(mm.target, this.maskTextClass, this.maskTextSelector, !0) && Hm ? this.maskTextFn ? this.maskTextFn(Hm, NU(mm.target)) : Hm.replace(/[\S]/g, "*") : Hm,
                    node: mm.target
                  });
                  break
                }
                case "attributes": {
                  var Hm;
                  const dm = mm.target,
                    xm = MH(dm.tagName),
                    Am = mm.attributeName,
                    Dm = null !== (Hm = mm.attributeNamespace) && void 0 !== Hm ? Hm : null;
                  let Bm = function(mm, Hm, Um) {
                      if (!Um) return Hm;
                      const dm = mm.getAttributeNodeNS(Um, Hm);
                      if (dm) return dm.name;
                      if ("http://www.w3.org/1999/xlink" === Um) return `xlink:${Hm}`;
                      if ("http://www.w3.org/XML/1998/namespace" === Um) return `xml:${Hm}`;
                      if ("http://www.w3.org/2000/xmlns/" === Um) return "xmlns" === Hm ? Hm : `xmlns:${Hm}`;
                      const xm = mm.lookupPrefix(Um);
                      return xm ? `${xm}:${Hm}` : Hm
                    }(dm, Am, Dm),
                    Pm = Dm ? dm.getAttributeNS(Dm, Am) : mm.target.getAttribute(Am);
                  if ("value" === Bm) {
                    const mm = dm,
                      Hm = cH(mm);
                    Pm = pH({
                      element: mm,
                      maskInputOptions: this.maskInputOptions,
                      tagName: dm.tagName,
                      type: Hm,
                      value: Pm,
                      maskInputFn: this.maskInputFn
                    })
                  }
                  if (sU(mm.target, this.blockClass, this.blockSelector, !1) || Pm === mm.oldValue) return;
                  let Lm = this.attributeMap.get(mm.target);
                  const Fm = "iframe" === xm && "src" === Bm;
                  if (Fm && !this.keepIframeSrcFn(Pm) && dm.contentDocument) return;
                  if ("type" === Bm && "input" === xm && "password" === (mm.oldValue || "").toLowerCase() && dm.setAttribute("data-rr-is-password", "true"), !WH(xm, Bm)) {
                    var Um;
                    Lm || (Lm = {
                      node: mm.target,
                      attributes: {},
                      styleDiff: {},
                      _unchangedStyles: {}
                    }, this.attributes.push(Lm), this.attributeMap.set(mm.target, Lm));
                    const Hm = VH(this.doc, xm, MH(Bm), Pm, dm, this.dataURLOptions);
                    if (Fm && !this.keepIframeSrcFn(Pm) && (Bm = "rr_src"), Lm.attributes[Bm] = Hm, null === (Um = this.generatedAttributes.get(mm.target)) || void 0 === Um || Um.delete(Bm), "style" === Bm) {
                      if (!this.unattachedDoc) try {
                        this.unattachedDoc = document.implementation.createHTMLDocument()
                      } catch (mm) {
                        this.unattachedDoc = this.doc
                      }
                      const Hm = this.unattachedDoc.createElement("span"),
                        Um = dm.style;
                      mm.oldValue && (Hm.style.cssText = mm.oldValue);
                      for (const mm of Array.from(Um)) {
                        const dm = Um.getPropertyValue(mm),
                          xm = Um.getPropertyPriority(mm);
                        dm !== Hm.style.getPropertyValue(mm) || xm !== Hm.style.getPropertyPriority(mm) ? Lm.styleDiff[mm] = "" === xm ? dm : [dm, xm] : Lm._unchangedStyles[mm] = [dm, xm]
                      }
                      for (const mm of Array.from(Hm.style)) "" === Um.getPropertyValue(mm) && (Lm.styleDiff[mm] = !1)
                    } else if ("open" === Bm && "dialog" === xm) {
                      Lm.attributes.rr_open_mode = dm.matches("dialog:modal") ? "modal" : "non-modal";
                      let Hm = this.generatedAttributes.get(mm.target);
                      Hm || (Hm = new Set, this.generatedAttributes.set(mm.target, Hm)), Hm.add("rr_open_mode")
                    }
                  }
                  break
                }
                case "childList":
                  if (sU(mm.target, this.blockClass, this.blockSelector, !0)) return;
                  if ("TEXTAREA" === mm.target.tagName) return void this.genTextAreaValueMutation(mm.target);
                  mm.addedNodes.forEach((Hm => this.genAdds(Hm, mm.target))), mm.removedNodes.forEach((Hm => {
                    const Um = this.mirror.getId(Hm),
                      dm = BH(mm.target) ? this.mirror.getId(tm.host(mm.target)) : this.mirror.getId(mm.target);
                    sU(mm.target, this.blockClass, this.blockSelector, !1) || pU(Hm, this.mirror, this.slimDOMOptions) || ! function(mm, Hm) {
                      return -1 !== Hm.getId(mm)
                    }(Hm, this.mirror) || (this.addedSet.has(Hm) ? (zU(this.addedSet, Hm), this.droppedSet.add(Hm)) : this.addedSet.has(mm.target) && -1 === Um || MU(mm.target, this.mirror) || (this.movedSet.has(Hm) && this.movedMap[nU(Um, dm)] ? zU(this.movedSet, Hm) : (this.removes.push({
                      parentId: dm,
                      id: Um,
                      isShadow: !(!BH(mm.target) || !PH(mm.target)) || void 0
                    }), function(mm, Hm) {
                      const Um = [mm];
                      for (; Um.length;) {
                        const mm = Um.pop();
                        Hm.has(mm) || (Hm.add(mm), tm.childNodes(mm).forEach((mm => Um.push(mm))))
                      }
                    }(Hm, this.removesSubTreeCache))), this.mapRemoves.add(Hm))
                  }))
              }
            })), AH(this, "genAdds", ((mm, Hm) => {
              if (!this.processedNodeManager.inOtherBuffer(mm, this)) {
                if (this.addedSet.has(mm)) return this.addedSet.delete(mm), void this.addedSet.add(mm);
                if (!this.movedSet.has(mm)) {
                  if (this.mirror.hasNode(mm)) {
                    if (pU(mm, this.mirror, this.slimDOMOptions)) return;
                    this.movedSet.add(mm);
                    let Um = null;
                    Hm && this.mirror.hasNode(Hm) && (Um = this.mirror.getId(Hm)), Um && -1 !== Um && (this.movedMap[nU(this.mirror.getId(mm), Um)] = !0)
                  } else this.addedSet.add(mm), this.droppedSet.delete(mm);
                  if (!sU(mm, this.blockClass, this.blockSelector, !1)) {
                    if (mm.nodeType === mm.TEXT_NODE) return;
                    const Hm = tm.childNodes(mm);
                    for (let mm = 0, Um = Hm.length; Um > mm; mm++) {
                      const Um = Hm[mm];
                      Um && this.genAdds(Um)
                    }
                    if (cU(mm)) {
                      const Hm = tm.childNodes(tm.shadowRoot(mm));
                      for (let Um = 0, dm = Hm.length; dm > Um; Um++) {
                        const dm = Hm[Um];
                        dm && (this.processedNodeManager.add(dm, this), this.genAdds(dm, mm))
                      }
                    }
                  }
                }
              }
            }))
          }
          init(mm) {
            ["mutationCb", "blockClass", "blockSelector", "maskTextClass", "maskTextSelector", "inlineStylesheet", "maskInputOptions", "maskTextFn", "maskInputFn", "maskAllElementAttributes", "maskAttributeFn", "keepIframeSrcFn", "recordCanvas", "canvasMaskingConfigured", "inlineImages", "slimDOMOptions", "dataURLOptions", "doc", "mirror", "iframeManager", "stylesheetManager", "shadowDomManager", "canvasManager", "processedNodeManager"].forEach((Hm => {
              this[Hm] = mm[Hm]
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
            for (const mm of this.mapRemoves) this.mapRemoves.delete(mm), this.mirror.removeNodeFromMap(mm)
          }
          isBlockedAtEmission(mm) {
            const Hm = this.blockClass,
              Um = Hm && "string" != typeof Hm && (Hm.global || Hm.sticky) ? new RegExp(Hm) : null;
            for (; mm;) {
              if (Um && (Um.lastIndex = 0), sU(mm, Um || Hm, this.blockSelector, !0)) return !0;
              const dm = "getRootNode" in mm ? tm.getRootNode(mm) : null;
              mm = (null == dm ? void 0 : dm.nodeType) === Node.DOCUMENT_FRAGMENT_NODE ? tm.host(dm) : null
            }
            return !1
          }
        };

      function zU(mm, Hm) {
        const Um = [Hm];
        for (; Um.length;) {
          const Hm = Um.pop();
          if (mm.delete(Hm), Hm.nodeType === Hm.TEXT_NODE) continue;
          const dm = tm.childNodes(Hm);
          for (let mm = 0, xm = dm.length; xm > mm; mm++) {
            const Hm = dm[mm];
            Hm && Um.push(Hm)
          }
        }
      }

      function JU(mm, Hm, Um) {
        return 0 !== mm.size && function(mm, Hm) {
          const Um = tm.parentNode(Hm);
          return !!Um && mm.has(Um)
        }(mm, Hm)
      }

      function uU(mm, Hm) {
        if (0 === mm.size) return !1;
        let Um = tm.parentNode(Hm);
        for (; Um;) {
          if (mm.has(Um)) return !0;
          Um = tm.parentNode(Um)
        }
        return !1
      }
      var TU = function(mm) {
          let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "rrweb";
          return ZU ? function() {
            try {
              return mm(...arguments)
            } catch (mm) {
              if (ZU && !0 === ZU(mm, Hm)) return;
              throw mm
            }
          } : mm
        },
        eU = [];

      function SU(mm) {
        try {
          if ("composedPath" in mm) {
            const Hm = mm.composedPath();
            if (Hm.length) return Hm[0]
          } else if ("path" in mm && mm.path.length) return mm.path[0]
        } catch (mm) {}
        return mm && mm.target
      }

      function rU(mm, Hm) {
        const Um = new oU;
        let dm;
        Um.init(mm);
        try {
          dm = new(cm())(TU(Um.processMutations.bind(Um)));
          const xm = {
            attributes: !0,
            attributeOldValue: !0,
            characterData: !0,
            characterDataOldValue: !0,
            childList: !0,
            subtree: !0
          };
          return mm.attributeFilter && mm.attributeFilter.length > 0 && (xm.attributeFilter = mm.attributeFilter), dm.observe(Hm, xm), eU.push(Um), {
            observer: dm,
            buffer: Um
          }
        } catch (mm) {
          try {
            null == dm || dm.disconnect(), Um.destroy(), Um.reset()
          } catch (mm) {}
          throw mm
        }
      }

      function gU(mm) {
        let {
          scrollCb: Hm,
          doc: Um,
          mirror: dm,
          blockClass: xm,
          blockSelector: Am,
          sampling: Dm
        } = mm;
        const Bm = new Map,
          Pm = mm => {
            const Dm = SU(mm);
            if (!Dm || sU(Dm, xm, Am, !0)) return;
            const Pm = dm.getId(Dm);
            let Lm, Fm;
            if (Dm === Um && Um.defaultView) {
              const mm = RU(Um.defaultView);
              Lm = mm.left, Fm = mm.top
            } else Lm = Dm.scrollLeft, Fm = Dm.scrollTop;
            const hm = `${Lm},${Fm}`;
            Bm.get(Pm) !== hm && (Bm.set(Pm, hm), Hm({
              id: Pm,
              x: Lm,
              y: Fm
            }))
          },
          Lm = [DU("scroll", TU(bU(TU((mm => Pm(mm))), Dm.scroll || 100)), Um)];
        return "onscrollend" in Um && Lm.push(DU("scrollend", TU(Pm), Um)), () => Lm.forEach((mm => mm()))
      }

      function yU(mm, Hm) {
        for (let Um = eU.length - 1; Um >= 0; Um--) {
          const dm = eU[Um];
          if (!dm) continue;
          let xm = dm.bufferBelongsToIframe(mm);
          !xm && Hm && Hm.has(dm.bufferDoc()) && (xm = !0), xm && (dm.reset(), eU.splice(Um, 1))
        }
      }
      var EU = ["INPUT", "TEXTAREA", "SELECT"],
        VU = new WeakMap;

      function WU(mm) {
        return function mm(Hm, Um) {
          if (YU("CSSGroupingRule") && Hm.parentRule instanceof CSSGroupingRule || YU("CSSMediaRule") && Hm.parentRule instanceof CSSMediaRule || YU("CSSSupportsRule") && Hm.parentRule instanceof CSSSupportsRule || YU("CSSConditionRule") && Hm.parentRule instanceof CSSConditionRule) {
            const dm = Array.from(Hm.parentRule.cssRules).indexOf(Hm);
            return Um.unshift(dm), mm(Hm.parentRule, Um)
          }
          if (Hm.parentStyleSheet) {
            const mm = Array.from(Hm.parentStyleSheet.cssRules).indexOf(Hm);
            Um.unshift(mm)
          }
          return Um
        }(mm, [])
      }

      function OU(mm, Hm, Um) {
        let dm, xm;
        return mm ? (mm.ownerNode ? dm = Hm.getId(mm.ownerNode) : xm = Um.getId(mm), {
          styleId: xm,
          id: dm
        }) : {}
      }

      function fU(mm, Hm) {
        let {
          mirror: Um,
          stylesheetManager: dm
        } = mm;
        var xm, Am;
        let Dm = null;
        Dm = Um.getId("#document" === Hm.nodeName ? Hm : tm.host(Hm));
        const Bm = "#document" === Hm.nodeName ? null === (xm = Hm.defaultView) || void 0 === xm ? void 0 : xm.Document : null === (Am = Hm.ownerDocument) || void 0 === Am || null === (Am = Am.defaultView) || void 0 === Am ? void 0 : Am.ShadowRoot,
          Pm = (null == Bm ? void 0 : Bm.prototype) ? Object.getOwnPropertyDescriptor(null == Bm ? void 0 : Bm.prototype, "adoptedStyleSheets") : void 0;
        return null !== Dm && -1 !== Dm && Bm && Pm ? (Object.defineProperty(Hm, "adoptedStyleSheets", {
          configurable: Pm.configurable,
          enumerable: Pm.enumerable,
          get() {
            var mm;
            return null === (mm = Pm.get) || void 0 === mm ? void 0 : mm.call(this)
          },
          set(mm) {
            let Hm;
            try {
              var Um;
              Hm = null === (Um = Pm.set) || void 0 === Um ? void 0 : Um.call(this, mm)
            } catch (mm) {
              if (mm && "object" == typeof mm && "NotAllowedError" === mm.name) return;
              throw mm
            }
            if (null !== Dm && -1 !== Dm) try {
              dm.adoptStyleSheets(mm, Dm)
            } catch (mm) {}
            return Hm
          }
        }), TU((() => {
          Object.defineProperty(Hm, "adoptedStyleSheets", {
            configurable: Pm.configurable,
            enumerable: Pm.enumerable,
            get: Pm.get,
            set: Pm.set
          })
        }))) : () => {}
      }
      var GU = new Set;

      function wU(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const Um = mm.doc.defaultView;
        if (!Um) return () => {};
        let xm, Am;
        ! function(mm, Hm) {
          const {
            mutationCb: Um,
            mousemoveCb: dm,
            mouseInteractionCb: xm,
            scrollCb: Am,
            viewportResizeCb: Dm,
            inputCb: Bm,
            mediaInteractionCb: Pm,
            styleSheetRuleCb: Lm,
            styleDeclarationCb: Fm,
            canvasMutationCb: hm,
            fontCb: bm,
            selectionCb: am,
            customElementCb: km
          } = mm;
          mm.mutationCb = function() {
            Hm.mutation && Hm.mutation(...arguments), Um(...arguments)
          }, mm.mousemoveCb = function() {
            Hm.mousemove && Hm.mousemove(...arguments), dm(...arguments)
          }, mm.mouseInteractionCb = function() {
            Hm.mouseInteraction && Hm.mouseInteraction(...arguments), xm(...arguments)
          }, mm.scrollCb = function() {
            Hm.scroll && Hm.scroll(...arguments), Am(...arguments)
          }, mm.viewportResizeCb = function() {
            Hm.viewportResize && Hm.viewportResize(...arguments), Dm(...arguments)
          }, mm.inputCb = function() {
            Hm.input && Hm.input(...arguments), Bm(...arguments)
          }, mm.mediaInteractionCb = function() {
            Hm.mediaInteaction && Hm.mediaInteaction(...arguments), Pm(...arguments)
          }, mm.styleSheetRuleCb = function() {
            Hm.styleSheetRule && Hm.styleSheetRule(...arguments), Lm(...arguments)
          }, mm.styleDeclarationCb = function() {
            Hm.styleDeclaration && Hm.styleDeclaration(...arguments), Fm(...arguments)
          }, mm.canvasMutationCb = function() {
            Hm.canvasMutation && Hm.canvasMutation(...arguments), hm(...arguments)
          }, mm.fontCb = function() {
            Hm.font && Hm.font(...arguments), bm(...arguments)
          }, mm.selectionCb = function() {
            Hm.selection && Hm.selection(...arguments), am(...arguments)
          }, mm.customElementCb = function() {
            Hm.customElement && Hm.customElement(...arguments), km(...arguments)
          }
        }(mm, Hm);
        const Dm = [],
          Bm = TU((() => {
            try {
              if (Am) try {
                Am.destroy(), Am.reset()
              } finally {
                const mm = eU.indexOf(Am); - 1 !== mm && eU.splice(mm, 1)
              }
              mm.shadowDomManager.resetForDoc(mm.doc), null == xm || xm.disconnect()
            } finally {
              LU(Dm)
            }
          })),
          hm = (mm, Hm) => {
            const Um = TU((() => {
              try {
                return Hm()
              } catch (Hm) {
                throw GU.add(mm), Hm
              }
            }))();
            "function" == typeof Um && Dm.push(Um)
          };
        try {
          if (mm.recordDOM && hm("mutation", (() => {
              const Hm = rU(mm, mm.doc);
              xm = Hm.observer, Am = Hm.buffer
            })), hm("move", (() => function(mm) {
              let {
                mousemoveCb: Hm,
                sampling: Um,
                doc: dm,
                mirror: xm
              } = mm;
              if (!1 === Um.mousemove) return () => {};
              const Am = "number" == typeof Um.mousemove ? Um.mousemove : 50,
                Dm = "number" == typeof Um.mousemoveCallback ? Um.mousemoveCallback : 500;
              let Bm, Lm = [];
              const Fm = bU(TU((mm => {
                  const Um = Date.now() - Bm;
                  Hm(Lm.map((mm => (mm.timeOffset -= Um, mm))), mm), Lm = [], Bm = null
                })), Dm),
                hm = TU(bU(TU((mm => {
                  const Hm = SU(mm),
                    {
                      clientX: Um,
                      clientY: dm
                    } = KU(mm) ? mm.changedTouches[0] : mm;
                  Bm || (Bm = kU()), Lm.push({
                    x: Um,
                    y: dm,
                    id: xm.getId(Hm),
                    timeOffset: kU() - Bm
                  }), Fm("undefined" != typeof DragEvent && mm instanceof DragEvent ? Pm.Drag : mm instanceof MouseEvent ? Pm.MouseMove : Pm.TouchMove)
                })), Am, {
                  trailing: !1
                })),
                bm = [DU("mousemove", hm, dm), DU("touchmove", hm, dm), DU("drag", hm, dm)];
              return TU((() => {
                bm.forEach((mm => mm()))
              }))
            }(mm))), hm("mouseInteraction", (() => function(mm) {
              let {
                mouseInteractionCb: Hm,
                doc: Um,
                mirror: xm,
                blockClass: Am,
                blockSelector: Dm,
                sampling: Bm
              } = mm;
              if (!1 === Bm.mouseInteraction) return () => {};
              const Pm = !0 === Bm.mouseInteraction || void 0 === Bm.mouseInteraction ? {} : Bm.mouseInteraction,
                hm = [];
              let bm = null;
              return Object.keys(Lm).filter((mm => Number.isNaN(Number(mm)) && !mm.endsWith("_Departed") && !1 !== Pm[mm])).forEach((mm => {
                let Bm = MH(mm);
                const Pm = (mm => Um => {
                  const Bm = SU(Um);
                  if (sU(Bm, Am, Dm, !0)) return;
                  let Pm = null,
                    hm = mm;
                  if ("pointerType" in Um) {
                    switch (Um.pointerType) {
                      case "mouse":
                        Pm = Fm.Mouse;
                        break;
                      case "touch":
                        Pm = Fm.Touch;
                        break;
                      case "pen":
                        Pm = Fm.Pen
                    }
                    Pm === Fm.Touch && (Lm[mm] === Lm.MouseDown ? hm = "TouchStart" : Lm[mm] === Lm.MouseUp && (hm = "TouchEnd"))
                  } else KU(Um) && (Pm = Fm.Touch);
                  null !== Pm ? (bm = Pm, (hm.startsWith("Touch") && Pm === Fm.Touch || hm.startsWith("Mouse") && Pm === Fm.Mouse) && (Pm = null)) : Lm[mm] === Lm.Click && (Pm = bm, bm = null);
                  const am = KU(Um) ? Um.changedTouches[0] : Um;
                  if (!am) return;
                  const km = xm.getId(Bm),
                    {
                      clientX: Rm,
                      clientY: lm
                    } = am;
                  TU(Hm)(dm({
                    type: Lm[hm],
                    id: km,
                    x: Rm,
                    y: lm
                  }, null !== Pm && {
                    pointerType: Pm
                  }))
                })(mm);
                if (window.PointerEvent) switch (Lm[mm]) {
                  case Lm.MouseDown:
                  case Lm.MouseUp:
                    Bm = Bm.replace("mouse", "pointer");
                    break;
                  case Lm.TouchStart:
                  case Lm.TouchEnd:
                    return
                }
                hm.push(DU(Bm, Pm, Um))
              })), TU((() => {
                hm.forEach((mm => mm()))
              }))
            }(mm))), hm("scroll", (() => gU(mm))), hm("viewportResize", (() => function(mm, Hm) {
              let {
                viewportResizeCb: Um
              } = mm, {
                win: dm
              } = Hm, xm = -1, Am = -1;
              return DU("resize", TU(bU(TU((() => {
                const mm = lU(),
                  Hm = IU();
                xm === mm && Am === Hm || (Um({
                  width: Number(Hm),
                  height: Number(mm)
                }), xm = mm, Am = Hm)
              })), 200)), dm)
            }(mm, {
              win: Um
            }))), hm("input", (() => function(mm) {
              let {
                inputCb: Hm,
                doc: Um,
                mirror: xm,
                blockClass: Am,
                blockSelector: Dm,
                ignoreClass: Bm,
                ignoreSelector: Pm,
                maskInputOptions: Lm,
                maskInputFn: Fm,
                sampling: hm,
                userTriggeredOnInput: bm
              } = mm;

              function am(mm) {
                let Hm = SU(mm);
                const dm = mm.isTrusted,
                  xm = Um.defaultView;
                if (Hm && xm && !(Hm instanceof xm.HTMLElement)) return;
                const hm = Hm && Hm.tagName;
                if (Hm && "OPTION" === hm && (Hm = tm.parentElement(Hm)), !Hm || !hm || 0 > EU.indexOf(hm) || sU(Hm, Am, Dm, !0)) return;
                if (Hm.classList.contains(Bm) || Pm && Hm.matches(Pm)) return;
                let am = Hm.value,
                  Rm = !1;
                const lm = cH(Hm) || "";
                "radio" === lm || "checkbox" === lm ? Rm = Hm.checked : (Lm[hm.toLowerCase()] || Lm[lm]) && (am = pH({
                  element: Hm,
                  maskInputOptions: Lm,
                  tagName: hm,
                  type: lm,
                  value: am,
                  maskInputFn: Fm
                })), km(Hm, bm ? {
                  text: am,
                  isChecked: Rm,
                  userTriggered: dm
                } : {
                  text: am,
                  isChecked: Rm
                });
                const Im = Hm.name;
                "radio" === lm && Im && Rm && Um.querySelectorAll(`input[type="radio"][name="${Im}"]`).forEach((mm => {
                  if (mm !== Hm) {
                    const Hm = mm.value;
                    km(mm, bm ? {
                      text: Hm,
                      isChecked: !Rm,
                      userTriggered: !1
                    } : {
                      text: Hm,
                      isChecked: !Rm
                    })
                  }
                }))
              }

              function km(mm, Um) {
                const Am = VU.get(mm);
                if (!Am || Am.text !== Um.text || Am.isChecked !== Um.isChecked) {
                  VU.set(mm, Um);
                  const Am = xm.getId(mm);
                  TU(Hm)(dm(dm({}, Um), {}, {
                    id: Am
                  }))
                }
              }
              const Rm = ("last" === hm.input ? ["change"] : ["input", "change"]).map((mm => DU(mm, TU(am), Um))),
                lm = Um.defaultView;
              if (!lm) return () => {
                Rm.forEach((mm => mm()))
              };
              const Im = lm.Object.getOwnPropertyDescriptor(lm.HTMLInputElement.prototype, "value");
              return Im && Im.set && Rm.push(...[
                [lm.HTMLInputElement.prototype, "value"],
                [lm.HTMLInputElement.prototype, "checked"],
                [lm.HTMLSelectElement.prototype, "value"],
                [lm.HTMLTextAreaElement.prototype, "value"],
                [lm.HTMLSelectElement.prototype, "selectedIndex"],
                [lm.HTMLOptionElement.prototype, "selected"]
              ].map((mm => aU(mm[0], mm[1], {
                set() {
                  TU(am)({
                    target: this,
                    isTrusted: !1
                  })
                }
              }, !1, lm)))), TU((() => {
                LU(Rm)
              }))
            }(mm))), hm("mediaInteraction", (() => function(mm) {
              let {
                mediaInteractionCb: Hm,
                blockClass: Um,
                blockSelector: dm,
                mirror: xm,
                sampling: Am,
                doc: Dm
              } = mm;
              const Bm = TU((mm => bU(TU((Am => {
                  const Dm = SU(Am);
                  if (!Dm || sU(Dm, Um, dm, !0)) return;
                  const {
                    currentTime: Bm,
                    volume: Pm,
                    muted: Lm,
                    playbackRate: Fm,
                    loop: hm
                  } = Dm;
                  Hm({
                    type: mm,
                    id: xm.getId(Dm),
                    currentTime: Bm,
                    volume: Pm,
                    muted: Lm,
                    playbackRate: Fm,
                    loop: hm
                  })
                })), Am.media || 500))),
                Pm = [DU("play", Bm(bm.Play), Dm), DU("pause", Bm(bm.Pause), Dm), DU("seeked", Bm(bm.Seeked), Dm), DU("volumechange", Bm(bm.VolumeChange), Dm), DU("ratechange", Bm(bm.RateChange), Dm)];
              return TU((() => {
                Pm.forEach((mm => mm()))
              }))
            }(mm))), mm.recordDOM) {
            const Hm = function(mm) {
              const Hm = new Map,
                Um = new Set;
              let dm = !0;
              const xm = mm => {
                  if (dm) try {
                    mm()
                  } catch (mm) {}
                },
                Am = mm => {
                  var Um;
                  const dm = Hm.get(mm);
                  if (dm) {
                    for (; null === (Um = dm[0]) || void 0 === Um ? void 0 : Um.ready;) {
                      const mm = dm.shift();
                      (null == mm ? void 0 : mm.emit) && xm(mm.emit)
                    }
                    0 === dm.length && Hm.delete(mm)
                  }
                };
              return {
                queueMutation(mm, Um) {
                  if (!mm) return void xm(Um);
                  const dm = Hm.get(mm);
                  dm ? (dm.push({
                    emit: Um,
                    ready: !0
                  }), Am(mm)) : xm(Um)
                },
                queuePendingMutation(Dm, Bm, Pm) {
                  if (!dm) return () => {};
                  let Lm = Hm.get(Dm);
                  Lm || (Lm = [], Hm.set(Dm, Lm));
                  const Fm = {
                    emit: Bm,
                    ready: !1
                  };
                  Lm.push(Fm);
                  let hm, bm = !1,
                    am = !1;
                  const km = () => {
                    bm || am || (bm = !0, void 0 !== hm && Um.delete(hm), Fm.ready = !0, Fm.emit = void 0, Am(Dm))
                  };
                  try {
                    hm = mm.setTimeout(km, 5e3), bm || am ? mm.clearTimeout(hm) : Um.add(hm)
                  } catch (mm) {
                    km()
                  }
                  return Hm => {
                    !am && dm && (am = !0, void 0 !== hm && (mm.clearTimeout(hm), Um.delete(hm)), bm ? Hm && xm(Pm) : (Fm.ready = !0, Hm || (Fm.emit = void 0), Am(Dm)))
                  }
                },
                reset() {
                  dm = !1, Um.forEach((Hm => mm.clearTimeout(Hm))), Um.clear(), Hm.clear()
                }
              }
            }(Um);
            Dm.push(Hm.reset), hm("styleSheet", (() => function(mm, Hm) {
              let {
                styleSheetRuleCb: Um,
                mirror: dm,
                stylesheetManager: xm
              } = mm, {
                win: Am,
                mutationQueue: Dm
              } = Hm;
              if (!Am.CSSStyleSheet || !Am.CSSStyleSheet.prototype) return () => {};
              const Bm = Am.CSSStyleSheet.prototype.insertRule;
              Am.CSSStyleSheet.prototype.insertRule = new Proxy(Bm, {
                apply: TU(((mm, Hm, Am) => {
                  const [Bm] = Am, Pm = mm.apply(Hm, Am);
                  xm.onCssomSheetMutation(Hm);
                  const {
                    id: Lm,
                    styleId: Fm
                  } = OU(Hm, dm, xm.styleMirror);
                  return (Lm && -1 !== Lm || Fm && -1 !== Fm) && Dm.queueMutation(Hm, (() => Um({
                    id: Lm,
                    styleId: Fm,
                    adds: [{
                      rule: Bm,
                      index: Pm
                    }]
                  }))), Pm
                }), "host")
              }), Am.CSSStyleSheet.prototype.addRule = function(mm, Hm) {
                let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.cssRules.length;
                return Am.CSSStyleSheet.prototype.insertRule.apply(this, [`${mm} { ${Hm} }`, Um])
              };
              const Pm = Am.CSSStyleSheet.prototype.deleteRule;
              let Lm, Fm;
              Am.CSSStyleSheet.prototype.deleteRule = new Proxy(Pm, {
                apply: TU(((mm, Hm, Am) => {
                  const [Bm] = Am, Pm = mm.apply(Hm, Am);
                  xm.onCssomSheetMutation(Hm);
                  const {
                    id: Lm,
                    styleId: Fm
                  } = OU(Hm, dm, xm.styleMirror);
                  return (Lm && -1 !== Lm || Fm && -1 !== Fm) && Dm.queueMutation(Hm, (() => Um({
                    id: Lm,
                    styleId: Fm,
                    removes: [{
                      index: Bm
                    }]
                  }))), Pm
                }), "host")
              }), Am.CSSStyleSheet.prototype.removeRule = function(mm) {
                return Am.CSSStyleSheet.prototype.deleteRule.apply(this, [mm])
              }, Am.CSSStyleSheet.prototype.replace && (Lm = Am.CSSStyleSheet.prototype.replace, Am.CSSStyleSheet.prototype.replace = new Proxy(Lm, {
                apply: TU(((mm, Hm, Am) => {
                  const [Bm] = Am, Pm = mm.apply(Hm, Am);
                  try {
                    const mm = null == Pm ? void 0 : Pm.then;
                    if (Hm.ownerNode || !Pm || "function" != typeof mm) return Pm;
                    xm.onCssomSheetMutation(Hm);
                    const {
                      id: Am,
                      styleId: Lm
                    } = OU(Hm, dm, xm.styleMirror);
                    if (!(Am && -1 !== Am || Lm && -1 !== Lm)) return Pm;
                    const Fm = Dm.queuePendingMutation(Hm, (() => Um({
                      id: Am,
                      styleId: Lm,
                      replace: Bm
                    })), (() => {
                      const mm = bH(Hm);
                      null !== mm && Um({
                        id: Am,
                        styleId: Lm,
                        replace: mm
                      })
                    }));
                    try {
                      mm.call(Pm, (() => Fm(!0)), (() => Fm(!1)))
                    } catch (Um) {
                      Fm(!1)
                    }
                  } catch (Um) {}
                  return Pm
                }), "host")
              })), Am.CSSStyleSheet.prototype.replaceSync && (Fm = Am.CSSStyleSheet.prototype.replaceSync, Am.CSSStyleSheet.prototype.replaceSync = new Proxy(Fm, {
                apply: TU(((mm, Hm, Am) => {
                  const [Bm] = Am, Pm = mm.apply(Hm, Am);
                  xm.onCssomSheetMutation(Hm);
                  const {
                    id: Lm,
                    styleId: Fm
                  } = OU(Hm, dm, xm.styleMirror);
                  return (Lm && -1 !== Lm || Fm && -1 !== Fm) && Dm.queueMutation(Hm, (() => Um({
                    id: Lm,
                    styleId: Fm,
                    replaceSync: Bm
                  }))), Pm
                }), "host")
              }));
              const hm = {};
              iU("CSSGroupingRule") ? hm.CSSGroupingRule = Am.CSSGroupingRule : (iU("CSSMediaRule") && (hm.CSSMediaRule = Am.CSSMediaRule), iU("CSSConditionRule") && (hm.CSSConditionRule = Am.CSSConditionRule), iU("CSSSupportsRule") && (hm.CSSSupportsRule = Am.CSSSupportsRule));
              const bm = {};
              return Object.entries(hm).forEach((mm => {
                let [Hm, Am] = mm;
                bm[Hm] = {
                  insertRule: Am.prototype.insertRule,
                  deleteRule: Am.prototype.deleteRule
                }, Am.prototype.insertRule = new Proxy(bm[Hm].insertRule, {
                  apply: TU(((mm, Hm, Am) => {
                    const [Bm] = Am, Pm = mm.apply(Hm, Am);
                    xm.onCssomSheetMutation(Hm.parentStyleSheet);
                    const {
                      id: Lm,
                      styleId: Fm
                    } = OU(Hm.parentStyleSheet, dm, xm.styleMirror);
                    if (Hm.parentStyleSheet && (Lm && -1 !== Lm || Fm && -1 !== Fm)) {
                      const mm = [...WU(Hm), Pm];
                      Dm.queueMutation(Hm.parentStyleSheet, (() => Um({
                        id: Lm,
                        styleId: Fm,
                        adds: [{
                          rule: Bm,
                          index: mm
                        }]
                      })))
                    }
                    return Pm
                  }), "host")
                }), Am.prototype.deleteRule = new Proxy(bm[Hm].deleteRule, {
                  apply: TU(((mm, Hm, Am) => {
                    const [Bm] = Am, Pm = mm.apply(Hm, Am);
                    xm.onCssomSheetMutation(Hm.parentStyleSheet);
                    const {
                      id: Lm,
                      styleId: Fm
                    } = OU(Hm.parentStyleSheet, dm, xm.styleMirror);
                    if (Hm.parentStyleSheet && (Lm && -1 !== Lm || Fm && -1 !== Fm)) {
                      const mm = [...WU(Hm), Bm];
                      Dm.queueMutation(Hm.parentStyleSheet, (() => Um({
                        id: Lm,
                        styleId: Fm,
                        removes: [{
                          index: mm
                        }]
                      })))
                    }
                    return Pm
                  }), "host")
                })
              })), TU((() => {
                Am.CSSStyleSheet.prototype.insertRule = Bm, Am.CSSStyleSheet.prototype.deleteRule = Pm, Lm && (Am.CSSStyleSheet.prototype.replace = Lm), Fm && (Am.CSSStyleSheet.prototype.replaceSync = Fm), Object.entries(hm).forEach((mm => {
                  let [Hm, Um] = mm;
                  Um.prototype.insertRule = bm[Hm].insertRule, Um.prototype.deleteRule = bm[Hm].deleteRule
                }))
              }))
            }(mm, {
              win: Um,
              mutationQueue: Hm
            }))), hm("adoptedStyleSheet", (() => fU(mm, mm.doc))), hm("styleDeclaration", (() => function(mm, Hm) {
              let {
                styleDeclarationCb: Um,
                mirror: dm,
                ignoreCSSAttributes: xm,
                stylesheetManager: Am
              } = mm, {
                win: Dm,
                mutationQueue: Bm
              } = Hm;
              const Pm = Dm.CSSStyleDeclaration.prototype.setProperty;
              Dm.CSSStyleDeclaration.prototype.setProperty = new Proxy(Pm, {
                apply: TU(((mm, Hm, Dm) => {
                  var Pm;
                  const [Lm, Fm, hm] = Dm, bm = mm.apply(Hm, Dm);
                  if (xm.has(Lm)) return bm;
                  const am = null === (Pm = Hm.parentRule) || void 0 === Pm ? void 0 : Pm.parentStyleSheet;
                  Am.onCssomSheetMutation(am);
                  const {
                    id: km,
                    styleId: Rm
                  } = OU(am, dm, Am.styleMirror);
                  if (km && -1 !== km || Rm && -1 !== Rm) {
                    const mm = WU(Hm.parentRule);
                    Bm.queueMutation(am, (() => Um({
                      id: km,
                      styleId: Rm,
                      set: {
                        property: Lm,
                        value: Fm,
                        priority: hm
                      },
                      index: mm
                    })))
                  }
                  return bm
                }), "host")
              });
              const Lm = Dm.CSSStyleDeclaration.prototype.removeProperty;
              return Dm.CSSStyleDeclaration.prototype.removeProperty = new Proxy(Lm, {
                apply: TU(((mm, Hm, Dm) => {
                  var Pm;
                  const [Lm] = Dm, Fm = mm.apply(Hm, Dm);
                  if (xm.has(Lm)) return Fm;
                  const hm = null === (Pm = Hm.parentRule) || void 0 === Pm ? void 0 : Pm.parentStyleSheet;
                  Am.onCssomSheetMutation(hm);
                  const {
                    id: bm,
                    styleId: am
                  } = OU(hm, dm, Am.styleMirror);
                  if (bm && -1 !== bm || am && -1 !== am) {
                    const mm = WU(Hm.parentRule);
                    Bm.queueMutation(hm, (() => Um({
                      id: bm,
                      styleId: am,
                      remove: {
                        property: Lm
                      },
                      index: mm
                    })))
                  }
                  return Fm
                }), "host")
              }), TU((() => {
                Dm.CSSStyleDeclaration.prototype.setProperty = Pm, Dm.CSSStyleDeclaration.prototype.removeProperty = Lm
              }))
            }(mm, {
              win: Um,
              mutationQueue: Hm
            }))), mm.collectFonts && hm("font", (() => function(mm) {
              let {
                fontCb: Hm,
                doc: Um
              } = mm;
              const dm = Um.defaultView;
              if (!dm) return () => {};
              const xm = [],
                Am = new WeakMap,
                Dm = dm.FontFace;
              dm.FontFace = function(mm, Hm, Um) {
                const dm = new Dm(mm, Hm, Um);
                return Am.set(dm, {
                  family: mm,
                  buffer: "string" != typeof Hm,
                  descriptors: Um,
                  fontSource: "string" == typeof Hm ? Hm : JSON.stringify(Array.from(new Uint8Array(Hm)))
                }), dm
              };
              const Bm = Xm(Um.fonts, "add", (function(mm) {
                return function(Um) {
                  return setTimeout(TU((() => {
                    const mm = Am.get(Um);
                    mm && (Hm(mm), Am.delete(Um))
                  })), 0), mm.apply(this, [Um])
                }
              }));
              return xm.push((() => {
                dm.FontFace = Dm
              })), xm.push(Bm), TU((() => {
                xm.forEach((mm => mm()))
              }))
            }(mm)))
          }
          hm("selection", (() => function(mm) {
            const {
              doc: Hm,
              mirror: Um,
              blockClass: dm,
              blockSelector: xm,
              selectionCb: Am
            } = mm;
            let Dm = !0;
            const Bm = TU((() => {
              const mm = Hm.getSelection();
              if (!mm || Dm && (null == mm ? void 0 : mm.isCollapsed)) return;
              Dm = mm.isCollapsed || !1;
              const Bm = [],
                Pm = mm.rangeCount || 0;
              for (let Hm = 0; Pm > Hm; Hm++) {
                const {
                  startContainer: Am,
                  startOffset: Dm,
                  endContainer: Pm,
                  endOffset: Lm
                } = mm.getRangeAt(Hm);
                sU(Am, dm, xm, !0) || sU(Pm, dm, xm, !0) || Bm.push({
                  start: Um.getId(Am),
                  startOffset: Dm,
                  end: Um.getId(Pm),
                  endOffset: Lm
                })
              }
              Am({
                ub: Bm
              })
            }));
            return Bm(), DU("selectionchange", Bm)
          }(mm))), hm("customElement", (() => function(mm) {
            let {
              doc: Hm,
              customElementCb: Um
            } = mm;
            const dm = Hm.defaultView;
            return dm && dm.customElements ? Xm(dm.customElements, "define", (function(mm) {
              return function(Hm, dm, xm) {
                try {
                  Um({
                    define: {
                      name: Hm
                    }
                  })
                } catch (mm) {
                  console.warn(`Custom element callback failed for ${Hm}`)
                }
                return mm.apply(this, [Hm, dm, xm])
              }
            })) : () => {}
          }(mm)));
          for (const Hm of mm.plugins) hm(`plugin:${Hm.name}`, (() => Hm.observer(Hm.callback, Um, Hm.options)))
        } catch (mm) {
          try {
            Bm()
          } catch (mm) {}
          throw mm
        }
        return Bm
      }

      function YU(mm) {
        return void 0 !== window[mm]
      }

      function iU(mm) {
        return Boolean(void 0 !== window[mm] && window[mm].prototype && "insertRule" in window[mm].prototype && "deleteRule" in window[mm].prototype)
      }
      var md = class {
          constructor(mm) {
            AH(this, "generateIdFn", void 0), AH(this, "iframeRemoteIdToLocalIdMap", new WeakMap), AH(this, "iframeLocalIdToRemoteIdMap", new WeakMap), this.generateIdFn = mm
          }
          getId(mm, Hm, Um, dm) {
            if (0 > Hm) return Hm;
            const xm = Um || this.getRemoteIdToLocalIdMap(mm),
              Am = dm || this.getLocalIdToRemoteIdMap(mm);
            let Dm = xm.get(Hm);
            return void 0 === Dm && (Dm = this.generateIdFn(), xm.set(Hm, Dm), Am.set(Dm, Hm)), Dm
          }
          getIds(mm, Hm) {
            const Um = this.getRemoteIdToLocalIdMap(mm),
              dm = this.getLocalIdToRemoteIdMap(mm);
            return Hm.map((Hm => this.getId(mm, Hm, Um, dm)))
          }
          getRemoteId(mm, Hm, Um) {
            var dm;
            return "number" != typeof Hm || 0 > Hm ? Hm : null !== (dm = (Um || this.getLocalIdToRemoteIdMap(mm)).get(Hm)) && void 0 !== dm ? dm : -1
          }
          getRemoteIds(mm, Hm) {
            const Um = this.getLocalIdToRemoteIdMap(mm);
            return Hm.map((Hm => this.getRemoteId(mm, Hm, Um)))
          }
          reset(mm) {
            if (!mm) return this.iframeRemoteIdToLocalIdMap = new WeakMap, void(this.iframeLocalIdToRemoteIdMap = new WeakMap);
            this.iframeRemoteIdToLocalIdMap.delete(mm), this.iframeLocalIdToRemoteIdMap.delete(mm)
          }
          getRemoteIdToLocalIdMap(mm) {
            let Hm = this.iframeRemoteIdToLocalIdMap.get(mm);
            return Hm || (Hm = new Map, this.iframeRemoteIdToLocalIdMap.set(mm, Hm)), Hm
          }
          getLocalIdToRemoteIdMap(mm) {
            let Hm = this.iframeLocalIdToRemoteIdMap.get(mm);
            return Hm || (Hm = new Map, this.iframeLocalIdToRemoteIdMap.set(mm, Hm)), Hm
          }
        },
        Hd = class {
          constructor(mm) {
            AH(this, "iframes", new WeakMap), AH(this, "crossOriginIframeMap", new WeakMap), AH(this, "crossOriginIframeMirror", new md(uH)), AH(this, "crossOriginIframeStyleMirror", void 0), AH(this, "crossOriginIframeRootIdMap", new WeakMap), AH(this, "mirror", void 0), AH(this, "mutationCb", void 0), AH(this, "wrappedEmit", void 0), AH(this, "loadListener", void 0), AH(this, "pageHideListener", void 0), AH(this, "stylesheetManager", void 0), AH(this, "recordCrossOriginIframes", void 0), AH(this, "messageHandler", void 0), AH(this, "nestedIframeListeners", new Map), AH(this, "attachedWindows", new WeakMap), AH(this, "attachedDocuments", new WeakMap), AH(this, "attachedIframes", new Map), AH(this, "loadListenerDisposers", new WeakMap), AH(this, "iframeElementsById", new Map), AH(this, "pageHideHandlers", new WeakMap), this.mutationCb = mm.mutationCb, this.wrappedEmit = mm.wrappedEmit, this.stylesheetManager = mm.stylesheetManager, this.recordCrossOriginIframes = mm.recordCrossOriginIframes, this.crossOriginIframeStyleMirror = new md(this.stylesheetManager.styleMirror.generateId.bind(this.stylesheetManager.styleMirror)), this.mirror = mm.mirror, this.messageHandler = this.handleMessage.bind(this), this.recordCrossOriginIframes && window.addEventListener("message", this.messageHandler)
          }
          addIframe(mm) {
            this.iframes.set(mm, !0), mm.contentWindow && this.crossOriginIframeMap.set(mm.contentWindow, mm)
          }
          registerLoadListenerDisposer(mm, Hm) {
            let Um = this.loadListenerDisposers.get(mm);
            Um || (Um = new Set, this.loadListenerDisposers.set(mm, Um)), Um.add(Hm);
            const dm = this.mirror.getId(mm); - 1 !== dm && this.iframeElementsById.set(dm, mm)
          }
          getIframeElementById(mm) {
            var Hm, Um, dm;
            return null !== (Hm = null !== (Um = null === (dm = this.attachedIframes.get(mm)) || void 0 === dm ? void 0 : dm.element) && void 0 !== Um ? Um : this.iframeElementsById.get(mm)) && void 0 !== Hm ? Hm : null
          }
          forgetIframeId(mm) {
            this.attachedIframes.delete(mm), this.iframeElementsById.delete(mm)
          }
          disposeLoadListeners(mm) {
            const Hm = this.loadListenerDisposers.get(mm);
            Hm && (Hm.forEach((mm => PU(mm))), this.loadListenerDisposers.delete(mm))
          }
          removePageHideListener(mm) {
            const Hm = this.pageHideHandlers.get(mm);
            Hm && (Hm.forEach((mm => {
              let {
                win: Hm,
                handler: Um
              } = mm;
              BU(Hm, "pagehide", Um)
            })), this.pageHideHandlers.delete(mm))
          }
          addLoadListener(mm) {
            this.loadListener = mm
          }
          addPageHideListener(mm) {
            this.pageHideListener = mm
          }
          removeLoadListener() {
            this.loadListener = void 0
          }
          trackIframeContent(mm, Hm) {
            const Um = this.mirror.getId(mm);
            return this.attachedIframes.set(Um, {
              element: mm,
              content: Hm
            }), Um
          }
          attachIframe(mm, Hm) {
            var Um;
            const dm = this.trackIframeContent(mm, Hm);
            if (mm.contentDocument) {
              let Hm = this.attachedDocuments.get(mm);
              Hm || (Hm = new Set, this.attachedDocuments.set(mm, Hm)), Hm.add(mm.contentDocument)
            }
            this.mutationCb({
              adds: [{
                parentId: dm,
                nextId: null,
                node: Hm
              }],
              removes: [],
              texts: [],
              attributes: [],
              isAttachIframe: !0
            });
            const xm = mm.contentWindow;
            if (this.recordCrossOriginIframes && xm && !this.nestedIframeListeners.has(xm)) {
              const Hm = this.handleMessage.bind(this);
              PU((() => {
                xm.addEventListener("message", Hm), this.nestedIframeListeners.set(xm, Hm);
                let Um = this.attachedWindows.get(mm);
                Um || (Um = new Set, this.attachedWindows.set(mm, Um)), Um.add(xm)
              }))
            }
            PU((() => {
              const Hm = mm.contentWindow;
              if (!Hm) return;
              let Um = this.pageHideHandlers.get(mm);
              if (Um)
                for (const mm of Um)
                  if (mm.win === Hm) return;
              const dm = () => {
                var Hm;
                null === (Hm = this.pageHideListener) || void 0 === Hm || Hm.call(this, mm), mm.contentDocument && this.mirror.removeNodeFromMap(mm.contentDocument)
              };
              Hm.addEventListener("pagehide", dm), Um || (Um = new Set, this.pageHideHandlers.set(mm, Um)), Um.add({
                win: Hm,
                handler: dm
              })
            })), null === (Um = this.loadListener) || void 0 === Um || Um.call(this, mm), mm.contentDocument && mm.contentDocument.adoptedStyleSheets && mm.contentDocument.adoptedStyleSheets.length > 0 && this.stylesheetManager.adoptStyleSheets(mm.contentDocument.adoptedStyleSheets, this.mirror.getId(mm.contentDocument))
          }
          handleMessage(mm) {
            const Hm = mm;
            if ("rrweb" !== Hm.data.type || Hm.origin !== Hm.data.origin) return;
            if (!mm.source) return;
            const Um = this.crossOriginIframeMap.get(mm.source);
            if (!Um) return;
            const dm = this.transformCrossOriginEvent(Um, Hm.data.event);
            dm && this.wrappedEmit(dm, Hm.data.isCheckout)
          }
          transformCrossOriginEvent(mm, Hm) {
            switch (Hm.type) {
              case Bm.FullSnapshot: {
                this.crossOriginIframeMirror.reset(mm), this.crossOriginIframeStyleMirror.reset(mm), this.replaceIdOnNode(Hm.data.node, mm);
                const Um = Hm.data.node.id;
                return this.crossOriginIframeRootIdMap.set(mm, Um), this.patchRootIdOnNode(Hm.data.node, Um), this.trackIframeContent(mm, Hm.data.node), {
                  timestamp: Hm.timestamp,
                  type: Bm.IncrementalSnapshot,
                  data: {
                    source: Pm.Mutation,
                    adds: [{
                      parentId: this.mirror.getId(mm),
                      nextId: null,
                      node: Hm.data.node
                    }],
                    removes: [],
                    texts: [],
                    attributes: [],
                    isAttachIframe: !0
                  }
                }
              }
              case Bm.Meta:
              case Bm.Load:
              case Bm.DomContentLoaded:
                return !1;
              case Bm.Plugin:
                return Hm;
              case Bm.Custom:
                return this.replaceIds(Hm.data.payload, mm, ["id", "parentId", "previousId", "nextId"]), Hm;
              case Bm.IncrementalSnapshot:
                switch (Hm.data.source) {
                  case Pm.Mutation:
                    return Hm.data.adds.forEach((Hm => {
                      this.replaceIds(Hm, mm, ["parentId", "nextId", "previousId"]), this.replaceIdOnNode(Hm.node, mm);
                      const Um = this.crossOriginIframeRootIdMap.get(mm);
                      Um && this.patchRootIdOnNode(Hm.node, Um)
                    })), Hm.data.removes.forEach((Hm => {
                      this.replaceIds(Hm, mm, ["parentId", "id"])
                    })), Hm.data.attributes.forEach((Hm => {
                      this.replaceIds(Hm, mm, ["id"])
                    })), Hm.data.texts.forEach((Hm => {
                      this.replaceIds(Hm, mm, ["id"])
                    })), Hm;
                  case Pm.Drag:
                  case Pm.TouchMove:
                  case Pm.MouseMove:
                    return Hm.data.positions.forEach((Hm => {
                      this.replaceIds(Hm, mm, ["id"])
                    })), Hm;
                  case Pm.ViewportResize:
                    return !1;
                  case Pm.MediaInteraction:
                  case Pm.MouseInteraction:
                  case Pm.Scroll:
                  case Pm.CanvasMutation:
                  case Pm.Input:
                    return this.replaceIds(Hm.data, mm, ["id"]), Hm;
                  case Pm.StyleSheetRule:
                  case Pm.StyleDeclaration:
                    return this.replaceIds(Hm.data, mm, ["id"]), this.replaceStyleIds(Hm.data, mm, ["styleId"]), Hm;
                  case Pm.Font:
                    return Hm;
                  case Pm.Selection:
                    return Hm.data.ub.forEach((Hm => {
                      this.replaceIds(Hm, mm, ["start", "end"])
                    })), Hm;
                  case Pm.AdoptedStyleSheet:
                    var Um;
                    return this.replaceIds(Hm.data, mm, ["id"]), this.replaceStyleIds(Hm.data, mm, ["styleIds"]), null === (Um = Hm.data.styles) || void 0 === Um || Um.forEach((Hm => {
                      this.replaceStyleIds(Hm, mm, ["styleId"])
                    })), Hm
                }
            }
            return !1
          }
          replace(mm, Hm, Um, dm) {
            for (const xm of dm)(Array.isArray(Hm[xm]) || "number" == typeof Hm[xm]) && (Hm[xm] = Array.isArray(Hm[xm]) ? mm.getIds(Um, Hm[xm]) : mm.getId(Um, Hm[xm]));
            return Hm
          }
          replaceIds(mm, Hm, Um) {
            return this.replace(this.crossOriginIframeMirror, mm, Hm, Um)
          }
          replaceStyleIds(mm, Hm, Um) {
            return this.replace(this.crossOriginIframeStyleMirror, mm, Hm, Um)
          }
          replaceIdOnNode(mm, Hm) {
            this.replaceIds(mm, Hm, ["id", "rootId"]), "childNodes" in mm && mm.childNodes.forEach((mm => {
              this.replaceIdOnNode(mm, Hm)
            }))
          }
          patchRootIdOnNode(mm, Hm) {
            mm.type === am.Document || mm.rootId || (mm.rootId = Hm), "childNodes" in mm && mm.childNodes.forEach((mm => {
              this.patchRootIdOnNode(mm, Hm)
            }))
          }
          removeIframeById(mm) {
            const Hm = this.attachedIframes.get(mm),
              Um = (null == Hm ? void 0 : Hm.element) || this.iframeElementsById.get(mm) || this.mirror.getNode(mm);
            if (this.iframeElementsById.delete(mm), Um) {
              const mm = Um.contentWindow,
                Hm = this.attachedWindows.get(Um);
              Hm && (Hm.forEach((mm => {
                const Hm = this.nestedIframeListeners.get(mm);
                Hm && (BU(mm, "message", Hm), this.nestedIframeListeners.delete(mm)), this.crossOriginIframeMap.delete(mm)
              })), this.attachedWindows.delete(Um)), mm && this.nestedIframeListeners.has(mm) && (BU(mm, "message", this.nestedIframeListeners.get(mm)), this.nestedIframeListeners.delete(mm)), mm && this.crossOriginIframeMap.delete(mm), this.iframes.delete(Um), this.disposeLoadListeners(Um), this.removePageHideListener(Um);
              const dm = this.attachedDocuments.get(Um);
              dm && (dm.forEach((mm => {
                PU((() => this.mirror.removeNodeFromMap(mm)))
              })), PU((() => yU(Um, dm))), this.attachedDocuments.delete(Um))
            }
            Hm && this.attachedIframes.delete(mm)
          }
          cleanupDetachedIframes() {
            if (0 === this.attachedIframes.size) return;
            const mm = [];
            this.attachedIframes.forEach(((Hm, Um) => {
              this.mirror.has(Um) || mm.push(Um)
            })), mm.forEach((mm => this.removeIframeById(mm)))
          }
          reattachIframes() {
            this.attachedIframes.forEach(((mm, Hm) => {
              let {
                content: Um
              } = mm;
              this.mirror.has(Hm) ? this.mutationCb({
                adds: [{
                  parentId: Hm,
                  nextId: null,
                  node: Um
                }],
                removes: [],
                texts: [],
                attributes: [],
                isAttachIframe: !0
              }) : this.attachedIframes.delete(Hm)
            }))
          }
          destroy() {
            this.recordCrossOriginIframes && BU(window, "message", this.messageHandler), this.nestedIframeListeners.forEach(((mm, Hm) => {
              BU(Hm, "message", mm)
            })), this.nestedIframeListeners.clear();
            const mm = new Set;
            this.iframeElementsById.forEach((Hm => mm.add(Hm))), this.attachedIframes.forEach((Hm => {
              let {
                element: Um
              } = Hm;
              return mm.add(Um)
            })), mm.forEach((mm => {
              this.disposeLoadListeners(mm), this.removePageHideListener(mm)
            })), this.crossOriginIframeMirror.reset(), this.crossOriginIframeStyleMirror.reset(), this.attachedIframes.clear(), this.crossOriginIframeMap = new WeakMap, this.iframes = new WeakMap, this.crossOriginIframeRootIdMap = new WeakMap, this.loadListenerDisposers = new WeakMap, this.pageHideHandlers = new WeakMap, this.attachedDocuments = new WeakMap, this.attachedWindows = new WeakMap, this.iframeElementsById = new Map
          }
        },
        Ud = class {
          constructor(mm) {
            AH(this, "shadowDoms", new WeakSet), AH(this, "mutationCb", void 0), AH(this, "scrollCb", void 0), AH(this, "bypassOptions", void 0), AH(this, "mirror", void 0), AH(this, "restoreHandlers", []), this.mutationCb = mm.mutationCb, this.scrollCb = mm.scrollCb, this.bypassOptions = mm.bypassOptions, this.mirror = mm.mirror, this.init()
          }
          init() {
            this.reset(), this.patchAttachShadow(Element, document)
          }
          addShadowRoot(mm, Hm) {
            var Um, xm;
            if (!PH(mm)) return;
            if (this.shadowDoms.has(mm)) return;
            this.shadowDoms.add(mm);
            const Am = null !== (Um = null === (xm = tm.host(mm)) || void 0 === xm ? void 0 : xm.ownerDocument) && void 0 !== Um ? Um : Hm,
              {
                observer: Dm,
                buffer: Bm
              } = rU(dm(dm({}, this.bypassOptions), {}, {
                doc: Am,
                mutationCb: this.mutationCb,
                mirror: this.mirror,
                shadowDomManager: this
              }), mm);
            this.restoreHandlers.push({
              doc: Am,
              handler() {
                Dm.disconnect(), Bm.destroy(), Bm.releaseCanvasManager();
                const mm = eU.indexOf(Bm); - 1 !== mm && eU.splice(mm, 1)
              }
            }), this.restoreHandlers.push({
              doc: Am,
              handler: gU(dm(dm({}, this.bypassOptions), {}, {
                scrollCb: this.scrollCb,
                doc: mm,
                mirror: this.mirror
              }))
            }), setTimeout((() => {
              mm.adoptedStyleSheets && mm.adoptedStyleSheets.length > 0 && this.bypassOptions.stylesheetManager.adoptStyleSheets(mm.adoptedStyleSheets, this.mirror.getId(tm.host(mm))), this.restoreHandlers.push({
                doc: Am,
                handler: fU({
                  mirror: this.mirror,
                  stylesheetManager: this.bypassOptions.stylesheetManager
                }, mm)
              })
            }), 0)
          }
          observeAttachShadow(mm) {
            PU((() => {
              const Hm = mm.contentWindow,
                Um = mm.contentDocument;
              Hm && Um && this.patchAttachShadow(Hm.Element, Um)
            }))
          }
          patchAttachShadow(mm, Hm) {
            const Um = this;
            this.restoreHandlers.push({
              doc: Hm,
              handler: Xm(mm.prototype, "attachShadow", (function(mm) {
                return function(dm) {
                  const xm = mm.call(this, dm),
                    Am = tm.shadowRoot(this);
                  return Am && tU(this) && Um.addShadowRoot(Am, Hm), xm
                }
              }))
            })
          }
          reset() {
            this.restoreHandlers.forEach((mm => {
              let {
                handler: Hm
              } = mm;
              try {
                Hm()
              } catch (Hm) {}
            })), this.restoreHandlers = [], this.shadowDoms = new WeakSet
          }
          resetForDoc(mm) {
            const Hm = [];
            for (const Um of this.restoreHandlers)
              if (Um.doc === mm) try {
                Um.handler()
              } catch (mm) {} else Hm.push(Um);
            this.restoreHandlers = Hm
          }
        },
        dd = "skip-frame";

      function xd(mm) {
        if ("object" != typeof mm || null === mm) return !1;
        const {
          x: Hm,
          y: Um,
          width: dm,
          height: xm
        } = mm;
        return Number.isFinite(Hm) && Number.isFinite(Um) && Number.isFinite(dm) && Number.isFinite(xm) && dm >= 0 && xm >= 0
      }
      for (var Ad = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", Dd = "undefined" == typeof Uint8Array ? [] : new Uint8Array(256), Bd = 0; 64 > Bd; Bd++) Dd[Ad.charCodeAt(Bd)] = Bd;
      var Pd = function(mm) {
          var Hm, Um = new Uint8Array(mm),
            dm = Um.length,
            xm = "";
          for (Hm = 0; dm > Hm; Hm += 3) xm += Ad[Um[Hm] >> 2], xm += Ad[(3 & Um[Hm]) << 4 | Um[Hm + 1] >> 4], xm += Ad[(15 & Um[Hm + 1]) << 2 | Um[Hm + 2] >> 6], xm += Ad[63 & Um[Hm + 2]];
          return dm % 3 == 2 ? xm = xm.substring(0, xm.length - 1) + "=" : dm % 3 == 1 && (xm = xm.substring(0, xm.length - 2) + "=="), xm
        },
        Ld = !1,
        Fd = new Map,
        hd = (mm, Hm, Um) => {
          if (!mm || !Rd(mm, Hm) && "object" != typeof mm) return;
          const dm = function(mm, Hm) {
            let Um = Fd.get(mm);
            return Um || (Um = new Map, Fd.set(mm, Um)), Um.has(Hm) || Um.set(Hm, []), Um.get(Hm)
          }(Um, mm.constructor.name);
          let xm = dm.indexOf(mm);
          return -1 === xm && (xm = dm.length, dm.push(mm)), xm
        };

      function bd(mm, Hm, Um, dm) {
        if (mm instanceof Array) return mm.map((mm => bd(mm, Hm, Um, dm)));
        if (null === mm) return mm;
        if (mm instanceof Float32Array || mm instanceof Float64Array || mm instanceof Int32Array || mm instanceof Uint32Array || mm instanceof Uint8Array || mm instanceof Uint16Array || mm instanceof Int16Array || mm instanceof Int8Array || mm instanceof Uint8ClampedArray) return {
          rr_type: mm.constructor.name,
          args: [Object.values(mm)]
        };
        if (mm instanceof ArrayBuffer) return {
          rr_type: mm.constructor.name,
          base64: Pd(mm)
        };
        if (mm instanceof DataView) return {
          rr_type: mm.constructor.name,
          args: [bd(mm.buffer, Hm, Um, dm), mm.byteOffset, mm.byteLength]
        };
        if (mm instanceof HTMLImageElement) {
          const Hm = mm.constructor.name,
            {
              src: Um
            } = mm;
          return {
            rr_type: Hm,
            src: Um
          }
        }
        if (mm instanceof HTMLCanvasElement) {
          const Hm = "HTMLImageElement";
          let Um;
          try {
            Um = mm.toDataURL(dm.type, dm.quality)
          } catch (mm) {
            throw function(mm) {
              "SecurityError" === (null == mm ? void 0 : mm.name) ? Ld || (Ld = !0, console.warn("[replay] canvas capture: skipping a canvas draw because its pixels cannot be read. A cross-origin image or video drawn into it taints it.", mm)): console.warn("[replay] canvas capture: skipping a canvas draw because its pixels cannot be read.", mm)
            }(mm), mm
          }
          return {
            rr_type: Hm,
            src: Um
          }
        }
        return mm instanceof ImageData ? {
          rr_type: mm.constructor.name,
          args: [bd(mm.data, Hm, Um, dm), mm.width, mm.height]
        } : Rd(mm, Hm) || "object" == typeof mm ? {
          rr_type: mm.constructor.name,
          index: hd(mm, Hm, Um)
        } : mm
      }
      var kd = (mm, Hm, Um, dm) => mm.map((mm => bd(mm, Hm, Um, dm))),
        Rd = (mm, Hm) => {
          const Um = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject", "WebGLVertexArrayObjectOES"].filter((mm => "function" == typeof Hm[mm]));
          return Boolean(Um.find((Um => mm instanceof Hm[Um])))
        },
        ld = ["webgl", "webgl2"];

      function Id(mm) {
        return "nodeType" in mm
      }

      function Nd(mm, Hm, Um, xm) {
        const Am = [];
        try {
          if (xm) {
            const xm = function(mm, Hm, Um) {
              const xm = mm.GPUCanvasContext;
              if ((null == xm ? void 0 : xm.prototype) && "function" == typeof xm.prototype.configure) return Xm(xm.prototype, "configure", (function(xm) {
                return function(Am) {
                  const Dm = function(mm) {
                    const {
                      canvas: Hm
                    } = mm;
                    return Hm && "object" == typeof Hm ? Hm : null
                  }(this);
                  if (!Dm || Id(Dm) && sU(Dm, Hm, Um, !0)) return xm.call(this, Am);
                  Id(Dm) && !("__context" in Dm) && (Dm.__context = "webgpu");
                  const Bm = function(mm) {
                    const Hm = mm.GPUTextureUsage;
                    return Hm ? Hm.COPY_SRC | Hm.RENDER_ATTACHMENT : null
                  }(mm);
                  return xm.call(this, null !== Bm && Am ? dm(dm({}, Am), {}, {
                    usage: "number" == typeof Am.usage ? Am.usage | Bm : Bm
                  }) : Am)
                }
              }))
            }(mm, Hm, Um);
            xm && Am.push(xm)
          }
          const Dm = Xm(mm.HTMLCanvasElement.prototype, "getContext", (function(mm) {
            return function(dm) {
              const Am = function(mm) {
                return "experimental-webgl" === mm ? "webgl" : mm
              }(dm);
              for (var Dm = arguments.length, Bm = new Array(Dm > 1 ? Dm - 1 : 0), Pm = 1; Pm < Dm; Pm++) Bm[Pm - 1] = arguments[Pm];
              if (!sU(this, Hm, Um, !0) && ("__context" in this || (this.__context = Am), xm && ld.includes(Am)))
                if (Bm[0] && "object" == typeof Bm[0]) {
                  const mm = Bm[0];
                  mm.preserveDrawingBuffer || (mm.preserveDrawingBuffer = !0)
                } else Bm.splice(0, 1, {
                  preserveDrawingBuffer: !0
                });
              return mm.apply(this, [dm, ...Bm])
            }
          }));
          Am.push(Dm)
        } catch (mm) {
          console.warn("failed to patch HTMLCanvasElement.prototype.getContext")
        }
        return () => {
          Am.forEach((mm => mm()))
        }
      }

      function sd(mm, Hm, Um, dm, xm, Am, Dm) {
        const Bm = [],
          Pm = Object.getOwnPropertyNames(mm);
        for (const Lm of Pm)
          if (!["isContextLost", "canvas", "drawingBufferWidth", "drawingBufferHeight"].includes(Lm)) try {
            if ("function" != typeof mm[Lm]) continue;
            const Pm = Xm(mm, Lm, (function(mm) {
              return function() {
                for (var Bm = arguments.length, Pm = new Array(Bm), Fm = 0; Fm < Bm; Fm++) Pm[Fm] = arguments[Fm];
                const hm = mm.apply(this, Pm);
                if (hd(hm, Am, this), this.canvas && "tagName" in this.canvas && !sU(this.canvas, dm, xm, !0)) {
                  let dm;
                  try {
                    dm = kd(Pm, Am, this, Dm)
                  } catch (mm) {}
                  dm && Um(this.canvas, {
                    type: Hm,
                    property: Lm,
                    args: dm
                  })
                }
                return hm
              }
            }));
            Bm.push(Pm)
          } catch (Am) {
            const Dm = aU(mm, Lm, {
              set(mm) {
                this.canvas && "tagName" in this.canvas && !sU(this.canvas, dm, xm, !0) && Um(this.canvas, {
                  type: Hm,
                  property: Lm,
                  args: [mm],
                  setter: !0
                })
              }
            });
            Bm.push(Dm)
          }
        return Bm
      }
      var pd = '(function() {\n\t//#region ../../../../../../setup-pnpm/node_modules/.bin/store/v11/links/@/base64-arraybuffer/1.0.2/f63fa6b5c318cf1c9f6bdd1d4292ad2f15f76f2ec78475025a2d44070e896fe9/node_modules/base64-arraybuffer/dist/base64-arraybuffer.es5.js\n\tvar chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";\n\tvar lookup = typeof Uint8Array === "undefined" ? [] : /* @__PURE__ */ new Uint8Array(256);\n\tfor (var i = 0; i < chars.length; i++) lookup[chars.charCodeAt(i)] = i;\n\tvar encode = function(arraybuffer) {\n\t\tvar bytes = new Uint8Array(arraybuffer), i, len = bytes.length, base64 = "";\n\t\tfor (i = 0; i < len; i += 3) {\n\t\t\tbase64 += chars[bytes[i] >> 2];\n\t\t\tbase64 += chars[(bytes[i] & 3) << 4 | bytes[i + 1] >> 4];\n\t\t\tbase64 += chars[(bytes[i + 1] & 15) << 2 | bytes[i + 2] >> 6];\n\t\t\tbase64 += chars[bytes[i + 2] & 63];\n\t\t}\n\t\tif (len % 3 === 2) base64 = base64.substring(0, base64.length - 1) + "=";\n\t\telse if (len % 3 === 1) base64 = base64.substring(0, base64.length - 2) + "==";\n\t\treturn base64;\n\t};\n\t//#endregion\n\t//#region ../rrweb/src/record/workers/image-bitmap-data-url-worker.ts\n\tconst lastFingerprintMap = /* @__PURE__ */ new Map();\n\tconst transparentFingerprintMap = /* @__PURE__ */ new Map();\n\tconst lastSentAtMap = /* @__PURE__ */ new Map();\n\tconst PROVIDER_KEYFRAME_INTERVAL_MS = 3e4;\n\tfunction hashPixels(data) {\n\t\tconst view = new Uint32Array(data.buffer, data.byteOffset, data.byteLength >>> 2);\n\t\tlet primaryHash = 2166136261;\n\t\tlet secondaryHash = 2654435769;\n\t\tfor (let i = 0; i < view.length; i++) {\n\t\t\tprimaryHash ^= view[i];\n\t\t\tprimaryHash = Math.imul(primaryHash, 16777619);\n\t\t\tsecondaryHash ^= view[i];\n\t\t\tsecondaryHash = Math.imul(secondaryHash, 2246822507);\n\t\t}\n\t\treturn `${(primaryHash >>> 0).toString(16)}:${(secondaryHash >>> 0).toString(16)}`;\n\t}\n\tfunction frameFingerprint(width, height, data) {\n\t\treturn `${width}x${height}:${hashPixels(data)}`;\n\t}\n\tfunction transparentFingerprint(width, height) {\n\t\tconst pixelCount = width * height;\n\t\tlet hash = transparentFingerprintMap.get(pixelCount);\n\t\tif (hash === void 0) {\n\t\t\thash = hashPixels(new Uint8ClampedArray(pixelCount * 4));\n\t\t\ttransparentFingerprintMap.set(pixelCount, hash);\n\t\t}\n\t\treturn `${width}x${height}:${hash}`;\n\t}\n\tconst worker = self;\n\tlet reusableCanvas = null;\n\tlet reusableCtx = null;\n\tworker.onmessage = async function(e) {\n\t\tif ("resetFrameDedup" in e.data) {\n\t\t\tlastFingerprintMap.clear();\n\t\t\treturn;\n\t\t}\n\t\tif ("OffscreenCanvas" in globalThis) {\n\t\t\tconst { id, bitmap, width, height, displayWidth, displayHeight, dataURLOptions, maskRegions } = e.data;\n\t\t\ttry {\n\t\t\t\tif (!reusableCanvas || reusableCanvas.width !== width || reusableCanvas.height !== height) {\n\t\t\t\t\treusableCanvas = new OffscreenCanvas(width, height);\n\t\t\t\t\treusableCtx = reusableCanvas.getContext("2d", { willReadFrequently: true });\n\t\t\t\t}\n\t\t\t\tconst ctx = reusableCtx;\n\t\t\t\tctx.clearRect(0, 0, width, height);\n\t\t\t\tctx.drawImage(bitmap, 0, 0);\n\t\t\t\tbitmap.close();\n\t\t\t\tif (maskRegions) {\n\t\t\t\t\tctx.fillStyle = "black";\n\t\t\t\t\tfor (const region of maskRegions) ctx.fillRect(region.x, region.y, region.width, region.height);\n\t\t\t\t}\n\t\t\t\tconst fingerprint = frameFingerprint(width, height, ctx.getImageData(0, 0, width, height).data);\n\t\t\t\tif (fingerprint === (lastFingerprintMap.get(id) ?? transparentFingerprint(width, height))) {\n\t\t\t\t\tconst lastSentAt = lastSentAtMap.get(id);\n\t\t\t\t\tif (!(maskRegions !== void 0 && lastSentAt !== void 0 && Date.now() - lastSentAt >= PROVIDER_KEYFRAME_INTERVAL_MS)) return worker.postMessage({ id });\n\t\t\t\t}\n\t\t\t\tconst blob = await reusableCanvas.convertToBlob(dataURLOptions);\n\t\t\t\tconst arrayBuffer = await blob.arrayBuffer();\n\t\t\t\tworker.postMessage({\n\t\t\t\t\tid,\n\t\t\t\t\ttype: blob.type,\n\t\t\t\t\tbase64: encode(arrayBuffer),\n\t\t\t\t\tdisplayWidth,\n\t\t\t\t\tdisplayHeight\n\t\t\t\t});\n\t\t\t\tlastFingerprintMap.set(id, fingerprint);\n\t\t\t\tlastSentAtMap.set(id, Date.now());\n\t\t\t} catch {\n\t\t\t\tworker.postMessage({ id });\n\t\t\t}\n\t\t} else {\n\t\t\te.data.bitmap.close();\n\t\t\treturn worker.postMessage({ id: e.data.id });\n\t\t}\n\t};\n\t//#endregion\n})();\n',
        Md = "undefined" != typeof self && self.Blob && new Blob(["(self.URL || self.webkitURL).revokeObjectURL(self.location.href);", pd], {
          type: "text/javascript;charset=utf-8"
        });

      function Kd(mm) {
        let Hm;
        try {
          if (Hm = Md && (self.URL || self.webkitURL).createObjectURL(Md), !Hm) throw "";
          const Um = new Worker(Hm, {
            name: null == mm ? void 0 : mm.name
          });
          return Um.addEventListener("error", (() => {
            (self.URL || self.webkitURL).revokeObjectURL(Hm)
          })), Um
        } catch (Hm) {
          return new Worker("data:text/javascript;charset=utf-8," + encodeURIComponent(pd), {
            name: null == mm ? void 0 : mm.name
          })
        }
      }
      var Qd = "A page CSP that omits blob: from worker-src or script-src blocks it";

      function qd(mm) {
        for (var Hm = arguments.length, Um = new Array(Hm > 1 ? Hm - 1 : 0), dm = 1; dm < Hm; dm++) Um[dm - 1] = arguments[dm];
        console.warn(`[replay] canvas capture: ${mm}`, ...Um)
      }
      var cd, vd, Xd, td = class {
          onFullSnapshot() {
            var mm;
            null === (mm = this.resetFrameDedup) || void 0 === mm || mm.call(this)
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
          constructor(mm) {
            AH(this, "pendingCanvasMutations", new Map), AH(this, "rafStamps", {
              latestId: 0,
              invokeId: null
            }), AH(this, "mirror", void 0), AH(this, "mutationCb", void 0), AH(this, "resetObservers", void 0), AH(this, "frozen", !1), AH(this, "locked", !1), AH(this, "rafIdTimestamp", null), AH(this, "rafIdFlush", null), AH(this, "refCount", 0), AH(this, "torndown", !1), AH(this, "resetFrameDedup", null), AH(this, "processMutation", ((mm, Hm) => {
              (this.rafStamps.invokeId && this.rafStamps.latestId !== this.rafStamps.invokeId || !this.rafStamps.invokeId) && (this.rafStamps.invokeId = this.rafStamps.latestId), this.pendingCanvasMutations.has(mm) || this.pendingCanvasMutations.set(mm, []), this.pendingCanvasMutations.get(mm).push(Hm)
            }));
            const {
              sampling: Hm = "all",
              win: Um,
              blockClass: dm,
              blockSelector: xm,
              recordCanvas: Am,
              dataURLOptions: Dm,
              resolutionScale: Bm,
              canvasMasking: Pm
            } = mm;
            this.mutationCb = mm.mutationCb, this.mirror = mm.mirror, Am && "all" === Hm && this.initCanvasMutationObserver(Um, dm, xm, Dm), Am && "number" == typeof Hm && this.initCanvasFPSObserver(Hm, Um, dm, xm, {
              dataURLOptions: Dm,
              resolutionScale: Bm,
              canvasMasking: Pm
            })
          }
          initCanvasFPSObserver(mm, Hm, Um, dm, xm) {
            var Dm = this;
            if (!("OffscreenCanvas" in Hm)) return void qd("disabled because this browser does not support OffscreenCanvas");
            const Bm = "number" == typeof xm.resolutionScale && Number.isFinite(xm.resolutionScale) ? Math.min(1, Math.max(.1, xm.resolutionScale)) : 1,
              Pm = Nd(Hm, Um, dm, !0),
              Lm = new Map;
            let Fm;
            try {
              Fm = new Kd
            } catch (mm) {
              return qd(`disabled because the encode worker did not start. ${Qd}`, mm), void Pm()
            }
            let bm = !1;
            Fm.onerror = mm => {
              var Hm;
              bm = !0, qd(`stopped because the encode worker failed. ${Qd}`, mm), cancelAnimationFrame(lm), null === (Hm = Fm.terminate) || void 0 === Hm || Hm.call(Fm), this.resetFrameDedup = null
            }, this.resetFrameDedup = () => {
              Fm.postMessage({
                resetFrameDedup: !0
              })
            }, Fm.onmessage = mm => {
              const {
                id: Hm
              } = mm.data;
              if (Lm.set(Hm, !1), !("base64" in mm.data)) return;
              const {
                base64: Um,
                type: dm,
                displayWidth: xm,
                displayHeight: Am
              } = mm.data;
              this.mutationCb({
                id: Hm,
                type: hm["2D"],
                commands: [{
                  property: "clearRect",
                  args: [0, 0, xm, Am]
                }, {
                  property: "drawImage",
                  args: [{
                    rr_type: "ImageBitmap",
                    args: [{
                      rr_type: "Blob",
                      data: [{
                        rr_type: "ArrayBuffer",
                        base64: Um
                      }],
                      type: dm
                    }]
                  }, 0, 0, xm, Am]
                }],
                displayWidth: xm,
                displayHeight: Am
              })
            };
            let am = !1,
              km = !1;
            const Rm = 1e3 / mm;
            let lm, Im = 0;
            const Nm = mm => {
              var Pm;
              bm || (Im && Rm > mm - Im || (Im = mm, (() => {
                const mm = [],
                  xm = Hm => {
                    try {
                      Hm.querySelectorAll("canvas").forEach((Hm => {
                        sU(Hm, Um, dm, !0) || mm.push(Hm)
                      })), Hm.querySelectorAll("*").forEach((mm => {
                        mm.shadowRoot && xm(mm.shadowRoot)
                      }))
                    } catch (mm) {}
                  };
                return xm(Hm.document), mm
              })().forEach((Pm = Am((function*(mm) {
                const Hm = Dm.mirror.getId(mm);
                if (-1 !== Hm && !Lm.get(Hm) && 0 !== mm.width && 0 !== mm.height) {
                  Lm.set(Hm, !0);
                  try {
                    if (["webgl", "webgl2"].includes(mm.__context)) {
                      var Um, dm;
                      const xm = mm.getContext(mm.__context);
                      if (null == xm || null === (Um = xm.isContextLost) || void 0 === Um ? void 0 : Um.call(xm)) return void Lm.set(Hm, !1);
                      !1 === (null == xm || null === (dm = xm.getContextAttributes()) || void 0 === dm ? void 0 : dm.preserveDrawingBuffer) && xm.clear(xm.COLOR_BUFFER_BIT)
                    }
                    const Am = mm.clientWidth || mm.width,
                      Dm = mm.clientHeight || mm.height,
                      Pm = Math.max(1, Math.round(Am * Bm)),
                      hm = Math.max(1, Math.round(Dm * Bm)),
                      bm = function(mm, Hm, Um, dm, xm, Am) {
                        if (!mm || "function" != typeof mm.regionsFn) return;
                        let Dm;
                        try {
                          Dm = mm.regionsFn(Hm)
                        } catch (mm) {
                          return dd
                        }
                        if (void 0 === Dm) return;
                        if (!Array.isArray(Dm) || !Dm.every(xd)) return dd;
                        const Bm = Um / xm,
                          Pm = dm / Am;
                        return Dm.filter((mm => mm.width > 0 && mm.height > 0)).map((mm => {
                          const Hm = Math.floor(mm.x * Bm),
                            Um = Math.floor(mm.y * Pm);
                          return {
                            x: Hm,
                            y: Um,
                            width: Math.ceil((mm.x + mm.width) * Bm) - Hm,
                            height: Math.ceil((mm.y + mm.height) * Pm) - Um
                          }
                        }))
                      }(xm.canvasMasking, mm, Pm, hm, Am, Dm);
                    if ("skip-frame" === bm) return am || (am = !0, qd("dropped a frame because the mask provider did not return valid regions. A provider that always fails records no canvas frames at all")), void Lm.set(Hm, !1);
                    const km = yield createImageBitmap(mm, 1 > Bm ? {
                      resizeWidth: Pm,
                      resizeHeight: hm,
                      resizeQuality: "medium"
                    } : {
                      resizeWidth: Pm,
                      resizeHeight: hm
                    });
                    Fm.postMessage({
                      id: Hm,
                      bitmap: km,
                      width: Pm,
                      height: hm,
                      displayWidth: Am,
                      displayHeight: Dm,
                      dataURLOptions: xm.dataURLOptions,
                      maskRegions: bm
                    }, [km])
                  } catch (mm) {
                    km || (km = !0, qd("dropped a frame because the snapshot failed. A canvas that fails every frame records no canvas frames at all", mm)), Lm.set(Hm, !1)
                  }
                }
              })), function(mm) {
                return Pm.apply(this, arguments)
              }))), lm = requestAnimationFrame(Nm))
            };
            lm = requestAnimationFrame(Nm), this.resetObservers = () => {
              var mm;
              Pm(), cancelAnimationFrame(lm), null === (mm = Fm.terminate) || void 0 === mm || mm.call(Fm), this.resetFrameDedup = null
            }
          }
          initCanvasMutationObserver(mm, Hm, Um, dm) {
            this.startRAFTimestamping(), this.startPendingCanvasMutationFlusher();
            const xm = Nd(mm, Hm, Um, !1),
              Am = function(mm, Hm, Um, dm, xm) {
                const Am = [],
                  Dm = Object.getOwnPropertyNames(Hm.CanvasRenderingContext2D.prototype);
                for (const Bm of Dm) try {
                  if ("function" != typeof Hm.CanvasRenderingContext2D.prototype[Bm]) continue;
                  const Dm = Xm(Hm.CanvasRenderingContext2D.prototype, Bm, (function(Am) {
                    return function() {
                      for (var Dm = arguments.length, Pm = new Array(Dm), Lm = 0; Lm < Dm; Lm++) Pm[Lm] = arguments[Lm];
                      return sU(this.canvas, Um, dm, !0) || setTimeout((() => {
                        let Um;
                        try {
                          Um = kd(Pm, Hm, this, xm)
                        } catch (mm) {
                          return
                        }
                        mm(this.canvas, {
                          type: hm["2D"],
                          property: Bm,
                          args: Um
                        })
                      }), 0), Am.apply(this, Pm)
                    }
                  }));
                  Am.push(Dm)
                } catch (xm) {
                  const Dm = aU(Hm.CanvasRenderingContext2D.prototype, Bm, {
                    set(Hm) {
                      sU(this.canvas, Um, dm, !0) || mm(this.canvas, {
                        type: hm["2D"],
                        property: Bm,
                        args: [Hm],
                        setter: !0
                      })
                    }
                  });
                  Am.push(Dm)
                }
                return () => {
                  Am.forEach((mm => mm()))
                }
              }(this.processMutation.bind(this), mm, Hm, Um, dm),
              Dm = function(mm, Hm, Um, dm, xm) {
                const Am = [];
                return void 0 !== Hm.WebGLRenderingContext && Am.push(...sd(Hm.WebGLRenderingContext.prototype, hm.WebGL, mm, Um, dm, Hm, xm)), void 0 !== Hm.WebGL2RenderingContext && Am.push(...sd(Hm.WebGL2RenderingContext.prototype, hm.WebGL2, mm, Um, dm, Hm, xm)), () => {
                  Am.forEach((mm => mm()))
                }
              }(this.processMutation.bind(this), mm, Hm, Um, dm);
            this.resetObservers = () => {
              xm(), Am(), Dm()
            }
          }
          startPendingCanvasMutationFlusher() {
            this.rafIdFlush = requestAnimationFrame((() => this.flushPendingCanvasMutations()))
          }
          startRAFTimestamping() {
            const mm = Hm => {
              this.rafStamps.latestId = Hm, this.rafIdTimestamp = requestAnimationFrame(mm)
            };
            this.rafIdTimestamp = requestAnimationFrame(mm)
          }
          flushPendingCanvasMutations() {
            this.pendingCanvasMutations.forEach(((mm, Hm) => {
              const Um = this.mirror.getId(Hm);
              this.flushPendingCanvasMutationFor(Hm, Um)
            })), this.rafIdFlush = requestAnimationFrame((() => this.flushPendingCanvasMutations()))
          }
          flushPendingCanvasMutationFor(mm, Hm) {
            if (this.frozen || this.locked) return;
            const Um = this.pendingCanvasMutations.get(mm);
            if (!Um || -1 === Hm) return;
            const dm = Um.map((mm => function(mm, Hm) {
                if (null == mm) return {};
                var Um, dm, xm = function(mm, Hm) {
                  if (null == mm) return {};
                  var Um = {};
                  for (var dm in mm)
                    if ({}.hasOwnProperty.call(mm, dm)) {
                      if (Hm.includes(dm)) continue;
                      Um[dm] = mm[dm]
                    } return Um
                }(mm, Hm);
                if (Object.getOwnPropertySymbols) {
                  var Am = Object.getOwnPropertySymbols(mm);
                  for (dm = 0; Am.length > dm; dm++) Hm.includes(Um = Am[dm]) || {}.propertyIsEnumerable.call(mm, Um) && (xm[Um] = mm[Um])
                }
                return xm
              }(mm, Dm))),
              {
                type: xm
              } = Um[0];
            this.mutationCb({
              id: Hm,
              type: xm,
              commands: dm
            }), this.pendingCanvasMutations.delete(mm)
          }
        },
        jd = class {
          constructor(mm) {
            var Hm;
            AH(this, "trackedLinkElements", new WeakSet), AH(this, "pendingDeferredSheets", new Set), AH(this, "mutationCb", void 0), AH(this, "adoptedStyleSheetCb", void 0), AH(this, "maskAllElementAttributes", void 0), AH(this, "maskAttributeFn", void 0), AH(this, "styleMirror", new vU), this.mutationCb = mm.mutationCb, this.adoptedStyleSheetCb = mm.adoptedStyleSheetCb, this.maskAllElementAttributes = null !== (Hm = mm.maskAllElementAttributes) && void 0 !== Hm && Hm, this.maskAttributeFn = mm.maskAttributeFn
          }
          attachLinkElement(mm, Hm) {
            "_cssText" in Hm.attributes && this.mutationCb({
              adds: [],
              removes: [],
              texts: [],
              attributes: [{
                id: Hm.id,
                attributes: Hm.attributes
              }]
            }), this.trackLinkElement(mm)
          }
          beginDeferredLinkInlining(mm, Hm) {
            if (-1 === Hm || !mm.isConnected) return null;
            let Um = null,
              dm = null;
            try {
              dm = mm.sheet, dm && (Um = function(mm) {
                const Hm = [];
                let Um = !1,
                  dm = null;
                const xm = new Map;

                function Am(mm) {
                  const xm = Hm.pop();
                  if ("group" === xm.kind) {
                    if (null === mm) {
                      for (; Hm.length > 0 && "group" === Hm[Hm.length - 1].kind;) Hm.pop();
                      return void Am(null)
                    }
                    const Um = Hm[Hm.length - 1];
                    return Um.parts.push(mm), void(Um.index += 1)
                  }
                  if (!xm.importRule) return Um = !0, void(dm = mm);
                  Dm(Hm[Hm.length - 1], xm.importRule, mm)
                }

                function Dm(mm, Hm, Um) {
                  try {
                    let xm;
                    try {
                      xm = Um || FH(Hm)
                    } catch (mm) {
                      xm = Hm.cssText
                    }
                    try {
                      var dm;
                      xm && (null === (dm = Hm.styleSheet) || void 0 === dm ? void 0 : dm.href) && (xm = ZH(xm, Hm.styleSheet.href))
                    } catch (mm) {}
                    xm && mm.parts.push(xm), mm.index += 1
                  } catch (mm) {
                    Am(null)
                  }
                }

                function Bm(mm) {
                  const Um = mm.rules[mm.index];
                  if ("sheet" === mm.kind && RH(Um)) {
                    const dm = xm.get(Um);
                    return null === dm ? (mm.parts.push(Um.cssText), void(mm.index += 1)) : dm ? void Hm.push({
                      kind: "sheet",
                      sheet: dm.sheet,
                      rules: dm.rules,
                      sheetHref: dm.sheetHref,
                      index: 0,
                      parts: [],
                      importRule: Um
                    }) : void Dm(mm, Um, null)
                  }
                  if (function(mm, Um) {
                      try {
                        const dm = function(mm) {
                          const Hm = mm;
                          if (!Hm.cssRules || 0 === Hm.cssRules.length) return null;
                          if (Hm.media && "string" == typeof Hm.media.mediaText) return `@media ${Hm.media.mediaText} {`;
                          if (lH(mm)) {
                            if ("number" == typeof Hm.type && 1 !== Hm.type) return null;
                            const Um = Hm.style ? Hm.style.cssText : "";
                            return `${mm.selectorText} {${Um?" "+Um:""}`
                          }
                          if ("containerName" in Hm) return "string" != typeof Hm.containerQuery || Hm.containerName && !IH.test(Hm.containerName) ? null : `@container ${Hm.containerName?`${Hm.containerName} `:""}${Hm.containerQuery} {`;
                          if ("string" == typeof Hm.conditionText) {
                            let dm = "";
                            try {
                              var Um;
                              dm = (null === (Um = mm.constructor) || void 0 === Um ? void 0 : Um.name) || ""
                            } catch (mm) {
                              return null
                            }
                            return "" === dm || "Object" === dm || "CSSSupportsRule" === dm ? `@supports ${Hm.conditionText} {` : null
                          }
                          return "string" == typeof Hm.name ? "keyText" in Hm.cssRules[0] ? IH.test(Hm.name) ? `@keyframes ${Hm.name} {` : null : "" === Hm.name ? "@layer {" : NH.test(Hm.name) ? `@layer ${Hm.name} {` : null : null
                        }(mm);
                        if (null === dm) return !1;
                        const xm = Um.sheetHref;
                        return Hm.push({
                          kind: "group",
                          rules: Array.from(mm.cssRules),
                          sheetHref: xm,
                          index: 0,
                          parts: [],
                          prelude: xm ? ZH(dm, xm) : dm,
                          fixColons: "sheet" === Um.kind && lH(mm) && mm.selectorText.includes(":")
                        }), !0
                      } catch (mm) {
                        return !1
                      }
                    }(Um, mm)) return;
                  let dm = Um.cssText;
                  "sheet" === mm.kind && lH(Um) && Um.selectorText.includes(":") && (dm = kH(dm)), mm.parts.push(mm.sheetHref ? ZH(dm, mm.sheetHref) : dm), mm.index += 1
                }
                return function(mm) {
                  try {
                    const Um = mm.rules || mm.cssRules;
                    if (!Um) return !1;
                    wm(Um);
                    let dm = mm.href;
                    !dm && mm.ownerNode && (dm = mm.ownerNode.baseURI);
                    const Am = Array.from(Um);
                    return Hm.push({
                        kind: "sheet",
                        sheet: mm,
                        rules: Am,
                        sheetHref: dm,
                        index: 0,
                        parts: [],
                        importRule: null
                      }),
                      function(mm, Hm) {
                        const Um = [{
                          sheet: Hm,
                          rules: mm,
                          index: 0
                        }];
                        for (; Um.length > 0;) {
                          const Hm = Um[Um.length - 1];
                          if (Hm.index >= Hm.rules.length) {
                            Um.pop();
                            continue
                          }
                          const dm = Hm.rules[Hm.index];
                          if (Hm.index += 1, !RH(dm) || xm.has(dm)) continue;
                          let Am = null;
                          try {
                            Am = dm.styleSheet
                          } catch (mm) {
                            xm.set(dm, null);
                            continue
                          }
                          if (Am && !Um.some((mm => mm.sheet === Am))) try {
                            const mm = Am.rules || Am.cssRules;
                            if (!mm) continue;
                            wm(mm);
                            let Hm = Am.href;
                            !Hm && Am.ownerNode && (Hm = Am.ownerNode.baseURI);
                            const Dm = Array.from(mm);
                            xm.set(dm, {
                              sheet: Am,
                              rules: Dm,
                              sheetHref: Hm
                            }), Um.push({
                              sheet: Am,
                              rules: Dm,
                              index: 0
                            })
                          } catch (mm) {}
                        }
                      }(Am, mm), !0
                  } catch (mm) {
                    return !1
                  }
                }(mm) || (Um = !0), {
                  advance(mm) {
                    if (Um) return !0;
                    const xm = jm();
                    let Dm = mm > 0 ? mm : 1;
                    try {
                      for (; !Um && Dm > 0;) {
                        const Um = Hm[Hm.length - 1];
                        if (Um.index >= Um.rules.length) {
                          let Hm = null;
                          try {
                            if ("group" === Um.kind) {
                              const mm = Um.prelude + Um.parts.join("") + "}";
                              Hm = Um.fixColons ? kH(mm) : mm
                            } else Hm = LH(Um.parts.join(""))
                          } catch (mm) {}
                          Am(Hm)
                        } else {
                          Dm -= 1;
                          try {
                            Bm(Um)
                          } catch (mm) {
                            Am(null)
                          }
                        }
                      }
                    } catch (mm) {
                      Um = !0, dm = null
                    } finally {
                      im(jm() - xm)
                    }
                    return Um
                  },
                  text: () => Um ? dm : null,
                  remainingRules() {
                    if (Um) return 0;
                    let mm = 0;
                    for (const Um of Hm) mm += Um.rules.length - Um.index;
                    return mm
                  }
                }
              }(dm))
            } catch (mm) {}
            if (!Um || !dm) return UH(), null;
            const xm = Um;
            let Am = !1;
            const Dm = {
              sheet: dm,
              invalidate() {
                Am = !0
              }
            };
            this.pendingDeferredSheets.add(Dm);
            let Bm = !1;
            return {
              advance: Um => {
                if (Bm) return !0;
                const Pm = jm(),
                  Lm = om();
                let Fm = !0;
                try {
                  if (Am) return Bm = !0, UH(), !0;
                  if (!xm.advance(Um)) return Fm = !1, !1;
                  Bm = !0;
                  const Dm = xm.text();
                  if (!mm.isConnected) return !0;
                  let Pm = null;
                  try {
                    Pm = mm.sheet
                  } catch (mm) {}
                  return Pm !== dm ? (UH(), !0) : Dm ? (this.emitCssTextMutation(mm, Hm, Dm), !0) : (UH(), !0)
                } finally {
                  Fm && this.pendingDeferredSheets.delete(Dm), zm(hm = jm() - Pm, null != (bm = Lm) ? bm : Zm) || (Wm.totalMs += hm, hm > Wm.slowestSliceMs && (Wm.slowestSliceMs = hm))
                }
                var hm, bm
              },
              remainingRules: () => xm.remainingRules(),
              discard: () => {
                this.pendingDeferredSheets.delete(Dm)
              }
            }
          }
          onCssomSheetMutation(mm) {
            if (mm && 0 !== this.pendingDeferredSheets.size)
              for (const Hm of this.pendingDeferredSheets) Hm.sheet === mm && (this.pendingDeferredSheets.delete(Hm), Hm.invalidate())
          }
          inlineDeferredLinkElement(mm, Hm) {
            var Um;
            null === (Um = this.beginDeferredLinkInlining(mm, Hm)) || void 0 === Um || Um.advance(1 / 0)
          }
          emitCssTextMutation(mm, Hm, Um) {
            this.mutationCb({
              adds: [],
              removes: [],
              texts: [],
              attributes: [{
                id: Hm,
                attributes: {
                  _cssText: QH({
                    element: mm,
                    name: "_cssText",
                    value: Um,
                    maskAllElementAttributes: this.maskAllElementAttributes,
                    maskAttributeFn: this.maskAttributeFn
                  })
                }
              }]
            })
          }
          trackLinkElement(mm) {
            this.trackedLinkElements.has(mm) || (this.trackedLinkElements.add(mm), this.trackStylesheetInLinkElement(mm))
          }
          adoptStyleSheets(mm, Hm) {
            if (0 === mm.length) return;
            const Um = {
                id: Hm,
                styleIds: []
              },
              dm = [];
            for (const xm of mm) {
              let mm;
              if (this.styleMirror.has(xm)) mm = this.styleMirror.getId(xm);
              else {
                const Hm = this.styleMirror.add(xm);
                mm = Hm;
                const Um = jm();
                try {
                  Ym((() => {
                    try {
                      const mm = xm.rules || xm.cssRules;
                      mm && wm(mm)
                    } catch (mm) {}
                    dm.push({
                      styleId: Hm,
                      rules: Array.from(xm.rules || CSSRule, ((mm, Hm) => ({
                        rule: aH(mm, xm.href),
                        index: Hm
                      })))
                    })
                  }))
                } finally {
                  im(jm() - Um)
                }
              }
              Um.styleIds.push(mm)
            }
            dm.length > 0 && (Um.styles = dm), this.adoptedStyleSheetCb(Um)
          }
          reset() {
            this.styleMirror.reset(), this.trackedLinkElements = new WeakSet, this.pendingDeferredSheets.clear(), YH.forEach((mm => mm.abort())), YH.clear()
          }
          trackStylesheetInLinkElement(mm) {}
        },
        Zd = class {
          constructor() {
            AH(this, "nodeMap", new WeakMap), AH(this, "active", !1)
          }
          inOtherBuffer(mm, Hm) {
            const Um = this.nodeMap.get(mm);
            return Um && Array.from(Um).some((mm => mm !== Hm))
          }
          add(mm, Hm) {
            this.active || (this.active = !0, requestAnimationFrame((() => {
              this.nodeMap = new WeakMap, this.active = !1
            }))), this.nodeMap.set(mm, (this.nodeMap.get(mm) || new Set).add(Hm))
          }
          destroy() {}
        },
        Cd = !1;
      try {
        if (2 !== Array.from([1], (mm => 2 * mm))[0]) {
          var nd;
          const mm = document.createElement("iframe");
          document.body.appendChild(mm), Array.from = (null === (nd = mm.contentWindow) || void 0 === nd ? void 0 : nd.Array.from) || Array.from, document.body.removeChild(mm)
        }
      } catch (mm) {
        console.debug("Unable to override Array.from", mm)
      }
      var od = new sH,
        zd = new Set([Pm.Mutation, Pm.MediaInteraction, Pm.StyleSheetRule, Pm.CanvasMutation, Pm.Font, Pm.Log, Pm.StyleDeclaration, Pm.AdoptedStyleSheet]);

      function Jd(mm) {
        const Hm = window;
        if ("function" == typeof Hm.requestIdleCallback) {
          const Um = Hm.requestIdleCallback(mm, {
            timeout: 2e3
          });
          return {
            cancel() {
              var mm;
              return null === (mm = Hm.cancelIdleCallback) || void 0 === mm ? void 0 : mm.call(Hm, Um)
            }
          }
        }
        const Um = setTimeout(mm, 250);
        return {
          cancel: () => clearTimeout(Um)
        }
      }

      function ud() {
        let mm, Hm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          Um = !1,
          xm = !1;
        const {
          emit: Am,
          checkoutEveryNms: Dm,
          checkoutEveryNth: Lm,
          blockClass: Fm = "rr-block",
          blockSelector: hm = null,
          ignoreClass: bm = "rr-ignore",
          ignoreSelector: am = null,
          maskTextClass: km = "rr-mask",
          maskTextSelector: Rm = null,
          inlineStylesheet: lm = !0,
          inlineStylesheetBudgetRules: Im,
          maskAllInputs: Nm,
          maskInputOptions: sm,
          slimDOMOptions: pm,
          maskInputFn: Mm,
          maskTextFn: Km,
          maskAllElementAttributes: Qm = !1,
          maskAttributeFn: qm,
          hooks: cm,
          packFn: Xm,
          sampling: jm = {},
          dataURLOptions: Zm = {},
          canvasResolutionScale: Cm,
          canvasMasking: om,
          mousemoveWait: zm,
          recordDOM: Jm = !0,
          recordCanvas: um = !1,
          recordCrossOriginIframes: Tm = !1,
          recordAfter: em = ("DOMContentLoaded" === Hm.recordAfter ? Hm.recordAfter : "load"),
          userTriggeredOnInput: Sm = !1,
          collectFonts: rm = !1,
          inlineImages: gm = !1,
          plugins: ym,
          keepIframeSrcFn: Em = () => !1,
          ignoreCSSAttributes: Vm = new Set([]),
          attributeFilter: Wm,
          errorHandler: Gm
        } = Hm;
        ! function(mm) {
          ZU = mm
        }(Gm);
        const wm = dm({
            type: "image/webp",
            quality: .4,
            maxBase64ImageLength: 1048576
          }, Zm),
          Ym = !Tm || window.parent === window;
        let im = !1;
        if (!Ym) try {
          window.parent.document && (im = !1)
        } catch (Hm) {
          im = !0
        }
        if (Ym && !Am) throw new Error("emit function is required");
        if (!Ym && !im) return () => {};
        void 0 !== zm && void 0 === jm.mousemove && (jm.mousemove = zm), od.reset();
        const mH = !0 === Nm ? {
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
          } : void 0 !== sm ? sm : {
            password: !0
          },
          UH = xU(void 0 !== pm && pm);
        let xH;
        ! function() {
          let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
          "NodeList" in mm && !mm.NodeList.prototype.forEach && (mm.NodeList.prototype.forEach = [].forEach), "DOMTokenList" in mm && !mm.DOMTokenList.prototype.forEach && (mm.DOMTokenList.prototype.forEach = [].forEach)
        }();
        let AH = 0;
        const DH = new Map;
        let BH, PH;
        const LH = mm => {
          for (const Hm of ym || []) Hm.eventProcessor && (mm = Hm.eventProcessor(mm));
          return Xm && !im && (mm = Xm(mm)), mm
        };
        cd = (mm, Hm) => {
          var Um;
          const dm = mm;
          if (dm.timestamp = kU(), !(null === (Um = eU[0]) || void 0 === Um ? void 0 : Um.isFrozen()) || dm.type === Bm.FullSnapshot || dm.type === Bm.IncrementalSnapshot && zd.has(dm.data.source) || eU.forEach((mm => mm.unfreeze())), Ym) null == Am || Am(LH(dm), Hm);
          else if (im) {
            const mm = {
              type: "rrweb",
              event: LH(dm),
              origin: window.location.origin,
              isCheckout: Hm
            };
            window.parent.postMessage(mm, "*")
          }
          if (dm.type === Bm.FullSnapshot) xH = dm, AH = 0;
          else if (dm.type === Bm.IncrementalSnapshot) {
            if (dm.data.source === Pm.Mutation && dm.data.isAttachIframe) return;
            AH++, (Lm && AH >= Lm || Dm && dm.timestamp - xH.timestamp > Dm) && vd(!0)
          }
        };
        const FH = mm => {
            if (mm.removes && mm.removes.length > 0) {
              const Hm = mm.adds.length > 0 ? new Set(mm.adds.map((mm => mm.node.id))) : null,
                Um = new Set;
              if (mm.adds.length > 0)
                for (const dm of mm.adds) {
                  const mm = od.getNode(dm.node.id);
                  mm && "IFRAME" === mm.nodeName && Um.add(mm)
                }
              mm.removes.forEach((mm => {
                let {
                  id: dm
                } = mm;
                if (Hm && Hm.has(dm)) return;
                const xm = kH.getIframeElementById(dm);
                xm && Um.has(xm) ? kH.forgetIframeId(dm) : (null == BH || BH(dm), kH.removeIframeById(dm))
              })), null == PH || PH(), kH.cleanupDetachedIframes()
            }
            cd({
              type: Bm.IncrementalSnapshot,
              data: dm({
                source: Pm.Mutation
              }, mm)
            })
          },
          hH = mm => cd({
            type: Bm.IncrementalSnapshot,
            data: dm({
              source: Pm.Scroll
            }, mm)
          }),
          bH = mm => cd({
            type: Bm.IncrementalSnapshot,
            data: dm({
              source: Pm.CanvasMutation
            }, mm)
          }),
          aH = new jd({
            mutationCb: FH,
            adoptedStyleSheetCb: mm => cd({
              type: Bm.IncrementalSnapshot,
              data: dm({
                source: Pm.AdoptedStyleSheet
              }, mm)
            }),
            maskAllElementAttributes: Qm,
            maskAttributeFn: qm
          }),
          kH = new Hd({
            mirror: od,
            mutationCb: FH,
            stylesheetManager: aH,
            recordCrossOriginIframes: Tm,
            wrappedEmit: cd
          });
        for (const dm of ym || []) dm.getMirror && dm.getMirror({
          nodeMirror: od,
          crossOriginIframeMirror: kH.crossOriginIframeMirror,
          crossOriginIframeStyleMirror: kH.crossOriginIframeStyleMirror
        });
        const RH = new Zd,
          lH = null == om ? void 0 : om.configured;
        Xd = new td({
          recordCanvas: um,
          mutationCb: bH,
          win: window,
          blockClass: Fm,
          blockSelector: hm,
          mirror: od,
          sampling: jm.canvas,
          dataURLOptions: wm,
          resolutionScale: Cm,
          canvasMasking: om
        });
        const IH = new Ud({
          mutationCb: FH,
          scrollCb: hH,
          bypassOptions: {
            blockClass: Fm,
            blockSelector: hm,
            maskTextClass: km,
            maskTextSelector: Rm,
            inlineStylesheet: lm,
            maskInputOptions: mH,
            dataURLOptions: wm,
            maskTextFn: Km,
            maskInputFn: Mm,
            maskAllElementAttributes: Qm,
            maskAttributeFn: qm,
            recordCanvas: um,
            canvasMaskingConfigured: lH,
            inlineImages: gm,
            sampling: jm,
            slimDOMOptions: UH,
            iframeManager: kH,
            stylesheetManager: aH,
            canvasManager: Xd,
            keepIframeSrcFn: Em,
            processedNodeManager: RH,
            attributeFilter: Wm
          },
          mirror: od
        });
        vd = function() {
          let Hm = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          if (Jm) {
            Om(Im);
            try {
              if (cd({
                  type: Bm.Meta,
                  data: {
                    href: window.location.href,
                    width: IU(),
                    height: lU()
                  }
                }, Hm), Um) return;
              null == mm || mm.cancel(), mm = void 0, aH.reset(), IH.init(), eU.forEach((mm => mm.lock()));
              let dm = null,
                xm = [];
              try {
                dm = function(mm, Hm) {
                  const {
                    mirror: Um = new sH,
                    blockClass: dm = "rr-block",
                    blockSelector: xm = null,
                    maskTextClass: Am = "rr-mask",
                    maskTextSelector: Dm = null,
                    inlineStylesheet: Bm = !0,
                    inlineImages: Pm = !1,
                    recordCanvas: Lm = !1,
                    canvasMaskingConfigured: Fm,
                    maskAllInputs: hm = !1,
                    maskTextFn: bm,
                    maskInputFn: am,
                    maskAllElementAttributes: km = !1,
                    maskAttributeFn: Rm,
                    slimDOM: lm = !1,
                    dataURLOptions: Im,
                    preserveWhiteSpace: Nm,
                    onSerialize: sm,
                    onIframeLoad: pm,
                    iframeLoadTimeout: Mm,
                    onIframeListenerRegistered: Km,
                    onStylesheetLoad: Qm,
                    stylesheetLoadTimeout: qm,
                    keepIframeSrcFn: cm = () => !1,
                    maxDepth: Xm,
                    inlineStylesheetBudgetRules: tm
                  } = Hm || {}, jm = !0 === hm ? {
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
                  } : !1 === hm ? {
                    password: !0
                  } : hm, Zm = xU(lm);
                  Om(tm);
                  try {
                    return dU(mm, {
                      doc: mm,
                      mirror: Um,
                      blockClass: dm,
                      blockSelector: xm,
                      maskTextClass: Am,
                      maskTextSelector: Dm,
                      skipChild: !1,
                      inlineStylesheet: Bm,
                      maskInputOptions: jm,
                      maskTextFn: bm,
                      maskInputFn: am,
                      maskAllElementAttributes: km,
                      maskAttributeFn: Rm,
                      slimDOMOptions: Zm,
                      dataURLOptions: Im,
                      inlineImages: Pm,
                      recordCanvas: Lm,
                      canvasMaskingConfigured: Fm,
                      preserveWhiteSpace: Nm,
                      onSerialize: sm,
                      onIframeLoad: pm,
                      iframeLoadTimeout: Mm,
                      onIframeListenerRegistered: Km,
                      onStylesheetLoad: Qm,
                      stylesheetLoadTimeout: qm,
                      keepIframeSrcFn: cm,
                      newlyAddedElement: !1,
                      maxDepth: Xm
                    })
                  } finally {
                    fm()
                  }
                }(document, {
                  mirror: od,
                  blockClass: Fm,
                  blockSelector: hm,
                  maskTextClass: km,
                  maskTextSelector: Rm,
                  inlineStylesheet: lm,
                  maskAllInputs: mH,
                  inlineStylesheetBudgetRules: Im,
                  maskTextFn: Km,
                  maskInputFn: Mm,
                  maskAllElementAttributes: Qm,
                  maskAttributeFn: qm,
                  slimDOM: UH,
                  dataURLOptions: wm,
                  recordCanvas: um,
                  canvasMaskingConfigured: lH,
                  inlineImages: gm,
                  onSerialize(mm) {
                    QU(mm, od) && kH.addIframe(mm), qU(mm, od) && aH.trackLinkElement(mm), cU(mm) && IH.addShadowRoot(tm.shadowRoot(mm), document)
                  },
                  onIframeLoad(mm, Hm) {
                    kH.attachIframe(mm, Hm), IH.observeAttachShadow(mm)
                  },
                  onIframeListenerRegistered(mm, Hm) {
                    kH.registerLoadListenerDisposer(mm, Hm)
                  },
                  onStylesheetLoad(mm, Hm) {
                    aH.attachLinkElement(mm, Hm)
                  },
                  keepIframeSrcFn: Em
                })
              } finally {
                xm = HH()
              }
              if (Um) return;
              if (!dm) return console.warn("Failed to snapshot the document");
              if (cd({
                  type: Bm.FullSnapshot,
                  data: {
                    node: dm,
                    initialOffset: RU(window)
                  }
                }, Hm), Um) return;
              if (eU.forEach((mm => mm.unlock())), Xd.onFullSnapshot(), xm.length) {
                const Hm = function(mm, Hm, Um) {
                  let dm = !1,
                    xm = null,
                    Am = 0,
                    Dm = null;
                  const Bm = () => null !== Dm || mm.length > Am,
                    Pm = () => {
                      const Um = mm[Am];
                      mm[Am] = null, Am += 1, Um && PU((() => {
                        Dm = Hm.beginDeferredLinkInlining(Um, od.getId(Um))
                      }))
                    },
                    Lm = () => {
                      if (!Dm) return;
                      const mm = Dm;
                      let Hm = !0;
                      PU((() => {
                        Hm = mm.advance(200)
                      })), Hm && (Dm = null)
                    },
                    Fm = mm => {
                      if (xm = null, dm) return;
                      let Hm = 0;
                      do {
                        try {
                          Dm || Pm(), Lm()
                        } catch (mm) {
                          null == Dm || Dm.discard(), Dm = null, dH(1)
                        }
                        Hm += 1
                      } while (!dm && Bm() && (mm ? !mm.didTimeout && mm.timeRemaining() > 5 : 10 > Hm));
                      dm || (Bm() ? xm = Jd(Fm) : Um())
                    };
                  return xm = Jd(Fm), {
                    cancel() {
                      dm = !0, null == Dm || Dm.discard(), Dm = null, null == xm || xm.cancel(), xm = null
                    },
                    flush() {
                      if (dm) return;
                      dm = !0, null == xm || xm.cancel(), xm = null;
                      let Hm = 0,
                        Fm = 0;
                      for (; Bm() && 50 > Hm;) {
                        Dm || Pm();
                        const Um = Dm;
                        if (Um)
                          if (Math.floor(Um.remainingRules() / 200) + 1 > 50 - Hm) Um.discard(), Dm = null, Fm += 1;
                          else {
                            try {
                              Lm()
                            } catch (mm) {
                              null == Dm || Dm.discard(), Dm = null, Fm += 1
                            }
                            Hm += 1
                          }
                      }
                      if (Bm() || Fm > 0) {
                        let Hm = Fm + (null !== Dm ? 1 : 0);
                        for (let Um = Am; mm.length > Um; Um++) null !== mm[Um] && (Hm += 1);
                        dH(Hm), null == Dm || Dm.discard(), Dm = null
                      }
                      Um()
                    }
                  }
                }(xm, aH, (() => {
                  mm === Hm && (mm = void 0)
                }));
                mm = Hm
              }
              Tm && kH.reattachIframes(), document.adoptedStyleSheets && document.adoptedStyleSheets.length > 0 && aH.adoptStyleSheets(document.adoptedStyleSheets, od.getId(document))
            } finally {
              fm()
            }
          }
        };
        try {
          const Hm = [];
          Hm.push(DU("pagehide", (() => {
            try {
              null == mm || mm.flush()
            } catch (Hm) {}
            mm = void 0
          }), window));
          for (const mm of ["visibilitychange", "freeze", "resume"]) Hm.push(DU(mm, nm, document));
          BH = mm => {
            const Um = DH.get(mm);
            Um && (Um.forEach((mm => {
              PU(mm);
              const Um = Hm.indexOf(mm); - 1 !== Um && Hm.splice(Um, 1)
            })), DH.delete(mm))
          }, PH = () => {
            for (const [Hm] of DH) {
              const Um = od.getNode(Hm);
              if (Um) try {
                Um.contentDocument && Um.contentDocument.defaultView || null == BH || BH(Hm)
              } catch (mm) {
                null == BH || BH(Hm)
              } else null == BH || BH(Hm)
            }
          };
          const Am = mm => {
            var Hm;
            return TU(wU)({
              mutationCb: FH,
              mousemoveCb: (mm, Hm) => cd({
                type: Bm.IncrementalSnapshot,
                data: {
                  source: Hm,
                  positions: mm
                }
              }),
              mouseInteractionCb: mm => cd({
                type: Bm.IncrementalSnapshot,
                data: dm({
                  source: Pm.MouseInteraction
                }, mm)
              }),
              scrollCb: hH,
              viewportResizeCb: mm => cd({
                type: Bm.IncrementalSnapshot,
                data: dm({
                  source: Pm.ViewportResize
                }, mm)
              }),
              inputCb: mm => cd({
                type: Bm.IncrementalSnapshot,
                data: dm({
                  source: Pm.Input
                }, mm)
              }),
              mediaInteractionCb: mm => cd({
                type: Bm.IncrementalSnapshot,
                data: dm({
                  source: Pm.MediaInteraction
                }, mm)
              }),
              styleSheetRuleCb: mm => cd({
                type: Bm.IncrementalSnapshot,
                data: dm({
                  source: Pm.StyleSheetRule
                }, mm)
              }),
              styleDeclarationCb: mm => cd({
                type: Bm.IncrementalSnapshot,
                data: dm({
                  source: Pm.StyleDeclaration
                }, mm)
              }),
              canvasMutationCb: bH,
              fontCb: mm => cd({
                type: Bm.IncrementalSnapshot,
                data: dm({
                  source: Pm.Font
                }, mm)
              }),
              selectionCb(mm) {
                cd({
                  type: Bm.IncrementalSnapshot,
                  data: dm({
                    source: Pm.Selection
                  }, mm)
                })
              },
              customElementCb(mm) {
                cd({
                  type: Bm.IncrementalSnapshot,
                  data: dm({
                    source: Pm.CustomElement
                  }, mm)
                })
              },
              blockClass: Fm,
              ignoreClass: bm,
              ignoreSelector: am,
              maskTextClass: km,
              maskTextSelector: Rm,
              maskInputOptions: mH,
              inlineStylesheet: lm,
              sampling: jm,
              recordDOM: Jm,
              recordCanvas: um,
              canvasMaskingConfigured: lH,
              inlineImages: gm,
              userTriggeredOnInput: Sm,
              collectFonts: rm,
              doc: mm,
              maskInputFn: Mm,
              maskTextFn: Km,
              maskAllElementAttributes: Qm,
              maskAttributeFn: qm,
              keepIframeSrcFn: Em,
              blockSelector: hm,
              slimDOMOptions: UH,
              dataURLOptions: wm,
              mirror: od,
              iframeManager: kH,
              stylesheetManager: aH,
              shadowDomManager: IH,
              processedNodeManager: RH,
              canvasManager: Xd,
              ignoreCSSAttributes: Vm,
              attributeFilter: Wm,
              plugins: (null == ym || null === (Hm = ym.filter((mm => mm.observer))) || void 0 === Hm ? void 0 : Hm.map((mm => ({
                name: mm.name,
                observer: mm.observer,
                options: mm.options,
                callback: Hm => cd({
                  type: Bm.Plugin,
                  data: {
                    plugin: mm.name,
                    payload: Hm
                  }
                })
              })))) || []
            }, cm)
          };
          kH.addLoadListener((mm => {
            try {
              const Um = od.getId(mm),
                dm = Am(mm.contentDocument);
              if ("function" == typeof dm && (Hm.push(dm), -1 !== Um)) {
                let mm = DH.get(Um);
                mm || (mm = new Set, DH.set(Um, mm)), mm.add(dm)
              }
            } catch (Hm) {
              console.warn(Hm)
            }
          })), kH.addPageHideListener((mm => {
            const Hm = od.getId(mm);
            null == BH || BH(Hm), yU(mm)
          }));
          let Dm = -1;
          const Lm = mm => cd({
              type: Bm.Custom,
              data: {
                tag: "rrweb/fullscreen",
                payload: mm
              }
            }),
            Im = () => {
              var mm, Hm, Um, dm;
              const xm = document,
                Am = null !== (mm = null !== (Hm = null !== (Um = null !== (dm = xm.fullscreenElement) && void 0 !== dm ? dm : xm.webkitFullscreenElement) && void 0 !== Um ? Um : xm.mozFullScreenElement) && void 0 !== Hm ? Hm : xm.msFullscreenElement) && void 0 !== mm ? mm : null,
                Bm = Am ? od.getId(Am) : -1;
              Bm !== Dm && (-1 !== Dm && Lm({
                id: Dm,
                enter: !1
              }), Dm = Bm, -1 !== Bm && Lm({
                id: Bm,
                enter: !0
              }))
            },
            Nm = () => {
              if (Um || xm) return;
              if (xm = !0, vd(), Um) return;
              const mm = Am(document);
              Um ? "function" == typeof mm && LU([mm]) : ("function" == typeof mm && Hm.push(mm), Hm.push(DU("fullscreenchange", Im)), Hm.push(DU("webkitfullscreenchange", Im)), Hm.push(DU("mozfullscreenchange", Im)), Hm.push(DU("MSFullscreenChange", Im)), Cd = !0)
            };
          return ["interactive", "complete"].includes(document.readyState) ? Nm() : (Hm.push(DU("DOMContentLoaded", (() => {
            cd({
              type: Bm.DomContentLoaded,
              data: {}
            }), "DOMContentLoaded" === em && setTimeout(Nm, 0)
          }))), Hm.push(DU("load", (() => {
            cd({
              type: Bm.Load,
              data: {}
            }), "load" === em && Nm()
          }), window))), () => {
            Um = !0;
            try {
              null == mm || mm.flush()
            } catch (Hm) {}
            mm = void 0, LU(Hm), RH.destroy(), kH.removeLoadListener(), kH.destroy(), DH.clear(), IH.reset(), od.reset(), Cd = !1, ZU = void 0
          }
        } catch (Hm) {
          console.warn(Hm)
        }
      }
      ud.addCustomEvent = (mm, Hm) => {
        if (!Cd) throw new Error("please add custom event after start recording");
        cd({
          type: Bm.Custom,
          data: {
            tag: mm,
            payload: Hm
          }
        })
      }, ud.freezePage = () => {
        eU.forEach((mm => mm.freeze()))
      }, ud.takeFullSnapshot = mm => {
        if (!Cd) throw new Error("please take full snapshot after start recording");
        vd(mm)
      }, ud.isRecording = () => Cd, ud.mirror = od, "Mobile".toLowerCase(), "Tablet".toLowerCase(), new RegExp("Xbox", "i"), new RegExp("Nintendo", "i"), new RegExp("PlayStation", "i"), new RegExp("Windows", "i"), Date, Date, new RegExp(/[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi.source, "i");
      var Td = /[a-z][a-z0-9+.-]{0,63}:\/\//i;
      new RegExp(`^${Td.source}`, "i"), new RegExp(Td.source, "gi"), "0".repeat(32), "0".repeat(16);
      var ed = Object.create(null);

      function Sd(mm) {
        return Sd = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(mm) {
          return typeof mm
        } : function(mm) {
          return mm && "function" == typeof Symbol && mm.constructor === Symbol && mm !== Symbol.prototype ? "symbol" : typeof mm
        }, Sd(mm)
      }

      function rd(mm, Hm, Um) {
        return (Hm = function(mm) {
          var Hm = function(mm) {
            if ("object" != Sd(mm) || !mm) return mm;
            var Hm = mm[Symbol.toPrimitive];
            if (void 0 !== Hm) {
              var Um = Hm.call(mm, "string");
              if ("object" != Sd(Um)) return Um;
              throw new TypeError("@@toPrimitive must return a primitive value.")
            }
            return String(mm)
          }(mm);
          return "symbol" == Sd(Hm) ? Hm : Hm + ""
        }(Hm)) in mm ? Object.defineProperty(mm, Hm, {
          value: Um,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : mm[Hm] = Um, mm
      }
      ed.Node = Object.create(null), ed.ShadowRoot = Object.create(null), ed.MutationObserver = Object.create(null), ed.Element = Object.create(null);
      var gd = class {
          constructor(mm) {
            rd(this, "fileName", void 0), rd(this, "functionName", void 0), rd(this, "lineNumber", void 0), rd(this, "columnNumber", void 0), this.fileName = mm.fileName || "", this.functionName = mm.functionName || "", this.lineNumber = mm.lineNumber, this.columnNumber = mm.columnNumber
          }
          toString() {
            const mm = this.lineNumber || "",
              Hm = this.columnNumber || "";
            return this.functionName ? `${this.functionName} (${this.fileName}:${mm}:${Hm})` : `${this.fileName}:${mm}:${Hm}`
          }
        },
        yd = /(^|@)\S+:\d+/,
        Ed = /^\s*at .*(\S+:\d+|\(native\))/m,
        Vd = /^(eval@)?(\[native code])?$/,
        Wd = {
          parse(mm) {
            return mm ? void 0 !== mm.stacktrace || void 0 !== mm["opera#sourceloc"] ? this.parseOpera(mm) : mm.stack && mm.stack.match(Ed) ? this.parseV8OrIE(mm) : mm.stack ? this.parseFFOrSafari(mm) : [] : []
          },
          extractLocation(mm) {
            if (-1 === mm.indexOf(":")) return [mm];
            const Hm = /(.+?)(?::(\d+))?(?::(\d+))?$/.exec(mm.replace(/[()]/g, ""));
            if (!Hm) throw new Error(`Cannot parse given url: ${mm}`);
            return [Hm[1], Hm[2] || void 0, Hm[3] || void 0]
          },
          parseV8OrIE(mm) {
            return mm.stack.split("\n").filter((function(mm) {
              return !!mm.match(Ed)
            }), this).map((function(mm) {
              mm.indexOf("(eval ") > -1 && (mm = mm.replace(/eval code/g, "eval").replace(/(\(eval at [^()]*)|(\),.*$)/g, ""));
              let Hm = mm.replace(/^\s+/, "").replace(/\(eval code/g, "(");
              const Um = Hm.match(/ (\((.+):(\d+):(\d+)\)$)/);
              Hm = Um ? Hm.replace(Um[0], "") : Hm;
              const dm = Hm.split(/\s+/).slice(1),
                xm = this.extractLocation(Um ? Um[1] : dm.pop());
              return new gd({
                functionName: dm.join(" ") || void 0,
                fileName: ["eval", "<anonymous>"].indexOf(xm[0]) > -1 ? void 0 : xm[0],
                lineNumber: xm[1],
                columnNumber: xm[2]
              })
            }), this)
          },
          parseFFOrSafari(mm) {
            return mm.stack.split("\n").filter((function(mm) {
              return !mm.match(Vd)
            }), this).map((function(mm) {
              if (mm.indexOf(" > eval") > -1 && (mm = mm.replace(/ line (\d+)(?: > eval line \d+)* > eval:\d+:\d+/g, ":$1")), -1 === mm.indexOf("@") && -1 === mm.indexOf(":")) return new gd({
                functionName: mm
              });
              {
                const Hm = /((.*".+"[^@]*)?[^@]*)(?:@)/,
                  Um = mm.match(Hm),
                  dm = Um && Um[1] ? Um[1] : void 0,
                  xm = this.extractLocation(mm.replace(Hm, ""));
                return new gd({
                  functionName: dm,
                  fileName: xm[0],
                  lineNumber: xm[1],
                  columnNumber: xm[2]
                })
              }
            }), this)
          },
          parseOpera(mm) {
            return !mm.stacktrace || mm.message.indexOf("\n") > -1 && mm.message.split("\n").length > mm.stacktrace.split("\n").length ? this.parseOpera9(mm) : mm.stack ? this.parseOpera11(mm) : this.parseOpera10(mm)
          },
          parseOpera9(mm) {
            const Hm = /Line (\d+).*script (?:in )?(\S+)/i,
              Um = mm.message.split("\n"),
              dm = [];
            for (let xm = 2, Am = Um.length; Am > xm; xm += 2) {
              const mm = Hm.exec(Um[xm]);
              mm && dm.push(new gd({
                fileName: mm[2],
                lineNumber: parseFloat(mm[1])
              }))
            }
            return dm
          },
          parseOpera10(mm) {
            const Hm = /Line (\d+).*script (?:in )?(\S+)(?:: In function (\S+))?$/i,
              Um = mm.stacktrace.split("\n"),
              dm = [];
            for (let xm = 0, Am = Um.length; Am > xm; xm += 2) {
              const mm = Hm.exec(Um[xm]);
              mm && dm.push(new gd({
                functionName: mm[3] || void 0,
                fileName: mm[2],
                lineNumber: parseFloat(mm[1])
              }))
            }
            return dm
          },
          parseOpera11(mm) {
            return mm.stack.split("\n").filter((function(mm) {
              return !!mm.match(yd) && !mm.match(/^Error created at/)
            }), this).map((function(mm) {
              const Hm = mm.split("@"),
                Um = this.extractLocation(Hm.pop());
              return new gd({
                functionName: (Hm.shift() || "").replace(/<anonymous function(: (\w+))?>/, "$2").replace(/\([^)]*\)/g, "") || void 0,
                fileName: Um[0],
                lineNumber: Um[1],
                columnNumber: Um[2]
              })
            }), this)
          }
        };

      function Od(mm) {
        if (!mm || !mm.outerHTML) return "";
        let Hm = "";
        for (; mm.parentElement;) {
          let Um = mm.localName;
          if (!Um) break;
          Um = Um.toLowerCase();
          const dm = mm.parentElement,
            xm = [];
          if (dm.children && dm.children.length > 0)
            for (let mm = 0; dm.children.length > mm; mm++) {
              const Hm = dm.children[mm];
              Hm.localName && Hm.localName.toLowerCase && Hm.localName.toLowerCase() === Um && xm.push(Hm)
            }
          xm.length > 1 && (Um += `:eq(${xm.indexOf(mm)})`), Hm = Um + (Hm ? ">" + Hm : ""), mm = dm
        }
        return Hm
      }

      function fd(mm) {
        return Array.isArray(mm)
      }

      function Gd(mm) {
        return "object" == typeof mm && null !== mm && !fd(mm)
      }

      function wd(mm, Hm) {
        if (0 === Hm) return !0;
        const Um = Object.keys(mm);
        for (const dm of Um)
          if (Gd(mm[dm]) && wd(mm[dm], Hm - 1)) return !0;
        return !1
      }

      function Yd(mm, Hm) {
        const Um = {
          numOfKeysLimit: 50,
          depthOfLimit: 4
        };
        Object.assign(Um, Hm);
        const dm = [],
          xm = [];
        return JSON.stringify(mm, (function(mm, Hm) {
          if (dm.length > 0) {
            const Um = dm.indexOf(this);
            ~Um ? dm.splice(Um + 1) : dm.push(this), ~Um ? xm.splice(Um, 1 / 0, mm) : xm.push(mm), ~dm.indexOf(Hm) && (Hm = dm[0] === Hm ? "[Circular ~]" : "[Circular ~." + xm.slice(0, dm.indexOf(Hm)).join(".") + "]")
          } else dm.push(Hm);
          if (null === Hm) return Hm;
          if (void 0 === Hm) return "undefined";
          if (Gd(Am = Hm) && Object.keys(Am).length > Um.numOfKeysLimit || "function" == typeof Am || Gd(Am) && wd(Am, Um.depthOfLimit)) return function(mm) {
            let Hm = mm.toString();
            return Um.stringLengthLimit && Hm.length > Um.stringLengthLimit && (Hm = `${Hm.slice(0,Um.stringLengthLimit)}...`), Hm
          }(Hm);
          var Am;
          if ("bigint" == typeof Hm) return Hm.toString() + "n";
          if (Hm instanceof Event) {
            const mm = {};
            for (const Um in Hm) {
              const dm = Hm[Um];
              mm[Um] = fd(dm) ? Od(dm.length ? dm[0] : null) : dm
            }
            return mm
          }
          return Hm instanceof Node ? Hm instanceof HTMLElement ? Hm ? Hm.outerHTML : "" : Hm.nodeName : Hm instanceof Error ? Hm.stack ? Hm.stack + "\nEnd of stack for Error object" : Hm.name + ": " + Hm.message : Hm
        }))
      }
      var mx = {
        level: ["assert", "clear", "count", "countReset", "debug", "dir", "dirxml", "error", "group", "groupCollapsed", "groupEnd", "info", "log", "table", "time", "timeEnd", "timeLog", "trace", "warn"],
        lengthThreshold: 1e3,
        logger: "console"
      };

      function Hx(mm, Hm, Um) {
        const dm = Um ? Object.assign({}, mx, Um) : mx,
          xm = dm.logger;
        if (!xm) return () => {};
        let Am;
        Am = "string" == typeof xm ? Hm[xm] : xm;
        let Dm = 0,
          Bm = !1,
          Pm = !0;
        const Lm = [];
        if (dm.level.includes("error")) {
          const Um = Hm => {
            const Um = Hm.message;
            mm({
              level: "error",
              trace: Wd.parse(Hm.error).map((mm => mm.toString())),
              payload: [Yd(Um, dm.stringifyOptions)]
            })
          };
          Hm.addEventListener("error", Um), Lm.push((() => {
            Hm.removeEventListener("error", Um)
          }));
          const xm = Hm => {
            let Um, xm;
            Hm.reason instanceof Error ? (Um = Hm.reason, xm = [Yd(`Uncaught (in promise) ${Um.name}: ${Um.message}`, dm.stringifyOptions)]) : (Um = new Error, xm = [Yd("Uncaught (in promise)", dm.stringifyOptions), Yd(Hm.reason, dm.stringifyOptions)]), mm({
              level: "error",
              trace: Wd.parse(Um).map((mm => mm.toString())),
              payload: xm
            })
          };
          Hm.addEventListener("unhandledrejection", xm), Lm.push((() => {
            Hm.removeEventListener("unhandledrejection", xm)
          }))
        }
        for (const hm of dm.level) Lm.push(Fm(Am, hm));
        return () => {
          Pm = !1, Lm.forEach((mm => mm()))
        };

        function Fm(Hm, Um) {
          return Hm[Um] ? function(xm, Am) {
            try {
              if (!(Am in xm)) return () => {};
              const Lm = xm[Am],
                Fm = {
                  next: Lm
                },
                hm = (xm => function() {
                  for (var Am = arguments.length, Lm = new Array(Am), Fm = 0; Fm < Am; Fm++) Lm[Fm] = arguments[Fm];
                  if (xm.apply(Hm, Lm), Pm && !("assert" === Um && Lm[0] || Bm)) {
                    Bm = !0;
                    try {
                      const Hm = Wd.parse(new Error).map((mm => mm.toString())).splice(1),
                        xm = ("assert" === Um ? Lm.slice(1) : Lm).map((mm => Yd(mm, dm.stringifyOptions)));
                      Dm++, dm.lengthThreshold > Dm ? mm({
                        level: Um,
                        trace: Hm,
                        payload: xm
                      }) : Dm === dm.lengthThreshold && mm({
                        level: "warn",
                        trace: [],
                        payload: [Yd("The number of log records reached the threshold.")]
                      })
                    } catch (mm) {
                      xm.apply(Hm, ["rrweb logger error:", mm, ...Lm])
                    } finally {
                      Bm = !1
                    }
                  }
                })((function() {
                  for (var mm = arguments.length, Hm = new Array(mm), Um = 0; Um < mm; Um++) Hm[Um] = arguments[Um];
                  return Fm.next.apply(this, Hm)
                }));
              return "function" == typeof hm && (hm.prototype = hm.prototype || {}, Object.defineProperties(hm, {
                __rrweb_original__: {
                  enumerable: !1,
                  value: Lm
                },
                __rrweb_layer__: {
                  enumerable: !1,
                  value: Fm
                }
              })), xm[Am] = hm, () => {
                if (xm[Am] === hm) return void(xm[Am] = Fm.next);
                const mm = mm => {
                  var Hm;
                  return "function" == typeof mm ? null !== (Hm = mm.__rrweb_layer__) && void 0 !== Hm ? Hm : mm.__posthog_layer__ : void 0
                };
                let Hm = xm[Am],
                  Um = mm(Hm);
                for (; Um;) {
                  if (Um.next === hm) return void(Um.next = Fm.next);
                  Hm = Um.next, Um = mm(Hm)
                }
              }
            } catch (mm) {
              return () => {}
            }
          }(Hm, Um) : () => {}
        }
      }
      const Ux = "u" > typeof window ? window : void 0,
        dx = "u" > typeof globalThis ? globalThis : Ux,
        xx = null == dx ? void 0 : dx.document,
        Ax = null == dx ? void 0 : dx.location;
      null != dx && dx.XMLHttpRequest && new dx.XMLHttpRequest;
      const Dx = "undefined" != typeof globalThis ? globalThis : Ux;
      Dx && "undefined" == typeof self && (Dx.self = Dx), Dx && "undefined" == typeof File && (Dx.File = function() {});
      const Bx = null != Ux ? Ux : {},
        Px = Object.prototype,
        Lx = Px.hasOwnProperty,
        Fx = Px.toString,
        hx = Array.isArray || function(mm) {
          return "[object Array]" === Fx.call(mm)
        },
        bx = mm => "function" == typeof mm,
        ax = mm => mm === Object(mm) && !hx(mm),
        kx = mm => void 0 === mm,
        Rx = mm => "[object String]" == Fx.call(mm),
        lx = mm => null === mm,
        Ix = mm => kx(mm) || lx(mm),
        Nx = mm => "[object Number]" == Fx.call(mm) && mm == mm,
        sx = mm => "[object Boolean]" === Fx.call(mm),
        px = mm => mm instanceof FormData;

      function Mx(mm, Hm, Um, dm, xm) {
        return Hm > Um && (dm.warn("min cannot be greater than max."), Hm = Um), Nx(mm) ? mm > Um ? (dm.warn(" cannot be  greater than max: " + Um + ". Using max value instead."), Um) : Hm > mm ? (dm.warn(" cannot be less than min: " + Hm + ". Using min value instead."), Hm) : mm : (dm.warn(" must be a number. using max or fallback. max: " + Um + ", fallback: " + xm), Mx(null != xm ? xm : Um, Hm, Um, dm))
      }
      var Kx = class {
        constructor(mm) {
          this.C = {}, this.I = mm.I, this.R = Mx(mm.bucketSize, 0, 100, mm.A), this.$ = Mx(mm.refillRate, 0, this.R, mm.A), this.O = Mx(mm.refillInterval, 0, 864e5, mm.A)
        }
        F(mm, Hm) {
          const Um = Math.floor((Hm - mm.lastAccess) / this.O);
          Um > 0 && (mm.tokens = Math.min(mm.tokens + Um * this.$, this.R), mm.lastAccess = mm.lastAccess + Um * this.O)
        }
        consumeRateLimit(mm) {
          var Hm;
          const Um = Date.now(),
            dm = String(mm);
          let xm = this.C[dm];
          return xm ? this.F(xm, Um) : (xm = {
            tokens: this.R,
            lastAccess: Um
          }, this.C[dm] = xm), 0 === xm.tokens || (xm.tokens--, 0 === xm.tokens && (null === (Hm = this.I) || void 0 === Hm || Hm.call(this, mm)), 0 === xm.tokens)
        }
        stop() {
          this.C = {}
        }
      };

      function Qx(mm) {
        return mm ? mm.split("#")[0] : mm
      }
      const qx = "NativeGzipValidationError";
      let cx;
      const vx = mm => {
          throw function(mm, Hm) {
            const Um = new Error(Hm);
            try {
              Object.defineProperty(Um, "name", {
                value: mm,
                writable: !0,
                enumerable: !0,
                configurable: !0
              })
            } catch (mm) {}
            return Um
          }(qx, `Native gzip produced invalid output: ${mm}`)
        },
        Xx = (tx = Am((function*(mm, Hm) {
          18 > mm.size && vx("too-short");
          const Um = new Uint8Array(yield mm.slice(0, 10).arrayBuffer());
          var dm;
          (2 > (dm = Um).length || 31 !== dm[0] || 139 !== dm[1] || 8 !== Um[2]) && vx("invalid-header");
          const xm = new DataView(yield mm.slice(mm.size - 8).arrayBuffer());
          xm.getUint32(0, !0) !== (mm => {
            const Hm = (() => {
              if (cx) return cx;
              cx = [];
              for (let mm = 0; 256 > mm; mm++) {
                let Hm = mm;
                for (let mm = 0; 8 > mm; mm++) Hm = 1 & Hm ? 3988292384 ^ Hm >>> 1 : Hm >>> 1;
                cx[mm] = Hm >>> 0
              }
              return cx
            })();
            let Um = 4294967295;
            for (let dm = 0; mm.length > dm; dm++) Um = Hm[255 & (Um ^ mm[dm])] ^ Um >>> 8;
            return (4294967295 ^ Um) >>> 0
          })(Hm) && vx("invalid-crc");
          const Am = Hm.length >>> 0;
          xm.getUint32(4, !0) !== Am && vx("invalid-size")
        })), function(mm, Hm) {
          return tx.apply(this, arguments)
        });
      var tx;

      function jx() {
        return jx = Am((function*(mm) {
          let Hm = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
            Um = arguments.length > 2 ? arguments[2] : void 0;
          try {
            const Hm = (new TextEncoder).encode(mm),
              Um = new globalThis.CompressionStream("gzip"),
              xm = Um.writable.getWriter(),
              Dm = xm.write(Hm).then((() => xm.close())).catch((dm = Am((function*(mm) {
                try {
                  yield xm.abort(mm)
                } catch (mm) {}
                throw mm
              })), function(mm) {
                return dm.apply(this, arguments)
              })),
              Bm = new Response(Um.readable).blob(),
              [Pm] = yield Promise.all([Bm, Dm]);
            return yield Xx(Pm, Hm), Pm
          } catch (mm) {
            if (null == Um ? void 0 : Um.rethrow) throw mm;
            return Hm && console.error("Failed to gzip compress data", mm), null
          }
          var dm
        })), jx.apply(this, arguments)
      }
      const Zx = "0.9.4",
        Cx = {
          DEBUG: !1,
          LIB_VERSION: Zx,
          LIB_NAME: "browser-common",
          JS_SDK_VERSION: Zx
        },
        nx = function(mm) {
          let {
            debugEnabled: Hm
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          const Um = {
            N(Um) {
              let dm;
              try {
                dm = typeof window > "u" ? void 0 : window
              } catch (mm) {
                return
              }
              for (var xm = arguments.length, Am = new Array(xm > 1 ? xm - 1 : 0), Dm = 1; Dm < xm; Dm++) Am[Dm - 1] = arguments[Dm];
              dm && (Cx.DEBUG || dm.POSTHOG_DEBUG || Hm) && !kx(dm.console) && dm.console && ("__rrweb_original__" in dm.console[Um] ? dm.console[Um].__rrweb_original__ : dm.console[Um])(mm, ...Am)
            },
            debug() {
              for (var mm = arguments.length, Hm = new Array(mm), dm = 0; dm < mm; dm++) Hm[dm] = arguments[dm];
              Um.N("debug", ...Hm)
            },
            info() {
              for (var mm = arguments.length, Hm = new Array(mm), dm = 0; dm < mm; dm++) Hm[dm] = arguments[dm];
              Um.N("log", ...Hm)
            },
            warn() {
              for (var mm = arguments.length, Hm = new Array(mm), dm = 0; dm < mm; dm++) Hm[dm] = arguments[dm];
              Um.N("warn", ...Hm)
            },
            error() {
              for (var mm = arguments.length, Hm = new Array(mm), dm = 0; dm < mm; dm++) Hm[dm] = arguments[dm];
              Um.N("error", ...Hm)
            },
            critical() {
              for (var Hm = arguments.length, Um = new Array(Hm), dm = 0; dm < Hm; dm++) Um[dm] = arguments[dm];
              console.error(mm, ...Um)
            },
            uninitializedWarning(mm) {
              Um.error(`You must initialize PostHog before calling ${mm}`)
            },
            createLogger: (Hm, Um) => nx(`${mm} ${Hm}`, Um)
          };
          return Um
        },
        ox = nx("[PostHog.js]"),
        zx = ox.createLogger;

      function Jx(mm, Hm) {
        if (!Ix(mm))
          if (hx(mm)) mm.forEach(Hm);
          else if (px(mm)) mm.forEach(((mm, Um) => Hm(mm, Um)));
        else
          for (const Um in mm) Lx.call(mm, Um) && Hm(mm[Um], Um)
      }

      function ux(mm, Hm, Um, dm) {
        const {
          capture: xm = !1,
          passive: Am = !0
        } = null != dm ? dm : {};
        null == mm || mm.addEventListener(Hm, Um, {
          capture: xm,
          passive: Am
        })
      }
      const Tx = ["localhost", "127.0.0.1"],
        ex = mm => {
          const Hm = null == xx ? void 0 : xx.createElement("a");
          return kx(Hm) ? null : (Hm.href = mm, Hm)
        },
        Sx = () => {},
        rx = mm => {
          var Hm;
          if (bx(mm)) return null !== (Hm = mm.__posthog_layer__) && void 0 !== Hm ? Hm : mm.__rrweb_layer__
        };

      function gx(mm, Hm, Um) {
        try {
          if (!(Hm in mm)) return Sx;
          const dm = {
              next: mm[Hm]
            },
            xm = Um((function() {
              for (var mm = arguments.length, Hm = new Array(mm), Um = 0; Um < mm; Um++) Hm[Um] = arguments[Um];
              return dm.next.apply(this, Hm)
            }));
          return bx(xm) && (xm.prototype = xm.prototype || {}, Object.defineProperties(xm, {
            __posthog_wrapped__: {
              enumerable: !1,
              value: !0
            },
            __posthog_layer__: {
              enumerable: !1,
              value: dm
            }
          })), mm[Hm] = xm, () => {
            if (mm[Hm] === xm) return void(mm[Hm] = dm.next);
            let Um = mm[Hm],
              Am = rx(Um);
            for (; Am;) {
              if (Am.next === xm) return void(Am.next = dm.next);
              Um = Am.next, Am = rx(Um)
            }
          }
        } catch (mm) {
          return Sx
        }
      }

      function yx(mm, Hm) {
        var Um;
        const dm = function(mm) {
            try {
              return "string" == typeof mm ? new URL(mm).hostname : "url" in mm ? new URL(mm.url).hostname : mm.hostname
            } catch (mm) {
              return null
            }
          }(mm),
          xm = {
            hostname: dm,
            isHostDenied: !1
          };
        if (!(null === (Um = Hm.payloadHostDenyList) || void 0 === Um ? void 0 : Um.length) || !(null == dm ? void 0 : dm.trim().length)) return xm;
        for (const Am of Hm.payloadHostDenyList)
          if (dm.endsWith(Am)) return {
            hostname: dm,
            isHostDenied: !0
          };
        return xm
      }

      function Ex(mm) {
        var Hm;
        const Um = null == Ux || null === (Hm = Ux.location) || void 0 === Hm ? void 0 : Hm.href;
        return kx(Um) ? void 0 : function(mm, Hm) {
          var Um;
          const dm = null == mm || null === (Um = mm.config) || void 0 === Um ? void 0 : Um.get_current_url;
          if (!bx(dm)) return Hm;
          try {
            const mm = dm(Hm);
            return Rx(mm) && mm ? mm : Hm
          } catch (mm) {
            return ox.error("Error in get_current_url, falling back to window.location.href", mm), Hm
          }
        }(mm, Um)
      }
      const Vx = "$stored_person_properties",
        Wx = new RegExp("^(?:(4[0-9]{12}(?:[0-9]{3})?)|(5[1-5][0-9]{14})|(6(?:011|5[0-9]{2})[0-9]{12})|(3[47][0-9]{13})|(3(?:0[0-5]|[68][0-9])[0-9]{11})|((?:2131|1800|35[0-9]{3})[0-9]{11}))$"),
        Ox = /(^|[^0-9A-Za-z_])([0-9][0-9 -]*[0-9])(?=$|[^0-9A-Za-z_])/g,
        fx = [16, 15, 14, 13],
        Gx = new RegExp("^(\\d{3}-?\\d{2}-?\\d{4})$"),
        wx = new RegExp("(^|[^0-9])((?!000|666)[0-9]{3}-?(?!00)[0-9]{2}-?(?!0000)[0-9]{4})(?=$|([^0-9]))", "g"),
        Yx = /[0-9A-Za-z_]/;

      function ix(mm) {
        let Hm = 0,
          Um = !1;
        for (let dm = mm.length - 1; dm >= 0; dm--) {
          let xm = mm.charCodeAt(dm) - 48;
          Um && (xm *= 2, xm > 9 && (xm -= 9)), Hm += xm, Um = !Um
        }
        return Hm % 10 == 0
      }
      const mA = 1e6;

      function HA(mm) {
        var Hm;
        return Math.min(mA, null !== (Hm = mm.payloadSizeLimitBytes) && void 0 !== Hm ? Hm : mA)
      }
      const UA = {
          initiatorTypes: ["audio", "beacon", "body", "css", "early-hint", "embed", "fetch", "frame", "iframe", "icon", "image", "img", "input", "link", "navigation", "object", "ping", "script", "track", "video", "xmlhttprequest"],
          maskRequestFn: mm => mm,
          recordHeaders: !1,
          recordBody: !1,
          recordInitialRequests: !1,
          recordPerformance: !1,
          performanceEntryTypeToObserve: ["first-input", "navigation", "paint", "resource"],
          payloadSizeLimitBytes: mA,
          payloadHostDenyList: [".lr-ingest.io", ".ingest.sentry.io", ".clarity.ms", "google-analytics.com", "analytics.google.com", "nr-data.net", "datadoghq.com", "datadoghq.eu", "ddog-gov.com", "segment.io", "rudderstack.com", "amplitude.com", "mixpanel.com", "hotjar.com", "hotjar.io", "fullstory.com"],
          streamNetworkBody: !1
        },
        dA = ["authorization", "x-forwarded-for", "authorization", "cookie", "set-cookie", "x-api-key", "x-real-ip", "remote-addr", "forwarded", "proxy-authorization", "x-csrf-token", "x-csrftoken", "x-xsrf-token"],
        xA = ["password", "secret", "passwd", "api_key", "apikey", "auth", "credentials", "mysql_pwd", "privatekey", "private_key", "token"],
        AA = ["auth", "token", "secret", "session", "api-key", "apikey", "api_key", "credential", "password", "passwd", "cookie", "csrf", "xsrf"],
        DA = mm => {
          Ix(mm) || Jx(Object.keys(mm), (Hm => {
            (mm => {
              const Hm = mm.toLowerCase();
              return dA.includes(Hm) || AA.some((mm => Hm.includes(mm)))
            })(Hm) && (mm[Hm] = "redacted")
          }))
        },
        BA = ["/s/", "/e/", "/i/"];

      function PA(mm, Hm, Um, dm) {
        if (Ix(mm)) return mm;
        let xm = (null == Hm ? void 0 : Hm["content-length"]) || function(mm) {
          return new Blob([mm]).size
        }(mm);
        return Rx(xm) && (xm = parseInt(xm)), xm > Um ? `[SessionRecording] ${dm} body too large to record (${xm} bytes)` : mm
      }

      function LA(mm, Hm) {
        if (Ix(mm)) return mm;
        let Um = mm;
        return function(mm) {
          let Hm = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          if (Ix(mm)) return !1;
          if (Rx(mm)) {
            if (mm = mm.trim(), Hm ? Wx.test((mm || "").replace(/[- ]/g, "")) : function(mm) {
                let Hm;
                for (Ox.lastIndex = 0; Hm = Ox.exec(mm);) {
                  const mm = Hm[2];
                  if (!mm) continue;
                  const Um = mm.replace(/[- ]/g, "");
                  for (let Hm = 0; Um.length > Hm; Hm++)
                    for (const mm of fx) {
                      const dm = Hm + mm;
                      if (Um.length >= dm) {
                        const mm = Um.slice(Hm, dm);
                        if (Wx.test(mm) && ix(mm)) return !0
                      }
                    }
                }
                return !1
              }(mm)) return !1;
            if (Hm ? Gx.test(mm) : function(mm) {
                let Hm;
                for (wx.lastIndex = 0; Hm = wx.exec(mm);) {
                  const mm = Hm[1],
                    Um = Hm[3];
                  if (!(mm && Um && Yx.test(mm) && Yx.test(Um))) return !0
                }
                return !1
              }(mm)) return !1
          }
          return !0
        }(Um, !1) || (Um = "[SessionRecording] " + Hm + " body redacted"), Jx(xA, (mm => {
          (null == Um ? void 0 : Um.length) && -1 !== (null == Um ? void 0 : Um.indexOf(mm)) && (Um = "[SessionRecording] " + Hm + " body redacted as might contain: " + mm)
        })), Um
      }
      const FA = new WeakSet,
        hA = zx("[Recorder]"),
        bA = mm => "navigation" === mm.entryType,
        aA = mm => "resource" === mm.entryType,
        kA = () => {};

      function RA(mm, Hm) {
        var Um;
        return bA(Hm) && "complete" === (null === (Um = mm.document) || void 0 === Um ? void 0 : Um.readyState) && Hm.loadEventEnd > 0
      }

      function lA(mm, Hm) {
        return Hm.recordInitialRequests ? mm.performance.getEntries().filter((Um => RA(mm, Um) || aA(Um) && Hm.initiatorTypes.includes(Um.initiatorType))) : Hm.performanceEntryTypeToObserve.includes("navigation") ? function(mm) {
          var Hm;
          return "complete" !== (null === (Hm = mm.document) || void 0 === Hm ? void 0 : Hm.readyState) ? [] : mm.performance.getEntriesByType("navigation").filter((Hm => RA(mm, Hm)))
        }(mm) : []
      }

      function IA(mm, Hm) {
        return !!Hm && (sx(Hm) || Hm[mm])
      }

      function NA(mm) {
        if ("undefined" == typeof Request) return !1;
        if (mm instanceof Request) return !0;
        try {
          return "[object Request]" === {}.toString.call(mm)
        } catch (mm) {
          return !1
        }
      }
      const sA = ["image/", "video/", "audio/", "font/", "application/octet-stream", "application/pdf", "application/zip", "application/wasm"];

      function pA(mm) {
        let {
          type: Hm,
          recordBody: Um,
          headers: dm,
          url: xm
        } = mm;

        function Am(mm) {
          const Hm = Object.keys(dm).find((mm => "content-type" === mm.toLowerCase())),
            Um = Hm && dm[Hm];
          return mm.some((mm => null == Um ? void 0 : Um.toLowerCase().includes(mm)))
        }
        if (!Um) return !1;
        if (function mm(Hm) {
            try {
              return "string" == typeof Hm ? Hm.startsWith("blob:") : Hm instanceof URL ? "blob:" === Hm.protocol : !!NA(Hm) && mm(Hm.url)
            } catch (mm) {
              return !1
            }
          }(xm)) return !1;
        if (Am(sA)) return !1;
        if (sx(Um)) return !0;
        if (hx(Um)) return Am(Um);
        const Dm = Um[Hm];
        return sx(Dm) ? Dm : Am(Dm)
      }

      function MA(mm, Hm, Um, dm, xm) {
        return KA.apply(this, arguments)
      }

      function KA() {
        return KA = Am((function*(mm, Hm, Um, dm, xm) {
          let Am = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
          if (Am > 10) return hA.warn("Failed to get performance entry for request", {
            url: Um,
            initiatorType: Hm
          }), null;
          const Dm = function(mm, Hm) {
            for (let Um = mm.length - 1; Um >= 0; Um -= 1)
              if (Hm(mm[Um])) return mm[Um]
          }(mm.performance.getEntriesByName(Um), (mm => aA(mm) && mm.initiatorType === Hm && (kx(dm) || mm.startTime >= dm) && (kx(xm) || xm >= mm.startTime)));
          return Dm || (yield new Promise((mm => setTimeout(mm, 50 * Am))), MA(mm, Hm, Um, dm, xm, Am + 1))
        })), KA.apply(this, arguments)
      }

      function QA(mm) {
        let {
          body: Hm,
          options: Um,
          url: dm
        } = mm;
        if (Ix(Hm)) return null;
        const {
          hostname: xm,
          isHostDenied: Am
        } = yx(dm, Um);
        if (Am) return xm + " is in deny list";
        if (Rx(Hm)) return Hm;
        if ((mm => "u" > typeof Document && mm instanceof Document)(Hm)) return Hm.textContent;
        if (px(Hm)) return function(mm) {
          let Hm, Um, dm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "&";
          const xm = [];
          return Jx(mm, (function(mm, dm) {
            kx(mm) || kx(dm) || "undefined" === dm || (Hm = encodeURIComponent((mm => mm instanceof File)(mm) ? mm.name : mm.toString()), Um = encodeURIComponent(dm), xm[xm.length] = Um + "=" + Hm)
          })), xm.join(dm)
        }(Hm);
        if (ax(Hm)) try {
          return JSON.stringify(Hm)
        } catch (Hm) {
          return "[SessionReplay] Failed to stringify response object"
        }
        return "[SessionReplay] Cannot read body of type " + toString.call(Hm)
      }

      function qA(mm, Hm) {
        let {
          entry: Um,
          method: xm,
          status: Am,
          networkRequest: Dm,
          isInitial: Bm,
          start: Pm,
          end: Lm,
          url: Fm,
          initiatorType: hm
        } = Hm;
        Pm = Um ? Um.startTime : Pm, Lm = Um ? Um.responseEnd : Lm;
        const bm = Math.floor(Date.now() - mm.performance.now()),
          am = Math.floor(bm + (Pm || 0)),
          km = [dm(dm({}, Um ? JSON.parse(JSON.stringify(Um.toJSON())) : {
            name: Fm
          }), {}, {
            startTime: kx(Pm) ? void 0 : Math.round(Pm),
            endTime: kx(Lm) ? void 0 : Math.round(Lm),
            timeOrigin: bm,
            timestamp: am,
            method: xm,
            initiatorType: hm || (Um ? Um.initiatorType : void 0),
            status: Am,
            requestHeaders: Dm.requestHeaders,
            requestBody: Dm.requestBody,
            responseHeaders: Dm.responseHeaders,
            responseBody: Dm.responseBody,
            isInitial: Bm
          })];
        if ((mm => !lx(mm) && ("navigation" === mm.entryType || "resource" === mm.entryType))(Um))
          for (const dm of Um.serverTiming || []) km.push({
            timeOrigin: bm,
            timestamp: am,
            startTime: Math.round(Um.startTime),
            name: dm.name,
            duration: dm.duration,
            entryType: "serverTiming"
          });
        return km
      }
      const cA = ["video/", "audio/"];

      function vA(mm) {
        return ax(mm) && bx(mm.getReader) && bx(mm.tee)
      }
      const XA = "[SessionReplay] Timeout while trying to read body",
        tA = "[SessionReplay] Failed to read body";

      function jA(mm) {
        return `${tA}: ${mm}`
      }

      function ZA(mm) {
        return `[SessionReplay] Body too large to record (> ${mm} bytes)`
      }

      function CA(mm, Hm) {
        if (!Hm.streamNetworkBody) return function(mm) {
          return new Promise((Hm => {
            const Um = setTimeout((() => Hm(XA)), 500);
            try {
              mm.clone().text().then((mm => Hm(mm)), (mm => Hm(jA(mm)))).finally((() => clearTimeout(Um)))
            } catch (mm) {
              clearTimeout(Um), Hm(tA)
            }
          }))
        }(mm);
        const Um = HA(Hm);
        return function(mm, Hm) {
          try {
            var Um, dm;
            const xm = null === (Um = mm.headers) || void 0 === Um || null === (dm = Um.get) || void 0 === dm ? void 0 : dm.call(Um, "content-length");
            if (!xm) return !1;
            const Am = parseInt(xm, 10);
            return Number.isFinite(Am) && Am > Hm
          } catch (mm) {
            return !1
          }
        }(mm, Um) ? Promise.resolve(ZA(Um)) : function(mm, Hm) {
          return new Promise((Um => {
            let dm, xm = !1;

            function Am() {
              try {
                null == dm || dm.cancel().catch((() => {}))
              } catch (mm) {}
            }

            function Dm(mm) {
              xm || (xm = !0, clearTimeout(Bm), Am(), Um(mm))
            }
            const Bm = setTimeout((() => Dm(XA)), 500);
            let Pm;
            try {
              Pm = mm.clone()
            } catch (mm) {
              return void Dm(tA)
            }
            const Lm = Pm.body;
            if (!vA(Lm) || "undefined" == typeof TextDecoder) {
              try {
                Pm.text().then((mm => Dm(mm)), (mm => Dm(jA(mm))))
              } catch (mm) {
                Dm(tA)
              }
              return
            }
            try {
              dm = Lm.getReader()
            } catch (mm) {
              return void Dm(tA)
            }
            const Fm = [];
            let hm = 0;
            ! function mm() {
              dm.read().then((Um => {
                let {
                  done: dm,
                  value: Bm
                } = Um;
                if (xm) Am();
                else if (dm) Dm((new TextDecoder).decode(function(mm, Hm) {
                  const Um = new Uint8Array(Hm);
                  let dm = 0;
                  for (const xm of mm) Um.set(xm, dm), dm += xm.byteLength;
                  return Um
                }(Fm, hm)));
                else {
                  if (Bm) {
                    if (hm + Bm.byteLength > Hm) return void Dm(ZA(Hm));
                    hm += Bm.byteLength, Fm.push(Bm)
                  }
                  mm()
                }
              }), (mm => Dm(jA(mm))))
            }()
          }))
        }(mm, Um)
      }

      function nA(mm) {
        return oA.apply(this, arguments)
      }

      function oA() {
        return (oA = Am((function*(mm) {
          let {
            r: Hm,
            options: Um,
            url: dm
          } = mm;
          const {
            hostname: xm,
            isHostDenied: Am
          } = yx(dm, Um);
          return Am ? Promise.resolve(xm + " is in deny list") : CA(Hm, Um)
        }))).apply(this, arguments)
      }

      function zA(mm) {
        return JA.apply(this, arguments)
      }

      function JA() {
        return (JA = Am((function*(mm) {
          let {
            r: Hm,
            options: Um,
            url: dm
          } = mm;
          const xm = function(mm) {
            let {
              r: Hm,
              options: Um,
              url: dm
            } = mm;
            var xm;
            if ("chunked" === Hm.headers.get("Transfer-Encoding")) return "Chunked Transfer-Encoding is not supported";
            const Am = null === (xm = Hm.headers.get("Content-Type")) || void 0 === xm ? void 0 : xm.toLowerCase(),
              Dm = cA.some((mm => null == Am ? void 0 : Am.startsWith(mm)));
            if (Am && Dm) return `Content-Type ${Am} is not supported`;
            const {
              hostname: Bm,
              isHostDenied: Pm
            } = yx(dm, Um);
            return Pm ? Bm + " is in deny list" : null
          }({
            r: Hm,
            options: Um,
            url: dm
          });
          return lx(xm) ? CA(Hm, Um) : Promise.resolve(xm)
        }))).apply(this, arguments)
      }
      let uA = null;

      function TA(mm, Hm, Um) {
        if (!("performance" in Hm)) return () => {};
        if (uA) return hA.warn("Network observer already initialised, doing nothing"), () => {};
        const xm = Um ? Object.assign({}, UA, Um) : UA;
        let Dm = !0,
          Bm = !1;
        const Pm = Hm => {
            if (!Dm) return;
            const Um = [];
            let Am = !1;
            Hm.requests.forEach((mm => {
              const Hm = "serverTiming" === mm.entryType;
              if (Hm && Am) return;
              let dm;
              try {
                dm = xm.maskRequestFn(mm)
              } catch (mm) {
                return Bm || (Bm = !0, hA.warn("Network capture masking callback failed; dropping the record. Further masking failures will not be logged for this observer.")), void(Hm || (Am = !0))
              }
              Hm || (Am = !dm || (mm => !!mm && FA.has(mm))(dm)), dm && Um.push(dm)
            })), Um.length > 0 && mm(dm(dm({}, Hm), {}, {
              requests: Um
            }))
          },
          Lm = function(mm, Hm, Um) {
            try {
              mm({
                requests: lA(Hm, Um).flatMap((mm => qA(Hm, {
                  entry: mm,
                  method: void 0,
                  status: void 0,
                  networkRequest: {},
                  isInitial: !0
                }))),
                isInitial: !0
              })
            } catch (mm) {
              hA.error("Failed to capture initial performance entries for network capture", mm)
            }
            const dm = Hm.PerformanceObserver,
              xm = null == dm ? void 0 : dm.supportedEntryTypes;
            if (!dm || !hx(xm)) return;
            const Am = xm.filter((mm => Um.performanceEntryTypeToObserve.includes(mm)));
            if (!Am.length) return;
            const Dm = new dm((dm => {
              mm({
                requests: dm.getEntries().filter((mm => bA(mm) || aA(mm) && Um.initiatorTypes.includes(mm.initiatorType) && (mm => !Um.recordBody && !Um.recordHeaders || "xmlhttprequest" !== mm.initiatorType && "fetch" !== mm.initiatorType)(mm))).flatMap((mm => qA(Hm, {
                  entry: mm,
                  method: void 0,
                  status: void 0,
                  networkRequest: {}
                })))
              })
            }));
            return Dm.observe({
              entryTypes: Am
            }), () => {
              Dm.disconnect()
            }
          }(Pm, Hm, xm),
          Fm = xm.recordHeaders || xm.recordBody;
        if (!Lm && !Fm) return Dm = !1, kA;
        let hm = () => {},
          bm = () => {};
        return Fm && (hm = function(mm, Hm, Um) {
          if (!Um.initiatorTypes.includes("xmlhttprequest")) return () => {};
          const dm = IA("request", Um.recordHeaders),
            xm = IA("response", Um.recordHeaders),
            Am = gx(Hm.XMLHttpRequest.prototype, "open", (Am => function(Dm, Bm) {
              let Pm = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
                Lm = arguments.length > 3 ? arguments[3] : void 0,
                Fm = arguments.length > 4 ? arguments[4] : void 0;
              const hm = this;
              try {
                const Am = new Request(Bm),
                  Pm = {};
                let Lm, Fm;
                const bm = {},
                  am = hm.setRequestHeader.bind(hm);
                hm.setRequestHeader = (mm, Hm) => (bm[mm] = Hm, am(mm, Hm)), dm && (Pm.requestHeaders = bm);
                const km = hm.send.bind(hm);
                hm.send = mm => (pA({
                  type: "request",
                  headers: bm,
                  url: Bm,
                  recordBody: Um.recordBody
                }) && (Pm.requestBody = QA({
                  body: mm,
                  options: Um,
                  url: Bm
                })), Lm = Hm.performance.now(), km(mm));
                const Rm = () => {
                    hm.removeEventListener("readystatechange", lm), hm.removeEventListener("error", Rm), hm.removeEventListener("abort", Rm), hm.removeEventListener("timeout", Rm)
                  },
                  lm = () => {
                    if (hm.readyState !== hm.DONE) return;
                    Rm(), Fm = Hm.performance.now();
                    const dm = {};
                    hm.getAllResponseHeaders().trim().split(/[\r\n]+/).forEach((mm => {
                      const Hm = mm.split(": "),
                        Um = Hm.shift(),
                        xm = Hm.join(": ");
                      Um && (dm[Um] = xm)
                    })), xm && (Pm.responseHeaders = dm), pA({
                      type: "response",
                      headers: dm,
                      url: Bm,
                      recordBody: Um.recordBody
                    }) && (Pm.responseBody = QA({
                      body: hm.response,
                      options: Um,
                      url: Bm
                    })), MA(Hm, "xmlhttprequest", Am.url, Lm, Fm).then((Um => {
                      mm({
                        requests: qA(Hm, {
                          entry: Um,
                          method: Dm,
                          status: null == hm ? void 0 : hm.status,
                          networkRequest: Pm,
                          start: Lm,
                          end: Fm,
                          url: Bm.toString(),
                          initiatorType: "xmlhttprequest"
                        })
                      })
                    })).catch((() => {}))
                  };
                hm.addEventListener("readystatechange", lm), hm.addEventListener("error", Rm), hm.addEventListener("abort", Rm), hm.addEventListener("timeout", Rm)
              } catch (mm) {
                hA.error("Failed to instrument XHR for network capture", mm)
              }
              Am.call(hm, Dm, Bm.toString(), Pm, Lm, Fm)
            }));
          return () => {
            Am()
          }
        }(Pm, Hm, xm), bm = !0 === xm.captureFetchSynchronously ? function(mm, Hm, Um) {
          if (!Um.initiatorTypes.includes("fetch")) return () => {};
          const dm = IA("request", Um.recordHeaders),
            xm = IA("response", Um.recordHeaders),
            Dm = gx(Hm, "fetch", (Dm => function(Bm, Pm) {
              let Lm;
              try {
                Lm = new Request(Bm, Pm)
              } catch (mm) {
                hA.error("Failed to instrument fetch for network capture", mm);
                try {
                  return Promise.resolve(Dm(Bm, Pm))
                } catch (mm) {
                  return new Promise(((Um, dm) => dm(mm)))
                }
              }
              const Fm = {};
              let hm, bm;
              const am = Am((function*() {
                  try {
                    const mm = {};
                    Lm.headers.forEach(((Hm, Um) => {
                      mm[Um] = Hm
                    })), dm && (Fm.requestHeaders = mm), !vA(null == Pm ? void 0 : Pm.body) && pA({
                      type: "request",
                      headers: mm,
                      url: Bm,
                      recordBody: Um.recordBody
                    }) && (Fm.requestBody = yield nA({
                      r: Lm,
                      options: Um,
                      url: Bm
                    }))
                  } catch (mm) {
                    hA.error("Failed to record fetch request for network capture", mm)
                  }
                }))(),
                km = (Rm = Am((function*(mm) {
                  try {
                    const Hm = {};
                    mm.headers.forEach(((mm, Um) => {
                      Hm[Um] = mm
                    })), xm && (Fm.responseHeaders = Hm), pA({
                      type: "response",
                      headers: Hm,
                      url: Bm,
                      recordBody: Um.recordBody
                    }) && (Fm.responseBody = yield zA({
                      r: mm,
                      options: Um,
                      url: Bm
                    }))
                  } catch (mm) {
                    hA.error("Failed to record fetch response for network capture", mm)
                  }
                })), function(mm) {
                  return Rm.apply(this, arguments)
                });
              var Rm;
              try {
                hm = Hm.performance.now()
              } catch (mm) {}
              let lm;
              try {
                lm = NA(Bm) ? Dm(Lm) : Dm(Bm, Pm)
              } catch (mm) {
                lm = new Promise(((Um, dm) => dm(mm)))
              }
              const Im = Promise.resolve(lm).then((mm => {
                try {
                  bm = Hm.performance.now()
                } catch (mm) {}
                return {
                  status: "fulfilled",
                  response: mm
                }
              }), (mm => ({
                status: "rejected",
                error: mm
              })));
              return Am((function*() {
                let Um;
                try {
                  yield am;
                  const mm = yield Im;
                  if ("rejected" === mm.status) throw mm.error;
                  return Um = mm.response, yield km(Um), Um
                } finally {
                  (dm = Um, MA(Hm, "fetch", Lm.url, hm, bm).then((Um => {
                    mm({
                      requests: qA(Hm, {
                        entry: Um,
                        method: Lm.method,
                        status: null == dm ? void 0 : dm.status,
                        networkRequest: Fm,
                        start: hm,
                        end: bm,
                        url: Lm.url,
                        initiatorType: "fetch"
                      })
                    })
                  }))).catch((() => {}))
                }
                var dm
              }))()
            }));
          return () => {
            Dm()
          }
        }(Pm, Hm, xm) : function(mm, Hm, Um) {
          if (!Um.initiatorTypes.includes("fetch")) return () => {};
          const dm = IA("request", Um.recordHeaders),
            xm = IA("response", Um.recordHeaders),
            Dm = gx(Hm, "fetch", (Dm => function() {
              var Bm = Am((function*(Am, Bm) {
                let Pm, Lm;
                try {
                  Pm = new Request(Am, Bm)
                } catch (mm) {
                  return hA.error("Failed to instrument fetch for network capture", mm), Dm(Am, Bm)
                }
                const Fm = {};
                let hm, bm;
                try {
                  try {
                    const mm = {};
                    Pm.headers.forEach(((Hm, Um) => {
                      mm[Um] = Hm
                    })), dm && (Fm.requestHeaders = mm), !vA(null == Bm ? void 0 : Bm.body) && pA({
                      type: "request",
                      headers: mm,
                      url: Am,
                      recordBody: Um.recordBody
                    }) && (Fm.requestBody = yield nA({
                      r: Pm,
                      options: Um,
                      url: Am
                    }))
                  } catch (mm) {
                    hA.error("Failed to record fetch request for network capture", mm)
                  }
                  hm = Hm.performance.now(), Lm = NA(Am) ? yield Dm(Pm): yield Dm(Am, Bm), bm = Hm.performance.now();
                  try {
                    const mm = {};
                    Lm.headers.forEach(((Hm, Um) => {
                      mm[Um] = Hm
                    })), xm && (Fm.responseHeaders = mm), pA({
                      type: "response",
                      headers: mm,
                      url: Am,
                      recordBody: Um.recordBody
                    }) && (Fm.responseBody = yield zA({
                      r: Lm,
                      options: Um,
                      url: Am
                    }))
                  } catch (mm) {
                    hA.error("Failed to record fetch response for network capture", mm)
                  }
                  return Lm
                } finally {
                  MA(Hm, "fetch", Pm.url, hm, bm).then((Um => {
                    mm({
                      requests: qA(Hm, {
                        entry: Um,
                        method: Pm.method,
                        status: null == Lm ? void 0 : Lm.status,
                        networkRequest: Fm,
                        start: hm,
                        end: bm,
                        url: Pm.url,
                        initiatorType: "fetch"
                      })
                    })
                  })).catch((() => {}))
                }
              }));
              return function(mm, Hm) {
                return Bm.apply(this, arguments)
              }
            }()));
          return () => {
            Dm()
          }
        }(Pm, Hm, xm)), uA = () => {
          Dm = !1, null == Lm || Lm(), hm(), bm(), uA = null
        }, uA
      }
      const eA = "$replay_override_sampling",
        SA = "$replay_override_linked_flag",
        rA = "$replay_override_url_trigger",
        gA = "$replay_override_event_trigger",
        yA = "$session_is_sampled",
        EA = "$session_recording_url_trigger_activated_session",
        VA = "$session_recording_event_trigger_activated_session",
        WA = "$posthog_sr_group_event_trigger_",
        OA = "$posthog_sr_group_url_trigger_",
        fA = "$sess_rec_flush_size",
        GA = "$sdk_debug_replay_event_trigger_status",
        wA = "$sdk_debug_replay_linked_flag_trigger_status",
        YA = "$sdk_debug_replay_matched_recording_trigger_groups",
        iA = "$sdk_debug_replay_pending_trigger_conditions",
        mD = "$sdk_debug_replay_remote_trigger_matching_config",
        HD = "$sdk_debug_replay_trigger_groups_count",
        UD = "$sdk_debug_replay_url_trigger_status",
        dD = "$sdk_debug_rrweb_attached",
        xD = "$sdk_debug_rrweb_start_attempted",
        AD = "$session_recording_start_reason",
        DD = "disabled",
        BD = "sampled",
        PD = "active",
        LD = "buffering",
        FD = "paused",
        hD = "rrweb_error",
        bD = "trigger_activated",
        aD = "trigger_pending",
        kD = "trigger_disabled";

      function RD(mm, Hm, Um, dm, xm, Am) {
        return 0 === Hm ? kD : (null == mm ? void 0 : mm.get_property(Um ? dm + Um : xm)) === Am ? bD : aD
      }

      function lD(mm, Hm, Um) {
        return Hm.some((Hm => {
          var dm;
          return "regex" === Hm.matching && (null !== (dm = null == Um ? void 0 : Um.get(Hm.url)) && void 0 !== dm ? dm : new RegExp(Hm.url)).test(mm)
        }))
      }

      function ID(mm) {
        return mm.includes("trigger_activated") ? bD : mm.includes("trigger_pending") ? aD : kD
      }

      function ND(mm) {
        const Hm = new Set(mm);
        switch (Hm.delete(kD), Hm.size) {
          case 0:
            return kD;
          case 1:
            return Array.from(Hm)[0];
          default:
            return aD
        }
      }
      var sD = class {
          constructor(mm) {
            this.q = mm
          }
          triggerStatus(mm) {
            return ID(this.q.map((Hm => Hm.triggerStatus(mm))))
          }
          triggerStatusNoSideEffects(mm) {
            return ID(this.q.map((Hm => Hm.triggerStatusNoSideEffects(mm))))
          }
          stop() {
            this.q.forEach((mm => mm.stop()))
          }
        },
        pD = class {
          constructor(mm) {
            this.q = mm
          }
          triggerStatus(mm) {
            return ND(this.q.map((Hm => Hm.triggerStatus(mm))))
          }
          triggerStatusNoSideEffects(mm) {
            return ND(this.q.map((Hm => Hm.triggerStatusNoSideEffects(mm))))
          }
          stop() {
            this.q.forEach((mm => mm.stop()))
          }
        },
        MD = class {
          triggerStatus() {
            return this.triggerStatusNoSideEffects()
          }
          triggerStatusNoSideEffects() {
            return bD
          }
          stop() {}
        };
      const KD = mm => "sessionRecording" in mm;
      var QD = class {
          constructor(mm, Hm) {
            this._instance = mm, this.j = [], this.B = [], this.H = new Map, this.U = new Map, this.W = "", this.urlBlocked = !1, this.V = Hm
          }
          onConfig(mm) {
            var Hm, Um;
            this.j = (KD(mm) ? ax(mm.sessionRecording) ? null === (Hm = mm.sessionRecording) || void 0 === Hm ? void 0 : Hm.urlTriggers : [] : null == mm ? void 0 : mm.urlTriggers) || [], this.B = (KD(mm) ? ax(mm.sessionRecording) ? null === (Um = mm.sessionRecording) || void 0 === Um ? void 0 : Um.urlBlocklist : [] : null == mm ? void 0 : mm.urlBlocklist) || [], this.G()
          }
          G() {
            this.H.clear(), this.U.clear();
            for (const mm of this.j)
              if ("regex" === mm.matching && !this.H.has(mm.url)) try {
                this.H.set(mm.url, new RegExp(mm.url))
              } catch (Hm) {
                ox.error("Invalid URL trigger regex pattern:", mm.url, Hm)
              }
            for (const mm of this.B)
              if ("regex" === mm.matching && !this.U.has(mm.url)) try {
                this.U.set(mm.url, new RegExp(mm.url))
              } catch (Hm) {
                ox.error("Invalid URL blocklist regex pattern:", mm.url, Hm)
              }
          }
          onRemoteConfig(mm) {
            this.onConfig(mm)
          }
          Z(mm) {
            return RD(this._instance, this.j.length, this.V, OA, EA, mm)
          }
          triggerStatus(mm) {
            const Hm = this.triggerStatusNoSideEffects(mm);
            return this._instance.register_for_session({
              [UD]: Hm
            }), Hm
          }
          triggerStatusNoSideEffects(mm) {
            return this.Z(mm)
          }
          isCurrentUrlBlocked() {
            const mm = Ex(this._instance);
            if (!mm) return !1;
            try {
              return lD(mm, this.B, this.U)
            } catch (mm) {
              return !0
            }
          }
          checkUrlBlocklist(mm, Hm) {
            const Um = Ex(this._instance);
            if (!Um) return;
            if (Um === this.W) return;
            this.W = Um;
            const dm = this.urlBlocked,
              xm = lD(Um, this.B, this.U);
            dm && xm || (xm && !dm ? mm() : !xm && dm && Hm())
          }
          checkUrlTriggerConditions(mm, Hm, Um, dm) {
            const xm = Ex(this._instance);
            if (!xm) return;
            if (xm === this.W) return;
            this.W = xm;
            const Am = this.urlBlocked,
              Dm = lD(xm, this.B, this.U);
            Dm && !Am ? mm() : !Dm && Am && Hm();
            const Bm = this.Z(dm) === bD,
              Pm = lD(xm, this.j, this.H);
            !Bm && Pm && Um("url", xm)
          }
          stop() {
            this.W = ""
          }
        },
        qD = class {
          constructor(mm) {
            this._instance = mm, this.linkedFlag = null, this.linkedFlagSeen = !1, this.J = () => {}
          }
          triggerStatus() {
            const mm = this.triggerStatusNoSideEffects();
            return this._instance.register_for_session({
              [wA]: mm
            }), mm
          }
          triggerStatusNoSideEffects() {
            let mm = aD;
            return Ix(this.linkedFlag) && (mm = kD), this.linkedFlagSeen && (mm = bD), mm
          }
          onConfig(mm, Hm) {
            var Um;
            if (this.linkedFlag = (KD(mm) ? ax(mm.sessionRecording) ? null === (Um = mm.sessionRecording) || void 0 === Um ? void 0 : Um.linkedFlag : null : null == mm ? void 0 : mm.linkedFlag) || null, !Ix(this.linkedFlag) && !this.linkedFlagSeen) {
              const mm = Rx(this.linkedFlag) ? this.linkedFlag : this.linkedFlag.flag,
                Um = Rx(this.linkedFlag) ? null : this.linkedFlag.variant;
              this.J = this._instance.onFeatureFlags(((dm, xm) => {
                let Am = !1;
                if (ax(xm) && mm in xm) {
                  const Hm = xm[mm];
                  Am = sx(Hm) ? !0 === Hm : Um ? Hm === Um : !!Hm
                }
                const Dm = Am && !this.linkedFlagSeen;
                this.linkedFlagSeen = Am, Dm && Hm(mm, Um)
              }))
            }
          }
          onRemoteConfig(mm, Hm) {
            this.onConfig(mm, Hm)
          }
          stop() {
            this.J()
          }
        },
        cD = class {
          constructor(mm, Hm) {
            this._instance = mm, this.K = [], this.V = Hm
          }
          onConfig(mm) {
            var Hm;
            this.K = (KD(mm) ? ax(mm.sessionRecording) ? null === (Hm = mm.sessionRecording) || void 0 === Hm ? void 0 : Hm.eventTriggers : [] : null == mm ? void 0 : mm.eventTriggers) || []
          }
          onRemoteConfig(mm) {
            this.onConfig(mm)
          }
          X(mm) {
            return RD(this._instance, this.K.length, this.V, WA, VA, mm)
          }
          triggerStatus(mm) {
            const Hm = this.triggerStatusNoSideEffects(mm);
            return this._instance.register_for_session({
              [GA]: Hm
            }), Hm
          }
          triggerStatusNoSideEffects(mm) {
            return this.X(mm)
          }
          checkEventTriggerConditions(mm, Hm, Um) {
            if (0 === this.K.length) return;
            const dm = this.X(Um) === bD,
              xm = this.K.includes(mm);
            !dm && xm && Hm("event", mm)
          }
          stop() {}
        },
        vD = class {
          constructor(mm, Hm, Um) {
            if (this._instance = mm, this.group = Hm, this.Y = new QD(mm, Hm.id), this.tt = new cD(mm, Hm.id), this.et = new qD(mm), Hm.conditions.events && Hm.conditions.events.length > 0 || Hm.conditions.urls && Hm.conditions.urls.length > 0 || Hm.conditions.flag) {
              const mm = (Hm.conditions.events || []).map((mm => mm.name)),
                dm = {
                  urlTriggers: Hm.conditions.urls || [],
                  eventTriggers: mm,
                  linkedFlag: Hm.conditions.flag || null,
                  urlBlocklist: []
                };
              this.Y.onConfig(dm), this.tt.onConfig(dm), this.et.onConfig(dm, Um);
              const xm = [this.tt, this.Y, this.et];
              this.nt = "any" === Hm.conditions.matchType ? new sD(xm) : new pD(xm)
            } else this.nt = new MD
          }
          triggerStatus(mm) {
            return this.nt.triggerStatus(mm)
          }
          triggerStatusNoSideEffects(mm) {
            return this.nt.triggerStatusNoSideEffects(mm)
          }
          getPendingTriggerConditions(mm) {
            return "trigger_pending" !== this.triggerStatusNoSideEffects(mm) ? [] : [{
              label: "URL condition not matched",
              status: this.Y.triggerStatusNoSideEffects(mm)
            }, {
              label: "event condition not matched",
              status: this.tt.triggerStatusNoSideEffects(mm)
            }, {
              label: "linked flag condition not matched",
              status: this.et.triggerStatusNoSideEffects()
            }].filter((mm => {
              let {
                status: Hm
              } = mm;
              return Hm === aD
            })).map((mm => {
              let {
                label: Hm
              } = mm;
              return Hm
            }))
          }
          checkEventTriggerConditions(mm, Hm, Um) {
            this.tt.checkEventTriggerConditions(mm, Hm, Um)
          }
          checkUrlTriggerConditions(mm, Hm, Um, dm) {
            this.Y.checkUrlTriggerConditions(mm, Hm, Um, dm)
          }
          activateTrigger(mm, Hm) {
            var Um;
            const dm = "url" === mm ? OA + this.group.id : WA + this.group.id;
            null === (Um = this._instance.persistence) || void 0 === Um || Um.register({
              [dm]: Hm
            })
          }
          stop() {
            this.Y.stop(), this.tt.stop(), this.et.stop()
          }
        };

      function XD(mm) {
        if (mm.rrwebError) return hD;
        if (!mm.receivedFlags) return LD;
        if (!mm.isRecordingEnabled) return DD;
        if (mm.urlTriggerMatching.urlBlocked) return FD;
        const Hm = !0 === mm.isSampled,
          Um = new sD([mm.eventTriggerMatching, mm.urlTriggerMatching, mm.linkedFlagMatching]).triggerStatus(mm.sessionId);
        return Hm ? BD : "trigger_activated" === Um ? PD : "trigger_pending" === Um ? LD : !1 === mm.isSampled ? DD : PD
      }

      function tD(mm) {
        if (mm.rrwebError) return hD;
        if (!mm.receivedFlags) return LD;
        if (!mm.isRecordingEnabled) return DD;
        if (mm.urlTriggerMatching.urlBlocked) return FD;
        const Hm = new pD([mm.eventTriggerMatching, mm.urlTriggerMatching, mm.linkedFlagMatching]).triggerStatus(mm.sessionId),
          Um = Hm !== kD,
          dm = sx(mm.isSampled);
        return Um && "trigger_pending" === Hm ? LD : Um && "trigger_disabled" === Hm || dm && !mm.isSampled ? DD : !0 === mm.isSampled ? BD : PD
      }

      function jD() {
        const mm = [];
        return function(Hm, Um) {
          if (ax(Um) || hx(Um)) {
            for (; mm.length > 0 && mm[mm.length - 1] !== this;) mm.pop();
            return mm.includes(Um) ? "[Circular]" : (mm.push(Um), Um)
          }
          return Um
        }
      }

      function ZD(mm) {
        try {
          const Hm = JSON.stringify(mm, jD());
          return Hm ? new Blob([Hm]).size : 0
        } catch (mm) {
          return -1
        }
      }

      function CD(mm) {
        if (lx(mm)) return 4;
        if (kx(mm)) return 0;
        switch (typeof mm) {
          case "string":
            return mm.length + 2;
          case "number":
            return String(mm).length;
          case "boolean":
            return mm ? 4 : 5;
          case "object": {
            if (hx(mm)) {
              let Hm = 2;
              for (let Um = 0; mm.length > Um; Um++) {
                Um > 0 && (Hm += 1);
                const dm = mm[Um];
                Hm += kx(dm) || lx(dm) ? 4 : CD(dm)
              }
              return Hm
            }
            const Hm = mm;
            let Um = 2,
              dm = !0;
            for (const mm in Hm) {
              if (!{}.hasOwnProperty.call(Hm, mm)) continue;
              const xm = Hm[mm];
              kx(xm) || (dm || (Um += 1), dm = !1, Um += mm.length + 3 + CD(xm))
            }
            return Um
          }
          default:
            return 0
        }
      }

      function nD(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 6606028.8;
        if (mm.size >= Hm && mm.data.length > 1) {
          const Hm = Math.floor(mm.data.length / 2),
            Um = mm.sizes.slice(0, Hm),
            dm = mm.sizes.slice(Hm);
          return [nD({
            size: Um.reduce(((mm, Hm) => mm + Hm), 0),
            data: mm.data.slice(0, Hm),
            sizes: Um,
            sessionId: mm.sessionId,
            windowId: mm.windowId
          }), nD({
            size: dm.reduce(((mm, Hm) => mm + Hm), 0),
            data: mm.data.slice(Hm),
            sizes: dm,
            sessionId: mm.sessionId,
            windowId: mm.windowId
          })].flatMap((mm => mm))
        }
        return [mm]
      }
      var oD = Uint8Array,
        zD = Uint16Array,
        JD = Uint32Array,
        uD = new oD([0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0, 0, 0, 0]),
        TD = new oD([0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13, 0, 0]),
        eD = new oD([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]),
        SD = function(mm, Hm) {
          for (var Um = new zD(31), dm = 0; 31 > dm; ++dm) Um[dm] = Hm += 1 << mm[dm - 1];
          var xm = new JD(Um[30]);
          for (dm = 1; 30 > dm; ++dm)
            for (var Am = Um[dm]; Um[dm + 1] > Am; ++Am) xm[Am] = Am - Um[dm] << 5 | dm;
          return [Um, xm]
        },
        rD = SD(uD, 2),
        gD = rD[1];
      rD[0][28] = 258, gD[258] = 28;
      for (var yD = SD(TD, 0)[1], ED = new zD(32768), VD = 0; 32768 > VD; ++VD) {
        var WD = (43690 & VD) >>> 1 | (21845 & VD) << 1;
        ED[VD] = ((65280 & (WD = (61680 & (WD = (52428 & WD) >>> 2 | (13107 & WD) << 2)) >>> 4 | (3855 & WD) << 4)) >>> 8 | (255 & WD) << 8) >>> 1
      }
      var OD = function(mm, Hm, Um) {
          for (var dm = mm.length, xm = 0, Am = new zD(Hm); dm > xm; ++xm) ++Am[mm[xm] - 1];
          var Dm, Bm = new zD(Hm);
          for (xm = 0; Hm > xm; ++xm) Bm[xm] = Bm[xm - 1] + Am[xm - 1] << 1;
          if (Um) {
            Dm = new zD(1 << Hm);
            var Pm = 15 - Hm;
            for (xm = 0; dm > xm; ++xm)
              if (mm[xm])
                for (var Lm = xm << 4 | mm[xm], Fm = Hm - mm[xm], hm = Bm[mm[xm] - 1]++ << Fm, bm = hm | (1 << Fm) - 1; bm >= hm; ++hm) Dm[ED[hm] >>> Pm] = Lm
          } else
            for (Dm = new zD(dm), xm = 0; dm > xm; ++xm) Dm[xm] = ED[Bm[mm[xm] - 1]++] >>> 15 - mm[xm];
          return Dm
        },
        fD = new oD(288);
      for (VD = 0; 144 > VD; ++VD) fD[VD] = 8;
      for (VD = 144; 256 > VD; ++VD) fD[VD] = 9;
      for (VD = 256; 280 > VD; ++VD) fD[VD] = 7;
      for (VD = 280; 288 > VD; ++VD) fD[VD] = 8;
      var GD = new oD(32);
      for (VD = 0; 32 > VD; ++VD) GD[VD] = 5;
      var wD = OD(fD, 9, 0),
        YD = OD(GD, 5, 0),
        iD = function(mm) {
          return (mm / 8 | 0) + (7 & mm && 1)
        },
        mB = function(mm, Hm, Um) {
          (null == Hm || 0 > Hm) && (Hm = 0), (null == Um || Um > mm.length) && (Um = mm.length);
          var dm = new(mm instanceof zD ? zD : mm instanceof JD ? JD : oD)(Um - Hm);
          return dm.set(mm.subarray(Hm, Um)), dm
        },
        HB = function(mm, Hm, Um) {
          var dm = Hm / 8 | 0;
          mm[dm] |= Um <<= 7 & Hm, mm[dm + 1] |= Um >>> 8
        },
        UB = function(mm, Hm, Um) {
          var dm = Hm / 8 | 0;
          mm[dm] |= Um <<= 7 & Hm, mm[dm + 1] |= Um >>> 8, mm[dm + 2] |= Um >>> 16
        },
        dB = function(mm, Hm) {
          for (var Um = [], dm = 0; mm.length > dm; ++dm) mm[dm] && Um.push({
            s: dm,
            f: mm[dm]
          });
          var xm = Um.length,
            Am = Um.slice();
          if (!xm) return [new oD(0), 0];
          if (1 == xm) {
            var Dm = new oD(Um[0].s + 1);
            return Dm[Um[0].s] = 1, [Dm, 1]
          }
          Um.sort((function(mm, Hm) {
            return mm.f - Hm.f
          })), Um.push({
            s: -1,
            f: 25001
          });
          var Bm = Um[0],
            Pm = Um[1],
            Lm = 0,
            Fm = 1,
            hm = 2;
          for (Um[0] = {
              s: -1,
              f: Bm.f + Pm.f,
              l: Bm,
              r: Pm
            }; Fm != xm - 1;) Bm = Um[Um[hm].f > Um[Lm].f ? Lm++ : hm++], Pm = Um[Lm != Fm && Um[hm].f > Um[Lm].f ? Lm++ : hm++], Um[Fm++] = {
            s: -1,
            f: Bm.f + Pm.f,
            l: Bm,
            r: Pm
          };
          var bm = Am[0].s;
          for (dm = 1; xm > dm; ++dm) Am[dm].s > bm && (bm = Am[dm].s);
          var am = new zD(bm + 1),
            km = xB(Um[Fm - 1], am, 0);
          if (km > Hm) {
            dm = 0;
            var Rm = 0,
              lm = km - Hm,
              Im = 1 << lm;
            for (Am.sort((function(mm, Hm) {
                return am[Hm.s] - am[mm.s] || mm.f - Hm.f
              })); xm > dm; ++dm) {
              var Nm = Am[dm].s;
              if (Hm >= am[Nm]) break;
              Rm += Im - (1 << km - am[Nm]), am[Nm] = Hm
            }
            for (Rm >>>= lm; Rm > 0;) {
              var sm = Am[dm].s;
              Hm > am[sm] ? Rm -= 1 << Hm - am[sm]++ - 1 : ++dm
            }
            for (; dm >= 0 && Rm; --dm) {
              var pm = Am[dm].s;
              am[pm] == Hm && (--am[pm], ++Rm)
            }
            km = Hm
          }
          return [new oD(am), km]
        },
        xB = function(mm, Hm, Um) {
          return -1 == mm.s ? Math.max(xB(mm.l, Hm, Um + 1), xB(mm.r, Hm, Um + 1)) : Hm[mm.s] = Um
        },
        AB = function(mm) {
          for (var Hm = mm.length; Hm && !mm[--Hm];);
          for (var Um = new zD(++Hm), dm = 0, xm = mm[0], Am = 1, Dm = function(mm) {
              Um[dm++] = mm
            }, Bm = 1; Hm >= Bm; ++Bm)
            if (mm[Bm] == xm && Bm != Hm) ++Am;
            else {
              if (!xm && Am > 2) {
                for (; Am > 138; Am -= 138) Dm(32754);
                Am > 2 && (Dm(Am > 10 ? Am - 11 << 5 | 28690 : Am - 3 << 5 | 12305), Am = 0)
              } else if (Am > 3) {
                for (Dm(xm), --Am; Am > 6; Am -= 6) Dm(8304);
                Am > 2 && (Dm(Am - 3 << 5 | 8208), Am = 0)
              }
              for (; Am--;) Dm(xm);
              Am = 1, xm = mm[Bm]
            } return [Um.subarray(0, dm), Hm]
        },
        DB = function(mm, Hm) {
          for (var Um = 0, dm = 0; Hm.length > dm; ++dm) Um += mm[dm] * Hm[dm];
          return Um
        },
        BB = function(mm, Hm, Um) {
          var dm = Um.length,
            xm = iD(Hm + 2);
          mm[xm] = 255 & dm, mm[xm + 1] = dm >>> 8, mm[xm + 2] = 255 ^ mm[xm], mm[xm + 3] = 255 ^ mm[xm + 1];
          for (var Am = 0; dm > Am; ++Am) mm[xm + Am + 4] = Um[Am];
          return 8 * (xm + 4 + dm)
        },
        PB = function(mm, Hm, Um, dm, xm, Am, Dm, Bm, Pm, Lm, Fm) {
          HB(Hm, Fm++, Um), ++xm[256];
          for (var hm = dB(xm, 15), bm = hm[0], am = hm[1], km = dB(Am, 15), Rm = km[0], lm = km[1], Im = AB(bm), Nm = Im[0], sm = Im[1], pm = AB(Rm), Mm = pm[0], Km = pm[1], Qm = new zD(19), qm = 0; Nm.length > qm; ++qm) Qm[31 & Nm[qm]]++;
          for (qm = 0; Mm.length > qm; ++qm) Qm[31 & Mm[qm]]++;
          for (var cm = dB(Qm, 7), Xm = cm[0], tm = cm[1], jm = 19; jm > 4 && !Xm[eD[jm - 1]]; --jm);
          var Zm, Cm, nm, om, zm = Lm + 5 << 3,
            Jm = DB(xm, fD) + DB(Am, GD) + Dm,
            um = DB(xm, bm) + DB(Am, Rm) + Dm + 14 + 3 * jm + DB(Qm, Xm) + (2 * Qm[16] + 3 * Qm[17] + 7 * Qm[18]);
          if (Jm >= zm && um >= zm) return BB(Hm, Fm, mm.subarray(Pm, Pm + Lm));
          if (HB(Hm, Fm, 1 + (Jm > um)), Fm += 2, Jm > um) {
            Zm = OD(bm, am, 0), Cm = bm, nm = OD(Rm, lm, 0), om = Rm;
            var Tm = OD(Xm, tm, 0);
            for (HB(Hm, Fm, sm - 257), HB(Hm, Fm + 5, Km - 1), HB(Hm, Fm + 10, jm - 4), Fm += 14, qm = 0; jm > qm; ++qm) HB(Hm, Fm + 3 * qm, Xm[eD[qm]]);
            Fm += 3 * jm;
            for (var em = [Nm, Mm], Sm = 0; 2 > Sm; ++Sm) {
              var rm = em[Sm];
              for (qm = 0; rm.length > qm; ++qm) HB(Hm, Fm, Tm[gm = 31 & rm[qm]]), Fm += Xm[gm], gm > 15 && (HB(Hm, Fm, rm[qm] >>> 5 & 127), Fm += rm[qm] >>> 12)
            }
          } else Zm = wD, Cm = fD, nm = YD, om = GD;
          for (qm = 0; Bm > qm; ++qm)
            if (dm[qm] > 255) {
              var gm;
              UB(Hm, Fm, Zm[257 + (gm = dm[qm] >>> 18 & 31)]), Fm += Cm[gm + 257], gm > 7 && (HB(Hm, Fm, dm[qm] >>> 23 & 31), Fm += uD[gm]);
              var ym = 31 & dm[qm];
              UB(Hm, Fm, nm[ym]), Fm += om[ym], ym > 3 && (UB(Hm, Fm, dm[qm] >>> 5 & 8191), Fm += TD[ym])
            } else UB(Hm, Fm, Zm[dm[qm]]), Fm += Cm[dm[qm]];
          return UB(Hm, Fm, Zm[256]), Fm + Cm[256]
        },
        LB = new JD([65540, 131080, 131088, 131104, 262176, 1048704, 1048832, 2114560, 2117632]),
        FB = (new oD(0), function() {
          for (var mm = new JD(256), Hm = 0; 256 > Hm; ++Hm) {
            for (var Um = Hm, dm = 9; --dm;) Um = (1 & Um && 3988292384) ^ Um >>> 1;
            mm[Hm] = Um
          }
          return mm
        }()),
        hB = function(mm, Hm, Um) {
          for (; Um; ++Hm) mm[Hm] = Um, Um >>>= 8
        };

      function bB(mm, Hm) {
        var Um = "";
        if (!Hm && "undefined" != typeof TextDecoder) return (new TextDecoder).decode(mm);
        for (var dm = 0; mm.length > dm;) {
          var xm = mm[dm++];
          128 > xm || Hm ? Um += String.fromCharCode(xm) : 224 > xm ? Um += String.fromCharCode((31 & xm) << 6 | 63 & mm[dm++]) : 240 > xm ? Um += String.fromCharCode((15 & xm) << 12 | (63 & mm[dm++]) << 6 | 63 & mm[dm++]) : (xm = ((15 & xm) << 18 | (63 & mm[dm++]) << 12 | (63 & mm[dm++]) << 6 | 63 & mm[dm++]) - 65536, Um += String.fromCharCode(55296 | xm >> 10, 56320 | 1023 & xm))
        }
        return Um
      }
      var aB = class {
        constructor(mm) {
          let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          var Um, dm, xm, Am;
          this._rrweb = mm, this.it = Hm, this.rt = {}, this.ot = Date.now(), this.st = -1 / 0, this.ut = () => {
            const mm = Date.now(),
              Hm = mm - this.ot;
            Hm > 0 ? (this.ct = Math.min(this.dt, this.ct + Hm / 1e3 * this.ht), this.ot = mm) : this.ot = mm
          }, this.ft = mm => {
            if (!this.rt[mm]) {
              var Hm, Um;
              this.rt[mm] = !0;
              const dm = this.vt(mm);
              null === (Hm = (Um = this.it).onBlockedNode) || void 0 === Hm || Hm.call(Um, mm, dm)
            }
          }, this.yt = mm => {
            const Hm = this.vt(mm);
            if ("svg" !== (null == Hm ? void 0 : Hm.nodeName) && Hm instanceof Element) {
              const mm = Hm.closest("svg");
              if (mm) return [this._rrweb.mirror.getId(mm), mm]
            }
            return [mm, Hm]
          }, this.vt = mm => this._rrweb.mirror.getNode(mm), this.bt = mm => {
            var Hm, Um, dm, xm, Am, Dm, Bm, Pm;
            return (null !== (Hm = null === (Um = mm.removes) || void 0 === Um ? void 0 : Um.length) && void 0 !== Hm ? Hm : 0) + (null !== (dm = null === (xm = mm.attributes) || void 0 === xm ? void 0 : xm.length) && void 0 !== dm ? dm : 0) + (null !== (Am = null === (Dm = mm.texts) || void 0 === Dm ? void 0 : Dm.length) && void 0 !== Am ? Am : 0) + (null !== (Bm = null === (Pm = mm.adds) || void 0 === Pm ? void 0 : Pm.length) && void 0 !== Bm ? Bm : 0)
          }, this.throttleMutations = mm => {
            if (3 !== mm.type || 0 !== mm.data.source) return mm;
            const Hm = mm.data,
              Um = this.bt(Hm);
            if (Hm.attributes) {
              const mm = Hm.attributes.length;
              Hm.attributes = Hm.attributes.filter((mm => {
                const [Hm] = this.yt(mm.id);
                return !this.wt.consumeRateLimit(Hm) && mm
              }));
              const Um = mm - Hm.attributes.length;
              var dm, xm;
              Um > 0 && (null === (dm = (xm = this.it).onDroppedAttributeMutations) || void 0 === dm || dm.call(xm, Um))
            }
            const Am = this.bt(Hm);
            if (0 === Am && Um !== Am) return;
            if (this.kt) return mm;
            this.ut();
            const Dm = CD(mm);
            var Bm, Pm;
            return Dm > this.ct ? (null === (Bm = (Pm = this.it).onDroppedOversizedMutation) || void 0 === Bm || Bm.call(Pm, Dm), void this._t()) : (this.ct -= Dm, mm)
          }, this._t = () => {
            if (this.St) return;
            const mm = Math.max(0, this.xt - (Date.now() - this.st));
            this.St = setTimeout((() => {
              var mm, Hm;
              this.St = void 0, this.st = Date.now(), null === (mm = (Hm = this.it).requestFullSnapshot) || void 0 === mm || mm.call(Hm)
            }), mm)
          }, this.wt = new Kx({
            bucketSize: null !== (Um = this.it.bucketSize) && void 0 !== Um ? Um : 100,
            refillRate: null !== (dm = this.it.refillRate) && void 0 !== dm ? dm : 10,
            refillInterval: 1e3,
            I: this.ft,
            A: ox
          }), this.dt = null !== (xm = this.it.bytesBucketSize) && void 0 !== xm ? xm : 0, this.ht = null !== (Am = this.it.bytesRefillRate) && void 0 !== Am ? Am : 25600, this.kt = !Number.isFinite(this.dt) || 0 >= this.dt, this.ct = this.dt;
          const Dm = this.it.resyncIntervalMs;
          this.xt = Nx(Dm) && Number.isFinite(Dm) && Dm > 0 ? Dm : 3e5
        }
        reset() {
          this.rt = {}, this.St && (clearTimeout(this.St), this.St = void 0), this.st = Date.now()
        }
        stop() {
          this.wt.stop(), this.reset(), this.ct = this.dt, this.ot = Date.now(), this.st = -1 / 0
        }
      };
      Math.trunc || (Math.trunc = function(mm) {
        return 0 > mm ? Math.ceil(mm) : Math.floor(mm)
      }), Number.isInteger || (Number.isInteger = function(mm) {
        return Nx(mm) && isFinite(mm) && Math.floor(mm) === mm
      }), Ux && !kx(Ux.crypto) && crypto;
      let kB = null;
      const RB = {
        At() {
          if (!lx(kB)) return kB;
          if (kB = !0, kx(Ux)) kB = !1;
          else try {
            const mm = "__support__";
            RB.$t(mm, "xyz"), '"xyz"' !== RB.Ot(mm) && (kB = !1), RB.Pt(mm)
          } catch (mm) {
            kB = !1
          }
          return kB
        },
        Lt(mm) {
          ox.error("sessionStorage error: ", mm)
        },
        Ot(mm) {
          try {
            return null == Ux ? void 0 : Ux.sessionStorage.getItem(mm)
          } catch (mm) {
            RB.Lt(mm)
          }
          return null
        },
        Dt(mm) {
          try {
            return JSON.parse(RB.Ot(mm)) || null
          } catch (mm) {}
          return null
        },
        $t(mm, Hm) {
          try {
            return null == Ux || Ux.sessionStorage.setItem(mm, JSON.stringify(Hm)), !0
          } catch (mm) {
            RB.Lt(mm)
          }
          return !1
        },
        Pt(mm) {
          try {
            null == Ux || Ux.sessionStorage.removeItem(mm)
          } catch (mm) {
            RB.Lt(mm)
          }
        }
      };
      Cx.DEBUG = !1, Cx.LIB_VERSION = "1.438.7", Cx.LIB_NAME = "web";
      var lB = Cx,
        IB = class {
          constructor(mm) {
            if (!mm.persistence) throw new Error("it is not valid to not have persistence and be this far into setting up the application");
            this.Ft = mm.get_property.bind(mm), this.Nt = mm.persistence.set_property.bind(mm.persistence)
          }
          trackSize(mm, Hm) {
            this.Nt(fA, {
              sessionId: mm,
              size: this.currentTrackedSize(mm) + Hm
            })
          }
          currentTrackedSize(mm) {
            const Hm = this.Ft(fA);
            return ax(Um = Hm) && Rx(Um.sessionId) && Nx(Um.size) && Hm.sessionId === mm ? Hm.size : 0;
            var Um
          }
        };

      function NB(mm, Hm) {
        return function(mm) {
          let Hm = 0;
          for (let Um = 0; mm.length > Um; Um++) Hm = (Hm << 5) - Hm + mm.charCodeAt(Um), Hm |= 0;
          return Math.abs(Hm)
        }(mm) % 100 < Mx(100 * Hm, 0, 100, ox)
      }
      const sB = (mm, Hm) => {
          if (!(mm => {
              try {
                new RegExp(mm)
              } catch (mm) {
                return !1
              }
              return !0
            })(Hm)) return !1;
          try {
            return new RegExp(Hm).test(mm)
          } catch (mm) {
            return !1
          }
        },
        pB = mm => mm.toLowerCase(),
        MB = {
          exact: (mm, Hm) => Hm.some((Hm => mm.some((mm => Hm === mm)))),
          is_not: (mm, Hm) => Hm.every((Hm => mm.every((mm => Hm !== mm)))),
          regex: (mm, Hm) => Hm.some((Hm => mm.some((mm => sB(Hm, mm))))),
          not_regex: (mm, Hm) => Hm.every((Hm => mm.every((mm => !sB(Hm, mm))))),
          icontains: (mm, Hm) => Hm.map(pB).some((Hm => mm.map(pB).some((mm => Hm.includes(mm))))),
          not_icontains: (mm, Hm) => Hm.map(pB).every((Hm => mm.map(pB).every((mm => !Hm.includes(mm))))),
          gt: (mm, Hm) => Hm.some((Hm => {
            const Um = parseFloat(Hm);
            return !isNaN(Um) && mm.some((mm => Um > parseFloat(mm)))
          })),
          lt: (mm, Hm) => Hm.some((Hm => {
            const Um = parseFloat(Hm);
            return !isNaN(Um) && mm.some((mm => Um < parseFloat(mm)))
          }))
        },
        KB = new Set(["is_not", "not_icontains", "not_regex"]);

      function QB(mm, Hm, Um) {
        return !mm || 0 === mm.length || mm.every((mm => {
          const dm = "person" === mm.type ? Um : Hm,
            xm = null == dm ? void 0 : dm[mm.key],
            Am = mm.operator || "exact";
          if (kx(xm) || lx(xm)) return KB.has(Am);
          const Dm = MB[Am];
          return !!Dm && !kx(mm.value) && !lx(mm.value) && Dm(hx(mm.value) ? mm.value.map(String) : [String(mm.value)], hx(xm) ? xm.map(String) : [String(xm)])
        }))
      }
      const qB = zx("[SessionRecording]");

      function cB(mm, Hm) {
        return Hm ? mm : "!" + mm
      }

      function vB(mm, Hm) {
        return mm === Hm || mm !== "!" + Hm && null
      }
      var XB = class {
          constructor(mm, Hm, Um, dm, xm, Am, Dm) {
            this._instance = mm, this.Y = Hm, this.tt = Um, this.et = dm, this.qt = xm, this.jt = Am, this.Bt = Dm, this.zt = null, this.Ht = tD
          }
          onRemoteConfig(mm) {
            this.zt = Nx(mm.sampleRate) ? mm.sampleRate : null, "any" === mm.triggerMatchType ? (this.Ut = new sD([this.tt, this.Y]), this.Ht = XD) : (this.Ut = new pD([this.tt, this.Y]), this.Ht = tD), this._instance.register_for_session({
              [mD]: mm.triggerMatchType
            }), this.Y.onConfig(mm), this.tt.onConfig(mm), this.et.onConfig(mm, ((mm, Hm) => {
              this.qt("linked_flag_matched", {
                flag: mm,
                variant: Hm
              }), this.Bt()
            }))
          }
          getStatus(mm) {
            return this.Ht({
              receivedFlags: !0,
              isRecordingEnabled: !0,
              isSampled: mm.isSampled,
              rrwebError: mm.rrwebError,
              urlTriggerMatching: mm.urlTriggerMatching,
              eventTriggerMatching: mm.eventTriggerMatching,
              linkedFlagMatching: mm.linkedFlagMatching,
              sessionId: mm.sessionId
            })
          }
          getMinimumDuration(mm) {
            const Hm = this._instance.get_property("$session_recording_remote_config"),
              Um = null == Hm ? void 0 : Hm.minimumDurationMilliseconds;
            return Nx(Um) ? Um : null
          }
          checkUrlTriggers(mm, Hm, Um, dm) {
            this.Y.checkUrlTriggerConditions(Hm, Um, dm, mm)
          }
          setupEventTriggerListeners(mm, Hm, Um) {
            if (0 !== this.tt.K.length && Ix(this.Wt)) return this.Wt = mm((mm => {
              try {
                this.tt.checkEventTriggerConditions(mm.event, Um, Hm)
              } catch (mm) {
                qB.error("Could not activate event trigger", mm)
              }
            })), this.Wt
          }
          makeSamplingDecisions(mm) {
            var Hm;
            const Um = this.zt;
            var dm, xm;
            if (!Nx(Um)) return null === (dm = this._instance.persistence) || void 0 === dm || dm.unregister("$session_is_sampled"), void(null === (xm = this._instance.persistence) || void 0 === xm || xm.unregister("$replay_sample_rate"));
            const Am = this._instance.get_property(yA),
              Dm = this._instance.get_property("$replay_sample_rate"),
              Bm = vB(Am, mm),
              Pm = Nx(Dm) && Dm !== Um,
              Lm = kx(Dm) && Am === mm,
              Fm = Pm || Lm || !sx(Bm),
              hm = Fm ? NB(mm, Um) : Bm;
            Fm && (hm ? this.qt("sampled") : qB.warn(`Sample rate (${Um}) has determined that this sessionId (${mm}) will not be sent to the server.`)), null === (Hm = this._instance.persistence) || void 0 === Hm || Hm.register({
              $session_is_sampled: cB(mm, hm),
              $replay_sample_rate: lx(Dm) && Am === mm ? null : Um
            })
          }
          ensureSamplingDecision(mm) {
            if (!Nx(this.zt)) return;
            const Hm = this._instance.get_property(yA);
            sx(vB(Hm, mm)) || this.makeSamplingDecisions(mm)
          }
          onFlushComplete() {}
          clearConditionalRecordingPersistence() {
            var mm, Hm, Um, dm, xm;
            null === (mm = this._instance.persistence) || void 0 === mm || mm.unregister("$session_recording_event_trigger_activated_session"), null === (Hm = this._instance.persistence) || void 0 === Hm || Hm.unregister("$session_recording_url_trigger_activated_session"), null === (Um = this._instance.persistence) || void 0 === Um || Um.unregister("$session_is_sampled"), null === (dm = this._instance.persistence) || void 0 === dm || dm.unregister("$replay_sample_rate"), null === (xm = this._instance.persistence) || void 0 === xm || xm.unregister("$session_past_minimum_duration")
          }
          updateActiveTriggers(mm) {}
          hasPendingTriggers(mm) {
            var Hm;
            return (null === (Hm = this.Ut) || void 0 === Hm ? void 0 : Hm.triggerStatus(mm)) === aD
          }
          getPendingTriggerConditions(mm) {
            return [{
              label: "URL condition not matched",
              status: this.Y.triggerStatusNoSideEffects(mm)
            }, {
              label: "event condition not matched",
              status: this.tt.triggerStatusNoSideEffects(mm)
            }, {
              label: "linked flag condition not matched",
              status: this.et.triggerStatusNoSideEffects()
            }].filter((mm => {
              let {
                status: Hm
              } = mm;
              return Hm === aD
            })).map((mm => {
              let {
                label: Hm
              } = mm;
              return Hm
            }))
          }
          stop() {
            var mm;
            null === (mm = this.Wt) || void 0 === mm || mm.call(this), this.Wt = void 0, this.tt.stop(), this.Y.stop(), this.et.stop()
          }
        },
        tB = class {
          constructor(mm, Hm, Um, dm, xm) {
            this._instance = mm, this.Y = Hm, this.qt = Um, this.Vt = dm, this.Bt = xm, this.Gt = [], this.Qt = new Map, this.Zt = !1
          }
          onRemoteConfig(mm) {
            mm.triggerGroups && 0 !== mm.triggerGroups.length ? (this.Jt(mm.triggerGroups), this._instance.register_for_session({
              [mD]: "v2_trigger_groups",
              [HD]: mm.triggerGroups.length
            }), this.Y.onConfig(mm)) : qB.warn("[V2Strategy] No trigger groups configured")
          }
          getStatus(mm) {
            return function(mm) {
              if (mm.rrwebError) return hD;
              if (!mm.receivedFlags) return LD;
              if (!mm.isRecordingEnabled) return DD;
              if (mm.urlTriggerMatching.urlBlocked) return FD;
              const Hm = mm.triggerGroupMatchers,
                Um = mm.triggerGroupSamplingResults;
              if (0 === Hm.length) return DD;
              let dm = !1,
                xm = !1;
              for (const Am of Hm) {
                const Hm = Am.triggerStatus(mm.sessionId);
                if ("trigger_activated" === Hm) {
                  const mm = Am.group.id,
                    Hm = Um.get(mm);
                  kx(Hm) ? ox.warn("[V2 Triggers] Group activated but no sampling decision found", {
                    groupId: mm
                  }) : !0 === Hm && (xm = !0)
                } else "trigger_pending" === Hm && (dm = !0)
              }
              return xm ? BD : dm ? LD : DD
            }({
              receivedFlags: !0,
              isRecordingEnabled: !0,
              isSampled: mm.isSampled,
              rrwebError: mm.rrwebError,
              urlTriggerMatching: mm.urlTriggerMatching,
              eventTriggerMatching: mm.eventTriggerMatching,
              linkedFlagMatching: mm.linkedFlagMatching,
              sessionId: mm.sessionId,
              triggerGroupMatchers: this.Gt,
              triggerGroupSamplingResults: this.Qt,
              minimumDuration: this.getMinimumDuration(mm.sessionId)
            })
          }
          getMinimumDuration(mm) {
            let Hm = null;
            for (const Um of this.Gt)
              if ("trigger_activated" === Um.triggerStatus(mm)) {
                const mm = Um.group.minDurationMs;
                Nx(mm) && (lx(Hm) || Hm > mm) && (Hm = mm)
              } return Hm
          }
          checkUrlTriggers(mm, Hm, Um, dm) {
            this.Y.checkUrlBlocklist(Hm, Um);
            for (const xm of this.Gt) xm.checkUrlTriggerConditions(Hm, Um, (Hm => {
              this.Kt(xm, void 0) && (xm.activateTrigger(Hm, mm), this.updateActiveTriggers(mm), this.Bt(Hm))
            }), mm)
          }
          setupEventTriggerListeners(mm, Hm, Um) {
            return this.Wt = mm((mm => {
              var Um;
              if (this.Zt) return qB.info("[SessionRecorder] Stopping trigger checks - initial buffer flushed"), null === (Um = this.Wt) || void 0 === Um || Um.call(this), void(this.Wt = void 0);
              try {
                for (const Um of this.Gt) Um.checkEventTriggerConditions(mm.event, (dm => {
                  if (!this.Kt(Um, mm.properties)) return;
                  const xm = (Um.group.conditions.events || []).filter((Hm => Hm.name === mm.event)),
                    Am = this._instance.get_property(Vx);
                  xm.some((Hm => !Hm.properties || 0 === Hm.properties.length || QB(Hm.properties, mm.properties, Am))) && (Um.activateTrigger(dm, Hm), this.updateActiveTriggers(Hm), this.Bt(dm))
                }), Hm)
              } catch (mm) {
                qB.error("Could not activate event trigger for trigger groups", mm)
              }
            })), this.Wt
          }
          makeSamplingDecisions(mm) {
            for (const Um of this.Gt) {
              var Hm;
              const dm = Um.group,
                xm = dm.id,
                Am = dm.sampleRate,
                Dm = "$posthog_sr_group_sampling_" + xm,
                Bm = this._instance.get_property(Dm);
              let Pm = null,
                Lm = !1,
                Fm = !1,
                hm = !1;
              if (ax(Bm)) {
                const Hm = Bm.sessionId,
                  Um = Bm.sampleRate,
                  dm = Bm.sampled;
                Lm = "string" == typeof Hm && Hm !== mm, Fm = Nx(Um) && Um !== Am, Pm = Hm === mm && Nx(Um) && Um === Am && sx(dm) ? dm : null
              } else Pm = Bm === mm || null, Lm = "string" == typeof Bm && Bm !== mm, hm = Bm === mm;
              const bm = Lm || Fm || hm || !sx(Pm),
                am = bm ? NB(mm + xm, Am) : Pm;
              bm && this.Vt("triggerGroupSamplingDecisionMade", {
                group_id: xm,
                group_name: dm.name,
                sampleRate: Am,
                isSampled: am
              }), this.Qt.set(xm, am), null === (Hm = this._instance.persistence) || void 0 === Hm || Hm.register({
                [Dm]: {
                  sessionId: mm,
                  sampleRate: Am,
                  sampled: am
                }
              })
            }
            this.updateActiveTriggers(mm)
          }
          ensureSamplingDecision(mm) {}
          onFlushComplete() {
            this.Zt = !0
          }
          clearConditionalRecordingPersistence() {
            var mm, Hm, Um;
            null === (mm = this._instance.persistence) || void 0 === mm || mm.unregister("$session_is_sampled"), null === (Hm = this._instance.persistence) || void 0 === Hm || Hm.unregister("$replay_sample_rate"), null === (Um = this._instance.persistence) || void 0 === Um || Um.unregister("$session_past_minimum_duration");
            for (const Dm of this.Gt) {
              var dm, xm, Am;
              const mm = Dm.group.id;
              null === (dm = this._instance.persistence) || void 0 === dm || dm.unregister("$posthog_sr_group_event_trigger_" + mm), null === (xm = this._instance.persistence) || void 0 === xm || xm.unregister("$posthog_sr_group_url_trigger_" + mm), null === (Am = this._instance.persistence) || void 0 === Am || Am.unregister("$posthog_sr_group_sampling_" + mm)
            }
          }
          updateActiveTriggers(mm) {
            const Hm = [];
            for (const Um of this.Gt) {
              const dm = Um.group,
                xm = dm.id,
                Am = "trigger_activated" === Um.triggerStatus(mm),
                Dm = !0 === this.Qt.get(xm);
              Am && Hm.push({
                id: xm,
                name: dm.name,
                matched: !0,
                sampled: Dm
              })
            }
            this._instance.register_for_session({
              [YA]: Hm
            })
          }
          hasPendingTriggers(mm) {
            for (const Hm of this.Gt)
              if ("trigger_pending" === Hm.triggerStatus(mm)) return !0;
            return !1
          }
          getPendingTriggerConditions(mm) {
            return this.Gt.flatMap((Hm => "trigger_pending" !== Hm.triggerStatusNoSideEffects(mm) ? [] : Hm.getPendingTriggerConditions(mm).map((mm => `trigger group "${Hm.group.name}": ${mm}`))))
          }
          stop() {
            var mm;
            null === (mm = this.Wt) || void 0 === mm || mm.call(this), this.Wt = void 0, this.Gt.forEach((mm => mm.stop())), this.Gt = [], this.Qt.clear(), this.Y.stop()
          }
          Kt(mm, Hm) {
            const Um = mm.group.conditions.properties;
            return !Um || 0 === Um.length || QB(Um, Hm, this._instance.get_property(Vx))
          }
          Jt(mm) {
            this.Gt.forEach((mm => mm.stop())), this.Gt = [], this.Qt.clear();
            for (const Hm of mm) {
              const mm = new vD(this._instance, Hm, ((mm, Um) => {
                this.qt("linked_flag_matched", {
                  flag: mm,
                  variant: Um,
                  group_id: Hm.id,
                  group_name: Hm.name
                }), this.Bt()
              }));
              this.Gt.push(mm)
            }
          }
        };
      const jB = ["gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "irclid", "_kx"],
        ZB = 1e5,
        CB = /^[A-Za-z0-9]*[A-Za-z][A-Za-z0-9]*$/,
        nB = [],
        oB = () => !1,
        zB = "@type @id actionStatus availability bestRating contentRating encodingFormat eventAttendanceMode eventStatus highPrice inLanguage isAccessibleForFree isFamilyFriendly itemCondition itemListOrder lowPrice maximumAttendeeCapacity nonprofitStatus numberOfItems offerCount position price priceCurrency priceValidUntil publicAccess ratingCount ratingValue reviewCount smokingAllowed worstRating".split(" "),
        JB = "Action BorrowAction ReadAction SearchAction SeekToAction SolveMathAction WatchAction".split(" "),
        uB = "AutoDealer Bakery BarOrPub CafeOrCoffeeShop CollegeOrUniversity Corporation DaySpa Dentist EducationalOrganization Electrician FoodEstablishment GovernmentOrganization HealthClub Hotel LegalService Library LibrarySystem LocalBusiness Locksmith LodgingBusiness MedicalBusiness NGO OnlineStore Organization PerformingGroup Pharmacy Physician Plumber RealEstateAgent Restaurant School SportsOrganization Store".split(" "),
        TB = "Accommodation AdministrativeArea Country Place State".split(" "),
        eB = {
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
            potentialAction: JB,
            publisher: uB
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
            item: nB
          },
          Offer: {
            seller: uB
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
            manufacturer: uB,
            offers: ["Offer", "AggregateOffer"],
            aggregateRating: ["AggregateRating"]
          },
          Service: {
            name: !0,
            serviceType: !0,
            category: !0,
            provider: uB,
            areaServed: TB,
            offers: ["AggregateOffer", "Offer"],
            aggregateRating: ["AggregateRating"]
          },
          OfferCatalog: {
            name: !0,
            itemListElement: nB
          }
        },
        SB = [
          ["3DModel AboutPage Answer Article AudioObject Blog BlogPosting Book Clip CollectionPage Comment ContactPage Course CreativeWorkSeason CreativeWorkSeries DataCatalog DataDownload DataFeed Dataset DiscussionForumPosting Episode FAQPage Game HowTo HowToDirection HowToSection HowToStep HowToTip ImageObject LearningResource MediaObject Message MobileApplication Movie MusicPlaylist MusicRecording NewsArticle Photograph PodcastEpisode PodcastSeries ProfilePage QAPage Question Quiz Recipe Review ScholarlyArticle SearchResultsPage SiteNavigationElement SocialMediaPosting SoftwareApplication TVEpisode TVSeries TechArticle VacationRental VideoGame VideoObject WebApplication WebPage WebPageElement WebSite".split(" "), eB.CreativeWork],
          ["BroadcastEvent BusinessEvent EducationEvent Festival MusicEvent SportsEvent TheaterEvent".split(" "), eB.Event],
          [uB, eB.Organization],
          [TB, eB.Place],
          ["Car IndividualProduct ProductGroup ProductModel".split(" "), eB.Product]
        ];

      function rB(mm, Hm) {
        return Lx.call(mm, Hm) ? mm[Hm] : void 0
      }

      function gB(mm) {
        const Hm = typeof mm;
        return lx(mm) || "string" === Hm || "number" === Hm || "boolean" === Hm
      }

      function yB(mm, Hm) {
        return Hm && function(mm) {
          return Rx(mm) && /^(https?:\/\/|\/|\.\.?\/)/i.test(mm.trim())
        }(mm) ? Hm(mm.trim()) || void 0 : mm
      }

      function EB(mm, Hm) {
        return hx(mm) && mm.every(gB) ? mm.map((mm => yB(mm, Hm))).filter((mm => !kx(mm))) : gB(mm) ? yB(mm, Hm) : void 0
      }

      function VB(mm, Hm) {
        if ("string" != typeof mm) return;
        const Um = mm.trim(),
          dm = Um.indexOf("#"),
          xm = 0 > dm ? Um : Um.slice(dm + 1);
        if (xm && !(0 > dm && (/^[a-z][a-z\d+.-]*:/i.test(Um) || Um.includes("/") || Um.includes("?")))) try {
          return Hm(xm) ? xm : void 0
        } catch (mm) {
          return
        }
      }

      function WB(mm) {
        if (Lx.call(eB, mm)) return eB[mm];
        for (const [Hm, Um] of SB)
          if (Hm.includes(mm)) return Um
      }

      function OB(mm, Hm, Um) {
        Object.defineProperty(mm, Hm, {
          configurable: !0,
          enumerable: !0,
          value: Um,
          writable: !0
        })
      }

      function fB(mm, Hm, Um, dm) {
        if (hx(mm)) {
          const xm = mm.map((mm => fB(mm, Hm, Um, dm))).filter((mm => !kx(mm)));
          return xm.length ? xm : void 0
        }
        return GB(mm, Hm, Um, dm) || void 0
      }

      function GB(mm, Hm, Um, dm) {
        if (!ax(mm) || ! function(mm) {
            return mm.remainingNodes ? (mm.remainingNodes--, !0) : (mm.exceeded = !0, !1)
          }(Um)) return null;
        const xm = rB(mm, "@type"),
          Am = function(mm) {
            const Hm = new Set,
              Um = "string" == typeof mm ? [mm] : hx(mm) ? mm : [],
              dm = [];
            for (const xm of Um) {
              if ("string" != typeof xm) continue;
              const mm = xm.replace(/^https?:\/\/schema\.org\//, "");
              if (100 >= mm.length && CB.test(mm) && !Hm.has(mm) && (Hm.add(mm), dm.push(mm), 20 === dm.length)) break
            }
            return dm
          }(xm),
          Dm = Am.filter((mm => !!WB(mm) && (!dm || !dm.length || dm.includes(mm)))),
          Bm = {};
        for (const Lm of zB) {
          const dm = "@type" === Lm ? Am.length ? "string" == typeof xm ? Am[0] : Am : void 0 : "@id" === Lm ? VB(rB(mm, Lm), Hm) : EB(rB(mm, Lm), Um.maskUrl);
          kx(dm) || OB(Bm, Lm, dm)
        }
        for (const Lm of Dm) {
          const dm = WB(Lm);
          for (const xm of Object.keys(dm)) {
            const Am = rB(mm, xm),
              Dm = dm[xm];
            if (!0 === Dm) {
              const mm = EB(Am, Um.maskUrl);
              kx(mm) || OB(Bm, xm, mm)
            } else {
              const mm = fB(Am, Hm, Um, Dm);
              kx(mm) || OB(Bm, xm, mm)
            }
          }
        }
        const Pm = fB(rB(mm, "@graph"), Hm, Um);
        return kx(Pm) || OB(Bm, "@graph", Pm), Object.keys(Bm).length ? Bm : null
      }

      function wB(mm, Hm, Um) {
        if (!ax(mm)) return null;
        const xm = rB(mm, "@context");
        if ("string" != typeof xm || !/^https?:\/\/schema\.org\/?$/.test(xm)) return null;
        const Am = GB(mm, Hm, Um);
        return Am ? dm({
          "@context": "https://schema.org"
        }, Am) : null
      }

      function YB(mm) {
        var Hm;
        return "SCRIPT" === mm.nodeName && "application/ld+json" === (null === (Hm = mm.getAttribute("type")) || void 0 === Hm ? void 0 : Hm.trim().toLowerCase())
      }

      function iB(mm, Hm, Um) {
        if ("string" == typeof Hm ? mm.classList.contains(Hm) : Hm && Array.from(mm.classList).some((mm => (Hm.lastIndex = 0, Hm.test(mm))))) return !0;
        try {
          return !!Um && mm.matches(Um)
        } catch (mm) {
          return !1
        }
      }

      function mP(mm, Hm, Um) {
        for (let dm = mm; dm;) {
          if (iB(dm, Hm, Um)) return !0;
          const mm = dm.parentNode;
          dm = dm.parentElement || (mm && mm.nodeType === mm.DOCUMENT_FRAGMENT_NODE ? mm.host : null)
        }
        return !1
      }

      function HP(mm) {
        return YB(mm) ? [mm] : mm.nodeType !== mm.ELEMENT_NODE ? [] : Array.from(mm.querySelectorAll("script")).filter(YB)
      }

      function UP(mm) {
        return ax(mm) ? mm.network_timing : mm
      }
      const dP = zx("[SessionRecording]"),
        xP = [1, 2, 3, 4, 5, 6, 7, 12],
        AP = mm => ({
          rrwebMethod: mm,
          enqueuedAt: Date.now(),
          attempt: 1
        });

      function DP() {
        var mm;
        return null == Bx || null === (mm = Bx.__PosthogExtensions__) || void 0 === mm ? void 0 : mm.rrweb
      }

      function BP() {
        var mm;
        return null === (mm = DP()) || void 0 === mm ? void 0 : mm.record
      }

      function PP(mm) {
        try {
          return JSON.stringify(mm)
        } catch (Hm) {
          if (Hm instanceof RangeError) throw Hm;
          return JSON.stringify(mm, jD())
        }
      }

      function LP(mm) {
        return bB(function(mm, Hm) {
          void 0 === Hm && (Hm = {});
          var Um = function() {
              var mm = 4294967295;
              return {
                p(Hm) {
                  for (var Um = mm, dm = 0; Hm.length > dm; ++dm) Um = FB[255 & Um ^ Hm[dm]] ^ Um >>> 8;
                  mm = Um
                },
                d: () => 4294967295 ^ mm
              }
            }(),
            dm = mm.length;
          Um.p(mm);
          var xm, Am, Dm, Bm, Pm = (Bm = 10 + ((xm = Hm).filename && xm.filename.length + 1 || 0), function(mm, Hm, Um, dm, xm, Am) {
              var Dm = mm.length,
                Bm = new oD(dm + Dm + 5 * (1 + Math.floor(Dm / 7e3)) + 8),
                Pm = Bm.subarray(dm, Bm.length - 8),
                Lm = 0;
              if (!Hm || 8 > Dm)
                for (var Fm = 0; Dm >= Fm; Fm += 65535) {
                  var hm = Fm + 65535;
                  Dm > hm ? Lm = BB(Pm, Lm, mm.subarray(Fm, hm)) : (Pm[Fm] = Am, Lm = BB(Pm, Lm, mm.subarray(Fm, Dm)))
                } else {
                  for (var bm = LB[Hm - 1], am = bm >>> 13, km = 8191 & bm, Rm = (1 << Um) - 1, lm = new zD(32768), Im = new zD(Rm + 1), Nm = Math.ceil(Um / 3), sm = 2 * Nm, pm = function(Hm) {
                      return (mm[Hm] ^ mm[Hm + 1] << Nm ^ mm[Hm + 2] << sm) & Rm
                    }, Mm = new JD(25e3), Km = new zD(288), Qm = new zD(32), qm = 0, cm = 0, Xm = (Fm = 0, 0), tm = 0, jm = 0; Dm > Fm; ++Fm) {
                    var Zm = pm(Fm),
                      Cm = 32767 & Fm,
                      nm = Im[Zm];
                    if (lm[Cm] = nm, Im[Zm] = Cm, Fm >= tm) {
                      var om = Dm - Fm;
                      if ((qm > 7e3 || Xm > 24576) && om > 423) {
                        Lm = PB(mm, Pm, 0, Mm, Km, Qm, cm, Xm, jm, Fm - jm, Lm), Xm = qm = cm = 0, jm = Fm;
                        for (var zm = 0; 286 > zm; ++zm) Km[zm] = 0;
                        for (zm = 0; 30 > zm; ++zm) Qm[zm] = 0
                      }
                      var Jm = 2,
                        um = 0,
                        Tm = km,
                        em = Cm - nm & 32767;
                      if (om > 2 && Zm == pm(Fm - em))
                        for (var Sm = Math.min(am, om) - 1, rm = Math.min(32767, Fm), gm = Math.min(258, om); rm >= em && --Tm && Cm != nm;) {
                          if (mm[Fm + Jm] == mm[Fm + Jm - em]) {
                            for (var ym = 0; gm > ym && mm[Fm + ym] == mm[Fm + ym - em]; ++ym);
                            if (ym > Jm) {
                              if (Jm = ym, um = em, ym > Sm) break;
                              var Em = Math.min(em, ym - 2),
                                Vm = 0;
                              for (zm = 0; Em > zm; ++zm) {
                                var Wm = Fm - em + zm + 32768 & 32767,
                                  Om = Wm - lm[Wm] + 32768 & 32767;
                                Om > Vm && (Vm = Om, nm = Wm)
                              }
                            }
                          }
                          em += (Cm = nm) - (nm = lm[Cm]) + 32768 & 32767
                        }
                      if (um) {
                        Mm[Xm++] = 268435456 | gD[Jm] << 18 | yD[um];
                        var fm = 31 & gD[Jm],
                          Gm = 31 & yD[um];
                        cm += uD[fm] + TD[Gm], ++Km[257 + fm], ++Qm[Gm], tm = Fm + Jm, ++qm
                      } else Mm[Xm++] = mm[Fm], ++Km[mm[Fm]]
                    }
                  }
                  Lm = PB(mm, Pm, Am, Mm, Km, Qm, cm, Xm, jm, Fm - jm, Lm)
                }
              return mB(Bm, 0, dm + iD(Lm) + 8)
            }(Am = mm, null == (Dm = Hm).level ? 6 : Dm.level, null == Dm.mem ? Math.ceil(1.5 * Math.max(8, Math.min(13, Math.log(Am.length)))) : 12 + Dm.mem, Bm, 0, !0)),
            Lm = Pm.length;
          return function(mm, Hm) {
            var Um = Hm.filename;
            if (mm[0] = 31, mm[1] = 139, mm[2] = 8, mm[8] = 2 > Hm.level ? 4 : 9 == Hm.level ? 2 : 0, mm[9] = 3, 0 != Hm.mtime && hB(mm, 4, Math.floor(new Date(Hm.mtime || Date.now()) / 1e3)), Um) {
              mm[3] = 8;
              for (var dm = 0; Um.length >= dm; ++dm) mm[dm + 10] = Um.charCodeAt(dm)
            }
          }(Pm, Hm), hB(Pm, Lm - 8, Um.d()), hB(Pm, Lm - 4, dm), Pm
        }(function(mm) {
          var Hm = mm.length;
          if ("undefined" != typeof TextEncoder) return (new TextEncoder).encode(mm);
          for (var Um = new oD(mm.length + (mm.length >>> 1)), dm = 0, xm = function(mm) {
              Um[dm++] = mm
            }, Am = 0; Hm > Am; ++Am) {
            if (dm + 5 > Um.length) {
              var Dm = new oD(dm + 8 + (Hm - Am << 1));
              Dm.set(Um), Um = Dm
            }
            var Bm = mm.charCodeAt(Am);
            128 > Bm ? xm(Bm) : 2048 > Bm ? (xm(192 | Bm >>> 6), xm(128 | 63 & Bm)) : Bm > 55295 && 57344 > Bm ? (xm(240 | (Bm = 65536 + (1047552 & Bm) | 1023 & mm.charCodeAt(++Am)) >>> 18), xm(128 | Bm >>> 12 & 63), xm(128 | Bm >>> 6 & 63), xm(128 | 63 & Bm)) : (xm(224 | Bm >>> 12), xm(128 | Bm >>> 6 & 63), xm(128 | 63 & Bm))
          }
          return mB(Um, 0, dm)
        }(PP(mm))), !0)
      }

      function FP(mm) {
        return hP.apply(this, arguments)
      }

      function hP() {
        return hP = Am((function*(mm) {
          const Hm = yield function(mm) {
            return jx.apply(this, arguments)
          }(PP(mm), lB.DEBUG, {
            rethrow: !0
          });
          return bB(new Uint8Array(yield Hm.arrayBuffer()), !0)
        })), hP.apply(this, arguments)
      }
      let bP, aP;
      const kP = "undefined" != typeof globalThis && "CompressionStream" in globalThis && "TextEncoder" in globalThis && "Response" in globalThis && "function" == typeof Response.prototype.blob;
      let RP = !1;

      function lP(mm) {
        var Hm;
        return hx(mm) && 0 === mm.length ? (bP = null !== (Hm = bP) && void 0 !== Hm ? Hm : LP([]), bP) : LP(mm)
      }

      function IP(mm) {
        return NP.apply(this, arguments)
      }

      function NP() {
        return (NP = Am((function*(mm) {
          var Hm;
          return hx(mm) && 0 === mm.length ? bP || (aP = null !== (Hm = aP) && void 0 !== Hm ? Hm : FP([]).then((mm => (bP = mm, mm))).catch((mm => {
            throw bP = void 0, aP = void 0, mm
          })), aP) : FP(mm)
        }))).apply(this, arguments)
      }

      function sP(mm) {
        return kP && !RP && function(mm) {
          return 2 === mm.type || 3 === mm.type && (0 === mm.data.source || 8 === mm.data.source)
        }(mm)
      }

      function pP(mm) {
        return {
          event: mm,
          size: CD(mm)
        }
      }

      function MP(mm, Hm) {
        return dm(dm({}, mm), {}, {
          data: Hm,
          cv: "2024-10"
        })
      }

      function KP(mm, Hm) {
        return dm(dm({}, mm), {}, {
          cv: "2024-10",
          data: dm(dm({}, mm.data), Hm)
        })
      }

      function QP(mm) {
        try {
          if (2 === mm.type) return pP(MP(mm, LP(mm.data)));
          if (3 === mm.type && 0 === mm.data.source) return pP(KP(mm, {
            texts: lP(mm.data.texts),
            attributes: lP(mm.data.attributes),
            removes: lP(mm.data.removes),
            adds: lP(mm.data.adds)
          }));
          if (3 === mm.type && 8 === mm.data.source) return pP(KP(mm, {
            adds: mm.data.adds ? LP(mm.data.adds) : void 0,
            removes: mm.data.removes ? LP(mm.data.removes) : void 0
          }))
        } catch (mm) {
          dP.warn("could not compress event - will use uncompressed event", mm)
        }
        return {
          event: mm,
          size: ZD(mm)
        }
      }

      function qP() {
        return (qP = Am((function*(mm) {
          try {
            if (2 === mm.type) return pP(MP(mm, yield FP(mm.data)));
            if (3 === mm.type && 0 === mm.data.source) {
              const [Hm, Um, dm, xm] = yield Promise.all([IP(mm.data.texts), IP(mm.data.attributes), IP(mm.data.removes), IP(mm.data.adds)]);
              return pP(KP(mm, {
                texts: Hm,
                attributes: Um,
                removes: dm,
                adds: xm
              }))
            }
            if (3 === mm.type && 8 === mm.data.source) {
              const [Hm, Um] = yield Promise.all([mm.data.adds ? FP(mm.data.adds) : void 0, mm.data.removes ? FP(mm.data.removes) : void 0]);
              return pP(KP(mm, {
                adds: Hm,
                removes: Um
              }))
            }
          } catch (Hm) {
            return (mm => {
              if (!mm || "object" != typeof mm) return !1;
              const Hm = "name" in mm ? String(mm.name) : "";
              return (mm => !(!mm || "object" != typeof mm) && "NotReadableError" === ("name" in mm ? String(mm.name) : ""))(mm) || Hm === qx
            })(Hm) && (RP = !0), dP.warn("could not compress event asynchronously - trying synchronous compression", Hm), QP(mm)
          }
          return {
            event: mm,
            size: ZD(mm)
          }
        }))).apply(this, arguments)
      }

      function cP(mm, Hm) {
        return 5 === mm.type && mm.data.tag === Hm
      }

      function vP(mm) {
        return cP(mm, "sessionIdle")
      }

      function XP(mm) {
        return cP(mm, "$session_ending")
      }

      function tP(mm) {
        return cP(mm, "$session_starting")
      }
      var jP = class {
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
          return vB(this._instance.get_property(yA), this.sessionId)
        }
        get zt() {
          var mm;
          const Hm = null === (mm = this.ne) || void 0 === mm ? void 0 : mm.sampleRate;
          return Nx(Hm) ? Hm : null
        }
        get ie() {
          var mm, Hm;
          return null !== (mm = null === (Hm = this.re) || void 0 === Hm ? void 0 : Hm.getMinimumDuration(this.sessionId)) && void 0 !== mm ? mm : null
        }
        constructor(mm, Hm) {
          this._instance = mm, this.oe = "/s/", this._forceAllowLocalhostNetworkCapture = !1, this.se = void 0, this.ae = !1, this.le = Date.now(), this.ue = !1, this.ce = [], this.de = "unknown", this.he = 0, this.fe = 0, this.ve = 0, this.pe = 0, this.me = 0, this.ge = !1, this.ye = !1, this.be = !1, this.we = !1, this.ke = !1, this._e = !1, this.Se = !1, this.xe = !1, this.Ce = !1, this.Ie = !1, this.Me = !1, this.Te = void 0, this.Re = void 0, this.Ee = !1, this.Ae = [], this.$e = 0, this.Oe = 0, this.Pe = !1, this.Le = void 0, this.Wt = void 0, this.De = void 0, this.Fe = void 0, this.Ne = void 0, this.qe = (mm, Hm, Um) => {
            var dm, xm, Am, Dm;
            if (!Um) return;
            if (mm === this.Xt && Hm === this.je) return;
            const Bm = !Um.noSessionId && (Um.activityTimeout || Um.sessionPastMaximumLength),
              Pm = this.Xt,
              Lm = this.je;
            var Fm;
            if (Bm && this.Vt("$session_ending", {
                currentSessionId: Pm,
                currentWindowId: Lm,
                nextSessionId: mm,
                nextWindowId: Hm,
                changeReason: Um,
                lastActivityTimestamp: this.le,
                flushed_size: null === (Fm = this.Be) || void 0 === Fm ? void 0 : Fm.currentTrackedSize(Pm)
              }), null === (dm = this._instance.persistence) || void 0 === dm || dm.unregister("$debug_first_full_snapshot_timestamp"), null === (xm = DP()) || void 0 === xm || null === (Am = xm.resetMaxDepthState) || void 0 === Am || Am.call(xm), this.Vt("$session_id_change", {
                sessionId: mm,
                windowId: Hm,
                changeReason: Um
              }), this.ze(), !(!1 === this.de && this.isStarted || this.Xt === mm && this.je === Hm)) {
              const Hm = this.Xt !== mm && !1 !== this.de;
              this.de = "unknown", this.He(Hm)
            }
            Bm && this.Vt("$session_starting", {
              previousSessionId: Pm,
              previousWindowId: Lm,
              nextSessionId: mm,
              nextWindowId: Hm,
              changeReason: Um,
              lastActivityTimestamp: this.le
            }), null === (Dm = this.re) || void 0 === Dm || Dm.makeSamplingDecisions(mm)
          }, this.Ue = !1, this.We = () => {
            var mm;
            return (null === (mm = this._instance.persistence) || void 0 === mm ? void 0 : mm.props.$session_past_minimum_duration) === this.Xt
          }, this.Ve = () => {
            var mm, Hm;
            if (0 === this.Rt.data.length) return null;
            const Um = null === (mm = this.Rt.data[0]) || void 0 === mm ? void 0 : mm.timestamp,
              dm = null === (Hm = this.Rt.data[this.Rt.data.length - 1]) || void 0 === Hm ? void 0 : Hm.timestamp;
            return Nx(Um) && Nx(dm) ? dm - Um : null
          }, this.Ge = () => {
            var mm, Hm;
            const Um = this.ie;
            if (!Nx(Um)) return !1;
            if (null === (mm = null === (Hm = this._instance.config.session_recording) || void 0 === Hm ? void 0 : Hm.strictMinimumDuration) || void 0 === mm || !mm) {
              const mm = this.Qe;
              return Nx(mm) && mm >= 0 && Um > mm
            }
            if (this.We()) return !1;
            const dm = this.Ve();
            return !!lx(dm) || Um > dm || (null === (xm = this._instance.persistence) || void 0 === xm || xm.register({
              $session_past_minimum_duration: this.Xt
            }), !1);
            var xm
          }, this.Ze = () => {
            "buffering" !== this.status ? (this.ge && this.ye && this.Je && (this.Ke(void 0), this.be && (this.be = !1, this.jt())), this.Xe(), this.Ye(!0)) : this.tn()
          }, this.en = () => {
            this.Ze()
          }, this.nn = () => {
            this.Vt("browser offline", {})
          }, this.rn = () => {
            this.Vt("browser online", {})
          }, this.sn = () => {
            (null == xx ? void 0 : xx.visibilityState) && ("visible" === xx.visibilityState && (this.Je = !0), this.Vt("window " + xx.visibilityState, {}))
          }, this.Je = null == Hm || Hm;
          const {
            sessionId: Um,
            windowId: dm,
            sessionStartTimestamp: xm
          } = this.Yt.checkAndGetSessionAndWindowId();
          this.Xt = Um, this.je = dm, this._sessionStartTimestamp = xm, this.et = new qD(this._instance), this.Y = new QD(this._instance), this.tt = new cD(this._instance), this.Rt = this.tn(), this.an = "ph_replay_pending_buffer_" + JSON.stringify([this._instance.config.persistence_name || this._instance.config.token, this._instance.config.token]), this.Yt.sessionTimeoutMs > this.te || dP.warn(`session_idle_threshold_ms (${this.te}) is greater than the session timeout (${this.Yt.sessionTimeoutMs}). Session will never be detected as idle`), this.Be = new IB(this._instance)
        }
        setDocumentWasEverVisible(mm) {
          mm && (this.Je = !0)
        }
        get ln() {
          var mm, Hm, Um, dm, xm, Am, Dm, Bm, Pm;
          const Lm = null === (mm = this.ne) || void 0 === mm ? void 0 : mm.masking,
            Fm = {
              maskAllInputs: null === (Hm = this._instance.config.session_recording) || void 0 === Hm ? void 0 : Hm.maskAllInputs,
              maskTextSelector: null === (Um = this._instance.config.session_recording) || void 0 === Um ? void 0 : Um.maskTextSelector,
              blockSelector: null === (dm = this._instance.config.session_recording) || void 0 === dm ? void 0 : dm.blockSelector,
              maskAllElementAttributes: null === (xm = this._instance.config.session_recording) || void 0 === xm ? void 0 : xm.maskAllElementAttributes
            },
            hm = null !== (Am = null == Fm ? void 0 : Fm.maskAllInputs) && void 0 !== Am ? Am : null == Lm ? void 0 : Lm.maskAllInputs,
            bm = null !== (Dm = null == Fm ? void 0 : Fm.maskTextSelector) && void 0 !== Dm ? Dm : null == Lm ? void 0 : Lm.maskTextSelector,
            am = null !== (Bm = null == Fm ? void 0 : Fm.blockSelector) && void 0 !== Bm ? Bm : null == Lm ? void 0 : Lm.blockSelector,
            km = null !== (Pm = null == Fm ? void 0 : Fm.maskAllElementAttributes) && void 0 !== Pm ? Pm : null == Lm ? void 0 : Lm.maskAllElementAttributes;
          return kx(hm) && kx(bm) && kx(am) && kx(km) ? void 0 : {
            maskAllInputs: null == hm || hm,
            maskTextSelector: bm,
            blockSelector: am,
            maskAllElementAttributes: km
          }
        }
        un() {
          var mm;
          if (this.xe) return;
          const Hm = null === (mm = this.ne) || void 0 === mm ? void 0 : mm.masking;
          if (Ix(Hm)) return;
          const Um = this._instance.config.session_recording,
            dm = ["maskAllInputs", "maskTextSelector", "blockSelector", "maskAllElementAttributes"].filter((mm => {
              const dm = null == Um ? void 0 : Um[mm],
                xm = Hm[mm];
              return !kx(dm) && dm !== xm
            }));
          0 !== dm.length && (this.xe = !0, dP.warn('Session recording masking is configured both in `posthog.init` and in your project settings, and they differ. The `session_recording` options in `posthog.init` take precedence, so the project ("Privacy and masking") setting is ignored for: ' + dm.join(", ") + ". Remove these masking options from `posthog.init` to use the project setting instead. See https://posthog.com/docs/session-replay/privacy", {
            client: {
              maskAllInputs: null == Um ? void 0 : Um.maskAllInputs,
              maskTextSelector: null == Um ? void 0 : Um.maskTextSelector,
              blockSelector: null == Um ? void 0 : Um.blockSelector,
              maskAllElementAttributes: null == Um ? void 0 : Um.maskAllElementAttributes
            },
            project: Hm
          }))
        }
        get cn() {
          var mm;
          return Mx(null === (mm = this._instance.config.session_recording.canvasCapture) || void 0 === mm ? void 0 : mm.resolutionScale, .1, 1, zx("canvas recording resolution scale"), 1)
        }
        get dn() {
          var mm, Hm, Um, dm, xm, Am, Dm;
          const Bm = this._instance.config.session_recording.captureCanvas,
            Pm = null === (mm = this.ne) || void 0 === mm ? void 0 : mm.canvasRecording,
            Lm = null !== (Hm = null !== (Um = null == Bm ? void 0 : Bm.recordCanvas) && void 0 !== Um ? Um : null == Pm ? void 0 : Pm.enabled) && void 0 !== Hm && Hm,
            Fm = null !== (dm = null !== (xm = null == Bm ? void 0 : Bm.canvasFps) && void 0 !== xm ? xm : null == Pm ? void 0 : Pm.fps) && void 0 !== dm ? dm : 4;
          let hm = null !== (Am = null !== (Dm = null == Bm ? void 0 : Bm.canvasQuality) && void 0 !== Dm ? Dm : null == Pm ? void 0 : Pm.quality) && void 0 !== Am ? Am : .4;
          if ("string" == typeof hm) {
            const mm = parseFloat(hm);
            hm = isNaN(mm) ? .4 : mm
          }
          return {
            enabled: Lm,
            fps: Mx(Fm, 0, 12, zx("canvas recording fps"), 4),
            quality: Mx(hm, 0, 1, zx("canvas recording quality"), .4)
          }
        }
        get hn() {
          var mm;
          const Hm = !!(null === (mm = this.ne) || void 0 === mm ? void 0 : mm.consoleLogRecordingEnabled),
            Um = this._instance.config.enable_recording_console_log;
          return null != Um ? Um : Hm
        }
        get fn() {
          var mm, Hm, Um;
          const dm = null === (mm = this.ne) || void 0 === mm ? void 0 : mm.networkPayloadCapture,
            xm = {
              recordHeaders: null === (Hm = this._instance.config.session_recording) || void 0 === Hm ? void 0 : Hm.recordHeaders,
              recordBody: null === (Um = this._instance.config.session_recording) || void 0 === Um ? void 0 : Um.recordBody
            },
            Am = (null == xm ? void 0 : xm.recordHeaders) || (null == dm ? void 0 : dm.recordHeaders),
            Dm = (null == xm ? void 0 : xm.recordBody) || (null == dm ? void 0 : dm.recordBody),
            Bm = UP(this._instance.config.capture_performance),
            Pm = UP(null == dm ? void 0 : dm.capturePerformance),
            Lm = !!(sx(Bm) ? Bm : Pm);
          return Am || Dm || Lm ? {
            recordHeaders: Am,
            recordBody: Dm,
            recordPerformance: Lm
          } : void 0
        }
        vn() {
          var mm, Hm;
          const Um = [],
            xm = null === (mm = Bx.__PosthogExtensions__) || void 0 === mm || null === (mm = mm.rrwebPlugins) || void 0 === mm ? void 0 : mm.getRecordConsolePlugin;
          xm && this.hn && Um.push(xm());
          const Am = null === (Hm = Bx.__PosthogExtensions__) || void 0 === Hm || null === (Hm = Hm.rrwebPlugins) || void 0 === Hm ? void 0 : Hm.getRecordNetworkPlugin;
          if (this.fn && bx(Am))
            if (!Tx.includes(Ax.hostname) || this._forceAllowLocalhostNetworkCapture) {
              const mm = bx(this._instance.requestRouter.isIngestionEndpoint) ? this._instance.requestRouter.isIngestionEndpoint.bind(this._instance.requestRouter) : void 0;
              Um.push(Am(dm(dm({}, ((mm, Hm, Um) => {
                const xm = {
                    payloadSizeLimitBytes: UA.payloadSizeLimitBytes,
                    performanceEntryTypeToObserve: [...UA.performanceEntryTypeToObserve],
                    payloadHostDenyList: [...Hm.payloadHostDenyList || [], ...UA.payloadHostDenyList]
                  },
                  Am = !1 !== mm.session_recording.recordHeaders && Hm.recordHeaders,
                  Dm = !1 !== mm.session_recording.recordBody && Hm.recordBody,
                  Bm = !1 !== mm.capture_performance && Hm.recordPerformance,
                  Pm = (mm => {
                    const Hm = HA(mm);
                    return mm => ((null == mm ? void 0 : mm.requestBody) && (mm.requestBody = PA(mm.requestBody, mm.requestHeaders, Hm, "Request")), (null == mm ? void 0 : mm.responseBody) && (mm.responseBody = PA(mm.responseBody, mm.responseHeaders, Hm, "Response")), mm)
                  })(xm),
                  Lm = Hm => {
                    return Pm(((mm, Hm, Um) => {
                      var dm;
                      if (null == Um ? void 0 : Um(mm.name)) return;
                      const xm = ex(mm.name);
                      let Am = 0 === Hm.indexOf("http") ? null === (dm = ex(Hm)) || void 0 === dm ? void 0 : dm.pathname : Hm;
                      "/" === Am && (Am = "");
                      const Dm = null == xm ? void 0 : xm.pathname.replace(Am || "", "");
                      return xm && Dm && BA.some((mm => 0 === Dm.indexOf(mm))) ? void 0 : mm
                    })((DA((dm = Hm).requestHeaders), DA(dm.responseHeaders), dm), mm.api_host, Um));
                    var dm
                  },
                  Fm = bx(mm.session_recording.maskNetworkRequestFn);
                return Fm && bx(mm.session_recording.maskCapturedNetworkRequestFn) ? ox.warn("Both `maskNetworkRequestFn` and `maskCapturedNetworkRequestFn` are defined. `maskNetworkRequestFn` will be ignored.") : Fm && (mm.session_recording.maskCapturedNetworkRequestFn = Hm => {
                  const Um = mm.session_recording.maskNetworkRequestFn({
                    url: Hm.name
                  });
                  return !Um && Hm.isInitial ? Um : dm(dm({}, Hm), {}, {
                    name: null == Um ? void 0 : Um.url
                  })
                }), xm.maskRequestFn = bx(mm.session_recording.maskCapturedNetworkRequestFn) ? Hm => {
                  var Um, dm;
                  const xm = Lm(Hm);
                  if (!xm) return;
                  const Am = xm.isInitial ? {
                      name: "",
                      entryType: xm.entryType,
                      startTime: xm.startTime,
                      duration: xm.duration,
                      endTime: xm.endTime,
                      timeOrigin: xm.timeOrigin,
                      timestamp: xm.timestamp,
                      isInitial: !0
                    } : void 0,
                    Dm = null === (Um = (dm = mm.session_recording).maskCapturedNetworkRequestFn) || void 0 === Um ? void 0 : Um.call(dm, xm);
                  return Ix(Dm) && Am ? (FA.add(Am), Am) : null != Dm ? Dm : void 0
                } : mm => function(mm) {
                  if (!kx(mm)) return mm.requestBody = LA(mm.requestBody, "Request"), mm.responseBody = LA(mm.responseBody, "Response"), mm
                }(Lm(mm)), dm(dm(dm({}, UA), xm), {}, {
                  recordHeaders: Am,
                  recordBody: Dm,
                  recordPerformance: Bm,
                  recordInitialRequests: Bm,
                  streamNetworkBody: !0 === mm.session_recording.streamNetworkBody
                })
              })(this._instance.config, this.fn, mm)), {}, {
                captureFetchSynchronously: !0 === this._instance.config.__preview_replay_sync_fetch
              })))
            } else dP.info("NetworkCapture not started because we are on localhost.");
          return Um
        }
        pn(mm) {
          return this._instance.config.disable_capture_url_hashes ? Qx(mm) : mm
        }
        mn(mm) {
          const Hm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? Qx(mm) : this.pn(mm),
            Um = this._instance.config.mask_personal_data_properties ? [...jB, ...this._instance.config.custom_personal_data_properties || []] : [];
          return this.gn(function(mm, Hm) {
            if (!mm || !Hm || !Hm.length) return mm;
            const Um = mm.split("#"),
              dm = Um[1],
              xm = (Um[0] || "").split("?"),
              Am = xm[1],
              Dm = xm[0],
              Bm = (Am || "").split("&"),
              Pm = [];
            for (let Fm = 0; Bm.length > Fm; Fm++) {
              const mm = Bm[Fm].split("=");
              hx(mm) && (Hm.includes(mm[0]) ? Pm.push(mm[0] + "=<masked>") : Pm.push(Bm[Fm]))
            }
            let Lm = Dm;
            return null != Am && (Lm += "?" + Pm.join("&")), null != dm && (Lm += "#" + dm), Lm
          }(Hm, Um))
        }
        gn(mm) {
          const Hm = this._instance.config.session_recording;
          if (Hm.maskCapturedNetworkRequestFn) {
            var Um;
            const dm = Hm.maskCapturedNetworkRequestFn({
              name: mm
            });
            return null !== (Um = null == dm ? void 0 : dm.name) && void 0 !== Um ? Um : null == dm ? void 0 : dm.url
          }
          if (Hm.maskNetworkRequestFn) {
            const Um = Hm.maskNetworkRequestFn({
              url: mm
            });
            return null == Um ? void 0 : Um.url
          }
          return mm
        }
        yn(mm) {
          try {
            return mm.rrwebMethod(), !0
          } catch (Hm) {
            return 10 > this.ce.length ? this.ce.push({
              enqueuedAt: mm.enqueuedAt || Date.now(),
              attempt: mm.attempt + 1,
              rrwebMethod: mm.rrwebMethod
            }) : dP.warn("could not emit queued rrweb event.", Hm, mm), !1
          }
        }
        Vt(mm, Hm) {
          return this.yn(AP((() => BP().addCustomEvent(mm, Hm))))
        }
        bn() {
          var mm;
          return this.ae && !0 === (null === (mm = this._instance.config.session_recording) || void 0 === mm ? void 0 : mm.captureJsonLd) && !this.Y.urlBlocked && !0 !== this.de
        }
        wn(mm) {
          if (!this.bn()) return !1;
          try {
            const Hm = BP();
            return !!Hm && (Hm.addCustomEvent("$json_ld", mm), this.bn())
          } catch (mm) {
            return !1
          }
        }
        kn() {
          let mm = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          Promise.resolve().then((() => {
            var Hm;
            return null === (Hm = this._n) || void 0 === Hm ? void 0 : Hm.scan(mm)
          }))
        }
        Sn() {
          try {
            if (this._instance.config.capture_pageview || !Ux) return;
            const mm = new URL(Ux.location.href),
              Hm = this.mn(mm.origin + mm.pathname + mm.search);
            this.xn !== Hm && (this.xn = Hm, this.Vt("$url_changed", {
              href: Hm
            }))
          } catch (mm) {}
        }
        Cn() {
          if (this.ce.length) {
            const mm = [...this.ce];
            this.ce = [], mm.forEach((mm => {
              Date.now() - mm.enqueuedAt > 2e3 || this.yn(mm)
            }))
          }
        }
        jt() {
          return this.yn(AP((() => BP().takeFullSnapshot())))
        }
        get In() {
          var mm, Hm, Um;
          if ((null === (mm = this.re) || void 0 === mm ? void 0 : mm.hasPendingTriggers(this.sessionId)) && !["sampled", "active"].includes(this.status)) {
            var dm;
            const mm = null === (dm = this._instance.config.session_recording) || void 0 === dm ? void 0 : dm.trigger_pending_buffer_interval_millis;
            return Nx(mm) && Number.isFinite(mm) && mm >= 1e3 && 36e5 >= mm ? mm : 6e4
          }
          return null !== (Hm = null === (Um = this._instance.config.session_recording) || void 0 === Um ? void 0 : Um.full_snapshot_interval_millis) && void 0 !== Hm ? Hm : 3e5
        }
        Mn() {
          if (this.Tn && clearInterval(this.Tn), !0 === this.de) return;
          const mm = this.In;
          mm && (this.Tn = setInterval((() => {
            this.jt()
          }), mm))
        }
        Bt(mm) {
          "event" === mm && this.Rn(), !this.Y.urlBlocked && ["sampled", "active"].includes(this.status) && this.Mn()
        }
        En() {
          var mm;
          this.Y.urlBlocked || (this.Y.urlBlocked = !0, null === (mm = this._n) || void 0 === mm || mm.scan(), clearInterval(this.Tn), dP.info("recording paused due to URL blocker"), this.Vt("recording paused", {
            reason: "url blocker"
          }))
        }
        An() {
          var mm;
          this.Y.urlBlocked && (null === (mm = this._n) || void 0 === mm || mm.scan(), this.Y.urlBlocked = !1, this.jt(), this.kn(), this.Mn(), this.Vt("recording resumed", {
            reason: "left blocked url"
          }), dP.info("recording resumed"))
        }
        $n(mm, Hm) {
          var Um;
          if ("event" === mm && this.Rn(), !this.ue && (null === (Um = this.re) || void 0 === Um ? void 0 : Um.hasPendingTriggers(this.sessionId))) {
            this.ue = !0;
            try {
              var dm, xm;
              const Um = "url" === mm ? EA : VA;
              null === (dm = this._instance.persistence) || void 0 === dm || dm.register({
                [Um]: this.sessionId
              }), null === (xm = this.re) || void 0 === xm || xm.updateActiveTriggers(this.sessionId), this.Bt(), this.Ye(), this.qt(mm + "_trigger_matched", {
                ["url" === mm ? "matchedUrl" : "matchedEvent"]: Hm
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
          const mm = this._instance.get_property("$session_recording_remote_config");
          if (!mm) return;
          let Hm;
          try {
            Hm = ax(mm) ? mm : JSON.parse(mm)
          } catch (mm) {
            return void dP.warn("persisted remote config for session recording is invalid and will be ignored", mm)
          }
          if (!this.isStarted && !this.Ue) {
            var Um;
            const dm = null !== (Um = Hm.cache_timestamp) && void 0 !== Um ? Um : Date.now();
            if (Date.now() - dm > 36e5) return void dP.info("persisted remote config for session recording is stale and will be ignored", {
              cacheTimestamp: dm,
              persistedConfig: mm
            })
          }
          return Hm
        }
        On(mm, Hm, Um) {
          this._instance.get_property(mm) && (Hm(), Um())
        }
        start(mm) {
          var Hm, Um;
          const dm = this.ne;
          if (!dm) return void dP.info("remote config must be stored in persistence before recording can start");
          if (!this.isStarted) {
            const mm = !1 !== this.de && !this.we;
            this.Ke(mm ? "no_interaction_since_recording_started" : void 0), this.we = !1, this.ye = mm, this.be = !1
          }
          this.Pe && (this.Pn(), this.tn());
          const {
            sessionId: xm,
            windowId: Am,
            sessionStartTimestamp: Dm
          } = this.Yt.checkAndGetSessionAndWindowId();
          this.Xt = xm, this.je = Am, this._sessionStartTimestamp = Dm, this.Ln(), null === (Hm = this._instance.persistence) || void 0 === Hm || Hm.unregister("$debug_first_full_snapshot_timestamp"), (null == dm ? void 0 : dm.endpoint) && (this.oe = null == dm ? void 0 : dm.endpoint), this.re = 2 === (null == dm ? void 0 : dm.version) && (null == dm ? void 0 : dm.triggerGroups) && dm.triggerGroups.length > 0 ? new tB(this._instance, this.Y, this.qt.bind(this), this.Vt.bind(this), this.Bt.bind(this)) : new XB(this._instance, this.Y, this.tt, this.et, this.qt.bind(this), this.jt.bind(this), this.Bt.bind(this)), this.re.onRemoteConfig(dm), null === (Um = this.Wt) || void 0 === Um || Um.call(this), this.Wt = this.re.setupEventTriggerListeners(this._instance.on.bind(this._instance, "eventCaptured"), this.sessionId, ((mm, Hm) => this.$n(mm, Hm))), this.On(eA, (() => {
            this.overrideSampling()
          }), (() => {
            var mm;
            return null === (mm = this._instance.persistence) || void 0 === mm ? void 0 : mm.unregister(eA)
          })), this.On(SA, (() => {
            this.overrideLinkedFlag()
          }), (() => {
            var mm;
            return null === (mm = this._instance.persistence) || void 0 === mm ? void 0 : mm.unregister(SA)
          })), this.On(gA, (() => {
            this.overrideTrigger("event")
          }), (() => {
            var mm;
            return null === (mm = this._instance.persistence) || void 0 === mm ? void 0 : mm.unregister(gA)
          })), this.On(rA, (() => {
            this.overrideTrigger("url")
          }), (() => {
            var mm;
            return null === (mm = this._instance.persistence) || void 0 === mm ? void 0 : mm.unregister(rA)
          })), this.re.makeSamplingDecisions(this.sessionId), this.Dn(), this.ke || (ux(Ux, "beforeunload", this.Ze), ux(Ux, "pagehide", this.en), ux(Ux, "offline", this.nn), ux(Ux, "online", this.rn), ux(xx, "visibilitychange", this.sn), !this.De && bx(this.Yt.onSessionId) && (this.De = this.Yt.onSessionId(this.qe)), !this.Fe && bx(this.Yt.on) ? this.Fe = this.Yt.on("forcedIdleReset", (() => {
            this.ze(), this.de = "unknown", this.stop(), this.Ne = this.Yt.onSessionId(((mm, Hm, Um) => {
              var dm;
              null === (dm = this.Ne) || void 0 === dm || dm.call(this), this.Ne = void 0, this.qe(mm, Hm, Um)
            }))
          })) : bx(this.Yt.on) || dP.warn("bundled core has no SessionIdManager.on (requires posthog-js >= 1.268.6); recording will start but skip forced-idle-reset handling"), Ix(this.Le) && (this.Le = this._instance.on("eventCaptured", (mm => {
            try {
              if ("$pageview" === mm.event) {
                const Hm = (null == mm ? void 0 : mm.properties.$current_url) ? this.mn(mm.properties.$current_url) : "";
                if (!Hm) return;
                this.Vt("$pageview", {
                  href: Hm
                })
              }
            } catch (mm) {
              dP.error("Could not add $pageview to rrweb session", mm)
            }
          }))), "active" === this.status && this.qt(mm || "recording_initialized"))
        }
        Fn() {
          var mm, Hm, Um, dm, xm, Am;
          null == Ux || Ux.removeEventListener("beforeunload", this.Ze), null == Ux || Ux.removeEventListener("pagehide", this.en), null == Ux || Ux.removeEventListener("offline", this.nn), null == Ux || Ux.removeEventListener("online", this.rn), null == xx || xx.removeEventListener("visibilitychange", this.sn), clearInterval(this.Tn), this.Nn(), null === (mm = this.Le) || void 0 === mm || mm.call(this), this.Le = void 0, null === (Hm = this.Wt) || void 0 === Hm || Hm.call(this), this.Wt = void 0, null === (Um = this.De) || void 0 === Um || Um.call(this), this.De = void 0, null === (dm = this.Fe) || void 0 === dm || dm.call(this), this.Fe = void 0, null === (xm = this.Ne) || void 0 === xm || xm.call(this), this.Ne = void 0, null === (Am = this.re) || void 0 === Am || Am.stop(), this.qn(), this.Pn()
        }
        Pn() {
          this.Oe += 1, this.Ae = [], this.$e = 0, this.jn = void 0, this.Pe = !1
        }
        qn() {
          var mm, Hm;
          null === (mm = this.Bn) || void 0 === mm || mm.stop(), this.ce = [], null === (Hm = this._n) || void 0 === Hm || Hm.stop(), this._n = void 0, this.ae = !1;
          try {
            var Um;
            null === (Um = this.se) || void 0 === Um || Um.call(this)
          } catch (mm) {
            dP.warn("could not stop rrweb", mm)
          }
          this.se = void 0
        }
        zn() {
          if (!this.jn || 0 === this.$e) return !1;
          if (this.Pe) return !0;
          this.Pe = !0, this.Hn = void 0;
          const mm = this.Oe;
          return this.Nn(), this.qn(), this.jn.catch((() => {})).then((() => {
            mm === this.Oe && (this.Pe = !1, this.Ye(), this.tn(), this.Un(), this.Fn(), dP.info("stopped"))
          })).catch((() => {
            this.Pe = !1, this.Un(), this.Fn(), dP.info("stopped")
          })), !0
        }
        stop() {
          if (this.qn(), this.Ue) this.Xe();
          else if (this.zn()) return;
          this.Ye(), this.tn(), this.Un(), this.Fn(), dP.info("stopped")
        }
        Un() {
          this.Ke(void 0, {
            preserveLogDedup: this.Ue
          }), this.ye = !1
        }
        flushBeforeIdentityReset() {
          (this.isStarted || this.Pe) && (this.Xe(), this.Ye())
        }
        He(mm) {
          this.Ue = !0, this.le = Date.now();
          try {
            var Hm, Um;
            this.stop(), this.Wn = void 0, this.me = 0, this.fe = 0, this.ve = 0, this.pe = 0, null === (Hm = DP()) || void 0 === Hm || null === (Um = Hm.resetSnapshotCostState) || void 0 === Um || Um.call(Hm), this.start("session_id_changed")
          } finally {
            this.Ue = !1
          }
          this.Ke(mm ? "no_interaction_since_session_rotated" : void 0), this.ye = !1
        }
        Ke(mm) {
          let {
            preserveLogDedup: Hm = !1
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.ge = !kx(mm), this.Hn = mm, kx(mm)) return void(Hm || (this.Vn = void 0));
          if (this.Ue) return;
          const Um = `${this.sessionId}:${mm}`;
          Um !== this.Vn && (this.Vn = Um, dP.info(`holding buffer: ${mm}. nothing is uploaded until the user interacts with the page`))
        }
        Rn() {
          this.isStarted || (this.we = !0), this.ge && (this.Ke(void 0), this.ye = !1, this.be && (this.be = !1, this.jt()), this.Gn())
        }
        discard() {
          let {
            discardProducerEvents: mm = !1
          } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          this.ge = !0, mm && (this.tn(), this.qn()), this.tn(), this.Fn(), this.tn(), this.Un(), dP.info("discarded")
        }
        Qn(mm, Hm, Um, dm, xm) {
          if (-1 === Um) return this.me += 1, void dP.warn("could not stringify event - dropping it to keep the rest of the recording");
          const Am = {
            $snapshot_bytes: Um,
            $snapshot_data: Hm,
            $session_id: dm,
            $window_id: xm
          };
          "disabled" !== this.status ? (this.Zn(mm, dm), this.Jn(Am)) : this.tn()
        }
        Kn() {
          try {
            this.Xn()
          } catch (mm) {
            this.Se || (this.Se = !0, dP.error("could not track full snapshot cost", mm))
          }
        }
        Xn() {
          var mm, Hm;
          const Um = null === (mm = DP()) || void 0 === mm || null === (Hm = mm.getLastSnapshotCost) || void 0 === Hm ? void 0 : Hm.call(mm);
          Um && Um !== this.Wn && (this.Wn = Um, 500 > Um.durationMs || dP.warn("full snapshot was slow, the page may have been unresponsive while it ran", {
            durationMs: Math.round(Um.durationMs),
            stylesheetMs: Math.round(Um.stylesheetMs),
            nodeCount: Um.nodeCount,
            cssRuleCount: Um.cssRuleCount,
            nonDeferrableCssRuleCount: Um.nonDeferrableCssRuleCount,
            deferredStylesheetCount: Um.deferredStylesheetCount
          }))
        }
        Zn(mm, Hm) {
          2 !== mm.type ? 3 === mm.type && (kx(this.Te) || this.Te === Hm || this.Re === Hm || (this.Re = Hm, dP.info("incremental snapshot for a session with no full snapshot - requesting one", {
            sessionId: Hm
          }), this.jt())) : this.Te = Hm
        }
        Yn(mm) {
          mm.counted && mm.generation === this.Oe && (this.$e = Math.max(0, this.$e - 1)), mm.counted = !1, this.Ae = this.Ae.filter((Hm => Hm !== mm))
        }
        ti(mm, Hm, Um) {
          mm.processed || mm.generation !== this.Oe || (mm.processed = !0, this.Qn(mm.event, Hm, Um, mm.targetSessionId, mm.targetWindowId))
        }
        ei(mm) {
          try {
            let Hm, Um = mm.event;
            if (mm.compressionEnabled) try {
              ({
                event: Um,
                size: Hm
              } = QP(mm.event))
            } catch (mm) {
              dP.warn("could not process queued compression event - will use uncompressed event", mm)
            }
            kx(Hm) && (Hm = ZD(mm.event));
            try {
              this.ti(mm, Um, Hm)
            } catch (mm) {
              dP.warn("could not capture queued compression event", mm)
            }
          } finally {
            this.Yn(mm)
          }
        }
        Xe() {
          [...this.Ae].forEach((mm => {
            try {
              this.ei(mm)
            } catch (mm) {
              dP.warn("could not drain queued compression event", mm)
            }
          }))
        }
        ni(mm, Hm, Um, dm) {
          var xm = this;
          const Dm = {
            event: mm,
            compressionEnabled: Hm,
            targetSessionId: Um,
            targetWindowId: dm,
            generation: this.Oe,
            processed: !1,
            counted: !0
          };
          this.Ae.push(Dm), this.$e += 1;
          const Bm = (Pm = Am((function*() {
            try {
              if (Dm.processed) return;
              let Um, dm;
              try {
                const xm = Hm ? sP(mm) ? yield function(mm) {
                  return qP.apply(this, arguments)
                }(mm): QP(mm): {
                  event: mm,
                  size: ZD(mm)
                };
                Um = xm.event, dm = xm.size
              } catch (Hm) {
                dP.warn("could not process queued compression event - will use uncompressed event", Hm), Um = mm, dm = ZD(mm)
              }
              xm.ti(Dm, Um, dm)
            } finally {
              xm.Yn(Dm)
            }
          })), function() {
            return Pm.apply(this, arguments)
          });
          var Pm;
          this.jn = this.jn ? this.jn.catch((() => {})).then(Bm) : Bm()
        }
        onRRwebEmit(mm) {
          var Hm, Um, dm, xm, Am, Dm, Bm, Pm, Lm, Fm, hm, bm;
          if (!this._instance.sessionManager) return;
          if (this.Cn(), !mm || !ax(mm)) return;
          if (4 === mm.type) {
            const Hm = this.mn(mm.data.href);
            if (this.xn = Hm, !Hm) return;
            mm.data.href = Hm
          } else this.Sn();
          if (null === (Hm = this.re) || void 0 === Hm || Hm.checkUrlTriggers(this.sessionId, (() => this.En()), (() => this.An()), ((mm, Hm) => this.$n(mm, Hm))), this.Y.urlBlocked && (5 !== (Fm = mm).type || "recording paused" !== Fm.data.tag)) return;
          2 === mm.type && (this.Kn(), Promise.resolve().then((() => this.Kn())), this.Mn(), null === (hm = this.Bn) || void 0 === hm || hm.reset(), null === (bm = this._instance.persistence) || void 0 === bm || bm.register_once({
            $debug_first_full_snapshot_timestamp: mm.timestamp
          }, void 0));
          const am = 2 === mm.type && (null === (Um = this.re) || void 0 === Um ? void 0 : Um.hasPendingTriggers(this.sessionId));
          am && this.ii();
          const km = this.Bn ? this.Bn.throttleMutations(mm) : mm;
          if (!km) return void(!0 === this.de && this.he++);
          const Rm = function(mm) {
              const Hm = mm;
              if (Hm && ax(Hm) && 6 === Hm.type && ax(Hm.data) && "rrweb/console@1" === Hm.data.plugin) {
                Hm.data.payload.payload.length > 10 && (Hm.data.payload.payload = Hm.data.payload.payload.slice(0, 10), Hm.data.payload.payload.push("...[truncated]"));
                const Um = [];
                for (let mm = 0; Hm.data.payload.payload.length > mm; mm++) Um.push(Hm.data.payload.payload[mm] && Hm.data.payload.payload[mm].length > 2e3 ? Hm.data.payload.payload[mm].slice(0, 2e3) + "...[truncated]" : Hm.data.payload.payload[mm]);
                return Hm.data.payload.payload = Um, mm
              }
              return mm
            }(km),
            lm = function(mm) {
              return XP(mm) ? mm.data.payload : null
            }(Rm),
            Im = function(mm) {
              return tP(mm) ? mm.data.payload : null
            }(Rm),
            Nm = function(mm) {
              return vP(mm) ? mm.data.payload : null
            }(Rm);
          lm || Im ? (null == lm ? void 0 : lm.lastActivityTimestamp) && (Rm.timestamp = lm.lastActivityTimestamp) : (null == Nm ? void 0 : Nm.sessionId) || this.ri(Rm);
          const sm = null !== (dm = null !== (xm = null !== (Am = null == lm ? void 0 : lm.currentSessionId) && void 0 !== Am ? Am : null == Im ? void 0 : Im.nextSessionId) && void 0 !== xm ? xm : null == Nm ? void 0 : Nm.sessionId) && void 0 !== dm ? dm : this.Xt,
            pm = null !== (Dm = null !== (Bm = null !== (Pm = null == lm ? void 0 : lm.currentWindowId) && void 0 !== Pm ? Pm : null == Im ? void 0 : Im.nextWindowId) && void 0 !== Bm ? Bm : null == Nm ? void 0 : Nm.windowId) && void 0 !== Dm ? Dm : this.je;
          if (!0 === this.de && ! function(mm) {
              return vP(mm) || XP(mm) || tP(mm)
            }(Rm)) return void(function(mm) {
            return 2 === mm.type || 4 === mm.type || 3 === mm.type && 9 !== mm.data.source
          }(Rm) && this.he++);
          2 === Rm.type && (this.he = 0), Nm && (Rm.timestamp = Nm.lastActivityTimestamp + Nm.threshold);
          const Mm = this.ae;
          this.ae = !0, am ? this.kn(!0) : Mm || this.kn();
          const Km = null === (Lm = this._instance.config.session_recording.compress_events) || void 0 === Lm || Lm;
          if (5 === Rm.type && "$json_ld" === Rm.data.tag) {
            let Hm;
            try {
              Hm = Ux ? this.mn(Ux.location.href) : void 0
            } catch (mm) {}
            Rm.data.href = Hm
          }
          if (this.$e > 0 || Km && sP(Rm)) return void this.ni(Rm, Km, sm, pm);
          const {
            event: Qm,
            size: qm
          } = Km ? QP(Rm) : {
            event: Rm,
            size: ZD(Rm)
          };
          this.Qn(Rm, Qm, qm, sm, pm)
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
          }) : DD
        }
        log(mm) {
          let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "log";
          var Um;
          null === (Um = this._instance.sessionRecording) || void 0 === Um || Um.onRRwebEmit({
            type: 6,
            data: {
              plugin: "rrweb/console@1",
              payload: {
                level: Hm,
                trace: [],
                payload: [JSON.stringify(mm)]
              }
            },
            timestamp: Date.now()
          })
        }
        overrideLinkedFlag() {
          this.et.linkedFlagSeen = !0, this.jt(), this.Rn(), this.qt("linked_flag_overridden")
        }
        overrideSampling() {
          var mm;
          null === (mm = this._instance.persistence) || void 0 === mm || mm.register({
            $session_is_sampled: this.sessionId,
            $replay_sample_rate: null
          }), this.jt(), this.Rn(), this.qt("sampling_overridden")
        }
        overrideTrigger(mm) {
          this.$n(mm), this.Rn()
        }
        oi() {
          try {
            var mm;
            const Hm = null == Ux || null === (mm = Ux.location) || void 0 === mm ? void 0 : mm.href;
            if (!Hm) return;
            const Um = this.mn(Hm);
            if (!Um) return;
            return new URL(Um).hostname || void 0
          } catch (mm) {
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
          return this.Te !== this.Rt.sessionId && 0 !== this.Rt.data.length && this.Rt.data.every((mm => 5 === (null == mm ? void 0 : mm.type) && !XP(mm) && !tP(mm)))
        }
        li() {
          var mm, Hm;
          return null !== (mm = null === (Hm = this.re) || void 0 === Hm ? void 0 : Hm.getPendingTriggerConditions(this.sessionId)) && void 0 !== mm ? mm : []
        }
        ui(mm) {
          if ("buffering" !== mm) return kx(this.ci) || this._instance.register_for_session({
            [iA]: []
          }), void(this.ci = void 0);
          const Hm = this.li();
          if (0 === Hm.length) return kx(this.ci) || this._instance.register_for_session({
            [iA]: []
          }), void(this.ci = void 0);
          const Um = Hm.join(", "),
            dm = `${this.sessionId}:${Um}`;
          dm !== this.ci && (this.ci = dm, this._instance.register_for_session({
            [iA]: Hm
          }), dP.info(`buffering: ${Um}`))
        }
        di() {
          var mm;
          return "memory" !== this._instance.config.persistence && !0 !== (null === (mm = this._instance.persistence) || void 0 === mm ? void 0 : mm.hi) && RB.At()
        }
        fi() {
          0 !== this.Rt.data.length && this.Rt.size !== this.pi && 943718.4 >= this.Rt.size && this.di() && (this.pi = this.Rt.size, RB.$t(this.an, this.Rt))
        }
        Ln() {
          if (this.Ee || !this.di()) return;
          this.Ee = !0;
          const mm = RB.Dt(this.an);
          RB.Pt(this.an), ax(mm) && hx(mm.data) && 0 !== mm.data.length && hx(mm.sizes) && mm.sizes.length === mm.data.length && Nx(mm.size) && mm.sessionId === this.Xt && mm.windowId === this.je && (this.Rt.data.length > 0 || (this.Rt = mm))
        }
        Ye() {
          let mm = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          var Hm;
          if (this.Nn(), this.ge) return this.Rt;
          if (this.ai()) return this.Rt.size > 943718.4 ? this.tn() : (mm && this.fi(), this.Rt);
          const Um = this.Rt;
          null === (Hm = this.re) || void 0 === Hm || Hm.ensureSamplingDecision(this.sessionId);
          const xm = this.Ge(),
            Am = this.status;
          if (this.ui(Am), "buffering" === Am || "paused" === Am || "disabled" === Am || xm) return !mm || "active" !== Am && "sampled" !== Am || this.fi(), this.Gn(), this.Rt;
          if (this.Rt !== Um) return this.Rt;
          if (Um.data.length > 0) {
            var Dm;
            const mm = this.oi();
            nD(Um).forEach((Hm => {
              try {
                var Um;
                null === (Um = this.Be) || void 0 === Um || Um.trackSize(Hm.sessionId, Hm.size), this.mi(dm(dm(dm(dm({
                  $snapshot_bytes: Hm.size,
                  $snapshot_data: Hm.data,
                  $session_id: Hm.sessionId,
                  $window_id: Hm.windowId,
                  $lib: lB.LIB_NAME,
                  $lib_version: lB.LIB_VERSION,
                  $snapshot_host: mm
                }, this.fe > 0 ? {
                  $sdk_debug_replay_throttled_mutations_dropped: this.fe
                } : {}), this.ve > 0 ? {
                  $sdk_debug_replay_oversized_mutations_dropped: this.ve
                } : {}), this.pe > 0 ? {
                  $sdk_debug_replay_oversized_mutation_bytes_dropped: this.pe
                } : {}), this.me > 0 ? {
                  $sdk_debug_replay_unstringifiable_events_dropped: this.me
                } : {}))
              } catch (mm) {
                dP.warn("could not capture snapshot chunk - skipping it", mm)
              }
            })), kx(this.pi) || (RB.Pt(this.an), this.pi = void 0), null === (Dm = this.re) || void 0 === Dm || Dm.onFlushComplete()
          }
          return this.tn()
        }
        Jn(mm) {
          var Hm;
          const Um = 2 + ((null === (Hm = this.Rt) || void 0 === Hm ? void 0 : Hm.data.length) || 0),
            dm = mm.$session_id,
            xm = this.Rt.sessionId !== dm;
          if (xm || !0 !== this.de && !this.ge && this.Rt.size + mm.$snapshot_bytes + Um > 943718.4) {
            const Hm = this.Xt;
            if (this.Rt = this.Ye(), this.Xt !== Hm) return;
            xm && this.Rt.data.length > 0 && (this.Rt = this.tn()), this.Rt.sessionId = dm, this.Rt.windowId = mm.$window_id
          }
          this.ge && (this.be || this.Rt.size + mm.$snapshot_bytes + Um > 943718.4) ? this.be = !0 : (this.Rt.size += mm.$snapshot_bytes, this.Rt.data.push(mm.$snapshot_data), this.Rt.sizes.push(mm.$snapshot_bytes), !0 === this.de || this.ge || this.Gn())
        }
        mi(mm) {
          this._instance.capture("$snapshot", mm, {
            _url: this._instance.requestRouter.endpointFor("api", this.oe),
            _noTruncate: !0,
            _batchKey: "recordings",
            skip_client_rate_limiting: !0
          })
        }
        get Qe() {
          var mm, Hm;
          const Um = null === (mm = this.Rt) || void 0 === mm ? void 0 : mm.data[(null === (Hm = this.Rt) || void 0 === Hm ? void 0 : Hm.data.length) - 1];
          return Um ? Um.timestamp - this._sessionStartTimestamp : null
        }
        ii() {
          if (!this.Rt || 0 === this.Rt.data.length) return this.tn();
          let mm = -1;
          for (let Hm = this.Rt.data.length - 1; Hm >= 0; Hm--)
            if (4 === this.Rt.data[Hm].type) {
              mm = Hm;
              break
            } return 0 > mm ? this.tn() : (this.Rt.data = this.Rt.data.slice(mm), this.Rt.sizes = this.Rt.sizes.slice(mm), this.Rt.size = this.Rt.sizes.reduce(((mm, Hm) => mm + Hm), 0), this.Rt)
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
        qt(mm, Hm) {
          this._instance.register_for_session({
            [AD]: mm
          }), dP.info(mm.replace("_", " "), Hm), "session_id_changed" !== mm && this.Vt("$recording_started", dm({
            reason: mm
          }, Hm))
        }
        gi(mm) {
          var Hm;
          return 3 === mm.type && -1 !== xP.indexOf(null === (Hm = mm.data) || void 0 === Hm ? void 0 : Hm.source)
        }
        ri(mm) {
          const Hm = this.gi(mm);
          Hm || !0 === this.de || mm.timestamp - this.le > this.te && (this.de = !0, clearInterval(this.Tn), this.Vt("sessionIdle", {
            eventTimestamp: mm.timestamp,
            lastActivityTimestamp: this.le,
            threshold: this.te,
            bufferLength: this.Rt.data.length,
            bufferSize: this.Rt.size,
            sessionId: this.Xt,
            windowId: this.je
          }), this.Ye());
          const {
            windowId: Um,
            sessionId: dm
          } = this.Yt.checkAndGetSessionAndWindowId(!Hm, mm.timestamp);
          let xm = !1;
          if (Hm && (this.le = mm.timestamp, this.de)) {
            const Hm = "unknown" === this.de;
            this.de = !1, Hm || (this.Vt("sessionNoLongerIdle", {
              reason: "user activity",
              type: mm.type
            }), xm = !0)
          }
          const Am = this.Xt !== dm,
            Dm = this.je !== Um;
          if (this.je = Um, this.Xt = dm, Am || Dm) {
            const mm = Am && !1 !== this.de;
            mm && (this.de = "unknown"), this.He(mm)
          } else if (Hm && this.Rn(), xm) {
            var Bm;
            const mm = ["sampled", "active"].includes(this.status) || (null === (Bm = this.re) || void 0 === Bm ? void 0 : Bm.hasPendingTriggers(this.sessionId));
            this.he > 0 && mm && this.jt(), this.kn(), this.Mn()
          }
        }
        ze() {
          var mm;
          null === (mm = this.re) || void 0 === mm || mm.clearConditionalRecordingPersistence()
        }
        get sdkDebugProperties() {
          var mm;
          return {
            $recording_status: this.status,
            $sdk_debug_replay_flush_hold_reason: this.Hn,
            $sdk_debug_replay_internal_buffer_length: this.Rt.data.length,
            $sdk_debug_replay_internal_buffer_size: this.Rt.size,
            $sdk_debug_session_start: this._sessionStartTimestamp,
            $sdk_debug_replay_flushed_size: null === (mm = this.Be) || void 0 === mm ? void 0 : mm.currentTrackedSize(this.sessionId),
            $sdk_debug_replay_rrweb_error: this.ke,
            [dD]: this.yi,
            [xD]: this._e
          }
        }
        get yi() {
          var mm, Hm, Um;
          return !!this.se && (null === (mm = null === (Hm = BP()) || void 0 === Hm || null === (Um = Hm.isRecording) || void 0 === Um ? void 0 : Um.call(Hm)) || void 0 === mm || mm)
        }
        Dn() {
          var mm;
          if (this.se) return;
          this._e = !0;
          const Hm = {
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
            Um = this._instance.config.session_recording;
          for (const [Fm, hm] of Object.entries(Um || {}))
            if (Fm in Hm)
              if ("maskInputOptions" === Fm) Hm.maskInputOptions = dm({
                password: !0
              }, hm);
              else if ("sampling" === Fm) {
            const mm = null != hm ? hm : {},
              Um = {};
            kx(mm.mousemove) || (Um.mousemove = mm.mousemove), kx(mm.mouseInteraction) || (Um.mouseInteraction = mm.mouseInteraction), Hm.sampling = Um
          } else Hm[Fm] = hm;
          var xm, Am, Dm, Bm;
          !0 === (null == Um ? void 0 : Um.captureJsonLd) && !0 !== Hm.slimDOMOptions && "all" !== Hm.slimDOMOptions && (Hm.slimDOMOptions = dm(dm({}, Hm.slimDOMOptions), {}, {
            script: !0
          })), this.dn && this.dn.enabled && (Hm.recordCanvas = !0, Hm.sampling = dm(dm({}, Hm.sampling), {}, {
            canvas: this.dn.fps
          }), Hm.dataURLOptions = {
            type: "image/webp",
            quality: this.dn.quality
          }, Hm.canvasResolutionScale = this.cn, Hm.canvasMasking = {
            configured: () => {
              var mm;
              return bx(null === (mm = this._instance.config.session_recording) || void 0 === mm || null === (mm = mm.canvasCapture) || void 0 === mm ? void 0 : mm.maskRegionsFn)
            },
            regionsFn: mm => {
              var Hm;
              const Um = null === (Hm = this._instance.config.session_recording) || void 0 === Hm || null === (Hm = Hm.canvasCapture) || void 0 === Hm ? void 0 : Hm.maskRegionsFn;
              if (bx(Um)) try {
                var dm;
                return null !== (dm = Um(mm)) && void 0 !== dm ? dm : null
              } catch (mm) {
                return this.Ie || (this.Ie = !0, dP.warn("canvasCapture.maskRegionsFn threw, canvas frames will be skipped", mm)), null
              }
            }
          }), this.ln && (Hm.maskAllInputs = null === (xm = this.ln.maskAllInputs) || void 0 === xm || xm, Hm.maskTextSelector = null !== (Am = this.ln.maskTextSelector) && void 0 !== Am ? Am : void 0, Hm.blockSelector = null !== (Dm = this.ln.blockSelector) && void 0 !== Dm ? Dm : void 0, Hm.maskAllElementAttributes = null !== (Bm = this.ln.maskAllElementAttributes) && void 0 !== Bm && Bm), Hm.maskAllElementAttributes && Hm.maskAttributeFn && (Hm.maskAttributeFn = void 0, this.Ce || (this.Ce = !0, dP.warn('`maskAllElementAttributes` and `maskAttributeFn` are mutually exclusive, and `maskAttributeFn` is being ignored. Remove one of the two. Note that `maskAllElementAttributes` can also come from your project\'s "Privacy and masking" settings. See https://posthog.com/docs/session-replay/privacy'))), this.un();
          const Pm = BP();
          if (!Pm) return void dP.error("_startRecorder was called but rrwebRecord is not available. This indicates something has gone wrong.");
          this.Bn = null !== (mm = this.Bn) && void 0 !== mm ? mm : new aB(Pm, {
            refillRate: this._instance.config.session_recording.__mutationThrottlerRefillRate,
            bucketSize: this._instance.config.session_recording.__mutationThrottlerBucketSize,
            onBlockedNode: (mm, Hm) => {
              const Um = `Too many mutations on node '${mm}'. Rate limiting. This could be due to SVG animations or something similar`;
              dP.info(Um, {
                node: Hm
              }), this.log("[SessionRecording] " + Um, "warn")
            },
            onDroppedAttributeMutations: mm => this.fe += mm,
            bytesRefillRate: this._instance.config.session_recording.__mutationBytesRefillRate,
            bytesBucketSize: this._instance.config.session_recording.__mutationBytesBucketSize,
            resyncIntervalMs: this.In,
            onDroppedOversizedMutation: mm => {
              0 === this.ve && this.log("[SessionRecording] Dropped an oversized DOM mutation to keep the recording playable. The recording will resync with a full snapshot.", "warn"), this.ve += 1, this.pe += mm
            },
            requestFullSnapshot: () => this.jt()
          });
          const Lm = this.vn();
          if (this.se = Pm(dm(dm({
              emit: mm => {
                this.onRRwebEmit(mm)
              },
              plugins: Lm,
              errorHandler: (mm, Hm) => "rrweb" === Hm && (this.Me || (this.Me = !0, dP.error("rrweb internal error - recording will continue but may be incomplete", mm)), !0)
            }, Hm), {}, {
              recordAfter: "DOMContentLoaded"
            })), !this.se) return this.ke = !0, void dP.error("rrweb failed to start - Loss of recording data is possible. Check the browser console for rrweb errors.");
          this.ke = !1, !0 === (null == Um ? void 0 : Um.captureJsonLd) && xx && (null == Ux ? void 0 : Ux.MutationObserver) && !this._n && (this._n = function(mm, Hm, Um) {
            const dm = new WeakMap,
              xm = Um.getCaptureState || (() => !0);
            let Am = ZB;
            const Dm = function(mm, Hm) {
                const Um = Hm.attributeFilter;
                return Hm.maskAllElementAttributes || Hm.maskAttributeFn || (null == Um ? void 0 : Um.length) && !Um.includes("id") ? oB : Um => {
                  const dm = mm.getElementById(Um);
                  return !!dm && "SCRIPT" !== dm.nodeName && (!Hm.isRecordedElement || Hm.isRecordedElement(dm)) && !mP(dm, Hm.blockClass, Hm.blockSelector)
                }
              }(mm, Um),
              Bm = Hm => {
                try {
                  const Bm = xm();
                  if (!Am || !1 === Bm || !Hm.isConnected || Hm.ownerDocument !== mm || function(mm, Hm) {
                      return mP(mm, Hm.blockClass, Hm.blockSelector) || mP(mm, Hm.maskTextClass, Hm.maskTextSelector)
                    }(Hm, Um)) return;
                  const Pm = function(mm) {
                    let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : oB,
                      Um = arguments.length > 2 ? arguments[2] : void 0;
                    if (!mm || mm.length > ZB) return null;
                    try {
                      const dm = JSON.parse(mm),
                        xm = {
                          maskUrl: Um,
                          remainingNodes: 2048,
                          exceeded: !1
                        },
                        Am = hx(dm) ? dm.map((mm => wB(mm, Hm, xm))) : wB(dm, Hm, xm);
                      if (xm.exceeded || lx(Am) || hx(Am) && (!Am.length || Am.some(lx))) return null;
                      const Dm = JSON.stringify(Am);
                      return Dm.length > 2e4 ? null : [Am, Dm]
                    } catch (mm) {
                      return null
                    }
                  }(Hm.text, Dm, Um.maskUrl);
                  if (!Pm) return void dm.delete(Hm);
                  const [Lm, Fm] = Pm;
                  if (lx(Bm)) return void dm.set(Hm, Fm);
                  if (dm.get(Hm) !== Fm) {
                    if (Fm.length > Am) return void(Am = 0);
                    Um.emit(Lm) && (dm.set(Hm, Fm), Am -= Fm.length)
                  }
                } catch (mm) {
                  return
                }
              };
            try {
              const Um = new Hm((mm => {
                try {
                  if (!Am || !1 === xm()) return;
                  const Hm = mm => {
                    for (const Hm of HP(mm)) Bm(Hm)
                  };
                  for (const Um of mm)
                    if ("childList" === Um.type) YB(Um.target) && Bm(Um.target), Um.addedNodes.forEach(Hm);
                    else if ("characterData" === Um.type) {
                    const mm = Um.target.parentNode;
                    mm && YB(mm) && Bm(mm)
                  } else "attributes" === Um.type && YB(Um.target) && Bm(Um.target)
                } catch (mm) {
                  return
                }
              }));
              return Um.observe(mm, {
                attributes: !0,
                attributeFilter: ["type"],
                characterData: !0,
                childList: !0,
                subtree: !0
              }), {
                scan() {
                  let Hm = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
                  Am && !1 !== xm() && HP(mm.documentElement).forEach((mm => {
                    Hm && dm.delete(mm), Bm(mm)
                  }))
                },
                stop: () => Um.disconnect()
              }
            } catch (mm) {
              return {
                scan() {},
                stop() {}
              }
            }
          }(xx, Ux.MutationObserver, {
            maskUrl: mm => this.mn(mm),
            attributeFilter: Hm.attributeFilter,
            blockClass: Hm.blockClass,
            blockSelector: Hm.blockSelector,
            isRecordedElement: mm => Pm.mirror.getId(mm) > 0,
            maskAllElementAttributes: Hm.maskAllElementAttributes,
            maskAttributeFn: Hm.maskAttributeFn,
            maskTextClass: Hm.maskTextClass,
            maskTextSelector: Hm.maskTextSelector,
            getCaptureState: () => {
              var mm;
              return !0 !== (null === (mm = this._instance.config.session_recording) || void 0 === mm ? void 0 : mm.captureJsonLd) || this.Y.urlBlocked || this.Y.isCurrentUrlBlocked() ? null : this.bn()
            },
            emit: mm => this.wn(mm)
          }), this.Y.isCurrentUrlBlocked() && this._n.scan()), this.le = Date.now(), this.de = sx(this.de) ? this.de : "unknown", this.tryAddCustomEvent("$remote_config_received", this.ne), this.Vt("$session_options", {
            sessionRecordingOptions: Hm,
            activePlugins: Lm.map((mm => null == mm ? void 0 : mm.name))
          }), this.Vt("$posthog_config", {
            config: this._instance.config
          })
        }
        tryAddCustomEvent(mm, Hm) {
          return this.Vt(mm, Hm)
        }
      };
      Bx.__PosthogExtensions__ = Bx.__PosthogExtensions__ || {}, Bx.__PosthogExtensions__.rrwebPlugins = {
        getRecordConsolePlugin: mm => ({
          name: "rrweb/console@1",
          observer: Hx,
          options: mm
        }),
        getRecordNetworkPlugin: mm => ({
          name: "rrweb/network@1",
          observer: TA,
          options: mm
        })
      }, Bx.__PosthogExtensions__.rrweb = {
        record: ud,
        version: "v2",
        wasMaxDepthReached: () => UU,
        resetMaxDepthState() {
          UU = !1, HU = !1
        },
        getLastSnapshotCost: () => Sm,
        getMutationCost: () => dm({}, Vm),
        getDeferredStylesheetStats: () => dm({}, Wm),
        getDiscardedDurationSamples: () => Cm,
        getObserverInitFailures: () => GU.size ? Array.from(GU) : void 0,
        resetSnapshotCostState() {
          Jm = 0, um = 0, Tm = 0, Zm = 0, Cm = 0, em = {
            durationMs: 0,
            stylesheetMs: 0,
            nodeCount: 0,
            cssRuleCount: 0,
            nonDeferrableCssRuleCount: 0,
            deferredStylesheetCount: 0
          }, Sm = null, rm = null, gm = [], ym = 0, Em = 0, Vm = {
            slowestBatchMs: 0
          }, Wm = {
            deferredCount: 0,
            failedCount: 0,
            abandonedCount: 0,
            totalMs: 0,
            slowestSliceMs: 0
          }
        }
      }, Bx.__PosthogExtensions__.initSessionRecording = (mm, Hm) => new jP(mm, Hm)
    }()
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);