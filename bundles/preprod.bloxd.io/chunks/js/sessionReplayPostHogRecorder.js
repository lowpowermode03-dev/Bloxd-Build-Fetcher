export const id = 73;
export const ids = [73];
export const modules = {
  43289: () => {
    ! function() {
      function mm(xm) {
        return (mm = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(mm) {
          return typeof mm
        } : function(mm) {
          return mm && "function" == typeof Symbol && mm.constructor === Symbol && mm !== Symbol.prototype ? "symbol" : typeof mm
        })(xm)
      }

      function xm(xm, Qm, am) {
        return (Qm = function(xm) {
          var Qm = function(xm) {
            if ("object" != mm(xm) || !xm) return xm;
            var Qm = xm[Symbol.toPrimitive];
            if (void 0 !== Qm) {
              var am = Qm.call(xm, "string");
              if ("object" != mm(am)) return am;
              throw new TypeError("@@toPrimitive must return a primitive value.")
            }
            return String(xm)
          }(xm);
          return "symbol" == mm(Qm) ? Qm : Qm + ""
        }(Qm)) in xm ? Object.defineProperty(xm, Qm, {
          value: am,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : xm[Qm] = am, xm
      }

      function Qm(mm, xm) {
        var Qm = Object.keys(mm);
        if (Object.getOwnPropertySymbols) {
          var am = Object.getOwnPropertySymbols(mm);
          xm && (am = am.filter((function(xm) {
            return Object.getOwnPropertyDescriptor(mm, xm).enumerable
          }))), Qm.push.apply(Qm, am)
        }
        return Qm
      }

      function am(mm) {
        for (var am = 1; arguments.length > am; am++) {
          var Xm = null != arguments[am] ? arguments[am] : {};
          am % 2 ? Qm(Object(Xm), !0).forEach((function(Qm) {
            xm(mm, Qm, Xm[Qm])
          })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(mm, Object.getOwnPropertyDescriptors(Xm)) : Qm(Object(Xm)).forEach((function(xm) {
            Object.defineProperty(mm, xm, Object.getOwnPropertyDescriptor(Xm, xm))
          }))
        }
        return mm
      }

      function Xm(mm, xm, Qm, am, Xm, Om, nm) {
        try {
          var gm = mm[Om](nm),
            Ym = gm.value
        } catch (mm) {
          return void Qm(mm)
        }
        gm.done ? xm(Ym) : Promise.resolve(Ym).then(am, Xm)
      }

      function Om(mm) {
        return function() {
          var xm = this,
            Qm = arguments;
          return new Promise((function(am, Om) {
            var nm = mm.apply(xm, Qm);

            function gm(mm) {
              Xm(nm, am, Om, gm, Ym, "next", mm)
            }

            function Ym(mm) {
              Xm(nm, am, Om, gm, Ym, "throw", mm)
            }
            gm(void 0)
          }))
        }
      }
      const nm = ["type"];
      var gm = function(mm) {
          return mm[mm.DomContentLoaded = 0] = "DomContentLoaded", mm[mm.Load = 1] = "Load", mm[mm.FullSnapshot = 2] = "FullSnapshot", mm[mm.IncrementalSnapshot = 3] = "IncrementalSnapshot", mm[mm.Meta = 4] = "Meta", mm[mm.Custom = 5] = "Custom", mm[mm.Plugin = 6] = "Plugin", mm
        }({}),
        Ym = function(mm) {
          return mm[mm.Mutation = 0] = "Mutation", mm[mm.MouseMove = 1] = "MouseMove", mm[mm.MouseInteraction = 2] = "MouseInteraction", mm[mm.Scroll = 3] = "Scroll", mm[mm.ViewportResize = 4] = "ViewportResize", mm[mm.Input = 5] = "Input", mm[mm.TouchMove = 6] = "TouchMove", mm[mm.MediaInteraction = 7] = "MediaInteraction", mm[mm.StyleSheetRule = 8] = "StyleSheetRule", mm[mm.CanvasMutation = 9] = "CanvasMutation", mm[mm.Font = 10] = "Font", mm[mm.Log = 11] = "Log", mm[mm.Drag = 12] = "Drag", mm[mm.StyleDeclaration = 13] = "StyleDeclaration", mm[mm.Selection = 14] = "Selection", mm[mm.AdoptedStyleSheet = 15] = "AdoptedStyleSheet", mm[mm.CustomElement = 16] = "CustomElement", mm
        }({}),
        cm = function(mm) {
          return mm[mm.MouseUp = 0] = "MouseUp", mm[mm.MouseDown = 1] = "MouseDown", mm[mm.Click = 2] = "Click", mm[mm.ContextMenu = 3] = "ContextMenu", mm[mm.DblClick = 4] = "DblClick", mm[mm.Focus = 5] = "Focus", mm[mm.Blur = 6] = "Blur", mm[mm.TouchStart = 7] = "TouchStart", mm[mm.TouchMove_Departed = 8] = "TouchMove_Departed", mm[mm.TouchEnd = 9] = "TouchEnd", mm[mm.TouchCancel = 10] = "TouchCancel", mm
        }({}),
        Km = function(mm) {
          return mm[mm.Mouse = 0] = "Mouse", mm[mm.Pen = 1] = "Pen", mm[mm.Touch = 2] = "Touch", mm
        }({}),
        ym = function(mm) {
          return mm[mm["2D"] = 0] = "2D", mm[mm.WebGL = 1] = "WebGL", mm[mm.WebGL2 = 2] = "WebGL2", mm
        }({}),
        em = function(mm) {
          return mm[mm.Play = 0] = "Play", mm[mm.Pause = 1] = "Pause", mm[mm.Seeked = 2] = "Seeked", mm[mm.VolumeChange = 3] = "VolumeChange", mm[mm.RateChange = 4] = "RateChange", mm
        }({}),
        Fm = function(mm) {
          return mm[mm.Document = 0] = "Document", mm[mm.DocumentType = 1] = "DocumentType", mm[mm.Element = 2] = "Element", mm[mm.Text = 3] = "Text", mm[mm.CDATA = 4] = "CDATA", mm[mm.Comment = 5] = "Comment", mm
        }({});

      function bm(mm, xm) {
        return -1 !== mm.indexOf(xm)
      }
      "Mobile".toLowerCase(), "Tablet".toLowerCase(), new RegExp("Xbox", "i"), new RegExp("Nintendo", "i"), new RegExp("PlayStation", "i"), new RegExp("Windows", "i"), Date, Date, new RegExp(/[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi.source, "i");
      var Vm = /[a-z][a-z0-9+.-]{0,63}:\/\//i;
      new RegExp(`^${Vm.source}`, "i"), new RegExp(Vm.source, "gi"), "0".repeat(32), "0".repeat(16);
      var Dm = {
          Node: ["childNodes", "parentNode", "parentElement", "textContent"],
          ShadowRoot: ["host", "styleSheets"],
          Element: ["shadowRoot"],
          MutationObserver: []
        },
        um = {
          Node: ["contains", "getRootNode"],
          ShadowRoot: ["getSelection"],
          Element: ["querySelector", "querySelectorAll"],
          MutationObserver: ["constructor"]
        },
        Pm = {};

      function tm(mm) {
        if (Pm[mm]) return Pm[mm];
        const xm = function(mm) {
            var xm, Qm;
            const am = null === (xm = globalThis) || void 0 === xm || null === (xm = xm.Zone) || void 0 === xm || null === (Qm = xm.__symbol__) || void 0 === Qm ? void 0 : Qm.call(xm, mm);
            return am && globalThis[am] ? globalThis[am] : void 0
          }(mm) || globalThis[mm],
          Qm = xm.prototype,
          am = mm in Dm ? Dm[mm] : void 0,
          Xm = Boolean(am && am.every((mm => {
            var xm;
            return Boolean(null === (xm = Object.getOwnPropertyDescriptor(Qm, mm)) || void 0 === xm || null === (xm = xm.get) || void 0 === xm ? void 0 : xm.toString().includes("[native code]"))
          }))),
          Om = mm in um ? um[mm] : void 0,
          nm = Boolean(Om && Om.every((mm => {
            var xm;
            return "function" == typeof Qm[mm] && (null === (xm = Qm[mm]) || void 0 === xm ? void 0 : xm.toString().includes("[native code]"))
          })));
        if (Xm && nm) return Pm[mm] = xm.prototype, xm.prototype;
        const gm = document.createElement("iframe");
        gm.style.display = "none";
        let Ym = !1;
        try {
          document.body.appendChild(gm);
          const am = gm.contentWindow;
          if (!am) return xm.prototype;
          const Xm = am[mm].prototype;
          return Xm ? (bm(cm = navigator.userAgent, "AppleWebKit") && !bm(cm, "Chrome") && (gm.classList.add("rr-block", "ph-no-capture"), gm.setAttribute("__rrwebUntaintedPrototype", mm), Ym = !0), Pm[mm] = Xm) : Qm
        } catch (mm) {
          return Qm
        } finally {
          !Ym && gm.parentNode && document.body.removeChild(gm)
        }
        var cm
      }
      var Jm = Object.create(null);

      function Am(mm, xm, Qm) {
        var am;
        const Xm = Jm[mm],
          Om = Xm[Qm];
        if (Om) return Om.call(xm);
        const nm = tm(mm),
          gm = null === (am = Object.getOwnPropertyDescriptor(nm, Qm)) || void 0 === am ? void 0 : am.get;
        return gm ? (Xm[Qm] = gm, gm.call(xm)) : xm[Qm]
      }
      Jm.Node = Object.create(null), Jm.ShadowRoot = Object.create(null), Jm.MutationObserver = Object.create(null), Jm.Element = Object.create(null);
      var Zm, km = {};

      function om(mm, xm, Qm) {
        const am = `${mm}.${String(Qm)}`;
        if (km[am]) return km[am].bind(xm);
        const Xm = tm(mm)[Qm];
        return "function" != typeof Xm ? xm[Qm] : (km[am] = Xm, Xm.bind(xm))
      }

      function Sm() {
        return tm("MutationObserver").constructor
      }

      function Tm(mm, xm, Qm) {
        try {
          if (!(xm in mm)) return () => {};
          const am = mm[xm],
            Xm = {
              next: am
            },
            Om = Qm((function() {
              for (var mm = arguments.length, xm = new Array(mm), Qm = 0; Qm < mm; Qm++) xm[Qm] = arguments[Qm];
              return Xm.next.apply(this, xm)
            }));
          return "function" == typeof Om && (Om.prototype = Om.prototype || {}, Object.defineProperties(Om, {
            __rrweb_original__: {
              enumerable: !1,
              value: am
            },
            __rrweb_layer__: {
              enumerable: !1,
              value: Xm
            }
          })), mm[xm] = Om, () => {
            if (mm[xm] === Om) return void(mm[xm] = Xm.next);
            const Qm = mm => {
              var xm;
              return "function" == typeof mm ? null !== (xm = mm.__rrweb_layer__) && void 0 !== xm ? xm : mm.__posthog_layer__ : void 0
            };
            let am = mm[xm],
              nm = Qm(am);
            for (; nm;) {
              if (nm.next === Om) return void(nm.next = Xm.next);
              am = nm.next, nm = Qm(am)
            }
          }
        } catch (mm) {
          return () => {}
        }
      }
      var rm = {
        childNodes: mm => Am("Node", mm, "childNodes"),
        parentNode: mm => Am("Node", mm, "parentNode"),
        parentElement: mm => Am("Node", mm, "parentElement"),
        textContent: mm => Am("Node", mm, "textContent"),
        isConnected(mm) {
          if (void 0 === Zm) {
            var xm;
            const mm = null === (xm = Object.getOwnPropertyDescriptor(tm("Node"), "isConnected")) || void 0 === xm ? void 0 : xm.get;
            Zm = (null == mm ? void 0 : mm.toString().includes("[native code]")) ? mm : null
          }
          return null == Zm ? void 0 : Zm.call(mm)
        },
        contains: (mm, xm) => om("Node", mm, "contains")(xm),
        getRootNode: mm => om("Node", mm, "getRootNode")(),
        host: mm => mm && "host" in mm ? Am("ShadowRoot", mm, "host") : null,
        styleSheets: mm => mm.styleSheets,
        shadowRoot: mm => mm && "shadowRoot" in mm ? Am("Element", mm, "shadowRoot") : null,
        querySelector: (mm, xm) => om("Element", mm, "querySelector")(xm),
        querySelectorAll: (mm, xm) => om("Element", mm, "querySelectorAll")(xm),
        mutationObserver: Sm,
        patch: Tm
      };

      function dm() {
        try {
          if ("undefined" != typeof performance && performance.now) return performance.now()
        } catch (mm) {}
        return Date.now()
      }
      var sm = 0,
        Gm = 0;

      function fm() {
        sm += 1
      }

      function hm() {
        return sm
      }

      function Um(mm, xm) {
        return (xm !== sm || mm > 6e4) && (Gm += 1, !0)
      }
      var Nm = 0,
        wm = 0,
        Im = 0,
        Em = {
          durationMs: 0,
          stylesheetMs: 0,
          nodeCount: 0,
          cssRuleCount: 0,
          nonDeferrableCssRuleCount: 0,
          deferredStylesheetCount: 0
        },
        Bm = null,
        pm = null,
        lm = [],
        Mm = 0,
        im = 0,
        Wm = {
          slowestBatchMs: 0
        },
        jm = {
          deferredCount: 0,
          failedCount: 0,
          abandonedCount: 0,
          totalMs: 0,
          slowestSliceMs: 0
        };

      function qm(mm) {
        var xm;
        (Nm += 1) > 1 || (Em = {
          durationMs: 0,
          stylesheetMs: 0,
          nodeCount: 0,
          cssRuleCount: 0,
          nonDeferrableCssRuleCount: 0,
          deferredStylesheetCount: 0
        }, lm = [], Mm = 0, pm = (xm = mm) && xm > 0 ? xm : null, wm = dm(), Im = sm)
      }

      function zm() {
        return 0 === Nm ? Bm || {
          durationMs: 0,
          stylesheetMs: 0,
          nodeCount: 0,
          cssRuleCount: 0,
          nonDeferrableCssRuleCount: 0,
          deferredStylesheetCount: 0
        } : (Nm -= 1) > 0 ? Em : (Em.durationMs = dm() - wm, Em.deferredStylesheetCount = Mm, jm.deferredCount += Mm, pm = null, Um(Em.durationMs, Im) ? Em : Bm = Em)
      }

      function Lm(mm, xm, Qm) {
        let am = mm.length;
        if (Qm >= 32) return am;
        for (let Xm = 0; mm.length > Xm; Xm++) {
          const Om = mm[Xm];
          try {
            const mm = Om.cssRules;
            if (mm && mm.length) am += Lm(mm, xm, Qm + 1);
            else if (xm && Om.styleSheet) {
              const mm = Om.styleSheet;
              if (!xm.has(mm)) {
                xm.add(mm);
                const Xm = mm.rules || mm.cssRules;
                Xm && (am += Lm(Xm, xm, Qm + 1))
              }
            }
          } catch (mm) {}
        }
        return am
      }

      function Cm(mm) {
        if (0 === Nm) return;
        const xm = Lm(mm, null, 0);
        Em.cssRuleCount += xm, im > 0 && (Em.nonDeferrableCssRuleCount += xm)
      }

      function Rm(mm) {
        im += 1;
        try {
          return mm()
        } finally {
          im -= 1
        }
      }

      function Hm(mm) {
        Nm > 0 && (Em.stylesheetMs += mm)
      }

      function mx(mm) {
        if (0 === Nm || null === pm) return !1;
        const xm = Em.cssRuleCount - Em.nonDeferrableCssRuleCount;
        return xm >= pm || xm + function(mm) {
          try {
            const xm = mm && (mm.rules || mm.cssRules);
            if (!xm) return 0;
            const Qm = new WeakSet;
            return Qm.add(mm), Lm(xm, Qm, 0)
          } catch (mm) {
            return 0
          }
        }(mm) > pm
      }

      function xx() {
        const mm = lm;
        return lm = [], mm
      }

      function Qx() {
        jm.failedCount += 1
      }

      function ax(mm) {
        mm > 0 && (jm.abandonedCount += mm)
      }

      function Xx(mm) {
        return Xx = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(mm) {
          return typeof mm
        } : function(mm) {
          return mm && "function" == typeof Symbol && mm.constructor === Symbol && mm !== Symbol.prototype ? "symbol" : typeof mm
        }, Xx(mm)
      }

      function Ox(mm, xm, Qm) {
        return (xm = function(mm) {
          var xm = function(mm) {
            if ("object" != Xx(mm) || !mm) return mm;
            var xm = mm[Symbol.toPrimitive];
            if (void 0 !== xm) {
              var Qm = xm.call(mm, "string");
              if ("object" != Xx(Qm)) return Qm;
              throw new TypeError("@@toPrimitive must return a primitive value.")
            }
            return String(mm)
          }(mm);
          return "symbol" == Xx(xm) ? xm : xm + ""
        }(xm)) in mm ? Object.defineProperty(mm, xm, {
          value: Qm,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : mm[xm] = Qm, mm
      }

      function nx(mm) {
        return mm.nodeType === mm.ELEMENT_NODE
      }

      function gx(mm) {
        const xm = mm && "host" in mm && "mode" in mm && rm.host(mm) || null;
        return Boolean(xm && "shadowRoot" in xm && rm.shadowRoot(xm) === mm)
      }

      function Yx(mm) {
        return "[object ShadowRoot]" === {}.toString.call(mm)
      }

      function vx(mm) {
        return mm.includes(" background-clip: text;") && !mm.includes(" -webkit-background-clip: text;") && (mm = mm.replace(/\sbackground-clip:\s*text;/g, " -webkit-background-clip: text; background-clip: text;")), mm
      }

      function cx(mm) {
        const {
          cssText: xm
        } = mm;
        if (3 > xm.split('"').length) return xm;
        const Qm = ["@import", `url(${JSON.stringify(mm.href)})`];
        return "" === mm.layerName ? Qm.push("layer") : mm.layerName && Qm.push(`layer(${mm.layerName})`), mm.supportsText && Qm.push(`supports(${mm.supportsText})`), mm.media.length && Qm.push(mm.media.mediaText), Qm.join(" ") + ";"
      }
      var Kx = 0;

      function yx(mm) {
        const xm = 0 === Kx,
          Qm = xm ? dm() : 0;
        Kx += 1;
        try {
          const xm = mm.rules || mm.cssRules;
          if (!xm) return null;
          Cm(xm);
          let Qm = mm.href;
          return !Qm && mm.ownerNode && (Qm = mm.ownerNode.baseURI), vx(Array.from(xm, (mm => ex(mm, Qm))).join(""))
        } catch (mm) {
          return null
        } finally {
          Kx -= 1, xm && Hm(dm() - Qm)
        }
      }

      function ex(mm, xm) {
        if (bx(mm)) {
          let xm;
          try {
            xm = yx(mm.styleSheet) || cx(mm)
          } catch (Qm) {
            xm = mm.cssText
          }
          try {
            var Qm;
            if (xm && (null === (Qm = mm.styleSheet) || void 0 === Qm ? void 0 : Qm.href)) return sx(xm, mm.styleSheet.href)
          } catch (mm) {}
          return xm
        } {
          let Qm = mm.cssText;
          return Vx(mm) && mm.selectorText.includes(":") && (Qm = Fx(Qm)), xm ? sx(Qm, xm) : Qm
        }
      }

      function Fx(mm) {
        return mm.replace(/(\[(?:[\w-]+)[^\\])(:(?:[\w-]+)\])/gm, "$1\\$2")
      }

      function bx(mm) {
        return "styleSheet" in mm
      }

      function Vx(mm) {
        return "selectorText" in mm
      }
      var Dx = /^-?[A-Za-z_][\w-]*$/,
        ux = /^-?[A-Za-z_][\w-]*(\.-?[A-Za-z_][\w-]*)*$/;
      var Px = class {
        constructor() {
          Ox(this, "idNodeMap", new Map), Ox(this, "nodeMetaMap", new WeakMap)
        }
        getId(mm) {
          var xm, Qm;
          return mm && null !== (xm = null === (Qm = this.getMeta(mm)) || void 0 === Qm ? void 0 : Qm.id) && void 0 !== xm ? xm : -1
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
          const xm = this.getId(mm);
          if (this.idNodeMap.delete(xm), mm.childNodes && mm.childNodes.forEach((mm => this.removeNodeFromMap(mm))), nx(mm)) {
            const xm = rm.shadowRoot(mm);
            xm && this.removeNodeFromMap(xm), "IFRAME" === mm.nodeName && mm.contentDocument && this.removeNodeFromMap(mm.contentDocument)
          }
        }
        has(mm) {
          return this.idNodeMap.has(mm)
        }
        hasNode(mm) {
          return this.nodeMetaMap.has(mm)
        }
        add(mm, xm) {
          this.idNodeMap.set(xm.id, mm), this.nodeMetaMap.set(mm, xm)
        }
        replace(mm, xm) {
          const Qm = this.getNode(mm);
          if (Qm) {
            const mm = this.nodeMetaMap.get(Qm);
            mm && this.nodeMetaMap.set(xm, mm)
          }
          this.idNodeMap.set(mm, xm)
        }
        reset() {
          this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
        }
      };

      function tx(mm) {
        let {
          element: xm,
          maskInputOptions: Qm,
          tagName: am,
          type: Xm,
          value: Om,
          maskInputFn: nm
        } = mm, gm = Om || "";
        const Ym = Xm && Jx(Xm);
        return (Qm[am.toLowerCase()] || Ym && Qm[Ym]) && (gm = nm ? nm(gm, xm) : "*".repeat(gm.length)), gm
      }

      function Jx(mm) {
        return mm.toLowerCase()
      }
      var Ax = new Set(["rr_width", "rr_height", "rr_left", "rr_top", "rr_position", "rr_transform", "rr_display", "rr_scrollleft", "rr_scrolltop", "rr_mediastate", "rr_open_mode"]);

      function Zx(mm) {
        let {
          element: xm,
          name: Qm,
          value: am,
          maskAllElementAttributes: Xm,
          maskAttributeFn: Om,
          isGenerated: nm = !1
        } = mm;
        return am ? Xm ? nm && Ax.has(Jx(Qm)) ? am : "*".repeat(am.length) : Om ? Om(Qm, am, xm) : am : am
      }
      var kx = "__rrweb_original__";

      function ox(mm) {
        try {
          const xm = mm.type;
          return mm.hasAttribute("data-rr-is-password") ? "password" : xm ? Jx(xm) : null
        } catch (mm) {
          return null
        }
      }
      var Sx = /url\((?:(')([^']*)'|(")(.*?)"|([^)]*))\)/gm,
        Tx = /^(?:[a-z+]+:)?\/\//i,
        rx = /^www\..*/i,
        dx = /^(data:)([^,]*),(.*)/i;

      function sx(mm, xm) {
        return (mm || "").replace(Sx, ((mm, Qm, am, Xm, Om, nm) => {
          const gm = am || Om || nm,
            Ym = Qm || Xm || "";
          if (!gm) return mm;
          if (Tx.test(gm) || rx.test(gm)) return `url(${Ym}${gm}${Ym})`;
          if (dx.test(gm)) return `url(${Ym}${gm}${Ym})`;
          if ("/" === gm[0]) return `url(${Ym}${function(mm){let xm="";return xm=mm.indexOf("//")>-1?mm.split("/").slice(0,3).join("/"):mm.split("/")[0],xm=xm.split("?")[0],xm}(xm)+gm}${Ym})`;
          const cm = xm.split("/"),
            Km = gm.split("/");
          cm.pop();
          for (const xm of Km) "." !== xm && (".." === xm ? cm.pop() : cm.push(xm));
          return `url(${Ym}${cm.join("/")}${Ym})`
        }))
      }
      var Gx, fx, hx = new Map,
        Ux = 1,
        Nx = new RegExp("[^a-z0-9-_:]");

      function wx() {
        return Ux++
      }
      var Ix = !1,
        Ex = /^[^ \t\n\r\u000c]+/,
        Bx = /^[, \t\n\r\u000c]+/,
        px = new WeakMap;

      function lx(mm, xm) {
        return xm && "" !== xm.trim() ? Mx(mm, xm) : xm
      }

      function Mx(mm, xm) {
        let Qm = px.get(mm);
        if (Qm || (Qm = mm.createElement("a"), px.set(mm, Qm)), xm) {
          if (xm.startsWith("blob:") || xm.startsWith("data:")) return xm
        } else xm = "";
        return Qm.setAttribute("href", xm), Qm.href
      }

      function ix(mm, xm) {
        return (null == xm ? void 0 : xm.maxBase64ImageLength) ? function(mm, xm) {
          return xm && mm.length > xm ? "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPgogIDxkZWZzPgogICAgPHBhdHRlcm4gaWQ9InN0cmlwZXMiIHBhdHRlcm5Vbml0cz0idXNlclNwYWNlT25Vc2UiIHdpZHRoPSIxNiIgaGVpZ2h0PSIxNiI+CiAgICAgIDxyZWN0IHdpZHRoPSIxNiIgaGVpZ2h0PSIxNiIgZmlsbD0iYmxhY2siLz4KICAgICAgPHBhdGggZD0iTTggMEgxNkwwIDE2VjhMOCAwWiIgZmlsbD0iIzJEMkQyRCIvPgogICAgICA8cGF0aCBkPSJNMTYgOFYxNkg4TDE2IDhaIiBmaWxsPSIjMkQyRDJEIi8+CiAgICA8L3BhdHRlcm4+CiAgPC9kZWZzPgogIDxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjc3RyaXBlcykiLz4KPC9zdmc+Cg==" : mm
        }(mm, xm.maxBase64ImageLength) : mm
      }

      function Wx(mm, xm, Qm, am, Xm, Om) {
        if (!am) return am;
        if ("src" === Qm || "href" === Qm && ("use" !== xm || "#" !== am[0])) {
          if ("link" === xm && Xm) {
            var nm;
            const mm = null === (nm = Xm.sheet) || void 0 === nm ? void 0 : nm.href;
            if (mm) return mm
          }
          const Qm = lx(mm, am);
          if (Qm.startsWith("data:")) {
            if ("img" === xm && Xm) {
              let mm = Qm;
              return ((null == Om ? void 0 : Om.type) || void 0 !== (null == Om ? void 0 : Om.quality)) && (mm = function(mm, xm, Qm, am) {
                if (1e5 > xm.length) return xm;
                if (!mm.complete || 0 === mm.naturalWidth) return xm;
                if (mm.naturalWidth > 4096 || mm.naturalHeight > 4096) return xm;
                const Xm = hx.get(xm);
                if (Xm && Xm.type === Qm && Xm.quality === am) return Xm.result;
                try {
                  const Xm = document.createElement("canvas");
                  Xm.width = mm.naturalWidth, Xm.height = mm.naturalHeight;
                  const Om = Xm.getContext("2d");
                  if (!Om) return xm;
                  Om.drawImage(mm, 0, 0);
                  const nm = Xm.toDataURL(Qm || "image/webp", null != am ? am : .4),
                    gm = xm.length > nm.length ? nm : xm;
                  if (hx.size >= 10) {
                    const mm = hx.keys().next().value;
                    void 0 !== mm && hx.delete(mm)
                  }
                  return hx.set(xm, {
                    type: Qm,
                    quality: am,
                    result: gm
                  }), gm
                } catch (mm) {
                  return xm
                }
              }(Xm, Qm, Om.type, Om.quality)), ix(mm, Om)
            }
            if ("image" === xm) return ix(Qm, Om)
          }
          return Qm
        }
        if ("xlink:href" === Qm && "#" !== am[0]) {
          const Qm = lx(mm, am);
          return "image" === xm && Qm.startsWith("data:") ? ix(Qm, Om) : Qm
        }
        return "background" !== Qm || "table" !== xm && "td" !== xm && "th" !== xm ? "srcset" === Qm ? function(mm, xm) {
          if ("" === xm.trim()) return xm;
          let Qm = 0;

          function am(mm) {
            let am;
            const Xm = mm.exec(xm.substring(Qm));
            return Xm ? (am = Xm[0], Qm += am.length, am) : ""
          }
          const Xm = [];
          for (; am(Bx), xm.length > Qm;) {
            let Om = am(Ex);
            if ("," === Om.slice(-1)) Om = lx(mm, Om.substring(0, Om.length - 1)), Xm.push(Om);
            else {
              let am = "";
              Om = lx(mm, Om);
              let nm = !1;
              for (;;) {
                const mm = xm.charAt(Qm);
                if ("" === mm) {
                  Xm.push((Om + am).trim());
                  break
                }
                if (nm) ")" === mm && (nm = !1);
                else {
                  if ("," === mm) {
                    Qm += 1, Xm.push((Om + am).trim());
                    break
                  }
                  "(" === mm && (nm = !0)
                }
                am += mm, Qm += 1
              }
            }
          }
          return Xm.join(", ")
        }(mm, am) : "style" === Qm ? sx(am, Mx(mm)) : "object" === xm && "data" === Qm ? lx(mm, am) : am : lx(mm, am)
      }

      function jx(mm, xm, Qm) {
        return ("video" === mm || "audio" === mm) && "autoplay" === Jx(xm)
      }

      function qx(mm) {
        return "string" == typeof mm && Jx(mm).split(/\s+/).includes("stylesheet")
      }

      function zx(mm, xm, Qm) {
        if (!mm) return !1;
        if (mm.nodeType !== mm.ELEMENT_NODE) return !!Qm && zx(rm.parentNode(mm), xm, Qm);
        for (let am = mm.classList.length; am--;)
          if (xm.test(mm.classList[am])) return !0;
        return !!Qm && zx(rm.parentNode(mm), xm, Qm)
      }

      function Lx(mm, xm, Qm, am) {
        let Xm;
        if (nx(mm)) {
          if (Xm = mm, !rm.childNodes(Xm).length) return !1
        } else {
          if (null === rm.parentElement(mm)) return !1;
          Xm = rm.parentElement(mm)
        }
        try {
          if ("string" == typeof xm) {
            if (am) {
              if (Xm.closest(`.${xm}`)) return !0
            } else if (Xm.classList.contains(xm)) return !0
          } else if (zx(Xm, xm, am)) return !0;
          if (Qm)
            if (am) {
              if (Xm.closest(Qm)) return !0
            } else if (Xm.matches(Qm)) return !0
        } catch (mm) {}
        return !1
      }

      function Cx(mm, xm, Qm) {
        const am = mm.removeEventListener;
        "function" == typeof am && am.call(mm, xm, Qm)
      }
      var Rx = new Map;

      function Hx(mm, xm) {
        return Array.from(mm.styleSheets).find((mm => mm.href === xm))
      }

      function mQ(mm) {
        return null == mm ? "" : mm.toLowerCase()
      }
      var xQ = !1,
        QQ = !1;

      function aQ(mm, xm) {
        const {
          doc: Qm,
          mirror: am,
          blockClass: Xm,
          blockSelector: Om,
          maskTextClass: nm,
          maskTextSelector: gm,
          skipChild: Ym = !1,
          inlineStylesheet: cm = !0,
          maskInputOptions: Km = {},
          maskTextFn: ym,
          maskInputFn: em,
          maskAllElementAttributes: bm = !1,
          maskAttributeFn: Vm,
          slimDOMOptions: Dm,
          dataURLOptions: um = {},
          inlineImages: Pm = !1,
          recordCanvas: tm = !1,
          canvasMaskingConfigured: Jm,
          onSerialize: Am,
          onIframeLoad: Zm,
          iframeLoadTimeout: km = 5e3,
          onIframeListenerRegistered: om,
          onStylesheetLoad: Sm,
          stylesheetLoadTimeout: Tm = 5e3,
          keepIframeSrcFn: dm = () => !1,
          newlyAddedElement: sm = !1,
          depth: Gm = 0,
          maxDepth: fm = 50
        } = xm;
        let {
          needsMask: hm
        } = xm, {
          preserveWhiteSpace: Um = !0
        } = xm;
        if (Gm >= fm) return QQ = !0, xQ || (xQ = !0, console.warn(`[rrweb-snapshot] DOM tree depth exceeded max depth of ${fm}. Children beyond this depth will not be recorded. This may indicate deeply nested DOM structures.`)), null;
        hm || (hm = Lx(mm, nm, gm, void 0 === hm)), Nm > 0 && (Em.nodeCount += 1);
        const wm = function(mm, xm) {
          const {
            doc: Qm,
            mirror: am,
            blockClass: Xm,
            blockSelector: Om,
            needsMask: nm,
            inlineStylesheet: gm,
            maskInputOptions: Ym = {},
            maskTextFn: cm,
            maskInputFn: Km,
            maskAllElementAttributes: ym = !1,
            maskAttributeFn: em,
            dataURLOptions: bm = {},
            inlineImages: Vm,
            recordCanvas: Dm,
            canvasMaskingConfigured: um,
            keepIframeSrcFn: Pm,
            newlyAddedElement: tm = !1
          } = xm, Jm = function(mm, xm) {
            if (!xm.hasNode(mm)) return;
            const Qm = xm.getId(mm);
            return 1 === Qm ? void 0 : Qm
          }(Qm, am);
          switch (mm.nodeType) {
            case mm.DOCUMENT_NODE:
              return "CSS1Compat" !== mm.compatMode ? {
                type: Fm.Document,
                childNodes: [],
                compatMode: mm.compatMode
              } : {
                type: Fm.Document,
                childNodes: []
              };
            case mm.DOCUMENT_TYPE_NODE:
              return {
                type: Fm.DocumentType, name: mm.name, publicId: mm.publicId, systemId: mm.systemId, rootId: Jm
              };
            case mm.ELEMENT_NODE:
              return function(mm, xm) {
                const {
                  doc: Qm,
                  blockClass: am,
                  blockSelector: Xm,
                  inlineStylesheet: Om,
                  maskInputOptions: nm = {},
                  maskInputFn: gm,
                  maskAllElementAttributes: Ym = !1,
                  maskAttributeFn: cm,
                  dataURLOptions: Km = {},
                  inlineImages: ym,
                  recordCanvas: em,
                  canvasMaskingConfigured: bm,
                  keepIframeSrcFn: Vm,
                  newlyAddedElement: Dm = !1,
                  rootId: um
                } = xm, Pm = function(mm, xm, Qm) {
                  try {
                    if ("string" == typeof xm) {
                      if (mm.classList.contains(xm)) return !0
                    } else
                      for (let Qm = mm.classList.length; Qm--;)
                        if (xm.test(mm.classList[Qm])) return !0;
                    if (Qm) return mm.matches(Qm)
                  } catch (mm) {}
                  return !1
                }(mm, am, Xm), tm = function(mm) {
                  if (mm instanceof HTMLFormElement) return "form";
                  const xm = Jx(mm.tagName);
                  return Nx.test(xm) ? "div" : xm
                }(mm), Jm = new Set;
                let Am = {};
                const Zm = mm.attributes.length;
                for (let Fm = 0; Zm > Fm; Fm++) {
                  const xm = mm.attributes[Fm];
                  jx(tm, xm.name) || (Am[xm.name] = Wx(Qm, tm, Jx(xm.name), xm.value, mm, Km))
                }
                if ("link" === tm && Om && !Pm && qx(Am.rel)) {
                  let xm = mm.sheet;
                  if (!xm) {
                    const am = function(mm) {
                      return mm.href
                    }(mm);
                    am && (xm = Hx(Qm, am), !xm && am.includes(".css")) && (xm = Hx(Qm, window.location.origin + "/" + am.replace(window.location.href, "")))
                  }
                  let am = null;
                  xm && (mx(xm) ? Nm > 0 && (lm.push(mm), Mm += 1) : am = yx(xm)), am && (delete Am.rel, delete Am.href, Am._cssText = am)
                }
                var km;
                if ("style" === tm && mm.sheet && !(mm.innerText || rm.textContent(mm) || "").trim().length) {
                  const xm = Rm((() => yx(mm.sheet)));
                  xm && (Am._cssText = xm)
                }
                if ("input" === tm || "textarea" === tm || "select" === tm) {
                  const xm = mm.value,
                    Qm = mm.checked;
                  "radio" !== Am.type && "checkbox" !== Am.type && "submit" !== Am.type && "button" !== Am.type && xm ? Am.value = tx({
                    element: mm,
                    type: ox(mm),
                    tagName: tm,
                    value: xm,
                    maskInputOptions: nm,
                    maskInputFn: gm
                  }) : Qm && (Am.checked = Qm)
                }
                if ("option" === tm && (mm.selected && !nm.select ? Am.selected = !0 : delete Am.selected), "dialog" === tm && mm.open) {
                  try {
                    Am.rr_open_mode = mm.matches("dialog:modal") ? "modal" : "non-modal"
                  } catch (mm) {
                    Am.rr_open_mode = "modal", Am.ph_rr_could_not_detect_modal = !0
                  }
                  Jm.add("rr_open_mode")
                }
                if ("canvas" === tm && em && !(null == bm ? void 0 : bm())) try {
                  if ("2d" === mm.__context)(function(mm) {
                    const xm = mm.getContext("2d");
                    if (!xm) return !0;
                    for (let Qm = 0; mm.width > Qm; Qm += 50)
                      for (let am = 0; mm.height > am; am += 50) {
                        const Xm = xm.getImageData,
                          Om = kx in Xm ? Xm[kx] : Xm;
                        let nm;
                        try {
                          nm = Om.call(xm, Qm, am, Math.min(50, mm.width - Qm), Math.min(50, mm.height - am))
                        } catch (mm) {
                          return !1
                        }
                        if (new Uint32Array(nm.data.buffer).some((mm => 0 !== mm))) return !1
                      }
                    return !0
                  })(mm) || (Am.rr_dataURL = mm.toDataURL(Km.type, Km.quality));
                  else if (!("__context" in mm)) {
                    const xm = mm.toDataURL(Km.type, Km.quality),
                      am = Qm.createElement("canvas");
                    am.width = mm.width, am.height = mm.height, xm !== am.toDataURL(Km.type, Km.quality) && (Am.rr_dataURL = xm)
                  }
                } catch (mm) {
                  "SecurityError" === (null == (km = mm) ? void 0 : km.name) ? Ix || (Ix = !0, console.warn("Cannot read canvas pixels, so this canvas is left out of the recording. A cross-origin image or video drawn into it taints it.", km)): console.warn("Cannot read canvas pixels, so this canvas is left out of the recording.", km)
                }
                let om, Sm = !1;
                if ("img" === tm && ym) {
                  Gx || (Gx = Qm.createElement("canvas"), fx = Gx.getContext("2d"));
                  const xm = mm,
                    am = xm.currentSrc || xm.getAttribute("src") || "<unknown-src>",
                    Xm = xm.crossOrigin,
                    Om = (xm, Qm) => Sm ? Zx({
                      element: mm,
                      name: xm,
                      value: Qm,
                      maskAllElementAttributes: Ym,
                      maskAttributeFn: cm
                    }) : Qm,
                    nm = () => {
                      Cx(xm, "load", nm);
                      try {
                        Gx.width = xm.naturalWidth, Gx.height = xm.naturalHeight, fx.drawImage(xm, 0, 0);
                        const mm = Gx.toDataURL(Km.type, Km.quality);
                        Am.rr_dataURL = Om("rr_dataURL", mm)
                      } catch (mm) {
                        if ("anonymous" !== xm.crossOrigin) return xm.crossOrigin = "anonymous", void(xm.complete && 0 !== xm.naturalWidth ? nm() : xm.addEventListener("load", nm));
                        console.warn(`Cannot inline img src=${am}! Error: ${mm}`)
                      }
                      "anonymous" === xm.crossOrigin && (Xm ? Am.crossOrigin = Om("crossOrigin", Xm) : xm.removeAttribute("crossorigin"))
                    };
                  xm.complete && 0 !== xm.naturalWidth ? nm() : xm.addEventListener("load", nm)
                }
                if ("audio" === tm || "video" === tm) {
                  const xm = Am;
                  xm.rr_mediaState = mm.paused ? "paused" : "played", Jm.add("rr_mediaState"), xm.rr_mediaCurrentTime = mm.currentTime, xm.rr_mediaPlaybackRate = mm.playbackRate, xm.rr_mediaMuted = mm.muted, xm.rr_mediaLoop = mm.loop, xm.rr_mediaVolume = mm.volume
                }
                if (Dm || (mm.scrollLeft && (Am.rr_scrollLeft = mm.scrollLeft), mm.scrollTop && (Am.rr_scrollTop = mm.scrollTop)), Pm) {
                  var Tm, dm, sm;
                  const {
                    width: xm,
                    height: am,
                    left: Xm,
                    top: Om
                  } = mm.getBoundingClientRect(), nm = null === (Tm = Qm.defaultView) || void 0 === Tm ? void 0 : Tm.getComputedStyle(mm);
                  Am = {
                    class: Am.class,
                    rr_width: `${xm}px`,
                    rr_height: `${am}px`,
                    rr_left: `${Math.floor(Xm+((null===(dm=Qm.defaultView)||void 0===dm?void 0:dm.scrollX)||0))}px`,
                    rr_top: `${Math.floor(Om+((null===(sm=Qm.defaultView)||void 0===sm?void 0:sm.scrollY)||0))}px`
                  }, Jm.add("rr_width"), Jm.add("rr_height"), Jm.add("rr_left"), Jm.add("rr_top"), nm && (Am.rr_position = nm.position || "static", Jm.add("rr_position"), nm.transform && "none" !== nm.transform && (Am.rr_transform = nm.transform, Jm.add("rr_transform")), nm.display && nm.display.startsWith("inline") && (Am.rr_display = nm.display, Jm.add("rr_display")))
                }
                if ("iframe" !== tm || Vm(Am.src) || (mm.contentDocument || (Am.rr_src = Am.src), delete Am.src), Ym || cm)
                  for (const [Fm, rm] of Object.entries(Am)) "string" != typeof rm && null !== rm || (Am[Fm] = Zx({
                    element: mm,
                    name: Fm,
                    value: rm,
                    maskAllElementAttributes: Ym,
                    maskAttributeFn: cm,
                    isGenerated: Jm.has(Fm)
                  }));
                Sm = !0;
                try {
                  customElements.get(tm) && (om = !0)
                } catch (mm) {}
                return {
                  type: Fm.Element,
                  tagName: tm,
                  attributes: Am,
                  childNodes: [],
                  isSVG: (Gm = mm, Boolean("svg" === Gm.tagName || Gm.ownerSVGElement) || void 0),
                  needBlock: Pm,
                  rootId: um,
                  isCustom: om
                };
                var Gm
              }(mm, {
                doc: Qm,
                blockClass: Xm,
                blockSelector: Om,
                inlineStylesheet: gm,
                maskInputOptions: Ym,
                maskInputFn: Km,
                maskAllElementAttributes: ym,
                maskAttributeFn: em,
                dataURLOptions: bm,
                inlineImages: Vm,
                recordCanvas: Dm,
                canvasMaskingConfigured: um,
                keepIframeSrcFn: Pm,
                newlyAddedElement: tm,
                rootId: Jm
              });
            case mm.TEXT_NODE:
              return function(mm, xm) {
                const {
                  needsMask: Qm,
                  maskTextFn: am,
                  rootId: Xm
                } = xm, Om = rm.parentNode(mm), nm = Om && Om.tagName;
                let gm = rm.textContent(mm);
                const Ym = "STYLE" === nm || void 0,
                  cm = "SCRIPT" === nm || void 0;
                if (Ym && gm) {
                  try {
                    var Km;
                    if (mm.nextSibling || mm.previousSibling);
                    else if (mx(Om.sheet));
                    else if (null === (Km = Om.sheet) || void 0 === Km ? void 0 : Km.cssRules) {
                      const mm = yx(Om.sheet);
                      mm && !/(?:^|[\s;{}])-?[a-zA-Z][\w-]*\s*:\s*;/.test(mm) && (gm = mm)
                    }
                  } catch (xm) {
                    console.warn(`Cannot get CSS styles from text's parentNode. Error: ${xm}`, mm)
                  }
                  gm = sx(gm, Mx(xm.doc))
                }
                return cm && (gm = "SCRIPT_PLACEHOLDER"), !Ym && !cm && gm && Qm && (gm = am ? am(gm, rm.parentElement(mm)) : gm.replace(/[\S]/g, "*")), {
                  type: Fm.Text,
                  textContent: gm || "",
                  isStyle: Ym,
                  rootId: Xm
                }
              }(mm, {
                doc: Qm,
                needsMask: nm,
                maskTextFn: cm,
                rootId: Jm
              });
            case mm.CDATA_SECTION_NODE:
              return {
                type: Fm.CDATA, textContent: "", rootId: Jm
              };
            case mm.COMMENT_NODE:
              return {
                type: Fm.Comment, textContent: rm.textContent(mm) || "", rootId: Jm
              };
            default:
              return !1
          }
        }(mm, {
          doc: Qm,
          mirror: am,
          blockClass: Xm,
          blockSelector: Om,
          needsMask: hm,
          inlineStylesheet: cm,
          maskInputOptions: Km,
          maskTextFn: ym,
          maskInputFn: em,
          maskAllElementAttributes: bm,
          maskAttributeFn: Vm,
          dataURLOptions: um,
          inlineImages: Pm,
          recordCanvas: tm,
          canvasMaskingConfigured: Jm,
          keepIframeSrcFn: dm,
          newlyAddedElement: sm
        });
        if (!wm) return console.warn(mm, "not serialized"), null;
        let Im;
        Im = am.hasNode(mm) ? am.getId(mm) : function(mm, xm) {
          if (xm.comment && mm.type === Fm.Comment) return !0;
          if (mm.type === Fm.Element) {
            if (xm.script && ("script" === mm.tagName || "link" === mm.tagName && ("preload" === mm.attributes.rel && "script" === mm.attributes.as || "modulepreload" === mm.attributes.rel) || "link" === mm.tagName && "prefetch" === mm.attributes.rel && "string" == typeof mm.attributes.href && "js" === function(mm) {
                var xm;
                let Qm;
                try {
                  Qm = new URL(mm, window.location.href)
                } catch (mm) {
                  return null
                }
                const am = Qm.pathname.match(/\.([0-9a-z]+)(?:$)/i);
                return null !== (xm = null == am ? void 0 : am[1]) && void 0 !== xm ? xm : null
              }(mm.attributes.href))) return !0;
            if (xm.headFavicon && ("link" === mm.tagName && "shortcut icon" === mm.attributes.rel || "meta" === mm.tagName && (mQ(mm.attributes.name).match(/^msapplication-tile(image|color)$/) || "application-name" === mQ(mm.attributes.name) || ["icon", "apple-touch-icon", "shortcut icon"].includes(mQ(mm.attributes.rel))))) return !0;
            if ("meta" === mm.tagName) {
              if (xm.headMetaDescKeywords && mQ(mm.attributes.name).match(/^description|keywords$/)) return !0;
              if (xm.headMetaSocial && (mQ(mm.attributes.property).match(/^(og|twitter|fb):/) || mQ(mm.attributes.name).match(/^(og|twitter):/) || "pinterest" === mQ(mm.attributes.name))) return !0;
              if (xm.headMetaRobots && ["robots", "googlebot", "bingbot"].includes(mQ(mm.attributes.name))) return !0;
              if (xm.headMetaHttpEquiv && void 0 !== mm.attributes["http-equiv"]) return !0;
              if (xm.headMetaAuthorship && (["author", "generator", "framework", "publisher", "progid"].includes(mQ(mm.attributes.name)) || mQ(mm.attributes.property).match(/^article:/) || mQ(mm.attributes.property).match(/^product:/))) return !0;
              if (xm.headMetaVerification && ["google-site-verification", "yandex-verification", "csrf-token", "p:domain_verify", "verify-v1", "verification", "shopify-checkout-api-token"].includes(mQ(mm.attributes.name))) return !0
            }
          }
          return !1
        }(wm, Dm) || !Um && wm.type === Fm.Text && !wm.isStyle && !wm.textContent.replace(/^\s+|\s+$/gm, "").length ? -2 : wx();
        const Bm = Object.assign(wm, {
          id: Im
        });
        if (am.add(mm, Bm), -2 === Im) return null;
        Am && Am(mm);
        let pm = !Ym;
        if (Bm.type === Fm.Element) {
          pm = pm && !Bm.needBlock, delete Bm.needBlock;
          const xm = rm.shadowRoot(mm);
          xm && Yx(xm) && (Bm.isShadowHost = !0)
        }
        if ((Bm.type === Fm.Document || Bm.type === Fm.Element) && pm) {
          Dm.headWhitespace && Bm.type === Fm.Element && "head" === Bm.tagName && (Um = !1);
          const xm = {
            doc: Qm,
            mirror: am,
            blockClass: Xm,
            blockSelector: Om,
            needsMask: hm,
            maskTextClass: nm,
            maskTextSelector: gm,
            skipChild: Ym,
            inlineStylesheet: cm,
            maskInputOptions: Km,
            maskTextFn: ym,
            maskInputFn: em,
            maskAllElementAttributes: bm,
            maskAttributeFn: Vm,
            slimDOMOptions: Dm,
            dataURLOptions: um,
            inlineImages: Pm,
            recordCanvas: tm,
            canvasMaskingConfigured: Jm,
            preserveWhiteSpace: Um,
            onSerialize: Am,
            onIframeLoad: Zm,
            iframeLoadTimeout: km,
            onIframeListenerRegistered: om,
            onStylesheetLoad: Sm,
            stylesheetLoadTimeout: Tm,
            keepIframeSrcFn: dm,
            depth: Gm + 1,
            maxDepth: fm
          };
          if (Bm.type === Fm.Element && "textarea" === Bm.tagName && void 0 !== Bm.attributes.value);
          else
            for (const Qm of Array.from(rm.childNodes(mm))) {
              const mm = aQ(Qm, xm);
              mm && Bm.childNodes.push(mm)
            }
          let sm = null;
          if (nx(mm) && (sm = rm.shadowRoot(mm)))
            for (const mm of Array.from(rm.childNodes(sm))) {
              const Qm = aQ(mm, xm);
              Qm && (Yx(sm) && (Qm.isShadow = !0), Bm.childNodes.push(Qm))
            }
        }
        const im = rm.parentNode(mm);
        if (im && gx(im) && Yx(im) && (Bm.isShadow = !0), Bm.type === Fm.Element && "iframe" === Bm.tagName) {
          const xm = function(mm, xm, Qm) {
            const am = () => {},
              Xm = mm.contentWindow;
            if (!Xm) return am;
            let Om;
            try {
              Om = Xm.document.readyState
            } catch (mm) {
              return am
            }
            const nm = () => xm();
            if ("complete" !== Om) {
              let am = !1,
                Xm = null;
              const Om = () => {
                  am || (am = !0, null !== Xm && (clearTimeout(Xm), Xm = null), Cx(mm, "load", gm), mm.addEventListener("load", nm), xm())
                },
                gm = () => Om();
              return Xm = setTimeout(Om, Qm), mm.addEventListener("load", gm), () => {
                null !== Xm && (clearTimeout(Xm), Xm = null), am ? Cx(mm, "load", nm) : (am = !0, Cx(mm, "load", gm))
              }
            }
            const gm = "about:blank";
            let Ym;
            try {
              Ym = Xm.location.href
            } catch (mm) {
              return am
            }
            if (Ym !== gm || mm.src === gm || "" === mm.src) {
              const Qm = setTimeout(xm, 0);
              return mm.addEventListener("load", nm), () => {
                clearTimeout(Qm), Cx(mm, "load", nm)
              }
            }
            return mm.addEventListener("load", nm), () => {
              Cx(mm, "load", nm)
            }
          }(mm, (() => {
            const xm = mm.contentDocument;
            if (xm && Zm) {
              const Qm = aQ(xm, {
                doc: xm,
                mirror: am,
                blockClass: Xm,
                blockSelector: Om,
                needsMask: hm,
                maskTextClass: nm,
                maskTextSelector: gm,
                skipChild: !1,
                inlineStylesheet: cm,
                maskInputOptions: Km,
                maskTextFn: ym,
                maskInputFn: em,
                maskAllElementAttributes: bm,
                maskAttributeFn: Vm,
                slimDOMOptions: Dm,
                dataURLOptions: um,
                inlineImages: Pm,
                recordCanvas: tm,
                canvasMaskingConfigured: Jm,
                preserveWhiteSpace: Um,
                onSerialize: Am,
                onIframeLoad: Zm,
                iframeLoadTimeout: km,
                onIframeListenerRegistered: om,
                onStylesheetLoad: Sm,
                stylesheetLoadTimeout: Tm,
                keepIframeSrcFn: dm,
                depth: Gm + 1,
                maxDepth: fm
              });
              Qm && Zm(mm, Qm)
            }
          }), km);
          null == om || om(mm, xm)
        }
        return Bm.type === Fm.Element && "link" === Bm.tagName && qx(Bm.attributes.rel) && function(xm, Ym, Fm) {
          if (Rx.has(xm)) return;
          let om;
          try {
            om = xm.sheet
          } catch (mm) {
            return
          }
          if (om) return;
          const rm = new AbortController;
          let sm = !1;
          const Nm = () => {
              if (!sm) {
                sm = !0;
                try {
                  (() => {
                    if (Sm) {
                      const xm = aQ(mm, {
                        doc: Qm,
                        mirror: am,
                        blockClass: Xm,
                        blockSelector: Om,
                        needsMask: hm,
                        maskTextClass: nm,
                        maskTextSelector: gm,
                        skipChild: !1,
                        inlineStylesheet: cm,
                        maskInputOptions: Km,
                        maskTextFn: ym,
                        maskInputFn: em,
                        maskAllElementAttributes: bm,
                        maskAttributeFn: Vm,
                        slimDOMOptions: Dm,
                        dataURLOptions: um,
                        inlineImages: Pm,
                        recordCanvas: tm,
                        canvasMaskingConfigured: Jm,
                        preserveWhiteSpace: Um,
                        onSerialize: Am,
                        onIframeLoad: Zm,
                        iframeLoadTimeout: km,
                        onStylesheetLoad: Sm,
                        stylesheetLoadTimeout: Tm,
                        keepIframeSrcFn: dm,
                        depth: Gm,
                        maxDepth: fm
                      });
                      xm && Sm(mm, xm)
                    }
                  })()
                } finally {
                  Rx.delete(xm), rm.abort()
                }
              }
            },
            wm = setTimeout(Nm, Fm);
          rm.signal.addEventListener("abort", (() => clearTimeout(wm)), {
            once: !0
          }), xm.addEventListener("load", Nm, {
            signal: rm.signal,
            once: !0
          }), Rx.set(xm, rm)
        }(mm, 0, Tm), Bm
      }

      function XQ(mm) {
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
      var OQ = class mm {
        constructor() {
          Ox(this, "parentElement", null), Ox(this, "parentNode", null), Ox(this, "ownerDocument", void 0), Ox(this, "firstChild", null), Ox(this, "lastChild", null), Ox(this, "previousSibling", null), Ox(this, "nextSibling", null), Ox(this, "ELEMENT_NODE", 1), Ox(this, "TEXT_NODE", 3), Ox(this, "nodeType", void 0), Ox(this, "nodeName", void 0), Ox(this, "RRNodeType", void 0)
        }
        get childNodes() {
          const mm = [];
          let xm = this.firstChild;
          for (; xm;) mm.push(xm), xm = xm.nextSibling;
          return mm
        }
        contains(xm) {
          if (!(xm instanceof mm)) return !1;
          if (xm.ownerDocument !== this.ownerDocument) return !1;
          if (xm === this) return !0;
          for (; xm.parentNode;) {
            if (xm.parentNode === this) return !0;
            xm = xm.parentNode
          }
          return !1
        }
        appendChild(mm) {
          throw new Error("RRDomException: Failed to execute 'appendChild' on 'RRNode': This RRNode type does not support this method.")
        }
        insertBefore(mm, xm) {
          throw new Error("RRDomException: Failed to execute 'insertBefore' on 'RRNode': This RRNode type does not support this method.")
        }
        removeChild(mm) {
          throw new Error("RRDomException: Failed to execute 'removeChild' on 'RRNode': This RRNode type does not support this method.")
        }
        toString() {
          return "RRNode"
        }
      };

      function nQ(mm, xm) {
        let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : document;
        const am = {
          capture: !0,
          passive: !0
        };
        return Qm.addEventListener(mm, xm, am), () => gQ(Qm, mm, xm, am)
      }

      function gQ(mm, xm, Qm, am) {
        YQ((() => {
          const Xm = mm.removeEventListener;
          "function" == typeof Xm && (void 0 !== am ? Xm.call(mm, xm, Qm, am) : Xm.call(mm, xm, Qm))
        }))
      }

      function YQ(mm) {
        try {
          mm()
        } catch (mm) {
          if (!(mm instanceof DOMException && "SecurityError" === mm.name)) throw mm
        }
      }

      function vQ(mm) {
        mm.forEach((mm => {
          if ("function" == typeof mm) try {
            mm()
          } catch (mm) {}
        }))
      }
      var cQ = "Please stop import mirror directly. Instead of that,\r\nnow you can use replayer.getMirror() to access the mirror instance of a replayer,\r\nor you can use record.mirror to access the mirror instance during recording.",
        KQ = {
          map: {},
          getId: () => (console.warn(cQ), -1),
          getNode: () => (console.warn(cQ), null),
          removeNodeFromMap() {
            console.warn(cQ)
          },
          has: () => (console.warn(cQ), !1),
          reset() {
            console.warn(cQ)
          }
        };

      function yQ(mm, xm) {
        let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
          am = null,
          Xm = 0;
        return function() {
          for (var Om = arguments.length, nm = new Array(Om), gm = 0; gm < Om; gm++) nm[gm] = arguments[gm];
          const Ym = Date.now();
          Xm || !1 !== Qm.leading || (Xm = Ym);
          const cm = xm - (Ym - Xm),
            Km = this;
          0 >= cm || cm > xm ? (am && (clearTimeout(am), am = null), Xm = Ym, mm.apply(Km, nm)) : am || !1 === Qm.trailing || (am = setTimeout((() => {
            Xm = !1 === Qm.leading ? 0 : Date.now(), am = null, mm.apply(Km, nm)
          }), cm))
        }
      }

      function eQ(mm, xm, Qm, am) {
        let Xm = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : window;
        const Om = Xm.Object.getOwnPropertyDescriptor(mm, xm),
          nm = () => eQ(mm, xm, Om || {}, !0);
        if (am) return Xm.Object.defineProperty(mm, xm, Qm), nm;
        const gm = function(mm) {
          let xm = "function" == typeof mm.setTimeout ? mm.setTimeout : void 0;
          try {
            var Qm, am;
            const Xm = null === (Qm = mm.Zone) || void 0 === Qm || null === (am = Qm.__symbol__) || void 0 === am ? void 0 : am.call(Qm, "setTimeout"),
              Om = Xm ? mm[Xm] : void 0;
            "function" == typeof Om && (xm = Om)
          } catch (mm) {}
          if (!xm) return () => {};
          const Xm = xm;
          return xm => {
            try {
              Xm.call(mm, xm, 0)
            } catch (mm) {}
          }
        }(Xm);
        return Xm.Object.defineProperty(mm, xm, {
          set(mm) {
            if (gm((() => {
                try {
                  Qm.set.call(this, mm)
                } catch (mm) {}
              })), Om && Om.set) {
              if (Om.get) try {
                Om.get.call(this)
              } catch (mm) {
                return
              }
              Om.set.call(this, mm)
            }
          }
        }), nm
      }
      "undefined" != typeof window && window.Proxy && window.Reflect && (KQ = new Proxy(KQ, {
        get: (mm, xm, Qm) => ("map" === xm && console.warn(cQ), Reflect.get(mm, xm, Qm))
      }));
      var FQ = Date.now;

      function bQ(mm) {
        var xm, Qm, am, Xm;
        const Om = mm.document;
        return {
          left: Om.scrollingElement ? Om.scrollingElement.scrollLeft : void 0 !== mm.pageXOffset ? mm.pageXOffset : Om.documentElement.scrollLeft || (null == Om ? void 0 : Om.body) && (null === (xm = rm.parentElement(Om.body)) || void 0 === xm ? void 0 : xm.scrollLeft) || (null == Om || null === (Qm = Om.body) || void 0 === Qm ? void 0 : Qm.scrollLeft) || 0,
          top: Om.scrollingElement ? Om.scrollingElement.scrollTop : void 0 !== mm.pageYOffset ? mm.pageYOffset : (null == Om ? void 0 : Om.documentElement.scrollTop) || (null == Om ? void 0 : Om.body) && (null === (am = rm.parentElement(Om.body)) || void 0 === am ? void 0 : am.scrollTop) || (null == Om || null === (Xm = Om.body) || void 0 === Xm ? void 0 : Xm.scrollTop) || 0
        }
      }

      function VQ() {
        return window.innerHeight || document.documentElement && document.documentElement.clientHeight || document.body && document.body.clientHeight
      }

      function DQ() {
        return window.innerWidth || document.documentElement && document.documentElement.clientWidth || document.body && document.body.clientWidth
      }

      function uQ(mm) {
        return mm ? mm.nodeType === mm.ELEMENT_NODE ? mm : rm.parentElement(mm) : null
      }

      function PQ(mm, xm, Qm, am) {
        if (!mm) return !1;
        const Xm = uQ(mm);
        if (!Xm) return !1;
        try {
          if ("string" == typeof xm) {
            if (Xm.classList.contains(xm)) return !0;
            if (am && null !== Xm.closest("." + xm)) return !0
          } else if (zx(Xm, xm, am)) return !0
        } catch (mm) {}
        if (Qm) {
          if (Xm.matches(Qm)) return !0;
          if (am && null !== Xm.closest(Qm)) return !0
        }
        return !1
      }

      function tQ(mm, xm, Qm) {
        return !("TITLE" !== mm.tagName || !Qm.headTitleMutations) || -2 === xm.getId(mm)
      }

      function JQ(mm, xm) {
        if (gx(mm)) return !1;
        const Qm = xm.getId(mm);
        if (!xm.has(Qm)) return !0;
        const am = rm.parentNode(mm);
        return (!am || am.nodeType !== mm.DOCUMENT_NODE) && (!am || JQ(am, xm))
      }

      function AQ(mm) {
        return Boolean(mm.changedTouches)
      }

      function ZQ(mm, xm) {
        return Boolean("IFRAME" === mm.nodeName && xm.getMeta(mm))
      }

      function kQ(mm, xm) {
        return Boolean("LINK" === mm.nodeName && mm.nodeType === mm.ELEMENT_NODE && mm.getAttribute && "stylesheet" === mm.getAttribute("rel") && xm.getMeta(mm))
      }

      function oQ(mm) {
        return !!mm && (mm instanceof OQ && "shadowRoot" in mm ? Boolean(mm.shadowRoot) : Boolean(rm.shadowRoot(mm)))
      }
      /[1-9][0-9]{12}/.test(Date.now().toString()) || (FQ = () => (new Date).getTime());
      var SQ = class {
        constructor() {
          Ox(this, "id", 1), Ox(this, "styleIDMap", new WeakMap), Ox(this, "idStyleMap", new Map)
        }
        getId(mm) {
          var xm;
          return null !== (xm = this.styleIDMap.get(mm)) && void 0 !== xm ? xm : -1
        }
        has(mm) {
          return this.styleIDMap.has(mm)
        }
        add(mm, xm) {
          if (this.has(mm)) return this.getId(mm);
          let Qm;
          return Qm = void 0 === xm ? this.id++ : xm, this.styleIDMap.set(mm, Qm), this.idStyleMap.set(Qm, mm), Qm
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

      function TQ(mm) {
        var xm;
        let Qm = null;
        return "getRootNode" in mm && (null === (xm = rm.getRootNode(mm)) || void 0 === xm ? void 0 : xm.nodeType) === Node.DOCUMENT_FRAGMENT_NODE && rm.host(rm.getRootNode(mm)) && (Qm = rm.host(rm.getRootNode(mm))), Qm
      }

      function rQ(mm) {
        const xm = mm.ownerDocument;
        if (!xm) return !1;
        if (rm.contains(xm, mm)) return !0;
        const Qm = rm.isConnected(mm);
        return "boolean" == typeof Qm ? Qm : function(mm) {
          const xm = mm.ownerDocument;
          if (!xm) return !1;
          const Qm = function(mm) {
            let xm, Qm = mm;
            for (; xm = TQ(Qm);) Qm = xm;
            return Qm
          }(mm);
          return rm.contains(xm, Qm)
        }(mm)
      }

      function dQ(mm) {
        return "__ln" in mm
      }
      var sQ, GQ = class {
          constructor() {
            Ox(this, "length", 0), Ox(this, "head", null), Ox(this, "tail", null)
          }
          get(mm) {
            if (mm >= this.length) throw new Error("Position outside of list range");
            let xm = this.head;
            for (let Qm = 0; mm > Qm; Qm++) xm = (null == xm ? void 0 : xm.next) || null;
            return xm
          }
          addNode(mm) {
            const xm = {
              value: mm,
              previous: null,
              next: null
            };
            if (mm.__ln = xm, mm.previousSibling && dQ(mm.previousSibling)) {
              const Qm = mm.previousSibling.__ln.next;
              xm.next = Qm, xm.previous = mm.previousSibling.__ln, mm.previousSibling.__ln.next = xm, Qm && (Qm.previous = xm)
            } else if (mm.nextSibling && dQ(mm.nextSibling) && mm.nextSibling.__ln.previous) {
              const Qm = mm.nextSibling.__ln.previous;
              xm.previous = Qm, xm.next = mm.nextSibling.__ln, mm.nextSibling.__ln.previous = xm, Qm && (Qm.next = xm)
            } else this.head && (this.head.previous = xm), xm.next = this.head, this.head = xm;
            null === xm.next && (this.tail = xm), this.length++
          }
          removeNode(mm) {
            const xm = mm.__ln;
            this.head && (xm.previous ? (xm.previous.next = xm.next, xm.next ? xm.next.previous = xm.previous : this.tail = xm.previous) : (this.head = xm.next, this.head ? this.head.previous = null : this.tail = null), mm.__ln && delete mm.__ln, this.length--)
          }
        },
        fQ = (mm, xm) => `${mm}@${xm}`,
        hQ = class {
          constructor() {
            Ox(this, "frozen", !1), Ox(this, "locked", !1), Ox(this, "texts", []), Ox(this, "attributes", []), Ox(this, "attributeMap", new WeakMap), Ox(this, "generatedAttributes", new WeakMap), Ox(this, "removes", []), Ox(this, "mapRemoves", new Set), Ox(this, "movedMap", {}), Ox(this, "addedSet", new Set), Ox(this, "movedSet", new Set), Ox(this, "droppedSet", new Set), Ox(this, "removesSubTreeCache", new Set), Ox(this, "mutationCb", void 0), Ox(this, "blockClass", void 0), Ox(this, "blockSelector", void 0), Ox(this, "maskTextClass", void 0), Ox(this, "maskTextSelector", void 0), Ox(this, "inlineStylesheet", void 0), Ox(this, "maskInputOptions", void 0), Ox(this, "maskTextFn", void 0), Ox(this, "maskInputFn", void 0), Ox(this, "maskAllElementAttributes", void 0), Ox(this, "maskAttributeFn", void 0), Ox(this, "keepIframeSrcFn", void 0), Ox(this, "recordCanvas", void 0), Ox(this, "canvasMaskingConfigured", void 0), Ox(this, "inlineImages", void 0), Ox(this, "slimDOMOptions", void 0), Ox(this, "dataURLOptions", void 0), Ox(this, "doc", void 0), Ox(this, "mirror", void 0), Ox(this, "iframeManager", void 0), Ox(this, "stylesheetManager", void 0), Ox(this, "shadowDomManager", void 0), Ox(this, "canvasManager", void 0), Ox(this, "processedNodeManager", void 0), Ox(this, "unattachedDoc", void 0), Ox(this, "canvasManagerReleased", !1), Ox(this, "processMutations", (mm => {
              mm.forEach(this.processMutation), this.emit()
            })), Ox(this, "emit", (() => {
              if (this.frozen || this.locked) return;
              const mm = dm(),
                xm = hm();
              try {
                this.processBufferedMutations()
              } finally {
                Qm = dm() - mm, am = xm, Nm > 0 || Um(Qm, null != am ? am : sm) || Qm > Wm.slowestBatchMs && (Wm.slowestBatchMs = Qm)
              }
              var Qm, am
            })), Ox(this, "processBufferedMutations", (() => {
              const mm = [],
                xm = new Set,
                Qm = new GQ,
                am = mm => {
                  let xm = mm,
                    Qm = -2;
                  for (; - 2 === Qm;) xm = xm && xm.nextSibling, Qm = xm && this.mirror.getId(xm);
                  return Qm
                };
              let Xm;
              const Om = Om => {
                var nm;
                const gm = rm.parentNode(Om);
                if (!gm || !rQ(Om) || "TEXTAREA" === gm.tagName) return;
                if (this.isBlockedAtEmission(gm)) return;
                const Ym = gx(gm) ? this.mirror.getId(TQ(Om)) : this.mirror.getId(gm),
                  cm = am(Om);
                if (-1 === Ym || -1 === cm) return Qm.addNode(Om);
                null !== (nm = Xm) && void 0 !== nm || (Xm = {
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
                    ZQ(mm, this.mirror) && this.iframeManager.addIframe(mm), kQ(mm, this.mirror) && this.stylesheetManager.trackLinkElement(mm), oQ(mm) && !PQ(mm, this.blockClass, this.blockSelector, !0) && this.shadowDomManager.addShadowRoot(rm.shadowRoot(mm), this.doc)
                  },
                  onIframeLoad: (mm, xm) => {
                    this.iframeManager.attachIframe(mm, xm), this.shadowDomManager.observeAttachShadow(mm)
                  },
                  onIframeListenerRegistered: (mm, xm) => {
                    this.iframeManager.registerLoadListenerDisposer(mm, xm)
                  },
                  onStylesheetLoad: (mm, xm) => {
                    this.stylesheetManager.attachLinkElement(mm, xm)
                  }
                });
                const Km = aQ(Om, Xm);
                Km && (mm.push({
                  parentId: Ym,
                  nextId: cm,
                  node: Km
                }), xm.add(Km.id))
              };
              for (const Ym of this.mapRemoves) this.mapRemoves.delete(Ym), this.mirror.removeNodeFromMap(Ym);
              for (const Ym of this.movedSet) NQ(this.removesSubTreeCache, Ym) && !this.movedSet.has(rm.parentNode(Ym)) || Om(Ym);
              for (const Ym of this.addedSet) wQ(this.droppedSet, Ym) || NQ(this.removesSubTreeCache, Ym) ? wQ(this.movedSet, Ym) ? Om(Ym) : this.droppedSet.add(Ym) : Om(Ym);
              let nm = null;
              for (; Qm.length;) {
                let mm = null;
                if (nm) {
                  const xm = this.mirror.getId(rm.parentNode(nm.value)),
                    Qm = am(nm.value); - 1 !== xm && -1 !== Qm && (mm = nm)
                }
                if (!mm) {
                  let xm = Qm.tail;
                  for (; xm;) {
                    const Qm = xm;
                    if (xm = xm.previous, Qm) {
                      const xm = this.mirror.getId(rm.parentNode(Qm.value));
                      if (-1 === am(Qm.value)) continue;
                      if (-1 !== xm) {
                        mm = Qm;
                        break
                      } {
                        const xm = rm.parentNode(Qm.value);
                        if (xm && xm.nodeType === Node.DOCUMENT_FRAGMENT_NODE) {
                          const am = rm.host(xm);
                          if (-1 !== this.mirror.getId(am)) {
                            mm = Qm;
                            break
                          }
                        }
                      }
                    }
                  }
                }
                if (!mm) {
                  for (; Qm.head;) Qm.removeNode(Qm.head.value);
                  break
                }
                nm = mm.previous, Qm.removeNode(mm.value), Om(mm.value)
              }
              const gm = {
                texts: this.texts.filter((mm => !this.isBlockedAtEmission(mm.node))).map((mm => {
                  const xm = mm.node,
                    Qm = rm.parentNode(xm);
                  return Qm && "TEXTAREA" === Qm.tagName && this.genTextAreaValueMutation(Qm), {
                    id: this.mirror.getId(xm),
                    value: mm.value
                  }
                })).filter((mm => !xm.has(mm.id))).filter((mm => this.mirror.has(mm.id))),
                attributes: this.attributes.filter((mm => !this.isBlockedAtEmission(mm.node))).map((mm => {
                  const {
                    attributes: xm
                  } = mm;
                  if (!this.maskAllElementAttributes && !this.maskAttributeFn && "string" == typeof xm.style) {
                    const Qm = JSON.stringify(mm.styleDiff),
                      am = JSON.stringify(mm._unchangedStyles);
                    xm.style.length > Qm.length && (Qm + am).split("var(").length === xm.style.split("var(").length && (xm.style = mm.styleDiff)
                  }
                  if (this.maskAllElementAttributes || this.maskAttributeFn)
                    for (const [am, Xm] of Object.entries(xm))
                      if ("string" == typeof Xm || null === Xm) {
                        var Qm;
                        xm[am] = Zx({
                          element: mm.node,
                          name: am,
                          value: Xm,
                          maskAllElementAttributes: this.maskAllElementAttributes,
                          maskAttributeFn: this.maskAttributeFn,
                          isGenerated: null === (Qm = this.generatedAttributes.get(mm.node)) || void 0 === Qm ? void 0 : Qm.has(am)
                        })
                      } return {
                    id: this.mirror.getId(mm.node),
                    attributes: xm
                  }
                })).filter((mm => !xm.has(mm.id))).filter((mm => this.mirror.has(mm.id))),
                removes: this.removes,
                adds: mm
              };
              this.texts = [], this.attributes = [], this.attributeMap = new WeakMap, this.generatedAttributes = new WeakMap, this.removes = [], this.addedSet = new Set, this.movedSet = new Set, this.droppedSet = new Set, this.removesSubTreeCache = new Set, this.movedMap = {}, (gm.texts.length || gm.attributes.length || gm.removes.length || gm.adds.length) && this.mutationCb(gm)
            })), Ox(this, "bufferBelongsToIframe", (mm => this.doc === mm.contentDocument)), Ox(this, "genTextAreaValueMutation", (mm => {
              let xm = this.attributeMap.get(mm);
              xm || (xm = {
                node: mm,
                attributes: {},
                styleDiff: {},
                _unchangedStyles: {}
              }, this.attributes.push(xm), this.attributeMap.set(mm, xm));
              const Qm = Array.from(rm.childNodes(mm), (mm => rm.textContent(mm) || "")).join("");
              xm.attributes.value = tx({
                element: mm,
                maskInputOptions: this.maskInputOptions,
                tagName: mm.tagName,
                type: ox(mm),
                value: Qm,
                maskInputFn: this.maskInputFn
              })
            })), Ox(this, "processMutation", (mm => {
              if (!tQ(mm.target, this.mirror, this.slimDOMOptions)) switch (mm.type) {
                case "characterData": {
                  const xm = rm.textContent(mm.target);
                  PQ(mm.target, this.blockClass, this.blockSelector, !1) || xm === mm.oldValue || this.texts.push({
                    value: Lx(mm.target, this.maskTextClass, this.maskTextSelector, !0) && xm ? this.maskTextFn ? this.maskTextFn(xm, uQ(mm.target)) : xm.replace(/[\S]/g, "*") : xm,
                    node: mm.target
                  });
                  break
                }
                case "attributes": {
                  var xm;
                  const am = mm.target,
                    Xm = Jx(am.tagName),
                    Om = mm.attributeName,
                    nm = null !== (xm = mm.attributeNamespace) && void 0 !== xm ? xm : null;
                  let gm = function(mm, xm, Qm) {
                      if (!Qm) return xm;
                      const am = mm.getAttributeNodeNS(Qm, xm);
                      if (am) return am.name;
                      if ("http://www.w3.org/1999/xlink" === Qm) return `xlink:${xm}`;
                      if ("http://www.w3.org/XML/1998/namespace" === Qm) return `xml:${xm}`;
                      if ("http://www.w3.org/2000/xmlns/" === Qm) return "xmlns" === xm ? xm : `xmlns:${xm}`;
                      const Xm = mm.lookupPrefix(Qm);
                      return Xm ? `${Xm}:${xm}` : xm
                    }(am, Om, nm),
                    Ym = nm ? am.getAttributeNS(nm, Om) : mm.target.getAttribute(Om);
                  if ("value" === gm) {
                    const mm = am,
                      xm = ox(mm);
                    Ym = tx({
                      element: mm,
                      maskInputOptions: this.maskInputOptions,
                      tagName: am.tagName,
                      type: xm,
                      value: Ym,
                      maskInputFn: this.maskInputFn
                    })
                  }
                  if (PQ(mm.target, this.blockClass, this.blockSelector, !1) || Ym === mm.oldValue) return;
                  let cm = this.attributeMap.get(mm.target);
                  const Km = "iframe" === Xm && "src" === gm;
                  if (Km && !this.keepIframeSrcFn(Ym) && am.contentDocument) return;
                  if ("type" === gm && "input" === Xm && "password" === (mm.oldValue || "").toLowerCase() && am.setAttribute("data-rr-is-password", "true"), !jx(Xm, gm)) {
                    var Qm;
                    cm || (cm = {
                      node: mm.target,
                      attributes: {},
                      styleDiff: {},
                      _unchangedStyles: {}
                    }, this.attributes.push(cm), this.attributeMap.set(mm.target, cm));
                    const xm = Wx(this.doc, Xm, Jx(gm), Ym, am, this.dataURLOptions);
                    if (Km && !this.keepIframeSrcFn(Ym) && (gm = "rr_src"), cm.attributes[gm] = xm, null === (Qm = this.generatedAttributes.get(mm.target)) || void 0 === Qm || Qm.delete(gm), "style" === gm) {
                      if (!this.unattachedDoc) try {
                        this.unattachedDoc = document.implementation.createHTMLDocument()
                      } catch (mm) {
                        this.unattachedDoc = this.doc
                      }
                      const xm = this.unattachedDoc.createElement("span"),
                        Qm = am.style;
                      mm.oldValue && (xm.style.cssText = mm.oldValue);
                      for (const mm of Array.from(Qm)) {
                        const am = Qm.getPropertyValue(mm),
                          Xm = Qm.getPropertyPriority(mm);
                        am !== xm.style.getPropertyValue(mm) || Xm !== xm.style.getPropertyPriority(mm) ? cm.styleDiff[mm] = "" === Xm ? am : [am, Xm] : cm._unchangedStyles[mm] = [am, Xm]
                      }
                      for (const mm of Array.from(xm.style)) "" === Qm.getPropertyValue(mm) && (cm.styleDiff[mm] = !1)
                    } else if ("open" === gm && "dialog" === Xm) {
                      cm.attributes.rr_open_mode = am.matches("dialog:modal") ? "modal" : "non-modal";
                      let xm = this.generatedAttributes.get(mm.target);
                      xm || (xm = new Set, this.generatedAttributes.set(mm.target, xm)), xm.add("rr_open_mode")
                    }
                  }
                  break
                }
                case "childList":
                  if (PQ(mm.target, this.blockClass, this.blockSelector, !0)) return;
                  if ("TEXTAREA" === mm.target.tagName) return void this.genTextAreaValueMutation(mm.target);
                  mm.addedNodes.forEach((xm => this.genAdds(xm, mm.target))), mm.removedNodes.forEach((xm => {
                    const Qm = this.mirror.getId(xm),
                      am = gx(mm.target) ? this.mirror.getId(rm.host(mm.target)) : this.mirror.getId(mm.target);
                    PQ(mm.target, this.blockClass, this.blockSelector, !1) || tQ(xm, this.mirror, this.slimDOMOptions) || ! function(mm, xm) {
                      return -1 !== xm.getId(mm)
                    }(xm, this.mirror) || (this.addedSet.has(xm) ? (UQ(this.addedSet, xm), this.droppedSet.add(xm)) : this.addedSet.has(mm.target) && -1 === Qm || JQ(mm.target, this.mirror) || (this.movedSet.has(xm) && this.movedMap[fQ(Qm, am)] ? UQ(this.movedSet, xm) : (this.removes.push({
                      parentId: am,
                      id: Qm,
                      isShadow: !(!gx(mm.target) || !Yx(mm.target)) || void 0
                    }), function(mm, xm) {
                      const Qm = [mm];
                      for (; Qm.length;) {
                        const mm = Qm.pop();
                        xm.has(mm) || (xm.add(mm), rm.childNodes(mm).forEach((mm => Qm.push(mm))))
                      }
                    }(xm, this.removesSubTreeCache))), this.mapRemoves.add(xm))
                  }))
              }
            })), Ox(this, "genAdds", ((mm, xm) => {
              if (!this.processedNodeManager.inOtherBuffer(mm, this)) {
                if (this.addedSet.has(mm)) return this.addedSet.delete(mm), void this.addedSet.add(mm);
                if (!this.movedSet.has(mm)) {
                  if (this.mirror.hasNode(mm)) {
                    if (tQ(mm, this.mirror, this.slimDOMOptions)) return;
                    this.movedSet.add(mm);
                    let Qm = null;
                    xm && this.mirror.hasNode(xm) && (Qm = this.mirror.getId(xm)), Qm && -1 !== Qm && (this.movedMap[fQ(this.mirror.getId(mm), Qm)] = !0)
                  } else this.addedSet.add(mm), this.droppedSet.delete(mm);
                  if (!PQ(mm, this.blockClass, this.blockSelector, !1)) {
                    if (mm.nodeType === mm.TEXT_NODE) return;
                    const xm = rm.childNodes(mm);
                    for (let mm = 0, Qm = xm.length; Qm > mm; mm++) {
                      const Qm = xm[mm];
                      Qm && this.genAdds(Qm)
                    }
                    if (oQ(mm)) {
                      const xm = rm.childNodes(rm.shadowRoot(mm));
                      for (let Qm = 0, am = xm.length; am > Qm; Qm++) {
                        const am = xm[Qm];
                        am && (this.processedNodeManager.add(am, this), this.genAdds(am, mm))
                      }
                    }
                  }
                }
              }
            }))
          }
          init(mm) {
            ["mutationCb", "blockClass", "blockSelector", "maskTextClass", "maskTextSelector", "inlineStylesheet", "maskInputOptions", "maskTextFn", "maskInputFn", "maskAllElementAttributes", "maskAttributeFn", "keepIframeSrcFn", "recordCanvas", "canvasMaskingConfigured", "inlineImages", "slimDOMOptions", "dataURLOptions", "doc", "mirror", "iframeManager", "stylesheetManager", "shadowDomManager", "canvasManager", "processedNodeManager"].forEach((xm => {
              this[xm] = mm[xm]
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
            const xm = this.blockClass,
              Qm = xm && "string" != typeof xm && (xm.global || xm.sticky) ? new RegExp(xm) : null;
            for (; mm;) {
              if (Qm && (Qm.lastIndex = 0), PQ(mm, Qm || xm, this.blockSelector, !0)) return !0;
              const am = "getRootNode" in mm ? rm.getRootNode(mm) : null;
              mm = (null == am ? void 0 : am.nodeType) === Node.DOCUMENT_FRAGMENT_NODE ? rm.host(am) : null
            }
            return !1
          }
        };

      function UQ(mm, xm) {
        const Qm = [xm];
        for (; Qm.length;) {
          const xm = Qm.pop();
          if (mm.delete(xm), xm.nodeType === xm.TEXT_NODE) continue;
          const am = rm.childNodes(xm);
          for (let mm = 0, Xm = am.length; Xm > mm; mm++) {
            const xm = am[mm];
            xm && Qm.push(xm)
          }
        }
      }

      function NQ(mm, xm, Qm) {
        return 0 !== mm.size && function(mm, xm) {
          const Qm = rm.parentNode(xm);
          return !!Qm && mm.has(Qm)
        }(mm, xm)
      }

      function wQ(mm, xm) {
        if (0 === mm.size) return !1;
        let Qm = rm.parentNode(xm);
        for (; Qm;) {
          if (mm.has(Qm)) return !0;
          Qm = rm.parentNode(Qm)
        }
        return !1
      }
      var IQ = function(mm) {
          let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "rrweb";
          return sQ ? function() {
            try {
              return mm(...arguments)
            } catch (mm) {
              if (sQ && !0 === sQ(mm, xm)) return;
              throw mm
            }
          } : mm
        },
        EQ = [];

      function BQ(mm) {
        try {
          if ("composedPath" in mm) {
            const xm = mm.composedPath();
            if (xm.length) return xm[0]
          } else if ("path" in mm && mm.path.length) return mm.path[0]
        } catch (mm) {}
        return mm && mm.target
      }

      function pQ(mm, xm) {
        const Qm = new hQ;
        let am;
        Qm.init(mm);
        try {
          am = new(Sm())(IQ(Qm.processMutations.bind(Qm)));
          const Xm = {
            attributes: !0,
            attributeOldValue: !0,
            characterData: !0,
            characterDataOldValue: !0,
            childList: !0,
            subtree: !0
          };
          return mm.attributeFilter && mm.attributeFilter.length > 0 && (Xm.attributeFilter = mm.attributeFilter), am.observe(xm, Xm), EQ.push(Qm), {
            observer: am,
            buffer: Qm
          }
        } catch (mm) {
          try {
            null == am || am.disconnect(), Qm.destroy(), Qm.reset()
          } catch (mm) {}
          throw mm
        }
      }

      function lQ(mm) {
        let {
          scrollCb: xm,
          doc: Qm,
          mirror: am,
          blockClass: Xm,
          blockSelector: Om,
          sampling: nm
        } = mm;
        const gm = new Map,
          Ym = mm => {
            const nm = BQ(mm);
            if (!nm || PQ(nm, Xm, Om, !0)) return;
            const Ym = am.getId(nm);
            let cm, Km;
            if (nm === Qm && Qm.defaultView) {
              const mm = bQ(Qm.defaultView);
              cm = mm.left, Km = mm.top
            } else cm = nm.scrollLeft, Km = nm.scrollTop;
            const ym = `${cm},${Km}`;
            gm.get(Ym) !== ym && (gm.set(Ym, ym), xm({
              id: Ym,
              x: cm,
              y: Km
            }))
          },
          cm = [nQ("scroll", IQ(yQ(IQ((mm => Ym(mm))), nm.scroll || 100)), Qm)];
        return "onscrollend" in Qm && cm.push(nQ("scrollend", IQ(Ym), Qm)), () => cm.forEach((mm => mm()))
      }

      function MQ(mm, xm) {
        for (let Qm = EQ.length - 1; Qm >= 0; Qm--) {
          const am = EQ[Qm];
          if (!am) continue;
          let Xm = am.bufferBelongsToIframe(mm);
          !Xm && xm && xm.has(am.bufferDoc()) && (Xm = !0), Xm && (am.reset(), EQ.splice(Qm, 1))
        }
      }
      var iQ = ["INPUT", "TEXTAREA", "SELECT"],
        WQ = new WeakMap;

      function jQ(mm) {
        return function mm(xm, Qm) {
          if (RQ("CSSGroupingRule") && xm.parentRule instanceof CSSGroupingRule || RQ("CSSMediaRule") && xm.parentRule instanceof CSSMediaRule || RQ("CSSSupportsRule") && xm.parentRule instanceof CSSSupportsRule || RQ("CSSConditionRule") && xm.parentRule instanceof CSSConditionRule) {
            const am = Array.from(xm.parentRule.cssRules).indexOf(xm);
            return Qm.unshift(am), mm(xm.parentRule, Qm)
          }
          if (xm.parentStyleSheet) {
            const mm = Array.from(xm.parentStyleSheet.cssRules).indexOf(xm);
            Qm.unshift(mm)
          }
          return Qm
        }(mm, [])
      }

      function qQ(mm, xm, Qm) {
        let am, Xm;
        return mm ? (mm.ownerNode ? am = xm.getId(mm.ownerNode) : Xm = Qm.getId(mm), {
          styleId: Xm,
          id: am
        }) : {}
      }

      function zQ(mm, xm) {
        let {
          mirror: Qm,
          stylesheetManager: am
        } = mm;
        var Xm, Om;
        let nm = null;
        nm = Qm.getId("#document" === xm.nodeName ? xm : rm.host(xm));
        const gm = "#document" === xm.nodeName ? null === (Xm = xm.defaultView) || void 0 === Xm ? void 0 : Xm.Document : null === (Om = xm.ownerDocument) || void 0 === Om || null === (Om = Om.defaultView) || void 0 === Om ? void 0 : Om.ShadowRoot,
          Ym = (null == gm ? void 0 : gm.prototype) ? Object.getOwnPropertyDescriptor(null == gm ? void 0 : gm.prototype, "adoptedStyleSheets") : void 0;
        return null !== nm && -1 !== nm && gm && Ym ? (Object.defineProperty(xm, "adoptedStyleSheets", {
          configurable: Ym.configurable,
          enumerable: Ym.enumerable,
          get() {
            var mm;
            return null === (mm = Ym.get) || void 0 === mm ? void 0 : mm.call(this)
          },
          set(mm) {
            let xm;
            try {
              var Qm;
              xm = null === (Qm = Ym.set) || void 0 === Qm ? void 0 : Qm.call(this, mm)
            } catch (mm) {
              if (mm && "object" == typeof mm && "NotAllowedError" === mm.name) return;
              throw mm
            }
            if (null !== nm && -1 !== nm) try {
              am.adoptStyleSheets(mm, nm)
            } catch (mm) {}
            return xm
          }
        }), IQ((() => {
          Object.defineProperty(xm, "adoptedStyleSheets", {
            configurable: Ym.configurable,
            enumerable: Ym.enumerable,
            get: Ym.get,
            set: Ym.set
          })
        }))) : () => {}
      }
      var LQ = new Set;

      function CQ(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const Qm = mm.doc.defaultView;
        if (!Qm) return () => {};
        let Xm, Om;
        ! function(mm, xm) {
          const {
            mutationCb: Qm,
            mousemoveCb: am,
            mouseInteractionCb: Xm,
            scrollCb: Om,
            viewportResizeCb: nm,
            inputCb: gm,
            mediaInteractionCb: Ym,
            styleSheetRuleCb: cm,
            styleDeclarationCb: Km,
            canvasMutationCb: ym,
            fontCb: em,
            selectionCb: Fm,
            customElementCb: bm
          } = mm;
          mm.mutationCb = function() {
            xm.mutation && xm.mutation(...arguments), Qm(...arguments)
          }, mm.mousemoveCb = function() {
            xm.mousemove && xm.mousemove(...arguments), am(...arguments)
          }, mm.mouseInteractionCb = function() {
            xm.mouseInteraction && xm.mouseInteraction(...arguments), Xm(...arguments)
          }, mm.scrollCb = function() {
            xm.scroll && xm.scroll(...arguments), Om(...arguments)
          }, mm.viewportResizeCb = function() {
            xm.viewportResize && xm.viewportResize(...arguments), nm(...arguments)
          }, mm.inputCb = function() {
            xm.input && xm.input(...arguments), gm(...arguments)
          }, mm.mediaInteractionCb = function() {
            xm.mediaInteaction && xm.mediaInteaction(...arguments), Ym(...arguments)
          }, mm.styleSheetRuleCb = function() {
            xm.styleSheetRule && xm.styleSheetRule(...arguments), cm(...arguments)
          }, mm.styleDeclarationCb = function() {
            xm.styleDeclaration && xm.styleDeclaration(...arguments), Km(...arguments)
          }, mm.canvasMutationCb = function() {
            xm.canvasMutation && xm.canvasMutation(...arguments), ym(...arguments)
          }, mm.fontCb = function() {
            xm.font && xm.font(...arguments), em(...arguments)
          }, mm.selectionCb = function() {
            xm.selection && xm.selection(...arguments), Fm(...arguments)
          }, mm.customElementCb = function() {
            xm.customElement && xm.customElement(...arguments), bm(...arguments)
          }
        }(mm, xm);
        const nm = [],
          gm = IQ((() => {
            try {
              if (Om) try {
                Om.destroy(), Om.reset()
              } finally {
                const mm = EQ.indexOf(Om); - 1 !== mm && EQ.splice(mm, 1)
              }
              mm.shadowDomManager.resetForDoc(mm.doc), null == Xm || Xm.disconnect()
            } finally {
              vQ(nm)
            }
          })),
          ym = (mm, xm) => {
            const Qm = IQ((() => {
              try {
                return xm()
              } catch (xm) {
                throw LQ.add(mm), xm
              }
            }))();
            "function" == typeof Qm && nm.push(Qm)
          };
        try {
          if (mm.recordDOM && ym("mutation", (() => {
              const xm = pQ(mm, mm.doc);
              Xm = xm.observer, Om = xm.buffer
            })), ym("move", (() => function(mm) {
              let {
                mousemoveCb: xm,
                sampling: Qm,
                doc: am,
                mirror: Xm
              } = mm;
              if (!1 === Qm.mousemove) return () => {};
              const Om = "number" == typeof Qm.mousemove ? Qm.mousemove : 50,
                nm = "number" == typeof Qm.mousemoveCallback ? Qm.mousemoveCallback : 500;
              let gm, cm = [];
              const Km = yQ(IQ((mm => {
                  const Qm = Date.now() - gm;
                  xm(cm.map((mm => (mm.timeOffset -= Qm, mm))), mm), cm = [], gm = null
                })), nm),
                ym = IQ(yQ(IQ((mm => {
                  const xm = BQ(mm),
                    {
                      clientX: Qm,
                      clientY: am
                    } = AQ(mm) ? mm.changedTouches[0] : mm;
                  gm || (gm = FQ()), cm.push({
                    x: Qm,
                    y: am,
                    id: Xm.getId(xm),
                    timeOffset: FQ() - gm
                  }), Km("undefined" != typeof DragEvent && mm instanceof DragEvent ? Ym.Drag : mm instanceof MouseEvent ? Ym.MouseMove : Ym.TouchMove)
                })), Om, {
                  trailing: !1
                })),
                em = [nQ("mousemove", ym, am), nQ("touchmove", ym, am), nQ("drag", ym, am)];
              return IQ((() => {
                em.forEach((mm => mm()))
              }))
            }(mm))), ym("mouseInteraction", (() => function(mm) {
              let {
                mouseInteractionCb: xm,
                doc: Qm,
                mirror: Xm,
                blockClass: Om,
                blockSelector: nm,
                sampling: gm
              } = mm;
              if (!1 === gm.mouseInteraction) return () => {};
              const Ym = !0 === gm.mouseInteraction || void 0 === gm.mouseInteraction ? {} : gm.mouseInteraction,
                ym = [];
              let em = null;
              return Object.keys(cm).filter((mm => Number.isNaN(Number(mm)) && !mm.endsWith("_Departed") && !1 !== Ym[mm])).forEach((mm => {
                let gm = Jx(mm);
                const Ym = (mm => Qm => {
                  const gm = BQ(Qm);
                  if (PQ(gm, Om, nm, !0)) return;
                  let Ym = null,
                    ym = mm;
                  if ("pointerType" in Qm) {
                    switch (Qm.pointerType) {
                      case "mouse":
                        Ym = Km.Mouse;
                        break;
                      case "touch":
                        Ym = Km.Touch;
                        break;
                      case "pen":
                        Ym = Km.Pen
                    }
                    Ym === Km.Touch && (cm[mm] === cm.MouseDown ? ym = "TouchStart" : cm[mm] === cm.MouseUp && (ym = "TouchEnd"))
                  } else AQ(Qm) && (Ym = Km.Touch);
                  null !== Ym ? (em = Ym, (ym.startsWith("Touch") && Ym === Km.Touch || ym.startsWith("Mouse") && Ym === Km.Mouse) && (Ym = null)) : cm[mm] === cm.Click && (Ym = em, em = null);
                  const Fm = AQ(Qm) ? Qm.changedTouches[0] : Qm;
                  if (!Fm) return;
                  const bm = Xm.getId(gm),
                    {
                      clientX: Vm,
                      clientY: Dm
                    } = Fm;
                  IQ(xm)(am({
                    type: cm[ym],
                    id: bm,
                    x: Vm,
                    y: Dm
                  }, null !== Ym && {
                    pointerType: Ym
                  }))
                })(mm);
                if (window.PointerEvent) switch (cm[mm]) {
                  case cm.MouseDown:
                  case cm.MouseUp:
                    gm = gm.replace("mouse", "pointer");
                    break;
                  case cm.TouchStart:
                  case cm.TouchEnd:
                    return
                }
                ym.push(nQ(gm, Ym, Qm))
              })), IQ((() => {
                ym.forEach((mm => mm()))
              }))
            }(mm))), ym("scroll", (() => lQ(mm))), ym("viewportResize", (() => function(mm, xm) {
              let {
                viewportResizeCb: Qm
              } = mm, {
                win: am
              } = xm, Xm = -1, Om = -1;
              return nQ("resize", IQ(yQ(IQ((() => {
                const mm = VQ(),
                  xm = DQ();
                Xm === mm && Om === xm || (Qm({
                  width: Number(xm),
                  height: Number(mm)
                }), Xm = mm, Om = xm)
              })), 200)), am)
            }(mm, {
              win: Qm
            }))), ym("input", (() => function(mm) {
              let {
                inputCb: xm,
                doc: Qm,
                mirror: Xm,
                blockClass: Om,
                blockSelector: nm,
                ignoreClass: gm,
                ignoreSelector: Ym,
                maskInputOptions: cm,
                maskInputFn: Km,
                sampling: ym,
                userTriggeredOnInput: em
              } = mm;

              function Fm(mm) {
                let xm = BQ(mm);
                const am = mm.isTrusted,
                  Xm = Qm.defaultView;
                if (xm && Xm && !(xm instanceof Xm.HTMLElement)) return;
                const ym = xm && xm.tagName;
                if (xm && "OPTION" === ym && (xm = rm.parentElement(xm)), !xm || !ym || 0 > iQ.indexOf(ym) || PQ(xm, Om, nm, !0)) return;
                if (xm.classList.contains(gm) || Ym && xm.matches(Ym)) return;
                let Fm = xm.value,
                  Vm = !1;
                const Dm = ox(xm) || "";
                "radio" === Dm || "checkbox" === Dm ? Vm = xm.checked : (cm[ym.toLowerCase()] || cm[Dm]) && (Fm = tx({
                  element: xm,
                  maskInputOptions: cm,
                  tagName: ym,
                  type: Dm,
                  value: Fm,
                  maskInputFn: Km
                })), bm(xm, em ? {
                  text: Fm,
                  isChecked: Vm,
                  userTriggered: am
                } : {
                  text: Fm,
                  isChecked: Vm
                });
                const um = xm.name;
                "radio" === Dm && um && Vm && Qm.querySelectorAll(`input[type="radio"][name="${um}"]`).forEach((mm => {
                  if (mm !== xm) {
                    const xm = mm.value;
                    bm(mm, em ? {
                      text: xm,
                      isChecked: !Vm,
                      userTriggered: !1
                    } : {
                      text: xm,
                      isChecked: !Vm
                    })
                  }
                }))
              }

              function bm(mm, Qm) {
                const Om = WQ.get(mm);
                if (!Om || Om.text !== Qm.text || Om.isChecked !== Qm.isChecked) {
                  WQ.set(mm, Qm);
                  const Om = Xm.getId(mm);
                  IQ(xm)(am(am({}, Qm), {}, {
                    id: Om
                  }))
                }
              }
              const Vm = ("last" === ym.input ? ["change"] : ["input", "change"]).map((mm => nQ(mm, IQ(Fm), Qm))),
                Dm = Qm.defaultView;
              if (!Dm) return () => {
                Vm.forEach((mm => mm()))
              };
              const um = Dm.Object.getOwnPropertyDescriptor(Dm.HTMLInputElement.prototype, "value");
              return um && um.set && Vm.push(...[
                [Dm.HTMLInputElement.prototype, "value"],
                [Dm.HTMLInputElement.prototype, "checked"],
                [Dm.HTMLSelectElement.prototype, "value"],
                [Dm.HTMLTextAreaElement.prototype, "value"],
                [Dm.HTMLSelectElement.prototype, "selectedIndex"],
                [Dm.HTMLOptionElement.prototype, "selected"]
              ].map((mm => eQ(mm[0], mm[1], {
                set() {
                  IQ(Fm)({
                    target: this,
                    isTrusted: !1
                  })
                }
              }, !1, Dm)))), IQ((() => {
                vQ(Vm)
              }))
            }(mm))), ym("mediaInteraction", (() => function(mm) {
              let {
                mediaInteractionCb: xm,
                blockClass: Qm,
                blockSelector: am,
                mirror: Xm,
                sampling: Om,
                doc: nm
              } = mm;
              const gm = IQ((mm => yQ(IQ((Om => {
                  const nm = BQ(Om);
                  if (!nm || PQ(nm, Qm, am, !0)) return;
                  const {
                    currentTime: gm,
                    volume: Ym,
                    muted: cm,
                    playbackRate: Km,
                    loop: ym
                  } = nm;
                  xm({
                    type: mm,
                    id: Xm.getId(nm),
                    currentTime: gm,
                    volume: Ym,
                    muted: cm,
                    playbackRate: Km,
                    loop: ym
                  })
                })), Om.media || 500))),
                Ym = [nQ("play", gm(em.Play), nm), nQ("pause", gm(em.Pause), nm), nQ("seeked", gm(em.Seeked), nm), nQ("volumechange", gm(em.VolumeChange), nm), nQ("ratechange", gm(em.RateChange), nm)];
              return IQ((() => {
                Ym.forEach((mm => mm()))
              }))
            }(mm))), mm.recordDOM) {
            const xm = function(mm) {
              const xm = new Map,
                Qm = new Set;
              let am = !0;
              const Xm = mm => {
                  if (am) try {
                    mm()
                  } catch (mm) {}
                },
                Om = mm => {
                  var Qm;
                  const am = xm.get(mm);
                  if (am) {
                    for (; null === (Qm = am[0]) || void 0 === Qm ? void 0 : Qm.ready;) {
                      const mm = am.shift();
                      (null == mm ? void 0 : mm.emit) && Xm(mm.emit)
                    }
                    0 === am.length && xm.delete(mm)
                  }
                };
              return {
                queueMutation(mm, Qm) {
                  if (!mm) return void Xm(Qm);
                  const am = xm.get(mm);
                  am ? (am.push({
                    emit: Qm,
                    ready: !0
                  }), Om(mm)) : Xm(Qm)
                },
                queuePendingMutation(nm, gm, Ym) {
                  if (!am) return () => {};
                  let cm = xm.get(nm);
                  cm || (cm = [], xm.set(nm, cm));
                  const Km = {
                    emit: gm,
                    ready: !1
                  };
                  cm.push(Km);
                  let ym, em = !1,
                    Fm = !1;
                  const bm = () => {
                    em || Fm || (em = !0, void 0 !== ym && Qm.delete(ym), Km.ready = !0, Km.emit = void 0, Om(nm))
                  };
                  try {
                    ym = mm.setTimeout(bm, 5e3), em || Fm ? mm.clearTimeout(ym) : Qm.add(ym)
                  } catch (mm) {
                    bm()
                  }
                  return xm => {
                    !Fm && am && (Fm = !0, void 0 !== ym && (mm.clearTimeout(ym), Qm.delete(ym)), em ? xm && Xm(Ym) : (Km.ready = !0, xm || (Km.emit = void 0), Om(nm)))
                  }
                },
                reset() {
                  am = !1, Qm.forEach((xm => mm.clearTimeout(xm))), Qm.clear(), xm.clear()
                }
              }
            }(Qm);
            nm.push(xm.reset), ym("styleSheet", (() => function(mm, xm) {
              let {
                styleSheetRuleCb: Qm,
                mirror: am,
                stylesheetManager: Xm
              } = mm, {
                win: Om,
                mutationQueue: nm
              } = xm;
              if (!Om.CSSStyleSheet || !Om.CSSStyleSheet.prototype) return () => {};
              const gm = Om.CSSStyleSheet.prototype.insertRule;
              Om.CSSStyleSheet.prototype.insertRule = new Proxy(gm, {
                apply: IQ(((mm, xm, Om) => {
                  const [gm] = Om, Ym = mm.apply(xm, Om);
                  Xm.onCssomSheetMutation(xm);
                  const {
                    id: cm,
                    styleId: Km
                  } = qQ(xm, am, Xm.styleMirror);
                  return (cm && -1 !== cm || Km && -1 !== Km) && nm.queueMutation(xm, (() => Qm({
                    id: cm,
                    styleId: Km,
                    adds: [{
                      rule: gm,
                      index: Ym
                    }]
                  }))), Ym
                }), "host")
              }), Om.CSSStyleSheet.prototype.addRule = function(mm, xm) {
                let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.cssRules.length;
                return Om.CSSStyleSheet.prototype.insertRule.apply(this, [`${mm} { ${xm} }`, Qm])
              };
              const Ym = Om.CSSStyleSheet.prototype.deleteRule;
              let cm, Km;
              Om.CSSStyleSheet.prototype.deleteRule = new Proxy(Ym, {
                apply: IQ(((mm, xm, Om) => {
                  const [gm] = Om, Ym = mm.apply(xm, Om);
                  Xm.onCssomSheetMutation(xm);
                  const {
                    id: cm,
                    styleId: Km
                  } = qQ(xm, am, Xm.styleMirror);
                  return (cm && -1 !== cm || Km && -1 !== Km) && nm.queueMutation(xm, (() => Qm({
                    id: cm,
                    styleId: Km,
                    removes: [{
                      index: gm
                    }]
                  }))), Ym
                }), "host")
              }), Om.CSSStyleSheet.prototype.removeRule = function(mm) {
                return Om.CSSStyleSheet.prototype.deleteRule.apply(this, [mm])
              }, Om.CSSStyleSheet.prototype.replace && (cm = Om.CSSStyleSheet.prototype.replace, Om.CSSStyleSheet.prototype.replace = new Proxy(cm, {
                apply: IQ(((mm, xm, Om) => {
                  const [gm] = Om, Ym = mm.apply(xm, Om);
                  try {
                    const mm = null == Ym ? void 0 : Ym.then;
                    if (xm.ownerNode || !Ym || "function" != typeof mm) return Ym;
                    Xm.onCssomSheetMutation(xm);
                    const {
                      id: Om,
                      styleId: cm
                    } = qQ(xm, am, Xm.styleMirror);
                    if (!(Om && -1 !== Om || cm && -1 !== cm)) return Ym;
                    const Km = nm.queuePendingMutation(xm, (() => Qm({
                      id: Om,
                      styleId: cm,
                      replace: gm
                    })), (() => {
                      const mm = yx(xm);
                      null !== mm && Qm({
                        id: Om,
                        styleId: cm,
                        replace: mm
                      })
                    }));
                    try {
                      mm.call(Ym, (() => Km(!0)), (() => Km(!1)))
                    } catch (Qm) {
                      Km(!1)
                    }
                  } catch (Qm) {}
                  return Ym
                }), "host")
              })), Om.CSSStyleSheet.prototype.replaceSync && (Km = Om.CSSStyleSheet.prototype.replaceSync, Om.CSSStyleSheet.prototype.replaceSync = new Proxy(Km, {
                apply: IQ(((mm, xm, Om) => {
                  const [gm] = Om, Ym = mm.apply(xm, Om);
                  Xm.onCssomSheetMutation(xm);
                  const {
                    id: cm,
                    styleId: Km
                  } = qQ(xm, am, Xm.styleMirror);
                  return (cm && -1 !== cm || Km && -1 !== Km) && nm.queueMutation(xm, (() => Qm({
                    id: cm,
                    styleId: Km,
                    replaceSync: gm
                  }))), Ym
                }), "host")
              }));
              const ym = {};
              HQ("CSSGroupingRule") ? ym.CSSGroupingRule = Om.CSSGroupingRule : (HQ("CSSMediaRule") && (ym.CSSMediaRule = Om.CSSMediaRule), HQ("CSSConditionRule") && (ym.CSSConditionRule = Om.CSSConditionRule), HQ("CSSSupportsRule") && (ym.CSSSupportsRule = Om.CSSSupportsRule));
              const em = {};
              return Object.entries(ym).forEach((mm => {
                let [xm, Om] = mm;
                em[xm] = {
                  insertRule: Om.prototype.insertRule,
                  deleteRule: Om.prototype.deleteRule
                }, Om.prototype.insertRule = new Proxy(em[xm].insertRule, {
                  apply: IQ(((mm, xm, Om) => {
                    const [gm] = Om, Ym = mm.apply(xm, Om);
                    Xm.onCssomSheetMutation(xm.parentStyleSheet);
                    const {
                      id: cm,
                      styleId: Km
                    } = qQ(xm.parentStyleSheet, am, Xm.styleMirror);
                    if (xm.parentStyleSheet && (cm && -1 !== cm || Km && -1 !== Km)) {
                      const mm = [...jQ(xm), Ym];
                      nm.queueMutation(xm.parentStyleSheet, (() => Qm({
                        id: cm,
                        styleId: Km,
                        adds: [{
                          rule: gm,
                          index: mm
                        }]
                      })))
                    }
                    return Ym
                  }), "host")
                }), Om.prototype.deleteRule = new Proxy(em[xm].deleteRule, {
                  apply: IQ(((mm, xm, Om) => {
                    const [gm] = Om, Ym = mm.apply(xm, Om);
                    Xm.onCssomSheetMutation(xm.parentStyleSheet);
                    const {
                      id: cm,
                      styleId: Km
                    } = qQ(xm.parentStyleSheet, am, Xm.styleMirror);
                    if (xm.parentStyleSheet && (cm && -1 !== cm || Km && -1 !== Km)) {
                      const mm = [...jQ(xm), gm];
                      nm.queueMutation(xm.parentStyleSheet, (() => Qm({
                        id: cm,
                        styleId: Km,
                        removes: [{
                          index: mm
                        }]
                      })))
                    }
                    return Ym
                  }), "host")
                })
              })), IQ((() => {
                Om.CSSStyleSheet.prototype.insertRule = gm, Om.CSSStyleSheet.prototype.deleteRule = Ym, cm && (Om.CSSStyleSheet.prototype.replace = cm), Km && (Om.CSSStyleSheet.prototype.replaceSync = Km), Object.entries(ym).forEach((mm => {
                  let [xm, Qm] = mm;
                  Qm.prototype.insertRule = em[xm].insertRule, Qm.prototype.deleteRule = em[xm].deleteRule
                }))
              }))
            }(mm, {
              win: Qm,
              mutationQueue: xm
            }))), ym("adoptedStyleSheet", (() => zQ(mm, mm.doc))), ym("styleDeclaration", (() => function(mm, xm) {
              let {
                styleDeclarationCb: Qm,
                mirror: am,
                ignoreCSSAttributes: Xm,
                stylesheetManager: Om
              } = mm, {
                win: nm,
                mutationQueue: gm
              } = xm;
              const Ym = nm.CSSStyleDeclaration.prototype.setProperty;
              nm.CSSStyleDeclaration.prototype.setProperty = new Proxy(Ym, {
                apply: IQ(((mm, xm, nm) => {
                  var Ym;
                  const [cm, Km, ym] = nm, em = mm.apply(xm, nm);
                  if (Xm.has(cm)) return em;
                  const Fm = null === (Ym = xm.parentRule) || void 0 === Ym ? void 0 : Ym.parentStyleSheet;
                  Om.onCssomSheetMutation(Fm);
                  const {
                    id: bm,
                    styleId: Vm
                  } = qQ(Fm, am, Om.styleMirror);
                  if (bm && -1 !== bm || Vm && -1 !== Vm) {
                    const mm = jQ(xm.parentRule);
                    gm.queueMutation(Fm, (() => Qm({
                      id: bm,
                      styleId: Vm,
                      set: {
                        property: cm,
                        value: Km,
                        priority: ym
                      },
                      index: mm
                    })))
                  }
                  return em
                }), "host")
              });
              const cm = nm.CSSStyleDeclaration.prototype.removeProperty;
              return nm.CSSStyleDeclaration.prototype.removeProperty = new Proxy(cm, {
                apply: IQ(((mm, xm, nm) => {
                  var Ym;
                  const [cm] = nm, Km = mm.apply(xm, nm);
                  if (Xm.has(cm)) return Km;
                  const ym = null === (Ym = xm.parentRule) || void 0 === Ym ? void 0 : Ym.parentStyleSheet;
                  Om.onCssomSheetMutation(ym);
                  const {
                    id: em,
                    styleId: Fm
                  } = qQ(ym, am, Om.styleMirror);
                  if (em && -1 !== em || Fm && -1 !== Fm) {
                    const mm = jQ(xm.parentRule);
                    gm.queueMutation(ym, (() => Qm({
                      id: em,
                      styleId: Fm,
                      remove: {
                        property: cm
                      },
                      index: mm
                    })))
                  }
                  return Km
                }), "host")
              }), IQ((() => {
                nm.CSSStyleDeclaration.prototype.setProperty = Ym, nm.CSSStyleDeclaration.prototype.removeProperty = cm
              }))
            }(mm, {
              win: Qm,
              mutationQueue: xm
            }))), mm.collectFonts && ym("font", (() => function(mm) {
              let {
                fontCb: xm,
                doc: Qm
              } = mm;
              const am = Qm.defaultView;
              if (!am) return () => {};
              const Xm = [],
                Om = new WeakMap,
                nm = am.FontFace;
              am.FontFace = function(mm, xm, Qm) {
                const am = new nm(mm, xm, Qm);
                return Om.set(am, {
                  family: mm,
                  buffer: "string" != typeof xm,
                  descriptors: Qm,
                  fontSource: "string" == typeof xm ? xm : JSON.stringify(Array.from(new Uint8Array(xm)))
                }), am
              };
              const gm = Tm(Qm.fonts, "add", (function(mm) {
                return function(Qm) {
                  return setTimeout(IQ((() => {
                    const mm = Om.get(Qm);
                    mm && (xm(mm), Om.delete(Qm))
                  })), 0), mm.apply(this, [Qm])
                }
              }));
              return Xm.push((() => {
                am.FontFace = nm
              })), Xm.push(gm), IQ((() => {
                Xm.forEach((mm => mm()))
              }))
            }(mm)))
          }
          ym("selection", (() => function(mm) {
            const {
              doc: xm,
              mirror: Qm,
              blockClass: am,
              blockSelector: Xm,
              selectionCb: Om
            } = mm;
            let nm = !0;
            const gm = IQ((() => {
              const mm = xm.getSelection();
              if (!mm || nm && (null == mm ? void 0 : mm.isCollapsed)) return;
              nm = mm.isCollapsed || !1;
              const gm = [],
                Ym = mm.rangeCount || 0;
              for (let xm = 0; Ym > xm; xm++) {
                const {
                  startContainer: Om,
                  startOffset: nm,
                  endContainer: Ym,
                  endOffset: cm
                } = mm.getRangeAt(xm);
                PQ(Om, am, Xm, !0) || PQ(Ym, am, Xm, !0) || gm.push({
                  start: Qm.getId(Om),
                  startOffset: nm,
                  end: Qm.getId(Ym),
                  endOffset: cm
                })
              }
              Om({
                iy: gm
              })
            }));
            return gm(), nQ("selectionchange", gm)
          }(mm))), ym("customElement", (() => function(mm) {
            let {
              doc: xm,
              customElementCb: Qm
            } = mm;
            const am = xm.defaultView;
            return am && am.customElements ? Tm(am.customElements, "define", (function(mm) {
              return function(xm, am, Xm) {
                try {
                  Qm({
                    define: {
                      name: xm
                    }
                  })
                } catch (mm) {
                  console.warn(`Custom element callback failed for ${xm}`)
                }
                return mm.apply(this, [xm, am, Xm])
              }
            })) : () => {}
          }(mm)));
          for (const xm of mm.plugins) ym(`plugin:${xm.name}`, (() => xm.observer(xm.callback, Qm, xm.options)))
        } catch (mm) {
          try {
            gm()
          } catch (mm) {}
          throw mm
        }
        return gm
      }

      function RQ(mm) {
        return void 0 !== window[mm]
      }

      function HQ(mm) {
        return Boolean(void 0 !== window[mm] && window[mm].prototype && "insertRule" in window[mm].prototype && "deleteRule" in window[mm].prototype)
      }
      var ma = class {
          constructor(mm) {
            Ox(this, "generateIdFn", void 0), Ox(this, "iframeRemoteIdToLocalIdMap", new WeakMap), Ox(this, "iframeLocalIdToRemoteIdMap", new WeakMap), this.generateIdFn = mm
          }
          getId(mm, xm, Qm, am) {
            if (0 > xm) return xm;
            const Xm = Qm || this.getRemoteIdToLocalIdMap(mm),
              Om = am || this.getLocalIdToRemoteIdMap(mm);
            let nm = Xm.get(xm);
            return void 0 === nm && (nm = this.generateIdFn(), Xm.set(xm, nm), Om.set(nm, xm)), nm
          }
          getIds(mm, xm) {
            const Qm = this.getRemoteIdToLocalIdMap(mm),
              am = this.getLocalIdToRemoteIdMap(mm);
            return xm.map((xm => this.getId(mm, xm, Qm, am)))
          }
          getRemoteId(mm, xm, Qm) {
            var am;
            return "number" != typeof xm || 0 > xm ? xm : null !== (am = (Qm || this.getLocalIdToRemoteIdMap(mm)).get(xm)) && void 0 !== am ? am : -1
          }
          getRemoteIds(mm, xm) {
            const Qm = this.getLocalIdToRemoteIdMap(mm);
            return xm.map((xm => this.getRemoteId(mm, xm, Qm)))
          }
          reset(mm) {
            if (!mm) return this.iframeRemoteIdToLocalIdMap = new WeakMap, void(this.iframeLocalIdToRemoteIdMap = new WeakMap);
            this.iframeRemoteIdToLocalIdMap.delete(mm), this.iframeLocalIdToRemoteIdMap.delete(mm)
          }
          getRemoteIdToLocalIdMap(mm) {
            let xm = this.iframeRemoteIdToLocalIdMap.get(mm);
            return xm || (xm = new Map, this.iframeRemoteIdToLocalIdMap.set(mm, xm)), xm
          }
          getLocalIdToRemoteIdMap(mm) {
            let xm = this.iframeLocalIdToRemoteIdMap.get(mm);
            return xm || (xm = new Map, this.iframeLocalIdToRemoteIdMap.set(mm, xm)), xm
          }
        },
        xa = class {
          constructor(mm) {
            Ox(this, "iframes", new WeakMap), Ox(this, "crossOriginIframeMap", new WeakMap), Ox(this, "crossOriginIframeMirror", new ma(wx)), Ox(this, "crossOriginIframeStyleMirror", void 0), Ox(this, "crossOriginIframeRootIdMap", new WeakMap), Ox(this, "mirror", void 0), Ox(this, "mutationCb", void 0), Ox(this, "wrappedEmit", void 0), Ox(this, "loadListener", void 0), Ox(this, "pageHideListener", void 0), Ox(this, "stylesheetManager", void 0), Ox(this, "recordCrossOriginIframes", void 0), Ox(this, "messageHandler", void 0), Ox(this, "nestedIframeListeners", new Map), Ox(this, "attachedWindows", new WeakMap), Ox(this, "attachedDocuments", new WeakMap), Ox(this, "attachedIframes", new Map), Ox(this, "loadListenerDisposers", new WeakMap), Ox(this, "iframeElementsById", new Map), Ox(this, "pageHideHandlers", new WeakMap), this.mutationCb = mm.mutationCb, this.wrappedEmit = mm.wrappedEmit, this.stylesheetManager = mm.stylesheetManager, this.recordCrossOriginIframes = mm.recordCrossOriginIframes, this.crossOriginIframeStyleMirror = new ma(this.stylesheetManager.styleMirror.generateId.bind(this.stylesheetManager.styleMirror)), this.mirror = mm.mirror, this.messageHandler = this.handleMessage.bind(this), this.recordCrossOriginIframes && window.addEventListener("message", this.messageHandler)
          }
          addIframe(mm) {
            this.iframes.set(mm, !0), mm.contentWindow && this.crossOriginIframeMap.set(mm.contentWindow, mm)
          }
          registerLoadListenerDisposer(mm, xm) {
            let Qm = this.loadListenerDisposers.get(mm);
            Qm || (Qm = new Set, this.loadListenerDisposers.set(mm, Qm)), Qm.add(xm);
            const am = this.mirror.getId(mm); - 1 !== am && this.iframeElementsById.set(am, mm)
          }
          getIframeElementById(mm) {
            var xm, Qm, am;
            return null !== (xm = null !== (Qm = null === (am = this.attachedIframes.get(mm)) || void 0 === am ? void 0 : am.element) && void 0 !== Qm ? Qm : this.iframeElementsById.get(mm)) && void 0 !== xm ? xm : null
          }
          forgetIframeId(mm) {
            this.attachedIframes.delete(mm), this.iframeElementsById.delete(mm)
          }
          disposeLoadListeners(mm) {
            const xm = this.loadListenerDisposers.get(mm);
            xm && (xm.forEach((mm => YQ(mm))), this.loadListenerDisposers.delete(mm))
          }
          removePageHideListener(mm) {
            const xm = this.pageHideHandlers.get(mm);
            xm && (xm.forEach((mm => {
              let {
                win: xm,
                handler: Qm
              } = mm;
              gQ(xm, "pagehide", Qm)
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
          trackIframeContent(mm, xm) {
            const Qm = this.mirror.getId(mm);
            return this.attachedIframes.set(Qm, {
              element: mm,
              content: xm
            }), Qm
          }
          attachIframe(mm, xm) {
            var Qm;
            const am = this.trackIframeContent(mm, xm);
            if (mm.contentDocument) {
              let xm = this.attachedDocuments.get(mm);
              xm || (xm = new Set, this.attachedDocuments.set(mm, xm)), xm.add(mm.contentDocument)
            }
            this.mutationCb({
              adds: [{
                parentId: am,
                nextId: null,
                node: xm
              }],
              removes: [],
              texts: [],
              attributes: [],
              isAttachIframe: !0
            });
            const Xm = mm.contentWindow;
            if (this.recordCrossOriginIframes && Xm && !this.nestedIframeListeners.has(Xm)) {
              const xm = this.handleMessage.bind(this);
              YQ((() => {
                Xm.addEventListener("message", xm), this.nestedIframeListeners.set(Xm, xm);
                let Qm = this.attachedWindows.get(mm);
                Qm || (Qm = new Set, this.attachedWindows.set(mm, Qm)), Qm.add(Xm)
              }))
            }
            YQ((() => {
              const xm = mm.contentWindow;
              if (!xm) return;
              let Qm = this.pageHideHandlers.get(mm);
              if (Qm)
                for (const mm of Qm)
                  if (mm.win === xm) return;
              const am = () => {
                var xm;
                null === (xm = this.pageHideListener) || void 0 === xm || xm.call(this, mm), mm.contentDocument && this.mirror.removeNodeFromMap(mm.contentDocument)
              };
              xm.addEventListener("pagehide", am), Qm || (Qm = new Set, this.pageHideHandlers.set(mm, Qm)), Qm.add({
                win: xm,
                handler: am
              })
            })), null === (Qm = this.loadListener) || void 0 === Qm || Qm.call(this, mm), mm.contentDocument && mm.contentDocument.adoptedStyleSheets && mm.contentDocument.adoptedStyleSheets.length > 0 && this.stylesheetManager.adoptStyleSheets(mm.contentDocument.adoptedStyleSheets, this.mirror.getId(mm.contentDocument))
          }
          handleMessage(mm) {
            const xm = mm;
            if ("rrweb" !== xm.data.type || xm.origin !== xm.data.origin) return;
            if (!mm.source) return;
            const Qm = this.crossOriginIframeMap.get(mm.source);
            if (!Qm) return;
            const am = this.transformCrossOriginEvent(Qm, xm.data.event);
            am && this.wrappedEmit(am, xm.data.isCheckout)
          }
          transformCrossOriginEvent(mm, xm) {
            switch (xm.type) {
              case gm.FullSnapshot: {
                this.crossOriginIframeMirror.reset(mm), this.crossOriginIframeStyleMirror.reset(mm), this.replaceIdOnNode(xm.data.node, mm);
                const Qm = xm.data.node.id;
                return this.crossOriginIframeRootIdMap.set(mm, Qm), this.patchRootIdOnNode(xm.data.node, Qm), this.trackIframeContent(mm, xm.data.node), {
                  timestamp: xm.timestamp,
                  type: gm.IncrementalSnapshot,
                  data: {
                    source: Ym.Mutation,
                    adds: [{
                      parentId: this.mirror.getId(mm),
                      nextId: null,
                      node: xm.data.node
                    }],
                    removes: [],
                    texts: [],
                    attributes: [],
                    isAttachIframe: !0
                  }
                }
              }
              case gm.Meta:
              case gm.Load:
              case gm.DomContentLoaded:
                return !1;
              case gm.Plugin:
                return xm;
              case gm.Custom:
                return this.replaceIds(xm.data.payload, mm, ["id", "parentId", "previousId", "nextId"]), xm;
              case gm.IncrementalSnapshot:
                switch (xm.data.source) {
                  case Ym.Mutation:
                    return xm.data.adds.forEach((xm => {
                      this.replaceIds(xm, mm, ["parentId", "nextId", "previousId"]), this.replaceIdOnNode(xm.node, mm);
                      const Qm = this.crossOriginIframeRootIdMap.get(mm);
                      Qm && this.patchRootIdOnNode(xm.node, Qm)
                    })), xm.data.removes.forEach((xm => {
                      this.replaceIds(xm, mm, ["parentId", "id"])
                    })), xm.data.attributes.forEach((xm => {
                      this.replaceIds(xm, mm, ["id"])
                    })), xm.data.texts.forEach((xm => {
                      this.replaceIds(xm, mm, ["id"])
                    })), xm;
                  case Ym.Drag:
                  case Ym.TouchMove:
                  case Ym.MouseMove:
                    return xm.data.positions.forEach((xm => {
                      this.replaceIds(xm, mm, ["id"])
                    })), xm;
                  case Ym.ViewportResize:
                    return !1;
                  case Ym.MediaInteraction:
                  case Ym.MouseInteraction:
                  case Ym.Scroll:
                  case Ym.CanvasMutation:
                  case Ym.Input:
                    return this.replaceIds(xm.data, mm, ["id"]), xm;
                  case Ym.StyleSheetRule:
                  case Ym.StyleDeclaration:
                    return this.replaceIds(xm.data, mm, ["id"]), this.replaceStyleIds(xm.data, mm, ["styleId"]), xm;
                  case Ym.Font:
                    return xm;
                  case Ym.Selection:
                    return xm.data.iy.forEach((xm => {
                      this.replaceIds(xm, mm, ["start", "end"])
                    })), xm;
                  case Ym.AdoptedStyleSheet:
                    var Qm;
                    return this.replaceIds(xm.data, mm, ["id"]), this.replaceStyleIds(xm.data, mm, ["styleIds"]), null === (Qm = xm.data.styles) || void 0 === Qm || Qm.forEach((xm => {
                      this.replaceStyleIds(xm, mm, ["styleId"])
                    })), xm
                }
            }
            return !1
          }
          replace(mm, xm, Qm, am) {
            for (const Xm of am)(Array.isArray(xm[Xm]) || "number" == typeof xm[Xm]) && (xm[Xm] = Array.isArray(xm[Xm]) ? mm.getIds(Qm, xm[Xm]) : mm.getId(Qm, xm[Xm]));
            return xm
          }
          replaceIds(mm, xm, Qm) {
            return this.replace(this.crossOriginIframeMirror, mm, xm, Qm)
          }
          replaceStyleIds(mm, xm, Qm) {
            return this.replace(this.crossOriginIframeStyleMirror, mm, xm, Qm)
          }
          replaceIdOnNode(mm, xm) {
            this.replaceIds(mm, xm, ["id", "rootId"]), "childNodes" in mm && mm.childNodes.forEach((mm => {
              this.replaceIdOnNode(mm, xm)
            }))
          }
          patchRootIdOnNode(mm, xm) {
            mm.type === Fm.Document || mm.rootId || (mm.rootId = xm), "childNodes" in mm && mm.childNodes.forEach((mm => {
              this.patchRootIdOnNode(mm, xm)
            }))
          }
          removeIframeById(mm) {
            const xm = this.attachedIframes.get(mm),
              Qm = (null == xm ? void 0 : xm.element) || this.iframeElementsById.get(mm) || this.mirror.getNode(mm);
            if (this.iframeElementsById.delete(mm), Qm) {
              const mm = Qm.contentWindow,
                xm = this.attachedWindows.get(Qm);
              xm && (xm.forEach((mm => {
                const xm = this.nestedIframeListeners.get(mm);
                xm && (gQ(mm, "message", xm), this.nestedIframeListeners.delete(mm)), this.crossOriginIframeMap.delete(mm)
              })), this.attachedWindows.delete(Qm)), mm && this.nestedIframeListeners.has(mm) && (gQ(mm, "message", this.nestedIframeListeners.get(mm)), this.nestedIframeListeners.delete(mm)), mm && this.crossOriginIframeMap.delete(mm), this.iframes.delete(Qm), this.disposeLoadListeners(Qm), this.removePageHideListener(Qm);
              const am = this.attachedDocuments.get(Qm);
              am && (am.forEach((mm => {
                YQ((() => this.mirror.removeNodeFromMap(mm)))
              })), YQ((() => MQ(Qm, am))), this.attachedDocuments.delete(Qm))
            }
            xm && this.attachedIframes.delete(mm)
          }
          cleanupDetachedIframes() {
            if (0 === this.attachedIframes.size) return;
            const mm = [];
            this.attachedIframes.forEach(((xm, Qm) => {
              this.mirror.has(Qm) || mm.push(Qm)
            })), mm.forEach((mm => this.removeIframeById(mm)))
          }
          reattachIframes() {
            this.attachedIframes.forEach(((mm, xm) => {
              let {
                content: Qm
              } = mm;
              this.mirror.has(xm) ? this.mutationCb({
                adds: [{
                  parentId: xm,
                  nextId: null,
                  node: Qm
                }],
                removes: [],
                texts: [],
                attributes: [],
                isAttachIframe: !0
              }) : this.attachedIframes.delete(xm)
            }))
          }
          destroy() {
            this.recordCrossOriginIframes && gQ(window, "message", this.messageHandler), this.nestedIframeListeners.forEach(((mm, xm) => {
              gQ(xm, "message", mm)
            })), this.nestedIframeListeners.clear();
            const mm = new Set;
            this.iframeElementsById.forEach((xm => mm.add(xm))), this.attachedIframes.forEach((xm => {
              let {
                element: Qm
              } = xm;
              return mm.add(Qm)
            })), mm.forEach((mm => {
              this.disposeLoadListeners(mm), this.removePageHideListener(mm)
            })), this.crossOriginIframeMirror.reset(), this.crossOriginIframeStyleMirror.reset(), this.attachedIframes.clear(), this.crossOriginIframeMap = new WeakMap, this.iframes = new WeakMap, this.crossOriginIframeRootIdMap = new WeakMap, this.loadListenerDisposers = new WeakMap, this.pageHideHandlers = new WeakMap, this.attachedDocuments = new WeakMap, this.attachedWindows = new WeakMap, this.iframeElementsById = new Map
          }
        },
        Qa = class {
          constructor(mm) {
            Ox(this, "shadowDoms", new WeakSet), Ox(this, "mutationCb", void 0), Ox(this, "scrollCb", void 0), Ox(this, "bypassOptions", void 0), Ox(this, "mirror", void 0), Ox(this, "restoreHandlers", []), this.mutationCb = mm.mutationCb, this.scrollCb = mm.scrollCb, this.bypassOptions = mm.bypassOptions, this.mirror = mm.mirror, this.init()
          }
          init() {
            this.reset(), this.patchAttachShadow(Element, document)
          }
          addShadowRoot(mm, xm) {
            var Qm, Xm;
            if (!Yx(mm)) return;
            if (this.shadowDoms.has(mm)) return;
            this.shadowDoms.add(mm);
            const Om = null !== (Qm = null === (Xm = rm.host(mm)) || void 0 === Xm ? void 0 : Xm.ownerDocument) && void 0 !== Qm ? Qm : xm,
              {
                observer: nm,
                buffer: gm
              } = pQ(am(am({}, this.bypassOptions), {}, {
                doc: Om,
                mutationCb: this.mutationCb,
                mirror: this.mirror,
                shadowDomManager: this
              }), mm);
            this.restoreHandlers.push({
              doc: Om,
              handler() {
                nm.disconnect(), gm.destroy(), gm.releaseCanvasManager();
                const mm = EQ.indexOf(gm); - 1 !== mm && EQ.splice(mm, 1)
              }
            }), this.restoreHandlers.push({
              doc: Om,
              handler: lQ(am(am({}, this.bypassOptions), {}, {
                scrollCb: this.scrollCb,
                doc: mm,
                mirror: this.mirror
              }))
            }), setTimeout((() => {
              mm.adoptedStyleSheets && mm.adoptedStyleSheets.length > 0 && this.bypassOptions.stylesheetManager.adoptStyleSheets(mm.adoptedStyleSheets, this.mirror.getId(rm.host(mm))), this.restoreHandlers.push({
                doc: Om,
                handler: zQ({
                  mirror: this.mirror,
                  stylesheetManager: this.bypassOptions.stylesheetManager
                }, mm)
              })
            }), 0)
          }
          observeAttachShadow(mm) {
            YQ((() => {
              const xm = mm.contentWindow,
                Qm = mm.contentDocument;
              xm && Qm && this.patchAttachShadow(xm.Element, Qm)
            }))
          }
          patchAttachShadow(mm, xm) {
            const Qm = this;
            this.restoreHandlers.push({
              doc: xm,
              handler: Tm(mm.prototype, "attachShadow", (function(mm) {
                return function(am) {
                  const Xm = mm.call(this, am),
                    Om = rm.shadowRoot(this);
                  return Om && rQ(this) && Qm.addShadowRoot(Om, xm), Xm
                }
              }))
            })
          }
          reset() {
            this.restoreHandlers.forEach((mm => {
              let {
                handler: xm
              } = mm;
              try {
                xm()
              } catch (xm) {}
            })), this.restoreHandlers = [], this.shadowDoms = new WeakSet
          }
          resetForDoc(mm) {
            const xm = [];
            for (const Qm of this.restoreHandlers)
              if (Qm.doc === mm) try {
                Qm.handler()
              } catch (mm) {} else xm.push(Qm);
            this.restoreHandlers = xm
          }
        },
        aa = "skip-frame";

      function Xa(mm) {
        if ("object" != typeof mm || null === mm) return !1;
        const {
          x: xm,
          y: Qm,
          width: am,
          height: Xm
        } = mm;
        return Number.isFinite(xm) && Number.isFinite(Qm) && Number.isFinite(am) && Number.isFinite(Xm) && am >= 0 && Xm >= 0
      }
      for (var Oa = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", na = "undefined" == typeof Uint8Array ? [] : new Uint8Array(256), ga = 0; 64 > ga; ga++) na[Oa.charCodeAt(ga)] = ga;
      var Ya = function(mm) {
          var xm, Qm = new Uint8Array(mm),
            am = Qm.length,
            Xm = "";
          for (xm = 0; am > xm; xm += 3) Xm += Oa[Qm[xm] >> 2], Xm += Oa[(3 & Qm[xm]) << 4 | Qm[xm + 1] >> 4], Xm += Oa[(15 & Qm[xm + 1]) << 2 | Qm[xm + 2] >> 6], Xm += Oa[63 & Qm[xm + 2]];
          return am % 3 == 2 ? Xm = Xm.substring(0, Xm.length - 1) + "=" : am % 3 == 1 && (Xm = Xm.substring(0, Xm.length - 2) + "=="), Xm
        },
        va = !1,
        ca = new Map,
        Ka = (mm, xm, Qm) => {
          if (!mm || !Fa(mm, xm) && "object" != typeof mm) return;
          const am = function(mm, xm) {
            let Qm = ca.get(mm);
            return Qm || (Qm = new Map, ca.set(mm, Qm)), Qm.has(xm) || Qm.set(xm, []), Qm.get(xm)
          }(Qm, mm.constructor.name);
          let Xm = am.indexOf(mm);
          return -1 === Xm && (Xm = am.length, am.push(mm)), Xm
        };

      function ya(mm, xm, Qm, am) {
        if (mm instanceof Array) return mm.map((mm => ya(mm, xm, Qm, am)));
        if (null === mm) return mm;
        if (mm instanceof Float32Array || mm instanceof Float64Array || mm instanceof Int32Array || mm instanceof Uint32Array || mm instanceof Uint8Array || mm instanceof Uint16Array || mm instanceof Int16Array || mm instanceof Int8Array || mm instanceof Uint8ClampedArray) return {
          rr_type: mm.constructor.name,
          args: [Object.values(mm)]
        };
        if (mm instanceof ArrayBuffer) return {
          rr_type: mm.constructor.name,
          base64: Ya(mm)
        };
        if (mm instanceof DataView) return {
          rr_type: mm.constructor.name,
          args: [ya(mm.buffer, xm, Qm, am), mm.byteOffset, mm.byteLength]
        };
        if (mm instanceof HTMLImageElement) {
          const xm = mm.constructor.name,
            {
              src: Qm
            } = mm;
          return {
            rr_type: xm,
            src: Qm
          }
        }
        if (mm instanceof HTMLCanvasElement) {
          const xm = "HTMLImageElement";
          let Qm;
          try {
            Qm = mm.toDataURL(am.type, am.quality)
          } catch (mm) {
            throw function(mm) {
              "SecurityError" === (null == mm ? void 0 : mm.name) ? va || (va = !0, console.warn("[replay] canvas capture: skipping a canvas draw because its pixels cannot be read. A cross-origin image or video drawn into it taints it.", mm)): console.warn("[replay] canvas capture: skipping a canvas draw because its pixels cannot be read.", mm)
            }(mm), mm
          }
          return {
            rr_type: xm,
            src: Qm
          }
        }
        return mm instanceof ImageData ? {
          rr_type: mm.constructor.name,
          args: [ya(mm.data, xm, Qm, am), mm.width, mm.height]
        } : Fa(mm, xm) || "object" == typeof mm ? {
          rr_type: mm.constructor.name,
          index: Ka(mm, xm, Qm)
        } : mm
      }
      var ea = (mm, xm, Qm, am) => mm.map((mm => ya(mm, xm, Qm, am))),
        Fa = (mm, xm) => {
          const Qm = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject", "WebGLVertexArrayObjectOES"].filter((mm => "function" == typeof xm[mm]));
          return Boolean(Qm.find((Qm => mm instanceof xm[Qm])))
        },
        ba = ["webgl", "webgl2"];

      function Va(mm) {
        return "nodeType" in mm
      }

      function Da(mm, xm, Qm, Xm) {
        const Om = [];
        try {
          if (Xm) {
            const Xm = function(mm, xm, Qm) {
              const Xm = mm.GPUCanvasContext;
              if ((null == Xm ? void 0 : Xm.prototype) && "function" == typeof Xm.prototype.configure) return Tm(Xm.prototype, "configure", (function(Xm) {
                return function(Om) {
                  const nm = function(mm) {
                    const {
                      canvas: xm
                    } = mm;
                    return xm && "object" == typeof xm ? xm : null
                  }(this);
                  if (!nm || Va(nm) && PQ(nm, xm, Qm, !0)) return Xm.call(this, Om);
                  Va(nm) && !("__context" in nm) && (nm.__context = "webgpu");
                  const gm = function(mm) {
                    const xm = mm.GPUTextureUsage;
                    return xm ? xm.COPY_SRC | xm.RENDER_ATTACHMENT : null
                  }(mm);
                  return Xm.call(this, null !== gm && Om ? am(am({}, Om), {}, {
                    usage: "number" == typeof Om.usage ? Om.usage | gm : gm
                  }) : Om)
                }
              }))
            }(mm, xm, Qm);
            Xm && Om.push(Xm)
          }
          const nm = Tm(mm.HTMLCanvasElement.prototype, "getContext", (function(mm) {
            return function(am) {
              const Om = function(mm) {
                return "experimental-webgl" === mm ? "webgl" : mm
              }(am);
              for (var nm = arguments.length, gm = new Array(nm > 1 ? nm - 1 : 0), Ym = 1; Ym < nm; Ym++) gm[Ym - 1] = arguments[Ym];
              if (!PQ(this, xm, Qm, !0) && ("__context" in this || (this.__context = Om), Xm && ba.includes(Om)))
                if (gm[0] && "object" == typeof gm[0]) {
                  const mm = gm[0];
                  mm.preserveDrawingBuffer || (mm.preserveDrawingBuffer = !0)
                } else gm.splice(0, 1, {
                  preserveDrawingBuffer: !0
                });
              return mm.apply(this, [am, ...gm])
            }
          }));
          Om.push(nm)
        } catch (mm) {
          console.warn("failed to patch HTMLCanvasElement.prototype.getContext")
        }
        return () => {
          Om.forEach((mm => mm()))
        }
      }

      function ua(mm, xm, Qm, am, Xm, Om, nm) {
        const gm = [],
          Ym = Object.getOwnPropertyNames(mm);
        for (const cm of Ym)
          if (!["isContextLost", "canvas", "drawingBufferWidth", "drawingBufferHeight"].includes(cm)) try {
            if ("function" != typeof mm[cm]) continue;
            const Ym = Tm(mm, cm, (function(mm) {
              return function() {
                for (var gm = arguments.length, Ym = new Array(gm), Km = 0; Km < gm; Km++) Ym[Km] = arguments[Km];
                const ym = mm.apply(this, Ym);
                if (Ka(ym, Om, this), this.canvas && "tagName" in this.canvas && !PQ(this.canvas, am, Xm, !0)) {
                  let am;
                  try {
                    am = ea(Ym, Om, this, nm)
                  } catch (mm) {}
                  am && Qm(this.canvas, {
                    type: xm,
                    property: cm,
                    args: am
                  })
                }
                return ym
              }
            }));
            gm.push(Ym)
          } catch (Om) {
            const nm = eQ(mm, cm, {
              set(mm) {
                this.canvas && "tagName" in this.canvas && !PQ(this.canvas, am, Xm, !0) && Qm(this.canvas, {
                  type: xm,
                  property: cm,
                  args: [mm],
                  setter: !0
                })
              }
            });
            gm.push(nm)
          }
        return gm
      }
      var Pa = '(function() {\n\t//#region ../../../../../../setup-pnpm/node_modules/.bin/store/v11/links/@/base64-arraybuffer/1.0.2/f63fa6b5c318cf1c9f6bdd1d4292ad2f15f76f2ec78475025a2d44070e896fe9/node_modules/base64-arraybuffer/dist/base64-arraybuffer.es5.js\n\tvar chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";\n\tvar lookup = typeof Uint8Array === "undefined" ? [] : /* @__PURE__ */ new Uint8Array(256);\n\tfor (var i = 0; i < chars.length; i++) lookup[chars.charCodeAt(i)] = i;\n\tvar encode = function(arraybuffer) {\n\t\tvar bytes = new Uint8Array(arraybuffer), i, len = bytes.length, base64 = "";\n\t\tfor (i = 0; i < len; i += 3) {\n\t\t\tbase64 += chars[bytes[i] >> 2];\n\t\t\tbase64 += chars[(bytes[i] & 3) << 4 | bytes[i + 1] >> 4];\n\t\t\tbase64 += chars[(bytes[i + 1] & 15) << 2 | bytes[i + 2] >> 6];\n\t\t\tbase64 += chars[bytes[i + 2] & 63];\n\t\t}\n\t\tif (len % 3 === 2) base64 = base64.substring(0, base64.length - 1) + "=";\n\t\telse if (len % 3 === 1) base64 = base64.substring(0, base64.length - 2) + "==";\n\t\treturn base64;\n\t};\n\t//#endregion\n\t//#region ../rrweb/src/record/workers/image-bitmap-data-url-worker.ts\n\tconst lastFingerprintMap = /* @__PURE__ */ new Map();\n\tconst transparentFingerprintMap = /* @__PURE__ */ new Map();\n\tconst lastSentAtMap = /* @__PURE__ */ new Map();\n\tconst PROVIDER_KEYFRAME_INTERVAL_MS = 3e4;\n\tfunction hashPixels(data) {\n\t\tconst view = new Uint32Array(data.buffer, data.byteOffset, data.byteLength >>> 2);\n\t\tlet primaryHash = 2166136261;\n\t\tlet secondaryHash = 2654435769;\n\t\tfor (let i = 0; i < view.length; i++) {\n\t\t\tprimaryHash ^= view[i];\n\t\t\tprimaryHash = Math.imul(primaryHash, 16777619);\n\t\t\tsecondaryHash ^= view[i];\n\t\t\tsecondaryHash = Math.imul(secondaryHash, 2246822507);\n\t\t}\n\t\treturn `${(primaryHash >>> 0).toString(16)}:${(secondaryHash >>> 0).toString(16)}`;\n\t}\n\tfunction frameFingerprint(width, height, data) {\n\t\treturn `${width}x${height}:${hashPixels(data)}`;\n\t}\n\tfunction transparentFingerprint(width, height) {\n\t\tconst pixelCount = width * height;\n\t\tlet hash = transparentFingerprintMap.get(pixelCount);\n\t\tif (hash === void 0) {\n\t\t\thash = hashPixels(new Uint8ClampedArray(pixelCount * 4));\n\t\t\ttransparentFingerprintMap.set(pixelCount, hash);\n\t\t}\n\t\treturn `${width}x${height}:${hash}`;\n\t}\n\tconst worker = self;\n\tlet reusableCanvas = null;\n\tlet reusableCtx = null;\n\tworker.onmessage = async function(e) {\n\t\tif ("resetFrameDedup" in e.data) {\n\t\t\tlastFingerprintMap.clear();\n\t\t\treturn;\n\t\t}\n\t\tif ("OffscreenCanvas" in globalThis) {\n\t\t\tconst { id, bitmap, width, height, displayWidth, displayHeight, dataURLOptions, maskRegions } = e.data;\n\t\t\ttry {\n\t\t\t\tif (!reusableCanvas || reusableCanvas.width !== width || reusableCanvas.height !== height) {\n\t\t\t\t\treusableCanvas = new OffscreenCanvas(width, height);\n\t\t\t\t\treusableCtx = reusableCanvas.getContext("2d", { willReadFrequently: true });\n\t\t\t\t}\n\t\t\t\tconst ctx = reusableCtx;\n\t\t\t\tctx.clearRect(0, 0, width, height);\n\t\t\t\tctx.drawImage(bitmap, 0, 0);\n\t\t\t\tbitmap.close();\n\t\t\t\tif (maskRegions) {\n\t\t\t\t\tctx.fillStyle = "black";\n\t\t\t\t\tfor (const region of maskRegions) ctx.fillRect(region.x, region.y, region.width, region.height);\n\t\t\t\t}\n\t\t\t\tconst fingerprint = frameFingerprint(width, height, ctx.getImageData(0, 0, width, height).data);\n\t\t\t\tif (fingerprint === (lastFingerprintMap.get(id) ?? transparentFingerprint(width, height))) {\n\t\t\t\t\tconst lastSentAt = lastSentAtMap.get(id);\n\t\t\t\t\tif (!(maskRegions !== void 0 && lastSentAt !== void 0 && Date.now() - lastSentAt >= PROVIDER_KEYFRAME_INTERVAL_MS)) return worker.postMessage({ id });\n\t\t\t\t}\n\t\t\t\tconst blob = await reusableCanvas.convertToBlob(dataURLOptions);\n\t\t\t\tconst arrayBuffer = await blob.arrayBuffer();\n\t\t\t\tworker.postMessage({\n\t\t\t\t\tid,\n\t\t\t\t\ttype: blob.type,\n\t\t\t\t\tbase64: encode(arrayBuffer),\n\t\t\t\t\tdisplayWidth,\n\t\t\t\t\tdisplayHeight\n\t\t\t\t});\n\t\t\t\tlastFingerprintMap.set(id, fingerprint);\n\t\t\t\tlastSentAtMap.set(id, Date.now());\n\t\t\t} catch {\n\t\t\t\tworker.postMessage({ id });\n\t\t\t}\n\t\t} else {\n\t\t\te.data.bitmap.close();\n\t\t\treturn worker.postMessage({ id: e.data.id });\n\t\t}\n\t};\n\t//#endregion\n})();\n',
        ta = "undefined" != typeof self && self.Blob && new Blob(["(self.URL || self.webkitURL).revokeObjectURL(self.location.href);", Pa], {
          type: "text/javascript;charset=utf-8"
        });

      function Ja(mm) {
        let xm;
        try {
          if (xm = ta && (self.URL || self.webkitURL).createObjectURL(ta), !xm) throw "";
          const Qm = new Worker(xm, {
            name: null == mm ? void 0 : mm.name
          });
          return Qm.addEventListener("error", (() => {
            (self.URL || self.webkitURL).revokeObjectURL(xm)
          })), Qm
        } catch (xm) {
          return new Worker("data:text/javascript;charset=utf-8," + encodeURIComponent(Pa), {
            name: null == mm ? void 0 : mm.name
          })
        }
      }
      var Aa = "A page CSP that omits blob: from worker-src or script-src blocks it";

      function Za(mm) {
        for (var xm = arguments.length, Qm = new Array(xm > 1 ? xm - 1 : 0), am = 1; am < xm; am++) Qm[am - 1] = arguments[am];
        console.warn(`[replay] canvas capture: ${mm}`, ...Qm)
      }
      var ka, oa, Sa, Ta = class {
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
            Ox(this, "pendingCanvasMutations", new Map), Ox(this, "rafStamps", {
              latestId: 0,
              invokeId: null
            }), Ox(this, "mirror", void 0), Ox(this, "mutationCb", void 0), Ox(this, "resetObservers", void 0), Ox(this, "frozen", !1), Ox(this, "locked", !1), Ox(this, "rafIdTimestamp", null), Ox(this, "rafIdFlush", null), Ox(this, "refCount", 0), Ox(this, "torndown", !1), Ox(this, "resetFrameDedup", null), Ox(this, "processMutation", ((mm, xm) => {
              (this.rafStamps.invokeId && this.rafStamps.latestId !== this.rafStamps.invokeId || !this.rafStamps.invokeId) && (this.rafStamps.invokeId = this.rafStamps.latestId), this.pendingCanvasMutations.has(mm) || this.pendingCanvasMutations.set(mm, []), this.pendingCanvasMutations.get(mm).push(xm)
            }));
            const {
              sampling: xm = "all",
              win: Qm,
              blockClass: am,
              blockSelector: Xm,
              recordCanvas: Om,
              dataURLOptions: nm,
              resolutionScale: gm,
              canvasMasking: Ym
            } = mm;
            this.mutationCb = mm.mutationCb, this.mirror = mm.mirror, Om && "all" === xm && this.initCanvasMutationObserver(Qm, am, Xm, nm), Om && "number" == typeof xm && this.initCanvasFPSObserver(xm, Qm, am, Xm, {
              dataURLOptions: nm,
              resolutionScale: gm,
              canvasMasking: Ym
            })
          }
          initCanvasFPSObserver(mm, xm, Qm, am, Xm) {
            var nm = this;
            if (!("OffscreenCanvas" in xm)) return void Za("disabled because this browser does not support OffscreenCanvas");
            const gm = "number" == typeof Xm.resolutionScale && Number.isFinite(Xm.resolutionScale) ? Math.min(1, Math.max(.1, Xm.resolutionScale)) : 1,
              Ym = Da(xm, Qm, am, !0),
              cm = new Map;
            let Km;
            try {
              Km = new Ja
            } catch (mm) {
              return Za(`disabled because the encode worker did not start. ${Aa}`, mm), void Ym()
            }
            let em = !1;
            Km.onerror = mm => {
              var xm;
              em = !0, Za(`stopped because the encode worker failed. ${Aa}`, mm), cancelAnimationFrame(Dm), null === (xm = Km.terminate) || void 0 === xm || xm.call(Km), this.resetFrameDedup = null
            }, this.resetFrameDedup = () => {
              Km.postMessage({
                resetFrameDedup: !0
              })
            }, Km.onmessage = mm => {
              const {
                id: xm
              } = mm.data;
              if (cm.set(xm, !1), !("base64" in mm.data)) return;
              const {
                base64: Qm,
                type: am,
                displayWidth: Xm,
                displayHeight: Om
              } = mm.data;
              this.mutationCb({
                id: xm,
                type: ym["2D"],
                commands: [{
                  property: "clearRect",
                  args: [0, 0, Xm, Om]
                }, {
                  property: "drawImage",
                  args: [{
                    rr_type: "ImageBitmap",
                    args: [{
                      rr_type: "Blob",
                      data: [{
                        rr_type: "ArrayBuffer",
                        base64: Qm
                      }],
                      type: am
                    }]
                  }, 0, 0, Xm, Om]
                }],
                displayWidth: Xm,
                displayHeight: Om
              })
            };
            let Fm = !1,
              bm = !1;
            const Vm = 1e3 / mm;
            let Dm, um = 0;
            const Pm = mm => {
              var Ym;
              em || (um && Vm > mm - um || (um = mm, (() => {
                const mm = [],
                  Xm = xm => {
                    try {
                      xm.querySelectorAll("canvas").forEach((xm => {
                        PQ(xm, Qm, am, !0) || mm.push(xm)
                      })), xm.querySelectorAll("*").forEach((mm => {
                        mm.shadowRoot && Xm(mm.shadowRoot)
                      }))
                    } catch (mm) {}
                  };
                return Xm(xm.document), mm
              })().forEach((Ym = Om((function*(mm) {
                const xm = nm.mirror.getId(mm);
                if (-1 !== xm && !cm.get(xm) && 0 !== mm.width && 0 !== mm.height) {
                  cm.set(xm, !0);
                  try {
                    if (["webgl", "webgl2"].includes(mm.__context)) {
                      var Qm, am;
                      const Xm = mm.getContext(mm.__context);
                      if (null == Xm || null === (Qm = Xm.isContextLost) || void 0 === Qm ? void 0 : Qm.call(Xm)) return void cm.set(xm, !1);
                      !1 === (null == Xm || null === (am = Xm.getContextAttributes()) || void 0 === am ? void 0 : am.preserveDrawingBuffer) && Xm.clear(Xm.COLOR_BUFFER_BIT)
                    }
                    const Om = mm.clientWidth || mm.width,
                      nm = mm.clientHeight || mm.height,
                      Ym = Math.max(1, Math.round(Om * gm)),
                      ym = Math.max(1, Math.round(nm * gm)),
                      em = function(mm, xm, Qm, am, Xm, Om) {
                        if (!mm || "function" != typeof mm.regionsFn) return;
                        let nm;
                        try {
                          nm = mm.regionsFn(xm)
                        } catch (mm) {
                          return aa
                        }
                        if (void 0 === nm) return;
                        if (!Array.isArray(nm) || !nm.every(Xa)) return aa;
                        const gm = Qm / Xm,
                          Ym = am / Om;
                        return nm.filter((mm => mm.width > 0 && mm.height > 0)).map((mm => {
                          const xm = Math.floor(mm.x * gm),
                            Qm = Math.floor(mm.y * Ym);
                          return {
                            x: xm,
                            y: Qm,
                            width: Math.ceil((mm.x + mm.width) * gm) - xm,
                            height: Math.ceil((mm.y + mm.height) * Ym) - Qm
                          }
                        }))
                      }(Xm.canvasMasking, mm, Ym, ym, Om, nm);
                    if ("skip-frame" === em) return Fm || (Fm = !0, Za("dropped a frame because the mask provider did not return valid regions. A provider that always fails records no canvas frames at all")), void cm.set(xm, !1);
                    const bm = yield createImageBitmap(mm, 1 > gm ? {
                      resizeWidth: Ym,
                      resizeHeight: ym,
                      resizeQuality: "medium"
                    } : {
                      resizeWidth: Ym,
                      resizeHeight: ym
                    });
                    Km.postMessage({
                      id: xm,
                      bitmap: bm,
                      width: Ym,
                      height: ym,
                      displayWidth: Om,
                      displayHeight: nm,
                      dataURLOptions: Xm.dataURLOptions,
                      maskRegions: em
                    }, [bm])
                  } catch (mm) {
                    bm || (bm = !0, Za("dropped a frame because the snapshot failed. A canvas that fails every frame records no canvas frames at all", mm)), cm.set(xm, !1)
                  }
                }
              })), function(mm) {
                return Ym.apply(this, arguments)
              }))), Dm = requestAnimationFrame(Pm))
            };
            Dm = requestAnimationFrame(Pm), this.resetObservers = () => {
              var mm;
              Ym(), cancelAnimationFrame(Dm), null === (mm = Km.terminate) || void 0 === mm || mm.call(Km), this.resetFrameDedup = null
            }
          }
          initCanvasMutationObserver(mm, xm, Qm, am) {
            this.startRAFTimestamping(), this.startPendingCanvasMutationFlusher();
            const Xm = Da(mm, xm, Qm, !1),
              Om = function(mm, xm, Qm, am, Xm) {
                const Om = [],
                  nm = Object.getOwnPropertyNames(xm.CanvasRenderingContext2D.prototype);
                for (const gm of nm) try {
                  if ("function" != typeof xm.CanvasRenderingContext2D.prototype[gm]) continue;
                  const nm = Tm(xm.CanvasRenderingContext2D.prototype, gm, (function(Om) {
                    return function() {
                      for (var nm = arguments.length, Ym = new Array(nm), cm = 0; cm < nm; cm++) Ym[cm] = arguments[cm];
                      return PQ(this.canvas, Qm, am, !0) || setTimeout((() => {
                        let Qm;
                        try {
                          Qm = ea(Ym, xm, this, Xm)
                        } catch (mm) {
                          return
                        }
                        mm(this.canvas, {
                          type: ym["2D"],
                          property: gm,
                          args: Qm
                        })
                      }), 0), Om.apply(this, Ym)
                    }
                  }));
                  Om.push(nm)
                } catch (Xm) {
                  const nm = eQ(xm.CanvasRenderingContext2D.prototype, gm, {
                    set(xm) {
                      PQ(this.canvas, Qm, am, !0) || mm(this.canvas, {
                        type: ym["2D"],
                        property: gm,
                        args: [xm],
                        setter: !0
                      })
                    }
                  });
                  Om.push(nm)
                }
                return () => {
                  Om.forEach((mm => mm()))
                }
              }(this.processMutation.bind(this), mm, xm, Qm, am),
              nm = function(mm, xm, Qm, am, Xm) {
                const Om = [];
                return void 0 !== xm.WebGLRenderingContext && Om.push(...ua(xm.WebGLRenderingContext.prototype, ym.WebGL, mm, Qm, am, xm, Xm)), void 0 !== xm.WebGL2RenderingContext && Om.push(...ua(xm.WebGL2RenderingContext.prototype, ym.WebGL2, mm, Qm, am, xm, Xm)), () => {
                  Om.forEach((mm => mm()))
                }
              }(this.processMutation.bind(this), mm, xm, Qm, am);
            this.resetObservers = () => {
              Xm(), Om(), nm()
            }
          }
          startPendingCanvasMutationFlusher() {
            this.rafIdFlush = requestAnimationFrame((() => this.flushPendingCanvasMutations()))
          }
          startRAFTimestamping() {
            const mm = xm => {
              this.rafStamps.latestId = xm, this.rafIdTimestamp = requestAnimationFrame(mm)
            };
            this.rafIdTimestamp = requestAnimationFrame(mm)
          }
          flushPendingCanvasMutations() {
            this.pendingCanvasMutations.forEach(((mm, xm) => {
              const Qm = this.mirror.getId(xm);
              this.flushPendingCanvasMutationFor(xm, Qm)
            })), this.rafIdFlush = requestAnimationFrame((() => this.flushPendingCanvasMutations()))
          }
          flushPendingCanvasMutationFor(mm, xm) {
            if (this.frozen || this.locked) return;
            const Qm = this.pendingCanvasMutations.get(mm);
            if (!Qm || -1 === xm) return;
            const am = Qm.map((mm => function(mm, xm) {
                if (null == mm) return {};
                var Qm, am, Xm = function(mm, xm) {
                  if (null == mm) return {};
                  var Qm = {};
                  for (var am in mm)
                    if ({}.hasOwnProperty.call(mm, am)) {
                      if (xm.includes(am)) continue;
                      Qm[am] = mm[am]
                    } return Qm
                }(mm, xm);
                if (Object.getOwnPropertySymbols) {
                  var Om = Object.getOwnPropertySymbols(mm);
                  for (am = 0; Om.length > am; am++) xm.includes(Qm = Om[am]) || {}.propertyIsEnumerable.call(mm, Qm) && (Xm[Qm] = mm[Qm])
                }
                return Xm
              }(mm, nm))),
              {
                type: Xm
              } = Qm[0];
            this.mutationCb({
              id: xm,
              type: Xm,
              commands: am
            }), this.pendingCanvasMutations.delete(mm)
          }
        },
        ra = class {
          constructor(mm) {
            var xm;
            Ox(this, "trackedLinkElements", new WeakSet), Ox(this, "pendingDeferredSheets", new Set), Ox(this, "mutationCb", void 0), Ox(this, "adoptedStyleSheetCb", void 0), Ox(this, "maskAllElementAttributes", void 0), Ox(this, "maskAttributeFn", void 0), Ox(this, "styleMirror", new SQ), this.mutationCb = mm.mutationCb, this.adoptedStyleSheetCb = mm.adoptedStyleSheetCb, this.maskAllElementAttributes = null !== (xm = mm.maskAllElementAttributes) && void 0 !== xm && xm, this.maskAttributeFn = mm.maskAttributeFn
          }
          attachLinkElement(mm, xm) {
            "_cssText" in xm.attributes && this.mutationCb({
              adds: [],
              removes: [],
              texts: [],
              attributes: [{
                id: xm.id,
                attributes: xm.attributes
              }]
            }), this.trackLinkElement(mm)
          }
          beginDeferredLinkInlining(mm, xm) {
            if (-1 === xm || !mm.isConnected) return null;
            let Qm = null,
              am = null;
            try {
              am = mm.sheet, am && (Qm = function(mm) {
                const xm = [];
                let Qm = !1,
                  am = null;
                const Xm = new Map;

                function Om(mm) {
                  const Xm = xm.pop();
                  if ("group" === Xm.kind) {
                    if (null === mm) {
                      for (; xm.length > 0 && "group" === xm[xm.length - 1].kind;) xm.pop();
                      return void Om(null)
                    }
                    const Qm = xm[xm.length - 1];
                    return Qm.parts.push(mm), void(Qm.index += 1)
                  }
                  if (!Xm.importRule) return Qm = !0, void(am = mm);
                  nm(xm[xm.length - 1], Xm.importRule, mm)
                }

                function nm(mm, xm, Qm) {
                  try {
                    let Xm;
                    try {
                      Xm = Qm || cx(xm)
                    } catch (mm) {
                      Xm = xm.cssText
                    }
                    try {
                      var am;
                      Xm && (null === (am = xm.styleSheet) || void 0 === am ? void 0 : am.href) && (Xm = sx(Xm, xm.styleSheet.href))
                    } catch (mm) {}
                    Xm && mm.parts.push(Xm), mm.index += 1
                  } catch (mm) {
                    Om(null)
                  }
                }

                function gm(mm) {
                  const Qm = mm.rules[mm.index];
                  if ("sheet" === mm.kind && bx(Qm)) {
                    const am = Xm.get(Qm);
                    return null === am ? (mm.parts.push(Qm.cssText), void(mm.index += 1)) : am ? void xm.push({
                      kind: "sheet",
                      sheet: am.sheet,
                      rules: am.rules,
                      sheetHref: am.sheetHref,
                      index: 0,
                      parts: [],
                      importRule: Qm
                    }) : void nm(mm, Qm, null)
                  }
                  if (function(mm, Qm) {
                      try {
                        const am = function(mm) {
                          const xm = mm;
                          if (!xm.cssRules || 0 === xm.cssRules.length) return null;
                          if (xm.media && "string" == typeof xm.media.mediaText) return `@media ${xm.media.mediaText} {`;
                          if (Vx(mm)) {
                            if ("number" == typeof xm.type && 1 !== xm.type) return null;
                            const Qm = xm.style ? xm.style.cssText : "";
                            return `${mm.selectorText} {${Qm?" "+Qm:""}`
                          }
                          if ("containerName" in xm) return "string" != typeof xm.containerQuery || xm.containerName && !Dx.test(xm.containerName) ? null : `@container ${xm.containerName?`${xm.containerName} `:""}${xm.containerQuery} {`;
                          if ("string" == typeof xm.conditionText) {
                            let am = "";
                            try {
                              var Qm;
                              am = (null === (Qm = mm.constructor) || void 0 === Qm ? void 0 : Qm.name) || ""
                            } catch (mm) {
                              return null
                            }
                            return "" === am || "Object" === am || "CSSSupportsRule" === am ? `@supports ${xm.conditionText} {` : null
                          }
                          return "string" == typeof xm.name ? "keyText" in xm.cssRules[0] ? Dx.test(xm.name) ? `@keyframes ${xm.name} {` : null : "" === xm.name ? "@layer {" : ux.test(xm.name) ? `@layer ${xm.name} {` : null : null
                        }(mm);
                        if (null === am) return !1;
                        const Xm = Qm.sheetHref;
                        return xm.push({
                          kind: "group",
                          rules: Array.from(mm.cssRules),
                          sheetHref: Xm,
                          index: 0,
                          parts: [],
                          prelude: Xm ? sx(am, Xm) : am,
                          fixColons: "sheet" === Qm.kind && Vx(mm) && mm.selectorText.includes(":")
                        }), !0
                      } catch (mm) {
                        return !1
                      }
                    }(Qm, mm)) return;
                  let am = Qm.cssText;
                  "sheet" === mm.kind && Vx(Qm) && Qm.selectorText.includes(":") && (am = Fx(am)), mm.parts.push(mm.sheetHref ? sx(am, mm.sheetHref) : am), mm.index += 1
                }
                return function(mm) {
                  try {
                    const Qm = mm.rules || mm.cssRules;
                    if (!Qm) return !1;
                    Cm(Qm);
                    let am = mm.href;
                    !am && mm.ownerNode && (am = mm.ownerNode.baseURI);
                    const Om = Array.from(Qm);
                    return xm.push({
                        kind: "sheet",
                        sheet: mm,
                        rules: Om,
                        sheetHref: am,
                        index: 0,
                        parts: [],
                        importRule: null
                      }),
                      function(mm, xm) {
                        const Qm = [{
                          sheet: xm,
                          rules: mm,
                          index: 0
                        }];
                        for (; Qm.length > 0;) {
                          const xm = Qm[Qm.length - 1];
                          if (xm.index >= xm.rules.length) {
                            Qm.pop();
                            continue
                          }
                          const am = xm.rules[xm.index];
                          if (xm.index += 1, !bx(am) || Xm.has(am)) continue;
                          let Om = null;
                          try {
                            Om = am.styleSheet
                          } catch (mm) {
                            Xm.set(am, null);
                            continue
                          }
                          if (Om && !Qm.some((mm => mm.sheet === Om))) try {
                            const mm = Om.rules || Om.cssRules;
                            if (!mm) continue;
                            Cm(mm);
                            let xm = Om.href;
                            !xm && Om.ownerNode && (xm = Om.ownerNode.baseURI);
                            const nm = Array.from(mm);
                            Xm.set(am, {
                              sheet: Om,
                              rules: nm,
                              sheetHref: xm
                            }), Qm.push({
                              sheet: Om,
                              rules: nm,
                              index: 0
                            })
                          } catch (mm) {}
                        }
                      }(Om, mm), !0
                  } catch (mm) {
                    return !1
                  }
                }(mm) || (Qm = !0), {
                  advance(mm) {
                    if (Qm) return !0;
                    const Xm = dm();
                    let nm = mm > 0 ? mm : 1;
                    try {
                      for (; !Qm && nm > 0;) {
                        const Qm = xm[xm.length - 1];
                        if (Qm.index >= Qm.rules.length) {
                          let xm = null;
                          try {
                            if ("group" === Qm.kind) {
                              const mm = Qm.prelude + Qm.parts.join("") + "}";
                              xm = Qm.fixColons ? Fx(mm) : mm
                            } else xm = vx(Qm.parts.join(""))
                          } catch (mm) {}
                          Om(xm)
                        } else {
                          nm -= 1;
                          try {
                            gm(Qm)
                          } catch (mm) {
                            Om(null)
                          }
                        }
                      }
                    } catch (mm) {
                      Qm = !0, am = null
                    } finally {
                      Hm(dm() - Xm)
                    }
                    return Qm
                  },
                  text: () => Qm ? am : null,
                  remainingRules() {
                    if (Qm) return 0;
                    let mm = 0;
                    for (const Qm of xm) mm += Qm.rules.length - Qm.index;
                    return mm
                  }
                }
              }(am))
            } catch (mm) {}
            if (!Qm || !am) return Qx(), null;
            const Xm = Qm;
            let Om = !1;
            const nm = {
              sheet: am,
              invalidate() {
                Om = !0
              }
            };
            this.pendingDeferredSheets.add(nm);
            let gm = !1;
            return {
              advance: Qm => {
                if (gm) return !0;
                const Ym = dm(),
                  cm = hm();
                let Km = !0;
                try {
                  if (Om) return gm = !0, Qx(), !0;
                  if (!Xm.advance(Qm)) return Km = !1, !1;
                  gm = !0;
                  const nm = Xm.text();
                  if (!mm.isConnected) return !0;
                  let Ym = null;
                  try {
                    Ym = mm.sheet
                  } catch (mm) {}
                  return Ym !== am ? (Qx(), !0) : nm ? (this.emitCssTextMutation(mm, xm, nm), !0) : (Qx(), !0)
                } finally {
                  Km && this.pendingDeferredSheets.delete(nm), Um(ym = dm() - Ym, null != (em = cm) ? em : sm) || (jm.totalMs += ym, ym > jm.slowestSliceMs && (jm.slowestSliceMs = ym))
                }
                var ym, em
              },
              remainingRules: () => Xm.remainingRules(),
              discard: () => {
                this.pendingDeferredSheets.delete(nm)
              }
            }
          }
          onCssomSheetMutation(mm) {
            if (mm && 0 !== this.pendingDeferredSheets.size)
              for (const xm of this.pendingDeferredSheets) xm.sheet === mm && (this.pendingDeferredSheets.delete(xm), xm.invalidate())
          }
          inlineDeferredLinkElement(mm, xm) {
            var Qm;
            null === (Qm = this.beginDeferredLinkInlining(mm, xm)) || void 0 === Qm || Qm.advance(1 / 0)
          }
          emitCssTextMutation(mm, xm, Qm) {
            this.mutationCb({
              adds: [],
              removes: [],
              texts: [],
              attributes: [{
                id: xm,
                attributes: {
                  _cssText: Zx({
                    element: mm,
                    name: "_cssText",
                    value: Qm,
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
          adoptStyleSheets(mm, xm) {
            if (0 === mm.length) return;
            const Qm = {
                id: xm,
                styleIds: []
              },
              am = [];
            for (const Xm of mm) {
              let mm;
              if (this.styleMirror.has(Xm)) mm = this.styleMirror.getId(Xm);
              else {
                const xm = this.styleMirror.add(Xm);
                mm = xm;
                const Qm = dm();
                try {
                  Rm((() => {
                    try {
                      const mm = Xm.rules || Xm.cssRules;
                      mm && Cm(mm)
                    } catch (mm) {}
                    am.push({
                      styleId: xm,
                      rules: Array.from(Xm.rules || CSSRule, ((mm, xm) => ({
                        rule: ex(mm, Xm.href),
                        index: xm
                      })))
                    })
                  }))
                } finally {
                  Hm(dm() - Qm)
                }
              }
              Qm.styleIds.push(mm)
            }
            am.length > 0 && (Qm.styles = am), this.adoptedStyleSheetCb(Qm)
          }
          reset() {
            this.styleMirror.reset(), this.trackedLinkElements = new WeakSet, this.pendingDeferredSheets.clear(), Rx.forEach((mm => mm.abort())), Rx.clear()
          }
          trackStylesheetInLinkElement(mm) {}
        },
        da = class {
          constructor() {
            Ox(this, "nodeMap", new WeakMap), Ox(this, "active", !1)
          }
          inOtherBuffer(mm, xm) {
            const Qm = this.nodeMap.get(mm);
            return Qm && Array.from(Qm).some((mm => mm !== xm))
          }
          add(mm, xm) {
            this.active || (this.active = !0, requestAnimationFrame((() => {
              this.nodeMap = new WeakMap, this.active = !1
            }))), this.nodeMap.set(mm, (this.nodeMap.get(mm) || new Set).add(xm))
          }
          destroy() {}
        },
        sa = !1;
      try {
        if (2 !== Array.from([1], (mm => 2 * mm))[0]) {
          var Ga;
          const mm = document.createElement("iframe");
          document.body.appendChild(mm), Array.from = (null === (Ga = mm.contentWindow) || void 0 === Ga ? void 0 : Ga.Array.from) || Array.from, document.body.removeChild(mm)
        }
      } catch (mm) {
        console.debug("Unable to override Array.from", mm)
      }
      var fa = new Px,
        ha = new Set([Ym.Mutation, Ym.MediaInteraction, Ym.StyleSheetRule, Ym.CanvasMutation, Ym.Font, Ym.Log, Ym.StyleDeclaration, Ym.AdoptedStyleSheet]);

      function Ua(mm) {
        const xm = window;
        if ("function" == typeof xm.requestIdleCallback) {
          const Qm = xm.requestIdleCallback(mm, {
            timeout: 2e3
          });
          return {
            cancel() {
              var mm;
              return null === (mm = xm.cancelIdleCallback) || void 0 === mm ? void 0 : mm.call(xm, Qm)
            }
          }
        }
        const Qm = setTimeout(mm, 250);
        return {
          cancel: () => clearTimeout(Qm)
        }
      }

      function Na() {
        let mm, xm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          Qm = !1,
          Xm = !1;
        const {
          emit: Om,
          checkoutEveryNms: nm,
          checkoutEveryNth: cm,
          blockClass: Km = "rr-block",
          blockSelector: ym = null,
          ignoreClass: em = "rr-ignore",
          ignoreSelector: Fm = null,
          maskTextClass: bm = "rr-mask",
          maskTextSelector: Vm = null,
          inlineStylesheet: Dm = !0,
          inlineStylesheetBudgetRules: um,
          maskAllInputs: Pm,
          maskInputOptions: tm,
          slimDOMOptions: Jm,
          maskInputFn: Am,
          maskTextFn: Zm,
          maskAllElementAttributes: km = !1,
          maskAttributeFn: om,
          hooks: Sm,
          packFn: Tm,
          sampling: dm = {},
          dataURLOptions: sm = {},
          canvasResolutionScale: Gm,
          canvasMasking: hm,
          mousemoveWait: Um,
          recordDOM: Nm = !0,
          recordCanvas: wm = !1,
          recordCrossOriginIframes: Im = !1,
          recordAfter: Em = ("DOMContentLoaded" === xm.recordAfter ? xm.recordAfter : "load"),
          userTriggeredOnInput: Bm = !1,
          collectFonts: pm = !1,
          inlineImages: lm = !1,
          plugins: Mm,
          keepIframeSrcFn: im = () => !1,
          ignoreCSSAttributes: Wm = new Set([]),
          attributeFilter: jm,
          errorHandler: Lm
        } = xm;
        ! function(mm) {
          sQ = mm
        }(Lm);
        const Cm = am({
            type: "image/webp",
            quality: .4,
            maxBase64ImageLength: 1048576
          }, sm),
          Rm = !Im || window.parent === window;
        let Hm = !1;
        if (!Rm) try {
          window.parent.document && (Hm = !1)
        } catch (xm) {
          Hm = !0
        }
        if (Rm && !Om) throw new Error("emit function is required");
        if (!Rm && !Hm) return () => {};
        void 0 !== Um && void 0 === dm.mousemove && (dm.mousemove = Um), fa.reset();
        const mx = !0 === Pm ? {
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
          } : void 0 !== tm ? tm : {
            password: !0
          },
          Qx = XQ(void 0 !== Jm && Jm);
        let Xx;
        ! function() {
          let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
          "NodeList" in mm && !mm.NodeList.prototype.forEach && (mm.NodeList.prototype.forEach = [].forEach), "DOMTokenList" in mm && !mm.DOMTokenList.prototype.forEach && (mm.DOMTokenList.prototype.forEach = [].forEach)
        }();
        let Ox = 0;
        const nx = new Map;
        let gx, Yx;
        const vx = mm => {
          for (const xm of Mm || []) xm.eventProcessor && (mm = xm.eventProcessor(mm));
          return Tm && !Hm && (mm = Tm(mm)), mm
        };
        ka = (mm, xm) => {
          var Qm;
          const am = mm;
          if (am.timestamp = FQ(), !(null === (Qm = EQ[0]) || void 0 === Qm ? void 0 : Qm.isFrozen()) || am.type === gm.FullSnapshot || am.type === gm.IncrementalSnapshot && ha.has(am.data.source) || EQ.forEach((mm => mm.unfreeze())), Rm) null == Om || Om(vx(am), xm);
          else if (Hm) {
            const mm = {
              type: "rrweb",
              event: vx(am),
              origin: window.location.origin,
              isCheckout: xm
            };
            window.parent.postMessage(mm, "*")
          }
          if (am.type === gm.FullSnapshot) Xx = am, Ox = 0;
          else if (am.type === gm.IncrementalSnapshot) {
            if (am.data.source === Ym.Mutation && am.data.isAttachIframe) return;
            Ox++, (cm && Ox >= cm || nm && am.timestamp - Xx.timestamp > nm) && oa(!0)
          }
        };
        const cx = mm => {
            if (mm.removes && mm.removes.length > 0) {
              const xm = mm.adds.length > 0 ? new Set(mm.adds.map((mm => mm.node.id))) : null,
                Qm = new Set;
              if (mm.adds.length > 0)
                for (const am of mm.adds) {
                  const mm = fa.getNode(am.node.id);
                  mm && "IFRAME" === mm.nodeName && Qm.add(mm)
                }
              mm.removes.forEach((mm => {
                let {
                  id: am
                } = mm;
                if (xm && xm.has(am)) return;
                const Xm = Fx.getIframeElementById(am);
                Xm && Qm.has(Xm) ? Fx.forgetIframeId(am) : (null == gx || gx(am), Fx.removeIframeById(am))
              })), null == Yx || Yx(), Fx.cleanupDetachedIframes()
            }
            ka({
              type: gm.IncrementalSnapshot,
              data: am({
                source: Ym.Mutation
              }, mm)
            })
          },
          Kx = mm => ka({
            type: gm.IncrementalSnapshot,
            data: am({
              source: Ym.Scroll
            }, mm)
          }),
          yx = mm => ka({
            type: gm.IncrementalSnapshot,
            data: am({
              source: Ym.CanvasMutation
            }, mm)
          }),
          ex = new ra({
            mutationCb: cx,
            adoptedStyleSheetCb: mm => ka({
              type: gm.IncrementalSnapshot,
              data: am({
                source: Ym.AdoptedStyleSheet
              }, mm)
            }),
            maskAllElementAttributes: km,
            maskAttributeFn: om
          }),
          Fx = new xa({
            mirror: fa,
            mutationCb: cx,
            stylesheetManager: ex,
            recordCrossOriginIframes: Im,
            wrappedEmit: ka
          });
        for (const am of Mm || []) am.getMirror && am.getMirror({
          nodeMirror: fa,
          crossOriginIframeMirror: Fx.crossOriginIframeMirror,
          crossOriginIframeStyleMirror: Fx.crossOriginIframeStyleMirror
        });
        const bx = new da,
          Vx = null == hm ? void 0 : hm.configured;
        Sa = new Ta({
          recordCanvas: wm,
          mutationCb: yx,
          win: window,
          blockClass: Km,
          blockSelector: ym,
          mirror: fa,
          sampling: dm.canvas,
          dataURLOptions: Cm,
          resolutionScale: Gm,
          canvasMasking: hm
        });
        const Dx = new Qa({
          mutationCb: cx,
          scrollCb: Kx,
          bypassOptions: {
            blockClass: Km,
            blockSelector: ym,
            maskTextClass: bm,
            maskTextSelector: Vm,
            inlineStylesheet: Dm,
            maskInputOptions: mx,
            dataURLOptions: Cm,
            maskTextFn: Zm,
            maskInputFn: Am,
            maskAllElementAttributes: km,
            maskAttributeFn: om,
            recordCanvas: wm,
            canvasMaskingConfigured: Vx,
            inlineImages: lm,
            sampling: dm,
            slimDOMOptions: Qx,
            iframeManager: Fx,
            stylesheetManager: ex,
            canvasManager: Sa,
            keepIframeSrcFn: im,
            processedNodeManager: bx,
            attributeFilter: jm
          },
          mirror: fa
        });
        oa = function() {
          let xm = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          if (Nm) {
            qm(um);
            try {
              if (ka({
                  type: gm.Meta,
                  data: {
                    href: window.location.href,
                    width: DQ(),
                    height: VQ()
                  }
                }, xm), Qm) return;
              null == mm || mm.cancel(), mm = void 0, ex.reset(), Dx.init(), EQ.forEach((mm => mm.lock()));
              let am = null,
                Xm = [];
              try {
                am = function(mm, xm) {
                  const {
                    mirror: Qm = new Px,
                    blockClass: am = "rr-block",
                    blockSelector: Xm = null,
                    maskTextClass: Om = "rr-mask",
                    maskTextSelector: nm = null,
                    inlineStylesheet: gm = !0,
                    inlineImages: Ym = !1,
                    recordCanvas: cm = !1,
                    canvasMaskingConfigured: Km,
                    maskAllInputs: ym = !1,
                    maskTextFn: em,
                    maskInputFn: Fm,
                    maskAllElementAttributes: bm = !1,
                    maskAttributeFn: Vm,
                    slimDOM: Dm = !1,
                    dataURLOptions: um,
                    preserveWhiteSpace: Pm,
                    onSerialize: tm,
                    onIframeLoad: Jm,
                    iframeLoadTimeout: Am,
                    onIframeListenerRegistered: Zm,
                    onStylesheetLoad: km,
                    stylesheetLoadTimeout: om,
                    keepIframeSrcFn: Sm = () => !1,
                    maxDepth: Tm,
                    inlineStylesheetBudgetRules: rm
                  } = xm || {}, dm = !0 === ym ? {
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
                  } : !1 === ym ? {
                    password: !0
                  } : ym, sm = XQ(Dm);
                  qm(rm);
                  try {
                    return aQ(mm, {
                      doc: mm,
                      mirror: Qm,
                      blockClass: am,
                      blockSelector: Xm,
                      maskTextClass: Om,
                      maskTextSelector: nm,
                      skipChild: !1,
                      inlineStylesheet: gm,
                      maskInputOptions: dm,
                      maskTextFn: em,
                      maskInputFn: Fm,
                      maskAllElementAttributes: bm,
                      maskAttributeFn: Vm,
                      slimDOMOptions: sm,
                      dataURLOptions: um,
                      inlineImages: Ym,
                      recordCanvas: cm,
                      canvasMaskingConfigured: Km,
                      preserveWhiteSpace: Pm,
                      onSerialize: tm,
                      onIframeLoad: Jm,
                      iframeLoadTimeout: Am,
                      onIframeListenerRegistered: Zm,
                      onStylesheetLoad: km,
                      stylesheetLoadTimeout: om,
                      keepIframeSrcFn: Sm,
                      newlyAddedElement: !1,
                      maxDepth: Tm
                    })
                  } finally {
                    zm()
                  }
                }(document, {
                  mirror: fa,
                  blockClass: Km,
                  blockSelector: ym,
                  maskTextClass: bm,
                  maskTextSelector: Vm,
                  inlineStylesheet: Dm,
                  maskAllInputs: mx,
                  inlineStylesheetBudgetRules: um,
                  maskTextFn: Zm,
                  maskInputFn: Am,
                  maskAllElementAttributes: km,
                  maskAttributeFn: om,
                  slimDOM: Qx,
                  dataURLOptions: Cm,
                  recordCanvas: wm,
                  canvasMaskingConfigured: Vx,
                  inlineImages: lm,
                  onSerialize(mm) {
                    ZQ(mm, fa) && Fx.addIframe(mm), kQ(mm, fa) && ex.trackLinkElement(mm), oQ(mm) && Dx.addShadowRoot(rm.shadowRoot(mm), document)
                  },
                  onIframeLoad(mm, xm) {
                    Fx.attachIframe(mm, xm), Dx.observeAttachShadow(mm)
                  },
                  onIframeListenerRegistered(mm, xm) {
                    Fx.registerLoadListenerDisposer(mm, xm)
                  },
                  onStylesheetLoad(mm, xm) {
                    ex.attachLinkElement(mm, xm)
                  },
                  keepIframeSrcFn: im
                })
              } finally {
                Xm = xx()
              }
              if (Qm) return;
              if (!am) return console.warn("Failed to snapshot the document");
              if (ka({
                  type: gm.FullSnapshot,
                  data: {
                    node: am,
                    initialOffset: bQ(window)
                  }
                }, xm), Qm) return;
              if (EQ.forEach((mm => mm.unlock())), Sa.onFullSnapshot(), Xm.length) {
                const xm = function(mm, xm, Qm) {
                  let am = !1,
                    Xm = null,
                    Om = 0,
                    nm = null;
                  const gm = () => null !== nm || mm.length > Om,
                    Ym = () => {
                      const Qm = mm[Om];
                      mm[Om] = null, Om += 1, Qm && YQ((() => {
                        nm = xm.beginDeferredLinkInlining(Qm, fa.getId(Qm))
                      }))
                    },
                    cm = () => {
                      if (!nm) return;
                      const mm = nm;
                      let xm = !0;
                      YQ((() => {
                        xm = mm.advance(200)
                      })), xm && (nm = null)
                    },
                    Km = mm => {
                      if (Xm = null, am) return;
                      let xm = 0;
                      do {
                        try {
                          nm || Ym(), cm()
                        } catch (mm) {
                          null == nm || nm.discard(), nm = null, ax(1)
                        }
                        xm += 1
                      } while (!am && gm() && (mm ? !mm.didTimeout && mm.timeRemaining() > 5 : 10 > xm));
                      am || (gm() ? Xm = Ua(Km) : Qm())
                    };
                  return Xm = Ua(Km), {
                    cancel() {
                      am = !0, null == nm || nm.discard(), nm = null, null == Xm || Xm.cancel(), Xm = null
                    },
                    flush() {
                      if (am) return;
                      am = !0, null == Xm || Xm.cancel(), Xm = null;
                      let xm = 0,
                        Km = 0;
                      for (; gm() && 50 > xm;) {
                        nm || Ym();
                        const Qm = nm;
                        if (Qm)
                          if (Math.floor(Qm.remainingRules() / 200) + 1 > 50 - xm) Qm.discard(), nm = null, Km += 1;
                          else {
                            try {
                              cm()
                            } catch (mm) {
                              null == nm || nm.discard(), nm = null, Km += 1
                            }
                            xm += 1
                          }
                      }
                      if (gm() || Km > 0) {
                        let xm = Km + (null !== nm ? 1 : 0);
                        for (let Qm = Om; mm.length > Qm; Qm++) null !== mm[Qm] && (xm += 1);
                        ax(xm), null == nm || nm.discard(), nm = null
                      }
                      Qm()
                    }
                  }
                }(Xm, ex, (() => {
                  mm === xm && (mm = void 0)
                }));
                mm = xm
              }
              Im && Fx.reattachIframes(), document.adoptedStyleSheets && document.adoptedStyleSheets.length > 0 && ex.adoptStyleSheets(document.adoptedStyleSheets, fa.getId(document))
            } finally {
              zm()
            }
          }
        };
        try {
          const xm = [];
          xm.push(nQ("pagehide", (() => {
            try {
              null == mm || mm.flush()
            } catch (xm) {}
            mm = void 0
          }), window));
          for (const mm of ["visibilitychange", "freeze", "resume"]) xm.push(nQ(mm, fm, document));
          gx = mm => {
            const Qm = nx.get(mm);
            Qm && (Qm.forEach((mm => {
              YQ(mm);
              const Qm = xm.indexOf(mm); - 1 !== Qm && xm.splice(Qm, 1)
            })), nx.delete(mm))
          }, Yx = () => {
            for (const [xm] of nx) {
              const Qm = fa.getNode(xm);
              if (Qm) try {
                Qm.contentDocument && Qm.contentDocument.defaultView || null == gx || gx(xm)
              } catch (mm) {
                null == gx || gx(xm)
              } else null == gx || gx(xm)
            }
          };
          const Om = mm => {
            var xm;
            return IQ(CQ)({
              mutationCb: cx,
              mousemoveCb: (mm, xm) => ka({
                type: gm.IncrementalSnapshot,
                data: {
                  source: xm,
                  positions: mm
                }
              }),
              mouseInteractionCb: mm => ka({
                type: gm.IncrementalSnapshot,
                data: am({
                  source: Ym.MouseInteraction
                }, mm)
              }),
              scrollCb: Kx,
              viewportResizeCb: mm => ka({
                type: gm.IncrementalSnapshot,
                data: am({
                  source: Ym.ViewportResize
                }, mm)
              }),
              inputCb: mm => ka({
                type: gm.IncrementalSnapshot,
                data: am({
                  source: Ym.Input
                }, mm)
              }),
              mediaInteractionCb: mm => ka({
                type: gm.IncrementalSnapshot,
                data: am({
                  source: Ym.MediaInteraction
                }, mm)
              }),
              styleSheetRuleCb: mm => ka({
                type: gm.IncrementalSnapshot,
                data: am({
                  source: Ym.StyleSheetRule
                }, mm)
              }),
              styleDeclarationCb: mm => ka({
                type: gm.IncrementalSnapshot,
                data: am({
                  source: Ym.StyleDeclaration
                }, mm)
              }),
              canvasMutationCb: yx,
              fontCb: mm => ka({
                type: gm.IncrementalSnapshot,
                data: am({
                  source: Ym.Font
                }, mm)
              }),
              selectionCb(mm) {
                ka({
                  type: gm.IncrementalSnapshot,
                  data: am({
                    source: Ym.Selection
                  }, mm)
                })
              },
              customElementCb(mm) {
                ka({
                  type: gm.IncrementalSnapshot,
                  data: am({
                    source: Ym.CustomElement
                  }, mm)
                })
              },
              blockClass: Km,
              ignoreClass: em,
              ignoreSelector: Fm,
              maskTextClass: bm,
              maskTextSelector: Vm,
              maskInputOptions: mx,
              inlineStylesheet: Dm,
              sampling: dm,
              recordDOM: Nm,
              recordCanvas: wm,
              canvasMaskingConfigured: Vx,
              inlineImages: lm,
              userTriggeredOnInput: Bm,
              collectFonts: pm,
              doc: mm,
              maskInputFn: Am,
              maskTextFn: Zm,
              maskAllElementAttributes: km,
              maskAttributeFn: om,
              keepIframeSrcFn: im,
              blockSelector: ym,
              slimDOMOptions: Qx,
              dataURLOptions: Cm,
              mirror: fa,
              iframeManager: Fx,
              stylesheetManager: ex,
              shadowDomManager: Dx,
              processedNodeManager: bx,
              canvasManager: Sa,
              ignoreCSSAttributes: Wm,
              attributeFilter: jm,
              plugins: (null == Mm || null === (xm = Mm.filter((mm => mm.observer))) || void 0 === xm ? void 0 : xm.map((mm => ({
                name: mm.name,
                observer: mm.observer,
                options: mm.options,
                callback: xm => ka({
                  type: gm.Plugin,
                  data: {
                    plugin: mm.name,
                    payload: xm
                  }
                })
              })))) || []
            }, Sm)
          };
          Fx.addLoadListener((mm => {
            try {
              const Qm = fa.getId(mm),
                am = Om(mm.contentDocument);
              if ("function" == typeof am && (xm.push(am), -1 !== Qm)) {
                let mm = nx.get(Qm);
                mm || (mm = new Set, nx.set(Qm, mm)), mm.add(am)
              }
            } catch (xm) {
              console.warn(xm)
            }
          })), Fx.addPageHideListener((mm => {
            const xm = fa.getId(mm);
            null == gx || gx(xm), MQ(mm)
          }));
          let nm = -1;
          const cm = mm => ka({
              type: gm.Custom,
              data: {
                tag: "rrweb/fullscreen",
                payload: mm
              }
            }),
            um = () => {
              var mm, xm, Qm, am;
              const Xm = document,
                Om = null !== (mm = null !== (xm = null !== (Qm = null !== (am = Xm.fullscreenElement) && void 0 !== am ? am : Xm.webkitFullscreenElement) && void 0 !== Qm ? Qm : Xm.mozFullScreenElement) && void 0 !== xm ? xm : Xm.msFullscreenElement) && void 0 !== mm ? mm : null,
                gm = Om ? fa.getId(Om) : -1;
              gm !== nm && (-1 !== nm && cm({
                id: nm,
                enter: !1
              }), nm = gm, -1 !== gm && cm({
                id: gm,
                enter: !0
              }))
            },
            Pm = () => {
              if (Qm || Xm) return;
              if (Xm = !0, oa(), Qm) return;
              const mm = Om(document);
              Qm ? "function" == typeof mm && vQ([mm]) : ("function" == typeof mm && xm.push(mm), xm.push(nQ("fullscreenchange", um)), xm.push(nQ("webkitfullscreenchange", um)), xm.push(nQ("mozfullscreenchange", um)), xm.push(nQ("MSFullscreenChange", um)), sa = !0)
            };
          return ["interactive", "complete"].includes(document.readyState) ? Pm() : (xm.push(nQ("DOMContentLoaded", (() => {
            ka({
              type: gm.DomContentLoaded,
              data: {}
            }), "DOMContentLoaded" === Em && setTimeout(Pm, 0)
          }))), xm.push(nQ("load", (() => {
            ka({
              type: gm.Load,
              data: {}
            }), "load" === Em && Pm()
          }), window))), () => {
            Qm = !0;
            try {
              null == mm || mm.flush()
            } catch (xm) {}
            mm = void 0, vQ(xm), bx.destroy(), Fx.removeLoadListener(), Fx.destroy(), nx.clear(), Dx.reset(), fa.reset(), sa = !1, sQ = void 0
          }
        } catch (xm) {
          console.warn(xm)
        }
      }
      Na.addCustomEvent = (mm, xm) => {
        if (!sa) throw new Error("please add custom event after start recording");
        ka({
          type: gm.Custom,
          data: {
            tag: mm,
            payload: xm
          }
        })
      }, Na.freezePage = () => {
        EQ.forEach((mm => mm.freeze()))
      }, Na.takeFullSnapshot = mm => {
        if (!sa) throw new Error("please take full snapshot after start recording");
        oa(mm)
      }, Na.isRecording = () => sa, Na.mirror = fa, "Mobile".toLowerCase(), "Tablet".toLowerCase(), new RegExp("Xbox", "i"), new RegExp("Nintendo", "i"), new RegExp("PlayStation", "i"), new RegExp("Windows", "i"), Date, Date, new RegExp(/[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi.source, "i");
      var wa = /[a-z][a-z0-9+.-]{0,63}:\/\//i;
      new RegExp(`^${wa.source}`, "i"), new RegExp(wa.source, "gi"), "0".repeat(32), "0".repeat(16);
      var Ia = Object.create(null);

      function Ea(mm) {
        return Ea = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(mm) {
          return typeof mm
        } : function(mm) {
          return mm && "function" == typeof Symbol && mm.constructor === Symbol && mm !== Symbol.prototype ? "symbol" : typeof mm
        }, Ea(mm)
      }

      function Ba(mm, xm, Qm) {
        return (xm = function(mm) {
          var xm = function(mm) {
            if ("object" != Ea(mm) || !mm) return mm;
            var xm = mm[Symbol.toPrimitive];
            if (void 0 !== xm) {
              var Qm = xm.call(mm, "string");
              if ("object" != Ea(Qm)) return Qm;
              throw new TypeError("@@toPrimitive must return a primitive value.")
            }
            return String(mm)
          }(mm);
          return "symbol" == Ea(xm) ? xm : xm + ""
        }(xm)) in mm ? Object.defineProperty(mm, xm, {
          value: Qm,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : mm[xm] = Qm, mm
      }
      Ia.Node = Object.create(null), Ia.ShadowRoot = Object.create(null), Ia.MutationObserver = Object.create(null), Ia.Element = Object.create(null);
      var pa = class {
          constructor(mm) {
            Ba(this, "fileName", void 0), Ba(this, "functionName", void 0), Ba(this, "lineNumber", void 0), Ba(this, "columnNumber", void 0), this.fileName = mm.fileName || "", this.functionName = mm.functionName || "", this.lineNumber = mm.lineNumber, this.columnNumber = mm.columnNumber
          }
          toString() {
            const mm = this.lineNumber || "",
              xm = this.columnNumber || "";
            return this.functionName ? `${this.functionName} (${this.fileName}:${mm}:${xm})` : `${this.fileName}:${mm}:${xm}`
          }
        },
        la = /(^|@)\S+:\d+/,
        Ma = /^\s*at .*(\S+:\d+|\(native\))/m,
        ia = /^(eval@)?(\[native code])?$/,
        Wa = {
          parse(mm) {
            return mm ? void 0 !== mm.stacktrace || void 0 !== mm["opera#sourceloc"] ? this.parseOpera(mm) : mm.stack && mm.stack.match(Ma) ? this.parseV8OrIE(mm) : mm.stack ? this.parseFFOrSafari(mm) : [] : []
          },
          extractLocation(mm) {
            if (-1 === mm.indexOf(":")) return [mm];
            const xm = /(.+?)(?::(\d+))?(?::(\d+))?$/.exec(mm.replace(/[()]/g, ""));
            if (!xm) throw new Error(`Cannot parse given url: ${mm}`);
            return [xm[1], xm[2] || void 0, xm[3] || void 0]
          },
          parseV8OrIE(mm) {
            return mm.stack.split("\n").filter((function(mm) {
              return !!mm.match(Ma)
            }), this).map((function(mm) {
              mm.indexOf("(eval ") > -1 && (mm = mm.replace(/eval code/g, "eval").replace(/(\(eval at [^()]*)|(\),.*$)/g, ""));
              let xm = mm.replace(/^\s+/, "").replace(/\(eval code/g, "(");
              const Qm = xm.match(/ (\((.+):(\d+):(\d+)\)$)/);
              xm = Qm ? xm.replace(Qm[0], "") : xm;
              const am = xm.split(/\s+/).slice(1),
                Xm = this.extractLocation(Qm ? Qm[1] : am.pop());
              return new pa({
                functionName: am.join(" ") || void 0,
                fileName: ["eval", "<anonymous>"].indexOf(Xm[0]) > -1 ? void 0 : Xm[0],
                lineNumber: Xm[1],
                columnNumber: Xm[2]
              })
            }), this)
          },
          parseFFOrSafari(mm) {
            return mm.stack.split("\n").filter((function(mm) {
              return !mm.match(ia)
            }), this).map((function(mm) {
              if (mm.indexOf(" > eval") > -1 && (mm = mm.replace(/ line (\d+)(?: > eval line \d+)* > eval:\d+:\d+/g, ":$1")), -1 === mm.indexOf("@") && -1 === mm.indexOf(":")) return new pa({
                functionName: mm
              });
              {
                const xm = /((.*".+"[^@]*)?[^@]*)(?:@)/,
                  Qm = mm.match(xm),
                  am = Qm && Qm[1] ? Qm[1] : void 0,
                  Xm = this.extractLocation(mm.replace(xm, ""));
                return new pa({
                  functionName: am,
                  fileName: Xm[0],
                  lineNumber: Xm[1],
                  columnNumber: Xm[2]
                })
              }
            }), this)
          },
          parseOpera(mm) {
            return !mm.stacktrace || mm.message.indexOf("\n") > -1 && mm.message.split("\n").length > mm.stacktrace.split("\n").length ? this.parseOpera9(mm) : mm.stack ? this.parseOpera11(mm) : this.parseOpera10(mm)
          },
          parseOpera9(mm) {
            const xm = /Line (\d+).*script (?:in )?(\S+)/i,
              Qm = mm.message.split("\n"),
              am = [];
            for (let Xm = 2, Om = Qm.length; Om > Xm; Xm += 2) {
              const mm = xm.exec(Qm[Xm]);
              mm && am.push(new pa({
                fileName: mm[2],
                lineNumber: parseFloat(mm[1])
              }))
            }
            return am
          },
          parseOpera10(mm) {
            const xm = /Line (\d+).*script (?:in )?(\S+)(?:: In function (\S+))?$/i,
              Qm = mm.stacktrace.split("\n"),
              am = [];
            for (let Xm = 0, Om = Qm.length; Om > Xm; Xm += 2) {
              const mm = xm.exec(Qm[Xm]);
              mm && am.push(new pa({
                functionName: mm[3] || void 0,
                fileName: mm[2],
                lineNumber: parseFloat(mm[1])
              }))
            }
            return am
          },
          parseOpera11(mm) {
            return mm.stack.split("\n").filter((function(mm) {
              return !!mm.match(la) && !mm.match(/^Error created at/)
            }), this).map((function(mm) {
              const xm = mm.split("@"),
                Qm = this.extractLocation(xm.pop());
              return new pa({
                functionName: (xm.shift() || "").replace(/<anonymous function(: (\w+))?>/, "$2").replace(/\([^)]*\)/g, "") || void 0,
                fileName: Qm[0],
                lineNumber: Qm[1],
                columnNumber: Qm[2]
              })
            }), this)
          }
        };

      function ja(mm) {
        if (!mm || !mm.outerHTML) return "";
        let xm = "";
        for (; mm.parentElement;) {
          let Qm = mm.localName;
          if (!Qm) break;
          Qm = Qm.toLowerCase();
          const am = mm.parentElement,
            Xm = [];
          if (am.children && am.children.length > 0)
            for (let mm = 0; am.children.length > mm; mm++) {
              const xm = am.children[mm];
              xm.localName && xm.localName.toLowerCase && xm.localName.toLowerCase() === Qm && Xm.push(xm)
            }
          Xm.length > 1 && (Qm += `:eq(${Xm.indexOf(mm)})`), xm = Qm + (xm ? ">" + xm : ""), mm = am
        }
        return xm
      }

      function qa(mm) {
        return Array.isArray(mm)
      }

      function za(mm) {
        return "object" == typeof mm && null !== mm && !qa(mm)
      }

      function La(mm, xm) {
        if (0 === xm) return !0;
        const Qm = Object.keys(mm);
        for (const am of Qm)
          if (za(mm[am]) && La(mm[am], xm - 1)) return !0;
        return !1
      }

      function Ca(mm, xm) {
        const Qm = {
          numOfKeysLimit: 50,
          depthOfLimit: 4
        };
        Object.assign(Qm, xm);
        const am = [],
          Xm = [];
        return JSON.stringify(mm, (function(mm, xm) {
          if (am.length > 0) {
            const Qm = am.indexOf(this);
            ~Qm ? am.splice(Qm + 1) : am.push(this), ~Qm ? Xm.splice(Qm, 1 / 0, mm) : Xm.push(mm), ~am.indexOf(xm) && (xm = am[0] === xm ? "[Circular ~]" : "[Circular ~." + Xm.slice(0, am.indexOf(xm)).join(".") + "]")
          } else am.push(xm);
          if (null === xm) return xm;
          if (void 0 === xm) return "undefined";
          if (za(Om = xm) && Object.keys(Om).length > Qm.numOfKeysLimit || "function" == typeof Om || za(Om) && La(Om, Qm.depthOfLimit)) return function(mm) {
            let xm = mm.toString();
            return Qm.stringLengthLimit && xm.length > Qm.stringLengthLimit && (xm = `${xm.slice(0,Qm.stringLengthLimit)}...`), xm
          }(xm);
          var Om;
          if ("bigint" == typeof xm) return xm.toString() + "n";
          if (xm instanceof Event) {
            const mm = {};
            for (const Qm in xm) {
              const am = xm[Qm];
              mm[Qm] = qa(am) ? ja(am.length ? am[0] : null) : am
            }
            return mm
          }
          return xm instanceof Node ? xm instanceof HTMLElement ? xm ? xm.outerHTML : "" : xm.nodeName : xm instanceof Error ? xm.stack ? xm.stack + "\nEnd of stack for Error object" : xm.name + ": " + xm.message : xm
        }))
      }
      var Ra = {
        level: ["assert", "clear", "count", "countReset", "debug", "dir", "dirxml", "error", "group", "groupCollapsed", "groupEnd", "info", "log", "table", "time", "timeEnd", "timeLog", "trace", "warn"],
        lengthThreshold: 1e3,
        logger: "console"
      };

      function Ha(mm, xm, Qm) {
        const am = Qm ? Object.assign({}, Ra, Qm) : Ra,
          Xm = am.logger;
        if (!Xm) return () => {};
        let Om;
        Om = "string" == typeof Xm ? xm[Xm] : Xm;
        let nm = 0,
          gm = !1,
          Ym = !0;
        const cm = [];
        if (am.level.includes("error")) {
          const Qm = xm => {
            const Qm = xm.message;
            mm({
              level: "error",
              trace: Wa.parse(xm.error).map((mm => mm.toString())),
              payload: [Ca(Qm, am.stringifyOptions)]
            })
          };
          xm.addEventListener("error", Qm), cm.push((() => {
            xm.removeEventListener("error", Qm)
          }));
          const Xm = xm => {
            let Qm, Xm;
            xm.reason instanceof Error ? (Qm = xm.reason, Xm = [Ca(`Uncaught (in promise) ${Qm.name}: ${Qm.message}`, am.stringifyOptions)]) : (Qm = new Error, Xm = [Ca("Uncaught (in promise)", am.stringifyOptions), Ca(xm.reason, am.stringifyOptions)]), mm({
              level: "error",
              trace: Wa.parse(Qm).map((mm => mm.toString())),
              payload: Xm
            })
          };
          xm.addEventListener("unhandledrejection", Xm), cm.push((() => {
            xm.removeEventListener("unhandledrejection", Xm)
          }))
        }
        for (const ym of am.level) cm.push(Km(Om, ym));
        return () => {
          Ym = !1, cm.forEach((mm => mm()))
        };

        function Km(xm, Qm) {
          return xm[Qm] ? function(Xm, Om) {
            try {
              if (!(Om in Xm)) return () => {};
              const cm = Xm[Om],
                Km = {
                  next: cm
                },
                ym = (Xm => function() {
                  for (var Om = arguments.length, cm = new Array(Om), Km = 0; Km < Om; Km++) cm[Km] = arguments[Km];
                  if (Xm.apply(xm, cm), Ym && !("assert" === Qm && cm[0] || gm)) {
                    gm = !0;
                    try {
                      const xm = Wa.parse(new Error).map((mm => mm.toString())).splice(1),
                        Xm = ("assert" === Qm ? cm.slice(1) : cm).map((mm => Ca(mm, am.stringifyOptions)));
                      nm++, am.lengthThreshold > nm ? mm({
                        level: Qm,
                        trace: xm,
                        payload: Xm
                      }) : nm === am.lengthThreshold && mm({
                        level: "warn",
                        trace: [],
                        payload: [Ca("The number of log records reached the threshold.")]
                      })
                    } catch (mm) {
                      Xm.apply(xm, ["rrweb logger error:", mm, ...cm])
                    } finally {
                      gm = !1
                    }
                  }
                })((function() {
                  for (var mm = arguments.length, xm = new Array(mm), Qm = 0; Qm < mm; Qm++) xm[Qm] = arguments[Qm];
                  return Km.next.apply(this, xm)
                }));
              return "function" == typeof ym && (ym.prototype = ym.prototype || {}, Object.defineProperties(ym, {
                __rrweb_original__: {
                  enumerable: !1,
                  value: cm
                },
                __rrweb_layer__: {
                  enumerable: !1,
                  value: Km
                }
              })), Xm[Om] = ym, () => {
                if (Xm[Om] === ym) return void(Xm[Om] = Km.next);
                const mm = mm => {
                  var xm;
                  return "function" == typeof mm ? null !== (xm = mm.__rrweb_layer__) && void 0 !== xm ? xm : mm.__posthog_layer__ : void 0
                };
                let xm = Xm[Om],
                  Qm = mm(xm);
                for (; Qm;) {
                  if (Qm.next === ym) return void(Qm.next = Km.next);
                  xm = Qm.next, Qm = mm(xm)
                }
              }
            } catch (mm) {
              return () => {}
            }
          }(xm, Qm) : () => {}
        }
      }
      const mX = "u" > typeof window ? window : void 0,
        xX = "u" > typeof globalThis ? globalThis : mX,
        QX = null == xX ? void 0 : xX.document,
        aX = null == xX ? void 0 : xX.location;
      null != xX && xX.XMLHttpRequest && new xX.XMLHttpRequest;
      const XX = "undefined" != typeof globalThis ? globalThis : mX;
      XX && "undefined" == typeof self && (XX.self = XX), XX && "undefined" == typeof File && (XX.File = function() {});
      const OX = null != mX ? mX : {},
        nX = Object.prototype,
        gX = nX.hasOwnProperty,
        YX = nX.toString,
        vX = Array.isArray || function(mm) {
          return "[object Array]" === YX.call(mm)
        },
        cX = mm => "function" == typeof mm,
        KX = mm => mm === Object(mm) && !vX(mm),
        yX = mm => void 0 === mm,
        eX = mm => "[object String]" == YX.call(mm),
        FX = mm => null === mm,
        bX = mm => yX(mm) || FX(mm),
        VX = mm => "[object Number]" == YX.call(mm) && mm == mm,
        DX = mm => "[object Boolean]" === YX.call(mm),
        uX = mm => mm instanceof FormData;

      function PX(mm, xm, Qm, am, Xm) {
        return xm > Qm && (am.warn("min cannot be greater than max."), xm = Qm), VX(mm) ? mm > Qm ? (am.warn(" cannot be  greater than max: " + Qm + ". Using max value instead."), Qm) : xm > mm ? (am.warn(" cannot be less than min: " + xm + ". Using min value instead."), xm) : mm : (am.warn(" must be a number. using max or fallback. max: " + Qm + ", fallback: " + Xm), PX(null != Xm ? Xm : Qm, xm, Qm, am))
      }
      var tX = class {
        constructor(mm) {
          this.C = {}, this.I = mm.I, this.R = PX(mm.bucketSize, 0, 100, mm.A), this.$ = PX(mm.refillRate, 0, this.R, mm.A), this.O = PX(mm.refillInterval, 0, 864e5, mm.A)
        }
        F(mm, xm) {
          const Qm = Math.floor((xm - mm.lastAccess) / this.O);
          Qm > 0 && (mm.tokens = Math.min(mm.tokens + Qm * this.$, this.R), mm.lastAccess = mm.lastAccess + Qm * this.O)
        }
        consumeRateLimit(mm) {
          var xm;
          const Qm = Date.now(),
            am = String(mm);
          let Xm = this.C[am];
          return Xm ? this.F(Xm, Qm) : (Xm = {
            tokens: this.R,
            lastAccess: Qm
          }, this.C[am] = Xm), 0 === Xm.tokens || (Xm.tokens--, 0 === Xm.tokens && (null === (xm = this.I) || void 0 === xm || xm.call(this, mm)), 0 === Xm.tokens)
        }
        stop() {
          this.C = {}
        }
      };

      function JX(mm) {
        return mm ? mm.split("#")[0] : mm
      }
      const AX = "NativeGzipValidationError";
      let ZX;
      const kX = mm => {
          throw function(mm, xm) {
            const Qm = new Error(xm);
            try {
              Object.defineProperty(Qm, "name", {
                value: mm,
                writable: !0,
                enumerable: !0,
                configurable: !0
              })
            } catch (mm) {}
            return Qm
          }(AX, `Native gzip produced invalid output: ${mm}`)
        },
        oX = (SX = Om((function*(mm, xm) {
          18 > mm.size && kX("too-short");
          const Qm = new Uint8Array(yield mm.slice(0, 10).arrayBuffer());
          var am;
          (2 > (am = Qm).length || 31 !== am[0] || 139 !== am[1] || 8 !== Qm[2]) && kX("invalid-header");
          const Xm = new DataView(yield mm.slice(mm.size - 8).arrayBuffer());
          Xm.getUint32(0, !0) !== (mm => {
            const xm = (() => {
              if (ZX) return ZX;
              ZX = [];
              for (let mm = 0; 256 > mm; mm++) {
                let xm = mm;
                for (let mm = 0; 8 > mm; mm++) xm = 1 & xm ? 3988292384 ^ xm >>> 1 : xm >>> 1;
                ZX[mm] = xm >>> 0
              }
              return ZX
            })();
            let Qm = 4294967295;
            for (let am = 0; mm.length > am; am++) Qm = xm[255 & (Qm ^ mm[am])] ^ Qm >>> 8;
            return (4294967295 ^ Qm) >>> 0
          })(xm) && kX("invalid-crc");
          const Om = xm.length >>> 0;
          Xm.getUint32(4, !0) !== Om && kX("invalid-size")
        })), function(mm, xm) {
          return SX.apply(this, arguments)
        });
      var SX;

      function TX() {
        return TX = Om((function*(mm) {
          let xm = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
            Qm = arguments.length > 2 ? arguments[2] : void 0;
          try {
            const xm = (new TextEncoder).encode(mm),
              Qm = new globalThis.CompressionStream("gzip"),
              Xm = Qm.writable.getWriter(),
              nm = Xm.write(xm).then((() => Xm.close())).catch((am = Om((function*(mm) {
                try {
                  yield Xm.abort(mm)
                } catch (mm) {}
                throw mm
              })), function(mm) {
                return am.apply(this, arguments)
              })),
              gm = new Response(Qm.readable).blob(),
              [Ym] = yield Promise.all([gm, nm]);
            return yield oX(Ym, xm), Ym
          } catch (mm) {
            if (null == Qm ? void 0 : Qm.rethrow) throw mm;
            return xm && console.error("Failed to gzip compress data", mm), null
          }
          var am
        })), TX.apply(this, arguments)
      }
      const rX = "0.9.4",
        dX = {
          DEBUG: !1,
          LIB_VERSION: rX,
          LIB_NAME: "browser-common",
          JS_SDK_VERSION: rX
        },
        sX = function(mm) {
          let {
            debugEnabled: xm
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          const Qm = {
            N(Qm) {
              let am;
              try {
                am = typeof window > "u" ? void 0 : window
              } catch (mm) {
                return
              }
              for (var Xm = arguments.length, Om = new Array(Xm > 1 ? Xm - 1 : 0), nm = 1; nm < Xm; nm++) Om[nm - 1] = arguments[nm];
              am && (dX.DEBUG || am.POSTHOG_DEBUG || xm) && !yX(am.console) && am.console && ("__rrweb_original__" in am.console[Qm] ? am.console[Qm].__rrweb_original__ : am.console[Qm])(mm, ...Om)
            },
            debug() {
              for (var mm = arguments.length, xm = new Array(mm), am = 0; am < mm; am++) xm[am] = arguments[am];
              Qm.N("debug", ...xm)
            },
            info() {
              for (var mm = arguments.length, xm = new Array(mm), am = 0; am < mm; am++) xm[am] = arguments[am];
              Qm.N("log", ...xm)
            },
            warn() {
              for (var mm = arguments.length, xm = new Array(mm), am = 0; am < mm; am++) xm[am] = arguments[am];
              Qm.N("warn", ...xm)
            },
            error() {
              for (var mm = arguments.length, xm = new Array(mm), am = 0; am < mm; am++) xm[am] = arguments[am];
              Qm.N("error", ...xm)
            },
            critical() {
              for (var xm = arguments.length, Qm = new Array(xm), am = 0; am < xm; am++) Qm[am] = arguments[am];
              console.error(mm, ...Qm)
            },
            uninitializedWarning(mm) {
              Qm.error(`You must initialize PostHog before calling ${mm}`)
            },
            createLogger: (xm, Qm) => sX(`${mm} ${xm}`, Qm)
          };
          return Qm
        },
        GX = sX("[PostHog.js]"),
        fX = GX.createLogger;

      function hX(mm, xm) {
        if (!bX(mm))
          if (vX(mm)) mm.forEach(xm);
          else if (uX(mm)) mm.forEach(((mm, Qm) => xm(mm, Qm)));
        else
          for (const Qm in mm) gX.call(mm, Qm) && xm(mm[Qm], Qm)
      }

      function UX(mm, xm, Qm, am) {
        const {
          capture: Xm = !1,
          passive: Om = !0
        } = null != am ? am : {};
        null == mm || mm.addEventListener(xm, Qm, {
          capture: Xm,
          passive: Om
        })
      }
      const NX = ["localhost", "127.0.0.1"],
        wX = mm => {
          const xm = null == QX ? void 0 : QX.createElement("a");
          return yX(xm) ? null : (xm.href = mm, xm)
        },
        IX = () => {},
        EX = mm => {
          var xm;
          if (cX(mm)) return null !== (xm = mm.__posthog_layer__) && void 0 !== xm ? xm : mm.__rrweb_layer__
        };

      function BX(mm, xm, Qm) {
        try {
          if (!(xm in mm)) return IX;
          const am = {
              next: mm[xm]
            },
            Xm = Qm((function() {
              for (var mm = arguments.length, xm = new Array(mm), Qm = 0; Qm < mm; Qm++) xm[Qm] = arguments[Qm];
              return am.next.apply(this, xm)
            }));
          return cX(Xm) && (Xm.prototype = Xm.prototype || {}, Object.defineProperties(Xm, {
            __posthog_wrapped__: {
              enumerable: !1,
              value: !0
            },
            __posthog_layer__: {
              enumerable: !1,
              value: am
            }
          })), mm[xm] = Xm, () => {
            if (mm[xm] === Xm) return void(mm[xm] = am.next);
            let Qm = mm[xm],
              Om = EX(Qm);
            for (; Om;) {
              if (Om.next === Xm) return void(Om.next = am.next);
              Qm = Om.next, Om = EX(Qm)
            }
          }
        } catch (mm) {
          return IX
        }
      }

      function pX(mm, xm) {
        var Qm;
        const am = function(mm) {
            try {
              return "string" == typeof mm ? new URL(mm).hostname : "url" in mm ? new URL(mm.url).hostname : mm.hostname
            } catch (mm) {
              return null
            }
          }(mm),
          Xm = {
            hostname: am,
            isHostDenied: !1
          };
        if (!(null === (Qm = xm.payloadHostDenyList) || void 0 === Qm ? void 0 : Qm.length) || !(null == am ? void 0 : am.trim().length)) return Xm;
        for (const Om of xm.payloadHostDenyList)
          if (am.endsWith(Om)) return {
            hostname: am,
            isHostDenied: !0
          };
        return Xm
      }

      function lX(mm) {
        var xm;
        const Qm = null == mX || null === (xm = mX.location) || void 0 === xm ? void 0 : xm.href;
        return yX(Qm) ? void 0 : function(mm, xm) {
          var Qm;
          const am = null == mm || null === (Qm = mm.config) || void 0 === Qm ? void 0 : Qm.get_current_url;
          if (!cX(am)) return xm;
          try {
            const mm = am(xm);
            return eX(mm) && mm ? mm : xm
          } catch (mm) {
            return GX.error("Error in get_current_url, falling back to window.location.href", mm), xm
          }
        }(mm, Qm)
      }
      const MX = "$stored_person_properties",
        iX = new RegExp("^(?:(4[0-9]{12}(?:[0-9]{3})?)|(5[1-5][0-9]{14})|(6(?:011|5[0-9]{2})[0-9]{12})|(3[47][0-9]{13})|(3(?:0[0-5]|[68][0-9])[0-9]{11})|((?:2131|1800|35[0-9]{3})[0-9]{11}))$"),
        WX = /(^|[^0-9A-Za-z_])([0-9][0-9 -]*[0-9])(?=$|[^0-9A-Za-z_])/g,
        jX = [16, 15, 14, 13],
        qX = new RegExp("^(\\d{3}-?\\d{2}-?\\d{4})$"),
        zX = new RegExp("(^|[^0-9])((?!000|666)[0-9]{3}-?(?!00)[0-9]{2}-?(?!0000)[0-9]{4})(?=$|([^0-9]))", "g"),
        LX = /[0-9A-Za-z_]/;

      function CX(mm) {
        let xm = 0,
          Qm = !1;
        for (let am = mm.length - 1; am >= 0; am--) {
          let Xm = mm.charCodeAt(am) - 48;
          Qm && (Xm *= 2, Xm > 9 && (Xm -= 9)), xm += Xm, Qm = !Qm
        }
        return xm % 10 == 0
      }
      const RX = 1e6;

      function HX(mm) {
        var xm;
        return Math.min(RX, null !== (xm = mm.payloadSizeLimitBytes) && void 0 !== xm ? xm : RX)
      }
      const mO = {
          initiatorTypes: ["audio", "beacon", "body", "css", "early-hint", "embed", "fetch", "frame", "iframe", "icon", "image", "img", "input", "link", "navigation", "object", "ping", "script", "track", "video", "xmlhttprequest"],
          maskRequestFn: mm => mm,
          recordHeaders: !1,
          recordBody: !1,
          recordInitialRequests: !1,
          recordPerformance: !1,
          performanceEntryTypeToObserve: ["first-input", "navigation", "paint", "resource"],
          payloadSizeLimitBytes: RX,
          payloadHostDenyList: [".lr-ingest.io", ".ingest.sentry.io", ".clarity.ms", "google-analytics.com", "analytics.google.com", "nr-data.net", "datadoghq.com", "datadoghq.eu", "ddog-gov.com", "segment.io", "rudderstack.com", "amplitude.com", "mixpanel.com", "hotjar.com", "hotjar.io", "fullstory.com"],
          streamNetworkBody: !1
        },
        xO = ["authorization", "x-forwarded-for", "authorization", "cookie", "set-cookie", "x-api-key", "x-real-ip", "remote-addr", "forwarded", "proxy-authorization", "x-csrf-token", "x-csrftoken", "x-xsrf-token"],
        QO = ["password", "secret", "passwd", "api_key", "apikey", "auth", "credentials", "mysql_pwd", "privatekey", "private_key", "token"],
        aO = ["auth", "token", "secret", "session", "api-key", "apikey", "api_key", "credential", "password", "passwd", "cookie", "csrf", "xsrf"],
        XO = mm => {
          bX(mm) || hX(Object.keys(mm), (xm => {
            (mm => {
              const xm = mm.toLowerCase();
              return xO.includes(xm) || aO.some((mm => xm.includes(mm)))
            })(xm) && (mm[xm] = "redacted")
          }))
        },
        OO = ["/s/", "/e/", "/i/"];

      function nO(mm, xm, Qm, am) {
        if (bX(mm)) return mm;
        let Xm = (null == xm ? void 0 : xm["content-length"]) || function(mm) {
          return new Blob([mm]).size
        }(mm);
        return eX(Xm) && (Xm = parseInt(Xm)), Xm > Qm ? `[SessionRecording] ${am} body too large to record (${Xm} bytes)` : mm
      }

      function gO(mm, xm) {
        if (bX(mm)) return mm;
        let Qm = mm;
        return function(mm) {
          let xm = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          if (bX(mm)) return !1;
          if (eX(mm)) {
            if (mm = mm.trim(), xm ? iX.test((mm || "").replace(/[- ]/g, "")) : function(mm) {
                let xm;
                for (WX.lastIndex = 0; xm = WX.exec(mm);) {
                  const mm = xm[2];
                  if (!mm) continue;
                  const Qm = mm.replace(/[- ]/g, "");
                  for (let xm = 0; Qm.length > xm; xm++)
                    for (const mm of jX) {
                      const am = xm + mm;
                      if (Qm.length >= am) {
                        const mm = Qm.slice(xm, am);
                        if (iX.test(mm) && CX(mm)) return !0
                      }
                    }
                }
                return !1
              }(mm)) return !1;
            if (xm ? qX.test(mm) : function(mm) {
                let xm;
                for (zX.lastIndex = 0; xm = zX.exec(mm);) {
                  const mm = xm[1],
                    Qm = xm[3];
                  if (!(mm && Qm && LX.test(mm) && LX.test(Qm))) return !0
                }
                return !1
              }(mm)) return !1
          }
          return !0
        }(Qm, !1) || (Qm = "[SessionRecording] " + xm + " body redacted"), hX(QO, (mm => {
          (null == Qm ? void 0 : Qm.length) && -1 !== (null == Qm ? void 0 : Qm.indexOf(mm)) && (Qm = "[SessionRecording] " + xm + " body redacted as might contain: " + mm)
        })), Qm
      }
      const YO = new WeakSet,
        vO = fX("[Recorder]"),
        cO = mm => "navigation" === mm.entryType,
        KO = mm => "resource" === mm.entryType,
        yO = () => {};

      function eO(mm, xm) {
        var Qm;
        return cO(xm) && "complete" === (null === (Qm = mm.document) || void 0 === Qm ? void 0 : Qm.readyState) && xm.loadEventEnd > 0
      }

      function FO(mm, xm) {
        return xm.recordInitialRequests ? mm.performance.getEntries().filter((Qm => eO(mm, Qm) || KO(Qm) && xm.initiatorTypes.includes(Qm.initiatorType))) : xm.performanceEntryTypeToObserve.includes("navigation") ? function(mm) {
          var xm;
          return "complete" !== (null === (xm = mm.document) || void 0 === xm ? void 0 : xm.readyState) ? [] : mm.performance.getEntriesByType("navigation").filter((xm => eO(mm, xm)))
        }(mm) : []
      }

      function bO(mm, xm) {
        return !!xm && (DX(xm) || xm[mm])
      }

      function VO(mm) {
        if ("undefined" == typeof Request) return !1;
        if (mm instanceof Request) return !0;
        try {
          return "[object Request]" === {}.toString.call(mm)
        } catch (mm) {
          return !1
        }
      }
      const DO = ["image/", "video/", "audio/", "font/", "application/octet-stream", "application/pdf", "application/zip", "application/wasm"];

      function uO(mm) {
        let {
          type: xm,
          recordBody: Qm,
          headers: am,
          url: Xm
        } = mm;

        function Om(mm) {
          const xm = Object.keys(am).find((mm => "content-type" === mm.toLowerCase())),
            Qm = xm && am[xm];
          return mm.some((mm => null == Qm ? void 0 : Qm.toLowerCase().includes(mm)))
        }
        if (!Qm) return !1;
        if (function mm(xm) {
            try {
              return "string" == typeof xm ? xm.startsWith("blob:") : xm instanceof URL ? "blob:" === xm.protocol : !!VO(xm) && mm(xm.url)
            } catch (mm) {
              return !1
            }
          }(Xm)) return !1;
        if (Om(DO)) return !1;
        if (DX(Qm)) return !0;
        if (vX(Qm)) return Om(Qm);
        const nm = Qm[xm];
        return DX(nm) ? nm : Om(nm)
      }

      function PO(mm, xm, Qm, am, Xm) {
        return tO.apply(this, arguments)
      }

      function tO() {
        return tO = Om((function*(mm, xm, Qm, am, Xm) {
          let Om = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
          if (Om > 10) return vO.warn("Failed to get performance entry for request", {
            url: Qm,
            initiatorType: xm
          }), null;
          const nm = function(mm, xm) {
            for (let Qm = mm.length - 1; Qm >= 0; Qm -= 1)
              if (xm(mm[Qm])) return mm[Qm]
          }(mm.performance.getEntriesByName(Qm), (mm => KO(mm) && mm.initiatorType === xm && (yX(am) || mm.startTime >= am) && (yX(Xm) || Xm >= mm.startTime)));
          return nm || (yield new Promise((mm => setTimeout(mm, 50 * Om))), PO(mm, xm, Qm, am, Xm, Om + 1))
        })), tO.apply(this, arguments)
      }

      function JO(mm) {
        let {
          body: xm,
          options: Qm,
          url: am
        } = mm;
        if (bX(xm)) return null;
        const {
          hostname: Xm,
          isHostDenied: Om
        } = pX(am, Qm);
        if (Om) return Xm + " is in deny list";
        if (eX(xm)) return xm;
        if ((mm => "u" > typeof Document && mm instanceof Document)(xm)) return xm.textContent;
        if (uX(xm)) return function(mm) {
          let xm, Qm, am = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "&";
          const Xm = [];
          return hX(mm, (function(mm, am) {
            yX(mm) || yX(am) || "undefined" === am || (xm = encodeURIComponent((mm => mm instanceof File)(mm) ? mm.name : mm.toString()), Qm = encodeURIComponent(am), Xm[Xm.length] = Qm + "=" + xm)
          })), Xm.join(am)
        }(xm);
        if (KX(xm)) try {
          return JSON.stringify(xm)
        } catch (xm) {
          return "[SessionReplay] Failed to stringify response object"
        }
        return "[SessionReplay] Cannot read body of type " + toString.call(xm)
      }

      function AO(mm, xm) {
        let {
          entry: Qm,
          method: Xm,
          status: Om,
          networkRequest: nm,
          isInitial: gm,
          start: Ym,
          end: cm,
          url: Km,
          initiatorType: ym
        } = xm;
        Ym = Qm ? Qm.startTime : Ym, cm = Qm ? Qm.responseEnd : cm;
        const em = Math.floor(Date.now() - mm.performance.now()),
          Fm = Math.floor(em + (Ym || 0)),
          bm = [am(am({}, Qm ? JSON.parse(JSON.stringify(Qm.toJSON())) : {
            name: Km
          }), {}, {
            startTime: yX(Ym) ? void 0 : Math.round(Ym),
            endTime: yX(cm) ? void 0 : Math.round(cm),
            timeOrigin: em,
            timestamp: Fm,
            method: Xm,
            initiatorType: ym || (Qm ? Qm.initiatorType : void 0),
            status: Om,
            requestHeaders: nm.requestHeaders,
            requestBody: nm.requestBody,
            responseHeaders: nm.responseHeaders,
            responseBody: nm.responseBody,
            isInitial: gm
          })];
        if ((mm => !FX(mm) && ("navigation" === mm.entryType || "resource" === mm.entryType))(Qm))
          for (const am of Qm.serverTiming || []) bm.push({
            timeOrigin: em,
            timestamp: Fm,
            startTime: Math.round(Qm.startTime),
            name: am.name,
            duration: am.duration,
            entryType: "serverTiming"
          });
        return bm
      }
      const ZO = ["video/", "audio/"];

      function kO(mm) {
        return KX(mm) && cX(mm.getReader) && cX(mm.tee)
      }
      const oO = "[SessionReplay] Timeout while trying to read body",
        SO = "[SessionReplay] Failed to read body";

      function TO(mm) {
        return `${SO}: ${mm}`
      }

      function rO(mm) {
        return `[SessionReplay] Body too large to record (> ${mm} bytes)`
      }

      function dO(mm, xm) {
        if (!xm.streamNetworkBody) return function(mm) {
          return new Promise((xm => {
            const Qm = setTimeout((() => xm(oO)), 500);
            try {
              mm.clone().text().then((mm => xm(mm)), (mm => xm(TO(mm)))).finally((() => clearTimeout(Qm)))
            } catch (mm) {
              clearTimeout(Qm), xm(SO)
            }
          }))
        }(mm);
        const Qm = HX(xm);
        return function(mm, xm) {
          try {
            var Qm, am;
            const Xm = null === (Qm = mm.headers) || void 0 === Qm || null === (am = Qm.get) || void 0 === am ? void 0 : am.call(Qm, "content-length");
            if (!Xm) return !1;
            const Om = parseInt(Xm, 10);
            return Number.isFinite(Om) && Om > xm
          } catch (mm) {
            return !1
          }
        }(mm, Qm) ? Promise.resolve(rO(Qm)) : function(mm, xm) {
          return new Promise((Qm => {
            let am, Xm = !1;

            function Om() {
              try {
                null == am || am.cancel().catch((() => {}))
              } catch (mm) {}
            }

            function nm(mm) {
              Xm || (Xm = !0, clearTimeout(gm), Om(), Qm(mm))
            }
            const gm = setTimeout((() => nm(oO)), 500);
            let Ym;
            try {
              Ym = mm.clone()
            } catch (mm) {
              return void nm(SO)
            }
            const cm = Ym.body;
            if (!kO(cm) || "undefined" == typeof TextDecoder) {
              try {
                Ym.text().then((mm => nm(mm)), (mm => nm(TO(mm))))
              } catch (mm) {
                nm(SO)
              }
              return
            }
            try {
              am = cm.getReader()
            } catch (mm) {
              return void nm(SO)
            }
            const Km = [];
            let ym = 0;
            ! function mm() {
              am.read().then((Qm => {
                let {
                  done: am,
                  value: gm
                } = Qm;
                if (Xm) Om();
                else if (am) nm((new TextDecoder).decode(function(mm, xm) {
                  const Qm = new Uint8Array(xm);
                  let am = 0;
                  for (const Xm of mm) Qm.set(Xm, am), am += Xm.byteLength;
                  return Qm
                }(Km, ym)));
                else {
                  if (gm) {
                    if (ym + gm.byteLength > xm) return void nm(rO(xm));
                    ym += gm.byteLength, Km.push(gm)
                  }
                  mm()
                }
              }), (mm => nm(TO(mm))))
            }()
          }))
        }(mm, Qm)
      }

      function sO(mm) {
        return GO.apply(this, arguments)
      }

      function GO() {
        return (GO = Om((function*(mm) {
          let {
            r: xm,
            options: Qm,
            url: am
          } = mm;
          const {
            hostname: Xm,
            isHostDenied: Om
          } = pX(am, Qm);
          return Om ? Promise.resolve(Xm + " is in deny list") : dO(xm, Qm)
        }))).apply(this, arguments)
      }

      function fO(mm) {
        return hO.apply(this, arguments)
      }

      function hO() {
        return (hO = Om((function*(mm) {
          let {
            r: xm,
            options: Qm,
            url: am
          } = mm;
          const Xm = function(mm) {
            let {
              r: xm,
              options: Qm,
              url: am
            } = mm;
            var Xm;
            if ("chunked" === xm.headers.get("Transfer-Encoding")) return "Chunked Transfer-Encoding is not supported";
            const Om = null === (Xm = xm.headers.get("Content-Type")) || void 0 === Xm ? void 0 : Xm.toLowerCase(),
              nm = ZO.some((mm => null == Om ? void 0 : Om.startsWith(mm)));
            if (Om && nm) return `Content-Type ${Om} is not supported`;
            const {
              hostname: gm,
              isHostDenied: Ym
            } = pX(am, Qm);
            return Ym ? gm + " is in deny list" : null
          }({
            r: xm,
            options: Qm,
            url: am
          });
          return FX(Xm) ? dO(xm, Qm) : Promise.resolve(Xm)
        }))).apply(this, arguments)
      }
      let UO = null;

      function NO(mm, xm, Qm) {
        if (!("performance" in xm)) return () => {};
        if (UO) return vO.warn("Network observer already initialised, doing nothing"), () => {};
        const Xm = Qm ? Object.assign({}, mO, Qm) : mO;
        let nm = !0,
          gm = !1;
        const Ym = xm => {
            if (!nm) return;
            const Qm = [];
            let Om = !1;
            xm.requests.forEach((mm => {
              const xm = "serverTiming" === mm.entryType;
              if (xm && Om) return;
              let am;
              try {
                am = Xm.maskRequestFn(mm)
              } catch (mm) {
                return gm || (gm = !0, vO.warn("Network capture masking callback failed; dropping the record. Further masking failures will not be logged for this observer.")), void(xm || (Om = !0))
              }
              xm || (Om = !am || (mm => !!mm && YO.has(mm))(am)), am && Qm.push(am)
            })), Qm.length > 0 && mm(am(am({}, xm), {}, {
              requests: Qm
            }))
          },
          cm = function(mm, xm, Qm) {
            try {
              mm({
                requests: FO(xm, Qm).flatMap((mm => AO(xm, {
                  entry: mm,
                  method: void 0,
                  status: void 0,
                  networkRequest: {},
                  isInitial: !0
                }))),
                isInitial: !0
              })
            } catch (mm) {
              vO.error("Failed to capture initial performance entries for network capture", mm)
            }
            const am = xm.PerformanceObserver,
              Xm = null == am ? void 0 : am.supportedEntryTypes;
            if (!am || !vX(Xm)) return;
            const Om = Xm.filter((mm => Qm.performanceEntryTypeToObserve.includes(mm)));
            if (!Om.length) return;
            const nm = new am((am => {
              mm({
                requests: am.getEntries().filter((mm => cO(mm) || KO(mm) && Qm.initiatorTypes.includes(mm.initiatorType) && (mm => !Qm.recordBody && !Qm.recordHeaders || "xmlhttprequest" !== mm.initiatorType && "fetch" !== mm.initiatorType)(mm))).flatMap((mm => AO(xm, {
                  entry: mm,
                  method: void 0,
                  status: void 0,
                  networkRequest: {}
                })))
              })
            }));
            return nm.observe({
              entryTypes: Om
            }), () => {
              nm.disconnect()
            }
          }(Ym, xm, Xm),
          Km = Xm.recordHeaders || Xm.recordBody;
        if (!cm && !Km) return nm = !1, yO;
        let ym = () => {},
          em = () => {};
        return Km && (ym = function(mm, xm, Qm) {
          if (!Qm.initiatorTypes.includes("xmlhttprequest")) return () => {};
          const am = bO("request", Qm.recordHeaders),
            Xm = bO("response", Qm.recordHeaders),
            Om = BX(xm.XMLHttpRequest.prototype, "open", (Om => function(nm, gm) {
              let Ym = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
                cm = arguments.length > 3 ? arguments[3] : void 0,
                Km = arguments.length > 4 ? arguments[4] : void 0;
              const ym = this;
              try {
                const Om = new Request(gm),
                  Ym = {};
                let cm, Km;
                const em = {},
                  Fm = ym.setRequestHeader.bind(ym);
                ym.setRequestHeader = (mm, xm) => (em[mm] = xm, Fm(mm, xm)), am && (Ym.requestHeaders = em);
                const bm = ym.send.bind(ym);
                ym.send = mm => (uO({
                  type: "request",
                  headers: em,
                  url: gm,
                  recordBody: Qm.recordBody
                }) && (Ym.requestBody = JO({
                  body: mm,
                  options: Qm,
                  url: gm
                })), cm = xm.performance.now(), bm(mm));
                const Vm = () => {
                    ym.removeEventListener("readystatechange", Dm), ym.removeEventListener("error", Vm), ym.removeEventListener("abort", Vm), ym.removeEventListener("timeout", Vm)
                  },
                  Dm = () => {
                    if (ym.readyState !== ym.DONE) return;
                    Vm(), Km = xm.performance.now();
                    const am = {};
                    ym.getAllResponseHeaders().trim().split(/[\r\n]+/).forEach((mm => {
                      const xm = mm.split(": "),
                        Qm = xm.shift(),
                        Xm = xm.join(": ");
                      Qm && (am[Qm] = Xm)
                    })), Xm && (Ym.responseHeaders = am), uO({
                      type: "response",
                      headers: am,
                      url: gm,
                      recordBody: Qm.recordBody
                    }) && (Ym.responseBody = JO({
                      body: ym.response,
                      options: Qm,
                      url: gm
                    })), PO(xm, "xmlhttprequest", Om.url, cm, Km).then((Qm => {
                      mm({
                        requests: AO(xm, {
                          entry: Qm,
                          method: nm,
                          status: null == ym ? void 0 : ym.status,
                          networkRequest: Ym,
                          start: cm,
                          end: Km,
                          url: gm.toString(),
                          initiatorType: "xmlhttprequest"
                        })
                      })
                    })).catch((() => {}))
                  };
                ym.addEventListener("readystatechange", Dm), ym.addEventListener("error", Vm), ym.addEventListener("abort", Vm), ym.addEventListener("timeout", Vm)
              } catch (mm) {
                vO.error("Failed to instrument XHR for network capture", mm)
              }
              Om.call(ym, nm, gm.toString(), Ym, cm, Km)
            }));
          return () => {
            Om()
          }
        }(Ym, xm, Xm), em = !0 === Xm.captureFetchSynchronously ? function(mm, xm, Qm) {
          if (!Qm.initiatorTypes.includes("fetch")) return () => {};
          const am = bO("request", Qm.recordHeaders),
            Xm = bO("response", Qm.recordHeaders),
            nm = BX(xm, "fetch", (nm => function(gm, Ym) {
              let cm;
              try {
                cm = new Request(gm, Ym)
              } catch (mm) {
                vO.error("Failed to instrument fetch for network capture", mm);
                try {
                  return Promise.resolve(nm(gm, Ym))
                } catch (mm) {
                  return new Promise(((Qm, am) => am(mm)))
                }
              }
              const Km = {};
              let ym, em;
              const Fm = Om((function*() {
                  try {
                    const mm = {};
                    cm.headers.forEach(((xm, Qm) => {
                      mm[Qm] = xm
                    })), am && (Km.requestHeaders = mm), !kO(null == Ym ? void 0 : Ym.body) && uO({
                      type: "request",
                      headers: mm,
                      url: gm,
                      recordBody: Qm.recordBody
                    }) && (Km.requestBody = yield sO({
                      r: cm,
                      options: Qm,
                      url: gm
                    }))
                  } catch (mm) {
                    vO.error("Failed to record fetch request for network capture", mm)
                  }
                }))(),
                bm = (Vm = Om((function*(mm) {
                  try {
                    const xm = {};
                    mm.headers.forEach(((mm, Qm) => {
                      xm[Qm] = mm
                    })), Xm && (Km.responseHeaders = xm), uO({
                      type: "response",
                      headers: xm,
                      url: gm,
                      recordBody: Qm.recordBody
                    }) && (Km.responseBody = yield fO({
                      r: mm,
                      options: Qm,
                      url: gm
                    }))
                  } catch (mm) {
                    vO.error("Failed to record fetch response for network capture", mm)
                  }
                })), function(mm) {
                  return Vm.apply(this, arguments)
                });
              var Vm;
              try {
                ym = xm.performance.now()
              } catch (mm) {}
              let Dm;
              try {
                Dm = VO(gm) ? nm(cm) : nm(gm, Ym)
              } catch (mm) {
                Dm = new Promise(((Qm, am) => am(mm)))
              }
              const um = Promise.resolve(Dm).then((mm => {
                try {
                  em = xm.performance.now()
                } catch (mm) {}
                return {
                  status: "fulfilled",
                  response: mm
                }
              }), (mm => ({
                status: "rejected",
                error: mm
              })));
              return Om((function*() {
                let Qm;
                try {
                  yield Fm;
                  const mm = yield um;
                  if ("rejected" === mm.status) throw mm.error;
                  return Qm = mm.response, yield bm(Qm), Qm
                } finally {
                  (am = Qm, PO(xm, "fetch", cm.url, ym, em).then((Qm => {
                    mm({
                      requests: AO(xm, {
                        entry: Qm,
                        method: cm.method,
                        status: null == am ? void 0 : am.status,
                        networkRequest: Km,
                        start: ym,
                        end: em,
                        url: cm.url,
                        initiatorType: "fetch"
                      })
                    })
                  }))).catch((() => {}))
                }
                var am
              }))()
            }));
          return () => {
            nm()
          }
        }(Ym, xm, Xm) : function(mm, xm, Qm) {
          if (!Qm.initiatorTypes.includes("fetch")) return () => {};
          const am = bO("request", Qm.recordHeaders),
            Xm = bO("response", Qm.recordHeaders),
            nm = BX(xm, "fetch", (nm => function() {
              var gm = Om((function*(Om, gm) {
                let Ym, cm;
                try {
                  Ym = new Request(Om, gm)
                } catch (mm) {
                  return vO.error("Failed to instrument fetch for network capture", mm), nm(Om, gm)
                }
                const Km = {};
                let ym, em;
                try {
                  try {
                    const mm = {};
                    Ym.headers.forEach(((xm, Qm) => {
                      mm[Qm] = xm
                    })), am && (Km.requestHeaders = mm), !kO(null == gm ? void 0 : gm.body) && uO({
                      type: "request",
                      headers: mm,
                      url: Om,
                      recordBody: Qm.recordBody
                    }) && (Km.requestBody = yield sO({
                      r: Ym,
                      options: Qm,
                      url: Om
                    }))
                  } catch (mm) {
                    vO.error("Failed to record fetch request for network capture", mm)
                  }
                  ym = xm.performance.now(), cm = VO(Om) ? yield nm(Ym): yield nm(Om, gm), em = xm.performance.now();
                  try {
                    const mm = {};
                    cm.headers.forEach(((xm, Qm) => {
                      mm[Qm] = xm
                    })), Xm && (Km.responseHeaders = mm), uO({
                      type: "response",
                      headers: mm,
                      url: Om,
                      recordBody: Qm.recordBody
                    }) && (Km.responseBody = yield fO({
                      r: cm,
                      options: Qm,
                      url: Om
                    }))
                  } catch (mm) {
                    vO.error("Failed to record fetch response for network capture", mm)
                  }
                  return cm
                } finally {
                  PO(xm, "fetch", Ym.url, ym, em).then((Qm => {
                    mm({
                      requests: AO(xm, {
                        entry: Qm,
                        method: Ym.method,
                        status: null == cm ? void 0 : cm.status,
                        networkRequest: Km,
                        start: ym,
                        end: em,
                        url: Ym.url,
                        initiatorType: "fetch"
                      })
                    })
                  })).catch((() => {}))
                }
              }));
              return function(mm, xm) {
                return gm.apply(this, arguments)
              }
            }()));
          return () => {
            nm()
          }
        }(Ym, xm, Xm)), UO = () => {
          nm = !1, null == cm || cm(), ym(), em(), UO = null
        }, UO
      }
      const wO = "$replay_override_sampling",
        IO = "$replay_override_linked_flag",
        EO = "$replay_override_url_trigger",
        BO = "$replay_override_event_trigger",
        pO = "$session_is_sampled",
        lO = "$session_recording_url_trigger_activated_session",
        MO = "$session_recording_event_trigger_activated_session",
        iO = "$posthog_sr_group_event_trigger_",
        WO = "$posthog_sr_group_url_trigger_",
        jO = "$sess_rec_flush_size",
        qO = "$sdk_debug_replay_event_trigger_status",
        zO = "$sdk_debug_replay_linked_flag_trigger_status",
        LO = "$sdk_debug_replay_matched_recording_trigger_groups",
        CO = "$sdk_debug_replay_pending_trigger_conditions",
        RO = "$sdk_debug_replay_remote_trigger_matching_config",
        HO = "$sdk_debug_replay_trigger_groups_count",
        mn = "$sdk_debug_replay_url_trigger_status",
        xn = "$sdk_debug_rrweb_attached",
        Qn = "$sdk_debug_rrweb_start_attempted",
        an = "$session_recording_start_reason",
        Xn = "disabled",
        On = "sampled",
        nn = "active",
        gn = "buffering",
        Yn = "paused",
        vn = "rrweb_error",
        cn = "trigger_activated",
        Kn = "trigger_pending",
        yn = "trigger_disabled";

      function en(mm, xm, Qm, am, Xm, Om) {
        return 0 === xm ? yn : (null == mm ? void 0 : mm.get_property(Qm ? am + Qm : Xm)) === Om ? cn : Kn
      }

      function Fn(mm, xm, Qm) {
        return xm.some((xm => {
          var am;
          return "regex" === xm.matching && (null !== (am = null == Qm ? void 0 : Qm.get(xm.url)) && void 0 !== am ? am : new RegExp(xm.url)).test(mm)
        }))
      }

      function bn(mm) {
        return mm.includes("trigger_activated") ? cn : mm.includes("trigger_pending") ? Kn : yn
      }

      function Vn(mm) {
        const xm = new Set(mm);
        switch (xm.delete(yn), xm.size) {
          case 0:
            return yn;
          case 1:
            return Array.from(xm)[0];
          default:
            return Kn
        }
      }
      var Dn = class {
          constructor(mm) {
            this.q = mm
          }
          triggerStatus(mm) {
            return bn(this.q.map((xm => xm.triggerStatus(mm))))
          }
          triggerStatusNoSideEffects(mm) {
            return bn(this.q.map((xm => xm.triggerStatusNoSideEffects(mm))))
          }
          stop() {
            this.q.forEach((mm => mm.stop()))
          }
        },
        un = class {
          constructor(mm) {
            this.q = mm
          }
          triggerStatus(mm) {
            return Vn(this.q.map((xm => xm.triggerStatus(mm))))
          }
          triggerStatusNoSideEffects(mm) {
            return Vn(this.q.map((xm => xm.triggerStatusNoSideEffects(mm))))
          }
          stop() {
            this.q.forEach((mm => mm.stop()))
          }
        },
        Pn = class {
          triggerStatus() {
            return this.triggerStatusNoSideEffects()
          }
          triggerStatusNoSideEffects() {
            return cn
          }
          stop() {}
        };
      const tn = mm => "sessionRecording" in mm;
      var Jn = class {
          constructor(mm, xm) {
            this._instance = mm, this.j = [], this.B = [], this.H = new Map, this.U = new Map, this.W = "", this.urlBlocked = !1, this.V = xm
          }
          onConfig(mm) {
            var xm, Qm;
            this.j = (tn(mm) ? KX(mm.sessionRecording) ? null === (xm = mm.sessionRecording) || void 0 === xm ? void 0 : xm.urlTriggers : [] : null == mm ? void 0 : mm.urlTriggers) || [], this.B = (tn(mm) ? KX(mm.sessionRecording) ? null === (Qm = mm.sessionRecording) || void 0 === Qm ? void 0 : Qm.urlBlocklist : [] : null == mm ? void 0 : mm.urlBlocklist) || [], this.G()
          }
          G() {
            this.H.clear(), this.U.clear();
            for (const mm of this.j)
              if ("regex" === mm.matching && !this.H.has(mm.url)) try {
                this.H.set(mm.url, new RegExp(mm.url))
              } catch (xm) {
                GX.error("Invalid URL trigger regex pattern:", mm.url, xm)
              }
            for (const mm of this.B)
              if ("regex" === mm.matching && !this.U.has(mm.url)) try {
                this.U.set(mm.url, new RegExp(mm.url))
              } catch (xm) {
                GX.error("Invalid URL blocklist regex pattern:", mm.url, xm)
              }
          }
          onRemoteConfig(mm) {
            this.onConfig(mm)
          }
          Z(mm) {
            return en(this._instance, this.j.length, this.V, WO, lO, mm)
          }
          triggerStatus(mm) {
            const xm = this.triggerStatusNoSideEffects(mm);
            return this._instance.register_for_session({
              [mn]: xm
            }), xm
          }
          triggerStatusNoSideEffects(mm) {
            return this.Z(mm)
          }
          isCurrentUrlBlocked() {
            const mm = lX(this._instance);
            if (!mm) return !1;
            try {
              return Fn(mm, this.B, this.U)
            } catch (mm) {
              return !0
            }
          }
          checkUrlBlocklist(mm, xm) {
            const Qm = lX(this._instance);
            if (!Qm) return;
            if (Qm === this.W) return;
            this.W = Qm;
            const am = this.urlBlocked,
              Xm = Fn(Qm, this.B, this.U);
            am && Xm || (Xm && !am ? mm() : !Xm && am && xm())
          }
          checkUrlTriggerConditions(mm, xm, Qm, am) {
            const Xm = lX(this._instance);
            if (!Xm) return;
            if (Xm === this.W) return;
            this.W = Xm;
            const Om = this.urlBlocked,
              nm = Fn(Xm, this.B, this.U);
            nm && !Om ? mm() : !nm && Om && xm();
            const gm = this.Z(am) === cn,
              Ym = Fn(Xm, this.j, this.H);
            !gm && Ym && Qm("url", Xm)
          }
          stop() {
            this.W = ""
          }
        },
        An = class {
          constructor(mm) {
            this._instance = mm, this.linkedFlag = null, this.linkedFlagSeen = !1, this.J = () => {}
          }
          triggerStatus() {
            const mm = this.triggerStatusNoSideEffects();
            return this._instance.register_for_session({
              [zO]: mm
            }), mm
          }
          triggerStatusNoSideEffects() {
            let mm = Kn;
            return bX(this.linkedFlag) && (mm = yn), this.linkedFlagSeen && (mm = cn), mm
          }
          onConfig(mm, xm) {
            var Qm;
            if (this.linkedFlag = (tn(mm) ? KX(mm.sessionRecording) ? null === (Qm = mm.sessionRecording) || void 0 === Qm ? void 0 : Qm.linkedFlag : null : null == mm ? void 0 : mm.linkedFlag) || null, !bX(this.linkedFlag) && !this.linkedFlagSeen) {
              const mm = eX(this.linkedFlag) ? this.linkedFlag : this.linkedFlag.flag,
                Qm = eX(this.linkedFlag) ? null : this.linkedFlag.variant;
              this.J = this._instance.onFeatureFlags(((am, Xm) => {
                let Om = !1;
                if (KX(Xm) && mm in Xm) {
                  const xm = Xm[mm];
                  Om = DX(xm) ? !0 === xm : Qm ? xm === Qm : !!xm
                }
                const nm = Om && !this.linkedFlagSeen;
                this.linkedFlagSeen = Om, nm && xm(mm, Qm)
              }))
            }
          }
          onRemoteConfig(mm, xm) {
            this.onConfig(mm, xm)
          }
          stop() {
            this.J()
          }
        },
        Zn = class {
          constructor(mm, xm) {
            this._instance = mm, this.K = [], this.V = xm
          }
          onConfig(mm) {
            var xm;
            this.K = (tn(mm) ? KX(mm.sessionRecording) ? null === (xm = mm.sessionRecording) || void 0 === xm ? void 0 : xm.eventTriggers : [] : null == mm ? void 0 : mm.eventTriggers) || []
          }
          onRemoteConfig(mm) {
            this.onConfig(mm)
          }
          X(mm) {
            return en(this._instance, this.K.length, this.V, iO, MO, mm)
          }
          triggerStatus(mm) {
            const xm = this.triggerStatusNoSideEffects(mm);
            return this._instance.register_for_session({
              [qO]: xm
            }), xm
          }
          triggerStatusNoSideEffects(mm) {
            return this.X(mm)
          }
          checkEventTriggerConditions(mm, xm, Qm) {
            if (0 === this.K.length) return;
            const am = this.X(Qm) === cn,
              Xm = this.K.includes(mm);
            !am && Xm && xm("event", mm)
          }
          stop() {}
        },
        kn = class {
          constructor(mm, xm, Qm) {
            if (this._instance = mm, this.group = xm, this.Y = new Jn(mm, xm.id), this.tt = new Zn(mm, xm.id), this.et = new An(mm), xm.conditions.events && xm.conditions.events.length > 0 || xm.conditions.urls && xm.conditions.urls.length > 0 || xm.conditions.flag) {
              const mm = (xm.conditions.events || []).map((mm => mm.name)),
                am = {
                  urlTriggers: xm.conditions.urls || [],
                  eventTriggers: mm,
                  linkedFlag: xm.conditions.flag || null,
                  urlBlocklist: []
                };
              this.Y.onConfig(am), this.tt.onConfig(am), this.et.onConfig(am, Qm);
              const Xm = [this.tt, this.Y, this.et];
              this.nt = "any" === xm.conditions.matchType ? new Dn(Xm) : new un(Xm)
            } else this.nt = new Pn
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
                status: xm
              } = mm;
              return xm === Kn
            })).map((mm => {
              let {
                label: xm
              } = mm;
              return xm
            }))
          }
          checkEventTriggerConditions(mm, xm, Qm) {
            this.tt.checkEventTriggerConditions(mm, xm, Qm)
          }
          checkUrlTriggerConditions(mm, xm, Qm, am) {
            this.Y.checkUrlTriggerConditions(mm, xm, Qm, am)
          }
          activateTrigger(mm, xm) {
            var Qm;
            const am = "url" === mm ? WO + this.group.id : iO + this.group.id;
            null === (Qm = this._instance.persistence) || void 0 === Qm || Qm.register({
              [am]: xm
            })
          }
          stop() {
            this.Y.stop(), this.tt.stop(), this.et.stop()
          }
        };

      function Sn(mm) {
        if (mm.rrwebError) return vn;
        if (!mm.receivedFlags) return gn;
        if (!mm.isRecordingEnabled) return Xn;
        if (mm.urlTriggerMatching.urlBlocked) return Yn;
        const xm = !0 === mm.isSampled,
          Qm = new Dn([mm.eventTriggerMatching, mm.urlTriggerMatching, mm.linkedFlagMatching]).triggerStatus(mm.sessionId);
        return xm ? On : "trigger_activated" === Qm ? nn : "trigger_pending" === Qm ? gn : !1 === mm.isSampled ? Xn : nn
      }

      function Tn(mm) {
        if (mm.rrwebError) return vn;
        if (!mm.receivedFlags) return gn;
        if (!mm.isRecordingEnabled) return Xn;
        if (mm.urlTriggerMatching.urlBlocked) return Yn;
        const xm = new un([mm.eventTriggerMatching, mm.urlTriggerMatching, mm.linkedFlagMatching]).triggerStatus(mm.sessionId),
          Qm = xm !== yn,
          am = DX(mm.isSampled);
        return Qm && "trigger_pending" === xm ? gn : Qm && "trigger_disabled" === xm || am && !mm.isSampled ? Xn : !0 === mm.isSampled ? On : nn
      }

      function rn() {
        const mm = [];
        return function(xm, Qm) {
          if (KX(Qm) || vX(Qm)) {
            for (; mm.length > 0 && mm[mm.length - 1] !== this;) mm.pop();
            return mm.includes(Qm) ? "[Circular]" : (mm.push(Qm), Qm)
          }
          return Qm
        }
      }

      function dn(mm) {
        try {
          const xm = JSON.stringify(mm, rn());
          return xm ? new Blob([xm]).size : 0
        } catch (mm) {
          return -1
        }
      }

      function sn(mm) {
        if (FX(mm)) return 4;
        if (yX(mm)) return 0;
        switch (typeof mm) {
          case "string":
            return mm.length + 2;
          case "number":
            return String(mm).length;
          case "boolean":
            return mm ? 4 : 5;
          case "object": {
            if (vX(mm)) {
              let xm = 2;
              for (let Qm = 0; mm.length > Qm; Qm++) {
                Qm > 0 && (xm += 1);
                const am = mm[Qm];
                xm += yX(am) || FX(am) ? 4 : sn(am)
              }
              return xm
            }
            const xm = mm;
            let Qm = 2,
              am = !0;
            for (const mm in xm) {
              if (!{}.hasOwnProperty.call(xm, mm)) continue;
              const Xm = xm[mm];
              yX(Xm) || (am || (Qm += 1), am = !1, Qm += mm.length + 3 + sn(Xm))
            }
            return Qm
          }
          default:
            return 0
        }
      }

      function Gn(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 6606028.8;
        if (mm.size >= xm && mm.data.length > 1) {
          const xm = Math.floor(mm.data.length / 2),
            Qm = mm.sizes.slice(0, xm),
            am = mm.sizes.slice(xm);
          return [Gn({
            size: Qm.reduce(((mm, xm) => mm + xm), 0),
            data: mm.data.slice(0, xm),
            sizes: Qm,
            sessionId: mm.sessionId,
            windowId: mm.windowId
          }), Gn({
            size: am.reduce(((mm, xm) => mm + xm), 0),
            data: mm.data.slice(xm),
            sizes: am,
            sessionId: mm.sessionId,
            windowId: mm.windowId
          })].flatMap((mm => mm))
        }
        return [mm]
      }
      var fn = Uint8Array,
        hn = Uint16Array,
        Un = Uint32Array,
        Nn = new fn([0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0, 0, 0, 0]),
        wn = new fn([0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13, 0, 0]),
        In = new fn([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]),
        En = function(mm, xm) {
          for (var Qm = new hn(31), am = 0; 31 > am; ++am) Qm[am] = xm += 1 << mm[am - 1];
          var Xm = new Un(Qm[30]);
          for (am = 1; 30 > am; ++am)
            for (var Om = Qm[am]; Qm[am + 1] > Om; ++Om) Xm[Om] = Om - Qm[am] << 5 | am;
          return [Qm, Xm]
        },
        Bn = En(Nn, 2),
        pn = Bn[1];
      Bn[0][28] = 258, pn[258] = 28;
      for (var Mn = En(wn, 0)[1], Wn = new hn(32768), jn = 0; 32768 > jn; ++jn) {
        var qn = (43690 & jn) >>> 1 | (21845 & jn) << 1;
        Wn[jn] = ((65280 & (qn = (61680 & (qn = (52428 & qn) >>> 2 | (13107 & qn) << 2)) >>> 4 | (3855 & qn) << 4)) >>> 8 | (255 & qn) << 8) >>> 1
      }
      var zn = function(mm, xm, Qm) {
          for (var am = mm.length, Xm = 0, Om = new hn(xm); am > Xm; ++Xm) ++Om[mm[Xm] - 1];
          var nm, gm = new hn(xm);
          for (Xm = 0; xm > Xm; ++Xm) gm[Xm] = gm[Xm - 1] + Om[Xm - 1] << 1;
          if (Qm) {
            nm = new hn(1 << xm);
            var Ym = 15 - xm;
            for (Xm = 0; am > Xm; ++Xm)
              if (mm[Xm])
                for (var cm = Xm << 4 | mm[Xm], Km = xm - mm[Xm], ym = gm[mm[Xm] - 1]++ << Km, em = ym | (1 << Km) - 1; em >= ym; ++ym) nm[Wn[ym] >>> Ym] = cm
          } else
            for (nm = new hn(am), Xm = 0; am > Xm; ++Xm) nm[Xm] = Wn[gm[mm[Xm] - 1]++] >>> 15 - mm[Xm];
          return nm
        },
        Ln = new fn(288);
      for (jn = 0; 144 > jn; ++jn) Ln[jn] = 8;
      for (jn = 144; 256 > jn; ++jn) Ln[jn] = 9;
      for (jn = 256; 280 > jn; ++jn) Ln[jn] = 7;
      for (jn = 280; 288 > jn; ++jn) Ln[jn] = 8;
      var Cn = new fn(32);
      for (jn = 0; 32 > jn; ++jn) Cn[jn] = 5;
      var Rn = zn(Ln, 9, 0),
        Hn = zn(Cn, 5, 0),
        mg = function(mm) {
          return (mm / 8 | 0) + (7 & mm && 1)
        },
        xg = function(mm, xm, Qm) {
          (null == xm || 0 > xm) && (xm = 0), (null == Qm || Qm > mm.length) && (Qm = mm.length);
          var am = new(mm instanceof hn ? hn : mm instanceof Un ? Un : fn)(Qm - xm);
          return am.set(mm.subarray(xm, Qm)), am
        },
        Qg = function(mm, xm, Qm) {
          var am = xm / 8 | 0;
          mm[am] |= Qm <<= 7 & xm, mm[am + 1] |= Qm >>> 8
        },
        ag = function(mm, xm, Qm) {
          var am = xm / 8 | 0;
          mm[am] |= Qm <<= 7 & xm, mm[am + 1] |= Qm >>> 8, mm[am + 2] |= Qm >>> 16
        },
        Xg = function(mm, xm) {
          for (var Qm = [], am = 0; mm.length > am; ++am) mm[am] && Qm.push({
            s: am,
            f: mm[am]
          });
          var Xm = Qm.length,
            Om = Qm.slice();
          if (!Xm) return [new fn(0), 0];
          if (1 == Xm) {
            var nm = new fn(Qm[0].s + 1);
            return nm[Qm[0].s] = 1, [nm, 1]
          }
          Qm.sort((function(mm, xm) {
            return mm.f - xm.f
          })), Qm.push({
            s: -1,
            f: 25001
          });
          var gm = Qm[0],
            Ym = Qm[1],
            cm = 0,
            Km = 1,
            ym = 2;
          for (Qm[0] = {
              s: -1,
              f: gm.f + Ym.f,
              l: gm,
              r: Ym
            }; Km != Xm - 1;) gm = Qm[Qm[ym].f > Qm[cm].f ? cm++ : ym++], Ym = Qm[cm != Km && Qm[ym].f > Qm[cm].f ? cm++ : ym++], Qm[Km++] = {
            s: -1,
            f: gm.f + Ym.f,
            l: gm,
            r: Ym
          };
          var em = Om[0].s;
          for (am = 1; Xm > am; ++am) Om[am].s > em && (em = Om[am].s);
          var Fm = new hn(em + 1),
            bm = Og(Qm[Km - 1], Fm, 0);
          if (bm > xm) {
            am = 0;
            var Vm = 0,
              Dm = bm - xm,
              um = 1 << Dm;
            for (Om.sort((function(mm, xm) {
                return Fm[xm.s] - Fm[mm.s] || mm.f - xm.f
              })); Xm > am; ++am) {
              var Pm = Om[am].s;
              if (xm >= Fm[Pm]) break;
              Vm += um - (1 << bm - Fm[Pm]), Fm[Pm] = xm
            }
            for (Vm >>>= Dm; Vm > 0;) {
              var tm = Om[am].s;
              xm > Fm[tm] ? Vm -= 1 << xm - Fm[tm]++ - 1 : ++am
            }
            for (; am >= 0 && Vm; --am) {
              var Jm = Om[am].s;
              Fm[Jm] == xm && (--Fm[Jm], ++Vm)
            }
            bm = xm
          }
          return [new fn(Fm), bm]
        },
        Og = function(mm, xm, Qm) {
          return -1 == mm.s ? Math.max(Og(mm.l, xm, Qm + 1), Og(mm.r, xm, Qm + 1)) : xm[mm.s] = Qm
        },
        ng = function(mm) {
          for (var xm = mm.length; xm && !mm[--xm];);
          for (var Qm = new hn(++xm), am = 0, Xm = mm[0], Om = 1, nm = function(mm) {
              Qm[am++] = mm
            }, gm = 1; xm >= gm; ++gm)
            if (mm[gm] == Xm && gm != xm) ++Om;
            else {
              if (!Xm && Om > 2) {
                for (; Om > 138; Om -= 138) nm(32754);
                Om > 2 && (nm(Om > 10 ? Om - 11 << 5 | 28690 : Om - 3 << 5 | 12305), Om = 0)
              } else if (Om > 3) {
                for (nm(Xm), --Om; Om > 6; Om -= 6) nm(8304);
                Om > 2 && (nm(Om - 3 << 5 | 8208), Om = 0)
              }
              for (; Om--;) nm(Xm);
              Om = 1, Xm = mm[gm]
            } return [Qm.subarray(0, am), xm]
        },
        gg = function(mm, xm) {
          for (var Qm = 0, am = 0; xm.length > am; ++am) Qm += mm[am] * xm[am];
          return Qm
        },
        Yg = function(mm, xm, Qm) {
          var am = Qm.length,
            Xm = mg(xm + 2);
          mm[Xm] = 255 & am, mm[Xm + 1] = am >>> 8, mm[Xm + 2] = 255 ^ mm[Xm], mm[Xm + 3] = 255 ^ mm[Xm + 1];
          for (var Om = 0; am > Om; ++Om) mm[Xm + Om + 4] = Qm[Om];
          return 8 * (Xm + 4 + am)
        },
        vg = function(mm, xm, Qm, am, Xm, Om, nm, gm, Ym, cm, Km) {
          Qg(xm, Km++, Qm), ++Xm[256];
          for (var ym = Xg(Xm, 15), em = ym[0], Fm = ym[1], bm = Xg(Om, 15), Vm = bm[0], Dm = bm[1], um = ng(em), Pm = um[0], tm = um[1], Jm = ng(Vm), Am = Jm[0], Zm = Jm[1], km = new hn(19), om = 0; Pm.length > om; ++om) km[31 & Pm[om]]++;
          for (om = 0; Am.length > om; ++om) km[31 & Am[om]]++;
          for (var Sm = Xg(km, 7), Tm = Sm[0], rm = Sm[1], dm = 19; dm > 4 && !Tm[In[dm - 1]]; --dm);
          var sm, Gm, fm, hm, Um = cm + 5 << 3,
            Nm = gg(Xm, Ln) + gg(Om, Cn) + nm,
            wm = gg(Xm, em) + gg(Om, Vm) + nm + 14 + 3 * dm + gg(km, Tm) + (2 * km[16] + 3 * km[17] + 7 * km[18]);
          if (Nm >= Um && wm >= Um) return Yg(xm, Km, mm.subarray(Ym, Ym + cm));
          if (Qg(xm, Km, 1 + (Nm > wm)), Km += 2, Nm > wm) {
            sm = zn(em, Fm, 0), Gm = em, fm = zn(Vm, Dm, 0), hm = Vm;
            var Im = zn(Tm, rm, 0);
            for (Qg(xm, Km, tm - 257), Qg(xm, Km + 5, Zm - 1), Qg(xm, Km + 10, dm - 4), Km += 14, om = 0; dm > om; ++om) Qg(xm, Km + 3 * om, Tm[In[om]]);
            Km += 3 * dm;
            for (var Em = [Pm, Am], Bm = 0; 2 > Bm; ++Bm) {
              var pm = Em[Bm];
              for (om = 0; pm.length > om; ++om) Qg(xm, Km, Im[lm = 31 & pm[om]]), Km += Tm[lm], lm > 15 && (Qg(xm, Km, pm[om] >>> 5 & 127), Km += pm[om] >>> 12)
            }
          } else sm = Rn, Gm = Ln, fm = Hn, hm = Cn;
          for (om = 0; gm > om; ++om)
            if (am[om] > 255) {
              var lm;
              ag(xm, Km, sm[257 + (lm = am[om] >>> 18 & 31)]), Km += Gm[lm + 257], lm > 7 && (Qg(xm, Km, am[om] >>> 23 & 31), Km += Nn[lm]);
              var Mm = 31 & am[om];
              ag(xm, Km, fm[Mm]), Km += hm[Mm], Mm > 3 && (ag(xm, Km, am[om] >>> 5 & 8191), Km += wn[Mm])
            } else ag(xm, Km, sm[am[om]]), Km += Gm[am[om]];
          return ag(xm, Km, sm[256]), Km + Gm[256]
        },
        cg = new Un([65540, 131080, 131088, 131104, 262176, 1048704, 1048832, 2114560, 2117632]),
        Kg = (new fn(0), function() {
          for (var mm = new Un(256), xm = 0; 256 > xm; ++xm) {
            for (var Qm = xm, am = 9; --am;) Qm = (1 & Qm && 3988292384) ^ Qm >>> 1;
            mm[xm] = Qm
          }
          return mm
        }()),
        yg = function(mm, xm, Qm) {
          for (; Qm; ++xm) mm[xm] = Qm, Qm >>>= 8
        };

      function eg(mm, xm) {
        var Qm = "";
        if (!xm && "undefined" != typeof TextDecoder) return (new TextDecoder).decode(mm);
        for (var am = 0; mm.length > am;) {
          var Xm = mm[am++];
          128 > Xm || xm ? Qm += String.fromCharCode(Xm) : 224 > Xm ? Qm += String.fromCharCode((31 & Xm) << 6 | 63 & mm[am++]) : 240 > Xm ? Qm += String.fromCharCode((15 & Xm) << 12 | (63 & mm[am++]) << 6 | 63 & mm[am++]) : (Xm = ((15 & Xm) << 18 | (63 & mm[am++]) << 12 | (63 & mm[am++]) << 6 | 63 & mm[am++]) - 65536, Qm += String.fromCharCode(55296 | Xm >> 10, 56320 | 1023 & Xm))
        }
        return Qm
      }
      var Fg = class {
        constructor(mm) {
          let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          var Qm, am, Xm, Om;
          this._rrweb = mm, this.it = xm, this.rt = {}, this.ot = Date.now(), this.st = -1 / 0, this.ut = () => {
            const mm = Date.now(),
              xm = mm - this.ot;
            xm > 0 ? (this.ct = Math.min(this.dt, this.ct + xm / 1e3 * this.ht), this.ot = mm) : this.ot = mm
          }, this.ft = mm => {
            if (!this.rt[mm]) {
              var xm, Qm;
              this.rt[mm] = !0;
              const am = this.vt(mm);
              null === (xm = (Qm = this.it).onBlockedNode) || void 0 === xm || xm.call(Qm, mm, am)
            }
          }, this.yt = mm => {
            const xm = this.vt(mm);
            if ("svg" !== (null == xm ? void 0 : xm.nodeName) && xm instanceof Element) {
              const mm = xm.closest("svg");
              if (mm) return [this._rrweb.mirror.getId(mm), mm]
            }
            return [mm, xm]
          }, this.vt = mm => this._rrweb.mirror.getNode(mm), this.bt = mm => {
            var xm, Qm, am, Xm, Om, nm, gm, Ym;
            return (null !== (xm = null === (Qm = mm.removes) || void 0 === Qm ? void 0 : Qm.length) && void 0 !== xm ? xm : 0) + (null !== (am = null === (Xm = mm.attributes) || void 0 === Xm ? void 0 : Xm.length) && void 0 !== am ? am : 0) + (null !== (Om = null === (nm = mm.texts) || void 0 === nm ? void 0 : nm.length) && void 0 !== Om ? Om : 0) + (null !== (gm = null === (Ym = mm.adds) || void 0 === Ym ? void 0 : Ym.length) && void 0 !== gm ? gm : 0)
          }, this.throttleMutations = mm => {
            if (3 !== mm.type || 0 !== mm.data.source) return mm;
            const xm = mm.data,
              Qm = this.bt(xm);
            if (xm.attributes) {
              const mm = xm.attributes.length;
              xm.attributes = xm.attributes.filter((mm => {
                const [xm] = this.yt(mm.id);
                return !this.wt.consumeRateLimit(xm) && mm
              }));
              const Qm = mm - xm.attributes.length;
              var am, Xm;
              Qm > 0 && (null === (am = (Xm = this.it).onDroppedAttributeMutations) || void 0 === am || am.call(Xm, Qm))
            }
            const Om = this.bt(xm);
            if (0 === Om && Qm !== Om) return;
            if (this.kt) return mm;
            this.ut();
            const nm = sn(mm);
            var gm, Ym;
            return nm > this.ct ? (null === (gm = (Ym = this.it).onDroppedOversizedMutation) || void 0 === gm || gm.call(Ym, nm), void this._t()) : (this.ct -= nm, mm)
          }, this._t = () => {
            if (this.St) return;
            const mm = Math.max(0, this.xt - (Date.now() - this.st));
            this.St = setTimeout((() => {
              var mm, xm;
              this.St = void 0, this.st = Date.now(), null === (mm = (xm = this.it).requestFullSnapshot) || void 0 === mm || mm.call(xm)
            }), mm)
          }, this.wt = new tX({
            bucketSize: null !== (Qm = this.it.bucketSize) && void 0 !== Qm ? Qm : 100,
            refillRate: null !== (am = this.it.refillRate) && void 0 !== am ? am : 10,
            refillInterval: 1e3,
            I: this.ft,
            A: GX
          }), this.dt = null !== (Xm = this.it.bytesBucketSize) && void 0 !== Xm ? Xm : 0, this.ht = null !== (Om = this.it.bytesRefillRate) && void 0 !== Om ? Om : 25600, this.kt = !Number.isFinite(this.dt) || 0 >= this.dt, this.ct = this.dt;
          const nm = this.it.resyncIntervalMs;
          this.xt = VX(nm) && Number.isFinite(nm) && nm > 0 ? nm : 3e5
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
        return VX(mm) && isFinite(mm) && Math.floor(mm) === mm
      }), mX && !yX(mX.crypto) && crypto;
      let bg = null;
      const Vg = {
        At() {
          if (!FX(bg)) return bg;
          if (bg = !0, yX(mX)) bg = !1;
          else try {
            const mm = "__support__";
            Vg.$t(mm, "xyz"), '"xyz"' !== Vg.Ot(mm) && (bg = !1), Vg.Pt(mm)
          } catch (mm) {
            bg = !1
          }
          return bg
        },
        Lt(mm) {
          GX.error("sessionStorage error: ", mm)
        },
        Ot(mm) {
          try {
            return null == mX ? void 0 : mX.sessionStorage.getItem(mm)
          } catch (mm) {
            Vg.Lt(mm)
          }
          return null
        },
        Dt(mm) {
          try {
            return JSON.parse(Vg.Ot(mm)) || null
          } catch (mm) {}
          return null
        },
        $t(mm, xm) {
          try {
            return null == mX || mX.sessionStorage.setItem(mm, JSON.stringify(xm)), !0
          } catch (mm) {
            Vg.Lt(mm)
          }
          return !1
        },
        Pt(mm) {
          try {
            null == mX || mX.sessionStorage.removeItem(mm)
          } catch (mm) {
            Vg.Lt(mm)
          }
        }
      };
      dX.DEBUG = !1, dX.LIB_VERSION = "1.438.7", dX.LIB_NAME = "web";
      var Dg = dX,
        ug = class {
          constructor(mm) {
            if (!mm.persistence) throw new Error("it is not valid to not have persistence and be this far into setting up the application");
            this.Ft = mm.get_property.bind(mm), this.Nt = mm.persistence.set_property.bind(mm.persistence)
          }
          trackSize(mm, xm) {
            this.Nt(jO, {
              sessionId: mm,
              size: this.currentTrackedSize(mm) + xm
            })
          }
          currentTrackedSize(mm) {
            const xm = this.Ft(jO);
            return KX(Qm = xm) && eX(Qm.sessionId) && VX(Qm.size) && xm.sessionId === mm ? xm.size : 0;
            var Qm
          }
        };

      function Pg(mm, xm) {
        return function(mm) {
          let xm = 0;
          for (let Qm = 0; mm.length > Qm; Qm++) xm = (xm << 5) - xm + mm.charCodeAt(Qm), xm |= 0;
          return Math.abs(xm)
        }(mm) % 100 < PX(100 * xm, 0, 100, GX)
      }
      const tg = (mm, xm) => {
          if (!(mm => {
              try {
                new RegExp(mm)
              } catch (mm) {
                return !1
              }
              return !0
            })(xm)) return !1;
          try {
            return new RegExp(xm).test(mm)
          } catch (mm) {
            return !1
          }
        },
        Jg = mm => mm.toLowerCase(),
        Ag = {
          exact: (mm, xm) => xm.some((xm => mm.some((mm => xm === mm)))),
          is_not: (mm, xm) => xm.every((xm => mm.every((mm => xm !== mm)))),
          regex: (mm, xm) => xm.some((xm => mm.some((mm => tg(xm, mm))))),
          not_regex: (mm, xm) => xm.every((xm => mm.every((mm => !tg(xm, mm))))),
          icontains: (mm, xm) => xm.map(Jg).some((xm => mm.map(Jg).some((mm => xm.includes(mm))))),
          not_icontains: (mm, xm) => xm.map(Jg).every((xm => mm.map(Jg).every((mm => !xm.includes(mm))))),
          gt: (mm, xm) => xm.some((xm => {
            const Qm = parseFloat(xm);
            return !isNaN(Qm) && mm.some((mm => Qm > parseFloat(mm)))
          })),
          lt: (mm, xm) => xm.some((xm => {
            const Qm = parseFloat(xm);
            return !isNaN(Qm) && mm.some((mm => Qm < parseFloat(mm)))
          }))
        },
        Zg = new Set(["is_not", "not_icontains", "not_regex"]);

      function kg(mm, xm, Qm) {
        return !mm || 0 === mm.length || mm.every((mm => {
          const am = "person" === mm.type ? Qm : xm,
            Xm = null == am ? void 0 : am[mm.key],
            Om = mm.operator || "exact";
          if (yX(Xm) || FX(Xm)) return Zg.has(Om);
          const nm = Ag[Om];
          return !!nm && !yX(mm.value) && !FX(mm.value) && nm(vX(mm.value) ? mm.value.map(String) : [String(mm.value)], vX(Xm) ? Xm.map(String) : [String(Xm)])
        }))
      }
      const og = fX("[SessionRecording]");

      function Sg(mm, xm) {
        return xm ? mm : "!" + mm
      }

      function Tg(mm, xm) {
        return mm === xm || mm !== "!" + xm && null
      }
      var rg = class {
          constructor(mm, xm, Qm, am, Xm, Om, nm) {
            this._instance = mm, this.Y = xm, this.tt = Qm, this.et = am, this.qt = Xm, this.jt = Om, this.Bt = nm, this.zt = null, this.Ht = Tn
          }
          onRemoteConfig(mm) {
            this.zt = VX(mm.sampleRate) ? mm.sampleRate : null, "any" === mm.triggerMatchType ? (this.Ut = new Dn([this.tt, this.Y]), this.Ht = Sn) : (this.Ut = new un([this.tt, this.Y]), this.Ht = Tn), this._instance.register_for_session({
              [RO]: mm.triggerMatchType
            }), this.Y.onConfig(mm), this.tt.onConfig(mm), this.et.onConfig(mm, ((mm, xm) => {
              this.qt("linked_flag_matched", {
                flag: mm,
                variant: xm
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
            const xm = this._instance.get_property("$session_recording_remote_config"),
              Qm = null == xm ? void 0 : xm.minimumDurationMilliseconds;
            return VX(Qm) ? Qm : null
          }
          checkUrlTriggers(mm, xm, Qm, am) {
            this.Y.checkUrlTriggerConditions(xm, Qm, am, mm)
          }
          setupEventTriggerListeners(mm, xm, Qm) {
            if (0 !== this.tt.K.length && bX(this.Wt)) return this.Wt = mm((mm => {
              try {
                this.tt.checkEventTriggerConditions(mm.event, Qm, xm)
              } catch (mm) {
                og.error("Could not activate event trigger", mm)
              }
            })), this.Wt
          }
          makeSamplingDecisions(mm) {
            var xm;
            const Qm = this.zt;
            var am, Xm;
            if (!VX(Qm)) return null === (am = this._instance.persistence) || void 0 === am || am.unregister("$session_is_sampled"), void(null === (Xm = this._instance.persistence) || void 0 === Xm || Xm.unregister("$replay_sample_rate"));
            const Om = this._instance.get_property(pO),
              nm = this._instance.get_property("$replay_sample_rate"),
              gm = Tg(Om, mm),
              Ym = VX(nm) && nm !== Qm,
              cm = yX(nm) && Om === mm,
              Km = Ym || cm || !DX(gm),
              ym = Km ? Pg(mm, Qm) : gm;
            Km && (ym ? this.qt("sampled") : og.warn(`Sample rate (${Qm}) has determined that this sessionId (${mm}) will not be sent to the server.`)), null === (xm = this._instance.persistence) || void 0 === xm || xm.register({
              $session_is_sampled: Sg(mm, ym),
              $replay_sample_rate: FX(nm) && Om === mm ? null : Qm
            })
          }
          ensureSamplingDecision(mm) {
            if (!VX(this.zt)) return;
            const xm = this._instance.get_property(pO);
            DX(Tg(xm, mm)) || this.makeSamplingDecisions(mm)
          }
          onFlushComplete() {}
          clearConditionalRecordingPersistence() {
            var mm, xm, Qm, am, Xm;
            null === (mm = this._instance.persistence) || void 0 === mm || mm.unregister("$session_recording_event_trigger_activated_session"), null === (xm = this._instance.persistence) || void 0 === xm || xm.unregister("$session_recording_url_trigger_activated_session"), null === (Qm = this._instance.persistence) || void 0 === Qm || Qm.unregister("$session_is_sampled"), null === (am = this._instance.persistence) || void 0 === am || am.unregister("$replay_sample_rate"), null === (Xm = this._instance.persistence) || void 0 === Xm || Xm.unregister("$session_past_minimum_duration")
          }
          updateActiveTriggers(mm) {}
          hasPendingTriggers(mm) {
            var xm;
            return (null === (xm = this.Ut) || void 0 === xm ? void 0 : xm.triggerStatus(mm)) === Kn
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
                status: xm
              } = mm;
              return xm === Kn
            })).map((mm => {
              let {
                label: xm
              } = mm;
              return xm
            }))
          }
          stop() {
            var mm;
            null === (mm = this.Wt) || void 0 === mm || mm.call(this), this.Wt = void 0, this.tt.stop(), this.Y.stop(), this.et.stop()
          }
        },
        dg = class {
          constructor(mm, xm, Qm, am, Xm) {
            this._instance = mm, this.Y = xm, this.qt = Qm, this.Vt = am, this.Bt = Xm, this.Gt = [], this.Qt = new Map, this.Zt = !1
          }
          onRemoteConfig(mm) {
            mm.triggerGroups && 0 !== mm.triggerGroups.length ? (this.Jt(mm.triggerGroups), this._instance.register_for_session({
              [RO]: "v2_trigger_groups",
              [HO]: mm.triggerGroups.length
            }), this.Y.onConfig(mm)) : og.warn("[V2Strategy] No trigger groups configured")
          }
          getStatus(mm) {
            return function(mm) {
              if (mm.rrwebError) return vn;
              if (!mm.receivedFlags) return gn;
              if (!mm.isRecordingEnabled) return Xn;
              if (mm.urlTriggerMatching.urlBlocked) return Yn;
              const xm = mm.triggerGroupMatchers,
                Qm = mm.triggerGroupSamplingResults;
              if (0 === xm.length) return Xn;
              let am = !1,
                Xm = !1;
              for (const Om of xm) {
                const xm = Om.triggerStatus(mm.sessionId);
                if ("trigger_activated" === xm) {
                  const mm = Om.group.id,
                    xm = Qm.get(mm);
                  yX(xm) ? GX.warn("[V2 Triggers] Group activated but no sampling decision found", {
                    groupId: mm
                  }) : !0 === xm && (Xm = !0)
                } else "trigger_pending" === xm && (am = !0)
              }
              return Xm ? On : am ? gn : Xn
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
            let xm = null;
            for (const Qm of this.Gt)
              if ("trigger_activated" === Qm.triggerStatus(mm)) {
                const mm = Qm.group.minDurationMs;
                VX(mm) && (FX(xm) || xm > mm) && (xm = mm)
              } return xm
          }
          checkUrlTriggers(mm, xm, Qm, am) {
            this.Y.checkUrlBlocklist(xm, Qm);
            for (const Xm of this.Gt) Xm.checkUrlTriggerConditions(xm, Qm, (xm => {
              this.Kt(Xm, void 0) && (Xm.activateTrigger(xm, mm), this.updateActiveTriggers(mm), this.Bt(xm))
            }), mm)
          }
          setupEventTriggerListeners(mm, xm, Qm) {
            return this.Wt = mm((mm => {
              var Qm;
              if (this.Zt) return og.info("[SessionRecorder] Stopping trigger checks - initial buffer flushed"), null === (Qm = this.Wt) || void 0 === Qm || Qm.call(this), void(this.Wt = void 0);
              try {
                for (const Qm of this.Gt) Qm.checkEventTriggerConditions(mm.event, (am => {
                  if (!this.Kt(Qm, mm.properties)) return;
                  const Xm = (Qm.group.conditions.events || []).filter((xm => xm.name === mm.event)),
                    Om = this._instance.get_property(MX);
                  Xm.some((xm => !xm.properties || 0 === xm.properties.length || kg(xm.properties, mm.properties, Om))) && (Qm.activateTrigger(am, xm), this.updateActiveTriggers(xm), this.Bt(am))
                }), xm)
              } catch (mm) {
                og.error("Could not activate event trigger for trigger groups", mm)
              }
            })), this.Wt
          }
          makeSamplingDecisions(mm) {
            for (const Qm of this.Gt) {
              var xm;
              const am = Qm.group,
                Xm = am.id,
                Om = am.sampleRate,
                nm = "$posthog_sr_group_sampling_" + Xm,
                gm = this._instance.get_property(nm);
              let Ym = null,
                cm = !1,
                Km = !1,
                ym = !1;
              if (KX(gm)) {
                const xm = gm.sessionId,
                  Qm = gm.sampleRate,
                  am = gm.sampled;
                cm = "string" == typeof xm && xm !== mm, Km = VX(Qm) && Qm !== Om, Ym = xm === mm && VX(Qm) && Qm === Om && DX(am) ? am : null
              } else Ym = gm === mm || null, cm = "string" == typeof gm && gm !== mm, ym = gm === mm;
              const em = cm || Km || ym || !DX(Ym),
                Fm = em ? Pg(mm + Xm, Om) : Ym;
              em && this.Vt("triggerGroupSamplingDecisionMade", {
                group_id: Xm,
                group_name: am.name,
                sampleRate: Om,
                isSampled: Fm
              }), this.Qt.set(Xm, Fm), null === (xm = this._instance.persistence) || void 0 === xm || xm.register({
                [nm]: {
                  sessionId: mm,
                  sampleRate: Om,
                  sampled: Fm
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
            var mm, xm, Qm;
            null === (mm = this._instance.persistence) || void 0 === mm || mm.unregister("$session_is_sampled"), null === (xm = this._instance.persistence) || void 0 === xm || xm.unregister("$replay_sample_rate"), null === (Qm = this._instance.persistence) || void 0 === Qm || Qm.unregister("$session_past_minimum_duration");
            for (const nm of this.Gt) {
              var am, Xm, Om;
              const mm = nm.group.id;
              null === (am = this._instance.persistence) || void 0 === am || am.unregister("$posthog_sr_group_event_trigger_" + mm), null === (Xm = this._instance.persistence) || void 0 === Xm || Xm.unregister("$posthog_sr_group_url_trigger_" + mm), null === (Om = this._instance.persistence) || void 0 === Om || Om.unregister("$posthog_sr_group_sampling_" + mm)
            }
          }
          updateActiveTriggers(mm) {
            const xm = [];
            for (const Qm of this.Gt) {
              const am = Qm.group,
                Xm = am.id,
                Om = "trigger_activated" === Qm.triggerStatus(mm),
                nm = !0 === this.Qt.get(Xm);
              Om && xm.push({
                id: Xm,
                name: am.name,
                matched: !0,
                sampled: nm
              })
            }
            this._instance.register_for_session({
              [LO]: xm
            })
          }
          hasPendingTriggers(mm) {
            for (const xm of this.Gt)
              if ("trigger_pending" === xm.triggerStatus(mm)) return !0;
            return !1
          }
          getPendingTriggerConditions(mm) {
            return this.Gt.flatMap((xm => "trigger_pending" !== xm.triggerStatusNoSideEffects(mm) ? [] : xm.getPendingTriggerConditions(mm).map((mm => `trigger group "${xm.group.name}": ${mm}`))))
          }
          stop() {
            var mm;
            null === (mm = this.Wt) || void 0 === mm || mm.call(this), this.Wt = void 0, this.Gt.forEach((mm => mm.stop())), this.Gt = [], this.Qt.clear(), this.Y.stop()
          }
          Kt(mm, xm) {
            const Qm = mm.group.conditions.properties;
            return !Qm || 0 === Qm.length || kg(Qm, xm, this._instance.get_property(MX))
          }
          Jt(mm) {
            this.Gt.forEach((mm => mm.stop())), this.Gt = [], this.Qt.clear();
            for (const xm of mm) {
              const mm = new kn(this._instance, xm, ((mm, Qm) => {
                this.qt("linked_flag_matched", {
                  flag: mm,
                  variant: Qm,
                  group_id: xm.id,
                  group_name: xm.name
                }), this.Bt()
              }));
              this.Gt.push(mm)
            }
          }
        };
      const sg = ["gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "irclid", "_kx"],
        Gg = 1e5,
        fg = /^[A-Za-z0-9]*[A-Za-z][A-Za-z0-9]*$/,
        hg = [],
        Ug = () => !1,
        Ng = "@type @id actionStatus availability bestRating contentRating encodingFormat eventAttendanceMode eventStatus highPrice inLanguage isAccessibleForFree isFamilyFriendly itemCondition itemListOrder lowPrice maximumAttendeeCapacity nonprofitStatus numberOfItems offerCount position price priceCurrency priceValidUntil publicAccess ratingCount ratingValue reviewCount smokingAllowed worstRating".split(" "),
        wg = "Action BorrowAction ReadAction SearchAction SeekToAction SolveMathAction WatchAction".split(" "),
        Ig = "AutoDealer Bakery BarOrPub CafeOrCoffeeShop CollegeOrUniversity Corporation DaySpa Dentist EducationalOrganization Electrician FoodEstablishment GovernmentOrganization HealthClub Hotel LegalService Library LibrarySystem LocalBusiness Locksmith LodgingBusiness MedicalBusiness NGO OnlineStore Organization PerformingGroup Pharmacy Physician Plumber RealEstateAgent Restaurant School SportsOrganization Store".split(" "),
        Eg = "Accommodation AdministrativeArea Country Place State".split(" "),
        Bg = {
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
            potentialAction: wg,
            publisher: Ig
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
            item: hg
          },
          Offer: {
            seller: Ig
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
            manufacturer: Ig,
            offers: ["Offer", "AggregateOffer"],
            aggregateRating: ["AggregateRating"]
          },
          Service: {
            name: !0,
            serviceType: !0,
            category: !0,
            provider: Ig,
            areaServed: Eg,
            offers: ["AggregateOffer", "Offer"],
            aggregateRating: ["AggregateRating"]
          },
          OfferCatalog: {
            name: !0,
            itemListElement: hg
          }
        },
        pg = [
          ["3DModel AboutPage Answer Article AudioObject Blog BlogPosting Book Clip CollectionPage Comment ContactPage Course CreativeWorkSeason CreativeWorkSeries DataCatalog DataDownload DataFeed Dataset DiscussionForumPosting Episode FAQPage Game HowTo HowToDirection HowToSection HowToStep HowToTip ImageObject LearningResource MediaObject Message MobileApplication Movie MusicPlaylist MusicRecording NewsArticle Photograph PodcastEpisode PodcastSeries ProfilePage QAPage Question Quiz Recipe Review ScholarlyArticle SearchResultsPage SiteNavigationElement SocialMediaPosting SoftwareApplication TVEpisode TVSeries TechArticle VacationRental VideoGame VideoObject WebApplication WebPage WebPageElement WebSite".split(" "), Bg.CreativeWork],
          ["BroadcastEvent BusinessEvent EducationEvent Festival MusicEvent SportsEvent TheaterEvent".split(" "), Bg.Event],
          [Ig, Bg.Organization],
          [Eg, Bg.Place],
          ["Car IndividualProduct ProductGroup ProductModel".split(" "), Bg.Product]
        ];

      function lg(mm, xm) {
        return gX.call(mm, xm) ? mm[xm] : void 0
      }

      function Mg(mm) {
        const xm = typeof mm;
        return FX(mm) || "string" === xm || "number" === xm || "boolean" === xm
      }

      function ig(mm, xm) {
        return xm && function(mm) {
          return eX(mm) && /^(https?:\/\/|\/|\.\.?\/)/i.test(mm.trim())
        }(mm) ? xm(mm.trim()) || void 0 : mm
      }

      function Wg(mm, xm) {
        return vX(mm) && mm.every(Mg) ? mm.map((mm => ig(mm, xm))).filter((mm => !yX(mm))) : Mg(mm) ? ig(mm, xm) : void 0
      }

      function jg(mm, xm) {
        if ("string" != typeof mm) return;
        const Qm = mm.trim(),
          am = Qm.indexOf("#"),
          Xm = 0 > am ? Qm : Qm.slice(am + 1);
        if (Xm && !(0 > am && (/^[a-z][a-z\d+.-]*:/i.test(Qm) || Qm.includes("/") || Qm.includes("?")))) try {
          return xm(Xm) ? Xm : void 0
        } catch (mm) {
          return
        }
      }

      function qg(mm) {
        if (gX.call(Bg, mm)) return Bg[mm];
        for (const [xm, Qm] of pg)
          if (xm.includes(mm)) return Qm
      }

      function zg(mm, xm, Qm) {
        Object.defineProperty(mm, xm, {
          configurable: !0,
          enumerable: !0,
          value: Qm,
          writable: !0
        })
      }

      function Lg(mm, xm, Qm, am) {
        if (vX(mm)) {
          const Xm = mm.map((mm => Lg(mm, xm, Qm, am))).filter((mm => !yX(mm)));
          return Xm.length ? Xm : void 0
        }
        return Cg(mm, xm, Qm, am) || void 0
      }

      function Cg(mm, xm, Qm, am) {
        if (!KX(mm) || ! function(mm) {
            return mm.remainingNodes ? (mm.remainingNodes--, !0) : (mm.exceeded = !0, !1)
          }(Qm)) return null;
        const Xm = lg(mm, "@type"),
          Om = function(mm) {
            const xm = new Set,
              Qm = "string" == typeof mm ? [mm] : vX(mm) ? mm : [],
              am = [];
            for (const Xm of Qm) {
              if ("string" != typeof Xm) continue;
              const mm = Xm.replace(/^https?:\/\/schema\.org\//, "");
              if (100 >= mm.length && fg.test(mm) && !xm.has(mm) && (xm.add(mm), am.push(mm), 20 === am.length)) break
            }
            return am
          }(Xm),
          nm = Om.filter((mm => !!qg(mm) && (!am || !am.length || am.includes(mm)))),
          gm = {};
        for (const cm of Ng) {
          const am = "@type" === cm ? Om.length ? "string" == typeof Xm ? Om[0] : Om : void 0 : "@id" === cm ? jg(lg(mm, cm), xm) : Wg(lg(mm, cm), Qm.maskUrl);
          yX(am) || zg(gm, cm, am)
        }
        for (const cm of nm) {
          const am = qg(cm);
          for (const Xm of Object.keys(am)) {
            const Om = lg(mm, Xm),
              nm = am[Xm];
            if (!0 === nm) {
              const mm = Wg(Om, Qm.maskUrl);
              yX(mm) || zg(gm, Xm, mm)
            } else {
              const mm = Lg(Om, xm, Qm, nm);
              yX(mm) || zg(gm, Xm, mm)
            }
          }
        }
        const Ym = Lg(lg(mm, "@graph"), xm, Qm);
        return yX(Ym) || zg(gm, "@graph", Ym), Object.keys(gm).length ? gm : null
      }

      function Rg(mm, xm, Qm) {
        if (!KX(mm)) return null;
        const Xm = lg(mm, "@context");
        if ("string" != typeof Xm || !/^https?:\/\/schema\.org\/?$/.test(Xm)) return null;
        const Om = Cg(mm, xm, Qm);
        return Om ? am({
          "@context": "https://schema.org"
        }, Om) : null
      }

      function Hg(mm) {
        var xm;
        return "SCRIPT" === mm.nodeName && "application/ld+json" === (null === (xm = mm.getAttribute("type")) || void 0 === xm ? void 0 : xm.trim().toLowerCase())
      }

      function mY(mm, xm, Qm) {
        if ("string" == typeof xm ? mm.classList.contains(xm) : xm && Array.from(mm.classList).some((mm => (xm.lastIndex = 0, xm.test(mm))))) return !0;
        try {
          return !!Qm && mm.matches(Qm)
        } catch (mm) {
          return !1
        }
      }

      function xY(mm, xm, Qm) {
        for (let am = mm; am;) {
          if (mY(am, xm, Qm)) return !0;
          const mm = am.parentNode;
          am = am.parentElement || (mm && mm.nodeType === mm.DOCUMENT_FRAGMENT_NODE ? mm.host : null)
        }
        return !1
      }

      function QY(mm) {
        return Hg(mm) ? [mm] : mm.nodeType !== mm.ELEMENT_NODE ? [] : Array.from(mm.querySelectorAll("script")).filter(Hg)
      }

      function aY(mm) {
        return KX(mm) ? mm.network_timing : mm
      }
      const XY = fX("[SessionRecording]"),
        OY = [1, 2, 3, 4, 5, 6, 7, 12],
        nY = mm => ({
          rrwebMethod: mm,
          enqueuedAt: Date.now(),
          attempt: 1
        });

      function gY() {
        var mm;
        return null == OX || null === (mm = OX.__PosthogExtensions__) || void 0 === mm ? void 0 : mm.rrweb
      }

      function YY() {
        var mm;
        return null === (mm = gY()) || void 0 === mm ? void 0 : mm.record
      }

      function vY(mm) {
        try {
          return JSON.stringify(mm)
        } catch (xm) {
          if (xm instanceof RangeError) throw xm;
          return JSON.stringify(mm, rn())
        }
      }

      function cY(mm) {
        return eg(function(mm, xm) {
          void 0 === xm && (xm = {});
          var Qm = function() {
              var mm = 4294967295;
              return {
                p(xm) {
                  for (var Qm = mm, am = 0; xm.length > am; ++am) Qm = Kg[255 & Qm ^ xm[am]] ^ Qm >>> 8;
                  mm = Qm
                },
                d: () => 4294967295 ^ mm
              }
            }(),
            am = mm.length;
          Qm.p(mm);
          var Xm, Om, nm, gm, Ym = (gm = 10 + ((Xm = xm).filename && Xm.filename.length + 1 || 0), function(mm, xm, Qm, am, Xm, Om) {
              var nm = mm.length,
                gm = new fn(am + nm + 5 * (1 + Math.floor(nm / 7e3)) + 8),
                Ym = gm.subarray(am, gm.length - 8),
                cm = 0;
              if (!xm || 8 > nm)
                for (var Km = 0; nm >= Km; Km += 65535) {
                  var ym = Km + 65535;
                  nm > ym ? cm = Yg(Ym, cm, mm.subarray(Km, ym)) : (Ym[Km] = Om, cm = Yg(Ym, cm, mm.subarray(Km, nm)))
                } else {
                  for (var em = cg[xm - 1], Fm = em >>> 13, bm = 8191 & em, Vm = (1 << Qm) - 1, Dm = new hn(32768), um = new hn(Vm + 1), Pm = Math.ceil(Qm / 3), tm = 2 * Pm, Jm = function(xm) {
                      return (mm[xm] ^ mm[xm + 1] << Pm ^ mm[xm + 2] << tm) & Vm
                    }, Am = new Un(25e3), Zm = new hn(288), km = new hn(32), om = 0, Sm = 0, Tm = (Km = 0, 0), rm = 0, dm = 0; nm > Km; ++Km) {
                    var sm = Jm(Km),
                      Gm = 32767 & Km,
                      fm = um[sm];
                    if (Dm[Gm] = fm, um[sm] = Gm, Km >= rm) {
                      var hm = nm - Km;
                      if ((om > 7e3 || Tm > 24576) && hm > 423) {
                        cm = vg(mm, Ym, 0, Am, Zm, km, Sm, Tm, dm, Km - dm, cm), Tm = om = Sm = 0, dm = Km;
                        for (var Um = 0; 286 > Um; ++Um) Zm[Um] = 0;
                        for (Um = 0; 30 > Um; ++Um) km[Um] = 0
                      }
                      var Nm = 2,
                        wm = 0,
                        Im = bm,
                        Em = Gm - fm & 32767;
                      if (hm > 2 && sm == Jm(Km - Em))
                        for (var Bm = Math.min(Fm, hm) - 1, pm = Math.min(32767, Km), lm = Math.min(258, hm); pm >= Em && --Im && Gm != fm;) {
                          if (mm[Km + Nm] == mm[Km + Nm - Em]) {
                            for (var Mm = 0; lm > Mm && mm[Km + Mm] == mm[Km + Mm - Em]; ++Mm);
                            if (Mm > Nm) {
                              if (Nm = Mm, wm = Em, Mm > Bm) break;
                              var im = Math.min(Em, Mm - 2),
                                Wm = 0;
                              for (Um = 0; im > Um; ++Um) {
                                var jm = Km - Em + Um + 32768 & 32767,
                                  qm = jm - Dm[jm] + 32768 & 32767;
                                qm > Wm && (Wm = qm, fm = jm)
                              }
                            }
                          }
                          Em += (Gm = fm) - (fm = Dm[Gm]) + 32768 & 32767
                        }
                      if (wm) {
                        Am[Tm++] = 268435456 | pn[Nm] << 18 | Mn[wm];
                        var zm = 31 & pn[Nm],
                          Lm = 31 & Mn[wm];
                        Sm += Nn[zm] + wn[Lm], ++Zm[257 + zm], ++km[Lm], rm = Km + Nm, ++om
                      } else Am[Tm++] = mm[Km], ++Zm[mm[Km]]
                    }
                  }
                  cm = vg(mm, Ym, Om, Am, Zm, km, Sm, Tm, dm, Km - dm, cm)
                }
              return xg(gm, 0, am + mg(cm) + 8)
            }(Om = mm, null == (nm = xm).level ? 6 : nm.level, null == nm.mem ? Math.ceil(1.5 * Math.max(8, Math.min(13, Math.log(Om.length)))) : 12 + nm.mem, gm, 0, !0)),
            cm = Ym.length;
          return function(mm, xm) {
            var Qm = xm.filename;
            if (mm[0] = 31, mm[1] = 139, mm[2] = 8, mm[8] = 2 > xm.level ? 4 : 9 == xm.level ? 2 : 0, mm[9] = 3, 0 != xm.mtime && yg(mm, 4, Math.floor(new Date(xm.mtime || Date.now()) / 1e3)), Qm) {
              mm[3] = 8;
              for (var am = 0; Qm.length >= am; ++am) mm[am + 10] = Qm.charCodeAt(am)
            }
          }(Ym, xm), yg(Ym, cm - 8, Qm.d()), yg(Ym, cm - 4, am), Ym
        }(function(mm) {
          var xm = mm.length;
          if ("undefined" != typeof TextEncoder) return (new TextEncoder).encode(mm);
          for (var Qm = new fn(mm.length + (mm.length >>> 1)), am = 0, Xm = function(mm) {
              Qm[am++] = mm
            }, Om = 0; xm > Om; ++Om) {
            if (am + 5 > Qm.length) {
              var nm = new fn(am + 8 + (xm - Om << 1));
              nm.set(Qm), Qm = nm
            }
            var gm = mm.charCodeAt(Om);
            128 > gm ? Xm(gm) : 2048 > gm ? (Xm(192 | gm >>> 6), Xm(128 | 63 & gm)) : gm > 55295 && 57344 > gm ? (Xm(240 | (gm = 65536 + (1047552 & gm) | 1023 & mm.charCodeAt(++Om)) >>> 18), Xm(128 | gm >>> 12 & 63), Xm(128 | gm >>> 6 & 63), Xm(128 | 63 & gm)) : (Xm(224 | gm >>> 12), Xm(128 | gm >>> 6 & 63), Xm(128 | 63 & gm))
          }
          return xg(Qm, 0, am)
        }(vY(mm))), !0)
      }

      function KY(mm) {
        return yY.apply(this, arguments)
      }

      function yY() {
        return yY = Om((function*(mm) {
          const xm = yield function(mm) {
            return TX.apply(this, arguments)
          }(vY(mm), Dg.DEBUG, {
            rethrow: !0
          });
          return eg(new Uint8Array(yield xm.arrayBuffer()), !0)
        })), yY.apply(this, arguments)
      }
      let eY, FY;
      const bY = "undefined" != typeof globalThis && "CompressionStream" in globalThis && "TextEncoder" in globalThis && "Response" in globalThis && "function" == typeof Response.prototype.blob;
      let VY = !1;

      function DY(mm) {
        var xm;
        return vX(mm) && 0 === mm.length ? (eY = null !== (xm = eY) && void 0 !== xm ? xm : cY([]), eY) : cY(mm)
      }

      function uY(mm) {
        return PY.apply(this, arguments)
      }

      function PY() {
        return (PY = Om((function*(mm) {
          var xm;
          return vX(mm) && 0 === mm.length ? eY || (FY = null !== (xm = FY) && void 0 !== xm ? xm : KY([]).then((mm => (eY = mm, mm))).catch((mm => {
            throw eY = void 0, FY = void 0, mm
          })), FY) : KY(mm)
        }))).apply(this, arguments)
      }

      function tY(mm) {
        return bY && !VY && function(mm) {
          return 2 === mm.type || 3 === mm.type && (0 === mm.data.source || 8 === mm.data.source)
        }(mm)
      }

      function JY(mm) {
        return {
          event: mm,
          size: sn(mm)
        }
      }

      function AY(mm, xm) {
        return am(am({}, mm), {}, {
          data: xm,
          cv: "2024-10"
        })
      }

      function ZY(mm, xm) {
        return am(am({}, mm), {}, {
          cv: "2024-10",
          data: am(am({}, mm.data), xm)
        })
      }

      function kY(mm) {
        try {
          if (2 === mm.type) return JY(AY(mm, cY(mm.data)));
          if (3 === mm.type && 0 === mm.data.source) return JY(ZY(mm, {
            texts: DY(mm.data.texts),
            attributes: DY(mm.data.attributes),
            removes: DY(mm.data.removes),
            adds: DY(mm.data.adds)
          }));
          if (3 === mm.type && 8 === mm.data.source) return JY(ZY(mm, {
            adds: mm.data.adds ? cY(mm.data.adds) : void 0,
            removes: mm.data.removes ? cY(mm.data.removes) : void 0
          }))
        } catch (mm) {
          XY.warn("could not compress event - will use uncompressed event", mm)
        }
        return {
          event: mm,
          size: dn(mm)
        }
      }

      function oY() {
        return (oY = Om((function*(mm) {
          try {
            if (2 === mm.type) return JY(AY(mm, yield KY(mm.data)));
            if (3 === mm.type && 0 === mm.data.source) {
              const [xm, Qm, am, Xm] = yield Promise.all([uY(mm.data.texts), uY(mm.data.attributes), uY(mm.data.removes), uY(mm.data.adds)]);
              return JY(ZY(mm, {
                texts: xm,
                attributes: Qm,
                removes: am,
                adds: Xm
              }))
            }
            if (3 === mm.type && 8 === mm.data.source) {
              const [xm, Qm] = yield Promise.all([mm.data.adds ? KY(mm.data.adds) : void 0, mm.data.removes ? KY(mm.data.removes) : void 0]);
              return JY(ZY(mm, {
                adds: xm,
                removes: Qm
              }))
            }
          } catch (xm) {
            return (mm => {
              if (!mm || "object" != typeof mm) return !1;
              const xm = "name" in mm ? String(mm.name) : "";
              return (mm => !(!mm || "object" != typeof mm) && "NotReadableError" === ("name" in mm ? String(mm.name) : ""))(mm) || xm === AX
            })(xm) && (VY = !0), XY.warn("could not compress event asynchronously - trying synchronous compression", xm), kY(mm)
          }
          return {
            event: mm,
            size: dn(mm)
          }
        }))).apply(this, arguments)
      }

      function SY(mm, xm) {
        return 5 === mm.type && mm.data.tag === xm
      }

      function TY(mm) {
        return SY(mm, "sessionIdle")
      }

      function rY(mm) {
        return SY(mm, "$session_ending")
      }

      function dY(mm) {
        return SY(mm, "$session_starting")
      }
      var sY = class {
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
          return Tg(this._instance.get_property(pO), this.sessionId)
        }
        get zt() {
          var mm;
          const xm = null === (mm = this.ne) || void 0 === mm ? void 0 : mm.sampleRate;
          return VX(xm) ? xm : null
        }
        get ie() {
          var mm, xm;
          return null !== (mm = null === (xm = this.re) || void 0 === xm ? void 0 : xm.getMinimumDuration(this.sessionId)) && void 0 !== mm ? mm : null
        }
        constructor(mm, xm) {
          this._instance = mm, this.oe = "/s/", this._forceAllowLocalhostNetworkCapture = !1, this.se = void 0, this.ae = !1, this.le = Date.now(), this.ue = !1, this.ce = [], this.de = "unknown", this.he = 0, this.fe = 0, this.ve = 0, this.pe = 0, this.me = 0, this.ge = !1, this.ye = !1, this.be = !1, this.we = !1, this.ke = !1, this._e = !1, this.Se = !1, this.xe = !1, this.Ce = !1, this.Ie = !1, this.Me = !1, this.Te = void 0, this.Re = void 0, this.Ee = !1, this.Ae = [], this.$e = 0, this.Oe = 0, this.Pe = !1, this.Le = void 0, this.Wt = void 0, this.De = void 0, this.Fe = void 0, this.Ne = void 0, this.qe = (mm, xm, Qm) => {
            var am, Xm, Om, nm;
            if (!Qm) return;
            if (mm === this.Xt && xm === this.je) return;
            const gm = !Qm.noSessionId && (Qm.activityTimeout || Qm.sessionPastMaximumLength),
              Ym = this.Xt,
              cm = this.je;
            var Km;
            if (gm && this.Vt("$session_ending", {
                currentSessionId: Ym,
                currentWindowId: cm,
                nextSessionId: mm,
                nextWindowId: xm,
                changeReason: Qm,
                lastActivityTimestamp: this.le,
                flushed_size: null === (Km = this.Be) || void 0 === Km ? void 0 : Km.currentTrackedSize(Ym)
              }), null === (am = this._instance.persistence) || void 0 === am || am.unregister("$debug_first_full_snapshot_timestamp"), null === (Xm = gY()) || void 0 === Xm || null === (Om = Xm.resetMaxDepthState) || void 0 === Om || Om.call(Xm), this.Vt("$session_id_change", {
                sessionId: mm,
                windowId: xm,
                changeReason: Qm
              }), this.ze(), !(!1 === this.de && this.isStarted || this.Xt === mm && this.je === xm)) {
              const xm = this.Xt !== mm && !1 !== this.de;
              this.de = "unknown", this.He(xm)
            }
            gm && this.Vt("$session_starting", {
              previousSessionId: Ym,
              previousWindowId: cm,
              nextSessionId: mm,
              nextWindowId: xm,
              changeReason: Qm,
              lastActivityTimestamp: this.le
            }), null === (nm = this.re) || void 0 === nm || nm.makeSamplingDecisions(mm)
          }, this.Ue = !1, this.We = () => {
            var mm;
            return (null === (mm = this._instance.persistence) || void 0 === mm ? void 0 : mm.props.$session_past_minimum_duration) === this.Xt
          }, this.Ve = () => {
            var mm, xm;
            if (0 === this.Rt.data.length) return null;
            const Qm = null === (mm = this.Rt.data[0]) || void 0 === mm ? void 0 : mm.timestamp,
              am = null === (xm = this.Rt.data[this.Rt.data.length - 1]) || void 0 === xm ? void 0 : xm.timestamp;
            return VX(Qm) && VX(am) ? am - Qm : null
          }, this.Ge = () => {
            var mm, xm;
            const Qm = this.ie;
            if (!VX(Qm)) return !1;
            if (null === (mm = null === (xm = this._instance.config.session_recording) || void 0 === xm ? void 0 : xm.strictMinimumDuration) || void 0 === mm || !mm) {
              const mm = this.Qe;
              return VX(mm) && mm >= 0 && Qm > mm
            }
            if (this.We()) return !1;
            const am = this.Ve();
            return !!FX(am) || Qm > am || (null === (Xm = this._instance.persistence) || void 0 === Xm || Xm.register({
              $session_past_minimum_duration: this.Xt
            }), !1);
            var Xm
          }, this.Ze = () => {
            "buffering" !== this.status ? (this.ge && this.ye && this.Je && (this.Ke(void 0), this.be && (this.be = !1, this.jt())), this.Xe(), this.Ye(!0)) : this.tn()
          }, this.en = () => {
            this.Ze()
          }, this.nn = () => {
            this.Vt("browser offline", {})
          }, this.rn = () => {
            this.Vt("browser online", {})
          }, this.sn = () => {
            (null == QX ? void 0 : QX.visibilityState) && ("visible" === QX.visibilityState && (this.Je = !0), this.Vt("window " + QX.visibilityState, {}))
          }, this.Je = null == xm || xm;
          const {
            sessionId: Qm,
            windowId: am,
            sessionStartTimestamp: Xm
          } = this.Yt.checkAndGetSessionAndWindowId();
          this.Xt = Qm, this.je = am, this._sessionStartTimestamp = Xm, this.et = new An(this._instance), this.Y = new Jn(this._instance), this.tt = new Zn(this._instance), this.Rt = this.tn(), this.an = "ph_replay_pending_buffer_" + JSON.stringify([this._instance.config.persistence_name || this._instance.config.token, this._instance.config.token]), this.Yt.sessionTimeoutMs > this.te || XY.warn(`session_idle_threshold_ms (${this.te}) is greater than the session timeout (${this.Yt.sessionTimeoutMs}). Session will never be detected as idle`), this.Be = new ug(this._instance)
        }
        setDocumentWasEverVisible(mm) {
          mm && (this.Je = !0)
        }
        get ln() {
          var mm, xm, Qm, am, Xm, Om, nm, gm, Ym;
          const cm = null === (mm = this.ne) || void 0 === mm ? void 0 : mm.masking,
            Km = {
              maskAllInputs: null === (xm = this._instance.config.session_recording) || void 0 === xm ? void 0 : xm.maskAllInputs,
              maskTextSelector: null === (Qm = this._instance.config.session_recording) || void 0 === Qm ? void 0 : Qm.maskTextSelector,
              blockSelector: null === (am = this._instance.config.session_recording) || void 0 === am ? void 0 : am.blockSelector,
              maskAllElementAttributes: null === (Xm = this._instance.config.session_recording) || void 0 === Xm ? void 0 : Xm.maskAllElementAttributes
            },
            ym = null !== (Om = null == Km ? void 0 : Km.maskAllInputs) && void 0 !== Om ? Om : null == cm ? void 0 : cm.maskAllInputs,
            em = null !== (nm = null == Km ? void 0 : Km.maskTextSelector) && void 0 !== nm ? nm : null == cm ? void 0 : cm.maskTextSelector,
            Fm = null !== (gm = null == Km ? void 0 : Km.blockSelector) && void 0 !== gm ? gm : null == cm ? void 0 : cm.blockSelector,
            bm = null !== (Ym = null == Km ? void 0 : Km.maskAllElementAttributes) && void 0 !== Ym ? Ym : null == cm ? void 0 : cm.maskAllElementAttributes;
          return yX(ym) && yX(em) && yX(Fm) && yX(bm) ? void 0 : {
            maskAllInputs: null == ym || ym,
            maskTextSelector: em,
            blockSelector: Fm,
            maskAllElementAttributes: bm
          }
        }
        un() {
          var mm;
          if (this.xe) return;
          const xm = null === (mm = this.ne) || void 0 === mm ? void 0 : mm.masking;
          if (bX(xm)) return;
          const Qm = this._instance.config.session_recording,
            am = ["maskAllInputs", "maskTextSelector", "blockSelector", "maskAllElementAttributes"].filter((mm => {
              const am = null == Qm ? void 0 : Qm[mm],
                Xm = xm[mm];
              return !yX(am) && am !== Xm
            }));
          0 !== am.length && (this.xe = !0, XY.warn('Session recording masking is configured both in `posthog.init` and in your project settings, and they differ. The `session_recording` options in `posthog.init` take precedence, so the project ("Privacy and masking") setting is ignored for: ' + am.join(", ") + ". Remove these masking options from `posthog.init` to use the project setting instead. See https://posthog.com/docs/session-replay/privacy", {
            client: {
              maskAllInputs: null == Qm ? void 0 : Qm.maskAllInputs,
              maskTextSelector: null == Qm ? void 0 : Qm.maskTextSelector,
              blockSelector: null == Qm ? void 0 : Qm.blockSelector,
              maskAllElementAttributes: null == Qm ? void 0 : Qm.maskAllElementAttributes
            },
            project: xm
          }))
        }
        get cn() {
          var mm;
          return PX(null === (mm = this._instance.config.session_recording.canvasCapture) || void 0 === mm ? void 0 : mm.resolutionScale, .1, 1, fX("canvas recording resolution scale"), 1)
        }
        get dn() {
          var mm, xm, Qm, am, Xm, Om, nm;
          const gm = this._instance.config.session_recording.captureCanvas,
            Ym = null === (mm = this.ne) || void 0 === mm ? void 0 : mm.canvasRecording,
            cm = null !== (xm = null !== (Qm = null == gm ? void 0 : gm.recordCanvas) && void 0 !== Qm ? Qm : null == Ym ? void 0 : Ym.enabled) && void 0 !== xm && xm,
            Km = null !== (am = null !== (Xm = null == gm ? void 0 : gm.canvasFps) && void 0 !== Xm ? Xm : null == Ym ? void 0 : Ym.fps) && void 0 !== am ? am : 4;
          let ym = null !== (Om = null !== (nm = null == gm ? void 0 : gm.canvasQuality) && void 0 !== nm ? nm : null == Ym ? void 0 : Ym.quality) && void 0 !== Om ? Om : .4;
          if ("string" == typeof ym) {
            const mm = parseFloat(ym);
            ym = isNaN(mm) ? .4 : mm
          }
          return {
            enabled: cm,
            fps: PX(Km, 0, 12, fX("canvas recording fps"), 4),
            quality: PX(ym, 0, 1, fX("canvas recording quality"), .4)
          }
        }
        get hn() {
          var mm;
          const xm = !!(null === (mm = this.ne) || void 0 === mm ? void 0 : mm.consoleLogRecordingEnabled),
            Qm = this._instance.config.enable_recording_console_log;
          return null != Qm ? Qm : xm
        }
        get fn() {
          var mm, xm, Qm;
          const am = null === (mm = this.ne) || void 0 === mm ? void 0 : mm.networkPayloadCapture,
            Xm = {
              recordHeaders: null === (xm = this._instance.config.session_recording) || void 0 === xm ? void 0 : xm.recordHeaders,
              recordBody: null === (Qm = this._instance.config.session_recording) || void 0 === Qm ? void 0 : Qm.recordBody
            },
            Om = (null == Xm ? void 0 : Xm.recordHeaders) || (null == am ? void 0 : am.recordHeaders),
            nm = (null == Xm ? void 0 : Xm.recordBody) || (null == am ? void 0 : am.recordBody),
            gm = aY(this._instance.config.capture_performance),
            Ym = aY(null == am ? void 0 : am.capturePerformance),
            cm = !!(DX(gm) ? gm : Ym);
          return Om || nm || cm ? {
            recordHeaders: Om,
            recordBody: nm,
            recordPerformance: cm
          } : void 0
        }
        vn() {
          var mm, xm;
          const Qm = [],
            Xm = null === (mm = OX.__PosthogExtensions__) || void 0 === mm || null === (mm = mm.rrwebPlugins) || void 0 === mm ? void 0 : mm.getRecordConsolePlugin;
          Xm && this.hn && Qm.push(Xm());
          const Om = null === (xm = OX.__PosthogExtensions__) || void 0 === xm || null === (xm = xm.rrwebPlugins) || void 0 === xm ? void 0 : xm.getRecordNetworkPlugin;
          if (this.fn && cX(Om))
            if (!NX.includes(aX.hostname) || this._forceAllowLocalhostNetworkCapture) {
              const mm = cX(this._instance.requestRouter.isIngestionEndpoint) ? this._instance.requestRouter.isIngestionEndpoint.bind(this._instance.requestRouter) : void 0;
              Qm.push(Om(am(am({}, ((mm, xm, Qm) => {
                const Xm = {
                    payloadSizeLimitBytes: mO.payloadSizeLimitBytes,
                    performanceEntryTypeToObserve: [...mO.performanceEntryTypeToObserve],
                    payloadHostDenyList: [...xm.payloadHostDenyList || [], ...mO.payloadHostDenyList]
                  },
                  Om = !1 !== mm.session_recording.recordHeaders && xm.recordHeaders,
                  nm = !1 !== mm.session_recording.recordBody && xm.recordBody,
                  gm = !1 !== mm.capture_performance && xm.recordPerformance,
                  Ym = (mm => {
                    const xm = HX(mm);
                    return mm => ((null == mm ? void 0 : mm.requestBody) && (mm.requestBody = nO(mm.requestBody, mm.requestHeaders, xm, "Request")), (null == mm ? void 0 : mm.responseBody) && (mm.responseBody = nO(mm.responseBody, mm.responseHeaders, xm, "Response")), mm)
                  })(Xm),
                  cm = xm => {
                    return Ym(((mm, xm, Qm) => {
                      var am;
                      if (null == Qm ? void 0 : Qm(mm.name)) return;
                      const Xm = wX(mm.name);
                      let Om = 0 === xm.indexOf("http") ? null === (am = wX(xm)) || void 0 === am ? void 0 : am.pathname : xm;
                      "/" === Om && (Om = "");
                      const nm = null == Xm ? void 0 : Xm.pathname.replace(Om || "", "");
                      return Xm && nm && OO.some((mm => 0 === nm.indexOf(mm))) ? void 0 : mm
                    })((XO((am = xm).requestHeaders), XO(am.responseHeaders), am), mm.api_host, Qm));
                    var am
                  },
                  Km = cX(mm.session_recording.maskNetworkRequestFn);
                return Km && cX(mm.session_recording.maskCapturedNetworkRequestFn) ? GX.warn("Both `maskNetworkRequestFn` and `maskCapturedNetworkRequestFn` are defined. `maskNetworkRequestFn` will be ignored.") : Km && (mm.session_recording.maskCapturedNetworkRequestFn = xm => {
                  const Qm = mm.session_recording.maskNetworkRequestFn({
                    url: xm.name
                  });
                  return !Qm && xm.isInitial ? Qm : am(am({}, xm), {}, {
                    name: null == Qm ? void 0 : Qm.url
                  })
                }), Xm.maskRequestFn = cX(mm.session_recording.maskCapturedNetworkRequestFn) ? xm => {
                  var Qm, am;
                  const Xm = cm(xm);
                  if (!Xm) return;
                  const Om = Xm.isInitial ? {
                      name: "",
                      entryType: Xm.entryType,
                      startTime: Xm.startTime,
                      duration: Xm.duration,
                      endTime: Xm.endTime,
                      timeOrigin: Xm.timeOrigin,
                      timestamp: Xm.timestamp,
                      isInitial: !0
                    } : void 0,
                    nm = null === (Qm = (am = mm.session_recording).maskCapturedNetworkRequestFn) || void 0 === Qm ? void 0 : Qm.call(am, Xm);
                  return bX(nm) && Om ? (YO.add(Om), Om) : null != nm ? nm : void 0
                } : mm => function(mm) {
                  if (!yX(mm)) return mm.requestBody = gO(mm.requestBody, "Request"), mm.responseBody = gO(mm.responseBody, "Response"), mm
                }(cm(mm)), am(am(am({}, mO), Xm), {}, {
                  recordHeaders: Om,
                  recordBody: nm,
                  recordPerformance: gm,
                  recordInitialRequests: gm,
                  streamNetworkBody: !0 === mm.session_recording.streamNetworkBody
                })
              })(this._instance.config, this.fn, mm)), {}, {
                captureFetchSynchronously: !0 === this._instance.config.__preview_replay_sync_fetch
              })))
            } else XY.info("NetworkCapture not started because we are on localhost.");
          return Qm
        }
        pn(mm) {
          return this._instance.config.disable_capture_url_hashes ? JX(mm) : mm
        }
        mn(mm) {
          const xm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? JX(mm) : this.pn(mm),
            Qm = this._instance.config.mask_personal_data_properties ? [...sg, ...this._instance.config.custom_personal_data_properties || []] : [];
          return this.gn(function(mm, xm) {
            if (!mm || !xm || !xm.length) return mm;
            const Qm = mm.split("#"),
              am = Qm[1],
              Xm = (Qm[0] || "").split("?"),
              Om = Xm[1],
              nm = Xm[0],
              gm = (Om || "").split("&"),
              Ym = [];
            for (let Km = 0; gm.length > Km; Km++) {
              const mm = gm[Km].split("=");
              vX(mm) && (xm.includes(mm[0]) ? Ym.push(mm[0] + "=<masked>") : Ym.push(gm[Km]))
            }
            let cm = nm;
            return null != Om && (cm += "?" + Ym.join("&")), null != am && (cm += "#" + am), cm
          }(xm, Qm))
        }
        gn(mm) {
          const xm = this._instance.config.session_recording;
          if (xm.maskCapturedNetworkRequestFn) {
            var Qm;
            const am = xm.maskCapturedNetworkRequestFn({
              name: mm
            });
            return null !== (Qm = null == am ? void 0 : am.name) && void 0 !== Qm ? Qm : null == am ? void 0 : am.url
          }
          if (xm.maskNetworkRequestFn) {
            const Qm = xm.maskNetworkRequestFn({
              url: mm
            });
            return null == Qm ? void 0 : Qm.url
          }
          return mm
        }
        yn(mm) {
          try {
            return mm.rrwebMethod(), !0
          } catch (xm) {
            return 10 > this.ce.length ? this.ce.push({
              enqueuedAt: mm.enqueuedAt || Date.now(),
              attempt: mm.attempt + 1,
              rrwebMethod: mm.rrwebMethod
            }) : XY.warn("could not emit queued rrweb event.", xm, mm), !1
          }
        }
        Vt(mm, xm) {
          return this.yn(nY((() => YY().addCustomEvent(mm, xm))))
        }
        bn() {
          var mm;
          return this.ae && !0 === (null === (mm = this._instance.config.session_recording) || void 0 === mm ? void 0 : mm.captureJsonLd) && !this.Y.urlBlocked && !0 !== this.de
        }
        wn(mm) {
          if (!this.bn()) return !1;
          try {
            const xm = YY();
            return !!xm && (xm.addCustomEvent("$json_ld", mm), this.bn())
          } catch (mm) {
            return !1
          }
        }
        kn() {
          let mm = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          Promise.resolve().then((() => {
            var xm;
            return null === (xm = this._n) || void 0 === xm ? void 0 : xm.scan(mm)
          }))
        }
        Sn() {
          try {
            if (this._instance.config.capture_pageview || !mX) return;
            const mm = new URL(mX.location.href),
              xm = this.mn(mm.origin + mm.pathname + mm.search);
            this.xn !== xm && (this.xn = xm, this.Vt("$url_changed", {
              href: xm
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
          return this.yn(nY((() => YY().takeFullSnapshot())))
        }
        get In() {
          var mm, xm, Qm;
          if ((null === (mm = this.re) || void 0 === mm ? void 0 : mm.hasPendingTriggers(this.sessionId)) && !["sampled", "active"].includes(this.status)) {
            var am;
            const mm = null === (am = this._instance.config.session_recording) || void 0 === am ? void 0 : am.trigger_pending_buffer_interval_millis;
            return VX(mm) && Number.isFinite(mm) && mm >= 1e3 && 36e5 >= mm ? mm : 6e4
          }
          return null !== (xm = null === (Qm = this._instance.config.session_recording) || void 0 === Qm ? void 0 : Qm.full_snapshot_interval_millis) && void 0 !== xm ? xm : 3e5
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
          this.Y.urlBlocked || (this.Y.urlBlocked = !0, null === (mm = this._n) || void 0 === mm || mm.scan(), clearInterval(this.Tn), XY.info("recording paused due to URL blocker"), this.Vt("recording paused", {
            reason: "url blocker"
          }))
        }
        An() {
          var mm;
          this.Y.urlBlocked && (null === (mm = this._n) || void 0 === mm || mm.scan(), this.Y.urlBlocked = !1, this.jt(), this.kn(), this.Mn(), this.Vt("recording resumed", {
            reason: "left blocked url"
          }), XY.info("recording resumed"))
        }
        $n(mm, xm) {
          var Qm;
          if ("event" === mm && this.Rn(), !this.ue && (null === (Qm = this.re) || void 0 === Qm ? void 0 : Qm.hasPendingTriggers(this.sessionId))) {
            this.ue = !0;
            try {
              var am, Xm;
              const Qm = "url" === mm ? lO : MO;
              null === (am = this._instance.persistence) || void 0 === am || am.register({
                [Qm]: this.sessionId
              }), null === (Xm = this.re) || void 0 === Xm || Xm.updateActiveTriggers(this.sessionId), this.Bt(), this.Ye(), this.qt(mm + "_trigger_matched", {
                ["url" === mm ? "matchedUrl" : "matchedEvent"]: xm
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
          let xm;
          try {
            xm = KX(mm) ? mm : JSON.parse(mm)
          } catch (mm) {
            return void XY.warn("persisted remote config for session recording is invalid and will be ignored", mm)
          }
          if (!this.isStarted && !this.Ue) {
            var Qm;
            const am = null !== (Qm = xm.cache_timestamp) && void 0 !== Qm ? Qm : Date.now();
            if (Date.now() - am > 36e5) return void XY.info("persisted remote config for session recording is stale and will be ignored", {
              cacheTimestamp: am,
              persistedConfig: mm
            })
          }
          return xm
        }
        On(mm, xm, Qm) {
          this._instance.get_property(mm) && (xm(), Qm())
        }
        start(mm) {
          var xm, Qm;
          const am = this.ne;
          if (!am) return void XY.info("remote config must be stored in persistence before recording can start");
          if (!this.isStarted) {
            const mm = !1 !== this.de && !this.we;
            this.Ke(mm ? "no_interaction_since_recording_started" : void 0), this.we = !1, this.ye = mm, this.be = !1
          }
          this.Pe && (this.Pn(), this.tn());
          const {
            sessionId: Xm,
            windowId: Om,
            sessionStartTimestamp: nm
          } = this.Yt.checkAndGetSessionAndWindowId();
          this.Xt = Xm, this.je = Om, this._sessionStartTimestamp = nm, this.Ln(), null === (xm = this._instance.persistence) || void 0 === xm || xm.unregister("$debug_first_full_snapshot_timestamp"), (null == am ? void 0 : am.endpoint) && (this.oe = null == am ? void 0 : am.endpoint), this.re = 2 === (null == am ? void 0 : am.version) && (null == am ? void 0 : am.triggerGroups) && am.triggerGroups.length > 0 ? new dg(this._instance, this.Y, this.qt.bind(this), this.Vt.bind(this), this.Bt.bind(this)) : new rg(this._instance, this.Y, this.tt, this.et, this.qt.bind(this), this.jt.bind(this), this.Bt.bind(this)), this.re.onRemoteConfig(am), null === (Qm = this.Wt) || void 0 === Qm || Qm.call(this), this.Wt = this.re.setupEventTriggerListeners(this._instance.on.bind(this._instance, "eventCaptured"), this.sessionId, ((mm, xm) => this.$n(mm, xm))), this.On(wO, (() => {
            this.overrideSampling()
          }), (() => {
            var mm;
            return null === (mm = this._instance.persistence) || void 0 === mm ? void 0 : mm.unregister(wO)
          })), this.On(IO, (() => {
            this.overrideLinkedFlag()
          }), (() => {
            var mm;
            return null === (mm = this._instance.persistence) || void 0 === mm ? void 0 : mm.unregister(IO)
          })), this.On(BO, (() => {
            this.overrideTrigger("event")
          }), (() => {
            var mm;
            return null === (mm = this._instance.persistence) || void 0 === mm ? void 0 : mm.unregister(BO)
          })), this.On(EO, (() => {
            this.overrideTrigger("url")
          }), (() => {
            var mm;
            return null === (mm = this._instance.persistence) || void 0 === mm ? void 0 : mm.unregister(EO)
          })), this.re.makeSamplingDecisions(this.sessionId), this.Dn(), this.ke || (UX(mX, "beforeunload", this.Ze), UX(mX, "pagehide", this.en), UX(mX, "offline", this.nn), UX(mX, "online", this.rn), UX(QX, "visibilitychange", this.sn), !this.De && cX(this.Yt.onSessionId) && (this.De = this.Yt.onSessionId(this.qe)), !this.Fe && cX(this.Yt.on) ? this.Fe = this.Yt.on("forcedIdleReset", (() => {
            this.ze(), this.de = "unknown", this.stop(), this.Ne = this.Yt.onSessionId(((mm, xm, Qm) => {
              var am;
              null === (am = this.Ne) || void 0 === am || am.call(this), this.Ne = void 0, this.qe(mm, xm, Qm)
            }))
          })) : cX(this.Yt.on) || XY.warn("bundled core has no SessionIdManager.on (requires posthog-js >= 1.268.6); recording will start but skip forced-idle-reset handling"), bX(this.Le) && (this.Le = this._instance.on("eventCaptured", (mm => {
            try {
              if ("$pageview" === mm.event) {
                const xm = (null == mm ? void 0 : mm.properties.$current_url) ? this.mn(mm.properties.$current_url) : "";
                if (!xm) return;
                this.Vt("$pageview", {
                  href: xm
                })
              }
            } catch (mm) {
              XY.error("Could not add $pageview to rrweb session", mm)
            }
          }))), "active" === this.status && this.qt(mm || "recording_initialized"))
        }
        Fn() {
          var mm, xm, Qm, am, Xm, Om;
          null == mX || mX.removeEventListener("beforeunload", this.Ze), null == mX || mX.removeEventListener("pagehide", this.en), null == mX || mX.removeEventListener("offline", this.nn), null == mX || mX.removeEventListener("online", this.rn), null == QX || QX.removeEventListener("visibilitychange", this.sn), clearInterval(this.Tn), this.Nn(), null === (mm = this.Le) || void 0 === mm || mm.call(this), this.Le = void 0, null === (xm = this.Wt) || void 0 === xm || xm.call(this), this.Wt = void 0, null === (Qm = this.De) || void 0 === Qm || Qm.call(this), this.De = void 0, null === (am = this.Fe) || void 0 === am || am.call(this), this.Fe = void 0, null === (Xm = this.Ne) || void 0 === Xm || Xm.call(this), this.Ne = void 0, null === (Om = this.re) || void 0 === Om || Om.stop(), this.qn(), this.Pn()
        }
        Pn() {
          this.Oe += 1, this.Ae = [], this.$e = 0, this.jn = void 0, this.Pe = !1
        }
        qn() {
          var mm, xm;
          null === (mm = this.Bn) || void 0 === mm || mm.stop(), this.ce = [], null === (xm = this._n) || void 0 === xm || xm.stop(), this._n = void 0, this.ae = !1;
          try {
            var Qm;
            null === (Qm = this.se) || void 0 === Qm || Qm.call(this)
          } catch (mm) {
            XY.warn("could not stop rrweb", mm)
          }
          this.se = void 0
        }
        zn() {
          if (!this.jn || 0 === this.$e) return !1;
          if (this.Pe) return !0;
          this.Pe = !0, this.Hn = void 0;
          const mm = this.Oe;
          return this.Nn(), this.qn(), this.jn.catch((() => {})).then((() => {
            mm === this.Oe && (this.Pe = !1, this.Ye(), this.tn(), this.Un(), this.Fn(), XY.info("stopped"))
          })).catch((() => {
            this.Pe = !1, this.Un(), this.Fn(), XY.info("stopped")
          })), !0
        }
        stop() {
          if (this.qn(), this.Ue) this.Xe();
          else if (this.zn()) return;
          this.Ye(), this.tn(), this.Un(), this.Fn(), XY.info("stopped")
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
            var xm, Qm;
            this.stop(), this.Wn = void 0, this.me = 0, this.fe = 0, this.ve = 0, this.pe = 0, null === (xm = gY()) || void 0 === xm || null === (Qm = xm.resetSnapshotCostState) || void 0 === Qm || Qm.call(xm), this.start("session_id_changed")
          } finally {
            this.Ue = !1
          }
          this.Ke(mm ? "no_interaction_since_session_rotated" : void 0), this.ye = !1
        }
        Ke(mm) {
          let {
            preserveLogDedup: xm = !1
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.ge = !yX(mm), this.Hn = mm, yX(mm)) return void(xm || (this.Vn = void 0));
          if (this.Ue) return;
          const Qm = `${this.sessionId}:${mm}`;
          Qm !== this.Vn && (this.Vn = Qm, XY.info(`holding buffer: ${mm}. nothing is uploaded until the user interacts with the page`))
        }
        Rn() {
          this.isStarted || (this.we = !0), this.ge && (this.Ke(void 0), this.ye = !1, this.be && (this.be = !1, this.jt()), this.Gn())
        }
        discard() {
          let {
            discardProducerEvents: mm = !1
          } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          this.ge = !0, mm && (this.tn(), this.qn()), this.tn(), this.Fn(), this.tn(), this.Un(), XY.info("discarded")
        }
        Qn(mm, xm, Qm, am, Xm) {
          if (-1 === Qm) return this.me += 1, void XY.warn("could not stringify event - dropping it to keep the rest of the recording");
          const Om = {
            $snapshot_bytes: Qm,
            $snapshot_data: xm,
            $session_id: am,
            $window_id: Xm
          };
          "disabled" !== this.status ? (this.Zn(mm, am), this.Jn(Om)) : this.tn()
        }
        Kn() {
          try {
            this.Xn()
          } catch (mm) {
            this.Se || (this.Se = !0, XY.error("could not track full snapshot cost", mm))
          }
        }
        Xn() {
          var mm, xm;
          const Qm = null === (mm = gY()) || void 0 === mm || null === (xm = mm.getLastSnapshotCost) || void 0 === xm ? void 0 : xm.call(mm);
          Qm && Qm !== this.Wn && (this.Wn = Qm, 500 > Qm.durationMs || XY.warn("full snapshot was slow, the page may have been unresponsive while it ran", {
            durationMs: Math.round(Qm.durationMs),
            stylesheetMs: Math.round(Qm.stylesheetMs),
            nodeCount: Qm.nodeCount,
            cssRuleCount: Qm.cssRuleCount,
            nonDeferrableCssRuleCount: Qm.nonDeferrableCssRuleCount,
            deferredStylesheetCount: Qm.deferredStylesheetCount
          }))
        }
        Zn(mm, xm) {
          2 !== mm.type ? 3 === mm.type && (yX(this.Te) || this.Te === xm || this.Re === xm || (this.Re = xm, XY.info("incremental snapshot for a session with no full snapshot - requesting one", {
            sessionId: xm
          }), this.jt())) : this.Te = xm
        }
        Yn(mm) {
          mm.counted && mm.generation === this.Oe && (this.$e = Math.max(0, this.$e - 1)), mm.counted = !1, this.Ae = this.Ae.filter((xm => xm !== mm))
        }
        ti(mm, xm, Qm) {
          mm.processed || mm.generation !== this.Oe || (mm.processed = !0, this.Qn(mm.event, xm, Qm, mm.targetSessionId, mm.targetWindowId))
        }
        ei(mm) {
          try {
            let xm, Qm = mm.event;
            if (mm.compressionEnabled) try {
              ({
                event: Qm,
                size: xm
              } = kY(mm.event))
            } catch (mm) {
              XY.warn("could not process queued compression event - will use uncompressed event", mm)
            }
            yX(xm) && (xm = dn(mm.event));
            try {
              this.ti(mm, Qm, xm)
            } catch (mm) {
              XY.warn("could not capture queued compression event", mm)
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
              XY.warn("could not drain queued compression event", mm)
            }
          }))
        }
        ni(mm, xm, Qm, am) {
          var Xm = this;
          const nm = {
            event: mm,
            compressionEnabled: xm,
            targetSessionId: Qm,
            targetWindowId: am,
            generation: this.Oe,
            processed: !1,
            counted: !0
          };
          this.Ae.push(nm), this.$e += 1;
          const gm = (Ym = Om((function*() {
            try {
              if (nm.processed) return;
              let Qm, am;
              try {
                const Xm = xm ? tY(mm) ? yield function(mm) {
                  return oY.apply(this, arguments)
                }(mm): kY(mm): {
                  event: mm,
                  size: dn(mm)
                };
                Qm = Xm.event, am = Xm.size
              } catch (xm) {
                XY.warn("could not process queued compression event - will use uncompressed event", xm), Qm = mm, am = dn(mm)
              }
              Xm.ti(nm, Qm, am)
            } finally {
              Xm.Yn(nm)
            }
          })), function() {
            return Ym.apply(this, arguments)
          });
          var Ym;
          this.jn = this.jn ? this.jn.catch((() => {})).then(gm) : gm()
        }
        onRRwebEmit(mm) {
          var xm, Qm, am, Xm, Om, nm, gm, Ym, cm, Km, ym, em;
          if (!this._instance.sessionManager) return;
          if (this.Cn(), !mm || !KX(mm)) return;
          if (4 === mm.type) {
            const xm = this.mn(mm.data.href);
            if (this.xn = xm, !xm) return;
            mm.data.href = xm
          } else this.Sn();
          if (null === (xm = this.re) || void 0 === xm || xm.checkUrlTriggers(this.sessionId, (() => this.En()), (() => this.An()), ((mm, xm) => this.$n(mm, xm))), this.Y.urlBlocked && (5 !== (Km = mm).type || "recording paused" !== Km.data.tag)) return;
          2 === mm.type && (this.Kn(), Promise.resolve().then((() => this.Kn())), this.Mn(), null === (ym = this.Bn) || void 0 === ym || ym.reset(), null === (em = this._instance.persistence) || void 0 === em || em.register_once({
            $debug_first_full_snapshot_timestamp: mm.timestamp
          }, void 0));
          const Fm = 2 === mm.type && (null === (Qm = this.re) || void 0 === Qm ? void 0 : Qm.hasPendingTriggers(this.sessionId));
          Fm && this.ii();
          const bm = this.Bn ? this.Bn.throttleMutations(mm) : mm;
          if (!bm) return void(!0 === this.de && this.he++);
          const Vm = function(mm) {
              const xm = mm;
              if (xm && KX(xm) && 6 === xm.type && KX(xm.data) && "rrweb/console@1" === xm.data.plugin) {
                xm.data.payload.payload.length > 10 && (xm.data.payload.payload = xm.data.payload.payload.slice(0, 10), xm.data.payload.payload.push("...[truncated]"));
                const Qm = [];
                for (let mm = 0; xm.data.payload.payload.length > mm; mm++) Qm.push(xm.data.payload.payload[mm] && xm.data.payload.payload[mm].length > 2e3 ? xm.data.payload.payload[mm].slice(0, 2e3) + "...[truncated]" : xm.data.payload.payload[mm]);
                return xm.data.payload.payload = Qm, mm
              }
              return mm
            }(bm),
            Dm = function(mm) {
              return rY(mm) ? mm.data.payload : null
            }(Vm),
            um = function(mm) {
              return dY(mm) ? mm.data.payload : null
            }(Vm),
            Pm = function(mm) {
              return TY(mm) ? mm.data.payload : null
            }(Vm);
          Dm || um ? (null == Dm ? void 0 : Dm.lastActivityTimestamp) && (Vm.timestamp = Dm.lastActivityTimestamp) : (null == Pm ? void 0 : Pm.sessionId) || this.ri(Vm);
          const tm = null !== (am = null !== (Xm = null !== (Om = null == Dm ? void 0 : Dm.currentSessionId) && void 0 !== Om ? Om : null == um ? void 0 : um.nextSessionId) && void 0 !== Xm ? Xm : null == Pm ? void 0 : Pm.sessionId) && void 0 !== am ? am : this.Xt,
            Jm = null !== (nm = null !== (gm = null !== (Ym = null == Dm ? void 0 : Dm.currentWindowId) && void 0 !== Ym ? Ym : null == um ? void 0 : um.nextWindowId) && void 0 !== gm ? gm : null == Pm ? void 0 : Pm.windowId) && void 0 !== nm ? nm : this.je;
          if (!0 === this.de && ! function(mm) {
              return TY(mm) || rY(mm) || dY(mm)
            }(Vm)) return void(function(mm) {
            return 2 === mm.type || 4 === mm.type || 3 === mm.type && 9 !== mm.data.source
          }(Vm) && this.he++);
          2 === Vm.type && (this.he = 0), Pm && (Vm.timestamp = Pm.lastActivityTimestamp + Pm.threshold);
          const Am = this.ae;
          this.ae = !0, Fm ? this.kn(!0) : Am || this.kn();
          const Zm = null === (cm = this._instance.config.session_recording.compress_events) || void 0 === cm || cm;
          if (5 === Vm.type && "$json_ld" === Vm.data.tag) {
            let xm;
            try {
              xm = mX ? this.mn(mX.location.href) : void 0
            } catch (mm) {}
            Vm.data.href = xm
          }
          if (this.$e > 0 || Zm && tY(Vm)) return void this.ni(Vm, Zm, tm, Jm);
          const {
            event: km,
            size: om
          } = Zm ? kY(Vm) : {
            event: Vm,
            size: dn(Vm)
          };
          this.Qn(Vm, km, om, tm, Jm)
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
          }) : Xn
        }
        log(mm) {
          let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "log";
          var Qm;
          null === (Qm = this._instance.sessionRecording) || void 0 === Qm || Qm.onRRwebEmit({
            type: 6,
            data: {
              plugin: "rrweb/console@1",
              payload: {
                level: xm,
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
            const xm = null == mX || null === (mm = mX.location) || void 0 === mm ? void 0 : mm.href;
            if (!xm) return;
            const Qm = this.mn(xm);
            if (!Qm) return;
            return new URL(Qm).hostname || void 0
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
          return this.Te !== this.Rt.sessionId && 0 !== this.Rt.data.length && this.Rt.data.every((mm => 5 === (null == mm ? void 0 : mm.type) && !rY(mm) && !dY(mm)))
        }
        li() {
          var mm, xm;
          return null !== (mm = null === (xm = this.re) || void 0 === xm ? void 0 : xm.getPendingTriggerConditions(this.sessionId)) && void 0 !== mm ? mm : []
        }
        ui(mm) {
          if ("buffering" !== mm) return yX(this.ci) || this._instance.register_for_session({
            [CO]: []
          }), void(this.ci = void 0);
          const xm = this.li();
          if (0 === xm.length) return yX(this.ci) || this._instance.register_for_session({
            [CO]: []
          }), void(this.ci = void 0);
          const Qm = xm.join(", "),
            am = `${this.sessionId}:${Qm}`;
          am !== this.ci && (this.ci = am, this._instance.register_for_session({
            [CO]: xm
          }), XY.info(`buffering: ${Qm}`))
        }
        di() {
          var mm;
          return "memory" !== this._instance.config.persistence && !0 !== (null === (mm = this._instance.persistence) || void 0 === mm ? void 0 : mm.hi) && Vg.At()
        }
        fi() {
          0 !== this.Rt.data.length && this.Rt.size !== this.pi && 943718.4 >= this.Rt.size && this.di() && (this.pi = this.Rt.size, Vg.$t(this.an, this.Rt))
        }
        Ln() {
          if (this.Ee || !this.di()) return;
          this.Ee = !0;
          const mm = Vg.Dt(this.an);
          Vg.Pt(this.an), KX(mm) && vX(mm.data) && 0 !== mm.data.length && vX(mm.sizes) && mm.sizes.length === mm.data.length && VX(mm.size) && mm.sessionId === this.Xt && mm.windowId === this.je && (this.Rt.data.length > 0 || (this.Rt = mm))
        }
        Ye() {
          let mm = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          var xm;
          if (this.Nn(), this.ge) return this.Rt;
          if (this.ai()) return this.Rt.size > 943718.4 ? this.tn() : (mm && this.fi(), this.Rt);
          const Qm = this.Rt;
          null === (xm = this.re) || void 0 === xm || xm.ensureSamplingDecision(this.sessionId);
          const Xm = this.Ge(),
            Om = this.status;
          if (this.ui(Om), "buffering" === Om || "paused" === Om || "disabled" === Om || Xm) return !mm || "active" !== Om && "sampled" !== Om || this.fi(), this.Gn(), this.Rt;
          if (this.Rt !== Qm) return this.Rt;
          if (Qm.data.length > 0) {
            var nm;
            const mm = this.oi();
            Gn(Qm).forEach((xm => {
              try {
                var Qm;
                null === (Qm = this.Be) || void 0 === Qm || Qm.trackSize(xm.sessionId, xm.size), this.mi(am(am(am(am({
                  $snapshot_bytes: xm.size,
                  $snapshot_data: xm.data,
                  $session_id: xm.sessionId,
                  $window_id: xm.windowId,
                  $lib: Dg.LIB_NAME,
                  $lib_version: Dg.LIB_VERSION,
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
                XY.warn("could not capture snapshot chunk - skipping it", mm)
              }
            })), yX(this.pi) || (Vg.Pt(this.an), this.pi = void 0), null === (nm = this.re) || void 0 === nm || nm.onFlushComplete()
          }
          return this.tn()
        }
        Jn(mm) {
          var xm;
          const Qm = 2 + ((null === (xm = this.Rt) || void 0 === xm ? void 0 : xm.data.length) || 0),
            am = mm.$session_id,
            Xm = this.Rt.sessionId !== am;
          if (Xm || !0 !== this.de && !this.ge && this.Rt.size + mm.$snapshot_bytes + Qm > 943718.4) {
            const xm = this.Xt;
            if (this.Rt = this.Ye(), this.Xt !== xm) return;
            Xm && this.Rt.data.length > 0 && (this.Rt = this.tn()), this.Rt.sessionId = am, this.Rt.windowId = mm.$window_id
          }
          this.ge && (this.be || this.Rt.size + mm.$snapshot_bytes + Qm > 943718.4) ? this.be = !0 : (this.Rt.size += mm.$snapshot_bytes, this.Rt.data.push(mm.$snapshot_data), this.Rt.sizes.push(mm.$snapshot_bytes), !0 === this.de || this.ge || this.Gn())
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
          var mm, xm;
          const Qm = null === (mm = this.Rt) || void 0 === mm ? void 0 : mm.data[(null === (xm = this.Rt) || void 0 === xm ? void 0 : xm.data.length) - 1];
          return Qm ? Qm.timestamp - this._sessionStartTimestamp : null
        }
        ii() {
          if (!this.Rt || 0 === this.Rt.data.length) return this.tn();
          let mm = -1;
          for (let xm = this.Rt.data.length - 1; xm >= 0; xm--)
            if (4 === this.Rt.data[xm].type) {
              mm = xm;
              break
            } return 0 > mm ? this.tn() : (this.Rt.data = this.Rt.data.slice(mm), this.Rt.sizes = this.Rt.sizes.slice(mm), this.Rt.size = this.Rt.sizes.reduce(((mm, xm) => mm + xm), 0), this.Rt)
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
        qt(mm, xm) {
          this._instance.register_for_session({
            [an]: mm
          }), XY.info(mm.replace("_", " "), xm), "session_id_changed" !== mm && this.Vt("$recording_started", am({
            reason: mm
          }, xm))
        }
        gi(mm) {
          var xm;
          return 3 === mm.type && -1 !== OY.indexOf(null === (xm = mm.data) || void 0 === xm ? void 0 : xm.source)
        }
        ri(mm) {
          const xm = this.gi(mm);
          xm || !0 === this.de || mm.timestamp - this.le > this.te && (this.de = !0, clearInterval(this.Tn), this.Vt("sessionIdle", {
            eventTimestamp: mm.timestamp,
            lastActivityTimestamp: this.le,
            threshold: this.te,
            bufferLength: this.Rt.data.length,
            bufferSize: this.Rt.size,
            sessionId: this.Xt,
            windowId: this.je
          }), this.Ye());
          const {
            windowId: Qm,
            sessionId: am
          } = this.Yt.checkAndGetSessionAndWindowId(!xm, mm.timestamp);
          let Xm = !1;
          if (xm && (this.le = mm.timestamp, this.de)) {
            const xm = "unknown" === this.de;
            this.de = !1, xm || (this.Vt("sessionNoLongerIdle", {
              reason: "user activity",
              type: mm.type
            }), Xm = !0)
          }
          const Om = this.Xt !== am,
            nm = this.je !== Qm;
          if (this.je = Qm, this.Xt = am, Om || nm) {
            const mm = Om && !1 !== this.de;
            mm && (this.de = "unknown"), this.He(mm)
          } else if (xm && this.Rn(), Xm) {
            var gm;
            const mm = ["sampled", "active"].includes(this.status) || (null === (gm = this.re) || void 0 === gm ? void 0 : gm.hasPendingTriggers(this.sessionId));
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
            [xn]: this.yi,
            [Qn]: this._e
          }
        }
        get yi() {
          var mm, xm, Qm;
          return !!this.se && (null === (mm = null === (xm = YY()) || void 0 === xm || null === (Qm = xm.isRecording) || void 0 === Qm ? void 0 : Qm.call(xm)) || void 0 === mm || mm)
        }
        Dn() {
          var mm;
          if (this.se) return;
          this._e = !0;
          const xm = {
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
            Qm = this._instance.config.session_recording;
          for (const [Km, ym] of Object.entries(Qm || {}))
            if (Km in xm)
              if ("maskInputOptions" === Km) xm.maskInputOptions = am({
                password: !0
              }, ym);
              else if ("sampling" === Km) {
            const mm = null != ym ? ym : {},
              Qm = {};
            yX(mm.mousemove) || (Qm.mousemove = mm.mousemove), yX(mm.mouseInteraction) || (Qm.mouseInteraction = mm.mouseInteraction), xm.sampling = Qm
          } else xm[Km] = ym;
          var Xm, Om, nm, gm;
          !0 === (null == Qm ? void 0 : Qm.captureJsonLd) && !0 !== xm.slimDOMOptions && "all" !== xm.slimDOMOptions && (xm.slimDOMOptions = am(am({}, xm.slimDOMOptions), {}, {
            script: !0
          })), this.dn && this.dn.enabled && (xm.recordCanvas = !0, xm.sampling = am(am({}, xm.sampling), {}, {
            canvas: this.dn.fps
          }), xm.dataURLOptions = {
            type: "image/webp",
            quality: this.dn.quality
          }, xm.canvasResolutionScale = this.cn, xm.canvasMasking = {
            configured: () => {
              var mm;
              return cX(null === (mm = this._instance.config.session_recording) || void 0 === mm || null === (mm = mm.canvasCapture) || void 0 === mm ? void 0 : mm.maskRegionsFn)
            },
            regionsFn: mm => {
              var xm;
              const Qm = null === (xm = this._instance.config.session_recording) || void 0 === xm || null === (xm = xm.canvasCapture) || void 0 === xm ? void 0 : xm.maskRegionsFn;
              if (cX(Qm)) try {
                var am;
                return null !== (am = Qm(mm)) && void 0 !== am ? am : null
              } catch (mm) {
                return this.Ie || (this.Ie = !0, XY.warn("canvasCapture.maskRegionsFn threw, canvas frames will be skipped", mm)), null
              }
            }
          }), this.ln && (xm.maskAllInputs = null === (Xm = this.ln.maskAllInputs) || void 0 === Xm || Xm, xm.maskTextSelector = null !== (Om = this.ln.maskTextSelector) && void 0 !== Om ? Om : void 0, xm.blockSelector = null !== (nm = this.ln.blockSelector) && void 0 !== nm ? nm : void 0, xm.maskAllElementAttributes = null !== (gm = this.ln.maskAllElementAttributes) && void 0 !== gm && gm), xm.maskAllElementAttributes && xm.maskAttributeFn && (xm.maskAttributeFn = void 0, this.Ce || (this.Ce = !0, XY.warn('`maskAllElementAttributes` and `maskAttributeFn` are mutually exclusive, and `maskAttributeFn` is being ignored. Remove one of the two. Note that `maskAllElementAttributes` can also come from your project\'s "Privacy and masking" settings. See https://posthog.com/docs/session-replay/privacy'))), this.un();
          const Ym = YY();
          if (!Ym) return void XY.error("_startRecorder was called but rrwebRecord is not available. This indicates something has gone wrong.");
          this.Bn = null !== (mm = this.Bn) && void 0 !== mm ? mm : new Fg(Ym, {
            refillRate: this._instance.config.session_recording.__mutationThrottlerRefillRate,
            bucketSize: this._instance.config.session_recording.__mutationThrottlerBucketSize,
            onBlockedNode: (mm, xm) => {
              const Qm = `Too many mutations on node '${mm}'. Rate limiting. This could be due to SVG animations or something similar`;
              XY.info(Qm, {
                node: xm
              }), this.log("[SessionRecording] " + Qm, "warn")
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
          const cm = this.vn();
          if (this.se = Ym(am(am({
              emit: mm => {
                this.onRRwebEmit(mm)
              },
              plugins: cm,
              errorHandler: (mm, xm) => "rrweb" === xm && (this.Me || (this.Me = !0, XY.error("rrweb internal error - recording will continue but may be incomplete", mm)), !0)
            }, xm), {}, {
              recordAfter: "DOMContentLoaded"
            })), !this.se) return this.ke = !0, void XY.error("rrweb failed to start - Loss of recording data is possible. Check the browser console for rrweb errors.");
          this.ke = !1, !0 === (null == Qm ? void 0 : Qm.captureJsonLd) && QX && (null == mX ? void 0 : mX.MutationObserver) && !this._n && (this._n = function(mm, xm, Qm) {
            const am = new WeakMap,
              Xm = Qm.getCaptureState || (() => !0);
            let Om = Gg;
            const nm = function(mm, xm) {
                const Qm = xm.attributeFilter;
                return xm.maskAllElementAttributes || xm.maskAttributeFn || (null == Qm ? void 0 : Qm.length) && !Qm.includes("id") ? Ug : Qm => {
                  const am = mm.getElementById(Qm);
                  return !!am && "SCRIPT" !== am.nodeName && (!xm.isRecordedElement || xm.isRecordedElement(am)) && !xY(am, xm.blockClass, xm.blockSelector)
                }
              }(mm, Qm),
              gm = xm => {
                try {
                  const gm = Xm();
                  if (!Om || !1 === gm || !xm.isConnected || xm.ownerDocument !== mm || function(mm, xm) {
                      return xY(mm, xm.blockClass, xm.blockSelector) || xY(mm, xm.maskTextClass, xm.maskTextSelector)
                    }(xm, Qm)) return;
                  const Ym = function(mm) {
                    let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ug,
                      Qm = arguments.length > 2 ? arguments[2] : void 0;
                    if (!mm || mm.length > Gg) return null;
                    try {
                      const am = JSON.parse(mm),
                        Xm = {
                          maskUrl: Qm,
                          remainingNodes: 2048,
                          exceeded: !1
                        },
                        Om = vX(am) ? am.map((mm => Rg(mm, xm, Xm))) : Rg(am, xm, Xm);
                      if (Xm.exceeded || FX(Om) || vX(Om) && (!Om.length || Om.some(FX))) return null;
                      const nm = JSON.stringify(Om);
                      return nm.length > 2e4 ? null : [Om, nm]
                    } catch (mm) {
                      return null
                    }
                  }(xm.text, nm, Qm.maskUrl);
                  if (!Ym) return void am.delete(xm);
                  const [cm, Km] = Ym;
                  if (FX(gm)) return void am.set(xm, Km);
                  if (am.get(xm) !== Km) {
                    if (Km.length > Om) return void(Om = 0);
                    Qm.emit(cm) && (am.set(xm, Km), Om -= Km.length)
                  }
                } catch (mm) {
                  return
                }
              };
            try {
              const Qm = new xm((mm => {
                try {
                  if (!Om || !1 === Xm()) return;
                  const xm = mm => {
                    for (const xm of QY(mm)) gm(xm)
                  };
                  for (const Qm of mm)
                    if ("childList" === Qm.type) Hg(Qm.target) && gm(Qm.target), Qm.addedNodes.forEach(xm);
                    else if ("characterData" === Qm.type) {
                    const mm = Qm.target.parentNode;
                    mm && Hg(mm) && gm(mm)
                  } else "attributes" === Qm.type && Hg(Qm.target) && gm(Qm.target)
                } catch (mm) {
                  return
                }
              }));
              return Qm.observe(mm, {
                attributes: !0,
                attributeFilter: ["type"],
                characterData: !0,
                childList: !0,
                subtree: !0
              }), {
                scan() {
                  let xm = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
                  Om && !1 !== Xm() && QY(mm.documentElement).forEach((mm => {
                    xm && am.delete(mm), gm(mm)
                  }))
                },
                stop: () => Qm.disconnect()
              }
            } catch (mm) {
              return {
                scan() {},
                stop() {}
              }
            }
          }(QX, mX.MutationObserver, {
            maskUrl: mm => this.mn(mm),
            attributeFilter: xm.attributeFilter,
            blockClass: xm.blockClass,
            blockSelector: xm.blockSelector,
            isRecordedElement: mm => Ym.mirror.getId(mm) > 0,
            maskAllElementAttributes: xm.maskAllElementAttributes,
            maskAttributeFn: xm.maskAttributeFn,
            maskTextClass: xm.maskTextClass,
            maskTextSelector: xm.maskTextSelector,
            getCaptureState: () => {
              var mm;
              return !0 !== (null === (mm = this._instance.config.session_recording) || void 0 === mm ? void 0 : mm.captureJsonLd) || this.Y.urlBlocked || this.Y.isCurrentUrlBlocked() ? null : this.bn()
            },
            emit: mm => this.wn(mm)
          }), this.Y.isCurrentUrlBlocked() && this._n.scan()), this.le = Date.now(), this.de = DX(this.de) ? this.de : "unknown", this.tryAddCustomEvent("$remote_config_received", this.ne), this.Vt("$session_options", {
            sessionRecordingOptions: xm,
            activePlugins: cm.map((mm => null == mm ? void 0 : mm.name))
          }), this.Vt("$posthog_config", {
            config: this._instance.config
          })
        }
        tryAddCustomEvent(mm, xm) {
          return this.Vt(mm, xm)
        }
      };
      OX.__PosthogExtensions__ = OX.__PosthogExtensions__ || {}, OX.__PosthogExtensions__.rrwebPlugins = {
        getRecordConsolePlugin: mm => ({
          name: "rrweb/console@1",
          observer: Ha,
          options: mm
        }),
        getRecordNetworkPlugin: mm => ({
          name: "rrweb/network@1",
          observer: NO,
          options: mm
        })
      }, OX.__PosthogExtensions__.rrweb = {
        record: Na,
        version: "v2",
        wasMaxDepthReached: () => QQ,
        resetMaxDepthState() {
          QQ = !1, xQ = !1
        },
        getLastSnapshotCost: () => Bm,
        getMutationCost: () => am({}, Wm),
        getDeferredStylesheetStats: () => am({}, jm),
        getDiscardedDurationSamples: () => Gm,
        getObserverInitFailures: () => LQ.size ? Array.from(LQ) : void 0,
        resetSnapshotCostState() {
          Nm = 0, wm = 0, Im = 0, sm = 0, Gm = 0, Em = {
            durationMs: 0,
            stylesheetMs: 0,
            nodeCount: 0,
            cssRuleCount: 0,
            nonDeferrableCssRuleCount: 0,
            deferredStylesheetCount: 0
          }, Bm = null, pm = null, lm = [], Mm = 0, im = 0, Wm = {
            slowestBatchMs: 0
          }, jm = {
            deferredCount: 0,
            failedCount: 0,
            abandonedCount: 0,
            totalMs: 0,
            slowestSliceMs: 0
          }
        }
      }, OX.__PosthogExtensions__.initSessionRecording = (mm, xm) => new sY(mm, xm)
    }()
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);