export const id = 72;
export const ids = [72];
export const modules = {
  42832: () => {
    ! function() {
      function ii(ui) {
        return (ii = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ii) {
          return typeof ii
        } : function(ii) {
          return ii && "function" == typeof Symbol && ii.constructor === Symbol && ii !== Symbol.prototype ? "symbol" : typeof ii
        })(ui)
      }

      function ui(ui, Ui, ei) {
        return (Ui = function(ui) {
          var Ui = function(ui) {
            if ("object" != ii(ui) || !ui) return ui;
            var Ui = ui[Symbol.toPrimitive];
            if (void 0 !== Ui) {
              var ei = Ui.call(ui, "string");
              if ("object" != ii(ei)) return ei;
              throw new TypeError("@@toPrimitive must return a primitive value.")
            }
            return String(ui)
          }(ui);
          return "symbol" == ii(Ui) ? Ui : Ui + ""
        }(Ui)) in ui ? Object.defineProperty(ui, Ui, {
          value: ei,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : ui[Ui] = ei, ui
      }

      function Ui(ii, ui) {
        var Ui = Object.keys(ii);
        if (Object.getOwnPropertySymbols) {
          var ei = Object.getOwnPropertySymbols(ii);
          ui && (ei = ei.filter((function(ui) {
            return Object.getOwnPropertyDescriptor(ii, ui).enumerable
          }))), Ui.push.apply(Ui, ei)
        }
        return Ui
      }

      function ei(ii) {
        for (var ei = 1; arguments.length > ei; ei++) {
          var Ri = null != arguments[ei] ? arguments[ei] : {};
          ei % 2 ? Ui(Object(Ri), !0).forEach((function(Ui) {
            ui(ii, Ui, Ri[Ui])
          })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ii, Object.getOwnPropertyDescriptors(Ri)) : Ui(Object(Ri)).forEach((function(ui) {
            Object.defineProperty(ii, ui, Object.getOwnPropertyDescriptor(Ri, ui))
          }))
        }
        return ii
      }

      function Ri(ii, ui, Ui, ei, Ri, Wi, mi) {
        try {
          var li = ii[Wi](mi),
            Gi = li.value
        } catch (ii) {
          return void Ui(ii)
        }
        li.done ? ui(Gi) : Promise.resolve(Gi).then(ei, Ri)
      }

      function Wi(ii) {
        return function() {
          var ui = this,
            Ui = arguments;
          return new Promise((function(ei, Wi) {
            var mi = ii.apply(ui, Ui);

            function li(ii) {
              Ri(mi, ei, Wi, li, Gi, "next", ii)
            }

            function Gi(ii) {
              Ri(mi, ei, Wi, li, Gi, "throw", ii)
            }
            li(void 0)
          }))
        }
      }
      const mi = ["type"];
      var li = function(ii) {
          return ii[ii.DomContentLoaded = 0] = "DomContentLoaded", ii[ii.Load = 1] = "Load", ii[ii.FullSnapshot = 2] = "FullSnapshot", ii[ii.IncrementalSnapshot = 3] = "IncrementalSnapshot", ii[ii.Meta = 4] = "Meta", ii[ii.Custom = 5] = "Custom", ii[ii.Plugin = 6] = "Plugin", ii
        }({}),
        Gi = function(ii) {
          return ii[ii.Mutation = 0] = "Mutation", ii[ii.MouseMove = 1] = "MouseMove", ii[ii.MouseInteraction = 2] = "MouseInteraction", ii[ii.Scroll = 3] = "Scroll", ii[ii.ViewportResize = 4] = "ViewportResize", ii[ii.Input = 5] = "Input", ii[ii.TouchMove = 6] = "TouchMove", ii[ii.MediaInteraction = 7] = "MediaInteraction", ii[ii.StyleSheetRule = 8] = "StyleSheetRule", ii[ii.CanvasMutation = 9] = "CanvasMutation", ii[ii.Font = 10] = "Font", ii[ii.Log = 11] = "Log", ii[ii.Drag = 12] = "Drag", ii[ii.StyleDeclaration = 13] = "StyleDeclaration", ii[ii.Selection = 14] = "Selection", ii[ii.AdoptedStyleSheet = 15] = "AdoptedStyleSheet", ii[ii.CustomElement = 16] = "CustomElement", ii
        }({}),
        Ii = function(ii) {
          return ii[ii.MouseUp = 0] = "MouseUp", ii[ii.MouseDown = 1] = "MouseDown", ii[ii.Click = 2] = "Click", ii[ii.ContextMenu = 3] = "ContextMenu", ii[ii.DblClick = 4] = "DblClick", ii[ii.Focus = 5] = "Focus", ii[ii.Blur = 6] = "Blur", ii[ii.TouchStart = 7] = "TouchStart", ii[ii.TouchMove_Departed = 8] = "TouchMove_Departed", ii[ii.TouchEnd = 9] = "TouchEnd", ii[ii.TouchCancel = 10] = "TouchCancel", ii
        }({}),
        vi = function(ii) {
          return ii[ii.Mouse = 0] = "Mouse", ii[ii.Pen = 1] = "Pen", ii[ii.Touch = 2] = "Touch", ii
        }({}),
        Si = function(ii) {
          return ii[ii["2D"] = 0] = "2D", ii[ii.WebGL = 1] = "WebGL", ii[ii.WebGL2 = 2] = "WebGL2", ii
        }({}),
        Pi = function(ii) {
          return ii[ii.Play = 0] = "Play", ii[ii.Pause = 1] = "Pause", ii[ii.Seeked = 2] = "Seeked", ii[ii.VolumeChange = 3] = "VolumeChange", ii[ii.RateChange = 4] = "RateChange", ii
        }({}),
        Di = function(ii) {
          return ii[ii.Document = 0] = "Document", ii[ii.DocumentType = 1] = "DocumentType", ii[ii.Element = 2] = "Element", ii[ii.Text = 3] = "Text", ii[ii.CDATA = 4] = "CDATA", ii[ii.Comment = 5] = "Comment", ii
        }({});

      function Zi(ii, ui) {
        return -1 !== ii.indexOf(ui)
      }
      "Mobile".toLowerCase(), "Tablet".toLowerCase(), new RegExp("Xbox", "i"), new RegExp("Nintendo", "i"), new RegExp("PlayStation", "i"), new RegExp("Windows", "i"), Date, Date, new RegExp(/[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi.source, "i");
      var Xi = /[a-z][a-z0-9+.-]{0,63}:\/\//i;
      new RegExp(`^${Xi.source}`, "i"), new RegExp(Xi.source, "gi"), "0".repeat(32), "0".repeat(16);
      var Qi = {
          Node: ["childNodes", "parentNode", "parentElement", "textContent"],
          ShadowRoot: ["host", "styleSheets"],
          Element: ["shadowRoot"],
          MutationObserver: []
        },
        zi = {
          Node: ["contains", "getRootNode"],
          ShadowRoot: ["getSelection"],
          Element: ["querySelector", "querySelectorAll"],
          MutationObserver: ["constructor"]
        },
        Yi = {};

      function di(ii) {
        if (Yi[ii]) return Yi[ii];
        const ui = function(ii) {
            var ui, Ui;
            const ei = null === (ui = globalThis) || void 0 === ui || null === (ui = ui.Zone) || void 0 === ui || null === (Ui = ui.__symbol__) || void 0 === Ui ? void 0 : Ui.call(ui, ii);
            return ei && globalThis[ei] ? globalThis[ei] : void 0
          }(ii) || globalThis[ii],
          Ui = ui.prototype,
          ei = ii in Qi ? Qi[ii] : void 0,
          Ri = Boolean(ei && ei.every((ii => {
            var ui;
            return Boolean(null === (ui = Object.getOwnPropertyDescriptor(Ui, ii)) || void 0 === ui || null === (ui = ui.get) || void 0 === ui ? void 0 : ui.toString().includes("[native code]"))
          }))),
          Wi = ii in zi ? zi[ii] : void 0,
          mi = Boolean(Wi && Wi.every((ii => {
            var ui;
            return "function" == typeof Ui[ii] && (null === (ui = Ui[ii]) || void 0 === ui ? void 0 : ui.toString().includes("[native code]"))
          })));
        if (Ri && mi) return Yi[ii] = ui.prototype, ui.prototype;
        const li = document.createElement("iframe");
        li.style.display = "none";
        let Gi = !1;
        try {
          document.body.appendChild(li);
          const ei = li.contentWindow;
          if (!ei) return ui.prototype;
          const Ri = ei[ii].prototype;
          return Ri ? (Zi(Ii = navigator.userAgent, "AppleWebKit") && !Zi(Ii, "Chrome") && (li.classList.add("rr-block", "ph-no-capture"), li.setAttribute("__rrwebUntaintedPrototype", ii), Gi = !0), Yi[ii] = Ri) : Ui
        } catch (ii) {
          return Ui
        } finally {
          !Gi && li.parentNode && document.body.removeChild(li)
        }
        var Ii
      }
      var si = Object.create(null);

      function Oi(ii, ui, Ui) {
        var ei;
        const Ri = si[ii],
          Wi = Ri[Ui];
        if (Wi) return Wi.call(ui);
        const mi = di(ii),
          li = null === (ei = Object.getOwnPropertyDescriptor(mi, Ui)) || void 0 === ei ? void 0 : ei.get;
        return li ? (Ri[Ui] = li, li.call(ui)) : ui[Ui]
      }
      si.Node = Object.create(null), si.ShadowRoot = Object.create(null), si.MutationObserver = Object.create(null), si.Element = Object.create(null);
      var ti, Ti = {};

      function qi(ii, ui, Ui) {
        const ei = `${ii}.${String(Ui)}`;
        if (Ti[ei]) return Ti[ei].bind(ui);
        const Ri = di(ii)[Ui];
        return "function" != typeof Ri ? ui[Ui] : (Ti[ei] = Ri, Ri.bind(ui))
      }

      function gi() {
        return di("MutationObserver").constructor
      }

      function ri(ii, ui, Ui) {
        try {
          if (!(ui in ii)) return () => {};
          const ei = ii[ui],
            Ri = {
              next: ei
            },
            Wi = Ui((function() {
              for (var ii = arguments.length, ui = new Array(ii), Ui = 0; Ui < ii; Ui++) ui[Ui] = arguments[Ui];
              return Ri.next.apply(this, ui)
            }));
          return "function" == typeof Wi && (Wi.prototype = Wi.prototype || {}, Object.defineProperties(Wi, {
            __rrweb_original__: {
              enumerable: !1,
              value: ei
            },
            __rrweb_layer__: {
              enumerable: !1,
              value: Ri
            }
          })), ii[ui] = Wi, () => {
            if (ii[ui] === Wi) return void(ii[ui] = Ri.next);
            const Ui = ii => {
              var ui;
              return "function" == typeof ii ? null !== (ui = ii.__rrweb_layer__) && void 0 !== ui ? ui : ii.__posthog_layer__ : void 0
            };
            let ei = ii[ui],
              mi = Ui(ei);
            for (; mi;) {
              if (mi.next === Wi) return void(mi.next = Ri.next);
              ei = mi.next, mi = Ui(ei)
            }
          }
        } catch (ii) {
          return () => {}
        }
      }
      var ki = {
        childNodes: ii => Oi("Node", ii, "childNodes"),
        parentNode: ii => Oi("Node", ii, "parentNode"),
        parentElement: ii => Oi("Node", ii, "parentElement"),
        textContent: ii => Oi("Node", ii, "textContent"),
        isConnected(ii) {
          if (void 0 === ti) {
            var ui;
            const ii = null === (ui = Object.getOwnPropertyDescriptor(di("Node"), "isConnected")) || void 0 === ui ? void 0 : ui.get;
            ti = (null == ii ? void 0 : ii.toString().includes("[native code]")) ? ii : null
          }
          return null == ti ? void 0 : ti.call(ii)
        },
        contains: (ii, ui) => qi("Node", ii, "contains")(ui),
        getRootNode: ii => qi("Node", ii, "getRootNode")(),
        host: ii => ii && "host" in ii ? Oi("ShadowRoot", ii, "host") : null,
        styleSheets: ii => ii.styleSheets,
        shadowRoot: ii => ii && "shadowRoot" in ii ? Oi("Element", ii, "shadowRoot") : null,
        querySelector: (ii, ui) => qi("Element", ii, "querySelector")(ui),
        querySelectorAll: (ii, ui) => qi("Element", ii, "querySelectorAll")(ui),
        mutationObserver: gi,
        patch: ri
      };

      function ji() {
        try {
          if ("undefined" != typeof performance && performance.now) return performance.now()
        } catch (ii) {}
        return Date.now()
      }
      var ni = 0,
        Vi = 0;

      function Hi() {
        ni += 1
      }

      function Ei() {
        return ni
      }

      function fi(ii, ui) {
        return (ui !== ni || ii > 6e4) && (Vi += 1, !0)
      }
      var Ni = 0,
        yi = 0,
        Ki = 0,
        ci = {
          durationMs: 0,
          stylesheetMs: 0,
          nodeCount: 0,
          cssRuleCount: 0,
          nonDeferrableCssRuleCount: 0,
          deferredStylesheetCount: 0
        },
        oi = null,
        Fi = null,
        xi = [],
        ai = 0,
        Ai = 0,
        Mi = {
          slowestBatchMs: 0
        },
        bi = {
          deferredCount: 0,
          failedCount: 0,
          abandonedCount: 0,
          totalMs: 0,
          slowestSliceMs: 0
        };

      function Ji(ii) {
        var ui;
        (Ni += 1) > 1 || (ci = {
          durationMs: 0,
          stylesheetMs: 0,
          nodeCount: 0,
          cssRuleCount: 0,
          nonDeferrableCssRuleCount: 0,
          deferredStylesheetCount: 0
        }, xi = [], ai = 0, Fi = (ui = ii) && ui > 0 ? ui : null, yi = ji(), Ki = ni)
      }

      function wi() {
        return 0 === Ni ? oi || {
          durationMs: 0,
          stylesheetMs: 0,
          nodeCount: 0,
          cssRuleCount: 0,
          nonDeferrableCssRuleCount: 0,
          deferredStylesheetCount: 0
        } : (Ni -= 1) > 0 ? ci : (ci.durationMs = ji() - yi, ci.deferredStylesheetCount = ai, bi.deferredCount += ai, Fi = null, fi(ci.durationMs, Ki) ? ci : oi = ci)
      }

      function Bi(ii, ui, Ui) {
        let ei = ii.length;
        if (Ui >= 32) return ei;
        for (let Ri = 0; ii.length > Ri; Ri++) {
          const Wi = ii[Ri];
          try {
            const ii = Wi.cssRules;
            if (ii && ii.length) ei += Bi(ii, ui, Ui + 1);
            else if (ui && Wi.styleSheet) {
              const ii = Wi.styleSheet;
              if (!ui.has(ii)) {
                ui.add(ii);
                const Ri = ii.rules || ii.cssRules;
                Ri && (ei += Bi(Ri, ui, Ui + 1))
              }
            }
          } catch (ii) {}
        }
        return ei
      }

      function Li(ii) {
        if (0 === Ni) return;
        const ui = Bi(ii, null, 0);
        ci.cssRuleCount += ui, Ai > 0 && (ci.nonDeferrableCssRuleCount += ui)
      }

      function Ci(ii) {
        Ai += 1;
        try {
          return ii()
        } finally {
          Ai -= 1
        }
      }

      function iu(ii) {
        Ni > 0 && (ci.stylesheetMs += ii)
      }

      function uu(ii) {
        if (0 === Ni || null === Fi) return !1;
        const ui = ci.cssRuleCount - ci.nonDeferrableCssRuleCount;
        return ui >= Fi || ui + function(ii) {
          try {
            const ui = ii && (ii.rules || ii.cssRules);
            if (!ui) return 0;
            const Ui = new WeakSet;
            return Ui.add(ii), Bi(ui, Ui, 0)
          } catch (ii) {
            return 0
          }
        }(ii) > Fi
      }

      function Uu() {
        const ii = xi;
        return xi = [], ii
      }

      function eu() {
        bi.failedCount += 1
      }

      function Ru(ii) {
        ii > 0 && (bi.abandonedCount += ii)
      }

      function Wu(ii) {
        return Wu = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ii) {
          return typeof ii
        } : function(ii) {
          return ii && "function" == typeof Symbol && ii.constructor === Symbol && ii !== Symbol.prototype ? "symbol" : typeof ii
        }, Wu(ii)
      }

      function mu(ii, ui, Ui) {
        return (ui = function(ii) {
          var ui = function(ii) {
            if ("object" != Wu(ii) || !ii) return ii;
            var ui = ii[Symbol.toPrimitive];
            if (void 0 !== ui) {
              var Ui = ui.call(ii, "string");
              if ("object" != Wu(Ui)) return Ui;
              throw new TypeError("@@toPrimitive must return a primitive value.")
            }
            return String(ii)
          }(ii);
          return "symbol" == Wu(ui) ? ui : ui + ""
        }(ui)) in ii ? Object.defineProperty(ii, ui, {
          value: Ui,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : ii[ui] = Ui, ii
      }

      function lu(ii) {
        return ii.nodeType === ii.ELEMENT_NODE
      }

      function Gu(ii) {
        const ui = ii && "host" in ii && "mode" in ii && ki.host(ii) || null;
        return Boolean(ui && "shadowRoot" in ui && ki.shadowRoot(ui) === ii)
      }

      function Iu(ii) {
        return "[object ShadowRoot]" === {}.toString.call(ii)
      }

      function vu(ii) {
        return ii.includes(" background-clip: text;") && !ii.includes(" -webkit-background-clip: text;") && (ii = ii.replace(/\sbackground-clip:\s*text;/g, " -webkit-background-clip: text; background-clip: text;")), ii
      }

      function Su(ii) {
        const {
          cssText: ui
        } = ii;
        if (3 > ui.split('"').length) return ui;
        const Ui = ["@import", `url(${JSON.stringify(ii.href)})`];
        return "" === ii.layerName ? Ui.push("layer") : ii.layerName && Ui.push(`layer(${ii.layerName})`), ii.supportsText && Ui.push(`supports(${ii.supportsText})`), ii.media.length && Ui.push(ii.media.mediaText), Ui.join(" ") + ";"
      }
      var Pu = 0;

      function Du(ii) {
        const ui = 0 === Pu,
          Ui = ui ? ji() : 0;
        Pu += 1;
        try {
          const ui = ii.rules || ii.cssRules;
          if (!ui) return null;
          Li(ui);
          let Ui = ii.href;
          return !Ui && ii.ownerNode && (Ui = ii.ownerNode.baseURI), vu(Array.from(ui, (ii => Zu(ii, Ui))).join(""))
        } catch (ii) {
          return null
        } finally {
          Pu -= 1, ui && iu(ji() - Ui)
        }
      }

      function Zu(ii, ui) {
        if (Qu(ii)) {
          let ui;
          try {
            ui = Du(ii.styleSheet) || Su(ii)
          } catch (Ui) {
            ui = ii.cssText
          }
          try {
            var Ui;
            if (ui && (null === (Ui = ii.styleSheet) || void 0 === Ui ? void 0 : Ui.href)) return Vu(ui, ii.styleSheet.href)
          } catch (ii) {}
          return ui
        } {
          let Ui = ii.cssText;
          return zu(ii) && ii.selectorText.includes(":") && (Ui = Xu(Ui)), ui ? Vu(Ui, ui) : Ui
        }
      }

      function Xu(ii) {
        return ii.replace(/(\[(?:[\w-]+)[^\\])(:(?:[\w-]+)\])/gm, "$1\\$2")
      }

      function Qu(ii) {
        return "styleSheet" in ii
      }

      function zu(ii) {
        return "selectorText" in ii
      }
      var Yu = /^-?[A-Za-z_][\w-]*$/,
        du = /^-?[A-Za-z_][\w-]*(\.-?[A-Za-z_][\w-]*)*$/;
      var su = class {
        constructor() {
          mu(this, "idNodeMap", new Map), mu(this, "nodeMetaMap", new WeakMap)
        }
        getId(ii) {
          var ui, Ui;
          return ii && null !== (ui = null === (Ui = this.getMeta(ii)) || void 0 === Ui ? void 0 : Ui.id) && void 0 !== ui ? ui : -1
        }
        getNode(ii) {
          return this.idNodeMap.get(ii) || null
        }
        getIds() {
          return Array.from(this.idNodeMap.keys())
        }
        getMeta(ii) {
          return this.nodeMetaMap.get(ii) || null
        }
        removeNodeFromMap(ii) {
          const ui = this.getId(ii);
          if (this.idNodeMap.delete(ui), ii.childNodes && ii.childNodes.forEach((ii => this.removeNodeFromMap(ii))), lu(ii)) {
            const ui = ki.shadowRoot(ii);
            ui && this.removeNodeFromMap(ui), "IFRAME" === ii.nodeName && ii.contentDocument && this.removeNodeFromMap(ii.contentDocument)
          }
        }
        has(ii) {
          return this.idNodeMap.has(ii)
        }
        hasNode(ii) {
          return this.nodeMetaMap.has(ii)
        }
        add(ii, ui) {
          this.idNodeMap.set(ui.id, ii), this.nodeMetaMap.set(ii, ui)
        }
        replace(ii, ui) {
          const Ui = this.getNode(ii);
          if (Ui) {
            const ii = this.nodeMetaMap.get(Ui);
            ii && this.nodeMetaMap.set(ui, ii)
          }
          this.idNodeMap.set(ii, ui)
        }
        reset() {
          this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
        }
      };

      function Ou(ii) {
        let {
          element: ui,
          maskInputOptions: Ui,
          tagName: ei,
          type: Ri,
          value: Wi,
          maskInputFn: mi
        } = ii, li = Wi || "";
        const Gi = Ri && tu(Ri);
        return (Ui[ei.toLowerCase()] || Gi && Ui[Gi]) && (li = mi ? mi(li, ui) : "*".repeat(li.length)), li
      }

      function tu(ii) {
        return ii.toLowerCase()
      }
      var Tu = new Set(["rr_width", "rr_height", "rr_left", "rr_top", "rr_position", "rr_transform", "rr_display", "rr_scrollleft", "rr_scrolltop", "rr_mediastate", "rr_open_mode"]);

      function qu(ii) {
        let {
          element: ui,
          name: Ui,
          value: ei,
          maskAllElementAttributes: Ri,
          maskAttributeFn: Wi,
          isGenerated: mi = !1
        } = ii;
        return ei ? Ri ? mi && Tu.has(tu(Ui)) ? ei : "*".repeat(ei.length) : Wi ? Wi(Ui, ei, ui) : ei : ei
      }
      var hu = "__rrweb_original__";

      function gu(ii) {
        try {
          const ui = ii.type;
          return ii.hasAttribute("data-rr-is-password") ? "password" : ui ? tu(ui) : null
        } catch (ii) {
          return null
        }
      }
      var ru = /url\((?:(')([^']*)'|(")(.*?)"|([^)]*))\)/gm,
        ku = /^(?:[a-z+]+:)?\/\//i,
        ju = /^www\..*/i,
        nu = /^(data:)([^,]*),(.*)/i;

      function Vu(ii, ui) {
        return (ii || "").replace(ru, ((ii, Ui, ei, Ri, Wi, mi) => {
          const li = ei || Wi || mi,
            Gi = Ui || Ri || "";
          if (!li) return ii;
          if (ku.test(li) || ju.test(li)) return `url(${Gi}${li}${Gi})`;
          if (nu.test(li)) return `url(${Gi}${li}${Gi})`;
          if ("/" === li[0]) return `url(${Gi}${function(ii){let ui="";return ui=ii.indexOf("//")>-1?ii.split("/").slice(0,3).join("/"):ii.split("/")[0],ui=ui.split("?")[0],ui}(ui)+li}${Gi})`;
          const Ii = ui.split("/"),
            vi = li.split("/");
          Ii.pop();
          for (const ui of vi) "." !== ui && (".." === ui ? Ii.pop() : Ii.push(ui));
          return `url(${Gi}${Ii.join("/")}${Gi})`
        }))
      }
      var Hu, Eu, fu = new Map,
        Nu = 1,
        yu = new RegExp("[^a-z0-9-_:]");

      function Ku() {
        return Nu++
      }
      var cu = !1,
        ou = /^[^ \t\n\r\u000c]+/,
        Fu = /^[, \t\n\r\u000c]+/,
        xu = new WeakMap;

      function au(ii, ui) {
        return ui && "" !== ui.trim() ? Au(ii, ui) : ui
      }

      function Au(ii, ui) {
        let Ui = xu.get(ii);
        if (Ui || (Ui = ii.createElement("a"), xu.set(ii, Ui)), ui) {
          if (ui.startsWith("blob:") || ui.startsWith("data:")) return ui
        } else ui = "";
        return Ui.setAttribute("href", ui), Ui.href
      }

      function Mu(ii, ui) {
        return (null == ui ? void 0 : ui.maxBase64ImageLength) ? function(ii, ui) {
          return ui && ii.length > ui ? "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPgogIDxkZWZzPgogICAgPHBhdHRlcm4gaWQ9InN0cmlwZXMiIHBhdHRlcm5Vbml0cz0idXNlclNwYWNlT25Vc2UiIHdpZHRoPSIxNiIgaGVpZ2h0PSIxNiI+CiAgICAgIDxyZWN0IHdpZHRoPSIxNiIgaGVpZ2h0PSIxNiIgZmlsbD0iYmxhY2siLz4KICAgICAgPHBhdGggZD0iTTggMEgxNkwwIDE2VjhMOCAwWiIgZmlsbD0iIzJEMkQyRCIvPgogICAgICA8cGF0aCBkPSJNMTYgOFYxNkg4TDE2IDhaIiBmaWxsPSIjMkQyRDJEIi8+CiAgICA8L3BhdHRlcm4+CiAgPC9kZWZzPgogIDxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjc3RyaXBlcykiLz4KPC9zdmc+Cg==" : ii
        }(ii, ui.maxBase64ImageLength) : ii
      }

      function bu(ii, ui, Ui, ei, Ri, Wi) {
        if (!ei) return ei;
        if ("src" === Ui || "href" === Ui && ("use" !== ui || "#" !== ei[0])) {
          if ("link" === ui && Ri) {
            var mi;
            const ii = null === (mi = Ri.sheet) || void 0 === mi ? void 0 : mi.href;
            if (ii) return ii
          }
          const Ui = au(ii, ei);
          if (Ui.startsWith("data:")) {
            if ("img" === ui && Ri) {
              let ii = Ui;
              return ((null == Wi ? void 0 : Wi.type) || void 0 !== (null == Wi ? void 0 : Wi.quality)) && (ii = function(ii, ui, Ui, ei) {
                if (1e5 > ui.length) return ui;
                if (!ii.complete || 0 === ii.naturalWidth) return ui;
                if (ii.naturalWidth > 4096 || ii.naturalHeight > 4096) return ui;
                const Ri = fu.get(ui);
                if (Ri && Ri.type === Ui && Ri.quality === ei) return Ri.result;
                try {
                  const Ri = document.createElement("canvas");
                  Ri.width = ii.naturalWidth, Ri.height = ii.naturalHeight;
                  const Wi = Ri.getContext("2d");
                  if (!Wi) return ui;
                  Wi.drawImage(ii, 0, 0);
                  const mi = Ri.toDataURL(Ui || "image/webp", null != ei ? ei : .4),
                    li = ui.length > mi.length ? mi : ui;
                  if (fu.size >= 10) {
                    const ii = fu.keys().next().value;
                    void 0 !== ii && fu.delete(ii)
                  }
                  return fu.set(ui, {
                    type: Ui,
                    quality: ei,
                    result: li
                  }), li
                } catch (ii) {
                  return ui
                }
              }(Ri, Ui, Wi.type, Wi.quality)), Mu(ii, Wi)
            }
            if ("image" === ui) return Mu(Ui, Wi)
          }
          return Ui
        }
        if ("xlink:href" === Ui && "#" !== ei[0]) {
          const Ui = au(ii, ei);
          return "image" === ui && Ui.startsWith("data:") ? Mu(Ui, Wi) : Ui
        }
        return "background" !== Ui || "table" !== ui && "td" !== ui && "th" !== ui ? "srcset" === Ui ? function(ii, ui) {
          if ("" === ui.trim()) return ui;
          let Ui = 0;

          function ei(ii) {
            let ei;
            const Ri = ii.exec(ui.substring(Ui));
            return Ri ? (ei = Ri[0], Ui += ei.length, ei) : ""
          }
          const Ri = [];
          for (; ei(Fu), ui.length > Ui;) {
            let Wi = ei(ou);
            if ("," === Wi.slice(-1)) Wi = au(ii, Wi.substring(0, Wi.length - 1)), Ri.push(Wi);
            else {
              let ei = "";
              Wi = au(ii, Wi);
              let mi = !1;
              for (;;) {
                const ii = ui.charAt(Ui);
                if ("" === ii) {
                  Ri.push((Wi + ei).trim());
                  break
                }
                if (mi) ")" === ii && (mi = !1);
                else {
                  if ("," === ii) {
                    Ui += 1, Ri.push((Wi + ei).trim());
                    break
                  }
                  "(" === ii && (mi = !0)
                }
                ei += ii, Ui += 1
              }
            }
          }
          return Ri.join(", ")
        }(ii, ei) : "style" === Ui ? Vu(ei, Au(ii)) : "object" === ui && "data" === Ui ? au(ii, ei) : ei : au(ii, ei)
      }

      function Ju(ii, ui, Ui) {
        return ("video" === ii || "audio" === ii) && "autoplay" === tu(ui)
      }

      function wu(ii) {
        return "string" == typeof ii && tu(ii).split(/\s+/).includes("stylesheet")
      }

      function Bu(ii, ui, Ui) {
        if (!ii) return !1;
        if (ii.nodeType !== ii.ELEMENT_NODE) return !!Ui && Bu(ki.parentNode(ii), ui, Ui);
        for (let ei = ii.classList.length; ei--;)
          if (ui.test(ii.classList[ei])) return !0;
        return !!Ui && Bu(ki.parentNode(ii), ui, Ui)
      }

      function pu(ii, ui, Ui, ei) {
        let Ri;
        if (lu(ii)) {
          if (Ri = ii, !ki.childNodes(Ri).length) return !1
        } else {
          if (null === ki.parentElement(ii)) return !1;
          Ri = ki.parentElement(ii)
        }
        try {
          if ("string" == typeof ui) {
            if (ei) {
              if (Ri.closest(`.${ui}`)) return !0
            } else if (Ri.classList.contains(ui)) return !0
          } else if (Bu(Ri, ui, ei)) return !0;
          if (Ui)
            if (ei) {
              if (Ri.closest(Ui)) return !0
            } else if (Ri.matches(Ui)) return !0
        } catch (ii) {}
        return !1
      }

      function Lu(ii, ui, Ui) {
        const ei = ii.removeEventListener;
        "function" == typeof ei && ei.call(ii, ui, Ui)
      }
      var Cu = new Map;

      function iU(ii, ui) {
        return Array.from(ii.styleSheets).find((ii => ii.href === ui))
      }

      function uU(ii) {
        return null == ii ? "" : ii.toLowerCase()
      }
      var UU = !1,
        eU = !1;

      function RU(ii, ui) {
        const {
          doc: Ui,
          mirror: ei,
          blockClass: Ri,
          blockSelector: Wi,
          maskTextClass: mi,
          maskTextSelector: li,
          skipChild: Gi = !1,
          inlineStylesheet: Ii = !0,
          maskInputOptions: vi = {},
          maskTextFn: Si,
          maskInputFn: Pi,
          maskAllElementAttributes: Zi = !1,
          maskAttributeFn: Xi,
          slimDOMOptions: Qi,
          dataURLOptions: zi = {},
          inlineImages: Yi = !1,
          recordCanvas: di = !1,
          canvasMaskingConfigured: si,
          onSerialize: Oi,
          onIframeLoad: ti,
          iframeLoadTimeout: Ti = 5e3,
          onIframeListenerRegistered: qi,
          onStylesheetLoad: gi,
          stylesheetLoadTimeout: ri = 5e3,
          keepIframeSrcFn: ji = () => !1,
          newlyAddedElement: ni = !1,
          depth: Vi = 0,
          maxDepth: Hi = 50
        } = ui;
        let {
          needsMask: Ei
        } = ui, {
          preserveWhiteSpace: fi = !0
        } = ui;
        if (Vi >= Hi) return eU = !0, UU || (UU = !0, console.warn(`[rrweb-snapshot] DOM tree depth exceeded max depth of ${Hi}. Children beyond this depth will not be recorded. This may indicate deeply nested DOM structures.`)), null;
        Ei || (Ei = pu(ii, mi, li, void 0 === Ei)), Ni > 0 && (ci.nodeCount += 1);
        const yi = function(ii, ui) {
          const {
            doc: Ui,
            mirror: ei,
            blockClass: Ri,
            blockSelector: Wi,
            needsMask: mi,
            inlineStylesheet: li,
            maskInputOptions: Gi = {},
            maskTextFn: Ii,
            maskInputFn: vi,
            maskAllElementAttributes: Si = !1,
            maskAttributeFn: Pi,
            dataURLOptions: Zi = {},
            inlineImages: Xi,
            recordCanvas: Qi,
            canvasMaskingConfigured: zi,
            keepIframeSrcFn: Yi,
            newlyAddedElement: di = !1
          } = ui, si = function(ii, ui) {
            if (!ui.hasNode(ii)) return;
            const Ui = ui.getId(ii);
            return 1 === Ui ? void 0 : Ui
          }(Ui, ei);
          switch (ii.nodeType) {
            case ii.DOCUMENT_NODE:
              return "CSS1Compat" !== ii.compatMode ? {
                type: Di.Document,
                childNodes: [],
                compatMode: ii.compatMode
              } : {
                type: Di.Document,
                childNodes: []
              };
            case ii.DOCUMENT_TYPE_NODE:
              return {
                type: Di.DocumentType, name: ii.name, publicId: ii.publicId, systemId: ii.systemId, rootId: si
              };
            case ii.ELEMENT_NODE:
              return function(ii, ui) {
                const {
                  doc: Ui,
                  blockClass: ei,
                  blockSelector: Ri,
                  inlineStylesheet: Wi,
                  maskInputOptions: mi = {},
                  maskInputFn: li,
                  maskAllElementAttributes: Gi = !1,
                  maskAttributeFn: Ii,
                  dataURLOptions: vi = {},
                  inlineImages: Si,
                  recordCanvas: Pi,
                  canvasMaskingConfigured: Zi,
                  keepIframeSrcFn: Xi,
                  newlyAddedElement: Qi = !1,
                  rootId: zi
                } = ui, Yi = function(ii, ui, Ui) {
                  try {
                    if ("string" == typeof ui) {
                      if (ii.classList.contains(ui)) return !0
                    } else
                      for (let Ui = ii.classList.length; Ui--;)
                        if (ui.test(ii.classList[Ui])) return !0;
                    if (Ui) return ii.matches(Ui)
                  } catch (ii) {}
                  return !1
                }(ii, ei, Ri), di = function(ii) {
                  if (ii instanceof HTMLFormElement) return "form";
                  const ui = tu(ii.tagName);
                  return yu.test(ui) ? "div" : ui
                }(ii), si = new Set;
                let Oi = {};
                const ti = ii.attributes.length;
                for (let Di = 0; ti > Di; Di++) {
                  const ui = ii.attributes[Di];
                  Ju(di, ui.name) || (Oi[ui.name] = bu(Ui, di, tu(ui.name), ui.value, ii, vi))
                }
                if ("link" === di && Wi && !Yi && wu(Oi.rel)) {
                  let ui = ii.sheet;
                  if (!ui) {
                    const ei = function(ii) {
                      return ii.href
                    }(ii);
                    ei && (ui = iU(Ui, ei), !ui && ei.includes(".css")) && (ui = iU(Ui, window.location.origin + "/" + ei.replace(window.location.href, "")))
                  }
                  let ei = null;
                  ui && (uu(ui) ? Ni > 0 && (xi.push(ii), ai += 1) : ei = Du(ui)), ei && (delete Oi.rel, delete Oi.href, Oi._cssText = ei)
                }
                var Ti;
                if ("style" === di && ii.sheet && !(ii.innerText || ki.textContent(ii) || "").trim().length) {
                  const ui = Ci((() => Du(ii.sheet)));
                  ui && (Oi._cssText = ui)
                }
                if ("input" === di || "textarea" === di || "select" === di) {
                  const ui = ii.value,
                    Ui = ii.checked;
                  "radio" !== Oi.type && "checkbox" !== Oi.type && "submit" !== Oi.type && "button" !== Oi.type && ui ? Oi.value = Ou({
                    element: ii,
                    type: gu(ii),
                    tagName: di,
                    value: ui,
                    maskInputOptions: mi,
                    maskInputFn: li
                  }) : Ui && (Oi.checked = Ui)
                }
                if ("option" === di && (ii.selected && !mi.select ? Oi.selected = !0 : delete Oi.selected), "dialog" === di && ii.open) {
                  try {
                    Oi.rr_open_mode = ii.matches("dialog:modal") ? "modal" : "non-modal"
                  } catch (ii) {
                    Oi.rr_open_mode = "modal", Oi.ph_rr_could_not_detect_modal = !0
                  }
                  si.add("rr_open_mode")
                }
                if ("canvas" === di && Pi && !(null == Zi ? void 0 : Zi())) try {
                  if ("2d" === ii.__context)(function(ii) {
                    const ui = ii.getContext("2d");
                    if (!ui) return !0;
                    for (let Ui = 0; ii.width > Ui; Ui += 50)
                      for (let ei = 0; ii.height > ei; ei += 50) {
                        const Ri = ui.getImageData,
                          Wi = hu in Ri ? Ri[hu] : Ri;
                        let mi;
                        try {
                          mi = Wi.call(ui, Ui, ei, Math.min(50, ii.width - Ui), Math.min(50, ii.height - ei))
                        } catch (ii) {
                          return !1
                        }
                        if (new Uint32Array(mi.data.buffer).some((ii => 0 !== ii))) return !1
                      }
                    return !0
                  })(ii) || (Oi.rr_dataURL = ii.toDataURL(vi.type, vi.quality));
                  else if (!("__context" in ii)) {
                    const ui = ii.toDataURL(vi.type, vi.quality),
                      ei = Ui.createElement("canvas");
                    ei.width = ii.width, ei.height = ii.height, ui !== ei.toDataURL(vi.type, vi.quality) && (Oi.rr_dataURL = ui)
                  }
                } catch (ii) {
                  "SecurityError" === (null == (Ti = ii) ? void 0 : Ti.name) ? cu || (cu = !0, console.warn("Cannot read canvas pixels, so this canvas is left out of the recording. A cross-origin image or video drawn into it taints it.", Ti)): console.warn("Cannot read canvas pixels, so this canvas is left out of the recording.", Ti)
                }
                let qi, gi = !1;
                if ("img" === di && Si) {
                  Hu || (Hu = Ui.createElement("canvas"), Eu = Hu.getContext("2d"));
                  const ui = ii,
                    ei = ui.currentSrc || ui.getAttribute("src") || "<unknown-src>",
                    Ri = ui.crossOrigin,
                    Wi = (ui, Ui) => gi ? qu({
                      element: ii,
                      name: ui,
                      value: Ui,
                      maskAllElementAttributes: Gi,
                      maskAttributeFn: Ii
                    }) : Ui,
                    mi = () => {
                      Lu(ui, "load", mi);
                      try {
                        Hu.width = ui.naturalWidth, Hu.height = ui.naturalHeight, Eu.drawImage(ui, 0, 0);
                        const ii = Hu.toDataURL(vi.type, vi.quality);
                        Oi.rr_dataURL = Wi("rr_dataURL", ii)
                      } catch (ii) {
                        if ("anonymous" !== ui.crossOrigin) return ui.crossOrigin = "anonymous", void(ui.complete && 0 !== ui.naturalWidth ? mi() : ui.addEventListener("load", mi));
                        console.warn(`Cannot inline img src=${ei}! Error: ${ii}`)
                      }
                      "anonymous" === ui.crossOrigin && (Ri ? Oi.crossOrigin = Wi("crossOrigin", Ri) : ui.removeAttribute("crossorigin"))
                    };
                  ui.complete && 0 !== ui.naturalWidth ? mi() : ui.addEventListener("load", mi)
                }
                if ("audio" === di || "video" === di) {
                  const ui = Oi;
                  ui.rr_mediaState = ii.paused ? "paused" : "played", si.add("rr_mediaState"), ui.rr_mediaCurrentTime = ii.currentTime, ui.rr_mediaPlaybackRate = ii.playbackRate, ui.rr_mediaMuted = ii.muted, ui.rr_mediaLoop = ii.loop, ui.rr_mediaVolume = ii.volume
                }
                if (Qi || (ii.scrollLeft && (Oi.rr_scrollLeft = ii.scrollLeft), ii.scrollTop && (Oi.rr_scrollTop = ii.scrollTop)), Yi) {
                  var ri, ji, ni;
                  const {
                    width: ui,
                    height: ei,
                    left: Ri,
                    top: Wi
                  } = ii.getBoundingClientRect(), mi = null === (ri = Ui.defaultView) || void 0 === ri ? void 0 : ri.getComputedStyle(ii);
                  Oi = {
                    class: Oi.class,
                    rr_width: `${ui}px`,
                    rr_height: `${ei}px`,
                    rr_left: `${Math.floor(Ri+((null===(ji=Ui.defaultView)||void 0===ji?void 0:ji.scrollX)||0))}px`,
                    rr_top: `${Math.floor(Wi+((null===(ni=Ui.defaultView)||void 0===ni?void 0:ni.scrollY)||0))}px`
                  }, si.add("rr_width"), si.add("rr_height"), si.add("rr_left"), si.add("rr_top"), mi && (Oi.rr_position = mi.position || "static", si.add("rr_position"), mi.transform && "none" !== mi.transform && (Oi.rr_transform = mi.transform, si.add("rr_transform")), mi.display && mi.display.startsWith("inline") && (Oi.rr_display = mi.display, si.add("rr_display")))
                }
                if ("iframe" !== di || Xi(Oi.src) || (ii.contentDocument || (Oi.rr_src = Oi.src), delete Oi.src), Gi || Ii)
                  for (const [Di, ki] of Object.entries(Oi)) "string" != typeof ki && null !== ki || (Oi[Di] = qu({
                    element: ii,
                    name: Di,
                    value: ki,
                    maskAllElementAttributes: Gi,
                    maskAttributeFn: Ii,
                    isGenerated: si.has(Di)
                  }));
                gi = !0;
                try {
                  customElements.get(di) && (qi = !0)
                } catch (ii) {}
                return {
                  type: Di.Element,
                  tagName: di,
                  attributes: Oi,
                  childNodes: [],
                  isSVG: (Vi = ii, Boolean("svg" === Vi.tagName || Vi.ownerSVGElement) || void 0),
                  needBlock: Yi,
                  rootId: zi,
                  isCustom: qi
                };
                var Vi
              }(ii, {
                doc: Ui,
                blockClass: Ri,
                blockSelector: Wi,
                inlineStylesheet: li,
                maskInputOptions: Gi,
                maskInputFn: vi,
                maskAllElementAttributes: Si,
                maskAttributeFn: Pi,
                dataURLOptions: Zi,
                inlineImages: Xi,
                recordCanvas: Qi,
                canvasMaskingConfigured: zi,
                keepIframeSrcFn: Yi,
                newlyAddedElement: di,
                rootId: si
              });
            case ii.TEXT_NODE:
              return function(ii, ui) {
                const {
                  needsMask: Ui,
                  maskTextFn: ei,
                  rootId: Ri
                } = ui, Wi = ki.parentNode(ii), mi = Wi && Wi.tagName;
                let li = ki.textContent(ii);
                const Gi = "STYLE" === mi || void 0,
                  Ii = "SCRIPT" === mi || void 0;
                if (Gi && li) {
                  try {
                    var vi;
                    if (ii.nextSibling || ii.previousSibling);
                    else if (uu(Wi.sheet));
                    else if (null === (vi = Wi.sheet) || void 0 === vi ? void 0 : vi.cssRules) {
                      const ii = Du(Wi.sheet);
                      ii && !/(?:^|[\s;{}])-?[a-zA-Z][\w-]*\s*:\s*;/.test(ii) && (li = ii)
                    }
                  } catch (ui) {
                    console.warn(`Cannot get CSS styles from text's parentNode. Error: ${ui}`, ii)
                  }
                  li = Vu(li, Au(ui.doc))
                }
                return Ii && (li = "SCRIPT_PLACEHOLDER"), !Gi && !Ii && li && Ui && (li = ei ? ei(li, ki.parentElement(ii)) : li.replace(/[\S]/g, "*")), {
                  type: Di.Text,
                  textContent: li || "",
                  isStyle: Gi,
                  rootId: Ri
                }
              }(ii, {
                doc: Ui,
                needsMask: mi,
                maskTextFn: Ii,
                rootId: si
              });
            case ii.CDATA_SECTION_NODE:
              return {
                type: Di.CDATA, textContent: "", rootId: si
              };
            case ii.COMMENT_NODE:
              return {
                type: Di.Comment, textContent: ki.textContent(ii) || "", rootId: si
              };
            default:
              return !1
          }
        }(ii, {
          doc: Ui,
          mirror: ei,
          blockClass: Ri,
          blockSelector: Wi,
          needsMask: Ei,
          inlineStylesheet: Ii,
          maskInputOptions: vi,
          maskTextFn: Si,
          maskInputFn: Pi,
          maskAllElementAttributes: Zi,
          maskAttributeFn: Xi,
          dataURLOptions: zi,
          inlineImages: Yi,
          recordCanvas: di,
          canvasMaskingConfigured: si,
          keepIframeSrcFn: ji,
          newlyAddedElement: ni
        });
        if (!yi) return console.warn(ii, "not serialized"), null;
        let Ki;
        Ki = ei.hasNode(ii) ? ei.getId(ii) : function(ii, ui) {
          if (ui.comment && ii.type === Di.Comment) return !0;
          if (ii.type === Di.Element) {
            if (ui.script && ("script" === ii.tagName || "link" === ii.tagName && ("preload" === ii.attributes.rel && "script" === ii.attributes.as || "modulepreload" === ii.attributes.rel) || "link" === ii.tagName && "prefetch" === ii.attributes.rel && "string" == typeof ii.attributes.href && "js" === function(ii) {
                var ui;
                let Ui;
                try {
                  Ui = new URL(ii, window.location.href)
                } catch (ii) {
                  return null
                }
                const ei = Ui.pathname.match(/\.([0-9a-z]+)(?:$)/i);
                return null !== (ui = null == ei ? void 0 : ei[1]) && void 0 !== ui ? ui : null
              }(ii.attributes.href))) return !0;
            if (ui.headFavicon && ("link" === ii.tagName && "shortcut icon" === ii.attributes.rel || "meta" === ii.tagName && (uU(ii.attributes.name).match(/^msapplication-tile(image|color)$/) || "application-name" === uU(ii.attributes.name) || ["icon", "apple-touch-icon", "shortcut icon"].includes(uU(ii.attributes.rel))))) return !0;
            if ("meta" === ii.tagName) {
              if (ui.headMetaDescKeywords && uU(ii.attributes.name).match(/^description|keywords$/)) return !0;
              if (ui.headMetaSocial && (uU(ii.attributes.property).match(/^(og|twitter|fb):/) || uU(ii.attributes.name).match(/^(og|twitter):/) || "pinterest" === uU(ii.attributes.name))) return !0;
              if (ui.headMetaRobots && ["robots", "googlebot", "bingbot"].includes(uU(ii.attributes.name))) return !0;
              if (ui.headMetaHttpEquiv && void 0 !== ii.attributes["http-equiv"]) return !0;
              if (ui.headMetaAuthorship && (["author", "generator", "framework", "publisher", "progid"].includes(uU(ii.attributes.name)) || uU(ii.attributes.property).match(/^article:/) || uU(ii.attributes.property).match(/^product:/))) return !0;
              if (ui.headMetaVerification && ["google-site-verification", "yandex-verification", "csrf-token", "p:domain_verify", "verify-v1", "verification", "shopify-checkout-api-token"].includes(uU(ii.attributes.name))) return !0
            }
          }
          return !1
        }(yi, Qi) || !fi && yi.type === Di.Text && !yi.isStyle && !yi.textContent.replace(/^\s+|\s+$/gm, "").length ? -2 : Ku();
        const oi = Object.assign(yi, {
          id: Ki
        });
        if (ei.add(ii, oi), -2 === Ki) return null;
        Oi && Oi(ii);
        let Fi = !Gi;
        if (oi.type === Di.Element) {
          Fi = Fi && !oi.needBlock, delete oi.needBlock;
          const ui = ki.shadowRoot(ii);
          ui && Iu(ui) && (oi.isShadowHost = !0)
        }
        if ((oi.type === Di.Document || oi.type === Di.Element) && Fi) {
          Qi.headWhitespace && oi.type === Di.Element && "head" === oi.tagName && (fi = !1);
          const ui = {
            doc: Ui,
            mirror: ei,
            blockClass: Ri,
            blockSelector: Wi,
            needsMask: Ei,
            maskTextClass: mi,
            maskTextSelector: li,
            skipChild: Gi,
            inlineStylesheet: Ii,
            maskInputOptions: vi,
            maskTextFn: Si,
            maskInputFn: Pi,
            maskAllElementAttributes: Zi,
            maskAttributeFn: Xi,
            slimDOMOptions: Qi,
            dataURLOptions: zi,
            inlineImages: Yi,
            recordCanvas: di,
            canvasMaskingConfigured: si,
            preserveWhiteSpace: fi,
            onSerialize: Oi,
            onIframeLoad: ti,
            iframeLoadTimeout: Ti,
            onIframeListenerRegistered: qi,
            onStylesheetLoad: gi,
            stylesheetLoadTimeout: ri,
            keepIframeSrcFn: ji,
            depth: Vi + 1,
            maxDepth: Hi
          };
          if (oi.type === Di.Element && "textarea" === oi.tagName && void 0 !== oi.attributes.value);
          else
            for (const Ui of Array.from(ki.childNodes(ii))) {
              const ii = RU(Ui, ui);
              ii && oi.childNodes.push(ii)
            }
          let ni = null;
          if (lu(ii) && (ni = ki.shadowRoot(ii)))
            for (const ii of Array.from(ki.childNodes(ni))) {
              const Ui = RU(ii, ui);
              Ui && (Iu(ni) && (Ui.isShadow = !0), oi.childNodes.push(Ui))
            }
        }
        const Ai = ki.parentNode(ii);
        if (Ai && Gu(Ai) && Iu(Ai) && (oi.isShadow = !0), oi.type === Di.Element && "iframe" === oi.tagName) {
          const ui = function(ii, ui, Ui) {
            const ei = () => {},
              Ri = ii.contentWindow;
            if (!Ri) return ei;
            let Wi;
            try {
              Wi = Ri.document.readyState
            } catch (ii) {
              return ei
            }
            const mi = () => ui();
            if ("complete" !== Wi) {
              let ei = !1,
                Ri = null;
              const Wi = () => {
                  ei || (ei = !0, null !== Ri && (clearTimeout(Ri), Ri = null), Lu(ii, "load", li), ii.addEventListener("load", mi), ui())
                },
                li = () => Wi();
              return Ri = setTimeout(Wi, Ui), ii.addEventListener("load", li), () => {
                null !== Ri && (clearTimeout(Ri), Ri = null), ei ? Lu(ii, "load", mi) : (ei = !0, Lu(ii, "load", li))
              }
            }
            const li = "about:blank";
            let Gi;
            try {
              Gi = Ri.location.href
            } catch (ii) {
              return ei
            }
            if (Gi !== li || ii.src === li || "" === ii.src) {
              const Ui = setTimeout(ui, 0);
              return ii.addEventListener("load", mi), () => {
                clearTimeout(Ui), Lu(ii, "load", mi)
              }
            }
            return ii.addEventListener("load", mi), () => {
              Lu(ii, "load", mi)
            }
          }(ii, (() => {
            const ui = ii.contentDocument;
            if (ui && ti) {
              const Ui = RU(ui, {
                doc: ui,
                mirror: ei,
                blockClass: Ri,
                blockSelector: Wi,
                needsMask: Ei,
                maskTextClass: mi,
                maskTextSelector: li,
                skipChild: !1,
                inlineStylesheet: Ii,
                maskInputOptions: vi,
                maskTextFn: Si,
                maskInputFn: Pi,
                maskAllElementAttributes: Zi,
                maskAttributeFn: Xi,
                slimDOMOptions: Qi,
                dataURLOptions: zi,
                inlineImages: Yi,
                recordCanvas: di,
                canvasMaskingConfigured: si,
                preserveWhiteSpace: fi,
                onSerialize: Oi,
                onIframeLoad: ti,
                iframeLoadTimeout: Ti,
                onIframeListenerRegistered: qi,
                onStylesheetLoad: gi,
                stylesheetLoadTimeout: ri,
                keepIframeSrcFn: ji,
                depth: Vi + 1,
                maxDepth: Hi
              });
              Ui && ti(ii, Ui)
            }
          }), Ti);
          null == qi || qi(ii, ui)
        }
        return oi.type === Di.Element && "link" === oi.tagName && wu(oi.attributes.rel) && function(ui, Gi, Di) {
          if (Cu.has(ui)) return;
          let qi;
          try {
            qi = ui.sheet
          } catch (ii) {
            return
          }
          if (qi) return;
          const ki = new AbortController;
          let ni = !1;
          const Ni = () => {
              if (!ni) {
                ni = !0;
                try {
                  (() => {
                    if (gi) {
                      const ui = RU(ii, {
                        doc: Ui,
                        mirror: ei,
                        blockClass: Ri,
                        blockSelector: Wi,
                        needsMask: Ei,
                        maskTextClass: mi,
                        maskTextSelector: li,
                        skipChild: !1,
                        inlineStylesheet: Ii,
                        maskInputOptions: vi,
                        maskTextFn: Si,
                        maskInputFn: Pi,
                        maskAllElementAttributes: Zi,
                        maskAttributeFn: Xi,
                        slimDOMOptions: Qi,
                        dataURLOptions: zi,
                        inlineImages: Yi,
                        recordCanvas: di,
                        canvasMaskingConfigured: si,
                        preserveWhiteSpace: fi,
                        onSerialize: Oi,
                        onIframeLoad: ti,
                        iframeLoadTimeout: Ti,
                        onStylesheetLoad: gi,
                        stylesheetLoadTimeout: ri,
                        keepIframeSrcFn: ji,
                        depth: Vi,
                        maxDepth: Hi
                      });
                      ui && gi(ii, ui)
                    }
                  })()
                } finally {
                  Cu.delete(ui), ki.abort()
                }
              }
            },
            yi = setTimeout(Ni, Di);
          ki.signal.addEventListener("abort", (() => clearTimeout(yi)), {
            once: !0
          }), ui.addEventListener("load", Ni, {
            signal: ki.signal,
            once: !0
          }), Cu.set(ui, ki)
        }(ii, 0, ri), oi
      }

      function WU(ii) {
        return !0 === ii || "all" === ii ? {
          script: !0,
          comment: !0,
          headFavicon: !0,
          headWhitespace: !0,
          headMetaSocial: !0,
          headMetaRobots: !0,
          headMetaHttpEquiv: !0,
          headMetaVerification: !0,
          headMetaAuthorship: "all" === ii,
          headMetaDescKeywords: "all" === ii,
          headTitleMutations: "all" === ii
        } : !1 === ii ? {} : ii
      }
      var mU = class ii {
        constructor() {
          mu(this, "parentElement", null), mu(this, "parentNode", null), mu(this, "ownerDocument", void 0), mu(this, "firstChild", null), mu(this, "lastChild", null), mu(this, "previousSibling", null), mu(this, "nextSibling", null), mu(this, "ELEMENT_NODE", 1), mu(this, "TEXT_NODE", 3), mu(this, "nodeType", void 0), mu(this, "nodeName", void 0), mu(this, "RRNodeType", void 0)
        }
        get childNodes() {
          const ii = [];
          let ui = this.firstChild;
          for (; ui;) ii.push(ui), ui = ui.nextSibling;
          return ii
        }
        contains(ui) {
          if (!(ui instanceof ii)) return !1;
          if (ui.ownerDocument !== this.ownerDocument) return !1;
          if (ui === this) return !0;
          for (; ui.parentNode;) {
            if (ui.parentNode === this) return !0;
            ui = ui.parentNode
          }
          return !1
        }
        appendChild(ii) {
          throw new Error("RRDomException: Failed to execute 'appendChild' on 'RRNode': This RRNode type does not support this method.")
        }
        insertBefore(ii, ui) {
          throw new Error("RRDomException: Failed to execute 'insertBefore' on 'RRNode': This RRNode type does not support this method.")
        }
        removeChild(ii) {
          throw new Error("RRDomException: Failed to execute 'removeChild' on 'RRNode': This RRNode type does not support this method.")
        }
        toString() {
          return "RRNode"
        }
      };

      function lU(ii, ui) {
        let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : document;
        const ei = {
          capture: !0,
          passive: !0
        };
        return Ui.addEventListener(ii, ui, ei), () => GU(Ui, ii, ui, ei)
      }

      function GU(ii, ui, Ui, ei) {
        IU((() => {
          const Ri = ii.removeEventListener;
          "function" == typeof Ri && (void 0 !== ei ? Ri.call(ii, ui, Ui, ei) : Ri.call(ii, ui, Ui))
        }))
      }

      function IU(ii) {
        try {
          ii()
        } catch (ii) {
          if (!(ii instanceof DOMException && "SecurityError" === ii.name)) throw ii
        }
      }

      function vU(ii) {
        ii.forEach((ii => {
          if ("function" == typeof ii) try {
            ii()
          } catch (ii) {}
        }))
      }
      var SU = "Please stop import mirror directly. Instead of that,\r\nnow you can use replayer.getMirror() to access the mirror instance of a replayer,\r\nor you can use record.mirror to access the mirror instance during recording.",
        PU = {
          map: {},
          getId: () => (console.warn(SU), -1),
          getNode: () => (console.warn(SU), null),
          removeNodeFromMap() {
            console.warn(SU)
          },
          has: () => (console.warn(SU), !1),
          reset() {
            console.warn(SU)
          }
        };

      function DU(ii, ui) {
        let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
          ei = null,
          Ri = 0;
        return function() {
          for (var Wi = arguments.length, mi = new Array(Wi), li = 0; li < Wi; li++) mi[li] = arguments[li];
          const Gi = Date.now();
          Ri || !1 !== Ui.leading || (Ri = Gi);
          const Ii = ui - (Gi - Ri),
            vi = this;
          0 >= Ii || Ii > ui ? (ei && (clearTimeout(ei), ei = null), Ri = Gi, ii.apply(vi, mi)) : ei || !1 === Ui.trailing || (ei = setTimeout((() => {
            Ri = !1 === Ui.leading ? 0 : Date.now(), ei = null, ii.apply(vi, mi)
          }), Ii))
        }
      }

      function ZU(ii, ui, Ui, ei) {
        let Ri = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : window;
        const Wi = Ri.Object.getOwnPropertyDescriptor(ii, ui),
          mi = () => ZU(ii, ui, Wi || {}, !0);
        if (ei) return Ri.Object.defineProperty(ii, ui, Ui), mi;
        const li = function(ii) {
          let ui = "function" == typeof ii.setTimeout ? ii.setTimeout : void 0;
          try {
            var Ui, ei;
            const Ri = null === (Ui = ii.Zone) || void 0 === Ui || null === (ei = Ui.__symbol__) || void 0 === ei ? void 0 : ei.call(Ui, "setTimeout"),
              Wi = Ri ? ii[Ri] : void 0;
            "function" == typeof Wi && (ui = Wi)
          } catch (ii) {}
          if (!ui) return () => {};
          const Ri = ui;
          return ui => {
            try {
              Ri.call(ii, ui, 0)
            } catch (ii) {}
          }
        }(Ri);
        return Ri.Object.defineProperty(ii, ui, {
          set(ii) {
            if (li((() => {
                try {
                  Ui.set.call(this, ii)
                } catch (ii) {}
              })), Wi && Wi.set) {
              if (Wi.get) try {
                Wi.get.call(this)
              } catch (ii) {
                return
              }
              Wi.set.call(this, ii)
            }
          }
        }), mi
      }
      "undefined" != typeof window && window.Proxy && window.Reflect && (PU = new Proxy(PU, {
        get: (ii, ui, Ui) => ("map" === ui && console.warn(SU), Reflect.get(ii, ui, Ui))
      }));
      var XU = Date.now;

      function QU(ii) {
        var ui, Ui, ei, Ri;
        const Wi = ii.document;
        return {
          left: Wi.scrollingElement ? Wi.scrollingElement.scrollLeft : void 0 !== ii.pageXOffset ? ii.pageXOffset : Wi.documentElement.scrollLeft || (null == Wi ? void 0 : Wi.body) && (null === (ui = ki.parentElement(Wi.body)) || void 0 === ui ? void 0 : ui.scrollLeft) || (null == Wi || null === (Ui = Wi.body) || void 0 === Ui ? void 0 : Ui.scrollLeft) || 0,
          top: Wi.scrollingElement ? Wi.scrollingElement.scrollTop : void 0 !== ii.pageYOffset ? ii.pageYOffset : (null == Wi ? void 0 : Wi.documentElement.scrollTop) || (null == Wi ? void 0 : Wi.body) && (null === (ei = ki.parentElement(Wi.body)) || void 0 === ei ? void 0 : ei.scrollTop) || (null == Wi || null === (Ri = Wi.body) || void 0 === Ri ? void 0 : Ri.scrollTop) || 0
        }
      }

      function zU() {
        return window.innerHeight || document.documentElement && document.documentElement.clientHeight || document.body && document.body.clientHeight
      }

      function YU() {
        return window.innerWidth || document.documentElement && document.documentElement.clientWidth || document.body && document.body.clientWidth
      }

      function dU(ii) {
        return ii ? ii.nodeType === ii.ELEMENT_NODE ? ii : ki.parentElement(ii) : null
      }

      function sU(ii, ui, Ui, ei) {
        if (!ii) return !1;
        const Ri = dU(ii);
        if (!Ri) return !1;
        try {
          if ("string" == typeof ui) {
            if (Ri.classList.contains(ui)) return !0;
            if (ei && null !== Ri.closest("." + ui)) return !0
          } else if (Bu(Ri, ui, ei)) return !0
        } catch (ii) {}
        if (Ui) {
          if (Ri.matches(Ui)) return !0;
          if (ei && null !== Ri.closest(Ui)) return !0
        }
        return !1
      }

      function OU(ii, ui, Ui) {
        return !("TITLE" !== ii.tagName || !Ui.headTitleMutations) || -2 === ui.getId(ii)
      }

      function tU(ii, ui) {
        if (Gu(ii)) return !1;
        const Ui = ui.getId(ii);
        if (!ui.has(Ui)) return !0;
        const ei = ki.parentNode(ii);
        return (!ei || ei.nodeType !== ii.DOCUMENT_NODE) && (!ei || tU(ei, ui))
      }

      function TU(ii) {
        return Boolean(ii.changedTouches)
      }

      function qU(ii, ui) {
        return Boolean("IFRAME" === ii.nodeName && ui.getMeta(ii))
      }

      function hU(ii, ui) {
        return Boolean("LINK" === ii.nodeName && ii.nodeType === ii.ELEMENT_NODE && ii.getAttribute && "stylesheet" === ii.getAttribute("rel") && ui.getMeta(ii))
      }

      function gU(ii) {
        return !!ii && (ii instanceof mU && "shadowRoot" in ii ? Boolean(ii.shadowRoot) : Boolean(ki.shadowRoot(ii)))
      }
      /[1-9][0-9]{12}/.test(Date.now().toString()) || (XU = () => (new Date).getTime());
      var rU = class {
        constructor() {
          mu(this, "id", 1), mu(this, "styleIDMap", new WeakMap), mu(this, "idStyleMap", new Map)
        }
        getId(ii) {
          var ui;
          return null !== (ui = this.styleIDMap.get(ii)) && void 0 !== ui ? ui : -1
        }
        has(ii) {
          return this.styleIDMap.has(ii)
        }
        add(ii, ui) {
          if (this.has(ii)) return this.getId(ii);
          let Ui;
          return Ui = void 0 === ui ? this.id++ : ui, this.styleIDMap.set(ii, Ui), this.idStyleMap.set(Ui, ii), Ui
        }
        getStyle(ii) {
          return this.idStyleMap.get(ii) || null
        }
        reset() {
          this.styleIDMap = new WeakMap, this.idStyleMap = new Map, this.id = 1
        }
        generateId() {
          return this.id++
        }
      };

      function kU(ii) {
        var ui;
        let Ui = null;
        return "getRootNode" in ii && (null === (ui = ki.getRootNode(ii)) || void 0 === ui ? void 0 : ui.nodeType) === Node.DOCUMENT_FRAGMENT_NODE && ki.host(ki.getRootNode(ii)) && (Ui = ki.host(ki.getRootNode(ii))), Ui
      }

      function jU(ii) {
        const ui = ii.ownerDocument;
        if (!ui) return !1;
        if (ki.contains(ui, ii)) return !0;
        const Ui = ki.isConnected(ii);
        return "boolean" == typeof Ui ? Ui : function(ii) {
          const ui = ii.ownerDocument;
          if (!ui) return !1;
          const Ui = function(ii) {
            let ui, Ui = ii;
            for (; ui = kU(Ui);) Ui = ui;
            return Ui
          }(ii);
          return ki.contains(ui, Ui)
        }(ii)
      }

      function nU(ii) {
        return "__ln" in ii
      }
      var VU, HU = class {
          constructor() {
            mu(this, "length", 0), mu(this, "head", null), mu(this, "tail", null)
          }
          get(ii) {
            if (ii >= this.length) throw new Error("Position outside of list range");
            let ui = this.head;
            for (let Ui = 0; ii > Ui; Ui++) ui = (null == ui ? void 0 : ui.next) || null;
            return ui
          }
          addNode(ii) {
            const ui = {
              value: ii,
              previous: null,
              next: null
            };
            if (ii.__ln = ui, ii.previousSibling && nU(ii.previousSibling)) {
              const Ui = ii.previousSibling.__ln.next;
              ui.next = Ui, ui.previous = ii.previousSibling.__ln, ii.previousSibling.__ln.next = ui, Ui && (Ui.previous = ui)
            } else if (ii.nextSibling && nU(ii.nextSibling) && ii.nextSibling.__ln.previous) {
              const Ui = ii.nextSibling.__ln.previous;
              ui.previous = Ui, ui.next = ii.nextSibling.__ln, ii.nextSibling.__ln.previous = ui, Ui && (Ui.next = ui)
            } else this.head && (this.head.previous = ui), ui.next = this.head, this.head = ui;
            null === ui.next && (this.tail = ui), this.length++
          }
          removeNode(ii) {
            const ui = ii.__ln;
            this.head && (ui.previous ? (ui.previous.next = ui.next, ui.next ? ui.next.previous = ui.previous : this.tail = ui.previous) : (this.head = ui.next, this.head ? this.head.previous = null : this.tail = null), ii.__ln && delete ii.__ln, this.length--)
          }
        },
        EU = (ii, ui) => `${ii}@${ui}`,
        fU = class {
          constructor() {
            mu(this, "frozen", !1), mu(this, "locked", !1), mu(this, "texts", []), mu(this, "attributes", []), mu(this, "attributeMap", new WeakMap), mu(this, "generatedAttributes", new WeakMap), mu(this, "removes", []), mu(this, "mapRemoves", new Set), mu(this, "movedMap", {}), mu(this, "addedSet", new Set), mu(this, "movedSet", new Set), mu(this, "droppedSet", new Set), mu(this, "removesSubTreeCache", new Set), mu(this, "mutationCb", void 0), mu(this, "blockClass", void 0), mu(this, "blockSelector", void 0), mu(this, "maskTextClass", void 0), mu(this, "maskTextSelector", void 0), mu(this, "inlineStylesheet", void 0), mu(this, "maskInputOptions", void 0), mu(this, "maskTextFn", void 0), mu(this, "maskInputFn", void 0), mu(this, "maskAllElementAttributes", void 0), mu(this, "maskAttributeFn", void 0), mu(this, "keepIframeSrcFn", void 0), mu(this, "recordCanvas", void 0), mu(this, "canvasMaskingConfigured", void 0), mu(this, "inlineImages", void 0), mu(this, "slimDOMOptions", void 0), mu(this, "dataURLOptions", void 0), mu(this, "doc", void 0), mu(this, "mirror", void 0), mu(this, "iframeManager", void 0), mu(this, "stylesheetManager", void 0), mu(this, "shadowDomManager", void 0), mu(this, "canvasManager", void 0), mu(this, "processedNodeManager", void 0), mu(this, "unattachedDoc", void 0), mu(this, "canvasManagerReleased", !1), mu(this, "processMutations", (ii => {
              ii.forEach(this.processMutation), this.emit()
            })), mu(this, "emit", (() => {
              if (this.frozen || this.locked) return;
              const ii = ji(),
                ui = Ei();
              try {
                this.processBufferedMutations()
              } finally {
                Ui = ji() - ii, ei = ui, Ni > 0 || fi(Ui, null != ei ? ei : ni) || Ui > Mi.slowestBatchMs && (Mi.slowestBatchMs = Ui)
              }
              var Ui, ei
            })), mu(this, "processBufferedMutations", (() => {
              const ii = [],
                ui = new Set,
                Ui = new HU,
                ei = ii => {
                  let ui = ii,
                    Ui = -2;
                  for (; - 2 === Ui;) ui = ui && ui.nextSibling, Ui = ui && this.mirror.getId(ui);
                  return Ui
                };
              let Ri;
              const Wi = Wi => {
                var mi;
                const li = ki.parentNode(Wi);
                if (!li || !jU(Wi) || "TEXTAREA" === li.tagName) return;
                if (this.isBlockedAtEmission(li)) return;
                const Gi = Gu(li) ? this.mirror.getId(kU(Wi)) : this.mirror.getId(li),
                  Ii = ei(Wi);
                if (-1 === Gi || -1 === Ii) return Ui.addNode(Wi);
                null !== (mi = Ri) && void 0 !== mi || (Ri = {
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
                  onSerialize: ii => {
                    qU(ii, this.mirror) && this.iframeManager.addIframe(ii), hU(ii, this.mirror) && this.stylesheetManager.trackLinkElement(ii), gU(ii) && !sU(ii, this.blockClass, this.blockSelector, !0) && this.shadowDomManager.addShadowRoot(ki.shadowRoot(ii), this.doc)
                  },
                  onIframeLoad: (ii, ui) => {
                    this.iframeManager.attachIframe(ii, ui), this.shadowDomManager.observeAttachShadow(ii)
                  },
                  onIframeListenerRegistered: (ii, ui) => {
                    this.iframeManager.registerLoadListenerDisposer(ii, ui)
                  },
                  onStylesheetLoad: (ii, ui) => {
                    this.stylesheetManager.attachLinkElement(ii, ui)
                  }
                });
                const vi = RU(Wi, Ri);
                vi && (ii.push({
                  parentId: Gi,
                  nextId: Ii,
                  node: vi
                }), ui.add(vi.id))
              };
              for (const Gi of this.mapRemoves) this.mapRemoves.delete(Gi), this.mirror.removeNodeFromMap(Gi);
              for (const Gi of this.movedSet) yU(this.removesSubTreeCache, Gi) && !this.movedSet.has(ki.parentNode(Gi)) || Wi(Gi);
              for (const Gi of this.addedSet) KU(this.droppedSet, Gi) || yU(this.removesSubTreeCache, Gi) ? KU(this.movedSet, Gi) ? Wi(Gi) : this.droppedSet.add(Gi) : Wi(Gi);
              let mi = null;
              for (; Ui.length;) {
                let ii = null;
                if (mi) {
                  const ui = this.mirror.getId(ki.parentNode(mi.value)),
                    Ui = ei(mi.value); - 1 !== ui && -1 !== Ui && (ii = mi)
                }
                if (!ii) {
                  let ui = Ui.tail;
                  for (; ui;) {
                    const Ui = ui;
                    if (ui = ui.previous, Ui) {
                      const ui = this.mirror.getId(ki.parentNode(Ui.value));
                      if (-1 === ei(Ui.value)) continue;
                      if (-1 !== ui) {
                        ii = Ui;
                        break
                      } {
                        const ui = ki.parentNode(Ui.value);
                        if (ui && ui.nodeType === Node.DOCUMENT_FRAGMENT_NODE) {
                          const ei = ki.host(ui);
                          if (-1 !== this.mirror.getId(ei)) {
                            ii = Ui;
                            break
                          }
                        }
                      }
                    }
                  }
                }
                if (!ii) {
                  for (; Ui.head;) Ui.removeNode(Ui.head.value);
                  break
                }
                mi = ii.previous, Ui.removeNode(ii.value), Wi(ii.value)
              }
              const li = {
                texts: this.texts.filter((ii => !this.isBlockedAtEmission(ii.node))).map((ii => {
                  const ui = ii.node,
                    Ui = ki.parentNode(ui);
                  return Ui && "TEXTAREA" === Ui.tagName && this.genTextAreaValueMutation(Ui), {
                    id: this.mirror.getId(ui),
                    value: ii.value
                  }
                })).filter((ii => !ui.has(ii.id))).filter((ii => this.mirror.has(ii.id))),
                attributes: this.attributes.filter((ii => !this.isBlockedAtEmission(ii.node))).map((ii => {
                  const {
                    attributes: ui
                  } = ii;
                  if (!this.maskAllElementAttributes && !this.maskAttributeFn && "string" == typeof ui.style) {
                    const Ui = JSON.stringify(ii.styleDiff),
                      ei = JSON.stringify(ii._unchangedStyles);
                    ui.style.length > Ui.length && (Ui + ei).split("var(").length === ui.style.split("var(").length && (ui.style = ii.styleDiff)
                  }
                  if (this.maskAllElementAttributes || this.maskAttributeFn)
                    for (const [ei, Ri] of Object.entries(ui))
                      if ("string" == typeof Ri || null === Ri) {
                        var Ui;
                        ui[ei] = qu({
                          element: ii.node,
                          name: ei,
                          value: Ri,
                          maskAllElementAttributes: this.maskAllElementAttributes,
                          maskAttributeFn: this.maskAttributeFn,
                          isGenerated: null === (Ui = this.generatedAttributes.get(ii.node)) || void 0 === Ui ? void 0 : Ui.has(ei)
                        })
                      } return {
                    id: this.mirror.getId(ii.node),
                    attributes: ui
                  }
                })).filter((ii => !ui.has(ii.id))).filter((ii => this.mirror.has(ii.id))),
                removes: this.removes,
                adds: ii
              };
              this.texts = [], this.attributes = [], this.attributeMap = new WeakMap, this.generatedAttributes = new WeakMap, this.removes = [], this.addedSet = new Set, this.movedSet = new Set, this.droppedSet = new Set, this.removesSubTreeCache = new Set, this.movedMap = {}, (li.texts.length || li.attributes.length || li.removes.length || li.adds.length) && this.mutationCb(li)
            })), mu(this, "bufferBelongsToIframe", (ii => this.doc === ii.contentDocument)), mu(this, "genTextAreaValueMutation", (ii => {
              let ui = this.attributeMap.get(ii);
              ui || (ui = {
                node: ii,
                attributes: {},
                styleDiff: {},
                _unchangedStyles: {}
              }, this.attributes.push(ui), this.attributeMap.set(ii, ui));
              const Ui = Array.from(ki.childNodes(ii), (ii => ki.textContent(ii) || "")).join("");
              ui.attributes.value = Ou({
                element: ii,
                maskInputOptions: this.maskInputOptions,
                tagName: ii.tagName,
                type: gu(ii),
                value: Ui,
                maskInputFn: this.maskInputFn
              })
            })), mu(this, "processMutation", (ii => {
              if (!OU(ii.target, this.mirror, this.slimDOMOptions)) switch (ii.type) {
                case "characterData": {
                  const ui = ki.textContent(ii.target);
                  sU(ii.target, this.blockClass, this.blockSelector, !1) || ui === ii.oldValue || this.texts.push({
                    value: pu(ii.target, this.maskTextClass, this.maskTextSelector, !0) && ui ? this.maskTextFn ? this.maskTextFn(ui, dU(ii.target)) : ui.replace(/[\S]/g, "*") : ui,
                    node: ii.target
                  });
                  break
                }
                case "attributes": {
                  var ui;
                  const ei = ii.target,
                    Ri = tu(ei.tagName),
                    Wi = ii.attributeName,
                    mi = null !== (ui = ii.attributeNamespace) && void 0 !== ui ? ui : null;
                  let li = function(ii, ui, Ui) {
                      if (!Ui) return ui;
                      const ei = ii.getAttributeNodeNS(Ui, ui);
                      if (ei) return ei.name;
                      if ("http://www.w3.org/1999/xlink" === Ui) return `xlink:${ui}`;
                      if ("http://www.w3.org/XML/1998/namespace" === Ui) return `xml:${ui}`;
                      if ("http://www.w3.org/2000/xmlns/" === Ui) return "xmlns" === ui ? ui : `xmlns:${ui}`;
                      const Ri = ii.lookupPrefix(Ui);
                      return Ri ? `${Ri}:${ui}` : ui
                    }(ei, Wi, mi),
                    Gi = mi ? ei.getAttributeNS(mi, Wi) : ii.target.getAttribute(Wi);
                  if ("value" === li) {
                    const ii = ei,
                      ui = gu(ii);
                    Gi = Ou({
                      element: ii,
                      maskInputOptions: this.maskInputOptions,
                      tagName: ei.tagName,
                      type: ui,
                      value: Gi,
                      maskInputFn: this.maskInputFn
                    })
                  }
                  if (sU(ii.target, this.blockClass, this.blockSelector, !1) || Gi === ii.oldValue) return;
                  let Ii = this.attributeMap.get(ii.target);
                  const vi = "iframe" === Ri && "src" === li;
                  if (vi && !this.keepIframeSrcFn(Gi) && ei.contentDocument) return;
                  if ("type" === li && "input" === Ri && "password" === (ii.oldValue || "").toLowerCase() && ei.setAttribute("data-rr-is-password", "true"), !Ju(Ri, li)) {
                    var Ui;
                    Ii || (Ii = {
                      node: ii.target,
                      attributes: {},
                      styleDiff: {},
                      _unchangedStyles: {}
                    }, this.attributes.push(Ii), this.attributeMap.set(ii.target, Ii));
                    const ui = bu(this.doc, Ri, tu(li), Gi, ei, this.dataURLOptions);
                    if (vi && !this.keepIframeSrcFn(Gi) && (li = "rr_src"), Ii.attributes[li] = ui, null === (Ui = this.generatedAttributes.get(ii.target)) || void 0 === Ui || Ui.delete(li), "style" === li) {
                      if (!this.unattachedDoc) try {
                        this.unattachedDoc = document.implementation.createHTMLDocument()
                      } catch (ii) {
                        this.unattachedDoc = this.doc
                      }
                      const ui = this.unattachedDoc.createElement("span"),
                        Ui = ei.style;
                      ii.oldValue && (ui.style.cssText = ii.oldValue);
                      for (const ii of Array.from(Ui)) {
                        const ei = Ui.getPropertyValue(ii),
                          Ri = Ui.getPropertyPriority(ii);
                        ei !== ui.style.getPropertyValue(ii) || Ri !== ui.style.getPropertyPriority(ii) ? Ii.styleDiff[ii] = "" === Ri ? ei : [ei, Ri] : Ii._unchangedStyles[ii] = [ei, Ri]
                      }
                      for (const ii of Array.from(ui.style)) "" === Ui.getPropertyValue(ii) && (Ii.styleDiff[ii] = !1)
                    } else if ("open" === li && "dialog" === Ri) {
                      Ii.attributes.rr_open_mode = ei.matches("dialog:modal") ? "modal" : "non-modal";
                      let ui = this.generatedAttributes.get(ii.target);
                      ui || (ui = new Set, this.generatedAttributes.set(ii.target, ui)), ui.add("rr_open_mode")
                    }
                  }
                  break
                }
                case "childList":
                  if (sU(ii.target, this.blockClass, this.blockSelector, !0)) return;
                  if ("TEXTAREA" === ii.target.tagName) return void this.genTextAreaValueMutation(ii.target);
                  ii.addedNodes.forEach((ui => this.genAdds(ui, ii.target))), ii.removedNodes.forEach((ui => {
                    const Ui = this.mirror.getId(ui),
                      ei = Gu(ii.target) ? this.mirror.getId(ki.host(ii.target)) : this.mirror.getId(ii.target);
                    sU(ii.target, this.blockClass, this.blockSelector, !1) || OU(ui, this.mirror, this.slimDOMOptions) || ! function(ii, ui) {
                      return -1 !== ui.getId(ii)
                    }(ui, this.mirror) || (this.addedSet.has(ui) ? (NU(this.addedSet, ui), this.droppedSet.add(ui)) : this.addedSet.has(ii.target) && -1 === Ui || tU(ii.target, this.mirror) || (this.movedSet.has(ui) && this.movedMap[EU(Ui, ei)] ? NU(this.movedSet, ui) : (this.removes.push({
                      parentId: ei,
                      id: Ui,
                      isShadow: !(!Gu(ii.target) || !Iu(ii.target)) || void 0
                    }), function(ii, ui) {
                      const Ui = [ii];
                      for (; Ui.length;) {
                        const ii = Ui.pop();
                        ui.has(ii) || (ui.add(ii), ki.childNodes(ii).forEach((ii => Ui.push(ii))))
                      }
                    }(ui, this.removesSubTreeCache))), this.mapRemoves.add(ui))
                  }))
              }
            })), mu(this, "genAdds", ((ii, ui) => {
              if (!this.processedNodeManager.inOtherBuffer(ii, this)) {
                if (this.addedSet.has(ii)) return this.addedSet.delete(ii), void this.addedSet.add(ii);
                if (!this.movedSet.has(ii)) {
                  if (this.mirror.hasNode(ii)) {
                    if (OU(ii, this.mirror, this.slimDOMOptions)) return;
                    this.movedSet.add(ii);
                    let Ui = null;
                    ui && this.mirror.hasNode(ui) && (Ui = this.mirror.getId(ui)), Ui && -1 !== Ui && (this.movedMap[EU(this.mirror.getId(ii), Ui)] = !0)
                  } else this.addedSet.add(ii), this.droppedSet.delete(ii);
                  if (!sU(ii, this.blockClass, this.blockSelector, !1)) {
                    if (ii.nodeType === ii.TEXT_NODE) return;
                    const ui = ki.childNodes(ii);
                    for (let ii = 0, Ui = ui.length; Ui > ii; ii++) {
                      const Ui = ui[ii];
                      Ui && this.genAdds(Ui)
                    }
                    if (gU(ii)) {
                      const ui = ki.childNodes(ki.shadowRoot(ii));
                      for (let Ui = 0, ei = ui.length; ei > Ui; Ui++) {
                        const ei = ui[Ui];
                        ei && (this.processedNodeManager.add(ei, this), this.genAdds(ei, ii))
                      }
                    }
                  }
                }
              }
            }))
          }
          init(ii) {
            ["mutationCb", "blockClass", "blockSelector", "maskTextClass", "maskTextSelector", "inlineStylesheet", "maskInputOptions", "maskTextFn", "maskInputFn", "maskAllElementAttributes", "maskAttributeFn", "keepIframeSrcFn", "recordCanvas", "canvasMaskingConfigured", "inlineImages", "slimDOMOptions", "dataURLOptions", "doc", "mirror", "iframeManager", "stylesheetManager", "shadowDomManager", "canvasManager", "processedNodeManager"].forEach((ui => {
              this[ui] = ii[ui]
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
            for (const ii of this.mapRemoves) this.mapRemoves.delete(ii), this.mirror.removeNodeFromMap(ii)
          }
          isBlockedAtEmission(ii) {
            const ui = this.blockClass,
              Ui = ui && "string" != typeof ui && (ui.global || ui.sticky) ? new RegExp(ui) : null;
            for (; ii;) {
              if (Ui && (Ui.lastIndex = 0), sU(ii, Ui || ui, this.blockSelector, !0)) return !0;
              const ei = "getRootNode" in ii ? ki.getRootNode(ii) : null;
              ii = (null == ei ? void 0 : ei.nodeType) === Node.DOCUMENT_FRAGMENT_NODE ? ki.host(ei) : null
            }
            return !1
          }
        };

      function NU(ii, ui) {
        const Ui = [ui];
        for (; Ui.length;) {
          const ui = Ui.pop();
          if (ii.delete(ui), ui.nodeType === ui.TEXT_NODE) continue;
          const ei = ki.childNodes(ui);
          for (let ii = 0, Ri = ei.length; Ri > ii; ii++) {
            const ui = ei[ii];
            ui && Ui.push(ui)
          }
        }
      }

      function yU(ii, ui, Ui) {
        return 0 !== ii.size && function(ii, ui) {
          const Ui = ki.parentNode(ui);
          return !!Ui && ii.has(Ui)
        }(ii, ui)
      }

      function KU(ii, ui) {
        if (0 === ii.size) return !1;
        let Ui = ki.parentNode(ui);
        for (; Ui;) {
          if (ii.has(Ui)) return !0;
          Ui = ki.parentNode(Ui)
        }
        return !1
      }
      var cU = function(ii) {
          let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "rrweb";
          return VU ? function() {
            try {
              return ii(...arguments)
            } catch (ii) {
              if (VU && !0 === VU(ii, ui)) return;
              throw ii
            }
          } : ii
        },
        oU = [];

      function FU(ii) {
        try {
          if ("composedPath" in ii) {
            const ui = ii.composedPath();
            if (ui.length) return ui[0]
          } else if ("path" in ii && ii.path.length) return ii.path[0]
        } catch (ii) {}
        return ii && ii.target
      }

      function xU(ii, ui) {
        const Ui = new fU;
        let ei;
        Ui.init(ii);
        try {
          ei = new(gi())(cU(Ui.processMutations.bind(Ui)));
          const Ri = {
            attributes: !0,
            attributeOldValue: !0,
            characterData: !0,
            characterDataOldValue: !0,
            childList: !0,
            subtree: !0
          };
          return ii.attributeFilter && ii.attributeFilter.length > 0 && (Ri.attributeFilter = ii.attributeFilter), ei.observe(ui, Ri), oU.push(Ui), {
            observer: ei,
            buffer: Ui
          }
        } catch (ii) {
          try {
            null == ei || ei.disconnect(), Ui.destroy(), Ui.reset()
          } catch (ii) {}
          throw ii
        }
      }

      function aU(ii) {
        let {
          scrollCb: ui,
          doc: Ui,
          mirror: ei,
          blockClass: Ri,
          blockSelector: Wi,
          sampling: mi
        } = ii;
        const li = new Map,
          Gi = ii => {
            const mi = FU(ii);
            if (!mi || sU(mi, Ri, Wi, !0)) return;
            const Gi = ei.getId(mi);
            let Ii, vi;
            if (mi === Ui && Ui.defaultView) {
              const ii = QU(Ui.defaultView);
              Ii = ii.left, vi = ii.top
            } else Ii = mi.scrollLeft, vi = mi.scrollTop;
            const Si = `${Ii},${vi}`;
            li.get(Gi) !== Si && (li.set(Gi, Si), ui({
              id: Gi,
              x: Ii,
              y: vi
            }))
          },
          Ii = [lU("scroll", cU(DU(cU((ii => Gi(ii))), mi.scroll || 100)), Ui)];
        return "onscrollend" in Ui && Ii.push(lU("scrollend", cU(Gi), Ui)), () => Ii.forEach((ii => ii()))
      }

      function AU(ii, ui) {
        for (let Ui = oU.length - 1; Ui >= 0; Ui--) {
          const ei = oU[Ui];
          if (!ei) continue;
          let Ri = ei.bufferBelongsToIframe(ii);
          !Ri && ui && ui.has(ei.bufferDoc()) && (Ri = !0), Ri && (ei.reset(), oU.splice(Ui, 1))
        }
      }
      var MU = ["INPUT", "TEXTAREA", "SELECT"],
        bU = new WeakMap;

      function JU(ii) {
        return function ii(ui, Ui) {
          if (CU("CSSGroupingRule") && ui.parentRule instanceof CSSGroupingRule || CU("CSSMediaRule") && ui.parentRule instanceof CSSMediaRule || CU("CSSSupportsRule") && ui.parentRule instanceof CSSSupportsRule || CU("CSSConditionRule") && ui.parentRule instanceof CSSConditionRule) {
            const ei = Array.from(ui.parentRule.cssRules).indexOf(ui);
            return Ui.unshift(ei), ii(ui.parentRule, Ui)
          }
          if (ui.parentStyleSheet) {
            const ii = Array.from(ui.parentStyleSheet.cssRules).indexOf(ui);
            Ui.unshift(ii)
          }
          return Ui
        }(ii, [])
      }

      function wU(ii, ui, Ui) {
        let ei, Ri;
        return ii ? (ii.ownerNode ? ei = ui.getId(ii.ownerNode) : Ri = Ui.getId(ii), {
          styleId: Ri,
          id: ei
        }) : {}
      }

      function BU(ii, ui) {
        let {
          mirror: Ui,
          stylesheetManager: ei
        } = ii;
        var Ri, Wi;
        let mi = null;
        mi = Ui.getId("#document" === ui.nodeName ? ui : ki.host(ui));
        const li = "#document" === ui.nodeName ? null === (Ri = ui.defaultView) || void 0 === Ri ? void 0 : Ri.Document : null === (Wi = ui.ownerDocument) || void 0 === Wi || null === (Wi = Wi.defaultView) || void 0 === Wi ? void 0 : Wi.ShadowRoot,
          Gi = (null == li ? void 0 : li.prototype) ? Object.getOwnPropertyDescriptor(null == li ? void 0 : li.prototype, "adoptedStyleSheets") : void 0;
        return null !== mi && -1 !== mi && li && Gi ? (Object.defineProperty(ui, "adoptedStyleSheets", {
          configurable: Gi.configurable,
          enumerable: Gi.enumerable,
          get() {
            var ii;
            return null === (ii = Gi.get) || void 0 === ii ? void 0 : ii.call(this)
          },
          set(ii) {
            let ui;
            try {
              var Ui;
              ui = null === (Ui = Gi.set) || void 0 === Ui ? void 0 : Ui.call(this, ii)
            } catch (ii) {
              if (ii && "object" == typeof ii && "NotAllowedError" === ii.name) return;
              throw ii
            }
            if (null !== mi && -1 !== mi) try {
              ei.adoptStyleSheets(ii, mi)
            } catch (ii) {}
            return ui
          }
        }), cU((() => {
          Object.defineProperty(ui, "adoptedStyleSheets", {
            configurable: Gi.configurable,
            enumerable: Gi.enumerable,
            get: Gi.get,
            set: Gi.set
          })
        }))) : () => {}
      }
      var pU = new Set;

      function LU(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const Ui = ii.doc.defaultView;
        if (!Ui) return () => {};
        let Ri, Wi;
        ! function(ii, ui) {
          const {
            mutationCb: Ui,
            mousemoveCb: ei,
            mouseInteractionCb: Ri,
            scrollCb: Wi,
            viewportResizeCb: mi,
            inputCb: li,
            mediaInteractionCb: Gi,
            styleSheetRuleCb: Ii,
            styleDeclarationCb: vi,
            canvasMutationCb: Si,
            fontCb: Pi,
            selectionCb: Di,
            customElementCb: Zi
          } = ii;
          ii.mutationCb = function() {
            ui.mutation && ui.mutation(...arguments), Ui(...arguments)
          }, ii.mousemoveCb = function() {
            ui.mousemove && ui.mousemove(...arguments), ei(...arguments)
          }, ii.mouseInteractionCb = function() {
            ui.mouseInteraction && ui.mouseInteraction(...arguments), Ri(...arguments)
          }, ii.scrollCb = function() {
            ui.scroll && ui.scroll(...arguments), Wi(...arguments)
          }, ii.viewportResizeCb = function() {
            ui.viewportResize && ui.viewportResize(...arguments), mi(...arguments)
          }, ii.inputCb = function() {
            ui.input && ui.input(...arguments), li(...arguments)
          }, ii.mediaInteractionCb = function() {
            ui.mediaInteaction && ui.mediaInteaction(...arguments), Gi(...arguments)
          }, ii.styleSheetRuleCb = function() {
            ui.styleSheetRule && ui.styleSheetRule(...arguments), Ii(...arguments)
          }, ii.styleDeclarationCb = function() {
            ui.styleDeclaration && ui.styleDeclaration(...arguments), vi(...arguments)
          }, ii.canvasMutationCb = function() {
            ui.canvasMutation && ui.canvasMutation(...arguments), Si(...arguments)
          }, ii.fontCb = function() {
            ui.font && ui.font(...arguments), Pi(...arguments)
          }, ii.selectionCb = function() {
            ui.selection && ui.selection(...arguments), Di(...arguments)
          }, ii.customElementCb = function() {
            ui.customElement && ui.customElement(...arguments), Zi(...arguments)
          }
        }(ii, ui);
        const mi = [],
          li = cU((() => {
            try {
              if (Wi) try {
                Wi.destroy(), Wi.reset()
              } finally {
                const ii = oU.indexOf(Wi); - 1 !== ii && oU.splice(ii, 1)
              }
              ii.shadowDomManager.resetForDoc(ii.doc), null == Ri || Ri.disconnect()
            } finally {
              vU(mi)
            }
          })),
          Si = (ii, ui) => {
            const Ui = cU((() => {
              try {
                return ui()
              } catch (ui) {
                throw pU.add(ii), ui
              }
            }))();
            "function" == typeof Ui && mi.push(Ui)
          };
        try {
          if (ii.recordDOM && Si("mutation", (() => {
              const ui = xU(ii, ii.doc);
              Ri = ui.observer, Wi = ui.buffer
            })), Si("move", (() => function(ii) {
              let {
                mousemoveCb: ui,
                sampling: Ui,
                doc: ei,
                mirror: Ri
              } = ii;
              if (!1 === Ui.mousemove) return () => {};
              const Wi = "number" == typeof Ui.mousemove ? Ui.mousemove : 50,
                mi = "number" == typeof Ui.mousemoveCallback ? Ui.mousemoveCallback : 500;
              let li, Ii = [];
              const vi = DU(cU((ii => {
                  const Ui = Date.now() - li;
                  ui(Ii.map((ii => (ii.timeOffset -= Ui, ii))), ii), Ii = [], li = null
                })), mi),
                Si = cU(DU(cU((ii => {
                  const ui = FU(ii),
                    {
                      clientX: Ui,
                      clientY: ei
                    } = TU(ii) ? ii.changedTouches[0] : ii;
                  li || (li = XU()), Ii.push({
                    x: Ui,
                    y: ei,
                    id: Ri.getId(ui),
                    timeOffset: XU() - li
                  }), vi("undefined" != typeof DragEvent && ii instanceof DragEvent ? Gi.Drag : ii instanceof MouseEvent ? Gi.MouseMove : Gi.TouchMove)
                })), Wi, {
                  trailing: !1
                })),
                Pi = [lU("mousemove", Si, ei), lU("touchmove", Si, ei), lU("drag", Si, ei)];
              return cU((() => {
                Pi.forEach((ii => ii()))
              }))
            }(ii))), Si("mouseInteraction", (() => function(ii) {
              let {
                mouseInteractionCb: ui,
                doc: Ui,
                mirror: Ri,
                blockClass: Wi,
                blockSelector: mi,
                sampling: li
              } = ii;
              if (!1 === li.mouseInteraction) return () => {};
              const Gi = !0 === li.mouseInteraction || void 0 === li.mouseInteraction ? {} : li.mouseInteraction,
                Si = [];
              let Pi = null;
              return Object.keys(Ii).filter((ii => Number.isNaN(Number(ii)) && !ii.endsWith("_Departed") && !1 !== Gi[ii])).forEach((ii => {
                let li = tu(ii);
                const Gi = (ii => Ui => {
                  const li = FU(Ui);
                  if (sU(li, Wi, mi, !0)) return;
                  let Gi = null,
                    Si = ii;
                  if ("pointerType" in Ui) {
                    switch (Ui.pointerType) {
                      case "mouse":
                        Gi = vi.Mouse;
                        break;
                      case "touch":
                        Gi = vi.Touch;
                        break;
                      case "pen":
                        Gi = vi.Pen
                    }
                    Gi === vi.Touch && (Ii[ii] === Ii.MouseDown ? Si = "TouchStart" : Ii[ii] === Ii.MouseUp && (Si = "TouchEnd"))
                  } else TU(Ui) && (Gi = vi.Touch);
                  null !== Gi ? (Pi = Gi, (Si.startsWith("Touch") && Gi === vi.Touch || Si.startsWith("Mouse") && Gi === vi.Mouse) && (Gi = null)) : Ii[ii] === Ii.Click && (Gi = Pi, Pi = null);
                  const Di = TU(Ui) ? Ui.changedTouches[0] : Ui;
                  if (!Di) return;
                  const Zi = Ri.getId(li),
                    {
                      clientX: Xi,
                      clientY: Qi
                    } = Di;
                  cU(ui)(ei({
                    type: Ii[Si],
                    id: Zi,
                    x: Xi,
                    y: Qi
                  }, null !== Gi && {
                    pointerType: Gi
                  }))
                })(ii);
                if (window.PointerEvent) switch (Ii[ii]) {
                  case Ii.MouseDown:
                  case Ii.MouseUp:
                    li = li.replace("mouse", "pointer");
                    break;
                  case Ii.TouchStart:
                  case Ii.TouchEnd:
                    return
                }
                Si.push(lU(li, Gi, Ui))
              })), cU((() => {
                Si.forEach((ii => ii()))
              }))
            }(ii))), Si("scroll", (() => aU(ii))), Si("viewportResize", (() => function(ii, ui) {
              let {
                viewportResizeCb: Ui
              } = ii, {
                win: ei
              } = ui, Ri = -1, Wi = -1;
              return lU("resize", cU(DU(cU((() => {
                const ii = zU(),
                  ui = YU();
                Ri === ii && Wi === ui || (Ui({
                  width: Number(ui),
                  height: Number(ii)
                }), Ri = ii, Wi = ui)
              })), 200)), ei)
            }(ii, {
              win: Ui
            }))), Si("input", (() => function(ii) {
              let {
                inputCb: ui,
                doc: Ui,
                mirror: Ri,
                blockClass: Wi,
                blockSelector: mi,
                ignoreClass: li,
                ignoreSelector: Gi,
                maskInputOptions: Ii,
                maskInputFn: vi,
                sampling: Si,
                userTriggeredOnInput: Pi
              } = ii;

              function Di(ii) {
                let ui = FU(ii);
                const ei = ii.isTrusted,
                  Ri = Ui.defaultView;
                if (ui && Ri && !(ui instanceof Ri.HTMLElement)) return;
                const Si = ui && ui.tagName;
                if (ui && "OPTION" === Si && (ui = ki.parentElement(ui)), !ui || !Si || 0 > MU.indexOf(Si) || sU(ui, Wi, mi, !0)) return;
                if (ui.classList.contains(li) || Gi && ui.matches(Gi)) return;
                let Di = ui.value,
                  Xi = !1;
                const Qi = gu(ui) || "";
                "radio" === Qi || "checkbox" === Qi ? Xi = ui.checked : (Ii[Si.toLowerCase()] || Ii[Qi]) && (Di = Ou({
                  element: ui,
                  maskInputOptions: Ii,
                  tagName: Si,
                  type: Qi,
                  value: Di,
                  maskInputFn: vi
                })), Zi(ui, Pi ? {
                  text: Di,
                  isChecked: Xi,
                  userTriggered: ei
                } : {
                  text: Di,
                  isChecked: Xi
                });
                const zi = ui.name;
                "radio" === Qi && zi && Xi && Ui.querySelectorAll(`input[type="radio"][name="${zi}"]`).forEach((ii => {
                  if (ii !== ui) {
                    const ui = ii.value;
                    Zi(ii, Pi ? {
                      text: ui,
                      isChecked: !Xi,
                      userTriggered: !1
                    } : {
                      text: ui,
                      isChecked: !Xi
                    })
                  }
                }))
              }

              function Zi(ii, Ui) {
                const Wi = bU.get(ii);
                if (!Wi || Wi.text !== Ui.text || Wi.isChecked !== Ui.isChecked) {
                  bU.set(ii, Ui);
                  const Wi = Ri.getId(ii);
                  cU(ui)(ei(ei({}, Ui), {}, {
                    id: Wi
                  }))
                }
              }
              const Xi = ("last" === Si.input ? ["change"] : ["input", "change"]).map((ii => lU(ii, cU(Di), Ui))),
                Qi = Ui.defaultView;
              if (!Qi) return () => {
                Xi.forEach((ii => ii()))
              };
              const zi = Qi.Object.getOwnPropertyDescriptor(Qi.HTMLInputElement.prototype, "value");
              return zi && zi.set && Xi.push(...[
                [Qi.HTMLInputElement.prototype, "value"],
                [Qi.HTMLInputElement.prototype, "checked"],
                [Qi.HTMLSelectElement.prototype, "value"],
                [Qi.HTMLTextAreaElement.prototype, "value"],
                [Qi.HTMLSelectElement.prototype, "selectedIndex"],
                [Qi.HTMLOptionElement.prototype, "selected"]
              ].map((ii => ZU(ii[0], ii[1], {
                set() {
                  cU(Di)({
                    target: this,
                    isTrusted: !1
                  })
                }
              }, !1, Qi)))), cU((() => {
                vU(Xi)
              }))
            }(ii))), Si("mediaInteraction", (() => function(ii) {
              let {
                mediaInteractionCb: ui,
                blockClass: Ui,
                blockSelector: ei,
                mirror: Ri,
                sampling: Wi,
                doc: mi
              } = ii;
              const li = cU((ii => DU(cU((Wi => {
                  const mi = FU(Wi);
                  if (!mi || sU(mi, Ui, ei, !0)) return;
                  const {
                    currentTime: li,
                    volume: Gi,
                    muted: Ii,
                    playbackRate: vi,
                    loop: Si
                  } = mi;
                  ui({
                    type: ii,
                    id: Ri.getId(mi),
                    currentTime: li,
                    volume: Gi,
                    muted: Ii,
                    playbackRate: vi,
                    loop: Si
                  })
                })), Wi.media || 500))),
                Gi = [lU("play", li(Pi.Play), mi), lU("pause", li(Pi.Pause), mi), lU("seeked", li(Pi.Seeked), mi), lU("volumechange", li(Pi.VolumeChange), mi), lU("ratechange", li(Pi.RateChange), mi)];
              return cU((() => {
                Gi.forEach((ii => ii()))
              }))
            }(ii))), ii.recordDOM) {
            const ui = function(ii) {
              const ui = new Map,
                Ui = new Set;
              let ei = !0;
              const Ri = ii => {
                  if (ei) try {
                    ii()
                  } catch (ii) {}
                },
                Wi = ii => {
                  var Ui;
                  const ei = ui.get(ii);
                  if (ei) {
                    for (; null === (Ui = ei[0]) || void 0 === Ui ? void 0 : Ui.ready;) {
                      const ii = ei.shift();
                      (null == ii ? void 0 : ii.emit) && Ri(ii.emit)
                    }
                    0 === ei.length && ui.delete(ii)
                  }
                };
              return {
                queueMutation(ii, Ui) {
                  if (!ii) return void Ri(Ui);
                  const ei = ui.get(ii);
                  ei ? (ei.push({
                    emit: Ui,
                    ready: !0
                  }), Wi(ii)) : Ri(Ui)
                },
                queuePendingMutation(mi, li, Gi) {
                  if (!ei) return () => {};
                  let Ii = ui.get(mi);
                  Ii || (Ii = [], ui.set(mi, Ii));
                  const vi = {
                    emit: li,
                    ready: !1
                  };
                  Ii.push(vi);
                  let Si, Pi = !1,
                    Di = !1;
                  const Zi = () => {
                    Pi || Di || (Pi = !0, void 0 !== Si && Ui.delete(Si), vi.ready = !0, vi.emit = void 0, Wi(mi))
                  };
                  try {
                    Si = ii.setTimeout(Zi, 5e3), Pi || Di ? ii.clearTimeout(Si) : Ui.add(Si)
                  } catch (ii) {
                    Zi()
                  }
                  return ui => {
                    !Di && ei && (Di = !0, void 0 !== Si && (ii.clearTimeout(Si), Ui.delete(Si)), Pi ? ui && Ri(Gi) : (vi.ready = !0, ui || (vi.emit = void 0), Wi(mi)))
                  }
                },
                reset() {
                  ei = !1, Ui.forEach((ui => ii.clearTimeout(ui))), Ui.clear(), ui.clear()
                }
              }
            }(Ui);
            mi.push(ui.reset), Si("styleSheet", (() => function(ii, ui) {
              let {
                styleSheetRuleCb: Ui,
                mirror: ei,
                stylesheetManager: Ri
              } = ii, {
                win: Wi,
                mutationQueue: mi
              } = ui;
              if (!Wi.CSSStyleSheet || !Wi.CSSStyleSheet.prototype) return () => {};
              const li = Wi.CSSStyleSheet.prototype.insertRule;
              Wi.CSSStyleSheet.prototype.insertRule = new Proxy(li, {
                apply: cU(((ii, ui, Wi) => {
                  const [li] = Wi, Gi = ii.apply(ui, Wi);
                  Ri.onCssomSheetMutation(ui);
                  const {
                    id: Ii,
                    styleId: vi
                  } = wU(ui, ei, Ri.styleMirror);
                  return (Ii && -1 !== Ii || vi && -1 !== vi) && mi.queueMutation(ui, (() => Ui({
                    id: Ii,
                    styleId: vi,
                    adds: [{
                      rule: li,
                      index: Gi
                    }]
                  }))), Gi
                }), "host")
              }), Wi.CSSStyleSheet.prototype.addRule = function(ii, ui) {
                let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.cssRules.length;
                return Wi.CSSStyleSheet.prototype.insertRule.apply(this, [`${ii} { ${ui} }`, Ui])
              };
              const Gi = Wi.CSSStyleSheet.prototype.deleteRule;
              let Ii, vi;
              Wi.CSSStyleSheet.prototype.deleteRule = new Proxy(Gi, {
                apply: cU(((ii, ui, Wi) => {
                  const [li] = Wi, Gi = ii.apply(ui, Wi);
                  Ri.onCssomSheetMutation(ui);
                  const {
                    id: Ii,
                    styleId: vi
                  } = wU(ui, ei, Ri.styleMirror);
                  return (Ii && -1 !== Ii || vi && -1 !== vi) && mi.queueMutation(ui, (() => Ui({
                    id: Ii,
                    styleId: vi,
                    removes: [{
                      index: li
                    }]
                  }))), Gi
                }), "host")
              }), Wi.CSSStyleSheet.prototype.removeRule = function(ii) {
                return Wi.CSSStyleSheet.prototype.deleteRule.apply(this, [ii])
              }, Wi.CSSStyleSheet.prototype.replace && (Ii = Wi.CSSStyleSheet.prototype.replace, Wi.CSSStyleSheet.prototype.replace = new Proxy(Ii, {
                apply: cU(((ii, ui, Wi) => {
                  const [li] = Wi, Gi = ii.apply(ui, Wi);
                  try {
                    const ii = null == Gi ? void 0 : Gi.then;
                    if (ui.ownerNode || !Gi || "function" != typeof ii) return Gi;
                    Ri.onCssomSheetMutation(ui);
                    const {
                      id: Wi,
                      styleId: Ii
                    } = wU(ui, ei, Ri.styleMirror);
                    if (!(Wi && -1 !== Wi || Ii && -1 !== Ii)) return Gi;
                    const vi = mi.queuePendingMutation(ui, (() => Ui({
                      id: Wi,
                      styleId: Ii,
                      replace: li
                    })), (() => {
                      const ii = Du(ui);
                      null !== ii && Ui({
                        id: Wi,
                        styleId: Ii,
                        replace: ii
                      })
                    }));
                    try {
                      ii.call(Gi, (() => vi(!0)), (() => vi(!1)))
                    } catch (Ui) {
                      vi(!1)
                    }
                  } catch (Ui) {}
                  return Gi
                }), "host")
              })), Wi.CSSStyleSheet.prototype.replaceSync && (vi = Wi.CSSStyleSheet.prototype.replaceSync, Wi.CSSStyleSheet.prototype.replaceSync = new Proxy(vi, {
                apply: cU(((ii, ui, Wi) => {
                  const [li] = Wi, Gi = ii.apply(ui, Wi);
                  Ri.onCssomSheetMutation(ui);
                  const {
                    id: Ii,
                    styleId: vi
                  } = wU(ui, ei, Ri.styleMirror);
                  return (Ii && -1 !== Ii || vi && -1 !== vi) && mi.queueMutation(ui, (() => Ui({
                    id: Ii,
                    styleId: vi,
                    replaceSync: li
                  }))), Gi
                }), "host")
              }));
              const Si = {};
              ie("CSSGroupingRule") ? Si.CSSGroupingRule = Wi.CSSGroupingRule : (ie("CSSMediaRule") && (Si.CSSMediaRule = Wi.CSSMediaRule), ie("CSSConditionRule") && (Si.CSSConditionRule = Wi.CSSConditionRule), ie("CSSSupportsRule") && (Si.CSSSupportsRule = Wi.CSSSupportsRule));
              const Pi = {};
              return Object.entries(Si).forEach((ii => {
                let [ui, Wi] = ii;
                Pi[ui] = {
                  insertRule: Wi.prototype.insertRule,
                  deleteRule: Wi.prototype.deleteRule
                }, Wi.prototype.insertRule = new Proxy(Pi[ui].insertRule, {
                  apply: cU(((ii, ui, Wi) => {
                    const [li] = Wi, Gi = ii.apply(ui, Wi);
                    Ri.onCssomSheetMutation(ui.parentStyleSheet);
                    const {
                      id: Ii,
                      styleId: vi
                    } = wU(ui.parentStyleSheet, ei, Ri.styleMirror);
                    if (ui.parentStyleSheet && (Ii && -1 !== Ii || vi && -1 !== vi)) {
                      const ii = [...JU(ui), Gi];
                      mi.queueMutation(ui.parentStyleSheet, (() => Ui({
                        id: Ii,
                        styleId: vi,
                        adds: [{
                          rule: li,
                          index: ii
                        }]
                      })))
                    }
                    return Gi
                  }), "host")
                }), Wi.prototype.deleteRule = new Proxy(Pi[ui].deleteRule, {
                  apply: cU(((ii, ui, Wi) => {
                    const [li] = Wi, Gi = ii.apply(ui, Wi);
                    Ri.onCssomSheetMutation(ui.parentStyleSheet);
                    const {
                      id: Ii,
                      styleId: vi
                    } = wU(ui.parentStyleSheet, ei, Ri.styleMirror);
                    if (ui.parentStyleSheet && (Ii && -1 !== Ii || vi && -1 !== vi)) {
                      const ii = [...JU(ui), li];
                      mi.queueMutation(ui.parentStyleSheet, (() => Ui({
                        id: Ii,
                        styleId: vi,
                        removes: [{
                          index: ii
                        }]
                      })))
                    }
                    return Gi
                  }), "host")
                })
              })), cU((() => {
                Wi.CSSStyleSheet.prototype.insertRule = li, Wi.CSSStyleSheet.prototype.deleteRule = Gi, Ii && (Wi.CSSStyleSheet.prototype.replace = Ii), vi && (Wi.CSSStyleSheet.prototype.replaceSync = vi), Object.entries(Si).forEach((ii => {
                  let [ui, Ui] = ii;
                  Ui.prototype.insertRule = Pi[ui].insertRule, Ui.prototype.deleteRule = Pi[ui].deleteRule
                }))
              }))
            }(ii, {
              win: Ui,
              mutationQueue: ui
            }))), Si("adoptedStyleSheet", (() => BU(ii, ii.doc))), Si("styleDeclaration", (() => function(ii, ui) {
              let {
                styleDeclarationCb: Ui,
                mirror: ei,
                ignoreCSSAttributes: Ri,
                stylesheetManager: Wi
              } = ii, {
                win: mi,
                mutationQueue: li
              } = ui;
              const Gi = mi.CSSStyleDeclaration.prototype.setProperty;
              mi.CSSStyleDeclaration.prototype.setProperty = new Proxy(Gi, {
                apply: cU(((ii, ui, mi) => {
                  var Gi;
                  const [Ii, vi, Si] = mi, Pi = ii.apply(ui, mi);
                  if (Ri.has(Ii)) return Pi;
                  const Di = null === (Gi = ui.parentRule) || void 0 === Gi ? void 0 : Gi.parentStyleSheet;
                  Wi.onCssomSheetMutation(Di);
                  const {
                    id: Zi,
                    styleId: Xi
                  } = wU(Di, ei, Wi.styleMirror);
                  if (Zi && -1 !== Zi || Xi && -1 !== Xi) {
                    const ii = JU(ui.parentRule);
                    li.queueMutation(Di, (() => Ui({
                      id: Zi,
                      styleId: Xi,
                      set: {
                        property: Ii,
                        value: vi,
                        priority: Si
                      },
                      index: ii
                    })))
                  }
                  return Pi
                }), "host")
              });
              const Ii = mi.CSSStyleDeclaration.prototype.removeProperty;
              return mi.CSSStyleDeclaration.prototype.removeProperty = new Proxy(Ii, {
                apply: cU(((ii, ui, mi) => {
                  var Gi;
                  const [Ii] = mi, vi = ii.apply(ui, mi);
                  if (Ri.has(Ii)) return vi;
                  const Si = null === (Gi = ui.parentRule) || void 0 === Gi ? void 0 : Gi.parentStyleSheet;
                  Wi.onCssomSheetMutation(Si);
                  const {
                    id: Pi,
                    styleId: Di
                  } = wU(Si, ei, Wi.styleMirror);
                  if (Pi && -1 !== Pi || Di && -1 !== Di) {
                    const ii = JU(ui.parentRule);
                    li.queueMutation(Si, (() => Ui({
                      id: Pi,
                      styleId: Di,
                      remove: {
                        property: Ii
                      },
                      index: ii
                    })))
                  }
                  return vi
                }), "host")
              }), cU((() => {
                mi.CSSStyleDeclaration.prototype.setProperty = Gi, mi.CSSStyleDeclaration.prototype.removeProperty = Ii
              }))
            }(ii, {
              win: Ui,
              mutationQueue: ui
            }))), ii.collectFonts && Si("font", (() => function(ii) {
              let {
                fontCb: ui,
                doc: Ui
              } = ii;
              const ei = Ui.defaultView;
              if (!ei) return () => {};
              const Ri = [],
                Wi = new WeakMap,
                mi = ei.FontFace;
              ei.FontFace = function(ii, ui, Ui) {
                const ei = new mi(ii, ui, Ui);
                return Wi.set(ei, {
                  family: ii,
                  buffer: "string" != typeof ui,
                  descriptors: Ui,
                  fontSource: "string" == typeof ui ? ui : JSON.stringify(Array.from(new Uint8Array(ui)))
                }), ei
              };
              const li = ri(Ui.fonts, "add", (function(ii) {
                return function(Ui) {
                  return setTimeout(cU((() => {
                    const ii = Wi.get(Ui);
                    ii && (ui(ii), Wi.delete(Ui))
                  })), 0), ii.apply(this, [Ui])
                }
              }));
              return Ri.push((() => {
                ei.FontFace = mi
              })), Ri.push(li), cU((() => {
                Ri.forEach((ii => ii()))
              }))
            }(ii)))
          }
          Si("selection", (() => function(ii) {
            const {
              doc: ui,
              mirror: Ui,
              blockClass: ei,
              blockSelector: Ri,
              selectionCb: Wi
            } = ii;
            let mi = !0;
            const li = cU((() => {
              const ii = ui.getSelection();
              if (!ii || mi && (null == ii ? void 0 : ii.isCollapsed)) return;
              mi = ii.isCollapsed || !1;
              const li = [],
                Gi = ii.rangeCount || 0;
              for (let ui = 0; Gi > ui; ui++) {
                const {
                  startContainer: Wi,
                  startOffset: mi,
                  endContainer: Gi,
                  endOffset: Ii
                } = ii.getRangeAt(ui);
                sU(Wi, ei, Ri, !0) || sU(Gi, ei, Ri, !0) || li.push({
                  start: Ui.getId(Wi),
                  startOffset: mi,
                  end: Ui.getId(Gi),
                  endOffset: Ii
                })
              }
              Wi({
                IP: li
              })
            }));
            return li(), lU("selectionchange", li)
          }(ii))), Si("customElement", (() => function(ii) {
            let {
              doc: ui,
              customElementCb: Ui
            } = ii;
            const ei = ui.defaultView;
            return ei && ei.customElements ? ri(ei.customElements, "define", (function(ii) {
              return function(ui, ei, Ri) {
                try {
                  Ui({
                    define: {
                      name: ui
                    }
                  })
                } catch (ii) {
                  console.warn(`Custom element callback failed for ${ui}`)
                }
                return ii.apply(this, [ui, ei, Ri])
              }
            })) : () => {}
          }(ii)));
          for (const ui of ii.plugins) Si(`plugin:${ui.name}`, (() => ui.observer(ui.callback, Ui, ui.options)))
        } catch (ii) {
          try {
            li()
          } catch (ii) {}
          throw ii
        }
        return li
      }

      function CU(ii) {
        return void 0 !== window[ii]
      }

      function ie(ii) {
        return Boolean(void 0 !== window[ii] && window[ii].prototype && "insertRule" in window[ii].prototype && "deleteRule" in window[ii].prototype)
      }
      var ue = class {
          constructor(ii) {
            mu(this, "generateIdFn", void 0), mu(this, "iframeRemoteIdToLocalIdMap", new WeakMap), mu(this, "iframeLocalIdToRemoteIdMap", new WeakMap), this.generateIdFn = ii
          }
          getId(ii, ui, Ui, ei) {
            if (0 > ui) return ui;
            const Ri = Ui || this.getRemoteIdToLocalIdMap(ii),
              Wi = ei || this.getLocalIdToRemoteIdMap(ii);
            let mi = Ri.get(ui);
            return void 0 === mi && (mi = this.generateIdFn(), Ri.set(ui, mi), Wi.set(mi, ui)), mi
          }
          getIds(ii, ui) {
            const Ui = this.getRemoteIdToLocalIdMap(ii),
              ei = this.getLocalIdToRemoteIdMap(ii);
            return ui.map((ui => this.getId(ii, ui, Ui, ei)))
          }
          getRemoteId(ii, ui, Ui) {
            var ei;
            return "number" != typeof ui || 0 > ui ? ui : null !== (ei = (Ui || this.getLocalIdToRemoteIdMap(ii)).get(ui)) && void 0 !== ei ? ei : -1
          }
          getRemoteIds(ii, ui) {
            const Ui = this.getLocalIdToRemoteIdMap(ii);
            return ui.map((ui => this.getRemoteId(ii, ui, Ui)))
          }
          reset(ii) {
            if (!ii) return this.iframeRemoteIdToLocalIdMap = new WeakMap, void(this.iframeLocalIdToRemoteIdMap = new WeakMap);
            this.iframeRemoteIdToLocalIdMap.delete(ii), this.iframeLocalIdToRemoteIdMap.delete(ii)
          }
          getRemoteIdToLocalIdMap(ii) {
            let ui = this.iframeRemoteIdToLocalIdMap.get(ii);
            return ui || (ui = new Map, this.iframeRemoteIdToLocalIdMap.set(ii, ui)), ui
          }
          getLocalIdToRemoteIdMap(ii) {
            let ui = this.iframeLocalIdToRemoteIdMap.get(ii);
            return ui || (ui = new Map, this.iframeLocalIdToRemoteIdMap.set(ii, ui)), ui
          }
        },
        Ue = class {
          constructor(ii) {
            mu(this, "iframes", new WeakMap), mu(this, "crossOriginIframeMap", new WeakMap), mu(this, "crossOriginIframeMirror", new ue(Ku)), mu(this, "crossOriginIframeStyleMirror", void 0), mu(this, "crossOriginIframeRootIdMap", new WeakMap), mu(this, "mirror", void 0), mu(this, "mutationCb", void 0), mu(this, "wrappedEmit", void 0), mu(this, "loadListener", void 0), mu(this, "pageHideListener", void 0), mu(this, "stylesheetManager", void 0), mu(this, "recordCrossOriginIframes", void 0), mu(this, "messageHandler", void 0), mu(this, "nestedIframeListeners", new Map), mu(this, "attachedWindows", new WeakMap), mu(this, "attachedDocuments", new WeakMap), mu(this, "attachedIframes", new Map), mu(this, "loadListenerDisposers", new WeakMap), mu(this, "iframeElementsById", new Map), mu(this, "pageHideHandlers", new WeakMap), this.mutationCb = ii.mutationCb, this.wrappedEmit = ii.wrappedEmit, this.stylesheetManager = ii.stylesheetManager, this.recordCrossOriginIframes = ii.recordCrossOriginIframes, this.crossOriginIframeStyleMirror = new ue(this.stylesheetManager.styleMirror.generateId.bind(this.stylesheetManager.styleMirror)), this.mirror = ii.mirror, this.messageHandler = this.handleMessage.bind(this), this.recordCrossOriginIframes && window.addEventListener("message", this.messageHandler)
          }
          addIframe(ii) {
            this.iframes.set(ii, !0), ii.contentWindow && this.crossOriginIframeMap.set(ii.contentWindow, ii)
          }
          registerLoadListenerDisposer(ii, ui) {
            let Ui = this.loadListenerDisposers.get(ii);
            Ui || (Ui = new Set, this.loadListenerDisposers.set(ii, Ui)), Ui.add(ui);
            const ei = this.mirror.getId(ii); - 1 !== ei && this.iframeElementsById.set(ei, ii)
          }
          getIframeElementById(ii) {
            var ui, Ui, ei;
            return null !== (ui = null !== (Ui = null === (ei = this.attachedIframes.get(ii)) || void 0 === ei ? void 0 : ei.element) && void 0 !== Ui ? Ui : this.iframeElementsById.get(ii)) && void 0 !== ui ? ui : null
          }
          forgetIframeId(ii) {
            this.attachedIframes.delete(ii), this.iframeElementsById.delete(ii)
          }
          disposeLoadListeners(ii) {
            const ui = this.loadListenerDisposers.get(ii);
            ui && (ui.forEach((ii => IU(ii))), this.loadListenerDisposers.delete(ii))
          }
          removePageHideListener(ii) {
            const ui = this.pageHideHandlers.get(ii);
            ui && (ui.forEach((ii => {
              let {
                win: ui,
                handler: Ui
              } = ii;
              GU(ui, "pagehide", Ui)
            })), this.pageHideHandlers.delete(ii))
          }
          addLoadListener(ii) {
            this.loadListener = ii
          }
          addPageHideListener(ii) {
            this.pageHideListener = ii
          }
          removeLoadListener() {
            this.loadListener = void 0
          }
          trackIframeContent(ii, ui) {
            const Ui = this.mirror.getId(ii);
            return this.attachedIframes.set(Ui, {
              element: ii,
              content: ui
            }), Ui
          }
          attachIframe(ii, ui) {
            var Ui;
            const ei = this.trackIframeContent(ii, ui);
            if (ii.contentDocument) {
              let ui = this.attachedDocuments.get(ii);
              ui || (ui = new Set, this.attachedDocuments.set(ii, ui)), ui.add(ii.contentDocument)
            }
            this.mutationCb({
              adds: [{
                parentId: ei,
                nextId: null,
                node: ui
              }],
              removes: [],
              texts: [],
              attributes: [],
              isAttachIframe: !0
            });
            const Ri = ii.contentWindow;
            if (this.recordCrossOriginIframes && Ri && !this.nestedIframeListeners.has(Ri)) {
              const ui = this.handleMessage.bind(this);
              IU((() => {
                Ri.addEventListener("message", ui), this.nestedIframeListeners.set(Ri, ui);
                let Ui = this.attachedWindows.get(ii);
                Ui || (Ui = new Set, this.attachedWindows.set(ii, Ui)), Ui.add(Ri)
              }))
            }
            IU((() => {
              const ui = ii.contentWindow;
              if (!ui) return;
              let Ui = this.pageHideHandlers.get(ii);
              if (Ui)
                for (const ii of Ui)
                  if (ii.win === ui) return;
              const ei = () => {
                var ui;
                null === (ui = this.pageHideListener) || void 0 === ui || ui.call(this, ii), ii.contentDocument && this.mirror.removeNodeFromMap(ii.contentDocument)
              };
              ui.addEventListener("pagehide", ei), Ui || (Ui = new Set, this.pageHideHandlers.set(ii, Ui)), Ui.add({
                win: ui,
                handler: ei
              })
            })), null === (Ui = this.loadListener) || void 0 === Ui || Ui.call(this, ii), ii.contentDocument && ii.contentDocument.adoptedStyleSheets && ii.contentDocument.adoptedStyleSheets.length > 0 && this.stylesheetManager.adoptStyleSheets(ii.contentDocument.adoptedStyleSheets, this.mirror.getId(ii.contentDocument))
          }
          handleMessage(ii) {
            const ui = ii;
            if ("rrweb" !== ui.data.type || ui.origin !== ui.data.origin) return;
            if (!ii.source) return;
            const Ui = this.crossOriginIframeMap.get(ii.source);
            if (!Ui) return;
            const ei = this.transformCrossOriginEvent(Ui, ui.data.event);
            ei && this.wrappedEmit(ei, ui.data.isCheckout)
          }
          transformCrossOriginEvent(ii, ui) {
            switch (ui.type) {
              case li.FullSnapshot: {
                this.crossOriginIframeMirror.reset(ii), this.crossOriginIframeStyleMirror.reset(ii), this.replaceIdOnNode(ui.data.node, ii);
                const Ui = ui.data.node.id;
                return this.crossOriginIframeRootIdMap.set(ii, Ui), this.patchRootIdOnNode(ui.data.node, Ui), this.trackIframeContent(ii, ui.data.node), {
                  timestamp: ui.timestamp,
                  type: li.IncrementalSnapshot,
                  data: {
                    source: Gi.Mutation,
                    adds: [{
                      parentId: this.mirror.getId(ii),
                      nextId: null,
                      node: ui.data.node
                    }],
                    removes: [],
                    texts: [],
                    attributes: [],
                    isAttachIframe: !0
                  }
                }
              }
              case li.Meta:
              case li.Load:
              case li.DomContentLoaded:
                return !1;
              case li.Plugin:
                return ui;
              case li.Custom:
                return this.replaceIds(ui.data.payload, ii, ["id", "parentId", "previousId", "nextId"]), ui;
              case li.IncrementalSnapshot:
                switch (ui.data.source) {
                  case Gi.Mutation:
                    return ui.data.adds.forEach((ui => {
                      this.replaceIds(ui, ii, ["parentId", "nextId", "previousId"]), this.replaceIdOnNode(ui.node, ii);
                      const Ui = this.crossOriginIframeRootIdMap.get(ii);
                      Ui && this.patchRootIdOnNode(ui.node, Ui)
                    })), ui.data.removes.forEach((ui => {
                      this.replaceIds(ui, ii, ["parentId", "id"])
                    })), ui.data.attributes.forEach((ui => {
                      this.replaceIds(ui, ii, ["id"])
                    })), ui.data.texts.forEach((ui => {
                      this.replaceIds(ui, ii, ["id"])
                    })), ui;
                  case Gi.Drag:
                  case Gi.TouchMove:
                  case Gi.MouseMove:
                    return ui.data.positions.forEach((ui => {
                      this.replaceIds(ui, ii, ["id"])
                    })), ui;
                  case Gi.ViewportResize:
                    return !1;
                  case Gi.MediaInteraction:
                  case Gi.MouseInteraction:
                  case Gi.Scroll:
                  case Gi.CanvasMutation:
                  case Gi.Input:
                    return this.replaceIds(ui.data, ii, ["id"]), ui;
                  case Gi.StyleSheetRule:
                  case Gi.StyleDeclaration:
                    return this.replaceIds(ui.data, ii, ["id"]), this.replaceStyleIds(ui.data, ii, ["styleId"]), ui;
                  case Gi.Font:
                    return ui;
                  case Gi.Selection:
                    return ui.data.IP.forEach((ui => {
                      this.replaceIds(ui, ii, ["start", "end"])
                    })), ui;
                  case Gi.AdoptedStyleSheet:
                    var Ui;
                    return this.replaceIds(ui.data, ii, ["id"]), this.replaceStyleIds(ui.data, ii, ["styleIds"]), null === (Ui = ui.data.styles) || void 0 === Ui || Ui.forEach((ui => {
                      this.replaceStyleIds(ui, ii, ["styleId"])
                    })), ui
                }
            }
            return !1
          }
          replace(ii, ui, Ui, ei) {
            for (const Ri of ei)(Array.isArray(ui[Ri]) || "number" == typeof ui[Ri]) && (ui[Ri] = Array.isArray(ui[Ri]) ? ii.getIds(Ui, ui[Ri]) : ii.getId(Ui, ui[Ri]));
            return ui
          }
          replaceIds(ii, ui, Ui) {
            return this.replace(this.crossOriginIframeMirror, ii, ui, Ui)
          }
          replaceStyleIds(ii, ui, Ui) {
            return this.replace(this.crossOriginIframeStyleMirror, ii, ui, Ui)
          }
          replaceIdOnNode(ii, ui) {
            this.replaceIds(ii, ui, ["id", "rootId"]), "childNodes" in ii && ii.childNodes.forEach((ii => {
              this.replaceIdOnNode(ii, ui)
            }))
          }
          patchRootIdOnNode(ii, ui) {
            ii.type === Di.Document || ii.rootId || (ii.rootId = ui), "childNodes" in ii && ii.childNodes.forEach((ii => {
              this.patchRootIdOnNode(ii, ui)
            }))
          }
          removeIframeById(ii) {
            const ui = this.attachedIframes.get(ii),
              Ui = (null == ui ? void 0 : ui.element) || this.iframeElementsById.get(ii) || this.mirror.getNode(ii);
            if (this.iframeElementsById.delete(ii), Ui) {
              const ii = Ui.contentWindow,
                ui = this.attachedWindows.get(Ui);
              ui && (ui.forEach((ii => {
                const ui = this.nestedIframeListeners.get(ii);
                ui && (GU(ii, "message", ui), this.nestedIframeListeners.delete(ii)), this.crossOriginIframeMap.delete(ii)
              })), this.attachedWindows.delete(Ui)), ii && this.nestedIframeListeners.has(ii) && (GU(ii, "message", this.nestedIframeListeners.get(ii)), this.nestedIframeListeners.delete(ii)), ii && this.crossOriginIframeMap.delete(ii), this.iframes.delete(Ui), this.disposeLoadListeners(Ui), this.removePageHideListener(Ui);
              const ei = this.attachedDocuments.get(Ui);
              ei && (ei.forEach((ii => {
                IU((() => this.mirror.removeNodeFromMap(ii)))
              })), IU((() => AU(Ui, ei))), this.attachedDocuments.delete(Ui))
            }
            ui && this.attachedIframes.delete(ii)
          }
          cleanupDetachedIframes() {
            if (0 === this.attachedIframes.size) return;
            const ii = [];
            this.attachedIframes.forEach(((ui, Ui) => {
              this.mirror.has(Ui) || ii.push(Ui)
            })), ii.forEach((ii => this.removeIframeById(ii)))
          }
          reattachIframes() {
            this.attachedIframes.forEach(((ii, ui) => {
              let {
                content: Ui
              } = ii;
              this.mirror.has(ui) ? this.mutationCb({
                adds: [{
                  parentId: ui,
                  nextId: null,
                  node: Ui
                }],
                removes: [],
                texts: [],
                attributes: [],
                isAttachIframe: !0
              }) : this.attachedIframes.delete(ui)
            }))
          }
          destroy() {
            this.recordCrossOriginIframes && GU(window, "message", this.messageHandler), this.nestedIframeListeners.forEach(((ii, ui) => {
              GU(ui, "message", ii)
            })), this.nestedIframeListeners.clear();
            const ii = new Set;
            this.iframeElementsById.forEach((ui => ii.add(ui))), this.attachedIframes.forEach((ui => {
              let {
                element: Ui
              } = ui;
              return ii.add(Ui)
            })), ii.forEach((ii => {
              this.disposeLoadListeners(ii), this.removePageHideListener(ii)
            })), this.crossOriginIframeMirror.reset(), this.crossOriginIframeStyleMirror.reset(), this.attachedIframes.clear(), this.crossOriginIframeMap = new WeakMap, this.iframes = new WeakMap, this.crossOriginIframeRootIdMap = new WeakMap, this.loadListenerDisposers = new WeakMap, this.pageHideHandlers = new WeakMap, this.attachedDocuments = new WeakMap, this.attachedWindows = new WeakMap, this.iframeElementsById = new Map
          }
        },
        ee = class {
          constructor(ii) {
            mu(this, "shadowDoms", new WeakSet), mu(this, "mutationCb", void 0), mu(this, "scrollCb", void 0), mu(this, "bypassOptions", void 0), mu(this, "mirror", void 0), mu(this, "restoreHandlers", []), this.mutationCb = ii.mutationCb, this.scrollCb = ii.scrollCb, this.bypassOptions = ii.bypassOptions, this.mirror = ii.mirror, this.init()
          }
          init() {
            this.reset(), this.patchAttachShadow(Element, document)
          }
          addShadowRoot(ii, ui) {
            var Ui, Ri;
            if (!Iu(ii)) return;
            if (this.shadowDoms.has(ii)) return;
            this.shadowDoms.add(ii);
            const Wi = null !== (Ui = null === (Ri = ki.host(ii)) || void 0 === Ri ? void 0 : Ri.ownerDocument) && void 0 !== Ui ? Ui : ui,
              {
                observer: mi,
                buffer: li
              } = xU(ei(ei({}, this.bypassOptions), {}, {
                doc: Wi,
                mutationCb: this.mutationCb,
                mirror: this.mirror,
                shadowDomManager: this
              }), ii);
            this.restoreHandlers.push({
              doc: Wi,
              handler() {
                mi.disconnect(), li.destroy(), li.releaseCanvasManager();
                const ii = oU.indexOf(li); - 1 !== ii && oU.splice(ii, 1)
              }
            }), this.restoreHandlers.push({
              doc: Wi,
              handler: aU(ei(ei({}, this.bypassOptions), {}, {
                scrollCb: this.scrollCb,
                doc: ii,
                mirror: this.mirror
              }))
            }), setTimeout((() => {
              ii.adoptedStyleSheets && ii.adoptedStyleSheets.length > 0 && this.bypassOptions.stylesheetManager.adoptStyleSheets(ii.adoptedStyleSheets, this.mirror.getId(ki.host(ii))), this.restoreHandlers.push({
                doc: Wi,
                handler: BU({
                  mirror: this.mirror,
                  stylesheetManager: this.bypassOptions.stylesheetManager
                }, ii)
              })
            }), 0)
          }
          observeAttachShadow(ii) {
            IU((() => {
              const ui = ii.contentWindow,
                Ui = ii.contentDocument;
              ui && Ui && this.patchAttachShadow(ui.Element, Ui)
            }))
          }
          patchAttachShadow(ii, ui) {
            const Ui = this;
            this.restoreHandlers.push({
              doc: ui,
              handler: ri(ii.prototype, "attachShadow", (function(ii) {
                return function(ei) {
                  const Ri = ii.call(this, ei),
                    Wi = ki.shadowRoot(this);
                  return Wi && jU(this) && Ui.addShadowRoot(Wi, ui), Ri
                }
              }))
            })
          }
          reset() {
            this.restoreHandlers.forEach((ii => {
              let {
                handler: ui
              } = ii;
              try {
                ui()
              } catch (ui) {}
            })), this.restoreHandlers = [], this.shadowDoms = new WeakSet
          }
          resetForDoc(ii) {
            const ui = [];
            for (const Ui of this.restoreHandlers)
              if (Ui.doc === ii) try {
                Ui.handler()
              } catch (ii) {} else ui.push(Ui);
            this.restoreHandlers = ui
          }
        },
        Re = "skip-frame";

      function We(ii) {
        if ("object" != typeof ii || null === ii) return !1;
        const {
          x: ui,
          y: Ui,
          width: ei,
          height: Ri
        } = ii;
        return Number.isFinite(ui) && Number.isFinite(Ui) && Number.isFinite(ei) && Number.isFinite(Ri) && ei >= 0 && Ri >= 0
      }
      for (var me = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", le = "undefined" == typeof Uint8Array ? [] : new Uint8Array(256), Ge = 0; 64 > Ge; Ge++) le[me.charCodeAt(Ge)] = Ge;
      var Ie = function(ii) {
          var ui, Ui = new Uint8Array(ii),
            ei = Ui.length,
            Ri = "";
          for (ui = 0; ei > ui; ui += 3) Ri += me[Ui[ui] >> 2], Ri += me[(3 & Ui[ui]) << 4 | Ui[ui + 1] >> 4], Ri += me[(15 & Ui[ui + 1]) << 2 | Ui[ui + 2] >> 6], Ri += me[63 & Ui[ui + 2]];
          return ei % 3 == 2 ? Ri = Ri.substring(0, Ri.length - 1) + "=" : ei % 3 == 1 && (Ri = Ri.substring(0, Ri.length - 2) + "=="), Ri
        },
        ve = !1,
        Se = new Map,
        Pe = (ii, ui, Ui) => {
          if (!ii || !Xe(ii, ui) && "object" != typeof ii) return;
          const ei = function(ii, ui) {
            let Ui = Se.get(ii);
            return Ui || (Ui = new Map, Se.set(ii, Ui)), Ui.has(ui) || Ui.set(ui, []), Ui.get(ui)
          }(Ui, ii.constructor.name);
          let Ri = ei.indexOf(ii);
          return -1 === Ri && (Ri = ei.length, ei.push(ii)), Ri
        };

      function De(ii, ui, Ui, ei) {
        if (ii instanceof Array) return ii.map((ii => De(ii, ui, Ui, ei)));
        if (null === ii) return ii;
        if (ii instanceof Float32Array || ii instanceof Float64Array || ii instanceof Int32Array || ii instanceof Uint32Array || ii instanceof Uint8Array || ii instanceof Uint16Array || ii instanceof Int16Array || ii instanceof Int8Array || ii instanceof Uint8ClampedArray) return {
          rr_type: ii.constructor.name,
          args: [Object.values(ii)]
        };
        if (ii instanceof ArrayBuffer) return {
          rr_type: ii.constructor.name,
          base64: Ie(ii)
        };
        if (ii instanceof DataView) return {
          rr_type: ii.constructor.name,
          args: [De(ii.buffer, ui, Ui, ei), ii.byteOffset, ii.byteLength]
        };
        if (ii instanceof HTMLImageElement) {
          const ui = ii.constructor.name,
            {
              src: Ui
            } = ii;
          return {
            rr_type: ui,
            src: Ui
          }
        }
        if (ii instanceof HTMLCanvasElement) {
          const ui = "HTMLImageElement";
          let Ui;
          try {
            Ui = ii.toDataURL(ei.type, ei.quality)
          } catch (ii) {
            throw function(ii) {
              "SecurityError" === (null == ii ? void 0 : ii.name) ? ve || (ve = !0, console.warn("[replay] canvas capture: skipping a canvas draw because its pixels cannot be read. A cross-origin image or video drawn into it taints it.", ii)): console.warn("[replay] canvas capture: skipping a canvas draw because its pixels cannot be read.", ii)
            }(ii), ii
          }
          return {
            rr_type: ui,
            src: Ui
          }
        }
        return ii instanceof ImageData ? {
          rr_type: ii.constructor.name,
          args: [De(ii.data, ui, Ui, ei), ii.width, ii.height]
        } : Xe(ii, ui) || "object" == typeof ii ? {
          rr_type: ii.constructor.name,
          index: Pe(ii, ui, Ui)
        } : ii
      }
      var Ze = (ii, ui, Ui, ei) => ii.map((ii => De(ii, ui, Ui, ei))),
        Xe = (ii, ui) => {
          const Ui = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject", "WebGLVertexArrayObjectOES"].filter((ii => "function" == typeof ui[ii]));
          return Boolean(Ui.find((Ui => ii instanceof ui[Ui])))
        },
        Qe = ["webgl", "webgl2"];

      function ze(ii) {
        return "nodeType" in ii
      }

      function Ye(ii, ui, Ui, Ri) {
        const Wi = [];
        try {
          if (Ri) {
            const Ri = function(ii, ui, Ui) {
              const Ri = ii.GPUCanvasContext;
              if ((null == Ri ? void 0 : Ri.prototype) && "function" == typeof Ri.prototype.configure) return ri(Ri.prototype, "configure", (function(Ri) {
                return function(Wi) {
                  const mi = function(ii) {
                    const {
                      canvas: ui
                    } = ii;
                    return ui && "object" == typeof ui ? ui : null
                  }(this);
                  if (!mi || ze(mi) && sU(mi, ui, Ui, !0)) return Ri.call(this, Wi);
                  ze(mi) && !("__context" in mi) && (mi.__context = "webgpu");
                  const li = function(ii) {
                    const ui = ii.GPUTextureUsage;
                    return ui ? ui.COPY_SRC | ui.RENDER_ATTACHMENT : null
                  }(ii);
                  return Ri.call(this, null !== li && Wi ? ei(ei({}, Wi), {}, {
                    usage: "number" == typeof Wi.usage ? Wi.usage | li : li
                  }) : Wi)
                }
              }))
            }(ii, ui, Ui);
            Ri && Wi.push(Ri)
          }
          const mi = ri(ii.HTMLCanvasElement.prototype, "getContext", (function(ii) {
            return function(ei) {
              const Wi = function(ii) {
                return "experimental-webgl" === ii ? "webgl" : ii
              }(ei);
              for (var mi = arguments.length, li = new Array(mi > 1 ? mi - 1 : 0), Gi = 1; Gi < mi; Gi++) li[Gi - 1] = arguments[Gi];
              if (!sU(this, ui, Ui, !0) && ("__context" in this || (this.__context = Wi), Ri && Qe.includes(Wi)))
                if (li[0] && "object" == typeof li[0]) {
                  const ii = li[0];
                  ii.preserveDrawingBuffer || (ii.preserveDrawingBuffer = !0)
                } else li.splice(0, 1, {
                  preserveDrawingBuffer: !0
                });
              return ii.apply(this, [ei, ...li])
            }
          }));
          Wi.push(mi)
        } catch (ii) {
          console.warn("failed to patch HTMLCanvasElement.prototype.getContext")
        }
        return () => {
          Wi.forEach((ii => ii()))
        }
      }

      function de(ii, ui, Ui, ei, Ri, Wi, mi) {
        const li = [],
          Gi = Object.getOwnPropertyNames(ii);
        for (const Ii of Gi)
          if (!["isContextLost", "canvas", "drawingBufferWidth", "drawingBufferHeight"].includes(Ii)) try {
            if ("function" != typeof ii[Ii]) continue;
            const Gi = ri(ii, Ii, (function(ii) {
              return function() {
                for (var li = arguments.length, Gi = new Array(li), vi = 0; vi < li; vi++) Gi[vi] = arguments[vi];
                const Si = ii.apply(this, Gi);
                if (Pe(Si, Wi, this), this.canvas && "tagName" in this.canvas && !sU(this.canvas, ei, Ri, !0)) {
                  let ei;
                  try {
                    ei = Ze(Gi, Wi, this, mi)
                  } catch (ii) {}
                  ei && Ui(this.canvas, {
                    type: ui,
                    property: Ii,
                    args: ei
                  })
                }
                return Si
              }
            }));
            li.push(Gi)
          } catch (Wi) {
            const mi = ZU(ii, Ii, {
              set(ii) {
                this.canvas && "tagName" in this.canvas && !sU(this.canvas, ei, Ri, !0) && Ui(this.canvas, {
                  type: ui,
                  property: Ii,
                  args: [ii],
                  setter: !0
                })
              }
            });
            li.push(mi)
          }
        return li
      }
      var se = '(function() {\n\t//#region ../../../../../../setup-pnpm/node_modules/.bin/store/v11/links/@/base64-arraybuffer/1.0.2/f63fa6b5c318cf1c9f6bdd1d4292ad2f15f76f2ec78475025a2d44070e896fe9/node_modules/base64-arraybuffer/dist/base64-arraybuffer.es5.js\n\tvar chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";\n\tvar lookup = typeof Uint8Array === "undefined" ? [] : /* @__PURE__ */ new Uint8Array(256);\n\tfor (var i = 0; i < chars.length; i++) lookup[chars.charCodeAt(i)] = i;\n\tvar encode = function(arraybuffer) {\n\t\tvar bytes = new Uint8Array(arraybuffer), i, len = bytes.length, base64 = "";\n\t\tfor (i = 0; i < len; i += 3) {\n\t\t\tbase64 += chars[bytes[i] >> 2];\n\t\t\tbase64 += chars[(bytes[i] & 3) << 4 | bytes[i + 1] >> 4];\n\t\t\tbase64 += chars[(bytes[i + 1] & 15) << 2 | bytes[i + 2] >> 6];\n\t\t\tbase64 += chars[bytes[i + 2] & 63];\n\t\t}\n\t\tif (len % 3 === 2) base64 = base64.substring(0, base64.length - 1) + "=";\n\t\telse if (len % 3 === 1) base64 = base64.substring(0, base64.length - 2) + "==";\n\t\treturn base64;\n\t};\n\t//#endregion\n\t//#region ../rrweb/src/record/workers/image-bitmap-data-url-worker.ts\n\tconst lastFingerprintMap = /* @__PURE__ */ new Map();\n\tconst transparentFingerprintMap = /* @__PURE__ */ new Map();\n\tconst lastSentAtMap = /* @__PURE__ */ new Map();\n\tconst PROVIDER_KEYFRAME_INTERVAL_MS = 3e4;\n\tfunction hashPixels(data) {\n\t\tconst view = new Uint32Array(data.buffer, data.byteOffset, data.byteLength >>> 2);\n\t\tlet primaryHash = 2166136261;\n\t\tlet secondaryHash = 2654435769;\n\t\tfor (let i = 0; i < view.length; i++) {\n\t\t\tprimaryHash ^= view[i];\n\t\t\tprimaryHash = Math.imul(primaryHash, 16777619);\n\t\t\tsecondaryHash ^= view[i];\n\t\t\tsecondaryHash = Math.imul(secondaryHash, 2246822507);\n\t\t}\n\t\treturn `${(primaryHash >>> 0).toString(16)}:${(secondaryHash >>> 0).toString(16)}`;\n\t}\n\tfunction frameFingerprint(width, height, data) {\n\t\treturn `${width}x${height}:${hashPixels(data)}`;\n\t}\n\tfunction transparentFingerprint(width, height) {\n\t\tconst pixelCount = width * height;\n\t\tlet hash = transparentFingerprintMap.get(pixelCount);\n\t\tif (hash === void 0) {\n\t\t\thash = hashPixels(new Uint8ClampedArray(pixelCount * 4));\n\t\t\ttransparentFingerprintMap.set(pixelCount, hash);\n\t\t}\n\t\treturn `${width}x${height}:${hash}`;\n\t}\n\tconst worker = self;\n\tlet reusableCanvas = null;\n\tlet reusableCtx = null;\n\tworker.onmessage = async function(e) {\n\t\tif ("resetFrameDedup" in e.data) {\n\t\t\tlastFingerprintMap.clear();\n\t\t\treturn;\n\t\t}\n\t\tif ("OffscreenCanvas" in globalThis) {\n\t\t\tconst { id, bitmap, width, height, displayWidth, displayHeight, dataURLOptions, maskRegions } = e.data;\n\t\t\ttry {\n\t\t\t\tif (!reusableCanvas || reusableCanvas.width !== width || reusableCanvas.height !== height) {\n\t\t\t\t\treusableCanvas = new OffscreenCanvas(width, height);\n\t\t\t\t\treusableCtx = reusableCanvas.getContext("2d", { willReadFrequently: true });\n\t\t\t\t}\n\t\t\t\tconst ctx = reusableCtx;\n\t\t\t\tctx.clearRect(0, 0, width, height);\n\t\t\t\tctx.drawImage(bitmap, 0, 0);\n\t\t\t\tbitmap.close();\n\t\t\t\tif (maskRegions) {\n\t\t\t\t\tctx.fillStyle = "black";\n\t\t\t\t\tfor (const region of maskRegions) ctx.fillRect(region.x, region.y, region.width, region.height);\n\t\t\t\t}\n\t\t\t\tconst fingerprint = frameFingerprint(width, height, ctx.getImageData(0, 0, width, height).data);\n\t\t\t\tif (fingerprint === (lastFingerprintMap.get(id) ?? transparentFingerprint(width, height))) {\n\t\t\t\t\tconst lastSentAt = lastSentAtMap.get(id);\n\t\t\t\t\tif (!(maskRegions !== void 0 && lastSentAt !== void 0 && Date.now() - lastSentAt >= PROVIDER_KEYFRAME_INTERVAL_MS)) return worker.postMessage({ id });\n\t\t\t\t}\n\t\t\t\tconst blob = await reusableCanvas.convertToBlob(dataURLOptions);\n\t\t\t\tconst arrayBuffer = await blob.arrayBuffer();\n\t\t\t\tworker.postMessage({\n\t\t\t\t\tid,\n\t\t\t\t\ttype: blob.type,\n\t\t\t\t\tbase64: encode(arrayBuffer),\n\t\t\t\t\tdisplayWidth,\n\t\t\t\t\tdisplayHeight\n\t\t\t\t});\n\t\t\t\tlastFingerprintMap.set(id, fingerprint);\n\t\t\t\tlastSentAtMap.set(id, Date.now());\n\t\t\t} catch {\n\t\t\t\tworker.postMessage({ id });\n\t\t\t}\n\t\t} else {\n\t\t\te.data.bitmap.close();\n\t\t\treturn worker.postMessage({ id: e.data.id });\n\t\t}\n\t};\n\t//#endregion\n})();\n',
        Oe = "undefined" != typeof self && self.Blob && new Blob(["(self.URL || self.webkitURL).revokeObjectURL(self.location.href);", se], {
          type: "text/javascript;charset=utf-8"
        });

      function te(ii) {
        let ui;
        try {
          if (ui = Oe && (self.URL || self.webkitURL).createObjectURL(Oe), !ui) throw "";
          const Ui = new Worker(ui, {
            name: null == ii ? void 0 : ii.name
          });
          return Ui.addEventListener("error", (() => {
            (self.URL || self.webkitURL).revokeObjectURL(ui)
          })), Ui
        } catch (ui) {
          return new Worker("data:text/javascript;charset=utf-8," + encodeURIComponent(se), {
            name: null == ii ? void 0 : ii.name
          })
        }
      }
      var Te = "A page CSP that omits blob: from worker-src or script-src blocks it";

      function qe(ii) {
        for (var ui = arguments.length, Ui = new Array(ui > 1 ? ui - 1 : 0), ei = 1; ei < ui; ei++) Ui[ei - 1] = arguments[ei];
        console.warn(`[replay] canvas capture: ${ii}`, ...Ui)
      }
      var he, ge, re, ke = class {
          onFullSnapshot() {
            var ii;
            null === (ii = this.resetFrameDedup) || void 0 === ii || ii.call(this)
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
          constructor(ii) {
            mu(this, "pendingCanvasMutations", new Map), mu(this, "rafStamps", {
              latestId: 0,
              invokeId: null
            }), mu(this, "mirror", void 0), mu(this, "mutationCb", void 0), mu(this, "resetObservers", void 0), mu(this, "frozen", !1), mu(this, "locked", !1), mu(this, "rafIdTimestamp", null), mu(this, "rafIdFlush", null), mu(this, "refCount", 0), mu(this, "torndown", !1), mu(this, "resetFrameDedup", null), mu(this, "processMutation", ((ii, ui) => {
              (this.rafStamps.invokeId && this.rafStamps.latestId !== this.rafStamps.invokeId || !this.rafStamps.invokeId) && (this.rafStamps.invokeId = this.rafStamps.latestId), this.pendingCanvasMutations.has(ii) || this.pendingCanvasMutations.set(ii, []), this.pendingCanvasMutations.get(ii).push(ui)
            }));
            const {
              sampling: ui = "all",
              win: Ui,
              blockClass: ei,
              blockSelector: Ri,
              recordCanvas: Wi,
              dataURLOptions: mi,
              resolutionScale: li,
              canvasMasking: Gi
            } = ii;
            this.mutationCb = ii.mutationCb, this.mirror = ii.mirror, Wi && "all" === ui && this.initCanvasMutationObserver(Ui, ei, Ri, mi), Wi && "number" == typeof ui && this.initCanvasFPSObserver(ui, Ui, ei, Ri, {
              dataURLOptions: mi,
              resolutionScale: li,
              canvasMasking: Gi
            })
          }
          initCanvasFPSObserver(ii, ui, Ui, ei, Ri) {
            var mi = this;
            if (!("OffscreenCanvas" in ui)) return void qe("disabled because this browser does not support OffscreenCanvas");
            const li = "number" == typeof Ri.resolutionScale && Number.isFinite(Ri.resolutionScale) ? Math.min(1, Math.max(.1, Ri.resolutionScale)) : 1,
              Gi = Ye(ui, Ui, ei, !0),
              Ii = new Map;
            let vi;
            try {
              vi = new te
            } catch (ii) {
              return qe(`disabled because the encode worker did not start. ${Te}`, ii), void Gi()
            }
            let Pi = !1;
            vi.onerror = ii => {
              var ui;
              Pi = !0, qe(`stopped because the encode worker failed. ${Te}`, ii), cancelAnimationFrame(Qi), null === (ui = vi.terminate) || void 0 === ui || ui.call(vi), this.resetFrameDedup = null
            }, this.resetFrameDedup = () => {
              vi.postMessage({
                resetFrameDedup: !0
              })
            }, vi.onmessage = ii => {
              const {
                id: ui
              } = ii.data;
              if (Ii.set(ui, !1), !("base64" in ii.data)) return;
              const {
                base64: Ui,
                type: ei,
                displayWidth: Ri,
                displayHeight: Wi
              } = ii.data;
              this.mutationCb({
                id: ui,
                type: Si["2D"],
                commands: [{
                  property: "clearRect",
                  args: [0, 0, Ri, Wi]
                }, {
                  property: "drawImage",
                  args: [{
                    rr_type: "ImageBitmap",
                    args: [{
                      rr_type: "Blob",
                      data: [{
                        rr_type: "ArrayBuffer",
                        base64: Ui
                      }],
                      type: ei
                    }]
                  }, 0, 0, Ri, Wi]
                }],
                displayWidth: Ri,
                displayHeight: Wi
              })
            };
            let Di = !1,
              Zi = !1;
            const Xi = 1e3 / ii;
            let Qi, zi = 0;
            const Yi = ii => {
              var Gi;
              Pi || (zi && Xi > ii - zi || (zi = ii, (() => {
                const ii = [],
                  Ri = ui => {
                    try {
                      ui.querySelectorAll("canvas").forEach((ui => {
                        sU(ui, Ui, ei, !0) || ii.push(ui)
                      })), ui.querySelectorAll("*").forEach((ii => {
                        ii.shadowRoot && Ri(ii.shadowRoot)
                      }))
                    } catch (ii) {}
                  };
                return Ri(ui.document), ii
              })().forEach((Gi = Wi((function*(ii) {
                const ui = mi.mirror.getId(ii);
                if (-1 !== ui && !Ii.get(ui) && 0 !== ii.width && 0 !== ii.height) {
                  Ii.set(ui, !0);
                  try {
                    if (["webgl", "webgl2"].includes(ii.__context)) {
                      var Ui, ei;
                      const Ri = ii.getContext(ii.__context);
                      if (null == Ri || null === (Ui = Ri.isContextLost) || void 0 === Ui ? void 0 : Ui.call(Ri)) return void Ii.set(ui, !1);
                      !1 === (null == Ri || null === (ei = Ri.getContextAttributes()) || void 0 === ei ? void 0 : ei.preserveDrawingBuffer) && Ri.clear(Ri.COLOR_BUFFER_BIT)
                    }
                    const Wi = ii.clientWidth || ii.width,
                      mi = ii.clientHeight || ii.height,
                      Gi = Math.max(1, Math.round(Wi * li)),
                      Si = Math.max(1, Math.round(mi * li)),
                      Pi = function(ii, ui, Ui, ei, Ri, Wi) {
                        if (!ii || "function" != typeof ii.regionsFn) return;
                        let mi;
                        try {
                          mi = ii.regionsFn(ui)
                        } catch (ii) {
                          return Re
                        }
                        if (void 0 === mi) return;
                        if (!Array.isArray(mi) || !mi.every(We)) return Re;
                        const li = Ui / Ri,
                          Gi = ei / Wi;
                        return mi.filter((ii => ii.width > 0 && ii.height > 0)).map((ii => {
                          const ui = Math.floor(ii.x * li),
                            Ui = Math.floor(ii.y * Gi);
                          return {
                            x: ui,
                            y: Ui,
                            width: Math.ceil((ii.x + ii.width) * li) - ui,
                            height: Math.ceil((ii.y + ii.height) * Gi) - Ui
                          }
                        }))
                      }(Ri.canvasMasking, ii, Gi, Si, Wi, mi);
                    if ("skip-frame" === Pi) return Di || (Di = !0, qe("dropped a frame because the mask provider did not return valid regions. A provider that always fails records no canvas frames at all")), void Ii.set(ui, !1);
                    const Zi = yield createImageBitmap(ii, 1 > li ? {
                      resizeWidth: Gi,
                      resizeHeight: Si,
                      resizeQuality: "medium"
                    } : {
                      resizeWidth: Gi,
                      resizeHeight: Si
                    });
                    vi.postMessage({
                      id: ui,
                      bitmap: Zi,
                      width: Gi,
                      height: Si,
                      displayWidth: Wi,
                      displayHeight: mi,
                      dataURLOptions: Ri.dataURLOptions,
                      maskRegions: Pi
                    }, [Zi])
                  } catch (ii) {
                    Zi || (Zi = !0, qe("dropped a frame because the snapshot failed. A canvas that fails every frame records no canvas frames at all", ii)), Ii.set(ui, !1)
                  }
                }
              })), function(ii) {
                return Gi.apply(this, arguments)
              }))), Qi = requestAnimationFrame(Yi))
            };
            Qi = requestAnimationFrame(Yi), this.resetObservers = () => {
              var ii;
              Gi(), cancelAnimationFrame(Qi), null === (ii = vi.terminate) || void 0 === ii || ii.call(vi), this.resetFrameDedup = null
            }
          }
          initCanvasMutationObserver(ii, ui, Ui, ei) {
            this.startRAFTimestamping(), this.startPendingCanvasMutationFlusher();
            const Ri = Ye(ii, ui, Ui, !1),
              Wi = function(ii, ui, Ui, ei, Ri) {
                const Wi = [],
                  mi = Object.getOwnPropertyNames(ui.CanvasRenderingContext2D.prototype);
                for (const li of mi) try {
                  if ("function" != typeof ui.CanvasRenderingContext2D.prototype[li]) continue;
                  const mi = ri(ui.CanvasRenderingContext2D.prototype, li, (function(Wi) {
                    return function() {
                      for (var mi = arguments.length, Gi = new Array(mi), Ii = 0; Ii < mi; Ii++) Gi[Ii] = arguments[Ii];
                      return sU(this.canvas, Ui, ei, !0) || setTimeout((() => {
                        let Ui;
                        try {
                          Ui = Ze(Gi, ui, this, Ri)
                        } catch (ii) {
                          return
                        }
                        ii(this.canvas, {
                          type: Si["2D"],
                          property: li,
                          args: Ui
                        })
                      }), 0), Wi.apply(this, Gi)
                    }
                  }));
                  Wi.push(mi)
                } catch (Ri) {
                  const mi = ZU(ui.CanvasRenderingContext2D.prototype, li, {
                    set(ui) {
                      sU(this.canvas, Ui, ei, !0) || ii(this.canvas, {
                        type: Si["2D"],
                        property: li,
                        args: [ui],
                        setter: !0
                      })
                    }
                  });
                  Wi.push(mi)
                }
                return () => {
                  Wi.forEach((ii => ii()))
                }
              }(this.processMutation.bind(this), ii, ui, Ui, ei),
              mi = function(ii, ui, Ui, ei, Ri) {
                const Wi = [];
                return void 0 !== ui.WebGLRenderingContext && Wi.push(...de(ui.WebGLRenderingContext.prototype, Si.WebGL, ii, Ui, ei, ui, Ri)), void 0 !== ui.WebGL2RenderingContext && Wi.push(...de(ui.WebGL2RenderingContext.prototype, Si.WebGL2, ii, Ui, ei, ui, Ri)), () => {
                  Wi.forEach((ii => ii()))
                }
              }(this.processMutation.bind(this), ii, ui, Ui, ei);
            this.resetObservers = () => {
              Ri(), Wi(), mi()
            }
          }
          startPendingCanvasMutationFlusher() {
            this.rafIdFlush = requestAnimationFrame((() => this.flushPendingCanvasMutations()))
          }
          startRAFTimestamping() {
            const ii = ui => {
              this.rafStamps.latestId = ui, this.rafIdTimestamp = requestAnimationFrame(ii)
            };
            this.rafIdTimestamp = requestAnimationFrame(ii)
          }
          flushPendingCanvasMutations() {
            this.pendingCanvasMutations.forEach(((ii, ui) => {
              const Ui = this.mirror.getId(ui);
              this.flushPendingCanvasMutationFor(ui, Ui)
            })), this.rafIdFlush = requestAnimationFrame((() => this.flushPendingCanvasMutations()))
          }
          flushPendingCanvasMutationFor(ii, ui) {
            if (this.frozen || this.locked) return;
            const Ui = this.pendingCanvasMutations.get(ii);
            if (!Ui || -1 === ui) return;
            const ei = Ui.map((ii => function(ii, ui) {
                if (null == ii) return {};
                var Ui, ei, Ri = function(ii, ui) {
                  if (null == ii) return {};
                  var Ui = {};
                  for (var ei in ii)
                    if ({}.hasOwnProperty.call(ii, ei)) {
                      if (ui.includes(ei)) continue;
                      Ui[ei] = ii[ei]
                    } return Ui
                }(ii, ui);
                if (Object.getOwnPropertySymbols) {
                  var Wi = Object.getOwnPropertySymbols(ii);
                  for (ei = 0; Wi.length > ei; ei++) ui.includes(Ui = Wi[ei]) || {}.propertyIsEnumerable.call(ii, Ui) && (Ri[Ui] = ii[Ui])
                }
                return Ri
              }(ii, mi))),
              {
                type: Ri
              } = Ui[0];
            this.mutationCb({
              id: ui,
              type: Ri,
              commands: ei
            }), this.pendingCanvasMutations.delete(ii)
          }
        },
        je = class {
          constructor(ii) {
            var ui;
            mu(this, "trackedLinkElements", new WeakSet), mu(this, "pendingDeferredSheets", new Set), mu(this, "mutationCb", void 0), mu(this, "adoptedStyleSheetCb", void 0), mu(this, "maskAllElementAttributes", void 0), mu(this, "maskAttributeFn", void 0), mu(this, "styleMirror", new rU), this.mutationCb = ii.mutationCb, this.adoptedStyleSheetCb = ii.adoptedStyleSheetCb, this.maskAllElementAttributes = null !== (ui = ii.maskAllElementAttributes) && void 0 !== ui && ui, this.maskAttributeFn = ii.maskAttributeFn
          }
          attachLinkElement(ii, ui) {
            "_cssText" in ui.attributes && this.mutationCb({
              adds: [],
              removes: [],
              texts: [],
              attributes: [{
                id: ui.id,
                attributes: ui.attributes
              }]
            }), this.trackLinkElement(ii)
          }
          beginDeferredLinkInlining(ii, ui) {
            if (-1 === ui || !ii.isConnected) return null;
            let Ui = null,
              ei = null;
            try {
              ei = ii.sheet, ei && (Ui = function(ii) {
                const ui = [];
                let Ui = !1,
                  ei = null;
                const Ri = new Map;

                function Wi(ii) {
                  const Ri = ui.pop();
                  if ("group" === Ri.kind) {
                    if (null === ii) {
                      for (; ui.length > 0 && "group" === ui[ui.length - 1].kind;) ui.pop();
                      return void Wi(null)
                    }
                    const Ui = ui[ui.length - 1];
                    return Ui.parts.push(ii), void(Ui.index += 1)
                  }
                  if (!Ri.importRule) return Ui = !0, void(ei = ii);
                  mi(ui[ui.length - 1], Ri.importRule, ii)
                }

                function mi(ii, ui, Ui) {
                  try {
                    let Ri;
                    try {
                      Ri = Ui || Su(ui)
                    } catch (ii) {
                      Ri = ui.cssText
                    }
                    try {
                      var ei;
                      Ri && (null === (ei = ui.styleSheet) || void 0 === ei ? void 0 : ei.href) && (Ri = Vu(Ri, ui.styleSheet.href))
                    } catch (ii) {}
                    Ri && ii.parts.push(Ri), ii.index += 1
                  } catch (ii) {
                    Wi(null)
                  }
                }

                function li(ii) {
                  const Ui = ii.rules[ii.index];
                  if ("sheet" === ii.kind && Qu(Ui)) {
                    const ei = Ri.get(Ui);
                    return null === ei ? (ii.parts.push(Ui.cssText), void(ii.index += 1)) : ei ? void ui.push({
                      kind: "sheet",
                      sheet: ei.sheet,
                      rules: ei.rules,
                      sheetHref: ei.sheetHref,
                      index: 0,
                      parts: [],
                      importRule: Ui
                    }) : void mi(ii, Ui, null)
                  }
                  if (function(ii, Ui) {
                      try {
                        const ei = function(ii) {
                          const ui = ii;
                          if (!ui.cssRules || 0 === ui.cssRules.length) return null;
                          if (ui.media && "string" == typeof ui.media.mediaText) return `@media ${ui.media.mediaText} {`;
                          if (zu(ii)) {
                            if ("number" == typeof ui.type && 1 !== ui.type) return null;
                            const Ui = ui.style ? ui.style.cssText : "";
                            return `${ii.selectorText} {${Ui?" "+Ui:""}`
                          }
                          if ("containerName" in ui) return "string" != typeof ui.containerQuery || ui.containerName && !Yu.test(ui.containerName) ? null : `@container ${ui.containerName?`${ui.containerName} `:""}${ui.containerQuery} {`;
                          if ("string" == typeof ui.conditionText) {
                            let ei = "";
                            try {
                              var Ui;
                              ei = (null === (Ui = ii.constructor) || void 0 === Ui ? void 0 : Ui.name) || ""
                            } catch (ii) {
                              return null
                            }
                            return "" === ei || "Object" === ei || "CSSSupportsRule" === ei ? `@supports ${ui.conditionText} {` : null
                          }
                          return "string" == typeof ui.name ? "keyText" in ui.cssRules[0] ? Yu.test(ui.name) ? `@keyframes ${ui.name} {` : null : "" === ui.name ? "@layer {" : du.test(ui.name) ? `@layer ${ui.name} {` : null : null
                        }(ii);
                        if (null === ei) return !1;
                        const Ri = Ui.sheetHref;
                        return ui.push({
                          kind: "group",
                          rules: Array.from(ii.cssRules),
                          sheetHref: Ri,
                          index: 0,
                          parts: [],
                          prelude: Ri ? Vu(ei, Ri) : ei,
                          fixColons: "sheet" === Ui.kind && zu(ii) && ii.selectorText.includes(":")
                        }), !0
                      } catch (ii) {
                        return !1
                      }
                    }(Ui, ii)) return;
                  let ei = Ui.cssText;
                  "sheet" === ii.kind && zu(Ui) && Ui.selectorText.includes(":") && (ei = Xu(ei)), ii.parts.push(ii.sheetHref ? Vu(ei, ii.sheetHref) : ei), ii.index += 1
                }
                return function(ii) {
                  try {
                    const Ui = ii.rules || ii.cssRules;
                    if (!Ui) return !1;
                    Li(Ui);
                    let ei = ii.href;
                    !ei && ii.ownerNode && (ei = ii.ownerNode.baseURI);
                    const Wi = Array.from(Ui);
                    return ui.push({
                        kind: "sheet",
                        sheet: ii,
                        rules: Wi,
                        sheetHref: ei,
                        index: 0,
                        parts: [],
                        importRule: null
                      }),
                      function(ii, ui) {
                        const Ui = [{
                          sheet: ui,
                          rules: ii,
                          index: 0
                        }];
                        for (; Ui.length > 0;) {
                          const ui = Ui[Ui.length - 1];
                          if (ui.index >= ui.rules.length) {
                            Ui.pop();
                            continue
                          }
                          const ei = ui.rules[ui.index];
                          if (ui.index += 1, !Qu(ei) || Ri.has(ei)) continue;
                          let Wi = null;
                          try {
                            Wi = ei.styleSheet
                          } catch (ii) {
                            Ri.set(ei, null);
                            continue
                          }
                          if (Wi && !Ui.some((ii => ii.sheet === Wi))) try {
                            const ii = Wi.rules || Wi.cssRules;
                            if (!ii) continue;
                            Li(ii);
                            let ui = Wi.href;
                            !ui && Wi.ownerNode && (ui = Wi.ownerNode.baseURI);
                            const mi = Array.from(ii);
                            Ri.set(ei, {
                              sheet: Wi,
                              rules: mi,
                              sheetHref: ui
                            }), Ui.push({
                              sheet: Wi,
                              rules: mi,
                              index: 0
                            })
                          } catch (ii) {}
                        }
                      }(Wi, ii), !0
                  } catch (ii) {
                    return !1
                  }
                }(ii) || (Ui = !0), {
                  advance(ii) {
                    if (Ui) return !0;
                    const Ri = ji();
                    let mi = ii > 0 ? ii : 1;
                    try {
                      for (; !Ui && mi > 0;) {
                        const Ui = ui[ui.length - 1];
                        if (Ui.index >= Ui.rules.length) {
                          let ui = null;
                          try {
                            if ("group" === Ui.kind) {
                              const ii = Ui.prelude + Ui.parts.join("") + "}";
                              ui = Ui.fixColons ? Xu(ii) : ii
                            } else ui = vu(Ui.parts.join(""))
                          } catch (ii) {}
                          Wi(ui)
                        } else {
                          mi -= 1;
                          try {
                            li(Ui)
                          } catch (ii) {
                            Wi(null)
                          }
                        }
                      }
                    } catch (ii) {
                      Ui = !0, ei = null
                    } finally {
                      iu(ji() - Ri)
                    }
                    return Ui
                  },
                  text: () => Ui ? ei : null,
                  remainingRules() {
                    if (Ui) return 0;
                    let ii = 0;
                    for (const Ui of ui) ii += Ui.rules.length - Ui.index;
                    return ii
                  }
                }
              }(ei))
            } catch (ii) {}
            if (!Ui || !ei) return eu(), null;
            const Ri = Ui;
            let Wi = !1;
            const mi = {
              sheet: ei,
              invalidate() {
                Wi = !0
              }
            };
            this.pendingDeferredSheets.add(mi);
            let li = !1;
            return {
              advance: Ui => {
                if (li) return !0;
                const Gi = ji(),
                  Ii = Ei();
                let vi = !0;
                try {
                  if (Wi) return li = !0, eu(), !0;
                  if (!Ri.advance(Ui)) return vi = !1, !1;
                  li = !0;
                  const mi = Ri.text();
                  if (!ii.isConnected) return !0;
                  let Gi = null;
                  try {
                    Gi = ii.sheet
                  } catch (ii) {}
                  return Gi !== ei ? (eu(), !0) : mi ? (this.emitCssTextMutation(ii, ui, mi), !0) : (eu(), !0)
                } finally {
                  vi && this.pendingDeferredSheets.delete(mi), fi(Si = ji() - Gi, null != (Pi = Ii) ? Pi : ni) || (bi.totalMs += Si, Si > bi.slowestSliceMs && (bi.slowestSliceMs = Si))
                }
                var Si, Pi
              },
              remainingRules: () => Ri.remainingRules(),
              discard: () => {
                this.pendingDeferredSheets.delete(mi)
              }
            }
          }
          onCssomSheetMutation(ii) {
            if (ii && 0 !== this.pendingDeferredSheets.size)
              for (const ui of this.pendingDeferredSheets) ui.sheet === ii && (this.pendingDeferredSheets.delete(ui), ui.invalidate())
          }
          inlineDeferredLinkElement(ii, ui) {
            var Ui;
            null === (Ui = this.beginDeferredLinkInlining(ii, ui)) || void 0 === Ui || Ui.advance(1 / 0)
          }
          emitCssTextMutation(ii, ui, Ui) {
            this.mutationCb({
              adds: [],
              removes: [],
              texts: [],
              attributes: [{
                id: ui,
                attributes: {
                  _cssText: qu({
                    element: ii,
                    name: "_cssText",
                    value: Ui,
                    maskAllElementAttributes: this.maskAllElementAttributes,
                    maskAttributeFn: this.maskAttributeFn
                  })
                }
              }]
            })
          }
          trackLinkElement(ii) {
            this.trackedLinkElements.has(ii) || (this.trackedLinkElements.add(ii), this.trackStylesheetInLinkElement(ii))
          }
          adoptStyleSheets(ii, ui) {
            if (0 === ii.length) return;
            const Ui = {
                id: ui,
                styleIds: []
              },
              ei = [];
            for (const Ri of ii) {
              let ii;
              if (this.styleMirror.has(Ri)) ii = this.styleMirror.getId(Ri);
              else {
                const ui = this.styleMirror.add(Ri);
                ii = ui;
                const Ui = ji();
                try {
                  Ci((() => {
                    try {
                      const ii = Ri.rules || Ri.cssRules;
                      ii && Li(ii)
                    } catch (ii) {}
                    ei.push({
                      styleId: ui,
                      rules: Array.from(Ri.rules || CSSRule, ((ii, ui) => ({
                        rule: Zu(ii, Ri.href),
                        index: ui
                      })))
                    })
                  }))
                } finally {
                  iu(ji() - Ui)
                }
              }
              Ui.styleIds.push(ii)
            }
            ei.length > 0 && (Ui.styles = ei), this.adoptedStyleSheetCb(Ui)
          }
          reset() {
            this.styleMirror.reset(), this.trackedLinkElements = new WeakSet, this.pendingDeferredSheets.clear(), Cu.forEach((ii => ii.abort())), Cu.clear()
          }
          trackStylesheetInLinkElement(ii) {}
        },
        ne = class {
          constructor() {
            mu(this, "nodeMap", new WeakMap), mu(this, "active", !1)
          }
          inOtherBuffer(ii, ui) {
            const Ui = this.nodeMap.get(ii);
            return Ui && Array.from(Ui).some((ii => ii !== ui))
          }
          add(ii, ui) {
            this.active || (this.active = !0, requestAnimationFrame((() => {
              this.nodeMap = new WeakMap, this.active = !1
            }))), this.nodeMap.set(ii, (this.nodeMap.get(ii) || new Set).add(ui))
          }
          destroy() {}
        },
        Ve = !1;
      try {
        if (2 !== Array.from([1], (ii => 2 * ii))[0]) {
          var He;
          const ii = document.createElement("iframe");
          document.body.appendChild(ii), Array.from = (null === (He = ii.contentWindow) || void 0 === He ? void 0 : He.Array.from) || Array.from, document.body.removeChild(ii)
        }
      } catch (ii) {
        console.debug("Unable to override Array.from", ii)
      }
      var Ee = new su,
        fe = new Set([Gi.Mutation, Gi.MediaInteraction, Gi.StyleSheetRule, Gi.CanvasMutation, Gi.Font, Gi.Log, Gi.StyleDeclaration, Gi.AdoptedStyleSheet]);

      function Ne(ii) {
        const ui = window;
        if ("function" == typeof ui.requestIdleCallback) {
          const Ui = ui.requestIdleCallback(ii, {
            timeout: 2e3
          });
          return {
            cancel() {
              var ii;
              return null === (ii = ui.cancelIdleCallback) || void 0 === ii ? void 0 : ii.call(ui, Ui)
            }
          }
        }
        const Ui = setTimeout(ii, 250);
        return {
          cancel: () => clearTimeout(Ui)
        }
      }

      function ye() {
        let ii, ui = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          Ui = !1,
          Ri = !1;
        const {
          emit: Wi,
          checkoutEveryNms: mi,
          checkoutEveryNth: Ii,
          blockClass: vi = "rr-block",
          blockSelector: Si = null,
          ignoreClass: Pi = "rr-ignore",
          ignoreSelector: Di = null,
          maskTextClass: Zi = "rr-mask",
          maskTextSelector: Xi = null,
          inlineStylesheet: Qi = !0,
          inlineStylesheetBudgetRules: zi,
          maskAllInputs: Yi,
          maskInputOptions: di,
          slimDOMOptions: si,
          maskInputFn: Oi,
          maskTextFn: ti,
          maskAllElementAttributes: Ti = !1,
          maskAttributeFn: qi,
          hooks: gi,
          packFn: ri,
          sampling: ji = {},
          dataURLOptions: ni = {},
          canvasResolutionScale: Vi,
          canvasMasking: Ei,
          mousemoveWait: fi,
          recordDOM: Ni = !0,
          recordCanvas: yi = !1,
          recordCrossOriginIframes: Ki = !1,
          recordAfter: ci = ("DOMContentLoaded" === ui.recordAfter ? ui.recordAfter : "load"),
          userTriggeredOnInput: oi = !1,
          collectFonts: Fi = !1,
          inlineImages: xi = !1,
          plugins: ai,
          keepIframeSrcFn: Ai = () => !1,
          ignoreCSSAttributes: Mi = new Set([]),
          attributeFilter: bi,
          errorHandler: Bi
        } = ui;
        ! function(ii) {
          VU = ii
        }(Bi);
        const Li = ei({
            type: "image/webp",
            quality: .4,
            maxBase64ImageLength: 1048576
          }, ni),
          Ci = !Ki || window.parent === window;
        let iu = !1;
        if (!Ci) try {
          window.parent.document && (iu = !1)
        } catch (ui) {
          iu = !0
        }
        if (Ci && !Wi) throw new Error("emit function is required");
        if (!Ci && !iu) return () => {};
        void 0 !== fi && void 0 === ji.mousemove && (ji.mousemove = fi), Ee.reset();
        const uu = !0 === Yi ? {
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
          } : void 0 !== di ? di : {
            password: !0
          },
          eu = WU(void 0 !== si && si);
        let Wu;
        ! function() {
          let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
          "NodeList" in ii && !ii.NodeList.prototype.forEach && (ii.NodeList.prototype.forEach = [].forEach), "DOMTokenList" in ii && !ii.DOMTokenList.prototype.forEach && (ii.DOMTokenList.prototype.forEach = [].forEach)
        }();
        let mu = 0;
        const lu = new Map;
        let Gu, Iu;
        const vu = ii => {
          for (const ui of ai || []) ui.eventProcessor && (ii = ui.eventProcessor(ii));
          return ri && !iu && (ii = ri(ii)), ii
        };
        he = (ii, ui) => {
          var Ui;
          const ei = ii;
          if (ei.timestamp = XU(), !(null === (Ui = oU[0]) || void 0 === Ui ? void 0 : Ui.isFrozen()) || ei.type === li.FullSnapshot || ei.type === li.IncrementalSnapshot && fe.has(ei.data.source) || oU.forEach((ii => ii.unfreeze())), Ci) null == Wi || Wi(vu(ei), ui);
          else if (iu) {
            const ii = {
              type: "rrweb",
              event: vu(ei),
              origin: window.location.origin,
              isCheckout: ui
            };
            window.parent.postMessage(ii, "*")
          }
          if (ei.type === li.FullSnapshot) Wu = ei, mu = 0;
          else if (ei.type === li.IncrementalSnapshot) {
            if (ei.data.source === Gi.Mutation && ei.data.isAttachIframe) return;
            mu++, (Ii && mu >= Ii || mi && ei.timestamp - Wu.timestamp > mi) && ge(!0)
          }
        };
        const Su = ii => {
            if (ii.removes && ii.removes.length > 0) {
              const ui = ii.adds.length > 0 ? new Set(ii.adds.map((ii => ii.node.id))) : null,
                Ui = new Set;
              if (ii.adds.length > 0)
                for (const ei of ii.adds) {
                  const ii = Ee.getNode(ei.node.id);
                  ii && "IFRAME" === ii.nodeName && Ui.add(ii)
                }
              ii.removes.forEach((ii => {
                let {
                  id: ei
                } = ii;
                if (ui && ui.has(ei)) return;
                const Ri = Xu.getIframeElementById(ei);
                Ri && Ui.has(Ri) ? Xu.forgetIframeId(ei) : (null == Gu || Gu(ei), Xu.removeIframeById(ei))
              })), null == Iu || Iu(), Xu.cleanupDetachedIframes()
            }
            he({
              type: li.IncrementalSnapshot,
              data: ei({
                source: Gi.Mutation
              }, ii)
            })
          },
          Pu = ii => he({
            type: li.IncrementalSnapshot,
            data: ei({
              source: Gi.Scroll
            }, ii)
          }),
          Du = ii => he({
            type: li.IncrementalSnapshot,
            data: ei({
              source: Gi.CanvasMutation
            }, ii)
          }),
          Zu = new je({
            mutationCb: Su,
            adoptedStyleSheetCb: ii => he({
              type: li.IncrementalSnapshot,
              data: ei({
                source: Gi.AdoptedStyleSheet
              }, ii)
            }),
            maskAllElementAttributes: Ti,
            maskAttributeFn: qi
          }),
          Xu = new Ue({
            mirror: Ee,
            mutationCb: Su,
            stylesheetManager: Zu,
            recordCrossOriginIframes: Ki,
            wrappedEmit: he
          });
        for (const ei of ai || []) ei.getMirror && ei.getMirror({
          nodeMirror: Ee,
          crossOriginIframeMirror: Xu.crossOriginIframeMirror,
          crossOriginIframeStyleMirror: Xu.crossOriginIframeStyleMirror
        });
        const Qu = new ne,
          zu = null == Ei ? void 0 : Ei.configured;
        re = new ke({
          recordCanvas: yi,
          mutationCb: Du,
          win: window,
          blockClass: vi,
          blockSelector: Si,
          mirror: Ee,
          sampling: ji.canvas,
          dataURLOptions: Li,
          resolutionScale: Vi,
          canvasMasking: Ei
        });
        const Yu = new ee({
          mutationCb: Su,
          scrollCb: Pu,
          bypassOptions: {
            blockClass: vi,
            blockSelector: Si,
            maskTextClass: Zi,
            maskTextSelector: Xi,
            inlineStylesheet: Qi,
            maskInputOptions: uu,
            dataURLOptions: Li,
            maskTextFn: ti,
            maskInputFn: Oi,
            maskAllElementAttributes: Ti,
            maskAttributeFn: qi,
            recordCanvas: yi,
            canvasMaskingConfigured: zu,
            inlineImages: xi,
            sampling: ji,
            slimDOMOptions: eu,
            iframeManager: Xu,
            stylesheetManager: Zu,
            canvasManager: re,
            keepIframeSrcFn: Ai,
            processedNodeManager: Qu,
            attributeFilter: bi
          },
          mirror: Ee
        });
        ge = function() {
          let ui = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          if (Ni) {
            Ji(zi);
            try {
              if (he({
                  type: li.Meta,
                  data: {
                    href: window.location.href,
                    width: YU(),
                    height: zU()
                  }
                }, ui), Ui) return;
              null == ii || ii.cancel(), ii = void 0, Zu.reset(), Yu.init(), oU.forEach((ii => ii.lock()));
              let ei = null,
                Ri = [];
              try {
                ei = function(ii, ui) {
                  const {
                    mirror: Ui = new su,
                    blockClass: ei = "rr-block",
                    blockSelector: Ri = null,
                    maskTextClass: Wi = "rr-mask",
                    maskTextSelector: mi = null,
                    inlineStylesheet: li = !0,
                    inlineImages: Gi = !1,
                    recordCanvas: Ii = !1,
                    canvasMaskingConfigured: vi,
                    maskAllInputs: Si = !1,
                    maskTextFn: Pi,
                    maskInputFn: Di,
                    maskAllElementAttributes: Zi = !1,
                    maskAttributeFn: Xi,
                    slimDOM: Qi = !1,
                    dataURLOptions: zi,
                    preserveWhiteSpace: Yi,
                    onSerialize: di,
                    onIframeLoad: si,
                    iframeLoadTimeout: Oi,
                    onIframeListenerRegistered: ti,
                    onStylesheetLoad: Ti,
                    stylesheetLoadTimeout: qi,
                    keepIframeSrcFn: gi = () => !1,
                    maxDepth: ri,
                    inlineStylesheetBudgetRules: ki
                  } = ui || {}, ji = !0 === Si ? {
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
                  } : !1 === Si ? {
                    password: !0
                  } : Si, ni = WU(Qi);
                  Ji(ki);
                  try {
                    return RU(ii, {
                      doc: ii,
                      mirror: Ui,
                      blockClass: ei,
                      blockSelector: Ri,
                      maskTextClass: Wi,
                      maskTextSelector: mi,
                      skipChild: !1,
                      inlineStylesheet: li,
                      maskInputOptions: ji,
                      maskTextFn: Pi,
                      maskInputFn: Di,
                      maskAllElementAttributes: Zi,
                      maskAttributeFn: Xi,
                      slimDOMOptions: ni,
                      dataURLOptions: zi,
                      inlineImages: Gi,
                      recordCanvas: Ii,
                      canvasMaskingConfigured: vi,
                      preserveWhiteSpace: Yi,
                      onSerialize: di,
                      onIframeLoad: si,
                      iframeLoadTimeout: Oi,
                      onIframeListenerRegistered: ti,
                      onStylesheetLoad: Ti,
                      stylesheetLoadTimeout: qi,
                      keepIframeSrcFn: gi,
                      newlyAddedElement: !1,
                      maxDepth: ri
                    })
                  } finally {
                    wi()
                  }
                }(document, {
                  mirror: Ee,
                  blockClass: vi,
                  blockSelector: Si,
                  maskTextClass: Zi,
                  maskTextSelector: Xi,
                  inlineStylesheet: Qi,
                  maskAllInputs: uu,
                  inlineStylesheetBudgetRules: zi,
                  maskTextFn: ti,
                  maskInputFn: Oi,
                  maskAllElementAttributes: Ti,
                  maskAttributeFn: qi,
                  slimDOM: eu,
                  dataURLOptions: Li,
                  recordCanvas: yi,
                  canvasMaskingConfigured: zu,
                  inlineImages: xi,
                  onSerialize(ii) {
                    qU(ii, Ee) && Xu.addIframe(ii), hU(ii, Ee) && Zu.trackLinkElement(ii), gU(ii) && Yu.addShadowRoot(ki.shadowRoot(ii), document)
                  },
                  onIframeLoad(ii, ui) {
                    Xu.attachIframe(ii, ui), Yu.observeAttachShadow(ii)
                  },
                  onIframeListenerRegistered(ii, ui) {
                    Xu.registerLoadListenerDisposer(ii, ui)
                  },
                  onStylesheetLoad(ii, ui) {
                    Zu.attachLinkElement(ii, ui)
                  },
                  keepIframeSrcFn: Ai
                })
              } finally {
                Ri = Uu()
              }
              if (Ui) return;
              if (!ei) return console.warn("Failed to snapshot the document");
              if (he({
                  type: li.FullSnapshot,
                  data: {
                    node: ei,
                    initialOffset: QU(window)
                  }
                }, ui), Ui) return;
              if (oU.forEach((ii => ii.unlock())), re.onFullSnapshot(), Ri.length) {
                const ui = function(ii, ui, Ui) {
                  let ei = !1,
                    Ri = null,
                    Wi = 0,
                    mi = null;
                  const li = () => null !== mi || ii.length > Wi,
                    Gi = () => {
                      const Ui = ii[Wi];
                      ii[Wi] = null, Wi += 1, Ui && IU((() => {
                        mi = ui.beginDeferredLinkInlining(Ui, Ee.getId(Ui))
                      }))
                    },
                    Ii = () => {
                      if (!mi) return;
                      const ii = mi;
                      let ui = !0;
                      IU((() => {
                        ui = ii.advance(200)
                      })), ui && (mi = null)
                    },
                    vi = ii => {
                      if (Ri = null, ei) return;
                      let ui = 0;
                      do {
                        try {
                          mi || Gi(), Ii()
                        } catch (ii) {
                          null == mi || mi.discard(), mi = null, Ru(1)
                        }
                        ui += 1
                      } while (!ei && li() && (ii ? !ii.didTimeout && ii.timeRemaining() > 5 : 10 > ui));
                      ei || (li() ? Ri = Ne(vi) : Ui())
                    };
                  return Ri = Ne(vi), {
                    cancel() {
                      ei = !0, null == mi || mi.discard(), mi = null, null == Ri || Ri.cancel(), Ri = null
                    },
                    flush() {
                      if (ei) return;
                      ei = !0, null == Ri || Ri.cancel(), Ri = null;
                      let ui = 0,
                        vi = 0;
                      for (; li() && 50 > ui;) {
                        mi || Gi();
                        const Ui = mi;
                        if (Ui)
                          if (Math.floor(Ui.remainingRules() / 200) + 1 > 50 - ui) Ui.discard(), mi = null, vi += 1;
                          else {
                            try {
                              Ii()
                            } catch (ii) {
                              null == mi || mi.discard(), mi = null, vi += 1
                            }
                            ui += 1
                          }
                      }
                      if (li() || vi > 0) {
                        let ui = vi + (null !== mi ? 1 : 0);
                        for (let Ui = Wi; ii.length > Ui; Ui++) null !== ii[Ui] && (ui += 1);
                        Ru(ui), null == mi || mi.discard(), mi = null
                      }
                      Ui()
                    }
                  }
                }(Ri, Zu, (() => {
                  ii === ui && (ii = void 0)
                }));
                ii = ui
              }
              Ki && Xu.reattachIframes(), document.adoptedStyleSheets && document.adoptedStyleSheets.length > 0 && Zu.adoptStyleSheets(document.adoptedStyleSheets, Ee.getId(document))
            } finally {
              wi()
            }
          }
        };
        try {
          const ui = [];
          ui.push(lU("pagehide", (() => {
            try {
              null == ii || ii.flush()
            } catch (ui) {}
            ii = void 0
          }), window));
          for (const ii of ["visibilitychange", "freeze", "resume"]) ui.push(lU(ii, Hi, document));
          Gu = ii => {
            const Ui = lu.get(ii);
            Ui && (Ui.forEach((ii => {
              IU(ii);
              const Ui = ui.indexOf(ii); - 1 !== Ui && ui.splice(Ui, 1)
            })), lu.delete(ii))
          }, Iu = () => {
            for (const [ui] of lu) {
              const Ui = Ee.getNode(ui);
              if (Ui) try {
                Ui.contentDocument && Ui.contentDocument.defaultView || null == Gu || Gu(ui)
              } catch (ii) {
                null == Gu || Gu(ui)
              } else null == Gu || Gu(ui)
            }
          };
          const Wi = ii => {
            var ui;
            return cU(LU)({
              mutationCb: Su,
              mousemoveCb: (ii, ui) => he({
                type: li.IncrementalSnapshot,
                data: {
                  source: ui,
                  positions: ii
                }
              }),
              mouseInteractionCb: ii => he({
                type: li.IncrementalSnapshot,
                data: ei({
                  source: Gi.MouseInteraction
                }, ii)
              }),
              scrollCb: Pu,
              viewportResizeCb: ii => he({
                type: li.IncrementalSnapshot,
                data: ei({
                  source: Gi.ViewportResize
                }, ii)
              }),
              inputCb: ii => he({
                type: li.IncrementalSnapshot,
                data: ei({
                  source: Gi.Input
                }, ii)
              }),
              mediaInteractionCb: ii => he({
                type: li.IncrementalSnapshot,
                data: ei({
                  source: Gi.MediaInteraction
                }, ii)
              }),
              styleSheetRuleCb: ii => he({
                type: li.IncrementalSnapshot,
                data: ei({
                  source: Gi.StyleSheetRule
                }, ii)
              }),
              styleDeclarationCb: ii => he({
                type: li.IncrementalSnapshot,
                data: ei({
                  source: Gi.StyleDeclaration
                }, ii)
              }),
              canvasMutationCb: Du,
              fontCb: ii => he({
                type: li.IncrementalSnapshot,
                data: ei({
                  source: Gi.Font
                }, ii)
              }),
              selectionCb(ii) {
                he({
                  type: li.IncrementalSnapshot,
                  data: ei({
                    source: Gi.Selection
                  }, ii)
                })
              },
              customElementCb(ii) {
                he({
                  type: li.IncrementalSnapshot,
                  data: ei({
                    source: Gi.CustomElement
                  }, ii)
                })
              },
              blockClass: vi,
              ignoreClass: Pi,
              ignoreSelector: Di,
              maskTextClass: Zi,
              maskTextSelector: Xi,
              maskInputOptions: uu,
              inlineStylesheet: Qi,
              sampling: ji,
              recordDOM: Ni,
              recordCanvas: yi,
              canvasMaskingConfigured: zu,
              inlineImages: xi,
              userTriggeredOnInput: oi,
              collectFonts: Fi,
              doc: ii,
              maskInputFn: Oi,
              maskTextFn: ti,
              maskAllElementAttributes: Ti,
              maskAttributeFn: qi,
              keepIframeSrcFn: Ai,
              blockSelector: Si,
              slimDOMOptions: eu,
              dataURLOptions: Li,
              mirror: Ee,
              iframeManager: Xu,
              stylesheetManager: Zu,
              shadowDomManager: Yu,
              processedNodeManager: Qu,
              canvasManager: re,
              ignoreCSSAttributes: Mi,
              attributeFilter: bi,
              plugins: (null == ai || null === (ui = ai.filter((ii => ii.observer))) || void 0 === ui ? void 0 : ui.map((ii => ({
                name: ii.name,
                observer: ii.observer,
                options: ii.options,
                callback: ui => he({
                  type: li.Plugin,
                  data: {
                    plugin: ii.name,
                    payload: ui
                  }
                })
              })))) || []
            }, gi)
          };
          Xu.addLoadListener((ii => {
            try {
              const Ui = Ee.getId(ii),
                ei = Wi(ii.contentDocument);
              if ("function" == typeof ei && (ui.push(ei), -1 !== Ui)) {
                let ii = lu.get(Ui);
                ii || (ii = new Set, lu.set(Ui, ii)), ii.add(ei)
              }
            } catch (ui) {
              console.warn(ui)
            }
          })), Xu.addPageHideListener((ii => {
            const ui = Ee.getId(ii);
            null == Gu || Gu(ui), AU(ii)
          }));
          let mi = -1;
          const Ii = ii => he({
              type: li.Custom,
              data: {
                tag: "rrweb/fullscreen",
                payload: ii
              }
            }),
            zi = () => {
              var ii, ui, Ui, ei;
              const Ri = document,
                Wi = null !== (ii = null !== (ui = null !== (Ui = null !== (ei = Ri.fullscreenElement) && void 0 !== ei ? ei : Ri.webkitFullscreenElement) && void 0 !== Ui ? Ui : Ri.mozFullScreenElement) && void 0 !== ui ? ui : Ri.msFullscreenElement) && void 0 !== ii ? ii : null,
                li = Wi ? Ee.getId(Wi) : -1;
              li !== mi && (-1 !== mi && Ii({
                id: mi,
                enter: !1
              }), mi = li, -1 !== li && Ii({
                id: li,
                enter: !0
              }))
            },
            Yi = () => {
              if (Ui || Ri) return;
              if (Ri = !0, ge(), Ui) return;
              const ii = Wi(document);
              Ui ? "function" == typeof ii && vU([ii]) : ("function" == typeof ii && ui.push(ii), ui.push(lU("fullscreenchange", zi)), ui.push(lU("webkitfullscreenchange", zi)), ui.push(lU("mozfullscreenchange", zi)), ui.push(lU("MSFullscreenChange", zi)), Ve = !0)
            };
          return ["interactive", "complete"].includes(document.readyState) ? Yi() : (ui.push(lU("DOMContentLoaded", (() => {
            he({
              type: li.DomContentLoaded,
              data: {}
            }), "DOMContentLoaded" === ci && setTimeout(Yi, 0)
          }))), ui.push(lU("load", (() => {
            he({
              type: li.Load,
              data: {}
            }), "load" === ci && Yi()
          }), window))), () => {
            Ui = !0;
            try {
              null == ii || ii.flush()
            } catch (ui) {}
            ii = void 0, vU(ui), Qu.destroy(), Xu.removeLoadListener(), Xu.destroy(), lu.clear(), Yu.reset(), Ee.reset(), Ve = !1, VU = void 0
          }
        } catch (ui) {
          console.warn(ui)
        }
      }
      ye.addCustomEvent = (ii, ui) => {
        if (!Ve) throw new Error("please add custom event after start recording");
        he({
          type: li.Custom,
          data: {
            tag: ii,
            payload: ui
          }
        })
      }, ye.freezePage = () => {
        oU.forEach((ii => ii.freeze()))
      }, ye.takeFullSnapshot = ii => {
        if (!Ve) throw new Error("please take full snapshot after start recording");
        ge(ii)
      }, ye.isRecording = () => Ve, ye.mirror = Ee, "Mobile".toLowerCase(), "Tablet".toLowerCase(), new RegExp("Xbox", "i"), new RegExp("Nintendo", "i"), new RegExp("PlayStation", "i"), new RegExp("Windows", "i"), Date, Date, new RegExp(/[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi.source, "i");
      var Ke = /[a-z][a-z0-9+.-]{0,63}:\/\//i;
      new RegExp(`^${Ke.source}`, "i"), new RegExp(Ke.source, "gi"), "0".repeat(32), "0".repeat(16);
      var ce = Object.create(null);

      function oe(ii) {
        return oe = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ii) {
          return typeof ii
        } : function(ii) {
          return ii && "function" == typeof Symbol && ii.constructor === Symbol && ii !== Symbol.prototype ? "symbol" : typeof ii
        }, oe(ii)
      }

      function Fe(ii, ui, Ui) {
        return (ui = function(ii) {
          var ui = function(ii) {
            if ("object" != oe(ii) || !ii) return ii;
            var ui = ii[Symbol.toPrimitive];
            if (void 0 !== ui) {
              var Ui = ui.call(ii, "string");
              if ("object" != oe(Ui)) return Ui;
              throw new TypeError("@@toPrimitive must return a primitive value.")
            }
            return String(ii)
          }(ii);
          return "symbol" == oe(ui) ? ui : ui + ""
        }(ui)) in ii ? Object.defineProperty(ii, ui, {
          value: Ui,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : ii[ui] = Ui, ii
      }
      ce.Node = Object.create(null), ce.ShadowRoot = Object.create(null), ce.MutationObserver = Object.create(null), ce.Element = Object.create(null);
      var xe = class {
          constructor(ii) {
            Fe(this, "fileName", void 0), Fe(this, "functionName", void 0), Fe(this, "lineNumber", void 0), Fe(this, "columnNumber", void 0), this.fileName = ii.fileName || "", this.functionName = ii.functionName || "", this.lineNumber = ii.lineNumber, this.columnNumber = ii.columnNumber
          }
          toString() {
            const ii = this.lineNumber || "",
              ui = this.columnNumber || "";
            return this.functionName ? `${this.functionName} (${this.fileName}:${ii}:${ui})` : `${this.fileName}:${ii}:${ui}`
          }
        },
        ae = /(^|@)\S+:\d+/,
        Ae = /^\s*at .*(\S+:\d+|\(native\))/m,
        Me = /^(eval@)?(\[native code])?$/,
        be = {
          parse(ii) {
            return ii ? void 0 !== ii.stacktrace || void 0 !== ii["opera#sourceloc"] ? this.parseOpera(ii) : ii.stack && ii.stack.match(Ae) ? this.parseV8OrIE(ii) : ii.stack ? this.parseFFOrSafari(ii) : [] : []
          },
          extractLocation(ii) {
            if (-1 === ii.indexOf(":")) return [ii];
            const ui = /(.+?)(?::(\d+))?(?::(\d+))?$/.exec(ii.replace(/[()]/g, ""));
            if (!ui) throw new Error(`Cannot parse given url: ${ii}`);
            return [ui[1], ui[2] || void 0, ui[3] || void 0]
          },
          parseV8OrIE(ii) {
            return ii.stack.split("\n").filter((function(ii) {
              return !!ii.match(Ae)
            }), this).map((function(ii) {
              ii.indexOf("(eval ") > -1 && (ii = ii.replace(/eval code/g, "eval").replace(/(\(eval at [^()]*)|(\),.*$)/g, ""));
              let ui = ii.replace(/^\s+/, "").replace(/\(eval code/g, "(");
              const Ui = ui.match(/ (\((.+):(\d+):(\d+)\)$)/);
              ui = Ui ? ui.replace(Ui[0], "") : ui;
              const ei = ui.split(/\s+/).slice(1),
                Ri = this.extractLocation(Ui ? Ui[1] : ei.pop());
              return new xe({
                functionName: ei.join(" ") || void 0,
                fileName: ["eval", "<anonymous>"].indexOf(Ri[0]) > -1 ? void 0 : Ri[0],
                lineNumber: Ri[1],
                columnNumber: Ri[2]
              })
            }), this)
          },
          parseFFOrSafari(ii) {
            return ii.stack.split("\n").filter((function(ii) {
              return !ii.match(Me)
            }), this).map((function(ii) {
              if (ii.indexOf(" > eval") > -1 && (ii = ii.replace(/ line (\d+)(?: > eval line \d+)* > eval:\d+:\d+/g, ":$1")), -1 === ii.indexOf("@") && -1 === ii.indexOf(":")) return new xe({
                functionName: ii
              });
              {
                const ui = /((.*".+"[^@]*)?[^@]*)(?:@)/,
                  Ui = ii.match(ui),
                  ei = Ui && Ui[1] ? Ui[1] : void 0,
                  Ri = this.extractLocation(ii.replace(ui, ""));
                return new xe({
                  functionName: ei,
                  fileName: Ri[0],
                  lineNumber: Ri[1],
                  columnNumber: Ri[2]
                })
              }
            }), this)
          },
          parseOpera(ii) {
            return !ii.stacktrace || ii.message.indexOf("\n") > -1 && ii.message.split("\n").length > ii.stacktrace.split("\n").length ? this.parseOpera9(ii) : ii.stack ? this.parseOpera11(ii) : this.parseOpera10(ii)
          },
          parseOpera9(ii) {
            const ui = /Line (\d+).*script (?:in )?(\S+)/i,
              Ui = ii.message.split("\n"),
              ei = [];
            for (let Ri = 2, Wi = Ui.length; Wi > Ri; Ri += 2) {
              const ii = ui.exec(Ui[Ri]);
              ii && ei.push(new xe({
                fileName: ii[2],
                lineNumber: parseFloat(ii[1])
              }))
            }
            return ei
          },
          parseOpera10(ii) {
            const ui = /Line (\d+).*script (?:in )?(\S+)(?:: In function (\S+))?$/i,
              Ui = ii.stacktrace.split("\n"),
              ei = [];
            for (let Ri = 0, Wi = Ui.length; Wi > Ri; Ri += 2) {
              const ii = ui.exec(Ui[Ri]);
              ii && ei.push(new xe({
                functionName: ii[3] || void 0,
                fileName: ii[2],
                lineNumber: parseFloat(ii[1])
              }))
            }
            return ei
          },
          parseOpera11(ii) {
            return ii.stack.split("\n").filter((function(ii) {
              return !!ii.match(ae) && !ii.match(/^Error created at/)
            }), this).map((function(ii) {
              const ui = ii.split("@"),
                Ui = this.extractLocation(ui.pop());
              return new xe({
                functionName: (ui.shift() || "").replace(/<anonymous function(: (\w+))?>/, "$2").replace(/\([^)]*\)/g, "") || void 0,
                fileName: Ui[0],
                lineNumber: Ui[1],
                columnNumber: Ui[2]
              })
            }), this)
          }
        };

      function Je(ii) {
        if (!ii || !ii.outerHTML) return "";
        let ui = "";
        for (; ii.parentElement;) {
          let Ui = ii.localName;
          if (!Ui) break;
          Ui = Ui.toLowerCase();
          const ei = ii.parentElement,
            Ri = [];
          if (ei.children && ei.children.length > 0)
            for (let ii = 0; ei.children.length > ii; ii++) {
              const ui = ei.children[ii];
              ui.localName && ui.localName.toLowerCase && ui.localName.toLowerCase() === Ui && Ri.push(ui)
            }
          Ri.length > 1 && (Ui += `:eq(${Ri.indexOf(ii)})`), ui = Ui + (ui ? ">" + ui : ""), ii = ei
        }
        return ui
      }

      function we(ii) {
        return Array.isArray(ii)
      }

      function Be(ii) {
        return "object" == typeof ii && null !== ii && !we(ii)
      }

      function pe(ii, ui) {
        if (0 === ui) return !0;
        const Ui = Object.keys(ii);
        for (const ei of Ui)
          if (Be(ii[ei]) && pe(ii[ei], ui - 1)) return !0;
        return !1
      }

      function Le(ii, ui) {
        const Ui = {
          numOfKeysLimit: 50,
          depthOfLimit: 4
        };
        Object.assign(Ui, ui);
        const ei = [],
          Ri = [];
        return JSON.stringify(ii, (function(ii, ui) {
          if (ei.length > 0) {
            const Ui = ei.indexOf(this);
            ~Ui ? ei.splice(Ui + 1) : ei.push(this), ~Ui ? Ri.splice(Ui, 1 / 0, ii) : Ri.push(ii), ~ei.indexOf(ui) && (ui = ei[0] === ui ? "[Circular ~]" : "[Circular ~." + Ri.slice(0, ei.indexOf(ui)).join(".") + "]")
          } else ei.push(ui);
          if (null === ui) return ui;
          if (void 0 === ui) return "undefined";
          if (Be(Wi = ui) && Object.keys(Wi).length > Ui.numOfKeysLimit || "function" == typeof Wi || Be(Wi) && pe(Wi, Ui.depthOfLimit)) return function(ii) {
            let ui = ii.toString();
            return Ui.stringLengthLimit && ui.length > Ui.stringLengthLimit && (ui = `${ui.slice(0,Ui.stringLengthLimit)}...`), ui
          }(ui);
          var Wi;
          if ("bigint" == typeof ui) return ui.toString() + "n";
          if (ui instanceof Event) {
            const ii = {};
            for (const Ui in ui) {
              const ei = ui[Ui];
              ii[Ui] = we(ei) ? Je(ei.length ? ei[0] : null) : ei
            }
            return ii
          }
          return ui instanceof Node ? ui instanceof HTMLElement ? ui ? ui.outerHTML : "" : ui.nodeName : ui instanceof Error ? ui.stack ? ui.stack + "\nEnd of stack for Error object" : ui.name + ": " + ui.message : ui
        }))
      }
      var Ce = {
        level: ["assert", "clear", "count", "countReset", "debug", "dir", "dirxml", "error", "group", "groupCollapsed", "groupEnd", "info", "log", "table", "time", "timeEnd", "timeLog", "trace", "warn"],
        lengthThreshold: 1e3,
        logger: "console"
      };

      function iR(ii, ui, Ui) {
        const ei = Ui ? Object.assign({}, Ce, Ui) : Ce,
          Ri = ei.logger;
        if (!Ri) return () => {};
        let Wi;
        Wi = "string" == typeof Ri ? ui[Ri] : Ri;
        let mi = 0,
          li = !1,
          Gi = !0;
        const Ii = [];
        if (ei.level.includes("error")) {
          const Ui = ui => {
            const Ui = ui.message;
            ii({
              level: "error",
              trace: be.parse(ui.error).map((ii => ii.toString())),
              payload: [Le(Ui, ei.stringifyOptions)]
            })
          };
          ui.addEventListener("error", Ui), Ii.push((() => {
            ui.removeEventListener("error", Ui)
          }));
          const Ri = ui => {
            let Ui, Ri;
            ui.reason instanceof Error ? (Ui = ui.reason, Ri = [Le(`Uncaught (in promise) ${Ui.name}: ${Ui.message}`, ei.stringifyOptions)]) : (Ui = new Error, Ri = [Le("Uncaught (in promise)", ei.stringifyOptions), Le(ui.reason, ei.stringifyOptions)]), ii({
              level: "error",
              trace: be.parse(Ui).map((ii => ii.toString())),
              payload: Ri
            })
          };
          ui.addEventListener("unhandledrejection", Ri), Ii.push((() => {
            ui.removeEventListener("unhandledrejection", Ri)
          }))
        }
        for (const Si of ei.level) Ii.push(vi(Wi, Si));
        return () => {
          Gi = !1, Ii.forEach((ii => ii()))
        };

        function vi(ui, Ui) {
          return ui[Ui] ? function(Ri, Wi) {
            try {
              if (!(Wi in Ri)) return () => {};
              const Ii = Ri[Wi],
                vi = {
                  next: Ii
                },
                Si = (Ri => function() {
                  for (var Wi = arguments.length, Ii = new Array(Wi), vi = 0; vi < Wi; vi++) Ii[vi] = arguments[vi];
                  if (Ri.apply(ui, Ii), Gi && !("assert" === Ui && Ii[0] || li)) {
                    li = !0;
                    try {
                      const ui = be.parse(new Error).map((ii => ii.toString())).splice(1),
                        Ri = ("assert" === Ui ? Ii.slice(1) : Ii).map((ii => Le(ii, ei.stringifyOptions)));
                      mi++, ei.lengthThreshold > mi ? ii({
                        level: Ui,
                        trace: ui,
                        payload: Ri
                      }) : mi === ei.lengthThreshold && ii({
                        level: "warn",
                        trace: [],
                        payload: [Le("The number of log records reached the threshold.")]
                      })
                    } catch (ii) {
                      Ri.apply(ui, ["rrweb logger error:", ii, ...Ii])
                    } finally {
                      li = !1
                    }
                  }
                })((function() {
                  for (var ii = arguments.length, ui = new Array(ii), Ui = 0; Ui < ii; Ui++) ui[Ui] = arguments[Ui];
                  return vi.next.apply(this, ui)
                }));
              return "function" == typeof Si && (Si.prototype = Si.prototype || {}, Object.defineProperties(Si, {
                __rrweb_original__: {
                  enumerable: !1,
                  value: Ii
                },
                __rrweb_layer__: {
                  enumerable: !1,
                  value: vi
                }
              })), Ri[Wi] = Si, () => {
                if (Ri[Wi] === Si) return void(Ri[Wi] = vi.next);
                const ii = ii => {
                  var ui;
                  return "function" == typeof ii ? null !== (ui = ii.__rrweb_layer__) && void 0 !== ui ? ui : ii.__posthog_layer__ : void 0
                };
                let ui = Ri[Wi],
                  Ui = ii(ui);
                for (; Ui;) {
                  if (Ui.next === Si) return void(Ui.next = vi.next);
                  ui = Ui.next, Ui = ii(ui)
                }
              }
            } catch (ii) {
              return () => {}
            }
          }(ui, Ui) : () => {}
        }
      }
      const uR = "u" > typeof window ? window : void 0,
        UR = "u" > typeof globalThis ? globalThis : uR,
        eR = null == UR ? void 0 : UR.document,
        RR = null == UR ? void 0 : UR.location;
      null != UR && UR.XMLHttpRequest && new UR.XMLHttpRequest;
      const WR = "undefined" != typeof globalThis ? globalThis : uR;
      WR && "undefined" == typeof self && (WR.self = WR), WR && "undefined" == typeof File && (WR.File = function() {});
      const mR = null != uR ? uR : {},
        lR = Object.prototype,
        GR = lR.hasOwnProperty,
        IR = lR.toString,
        vR = Array.isArray || function(ii) {
          return "[object Array]" === IR.call(ii)
        },
        SR = ii => "function" == typeof ii,
        PR = ii => ii === Object(ii) && !vR(ii),
        DR = ii => void 0 === ii,
        ZR = ii => "[object String]" == IR.call(ii),
        XR = ii => null === ii,
        QR = ii => DR(ii) || XR(ii),
        zR = ii => "[object Number]" == IR.call(ii) && ii == ii,
        YR = ii => "[object Boolean]" === IR.call(ii),
        dR = ii => ii instanceof FormData;

      function sR(ii, ui, Ui, ei, Ri) {
        return ui > Ui && (ei.warn("min cannot be greater than max."), ui = Ui), zR(ii) ? ii > Ui ? (ei.warn(" cannot be  greater than max: " + Ui + ". Using max value instead."), Ui) : ui > ii ? (ei.warn(" cannot be less than min: " + ui + ". Using min value instead."), ui) : ii : (ei.warn(" must be a number. using max or fallback. max: " + Ui + ", fallback: " + Ri), sR(null != Ri ? Ri : Ui, ui, Ui, ei))
      }
      var OR = class {
        constructor(ii) {
          this.C = {}, this.I = ii.I, this.R = sR(ii.bucketSize, 0, 100, ii.A), this.$ = sR(ii.refillRate, 0, this.R, ii.A), this.O = sR(ii.refillInterval, 0, 864e5, ii.A)
        }
        F(ii, ui) {
          const Ui = Math.floor((ui - ii.lastAccess) / this.O);
          Ui > 0 && (ii.tokens = Math.min(ii.tokens + Ui * this.$, this.R), ii.lastAccess = ii.lastAccess + Ui * this.O)
        }
        consumeRateLimit(ii) {
          var ui;
          const Ui = Date.now(),
            ei = String(ii);
          let Ri = this.C[ei];
          return Ri ? this.F(Ri, Ui) : (Ri = {
            tokens: this.R,
            lastAccess: Ui
          }, this.C[ei] = Ri), 0 === Ri.tokens || (Ri.tokens--, 0 === Ri.tokens && (null === (ui = this.I) || void 0 === ui || ui.call(this, ii)), 0 === Ri.tokens)
        }
        stop() {
          this.C = {}
        }
      };

      function tR(ii) {
        return ii ? ii.split("#")[0] : ii
      }
      const TR = "NativeGzipValidationError";
      let qR;
      const hR = ii => {
          throw function(ii, ui) {
            const Ui = new Error(ui);
            try {
              Object.defineProperty(Ui, "name", {
                value: ii,
                writable: !0,
                enumerable: !0,
                configurable: !0
              })
            } catch (ii) {}
            return Ui
          }(TR, `Native gzip produced invalid output: ${ii}`)
        },
        gR = (rR = Wi((function*(ii, ui) {
          18 > ii.size && hR("too-short");
          const Ui = new Uint8Array(yield ii.slice(0, 10).arrayBuffer());
          var ei;
          (2 > (ei = Ui).length || 31 !== ei[0] || 139 !== ei[1] || 8 !== Ui[2]) && hR("invalid-header");
          const Ri = new DataView(yield ii.slice(ii.size - 8).arrayBuffer());
          Ri.getUint32(0, !0) !== (ii => {
            const ui = (() => {
              if (qR) return qR;
              qR = [];
              for (let ii = 0; 256 > ii; ii++) {
                let ui = ii;
                for (let ii = 0; 8 > ii; ii++) ui = 1 & ui ? 3988292384 ^ ui >>> 1 : ui >>> 1;
                qR[ii] = ui >>> 0
              }
              return qR
            })();
            let Ui = 4294967295;
            for (let ei = 0; ii.length > ei; ei++) Ui = ui[255 & (Ui ^ ii[ei])] ^ Ui >>> 8;
            return (4294967295 ^ Ui) >>> 0
          })(ui) && hR("invalid-crc");
          const Wi = ui.length >>> 0;
          Ri.getUint32(4, !0) !== Wi && hR("invalid-size")
        })), function(ii, ui) {
          return rR.apply(this, arguments)
        });
      var rR;

      function kR() {
        return kR = Wi((function*(ii) {
          let ui = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
            Ui = arguments.length > 2 ? arguments[2] : void 0;
          try {
            const ui = (new TextEncoder).encode(ii),
              Ui = new globalThis.CompressionStream("gzip"),
              Ri = Ui.writable.getWriter(),
              mi = Ri.write(ui).then((() => Ri.close())).catch((ei = Wi((function*(ii) {
                try {
                  yield Ri.abort(ii)
                } catch (ii) {}
                throw ii
              })), function(ii) {
                return ei.apply(this, arguments)
              })),
              li = new Response(Ui.readable).blob(),
              [Gi] = yield Promise.all([li, mi]);
            return yield gR(Gi, ui), Gi
          } catch (ii) {
            if (null == Ui ? void 0 : Ui.rethrow) throw ii;
            return ui && console.error("Failed to gzip compress data", ii), null
          }
          var ei
        })), kR.apply(this, arguments)
      }
      const jR = "0.9.4",
        nR = {
          DEBUG: !1,
          LIB_VERSION: jR,
          LIB_NAME: "browser-common",
          JS_SDK_VERSION: jR
        },
        VR = function(ii) {
          let {
            debugEnabled: ui
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          const Ui = {
            N(Ui) {
              let ei;
              try {
                ei = typeof window > "u" ? void 0 : window
              } catch (ii) {
                return
              }
              for (var Ri = arguments.length, Wi = new Array(Ri > 1 ? Ri - 1 : 0), mi = 1; mi < Ri; mi++) Wi[mi - 1] = arguments[mi];
              ei && (nR.DEBUG || ei.POSTHOG_DEBUG || ui) && !DR(ei.console) && ei.console && ("__rrweb_original__" in ei.console[Ui] ? ei.console[Ui].__rrweb_original__ : ei.console[Ui])(ii, ...Wi)
            },
            debug() {
              for (var ii = arguments.length, ui = new Array(ii), ei = 0; ei < ii; ei++) ui[ei] = arguments[ei];
              Ui.N("debug", ...ui)
            },
            info() {
              for (var ii = arguments.length, ui = new Array(ii), ei = 0; ei < ii; ei++) ui[ei] = arguments[ei];
              Ui.N("log", ...ui)
            },
            warn() {
              for (var ii = arguments.length, ui = new Array(ii), ei = 0; ei < ii; ei++) ui[ei] = arguments[ei];
              Ui.N("warn", ...ui)
            },
            error() {
              for (var ii = arguments.length, ui = new Array(ii), ei = 0; ei < ii; ei++) ui[ei] = arguments[ei];
              Ui.N("error", ...ui)
            },
            critical() {
              for (var ui = arguments.length, Ui = new Array(ui), ei = 0; ei < ui; ei++) Ui[ei] = arguments[ei];
              console.error(ii, ...Ui)
            },
            uninitializedWarning(ii) {
              Ui.error(`You must initialize PostHog before calling ${ii}`)
            },
            createLogger: (ui, Ui) => VR(`${ii} ${ui}`, Ui)
          };
          return Ui
        },
        HR = VR("[PostHog.js]"),
        ER = HR.createLogger;

      function fR(ii, ui) {
        if (!QR(ii))
          if (vR(ii)) ii.forEach(ui);
          else if (dR(ii)) ii.forEach(((ii, Ui) => ui(ii, Ui)));
        else
          for (const Ui in ii) GR.call(ii, Ui) && ui(ii[Ui], Ui)
      }

      function NR(ii, ui, Ui, ei) {
        const {
          capture: Ri = !1,
          passive: Wi = !0
        } = null != ei ? ei : {};
        null == ii || ii.addEventListener(ui, Ui, {
          capture: Ri,
          passive: Wi
        })
      }
      const yR = ["localhost", "127.0.0.1"],
        KR = ii => {
          const ui = null == eR ? void 0 : eR.createElement("a");
          return DR(ui) ? null : (ui.href = ii, ui)
        },
        cR = () => {},
        oR = ii => {
          var ui;
          if (SR(ii)) return null !== (ui = ii.__posthog_layer__) && void 0 !== ui ? ui : ii.__rrweb_layer__
        };

      function FR(ii, ui, Ui) {
        try {
          if (!(ui in ii)) return cR;
          const ei = {
              next: ii[ui]
            },
            Ri = Ui((function() {
              for (var ii = arguments.length, ui = new Array(ii), Ui = 0; Ui < ii; Ui++) ui[Ui] = arguments[Ui];
              return ei.next.apply(this, ui)
            }));
          return SR(Ri) && (Ri.prototype = Ri.prototype || {}, Object.defineProperties(Ri, {
            __posthog_wrapped__: {
              enumerable: !1,
              value: !0
            },
            __posthog_layer__: {
              enumerable: !1,
              value: ei
            }
          })), ii[ui] = Ri, () => {
            if (ii[ui] === Ri) return void(ii[ui] = ei.next);
            let Ui = ii[ui],
              Wi = oR(Ui);
            for (; Wi;) {
              if (Wi.next === Ri) return void(Wi.next = ei.next);
              Ui = Wi.next, Wi = oR(Ui)
            }
          }
        } catch (ii) {
          return cR
        }
      }

      function xR(ii, ui) {
        var Ui;
        const ei = function(ii) {
            try {
              return "string" == typeof ii ? new URL(ii).hostname : "url" in ii ? new URL(ii.url).hostname : ii.hostname
            } catch (ii) {
              return null
            }
          }(ii),
          Ri = {
            hostname: ei,
            isHostDenied: !1
          };
        if (!(null === (Ui = ui.payloadHostDenyList) || void 0 === Ui ? void 0 : Ui.length) || !(null == ei ? void 0 : ei.trim().length)) return Ri;
        for (const Wi of ui.payloadHostDenyList)
          if (ei.endsWith(Wi)) return {
            hostname: ei,
            isHostDenied: !0
          };
        return Ri
      }

      function aR(ii) {
        var ui;
        const Ui = null == uR || null === (ui = uR.location) || void 0 === ui ? void 0 : ui.href;
        return DR(Ui) ? void 0 : function(ii, ui) {
          var Ui;
          const ei = null == ii || null === (Ui = ii.config) || void 0 === Ui ? void 0 : Ui.get_current_url;
          if (!SR(ei)) return ui;
          try {
            const ii = ei(ui);
            return ZR(ii) && ii ? ii : ui
          } catch (ii) {
            return HR.error("Error in get_current_url, falling back to window.location.href", ii), ui
          }
        }(ii, Ui)
      }
      const AR = "$stored_person_properties",
        MR = new RegExp("^(?:(4[0-9]{12}(?:[0-9]{3})?)|(5[1-5][0-9]{14})|(6(?:011|5[0-9]{2})[0-9]{12})|(3[47][0-9]{13})|(3(?:0[0-5]|[68][0-9])[0-9]{11})|((?:2131|1800|35[0-9]{3})[0-9]{11}))$"),
        bR = /(^|[^0-9A-Za-z_])([0-9][0-9 -]*[0-9])(?=$|[^0-9A-Za-z_])/g,
        JR = [16, 15, 14, 13],
        wR = new RegExp("^(\\d{3}-?\\d{2}-?\\d{4})$"),
        BR = new RegExp("(^|[^0-9])((?!000|666)[0-9]{3}-?(?!00)[0-9]{2}-?(?!0000)[0-9]{4})(?=$|([^0-9]))", "g"),
        pR = /[0-9A-Za-z_]/;

      function LR(ii) {
        let ui = 0,
          Ui = !1;
        for (let ei = ii.length - 1; ei >= 0; ei--) {
          let Ri = ii.charCodeAt(ei) - 48;
          Ui && (Ri *= 2, Ri > 9 && (Ri -= 9)), ui += Ri, Ui = !Ui
        }
        return ui % 10 == 0
      }
      const CR = 1e6;

      function iW(ii) {
        var ui;
        return Math.min(CR, null !== (ui = ii.payloadSizeLimitBytes) && void 0 !== ui ? ui : CR)
      }
      const uW = {
          initiatorTypes: ["audio", "beacon", "body", "css", "early-hint", "embed", "fetch", "frame", "iframe", "icon", "image", "img", "input", "link", "navigation", "object", "ping", "script", "track", "video", "xmlhttprequest"],
          maskRequestFn: ii => ii,
          recordHeaders: !1,
          recordBody: !1,
          recordInitialRequests: !1,
          recordPerformance: !1,
          performanceEntryTypeToObserve: ["first-input", "navigation", "paint", "resource"],
          payloadSizeLimitBytes: CR,
          payloadHostDenyList: [".lr-ingest.io", ".ingest.sentry.io", ".clarity.ms", "google-analytics.com", "analytics.google.com", "nr-data.net", "datadoghq.com", "datadoghq.eu", "ddog-gov.com", "segment.io", "rudderstack.com", "amplitude.com", "mixpanel.com", "hotjar.com", "hotjar.io", "fullstory.com"],
          streamNetworkBody: !1
        },
        UW = ["authorization", "x-forwarded-for", "authorization", "cookie", "set-cookie", "x-api-key", "x-real-ip", "remote-addr", "forwarded", "proxy-authorization", "x-csrf-token", "x-csrftoken", "x-xsrf-token"],
        eW = ["password", "secret", "passwd", "api_key", "apikey", "auth", "credentials", "mysql_pwd", "privatekey", "private_key", "token"],
        RW = ["auth", "token", "secret", "session", "api-key", "apikey", "api_key", "credential", "password", "passwd", "cookie", "csrf", "xsrf"],
        WW = ii => {
          QR(ii) || fR(Object.keys(ii), (ui => {
            (ii => {
              const ui = ii.toLowerCase();
              return UW.includes(ui) || RW.some((ii => ui.includes(ii)))
            })(ui) && (ii[ui] = "redacted")
          }))
        },
        mW = ["/s/", "/e/", "/i/"];

      function lW(ii, ui, Ui, ei) {
        if (QR(ii)) return ii;
        let Ri = (null == ui ? void 0 : ui["content-length"]) || function(ii) {
          return new Blob([ii]).size
        }(ii);
        return ZR(Ri) && (Ri = parseInt(Ri)), Ri > Ui ? `[SessionRecording] ${ei} body too large to record (${Ri} bytes)` : ii
      }

      function GW(ii, ui) {
        if (QR(ii)) return ii;
        let Ui = ii;
        return function(ii) {
          let ui = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          if (QR(ii)) return !1;
          if (ZR(ii)) {
            if (ii = ii.trim(), ui ? MR.test((ii || "").replace(/[- ]/g, "")) : function(ii) {
                let ui;
                for (bR.lastIndex = 0; ui = bR.exec(ii);) {
                  const ii = ui[2];
                  if (!ii) continue;
                  const Ui = ii.replace(/[- ]/g, "");
                  for (let ui = 0; Ui.length > ui; ui++)
                    for (const ii of JR) {
                      const ei = ui + ii;
                      if (Ui.length >= ei) {
                        const ii = Ui.slice(ui, ei);
                        if (MR.test(ii) && LR(ii)) return !0
                      }
                    }
                }
                return !1
              }(ii)) return !1;
            if (ui ? wR.test(ii) : function(ii) {
                let ui;
                for (BR.lastIndex = 0; ui = BR.exec(ii);) {
                  const ii = ui[1],
                    Ui = ui[3];
                  if (!(ii && Ui && pR.test(ii) && pR.test(Ui))) return !0
                }
                return !1
              }(ii)) return !1
          }
          return !0
        }(Ui, !1) || (Ui = "[SessionRecording] " + ui + " body redacted"), fR(eW, (ii => {
          (null == Ui ? void 0 : Ui.length) && -1 !== (null == Ui ? void 0 : Ui.indexOf(ii)) && (Ui = "[SessionRecording] " + ui + " body redacted as might contain: " + ii)
        })), Ui
      }
      const IW = new WeakSet,
        vW = ER("[Recorder]"),
        SW = ii => "navigation" === ii.entryType,
        PW = ii => "resource" === ii.entryType,
        DW = () => {};

      function ZW(ii, ui) {
        var Ui;
        return SW(ui) && "complete" === (null === (Ui = ii.document) || void 0 === Ui ? void 0 : Ui.readyState) && ui.loadEventEnd > 0
      }

      function XW(ii, ui) {
        return ui.recordInitialRequests ? ii.performance.getEntries().filter((Ui => ZW(ii, Ui) || PW(Ui) && ui.initiatorTypes.includes(Ui.initiatorType))) : ui.performanceEntryTypeToObserve.includes("navigation") ? function(ii) {
          var ui;
          return "complete" !== (null === (ui = ii.document) || void 0 === ui ? void 0 : ui.readyState) ? [] : ii.performance.getEntriesByType("navigation").filter((ui => ZW(ii, ui)))
        }(ii) : []
      }

      function QW(ii, ui) {
        return !!ui && (YR(ui) || ui[ii])
      }

      function zW(ii) {
        if ("undefined" == typeof Request) return !1;
        if (ii instanceof Request) return !0;
        try {
          return "[object Request]" === {}.toString.call(ii)
        } catch (ii) {
          return !1
        }
      }
      const YW = ["image/", "video/", "audio/", "font/", "application/octet-stream", "application/pdf", "application/zip", "application/wasm"];

      function dW(ii) {
        let {
          type: ui,
          recordBody: Ui,
          headers: ei,
          url: Ri
        } = ii;

        function Wi(ii) {
          const ui = Object.keys(ei).find((ii => "content-type" === ii.toLowerCase())),
            Ui = ui && ei[ui];
          return ii.some((ii => null == Ui ? void 0 : Ui.toLowerCase().includes(ii)))
        }
        if (!Ui) return !1;
        if (function ii(ui) {
            try {
              return "string" == typeof ui ? ui.startsWith("blob:") : ui instanceof URL ? "blob:" === ui.protocol : !!zW(ui) && ii(ui.url)
            } catch (ii) {
              return !1
            }
          }(Ri)) return !1;
        if (Wi(YW)) return !1;
        if (YR(Ui)) return !0;
        if (vR(Ui)) return Wi(Ui);
        const mi = Ui[ui];
        return YR(mi) ? mi : Wi(mi)
      }

      function sW(ii, ui, Ui, ei, Ri) {
        return OW.apply(this, arguments)
      }

      function OW() {
        return OW = Wi((function*(ii, ui, Ui, ei, Ri) {
          let Wi = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
          if (Wi > 10) return vW.warn("Failed to get performance entry for request", {
            url: Ui,
            initiatorType: ui
          }), null;
          const mi = function(ii, ui) {
            for (let Ui = ii.length - 1; Ui >= 0; Ui -= 1)
              if (ui(ii[Ui])) return ii[Ui]
          }(ii.performance.getEntriesByName(Ui), (ii => PW(ii) && ii.initiatorType === ui && (DR(ei) || ii.startTime >= ei) && (DR(Ri) || Ri >= ii.startTime)));
          return mi || (yield new Promise((ii => setTimeout(ii, 50 * Wi))), sW(ii, ui, Ui, ei, Ri, Wi + 1))
        })), OW.apply(this, arguments)
      }

      function tW(ii) {
        let {
          body: ui,
          options: Ui,
          url: ei
        } = ii;
        if (QR(ui)) return null;
        const {
          hostname: Ri,
          isHostDenied: Wi
        } = xR(ei, Ui);
        if (Wi) return Ri + " is in deny list";
        if (ZR(ui)) return ui;
        if ((ii => "u" > typeof Document && ii instanceof Document)(ui)) return ui.textContent;
        if (dR(ui)) return function(ii) {
          let ui, Ui, ei = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "&";
          const Ri = [];
          return fR(ii, (function(ii, ei) {
            DR(ii) || DR(ei) || "undefined" === ei || (ui = encodeURIComponent((ii => ii instanceof File)(ii) ? ii.name : ii.toString()), Ui = encodeURIComponent(ei), Ri[Ri.length] = Ui + "=" + ui)
          })), Ri.join(ei)
        }(ui);
        if (PR(ui)) try {
          return JSON.stringify(ui)
        } catch (ui) {
          return "[SessionReplay] Failed to stringify response object"
        }
        return "[SessionReplay] Cannot read body of type " + toString.call(ui)
      }

      function TW(ii, ui) {
        let {
          entry: Ui,
          method: Ri,
          status: Wi,
          networkRequest: mi,
          isInitial: li,
          start: Gi,
          end: Ii,
          url: vi,
          initiatorType: Si
        } = ui;
        Gi = Ui ? Ui.startTime : Gi, Ii = Ui ? Ui.responseEnd : Ii;
        const Pi = Math.floor(Date.now() - ii.performance.now()),
          Di = Math.floor(Pi + (Gi || 0)),
          Zi = [ei(ei({}, Ui ? JSON.parse(JSON.stringify(Ui.toJSON())) : {
            name: vi
          }), {}, {
            startTime: DR(Gi) ? void 0 : Math.round(Gi),
            endTime: DR(Ii) ? void 0 : Math.round(Ii),
            timeOrigin: Pi,
            timestamp: Di,
            method: Ri,
            initiatorType: Si || (Ui ? Ui.initiatorType : void 0),
            status: Wi,
            requestHeaders: mi.requestHeaders,
            requestBody: mi.requestBody,
            responseHeaders: mi.responseHeaders,
            responseBody: mi.responseBody,
            isInitial: li
          })];
        if ((ii => !XR(ii) && ("navigation" === ii.entryType || "resource" === ii.entryType))(Ui))
          for (const ei of Ui.serverTiming || []) Zi.push({
            timeOrigin: Pi,
            timestamp: Di,
            startTime: Math.round(Ui.startTime),
            name: ei.name,
            duration: ei.duration,
            entryType: "serverTiming"
          });
        return Zi
      }
      const qW = ["video/", "audio/"];

      function hW(ii) {
        return PR(ii) && SR(ii.getReader) && SR(ii.tee)
      }
      const gW = "[SessionReplay] Timeout while trying to read body",
        rW = "[SessionReplay] Failed to read body";

      function kW(ii) {
        return `${rW}: ${ii}`
      }

      function jW(ii) {
        return `[SessionReplay] Body too large to record (> ${ii} bytes)`
      }

      function nW(ii, ui) {
        if (!ui.streamNetworkBody) return function(ii) {
          return new Promise((ui => {
            const Ui = setTimeout((() => ui(gW)), 500);
            try {
              ii.clone().text().then((ii => ui(ii)), (ii => ui(kW(ii)))).finally((() => clearTimeout(Ui)))
            } catch (ii) {
              clearTimeout(Ui), ui(rW)
            }
          }))
        }(ii);
        const Ui = iW(ui);
        return function(ii, ui) {
          try {
            var Ui, ei;
            const Ri = null === (Ui = ii.headers) || void 0 === Ui || null === (ei = Ui.get) || void 0 === ei ? void 0 : ei.call(Ui, "content-length");
            if (!Ri) return !1;
            const Wi = parseInt(Ri, 10);
            return Number.isFinite(Wi) && Wi > ui
          } catch (ii) {
            return !1
          }
        }(ii, Ui) ? Promise.resolve(jW(Ui)) : function(ii, ui) {
          return new Promise((Ui => {
            let ei, Ri = !1;

            function Wi() {
              try {
                null == ei || ei.cancel().catch((() => {}))
              } catch (ii) {}
            }

            function mi(ii) {
              Ri || (Ri = !0, clearTimeout(li), Wi(), Ui(ii))
            }
            const li = setTimeout((() => mi(gW)), 500);
            let Gi;
            try {
              Gi = ii.clone()
            } catch (ii) {
              return void mi(rW)
            }
            const Ii = Gi.body;
            if (!hW(Ii) || "undefined" == typeof TextDecoder) {
              try {
                Gi.text().then((ii => mi(ii)), (ii => mi(kW(ii))))
              } catch (ii) {
                mi(rW)
              }
              return
            }
            try {
              ei = Ii.getReader()
            } catch (ii) {
              return void mi(rW)
            }
            const vi = [];
            let Si = 0;
            ! function ii() {
              ei.read().then((Ui => {
                let {
                  done: ei,
                  value: li
                } = Ui;
                if (Ri) Wi();
                else if (ei) mi((new TextDecoder).decode(function(ii, ui) {
                  const Ui = new Uint8Array(ui);
                  let ei = 0;
                  for (const Ri of ii) Ui.set(Ri, ei), ei += Ri.byteLength;
                  return Ui
                }(vi, Si)));
                else {
                  if (li) {
                    if (Si + li.byteLength > ui) return void mi(jW(ui));
                    Si += li.byteLength, vi.push(li)
                  }
                  ii()
                }
              }), (ii => mi(kW(ii))))
            }()
          }))
        }(ii, Ui)
      }

      function VW(ii) {
        return HW.apply(this, arguments)
      }

      function HW() {
        return (HW = Wi((function*(ii) {
          let {
            r: ui,
            options: Ui,
            url: ei
          } = ii;
          const {
            hostname: Ri,
            isHostDenied: Wi
          } = xR(ei, Ui);
          return Wi ? Promise.resolve(Ri + " is in deny list") : nW(ui, Ui)
        }))).apply(this, arguments)
      }

      function EW(ii) {
        return fW.apply(this, arguments)
      }

      function fW() {
        return (fW = Wi((function*(ii) {
          let {
            r: ui,
            options: Ui,
            url: ei
          } = ii;
          const Ri = function(ii) {
            let {
              r: ui,
              options: Ui,
              url: ei
            } = ii;
            var Ri;
            if ("chunked" === ui.headers.get("Transfer-Encoding")) return "Chunked Transfer-Encoding is not supported";
            const Wi = null === (Ri = ui.headers.get("Content-Type")) || void 0 === Ri ? void 0 : Ri.toLowerCase(),
              mi = qW.some((ii => null == Wi ? void 0 : Wi.startsWith(ii)));
            if (Wi && mi) return `Content-Type ${Wi} is not supported`;
            const {
              hostname: li,
              isHostDenied: Gi
            } = xR(ei, Ui);
            return Gi ? li + " is in deny list" : null
          }({
            r: ui,
            options: Ui,
            url: ei
          });
          return XR(Ri) ? nW(ui, Ui) : Promise.resolve(Ri)
        }))).apply(this, arguments)
      }
      let NW = null;

      function yW(ii, ui, Ui) {
        if (!("performance" in ui)) return () => {};
        if (NW) return vW.warn("Network observer already initialised, doing nothing"), () => {};
        const Ri = Ui ? Object.assign({}, uW, Ui) : uW;
        let mi = !0,
          li = !1;
        const Gi = ui => {
            if (!mi) return;
            const Ui = [];
            let Wi = !1;
            ui.requests.forEach((ii => {
              const ui = "serverTiming" === ii.entryType;
              if (ui && Wi) return;
              let ei;
              try {
                ei = Ri.maskRequestFn(ii)
              } catch (ii) {
                return li || (li = !0, vW.warn("Network capture masking callback failed; dropping the record. Further masking failures will not be logged for this observer.")), void(ui || (Wi = !0))
              }
              ui || (Wi = !ei || (ii => !!ii && IW.has(ii))(ei)), ei && Ui.push(ei)
            })), Ui.length > 0 && ii(ei(ei({}, ui), {}, {
              requests: Ui
            }))
          },
          Ii = function(ii, ui, Ui) {
            try {
              ii({
                requests: XW(ui, Ui).flatMap((ii => TW(ui, {
                  entry: ii,
                  method: void 0,
                  status: void 0,
                  networkRequest: {},
                  isInitial: !0
                }))),
                isInitial: !0
              })
            } catch (ii) {
              vW.error("Failed to capture initial performance entries for network capture", ii)
            }
            const ei = ui.PerformanceObserver,
              Ri = null == ei ? void 0 : ei.supportedEntryTypes;
            if (!ei || !vR(Ri)) return;
            const Wi = Ri.filter((ii => Ui.performanceEntryTypeToObserve.includes(ii)));
            if (!Wi.length) return;
            const mi = new ei((ei => {
              ii({
                requests: ei.getEntries().filter((ii => SW(ii) || PW(ii) && Ui.initiatorTypes.includes(ii.initiatorType) && (ii => !Ui.recordBody && !Ui.recordHeaders || "xmlhttprequest" !== ii.initiatorType && "fetch" !== ii.initiatorType)(ii))).flatMap((ii => TW(ui, {
                  entry: ii,
                  method: void 0,
                  status: void 0,
                  networkRequest: {}
                })))
              })
            }));
            return mi.observe({
              entryTypes: Wi
            }), () => {
              mi.disconnect()
            }
          }(Gi, ui, Ri),
          vi = Ri.recordHeaders || Ri.recordBody;
        if (!Ii && !vi) return mi = !1, DW;
        let Si = () => {},
          Pi = () => {};
        return vi && (Si = function(ii, ui, Ui) {
          if (!Ui.initiatorTypes.includes("xmlhttprequest")) return () => {};
          const ei = QW("request", Ui.recordHeaders),
            Ri = QW("response", Ui.recordHeaders),
            Wi = FR(ui.XMLHttpRequest.prototype, "open", (Wi => function(mi, li) {
              let Gi = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
                Ii = arguments.length > 3 ? arguments[3] : void 0,
                vi = arguments.length > 4 ? arguments[4] : void 0;
              const Si = this;
              try {
                const Wi = new Request(li),
                  Gi = {};
                let Ii, vi;
                const Pi = {},
                  Di = Si.setRequestHeader.bind(Si);
                Si.setRequestHeader = (ii, ui) => (Pi[ii] = ui, Di(ii, ui)), ei && (Gi.requestHeaders = Pi);
                const Zi = Si.send.bind(Si);
                Si.send = ii => (dW({
                  type: "request",
                  headers: Pi,
                  url: li,
                  recordBody: Ui.recordBody
                }) && (Gi.requestBody = tW({
                  body: ii,
                  options: Ui,
                  url: li
                })), Ii = ui.performance.now(), Zi(ii));
                const Xi = () => {
                    Si.removeEventListener("readystatechange", Qi), Si.removeEventListener("error", Xi), Si.removeEventListener("abort", Xi), Si.removeEventListener("timeout", Xi)
                  },
                  Qi = () => {
                    if (Si.readyState !== Si.DONE) return;
                    Xi(), vi = ui.performance.now();
                    const ei = {};
                    Si.getAllResponseHeaders().trim().split(/[\r\n]+/).forEach((ii => {
                      const ui = ii.split(": "),
                        Ui = ui.shift(),
                        Ri = ui.join(": ");
                      Ui && (ei[Ui] = Ri)
                    })), Ri && (Gi.responseHeaders = ei), dW({
                      type: "response",
                      headers: ei,
                      url: li,
                      recordBody: Ui.recordBody
                    }) && (Gi.responseBody = tW({
                      body: Si.response,
                      options: Ui,
                      url: li
                    })), sW(ui, "xmlhttprequest", Wi.url, Ii, vi).then((Ui => {
                      ii({
                        requests: TW(ui, {
                          entry: Ui,
                          method: mi,
                          status: null == Si ? void 0 : Si.status,
                          networkRequest: Gi,
                          start: Ii,
                          end: vi,
                          url: li.toString(),
                          initiatorType: "xmlhttprequest"
                        })
                      })
                    })).catch((() => {}))
                  };
                Si.addEventListener("readystatechange", Qi), Si.addEventListener("error", Xi), Si.addEventListener("abort", Xi), Si.addEventListener("timeout", Xi)
              } catch (ii) {
                vW.error("Failed to instrument XHR for network capture", ii)
              }
              Wi.call(Si, mi, li.toString(), Gi, Ii, vi)
            }));
          return () => {
            Wi()
          }
        }(Gi, ui, Ri), Pi = !0 === Ri.captureFetchSynchronously ? function(ii, ui, Ui) {
          if (!Ui.initiatorTypes.includes("fetch")) return () => {};
          const ei = QW("request", Ui.recordHeaders),
            Ri = QW("response", Ui.recordHeaders),
            mi = FR(ui, "fetch", (mi => function(li, Gi) {
              let Ii;
              try {
                Ii = new Request(li, Gi)
              } catch (ii) {
                vW.error("Failed to instrument fetch for network capture", ii);
                try {
                  return Promise.resolve(mi(li, Gi))
                } catch (ii) {
                  return new Promise(((Ui, ei) => ei(ii)))
                }
              }
              const vi = {};
              let Si, Pi;
              const Di = Wi((function*() {
                  try {
                    const ii = {};
                    Ii.headers.forEach(((ui, Ui) => {
                      ii[Ui] = ui
                    })), ei && (vi.requestHeaders = ii), !hW(null == Gi ? void 0 : Gi.body) && dW({
                      type: "request",
                      headers: ii,
                      url: li,
                      recordBody: Ui.recordBody
                    }) && (vi.requestBody = yield VW({
                      r: Ii,
                      options: Ui,
                      url: li
                    }))
                  } catch (ii) {
                    vW.error("Failed to record fetch request for network capture", ii)
                  }
                }))(),
                Zi = (Xi = Wi((function*(ii) {
                  try {
                    const ui = {};
                    ii.headers.forEach(((ii, Ui) => {
                      ui[Ui] = ii
                    })), Ri && (vi.responseHeaders = ui), dW({
                      type: "response",
                      headers: ui,
                      url: li,
                      recordBody: Ui.recordBody
                    }) && (vi.responseBody = yield EW({
                      r: ii,
                      options: Ui,
                      url: li
                    }))
                  } catch (ii) {
                    vW.error("Failed to record fetch response for network capture", ii)
                  }
                })), function(ii) {
                  return Xi.apply(this, arguments)
                });
              var Xi;
              try {
                Si = ui.performance.now()
              } catch (ii) {}
              let Qi;
              try {
                Qi = zW(li) ? mi(Ii) : mi(li, Gi)
              } catch (ii) {
                Qi = new Promise(((Ui, ei) => ei(ii)))
              }
              const zi = Promise.resolve(Qi).then((ii => {
                try {
                  Pi = ui.performance.now()
                } catch (ii) {}
                return {
                  status: "fulfilled",
                  response: ii
                }
              }), (ii => ({
                status: "rejected",
                error: ii
              })));
              return Wi((function*() {
                let Ui;
                try {
                  yield Di;
                  const ii = yield zi;
                  if ("rejected" === ii.status) throw ii.error;
                  return Ui = ii.response, yield Zi(Ui), Ui
                } finally {
                  (ei = Ui, sW(ui, "fetch", Ii.url, Si, Pi).then((Ui => {
                    ii({
                      requests: TW(ui, {
                        entry: Ui,
                        method: Ii.method,
                        status: null == ei ? void 0 : ei.status,
                        networkRequest: vi,
                        start: Si,
                        end: Pi,
                        url: Ii.url,
                        initiatorType: "fetch"
                      })
                    })
                  }))).catch((() => {}))
                }
                var ei
              }))()
            }));
          return () => {
            mi()
          }
        }(Gi, ui, Ri) : function(ii, ui, Ui) {
          if (!Ui.initiatorTypes.includes("fetch")) return () => {};
          const ei = QW("request", Ui.recordHeaders),
            Ri = QW("response", Ui.recordHeaders),
            mi = FR(ui, "fetch", (mi => function() {
              var li = Wi((function*(Wi, li) {
                let Gi, Ii;
                try {
                  Gi = new Request(Wi, li)
                } catch (ii) {
                  return vW.error("Failed to instrument fetch for network capture", ii), mi(Wi, li)
                }
                const vi = {};
                let Si, Pi;
                try {
                  try {
                    const ii = {};
                    Gi.headers.forEach(((ui, Ui) => {
                      ii[Ui] = ui
                    })), ei && (vi.requestHeaders = ii), !hW(null == li ? void 0 : li.body) && dW({
                      type: "request",
                      headers: ii,
                      url: Wi,
                      recordBody: Ui.recordBody
                    }) && (vi.requestBody = yield VW({
                      r: Gi,
                      options: Ui,
                      url: Wi
                    }))
                  } catch (ii) {
                    vW.error("Failed to record fetch request for network capture", ii)
                  }
                  Si = ui.performance.now(), Ii = zW(Wi) ? yield mi(Gi): yield mi(Wi, li), Pi = ui.performance.now();
                  try {
                    const ii = {};
                    Ii.headers.forEach(((ui, Ui) => {
                      ii[Ui] = ui
                    })), Ri && (vi.responseHeaders = ii), dW({
                      type: "response",
                      headers: ii,
                      url: Wi,
                      recordBody: Ui.recordBody
                    }) && (vi.responseBody = yield EW({
                      r: Ii,
                      options: Ui,
                      url: Wi
                    }))
                  } catch (ii) {
                    vW.error("Failed to record fetch response for network capture", ii)
                  }
                  return Ii
                } finally {
                  sW(ui, "fetch", Gi.url, Si, Pi).then((Ui => {
                    ii({
                      requests: TW(ui, {
                        entry: Ui,
                        method: Gi.method,
                        status: null == Ii ? void 0 : Ii.status,
                        networkRequest: vi,
                        start: Si,
                        end: Pi,
                        url: Gi.url,
                        initiatorType: "fetch"
                      })
                    })
                  })).catch((() => {}))
                }
              }));
              return function(ii, ui) {
                return li.apply(this, arguments)
              }
            }()));
          return () => {
            mi()
          }
        }(Gi, ui, Ri)), NW = () => {
          mi = !1, null == Ii || Ii(), Si(), Pi(), NW = null
        }, NW
      }
      const KW = "$replay_override_sampling",
        cW = "$replay_override_linked_flag",
        oW = "$replay_override_url_trigger",
        FW = "$replay_override_event_trigger",
        xW = "$session_is_sampled",
        aW = "$session_recording_url_trigger_activated_session",
        AW = "$session_recording_event_trigger_activated_session",
        MW = "$posthog_sr_group_event_trigger_",
        bW = "$posthog_sr_group_url_trigger_",
        JW = "$sess_rec_flush_size",
        wW = "$sdk_debug_replay_event_trigger_status",
        BW = "$sdk_debug_replay_linked_flag_trigger_status",
        pW = "$sdk_debug_replay_matched_recording_trigger_groups",
        LW = "$sdk_debug_replay_pending_trigger_conditions",
        CW = "$sdk_debug_replay_remote_trigger_matching_config",
        im = "$sdk_debug_replay_trigger_groups_count",
        um = "$sdk_debug_replay_url_trigger_status",
        Um = "$sdk_debug_rrweb_attached",
        em = "$sdk_debug_rrweb_start_attempted",
        Rm = "$session_recording_start_reason",
        Wm = "disabled",
        mm = "sampled",
        lm = "active",
        Gm = "buffering",
        Im = "paused",
        Sm = "rrweb_error",
        Pm = "trigger_activated",
        Dm = "trigger_pending",
        Zm = "trigger_disabled";

      function Xm(ii, ui, Ui, ei, Ri, Wi) {
        return 0 === ui ? Zm : (null == ii ? void 0 : ii.get_property(Ui ? ei + Ui : Ri)) === Wi ? Pm : Dm
      }

      function Qm(ii, ui, Ui) {
        return ui.some((ui => {
          var ei;
          return "regex" === ui.matching && (null !== (ei = null == Ui ? void 0 : Ui.get(ui.url)) && void 0 !== ei ? ei : new RegExp(ui.url)).test(ii)
        }))
      }

      function zm(ii) {
        return ii.includes("trigger_activated") ? Pm : ii.includes("trigger_pending") ? Dm : Zm
      }

      function Ym(ii) {
        const ui = new Set(ii);
        switch (ui.delete(Zm), ui.size) {
          case 0:
            return Zm;
          case 1:
            return Array.from(ui)[0];
          default:
            return Dm
        }
      }
      var dm = class {
          constructor(ii) {
            this.q = ii
          }
          triggerStatus(ii) {
            return zm(this.q.map((ui => ui.triggerStatus(ii))))
          }
          triggerStatusNoSideEffects(ii) {
            return zm(this.q.map((ui => ui.triggerStatusNoSideEffects(ii))))
          }
          stop() {
            this.q.forEach((ii => ii.stop()))
          }
        },
        sm = class {
          constructor(ii) {
            this.q = ii
          }
          triggerStatus(ii) {
            return Ym(this.q.map((ui => ui.triggerStatus(ii))))
          }
          triggerStatusNoSideEffects(ii) {
            return Ym(this.q.map((ui => ui.triggerStatusNoSideEffects(ii))))
          }
          stop() {
            this.q.forEach((ii => ii.stop()))
          }
        },
        Om = class {
          triggerStatus() {
            return this.triggerStatusNoSideEffects()
          }
          triggerStatusNoSideEffects() {
            return Pm
          }
          stop() {}
        };
      const tm = ii => "sessionRecording" in ii;
      var Tm = class {
          constructor(ii, ui) {
            this._instance = ii, this.j = [], this.B = [], this.H = new Map, this.U = new Map, this.W = "", this.urlBlocked = !1, this.V = ui
          }
          onConfig(ii) {
            var ui, Ui;
            this.j = (tm(ii) ? PR(ii.sessionRecording) ? null === (ui = ii.sessionRecording) || void 0 === ui ? void 0 : ui.urlTriggers : [] : null == ii ? void 0 : ii.urlTriggers) || [], this.B = (tm(ii) ? PR(ii.sessionRecording) ? null === (Ui = ii.sessionRecording) || void 0 === Ui ? void 0 : Ui.urlBlocklist : [] : null == ii ? void 0 : ii.urlBlocklist) || [], this.G()
          }
          G() {
            this.H.clear(), this.U.clear();
            for (const ii of this.j)
              if ("regex" === ii.matching && !this.H.has(ii.url)) try {
                this.H.set(ii.url, new RegExp(ii.url))
              } catch (ui) {
                HR.error("Invalid URL trigger regex pattern:", ii.url, ui)
              }
            for (const ii of this.B)
              if ("regex" === ii.matching && !this.U.has(ii.url)) try {
                this.U.set(ii.url, new RegExp(ii.url))
              } catch (ui) {
                HR.error("Invalid URL blocklist regex pattern:", ii.url, ui)
              }
          }
          onRemoteConfig(ii) {
            this.onConfig(ii)
          }
          Z(ii) {
            return Xm(this._instance, this.j.length, this.V, bW, aW, ii)
          }
          triggerStatus(ii) {
            const ui = this.triggerStatusNoSideEffects(ii);
            return this._instance.register_for_session({
              [um]: ui
            }), ui
          }
          triggerStatusNoSideEffects(ii) {
            return this.Z(ii)
          }
          isCurrentUrlBlocked() {
            const ii = aR(this._instance);
            if (!ii) return !1;
            try {
              return Qm(ii, this.B, this.U)
            } catch (ii) {
              return !0
            }
          }
          checkUrlBlocklist(ii, ui) {
            const Ui = aR(this._instance);
            if (!Ui) return;
            if (Ui === this.W) return;
            this.W = Ui;
            const ei = this.urlBlocked,
              Ri = Qm(Ui, this.B, this.U);
            ei && Ri || (Ri && !ei ? ii() : !Ri && ei && ui())
          }
          checkUrlTriggerConditions(ii, ui, Ui, ei) {
            const Ri = aR(this._instance);
            if (!Ri) return;
            if (Ri === this.W) return;
            this.W = Ri;
            const Wi = this.urlBlocked,
              mi = Qm(Ri, this.B, this.U);
            mi && !Wi ? ii() : !mi && Wi && ui();
            const li = this.Z(ei) === Pm,
              Gi = Qm(Ri, this.j, this.H);
            !li && Gi && Ui("url", Ri)
          }
          stop() {
            this.W = ""
          }
        },
        qm = class {
          constructor(ii) {
            this._instance = ii, this.linkedFlag = null, this.linkedFlagSeen = !1, this.J = () => {}
          }
          triggerStatus() {
            const ii = this.triggerStatusNoSideEffects();
            return this._instance.register_for_session({
              [BW]: ii
            }), ii
          }
          triggerStatusNoSideEffects() {
            let ii = Dm;
            return QR(this.linkedFlag) && (ii = Zm), this.linkedFlagSeen && (ii = Pm), ii
          }
          onConfig(ii, ui) {
            var Ui;
            if (this.linkedFlag = (tm(ii) ? PR(ii.sessionRecording) ? null === (Ui = ii.sessionRecording) || void 0 === Ui ? void 0 : Ui.linkedFlag : null : null == ii ? void 0 : ii.linkedFlag) || null, !QR(this.linkedFlag) && !this.linkedFlagSeen) {
              const ii = ZR(this.linkedFlag) ? this.linkedFlag : this.linkedFlag.flag,
                Ui = ZR(this.linkedFlag) ? null : this.linkedFlag.variant;
              this.J = this._instance.onFeatureFlags(((ei, Ri) => {
                let Wi = !1;
                if (PR(Ri) && ii in Ri) {
                  const ui = Ri[ii];
                  Wi = YR(ui) ? !0 === ui : Ui ? ui === Ui : !!ui
                }
                const mi = Wi && !this.linkedFlagSeen;
                this.linkedFlagSeen = Wi, mi && ui(ii, Ui)
              }))
            }
          }
          onRemoteConfig(ii, ui) {
            this.onConfig(ii, ui)
          }
          stop() {
            this.J()
          }
        },
        hm = class {
          constructor(ii, ui) {
            this._instance = ii, this.K = [], this.V = ui
          }
          onConfig(ii) {
            var ui;
            this.K = (tm(ii) ? PR(ii.sessionRecording) ? null === (ui = ii.sessionRecording) || void 0 === ui ? void 0 : ui.eventTriggers : [] : null == ii ? void 0 : ii.eventTriggers) || []
          }
          onRemoteConfig(ii) {
            this.onConfig(ii)
          }
          X(ii) {
            return Xm(this._instance, this.K.length, this.V, MW, AW, ii)
          }
          triggerStatus(ii) {
            const ui = this.triggerStatusNoSideEffects(ii);
            return this._instance.register_for_session({
              [wW]: ui
            }), ui
          }
          triggerStatusNoSideEffects(ii) {
            return this.X(ii)
          }
          checkEventTriggerConditions(ii, ui, Ui) {
            if (0 === this.K.length) return;
            const ei = this.X(Ui) === Pm,
              Ri = this.K.includes(ii);
            !ei && Ri && ui("event", ii)
          }
          stop() {}
        },
        gm = class {
          constructor(ii, ui, Ui) {
            if (this._instance = ii, this.group = ui, this.Y = new Tm(ii, ui.id), this.tt = new hm(ii, ui.id), this.et = new qm(ii), ui.conditions.events && ui.conditions.events.length > 0 || ui.conditions.urls && ui.conditions.urls.length > 0 || ui.conditions.flag) {
              const ii = (ui.conditions.events || []).map((ii => ii.name)),
                ei = {
                  urlTriggers: ui.conditions.urls || [],
                  eventTriggers: ii,
                  linkedFlag: ui.conditions.flag || null,
                  urlBlocklist: []
                };
              this.Y.onConfig(ei), this.tt.onConfig(ei), this.et.onConfig(ei, Ui);
              const Ri = [this.tt, this.Y, this.et];
              this.nt = "any" === ui.conditions.matchType ? new dm(Ri) : new sm(Ri)
            } else this.nt = new Om
          }
          triggerStatus(ii) {
            return this.nt.triggerStatus(ii)
          }
          triggerStatusNoSideEffects(ii) {
            return this.nt.triggerStatusNoSideEffects(ii)
          }
          getPendingTriggerConditions(ii) {
            return "trigger_pending" !== this.triggerStatusNoSideEffects(ii) ? [] : [{
              label: "URL condition not matched",
              status: this.Y.triggerStatusNoSideEffects(ii)
            }, {
              label: "event condition not matched",
              status: this.tt.triggerStatusNoSideEffects(ii)
            }, {
              label: "linked flag condition not matched",
              status: this.et.triggerStatusNoSideEffects()
            }].filter((ii => {
              let {
                status: ui
              } = ii;
              return ui === Dm
            })).map((ii => {
              let {
                label: ui
              } = ii;
              return ui
            }))
          }
          checkEventTriggerConditions(ii, ui, Ui) {
            this.tt.checkEventTriggerConditions(ii, ui, Ui)
          }
          checkUrlTriggerConditions(ii, ui, Ui, ei) {
            this.Y.checkUrlTriggerConditions(ii, ui, Ui, ei)
          }
          activateTrigger(ii, ui) {
            var Ui;
            const ei = "url" === ii ? bW + this.group.id : MW + this.group.id;
            null === (Ui = this._instance.persistence) || void 0 === Ui || Ui.register({
              [ei]: ui
            })
          }
          stop() {
            this.Y.stop(), this.tt.stop(), this.et.stop()
          }
        };

      function rm(ii) {
        if (ii.rrwebError) return Sm;
        if (!ii.receivedFlags) return Gm;
        if (!ii.isRecordingEnabled) return Wm;
        if (ii.urlTriggerMatching.urlBlocked) return Im;
        const ui = !0 === ii.isSampled,
          Ui = new dm([ii.eventTriggerMatching, ii.urlTriggerMatching, ii.linkedFlagMatching]).triggerStatus(ii.sessionId);
        return ui ? mm : "trigger_activated" === Ui ? lm : "trigger_pending" === Ui ? Gm : !1 === ii.isSampled ? Wm : lm
      }

      function km(ii) {
        if (ii.rrwebError) return Sm;
        if (!ii.receivedFlags) return Gm;
        if (!ii.isRecordingEnabled) return Wm;
        if (ii.urlTriggerMatching.urlBlocked) return Im;
        const ui = new sm([ii.eventTriggerMatching, ii.urlTriggerMatching, ii.linkedFlagMatching]).triggerStatus(ii.sessionId),
          Ui = ui !== Zm,
          ei = YR(ii.isSampled);
        return Ui && "trigger_pending" === ui ? Gm : Ui && "trigger_disabled" === ui || ei && !ii.isSampled ? Wm : !0 === ii.isSampled ? mm : lm
      }

      function jm() {
        const ii = [];
        return function(ui, Ui) {
          if (PR(Ui) || vR(Ui)) {
            for (; ii.length > 0 && ii[ii.length - 1] !== this;) ii.pop();
            return ii.includes(Ui) ? "[Circular]" : (ii.push(Ui), Ui)
          }
          return Ui
        }
      }

      function nm(ii) {
        try {
          const ui = JSON.stringify(ii, jm());
          return ui ? new Blob([ui]).size : 0
        } catch (ii) {
          return -1
        }
      }

      function Vm(ii) {
        if (XR(ii)) return 4;
        if (DR(ii)) return 0;
        switch (typeof ii) {
          case "string":
            return ii.length + 2;
          case "number":
            return String(ii).length;
          case "boolean":
            return ii ? 4 : 5;
          case "object": {
            if (vR(ii)) {
              let ui = 2;
              for (let Ui = 0; ii.length > Ui; Ui++) {
                Ui > 0 && (ui += 1);
                const ei = ii[Ui];
                ui += DR(ei) || XR(ei) ? 4 : Vm(ei)
              }
              return ui
            }
            const ui = ii;
            let Ui = 2,
              ei = !0;
            for (const ii in ui) {
              if (!{}.hasOwnProperty.call(ui, ii)) continue;
              const Ri = ui[ii];
              DR(Ri) || (ei || (Ui += 1), ei = !1, Ui += ii.length + 3 + Vm(Ri))
            }
            return Ui
          }
          default:
            return 0
        }
      }

      function Hm(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 6606028.8;
        if (ii.size >= ui && ii.data.length > 1) {
          const ui = Math.floor(ii.data.length / 2),
            Ui = ii.sizes.slice(0, ui),
            ei = ii.sizes.slice(ui);
          return [Hm({
            size: Ui.reduce(((ii, ui) => ii + ui), 0),
            data: ii.data.slice(0, ui),
            sizes: Ui,
            sessionId: ii.sessionId,
            windowId: ii.windowId
          }), Hm({
            size: ei.reduce(((ii, ui) => ii + ui), 0),
            data: ii.data.slice(ui),
            sizes: ei,
            sessionId: ii.sessionId,
            windowId: ii.windowId
          })].flatMap((ii => ii))
        }
        return [ii]
      }
      var Em = Uint8Array,
        fm = Uint16Array,
        Nm = Uint32Array,
        ym = new Em([0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0, 0, 0, 0]),
        Km = new Em([0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13, 0, 0]),
        cm = new Em([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]),
        om = function(ii, ui) {
          for (var Ui = new fm(31), ei = 0; 31 > ei; ++ei) Ui[ei] = ui += 1 << ii[ei - 1];
          var Ri = new Nm(Ui[30]);
          for (ei = 1; 30 > ei; ++ei)
            for (var Wi = Ui[ei]; Ui[ei + 1] > Wi; ++Wi) Ri[Wi] = Wi - Ui[ei] << 5 | ei;
          return [Ui, Ri]
        },
        Fm = om(ym, 2),
        xm = Fm[1];
      Fm[0][28] = 258, xm[258] = 28;
      for (var am = om(Km, 0)[1], Am = new fm(32768), Mm = 0; 32768 > Mm; ++Mm) {
        var bm = (43690 & Mm) >>> 1 | (21845 & Mm) << 1;
        Am[Mm] = ((65280 & (bm = (61680 & (bm = (52428 & bm) >>> 2 | (13107 & bm) << 2)) >>> 4 | (3855 & bm) << 4)) >>> 8 | (255 & bm) << 8) >>> 1
      }
      var Jm = function(ii, ui, Ui) {
          for (var ei = ii.length, Ri = 0, Wi = new fm(ui); ei > Ri; ++Ri) ++Wi[ii[Ri] - 1];
          var mi, li = new fm(ui);
          for (Ri = 0; ui > Ri; ++Ri) li[Ri] = li[Ri - 1] + Wi[Ri - 1] << 1;
          if (Ui) {
            mi = new fm(1 << ui);
            var Gi = 15 - ui;
            for (Ri = 0; ei > Ri; ++Ri)
              if (ii[Ri])
                for (var Ii = Ri << 4 | ii[Ri], vi = ui - ii[Ri], Si = li[ii[Ri] - 1]++ << vi, Pi = Si | (1 << vi) - 1; Pi >= Si; ++Si) mi[Am[Si] >>> Gi] = Ii
          } else
            for (mi = new fm(ei), Ri = 0; ei > Ri; ++Ri) mi[Ri] = Am[li[ii[Ri] - 1]++] >>> 15 - ii[Ri];
          return mi
        },
        wm = new Em(288);
      for (Mm = 0; 144 > Mm; ++Mm) wm[Mm] = 8;
      for (Mm = 144; 256 > Mm; ++Mm) wm[Mm] = 9;
      for (Mm = 256; 280 > Mm; ++Mm) wm[Mm] = 7;
      for (Mm = 280; 288 > Mm; ++Mm) wm[Mm] = 8;
      var Bm = new Em(32);
      for (Mm = 0; 32 > Mm; ++Mm) Bm[Mm] = 5;
      var pm = Jm(wm, 9, 0),
        Lm = Jm(Bm, 5, 0),
        Cm = function(ii) {
          return (ii / 8 | 0) + (7 & ii && 1)
        },
        il = function(ii, ui, Ui) {
          (null == ui || 0 > ui) && (ui = 0), (null == Ui || Ui > ii.length) && (Ui = ii.length);
          var ei = new(ii instanceof fm ? fm : ii instanceof Nm ? Nm : Em)(Ui - ui);
          return ei.set(ii.subarray(ui, Ui)), ei
        },
        ul = function(ii, ui, Ui) {
          var ei = ui / 8 | 0;
          ii[ei] |= Ui <<= 7 & ui, ii[ei + 1] |= Ui >>> 8
        },
        Ul = function(ii, ui, Ui) {
          var ei = ui / 8 | 0;
          ii[ei] |= Ui <<= 7 & ui, ii[ei + 1] |= Ui >>> 8, ii[ei + 2] |= Ui >>> 16
        },
        el = function(ii, ui) {
          for (var Ui = [], ei = 0; ii.length > ei; ++ei) ii[ei] && Ui.push({
            s: ei,
            f: ii[ei]
          });
          var Ri = Ui.length,
            Wi = Ui.slice();
          if (!Ri) return [new Em(0), 0];
          if (1 == Ri) {
            var mi = new Em(Ui[0].s + 1);
            return mi[Ui[0].s] = 1, [mi, 1]
          }
          Ui.sort((function(ii, ui) {
            return ii.f - ui.f
          })), Ui.push({
            s: -1,
            f: 25001
          });
          var li = Ui[0],
            Gi = Ui[1],
            Ii = 0,
            vi = 1,
            Si = 2;
          for (Ui[0] = {
              s: -1,
              f: li.f + Gi.f,
              l: li,
              r: Gi
            }; vi != Ri - 1;) li = Ui[Ui[Si].f > Ui[Ii].f ? Ii++ : Si++], Gi = Ui[Ii != vi && Ui[Si].f > Ui[Ii].f ? Ii++ : Si++], Ui[vi++] = {
            s: -1,
            f: li.f + Gi.f,
            l: li,
            r: Gi
          };
          var Pi = Wi[0].s;
          for (ei = 1; Ri > ei; ++ei) Wi[ei].s > Pi && (Pi = Wi[ei].s);
          var Di = new fm(Pi + 1),
            Zi = Rl(Ui[vi - 1], Di, 0);
          if (Zi > ui) {
            ei = 0;
            var Xi = 0,
              Qi = Zi - ui,
              zi = 1 << Qi;
            for (Wi.sort((function(ii, ui) {
                return Di[ui.s] - Di[ii.s] || ii.f - ui.f
              })); Ri > ei; ++ei) {
              var Yi = Wi[ei].s;
              if (ui >= Di[Yi]) break;
              Xi += zi - (1 << Zi - Di[Yi]), Di[Yi] = ui
            }
            for (Xi >>>= Qi; Xi > 0;) {
              var di = Wi[ei].s;
              ui > Di[di] ? Xi -= 1 << ui - Di[di]++ - 1 : ++ei
            }
            for (; ei >= 0 && Xi; --ei) {
              var si = Wi[ei].s;
              Di[si] == ui && (--Di[si], ++Xi)
            }
            Zi = ui
          }
          return [new Em(Di), Zi]
        },
        Rl = function(ii, ui, Ui) {
          return -1 == ii.s ? Math.max(Rl(ii.l, ui, Ui + 1), Rl(ii.r, ui, Ui + 1)) : ui[ii.s] = Ui
        },
        Wl = function(ii) {
          for (var ui = ii.length; ui && !ii[--ui];);
          for (var Ui = new fm(++ui), ei = 0, Ri = ii[0], Wi = 1, mi = function(ii) {
              Ui[ei++] = ii
            }, li = 1; ui >= li; ++li)
            if (ii[li] == Ri && li != ui) ++Wi;
            else {
              if (!Ri && Wi > 2) {
                for (; Wi > 138; Wi -= 138) mi(32754);
                Wi > 2 && (mi(Wi > 10 ? Wi - 11 << 5 | 28690 : Wi - 3 << 5 | 12305), Wi = 0)
              } else if (Wi > 3) {
                for (mi(Ri), --Wi; Wi > 6; Wi -= 6) mi(8304);
                Wi > 2 && (mi(Wi - 3 << 5 | 8208), Wi = 0)
              }
              for (; Wi--;) mi(Ri);
              Wi = 1, Ri = ii[li]
            } return [Ui.subarray(0, ei), ui]
        },
        ml = function(ii, ui) {
          for (var Ui = 0, ei = 0; ui.length > ei; ++ei) Ui += ii[ei] * ui[ei];
          return Ui
        },
        ll = function(ii, ui, Ui) {
          var ei = Ui.length,
            Ri = Cm(ui + 2);
          ii[Ri] = 255 & ei, ii[Ri + 1] = ei >>> 8, ii[Ri + 2] = 255 ^ ii[Ri], ii[Ri + 3] = 255 ^ ii[Ri + 1];
          for (var Wi = 0; ei > Wi; ++Wi) ii[Ri + Wi + 4] = Ui[Wi];
          return 8 * (Ri + 4 + ei)
        },
        Gl = function(ii, ui, Ui, ei, Ri, Wi, mi, li, Gi, Ii, vi) {
          ul(ui, vi++, Ui), ++Ri[256];
          for (var Si = el(Ri, 15), Pi = Si[0], Di = Si[1], Zi = el(Wi, 15), Xi = Zi[0], Qi = Zi[1], zi = Wl(Pi), Yi = zi[0], di = zi[1], si = Wl(Xi), Oi = si[0], ti = si[1], Ti = new fm(19), qi = 0; Yi.length > qi; ++qi) Ti[31 & Yi[qi]]++;
          for (qi = 0; Oi.length > qi; ++qi) Ti[31 & Oi[qi]]++;
          for (var gi = el(Ti, 7), ri = gi[0], ki = gi[1], ji = 19; ji > 4 && !ri[cm[ji - 1]]; --ji);
          var ni, Vi, Hi, Ei, fi = Ii + 5 << 3,
            Ni = ml(Ri, wm) + ml(Wi, Bm) + mi,
            yi = ml(Ri, Pi) + ml(Wi, Xi) + mi + 14 + 3 * ji + ml(Ti, ri) + (2 * Ti[16] + 3 * Ti[17] + 7 * Ti[18]);
          if (Ni >= fi && yi >= fi) return ll(ui, vi, ii.subarray(Gi, Gi + Ii));
          if (ul(ui, vi, 1 + (Ni > yi)), vi += 2, Ni > yi) {
            ni = Jm(Pi, Di, 0), Vi = Pi, Hi = Jm(Xi, Qi, 0), Ei = Xi;
            var Ki = Jm(ri, ki, 0);
            for (ul(ui, vi, di - 257), ul(ui, vi + 5, ti - 1), ul(ui, vi + 10, ji - 4), vi += 14, qi = 0; ji > qi; ++qi) ul(ui, vi + 3 * qi, ri[cm[qi]]);
            vi += 3 * ji;
            for (var ci = [Yi, Oi], oi = 0; 2 > oi; ++oi) {
              var Fi = ci[oi];
              for (qi = 0; Fi.length > qi; ++qi) ul(ui, vi, Ki[xi = 31 & Fi[qi]]), vi += ri[xi], xi > 15 && (ul(ui, vi, Fi[qi] >>> 5 & 127), vi += Fi[qi] >>> 12)
            }
          } else ni = pm, Vi = wm, Hi = Lm, Ei = Bm;
          for (qi = 0; li > qi; ++qi)
            if (ei[qi] > 255) {
              var xi;
              Ul(ui, vi, ni[257 + (xi = ei[qi] >>> 18 & 31)]), vi += Vi[xi + 257], xi > 7 && (ul(ui, vi, ei[qi] >>> 23 & 31), vi += ym[xi]);
              var ai = 31 & ei[qi];
              Ul(ui, vi, Hi[ai]), vi += Ei[ai], ai > 3 && (Ul(ui, vi, ei[qi] >>> 5 & 8191), vi += Km[ai])
            } else Ul(ui, vi, ni[ei[qi]]), vi += Vi[ei[qi]];
          return Ul(ui, vi, ni[256]), vi + Vi[256]
        },
        Il = new Nm([65540, 131080, 131088, 131104, 262176, 1048704, 1048832, 2114560, 2117632]),
        vl = (new Em(0), function() {
          for (var ii = new Nm(256), ui = 0; 256 > ui; ++ui) {
            for (var Ui = ui, ei = 9; --ei;) Ui = (1 & Ui && 3988292384) ^ Ui >>> 1;
            ii[ui] = Ui
          }
          return ii
        }()),
        Sl = function(ii, ui, Ui) {
          for (; Ui; ++ui) ii[ui] = Ui, Ui >>>= 8
        };

      function Pl(ii, ui) {
        var Ui = "";
        if (!ui && "undefined" != typeof TextDecoder) return (new TextDecoder).decode(ii);
        for (var ei = 0; ii.length > ei;) {
          var Ri = ii[ei++];
          128 > Ri || ui ? Ui += String.fromCharCode(Ri) : 224 > Ri ? Ui += String.fromCharCode((31 & Ri) << 6 | 63 & ii[ei++]) : 240 > Ri ? Ui += String.fromCharCode((15 & Ri) << 12 | (63 & ii[ei++]) << 6 | 63 & ii[ei++]) : (Ri = ((15 & Ri) << 18 | (63 & ii[ei++]) << 12 | (63 & ii[ei++]) << 6 | 63 & ii[ei++]) - 65536, Ui += String.fromCharCode(55296 | Ri >> 10, 56320 | 1023 & Ri))
        }
        return Ui
      }
      var Dl = class {
        constructor(ii) {
          let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          var Ui, ei, Ri, Wi;
          this._rrweb = ii, this.it = ui, this.rt = {}, this.ot = Date.now(), this.st = -1 / 0, this.ut = () => {
            const ii = Date.now(),
              ui = ii - this.ot;
            ui > 0 ? (this.ct = Math.min(this.dt, this.ct + ui / 1e3 * this.ht), this.ot = ii) : this.ot = ii
          }, this.ft = ii => {
            if (!this.rt[ii]) {
              var ui, Ui;
              this.rt[ii] = !0;
              const ei = this.vt(ii);
              null === (ui = (Ui = this.it).onBlockedNode) || void 0 === ui || ui.call(Ui, ii, ei)
            }
          }, this.yt = ii => {
            const ui = this.vt(ii);
            if ("svg" !== (null == ui ? void 0 : ui.nodeName) && ui instanceof Element) {
              const ii = ui.closest("svg");
              if (ii) return [this._rrweb.mirror.getId(ii), ii]
            }
            return [ii, ui]
          }, this.vt = ii => this._rrweb.mirror.getNode(ii), this.bt = ii => {
            var ui, Ui, ei, Ri, Wi, mi, li, Gi;
            return (null !== (ui = null === (Ui = ii.removes) || void 0 === Ui ? void 0 : Ui.length) && void 0 !== ui ? ui : 0) + (null !== (ei = null === (Ri = ii.attributes) || void 0 === Ri ? void 0 : Ri.length) && void 0 !== ei ? ei : 0) + (null !== (Wi = null === (mi = ii.texts) || void 0 === mi ? void 0 : mi.length) && void 0 !== Wi ? Wi : 0) + (null !== (li = null === (Gi = ii.adds) || void 0 === Gi ? void 0 : Gi.length) && void 0 !== li ? li : 0)
          }, this.throttleMutations = ii => {
            if (3 !== ii.type || 0 !== ii.data.source) return ii;
            const ui = ii.data,
              Ui = this.bt(ui);
            if (ui.attributes) {
              const ii = ui.attributes.length;
              ui.attributes = ui.attributes.filter((ii => {
                const [ui] = this.yt(ii.id);
                return !this.wt.consumeRateLimit(ui) && ii
              }));
              const Ui = ii - ui.attributes.length;
              var ei, Ri;
              Ui > 0 && (null === (ei = (Ri = this.it).onDroppedAttributeMutations) || void 0 === ei || ei.call(Ri, Ui))
            }
            const Wi = this.bt(ui);
            if (0 === Wi && Ui !== Wi) return;
            if (this.kt) return ii;
            this.ut();
            const mi = Vm(ii);
            var li, Gi;
            return mi > this.ct ? (null === (li = (Gi = this.it).onDroppedOversizedMutation) || void 0 === li || li.call(Gi, mi), void this._t()) : (this.ct -= mi, ii)
          }, this._t = () => {
            if (this.St) return;
            const ii = Math.max(0, this.xt - (Date.now() - this.st));
            this.St = setTimeout((() => {
              var ii, ui;
              this.St = void 0, this.st = Date.now(), null === (ii = (ui = this.it).requestFullSnapshot) || void 0 === ii || ii.call(ui)
            }), ii)
          }, this.wt = new OR({
            bucketSize: null !== (Ui = this.it.bucketSize) && void 0 !== Ui ? Ui : 100,
            refillRate: null !== (ei = this.it.refillRate) && void 0 !== ei ? ei : 10,
            refillInterval: 1e3,
            I: this.ft,
            A: HR
          }), this.dt = null !== (Ri = this.it.bytesBucketSize) && void 0 !== Ri ? Ri : 0, this.ht = null !== (Wi = this.it.bytesRefillRate) && void 0 !== Wi ? Wi : 25600, this.kt = !Number.isFinite(this.dt) || 0 >= this.dt, this.ct = this.dt;
          const mi = this.it.resyncIntervalMs;
          this.xt = zR(mi) && Number.isFinite(mi) && mi > 0 ? mi : 3e5
        }
        reset() {
          this.rt = {}, this.St && (clearTimeout(this.St), this.St = void 0), this.st = Date.now()
        }
        stop() {
          this.wt.stop(), this.reset(), this.ct = this.dt, this.ot = Date.now(), this.st = -1 / 0
        }
      };
      Math.trunc || (Math.trunc = function(ii) {
        return 0 > ii ? Math.ceil(ii) : Math.floor(ii)
      }), Number.isInteger || (Number.isInteger = function(ii) {
        return zR(ii) && isFinite(ii) && Math.floor(ii) === ii
      }), uR && !DR(uR.crypto) && crypto;
      let Zl = null;
      const Xl = {
        At() {
          if (!XR(Zl)) return Zl;
          if (Zl = !0, DR(uR)) Zl = !1;
          else try {
            const ii = "__support__";
            Xl.$t(ii, "xyz"), '"xyz"' !== Xl.Ot(ii) && (Zl = !1), Xl.Pt(ii)
          } catch (ii) {
            Zl = !1
          }
          return Zl
        },
        Lt(ii) {
          HR.error("sessionStorage error: ", ii)
        },
        Ot(ii) {
          try {
            return null == uR ? void 0 : uR.sessionStorage.getItem(ii)
          } catch (ii) {
            Xl.Lt(ii)
          }
          return null
        },
        Dt(ii) {
          try {
            return JSON.parse(Xl.Ot(ii)) || null
          } catch (ii) {}
          return null
        },
        $t(ii, ui) {
          try {
            return null == uR || uR.sessionStorage.setItem(ii, JSON.stringify(ui)), !0
          } catch (ii) {
            Xl.Lt(ii)
          }
          return !1
        },
        Pt(ii) {
          try {
            null == uR || uR.sessionStorage.removeItem(ii)
          } catch (ii) {
            Xl.Lt(ii)
          }
        }
      };
      nR.DEBUG = !1, nR.LIB_VERSION = "1.438.7", nR.LIB_NAME = "web";
      var Ql = nR,
        zl = class {
          constructor(ii) {
            if (!ii.persistence) throw new Error("it is not valid to not have persistence and be this far into setting up the application");
            this.Ft = ii.get_property.bind(ii), this.Nt = ii.persistence.set_property.bind(ii.persistence)
          }
          trackSize(ii, ui) {
            this.Nt(JW, {
              sessionId: ii,
              size: this.currentTrackedSize(ii) + ui
            })
          }
          currentTrackedSize(ii) {
            const ui = this.Ft(JW);
            return PR(Ui = ui) && ZR(Ui.sessionId) && zR(Ui.size) && ui.sessionId === ii ? ui.size : 0;
            var Ui
          }
        };

      function Yl(ii, ui) {
        return function(ii) {
          let ui = 0;
          for (let Ui = 0; ii.length > Ui; Ui++) ui = (ui << 5) - ui + ii.charCodeAt(Ui), ui |= 0;
          return Math.abs(ui)
        }(ii) % 100 < sR(100 * ui, 0, 100, HR)
      }
      const dl = (ii, ui) => {
          if (!(ii => {
              try {
                new RegExp(ii)
              } catch (ii) {
                return !1
              }
              return !0
            })(ui)) return !1;
          try {
            return new RegExp(ui).test(ii)
          } catch (ii) {
            return !1
          }
        },
        sl = ii => ii.toLowerCase(),
        Ol = {
          exact: (ii, ui) => ui.some((ui => ii.some((ii => ui === ii)))),
          is_not: (ii, ui) => ui.every((ui => ii.every((ii => ui !== ii)))),
          regex: (ii, ui) => ui.some((ui => ii.some((ii => dl(ui, ii))))),
          not_regex: (ii, ui) => ui.every((ui => ii.every((ii => !dl(ui, ii))))),
          icontains: (ii, ui) => ui.map(sl).some((ui => ii.map(sl).some((ii => ui.includes(ii))))),
          not_icontains: (ii, ui) => ui.map(sl).every((ui => ii.map(sl).every((ii => !ui.includes(ii))))),
          gt: (ii, ui) => ui.some((ui => {
            const Ui = parseFloat(ui);
            return !isNaN(Ui) && ii.some((ii => Ui > parseFloat(ii)))
          })),
          lt: (ii, ui) => ui.some((ui => {
            const Ui = parseFloat(ui);
            return !isNaN(Ui) && ii.some((ii => Ui < parseFloat(ii)))
          }))
        },
        tl = new Set(["is_not", "not_icontains", "not_regex"]);

      function Tl(ii, ui, Ui) {
        return !ii || 0 === ii.length || ii.every((ii => {
          const ei = "person" === ii.type ? Ui : ui,
            Ri = null == ei ? void 0 : ei[ii.key],
            Wi = ii.operator || "exact";
          if (DR(Ri) || XR(Ri)) return tl.has(Wi);
          const mi = Ol[Wi];
          return !!mi && !DR(ii.value) && !XR(ii.value) && mi(vR(ii.value) ? ii.value.map(String) : [String(ii.value)], vR(Ri) ? Ri.map(String) : [String(Ri)])
        }))
      }
      const ql = ER("[SessionRecording]");

      function hl(ii, ui) {
        return ui ? ii : "!" + ii
      }

      function gl(ii, ui) {
        return ii === ui || ii !== "!" + ui && null
      }
      var rl = class {
          constructor(ii, ui, Ui, ei, Ri, Wi, mi) {
            this._instance = ii, this.Y = ui, this.tt = Ui, this.et = ei, this.qt = Ri, this.jt = Wi, this.Bt = mi, this.zt = null, this.Ht = km
          }
          onRemoteConfig(ii) {
            this.zt = zR(ii.sampleRate) ? ii.sampleRate : null, "any" === ii.triggerMatchType ? (this.Ut = new dm([this.tt, this.Y]), this.Ht = rm) : (this.Ut = new sm([this.tt, this.Y]), this.Ht = km), this._instance.register_for_session({
              [CW]: ii.triggerMatchType
            }), this.Y.onConfig(ii), this.tt.onConfig(ii), this.et.onConfig(ii, ((ii, ui) => {
              this.qt("linked_flag_matched", {
                flag: ii,
                variant: ui
              }), this.Bt()
            }))
          }
          getStatus(ii) {
            return this.Ht({
              receivedFlags: !0,
              isRecordingEnabled: !0,
              isSampled: ii.isSampled,
              rrwebError: ii.rrwebError,
              urlTriggerMatching: ii.urlTriggerMatching,
              eventTriggerMatching: ii.eventTriggerMatching,
              linkedFlagMatching: ii.linkedFlagMatching,
              sessionId: ii.sessionId
            })
          }
          getMinimumDuration(ii) {
            const ui = this._instance.get_property("$session_recording_remote_config"),
              Ui = null == ui ? void 0 : ui.minimumDurationMilliseconds;
            return zR(Ui) ? Ui : null
          }
          checkUrlTriggers(ii, ui, Ui, ei) {
            this.Y.checkUrlTriggerConditions(ui, Ui, ei, ii)
          }
          setupEventTriggerListeners(ii, ui, Ui) {
            if (0 !== this.tt.K.length && QR(this.Wt)) return this.Wt = ii((ii => {
              try {
                this.tt.checkEventTriggerConditions(ii.event, Ui, ui)
              } catch (ii) {
                ql.error("Could not activate event trigger", ii)
              }
            })), this.Wt
          }
          makeSamplingDecisions(ii) {
            var ui;
            const Ui = this.zt;
            var ei, Ri;
            if (!zR(Ui)) return null === (ei = this._instance.persistence) || void 0 === ei || ei.unregister("$session_is_sampled"), void(null === (Ri = this._instance.persistence) || void 0 === Ri || Ri.unregister("$replay_sample_rate"));
            const Wi = this._instance.get_property(xW),
              mi = this._instance.get_property("$replay_sample_rate"),
              li = gl(Wi, ii),
              Gi = zR(mi) && mi !== Ui,
              Ii = DR(mi) && Wi === ii,
              vi = Gi || Ii || !YR(li),
              Si = vi ? Yl(ii, Ui) : li;
            vi && (Si ? this.qt("sampled") : ql.warn(`Sample rate (${Ui}) has determined that this sessionId (${ii}) will not be sent to the server.`)), null === (ui = this._instance.persistence) || void 0 === ui || ui.register({
              $session_is_sampled: hl(ii, Si),
              $replay_sample_rate: XR(mi) && Wi === ii ? null : Ui
            })
          }
          ensureSamplingDecision(ii) {
            if (!zR(this.zt)) return;
            const ui = this._instance.get_property(xW);
            YR(gl(ui, ii)) || this.makeSamplingDecisions(ii)
          }
          onFlushComplete() {}
          clearConditionalRecordingPersistence() {
            var ii, ui, Ui, ei, Ri;
            null === (ii = this._instance.persistence) || void 0 === ii || ii.unregister("$session_recording_event_trigger_activated_session"), null === (ui = this._instance.persistence) || void 0 === ui || ui.unregister("$session_recording_url_trigger_activated_session"), null === (Ui = this._instance.persistence) || void 0 === Ui || Ui.unregister("$session_is_sampled"), null === (ei = this._instance.persistence) || void 0 === ei || ei.unregister("$replay_sample_rate"), null === (Ri = this._instance.persistence) || void 0 === Ri || Ri.unregister("$session_past_minimum_duration")
          }
          updateActiveTriggers(ii) {}
          hasPendingTriggers(ii) {
            var ui;
            return (null === (ui = this.Ut) || void 0 === ui ? void 0 : ui.triggerStatus(ii)) === Dm
          }
          getPendingTriggerConditions(ii) {
            return [{
              label: "URL condition not matched",
              status: this.Y.triggerStatusNoSideEffects(ii)
            }, {
              label: "event condition not matched",
              status: this.tt.triggerStatusNoSideEffects(ii)
            }, {
              label: "linked flag condition not matched",
              status: this.et.triggerStatusNoSideEffects()
            }].filter((ii => {
              let {
                status: ui
              } = ii;
              return ui === Dm
            })).map((ii => {
              let {
                label: ui
              } = ii;
              return ui
            }))
          }
          stop() {
            var ii;
            null === (ii = this.Wt) || void 0 === ii || ii.call(this), this.Wt = void 0, this.tt.stop(), this.Y.stop(), this.et.stop()
          }
        },
        kl = class {
          constructor(ii, ui, Ui, ei, Ri) {
            this._instance = ii, this.Y = ui, this.qt = Ui, this.Vt = ei, this.Bt = Ri, this.Gt = [], this.Qt = new Map, this.Zt = !1
          }
          onRemoteConfig(ii) {
            ii.triggerGroups && 0 !== ii.triggerGroups.length ? (this.Jt(ii.triggerGroups), this._instance.register_for_session({
              [CW]: "v2_trigger_groups",
              [im]: ii.triggerGroups.length
            }), this.Y.onConfig(ii)) : ql.warn("[V2Strategy] No trigger groups configured")
          }
          getStatus(ii) {
            return function(ii) {
              if (ii.rrwebError) return Sm;
              if (!ii.receivedFlags) return Gm;
              if (!ii.isRecordingEnabled) return Wm;
              if (ii.urlTriggerMatching.urlBlocked) return Im;
              const ui = ii.triggerGroupMatchers,
                Ui = ii.triggerGroupSamplingResults;
              if (0 === ui.length) return Wm;
              let ei = !1,
                Ri = !1;
              for (const Wi of ui) {
                const ui = Wi.triggerStatus(ii.sessionId);
                if ("trigger_activated" === ui) {
                  const ii = Wi.group.id,
                    ui = Ui.get(ii);
                  DR(ui) ? HR.warn("[V2 Triggers] Group activated but no sampling decision found", {
                    groupId: ii
                  }) : !0 === ui && (Ri = !0)
                } else "trigger_pending" === ui && (ei = !0)
              }
              return Ri ? mm : ei ? Gm : Wm
            }({
              receivedFlags: !0,
              isRecordingEnabled: !0,
              isSampled: ii.isSampled,
              rrwebError: ii.rrwebError,
              urlTriggerMatching: ii.urlTriggerMatching,
              eventTriggerMatching: ii.eventTriggerMatching,
              linkedFlagMatching: ii.linkedFlagMatching,
              sessionId: ii.sessionId,
              triggerGroupMatchers: this.Gt,
              triggerGroupSamplingResults: this.Qt,
              minimumDuration: this.getMinimumDuration(ii.sessionId)
            })
          }
          getMinimumDuration(ii) {
            let ui = null;
            for (const Ui of this.Gt)
              if ("trigger_activated" === Ui.triggerStatus(ii)) {
                const ii = Ui.group.minDurationMs;
                zR(ii) && (XR(ui) || ui > ii) && (ui = ii)
              } return ui
          }
          checkUrlTriggers(ii, ui, Ui, ei) {
            this.Y.checkUrlBlocklist(ui, Ui);
            for (const Ri of this.Gt) Ri.checkUrlTriggerConditions(ui, Ui, (ui => {
              this.Kt(Ri, void 0) && (Ri.activateTrigger(ui, ii), this.updateActiveTriggers(ii), this.Bt(ui))
            }), ii)
          }
          setupEventTriggerListeners(ii, ui, Ui) {
            return this.Wt = ii((ii => {
              var Ui;
              if (this.Zt) return ql.info("[SessionRecorder] Stopping trigger checks - initial buffer flushed"), null === (Ui = this.Wt) || void 0 === Ui || Ui.call(this), void(this.Wt = void 0);
              try {
                for (const Ui of this.Gt) Ui.checkEventTriggerConditions(ii.event, (ei => {
                  if (!this.Kt(Ui, ii.properties)) return;
                  const Ri = (Ui.group.conditions.events || []).filter((ui => ui.name === ii.event)),
                    Wi = this._instance.get_property(AR);
                  Ri.some((ui => !ui.properties || 0 === ui.properties.length || Tl(ui.properties, ii.properties, Wi))) && (Ui.activateTrigger(ei, ui), this.updateActiveTriggers(ui), this.Bt(ei))
                }), ui)
              } catch (ii) {
                ql.error("Could not activate event trigger for trigger groups", ii)
              }
            })), this.Wt
          }
          makeSamplingDecisions(ii) {
            for (const Ui of this.Gt) {
              var ui;
              const ei = Ui.group,
                Ri = ei.id,
                Wi = ei.sampleRate,
                mi = "$posthog_sr_group_sampling_" + Ri,
                li = this._instance.get_property(mi);
              let Gi = null,
                Ii = !1,
                vi = !1,
                Si = !1;
              if (PR(li)) {
                const ui = li.sessionId,
                  Ui = li.sampleRate,
                  ei = li.sampled;
                Ii = "string" == typeof ui && ui !== ii, vi = zR(Ui) && Ui !== Wi, Gi = ui === ii && zR(Ui) && Ui === Wi && YR(ei) ? ei : null
              } else Gi = li === ii || null, Ii = "string" == typeof li && li !== ii, Si = li === ii;
              const Pi = Ii || vi || Si || !YR(Gi),
                Di = Pi ? Yl(ii + Ri, Wi) : Gi;
              Pi && this.Vt("triggerGroupSamplingDecisionMade", {
                group_id: Ri,
                group_name: ei.name,
                sampleRate: Wi,
                isSampled: Di
              }), this.Qt.set(Ri, Di), null === (ui = this._instance.persistence) || void 0 === ui || ui.register({
                [mi]: {
                  sessionId: ii,
                  sampleRate: Wi,
                  sampled: Di
                }
              })
            }
            this.updateActiveTriggers(ii)
          }
          ensureSamplingDecision(ii) {}
          onFlushComplete() {
            this.Zt = !0
          }
          clearConditionalRecordingPersistence() {
            var ii, ui, Ui;
            null === (ii = this._instance.persistence) || void 0 === ii || ii.unregister("$session_is_sampled"), null === (ui = this._instance.persistence) || void 0 === ui || ui.unregister("$replay_sample_rate"), null === (Ui = this._instance.persistence) || void 0 === Ui || Ui.unregister("$session_past_minimum_duration");
            for (const mi of this.Gt) {
              var ei, Ri, Wi;
              const ii = mi.group.id;
              null === (ei = this._instance.persistence) || void 0 === ei || ei.unregister("$posthog_sr_group_event_trigger_" + ii), null === (Ri = this._instance.persistence) || void 0 === Ri || Ri.unregister("$posthog_sr_group_url_trigger_" + ii), null === (Wi = this._instance.persistence) || void 0 === Wi || Wi.unregister("$posthog_sr_group_sampling_" + ii)
            }
          }
          updateActiveTriggers(ii) {
            const ui = [];
            for (const Ui of this.Gt) {
              const ei = Ui.group,
                Ri = ei.id,
                Wi = "trigger_activated" === Ui.triggerStatus(ii),
                mi = !0 === this.Qt.get(Ri);
              Wi && ui.push({
                id: Ri,
                name: ei.name,
                matched: !0,
                sampled: mi
              })
            }
            this._instance.register_for_session({
              [pW]: ui
            })
          }
          hasPendingTriggers(ii) {
            for (const ui of this.Gt)
              if ("trigger_pending" === ui.triggerStatus(ii)) return !0;
            return !1
          }
          getPendingTriggerConditions(ii) {
            return this.Gt.flatMap((ui => "trigger_pending" !== ui.triggerStatusNoSideEffects(ii) ? [] : ui.getPendingTriggerConditions(ii).map((ii => `trigger group "${ui.group.name}": ${ii}`))))
          }
          stop() {
            var ii;
            null === (ii = this.Wt) || void 0 === ii || ii.call(this), this.Wt = void 0, this.Gt.forEach((ii => ii.stop())), this.Gt = [], this.Qt.clear(), this.Y.stop()
          }
          Kt(ii, ui) {
            const Ui = ii.group.conditions.properties;
            return !Ui || 0 === Ui.length || Tl(Ui, ui, this._instance.get_property(AR))
          }
          Jt(ii) {
            this.Gt.forEach((ii => ii.stop())), this.Gt = [], this.Qt.clear();
            for (const ui of ii) {
              const ii = new gm(this._instance, ui, ((ii, Ui) => {
                this.qt("linked_flag_matched", {
                  flag: ii,
                  variant: Ui,
                  group_id: ui.id,
                  group_name: ui.name
                }), this.Bt()
              }));
              this.Gt.push(ii)
            }
          }
        };
      const jl = ["gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "irclid", "_kx"],
        nl = 1e5,
        Vl = /^[A-Za-z0-9]*[A-Za-z][A-Za-z0-9]*$/,
        Hl = [],
        El = () => !1,
        fl = "@type @id actionStatus availability bestRating contentRating encodingFormat eventAttendanceMode eventStatus highPrice inLanguage isAccessibleForFree isFamilyFriendly itemCondition itemListOrder lowPrice maximumAttendeeCapacity nonprofitStatus numberOfItems offerCount position price priceCurrency priceValidUntil publicAccess ratingCount ratingValue reviewCount smokingAllowed worstRating".split(" "),
        Nl = "Action BorrowAction ReadAction SearchAction SeekToAction SolveMathAction WatchAction".split(" "),
        yl = "AutoDealer Bakery BarOrPub CafeOrCoffeeShop CollegeOrUniversity Corporation DaySpa Dentist EducationalOrganization Electrician FoodEstablishment GovernmentOrganization HealthClub Hotel LegalService Library LibrarySystem LocalBusiness Locksmith LodgingBusiness MedicalBusiness NGO OnlineStore Organization PerformingGroup Pharmacy Physician Plumber RealEstateAgent Restaurant School SportsOrganization Store".split(" "),
        Kl = "Accommodation AdministrativeArea Country Place State".split(" "),
        cl = {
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
            potentialAction: Nl,
            publisher: yl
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
            item: Hl
          },
          Offer: {
            seller: yl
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
            manufacturer: yl,
            offers: ["Offer", "AggregateOffer"],
            aggregateRating: ["AggregateRating"]
          },
          Service: {
            name: !0,
            serviceType: !0,
            category: !0,
            provider: yl,
            areaServed: Kl,
            offers: ["AggregateOffer", "Offer"],
            aggregateRating: ["AggregateRating"]
          },
          OfferCatalog: {
            name: !0,
            itemListElement: Hl
          }
        },
        ol = [
          ["3DModel AboutPage Answer Article AudioObject Blog BlogPosting Book Clip CollectionPage Comment ContactPage Course CreativeWorkSeason CreativeWorkSeries DataCatalog DataDownload DataFeed Dataset DiscussionForumPosting Episode FAQPage Game HowTo HowToDirection HowToSection HowToStep HowToTip ImageObject LearningResource MediaObject Message MobileApplication Movie MusicPlaylist MusicRecording NewsArticle Photograph PodcastEpisode PodcastSeries ProfilePage QAPage Question Quiz Recipe Review ScholarlyArticle SearchResultsPage SiteNavigationElement SocialMediaPosting SoftwareApplication TVEpisode TVSeries TechArticle VacationRental VideoGame VideoObject WebApplication WebPage WebPageElement WebSite".split(" "), cl.CreativeWork],
          ["BroadcastEvent BusinessEvent EducationEvent Festival MusicEvent SportsEvent TheaterEvent".split(" "), cl.Event],
          [yl, cl.Organization],
          [Kl, cl.Place],
          ["Car IndividualProduct ProductGroup ProductModel".split(" "), cl.Product]
        ];

      function Fl(ii, ui) {
        return GR.call(ii, ui) ? ii[ui] : void 0
      }

      function xl(ii) {
        const ui = typeof ii;
        return XR(ii) || "string" === ui || "number" === ui || "boolean" === ui
      }

      function al(ii, ui) {
        return ui && function(ii) {
          return ZR(ii) && /^(https?:\/\/|\/|\.\.?\/)/i.test(ii.trim())
        }(ii) ? ui(ii.trim()) || void 0 : ii
      }

      function Al(ii, ui) {
        return vR(ii) && ii.every(xl) ? ii.map((ii => al(ii, ui))).filter((ii => !DR(ii))) : xl(ii) ? al(ii, ui) : void 0
      }

      function Ml(ii, ui) {
        if ("string" != typeof ii) return;
        const Ui = ii.trim(),
          ei = Ui.indexOf("#"),
          Ri = 0 > ei ? Ui : Ui.slice(ei + 1);
        if (Ri && !(0 > ei && (/^[a-z][a-z\d+.-]*:/i.test(Ui) || Ui.includes("/") || Ui.includes("?")))) try {
          return ui(Ri) ? Ri : void 0
        } catch (ii) {
          return
        }
      }

      function bl(ii) {
        if (GR.call(cl, ii)) return cl[ii];
        for (const [ui, Ui] of ol)
          if (ui.includes(ii)) return Ui
      }

      function Jl(ii, ui, Ui) {
        Object.defineProperty(ii, ui, {
          configurable: !0,
          enumerable: !0,
          value: Ui,
          writable: !0
        })
      }

      function wl(ii, ui, Ui, ei) {
        if (vR(ii)) {
          const Ri = ii.map((ii => wl(ii, ui, Ui, ei))).filter((ii => !DR(ii)));
          return Ri.length ? Ri : void 0
        }
        return Bl(ii, ui, Ui, ei) || void 0
      }

      function Bl(ii, ui, Ui, ei) {
        if (!PR(ii) || ! function(ii) {
            return ii.remainingNodes ? (ii.remainingNodes--, !0) : (ii.exceeded = !0, !1)
          }(Ui)) return null;
        const Ri = Fl(ii, "@type"),
          Wi = function(ii) {
            const ui = new Set,
              Ui = "string" == typeof ii ? [ii] : vR(ii) ? ii : [],
              ei = [];
            for (const Ri of Ui) {
              if ("string" != typeof Ri) continue;
              const ii = Ri.replace(/^https?:\/\/schema\.org\//, "");
              if (100 >= ii.length && Vl.test(ii) && !ui.has(ii) && (ui.add(ii), ei.push(ii), 20 === ei.length)) break
            }
            return ei
          }(Ri),
          mi = Wi.filter((ii => !!bl(ii) && (!ei || !ei.length || ei.includes(ii)))),
          li = {};
        for (const Ii of fl) {
          const ei = "@type" === Ii ? Wi.length ? "string" == typeof Ri ? Wi[0] : Wi : void 0 : "@id" === Ii ? Ml(Fl(ii, Ii), ui) : Al(Fl(ii, Ii), Ui.maskUrl);
          DR(ei) || Jl(li, Ii, ei)
        }
        for (const Ii of mi) {
          const ei = bl(Ii);
          for (const Ri of Object.keys(ei)) {
            const Wi = Fl(ii, Ri),
              mi = ei[Ri];
            if (!0 === mi) {
              const ii = Al(Wi, Ui.maskUrl);
              DR(ii) || Jl(li, Ri, ii)
            } else {
              const ii = wl(Wi, ui, Ui, mi);
              DR(ii) || Jl(li, Ri, ii)
            }
          }
        }
        const Gi = wl(Fl(ii, "@graph"), ui, Ui);
        return DR(Gi) || Jl(li, "@graph", Gi), Object.keys(li).length ? li : null
      }

      function pl(ii, ui, Ui) {
        if (!PR(ii)) return null;
        const Ri = Fl(ii, "@context");
        if ("string" != typeof Ri || !/^https?:\/\/schema\.org\/?$/.test(Ri)) return null;
        const Wi = Bl(ii, ui, Ui);
        return Wi ? ei({
          "@context": "https://schema.org"
        }, Wi) : null
      }

      function Ll(ii) {
        var ui;
        return "SCRIPT" === ii.nodeName && "application/ld+json" === (null === (ui = ii.getAttribute("type")) || void 0 === ui ? void 0 : ui.trim().toLowerCase())
      }

      function Cl(ii, ui, Ui) {
        if ("string" == typeof ui ? ii.classList.contains(ui) : ui && Array.from(ii.classList).some((ii => (ui.lastIndex = 0, ui.test(ii))))) return !0;
        try {
          return !!Ui && ii.matches(Ui)
        } catch (ii) {
          return !1
        }
      }

      function iG(ii, ui, Ui) {
        for (let ei = ii; ei;) {
          if (Cl(ei, ui, Ui)) return !0;
          const ii = ei.parentNode;
          ei = ei.parentElement || (ii && ii.nodeType === ii.DOCUMENT_FRAGMENT_NODE ? ii.host : null)
        }
        return !1
      }

      function uG(ii) {
        return Ll(ii) ? [ii] : ii.nodeType !== ii.ELEMENT_NODE ? [] : Array.from(ii.querySelectorAll("script")).filter(Ll)
      }

      function UG(ii) {
        return PR(ii) ? ii.network_timing : ii
      }
      const eG = ER("[SessionRecording]"),
        RG = [1, 2, 3, 4, 5, 6, 7, 12],
        WG = ii => ({
          rrwebMethod: ii,
          enqueuedAt: Date.now(),
          attempt: 1
        });

      function mG() {
        var ii;
        return null == mR || null === (ii = mR.__PosthogExtensions__) || void 0 === ii ? void 0 : ii.rrweb
      }

      function lG() {
        var ii;
        return null === (ii = mG()) || void 0 === ii ? void 0 : ii.record
      }

      function GG(ii) {
        try {
          return JSON.stringify(ii)
        } catch (ui) {
          if (ui instanceof RangeError) throw ui;
          return JSON.stringify(ii, jm())
        }
      }

      function IG(ii) {
        return Pl(function(ii, ui) {
          void 0 === ui && (ui = {});
          var Ui = function() {
              var ii = 4294967295;
              return {
                p(ui) {
                  for (var Ui = ii, ei = 0; ui.length > ei; ++ei) Ui = vl[255 & Ui ^ ui[ei]] ^ Ui >>> 8;
                  ii = Ui
                },
                d: () => 4294967295 ^ ii
              }
            }(),
            ei = ii.length;
          Ui.p(ii);
          var Ri, Wi, mi, li, Gi = (li = 10 + ((Ri = ui).filename && Ri.filename.length + 1 || 0), function(ii, ui, Ui, ei, Ri, Wi) {
              var mi = ii.length,
                li = new Em(ei + mi + 5 * (1 + Math.floor(mi / 7e3)) + 8),
                Gi = li.subarray(ei, li.length - 8),
                Ii = 0;
              if (!ui || 8 > mi)
                for (var vi = 0; mi >= vi; vi += 65535) {
                  var Si = vi + 65535;
                  mi > Si ? Ii = ll(Gi, Ii, ii.subarray(vi, Si)) : (Gi[vi] = Wi, Ii = ll(Gi, Ii, ii.subarray(vi, mi)))
                } else {
                  for (var Pi = Il[ui - 1], Di = Pi >>> 13, Zi = 8191 & Pi, Xi = (1 << Ui) - 1, Qi = new fm(32768), zi = new fm(Xi + 1), Yi = Math.ceil(Ui / 3), di = 2 * Yi, si = function(ui) {
                      return (ii[ui] ^ ii[ui + 1] << Yi ^ ii[ui + 2] << di) & Xi
                    }, Oi = new Nm(25e3), ti = new fm(288), Ti = new fm(32), qi = 0, gi = 0, ri = (vi = 0, 0), ki = 0, ji = 0; mi > vi; ++vi) {
                    var ni = si(vi),
                      Vi = 32767 & vi,
                      Hi = zi[ni];
                    if (Qi[Vi] = Hi, zi[ni] = Vi, vi >= ki) {
                      var Ei = mi - vi;
                      if ((qi > 7e3 || ri > 24576) && Ei > 423) {
                        Ii = Gl(ii, Gi, 0, Oi, ti, Ti, gi, ri, ji, vi - ji, Ii), ri = qi = gi = 0, ji = vi;
                        for (var fi = 0; 286 > fi; ++fi) ti[fi] = 0;
                        for (fi = 0; 30 > fi; ++fi) Ti[fi] = 0
                      }
                      var Ni = 2,
                        yi = 0,
                        Ki = Zi,
                        ci = Vi - Hi & 32767;
                      if (Ei > 2 && ni == si(vi - ci))
                        for (var oi = Math.min(Di, Ei) - 1, Fi = Math.min(32767, vi), xi = Math.min(258, Ei); Fi >= ci && --Ki && Vi != Hi;) {
                          if (ii[vi + Ni] == ii[vi + Ni - ci]) {
                            for (var ai = 0; xi > ai && ii[vi + ai] == ii[vi + ai - ci]; ++ai);
                            if (ai > Ni) {
                              if (Ni = ai, yi = ci, ai > oi) break;
                              var Ai = Math.min(ci, ai - 2),
                                Mi = 0;
                              for (fi = 0; Ai > fi; ++fi) {
                                var bi = vi - ci + fi + 32768 & 32767,
                                  Ji = bi - Qi[bi] + 32768 & 32767;
                                Ji > Mi && (Mi = Ji, Hi = bi)
                              }
                            }
                          }
                          ci += (Vi = Hi) - (Hi = Qi[Vi]) + 32768 & 32767
                        }
                      if (yi) {
                        Oi[ri++] = 268435456 | xm[Ni] << 18 | am[yi];
                        var wi = 31 & xm[Ni],
                          Bi = 31 & am[yi];
                        gi += ym[wi] + Km[Bi], ++ti[257 + wi], ++Ti[Bi], ki = vi + Ni, ++qi
                      } else Oi[ri++] = ii[vi], ++ti[ii[vi]]
                    }
                  }
                  Ii = Gl(ii, Gi, Wi, Oi, ti, Ti, gi, ri, ji, vi - ji, Ii)
                }
              return il(li, 0, ei + Cm(Ii) + 8)
            }(Wi = ii, null == (mi = ui).level ? 6 : mi.level, null == mi.mem ? Math.ceil(1.5 * Math.max(8, Math.min(13, Math.log(Wi.length)))) : 12 + mi.mem, li, 0, !0)),
            Ii = Gi.length;
          return function(ii, ui) {
            var Ui = ui.filename;
            if (ii[0] = 31, ii[1] = 139, ii[2] = 8, ii[8] = 2 > ui.level ? 4 : 9 == ui.level ? 2 : 0, ii[9] = 3, 0 != ui.mtime && Sl(ii, 4, Math.floor(new Date(ui.mtime || Date.now()) / 1e3)), Ui) {
              ii[3] = 8;
              for (var ei = 0; Ui.length >= ei; ++ei) ii[ei + 10] = Ui.charCodeAt(ei)
            }
          }(Gi, ui), Sl(Gi, Ii - 8, Ui.d()), Sl(Gi, Ii - 4, ei), Gi
        }(function(ii) {
          var ui = ii.length;
          if ("undefined" != typeof TextEncoder) return (new TextEncoder).encode(ii);
          for (var Ui = new Em(ii.length + (ii.length >>> 1)), ei = 0, Ri = function(ii) {
              Ui[ei++] = ii
            }, Wi = 0; ui > Wi; ++Wi) {
            if (ei + 5 > Ui.length) {
              var mi = new Em(ei + 8 + (ui - Wi << 1));
              mi.set(Ui), Ui = mi
            }
            var li = ii.charCodeAt(Wi);
            128 > li ? Ri(li) : 2048 > li ? (Ri(192 | li >>> 6), Ri(128 | 63 & li)) : li > 55295 && 57344 > li ? (Ri(240 | (li = 65536 + (1047552 & li) | 1023 & ii.charCodeAt(++Wi)) >>> 18), Ri(128 | li >>> 12 & 63), Ri(128 | li >>> 6 & 63), Ri(128 | 63 & li)) : (Ri(224 | li >>> 12), Ri(128 | li >>> 6 & 63), Ri(128 | 63 & li))
          }
          return il(Ui, 0, ei)
        }(GG(ii))), !0)
      }

      function vG(ii) {
        return SG.apply(this, arguments)
      }

      function SG() {
        return SG = Wi((function*(ii) {
          const ui = yield function(ii) {
            return kR.apply(this, arguments)
          }(GG(ii), Ql.DEBUG, {
            rethrow: !0
          });
          return Pl(new Uint8Array(yield ui.arrayBuffer()), !0)
        })), SG.apply(this, arguments)
      }
      let PG, DG;
      const ZG = "undefined" != typeof globalThis && "CompressionStream" in globalThis && "TextEncoder" in globalThis && "Response" in globalThis && "function" == typeof Response.prototype.blob;
      let XG = !1;

      function QG(ii) {
        var ui;
        return vR(ii) && 0 === ii.length ? (PG = null !== (ui = PG) && void 0 !== ui ? ui : IG([]), PG) : IG(ii)
      }

      function zG(ii) {
        return YG.apply(this, arguments)
      }

      function YG() {
        return (YG = Wi((function*(ii) {
          var ui;
          return vR(ii) && 0 === ii.length ? PG || (DG = null !== (ui = DG) && void 0 !== ui ? ui : vG([]).then((ii => (PG = ii, ii))).catch((ii => {
            throw PG = void 0, DG = void 0, ii
          })), DG) : vG(ii)
        }))).apply(this, arguments)
      }

      function dG(ii) {
        return ZG && !XG && function(ii) {
          return 2 === ii.type || 3 === ii.type && (0 === ii.data.source || 8 === ii.data.source)
        }(ii)
      }

      function sG(ii) {
        return {
          event: ii,
          size: Vm(ii)
        }
      }

      function OG(ii, ui) {
        return ei(ei({}, ii), {}, {
          data: ui,
          cv: "2024-10"
        })
      }

      function tG(ii, ui) {
        return ei(ei({}, ii), {}, {
          cv: "2024-10",
          data: ei(ei({}, ii.data), ui)
        })
      }

      function TG(ii) {
        try {
          if (2 === ii.type) return sG(OG(ii, IG(ii.data)));
          if (3 === ii.type && 0 === ii.data.source) return sG(tG(ii, {
            texts: QG(ii.data.texts),
            attributes: QG(ii.data.attributes),
            removes: QG(ii.data.removes),
            adds: QG(ii.data.adds)
          }));
          if (3 === ii.type && 8 === ii.data.source) return sG(tG(ii, {
            adds: ii.data.adds ? IG(ii.data.adds) : void 0,
            removes: ii.data.removes ? IG(ii.data.removes) : void 0
          }))
        } catch (ii) {
          eG.warn("could not compress event - will use uncompressed event", ii)
        }
        return {
          event: ii,
          size: nm(ii)
        }
      }

      function qG() {
        return (qG = Wi((function*(ii) {
          try {
            if (2 === ii.type) return sG(OG(ii, yield vG(ii.data)));
            if (3 === ii.type && 0 === ii.data.source) {
              const [ui, Ui, ei, Ri] = yield Promise.all([zG(ii.data.texts), zG(ii.data.attributes), zG(ii.data.removes), zG(ii.data.adds)]);
              return sG(tG(ii, {
                texts: ui,
                attributes: Ui,
                removes: ei,
                adds: Ri
              }))
            }
            if (3 === ii.type && 8 === ii.data.source) {
              const [ui, Ui] = yield Promise.all([ii.data.adds ? vG(ii.data.adds) : void 0, ii.data.removes ? vG(ii.data.removes) : void 0]);
              return sG(tG(ii, {
                adds: ui,
                removes: Ui
              }))
            }
          } catch (ui) {
            return (ii => {
              if (!ii || "object" != typeof ii) return !1;
              const ui = "name" in ii ? String(ii.name) : "";
              return (ii => !(!ii || "object" != typeof ii) && "NotReadableError" === ("name" in ii ? String(ii.name) : ""))(ii) || ui === TR
            })(ui) && (XG = !0), eG.warn("could not compress event asynchronously - trying synchronous compression", ui), TG(ii)
          }
          return {
            event: ii,
            size: nm(ii)
          }
        }))).apply(this, arguments)
      }

      function hG(ii, ui) {
        return 5 === ii.type && ii.data.tag === ui
      }

      function gG(ii) {
        return hG(ii, "sessionIdle")
      }

      function rG(ii) {
        return hG(ii, "$session_ending")
      }

      function kG(ii) {
        return hG(ii, "$session_starting")
      }
      var jG = class {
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
          return gl(this._instance.get_property(xW), this.sessionId)
        }
        get zt() {
          var ii;
          const ui = null === (ii = this.ne) || void 0 === ii ? void 0 : ii.sampleRate;
          return zR(ui) ? ui : null
        }
        get ie() {
          var ii, ui;
          return null !== (ii = null === (ui = this.re) || void 0 === ui ? void 0 : ui.getMinimumDuration(this.sessionId)) && void 0 !== ii ? ii : null
        }
        constructor(ii, ui) {
          this._instance = ii, this.oe = "/s/", this._forceAllowLocalhostNetworkCapture = !1, this.se = void 0, this.ae = !1, this.le = Date.now(), this.ue = !1, this.ce = [], this.de = "unknown", this.he = 0, this.fe = 0, this.ve = 0, this.pe = 0, this.me = 0, this.ge = !1, this.ye = !1, this.be = !1, this.we = !1, this.ke = !1, this._e = !1, this.Se = !1, this.xe = !1, this.Ce = !1, this.Ie = !1, this.Me = !1, this.Te = void 0, this.Re = void 0, this.Ee = !1, this.Ae = [], this.$e = 0, this.Oe = 0, this.Pe = !1, this.Le = void 0, this.Wt = void 0, this.De = void 0, this.Fe = void 0, this.Ne = void 0, this.qe = (ii, ui, Ui) => {
            var ei, Ri, Wi, mi;
            if (!Ui) return;
            if (ii === this.Xt && ui === this.je) return;
            const li = !Ui.noSessionId && (Ui.activityTimeout || Ui.sessionPastMaximumLength),
              Gi = this.Xt,
              Ii = this.je;
            var vi;
            if (li && this.Vt("$session_ending", {
                currentSessionId: Gi,
                currentWindowId: Ii,
                nextSessionId: ii,
                nextWindowId: ui,
                changeReason: Ui,
                lastActivityTimestamp: this.le,
                flushed_size: null === (vi = this.Be) || void 0 === vi ? void 0 : vi.currentTrackedSize(Gi)
              }), null === (ei = this._instance.persistence) || void 0 === ei || ei.unregister("$debug_first_full_snapshot_timestamp"), null === (Ri = mG()) || void 0 === Ri || null === (Wi = Ri.resetMaxDepthState) || void 0 === Wi || Wi.call(Ri), this.Vt("$session_id_change", {
                sessionId: ii,
                windowId: ui,
                changeReason: Ui
              }), this.ze(), !(!1 === this.de && this.isStarted || this.Xt === ii && this.je === ui)) {
              const ui = this.Xt !== ii && !1 !== this.de;
              this.de = "unknown", this.He(ui)
            }
            li && this.Vt("$session_starting", {
              previousSessionId: Gi,
              previousWindowId: Ii,
              nextSessionId: ii,
              nextWindowId: ui,
              changeReason: Ui,
              lastActivityTimestamp: this.le
            }), null === (mi = this.re) || void 0 === mi || mi.makeSamplingDecisions(ii)
          }, this.Ue = !1, this.We = () => {
            var ii;
            return (null === (ii = this._instance.persistence) || void 0 === ii ? void 0 : ii.props.$session_past_minimum_duration) === this.Xt
          }, this.Ve = () => {
            var ii, ui;
            if (0 === this.Rt.data.length) return null;
            const Ui = null === (ii = this.Rt.data[0]) || void 0 === ii ? void 0 : ii.timestamp,
              ei = null === (ui = this.Rt.data[this.Rt.data.length - 1]) || void 0 === ui ? void 0 : ui.timestamp;
            return zR(Ui) && zR(ei) ? ei - Ui : null
          }, this.Ge = () => {
            var ii, ui;
            const Ui = this.ie;
            if (!zR(Ui)) return !1;
            if (null === (ii = null === (ui = this._instance.config.session_recording) || void 0 === ui ? void 0 : ui.strictMinimumDuration) || void 0 === ii || !ii) {
              const ii = this.Qe;
              return zR(ii) && ii >= 0 && Ui > ii
            }
            if (this.We()) return !1;
            const ei = this.Ve();
            return !!XR(ei) || Ui > ei || (null === (Ri = this._instance.persistence) || void 0 === Ri || Ri.register({
              $session_past_minimum_duration: this.Xt
            }), !1);
            var Ri
          }, this.Ze = () => {
            "buffering" !== this.status ? (this.ge && this.ye && this.Je && (this.Ke(void 0), this.be && (this.be = !1, this.jt())), this.Xe(), this.Ye(!0)) : this.tn()
          }, this.en = () => {
            this.Ze()
          }, this.nn = () => {
            this.Vt("browser offline", {})
          }, this.rn = () => {
            this.Vt("browser online", {})
          }, this.sn = () => {
            (null == eR ? void 0 : eR.visibilityState) && ("visible" === eR.visibilityState && (this.Je = !0), this.Vt("window " + eR.visibilityState, {}))
          }, this.Je = null == ui || ui;
          const {
            sessionId: Ui,
            windowId: ei,
            sessionStartTimestamp: Ri
          } = this.Yt.checkAndGetSessionAndWindowId();
          this.Xt = Ui, this.je = ei, this._sessionStartTimestamp = Ri, this.et = new qm(this._instance), this.Y = new Tm(this._instance), this.tt = new hm(this._instance), this.Rt = this.tn(), this.an = "ph_replay_pending_buffer_" + JSON.stringify([this._instance.config.persistence_name || this._instance.config.token, this._instance.config.token]), this.Yt.sessionTimeoutMs > this.te || eG.warn(`session_idle_threshold_ms (${this.te}) is greater than the session timeout (${this.Yt.sessionTimeoutMs}). Session will never be detected as idle`), this.Be = new zl(this._instance)
        }
        setDocumentWasEverVisible(ii) {
          ii && (this.Je = !0)
        }
        get ln() {
          var ii, ui, Ui, ei, Ri, Wi, mi, li, Gi;
          const Ii = null === (ii = this.ne) || void 0 === ii ? void 0 : ii.masking,
            vi = {
              maskAllInputs: null === (ui = this._instance.config.session_recording) || void 0 === ui ? void 0 : ui.maskAllInputs,
              maskTextSelector: null === (Ui = this._instance.config.session_recording) || void 0 === Ui ? void 0 : Ui.maskTextSelector,
              blockSelector: null === (ei = this._instance.config.session_recording) || void 0 === ei ? void 0 : ei.blockSelector,
              maskAllElementAttributes: null === (Ri = this._instance.config.session_recording) || void 0 === Ri ? void 0 : Ri.maskAllElementAttributes
            },
            Si = null !== (Wi = null == vi ? void 0 : vi.maskAllInputs) && void 0 !== Wi ? Wi : null == Ii ? void 0 : Ii.maskAllInputs,
            Pi = null !== (mi = null == vi ? void 0 : vi.maskTextSelector) && void 0 !== mi ? mi : null == Ii ? void 0 : Ii.maskTextSelector,
            Di = null !== (li = null == vi ? void 0 : vi.blockSelector) && void 0 !== li ? li : null == Ii ? void 0 : Ii.blockSelector,
            Zi = null !== (Gi = null == vi ? void 0 : vi.maskAllElementAttributes) && void 0 !== Gi ? Gi : null == Ii ? void 0 : Ii.maskAllElementAttributes;
          return DR(Si) && DR(Pi) && DR(Di) && DR(Zi) ? void 0 : {
            maskAllInputs: null == Si || Si,
            maskTextSelector: Pi,
            blockSelector: Di,
            maskAllElementAttributes: Zi
          }
        }
        un() {
          var ii;
          if (this.xe) return;
          const ui = null === (ii = this.ne) || void 0 === ii ? void 0 : ii.masking;
          if (QR(ui)) return;
          const Ui = this._instance.config.session_recording,
            ei = ["maskAllInputs", "maskTextSelector", "blockSelector", "maskAllElementAttributes"].filter((ii => {
              const ei = null == Ui ? void 0 : Ui[ii],
                Ri = ui[ii];
              return !DR(ei) && ei !== Ri
            }));
          0 !== ei.length && (this.xe = !0, eG.warn('Session recording masking is configured both in `posthog.init` and in your project settings, and they differ. The `session_recording` options in `posthog.init` take precedence, so the project ("Privacy and masking") setting is ignored for: ' + ei.join(", ") + ". Remove these masking options from `posthog.init` to use the project setting instead. See https://posthog.com/docs/session-replay/privacy", {
            client: {
              maskAllInputs: null == Ui ? void 0 : Ui.maskAllInputs,
              maskTextSelector: null == Ui ? void 0 : Ui.maskTextSelector,
              blockSelector: null == Ui ? void 0 : Ui.blockSelector,
              maskAllElementAttributes: null == Ui ? void 0 : Ui.maskAllElementAttributes
            },
            project: ui
          }))
        }
        get cn() {
          var ii;
          return sR(null === (ii = this._instance.config.session_recording.canvasCapture) || void 0 === ii ? void 0 : ii.resolutionScale, .1, 1, ER("canvas recording resolution scale"), 1)
        }
        get dn() {
          var ii, ui, Ui, ei, Ri, Wi, mi;
          const li = this._instance.config.session_recording.captureCanvas,
            Gi = null === (ii = this.ne) || void 0 === ii ? void 0 : ii.canvasRecording,
            Ii = null !== (ui = null !== (Ui = null == li ? void 0 : li.recordCanvas) && void 0 !== Ui ? Ui : null == Gi ? void 0 : Gi.enabled) && void 0 !== ui && ui,
            vi = null !== (ei = null !== (Ri = null == li ? void 0 : li.canvasFps) && void 0 !== Ri ? Ri : null == Gi ? void 0 : Gi.fps) && void 0 !== ei ? ei : 4;
          let Si = null !== (Wi = null !== (mi = null == li ? void 0 : li.canvasQuality) && void 0 !== mi ? mi : null == Gi ? void 0 : Gi.quality) && void 0 !== Wi ? Wi : .4;
          if ("string" == typeof Si) {
            const ii = parseFloat(Si);
            Si = isNaN(ii) ? .4 : ii
          }
          return {
            enabled: Ii,
            fps: sR(vi, 0, 12, ER("canvas recording fps"), 4),
            quality: sR(Si, 0, 1, ER("canvas recording quality"), .4)
          }
        }
        get hn() {
          var ii;
          const ui = !!(null === (ii = this.ne) || void 0 === ii ? void 0 : ii.consoleLogRecordingEnabled),
            Ui = this._instance.config.enable_recording_console_log;
          return null != Ui ? Ui : ui
        }
        get fn() {
          var ii, ui, Ui;
          const ei = null === (ii = this.ne) || void 0 === ii ? void 0 : ii.networkPayloadCapture,
            Ri = {
              recordHeaders: null === (ui = this._instance.config.session_recording) || void 0 === ui ? void 0 : ui.recordHeaders,
              recordBody: null === (Ui = this._instance.config.session_recording) || void 0 === Ui ? void 0 : Ui.recordBody
            },
            Wi = (null == Ri ? void 0 : Ri.recordHeaders) || (null == ei ? void 0 : ei.recordHeaders),
            mi = (null == Ri ? void 0 : Ri.recordBody) || (null == ei ? void 0 : ei.recordBody),
            li = UG(this._instance.config.capture_performance),
            Gi = UG(null == ei ? void 0 : ei.capturePerformance),
            Ii = !!(YR(li) ? li : Gi);
          return Wi || mi || Ii ? {
            recordHeaders: Wi,
            recordBody: mi,
            recordPerformance: Ii
          } : void 0
        }
        vn() {
          var ii, ui;
          const Ui = [],
            Ri = null === (ii = mR.__PosthogExtensions__) || void 0 === ii || null === (ii = ii.rrwebPlugins) || void 0 === ii ? void 0 : ii.getRecordConsolePlugin;
          Ri && this.hn && Ui.push(Ri());
          const Wi = null === (ui = mR.__PosthogExtensions__) || void 0 === ui || null === (ui = ui.rrwebPlugins) || void 0 === ui ? void 0 : ui.getRecordNetworkPlugin;
          if (this.fn && SR(Wi))
            if (!yR.includes(RR.hostname) || this._forceAllowLocalhostNetworkCapture) {
              const ii = SR(this._instance.requestRouter.isIngestionEndpoint) ? this._instance.requestRouter.isIngestionEndpoint.bind(this._instance.requestRouter) : void 0;
              Ui.push(Wi(ei(ei({}, ((ii, ui, Ui) => {
                const Ri = {
                    payloadSizeLimitBytes: uW.payloadSizeLimitBytes,
                    performanceEntryTypeToObserve: [...uW.performanceEntryTypeToObserve],
                    payloadHostDenyList: [...ui.payloadHostDenyList || [], ...uW.payloadHostDenyList]
                  },
                  Wi = !1 !== ii.session_recording.recordHeaders && ui.recordHeaders,
                  mi = !1 !== ii.session_recording.recordBody && ui.recordBody,
                  li = !1 !== ii.capture_performance && ui.recordPerformance,
                  Gi = (ii => {
                    const ui = iW(ii);
                    return ii => ((null == ii ? void 0 : ii.requestBody) && (ii.requestBody = lW(ii.requestBody, ii.requestHeaders, ui, "Request")), (null == ii ? void 0 : ii.responseBody) && (ii.responseBody = lW(ii.responseBody, ii.responseHeaders, ui, "Response")), ii)
                  })(Ri),
                  Ii = ui => {
                    return Gi(((ii, ui, Ui) => {
                      var ei;
                      if (null == Ui ? void 0 : Ui(ii.name)) return;
                      const Ri = KR(ii.name);
                      let Wi = 0 === ui.indexOf("http") ? null === (ei = KR(ui)) || void 0 === ei ? void 0 : ei.pathname : ui;
                      "/" === Wi && (Wi = "");
                      const mi = null == Ri ? void 0 : Ri.pathname.replace(Wi || "", "");
                      return Ri && mi && mW.some((ii => 0 === mi.indexOf(ii))) ? void 0 : ii
                    })((WW((ei = ui).requestHeaders), WW(ei.responseHeaders), ei), ii.api_host, Ui));
                    var ei
                  },
                  vi = SR(ii.session_recording.maskNetworkRequestFn);
                return vi && SR(ii.session_recording.maskCapturedNetworkRequestFn) ? HR.warn("Both `maskNetworkRequestFn` and `maskCapturedNetworkRequestFn` are defined. `maskNetworkRequestFn` will be ignored.") : vi && (ii.session_recording.maskCapturedNetworkRequestFn = ui => {
                  const Ui = ii.session_recording.maskNetworkRequestFn({
                    url: ui.name
                  });
                  return !Ui && ui.isInitial ? Ui : ei(ei({}, ui), {}, {
                    name: null == Ui ? void 0 : Ui.url
                  })
                }), Ri.maskRequestFn = SR(ii.session_recording.maskCapturedNetworkRequestFn) ? ui => {
                  var Ui, ei;
                  const Ri = Ii(ui);
                  if (!Ri) return;
                  const Wi = Ri.isInitial ? {
                      name: "",
                      entryType: Ri.entryType,
                      startTime: Ri.startTime,
                      duration: Ri.duration,
                      endTime: Ri.endTime,
                      timeOrigin: Ri.timeOrigin,
                      timestamp: Ri.timestamp,
                      isInitial: !0
                    } : void 0,
                    mi = null === (Ui = (ei = ii.session_recording).maskCapturedNetworkRequestFn) || void 0 === Ui ? void 0 : Ui.call(ei, Ri);
                  return QR(mi) && Wi ? (IW.add(Wi), Wi) : null != mi ? mi : void 0
                } : ii => function(ii) {
                  if (!DR(ii)) return ii.requestBody = GW(ii.requestBody, "Request"), ii.responseBody = GW(ii.responseBody, "Response"), ii
                }(Ii(ii)), ei(ei(ei({}, uW), Ri), {}, {
                  recordHeaders: Wi,
                  recordBody: mi,
                  recordPerformance: li,
                  recordInitialRequests: li,
                  streamNetworkBody: !0 === ii.session_recording.streamNetworkBody
                })
              })(this._instance.config, this.fn, ii)), {}, {
                captureFetchSynchronously: !0 === this._instance.config.__preview_replay_sync_fetch
              })))
            } else eG.info("NetworkCapture not started because we are on localhost.");
          return Ui
        }
        pn(ii) {
          return this._instance.config.disable_capture_url_hashes ? tR(ii) : ii
        }
        mn(ii) {
          const ui = arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? tR(ii) : this.pn(ii),
            Ui = this._instance.config.mask_personal_data_properties ? [...jl, ...this._instance.config.custom_personal_data_properties || []] : [];
          return this.gn(function(ii, ui) {
            if (!ii || !ui || !ui.length) return ii;
            const Ui = ii.split("#"),
              ei = Ui[1],
              Ri = (Ui[0] || "").split("?"),
              Wi = Ri[1],
              mi = Ri[0],
              li = (Wi || "").split("&"),
              Gi = [];
            for (let vi = 0; li.length > vi; vi++) {
              const ii = li[vi].split("=");
              vR(ii) && (ui.includes(ii[0]) ? Gi.push(ii[0] + "=<masked>") : Gi.push(li[vi]))
            }
            let Ii = mi;
            return null != Wi && (Ii += "?" + Gi.join("&")), null != ei && (Ii += "#" + ei), Ii
          }(ui, Ui))
        }
        gn(ii) {
          const ui = this._instance.config.session_recording;
          if (ui.maskCapturedNetworkRequestFn) {
            var Ui;
            const ei = ui.maskCapturedNetworkRequestFn({
              name: ii
            });
            return null !== (Ui = null == ei ? void 0 : ei.name) && void 0 !== Ui ? Ui : null == ei ? void 0 : ei.url
          }
          if (ui.maskNetworkRequestFn) {
            const Ui = ui.maskNetworkRequestFn({
              url: ii
            });
            return null == Ui ? void 0 : Ui.url
          }
          return ii
        }
        yn(ii) {
          try {
            return ii.rrwebMethod(), !0
          } catch (ui) {
            return 10 > this.ce.length ? this.ce.push({
              enqueuedAt: ii.enqueuedAt || Date.now(),
              attempt: ii.attempt + 1,
              rrwebMethod: ii.rrwebMethod
            }) : eG.warn("could not emit queued rrweb event.", ui, ii), !1
          }
        }
        Vt(ii, ui) {
          return this.yn(WG((() => lG().addCustomEvent(ii, ui))))
        }
        bn() {
          var ii;
          return this.ae && !0 === (null === (ii = this._instance.config.session_recording) || void 0 === ii ? void 0 : ii.captureJsonLd) && !this.Y.urlBlocked && !0 !== this.de
        }
        wn(ii) {
          if (!this.bn()) return !1;
          try {
            const ui = lG();
            return !!ui && (ui.addCustomEvent("$json_ld", ii), this.bn())
          } catch (ii) {
            return !1
          }
        }
        kn() {
          let ii = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          Promise.resolve().then((() => {
            var ui;
            return null === (ui = this._n) || void 0 === ui ? void 0 : ui.scan(ii)
          }))
        }
        Sn() {
          try {
            if (this._instance.config.capture_pageview || !uR) return;
            const ii = new URL(uR.location.href),
              ui = this.mn(ii.origin + ii.pathname + ii.search);
            this.xn !== ui && (this.xn = ui, this.Vt("$url_changed", {
              href: ui
            }))
          } catch (ii) {}
        }
        Cn() {
          if (this.ce.length) {
            const ii = [...this.ce];
            this.ce = [], ii.forEach((ii => {
              Date.now() - ii.enqueuedAt > 2e3 || this.yn(ii)
            }))
          }
        }
        jt() {
          return this.yn(WG((() => lG().takeFullSnapshot())))
        }
        get In() {
          var ii, ui, Ui;
          if ((null === (ii = this.re) || void 0 === ii ? void 0 : ii.hasPendingTriggers(this.sessionId)) && !["sampled", "active"].includes(this.status)) {
            var ei;
            const ii = null === (ei = this._instance.config.session_recording) || void 0 === ei ? void 0 : ei.trigger_pending_buffer_interval_millis;
            return zR(ii) && Number.isFinite(ii) && ii >= 1e3 && 36e5 >= ii ? ii : 6e4
          }
          return null !== (ui = null === (Ui = this._instance.config.session_recording) || void 0 === Ui ? void 0 : Ui.full_snapshot_interval_millis) && void 0 !== ui ? ui : 3e5
        }
        Mn() {
          if (this.Tn && clearInterval(this.Tn), !0 === this.de) return;
          const ii = this.In;
          ii && (this.Tn = setInterval((() => {
            this.jt()
          }), ii))
        }
        Bt(ii) {
          "event" === ii && this.Rn(), !this.Y.urlBlocked && ["sampled", "active"].includes(this.status) && this.Mn()
        }
        En() {
          var ii;
          this.Y.urlBlocked || (this.Y.urlBlocked = !0, null === (ii = this._n) || void 0 === ii || ii.scan(), clearInterval(this.Tn), eG.info("recording paused due to URL blocker"), this.Vt("recording paused", {
            reason: "url blocker"
          }))
        }
        An() {
          var ii;
          this.Y.urlBlocked && (null === (ii = this._n) || void 0 === ii || ii.scan(), this.Y.urlBlocked = !1, this.jt(), this.kn(), this.Mn(), this.Vt("recording resumed", {
            reason: "left blocked url"
          }), eG.info("recording resumed"))
        }
        $n(ii, ui) {
          var Ui;
          if ("event" === ii && this.Rn(), !this.ue && (null === (Ui = this.re) || void 0 === Ui ? void 0 : Ui.hasPendingTriggers(this.sessionId))) {
            this.ue = !0;
            try {
              var ei, Ri;
              const Ui = "url" === ii ? aW : AW;
              null === (ei = this._instance.persistence) || void 0 === ei || ei.register({
                [Ui]: this.sessionId
              }), null === (Ri = this.re) || void 0 === Ri || Ri.updateActiveTriggers(this.sessionId), this.Bt(), this.Ye(), this.qt(ii + "_trigger_matched", {
                ["url" === ii ? "matchedUrl" : "matchedEvent"]: ui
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
          const ii = this._instance.get_property("$session_recording_remote_config");
          if (!ii) return;
          let ui;
          try {
            ui = PR(ii) ? ii : JSON.parse(ii)
          } catch (ii) {
            return void eG.warn("persisted remote config for session recording is invalid and will be ignored", ii)
          }
          if (!this.isStarted && !this.Ue) {
            var Ui;
            const ei = null !== (Ui = ui.cache_timestamp) && void 0 !== Ui ? Ui : Date.now();
            if (Date.now() - ei > 36e5) return void eG.info("persisted remote config for session recording is stale and will be ignored", {
              cacheTimestamp: ei,
              persistedConfig: ii
            })
          }
          return ui
        }
        On(ii, ui, Ui) {
          this._instance.get_property(ii) && (ui(), Ui())
        }
        start(ii) {
          var ui, Ui;
          const ei = this.ne;
          if (!ei) return void eG.info("remote config must be stored in persistence before recording can start");
          if (!this.isStarted) {
            const ii = !1 !== this.de && !this.we;
            this.Ke(ii ? "no_interaction_since_recording_started" : void 0), this.we = !1, this.ye = ii, this.be = !1
          }
          this.Pe && (this.Pn(), this.tn());
          const {
            sessionId: Ri,
            windowId: Wi,
            sessionStartTimestamp: mi
          } = this.Yt.checkAndGetSessionAndWindowId();
          this.Xt = Ri, this.je = Wi, this._sessionStartTimestamp = mi, this.Ln(), null === (ui = this._instance.persistence) || void 0 === ui || ui.unregister("$debug_first_full_snapshot_timestamp"), (null == ei ? void 0 : ei.endpoint) && (this.oe = null == ei ? void 0 : ei.endpoint), this.re = 2 === (null == ei ? void 0 : ei.version) && (null == ei ? void 0 : ei.triggerGroups) && ei.triggerGroups.length > 0 ? new kl(this._instance, this.Y, this.qt.bind(this), this.Vt.bind(this), this.Bt.bind(this)) : new rl(this._instance, this.Y, this.tt, this.et, this.qt.bind(this), this.jt.bind(this), this.Bt.bind(this)), this.re.onRemoteConfig(ei), null === (Ui = this.Wt) || void 0 === Ui || Ui.call(this), this.Wt = this.re.setupEventTriggerListeners(this._instance.on.bind(this._instance, "eventCaptured"), this.sessionId, ((ii, ui) => this.$n(ii, ui))), this.On(KW, (() => {
            this.overrideSampling()
          }), (() => {
            var ii;
            return null === (ii = this._instance.persistence) || void 0 === ii ? void 0 : ii.unregister(KW)
          })), this.On(cW, (() => {
            this.overrideLinkedFlag()
          }), (() => {
            var ii;
            return null === (ii = this._instance.persistence) || void 0 === ii ? void 0 : ii.unregister(cW)
          })), this.On(FW, (() => {
            this.overrideTrigger("event")
          }), (() => {
            var ii;
            return null === (ii = this._instance.persistence) || void 0 === ii ? void 0 : ii.unregister(FW)
          })), this.On(oW, (() => {
            this.overrideTrigger("url")
          }), (() => {
            var ii;
            return null === (ii = this._instance.persistence) || void 0 === ii ? void 0 : ii.unregister(oW)
          })), this.re.makeSamplingDecisions(this.sessionId), this.Dn(), this.ke || (NR(uR, "beforeunload", this.Ze), NR(uR, "pagehide", this.en), NR(uR, "offline", this.nn), NR(uR, "online", this.rn), NR(eR, "visibilitychange", this.sn), !this.De && SR(this.Yt.onSessionId) && (this.De = this.Yt.onSessionId(this.qe)), !this.Fe && SR(this.Yt.on) ? this.Fe = this.Yt.on("forcedIdleReset", (() => {
            this.ze(), this.de = "unknown", this.stop(), this.Ne = this.Yt.onSessionId(((ii, ui, Ui) => {
              var ei;
              null === (ei = this.Ne) || void 0 === ei || ei.call(this), this.Ne = void 0, this.qe(ii, ui, Ui)
            }))
          })) : SR(this.Yt.on) || eG.warn("bundled core has no SessionIdManager.on (requires posthog-js >= 1.268.6); recording will start but skip forced-idle-reset handling"), QR(this.Le) && (this.Le = this._instance.on("eventCaptured", (ii => {
            try {
              if ("$pageview" === ii.event) {
                const ui = (null == ii ? void 0 : ii.properties.$current_url) ? this.mn(ii.properties.$current_url) : "";
                if (!ui) return;
                this.Vt("$pageview", {
                  href: ui
                })
              }
            } catch (ii) {
              eG.error("Could not add $pageview to rrweb session", ii)
            }
          }))), "active" === this.status && this.qt(ii || "recording_initialized"))
        }
        Fn() {
          var ii, ui, Ui, ei, Ri, Wi;
          null == uR || uR.removeEventListener("beforeunload", this.Ze), null == uR || uR.removeEventListener("pagehide", this.en), null == uR || uR.removeEventListener("offline", this.nn), null == uR || uR.removeEventListener("online", this.rn), null == eR || eR.removeEventListener("visibilitychange", this.sn), clearInterval(this.Tn), this.Nn(), null === (ii = this.Le) || void 0 === ii || ii.call(this), this.Le = void 0, null === (ui = this.Wt) || void 0 === ui || ui.call(this), this.Wt = void 0, null === (Ui = this.De) || void 0 === Ui || Ui.call(this), this.De = void 0, null === (ei = this.Fe) || void 0 === ei || ei.call(this), this.Fe = void 0, null === (Ri = this.Ne) || void 0 === Ri || Ri.call(this), this.Ne = void 0, null === (Wi = this.re) || void 0 === Wi || Wi.stop(), this.qn(), this.Pn()
        }
        Pn() {
          this.Oe += 1, this.Ae = [], this.$e = 0, this.jn = void 0, this.Pe = !1
        }
        qn() {
          var ii, ui;
          null === (ii = this.Bn) || void 0 === ii || ii.stop(), this.ce = [], null === (ui = this._n) || void 0 === ui || ui.stop(), this._n = void 0, this.ae = !1;
          try {
            var Ui;
            null === (Ui = this.se) || void 0 === Ui || Ui.call(this)
          } catch (ii) {
            eG.warn("could not stop rrweb", ii)
          }
          this.se = void 0
        }
        zn() {
          if (!this.jn || 0 === this.$e) return !1;
          if (this.Pe) return !0;
          this.Pe = !0, this.Hn = void 0;
          const ii = this.Oe;
          return this.Nn(), this.qn(), this.jn.catch((() => {})).then((() => {
            ii === this.Oe && (this.Pe = !1, this.Ye(), this.tn(), this.Un(), this.Fn(), eG.info("stopped"))
          })).catch((() => {
            this.Pe = !1, this.Un(), this.Fn(), eG.info("stopped")
          })), !0
        }
        stop() {
          if (this.qn(), this.Ue) this.Xe();
          else if (this.zn()) return;
          this.Ye(), this.tn(), this.Un(), this.Fn(), eG.info("stopped")
        }
        Un() {
          this.Ke(void 0, {
            preserveLogDedup: this.Ue
          }), this.ye = !1
        }
        flushBeforeIdentityReset() {
          (this.isStarted || this.Pe) && (this.Xe(), this.Ye())
        }
        He(ii) {
          this.Ue = !0, this.le = Date.now();
          try {
            var ui, Ui;
            this.stop(), this.Wn = void 0, this.me = 0, this.fe = 0, this.ve = 0, this.pe = 0, null === (ui = mG()) || void 0 === ui || null === (Ui = ui.resetSnapshotCostState) || void 0 === Ui || Ui.call(ui), this.start("session_id_changed")
          } finally {
            this.Ue = !1
          }
          this.Ke(ii ? "no_interaction_since_session_rotated" : void 0), this.ye = !1
        }
        Ke(ii) {
          let {
            preserveLogDedup: ui = !1
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.ge = !DR(ii), this.Hn = ii, DR(ii)) return void(ui || (this.Vn = void 0));
          if (this.Ue) return;
          const Ui = `${this.sessionId}:${ii}`;
          Ui !== this.Vn && (this.Vn = Ui, eG.info(`holding buffer: ${ii}. nothing is uploaded until the user interacts with the page`))
        }
        Rn() {
          this.isStarted || (this.we = !0), this.ge && (this.Ke(void 0), this.ye = !1, this.be && (this.be = !1, this.jt()), this.Gn())
        }
        discard() {
          let {
            discardProducerEvents: ii = !1
          } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          this.ge = !0, ii && (this.tn(), this.qn()), this.tn(), this.Fn(), this.tn(), this.Un(), eG.info("discarded")
        }
        Qn(ii, ui, Ui, ei, Ri) {
          if (-1 === Ui) return this.me += 1, void eG.warn("could not stringify event - dropping it to keep the rest of the recording");
          const Wi = {
            $snapshot_bytes: Ui,
            $snapshot_data: ui,
            $session_id: ei,
            $window_id: Ri
          };
          "disabled" !== this.status ? (this.Zn(ii, ei), this.Jn(Wi)) : this.tn()
        }
        Kn() {
          try {
            this.Xn()
          } catch (ii) {
            this.Se || (this.Se = !0, eG.error("could not track full snapshot cost", ii))
          }
        }
        Xn() {
          var ii, ui;
          const Ui = null === (ii = mG()) || void 0 === ii || null === (ui = ii.getLastSnapshotCost) || void 0 === ui ? void 0 : ui.call(ii);
          Ui && Ui !== this.Wn && (this.Wn = Ui, 500 > Ui.durationMs || eG.warn("full snapshot was slow, the page may have been unresponsive while it ran", {
            durationMs: Math.round(Ui.durationMs),
            stylesheetMs: Math.round(Ui.stylesheetMs),
            nodeCount: Ui.nodeCount,
            cssRuleCount: Ui.cssRuleCount,
            nonDeferrableCssRuleCount: Ui.nonDeferrableCssRuleCount,
            deferredStylesheetCount: Ui.deferredStylesheetCount
          }))
        }
        Zn(ii, ui) {
          2 !== ii.type ? 3 === ii.type && (DR(this.Te) || this.Te === ui || this.Re === ui || (this.Re = ui, eG.info("incremental snapshot for a session with no full snapshot - requesting one", {
            sessionId: ui
          }), this.jt())) : this.Te = ui
        }
        Yn(ii) {
          ii.counted && ii.generation === this.Oe && (this.$e = Math.max(0, this.$e - 1)), ii.counted = !1, this.Ae = this.Ae.filter((ui => ui !== ii))
        }
        ti(ii, ui, Ui) {
          ii.processed || ii.generation !== this.Oe || (ii.processed = !0, this.Qn(ii.event, ui, Ui, ii.targetSessionId, ii.targetWindowId))
        }
        ei(ii) {
          try {
            let ui, Ui = ii.event;
            if (ii.compressionEnabled) try {
              ({
                event: Ui,
                size: ui
              } = TG(ii.event))
            } catch (ii) {
              eG.warn("could not process queued compression event - will use uncompressed event", ii)
            }
            DR(ui) && (ui = nm(ii.event));
            try {
              this.ti(ii, Ui, ui)
            } catch (ii) {
              eG.warn("could not capture queued compression event", ii)
            }
          } finally {
            this.Yn(ii)
          }
        }
        Xe() {
          [...this.Ae].forEach((ii => {
            try {
              this.ei(ii)
            } catch (ii) {
              eG.warn("could not drain queued compression event", ii)
            }
          }))
        }
        ni(ii, ui, Ui, ei) {
          var Ri = this;
          const mi = {
            event: ii,
            compressionEnabled: ui,
            targetSessionId: Ui,
            targetWindowId: ei,
            generation: this.Oe,
            processed: !1,
            counted: !0
          };
          this.Ae.push(mi), this.$e += 1;
          const li = (Gi = Wi((function*() {
            try {
              if (mi.processed) return;
              let Ui, ei;
              try {
                const Ri = ui ? dG(ii) ? yield function(ii) {
                  return qG.apply(this, arguments)
                }(ii): TG(ii): {
                  event: ii,
                  size: nm(ii)
                };
                Ui = Ri.event, ei = Ri.size
              } catch (ui) {
                eG.warn("could not process queued compression event - will use uncompressed event", ui), Ui = ii, ei = nm(ii)
              }
              Ri.ti(mi, Ui, ei)
            } finally {
              Ri.Yn(mi)
            }
          })), function() {
            return Gi.apply(this, arguments)
          });
          var Gi;
          this.jn = this.jn ? this.jn.catch((() => {})).then(li) : li()
        }
        onRRwebEmit(ii) {
          var ui, Ui, ei, Ri, Wi, mi, li, Gi, Ii, vi, Si, Pi;
          if (!this._instance.sessionManager) return;
          if (this.Cn(), !ii || !PR(ii)) return;
          if (4 === ii.type) {
            const ui = this.mn(ii.data.href);
            if (this.xn = ui, !ui) return;
            ii.data.href = ui
          } else this.Sn();
          if (null === (ui = this.re) || void 0 === ui || ui.checkUrlTriggers(this.sessionId, (() => this.En()), (() => this.An()), ((ii, ui) => this.$n(ii, ui))), this.Y.urlBlocked && (5 !== (vi = ii).type || "recording paused" !== vi.data.tag)) return;
          2 === ii.type && (this.Kn(), Promise.resolve().then((() => this.Kn())), this.Mn(), null === (Si = this.Bn) || void 0 === Si || Si.reset(), null === (Pi = this._instance.persistence) || void 0 === Pi || Pi.register_once({
            $debug_first_full_snapshot_timestamp: ii.timestamp
          }, void 0));
          const Di = 2 === ii.type && (null === (Ui = this.re) || void 0 === Ui ? void 0 : Ui.hasPendingTriggers(this.sessionId));
          Di && this.ii();
          const Zi = this.Bn ? this.Bn.throttleMutations(ii) : ii;
          if (!Zi) return void(!0 === this.de && this.he++);
          const Xi = function(ii) {
              const ui = ii;
              if (ui && PR(ui) && 6 === ui.type && PR(ui.data) && "rrweb/console@1" === ui.data.plugin) {
                ui.data.payload.payload.length > 10 && (ui.data.payload.payload = ui.data.payload.payload.slice(0, 10), ui.data.payload.payload.push("...[truncated]"));
                const Ui = [];
                for (let ii = 0; ui.data.payload.payload.length > ii; ii++) Ui.push(ui.data.payload.payload[ii] && ui.data.payload.payload[ii].length > 2e3 ? ui.data.payload.payload[ii].slice(0, 2e3) + "...[truncated]" : ui.data.payload.payload[ii]);
                return ui.data.payload.payload = Ui, ii
              }
              return ii
            }(Zi),
            Qi = function(ii) {
              return rG(ii) ? ii.data.payload : null
            }(Xi),
            zi = function(ii) {
              return kG(ii) ? ii.data.payload : null
            }(Xi),
            Yi = function(ii) {
              return gG(ii) ? ii.data.payload : null
            }(Xi);
          Qi || zi ? (null == Qi ? void 0 : Qi.lastActivityTimestamp) && (Xi.timestamp = Qi.lastActivityTimestamp) : (null == Yi ? void 0 : Yi.sessionId) || this.ri(Xi);
          const di = null !== (ei = null !== (Ri = null !== (Wi = null == Qi ? void 0 : Qi.currentSessionId) && void 0 !== Wi ? Wi : null == zi ? void 0 : zi.nextSessionId) && void 0 !== Ri ? Ri : null == Yi ? void 0 : Yi.sessionId) && void 0 !== ei ? ei : this.Xt,
            si = null !== (mi = null !== (li = null !== (Gi = null == Qi ? void 0 : Qi.currentWindowId) && void 0 !== Gi ? Gi : null == zi ? void 0 : zi.nextWindowId) && void 0 !== li ? li : null == Yi ? void 0 : Yi.windowId) && void 0 !== mi ? mi : this.je;
          if (!0 === this.de && ! function(ii) {
              return gG(ii) || rG(ii) || kG(ii)
            }(Xi)) return void(function(ii) {
            return 2 === ii.type || 4 === ii.type || 3 === ii.type && 9 !== ii.data.source
          }(Xi) && this.he++);
          2 === Xi.type && (this.he = 0), Yi && (Xi.timestamp = Yi.lastActivityTimestamp + Yi.threshold);
          const Oi = this.ae;
          this.ae = !0, Di ? this.kn(!0) : Oi || this.kn();
          const ti = null === (Ii = this._instance.config.session_recording.compress_events) || void 0 === Ii || Ii;
          if (5 === Xi.type && "$json_ld" === Xi.data.tag) {
            let ui;
            try {
              ui = uR ? this.mn(uR.location.href) : void 0
            } catch (ii) {}
            Xi.data.href = ui
          }
          if (this.$e > 0 || ti && dG(Xi)) return void this.ni(Xi, ti, di, si);
          const {
            event: Ti,
            size: qi
          } = ti ? TG(Xi) : {
            event: Xi,
            size: nm(Xi)
          };
          this.Qn(Xi, Ti, qi, di, si)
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
          }) : Wm
        }
        log(ii) {
          let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "log";
          var Ui;
          null === (Ui = this._instance.sessionRecording) || void 0 === Ui || Ui.onRRwebEmit({
            type: 6,
            data: {
              plugin: "rrweb/console@1",
              payload: {
                level: ui,
                trace: [],
                payload: [JSON.stringify(ii)]
              }
            },
            timestamp: Date.now()
          })
        }
        overrideLinkedFlag() {
          this.et.linkedFlagSeen = !0, this.jt(), this.Rn(), this.qt("linked_flag_overridden")
        }
        overrideSampling() {
          var ii;
          null === (ii = this._instance.persistence) || void 0 === ii || ii.register({
            $session_is_sampled: this.sessionId,
            $replay_sample_rate: null
          }), this.jt(), this.Rn(), this.qt("sampling_overridden")
        }
        overrideTrigger(ii) {
          this.$n(ii), this.Rn()
        }
        oi() {
          try {
            var ii;
            const ui = null == uR || null === (ii = uR.location) || void 0 === ii ? void 0 : ii.href;
            if (!ui) return;
            const Ui = this.mn(ui);
            if (!Ui) return;
            return new URL(Ui).hostname || void 0
          } catch (ii) {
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
          return this.Te !== this.Rt.sessionId && 0 !== this.Rt.data.length && this.Rt.data.every((ii => 5 === (null == ii ? void 0 : ii.type) && !rG(ii) && !kG(ii)))
        }
        li() {
          var ii, ui;
          return null !== (ii = null === (ui = this.re) || void 0 === ui ? void 0 : ui.getPendingTriggerConditions(this.sessionId)) && void 0 !== ii ? ii : []
        }
        ui(ii) {
          if ("buffering" !== ii) return DR(this.ci) || this._instance.register_for_session({
            [LW]: []
          }), void(this.ci = void 0);
          const ui = this.li();
          if (0 === ui.length) return DR(this.ci) || this._instance.register_for_session({
            [LW]: []
          }), void(this.ci = void 0);
          const Ui = ui.join(", "),
            ei = `${this.sessionId}:${Ui}`;
          ei !== this.ci && (this.ci = ei, this._instance.register_for_session({
            [LW]: ui
          }), eG.info(`buffering: ${Ui}`))
        }
        di() {
          var ii;
          return "memory" !== this._instance.config.persistence && !0 !== (null === (ii = this._instance.persistence) || void 0 === ii ? void 0 : ii.hi) && Xl.At()
        }
        fi() {
          0 !== this.Rt.data.length && this.Rt.size !== this.pi && 943718.4 >= this.Rt.size && this.di() && (this.pi = this.Rt.size, Xl.$t(this.an, this.Rt))
        }
        Ln() {
          if (this.Ee || !this.di()) return;
          this.Ee = !0;
          const ii = Xl.Dt(this.an);
          Xl.Pt(this.an), PR(ii) && vR(ii.data) && 0 !== ii.data.length && vR(ii.sizes) && ii.sizes.length === ii.data.length && zR(ii.size) && ii.sessionId === this.Xt && ii.windowId === this.je && (this.Rt.data.length > 0 || (this.Rt = ii))
        }
        Ye() {
          let ii = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          var ui;
          if (this.Nn(), this.ge) return this.Rt;
          if (this.ai()) return this.Rt.size > 943718.4 ? this.tn() : (ii && this.fi(), this.Rt);
          const Ui = this.Rt;
          null === (ui = this.re) || void 0 === ui || ui.ensureSamplingDecision(this.sessionId);
          const Ri = this.Ge(),
            Wi = this.status;
          if (this.ui(Wi), "buffering" === Wi || "paused" === Wi || "disabled" === Wi || Ri) return !ii || "active" !== Wi && "sampled" !== Wi || this.fi(), this.Gn(), this.Rt;
          if (this.Rt !== Ui) return this.Rt;
          if (Ui.data.length > 0) {
            var mi;
            const ii = this.oi();
            Hm(Ui).forEach((ui => {
              try {
                var Ui;
                null === (Ui = this.Be) || void 0 === Ui || Ui.trackSize(ui.sessionId, ui.size), this.mi(ei(ei(ei(ei({
                  $snapshot_bytes: ui.size,
                  $snapshot_data: ui.data,
                  $session_id: ui.sessionId,
                  $window_id: ui.windowId,
                  $lib: Ql.LIB_NAME,
                  $lib_version: Ql.LIB_VERSION,
                  $snapshot_host: ii
                }, this.fe > 0 ? {
                  $sdk_debug_replay_throttled_mutations_dropped: this.fe
                } : {}), this.ve > 0 ? {
                  $sdk_debug_replay_oversized_mutations_dropped: this.ve
                } : {}), this.pe > 0 ? {
                  $sdk_debug_replay_oversized_mutation_bytes_dropped: this.pe
                } : {}), this.me > 0 ? {
                  $sdk_debug_replay_unstringifiable_events_dropped: this.me
                } : {}))
              } catch (ii) {
                eG.warn("could not capture snapshot chunk - skipping it", ii)
              }
            })), DR(this.pi) || (Xl.Pt(this.an), this.pi = void 0), null === (mi = this.re) || void 0 === mi || mi.onFlushComplete()
          }
          return this.tn()
        }
        Jn(ii) {
          var ui;
          const Ui = 2 + ((null === (ui = this.Rt) || void 0 === ui ? void 0 : ui.data.length) || 0),
            ei = ii.$session_id,
            Ri = this.Rt.sessionId !== ei;
          if (Ri || !0 !== this.de && !this.ge && this.Rt.size + ii.$snapshot_bytes + Ui > 943718.4) {
            const ui = this.Xt;
            if (this.Rt = this.Ye(), this.Xt !== ui) return;
            Ri && this.Rt.data.length > 0 && (this.Rt = this.tn()), this.Rt.sessionId = ei, this.Rt.windowId = ii.$window_id
          }
          this.ge && (this.be || this.Rt.size + ii.$snapshot_bytes + Ui > 943718.4) ? this.be = !0 : (this.Rt.size += ii.$snapshot_bytes, this.Rt.data.push(ii.$snapshot_data), this.Rt.sizes.push(ii.$snapshot_bytes), !0 === this.de || this.ge || this.Gn())
        }
        mi(ii) {
          this._instance.capture("$snapshot", ii, {
            _url: this._instance.requestRouter.endpointFor("api", this.oe),
            _noTruncate: !0,
            _batchKey: "recordings",
            skip_client_rate_limiting: !0
          })
        }
        get Qe() {
          var ii, ui;
          const Ui = null === (ii = this.Rt) || void 0 === ii ? void 0 : ii.data[(null === (ui = this.Rt) || void 0 === ui ? void 0 : ui.data.length) - 1];
          return Ui ? Ui.timestamp - this._sessionStartTimestamp : null
        }
        ii() {
          if (!this.Rt || 0 === this.Rt.data.length) return this.tn();
          let ii = -1;
          for (let ui = this.Rt.data.length - 1; ui >= 0; ui--)
            if (4 === this.Rt.data[ui].type) {
              ii = ui;
              break
            } return 0 > ii ? this.tn() : (this.Rt.data = this.Rt.data.slice(ii), this.Rt.sizes = this.Rt.sizes.slice(ii), this.Rt.size = this.Rt.sizes.reduce(((ii, ui) => ii + ui), 0), this.Rt)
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
        qt(ii, ui) {
          this._instance.register_for_session({
            [Rm]: ii
          }), eG.info(ii.replace("_", " "), ui), "session_id_changed" !== ii && this.Vt("$recording_started", ei({
            reason: ii
          }, ui))
        }
        gi(ii) {
          var ui;
          return 3 === ii.type && -1 !== RG.indexOf(null === (ui = ii.data) || void 0 === ui ? void 0 : ui.source)
        }
        ri(ii) {
          const ui = this.gi(ii);
          ui || !0 === this.de || ii.timestamp - this.le > this.te && (this.de = !0, clearInterval(this.Tn), this.Vt("sessionIdle", {
            eventTimestamp: ii.timestamp,
            lastActivityTimestamp: this.le,
            threshold: this.te,
            bufferLength: this.Rt.data.length,
            bufferSize: this.Rt.size,
            sessionId: this.Xt,
            windowId: this.je
          }), this.Ye());
          const {
            windowId: Ui,
            sessionId: ei
          } = this.Yt.checkAndGetSessionAndWindowId(!ui, ii.timestamp);
          let Ri = !1;
          if (ui && (this.le = ii.timestamp, this.de)) {
            const ui = "unknown" === this.de;
            this.de = !1, ui || (this.Vt("sessionNoLongerIdle", {
              reason: "user activity",
              type: ii.type
            }), Ri = !0)
          }
          const Wi = this.Xt !== ei,
            mi = this.je !== Ui;
          if (this.je = Ui, this.Xt = ei, Wi || mi) {
            const ii = Wi && !1 !== this.de;
            ii && (this.de = "unknown"), this.He(ii)
          } else if (ui && this.Rn(), Ri) {
            var li;
            const ii = ["sampled", "active"].includes(this.status) || (null === (li = this.re) || void 0 === li ? void 0 : li.hasPendingTriggers(this.sessionId));
            this.he > 0 && ii && this.jt(), this.kn(), this.Mn()
          }
        }
        ze() {
          var ii;
          null === (ii = this.re) || void 0 === ii || ii.clearConditionalRecordingPersistence()
        }
        get sdkDebugProperties() {
          var ii;
          return {
            $recording_status: this.status,
            $sdk_debug_replay_flush_hold_reason: this.Hn,
            $sdk_debug_replay_internal_buffer_length: this.Rt.data.length,
            $sdk_debug_replay_internal_buffer_size: this.Rt.size,
            $sdk_debug_session_start: this._sessionStartTimestamp,
            $sdk_debug_replay_flushed_size: null === (ii = this.Be) || void 0 === ii ? void 0 : ii.currentTrackedSize(this.sessionId),
            $sdk_debug_replay_rrweb_error: this.ke,
            [Um]: this.yi,
            [em]: this._e
          }
        }
        get yi() {
          var ii, ui, Ui;
          return !!this.se && (null === (ii = null === (ui = lG()) || void 0 === ui || null === (Ui = ui.isRecording) || void 0 === Ui ? void 0 : Ui.call(ui)) || void 0 === ii || ii)
        }
        Dn() {
          var ii;
          if (this.se) return;
          this._e = !0;
          const ui = {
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
            Ui = this._instance.config.session_recording;
          for (const [vi, Si] of Object.entries(Ui || {}))
            if (vi in ui)
              if ("maskInputOptions" === vi) ui.maskInputOptions = ei({
                password: !0
              }, Si);
              else if ("sampling" === vi) {
            const ii = null != Si ? Si : {},
              Ui = {};
            DR(ii.mousemove) || (Ui.mousemove = ii.mousemove), DR(ii.mouseInteraction) || (Ui.mouseInteraction = ii.mouseInteraction), ui.sampling = Ui
          } else ui[vi] = Si;
          var Ri, Wi, mi, li;
          !0 === (null == Ui ? void 0 : Ui.captureJsonLd) && !0 !== ui.slimDOMOptions && "all" !== ui.slimDOMOptions && (ui.slimDOMOptions = ei(ei({}, ui.slimDOMOptions), {}, {
            script: !0
          })), this.dn && this.dn.enabled && (ui.recordCanvas = !0, ui.sampling = ei(ei({}, ui.sampling), {}, {
            canvas: this.dn.fps
          }), ui.dataURLOptions = {
            type: "image/webp",
            quality: this.dn.quality
          }, ui.canvasResolutionScale = this.cn, ui.canvasMasking = {
            configured: () => {
              var ii;
              return SR(null === (ii = this._instance.config.session_recording) || void 0 === ii || null === (ii = ii.canvasCapture) || void 0 === ii ? void 0 : ii.maskRegionsFn)
            },
            regionsFn: ii => {
              var ui;
              const Ui = null === (ui = this._instance.config.session_recording) || void 0 === ui || null === (ui = ui.canvasCapture) || void 0 === ui ? void 0 : ui.maskRegionsFn;
              if (SR(Ui)) try {
                var ei;
                return null !== (ei = Ui(ii)) && void 0 !== ei ? ei : null
              } catch (ii) {
                return this.Ie || (this.Ie = !0, eG.warn("canvasCapture.maskRegionsFn threw, canvas frames will be skipped", ii)), null
              }
            }
          }), this.ln && (ui.maskAllInputs = null === (Ri = this.ln.maskAllInputs) || void 0 === Ri || Ri, ui.maskTextSelector = null !== (Wi = this.ln.maskTextSelector) && void 0 !== Wi ? Wi : void 0, ui.blockSelector = null !== (mi = this.ln.blockSelector) && void 0 !== mi ? mi : void 0, ui.maskAllElementAttributes = null !== (li = this.ln.maskAllElementAttributes) && void 0 !== li && li), ui.maskAllElementAttributes && ui.maskAttributeFn && (ui.maskAttributeFn = void 0, this.Ce || (this.Ce = !0, eG.warn('`maskAllElementAttributes` and `maskAttributeFn` are mutually exclusive, and `maskAttributeFn` is being ignored. Remove one of the two. Note that `maskAllElementAttributes` can also come from your project\'s "Privacy and masking" settings. See https://posthog.com/docs/session-replay/privacy'))), this.un();
          const Gi = lG();
          if (!Gi) return void eG.error("_startRecorder was called but rrwebRecord is not available. This indicates something has gone wrong.");
          this.Bn = null !== (ii = this.Bn) && void 0 !== ii ? ii : new Dl(Gi, {
            refillRate: this._instance.config.session_recording.__mutationThrottlerRefillRate,
            bucketSize: this._instance.config.session_recording.__mutationThrottlerBucketSize,
            onBlockedNode: (ii, ui) => {
              const Ui = `Too many mutations on node '${ii}'. Rate limiting. This could be due to SVG animations or something similar`;
              eG.info(Ui, {
                node: ui
              }), this.log("[SessionRecording] " + Ui, "warn")
            },
            onDroppedAttributeMutations: ii => this.fe += ii,
            bytesRefillRate: this._instance.config.session_recording.__mutationBytesRefillRate,
            bytesBucketSize: this._instance.config.session_recording.__mutationBytesBucketSize,
            resyncIntervalMs: this.In,
            onDroppedOversizedMutation: ii => {
              0 === this.ve && this.log("[SessionRecording] Dropped an oversized DOM mutation to keep the recording playable. The recording will resync with a full snapshot.", "warn"), this.ve += 1, this.pe += ii
            },
            requestFullSnapshot: () => this.jt()
          });
          const Ii = this.vn();
          if (this.se = Gi(ei(ei({
              emit: ii => {
                this.onRRwebEmit(ii)
              },
              plugins: Ii,
              errorHandler: (ii, ui) => "rrweb" === ui && (this.Me || (this.Me = !0, eG.error("rrweb internal error - recording will continue but may be incomplete", ii)), !0)
            }, ui), {}, {
              recordAfter: "DOMContentLoaded"
            })), !this.se) return this.ke = !0, void eG.error("rrweb failed to start - Loss of recording data is possible. Check the browser console for rrweb errors.");
          this.ke = !1, !0 === (null == Ui ? void 0 : Ui.captureJsonLd) && eR && (null == uR ? void 0 : uR.MutationObserver) && !this._n && (this._n = function(ii, ui, Ui) {
            const ei = new WeakMap,
              Ri = Ui.getCaptureState || (() => !0);
            let Wi = nl;
            const mi = function(ii, ui) {
                const Ui = ui.attributeFilter;
                return ui.maskAllElementAttributes || ui.maskAttributeFn || (null == Ui ? void 0 : Ui.length) && !Ui.includes("id") ? El : Ui => {
                  const ei = ii.getElementById(Ui);
                  return !!ei && "SCRIPT" !== ei.nodeName && (!ui.isRecordedElement || ui.isRecordedElement(ei)) && !iG(ei, ui.blockClass, ui.blockSelector)
                }
              }(ii, Ui),
              li = ui => {
                try {
                  const li = Ri();
                  if (!Wi || !1 === li || !ui.isConnected || ui.ownerDocument !== ii || function(ii, ui) {
                      return iG(ii, ui.blockClass, ui.blockSelector) || iG(ii, ui.maskTextClass, ui.maskTextSelector)
                    }(ui, Ui)) return;
                  const Gi = function(ii) {
                    let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : El,
                      Ui = arguments.length > 2 ? arguments[2] : void 0;
                    if (!ii || ii.length > nl) return null;
                    try {
                      const ei = JSON.parse(ii),
                        Ri = {
                          maskUrl: Ui,
                          remainingNodes: 2048,
                          exceeded: !1
                        },
                        Wi = vR(ei) ? ei.map((ii => pl(ii, ui, Ri))) : pl(ei, ui, Ri);
                      if (Ri.exceeded || XR(Wi) || vR(Wi) && (!Wi.length || Wi.some(XR))) return null;
                      const mi = JSON.stringify(Wi);
                      return mi.length > 2e4 ? null : [Wi, mi]
                    } catch (ii) {
                      return null
                    }
                  }(ui.text, mi, Ui.maskUrl);
                  if (!Gi) return void ei.delete(ui);
                  const [Ii, vi] = Gi;
                  if (XR(li)) return void ei.set(ui, vi);
                  if (ei.get(ui) !== vi) {
                    if (vi.length > Wi) return void(Wi = 0);
                    Ui.emit(Ii) && (ei.set(ui, vi), Wi -= vi.length)
                  }
                } catch (ii) {
                  return
                }
              };
            try {
              const Ui = new ui((ii => {
                try {
                  if (!Wi || !1 === Ri()) return;
                  const ui = ii => {
                    for (const ui of uG(ii)) li(ui)
                  };
                  for (const Ui of ii)
                    if ("childList" === Ui.type) Ll(Ui.target) && li(Ui.target), Ui.addedNodes.forEach(ui);
                    else if ("characterData" === Ui.type) {
                    const ii = Ui.target.parentNode;
                    ii && Ll(ii) && li(ii)
                  } else "attributes" === Ui.type && Ll(Ui.target) && li(Ui.target)
                } catch (ii) {
                  return
                }
              }));
              return Ui.observe(ii, {
                attributes: !0,
                attributeFilter: ["type"],
                characterData: !0,
                childList: !0,
                subtree: !0
              }), {
                scan() {
                  let ui = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
                  Wi && !1 !== Ri() && uG(ii.documentElement).forEach((ii => {
                    ui && ei.delete(ii), li(ii)
                  }))
                },
                stop: () => Ui.disconnect()
              }
            } catch (ii) {
              return {
                scan() {},
                stop() {}
              }
            }
          }(eR, uR.MutationObserver, {
            maskUrl: ii => this.mn(ii),
            attributeFilter: ui.attributeFilter,
            blockClass: ui.blockClass,
            blockSelector: ui.blockSelector,
            isRecordedElement: ii => Gi.mirror.getId(ii) > 0,
            maskAllElementAttributes: ui.maskAllElementAttributes,
            maskAttributeFn: ui.maskAttributeFn,
            maskTextClass: ui.maskTextClass,
            maskTextSelector: ui.maskTextSelector,
            getCaptureState: () => {
              var ii;
              return !0 !== (null === (ii = this._instance.config.session_recording) || void 0 === ii ? void 0 : ii.captureJsonLd) || this.Y.urlBlocked || this.Y.isCurrentUrlBlocked() ? null : this.bn()
            },
            emit: ii => this.wn(ii)
          }), this.Y.isCurrentUrlBlocked() && this._n.scan()), this.le = Date.now(), this.de = YR(this.de) ? this.de : "unknown", this.tryAddCustomEvent("$remote_config_received", this.ne), this.Vt("$session_options", {
            sessionRecordingOptions: ui,
            activePlugins: Ii.map((ii => null == ii ? void 0 : ii.name))
          }), this.Vt("$posthog_config", {
            config: this._instance.config
          })
        }
        tryAddCustomEvent(ii, ui) {
          return this.Vt(ii, ui)
        }
      };
      mR.__PosthogExtensions__ = mR.__PosthogExtensions__ || {}, mR.__PosthogExtensions__.rrwebPlugins = {
        getRecordConsolePlugin: ii => ({
          name: "rrweb/console@1",
          observer: iR,
          options: ii
        }),
        getRecordNetworkPlugin: ii => ({
          name: "rrweb/network@1",
          observer: yW,
          options: ii
        })
      }, mR.__PosthogExtensions__.rrweb = {
        record: ye,
        version: "v2",
        wasMaxDepthReached: () => eU,
        resetMaxDepthState() {
          eU = !1, UU = !1
        },
        getLastSnapshotCost: () => oi,
        getMutationCost: () => ei({}, Mi),
        getDeferredStylesheetStats: () => ei({}, bi),
        getDiscardedDurationSamples: () => Vi,
        getObserverInitFailures: () => pU.size ? Array.from(pU) : void 0,
        resetSnapshotCostState() {
          Ni = 0, yi = 0, Ki = 0, ni = 0, Vi = 0, ci = {
            durationMs: 0,
            stylesheetMs: 0,
            nodeCount: 0,
            cssRuleCount: 0,
            nonDeferrableCssRuleCount: 0,
            deferredStylesheetCount: 0
          }, oi = null, Fi = null, xi = [], ai = 0, Ai = 0, Mi = {
            slowestBatchMs: 0
          }, bi = {
            deferredCount: 0,
            failedCount: 0,
            abandonedCount: 0,
            totalMs: 0,
            slowestSliceMs: 0
          }
        }
      }, mR.__PosthogExtensions__.initSessionRecording = (ii, ui) => new jG(ii, ui)
    }()
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);