/*! For license information please see f61kqq.342.c4914fc2.chunk.js.LICENSE.txt */
export const id = 342;
export const ids = [342];
export const modules = {
  44278: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => dn,
      e: () => sn,
      g: () => Gn,
      h: () => KY
    });
    var am, Xm = Object.defineProperty,
      Om = (mm, xm, Qm) => ((mm, xm, Qm) => xm in mm ? Xm(mm, xm, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: Qm
      }) : mm[xm] = Qm)(mm, "symbol" !== typeof xm ? xm + "" : xm, Qm),
      nm = Object.defineProperty,
      gm = (mm, xm, Qm) => ((mm, xm, Qm) => xm in mm ? nm(mm, xm, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: Qm
      }) : mm[xm] = Qm)(mm, "symbol" !== typeof xm ? xm + "" : xm, Qm),
      Ym = (mm => (mm[mm.Document = 0] = "Document", mm[mm.DocumentType = 1] = "DocumentType", mm[mm.Element = 2] = "Element", mm[mm.Text = 3] = "Text", mm[mm.CDATA = 4] = "CDATA", mm[mm.Comment = 5] = "Comment", mm))(Ym || {});
    const cm = {
        Node: ["childNodes", "parentNode", "parentElement", "textContent", "ownerDocument", "firstChild", "lastChild", "nextSibling", "previousSibling"],
        ShadowRoot: ["host", "styleSheets"],
        Element: ["shadowRoot", "querySelector", "querySelectorAll"],
        MutationObserver: []
      },
      Km = {
        Node: ["contains", "getRootNode"],
        ShadowRoot: ["getSelection"],
        Element: [],
        MutationObserver: ["constructor"]
      },
      ym = {},
      em = {};

    function Fm(mm) {
      if (ym[mm]) return ym[mm];
      const xm = globalThis[mm],
        Qm = xm.prototype,
        am = mm in cm ? cm[mm] : void 0,
        Xm = Boolean(am && am.every((mm => {
          var xm, am;
          return Boolean(null == (am = null == (xm = Object.getOwnPropertyDescriptor(Qm, mm)) ? void 0 : xm.get) ? void 0 : am.toString().includes("[native code]"))
        }))),
        Om = mm in Km ? Km[mm] : void 0,
        nm = Boolean(Om && Om.every((mm => {
          var xm;
          return "function" === typeof Qm[mm] && (null == (xm = Qm[mm]) ? void 0 : xm.toString().includes("[native code]"))
        })));
      if (Xm && nm && !globalThis.Zone) return ym[mm] = xm.prototype, xm.prototype;
      try {
        const am = document.createElement("iframe");
        am.style.display = "none", document.body.appendChild(am);
        const Xm = am.contentWindow;
        if (!Xm) return xm.prototype;
        const Om = Xm[mm].prototype;
        if (!Om) return am.remove(), Qm;
        const nm = navigator.userAgent;
        return nm.includes("Safari") && !nm.includes("Chrome") ? (am.classList.add("rr-block"), am.setAttribute("__rrwebUntaintedMutationObserver", ""), em[mm] = () => am.remove()) : am.remove(), ym[mm] = Om
      } catch {
        return Qm
      }
    }
    const bm = {};

    function Vm(mm, xm, Qm) {
      var am, Xm;
      const Om = null == (am = bm[mm]) ? void 0 : am[Qm];
      if (Om) return Om.call(xm);
      const nm = Fm(mm),
        gm = null == (Xm = Object.getOwnPropertyDescriptor(nm, Qm)) ? void 0 : Xm.get;
      return gm ? ((bm[mm] || (bm[mm] = {}))[Qm] = gm, gm.call(xm)) : xm[Qm]
    }
    const Dm = {};

    function um(mm, xm, Qm) {
      const am = `${mm}.${String(Qm)}`;
      if (Dm[am]) return Dm[am].bind(xm);
      const Xm = Fm(mm)[Qm];
      return "function" !== typeof Xm ? xm[Qm] : (Dm[am] = Xm, Xm.bind(xm))
    }
    let Pm = Date.now;
    /[1-9][0-9]{12}/.test(Date.now().toString()) || (Pm = () => (new Date).getTime());
    const tm = {
      ownerDocument: function(mm) {
        return Vm("Node", mm, "ownerDocument")
      },
      childNodes: function(mm) {
        return Vm("Node", mm, "childNodes")
      },
      parentNode: function(mm) {
        return Vm("Node", mm, "parentNode")
      },
      parentElement: function(mm) {
        return Vm("Node", mm, "parentElement")
      },
      textContent: function(mm) {
        return Vm("Node", mm, "textContent")
      },
      firstChild: function(mm) {
        return Vm("Node", mm, "firstChild")
      },
      lastChild: function(mm) {
        return Vm("Node", mm, "lastChild")
      },
      nextSibling: function(mm) {
        return Vm("Node", mm, "nextSibling")
      },
      previousSibling: function(mm) {
        return Vm("Node", mm, "previousSibling")
      },
      contains: function(mm, xm) {
        return um("Node", mm, "contains")(xm)
      },
      getRootNode: function(mm) {
        return um("Node", mm, "getRootNode")()
      },
      host: function(mm) {
        return mm && "host" in mm ? Vm("ShadowRoot", mm, "host") : null
      },
      styleSheets: function(mm) {
        return mm.styleSheets
      },
      shadowRoot: function(mm) {
        return mm && "shadowRoot" in mm ? Vm("Element", mm, "shadowRoot") : null
      },
      querySelector: function(mm, xm) {
        return Vm("Element", mm, "querySelector")(xm)
      },
      querySelectorAll: function(mm, xm) {
        return Vm("Element", mm, "querySelectorAll")(xm)
      },
      nowTimestamp: Pm,
      mutationObserverCtor: function() {
        return [Fm("MutationObserver").constructor, em.MutationObserver ?? (() => {})]
      },
      patch: function(mm, xm, Qm) {
        try {
          if (!(xm in mm)) return () => {};
          const am = mm[xm],
            Xm = Qm(am);
          return "function" === typeof Xm && (Xm.prototype = Xm.prototype || {}, Object.defineProperties(Xm, {
            __rrweb_original__: {
              enumerable: !1,
              value: am
            }
          })), mm[xm] = Xm, () => {
            mm[xm] = am
          }
        } catch {
          return () => {}
        }
      }
    };

    function Jm(mm) {
      return mm.nodeType === mm.ELEMENT_NODE
    }

    function Am(mm) {
      const xm = mm && "host" in mm && "mode" in mm && tm.host(mm) || null;
      return Boolean(xm && "shadowRoot" in xm && tm.shadowRoot(xm) === mm)
    }

    function Zm(mm) {
      return "[object ShadowRoot]" === Object.prototype.toString.call(mm)
    }

    function km(mm) {
      try {
        const Qm = mm.rules || mm.cssRules;
        if (!Qm) return null;
        let am = mm.href;
        !am && mm.ownerNode && (am = mm.ownerNode.baseURI);
        const Xm = Array.from(Qm, (mm => om(mm, am))).join("");
        return (xm = Xm).includes(" background-clip: text;") && !xm.includes(" -webkit-background-clip: text;") && (xm = xm.replace(/\sbackground-clip:\s*text;/g, " -webkit-background-clip: text; background-clip: text;")), xm
      } catch (Qm) {
        return null
      }
      var xm
    }

    function om(mm, xm) {
      if (function(mm) {
          return "styleSheet" in mm
        }(mm)) {
        let xm;
        try {
          xm = km(mm.styleSheet) || function(mm) {
            const {
              cssText: xm
            } = mm;
            if (xm.split('"').length < 3) return xm;
            const Qm = ["@import", `url(${JSON.stringify(mm.href)})`];
            return "" === mm.layerName ? Qm.push("layer") : mm.layerName && Qm.push(`layer(${mm.layerName})`), mm.supportsText && Qm.push(`supports(${mm.supportsText})`), mm.media.length && Qm.push(mm.media.mediaText), Qm.join(" ") + ";"
          }(mm)
        } catch (Qm) {
          xm = mm.cssText
        }
        return mm.styleSheet.href ? Im(xm, mm.styleSheet.href) : xm
      } {
        let Qm = mm.cssText;
        return function(mm) {
          return "selectorText" in mm
        }(mm) && mm.selectorText.includes(":") && (Qm = function(mm) {
          const xm = /(\[(?:[\w-]+)[^\\])(:(?:[\w-]+)\])/gm;
          return mm.replace(xm, "$1\\$2")
        }(Qm)), xm ? Im(Qm, xm) : Qm
      }
    }
    class Sm {
      constructor() {
        gm(this, "idNodeMap", new Map), gm(this, "nodeMetaMap", new WeakMap)
      }
      getId(mm) {
        var xm;
        if (!mm) return -1;
        return (null == (xm = this.getMeta(mm)) ? void 0 : xm.id) ?? -1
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
        this.idNodeMap.delete(xm), mm.childNodes && mm.childNodes.forEach((mm => this.removeNodeFromMap(mm)))
      }
      has(mm) {
        return this.idNodeMap.has(mm)
      }
      hasNode(mm) {
        return this.nodeMetaMap.has(mm)
      }
      add(mm, xm) {
        const Qm = xm.id;
        this.idNodeMap.set(Qm, mm), this.nodeMetaMap.set(mm, xm)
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
    }

    function Tm() {
      return new Sm
    }

    function rm(mm) {
      let {
        element: xm,
        maskInputOptions: Qm,
        tagName: am,
        type: Xm,
        value: Om,
        maskInputFn: nm
      } = mm, gm = Om || "";
      const Ym = Xm && dm(Xm);
      return (Qm[am.toLowerCase()] || Ym && Qm[Ym]) && (gm = nm ? nm(gm, xm) : "*".repeat(gm.length)), gm
    }

    function dm(mm) {
      return mm.toLowerCase()
    }
    const sm = "__rrweb_original__";

    function Gm(mm) {
      const xm = mm.type;
      return mm.hasAttribute("data-rr-is-password") ? "password" : xm ? dm(xm) : null
    }

    function fm(mm, xm) {
      let Qm;
      try {
        Qm = new URL(mm, xm ?? window.location.href)
      } catch (Xm) {
        return null
      }
      const am = Qm.pathname.match(/\.([0-9a-z]+)(?:$)/i);
      return (null == am ? void 0 : am[1]) ?? null
    }
    const hm = /url\((?:(')([^']*)'|(")(.*?)"|([^)]*))\)/gm,
      Um = /^(?:[a-z+]+:)?\/\//i,
      Nm = /^www\..*/i,
      wm = /^(data:)([^,]*),(.*)/i;

    function Im(mm, xm) {
      return (mm || "").replace(hm, ((mm, Qm, am, Xm, Om, nm) => {
        const gm = am || Om || nm,
          Ym = Qm || Xm || "";
        if (!gm) return mm;
        if (Um.test(gm) || Nm.test(gm)) return `url(${Ym}${gm}${Ym})`;
        if (wm.test(gm)) return `url(${Ym}${gm}${Ym})`;
        if ("/" === gm[0]) return `url(${Ym}${function(mm){let xm="";return xm=mm.indexOf("//")>-1?mm.split("/").slice(0,3).join("/"):mm.split("/")[0],xm=xm.split("?")[0],xm}(xm)+gm}${Ym})`;
        const cm = gm.split("#")[0],
          Km = gm.substring(cm.length),
          ym = xm.split("#")[0].split("/"),
          em = cm.split("/");
        ym.pop();
        for (const xm of em) "." !== xm && (".." === xm ? ym.pop() : ym.push(xm));
        return `url(${Ym}${ym.join("/")}${Km}${Ym})`
      }))
    }
    const Em = "(?:/\\*[^*]*\\*/)|[\\s;]",
      Bm = new RegExp(`${Em}|\\b(0)px?`, "g"),
      pm = new RegExp(Em, "g");

    function lm(mm) {
      return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? mm.replace(pm, "") : mm.replace(Bm, "$1")
    }

    function Mm(mm, xm) {
      return function(mm, xm) {
        let Qm = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const am = Array.from(xm.childNodes),
          Xm = [];
        let Om = 0;
        if (am.length > 1 && mm && "string" === typeof mm) {
          let xm = lm(mm, Qm);
          const nm = xm.length / mm.length;
          for (let gm = 1; gm < am.length; gm++)
            if (am[gm].textContent && "string" === typeof am[gm].textContent) {
              const Ym = lm(am[gm].textContent, Qm),
                cm = 100;
              let Km = 3;
              for (; Km < Ym.length && (Ym[Km].match(/[a-zA-Z0-9]/) || -1 !== Ym.indexOf(Ym.substring(0, Km), 1)); Km++);
              for (; Km < Ym.length; Km++) {
                let ym = Ym.substring(0, Km),
                  em = xm.split(ym),
                  Fm = -1;
                if (2 === em.length) Fm = em[0].length;
                else if (em.length > 2 && "" === em[0] && "" !== am[gm - 1].textContent) Fm = xm.indexOf(ym, 1);
                else if (1 === em.length) {
                  if (ym = ym.substring(0, ym.length - 1), em = xm.split(ym), em.length <= 1) return Xm.push(mm), Xm;
                  Km = cm + 1
                } else Km === Ym.length - 1 && (Fm = xm.indexOf(ym));
                if (em.length >= 2 && Km > cm) {
                  const mm = am[gm - 1].textContent;
                  if (mm && "string" === typeof mm) {
                    const Qm = lm(mm).length;
                    Fm = xm.indexOf(ym, Qm)
                  } - 1 === Fm && (Fm = em[0].length)
                }
                if (-1 !== Fm) {
                  let gm = Math.floor(Fm / nm);
                  for (; gm > 0 && gm < mm.length;) {
                    if (Om += 1, Om > 50 * am.length) return Xm.push(mm), Xm;
                    const Ym = lm(mm.substring(0, gm), Qm);
                    if (Ym.length === Fm) {
                      Xm.push(mm.substring(0, gm)), mm = mm.substring(gm), xm = xm.substring(Fm);
                      break
                    }
                    Ym.length < Fm ? gm += Math.max(1, Math.floor((Fm - Ym.length) / nm)) : gm -= Math.max(1, Math.floor((Ym.length - Fm) * nm))
                  }
                  break
                }
              }
            }
        }
        return Xm.push(mm), Xm
      }(mm, xm).join("/* rr_split */")
    }
    let im = 1;
    const Wm = new RegExp("[^a-z0-9-_:]");

    function jm() {
      return im++
    }
    let qm, zm;
    const Lm = /^[^ \t\n\r\u000c]+/,
      Cm = /^[, \t\n\r\u000c]+/;
    const Rm = new WeakMap;

    function Hm(mm, xm) {
      return xm && "" !== xm.trim() ? xx(mm, xm) : xm
    }

    function mx(mm) {
      return Boolean("svg" === mm.tagName || mm.ownerSVGElement)
    }

    function xx(mm, xm) {
      let Qm = Rm.get(mm);
      if (Qm || (Qm = mm.createElement("a"), Rm.set(mm, Qm)), xm) {
        if (xm.startsWith("blob:") || xm.startsWith("data:")) return xm
      } else xm = "";
      return Qm.setAttribute("href", xm), Qm.href
    }

    function Qx(mm, xm, Qm, am) {
      return am ? "src" === Qm || "href" === Qm && ("use" !== xm || "#" !== am[0]) || "xlink:href" === Qm && "#" !== am[0] || "background" === Qm && ["table", "td", "th"].includes(xm) ? Hm(mm, am) : "srcset" === Qm ? function(mm, xm) {
        if ("" === xm.trim()) return xm;
        let Qm = 0;

        function am(mm) {
          let am;
          const Xm = mm.exec(xm.substring(Qm));
          return Xm ? (am = Xm[0], Qm += am.length, am) : ""
        }
        const Xm = [];
        for (; am(Cm), !(Qm >= xm.length);) {
          let Om = am(Lm);
          if ("," === Om.slice(-1)) Om = Hm(mm, Om.substring(0, Om.length - 1)), Xm.push(Om);
          else {
            let am = "";
            Om = Hm(mm, Om);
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
      }(mm, am) : "style" === Qm ? Im(am, xx(mm)) : "object" === xm && "data" === Qm ? Hm(mm, am) : am : am
    }

    function ax(mm, xm, Qm) {
      return ["video", "audio"].includes(mm) && "autoplay" === dm(xm)
    }

    function Xx(mm, xm, Qm) {
      if (!mm) return !1;
      if (mm.nodeType !== mm.ELEMENT_NODE) return !!Qm && Xx(tm.parentNode(mm), xm, Qm);
      for (let am = mm.classList.length; am--;) {
        const Qm = mm.classList[am];
        if (xm.test(Qm)) return !0
      }
      return !!Qm && Xx(tm.parentNode(mm), xm, Qm)
    }

    function Ox(mm, xm, Qm, am) {
      let Xm;
      if (Jm(mm)) {
        if (Xm = mm, !tm.childNodes(Xm).length) return !1
      } else {
        if (null === tm.parentElement(mm)) return !1;
        Xm = tm.parentElement(mm)
      }
      try {
        if ("string" === typeof xm) {
          if (am) {
            if (Xm.closest(`.${xm}`)) return !0
          } else if (Xm.classList.contains(xm)) return !0
        } else if (Xx(Xm, xm, am)) return !0;
        if (Qm)
          if (am) {
            if (Xm.closest(Qm)) return !0
          } else if (Xm.matches(Qm)) return !0
      } catch (Om) {}
      return !1
    }

    function nx(mm, xm) {
      const {
        doc: Qm,
        mirror: am,
        blockClass: Xm,
        blockSelector: Om,
        needsMask: nm,
        inlineStylesheet: gm,
        maskInputOptions: cm = {},
        maskTextFn: Km,
        maskInputFn: ym,
        dataURLOptions: em = {},
        inlineImages: Fm,
        recordCanvas: bm,
        keepIframeSrcFn: Vm,
        newlyAddedElement: Dm = !1,
        cssCaptured: um = !1
      } = xm, Pm = function(mm, xm) {
        if (!xm.hasNode(mm)) return;
        const Qm = xm.getId(mm);
        return 1 === Qm ? void 0 : Qm
      }(Qm, am);
      switch (mm.nodeType) {
        case mm.DOCUMENT_NODE:
          return "CSS1Compat" !== mm.compatMode ? {
            type: Ym.Document,
            childNodes: [],
            compatMode: mm.compatMode
          } : {
            type: Ym.Document,
            childNodes: []
          };
        case mm.DOCUMENT_TYPE_NODE:
          return {
            type: Ym.DocumentType, name: mm.name, publicId: mm.publicId, systemId: mm.systemId, rootId: Pm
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
              dataURLOptions: cm = {},
              inlineImages: Km,
              recordCanvas: ym,
              keepIframeSrcFn: em,
              newlyAddedElement: Fm = !1,
              rootId: bm
            } = xm, Vm = function(mm, xm, Qm) {
              try {
                if ("string" === typeof xm) {
                  if (mm.classList.contains(xm)) return !0
                } else
                  for (let Qm = mm.classList.length; Qm--;) {
                    const am = mm.classList[Qm];
                    if (xm.test(am)) return !0
                  }
                if (Qm) return mm.matches(Qm)
              } catch (am) {}
              return !1
            }(mm, am, Xm), Dm = function(mm) {
              if (mm instanceof HTMLFormElement) return "form";
              const xm = dm(mm.tagName);
              return Wm.test(xm) ? "div" : xm
            }(mm);
            let um = {};
            const Pm = mm.attributes.length;
            for (let Ym = 0; Ym < Pm; Ym++) {
              const xm = mm.attributes[Ym];
              ax(Dm, xm.name, xm.value) || (um[xm.name] = Qx(Qm, Dm, dm(xm.name), xm.value))
            }
            if ("link" === Dm && Om) {
              const xm = Array.from(Qm.styleSheets).find((xm => xm.href === mm.href));
              let am = null;
              xm && (am = km(xm)), am && (delete um.rel, delete um.href, um._cssText = am)
            }
            if ("style" === Dm && mm.sheet) {
              let xm = km(mm.sheet);
              xm && (mm.childNodes.length > 1 && (xm = Mm(xm, mm)), um._cssText = xm)
            }
            if (["input", "textarea", "select"].includes(Dm)) {
              const xm = mm.value,
                Qm = mm.checked;
              "radio" !== um.type && "checkbox" !== um.type && "submit" !== um.type && "button" !== um.type && xm ? um.value = rm({
                element: mm,
                type: Gm(mm),
                tagName: Dm,
                value: xm,
                maskInputOptions: nm,
                maskInputFn: gm
              }) : Qm && (um.checked = Qm)
            }
            "option" === Dm && (mm.selected && !nm.select ? um.selected = !0 : delete um.selected);
            "dialog" === Dm && mm.open && (um.rr_open_mode = mm.matches("dialog:modal") ? "modal" : "non-modal");
            if ("canvas" === Dm && ym)
              if ("2d" === mm.__context)(function(mm) {
                const xm = mm.getContext("2d");
                if (!xm) return !0;
                for (let Qm = 0; Qm < mm.width; Qm += 50)
                  for (let am = 0; am < mm.height; am += 50) {
                    const Xm = xm.getImageData,
                      Om = sm in Xm ? Xm[sm] : Xm;
                    if (new Uint32Array(Om.call(xm, Qm, am, Math.min(50, mm.width - Qm), Math.min(50, mm.height - am)).data.buffer).some((mm => 0 !== mm))) return !1
                  }
                return !0
              })(mm) || (um.rr_dataURL = mm.toDataURL(cm.type, cm.quality));
              else if (!("__context" in mm)) {
              const xm = mm.toDataURL(cm.type, cm.quality),
                am = Qm.createElement("canvas");
              am.width = mm.width, am.height = mm.height;
              xm !== am.toDataURL(cm.type, cm.quality) && (um.rr_dataURL = xm)
            }
            if ("img" === Dm && Km) {
              qm || (qm = Qm.createElement("canvas"), zm = qm.getContext("2d"));
              const xm = mm,
                am = xm.currentSrc || xm.getAttribute("src") || "<unknown-src>",
                Xm = xm.crossOrigin,
                Om = () => {
                  xm.removeEventListener("load", Om);
                  try {
                    qm.width = xm.naturalWidth, qm.height = xm.naturalHeight, zm.drawImage(xm, 0, 0), um.rr_dataURL = qm.toDataURL(cm.type, cm.quality)
                  } catch (mm) {
                    if ("anonymous" !== xm.crossOrigin) return xm.crossOrigin = "anonymous", void(xm.complete && 0 !== xm.naturalWidth ? Om() : xm.addEventListener("load", Om));
                    console.warn(`Cannot inline img src=${am}! Error: ${mm}`)
                  }
                  "anonymous" === xm.crossOrigin && (Xm ? um.crossOrigin = Xm : xm.removeAttribute("crossorigin"))
                };
              xm.complete && 0 !== xm.naturalWidth ? Om() : xm.addEventListener("load", Om)
            }
            if (["audio", "video"].includes(Dm)) {
              const xm = um;
              xm.rr_mediaState = mm.paused ? "paused" : "played", xm.rr_mediaCurrentTime = mm.currentTime, xm.rr_mediaPlaybackRate = mm.playbackRate, xm.rr_mediaMuted = mm.muted, xm.rr_mediaLoop = mm.loop, xm.rr_mediaVolume = mm.volume
            }
            Fm || (mm.scrollLeft && (um.rr_scrollLeft = mm.scrollLeft), mm.scrollTop && (um.rr_scrollTop = mm.scrollTop));
            if (Vm) {
              const {
                width: xm,
                height: Qm
              } = mm.getBoundingClientRect();
              um = {
                class: um.class,
                rr_width: `${xm}px`,
                rr_height: `${Qm}px`
              }
            }
            "iframe" !== Dm || em(um.src) || (mm.contentDocument || (um.rr_src = um.src), delete um.src);
            let tm;
            try {
              customElements.get(Dm) && (tm = !0)
            } catch (Jm) {}
            return {
              type: Ym.Element,
              tagName: Dm,
              attributes: um,
              childNodes: [],
              isSVG: mx(mm) || void 0,
              needBlock: Vm,
              rootId: bm,
              isCustom: tm
            }
          }(mm, {
            doc: Qm,
            blockClass: Xm,
            blockSelector: Om,
            inlineStylesheet: gm,
            maskInputOptions: cm,
            maskInputFn: ym,
            dataURLOptions: em,
            inlineImages: Fm,
            recordCanvas: bm,
            keepIframeSrcFn: Vm,
            newlyAddedElement: Dm,
            rootId: Pm
          });
        case mm.TEXT_NODE:
          return function(mm, xm) {
            const {
              needsMask: Qm,
              maskTextFn: am,
              rootId: Xm,
              cssCaptured: Om
            } = xm, nm = tm.parentNode(mm), gm = nm && nm.tagName;
            let cm = "";
            const Km = "STYLE" === gm || void 0,
              ym = "SCRIPT" === gm || void 0;
            ym ? cm = "SCRIPT_PLACEHOLDER" : Om || (cm = tm.textContent(mm), Km && cm && (cm = Im(cm, xx(xm.doc))));
            !Km && !ym && cm && Qm && (cm = am ? am(cm, tm.parentElement(mm)) : cm.replace(/[\S]/g, "*"));
            return {
              type: Ym.Text,
              textContent: cm || "",
              rootId: Xm
            }
          }(mm, {
            doc: Qm,
            needsMask: nm,
            maskTextFn: Km,
            rootId: Pm,
            cssCaptured: um
          });
        case mm.CDATA_SECTION_NODE:
          return {
            type: Ym.CDATA, textContent: "", rootId: Pm
          };
        case mm.COMMENT_NODE:
          return {
            type: Ym.Comment, textContent: tm.textContent(mm) || "", rootId: Pm
          };
        default:
          return !1
      }
    }

    function gx(mm) {
      return void 0 === mm || null === mm ? "" : mm.toLowerCase()
    }

    function Yx(mm) {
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
      } : mm || {}
    }

    function vx(mm, xm) {
      const {
        doc: Qm,
        mirror: am,
        blockClass: Xm,
        blockSelector: Om,
        maskTextClass: nm,
        maskTextSelector: gm,
        skipChild: cm = !1,
        inlineStylesheet: Km = !0,
        maskInputOptions: ym = {},
        maskTextFn: em,
        maskInputFn: Fm,
        slimDOMOptions: bm,
        dataURLOptions: Vm = {},
        inlineImages: Dm = !1,
        recordCanvas: um = !1,
        onSerialize: Pm,
        onIframeLoad: km,
        iframeLoadTimeout: om = 5e3,
        onStylesheetLoad: Sm,
        stylesheetLoadTimeout: Tm = 5e3,
        keepIframeSrcFn: rm = () => !1,
        newlyAddedElement: dm = !1,
        cssCaptured: sm = !1
      } = xm;
      let {
        needsMask: Gm
      } = xm, {
        preserveWhiteSpace: hm = !0
      } = xm;
      if (!Gm) {
        Gm = Ox(mm, nm, gm, void 0 === Gm)
      }
      const Um = nx(mm, {
        doc: Qm,
        mirror: am,
        blockClass: Xm,
        blockSelector: Om,
        needsMask: Gm,
        inlineStylesheet: Km,
        maskInputOptions: ym,
        maskTextFn: em,
        maskInputFn: Fm,
        dataURLOptions: Vm,
        inlineImages: Dm,
        recordCanvas: um,
        keepIframeSrcFn: rm,
        newlyAddedElement: dm,
        cssCaptured: sm
      });
      if (!Um) return console.warn(mm, "not serialized"), null;
      let Nm;
      Nm = am.hasNode(mm) ? am.getId(mm) : function(mm, xm) {
        if (xm.comment && mm.type === Ym.Comment) return !0;
        if (mm.type === Ym.Element) {
          if (xm.script && ("script" === mm.tagName || "link" === mm.tagName && ("preload" === mm.attributes.rel && "script" === mm.attributes.as || "modulepreload" === mm.attributes.rel) || "link" === mm.tagName && "prefetch" === mm.attributes.rel && "string" === typeof mm.attributes.href && "js" === fm(mm.attributes.href))) return !0;
          if (xm.headFavicon && ("link" === mm.tagName && "shortcut icon" === mm.attributes.rel || "meta" === mm.tagName && (gx(mm.attributes.name).match(/^msapplication-tile(image|color)$/) || "application-name" === gx(mm.attributes.name) || "icon" === gx(mm.attributes.rel) || "apple-touch-icon" === gx(mm.attributes.rel) || "shortcut icon" === gx(mm.attributes.rel)))) return !0;
          if ("meta" === mm.tagName) {
            if (xm.headMetaDescKeywords && gx(mm.attributes.name).match(/^description|keywords$/)) return !0;
            if (xm.headMetaSocial && (gx(mm.attributes.property).match(/^(og|twitter|fb):/) || gx(mm.attributes.name).match(/^(og|twitter):/) || "pinterest" === gx(mm.attributes.name))) return !0;
            if (xm.headMetaRobots && ("robots" === gx(mm.attributes.name) || "googlebot" === gx(mm.attributes.name) || "bingbot" === gx(mm.attributes.name))) return !0;
            if (xm.headMetaHttpEquiv && void 0 !== mm.attributes["http-equiv"]) return !0;
            if (xm.headMetaAuthorship && ("author" === gx(mm.attributes.name) || "generator" === gx(mm.attributes.name) || "framework" === gx(mm.attributes.name) || "publisher" === gx(mm.attributes.name) || "progid" === gx(mm.attributes.name) || gx(mm.attributes.property).match(/^article:/) || gx(mm.attributes.property).match(/^product:/))) return !0;
            if (xm.headMetaVerification && ("google-site-verification" === gx(mm.attributes.name) || "yandex-verification" === gx(mm.attributes.name) || "csrf-token" === gx(mm.attributes.name) || "p:domain_verify" === gx(mm.attributes.name) || "verify-v1" === gx(mm.attributes.name) || "verification" === gx(mm.attributes.name) || "shopify-checkout-api-token" === gx(mm.attributes.name))) return !0
          }
        }
        return !1
      }(Um, bm) || !hm && Um.type === Ym.Text && !Um.textContent.replace(/^\s+|\s+$/gm, "").length ? -2 : jm();
      const wm = Object.assign(Um, {
        id: Nm
      });
      if (am.add(mm, wm), -2 === Nm) return null;
      Pm && Pm(mm);
      let Im = !cm;
      if (wm.type === Ym.Element) {
        Im = Im && !wm.needBlock, delete wm.needBlock;
        const xm = tm.shadowRoot(mm);
        xm && Zm(xm) && (wm.isShadowHost = !0)
      }
      if ((wm.type === Ym.Document || wm.type === Ym.Element) && Im) {
        bm.headWhitespace && wm.type === Ym.Element && "head" === wm.tagName && (hm = !1);
        const xm = {
          doc: Qm,
          mirror: am,
          blockClass: Xm,
          blockSelector: Om,
          needsMask: Gm,
          maskTextClass: nm,
          maskTextSelector: gm,
          skipChild: cm,
          inlineStylesheet: Km,
          maskInputOptions: ym,
          maskTextFn: em,
          maskInputFn: Fm,
          slimDOMOptions: bm,
          dataURLOptions: Vm,
          inlineImages: Dm,
          recordCanvas: um,
          preserveWhiteSpace: hm,
          onSerialize: Pm,
          onIframeLoad: km,
          iframeLoadTimeout: om,
          onStylesheetLoad: Sm,
          stylesheetLoadTimeout: Tm,
          keepIframeSrcFn: rm,
          cssCaptured: !1
        };
        if (wm.type === Ym.Element && "textarea" === wm.tagName && void 0 !== wm.attributes.value);
        else {
          wm.type === Ym.Element && void 0 !== wm.attributes._cssText && "string" === typeof wm.attributes._cssText && (xm.cssCaptured = !0);
          for (const Qm of Array.from(tm.childNodes(mm))) {
            const mm = vx(Qm, xm);
            mm && wm.childNodes.push(mm)
          }
        }
        let Am = null;
        if (Jm(mm) && (Am = tm.shadowRoot(mm)))
          for (const mm of Array.from(tm.childNodes(Am))) {
            const Qm = vx(mm, xm);
            Qm && (Zm(Am) && (Qm.isShadow = !0), wm.childNodes.push(Qm))
          }
      }
      const Em = tm.parentNode(mm);
      return Em && Am(Em) && Zm(Em) && (wm.isShadow = !0), wm.type === Ym.Element && "iframe" === wm.tagName && function(mm, xm, Qm) {
        const am = mm.contentWindow;
        if (!am) return;
        let Xm, Om = !1;
        try {
          Xm = am.document.readyState
        } catch (gm) {
          return
        }
        if ("complete" !== Xm) {
          const am = setTimeout((() => {
            Om || (xm(), Om = !0)
          }), Qm);
          return void mm.addEventListener("load", (() => {
            clearTimeout(am), Om = !0, xm()
          }))
        }
        const nm = "about:blank";
        if (am.location.href !== nm || mm.src === nm || "" === mm.src) return setTimeout(xm, 0), mm.addEventListener("load", xm);
        mm.addEventListener("load", xm)
      }(mm, (() => {
        const xm = mm.contentDocument;
        if (xm && km) {
          const Qm = vx(xm, {
            doc: xm,
            mirror: am,
            blockClass: Xm,
            blockSelector: Om,
            needsMask: Gm,
            maskTextClass: nm,
            maskTextSelector: gm,
            skipChild: !1,
            inlineStylesheet: Km,
            maskInputOptions: ym,
            maskTextFn: em,
            maskInputFn: Fm,
            slimDOMOptions: bm,
            dataURLOptions: Vm,
            inlineImages: Dm,
            recordCanvas: um,
            preserveWhiteSpace: hm,
            onSerialize: Pm,
            onIframeLoad: km,
            iframeLoadTimeout: om,
            onStylesheetLoad: Sm,
            stylesheetLoadTimeout: Tm,
            keepIframeSrcFn: rm
          });
          Qm && km(mm, Qm)
        }
      }), om), wm.type === Ym.Element && "link" === wm.tagName && "string" === typeof wm.attributes.rel && ("stylesheet" === wm.attributes.rel || "preload" === wm.attributes.rel && "string" === typeof wm.attributes.href && "css" === fm(wm.attributes.href)) && function(mm, xm, Qm) {
        let am, Xm = !1;
        try {
          am = mm.sheet
        } catch (nm) {
          return
        }
        if (am) return;
        const Om = setTimeout((() => {
          Xm || (xm(), Xm = !0)
        }), Qm);
        mm.addEventListener("load", (() => {
          clearTimeout(Om), Xm = !0, xm()
        }))
      }(mm, (() => {
        if (Sm) {
          const xm = vx(mm, {
            doc: Qm,
            mirror: am,
            blockClass: Xm,
            blockSelector: Om,
            needsMask: Gm,
            maskTextClass: nm,
            maskTextSelector: gm,
            skipChild: !1,
            inlineStylesheet: Km,
            maskInputOptions: ym,
            maskTextFn: em,
            maskInputFn: Fm,
            slimDOMOptions: bm,
            dataURLOptions: Vm,
            inlineImages: Dm,
            recordCanvas: um,
            preserveWhiteSpace: hm,
            onSerialize: Pm,
            onIframeLoad: km,
            iframeLoadTimeout: om,
            onStylesheetLoad: Sm,
            stylesheetLoadTimeout: Tm,
            keepIframeSrcFn: rm
          });
          xm && Sm(mm, xm)
        }
      }), Tm), wm
    }
    const cx = new RegExp(/(max|min)-device-(width|height)/.source, "g"),
      Kx = {
        postcssPlugin: "postcss-custom-selectors",
        prepare: () => ({
          postcssPlugin: "postcss-custom-selectors",
          AtRule: function(mm) {
            mm.params.match(cx) && (mm.params = mm.params.replace(cx, "$1-$2"))
          }
        })
      },
      yx = {
        postcssPlugin: "postcss-hover-classes",
        prepare: function() {
          const mm = [];
          return {
            Rule: function(xm) {
              -1 === mm.indexOf(xm) && (mm.push(xm), xm.selectors.forEach((function(mm) {
                mm.includes(":hover") && (xm.selector += ",\n" + mm.replace(/:hover/g, ".\\:hover"))
              })))
            }
          }
        }
      };

    function ex(mm) {
      return mm && mm.__esModule && Object.prototype.hasOwnProperty.call(mm, "default") ? mm.default : mm
    }

    function Fx(mm) {
      if (mm.__esModule) return mm;
      var xm = mm.default;
      if ("function" == typeof xm) {
        var Qm = function mm() {
          return this instanceof mm ? Reflect.construct(xm, arguments, this.constructor) : xm.apply(this, arguments)
        };
        Qm.prototype = xm.prototype
      } else Qm = {};
      return Object.defineProperty(Qm, "__esModule", {
        value: !0
      }), Object.keys(mm).forEach((function(xm) {
        var am = Object.getOwnPropertyDescriptor(mm, xm);
        Object.defineProperty(Qm, xm, am.get ? am : {
          enumerable: !0,
          get: function() {
            return mm[xm]
          }
        })
      })), Qm
    }
    var bx, Vx = {
      exports: {}
    };

    function Dx() {
      if (bx) return Vx.exports;
      bx = 1;
      var mm = String,
        xm = function() {
          return {
            isColorSupported: !1,
            reset: mm,
            bold: mm,
            dim: mm,
            italic: mm,
            underline: mm,
            inverse: mm,
            hidden: mm,
            strikethrough: mm,
            black: mm,
            red: mm,
            green: mm,
            yellow: mm,
            blue: mm,
            magenta: mm,
            cyan: mm,
            white: mm,
            gray: mm,
            bgBlack: mm,
            bgRed: mm,
            bgGreen: mm,
            bgYellow: mm,
            bgBlue: mm,
            bgMagenta: mm,
            bgCyan: mm,
            bgWhite: mm
          }
        };
      return Vx.exports = xm(), Vx.exports.createColors = xm, Vx.exports
    }
    const ux = Fx(Object.freeze(Object.defineProperty({
      __proto__: null,
      default: {}
    }, Symbol.toStringTag, {
      value: "Module"
    })));
    var Px, tx;

    function Jx() {
      if (tx) return Px;
      tx = 1;
      let mm = Dx(),
        xm = ux;
      class Qm extends Error {
        constructor(mm, xm, am, Xm, Om, nm) {
          super(mm), this.name = "CssSyntaxError", this.reason = mm, Om && (this.file = Om), Xm && (this.source = Xm), nm && (this.plugin = nm), "undefined" !== typeof xm && "undefined" !== typeof am && ("number" === typeof xm ? (this.line = xm, this.column = am) : (this.line = xm.line, this.column = xm.column, this.endLine = am.line, this.endColumn = am.column)), this.setMessage(), Error.captureStackTrace && Error.captureStackTrace(this, Qm)
        }
        setMessage() {
          this.message = this.plugin ? this.plugin + ": " : "", this.message += this.file ? this.file : "<css input>", "undefined" !== typeof this.line && (this.message += ":" + this.line + ":" + this.column), this.message += ": " + this.reason
        }
        showSourceCode(Qm) {
          if (!this.source) return "";
          let am = this.source;
          null == Qm && (Qm = mm.isColorSupported), xm && Qm && (am = xm(am));
          let Xm, Om, nm = am.split(/\r?\n/),
            gm = Math.max(this.line - 3, 0),
            Ym = Math.min(this.line + 2, nm.length),
            cm = String(Ym).length;
          if (Qm) {
            let {
              bold: xm,
              gray: Qm,
              red: am
            } = mm.createColors(!0);
            Xm = mm => xm(am(mm)), Om = mm => Qm(mm)
          } else Xm = Om = mm => mm;
          return nm.slice(gm, Ym).map(((mm, xm) => {
            let Qm = gm + 1 + xm,
              am = " " + (" " + Qm).slice(-cm) + " | ";
            if (Qm === this.line) {
              let xm = Om(am.replace(/\d/g, " ")) + mm.slice(0, this.column - 1).replace(/[^\t]/g, " ");
              return Xm(">") + Om(am) + mm + "\n " + xm + Xm("^")
            }
            return " " + Om(am) + mm
          })).join("\n")
        }
        toString() {
          let mm = this.showSourceCode();
          return mm && (mm = "\n\n" + mm + "\n"), this.name + ": " + this.message + mm
        }
      }
      return Px = Qm, Qm.default = Qm, Px
    }
    var Ax, Zx, kx, ox, Sx, Tx, rx, dx, sx, Gx, fx, hx, Ux, Nx, wx, Ix, Ex, Bx, px, lx, Mx, ix, Wx, jx, qx, zx, Lx, Cx, Rx, Hx, mQ, xQ, QQ, aQ, XQ, OQ, nQ, gQ, YQ, vQ, cQ, KQ, yQ, eQ, FQ, bQ, VQ, DQ, uQ, PQ, tQ, JQ, AQ, ZQ = {};

    function kQ() {
      return Ax || (Ax = 1, ZQ.isClean = Symbol("isClean"), ZQ.my = Symbol("my")), ZQ
    }

    function oQ() {
      if (kx) return Zx;
      kx = 1;
      const mm = {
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
      class xm {
        constructor(mm) {
          this.builder = mm
        }
        atrule(mm, xm) {
          let Qm = "@" + mm.name,
            am = mm.params ? this.rawValue(mm, "params") : "";
          if ("undefined" !== typeof mm.raws.afterName ? Qm += mm.raws.afterName : am && (Qm += " "), mm.nodes) this.block(mm, Qm + am);
          else {
            let Xm = (mm.raws.between || "") + (xm ? ";" : "");
            this.builder(Qm + am + Xm, mm)
          }
        }
        beforeAfter(mm, xm) {
          let Qm;
          Qm = "decl" === mm.type ? this.raw(mm, null, "beforeDecl") : "comment" === mm.type ? this.raw(mm, null, "beforeComment") : "before" === xm ? this.raw(mm, null, "beforeRule") : this.raw(mm, null, "beforeClose");
          let am = mm.parent,
            Xm = 0;
          for (; am && "root" !== am.type;) Xm += 1, am = am.parent;
          if (Qm.includes("\n")) {
            let xm = this.raw(mm, null, "indent");
            if (xm.length)
              for (let mm = 0; mm < Xm; mm++) Qm += xm
          }
          return Qm
        }
        block(mm, xm) {
          let Qm, am = this.raw(mm, "between", "beforeOpen");
          this.builder(xm + am + "{", mm, "start"), mm.nodes && mm.nodes.length ? (this.body(mm), Qm = this.raw(mm, "after")) : Qm = this.raw(mm, "after", "emptyBody"), Qm && this.builder(Qm), this.builder("}", mm, "end")
        }
        body(mm) {
          let xm = mm.nodes.length - 1;
          for (; xm > 0 && "comment" === mm.nodes[xm].type;) xm -= 1;
          let Qm = this.raw(mm, "semicolon");
          for (let am = 0; am < mm.nodes.length; am++) {
            let Xm = mm.nodes[am],
              Om = this.raw(Xm, "before");
            Om && this.builder(Om), this.stringify(Xm, xm !== am || Qm)
          }
        }
        comment(mm) {
          let xm = this.raw(mm, "left", "commentLeft"),
            Qm = this.raw(mm, "right", "commentRight");
          this.builder("/*" + xm + mm.text + Qm + "*/", mm)
        }
        decl(mm, xm) {
          let Qm = this.raw(mm, "between", "colon"),
            am = mm.prop + Qm + this.rawValue(mm, "value");
          mm.important && (am += mm.raws.important || " !important"), xm && (am += ";"), this.builder(am, mm)
        }
        document(mm) {
          this.body(mm)
        }
        raw(xm, Qm, am) {
          let Xm;
          if (am || (am = Qm), Qm && (Xm = xm.raws[Qm], "undefined" !== typeof Xm)) return Xm;
          let Om = xm.parent;
          if ("before" === am) {
            if (!Om || "root" === Om.type && Om.first === xm) return "";
            if (Om && "document" === Om.type) return ""
          }
          if (!Om) return mm[am];
          let nm = xm.root();
          if (nm.rawCache || (nm.rawCache = {}), "undefined" !== typeof nm.rawCache[am]) return nm.rawCache[am];
          if ("before" === am || "after" === am) return this.beforeAfter(xm, am);
          {
            let mm = "raw" + ((gm = am)[0].toUpperCase() + gm.slice(1));
            this[mm] ? Xm = this[mm](nm, xm) : nm.walk((mm => {
              if (Xm = mm.raws[Qm], "undefined" !== typeof Xm) return !1
            }))
          }
          var gm;
          return "undefined" === typeof Xm && (Xm = mm[am]), nm.rawCache[am] = Xm, Xm
        }
        rawBeforeClose(mm) {
          let xm;
          return mm.walk((mm => {
            if (mm.nodes && mm.nodes.length > 0 && "undefined" !== typeof mm.raws.after) return xm = mm.raws.after, xm.includes("\n") && (xm = xm.replace(/[^\n]+$/, "")), !1
          })), xm && (xm = xm.replace(/\S/g, "")), xm
        }
        rawBeforeComment(mm, xm) {
          let Qm;
          return mm.walkComments((mm => {
            if ("undefined" !== typeof mm.raws.before) return Qm = mm.raws.before, Qm.includes("\n") && (Qm = Qm.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof Qm ? Qm = this.raw(xm, null, "beforeDecl") : Qm && (Qm = Qm.replace(/\S/g, "")), Qm
        }
        rawBeforeDecl(mm, xm) {
          let Qm;
          return mm.walkDecls((mm => {
            if ("undefined" !== typeof mm.raws.before) return Qm = mm.raws.before, Qm.includes("\n") && (Qm = Qm.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof Qm ? Qm = this.raw(xm, null, "beforeRule") : Qm && (Qm = Qm.replace(/\S/g, "")), Qm
        }
        rawBeforeOpen(mm) {
          let xm;
          return mm.walk((mm => {
            if ("decl" !== mm.type && (xm = mm.raws.between, "undefined" !== typeof xm)) return !1
          })), xm
        }
        rawBeforeRule(mm) {
          let xm;
          return mm.walk((Qm => {
            if (Qm.nodes && (Qm.parent !== mm || mm.first !== Qm) && "undefined" !== typeof Qm.raws.before) return xm = Qm.raws.before, xm.includes("\n") && (xm = xm.replace(/[^\n]+$/, "")), !1
          })), xm && (xm = xm.replace(/\S/g, "")), xm
        }
        rawColon(mm) {
          let xm;
          return mm.walkDecls((mm => {
            if ("undefined" !== typeof mm.raws.between) return xm = mm.raws.between.replace(/[^\s:]/g, ""), !1
          })), xm
        }
        rawEmptyBody(mm) {
          let xm;
          return mm.walk((mm => {
            if (mm.nodes && 0 === mm.nodes.length && (xm = mm.raws.after, "undefined" !== typeof xm)) return !1
          })), xm
        }
        rawIndent(mm) {
          if (mm.raws.indent) return mm.raws.indent;
          let xm;
          return mm.walk((Qm => {
            let am = Qm.parent;
            if (am && am !== mm && am.parent && am.parent === mm && "undefined" !== typeof Qm.raws.before) {
              let mm = Qm.raws.before.split("\n");
              return xm = mm[mm.length - 1], xm = xm.replace(/\S/g, ""), !1
            }
          })), xm
        }
        rawSemicolon(mm) {
          let xm;
          return mm.walk((mm => {
            if (mm.nodes && mm.nodes.length && "decl" === mm.last.type && (xm = mm.raws.semicolon, "undefined" !== typeof xm)) return !1
          })), xm
        }
        rawValue(mm, xm) {
          let Qm = mm[xm],
            am = mm.raws[xm];
          return am && am.value === Qm ? am.raw : Qm
        }
        root(mm) {
          this.body(mm), mm.raws.after && this.builder(mm.raws.after)
        }
        rule(mm) {
          this.block(mm, this.rawValue(mm, "selector")), mm.raws.ownSemicolon && this.builder(mm.raws.ownSemicolon, mm, "end")
        }
        stringify(mm, xm) {
          if (!this[mm.type]) throw new Error("Unknown AST node type " + mm.type + ". Maybe you need to change PostCSS stringifier.");
          this[mm.type](mm, xm)
        }
      }
      return Zx = xm, xm.default = xm, Zx
    }

    function SQ() {
      if (Sx) return ox;
      Sx = 1;
      let mm = oQ();

      function xm(xm, Qm) {
        new mm(Qm).stringify(xm)
      }
      return ox = xm, xm.default = xm, ox
    }

    function TQ() {
      if (rx) return Tx;
      rx = 1;
      let {
        isClean: mm,
        my: xm
      } = kQ(), Qm = Jx(), am = oQ(), Xm = SQ();

      function Om(mm, xm) {
        let Qm = new mm.constructor;
        for (let am in mm) {
          if (!Object.prototype.hasOwnProperty.call(mm, am)) continue;
          if ("proxyCache" === am) continue;
          let Xm = mm[am],
            nm = typeof Xm;
          "parent" === am && "object" === nm ? xm && (Qm[am] = xm) : "source" === am ? Qm[am] = Xm : Array.isArray(Xm) ? Qm[am] = Xm.map((mm => Om(mm, Qm))) : ("object" === nm && null !== Xm && (Xm = Om(Xm)), Qm[am] = Xm)
        }
        return Qm
      }
      class nm {
        constructor() {
          let Qm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          this.raws = {}, this[mm] = !1, this[xm] = !0;
          for (let mm in Qm)
            if ("nodes" === mm) {
              this.nodes = [];
              for (let xm of Qm[mm]) "function" === typeof xm.clone ? this.append(xm.clone()) : this.append(xm)
            } else this[mm] = Qm[mm]
        }
        addToError(mm) {
          if (mm.postcssNode = this, mm.stack && this.source && /\n\s{4}at /.test(mm.stack)) {
            let xm = this.source;
            mm.stack = mm.stack.replace(/\n\s{4}at /, `$&${xm.input.from}:${xm.start.line}:${xm.start.column}$&`)
          }
          return mm
        }
        after(mm) {
          return this.parent.insertAfter(this, mm), this
        }
        assign() {
          let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          for (let xm in mm) this[xm] = mm[xm];
          return this
        }
        before(mm) {
          return this.parent.insertBefore(this, mm), this
        }
        cleanRaws(mm) {
          delete this.raws.before, delete this.raws.after, mm || delete this.raws.between
        }
        clone() {
          let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            xm = Om(this);
          for (let Qm in mm) xm[Qm] = mm[Qm];
          return xm
        }
        cloneAfter() {
          let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            xm = this.clone(mm);
          return this.parent.insertAfter(this, xm), xm
        }
        cloneBefore() {
          let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            xm = this.clone(mm);
          return this.parent.insertBefore(this, xm), xm
        }
        error(mm) {
          let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.source) {
            let {
              end: Qm,
              start: am
            } = this.rangeBy(xm);
            return this.source.input.error(mm, {
              column: am.column,
              line: am.line
            }, {
              column: Qm.column,
              line: Qm.line
            }, xm)
          }
          return new Qm(mm)
        }
        getProxyProcessor() {
          return {
            get: (mm, xm) => "proxyOf" === xm ? mm : "root" === xm ? () => mm.root().toProxy() : mm[xm],
            set: (mm, xm, Qm) => (mm[xm] === Qm || (mm[xm] = Qm, "prop" !== xm && "value" !== xm && "name" !== xm && "params" !== xm && "important" !== xm && "text" !== xm || mm.markDirty()), !0)
          }
        }
        markDirty() {
          if (this[mm]) {
            this[mm] = !1;
            let xm = this;
            for (; xm = xm.parent;) xm[mm] = !1
          }
        }
        next() {
          if (!this.parent) return;
          let mm = this.parent.index(this);
          return this.parent.nodes[mm + 1]
        }
        positionBy(mm, xm) {
          let Qm = this.source.start;
          if (mm.index) Qm = this.positionInside(mm.index, xm);
          else if (mm.word) {
            let am = (xm = this.toString()).indexOf(mm.word); - 1 !== am && (Qm = this.positionInside(am, xm))
          }
          return Qm
        }
        positionInside(mm, xm) {
          let Qm = xm || this.toString(),
            am = this.source.start.column,
            Xm = this.source.start.line;
          for (let Om = 0; Om < mm; Om++) "\n" === Qm[Om] ? (am = 1, Xm += 1) : am += 1;
          return {
            column: am,
            line: Xm
          }
        }
        prev() {
          if (!this.parent) return;
          let mm = this.parent.index(this);
          return this.parent.nodes[mm - 1]
        }
        rangeBy(mm) {
          let xm = {
              column: this.source.start.column,
              line: this.source.start.line
            },
            Qm = this.source.end ? {
              column: this.source.end.column + 1,
              line: this.source.end.line
            } : {
              column: xm.column + 1,
              line: xm.line
            };
          if (mm.word) {
            let am = this.toString(),
              Xm = am.indexOf(mm.word); - 1 !== Xm && (xm = this.positionInside(Xm, am), Qm = this.positionInside(Xm + mm.word.length, am))
          } else mm.start ? xm = {
            column: mm.start.column,
            line: mm.start.line
          } : mm.index && (xm = this.positionInside(mm.index)), mm.end ? Qm = {
            column: mm.end.column,
            line: mm.end.line
          } : "number" === typeof mm.endIndex ? Qm = this.positionInside(mm.endIndex) : mm.index && (Qm = this.positionInside(mm.index + 1));
          return (Qm.line < xm.line || Qm.line === xm.line && Qm.column <= xm.column) && (Qm = {
            column: xm.column + 1,
            line: xm.line
          }), {
            end: Qm,
            start: xm
          }
        }
        raw(mm, xm) {
          return (new am).raw(this, mm, xm)
        }
        remove() {
          return this.parent && this.parent.removeChild(this), this.parent = void 0, this
        }
        replaceWith() {
          if (this.parent) {
            let am = this,
              Xm = !1;
            for (var mm = arguments.length, xm = new Array(mm), Qm = 0; Qm < mm; Qm++) xm[Qm] = arguments[Qm];
            for (let mm of xm) mm === this ? Xm = !0 : Xm ? (this.parent.insertAfter(am, mm), am = mm) : this.parent.insertBefore(am, mm);
            Xm || this.remove()
          }
          return this
        }
        root() {
          let mm = this;
          for (; mm.parent && "document" !== mm.parent.type;) mm = mm.parent;
          return mm
        }
        toJSON(mm, xm) {
          let Qm = {},
            am = null == xm;
          xm = xm || new Map;
          let Xm = 0;
          for (let Om in this) {
            if (!Object.prototype.hasOwnProperty.call(this, Om)) continue;
            if ("parent" === Om || "proxyCache" === Om) continue;
            let mm = this[Om];
            if (Array.isArray(mm)) Qm[Om] = mm.map((mm => "object" === typeof mm && mm.toJSON ? mm.toJSON(null, xm) : mm));
            else if ("object" === typeof mm && mm.toJSON) Qm[Om] = mm.toJSON(null, xm);
            else if ("source" === Om) {
              let am = xm.get(mm.input);
              null == am && (am = Xm, xm.set(mm.input, Xm), Xm++), Qm[Om] = {
                end: mm.end,
                inputId: am,
                start: mm.start
              }
            } else Qm[Om] = mm
          }
          return am && (Qm.inputs = [...xm.keys()].map((mm => mm.toJSON()))), Qm
        }
        toProxy() {
          return this.proxyCache || (this.proxyCache = new Proxy(this, this.getProxyProcessor())), this.proxyCache
        }
        toString() {
          let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Xm;
          mm.stringify && (mm = mm.stringify);
          let xm = "";
          return mm(this, (mm => {
            xm += mm
          })), xm
        }
        warn(mm, xm, Qm) {
          let am = {
            node: this
          };
          for (let Xm in Qm) am[Xm] = Qm[Xm];
          return mm.warn(xm, am)
        }
        get proxyOf() {
          return this
        }
      }
      return Tx = nm, nm.default = nm, Tx
    }

    function rQ() {
      if (sx) return dx;
      sx = 1;
      let mm = TQ();
      class xm extends mm {
        constructor(mm) {
          mm && "undefined" !== typeof mm.value && "string" !== typeof mm.value && (mm = {
            ...mm,
            value: String(mm.value)
          }), super(mm), this.type = "decl"
        }
        get variable() {
          return this.prop.startsWith("--") || "$" === this.prop[0]
        }
      }
      return dx = xm, xm.default = xm, dx
    }

    function dQ() {
      if (fx) return Gx;
      fx = 1;
      return Gx = {
        nanoid: function() {
          let mm = "",
            xm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 21;
          for (; xm--;) mm += "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict" [64 * Math.random() | 0];
          return mm
        },
        customAlphabet: function(mm) {
          let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 21;
          return function() {
            let Qm = "",
              am = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : xm;
            for (; am--;) Qm += mm[Math.random() * mm.length | 0];
            return Qm
          }
        }
      }, Gx
    }

    function sQ() {
      if (Ux) return hx;
      Ux = 1;
      let {
        SourceMapConsumer: mm,
        SourceMapGenerator: xm
      } = ux, {
        existsSync: Qm,
        readFileSync: am
      } = ux, {
        dirname: Xm,
        join: Om
      } = ux;
      class nm {
        constructor(mm, xm) {
          if (!1 === xm.map) return;
          this.loadAnnotation(mm), this.inline = this.startWith(this.annotation, "data:");
          let Qm = xm.map ? xm.map.prev : void 0,
            am = this.loadMap(xm.from, Qm);
          !this.mapFile && xm.from && (this.mapFile = xm.from), this.mapFile && (this.root = Xm(this.mapFile)), am && (this.text = am)
        }
        consumer() {
          return this.consumerCache || (this.consumerCache = new mm(this.text)), this.consumerCache
        }
        decodeInline(mm) {
          if (/^data:application\/json;charset=utf-?8,/.test(mm) || /^data:application\/json,/.test(mm)) return decodeURIComponent(mm.substr(RegExp.lastMatch.length));
          if (/^data:application\/json;charset=utf-?8;base64,/.test(mm) || /^data:application\/json;base64,/.test(mm)) return xm = mm.substr(RegExp.lastMatch.length), Buffer ? Buffer.from(xm, "base64").toString() : window.atob(xm);
          var xm;
          let Qm = mm.match(/data:application\/json;([^,]+),/)[1];
          throw new Error("Unsupported source map encoding " + Qm)
        }
        getAnnotationURL(mm) {
          return mm.replace(/^\/\*\s*# sourceMappingURL=/, "").trim()
        }
        isMap(mm) {
          return "object" === typeof mm && ("string" === typeof mm.mappings || "string" === typeof mm._mappings || Array.isArray(mm.sections))
        }
        loadAnnotation(mm) {
          let xm = mm.match(/\/\*\s*# sourceMappingURL=/gm);
          if (!xm) return;
          let Qm = mm.lastIndexOf(xm.pop()),
            am = mm.indexOf("*/", Qm);
          Qm > -1 && am > -1 && (this.annotation = this.getAnnotationURL(mm.substring(Qm, am)))
        }
        loadFile(mm) {
          if (this.root = Xm(mm), Qm(mm)) return this.mapFile = mm, am(mm, "utf-8").toString().trim()
        }
        loadMap(Qm, am) {
          if (!1 === am) return !1;
          if (am) {
            if ("string" === typeof am) return am;
            if ("function" !== typeof am) {
              if (am instanceof mm) return xm.fromSourceMap(am).toString();
              if (am instanceof xm) return am.toString();
              if (this.isMap(am)) return JSON.stringify(am);
              throw new Error("Unsupported previous source map format: " + am.toString())
            } {
              let mm = am(Qm);
              if (mm) {
                let xm = this.loadFile(mm);
                if (!xm) throw new Error("Unable to load previous source map: " + mm.toString());
                return xm
              }
            }
          } else {
            if (this.inline) return this.decodeInline(this.annotation);
            if (this.annotation) {
              let mm = this.annotation;
              return Qm && (mm = Om(Xm(Qm), mm)), this.loadFile(mm)
            }
          }
        }
        startWith(mm, xm) {
          return !!mm && mm.substr(0, xm.length) === xm
        }
        withContent() {
          return !!(this.consumer().sourcesContent && this.consumer().sourcesContent.length > 0)
        }
      }
      return hx = nm, nm.default = nm, hx
    }

    function GQ() {
      if (wx) return Nx;
      wx = 1;
      let {
        SourceMapConsumer: mm,
        SourceMapGenerator: xm
      } = ux, {
        fileURLToPath: Qm,
        pathToFileURL: am
      } = ux, {
        isAbsolute: Xm,
        resolve: Om
      } = ux, {
        nanoid: nm
      } = dQ(), gm = ux, Ym = Jx(), cm = sQ(), Km = Symbol("fromOffsetCache"), ym = Boolean(mm && xm), em = Boolean(Om && Xm);
      class Fm {
        constructor(mm) {
          let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (null === mm || "undefined" === typeof mm || "object" === typeof mm && !mm.toString) throw new Error(`PostCSS received ${mm} instead of CSS string`);
          if (this.css = mm.toString(), "\ufeff" === this.css[0] || "\ufffe" === this.css[0] ? (this.hasBOM = !0, this.css = this.css.slice(1)) : this.hasBOM = !1, xm.from && (!em || /^\w+:\/\//.test(xm.from) || Xm(xm.from) ? this.file = xm.from : this.file = Om(xm.from)), em && ym) {
            let mm = new cm(this.css, xm);
            if (mm.text) {
              this.map = mm;
              let xm = mm.consumer().file;
              !this.file && xm && (this.file = this.mapResolve(xm))
            }
          }
          this.file || (this.id = "<input css " + nm(6) + ">"), this.map && (this.map.file = this.from)
        }
        error(mm, xm, Qm) {
          let Xm, Om, nm, gm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
          if (xm && "object" === typeof xm) {
            let mm = xm,
              am = Qm;
            if ("number" === typeof mm.offset) {
              let am = this.fromOffset(mm.offset);
              xm = am.line, Qm = am.col
            } else xm = mm.line, Qm = mm.column;
            if ("number" === typeof am.offset) {
              let mm = this.fromOffset(am.offset);
              Om = mm.line, nm = mm.col
            } else Om = am.line, nm = am.column
          } else if (!Qm) {
            let mm = this.fromOffset(xm);
            xm = mm.line, Qm = mm.col
          }
          let cm = this.origin(xm, Qm, Om, nm);
          return Xm = cm ? new Ym(mm, void 0 === cm.endLine ? cm.line : {
            column: cm.column,
            line: cm.line
          }, void 0 === cm.endLine ? cm.column : {
            column: cm.endColumn,
            line: cm.endLine
          }, cm.source, cm.file, gm.plugin) : new Ym(mm, void 0 === Om ? xm : {
            column: Qm,
            line: xm
          }, void 0 === Om ? Qm : {
            column: nm,
            line: Om
          }, this.css, this.file, gm.plugin), Xm.input = {
            column: Qm,
            endColumn: nm,
            endLine: Om,
            line: xm,
            source: this.css
          }, this.file && (am && (Xm.input.url = am(this.file).toString()), Xm.input.file = this.file), Xm
        }
        fromOffset(mm) {
          let xm, Qm;
          if (this[Km]) Qm = this[Km];
          else {
            let mm = this.css.split("\n");
            Qm = new Array(mm.length);
            let xm = 0;
            for (let am = 0, Xm = mm.length; am < Xm; am++) Qm[am] = xm, xm += mm[am].length + 1;
            this[Km] = Qm
          }
          xm = Qm[Qm.length - 1];
          let am = 0;
          if (mm >= xm) am = Qm.length - 1;
          else {
            let xm, Xm = Qm.length - 2;
            for (; am < Xm;)
              if (xm = am + (Xm - am >> 1), mm < Qm[xm]) Xm = xm - 1;
              else {
                if (!(mm >= Qm[xm + 1])) {
                  am = xm;
                  break
                }
                am = xm + 1
              }
          }
          return {
            col: mm - Qm[am] + 1,
            line: am + 1
          }
        }
        mapResolve(mm) {
          return /^\w+:\/\//.test(mm) ? mm : Om(this.map.consumer().sourceRoot || this.map.root || ".", mm)
        }
        origin(mm, xm, Om, nm) {
          if (!this.map) return !1;
          let gm, Ym, cm = this.map.consumer(),
            Km = cm.originalPositionFor({
              column: xm,
              line: mm
            });
          if (!Km.source) return !1;
          "number" === typeof Om && (gm = cm.originalPositionFor({
            column: nm,
            line: Om
          })), Ym = Xm(Km.source) ? am(Km.source) : new URL(Km.source, this.map.consumer().sourceRoot || am(this.map.mapFile));
          let ym = {
            column: Km.column,
            endColumn: gm && gm.column,
            endLine: gm && gm.line,
            line: Km.line,
            url: Ym.toString()
          };
          if ("file:" === Ym.protocol) {
            if (!Qm) throw new Error("file: protocol is not available in this PostCSS build");
            ym.file = Qm(Ym)
          }
          let em = cm.sourceContentFor(Km.source);
          return em && (ym.source = em), ym
        }
        toJSON() {
          let mm = {};
          for (let xm of ["hasBOM", "css", "file", "id"]) null != this[xm] && (mm[xm] = this[xm]);
          return this.map && (mm.map = {
            ...this.map
          }, mm.map.consumerCache && (mm.map.consumerCache = void 0)), mm
        }
        get from() {
          return this.file || this.id
        }
      }
      return Nx = Fm, Fm.default = Fm, gm && gm.registerInput && gm.registerInput(Fm), Nx
    }

    function fQ() {
      if (Ex) return Ix;
      Ex = 1;
      let {
        SourceMapConsumer: mm,
        SourceMapGenerator: xm
      } = ux, {
        dirname: Qm,
        relative: am,
        resolve: Xm,
        sep: Om
      } = ux, {
        pathToFileURL: nm
      } = ux, gm = GQ(), Ym = Boolean(mm && xm), cm = Boolean(Qm && Xm && am && Om);
      return Ix = class {
        constructor(mm, xm, Qm, am) {
          this.stringify = mm, this.mapOpts = Qm.map || {}, this.root = xm, this.opts = Qm, this.css = am, this.originalCSS = am, this.usesFileUrls = !this.mapOpts.from && this.mapOpts.absolute, this.memoizedFileURLs = new Map, this.memoizedPaths = new Map, this.memoizedURLs = new Map
        }
        addAnnotation() {
          let mm;
          mm = this.isInline() ? "data:application/json;base64," + this.toBase64(this.map.toString()) : "string" === typeof this.mapOpts.annotation ? this.mapOpts.annotation : "function" === typeof this.mapOpts.annotation ? this.mapOpts.annotation(this.opts.to, this.root) : this.outputFile() + ".map";
          let xm = "\n";
          this.css.includes("\r\n") && (xm = "\r\n"), this.css += xm + "/*# sourceMappingURL=" + mm + " */"
        }
        applyPrevMaps() {
          for (let xm of this.previous()) {
            let am, Xm = this.toUrl(this.path(xm.file)),
              Om = xm.root || Qm(xm.file);
            !1 === this.mapOpts.sourcesContent ? (am = new mm(xm.text), am.sourcesContent && (am.sourcesContent = null)) : am = xm.consumer(), this.map.applySourceMap(am, Xm, this.toUrl(this.path(Om)))
          }
        }
        clearAnnotation() {
          if (!1 !== this.mapOpts.annotation)
            if (this.root) {
              let mm;
              for (let xm = this.root.nodes.length - 1; xm >= 0; xm--) mm = this.root.nodes[xm], "comment" === mm.type && 0 === mm.text.indexOf("# sourceMappingURL=") && this.root.removeChild(xm)
            } else this.css && (this.css = this.css.replace(/\n*?\/\*#[\S\s]*?\*\/$/gm, ""))
        }
        generate() {
          if (this.clearAnnotation(), cm && Ym && this.isMap()) return this.generateMap();
          {
            let mm = "";
            return this.stringify(this.root, (xm => {
              mm += xm
            })), [mm]
          }
        }
        generateMap() {
          if (this.root) this.generateString();
          else if (1 === this.previous().length) {
            let mm = this.previous()[0].consumer();
            mm.file = this.outputFile(), this.map = xm.fromSourceMap(mm, {
              ignoreInvalidMapping: !0
            })
          } else this.map = new xm({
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
          this.css = "", this.map = new xm({
            file: this.outputFile(),
            ignoreInvalidMapping: !0
          });
          let mm, Qm, am = 1,
            Xm = 1,
            Om = "<no source>",
            nm = {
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
          this.stringify(this.root, ((xm, gm, Ym) => {
            if (this.css += xm, gm && "end" !== Ym && (nm.generated.line = am, nm.generated.column = Xm - 1, gm.source && gm.source.start ? (nm.source = this.sourcePath(gm), nm.original.line = gm.source.start.line, nm.original.column = gm.source.start.column - 1, this.map.addMapping(nm)) : (nm.source = Om, nm.original.line = 1, nm.original.column = 0, this.map.addMapping(nm))), mm = xm.match(/\n/g), mm ? (am += mm.length, Qm = xm.lastIndexOf("\n"), Xm = xm.length - Qm) : Xm += xm.length, gm && "start" !== Ym) {
              let mm = gm.parent || {
                raws: {}
              };
              ("decl" === gm.type || "atrule" === gm.type && !gm.nodes) && gm === mm.last && !mm.raws.semicolon || (gm.source && gm.source.end ? (nm.source = this.sourcePath(gm), nm.original.line = gm.source.end.line, nm.original.column = gm.source.end.column - 1, nm.generated.line = am, nm.generated.column = Xm - 2, this.map.addMapping(nm)) : (nm.source = Om, nm.original.line = 1, nm.original.column = 0, nm.generated.line = am, nm.generated.column = Xm - 1, this.map.addMapping(nm)))
            }
          }))
        }
        isAnnotation() {
          return !!this.isInline() || ("undefined" !== typeof this.mapOpts.annotation ? this.mapOpts.annotation : !this.previous().length || this.previous().some((mm => mm.annotation)))
        }
        isInline() {
          if ("undefined" !== typeof this.mapOpts.inline) return this.mapOpts.inline;
          let mm = this.mapOpts.annotation;
          return ("undefined" === typeof mm || !0 === mm) && (!this.previous().length || this.previous().some((mm => mm.inline)))
        }
        isMap() {
          return "undefined" !== typeof this.opts.map ? !!this.opts.map : this.previous().length > 0
        }
        isSourcesContent() {
          return "undefined" !== typeof this.mapOpts.sourcesContent ? this.mapOpts.sourcesContent : !this.previous().length || this.previous().some((mm => mm.withContent()))
        }
        outputFile() {
          return this.opts.to ? this.path(this.opts.to) : this.opts.from ? this.path(this.opts.from) : "to.css"
        }
        path(mm) {
          if (this.mapOpts.absolute) return mm;
          if (60 === mm.charCodeAt(0)) return mm;
          if (/^\w+:\/\//.test(mm)) return mm;
          let xm = this.memoizedPaths.get(mm);
          if (xm) return xm;
          let Om = this.opts.to ? Qm(this.opts.to) : ".";
          "string" === typeof this.mapOpts.annotation && (Om = Qm(Xm(Om, this.mapOpts.annotation)));
          let nm = am(Om, mm);
          return this.memoizedPaths.set(mm, nm), nm
        }
        previous() {
          if (!this.previousMaps)
            if (this.previousMaps = [], this.root) this.root.walk((mm => {
              if (mm.source && mm.source.input.map) {
                let xm = mm.source.input.map;
                this.previousMaps.includes(xm) || this.previousMaps.push(xm)
              }
            }));
            else {
              let mm = new gm(this.originalCSS, this.opts);
              mm.map && this.previousMaps.push(mm.map)
            } return this.previousMaps
        }
        setSourcesContent() {
          let mm = {};
          if (this.root) this.root.walk((xm => {
            if (xm.source) {
              let Qm = xm.source.input.from;
              if (Qm && !mm[Qm]) {
                mm[Qm] = !0;
                let am = this.usesFileUrls ? this.toFileUrl(Qm) : this.toUrl(this.path(Qm));
                this.map.setSourceContent(am, xm.source.input.css)
              }
            }
          }));
          else if (this.css) {
            let mm = this.opts.from ? this.toUrl(this.path(this.opts.from)) : "<no source>";
            this.map.setSourceContent(mm, this.css)
          }
        }
        sourcePath(mm) {
          return this.mapOpts.from ? this.toUrl(this.mapOpts.from) : this.usesFileUrls ? this.toFileUrl(mm.source.input.from) : this.toUrl(this.path(mm.source.input.from))
        }
        toBase64(mm) {
          return Buffer ? Buffer.from(mm).toString("base64") : window.btoa(unescape(encodeURIComponent(mm)))
        }
        toFileUrl(mm) {
          let xm = this.memoizedFileURLs.get(mm);
          if (xm) return xm;
          if (nm) {
            let xm = nm(mm).toString();
            return this.memoizedFileURLs.set(mm, xm), xm
          }
          throw new Error("`map.absolute` option is not available in this PostCSS build")
        }
        toUrl(mm) {
          let xm = this.memoizedURLs.get(mm);
          if (xm) return xm;
          "\\" === Om && (mm = mm.replace(/\\/g, "/"));
          let Qm = encodeURI(mm).replace(/[#?]/g, encodeURIComponent);
          return this.memoizedURLs.set(mm, Qm), Qm
        }
      }
    }

    function hQ() {
      if (px) return Bx;
      px = 1;
      let mm = TQ();
      class xm extends mm {
        constructor(mm) {
          super(mm), this.type = "comment"
        }
      }
      return Bx = xm, xm.default = xm, Bx
    }

    function UQ() {
      if (Mx) return lx;
      Mx = 1;
      let mm, xm, Qm, am, {
          isClean: Xm,
          my: Om
        } = kQ(),
        nm = rQ(),
        gm = hQ(),
        Ym = TQ();

      function cm(mm) {
        return mm.map((mm => (mm.nodes && (mm.nodes = cm(mm.nodes)), delete mm.source, mm)))
      }

      function Km(mm) {
        if (mm[Xm] = !1, mm.proxyOf.nodes)
          for (let xm of mm.proxyOf.nodes) Km(xm)
      }
      class ym extends Ym {
        append() {
          for (var mm = arguments.length, xm = new Array(mm), Qm = 0; Qm < mm; Qm++) xm[Qm] = arguments[Qm];
          for (let am of xm) {
            let mm = this.normalize(am, this.last);
            for (let xm of mm) this.proxyOf.nodes.push(xm)
          }
          return this.markDirty(), this
        }
        cleanRaws(mm) {
          if (super.cleanRaws(mm), this.nodes)
            for (let xm of this.nodes) xm.cleanRaws(mm)
        }
        each(mm) {
          if (!this.proxyOf.nodes) return;
          let xm, Qm, am = this.getIterator();
          for (; this.indexes[am] < this.proxyOf.nodes.length && (xm = this.indexes[am], Qm = mm(this.proxyOf.nodes[xm], xm), !1 !== Qm);) this.indexes[am] += 1;
          return delete this.indexes[am], Qm
        }
        every(mm) {
          return this.nodes.every(mm)
        }
        getIterator() {
          this.lastEach || (this.lastEach = 0), this.indexes || (this.indexes = {}), this.lastEach += 1;
          let mm = this.lastEach;
          return this.indexes[mm] = 0, mm
        }
        getProxyProcessor() {
          return {
            get: (mm, xm) => "proxyOf" === xm ? mm : mm[xm] ? "each" === xm || "string" === typeof xm && xm.startsWith("walk") ? function() {
              for (var Qm = arguments.length, am = new Array(Qm), Xm = 0; Xm < Qm; Xm++) am[Xm] = arguments[Xm];
              return mm[xm](...am.map((mm => "function" === typeof mm ? (xm, Qm) => mm(xm.toProxy(), Qm) : mm)))
            } : "every" === xm || "some" === xm ? Qm => mm[xm]((function(mm) {
              for (var xm = arguments.length, am = new Array(xm > 1 ? xm - 1 : 0), Xm = 1; Xm < xm; Xm++) am[Xm - 1] = arguments[Xm];
              return Qm(mm.toProxy(), ...am)
            })) : "root" === xm ? () => mm.root().toProxy() : "nodes" === xm ? mm.nodes.map((mm => mm.toProxy())) : "first" === xm || "last" === xm ? mm[xm].toProxy() : mm[xm] : mm[xm],
            set: (mm, xm, Qm) => (mm[xm] === Qm || (mm[xm] = Qm, "name" !== xm && "params" !== xm && "selector" !== xm || mm.markDirty()), !0)
          }
        }
        index(mm) {
          return "number" === typeof mm ? mm : (mm.proxyOf && (mm = mm.proxyOf), this.proxyOf.nodes.indexOf(mm))
        }
        insertAfter(mm, xm) {
          let Qm, am = this.index(mm),
            Xm = this.normalize(xm, this.proxyOf.nodes[am]).reverse();
          am = this.index(mm);
          for (let Om of Xm) this.proxyOf.nodes.splice(am + 1, 0, Om);
          for (let Om in this.indexes) Qm = this.indexes[Om], am < Qm && (this.indexes[Om] = Qm + Xm.length);
          return this.markDirty(), this
        }
        insertBefore(mm, xm) {
          let Qm, am = this.index(mm),
            Xm = 0 === am && "prepend",
            Om = this.normalize(xm, this.proxyOf.nodes[am], Xm).reverse();
          am = this.index(mm);
          for (let nm of Om) this.proxyOf.nodes.splice(am, 0, nm);
          for (let nm in this.indexes) Qm = this.indexes[nm], am <= Qm && (this.indexes[nm] = Qm + Om.length);
          return this.markDirty(), this
        }
        normalize(am, Ym) {
          if ("string" === typeof am) am = cm(mm(am).nodes);
          else if ("undefined" === typeof am) am = [];
          else if (Array.isArray(am)) {
            am = am.slice(0);
            for (let mm of am) mm.parent && mm.parent.removeChild(mm, "ignore")
          } else if ("root" === am.type && "document" !== this.type) {
            am = am.nodes.slice(0);
            for (let mm of am) mm.parent && mm.parent.removeChild(mm, "ignore")
          } else if (am.type) am = [am];
          else if (am.prop) {
            if ("undefined" === typeof am.value) throw new Error("Value field is missed in node creation");
            "string" !== typeof am.value && (am.value = String(am.value)), am = [new nm(am)]
          } else if (am.selector) am = [new xm(am)];
          else if (am.name) am = [new Qm(am)];
          else {
            if (!am.text) throw new Error("Unknown node type in node creation");
            am = [new gm(am)]
          }
          return am.map((mm => (mm[Om] || ym.rebuild(mm), (mm = mm.proxyOf).parent && mm.parent.removeChild(mm), mm[Xm] && Km(mm), "undefined" === typeof mm.raws.before && Ym && "undefined" !== typeof Ym.raws.before && (mm.raws.before = Ym.raws.before.replace(/\S/g, "")), mm.parent = this.proxyOf, mm)))
        }
        prepend() {
          for (var mm = arguments.length, xm = new Array(mm), Qm = 0; Qm < mm; Qm++) xm[Qm] = arguments[Qm];
          xm = xm.reverse();
          for (let am of xm) {
            let mm = this.normalize(am, this.first, "prepend").reverse();
            for (let xm of mm) this.proxyOf.nodes.unshift(xm);
            for (let xm in this.indexes) this.indexes[xm] = this.indexes[xm] + mm.length
          }
          return this.markDirty(), this
        }
        push(mm) {
          return mm.parent = this, this.proxyOf.nodes.push(mm), this
        }
        removeAll() {
          for (let mm of this.proxyOf.nodes) mm.parent = void 0;
          return this.proxyOf.nodes = [], this.markDirty(), this
        }
        removeChild(mm) {
          let xm;
          mm = this.index(mm), this.proxyOf.nodes[mm].parent = void 0, this.proxyOf.nodes.splice(mm, 1);
          for (let Qm in this.indexes) xm = this.indexes[Qm], xm >= mm && (this.indexes[Qm] = xm - 1);
          return this.markDirty(), this
        }
        replaceValues(mm, xm, Qm) {
          return Qm || (Qm = xm, xm = {}), this.walkDecls((am => {
            xm.props && !xm.props.includes(am.prop) || xm.fast && !am.value.includes(xm.fast) || (am.value = am.value.replace(mm, Qm))
          })), this.markDirty(), this
        }
        some(mm) {
          return this.nodes.some(mm)
        }
        walk(mm) {
          return this.each(((xm, Qm) => {
            let am;
            try {
              am = mm(xm, Qm)
            } catch (Xm) {
              throw xm.addToError(Xm)
            }
            return !1 !== am && xm.walk && (am = xm.walk(mm)), am
          }))
        }
        walkAtRules(mm, xm) {
          return xm ? mm instanceof RegExp ? this.walk(((Qm, am) => {
            if ("atrule" === Qm.type && mm.test(Qm.name)) return xm(Qm, am)
          })) : this.walk(((Qm, am) => {
            if ("atrule" === Qm.type && Qm.name === mm) return xm(Qm, am)
          })) : (xm = mm, this.walk(((mm, Qm) => {
            if ("atrule" === mm.type) return xm(mm, Qm)
          })))
        }
        walkComments(mm) {
          return this.walk(((xm, Qm) => {
            if ("comment" === xm.type) return mm(xm, Qm)
          }))
        }
        walkDecls(mm, xm) {
          return xm ? mm instanceof RegExp ? this.walk(((Qm, am) => {
            if ("decl" === Qm.type && mm.test(Qm.prop)) return xm(Qm, am)
          })) : this.walk(((Qm, am) => {
            if ("decl" === Qm.type && Qm.prop === mm) return xm(Qm, am)
          })) : (xm = mm, this.walk(((mm, Qm) => {
            if ("decl" === mm.type) return xm(mm, Qm)
          })))
        }
        walkRules(mm, xm) {
          return xm ? mm instanceof RegExp ? this.walk(((Qm, am) => {
            if ("rule" === Qm.type && mm.test(Qm.selector)) return xm(Qm, am)
          })) : this.walk(((Qm, am) => {
            if ("rule" === Qm.type && Qm.selector === mm) return xm(Qm, am)
          })) : (xm = mm, this.walk(((mm, Qm) => {
            if ("rule" === mm.type) return xm(mm, Qm)
          })))
        }
        get first() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[0]
        }
        get last() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[this.proxyOf.nodes.length - 1]
        }
      }
      return ym.registerParse = xm => {
        mm = xm
      }, ym.registerRule = mm => {
        xm = mm
      }, ym.registerAtRule = mm => {
        Qm = mm
      }, ym.registerRoot = mm => {
        am = mm
      }, lx = ym, ym.default = ym, ym.rebuild = mm => {
        "atrule" === mm.type ? Object.setPrototypeOf(mm, Qm.prototype) : "rule" === mm.type ? Object.setPrototypeOf(mm, xm.prototype) : "decl" === mm.type ? Object.setPrototypeOf(mm, nm.prototype) : "comment" === mm.type ? Object.setPrototypeOf(mm, gm.prototype) : "root" === mm.type && Object.setPrototypeOf(mm, am.prototype), mm[Om] = !0, mm.nodes && mm.nodes.forEach((mm => {
          ym.rebuild(mm)
        }))
      }, lx
    }

    function NQ() {
      if (Wx) return ix;
      Wx = 1;
      let mm, xm, Qm = UQ();
      class am extends Qm {
        constructor(mm) {
          super({
            type: "document",
            ...mm
          }), this.nodes || (this.nodes = [])
        }
        toResult() {
          let Qm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new mm(new xm, this, Qm).stringify()
        }
      }
      return am.registerLazyResult = xm => {
        mm = xm
      }, am.registerProcessor = mm => {
        xm = mm
      }, ix = am, am.default = am, ix
    }

    function wQ() {
      if (qx) return jx;
      qx = 1;
      let mm = {};
      return jx = function(xm) {
        mm[xm] || (mm[xm] = !0, "undefined" !== typeof console && console.warn && console.warn(xm))
      }
    }

    function IQ() {
      if (Lx) return zx;
      Lx = 1;
      class mm {
        constructor(mm) {
          let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.type = "warning", this.text = mm, xm.node && xm.node.source) {
            let mm = xm.node.rangeBy(xm);
            this.line = mm.start.line, this.column = mm.start.column, this.endLine = mm.end.line, this.endColumn = mm.end.column
          }
          for (let Qm in xm) this[Qm] = xm[Qm]
        }
        toString() {
          return this.node ? this.node.error(this.text, {
            index: this.index,
            plugin: this.plugin,
            word: this.word
          }).message : this.plugin ? this.plugin + ": " + this.text : this.text
        }
      }
      return zx = mm, mm.default = mm, zx
    }

    function EQ() {
      if (Rx) return Cx;
      Rx = 1;
      let mm = IQ();
      class xm {
        constructor(mm, xm, Qm) {
          this.processor = mm, this.messages = [], this.root = xm, this.opts = Qm, this.css = void 0, this.map = void 0
        }
        toString() {
          return this.css
        }
        warn(xm) {
          let Qm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          Qm.plugin || this.lastPlugin && this.lastPlugin.postcssPlugin && (Qm.plugin = this.lastPlugin.postcssPlugin);
          let am = new mm(xm, Qm);
          return this.messages.push(am), am
        }
        warnings() {
          return this.messages.filter((mm => "warning" === mm.type))
        }
        get content() {
          return this.css
        }
      }
      return Cx = xm, xm.default = xm, Cx
    }

    function BQ() {
      if (QQ) return xQ;
      QQ = 1;
      let mm = UQ();
      class xm extends mm {
        constructor(mm) {
          super(mm), this.type = "atrule"
        }
        append() {
          return this.proxyOf.nodes || (this.nodes = []), super.append(...arguments)
        }
        prepend() {
          return this.proxyOf.nodes || (this.nodes = []), super.prepend(...arguments)
        }
      }
      return xQ = xm, xm.default = xm, mm.registerAtRule(xm), xQ
    }

    function pQ() {
      if (XQ) return aQ;
      XQ = 1;
      let mm, xm, Qm = UQ();
      class am extends Qm {
        constructor(mm) {
          super(mm), this.type = "root", this.nodes || (this.nodes = [])
        }
        normalize(mm, xm, Qm) {
          let am = super.normalize(mm);
          if (xm)
            if ("prepend" === Qm) this.nodes.length > 1 ? xm.raws.before = this.nodes[1].raws.before : delete xm.raws.before;
            else if (this.first !== xm)
            for (let Xm of am) Xm.raws.before = xm.raws.before;
          return am
        }
        removeChild(mm, xm) {
          let Qm = this.index(mm);
          return !xm && 0 === Qm && this.nodes.length > 1 && (this.nodes[1].raws.before = this.nodes[Qm].raws.before), super.removeChild(mm)
        }
        toResult() {
          let Qm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new mm(new xm, this, Qm).stringify()
        }
      }
      return am.registerLazyResult = xm => {
        mm = xm
      }, am.registerProcessor = mm => {
        xm = mm
      }, aQ = am, am.default = am, Qm.registerRoot(am), aQ
    }

    function lQ() {
      if (nQ) return OQ;
      nQ = 1;
      let mm = {
        comma: xm => mm.split(xm, [","], !0),
        space: xm => mm.split(xm, [" ", "\n", "\t"]),
        split(mm, xm, Qm) {
          let am = [],
            Xm = "",
            Om = !1,
            nm = 0,
            gm = !1,
            Ym = "",
            cm = !1;
          for (let Km of mm) cm ? cm = !1 : "\\" === Km ? cm = !0 : gm ? Km === Ym && (gm = !1) : '"' === Km || "'" === Km ? (gm = !0, Ym = Km) : "(" === Km ? nm += 1 : ")" === Km ? nm > 0 && (nm -= 1) : 0 === nm && xm.includes(Km) && (Om = !0), Om ? ("" !== Xm && am.push(Xm.trim()), Xm = "", Om = !1) : Xm += Km;
          return (Qm || "" !== Xm) && am.push(Xm.trim()), am
        }
      };
      return OQ = mm, mm.default = mm, OQ
    }

    function MQ() {
      if (YQ) return gQ;
      YQ = 1;
      let mm = UQ(),
        xm = lQ();
      class Qm extends mm {
        constructor(mm) {
          super(mm), this.type = "rule", this.nodes || (this.nodes = [])
        }
        get selectors() {
          return xm.comma(this.selector)
        }
        set selectors(mm) {
          let xm = this.selector ? this.selector.match(/,\s*/) : null,
            Qm = xm ? xm[0] : "," + this.raw("between", "beforeOpen");
          this.selector = mm.join(Qm)
        }
      }
      return gQ = Qm, Qm.default = Qm, mm.registerRule(Qm), gQ
    }

    function iQ() {
      if (cQ) return vQ;
      cQ = 1;
      let mm = rQ(),
        xm = function() {
          if (mQ) return Hx;
          mQ = 1;
          const mm = "'".charCodeAt(0),
            xm = '"'.charCodeAt(0),
            Qm = "\\".charCodeAt(0),
            am = "/".charCodeAt(0),
            Xm = "\n".charCodeAt(0),
            Om = " ".charCodeAt(0),
            nm = "\f".charCodeAt(0),
            gm = "\t".charCodeAt(0),
            Ym = "\r".charCodeAt(0),
            cm = "[".charCodeAt(0),
            Km = "]".charCodeAt(0),
            ym = "(".charCodeAt(0),
            em = ")".charCodeAt(0),
            Fm = "{".charCodeAt(0),
            bm = "}".charCodeAt(0),
            Vm = ";".charCodeAt(0),
            Dm = "*".charCodeAt(0),
            um = ":".charCodeAt(0),
            Pm = "@".charCodeAt(0),
            tm = /[\t\n\f\r "#'()/;[\\\]{}]/g,
            Jm = /[\t\n\f\r !"#'():;@[\\\]{}]|\/(?=\*)/g,
            Am = /.[\r\n"'(/\\]/,
            Zm = /[\da-f]/i;
          return Hx = function(km) {
            let om, Sm, Tm, rm, dm, sm, Gm, fm, hm, Um, Nm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
              wm = km.css.valueOf(),
              Im = Nm.ignoreErrors,
              Em = wm.length,
              Bm = 0,
              pm = [],
              lm = [];

            function Mm(mm) {
              throw km.error("Unclosed " + mm, Bm)
            }
            return {
              back: function(mm) {
                lm.push(mm)
              },
              endOfFile: function() {
                return 0 === lm.length && Bm >= Em
              },
              nextToken: function(km) {
                if (lm.length) return lm.pop();
                if (Bm >= Em) return;
                let Nm = !!km && km.ignoreUnclosed;
                switch (om = wm.charCodeAt(Bm), om) {
                  case Xm:
                  case Om:
                  case gm:
                  case Ym:
                  case nm:
                    Sm = Bm;
                    do {
                      Sm += 1, om = wm.charCodeAt(Sm)
                    } while (om === Om || om === Xm || om === gm || om === Ym || om === nm);
                    Um = ["space", wm.slice(Bm, Sm)], Bm = Sm - 1;
                    break;
                  case cm:
                  case Km:
                  case Fm:
                  case bm:
                  case um:
                  case Vm:
                  case em: {
                    let mm = String.fromCharCode(om);
                    Um = [mm, mm, Bm];
                    break
                  }
                  case ym:
                    if (fm = pm.length ? pm.pop()[1] : "", hm = wm.charCodeAt(Bm + 1), "url" === fm && hm !== mm && hm !== xm && hm !== Om && hm !== Xm && hm !== gm && hm !== nm && hm !== Ym) {
                      Sm = Bm;
                      do {
                        if (sm = !1, Sm = wm.indexOf(")", Sm + 1), -1 === Sm) {
                          if (Im || Nm) {
                            Sm = Bm;
                            break
                          }
                          Mm("bracket")
                        }
                        for (Gm = Sm; wm.charCodeAt(Gm - 1) === Qm;) Gm -= 1, sm = !sm
                      } while (sm);
                      Um = ["brackets", wm.slice(Bm, Sm + 1), Bm, Sm], Bm = Sm
                    } else Sm = wm.indexOf(")", Bm + 1), rm = wm.slice(Bm, Sm + 1), -1 === Sm || Am.test(rm) ? Um = ["(", "(", Bm] : (Um = ["brackets", rm, Bm, Sm], Bm = Sm);
                    break;
                  case mm:
                  case xm:
                    Tm = om === mm ? "'" : '"', Sm = Bm;
                    do {
                      if (sm = !1, Sm = wm.indexOf(Tm, Sm + 1), -1 === Sm) {
                        if (Im || Nm) {
                          Sm = Bm + 1;
                          break
                        }
                        Mm("string")
                      }
                      for (Gm = Sm; wm.charCodeAt(Gm - 1) === Qm;) Gm -= 1, sm = !sm
                    } while (sm);
                    Um = ["string", wm.slice(Bm, Sm + 1), Bm, Sm], Bm = Sm;
                    break;
                  case Pm:
                    tm.lastIndex = Bm + 1, tm.test(wm), Sm = 0 === tm.lastIndex ? wm.length - 1 : tm.lastIndex - 2, Um = ["at-word", wm.slice(Bm, Sm + 1), Bm, Sm], Bm = Sm;
                    break;
                  case Qm:
                    for (Sm = Bm, dm = !0; wm.charCodeAt(Sm + 1) === Qm;) Sm += 1, dm = !dm;
                    if (om = wm.charCodeAt(Sm + 1), dm && om !== am && om !== Om && om !== Xm && om !== gm && om !== Ym && om !== nm && (Sm += 1, Zm.test(wm.charAt(Sm)))) {
                      for (; Zm.test(wm.charAt(Sm + 1));) Sm += 1;
                      wm.charCodeAt(Sm + 1) === Om && (Sm += 1)
                    }
                    Um = ["word", wm.slice(Bm, Sm + 1), Bm, Sm], Bm = Sm;
                    break;
                  default:
                    om === am && wm.charCodeAt(Bm + 1) === Dm ? (Sm = wm.indexOf("*/", Bm + 2) + 1, 0 === Sm && (Im || Nm ? Sm = wm.length : Mm("comment")), Um = ["comment", wm.slice(Bm, Sm + 1), Bm, Sm], Bm = Sm) : (Jm.lastIndex = Bm + 1, Jm.test(wm), Sm = 0 === Jm.lastIndex ? wm.length - 1 : Jm.lastIndex - 2, Um = ["word", wm.slice(Bm, Sm + 1), Bm, Sm], pm.push(Um), Bm = Sm)
                }
                return Bm++, Um
              },
              position: function() {
                return Bm
              }
            }
          }, Hx
        }(),
        Qm = hQ(),
        am = BQ(),
        Xm = pQ(),
        Om = MQ();
      const nm = {
        empty: !0,
        space: !0
      };
      return vQ = class {
        constructor(mm) {
          this.input = mm, this.root = new Xm, this.current = this.root, this.spaces = "", this.semicolon = !1, this.createTokenizer(), this.root.source = {
            input: mm,
            start: {
              column: 1,
              line: 1,
              offset: 0
            }
          }
        }
        atrule(mm) {
          let xm, Qm, Xm, Om = new am;
          Om.name = mm[1].slice(1), "" === Om.name && this.unnamedAtrule(Om, mm), this.init(Om, mm[2]);
          let nm = !1,
            gm = !1,
            Ym = [],
            cm = [];
          for (; !this.tokenizer.endOfFile();) {
            if (xm = (mm = this.tokenizer.nextToken())[0], "(" === xm || "[" === xm ? cm.push("(" === xm ? ")" : "]") : "{" === xm && cm.length > 0 ? cm.push("}") : xm === cm[cm.length - 1] && cm.pop(), 0 === cm.length) {
              if (";" === xm) {
                Om.source.end = this.gJ(mm[2]), Om.source.end.offset++, this.semicolon = !0;
                break
              }
              if ("{" === xm) {
                gm = !0;
                break
              }
              if ("}" === xm) {
                if (Ym.length > 0) {
                  for (Xm = Ym.length - 1, Qm = Ym[Xm]; Qm && "space" === Qm[0];) Qm = Ym[--Xm];
                  Qm && (Om.source.end = this.gJ(Qm[3] || Qm[2]), Om.source.end.offset++)
                }
                this.end(mm);
                break
              }
              Ym.push(mm)
            } else Ym.push(mm);
            if (this.tokenizer.endOfFile()) {
              nm = !0;
              break
            }
          }
          Om.raws.between = this.spacesAndCommentsFromEnd(Ym), Ym.length ? (Om.raws.afterName = this.spacesAndCommentsFromStart(Ym), this.raw(Om, "params", Ym), nm && (mm = Ym[Ym.length - 1], Om.source.end = this.gJ(mm[3] || mm[2]), Om.source.end.offset++, this.spaces = Om.raws.between, Om.raws.between = "")) : (Om.raws.afterName = "", Om.params = ""), gm && (Om.nodes = [], this.current = Om)
        }
        checkMissedSemicolon(mm) {
          let xm = this.colon(mm);
          if (!1 === xm) return;
          let Qm, am = 0;
          for (let Xm = xm - 1; Xm >= 0 && (Qm = mm[Xm], "space" === Qm[0] || (am += 1, 2 !== am)); Xm--);
          throw this.input.error("Missed semicolon", "word" === Qm[0] ? Qm[3] + 1 : Qm[2])
        }
        colon(mm) {
          let xm, Qm, am, Xm = 0;
          for (let [Om, nm] of mm.entries()) {
            if (xm = nm, Qm = xm[0], "(" === Qm && (Xm += 1), ")" === Qm && (Xm -= 1), 0 === Xm && ":" === Qm) {
              if (am) {
                if ("word" === am[0] && "progid" === am[1]) continue;
                return Om
              }
              this.doubleColon(xm)
            }
            am = xm
          }
          return !1
        }
        comment(mm) {
          let xm = new Qm;
          this.init(xm, mm[2]), xm.source.end = this.gJ(mm[3] || mm[2]), xm.source.end.offset++;
          let am = mm[1].slice(2, -2);
          if (/^\s*$/.test(am)) xm.text = "", xm.raws.left = am, xm.raws.right = "";
          else {
            let mm = am.match(/^(\s*)([^]*\S)(\s*)$/);
            xm.text = mm[2], xm.raws.left = mm[1], xm.raws.right = mm[3]
          }
        }
        createTokenizer() {
          this.tokenizer = xm(this.input)
        }
        decl(xm, Qm) {
          let am = new mm;
          this.init(am, xm[0][2]);
          let Xm, Om = xm[xm.length - 1];
          for (";" === Om[0] && (this.semicolon = !0, xm.pop()), am.source.end = this.gJ(Om[3] || Om[2] || function(mm) {
              for (let xm = mm.length - 1; xm >= 0; xm--) {
                let Qm = mm[xm],
                  am = Qm[3] || Qm[2];
                if (am) return am
              }
            }(xm)), am.source.end.offset++;
            "word" !== xm[0][0];) 1 === xm.length && this.unknownWord(xm), am.raws.before += xm.shift()[1];
          for (am.source.start = this.gJ(xm[0][2]), am.prop = ""; xm.length;) {
            let mm = xm[0][0];
            if (":" === mm || "space" === mm || "comment" === mm) break;
            am.prop += xm.shift()[1]
          }
          for (am.raws.between = ""; xm.length;) {
            if (Xm = xm.shift(), ":" === Xm[0]) {
              am.raws.between += Xm[1];
              break
            }
            "word" === Xm[0] && /\w/.test(Xm[1]) && this.unknownWord([Xm]), am.raws.between += Xm[1]
          }
          "_" !== am.prop[0] && "*" !== am.prop[0] || (am.raws.before += am.prop[0], am.prop = am.prop.slice(1));
          let nm, gm = [];
          for (; xm.length && (nm = xm[0][0], "space" === nm || "comment" === nm);) gm.push(xm.shift());
          this.precheckMissedSemicolon(xm);
          for (let mm = xm.length - 1; mm >= 0; mm--) {
            if (Xm = xm[mm], "!important" === Xm[1].toLowerCase()) {
              am.important = !0;
              let Qm = this.stringFrom(xm, mm);
              Qm = this.spacesFromEnd(xm) + Qm, " !important" !== Qm && (am.raws.important = Qm);
              break
            }
            if ("important" === Xm[1].toLowerCase()) {
              let Qm = xm.slice(0),
                Xm = "";
              for (let xm = mm; xm > 0; xm--) {
                let mm = Qm[xm][0];
                if (0 === Xm.trim().indexOf("!") && "space" !== mm) break;
                Xm = Qm.pop()[1] + Xm
              }
              0 === Xm.trim().indexOf("!") && (am.important = !0, am.raws.important = Xm, xm = Qm)
            }
            if ("space" !== Xm[0] && "comment" !== Xm[0]) break
          }
          xm.some((mm => "space" !== mm[0] && "comment" !== mm[0])) && (am.raws.between += gm.map((mm => mm[1])).join(""), gm = []), this.raw(am, "value", gm.concat(xm), Qm), am.value.includes(":") && !Qm && this.checkMissedSemicolon(xm)
        }
        doubleColon(mm) {
          throw this.input.error("Double colon", {
            offset: mm[2]
          }, {
            offset: mm[2] + mm[1].length
          })
        }
        emptyRule(mm) {
          let xm = new Om;
          this.init(xm, mm[2]), xm.selector = "", xm.raws.between = "", this.current = xm
        }
        end(mm) {
          this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.semicolon = !1, this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.spaces = "", this.current.parent ? (this.current.source.end = this.gJ(mm[2]), this.current.source.end.offset++, this.current = this.current.parent) : this.unexpectedClose(mm)
        }
        endFile() {
          this.current.parent && this.unclosedBlock(), this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.root.source.end = this.gJ(this.tokenizer.position())
        }
        freeSemicolon(mm) {
          if (this.spaces += mm[1], this.current.nodes) {
            let mm = this.current.nodes[this.current.nodes.length - 1];
            mm && "rule" === mm.type && !mm.raws.ownSemicolon && (mm.raws.ownSemicolon = this.spaces, this.spaces = "")
          }
        }
        gJ(mm) {
          let xm = this.input.fromOffset(mm);
          return {
            column: xm.col,
            line: xm.line,
            offset: mm
          }
        }
        init(mm, xm) {
          this.current.push(mm), mm.source = {
            input: this.input,
            start: this.gJ(xm)
          }, mm.raws.before = this.spaces, this.spaces = "", "comment" !== mm.type && (this.semicolon = !1)
        }
        other(mm) {
          let xm = !1,
            Qm = null,
            am = !1,
            Xm = null,
            Om = [],
            nm = mm[1].startsWith("--"),
            gm = [],
            Ym = mm;
          for (; Ym;) {
            if (Qm = Ym[0], gm.push(Ym), "(" === Qm || "[" === Qm) Xm || (Xm = Ym), Om.push("(" === Qm ? ")" : "]");
            else if (nm && am && "{" === Qm) Xm || (Xm = Ym), Om.push("}");
            else if (0 === Om.length) {
              if (";" === Qm) {
                if (am) return void this.decl(gm, nm);
                break
              }
              if ("{" === Qm) return void this.rule(gm);
              if ("}" === Qm) {
                this.tokenizer.back(gm.pop()), xm = !0;
                break
              }
              ":" === Qm && (am = !0)
            } else Qm === Om[Om.length - 1] && (Om.pop(), 0 === Om.length && (Xm = null));
            Ym = this.tokenizer.nextToken()
          }
          if (this.tokenizer.endOfFile() && (xm = !0), Om.length > 0 && this.unclosedBracket(Xm), xm && am) {
            if (!nm)
              for (; gm.length && (Ym = gm[gm.length - 1][0], "space" === Ym || "comment" === Ym);) this.tokenizer.back(gm.pop());
            this.decl(gm, nm)
          } else this.unknownWord(gm)
        }
        parse() {
          let mm;
          for (; !this.tokenizer.endOfFile();) switch (mm = this.tokenizer.nextToken(), mm[0]) {
            case "space":
              this.spaces += mm[1];
              break;
            case ";":
              this.freeSemicolon(mm);
              break;
            case "}":
              this.end(mm);
              break;
            case "comment":
              this.comment(mm);
              break;
            case "at-word":
              this.atrule(mm);
              break;
            case "{":
              this.emptyRule(mm);
              break;
            default:
              this.other(mm)
          }
          this.endFile()
        }
        precheckMissedSemicolon() {}
        raw(mm, xm, Qm, am) {
          let Xm, Om, gm, Ym, cm = Qm.length,
            Km = "",
            ym = !0;
          for (let em = 0; em < cm; em += 1) Xm = Qm[em], Om = Xm[0], "space" !== Om || em !== cm - 1 || am ? "comment" === Om ? (Ym = Qm[em - 1] ? Qm[em - 1][0] : "empty", gm = Qm[em + 1] ? Qm[em + 1][0] : "empty", nm[Ym] || nm[gm] || "," === Km.slice(-1) ? ym = !1 : Km += Xm[1]) : Km += Xm[1] : ym = !1;
          if (!ym) {
            let am = Qm.reduce(((mm, xm) => mm + xm[1]), "");
            mm.raws[xm] = {
              raw: am,
              value: Km
            }
          }
          mm[xm] = Km
        }
        rule(mm) {
          mm.pop();
          let xm = new Om;
          this.init(xm, mm[0][2]), xm.raws.between = this.spacesAndCommentsFromEnd(mm), this.raw(xm, "selector", mm), this.current = xm
        }
        spacesAndCommentsFromEnd(mm) {
          let xm, Qm = "";
          for (; mm.length && (xm = mm[mm.length - 1][0], "space" === xm || "comment" === xm);) Qm = mm.pop()[1] + Qm;
          return Qm
        }
        spacesAndCommentsFromStart(mm) {
          let xm, Qm = "";
          for (; mm.length && (xm = mm[0][0], "space" === xm || "comment" === xm);) Qm += mm.shift()[1];
          return Qm
        }
        spacesFromEnd(mm) {
          let xm, Qm = "";
          for (; mm.length && (xm = mm[mm.length - 1][0], "space" === xm);) Qm = mm.pop()[1] + Qm;
          return Qm
        }
        stringFrom(mm, xm) {
          let Qm = "";
          for (let am = xm; am < mm.length; am++) Qm += mm[am][1];
          return mm.splice(xm, mm.length - xm), Qm
        }
        unclosedBlock() {
          let mm = this.current.source.start;
          throw this.input.error("Unclosed block", mm.line, mm.column)
        }
        unclosedBracket(mm) {
          throw this.input.error("Unclosed bracket", {
            offset: mm[2]
          }, {
            offset: mm[2] + 1
          })
        }
        unexpectedClose(mm) {
          throw this.input.error("Unexpected }", {
            offset: mm[2]
          }, {
            offset: mm[2] + 1
          })
        }
        unknownWord(mm) {
          throw this.input.error("Unknown word", {
            offset: mm[0][2]
          }, {
            offset: mm[0][2] + mm[0][1].length
          })
        }
        unnamedAtrule(mm, xm) {
          throw this.input.error("At-rule without name", {
            offset: xm[2]
          }, {
            offset: xm[2] + xm[1].length
          })
        }
      }
    }

    function WQ() {
      if (yQ) return KQ;
      yQ = 1;
      let mm = UQ(),
        xm = iQ(),
        Qm = GQ();

      function am(mm, am) {
        let Xm = new Qm(mm, am),
          Om = new xm(Xm);
        try {
          Om.parse()
        } catch (nm) {
          throw nm
        }
        return Om.root
      }
      return KQ = am, am.default = am, mm.registerParse(am), KQ
    }

    function jQ() {
      if (FQ) return eQ;
      FQ = 1;
      let {
        isClean: mm,
        my: xm
      } = kQ(), Qm = fQ(), am = SQ(), Xm = UQ(), Om = NQ(), nm = (wQ(), EQ()), gm = WQ(), Ym = pQ();
      const cm = {
          atrule: "AtRule",
          comment: "Comment",
          decl: "Declaration",
          document: "Document",
          root: "Root",
          rule: "Rule"
        },
        Km = {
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
        ym = {
          Once: !0,
          postcssPlugin: !0,
          prepare: !0
        };

      function em(mm) {
        return "object" === typeof mm && "function" === typeof mm.then
      }

      function Fm(mm) {
        let xm = !1,
          Qm = cm[mm.type];
        return "decl" === mm.type ? xm = mm.prop.toLowerCase() : "atrule" === mm.type && (xm = mm.name.toLowerCase()), xm && mm.append ? [Qm, Qm + "-" + xm, 0, Qm + "Exit", Qm + "Exit-" + xm] : xm ? [Qm, Qm + "-" + xm, Qm + "Exit", Qm + "Exit-" + xm] : mm.append ? [Qm, 0, Qm + "Exit"] : [Qm, Qm + "Exit"]
      }

      function bm(mm) {
        let xm;
        return xm = "document" === mm.type ? ["Document", 0, "DocumentExit"] : "root" === mm.type ? ["Root", 0, "RootExit"] : Fm(mm), {
          eventIndex: 0,
          events: xm,
          iterator: 0,
          node: mm,
          visitorIndex: 0,
          visitors: []
        }
      }

      function Vm(xm) {
        return xm[mm] = !1, xm.nodes && xm.nodes.forEach((mm => Vm(mm))), xm
      }
      let Dm = {};
      class um {
        constructor(mm, Qm, am) {
          let Om;
          if (this.stringified = !1, this.processed = !1, "object" !== typeof Qm || null === Qm || "root" !== Qm.type && "document" !== Qm.type)
            if (Qm instanceof um || Qm instanceof nm) Om = Vm(Qm.root), Qm.map && ("undefined" === typeof am.map && (am.map = {}), am.map.inline || (am.map.inline = !1), am.map.prev = Qm.map);
            else {
              let mm = gm;
              am.syntax && (mm = am.syntax.parse), am.parser && (mm = am.parser), mm.parse && (mm = mm.parse);
              try {
                Om = mm(Qm, am)
              } catch (Ym) {
                this.processed = !0, this.error = Ym
              }
              Om && !Om[xm] && Xm.rebuild(Om)
            }
          else Om = Vm(Qm);
          this.result = new nm(mm, Om, am), this.helpers = {
            ...Dm,
            postcss: Dm,
            result: this.result
          }, this.plugins = this.processor.plugins.map((mm => "object" === typeof mm && mm.prepare ? {
            ...mm,
            ...mm.prepare(this.result)
          } : mm))
        }
        async () {
          return this.error ? Promise.reject(this.error) : this.processed ? Promise.resolve(this.result) : (this.processing || (this.processing = this.runAsync()), this.processing)
        } catch (mm) {
          return this.async().catch(mm)
        } finally(mm) {
          return this.async().then(mm, mm)
        }
        getAsyncError() {
          throw new Error("Use process(css).then(cb) to work with async plugins")
        }
        handleError(mm, xm) {
          let Qm = this.result.lastPlugin;
          try {
            xm && xm.addToError(mm), this.error = mm, "CssSyntaxError" !== mm.name || mm.plugin ? Qm.postcssVersion : (mm.plugin = Qm.postcssPlugin, mm.setMessage())
          } catch (am) {
            console && console.error && console.error(am)
          }
          return mm
        }
        prepareVisitors() {
          this.listeners = {};
          let mm = (mm, xm, Qm) => {
            this.listeners[xm] || (this.listeners[xm] = []), this.listeners[xm].push([mm, Qm])
          };
          for (let xm of this.plugins)
            if ("object" === typeof xm)
              for (let Qm in xm) {
                if (!Km[Qm] && /^[A-Z]/.test(Qm)) throw new Error(`Unknown event ${Qm} in ${xm.postcssPlugin}. Try to update PostCSS (${this.processor.version} now).`);
                if (!ym[Qm])
                  if ("object" === typeof xm[Qm])
                    for (let am in xm[Qm]) mm(xm, "*" === am ? Qm : Qm + "-" + am.toLowerCase(), xm[Qm][am]);
                  else "function" === typeof xm[Qm] && mm(xm, Qm, xm[Qm])
              }
          this.hasListener = Object.keys(this.listeners).length > 0
        }
        async runAsync() {
          this.plugin = 0;
          for (let mm = 0; mm < this.plugins.length; mm++) {
            let Qm = this.plugins[mm],
              am = this.runOnRoot(Qm);
            if (em(am)) try {
              await am
            } catch (xm) {
              throw this.handleError(xm)
            }
          }
          if (this.prepareVisitors(), this.hasListener) {
            let xm = this.result.root;
            for (; !xm[mm];) {
              xm[mm] = !0;
              let am = [bm(xm)];
              for (; am.length > 0;) {
                let mm = this.visitTick(am);
                if (em(mm)) try {
                  await mm
                } catch (Qm) {
                  let mm = am[am.length - 1].node;
                  throw this.handleError(Qm, mm)
                }
              }
            }
            if (this.listeners.OnceExit)
              for (let [mm, am] of this.listeners.OnceExit) {
                this.result.lastPlugin = mm;
                try {
                  if ("document" === xm.type) {
                    let mm = xm.nodes.map((mm => am(mm, this.helpers)));
                    await Promise.all(mm)
                  } else await am(xm, this.helpers)
                } catch (Qm) {
                  throw this.handleError(Qm)
                }
              }
          }
          return this.processed = !0, this.stringify()
        }
        runOnRoot(mm) {
          this.result.lastPlugin = mm;
          try {
            if ("object" === typeof mm && mm.Once) {
              if ("document" === this.result.root.type) {
                let xm = this.result.root.nodes.map((xm => mm.Once(xm, this.helpers)));
                return em(xm[0]) ? Promise.all(xm) : xm
              }
              return mm.Once(this.result.root, this.helpers)
            }
            if ("function" === typeof mm) return mm(this.result.root, this.result)
          } catch (xm) {
            throw this.handleError(xm)
          }
        }
        stringify() {
          if (this.error) throw this.error;
          if (this.stringified) return this.result;
          this.stringified = !0, this.sync();
          let mm = this.result.opts,
            xm = am;
          mm.syntax && (xm = mm.syntax.stringify), mm.stringifier && (xm = mm.stringifier), xm.stringify && (xm = xm.stringify);
          let Xm = new Qm(xm, this.result.root, this.result.opts).generate();
          return this.result.css = Xm[0], this.result.map = Xm[1], this.result
        }
        sync() {
          if (this.error) throw this.error;
          if (this.processed) return this.result;
          if (this.processed = !0, this.processing) throw this.getAsyncError();
          for (let mm of this.plugins) {
            if (em(this.runOnRoot(mm))) throw this.getAsyncError()
          }
          if (this.prepareVisitors(), this.hasListener) {
            let xm = this.result.root;
            for (; !xm[mm];) xm[mm] = !0, this.walkSync(xm);
            if (this.listeners.OnceExit)
              if ("document" === xm.type)
                for (let mm of xm.nodes) this.visitSync(this.listeners.OnceExit, mm);
              else this.visitSync(this.listeners.OnceExit, xm)
          }
          return this.result
        }
        then(mm, xm) {
          return this.async().then(mm, xm)
        }
        toString() {
          return this.css
        }
        visitSync(mm, xm) {
          for (let [am, Xm] of mm) {
            let mm;
            this.result.lastPlugin = am;
            try {
              mm = Xm(xm, this.helpers)
            } catch (Qm) {
              throw this.handleError(Qm, xm.proxyOf)
            }
            if ("root" !== xm.type && "document" !== xm.type && !xm.parent) return !0;
            if (em(mm)) throw this.getAsyncError()
          }
        }
        visitTick(xm) {
          let Qm = xm[xm.length - 1],
            {
              node: am,
              visitors: Xm
            } = Qm;
          if ("root" !== am.type && "document" !== am.type && !am.parent) return void xm.pop();
          if (Xm.length > 0 && Qm.visitorIndex < Xm.length) {
            let [mm, xm] = Xm[Qm.visitorIndex];
            Qm.visitorIndex += 1, Qm.visitorIndex === Xm.length && (Qm.visitors = [], Qm.visitorIndex = 0), this.result.lastPlugin = mm;
            try {
              return xm(am.toProxy(), this.helpers)
            } catch (nm) {
              throw this.handleError(nm, am)
            }
          }
          if (0 !== Qm.iterator) {
            let Xm, Om = Qm.iterator;
            for (; Xm = am.nodes[am.indexes[Om]];)
              if (am.indexes[Om] += 1, !Xm[mm]) return Xm[mm] = !0, void xm.push(bm(Xm));
            Qm.iterator = 0, delete am.indexes[Om]
          }
          let Om = Qm.events;
          for (; Qm.eventIndex < Om.length;) {
            let xm = Om[Qm.eventIndex];
            if (Qm.eventIndex += 1, 0 === xm) return void(am.nodes && am.nodes.length && (am[mm] = !0, Qm.iterator = am.getIterator()));
            if (this.listeners[xm]) return void(Qm.visitors = this.listeners[xm])
          }
          xm.pop()
        }
        walkSync(xm) {
          xm[mm] = !0;
          let Qm = Fm(xm);
          for (let am of Qm)
            if (0 === am) xm.nodes && xm.each((xm => {
              xm[mm] || this.walkSync(xm)
            }));
            else {
              let mm = this.listeners[am];
              if (mm && this.visitSync(mm, xm.toProxy())) return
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
      return um.registerPostcss = mm => {
        Dm = mm
      }, eQ = um, um.default = um, Ym.registerLazyResult(um), Om.registerLazyResult(um), eQ
    }

    function qQ() {
      if (uQ) return DQ;
      uQ = 1;
      let mm = function() {
          if (VQ) return bQ;
          VQ = 1;
          let mm = fQ(),
            xm = SQ(),
            Qm = (wQ(), WQ());
          const am = EQ();
          class Xm {
            constructor(Qm, Xm, Om) {
              let nm;
              Xm = Xm.toString(), this.stringified = !1, this._processor = Qm, this._css = Xm, this._opts = Om, this._map = void 0;
              let gm = xm;
              this.result = new am(this._processor, nm, this._opts), this.result.css = Xm;
              let Ym = this;
              Object.defineProperty(this.result, "root", {
                get: () => Ym.root
              });
              let cm = new mm(gm, nm, this._opts, Xm);
              if (cm.isMap()) {
                let [mm, xm] = cm.generate();
                mm && (this.result.css = mm), xm && (this.result.map = xm)
              } else cm.clearAnnotation(), this.result.css = cm.css
            }
            async () {
              return this.error ? Promise.reject(this.error) : Promise.resolve(this.result)
            } catch (mm) {
              return this.async().catch(mm)
            } finally(mm) {
              return this.async().then(mm, mm)
            }
            sync() {
              if (this.error) throw this.error;
              return this.result
            }
            then(mm, xm) {
              return this.async().then(mm, xm)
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
              let mm, xm = Qm;
              try {
                mm = xm(this._css, this._opts)
              } catch (am) {
                this.error = am
              }
              if (this.error) throw this.error;
              return this._root = mm, mm
            }
            get[Symbol.toStringTag]() {
              return "NoWorkResult"
            }
          }
          return bQ = Xm, Xm.default = Xm, bQ
        }(),
        xm = jQ(),
        Qm = NQ(),
        am = pQ();
      class Xm {
        constructor() {
          let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
          this.version = "8.4.38", this.plugins = this.normalize(mm)
        }
        normalize(mm) {
          let xm = [];
          for (let Qm of mm)
            if (!0 === Qm.postcss ? Qm = Qm() : Qm.postcss && (Qm = Qm.postcss), "object" === typeof Qm && Array.isArray(Qm.plugins)) xm = xm.concat(Qm.plugins);
            else if ("object" === typeof Qm && Qm.postcssPlugin) xm.push(Qm);
          else if ("function" === typeof Qm) xm.push(Qm);
          else {
            if ("object" !== typeof Qm || !Qm.parse && !Qm.stringify) throw new Error(Qm + " is not a PostCSS plugin")
          }
          return xm
        }
        process(Qm) {
          let am = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          return this.plugins.length || am.parser || am.stringifier || am.syntax ? new xm(this, Qm, am) : new mm(this, Qm, am)
        }
        use(mm) {
          return this.plugins = this.plugins.concat(this.normalize([mm])), this
        }
      }
      return DQ = Xm, Xm.default = Xm, am.registerProcessor(Xm), Qm.registerProcessor(Xm), DQ
    }
    const zQ = ex(function() {
      if (AQ) return JQ;
      AQ = 1;
      let mm = Jx(),
        xm = rQ(),
        Qm = jQ(),
        am = UQ(),
        Xm = qQ(),
        Om = SQ(),
        nm = function() {
          if (tQ) return PQ;
          tQ = 1;
          let mm = rQ(),
            xm = sQ(),
            Qm = hQ(),
            am = BQ(),
            Xm = GQ(),
            Om = pQ(),
            nm = MQ();

          function gm(Ym, cm) {
            if (Array.isArray(Ym)) return Ym.map((mm => gm(mm)));
            let {
              inputs: Km,
              ...ym
            } = Ym;
            if (Km) {
              cm = [];
              for (let mm of Km) {
                let Qm = {
                  ...mm,
                  __proto__: Xm.prototype
                };
                Qm.map && (Qm.map = {
                  ...Qm.map,
                  __proto__: xm.prototype
                }), cm.push(Qm)
              }
            }
            if (ym.nodes && (ym.nodes = Ym.nodes.map((mm => gm(mm, cm)))), ym.source) {
              let {
                inputId: mm,
                ...xm
              } = ym.source;
              ym.source = xm, null != mm && (ym.source.input = cm[mm])
            }
            if ("root" === ym.type) return new Om(ym);
            if ("decl" === ym.type) return new mm(ym);
            if ("rule" === ym.type) return new nm(ym);
            if ("comment" === ym.type) return new Qm(ym);
            if ("atrule" === ym.type) return new am(ym);
            throw new Error("Unknown node type: " + Ym.type)
          }
          return PQ = gm, gm.default = gm, PQ
        }(),
        gm = NQ(),
        Ym = IQ(),
        cm = hQ(),
        Km = BQ(),
        ym = EQ(),
        em = GQ(),
        Fm = WQ(),
        bm = lQ(),
        Vm = MQ(),
        Dm = pQ(),
        um = TQ();

      function Pm() {
        for (var mm = arguments.length, xm = new Array(mm), Qm = 0; Qm < mm; Qm++) xm[Qm] = arguments[Qm];
        return 1 === xm.length && Array.isArray(xm[0]) && (xm = xm[0]), new Xm(xm)
      }
      return Pm.plugin = function(mm, xm) {
        let Qm, am = !1;

        function Om() {
          console && console.warn && !am && (am = !0, console.warn(mm + ": postcss.plugin was deprecated. Migration guide:\nhttps://evilmartians.com/chronicles/postcss-8-plugin-migration"), {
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
          }.LANG.startsWith("cn") && console.warn(mm + ": \u91cc\u9762 postcss.plugin \u88ab\u5f03\u7528. \u8fc1\u79fb\u6307\u5357:\nhttps://www.w3ctech.com/topic/2226"));
          let Qm = xm(...arguments);
          return Qm.postcssPlugin = mm, Qm.postcssVersion = (new Xm).version, Qm
        }
        return Object.defineProperty(Om, "postcss", {
          get: () => (Qm || (Qm = Om()), Qm)
        }), Om.process = function(mm, xm, Qm) {
          return Pm([Om(Qm)]).process(mm, xm)
        }, Om
      }, Pm.stringify = Om, Pm.parse = Fm, Pm.fromJSON = nm, Pm.list = bm, Pm.comment = mm => new cm(mm), Pm.atRule = mm => new Km(mm), Pm.decl = mm => new xm(mm), Pm.rule = mm => new Vm(mm), Pm.root = mm => new Dm(mm), Pm.document = mm => new gm(mm), Pm.CssSyntaxError = mm, Pm.Declaration = xm, Pm.Container = am, Pm.Processor = Xm, Pm.Document = gm, Pm.Comment = cm, Pm.Warning = Ym, Pm.AtRule = Km, Pm.Result = ym, Pm.Input = em, Pm.Rule = Vm, Pm.Root = Dm, Pm.Node = um, Qm.registerPostcss(Pm), JQ = Pm, Pm.default = Pm, JQ
    }());
    zQ.stringify, zQ.fromJSON, zQ.plugin, zQ.parse, zQ.list, zQ.document, zQ.comment, zQ.atRule, zQ.rule, zQ.decl, zQ.root, zQ.CssSyntaxError, zQ.Declaration, zQ.Container, zQ.Processor, zQ.Document, zQ.Comment, zQ.Warning, zQ.AtRule, zQ.Result, zQ.Input, zQ.Rule, zQ.Root, zQ.Node;
    const LQ = {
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

    function CQ(mm, xm) {
      const Qm = null == xm ? void 0 : xm.stylesWithHoverClass.get(mm);
      if (Qm) return Qm;
      let am = mm;
      try {
        am = zQ([Kx, yx]).process(mm).css
      } catch (Xm) {
        console.warn("Failed to adapt css for replay", Xm)
      }
      return null == xm || xm.stylesWithHoverClass.set(mm, am), am
    }

    function RQ() {
      return {
        stylesWithHoverClass: new Map
      }
    }
    const HQ = "rrweb-snapshot.createSandboxedIframe() requires root to be connected to a document before creating a sandboxed iframe.",
      ma = new WeakSet;

    function xa(mm) {
      if (mm.UNSAFE_allowUnprotectedRebuild) return;
      const xm = mm.doc.defaultView;
      if (xm && (!ma.has(mm.doc) || ! function(mm) {
          if (!mm || "IFRAME" !== mm.tagName) return !1;
          if (!("sandbox" in mm)) return !1;
          const xm = Array.from(mm.sandbox);
          return 1 === xm.length && "allow-same-origin" === xm[0]
        }(xm.frameElement))) throw new Error("rrweb-snapshot.rebuild() cannot rebuild into an unprotected browser document. Use rebuildIntoSandboxedIframe() or set UNSAFE_allowUnprotectedRebuild: true only when you accept the script-execution risk.")
    }

    function Qa(mm, xm, Qm, am) {
      const {
        doc: Xm,
        hackCss: Om,
        cache: nm
      } = am;
      mm.childNodes.length ? function(mm, xm, Qm, am) {
        const Xm = [];
        for (const Km of mm.childNodes) Km.type === Ym.Text && Xm.push(Km);
        const Om = xm.split("/* rr_split */");
        for (; Om.length > 1 && Om.length > Xm.length;) Om.splice(-2, 2, Om.slice(-2).join(""));
        let nm = "";
        Qm && (nm = CQ(Om.join(""), am));
        let gm = 0,
          cm = -1;
        for (let Ym = 0; Ym < Xm.length && Ym !== Om.length; Ym++) {
          const mm = Xm[Ym];
          let xm = Om[Ym];
          const am = Ym < Om.length - 1 ? Om[Ym + 1] : null;
          if (Qm && am) {
            let mm = gm,
              Qm = am.length;
            Qm = Math.min(Qm, 30);
            let Xm = !1;
            for (; Qm > 2; Qm--) {
              const xm = am.substring(0, Qm),
                Om = nm.substring(gm).indexOf(xm);
              if (Xm = -1 !== Om, Xm) {
                mm += Om;
                break
              }
            }
            Xm || (mm += xm.length), xm = nm.substring(gm, mm), gm = mm
          } else Qm && (xm = nm.substring(gm)); - 1 !== cm && (xm = xm.substring(cm)), am && (-1 !== cm || xm.endsWith("0p") && am.startsWith("x")) && (cm = am.indexOf("}"), -1 !== cm && (cm += 1, xm += am.substring(0, cm))), mm.textContent = xm
        }
      }(mm, Qm, Om, nm) : (Om && (Qm = CQ(Qm, nm)), xm.appendChild(Xm.createTextNode(Qm)))
    }

    function aa(mm, xm) {
      var Qm;
      const {
        doc: am,
        hackCss: Xm,
        cache: Om
      } = xm;
      switch (mm.type) {
        case Ym.Document:
          return am.implementation.createDocument(null, "", null);
        case Ym.DocumentType:
          return am.implementation.createDocumentType(mm.name || "html", mm.publicId, mm.systemId);
        case Ym.Element: {
          const Xm = function(mm) {
            let xm = LQ[mm.tagName] ? LQ[mm.tagName] : mm.tagName;
            return "link" === xm && mm.attributes._cssText && (xm = "style"), xm
          }(mm);
          let Om;
          mm.isSVG ? Om = am.createElementNS("http://www.w3.org/2000/svg", Xm) : (mm.isCustom && (null == (Qm = am.defaultView) ? void 0 : Qm.customElements) && !am.defaultView.customElements.get(mm.tagName) && am.defaultView.customElements.define(mm.tagName, class extends am.defaultView.HTMLElement {}), Om = am.createElement(Xm));
          const gm = {};
          for (const Qm in mm.attributes) {
            if (!Object.prototype.hasOwnProperty.call(mm.attributes, Qm)) continue;
            let Ym = mm.attributes[Qm];
            if (("option" !== Xm || "selected" !== Qm || !1 !== Ym) && null !== Ym)
              if (!0 === Ym && (Ym = ""), Qm.startsWith("rr_")) gm[Qm] = Ym;
              else {
                if ("string" !== typeof Ym);
                else {
                  if ("style" === Xm && "_cssText" === Qm) {
                    Qa(mm, Om, Ym, xm);
                    continue
                  }
                  if ("textarea" === Xm && "value" === Qm) {
                    Om.appendChild(am.createTextNode(Ym)), mm.childNodes = [];
                    continue
                  }
                }
                try {
                  if (mm.isSVG && "xlink:href" === Qm) Om.setAttributeNS("http://www.w3.org/1999/xlink", Qm, Ym.toString());
                  else if ("onload" === Qm || "onclick" === Qm || "onmouse" === Qm.substring(0, 7)) Om.setAttribute("_" + Qm, Ym.toString());
                  else {
                    if ("meta" === Xm && "Content-Security-Policy" === mm.attributes["http-equiv"] && "content" === Qm) {
                      Om.setAttribute("csp-content", Ym.toString());
                      continue
                    }
                    "link" === Xm && ("preload" === mm.attributes.rel && "script" === mm.attributes.as || "modulepreload" === mm.attributes.rel) || "link" === Xm && "prefetch" === mm.attributes.rel && "string" === typeof mm.attributes.href && "js" === fm(mm.attributes.href) || ("img" === Xm && mm.attributes.srcset && mm.attributes.rr_dataURL ? Om.setAttribute("rrweb-original-srcset", mm.attributes.srcset) : Om.setAttribute(Qm, Ym.toString()))
                  }
                } catch (nm) {}
              }
          }
          for (const xm in gm) {
            const Qm = gm[xm];
            if ("canvas" === Xm && "rr_dataURL" === xm) {
              const mm = am.createElement("img");
              mm.onload = () => {
                const xm = Om.getContext("2d");
                xm && xm.drawImage(mm, 0, 0, mm.width, mm.height)
              }, mm.src = Qm.toString(), Om.RRNodeType && (Om.rr_dataURL = Qm.toString())
            } else if ("img" === Xm && "rr_dataURL" === xm) {
              const xm = Om;
              xm.currentSrc.startsWith("data:") || (xm.setAttribute("rrweb-original-src", mm.attributes.src), xm.src = Qm.toString())
            }
            if ("rr_width" === xm) Om.style.setProperty("width", Qm.toString());
            else if ("rr_height" === xm) Om.style.setProperty("height", Qm.toString());
            else if ("rr_mediaCurrentTime" === xm && "number" === typeof Qm) Om.currentTime = Qm;
            else if ("rr_mediaState" === xm) switch (Qm) {
              case "played":
                Om.play().catch((mm => console.warn("media playback error", mm)));
                break;
              case "paused":
                Om.pause()
            } else "rr_mediaPlaybackRate" === xm && "number" === typeof Qm ? Om.playbackRate = Qm : "rr_mediaMuted" === xm && "boolean" === typeof Qm ? Om.muted = Qm : "rr_mediaLoop" === xm && "boolean" === typeof Qm ? Om.loop = Qm : "rr_mediaVolume" === xm && "number" === typeof Qm ? Om.volume = Qm : "rr_open_mode" === xm && Om.setAttribute("rr_open_mode", Qm)
          }
          if (mm.isShadowHost)
            if (Om.shadowRoot)
              for (; Om.shadowRoot.firstChild;) Om.shadowRoot.removeChild(Om.shadowRoot.firstChild);
            else Om.attachShadow({
              mode: "open"
            });
          return "input" !== Xm && "textarea" !== Xm || Om.setAttribute("autocomplete", "off"), Om
        }
        case Ym.Text:
          return mm.isStyle && Xm ? am.createTextNode(CQ(mm.textContent, Om)) : am.createTextNode(mm.textContent);
        case Ym.CDATA:
          return am.createCDATASection(mm.textContent);
        case Ym.Comment:
          return am.createComment(mm.textContent);
        default:
          return null
      }
    }

    function Xa(mm, xm) {
      const {
        doc: Qm,
        mirror: am,
        skipChild: Xm = !1,
        hackCss: Om = !0,
        afterAppend: nm,
        cache: gm
      } = xm;
      if (am.has(mm.id)) {
        const xm = am.getNode(mm.id),
          Qm = am.getMeta(xm);
        if (Km = mm, (cm = Qm) && Km && cm.type === Km.type && (cm.type === Ym.Document ? cm.compatMode === Km.compatMode : cm.type === Ym.DocumentType ? cm.name === Km.name && cm.publicId === Km.publicId && cm.systemId === Km.systemId : cm.type === Ym.Comment || cm.type === Ym.Text || cm.type === Ym.CDATA ? cm.textContent === Km.textContent : cm.type === Ym.Element && cm.tagName === Km.tagName && JSON.stringify(cm.attributes) === JSON.stringify(Km.attributes) && cm.isSVG === Km.isSVG && cm.needBlock === Km.needBlock)) return am.getNode(mm.id)
      }
      var cm, Km;
      let ym = aa(mm, {
        doc: Qm,
        hackCss: Om,
        cache: gm
      });
      if (!ym) return null;
      if (mm.rootId && am.getNode(mm.rootId) !== Qm && am.replace(mm.rootId, Qm), mm.type === Ym.Document && (Qm.close(), Qm.open(), "BackCompat" === mm.compatMode && mm.childNodes && mm.childNodes[0].type !== Ym.DocumentType && (mm.childNodes[0].type === Ym.Element && "xmlns" in mm.childNodes[0].attributes && "http://www.w3.org/1999/xhtml" === mm.childNodes[0].attributes.xmlns ? Qm.write('<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "">') : Qm.write('<!DOCTYPE html PUBLIC "-//W3C//DTD HTML 4.0 Transitional//EN" "">')), ym = Qm), am.add(ym, mm), (mm.type === Ym.Document || mm.type === Ym.Element) && !Xm)
        for (const em of mm.childNodes) {
          const xm = Xa(em, {
            doc: Qm,
            mirror: am,
            skipChild: !1,
            hackCss: Om,
            afterAppend: nm,
            cache: gm
          });
          if (xm) {
            if (em.isShadow && Jm(ym) && ym.shadowRoot) ym.shadowRoot.appendChild(xm);
            else if (mm.type === Ym.Document && em.type == Ym.Element) {
              const mm = xm;
              let Qm = null;
              mm.childNodes.forEach((mm => {
                "BODY" === mm.nodeName && (Qm = mm)
              })), Qm ? (mm.removeChild(Qm), ym.appendChild(xm), mm.appendChild(Qm)) : ym.appendChild(xm)
            } else ym.appendChild(xm);
            nm && nm(xm, em.id)
          } else console.warn("Failed to rebuild", em)
        }
      return ym
    }

    function Oa(mm, xm) {
      xa(xm);
      const {
        doc: Qm,
        onVisit: am,
        hackCss: Xm = !0,
        afterAppend: Om,
        cache: nm,
        mirror: gm = new Sm
      } = xm, cm = Xa(mm, {
        doc: Qm,
        mirror: gm,
        skipChild: !1,
        hackCss: Xm,
        afterAppend: Om,
        cache: nm
      });
      return function(mm, xm) {
        for (const am of mm.getIds()) mm.has(am) && (Qm = mm.getNode(am), xm(Qm));
        var Qm
      }(gm, (mm => {
        am && am(mm),
          function(mm, xm) {
            const Qm = xm.getMeta(mm);
            if ((null == Qm ? void 0 : Qm.type) !== Ym.Element) return;
            const am = mm;
            for (const Xm in Qm.attributes) {
              if (!Object.prototype.hasOwnProperty.call(Qm.attributes, Xm) || !Xm.startsWith("rr_")) continue;
              const mm = Qm.attributes[Xm];
              "rr_scrollLeft" === Xm && (am.scrollLeft = mm), "rr_scrollTop" === Xm && (am.scrollTop = mm)
            }
          }(mm, gm)
      })), cm
    }
    var na = Object.defineProperty,
      ga = (mm, xm, Qm) => ((mm, xm, Qm) => xm in mm ? na(mm, xm, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: Qm
      }) : mm[xm] = Qm)(mm, "symbol" !== typeof xm ? xm + "" : xm, Qm),
      Ya = Object.defineProperty,
      va = (mm, xm, Qm) => ((mm, xm, Qm) => xm in mm ? Ya(mm, xm, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: Qm
      }) : mm[xm] = Qm)(mm, "symbol" !== typeof xm ? xm + "" : xm, Qm);
    Date.now().toString();
    let ca = class {
      constructor() {
        va(this, "idNodeMap", new Map), va(this, "nodeMetaMap", new WeakMap)
      }
      getId(mm) {
        var xm;
        if (!mm) return -1;
        return (null == (xm = this.getMeta(mm)) ? void 0 : xm.id) ?? -1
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
        this.idNodeMap.delete(xm), mm.childNodes && mm.childNodes.forEach((mm => this.removeNodeFromMap(mm)))
      }
      has(mm) {
        return this.idNodeMap.has(mm)
      }
      hasNode(mm) {
        return this.nodeMetaMap.has(mm)
      }
      add(mm, xm) {
        const Qm = xm.id;
        this.idNodeMap.set(Qm, mm), this.nodeMetaMap.set(mm, xm)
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

    function Ka(mm) {
      return mm && mm.__esModule && Object.prototype.hasOwnProperty.call(mm, "default") ? mm.default : mm
    }

    function ya(mm) {
      if (mm.__esModule) return mm;
      var xm = mm.default;
      if ("function" == typeof xm) {
        var Qm = function mm() {
          return this instanceof mm ? Reflect.construct(xm, arguments, this.constructor) : xm.apply(this, arguments)
        };
        Qm.prototype = xm.prototype
      } else Qm = {};
      return Object.defineProperty(Qm, "__esModule", {
        value: !0
      }), Object.keys(mm).forEach((function(xm) {
        var am = Object.getOwnPropertyDescriptor(mm, xm);
        Object.defineProperty(Qm, xm, am.get ? am : {
          enumerable: !0,
          get: function() {
            return mm[xm]
          }
        })
      })), Qm
    }
    var ea, Fa = {
      exports: {}
    };

    function ba() {
      if (ea) return Fa.exports;
      ea = 1;
      var mm = String,
        xm = function() {
          return {
            isColorSupported: !1,
            reset: mm,
            bold: mm,
            dim: mm,
            italic: mm,
            underline: mm,
            inverse: mm,
            hidden: mm,
            strikethrough: mm,
            black: mm,
            red: mm,
            green: mm,
            yellow: mm,
            blue: mm,
            magenta: mm,
            cyan: mm,
            white: mm,
            gray: mm,
            bgBlack: mm,
            bgRed: mm,
            bgGreen: mm,
            bgYellow: mm,
            bgBlue: mm,
            bgMagenta: mm,
            bgCyan: mm,
            bgWhite: mm
          }
        };
      return Fa.exports = xm(), Fa.exports.createColors = xm, Fa.exports
    }
    const Va = ya(Object.freeze(Object.defineProperty({
      __proto__: null,
      default: {}
    }, Symbol.toStringTag, {
      value: "Module"
    })));
    var Da, ua;

    function Pa() {
      if (ua) return Da;
      ua = 1;
      let mm = ba(),
        xm = Va;
      class Qm extends Error {
        constructor(mm, xm, am, Xm, Om, nm) {
          super(mm), this.name = "CssSyntaxError", this.reason = mm, Om && (this.file = Om), Xm && (this.source = Xm), nm && (this.plugin = nm), "undefined" !== typeof xm && "undefined" !== typeof am && ("number" === typeof xm ? (this.line = xm, this.column = am) : (this.line = xm.line, this.column = xm.column, this.endLine = am.line, this.endColumn = am.column)), this.setMessage(), Error.captureStackTrace && Error.captureStackTrace(this, Qm)
        }
        setMessage() {
          this.message = this.plugin ? this.plugin + ": " : "", this.message += this.file ? this.file : "<css input>", "undefined" !== typeof this.line && (this.message += ":" + this.line + ":" + this.column), this.message += ": " + this.reason
        }
        showSourceCode(Qm) {
          if (!this.source) return "";
          let am = this.source;
          null == Qm && (Qm = mm.isColorSupported), xm && Qm && (am = xm(am));
          let Xm, Om, nm = am.split(/\r?\n/),
            gm = Math.max(this.line - 3, 0),
            Ym = Math.min(this.line + 2, nm.length),
            cm = String(Ym).length;
          if (Qm) {
            let {
              bold: xm,
              gray: Qm,
              red: am
            } = mm.createColors(!0);
            Xm = mm => xm(am(mm)), Om = mm => Qm(mm)
          } else Xm = Om = mm => mm;
          return nm.slice(gm, Ym).map(((mm, xm) => {
            let Qm = gm + 1 + xm,
              am = " " + (" " + Qm).slice(-cm) + " | ";
            if (Qm === this.line) {
              let xm = Om(am.replace(/\d/g, " ")) + mm.slice(0, this.column - 1).replace(/[^\t]/g, " ");
              return Xm(">") + Om(am) + mm + "\n " + xm + Xm("^")
            }
            return " " + Om(am) + mm
          })).join("\n")
        }
        toString() {
          let mm = this.showSourceCode();
          return mm && (mm = "\n\n" + mm + "\n"), this.name + ": " + this.message + mm
        }
      }
      return Da = Qm, Qm.default = Qm, Da
    }
    var ta, Ja, Aa, Za, ka, oa, Sa, Ta, ra, da, sa, Ga, fa, ha, Ua, Na, wa, Ia, Ea, Ba, pa, la, Ma, ia, Wa, ja, qa, za, La, Ca, Ra, Ha, mX, xX, QX, aX, XX, OX, nX, gX, YX, vX, cX, KX, yX, eX, FX, bX, VX, DX, uX, PX, tX, JX = {};

    function AX() {
      return ta || (ta = 1, JX.isClean = Symbol("isClean"), JX.my = Symbol("my")), JX
    }

    function ZX() {
      if (Aa) return Ja;
      Aa = 1;
      const mm = {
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
      class xm {
        constructor(mm) {
          this.builder = mm
        }
        atrule(mm, xm) {
          let Qm = "@" + mm.name,
            am = mm.params ? this.rawValue(mm, "params") : "";
          if ("undefined" !== typeof mm.raws.afterName ? Qm += mm.raws.afterName : am && (Qm += " "), mm.nodes) this.block(mm, Qm + am);
          else {
            let Xm = (mm.raws.between || "") + (xm ? ";" : "");
            this.builder(Qm + am + Xm, mm)
          }
        }
        beforeAfter(mm, xm) {
          let Qm;
          Qm = "decl" === mm.type ? this.raw(mm, null, "beforeDecl") : "comment" === mm.type ? this.raw(mm, null, "beforeComment") : "before" === xm ? this.raw(mm, null, "beforeRule") : this.raw(mm, null, "beforeClose");
          let am = mm.parent,
            Xm = 0;
          for (; am && "root" !== am.type;) Xm += 1, am = am.parent;
          if (Qm.includes("\n")) {
            let xm = this.raw(mm, null, "indent");
            if (xm.length)
              for (let mm = 0; mm < Xm; mm++) Qm += xm
          }
          return Qm
        }
        block(mm, xm) {
          let Qm, am = this.raw(mm, "between", "beforeOpen");
          this.builder(xm + am + "{", mm, "start"), mm.nodes && mm.nodes.length ? (this.body(mm), Qm = this.raw(mm, "after")) : Qm = this.raw(mm, "after", "emptyBody"), Qm && this.builder(Qm), this.builder("}", mm, "end")
        }
        body(mm) {
          let xm = mm.nodes.length - 1;
          for (; xm > 0 && "comment" === mm.nodes[xm].type;) xm -= 1;
          let Qm = this.raw(mm, "semicolon");
          for (let am = 0; am < mm.nodes.length; am++) {
            let Xm = mm.nodes[am],
              Om = this.raw(Xm, "before");
            Om && this.builder(Om), this.stringify(Xm, xm !== am || Qm)
          }
        }
        comment(mm) {
          let xm = this.raw(mm, "left", "commentLeft"),
            Qm = this.raw(mm, "right", "commentRight");
          this.builder("/*" + xm + mm.text + Qm + "*/", mm)
        }
        decl(mm, xm) {
          let Qm = this.raw(mm, "between", "colon"),
            am = mm.prop + Qm + this.rawValue(mm, "value");
          mm.important && (am += mm.raws.important || " !important"), xm && (am += ";"), this.builder(am, mm)
        }
        document(mm) {
          this.body(mm)
        }
        raw(xm, Qm, am) {
          let Xm;
          if (am || (am = Qm), Qm && (Xm = xm.raws[Qm], "undefined" !== typeof Xm)) return Xm;
          let Om = xm.parent;
          if ("before" === am) {
            if (!Om || "root" === Om.type && Om.first === xm) return "";
            if (Om && "document" === Om.type) return ""
          }
          if (!Om) return mm[am];
          let nm = xm.root();
          if (nm.rawCache || (nm.rawCache = {}), "undefined" !== typeof nm.rawCache[am]) return nm.rawCache[am];
          if ("before" === am || "after" === am) return this.beforeAfter(xm, am);
          {
            let mm = "raw" + ((gm = am)[0].toUpperCase() + gm.slice(1));
            this[mm] ? Xm = this[mm](nm, xm) : nm.walk((mm => {
              if (Xm = mm.raws[Qm], "undefined" !== typeof Xm) return !1
            }))
          }
          var gm;
          return "undefined" === typeof Xm && (Xm = mm[am]), nm.rawCache[am] = Xm, Xm
        }
        rawBeforeClose(mm) {
          let xm;
          return mm.walk((mm => {
            if (mm.nodes && mm.nodes.length > 0 && "undefined" !== typeof mm.raws.after) return xm = mm.raws.after, xm.includes("\n") && (xm = xm.replace(/[^\n]+$/, "")), !1
          })), xm && (xm = xm.replace(/\S/g, "")), xm
        }
        rawBeforeComment(mm, xm) {
          let Qm;
          return mm.walkComments((mm => {
            if ("undefined" !== typeof mm.raws.before) return Qm = mm.raws.before, Qm.includes("\n") && (Qm = Qm.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof Qm ? Qm = this.raw(xm, null, "beforeDecl") : Qm && (Qm = Qm.replace(/\S/g, "")), Qm
        }
        rawBeforeDecl(mm, xm) {
          let Qm;
          return mm.walkDecls((mm => {
            if ("undefined" !== typeof mm.raws.before) return Qm = mm.raws.before, Qm.includes("\n") && (Qm = Qm.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof Qm ? Qm = this.raw(xm, null, "beforeRule") : Qm && (Qm = Qm.replace(/\S/g, "")), Qm
        }
        rawBeforeOpen(mm) {
          let xm;
          return mm.walk((mm => {
            if ("decl" !== mm.type && (xm = mm.raws.between, "undefined" !== typeof xm)) return !1
          })), xm
        }
        rawBeforeRule(mm) {
          let xm;
          return mm.walk((Qm => {
            if (Qm.nodes && (Qm.parent !== mm || mm.first !== Qm) && "undefined" !== typeof Qm.raws.before) return xm = Qm.raws.before, xm.includes("\n") && (xm = xm.replace(/[^\n]+$/, "")), !1
          })), xm && (xm = xm.replace(/\S/g, "")), xm
        }
        rawColon(mm) {
          let xm;
          return mm.walkDecls((mm => {
            if ("undefined" !== typeof mm.raws.between) return xm = mm.raws.between.replace(/[^\s:]/g, ""), !1
          })), xm
        }
        rawEmptyBody(mm) {
          let xm;
          return mm.walk((mm => {
            if (mm.nodes && 0 === mm.nodes.length && (xm = mm.raws.after, "undefined" !== typeof xm)) return !1
          })), xm
        }
        rawIndent(mm) {
          if (mm.raws.indent) return mm.raws.indent;
          let xm;
          return mm.walk((Qm => {
            let am = Qm.parent;
            if (am && am !== mm && am.parent && am.parent === mm && "undefined" !== typeof Qm.raws.before) {
              let mm = Qm.raws.before.split("\n");
              return xm = mm[mm.length - 1], xm = xm.replace(/\S/g, ""), !1
            }
          })), xm
        }
        rawSemicolon(mm) {
          let xm;
          return mm.walk((mm => {
            if (mm.nodes && mm.nodes.length && "decl" === mm.last.type && (xm = mm.raws.semicolon, "undefined" !== typeof xm)) return !1
          })), xm
        }
        rawValue(mm, xm) {
          let Qm = mm[xm],
            am = mm.raws[xm];
          return am && am.value === Qm ? am.raw : Qm
        }
        root(mm) {
          this.body(mm), mm.raws.after && this.builder(mm.raws.after)
        }
        rule(mm) {
          this.block(mm, this.rawValue(mm, "selector")), mm.raws.ownSemicolon && this.builder(mm.raws.ownSemicolon, mm, "end")
        }
        stringify(mm, xm) {
          if (!this[mm.type]) throw new Error("Unknown AST node type " + mm.type + ". Maybe you need to change PostCSS stringifier.");
          this[mm.type](mm, xm)
        }
      }
      return Ja = xm, xm.default = xm, Ja
    }

    function kX() {
      if (ka) return Za;
      ka = 1;
      let mm = ZX();

      function xm(xm, Qm) {
        new mm(Qm).stringify(xm)
      }
      return Za = xm, xm.default = xm, Za
    }

    function oX() {
      if (Sa) return oa;
      Sa = 1;
      let {
        isClean: mm,
        my: xm
      } = AX(), Qm = Pa(), am = ZX(), Xm = kX();

      function Om(mm, xm) {
        let Qm = new mm.constructor;
        for (let am in mm) {
          if (!Object.prototype.hasOwnProperty.call(mm, am)) continue;
          if ("proxyCache" === am) continue;
          let Xm = mm[am],
            nm = typeof Xm;
          "parent" === am && "object" === nm ? xm && (Qm[am] = xm) : "source" === am ? Qm[am] = Xm : Array.isArray(Xm) ? Qm[am] = Xm.map((mm => Om(mm, Qm))) : ("object" === nm && null !== Xm && (Xm = Om(Xm)), Qm[am] = Xm)
        }
        return Qm
      }
      class nm {
        constructor() {
          let Qm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          this.raws = {}, this[mm] = !1, this[xm] = !0;
          for (let mm in Qm)
            if ("nodes" === mm) {
              this.nodes = [];
              for (let xm of Qm[mm]) "function" === typeof xm.clone ? this.append(xm.clone()) : this.append(xm)
            } else this[mm] = Qm[mm]
        }
        addToError(mm) {
          if (mm.postcssNode = this, mm.stack && this.source && /\n\s{4}at /.test(mm.stack)) {
            let xm = this.source;
            mm.stack = mm.stack.replace(/\n\s{4}at /, `$&${xm.input.from}:${xm.start.line}:${xm.start.column}$&`)
          }
          return mm
        }
        after(mm) {
          return this.parent.insertAfter(this, mm), this
        }
        assign() {
          let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          for (let xm in mm) this[xm] = mm[xm];
          return this
        }
        before(mm) {
          return this.parent.insertBefore(this, mm), this
        }
        cleanRaws(mm) {
          delete this.raws.before, delete this.raws.after, mm || delete this.raws.between
        }
        clone() {
          let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            xm = Om(this);
          for (let Qm in mm) xm[Qm] = mm[Qm];
          return xm
        }
        cloneAfter() {
          let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            xm = this.clone(mm);
          return this.parent.insertAfter(this, xm), xm
        }
        cloneBefore() {
          let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            xm = this.clone(mm);
          return this.parent.insertBefore(this, xm), xm
        }
        error(mm) {
          let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.source) {
            let {
              end: Qm,
              start: am
            } = this.rangeBy(xm);
            return this.source.input.error(mm, {
              column: am.column,
              line: am.line
            }, {
              column: Qm.column,
              line: Qm.line
            }, xm)
          }
          return new Qm(mm)
        }
        getProxyProcessor() {
          return {
            get: (mm, xm) => "proxyOf" === xm ? mm : "root" === xm ? () => mm.root().toProxy() : mm[xm],
            set: (mm, xm, Qm) => (mm[xm] === Qm || (mm[xm] = Qm, "prop" !== xm && "value" !== xm && "name" !== xm && "params" !== xm && "important" !== xm && "text" !== xm || mm.markDirty()), !0)
          }
        }
        markDirty() {
          if (this[mm]) {
            this[mm] = !1;
            let xm = this;
            for (; xm = xm.parent;) xm[mm] = !1
          }
        }
        next() {
          if (!this.parent) return;
          let mm = this.parent.index(this);
          return this.parent.nodes[mm + 1]
        }
        positionBy(mm, xm) {
          let Qm = this.source.start;
          if (mm.index) Qm = this.positionInside(mm.index, xm);
          else if (mm.word) {
            let am = (xm = this.toString()).indexOf(mm.word); - 1 !== am && (Qm = this.positionInside(am, xm))
          }
          return Qm
        }
        positionInside(mm, xm) {
          let Qm = xm || this.toString(),
            am = this.source.start.column,
            Xm = this.source.start.line;
          for (let Om = 0; Om < mm; Om++) "\n" === Qm[Om] ? (am = 1, Xm += 1) : am += 1;
          return {
            column: am,
            line: Xm
          }
        }
        prev() {
          if (!this.parent) return;
          let mm = this.parent.index(this);
          return this.parent.nodes[mm - 1]
        }
        rangeBy(mm) {
          let xm = {
              column: this.source.start.column,
              line: this.source.start.line
            },
            Qm = this.source.end ? {
              column: this.source.end.column + 1,
              line: this.source.end.line
            } : {
              column: xm.column + 1,
              line: xm.line
            };
          if (mm.word) {
            let am = this.toString(),
              Xm = am.indexOf(mm.word); - 1 !== Xm && (xm = this.positionInside(Xm, am), Qm = this.positionInside(Xm + mm.word.length, am))
          } else mm.start ? xm = {
            column: mm.start.column,
            line: mm.start.line
          } : mm.index && (xm = this.positionInside(mm.index)), mm.end ? Qm = {
            column: mm.end.column,
            line: mm.end.line
          } : "number" === typeof mm.endIndex ? Qm = this.positionInside(mm.endIndex) : mm.index && (Qm = this.positionInside(mm.index + 1));
          return (Qm.line < xm.line || Qm.line === xm.line && Qm.column <= xm.column) && (Qm = {
            column: xm.column + 1,
            line: xm.line
          }), {
            end: Qm,
            start: xm
          }
        }
        raw(mm, xm) {
          return (new am).raw(this, mm, xm)
        }
        remove() {
          return this.parent && this.parent.removeChild(this), this.parent = void 0, this
        }
        replaceWith() {
          if (this.parent) {
            let am = this,
              Xm = !1;
            for (var mm = arguments.length, xm = new Array(mm), Qm = 0; Qm < mm; Qm++) xm[Qm] = arguments[Qm];
            for (let mm of xm) mm === this ? Xm = !0 : Xm ? (this.parent.insertAfter(am, mm), am = mm) : this.parent.insertBefore(am, mm);
            Xm || this.remove()
          }
          return this
        }
        root() {
          let mm = this;
          for (; mm.parent && "document" !== mm.parent.type;) mm = mm.parent;
          return mm
        }
        toJSON(mm, xm) {
          let Qm = {},
            am = null == xm;
          xm = xm || new Map;
          let Xm = 0;
          for (let Om in this) {
            if (!Object.prototype.hasOwnProperty.call(this, Om)) continue;
            if ("parent" === Om || "proxyCache" === Om) continue;
            let mm = this[Om];
            if (Array.isArray(mm)) Qm[Om] = mm.map((mm => "object" === typeof mm && mm.toJSON ? mm.toJSON(null, xm) : mm));
            else if ("object" === typeof mm && mm.toJSON) Qm[Om] = mm.toJSON(null, xm);
            else if ("source" === Om) {
              let am = xm.get(mm.input);
              null == am && (am = Xm, xm.set(mm.input, Xm), Xm++), Qm[Om] = {
                end: mm.end,
                inputId: am,
                start: mm.start
              }
            } else Qm[Om] = mm
          }
          return am && (Qm.inputs = [...xm.keys()].map((mm => mm.toJSON()))), Qm
        }
        toProxy() {
          return this.proxyCache || (this.proxyCache = new Proxy(this, this.getProxyProcessor())), this.proxyCache
        }
        toString() {
          let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Xm;
          mm.stringify && (mm = mm.stringify);
          let xm = "";
          return mm(this, (mm => {
            xm += mm
          })), xm
        }
        warn(mm, xm, Qm) {
          let am = {
            node: this
          };
          for (let Xm in Qm) am[Xm] = Qm[Xm];
          return mm.warn(xm, am)
        }
        get proxyOf() {
          return this
        }
      }
      return oa = nm, nm.default = nm, oa
    }

    function SX() {
      if (ra) return Ta;
      ra = 1;
      let mm = oX();
      class xm extends mm {
        constructor(mm) {
          mm && "undefined" !== typeof mm.value && "string" !== typeof mm.value && (mm = {
            ...mm,
            value: String(mm.value)
          }), super(mm), this.type = "decl"
        }
        get variable() {
          return this.prop.startsWith("--") || "$" === this.prop[0]
        }
      }
      return Ta = xm, xm.default = xm, Ta
    }

    function TX() {
      if (sa) return da;
      sa = 1;
      return da = {
        nanoid: function() {
          let mm = "",
            xm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 21;
          for (; xm--;) mm += "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict" [64 * Math.random() | 0];
          return mm
        },
        customAlphabet: function(mm) {
          let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 21;
          return function() {
            let Qm = "",
              am = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : xm;
            for (; am--;) Qm += mm[Math.random() * mm.length | 0];
            return Qm
          }
        }
      }, da
    }

    function rX() {
      if (fa) return Ga;
      fa = 1;
      let {
        SourceMapConsumer: mm,
        SourceMapGenerator: xm
      } = Va, {
        existsSync: Qm,
        readFileSync: am
      } = Va, {
        dirname: Xm,
        join: Om
      } = Va;
      class nm {
        constructor(mm, xm) {
          if (!1 === xm.map) return;
          this.loadAnnotation(mm), this.inline = this.startWith(this.annotation, "data:");
          let Qm = xm.map ? xm.map.prev : void 0,
            am = this.loadMap(xm.from, Qm);
          !this.mapFile && xm.from && (this.mapFile = xm.from), this.mapFile && (this.root = Xm(this.mapFile)), am && (this.text = am)
        }
        consumer() {
          return this.consumerCache || (this.consumerCache = new mm(this.text)), this.consumerCache
        }
        decodeInline(mm) {
          if (/^data:application\/json;charset=utf-?8,/.test(mm) || /^data:application\/json,/.test(mm)) return decodeURIComponent(mm.substr(RegExp.lastMatch.length));
          if (/^data:application\/json;charset=utf-?8;base64,/.test(mm) || /^data:application\/json;base64,/.test(mm)) return xm = mm.substr(RegExp.lastMatch.length), Buffer ? Buffer.from(xm, "base64").toString() : window.atob(xm);
          var xm;
          let Qm = mm.match(/data:application\/json;([^,]+),/)[1];
          throw new Error("Unsupported source map encoding " + Qm)
        }
        getAnnotationURL(mm) {
          return mm.replace(/^\/\*\s*# sourceMappingURL=/, "").trim()
        }
        isMap(mm) {
          return "object" === typeof mm && ("string" === typeof mm.mappings || "string" === typeof mm._mappings || Array.isArray(mm.sections))
        }
        loadAnnotation(mm) {
          let xm = mm.match(/\/\*\s*# sourceMappingURL=/gm);
          if (!xm) return;
          let Qm = mm.lastIndexOf(xm.pop()),
            am = mm.indexOf("*/", Qm);
          Qm > -1 && am > -1 && (this.annotation = this.getAnnotationURL(mm.substring(Qm, am)))
        }
        loadFile(mm) {
          if (this.root = Xm(mm), Qm(mm)) return this.mapFile = mm, am(mm, "utf-8").toString().trim()
        }
        loadMap(Qm, am) {
          if (!1 === am) return !1;
          if (am) {
            if ("string" === typeof am) return am;
            if ("function" !== typeof am) {
              if (am instanceof mm) return xm.fromSourceMap(am).toString();
              if (am instanceof xm) return am.toString();
              if (this.isMap(am)) return JSON.stringify(am);
              throw new Error("Unsupported previous source map format: " + am.toString())
            } {
              let mm = am(Qm);
              if (mm) {
                let xm = this.loadFile(mm);
                if (!xm) throw new Error("Unable to load previous source map: " + mm.toString());
                return xm
              }
            }
          } else {
            if (this.inline) return this.decodeInline(this.annotation);
            if (this.annotation) {
              let mm = this.annotation;
              return Qm && (mm = Om(Xm(Qm), mm)), this.loadFile(mm)
            }
          }
        }
        startWith(mm, xm) {
          return !!mm && mm.substr(0, xm.length) === xm
        }
        withContent() {
          return !!(this.consumer().sourcesContent && this.consumer().sourcesContent.length > 0)
        }
      }
      return Ga = nm, nm.default = nm, Ga
    }

    function dX() {
      if (Ua) return ha;
      Ua = 1;
      let {
        SourceMapConsumer: mm,
        SourceMapGenerator: xm
      } = Va, {
        fileURLToPath: Qm,
        pathToFileURL: am
      } = Va, {
        isAbsolute: Xm,
        resolve: Om
      } = Va, {
        nanoid: nm
      } = TX(), gm = Va, Ym = Pa(), cm = rX(), Km = Symbol("fromOffsetCache"), ym = Boolean(mm && xm), em = Boolean(Om && Xm);
      class Fm {
        constructor(mm) {
          let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (null === mm || "undefined" === typeof mm || "object" === typeof mm && !mm.toString) throw new Error(`PostCSS received ${mm} instead of CSS string`);
          if (this.css = mm.toString(), "\ufeff" === this.css[0] || "\ufffe" === this.css[0] ? (this.hasBOM = !0, this.css = this.css.slice(1)) : this.hasBOM = !1, xm.from && (!em || /^\w+:\/\//.test(xm.from) || Xm(xm.from) ? this.file = xm.from : this.file = Om(xm.from)), em && ym) {
            let mm = new cm(this.css, xm);
            if (mm.text) {
              this.map = mm;
              let xm = mm.consumer().file;
              !this.file && xm && (this.file = this.mapResolve(xm))
            }
          }
          this.file || (this.id = "<input css " + nm(6) + ">"), this.map && (this.map.file = this.from)
        }
        error(mm, xm, Qm) {
          let Xm, Om, nm, gm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
          if (xm && "object" === typeof xm) {
            let mm = xm,
              am = Qm;
            if ("number" === typeof mm.offset) {
              let am = this.fromOffset(mm.offset);
              xm = am.line, Qm = am.col
            } else xm = mm.line, Qm = mm.column;
            if ("number" === typeof am.offset) {
              let mm = this.fromOffset(am.offset);
              Om = mm.line, nm = mm.col
            } else Om = am.line, nm = am.column
          } else if (!Qm) {
            let mm = this.fromOffset(xm);
            xm = mm.line, Qm = mm.col
          }
          let cm = this.origin(xm, Qm, Om, nm);
          return Xm = cm ? new Ym(mm, void 0 === cm.endLine ? cm.line : {
            column: cm.column,
            line: cm.line
          }, void 0 === cm.endLine ? cm.column : {
            column: cm.endColumn,
            line: cm.endLine
          }, cm.source, cm.file, gm.plugin) : new Ym(mm, void 0 === Om ? xm : {
            column: Qm,
            line: xm
          }, void 0 === Om ? Qm : {
            column: nm,
            line: Om
          }, this.css, this.file, gm.plugin), Xm.input = {
            column: Qm,
            endColumn: nm,
            endLine: Om,
            line: xm,
            source: this.css
          }, this.file && (am && (Xm.input.url = am(this.file).toString()), Xm.input.file = this.file), Xm
        }
        fromOffset(mm) {
          let xm, Qm;
          if (this[Km]) Qm = this[Km];
          else {
            let mm = this.css.split("\n");
            Qm = new Array(mm.length);
            let xm = 0;
            for (let am = 0, Xm = mm.length; am < Xm; am++) Qm[am] = xm, xm += mm[am].length + 1;
            this[Km] = Qm
          }
          xm = Qm[Qm.length - 1];
          let am = 0;
          if (mm >= xm) am = Qm.length - 1;
          else {
            let xm, Xm = Qm.length - 2;
            for (; am < Xm;)
              if (xm = am + (Xm - am >> 1), mm < Qm[xm]) Xm = xm - 1;
              else {
                if (!(mm >= Qm[xm + 1])) {
                  am = xm;
                  break
                }
                am = xm + 1
              }
          }
          return {
            col: mm - Qm[am] + 1,
            line: am + 1
          }
        }
        mapResolve(mm) {
          return /^\w+:\/\//.test(mm) ? mm : Om(this.map.consumer().sourceRoot || this.map.root || ".", mm)
        }
        origin(mm, xm, Om, nm) {
          if (!this.map) return !1;
          let gm, Ym, cm = this.map.consumer(),
            Km = cm.originalPositionFor({
              column: xm,
              line: mm
            });
          if (!Km.source) return !1;
          "number" === typeof Om && (gm = cm.originalPositionFor({
            column: nm,
            line: Om
          })), Ym = Xm(Km.source) ? am(Km.source) : new URL(Km.source, this.map.consumer().sourceRoot || am(this.map.mapFile));
          let ym = {
            column: Km.column,
            endColumn: gm && gm.column,
            endLine: gm && gm.line,
            line: Km.line,
            url: Ym.toString()
          };
          if ("file:" === Ym.protocol) {
            if (!Qm) throw new Error("file: protocol is not available in this PostCSS build");
            ym.file = Qm(Ym)
          }
          let em = cm.sourceContentFor(Km.source);
          return em && (ym.source = em), ym
        }
        toJSON() {
          let mm = {};
          for (let xm of ["hasBOM", "css", "file", "id"]) null != this[xm] && (mm[xm] = this[xm]);
          return this.map && (mm.map = {
            ...this.map
          }, mm.map.consumerCache && (mm.map.consumerCache = void 0)), mm
        }
        get from() {
          return this.file || this.id
        }
      }
      return ha = Fm, Fm.default = Fm, gm && gm.registerInput && gm.registerInput(Fm), ha
    }

    function sX() {
      if (wa) return Na;
      wa = 1;
      let {
        SourceMapConsumer: mm,
        SourceMapGenerator: xm
      } = Va, {
        dirname: Qm,
        relative: am,
        resolve: Xm,
        sep: Om
      } = Va, {
        pathToFileURL: nm
      } = Va, gm = dX(), Ym = Boolean(mm && xm), cm = Boolean(Qm && Xm && am && Om);
      return Na = class {
        constructor(mm, xm, Qm, am) {
          this.stringify = mm, this.mapOpts = Qm.map || {}, this.root = xm, this.opts = Qm, this.css = am, this.originalCSS = am, this.usesFileUrls = !this.mapOpts.from && this.mapOpts.absolute, this.memoizedFileURLs = new Map, this.memoizedPaths = new Map, this.memoizedURLs = new Map
        }
        addAnnotation() {
          let mm;
          mm = this.isInline() ? "data:application/json;base64," + this.toBase64(this.map.toString()) : "string" === typeof this.mapOpts.annotation ? this.mapOpts.annotation : "function" === typeof this.mapOpts.annotation ? this.mapOpts.annotation(this.opts.to, this.root) : this.outputFile() + ".map";
          let xm = "\n";
          this.css.includes("\r\n") && (xm = "\r\n"), this.css += xm + "/*# sourceMappingURL=" + mm + " */"
        }
        applyPrevMaps() {
          for (let xm of this.previous()) {
            let am, Xm = this.toUrl(this.path(xm.file)),
              Om = xm.root || Qm(xm.file);
            !1 === this.mapOpts.sourcesContent ? (am = new mm(xm.text), am.sourcesContent && (am.sourcesContent = null)) : am = xm.consumer(), this.map.applySourceMap(am, Xm, this.toUrl(this.path(Om)))
          }
        }
        clearAnnotation() {
          if (!1 !== this.mapOpts.annotation)
            if (this.root) {
              let mm;
              for (let xm = this.root.nodes.length - 1; xm >= 0; xm--) mm = this.root.nodes[xm], "comment" === mm.type && 0 === mm.text.indexOf("# sourceMappingURL=") && this.root.removeChild(xm)
            } else this.css && (this.css = this.css.replace(/\n*?\/\*#[\S\s]*?\*\/$/gm, ""))
        }
        generate() {
          if (this.clearAnnotation(), cm && Ym && this.isMap()) return this.generateMap();
          {
            let mm = "";
            return this.stringify(this.root, (xm => {
              mm += xm
            })), [mm]
          }
        }
        generateMap() {
          if (this.root) this.generateString();
          else if (1 === this.previous().length) {
            let mm = this.previous()[0].consumer();
            mm.file = this.outputFile(), this.map = xm.fromSourceMap(mm, {
              ignoreInvalidMapping: !0
            })
          } else this.map = new xm({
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
          this.css = "", this.map = new xm({
            file: this.outputFile(),
            ignoreInvalidMapping: !0
          });
          let mm, Qm, am = 1,
            Xm = 1,
            Om = "<no source>",
            nm = {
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
          this.stringify(this.root, ((xm, gm, Ym) => {
            if (this.css += xm, gm && "end" !== Ym && (nm.generated.line = am, nm.generated.column = Xm - 1, gm.source && gm.source.start ? (nm.source = this.sourcePath(gm), nm.original.line = gm.source.start.line, nm.original.column = gm.source.start.column - 1, this.map.addMapping(nm)) : (nm.source = Om, nm.original.line = 1, nm.original.column = 0, this.map.addMapping(nm))), mm = xm.match(/\n/g), mm ? (am += mm.length, Qm = xm.lastIndexOf("\n"), Xm = xm.length - Qm) : Xm += xm.length, gm && "start" !== Ym) {
              let mm = gm.parent || {
                raws: {}
              };
              ("decl" === gm.type || "atrule" === gm.type && !gm.nodes) && gm === mm.last && !mm.raws.semicolon || (gm.source && gm.source.end ? (nm.source = this.sourcePath(gm), nm.original.line = gm.source.end.line, nm.original.column = gm.source.end.column - 1, nm.generated.line = am, nm.generated.column = Xm - 2, this.map.addMapping(nm)) : (nm.source = Om, nm.original.line = 1, nm.original.column = 0, nm.generated.line = am, nm.generated.column = Xm - 1, this.map.addMapping(nm)))
            }
          }))
        }
        isAnnotation() {
          return !!this.isInline() || ("undefined" !== typeof this.mapOpts.annotation ? this.mapOpts.annotation : !this.previous().length || this.previous().some((mm => mm.annotation)))
        }
        isInline() {
          if ("undefined" !== typeof this.mapOpts.inline) return this.mapOpts.inline;
          let mm = this.mapOpts.annotation;
          return ("undefined" === typeof mm || !0 === mm) && (!this.previous().length || this.previous().some((mm => mm.inline)))
        }
        isMap() {
          return "undefined" !== typeof this.opts.map ? !!this.opts.map : this.previous().length > 0
        }
        isSourcesContent() {
          return "undefined" !== typeof this.mapOpts.sourcesContent ? this.mapOpts.sourcesContent : !this.previous().length || this.previous().some((mm => mm.withContent()))
        }
        outputFile() {
          return this.opts.to ? this.path(this.opts.to) : this.opts.from ? this.path(this.opts.from) : "to.css"
        }
        path(mm) {
          if (this.mapOpts.absolute) return mm;
          if (60 === mm.charCodeAt(0)) return mm;
          if (/^\w+:\/\//.test(mm)) return mm;
          let xm = this.memoizedPaths.get(mm);
          if (xm) return xm;
          let Om = this.opts.to ? Qm(this.opts.to) : ".";
          "string" === typeof this.mapOpts.annotation && (Om = Qm(Xm(Om, this.mapOpts.annotation)));
          let nm = am(Om, mm);
          return this.memoizedPaths.set(mm, nm), nm
        }
        previous() {
          if (!this.previousMaps)
            if (this.previousMaps = [], this.root) this.root.walk((mm => {
              if (mm.source && mm.source.input.map) {
                let xm = mm.source.input.map;
                this.previousMaps.includes(xm) || this.previousMaps.push(xm)
              }
            }));
            else {
              let mm = new gm(this.originalCSS, this.opts);
              mm.map && this.previousMaps.push(mm.map)
            } return this.previousMaps
        }
        setSourcesContent() {
          let mm = {};
          if (this.root) this.root.walk((xm => {
            if (xm.source) {
              let Qm = xm.source.input.from;
              if (Qm && !mm[Qm]) {
                mm[Qm] = !0;
                let am = this.usesFileUrls ? this.toFileUrl(Qm) : this.toUrl(this.path(Qm));
                this.map.setSourceContent(am, xm.source.input.css)
              }
            }
          }));
          else if (this.css) {
            let mm = this.opts.from ? this.toUrl(this.path(this.opts.from)) : "<no source>";
            this.map.setSourceContent(mm, this.css)
          }
        }
        sourcePath(mm) {
          return this.mapOpts.from ? this.toUrl(this.mapOpts.from) : this.usesFileUrls ? this.toFileUrl(mm.source.input.from) : this.toUrl(this.path(mm.source.input.from))
        }
        toBase64(mm) {
          return Buffer ? Buffer.from(mm).toString("base64") : window.btoa(unescape(encodeURIComponent(mm)))
        }
        toFileUrl(mm) {
          let xm = this.memoizedFileURLs.get(mm);
          if (xm) return xm;
          if (nm) {
            let xm = nm(mm).toString();
            return this.memoizedFileURLs.set(mm, xm), xm
          }
          throw new Error("`map.absolute` option is not available in this PostCSS build")
        }
        toUrl(mm) {
          let xm = this.memoizedURLs.get(mm);
          if (xm) return xm;
          "\\" === Om && (mm = mm.replace(/\\/g, "/"));
          let Qm = encodeURI(mm).replace(/[#?]/g, encodeURIComponent);
          return this.memoizedURLs.set(mm, Qm), Qm
        }
      }
    }

    function GX() {
      if (Ea) return Ia;
      Ea = 1;
      let mm = oX();
      class xm extends mm {
        constructor(mm) {
          super(mm), this.type = "comment"
        }
      }
      return Ia = xm, xm.default = xm, Ia
    }

    function fX() {
      if (pa) return Ba;
      pa = 1;
      let mm, xm, Qm, am, {
          isClean: Xm,
          my: Om
        } = AX(),
        nm = SX(),
        gm = GX(),
        Ym = oX();

      function cm(mm) {
        return mm.map((mm => (mm.nodes && (mm.nodes = cm(mm.nodes)), delete mm.source, mm)))
      }

      function Km(mm) {
        if (mm[Xm] = !1, mm.proxyOf.nodes)
          for (let xm of mm.proxyOf.nodes) Km(xm)
      }
      class ym extends Ym {
        append() {
          for (var mm = arguments.length, xm = new Array(mm), Qm = 0; Qm < mm; Qm++) xm[Qm] = arguments[Qm];
          for (let am of xm) {
            let mm = this.normalize(am, this.last);
            for (let xm of mm) this.proxyOf.nodes.push(xm)
          }
          return this.markDirty(), this
        }
        cleanRaws(mm) {
          if (super.cleanRaws(mm), this.nodes)
            for (let xm of this.nodes) xm.cleanRaws(mm)
        }
        each(mm) {
          if (!this.proxyOf.nodes) return;
          let xm, Qm, am = this.getIterator();
          for (; this.indexes[am] < this.proxyOf.nodes.length && (xm = this.indexes[am], Qm = mm(this.proxyOf.nodes[xm], xm), !1 !== Qm);) this.indexes[am] += 1;
          return delete this.indexes[am], Qm
        }
        every(mm) {
          return this.nodes.every(mm)
        }
        getIterator() {
          this.lastEach || (this.lastEach = 0), this.indexes || (this.indexes = {}), this.lastEach += 1;
          let mm = this.lastEach;
          return this.indexes[mm] = 0, mm
        }
        getProxyProcessor() {
          return {
            get: (mm, xm) => "proxyOf" === xm ? mm : mm[xm] ? "each" === xm || "string" === typeof xm && xm.startsWith("walk") ? function() {
              for (var Qm = arguments.length, am = new Array(Qm), Xm = 0; Xm < Qm; Xm++) am[Xm] = arguments[Xm];
              return mm[xm](...am.map((mm => "function" === typeof mm ? (xm, Qm) => mm(xm.toProxy(), Qm) : mm)))
            } : "every" === xm || "some" === xm ? Qm => mm[xm]((function(mm) {
              for (var xm = arguments.length, am = new Array(xm > 1 ? xm - 1 : 0), Xm = 1; Xm < xm; Xm++) am[Xm - 1] = arguments[Xm];
              return Qm(mm.toProxy(), ...am)
            })) : "root" === xm ? () => mm.root().toProxy() : "nodes" === xm ? mm.nodes.map((mm => mm.toProxy())) : "first" === xm || "last" === xm ? mm[xm].toProxy() : mm[xm] : mm[xm],
            set: (mm, xm, Qm) => (mm[xm] === Qm || (mm[xm] = Qm, "name" !== xm && "params" !== xm && "selector" !== xm || mm.markDirty()), !0)
          }
        }
        index(mm) {
          return "number" === typeof mm ? mm : (mm.proxyOf && (mm = mm.proxyOf), this.proxyOf.nodes.indexOf(mm))
        }
        insertAfter(mm, xm) {
          let Qm, am = this.index(mm),
            Xm = this.normalize(xm, this.proxyOf.nodes[am]).reverse();
          am = this.index(mm);
          for (let Om of Xm) this.proxyOf.nodes.splice(am + 1, 0, Om);
          for (let Om in this.indexes) Qm = this.indexes[Om], am < Qm && (this.indexes[Om] = Qm + Xm.length);
          return this.markDirty(), this
        }
        insertBefore(mm, xm) {
          let Qm, am = this.index(mm),
            Xm = 0 === am && "prepend",
            Om = this.normalize(xm, this.proxyOf.nodes[am], Xm).reverse();
          am = this.index(mm);
          for (let nm of Om) this.proxyOf.nodes.splice(am, 0, nm);
          for (let nm in this.indexes) Qm = this.indexes[nm], am <= Qm && (this.indexes[nm] = Qm + Om.length);
          return this.markDirty(), this
        }
        normalize(am, Ym) {
          if ("string" === typeof am) am = cm(mm(am).nodes);
          else if ("undefined" === typeof am) am = [];
          else if (Array.isArray(am)) {
            am = am.slice(0);
            for (let mm of am) mm.parent && mm.parent.removeChild(mm, "ignore")
          } else if ("root" === am.type && "document" !== this.type) {
            am = am.nodes.slice(0);
            for (let mm of am) mm.parent && mm.parent.removeChild(mm, "ignore")
          } else if (am.type) am = [am];
          else if (am.prop) {
            if ("undefined" === typeof am.value) throw new Error("Value field is missed in node creation");
            "string" !== typeof am.value && (am.value = String(am.value)), am = [new nm(am)]
          } else if (am.selector) am = [new xm(am)];
          else if (am.name) am = [new Qm(am)];
          else {
            if (!am.text) throw new Error("Unknown node type in node creation");
            am = [new gm(am)]
          }
          return am.map((mm => (mm[Om] || ym.rebuild(mm), (mm = mm.proxyOf).parent && mm.parent.removeChild(mm), mm[Xm] && Km(mm), "undefined" === typeof mm.raws.before && Ym && "undefined" !== typeof Ym.raws.before && (mm.raws.before = Ym.raws.before.replace(/\S/g, "")), mm.parent = this.proxyOf, mm)))
        }
        prepend() {
          for (var mm = arguments.length, xm = new Array(mm), Qm = 0; Qm < mm; Qm++) xm[Qm] = arguments[Qm];
          xm = xm.reverse();
          for (let am of xm) {
            let mm = this.normalize(am, this.first, "prepend").reverse();
            for (let xm of mm) this.proxyOf.nodes.unshift(xm);
            for (let xm in this.indexes) this.indexes[xm] = this.indexes[xm] + mm.length
          }
          return this.markDirty(), this
        }
        push(mm) {
          return mm.parent = this, this.proxyOf.nodes.push(mm), this
        }
        removeAll() {
          for (let mm of this.proxyOf.nodes) mm.parent = void 0;
          return this.proxyOf.nodes = [], this.markDirty(), this
        }
        removeChild(mm) {
          let xm;
          mm = this.index(mm), this.proxyOf.nodes[mm].parent = void 0, this.proxyOf.nodes.splice(mm, 1);
          for (let Qm in this.indexes) xm = this.indexes[Qm], xm >= mm && (this.indexes[Qm] = xm - 1);
          return this.markDirty(), this
        }
        replaceValues(mm, xm, Qm) {
          return Qm || (Qm = xm, xm = {}), this.walkDecls((am => {
            xm.props && !xm.props.includes(am.prop) || xm.fast && !am.value.includes(xm.fast) || (am.value = am.value.replace(mm, Qm))
          })), this.markDirty(), this
        }
        some(mm) {
          return this.nodes.some(mm)
        }
        walk(mm) {
          return this.each(((xm, Qm) => {
            let am;
            try {
              am = mm(xm, Qm)
            } catch (Xm) {
              throw xm.addToError(Xm)
            }
            return !1 !== am && xm.walk && (am = xm.walk(mm)), am
          }))
        }
        walkAtRules(mm, xm) {
          return xm ? mm instanceof RegExp ? this.walk(((Qm, am) => {
            if ("atrule" === Qm.type && mm.test(Qm.name)) return xm(Qm, am)
          })) : this.walk(((Qm, am) => {
            if ("atrule" === Qm.type && Qm.name === mm) return xm(Qm, am)
          })) : (xm = mm, this.walk(((mm, Qm) => {
            if ("atrule" === mm.type) return xm(mm, Qm)
          })))
        }
        walkComments(mm) {
          return this.walk(((xm, Qm) => {
            if ("comment" === xm.type) return mm(xm, Qm)
          }))
        }
        walkDecls(mm, xm) {
          return xm ? mm instanceof RegExp ? this.walk(((Qm, am) => {
            if ("decl" === Qm.type && mm.test(Qm.prop)) return xm(Qm, am)
          })) : this.walk(((Qm, am) => {
            if ("decl" === Qm.type && Qm.prop === mm) return xm(Qm, am)
          })) : (xm = mm, this.walk(((mm, Qm) => {
            if ("decl" === mm.type) return xm(mm, Qm)
          })))
        }
        walkRules(mm, xm) {
          return xm ? mm instanceof RegExp ? this.walk(((Qm, am) => {
            if ("rule" === Qm.type && mm.test(Qm.selector)) return xm(Qm, am)
          })) : this.walk(((Qm, am) => {
            if ("rule" === Qm.type && Qm.selector === mm) return xm(Qm, am)
          })) : (xm = mm, this.walk(((mm, Qm) => {
            if ("rule" === mm.type) return xm(mm, Qm)
          })))
        }
        get first() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[0]
        }
        get last() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[this.proxyOf.nodes.length - 1]
        }
      }
      return ym.registerParse = xm => {
        mm = xm
      }, ym.registerRule = mm => {
        xm = mm
      }, ym.registerAtRule = mm => {
        Qm = mm
      }, ym.registerRoot = mm => {
        am = mm
      }, Ba = ym, ym.default = ym, ym.rebuild = mm => {
        "atrule" === mm.type ? Object.setPrototypeOf(mm, Qm.prototype) : "rule" === mm.type ? Object.setPrototypeOf(mm, xm.prototype) : "decl" === mm.type ? Object.setPrototypeOf(mm, nm.prototype) : "comment" === mm.type ? Object.setPrototypeOf(mm, gm.prototype) : "root" === mm.type && Object.setPrototypeOf(mm, am.prototype), mm[Om] = !0, mm.nodes && mm.nodes.forEach((mm => {
          ym.rebuild(mm)
        }))
      }, Ba
    }

    function hX() {
      if (Ma) return la;
      Ma = 1;
      let mm, xm, Qm = fX();
      class am extends Qm {
        constructor(mm) {
          super({
            type: "document",
            ...mm
          }), this.nodes || (this.nodes = [])
        }
        toResult() {
          let Qm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new mm(new xm, this, Qm).stringify()
        }
      }
      return am.registerLazyResult = xm => {
        mm = xm
      }, am.registerProcessor = mm => {
        xm = mm
      }, la = am, am.default = am, la
    }

    function UX() {
      if (Wa) return ia;
      Wa = 1;
      let mm = {};
      return ia = function(xm) {
        mm[xm] || (mm[xm] = !0, "undefined" !== typeof console && console.warn && console.warn(xm))
      }
    }

    function NX() {
      if (qa) return ja;
      qa = 1;
      class mm {
        constructor(mm) {
          let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.type = "warning", this.text = mm, xm.node && xm.node.source) {
            let mm = xm.node.rangeBy(xm);
            this.line = mm.start.line, this.column = mm.start.column, this.endLine = mm.end.line, this.endColumn = mm.end.column
          }
          for (let Qm in xm) this[Qm] = xm[Qm]
        }
        toString() {
          return this.node ? this.node.error(this.text, {
            index: this.index,
            plugin: this.plugin,
            word: this.word
          }).message : this.plugin ? this.plugin + ": " + this.text : this.text
        }
      }
      return ja = mm, mm.default = mm, ja
    }

    function wX() {
      if (La) return za;
      La = 1;
      let mm = NX();
      class xm {
        constructor(mm, xm, Qm) {
          this.processor = mm, this.messages = [], this.root = xm, this.opts = Qm, this.css = void 0, this.map = void 0
        }
        toString() {
          return this.css
        }
        warn(xm) {
          let Qm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          Qm.plugin || this.lastPlugin && this.lastPlugin.postcssPlugin && (Qm.plugin = this.lastPlugin.postcssPlugin);
          let am = new mm(xm, Qm);
          return this.messages.push(am), am
        }
        warnings() {
          return this.messages.filter((mm => "warning" === mm.type))
        }
        get content() {
          return this.css
        }
      }
      return za = xm, xm.default = xm, za
    }

    function IX() {
      if (mX) return Ha;
      mX = 1;
      let mm = fX();
      class xm extends mm {
        constructor(mm) {
          super(mm), this.type = "atrule"
        }
        append() {
          return this.proxyOf.nodes || (this.nodes = []), super.append(...arguments)
        }
        prepend() {
          return this.proxyOf.nodes || (this.nodes = []), super.prepend(...arguments)
        }
      }
      return Ha = xm, xm.default = xm, mm.registerAtRule(xm), Ha
    }

    function EX() {
      if (QX) return xX;
      QX = 1;
      let mm, xm, Qm = fX();
      class am extends Qm {
        constructor(mm) {
          super(mm), this.type = "root", this.nodes || (this.nodes = [])
        }
        normalize(mm, xm, Qm) {
          let am = super.normalize(mm);
          if (xm)
            if ("prepend" === Qm) this.nodes.length > 1 ? xm.raws.before = this.nodes[1].raws.before : delete xm.raws.before;
            else if (this.first !== xm)
            for (let Xm of am) Xm.raws.before = xm.raws.before;
          return am
        }
        removeChild(mm, xm) {
          let Qm = this.index(mm);
          return !xm && 0 === Qm && this.nodes.length > 1 && (this.nodes[1].raws.before = this.nodes[Qm].raws.before), super.removeChild(mm)
        }
        toResult() {
          let Qm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new mm(new xm, this, Qm).stringify()
        }
      }
      return am.registerLazyResult = xm => {
        mm = xm
      }, am.registerProcessor = mm => {
        xm = mm
      }, xX = am, am.default = am, Qm.registerRoot(am), xX
    }

    function BX() {
      if (XX) return aX;
      XX = 1;
      let mm = {
        comma: xm => mm.split(xm, [","], !0),
        space: xm => mm.split(xm, [" ", "\n", "\t"]),
        split(mm, xm, Qm) {
          let am = [],
            Xm = "",
            Om = !1,
            nm = 0,
            gm = !1,
            Ym = "",
            cm = !1;
          for (let Km of mm) cm ? cm = !1 : "\\" === Km ? cm = !0 : gm ? Km === Ym && (gm = !1) : '"' === Km || "'" === Km ? (gm = !0, Ym = Km) : "(" === Km ? nm += 1 : ")" === Km ? nm > 0 && (nm -= 1) : 0 === nm && xm.includes(Km) && (Om = !0), Om ? ("" !== Xm && am.push(Xm.trim()), Xm = "", Om = !1) : Xm += Km;
          return (Qm || "" !== Xm) && am.push(Xm.trim()), am
        }
      };
      return aX = mm, mm.default = mm, aX
    }

    function pX() {
      if (nX) return OX;
      nX = 1;
      let mm = fX(),
        xm = BX();
      class Qm extends mm {
        constructor(mm) {
          super(mm), this.type = "rule", this.nodes || (this.nodes = [])
        }
        get selectors() {
          return xm.comma(this.selector)
        }
        set selectors(mm) {
          let xm = this.selector ? this.selector.match(/,\s*/) : null,
            Qm = xm ? xm[0] : "," + this.raw("between", "beforeOpen");
          this.selector = mm.join(Qm)
        }
      }
      return OX = Qm, Qm.default = Qm, mm.registerRule(Qm), OX
    }

    function lX() {
      if (YX) return gX;
      YX = 1;
      let mm = SX(),
        xm = function() {
          if (Ra) return Ca;
          Ra = 1;
          const mm = "'".charCodeAt(0),
            xm = '"'.charCodeAt(0),
            Qm = "\\".charCodeAt(0),
            am = "/".charCodeAt(0),
            Xm = "\n".charCodeAt(0),
            Om = " ".charCodeAt(0),
            nm = "\f".charCodeAt(0),
            gm = "\t".charCodeAt(0),
            Ym = "\r".charCodeAt(0),
            cm = "[".charCodeAt(0),
            Km = "]".charCodeAt(0),
            ym = "(".charCodeAt(0),
            em = ")".charCodeAt(0),
            Fm = "{".charCodeAt(0),
            bm = "}".charCodeAt(0),
            Vm = ";".charCodeAt(0),
            Dm = "*".charCodeAt(0),
            um = ":".charCodeAt(0),
            Pm = "@".charCodeAt(0),
            tm = /[\t\n\f\r "#'()/;[\\\]{}]/g,
            Jm = /[\t\n\f\r !"#'():;@[\\\]{}]|\/(?=\*)/g,
            Am = /.[\r\n"'(/\\]/,
            Zm = /[\da-f]/i;
          return Ca = function(km) {
            let om, Sm, Tm, rm, dm, sm, Gm, fm, hm, Um, Nm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
              wm = km.css.valueOf(),
              Im = Nm.ignoreErrors,
              Em = wm.length,
              Bm = 0,
              pm = [],
              lm = [];

            function Mm(mm) {
              throw km.error("Unclosed " + mm, Bm)
            }
            return {
              back: function(mm) {
                lm.push(mm)
              },
              endOfFile: function() {
                return 0 === lm.length && Bm >= Em
              },
              nextToken: function(km) {
                if (lm.length) return lm.pop();
                if (Bm >= Em) return;
                let Nm = !!km && km.ignoreUnclosed;
                switch (om = wm.charCodeAt(Bm), om) {
                  case Xm:
                  case Om:
                  case gm:
                  case Ym:
                  case nm:
                    Sm = Bm;
                    do {
                      Sm += 1, om = wm.charCodeAt(Sm)
                    } while (om === Om || om === Xm || om === gm || om === Ym || om === nm);
                    Um = ["space", wm.slice(Bm, Sm)], Bm = Sm - 1;
                    break;
                  case cm:
                  case Km:
                  case Fm:
                  case bm:
                  case um:
                  case Vm:
                  case em: {
                    let mm = String.fromCharCode(om);
                    Um = [mm, mm, Bm];
                    break
                  }
                  case ym:
                    if (fm = pm.length ? pm.pop()[1] : "", hm = wm.charCodeAt(Bm + 1), "url" === fm && hm !== mm && hm !== xm && hm !== Om && hm !== Xm && hm !== gm && hm !== nm && hm !== Ym) {
                      Sm = Bm;
                      do {
                        if (sm = !1, Sm = wm.indexOf(")", Sm + 1), -1 === Sm) {
                          if (Im || Nm) {
                            Sm = Bm;
                            break
                          }
                          Mm("bracket")
                        }
                        for (Gm = Sm; wm.charCodeAt(Gm - 1) === Qm;) Gm -= 1, sm = !sm
                      } while (sm);
                      Um = ["brackets", wm.slice(Bm, Sm + 1), Bm, Sm], Bm = Sm
                    } else Sm = wm.indexOf(")", Bm + 1), rm = wm.slice(Bm, Sm + 1), -1 === Sm || Am.test(rm) ? Um = ["(", "(", Bm] : (Um = ["brackets", rm, Bm, Sm], Bm = Sm);
                    break;
                  case mm:
                  case xm:
                    Tm = om === mm ? "'" : '"', Sm = Bm;
                    do {
                      if (sm = !1, Sm = wm.indexOf(Tm, Sm + 1), -1 === Sm) {
                        if (Im || Nm) {
                          Sm = Bm + 1;
                          break
                        }
                        Mm("string")
                      }
                      for (Gm = Sm; wm.charCodeAt(Gm - 1) === Qm;) Gm -= 1, sm = !sm
                    } while (sm);
                    Um = ["string", wm.slice(Bm, Sm + 1), Bm, Sm], Bm = Sm;
                    break;
                  case Pm:
                    tm.lastIndex = Bm + 1, tm.test(wm), Sm = 0 === tm.lastIndex ? wm.length - 1 : tm.lastIndex - 2, Um = ["at-word", wm.slice(Bm, Sm + 1), Bm, Sm], Bm = Sm;
                    break;
                  case Qm:
                    for (Sm = Bm, dm = !0; wm.charCodeAt(Sm + 1) === Qm;) Sm += 1, dm = !dm;
                    if (om = wm.charCodeAt(Sm + 1), dm && om !== am && om !== Om && om !== Xm && om !== gm && om !== Ym && om !== nm && (Sm += 1, Zm.test(wm.charAt(Sm)))) {
                      for (; Zm.test(wm.charAt(Sm + 1));) Sm += 1;
                      wm.charCodeAt(Sm + 1) === Om && (Sm += 1)
                    }
                    Um = ["word", wm.slice(Bm, Sm + 1), Bm, Sm], Bm = Sm;
                    break;
                  default:
                    om === am && wm.charCodeAt(Bm + 1) === Dm ? (Sm = wm.indexOf("*/", Bm + 2) + 1, 0 === Sm && (Im || Nm ? Sm = wm.length : Mm("comment")), Um = ["comment", wm.slice(Bm, Sm + 1), Bm, Sm], Bm = Sm) : (Jm.lastIndex = Bm + 1, Jm.test(wm), Sm = 0 === Jm.lastIndex ? wm.length - 1 : Jm.lastIndex - 2, Um = ["word", wm.slice(Bm, Sm + 1), Bm, Sm], pm.push(Um), Bm = Sm)
                }
                return Bm++, Um
              },
              position: function() {
                return Bm
              }
            }
          }, Ca
        }(),
        Qm = GX(),
        am = IX(),
        Xm = EX(),
        Om = pX();
      const nm = {
        empty: !0,
        space: !0
      };
      return gX = class {
        constructor(mm) {
          this.input = mm, this.root = new Xm, this.current = this.root, this.spaces = "", this.semicolon = !1, this.createTokenizer(), this.root.source = {
            input: mm,
            start: {
              column: 1,
              line: 1,
              offset: 0
            }
          }
        }
        atrule(mm) {
          let xm, Qm, Xm, Om = new am;
          Om.name = mm[1].slice(1), "" === Om.name && this.unnamedAtrule(Om, mm), this.init(Om, mm[2]);
          let nm = !1,
            gm = !1,
            Ym = [],
            cm = [];
          for (; !this.tokenizer.endOfFile();) {
            if (xm = (mm = this.tokenizer.nextToken())[0], "(" === xm || "[" === xm ? cm.push("(" === xm ? ")" : "]") : "{" === xm && cm.length > 0 ? cm.push("}") : xm === cm[cm.length - 1] && cm.pop(), 0 === cm.length) {
              if (";" === xm) {
                Om.source.end = this.gJ(mm[2]), Om.source.end.offset++, this.semicolon = !0;
                break
              }
              if ("{" === xm) {
                gm = !0;
                break
              }
              if ("}" === xm) {
                if (Ym.length > 0) {
                  for (Xm = Ym.length - 1, Qm = Ym[Xm]; Qm && "space" === Qm[0];) Qm = Ym[--Xm];
                  Qm && (Om.source.end = this.gJ(Qm[3] || Qm[2]), Om.source.end.offset++)
                }
                this.end(mm);
                break
              }
              Ym.push(mm)
            } else Ym.push(mm);
            if (this.tokenizer.endOfFile()) {
              nm = !0;
              break
            }
          }
          Om.raws.between = this.spacesAndCommentsFromEnd(Ym), Ym.length ? (Om.raws.afterName = this.spacesAndCommentsFromStart(Ym), this.raw(Om, "params", Ym), nm && (mm = Ym[Ym.length - 1], Om.source.end = this.gJ(mm[3] || mm[2]), Om.source.end.offset++, this.spaces = Om.raws.between, Om.raws.between = "")) : (Om.raws.afterName = "", Om.params = ""), gm && (Om.nodes = [], this.current = Om)
        }
        checkMissedSemicolon(mm) {
          let xm = this.colon(mm);
          if (!1 === xm) return;
          let Qm, am = 0;
          for (let Xm = xm - 1; Xm >= 0 && (Qm = mm[Xm], "space" === Qm[0] || (am += 1, 2 !== am)); Xm--);
          throw this.input.error("Missed semicolon", "word" === Qm[0] ? Qm[3] + 1 : Qm[2])
        }
        colon(mm) {
          let xm, Qm, am, Xm = 0;
          for (let [Om, nm] of mm.entries()) {
            if (xm = nm, Qm = xm[0], "(" === Qm && (Xm += 1), ")" === Qm && (Xm -= 1), 0 === Xm && ":" === Qm) {
              if (am) {
                if ("word" === am[0] && "progid" === am[1]) continue;
                return Om
              }
              this.doubleColon(xm)
            }
            am = xm
          }
          return !1
        }
        comment(mm) {
          let xm = new Qm;
          this.init(xm, mm[2]), xm.source.end = this.gJ(mm[3] || mm[2]), xm.source.end.offset++;
          let am = mm[1].slice(2, -2);
          if (/^\s*$/.test(am)) xm.text = "", xm.raws.left = am, xm.raws.right = "";
          else {
            let mm = am.match(/^(\s*)([^]*\S)(\s*)$/);
            xm.text = mm[2], xm.raws.left = mm[1], xm.raws.right = mm[3]
          }
        }
        createTokenizer() {
          this.tokenizer = xm(this.input)
        }
        decl(xm, Qm) {
          let am = new mm;
          this.init(am, xm[0][2]);
          let Xm, Om = xm[xm.length - 1];
          for (";" === Om[0] && (this.semicolon = !0, xm.pop()), am.source.end = this.gJ(Om[3] || Om[2] || function(mm) {
              for (let xm = mm.length - 1; xm >= 0; xm--) {
                let Qm = mm[xm],
                  am = Qm[3] || Qm[2];
                if (am) return am
              }
            }(xm)), am.source.end.offset++;
            "word" !== xm[0][0];) 1 === xm.length && this.unknownWord(xm), am.raws.before += xm.shift()[1];
          for (am.source.start = this.gJ(xm[0][2]), am.prop = ""; xm.length;) {
            let mm = xm[0][0];
            if (":" === mm || "space" === mm || "comment" === mm) break;
            am.prop += xm.shift()[1]
          }
          for (am.raws.between = ""; xm.length;) {
            if (Xm = xm.shift(), ":" === Xm[0]) {
              am.raws.between += Xm[1];
              break
            }
            "word" === Xm[0] && /\w/.test(Xm[1]) && this.unknownWord([Xm]), am.raws.between += Xm[1]
          }
          "_" !== am.prop[0] && "*" !== am.prop[0] || (am.raws.before += am.prop[0], am.prop = am.prop.slice(1));
          let nm, gm = [];
          for (; xm.length && (nm = xm[0][0], "space" === nm || "comment" === nm);) gm.push(xm.shift());
          this.precheckMissedSemicolon(xm);
          for (let mm = xm.length - 1; mm >= 0; mm--) {
            if (Xm = xm[mm], "!important" === Xm[1].toLowerCase()) {
              am.important = !0;
              let Qm = this.stringFrom(xm, mm);
              Qm = this.spacesFromEnd(xm) + Qm, " !important" !== Qm && (am.raws.important = Qm);
              break
            }
            if ("important" === Xm[1].toLowerCase()) {
              let Qm = xm.slice(0),
                Xm = "";
              for (let xm = mm; xm > 0; xm--) {
                let mm = Qm[xm][0];
                if (0 === Xm.trim().indexOf("!") && "space" !== mm) break;
                Xm = Qm.pop()[1] + Xm
              }
              0 === Xm.trim().indexOf("!") && (am.important = !0, am.raws.important = Xm, xm = Qm)
            }
            if ("space" !== Xm[0] && "comment" !== Xm[0]) break
          }
          xm.some((mm => "space" !== mm[0] && "comment" !== mm[0])) && (am.raws.between += gm.map((mm => mm[1])).join(""), gm = []), this.raw(am, "value", gm.concat(xm), Qm), am.value.includes(":") && !Qm && this.checkMissedSemicolon(xm)
        }
        doubleColon(mm) {
          throw this.input.error("Double colon", {
            offset: mm[2]
          }, {
            offset: mm[2] + mm[1].length
          })
        }
        emptyRule(mm) {
          let xm = new Om;
          this.init(xm, mm[2]), xm.selector = "", xm.raws.between = "", this.current = xm
        }
        end(mm) {
          this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.semicolon = !1, this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.spaces = "", this.current.parent ? (this.current.source.end = this.gJ(mm[2]), this.current.source.end.offset++, this.current = this.current.parent) : this.unexpectedClose(mm)
        }
        endFile() {
          this.current.parent && this.unclosedBlock(), this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.root.source.end = this.gJ(this.tokenizer.position())
        }
        freeSemicolon(mm) {
          if (this.spaces += mm[1], this.current.nodes) {
            let mm = this.current.nodes[this.current.nodes.length - 1];
            mm && "rule" === mm.type && !mm.raws.ownSemicolon && (mm.raws.ownSemicolon = this.spaces, this.spaces = "")
          }
        }
        gJ(mm) {
          let xm = this.input.fromOffset(mm);
          return {
            column: xm.col,
            line: xm.line,
            offset: mm
          }
        }
        init(mm, xm) {
          this.current.push(mm), mm.source = {
            input: this.input,
            start: this.gJ(xm)
          }, mm.raws.before = this.spaces, this.spaces = "", "comment" !== mm.type && (this.semicolon = !1)
        }
        other(mm) {
          let xm = !1,
            Qm = null,
            am = !1,
            Xm = null,
            Om = [],
            nm = mm[1].startsWith("--"),
            gm = [],
            Ym = mm;
          for (; Ym;) {
            if (Qm = Ym[0], gm.push(Ym), "(" === Qm || "[" === Qm) Xm || (Xm = Ym), Om.push("(" === Qm ? ")" : "]");
            else if (nm && am && "{" === Qm) Xm || (Xm = Ym), Om.push("}");
            else if (0 === Om.length) {
              if (";" === Qm) {
                if (am) return void this.decl(gm, nm);
                break
              }
              if ("{" === Qm) return void this.rule(gm);
              if ("}" === Qm) {
                this.tokenizer.back(gm.pop()), xm = !0;
                break
              }
              ":" === Qm && (am = !0)
            } else Qm === Om[Om.length - 1] && (Om.pop(), 0 === Om.length && (Xm = null));
            Ym = this.tokenizer.nextToken()
          }
          if (this.tokenizer.endOfFile() && (xm = !0), Om.length > 0 && this.unclosedBracket(Xm), xm && am) {
            if (!nm)
              for (; gm.length && (Ym = gm[gm.length - 1][0], "space" === Ym || "comment" === Ym);) this.tokenizer.back(gm.pop());
            this.decl(gm, nm)
          } else this.unknownWord(gm)
        }
        parse() {
          let mm;
          for (; !this.tokenizer.endOfFile();) switch (mm = this.tokenizer.nextToken(), mm[0]) {
            case "space":
              this.spaces += mm[1];
              break;
            case ";":
              this.freeSemicolon(mm);
              break;
            case "}":
              this.end(mm);
              break;
            case "comment":
              this.comment(mm);
              break;
            case "at-word":
              this.atrule(mm);
              break;
            case "{":
              this.emptyRule(mm);
              break;
            default:
              this.other(mm)
          }
          this.endFile()
        }
        precheckMissedSemicolon() {}
        raw(mm, xm, Qm, am) {
          let Xm, Om, gm, Ym, cm = Qm.length,
            Km = "",
            ym = !0;
          for (let em = 0; em < cm; em += 1) Xm = Qm[em], Om = Xm[0], "space" !== Om || em !== cm - 1 || am ? "comment" === Om ? (Ym = Qm[em - 1] ? Qm[em - 1][0] : "empty", gm = Qm[em + 1] ? Qm[em + 1][0] : "empty", nm[Ym] || nm[gm] || "," === Km.slice(-1) ? ym = !1 : Km += Xm[1]) : Km += Xm[1] : ym = !1;
          if (!ym) {
            let am = Qm.reduce(((mm, xm) => mm + xm[1]), "");
            mm.raws[xm] = {
              raw: am,
              value: Km
            }
          }
          mm[xm] = Km
        }
        rule(mm) {
          mm.pop();
          let xm = new Om;
          this.init(xm, mm[0][2]), xm.raws.between = this.spacesAndCommentsFromEnd(mm), this.raw(xm, "selector", mm), this.current = xm
        }
        spacesAndCommentsFromEnd(mm) {
          let xm, Qm = "";
          for (; mm.length && (xm = mm[mm.length - 1][0], "space" === xm || "comment" === xm);) Qm = mm.pop()[1] + Qm;
          return Qm
        }
        spacesAndCommentsFromStart(mm) {
          let xm, Qm = "";
          for (; mm.length && (xm = mm[0][0], "space" === xm || "comment" === xm);) Qm += mm.shift()[1];
          return Qm
        }
        spacesFromEnd(mm) {
          let xm, Qm = "";
          for (; mm.length && (xm = mm[mm.length - 1][0], "space" === xm);) Qm = mm.pop()[1] + Qm;
          return Qm
        }
        stringFrom(mm, xm) {
          let Qm = "";
          for (let am = xm; am < mm.length; am++) Qm += mm[am][1];
          return mm.splice(xm, mm.length - xm), Qm
        }
        unclosedBlock() {
          let mm = this.current.source.start;
          throw this.input.error("Unclosed block", mm.line, mm.column)
        }
        unclosedBracket(mm) {
          throw this.input.error("Unclosed bracket", {
            offset: mm[2]
          }, {
            offset: mm[2] + 1
          })
        }
        unexpectedClose(mm) {
          throw this.input.error("Unexpected }", {
            offset: mm[2]
          }, {
            offset: mm[2] + 1
          })
        }
        unknownWord(mm) {
          throw this.input.error("Unknown word", {
            offset: mm[0][2]
          }, {
            offset: mm[0][2] + mm[0][1].length
          })
        }
        unnamedAtrule(mm, xm) {
          throw this.input.error("At-rule without name", {
            offset: xm[2]
          }, {
            offset: xm[2] + xm[1].length
          })
        }
      }
    }

    function MX() {
      if (cX) return vX;
      cX = 1;
      let mm = fX(),
        xm = lX(),
        Qm = dX();

      function am(mm, am) {
        let Xm = new Qm(mm, am),
          Om = new xm(Xm);
        try {
          Om.parse()
        } catch (nm) {
          throw nm
        }
        return Om.root
      }
      return vX = am, am.default = am, mm.registerParse(am), vX
    }

    function iX() {
      if (yX) return KX;
      yX = 1;
      let {
        isClean: mm,
        my: xm
      } = AX(), Qm = sX(), am = kX(), Xm = fX(), Om = hX(), nm = (UX(), wX()), gm = MX(), Ym = EX();
      const cm = {
          atrule: "AtRule",
          comment: "Comment",
          decl: "Declaration",
          document: "Document",
          root: "Root",
          rule: "Rule"
        },
        Km = {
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
        ym = {
          Once: !0,
          postcssPlugin: !0,
          prepare: !0
        };

      function em(mm) {
        return "object" === typeof mm && "function" === typeof mm.then
      }

      function Fm(mm) {
        let xm = !1,
          Qm = cm[mm.type];
        return "decl" === mm.type ? xm = mm.prop.toLowerCase() : "atrule" === mm.type && (xm = mm.name.toLowerCase()), xm && mm.append ? [Qm, Qm + "-" + xm, 0, Qm + "Exit", Qm + "Exit-" + xm] : xm ? [Qm, Qm + "-" + xm, Qm + "Exit", Qm + "Exit-" + xm] : mm.append ? [Qm, 0, Qm + "Exit"] : [Qm, Qm + "Exit"]
      }

      function bm(mm) {
        let xm;
        return xm = "document" === mm.type ? ["Document", 0, "DocumentExit"] : "root" === mm.type ? ["Root", 0, "RootExit"] : Fm(mm), {
          eventIndex: 0,
          events: xm,
          iterator: 0,
          node: mm,
          visitorIndex: 0,
          visitors: []
        }
      }

      function Vm(xm) {
        return xm[mm] = !1, xm.nodes && xm.nodes.forEach((mm => Vm(mm))), xm
      }
      let Dm = {};
      class um {
        constructor(mm, Qm, am) {
          let Om;
          if (this.stringified = !1, this.processed = !1, "object" !== typeof Qm || null === Qm || "root" !== Qm.type && "document" !== Qm.type)
            if (Qm instanceof um || Qm instanceof nm) Om = Vm(Qm.root), Qm.map && ("undefined" === typeof am.map && (am.map = {}), am.map.inline || (am.map.inline = !1), am.map.prev = Qm.map);
            else {
              let mm = gm;
              am.syntax && (mm = am.syntax.parse), am.parser && (mm = am.parser), mm.parse && (mm = mm.parse);
              try {
                Om = mm(Qm, am)
              } catch (Ym) {
                this.processed = !0, this.error = Ym
              }
              Om && !Om[xm] && Xm.rebuild(Om)
            }
          else Om = Vm(Qm);
          this.result = new nm(mm, Om, am), this.helpers = {
            ...Dm,
            postcss: Dm,
            result: this.result
          }, this.plugins = this.processor.plugins.map((mm => "object" === typeof mm && mm.prepare ? {
            ...mm,
            ...mm.prepare(this.result)
          } : mm))
        }
        async () {
          return this.error ? Promise.reject(this.error) : this.processed ? Promise.resolve(this.result) : (this.processing || (this.processing = this.runAsync()), this.processing)
        } catch (mm) {
          return this.async().catch(mm)
        } finally(mm) {
          return this.async().then(mm, mm)
        }
        getAsyncError() {
          throw new Error("Use process(css).then(cb) to work with async plugins")
        }
        handleError(mm, xm) {
          let Qm = this.result.lastPlugin;
          try {
            xm && xm.addToError(mm), this.error = mm, "CssSyntaxError" !== mm.name || mm.plugin ? Qm.postcssVersion : (mm.plugin = Qm.postcssPlugin, mm.setMessage())
          } catch (am) {
            console && console.error && console.error(am)
          }
          return mm
        }
        prepareVisitors() {
          this.listeners = {};
          let mm = (mm, xm, Qm) => {
            this.listeners[xm] || (this.listeners[xm] = []), this.listeners[xm].push([mm, Qm])
          };
          for (let xm of this.plugins)
            if ("object" === typeof xm)
              for (let Qm in xm) {
                if (!Km[Qm] && /^[A-Z]/.test(Qm)) throw new Error(`Unknown event ${Qm} in ${xm.postcssPlugin}. Try to update PostCSS (${this.processor.version} now).`);
                if (!ym[Qm])
                  if ("object" === typeof xm[Qm])
                    for (let am in xm[Qm]) mm(xm, "*" === am ? Qm : Qm + "-" + am.toLowerCase(), xm[Qm][am]);
                  else "function" === typeof xm[Qm] && mm(xm, Qm, xm[Qm])
              }
          this.hasListener = Object.keys(this.listeners).length > 0
        }
        async runAsync() {
          this.plugin = 0;
          for (let mm = 0; mm < this.plugins.length; mm++) {
            let Qm = this.plugins[mm],
              am = this.runOnRoot(Qm);
            if (em(am)) try {
              await am
            } catch (xm) {
              throw this.handleError(xm)
            }
          }
          if (this.prepareVisitors(), this.hasListener) {
            let xm = this.result.root;
            for (; !xm[mm];) {
              xm[mm] = !0;
              let am = [bm(xm)];
              for (; am.length > 0;) {
                let mm = this.visitTick(am);
                if (em(mm)) try {
                  await mm
                } catch (Qm) {
                  let mm = am[am.length - 1].node;
                  throw this.handleError(Qm, mm)
                }
              }
            }
            if (this.listeners.OnceExit)
              for (let [mm, am] of this.listeners.OnceExit) {
                this.result.lastPlugin = mm;
                try {
                  if ("document" === xm.type) {
                    let mm = xm.nodes.map((mm => am(mm, this.helpers)));
                    await Promise.all(mm)
                  } else await am(xm, this.helpers)
                } catch (Qm) {
                  throw this.handleError(Qm)
                }
              }
          }
          return this.processed = !0, this.stringify()
        }
        runOnRoot(mm) {
          this.result.lastPlugin = mm;
          try {
            if ("object" === typeof mm && mm.Once) {
              if ("document" === this.result.root.type) {
                let xm = this.result.root.nodes.map((xm => mm.Once(xm, this.helpers)));
                return em(xm[0]) ? Promise.all(xm) : xm
              }
              return mm.Once(this.result.root, this.helpers)
            }
            if ("function" === typeof mm) return mm(this.result.root, this.result)
          } catch (xm) {
            throw this.handleError(xm)
          }
        }
        stringify() {
          if (this.error) throw this.error;
          if (this.stringified) return this.result;
          this.stringified = !0, this.sync();
          let mm = this.result.opts,
            xm = am;
          mm.syntax && (xm = mm.syntax.stringify), mm.stringifier && (xm = mm.stringifier), xm.stringify && (xm = xm.stringify);
          let Xm = new Qm(xm, this.result.root, this.result.opts).generate();
          return this.result.css = Xm[0], this.result.map = Xm[1], this.result
        }
        sync() {
          if (this.error) throw this.error;
          if (this.processed) return this.result;
          if (this.processed = !0, this.processing) throw this.getAsyncError();
          for (let mm of this.plugins) {
            if (em(this.runOnRoot(mm))) throw this.getAsyncError()
          }
          if (this.prepareVisitors(), this.hasListener) {
            let xm = this.result.root;
            for (; !xm[mm];) xm[mm] = !0, this.walkSync(xm);
            if (this.listeners.OnceExit)
              if ("document" === xm.type)
                for (let mm of xm.nodes) this.visitSync(this.listeners.OnceExit, mm);
              else this.visitSync(this.listeners.OnceExit, xm)
          }
          return this.result
        }
        then(mm, xm) {
          return this.async().then(mm, xm)
        }
        toString() {
          return this.css
        }
        visitSync(mm, xm) {
          for (let [am, Xm] of mm) {
            let mm;
            this.result.lastPlugin = am;
            try {
              mm = Xm(xm, this.helpers)
            } catch (Qm) {
              throw this.handleError(Qm, xm.proxyOf)
            }
            if ("root" !== xm.type && "document" !== xm.type && !xm.parent) return !0;
            if (em(mm)) throw this.getAsyncError()
          }
        }
        visitTick(xm) {
          let Qm = xm[xm.length - 1],
            {
              node: am,
              visitors: Xm
            } = Qm;
          if ("root" !== am.type && "document" !== am.type && !am.parent) return void xm.pop();
          if (Xm.length > 0 && Qm.visitorIndex < Xm.length) {
            let [mm, xm] = Xm[Qm.visitorIndex];
            Qm.visitorIndex += 1, Qm.visitorIndex === Xm.length && (Qm.visitors = [], Qm.visitorIndex = 0), this.result.lastPlugin = mm;
            try {
              return xm(am.toProxy(), this.helpers)
            } catch (nm) {
              throw this.handleError(nm, am)
            }
          }
          if (0 !== Qm.iterator) {
            let Xm, Om = Qm.iterator;
            for (; Xm = am.nodes[am.indexes[Om]];)
              if (am.indexes[Om] += 1, !Xm[mm]) return Xm[mm] = !0, void xm.push(bm(Xm));
            Qm.iterator = 0, delete am.indexes[Om]
          }
          let Om = Qm.events;
          for (; Qm.eventIndex < Om.length;) {
            let xm = Om[Qm.eventIndex];
            if (Qm.eventIndex += 1, 0 === xm) return void(am.nodes && am.nodes.length && (am[mm] = !0, Qm.iterator = am.getIterator()));
            if (this.listeners[xm]) return void(Qm.visitors = this.listeners[xm])
          }
          xm.pop()
        }
        walkSync(xm) {
          xm[mm] = !0;
          let Qm = Fm(xm);
          for (let am of Qm)
            if (0 === am) xm.nodes && xm.each((xm => {
              xm[mm] || this.walkSync(xm)
            }));
            else {
              let mm = this.listeners[am];
              if (mm && this.visitSync(mm, xm.toProxy())) return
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
      return um.registerPostcss = mm => {
        Dm = mm
      }, KX = um, um.default = um, Ym.registerLazyResult(um), Om.registerLazyResult(um), KX
    }

    function WX() {
      if (VX) return bX;
      VX = 1;
      let mm = function() {
          if (FX) return eX;
          FX = 1;
          let mm = sX(),
            xm = kX(),
            Qm = (UX(), MX());
          const am = wX();
          class Xm {
            constructor(Qm, Xm, Om) {
              let nm;
              Xm = Xm.toString(), this.stringified = !1, this._processor = Qm, this._css = Xm, this._opts = Om, this._map = void 0;
              let gm = xm;
              this.result = new am(this._processor, nm, this._opts), this.result.css = Xm;
              let Ym = this;
              Object.defineProperty(this.result, "root", {
                get: () => Ym.root
              });
              let cm = new mm(gm, nm, this._opts, Xm);
              if (cm.isMap()) {
                let [mm, xm] = cm.generate();
                mm && (this.result.css = mm), xm && (this.result.map = xm)
              } else cm.clearAnnotation(), this.result.css = cm.css
            }
            async () {
              return this.error ? Promise.reject(this.error) : Promise.resolve(this.result)
            } catch (mm) {
              return this.async().catch(mm)
            } finally(mm) {
              return this.async().then(mm, mm)
            }
            sync() {
              if (this.error) throw this.error;
              return this.result
            }
            then(mm, xm) {
              return this.async().then(mm, xm)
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
              let mm, xm = Qm;
              try {
                mm = xm(this._css, this._opts)
              } catch (am) {
                this.error = am
              }
              if (this.error) throw this.error;
              return this._root = mm, mm
            }
            get[Symbol.toStringTag]() {
              return "NoWorkResult"
            }
          }
          return eX = Xm, Xm.default = Xm, eX
        }(),
        xm = iX(),
        Qm = hX(),
        am = EX();
      class Xm {
        constructor() {
          let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
          this.version = "8.4.38", this.plugins = this.normalize(mm)
        }
        normalize(mm) {
          let xm = [];
          for (let Qm of mm)
            if (!0 === Qm.postcss ? Qm = Qm() : Qm.postcss && (Qm = Qm.postcss), "object" === typeof Qm && Array.isArray(Qm.plugins)) xm = xm.concat(Qm.plugins);
            else if ("object" === typeof Qm && Qm.postcssPlugin) xm.push(Qm);
          else if ("function" === typeof Qm) xm.push(Qm);
          else {
            if ("object" !== typeof Qm || !Qm.parse && !Qm.stringify) throw new Error(Qm + " is not a PostCSS plugin")
          }
          return xm
        }
        process(Qm) {
          let am = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          return this.plugins.length || am.parser || am.stringifier || am.syntax ? new xm(this, Qm, am) : new mm(this, Qm, am)
        }
        use(mm) {
          return this.plugins = this.plugins.concat(this.normalize([mm])), this
        }
      }
      return bX = Xm, Xm.default = Xm, am.registerProcessor(Xm), Qm.registerProcessor(Xm), bX
    }
    const jX = Ka(function() {
      if (tX) return PX;
      tX = 1;
      let mm = Pa(),
        xm = SX(),
        Qm = iX(),
        am = fX(),
        Xm = WX(),
        Om = kX(),
        nm = function() {
          if (uX) return DX;
          uX = 1;
          let mm = SX(),
            xm = rX(),
            Qm = GX(),
            am = IX(),
            Xm = dX(),
            Om = EX(),
            nm = pX();

          function gm(Ym, cm) {
            if (Array.isArray(Ym)) return Ym.map((mm => gm(mm)));
            let {
              inputs: Km,
              ...ym
            } = Ym;
            if (Km) {
              cm = [];
              for (let mm of Km) {
                let Qm = {
                  ...mm,
                  __proto__: Xm.prototype
                };
                Qm.map && (Qm.map = {
                  ...Qm.map,
                  __proto__: xm.prototype
                }), cm.push(Qm)
              }
            }
            if (ym.nodes && (ym.nodes = Ym.nodes.map((mm => gm(mm, cm)))), ym.source) {
              let {
                inputId: mm,
                ...xm
              } = ym.source;
              ym.source = xm, null != mm && (ym.source.input = cm[mm])
            }
            if ("root" === ym.type) return new Om(ym);
            if ("decl" === ym.type) return new mm(ym);
            if ("rule" === ym.type) return new nm(ym);
            if ("comment" === ym.type) return new Qm(ym);
            if ("atrule" === ym.type) return new am(ym);
            throw new Error("Unknown node type: " + Ym.type)
          }
          return DX = gm, gm.default = gm, DX
        }(),
        gm = hX(),
        Ym = NX(),
        cm = GX(),
        Km = IX(),
        ym = wX(),
        em = dX(),
        Fm = MX(),
        bm = BX(),
        Vm = pX(),
        Dm = EX(),
        um = oX();

      function Pm() {
        for (var mm = arguments.length, xm = new Array(mm), Qm = 0; Qm < mm; Qm++) xm[Qm] = arguments[Qm];
        return 1 === xm.length && Array.isArray(xm[0]) && (xm = xm[0]), new Xm(xm)
      }
      return Pm.plugin = function(mm, xm) {
        let Qm, am = !1;

        function Om() {
          console && console.warn && !am && (am = !0, console.warn(mm + ": postcss.plugin was deprecated. Migration guide:\nhttps://evilmartians.com/chronicles/postcss-8-plugin-migration"), {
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
          }.LANG.startsWith("cn") && console.warn(mm + ": \u91cc\u9762 postcss.plugin \u88ab\u5f03\u7528. \u8fc1\u79fb\u6307\u5357:\nhttps://www.w3ctech.com/topic/2226"));
          let Qm = xm(...arguments);
          return Qm.postcssPlugin = mm, Qm.postcssVersion = (new Xm).version, Qm
        }
        return Object.defineProperty(Om, "postcss", {
          get: () => (Qm || (Qm = Om()), Qm)
        }), Om.process = function(mm, xm, Qm) {
          return Pm([Om(Qm)]).process(mm, xm)
        }, Om
      }, Pm.stringify = Om, Pm.parse = Fm, Pm.fromJSON = nm, Pm.list = bm, Pm.comment = mm => new cm(mm), Pm.atRule = mm => new Km(mm), Pm.decl = mm => new xm(mm), Pm.rule = mm => new Vm(mm), Pm.root = mm => new Dm(mm), Pm.document = mm => new gm(mm), Pm.CssSyntaxError = mm, Pm.Declaration = xm, Pm.Container = am, Pm.Processor = Xm, Pm.Document = gm, Pm.Comment = cm, Pm.Warning = Ym, Pm.AtRule = Km, Pm.Result = ym, Pm.Input = em, Pm.Rule = Vm, Pm.Root = Dm, Pm.Node = um, Qm.registerPostcss(Pm), PX = Pm, Pm.default = Pm, PX
    }());
    jX.stringify, jX.fromJSON, jX.plugin, jX.parse, jX.list, jX.document, jX.comment, jX.atRule, jX.rule, jX.decl, jX.root, jX.CssSyntaxError, jX.Declaration, jX.Container, jX.Processor, jX.Document, jX.Comment, jX.Warning, jX.AtRule, jX.Result, jX.Input, jX.Rule, jX.Root, jX.Node;
    var qX = (mm => (mm[mm.Document = 0] = "Document", mm[mm.DocumentType = 1] = "DocumentType", mm[mm.Element = 2] = "Element", mm[mm.Text = 3] = "Text", mm[mm.CDATA = 4] = "CDATA", mm[mm.Comment = 5] = "Comment", mm))(qX || {});

    function zX(mm) {
      const xm = [];
      for (const Qm in mm) {
        const am = mm[Qm];
        if ("string" !== typeof am) continue;
        const Xm = mO(Qm);
        xm.push(`${Xm}: ${am};`)
      }
      return xm.join(" ")
    }
    const LX = /-([a-z])/g,
      CX = /^--[a-zA-Z0-9-]+$/,
      RX = mm => CX.test(mm) ? mm : mm.replace(LX, ((mm, xm) => xm ? xm.toUpperCase() : "")),
      HX = /\B([A-Z])/g,
      mO = mm => mm.replace(HX, "-$1").toLowerCase();
    class xO {
      constructor() {
        ga(this, "parentElement", null), ga(this, "parentNode", null), ga(this, "ownerDocument"), ga(this, "firstChild", null), ga(this, "lastChild", null), ga(this, "previousSibling", null), ga(this, "nextSibling", null), ga(this, "ELEMENT_NODE", 1), ga(this, "TEXT_NODE", 3), ga(this, "nodeType"), ga(this, "nodeName"), ga(this, "RRNodeType")
      }
      get childNodes() {
        const mm = [];
        let xm = this.firstChild;
        for (; xm;) mm.push(xm), xm = xm.nextSibling;
        return mm
      }
      contains(mm) {
        if (!(mm instanceof xO)) return !1;
        if (mm.ownerDocument !== this.ownerDocument) return !1;
        if (mm === this) return !0;
        for (; mm.parentNode;) {
          if (mm.parentNode === this) return !0;
          mm = mm.parentNode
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
    }
    class QO extends xO {
      constructor() {
        for (var mm = arguments.length, xm = new Array(mm), Qm = 0; Qm < mm; Qm++) xm[Qm] = arguments[Qm];
        super(xm), ga(this, "nodeType", 9), ga(this, "nodeName", "#document"), ga(this, "compatMode", "CSS1Compat"), ga(this, "RRNodeType", qX.Document), ga(this, "textContent", null), this.ownerDocument = this
      }
      get documentElement() {
        return this.childNodes.find((mm => mm.RRNodeType === qX.Element && "HTML" === mm.tagName)) || null
      }
      get body() {
        var mm;
        return (null == (mm = this.documentElement) ? void 0 : mm.childNodes.find((mm => mm.RRNodeType === qX.Element && "BODY" === mm.tagName))) || null
      }
      get head() {
        var mm;
        return (null == (mm = this.documentElement) ? void 0 : mm.childNodes.find((mm => mm.RRNodeType === qX.Element && "HEAD" === mm.tagName))) || null
      }
      get implementation() {
        return this
      }
      get firstElementChild() {
        return this.documentElement
      }
      appendChild(mm) {
        const xm = mm.RRNodeType;
        if ((xm === qX.Element || xm === qX.DocumentType) && this.childNodes.some((mm => mm.RRNodeType === xm))) throw new Error(`RRDomException: Failed to execute 'appendChild' on 'RRNode': Only one ${xm===qX.Element?"RRElement":"RRDoctype"} on RRDocument allowed.`);
        const Qm = KO(this, mm);
        return Qm.parentElement = null, Qm
      }
      insertBefore(mm, xm) {
        const Qm = mm.RRNodeType;
        if ((Qm === qX.Element || Qm === qX.DocumentType) && this.childNodes.some((mm => mm.RRNodeType === Qm))) throw new Error(`RRDomException: Failed to execute 'insertBefore' on 'RRNode': Only one ${Qm===qX.Element?"RRElement":"RRDoctype"} on RRDocument allowed.`);
        const am = yO(this, mm, xm);
        return am.parentElement = null, am
      }
      removeChild(mm) {
        return eO(this, mm)
      }
      open() {
        this.firstChild = null, this.lastChild = null
      }
      close() {}
      write(mm) {
        let xm;
        if ('<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "">' === mm ? xm = "-//W3C//DTD XHTML 1.0 Transitional//EN" : '<!DOCTYPE html PUBLIC "-//W3C//DTD HTML 4.0 Transitional//EN" "">' === mm && (xm = "-//W3C//DTD HTML 4.0 Transitional//EN"), xm) {
          const mm = this.createDocumentType("html", xm, "");
          this.open(), this.appendChild(mm)
        }
      }
      createDocument(mm, xm, Qm) {
        return new QO
      }
      createDocumentType(mm, xm, Qm) {
        const am = new aO(mm, xm, Qm);
        return am.ownerDocument = this, am
      }
      createElement(mm) {
        const xm = new XO(mm);
        return xm.ownerDocument = this, xm
      }
      createElementNS(mm, xm) {
        return this.createElement(xm)
      }
      createTextNode(mm) {
        const xm = new gO(mm);
        return xm.ownerDocument = this, xm
      }
      createComment(mm) {
        const xm = new YO(mm);
        return xm.ownerDocument = this, xm
      }
      createCDATASection(mm) {
        const xm = new vO(mm);
        return xm.ownerDocument = this, xm
      }
      toString() {
        return "RRDocument"
      }
    }
    class aO extends xO {
      constructor(mm, xm, Qm) {
        super(), ga(this, "nodeType", 10), ga(this, "RRNodeType", qX.DocumentType), ga(this, "name"), ga(this, "publicId"), ga(this, "systemId"), ga(this, "textContent", null), this.name = mm, this.publicId = xm, this.systemId = Qm, this.nodeName = mm
      }
      toString() {
        return "RRDocumentType"
      }
    }
    class XO extends xO {
      constructor(mm) {
        super(), ga(this, "nodeType", 1), ga(this, "RRNodeType", qX.Element), ga(this, "tagName"), ga(this, "attributes", {}), ga(this, "shadowRoot", null), ga(this, "scrollLeft"), ga(this, "scrollTop"), this.tagName = mm.toUpperCase(), this.nodeName = mm.toUpperCase()
      }
      get textContent() {
        let mm = "";
        return this.childNodes.forEach((xm => mm += xm.textContent)), mm
      }
      set textContent(mm) {
        this.firstChild = null, this.lastChild = null, this.appendChild(this.ownerDocument.createTextNode(mm))
      }
      get classList() {
        return new cO(this.attributes.class, (mm => {
          this.attributes.class = mm
        }))
      }
      get id() {
        return this.attributes.id || ""
      }
      get className() {
        return this.attributes.class || ""
      }
      get style() {
        const mm = this.attributes.style ? function(mm) {
            const xm = {},
              Qm = /:(.+)/;
            return mm.replace(/\/\*.*?\*\//g, "").split(/;(?![^(]*\))/g).forEach((function(mm) {
              if (mm) {
                const am = mm.split(Qm);
                am.length > 1 && (xm[RX(am[0].trim())] = am[1].trim())
              }
            })), xm
          }(this.attributes.style) : {},
          xm = /\B([A-Z])/g;
        return mm.setProperty = (Qm, am, Xm) => {
          if (xm.test(Qm)) return;
          const Om = RX(Qm);
          am ? mm[Om] = am : delete mm[Om], "important" === Xm && (mm[Om] += " !important"), this.attributes.style = zX(mm)
        }, mm.removeProperty = Qm => {
          if (xm.test(Qm)) return "";
          const am = RX(Qm),
            Xm = mm[am] || "";
          return delete mm[am], this.attributes.style = zX(mm), Xm
        }, mm
      }
      getAttribute(mm) {
        return void 0 === this.attributes[mm] ? null : this.attributes[mm]
      }
      setAttribute(mm, xm) {
        this.attributes[mm] = xm
      }
      setAttributeNS(mm, xm, Qm) {
        this.setAttribute(xm, Qm)
      }
      removeAttribute(mm) {
        delete this.attributes[mm]
      }
      appendChild(mm) {
        return KO(this, mm)
      }
      insertBefore(mm, xm) {
        return yO(this, mm, xm)
      }
      removeChild(mm) {
        return eO(this, mm)
      }
      attachShadow(mm) {
        const xm = this.ownerDocument.createElement("SHADOWROOT");
        return this.shadowRoot = xm, xm
      }
      dispatchEvent(mm) {
        return !0
      }
      toString() {
        let mm = "";
        for (const xm in this.attributes) mm += `${xm}="${this.attributes[xm]}" `;
        return `${this.tagName} ${mm}`
      }
    }
    class OO extends XO {
      constructor() {
        super(...arguments), ga(this, "currentTime"), ga(this, "volume"), ga(this, "paused"), ga(this, "muted"), ga(this, "playbackRate"), ga(this, "loop")
      }
      attachShadow(mm) {
        throw new Error("RRDomException: Failed to execute 'attachShadow' on 'RRElement': This RRElement does not support attachShadow")
      }
      play() {
        this.paused = !1
      }
      pause() {
        this.paused = !0
      }
    }
    class nO extends XO {
      constructor() {
        super(...arguments), ga(this, "tagName", "DIALOG"), ga(this, "nodeName", "DIALOG")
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
    class gO extends xO {
      constructor(mm) {
        super(), ga(this, "nodeType", 3), ga(this, "nodeName", "#text"), ga(this, "RRNodeType", qX.Text), ga(this, "data"), this.data = mm
      }
      get textContent() {
        return this.data
      }
      set textContent(mm) {
        this.data = mm
      }
      toString() {
        return `RRText text=${JSON.stringify(this.data)}`
      }
    }
    class YO extends xO {
      constructor(mm) {
        super(), ga(this, "nodeType", 8), ga(this, "nodeName", "#comment"), ga(this, "RRNodeType", qX.Comment), ga(this, "data"), this.data = mm
      }
      get textContent() {
        return this.data
      }
      set textContent(mm) {
        this.data = mm
      }
      toString() {
        return `RRComment text=${JSON.stringify(this.data)}`
      }
    }
    class vO extends xO {
      constructor(mm) {
        super(), ga(this, "nodeName", "#cdata-section"), ga(this, "nodeType", 4), ga(this, "RRNodeType", qX.CDATA), ga(this, "data"), this.data = mm
      }
      get textContent() {
        return this.data
      }
      set textContent(mm) {
        this.data = mm
      }
      toString() {
        return `RRCDATASection data=${JSON.stringify(this.data)}`
      }
    }
    class cO {
      constructor(mm, xm) {
        var Qm = this;
        if (ga(this, "onChange"), ga(this, "classes", []), ga(this, "add", (function() {
            for (var mm = arguments.length, xm = new Array(mm), am = 0; am < mm; am++) xm[am] = arguments[am];
            for (const Xm of xm) {
              const mm = String(Xm);
              Qm.classes.indexOf(mm) >= 0 || Qm.classes.push(mm)
            }
            Qm.onChange && Qm.onChange(Qm.classes.join(" "))
          })), ga(this, "remove", (function() {
            for (var mm = arguments.length, xm = new Array(mm), am = 0; am < mm; am++) xm[am] = arguments[am];
            Qm.classes = Qm.classes.filter((mm => -1 === xm.indexOf(mm))), Qm.onChange && Qm.onChange(Qm.classes.join(" "))
          })), mm) {
          const xm = mm.trim().split(/\s+/);
          this.classes.push(...xm)
        }
        this.onChange = xm
      }
    }

    function KO(mm, xm) {
      return xm.parentNode && xm.parentNode.removeChild(xm), mm.lastChild ? (mm.lastChild.nextSibling = xm, xm.previousSibling = mm.lastChild) : (mm.firstChild = xm, xm.previousSibling = null), mm.lastChild = xm, xm.nextSibling = null, xm.parentNode = mm, xm.parentElement = mm, xm.ownerDocument = mm.ownerDocument, xm
    }

    function yO(mm, xm, Qm) {
      if (!Qm) return KO(mm, xm);
      if (Qm.parentNode !== mm) throw new Error("Failed to execute 'insertBefore' on 'RRNode': The RRNode before which the new node is to be inserted is not a child of this RRNode.");
      return xm === Qm || (xm.parentNode && xm.parentNode.removeChild(xm), xm.previousSibling = Qm.previousSibling, Qm.previousSibling = xm, xm.nextSibling = Qm, xm.previousSibling ? xm.previousSibling.nextSibling = xm : mm.firstChild = xm, xm.parentElement = mm, xm.parentNode = mm, xm.ownerDocument = mm.ownerDocument), xm
    }

    function eO(mm, xm) {
      if (xm.parentNode !== mm) throw new Error("Failed to execute 'removeChild' on 'RRNode': The RRNode to be removed is not a child of this RRNode.");
      return xm.previousSibling ? xm.previousSibling.nextSibling = xm.nextSibling : mm.firstChild = xm.nextSibling, xm.nextSibling ? xm.nextSibling.previousSibling = xm.previousSibling : mm.lastChild = xm.previousSibling, xm.previousSibling = null, xm.nextSibling = null, xm.parentElement = null, xm.parentNode = null, xm
    }
    var FO = (mm => (mm[mm.PLACEHOLDER = 0] = "PLACEHOLDER", mm[mm.ELEMENT_NODE = 1] = "ELEMENT_NODE", mm[mm.ATTRIBUTE_NODE = 2] = "ATTRIBUTE_NODE", mm[mm.TEXT_NODE = 3] = "TEXT_NODE", mm[mm.CDATA_SECTION_NODE = 4] = "CDATA_SECTION_NODE", mm[mm.ENTITY_REFERENCE_NODE = 5] = "ENTITY_REFERENCE_NODE", mm[mm.ENTITY_NODE = 6] = "ENTITY_NODE", mm[mm.PROCESSING_INSTRUCTION_NODE = 7] = "PROCESSING_INSTRUCTION_NODE", mm[mm.COMMENT_NODE = 8] = "COMMENT_NODE", mm[mm.DOCUMENT_NODE = 9] = "DOCUMENT_NODE", mm[mm.DOCUMENT_TYPE_NODE = 10] = "DOCUMENT_TYPE_NODE", mm[mm.DOCUMENT_FRAGMENT_NODE = 11] = "DOCUMENT_FRAGMENT_NODE", mm))(FO || {});
    const bO = {
        svg: "http://www.w3.org/2000/svg",
        "xlink:href": "http://www.w3.org/1999/xlink",
        xmlns: "http://www.w3.org/2000/xmlns/"
      },
      VO = {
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
    let DO = null;

    function uO(mm, xm, Qm) {
      let am = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : xm.mirror || xm.ownerDocument.mirror;
      mm = function(mm, xm, Qm, am) {
          var Xm;
          Qm.afterAppend && !DO && (DO = new WeakSet, setTimeout((() => {
            DO = null
          }), 0));
          if (!JO(mm, xm)) {
            const Om = tO(xm, Qm.mirror, am);
            null == (Xm = mm.parentNode) || Xm.replaceChild(Om, mm), mm = Om
          }
          switch (xm.RRNodeType) {
            case qX.Document:
              if (!AO(mm, xm, Qm.mirror, am)) {
                const Xm = am.getMeta(xm);
                Xm && (Qm.mirror.removeNodeFromMap(mm), mm.close(), mm.open(), Qm.mirror.add(mm, Xm), null == DO || DO.add(mm))
              }
              break;
            case qX.Element: {
              const Xm = mm,
                Om = xm;
              switch (Om.tagName) {
                case "IFRAME": {
                  const Xm = mm.contentDocument;
                  if (!Xm) break;
                  uO(Xm, xm.contentDocument, Qm, am);
                  break
                }
              }
              Om.shadowRoot && (Xm.shadowRoot || Xm.attachShadow({
                  mode: "open"
                }), PO(Xm.shadowRoot, Om.shadowRoot, Qm, am)),
                function(mm, xm, Qm) {
                  const am = mm.attributes,
                    Xm = xm.attributes;
                  for (const nm in Xm) {
                    const am = Xm[nm],
                      gm = Qm.getMeta(xm);
                    if ((null == gm ? void 0 : gm.isSVG) && bO[nm]) mm.setAttributeNS(bO[nm], nm, am);
                    else if ("CANVAS" === xm.tagName && "rr_dataURL" === nm) {
                      const xm = document.createElement("img");
                      xm.src = am, xm.onload = () => {
                        const Qm = mm.getContext("2d");
                        Qm && Qm.drawImage(xm, 0, 0, xm.width, xm.height)
                      }
                    } else {
                      if ("IFRAME" === xm.tagName && "srcdoc" === nm) continue;
                      try {
                        mm.setAttribute(nm, am)
                      } catch (Om) {
                        console.warn(Om)
                      }
                    }
                  }
                  for (const {
                      name: nm
                    }
                    of Array.from(am)) nm in Xm || mm.removeAttribute(nm);
                  xm.scrollLeft && (mm.scrollLeft = xm.scrollLeft), xm.scrollTop && (mm.scrollTop = xm.scrollTop)
                }(Xm, Om, am);
              break
            }
          }
          return mm
        }(mm, xm, Qm, am), PO(mm, xm, Qm, am),
        function(mm, xm, Qm) {
          var am;
          switch (xm.RRNodeType) {
            case qX.Document: {
              const mm = xm.scrollData;
              mm && Qm.applyScroll(mm, !0);
              break
            }
            case qX.Element: {
              const am = mm,
                Om = xm;
              switch (Om.scrollData && Qm.applyScroll(Om.scrollData, !0), Om.inputData && Qm.applyInput(Om.inputData), Om.tagName) {
                case "AUDIO":
                case "VIDEO": {
                  const xm = mm,
                    Qm = Om;
                  void 0 !== Qm.paused && (Qm.paused ? xm.pause() : xm.play()), void 0 !== Qm.muted && (xm.muted = Qm.muted), void 0 !== Qm.volume && (xm.volume = Qm.volume), void 0 !== Qm.currentTime && (xm.currentTime = Qm.currentTime), void 0 !== Qm.playbackRate && (xm.playbackRate = Qm.playbackRate), void 0 !== Qm.loop && (xm.loop = Qm.loop);
                  break
                }
                case "CANVAS": {
                  const Xm = xm;
                  if (null !== Xm.rr_dataURL) {
                    const mm = document.createElement("img");
                    mm.onload = () => {
                      const xm = am.getContext("2d");
                      xm && xm.drawImage(mm, 0, 0, mm.width, mm.height)
                    }, mm.src = Xm.rr_dataURL
                  }
                  Xm.canvasMutations.forEach((xm => Qm.applyCanvas(xm.event, xm.mutation, mm)));
                  break
                }
                case "STYLE": {
                  const mm = am.sheet;
                  mm && xm.rules.forEach((xm => Qm.applyStyleSheetMutation(xm, mm)));
                  break
                }
                case "DIALOG": {
                  const mm = am,
                    xm = Om,
                    Qm = mm.open,
                    nm = mm.matches("dialog:modal"),
                    gm = xm.open,
                    Ym = xm.isModal,
                    cm = nm !== Ym,
                    Km = Qm !== gm;
                  if ((cm || Qm && Km) && mm.close(), gm && (Km || cm)) try {
                    Ym ? mm.showModal() : mm.show()
                  } catch (Xm) {
                    console.warn(Xm)
                  }
                  break
                }
              }
              break
            }
            case qX.Text:
            case qX.Comment:
            case qX.CDATA:
              mm.textContent !== xm.data && (mm.textContent = xm.data)
          }(null == DO ? void 0 : DO.has(mm)) && (DO.delete(mm), null == (am = Qm.afterAppend) || am.call(Qm, mm, Qm.mirror.getId(mm)))
        }(mm, xm, Qm)
    }

    function PO(mm, xm, Qm, am) {
      const Xm = Array.from(mm.childNodes),
        Om = xm.childNodes;
      if (0 === Xm.length && 0 === Om.length) return;
      let nm, gm, Ym = 0,
        cm = Xm.length - 1,
        Km = 0,
        ym = Om.length - 1,
        em = Xm[Ym],
        Fm = Xm[cm],
        bm = Om[Km],
        Vm = Om[ym];
      for (; Ym <= cm && Km <= ym;)
        if (void 0 === em) em = Xm[++Ym];
        else if (void 0 === Fm) Fm = Xm[--cm];
      else if (AO(em, bm, Qm.mirror, am)) em = Xm[++Ym], bm = Om[++Km];
      else if (AO(Fm, Vm, Qm.mirror, am)) Fm = Xm[--cm], Vm = Om[--ym];
      else if (AO(em, Vm, Qm.mirror, am)) {
        try {
          mm.insertBefore(em, Fm.nextSibling)
        } catch (Pm) {
          console.warn(Pm)
        }
        em = Xm[++Ym], Vm = Om[--ym]
      } else if (AO(Fm, bm, Qm.mirror, am)) {
        try {
          mm.insertBefore(Fm, em)
        } catch (Pm) {
          console.warn(Pm)
        }
        Fm = Xm[--cm], bm = Om[++Km]
      } else {
        if (!nm) {
          nm = {};
          for (let mm = Ym; mm <= cm; mm++) {
            const xm = Xm[mm];
            xm && Qm.mirror.hasNode(xm) && (nm[Qm.mirror.getId(xm)] = mm)
          }
        }
        gm = nm[am.getId(bm)];
        const xm = Xm[gm];
        if (void 0 !== gm && xm && AO(xm, bm, Qm.mirror, am)) {
          try {
            mm.insertBefore(xm, em)
          } catch (Pm) {
            console.warn(Pm)
          }
          Xm[gm] = void 0
        } else {
          const xm = tO(bm, Qm.mirror, am);
          "#document" === mm.nodeName && em && (xm.nodeType === xm.DOCUMENT_TYPE_NODE && em.nodeType === em.DOCUMENT_TYPE_NODE || xm.nodeType === xm.ELEMENT_NODE && em.nodeType === em.ELEMENT_NODE) && (mm.removeChild(em), Qm.mirror.removeNodeFromMap(em), em = Xm[++Ym]);
          try {
            mm.insertBefore(xm, em || null)
          } catch (Pm) {
            console.warn(Pm)
          }
        }
        bm = Om[++Km]
      }
      if (Ym > cm) {
        const xm = Om[ym + 1];
        let Xm = null;
        for (xm && (Xm = Qm.mirror.getNode(am.getId(xm))); Km <= ym; ++Km) {
          const xm = tO(Om[Km], Qm.mirror, am);
          try {
            mm.insertBefore(xm, Xm)
          } catch (Pm) {
            console.warn(Pm)
          }
        }
      } else if (Km > ym)
        for (; Ym <= cm; Ym++) {
          const xm = Xm[Ym];
          if (xm && xm.parentNode === mm) try {
            mm.removeChild(xm), Qm.mirror.removeNodeFromMap(xm)
          } catch (Pm) {
            console.warn(Pm)
          }
        }
      let Dm = mm.firstChild,
        um = xm.firstChild;
      for (; null !== Dm && null !== um;) uO(Dm, um, Qm, am), Dm = Dm.nextSibling, um = um.nextSibling
    }

    function tO(mm, xm, Qm) {
      const am = Qm.getId(mm),
        Xm = Qm.getMeta(mm);
      let Om = null;
      if (am > -1 && (Om = xm.getNode(am)), null !== Om && JO(Om, mm)) return Om;
      switch (mm.RRNodeType) {
        case qX.Document:
          Om = new Document;
          break;
        case qX.DocumentType:
          Om = document.implementation.createDocumentType(mm.name, mm.publicId, mm.systemId);
          break;
        case qX.Element: {
          let xm = mm.tagName.toLowerCase();
          xm = VO[xm] || xm, Om = Xm && "isSVG" in Xm && (null == Xm ? void 0 : Xm.isSVG) ? document.createElementNS(bO.svg, xm) : document.createElement(mm.tagName);
          break
        }
        case qX.Text:
          Om = document.createTextNode(mm.data);
          break;
        case qX.Comment:
          Om = document.createComment(mm.data);
          break;
        case qX.CDATA:
          Om = document.createCDATASection(mm.data)
      }
      Xm && xm.add(Om, {
        ...Xm
      });
      try {
        null == DO || DO.add(Om)
      } catch (nm) {}
      return Om
    }

    function JO(mm, xm) {
      return mm.nodeType === xm.nodeType && (mm.nodeType !== mm.ELEMENT_NODE || mm.tagName.toUpperCase() === xm.tagName)
    }

    function AO(mm, xm, Qm, am) {
      const Xm = Qm.getId(mm),
        Om = am.getId(xm);
      return -1 !== Xm && Xm === Om && JO(mm, xm)
    }
    class ZO extends QO {
      constructor(mm) {
        super(), ga(this, "UNSERIALIZED_STARTING_ID", -2), ga(this, "_unserializedId", this.UNSERIALIZED_STARTING_ID), ga(this, "mirror", new wO), ga(this, "scrollData", null), mm && (this.mirror = mm)
      }
      get unserializedId() {
        return this._unserializedId--
      }
      createDocument(mm, xm, Qm) {
        return new ZO
      }
      createDocumentType(mm, xm, Qm) {
        const am = new kO(mm, xm, Qm);
        return am.ownerDocument = this, am
      }
      createElement(mm) {
        const xm = mm.toUpperCase();
        let Qm;
        switch (xm) {
          case "AUDIO":
          case "VIDEO":
            Qm = new SO(xm);
            break;
          case "IFRAME":
            Qm = new sO(xm, this.mirror);
            break;
          case "CANVAS":
            Qm = new rO(xm);
            break;
          case "STYLE":
            Qm = new dO(xm);
            break;
          case "DIALOG":
            Qm = new TO(xm);
            break;
          default:
            Qm = new oO(xm)
        }
        return Qm.ownerDocument = this, Qm
      }
      createComment(mm) {
        const xm = new fO(mm);
        return xm.ownerDocument = this, xm
      }
      createCDATASection(mm) {
        const xm = new hO(mm);
        return xm.ownerDocument = this, xm
      }
      createTextNode(mm) {
        const xm = new GO(mm);
        return xm.ownerDocument = this, xm
      }
      destroyTree() {
        this.firstChild = null, this.lastChild = null, this.mirror.reset()
      }
      open() {
        super.open(), this._unserializedId = this.UNSERIALIZED_STARTING_ID
      }
    }
    const kO = aO;
    class oO extends XO {
      constructor() {
        super(...arguments), ga(this, "inputData", null), ga(this, "scrollData", null)
      }
    }
    class SO extends OO {}
    class TO extends nO {}
    class rO extends oO {
      constructor() {
        super(...arguments), ga(this, "rr_dataURL", null), ga(this, "canvasMutations", [])
      }
      getContext() {
        return null
      }
    }
    class dO extends oO {
      constructor() {
        super(...arguments), ga(this, "rules", [])
      }
    }
    class sO extends oO {
      constructor(mm, xm) {
        super(mm), ga(this, "contentDocument", new ZO), this.contentDocument.mirror = xm
      }
    }
    const GO = gO,
      fO = YO,
      hO = vO;

    function UO(mm, xm, Qm, am) {
      let Xm;
      switch (mm.nodeType) {
        case FO.DOCUMENT_NODE:
          am && "IFRAME" === am.nodeName ? Xm = am.contentDocument : (Xm = xm, Xm.compatMode = mm.compatMode);
          break;
        case FO.DOCUMENT_TYPE_NODE: {
          const Qm = mm;
          Xm = xm.createDocumentType(Qm.name, Qm.publicId, Qm.systemId);
          break
        }
        case FO.ELEMENT_NODE: {
          const Qm = mm,
            am = (Om = Qm) instanceof HTMLFormElement ? "FORM" : Om.tagName.toUpperCase();
          Xm = xm.createElement(am);
          const nm = Xm;
          for (const {
              name: mm,
              value: xm
            }
            of Array.from(Qm.attributes)) nm.attributes[mm] = xm;
          Qm.scrollLeft && (nm.scrollLeft = Qm.scrollLeft), Qm.scrollTop && (nm.scrollTop = Qm.scrollTop);
          break
        }
        case FO.TEXT_NODE:
          Xm = xm.createTextNode(mm.textContent || "");
          break;
        case FO.CDATA_SECTION_NODE:
          Xm = xm.createCDATASection(mm.data);
          break;
        case FO.COMMENT_NODE:
          Xm = xm.createComment(mm.textContent || "");
          break;
        case FO.DOCUMENT_FRAGMENT_NODE:
          Xm = am.attachShadow({
            mode: "open"
          });
          break;
        default:
          return null
      }
      var Om;
      let nm = Qm.getMeta(mm);
      return xm instanceof ZO && (nm || (nm = IO(Xm, xm.unserializedId), Qm.add(mm, nm)), xm.mirror.add(Xm, {
        ...nm
      })), Xm
    }

    function NO(mm) {
      let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new ca,
        Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new ZO;
      return function mm(am, Xm) {
        const Om = UO(am, Qm, xm, Xm);
        if (null !== Om)
          if ("IFRAME" !== (null == Xm ? void 0 : Xm.nodeName) && am.nodeType !== FO.DOCUMENT_FRAGMENT_NODE && (null == Xm || Xm.appendChild(Om), Om.parentNode = Xm, Om.parentElement = Xm), "IFRAME" === am.nodeName) {
            const xm = am.contentDocument;
            xm && mm(xm, Om)
          } else am.nodeType !== FO.DOCUMENT_NODE && am.nodeType !== FO.ELEMENT_NODE && am.nodeType !== FO.DOCUMENT_FRAGMENT_NODE || (am.nodeType === FO.ELEMENT_NODE && am.shadowRoot && mm(am.shadowRoot, Om), am.childNodes.forEach((xm => mm(xm, Om))))
      }(mm, null), Qm
    }
    class wO {
      constructor() {
        ga(this, "idNodeMap", new Map), ga(this, "nodeMetaMap", new WeakMap)
      }
      getId(mm) {
        var xm;
        if (!mm) return -1;
        return (null == (xm = this.getMeta(mm)) ? void 0 : xm.id) ?? -1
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
        this.idNodeMap.delete(xm), mm.childNodes && mm.childNodes.forEach((mm => this.removeNodeFromMap(mm)))
      }
      has(mm) {
        return this.idNodeMap.has(mm)
      }
      hasNode(mm) {
        return this.nodeMetaMap.has(mm)
      }
      add(mm, xm) {
        const Qm = xm.id;
        this.idNodeMap.set(Qm, mm), this.nodeMetaMap.set(mm, xm)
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
    }

    function IO(mm, xm) {
      switch (mm.RRNodeType) {
        case qX.Document:
          return {
            id: xm, type: mm.RRNodeType, childNodes: []
          };
        case qX.DocumentType: {
          const Qm = mm;
          return {
            id: xm,
            type: mm.RRNodeType,
            name: Qm.name,
            publicId: Qm.publicId,
            systemId: Qm.systemId
          }
        }
        case qX.Element:
          return {
            id: xm, type: mm.RRNodeType, tagName: mm.tagName.toLowerCase(), attributes: {}, childNodes: []
          };
        case qX.Text:
        case qX.Comment:
          return {
            id: xm, type: mm.RRNodeType, textContent: mm.textContent || ""
          };
        case qX.CDATA:
          return {
            id: xm, type: mm.RRNodeType, textContent: ""
          }
      }
    }
    const EO = {
        Node: ["childNodes", "parentNode", "parentElement", "textContent", "ownerDocument", "firstChild", "lastChild", "nextSibling", "previousSibling"],
        ShadowRoot: ["host", "styleSheets"],
        Element: ["shadowRoot", "querySelector", "querySelectorAll"],
        MutationObserver: []
      },
      BO = {
        Node: ["contains", "getRootNode"],
        ShadowRoot: ["getSelection"],
        Element: [],
        MutationObserver: ["constructor"]
      },
      pO = {},
      lO = {};

    function MO(mm) {
      if (pO[mm]) return pO[mm];
      const xm = globalThis[mm],
        Qm = xm.prototype,
        am = mm in EO ? EO[mm] : void 0,
        Xm = Boolean(am && am.every((mm => {
          var xm, am;
          return Boolean(null == (am = null == (xm = Object.getOwnPropertyDescriptor(Qm, mm)) ? void 0 : xm.get) ? void 0 : am.toString().includes("[native code]"))
        }))),
        Om = mm in BO ? BO[mm] : void 0,
        nm = Boolean(Om && Om.every((mm => {
          var xm;
          return "function" === typeof Qm[mm] && (null == (xm = Qm[mm]) ? void 0 : xm.toString().includes("[native code]"))
        })));
      if (Xm && nm && !globalThis.Zone) return pO[mm] = xm.prototype, xm.prototype;
      try {
        const am = document.createElement("iframe");
        am.style.display = "none", document.body.appendChild(am);
        const Xm = am.contentWindow;
        if (!Xm) return xm.prototype;
        const Om = Xm[mm].prototype;
        if (!Om) return am.remove(), Qm;
        const nm = navigator.userAgent;
        return nm.includes("Safari") && !nm.includes("Chrome") ? (am.classList.add("rr-block"), am.setAttribute("__rrwebUntaintedMutationObserver", ""), lO[mm] = () => am.remove()) : am.remove(), pO[mm] = Om
      } catch {
        return Qm
      }
    }
    const iO = {};

    function WO(mm, xm, Qm) {
      var am, Xm;
      const Om = null == (am = iO[mm]) ? void 0 : am[Qm];
      if (Om) return Om.call(xm);
      const nm = MO(mm),
        gm = null == (Xm = Object.getOwnPropertyDescriptor(nm, Qm)) ? void 0 : Xm.get;
      return gm ? ((iO[mm] || (iO[mm] = {}))[Qm] = gm, gm.call(xm)) : xm[Qm]
    }
    const jO = {};

    function qO(mm, xm, Qm) {
      const am = `${mm}.${String(Qm)}`;
      if (jO[am]) return jO[am].bind(xm);
      const Xm = MO(mm)[Qm];
      return "function" !== typeof Xm ? xm[Qm] : (jO[am] = Xm, Xm.bind(xm))
    }

    function zO() {
      return [MO("MutationObserver").constructor, lO.MutationObserver ?? (() => {})]
    }
    let LO = Date.now;

    function CO(mm, xm, Qm) {
      try {
        if (!(xm in mm)) return () => {};
        const am = mm[xm],
          Xm = Qm(am);
        return "function" === typeof Xm && (Xm.prototype = Xm.prototype || {}, Object.defineProperties(Xm, {
          __rrweb_original__: {
            enumerable: !1,
            value: am
          }
        })), mm[xm] = Xm, () => {
          mm[xm] = am
        }
      } catch {
        return () => {}
      }
    }
    /[1-9][0-9]{12}/.test(Date.now().toString()) || (LO = () => (new Date).getTime());
    const RO = {
      ownerDocument: function(mm) {
        return WO("Node", mm, "ownerDocument")
      },
      childNodes: function(mm) {
        return WO("Node", mm, "childNodes")
      },
      parentNode: function(mm) {
        return WO("Node", mm, "parentNode")
      },
      parentElement: function(mm) {
        return WO("Node", mm, "parentElement")
      },
      textContent: function(mm) {
        return WO("Node", mm, "textContent")
      },
      firstChild: function(mm) {
        return WO("Node", mm, "firstChild")
      },
      lastChild: function(mm) {
        return WO("Node", mm, "lastChild")
      },
      nextSibling: function(mm) {
        return WO("Node", mm, "nextSibling")
      },
      previousSibling: function(mm) {
        return WO("Node", mm, "previousSibling")
      },
      contains: function(mm, xm) {
        return qO("Node", mm, "contains")(xm)
      },
      getRootNode: function(mm) {
        return qO("Node", mm, "getRootNode")()
      },
      host: function(mm) {
        return mm && "host" in mm ? WO("ShadowRoot", mm, "host") : null
      },
      styleSheets: function(mm) {
        return mm.styleSheets
      },
      shadowRoot: function(mm) {
        return mm && "shadowRoot" in mm ? WO("Element", mm, "shadowRoot") : null
      },
      querySelector: function(mm, xm) {
        return WO("Element", mm, "querySelector")(xm)
      },
      querySelectorAll: function(mm, xm) {
        return WO("Element", mm, "querySelectorAll")(xm)
      },
      nowTimestamp: LO,
      mutationObserverCtor: zO,
      patch: CO
    };

    function HO(mm, xm) {
      let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : document;
      const am = {
        capture: !0,
        passive: !0
      };
      return Qm.addEventListener(mm, xm, am), () => Qm.removeEventListener(mm, xm, am)
    }
    const mn = "Please stop import mirror directly. Instead of that,\r\nnow you can use replayer.getMirror() to access the mirror instance of a replayer,\r\nor you can use record.mirror to access the mirror instance during recording.";
    let xn = {
      map: {},
      getId: () => (console.error(mn), -1),
      getNode: () => (console.error(mn), null),
      removeNodeFromMap() {
        console.error(mn)
      },
      has: () => (console.error(mn), !1),
      reset() {
        console.error(mn)
      }
    };

    function Qn(mm, xm) {
      let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        am = null,
        Xm = 0;
      return function() {
        for (var Om = arguments.length, nm = new Array(Om), gm = 0; gm < Om; gm++) nm[gm] = arguments[gm];
        const Ym = Date.now();
        Xm || !1 !== Qm.leading || (Xm = Ym);
        const cm = xm - (Ym - Xm),
          Km = this;
        cm <= 0 || cm > xm ? (am && (clearTimeout(am), am = null), Xm = Ym, mm.apply(Km, nm)) : am || !1 === Qm.trailing || (am = setTimeout((() => {
          Xm = !1 === Qm.leading ? 0 : Date.now(), am = null, mm.apply(Km, nm)
        }), cm))
      }
    }

    function an(mm, xm, Qm, am) {
      let Xm = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : window;
      const Om = Xm.Object.getOwnPropertyDescriptor(mm, xm);
      return Xm.Object.defineProperty(mm, xm, am ? Qm : {
        set(mm) {
          setTimeout((() => {
            Qm.set.call(this, mm)
          }), 0), Om && Om.set && Om.set.call(this, mm)
        }
      }), () => an(mm, xm, Om || {}, !0)
    }

    function Xn(mm) {
      var xm, Qm, am, Xm;
      const Om = mm.document;
      return {
        left: Om.scrollingElement ? Om.scrollingElement.scrollLeft : void 0 !== mm.pageXOffset ? mm.pageXOffset : Om.documentElement.scrollLeft || (null == Om ? void 0 : Om.body) && (null == (xm = RO.parentElement(Om.body)) ? void 0 : xm.scrollLeft) || (null == (Qm = null == Om ? void 0 : Om.body) ? void 0 : Qm.scrollLeft) || 0,
        top: Om.scrollingElement ? Om.scrollingElement.scrollTop : void 0 !== mm.pageYOffset ? mm.pageYOffset : (null == Om ? void 0 : Om.documentElement.scrollTop) || (null == Om ? void 0 : Om.body) && (null == (am = RO.parentElement(Om.body)) ? void 0 : am.scrollTop) || (null == (Xm = null == Om ? void 0 : Om.body) ? void 0 : Xm.scrollTop) || 0
      }
    }

    function On() {
      return window.innerHeight || document.documentElement && document.documentElement.clientHeight || document.body && document.body.clientHeight
    }

    function nn() {
      return window.innerWidth || document.documentElement && document.documentElement.clientWidth || document.body && document.body.clientWidth
    }

    function gn(mm) {
      if (!mm) return null;
      return mm.nodeType === mm.ELEMENT_NODE ? mm : RO.parentElement(mm)
    }

    function Yn(mm, xm, Qm, am) {
      if (!mm) return !1;
      const Xm = gn(mm);
      if (!Xm) return !1;
      try {
        if ("string" === typeof xm) {
          if (Xm.classList.contains(xm)) return !0;
          if (am && null !== Xm.closest("." + xm)) return !0
        } else if (Xx(Xm, xm, am)) return !0
      } catch (Om) {}
      if (Qm) {
        if (Xm.matches(Qm)) return !0;
        if (am && null !== Xm.closest(Qm)) return !0
      }
      return !1
    }

    function vn(mm, xm) {
      return -1 !== xm.getId(mm)
    }

    function cn(mm, xm, Qm) {
      return !("TITLE" !== mm.tagName || !Qm.headTitleMutations) || -2 === xm.getId(mm)
    }

    function Kn(mm, xm) {
      if (Am(mm)) return !1;
      const Qm = xm.getId(mm);
      if (!xm.has(Qm)) return !0;
      const am = RO.parentNode(mm);
      return (!am || am.nodeType !== mm.DOCUMENT_NODE) && (!am || Kn(am, xm))
    }

    function yn(mm) {
      return Boolean(mm.changedTouches)
    }

    function en() {
      let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
      "NodeList" in mm && !mm.NodeList.prototype.forEach && (mm.NodeList.prototype.forEach = Array.prototype.forEach), "DOMTokenList" in mm && !mm.DOMTokenList.prototype.forEach && (mm.DOMTokenList.prototype.forEach = Array.prototype.forEach)
    }

    function Fn(mm) {
      const xm = {},
        Qm = (mm, Qm) => {
          const am = {
            value: mm,
            parent: Qm,
            children: []
          };
          return xm[mm.node.id] = am, am
        },
        am = [];
      for (const Xm of mm) {
        const {
          nextId: mm,
          parentId: Om
        } = Xm;
        if (mm && mm in xm) {
          const Om = xm[mm];
          if (Om.parent) {
            const mm = Om.parent.children.indexOf(Om);
            Om.parent.children.splice(mm, 0, Qm(Xm, Om.parent))
          } else {
            const mm = am.indexOf(Om);
            am.splice(mm, 0, Qm(Xm, null))
          }
        } else if (Om in xm) {
          const mm = xm[Om];
          mm.children.push(Qm(Xm, mm))
        } else am.push(Qm(Xm, null))
      }
      return am
    }

    function bn(mm, xm) {
      xm(mm.value);
      for (let Qm = mm.children.length - 1; Qm >= 0; Qm--) bn(mm.children[Qm], xm)
    }

    function Vn(mm, xm) {
      return Boolean("IFRAME" === mm.nodeName && xm.getMeta(mm))
    }

    function Dn(mm, xm) {
      return Boolean("LINK" === mm.nodeName && mm.nodeType === mm.ELEMENT_NODE && mm.getAttribute && "stylesheet" === mm.getAttribute("rel") && xm.getMeta(mm))
    }

    function un(mm, xm) {
      var Qm, am;
      const Xm = null == (am = null == (Qm = mm.ownerDocument) ? void 0 : Qm.defaultView) ? void 0 : am.frameElement;
      if (!Xm || Xm === xm) return {
        x: 0,
        y: 0,
        relativeScale: 1,
        absoluteScale: 1
      };
      const Om = Xm.getBoundingClientRect(),
        nm = un(Xm, xm),
        gm = Om.height / Xm.clientHeight;
      return {
        x: Om.x * nm.relativeScale + nm.x,
        y: Om.y * nm.relativeScale + nm.y,
        relativeScale: gm,
        absoluteScale: nm.absoluteScale * gm
      }
    }

    function Pn(mm) {
      return !!mm && (mm instanceof xO && "shadowRoot" in mm ? Boolean(mm.shadowRoot) : Boolean(RO.shadowRoot(mm)))
    }

    function tn(mm, xm) {
      const Qm = null == mm ? void 0 : mm[xm[0]];
      return Qm ? 1 === xm.length ? Qm : tn(Qm.cssRules, xm.slice(1)) : null
    }

    function Jn(mm) {
      const xm = [...mm],
        Qm = xm.pop();
      return {
        positions: xm,
        index: Qm
      }
    }

    function An(mm) {
      const xm = new Set,
        Qm = [];
      for (let am = mm.length; am--;) {
        const Xm = mm[am];
        xm.has(Xm.id) || (Qm.push(Xm), xm.add(Xm.id))
      }
      return Qm
    }
    "undefined" !== typeof window && window.Proxy && window.Reflect && (xn = new Proxy(xn, {
      get: (mm, xm, Qm) => ("map" === xm && console.error(mn), Reflect.get(mm, xm, Qm))
    }));
    class Zn {
      constructor() {
        Om(this, "id", 1), Om(this, "styleIDMap", new WeakMap), Om(this, "idStyleMap", new Map)
      }
      getId(mm) {
        return this.styleIDMap.get(mm) ?? -1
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
    }

    function kn(mm) {
      var xm;
      let Qm = null;
      return "getRootNode" in mm && (null == (xm = RO.getRootNode(mm)) ? void 0 : xm.nodeType) === Node.DOCUMENT_FRAGMENT_NODE && RO.host(RO.getRootNode(mm)) && (Qm = RO.host(RO.getRootNode(mm))), Qm
    }

    function Sn(mm) {
      let xm, Qm = mm;
      for (; xm = kn(Qm);) Qm = xm;
      return Qm
    }

    function Tn(mm) {
      const xm = RO.ownerDocument(mm);
      if (!xm) return !1;
      const Qm = Sn(mm);
      return RO.contains(xm, Qm)
    }

    function rn(mm) {
      const xm = RO.ownerDocument(mm);
      return !!xm && (RO.contains(xm, mm) || Tn(mm))
    }
    Symbol.toStringTag;
    var dn = (mm => (mm[mm.DomContentLoaded = 0] = "DomContentLoaded", mm[mm.Load = 1] = "Load", mm[mm.FullSnapshot = 2] = "FullSnapshot", mm[mm.IncrementalSnapshot = 3] = "IncrementalSnapshot", mm[mm.Meta = 4] = "Meta", mm[mm.Custom = 5] = "Custom", mm[mm.Plugin = 6] = "Plugin", mm[mm.Asset = 7] = "Asset", mm))(dn || {}),
      sn = (mm => (mm[mm.Mutation = 0] = "Mutation", mm[mm.MouseMove = 1] = "MouseMove", mm[mm.MouseInteraction = 2] = "MouseInteraction", mm[mm.Scroll = 3] = "Scroll", mm[mm.ViewportResize = 4] = "ViewportResize", mm[mm.Input = 5] = "Input", mm[mm.TouchMove = 6] = "TouchMove", mm[mm.MediaInteraction = 7] = "MediaInteraction", mm[mm.StyleSheetRule = 8] = "StyleSheetRule", mm[mm.CanvasMutation = 9] = "CanvasMutation", mm[mm.Font = 10] = "Font", mm[mm.Log = 11] = "Log", mm[mm.Drag = 12] = "Drag", mm[mm.StyleDeclaration = 13] = "StyleDeclaration", mm[mm.Selection = 14] = "Selection", mm[mm.AdoptedStyleSheet = 15] = "AdoptedStyleSheet", mm[mm.CustomElement = 16] = "CustomElement", mm))(sn || {}),
      Gn = (mm => (mm[mm.MouseUp = 0] = "MouseUp", mm[mm.MouseDown = 1] = "MouseDown", mm[mm.Click = 2] = "Click", mm[mm.ContextMenu = 3] = "ContextMenu", mm[mm.DblClick = 4] = "DblClick", mm[mm.Focus = 5] = "Focus", mm[mm.Blur = 6] = "Blur", mm[mm.TouchStart = 7] = "TouchStart", mm[mm.TouchMove_Departed = 8] = "TouchMove_Departed", mm[mm.TouchEnd = 9] = "TouchEnd", mm[mm.TouchCancel = 10] = "TouchCancel", mm))(Gn || {}),
      fn = (mm => (mm[mm.Mouse = 0] = "Mouse", mm[mm.Pen = 1] = "Pen", mm[mm.Touch = 2] = "Touch", mm))(fn || {}),
      hn = (mm => (mm[mm["2D"] = 0] = "2D", mm[mm.WebGL = 1] = "WebGL", mm[mm.WebGL2 = 2] = "WebGL2", mm))(hn || {}),
      Un = (mm => (mm[mm.Play = 0] = "Play", mm[mm.Pause = 1] = "Pause", mm[mm.Seeked = 2] = "Seeked", mm[mm.VolumeChange = 3] = "VolumeChange", mm[mm.RateChange = 4] = "RateChange", mm))(Un || {}),
      Nn = (mm => (mm.Start = "start", mm.Pause = "pause", mm.Resume = "resume", mm.Resize = "resize", mm.Finish = "finish", mm.FullsnapshotRebuilded = "fullsnapshot-rebuilded", mm.LoadStylesheetStart = "load-stylesheet-start", mm.LoadStylesheetEnd = "load-stylesheet-end", mm.SkipStart = "skip-start", mm.SkipEnd = "skip-end", mm.MouseInteraction = "mouse-interaction", mm.EventCast = "event-cast", mm.CustomEvent = "custom-event", mm.Flush = "flush", mm.StateChange = "state-change", mm.PlayBack = "play-back", mm.Destroy = "destroy", mm))(Nn || {}),
      wn = (mm => (mm[mm.Document = 0] = "Document", mm[mm.DocumentType = 1] = "DocumentType", mm[mm.Element = 2] = "Element", mm[mm.Text = 3] = "Text", mm[mm.CDATA = 4] = "CDATA", mm[mm.Comment = 5] = "Comment", mm))(wn || {});
    const In = (mm, xm) => `${mm}@${xm}`;
    class En {
      constructor() {
        Om(this, "frozen", !1), Om(this, "locked", !1), Om(this, "texts", []), Om(this, "attributes", []), Om(this, "attributeMap", new WeakMap), Om(this, "removes", []), Om(this, "mapRemoves", []), Om(this, "movedMap", {}), Om(this, "addedSet", new Set), Om(this, "movedSet", new Set), Om(this, "droppedSet", new Set), Om(this, "removesSubTreeCache", new Set), Om(this, "mutationCb"), Om(this, "blockClass"), Om(this, "blockSelector"), Om(this, "maskTextClass"), Om(this, "maskTextSelector"), Om(this, "inlineStylesheet"), Om(this, "maskInputOptions"), Om(this, "maskTextFn"), Om(this, "maskInputFn"), Om(this, "keepIframeSrcFn"), Om(this, "recordCanvas"), Om(this, "inlineImages"), Om(this, "slimDOMOptions"), Om(this, "dataURLOptions"), Om(this, "doc"), Om(this, "mirror"), Om(this, "iframeManager"), Om(this, "stylesheetManager"), Om(this, "shadowDomManager"), Om(this, "canvasManager"), Om(this, "processedNodeManager"), Om(this, "unattachedDoc"), Om(this, "processMutations", (mm => {
          mm.forEach(this.processMutation), this.emit()
        })), Om(this, "emit", (() => {
          if (this.frozen || this.locked) return;
          const mm = [],
            xm = new Set;
          for (; this.mapRemoves.length;) this.mirror.removeNodeFromMap(this.mapRemoves.shift());
          for (const ym of this.movedSet) {
            const mm = RO.parentNode(ym);
            this.removesSubTreeCache.has(mm) && !this.movedSet.has(mm) || this.addedSet.add(ym)
          }
          let Qm = null,
            am = null,
            Xm = -1,
            Om = null,
            nm = !1;
          const gm = new Set,
            Ym = this.addedSet.values();
          let cm = Ym.next();
          for (; this.addedSet.size;) {
            if (null !== Qm && this.addedSet.has(RO.previousSibling(Qm))) Om = Qm, Qm = RO.previousSibling(Qm);
            else {
              for (this.addedSet.has(cm.value) || (cm = Ym.next()), Qm = cm.value; am = RO.parentNode(Qm), this.addedSet.has(am);) Qm = am;
              if (gm.has(am)) am = null;
              else if (am) {
                if (rn(am) ? (nm = pn(this.droppedSet, am) || this.removesSubTreeCache.has(am), nm && pn(this.movedSet, Qm) && (nm = !1)) : nm = !0, this.addedSet.has(RO.lastChild(am))) Qm = RO.lastChild(am), Om = null;
                else
                  for (; Om = RO.nextSibling(Qm), this.addedSet.has(Om);) Qm = Om;
                if (Xm = Am(am) ? this.mirror.getId(kn(Qm)) : this.mirror.getId(am), -1 === Xm && am.nodeType === Node.DOCUMENT_FRAGMENT_NODE) {
                  const mm = RO.host(am);
                  Xm = this.mirror.getId(mm)
                }
              }
            }
            if (this.addedSet.delete(Qm), !am || -1 === Xm) {
              gm.add(Qm);
              continue
            }
            if (nm) {
              this.droppedSet.add(Qm);
              continue
            }
            let Km = !1;
            if (Qm.nodeType === Node.TEXT_NODE) {
              const mm = am.tagName;
              if ("TEXTAREA" === mm) continue;
              "STYLE" === mm && xm.has(Xm) && (Km = !0)
            }
            let ym = Om ? this.mirror.getId(Om) : null;
            for (; - 2 === ym;) Om = Om && RO.nextSibling(Om), ym = Om && this.mirror.getId(Om);
            if (-1 === ym) {
              console.warn("Couldn't record new node. Couldn't find mirror id for nextSibling:", Om), Qm = null;
              continue
            }
            const em = vx(Qm, {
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
              onSerialize: mm => {
                Vn(mm, this.mirror) && this.iframeManager.addIframe(mm), Dn(mm, this.mirror) && this.stylesheetManager.trackLinkElement(mm), Pn(Qm) && this.shadowDomManager.addShadowRoot(RO.shadowRoot(Qm), this.doc)
              },
              onIframeLoad: (mm, xm) => {
                this.iframeManager.attachIframe(mm, xm), this.shadowDomManager.observeAttachShadow(mm)
              },
              onStylesheetLoad: (mm, xm) => {
                this.stylesheetManager.attachLinkElement(mm, xm)
              },
              cssCaptured: Km
            });
            em && (mm.push({
              parentId: Xm,
              nextId: ym,
              node: em
            }), xm.add(em.id))
          }
          const Km = {
            texts: this.texts.map((mm => {
              const xm = mm.node,
                Qm = RO.parentNode(xm);
              return Qm && "TEXTAREA" === Qm.tagName && this.genTextAreaValueMutation(Qm), {
                id: this.mirror.getId(xm),
                value: mm.value
              }
            })).filter((mm => !xm.has(mm.id))).filter((mm => this.mirror.has(mm.id))),
            attributes: this.attributes.map((mm => {
              const {
                attributes: xm
              } = mm;
              if ("string" === typeof xm.style) {
                const Qm = JSON.stringify(mm.styleDiff),
                  am = JSON.stringify(mm._unchangedStyles);
                Qm.length < xm.style.length && (Qm + am).split("var(").length === xm.style.split("var(").length && (xm.style = mm.styleDiff)
              }
              return {
                id: this.mirror.getId(mm.node),
                attributes: xm
              }
            })).filter((mm => !xm.has(mm.id))).filter((mm => this.mirror.has(mm.id))),
            removes: this.removes,
            adds: mm
          };
          (Km.texts.length || Km.attributes.length || Km.removes.length || Km.adds.length) && (this.texts = [], this.attributes = [], this.attributeMap = new WeakMap, this.removes = [], this.addedSet = new Set, this.movedSet = new Set, this.droppedSet = new Set, this.removesSubTreeCache = new Set, this.movedMap = {}, this.mutationCb(Km))
        })), Om(this, "genTextAreaValueMutation", (mm => {
          let xm = this.attributeMap.get(mm);
          xm || (xm = {
            node: mm,
            attributes: {},
            styleDiff: {},
            _unchangedStyles: {}
          }, this.attributes.push(xm), this.attributeMap.set(mm, xm));
          const Qm = Array.from(RO.childNodes(mm), (mm => RO.textContent(mm) || "")).join("");
          xm.attributes.value = rm({
            element: mm,
            maskInputOptions: this.maskInputOptions,
            tagName: mm.tagName,
            type: Gm(mm),
            value: Qm,
            maskInputFn: this.maskInputFn
          })
        })), Om(this, "processMutation", (mm => {
          if (!cn(mm.target, this.mirror, this.slimDOMOptions)) switch (mm.type) {
            case "characterData": {
              const xm = RO.textContent(mm.target);
              Yn(mm.target, this.blockClass, this.blockSelector, !1) || xm === mm.oldValue || this.texts.push({
                value: Ox(mm.target, this.maskTextClass, this.maskTextSelector, !0) && xm ? this.maskTextFn ? this.maskTextFn(xm, gn(mm.target)) : xm.replace(/[\S]/g, "*") : xm,
                node: mm.target
              });
              break
            }
            case "attributes": {
              const Qm = mm.target,
                am = dm(Qm.tagName);
              let Xm = mm.attributeName,
                Om = mm.target.getAttribute(Xm);
              if ("value" === Xm) {
                const mm = Gm(Qm);
                Om = rm({
                  element: Qm,
                  maskInputOptions: this.maskInputOptions,
                  tagName: Qm.tagName,
                  type: mm,
                  value: Om,
                  maskInputFn: this.maskInputFn
                })
              }
              if (Yn(mm.target, this.blockClass, this.blockSelector, !1) || Om === mm.oldValue) return;
              let nm = this.attributeMap.get(mm.target);
              if ("iframe" === am && "src" === Xm && !this.keepIframeSrcFn(Om)) {
                if (Qm.contentDocument) return;
                Xm = "rr_src"
              }
              if (nm || (nm = {
                  node: mm.target,
                  attributes: {},
                  styleDiff: {},
                  _unchangedStyles: {}
                }, this.attributes.push(nm), this.attributeMap.set(mm.target, nm)), "type" === Xm && "input" === am && "password" === (mm.oldValue || "").toLowerCase() && Qm.setAttribute("data-rr-is-password", "true"), !ax(am, Xm))
                if (nm.attributes[Xm] = Qx(this.doc, am, dm(Xm), Om), "style" === Xm) {
                  if (!this.unattachedDoc) try {
                    this.unattachedDoc = document.implementation.createHTMLDocument()
                  } catch (xm) {
                    this.unattachedDoc = this.doc
                  }
                  const am = this.unattachedDoc.createElement("span");
                  mm.oldValue && am.setAttribute("style", mm.oldValue);
                  for (const mm of Array.from(Qm.style)) {
                    const xm = Qm.style.getPropertyValue(mm),
                      Xm = Qm.style.getPropertyPriority(mm);
                    xm !== am.style.getPropertyValue(mm) || Xm !== am.style.getPropertyPriority(mm) ? nm.styleDiff[mm] = "" === Xm ? xm : [xm, Xm] : nm._unchangedStyles[mm] = [xm, Xm]
                  }
                  for (const mm of Array.from(am.style)) "" === Qm.style.getPropertyValue(mm) && (nm.styleDiff[mm] = !1)
                } else "open" === Xm && "DIALOG" === Qm.tagName && (Qm.matches("dialog:modal") ? nm.attributes.rr_open_mode = "modal" : nm.attributes.rr_open_mode = "non-modal");
              break
            }
            case "childList":
              if (Yn(mm.target, this.blockClass, this.blockSelector, !0)) return;
              if ("TEXTAREA" === mm.target.tagName) return void this.genTextAreaValueMutation(mm.target);
              mm.addedNodes.forEach((xm => this.genAdds(xm, mm.target))), mm.removedNodes.forEach((xm => {
                const Qm = this.mirror.getId(xm),
                  am = Am(mm.target) ? this.mirror.getId(RO.host(mm.target)) : this.mirror.getId(mm.target);
                Yn(mm.target, this.blockClass, this.blockSelector, !1) || cn(xm, this.mirror, this.slimDOMOptions) || !vn(xm, this.mirror) || (this.addedSet.has(xm) ? (Bn(this.addedSet, xm), this.droppedSet.add(xm)) : this.addedSet.has(mm.target) && -1 === Qm || Kn(mm.target, this.mirror) || (this.movedSet.has(xm) && this.movedMap[In(Qm, am)] ? Bn(this.movedSet, xm) : (this.removes.push({
                  parentId: am,
                  id: Qm,
                  isShadow: !(!Am(mm.target) || !Zm(mm.target)) || void 0
                }), function(mm, xm) {
                  const Qm = [mm];
                  for (; Qm.length;) {
                    const mm = Qm.pop();
                    xm.has(mm) || (xm.add(mm), RO.childNodes(mm).forEach((mm => Qm.push(mm))))
                  }
                }(xm, this.removesSubTreeCache))), this.mapRemoves.push(xm))
              }))
          }
        })), Om(this, "genAdds", ((mm, xm) => {
          if (!this.processedNodeManager.inOtherBuffer(mm, this) && !this.addedSet.has(mm) && !this.movedSet.has(mm)) {
            if (this.mirror.hasNode(mm)) {
              if (cn(mm, this.mirror, this.slimDOMOptions)) return;
              this.movedSet.add(mm);
              let Qm = null;
              xm && this.mirror.hasNode(xm) && (Qm = this.mirror.getId(xm)), Qm && -1 !== Qm && (this.movedMap[In(this.mirror.getId(mm), Qm)] = !0)
            } else this.addedSet.add(mm), this.droppedSet.delete(mm);
            Yn(mm, this.blockClass, this.blockSelector, !1) || (RO.childNodes(mm).forEach((mm => this.genAdds(mm))), Pn(mm) && RO.childNodes(RO.shadowRoot(mm)).forEach((xm => {
              this.processedNodeManager.add(xm, this), this.genAdds(xm, mm)
            })))
          }
        }))
      }
      init(mm) {
        ["mutationCb", "blockClass", "blockSelector", "maskTextClass", "maskTextSelector", "inlineStylesheet", "maskInputOptions", "maskTextFn", "maskInputFn", "keepIframeSrcFn", "recordCanvas", "inlineImages", "slimDOMOptions", "dataURLOptions", "doc", "mirror", "iframeManager", "stylesheetManager", "shadowDomManager", "canvasManager", "processedNodeManager"].forEach((xm => {
          this[xm] = mm[xm]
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

    function Bn(mm, xm) {
      mm.delete(xm), RO.childNodes(xm).forEach((xm => Bn(mm, xm)))
    }

    function pn(mm, xm) {
      return 0 !== mm.size && Mn(mm, xm)
    }

    function Mn(mm, xm) {
      if (mm.has(xm)) return !0;
      const Qm = RO.parentNode(xm);
      return !!Qm && Mn(mm, Qm)
    }
    let Wn;
    const jn = mm => {
        if (!Wn) return mm;
        return function() {
          try {
            return mm(...arguments)
          } catch (xm) {
            if (Wn && !0 === Wn(xm)) return;
            throw xm
          }
        }
      },
      qn = [];

    function zn(mm) {
      try {
        if ("composedPath" in mm) {
          const xm = mm.composedPath();
          if (xm.length) return xm[0]
        } else if ("path" in mm && mm.path.length) return mm.path[0]
      } catch {}
      return mm && mm.target
    }

    function Ln(mm, xm) {
      const Qm = new En;
      qn.push(Qm), Qm.init(mm);
      const [am, Xm] = zO(), Om = new am(jn(Qm.processMutations.bind(Qm)));
      return Om.observe(xm, {
        attributes: !0,
        attributeOldValue: !0,
        characterData: !0,
        characterDataOldValue: !0,
        childList: !0,
        subtree: !0
      }), [Om, Xm]
    }

    function Cn(mm) {
      let {
        mouseInteractionCb: xm,
        doc: Qm,
        mirror: am,
        blockClass: Xm,
        blockSelector: Om,
        sampling: nm
      } = mm;
      if (!1 === nm.mouseInteraction) return () => {};
      const gm = !0 === nm.mouseInteraction || void 0 === nm.mouseInteraction ? {} : nm.mouseInteraction,
        Ym = [];
      let cm = null;
      return Object.keys(Gn).filter((mm => Number.isNaN(Number(mm)) && !mm.endsWith("_Departed") && !1 !== gm[mm])).forEach((mm => {
        let nm = dm(mm);
        const gm = (mm => Qm => {
          const nm = zn(Qm);
          if (Yn(nm, Xm, Om, !0)) return;
          let gm = null,
            Ym = mm;
          if ("pointerType" in Qm) {
            switch (Qm.pointerType) {
              case "mouse":
                gm = fn.Mouse;
                break;
              case "touch":
                gm = fn.Touch;
                break;
              case "pen":
                gm = fn.Pen
            }
            gm === fn.Touch ? Gn[mm] === Gn.MouseDown ? Ym = "TouchStart" : Gn[mm] === Gn.MouseUp && (Ym = "TouchEnd") : fn.Pen
          } else yn(Qm) && (gm = fn.Touch);
          null !== gm ? (cm = gm, (Ym.startsWith("Touch") && gm === fn.Touch || Ym.startsWith("Mouse") && gm === fn.Mouse) && (gm = null)) : Gn[mm] === Gn.Click && (gm = cm, cm = null);
          const Km = yn(Qm) ? Qm.changedTouches[0] : Qm;
          if (!Km) return;
          const ym = am.getId(nm),
            {
              clientX: em,
              clientY: Fm
            } = Km;
          jn(xm)({
            type: Gn[Ym],
            id: ym,
            x: em,
            y: Fm,
            ...null !== gm && {
              pointerType: gm
            }
          })
        })(mm);
        if (window.PointerEvent) switch (Gn[mm]) {
          case Gn.MouseDown:
          case Gn.MouseUp:
            nm = nm.replace("mouse", "pointer");
            break;
          case Gn.TouchStart:
          case Gn.TouchEnd:
            return
        }
        Ym.push(HO(nm, gm, Qm))
      })), jn((() => {
        Ym.forEach((mm => mm()))
      }))
    }

    function Rn(mm) {
      let {
        scrollCb: xm,
        doc: Qm,
        mirror: am,
        blockClass: Xm,
        blockSelector: Om,
        sampling: nm
      } = mm;
      const gm = jn(Qn(jn((mm => {
        const nm = zn(mm);
        if (!nm || Yn(nm, Xm, Om, !0)) return;
        const gm = am.getId(nm);
        if (nm === Qm && Qm.defaultView) {
          const mm = Xn(Qm.defaultView);
          xm({
            id: gm,
            x: mm.left,
            y: mm.top
          })
        } else xm({
          id: gm,
          x: nm.scrollLeft,
          y: nm.scrollTop
        })
      })), nm.scroll || 100));
      return HO("scroll", gm, Qm)
    }
    const Hn = ["INPUT", "TEXTAREA", "SELECT"],
      mg = new WeakMap;

    function xg(mm) {
      return function mm(xm, Qm) {
        if (Og("CSSGroupingRule") && xm.parentRule instanceof CSSGroupingRule || Og("CSSMediaRule") && xm.parentRule instanceof CSSMediaRule || Og("CSSSupportsRule") && xm.parentRule instanceof CSSSupportsRule || Og("CSSConditionRule") && xm.parentRule instanceof CSSConditionRule) {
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

    function Qg(mm, xm, Qm) {
      let am, Xm;
      return mm ? (mm.ownerNode ? am = xm.getId(mm.ownerNode) : Xm = Qm.getId(mm), {
        styleId: Xm,
        id: am
      }) : {}
    }

    function ag(mm, xm) {
      let {
        mirror: Qm,
        stylesheetManager: am
      } = mm;
      var Xm, Om, nm;
      let gm = null;
      gm = "#document" === xm.nodeName ? Qm.getId(xm) : Qm.getId(RO.host(xm));
      const Ym = "#document" === xm.nodeName ? null == (Xm = xm.defaultView) ? void 0 : Xm.Document : null == (nm = null == (Om = xm.ownerDocument) ? void 0 : Om.defaultView) ? void 0 : nm.ShadowRoot,
        cm = (null == Ym ? void 0 : Ym.prototype) ? Object.getOwnPropertyDescriptor(null == Ym ? void 0 : Ym.prototype, "adoptedStyleSheets") : void 0;
      return null !== gm && -1 !== gm && Ym && cm ? (Object.defineProperty(xm, "adoptedStyleSheets", {
        configurable: cm.configurable,
        enumerable: cm.enumerable,
        get() {
          var mm;
          return null == (mm = cm.get) ? void 0 : mm.call(this)
        },
        set(mm) {
          var xm;
          const Qm = null == (xm = cm.set) ? void 0 : xm.call(this, mm);
          if (null !== gm && -1 !== gm) try {
            am.adoptStyleSheets(mm, gm)
          } catch (Xm) {}
          return Qm
        }
      }), jn((() => {
        Object.defineProperty(xm, "adoptedStyleSheets", {
          configurable: cm.configurable,
          enumerable: cm.enumerable,
          get: cm.get,
          set: cm.set
        })
      }))) : () => {}
    }

    function Xg(mm) {
      let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const Qm = mm.doc.defaultView;
      if (!Qm) return () => {};
      let am;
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
      let Xm = () => {};
      mm.recordDOM && ([am, Xm] = Ln(mm, mm.doc));
      const Om = function(mm) {
          let {
            mousemoveCb: xm,
            sampling: Qm,
            doc: am,
            mirror: Xm
          } = mm;
          if (!1 === Qm.mousemove) return () => {};
          const Om = "number" === typeof Qm.mousemove ? Qm.mousemove : 50,
            nm = "number" === typeof Qm.mousemoveCallback ? Qm.mousemoveCallback : 500;
          let gm, Ym = [];
          const cm = Qn(jn((mm => {
              const Qm = Date.now() - gm;
              xm(Ym.map((mm => (mm.timeOffset -= Qm, mm))), mm), Ym = [], gm = null
            })), nm),
            Km = jn(Qn(jn((mm => {
              const xm = zn(mm),
                {
                  clientX: Qm,
                  clientY: am
                } = yn(mm) ? mm.changedTouches[0] : mm;
              gm || (gm = LO()), Ym.push({
                x: Qm,
                y: am,
                id: Xm.getId(xm),
                timeOffset: LO() - gm
              }), cm("undefined" !== typeof DragEvent && mm instanceof DragEvent ? sn.Drag : mm instanceof MouseEvent ? sn.MouseMove : sn.TouchMove)
            })), Om, {
              trailing: !1
            })),
            ym = [HO("mousemove", Km, am), HO("touchmove", Km, am), HO("drag", Km, am)];
          return jn((() => {
            ym.forEach((mm => mm()))
          }))
        }(mm),
        nm = Cn(mm),
        gm = Rn(mm),
        Ym = function(mm, xm) {
          let {
            viewportResizeCb: Qm
          } = mm, {
            win: am
          } = xm, Xm = -1, Om = -1;
          return HO("resize", jn(Qn(jn((() => {
            const mm = On(),
              xm = nn();
            Xm === mm && Om === xm || (Qm({
              width: Number(xm),
              height: Number(mm)
            }), Xm = mm, Om = xm)
          })), 200)), am)
        }(mm, {
          win: Qm
        }),
        cm = function(mm) {
          let {
            inputCb: xm,
            doc: Qm,
            mirror: am,
            blockClass: Xm,
            blockSelector: Om,
            ignoreClass: nm,
            ignoreSelector: gm,
            maskInputOptions: Ym,
            maskInputFn: cm,
            sampling: Km,
            userTriggeredOnInput: ym
          } = mm;

          function em(mm) {
            let xm = zn(mm);
            const am = mm.isTrusted,
              Km = xm && xm.tagName;
            if (xm && "OPTION" === Km && (xm = RO.parentElement(xm)), !xm || !Km || Hn.indexOf(Km) < 0 || Yn(xm, Xm, Om, !0)) return;
            if (xm.classList.contains(nm) || gm && xm.matches(gm)) return;
            let em = xm.value,
              bm = !1;
            const Vm = Gm(xm) || "";
            "radio" === Vm || "checkbox" === Vm ? bm = xm.checked : (Ym[Km.toLowerCase()] || Ym[Vm]) && (em = rm({
              element: xm,
              maskInputOptions: Ym,
              tagName: Km,
              type: Vm,
              value: em,
              maskInputFn: cm
            })), Fm(xm, ym ? {
              text: em,
              isChecked: bm,
              userTriggered: am
            } : {
              text: em,
              isChecked: bm
            });
            const Dm = xm.name;
            "radio" === Vm && Dm && bm && Qm.querySelectorAll(`input[type="radio"][name="${Dm}"]`).forEach((mm => {
              if (mm !== xm) {
                const xm = mm.value;
                Fm(mm, ym ? {
                  text: xm,
                  isChecked: !bm,
                  userTriggered: !1
                } : {
                  text: xm,
                  isChecked: !bm
                })
              }
            }))
          }

          function Fm(mm, Qm) {
            const Xm = mg.get(mm);
            if (!Xm || Xm.text !== Qm.text || Xm.isChecked !== Qm.isChecked) {
              mg.set(mm, Qm);
              const Xm = am.getId(mm);
              jn(xm)({
                ...Qm,
                id: Xm
              })
            }
          }
          const bm = ("last" === Km.input ? ["change"] : ["input", "change"]).map((mm => HO(mm, jn(em), Qm))),
            Vm = Qm.defaultView;
          if (!Vm) return () => {
            bm.forEach((mm => mm()))
          };
          const Dm = Vm.Object.getOwnPropertyDescriptor(Vm.HTMLInputElement.prototype, "value"),
            um = [
              [Vm.HTMLInputElement.prototype, "value"],
              [Vm.HTMLInputElement.prototype, "checked"],
              [Vm.HTMLSelectElement.prototype, "value"],
              [Vm.HTMLTextAreaElement.prototype, "value"],
              [Vm.HTMLSelectElement.prototype, "selectedIndex"],
              [Vm.HTMLOptionElement.prototype, "selected"]
            ];
          return Dm && Dm.set && bm.push(...um.map((mm => an(mm[0], mm[1], {
            set() {
              jn(em)({
                target: this,
                isTrusted: !1
              })
            }
          }, !1, Vm)))), jn((() => {
            bm.forEach((mm => mm()))
          }))
        }(mm),
        Km = function(mm) {
          let {
            mediaInteractionCb: xm,
            blockClass: Qm,
            blockSelector: am,
            mirror: Xm,
            sampling: Om,
            doc: nm
          } = mm;
          const gm = jn((mm => Qn(jn((Om => {
              const nm = zn(Om);
              if (!nm || Yn(nm, Qm, am, !0)) return;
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
            Ym = [HO("play", gm(Un.Play), nm), HO("pause", gm(Un.Pause), nm), HO("seeked", gm(Un.Seeked), nm), HO("volumechange", gm(Un.VolumeChange), nm), HO("ratechange", gm(Un.RateChange), nm)];
          return jn((() => {
            Ym.forEach((mm => mm()))
          }))
        }(mm);
      let ym = () => {},
        em = () => {},
        Fm = () => {},
        bm = () => {};
      mm.recordDOM && (ym = function(mm, xm) {
        let {
          styleSheetRuleCb: Qm,
          mirror: am,
          stylesheetManager: Xm
        } = mm, {
          win: Om
        } = xm;
        if (!Om.CSSStyleSheet || !Om.CSSStyleSheet.prototype) return () => {};
        const nm = Om.CSSStyleSheet.prototype.insertRule;
        Om.CSSStyleSheet.prototype.insertRule = new Proxy(nm, {
          apply: jn(((mm, xm, Om) => {
            const [nm, gm] = Om, {
              id: Ym,
              styleId: cm
            } = Qg(xm, am, Xm.styleMirror);
            return (Ym && -1 !== Ym || cm && -1 !== cm) && Qm({
              id: Ym,
              styleId: cm,
              adds: [{
                rule: nm,
                index: gm
              }]
            }), mm.apply(xm, Om)
          }))
        }), Om.CSSStyleSheet.prototype.addRule = function(mm, xm) {
          let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.cssRules.length;
          const am = `${mm} { ${xm} }`;
          return Om.CSSStyleSheet.prototype.insertRule.apply(this, [am, Qm])
        };
        const gm = Om.CSSStyleSheet.prototype.deleteRule;
        let Ym, cm;
        Om.CSSStyleSheet.prototype.deleteRule = new Proxy(gm, {
          apply: jn(((mm, xm, Om) => {
            const [nm] = Om, {
              id: gm,
              styleId: Ym
            } = Qg(xm, am, Xm.styleMirror);
            return (gm && -1 !== gm || Ym && -1 !== Ym) && Qm({
              id: gm,
              styleId: Ym,
              removes: [{
                index: nm
              }]
            }), mm.apply(xm, Om)
          }))
        }), Om.CSSStyleSheet.prototype.removeRule = function(mm) {
          return Om.CSSStyleSheet.prototype.deleteRule.apply(this, [mm])
        }, Om.CSSStyleSheet.prototype.replace && (Ym = Om.CSSStyleSheet.prototype.replace, Om.CSSStyleSheet.prototype.replace = new Proxy(Ym, {
          apply: jn(((mm, xm, Om) => {
            const [nm] = Om, {
              id: gm,
              styleId: Ym
            } = Qg(xm, am, Xm.styleMirror);
            return (gm && -1 !== gm || Ym && -1 !== Ym) && Qm({
              id: gm,
              styleId: Ym,
              replace: nm
            }), mm.apply(xm, Om)
          }))
        })), Om.CSSStyleSheet.prototype.replaceSync && (cm = Om.CSSStyleSheet.prototype.replaceSync, Om.CSSStyleSheet.prototype.replaceSync = new Proxy(cm, {
          apply: jn(((mm, xm, Om) => {
            const [nm] = Om, {
              id: gm,
              styleId: Ym
            } = Qg(xm, am, Xm.styleMirror);
            return (gm && -1 !== gm || Ym && -1 !== Ym) && Qm({
              id: gm,
              styleId: Ym,
              replaceSync: nm
            }), mm.apply(xm, Om)
          }))
        }));
        const Km = {};
        ng("CSSGroupingRule") ? Km.CSSGroupingRule = Om.CSSGroupingRule : (ng("CSSMediaRule") && (Km.CSSMediaRule = Om.CSSMediaRule), ng("CSSConditionRule") && (Km.CSSConditionRule = Om.CSSConditionRule), ng("CSSSupportsRule") && (Km.CSSSupportsRule = Om.CSSSupportsRule));
        const ym = {};
        return Object.entries(Km).forEach((mm => {
          let [xm, Om] = mm;
          ym[xm] = {
            insertRule: Om.prototype.insertRule,
            deleteRule: Om.prototype.deleteRule
          }, Om.prototype.insertRule = new Proxy(ym[xm].insertRule, {
            apply: jn(((mm, xm, Om) => {
              const [nm, gm] = Om, {
                id: Ym,
                styleId: cm
              } = Qg(xm.parentStyleSheet, am, Xm.styleMirror);
              return (Ym && -1 !== Ym || cm && -1 !== cm) && Qm({
                id: Ym,
                styleId: cm,
                adds: [{
                  rule: nm,
                  index: [...xg(xm), gm || 0]
                }]
              }), mm.apply(xm, Om)
            }))
          }), Om.prototype.deleteRule = new Proxy(ym[xm].deleteRule, {
            apply: jn(((mm, xm, Om) => {
              const [nm] = Om, {
                id: gm,
                styleId: Ym
              } = Qg(xm.parentStyleSheet, am, Xm.styleMirror);
              return (gm && -1 !== gm || Ym && -1 !== Ym) && Qm({
                id: gm,
                styleId: Ym,
                removes: [{
                  index: [...xg(xm), nm]
                }]
              }), mm.apply(xm, Om)
            }))
          })
        })), jn((() => {
          Om.CSSStyleSheet.prototype.insertRule = nm, Om.CSSStyleSheet.prototype.deleteRule = gm, Ym && (Om.CSSStyleSheet.prototype.replace = Ym), cm && (Om.CSSStyleSheet.prototype.replaceSync = cm), Object.entries(Km).forEach((mm => {
            let [xm, Qm] = mm;
            Qm.prototype.insertRule = ym[xm].insertRule, Qm.prototype.deleteRule = ym[xm].deleteRule
          }))
        }))
      }(mm, {
        win: Qm
      }), em = ag(mm, mm.doc), Fm = function(mm, xm) {
        let {
          styleDeclarationCb: Qm,
          mirror: am,
          ignoreCSSAttributes: Xm,
          stylesheetManager: Om
        } = mm, {
          win: nm
        } = xm;
        const gm = nm.CSSStyleDeclaration.prototype.setProperty;
        nm.CSSStyleDeclaration.prototype.setProperty = new Proxy(gm, {
          apply: jn(((mm, xm, nm) => {
            var Ym;
            const [cm, Km, ym] = nm;
            if (Xm.has(cm)) return gm.apply(xm, [cm, Km, ym]);
            const {
              id: em,
              styleId: Fm
            } = Qg(null == (Ym = xm.parentRule) ? void 0 : Ym.parentStyleSheet, am, Om.styleMirror);
            return (em && -1 !== em || Fm && -1 !== Fm) && Qm({
              id: em,
              styleId: Fm,
              set: {
                property: cm,
                value: Km,
                priority: ym
              },
              index: xg(xm.parentRule)
            }), mm.apply(xm, nm)
          }))
        });
        const Ym = nm.CSSStyleDeclaration.prototype.removeProperty;
        return nm.CSSStyleDeclaration.prototype.removeProperty = new Proxy(Ym, {
          apply: jn(((mm, xm, nm) => {
            var gm;
            const [cm] = nm;
            if (Xm.has(cm)) return Ym.apply(xm, [cm]);
            const {
              id: Km,
              styleId: ym
            } = Qg(null == (gm = xm.parentRule) ? void 0 : gm.parentStyleSheet, am, Om.styleMirror);
            return (Km && -1 !== Km || ym && -1 !== ym) && Qm({
              id: Km,
              styleId: ym,
              remove: {
                property: cm
              },
              index: xg(xm.parentRule)
            }), mm.apply(xm, nm)
          }))
        }), jn((() => {
          nm.CSSStyleDeclaration.prototype.setProperty = gm, nm.CSSStyleDeclaration.prototype.removeProperty = Ym
        }))
      }(mm, {
        win: Qm
      }), mm.collectFonts && (bm = function(mm) {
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
            buffer: "string" !== typeof xm,
            descriptors: Qm,
            fontSource: "string" === typeof xm ? xm : JSON.stringify(Array.from(new Uint8Array(xm)))
          }), am
        };
        const gm = CO(Qm.fonts, "add", (function(mm) {
          return function(Qm) {
            return setTimeout(jn((() => {
              const mm = Om.get(Qm);
              mm && (xm(mm), Om.delete(Qm))
            })), 0), mm.apply(this, [Qm])
          }
        }));
        return Xm.push((() => {
          am.FontFace = nm
        })), Xm.push(gm), jn((() => {
          Xm.forEach((mm => mm()))
        }))
      }(mm)));
      const Vm = function(mm) {
          const {
            doc: xm,
            mirror: Qm,
            blockClass: am,
            blockSelector: Xm,
            selectionCb: Om
          } = mm;
          let nm = !0;
          const gm = jn((() => {
            const mm = xm.getSelection();
            if (!mm || nm && (null == mm ? void 0 : mm.isCollapsed)) return;
            nm = mm.isCollapsed || !1;
            const gm = [],
              Ym = mm.rangeCount || 0;
            for (let xm = 0; xm < Ym; xm++) {
              const Om = mm.getRangeAt(xm),
                {
                  startContainer: nm,
                  startOffset: Ym,
                  endContainer: cm,
                  endOffset: Km
                } = Om;
              Yn(nm, am, Xm, !0) || Yn(cm, am, Xm, !0) || gm.push({
                start: Qm.getId(nm),
                startOffset: Ym,
                end: Qm.getId(cm),
                endOffset: Km
              })
            }
            Om({
              iy: gm
            })
          }));
          return gm(), HO("selectionchange", gm)
        }(mm),
        Dm = function(mm) {
          let {
            doc: xm,
            customElementCb: Qm
          } = mm;
          const am = xm.defaultView;
          return am && am.customElements ? CO(am.customElements, "define", (function(mm) {
            return function(xm, am, Xm) {
              try {
                Qm({
                  define: {
                    name: xm
                  }
                })
              } catch (Om) {
                console.warn(`Custom element callback failed for ${xm}`)
              }
              return mm.apply(this, [xm, am, Xm])
            }
          })) : () => {}
        }(mm),
        um = [];
      for (const Pm of mm.plugins) um.push(Pm.observer(Pm.callback, Qm, Pm.options));
      return jn((() => {
        qn.forEach((mm => mm.reset())), null == am || am.disconnect(), Xm(), Om(), nm(), gm(), Ym(), cm(), Km(), ym(), em(), Fm(), bm(), Vm(), Dm(), um.forEach((mm => mm()))
      }))
    }

    function Og(mm) {
      return "undefined" !== typeof window[mm]
    }

    function ng(mm) {
      return Boolean("undefined" !== typeof window[mm] && window[mm].prototype && "insertRule" in window[mm].prototype && "deleteRule" in window[mm].prototype)
    }
    class gg {
      constructor(mm) {
        Om(this, "iframeIdToRemoteIdMap", new WeakMap), Om(this, "iframeRemoteIdToIdMap", new WeakMap), this.generateIdFn = mm
      }
      getId(mm, xm, Qm, am) {
        const Xm = Qm || this.getIdToRemoteIdMap(mm),
          Om = am || this.getRemoteIdToIdMap(mm);
        let nm = Xm.get(xm);
        return nm || (nm = this.generateIdFn(), Xm.set(xm, nm), Om.set(nm, xm)), nm
      }
      getIds(mm, xm) {
        const Qm = this.getIdToRemoteIdMap(mm),
          am = this.getRemoteIdToIdMap(mm);
        return xm.map((xm => this.getId(mm, xm, Qm, am)))
      }
      getRemoteId(mm, xm, Qm) {
        const am = Qm || this.getRemoteIdToIdMap(mm);
        if ("number" !== typeof xm) return xm;
        const Xm = am.get(xm);
        return Xm || -1
      }
      getRemoteIds(mm, xm) {
        const Qm = this.getRemoteIdToIdMap(mm);
        return xm.map((xm => this.getRemoteId(mm, xm, Qm)))
      }
      reset(mm) {
        if (!mm) return this.iframeIdToRemoteIdMap = new WeakMap, void(this.iframeRemoteIdToIdMap = new WeakMap);
        this.iframeIdToRemoteIdMap.delete(mm), this.iframeRemoteIdToIdMap.delete(mm)
      }
      getIdToRemoteIdMap(mm) {
        let xm = this.iframeIdToRemoteIdMap.get(mm);
        return xm || (xm = new Map, this.iframeIdToRemoteIdMap.set(mm, xm)), xm
      }
      getRemoteIdToIdMap(mm) {
        let xm = this.iframeRemoteIdToIdMap.get(mm);
        return xm || (xm = new Map, this.iframeRemoteIdToIdMap.set(mm, xm)), xm
      }
    }
    class Yg {
      constructor(mm) {
        Om(this, "iframes", new WeakMap), Om(this, "crossOriginIframeMap", new WeakMap), Om(this, "crossOriginIframeMirror", new gg(jm)), Om(this, "crossOriginIframeStyleMirror"), Om(this, "crossOriginIframeRootIdMap", new WeakMap), Om(this, "mirror"), Om(this, "mutationCb"), Om(this, "wrappedEmit"), Om(this, "loadListener"), Om(this, "stylesheetManager"), Om(this, "recordCrossOriginIframes"), this.mutationCb = mm.mutationCb, this.wrappedEmit = mm.wrappedEmit, this.stylesheetManager = mm.stylesheetManager, this.recordCrossOriginIframes = mm.recordCrossOriginIframes, this.crossOriginIframeStyleMirror = new gg(this.stylesheetManager.styleMirror.generateId.bind(this.stylesheetManager.styleMirror)), this.mirror = mm.mirror, this.recordCrossOriginIframes && window.addEventListener("message", this.handleMessage.bind(this))
      }
      addIframe(mm) {
        this.iframes.set(mm, !0), mm.contentWindow && this.crossOriginIframeMap.set(mm.contentWindow, mm)
      }
      addLoadListener(mm) {
        this.loadListener = mm
      }
      attachIframe(mm, xm) {
        var Qm, am;
        this.mutationCb({
          adds: [{
            parentId: this.mirror.getId(mm),
            nextId: null,
            node: xm
          }],
          removes: [],
          texts: [],
          attributes: [],
          isAttachIframe: !0
        }), this.recordCrossOriginIframes && (null == (Qm = mm.contentWindow) || Qm.addEventListener("message", this.handleMessage.bind(this))), null == (am = this.loadListener) || am.call(this, mm), mm.contentDocument && mm.contentDocument.adoptedStyleSheets && mm.contentDocument.adoptedStyleSheets.length > 0 && this.stylesheetManager.adoptStyleSheets(mm.contentDocument.adoptedStyleSheets, this.mirror.getId(mm.contentDocument))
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
        var Qm;
        switch (xm.type) {
          case dn.FullSnapshot: {
            this.crossOriginIframeMirror.reset(mm), this.crossOriginIframeStyleMirror.reset(mm), this.replaceIdOnNode(xm.data.node, mm);
            const Qm = xm.data.node.id;
            return this.crossOriginIframeRootIdMap.set(mm, Qm), this.patchRootIdOnNode(xm.data.node, Qm), {
              timestamp: xm.timestamp,
              type: dn.IncrementalSnapshot,
              data: {
                source: sn.Mutation,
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
          case dn.Meta:
          case dn.Load:
          case dn.DomContentLoaded:
            return !1;
          case dn.Plugin:
            return xm;
          case dn.Custom:
            return this.replaceIds(xm.data.payload, mm, ["id", "parentId", "previousId", "nextId"]), xm;
          case dn.IncrementalSnapshot:
            switch (xm.data.source) {
              case sn.Mutation:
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
              case sn.Drag:
              case sn.TouchMove:
              case sn.MouseMove:
                return xm.data.positions.forEach((xm => {
                  this.replaceIds(xm, mm, ["id"])
                })), xm;
              case sn.ViewportResize:
                return !1;
              case sn.MediaInteraction:
              case sn.MouseInteraction:
              case sn.Scroll:
              case sn.CanvasMutation:
              case sn.Input:
                return this.replaceIds(xm.data, mm, ["id"]), xm;
              case sn.StyleSheetRule:
              case sn.StyleDeclaration:
                return this.replaceIds(xm.data, mm, ["id"]), this.replaceStyleIds(xm.data, mm, ["styleId"]), xm;
              case sn.Font:
                return xm;
              case sn.Selection:
                return xm.data.iy.forEach((xm => {
                  this.replaceIds(xm, mm, ["start", "end"])
                })), xm;
              case sn.AdoptedStyleSheet:
                return this.replaceIds(xm.data, mm, ["id"]), this.replaceStyleIds(xm.data, mm, ["styleIds"]), null == (Qm = xm.data.styles) || Qm.forEach((xm => {
                  this.replaceStyleIds(xm, mm, ["styleId"])
                })), xm
            }
        }
        return !1
      }
      replace(mm, xm, Qm, am) {
        for (const Xm of am)(Array.isArray(xm[Xm]) || "number" === typeof xm[Xm]) && (Array.isArray(xm[Xm]) ? xm[Xm] = mm.getIds(Qm, xm[Xm]) : xm[Xm] = mm.getId(Qm, xm[Xm]));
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
        mm.type === wn.Document || mm.rootId || (mm.rootId = xm), "childNodes" in mm && mm.childNodes.forEach((mm => {
          this.patchRootIdOnNode(mm, xm)
        }))
      }
    }
    class vg {
      constructor(mm) {
        Om(this, "shadowDoms", new WeakSet), Om(this, "mutationCb"), Om(this, "scrollCb"), Om(this, "bypassOptions"), Om(this, "mirror"), Om(this, "restoreHandlers", []), this.mutationCb = mm.mutationCb, this.scrollCb = mm.scrollCb, this.bypassOptions = mm.bypassOptions, this.mirror = mm.mirror, this.init()
      }
      init() {
        this.reset(), this.patchAttachShadow(Element, document)
      }
      addShadowRoot(mm, xm) {
        if (!Zm(mm)) return;
        if (this.shadowDoms.has(mm)) return;
        this.shadowDoms.add(mm);
        const [Qm] = Ln({
          ...this.bypassOptions,
          doc: xm,
          mutationCb: this.mutationCb,
          mirror: this.mirror,
          shadowDomManager: this
        }, mm);
        this.restoreHandlers.push((() => Qm.disconnect())), this.restoreHandlers.push(Rn({
          ...this.bypassOptions,
          scrollCb: this.scrollCb,
          doc: mm,
          mirror: this.mirror
        })), setTimeout((() => {
          mm.adoptedStyleSheets && mm.adoptedStyleSheets.length > 0 && this.bypassOptions.stylesheetManager.adoptStyleSheets(mm.adoptedStyleSheets, this.mirror.getId(RO.host(mm))), this.restoreHandlers.push(ag({
            mirror: this.mirror,
            stylesheetManager: this.bypassOptions.stylesheetManager
          }, mm))
        }), 0)
      }
      observeAttachShadow(mm) {
        mm.contentWindow && mm.contentDocument && this.patchAttachShadow(mm.contentWindow.Element, mm.contentDocument)
      }
      patchAttachShadow(mm, xm) {
        const Qm = this;
        this.restoreHandlers.push(CO(mm.prototype, "attachShadow", (function(mm) {
          return function(am) {
            const Xm = mm.call(this, am),
              Om = RO.shadowRoot(this);
            return Om && rn(this) && Qm.addShadowRoot(Om, xm), Xm
          }
        })))
      }
      reset() {
        this.restoreHandlers.forEach((mm => {
          try {
            mm()
          } catch (xm) {}
        })), this.restoreHandlers = [], this.shadowDoms = new WeakSet
      }
    }
    for (var cg = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", Kg = "undefined" === typeof Uint8Array ? [] : new Uint8Array(256), yg = 0; yg < 64; yg++) Kg[cg.charCodeAt(yg)] = yg;
    const eg = new Map;
    const Fg = (mm, xm, Qm) => {
      if (!mm || !Dg(mm, xm) && "object" !== typeof mm) return;
      const am = function(mm, xm) {
        let Qm = eg.get(mm);
        return Qm || (Qm = new Map, eg.set(mm, Qm)), Qm.has(xm) || Qm.set(xm, []), Qm.get(xm)
      }(Qm, mm.constructor.name);
      let Xm = am.indexOf(mm);
      return -1 === Xm && (Xm = am.length, am.push(mm)), Xm
    };

    function bg(mm, xm, Qm) {
      if (mm instanceof Array) return mm.map((mm => bg(mm, xm, Qm)));
      if (null === mm) return mm;
      if (mm instanceof Float32Array || mm instanceof Float64Array || mm instanceof Int32Array || mm instanceof Uint32Array || mm instanceof Uint8Array || mm instanceof Uint16Array || mm instanceof Int16Array || mm instanceof Int8Array || mm instanceof Uint8ClampedArray) {
        return {
          rr_type: mm.constructor.name,
          args: [Object.values(mm)]
        }
      }
      if (mm instanceof ArrayBuffer) {
        return {
          rr_type: mm.constructor.name,
          base64: function(mm) {
            var xm, Qm = new Uint8Array(mm),
              am = Qm.length,
              Xm = "";
            for (xm = 0; xm < am; xm += 3) Xm += cg[Qm[xm] >> 2], Xm += cg[(3 & Qm[xm]) << 4 | Qm[xm + 1] >> 4], Xm += cg[(15 & Qm[xm + 1]) << 2 | Qm[xm + 2] >> 6], Xm += cg[63 & Qm[xm + 2]];
            return am % 3 === 2 ? Xm = Xm.substring(0, Xm.length - 1) + "=" : am % 3 === 1 && (Xm = Xm.substring(0, Xm.length - 2) + "=="), Xm
          }(mm)
        }
      }
      if (mm instanceof DataView) {
        return {
          rr_type: mm.constructor.name,
          args: [bg(mm.buffer, xm, Qm), mm.byteOffset, mm.byteLength]
        }
      }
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
        return {
          rr_type: "HTMLImageElement",
          src: mm.toDataURL()
        }
      }
      if (mm instanceof ImageData) {
        return {
          rr_type: mm.constructor.name,
          args: [bg(mm.data, xm, Qm), mm.width, mm.height]
        }
      }
      if (Dg(mm, xm) || "object" === typeof mm) {
        return {
          rr_type: mm.constructor.name,
          index: Fg(mm, xm, Qm)
        }
      }
      return mm
    }
    const Vg = (mm, xm, Qm) => mm.map((mm => bg(mm, xm, Qm))),
      Dg = (mm, xm) => {
        const Qm = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject", "WebGLVertexArrayObjectOES"].filter((mm => "function" === typeof xm[mm]));
        return Boolean(Qm.find((Qm => mm instanceof xm[Qm])))
      };

    function ug(mm, xm, Qm, am) {
      const Xm = [];
      try {
        const Om = CO(mm.HTMLCanvasElement.prototype, "getContext", (function(mm) {
          return function(Xm) {
            for (var Om = arguments.length, nm = new Array(Om > 1 ? Om - 1 : 0), gm = 1; gm < Om; gm++) nm[gm - 1] = arguments[gm];
            if (!Yn(this, xm, Qm, !0)) {
              const mm = function(mm) {
                return "experimental-webgl" === mm ? "webgl" : mm
              }(Xm);
              if ("__context" in this || (this.__context = mm), am && ["webgl", "webgl2"].includes(mm))
                if (nm[0] && "object" === typeof nm[0]) {
                  const mm = nm[0];
                  mm.preserveDrawingBuffer || (mm.preserveDrawingBuffer = !0)
                } else nm.splice(0, 1, {
                  preserveDrawingBuffer: !0
                })
            }
            return mm.apply(this, [Xm, ...nm])
          }
        }));
        Xm.push(Om)
      } catch {
        console.error("failed to patch HTMLCanvasElement.prototype.getContext")
      }
      return () => {
        Xm.forEach((mm => mm()))
      }
    }

    function Pg(mm, xm, Qm, am, Xm, Om) {
      const nm = [],
        gm = Object.getOwnPropertyNames(mm);
      for (const Ym of gm)
        if (!["isContextLost", "canvas", "drawingBufferWidth", "drawingBufferHeight"].includes(Ym)) try {
          if ("function" !== typeof mm[Ym]) continue;
          const gm = CO(mm, Ym, (function(mm) {
            return function() {
              for (var nm = arguments.length, gm = new Array(nm), cm = 0; cm < nm; cm++) gm[cm] = arguments[cm];
              const Km = mm.apply(this, gm);
              if (Fg(Km, Om, this), "tagName" in this.canvas && !Yn(this.canvas, am, Xm, !0)) {
                const mm = Vg(gm, Om, this),
                  am = {
                    type: xm,
                    property: Ym,
                    args: mm
                  };
                Qm(this.canvas, am)
              }
              return Km
            }
          }));
          nm.push(gm)
        } catch {
          const am = an(mm, Ym, {
            set(mm) {
              Qm(this.canvas, {
                type: xm,
                property: Ym,
                args: [mm],
                setter: !0
              })
            }
          });
          nm.push(am)
        }
      return nm
    }
    const tg = '(function() {\n  "use strict";\n  var chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";\n  var lookup = typeof Uint8Array === "undefined" ? [] : new Uint8Array(256);\n  for (var i = 0; i < chars.length; i++) {\n    lookup[chars.charCodeAt(i)] = i;\n  }\n  var encode = function(arraybuffer) {\n    var bytes = new Uint8Array(arraybuffer), i2, len = bytes.length, base64 = "";\n    for (i2 = 0; i2 < len; i2 += 3) {\n      base64 += chars[bytes[i2] >> 2];\n      base64 += chars[(bytes[i2] & 3) << 4 | bytes[i2 + 1] >> 4];\n      base64 += chars[(bytes[i2 + 1] & 15) << 2 | bytes[i2 + 2] >> 6];\n      base64 += chars[bytes[i2 + 2] & 63];\n    }\n    if (len % 3 === 2) {\n      base64 = base64.substring(0, base64.length - 1) + "=";\n    } else if (len % 3 === 1) {\n      base64 = base64.substring(0, base64.length - 2) + "==";\n    }\n    return base64;\n  };\n  const lastBlobMap = /* @__PURE__ */ new Map();\n  const transparentBlobMap = /* @__PURE__ */ new Map();\n  async function getTransparentBlobFor(width, height, dataURLOptions) {\n    const id = `${width}-${height}`;\n    if ("OffscreenCanvas" in globalThis) {\n      if (transparentBlobMap.has(id)) return transparentBlobMap.get(id);\n      const offscreen = new OffscreenCanvas(width, height);\n      offscreen.getContext("2d");\n      const blob = await offscreen.convertToBlob(dataURLOptions);\n      const arrayBuffer = await blob.arrayBuffer();\n      const base64 = encode(arrayBuffer);\n      transparentBlobMap.set(id, base64);\n      return base64;\n    } else {\n      return "";\n    }\n  }\n  const worker = self;\n  worker.onmessage = async function(e) {\n    if ("OffscreenCanvas" in globalThis) {\n      const { id, bitmap, width, height, dataURLOptions } = e.data;\n      const transparentBase64 = getTransparentBlobFor(\n        width,\n        height,\n        dataURLOptions\n      );\n      const offscreen = new OffscreenCanvas(width, height);\n      const ctx = offscreen.getContext("2d");\n      ctx.drawImage(bitmap, 0, 0);\n      bitmap.close();\n      const blob = await offscreen.convertToBlob(dataURLOptions);\n      const type = blob.type;\n      const arrayBuffer = await blob.arrayBuffer();\n      const base64 = encode(arrayBuffer);\n      if (!lastBlobMap.has(id) && await transparentBase64 === base64) {\n        lastBlobMap.set(id, base64);\n        return worker.postMessage({ id });\n      }\n      if (lastBlobMap.get(id) === base64) return worker.postMessage({ id });\n      worker.postMessage({\n        id,\n        type,\n        base64,\n        width,\n        height\n      });\n      lastBlobMap.set(id, base64);\n    } else {\n      return worker.postMessage({ id: e.data.id });\n    }\n  };\n})();\n//# sourceMappingURL=image-bitmap-data-url-worker-IJpC7g_b.js.map\n',
      Jg = "undefined" !== typeof self && self.Blob && new Blob([tg], {
        type: "text/javascript;charset=utf-8"
      });

    function Ag(mm) {
      let xm;
      try {
        if (xm = Jg && (self.URL || self.webkitURL).createObjectURL(Jg), !xm) throw "";
        const Qm = new Worker(xm, {
          name: null == mm ? void 0 : mm.name
        });
        return Qm.addEventListener("error", (() => {
          (self.URL || self.webkitURL).revokeObjectURL(xm)
        })), Qm
      } catch (Qm) {
        return new Worker("data:text/javascript;charset=utf-8," + encodeURIComponent(tg), {
          name: null == mm ? void 0 : mm.name
        })
      } finally {
        xm && (self.URL || self.webkitURL).revokeObjectURL(xm)
      }
    }
    class Zg {
      constructor(mm) {
        Om(this, "pendingCanvasMutations", new Map), Om(this, "rafStamps", {
          latestId: 0,
          invokeId: null
        }), Om(this, "mirror"), Om(this, "mutationCb"), Om(this, "resetObservers"), Om(this, "frozen", !1), Om(this, "locked", !1), Om(this, "processMutation", ((mm, xm) => {
          !(this.rafStamps.invokeId && this.rafStamps.latestId !== this.rafStamps.invokeId) && this.rafStamps.invokeId || (this.rafStamps.invokeId = this.rafStamps.latestId), this.pendingCanvasMutations.has(mm) || this.pendingCanvasMutations.set(mm, []), this.pendingCanvasMutations.get(mm).push(xm)
        }));
        const {
          sampling: xm = "all",
          win: Qm,
          blockClass: am,
          blockSelector: Xm,
          recordCanvas: nm,
          dataURLOptions: gm
        } = mm;
        this.mutationCb = mm.mutationCb, this.mirror = mm.mirror, nm && "all" === xm && this.initCanvasMutationObserver(Qm, am, Xm), nm && "number" === typeof xm && this.initCanvasFPSObserver(xm, Qm, am, Xm, {
          dataURLOptions: gm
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
      initCanvasFPSObserver(mm, xm, Qm, am, Xm) {
        const Om = ug(xm, Qm, am, !0),
          nm = new Map,
          gm = new Ag;
        gm.onmessage = mm => {
          const {
            id: xm
          } = mm.data;
          if (nm.set(xm, !1), !("base64" in mm.data)) return;
          const {
            base64: Qm,
            type: am,
            width: Xm,
            height: Om
          } = mm.data;
          this.mutationCb({
            id: xm,
            type: hn["2D"],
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
              }, 0, 0]
            }]
          })
        };
        const Ym = 1e3 / mm;
        let cm, Km = 0;
        const ym = mm => {
          Km && mm - Km < Ym || (Km = mm, (() => {
            const mm = [];
            return xm.document.querySelectorAll("canvas").forEach((xm => {
              Yn(xm, Qm, am, !0) || mm.push(xm)
            })), mm
          })().forEach((async mm => {
            var xm;
            const Qm = this.mirror.getId(mm);
            if (nm.get(Qm)) return;
            if (0 === mm.width || 0 === mm.height) return;
            if (nm.set(Qm, !0), ["webgl", "webgl2"].includes(mm.__context)) {
              const Qm = mm.getContext(mm.__context);
              !1 === (null == (xm = null == Qm ? void 0 : Qm.getContextAttributes()) ? void 0 : xm.preserveDrawingBuffer) && Qm.clear(Qm.COLOR_BUFFER_BIT)
            }
            const am = await createImageBitmap(mm);
            gm.postMessage({
              id: Qm,
              bitmap: am,
              width: mm.width,
              height: mm.height,
              dataURLOptions: Xm.dataURLOptions
            }, [am])
          }))), cm = requestAnimationFrame(ym)
        };
        cm = requestAnimationFrame(ym), this.resetObservers = () => {
          Om(), cancelAnimationFrame(cm)
        }
      }
      initCanvasMutationObserver(mm, xm, Qm) {
        this.startRAFTimestamping(), this.startPendingCanvasMutationFlusher();
        const am = ug(mm, xm, Qm, !1),
          Xm = function(mm, xm, Qm, am) {
            const Xm = [],
              Om = Object.getOwnPropertyNames(xm.CanvasRenderingContext2D.prototype);
            for (const nm of Om) try {
              if ("function" !== typeof xm.CanvasRenderingContext2D.prototype[nm]) continue;
              const Om = CO(xm.CanvasRenderingContext2D.prototype, nm, (function(Xm) {
                return function() {
                  for (var Om = arguments.length, gm = new Array(Om), Ym = 0; Ym < Om; Ym++) gm[Ym] = arguments[Ym];
                  return Yn(this.canvas, Qm, am, !0) || setTimeout((() => {
                    const Qm = Vg(gm, xm, this);
                    mm(this.canvas, {
                      type: hn["2D"],
                      property: nm,
                      args: Qm
                    })
                  }), 0), Xm.apply(this, gm)
                }
              }));
              Xm.push(Om)
            } catch {
              const Qm = an(xm.CanvasRenderingContext2D.prototype, nm, {
                set(xm) {
                  mm(this.canvas, {
                    type: hn["2D"],
                    property: nm,
                    args: [xm],
                    setter: !0
                  })
                }
              });
              Xm.push(Qm)
            }
            return () => {
              Xm.forEach((mm => mm()))
            }
          }(this.processMutation.bind(this), mm, xm, Qm),
          Om = function(mm, xm, Qm, am) {
            const Xm = [];
            return "undefined" !== typeof xm.WebGLRenderingContext && Xm.push(...Pg(xm.WebGLRenderingContext.prototype, hn.WebGL, mm, Qm, am, xm)), "undefined" !== typeof xm.WebGL2RenderingContext && Xm.push(...Pg(xm.WebGL2RenderingContext.prototype, hn.WebGL2, mm, Qm, am, xm)), () => {
              Xm.forEach((mm => mm()))
            }
          }(this.processMutation.bind(this), mm, xm, Qm);
        this.resetObservers = () => {
          am(), Xm(), Om()
        }
      }
      startPendingCanvasMutationFlusher() {
        requestAnimationFrame((() => this.flushPendingCanvasMutations()))
      }
      startRAFTimestamping() {
        const mm = xm => {
          this.rafStamps.latestId = xm, requestAnimationFrame(mm)
        };
        requestAnimationFrame(mm)
      }
      flushPendingCanvasMutations() {
        this.pendingCanvasMutations.forEach(((mm, xm) => {
          const Qm = this.mirror.getId(xm);
          this.flushPendingCanvasMutationFor(xm, Qm)
        })), requestAnimationFrame((() => this.flushPendingCanvasMutations()))
      }
      flushPendingCanvasMutationFor(mm, xm) {
        if (this.frozen || this.locked) return;
        const Qm = this.pendingCanvasMutations.get(mm);
        if (!Qm || -1 === xm) return;
        const am = Qm.map((mm => {
            const {
              type: xm,
              ...Qm
            } = mm;
            return Qm
          })),
          {
            type: Xm
          } = Qm[0];
        this.mutationCb({
          id: xm,
          type: Xm,
          commands: am
        }), this.pendingCanvasMutations.delete(mm)
      }
    }
    class kg {
      constructor(mm) {
        Om(this, "trackedLinkElements", new WeakSet), Om(this, "mutationCb"), Om(this, "adoptedStyleSheetCb"), Om(this, "styleMirror", new Zn), this.mutationCb = mm.mutationCb, this.adoptedStyleSheetCb = mm.adoptedStyleSheetCb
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
          this.styleMirror.has(Xm) ? mm = this.styleMirror.getId(Xm) : (mm = this.styleMirror.add(Xm), am.push({
            styleId: mm,
            rules: Array.from(Xm.rules || CSSRule, ((mm, xm) => ({
              rule: om(mm, Xm.href),
              index: xm
            })))
          })), Qm.styleIds.push(mm)
        }
        am.length > 0 && (Qm.styles = am), this.adoptedStyleSheetCb(Qm)
      }
      reset() {
        this.styleMirror.reset(), this.trackedLinkElements = new WeakSet
      }
      trackStylesheetInLinkElement(mm) {}
    }
    class og {
      constructor() {
        Om(this, "nodeMap", new WeakMap), Om(this, "active", !1)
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
    }
    let Sg, Tg, rg, dg = !1;
    try {
      if (2 !== Array.from([1], (mm => 2 * mm))[0]) {
        const mm = document.createElement("iframe");
        document.body.appendChild(mm), Array.from = (null == (am = mm.contentWindow) ? void 0 : am.Array.from) || Array.from, document.body.removeChild(mm)
      }
    } catch (bY) {
      console.debug("Unable to override Array.from", bY)
    }
    const sg = Tm();

    function Gg() {
      let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const {
        emit: xm,
        checkoutEveryNms: Qm,
        checkoutEveryNth: am,
        blockClass: Xm = "rr-block",
        blockSelector: Om = null,
        ignoreClass: nm = "rr-ignore",
        ignoreSelector: gm = null,
        maskTextClass: Ym = "rr-mask",
        maskTextSelector: cm = null,
        inlineStylesheet: Km = !0,
        maskAllInputs: ym,
        maskInputOptions: em,
        slimDOMOptions: Fm,
        maskInputFn: bm,
        maskTextFn: Vm,
        hooks: Dm,
        packFn: um,
        sampling: Pm = {},
        dataURLOptions: tm = {},
        mousemoveWait: Jm,
        recordDOM: Am = !0,
        recordCanvas: Zm = !1,
        recordCrossOriginIframes: km = !1,
        recordAfter: om = ("DOMContentLoaded" === mm.recordAfter ? mm.recordAfter : "load"),
        userTriggeredOnInput: Tm = !1,
        collectFonts: rm = !1,
        inlineImages: dm = !1,
        plugins: sm,
        keepIframeSrcFn: Gm = () => !1,
        ignoreCSSAttributes: fm = new Set([]),
        errorHandler: hm
      } = mm;
      Wn = hm;
      const Um = !km || window.parent === window;
      let Nm = !1;
      if (!Um) try {
        window.parent.document && (Nm = !1)
      } catch (Lm) {
        Nm = !0
      }
      if (Um && !xm) throw new Error("emit function is required");
      if (!Um && !Nm) return () => {};
      void 0 !== Jm && void 0 === Pm.mousemove && (Pm.mousemove = Jm), sg.reset();
      const wm = !0 === ym ? {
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
        } : void 0 !== em ? em : {
          password: !0
        },
        Im = Yx(Fm);
      let Em;
      en();
      let Bm = 0;
      const pm = mm => {
        for (const xm of sm || []) xm.eventProcessor && (mm = xm.eventProcessor(mm));
        return um && !Nm && (mm = um(mm)), mm
      };
      Sg = (mm, Xm) => {
        var Om;
        const nm = mm;
        if (nm.timestamp = LO(), !(null == (Om = qn[0]) ? void 0 : Om.isFrozen()) || nm.type === dn.FullSnapshot || nm.type === dn.IncrementalSnapshot && nm.data.source === sn.Mutation || qn.forEach((mm => mm.unfreeze())), Um) null == xm || xm(pm(nm), Xm);
        else if (Nm) {
          const mm = {
            type: "rrweb",
            event: pm(nm),
            origin: window.location.origin,
            isCheckout: Xm
          };
          window.parent.postMessage(mm, "*")
        }
        if (nm.type === dn.FullSnapshot) Em = nm, Bm = 0;
        else if (nm.type === dn.IncrementalSnapshot) {
          if (nm.data.source === sn.Mutation && nm.data.isAttachIframe) return;
          Bm++;
          const mm = am && Bm >= am,
            xm = Qm && nm.timestamp - Em.timestamp > Qm;
          (mm || xm) && Tg(!0)
        }
      };
      const lm = mm => {
          Sg({
            type: dn.IncrementalSnapshot,
            data: {
              source: sn.Mutation,
              ...mm
            }
          })
        },
        Mm = mm => Sg({
          type: dn.IncrementalSnapshot,
          data: {
            source: sn.Scroll,
            ...mm
          }
        }),
        im = mm => Sg({
          type: dn.IncrementalSnapshot,
          data: {
            source: sn.CanvasMutation,
            ...mm
          }
        }),
        Wm = new kg({
          mutationCb: lm,
          adoptedStyleSheetCb: mm => Sg({
            type: dn.IncrementalSnapshot,
            data: {
              source: sn.AdoptedStyleSheet,
              ...mm
            }
          })
        }),
        jm = new Yg({
          mirror: sg,
          mutationCb: lm,
          stylesheetManager: Wm,
          recordCrossOriginIframes: km,
          wrappedEmit: Sg
        });
      for (const Sm of sm || []) Sm.getMirror && Sm.getMirror({
        nodeMirror: sg,
        crossOriginIframeMirror: jm.crossOriginIframeMirror,
        crossOriginIframeStyleMirror: jm.crossOriginIframeStyleMirror
      });
      const qm = new og;
      rg = new Zg({
        recordCanvas: Zm,
        mutationCb: im,
        win: window,
        blockClass: Xm,
        blockSelector: Om,
        mirror: sg,
        sampling: Pm.canvas,
        dataURLOptions: tm
      });
      const zm = new vg({
        mutationCb: lm,
        scrollCb: Mm,
        bypassOptions: {
          blockClass: Xm,
          blockSelector: Om,
          maskTextClass: Ym,
          maskTextSelector: cm,
          inlineStylesheet: Km,
          maskInputOptions: wm,
          dataURLOptions: tm,
          maskTextFn: Vm,
          maskInputFn: bm,
          recordCanvas: Zm,
          inlineImages: dm,
          sampling: Pm,
          slimDOMOptions: Im,
          iframeManager: jm,
          stylesheetManager: Wm,
          canvasManager: rg,
          keepIframeSrcFn: Gm,
          processedNodeManager: qm
        },
        mirror: sg
      });
      Tg = function() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (!Am) return;
        Sg({
          type: dn.Meta,
          data: {
            href: window.location.href,
            width: nn(),
            height: On()
          }
        }, mm), Wm.reset(), zm.init(), qn.forEach((mm => mm.lock()));
        const xm = function(mm, xm) {
          const {
            mirror: Qm = new Sm,
            blockClass: am = "rr-block",
            blockSelector: Xm = null,
            maskTextClass: Om = "rr-mask",
            maskTextSelector: nm = null,
            inlineStylesheet: gm = !0,
            inlineImages: Ym = !1,
            recordCanvas: cm = !1,
            maskAllInputs: Km = !1,
            maskTextFn: ym,
            maskInputFn: em,
            slimDOM: Fm = !1,
            dataURLOptions: bm,
            preserveWhiteSpace: Vm,
            onSerialize: Dm,
            onIframeLoad: um,
            iframeLoadTimeout: Pm,
            onStylesheetLoad: tm,
            stylesheetLoadTimeout: Jm,
            keepIframeSrcFn: Am = () => !1
          } = xm;
          return vx(mm, {
            doc: mm,
            mirror: Qm,
            blockClass: am,
            blockSelector: Xm,
            maskTextClass: Om,
            maskTextSelector: nm,
            skipChild: !1,
            inlineStylesheet: gm,
            maskInputOptions: !0 === Km ? {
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
            } : !1 === Km ? {
              password: !0
            } : Km,
            maskTextFn: ym,
            maskInputFn: em,
            slimDOMOptions: Yx(Fm),
            dataURLOptions: bm,
            inlineImages: Ym,
            recordCanvas: cm,
            preserveWhiteSpace: Vm,
            onSerialize: Dm,
            onIframeLoad: um,
            iframeLoadTimeout: Pm,
            onStylesheetLoad: tm,
            stylesheetLoadTimeout: Jm,
            keepIframeSrcFn: Am,
            newlyAddedElement: !1
          })
        }(document, {
          mirror: sg,
          blockClass: Xm,
          blockSelector: Om,
          maskTextClass: Ym,
          maskTextSelector: cm,
          inlineStylesheet: Km,
          maskAllInputs: wm,
          maskTextFn: Vm,
          maskInputFn: bm,
          slimDOM: Im,
          dataURLOptions: tm,
          recordCanvas: Zm,
          inlineImages: dm,
          onSerialize: mm => {
            Vn(mm, sg) && jm.addIframe(mm), Dn(mm, sg) && Wm.trackLinkElement(mm), Pn(mm) && zm.addShadowRoot(RO.shadowRoot(mm), document)
          },
          onIframeLoad: (mm, xm) => {
            jm.attachIframe(mm, xm), zm.observeAttachShadow(mm)
          },
          onStylesheetLoad: (mm, xm) => {
            Wm.attachLinkElement(mm, xm)
          },
          keepIframeSrcFn: Gm
        });
        if (!xm) return console.warn("Failed to snapshot the document");
        Sg({
          type: dn.FullSnapshot,
          data: {
            node: xm,
            initialOffset: Xn(window)
          }
        }, mm), qn.forEach((mm => mm.unlock())), document.adoptedStyleSheets && document.adoptedStyleSheets.length > 0 && Wm.adoptStyleSheets(document.adoptedStyleSheets, sg.getId(document))
      };
      try {
        const mm = [],
          xm = mm => {
            var xm;
            return jn(Xg)({
              mutationCb: lm,
              mousemoveCb: (mm, xm) => Sg({
                type: dn.IncrementalSnapshot,
                data: {
                  source: xm,
                  positions: mm
                }
              }),
              mouseInteractionCb: mm => Sg({
                type: dn.IncrementalSnapshot,
                data: {
                  source: sn.MouseInteraction,
                  ...mm
                }
              }),
              scrollCb: Mm,
              viewportResizeCb: mm => Sg({
                type: dn.IncrementalSnapshot,
                data: {
                  source: sn.ViewportResize,
                  ...mm
                }
              }),
              inputCb: mm => Sg({
                type: dn.IncrementalSnapshot,
                data: {
                  source: sn.Input,
                  ...mm
                }
              }),
              mediaInteractionCb: mm => Sg({
                type: dn.IncrementalSnapshot,
                data: {
                  source: sn.MediaInteraction,
                  ...mm
                }
              }),
              styleSheetRuleCb: mm => Sg({
                type: dn.IncrementalSnapshot,
                data: {
                  source: sn.StyleSheetRule,
                  ...mm
                }
              }),
              styleDeclarationCb: mm => Sg({
                type: dn.IncrementalSnapshot,
                data: {
                  source: sn.StyleDeclaration,
                  ...mm
                }
              }),
              canvasMutationCb: im,
              fontCb: mm => Sg({
                type: dn.IncrementalSnapshot,
                data: {
                  source: sn.Font,
                  ...mm
                }
              }),
              selectionCb: mm => {
                Sg({
                  type: dn.IncrementalSnapshot,
                  data: {
                    source: sn.Selection,
                    ...mm
                  }
                })
              },
              customElementCb: mm => {
                Sg({
                  type: dn.IncrementalSnapshot,
                  data: {
                    source: sn.CustomElement,
                    ...mm
                  }
                })
              },
              blockClass: Xm,
              ignoreClass: nm,
              ignoreSelector: gm,
              maskTextClass: Ym,
              maskTextSelector: cm,
              maskInputOptions: wm,
              inlineStylesheet: Km,
              sampling: Pm,
              recordDOM: Am,
              recordCanvas: Zm,
              inlineImages: dm,
              userTriggeredOnInput: Tm,
              collectFonts: rm,
              doc: mm,
              maskInputFn: bm,
              maskTextFn: Vm,
              keepIframeSrcFn: Gm,
              blockSelector: Om,
              slimDOMOptions: Im,
              dataURLOptions: tm,
              mirror: sg,
              iframeManager: jm,
              stylesheetManager: Wm,
              shadowDomManager: zm,
              processedNodeManager: qm,
              canvasManager: rg,
              ignoreCSSAttributes: fm,
              plugins: (null == (xm = null == sm ? void 0 : sm.filter((mm => mm.observer))) ? void 0 : xm.map((mm => ({
                observer: mm.observer,
                options: mm.options,
                callback: xm => Sg({
                  type: dn.Plugin,
                  data: {
                    plugin: mm.name,
                    payload: xm
                  }
                })
              })))) || []
            }, Dm)
          };
        jm.addLoadListener((Qm => {
          try {
            mm.push(xm(Qm.contentDocument))
          } catch (am) {
            console.warn(am)
          }
        }));
        const Qm = () => {
          Tg(), mm.push(xm(document)), dg = !0
        };
        return ["interactive", "complete"].includes(document.readyState) ? Qm() : (mm.push(HO("DOMContentLoaded", (() => {
          Sg({
            type: dn.DomContentLoaded,
            data: {}
          }), "DOMContentLoaded" === om && Qm()
        }))), mm.push(HO("load", (() => {
          Sg({
            type: dn.Load,
            data: {}
          }), "load" === om && Qm()
        }), window))), () => {
          mm.forEach((mm => {
            try {
              mm()
            } catch (xm) {
              String(xm).toLowerCase().includes("cross-origin") || console.warn(xm)
            }
          })), qm.destroy(), dg = !1, Wn = void 0
        }
      } catch (Cm) {
        console.warn(Cm)
      }
    }

    function fg() {
      let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window,
        xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : document;
      if ("scrollBehavior" in xm.documentElement.style && !0 !== mm.__forceSmoothScrollPolyfill__) return;
      const Qm = mm.HTMLElement || mm.Element,
        am = {
          scroll: mm.scroll || mm.scrollTo,
          scrollBy: mm.scrollBy,
          elementScroll: Qm.prototype.scroll || gm,
          scrollIntoView: Qm.prototype.scrollIntoView
        },
        Xm = mm.performance && mm.performance.now ? mm.performance.now.bind(mm.performance) : Date.now;
      const Om = (nm = mm.navigator.userAgent, new RegExp(["MSIE ", "Trident/", "Edge/"].join("|")).test(nm) ? 1 : 0);
      var nm;

      function gm(mm, xm) {
        this.scrollLeft = mm, this.scrollTop = xm
      }

      function Ym(mm) {
        if (null === mm || "object" !== typeof mm || void 0 === mm.behavior || "auto" === mm.behavior || "instant" === mm.behavior) return !0;
        if ("object" === typeof mm && "smooth" === mm.behavior) return !1;
        throw new TypeError("behavior member of ScrollOptions " + mm.behavior + " is not a valid value for enumeration ScrollBehavior.")
      }

      function cm(mm, xm) {
        return "Y" === xm ? mm.clientHeight + Om < mm.scrollHeight : "X" === xm ? mm.clientWidth + Om < mm.scrollWidth : void 0
      }

      function Km(xm, Qm) {
        const am = mm.getComputedStyle(xm, null)["overflow" + Qm];
        return "auto" === am || "scroll" === am
      }

      function ym(mm) {
        const xm = cm(mm, "Y") && Km(mm, "Y"),
          Qm = cm(mm, "X") && Km(mm, "X");
        return xm || Qm
      }

      function em(xm) {
        let Qm, am, Om, nm = (Xm() - xm.startTime) / 468;
        var gm;
        nm = nm > 1 ? 1 : nm, gm = nm, Qm = .5 * (1 - Math.cos(Math.PI * gm)), am = xm.startX + (xm.x - xm.startX) * Qm, Om = xm.startY + (xm.y - xm.startY) * Qm, xm.method.call(xm.scrollable, am, Om), am === xm.x && Om === xm.y || mm.requestAnimationFrame(em.bind(mm, xm))
      }

      function Fm(Qm, Om, nm) {
        let Ym, cm, Km, ym;
        const Fm = Xm();
        Qm === xm.body ? (Ym = mm, cm = mm.scrollX || mm.pageXOffset, Km = mm.scrollY || mm.pageYOffset, ym = am.scroll) : (Ym = Qm, cm = Qm.scrollLeft, Km = Qm.scrollTop, ym = gm), em({
          scrollable: Ym,
          method: ym,
          startTime: Fm,
          startX: cm,
          startY: Km,
          x: Om,
          y: nm
        })
      }
      mm.scroll = mm.scrollTo = function() {
        void 0 !== arguments[0] && (!0 !== Ym(arguments[0]) ? Fm.call(mm, xm.body, void 0 !== arguments[0].left ? ~~arguments[0].left : mm.scrollX || mm.pageXOffset, void 0 !== arguments[0].top ? ~~arguments[0].top : mm.scrollY || mm.pageYOffset) : am.scroll.call(mm, void 0 !== arguments[0].left ? arguments[0].left : "object" !== typeof arguments[0] ? arguments[0] : mm.scrollX || mm.pageXOffset, void 0 !== arguments[0].top ? arguments[0].top : void 0 !== arguments[1] ? arguments[1] : mm.scrollY || mm.pageYOffset))
      }, mm.scrollBy = function() {
        void 0 !== arguments[0] && (Ym(arguments[0]) ? am.scrollBy.call(mm, void 0 !== arguments[0].left ? arguments[0].left : "object" !== typeof arguments[0] ? arguments[0] : 0, void 0 !== arguments[0].top ? arguments[0].top : void 0 !== arguments[1] ? arguments[1] : 0) : Fm.call(mm, xm.body, ~~arguments[0].left + (mm.scrollX || mm.pageXOffset), ~~arguments[0].top + (mm.scrollY || mm.pageYOffset)))
      }, Qm.prototype.scroll = Qm.prototype.scrollTo = function() {
        if (void 0 === arguments[0]) return;
        if (!0 === Ym(arguments[0])) {
          if ("number" === typeof arguments[0] && void 0 === arguments[1]) throw new SyntaxError("Value could not be converted");
          return void am.elementScroll.call(this, void 0 !== arguments[0].left ? ~~arguments[0].left : "object" !== typeof arguments[0] ? ~~arguments[0] : this.scrollLeft, void 0 !== arguments[0].top ? ~~arguments[0].top : void 0 !== arguments[1] ? ~~arguments[1] : this.scrollTop)
        }
        const mm = arguments[0].left,
          xm = arguments[0].top;
        Fm.call(this, this, "undefined" === typeof mm ? this.scrollLeft : ~~mm, "undefined" === typeof xm ? this.scrollTop : ~~xm)
      }, Qm.prototype.scrollBy = function() {
        void 0 !== arguments[0] && (!0 !== Ym(arguments[0]) ? this.scroll({
          left: ~~arguments[0].left + this.scrollLeft,
          top: ~~arguments[0].top + this.scrollTop,
          behavior: arguments[0].behavior
        }) : am.elementScroll.call(this, void 0 !== arguments[0].left ? ~~arguments[0].left + this.scrollLeft : ~~arguments[0] + this.scrollLeft, void 0 !== arguments[0].top ? ~~arguments[0].top + this.scrollTop : ~~arguments[1] + this.scrollTop))
      }, Qm.prototype.scrollIntoView = function() {
        if (!0 === Ym(arguments[0])) return void am.scrollIntoView.call(this, void 0 === arguments[0] || arguments[0]);
        const Qm = function(mm) {
            for (; mm !== xm.body && !1 === ym(mm);) mm = mm.parentNode || mm.host;
            return mm
          }(this),
          Xm = Qm.getBoundingClientRect(),
          Om = this.getBoundingClientRect();
        Qm !== xm.body ? (Fm.call(this, Qm, Qm.scrollLeft + Om.left - Xm.left, Qm.scrollTop + Om.top - Xm.top), "fixed" !== mm.getComputedStyle(Qm).position && mm.scrollBy({
          left: Xm.left,
          top: Xm.top,
          behavior: "smooth"
        })) : mm.scrollBy({
          left: Om.left,
          top: Om.top,
          behavior: "smooth"
        })
      }
    }
    Gg.addCustomEvent = (mm, xm) => {
      if (!dg) throw new Error("please add custom event after start recording");
      Sg({
        type: dn.Custom,
        data: {
          tag: mm,
          payload: xm
        }
      })
    }, Gg.freezePage = () => {
      qn.forEach((mm => mm.freeze()))
    }, Gg.takeFullSnapshot = mm => {
      if (!dg) throw new Error("please take full snapshot after start recording");
      Tg(mm)
    }, Gg.mirror = sg;
    class hg {
      constructor() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
          xm = arguments.length > 1 ? arguments[1] : void 0;
        Om(this, "timeOffset", 0), Om(this, "speed"), Om(this, "actions"), Om(this, "raf", null), Om(this, "lastTimestamp"), this.actions = mm, this.speed = xm.speed
      }
      addAction(mm) {
        const xm = !0 === this.raf;
        if (!this.actions.length || this.actions[this.actions.length - 1].delay <= mm.delay) this.actions.push(mm);
        else {
          const xm = this.findActionIndex(mm);
          this.actions.splice(xm, 0, mm)
        }
        xm && (this.raf = requestAnimationFrame(this.rafCheck.bind(this)))
      }
      start() {
        this.timeOffset = 0, this.lastTimestamp = performance.now(), this.raf = requestAnimationFrame(this.rafCheck.bind(this))
      }
      updateLiveTime() {
        !0 === this.raf && this.rafCheck()
      }
      rafCheck() {
        const mm = performance.now();
        for (this.timeOffset += (mm - this.lastTimestamp) * this.speed, this.lastTimestamp = mm; this.actions.length;) {
          const mm = this.actions[0];
          if (!(this.timeOffset >= mm.delay)) break;
          this.actions.shift(), mm.doAction()
        }
        this.actions.length > 0 ? this.raf = requestAnimationFrame(this.rafCheck.bind(this)) : this.raf = !0
      }
      clear() {
        this.raf && (!0 !== this.raf && cancelAnimationFrame(this.raf), this.raf = null), this.actions.length = 0
      }
      setSpeed(mm) {
        this.speed = mm
      }
      isActive() {
        return null !== this.raf
      }
      findActionIndex(mm) {
        let xm = 0,
          Qm = this.actions.length - 1;
        for (; xm <= Qm;) {
          const am = Math.floor((xm + Qm) / 2);
          if (this.actions[am].delay < mm.delay) xm = am + 1;
          else {
            if (!(this.actions[am].delay > mm.delay)) return am + 1;
            Qm = am - 1
          }
        }
        return xm
      }
    }

    function Ug(mm, xm) {
      if (mm.type === dn.IncrementalSnapshot && mm.data.source === sn.MouseMove && mm.data.positions && mm.data.positions.length) {
        const Qm = mm.data.positions[0].timeOffset,
          am = mm.timestamp + Qm;
        return mm.delay = am - xm, am - xm
      }
      return mm.delay = mm.timestamp - xm, mm.delay
    }

    function Ng(mm, xm) {
      var Qm = "function" == typeof Symbol && mm[Symbol.iterator];
      if (!Qm) return mm;
      var am, Xm, Om = Qm.call(mm),
        nm = [];
      try {
        for (;
          (void 0 === xm || xm-- > 0) && !(am = Om.next()).done;) nm.push(am.value)
      } catch (gm) {
        Xm = {
          error: gm
        }
      } finally {
        try {
          am && !am.done && (Qm = Om.return) && Qm.call(Om)
        } finally {
          if (Xm) throw Xm.error
        }
      }
      return nm
    }
    var wg, Ig;
    (Ig = wg || (wg = {}))[Ig.NotStarted = 0] = "NotStarted", Ig[Ig.Running = 1] = "Running", Ig[Ig.Stopped = 2] = "Stopped";
    var Eg = {
      type: "xstate.init"
    };

    function Bg(mm) {
      return void 0 === mm ? [] : [].concat(mm)
    }

    function pg(mm) {
      return {
        type: "xstate.assign",
        assignment: mm
      }
    }

    function lg(mm, xm) {
      return "string" == typeof(mm = "string" == typeof mm && xm && xm[mm] ? xm[mm] : mm) ? {
        type: mm
      } : "function" == typeof mm ? {
        type: mm.name,
        exec: mm
      } : mm
    }

    function Mg(mm) {
      return function(xm) {
        return mm === xm
      }
    }

    function ig(mm) {
      return "string" == typeof mm ? {
        type: mm
      } : mm
    }

    function Wg(mm, xm) {
      return {
        value: mm,
        context: xm,
        actions: [],
        changed: !1,
        matches: Mg(mm)
      }
    }

    function jg(mm, xm, Qm) {
      var am = xm,
        Xm = !1;
      return [mm.filter((function(mm) {
        if ("xstate.assign" === mm.type) {
          Xm = !0;
          var xm = Object.assign({}, am);
          return "function" == typeof mm.assignment ? xm = mm.assignment(am, Qm) : Object.keys(mm.assignment).forEach((function(Xm) {
            xm[Xm] = "function" == typeof mm.assignment[Xm] ? mm.assignment[Xm](am, Qm) : mm.assignment[Xm]
          })), am = xm, !1
        }
        return !0
      })), am, Xm]
    }

    function qg(mm, xm) {
      void 0 === xm && (xm = {});
      var Qm = Ng(jg(Bg(mm.states[mm.initial].entry).map((function(mm) {
          return lg(mm, xm.actions)
        })), mm.context, Eg), 2),
        am = Qm[0],
        Xm = Qm[1],
        Om = {
          config: mm,
          _options: xm,
          initialState: {
            value: mm.initial,
            actions: am,
            context: Xm,
            matches: Mg(mm.initial)
          },
          transition: function(xm, Qm) {
            var am, Xm, nm = "string" == typeof xm ? {
                value: xm,
                context: mm.context
              } : xm,
              gm = nm.value,
              Ym = nm.context,
              cm = ig(Qm),
              Km = mm.states[gm];
            if (Km.on) {
              var ym = Bg(Km.on[cm.type]);
              try {
                for (var em = function(mm) {
                    var xm = "function" == typeof Symbol && Symbol.iterator,
                      Qm = xm && mm[xm],
                      am = 0;
                    if (Qm) return Qm.call(mm);
                    if (mm && "number" == typeof mm.length) return {
                      next: function() {
                        return mm && am >= mm.length && (mm = void 0), {
                          value: mm && mm[am++],
                          done: !mm
                        }
                      }
                    };
                    throw new TypeError(xm ? "Object is not iterable." : "Symbol.iterator is not defined.")
                  }(ym), Fm = em.next(); !Fm.done; Fm = em.next()) {
                  var bm = Fm.value;
                  if (void 0 === bm) return Wg(gm, Ym);
                  var Vm = "string" == typeof bm ? {
                      target: bm
                    } : bm,
                    Dm = Vm.target,
                    um = Vm.actions,
                    Pm = void 0 === um ? [] : um,
                    tm = Vm.cond,
                    Jm = void 0 === tm ? function() {
                      return !0
                    } : tm,
                    Am = void 0 === Dm,
                    Zm = null != Dm ? Dm : gm,
                    km = mm.states[Zm];
                  if (Jm(Ym, cm)) {
                    var om = Ng(jg((Am ? Bg(Pm) : [].concat(Km.exit, Pm, km.entry).filter((function(mm) {
                        return mm
                      }))).map((function(mm) {
                        return lg(mm, Om._options.actions)
                      })), Ym, cm), 3),
                      Sm = om[0],
                      Tm = om[1],
                      rm = om[2],
                      dm = null != Dm ? Dm : gm;
                    return {
                      value: dm,
                      context: Tm,
                      actions: Sm,
                      changed: Dm !== gm || Sm.length > 0 || rm,
                      matches: Mg(dm)
                    }
                  }
                }
              } catch (Ig) {
                am = {
                  error: Ig
                }
              } finally {
                try {
                  Fm && !Fm.done && (Xm = em.return) && Xm.call(em)
                } finally {
                  if (am) throw am.error
                }
              }
            }
            return Wg(gm, Ym)
          }
        };
      return Om
    }
    var zg = function(mm, xm) {
      return mm.actions.forEach((function(Qm) {
        var am = Qm.exec;
        return am && am(mm.context, xm)
      }))
    };

    function Lg(mm) {
      var xm = mm.initialState,
        Qm = wg.NotStarted,
        am = new Set,
        Xm = {
          _machine: mm,
          send: function(Xm) {
            Qm === wg.Running && (xm = mm.transition(xm, Xm), zg(xm, ig(Xm)), am.forEach((function(mm) {
              return mm(xm)
            })))
          },
          subscribe: function(mm) {
            return am.add(mm), mm(xm), {
              unsubscribe: function() {
                return am.delete(mm)
              }
            }
          },
          start: function(am) {
            if (am) {
              var Om = "object" == typeof am ? am : {
                context: mm.config.context,
                value: am
              };
              xm = {
                value: Om.value,
                actions: [],
                context: Om.context,
                matches: Mg(Om.value)
              }
            }
            return Qm = wg.Running, zg(xm, Eg), Xm
          },
          stop: function() {
            return Qm = wg.Stopped, am.clear(), Xm
          },
          get state() {
            return xm
          },
          get status() {
            return Qm
          }
        };
      return Xm
    }

    function Cg(mm, xm) {
      let {
        getCastFn: Qm,
        applyEventsSynchronously: am,
        emitter: Xm
      } = xm;
      return Lg(qg({
        id: "player",
        context: mm,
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
          castEvent: pg({
            lastPlayedEvent: (mm, xm) => "CAST_EVENT" === xm.type ? xm.payload.event : mm.lastPlayedEvent
          }),
          recordTimeOffset: pg(((mm, xm) => {
            let Qm = mm.timeOffset;
            return "payload" in xm && "timeOffset" in xm.payload && (Qm = xm.payload.timeOffset), {
              ...mm,
              timeOffset: Qm,
              baselineTime: mm.events[0].timestamp + Qm
            }
          })),
          play(mm) {
            var xm;
            const {
              timer: Om,
              events: nm,
              baselineTime: gm,
              lastPlayedEvent: Ym
            } = mm;
            Om.clear();
            for (const Qm of nm) Ug(Qm, gm);
            const cm = function(mm, xm) {
              for (let Qm = mm.length - 1; Qm >= 0; Qm--) {
                const am = mm[Qm];
                if (am.type === dn.Meta && am.timestamp <= xm) return mm.slice(Qm)
              }
              return mm
            }(nm, gm);
            let Km = null == Ym ? void 0 : Ym.timestamp;
            (null == Ym ? void 0 : Ym.type) === dn.IncrementalSnapshot && Ym.data.source === sn.MouseMove && (Km = Ym.timestamp + (null == (xm = Ym.data.positions[0]) ? void 0 : xm.timeOffset)), gm < (Km || 0) && Xm.emit(Nn.PlayBack);
            const ym = new Array;
            for (const am of cm)
              if (!(Km && Km < gm && (am.timestamp <= Km || am === Ym)))
                if (am.timestamp < gm) ym.push(am);
                else {
                  const mm = Qm(am, !1);
                  Om.addAction({
                    doAction: () => {
                      mm()
                    },
                    delay: am.delay
                  })
                } am(ym), Xm.emit(Nn.Flush), Om.start()
          },
          pause(mm) {
            mm.timer.clear()
          },
          resetLastPlayedEvent: pg((mm => ({
            ...mm,
            lastPlayedEvent: null
          }))),
          startLive: pg({
            baselineTime: (mm, xm) => (mm.timer.start(), "TO_LIVE" === xm.type && xm.payload.baselineTime ? xm.payload.baselineTime : Date.now())
          }),
          addEvent: pg(((mm, xm) => {
            const {
              baselineTime: am,
              timer: Xm,
              events: Om
            } = mm;
            if ("ADD_EVENT" === xm.type) {
              const {
                event: mm
              } = xm.payload;
              Ug(mm, am);
              let nm = Om.length - 1;
              if (!Om[nm] || Om[nm].timestamp <= mm.timestamp) Om.push(mm);
              else {
                let xm = -1,
                  Qm = 0;
                for (; Qm <= nm;) {
                  const xm = Math.floor((Qm + nm) / 2);
                  Om[xm].timestamp <= mm.timestamp ? Qm = xm + 1 : nm = xm - 1
                } - 1 === xm && (xm = Qm), Om.splice(xm, 0, mm)
              }
              const gm = mm.timestamp < am,
                Ym = Qm(mm, gm);
              gm ? Ym() : Xm.isActive() && Xm.addAction({
                doAction: () => {
                  Ym()
                },
                delay: mm.delay
              })
            }
            return {
              ...mm,
              events: Om
            }
          }))
        }
      }))
    }
    const Rg = new Map;

    function Hg(mm, xm) {
      let Qm = Rg.get(mm);
      return Qm || (Qm = new Map, Rg.set(mm, Qm)), Qm.has(xm) || Qm.set(xm, []), Qm.get(xm)
    }

    function mY(mm, xm, Qm) {
      return async am => {
        if (am && "object" === typeof am && "rr_type" in am) {
          if (Qm && (Qm.isUnchanged = !1), "ImageBitmap" === am.rr_type && "args" in am) {
            const Xm = await mY(mm, xm, Qm)(am.args);
            return await createImageBitmap.apply(null, Xm)
          }
          if ("index" in am) {
            if (Qm || null === xm) return am;
            const {
              rr_type: mm,
              index: Xm
            } = am;
            return Hg(xm, mm)[Xm]
          }
          if ("args" in am) {
            const {
              rr_type: Xm,
              args: Om
            } = am;
            return new(0, window[Xm])(...await Promise.all(Om.map(mY(mm, xm, Qm))))
          }
          if ("base64" in am) return function(mm) {
            var xm, Qm, am, Xm, Om, nm = .75 * mm.length,
              gm = mm.length,
              Ym = 0;
            "=" === mm[mm.length - 1] && (nm--, "=" === mm[mm.length - 2] && nm--);
            var cm = new ArrayBuffer(nm),
              Km = new Uint8Array(cm);
            for (xm = 0; xm < gm; xm += 4) Qm = Kg[mm.charCodeAt(xm)], am = Kg[mm.charCodeAt(xm + 1)], Xm = Kg[mm.charCodeAt(xm + 2)], Om = Kg[mm.charCodeAt(xm + 3)], Km[Ym++] = Qm << 2 | am >> 4, Km[Ym++] = (15 & am) << 4 | Xm >> 2, Km[Ym++] = (3 & Xm) << 6 | 63 & Om;
            return cm
          }(am.base64);
          if ("src" in am) {
            const xm = mm.get(am.src);
            if (xm) return xm;
            {
              const xm = new Image;
              return xm.src = am.src, mm.set(am.src, xm), xm
            }
          }
          if ("data" in am && "Blob" === am.rr_type) {
            const Xm = await Promise.all(am.data.map(mY(mm, xm, Qm)));
            return new Blob(Xm, {
              type: am.type
            })
          }
        } else if (Array.isArray(am)) {
          return await Promise.all(am.map(mY(mm, xm, Qm)))
        }
        return am
      }
    }
    const xY = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject"];
    async function QY(mm) {
      let {
        mutation: xm,
        target: Qm,
        type: am,
        imageMap: Xm,
        errorHandler: Om
      } = mm;
      try {
        const mm = function(mm, xm) {
          try {
            return xm === hn.WebGL ? mm.getContext("webgl") || mm.getContext("experimental-webgl") : mm.getContext("webgl2")
          } catch (Qm) {
            return null
          }
        }(Qm, am);
        if (!mm) return;
        if (xm.setter) return void(mm[xm.property] = xm.args[0]);
        const Om = mm[xm.property],
          nm = await Promise.all(xm.args.map(mY(Xm, mm)));
        ! function(mm, xm) {
          if (!(null == xm ? void 0 : xm.constructor)) return;
          const {
            name: Qm
          } = xm.constructor;
          if (!xY.includes(Qm)) return;
          const am = Hg(mm, Qm);
          am.includes(xm) || am.push(xm)
        }(mm, Om.apply(mm, nm))
      } catch (nm) {
        Om(xm, nm)
      }
    }
    async function aY(mm) {
      let {
        event: xm,
        mutation: Qm,
        target: am,
        imageMap: Xm,
        canvasEventMap: Om,
        errorHandler: nm
      } = mm;
      try {
        const mm = Om.get(xm) || Qm,
          gm = "commands" in mm ? mm.commands : [mm];
        if ([hn.WebGL, hn.WebGL2].includes(Qm.type)) {
          for (let mm = 0; mm < gm.length; mm++) {
            const xm = gm[mm];
            await QY({
              mutation: xm,
              type: Qm.type,
              target: am,
              imageMap: Xm,
              errorHandler: nm
            })
          }
          return
        }
        await async function(mm) {
          let {
            event: xm,
            mutations: Qm,
            target: am,
            imageMap: Xm,
            errorHandler: Om
          } = mm;
          const nm = am.getContext("2d");
          if (!nm) return void Om(Qm[0], new Error("Canvas context is null"));
          const gm = Qm.map((async mm => Promise.all(mm.args.map(mY(Xm, nm)))));
          (await Promise.all(gm)).forEach(((mm, am) => {
            const gm = Qm[am];
            try {
              if (gm.setter) return void(nm[gm.property] = gm.args[0]);
              const Qm = nm[gm.property];
              "drawImage" === gm.property && "string" === typeof gm.args[0] ? (Xm.get(xm), Qm.apply(nm, gm.args)) : Qm.apply(nm, mm)
            } catch (Ym) {
              Om(gm, Ym)
            }
          }))
        }({
          event: xm,
          mutations: gm,
          target: am,
          imageMap: Xm,
          errorHandler: nm
        })
      } catch (gm) {
        nm(Qm, gm)
      }
    }
    class XY {
      constructor(mm) {
        Om(this, "mediaMap", new Map), Om(this, "warn"), Om(this, "service"), Om(this, "speedService"), Om(this, "emitter"), Om(this, "getCurrentTime"), Om(this, "metadataCallbackMap", new Map), this.warn = mm.warn, this.service = mm.service, this.speedService = mm.speedService, this.emitter = mm.emitter, this.getCurrentTime = mm.getCurrentTime, this.emitter.on(Nn.Start, this.start.bind(this)), this.emitter.on(Nn.SkipStart, this.start.bind(this)), this.emitter.on(Nn.Pause, this.pause.bind(this)), this.emitter.on(Nn.Finish, this.pause.bind(this)), this.speedService.subscribe((() => {
          this.syncAllMediaElements()
        }))
      }
      syncAllMediaElements() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          pause: !1
        };
        this.mediaMap.forEach(((xm, Qm) => {
          this.syncTargetWithState(Qm), mm.pause && Qm.pause()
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
      seekTo(mm) {
        let {
          time: xm,
          target: Qm,
          mediaState: am
        } = mm;
        if (am.isPlaying) {
          const mm = (xm - am.lastInteractionTimeOffset) / 1e3 * am.playbackRate,
            Xm = "duration" in Qm && Qm.duration;
          if (Number.isNaN(Xm)) return void this.waitForMetadata(Qm);
          let Om = am.currentTimeAtLastInteraction + mm;
          Qm.loop && !1 !== Xm && (Om %= Xm), Qm.currentTime = Om
        } else Qm.pause(), Qm.currentTime = am.currentTimeAtLastInteraction
      }
      waitForMetadata(mm) {
        if (this.metadataCallbackMap.has(mm)) return;
        if (!("addEventListener" in mm)) return;
        const xm = () => {
          this.metadataCallbackMap.delete(mm);
          const xm = this.mediaMap.get(mm);
          xm && this.seekTo({
            time: this.getCurrentTime(),
            target: mm,
            mediaState: xm
          })
        };
        this.metadataCallbackMap.set(mm, xm), mm.addEventListener("loadedmetadata", xm, {
          once: !0
        })
      }
      getMediaStateFromMutation(mm) {
        let {
          target: xm,
          timeOffset: Qm,
          mutation: am
        } = mm;
        const Xm = this.mediaMap.get(xm),
          {
            type: Om,
            playbackRate: nm,
            currentTime: gm,
            muted: Ym,
            volume: cm,
            loop: Km
          } = am;
        return {
          isPlaying: Om === Un.Play || Om !== Un.Pause && ((null == Xm ? void 0 : Xm.isPlaying) || null !== xm.getAttribute("autoplay")),
          currentTimeAtLastInteraction: gm ?? (null == Xm ? void 0 : Xm.currentTimeAtLastInteraction) ?? 0,
          lastInteractionTimeOffset: Qm,
          playbackRate: nm ?? (null == Xm ? void 0 : Xm.playbackRate) ?? 1,
          volume: cm ?? (null == Xm ? void 0 : Xm.volume) ?? 1,
          muted: Ym ?? (null == Xm ? void 0 : Xm.muted) ?? null === xm.getAttribute("muted"),
          loop: Km ?? (null == Xm ? void 0 : Xm.loop) ?? null === xm.getAttribute("loop")
        }
      }
      syncTargetWithState(mm) {
        const xm = this.mediaMap.get(mm);
        if (!xm) return;
        const {
          muted: Qm,
          loop: am,
          volume: Xm,
          isPlaying: Om
        } = xm, nm = this.service.state.matches("paused"), gm = xm.playbackRate * this.speedService.state.context.timer.speed;
        try {
          this.seekTo({
            time: this.getCurrentTime(),
            target: mm,
            mediaState: xm
          }), mm.volume !== Xm && (mm.volume = Xm), mm.muted = Qm, mm.loop = am, mm.playbackRate !== gm && (mm.playbackRate = gm), Om && !nm ? mm.play() : mm.pause()
        } catch (Ym) {
          this.warn(`Failed to replay media interactions: ${Ym.message||Ym}`)
        }
      }
      addMediaElements(mm, xm, Qm) {
        if (!["AUDIO", "VIDEO"].includes(mm.nodeName)) return;
        const am = mm,
          Xm = Qm.getMeta(am);
        if (!Xm || !("attributes" in Xm)) return;
        const Om = this.service.state.matches("paused"),
          nm = Xm.attributes;
        let gm = !1;
        gm = nm.rr_mediaState ? "played" === nm.rr_mediaState : null !== am.getAttribute("autoplay"), gm && Om && am.pause();
        let Ym = 1;
        "number" === typeof nm.rr_mediaPlaybackRate && (Ym = nm.rr_mediaPlaybackRate);
        let cm = !1;
        cm = "boolean" === typeof nm.rr_mediaMuted ? nm.rr_mediaMuted : null !== am.getAttribute("muted");
        let Km = !1;
        Km = "boolean" === typeof nm.rr_mediaLoop ? nm.rr_mediaLoop : null !== am.getAttribute("loop");
        let ym = 1;
        "number" === typeof nm.rr_mediaVolume && (ym = nm.rr_mediaVolume);
        let em = 0;
        "number" === typeof nm.rr_mediaCurrentTime && (em = nm.rr_mediaCurrentTime), this.mediaMap.set(am, {
          isPlaying: gm,
          currentTimeAtLastInteraction: em,
          lastInteractionTimeOffset: xm,
          playbackRate: Ym,
          volume: ym,
          muted: cm,
          loop: Km
        }), this.syncTargetWithState(am)
      }
      mediaMutation(mm) {
        let {
          target: xm,
          timeOffset: Qm,
          mutation: am
        } = mm;
        this.mediaMap.set(xm, this.getMediaStateFromMutation({
          target: xm,
          timeOffset: Qm,
          mutation: am
        })), this.syncTargetWithState(xm)
      }
      isSupportedMediaElement(mm) {
        return ["AUDIO", "VIDEO"].includes(mm.nodeName)
      }
      reset() {
        this.mediaMap.clear()
      }
    }

    function OY(mm, xm) {
      if ("DIALOG" !== mm.nodeName || mm instanceof xO) return;
      const Qm = mm,
        am = Qm.open,
        Xm = am && Qm.matches("dialog:modal"),
        Om = Qm.getAttribute("rr_open_mode"),
        nm = "string" === typeof(null == xm ? void 0 : xm.attributes.open) || "string" === typeof Qm.getAttribute("open"),
        gm = "modal" === Om;
      am && !(Xm && "non-modal" === Om || !Xm && gm) || (Qm.isConnected ? (am && Qm.close(), nm && (gm ? Qm.showModal() : Qm.show())) : console.warn("dialog is not attached to the dom", Qm))
    }

    function nY(mm, xm) {
      if ("DIALOG" !== mm.nodeName || mm instanceof xO) return;
      const Qm = mm;
      Qm.isConnected ? null === xm.attributes.open && (Qm.removeAttribute("open"), Qm.removeAttribute("rr_open_mode")) : console.warn("dialog is not attached to the dom", Qm)
    }
    const gY = function(mm) {
        return {
          all: mm = mm || new Map,
          on: function(xm, Qm) {
            var am = mm.get(xm);
            am ? am.push(Qm) : mm.set(xm, [Qm])
          },
          off: function(xm, Qm) {
            var am = mm.get(xm);
            am && (Qm ? am.splice(am.indexOf(Qm) >>> 0, 1) : mm.set(xm, []))
          },
          emit: function(xm, Qm) {
            var am = mm.get(xm);
            am && am.slice().map((function(mm) {
              mm(Qm)
            })), (am = mm.get("*")) && am.slice().map((function(mm) {
              mm(xm, Qm)
            }))
          }
        }
      },
      YY = "[replayer]",
      vY = {
        duration: 500,
        lineCap: "round",
        lineWidth: 3,
        strokeStyle: "red"
      };

    function cY(mm) {
      return mm.type == dn.IncrementalSnapshot && (mm.data.source == sn.TouchMove || mm.data.source == sn.MouseInteraction && mm.data.type == Gn.TouchStart)
    }
    class KY {
      constructor(mm, xm) {
        var Qm = this;
        if (Om(this, "wrapper"), Om(this, "iframe"), Om(this, "UNSAFE_replayCanvas", !1), Om(this, "service"), Om(this, "speedService"), Om(this, "config"), Om(this, "usingVirtualDom", !1), Om(this, "virtualDom", new ZO), Om(this, "mouse"), Om(this, "mouseTail", null), Om(this, "tailPositions", []), Om(this, "emitter", gY()), Om(this, "nextUserInteractionEvent"), Om(this, "legacy_missingNodeRetryMap", {}), Om(this, "cache", RQ()), Om(this, "imageMap", new Map), Om(this, "canvasEventMap", new Map), Om(this, "mirror", Tm()), Om(this, "styleMirror", new Zn), Om(this, "mediaManager"), Om(this, "firstFullSnapshot", null), Om(this, "newDocumentQueue", []), Om(this, "mousePos", null), Om(this, "touchActive", null), Om(this, "lastMouseDownEvent", null), Om(this, "lastHoveredRootNode"), Om(this, "lastSelectionData", null), Om(this, "constructedStyleMutations", []), Om(this, "adoptedStyleSheets", []), Om(this, "handleResize", (mm => {
            this.iframe.style.display = "inherit";
            for (const xm of [this.mouseTail, this.iframe]) xm && (xm.setAttribute("width", String(mm.width)), xm.setAttribute("height", String(mm.height)))
          })), Om(this, "applyEventsSynchronously", (mm => {
            for (const xm of mm) {
              switch (xm.type) {
                case dn.DomContentLoaded:
                case dn.Load:
                  continue;
                case dn.FullSnapshot:
                case dn.Meta:
                case dn.Plugin:
                case dn.IncrementalSnapshot:
              }
              this.getCastFn(xm, !0)()
            }
          })), Om(this, "getCastFn", (function(mm) {
            let xm, am = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            switch (mm.type) {
              case dn.DomContentLoaded:
              case dn.Load:
                break;
              case dn.Custom:
                xm = () => {
                  Qm.emitter.emit(Nn.CustomEvent, mm)
                };
                break;
              case dn.Meta:
                xm = () => Qm.emitter.emit(Nn.Resize, {
                  width: mm.data.width,
                  height: mm.data.height
                });
                break;
              case dn.FullSnapshot:
                xm = () => {
                  var xm;
                  if (Qm.firstFullSnapshot) {
                    if (Qm.firstFullSnapshot === mm) return void(Qm.firstFullSnapshot = !0)
                  } else Qm.firstFullSnapshot = !0;
                  Qm.mediaManager.reset(), Qm.styleMirror.reset(), Qm.rebuildFullSnapshot(mm, am), null == (xm = Qm.iframe.contentWindow) || xm.scrollTo(mm.data.initialOffset)
                };
                break;
              case dn.IncrementalSnapshot:
                xm = () => {
                  if (Qm.applyIncremental(mm, am), !am && (mm === Qm.nextUserInteractionEvent && (Qm.nextUserInteractionEvent = null, Qm.backToNormal()), Qm.config.skipInactive && !Qm.nextUserInteractionEvent)) {
                    for (const xm of Qm.service.state.context.events)
                      if (!(xm.timestamp <= mm.timestamp) && Qm.isUserInteraction(xm)) {
                        xm.delay - mm.delay > Qm.config.inactivePeriodThreshold * Qm.speedService.state.context.timer.speed && (Qm.nextUserInteractionEvent = xm);
                        break
                      } if (Qm.nextUserInteractionEvent) {
                      const xm = Qm.nextUserInteractionEvent.delay - mm.delay,
                        am = {
                          speed: Math.min(Math.round(xm / 5e3), Qm.config.maxSpeed)
                        };
                      Qm.speedService.send({
                        type: "FAST_FORWARD",
                        payload: am
                      }), Qm.emitter.emit(Nn.SkipStart, am)
                    }
                  }
                }
            }
            return () => {
              xm && xm();
              for (const xm of Qm.config.plugins || []) xm.handler && xm.handler(mm, am, {
                replayer: Qm
              });
              Qm.service.send({
                type: "CAST_EVENT",
                payload: {
                  event: mm
                }
              });
              const Xm = Qm.service.state.context.events.length - 1;
              if (!Qm.config.liveMode && mm === Qm.service.state.context.events[Xm]) {
                const xm = () => {
                  Xm < Qm.service.state.context.events.length - 1 || (Qm.backToNormal(), Qm.service.send("END"), Qm.emitter.emit(Nn.Finish))
                };
                let am = 50;
                mm.type === dn.IncrementalSnapshot && mm.data.source === sn.MouseMove && mm.data.positions.length && (am += Math.max(0, -mm.data.positions[0].timeOffset)), setTimeout(xm, am)
              }
              Qm.emitter.emit(Nn.EventCast, mm)
            }
          })), !(null == xm ? void 0 : xm.liveMode) && mm.length < 2) throw new Error("Replayer need at least 2 events.");
        const am = {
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
          mouseTail: vY,
          useVirtualDom: !0,
          logger: console
        };
        this.config = Object.assign({}, am, xm), this.handleResize = this.handleResize.bind(this), this.getCastFn = this.getCastFn.bind(this), this.applyEventsSynchronously = this.applyEventsSynchronously.bind(this), this.emitter.on(Nn.Resize, this.handleResize), this.setupDom();
        for (const Om of this.config.plugins || []) Om.getMirror && Om.getMirror({
          nodeMirror: this.mirror
        });
        this.emitter.on(Nn.Flush, (() => {
          if (this.usingVirtualDom) {
            const Qm = {
              mirror: this.mirror,
              applyCanvas: (mm, xm, Qm) => {
                aY({
                  event: mm,
                  mutation: xm,
                  target: Qm,
                  imageMap: this.imageMap,
                  canvasEventMap: this.canvasEventMap,
                  errorHandler: this.warnCanvasMutationFailed.bind(this)
                })
              },
              applyInput: this.applyInput.bind(this),
              applyScroll: this.applyScroll.bind(this),
              applyStyleSheetMutation: (mm, xm) => {
                mm.source === sn.StyleSheetRule ? this.applyStyleSheetRule(mm, xm) : mm.source === sn.StyleDeclaration && this.applyStyleDeclaration(mm, xm)
              },
              afterAppend: (mm, xm) => {
                for (const Qm of this.config.plugins || []) Qm.onBuild && Qm.onBuild(mm, {
                  id: xm,
                  replayer: this
                })
              }
            };
            if (this.iframe.contentDocument) try {
              uO(this.iframe.contentDocument, this.virtualDom, Qm, this.virtualDom.mirror)
            } catch (mm) {
              this.warn(mm)
            }
            if (this.virtualDom.destroyTree(), this.usingVirtualDom = !1, Object.keys(this.legacy_missingNodeRetryMap).length)
              for (const mm in this.legacy_missingNodeRetryMap) try {
                const xm = this.legacy_missingNodeRetryMap[mm],
                  am = tO(xm.node, this.mirror, this.virtualDom.mirror);
                uO(am, xm.node, Qm, this.virtualDom.mirror), xm.node = am
              } catch (xm) {
                this.warn(xm)
              }
            this.constructedStyleMutations.forEach((mm => {
              this.applyStyleSheetMutation(mm)
            })), this.constructedStyleMutations = [], this.adoptedStyleSheets.forEach((mm => {
              this.applyAdoptedStyleSheet(mm)
            })), this.adoptedStyleSheets = []
          }
          if (this.mousePos && (this.moveAndHover(this.mousePos.x, this.mousePos.y, this.mousePos.id, !0, this.mousePos.debugData), this.mousePos = null), !0 === this.touchActive ? this.mouse.classList.add("touch-active") : !1 === this.touchActive && this.mouse.classList.remove("touch-active"), this.touchActive = null, this.lastMouseDownEvent) {
            const [mm, xm] = this.lastMouseDownEvent;
            mm.dispatchEvent(xm)
          }
          this.lastMouseDownEvent = null, this.lastSelectionData && (this.applySelection(this.lastSelectionData), this.lastSelectionData = null)
        })), this.emitter.on(Nn.PlayBack, (() => {
          this.firstFullSnapshot = null, this.mirror.reset(), this.styleMirror.reset(), this.mediaManager.reset()
        }));
        const Xm = new hg([], {
          speed: this.config.speed
        });
        this.service = Cg({
          events: mm.map((mm => xm && xm.unpackFn ? xm.unpackFn(mm) : mm)).sort(((mm, xm) => mm.timestamp - xm.timestamp)),
          timer: Xm,
          timeOffset: 0,
          baselineTime: 0,
          lastPlayedEvent: null
        }, {
          getCastFn: this.getCastFn,
          applyEventsSynchronously: this.applyEventsSynchronously,
          emitter: this.emitter
        }), this.service.start(), this.service.subscribe((mm => {
          this.emitter.emit(Nn.StateChange, {
            player: mm
          })
        })), this.speedService = Lg(qg({
          id: "speed",
          context: {
            normalSpeed: -1,
            timer: Xm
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
            setSpeed: (mm, xm) => {
              "payload" in xm && mm.timer.setSpeed(xm.payload.speed)
            },
            recordSpeed: pg({
              normalSpeed: mm => mm.timer.speed
            }),
            restoreSpeed: mm => {
              mm.timer.setSpeed(mm.normalSpeed)
            }
          }
        })), this.speedService.start(), this.speedService.subscribe((mm => {
          this.emitter.emit(Nn.StateChange, {
            speed: mm
          })
        })), this.mediaManager = new XY({
          warn: this.warn.bind(this),
          service: this.service,
          speedService: this.speedService,
          emitter: this.emitter,
          getCurrentTime: this.getCurrentTime.bind(this)
        });
        const nm = this.service.state.context.events.find((mm => mm.type === dn.Meta)),
          gm = this.service.state.context.events.find((mm => mm.type === dn.FullSnapshot));
        if (nm) {
          const {
            width: mm,
            height: xm
          } = nm.data;
          setTimeout((() => {
            this.emitter.emit(Nn.Resize, {
              width: mm,
              height: xm
            })
          }), 0)
        }
        gm && setTimeout((() => {
          var mm;
          this.firstFullSnapshot || (this.firstFullSnapshot = gm, this.rebuildFullSnapshot(gm), null == (mm = this.iframe.contentWindow) || mm.scrollTo(gm.data.initialOffset))
        }), 1), this.service.state.context.events.find(cY) && this.mouse.classList.add("touch-device")
      }
      get timer() {
        return this.service.state.context.timer
      }
      on(mm, xm) {
        return this.emitter.on(mm, xm), this
      }
      off(mm, xm) {
        return this.emitter.off(mm, xm), this
      }
      setConfig(mm) {
        Object.keys(mm).forEach((xm => {
          mm[xm], this.config[xm] = mm[xm]
        })), this.config.skipInactive || this.backToNormal(), "undefined" !== typeof mm.speed && this.speedService.send({
          type: "SET_SPEED",
          payload: {
            speed: mm.speed
          }
        }), "undefined" !== typeof mm.mouseTail && (!1 === mm.mouseTail ? this.mouseTail && (this.mouseTail.style.display = "none") : (this.mouseTail || (this.mouseTail = document.createElement("canvas"), this.mouseTail.width = Number.parseFloat(this.iframe.width), this.mouseTail.height = Number.parseFloat(this.iframe.height), this.mouseTail.classList.add("replayer-mouse-tail"), this.wrapper.insertBefore(this.mouseTail, this.iframe)), this.mouseTail.style.display = "inherit"))
      }
      getMetaData() {
        const mm = this.service.state.context.events[0],
          xm = this.service.state.context.events[this.service.state.context.events.length - 1];
        return {
          startTime: mm.timestamp,
          endTime: xm.timestamp,
          totalTime: xm.timestamp - mm.timestamp
        }
      }
      getCurrentTime() {
        return this.config.liveMode && this.timer.updateLiveTime(), this.timer.timeOffset + this.getTimeOffset()
      }
      getTimeOffset() {
        const {
          baselineTime: mm,
          events: xm
        } = this.service.state.context;
        return mm - xm[0].timestamp
      }
      getMirror() {
        return this.mirror
      }
      play() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        var xm, Qm;
        this.service.state.matches("paused") || this.service.send({
          type: "PAUSE"
        }), this.service.send({
          type: "PLAY",
          payload: {
            timeOffset: mm
          }
        }), null == (Qm = null == (xm = this.iframe.contentDocument) ? void 0 : xm.getElementsByTagName("html")[0]) || Qm.classList.remove("rrweb-paused"), this.emitter.emit(Nn.Start)
      }
      pause(mm) {
        var xm, Qm;
        void 0 === mm && this.service.state.matches("playing") && this.service.send({
          type: "PAUSE"
        }), "number" === typeof mm && (this.play(mm), this.service.send({
          type: "PAUSE"
        })), null == (Qm = null == (xm = this.iframe.contentDocument) ? void 0 : xm.getElementsByTagName("html")[0]) || Qm.classList.add("rrweb-paused"), this.emitter.emit(Nn.Pause)
      }
      resume() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        this.warn("The 'resume' was deprecated in 1.0. Please use 'play' method which has the same interface."), this.play(mm), this.emitter.emit(Nn.Resume)
      }
      destroy() {
        this.pause(), this.mirror.reset(), this.styleMirror.reset(), this.mediaManager.reset(), this.config.root.removeChild(this.wrapper), this.emitter.emit(Nn.Destroy)
      }
      startLive(mm) {
        this.service.send({
          type: "TO_LIVE",
          payload: {
            baselineTime: mm
          }
        })
      }
      addEvent(mm) {
        const xm = this.config.unpackFn ? this.config.unpackFn(mm) : mm;
        cY(xm) && this.mouse.classList.add("touch-device"), Promise.resolve().then((() => this.service.send({
          type: "ADD_EVENT",
          payload: {
            event: xm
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
        this.cache = RQ()
      }
      setupDom() {
        this.wrapper = document.createElement("div"), this.wrapper.classList.add("replayer-wrapper"), this.config.root.appendChild(this.wrapper), this.mouse = document.createElement("div"), this.mouse.classList.add("replayer-mouse"), this.wrapper.appendChild(this.mouse), !1 !== this.config.mouseTail && (this.mouseTail = document.createElement("canvas"), this.mouseTail.classList.add("replayer-mouse-tail"), this.mouseTail.style.display = "inherit", this.wrapper.appendChild(this.mouseTail)), this.config.UNSAFE_replayCanvas ? (this.iframe = document.createElement("iframe"), this.iframe.setAttribute("sandbox", "allow-same-origin allow-scripts"), this.wrapper.appendChild(this.iframe), this.UNSAFE_replayCanvas = !0) : (this.iframe = function(mm) {
          var xm;
          if (!mm.root.isConnected) throw new Error(HQ);
          const Qm = mm.root.ownerDocument.createElement("iframe");
          for (const [Xm, Om] of Object.entries(mm.iframeAttributes || {})) "sandbox" !== Xm && Qm.setAttribute(Xm, Om);
          Qm.setAttribute("sandbox", "allow-same-origin"), mm.root.appendChild(Qm);
          const am = Qm.contentDocument;
          if (!am || !Qm.contentWindow) throw null == (xm = Qm.parentNode) || xm.removeChild(Qm), new Error(HQ);
          return ma.add(am), Qm
        }({
          root: this.wrapper
        }), this.UNSAFE_replayCanvas = !1), this.iframe.style.display = "none", this.disableInteract(), this.iframe.contentWindow && this.iframe.contentDocument && (fg(this.iframe.contentWindow, this.iframe.contentDocument), en(this.iframe.contentWindow))
      }
      rebuildFullSnapshot(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (!this.iframe.contentDocument) return this.warn("Looks like your replayer has been destroyed.");
        Object.keys(this.legacy_missingNodeRetryMap).length && this.warn("Found unresolved missing node map", this.legacy_missingNodeRetryMap), this.legacy_missingNodeRetryMap = {};
        const Qm = [],
          am = new Set,
          Xm = (xm, Xm) => {
            if ("DIALOG" === xm.nodeName && am.add(xm), this.collectIframeAndAttachDocument(Qm, xm), this.mediaManager.isSupportedMediaElement(xm)) {
              const {
                events: Qm
              } = this.service.state.context;
              this.mediaManager.addMediaElements(xm, mm.timestamp - Qm[0].timestamp, this.mirror)
            }
            for (const mm of this.config.plugins || []) mm.onBuild && mm.onBuild(xm, {
              id: Xm,
              replayer: this
            })
          };
        this.usingVirtualDom && (this.virtualDom.destroyTree(), this.usingVirtualDom = !1), this.mirror.reset(), Oa(mm.data.node, {
          doc: this.iframe.contentDocument,
          afterAppend: Xm,
          cache: this.cache,
          mirror: this.mirror,
          UNSAFE_allowUnprotectedRebuild: this.UNSAFE_replayCanvas
        }), Xm(this.iframe.contentDocument, mm.data.node.id);
        for (const {
            mutationInQueue: gm,
            builtNode: Ym
          }
          of Qm) this.attachDocumentToIframe(gm, Ym), this.newDocumentQueue = this.newDocumentQueue.filter((mm => mm !== gm));
        const {
          documentElement: Om,
          head: nm
        } = this.iframe.contentDocument;
        this.insertStyleRules(Om, nm), am.forEach((mm => OY(mm))), this.service.state.matches("playing") || this.iframe.contentDocument.getElementsByTagName("html")[0].classList.add("rrweb-paused"), this.emitter.emit(Nn.FullsnapshotRebuilded, mm), xm || this.waitForStylesheetLoad(), this.config.UNSAFE_replayCanvas && this.preloadAllImages()
      }
      insertStyleRules(mm, xm) {
        var Qm;
        const am = (Xm = this.config.blockClass, [`.${Xm} { background: currentColor }`, "noscript { display: none !important; }"]).concat(this.config.insertStyleRules);
        var Xm;
        if (this.config.pauseAnimation && am.push("html.rrweb-paused *, html.rrweb-paused *:before, html.rrweb-paused *:after { animation-play-state: paused !important; }"), am.length)
          if (this.usingVirtualDom) {
            const Qm = this.virtualDom.createElement("style");
            this.virtualDom.mirror.add(Qm, IO(Qm, this.virtualDom.unserializedId)), mm.insertBefore(Qm, xm), Qm.rules.push({
              source: sn.StyleSheetRule,
              adds: am.map(((mm, xm) => ({
                rule: mm,
                index: xm
              })))
            })
          } else {
            const Xm = document.createElement("style");
            mm.insertBefore(Xm, xm);
            for (let mm = 0; mm < am.length; mm++) null == (Qm = Xm.sheet) || Qm.insertRule(am[mm], mm)
          }
      }
      attachDocumentToIframe(mm, xm) {
        const Qm = this.usingVirtualDom ? this.virtualDom.mirror : this.mirror,
          am = [],
          Xm = new Set,
          Om = (mm, Om) => {
            "DIALOG" === mm.nodeName && Xm.add(mm), this.collectIframeAndAttachDocument(am, mm);
            const nm = Qm.getMeta(mm);
            if ((null == nm ? void 0 : nm.type) === wn.Element && "HTML" === (null == nm ? void 0 : nm.tagName.toUpperCase())) {
              const {
                documentElement: mm,
                head: Qm
              } = xm.contentDocument;
              this.insertStyleRules(mm, Qm)
            }
            if (!this.usingVirtualDom)
              for (const xm of this.config.plugins || []) xm.onBuild && xm.onBuild(mm, {
                id: Om,
                replayer: this
              })
          };
        Xa(mm.node, {
          doc: xm.contentDocument,
          mirror: Qm,
          hackCss: !0,
          skipChild: !1,
          afterAppend: Om,
          cache: this.cache
        }), Om(xm.contentDocument, mm.node.id);
        for (const {
            mutationInQueue: nm,
            builtNode: gm
          }
          of am) this.attachDocumentToIframe(nm, gm), this.newDocumentQueue = this.newDocumentQueue.filter((mm => mm !== nm));
        Xm.forEach((mm => OY(mm)))
      }
      collectIframeAndAttachDocument(mm, xm) {
        if (Vn(xm, this.mirror)) {
          const Qm = this.newDocumentQueue.find((mm => mm.parentId === this.mirror.getId(xm)));
          Qm && mm.push({
            mutationInQueue: Qm,
            builtNode: xm
          })
        }
      }
      waitForStylesheetLoad() {
        var mm;
        const xm = null == (mm = this.iframe.contentDocument) ? void 0 : mm.head;
        if (xm) {
          const mm = new Set;
          let Qm, am = this.service.state;
          const Xm = () => {
            am = this.service.state
          };
          this.emitter.on(Nn.Start, Xm), this.emitter.on(Nn.Pause, Xm);
          const Om = () => {
            this.emitter.off(Nn.Start, Xm), this.emitter.off(Nn.Pause, Xm)
          };
          xm.querySelectorAll('link[rel="stylesheet"]').forEach((xm => {
            xm.sheet || (mm.add(xm), xm.addEventListener("load", (() => {
              mm.delete(xm), 0 === mm.size && -1 !== Qm && (am.matches("playing") && this.play(this.getCurrentTime()), this.emitter.emit(Nn.LoadStylesheetEnd), Qm && clearTimeout(Qm), Om())
            })))
          })), mm.size > 0 && (this.service.send({
            type: "PAUSE"
          }), this.emitter.emit(Nn.LoadStylesheetStart), Qm = setTimeout((() => {
            am.matches("playing") && this.play(this.getCurrentTime()), Qm = -1, Om()
          }), this.config.loadTimeout))
        }
      }
      async preloadAllImages() {
        const mm = [];
        for (const xm of this.service.state.context.events)
          if (xm.type === dn.IncrementalSnapshot && xm.data.source === sn.CanvasMutation) {
            mm.push(this.deserializeAndPreloadCanvasEvents(xm.data, xm));
            ("commands" in xm.data ? xm.data.commands : [xm.data]).forEach((mm => {
              this.preloadImages(mm, xm)
            }))
          } return Promise.all(mm)
      }
      preloadImages(mm, xm) {
        if ("drawImage" === mm.property && "string" === typeof mm.args[0] && !this.imageMap.has(xm)) {
          const mm = document.createElement("canvas"),
            xm = mm.getContext("2d"),
            Qm = null == xm ? void 0 : xm.createImageData(mm.width, mm.height);
          null == xm || xm.putImageData(Qm, 0, 0)
        }
      }
      async deserializeAndPreloadCanvasEvents(mm, xm) {
        if (!this.canvasEventMap.has(xm)) {
          const Qm = {
            isUnchanged: !0
          };
          if ("commands" in mm) {
            const am = await Promise.all(mm.commands.map((async mm => {
              const xm = await Promise.all(mm.args.map(mY(this.imageMap, null, Qm)));
              return {
                ...mm,
                args: xm
              }
            })));
            !1 === Qm.isUnchanged && this.canvasEventMap.set(xm, {
              ...mm,
              commands: am
            })
          } else {
            const am = await Promise.all(mm.args.map(mY(this.imageMap, null, Qm)));
            !1 === Qm.isUnchanged && this.canvasEventMap.set(xm, {
              ...mm,
              args: am
            })
          }
        }
      }
      applyIncremental(mm, xm) {
        var Qm, am, Xm;
        const {
          data: Om
        } = mm;
        switch (Om.source) {
          case sn.Mutation:
            try {
              this.applyMutation(Om, xm)
            } catch (nm) {
              this.warn(`Exception in mutation ${nm.message||nm}`, Om)
            }
            break;
          case sn.Drag:
          case sn.TouchMove:
          case sn.MouseMove:
            if (xm) {
              const mm = Om.positions[Om.positions.length - 1];
              this.mousePos = {
                x: mm.x,
                y: mm.y,
                id: mm.id,
                debugData: Om
              }
            } else Om.positions.forEach((Qm => {
              const am = {
                doAction: () => {
                  this.moveAndHover(Qm.x, Qm.y, Qm.id, xm, Om)
                },
                delay: Qm.timeOffset + mm.timestamp - this.service.state.context.baselineTime
              };
              this.timer.addAction(am)
            })), this.timer.addAction({
              doAction() {},
              delay: mm.delay - (null == (Qm = Om.positions[0]) ? void 0 : Qm.timeOffset)
            });
            break;
          case sn.MouseInteraction: {
            if (-1 === Om.id) break;
            const mm = new Event(dm(Gn[Om.type])),
              Qm = this.mirror.getNode(Om.id);
            if (!Qm) return this.debugNodeNotFound(Om, Om.id);
            this.emitter.emit(Nn.MouseInteraction, {
              type: Om.type,
              target: Qm
            });
            const {
              triggerFocus: am
            } = this.config;
            switch (Om.type) {
              case Gn.Blur:
                "blur" in Qm && Qm.blur();
                break;
              case Gn.Focus:
                am && Qm.focus && Qm.focus({
                  preventScroll: !0
                });
                break;
              case Gn.Click:
              case Gn.TouchStart:
              case Gn.TouchEnd:
              case Gn.MouseDown:
              case Gn.MouseUp:
                xm ? (Om.type === Gn.TouchStart ? this.touchActive = !0 : Om.type === Gn.TouchEnd && (this.touchActive = !1), Om.type === Gn.MouseDown ? this.lastMouseDownEvent = [Qm, mm] : Om.type === Gn.MouseUp && (this.lastMouseDownEvent = null), this.mousePos = {
                  x: Om.x || 0,
                  y: Om.y || 0,
                  id: Om.id,
                  debugData: Om
                }) : (Om.type === Gn.TouchStart && (this.tailPositions.length = 0), this.moveAndHover(Om.x || 0, Om.y || 0, Om.id, xm, Om), Om.type === Gn.Click ? (this.mouse.classList.remove("active"), this.mouse.offsetWidth, this.mouse.classList.add("active")) : Om.type === Gn.TouchStart ? (this.mouse.offsetWidth, this.mouse.classList.add("touch-active")) : Om.type === Gn.TouchEnd ? this.mouse.classList.remove("touch-active") : Qm.dispatchEvent(mm));
                break;
              case Gn.TouchCancel:
                xm ? this.touchActive = !1 : this.mouse.classList.remove("touch-active");
                break;
              default:
                Qm.dispatchEvent(mm)
            }
            break
          }
          case sn.Scroll:
            if (-1 === Om.id) break;
            if (this.usingVirtualDom) {
              const mm = this.virtualDom.mirror.getNode(Om.id);
              if (!mm) return this.debugNodeNotFound(Om, Om.id);
              mm.scrollData = Om;
              break
            }
            this.applyScroll(Om, xm);
            break;
          case sn.ViewportResize:
            this.emitter.emit(Nn.Resize, {
              width: Om.width,
              height: Om.height
            });
            break;
          case sn.Input:
            if (-1 === Om.id) break;
            if (this.usingVirtualDom) {
              const mm = this.virtualDom.mirror.getNode(Om.id);
              if (!mm) return this.debugNodeNotFound(Om, Om.id);
              mm.inputData = Om;
              break
            }
            this.applyInput(Om);
            break;
          case sn.MediaInteraction: {
            const xm = this.usingVirtualDom ? this.virtualDom.mirror.getNode(Om.id) : this.mirror.getNode(Om.id);
            if (!xm) return this.debugNodeNotFound(Om, Om.id);
            const Qm = xm,
              {
                events: am
              } = this.service.state.context;
            this.mediaManager.mediaMutation({
              target: Qm,
              timeOffset: mm.timestamp - am[0].timestamp,
              mutation: Om
            });
            break
          }
          case sn.StyleSheetRule:
          case sn.StyleDeclaration:
            this.usingVirtualDom ? Om.styleId ? this.constructedStyleMutations.push(Om) : Om.id && (null == (am = this.virtualDom.mirror.getNode(Om.id)) || am.rules.push(Om)) : this.applyStyleSheetMutation(Om);
            break;
          case sn.CanvasMutation:
            if (!this.config.UNSAFE_replayCanvas) return;
            if (this.usingVirtualDom) {
              const xm = this.virtualDom.mirror.getNode(Om.id);
              if (!xm) return this.debugNodeNotFound(Om, Om.id);
              xm.canvasMutations.push({
                event: mm,
                mutation: Om
              })
            } else {
              const xm = this.mirror.getNode(Om.id);
              if (!xm) return this.debugNodeNotFound(Om, Om.id);
              aY({
                event: mm,
                mutation: Om,
                target: xm,
                imageMap: this.imageMap,
                canvasEventMap: this.canvasEventMap,
                errorHandler: this.warnCanvasMutationFailed.bind(this)
              })
            }
            break;
          case sn.Font:
            try {
              const mm = new FontFace(Om.family, Om.buffer ? new Uint8Array(JSON.parse(Om.fontSource)) : Om.fontSource, Om.descriptors);
              null == (Xm = this.iframe.contentDocument) || Xm.fonts.add(mm)
            } catch (nm) {
              this.warn(nm)
            }
            break;
          case sn.Selection:
            if (xm) {
              this.lastSelectionData = Om;
              break
            }
            this.applySelection(Om);
            break;
          case sn.AdoptedStyleSheet:
            this.usingVirtualDom ? this.adoptedStyleSheets.push(Om) : this.applyAdoptedStyleSheet(Om)
        }
      }
      applyMutation(mm, xm) {
        if (this.config.useVirtualDom && !this.usingVirtualDom && xm && (this.usingVirtualDom = !0, NO(this.iframe.contentDocument, this.mirror, this.virtualDom), Object.keys(this.legacy_missingNodeRetryMap).length))
          for (const Ym in this.legacy_missingNodeRetryMap) try {
            const mm = this.legacy_missingNodeRetryMap[Ym],
              xm = UO(mm.node, this.virtualDom, this.mirror);
            xm && (mm.node = xm)
          } catch (gm) {
            this.warn(gm)
          }
        const Qm = this.usingVirtualDom ? this.virtualDom.mirror : this.mirror;
        mm.removes = mm.removes.filter((xm => !!Qm.getNode(xm.id) || (this.warnNodeNotFound(mm, xm.id), !1))), mm.removes.forEach((xm => {
          var am;
          const Xm = Qm.getNode(xm.id);
          if (!Xm) return;
          let Om = Qm.getNode(xm.parentId);
          if (!Om) return this.warnNodeNotFound(mm, xm.parentId);
          if (xm.isShadow && Pn(Om) && (Om = Om.shadowRoot), Qm.removeNodeFromMap(Xm), Om) try {
            Om.removeChild(Xm), this.usingVirtualDom && "#text" === Xm.nodeName && "STYLE" === Om.nodeName && (null == (am = Om.rules) ? void 0 : am.length) > 0 && (Om.rules = [])
          } catch (gm) {
            if (!(gm instanceof DOMException)) throw gm;
            this.warn("parent could not remove child in mutation", Om, Xm, mm)
          }
        }));
        const am = {
            ...this.legacy_missingNodeRetryMap
          },
          Xm = [],
          Om = mm => {
            var xm, Om;
            if (!this.iframe.contentDocument) return this.warn("Looks like your replayer has been destroyed.");
            let nm = Qm.getNode(mm.parentId);
            if (!nm) return mm.node.type === wn.Document ? this.newDocumentQueue.push(mm) : Xm.push(mm);
            mm.node.isShadow && (Pn(nm) || nm.attachShadow({
              mode: "open"
            }), nm = nm.shadowRoot);
            let gm = null,
              Ym = null;
            if (mm.previousId && (gm = Qm.getNode(mm.previousId)), mm.nextId && (Ym = Qm.getNode(mm.nextId)), (mm => {
                let xm = null;
                return mm.nextId && (xm = Qm.getNode(mm.nextId)), null !== mm.nextId && void 0 !== mm.nextId && -1 !== mm.nextId && !xm
              })(mm)) return Xm.push(mm);
            if (mm.node.rootId && !Qm.getNode(mm.node.rootId)) return;
            const cm = mm.node.rootId ? Qm.getNode(mm.node.rootId) : this.usingVirtualDom ? this.virtualDom : this.iframe.contentDocument;
            if (Vn(nm, Qm)) return void this.attachDocumentToIframe(mm, nm);
            const Km = (mm, xm) => {
                if (!this.usingVirtualDom) {
                  OY(mm);
                  for (const Qm of this.config.plugins || []) Qm.onBuild && Qm.onBuild(mm, {
                    id: xm,
                    replayer: this
                  })
                }
              },
              ym = Xa(mm.node, {
                doc: cm,
                mirror: Qm,
                skipChild: !0,
                hackCss: !0,
                cache: this.cache,
                afterAppend: Km
              });
            if (-1 === mm.previousId || -1 === mm.nextId) return void(am[mm.node.id] = {
              node: ym,
              mutation: mm
            });
            const em = Qm.getMeta(nm);
            if (em && em.type === wn.Element && mm.node.type === wn.Text) {
              const mm = Array.isArray(nm.childNodes) ? nm.childNodes : Array.from(nm.childNodes);
              if ("textarea" === em.tagName)
                for (const xm of mm) xm.nodeType === nm.TEXT_NODE && nm.removeChild(xm);
              else if ("style" === em.tagName && 1 === mm.length)
                for (const xm of mm) xm.nodeType !== nm.TEXT_NODE || Qm.hasNode(xm) || (ym.textContent = xm.textContent, nm.removeChild(xm))
            } else if ((null == em ? void 0 : em.type) === wn.Document) {
              const Qm = nm;
              mm.node.type === wn.DocumentType && (null == (xm = Qm.childNodes[0]) ? void 0 : xm.nodeType) === Node.DOCUMENT_TYPE_NODE && Qm.removeChild(Qm.childNodes[0]), "HTML" === ym.nodeName && Qm.documentElement && Qm.removeChild(Qm.documentElement)
            }
            if (gm && gm.nextSibling && gm.nextSibling.parentNode ? nm.insertBefore(ym, gm.nextSibling) : Ym && Ym.parentNode ? nm.contains(Ym) ? nm.insertBefore(ym, Ym) : nm.insertBefore(ym, null) : nm.appendChild(ym), Km(ym, mm.node.id), this.usingVirtualDom && "#text" === ym.nodeName && "STYLE" === nm.nodeName && (null == (Om = nm.rules) ? void 0 : Om.length) > 0 && (nm.rules = []), Vn(ym, this.mirror)) {
              const mm = this.mirror.getId(ym),
                xm = this.newDocumentQueue.find((xm => xm.parentId === mm));
              xm && (this.attachDocumentToIframe(xm, ym), this.newDocumentQueue = this.newDocumentQueue.filter((mm => mm !== xm)))
            }(mm.previousId || mm.nextId) && this.legacy_resolveMissingNode(am, nm, ym, mm)
          };
        mm.adds.forEach((mm => {
          Om(mm)
        }));
        const nm = Date.now();
        for (; Xm.length;) {
          const mm = Fn(Xm);
          if (Xm.length = 0, Date.now() - nm > 500) {
            this.warn("Timeout in the loop, please check the resolve tree data:", mm);
            break
          }
          for (const xm of mm) {
            Qm.getNode(xm.value.parentId) ? bn(xm, (mm => {
              Om(mm)
            })) : this.debug("Drop resolve tree since there is no parent for the root node.", xm)
          }
        }
        Object.keys(am).length && Object.assign(this.legacy_missingNodeRetryMap, am), An(mm.texts).forEach((xm => {
          var am;
          const Xm = Qm.getNode(xm.id);
          if (!Xm) {
            if (mm.removes.find((mm => mm.id === xm.id))) return;
            return this.warnNodeNotFound(mm, xm.id)
          }
          const Om = Xm.parentElement;
          if (xm.value && Om && "STYLE" === Om.tagName ? Xm.textContent = CQ(xm.value, this.cache) : Xm.textContent = xm.value, this.usingVirtualDom) {
            const mm = Xm.parentNode;
            (null == (am = null == mm ? void 0 : mm.rules) ? void 0 : am.length) > 0 && (mm.rules = [])
          }
        })), mm.attributes.forEach((xm => {
          var am;
          const Xm = Qm.getNode(xm.id);
          if (!Xm) {
            if (mm.removes.find((mm => mm.id === xm.id))) return;
            return this.warnNodeNotFound(mm, xm.id)
          }
          for (const mm in xm.attributes)
            if ("string" === typeof mm) {
              const nm = xm.attributes[mm];
              if (null === nm) Xm.removeAttribute(mm), "open" === mm && nY(Xm, xm);
              else if ("string" === typeof nm) try {
                if ("_cssText" === mm && ("LINK" === Xm.nodeName || "STYLE" === Xm.nodeName)) try {
                  const mm = Qm.getMeta(Xm),
                    am = Xa({
                      ...mm,
                      attributes: {
                        ...mm.attributes,
                        ...xm.attributes
                      }
                    }, {
                      doc: Xm.ownerDocument,
                      mirror: Qm,
                      skipChild: !0,
                      hackCss: !0,
                      cache: this.cache
                    });
                  Object.assign(mm.attributes, xm.attributes);
                  const Om = Xm.nextSibling,
                    nm = Xm.parentNode;
                  if (am && nm) {
                    nm.removeChild(Xm), nm.insertBefore(am, Om), Qm.replace(xm.id, am);
                    break
                  }
                } catch (Om) {}
                if ("value" === mm && "TEXTAREA" === Xm.nodeName) {
                  const mm = Xm;
                  mm.childNodes.forEach((xm => mm.removeChild(xm)));
                  const xm = null == (am = Xm.ownerDocument) ? void 0 : am.createTextNode(nm);
                  xm && mm.appendChild(xm)
                } else Xm.setAttribute(mm, nm);
                "rr_open_mode" === mm && "DIALOG" === Xm.nodeName && OY(Xm, xm)
              } catch (gm) {
                this.warn("An error occurred may due to the checkout feature.", gm)
              } else if ("style" === mm) {
                const mm = nm,
                  xm = Xm;
                for (const Qm in mm)
                  if (!1 === mm[Qm]) xm.style.removeProperty(Qm);
                  else if (mm[Qm] instanceof Array) {
                  const am = mm[Qm];
                  xm.style.setProperty(Qm, am[0], am[1])
                } else {
                  const am = mm[Qm];
                  xm.style.setProperty(Qm, am)
                }
              }
            }
        }))
      }
      applyScroll(mm, xm) {
        var Qm, am;
        const Xm = this.mirror.getNode(mm.id);
        if (!Xm) return this.debugNodeNotFound(mm, mm.id);
        const Om = this.mirror.getMeta(Xm);
        if (Xm === this.iframe.contentDocument) null == (Qm = this.iframe.contentWindow) || Qm.scrollTo({
          top: mm.y,
          left: mm.x,
          behavior: xm ? "auto" : "smooth"
        });
        else if ((null == Om ? void 0 : Om.type) === wn.Document) null == (am = Xm.defaultView) || am.scrollTo({
          top: mm.y,
          left: mm.x,
          behavior: xm ? "auto" : "smooth"
        });
        else try {
          Xm.scrollTo({
            top: mm.y,
            left: mm.x,
            behavior: xm ? "auto" : "smooth"
          })
        } catch (nm) {}
      }
      applyInput(mm) {
        const xm = this.mirror.getNode(mm.id);
        if (!xm) return this.debugNodeNotFound(mm, mm.id);
        try {
          xm.checked = mm.isChecked, xm.value = mm.text
        } catch (Qm) {}
      }
      applySelection(mm) {
        try {
          const xm = new Set,
            Qm = mm.iy.map((mm => {
              let {
                start: Qm,
                startOffset: am,
                end: Xm,
                endOffset: Om
              } = mm;
              const nm = this.mirror.getNode(Qm),
                gm = this.mirror.getNode(Xm);
              if (!nm || !gm) return;
              const Ym = new Range;
              Ym.setStart(nm, am), Ym.setEnd(gm, Om);
              const cm = nm.ownerDocument,
                Km = null == cm ? void 0 : cm.getSelection();
              return Km && xm.add(Km), {
                range: Ym,
                selection: Km
              }
            }));
          xm.forEach((mm => mm.removeAllRanges())), Qm.forEach((mm => {
            var xm;
            return mm && (null == (xm = mm.selection) ? void 0 : xm.addRange(mm.range))
          }))
        } catch (xm) {}
      }
      applyStyleSheetMutation(mm) {
        var xm;
        let Qm = null;
        mm.styleId ? Qm = this.styleMirror.getStyle(mm.styleId) : mm.id && (Qm = (null == (xm = this.mirror.getNode(mm.id)) ? void 0 : xm.sheet) || null), Qm && (mm.source === sn.StyleSheetRule ? this.applyStyleSheetRule(mm, Qm) : mm.source === sn.StyleDeclaration && this.applyStyleDeclaration(mm, Qm))
      }
      applyStyleSheetRule(mm, xm) {
        var Qm, am, Xm, Om;
        if (null == (Qm = mm.adds) || Qm.forEach((mm => {
            let {
              rule: Qm,
              index: am
            } = mm;
            try {
              if (Array.isArray(am)) {
                const {
                  positions: mm,
                  index: Xm
                } = Jn(am), Om = tn(xm.cssRules, mm);
                null == Om || Om.insertRule(Qm, Xm)
              } else {
                const mm = void 0 === am ? void 0 : Math.min(am, xm.cssRules.length);
                null == xm || xm.insertRule(Qm, mm)
              }
            } catch (Xm) {}
          })), null == (am = mm.removes) || am.forEach((mm => {
            let {
              index: Qm
            } = mm;
            try {
              if (Array.isArray(Qm)) {
                const {
                  positions: mm,
                  index: am
                } = Jn(Qm), Xm = tn(xm.cssRules, mm);
                null == Xm || Xm.deleteRule(am || 0)
              } else null == xm || xm.deleteRule(Qm)
            } catch (am) {}
          })), "string" === typeof mm.replace) try {
          null == (Xm = xm.replace) || Xm.call(xm, mm.replace)
        } catch (nm) {}
        if ("string" === typeof mm.replaceSync) try {
          null == (Om = xm.replaceSync) || Om.call(xm, mm.replaceSync)
        } catch (nm) {}
      }
      applyStyleDeclaration(mm, xm) {
        if (mm.set) {
          const Qm = tn(xm.rules, mm.index);
          (null == Qm ? void 0 : Qm.style) && Qm.style.setProperty(mm.set.property, mm.set.value, mm.set.priority)
        }
        if (mm.remove) {
          const Qm = tn(xm.rules, mm.index);
          (null == Qm ? void 0 : Qm.style) && Qm.style.removeProperty(mm.remove.property)
        }
      }
      applyAdoptedStyleSheet(mm) {
        var xm;
        const Qm = this.mirror.getNode(mm.id);
        if (!Qm) return;
        null == (xm = mm.styles) || xm.forEach((mm => {
          var xm;
          let am = null,
            Xm = null;
          if (Pn(Qm) ? Xm = (null == (xm = Qm.ownerDocument) ? void 0 : xm.defaultView) || null : "#document" === Qm.nodeName && (Xm = Qm.defaultView), Xm) try {
            am = new Xm.CSSStyleSheet, this.styleMirror.add(am, mm.styleId), this.applyStyleSheetRule({
              source: sn.StyleSheetRule,
              adds: mm.rules
            }, am)
          } catch (Om) {}
        }));
        let am = 0;
        const Xm = (mm, xm) => {
          const Qm = xm.map((mm => this.styleMirror.getStyle(mm))).filter((mm => null !== mm));
          Pn(mm) ? mm.shadowRoot.adoptedStyleSheets = Qm : "#document" === mm.nodeName && (mm.adoptedStyleSheets = Qm), Qm.length !== xm.length && am < 10 && (setTimeout((() => Xm(mm, xm)), 0 + 100 * am), am++)
        };
        Xm(Qm, mm.styleIds)
      }
      legacy_resolveMissingNode(mm, xm, Qm, am) {
        const {
          previousId: Xm,
          nextId: Om
        } = am, nm = Xm && mm[Xm], gm = Om && mm[Om];
        if (nm) {
          const {
            node: am,
            mutation: Xm
          } = nm;
          xm.insertBefore(am, Qm), delete mm[Xm.node.id], delete this.legacy_missingNodeRetryMap[Xm.node.id], (Xm.previousId || Xm.nextId) && this.legacy_resolveMissingNode(mm, xm, am, Xm)
        }
        if (gm) {
          const {
            node: am,
            mutation: Xm
          } = gm;
          xm.insertBefore(am, Qm.nextSibling), delete mm[Xm.node.id], delete this.legacy_missingNodeRetryMap[Xm.node.id], (Xm.previousId || Xm.nextId) && this.legacy_resolveMissingNode(mm, xm, am, Xm)
        }
      }
      moveAndHover(mm, xm, Qm, am, Xm) {
        const Om = this.mirror.getNode(Qm);
        if (!Om) return this.debugNodeNotFound(Xm, Qm);
        const nm = un(Om, this.iframe),
          gm = mm * nm.absoluteScale + nm.x,
          Ym = xm * nm.absoluteScale + nm.y;
        this.mouse.style.left = `${gm}px`, this.mouse.style.top = `${Ym}px`, am || this.drawMouseTail({
          x: gm,
          y: Ym
        }), this.hoverElements(Om)
      }
      drawMouseTail(mm) {
        if (!this.mouseTail) return;
        const {
          lineCap: xm,
          lineWidth: Qm,
          strokeStyle: am,
          duration: Xm
        } = !0 === this.config.mouseTail ? vY : Object.assign({}, vY, this.config.mouseTail), Om = () => {
          if (!this.mouseTail) return;
          const mm = this.mouseTail.getContext("2d");
          mm && this.tailPositions.length && (mm.clearRect(0, 0, this.mouseTail.width, this.mouseTail.height), mm.beginPath(), mm.lineWidth = Qm, mm.lineCap = xm, mm.strokeStyle = am, mm.moveTo(this.tailPositions[0].x, this.tailPositions[0].y), this.tailPositions.forEach((xm => mm.lineTo(xm.x, xm.y))), mm.stroke())
        };
        this.tailPositions.push(mm), Om(), setTimeout((() => {
          this.tailPositions = this.tailPositions.filter((xm => xm !== mm)), Om()
        }), Xm / this.speedService.state.context.timer.speed)
      }
      hoverElements(mm) {
        var xm;
        null == (xm = this.lastHoveredRootNode || this.iframe.contentDocument) || xm.querySelectorAll(".\\:hover").forEach((mm => {
          mm.classList.remove(":hover")
        })), this.lastHoveredRootNode = mm.getRootNode();
        let Qm = mm;
        for (; Qm;) Qm.classList && Qm.classList.add(":hover"), Qm = Qm.parentElement
      }
      isUserInteraction(mm) {
        return mm.type === dn.IncrementalSnapshot && (mm.data.source > sn.Mutation && mm.data.source <= sn.Input)
      }
      backToNormal() {
        this.nextUserInteractionEvent = null, this.speedService.state.matches("normal") || (this.speedService.send({
          type: "BACK_TO_NORMAL"
        }), this.emitter.emit(Nn.SkipEnd, {
          speed: this.speedService.state.context.normalSpeed
        }))
      }
      warnNodeNotFound(mm, xm) {
        this.warn(`Node with id '${xm}' not found. `, mm)
      }
      warnCanvasMutationFailed(mm, xm) {
        this.warn("Has error on canvas update", xm, "canvas mutation:", mm)
      }
      debugNodeNotFound(mm, xm) {
        this.debug(`Node with id '${xm}' not found. `, mm)
      }
      warn() {
        if (this.config.showWarning) {
          for (var mm = arguments.length, xm = new Array(mm), Qm = 0; Qm < mm; Qm++) xm[Qm] = arguments[Qm];
          this.config.logger.warn(YY, ...xm)
        }
      }
      debug() {
        if (this.config.showDebug) {
          for (var mm = arguments.length, xm = new Array(mm), Qm = 0; Qm < mm; Qm++) xm[Qm] = arguments[Qm];
          this.config.logger.log(YY, ...xm)
        }
      }
    }
    const {
      addCustomEvent: yY
    } = Gg, {
      freezePage: eY
    } = Gg, {
      takeFullSnapshot: FY
    } = Gg
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);