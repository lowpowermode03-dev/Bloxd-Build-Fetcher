/*! For license information please see 4rici8.337.c6599d24.chunk.js.LICENSE.txt */
export const id = 337;
export const ids = [337];
export const modules = {
  43825: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => nm,
      h: () => Vm,
      l: () => Hm,
      n: () => vG
    });
    var ei, Ri = Object.defineProperty,
      Wi = (ii, ui, Ui) => ((ii, ui, Ui) => ui in ii ? Ri(ii, ui, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: Ui
      }) : ii[ui] = Ui)(ii, "symbol" !== typeof ui ? ui + "" : ui, Ui),
      mi = Object.defineProperty,
      li = (ii, ui, Ui) => ((ii, ui, Ui) => ui in ii ? mi(ii, ui, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: Ui
      }) : ii[ui] = Ui)(ii, "symbol" !== typeof ui ? ui + "" : ui, Ui),
      Gi = (ii => (ii[ii.Document = 0] = "Document", ii[ii.DocumentType = 1] = "DocumentType", ii[ii.Element = 2] = "Element", ii[ii.Text = 3] = "Text", ii[ii.CDATA = 4] = "CDATA", ii[ii.Comment = 5] = "Comment", ii))(Gi || {});
    const Ii = {
        Node: ["childNodes", "parentNode", "parentElement", "textContent", "ownerDocument", "firstChild", "lastChild", "nextSibling", "previousSibling"],
        ShadowRoot: ["host", "styleSheets"],
        Element: ["shadowRoot", "querySelector", "querySelectorAll"],
        MutationObserver: []
      },
      vi = {
        Node: ["contains", "getRootNode"],
        ShadowRoot: ["getSelection"],
        Element: [],
        MutationObserver: ["constructor"]
      },
      Si = {},
      Pi = {};

    function Di(ii) {
      if (Si[ii]) return Si[ii];
      const ui = globalThis[ii],
        Ui = ui.prototype,
        ei = ii in Ii ? Ii[ii] : void 0,
        Ri = Boolean(ei && ei.every((ii => {
          var ui, ei;
          return Boolean(null == (ei = null == (ui = Object.getOwnPropertyDescriptor(Ui, ii)) ? void 0 : ui.get) ? void 0 : ei.toString().includes("[native code]"))
        }))),
        Wi = ii in vi ? vi[ii] : void 0,
        mi = Boolean(Wi && Wi.every((ii => {
          var ui;
          return "function" === typeof Ui[ii] && (null == (ui = Ui[ii]) ? void 0 : ui.toString().includes("[native code]"))
        })));
      if (Ri && mi && !globalThis.Zone) return Si[ii] = ui.prototype, ui.prototype;
      try {
        const ei = document.createElement("iframe");
        ei.style.display = "none", document.body.appendChild(ei);
        const Ri = ei.contentWindow;
        if (!Ri) return ui.prototype;
        const Wi = Ri[ii].prototype;
        if (!Wi) return ei.remove(), Ui;
        const mi = navigator.userAgent;
        return mi.includes("Safari") && !mi.includes("Chrome") ? (ei.classList.add("rr-block"), ei.setAttribute("__rrwebUntaintedMutationObserver", ""), Pi[ii] = () => ei.remove()) : ei.remove(), Si[ii] = Wi
      } catch {
        return Ui
      }
    }
    const Zi = {};

    function Xi(ii, ui, Ui) {
      var ei, Ri;
      const Wi = null == (ei = Zi[ii]) ? void 0 : ei[Ui];
      if (Wi) return Wi.call(ui);
      const mi = Di(ii),
        li = null == (Ri = Object.getOwnPropertyDescriptor(mi, Ui)) ? void 0 : Ri.get;
      return li ? ((Zi[ii] || (Zi[ii] = {}))[Ui] = li, li.call(ui)) : ui[Ui]
    }
    const Qi = {};

    function zi(ii, ui, Ui) {
      const ei = `${ii}.${String(Ui)}`;
      if (Qi[ei]) return Qi[ei].bind(ui);
      const Ri = Di(ii)[Ui];
      return "function" !== typeof Ri ? ui[Ui] : (Qi[ei] = Ri, Ri.bind(ui))
    }
    let Yi = Date.now;
    /[1-9][0-9]{12}/.test(Date.now().toString()) || (Yi = () => (new Date).getTime());
    const di = {
      ownerDocument: function(ii) {
        return Xi("Node", ii, "ownerDocument")
      },
      childNodes: function(ii) {
        return Xi("Node", ii, "childNodes")
      },
      parentNode: function(ii) {
        return Xi("Node", ii, "parentNode")
      },
      parentElement: function(ii) {
        return Xi("Node", ii, "parentElement")
      },
      textContent: function(ii) {
        return Xi("Node", ii, "textContent")
      },
      firstChild: function(ii) {
        return Xi("Node", ii, "firstChild")
      },
      lastChild: function(ii) {
        return Xi("Node", ii, "lastChild")
      },
      nextSibling: function(ii) {
        return Xi("Node", ii, "nextSibling")
      },
      previousSibling: function(ii) {
        return Xi("Node", ii, "previousSibling")
      },
      contains: function(ii, ui) {
        return zi("Node", ii, "contains")(ui)
      },
      getRootNode: function(ii) {
        return zi("Node", ii, "getRootNode")()
      },
      host: function(ii) {
        return ii && "host" in ii ? Xi("ShadowRoot", ii, "host") : null
      },
      styleSheets: function(ii) {
        return ii.styleSheets
      },
      shadowRoot: function(ii) {
        return ii && "shadowRoot" in ii ? Xi("Element", ii, "shadowRoot") : null
      },
      querySelector: function(ii, ui) {
        return Xi("Element", ii, "querySelector")(ui)
      },
      querySelectorAll: function(ii, ui) {
        return Xi("Element", ii, "querySelectorAll")(ui)
      },
      nowTimestamp: Yi,
      mutationObserverCtor: function() {
        return [Di("MutationObserver").constructor, Pi.MutationObserver ?? (() => {})]
      },
      patch: function(ii, ui, Ui) {
        try {
          if (!(ui in ii)) return () => {};
          const ei = ii[ui],
            Ri = Ui(ei);
          return "function" === typeof Ri && (Ri.prototype = Ri.prototype || {}, Object.defineProperties(Ri, {
            __rrweb_original__: {
              enumerable: !1,
              value: ei
            }
          })), ii[ui] = Ri, () => {
            ii[ui] = ei
          }
        } catch {
          return () => {}
        }
      }
    };

    function si(ii) {
      return ii.nodeType === ii.ELEMENT_NODE
    }

    function Oi(ii) {
      const ui = ii && "host" in ii && "mode" in ii && di.host(ii) || null;
      return Boolean(ui && "shadowRoot" in ui && di.shadowRoot(ui) === ii)
    }

    function ti(ii) {
      return "[object ShadowRoot]" === Object.prototype.toString.call(ii)
    }

    function Ti(ii) {
      try {
        const Ui = ii.rules || ii.cssRules;
        if (!Ui) return null;
        let ei = ii.href;
        !ei && ii.ownerNode && (ei = ii.ownerNode.baseURI);
        const Ri = Array.from(Ui, (ii => qi(ii, ei))).join("");
        return (ui = Ri).includes(" background-clip: text;") && !ui.includes(" -webkit-background-clip: text;") && (ui = ui.replace(/\sbackground-clip:\s*text;/g, " -webkit-background-clip: text; background-clip: text;")), ui
      } catch (Ui) {
        return null
      }
      var ui
    }

    function qi(ii, ui) {
      if (function(ii) {
          return "styleSheet" in ii
        }(ii)) {
        let ui;
        try {
          ui = Ti(ii.styleSheet) || function(ii) {
            const {
              cssText: ui
            } = ii;
            if (ui.split('"').length < 3) return ui;
            const Ui = ["@import", `url(${JSON.stringify(ii.href)})`];
            return "" === ii.layerName ? Ui.push("layer") : ii.layerName && Ui.push(`layer(${ii.layerName})`), ii.supportsText && Ui.push(`supports(${ii.supportsText})`), ii.media.length && Ui.push(ii.media.mediaText), Ui.join(" ") + ";"
          }(ii)
        } catch (Ui) {
          ui = ii.cssText
        }
        return ii.styleSheet.href ? Ki(ui, ii.styleSheet.href) : ui
      } {
        let Ui = ii.cssText;
        return function(ii) {
          return "selectorText" in ii
        }(ii) && ii.selectorText.includes(":") && (Ui = function(ii) {
          const ui = /(\[(?:[\w-]+)[^\\])(:(?:[\w-]+)\])/gm;
          return ii.replace(ui, "$1\\$2")
        }(Ui)), ui ? Ki(Ui, ui) : Ui
      }
    }
    class gi {
      constructor() {
        li(this, "idNodeMap", new Map), li(this, "nodeMetaMap", new WeakMap)
      }
      getId(ii) {
        var ui;
        if (!ii) return -1;
        return (null == (ui = this.getMeta(ii)) ? void 0 : ui.id) ?? -1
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
        this.idNodeMap.delete(ui), ii.childNodes && ii.childNodes.forEach((ii => this.removeNodeFromMap(ii)))
      }
      has(ii) {
        return this.idNodeMap.has(ii)
      }
      hasNode(ii) {
        return this.nodeMetaMap.has(ii)
      }
      add(ii, ui) {
        const Ui = ui.id;
        this.idNodeMap.set(Ui, ii), this.nodeMetaMap.set(ii, ui)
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
    }

    function ri() {
      return new gi
    }

    function ki(ii) {
      let {
        element: ui,
        maskInputOptions: Ui,
        tagName: ei,
        type: Ri,
        value: Wi,
        maskInputFn: mi
      } = ii, li = Wi || "";
      const Gi = Ri && ji(Ri);
      return (Ui[ei.toLowerCase()] || Gi && Ui[Gi]) && (li = mi ? mi(li, ui) : "*".repeat(li.length)), li
    }

    function ji(ii) {
      return ii.toLowerCase()
    }
    const ni = "__rrweb_original__";

    function Vi(ii) {
      const ui = ii.type;
      return ii.hasAttribute("data-rr-is-password") ? "password" : ui ? ji(ui) : null
    }

    function Hi(ii, ui) {
      let Ui;
      try {
        Ui = new URL(ii, ui ?? window.location.href)
      } catch (Ri) {
        return null
      }
      const ei = Ui.pathname.match(/\.([0-9a-z]+)(?:$)/i);
      return (null == ei ? void 0 : ei[1]) ?? null
    }
    const Ei = /url\((?:(')([^']*)'|(")(.*?)"|([^)]*))\)/gm,
      fi = /^(?:[a-z+]+:)?\/\//i,
      Ni = /^www\..*/i,
      yi = /^(data:)([^,]*),(.*)/i;

    function Ki(ii, ui) {
      return (ii || "").replace(Ei, ((ii, Ui, ei, Ri, Wi, mi) => {
        const li = ei || Wi || mi,
          Gi = Ui || Ri || "";
        if (!li) return ii;
        if (fi.test(li) || Ni.test(li)) return `url(${Gi}${li}${Gi})`;
        if (yi.test(li)) return `url(${Gi}${li}${Gi})`;
        if ("/" === li[0]) return `url(${Gi}${function(ii){let ui="";return ui=ii.indexOf("//")>-1?ii.split("/").slice(0,3).join("/"):ii.split("/")[0],ui=ui.split("?")[0],ui}(ui)+li}${Gi})`;
        const Ii = li.split("#")[0],
          vi = li.substring(Ii.length),
          Si = ui.split("#")[0].split("/"),
          Pi = Ii.split("/");
        Si.pop();
        for (const ui of Pi) "." !== ui && (".." === ui ? Si.pop() : Si.push(ui));
        return `url(${Gi}${Si.join("/")}${vi}${Gi})`
      }))
    }
    const ci = "(?:/\\*[^*]*\\*/)|[\\s;]",
      oi = new RegExp(`${ci}|\\b(0)px?`, "g"),
      Fi = new RegExp(ci, "g");

    function xi(ii) {
      return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? ii.replace(Fi, "") : ii.replace(oi, "$1")
    }

    function ai(ii, ui) {
      return function(ii, ui) {
        let Ui = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const ei = Array.from(ui.childNodes),
          Ri = [];
        let Wi = 0;
        if (ei.length > 1 && ii && "string" === typeof ii) {
          let ui = xi(ii, Ui);
          const mi = ui.length / ii.length;
          for (let li = 1; li < ei.length; li++)
            if (ei[li].textContent && "string" === typeof ei[li].textContent) {
              const Gi = xi(ei[li].textContent, Ui),
                Ii = 100;
              let vi = 3;
              for (; vi < Gi.length && (Gi[vi].match(/[a-zA-Z0-9]/) || -1 !== Gi.indexOf(Gi.substring(0, vi), 1)); vi++);
              for (; vi < Gi.length; vi++) {
                let Si = Gi.substring(0, vi),
                  Pi = ui.split(Si),
                  Di = -1;
                if (2 === Pi.length) Di = Pi[0].length;
                else if (Pi.length > 2 && "" === Pi[0] && "" !== ei[li - 1].textContent) Di = ui.indexOf(Si, 1);
                else if (1 === Pi.length) {
                  if (Si = Si.substring(0, Si.length - 1), Pi = ui.split(Si), Pi.length <= 1) return Ri.push(ii), Ri;
                  vi = Ii + 1
                } else vi === Gi.length - 1 && (Di = ui.indexOf(Si));
                if (Pi.length >= 2 && vi > Ii) {
                  const ii = ei[li - 1].textContent;
                  if (ii && "string" === typeof ii) {
                    const Ui = xi(ii).length;
                    Di = ui.indexOf(Si, Ui)
                  } - 1 === Di && (Di = Pi[0].length)
                }
                if (-1 !== Di) {
                  let li = Math.floor(Di / mi);
                  for (; li > 0 && li < ii.length;) {
                    if (Wi += 1, Wi > 50 * ei.length) return Ri.push(ii), Ri;
                    const Gi = xi(ii.substring(0, li), Ui);
                    if (Gi.length === Di) {
                      Ri.push(ii.substring(0, li)), ii = ii.substring(li), ui = ui.substring(Di);
                      break
                    }
                    Gi.length < Di ? li += Math.max(1, Math.floor((Di - Gi.length) / mi)) : li -= Math.max(1, Math.floor((Gi.length - Di) * mi))
                  }
                  break
                }
              }
            }
        }
        return Ri.push(ii), Ri
      }(ii, ui).join("/* rr_split */")
    }
    let Ai = 1;
    const Mi = new RegExp("[^a-z0-9-_:]");

    function bi() {
      return Ai++
    }
    let Ji, wi;
    const Bi = /^[^ \t\n\r\u000c]+/,
      Li = /^[, \t\n\r\u000c]+/;
    const Ci = new WeakMap;

    function iu(ii, ui) {
      return ui && "" !== ui.trim() ? Uu(ii, ui) : ui
    }

    function uu(ii) {
      return Boolean("svg" === ii.tagName || ii.ownerSVGElement)
    }

    function Uu(ii, ui) {
      let Ui = Ci.get(ii);
      if (Ui || (Ui = ii.createElement("a"), Ci.set(ii, Ui)), ui) {
        if (ui.startsWith("blob:") || ui.startsWith("data:")) return ui
      } else ui = "";
      return Ui.setAttribute("href", ui), Ui.href
    }

    function eu(ii, ui, Ui, ei) {
      return ei ? "src" === Ui || "href" === Ui && ("use" !== ui || "#" !== ei[0]) || "xlink:href" === Ui && "#" !== ei[0] || "background" === Ui && ["table", "td", "th"].includes(ui) ? iu(ii, ei) : "srcset" === Ui ? function(ii, ui) {
        if ("" === ui.trim()) return ui;
        let Ui = 0;

        function ei(ii) {
          let ei;
          const Ri = ii.exec(ui.substring(Ui));
          return Ri ? (ei = Ri[0], Ui += ei.length, ei) : ""
        }
        const Ri = [];
        for (; ei(Li), !(Ui >= ui.length);) {
          let Wi = ei(Bi);
          if ("," === Wi.slice(-1)) Wi = iu(ii, Wi.substring(0, Wi.length - 1)), Ri.push(Wi);
          else {
            let ei = "";
            Wi = iu(ii, Wi);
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
      }(ii, ei) : "style" === Ui ? Ki(ei, Uu(ii)) : "object" === ui && "data" === Ui ? iu(ii, ei) : ei : ei
    }

    function Ru(ii, ui, Ui) {
      return ["video", "audio"].includes(ii) && "autoplay" === ji(ui)
    }

    function Wu(ii, ui, Ui) {
      if (!ii) return !1;
      if (ii.nodeType !== ii.ELEMENT_NODE) return !!Ui && Wu(di.parentNode(ii), ui, Ui);
      for (let ei = ii.classList.length; ei--;) {
        const Ui = ii.classList[ei];
        if (ui.test(Ui)) return !0
      }
      return !!Ui && Wu(di.parentNode(ii), ui, Ui)
    }

    function mu(ii, ui, Ui, ei) {
      let Ri;
      if (si(ii)) {
        if (Ri = ii, !di.childNodes(Ri).length) return !1
      } else {
        if (null === di.parentElement(ii)) return !1;
        Ri = di.parentElement(ii)
      }
      try {
        if ("string" === typeof ui) {
          if (ei) {
            if (Ri.closest(`.${ui}`)) return !0
          } else if (Ri.classList.contains(ui)) return !0
        } else if (Wu(Ri, ui, ei)) return !0;
        if (Ui)
          if (ei) {
            if (Ri.closest(Ui)) return !0
          } else if (Ri.matches(Ui)) return !0
      } catch (Wi) {}
      return !1
    }

    function lu(ii, ui) {
      const {
        doc: Ui,
        mirror: ei,
        blockClass: Ri,
        blockSelector: Wi,
        needsMask: mi,
        inlineStylesheet: li,
        maskInputOptions: Ii = {},
        maskTextFn: vi,
        maskInputFn: Si,
        dataURLOptions: Pi = {},
        inlineImages: Di,
        recordCanvas: Zi,
        keepIframeSrcFn: Xi,
        newlyAddedElement: Qi = !1,
        cssCaptured: zi = !1
      } = ui, Yi = function(ii, ui) {
        if (!ui.hasNode(ii)) return;
        const Ui = ui.getId(ii);
        return 1 === Ui ? void 0 : Ui
      }(Ui, ei);
      switch (ii.nodeType) {
        case ii.DOCUMENT_NODE:
          return "CSS1Compat" !== ii.compatMode ? {
            type: Gi.Document,
            childNodes: [],
            compatMode: ii.compatMode
          } : {
            type: Gi.Document,
            childNodes: []
          };
        case ii.DOCUMENT_TYPE_NODE:
          return {
            type: Gi.DocumentType, name: ii.name, publicId: ii.publicId, systemId: ii.systemId, rootId: Yi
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
              dataURLOptions: Ii = {},
              inlineImages: vi,
              recordCanvas: Si,
              keepIframeSrcFn: Pi,
              newlyAddedElement: Di = !1,
              rootId: Zi
            } = ui, Xi = function(ii, ui, Ui) {
              try {
                if ("string" === typeof ui) {
                  if (ii.classList.contains(ui)) return !0
                } else
                  for (let Ui = ii.classList.length; Ui--;) {
                    const ei = ii.classList[Ui];
                    if (ui.test(ei)) return !0
                  }
                if (Ui) return ii.matches(Ui)
              } catch (ei) {}
              return !1
            }(ii, ei, Ri), Qi = function(ii) {
              if (ii instanceof HTMLFormElement) return "form";
              const ui = ji(ii.tagName);
              return Mi.test(ui) ? "div" : ui
            }(ii);
            let zi = {};
            const Yi = ii.attributes.length;
            for (let Gi = 0; Gi < Yi; Gi++) {
              const ui = ii.attributes[Gi];
              Ru(Qi, ui.name, ui.value) || (zi[ui.name] = eu(Ui, Qi, ji(ui.name), ui.value))
            }
            if ("link" === Qi && Wi) {
              const ui = Array.from(Ui.styleSheets).find((ui => ui.href === ii.href));
              let ei = null;
              ui && (ei = Ti(ui)), ei && (delete zi.rel, delete zi.href, zi._cssText = ei)
            }
            if ("style" === Qi && ii.sheet) {
              let ui = Ti(ii.sheet);
              ui && (ii.childNodes.length > 1 && (ui = ai(ui, ii)), zi._cssText = ui)
            }
            if (["input", "textarea", "select"].includes(Qi)) {
              const ui = ii.value,
                Ui = ii.checked;
              "radio" !== zi.type && "checkbox" !== zi.type && "submit" !== zi.type && "button" !== zi.type && ui ? zi.value = ki({
                element: ii,
                type: Vi(ii),
                tagName: Qi,
                value: ui,
                maskInputOptions: mi,
                maskInputFn: li
              }) : Ui && (zi.checked = Ui)
            }
            "option" === Qi && (ii.selected && !mi.select ? zi.selected = !0 : delete zi.selected);
            "dialog" === Qi && ii.open && (zi.rr_open_mode = ii.matches("dialog:modal") ? "modal" : "non-modal");
            if ("canvas" === Qi && Si)
              if ("2d" === ii.__context)(function(ii) {
                const ui = ii.getContext("2d");
                if (!ui) return !0;
                for (let Ui = 0; Ui < ii.width; Ui += 50)
                  for (let ei = 0; ei < ii.height; ei += 50) {
                    const Ri = ui.getImageData,
                      Wi = ni in Ri ? Ri[ni] : Ri;
                    if (new Uint32Array(Wi.call(ui, Ui, ei, Math.min(50, ii.width - Ui), Math.min(50, ii.height - ei)).data.buffer).some((ii => 0 !== ii))) return !1
                  }
                return !0
              })(ii) || (zi.rr_dataURL = ii.toDataURL(Ii.type, Ii.quality));
              else if (!("__context" in ii)) {
              const ui = ii.toDataURL(Ii.type, Ii.quality),
                ei = Ui.createElement("canvas");
              ei.width = ii.width, ei.height = ii.height;
              ui !== ei.toDataURL(Ii.type, Ii.quality) && (zi.rr_dataURL = ui)
            }
            if ("img" === Qi && vi) {
              Ji || (Ji = Ui.createElement("canvas"), wi = Ji.getContext("2d"));
              const ui = ii,
                ei = ui.currentSrc || ui.getAttribute("src") || "<unknown-src>",
                Ri = ui.crossOrigin,
                Wi = () => {
                  ui.removeEventListener("load", Wi);
                  try {
                    Ji.width = ui.naturalWidth, Ji.height = ui.naturalHeight, wi.drawImage(ui, 0, 0), zi.rr_dataURL = Ji.toDataURL(Ii.type, Ii.quality)
                  } catch (ii) {
                    if ("anonymous" !== ui.crossOrigin) return ui.crossOrigin = "anonymous", void(ui.complete && 0 !== ui.naturalWidth ? Wi() : ui.addEventListener("load", Wi));
                    console.warn(`Cannot inline img src=${ei}! Error: ${ii}`)
                  }
                  "anonymous" === ui.crossOrigin && (Ri ? zi.crossOrigin = Ri : ui.removeAttribute("crossorigin"))
                };
              ui.complete && 0 !== ui.naturalWidth ? Wi() : ui.addEventListener("load", Wi)
            }
            if (["audio", "video"].includes(Qi)) {
              const ui = zi;
              ui.rr_mediaState = ii.paused ? "paused" : "played", ui.rr_mediaCurrentTime = ii.currentTime, ui.rr_mediaPlaybackRate = ii.playbackRate, ui.rr_mediaMuted = ii.muted, ui.rr_mediaLoop = ii.loop, ui.rr_mediaVolume = ii.volume
            }
            Di || (ii.scrollLeft && (zi.rr_scrollLeft = ii.scrollLeft), ii.scrollTop && (zi.rr_scrollTop = ii.scrollTop));
            if (Xi) {
              const {
                width: ui,
                height: Ui
              } = ii.getBoundingClientRect();
              zi = {
                class: zi.class,
                rr_width: `${ui}px`,
                rr_height: `${Ui}px`
              }
            }
            "iframe" !== Qi || Pi(zi.src) || (ii.contentDocument || (zi.rr_src = zi.src), delete zi.src);
            let di;
            try {
              customElements.get(Qi) && (di = !0)
            } catch (si) {}
            return {
              type: Gi.Element,
              tagName: Qi,
              attributes: zi,
              childNodes: [],
              isSVG: uu(ii) || void 0,
              needBlock: Xi,
              rootId: Zi,
              isCustom: di
            }
          }(ii, {
            doc: Ui,
            blockClass: Ri,
            blockSelector: Wi,
            inlineStylesheet: li,
            maskInputOptions: Ii,
            maskInputFn: Si,
            dataURLOptions: Pi,
            inlineImages: Di,
            recordCanvas: Zi,
            keepIframeSrcFn: Xi,
            newlyAddedElement: Qi,
            rootId: Yi
          });
        case ii.TEXT_NODE:
          return function(ii, ui) {
            const {
              needsMask: Ui,
              maskTextFn: ei,
              rootId: Ri,
              cssCaptured: Wi
            } = ui, mi = di.parentNode(ii), li = mi && mi.tagName;
            let Ii = "";
            const vi = "STYLE" === li || void 0,
              Si = "SCRIPT" === li || void 0;
            Si ? Ii = "SCRIPT_PLACEHOLDER" : Wi || (Ii = di.textContent(ii), vi && Ii && (Ii = Ki(Ii, Uu(ui.doc))));
            !vi && !Si && Ii && Ui && (Ii = ei ? ei(Ii, di.parentElement(ii)) : Ii.replace(/[\S]/g, "*"));
            return {
              type: Gi.Text,
              textContent: Ii || "",
              rootId: Ri
            }
          }(ii, {
            doc: Ui,
            needsMask: mi,
            maskTextFn: vi,
            rootId: Yi,
            cssCaptured: zi
          });
        case ii.CDATA_SECTION_NODE:
          return {
            type: Gi.CDATA, textContent: "", rootId: Yi
          };
        case ii.COMMENT_NODE:
          return {
            type: Gi.Comment, textContent: di.textContent(ii) || "", rootId: Yi
          };
        default:
          return !1
      }
    }

    function Gu(ii) {
      return void 0 === ii || null === ii ? "" : ii.toLowerCase()
    }

    function Iu(ii) {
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
      } : ii || {}
    }

    function vu(ii, ui) {
      const {
        doc: Ui,
        mirror: ei,
        blockClass: Ri,
        blockSelector: Wi,
        maskTextClass: mi,
        maskTextSelector: li,
        skipChild: Ii = !1,
        inlineStylesheet: vi = !0,
        maskInputOptions: Si = {},
        maskTextFn: Pi,
        maskInputFn: Di,
        slimDOMOptions: Zi,
        dataURLOptions: Xi = {},
        inlineImages: Qi = !1,
        recordCanvas: zi = !1,
        onSerialize: Yi,
        onIframeLoad: Ti,
        iframeLoadTimeout: qi = 5e3,
        onStylesheetLoad: gi,
        stylesheetLoadTimeout: ri = 5e3,
        keepIframeSrcFn: ki = () => !1,
        newlyAddedElement: ji = !1,
        cssCaptured: ni = !1
      } = ui;
      let {
        needsMask: Vi
      } = ui, {
        preserveWhiteSpace: Ei = !0
      } = ui;
      if (!Vi) {
        Vi = mu(ii, mi, li, void 0 === Vi)
      }
      const fi = lu(ii, {
        doc: Ui,
        mirror: ei,
        blockClass: Ri,
        blockSelector: Wi,
        needsMask: Vi,
        inlineStylesheet: vi,
        maskInputOptions: Si,
        maskTextFn: Pi,
        maskInputFn: Di,
        dataURLOptions: Xi,
        inlineImages: Qi,
        recordCanvas: zi,
        keepIframeSrcFn: ki,
        newlyAddedElement: ji,
        cssCaptured: ni
      });
      if (!fi) return console.warn(ii, "not serialized"), null;
      let Ni;
      Ni = ei.hasNode(ii) ? ei.getId(ii) : function(ii, ui) {
        if (ui.comment && ii.type === Gi.Comment) return !0;
        if (ii.type === Gi.Element) {
          if (ui.script && ("script" === ii.tagName || "link" === ii.tagName && ("preload" === ii.attributes.rel && "script" === ii.attributes.as || "modulepreload" === ii.attributes.rel) || "link" === ii.tagName && "prefetch" === ii.attributes.rel && "string" === typeof ii.attributes.href && "js" === Hi(ii.attributes.href))) return !0;
          if (ui.headFavicon && ("link" === ii.tagName && "shortcut icon" === ii.attributes.rel || "meta" === ii.tagName && (Gu(ii.attributes.name).match(/^msapplication-tile(image|color)$/) || "application-name" === Gu(ii.attributes.name) || "icon" === Gu(ii.attributes.rel) || "apple-touch-icon" === Gu(ii.attributes.rel) || "shortcut icon" === Gu(ii.attributes.rel)))) return !0;
          if ("meta" === ii.tagName) {
            if (ui.headMetaDescKeywords && Gu(ii.attributes.name).match(/^description|keywords$/)) return !0;
            if (ui.headMetaSocial && (Gu(ii.attributes.property).match(/^(og|twitter|fb):/) || Gu(ii.attributes.name).match(/^(og|twitter):/) || "pinterest" === Gu(ii.attributes.name))) return !0;
            if (ui.headMetaRobots && ("robots" === Gu(ii.attributes.name) || "googlebot" === Gu(ii.attributes.name) || "bingbot" === Gu(ii.attributes.name))) return !0;
            if (ui.headMetaHttpEquiv && void 0 !== ii.attributes["http-equiv"]) return !0;
            if (ui.headMetaAuthorship && ("author" === Gu(ii.attributes.name) || "generator" === Gu(ii.attributes.name) || "framework" === Gu(ii.attributes.name) || "publisher" === Gu(ii.attributes.name) || "progid" === Gu(ii.attributes.name) || Gu(ii.attributes.property).match(/^article:/) || Gu(ii.attributes.property).match(/^product:/))) return !0;
            if (ui.headMetaVerification && ("google-site-verification" === Gu(ii.attributes.name) || "yandex-verification" === Gu(ii.attributes.name) || "csrf-token" === Gu(ii.attributes.name) || "p:domain_verify" === Gu(ii.attributes.name) || "verify-v1" === Gu(ii.attributes.name) || "verification" === Gu(ii.attributes.name) || "shopify-checkout-api-token" === Gu(ii.attributes.name))) return !0
          }
        }
        return !1
      }(fi, Zi) || !Ei && fi.type === Gi.Text && !fi.textContent.replace(/^\s+|\s+$/gm, "").length ? -2 : bi();
      const yi = Object.assign(fi, {
        id: Ni
      });
      if (ei.add(ii, yi), -2 === Ni) return null;
      Yi && Yi(ii);
      let Ki = !Ii;
      if (yi.type === Gi.Element) {
        Ki = Ki && !yi.needBlock, delete yi.needBlock;
        const ui = di.shadowRoot(ii);
        ui && ti(ui) && (yi.isShadowHost = !0)
      }
      if ((yi.type === Gi.Document || yi.type === Gi.Element) && Ki) {
        Zi.headWhitespace && yi.type === Gi.Element && "head" === yi.tagName && (Ei = !1);
        const ui = {
          doc: Ui,
          mirror: ei,
          blockClass: Ri,
          blockSelector: Wi,
          needsMask: Vi,
          maskTextClass: mi,
          maskTextSelector: li,
          skipChild: Ii,
          inlineStylesheet: vi,
          maskInputOptions: Si,
          maskTextFn: Pi,
          maskInputFn: Di,
          slimDOMOptions: Zi,
          dataURLOptions: Xi,
          inlineImages: Qi,
          recordCanvas: zi,
          preserveWhiteSpace: Ei,
          onSerialize: Yi,
          onIframeLoad: Ti,
          iframeLoadTimeout: qi,
          onStylesheetLoad: gi,
          stylesheetLoadTimeout: ri,
          keepIframeSrcFn: ki,
          cssCaptured: !1
        };
        if (yi.type === Gi.Element && "textarea" === yi.tagName && void 0 !== yi.attributes.value);
        else {
          yi.type === Gi.Element && void 0 !== yi.attributes._cssText && "string" === typeof yi.attributes._cssText && (ui.cssCaptured = !0);
          for (const Ui of Array.from(di.childNodes(ii))) {
            const ii = vu(Ui, ui);
            ii && yi.childNodes.push(ii)
          }
        }
        let Oi = null;
        if (si(ii) && (Oi = di.shadowRoot(ii)))
          for (const ii of Array.from(di.childNodes(Oi))) {
            const Ui = vu(ii, ui);
            Ui && (ti(Oi) && (Ui.isShadow = !0), yi.childNodes.push(Ui))
          }
      }
      const ci = di.parentNode(ii);
      return ci && Oi(ci) && ti(ci) && (yi.isShadow = !0), yi.type === Gi.Element && "iframe" === yi.tagName && function(ii, ui, Ui) {
        const ei = ii.contentWindow;
        if (!ei) return;
        let Ri, Wi = !1;
        try {
          Ri = ei.document.readyState
        } catch (li) {
          return
        }
        if ("complete" !== Ri) {
          const ei = setTimeout((() => {
            Wi || (ui(), Wi = !0)
          }), Ui);
          return void ii.addEventListener("load", (() => {
            clearTimeout(ei), Wi = !0, ui()
          }))
        }
        const mi = "about:blank";
        if (ei.location.href !== mi || ii.src === mi || "" === ii.src) return setTimeout(ui, 0), ii.addEventListener("load", ui);
        ii.addEventListener("load", ui)
      }(ii, (() => {
        const ui = ii.contentDocument;
        if (ui && Ti) {
          const Ui = vu(ui, {
            doc: ui,
            mirror: ei,
            blockClass: Ri,
            blockSelector: Wi,
            needsMask: Vi,
            maskTextClass: mi,
            maskTextSelector: li,
            skipChild: !1,
            inlineStylesheet: vi,
            maskInputOptions: Si,
            maskTextFn: Pi,
            maskInputFn: Di,
            slimDOMOptions: Zi,
            dataURLOptions: Xi,
            inlineImages: Qi,
            recordCanvas: zi,
            preserveWhiteSpace: Ei,
            onSerialize: Yi,
            onIframeLoad: Ti,
            iframeLoadTimeout: qi,
            onStylesheetLoad: gi,
            stylesheetLoadTimeout: ri,
            keepIframeSrcFn: ki
          });
          Ui && Ti(ii, Ui)
        }
      }), qi), yi.type === Gi.Element && "link" === yi.tagName && "string" === typeof yi.attributes.rel && ("stylesheet" === yi.attributes.rel || "preload" === yi.attributes.rel && "string" === typeof yi.attributes.href && "css" === Hi(yi.attributes.href)) && function(ii, ui, Ui) {
        let ei, Ri = !1;
        try {
          ei = ii.sheet
        } catch (mi) {
          return
        }
        if (ei) return;
        const Wi = setTimeout((() => {
          Ri || (ui(), Ri = !0)
        }), Ui);
        ii.addEventListener("load", (() => {
          clearTimeout(Wi), Ri = !0, ui()
        }))
      }(ii, (() => {
        if (gi) {
          const ui = vu(ii, {
            doc: Ui,
            mirror: ei,
            blockClass: Ri,
            blockSelector: Wi,
            needsMask: Vi,
            maskTextClass: mi,
            maskTextSelector: li,
            skipChild: !1,
            inlineStylesheet: vi,
            maskInputOptions: Si,
            maskTextFn: Pi,
            maskInputFn: Di,
            slimDOMOptions: Zi,
            dataURLOptions: Xi,
            inlineImages: Qi,
            recordCanvas: zi,
            preserveWhiteSpace: Ei,
            onSerialize: Yi,
            onIframeLoad: Ti,
            iframeLoadTimeout: qi,
            onStylesheetLoad: gi,
            stylesheetLoadTimeout: ri,
            keepIframeSrcFn: ki
          });
          ui && gi(ii, ui)
        }
      }), ri), yi
    }
    const Su = new RegExp(/(max|min)-device-(width|height)/.source, "g"),
      Pu = {
        postcssPlugin: "postcss-custom-selectors",
        prepare: () => ({
          postcssPlugin: "postcss-custom-selectors",
          AtRule: function(ii) {
            ii.params.match(Su) && (ii.params = ii.params.replace(Su, "$1-$2"))
          }
        })
      },
      Du = {
        postcssPlugin: "postcss-hover-classes",
        prepare: function() {
          const ii = [];
          return {
            Rule: function(ui) {
              -1 === ii.indexOf(ui) && (ii.push(ui), ui.selectors.forEach((function(ii) {
                ii.includes(":hover") && (ui.selector += ",\n" + ii.replace(/:hover/g, ".\\:hover"))
              })))
            }
          }
        }
      };

    function Zu(ii) {
      return ii && ii.__esModule && Object.prototype.hasOwnProperty.call(ii, "default") ? ii.default : ii
    }

    function Xu(ii) {
      if (ii.__esModule) return ii;
      var ui = ii.default;
      if ("function" == typeof ui) {
        var Ui = function ii() {
          return this instanceof ii ? Reflect.construct(ui, arguments, this.constructor) : ui.apply(this, arguments)
        };
        Ui.prototype = ui.prototype
      } else Ui = {};
      return Object.defineProperty(Ui, "__esModule", {
        value: !0
      }), Object.keys(ii).forEach((function(ui) {
        var ei = Object.getOwnPropertyDescriptor(ii, ui);
        Object.defineProperty(Ui, ui, ei.get ? ei : {
          enumerable: !0,
          get: function() {
            return ii[ui]
          }
        })
      })), Ui
    }
    var Qu, zu = {
      exports: {}
    };

    function Yu() {
      if (Qu) return zu.exports;
      Qu = 1;
      var ii = String,
        ui = function() {
          return {
            isColorSupported: !1,
            reset: ii,
            bold: ii,
            dim: ii,
            italic: ii,
            underline: ii,
            inverse: ii,
            hidden: ii,
            strikethrough: ii,
            black: ii,
            red: ii,
            green: ii,
            yellow: ii,
            blue: ii,
            magenta: ii,
            cyan: ii,
            white: ii,
            gray: ii,
            bgBlack: ii,
            bgRed: ii,
            bgGreen: ii,
            bgYellow: ii,
            bgBlue: ii,
            bgMagenta: ii,
            bgCyan: ii,
            bgWhite: ii
          }
        };
      return zu.exports = ui(), zu.exports.createColors = ui, zu.exports
    }
    const du = Xu(Object.freeze(Object.defineProperty({
      __proto__: null,
      default: {}
    }, Symbol.toStringTag, {
      value: "Module"
    })));
    var su, Ou;

    function tu() {
      if (Ou) return su;
      Ou = 1;
      let ii = Yu(),
        ui = du;
      class Ui extends Error {
        constructor(ii, ui, ei, Ri, Wi, mi) {
          super(ii), this.name = "CssSyntaxError", this.reason = ii, Wi && (this.file = Wi), Ri && (this.source = Ri), mi && (this.plugin = mi), "undefined" !== typeof ui && "undefined" !== typeof ei && ("number" === typeof ui ? (this.line = ui, this.column = ei) : (this.line = ui.line, this.column = ui.column, this.endLine = ei.line, this.endColumn = ei.column)), this.setMessage(), Error.captureStackTrace && Error.captureStackTrace(this, Ui)
        }
        setMessage() {
          this.message = this.plugin ? this.plugin + ": " : "", this.message += this.file ? this.file : "<css input>", "undefined" !== typeof this.line && (this.message += ":" + this.line + ":" + this.column), this.message += ": " + this.reason
        }
        showSourceCode(Ui) {
          if (!this.source) return "";
          let ei = this.source;
          null == Ui && (Ui = ii.isColorSupported), ui && Ui && (ei = ui(ei));
          let Ri, Wi, mi = ei.split(/\r?\n/),
            li = Math.max(this.line - 3, 0),
            Gi = Math.min(this.line + 2, mi.length),
            Ii = String(Gi).length;
          if (Ui) {
            let {
              bold: ui,
              gray: Ui,
              red: ei
            } = ii.createColors(!0);
            Ri = ii => ui(ei(ii)), Wi = ii => Ui(ii)
          } else Ri = Wi = ii => ii;
          return mi.slice(li, Gi).map(((ii, ui) => {
            let Ui = li + 1 + ui,
              ei = " " + (" " + Ui).slice(-Ii) + " | ";
            if (Ui === this.line) {
              let ui = Wi(ei.replace(/\d/g, " ")) + ii.slice(0, this.column - 1).replace(/[^\t]/g, " ");
              return Ri(">") + Wi(ei) + ii + "\n " + ui + Ri("^")
            }
            return " " + Wi(ei) + ii
          })).join("\n")
        }
        toString() {
          let ii = this.showSourceCode();
          return ii && (ii = "\n\n" + ii + "\n"), this.name + ": " + this.message + ii
        }
      }
      return su = Ui, Ui.default = Ui, su
    }
    var Tu, qu, hu, gu, ru, ku, ju, nu, Vu, Hu, Eu, fu, Nu, yu, Ku, cu, ou, Fu, xu, au, Au, Mu, bu, Ju, wu, Bu, pu, Lu, Cu, iU, uU, UU, eU, RU, WU, mU, lU, GU, IU, vU, SU, PU, DU, ZU, XU, QU, zU, YU, dU, sU, OU, tU, TU, qU = {};

    function hU() {
      return Tu || (Tu = 1, qU.isClean = Symbol("isClean"), qU.my = Symbol("my")), qU
    }

    function gU() {
      if (hu) return qu;
      hu = 1;
      const ii = {
        after: "\n",
        beforeClose: "\n",
        beforeComment: "\n",
        beforeDecl: "\n",
        beforeOpen: " ",
        beforeRule: "\n",
        colon: ": ",
        commentLeft: " ",
        commentRight: " ",
        emptyBody: "",
        indent: "    ",
        semicolon: !1
      };
      class ui {
        constructor(ii) {
          this.builder = ii
        }
        atrule(ii, ui) {
          let Ui = "@" + ii.name,
            ei = ii.params ? this.rawValue(ii, "params") : "";
          if ("undefined" !== typeof ii.raws.afterName ? Ui += ii.raws.afterName : ei && (Ui += " "), ii.nodes) this.block(ii, Ui + ei);
          else {
            let Ri = (ii.raws.between || "") + (ui ? ";" : "");
            this.builder(Ui + ei + Ri, ii)
          }
        }
        beforeAfter(ii, ui) {
          let Ui;
          Ui = "decl" === ii.type ? this.raw(ii, null, "beforeDecl") : "comment" === ii.type ? this.raw(ii, null, "beforeComment") : "before" === ui ? this.raw(ii, null, "beforeRule") : this.raw(ii, null, "beforeClose");
          let ei = ii.parent,
            Ri = 0;
          for (; ei && "root" !== ei.type;) Ri += 1, ei = ei.parent;
          if (Ui.includes("\n")) {
            let ui = this.raw(ii, null, "indent");
            if (ui.length)
              for (let ii = 0; ii < Ri; ii++) Ui += ui
          }
          return Ui
        }
        block(ii, ui) {
          let Ui, ei = this.raw(ii, "between", "beforeOpen");
          this.builder(ui + ei + "{", ii, "start"), ii.nodes && ii.nodes.length ? (this.body(ii), Ui = this.raw(ii, "after")) : Ui = this.raw(ii, "after", "emptyBody"), Ui && this.builder(Ui), this.builder("}", ii, "end")
        }
        body(ii) {
          let ui = ii.nodes.length - 1;
          for (; ui > 0 && "comment" === ii.nodes[ui].type;) ui -= 1;
          let Ui = this.raw(ii, "semicolon");
          for (let ei = 0; ei < ii.nodes.length; ei++) {
            let Ri = ii.nodes[ei],
              Wi = this.raw(Ri, "before");
            Wi && this.builder(Wi), this.stringify(Ri, ui !== ei || Ui)
          }
        }
        comment(ii) {
          let ui = this.raw(ii, "left", "commentLeft"),
            Ui = this.raw(ii, "right", "commentRight");
          this.builder("/*" + ui + ii.text + Ui + "*/", ii)
        }
        decl(ii, ui) {
          let Ui = this.raw(ii, "between", "colon"),
            ei = ii.prop + Ui + this.rawValue(ii, "value");
          ii.important && (ei += ii.raws.important || " !important"), ui && (ei += ";"), this.builder(ei, ii)
        }
        document(ii) {
          this.body(ii)
        }
        raw(ui, Ui, ei) {
          let Ri;
          if (ei || (ei = Ui), Ui && (Ri = ui.raws[Ui], "undefined" !== typeof Ri)) return Ri;
          let Wi = ui.parent;
          if ("before" === ei) {
            if (!Wi || "root" === Wi.type && Wi.first === ui) return "";
            if (Wi && "document" === Wi.type) return ""
          }
          if (!Wi) return ii[ei];
          let mi = ui.root();
          if (mi.rawCache || (mi.rawCache = {}), "undefined" !== typeof mi.rawCache[ei]) return mi.rawCache[ei];
          if ("before" === ei || "after" === ei) return this.beforeAfter(ui, ei);
          {
            let ii = "raw" + ((li = ei)[0].toUpperCase() + li.slice(1));
            this[ii] ? Ri = this[ii](mi, ui) : mi.walk((ii => {
              if (Ri = ii.raws[Ui], "undefined" !== typeof Ri) return !1
            }))
          }
          var li;
          return "undefined" === typeof Ri && (Ri = ii[ei]), mi.rawCache[ei] = Ri, Ri
        }
        rawBeforeClose(ii) {
          let ui;
          return ii.walk((ii => {
            if (ii.nodes && ii.nodes.length > 0 && "undefined" !== typeof ii.raws.after) return ui = ii.raws.after, ui.includes("\n") && (ui = ui.replace(/[^\n]+$/, "")), !1
          })), ui && (ui = ui.replace(/\S/g, "")), ui
        }
        rawBeforeComment(ii, ui) {
          let Ui;
          return ii.walkComments((ii => {
            if ("undefined" !== typeof ii.raws.before) return Ui = ii.raws.before, Ui.includes("\n") && (Ui = Ui.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof Ui ? Ui = this.raw(ui, null, "beforeDecl") : Ui && (Ui = Ui.replace(/\S/g, "")), Ui
        }
        rawBeforeDecl(ii, ui) {
          let Ui;
          return ii.walkDecls((ii => {
            if ("undefined" !== typeof ii.raws.before) return Ui = ii.raws.before, Ui.includes("\n") && (Ui = Ui.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof Ui ? Ui = this.raw(ui, null, "beforeRule") : Ui && (Ui = Ui.replace(/\S/g, "")), Ui
        }
        rawBeforeOpen(ii) {
          let ui;
          return ii.walk((ii => {
            if ("decl" !== ii.type && (ui = ii.raws.between, "undefined" !== typeof ui)) return !1
          })), ui
        }
        rawBeforeRule(ii) {
          let ui;
          return ii.walk((Ui => {
            if (Ui.nodes && (Ui.parent !== ii || ii.first !== Ui) && "undefined" !== typeof Ui.raws.before) return ui = Ui.raws.before, ui.includes("\n") && (ui = ui.replace(/[^\n]+$/, "")), !1
          })), ui && (ui = ui.replace(/\S/g, "")), ui
        }
        rawColon(ii) {
          let ui;
          return ii.walkDecls((ii => {
            if ("undefined" !== typeof ii.raws.between) return ui = ii.raws.between.replace(/[^\s:]/g, ""), !1
          })), ui
        }
        rawEmptyBody(ii) {
          let ui;
          return ii.walk((ii => {
            if (ii.nodes && 0 === ii.nodes.length && (ui = ii.raws.after, "undefined" !== typeof ui)) return !1
          })), ui
        }
        rawIndent(ii) {
          if (ii.raws.indent) return ii.raws.indent;
          let ui;
          return ii.walk((Ui => {
            let ei = Ui.parent;
            if (ei && ei !== ii && ei.parent && ei.parent === ii && "undefined" !== typeof Ui.raws.before) {
              let ii = Ui.raws.before.split("\n");
              return ui = ii[ii.length - 1], ui = ui.replace(/\S/g, ""), !1
            }
          })), ui
        }
        rawSemicolon(ii) {
          let ui;
          return ii.walk((ii => {
            if (ii.nodes && ii.nodes.length && "decl" === ii.last.type && (ui = ii.raws.semicolon, "undefined" !== typeof ui)) return !1
          })), ui
        }
        rawValue(ii, ui) {
          let Ui = ii[ui],
            ei = ii.raws[ui];
          return ei && ei.value === Ui ? ei.raw : Ui
        }
        root(ii) {
          this.body(ii), ii.raws.after && this.builder(ii.raws.after)
        }
        rule(ii) {
          this.block(ii, this.rawValue(ii, "selector")), ii.raws.ownSemicolon && this.builder(ii.raws.ownSemicolon, ii, "end")
        }
        stringify(ii, ui) {
          if (!this[ii.type]) throw new Error("Unknown AST node type " + ii.type + ". Maybe you need to change PostCSS stringifier.");
          this[ii.type](ii, ui)
        }
      }
      return qu = ui, ui.default = ui, qu
    }

    function rU() {
      if (ru) return gu;
      ru = 1;
      let ii = gU();

      function ui(ui, Ui) {
        new ii(Ui).stringify(ui)
      }
      return gu = ui, ui.default = ui, gu
    }

    function kU() {
      if (ju) return ku;
      ju = 1;
      let {
        isClean: ii,
        my: ui
      } = hU(), Ui = tu(), ei = gU(), Ri = rU();

      function Wi(ii, ui) {
        let Ui = new ii.constructor;
        for (let ei in ii) {
          if (!Object.prototype.hasOwnProperty.call(ii, ei)) continue;
          if ("proxyCache" === ei) continue;
          let Ri = ii[ei],
            mi = typeof Ri;
          "parent" === ei && "object" === mi ? ui && (Ui[ei] = ui) : "source" === ei ? Ui[ei] = Ri : Array.isArray(Ri) ? Ui[ei] = Ri.map((ii => Wi(ii, Ui))) : ("object" === mi && null !== Ri && (Ri = Wi(Ri)), Ui[ei] = Ri)
        }
        return Ui
      }
      class mi {
        constructor() {
          let Ui = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          this.raws = {}, this[ii] = !1, this[ui] = !0;
          for (let ii in Ui)
            if ("nodes" === ii) {
              this.nodes = [];
              for (let ui of Ui[ii]) "function" === typeof ui.clone ? this.append(ui.clone()) : this.append(ui)
            } else this[ii] = Ui[ii]
        }
        addToError(ii) {
          if (ii.postcssNode = this, ii.stack && this.source && /\n\s{4}at /.test(ii.stack)) {
            let ui = this.source;
            ii.stack = ii.stack.replace(/\n\s{4}at /, `$&${ui.input.from}:${ui.start.line}:${ui.start.column}$&`)
          }
          return ii
        }
        after(ii) {
          return this.parent.insertAfter(this, ii), this
        }
        assign() {
          let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          for (let ui in ii) this[ui] = ii[ui];
          return this
        }
        before(ii) {
          return this.parent.insertBefore(this, ii), this
        }
        cleanRaws(ii) {
          delete this.raws.before, delete this.raws.after, ii || delete this.raws.between
        }
        clone() {
          let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            ui = Wi(this);
          for (let Ui in ii) ui[Ui] = ii[Ui];
          return ui
        }
        cloneAfter() {
          let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            ui = this.clone(ii);
          return this.parent.insertAfter(this, ui), ui
        }
        cloneBefore() {
          let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            ui = this.clone(ii);
          return this.parent.insertBefore(this, ui), ui
        }
        error(ii) {
          let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.source) {
            let {
              end: Ui,
              start: ei
            } = this.rangeBy(ui);
            return this.source.input.error(ii, {
              column: ei.column,
              line: ei.line
            }, {
              column: Ui.column,
              line: Ui.line
            }, ui)
          }
          return new Ui(ii)
        }
        getProxyProcessor() {
          return {
            get: (ii, ui) => "proxyOf" === ui ? ii : "root" === ui ? () => ii.root().toProxy() : ii[ui],
            set: (ii, ui, Ui) => (ii[ui] === Ui || (ii[ui] = Ui, "prop" !== ui && "value" !== ui && "name" !== ui && "params" !== ui && "important" !== ui && "text" !== ui || ii.markDirty()), !0)
          }
        }
        markDirty() {
          if (this[ii]) {
            this[ii] = !1;
            let ui = this;
            for (; ui = ui.parent;) ui[ii] = !1
          }
        }
        next() {
          if (!this.parent) return;
          let ii = this.parent.index(this);
          return this.parent.nodes[ii + 1]
        }
        positionBy(ii, ui) {
          let Ui = this.source.start;
          if (ii.index) Ui = this.positionInside(ii.index, ui);
          else if (ii.word) {
            let ei = (ui = this.toString()).indexOf(ii.word); - 1 !== ei && (Ui = this.positionInside(ei, ui))
          }
          return Ui
        }
        positionInside(ii, ui) {
          let Ui = ui || this.toString(),
            ei = this.source.start.column,
            Ri = this.source.start.line;
          for (let Wi = 0; Wi < ii; Wi++) "\n" === Ui[Wi] ? (ei = 1, Ri += 1) : ei += 1;
          return {
            column: ei,
            line: Ri
          }
        }
        prev() {
          if (!this.parent) return;
          let ii = this.parent.index(this);
          return this.parent.nodes[ii - 1]
        }
        rangeBy(ii) {
          let ui = {
              column: this.source.start.column,
              line: this.source.start.line
            },
            Ui = this.source.end ? {
              column: this.source.end.column + 1,
              line: this.source.end.line
            } : {
              column: ui.column + 1,
              line: ui.line
            };
          if (ii.word) {
            let ei = this.toString(),
              Ri = ei.indexOf(ii.word); - 1 !== Ri && (ui = this.positionInside(Ri, ei), Ui = this.positionInside(Ri + ii.word.length, ei))
          } else ii.start ? ui = {
            column: ii.start.column,
            line: ii.start.line
          } : ii.index && (ui = this.positionInside(ii.index)), ii.end ? Ui = {
            column: ii.end.column,
            line: ii.end.line
          } : "number" === typeof ii.endIndex ? Ui = this.positionInside(ii.endIndex) : ii.index && (Ui = this.positionInside(ii.index + 1));
          return (Ui.line < ui.line || Ui.line === ui.line && Ui.column <= ui.column) && (Ui = {
            column: ui.column + 1,
            line: ui.line
          }), {
            end: Ui,
            start: ui
          }
        }
        raw(ii, ui) {
          return (new ei).raw(this, ii, ui)
        }
        remove() {
          return this.parent && this.parent.removeChild(this), this.parent = void 0, this
        }
        replaceWith() {
          if (this.parent) {
            let ei = this,
              Ri = !1;
            for (var ii = arguments.length, ui = new Array(ii), Ui = 0; Ui < ii; Ui++) ui[Ui] = arguments[Ui];
            for (let ii of ui) ii === this ? Ri = !0 : Ri ? (this.parent.insertAfter(ei, ii), ei = ii) : this.parent.insertBefore(ei, ii);
            Ri || this.remove()
          }
          return this
        }
        root() {
          let ii = this;
          for (; ii.parent && "document" !== ii.parent.type;) ii = ii.parent;
          return ii
        }
        toJSON(ii, ui) {
          let Ui = {},
            ei = null == ui;
          ui = ui || new Map;
          let Ri = 0;
          for (let Wi in this) {
            if (!Object.prototype.hasOwnProperty.call(this, Wi)) continue;
            if ("parent" === Wi || "proxyCache" === Wi) continue;
            let ii = this[Wi];
            if (Array.isArray(ii)) Ui[Wi] = ii.map((ii => "object" === typeof ii && ii.toJSON ? ii.toJSON(null, ui) : ii));
            else if ("object" === typeof ii && ii.toJSON) Ui[Wi] = ii.toJSON(null, ui);
            else if ("source" === Wi) {
              let ei = ui.get(ii.input);
              null == ei && (ei = Ri, ui.set(ii.input, Ri), Ri++), Ui[Wi] = {
                end: ii.end,
                inputId: ei,
                start: ii.start
              }
            } else Ui[Wi] = ii
          }
          return ei && (Ui.inputs = [...ui.keys()].map((ii => ii.toJSON()))), Ui
        }
        toProxy() {
          return this.proxyCache || (this.proxyCache = new Proxy(this, this.getProxyProcessor())), this.proxyCache
        }
        toString() {
          let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ri;
          ii.stringify && (ii = ii.stringify);
          let ui = "";
          return ii(this, (ii => {
            ui += ii
          })), ui
        }
        warn(ii, ui, Ui) {
          let ei = {
            node: this
          };
          for (let Ri in Ui) ei[Ri] = Ui[Ri];
          return ii.warn(ui, ei)
        }
        get proxyOf() {
          return this
        }
      }
      return ku = mi, mi.default = mi, ku
    }

    function jU() {
      if (Vu) return nu;
      Vu = 1;
      let ii = kU();
      class ui extends ii {
        constructor(ii) {
          ii && "undefined" !== typeof ii.value && "string" !== typeof ii.value && (ii = {
            ...ii,
            value: String(ii.value)
          }), super(ii), this.type = "decl"
        }
        get variable() {
          return this.prop.startsWith("--") || "$" === this.prop[0]
        }
      }
      return nu = ui, ui.default = ui, nu
    }

    function nU() {
      if (Eu) return Hu;
      Eu = 1;
      return Hu = {
        nanoid: function() {
          let ii = "",
            ui = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 21;
          for (; ui--;) ii += "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict" [64 * Math.random() | 0];
          return ii
        },
        customAlphabet: function(ii) {
          let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 21;
          return function() {
            let Ui = "",
              ei = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ui;
            for (; ei--;) Ui += ii[Math.random() * ii.length | 0];
            return Ui
          }
        }
      }, Hu
    }

    function VU() {
      if (Nu) return fu;
      Nu = 1;
      let {
        SourceMapConsumer: ii,
        SourceMapGenerator: ui
      } = du, {
        existsSync: Ui,
        readFileSync: ei
      } = du, {
        dirname: Ri,
        join: Wi
      } = du;
      class mi {
        constructor(ii, ui) {
          if (!1 === ui.map) return;
          this.loadAnnotation(ii), this.inline = this.startWith(this.annotation, "data:");
          let Ui = ui.map ? ui.map.prev : void 0,
            ei = this.loadMap(ui.from, Ui);
          !this.mapFile && ui.from && (this.mapFile = ui.from), this.mapFile && (this.root = Ri(this.mapFile)), ei && (this.text = ei)
        }
        consumer() {
          return this.consumerCache || (this.consumerCache = new ii(this.text)), this.consumerCache
        }
        decodeInline(ii) {
          if (/^data:application\/json;charset=utf-?8,/.test(ii) || /^data:application\/json,/.test(ii)) return decodeURIComponent(ii.substr(RegExp.lastMatch.length));
          if (/^data:application\/json;charset=utf-?8;base64,/.test(ii) || /^data:application\/json;base64,/.test(ii)) return ui = ii.substr(RegExp.lastMatch.length), Buffer ? Buffer.from(ui, "base64").toString() : window.atob(ui);
          var ui;
          let Ui = ii.match(/data:application\/json;([^,]+),/)[1];
          throw new Error("Unsupported source map encoding " + Ui)
        }
        getAnnotationURL(ii) {
          return ii.replace(/^\/\*\s*# sourceMappingURL=/, "").trim()
        }
        isMap(ii) {
          return "object" === typeof ii && ("string" === typeof ii.mappings || "string" === typeof ii._mappings || Array.isArray(ii.sections))
        }
        loadAnnotation(ii) {
          let ui = ii.match(/\/\*\s*# sourceMappingURL=/gm);
          if (!ui) return;
          let Ui = ii.lastIndexOf(ui.pop()),
            ei = ii.indexOf("*/", Ui);
          Ui > -1 && ei > -1 && (this.annotation = this.getAnnotationURL(ii.substring(Ui, ei)))
        }
        loadFile(ii) {
          if (this.root = Ri(ii), Ui(ii)) return this.mapFile = ii, ei(ii, "utf-8").toString().trim()
        }
        loadMap(Ui, ei) {
          if (!1 === ei) return !1;
          if (ei) {
            if ("string" === typeof ei) return ei;
            if ("function" !== typeof ei) {
              if (ei instanceof ii) return ui.fromSourceMap(ei).toString();
              if (ei instanceof ui) return ei.toString();
              if (this.isMap(ei)) return JSON.stringify(ei);
              throw new Error("Unsupported previous source map format: " + ei.toString())
            } {
              let ii = ei(Ui);
              if (ii) {
                let ui = this.loadFile(ii);
                if (!ui) throw new Error("Unable to load previous source map: " + ii.toString());
                return ui
              }
            }
          } else {
            if (this.inline) return this.decodeInline(this.annotation);
            if (this.annotation) {
              let ii = this.annotation;
              return Ui && (ii = Wi(Ri(Ui), ii)), this.loadFile(ii)
            }
          }
        }
        startWith(ii, ui) {
          return !!ii && ii.substr(0, ui.length) === ui
        }
        withContent() {
          return !!(this.consumer().sourcesContent && this.consumer().sourcesContent.length > 0)
        }
      }
      return fu = mi, mi.default = mi, fu
    }

    function HU() {
      if (Ku) return yu;
      Ku = 1;
      let {
        SourceMapConsumer: ii,
        SourceMapGenerator: ui
      } = du, {
        fileURLToPath: Ui,
        pathToFileURL: ei
      } = du, {
        isAbsolute: Ri,
        resolve: Wi
      } = du, {
        nanoid: mi
      } = nU(), li = du, Gi = tu(), Ii = VU(), vi = Symbol("fromOffsetCache"), Si = Boolean(ii && ui), Pi = Boolean(Wi && Ri);
      class Di {
        constructor(ii) {
          let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (null === ii || "undefined" === typeof ii || "object" === typeof ii && !ii.toString) throw new Error(`PostCSS received ${ii} instead of CSS string`);
          if (this.css = ii.toString(), "\ufeff" === this.css[0] || "\ufffe" === this.css[0] ? (this.hasBOM = !0, this.css = this.css.slice(1)) : this.hasBOM = !1, ui.from && (!Pi || /^\w+:\/\//.test(ui.from) || Ri(ui.from) ? this.file = ui.from : this.file = Wi(ui.from)), Pi && Si) {
            let ii = new Ii(this.css, ui);
            if (ii.text) {
              this.map = ii;
              let ui = ii.consumer().file;
              !this.file && ui && (this.file = this.mapResolve(ui))
            }
          }
          this.file || (this.id = "<input css " + mi(6) + ">"), this.map && (this.map.file = this.from)
        }
        error(ii, ui, Ui) {
          let Ri, Wi, mi, li = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
          if (ui && "object" === typeof ui) {
            let ii = ui,
              ei = Ui;
            if ("number" === typeof ii.offset) {
              let ei = this.fromOffset(ii.offset);
              ui = ei.line, Ui = ei.col
            } else ui = ii.line, Ui = ii.column;
            if ("number" === typeof ei.offset) {
              let ii = this.fromOffset(ei.offset);
              Wi = ii.line, mi = ii.col
            } else Wi = ei.line, mi = ei.column
          } else if (!Ui) {
            let ii = this.fromOffset(ui);
            ui = ii.line, Ui = ii.col
          }
          let Ii = this.origin(ui, Ui, Wi, mi);
          return Ri = Ii ? new Gi(ii, void 0 === Ii.endLine ? Ii.line : {
            column: Ii.column,
            line: Ii.line
          }, void 0 === Ii.endLine ? Ii.column : {
            column: Ii.endColumn,
            line: Ii.endLine
          }, Ii.source, Ii.file, li.plugin) : new Gi(ii, void 0 === Wi ? ui : {
            column: Ui,
            line: ui
          }, void 0 === Wi ? Ui : {
            column: mi,
            line: Wi
          }, this.css, this.file, li.plugin), Ri.input = {
            column: Ui,
            endColumn: mi,
            endLine: Wi,
            line: ui,
            source: this.css
          }, this.file && (ei && (Ri.input.url = ei(this.file).toString()), Ri.input.file = this.file), Ri
        }
        fromOffset(ii) {
          let ui, Ui;
          if (this[vi]) Ui = this[vi];
          else {
            let ii = this.css.split("\n");
            Ui = new Array(ii.length);
            let ui = 0;
            for (let ei = 0, Ri = ii.length; ei < Ri; ei++) Ui[ei] = ui, ui += ii[ei].length + 1;
            this[vi] = Ui
          }
          ui = Ui[Ui.length - 1];
          let ei = 0;
          if (ii >= ui) ei = Ui.length - 1;
          else {
            let ui, Ri = Ui.length - 2;
            for (; ei < Ri;)
              if (ui = ei + (Ri - ei >> 1), ii < Ui[ui]) Ri = ui - 1;
              else {
                if (!(ii >= Ui[ui + 1])) {
                  ei = ui;
                  break
                }
                ei = ui + 1
              }
          }
          return {
            col: ii - Ui[ei] + 1,
            line: ei + 1
          }
        }
        mapResolve(ii) {
          return /^\w+:\/\//.test(ii) ? ii : Wi(this.map.consumer().sourceRoot || this.map.root || ".", ii)
        }
        origin(ii, ui, Wi, mi) {
          if (!this.map) return !1;
          let li, Gi, Ii = this.map.consumer(),
            vi = Ii.originalPositionFor({
              column: ui,
              line: ii
            });
          if (!vi.source) return !1;
          "number" === typeof Wi && (li = Ii.originalPositionFor({
            column: mi,
            line: Wi
          })), Gi = Ri(vi.source) ? ei(vi.source) : new URL(vi.source, this.map.consumer().sourceRoot || ei(this.map.mapFile));
          let Si = {
            column: vi.column,
            endColumn: li && li.column,
            endLine: li && li.line,
            line: vi.line,
            url: Gi.toString()
          };
          if ("file:" === Gi.protocol) {
            if (!Ui) throw new Error("file: protocol is not available in this PostCSS build");
            Si.file = Ui(Gi)
          }
          let Pi = Ii.sourceContentFor(vi.source);
          return Pi && (Si.source = Pi), Si
        }
        toJSON() {
          let ii = {};
          for (let ui of ["hasBOM", "css", "file", "id"]) null != this[ui] && (ii[ui] = this[ui]);
          return this.map && (ii.map = {
            ...this.map
          }, ii.map.consumerCache && (ii.map.consumerCache = void 0)), ii
        }
        get from() {
          return this.file || this.id
        }
      }
      return yu = Di, Di.default = Di, li && li.registerInput && li.registerInput(Di), yu
    }

    function EU() {
      if (ou) return cu;
      ou = 1;
      let {
        SourceMapConsumer: ii,
        SourceMapGenerator: ui
      } = du, {
        dirname: Ui,
        relative: ei,
        resolve: Ri,
        sep: Wi
      } = du, {
        pathToFileURL: mi
      } = du, li = HU(), Gi = Boolean(ii && ui), Ii = Boolean(Ui && Ri && ei && Wi);
      return cu = class {
        constructor(ii, ui, Ui, ei) {
          this.stringify = ii, this.mapOpts = Ui.map || {}, this.root = ui, this.opts = Ui, this.css = ei, this.originalCSS = ei, this.usesFileUrls = !this.mapOpts.from && this.mapOpts.absolute, this.memoizedFileURLs = new Map, this.memoizedPaths = new Map, this.memoizedURLs = new Map
        }
        addAnnotation() {
          let ii;
          ii = this.isInline() ? "data:application/json;base64," + this.toBase64(this.map.toString()) : "string" === typeof this.mapOpts.annotation ? this.mapOpts.annotation : "function" === typeof this.mapOpts.annotation ? this.mapOpts.annotation(this.opts.to, this.root) : this.outputFile() + ".map";
          let ui = "\n";
          this.css.includes("\r\n") && (ui = "\r\n"), this.css += ui + "/*# sourceMappingURL=" + ii + " */"
        }
        applyPrevMaps() {
          for (let ui of this.previous()) {
            let ei, Ri = this.toUrl(this.path(ui.file)),
              Wi = ui.root || Ui(ui.file);
            !1 === this.mapOpts.sourcesContent ? (ei = new ii(ui.text), ei.sourcesContent && (ei.sourcesContent = null)) : ei = ui.consumer(), this.map.applySourceMap(ei, Ri, this.toUrl(this.path(Wi)))
          }
        }
        clearAnnotation() {
          if (!1 !== this.mapOpts.annotation)
            if (this.root) {
              let ii;
              for (let ui = this.root.nodes.length - 1; ui >= 0; ui--) ii = this.root.nodes[ui], "comment" === ii.type && 0 === ii.text.indexOf("# sourceMappingURL=") && this.root.removeChild(ui)
            } else this.css && (this.css = this.css.replace(/\n*?\/\*#[\S\s]*?\*\/$/gm, ""))
        }
        generate() {
          if (this.clearAnnotation(), Ii && Gi && this.isMap()) return this.generateMap();
          {
            let ii = "";
            return this.stringify(this.root, (ui => {
              ii += ui
            })), [ii]
          }
        }
        generateMap() {
          if (this.root) this.generateString();
          else if (1 === this.previous().length) {
            let ii = this.previous()[0].consumer();
            ii.file = this.outputFile(), this.map = ui.fromSourceMap(ii, {
              ignoreInvalidMapping: !0
            })
          } else this.map = new ui({
            file: this.outputFile(),
            ignoreInvalidMapping: !0
          }), this.map.addMapping({
            generated: {
              column: 0,
              line: 1
            },
            original: {
              column: 0,
              line: 1
            },
            source: this.opts.from ? this.toUrl(this.path(this.opts.from)) : "<no source>"
          });
          return this.isSourcesContent() && this.setSourcesContent(), this.root && this.previous().length > 0 && this.applyPrevMaps(), this.isAnnotation() && this.addAnnotation(), this.isInline() ? [this.css] : [this.css, this.map]
        }
        generateString() {
          this.css = "", this.map = new ui({
            file: this.outputFile(),
            ignoreInvalidMapping: !0
          });
          let ii, Ui, ei = 1,
            Ri = 1,
            Wi = "<no source>",
            mi = {
              generated: {
                column: 0,
                line: 0
              },
              original: {
                column: 0,
                line: 0
              },
              source: ""
            };
          this.stringify(this.root, ((ui, li, Gi) => {
            if (this.css += ui, li && "end" !== Gi && (mi.generated.line = ei, mi.generated.column = Ri - 1, li.source && li.source.start ? (mi.source = this.sourcePath(li), mi.original.line = li.source.start.line, mi.original.column = li.source.start.column - 1, this.map.addMapping(mi)) : (mi.source = Wi, mi.original.line = 1, mi.original.column = 0, this.map.addMapping(mi))), ii = ui.match(/\n/g), ii ? (ei += ii.length, Ui = ui.lastIndexOf("\n"), Ri = ui.length - Ui) : Ri += ui.length, li && "start" !== Gi) {
              let ii = li.parent || {
                raws: {}
              };
              ("decl" === li.type || "atrule" === li.type && !li.nodes) && li === ii.last && !ii.raws.semicolon || (li.source && li.source.end ? (mi.source = this.sourcePath(li), mi.original.line = li.source.end.line, mi.original.column = li.source.end.column - 1, mi.generated.line = ei, mi.generated.column = Ri - 2, this.map.addMapping(mi)) : (mi.source = Wi, mi.original.line = 1, mi.original.column = 0, mi.generated.line = ei, mi.generated.column = Ri - 1, this.map.addMapping(mi)))
            }
          }))
        }
        isAnnotation() {
          return !!this.isInline() || ("undefined" !== typeof this.mapOpts.annotation ? this.mapOpts.annotation : !this.previous().length || this.previous().some((ii => ii.annotation)))
        }
        isInline() {
          if ("undefined" !== typeof this.mapOpts.inline) return this.mapOpts.inline;
          let ii = this.mapOpts.annotation;
          return ("undefined" === typeof ii || !0 === ii) && (!this.previous().length || this.previous().some((ii => ii.inline)))
        }
        isMap() {
          return "undefined" !== typeof this.opts.map ? !!this.opts.map : this.previous().length > 0
        }
        isSourcesContent() {
          return "undefined" !== typeof this.mapOpts.sourcesContent ? this.mapOpts.sourcesContent : !this.previous().length || this.previous().some((ii => ii.withContent()))
        }
        outputFile() {
          return this.opts.to ? this.path(this.opts.to) : this.opts.from ? this.path(this.opts.from) : "to.css"
        }
        path(ii) {
          if (this.mapOpts.absolute) return ii;
          if (60 === ii.charCodeAt(0)) return ii;
          if (/^\w+:\/\//.test(ii)) return ii;
          let ui = this.memoizedPaths.get(ii);
          if (ui) return ui;
          let Wi = this.opts.to ? Ui(this.opts.to) : ".";
          "string" === typeof this.mapOpts.annotation && (Wi = Ui(Ri(Wi, this.mapOpts.annotation)));
          let mi = ei(Wi, ii);
          return this.memoizedPaths.set(ii, mi), mi
        }
        previous() {
          if (!this.previousMaps)
            if (this.previousMaps = [], this.root) this.root.walk((ii => {
              if (ii.source && ii.source.input.map) {
                let ui = ii.source.input.map;
                this.previousMaps.includes(ui) || this.previousMaps.push(ui)
              }
            }));
            else {
              let ii = new li(this.originalCSS, this.opts);
              ii.map && this.previousMaps.push(ii.map)
            } return this.previousMaps
        }
        setSourcesContent() {
          let ii = {};
          if (this.root) this.root.walk((ui => {
            if (ui.source) {
              let Ui = ui.source.input.from;
              if (Ui && !ii[Ui]) {
                ii[Ui] = !0;
                let ei = this.usesFileUrls ? this.toFileUrl(Ui) : this.toUrl(this.path(Ui));
                this.map.setSourceContent(ei, ui.source.input.css)
              }
            }
          }));
          else if (this.css) {
            let ii = this.opts.from ? this.toUrl(this.path(this.opts.from)) : "<no source>";
            this.map.setSourceContent(ii, this.css)
          }
        }
        sourcePath(ii) {
          return this.mapOpts.from ? this.toUrl(this.mapOpts.from) : this.usesFileUrls ? this.toFileUrl(ii.source.input.from) : this.toUrl(this.path(ii.source.input.from))
        }
        toBase64(ii) {
          return Buffer ? Buffer.from(ii).toString("base64") : window.btoa(unescape(encodeURIComponent(ii)))
        }
        toFileUrl(ii) {
          let ui = this.memoizedFileURLs.get(ii);
          if (ui) return ui;
          if (mi) {
            let ui = mi(ii).toString();
            return this.memoizedFileURLs.set(ii, ui), ui
          }
          throw new Error("`map.absolute` option is not available in this PostCSS build")
        }
        toUrl(ii) {
          let ui = this.memoizedURLs.get(ii);
          if (ui) return ui;
          "\\" === Wi && (ii = ii.replace(/\\/g, "/"));
          let Ui = encodeURI(ii).replace(/[#?]/g, encodeURIComponent);
          return this.memoizedURLs.set(ii, Ui), Ui
        }
      }
    }

    function fU() {
      if (xu) return Fu;
      xu = 1;
      let ii = kU();
      class ui extends ii {
        constructor(ii) {
          super(ii), this.type = "comment"
        }
      }
      return Fu = ui, ui.default = ui, Fu
    }

    function NU() {
      if (Au) return au;
      Au = 1;
      let ii, ui, Ui, ei, {
          isClean: Ri,
          my: Wi
        } = hU(),
        mi = jU(),
        li = fU(),
        Gi = kU();

      function Ii(ii) {
        return ii.map((ii => (ii.nodes && (ii.nodes = Ii(ii.nodes)), delete ii.source, ii)))
      }

      function vi(ii) {
        if (ii[Ri] = !1, ii.proxyOf.nodes)
          for (let ui of ii.proxyOf.nodes) vi(ui)
      }
      class Si extends Gi {
        append() {
          for (var ii = arguments.length, ui = new Array(ii), Ui = 0; Ui < ii; Ui++) ui[Ui] = arguments[Ui];
          for (let ei of ui) {
            let ii = this.normalize(ei, this.last);
            for (let ui of ii) this.proxyOf.nodes.push(ui)
          }
          return this.markDirty(), this
        }
        cleanRaws(ii) {
          if (super.cleanRaws(ii), this.nodes)
            for (let ui of this.nodes) ui.cleanRaws(ii)
        }
        each(ii) {
          if (!this.proxyOf.nodes) return;
          let ui, Ui, ei = this.getIterator();
          for (; this.indexes[ei] < this.proxyOf.nodes.length && (ui = this.indexes[ei], Ui = ii(this.proxyOf.nodes[ui], ui), !1 !== Ui);) this.indexes[ei] += 1;
          return delete this.indexes[ei], Ui
        }
        every(ii) {
          return this.nodes.every(ii)
        }
        getIterator() {
          this.lastEach || (this.lastEach = 0), this.indexes || (this.indexes = {}), this.lastEach += 1;
          let ii = this.lastEach;
          return this.indexes[ii] = 0, ii
        }
        getProxyProcessor() {
          return {
            get: (ii, ui) => "proxyOf" === ui ? ii : ii[ui] ? "each" === ui || "string" === typeof ui && ui.startsWith("walk") ? function() {
              for (var Ui = arguments.length, ei = new Array(Ui), Ri = 0; Ri < Ui; Ri++) ei[Ri] = arguments[Ri];
              return ii[ui](...ei.map((ii => "function" === typeof ii ? (ui, Ui) => ii(ui.toProxy(), Ui) : ii)))
            } : "every" === ui || "some" === ui ? Ui => ii[ui]((function(ii) {
              for (var ui = arguments.length, ei = new Array(ui > 1 ? ui - 1 : 0), Ri = 1; Ri < ui; Ri++) ei[Ri - 1] = arguments[Ri];
              return Ui(ii.toProxy(), ...ei)
            })) : "root" === ui ? () => ii.root().toProxy() : "nodes" === ui ? ii.nodes.map((ii => ii.toProxy())) : "first" === ui || "last" === ui ? ii[ui].toProxy() : ii[ui] : ii[ui],
            set: (ii, ui, Ui) => (ii[ui] === Ui || (ii[ui] = Ui, "name" !== ui && "params" !== ui && "selector" !== ui || ii.markDirty()), !0)
          }
        }
        index(ii) {
          return "number" === typeof ii ? ii : (ii.proxyOf && (ii = ii.proxyOf), this.proxyOf.nodes.indexOf(ii))
        }
        insertAfter(ii, ui) {
          let Ui, ei = this.index(ii),
            Ri = this.normalize(ui, this.proxyOf.nodes[ei]).reverse();
          ei = this.index(ii);
          for (let Wi of Ri) this.proxyOf.nodes.splice(ei + 1, 0, Wi);
          for (let Wi in this.indexes) Ui = this.indexes[Wi], ei < Ui && (this.indexes[Wi] = Ui + Ri.length);
          return this.markDirty(), this
        }
        insertBefore(ii, ui) {
          let Ui, ei = this.index(ii),
            Ri = 0 === ei && "prepend",
            Wi = this.normalize(ui, this.proxyOf.nodes[ei], Ri).reverse();
          ei = this.index(ii);
          for (let mi of Wi) this.proxyOf.nodes.splice(ei, 0, mi);
          for (let mi in this.indexes) Ui = this.indexes[mi], ei <= Ui && (this.indexes[mi] = Ui + Wi.length);
          return this.markDirty(), this
        }
        normalize(ei, Gi) {
          if ("string" === typeof ei) ei = Ii(ii(ei).nodes);
          else if ("undefined" === typeof ei) ei = [];
          else if (Array.isArray(ei)) {
            ei = ei.slice(0);
            for (let ii of ei) ii.parent && ii.parent.removeChild(ii, "ignore")
          } else if ("root" === ei.type && "document" !== this.type) {
            ei = ei.nodes.slice(0);
            for (let ii of ei) ii.parent && ii.parent.removeChild(ii, "ignore")
          } else if (ei.type) ei = [ei];
          else if (ei.prop) {
            if ("undefined" === typeof ei.value) throw new Error("Value field is missed in node creation");
            "string" !== typeof ei.value && (ei.value = String(ei.value)), ei = [new mi(ei)]
          } else if (ei.selector) ei = [new ui(ei)];
          else if (ei.name) ei = [new Ui(ei)];
          else {
            if (!ei.text) throw new Error("Unknown node type in node creation");
            ei = [new li(ei)]
          }
          return ei.map((ii => (ii[Wi] || Si.rebuild(ii), (ii = ii.proxyOf).parent && ii.parent.removeChild(ii), ii[Ri] && vi(ii), "undefined" === typeof ii.raws.before && Gi && "undefined" !== typeof Gi.raws.before && (ii.raws.before = Gi.raws.before.replace(/\S/g, "")), ii.parent = this.proxyOf, ii)))
        }
        prepend() {
          for (var ii = arguments.length, ui = new Array(ii), Ui = 0; Ui < ii; Ui++) ui[Ui] = arguments[Ui];
          ui = ui.reverse();
          for (let ei of ui) {
            let ii = this.normalize(ei, this.first, "prepend").reverse();
            for (let ui of ii) this.proxyOf.nodes.unshift(ui);
            for (let ui in this.indexes) this.indexes[ui] = this.indexes[ui] + ii.length
          }
          return this.markDirty(), this
        }
        push(ii) {
          return ii.parent = this, this.proxyOf.nodes.push(ii), this
        }
        removeAll() {
          for (let ii of this.proxyOf.nodes) ii.parent = void 0;
          return this.proxyOf.nodes = [], this.markDirty(), this
        }
        removeChild(ii) {
          let ui;
          ii = this.index(ii), this.proxyOf.nodes[ii].parent = void 0, this.proxyOf.nodes.splice(ii, 1);
          for (let Ui in this.indexes) ui = this.indexes[Ui], ui >= ii && (this.indexes[Ui] = ui - 1);
          return this.markDirty(), this
        }
        replaceValues(ii, ui, Ui) {
          return Ui || (Ui = ui, ui = {}), this.walkDecls((ei => {
            ui.props && !ui.props.includes(ei.prop) || ui.fast && !ei.value.includes(ui.fast) || (ei.value = ei.value.replace(ii, Ui))
          })), this.markDirty(), this
        }
        some(ii) {
          return this.nodes.some(ii)
        }
        walk(ii) {
          return this.each(((ui, Ui) => {
            let ei;
            try {
              ei = ii(ui, Ui)
            } catch (Ri) {
              throw ui.addToError(Ri)
            }
            return !1 !== ei && ui.walk && (ei = ui.walk(ii)), ei
          }))
        }
        walkAtRules(ii, ui) {
          return ui ? ii instanceof RegExp ? this.walk(((Ui, ei) => {
            if ("atrule" === Ui.type && ii.test(Ui.name)) return ui(Ui, ei)
          })) : this.walk(((Ui, ei) => {
            if ("atrule" === Ui.type && Ui.name === ii) return ui(Ui, ei)
          })) : (ui = ii, this.walk(((ii, Ui) => {
            if ("atrule" === ii.type) return ui(ii, Ui)
          })))
        }
        walkComments(ii) {
          return this.walk(((ui, Ui) => {
            if ("comment" === ui.type) return ii(ui, Ui)
          }))
        }
        walkDecls(ii, ui) {
          return ui ? ii instanceof RegExp ? this.walk(((Ui, ei) => {
            if ("decl" === Ui.type && ii.test(Ui.prop)) return ui(Ui, ei)
          })) : this.walk(((Ui, ei) => {
            if ("decl" === Ui.type && Ui.prop === ii) return ui(Ui, ei)
          })) : (ui = ii, this.walk(((ii, Ui) => {
            if ("decl" === ii.type) return ui(ii, Ui)
          })))
        }
        walkRules(ii, ui) {
          return ui ? ii instanceof RegExp ? this.walk(((Ui, ei) => {
            if ("rule" === Ui.type && ii.test(Ui.selector)) return ui(Ui, ei)
          })) : this.walk(((Ui, ei) => {
            if ("rule" === Ui.type && Ui.selector === ii) return ui(Ui, ei)
          })) : (ui = ii, this.walk(((ii, Ui) => {
            if ("rule" === ii.type) return ui(ii, Ui)
          })))
        }
        get first() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[0]
        }
        get last() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[this.proxyOf.nodes.length - 1]
        }
      }
      return Si.registerParse = ui => {
        ii = ui
      }, Si.registerRule = ii => {
        ui = ii
      }, Si.registerAtRule = ii => {
        Ui = ii
      }, Si.registerRoot = ii => {
        ei = ii
      }, au = Si, Si.default = Si, Si.rebuild = ii => {
        "atrule" === ii.type ? Object.setPrototypeOf(ii, Ui.prototype) : "rule" === ii.type ? Object.setPrototypeOf(ii, ui.prototype) : "decl" === ii.type ? Object.setPrototypeOf(ii, mi.prototype) : "comment" === ii.type ? Object.setPrototypeOf(ii, li.prototype) : "root" === ii.type && Object.setPrototypeOf(ii, ei.prototype), ii[Wi] = !0, ii.nodes && ii.nodes.forEach((ii => {
          Si.rebuild(ii)
        }))
      }, au
    }

    function yU() {
      if (bu) return Mu;
      bu = 1;
      let ii, ui, Ui = NU();
      class ei extends Ui {
        constructor(ii) {
          super({
            type: "document",
            ...ii
          }), this.nodes || (this.nodes = [])
        }
        toResult() {
          let Ui = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new ii(new ui, this, Ui).stringify()
        }
      }
      return ei.registerLazyResult = ui => {
        ii = ui
      }, ei.registerProcessor = ii => {
        ui = ii
      }, Mu = ei, ei.default = ei, Mu
    }

    function KU() {
      if (wu) return Ju;
      wu = 1;
      let ii = {};
      return Ju = function(ui) {
        ii[ui] || (ii[ui] = !0, "undefined" !== typeof console && console.warn && console.warn(ui))
      }
    }

    function cU() {
      if (pu) return Bu;
      pu = 1;
      class ii {
        constructor(ii) {
          let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.type = "warning", this.text = ii, ui.node && ui.node.source) {
            let ii = ui.node.rangeBy(ui);
            this.line = ii.start.line, this.column = ii.start.column, this.endLine = ii.end.line, this.endColumn = ii.end.column
          }
          for (let Ui in ui) this[Ui] = ui[Ui]
        }
        toString() {
          return this.node ? this.node.error(this.text, {
            index: this.index,
            plugin: this.plugin,
            word: this.word
          }).message : this.plugin ? this.plugin + ": " + this.text : this.text
        }
      }
      return Bu = ii, ii.default = ii, Bu
    }

    function oU() {
      if (Cu) return Lu;
      Cu = 1;
      let ii = cU();
      class ui {
        constructor(ii, ui, Ui) {
          this.processor = ii, this.messages = [], this.root = ui, this.opts = Ui, this.css = void 0, this.map = void 0
        }
        toString() {
          return this.css
        }
        warn(ui) {
          let Ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          Ui.plugin || this.lastPlugin && this.lastPlugin.postcssPlugin && (Ui.plugin = this.lastPlugin.postcssPlugin);
          let ei = new ii(ui, Ui);
          return this.messages.push(ei), ei
        }
        warnings() {
          return this.messages.filter((ii => "warning" === ii.type))
        }
        get content() {
          return this.css
        }
      }
      return Lu = ui, ui.default = ui, Lu
    }

    function FU() {
      if (eU) return UU;
      eU = 1;
      let ii = NU();
      class ui extends ii {
        constructor(ii) {
          super(ii), this.type = "atrule"
        }
        append() {
          return this.proxyOf.nodes || (this.nodes = []), super.append(...arguments)
        }
        prepend() {
          return this.proxyOf.nodes || (this.nodes = []), super.prepend(...arguments)
        }
      }
      return UU = ui, ui.default = ui, ii.registerAtRule(ui), UU
    }

    function xU() {
      if (WU) return RU;
      WU = 1;
      let ii, ui, Ui = NU();
      class ei extends Ui {
        constructor(ii) {
          super(ii), this.type = "root", this.nodes || (this.nodes = [])
        }
        normalize(ii, ui, Ui) {
          let ei = super.normalize(ii);
          if (ui)
            if ("prepend" === Ui) this.nodes.length > 1 ? ui.raws.before = this.nodes[1].raws.before : delete ui.raws.before;
            else if (this.first !== ui)
            for (let Ri of ei) Ri.raws.before = ui.raws.before;
          return ei
        }
        removeChild(ii, ui) {
          let Ui = this.index(ii);
          return !ui && 0 === Ui && this.nodes.length > 1 && (this.nodes[1].raws.before = this.nodes[Ui].raws.before), super.removeChild(ii)
        }
        toResult() {
          let Ui = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new ii(new ui, this, Ui).stringify()
        }
      }
      return ei.registerLazyResult = ui => {
        ii = ui
      }, ei.registerProcessor = ii => {
        ui = ii
      }, RU = ei, ei.default = ei, Ui.registerRoot(ei), RU
    }

    function aU() {
      if (lU) return mU;
      lU = 1;
      let ii = {
        comma: ui => ii.split(ui, [","], !0),
        space: ui => ii.split(ui, [" ", "\n", "\t"]),
        split(ii, ui, Ui) {
          let ei = [],
            Ri = "",
            Wi = !1,
            mi = 0,
            li = !1,
            Gi = "",
            Ii = !1;
          for (let vi of ii) Ii ? Ii = !1 : "\\" === vi ? Ii = !0 : li ? vi === Gi && (li = !1) : '"' === vi || "'" === vi ? (li = !0, Gi = vi) : "(" === vi ? mi += 1 : ")" === vi ? mi > 0 && (mi -= 1) : 0 === mi && ui.includes(vi) && (Wi = !0), Wi ? ("" !== Ri && ei.push(Ri.trim()), Ri = "", Wi = !1) : Ri += vi;
          return (Ui || "" !== Ri) && ei.push(Ri.trim()), ei
        }
      };
      return mU = ii, ii.default = ii, mU
    }

    function AU() {
      if (IU) return GU;
      IU = 1;
      let ii = NU(),
        ui = aU();
      class Ui extends ii {
        constructor(ii) {
          super(ii), this.type = "rule", this.nodes || (this.nodes = [])
        }
        get selectors() {
          return ui.comma(this.selector)
        }
        set selectors(ii) {
          let ui = this.selector ? this.selector.match(/,\s*/) : null,
            Ui = ui ? ui[0] : "," + this.raw("between", "beforeOpen");
          this.selector = ii.join(Ui)
        }
      }
      return GU = Ui, Ui.default = Ui, ii.registerRule(Ui), GU
    }

    function MU() {
      if (SU) return vU;
      SU = 1;
      let ii = jU(),
        ui = function() {
          if (uU) return iU;
          uU = 1;
          const ii = "'".charCodeAt(0),
            ui = '"'.charCodeAt(0),
            Ui = "\\".charCodeAt(0),
            ei = "/".charCodeAt(0),
            Ri = "\n".charCodeAt(0),
            Wi = " ".charCodeAt(0),
            mi = "\f".charCodeAt(0),
            li = "\t".charCodeAt(0),
            Gi = "\r".charCodeAt(0),
            Ii = "[".charCodeAt(0),
            vi = "]".charCodeAt(0),
            Si = "(".charCodeAt(0),
            Pi = ")".charCodeAt(0),
            Di = "{".charCodeAt(0),
            Zi = "}".charCodeAt(0),
            Xi = ";".charCodeAt(0),
            Qi = "*".charCodeAt(0),
            zi = ":".charCodeAt(0),
            Yi = "@".charCodeAt(0),
            di = /[\t\n\f\r "#'()/;[\\\]{}]/g,
            si = /[\t\n\f\r !"#'():;@[\\\]{}]|\/(?=\*)/g,
            Oi = /.[\r\n"'(/\\]/,
            ti = /[\da-f]/i;
          return iU = function(Ti) {
            let qi, gi, ri, ki, ji, ni, Vi, Hi, Ei, fi, Ni = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
              yi = Ti.css.valueOf(),
              Ki = Ni.ignoreErrors,
              ci = yi.length,
              oi = 0,
              Fi = [],
              xi = [];

            function ai(ii) {
              throw Ti.error("Unclosed " + ii, oi)
            }
            return {
              back: function(ii) {
                xi.push(ii)
              },
              endOfFile: function() {
                return 0 === xi.length && oi >= ci
              },
              nextToken: function(Ti) {
                if (xi.length) return xi.pop();
                if (oi >= ci) return;
                let Ni = !!Ti && Ti.ignoreUnclosed;
                switch (qi = yi.charCodeAt(oi), qi) {
                  case Ri:
                  case Wi:
                  case li:
                  case Gi:
                  case mi:
                    gi = oi;
                    do {
                      gi += 1, qi = yi.charCodeAt(gi)
                    } while (qi === Wi || qi === Ri || qi === li || qi === Gi || qi === mi);
                    fi = ["space", yi.slice(oi, gi)], oi = gi - 1;
                    break;
                  case Ii:
                  case vi:
                  case Di:
                  case Zi:
                  case zi:
                  case Xi:
                  case Pi: {
                    let ii = String.fromCharCode(qi);
                    fi = [ii, ii, oi];
                    break
                  }
                  case Si:
                    if (Hi = Fi.length ? Fi.pop()[1] : "", Ei = yi.charCodeAt(oi + 1), "url" === Hi && Ei !== ii && Ei !== ui && Ei !== Wi && Ei !== Ri && Ei !== li && Ei !== mi && Ei !== Gi) {
                      gi = oi;
                      do {
                        if (ni = !1, gi = yi.indexOf(")", gi + 1), -1 === gi) {
                          if (Ki || Ni) {
                            gi = oi;
                            break
                          }
                          ai("bracket")
                        }
                        for (Vi = gi; yi.charCodeAt(Vi - 1) === Ui;) Vi -= 1, ni = !ni
                      } while (ni);
                      fi = ["brackets", yi.slice(oi, gi + 1), oi, gi], oi = gi
                    } else gi = yi.indexOf(")", oi + 1), ki = yi.slice(oi, gi + 1), -1 === gi || Oi.test(ki) ? fi = ["(", "(", oi] : (fi = ["brackets", ki, oi, gi], oi = gi);
                    break;
                  case ii:
                  case ui:
                    ri = qi === ii ? "'" : '"', gi = oi;
                    do {
                      if (ni = !1, gi = yi.indexOf(ri, gi + 1), -1 === gi) {
                        if (Ki || Ni) {
                          gi = oi + 1;
                          break
                        }
                        ai("string")
                      }
                      for (Vi = gi; yi.charCodeAt(Vi - 1) === Ui;) Vi -= 1, ni = !ni
                    } while (ni);
                    fi = ["string", yi.slice(oi, gi + 1), oi, gi], oi = gi;
                    break;
                  case Yi:
                    di.lastIndex = oi + 1, di.test(yi), gi = 0 === di.lastIndex ? yi.length - 1 : di.lastIndex - 2, fi = ["at-word", yi.slice(oi, gi + 1), oi, gi], oi = gi;
                    break;
                  case Ui:
                    for (gi = oi, ji = !0; yi.charCodeAt(gi + 1) === Ui;) gi += 1, ji = !ji;
                    if (qi = yi.charCodeAt(gi + 1), ji && qi !== ei && qi !== Wi && qi !== Ri && qi !== li && qi !== Gi && qi !== mi && (gi += 1, ti.test(yi.charAt(gi)))) {
                      for (; ti.test(yi.charAt(gi + 1));) gi += 1;
                      yi.charCodeAt(gi + 1) === Wi && (gi += 1)
                    }
                    fi = ["word", yi.slice(oi, gi + 1), oi, gi], oi = gi;
                    break;
                  default:
                    qi === ei && yi.charCodeAt(oi + 1) === Qi ? (gi = yi.indexOf("*/", oi + 2) + 1, 0 === gi && (Ki || Ni ? gi = yi.length : ai("comment")), fi = ["comment", yi.slice(oi, gi + 1), oi, gi], oi = gi) : (si.lastIndex = oi + 1, si.test(yi), gi = 0 === si.lastIndex ? yi.length - 1 : si.lastIndex - 2, fi = ["word", yi.slice(oi, gi + 1), oi, gi], Fi.push(fi), oi = gi)
                }
                return oi++, fi
              },
              position: function() {
                return oi
              }
            }
          }, iU
        }(),
        Ui = fU(),
        ei = FU(),
        Ri = xU(),
        Wi = AU();
      const mi = {
        empty: !0,
        space: !0
      };
      return vU = class {
        constructor(ii) {
          this.input = ii, this.root = new Ri, this.current = this.root, this.spaces = "", this.semicolon = !1, this.createTokenizer(), this.root.source = {
            input: ii,
            start: {
              column: 1,
              line: 1,
              offset: 0
            }
          }
        }
        atrule(ii) {
          let ui, Ui, Ri, Wi = new ei;
          Wi.name = ii[1].slice(1), "" === Wi.name && this.unnamedAtrule(Wi, ii), this.init(Wi, ii[2]);
          let mi = !1,
            li = !1,
            Gi = [],
            Ii = [];
          for (; !this.tokenizer.endOfFile();) {
            if (ui = (ii = this.tokenizer.nextToken())[0], "(" === ui || "[" === ui ? Ii.push("(" === ui ? ")" : "]") : "{" === ui && Ii.length > 0 ? Ii.push("}") : ui === Ii[Ii.length - 1] && Ii.pop(), 0 === Ii.length) {
              if (";" === ui) {
                Wi.source.end = this.bY(ii[2]), Wi.source.end.offset++, this.semicolon = !0;
                break
              }
              if ("{" === ui) {
                li = !0;
                break
              }
              if ("}" === ui) {
                if (Gi.length > 0) {
                  for (Ri = Gi.length - 1, Ui = Gi[Ri]; Ui && "space" === Ui[0];) Ui = Gi[--Ri];
                  Ui && (Wi.source.end = this.bY(Ui[3] || Ui[2]), Wi.source.end.offset++)
                }
                this.end(ii);
                break
              }
              Gi.push(ii)
            } else Gi.push(ii);
            if (this.tokenizer.endOfFile()) {
              mi = !0;
              break
            }
          }
          Wi.raws.between = this.spacesAndCommentsFromEnd(Gi), Gi.length ? (Wi.raws.afterName = this.spacesAndCommentsFromStart(Gi), this.raw(Wi, "params", Gi), mi && (ii = Gi[Gi.length - 1], Wi.source.end = this.bY(ii[3] || ii[2]), Wi.source.end.offset++, this.spaces = Wi.raws.between, Wi.raws.between = "")) : (Wi.raws.afterName = "", Wi.params = ""), li && (Wi.nodes = [], this.current = Wi)
        }
        checkMissedSemicolon(ii) {
          let ui = this.colon(ii);
          if (!1 === ui) return;
          let Ui, ei = 0;
          for (let Ri = ui - 1; Ri >= 0 && (Ui = ii[Ri], "space" === Ui[0] || (ei += 1, 2 !== ei)); Ri--);
          throw this.input.error("Missed semicolon", "word" === Ui[0] ? Ui[3] + 1 : Ui[2])
        }
        colon(ii) {
          let ui, Ui, ei, Ri = 0;
          for (let [Wi, mi] of ii.entries()) {
            if (ui = mi, Ui = ui[0], "(" === Ui && (Ri += 1), ")" === Ui && (Ri -= 1), 0 === Ri && ":" === Ui) {
              if (ei) {
                if ("word" === ei[0] && "progid" === ei[1]) continue;
                return Wi
              }
              this.doubleColon(ui)
            }
            ei = ui
          }
          return !1
        }
        comment(ii) {
          let ui = new Ui;
          this.init(ui, ii[2]), ui.source.end = this.bY(ii[3] || ii[2]), ui.source.end.offset++;
          let ei = ii[1].slice(2, -2);
          if (/^\s*$/.test(ei)) ui.text = "", ui.raws.left = ei, ui.raws.right = "";
          else {
            let ii = ei.match(/^(\s*)([^]*\S)(\s*)$/);
            ui.text = ii[2], ui.raws.left = ii[1], ui.raws.right = ii[3]
          }
        }
        createTokenizer() {
          this.tokenizer = ui(this.input)
        }
        decl(ui, Ui) {
          let ei = new ii;
          this.init(ei, ui[0][2]);
          let Ri, Wi = ui[ui.length - 1];
          for (";" === Wi[0] && (this.semicolon = !0, ui.pop()), ei.source.end = this.bY(Wi[3] || Wi[2] || function(ii) {
              for (let ui = ii.length - 1; ui >= 0; ui--) {
                let Ui = ii[ui],
                  ei = Ui[3] || Ui[2];
                if (ei) return ei
              }
            }(ui)), ei.source.end.offset++;
            "word" !== ui[0][0];) 1 === ui.length && this.unknownWord(ui), ei.raws.before += ui.shift()[1];
          for (ei.source.start = this.bY(ui[0][2]), ei.prop = ""; ui.length;) {
            let ii = ui[0][0];
            if (":" === ii || "space" === ii || "comment" === ii) break;
            ei.prop += ui.shift()[1]
          }
          for (ei.raws.between = ""; ui.length;) {
            if (Ri = ui.shift(), ":" === Ri[0]) {
              ei.raws.between += Ri[1];
              break
            }
            "word" === Ri[0] && /\w/.test(Ri[1]) && this.unknownWord([Ri]), ei.raws.between += Ri[1]
          }
          "_" !== ei.prop[0] && "*" !== ei.prop[0] || (ei.raws.before += ei.prop[0], ei.prop = ei.prop.slice(1));
          let mi, li = [];
          for (; ui.length && (mi = ui[0][0], "space" === mi || "comment" === mi);) li.push(ui.shift());
          this.precheckMissedSemicolon(ui);
          for (let ii = ui.length - 1; ii >= 0; ii--) {
            if (Ri = ui[ii], "!important" === Ri[1].toLowerCase()) {
              ei.important = !0;
              let Ui = this.stringFrom(ui, ii);
              Ui = this.spacesFromEnd(ui) + Ui, " !important" !== Ui && (ei.raws.important = Ui);
              break
            }
            if ("important" === Ri[1].toLowerCase()) {
              let Ui = ui.slice(0),
                Ri = "";
              for (let ui = ii; ui > 0; ui--) {
                let ii = Ui[ui][0];
                if (0 === Ri.trim().indexOf("!") && "space" !== ii) break;
                Ri = Ui.pop()[1] + Ri
              }
              0 === Ri.trim().indexOf("!") && (ei.important = !0, ei.raws.important = Ri, ui = Ui)
            }
            if ("space" !== Ri[0] && "comment" !== Ri[0]) break
          }
          ui.some((ii => "space" !== ii[0] && "comment" !== ii[0])) && (ei.raws.between += li.map((ii => ii[1])).join(""), li = []), this.raw(ei, "value", li.concat(ui), Ui), ei.value.includes(":") && !Ui && this.checkMissedSemicolon(ui)
        }
        doubleColon(ii) {
          throw this.input.error("Double colon", {
            offset: ii[2]
          }, {
            offset: ii[2] + ii[1].length
          })
        }
        emptyRule(ii) {
          let ui = new Wi;
          this.init(ui, ii[2]), ui.selector = "", ui.raws.between = "", this.current = ui
        }
        end(ii) {
          this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.semicolon = !1, this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.spaces = "", this.current.parent ? (this.current.source.end = this.bY(ii[2]), this.current.source.end.offset++, this.current = this.current.parent) : this.unexpectedClose(ii)
        }
        endFile() {
          this.current.parent && this.unclosedBlock(), this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.root.source.end = this.bY(this.tokenizer.position())
        }
        freeSemicolon(ii) {
          if (this.spaces += ii[1], this.current.nodes) {
            let ii = this.current.nodes[this.current.nodes.length - 1];
            ii && "rule" === ii.type && !ii.raws.ownSemicolon && (ii.raws.ownSemicolon = this.spaces, this.spaces = "")
          }
        }
        bY(ii) {
          let ui = this.input.fromOffset(ii);
          return {
            column: ui.col,
            line: ui.line,
            offset: ii
          }
        }
        init(ii, ui) {
          this.current.push(ii), ii.source = {
            input: this.input,
            start: this.bY(ui)
          }, ii.raws.before = this.spaces, this.spaces = "", "comment" !== ii.type && (this.semicolon = !1)
        }
        other(ii) {
          let ui = !1,
            Ui = null,
            ei = !1,
            Ri = null,
            Wi = [],
            mi = ii[1].startsWith("--"),
            li = [],
            Gi = ii;
          for (; Gi;) {
            if (Ui = Gi[0], li.push(Gi), "(" === Ui || "[" === Ui) Ri || (Ri = Gi), Wi.push("(" === Ui ? ")" : "]");
            else if (mi && ei && "{" === Ui) Ri || (Ri = Gi), Wi.push("}");
            else if (0 === Wi.length) {
              if (";" === Ui) {
                if (ei) return void this.decl(li, mi);
                break
              }
              if ("{" === Ui) return void this.rule(li);
              if ("}" === Ui) {
                this.tokenizer.back(li.pop()), ui = !0;
                break
              }
              ":" === Ui && (ei = !0)
            } else Ui === Wi[Wi.length - 1] && (Wi.pop(), 0 === Wi.length && (Ri = null));
            Gi = this.tokenizer.nextToken()
          }
          if (this.tokenizer.endOfFile() && (ui = !0), Wi.length > 0 && this.unclosedBracket(Ri), ui && ei) {
            if (!mi)
              for (; li.length && (Gi = li[li.length - 1][0], "space" === Gi || "comment" === Gi);) this.tokenizer.back(li.pop());
            this.decl(li, mi)
          } else this.unknownWord(li)
        }
        parse() {
          let ii;
          for (; !this.tokenizer.endOfFile();) switch (ii = this.tokenizer.nextToken(), ii[0]) {
            case "space":
              this.spaces += ii[1];
              break;
            case ";":
              this.freeSemicolon(ii);
              break;
            case "}":
              this.end(ii);
              break;
            case "comment":
              this.comment(ii);
              break;
            case "at-word":
              this.atrule(ii);
              break;
            case "{":
              this.emptyRule(ii);
              break;
            default:
              this.other(ii)
          }
          this.endFile()
        }
        precheckMissedSemicolon() {}
        raw(ii, ui, Ui, ei) {
          let Ri, Wi, li, Gi, Ii = Ui.length,
            vi = "",
            Si = !0;
          for (let Pi = 0; Pi < Ii; Pi += 1) Ri = Ui[Pi], Wi = Ri[0], "space" !== Wi || Pi !== Ii - 1 || ei ? "comment" === Wi ? (Gi = Ui[Pi - 1] ? Ui[Pi - 1][0] : "empty", li = Ui[Pi + 1] ? Ui[Pi + 1][0] : "empty", mi[Gi] || mi[li] || "," === vi.slice(-1) ? Si = !1 : vi += Ri[1]) : vi += Ri[1] : Si = !1;
          if (!Si) {
            let ei = Ui.reduce(((ii, ui) => ii + ui[1]), "");
            ii.raws[ui] = {
              raw: ei,
              value: vi
            }
          }
          ii[ui] = vi
        }
        rule(ii) {
          ii.pop();
          let ui = new Wi;
          this.init(ui, ii[0][2]), ui.raws.between = this.spacesAndCommentsFromEnd(ii), this.raw(ui, "selector", ii), this.current = ui
        }
        spacesAndCommentsFromEnd(ii) {
          let ui, Ui = "";
          for (; ii.length && (ui = ii[ii.length - 1][0], "space" === ui || "comment" === ui);) Ui = ii.pop()[1] + Ui;
          return Ui
        }
        spacesAndCommentsFromStart(ii) {
          let ui, Ui = "";
          for (; ii.length && (ui = ii[0][0], "space" === ui || "comment" === ui);) Ui += ii.shift()[1];
          return Ui
        }
        spacesFromEnd(ii) {
          let ui, Ui = "";
          for (; ii.length && (ui = ii[ii.length - 1][0], "space" === ui);) Ui = ii.pop()[1] + Ui;
          return Ui
        }
        stringFrom(ii, ui) {
          let Ui = "";
          for (let ei = ui; ei < ii.length; ei++) Ui += ii[ei][1];
          return ii.splice(ui, ii.length - ui), Ui
        }
        unclosedBlock() {
          let ii = this.current.source.start;
          throw this.input.error("Unclosed block", ii.line, ii.column)
        }
        unclosedBracket(ii) {
          throw this.input.error("Unclosed bracket", {
            offset: ii[2]
          }, {
            offset: ii[2] + 1
          })
        }
        unexpectedClose(ii) {
          throw this.input.error("Unexpected }", {
            offset: ii[2]
          }, {
            offset: ii[2] + 1
          })
        }
        unknownWord(ii) {
          throw this.input.error("Unknown word", {
            offset: ii[0][2]
          }, {
            offset: ii[0][2] + ii[0][1].length
          })
        }
        unnamedAtrule(ii, ui) {
          throw this.input.error("At-rule without name", {
            offset: ui[2]
          }, {
            offset: ui[2] + ui[1].length
          })
        }
      }
    }

    function bU() {
      if (DU) return PU;
      DU = 1;
      let ii = NU(),
        ui = MU(),
        Ui = HU();

      function ei(ii, ei) {
        let Ri = new Ui(ii, ei),
          Wi = new ui(Ri);
        try {
          Wi.parse()
        } catch (mi) {
          throw mi
        }
        return Wi.root
      }
      return PU = ei, ei.default = ei, ii.registerParse(ei), PU
    }

    function JU() {
      if (XU) return ZU;
      XU = 1;
      let {
        isClean: ii,
        my: ui
      } = hU(), Ui = EU(), ei = rU(), Ri = NU(), Wi = yU(), mi = (KU(), oU()), li = bU(), Gi = xU();
      const Ii = {
          atrule: "AtRule",
          comment: "Comment",
          decl: "Declaration",
          document: "Document",
          root: "Root",
          rule: "Rule"
        },
        vi = {
          AtRule: !0,
          AtRuleExit: !0,
          Comment: !0,
          CommentExit: !0,
          Declaration: !0,
          DeclarationExit: !0,
          Document: !0,
          DocumentExit: !0,
          Once: !0,
          OnceExit: !0,
          postcssPlugin: !0,
          prepare: !0,
          Root: !0,
          RootExit: !0,
          Rule: !0,
          RuleExit: !0
        },
        Si = {
          Once: !0,
          postcssPlugin: !0,
          prepare: !0
        };

      function Pi(ii) {
        return "object" === typeof ii && "function" === typeof ii.then
      }

      function Di(ii) {
        let ui = !1,
          Ui = Ii[ii.type];
        return "decl" === ii.type ? ui = ii.prop.toLowerCase() : "atrule" === ii.type && (ui = ii.name.toLowerCase()), ui && ii.append ? [Ui, Ui + "-" + ui, 0, Ui + "Exit", Ui + "Exit-" + ui] : ui ? [Ui, Ui + "-" + ui, Ui + "Exit", Ui + "Exit-" + ui] : ii.append ? [Ui, 0, Ui + "Exit"] : [Ui, Ui + "Exit"]
      }

      function Zi(ii) {
        let ui;
        return ui = "document" === ii.type ? ["Document", 0, "DocumentExit"] : "root" === ii.type ? ["Root", 0, "RootExit"] : Di(ii), {
          eventIndex: 0,
          events: ui,
          iterator: 0,
          node: ii,
          visitorIndex: 0,
          visitors: []
        }
      }

      function Xi(ui) {
        return ui[ii] = !1, ui.nodes && ui.nodes.forEach((ii => Xi(ii))), ui
      }
      let Qi = {};
      class zi {
        constructor(ii, Ui, ei) {
          let Wi;
          if (this.stringified = !1, this.processed = !1, "object" !== typeof Ui || null === Ui || "root" !== Ui.type && "document" !== Ui.type)
            if (Ui instanceof zi || Ui instanceof mi) Wi = Xi(Ui.root), Ui.map && ("undefined" === typeof ei.map && (ei.map = {}), ei.map.inline || (ei.map.inline = !1), ei.map.prev = Ui.map);
            else {
              let ii = li;
              ei.syntax && (ii = ei.syntax.parse), ei.parser && (ii = ei.parser), ii.parse && (ii = ii.parse);
              try {
                Wi = ii(Ui, ei)
              } catch (Gi) {
                this.processed = !0, this.error = Gi
              }
              Wi && !Wi[ui] && Ri.rebuild(Wi)
            }
          else Wi = Xi(Ui);
          this.result = new mi(ii, Wi, ei), this.helpers = {
            ...Qi,
            postcss: Qi,
            result: this.result
          }, this.plugins = this.processor.plugins.map((ii => "object" === typeof ii && ii.prepare ? {
            ...ii,
            ...ii.prepare(this.result)
          } : ii))
        }
        async () {
          return this.error ? Promise.reject(this.error) : this.processed ? Promise.resolve(this.result) : (this.processing || (this.processing = this.runAsync()), this.processing)
        } catch (ii) {
          return this.async().catch(ii)
        } finally(ii) {
          return this.async().then(ii, ii)
        }
        getAsyncError() {
          throw new Error("Use process(css).then(cb) to work with async plugins")
        }
        handleError(ii, ui) {
          let Ui = this.result.lastPlugin;
          try {
            ui && ui.addToError(ii), this.error = ii, "CssSyntaxError" !== ii.name || ii.plugin ? Ui.postcssVersion : (ii.plugin = Ui.postcssPlugin, ii.setMessage())
          } catch (ei) {
            console && console.error && console.error(ei)
          }
          return ii
        }
        prepareVisitors() {
          this.listeners = {};
          let ii = (ii, ui, Ui) => {
            this.listeners[ui] || (this.listeners[ui] = []), this.listeners[ui].push([ii, Ui])
          };
          for (let ui of this.plugins)
            if ("object" === typeof ui)
              for (let Ui in ui) {
                if (!vi[Ui] && /^[A-Z]/.test(Ui)) throw new Error(`Unknown event ${Ui} in ${ui.postcssPlugin}. Try to update PostCSS (${this.processor.version} now).`);
                if (!Si[Ui])
                  if ("object" === typeof ui[Ui])
                    for (let ei in ui[Ui]) ii(ui, "*" === ei ? Ui : Ui + "-" + ei.toLowerCase(), ui[Ui][ei]);
                  else "function" === typeof ui[Ui] && ii(ui, Ui, ui[Ui])
              }
          this.hasListener = Object.keys(this.listeners).length > 0
        }
        async runAsync() {
          this.plugin = 0;
          for (let ii = 0; ii < this.plugins.length; ii++) {
            let Ui = this.plugins[ii],
              ei = this.runOnRoot(Ui);
            if (Pi(ei)) try {
              await ei
            } catch (ui) {
              throw this.handleError(ui)
            }
          }
          if (this.prepareVisitors(), this.hasListener) {
            let ui = this.result.root;
            for (; !ui[ii];) {
              ui[ii] = !0;
              let ei = [Zi(ui)];
              for (; ei.length > 0;) {
                let ii = this.visitTick(ei);
                if (Pi(ii)) try {
                  await ii
                } catch (Ui) {
                  let ii = ei[ei.length - 1].node;
                  throw this.handleError(Ui, ii)
                }
              }
            }
            if (this.listeners.OnceExit)
              for (let [ii, ei] of this.listeners.OnceExit) {
                this.result.lastPlugin = ii;
                try {
                  if ("document" === ui.type) {
                    let ii = ui.nodes.map((ii => ei(ii, this.helpers)));
                    await Promise.all(ii)
                  } else await ei(ui, this.helpers)
                } catch (Ui) {
                  throw this.handleError(Ui)
                }
              }
          }
          return this.processed = !0, this.stringify()
        }
        runOnRoot(ii) {
          this.result.lastPlugin = ii;
          try {
            if ("object" === typeof ii && ii.Once) {
              if ("document" === this.result.root.type) {
                let ui = this.result.root.nodes.map((ui => ii.Once(ui, this.helpers)));
                return Pi(ui[0]) ? Promise.all(ui) : ui
              }
              return ii.Once(this.result.root, this.helpers)
            }
            if ("function" === typeof ii) return ii(this.result.root, this.result)
          } catch (ui) {
            throw this.handleError(ui)
          }
        }
        stringify() {
          if (this.error) throw this.error;
          if (this.stringified) return this.result;
          this.stringified = !0, this.sync();
          let ii = this.result.opts,
            ui = ei;
          ii.syntax && (ui = ii.syntax.stringify), ii.stringifier && (ui = ii.stringifier), ui.stringify && (ui = ui.stringify);
          let Ri = new Ui(ui, this.result.root, this.result.opts).generate();
          return this.result.css = Ri[0], this.result.map = Ri[1], this.result
        }
        sync() {
          if (this.error) throw this.error;
          if (this.processed) return this.result;
          if (this.processed = !0, this.processing) throw this.getAsyncError();
          for (let ii of this.plugins) {
            if (Pi(this.runOnRoot(ii))) throw this.getAsyncError()
          }
          if (this.prepareVisitors(), this.hasListener) {
            let ui = this.result.root;
            for (; !ui[ii];) ui[ii] = !0, this.walkSync(ui);
            if (this.listeners.OnceExit)
              if ("document" === ui.type)
                for (let ii of ui.nodes) this.visitSync(this.listeners.OnceExit, ii);
              else this.visitSync(this.listeners.OnceExit, ui)
          }
          return this.result
        }
        then(ii, ui) {
          return this.async().then(ii, ui)
        }
        toString() {
          return this.css
        }
        visitSync(ii, ui) {
          for (let [ei, Ri] of ii) {
            let ii;
            this.result.lastPlugin = ei;
            try {
              ii = Ri(ui, this.helpers)
            } catch (Ui) {
              throw this.handleError(Ui, ui.proxyOf)
            }
            if ("root" !== ui.type && "document" !== ui.type && !ui.parent) return !0;
            if (Pi(ii)) throw this.getAsyncError()
          }
        }
        visitTick(ui) {
          let Ui = ui[ui.length - 1],
            {
              node: ei,
              visitors: Ri
            } = Ui;
          if ("root" !== ei.type && "document" !== ei.type && !ei.parent) return void ui.pop();
          if (Ri.length > 0 && Ui.visitorIndex < Ri.length) {
            let [ii, ui] = Ri[Ui.visitorIndex];
            Ui.visitorIndex += 1, Ui.visitorIndex === Ri.length && (Ui.visitors = [], Ui.visitorIndex = 0), this.result.lastPlugin = ii;
            try {
              return ui(ei.toProxy(), this.helpers)
            } catch (mi) {
              throw this.handleError(mi, ei)
            }
          }
          if (0 !== Ui.iterator) {
            let Ri, Wi = Ui.iterator;
            for (; Ri = ei.nodes[ei.indexes[Wi]];)
              if (ei.indexes[Wi] += 1, !Ri[ii]) return Ri[ii] = !0, void ui.push(Zi(Ri));
            Ui.iterator = 0, delete ei.indexes[Wi]
          }
          let Wi = Ui.events;
          for (; Ui.eventIndex < Wi.length;) {
            let ui = Wi[Ui.eventIndex];
            if (Ui.eventIndex += 1, 0 === ui) return void(ei.nodes && ei.nodes.length && (ei[ii] = !0, Ui.iterator = ei.getIterator()));
            if (this.listeners[ui]) return void(Ui.visitors = this.listeners[ui])
          }
          ui.pop()
        }
        walkSync(ui) {
          ui[ii] = !0;
          let Ui = Di(ui);
          for (let ei of Ui)
            if (0 === ei) ui.nodes && ui.each((ui => {
              ui[ii] || this.walkSync(ui)
            }));
            else {
              let ii = this.listeners[ei];
              if (ii && this.visitSync(ii, ui.toProxy())) return
            }
        }
        warnings() {
          return this.sync().warnings()
        }
        get content() {
          return this.stringify().content
        }
        get css() {
          return this.stringify().css
        }
        get map() {
          return this.stringify().map
        }
        get messages() {
          return this.sync().messages
        }
        get opts() {
          return this.result.opts
        }
        get processor() {
          return this.result.processor
        }
        get root() {
          return this.sync().root
        }
        get[Symbol.toStringTag]() {
          return "LazyResult"
        }
      }
      return zi.registerPostcss = ii => {
        Qi = ii
      }, ZU = zi, zi.default = zi, Gi.registerLazyResult(zi), Wi.registerLazyResult(zi), ZU
    }

    function wU() {
      if (dU) return YU;
      dU = 1;
      let ii = function() {
          if (zU) return QU;
          zU = 1;
          let ii = EU(),
            ui = rU(),
            Ui = (KU(), bU());
          const ei = oU();
          class Ri {
            constructor(Ui, Ri, Wi) {
              let mi;
              Ri = Ri.toString(), this.stringified = !1, this._processor = Ui, this._css = Ri, this._opts = Wi, this._map = void 0;
              let li = ui;
              this.result = new ei(this._processor, mi, this._opts), this.result.css = Ri;
              let Gi = this;
              Object.defineProperty(this.result, "root", {
                get: () => Gi.root
              });
              let Ii = new ii(li, mi, this._opts, Ri);
              if (Ii.isMap()) {
                let [ii, ui] = Ii.generate();
                ii && (this.result.css = ii), ui && (this.result.map = ui)
              } else Ii.clearAnnotation(), this.result.css = Ii.css
            }
            async () {
              return this.error ? Promise.reject(this.error) : Promise.resolve(this.result)
            } catch (ii) {
              return this.async().catch(ii)
            } finally(ii) {
              return this.async().then(ii, ii)
            }
            sync() {
              if (this.error) throw this.error;
              return this.result
            }
            then(ii, ui) {
              return this.async().then(ii, ui)
            }
            toString() {
              return this._css
            }
            warnings() {
              return []
            }
            get content() {
              return this.result.css
            }
            get css() {
              return this.result.css
            }
            get map() {
              return this.result.map
            }
            get messages() {
              return []
            }
            get opts() {
              return this.result.opts
            }
            get processor() {
              return this.result.processor
            }
            get root() {
              if (this._root) return this._root;
              let ii, ui = Ui;
              try {
                ii = ui(this._css, this._opts)
              } catch (ei) {
                this.error = ei
              }
              if (this.error) throw this.error;
              return this._root = ii, ii
            }
            get[Symbol.toStringTag]() {
              return "NoWorkResult"
            }
          }
          return QU = Ri, Ri.default = Ri, QU
        }(),
        ui = JU(),
        Ui = yU(),
        ei = xU();
      class Ri {
        constructor() {
          let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
          this.version = "8.4.38", this.plugins = this.normalize(ii)
        }
        normalize(ii) {
          let ui = [];
          for (let Ui of ii)
            if (!0 === Ui.postcss ? Ui = Ui() : Ui.postcss && (Ui = Ui.postcss), "object" === typeof Ui && Array.isArray(Ui.plugins)) ui = ui.concat(Ui.plugins);
            else if ("object" === typeof Ui && Ui.postcssPlugin) ui.push(Ui);
          else if ("function" === typeof Ui) ui.push(Ui);
          else {
            if ("object" !== typeof Ui || !Ui.parse && !Ui.stringify) throw new Error(Ui + " is not a PostCSS plugin")
          }
          return ui
        }
        process(Ui) {
          let ei = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          return this.plugins.length || ei.parser || ei.stringifier || ei.syntax ? new ui(this, Ui, ei) : new ii(this, Ui, ei)
        }
        use(ii) {
          return this.plugins = this.plugins.concat(this.normalize([ii])), this
        }
      }
      return YU = Ri, Ri.default = Ri, ei.registerProcessor(Ri), Ui.registerProcessor(Ri), YU
    }
    const BU = Zu(function() {
      if (TU) return tU;
      TU = 1;
      let ii = tu(),
        ui = jU(),
        Ui = JU(),
        ei = NU(),
        Ri = wU(),
        Wi = rU(),
        mi = function() {
          if (OU) return sU;
          OU = 1;
          let ii = jU(),
            ui = VU(),
            Ui = fU(),
            ei = FU(),
            Ri = HU(),
            Wi = xU(),
            mi = AU();

          function li(Gi, Ii) {
            if (Array.isArray(Gi)) return Gi.map((ii => li(ii)));
            let {
              inputs: vi,
              ...Si
            } = Gi;
            if (vi) {
              Ii = [];
              for (let ii of vi) {
                let Ui = {
                  ...ii,
                  __proto__: Ri.prototype
                };
                Ui.map && (Ui.map = {
                  ...Ui.map,
                  __proto__: ui.prototype
                }), Ii.push(Ui)
              }
            }
            if (Si.nodes && (Si.nodes = Gi.nodes.map((ii => li(ii, Ii)))), Si.source) {
              let {
                inputId: ii,
                ...ui
              } = Si.source;
              Si.source = ui, null != ii && (Si.source.input = Ii[ii])
            }
            if ("root" === Si.type) return new Wi(Si);
            if ("decl" === Si.type) return new ii(Si);
            if ("rule" === Si.type) return new mi(Si);
            if ("comment" === Si.type) return new Ui(Si);
            if ("atrule" === Si.type) return new ei(Si);
            throw new Error("Unknown node type: " + Gi.type)
          }
          return sU = li, li.default = li, sU
        }(),
        li = yU(),
        Gi = cU(),
        Ii = fU(),
        vi = FU(),
        Si = oU(),
        Pi = HU(),
        Di = bU(),
        Zi = aU(),
        Xi = AU(),
        Qi = xU(),
        zi = kU();

      function Yi() {
        for (var ii = arguments.length, ui = new Array(ii), Ui = 0; Ui < ii; Ui++) ui[Ui] = arguments[Ui];
        return 1 === ui.length && Array.isArray(ui[0]) && (ui = ui[0]), new Ri(ui)
      }
      return Yi.plugin = function(ii, ui) {
        let Ui, ei = !1;

        function Wi() {
          console && console.warn && !ei && (ei = !0, console.warn(ii + ": postcss.plugin was deprecated. Migration guide:\nhttps://evilmartians.com/chronicles/postcss-8-plugin-migration"), {
            NODE_ENV: "production",
            PUBLIC_URL: "",
            WDS_SOCKET_HOST: void 0,
            WDS_SOCKET_PATH: void 0,
            WDS_SOCKET_PORT: void 0,
            FAST_REFRESH: !0,
            REACT_APP_DEV_URLS: "false"
          }.LANG && {
            NODE_ENV: "production",
            PUBLIC_URL: "",
            WDS_SOCKET_HOST: void 0,
            WDS_SOCKET_PATH: void 0,
            WDS_SOCKET_PORT: void 0,
            FAST_REFRESH: !0,
            REACT_APP_DEV_URLS: "false"
          }.LANG.startsWith("cn") && console.warn(ii + ": \u91cc\u9762 postcss.plugin \u88ab\u5f03\u7528. \u8fc1\u79fb\u6307\u5357:\nhttps://www.w3ctech.com/topic/2226"));
          let Ui = ui(...arguments);
          return Ui.postcssPlugin = ii, Ui.postcssVersion = (new Ri).version, Ui
        }
        return Object.defineProperty(Wi, "postcss", {
          get: () => (Ui || (Ui = Wi()), Ui)
        }), Wi.process = function(ii, ui, Ui) {
          return Yi([Wi(Ui)]).process(ii, ui)
        }, Wi
      }, Yi.stringify = Wi, Yi.parse = Di, Yi.fromJSON = mi, Yi.list = Zi, Yi.comment = ii => new Ii(ii), Yi.atRule = ii => new vi(ii), Yi.decl = ii => new ui(ii), Yi.rule = ii => new Xi(ii), Yi.root = ii => new Qi(ii), Yi.document = ii => new li(ii), Yi.CssSyntaxError = ii, Yi.Declaration = ui, Yi.Container = ei, Yi.Processor = Ri, Yi.Document = li, Yi.Comment = Ii, Yi.Warning = Gi, Yi.AtRule = vi, Yi.Result = Si, Yi.Input = Pi, Yi.Rule = Xi, Yi.Root = Qi, Yi.Node = zi, Ui.registerPostcss(Yi), tU = Yi, Yi.default = Yi, tU
    }());
    BU.stringify, BU.fromJSON, BU.plugin, BU.parse, BU.list, BU.document, BU.comment, BU.atRule, BU.rule, BU.decl, BU.root, BU.CssSyntaxError, BU.Declaration, BU.Container, BU.Processor, BU.Document, BU.Comment, BU.Warning, BU.AtRule, BU.Result, BU.Input, BU.Rule, BU.Root, BU.Node;
    const pU = {
      script: "noscript",
      altglyph: "altGlyph",
      altglyphdef: "altGlyphDef",
      altglyphitem: "altGlyphItem",
      animatecolor: "animateColor",
      animatemotion: "animateMotion",
      animatetransform: "animateTransform",
      clippath: "clipPath",
      feblend: "feBlend",
      fecolormatrix: "feColorMatrix",
      fecomponenttransfer: "feComponentTransfer",
      fecomposite: "feComposite",
      feconvolvematrix: "feConvolveMatrix",
      fediffuselighting: "feDiffuseLighting",
      fedisplacementmap: "feDisplacementMap",
      fedistantlight: "feDistantLight",
      fedropshadow: "feDropShadow",
      feflood: "feFlood",
      fefunca: "feFuncA",
      fefuncb: "feFuncB",
      fefuncg: "feFuncG",
      fefuncr: "feFuncR",
      fegaussianblur: "feGaussianBlur",
      feimage: "feImage",
      femerge: "feMerge",
      femergenode: "feMergeNode",
      femorphology: "feMorphology",
      feoffset: "feOffset",
      fepointlight: "fePointLight",
      fespecularlighting: "feSpecularLighting",
      fespotlight: "feSpotLight",
      fetile: "feTile",
      feturbulence: "feTurbulence",
      foreignobject: "foreignObject",
      glyphref: "glyphRef",
      lineargradient: "linearGradient",
      radialgradient: "radialGradient"
    };

    function LU(ii, ui) {
      const Ui = null == ui ? void 0 : ui.stylesWithHoverClass.get(ii);
      if (Ui) return Ui;
      let ei = ii;
      try {
        ei = BU([Pu, Du]).process(ii).css
      } catch (Ri) {
        console.warn("Failed to adapt css for replay", Ri)
      }
      return null == ui || ui.stylesWithHoverClass.set(ii, ei), ei
    }

    function CU() {
      return {
        stylesWithHoverClass: new Map
      }
    }
    const ie = "rrweb-snapshot.createSandboxedIframe() requires root to be connected to a document before creating a sandboxed iframe.",
      ue = new WeakSet;

    function Ue(ii) {
      if (ii.UNSAFE_allowUnprotectedRebuild) return;
      const ui = ii.doc.defaultView;
      if (ui && (!ue.has(ii.doc) || ! function(ii) {
          if (!ii || "IFRAME" !== ii.tagName) return !1;
          if (!("sandbox" in ii)) return !1;
          const ui = Array.from(ii.sandbox);
          return 1 === ui.length && "allow-same-origin" === ui[0]
        }(ui.frameElement))) throw new Error("rrweb-snapshot.rebuild() cannot rebuild into an unprotected browser document. Use rebuildIntoSandboxedIframe() or set UNSAFE_allowUnprotectedRebuild: true only when you accept the script-execution risk.")
    }

    function ee(ii, ui, Ui, ei) {
      const {
        doc: Ri,
        hackCss: Wi,
        cache: mi
      } = ei;
      ii.childNodes.length ? function(ii, ui, Ui, ei) {
        const Ri = [];
        for (const vi of ii.childNodes) vi.type === Gi.Text && Ri.push(vi);
        const Wi = ui.split("/* rr_split */");
        for (; Wi.length > 1 && Wi.length > Ri.length;) Wi.splice(-2, 2, Wi.slice(-2).join(""));
        let mi = "";
        Ui && (mi = LU(Wi.join(""), ei));
        let li = 0,
          Ii = -1;
        for (let Gi = 0; Gi < Ri.length && Gi !== Wi.length; Gi++) {
          const ii = Ri[Gi];
          let ui = Wi[Gi];
          const ei = Gi < Wi.length - 1 ? Wi[Gi + 1] : null;
          if (Ui && ei) {
            let ii = li,
              Ui = ei.length;
            Ui = Math.min(Ui, 30);
            let Ri = !1;
            for (; Ui > 2; Ui--) {
              const ui = ei.substring(0, Ui),
                Wi = mi.substring(li).indexOf(ui);
              if (Ri = -1 !== Wi, Ri) {
                ii += Wi;
                break
              }
            }
            Ri || (ii += ui.length), ui = mi.substring(li, ii), li = ii
          } else Ui && (ui = mi.substring(li)); - 1 !== Ii && (ui = ui.substring(Ii)), ei && (-1 !== Ii || ui.endsWith("0p") && ei.startsWith("x")) && (Ii = ei.indexOf("}"), -1 !== Ii && (Ii += 1, ui += ei.substring(0, Ii))), ii.textContent = ui
        }
      }(ii, Ui, Wi, mi) : (Wi && (Ui = LU(Ui, mi)), ui.appendChild(Ri.createTextNode(Ui)))
    }

    function Re(ii, ui) {
      var Ui;
      const {
        doc: ei,
        hackCss: Ri,
        cache: Wi
      } = ui;
      switch (ii.type) {
        case Gi.Document:
          return ei.implementation.createDocument(null, "", null);
        case Gi.DocumentType:
          return ei.implementation.createDocumentType(ii.name || "html", ii.publicId, ii.systemId);
        case Gi.Element: {
          const Ri = function(ii) {
            let ui = pU[ii.tagName] ? pU[ii.tagName] : ii.tagName;
            return "link" === ui && ii.attributes._cssText && (ui = "style"), ui
          }(ii);
          let Wi;
          ii.isSVG ? Wi = ei.createElementNS("http://www.w3.org/2000/svg", Ri) : (ii.isCustom && (null == (Ui = ei.defaultView) ? void 0 : Ui.customElements) && !ei.defaultView.customElements.get(ii.tagName) && ei.defaultView.customElements.define(ii.tagName, class extends ei.defaultView.HTMLElement {}), Wi = ei.createElement(Ri));
          const li = {};
          for (const Ui in ii.attributes) {
            if (!Object.prototype.hasOwnProperty.call(ii.attributes, Ui)) continue;
            let Gi = ii.attributes[Ui];
            if (("option" !== Ri || "selected" !== Ui || !1 !== Gi) && null !== Gi)
              if (!0 === Gi && (Gi = ""), Ui.startsWith("rr_")) li[Ui] = Gi;
              else {
                if ("string" !== typeof Gi);
                else {
                  if ("style" === Ri && "_cssText" === Ui) {
                    ee(ii, Wi, Gi, ui);
                    continue
                  }
                  if ("textarea" === Ri && "value" === Ui) {
                    Wi.appendChild(ei.createTextNode(Gi)), ii.childNodes = [];
                    continue
                  }
                }
                try {
                  if (ii.isSVG && "xlink:href" === Ui) Wi.setAttributeNS("http://www.w3.org/1999/xlink", Ui, Gi.toString());
                  else if ("onload" === Ui || "onclick" === Ui || "onmouse" === Ui.substring(0, 7)) Wi.setAttribute("_" + Ui, Gi.toString());
                  else {
                    if ("meta" === Ri && "Content-Security-Policy" === ii.attributes["http-equiv"] && "content" === Ui) {
                      Wi.setAttribute("csp-content", Gi.toString());
                      continue
                    }
                    "link" === Ri && ("preload" === ii.attributes.rel && "script" === ii.attributes.as || "modulepreload" === ii.attributes.rel) || "link" === Ri && "prefetch" === ii.attributes.rel && "string" === typeof ii.attributes.href && "js" === Hi(ii.attributes.href) || ("img" === Ri && ii.attributes.srcset && ii.attributes.rr_dataURL ? Wi.setAttribute("rrweb-original-srcset", ii.attributes.srcset) : Wi.setAttribute(Ui, Gi.toString()))
                  }
                } catch (mi) {}
              }
          }
          for (const ui in li) {
            const Ui = li[ui];
            if ("canvas" === Ri && "rr_dataURL" === ui) {
              const ii = ei.createElement("img");
              ii.onload = () => {
                const ui = Wi.getContext("2d");
                ui && ui.drawImage(ii, 0, 0, ii.width, ii.height)
              }, ii.src = Ui.toString(), Wi.RRNodeType && (Wi.rr_dataURL = Ui.toString())
            } else if ("img" === Ri && "rr_dataURL" === ui) {
              const ui = Wi;
              ui.currentSrc.startsWith("data:") || (ui.setAttribute("rrweb-original-src", ii.attributes.src), ui.src = Ui.toString())
            }
            if ("rr_width" === ui) Wi.style.setProperty("width", Ui.toString());
            else if ("rr_height" === ui) Wi.style.setProperty("height", Ui.toString());
            else if ("rr_mediaCurrentTime" === ui && "number" === typeof Ui) Wi.currentTime = Ui;
            else if ("rr_mediaState" === ui) switch (Ui) {
              case "played":
                Wi.play().catch((ii => console.warn("media playback error", ii)));
                break;
              case "paused":
                Wi.pause()
            } else "rr_mediaPlaybackRate" === ui && "number" === typeof Ui ? Wi.playbackRate = Ui : "rr_mediaMuted" === ui && "boolean" === typeof Ui ? Wi.muted = Ui : "rr_mediaLoop" === ui && "boolean" === typeof Ui ? Wi.loop = Ui : "rr_mediaVolume" === ui && "number" === typeof Ui ? Wi.volume = Ui : "rr_open_mode" === ui && Wi.setAttribute("rr_open_mode", Ui)
          }
          if (ii.isShadowHost)
            if (Wi.shadowRoot)
              for (; Wi.shadowRoot.firstChild;) Wi.shadowRoot.removeChild(Wi.shadowRoot.firstChild);
            else Wi.attachShadow({
              mode: "open"
            });
          return "input" !== Ri && "textarea" !== Ri || Wi.setAttribute("autocomplete", "off"), Wi
        }
        case Gi.Text:
          return ii.isStyle && Ri ? ei.createTextNode(LU(ii.textContent, Wi)) : ei.createTextNode(ii.textContent);
        case Gi.CDATA:
          return ei.createCDATASection(ii.textContent);
        case Gi.Comment:
          return ei.createComment(ii.textContent);
        default:
          return null
      }
    }

    function We(ii, ui) {
      const {
        doc: Ui,
        mirror: ei,
        skipChild: Ri = !1,
        hackCss: Wi = !0,
        afterAppend: mi,
        cache: li
      } = ui;
      if (ei.has(ii.id)) {
        const ui = ei.getNode(ii.id),
          Ui = ei.getMeta(ui);
        if (vi = ii, (Ii = Ui) && vi && Ii.type === vi.type && (Ii.type === Gi.Document ? Ii.compatMode === vi.compatMode : Ii.type === Gi.DocumentType ? Ii.name === vi.name && Ii.publicId === vi.publicId && Ii.systemId === vi.systemId : Ii.type === Gi.Comment || Ii.type === Gi.Text || Ii.type === Gi.CDATA ? Ii.textContent === vi.textContent : Ii.type === Gi.Element && Ii.tagName === vi.tagName && JSON.stringify(Ii.attributes) === JSON.stringify(vi.attributes) && Ii.isSVG === vi.isSVG && Ii.needBlock === vi.needBlock)) return ei.getNode(ii.id)
      }
      var Ii, vi;
      let Si = Re(ii, {
        doc: Ui,
        hackCss: Wi,
        cache: li
      });
      if (!Si) return null;
      if (ii.rootId && ei.getNode(ii.rootId) !== Ui && ei.replace(ii.rootId, Ui), ii.type === Gi.Document && (Ui.close(), Ui.open(), "BackCompat" === ii.compatMode && ii.childNodes && ii.childNodes[0].type !== Gi.DocumentType && (ii.childNodes[0].type === Gi.Element && "xmlns" in ii.childNodes[0].attributes && "http://www.w3.org/1999/xhtml" === ii.childNodes[0].attributes.xmlns ? Ui.write('<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "">') : Ui.write('<!DOCTYPE html PUBLIC "-//W3C//DTD HTML 4.0 Transitional//EN" "">')), Si = Ui), ei.add(Si, ii), (ii.type === Gi.Document || ii.type === Gi.Element) && !Ri)
        for (const Pi of ii.childNodes) {
          const ui = We(Pi, {
            doc: Ui,
            mirror: ei,
            skipChild: !1,
            hackCss: Wi,
            afterAppend: mi,
            cache: li
          });
          if (ui) {
            if (Pi.isShadow && si(Si) && Si.shadowRoot) Si.shadowRoot.appendChild(ui);
            else if (ii.type === Gi.Document && Pi.type == Gi.Element) {
              const ii = ui;
              let Ui = null;
              ii.childNodes.forEach((ii => {
                "BODY" === ii.nodeName && (Ui = ii)
              })), Ui ? (ii.removeChild(Ui), Si.appendChild(ui), ii.appendChild(Ui)) : Si.appendChild(ui)
            } else Si.appendChild(ui);
            mi && mi(ui, Pi.id)
          } else console.warn("Failed to rebuild", Pi)
        }
      return Si
    }

    function me(ii, ui) {
      Ue(ui);
      const {
        doc: Ui,
        onVisit: ei,
        hackCss: Ri = !0,
        afterAppend: Wi,
        cache: mi,
        mirror: li = new gi
      } = ui, Ii = We(ii, {
        doc: Ui,
        mirror: li,
        skipChild: !1,
        hackCss: Ri,
        afterAppend: Wi,
        cache: mi
      });
      return function(ii, ui) {
        for (const ei of ii.getIds()) ii.has(ei) && (Ui = ii.getNode(ei), ui(Ui));
        var Ui
      }(li, (ii => {
        ei && ei(ii),
          function(ii, ui) {
            const Ui = ui.getMeta(ii);
            if ((null == Ui ? void 0 : Ui.type) !== Gi.Element) return;
            const ei = ii;
            for (const Ri in Ui.attributes) {
              if (!Object.prototype.hasOwnProperty.call(Ui.attributes, Ri) || !Ri.startsWith("rr_")) continue;
              const ii = Ui.attributes[Ri];
              "rr_scrollLeft" === Ri && (ei.scrollLeft = ii), "rr_scrollTop" === Ri && (ei.scrollTop = ii)
            }
          }(ii, li)
      })), Ii
    }
    var le = Object.defineProperty,
      Ge = (ii, ui, Ui) => ((ii, ui, Ui) => ui in ii ? le(ii, ui, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: Ui
      }) : ii[ui] = Ui)(ii, "symbol" !== typeof ui ? ui + "" : ui, Ui),
      Ie = Object.defineProperty,
      ve = (ii, ui, Ui) => ((ii, ui, Ui) => ui in ii ? Ie(ii, ui, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: Ui
      }) : ii[ui] = Ui)(ii, "symbol" !== typeof ui ? ui + "" : ui, Ui);
    Date.now().toString();
    let Se = class {
      constructor() {
        ve(this, "idNodeMap", new Map), ve(this, "nodeMetaMap", new WeakMap)
      }
      getId(ii) {
        var ui;
        if (!ii) return -1;
        return (null == (ui = this.getMeta(ii)) ? void 0 : ui.id) ?? -1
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
        this.idNodeMap.delete(ui), ii.childNodes && ii.childNodes.forEach((ii => this.removeNodeFromMap(ii)))
      }
      has(ii) {
        return this.idNodeMap.has(ii)
      }
      hasNode(ii) {
        return this.nodeMetaMap.has(ii)
      }
      add(ii, ui) {
        const Ui = ui.id;
        this.idNodeMap.set(Ui, ii), this.nodeMetaMap.set(ii, ui)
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

    function Pe(ii) {
      return ii && ii.__esModule && Object.prototype.hasOwnProperty.call(ii, "default") ? ii.default : ii
    }

    function De(ii) {
      if (ii.__esModule) return ii;
      var ui = ii.default;
      if ("function" == typeof ui) {
        var Ui = function ii() {
          return this instanceof ii ? Reflect.construct(ui, arguments, this.constructor) : ui.apply(this, arguments)
        };
        Ui.prototype = ui.prototype
      } else Ui = {};
      return Object.defineProperty(Ui, "__esModule", {
        value: !0
      }), Object.keys(ii).forEach((function(ui) {
        var ei = Object.getOwnPropertyDescriptor(ii, ui);
        Object.defineProperty(Ui, ui, ei.get ? ei : {
          enumerable: !0,
          get: function() {
            return ii[ui]
          }
        })
      })), Ui
    }
    var Ze, Xe = {
      exports: {}
    };

    function Qe() {
      if (Ze) return Xe.exports;
      Ze = 1;
      var ii = String,
        ui = function() {
          return {
            isColorSupported: !1,
            reset: ii,
            bold: ii,
            dim: ii,
            italic: ii,
            underline: ii,
            inverse: ii,
            hidden: ii,
            strikethrough: ii,
            black: ii,
            red: ii,
            green: ii,
            yellow: ii,
            blue: ii,
            magenta: ii,
            cyan: ii,
            white: ii,
            gray: ii,
            bgBlack: ii,
            bgRed: ii,
            bgGreen: ii,
            bgYellow: ii,
            bgBlue: ii,
            bgMagenta: ii,
            bgCyan: ii,
            bgWhite: ii
          }
        };
      return Xe.exports = ui(), Xe.exports.createColors = ui, Xe.exports
    }
    const ze = De(Object.freeze(Object.defineProperty({
      __proto__: null,
      default: {}
    }, Symbol.toStringTag, {
      value: "Module"
    })));
    var Ye, de;

    function se() {
      if (de) return Ye;
      de = 1;
      let ii = Qe(),
        ui = ze;
      class Ui extends Error {
        constructor(ii, ui, ei, Ri, Wi, mi) {
          super(ii), this.name = "CssSyntaxError", this.reason = ii, Wi && (this.file = Wi), Ri && (this.source = Ri), mi && (this.plugin = mi), "undefined" !== typeof ui && "undefined" !== typeof ei && ("number" === typeof ui ? (this.line = ui, this.column = ei) : (this.line = ui.line, this.column = ui.column, this.endLine = ei.line, this.endColumn = ei.column)), this.setMessage(), Error.captureStackTrace && Error.captureStackTrace(this, Ui)
        }
        setMessage() {
          this.message = this.plugin ? this.plugin + ": " : "", this.message += this.file ? this.file : "<css input>", "undefined" !== typeof this.line && (this.message += ":" + this.line + ":" + this.column), this.message += ": " + this.reason
        }
        showSourceCode(Ui) {
          if (!this.source) return "";
          let ei = this.source;
          null == Ui && (Ui = ii.isColorSupported), ui && Ui && (ei = ui(ei));
          let Ri, Wi, mi = ei.split(/\r?\n/),
            li = Math.max(this.line - 3, 0),
            Gi = Math.min(this.line + 2, mi.length),
            Ii = String(Gi).length;
          if (Ui) {
            let {
              bold: ui,
              gray: Ui,
              red: ei
            } = ii.createColors(!0);
            Ri = ii => ui(ei(ii)), Wi = ii => Ui(ii)
          } else Ri = Wi = ii => ii;
          return mi.slice(li, Gi).map(((ii, ui) => {
            let Ui = li + 1 + ui,
              ei = " " + (" " + Ui).slice(-Ii) + " | ";
            if (Ui === this.line) {
              let ui = Wi(ei.replace(/\d/g, " ")) + ii.slice(0, this.column - 1).replace(/[^\t]/g, " ");
              return Ri(">") + Wi(ei) + ii + "\n " + ui + Ri("^")
            }
            return " " + Wi(ei) + ii
          })).join("\n")
        }
        toString() {
          let ii = this.showSourceCode();
          return ii && (ii = "\n\n" + ii + "\n"), this.name + ": " + this.message + ii
        }
      }
      return Ye = Ui, Ui.default = Ui, Ye
    }
    var Oe, te, Te, qe, he, ge, re, ke, je, ne, Ve, He, Ee, fe, Ne, ye, Ke, ce, oe, Fe, xe, ae, Ae, Me, be, Je, we, Be, pe, Le, Ce, iR, uR, UR, eR, RR, WR, mR, lR, GR, IR, vR, SR, PR, DR, ZR, XR, QR, zR, YR, dR, sR, OR, tR = {};

    function TR() {
      return Oe || (Oe = 1, tR.isClean = Symbol("isClean"), tR.my = Symbol("my")), tR
    }

    function qR() {
      if (Te) return te;
      Te = 1;
      const ii = {
        after: "\n",
        beforeClose: "\n",
        beforeComment: "\n",
        beforeDecl: "\n",
        beforeOpen: " ",
        beforeRule: "\n",
        colon: ": ",
        commentLeft: " ",
        commentRight: " ",
        emptyBody: "",
        indent: "    ",
        semicolon: !1
      };
      class ui {
        constructor(ii) {
          this.builder = ii
        }
        atrule(ii, ui) {
          let Ui = "@" + ii.name,
            ei = ii.params ? this.rawValue(ii, "params") : "";
          if ("undefined" !== typeof ii.raws.afterName ? Ui += ii.raws.afterName : ei && (Ui += " "), ii.nodes) this.block(ii, Ui + ei);
          else {
            let Ri = (ii.raws.between || "") + (ui ? ";" : "");
            this.builder(Ui + ei + Ri, ii)
          }
        }
        beforeAfter(ii, ui) {
          let Ui;
          Ui = "decl" === ii.type ? this.raw(ii, null, "beforeDecl") : "comment" === ii.type ? this.raw(ii, null, "beforeComment") : "before" === ui ? this.raw(ii, null, "beforeRule") : this.raw(ii, null, "beforeClose");
          let ei = ii.parent,
            Ri = 0;
          for (; ei && "root" !== ei.type;) Ri += 1, ei = ei.parent;
          if (Ui.includes("\n")) {
            let ui = this.raw(ii, null, "indent");
            if (ui.length)
              for (let ii = 0; ii < Ri; ii++) Ui += ui
          }
          return Ui
        }
        block(ii, ui) {
          let Ui, ei = this.raw(ii, "between", "beforeOpen");
          this.builder(ui + ei + "{", ii, "start"), ii.nodes && ii.nodes.length ? (this.body(ii), Ui = this.raw(ii, "after")) : Ui = this.raw(ii, "after", "emptyBody"), Ui && this.builder(Ui), this.builder("}", ii, "end")
        }
        body(ii) {
          let ui = ii.nodes.length - 1;
          for (; ui > 0 && "comment" === ii.nodes[ui].type;) ui -= 1;
          let Ui = this.raw(ii, "semicolon");
          for (let ei = 0; ei < ii.nodes.length; ei++) {
            let Ri = ii.nodes[ei],
              Wi = this.raw(Ri, "before");
            Wi && this.builder(Wi), this.stringify(Ri, ui !== ei || Ui)
          }
        }
        comment(ii) {
          let ui = this.raw(ii, "left", "commentLeft"),
            Ui = this.raw(ii, "right", "commentRight");
          this.builder("/*" + ui + ii.text + Ui + "*/", ii)
        }
        decl(ii, ui) {
          let Ui = this.raw(ii, "between", "colon"),
            ei = ii.prop + Ui + this.rawValue(ii, "value");
          ii.important && (ei += ii.raws.important || " !important"), ui && (ei += ";"), this.builder(ei, ii)
        }
        document(ii) {
          this.body(ii)
        }
        raw(ui, Ui, ei) {
          let Ri;
          if (ei || (ei = Ui), Ui && (Ri = ui.raws[Ui], "undefined" !== typeof Ri)) return Ri;
          let Wi = ui.parent;
          if ("before" === ei) {
            if (!Wi || "root" === Wi.type && Wi.first === ui) return "";
            if (Wi && "document" === Wi.type) return ""
          }
          if (!Wi) return ii[ei];
          let mi = ui.root();
          if (mi.rawCache || (mi.rawCache = {}), "undefined" !== typeof mi.rawCache[ei]) return mi.rawCache[ei];
          if ("before" === ei || "after" === ei) return this.beforeAfter(ui, ei);
          {
            let ii = "raw" + ((li = ei)[0].toUpperCase() + li.slice(1));
            this[ii] ? Ri = this[ii](mi, ui) : mi.walk((ii => {
              if (Ri = ii.raws[Ui], "undefined" !== typeof Ri) return !1
            }))
          }
          var li;
          return "undefined" === typeof Ri && (Ri = ii[ei]), mi.rawCache[ei] = Ri, Ri
        }
        rawBeforeClose(ii) {
          let ui;
          return ii.walk((ii => {
            if (ii.nodes && ii.nodes.length > 0 && "undefined" !== typeof ii.raws.after) return ui = ii.raws.after, ui.includes("\n") && (ui = ui.replace(/[^\n]+$/, "")), !1
          })), ui && (ui = ui.replace(/\S/g, "")), ui
        }
        rawBeforeComment(ii, ui) {
          let Ui;
          return ii.walkComments((ii => {
            if ("undefined" !== typeof ii.raws.before) return Ui = ii.raws.before, Ui.includes("\n") && (Ui = Ui.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof Ui ? Ui = this.raw(ui, null, "beforeDecl") : Ui && (Ui = Ui.replace(/\S/g, "")), Ui
        }
        rawBeforeDecl(ii, ui) {
          let Ui;
          return ii.walkDecls((ii => {
            if ("undefined" !== typeof ii.raws.before) return Ui = ii.raws.before, Ui.includes("\n") && (Ui = Ui.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof Ui ? Ui = this.raw(ui, null, "beforeRule") : Ui && (Ui = Ui.replace(/\S/g, "")), Ui
        }
        rawBeforeOpen(ii) {
          let ui;
          return ii.walk((ii => {
            if ("decl" !== ii.type && (ui = ii.raws.between, "undefined" !== typeof ui)) return !1
          })), ui
        }
        rawBeforeRule(ii) {
          let ui;
          return ii.walk((Ui => {
            if (Ui.nodes && (Ui.parent !== ii || ii.first !== Ui) && "undefined" !== typeof Ui.raws.before) return ui = Ui.raws.before, ui.includes("\n") && (ui = ui.replace(/[^\n]+$/, "")), !1
          })), ui && (ui = ui.replace(/\S/g, "")), ui
        }
        rawColon(ii) {
          let ui;
          return ii.walkDecls((ii => {
            if ("undefined" !== typeof ii.raws.between) return ui = ii.raws.between.replace(/[^\s:]/g, ""), !1
          })), ui
        }
        rawEmptyBody(ii) {
          let ui;
          return ii.walk((ii => {
            if (ii.nodes && 0 === ii.nodes.length && (ui = ii.raws.after, "undefined" !== typeof ui)) return !1
          })), ui
        }
        rawIndent(ii) {
          if (ii.raws.indent) return ii.raws.indent;
          let ui;
          return ii.walk((Ui => {
            let ei = Ui.parent;
            if (ei && ei !== ii && ei.parent && ei.parent === ii && "undefined" !== typeof Ui.raws.before) {
              let ii = Ui.raws.before.split("\n");
              return ui = ii[ii.length - 1], ui = ui.replace(/\S/g, ""), !1
            }
          })), ui
        }
        rawSemicolon(ii) {
          let ui;
          return ii.walk((ii => {
            if (ii.nodes && ii.nodes.length && "decl" === ii.last.type && (ui = ii.raws.semicolon, "undefined" !== typeof ui)) return !1
          })), ui
        }
        rawValue(ii, ui) {
          let Ui = ii[ui],
            ei = ii.raws[ui];
          return ei && ei.value === Ui ? ei.raw : Ui
        }
        root(ii) {
          this.body(ii), ii.raws.after && this.builder(ii.raws.after)
        }
        rule(ii) {
          this.block(ii, this.rawValue(ii, "selector")), ii.raws.ownSemicolon && this.builder(ii.raws.ownSemicolon, ii, "end")
        }
        stringify(ii, ui) {
          if (!this[ii.type]) throw new Error("Unknown AST node type " + ii.type + ". Maybe you need to change PostCSS stringifier.");
          this[ii.type](ii, ui)
        }
      }
      return te = ui, ui.default = ui, te
    }

    function hR() {
      if (he) return qe;
      he = 1;
      let ii = qR();

      function ui(ui, Ui) {
        new ii(Ui).stringify(ui)
      }
      return qe = ui, ui.default = ui, qe
    }

    function gR() {
      if (re) return ge;
      re = 1;
      let {
        isClean: ii,
        my: ui
      } = TR(), Ui = se(), ei = qR(), Ri = hR();

      function Wi(ii, ui) {
        let Ui = new ii.constructor;
        for (let ei in ii) {
          if (!Object.prototype.hasOwnProperty.call(ii, ei)) continue;
          if ("proxyCache" === ei) continue;
          let Ri = ii[ei],
            mi = typeof Ri;
          "parent" === ei && "object" === mi ? ui && (Ui[ei] = ui) : "source" === ei ? Ui[ei] = Ri : Array.isArray(Ri) ? Ui[ei] = Ri.map((ii => Wi(ii, Ui))) : ("object" === mi && null !== Ri && (Ri = Wi(Ri)), Ui[ei] = Ri)
        }
        return Ui
      }
      class mi {
        constructor() {
          let Ui = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          this.raws = {}, this[ii] = !1, this[ui] = !0;
          for (let ii in Ui)
            if ("nodes" === ii) {
              this.nodes = [];
              for (let ui of Ui[ii]) "function" === typeof ui.clone ? this.append(ui.clone()) : this.append(ui)
            } else this[ii] = Ui[ii]
        }
        addToError(ii) {
          if (ii.postcssNode = this, ii.stack && this.source && /\n\s{4}at /.test(ii.stack)) {
            let ui = this.source;
            ii.stack = ii.stack.replace(/\n\s{4}at /, `$&${ui.input.from}:${ui.start.line}:${ui.start.column}$&`)
          }
          return ii
        }
        after(ii) {
          return this.parent.insertAfter(this, ii), this
        }
        assign() {
          let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          for (let ui in ii) this[ui] = ii[ui];
          return this
        }
        before(ii) {
          return this.parent.insertBefore(this, ii), this
        }
        cleanRaws(ii) {
          delete this.raws.before, delete this.raws.after, ii || delete this.raws.between
        }
        clone() {
          let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            ui = Wi(this);
          for (let Ui in ii) ui[Ui] = ii[Ui];
          return ui
        }
        cloneAfter() {
          let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            ui = this.clone(ii);
          return this.parent.insertAfter(this, ui), ui
        }
        cloneBefore() {
          let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            ui = this.clone(ii);
          return this.parent.insertBefore(this, ui), ui
        }
        error(ii) {
          let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.source) {
            let {
              end: Ui,
              start: ei
            } = this.rangeBy(ui);
            return this.source.input.error(ii, {
              column: ei.column,
              line: ei.line
            }, {
              column: Ui.column,
              line: Ui.line
            }, ui)
          }
          return new Ui(ii)
        }
        getProxyProcessor() {
          return {
            get: (ii, ui) => "proxyOf" === ui ? ii : "root" === ui ? () => ii.root().toProxy() : ii[ui],
            set: (ii, ui, Ui) => (ii[ui] === Ui || (ii[ui] = Ui, "prop" !== ui && "value" !== ui && "name" !== ui && "params" !== ui && "important" !== ui && "text" !== ui || ii.markDirty()), !0)
          }
        }
        markDirty() {
          if (this[ii]) {
            this[ii] = !1;
            let ui = this;
            for (; ui = ui.parent;) ui[ii] = !1
          }
        }
        next() {
          if (!this.parent) return;
          let ii = this.parent.index(this);
          return this.parent.nodes[ii + 1]
        }
        positionBy(ii, ui) {
          let Ui = this.source.start;
          if (ii.index) Ui = this.positionInside(ii.index, ui);
          else if (ii.word) {
            let ei = (ui = this.toString()).indexOf(ii.word); - 1 !== ei && (Ui = this.positionInside(ei, ui))
          }
          return Ui
        }
        positionInside(ii, ui) {
          let Ui = ui || this.toString(),
            ei = this.source.start.column,
            Ri = this.source.start.line;
          for (let Wi = 0; Wi < ii; Wi++) "\n" === Ui[Wi] ? (ei = 1, Ri += 1) : ei += 1;
          return {
            column: ei,
            line: Ri
          }
        }
        prev() {
          if (!this.parent) return;
          let ii = this.parent.index(this);
          return this.parent.nodes[ii - 1]
        }
        rangeBy(ii) {
          let ui = {
              column: this.source.start.column,
              line: this.source.start.line
            },
            Ui = this.source.end ? {
              column: this.source.end.column + 1,
              line: this.source.end.line
            } : {
              column: ui.column + 1,
              line: ui.line
            };
          if (ii.word) {
            let ei = this.toString(),
              Ri = ei.indexOf(ii.word); - 1 !== Ri && (ui = this.positionInside(Ri, ei), Ui = this.positionInside(Ri + ii.word.length, ei))
          } else ii.start ? ui = {
            column: ii.start.column,
            line: ii.start.line
          } : ii.index && (ui = this.positionInside(ii.index)), ii.end ? Ui = {
            column: ii.end.column,
            line: ii.end.line
          } : "number" === typeof ii.endIndex ? Ui = this.positionInside(ii.endIndex) : ii.index && (Ui = this.positionInside(ii.index + 1));
          return (Ui.line < ui.line || Ui.line === ui.line && Ui.column <= ui.column) && (Ui = {
            column: ui.column + 1,
            line: ui.line
          }), {
            end: Ui,
            start: ui
          }
        }
        raw(ii, ui) {
          return (new ei).raw(this, ii, ui)
        }
        remove() {
          return this.parent && this.parent.removeChild(this), this.parent = void 0, this
        }
        replaceWith() {
          if (this.parent) {
            let ei = this,
              Ri = !1;
            for (var ii = arguments.length, ui = new Array(ii), Ui = 0; Ui < ii; Ui++) ui[Ui] = arguments[Ui];
            for (let ii of ui) ii === this ? Ri = !0 : Ri ? (this.parent.insertAfter(ei, ii), ei = ii) : this.parent.insertBefore(ei, ii);
            Ri || this.remove()
          }
          return this
        }
        root() {
          let ii = this;
          for (; ii.parent && "document" !== ii.parent.type;) ii = ii.parent;
          return ii
        }
        toJSON(ii, ui) {
          let Ui = {},
            ei = null == ui;
          ui = ui || new Map;
          let Ri = 0;
          for (let Wi in this) {
            if (!Object.prototype.hasOwnProperty.call(this, Wi)) continue;
            if ("parent" === Wi || "proxyCache" === Wi) continue;
            let ii = this[Wi];
            if (Array.isArray(ii)) Ui[Wi] = ii.map((ii => "object" === typeof ii && ii.toJSON ? ii.toJSON(null, ui) : ii));
            else if ("object" === typeof ii && ii.toJSON) Ui[Wi] = ii.toJSON(null, ui);
            else if ("source" === Wi) {
              let ei = ui.get(ii.input);
              null == ei && (ei = Ri, ui.set(ii.input, Ri), Ri++), Ui[Wi] = {
                end: ii.end,
                inputId: ei,
                start: ii.start
              }
            } else Ui[Wi] = ii
          }
          return ei && (Ui.inputs = [...ui.keys()].map((ii => ii.toJSON()))), Ui
        }
        toProxy() {
          return this.proxyCache || (this.proxyCache = new Proxy(this, this.getProxyProcessor())), this.proxyCache
        }
        toString() {
          let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ri;
          ii.stringify && (ii = ii.stringify);
          let ui = "";
          return ii(this, (ii => {
            ui += ii
          })), ui
        }
        warn(ii, ui, Ui) {
          let ei = {
            node: this
          };
          for (let Ri in Ui) ei[Ri] = Ui[Ri];
          return ii.warn(ui, ei)
        }
        get proxyOf() {
          return this
        }
      }
      return ge = mi, mi.default = mi, ge
    }

    function rR() {
      if (je) return ke;
      je = 1;
      let ii = gR();
      class ui extends ii {
        constructor(ii) {
          ii && "undefined" !== typeof ii.value && "string" !== typeof ii.value && (ii = {
            ...ii,
            value: String(ii.value)
          }), super(ii), this.type = "decl"
        }
        get variable() {
          return this.prop.startsWith("--") || "$" === this.prop[0]
        }
      }
      return ke = ui, ui.default = ui, ke
    }

    function kR() {
      if (Ve) return ne;
      Ve = 1;
      return ne = {
        nanoid: function() {
          let ii = "",
            ui = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 21;
          for (; ui--;) ii += "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict" [64 * Math.random() | 0];
          return ii
        },
        customAlphabet: function(ii) {
          let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 21;
          return function() {
            let Ui = "",
              ei = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ui;
            for (; ei--;) Ui += ii[Math.random() * ii.length | 0];
            return Ui
          }
        }
      }, ne
    }

    function jR() {
      if (Ee) return He;
      Ee = 1;
      let {
        SourceMapConsumer: ii,
        SourceMapGenerator: ui
      } = ze, {
        existsSync: Ui,
        readFileSync: ei
      } = ze, {
        dirname: Ri,
        join: Wi
      } = ze;
      class mi {
        constructor(ii, ui) {
          if (!1 === ui.map) return;
          this.loadAnnotation(ii), this.inline = this.startWith(this.annotation, "data:");
          let Ui = ui.map ? ui.map.prev : void 0,
            ei = this.loadMap(ui.from, Ui);
          !this.mapFile && ui.from && (this.mapFile = ui.from), this.mapFile && (this.root = Ri(this.mapFile)), ei && (this.text = ei)
        }
        consumer() {
          return this.consumerCache || (this.consumerCache = new ii(this.text)), this.consumerCache
        }
        decodeInline(ii) {
          if (/^data:application\/json;charset=utf-?8,/.test(ii) || /^data:application\/json,/.test(ii)) return decodeURIComponent(ii.substr(RegExp.lastMatch.length));
          if (/^data:application\/json;charset=utf-?8;base64,/.test(ii) || /^data:application\/json;base64,/.test(ii)) return ui = ii.substr(RegExp.lastMatch.length), Buffer ? Buffer.from(ui, "base64").toString() : window.atob(ui);
          var ui;
          let Ui = ii.match(/data:application\/json;([^,]+),/)[1];
          throw new Error("Unsupported source map encoding " + Ui)
        }
        getAnnotationURL(ii) {
          return ii.replace(/^\/\*\s*# sourceMappingURL=/, "").trim()
        }
        isMap(ii) {
          return "object" === typeof ii && ("string" === typeof ii.mappings || "string" === typeof ii._mappings || Array.isArray(ii.sections))
        }
        loadAnnotation(ii) {
          let ui = ii.match(/\/\*\s*# sourceMappingURL=/gm);
          if (!ui) return;
          let Ui = ii.lastIndexOf(ui.pop()),
            ei = ii.indexOf("*/", Ui);
          Ui > -1 && ei > -1 && (this.annotation = this.getAnnotationURL(ii.substring(Ui, ei)))
        }
        loadFile(ii) {
          if (this.root = Ri(ii), Ui(ii)) return this.mapFile = ii, ei(ii, "utf-8").toString().trim()
        }
        loadMap(Ui, ei) {
          if (!1 === ei) return !1;
          if (ei) {
            if ("string" === typeof ei) return ei;
            if ("function" !== typeof ei) {
              if (ei instanceof ii) return ui.fromSourceMap(ei).toString();
              if (ei instanceof ui) return ei.toString();
              if (this.isMap(ei)) return JSON.stringify(ei);
              throw new Error("Unsupported previous source map format: " + ei.toString())
            } {
              let ii = ei(Ui);
              if (ii) {
                let ui = this.loadFile(ii);
                if (!ui) throw new Error("Unable to load previous source map: " + ii.toString());
                return ui
              }
            }
          } else {
            if (this.inline) return this.decodeInline(this.annotation);
            if (this.annotation) {
              let ii = this.annotation;
              return Ui && (ii = Wi(Ri(Ui), ii)), this.loadFile(ii)
            }
          }
        }
        startWith(ii, ui) {
          return !!ii && ii.substr(0, ui.length) === ui
        }
        withContent() {
          return !!(this.consumer().sourcesContent && this.consumer().sourcesContent.length > 0)
        }
      }
      return He = mi, mi.default = mi, He
    }

    function nR() {
      if (Ne) return fe;
      Ne = 1;
      let {
        SourceMapConsumer: ii,
        SourceMapGenerator: ui
      } = ze, {
        fileURLToPath: Ui,
        pathToFileURL: ei
      } = ze, {
        isAbsolute: Ri,
        resolve: Wi
      } = ze, {
        nanoid: mi
      } = kR(), li = ze, Gi = se(), Ii = jR(), vi = Symbol("fromOffsetCache"), Si = Boolean(ii && ui), Pi = Boolean(Wi && Ri);
      class Di {
        constructor(ii) {
          let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (null === ii || "undefined" === typeof ii || "object" === typeof ii && !ii.toString) throw new Error(`PostCSS received ${ii} instead of CSS string`);
          if (this.css = ii.toString(), "\ufeff" === this.css[0] || "\ufffe" === this.css[0] ? (this.hasBOM = !0, this.css = this.css.slice(1)) : this.hasBOM = !1, ui.from && (!Pi || /^\w+:\/\//.test(ui.from) || Ri(ui.from) ? this.file = ui.from : this.file = Wi(ui.from)), Pi && Si) {
            let ii = new Ii(this.css, ui);
            if (ii.text) {
              this.map = ii;
              let ui = ii.consumer().file;
              !this.file && ui && (this.file = this.mapResolve(ui))
            }
          }
          this.file || (this.id = "<input css " + mi(6) + ">"), this.map && (this.map.file = this.from)
        }
        error(ii, ui, Ui) {
          let Ri, Wi, mi, li = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
          if (ui && "object" === typeof ui) {
            let ii = ui,
              ei = Ui;
            if ("number" === typeof ii.offset) {
              let ei = this.fromOffset(ii.offset);
              ui = ei.line, Ui = ei.col
            } else ui = ii.line, Ui = ii.column;
            if ("number" === typeof ei.offset) {
              let ii = this.fromOffset(ei.offset);
              Wi = ii.line, mi = ii.col
            } else Wi = ei.line, mi = ei.column
          } else if (!Ui) {
            let ii = this.fromOffset(ui);
            ui = ii.line, Ui = ii.col
          }
          let Ii = this.origin(ui, Ui, Wi, mi);
          return Ri = Ii ? new Gi(ii, void 0 === Ii.endLine ? Ii.line : {
            column: Ii.column,
            line: Ii.line
          }, void 0 === Ii.endLine ? Ii.column : {
            column: Ii.endColumn,
            line: Ii.endLine
          }, Ii.source, Ii.file, li.plugin) : new Gi(ii, void 0 === Wi ? ui : {
            column: Ui,
            line: ui
          }, void 0 === Wi ? Ui : {
            column: mi,
            line: Wi
          }, this.css, this.file, li.plugin), Ri.input = {
            column: Ui,
            endColumn: mi,
            endLine: Wi,
            line: ui,
            source: this.css
          }, this.file && (ei && (Ri.input.url = ei(this.file).toString()), Ri.input.file = this.file), Ri
        }
        fromOffset(ii) {
          let ui, Ui;
          if (this[vi]) Ui = this[vi];
          else {
            let ii = this.css.split("\n");
            Ui = new Array(ii.length);
            let ui = 0;
            for (let ei = 0, Ri = ii.length; ei < Ri; ei++) Ui[ei] = ui, ui += ii[ei].length + 1;
            this[vi] = Ui
          }
          ui = Ui[Ui.length - 1];
          let ei = 0;
          if (ii >= ui) ei = Ui.length - 1;
          else {
            let ui, Ri = Ui.length - 2;
            for (; ei < Ri;)
              if (ui = ei + (Ri - ei >> 1), ii < Ui[ui]) Ri = ui - 1;
              else {
                if (!(ii >= Ui[ui + 1])) {
                  ei = ui;
                  break
                }
                ei = ui + 1
              }
          }
          return {
            col: ii - Ui[ei] + 1,
            line: ei + 1
          }
        }
        mapResolve(ii) {
          return /^\w+:\/\//.test(ii) ? ii : Wi(this.map.consumer().sourceRoot || this.map.root || ".", ii)
        }
        origin(ii, ui, Wi, mi) {
          if (!this.map) return !1;
          let li, Gi, Ii = this.map.consumer(),
            vi = Ii.originalPositionFor({
              column: ui,
              line: ii
            });
          if (!vi.source) return !1;
          "number" === typeof Wi && (li = Ii.originalPositionFor({
            column: mi,
            line: Wi
          })), Gi = Ri(vi.source) ? ei(vi.source) : new URL(vi.source, this.map.consumer().sourceRoot || ei(this.map.mapFile));
          let Si = {
            column: vi.column,
            endColumn: li && li.column,
            endLine: li && li.line,
            line: vi.line,
            url: Gi.toString()
          };
          if ("file:" === Gi.protocol) {
            if (!Ui) throw new Error("file: protocol is not available in this PostCSS build");
            Si.file = Ui(Gi)
          }
          let Pi = Ii.sourceContentFor(vi.source);
          return Pi && (Si.source = Pi), Si
        }
        toJSON() {
          let ii = {};
          for (let ui of ["hasBOM", "css", "file", "id"]) null != this[ui] && (ii[ui] = this[ui]);
          return this.map && (ii.map = {
            ...this.map
          }, ii.map.consumerCache && (ii.map.consumerCache = void 0)), ii
        }
        get from() {
          return this.file || this.id
        }
      }
      return fe = Di, Di.default = Di, li && li.registerInput && li.registerInput(Di), fe
    }

    function VR() {
      if (Ke) return ye;
      Ke = 1;
      let {
        SourceMapConsumer: ii,
        SourceMapGenerator: ui
      } = ze, {
        dirname: Ui,
        relative: ei,
        resolve: Ri,
        sep: Wi
      } = ze, {
        pathToFileURL: mi
      } = ze, li = nR(), Gi = Boolean(ii && ui), Ii = Boolean(Ui && Ri && ei && Wi);
      return ye = class {
        constructor(ii, ui, Ui, ei) {
          this.stringify = ii, this.mapOpts = Ui.map || {}, this.root = ui, this.opts = Ui, this.css = ei, this.originalCSS = ei, this.usesFileUrls = !this.mapOpts.from && this.mapOpts.absolute, this.memoizedFileURLs = new Map, this.memoizedPaths = new Map, this.memoizedURLs = new Map
        }
        addAnnotation() {
          let ii;
          ii = this.isInline() ? "data:application/json;base64," + this.toBase64(this.map.toString()) : "string" === typeof this.mapOpts.annotation ? this.mapOpts.annotation : "function" === typeof this.mapOpts.annotation ? this.mapOpts.annotation(this.opts.to, this.root) : this.outputFile() + ".map";
          let ui = "\n";
          this.css.includes("\r\n") && (ui = "\r\n"), this.css += ui + "/*# sourceMappingURL=" + ii + " */"
        }
        applyPrevMaps() {
          for (let ui of this.previous()) {
            let ei, Ri = this.toUrl(this.path(ui.file)),
              Wi = ui.root || Ui(ui.file);
            !1 === this.mapOpts.sourcesContent ? (ei = new ii(ui.text), ei.sourcesContent && (ei.sourcesContent = null)) : ei = ui.consumer(), this.map.applySourceMap(ei, Ri, this.toUrl(this.path(Wi)))
          }
        }
        clearAnnotation() {
          if (!1 !== this.mapOpts.annotation)
            if (this.root) {
              let ii;
              for (let ui = this.root.nodes.length - 1; ui >= 0; ui--) ii = this.root.nodes[ui], "comment" === ii.type && 0 === ii.text.indexOf("# sourceMappingURL=") && this.root.removeChild(ui)
            } else this.css && (this.css = this.css.replace(/\n*?\/\*#[\S\s]*?\*\/$/gm, ""))
        }
        generate() {
          if (this.clearAnnotation(), Ii && Gi && this.isMap()) return this.generateMap();
          {
            let ii = "";
            return this.stringify(this.root, (ui => {
              ii += ui
            })), [ii]
          }
        }
        generateMap() {
          if (this.root) this.generateString();
          else if (1 === this.previous().length) {
            let ii = this.previous()[0].consumer();
            ii.file = this.outputFile(), this.map = ui.fromSourceMap(ii, {
              ignoreInvalidMapping: !0
            })
          } else this.map = new ui({
            file: this.outputFile(),
            ignoreInvalidMapping: !0
          }), this.map.addMapping({
            generated: {
              column: 0,
              line: 1
            },
            original: {
              column: 0,
              line: 1
            },
            source: this.opts.from ? this.toUrl(this.path(this.opts.from)) : "<no source>"
          });
          return this.isSourcesContent() && this.setSourcesContent(), this.root && this.previous().length > 0 && this.applyPrevMaps(), this.isAnnotation() && this.addAnnotation(), this.isInline() ? [this.css] : [this.css, this.map]
        }
        generateString() {
          this.css = "", this.map = new ui({
            file: this.outputFile(),
            ignoreInvalidMapping: !0
          });
          let ii, Ui, ei = 1,
            Ri = 1,
            Wi = "<no source>",
            mi = {
              generated: {
                column: 0,
                line: 0
              },
              original: {
                column: 0,
                line: 0
              },
              source: ""
            };
          this.stringify(this.root, ((ui, li, Gi) => {
            if (this.css += ui, li && "end" !== Gi && (mi.generated.line = ei, mi.generated.column = Ri - 1, li.source && li.source.start ? (mi.source = this.sourcePath(li), mi.original.line = li.source.start.line, mi.original.column = li.source.start.column - 1, this.map.addMapping(mi)) : (mi.source = Wi, mi.original.line = 1, mi.original.column = 0, this.map.addMapping(mi))), ii = ui.match(/\n/g), ii ? (ei += ii.length, Ui = ui.lastIndexOf("\n"), Ri = ui.length - Ui) : Ri += ui.length, li && "start" !== Gi) {
              let ii = li.parent || {
                raws: {}
              };
              ("decl" === li.type || "atrule" === li.type && !li.nodes) && li === ii.last && !ii.raws.semicolon || (li.source && li.source.end ? (mi.source = this.sourcePath(li), mi.original.line = li.source.end.line, mi.original.column = li.source.end.column - 1, mi.generated.line = ei, mi.generated.column = Ri - 2, this.map.addMapping(mi)) : (mi.source = Wi, mi.original.line = 1, mi.original.column = 0, mi.generated.line = ei, mi.generated.column = Ri - 1, this.map.addMapping(mi)))
            }
          }))
        }
        isAnnotation() {
          return !!this.isInline() || ("undefined" !== typeof this.mapOpts.annotation ? this.mapOpts.annotation : !this.previous().length || this.previous().some((ii => ii.annotation)))
        }
        isInline() {
          if ("undefined" !== typeof this.mapOpts.inline) return this.mapOpts.inline;
          let ii = this.mapOpts.annotation;
          return ("undefined" === typeof ii || !0 === ii) && (!this.previous().length || this.previous().some((ii => ii.inline)))
        }
        isMap() {
          return "undefined" !== typeof this.opts.map ? !!this.opts.map : this.previous().length > 0
        }
        isSourcesContent() {
          return "undefined" !== typeof this.mapOpts.sourcesContent ? this.mapOpts.sourcesContent : !this.previous().length || this.previous().some((ii => ii.withContent()))
        }
        outputFile() {
          return this.opts.to ? this.path(this.opts.to) : this.opts.from ? this.path(this.opts.from) : "to.css"
        }
        path(ii) {
          if (this.mapOpts.absolute) return ii;
          if (60 === ii.charCodeAt(0)) return ii;
          if (/^\w+:\/\//.test(ii)) return ii;
          let ui = this.memoizedPaths.get(ii);
          if (ui) return ui;
          let Wi = this.opts.to ? Ui(this.opts.to) : ".";
          "string" === typeof this.mapOpts.annotation && (Wi = Ui(Ri(Wi, this.mapOpts.annotation)));
          let mi = ei(Wi, ii);
          return this.memoizedPaths.set(ii, mi), mi
        }
        previous() {
          if (!this.previousMaps)
            if (this.previousMaps = [], this.root) this.root.walk((ii => {
              if (ii.source && ii.source.input.map) {
                let ui = ii.source.input.map;
                this.previousMaps.includes(ui) || this.previousMaps.push(ui)
              }
            }));
            else {
              let ii = new li(this.originalCSS, this.opts);
              ii.map && this.previousMaps.push(ii.map)
            } return this.previousMaps
        }
        setSourcesContent() {
          let ii = {};
          if (this.root) this.root.walk((ui => {
            if (ui.source) {
              let Ui = ui.source.input.from;
              if (Ui && !ii[Ui]) {
                ii[Ui] = !0;
                let ei = this.usesFileUrls ? this.toFileUrl(Ui) : this.toUrl(this.path(Ui));
                this.map.setSourceContent(ei, ui.source.input.css)
              }
            }
          }));
          else if (this.css) {
            let ii = this.opts.from ? this.toUrl(this.path(this.opts.from)) : "<no source>";
            this.map.setSourceContent(ii, this.css)
          }
        }
        sourcePath(ii) {
          return this.mapOpts.from ? this.toUrl(this.mapOpts.from) : this.usesFileUrls ? this.toFileUrl(ii.source.input.from) : this.toUrl(this.path(ii.source.input.from))
        }
        toBase64(ii) {
          return Buffer ? Buffer.from(ii).toString("base64") : window.btoa(unescape(encodeURIComponent(ii)))
        }
        toFileUrl(ii) {
          let ui = this.memoizedFileURLs.get(ii);
          if (ui) return ui;
          if (mi) {
            let ui = mi(ii).toString();
            return this.memoizedFileURLs.set(ii, ui), ui
          }
          throw new Error("`map.absolute` option is not available in this PostCSS build")
        }
        toUrl(ii) {
          let ui = this.memoizedURLs.get(ii);
          if (ui) return ui;
          "\\" === Wi && (ii = ii.replace(/\\/g, "/"));
          let Ui = encodeURI(ii).replace(/[#?]/g, encodeURIComponent);
          return this.memoizedURLs.set(ii, Ui), Ui
        }
      }
    }

    function HR() {
      if (oe) return ce;
      oe = 1;
      let ii = gR();
      class ui extends ii {
        constructor(ii) {
          super(ii), this.type = "comment"
        }
      }
      return ce = ui, ui.default = ui, ce
    }

    function ER() {
      if (xe) return Fe;
      xe = 1;
      let ii, ui, Ui, ei, {
          isClean: Ri,
          my: Wi
        } = TR(),
        mi = rR(),
        li = HR(),
        Gi = gR();

      function Ii(ii) {
        return ii.map((ii => (ii.nodes && (ii.nodes = Ii(ii.nodes)), delete ii.source, ii)))
      }

      function vi(ii) {
        if (ii[Ri] = !1, ii.proxyOf.nodes)
          for (let ui of ii.proxyOf.nodes) vi(ui)
      }
      class Si extends Gi {
        append() {
          for (var ii = arguments.length, ui = new Array(ii), Ui = 0; Ui < ii; Ui++) ui[Ui] = arguments[Ui];
          for (let ei of ui) {
            let ii = this.normalize(ei, this.last);
            for (let ui of ii) this.proxyOf.nodes.push(ui)
          }
          return this.markDirty(), this
        }
        cleanRaws(ii) {
          if (super.cleanRaws(ii), this.nodes)
            for (let ui of this.nodes) ui.cleanRaws(ii)
        }
        each(ii) {
          if (!this.proxyOf.nodes) return;
          let ui, Ui, ei = this.getIterator();
          for (; this.indexes[ei] < this.proxyOf.nodes.length && (ui = this.indexes[ei], Ui = ii(this.proxyOf.nodes[ui], ui), !1 !== Ui);) this.indexes[ei] += 1;
          return delete this.indexes[ei], Ui
        }
        every(ii) {
          return this.nodes.every(ii)
        }
        getIterator() {
          this.lastEach || (this.lastEach = 0), this.indexes || (this.indexes = {}), this.lastEach += 1;
          let ii = this.lastEach;
          return this.indexes[ii] = 0, ii
        }
        getProxyProcessor() {
          return {
            get: (ii, ui) => "proxyOf" === ui ? ii : ii[ui] ? "each" === ui || "string" === typeof ui && ui.startsWith("walk") ? function() {
              for (var Ui = arguments.length, ei = new Array(Ui), Ri = 0; Ri < Ui; Ri++) ei[Ri] = arguments[Ri];
              return ii[ui](...ei.map((ii => "function" === typeof ii ? (ui, Ui) => ii(ui.toProxy(), Ui) : ii)))
            } : "every" === ui || "some" === ui ? Ui => ii[ui]((function(ii) {
              for (var ui = arguments.length, ei = new Array(ui > 1 ? ui - 1 : 0), Ri = 1; Ri < ui; Ri++) ei[Ri - 1] = arguments[Ri];
              return Ui(ii.toProxy(), ...ei)
            })) : "root" === ui ? () => ii.root().toProxy() : "nodes" === ui ? ii.nodes.map((ii => ii.toProxy())) : "first" === ui || "last" === ui ? ii[ui].toProxy() : ii[ui] : ii[ui],
            set: (ii, ui, Ui) => (ii[ui] === Ui || (ii[ui] = Ui, "name" !== ui && "params" !== ui && "selector" !== ui || ii.markDirty()), !0)
          }
        }
        index(ii) {
          return "number" === typeof ii ? ii : (ii.proxyOf && (ii = ii.proxyOf), this.proxyOf.nodes.indexOf(ii))
        }
        insertAfter(ii, ui) {
          let Ui, ei = this.index(ii),
            Ri = this.normalize(ui, this.proxyOf.nodes[ei]).reverse();
          ei = this.index(ii);
          for (let Wi of Ri) this.proxyOf.nodes.splice(ei + 1, 0, Wi);
          for (let Wi in this.indexes) Ui = this.indexes[Wi], ei < Ui && (this.indexes[Wi] = Ui + Ri.length);
          return this.markDirty(), this
        }
        insertBefore(ii, ui) {
          let Ui, ei = this.index(ii),
            Ri = 0 === ei && "prepend",
            Wi = this.normalize(ui, this.proxyOf.nodes[ei], Ri).reverse();
          ei = this.index(ii);
          for (let mi of Wi) this.proxyOf.nodes.splice(ei, 0, mi);
          for (let mi in this.indexes) Ui = this.indexes[mi], ei <= Ui && (this.indexes[mi] = Ui + Wi.length);
          return this.markDirty(), this
        }
        normalize(ei, Gi) {
          if ("string" === typeof ei) ei = Ii(ii(ei).nodes);
          else if ("undefined" === typeof ei) ei = [];
          else if (Array.isArray(ei)) {
            ei = ei.slice(0);
            for (let ii of ei) ii.parent && ii.parent.removeChild(ii, "ignore")
          } else if ("root" === ei.type && "document" !== this.type) {
            ei = ei.nodes.slice(0);
            for (let ii of ei) ii.parent && ii.parent.removeChild(ii, "ignore")
          } else if (ei.type) ei = [ei];
          else if (ei.prop) {
            if ("undefined" === typeof ei.value) throw new Error("Value field is missed in node creation");
            "string" !== typeof ei.value && (ei.value = String(ei.value)), ei = [new mi(ei)]
          } else if (ei.selector) ei = [new ui(ei)];
          else if (ei.name) ei = [new Ui(ei)];
          else {
            if (!ei.text) throw new Error("Unknown node type in node creation");
            ei = [new li(ei)]
          }
          return ei.map((ii => (ii[Wi] || Si.rebuild(ii), (ii = ii.proxyOf).parent && ii.parent.removeChild(ii), ii[Ri] && vi(ii), "undefined" === typeof ii.raws.before && Gi && "undefined" !== typeof Gi.raws.before && (ii.raws.before = Gi.raws.before.replace(/\S/g, "")), ii.parent = this.proxyOf, ii)))
        }
        prepend() {
          for (var ii = arguments.length, ui = new Array(ii), Ui = 0; Ui < ii; Ui++) ui[Ui] = arguments[Ui];
          ui = ui.reverse();
          for (let ei of ui) {
            let ii = this.normalize(ei, this.first, "prepend").reverse();
            for (let ui of ii) this.proxyOf.nodes.unshift(ui);
            for (let ui in this.indexes) this.indexes[ui] = this.indexes[ui] + ii.length
          }
          return this.markDirty(), this
        }
        push(ii) {
          return ii.parent = this, this.proxyOf.nodes.push(ii), this
        }
        removeAll() {
          for (let ii of this.proxyOf.nodes) ii.parent = void 0;
          return this.proxyOf.nodes = [], this.markDirty(), this
        }
        removeChild(ii) {
          let ui;
          ii = this.index(ii), this.proxyOf.nodes[ii].parent = void 0, this.proxyOf.nodes.splice(ii, 1);
          for (let Ui in this.indexes) ui = this.indexes[Ui], ui >= ii && (this.indexes[Ui] = ui - 1);
          return this.markDirty(), this
        }
        replaceValues(ii, ui, Ui) {
          return Ui || (Ui = ui, ui = {}), this.walkDecls((ei => {
            ui.props && !ui.props.includes(ei.prop) || ui.fast && !ei.value.includes(ui.fast) || (ei.value = ei.value.replace(ii, Ui))
          })), this.markDirty(), this
        }
        some(ii) {
          return this.nodes.some(ii)
        }
        walk(ii) {
          return this.each(((ui, Ui) => {
            let ei;
            try {
              ei = ii(ui, Ui)
            } catch (Ri) {
              throw ui.addToError(Ri)
            }
            return !1 !== ei && ui.walk && (ei = ui.walk(ii)), ei
          }))
        }
        walkAtRules(ii, ui) {
          return ui ? ii instanceof RegExp ? this.walk(((Ui, ei) => {
            if ("atrule" === Ui.type && ii.test(Ui.name)) return ui(Ui, ei)
          })) : this.walk(((Ui, ei) => {
            if ("atrule" === Ui.type && Ui.name === ii) return ui(Ui, ei)
          })) : (ui = ii, this.walk(((ii, Ui) => {
            if ("atrule" === ii.type) return ui(ii, Ui)
          })))
        }
        walkComments(ii) {
          return this.walk(((ui, Ui) => {
            if ("comment" === ui.type) return ii(ui, Ui)
          }))
        }
        walkDecls(ii, ui) {
          return ui ? ii instanceof RegExp ? this.walk(((Ui, ei) => {
            if ("decl" === Ui.type && ii.test(Ui.prop)) return ui(Ui, ei)
          })) : this.walk(((Ui, ei) => {
            if ("decl" === Ui.type && Ui.prop === ii) return ui(Ui, ei)
          })) : (ui = ii, this.walk(((ii, Ui) => {
            if ("decl" === ii.type) return ui(ii, Ui)
          })))
        }
        walkRules(ii, ui) {
          return ui ? ii instanceof RegExp ? this.walk(((Ui, ei) => {
            if ("rule" === Ui.type && ii.test(Ui.selector)) return ui(Ui, ei)
          })) : this.walk(((Ui, ei) => {
            if ("rule" === Ui.type && Ui.selector === ii) return ui(Ui, ei)
          })) : (ui = ii, this.walk(((ii, Ui) => {
            if ("rule" === ii.type) return ui(ii, Ui)
          })))
        }
        get first() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[0]
        }
        get last() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[this.proxyOf.nodes.length - 1]
        }
      }
      return Si.registerParse = ui => {
        ii = ui
      }, Si.registerRule = ii => {
        ui = ii
      }, Si.registerAtRule = ii => {
        Ui = ii
      }, Si.registerRoot = ii => {
        ei = ii
      }, Fe = Si, Si.default = Si, Si.rebuild = ii => {
        "atrule" === ii.type ? Object.setPrototypeOf(ii, Ui.prototype) : "rule" === ii.type ? Object.setPrototypeOf(ii, ui.prototype) : "decl" === ii.type ? Object.setPrototypeOf(ii, mi.prototype) : "comment" === ii.type ? Object.setPrototypeOf(ii, li.prototype) : "root" === ii.type && Object.setPrototypeOf(ii, ei.prototype), ii[Wi] = !0, ii.nodes && ii.nodes.forEach((ii => {
          Si.rebuild(ii)
        }))
      }, Fe
    }

    function fR() {
      if (Ae) return ae;
      Ae = 1;
      let ii, ui, Ui = ER();
      class ei extends Ui {
        constructor(ii) {
          super({
            type: "document",
            ...ii
          }), this.nodes || (this.nodes = [])
        }
        toResult() {
          let Ui = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new ii(new ui, this, Ui).stringify()
        }
      }
      return ei.registerLazyResult = ui => {
        ii = ui
      }, ei.registerProcessor = ii => {
        ui = ii
      }, ae = ei, ei.default = ei, ae
    }

    function NR() {
      if (be) return Me;
      be = 1;
      let ii = {};
      return Me = function(ui) {
        ii[ui] || (ii[ui] = !0, "undefined" !== typeof console && console.warn && console.warn(ui))
      }
    }

    function yR() {
      if (we) return Je;
      we = 1;
      class ii {
        constructor(ii) {
          let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.type = "warning", this.text = ii, ui.node && ui.node.source) {
            let ii = ui.node.rangeBy(ui);
            this.line = ii.start.line, this.column = ii.start.column, this.endLine = ii.end.line, this.endColumn = ii.end.column
          }
          for (let Ui in ui) this[Ui] = ui[Ui]
        }
        toString() {
          return this.node ? this.node.error(this.text, {
            index: this.index,
            plugin: this.plugin,
            word: this.word
          }).message : this.plugin ? this.plugin + ": " + this.text : this.text
        }
      }
      return Je = ii, ii.default = ii, Je
    }

    function KR() {
      if (pe) return Be;
      pe = 1;
      let ii = yR();
      class ui {
        constructor(ii, ui, Ui) {
          this.processor = ii, this.messages = [], this.root = ui, this.opts = Ui, this.css = void 0, this.map = void 0
        }
        toString() {
          return this.css
        }
        warn(ui) {
          let Ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          Ui.plugin || this.lastPlugin && this.lastPlugin.postcssPlugin && (Ui.plugin = this.lastPlugin.postcssPlugin);
          let ei = new ii(ui, Ui);
          return this.messages.push(ei), ei
        }
        warnings() {
          return this.messages.filter((ii => "warning" === ii.type))
        }
        get content() {
          return this.css
        }
      }
      return Be = ui, ui.default = ui, Be
    }

    function cR() {
      if (uR) return iR;
      uR = 1;
      let ii = ER();
      class ui extends ii {
        constructor(ii) {
          super(ii), this.type = "atrule"
        }
        append() {
          return this.proxyOf.nodes || (this.nodes = []), super.append(...arguments)
        }
        prepend() {
          return this.proxyOf.nodes || (this.nodes = []), super.prepend(...arguments)
        }
      }
      return iR = ui, ui.default = ui, ii.registerAtRule(ui), iR
    }

    function oR() {
      if (eR) return UR;
      eR = 1;
      let ii, ui, Ui = ER();
      class ei extends Ui {
        constructor(ii) {
          super(ii), this.type = "root", this.nodes || (this.nodes = [])
        }
        normalize(ii, ui, Ui) {
          let ei = super.normalize(ii);
          if (ui)
            if ("prepend" === Ui) this.nodes.length > 1 ? ui.raws.before = this.nodes[1].raws.before : delete ui.raws.before;
            else if (this.first !== ui)
            for (let Ri of ei) Ri.raws.before = ui.raws.before;
          return ei
        }
        removeChild(ii, ui) {
          let Ui = this.index(ii);
          return !ui && 0 === Ui && this.nodes.length > 1 && (this.nodes[1].raws.before = this.nodes[Ui].raws.before), super.removeChild(ii)
        }
        toResult() {
          let Ui = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new ii(new ui, this, Ui).stringify()
        }
      }
      return ei.registerLazyResult = ui => {
        ii = ui
      }, ei.registerProcessor = ii => {
        ui = ii
      }, UR = ei, ei.default = ei, Ui.registerRoot(ei), UR
    }

    function FR() {
      if (WR) return RR;
      WR = 1;
      let ii = {
        comma: ui => ii.split(ui, [","], !0),
        space: ui => ii.split(ui, [" ", "\n", "\t"]),
        split(ii, ui, Ui) {
          let ei = [],
            Ri = "",
            Wi = !1,
            mi = 0,
            li = !1,
            Gi = "",
            Ii = !1;
          for (let vi of ii) Ii ? Ii = !1 : "\\" === vi ? Ii = !0 : li ? vi === Gi && (li = !1) : '"' === vi || "'" === vi ? (li = !0, Gi = vi) : "(" === vi ? mi += 1 : ")" === vi ? mi > 0 && (mi -= 1) : 0 === mi && ui.includes(vi) && (Wi = !0), Wi ? ("" !== Ri && ei.push(Ri.trim()), Ri = "", Wi = !1) : Ri += vi;
          return (Ui || "" !== Ri) && ei.push(Ri.trim()), ei
        }
      };
      return RR = ii, ii.default = ii, RR
    }

    function xR() {
      if (lR) return mR;
      lR = 1;
      let ii = ER(),
        ui = FR();
      class Ui extends ii {
        constructor(ii) {
          super(ii), this.type = "rule", this.nodes || (this.nodes = [])
        }
        get selectors() {
          return ui.comma(this.selector)
        }
        set selectors(ii) {
          let ui = this.selector ? this.selector.match(/,\s*/) : null,
            Ui = ui ? ui[0] : "," + this.raw("between", "beforeOpen");
          this.selector = ii.join(Ui)
        }
      }
      return mR = Ui, Ui.default = Ui, ii.registerRule(Ui), mR
    }

    function aR() {
      if (IR) return GR;
      IR = 1;
      let ii = rR(),
        ui = function() {
          if (Ce) return Le;
          Ce = 1;
          const ii = "'".charCodeAt(0),
            ui = '"'.charCodeAt(0),
            Ui = "\\".charCodeAt(0),
            ei = "/".charCodeAt(0),
            Ri = "\n".charCodeAt(0),
            Wi = " ".charCodeAt(0),
            mi = "\f".charCodeAt(0),
            li = "\t".charCodeAt(0),
            Gi = "\r".charCodeAt(0),
            Ii = "[".charCodeAt(0),
            vi = "]".charCodeAt(0),
            Si = "(".charCodeAt(0),
            Pi = ")".charCodeAt(0),
            Di = "{".charCodeAt(0),
            Zi = "}".charCodeAt(0),
            Xi = ";".charCodeAt(0),
            Qi = "*".charCodeAt(0),
            zi = ":".charCodeAt(0),
            Yi = "@".charCodeAt(0),
            di = /[\t\n\f\r "#'()/;[\\\]{}]/g,
            si = /[\t\n\f\r !"#'():;@[\\\]{}]|\/(?=\*)/g,
            Oi = /.[\r\n"'(/\\]/,
            ti = /[\da-f]/i;
          return Le = function(Ti) {
            let qi, gi, ri, ki, ji, ni, Vi, Hi, Ei, fi, Ni = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
              yi = Ti.css.valueOf(),
              Ki = Ni.ignoreErrors,
              ci = yi.length,
              oi = 0,
              Fi = [],
              xi = [];

            function ai(ii) {
              throw Ti.error("Unclosed " + ii, oi)
            }
            return {
              back: function(ii) {
                xi.push(ii)
              },
              endOfFile: function() {
                return 0 === xi.length && oi >= ci
              },
              nextToken: function(Ti) {
                if (xi.length) return xi.pop();
                if (oi >= ci) return;
                let Ni = !!Ti && Ti.ignoreUnclosed;
                switch (qi = yi.charCodeAt(oi), qi) {
                  case Ri:
                  case Wi:
                  case li:
                  case Gi:
                  case mi:
                    gi = oi;
                    do {
                      gi += 1, qi = yi.charCodeAt(gi)
                    } while (qi === Wi || qi === Ri || qi === li || qi === Gi || qi === mi);
                    fi = ["space", yi.slice(oi, gi)], oi = gi - 1;
                    break;
                  case Ii:
                  case vi:
                  case Di:
                  case Zi:
                  case zi:
                  case Xi:
                  case Pi: {
                    let ii = String.fromCharCode(qi);
                    fi = [ii, ii, oi];
                    break
                  }
                  case Si:
                    if (Hi = Fi.length ? Fi.pop()[1] : "", Ei = yi.charCodeAt(oi + 1), "url" === Hi && Ei !== ii && Ei !== ui && Ei !== Wi && Ei !== Ri && Ei !== li && Ei !== mi && Ei !== Gi) {
                      gi = oi;
                      do {
                        if (ni = !1, gi = yi.indexOf(")", gi + 1), -1 === gi) {
                          if (Ki || Ni) {
                            gi = oi;
                            break
                          }
                          ai("bracket")
                        }
                        for (Vi = gi; yi.charCodeAt(Vi - 1) === Ui;) Vi -= 1, ni = !ni
                      } while (ni);
                      fi = ["brackets", yi.slice(oi, gi + 1), oi, gi], oi = gi
                    } else gi = yi.indexOf(")", oi + 1), ki = yi.slice(oi, gi + 1), -1 === gi || Oi.test(ki) ? fi = ["(", "(", oi] : (fi = ["brackets", ki, oi, gi], oi = gi);
                    break;
                  case ii:
                  case ui:
                    ri = qi === ii ? "'" : '"', gi = oi;
                    do {
                      if (ni = !1, gi = yi.indexOf(ri, gi + 1), -1 === gi) {
                        if (Ki || Ni) {
                          gi = oi + 1;
                          break
                        }
                        ai("string")
                      }
                      for (Vi = gi; yi.charCodeAt(Vi - 1) === Ui;) Vi -= 1, ni = !ni
                    } while (ni);
                    fi = ["string", yi.slice(oi, gi + 1), oi, gi], oi = gi;
                    break;
                  case Yi:
                    di.lastIndex = oi + 1, di.test(yi), gi = 0 === di.lastIndex ? yi.length - 1 : di.lastIndex - 2, fi = ["at-word", yi.slice(oi, gi + 1), oi, gi], oi = gi;
                    break;
                  case Ui:
                    for (gi = oi, ji = !0; yi.charCodeAt(gi + 1) === Ui;) gi += 1, ji = !ji;
                    if (qi = yi.charCodeAt(gi + 1), ji && qi !== ei && qi !== Wi && qi !== Ri && qi !== li && qi !== Gi && qi !== mi && (gi += 1, ti.test(yi.charAt(gi)))) {
                      for (; ti.test(yi.charAt(gi + 1));) gi += 1;
                      yi.charCodeAt(gi + 1) === Wi && (gi += 1)
                    }
                    fi = ["word", yi.slice(oi, gi + 1), oi, gi], oi = gi;
                    break;
                  default:
                    qi === ei && yi.charCodeAt(oi + 1) === Qi ? (gi = yi.indexOf("*/", oi + 2) + 1, 0 === gi && (Ki || Ni ? gi = yi.length : ai("comment")), fi = ["comment", yi.slice(oi, gi + 1), oi, gi], oi = gi) : (si.lastIndex = oi + 1, si.test(yi), gi = 0 === si.lastIndex ? yi.length - 1 : si.lastIndex - 2, fi = ["word", yi.slice(oi, gi + 1), oi, gi], Fi.push(fi), oi = gi)
                }
                return oi++, fi
              },
              position: function() {
                return oi
              }
            }
          }, Le
        }(),
        Ui = HR(),
        ei = cR(),
        Ri = oR(),
        Wi = xR();
      const mi = {
        empty: !0,
        space: !0
      };
      return GR = class {
        constructor(ii) {
          this.input = ii, this.root = new Ri, this.current = this.root, this.spaces = "", this.semicolon = !1, this.createTokenizer(), this.root.source = {
            input: ii,
            start: {
              column: 1,
              line: 1,
              offset: 0
            }
          }
        }
        atrule(ii) {
          let ui, Ui, Ri, Wi = new ei;
          Wi.name = ii[1].slice(1), "" === Wi.name && this.unnamedAtrule(Wi, ii), this.init(Wi, ii[2]);
          let mi = !1,
            li = !1,
            Gi = [],
            Ii = [];
          for (; !this.tokenizer.endOfFile();) {
            if (ui = (ii = this.tokenizer.nextToken())[0], "(" === ui || "[" === ui ? Ii.push("(" === ui ? ")" : "]") : "{" === ui && Ii.length > 0 ? Ii.push("}") : ui === Ii[Ii.length - 1] && Ii.pop(), 0 === Ii.length) {
              if (";" === ui) {
                Wi.source.end = this.bY(ii[2]), Wi.source.end.offset++, this.semicolon = !0;
                break
              }
              if ("{" === ui) {
                li = !0;
                break
              }
              if ("}" === ui) {
                if (Gi.length > 0) {
                  for (Ri = Gi.length - 1, Ui = Gi[Ri]; Ui && "space" === Ui[0];) Ui = Gi[--Ri];
                  Ui && (Wi.source.end = this.bY(Ui[3] || Ui[2]), Wi.source.end.offset++)
                }
                this.end(ii);
                break
              }
              Gi.push(ii)
            } else Gi.push(ii);
            if (this.tokenizer.endOfFile()) {
              mi = !0;
              break
            }
          }
          Wi.raws.between = this.spacesAndCommentsFromEnd(Gi), Gi.length ? (Wi.raws.afterName = this.spacesAndCommentsFromStart(Gi), this.raw(Wi, "params", Gi), mi && (ii = Gi[Gi.length - 1], Wi.source.end = this.bY(ii[3] || ii[2]), Wi.source.end.offset++, this.spaces = Wi.raws.between, Wi.raws.between = "")) : (Wi.raws.afterName = "", Wi.params = ""), li && (Wi.nodes = [], this.current = Wi)
        }
        checkMissedSemicolon(ii) {
          let ui = this.colon(ii);
          if (!1 === ui) return;
          let Ui, ei = 0;
          for (let Ri = ui - 1; Ri >= 0 && (Ui = ii[Ri], "space" === Ui[0] || (ei += 1, 2 !== ei)); Ri--);
          throw this.input.error("Missed semicolon", "word" === Ui[0] ? Ui[3] + 1 : Ui[2])
        }
        colon(ii) {
          let ui, Ui, ei, Ri = 0;
          for (let [Wi, mi] of ii.entries()) {
            if (ui = mi, Ui = ui[0], "(" === Ui && (Ri += 1), ")" === Ui && (Ri -= 1), 0 === Ri && ":" === Ui) {
              if (ei) {
                if ("word" === ei[0] && "progid" === ei[1]) continue;
                return Wi
              }
              this.doubleColon(ui)
            }
            ei = ui
          }
          return !1
        }
        comment(ii) {
          let ui = new Ui;
          this.init(ui, ii[2]), ui.source.end = this.bY(ii[3] || ii[2]), ui.source.end.offset++;
          let ei = ii[1].slice(2, -2);
          if (/^\s*$/.test(ei)) ui.text = "", ui.raws.left = ei, ui.raws.right = "";
          else {
            let ii = ei.match(/^(\s*)([^]*\S)(\s*)$/);
            ui.text = ii[2], ui.raws.left = ii[1], ui.raws.right = ii[3]
          }
        }
        createTokenizer() {
          this.tokenizer = ui(this.input)
        }
        decl(ui, Ui) {
          let ei = new ii;
          this.init(ei, ui[0][2]);
          let Ri, Wi = ui[ui.length - 1];
          for (";" === Wi[0] && (this.semicolon = !0, ui.pop()), ei.source.end = this.bY(Wi[3] || Wi[2] || function(ii) {
              for (let ui = ii.length - 1; ui >= 0; ui--) {
                let Ui = ii[ui],
                  ei = Ui[3] || Ui[2];
                if (ei) return ei
              }
            }(ui)), ei.source.end.offset++;
            "word" !== ui[0][0];) 1 === ui.length && this.unknownWord(ui), ei.raws.before += ui.shift()[1];
          for (ei.source.start = this.bY(ui[0][2]), ei.prop = ""; ui.length;) {
            let ii = ui[0][0];
            if (":" === ii || "space" === ii || "comment" === ii) break;
            ei.prop += ui.shift()[1]
          }
          for (ei.raws.between = ""; ui.length;) {
            if (Ri = ui.shift(), ":" === Ri[0]) {
              ei.raws.between += Ri[1];
              break
            }
            "word" === Ri[0] && /\w/.test(Ri[1]) && this.unknownWord([Ri]), ei.raws.between += Ri[1]
          }
          "_" !== ei.prop[0] && "*" !== ei.prop[0] || (ei.raws.before += ei.prop[0], ei.prop = ei.prop.slice(1));
          let mi, li = [];
          for (; ui.length && (mi = ui[0][0], "space" === mi || "comment" === mi);) li.push(ui.shift());
          this.precheckMissedSemicolon(ui);
          for (let ii = ui.length - 1; ii >= 0; ii--) {
            if (Ri = ui[ii], "!important" === Ri[1].toLowerCase()) {
              ei.important = !0;
              let Ui = this.stringFrom(ui, ii);
              Ui = this.spacesFromEnd(ui) + Ui, " !important" !== Ui && (ei.raws.important = Ui);
              break
            }
            if ("important" === Ri[1].toLowerCase()) {
              let Ui = ui.slice(0),
                Ri = "";
              for (let ui = ii; ui > 0; ui--) {
                let ii = Ui[ui][0];
                if (0 === Ri.trim().indexOf("!") && "space" !== ii) break;
                Ri = Ui.pop()[1] + Ri
              }
              0 === Ri.trim().indexOf("!") && (ei.important = !0, ei.raws.important = Ri, ui = Ui)
            }
            if ("space" !== Ri[0] && "comment" !== Ri[0]) break
          }
          ui.some((ii => "space" !== ii[0] && "comment" !== ii[0])) && (ei.raws.between += li.map((ii => ii[1])).join(""), li = []), this.raw(ei, "value", li.concat(ui), Ui), ei.value.includes(":") && !Ui && this.checkMissedSemicolon(ui)
        }
        doubleColon(ii) {
          throw this.input.error("Double colon", {
            offset: ii[2]
          }, {
            offset: ii[2] + ii[1].length
          })
        }
        emptyRule(ii) {
          let ui = new Wi;
          this.init(ui, ii[2]), ui.selector = "", ui.raws.between = "", this.current = ui
        }
        end(ii) {
          this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.semicolon = !1, this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.spaces = "", this.current.parent ? (this.current.source.end = this.bY(ii[2]), this.current.source.end.offset++, this.current = this.current.parent) : this.unexpectedClose(ii)
        }
        endFile() {
          this.current.parent && this.unclosedBlock(), this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.root.source.end = this.bY(this.tokenizer.position())
        }
        freeSemicolon(ii) {
          if (this.spaces += ii[1], this.current.nodes) {
            let ii = this.current.nodes[this.current.nodes.length - 1];
            ii && "rule" === ii.type && !ii.raws.ownSemicolon && (ii.raws.ownSemicolon = this.spaces, this.spaces = "")
          }
        }
        bY(ii) {
          let ui = this.input.fromOffset(ii);
          return {
            column: ui.col,
            line: ui.line,
            offset: ii
          }
        }
        init(ii, ui) {
          this.current.push(ii), ii.source = {
            input: this.input,
            start: this.bY(ui)
          }, ii.raws.before = this.spaces, this.spaces = "", "comment" !== ii.type && (this.semicolon = !1)
        }
        other(ii) {
          let ui = !1,
            Ui = null,
            ei = !1,
            Ri = null,
            Wi = [],
            mi = ii[1].startsWith("--"),
            li = [],
            Gi = ii;
          for (; Gi;) {
            if (Ui = Gi[0], li.push(Gi), "(" === Ui || "[" === Ui) Ri || (Ri = Gi), Wi.push("(" === Ui ? ")" : "]");
            else if (mi && ei && "{" === Ui) Ri || (Ri = Gi), Wi.push("}");
            else if (0 === Wi.length) {
              if (";" === Ui) {
                if (ei) return void this.decl(li, mi);
                break
              }
              if ("{" === Ui) return void this.rule(li);
              if ("}" === Ui) {
                this.tokenizer.back(li.pop()), ui = !0;
                break
              }
              ":" === Ui && (ei = !0)
            } else Ui === Wi[Wi.length - 1] && (Wi.pop(), 0 === Wi.length && (Ri = null));
            Gi = this.tokenizer.nextToken()
          }
          if (this.tokenizer.endOfFile() && (ui = !0), Wi.length > 0 && this.unclosedBracket(Ri), ui && ei) {
            if (!mi)
              for (; li.length && (Gi = li[li.length - 1][0], "space" === Gi || "comment" === Gi);) this.tokenizer.back(li.pop());
            this.decl(li, mi)
          } else this.unknownWord(li)
        }
        parse() {
          let ii;
          for (; !this.tokenizer.endOfFile();) switch (ii = this.tokenizer.nextToken(), ii[0]) {
            case "space":
              this.spaces += ii[1];
              break;
            case ";":
              this.freeSemicolon(ii);
              break;
            case "}":
              this.end(ii);
              break;
            case "comment":
              this.comment(ii);
              break;
            case "at-word":
              this.atrule(ii);
              break;
            case "{":
              this.emptyRule(ii);
              break;
            default:
              this.other(ii)
          }
          this.endFile()
        }
        precheckMissedSemicolon() {}
        raw(ii, ui, Ui, ei) {
          let Ri, Wi, li, Gi, Ii = Ui.length,
            vi = "",
            Si = !0;
          for (let Pi = 0; Pi < Ii; Pi += 1) Ri = Ui[Pi], Wi = Ri[0], "space" !== Wi || Pi !== Ii - 1 || ei ? "comment" === Wi ? (Gi = Ui[Pi - 1] ? Ui[Pi - 1][0] : "empty", li = Ui[Pi + 1] ? Ui[Pi + 1][0] : "empty", mi[Gi] || mi[li] || "," === vi.slice(-1) ? Si = !1 : vi += Ri[1]) : vi += Ri[1] : Si = !1;
          if (!Si) {
            let ei = Ui.reduce(((ii, ui) => ii + ui[1]), "");
            ii.raws[ui] = {
              raw: ei,
              value: vi
            }
          }
          ii[ui] = vi
        }
        rule(ii) {
          ii.pop();
          let ui = new Wi;
          this.init(ui, ii[0][2]), ui.raws.between = this.spacesAndCommentsFromEnd(ii), this.raw(ui, "selector", ii), this.current = ui
        }
        spacesAndCommentsFromEnd(ii) {
          let ui, Ui = "";
          for (; ii.length && (ui = ii[ii.length - 1][0], "space" === ui || "comment" === ui);) Ui = ii.pop()[1] + Ui;
          return Ui
        }
        spacesAndCommentsFromStart(ii) {
          let ui, Ui = "";
          for (; ii.length && (ui = ii[0][0], "space" === ui || "comment" === ui);) Ui += ii.shift()[1];
          return Ui
        }
        spacesFromEnd(ii) {
          let ui, Ui = "";
          for (; ii.length && (ui = ii[ii.length - 1][0], "space" === ui);) Ui = ii.pop()[1] + Ui;
          return Ui
        }
        stringFrom(ii, ui) {
          let Ui = "";
          for (let ei = ui; ei < ii.length; ei++) Ui += ii[ei][1];
          return ii.splice(ui, ii.length - ui), Ui
        }
        unclosedBlock() {
          let ii = this.current.source.start;
          throw this.input.error("Unclosed block", ii.line, ii.column)
        }
        unclosedBracket(ii) {
          throw this.input.error("Unclosed bracket", {
            offset: ii[2]
          }, {
            offset: ii[2] + 1
          })
        }
        unexpectedClose(ii) {
          throw this.input.error("Unexpected }", {
            offset: ii[2]
          }, {
            offset: ii[2] + 1
          })
        }
        unknownWord(ii) {
          throw this.input.error("Unknown word", {
            offset: ii[0][2]
          }, {
            offset: ii[0][2] + ii[0][1].length
          })
        }
        unnamedAtrule(ii, ui) {
          throw this.input.error("At-rule without name", {
            offset: ui[2]
          }, {
            offset: ui[2] + ui[1].length
          })
        }
      }
    }

    function AR() {
      if (SR) return vR;
      SR = 1;
      let ii = ER(),
        ui = aR(),
        Ui = nR();

      function ei(ii, ei) {
        let Ri = new Ui(ii, ei),
          Wi = new ui(Ri);
        try {
          Wi.parse()
        } catch (mi) {
          throw mi
        }
        return Wi.root
      }
      return vR = ei, ei.default = ei, ii.registerParse(ei), vR
    }

    function MR() {
      if (DR) return PR;
      DR = 1;
      let {
        isClean: ii,
        my: ui
      } = TR(), Ui = VR(), ei = hR(), Ri = ER(), Wi = fR(), mi = (NR(), KR()), li = AR(), Gi = oR();
      const Ii = {
          atrule: "AtRule",
          comment: "Comment",
          decl: "Declaration",
          document: "Document",
          root: "Root",
          rule: "Rule"
        },
        vi = {
          AtRule: !0,
          AtRuleExit: !0,
          Comment: !0,
          CommentExit: !0,
          Declaration: !0,
          DeclarationExit: !0,
          Document: !0,
          DocumentExit: !0,
          Once: !0,
          OnceExit: !0,
          postcssPlugin: !0,
          prepare: !0,
          Root: !0,
          RootExit: !0,
          Rule: !0,
          RuleExit: !0
        },
        Si = {
          Once: !0,
          postcssPlugin: !0,
          prepare: !0
        };

      function Pi(ii) {
        return "object" === typeof ii && "function" === typeof ii.then
      }

      function Di(ii) {
        let ui = !1,
          Ui = Ii[ii.type];
        return "decl" === ii.type ? ui = ii.prop.toLowerCase() : "atrule" === ii.type && (ui = ii.name.toLowerCase()), ui && ii.append ? [Ui, Ui + "-" + ui, 0, Ui + "Exit", Ui + "Exit-" + ui] : ui ? [Ui, Ui + "-" + ui, Ui + "Exit", Ui + "Exit-" + ui] : ii.append ? [Ui, 0, Ui + "Exit"] : [Ui, Ui + "Exit"]
      }

      function Zi(ii) {
        let ui;
        return ui = "document" === ii.type ? ["Document", 0, "DocumentExit"] : "root" === ii.type ? ["Root", 0, "RootExit"] : Di(ii), {
          eventIndex: 0,
          events: ui,
          iterator: 0,
          node: ii,
          visitorIndex: 0,
          visitors: []
        }
      }

      function Xi(ui) {
        return ui[ii] = !1, ui.nodes && ui.nodes.forEach((ii => Xi(ii))), ui
      }
      let Qi = {};
      class zi {
        constructor(ii, Ui, ei) {
          let Wi;
          if (this.stringified = !1, this.processed = !1, "object" !== typeof Ui || null === Ui || "root" !== Ui.type && "document" !== Ui.type)
            if (Ui instanceof zi || Ui instanceof mi) Wi = Xi(Ui.root), Ui.map && ("undefined" === typeof ei.map && (ei.map = {}), ei.map.inline || (ei.map.inline = !1), ei.map.prev = Ui.map);
            else {
              let ii = li;
              ei.syntax && (ii = ei.syntax.parse), ei.parser && (ii = ei.parser), ii.parse && (ii = ii.parse);
              try {
                Wi = ii(Ui, ei)
              } catch (Gi) {
                this.processed = !0, this.error = Gi
              }
              Wi && !Wi[ui] && Ri.rebuild(Wi)
            }
          else Wi = Xi(Ui);
          this.result = new mi(ii, Wi, ei), this.helpers = {
            ...Qi,
            postcss: Qi,
            result: this.result
          }, this.plugins = this.processor.plugins.map((ii => "object" === typeof ii && ii.prepare ? {
            ...ii,
            ...ii.prepare(this.result)
          } : ii))
        }
        async () {
          return this.error ? Promise.reject(this.error) : this.processed ? Promise.resolve(this.result) : (this.processing || (this.processing = this.runAsync()), this.processing)
        } catch (ii) {
          return this.async().catch(ii)
        } finally(ii) {
          return this.async().then(ii, ii)
        }
        getAsyncError() {
          throw new Error("Use process(css).then(cb) to work with async plugins")
        }
        handleError(ii, ui) {
          let Ui = this.result.lastPlugin;
          try {
            ui && ui.addToError(ii), this.error = ii, "CssSyntaxError" !== ii.name || ii.plugin ? Ui.postcssVersion : (ii.plugin = Ui.postcssPlugin, ii.setMessage())
          } catch (ei) {
            console && console.error && console.error(ei)
          }
          return ii
        }
        prepareVisitors() {
          this.listeners = {};
          let ii = (ii, ui, Ui) => {
            this.listeners[ui] || (this.listeners[ui] = []), this.listeners[ui].push([ii, Ui])
          };
          for (let ui of this.plugins)
            if ("object" === typeof ui)
              for (let Ui in ui) {
                if (!vi[Ui] && /^[A-Z]/.test(Ui)) throw new Error(`Unknown event ${Ui} in ${ui.postcssPlugin}. Try to update PostCSS (${this.processor.version} now).`);
                if (!Si[Ui])
                  if ("object" === typeof ui[Ui])
                    for (let ei in ui[Ui]) ii(ui, "*" === ei ? Ui : Ui + "-" + ei.toLowerCase(), ui[Ui][ei]);
                  else "function" === typeof ui[Ui] && ii(ui, Ui, ui[Ui])
              }
          this.hasListener = Object.keys(this.listeners).length > 0
        }
        async runAsync() {
          this.plugin = 0;
          for (let ii = 0; ii < this.plugins.length; ii++) {
            let Ui = this.plugins[ii],
              ei = this.runOnRoot(Ui);
            if (Pi(ei)) try {
              await ei
            } catch (ui) {
              throw this.handleError(ui)
            }
          }
          if (this.prepareVisitors(), this.hasListener) {
            let ui = this.result.root;
            for (; !ui[ii];) {
              ui[ii] = !0;
              let ei = [Zi(ui)];
              for (; ei.length > 0;) {
                let ii = this.visitTick(ei);
                if (Pi(ii)) try {
                  await ii
                } catch (Ui) {
                  let ii = ei[ei.length - 1].node;
                  throw this.handleError(Ui, ii)
                }
              }
            }
            if (this.listeners.OnceExit)
              for (let [ii, ei] of this.listeners.OnceExit) {
                this.result.lastPlugin = ii;
                try {
                  if ("document" === ui.type) {
                    let ii = ui.nodes.map((ii => ei(ii, this.helpers)));
                    await Promise.all(ii)
                  } else await ei(ui, this.helpers)
                } catch (Ui) {
                  throw this.handleError(Ui)
                }
              }
          }
          return this.processed = !0, this.stringify()
        }
        runOnRoot(ii) {
          this.result.lastPlugin = ii;
          try {
            if ("object" === typeof ii && ii.Once) {
              if ("document" === this.result.root.type) {
                let ui = this.result.root.nodes.map((ui => ii.Once(ui, this.helpers)));
                return Pi(ui[0]) ? Promise.all(ui) : ui
              }
              return ii.Once(this.result.root, this.helpers)
            }
            if ("function" === typeof ii) return ii(this.result.root, this.result)
          } catch (ui) {
            throw this.handleError(ui)
          }
        }
        stringify() {
          if (this.error) throw this.error;
          if (this.stringified) return this.result;
          this.stringified = !0, this.sync();
          let ii = this.result.opts,
            ui = ei;
          ii.syntax && (ui = ii.syntax.stringify), ii.stringifier && (ui = ii.stringifier), ui.stringify && (ui = ui.stringify);
          let Ri = new Ui(ui, this.result.root, this.result.opts).generate();
          return this.result.css = Ri[0], this.result.map = Ri[1], this.result
        }
        sync() {
          if (this.error) throw this.error;
          if (this.processed) return this.result;
          if (this.processed = !0, this.processing) throw this.getAsyncError();
          for (let ii of this.plugins) {
            if (Pi(this.runOnRoot(ii))) throw this.getAsyncError()
          }
          if (this.prepareVisitors(), this.hasListener) {
            let ui = this.result.root;
            for (; !ui[ii];) ui[ii] = !0, this.walkSync(ui);
            if (this.listeners.OnceExit)
              if ("document" === ui.type)
                for (let ii of ui.nodes) this.visitSync(this.listeners.OnceExit, ii);
              else this.visitSync(this.listeners.OnceExit, ui)
          }
          return this.result
        }
        then(ii, ui) {
          return this.async().then(ii, ui)
        }
        toString() {
          return this.css
        }
        visitSync(ii, ui) {
          for (let [ei, Ri] of ii) {
            let ii;
            this.result.lastPlugin = ei;
            try {
              ii = Ri(ui, this.helpers)
            } catch (Ui) {
              throw this.handleError(Ui, ui.proxyOf)
            }
            if ("root" !== ui.type && "document" !== ui.type && !ui.parent) return !0;
            if (Pi(ii)) throw this.getAsyncError()
          }
        }
        visitTick(ui) {
          let Ui = ui[ui.length - 1],
            {
              node: ei,
              visitors: Ri
            } = Ui;
          if ("root" !== ei.type && "document" !== ei.type && !ei.parent) return void ui.pop();
          if (Ri.length > 0 && Ui.visitorIndex < Ri.length) {
            let [ii, ui] = Ri[Ui.visitorIndex];
            Ui.visitorIndex += 1, Ui.visitorIndex === Ri.length && (Ui.visitors = [], Ui.visitorIndex = 0), this.result.lastPlugin = ii;
            try {
              return ui(ei.toProxy(), this.helpers)
            } catch (mi) {
              throw this.handleError(mi, ei)
            }
          }
          if (0 !== Ui.iterator) {
            let Ri, Wi = Ui.iterator;
            for (; Ri = ei.nodes[ei.indexes[Wi]];)
              if (ei.indexes[Wi] += 1, !Ri[ii]) return Ri[ii] = !0, void ui.push(Zi(Ri));
            Ui.iterator = 0, delete ei.indexes[Wi]
          }
          let Wi = Ui.events;
          for (; Ui.eventIndex < Wi.length;) {
            let ui = Wi[Ui.eventIndex];
            if (Ui.eventIndex += 1, 0 === ui) return void(ei.nodes && ei.nodes.length && (ei[ii] = !0, Ui.iterator = ei.getIterator()));
            if (this.listeners[ui]) return void(Ui.visitors = this.listeners[ui])
          }
          ui.pop()
        }
        walkSync(ui) {
          ui[ii] = !0;
          let Ui = Di(ui);
          for (let ei of Ui)
            if (0 === ei) ui.nodes && ui.each((ui => {
              ui[ii] || this.walkSync(ui)
            }));
            else {
              let ii = this.listeners[ei];
              if (ii && this.visitSync(ii, ui.toProxy())) return
            }
        }
        warnings() {
          return this.sync().warnings()
        }
        get content() {
          return this.stringify().content
        }
        get css() {
          return this.stringify().css
        }
        get map() {
          return this.stringify().map
        }
        get messages() {
          return this.sync().messages
        }
        get opts() {
          return this.result.opts
        }
        get processor() {
          return this.result.processor
        }
        get root() {
          return this.sync().root
        }
        get[Symbol.toStringTag]() {
          return "LazyResult"
        }
      }
      return zi.registerPostcss = ii => {
        Qi = ii
      }, PR = zi, zi.default = zi, Gi.registerLazyResult(zi), Wi.registerLazyResult(zi), PR
    }

    function bR() {
      if (zR) return QR;
      zR = 1;
      let ii = function() {
          if (XR) return ZR;
          XR = 1;
          let ii = VR(),
            ui = hR(),
            Ui = (NR(), AR());
          const ei = KR();
          class Ri {
            constructor(Ui, Ri, Wi) {
              let mi;
              Ri = Ri.toString(), this.stringified = !1, this._processor = Ui, this._css = Ri, this._opts = Wi, this._map = void 0;
              let li = ui;
              this.result = new ei(this._processor, mi, this._opts), this.result.css = Ri;
              let Gi = this;
              Object.defineProperty(this.result, "root", {
                get: () => Gi.root
              });
              let Ii = new ii(li, mi, this._opts, Ri);
              if (Ii.isMap()) {
                let [ii, ui] = Ii.generate();
                ii && (this.result.css = ii), ui && (this.result.map = ui)
              } else Ii.clearAnnotation(), this.result.css = Ii.css
            }
            async () {
              return this.error ? Promise.reject(this.error) : Promise.resolve(this.result)
            } catch (ii) {
              return this.async().catch(ii)
            } finally(ii) {
              return this.async().then(ii, ii)
            }
            sync() {
              if (this.error) throw this.error;
              return this.result
            }
            then(ii, ui) {
              return this.async().then(ii, ui)
            }
            toString() {
              return this._css
            }
            warnings() {
              return []
            }
            get content() {
              return this.result.css
            }
            get css() {
              return this.result.css
            }
            get map() {
              return this.result.map
            }
            get messages() {
              return []
            }
            get opts() {
              return this.result.opts
            }
            get processor() {
              return this.result.processor
            }
            get root() {
              if (this._root) return this._root;
              let ii, ui = Ui;
              try {
                ii = ui(this._css, this._opts)
              } catch (ei) {
                this.error = ei
              }
              if (this.error) throw this.error;
              return this._root = ii, ii
            }
            get[Symbol.toStringTag]() {
              return "NoWorkResult"
            }
          }
          return ZR = Ri, Ri.default = Ri, ZR
        }(),
        ui = MR(),
        Ui = fR(),
        ei = oR();
      class Ri {
        constructor() {
          let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
          this.version = "8.4.38", this.plugins = this.normalize(ii)
        }
        normalize(ii) {
          let ui = [];
          for (let Ui of ii)
            if (!0 === Ui.postcss ? Ui = Ui() : Ui.postcss && (Ui = Ui.postcss), "object" === typeof Ui && Array.isArray(Ui.plugins)) ui = ui.concat(Ui.plugins);
            else if ("object" === typeof Ui && Ui.postcssPlugin) ui.push(Ui);
          else if ("function" === typeof Ui) ui.push(Ui);
          else {
            if ("object" !== typeof Ui || !Ui.parse && !Ui.stringify) throw new Error(Ui + " is not a PostCSS plugin")
          }
          return ui
        }
        process(Ui) {
          let ei = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          return this.plugins.length || ei.parser || ei.stringifier || ei.syntax ? new ui(this, Ui, ei) : new ii(this, Ui, ei)
        }
        use(ii) {
          return this.plugins = this.plugins.concat(this.normalize([ii])), this
        }
      }
      return QR = Ri, Ri.default = Ri, ei.registerProcessor(Ri), Ui.registerProcessor(Ri), QR
    }
    const JR = Pe(function() {
      if (OR) return sR;
      OR = 1;
      let ii = se(),
        ui = rR(),
        Ui = MR(),
        ei = ER(),
        Ri = bR(),
        Wi = hR(),
        mi = function() {
          if (dR) return YR;
          dR = 1;
          let ii = rR(),
            ui = jR(),
            Ui = HR(),
            ei = cR(),
            Ri = nR(),
            Wi = oR(),
            mi = xR();

          function li(Gi, Ii) {
            if (Array.isArray(Gi)) return Gi.map((ii => li(ii)));
            let {
              inputs: vi,
              ...Si
            } = Gi;
            if (vi) {
              Ii = [];
              for (let ii of vi) {
                let Ui = {
                  ...ii,
                  __proto__: Ri.prototype
                };
                Ui.map && (Ui.map = {
                  ...Ui.map,
                  __proto__: ui.prototype
                }), Ii.push(Ui)
              }
            }
            if (Si.nodes && (Si.nodes = Gi.nodes.map((ii => li(ii, Ii)))), Si.source) {
              let {
                inputId: ii,
                ...ui
              } = Si.source;
              Si.source = ui, null != ii && (Si.source.input = Ii[ii])
            }
            if ("root" === Si.type) return new Wi(Si);
            if ("decl" === Si.type) return new ii(Si);
            if ("rule" === Si.type) return new mi(Si);
            if ("comment" === Si.type) return new Ui(Si);
            if ("atrule" === Si.type) return new ei(Si);
            throw new Error("Unknown node type: " + Gi.type)
          }
          return YR = li, li.default = li, YR
        }(),
        li = fR(),
        Gi = yR(),
        Ii = HR(),
        vi = cR(),
        Si = KR(),
        Pi = nR(),
        Di = AR(),
        Zi = FR(),
        Xi = xR(),
        Qi = oR(),
        zi = gR();

      function Yi() {
        for (var ii = arguments.length, ui = new Array(ii), Ui = 0; Ui < ii; Ui++) ui[Ui] = arguments[Ui];
        return 1 === ui.length && Array.isArray(ui[0]) && (ui = ui[0]), new Ri(ui)
      }
      return Yi.plugin = function(ii, ui) {
        let Ui, ei = !1;

        function Wi() {
          console && console.warn && !ei && (ei = !0, console.warn(ii + ": postcss.plugin was deprecated. Migration guide:\nhttps://evilmartians.com/chronicles/postcss-8-plugin-migration"), {
            NODE_ENV: "production",
            PUBLIC_URL: "",
            WDS_SOCKET_HOST: void 0,
            WDS_SOCKET_PATH: void 0,
            WDS_SOCKET_PORT: void 0,
            FAST_REFRESH: !0,
            REACT_APP_DEV_URLS: "false"
          }.LANG && {
            NODE_ENV: "production",
            PUBLIC_URL: "",
            WDS_SOCKET_HOST: void 0,
            WDS_SOCKET_PATH: void 0,
            WDS_SOCKET_PORT: void 0,
            FAST_REFRESH: !0,
            REACT_APP_DEV_URLS: "false"
          }.LANG.startsWith("cn") && console.warn(ii + ": \u91cc\u9762 postcss.plugin \u88ab\u5f03\u7528. \u8fc1\u79fb\u6307\u5357:\nhttps://www.w3ctech.com/topic/2226"));
          let Ui = ui(...arguments);
          return Ui.postcssPlugin = ii, Ui.postcssVersion = (new Ri).version, Ui
        }
        return Object.defineProperty(Wi, "postcss", {
          get: () => (Ui || (Ui = Wi()), Ui)
        }), Wi.process = function(ii, ui, Ui) {
          return Yi([Wi(Ui)]).process(ii, ui)
        }, Wi
      }, Yi.stringify = Wi, Yi.parse = Di, Yi.fromJSON = mi, Yi.list = Zi, Yi.comment = ii => new Ii(ii), Yi.atRule = ii => new vi(ii), Yi.decl = ii => new ui(ii), Yi.rule = ii => new Xi(ii), Yi.root = ii => new Qi(ii), Yi.document = ii => new li(ii), Yi.CssSyntaxError = ii, Yi.Declaration = ui, Yi.Container = ei, Yi.Processor = Ri, Yi.Document = li, Yi.Comment = Ii, Yi.Warning = Gi, Yi.AtRule = vi, Yi.Result = Si, Yi.Input = Pi, Yi.Rule = Xi, Yi.Root = Qi, Yi.Node = zi, Ui.registerPostcss(Yi), sR = Yi, Yi.default = Yi, sR
    }());
    JR.stringify, JR.fromJSON, JR.plugin, JR.parse, JR.list, JR.document, JR.comment, JR.atRule, JR.rule, JR.decl, JR.root, JR.CssSyntaxError, JR.Declaration, JR.Container, JR.Processor, JR.Document, JR.Comment, JR.Warning, JR.AtRule, JR.Result, JR.Input, JR.Rule, JR.Root, JR.Node;
    var wR = (ii => (ii[ii.Document = 0] = "Document", ii[ii.DocumentType = 1] = "DocumentType", ii[ii.Element = 2] = "Element", ii[ii.Text = 3] = "Text", ii[ii.CDATA = 4] = "CDATA", ii[ii.Comment = 5] = "Comment", ii))(wR || {});

    function BR(ii) {
      const ui = [];
      for (const Ui in ii) {
        const ei = ii[Ui];
        if ("string" !== typeof ei) continue;
        const Ri = uW(Ui);
        ui.push(`${Ri}: ${ei};`)
      }
      return ui.join(" ")
    }
    const pR = /-([a-z])/g,
      LR = /^--[a-zA-Z0-9-]+$/,
      CR = ii => LR.test(ii) ? ii : ii.replace(pR, ((ii, ui) => ui ? ui.toUpperCase() : "")),
      iW = /\B([A-Z])/g,
      uW = ii => ii.replace(iW, "-$1").toLowerCase();
    class UW {
      constructor() {
        Ge(this, "parentElement", null), Ge(this, "parentNode", null), Ge(this, "ownerDocument"), Ge(this, "firstChild", null), Ge(this, "lastChild", null), Ge(this, "previousSibling", null), Ge(this, "nextSibling", null), Ge(this, "ELEMENT_NODE", 1), Ge(this, "TEXT_NODE", 3), Ge(this, "nodeType"), Ge(this, "nodeName"), Ge(this, "RRNodeType")
      }
      get childNodes() {
        const ii = [];
        let ui = this.firstChild;
        for (; ui;) ii.push(ui), ui = ui.nextSibling;
        return ii
      }
      contains(ii) {
        if (!(ii instanceof UW)) return !1;
        if (ii.ownerDocument !== this.ownerDocument) return !1;
        if (ii === this) return !0;
        for (; ii.parentNode;) {
          if (ii.parentNode === this) return !0;
          ii = ii.parentNode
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
    }
    class eW extends UW {
      constructor() {
        for (var ii = arguments.length, ui = new Array(ii), Ui = 0; Ui < ii; Ui++) ui[Ui] = arguments[Ui];
        super(ui), Ge(this, "nodeType", 9), Ge(this, "nodeName", "#document"), Ge(this, "compatMode", "CSS1Compat"), Ge(this, "RRNodeType", wR.Document), Ge(this, "textContent", null), this.ownerDocument = this
      }
      get documentElement() {
        return this.childNodes.find((ii => ii.RRNodeType === wR.Element && "HTML" === ii.tagName)) || null
      }
      get body() {
        var ii;
        return (null == (ii = this.documentElement) ? void 0 : ii.childNodes.find((ii => ii.RRNodeType === wR.Element && "BODY" === ii.tagName))) || null
      }
      get head() {
        var ii;
        return (null == (ii = this.documentElement) ? void 0 : ii.childNodes.find((ii => ii.RRNodeType === wR.Element && "HEAD" === ii.tagName))) || null
      }
      get implementation() {
        return this
      }
      get firstElementChild() {
        return this.documentElement
      }
      appendChild(ii) {
        const ui = ii.RRNodeType;
        if ((ui === wR.Element || ui === wR.DocumentType) && this.childNodes.some((ii => ii.RRNodeType === ui))) throw new Error(`RRDomException: Failed to execute 'appendChild' on 'RRNode': Only one ${ui===wR.Element?"RRElement":"RRDoctype"} on RRDocument allowed.`);
        const Ui = PW(this, ii);
        return Ui.parentElement = null, Ui
      }
      insertBefore(ii, ui) {
        const Ui = ii.RRNodeType;
        if ((Ui === wR.Element || Ui === wR.DocumentType) && this.childNodes.some((ii => ii.RRNodeType === Ui))) throw new Error(`RRDomException: Failed to execute 'insertBefore' on 'RRNode': Only one ${Ui===wR.Element?"RRElement":"RRDoctype"} on RRDocument allowed.`);
        const ei = DW(this, ii, ui);
        return ei.parentElement = null, ei
      }
      removeChild(ii) {
        return ZW(this, ii)
      }
      open() {
        this.firstChild = null, this.lastChild = null
      }
      close() {}
      write(ii) {
        let ui;
        if ('<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "">' === ii ? ui = "-//W3C//DTD XHTML 1.0 Transitional//EN" : '<!DOCTYPE html PUBLIC "-//W3C//DTD HTML 4.0 Transitional//EN" "">' === ii && (ui = "-//W3C//DTD HTML 4.0 Transitional//EN"), ui) {
          const ii = this.createDocumentType("html", ui, "");
          this.open(), this.appendChild(ii)
        }
      }
      createDocument(ii, ui, Ui) {
        return new eW
      }
      createDocumentType(ii, ui, Ui) {
        const ei = new RW(ii, ui, Ui);
        return ei.ownerDocument = this, ei
      }
      createElement(ii) {
        const ui = new WW(ii);
        return ui.ownerDocument = this, ui
      }
      createElementNS(ii, ui) {
        return this.createElement(ui)
      }
      createTextNode(ii) {
        const ui = new GW(ii);
        return ui.ownerDocument = this, ui
      }
      createComment(ii) {
        const ui = new IW(ii);
        return ui.ownerDocument = this, ui
      }
      createCDATASection(ii) {
        const ui = new vW(ii);
        return ui.ownerDocument = this, ui
      }
      toString() {
        return "RRDocument"
      }
    }
    class RW extends UW {
      constructor(ii, ui, Ui) {
        super(), Ge(this, "nodeType", 10), Ge(this, "RRNodeType", wR.DocumentType), Ge(this, "name"), Ge(this, "publicId"), Ge(this, "systemId"), Ge(this, "textContent", null), this.name = ii, this.publicId = ui, this.systemId = Ui, this.nodeName = ii
      }
      toString() {
        return "RRDocumentType"
      }
    }
    class WW extends UW {
      constructor(ii) {
        super(), Ge(this, "nodeType", 1), Ge(this, "RRNodeType", wR.Element), Ge(this, "tagName"), Ge(this, "attributes", {}), Ge(this, "shadowRoot", null), Ge(this, "scrollLeft"), Ge(this, "scrollTop"), this.tagName = ii.toUpperCase(), this.nodeName = ii.toUpperCase()
      }
      get textContent() {
        let ii = "";
        return this.childNodes.forEach((ui => ii += ui.textContent)), ii
      }
      set textContent(ii) {
        this.firstChild = null, this.lastChild = null, this.appendChild(this.ownerDocument.createTextNode(ii))
      }
      get classList() {
        return new SW(this.attributes.class, (ii => {
          this.attributes.class = ii
        }))
      }
      get id() {
        return this.attributes.id || ""
      }
      get className() {
        return this.attributes.class || ""
      }
      get style() {
        const ii = this.attributes.style ? function(ii) {
            const ui = {},
              Ui = /:(.+)/;
            return ii.replace(/\/\*.*?\*\//g, "").split(/;(?![^(]*\))/g).forEach((function(ii) {
              if (ii) {
                const ei = ii.split(Ui);
                ei.length > 1 && (ui[CR(ei[0].trim())] = ei[1].trim())
              }
            })), ui
          }(this.attributes.style) : {},
          ui = /\B([A-Z])/g;
        return ii.setProperty = (Ui, ei, Ri) => {
          if (ui.test(Ui)) return;
          const Wi = CR(Ui);
          ei ? ii[Wi] = ei : delete ii[Wi], "important" === Ri && (ii[Wi] += " !important"), this.attributes.style = BR(ii)
        }, ii.removeProperty = Ui => {
          if (ui.test(Ui)) return "";
          const ei = CR(Ui),
            Ri = ii[ei] || "";
          return delete ii[ei], this.attributes.style = BR(ii), Ri
        }, ii
      }
      getAttribute(ii) {
        return void 0 === this.attributes[ii] ? null : this.attributes[ii]
      }
      setAttribute(ii, ui) {
        this.attributes[ii] = ui
      }
      setAttributeNS(ii, ui, Ui) {
        this.setAttribute(ui, Ui)
      }
      removeAttribute(ii) {
        delete this.attributes[ii]
      }
      appendChild(ii) {
        return PW(this, ii)
      }
      insertBefore(ii, ui) {
        return DW(this, ii, ui)
      }
      removeChild(ii) {
        return ZW(this, ii)
      }
      attachShadow(ii) {
        const ui = this.ownerDocument.createElement("SHADOWROOT");
        return this.shadowRoot = ui, ui
      }
      dispatchEvent(ii) {
        return !0
      }
      toString() {
        let ii = "";
        for (const ui in this.attributes) ii += `${ui}="${this.attributes[ui]}" `;
        return `${this.tagName} ${ii}`
      }
    }
    class mW extends WW {
      constructor() {
        super(...arguments), Ge(this, "currentTime"), Ge(this, "volume"), Ge(this, "paused"), Ge(this, "muted"), Ge(this, "playbackRate"), Ge(this, "loop")
      }
      attachShadow(ii) {
        throw new Error("RRDomException: Failed to execute 'attachShadow' on 'RRElement': This RRElement does not support attachShadow")
      }
      play() {
        this.paused = !1
      }
      pause() {
        this.paused = !0
      }
    }
    class lW extends WW {
      constructor() {
        super(...arguments), Ge(this, "tagName", "DIALOG"), Ge(this, "nodeName", "DIALOG")
      }
      get isModal() {
        return "modal" === this.getAttribute("rr_open_mode")
      }
      get open() {
        return null !== this.getAttribute("open")
      }
      close() {
        this.removeAttribute("open"), this.removeAttribute("rr_open_mode")
      }
      show() {
        this.setAttribute("open", ""), this.setAttribute("rr_open_mode", "non-modal")
      }
      showModal() {
        this.setAttribute("open", ""), this.setAttribute("rr_open_mode", "modal")
      }
    }
    class GW extends UW {
      constructor(ii) {
        super(), Ge(this, "nodeType", 3), Ge(this, "nodeName", "#text"), Ge(this, "RRNodeType", wR.Text), Ge(this, "data"), this.data = ii
      }
      get textContent() {
        return this.data
      }
      set textContent(ii) {
        this.data = ii
      }
      toString() {
        return `RRText text=${JSON.stringify(this.data)}`
      }
    }
    class IW extends UW {
      constructor(ii) {
        super(), Ge(this, "nodeType", 8), Ge(this, "nodeName", "#comment"), Ge(this, "RRNodeType", wR.Comment), Ge(this, "data"), this.data = ii
      }
      get textContent() {
        return this.data
      }
      set textContent(ii) {
        this.data = ii
      }
      toString() {
        return `RRComment text=${JSON.stringify(this.data)}`
      }
    }
    class vW extends UW {
      constructor(ii) {
        super(), Ge(this, "nodeName", "#cdata-section"), Ge(this, "nodeType", 4), Ge(this, "RRNodeType", wR.CDATA), Ge(this, "data"), this.data = ii
      }
      get textContent() {
        return this.data
      }
      set textContent(ii) {
        this.data = ii
      }
      toString() {
        return `RRCDATASection data=${JSON.stringify(this.data)}`
      }
    }
    class SW {
      constructor(ii, ui) {
        var Ui = this;
        if (Ge(this, "onChange"), Ge(this, "classes", []), Ge(this, "add", (function() {
            for (var ii = arguments.length, ui = new Array(ii), ei = 0; ei < ii; ei++) ui[ei] = arguments[ei];
            for (const Ri of ui) {
              const ii = String(Ri);
              Ui.classes.indexOf(ii) >= 0 || Ui.classes.push(ii)
            }
            Ui.onChange && Ui.onChange(Ui.classes.join(" "))
          })), Ge(this, "remove", (function() {
            for (var ii = arguments.length, ui = new Array(ii), ei = 0; ei < ii; ei++) ui[ei] = arguments[ei];
            Ui.classes = Ui.classes.filter((ii => -1 === ui.indexOf(ii))), Ui.onChange && Ui.onChange(Ui.classes.join(" "))
          })), ii) {
          const ui = ii.trim().split(/\s+/);
          this.classes.push(...ui)
        }
        this.onChange = ui
      }
    }

    function PW(ii, ui) {
      return ui.parentNode && ui.parentNode.removeChild(ui), ii.lastChild ? (ii.lastChild.nextSibling = ui, ui.previousSibling = ii.lastChild) : (ii.firstChild = ui, ui.previousSibling = null), ii.lastChild = ui, ui.nextSibling = null, ui.parentNode = ii, ui.parentElement = ii, ui.ownerDocument = ii.ownerDocument, ui
    }

    function DW(ii, ui, Ui) {
      if (!Ui) return PW(ii, ui);
      if (Ui.parentNode !== ii) throw new Error("Failed to execute 'insertBefore' on 'RRNode': The RRNode before which the new node is to be inserted is not a child of this RRNode.");
      return ui === Ui || (ui.parentNode && ui.parentNode.removeChild(ui), ui.previousSibling = Ui.previousSibling, Ui.previousSibling = ui, ui.nextSibling = Ui, ui.previousSibling ? ui.previousSibling.nextSibling = ui : ii.firstChild = ui, ui.parentElement = ii, ui.parentNode = ii, ui.ownerDocument = ii.ownerDocument), ui
    }

    function ZW(ii, ui) {
      if (ui.parentNode !== ii) throw new Error("Failed to execute 'removeChild' on 'RRNode': The RRNode to be removed is not a child of this RRNode.");
      return ui.previousSibling ? ui.previousSibling.nextSibling = ui.nextSibling : ii.firstChild = ui.nextSibling, ui.nextSibling ? ui.nextSibling.previousSibling = ui.previousSibling : ii.lastChild = ui.previousSibling, ui.previousSibling = null, ui.nextSibling = null, ui.parentElement = null, ui.parentNode = null, ui
    }
    var XW = (ii => (ii[ii.PLACEHOLDER = 0] = "PLACEHOLDER", ii[ii.ELEMENT_NODE = 1] = "ELEMENT_NODE", ii[ii.ATTRIBUTE_NODE = 2] = "ATTRIBUTE_NODE", ii[ii.TEXT_NODE = 3] = "TEXT_NODE", ii[ii.CDATA_SECTION_NODE = 4] = "CDATA_SECTION_NODE", ii[ii.ENTITY_REFERENCE_NODE = 5] = "ENTITY_REFERENCE_NODE", ii[ii.ENTITY_NODE = 6] = "ENTITY_NODE", ii[ii.PROCESSING_INSTRUCTION_NODE = 7] = "PROCESSING_INSTRUCTION_NODE", ii[ii.COMMENT_NODE = 8] = "COMMENT_NODE", ii[ii.DOCUMENT_NODE = 9] = "DOCUMENT_NODE", ii[ii.DOCUMENT_TYPE_NODE = 10] = "DOCUMENT_TYPE_NODE", ii[ii.DOCUMENT_FRAGMENT_NODE = 11] = "DOCUMENT_FRAGMENT_NODE", ii))(XW || {});
    const QW = {
        svg: "http://www.w3.org/2000/svg",
        "xlink:href": "http://www.w3.org/1999/xlink",
        xmlns: "http://www.w3.org/2000/xmlns/"
      },
      zW = {
        altglyph: "altGlyph",
        altglyphdef: "altGlyphDef",
        altglyphitem: "altGlyphItem",
        animatecolor: "animateColor",
        animatemotion: "animateMotion",
        animatetransform: "animateTransform",
        clippath: "clipPath",
        feblend: "feBlend",
        fecolormatrix: "feColorMatrix",
        fecomponenttransfer: "feComponentTransfer",
        fecomposite: "feComposite",
        feconvolvematrix: "feConvolveMatrix",
        fediffuselighting: "feDiffuseLighting",
        fedisplacementmap: "feDisplacementMap",
        fedistantlight: "feDistantLight",
        fedropshadow: "feDropShadow",
        feflood: "feFlood",
        fefunca: "feFuncA",
        fefuncb: "feFuncB",
        fefuncg: "feFuncG",
        fefuncr: "feFuncR",
        fegaussianblur: "feGaussianBlur",
        feimage: "feImage",
        femerge: "feMerge",
        femergenode: "feMergeNode",
        femorphology: "feMorphology",
        feoffset: "feOffset",
        fepointlight: "fePointLight",
        fespecularlighting: "feSpecularLighting",
        fespotlight: "feSpotLight",
        fetile: "feTile",
        feturbulence: "feTurbulence",
        foreignobject: "foreignObject",
        glyphref: "glyphRef",
        lineargradient: "linearGradient",
        radialgradient: "radialGradient"
      };
    let YW = null;

    function dW(ii, ui, Ui) {
      let ei = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ui.mirror || ui.ownerDocument.mirror;
      ii = function(ii, ui, Ui, ei) {
          var Ri;
          Ui.afterAppend && !YW && (YW = new WeakSet, setTimeout((() => {
            YW = null
          }), 0));
          if (!tW(ii, ui)) {
            const Wi = OW(ui, Ui.mirror, ei);
            null == (Ri = ii.parentNode) || Ri.replaceChild(Wi, ii), ii = Wi
          }
          switch (ui.RRNodeType) {
            case wR.Document:
              if (!TW(ii, ui, Ui.mirror, ei)) {
                const Ri = ei.getMeta(ui);
                Ri && (Ui.mirror.removeNodeFromMap(ii), ii.close(), ii.open(), Ui.mirror.add(ii, Ri), null == YW || YW.add(ii))
              }
              break;
            case wR.Element: {
              const Ri = ii,
                Wi = ui;
              switch (Wi.tagName) {
                case "IFRAME": {
                  const Ri = ii.contentDocument;
                  if (!Ri) break;
                  dW(Ri, ui.contentDocument, Ui, ei);
                  break
                }
              }
              Wi.shadowRoot && (Ri.shadowRoot || Ri.attachShadow({
                  mode: "open"
                }), sW(Ri.shadowRoot, Wi.shadowRoot, Ui, ei)),
                function(ii, ui, Ui) {
                  const ei = ii.attributes,
                    Ri = ui.attributes;
                  for (const mi in Ri) {
                    const ei = Ri[mi],
                      li = Ui.getMeta(ui);
                    if ((null == li ? void 0 : li.isSVG) && QW[mi]) ii.setAttributeNS(QW[mi], mi, ei);
                    else if ("CANVAS" === ui.tagName && "rr_dataURL" === mi) {
                      const ui = document.createElement("img");
                      ui.src = ei, ui.onload = () => {
                        const Ui = ii.getContext("2d");
                        Ui && Ui.drawImage(ui, 0, 0, ui.width, ui.height)
                      }
                    } else {
                      if ("IFRAME" === ui.tagName && "srcdoc" === mi) continue;
                      try {
                        ii.setAttribute(mi, ei)
                      } catch (Wi) {
                        console.warn(Wi)
                      }
                    }
                  }
                  for (const {
                      name: mi
                    }
                    of Array.from(ei)) mi in Ri || ii.removeAttribute(mi);
                  ui.scrollLeft && (ii.scrollLeft = ui.scrollLeft), ui.scrollTop && (ii.scrollTop = ui.scrollTop)
                }(Ri, Wi, ei);
              break
            }
          }
          return ii
        }(ii, ui, Ui, ei), sW(ii, ui, Ui, ei),
        function(ii, ui, Ui) {
          var ei;
          switch (ui.RRNodeType) {
            case wR.Document: {
              const ii = ui.scrollData;
              ii && Ui.applyScroll(ii, !0);
              break
            }
            case wR.Element: {
              const ei = ii,
                Wi = ui;
              switch (Wi.scrollData && Ui.applyScroll(Wi.scrollData, !0), Wi.inputData && Ui.applyInput(Wi.inputData), Wi.tagName) {
                case "AUDIO":
                case "VIDEO": {
                  const ui = ii,
                    Ui = Wi;
                  void 0 !== Ui.paused && (Ui.paused ? ui.pause() : ui.play()), void 0 !== Ui.muted && (ui.muted = Ui.muted), void 0 !== Ui.volume && (ui.volume = Ui.volume), void 0 !== Ui.currentTime && (ui.currentTime = Ui.currentTime), void 0 !== Ui.playbackRate && (ui.playbackRate = Ui.playbackRate), void 0 !== Ui.loop && (ui.loop = Ui.loop);
                  break
                }
                case "CANVAS": {
                  const Ri = ui;
                  if (null !== Ri.rr_dataURL) {
                    const ii = document.createElement("img");
                    ii.onload = () => {
                      const ui = ei.getContext("2d");
                      ui && ui.drawImage(ii, 0, 0, ii.width, ii.height)
                    }, ii.src = Ri.rr_dataURL
                  }
                  Ri.canvasMutations.forEach((ui => Ui.applyCanvas(ui.event, ui.mutation, ii)));
                  break
                }
                case "STYLE": {
                  const ii = ei.sheet;
                  ii && ui.rules.forEach((ui => Ui.applyStyleSheetMutation(ui, ii)));
                  break
                }
                case "DIALOG": {
                  const ii = ei,
                    ui = Wi,
                    Ui = ii.open,
                    mi = ii.matches("dialog:modal"),
                    li = ui.open,
                    Gi = ui.isModal,
                    Ii = mi !== Gi,
                    vi = Ui !== li;
                  if ((Ii || Ui && vi) && ii.close(), li && (vi || Ii)) try {
                    Gi ? ii.showModal() : ii.show()
                  } catch (Ri) {
                    console.warn(Ri)
                  }
                  break
                }
              }
              break
            }
            case wR.Text:
            case wR.Comment:
            case wR.CDATA:
              ii.textContent !== ui.data && (ii.textContent = ui.data)
          }(null == YW ? void 0 : YW.has(ii)) && (YW.delete(ii), null == (ei = Ui.afterAppend) || ei.call(Ui, ii, Ui.mirror.getId(ii)))
        }(ii, ui, Ui)
    }

    function sW(ii, ui, Ui, ei) {
      const Ri = Array.from(ii.childNodes),
        Wi = ui.childNodes;
      if (0 === Ri.length && 0 === Wi.length) return;
      let mi, li, Gi = 0,
        Ii = Ri.length - 1,
        vi = 0,
        Si = Wi.length - 1,
        Pi = Ri[Gi],
        Di = Ri[Ii],
        Zi = Wi[vi],
        Xi = Wi[Si];
      for (; Gi <= Ii && vi <= Si;)
        if (void 0 === Pi) Pi = Ri[++Gi];
        else if (void 0 === Di) Di = Ri[--Ii];
      else if (TW(Pi, Zi, Ui.mirror, ei)) Pi = Ri[++Gi], Zi = Wi[++vi];
      else if (TW(Di, Xi, Ui.mirror, ei)) Di = Ri[--Ii], Xi = Wi[--Si];
      else if (TW(Pi, Xi, Ui.mirror, ei)) {
        try {
          ii.insertBefore(Pi, Di.nextSibling)
        } catch (Yi) {
          console.warn(Yi)
        }
        Pi = Ri[++Gi], Xi = Wi[--Si]
      } else if (TW(Di, Zi, Ui.mirror, ei)) {
        try {
          ii.insertBefore(Di, Pi)
        } catch (Yi) {
          console.warn(Yi)
        }
        Di = Ri[--Ii], Zi = Wi[++vi]
      } else {
        if (!mi) {
          mi = {};
          for (let ii = Gi; ii <= Ii; ii++) {
            const ui = Ri[ii];
            ui && Ui.mirror.hasNode(ui) && (mi[Ui.mirror.getId(ui)] = ii)
          }
        }
        li = mi[ei.getId(Zi)];
        const ui = Ri[li];
        if (void 0 !== li && ui && TW(ui, Zi, Ui.mirror, ei)) {
          try {
            ii.insertBefore(ui, Pi)
          } catch (Yi) {
            console.warn(Yi)
          }
          Ri[li] = void 0
        } else {
          const ui = OW(Zi, Ui.mirror, ei);
          "#document" === ii.nodeName && Pi && (ui.nodeType === ui.DOCUMENT_TYPE_NODE && Pi.nodeType === Pi.DOCUMENT_TYPE_NODE || ui.nodeType === ui.ELEMENT_NODE && Pi.nodeType === Pi.ELEMENT_NODE) && (ii.removeChild(Pi), Ui.mirror.removeNodeFromMap(Pi), Pi = Ri[++Gi]);
          try {
            ii.insertBefore(ui, Pi || null)
          } catch (Yi) {
            console.warn(Yi)
          }
        }
        Zi = Wi[++vi]
      }
      if (Gi > Ii) {
        const ui = Wi[Si + 1];
        let Ri = null;
        for (ui && (Ri = Ui.mirror.getNode(ei.getId(ui))); vi <= Si; ++vi) {
          const ui = OW(Wi[vi], Ui.mirror, ei);
          try {
            ii.insertBefore(ui, Ri)
          } catch (Yi) {
            console.warn(Yi)
          }
        }
      } else if (vi > Si)
        for (; Gi <= Ii; Gi++) {
          const ui = Ri[Gi];
          if (ui && ui.parentNode === ii) try {
            ii.removeChild(ui), Ui.mirror.removeNodeFromMap(ui)
          } catch (Yi) {
            console.warn(Yi)
          }
        }
      let Qi = ii.firstChild,
        zi = ui.firstChild;
      for (; null !== Qi && null !== zi;) dW(Qi, zi, Ui, ei), Qi = Qi.nextSibling, zi = zi.nextSibling
    }

    function OW(ii, ui, Ui) {
      const ei = Ui.getId(ii),
        Ri = Ui.getMeta(ii);
      let Wi = null;
      if (ei > -1 && (Wi = ui.getNode(ei)), null !== Wi && tW(Wi, ii)) return Wi;
      switch (ii.RRNodeType) {
        case wR.Document:
          Wi = new Document;
          break;
        case wR.DocumentType:
          Wi = document.implementation.createDocumentType(ii.name, ii.publicId, ii.systemId);
          break;
        case wR.Element: {
          let ui = ii.tagName.toLowerCase();
          ui = zW[ui] || ui, Wi = Ri && "isSVG" in Ri && (null == Ri ? void 0 : Ri.isSVG) ? document.createElementNS(QW.svg, ui) : document.createElement(ii.tagName);
          break
        }
        case wR.Text:
          Wi = document.createTextNode(ii.data);
          break;
        case wR.Comment:
          Wi = document.createComment(ii.data);
          break;
        case wR.CDATA:
          Wi = document.createCDATASection(ii.data)
      }
      Ri && ui.add(Wi, {
        ...Ri
      });
      try {
        null == YW || YW.add(Wi)
      } catch (mi) {}
      return Wi
    }

    function tW(ii, ui) {
      return ii.nodeType === ui.nodeType && (ii.nodeType !== ii.ELEMENT_NODE || ii.tagName.toUpperCase() === ui.tagName)
    }

    function TW(ii, ui, Ui, ei) {
      const Ri = Ui.getId(ii),
        Wi = ei.getId(ui);
      return -1 !== Ri && Ri === Wi && tW(ii, ui)
    }
    class qW extends eW {
      constructor(ii) {
        super(), Ge(this, "UNSERIALIZED_STARTING_ID", -2), Ge(this, "_unserializedId", this.UNSERIALIZED_STARTING_ID), Ge(this, "mirror", new KW), Ge(this, "scrollData", null), ii && (this.mirror = ii)
      }
      get unserializedId() {
        return this._unserializedId--
      }
      createDocument(ii, ui, Ui) {
        return new qW
      }
      createDocumentType(ii, ui, Ui) {
        const ei = new hW(ii, ui, Ui);
        return ei.ownerDocument = this, ei
      }
      createElement(ii) {
        const ui = ii.toUpperCase();
        let Ui;
        switch (ui) {
          case "AUDIO":
          case "VIDEO":
            Ui = new rW(ui);
            break;
          case "IFRAME":
            Ui = new VW(ui, this.mirror);
            break;
          case "CANVAS":
            Ui = new jW(ui);
            break;
          case "STYLE":
            Ui = new nW(ui);
            break;
          case "DIALOG":
            Ui = new kW(ui);
            break;
          default:
            Ui = new gW(ui)
        }
        return Ui.ownerDocument = this, Ui
      }
      createComment(ii) {
        const ui = new EW(ii);
        return ui.ownerDocument = this, ui
      }
      createCDATASection(ii) {
        const ui = new fW(ii);
        return ui.ownerDocument = this, ui
      }
      createTextNode(ii) {
        const ui = new HW(ii);
        return ui.ownerDocument = this, ui
      }
      destroyTree() {
        this.firstChild = null, this.lastChild = null, this.mirror.reset()
      }
      open() {
        super.open(), this._unserializedId = this.UNSERIALIZED_STARTING_ID
      }
    }
    const hW = RW;
    class gW extends WW {
      constructor() {
        super(...arguments), Ge(this, "inputData", null), Ge(this, "scrollData", null)
      }
    }
    class rW extends mW {}
    class kW extends lW {}
    class jW extends gW {
      constructor() {
        super(...arguments), Ge(this, "rr_dataURL", null), Ge(this, "canvasMutations", [])
      }
      getContext() {
        return null
      }
    }
    class nW extends gW {
      constructor() {
        super(...arguments), Ge(this, "rules", [])
      }
    }
    class VW extends gW {
      constructor(ii, ui) {
        super(ii), Ge(this, "contentDocument", new qW), this.contentDocument.mirror = ui
      }
    }
    const HW = GW,
      EW = IW,
      fW = vW;

    function NW(ii, ui, Ui, ei) {
      let Ri;
      switch (ii.nodeType) {
        case XW.DOCUMENT_NODE:
          ei && "IFRAME" === ei.nodeName ? Ri = ei.contentDocument : (Ri = ui, Ri.compatMode = ii.compatMode);
          break;
        case XW.DOCUMENT_TYPE_NODE: {
          const Ui = ii;
          Ri = ui.createDocumentType(Ui.name, Ui.publicId, Ui.systemId);
          break
        }
        case XW.ELEMENT_NODE: {
          const Ui = ii,
            ei = (Wi = Ui) instanceof HTMLFormElement ? "FORM" : Wi.tagName.toUpperCase();
          Ri = ui.createElement(ei);
          const mi = Ri;
          for (const {
              name: ii,
              value: ui
            }
            of Array.from(Ui.attributes)) mi.attributes[ii] = ui;
          Ui.scrollLeft && (mi.scrollLeft = Ui.scrollLeft), Ui.scrollTop && (mi.scrollTop = Ui.scrollTop);
          break
        }
        case XW.TEXT_NODE:
          Ri = ui.createTextNode(ii.textContent || "");
          break;
        case XW.CDATA_SECTION_NODE:
          Ri = ui.createCDATASection(ii.data);
          break;
        case XW.COMMENT_NODE:
          Ri = ui.createComment(ii.textContent || "");
          break;
        case XW.DOCUMENT_FRAGMENT_NODE:
          Ri = ei.attachShadow({
            mode: "open"
          });
          break;
        default:
          return null
      }
      var Wi;
      let mi = Ui.getMeta(ii);
      return ui instanceof qW && (mi || (mi = cW(Ri, ui.unserializedId), Ui.add(ii, mi)), ui.mirror.add(Ri, {
        ...mi
      })), Ri
    }

    function yW(ii) {
      let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Se,
        Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new qW;
      return function ii(ei, Ri) {
        const Wi = NW(ei, Ui, ui, Ri);
        if (null !== Wi)
          if ("IFRAME" !== (null == Ri ? void 0 : Ri.nodeName) && ei.nodeType !== XW.DOCUMENT_FRAGMENT_NODE && (null == Ri || Ri.appendChild(Wi), Wi.parentNode = Ri, Wi.parentElement = Ri), "IFRAME" === ei.nodeName) {
            const ui = ei.contentDocument;
            ui && ii(ui, Wi)
          } else ei.nodeType !== XW.DOCUMENT_NODE && ei.nodeType !== XW.ELEMENT_NODE && ei.nodeType !== XW.DOCUMENT_FRAGMENT_NODE || (ei.nodeType === XW.ELEMENT_NODE && ei.shadowRoot && ii(ei.shadowRoot, Wi), ei.childNodes.forEach((ui => ii(ui, Wi))))
      }(ii, null), Ui
    }
    class KW {
      constructor() {
        Ge(this, "idNodeMap", new Map), Ge(this, "nodeMetaMap", new WeakMap)
      }
      getId(ii) {
        var ui;
        if (!ii) return -1;
        return (null == (ui = this.getMeta(ii)) ? void 0 : ui.id) ?? -1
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
        this.idNodeMap.delete(ui), ii.childNodes && ii.childNodes.forEach((ii => this.removeNodeFromMap(ii)))
      }
      has(ii) {
        return this.idNodeMap.has(ii)
      }
      hasNode(ii) {
        return this.nodeMetaMap.has(ii)
      }
      add(ii, ui) {
        const Ui = ui.id;
        this.idNodeMap.set(Ui, ii), this.nodeMetaMap.set(ii, ui)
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
    }

    function cW(ii, ui) {
      switch (ii.RRNodeType) {
        case wR.Document:
          return {
            id: ui, type: ii.RRNodeType, childNodes: []
          };
        case wR.DocumentType: {
          const Ui = ii;
          return {
            id: ui,
            type: ii.RRNodeType,
            name: Ui.name,
            publicId: Ui.publicId,
            systemId: Ui.systemId
          }
        }
        case wR.Element:
          return {
            id: ui, type: ii.RRNodeType, tagName: ii.tagName.toLowerCase(), attributes: {}, childNodes: []
          };
        case wR.Text:
        case wR.Comment:
          return {
            id: ui, type: ii.RRNodeType, textContent: ii.textContent || ""
          };
        case wR.CDATA:
          return {
            id: ui, type: ii.RRNodeType, textContent: ""
          }
      }
    }
    const oW = {
        Node: ["childNodes", "parentNode", "parentElement", "textContent", "ownerDocument", "firstChild", "lastChild", "nextSibling", "previousSibling"],
        ShadowRoot: ["host", "styleSheets"],
        Element: ["shadowRoot", "querySelector", "querySelectorAll"],
        MutationObserver: []
      },
      FW = {
        Node: ["contains", "getRootNode"],
        ShadowRoot: ["getSelection"],
        Element: [],
        MutationObserver: ["constructor"]
      },
      xW = {},
      aW = {};

    function AW(ii) {
      if (xW[ii]) return xW[ii];
      const ui = globalThis[ii],
        Ui = ui.prototype,
        ei = ii in oW ? oW[ii] : void 0,
        Ri = Boolean(ei && ei.every((ii => {
          var ui, ei;
          return Boolean(null == (ei = null == (ui = Object.getOwnPropertyDescriptor(Ui, ii)) ? void 0 : ui.get) ? void 0 : ei.toString().includes("[native code]"))
        }))),
        Wi = ii in FW ? FW[ii] : void 0,
        mi = Boolean(Wi && Wi.every((ii => {
          var ui;
          return "function" === typeof Ui[ii] && (null == (ui = Ui[ii]) ? void 0 : ui.toString().includes("[native code]"))
        })));
      if (Ri && mi && !globalThis.Zone) return xW[ii] = ui.prototype, ui.prototype;
      try {
        const ei = document.createElement("iframe");
        ei.style.display = "none", document.body.appendChild(ei);
        const Ri = ei.contentWindow;
        if (!Ri) return ui.prototype;
        const Wi = Ri[ii].prototype;
        if (!Wi) return ei.remove(), Ui;
        const mi = navigator.userAgent;
        return mi.includes("Safari") && !mi.includes("Chrome") ? (ei.classList.add("rr-block"), ei.setAttribute("__rrwebUntaintedMutationObserver", ""), aW[ii] = () => ei.remove()) : ei.remove(), xW[ii] = Wi
      } catch {
        return Ui
      }
    }
    const MW = {};

    function bW(ii, ui, Ui) {
      var ei, Ri;
      const Wi = null == (ei = MW[ii]) ? void 0 : ei[Ui];
      if (Wi) return Wi.call(ui);
      const mi = AW(ii),
        li = null == (Ri = Object.getOwnPropertyDescriptor(mi, Ui)) ? void 0 : Ri.get;
      return li ? ((MW[ii] || (MW[ii] = {}))[Ui] = li, li.call(ui)) : ui[Ui]
    }
    const JW = {};

    function wW(ii, ui, Ui) {
      const ei = `${ii}.${String(Ui)}`;
      if (JW[ei]) return JW[ei].bind(ui);
      const Ri = AW(ii)[Ui];
      return "function" !== typeof Ri ? ui[Ui] : (JW[ei] = Ri, Ri.bind(ui))
    }

    function BW() {
      return [AW("MutationObserver").constructor, aW.MutationObserver ?? (() => {})]
    }
    let pW = Date.now;

    function LW(ii, ui, Ui) {
      try {
        if (!(ui in ii)) return () => {};
        const ei = ii[ui],
          Ri = Ui(ei);
        return "function" === typeof Ri && (Ri.prototype = Ri.prototype || {}, Object.defineProperties(Ri, {
          __rrweb_original__: {
            enumerable: !1,
            value: ei
          }
        })), ii[ui] = Ri, () => {
          ii[ui] = ei
        }
      } catch {
        return () => {}
      }
    }
    /[1-9][0-9]{12}/.test(Date.now().toString()) || (pW = () => (new Date).getTime());
    const CW = {
      ownerDocument: function(ii) {
        return bW("Node", ii, "ownerDocument")
      },
      childNodes: function(ii) {
        return bW("Node", ii, "childNodes")
      },
      parentNode: function(ii) {
        return bW("Node", ii, "parentNode")
      },
      parentElement: function(ii) {
        return bW("Node", ii, "parentElement")
      },
      textContent: function(ii) {
        return bW("Node", ii, "textContent")
      },
      firstChild: function(ii) {
        return bW("Node", ii, "firstChild")
      },
      lastChild: function(ii) {
        return bW("Node", ii, "lastChild")
      },
      nextSibling: function(ii) {
        return bW("Node", ii, "nextSibling")
      },
      previousSibling: function(ii) {
        return bW("Node", ii, "previousSibling")
      },
      contains: function(ii, ui) {
        return wW("Node", ii, "contains")(ui)
      },
      getRootNode: function(ii) {
        return wW("Node", ii, "getRootNode")()
      },
      host: function(ii) {
        return ii && "host" in ii ? bW("ShadowRoot", ii, "host") : null
      },
      styleSheets: function(ii) {
        return ii.styleSheets
      },
      shadowRoot: function(ii) {
        return ii && "shadowRoot" in ii ? bW("Element", ii, "shadowRoot") : null
      },
      querySelector: function(ii, ui) {
        return bW("Element", ii, "querySelector")(ui)
      },
      querySelectorAll: function(ii, ui) {
        return bW("Element", ii, "querySelectorAll")(ui)
      },
      nowTimestamp: pW,
      mutationObserverCtor: BW,
      patch: LW
    };

    function im(ii, ui) {
      let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : document;
      const ei = {
        capture: !0,
        passive: !0
      };
      return Ui.addEventListener(ii, ui, ei), () => Ui.removeEventListener(ii, ui, ei)
    }
    const um = "Please stop import mirror directly. Instead of that,\r\nnow you can use replayer.getMirror() to access the mirror instance of a replayer,\r\nor you can use record.mirror to access the mirror instance during recording.";
    let Um = {
      map: {},
      getId: () => (console.error(um), -1),
      getNode: () => (console.error(um), null),
      removeNodeFromMap() {
        console.error(um)
      },
      has: () => (console.error(um), !1),
      reset() {
        console.error(um)
      }
    };

    function em(ii, ui) {
      let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        ei = null,
        Ri = 0;
      return function() {
        for (var Wi = arguments.length, mi = new Array(Wi), li = 0; li < Wi; li++) mi[li] = arguments[li];
        const Gi = Date.now();
        Ri || !1 !== Ui.leading || (Ri = Gi);
        const Ii = ui - (Gi - Ri),
          vi = this;
        Ii <= 0 || Ii > ui ? (ei && (clearTimeout(ei), ei = null), Ri = Gi, ii.apply(vi, mi)) : ei || !1 === Ui.trailing || (ei = setTimeout((() => {
          Ri = !1 === Ui.leading ? 0 : Date.now(), ei = null, ii.apply(vi, mi)
        }), Ii))
      }
    }

    function Rm(ii, ui, Ui, ei) {
      let Ri = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : window;
      const Wi = Ri.Object.getOwnPropertyDescriptor(ii, ui);
      return Ri.Object.defineProperty(ii, ui, ei ? Ui : {
        set(ii) {
          setTimeout((() => {
            Ui.set.call(this, ii)
          }), 0), Wi && Wi.set && Wi.set.call(this, ii)
        }
      }), () => Rm(ii, ui, Wi || {}, !0)
    }

    function Wm(ii) {
      var ui, Ui, ei, Ri;
      const Wi = ii.document;
      return {
        left: Wi.scrollingElement ? Wi.scrollingElement.scrollLeft : void 0 !== ii.pageXOffset ? ii.pageXOffset : Wi.documentElement.scrollLeft || (null == Wi ? void 0 : Wi.body) && (null == (ui = CW.parentElement(Wi.body)) ? void 0 : ui.scrollLeft) || (null == (Ui = null == Wi ? void 0 : Wi.body) ? void 0 : Ui.scrollLeft) || 0,
        top: Wi.scrollingElement ? Wi.scrollingElement.scrollTop : void 0 !== ii.pageYOffset ? ii.pageYOffset : (null == Wi ? void 0 : Wi.documentElement.scrollTop) || (null == Wi ? void 0 : Wi.body) && (null == (ei = CW.parentElement(Wi.body)) ? void 0 : ei.scrollTop) || (null == (Ri = null == Wi ? void 0 : Wi.body) ? void 0 : Ri.scrollTop) || 0
      }
    }

    function mm() {
      return window.innerHeight || document.documentElement && document.documentElement.clientHeight || document.body && document.body.clientHeight
    }

    function lm() {
      return window.innerWidth || document.documentElement && document.documentElement.clientWidth || document.body && document.body.clientWidth
    }

    function Gm(ii) {
      if (!ii) return null;
      return ii.nodeType === ii.ELEMENT_NODE ? ii : CW.parentElement(ii)
    }

    function Im(ii, ui, Ui, ei) {
      if (!ii) return !1;
      const Ri = Gm(ii);
      if (!Ri) return !1;
      try {
        if ("string" === typeof ui) {
          if (Ri.classList.contains(ui)) return !0;
          if (ei && null !== Ri.closest("." + ui)) return !0
        } else if (Wu(Ri, ui, ei)) return !0
      } catch (Wi) {}
      if (Ui) {
        if (Ri.matches(Ui)) return !0;
        if (ei && null !== Ri.closest(Ui)) return !0
      }
      return !1
    }

    function Sm(ii, ui) {
      return -1 !== ui.getId(ii)
    }

    function Pm(ii, ui, Ui) {
      return !("TITLE" !== ii.tagName || !Ui.headTitleMutations) || -2 === ui.getId(ii)
    }

    function Dm(ii, ui) {
      if (Oi(ii)) return !1;
      const Ui = ui.getId(ii);
      if (!ui.has(Ui)) return !0;
      const ei = CW.parentNode(ii);
      return (!ei || ei.nodeType !== ii.DOCUMENT_NODE) && (!ei || Dm(ei, ui))
    }

    function Zm(ii) {
      return Boolean(ii.changedTouches)
    }

    function Xm() {
      let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
      "NodeList" in ii && !ii.NodeList.prototype.forEach && (ii.NodeList.prototype.forEach = Array.prototype.forEach), "DOMTokenList" in ii && !ii.DOMTokenList.prototype.forEach && (ii.DOMTokenList.prototype.forEach = Array.prototype.forEach)
    }

    function Qm(ii) {
      const ui = {},
        Ui = (ii, Ui) => {
          const ei = {
            value: ii,
            parent: Ui,
            children: []
          };
          return ui[ii.node.id] = ei, ei
        },
        ei = [];
      for (const Ri of ii) {
        const {
          nextId: ii,
          parentId: Wi
        } = Ri;
        if (ii && ii in ui) {
          const Wi = ui[ii];
          if (Wi.parent) {
            const ii = Wi.parent.children.indexOf(Wi);
            Wi.parent.children.splice(ii, 0, Ui(Ri, Wi.parent))
          } else {
            const ii = ei.indexOf(Wi);
            ei.splice(ii, 0, Ui(Ri, null))
          }
        } else if (Wi in ui) {
          const ii = ui[Wi];
          ii.children.push(Ui(Ri, ii))
        } else ei.push(Ui(Ri, null))
      }
      return ei
    }

    function zm(ii, ui) {
      ui(ii.value);
      for (let Ui = ii.children.length - 1; Ui >= 0; Ui--) zm(ii.children[Ui], ui)
    }

    function Ym(ii, ui) {
      return Boolean("IFRAME" === ii.nodeName && ui.getMeta(ii))
    }

    function dm(ii, ui) {
      return Boolean("LINK" === ii.nodeName && ii.nodeType === ii.ELEMENT_NODE && ii.getAttribute && "stylesheet" === ii.getAttribute("rel") && ui.getMeta(ii))
    }

    function sm(ii, ui) {
      var Ui, ei;
      const Ri = null == (ei = null == (Ui = ii.ownerDocument) ? void 0 : Ui.defaultView) ? void 0 : ei.frameElement;
      if (!Ri || Ri === ui) return {
        x: 0,
        y: 0,
        relativeScale: 1,
        absoluteScale: 1
      };
      const Wi = Ri.getBoundingClientRect(),
        mi = sm(Ri, ui),
        li = Wi.height / Ri.clientHeight;
      return {
        x: Wi.x * mi.relativeScale + mi.x,
        y: Wi.y * mi.relativeScale + mi.y,
        relativeScale: li,
        absoluteScale: mi.absoluteScale * li
      }
    }

    function Om(ii) {
      return !!ii && (ii instanceof UW && "shadowRoot" in ii ? Boolean(ii.shadowRoot) : Boolean(CW.shadowRoot(ii)))
    }

    function tm(ii, ui) {
      const Ui = null == ii ? void 0 : ii[ui[0]];
      return Ui ? 1 === ui.length ? Ui : tm(Ui.cssRules, ui.slice(1)) : null
    }

    function Tm(ii) {
      const ui = [...ii],
        Ui = ui.pop();
      return {
        positions: ui,
        index: Ui
      }
    }

    function qm(ii) {
      const ui = new Set,
        Ui = [];
      for (let ei = ii.length; ei--;) {
        const Ri = ii[ei];
        ui.has(Ri.id) || (Ui.push(Ri), ui.add(Ri.id))
      }
      return Ui
    }
    "undefined" !== typeof window && window.Proxy && window.Reflect && (Um = new Proxy(Um, {
      get: (ii, ui, Ui) => ("map" === ui && console.error(um), Reflect.get(ii, ui, Ui))
    }));
    class hm {
      constructor() {
        Wi(this, "id", 1), Wi(this, "styleIDMap", new WeakMap), Wi(this, "idStyleMap", new Map)
      }
      getId(ii) {
        return this.styleIDMap.get(ii) ?? -1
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
    }

    function gm(ii) {
      var ui;
      let Ui = null;
      return "getRootNode" in ii && (null == (ui = CW.getRootNode(ii)) ? void 0 : ui.nodeType) === Node.DOCUMENT_FRAGMENT_NODE && CW.host(CW.getRootNode(ii)) && (Ui = CW.host(CW.getRootNode(ii))), Ui
    }

    function rm(ii) {
      let ui, Ui = ii;
      for (; ui = gm(Ui);) Ui = ui;
      return Ui
    }

    function km(ii) {
      const ui = CW.ownerDocument(ii);
      if (!ui) return !1;
      const Ui = rm(ii);
      return CW.contains(ui, Ui)
    }

    function jm(ii) {
      const ui = CW.ownerDocument(ii);
      return !!ui && (CW.contains(ui, ii) || km(ii))
    }
    Symbol.toStringTag;
    var nm = (ii => (ii[ii.DomContentLoaded = 0] = "DomContentLoaded", ii[ii.Load = 1] = "Load", ii[ii.FullSnapshot = 2] = "FullSnapshot", ii[ii.IncrementalSnapshot = 3] = "IncrementalSnapshot", ii[ii.Meta = 4] = "Meta", ii[ii.Custom = 5] = "Custom", ii[ii.Plugin = 6] = "Plugin", ii[ii.Asset = 7] = "Asset", ii))(nm || {}),
      Vm = (ii => (ii[ii.Mutation = 0] = "Mutation", ii[ii.MouseMove = 1] = "MouseMove", ii[ii.MouseInteraction = 2] = "MouseInteraction", ii[ii.Scroll = 3] = "Scroll", ii[ii.ViewportResize = 4] = "ViewportResize", ii[ii.Input = 5] = "Input", ii[ii.TouchMove = 6] = "TouchMove", ii[ii.MediaInteraction = 7] = "MediaInteraction", ii[ii.StyleSheetRule = 8] = "StyleSheetRule", ii[ii.CanvasMutation = 9] = "CanvasMutation", ii[ii.Font = 10] = "Font", ii[ii.Log = 11] = "Log", ii[ii.Drag = 12] = "Drag", ii[ii.StyleDeclaration = 13] = "StyleDeclaration", ii[ii.Selection = 14] = "Selection", ii[ii.AdoptedStyleSheet = 15] = "AdoptedStyleSheet", ii[ii.CustomElement = 16] = "CustomElement", ii))(Vm || {}),
      Hm = (ii => (ii[ii.MouseUp = 0] = "MouseUp", ii[ii.MouseDown = 1] = "MouseDown", ii[ii.Click = 2] = "Click", ii[ii.ContextMenu = 3] = "ContextMenu", ii[ii.DblClick = 4] = "DblClick", ii[ii.Focus = 5] = "Focus", ii[ii.Blur = 6] = "Blur", ii[ii.TouchStart = 7] = "TouchStart", ii[ii.TouchMove_Departed = 8] = "TouchMove_Departed", ii[ii.TouchEnd = 9] = "TouchEnd", ii[ii.TouchCancel = 10] = "TouchCancel", ii))(Hm || {}),
      Em = (ii => (ii[ii.Mouse = 0] = "Mouse", ii[ii.Pen = 1] = "Pen", ii[ii.Touch = 2] = "Touch", ii))(Em || {}),
      fm = (ii => (ii[ii["2D"] = 0] = "2D", ii[ii.WebGL = 1] = "WebGL", ii[ii.WebGL2 = 2] = "WebGL2", ii))(fm || {}),
      Nm = (ii => (ii[ii.Play = 0] = "Play", ii[ii.Pause = 1] = "Pause", ii[ii.Seeked = 2] = "Seeked", ii[ii.VolumeChange = 3] = "VolumeChange", ii[ii.RateChange = 4] = "RateChange", ii))(Nm || {}),
      ym = (ii => (ii.Start = "start", ii.Pause = "pause", ii.Resume = "resume", ii.Resize = "resize", ii.Finish = "finish", ii.FullsnapshotRebuilded = "fullsnapshot-rebuilded", ii.LoadStylesheetStart = "load-stylesheet-start", ii.LoadStylesheetEnd = "load-stylesheet-end", ii.SkipStart = "skip-start", ii.SkipEnd = "skip-end", ii.MouseInteraction = "mouse-interaction", ii.EventCast = "event-cast", ii.CustomEvent = "custom-event", ii.Flush = "flush", ii.StateChange = "state-change", ii.PlayBack = "play-back", ii.Destroy = "destroy", ii))(ym || {}),
      Km = (ii => (ii[ii.Document = 0] = "Document", ii[ii.DocumentType = 1] = "DocumentType", ii[ii.Element = 2] = "Element", ii[ii.Text = 3] = "Text", ii[ii.CDATA = 4] = "CDATA", ii[ii.Comment = 5] = "Comment", ii))(Km || {});
    const cm = (ii, ui) => `${ii}@${ui}`;
    class om {
      constructor() {
        Wi(this, "frozen", !1), Wi(this, "locked", !1), Wi(this, "texts", []), Wi(this, "attributes", []), Wi(this, "attributeMap", new WeakMap), Wi(this, "removes", []), Wi(this, "mapRemoves", []), Wi(this, "movedMap", {}), Wi(this, "addedSet", new Set), Wi(this, "movedSet", new Set), Wi(this, "droppedSet", new Set), Wi(this, "removesSubTreeCache", new Set), Wi(this, "mutationCb"), Wi(this, "blockClass"), Wi(this, "blockSelector"), Wi(this, "maskTextClass"), Wi(this, "maskTextSelector"), Wi(this, "inlineStylesheet"), Wi(this, "maskInputOptions"), Wi(this, "maskTextFn"), Wi(this, "maskInputFn"), Wi(this, "keepIframeSrcFn"), Wi(this, "recordCanvas"), Wi(this, "inlineImages"), Wi(this, "slimDOMOptions"), Wi(this, "dataURLOptions"), Wi(this, "doc"), Wi(this, "mirror"), Wi(this, "iframeManager"), Wi(this, "stylesheetManager"), Wi(this, "shadowDomManager"), Wi(this, "canvasManager"), Wi(this, "processedNodeManager"), Wi(this, "unattachedDoc"), Wi(this, "processMutations", (ii => {
          ii.forEach(this.processMutation), this.emit()
        })), Wi(this, "emit", (() => {
          if (this.frozen || this.locked) return;
          const ii = [],
            ui = new Set;
          for (; this.mapRemoves.length;) this.mirror.removeNodeFromMap(this.mapRemoves.shift());
          for (const Si of this.movedSet) {
            const ii = CW.parentNode(Si);
            this.removesSubTreeCache.has(ii) && !this.movedSet.has(ii) || this.addedSet.add(Si)
          }
          let Ui = null,
            ei = null,
            Ri = -1,
            Wi = null,
            mi = !1;
          const li = new Set,
            Gi = this.addedSet.values();
          let Ii = Gi.next();
          for (; this.addedSet.size;) {
            if (null !== Ui && this.addedSet.has(CW.previousSibling(Ui))) Wi = Ui, Ui = CW.previousSibling(Ui);
            else {
              for (this.addedSet.has(Ii.value) || (Ii = Gi.next()), Ui = Ii.value; ei = CW.parentNode(Ui), this.addedSet.has(ei);) Ui = ei;
              if (li.has(ei)) ei = null;
              else if (ei) {
                if (jm(ei) ? (mi = xm(this.droppedSet, ei) || this.removesSubTreeCache.has(ei), mi && xm(this.movedSet, Ui) && (mi = !1)) : mi = !0, this.addedSet.has(CW.lastChild(ei))) Ui = CW.lastChild(ei), Wi = null;
                else
                  for (; Wi = CW.nextSibling(Ui), this.addedSet.has(Wi);) Ui = Wi;
                if (Ri = Oi(ei) ? this.mirror.getId(gm(Ui)) : this.mirror.getId(ei), -1 === Ri && ei.nodeType === Node.DOCUMENT_FRAGMENT_NODE) {
                  const ii = CW.host(ei);
                  Ri = this.mirror.getId(ii)
                }
              }
            }
            if (this.addedSet.delete(Ui), !ei || -1 === Ri) {
              li.add(Ui);
              continue
            }
            if (mi) {
              this.droppedSet.add(Ui);
              continue
            }
            let vi = !1;
            if (Ui.nodeType === Node.TEXT_NODE) {
              const ii = ei.tagName;
              if ("TEXTAREA" === ii) continue;
              "STYLE" === ii && ui.has(Ri) && (vi = !0)
            }
            let Si = Wi ? this.mirror.getId(Wi) : null;
            for (; - 2 === Si;) Wi = Wi && CW.nextSibling(Wi), Si = Wi && this.mirror.getId(Wi);
            if (-1 === Si) {
              console.warn("Couldn't record new node. Couldn't find mirror id for nextSibling:", Wi), Ui = null;
              continue
            }
            const Pi = vu(Ui, {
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
              slimDOMOptions: this.slimDOMOptions,
              dataURLOptions: this.dataURLOptions,
              recordCanvas: this.recordCanvas,
              inlineImages: this.inlineImages,
              onSerialize: ii => {
                Ym(ii, this.mirror) && this.iframeManager.addIframe(ii), dm(ii, this.mirror) && this.stylesheetManager.trackLinkElement(ii), Om(Ui) && this.shadowDomManager.addShadowRoot(CW.shadowRoot(Ui), this.doc)
              },
              onIframeLoad: (ii, ui) => {
                this.iframeManager.attachIframe(ii, ui), this.shadowDomManager.observeAttachShadow(ii)
              },
              onStylesheetLoad: (ii, ui) => {
                this.stylesheetManager.attachLinkElement(ii, ui)
              },
              cssCaptured: vi
            });
            Pi && (ii.push({
              parentId: Ri,
              nextId: Si,
              node: Pi
            }), ui.add(Pi.id))
          }
          const vi = {
            texts: this.texts.map((ii => {
              const ui = ii.node,
                Ui = CW.parentNode(ui);
              return Ui && "TEXTAREA" === Ui.tagName && this.genTextAreaValueMutation(Ui), {
                id: this.mirror.getId(ui),
                value: ii.value
              }
            })).filter((ii => !ui.has(ii.id))).filter((ii => this.mirror.has(ii.id))),
            attributes: this.attributes.map((ii => {
              const {
                attributes: ui
              } = ii;
              if ("string" === typeof ui.style) {
                const Ui = JSON.stringify(ii.styleDiff),
                  ei = JSON.stringify(ii._unchangedStyles);
                Ui.length < ui.style.length && (Ui + ei).split("var(").length === ui.style.split("var(").length && (ui.style = ii.styleDiff)
              }
              return {
                id: this.mirror.getId(ii.node),
                attributes: ui
              }
            })).filter((ii => !ui.has(ii.id))).filter((ii => this.mirror.has(ii.id))),
            removes: this.removes,
            adds: ii
          };
          (vi.texts.length || vi.attributes.length || vi.removes.length || vi.adds.length) && (this.texts = [], this.attributes = [], this.attributeMap = new WeakMap, this.removes = [], this.addedSet = new Set, this.movedSet = new Set, this.droppedSet = new Set, this.removesSubTreeCache = new Set, this.movedMap = {}, this.mutationCb(vi))
        })), Wi(this, "genTextAreaValueMutation", (ii => {
          let ui = this.attributeMap.get(ii);
          ui || (ui = {
            node: ii,
            attributes: {},
            styleDiff: {},
            _unchangedStyles: {}
          }, this.attributes.push(ui), this.attributeMap.set(ii, ui));
          const Ui = Array.from(CW.childNodes(ii), (ii => CW.textContent(ii) || "")).join("");
          ui.attributes.value = ki({
            element: ii,
            maskInputOptions: this.maskInputOptions,
            tagName: ii.tagName,
            type: Vi(ii),
            value: Ui,
            maskInputFn: this.maskInputFn
          })
        })), Wi(this, "processMutation", (ii => {
          if (!Pm(ii.target, this.mirror, this.slimDOMOptions)) switch (ii.type) {
            case "characterData": {
              const ui = CW.textContent(ii.target);
              Im(ii.target, this.blockClass, this.blockSelector, !1) || ui === ii.oldValue || this.texts.push({
                value: mu(ii.target, this.maskTextClass, this.maskTextSelector, !0) && ui ? this.maskTextFn ? this.maskTextFn(ui, Gm(ii.target)) : ui.replace(/[\S]/g, "*") : ui,
                node: ii.target
              });
              break
            }
            case "attributes": {
              const Ui = ii.target,
                ei = ji(Ui.tagName);
              let Ri = ii.attributeName,
                Wi = ii.target.getAttribute(Ri);
              if ("value" === Ri) {
                const ii = Vi(Ui);
                Wi = ki({
                  element: Ui,
                  maskInputOptions: this.maskInputOptions,
                  tagName: Ui.tagName,
                  type: ii,
                  value: Wi,
                  maskInputFn: this.maskInputFn
                })
              }
              if (Im(ii.target, this.blockClass, this.blockSelector, !1) || Wi === ii.oldValue) return;
              let mi = this.attributeMap.get(ii.target);
              if ("iframe" === ei && "src" === Ri && !this.keepIframeSrcFn(Wi)) {
                if (Ui.contentDocument) return;
                Ri = "rr_src"
              }
              if (mi || (mi = {
                  node: ii.target,
                  attributes: {},
                  styleDiff: {},
                  _unchangedStyles: {}
                }, this.attributes.push(mi), this.attributeMap.set(ii.target, mi)), "type" === Ri && "input" === ei && "password" === (ii.oldValue || "").toLowerCase() && Ui.setAttribute("data-rr-is-password", "true"), !Ru(ei, Ri))
                if (mi.attributes[Ri] = eu(this.doc, ei, ji(Ri), Wi), "style" === Ri) {
                  if (!this.unattachedDoc) try {
                    this.unattachedDoc = document.implementation.createHTMLDocument()
                  } catch (ui) {
                    this.unattachedDoc = this.doc
                  }
                  const ei = this.unattachedDoc.createElement("span");
                  ii.oldValue && ei.setAttribute("style", ii.oldValue);
                  for (const ii of Array.from(Ui.style)) {
                    const ui = Ui.style.getPropertyValue(ii),
                      Ri = Ui.style.getPropertyPriority(ii);
                    ui !== ei.style.getPropertyValue(ii) || Ri !== ei.style.getPropertyPriority(ii) ? mi.styleDiff[ii] = "" === Ri ? ui : [ui, Ri] : mi._unchangedStyles[ii] = [ui, Ri]
                  }
                  for (const ii of Array.from(ei.style)) "" === Ui.style.getPropertyValue(ii) && (mi.styleDiff[ii] = !1)
                } else "open" === Ri && "DIALOG" === Ui.tagName && (Ui.matches("dialog:modal") ? mi.attributes.rr_open_mode = "modal" : mi.attributes.rr_open_mode = "non-modal");
              break
            }
            case "childList":
              if (Im(ii.target, this.blockClass, this.blockSelector, !0)) return;
              if ("TEXTAREA" === ii.target.tagName) return void this.genTextAreaValueMutation(ii.target);
              ii.addedNodes.forEach((ui => this.genAdds(ui, ii.target))), ii.removedNodes.forEach((ui => {
                const Ui = this.mirror.getId(ui),
                  ei = Oi(ii.target) ? this.mirror.getId(CW.host(ii.target)) : this.mirror.getId(ii.target);
                Im(ii.target, this.blockClass, this.blockSelector, !1) || Pm(ui, this.mirror, this.slimDOMOptions) || !Sm(ui, this.mirror) || (this.addedSet.has(ui) ? (Fm(this.addedSet, ui), this.droppedSet.add(ui)) : this.addedSet.has(ii.target) && -1 === Ui || Dm(ii.target, this.mirror) || (this.movedSet.has(ui) && this.movedMap[cm(Ui, ei)] ? Fm(this.movedSet, ui) : (this.removes.push({
                  parentId: ei,
                  id: Ui,
                  isShadow: !(!Oi(ii.target) || !ti(ii.target)) || void 0
                }), function(ii, ui) {
                  const Ui = [ii];
                  for (; Ui.length;) {
                    const ii = Ui.pop();
                    ui.has(ii) || (ui.add(ii), CW.childNodes(ii).forEach((ii => Ui.push(ii))))
                  }
                }(ui, this.removesSubTreeCache))), this.mapRemoves.push(ui))
              }))
          }
        })), Wi(this, "genAdds", ((ii, ui) => {
          if (!this.processedNodeManager.inOtherBuffer(ii, this) && !this.addedSet.has(ii) && !this.movedSet.has(ii)) {
            if (this.mirror.hasNode(ii)) {
              if (Pm(ii, this.mirror, this.slimDOMOptions)) return;
              this.movedSet.add(ii);
              let Ui = null;
              ui && this.mirror.hasNode(ui) && (Ui = this.mirror.getId(ui)), Ui && -1 !== Ui && (this.movedMap[cm(this.mirror.getId(ii), Ui)] = !0)
            } else this.addedSet.add(ii), this.droppedSet.delete(ii);
            Im(ii, this.blockClass, this.blockSelector, !1) || (CW.childNodes(ii).forEach((ii => this.genAdds(ii))), Om(ii) && CW.childNodes(CW.shadowRoot(ii)).forEach((ui => {
              this.processedNodeManager.add(ui, this), this.genAdds(ui, ii)
            })))
          }
        }))
      }
      init(ii) {
        ["mutationCb", "blockClass", "blockSelector", "maskTextClass", "maskTextSelector", "inlineStylesheet", "maskInputOptions", "maskTextFn", "maskInputFn", "keepIframeSrcFn", "recordCanvas", "inlineImages", "slimDOMOptions", "dataURLOptions", "doc", "mirror", "iframeManager", "stylesheetManager", "shadowDomManager", "canvasManager", "processedNodeManager"].forEach((ui => {
          this[ui] = ii[ui]
        }))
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
        this.shadowDomManager.reset(), this.canvasManager.reset()
      }
    }

    function Fm(ii, ui) {
      ii.delete(ui), CW.childNodes(ui).forEach((ui => Fm(ii, ui)))
    }

    function xm(ii, ui) {
      return 0 !== ii.size && am(ii, ui)
    }

    function am(ii, ui) {
      if (ii.has(ui)) return !0;
      const Ui = CW.parentNode(ui);
      return !!Ui && am(ii, Ui)
    }
    let Am;
    const Mm = ii => {
        if (!Am) return ii;
        return function() {
          try {
            return ii(...arguments)
          } catch (ui) {
            if (Am && !0 === Am(ui)) return;
            throw ui
          }
        }
      },
      bm = [];

    function Jm(ii) {
      try {
        if ("composedPath" in ii) {
          const ui = ii.composedPath();
          if (ui.length) return ui[0]
        } else if ("path" in ii && ii.path.length) return ii.path[0]
      } catch {}
      return ii && ii.target
    }

    function wm(ii, ui) {
      const Ui = new om;
      bm.push(Ui), Ui.init(ii);
      const [ei, Ri] = BW(), Wi = new ei(Mm(Ui.processMutations.bind(Ui)));
      return Wi.observe(ui, {
        attributes: !0,
        attributeOldValue: !0,
        characterData: !0,
        characterDataOldValue: !0,
        childList: !0,
        subtree: !0
      }), [Wi, Ri]
    }

    function Bm(ii) {
      let {
        mouseInteractionCb: ui,
        doc: Ui,
        mirror: ei,
        blockClass: Ri,
        blockSelector: Wi,
        sampling: mi
      } = ii;
      if (!1 === mi.mouseInteraction) return () => {};
      const li = !0 === mi.mouseInteraction || void 0 === mi.mouseInteraction ? {} : mi.mouseInteraction,
        Gi = [];
      let Ii = null;
      return Object.keys(Hm).filter((ii => Number.isNaN(Number(ii)) && !ii.endsWith("_Departed") && !1 !== li[ii])).forEach((ii => {
        let mi = ji(ii);
        const li = (ii => Ui => {
          const mi = Jm(Ui);
          if (Im(mi, Ri, Wi, !0)) return;
          let li = null,
            Gi = ii;
          if ("pointerType" in Ui) {
            switch (Ui.pointerType) {
              case "mouse":
                li = Em.Mouse;
                break;
              case "touch":
                li = Em.Touch;
                break;
              case "pen":
                li = Em.Pen
            }
            li === Em.Touch ? Hm[ii] === Hm.MouseDown ? Gi = "TouchStart" : Hm[ii] === Hm.MouseUp && (Gi = "TouchEnd") : Em.Pen
          } else Zm(Ui) && (li = Em.Touch);
          null !== li ? (Ii = li, (Gi.startsWith("Touch") && li === Em.Touch || Gi.startsWith("Mouse") && li === Em.Mouse) && (li = null)) : Hm[ii] === Hm.Click && (li = Ii, Ii = null);
          const vi = Zm(Ui) ? Ui.changedTouches[0] : Ui;
          if (!vi) return;
          const Si = ei.getId(mi),
            {
              clientX: Pi,
              clientY: Di
            } = vi;
          Mm(ui)({
            type: Hm[Gi],
            id: Si,
            x: Pi,
            y: Di,
            ...null !== li && {
              pointerType: li
            }
          })
        })(ii);
        if (window.PointerEvent) switch (Hm[ii]) {
          case Hm.MouseDown:
          case Hm.MouseUp:
            mi = mi.replace("mouse", "pointer");
            break;
          case Hm.TouchStart:
          case Hm.TouchEnd:
            return
        }
        Gi.push(im(mi, li, Ui))
      })), Mm((() => {
        Gi.forEach((ii => ii()))
      }))
    }

    function pm(ii) {
      let {
        scrollCb: ui,
        doc: Ui,
        mirror: ei,
        blockClass: Ri,
        blockSelector: Wi,
        sampling: mi
      } = ii;
      const li = Mm(em(Mm((ii => {
        const mi = Jm(ii);
        if (!mi || Im(mi, Ri, Wi, !0)) return;
        const li = ei.getId(mi);
        if (mi === Ui && Ui.defaultView) {
          const ii = Wm(Ui.defaultView);
          ui({
            id: li,
            x: ii.left,
            y: ii.top
          })
        } else ui({
          id: li,
          x: mi.scrollLeft,
          y: mi.scrollTop
        })
      })), mi.scroll || 100));
      return im("scroll", li, Ui)
    }
    const Lm = ["INPUT", "TEXTAREA", "SELECT"],
      Cm = new WeakMap;

    function il(ii) {
      return function ii(ui, Ui) {
        if (Rl("CSSGroupingRule") && ui.parentRule instanceof CSSGroupingRule || Rl("CSSMediaRule") && ui.parentRule instanceof CSSMediaRule || Rl("CSSSupportsRule") && ui.parentRule instanceof CSSSupportsRule || Rl("CSSConditionRule") && ui.parentRule instanceof CSSConditionRule) {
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

    function ul(ii, ui, Ui) {
      let ei, Ri;
      return ii ? (ii.ownerNode ? ei = ui.getId(ii.ownerNode) : Ri = Ui.getId(ii), {
        styleId: Ri,
        id: ei
      }) : {}
    }

    function Ul(ii, ui) {
      let {
        mirror: Ui,
        stylesheetManager: ei
      } = ii;
      var Ri, Wi, mi;
      let li = null;
      li = "#document" === ui.nodeName ? Ui.getId(ui) : Ui.getId(CW.host(ui));
      const Gi = "#document" === ui.nodeName ? null == (Ri = ui.defaultView) ? void 0 : Ri.Document : null == (mi = null == (Wi = ui.ownerDocument) ? void 0 : Wi.defaultView) ? void 0 : mi.ShadowRoot,
        Ii = (null == Gi ? void 0 : Gi.prototype) ? Object.getOwnPropertyDescriptor(null == Gi ? void 0 : Gi.prototype, "adoptedStyleSheets") : void 0;
      return null !== li && -1 !== li && Gi && Ii ? (Object.defineProperty(ui, "adoptedStyleSheets", {
        configurable: Ii.configurable,
        enumerable: Ii.enumerable,
        get() {
          var ii;
          return null == (ii = Ii.get) ? void 0 : ii.call(this)
        },
        set(ii) {
          var ui;
          const Ui = null == (ui = Ii.set) ? void 0 : ui.call(this, ii);
          if (null !== li && -1 !== li) try {
            ei.adoptStyleSheets(ii, li)
          } catch (Ri) {}
          return Ui
        }
      }), Mm((() => {
        Object.defineProperty(ui, "adoptedStyleSheets", {
          configurable: Ii.configurable,
          enumerable: Ii.enumerable,
          get: Ii.get,
          set: Ii.set
        })
      }))) : () => {}
    }

    function el(ii) {
      let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const Ui = ii.doc.defaultView;
      if (!Ui) return () => {};
      let ei;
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
      let Ri = () => {};
      ii.recordDOM && ([ei, Ri] = wm(ii, ii.doc));
      const Wi = function(ii) {
          let {
            mousemoveCb: ui,
            sampling: Ui,
            doc: ei,
            mirror: Ri
          } = ii;
          if (!1 === Ui.mousemove) return () => {};
          const Wi = "number" === typeof Ui.mousemove ? Ui.mousemove : 50,
            mi = "number" === typeof Ui.mousemoveCallback ? Ui.mousemoveCallback : 500;
          let li, Gi = [];
          const Ii = em(Mm((ii => {
              const Ui = Date.now() - li;
              ui(Gi.map((ii => (ii.timeOffset -= Ui, ii))), ii), Gi = [], li = null
            })), mi),
            vi = Mm(em(Mm((ii => {
              const ui = Jm(ii),
                {
                  clientX: Ui,
                  clientY: ei
                } = Zm(ii) ? ii.changedTouches[0] : ii;
              li || (li = pW()), Gi.push({
                x: Ui,
                y: ei,
                id: Ri.getId(ui),
                timeOffset: pW() - li
              }), Ii("undefined" !== typeof DragEvent && ii instanceof DragEvent ? Vm.Drag : ii instanceof MouseEvent ? Vm.MouseMove : Vm.TouchMove)
            })), Wi, {
              trailing: !1
            })),
            Si = [im("mousemove", vi, ei), im("touchmove", vi, ei), im("drag", vi, ei)];
          return Mm((() => {
            Si.forEach((ii => ii()))
          }))
        }(ii),
        mi = Bm(ii),
        li = pm(ii),
        Gi = function(ii, ui) {
          let {
            viewportResizeCb: Ui
          } = ii, {
            win: ei
          } = ui, Ri = -1, Wi = -1;
          return im("resize", Mm(em(Mm((() => {
            const ii = mm(),
              ui = lm();
            Ri === ii && Wi === ui || (Ui({
              width: Number(ui),
              height: Number(ii)
            }), Ri = ii, Wi = ui)
          })), 200)), ei)
        }(ii, {
          win: Ui
        }),
        Ii = function(ii) {
          let {
            inputCb: ui,
            doc: Ui,
            mirror: ei,
            blockClass: Ri,
            blockSelector: Wi,
            ignoreClass: mi,
            ignoreSelector: li,
            maskInputOptions: Gi,
            maskInputFn: Ii,
            sampling: vi,
            userTriggeredOnInput: Si
          } = ii;

          function Pi(ii) {
            let ui = Jm(ii);
            const ei = ii.isTrusted,
              vi = ui && ui.tagName;
            if (ui && "OPTION" === vi && (ui = CW.parentElement(ui)), !ui || !vi || Lm.indexOf(vi) < 0 || Im(ui, Ri, Wi, !0)) return;
            if (ui.classList.contains(mi) || li && ui.matches(li)) return;
            let Pi = ui.value,
              Zi = !1;
            const Xi = Vi(ui) || "";
            "radio" === Xi || "checkbox" === Xi ? Zi = ui.checked : (Gi[vi.toLowerCase()] || Gi[Xi]) && (Pi = ki({
              element: ui,
              maskInputOptions: Gi,
              tagName: vi,
              type: Xi,
              value: Pi,
              maskInputFn: Ii
            })), Di(ui, Si ? {
              text: Pi,
              isChecked: Zi,
              userTriggered: ei
            } : {
              text: Pi,
              isChecked: Zi
            });
            const Qi = ui.name;
            "radio" === Xi && Qi && Zi && Ui.querySelectorAll(`input[type="radio"][name="${Qi}"]`).forEach((ii => {
              if (ii !== ui) {
                const ui = ii.value;
                Di(ii, Si ? {
                  text: ui,
                  isChecked: !Zi,
                  userTriggered: !1
                } : {
                  text: ui,
                  isChecked: !Zi
                })
              }
            }))
          }

          function Di(ii, Ui) {
            const Ri = Cm.get(ii);
            if (!Ri || Ri.text !== Ui.text || Ri.isChecked !== Ui.isChecked) {
              Cm.set(ii, Ui);
              const Ri = ei.getId(ii);
              Mm(ui)({
                ...Ui,
                id: Ri
              })
            }
          }
          const Zi = ("last" === vi.input ? ["change"] : ["input", "change"]).map((ii => im(ii, Mm(Pi), Ui))),
            Xi = Ui.defaultView;
          if (!Xi) return () => {
            Zi.forEach((ii => ii()))
          };
          const Qi = Xi.Object.getOwnPropertyDescriptor(Xi.HTMLInputElement.prototype, "value"),
            zi = [
              [Xi.HTMLInputElement.prototype, "value"],
              [Xi.HTMLInputElement.prototype, "checked"],
              [Xi.HTMLSelectElement.prototype, "value"],
              [Xi.HTMLTextAreaElement.prototype, "value"],
              [Xi.HTMLSelectElement.prototype, "selectedIndex"],
              [Xi.HTMLOptionElement.prototype, "selected"]
            ];
          return Qi && Qi.set && Zi.push(...zi.map((ii => Rm(ii[0], ii[1], {
            set() {
              Mm(Pi)({
                target: this,
                isTrusted: !1
              })
            }
          }, !1, Xi)))), Mm((() => {
            Zi.forEach((ii => ii()))
          }))
        }(ii),
        vi = function(ii) {
          let {
            mediaInteractionCb: ui,
            blockClass: Ui,
            blockSelector: ei,
            mirror: Ri,
            sampling: Wi,
            doc: mi
          } = ii;
          const li = Mm((ii => em(Mm((Wi => {
              const mi = Jm(Wi);
              if (!mi || Im(mi, Ui, ei, !0)) return;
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
            Gi = [im("play", li(Nm.Play), mi), im("pause", li(Nm.Pause), mi), im("seeked", li(Nm.Seeked), mi), im("volumechange", li(Nm.VolumeChange), mi), im("ratechange", li(Nm.RateChange), mi)];
          return Mm((() => {
            Gi.forEach((ii => ii()))
          }))
        }(ii);
      let Si = () => {},
        Pi = () => {},
        Di = () => {},
        Zi = () => {};
      ii.recordDOM && (Si = function(ii, ui) {
        let {
          styleSheetRuleCb: Ui,
          mirror: ei,
          stylesheetManager: Ri
        } = ii, {
          win: Wi
        } = ui;
        if (!Wi.CSSStyleSheet || !Wi.CSSStyleSheet.prototype) return () => {};
        const mi = Wi.CSSStyleSheet.prototype.insertRule;
        Wi.CSSStyleSheet.prototype.insertRule = new Proxy(mi, {
          apply: Mm(((ii, ui, Wi) => {
            const [mi, li] = Wi, {
              id: Gi,
              styleId: Ii
            } = ul(ui, ei, Ri.styleMirror);
            return (Gi && -1 !== Gi || Ii && -1 !== Ii) && Ui({
              id: Gi,
              styleId: Ii,
              adds: [{
                rule: mi,
                index: li
              }]
            }), ii.apply(ui, Wi)
          }))
        }), Wi.CSSStyleSheet.prototype.addRule = function(ii, ui) {
          let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.cssRules.length;
          const ei = `${ii} { ${ui} }`;
          return Wi.CSSStyleSheet.prototype.insertRule.apply(this, [ei, Ui])
        };
        const li = Wi.CSSStyleSheet.prototype.deleteRule;
        let Gi, Ii;
        Wi.CSSStyleSheet.prototype.deleteRule = new Proxy(li, {
          apply: Mm(((ii, ui, Wi) => {
            const [mi] = Wi, {
              id: li,
              styleId: Gi
            } = ul(ui, ei, Ri.styleMirror);
            return (li && -1 !== li || Gi && -1 !== Gi) && Ui({
              id: li,
              styleId: Gi,
              removes: [{
                index: mi
              }]
            }), ii.apply(ui, Wi)
          }))
        }), Wi.CSSStyleSheet.prototype.removeRule = function(ii) {
          return Wi.CSSStyleSheet.prototype.deleteRule.apply(this, [ii])
        }, Wi.CSSStyleSheet.prototype.replace && (Gi = Wi.CSSStyleSheet.prototype.replace, Wi.CSSStyleSheet.prototype.replace = new Proxy(Gi, {
          apply: Mm(((ii, ui, Wi) => {
            const [mi] = Wi, {
              id: li,
              styleId: Gi
            } = ul(ui, ei, Ri.styleMirror);
            return (li && -1 !== li || Gi && -1 !== Gi) && Ui({
              id: li,
              styleId: Gi,
              replace: mi
            }), ii.apply(ui, Wi)
          }))
        })), Wi.CSSStyleSheet.prototype.replaceSync && (Ii = Wi.CSSStyleSheet.prototype.replaceSync, Wi.CSSStyleSheet.prototype.replaceSync = new Proxy(Ii, {
          apply: Mm(((ii, ui, Wi) => {
            const [mi] = Wi, {
              id: li,
              styleId: Gi
            } = ul(ui, ei, Ri.styleMirror);
            return (li && -1 !== li || Gi && -1 !== Gi) && Ui({
              id: li,
              styleId: Gi,
              replaceSync: mi
            }), ii.apply(ui, Wi)
          }))
        }));
        const vi = {};
        Wl("CSSGroupingRule") ? vi.CSSGroupingRule = Wi.CSSGroupingRule : (Wl("CSSMediaRule") && (vi.CSSMediaRule = Wi.CSSMediaRule), Wl("CSSConditionRule") && (vi.CSSConditionRule = Wi.CSSConditionRule), Wl("CSSSupportsRule") && (vi.CSSSupportsRule = Wi.CSSSupportsRule));
        const Si = {};
        return Object.entries(vi).forEach((ii => {
          let [ui, Wi] = ii;
          Si[ui] = {
            insertRule: Wi.prototype.insertRule,
            deleteRule: Wi.prototype.deleteRule
          }, Wi.prototype.insertRule = new Proxy(Si[ui].insertRule, {
            apply: Mm(((ii, ui, Wi) => {
              const [mi, li] = Wi, {
                id: Gi,
                styleId: Ii
              } = ul(ui.parentStyleSheet, ei, Ri.styleMirror);
              return (Gi && -1 !== Gi || Ii && -1 !== Ii) && Ui({
                id: Gi,
                styleId: Ii,
                adds: [{
                  rule: mi,
                  index: [...il(ui), li || 0]
                }]
              }), ii.apply(ui, Wi)
            }))
          }), Wi.prototype.deleteRule = new Proxy(Si[ui].deleteRule, {
            apply: Mm(((ii, ui, Wi) => {
              const [mi] = Wi, {
                id: li,
                styleId: Gi
              } = ul(ui.parentStyleSheet, ei, Ri.styleMirror);
              return (li && -1 !== li || Gi && -1 !== Gi) && Ui({
                id: li,
                styleId: Gi,
                removes: [{
                  index: [...il(ui), mi]
                }]
              }), ii.apply(ui, Wi)
            }))
          })
        })), Mm((() => {
          Wi.CSSStyleSheet.prototype.insertRule = mi, Wi.CSSStyleSheet.prototype.deleteRule = li, Gi && (Wi.CSSStyleSheet.prototype.replace = Gi), Ii && (Wi.CSSStyleSheet.prototype.replaceSync = Ii), Object.entries(vi).forEach((ii => {
            let [ui, Ui] = ii;
            Ui.prototype.insertRule = Si[ui].insertRule, Ui.prototype.deleteRule = Si[ui].deleteRule
          }))
        }))
      }(ii, {
        win: Ui
      }), Pi = Ul(ii, ii.doc), Di = function(ii, ui) {
        let {
          styleDeclarationCb: Ui,
          mirror: ei,
          ignoreCSSAttributes: Ri,
          stylesheetManager: Wi
        } = ii, {
          win: mi
        } = ui;
        const li = mi.CSSStyleDeclaration.prototype.setProperty;
        mi.CSSStyleDeclaration.prototype.setProperty = new Proxy(li, {
          apply: Mm(((ii, ui, mi) => {
            var Gi;
            const [Ii, vi, Si] = mi;
            if (Ri.has(Ii)) return li.apply(ui, [Ii, vi, Si]);
            const {
              id: Pi,
              styleId: Di
            } = ul(null == (Gi = ui.parentRule) ? void 0 : Gi.parentStyleSheet, ei, Wi.styleMirror);
            return (Pi && -1 !== Pi || Di && -1 !== Di) && Ui({
              id: Pi,
              styleId: Di,
              set: {
                property: Ii,
                value: vi,
                priority: Si
              },
              index: il(ui.parentRule)
            }), ii.apply(ui, mi)
          }))
        });
        const Gi = mi.CSSStyleDeclaration.prototype.removeProperty;
        return mi.CSSStyleDeclaration.prototype.removeProperty = new Proxy(Gi, {
          apply: Mm(((ii, ui, mi) => {
            var li;
            const [Ii] = mi;
            if (Ri.has(Ii)) return Gi.apply(ui, [Ii]);
            const {
              id: vi,
              styleId: Si
            } = ul(null == (li = ui.parentRule) ? void 0 : li.parentStyleSheet, ei, Wi.styleMirror);
            return (vi && -1 !== vi || Si && -1 !== Si) && Ui({
              id: vi,
              styleId: Si,
              remove: {
                property: Ii
              },
              index: il(ui.parentRule)
            }), ii.apply(ui, mi)
          }))
        }), Mm((() => {
          mi.CSSStyleDeclaration.prototype.setProperty = li, mi.CSSStyleDeclaration.prototype.removeProperty = Gi
        }))
      }(ii, {
        win: Ui
      }), ii.collectFonts && (Zi = function(ii) {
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
            buffer: "string" !== typeof ui,
            descriptors: Ui,
            fontSource: "string" === typeof ui ? ui : JSON.stringify(Array.from(new Uint8Array(ui)))
          }), ei
        };
        const li = LW(Ui.fonts, "add", (function(ii) {
          return function(Ui) {
            return setTimeout(Mm((() => {
              const ii = Wi.get(Ui);
              ii && (ui(ii), Wi.delete(Ui))
            })), 0), ii.apply(this, [Ui])
          }
        }));
        return Ri.push((() => {
          ei.FontFace = mi
        })), Ri.push(li), Mm((() => {
          Ri.forEach((ii => ii()))
        }))
      }(ii)));
      const Xi = function(ii) {
          const {
            doc: ui,
            mirror: Ui,
            blockClass: ei,
            blockSelector: Ri,
            selectionCb: Wi
          } = ii;
          let mi = !0;
          const li = Mm((() => {
            const ii = ui.getSelection();
            if (!ii || mi && (null == ii ? void 0 : ii.isCollapsed)) return;
            mi = ii.isCollapsed || !1;
            const li = [],
              Gi = ii.rangeCount || 0;
            for (let ui = 0; ui < Gi; ui++) {
              const Wi = ii.getRangeAt(ui),
                {
                  startContainer: mi,
                  startOffset: Gi,
                  endContainer: Ii,
                  endOffset: vi
                } = Wi;
              Im(mi, ei, Ri, !0) || Im(Ii, ei, Ri, !0) || li.push({
                start: Ui.getId(mi),
                startOffset: Gi,
                end: Ui.getId(Ii),
                endOffset: vi
              })
            }
            Wi({
              IP: li
            })
          }));
          return li(), im("selectionchange", li)
        }(ii),
        Qi = function(ii) {
          let {
            doc: ui,
            customElementCb: Ui
          } = ii;
          const ei = ui.defaultView;
          return ei && ei.customElements ? LW(ei.customElements, "define", (function(ii) {
            return function(ui, ei, Ri) {
              try {
                Ui({
                  define: {
                    name: ui
                  }
                })
              } catch (Wi) {
                console.warn(`Custom element callback failed for ${ui}`)
              }
              return ii.apply(this, [ui, ei, Ri])
            }
          })) : () => {}
        }(ii),
        zi = [];
      for (const Yi of ii.plugins) zi.push(Yi.observer(Yi.callback, Ui, Yi.options));
      return Mm((() => {
        bm.forEach((ii => ii.reset())), null == ei || ei.disconnect(), Ri(), Wi(), mi(), li(), Gi(), Ii(), vi(), Si(), Pi(), Di(), Zi(), Xi(), Qi(), zi.forEach((ii => ii()))
      }))
    }

    function Rl(ii) {
      return "undefined" !== typeof window[ii]
    }

    function Wl(ii) {
      return Boolean("undefined" !== typeof window[ii] && window[ii].prototype && "insertRule" in window[ii].prototype && "deleteRule" in window[ii].prototype)
    }
    class ml {
      constructor(ii) {
        Wi(this, "iframeIdToRemoteIdMap", new WeakMap), Wi(this, "iframeRemoteIdToIdMap", new WeakMap), this.generateIdFn = ii
      }
      getId(ii, ui, Ui, ei) {
        const Ri = Ui || this.getIdToRemoteIdMap(ii),
          Wi = ei || this.getRemoteIdToIdMap(ii);
        let mi = Ri.get(ui);
        return mi || (mi = this.generateIdFn(), Ri.set(ui, mi), Wi.set(mi, ui)), mi
      }
      getIds(ii, ui) {
        const Ui = this.getIdToRemoteIdMap(ii),
          ei = this.getRemoteIdToIdMap(ii);
        return ui.map((ui => this.getId(ii, ui, Ui, ei)))
      }
      getRemoteId(ii, ui, Ui) {
        const ei = Ui || this.getRemoteIdToIdMap(ii);
        if ("number" !== typeof ui) return ui;
        const Ri = ei.get(ui);
        return Ri || -1
      }
      getRemoteIds(ii, ui) {
        const Ui = this.getRemoteIdToIdMap(ii);
        return ui.map((ui => this.getRemoteId(ii, ui, Ui)))
      }
      reset(ii) {
        if (!ii) return this.iframeIdToRemoteIdMap = new WeakMap, void(this.iframeRemoteIdToIdMap = new WeakMap);
        this.iframeIdToRemoteIdMap.delete(ii), this.iframeRemoteIdToIdMap.delete(ii)
      }
      getIdToRemoteIdMap(ii) {
        let ui = this.iframeIdToRemoteIdMap.get(ii);
        return ui || (ui = new Map, this.iframeIdToRemoteIdMap.set(ii, ui)), ui
      }
      getRemoteIdToIdMap(ii) {
        let ui = this.iframeRemoteIdToIdMap.get(ii);
        return ui || (ui = new Map, this.iframeRemoteIdToIdMap.set(ii, ui)), ui
      }
    }
    class ll {
      constructor(ii) {
        Wi(this, "iframes", new WeakMap), Wi(this, "crossOriginIframeMap", new WeakMap), Wi(this, "crossOriginIframeMirror", new ml(bi)), Wi(this, "crossOriginIframeStyleMirror"), Wi(this, "crossOriginIframeRootIdMap", new WeakMap), Wi(this, "mirror"), Wi(this, "mutationCb"), Wi(this, "wrappedEmit"), Wi(this, "loadListener"), Wi(this, "stylesheetManager"), Wi(this, "recordCrossOriginIframes"), this.mutationCb = ii.mutationCb, this.wrappedEmit = ii.wrappedEmit, this.stylesheetManager = ii.stylesheetManager, this.recordCrossOriginIframes = ii.recordCrossOriginIframes, this.crossOriginIframeStyleMirror = new ml(this.stylesheetManager.styleMirror.generateId.bind(this.stylesheetManager.styleMirror)), this.mirror = ii.mirror, this.recordCrossOriginIframes && window.addEventListener("message", this.handleMessage.bind(this))
      }
      addIframe(ii) {
        this.iframes.set(ii, !0), ii.contentWindow && this.crossOriginIframeMap.set(ii.contentWindow, ii)
      }
      addLoadListener(ii) {
        this.loadListener = ii
      }
      attachIframe(ii, ui) {
        var Ui, ei;
        this.mutationCb({
          adds: [{
            parentId: this.mirror.getId(ii),
            nextId: null,
            node: ui
          }],
          removes: [],
          texts: [],
          attributes: [],
          isAttachIframe: !0
        }), this.recordCrossOriginIframes && (null == (Ui = ii.contentWindow) || Ui.addEventListener("message", this.handleMessage.bind(this))), null == (ei = this.loadListener) || ei.call(this, ii), ii.contentDocument && ii.contentDocument.adoptedStyleSheets && ii.contentDocument.adoptedStyleSheets.length > 0 && this.stylesheetManager.adoptStyleSheets(ii.contentDocument.adoptedStyleSheets, this.mirror.getId(ii.contentDocument))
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
        var Ui;
        switch (ui.type) {
          case nm.FullSnapshot: {
            this.crossOriginIframeMirror.reset(ii), this.crossOriginIframeStyleMirror.reset(ii), this.replaceIdOnNode(ui.data.node, ii);
            const Ui = ui.data.node.id;
            return this.crossOriginIframeRootIdMap.set(ii, Ui), this.patchRootIdOnNode(ui.data.node, Ui), {
              timestamp: ui.timestamp,
              type: nm.IncrementalSnapshot,
              data: {
                source: Vm.Mutation,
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
          case nm.Meta:
          case nm.Load:
          case nm.DomContentLoaded:
            return !1;
          case nm.Plugin:
            return ui;
          case nm.Custom:
            return this.replaceIds(ui.data.payload, ii, ["id", "parentId", "previousId", "nextId"]), ui;
          case nm.IncrementalSnapshot:
            switch (ui.data.source) {
              case Vm.Mutation:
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
              case Vm.Drag:
              case Vm.TouchMove:
              case Vm.MouseMove:
                return ui.data.positions.forEach((ui => {
                  this.replaceIds(ui, ii, ["id"])
                })), ui;
              case Vm.ViewportResize:
                return !1;
              case Vm.MediaInteraction:
              case Vm.MouseInteraction:
              case Vm.Scroll:
              case Vm.CanvasMutation:
              case Vm.Input:
                return this.replaceIds(ui.data, ii, ["id"]), ui;
              case Vm.StyleSheetRule:
              case Vm.StyleDeclaration:
                return this.replaceIds(ui.data, ii, ["id"]), this.replaceStyleIds(ui.data, ii, ["styleId"]), ui;
              case Vm.Font:
                return ui;
              case Vm.Selection:
                return ui.data.IP.forEach((ui => {
                  this.replaceIds(ui, ii, ["start", "end"])
                })), ui;
              case Vm.AdoptedStyleSheet:
                return this.replaceIds(ui.data, ii, ["id"]), this.replaceStyleIds(ui.data, ii, ["styleIds"]), null == (Ui = ui.data.styles) || Ui.forEach((ui => {
                  this.replaceStyleIds(ui, ii, ["styleId"])
                })), ui
            }
        }
        return !1
      }
      replace(ii, ui, Ui, ei) {
        for (const Ri of ei)(Array.isArray(ui[Ri]) || "number" === typeof ui[Ri]) && (Array.isArray(ui[Ri]) ? ui[Ri] = ii.getIds(Ui, ui[Ri]) : ui[Ri] = ii.getId(Ui, ui[Ri]));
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
        ii.type === Km.Document || ii.rootId || (ii.rootId = ui), "childNodes" in ii && ii.childNodes.forEach((ii => {
          this.patchRootIdOnNode(ii, ui)
        }))
      }
    }
    class Gl {
      constructor(ii) {
        Wi(this, "shadowDoms", new WeakSet), Wi(this, "mutationCb"), Wi(this, "scrollCb"), Wi(this, "bypassOptions"), Wi(this, "mirror"), Wi(this, "restoreHandlers", []), this.mutationCb = ii.mutationCb, this.scrollCb = ii.scrollCb, this.bypassOptions = ii.bypassOptions, this.mirror = ii.mirror, this.init()
      }
      init() {
        this.reset(), this.patchAttachShadow(Element, document)
      }
      addShadowRoot(ii, ui) {
        if (!ti(ii)) return;
        if (this.shadowDoms.has(ii)) return;
        this.shadowDoms.add(ii);
        const [Ui] = wm({
          ...this.bypassOptions,
          doc: ui,
          mutationCb: this.mutationCb,
          mirror: this.mirror,
          shadowDomManager: this
        }, ii);
        this.restoreHandlers.push((() => Ui.disconnect())), this.restoreHandlers.push(pm({
          ...this.bypassOptions,
          scrollCb: this.scrollCb,
          doc: ii,
          mirror: this.mirror
        })), setTimeout((() => {
          ii.adoptedStyleSheets && ii.adoptedStyleSheets.length > 0 && this.bypassOptions.stylesheetManager.adoptStyleSheets(ii.adoptedStyleSheets, this.mirror.getId(CW.host(ii))), this.restoreHandlers.push(Ul({
            mirror: this.mirror,
            stylesheetManager: this.bypassOptions.stylesheetManager
          }, ii))
        }), 0)
      }
      observeAttachShadow(ii) {
        ii.contentWindow && ii.contentDocument && this.patchAttachShadow(ii.contentWindow.Element, ii.contentDocument)
      }
      patchAttachShadow(ii, ui) {
        const Ui = this;
        this.restoreHandlers.push(LW(ii.prototype, "attachShadow", (function(ii) {
          return function(ei) {
            const Ri = ii.call(this, ei),
              Wi = CW.shadowRoot(this);
            return Wi && jm(this) && Ui.addShadowRoot(Wi, ui), Ri
          }
        })))
      }
      reset() {
        this.restoreHandlers.forEach((ii => {
          try {
            ii()
          } catch (ui) {}
        })), this.restoreHandlers = [], this.shadowDoms = new WeakSet
      }
    }
    for (var Il = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", vl = "undefined" === typeof Uint8Array ? [] : new Uint8Array(256), Sl = 0; Sl < 64; Sl++) vl[Il.charCodeAt(Sl)] = Sl;
    const Pl = new Map;
    const Dl = (ii, ui, Ui) => {
      if (!ii || !Ql(ii, ui) && "object" !== typeof ii) return;
      const ei = function(ii, ui) {
        let Ui = Pl.get(ii);
        return Ui || (Ui = new Map, Pl.set(ii, Ui)), Ui.has(ui) || Ui.set(ui, []), Ui.get(ui)
      }(Ui, ii.constructor.name);
      let Ri = ei.indexOf(ii);
      return -1 === Ri && (Ri = ei.length, ei.push(ii)), Ri
    };

    function Zl(ii, ui, Ui) {
      if (ii instanceof Array) return ii.map((ii => Zl(ii, ui, Ui)));
      if (null === ii) return ii;
      if (ii instanceof Float32Array || ii instanceof Float64Array || ii instanceof Int32Array || ii instanceof Uint32Array || ii instanceof Uint8Array || ii instanceof Uint16Array || ii instanceof Int16Array || ii instanceof Int8Array || ii instanceof Uint8ClampedArray) {
        return {
          rr_type: ii.constructor.name,
          args: [Object.values(ii)]
        }
      }
      if (ii instanceof ArrayBuffer) {
        return {
          rr_type: ii.constructor.name,
          base64: function(ii) {
            var ui, Ui = new Uint8Array(ii),
              ei = Ui.length,
              Ri = "";
            for (ui = 0; ui < ei; ui += 3) Ri += Il[Ui[ui] >> 2], Ri += Il[(3 & Ui[ui]) << 4 | Ui[ui + 1] >> 4], Ri += Il[(15 & Ui[ui + 1]) << 2 | Ui[ui + 2] >> 6], Ri += Il[63 & Ui[ui + 2]];
            return ei % 3 === 2 ? Ri = Ri.substring(0, Ri.length - 1) + "=" : ei % 3 === 1 && (Ri = Ri.substring(0, Ri.length - 2) + "=="), Ri
          }(ii)
        }
      }
      if (ii instanceof DataView) {
        return {
          rr_type: ii.constructor.name,
          args: [Zl(ii.buffer, ui, Ui), ii.byteOffset, ii.byteLength]
        }
      }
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
        return {
          rr_type: "HTMLImageElement",
          src: ii.toDataURL()
        }
      }
      if (ii instanceof ImageData) {
        return {
          rr_type: ii.constructor.name,
          args: [Zl(ii.data, ui, Ui), ii.width, ii.height]
        }
      }
      if (Ql(ii, ui) || "object" === typeof ii) {
        return {
          rr_type: ii.constructor.name,
          index: Dl(ii, ui, Ui)
        }
      }
      return ii
    }
    const Xl = (ii, ui, Ui) => ii.map((ii => Zl(ii, ui, Ui))),
      Ql = (ii, ui) => {
        const Ui = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject", "WebGLVertexArrayObjectOES"].filter((ii => "function" === typeof ui[ii]));
        return Boolean(Ui.find((Ui => ii instanceof ui[Ui])))
      };

    function zl(ii, ui, Ui, ei) {
      const Ri = [];
      try {
        const Wi = LW(ii.HTMLCanvasElement.prototype, "getContext", (function(ii) {
          return function(Ri) {
            for (var Wi = arguments.length, mi = new Array(Wi > 1 ? Wi - 1 : 0), li = 1; li < Wi; li++) mi[li - 1] = arguments[li];
            if (!Im(this, ui, Ui, !0)) {
              const ii = function(ii) {
                return "experimental-webgl" === ii ? "webgl" : ii
              }(Ri);
              if ("__context" in this || (this.__context = ii), ei && ["webgl", "webgl2"].includes(ii))
                if (mi[0] && "object" === typeof mi[0]) {
                  const ii = mi[0];
                  ii.preserveDrawingBuffer || (ii.preserveDrawingBuffer = !0)
                } else mi.splice(0, 1, {
                  preserveDrawingBuffer: !0
                })
            }
            return ii.apply(this, [Ri, ...mi])
          }
        }));
        Ri.push(Wi)
      } catch {
        console.error("failed to patch HTMLCanvasElement.prototype.getContext")
      }
      return () => {
        Ri.forEach((ii => ii()))
      }
    }

    function Yl(ii, ui, Ui, ei, Ri, Wi) {
      const mi = [],
        li = Object.getOwnPropertyNames(ii);
      for (const Gi of li)
        if (!["isContextLost", "canvas", "drawingBufferWidth", "drawingBufferHeight"].includes(Gi)) try {
          if ("function" !== typeof ii[Gi]) continue;
          const li = LW(ii, Gi, (function(ii) {
            return function() {
              for (var mi = arguments.length, li = new Array(mi), Ii = 0; Ii < mi; Ii++) li[Ii] = arguments[Ii];
              const vi = ii.apply(this, li);
              if (Dl(vi, Wi, this), "tagName" in this.canvas && !Im(this.canvas, ei, Ri, !0)) {
                const ii = Xl(li, Wi, this),
                  ei = {
                    type: ui,
                    property: Gi,
                    args: ii
                  };
                Ui(this.canvas, ei)
              }
              return vi
            }
          }));
          mi.push(li)
        } catch {
          const ei = Rm(ii, Gi, {
            set(ii) {
              Ui(this.canvas, {
                type: ui,
                property: Gi,
                args: [ii],
                setter: !0
              })
            }
          });
          mi.push(ei)
        }
      return mi
    }
    const dl = '(function() {\n  "use strict";\n  var chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";\n  var lookup = typeof Uint8Array === "undefined" ? [] : new Uint8Array(256);\n  for (var i = 0; i < chars.length; i++) {\n    lookup[chars.charCodeAt(i)] = i;\n  }\n  var encode = function(arraybuffer) {\n    var bytes = new Uint8Array(arraybuffer), i2, len = bytes.length, base64 = "";\n    for (i2 = 0; i2 < len; i2 += 3) {\n      base64 += chars[bytes[i2] >> 2];\n      base64 += chars[(bytes[i2] & 3) << 4 | bytes[i2 + 1] >> 4];\n      base64 += chars[(bytes[i2 + 1] & 15) << 2 | bytes[i2 + 2] >> 6];\n      base64 += chars[bytes[i2 + 2] & 63];\n    }\n    if (len % 3 === 2) {\n      base64 = base64.substring(0, base64.length - 1) + "=";\n    } else if (len % 3 === 1) {\n      base64 = base64.substring(0, base64.length - 2) + "==";\n    }\n    return base64;\n  };\n  const lastBlobMap = /* @__PURE__ */ new Map();\n  const transparentBlobMap = /* @__PURE__ */ new Map();\n  async function getTransparentBlobFor(width, height, dataURLOptions) {\n    const id = `${width}-${height}`;\n    if ("OffscreenCanvas" in globalThis) {\n      if (transparentBlobMap.has(id)) return transparentBlobMap.get(id);\n      const offscreen = new OffscreenCanvas(width, height);\n      offscreen.getContext("2d");\n      const blob = await offscreen.convertToBlob(dataURLOptions);\n      const arrayBuffer = await blob.arrayBuffer();\n      const base64 = encode(arrayBuffer);\n      transparentBlobMap.set(id, base64);\n      return base64;\n    } else {\n      return "";\n    }\n  }\n  const worker = self;\n  worker.onmessage = async function(e) {\n    if ("OffscreenCanvas" in globalThis) {\n      const { id, bitmap, width, height, dataURLOptions } = e.data;\n      const transparentBase64 = getTransparentBlobFor(\n        width,\n        height,\n        dataURLOptions\n      );\n      const offscreen = new OffscreenCanvas(width, height);\n      const ctx = offscreen.getContext("2d");\n      ctx.drawImage(bitmap, 0, 0);\n      bitmap.close();\n      const blob = await offscreen.convertToBlob(dataURLOptions);\n      const type = blob.type;\n      const arrayBuffer = await blob.arrayBuffer();\n      const base64 = encode(arrayBuffer);\n      if (!lastBlobMap.has(id) && await transparentBase64 === base64) {\n        lastBlobMap.set(id, base64);\n        return worker.postMessage({ id });\n      }\n      if (lastBlobMap.get(id) === base64) return worker.postMessage({ id });\n      worker.postMessage({\n        id,\n        type,\n        base64,\n        width,\n        height\n      });\n      lastBlobMap.set(id, base64);\n    } else {\n      return worker.postMessage({ id: e.data.id });\n    }\n  };\n})();\n//# sourceMappingURL=image-bitmap-data-url-worker-IJpC7g_b.js.map\n',
      sl = "undefined" !== typeof self && self.Blob && new Blob([dl], {
        type: "text/javascript;charset=utf-8"
      });

    function Ol(ii) {
      let ui;
      try {
        if (ui = sl && (self.URL || self.webkitURL).createObjectURL(sl), !ui) throw "";
        const Ui = new Worker(ui, {
          name: null == ii ? void 0 : ii.name
        });
        return Ui.addEventListener("error", (() => {
          (self.URL || self.webkitURL).revokeObjectURL(ui)
        })), Ui
      } catch (Ui) {
        return new Worker("data:text/javascript;charset=utf-8," + encodeURIComponent(dl), {
          name: null == ii ? void 0 : ii.name
        })
      } finally {
        ui && (self.URL || self.webkitURL).revokeObjectURL(ui)
      }
    }
    class tl {
      constructor(ii) {
        Wi(this, "pendingCanvasMutations", new Map), Wi(this, "rafStamps", {
          latestId: 0,
          invokeId: null
        }), Wi(this, "mirror"), Wi(this, "mutationCb"), Wi(this, "resetObservers"), Wi(this, "frozen", !1), Wi(this, "locked", !1), Wi(this, "processMutation", ((ii, ui) => {
          !(this.rafStamps.invokeId && this.rafStamps.latestId !== this.rafStamps.invokeId) && this.rafStamps.invokeId || (this.rafStamps.invokeId = this.rafStamps.latestId), this.pendingCanvasMutations.has(ii) || this.pendingCanvasMutations.set(ii, []), this.pendingCanvasMutations.get(ii).push(ui)
        }));
        const {
          sampling: ui = "all",
          win: Ui,
          blockClass: ei,
          blockSelector: Ri,
          recordCanvas: mi,
          dataURLOptions: li
        } = ii;
        this.mutationCb = ii.mutationCb, this.mirror = ii.mirror, mi && "all" === ui && this.initCanvasMutationObserver(Ui, ei, Ri), mi && "number" === typeof ui && this.initCanvasFPSObserver(ui, Ui, ei, Ri, {
          dataURLOptions: li
        })
      }
      reset() {
        this.pendingCanvasMutations.clear(), this.resetObservers && this.resetObservers()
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
      initCanvasFPSObserver(ii, ui, Ui, ei, Ri) {
        const Wi = zl(ui, Ui, ei, !0),
          mi = new Map,
          li = new Ol;
        li.onmessage = ii => {
          const {
            id: ui
          } = ii.data;
          if (mi.set(ui, !1), !("base64" in ii.data)) return;
          const {
            base64: Ui,
            type: ei,
            width: Ri,
            height: Wi
          } = ii.data;
          this.mutationCb({
            id: ui,
            type: fm["2D"],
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
              }, 0, 0]
            }]
          })
        };
        const Gi = 1e3 / ii;
        let Ii, vi = 0;
        const Si = ii => {
          vi && ii - vi < Gi || (vi = ii, (() => {
            const ii = [];
            return ui.document.querySelectorAll("canvas").forEach((ui => {
              Im(ui, Ui, ei, !0) || ii.push(ui)
            })), ii
          })().forEach((async ii => {
            var ui;
            const Ui = this.mirror.getId(ii);
            if (mi.get(Ui)) return;
            if (0 === ii.width || 0 === ii.height) return;
            if (mi.set(Ui, !0), ["webgl", "webgl2"].includes(ii.__context)) {
              const Ui = ii.getContext(ii.__context);
              !1 === (null == (ui = null == Ui ? void 0 : Ui.getContextAttributes()) ? void 0 : ui.preserveDrawingBuffer) && Ui.clear(Ui.COLOR_BUFFER_BIT)
            }
            const ei = await createImageBitmap(ii);
            li.postMessage({
              id: Ui,
              bitmap: ei,
              width: ii.width,
              height: ii.height,
              dataURLOptions: Ri.dataURLOptions
            }, [ei])
          }))), Ii = requestAnimationFrame(Si)
        };
        Ii = requestAnimationFrame(Si), this.resetObservers = () => {
          Wi(), cancelAnimationFrame(Ii)
        }
      }
      initCanvasMutationObserver(ii, ui, Ui) {
        this.startRAFTimestamping(), this.startPendingCanvasMutationFlusher();
        const ei = zl(ii, ui, Ui, !1),
          Ri = function(ii, ui, Ui, ei) {
            const Ri = [],
              Wi = Object.getOwnPropertyNames(ui.CanvasRenderingContext2D.prototype);
            for (const mi of Wi) try {
              if ("function" !== typeof ui.CanvasRenderingContext2D.prototype[mi]) continue;
              const Wi = LW(ui.CanvasRenderingContext2D.prototype, mi, (function(Ri) {
                return function() {
                  for (var Wi = arguments.length, li = new Array(Wi), Gi = 0; Gi < Wi; Gi++) li[Gi] = arguments[Gi];
                  return Im(this.canvas, Ui, ei, !0) || setTimeout((() => {
                    const Ui = Xl(li, ui, this);
                    ii(this.canvas, {
                      type: fm["2D"],
                      property: mi,
                      args: Ui
                    })
                  }), 0), Ri.apply(this, li)
                }
              }));
              Ri.push(Wi)
            } catch {
              const Ui = Rm(ui.CanvasRenderingContext2D.prototype, mi, {
                set(ui) {
                  ii(this.canvas, {
                    type: fm["2D"],
                    property: mi,
                    args: [ui],
                    setter: !0
                  })
                }
              });
              Ri.push(Ui)
            }
            return () => {
              Ri.forEach((ii => ii()))
            }
          }(this.processMutation.bind(this), ii, ui, Ui),
          Wi = function(ii, ui, Ui, ei) {
            const Ri = [];
            return "undefined" !== typeof ui.WebGLRenderingContext && Ri.push(...Yl(ui.WebGLRenderingContext.prototype, fm.WebGL, ii, Ui, ei, ui)), "undefined" !== typeof ui.WebGL2RenderingContext && Ri.push(...Yl(ui.WebGL2RenderingContext.prototype, fm.WebGL2, ii, Ui, ei, ui)), () => {
              Ri.forEach((ii => ii()))
            }
          }(this.processMutation.bind(this), ii, ui, Ui);
        this.resetObservers = () => {
          ei(), Ri(), Wi()
        }
      }
      startPendingCanvasMutationFlusher() {
        requestAnimationFrame((() => this.flushPendingCanvasMutations()))
      }
      startRAFTimestamping() {
        const ii = ui => {
          this.rafStamps.latestId = ui, requestAnimationFrame(ii)
        };
        requestAnimationFrame(ii)
      }
      flushPendingCanvasMutations() {
        this.pendingCanvasMutations.forEach(((ii, ui) => {
          const Ui = this.mirror.getId(ui);
          this.flushPendingCanvasMutationFor(ui, Ui)
        })), requestAnimationFrame((() => this.flushPendingCanvasMutations()))
      }
      flushPendingCanvasMutationFor(ii, ui) {
        if (this.frozen || this.locked) return;
        const Ui = this.pendingCanvasMutations.get(ii);
        if (!Ui || -1 === ui) return;
        const ei = Ui.map((ii => {
            const {
              type: ui,
              ...Ui
            } = ii;
            return Ui
          })),
          {
            type: Ri
          } = Ui[0];
        this.mutationCb({
          id: ui,
          type: Ri,
          commands: ei
        }), this.pendingCanvasMutations.delete(ii)
      }
    }
    class Tl {
      constructor(ii) {
        Wi(this, "trackedLinkElements", new WeakSet), Wi(this, "mutationCb"), Wi(this, "adoptedStyleSheetCb"), Wi(this, "styleMirror", new hm), this.mutationCb = ii.mutationCb, this.adoptedStyleSheetCb = ii.adoptedStyleSheetCb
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
          this.styleMirror.has(Ri) ? ii = this.styleMirror.getId(Ri) : (ii = this.styleMirror.add(Ri), ei.push({
            styleId: ii,
            rules: Array.from(Ri.rules || CSSRule, ((ii, ui) => ({
              rule: qi(ii, Ri.href),
              index: ui
            })))
          })), Ui.styleIds.push(ii)
        }
        ei.length > 0 && (Ui.styles = ei), this.adoptedStyleSheetCb(Ui)
      }
      reset() {
        this.styleMirror.reset(), this.trackedLinkElements = new WeakSet
      }
      trackStylesheetInLinkElement(ii) {}
    }
    class ql {
      constructor() {
        Wi(this, "nodeMap", new WeakMap), Wi(this, "active", !1)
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
    }
    let hl, gl, rl, kl = !1;
    try {
      if (2 !== Array.from([1], (ii => 2 * ii))[0]) {
        const ii = document.createElement("iframe");
        document.body.appendChild(ii), Array.from = (null == (ei = ii.contentWindow) ? void 0 : ei.Array.from) || Array.from, document.body.removeChild(ii)
      }
    } catch (ZG) {
      console.debug("Unable to override Array.from", ZG)
    }
    const jl = ri();

    function nl() {
      let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const {
        emit: ui,
        checkoutEveryNms: Ui,
        checkoutEveryNth: ei,
        blockClass: Ri = "rr-block",
        blockSelector: Wi = null,
        ignoreClass: mi = "rr-ignore",
        ignoreSelector: li = null,
        maskTextClass: Gi = "rr-mask",
        maskTextSelector: Ii = null,
        inlineStylesheet: vi = !0,
        maskAllInputs: Si,
        maskInputOptions: Pi,
        slimDOMOptions: Di,
        maskInputFn: Zi,
        maskTextFn: Xi,
        hooks: Qi,
        packFn: zi,
        sampling: Yi = {},
        dataURLOptions: di = {},
        mousemoveWait: si,
        recordDOM: Oi = !0,
        recordCanvas: ti = !1,
        recordCrossOriginIframes: Ti = !1,
        recordAfter: qi = ("DOMContentLoaded" === ii.recordAfter ? ii.recordAfter : "load"),
        userTriggeredOnInput: ri = !1,
        collectFonts: ki = !1,
        inlineImages: ji = !1,
        plugins: ni,
        keepIframeSrcFn: Vi = () => !1,
        ignoreCSSAttributes: Hi = new Set([]),
        errorHandler: Ei
      } = ii;
      Am = Ei;
      const fi = !Ti || window.parent === window;
      let Ni = !1;
      if (!fi) try {
        window.parent.document && (Ni = !1)
      } catch (Bi) {
        Ni = !0
      }
      if (fi && !ui) throw new Error("emit function is required");
      if (!fi && !Ni) return () => {};
      void 0 !== si && void 0 === Yi.mousemove && (Yi.mousemove = si), jl.reset();
      const yi = !0 === Si ? {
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
        } : void 0 !== Pi ? Pi : {
          password: !0
        },
        Ki = Iu(Di);
      let ci;
      Xm();
      let oi = 0;
      const Fi = ii => {
        for (const ui of ni || []) ui.eventProcessor && (ii = ui.eventProcessor(ii));
        return zi && !Ni && (ii = zi(ii)), ii
      };
      hl = (ii, Ri) => {
        var Wi;
        const mi = ii;
        if (mi.timestamp = pW(), !(null == (Wi = bm[0]) ? void 0 : Wi.isFrozen()) || mi.type === nm.FullSnapshot || mi.type === nm.IncrementalSnapshot && mi.data.source === Vm.Mutation || bm.forEach((ii => ii.unfreeze())), fi) null == ui || ui(Fi(mi), Ri);
        else if (Ni) {
          const ii = {
            type: "rrweb",
            event: Fi(mi),
            origin: window.location.origin,
            isCheckout: Ri
          };
          window.parent.postMessage(ii, "*")
        }
        if (mi.type === nm.FullSnapshot) ci = mi, oi = 0;
        else if (mi.type === nm.IncrementalSnapshot) {
          if (mi.data.source === Vm.Mutation && mi.data.isAttachIframe) return;
          oi++;
          const ii = ei && oi >= ei,
            ui = Ui && mi.timestamp - ci.timestamp > Ui;
          (ii || ui) && gl(!0)
        }
      };
      const xi = ii => {
          hl({
            type: nm.IncrementalSnapshot,
            data: {
              source: Vm.Mutation,
              ...ii
            }
          })
        },
        ai = ii => hl({
          type: nm.IncrementalSnapshot,
          data: {
            source: Vm.Scroll,
            ...ii
          }
        }),
        Ai = ii => hl({
          type: nm.IncrementalSnapshot,
          data: {
            source: Vm.CanvasMutation,
            ...ii
          }
        }),
        Mi = new Tl({
          mutationCb: xi,
          adoptedStyleSheetCb: ii => hl({
            type: nm.IncrementalSnapshot,
            data: {
              source: Vm.AdoptedStyleSheet,
              ...ii
            }
          })
        }),
        bi = new ll({
          mirror: jl,
          mutationCb: xi,
          stylesheetManager: Mi,
          recordCrossOriginIframes: Ti,
          wrappedEmit: hl
        });
      for (const gi of ni || []) gi.getMirror && gi.getMirror({
        nodeMirror: jl,
        crossOriginIframeMirror: bi.crossOriginIframeMirror,
        crossOriginIframeStyleMirror: bi.crossOriginIframeStyleMirror
      });
      const Ji = new ql;
      rl = new tl({
        recordCanvas: ti,
        mutationCb: Ai,
        win: window,
        blockClass: Ri,
        blockSelector: Wi,
        mirror: jl,
        sampling: Yi.canvas,
        dataURLOptions: di
      });
      const wi = new Gl({
        mutationCb: xi,
        scrollCb: ai,
        bypassOptions: {
          blockClass: Ri,
          blockSelector: Wi,
          maskTextClass: Gi,
          maskTextSelector: Ii,
          inlineStylesheet: vi,
          maskInputOptions: yi,
          dataURLOptions: di,
          maskTextFn: Xi,
          maskInputFn: Zi,
          recordCanvas: ti,
          inlineImages: ji,
          sampling: Yi,
          slimDOMOptions: Ki,
          iframeManager: bi,
          stylesheetManager: Mi,
          canvasManager: rl,
          keepIframeSrcFn: Vi,
          processedNodeManager: Ji
        },
        mirror: jl
      });
      gl = function() {
        let ii = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (!Oi) return;
        hl({
          type: nm.Meta,
          data: {
            href: window.location.href,
            width: lm(),
            height: mm()
          }
        }, ii), Mi.reset(), wi.init(), bm.forEach((ii => ii.lock()));
        const ui = function(ii, ui) {
          const {
            mirror: Ui = new gi,
            blockClass: ei = "rr-block",
            blockSelector: Ri = null,
            maskTextClass: Wi = "rr-mask",
            maskTextSelector: mi = null,
            inlineStylesheet: li = !0,
            inlineImages: Gi = !1,
            recordCanvas: Ii = !1,
            maskAllInputs: vi = !1,
            maskTextFn: Si,
            maskInputFn: Pi,
            slimDOM: Di = !1,
            dataURLOptions: Zi,
            preserveWhiteSpace: Xi,
            onSerialize: Qi,
            onIframeLoad: zi,
            iframeLoadTimeout: Yi,
            onStylesheetLoad: di,
            stylesheetLoadTimeout: si,
            keepIframeSrcFn: Oi = () => !1
          } = ui;
          return vu(ii, {
            doc: ii,
            mirror: Ui,
            blockClass: ei,
            blockSelector: Ri,
            maskTextClass: Wi,
            maskTextSelector: mi,
            skipChild: !1,
            inlineStylesheet: li,
            maskInputOptions: !0 === vi ? {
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
            } : !1 === vi ? {
              password: !0
            } : vi,
            maskTextFn: Si,
            maskInputFn: Pi,
            slimDOMOptions: Iu(Di),
            dataURLOptions: Zi,
            inlineImages: Gi,
            recordCanvas: Ii,
            preserveWhiteSpace: Xi,
            onSerialize: Qi,
            onIframeLoad: zi,
            iframeLoadTimeout: Yi,
            onStylesheetLoad: di,
            stylesheetLoadTimeout: si,
            keepIframeSrcFn: Oi,
            newlyAddedElement: !1
          })
        }(document, {
          mirror: jl,
          blockClass: Ri,
          blockSelector: Wi,
          maskTextClass: Gi,
          maskTextSelector: Ii,
          inlineStylesheet: vi,
          maskAllInputs: yi,
          maskTextFn: Xi,
          maskInputFn: Zi,
          slimDOM: Ki,
          dataURLOptions: di,
          recordCanvas: ti,
          inlineImages: ji,
          onSerialize: ii => {
            Ym(ii, jl) && bi.addIframe(ii), dm(ii, jl) && Mi.trackLinkElement(ii), Om(ii) && wi.addShadowRoot(CW.shadowRoot(ii), document)
          },
          onIframeLoad: (ii, ui) => {
            bi.attachIframe(ii, ui), wi.observeAttachShadow(ii)
          },
          onStylesheetLoad: (ii, ui) => {
            Mi.attachLinkElement(ii, ui)
          },
          keepIframeSrcFn: Vi
        });
        if (!ui) return console.warn("Failed to snapshot the document");
        hl({
          type: nm.FullSnapshot,
          data: {
            node: ui,
            initialOffset: Wm(window)
          }
        }, ii), bm.forEach((ii => ii.unlock())), document.adoptedStyleSheets && document.adoptedStyleSheets.length > 0 && Mi.adoptStyleSheets(document.adoptedStyleSheets, jl.getId(document))
      };
      try {
        const ii = [],
          ui = ii => {
            var ui;
            return Mm(el)({
              mutationCb: xi,
              mousemoveCb: (ii, ui) => hl({
                type: nm.IncrementalSnapshot,
                data: {
                  source: ui,
                  positions: ii
                }
              }),
              mouseInteractionCb: ii => hl({
                type: nm.IncrementalSnapshot,
                data: {
                  source: Vm.MouseInteraction,
                  ...ii
                }
              }),
              scrollCb: ai,
              viewportResizeCb: ii => hl({
                type: nm.IncrementalSnapshot,
                data: {
                  source: Vm.ViewportResize,
                  ...ii
                }
              }),
              inputCb: ii => hl({
                type: nm.IncrementalSnapshot,
                data: {
                  source: Vm.Input,
                  ...ii
                }
              }),
              mediaInteractionCb: ii => hl({
                type: nm.IncrementalSnapshot,
                data: {
                  source: Vm.MediaInteraction,
                  ...ii
                }
              }),
              styleSheetRuleCb: ii => hl({
                type: nm.IncrementalSnapshot,
                data: {
                  source: Vm.StyleSheetRule,
                  ...ii
                }
              }),
              styleDeclarationCb: ii => hl({
                type: nm.IncrementalSnapshot,
                data: {
                  source: Vm.StyleDeclaration,
                  ...ii
                }
              }),
              canvasMutationCb: Ai,
              fontCb: ii => hl({
                type: nm.IncrementalSnapshot,
                data: {
                  source: Vm.Font,
                  ...ii
                }
              }),
              selectionCb: ii => {
                hl({
                  type: nm.IncrementalSnapshot,
                  data: {
                    source: Vm.Selection,
                    ...ii
                  }
                })
              },
              customElementCb: ii => {
                hl({
                  type: nm.IncrementalSnapshot,
                  data: {
                    source: Vm.CustomElement,
                    ...ii
                  }
                })
              },
              blockClass: Ri,
              ignoreClass: mi,
              ignoreSelector: li,
              maskTextClass: Gi,
              maskTextSelector: Ii,
              maskInputOptions: yi,
              inlineStylesheet: vi,
              sampling: Yi,
              recordDOM: Oi,
              recordCanvas: ti,
              inlineImages: ji,
              userTriggeredOnInput: ri,
              collectFonts: ki,
              doc: ii,
              maskInputFn: Zi,
              maskTextFn: Xi,
              keepIframeSrcFn: Vi,
              blockSelector: Wi,
              slimDOMOptions: Ki,
              dataURLOptions: di,
              mirror: jl,
              iframeManager: bi,
              stylesheetManager: Mi,
              shadowDomManager: wi,
              processedNodeManager: Ji,
              canvasManager: rl,
              ignoreCSSAttributes: Hi,
              plugins: (null == (ui = null == ni ? void 0 : ni.filter((ii => ii.observer))) ? void 0 : ui.map((ii => ({
                observer: ii.observer,
                options: ii.options,
                callback: ui => hl({
                  type: nm.Plugin,
                  data: {
                    plugin: ii.name,
                    payload: ui
                  }
                })
              })))) || []
            }, Qi)
          };
        bi.addLoadListener((Ui => {
          try {
            ii.push(ui(Ui.contentDocument))
          } catch (ei) {
            console.warn(ei)
          }
        }));
        const Ui = () => {
          gl(), ii.push(ui(document)), kl = !0
        };
        return ["interactive", "complete"].includes(document.readyState) ? Ui() : (ii.push(im("DOMContentLoaded", (() => {
          hl({
            type: nm.DomContentLoaded,
            data: {}
          }), "DOMContentLoaded" === qi && Ui()
        }))), ii.push(im("load", (() => {
          hl({
            type: nm.Load,
            data: {}
          }), "load" === qi && Ui()
        }), window))), () => {
          ii.forEach((ii => {
            try {
              ii()
            } catch (ui) {
              String(ui).toLowerCase().includes("cross-origin") || console.warn(ui)
            }
          })), Ji.destroy(), kl = !1, Am = void 0
        }
      } catch (Li) {
        console.warn(Li)
      }
    }

    function Vl() {
      let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window,
        ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : document;
      if ("scrollBehavior" in ui.documentElement.style && !0 !== ii.__forceSmoothScrollPolyfill__) return;
      const Ui = ii.HTMLElement || ii.Element,
        ei = {
          scroll: ii.scroll || ii.scrollTo,
          scrollBy: ii.scrollBy,
          elementScroll: Ui.prototype.scroll || li,
          scrollIntoView: Ui.prototype.scrollIntoView
        },
        Ri = ii.performance && ii.performance.now ? ii.performance.now.bind(ii.performance) : Date.now;
      const Wi = (mi = ii.navigator.userAgent, new RegExp(["MSIE ", "Trident/", "Edge/"].join("|")).test(mi) ? 1 : 0);
      var mi;

      function li(ii, ui) {
        this.scrollLeft = ii, this.scrollTop = ui
      }

      function Gi(ii) {
        if (null === ii || "object" !== typeof ii || void 0 === ii.behavior || "auto" === ii.behavior || "instant" === ii.behavior) return !0;
        if ("object" === typeof ii && "smooth" === ii.behavior) return !1;
        throw new TypeError("behavior member of ScrollOptions " + ii.behavior + " is not a valid value for enumeration ScrollBehavior.")
      }

      function Ii(ii, ui) {
        return "Y" === ui ? ii.clientHeight + Wi < ii.scrollHeight : "X" === ui ? ii.clientWidth + Wi < ii.scrollWidth : void 0
      }

      function vi(ui, Ui) {
        const ei = ii.getComputedStyle(ui, null)["overflow" + Ui];
        return "auto" === ei || "scroll" === ei
      }

      function Si(ii) {
        const ui = Ii(ii, "Y") && vi(ii, "Y"),
          Ui = Ii(ii, "X") && vi(ii, "X");
        return ui || Ui
      }

      function Pi(ui) {
        let Ui, ei, Wi, mi = (Ri() - ui.startTime) / 468;
        var li;
        mi = mi > 1 ? 1 : mi, li = mi, Ui = .5 * (1 - Math.cos(Math.PI * li)), ei = ui.startX + (ui.x - ui.startX) * Ui, Wi = ui.startY + (ui.y - ui.startY) * Ui, ui.method.call(ui.scrollable, ei, Wi), ei === ui.x && Wi === ui.y || ii.requestAnimationFrame(Pi.bind(ii, ui))
      }

      function Di(Ui, Wi, mi) {
        let Gi, Ii, vi, Si;
        const Di = Ri();
        Ui === ui.body ? (Gi = ii, Ii = ii.scrollX || ii.pageXOffset, vi = ii.scrollY || ii.pageYOffset, Si = ei.scroll) : (Gi = Ui, Ii = Ui.scrollLeft, vi = Ui.scrollTop, Si = li), Pi({
          scrollable: Gi,
          method: Si,
          startTime: Di,
          startX: Ii,
          startY: vi,
          x: Wi,
          y: mi
        })
      }
      ii.scroll = ii.scrollTo = function() {
        void 0 !== arguments[0] && (!0 !== Gi(arguments[0]) ? Di.call(ii, ui.body, void 0 !== arguments[0].left ? ~~arguments[0].left : ii.scrollX || ii.pageXOffset, void 0 !== arguments[0].top ? ~~arguments[0].top : ii.scrollY || ii.pageYOffset) : ei.scroll.call(ii, void 0 !== arguments[0].left ? arguments[0].left : "object" !== typeof arguments[0] ? arguments[0] : ii.scrollX || ii.pageXOffset, void 0 !== arguments[0].top ? arguments[0].top : void 0 !== arguments[1] ? arguments[1] : ii.scrollY || ii.pageYOffset))
      }, ii.scrollBy = function() {
        void 0 !== arguments[0] && (Gi(arguments[0]) ? ei.scrollBy.call(ii, void 0 !== arguments[0].left ? arguments[0].left : "object" !== typeof arguments[0] ? arguments[0] : 0, void 0 !== arguments[0].top ? arguments[0].top : void 0 !== arguments[1] ? arguments[1] : 0) : Di.call(ii, ui.body, ~~arguments[0].left + (ii.scrollX || ii.pageXOffset), ~~arguments[0].top + (ii.scrollY || ii.pageYOffset)))
      }, Ui.prototype.scroll = Ui.prototype.scrollTo = function() {
        if (void 0 === arguments[0]) return;
        if (!0 === Gi(arguments[0])) {
          if ("number" === typeof arguments[0] && void 0 === arguments[1]) throw new SyntaxError("Value could not be converted");
          return void ei.elementScroll.call(this, void 0 !== arguments[0].left ? ~~arguments[0].left : "object" !== typeof arguments[0] ? ~~arguments[0] : this.scrollLeft, void 0 !== arguments[0].top ? ~~arguments[0].top : void 0 !== arguments[1] ? ~~arguments[1] : this.scrollTop)
        }
        const ii = arguments[0].left,
          ui = arguments[0].top;
        Di.call(this, this, "undefined" === typeof ii ? this.scrollLeft : ~~ii, "undefined" === typeof ui ? this.scrollTop : ~~ui)
      }, Ui.prototype.scrollBy = function() {
        void 0 !== arguments[0] && (!0 !== Gi(arguments[0]) ? this.scroll({
          left: ~~arguments[0].left + this.scrollLeft,
          top: ~~arguments[0].top + this.scrollTop,
          behavior: arguments[0].behavior
        }) : ei.elementScroll.call(this, void 0 !== arguments[0].left ? ~~arguments[0].left + this.scrollLeft : ~~arguments[0] + this.scrollLeft, void 0 !== arguments[0].top ? ~~arguments[0].top + this.scrollTop : ~~arguments[1] + this.scrollTop))
      }, Ui.prototype.scrollIntoView = function() {
        if (!0 === Gi(arguments[0])) return void ei.scrollIntoView.call(this, void 0 === arguments[0] || arguments[0]);
        const Ui = function(ii) {
            for (; ii !== ui.body && !1 === Si(ii);) ii = ii.parentNode || ii.host;
            return ii
          }(this),
          Ri = Ui.getBoundingClientRect(),
          Wi = this.getBoundingClientRect();
        Ui !== ui.body ? (Di.call(this, Ui, Ui.scrollLeft + Wi.left - Ri.left, Ui.scrollTop + Wi.top - Ri.top), "fixed" !== ii.getComputedStyle(Ui).position && ii.scrollBy({
          left: Ri.left,
          top: Ri.top,
          behavior: "smooth"
        })) : ii.scrollBy({
          left: Wi.left,
          top: Wi.top,
          behavior: "smooth"
        })
      }
    }
    nl.addCustomEvent = (ii, ui) => {
      if (!kl) throw new Error("please add custom event after start recording");
      hl({
        type: nm.Custom,
        data: {
          tag: ii,
          payload: ui
        }
      })
    }, nl.freezePage = () => {
      bm.forEach((ii => ii.freeze()))
    }, nl.takeFullSnapshot = ii => {
      if (!kl) throw new Error("please take full snapshot after start recording");
      gl(ii)
    }, nl.mirror = jl;
    class Hl {
      constructor() {
        let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
          ui = arguments.length > 1 ? arguments[1] : void 0;
        Wi(this, "timeOffset", 0), Wi(this, "speed"), Wi(this, "actions"), Wi(this, "raf", null), Wi(this, "lastTimestamp"), this.actions = ii, this.speed = ui.speed
      }
      addAction(ii) {
        const ui = !0 === this.raf;
        if (!this.actions.length || this.actions[this.actions.length - 1].delay <= ii.delay) this.actions.push(ii);
        else {
          const ui = this.findActionIndex(ii);
          this.actions.splice(ui, 0, ii)
        }
        ui && (this.raf = requestAnimationFrame(this.rafCheck.bind(this)))
      }
      start() {
        this.timeOffset = 0, this.lastTimestamp = performance.now(), this.raf = requestAnimationFrame(this.rafCheck.bind(this))
      }
      updateLiveTime() {
        !0 === this.raf && this.rafCheck()
      }
      rafCheck() {
        const ii = performance.now();
        for (this.timeOffset += (ii - this.lastTimestamp) * this.speed, this.lastTimestamp = ii; this.actions.length;) {
          const ii = this.actions[0];
          if (!(this.timeOffset >= ii.delay)) break;
          this.actions.shift(), ii.doAction()
        }
        this.actions.length > 0 ? this.raf = requestAnimationFrame(this.rafCheck.bind(this)) : this.raf = !0
      }
      clear() {
        this.raf && (!0 !== this.raf && cancelAnimationFrame(this.raf), this.raf = null), this.actions.length = 0
      }
      setSpeed(ii) {
        this.speed = ii
      }
      isActive() {
        return null !== this.raf
      }
      findActionIndex(ii) {
        let ui = 0,
          Ui = this.actions.length - 1;
        for (; ui <= Ui;) {
          const ei = Math.floor((ui + Ui) / 2);
          if (this.actions[ei].delay < ii.delay) ui = ei + 1;
          else {
            if (!(this.actions[ei].delay > ii.delay)) return ei + 1;
            Ui = ei - 1
          }
        }
        return ui
      }
    }

    function El(ii, ui) {
      if (ii.type === nm.IncrementalSnapshot && ii.data.source === Vm.MouseMove && ii.data.positions && ii.data.positions.length) {
        const Ui = ii.data.positions[0].timeOffset,
          ei = ii.timestamp + Ui;
        return ii.delay = ei - ui, ei - ui
      }
      return ii.delay = ii.timestamp - ui, ii.delay
    }

    function fl(ii, ui) {
      var Ui = "function" == typeof Symbol && ii[Symbol.iterator];
      if (!Ui) return ii;
      var ei, Ri, Wi = Ui.call(ii),
        mi = [];
      try {
        for (;
          (void 0 === ui || ui-- > 0) && !(ei = Wi.next()).done;) mi.push(ei.value)
      } catch (li) {
        Ri = {
          error: li
        }
      } finally {
        try {
          ei && !ei.done && (Ui = Wi.return) && Ui.call(Wi)
        } finally {
          if (Ri) throw Ri.error
        }
      }
      return mi
    }
    var Nl, yl;
    (yl = Nl || (Nl = {}))[yl.NotStarted = 0] = "NotStarted", yl[yl.Running = 1] = "Running", yl[yl.Stopped = 2] = "Stopped";
    var Kl = {
      type: "xstate.init"
    };

    function cl(ii) {
      return void 0 === ii ? [] : [].concat(ii)
    }

    function ol(ii) {
      return {
        type: "xstate.assign",
        assignment: ii
      }
    }

    function Fl(ii, ui) {
      return "string" == typeof(ii = "string" == typeof ii && ui && ui[ii] ? ui[ii] : ii) ? {
        type: ii
      } : "function" == typeof ii ? {
        type: ii.name,
        exec: ii
      } : ii
    }

    function xl(ii) {
      return function(ui) {
        return ii === ui
      }
    }

    function al(ii) {
      return "string" == typeof ii ? {
        type: ii
      } : ii
    }

    function Al(ii, ui) {
      return {
        value: ii,
        context: ui,
        actions: [],
        changed: !1,
        matches: xl(ii)
      }
    }

    function Ml(ii, ui, Ui) {
      var ei = ui,
        Ri = !1;
      return [ii.filter((function(ii) {
        if ("xstate.assign" === ii.type) {
          Ri = !0;
          var ui = Object.assign({}, ei);
          return "function" == typeof ii.assignment ? ui = ii.assignment(ei, Ui) : Object.keys(ii.assignment).forEach((function(Ri) {
            ui[Ri] = "function" == typeof ii.assignment[Ri] ? ii.assignment[Ri](ei, Ui) : ii.assignment[Ri]
          })), ei = ui, !1
        }
        return !0
      })), ei, Ri]
    }

    function bl(ii, ui) {
      void 0 === ui && (ui = {});
      var Ui = fl(Ml(cl(ii.states[ii.initial].entry).map((function(ii) {
          return Fl(ii, ui.actions)
        })), ii.context, Kl), 2),
        ei = Ui[0],
        Ri = Ui[1],
        Wi = {
          config: ii,
          _options: ui,
          initialState: {
            value: ii.initial,
            actions: ei,
            context: Ri,
            matches: xl(ii.initial)
          },
          transition: function(ui, Ui) {
            var ei, Ri, mi = "string" == typeof ui ? {
                value: ui,
                context: ii.context
              } : ui,
              li = mi.value,
              Gi = mi.context,
              Ii = al(Ui),
              vi = ii.states[li];
            if (vi.on) {
              var Si = cl(vi.on[Ii.type]);
              try {
                for (var Pi = function(ii) {
                    var ui = "function" == typeof Symbol && Symbol.iterator,
                      Ui = ui && ii[ui],
                      ei = 0;
                    if (Ui) return Ui.call(ii);
                    if (ii && "number" == typeof ii.length) return {
                      next: function() {
                        return ii && ei >= ii.length && (ii = void 0), {
                          value: ii && ii[ei++],
                          done: !ii
                        }
                      }
                    };
                    throw new TypeError(ui ? "Object is not iterable." : "Symbol.iterator is not defined.")
                  }(Si), Di = Pi.next(); !Di.done; Di = Pi.next()) {
                  var Zi = Di.value;
                  if (void 0 === Zi) return Al(li, Gi);
                  var Xi = "string" == typeof Zi ? {
                      target: Zi
                    } : Zi,
                    Qi = Xi.target,
                    zi = Xi.actions,
                    Yi = void 0 === zi ? [] : zi,
                    di = Xi.cond,
                    si = void 0 === di ? function() {
                      return !0
                    } : di,
                    Oi = void 0 === Qi,
                    ti = null != Qi ? Qi : li,
                    Ti = ii.states[ti];
                  if (si(Gi, Ii)) {
                    var qi = fl(Ml((Oi ? cl(Yi) : [].concat(vi.exit, Yi, Ti.entry).filter((function(ii) {
                        return ii
                      }))).map((function(ii) {
                        return Fl(ii, Wi._options.actions)
                      })), Gi, Ii), 3),
                      gi = qi[0],
                      ri = qi[1],
                      ki = qi[2],
                      ji = null != Qi ? Qi : li;
                    return {
                      value: ji,
                      context: ri,
                      actions: gi,
                      changed: Qi !== li || gi.length > 0 || ki,
                      matches: xl(ji)
                    }
                  }
                }
              } catch (yl) {
                ei = {
                  error: yl
                }
              } finally {
                try {
                  Di && !Di.done && (Ri = Pi.return) && Ri.call(Pi)
                } finally {
                  if (ei) throw ei.error
                }
              }
            }
            return Al(li, Gi)
          }
        };
      return Wi
    }
    var Jl = function(ii, ui) {
      return ii.actions.forEach((function(Ui) {
        var ei = Ui.exec;
        return ei && ei(ii.context, ui)
      }))
    };

    function wl(ii) {
      var ui = ii.initialState,
        Ui = Nl.NotStarted,
        ei = new Set,
        Ri = {
          _machine: ii,
          send: function(Ri) {
            Ui === Nl.Running && (ui = ii.transition(ui, Ri), Jl(ui, al(Ri)), ei.forEach((function(ii) {
              return ii(ui)
            })))
          },
          subscribe: function(ii) {
            return ei.add(ii), ii(ui), {
              unsubscribe: function() {
                return ei.delete(ii)
              }
            }
          },
          start: function(ei) {
            if (ei) {
              var Wi = "object" == typeof ei ? ei : {
                context: ii.config.context,
                value: ei
              };
              ui = {
                value: Wi.value,
                actions: [],
                context: Wi.context,
                matches: xl(Wi.value)
              }
            }
            return Ui = Nl.Running, Jl(ui, Kl), Ri
          },
          stop: function() {
            return Ui = Nl.Stopped, ei.clear(), Ri
          },
          get state() {
            return ui
          },
          get status() {
            return Ui
          }
        };
      return Ri
    }

    function Bl(ii, ui) {
      let {
        getCastFn: Ui,
        applyEventsSynchronously: ei,
        emitter: Ri
      } = ui;
      return wl(bl({
        id: "player",
        context: ii,
        initial: "paused",
        states: {
          playing: {
            on: {
              PAUSE: {
                target: "paused",
                actions: ["pause"]
              },
              CAST_EVENT: {
                target: "playing",
                actions: "castEvent"
              },
              END: {
                target: "paused",
                actions: ["resetLastPlayedEvent", "pause"]
              },
              ADD_EVENT: {
                target: "playing",
                actions: ["addEvent"]
              }
            }
          },
          paused: {
            on: {
              PLAY: {
                target: "playing",
                actions: ["recordTimeOffset", "play"]
              },
              CAST_EVENT: {
                target: "paused",
                actions: "castEvent"
              },
              TO_LIVE: {
                target: "live",
                actions: ["startLive"]
              },
              ADD_EVENT: {
                target: "paused",
                actions: ["addEvent"]
              }
            }
          },
          live: {
            on: {
              ADD_EVENT: {
                target: "live",
                actions: ["addEvent"]
              },
              CAST_EVENT: {
                target: "live",
                actions: ["castEvent"]
              }
            }
          }
        }
      }, {
        actions: {
          castEvent: ol({
            lastPlayedEvent: (ii, ui) => "CAST_EVENT" === ui.type ? ui.payload.event : ii.lastPlayedEvent
          }),
          recordTimeOffset: ol(((ii, ui) => {
            let Ui = ii.timeOffset;
            return "payload" in ui && "timeOffset" in ui.payload && (Ui = ui.payload.timeOffset), {
              ...ii,
              timeOffset: Ui,
              baselineTime: ii.events[0].timestamp + Ui
            }
          })),
          play(ii) {
            var ui;
            const {
              timer: Wi,
              events: mi,
              baselineTime: li,
              lastPlayedEvent: Gi
            } = ii;
            Wi.clear();
            for (const Ui of mi) El(Ui, li);
            const Ii = function(ii, ui) {
              for (let Ui = ii.length - 1; Ui >= 0; Ui--) {
                const ei = ii[Ui];
                if (ei.type === nm.Meta && ei.timestamp <= ui) return ii.slice(Ui)
              }
              return ii
            }(mi, li);
            let vi = null == Gi ? void 0 : Gi.timestamp;
            (null == Gi ? void 0 : Gi.type) === nm.IncrementalSnapshot && Gi.data.source === Vm.MouseMove && (vi = Gi.timestamp + (null == (ui = Gi.data.positions[0]) ? void 0 : ui.timeOffset)), li < (vi || 0) && Ri.emit(ym.PlayBack);
            const Si = new Array;
            for (const ei of Ii)
              if (!(vi && vi < li && (ei.timestamp <= vi || ei === Gi)))
                if (ei.timestamp < li) Si.push(ei);
                else {
                  const ii = Ui(ei, !1);
                  Wi.addAction({
                    doAction: () => {
                      ii()
                    },
                    delay: ei.delay
                  })
                } ei(Si), Ri.emit(ym.Flush), Wi.start()
          },
          pause(ii) {
            ii.timer.clear()
          },
          resetLastPlayedEvent: ol((ii => ({
            ...ii,
            lastPlayedEvent: null
          }))),
          startLive: ol({
            baselineTime: (ii, ui) => (ii.timer.start(), "TO_LIVE" === ui.type && ui.payload.baselineTime ? ui.payload.baselineTime : Date.now())
          }),
          addEvent: ol(((ii, ui) => {
            const {
              baselineTime: ei,
              timer: Ri,
              events: Wi
            } = ii;
            if ("ADD_EVENT" === ui.type) {
              const {
                event: ii
              } = ui.payload;
              El(ii, ei);
              let mi = Wi.length - 1;
              if (!Wi[mi] || Wi[mi].timestamp <= ii.timestamp) Wi.push(ii);
              else {
                let ui = -1,
                  Ui = 0;
                for (; Ui <= mi;) {
                  const ui = Math.floor((Ui + mi) / 2);
                  Wi[ui].timestamp <= ii.timestamp ? Ui = ui + 1 : mi = ui - 1
                } - 1 === ui && (ui = Ui), Wi.splice(ui, 0, ii)
              }
              const li = ii.timestamp < ei,
                Gi = Ui(ii, li);
              li ? Gi() : Ri.isActive() && Ri.addAction({
                doAction: () => {
                  Gi()
                },
                delay: ii.delay
              })
            }
            return {
              ...ii,
              events: Wi
            }
          }))
        }
      }))
    }
    const pl = new Map;

    function Ll(ii, ui) {
      let Ui = pl.get(ii);
      return Ui || (Ui = new Map, pl.set(ii, Ui)), Ui.has(ui) || Ui.set(ui, []), Ui.get(ui)
    }

    function Cl(ii, ui, Ui) {
      return async ei => {
        if (ei && "object" === typeof ei && "rr_type" in ei) {
          if (Ui && (Ui.isUnchanged = !1), "ImageBitmap" === ei.rr_type && "args" in ei) {
            const Ri = await Cl(ii, ui, Ui)(ei.args);
            return await createImageBitmap.apply(null, Ri)
          }
          if ("index" in ei) {
            if (Ui || null === ui) return ei;
            const {
              rr_type: ii,
              index: Ri
            } = ei;
            return Ll(ui, ii)[Ri]
          }
          if ("args" in ei) {
            const {
              rr_type: Ri,
              args: Wi
            } = ei;
            return new(0, window[Ri])(...await Promise.all(Wi.map(Cl(ii, ui, Ui))))
          }
          if ("base64" in ei) return function(ii) {
            var ui, Ui, ei, Ri, Wi, mi = .75 * ii.length,
              li = ii.length,
              Gi = 0;
            "=" === ii[ii.length - 1] && (mi--, "=" === ii[ii.length - 2] && mi--);
            var Ii = new ArrayBuffer(mi),
              vi = new Uint8Array(Ii);
            for (ui = 0; ui < li; ui += 4) Ui = vl[ii.charCodeAt(ui)], ei = vl[ii.charCodeAt(ui + 1)], Ri = vl[ii.charCodeAt(ui + 2)], Wi = vl[ii.charCodeAt(ui + 3)], vi[Gi++] = Ui << 2 | ei >> 4, vi[Gi++] = (15 & ei) << 4 | Ri >> 2, vi[Gi++] = (3 & Ri) << 6 | 63 & Wi;
            return Ii
          }(ei.base64);
          if ("src" in ei) {
            const ui = ii.get(ei.src);
            if (ui) return ui;
            {
              const ui = new Image;
              return ui.src = ei.src, ii.set(ei.src, ui), ui
            }
          }
          if ("data" in ei && "Blob" === ei.rr_type) {
            const Ri = await Promise.all(ei.data.map(Cl(ii, ui, Ui)));
            return new Blob(Ri, {
              type: ei.type
            })
          }
        } else if (Array.isArray(ei)) {
          return await Promise.all(ei.map(Cl(ii, ui, Ui)))
        }
        return ei
      }
    }
    const iG = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject"];
    async function uG(ii) {
      let {
        mutation: ui,
        target: Ui,
        type: ei,
        imageMap: Ri,
        errorHandler: Wi
      } = ii;
      try {
        const ii = function(ii, ui) {
          try {
            return ui === fm.WebGL ? ii.getContext("webgl") || ii.getContext("experimental-webgl") : ii.getContext("webgl2")
          } catch (Ui) {
            return null
          }
        }(Ui, ei);
        if (!ii) return;
        if (ui.setter) return void(ii[ui.property] = ui.args[0]);
        const Wi = ii[ui.property],
          mi = await Promise.all(ui.args.map(Cl(Ri, ii)));
        ! function(ii, ui) {
          if (!(null == ui ? void 0 : ui.constructor)) return;
          const {
            name: Ui
          } = ui.constructor;
          if (!iG.includes(Ui)) return;
          const ei = Ll(ii, Ui);
          ei.includes(ui) || ei.push(ui)
        }(ii, Wi.apply(ii, mi))
      } catch (mi) {
        Wi(ui, mi)
      }
    }
    async function UG(ii) {
      let {
        event: ui,
        mutation: Ui,
        target: ei,
        imageMap: Ri,
        canvasEventMap: Wi,
        errorHandler: mi
      } = ii;
      try {
        const ii = Wi.get(ui) || Ui,
          li = "commands" in ii ? ii.commands : [ii];
        if ([fm.WebGL, fm.WebGL2].includes(Ui.type)) {
          for (let ii = 0; ii < li.length; ii++) {
            const ui = li[ii];
            await uG({
              mutation: ui,
              type: Ui.type,
              target: ei,
              imageMap: Ri,
              errorHandler: mi
            })
          }
          return
        }
        await async function(ii) {
          let {
            event: ui,
            mutations: Ui,
            target: ei,
            imageMap: Ri,
            errorHandler: Wi
          } = ii;
          const mi = ei.getContext("2d");
          if (!mi) return void Wi(Ui[0], new Error("Canvas context is null"));
          const li = Ui.map((async ii => Promise.all(ii.args.map(Cl(Ri, mi)))));
          (await Promise.all(li)).forEach(((ii, ei) => {
            const li = Ui[ei];
            try {
              if (li.setter) return void(mi[li.property] = li.args[0]);
              const Ui = mi[li.property];
              "drawImage" === li.property && "string" === typeof li.args[0] ? (Ri.get(ui), Ui.apply(mi, li.args)) : Ui.apply(mi, ii)
            } catch (Gi) {
              Wi(li, Gi)
            }
          }))
        }({
          event: ui,
          mutations: li,
          target: ei,
          imageMap: Ri,
          errorHandler: mi
        })
      } catch (li) {
        mi(Ui, li)
      }
    }
    class eG {
      constructor(ii) {
        Wi(this, "mediaMap", new Map), Wi(this, "warn"), Wi(this, "service"), Wi(this, "speedService"), Wi(this, "emitter"), Wi(this, "getCurrentTime"), Wi(this, "metadataCallbackMap", new Map), this.warn = ii.warn, this.service = ii.service, this.speedService = ii.speedService, this.emitter = ii.emitter, this.getCurrentTime = ii.getCurrentTime, this.emitter.on(ym.Start, this.start.bind(this)), this.emitter.on(ym.SkipStart, this.start.bind(this)), this.emitter.on(ym.Pause, this.pause.bind(this)), this.emitter.on(ym.Finish, this.pause.bind(this)), this.speedService.subscribe((() => {
          this.syncAllMediaElements()
        }))
      }
      syncAllMediaElements() {
        let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          pause: !1
        };
        this.mediaMap.forEach(((ui, Ui) => {
          this.syncTargetWithState(Ui), ii.pause && Ui.pause()
        }))
      }
      start() {
        this.syncAllMediaElements()
      }
      pause() {
        this.syncAllMediaElements({
          pause: !0
        })
      }
      seekTo(ii) {
        let {
          time: ui,
          target: Ui,
          mediaState: ei
        } = ii;
        if (ei.isPlaying) {
          const ii = (ui - ei.lastInteractionTimeOffset) / 1e3 * ei.playbackRate,
            Ri = "duration" in Ui && Ui.duration;
          if (Number.isNaN(Ri)) return void this.waitForMetadata(Ui);
          let Wi = ei.currentTimeAtLastInteraction + ii;
          Ui.loop && !1 !== Ri && (Wi %= Ri), Ui.currentTime = Wi
        } else Ui.pause(), Ui.currentTime = ei.currentTimeAtLastInteraction
      }
      waitForMetadata(ii) {
        if (this.metadataCallbackMap.has(ii)) return;
        if (!("addEventListener" in ii)) return;
        const ui = () => {
          this.metadataCallbackMap.delete(ii);
          const ui = this.mediaMap.get(ii);
          ui && this.seekTo({
            time: this.getCurrentTime(),
            target: ii,
            mediaState: ui
          })
        };
        this.metadataCallbackMap.set(ii, ui), ii.addEventListener("loadedmetadata", ui, {
          once: !0
        })
      }
      getMediaStateFromMutation(ii) {
        let {
          target: ui,
          timeOffset: Ui,
          mutation: ei
        } = ii;
        const Ri = this.mediaMap.get(ui),
          {
            type: Wi,
            playbackRate: mi,
            currentTime: li,
            muted: Gi,
            volume: Ii,
            loop: vi
          } = ei;
        return {
          isPlaying: Wi === Nm.Play || Wi !== Nm.Pause && ((null == Ri ? void 0 : Ri.isPlaying) || null !== ui.getAttribute("autoplay")),
          currentTimeAtLastInteraction: li ?? (null == Ri ? void 0 : Ri.currentTimeAtLastInteraction) ?? 0,
          lastInteractionTimeOffset: Ui,
          playbackRate: mi ?? (null == Ri ? void 0 : Ri.playbackRate) ?? 1,
          volume: Ii ?? (null == Ri ? void 0 : Ri.volume) ?? 1,
          muted: Gi ?? (null == Ri ? void 0 : Ri.muted) ?? null === ui.getAttribute("muted"),
          loop: vi ?? (null == Ri ? void 0 : Ri.loop) ?? null === ui.getAttribute("loop")
        }
      }
      syncTargetWithState(ii) {
        const ui = this.mediaMap.get(ii);
        if (!ui) return;
        const {
          muted: Ui,
          loop: ei,
          volume: Ri,
          isPlaying: Wi
        } = ui, mi = this.service.state.matches("paused"), li = ui.playbackRate * this.speedService.state.context.timer.speed;
        try {
          this.seekTo({
            time: this.getCurrentTime(),
            target: ii,
            mediaState: ui
          }), ii.volume !== Ri && (ii.volume = Ri), ii.muted = Ui, ii.loop = ei, ii.playbackRate !== li && (ii.playbackRate = li), Wi && !mi ? ii.play() : ii.pause()
        } catch (Gi) {
          this.warn(`Failed to replay media interactions: ${Gi.message||Gi}`)
        }
      }
      addMediaElements(ii, ui, Ui) {
        if (!["AUDIO", "VIDEO"].includes(ii.nodeName)) return;
        const ei = ii,
          Ri = Ui.getMeta(ei);
        if (!Ri || !("attributes" in Ri)) return;
        const Wi = this.service.state.matches("paused"),
          mi = Ri.attributes;
        let li = !1;
        li = mi.rr_mediaState ? "played" === mi.rr_mediaState : null !== ei.getAttribute("autoplay"), li && Wi && ei.pause();
        let Gi = 1;
        "number" === typeof mi.rr_mediaPlaybackRate && (Gi = mi.rr_mediaPlaybackRate);
        let Ii = !1;
        Ii = "boolean" === typeof mi.rr_mediaMuted ? mi.rr_mediaMuted : null !== ei.getAttribute("muted");
        let vi = !1;
        vi = "boolean" === typeof mi.rr_mediaLoop ? mi.rr_mediaLoop : null !== ei.getAttribute("loop");
        let Si = 1;
        "number" === typeof mi.rr_mediaVolume && (Si = mi.rr_mediaVolume);
        let Pi = 0;
        "number" === typeof mi.rr_mediaCurrentTime && (Pi = mi.rr_mediaCurrentTime), this.mediaMap.set(ei, {
          isPlaying: li,
          currentTimeAtLastInteraction: Pi,
          lastInteractionTimeOffset: ui,
          playbackRate: Gi,
          volume: Si,
          muted: Ii,
          loop: vi
        }), this.syncTargetWithState(ei)
      }
      mediaMutation(ii) {
        let {
          target: ui,
          timeOffset: Ui,
          mutation: ei
        } = ii;
        this.mediaMap.set(ui, this.getMediaStateFromMutation({
          target: ui,
          timeOffset: Ui,
          mutation: ei
        })), this.syncTargetWithState(ui)
      }
      isSupportedMediaElement(ii) {
        return ["AUDIO", "VIDEO"].includes(ii.nodeName)
      }
      reset() {
        this.mediaMap.clear()
      }
    }

    function RG(ii, ui) {
      if ("DIALOG" !== ii.nodeName || ii instanceof UW) return;
      const Ui = ii,
        ei = Ui.open,
        Ri = ei && Ui.matches("dialog:modal"),
        Wi = Ui.getAttribute("rr_open_mode"),
        mi = "string" === typeof(null == ui ? void 0 : ui.attributes.open) || "string" === typeof Ui.getAttribute("open"),
        li = "modal" === Wi;
      ei && !(Ri && "non-modal" === Wi || !Ri && li) || (Ui.isConnected ? (ei && Ui.close(), mi && (li ? Ui.showModal() : Ui.show())) : console.warn("dialog is not attached to the dom", Ui))
    }

    function WG(ii, ui) {
      if ("DIALOG" !== ii.nodeName || ii instanceof UW) return;
      const Ui = ii;
      Ui.isConnected ? null === ui.attributes.open && (Ui.removeAttribute("open"), Ui.removeAttribute("rr_open_mode")) : console.warn("dialog is not attached to the dom", Ui)
    }
    const mG = function(ii) {
        return {
          all: ii = ii || new Map,
          on: function(ui, Ui) {
            var ei = ii.get(ui);
            ei ? ei.push(Ui) : ii.set(ui, [Ui])
          },
          off: function(ui, Ui) {
            var ei = ii.get(ui);
            ei && (Ui ? ei.splice(ei.indexOf(Ui) >>> 0, 1) : ii.set(ui, []))
          },
          emit: function(ui, Ui) {
            var ei = ii.get(ui);
            ei && ei.slice().map((function(ii) {
              ii(Ui)
            })), (ei = ii.get("*")) && ei.slice().map((function(ii) {
              ii(ui, Ui)
            }))
          }
        }
      },
      lG = "[replayer]",
      GG = {
        duration: 500,
        lineCap: "round",
        lineWidth: 3,
        strokeStyle: "red"
      };

    function IG(ii) {
      return ii.type == nm.IncrementalSnapshot && (ii.data.source == Vm.TouchMove || ii.data.source == Vm.MouseInteraction && ii.data.type == Hm.TouchStart)
    }
    class vG {
      constructor(ii, ui) {
        var Ui = this;
        if (Wi(this, "wrapper"), Wi(this, "iframe"), Wi(this, "UNSAFE_replayCanvas", !1), Wi(this, "service"), Wi(this, "speedService"), Wi(this, "config"), Wi(this, "usingVirtualDom", !1), Wi(this, "virtualDom", new qW), Wi(this, "mouse"), Wi(this, "mouseTail", null), Wi(this, "tailPositions", []), Wi(this, "emitter", mG()), Wi(this, "nextUserInteractionEvent"), Wi(this, "legacy_missingNodeRetryMap", {}), Wi(this, "cache", CU()), Wi(this, "imageMap", new Map), Wi(this, "canvasEventMap", new Map), Wi(this, "mirror", ri()), Wi(this, "styleMirror", new hm), Wi(this, "mediaManager"), Wi(this, "firstFullSnapshot", null), Wi(this, "newDocumentQueue", []), Wi(this, "mousePos", null), Wi(this, "touchActive", null), Wi(this, "lastMouseDownEvent", null), Wi(this, "lastHoveredRootNode"), Wi(this, "lastSelectionData", null), Wi(this, "constructedStyleMutations", []), Wi(this, "adoptedStyleSheets", []), Wi(this, "handleResize", (ii => {
            this.iframe.style.display = "inherit";
            for (const ui of [this.mouseTail, this.iframe]) ui && (ui.setAttribute("width", String(ii.width)), ui.setAttribute("height", String(ii.height)))
          })), Wi(this, "applyEventsSynchronously", (ii => {
            for (const ui of ii) {
              switch (ui.type) {
                case nm.DomContentLoaded:
                case nm.Load:
                  continue;
                case nm.FullSnapshot:
                case nm.Meta:
                case nm.Plugin:
                case nm.IncrementalSnapshot:
              }
              this.getCastFn(ui, !0)()
            }
          })), Wi(this, "getCastFn", (function(ii) {
            let ui, ei = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            switch (ii.type) {
              case nm.DomContentLoaded:
              case nm.Load:
                break;
              case nm.Custom:
                ui = () => {
                  Ui.emitter.emit(ym.CustomEvent, ii)
                };
                break;
              case nm.Meta:
                ui = () => Ui.emitter.emit(ym.Resize, {
                  width: ii.data.width,
                  height: ii.data.height
                });
                break;
              case nm.FullSnapshot:
                ui = () => {
                  var ui;
                  if (Ui.firstFullSnapshot) {
                    if (Ui.firstFullSnapshot === ii) return void(Ui.firstFullSnapshot = !0)
                  } else Ui.firstFullSnapshot = !0;
                  Ui.mediaManager.reset(), Ui.styleMirror.reset(), Ui.rebuildFullSnapshot(ii, ei), null == (ui = Ui.iframe.contentWindow) || ui.scrollTo(ii.data.initialOffset)
                };
                break;
              case nm.IncrementalSnapshot:
                ui = () => {
                  if (Ui.applyIncremental(ii, ei), !ei && (ii === Ui.nextUserInteractionEvent && (Ui.nextUserInteractionEvent = null, Ui.backToNormal()), Ui.config.skipInactive && !Ui.nextUserInteractionEvent)) {
                    for (const ui of Ui.service.state.context.events)
                      if (!(ui.timestamp <= ii.timestamp) && Ui.isUserInteraction(ui)) {
                        ui.delay - ii.delay > Ui.config.inactivePeriodThreshold * Ui.speedService.state.context.timer.speed && (Ui.nextUserInteractionEvent = ui);
                        break
                      } if (Ui.nextUserInteractionEvent) {
                      const ui = Ui.nextUserInteractionEvent.delay - ii.delay,
                        ei = {
                          speed: Math.min(Math.round(ui / 5e3), Ui.config.maxSpeed)
                        };
                      Ui.speedService.send({
                        type: "FAST_FORWARD",
                        payload: ei
                      }), Ui.emitter.emit(ym.SkipStart, ei)
                    }
                  }
                }
            }
            return () => {
              ui && ui();
              for (const ui of Ui.config.plugins || []) ui.handler && ui.handler(ii, ei, {
                replayer: Ui
              });
              Ui.service.send({
                type: "CAST_EVENT",
                payload: {
                  event: ii
                }
              });
              const Ri = Ui.service.state.context.events.length - 1;
              if (!Ui.config.liveMode && ii === Ui.service.state.context.events[Ri]) {
                const ui = () => {
                  Ri < Ui.service.state.context.events.length - 1 || (Ui.backToNormal(), Ui.service.send("END"), Ui.emitter.emit(ym.Finish))
                };
                let ei = 50;
                ii.type === nm.IncrementalSnapshot && ii.data.source === Vm.MouseMove && ii.data.positions.length && (ei += Math.max(0, -ii.data.positions[0].timeOffset)), setTimeout(ui, ei)
              }
              Ui.emitter.emit(ym.EventCast, ii)
            }
          })), !(null == ui ? void 0 : ui.liveMode) && ii.length < 2) throw new Error("Replayer need at least 2 events.");
        const ei = {
          speed: 1,
          maxSpeed: 360,
          root: document.body,
          loadTimeout: 0,
          skipInactive: !1,
          inactivePeriodThreshold: 1e4,
          showWarning: !0,
          showDebug: !1,
          blockClass: "rr-block",
          liveMode: !1,
          insertStyleRules: [],
          triggerFocus: !0,
          UNSAFE_replayCanvas: !1,
          pauseAnimation: !0,
          mouseTail: GG,
          useVirtualDom: !0,
          logger: console
        };
        this.config = Object.assign({}, ei, ui), this.handleResize = this.handleResize.bind(this), this.getCastFn = this.getCastFn.bind(this), this.applyEventsSynchronously = this.applyEventsSynchronously.bind(this), this.emitter.on(ym.Resize, this.handleResize), this.setupDom();
        for (const Wi of this.config.plugins || []) Wi.getMirror && Wi.getMirror({
          nodeMirror: this.mirror
        });
        this.emitter.on(ym.Flush, (() => {
          if (this.usingVirtualDom) {
            const Ui = {
              mirror: this.mirror,
              applyCanvas: (ii, ui, Ui) => {
                UG({
                  event: ii,
                  mutation: ui,
                  target: Ui,
                  imageMap: this.imageMap,
                  canvasEventMap: this.canvasEventMap,
                  errorHandler: this.warnCanvasMutationFailed.bind(this)
                })
              },
              applyInput: this.applyInput.bind(this),
              applyScroll: this.applyScroll.bind(this),
              applyStyleSheetMutation: (ii, ui) => {
                ii.source === Vm.StyleSheetRule ? this.applyStyleSheetRule(ii, ui) : ii.source === Vm.StyleDeclaration && this.applyStyleDeclaration(ii, ui)
              },
              afterAppend: (ii, ui) => {
                for (const Ui of this.config.plugins || []) Ui.onBuild && Ui.onBuild(ii, {
                  id: ui,
                  replayer: this
                })
              }
            };
            if (this.iframe.contentDocument) try {
              dW(this.iframe.contentDocument, this.virtualDom, Ui, this.virtualDom.mirror)
            } catch (ii) {
              this.warn(ii)
            }
            if (this.virtualDom.destroyTree(), this.usingVirtualDom = !1, Object.keys(this.legacy_missingNodeRetryMap).length)
              for (const ii in this.legacy_missingNodeRetryMap) try {
                const ui = this.legacy_missingNodeRetryMap[ii],
                  ei = OW(ui.node, this.mirror, this.virtualDom.mirror);
                dW(ei, ui.node, Ui, this.virtualDom.mirror), ui.node = ei
              } catch (ui) {
                this.warn(ui)
              }
            this.constructedStyleMutations.forEach((ii => {
              this.applyStyleSheetMutation(ii)
            })), this.constructedStyleMutations = [], this.adoptedStyleSheets.forEach((ii => {
              this.applyAdoptedStyleSheet(ii)
            })), this.adoptedStyleSheets = []
          }
          if (this.mousePos && (this.moveAndHover(this.mousePos.x, this.mousePos.y, this.mousePos.id, !0, this.mousePos.debugData), this.mousePos = null), !0 === this.touchActive ? this.mouse.classList.add("touch-active") : !1 === this.touchActive && this.mouse.classList.remove("touch-active"), this.touchActive = null, this.lastMouseDownEvent) {
            const [ii, ui] = this.lastMouseDownEvent;
            ii.dispatchEvent(ui)
          }
          this.lastMouseDownEvent = null, this.lastSelectionData && (this.applySelection(this.lastSelectionData), this.lastSelectionData = null)
        })), this.emitter.on(ym.PlayBack, (() => {
          this.firstFullSnapshot = null, this.mirror.reset(), this.styleMirror.reset(), this.mediaManager.reset()
        }));
        const Ri = new Hl([], {
          speed: this.config.speed
        });
        this.service = Bl({
          events: ii.map((ii => ui && ui.unpackFn ? ui.unpackFn(ii) : ii)).sort(((ii, ui) => ii.timestamp - ui.timestamp)),
          timer: Ri,
          timeOffset: 0,
          baselineTime: 0,
          lastPlayedEvent: null
        }, {
          getCastFn: this.getCastFn,
          applyEventsSynchronously: this.applyEventsSynchronously,
          emitter: this.emitter
        }), this.service.start(), this.service.subscribe((ii => {
          this.emitter.emit(ym.StateChange, {
            player: ii
          })
        })), this.speedService = wl(bl({
          id: "speed",
          context: {
            normalSpeed: -1,
            timer: Ri
          },
          initial: "normal",
          states: {
            normal: {
              on: {
                FAST_FORWARD: {
                  target: "skipping",
                  actions: ["recordSpeed", "setSpeed"]
                },
                SET_SPEED: {
                  target: "normal",
                  actions: ["setSpeed"]
                }
              }
            },
            skipping: {
              on: {
                BACK_TO_NORMAL: {
                  target: "normal",
                  actions: ["restoreSpeed"]
                },
                SET_SPEED: {
                  target: "normal",
                  actions: ["setSpeed"]
                }
              }
            }
          }
        }, {
          actions: {
            setSpeed: (ii, ui) => {
              "payload" in ui && ii.timer.setSpeed(ui.payload.speed)
            },
            recordSpeed: ol({
              normalSpeed: ii => ii.timer.speed
            }),
            restoreSpeed: ii => {
              ii.timer.setSpeed(ii.normalSpeed)
            }
          }
        })), this.speedService.start(), this.speedService.subscribe((ii => {
          this.emitter.emit(ym.StateChange, {
            speed: ii
          })
        })), this.mediaManager = new eG({
          warn: this.warn.bind(this),
          service: this.service,
          speedService: this.speedService,
          emitter: this.emitter,
          getCurrentTime: this.getCurrentTime.bind(this)
        });
        const mi = this.service.state.context.events.find((ii => ii.type === nm.Meta)),
          li = this.service.state.context.events.find((ii => ii.type === nm.FullSnapshot));
        if (mi) {
          const {
            width: ii,
            height: ui
          } = mi.data;
          setTimeout((() => {
            this.emitter.emit(ym.Resize, {
              width: ii,
              height: ui
            })
          }), 0)
        }
        li && setTimeout((() => {
          var ii;
          this.firstFullSnapshot || (this.firstFullSnapshot = li, this.rebuildFullSnapshot(li), null == (ii = this.iframe.contentWindow) || ii.scrollTo(li.data.initialOffset))
        }), 1), this.service.state.context.events.find(IG) && this.mouse.classList.add("touch-device")
      }
      get timer() {
        return this.service.state.context.timer
      }
      on(ii, ui) {
        return this.emitter.on(ii, ui), this
      }
      off(ii, ui) {
        return this.emitter.off(ii, ui), this
      }
      setConfig(ii) {
        Object.keys(ii).forEach((ui => {
          ii[ui], this.config[ui] = ii[ui]
        })), this.config.skipInactive || this.backToNormal(), "undefined" !== typeof ii.speed && this.speedService.send({
          type: "SET_SPEED",
          payload: {
            speed: ii.speed
          }
        }), "undefined" !== typeof ii.mouseTail && (!1 === ii.mouseTail ? this.mouseTail && (this.mouseTail.style.display = "none") : (this.mouseTail || (this.mouseTail = document.createElement("canvas"), this.mouseTail.width = Number.parseFloat(this.iframe.width), this.mouseTail.height = Number.parseFloat(this.iframe.height), this.mouseTail.classList.add("replayer-mouse-tail"), this.wrapper.insertBefore(this.mouseTail, this.iframe)), this.mouseTail.style.display = "inherit"))
      }
      getMetaData() {
        const ii = this.service.state.context.events[0],
          ui = this.service.state.context.events[this.service.state.context.events.length - 1];
        return {
          startTime: ii.timestamp,
          endTime: ui.timestamp,
          totalTime: ui.timestamp - ii.timestamp
        }
      }
      getCurrentTime() {
        return this.config.liveMode && this.timer.updateLiveTime(), this.timer.timeOffset + this.getTimeOffset()
      }
      getTimeOffset() {
        const {
          baselineTime: ii,
          events: ui
        } = this.service.state.context;
        return ii - ui[0].timestamp
      }
      getMirror() {
        return this.mirror
      }
      play() {
        let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        var ui, Ui;
        this.service.state.matches("paused") || this.service.send({
          type: "PAUSE"
        }), this.service.send({
          type: "PLAY",
          payload: {
            timeOffset: ii
          }
        }), null == (Ui = null == (ui = this.iframe.contentDocument) ? void 0 : ui.getElementsByTagName("html")[0]) || Ui.classList.remove("rrweb-paused"), this.emitter.emit(ym.Start)
      }
      pause(ii) {
        var ui, Ui;
        void 0 === ii && this.service.state.matches("playing") && this.service.send({
          type: "PAUSE"
        }), "number" === typeof ii && (this.play(ii), this.service.send({
          type: "PAUSE"
        })), null == (Ui = null == (ui = this.iframe.contentDocument) ? void 0 : ui.getElementsByTagName("html")[0]) || Ui.classList.add("rrweb-paused"), this.emitter.emit(ym.Pause)
      }
      resume() {
        let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        this.warn("The 'resume' was deprecated in 1.0. Please use 'play' method which has the same interface."), this.play(ii), this.emitter.emit(ym.Resume)
      }
      destroy() {
        this.pause(), this.mirror.reset(), this.styleMirror.reset(), this.mediaManager.reset(), this.config.root.removeChild(this.wrapper), this.emitter.emit(ym.Destroy)
      }
      startLive(ii) {
        this.service.send({
          type: "TO_LIVE",
          payload: {
            baselineTime: ii
          }
        })
      }
      addEvent(ii) {
        const ui = this.config.unpackFn ? this.config.unpackFn(ii) : ii;
        IG(ui) && this.mouse.classList.add("touch-device"), Promise.resolve().then((() => this.service.send({
          type: "ADD_EVENT",
          payload: {
            event: ui
          }
        })))
      }
      enableInteract() {
        this.iframe.setAttribute("scrolling", "auto"), this.iframe.style.pointerEvents = "auto"
      }
      disableInteract() {
        this.iframe.setAttribute("scrolling", "no"), this.iframe.style.pointerEvents = "none"
      }
      resetCache() {
        this.cache = CU()
      }
      setupDom() {
        this.wrapper = document.createElement("div"), this.wrapper.classList.add("replayer-wrapper"), this.config.root.appendChild(this.wrapper), this.mouse = document.createElement("div"), this.mouse.classList.add("replayer-mouse"), this.wrapper.appendChild(this.mouse), !1 !== this.config.mouseTail && (this.mouseTail = document.createElement("canvas"), this.mouseTail.classList.add("replayer-mouse-tail"), this.mouseTail.style.display = "inherit", this.wrapper.appendChild(this.mouseTail)), this.config.UNSAFE_replayCanvas ? (this.iframe = document.createElement("iframe"), this.iframe.setAttribute("sandbox", "allow-same-origin allow-scripts"), this.wrapper.appendChild(this.iframe), this.UNSAFE_replayCanvas = !0) : (this.iframe = function(ii) {
          var ui;
          if (!ii.root.isConnected) throw new Error(ie);
          const Ui = ii.root.ownerDocument.createElement("iframe");
          for (const [Ri, Wi] of Object.entries(ii.iframeAttributes || {})) "sandbox" !== Ri && Ui.setAttribute(Ri, Wi);
          Ui.setAttribute("sandbox", "allow-same-origin"), ii.root.appendChild(Ui);
          const ei = Ui.contentDocument;
          if (!ei || !Ui.contentWindow) throw null == (ui = Ui.parentNode) || ui.removeChild(Ui), new Error(ie);
          return ue.add(ei), Ui
        }({
          root: this.wrapper
        }), this.UNSAFE_replayCanvas = !1), this.iframe.style.display = "none", this.disableInteract(), this.iframe.contentWindow && this.iframe.contentDocument && (Vl(this.iframe.contentWindow, this.iframe.contentDocument), Xm(this.iframe.contentWindow))
      }
      rebuildFullSnapshot(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (!this.iframe.contentDocument) return this.warn("Looks like your replayer has been destroyed.");
        Object.keys(this.legacy_missingNodeRetryMap).length && this.warn("Found unresolved missing node map", this.legacy_missingNodeRetryMap), this.legacy_missingNodeRetryMap = {};
        const Ui = [],
          ei = new Set,
          Ri = (ui, Ri) => {
            if ("DIALOG" === ui.nodeName && ei.add(ui), this.collectIframeAndAttachDocument(Ui, ui), this.mediaManager.isSupportedMediaElement(ui)) {
              const {
                events: Ui
              } = this.service.state.context;
              this.mediaManager.addMediaElements(ui, ii.timestamp - Ui[0].timestamp, this.mirror)
            }
            for (const ii of this.config.plugins || []) ii.onBuild && ii.onBuild(ui, {
              id: Ri,
              replayer: this
            })
          };
        this.usingVirtualDom && (this.virtualDom.destroyTree(), this.usingVirtualDom = !1), this.mirror.reset(), me(ii.data.node, {
          doc: this.iframe.contentDocument,
          afterAppend: Ri,
          cache: this.cache,
          mirror: this.mirror,
          UNSAFE_allowUnprotectedRebuild: this.UNSAFE_replayCanvas
        }), Ri(this.iframe.contentDocument, ii.data.node.id);
        for (const {
            mutationInQueue: li,
            builtNode: Gi
          }
          of Ui) this.attachDocumentToIframe(li, Gi), this.newDocumentQueue = this.newDocumentQueue.filter((ii => ii !== li));
        const {
          documentElement: Wi,
          head: mi
        } = this.iframe.contentDocument;
        this.insertStyleRules(Wi, mi), ei.forEach((ii => RG(ii))), this.service.state.matches("playing") || this.iframe.contentDocument.getElementsByTagName("html")[0].classList.add("rrweb-paused"), this.emitter.emit(ym.FullsnapshotRebuilded, ii), ui || this.waitForStylesheetLoad(), this.config.UNSAFE_replayCanvas && this.preloadAllImages()
      }
      insertStyleRules(ii, ui) {
        var Ui;
        const ei = (Ri = this.config.blockClass, [`.${Ri} { background: currentColor }`, "noscript { display: none !important; }"]).concat(this.config.insertStyleRules);
        var Ri;
        if (this.config.pauseAnimation && ei.push("html.rrweb-paused *, html.rrweb-paused *:before, html.rrweb-paused *:after { animation-play-state: paused !important; }"), ei.length)
          if (this.usingVirtualDom) {
            const Ui = this.virtualDom.createElement("style");
            this.virtualDom.mirror.add(Ui, cW(Ui, this.virtualDom.unserializedId)), ii.insertBefore(Ui, ui), Ui.rules.push({
              source: Vm.StyleSheetRule,
              adds: ei.map(((ii, ui) => ({
                rule: ii,
                index: ui
              })))
            })
          } else {
            const Ri = document.createElement("style");
            ii.insertBefore(Ri, ui);
            for (let ii = 0; ii < ei.length; ii++) null == (Ui = Ri.sheet) || Ui.insertRule(ei[ii], ii)
          }
      }
      attachDocumentToIframe(ii, ui) {
        const Ui = this.usingVirtualDom ? this.virtualDom.mirror : this.mirror,
          ei = [],
          Ri = new Set,
          Wi = (ii, Wi) => {
            "DIALOG" === ii.nodeName && Ri.add(ii), this.collectIframeAndAttachDocument(ei, ii);
            const mi = Ui.getMeta(ii);
            if ((null == mi ? void 0 : mi.type) === Km.Element && "HTML" === (null == mi ? void 0 : mi.tagName.toUpperCase())) {
              const {
                documentElement: ii,
                head: Ui
              } = ui.contentDocument;
              this.insertStyleRules(ii, Ui)
            }
            if (!this.usingVirtualDom)
              for (const ui of this.config.plugins || []) ui.onBuild && ui.onBuild(ii, {
                id: Wi,
                replayer: this
              })
          };
        We(ii.node, {
          doc: ui.contentDocument,
          mirror: Ui,
          hackCss: !0,
          skipChild: !1,
          afterAppend: Wi,
          cache: this.cache
        }), Wi(ui.contentDocument, ii.node.id);
        for (const {
            mutationInQueue: mi,
            builtNode: li
          }
          of ei) this.attachDocumentToIframe(mi, li), this.newDocumentQueue = this.newDocumentQueue.filter((ii => ii !== mi));
        Ri.forEach((ii => RG(ii)))
      }
      collectIframeAndAttachDocument(ii, ui) {
        if (Ym(ui, this.mirror)) {
          const Ui = this.newDocumentQueue.find((ii => ii.parentId === this.mirror.getId(ui)));
          Ui && ii.push({
            mutationInQueue: Ui,
            builtNode: ui
          })
        }
      }
      waitForStylesheetLoad() {
        var ii;
        const ui = null == (ii = this.iframe.contentDocument) ? void 0 : ii.head;
        if (ui) {
          const ii = new Set;
          let Ui, ei = this.service.state;
          const Ri = () => {
            ei = this.service.state
          };
          this.emitter.on(ym.Start, Ri), this.emitter.on(ym.Pause, Ri);
          const Wi = () => {
            this.emitter.off(ym.Start, Ri), this.emitter.off(ym.Pause, Ri)
          };
          ui.querySelectorAll('link[rel="stylesheet"]').forEach((ui => {
            ui.sheet || (ii.add(ui), ui.addEventListener("load", (() => {
              ii.delete(ui), 0 === ii.size && -1 !== Ui && (ei.matches("playing") && this.play(this.getCurrentTime()), this.emitter.emit(ym.LoadStylesheetEnd), Ui && clearTimeout(Ui), Wi())
            })))
          })), ii.size > 0 && (this.service.send({
            type: "PAUSE"
          }), this.emitter.emit(ym.LoadStylesheetStart), Ui = setTimeout((() => {
            ei.matches("playing") && this.play(this.getCurrentTime()), Ui = -1, Wi()
          }), this.config.loadTimeout))
        }
      }
      async preloadAllImages() {
        const ii = [];
        for (const ui of this.service.state.context.events)
          if (ui.type === nm.IncrementalSnapshot && ui.data.source === Vm.CanvasMutation) {
            ii.push(this.deserializeAndPreloadCanvasEvents(ui.data, ui));
            ("commands" in ui.data ? ui.data.commands : [ui.data]).forEach((ii => {
              this.preloadImages(ii, ui)
            }))
          } return Promise.all(ii)
      }
      preloadImages(ii, ui) {
        if ("drawImage" === ii.property && "string" === typeof ii.args[0] && !this.imageMap.has(ui)) {
          const ii = document.createElement("canvas"),
            ui = ii.getContext("2d"),
            Ui = null == ui ? void 0 : ui.createImageData(ii.width, ii.height);
          null == ui || ui.putImageData(Ui, 0, 0)
        }
      }
      async deserializeAndPreloadCanvasEvents(ii, ui) {
        if (!this.canvasEventMap.has(ui)) {
          const Ui = {
            isUnchanged: !0
          };
          if ("commands" in ii) {
            const ei = await Promise.all(ii.commands.map((async ii => {
              const ui = await Promise.all(ii.args.map(Cl(this.imageMap, null, Ui)));
              return {
                ...ii,
                args: ui
              }
            })));
            !1 === Ui.isUnchanged && this.canvasEventMap.set(ui, {
              ...ii,
              commands: ei
            })
          } else {
            const ei = await Promise.all(ii.args.map(Cl(this.imageMap, null, Ui)));
            !1 === Ui.isUnchanged && this.canvasEventMap.set(ui, {
              ...ii,
              args: ei
            })
          }
        }
      }
      applyIncremental(ii, ui) {
        var Ui, ei, Ri;
        const {
          data: Wi
        } = ii;
        switch (Wi.source) {
          case Vm.Mutation:
            try {
              this.applyMutation(Wi, ui)
            } catch (mi) {
              this.warn(`Exception in mutation ${mi.message||mi}`, Wi)
            }
            break;
          case Vm.Drag:
          case Vm.TouchMove:
          case Vm.MouseMove:
            if (ui) {
              const ii = Wi.positions[Wi.positions.length - 1];
              this.mousePos = {
                x: ii.x,
                y: ii.y,
                id: ii.id,
                debugData: Wi
              }
            } else Wi.positions.forEach((Ui => {
              const ei = {
                doAction: () => {
                  this.moveAndHover(Ui.x, Ui.y, Ui.id, ui, Wi)
                },
                delay: Ui.timeOffset + ii.timestamp - this.service.state.context.baselineTime
              };
              this.timer.addAction(ei)
            })), this.timer.addAction({
              doAction() {},
              delay: ii.delay - (null == (Ui = Wi.positions[0]) ? void 0 : Ui.timeOffset)
            });
            break;
          case Vm.MouseInteraction: {
            if (-1 === Wi.id) break;
            const ii = new Event(ji(Hm[Wi.type])),
              Ui = this.mirror.getNode(Wi.id);
            if (!Ui) return this.debugNodeNotFound(Wi, Wi.id);
            this.emitter.emit(ym.MouseInteraction, {
              type: Wi.type,
              target: Ui
            });
            const {
              triggerFocus: ei
            } = this.config;
            switch (Wi.type) {
              case Hm.Blur:
                "blur" in Ui && Ui.blur();
                break;
              case Hm.Focus:
                ei && Ui.focus && Ui.focus({
                  preventScroll: !0
                });
                break;
              case Hm.Click:
              case Hm.TouchStart:
              case Hm.TouchEnd:
              case Hm.MouseDown:
              case Hm.MouseUp:
                ui ? (Wi.type === Hm.TouchStart ? this.touchActive = !0 : Wi.type === Hm.TouchEnd && (this.touchActive = !1), Wi.type === Hm.MouseDown ? this.lastMouseDownEvent = [Ui, ii] : Wi.type === Hm.MouseUp && (this.lastMouseDownEvent = null), this.mousePos = {
                  x: Wi.x || 0,
                  y: Wi.y || 0,
                  id: Wi.id,
                  debugData: Wi
                }) : (Wi.type === Hm.TouchStart && (this.tailPositions.length = 0), this.moveAndHover(Wi.x || 0, Wi.y || 0, Wi.id, ui, Wi), Wi.type === Hm.Click ? (this.mouse.classList.remove("active"), this.mouse.offsetWidth, this.mouse.classList.add("active")) : Wi.type === Hm.TouchStart ? (this.mouse.offsetWidth, this.mouse.classList.add("touch-active")) : Wi.type === Hm.TouchEnd ? this.mouse.classList.remove("touch-active") : Ui.dispatchEvent(ii));
                break;
              case Hm.TouchCancel:
                ui ? this.touchActive = !1 : this.mouse.classList.remove("touch-active");
                break;
              default:
                Ui.dispatchEvent(ii)
            }
            break
          }
          case Vm.Scroll:
            if (-1 === Wi.id) break;
            if (this.usingVirtualDom) {
              const ii = this.virtualDom.mirror.getNode(Wi.id);
              if (!ii) return this.debugNodeNotFound(Wi, Wi.id);
              ii.scrollData = Wi;
              break
            }
            this.applyScroll(Wi, ui);
            break;
          case Vm.ViewportResize:
            this.emitter.emit(ym.Resize, {
              width: Wi.width,
              height: Wi.height
            });
            break;
          case Vm.Input:
            if (-1 === Wi.id) break;
            if (this.usingVirtualDom) {
              const ii = this.virtualDom.mirror.getNode(Wi.id);
              if (!ii) return this.debugNodeNotFound(Wi, Wi.id);
              ii.inputData = Wi;
              break
            }
            this.applyInput(Wi);
            break;
          case Vm.MediaInteraction: {
            const ui = this.usingVirtualDom ? this.virtualDom.mirror.getNode(Wi.id) : this.mirror.getNode(Wi.id);
            if (!ui) return this.debugNodeNotFound(Wi, Wi.id);
            const Ui = ui,
              {
                events: ei
              } = this.service.state.context;
            this.mediaManager.mediaMutation({
              target: Ui,
              timeOffset: ii.timestamp - ei[0].timestamp,
              mutation: Wi
            });
            break
          }
          case Vm.StyleSheetRule:
          case Vm.StyleDeclaration:
            this.usingVirtualDom ? Wi.styleId ? this.constructedStyleMutations.push(Wi) : Wi.id && (null == (ei = this.virtualDom.mirror.getNode(Wi.id)) || ei.rules.push(Wi)) : this.applyStyleSheetMutation(Wi);
            break;
          case Vm.CanvasMutation:
            if (!this.config.UNSAFE_replayCanvas) return;
            if (this.usingVirtualDom) {
              const ui = this.virtualDom.mirror.getNode(Wi.id);
              if (!ui) return this.debugNodeNotFound(Wi, Wi.id);
              ui.canvasMutations.push({
                event: ii,
                mutation: Wi
              })
            } else {
              const ui = this.mirror.getNode(Wi.id);
              if (!ui) return this.debugNodeNotFound(Wi, Wi.id);
              UG({
                event: ii,
                mutation: Wi,
                target: ui,
                imageMap: this.imageMap,
                canvasEventMap: this.canvasEventMap,
                errorHandler: this.warnCanvasMutationFailed.bind(this)
              })
            }
            break;
          case Vm.Font:
            try {
              const ii = new FontFace(Wi.family, Wi.buffer ? new Uint8Array(JSON.parse(Wi.fontSource)) : Wi.fontSource, Wi.descriptors);
              null == (Ri = this.iframe.contentDocument) || Ri.fonts.add(ii)
            } catch (mi) {
              this.warn(mi)
            }
            break;
          case Vm.Selection:
            if (ui) {
              this.lastSelectionData = Wi;
              break
            }
            this.applySelection(Wi);
            break;
          case Vm.AdoptedStyleSheet:
            this.usingVirtualDom ? this.adoptedStyleSheets.push(Wi) : this.applyAdoptedStyleSheet(Wi)
        }
      }
      applyMutation(ii, ui) {
        if (this.config.useVirtualDom && !this.usingVirtualDom && ui && (this.usingVirtualDom = !0, yW(this.iframe.contentDocument, this.mirror, this.virtualDom), Object.keys(this.legacy_missingNodeRetryMap).length))
          for (const Gi in this.legacy_missingNodeRetryMap) try {
            const ii = this.legacy_missingNodeRetryMap[Gi],
              ui = NW(ii.node, this.virtualDom, this.mirror);
            ui && (ii.node = ui)
          } catch (li) {
            this.warn(li)
          }
        const Ui = this.usingVirtualDom ? this.virtualDom.mirror : this.mirror;
        ii.removes = ii.removes.filter((ui => !!Ui.getNode(ui.id) || (this.warnNodeNotFound(ii, ui.id), !1))), ii.removes.forEach((ui => {
          var ei;
          const Ri = Ui.getNode(ui.id);
          if (!Ri) return;
          let Wi = Ui.getNode(ui.parentId);
          if (!Wi) return this.warnNodeNotFound(ii, ui.parentId);
          if (ui.isShadow && Om(Wi) && (Wi = Wi.shadowRoot), Ui.removeNodeFromMap(Ri), Wi) try {
            Wi.removeChild(Ri), this.usingVirtualDom && "#text" === Ri.nodeName && "STYLE" === Wi.nodeName && (null == (ei = Wi.rules) ? void 0 : ei.length) > 0 && (Wi.rules = [])
          } catch (li) {
            if (!(li instanceof DOMException)) throw li;
            this.warn("parent could not remove child in mutation", Wi, Ri, ii)
          }
        }));
        const ei = {
            ...this.legacy_missingNodeRetryMap
          },
          Ri = [],
          Wi = ii => {
            var ui, Wi;
            if (!this.iframe.contentDocument) return this.warn("Looks like your replayer has been destroyed.");
            let mi = Ui.getNode(ii.parentId);
            if (!mi) return ii.node.type === Km.Document ? this.newDocumentQueue.push(ii) : Ri.push(ii);
            ii.node.isShadow && (Om(mi) || mi.attachShadow({
              mode: "open"
            }), mi = mi.shadowRoot);
            let li = null,
              Gi = null;
            if (ii.previousId && (li = Ui.getNode(ii.previousId)), ii.nextId && (Gi = Ui.getNode(ii.nextId)), (ii => {
                let ui = null;
                return ii.nextId && (ui = Ui.getNode(ii.nextId)), null !== ii.nextId && void 0 !== ii.nextId && -1 !== ii.nextId && !ui
              })(ii)) return Ri.push(ii);
            if (ii.node.rootId && !Ui.getNode(ii.node.rootId)) return;
            const Ii = ii.node.rootId ? Ui.getNode(ii.node.rootId) : this.usingVirtualDom ? this.virtualDom : this.iframe.contentDocument;
            if (Ym(mi, Ui)) return void this.attachDocumentToIframe(ii, mi);
            const vi = (ii, ui) => {
                if (!this.usingVirtualDom) {
                  RG(ii);
                  for (const Ui of this.config.plugins || []) Ui.onBuild && Ui.onBuild(ii, {
                    id: ui,
                    replayer: this
                  })
                }
              },
              Si = We(ii.node, {
                doc: Ii,
                mirror: Ui,
                skipChild: !0,
                hackCss: !0,
                cache: this.cache,
                afterAppend: vi
              });
            if (-1 === ii.previousId || -1 === ii.nextId) return void(ei[ii.node.id] = {
              node: Si,
              mutation: ii
            });
            const Pi = Ui.getMeta(mi);
            if (Pi && Pi.type === Km.Element && ii.node.type === Km.Text) {
              const ii = Array.isArray(mi.childNodes) ? mi.childNodes : Array.from(mi.childNodes);
              if ("textarea" === Pi.tagName)
                for (const ui of ii) ui.nodeType === mi.TEXT_NODE && mi.removeChild(ui);
              else if ("style" === Pi.tagName && 1 === ii.length)
                for (const ui of ii) ui.nodeType !== mi.TEXT_NODE || Ui.hasNode(ui) || (Si.textContent = ui.textContent, mi.removeChild(ui))
            } else if ((null == Pi ? void 0 : Pi.type) === Km.Document) {
              const Ui = mi;
              ii.node.type === Km.DocumentType && (null == (ui = Ui.childNodes[0]) ? void 0 : ui.nodeType) === Node.DOCUMENT_TYPE_NODE && Ui.removeChild(Ui.childNodes[0]), "HTML" === Si.nodeName && Ui.documentElement && Ui.removeChild(Ui.documentElement)
            }
            if (li && li.nextSibling && li.nextSibling.parentNode ? mi.insertBefore(Si, li.nextSibling) : Gi && Gi.parentNode ? mi.contains(Gi) ? mi.insertBefore(Si, Gi) : mi.insertBefore(Si, null) : mi.appendChild(Si), vi(Si, ii.node.id), this.usingVirtualDom && "#text" === Si.nodeName && "STYLE" === mi.nodeName && (null == (Wi = mi.rules) ? void 0 : Wi.length) > 0 && (mi.rules = []), Ym(Si, this.mirror)) {
              const ii = this.mirror.getId(Si),
                ui = this.newDocumentQueue.find((ui => ui.parentId === ii));
              ui && (this.attachDocumentToIframe(ui, Si), this.newDocumentQueue = this.newDocumentQueue.filter((ii => ii !== ui)))
            }(ii.previousId || ii.nextId) && this.legacy_resolveMissingNode(ei, mi, Si, ii)
          };
        ii.adds.forEach((ii => {
          Wi(ii)
        }));
        const mi = Date.now();
        for (; Ri.length;) {
          const ii = Qm(Ri);
          if (Ri.length = 0, Date.now() - mi > 500) {
            this.warn("Timeout in the loop, please check the resolve tree data:", ii);
            break
          }
          for (const ui of ii) {
            Ui.getNode(ui.value.parentId) ? zm(ui, (ii => {
              Wi(ii)
            })) : this.debug("Drop resolve tree since there is no parent for the root node.", ui)
          }
        }
        Object.keys(ei).length && Object.assign(this.legacy_missingNodeRetryMap, ei), qm(ii.texts).forEach((ui => {
          var ei;
          const Ri = Ui.getNode(ui.id);
          if (!Ri) {
            if (ii.removes.find((ii => ii.id === ui.id))) return;
            return this.warnNodeNotFound(ii, ui.id)
          }
          const Wi = Ri.parentElement;
          if (ui.value && Wi && "STYLE" === Wi.tagName ? Ri.textContent = LU(ui.value, this.cache) : Ri.textContent = ui.value, this.usingVirtualDom) {
            const ii = Ri.parentNode;
            (null == (ei = null == ii ? void 0 : ii.rules) ? void 0 : ei.length) > 0 && (ii.rules = [])
          }
        })), ii.attributes.forEach((ui => {
          var ei;
          const Ri = Ui.getNode(ui.id);
          if (!Ri) {
            if (ii.removes.find((ii => ii.id === ui.id))) return;
            return this.warnNodeNotFound(ii, ui.id)
          }
          for (const ii in ui.attributes)
            if ("string" === typeof ii) {
              const mi = ui.attributes[ii];
              if (null === mi) Ri.removeAttribute(ii), "open" === ii && WG(Ri, ui);
              else if ("string" === typeof mi) try {
                if ("_cssText" === ii && ("LINK" === Ri.nodeName || "STYLE" === Ri.nodeName)) try {
                  const ii = Ui.getMeta(Ri),
                    ei = We({
                      ...ii,
                      attributes: {
                        ...ii.attributes,
                        ...ui.attributes
                      }
                    }, {
                      doc: Ri.ownerDocument,
                      mirror: Ui,
                      skipChild: !0,
                      hackCss: !0,
                      cache: this.cache
                    });
                  Object.assign(ii.attributes, ui.attributes);
                  const Wi = Ri.nextSibling,
                    mi = Ri.parentNode;
                  if (ei && mi) {
                    mi.removeChild(Ri), mi.insertBefore(ei, Wi), Ui.replace(ui.id, ei);
                    break
                  }
                } catch (Wi) {}
                if ("value" === ii && "TEXTAREA" === Ri.nodeName) {
                  const ii = Ri;
                  ii.childNodes.forEach((ui => ii.removeChild(ui)));
                  const ui = null == (ei = Ri.ownerDocument) ? void 0 : ei.createTextNode(mi);
                  ui && ii.appendChild(ui)
                } else Ri.setAttribute(ii, mi);
                "rr_open_mode" === ii && "DIALOG" === Ri.nodeName && RG(Ri, ui)
              } catch (li) {
                this.warn("An error occurred may due to the checkout feature.", li)
              } else if ("style" === ii) {
                const ii = mi,
                  ui = Ri;
                for (const Ui in ii)
                  if (!1 === ii[Ui]) ui.style.removeProperty(Ui);
                  else if (ii[Ui] instanceof Array) {
                  const ei = ii[Ui];
                  ui.style.setProperty(Ui, ei[0], ei[1])
                } else {
                  const ei = ii[Ui];
                  ui.style.setProperty(Ui, ei)
                }
              }
            }
        }))
      }
      applyScroll(ii, ui) {
        var Ui, ei;
        const Ri = this.mirror.getNode(ii.id);
        if (!Ri) return this.debugNodeNotFound(ii, ii.id);
        const Wi = this.mirror.getMeta(Ri);
        if (Ri === this.iframe.contentDocument) null == (Ui = this.iframe.contentWindow) || Ui.scrollTo({
          top: ii.y,
          left: ii.x,
          behavior: ui ? "auto" : "smooth"
        });
        else if ((null == Wi ? void 0 : Wi.type) === Km.Document) null == (ei = Ri.defaultView) || ei.scrollTo({
          top: ii.y,
          left: ii.x,
          behavior: ui ? "auto" : "smooth"
        });
        else try {
          Ri.scrollTo({
            top: ii.y,
            left: ii.x,
            behavior: ui ? "auto" : "smooth"
          })
        } catch (mi) {}
      }
      applyInput(ii) {
        const ui = this.mirror.getNode(ii.id);
        if (!ui) return this.debugNodeNotFound(ii, ii.id);
        try {
          ui.checked = ii.isChecked, ui.value = ii.text
        } catch (Ui) {}
      }
      applySelection(ii) {
        try {
          const ui = new Set,
            Ui = ii.IP.map((ii => {
              let {
                start: Ui,
                startOffset: ei,
                end: Ri,
                endOffset: Wi
              } = ii;
              const mi = this.mirror.getNode(Ui),
                li = this.mirror.getNode(Ri);
              if (!mi || !li) return;
              const Gi = new Range;
              Gi.setStart(mi, ei), Gi.setEnd(li, Wi);
              const Ii = mi.ownerDocument,
                vi = null == Ii ? void 0 : Ii.getSelection();
              return vi && ui.add(vi), {
                range: Gi,
                selection: vi
              }
            }));
          ui.forEach((ii => ii.removeAllRanges())), Ui.forEach((ii => {
            var ui;
            return ii && (null == (ui = ii.selection) ? void 0 : ui.addRange(ii.range))
          }))
        } catch (ui) {}
      }
      applyStyleSheetMutation(ii) {
        var ui;
        let Ui = null;
        ii.styleId ? Ui = this.styleMirror.getStyle(ii.styleId) : ii.id && (Ui = (null == (ui = this.mirror.getNode(ii.id)) ? void 0 : ui.sheet) || null), Ui && (ii.source === Vm.StyleSheetRule ? this.applyStyleSheetRule(ii, Ui) : ii.source === Vm.StyleDeclaration && this.applyStyleDeclaration(ii, Ui))
      }
      applyStyleSheetRule(ii, ui) {
        var Ui, ei, Ri, Wi;
        if (null == (Ui = ii.adds) || Ui.forEach((ii => {
            let {
              rule: Ui,
              index: ei
            } = ii;
            try {
              if (Array.isArray(ei)) {
                const {
                  positions: ii,
                  index: Ri
                } = Tm(ei), Wi = tm(ui.cssRules, ii);
                null == Wi || Wi.insertRule(Ui, Ri)
              } else {
                const ii = void 0 === ei ? void 0 : Math.min(ei, ui.cssRules.length);
                null == ui || ui.insertRule(Ui, ii)
              }
            } catch (Ri) {}
          })), null == (ei = ii.removes) || ei.forEach((ii => {
            let {
              index: Ui
            } = ii;
            try {
              if (Array.isArray(Ui)) {
                const {
                  positions: ii,
                  index: ei
                } = Tm(Ui), Ri = tm(ui.cssRules, ii);
                null == Ri || Ri.deleteRule(ei || 0)
              } else null == ui || ui.deleteRule(Ui)
            } catch (ei) {}
          })), "string" === typeof ii.replace) try {
          null == (Ri = ui.replace) || Ri.call(ui, ii.replace)
        } catch (mi) {}
        if ("string" === typeof ii.replaceSync) try {
          null == (Wi = ui.replaceSync) || Wi.call(ui, ii.replaceSync)
        } catch (mi) {}
      }
      applyStyleDeclaration(ii, ui) {
        if (ii.set) {
          const Ui = tm(ui.rules, ii.index);
          (null == Ui ? void 0 : Ui.style) && Ui.style.setProperty(ii.set.property, ii.set.value, ii.set.priority)
        }
        if (ii.remove) {
          const Ui = tm(ui.rules, ii.index);
          (null == Ui ? void 0 : Ui.style) && Ui.style.removeProperty(ii.remove.property)
        }
      }
      applyAdoptedStyleSheet(ii) {
        var ui;
        const Ui = this.mirror.getNode(ii.id);
        if (!Ui) return;
        null == (ui = ii.styles) || ui.forEach((ii => {
          var ui;
          let ei = null,
            Ri = null;
          if (Om(Ui) ? Ri = (null == (ui = Ui.ownerDocument) ? void 0 : ui.defaultView) || null : "#document" === Ui.nodeName && (Ri = Ui.defaultView), Ri) try {
            ei = new Ri.CSSStyleSheet, this.styleMirror.add(ei, ii.styleId), this.applyStyleSheetRule({
              source: Vm.StyleSheetRule,
              adds: ii.rules
            }, ei)
          } catch (Wi) {}
        }));
        let ei = 0;
        const Ri = (ii, ui) => {
          const Ui = ui.map((ii => this.styleMirror.getStyle(ii))).filter((ii => null !== ii));
          Om(ii) ? ii.shadowRoot.adoptedStyleSheets = Ui : "#document" === ii.nodeName && (ii.adoptedStyleSheets = Ui), Ui.length !== ui.length && ei < 10 && (setTimeout((() => Ri(ii, ui)), 0 + 100 * ei), ei++)
        };
        Ri(Ui, ii.styleIds)
      }
      legacy_resolveMissingNode(ii, ui, Ui, ei) {
        const {
          previousId: Ri,
          nextId: Wi
        } = ei, mi = Ri && ii[Ri], li = Wi && ii[Wi];
        if (mi) {
          const {
            node: ei,
            mutation: Ri
          } = mi;
          ui.insertBefore(ei, Ui), delete ii[Ri.node.id], delete this.legacy_missingNodeRetryMap[Ri.node.id], (Ri.previousId || Ri.nextId) && this.legacy_resolveMissingNode(ii, ui, ei, Ri)
        }
        if (li) {
          const {
            node: ei,
            mutation: Ri
          } = li;
          ui.insertBefore(ei, Ui.nextSibling), delete ii[Ri.node.id], delete this.legacy_missingNodeRetryMap[Ri.node.id], (Ri.previousId || Ri.nextId) && this.legacy_resolveMissingNode(ii, ui, ei, Ri)
        }
      }
      moveAndHover(ii, ui, Ui, ei, Ri) {
        const Wi = this.mirror.getNode(Ui);
        if (!Wi) return this.debugNodeNotFound(Ri, Ui);
        const mi = sm(Wi, this.iframe),
          li = ii * mi.absoluteScale + mi.x,
          Gi = ui * mi.absoluteScale + mi.y;
        this.mouse.style.left = `${li}px`, this.mouse.style.top = `${Gi}px`, ei || this.drawMouseTail({
          x: li,
          y: Gi
        }), this.hoverElements(Wi)
      }
      drawMouseTail(ii) {
        if (!this.mouseTail) return;
        const {
          lineCap: ui,
          lineWidth: Ui,
          strokeStyle: ei,
          duration: Ri
        } = !0 === this.config.mouseTail ? GG : Object.assign({}, GG, this.config.mouseTail), Wi = () => {
          if (!this.mouseTail) return;
          const ii = this.mouseTail.getContext("2d");
          ii && this.tailPositions.length && (ii.clearRect(0, 0, this.mouseTail.width, this.mouseTail.height), ii.beginPath(), ii.lineWidth = Ui, ii.lineCap = ui, ii.strokeStyle = ei, ii.moveTo(this.tailPositions[0].x, this.tailPositions[0].y), this.tailPositions.forEach((ui => ii.lineTo(ui.x, ui.y))), ii.stroke())
        };
        this.tailPositions.push(ii), Wi(), setTimeout((() => {
          this.tailPositions = this.tailPositions.filter((ui => ui !== ii)), Wi()
        }), Ri / this.speedService.state.context.timer.speed)
      }
      hoverElements(ii) {
        var ui;
        null == (ui = this.lastHoveredRootNode || this.iframe.contentDocument) || ui.querySelectorAll(".\\:hover").forEach((ii => {
          ii.classList.remove(":hover")
        })), this.lastHoveredRootNode = ii.getRootNode();
        let Ui = ii;
        for (; Ui;) Ui.classList && Ui.classList.add(":hover"), Ui = Ui.parentElement
      }
      isUserInteraction(ii) {
        return ii.type === nm.IncrementalSnapshot && (ii.data.source > Vm.Mutation && ii.data.source <= Vm.Input)
      }
      backToNormal() {
        this.nextUserInteractionEvent = null, this.speedService.state.matches("normal") || (this.speedService.send({
          type: "BACK_TO_NORMAL"
        }), this.emitter.emit(ym.SkipEnd, {
          speed: this.speedService.state.context.normalSpeed
        }))
      }
      warnNodeNotFound(ii, ui) {
        this.warn(`Node with id '${ui}' not found. `, ii)
      }
      warnCanvasMutationFailed(ii, ui) {
        this.warn("Has error on canvas update", ui, "canvas mutation:", ii)
      }
      debugNodeNotFound(ii, ui) {
        this.debug(`Node with id '${ui}' not found. `, ii)
      }
      warn() {
        if (this.config.showWarning) {
          for (var ii = arguments.length, ui = new Array(ii), Ui = 0; Ui < ii; Ui++) ui[Ui] = arguments[Ui];
          this.config.logger.warn(lG, ...ui)
        }
      }
      debug() {
        if (this.config.showDebug) {
          for (var ii = arguments.length, ui = new Array(ii), Ui = 0; Ui < ii; Ui++) ui[Ui] = arguments[Ui];
          this.config.logger.log(lG, ...ui)
        }
      }
    }
    const {
      addCustomEvent: SG
    } = nl, {
      freezePage: PG
    } = nl, {
      takeFullSnapshot: DG
    } = nl
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);