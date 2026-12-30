/*! For license information please see sc9uua.340.9073cf1a.chunk.js.LICENSE.txt */
export const id = 340;
export const ids = [340];
export const modules = {
  44638: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => ZD,
      h: () => CD,
      i: () => nD,
      m: () => FP
    });
    var dm, xm = Object.defineProperty,
      Am = (mm, Hm, Um) => ((mm, Hm, Um) => Hm in mm ? xm(mm, Hm, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: Um
      }) : mm[Hm] = Um)(mm, "symbol" !== typeof Hm ? Hm + "" : Hm, Um),
      Dm = Object.defineProperty,
      Bm = (mm, Hm, Um) => ((mm, Hm, Um) => Hm in mm ? Dm(mm, Hm, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: Um
      }) : mm[Hm] = Um)(mm, "symbol" !== typeof Hm ? Hm + "" : Hm, Um),
      Pm = (mm => (mm[mm.Document = 0] = "Document", mm[mm.DocumentType = 1] = "DocumentType", mm[mm.Element = 2] = "Element", mm[mm.Text = 3] = "Text", mm[mm.CDATA = 4] = "CDATA", mm[mm.Comment = 5] = "Comment", mm))(Pm || {});
    const Lm = {
        Node: ["childNodes", "parentNode", "parentElement", "textContent", "ownerDocument", "firstChild", "lastChild", "nextSibling", "previousSibling"],
        ShadowRoot: ["host", "styleSheets"],
        Element: ["shadowRoot", "querySelector", "querySelectorAll"],
        MutationObserver: []
      },
      Fm = {
        Node: ["contains", "getRootNode"],
        ShadowRoot: ["getSelection"],
        Element: [],
        MutationObserver: ["constructor"]
      },
      hm = {},
      bm = {};

    function am(mm) {
      if (hm[mm]) return hm[mm];
      const Hm = globalThis[mm],
        Um = Hm.prototype,
        dm = mm in Lm ? Lm[mm] : void 0,
        xm = Boolean(dm && dm.every((mm => {
          var Hm, dm;
          return Boolean(null == (dm = null == (Hm = Object.getOwnPropertyDescriptor(Um, mm)) ? void 0 : Hm.get) ? void 0 : dm.toString().includes("[native code]"))
        }))),
        Am = mm in Fm ? Fm[mm] : void 0,
        Dm = Boolean(Am && Am.every((mm => {
          var Hm;
          return "function" === typeof Um[mm] && (null == (Hm = Um[mm]) ? void 0 : Hm.toString().includes("[native code]"))
        })));
      if (xm && Dm && !globalThis.Zone) return hm[mm] = Hm.prototype, Hm.prototype;
      try {
        const dm = document.createElement("iframe");
        dm.style.display = "none", document.body.appendChild(dm);
        const xm = dm.contentWindow;
        if (!xm) return Hm.prototype;
        const Am = xm[mm].prototype;
        if (!Am) return dm.remove(), Um;
        const Dm = navigator.userAgent;
        return Dm.includes("Safari") && !Dm.includes("Chrome") ? (dm.classList.add("rr-block"), dm.setAttribute("__rrwebUntaintedMutationObserver", ""), bm[mm] = () => dm.remove()) : dm.remove(), hm[mm] = Am
      } catch {
        return Um
      }
    }
    const km = {};

    function Rm(mm, Hm, Um) {
      var dm, xm;
      const Am = null == (dm = km[mm]) ? void 0 : dm[Um];
      if (Am) return Am.call(Hm);
      const Dm = am(mm),
        Bm = null == (xm = Object.getOwnPropertyDescriptor(Dm, Um)) ? void 0 : xm.get;
      return Bm ? ((km[mm] || (km[mm] = {}))[Um] = Bm, Bm.call(Hm)) : Hm[Um]
    }
    const lm = {};

    function Im(mm, Hm, Um) {
      const dm = `${mm}.${String(Um)}`;
      if (lm[dm]) return lm[dm].bind(Hm);
      const xm = am(mm)[Um];
      return "function" !== typeof xm ? Hm[Um] : (lm[dm] = xm, xm.bind(Hm))
    }
    let Nm = Date.now;
    /[1-9][0-9]{12}/.test(Date.now().toString()) || (Nm = () => (new Date).getTime());
    const sm = {
      ownerDocument: function(mm) {
        return Rm("Node", mm, "ownerDocument")
      },
      childNodes: function(mm) {
        return Rm("Node", mm, "childNodes")
      },
      parentNode: function(mm) {
        return Rm("Node", mm, "parentNode")
      },
      parentElement: function(mm) {
        return Rm("Node", mm, "parentElement")
      },
      textContent: function(mm) {
        return Rm("Node", mm, "textContent")
      },
      firstChild: function(mm) {
        return Rm("Node", mm, "firstChild")
      },
      lastChild: function(mm) {
        return Rm("Node", mm, "lastChild")
      },
      nextSibling: function(mm) {
        return Rm("Node", mm, "nextSibling")
      },
      previousSibling: function(mm) {
        return Rm("Node", mm, "previousSibling")
      },
      contains: function(mm, Hm) {
        return Im("Node", mm, "contains")(Hm)
      },
      getRootNode: function(mm) {
        return Im("Node", mm, "getRootNode")()
      },
      host: function(mm) {
        return mm && "host" in mm ? Rm("ShadowRoot", mm, "host") : null
      },
      styleSheets: function(mm) {
        return mm.styleSheets
      },
      shadowRoot: function(mm) {
        return mm && "shadowRoot" in mm ? Rm("Element", mm, "shadowRoot") : null
      },
      querySelector: function(mm, Hm) {
        return Rm("Element", mm, "querySelector")(Hm)
      },
      querySelectorAll: function(mm, Hm) {
        return Rm("Element", mm, "querySelectorAll")(Hm)
      },
      nowTimestamp: Nm,
      mutationObserverCtor: function() {
        return [am("MutationObserver").constructor, bm.MutationObserver ?? (() => {})]
      },
      patch: function(mm, Hm, Um) {
        try {
          if (!(Hm in mm)) return () => {};
          const dm = mm[Hm],
            xm = Um(dm);
          return "function" === typeof xm && (xm.prototype = xm.prototype || {}, Object.defineProperties(xm, {
            __rrweb_original__: {
              enumerable: !1,
              value: dm
            }
          })), mm[Hm] = xm, () => {
            mm[Hm] = dm
          }
        } catch {
          return () => {}
        }
      }
    };

    function pm(mm) {
      return mm.nodeType === mm.ELEMENT_NODE
    }

    function Mm(mm) {
      const Hm = mm && "host" in mm && "mode" in mm && sm.host(mm) || null;
      return Boolean(Hm && "shadowRoot" in Hm && sm.shadowRoot(Hm) === mm)
    }

    function Km(mm) {
      return "[object ShadowRoot]" === Object.prototype.toString.call(mm)
    }

    function Qm(mm) {
      try {
        const Um = mm.rules || mm.cssRules;
        if (!Um) return null;
        let dm = mm.href;
        !dm && mm.ownerNode && (dm = mm.ownerNode.baseURI);
        const xm = Array.from(Um, (mm => qm(mm, dm))).join("");
        return (Hm = xm).includes(" background-clip: text;") && !Hm.includes(" -webkit-background-clip: text;") && (Hm = Hm.replace(/\sbackground-clip:\s*text;/g, " -webkit-background-clip: text; background-clip: text;")), Hm
      } catch (Um) {
        return null
      }
      var Hm
    }

    function qm(mm, Hm) {
      if (function(mm) {
          return "styleSheet" in mm
        }(mm)) {
        let Hm;
        try {
          Hm = Qm(mm.styleSheet) || function(mm) {
            const {
              cssText: Hm
            } = mm;
            if (Hm.split('"').length < 3) return Hm;
            const Um = ["@import", `url(${JSON.stringify(mm.href)})`];
            return "" === mm.layerName ? Um.push("layer") : mm.layerName && Um.push(`layer(${mm.layerName})`), mm.supportsText && Um.push(`supports(${mm.supportsText})`), mm.media.length && Um.push(mm.media.mediaText), Um.join(" ") + ";"
          }(mm)
        } catch (Um) {
          Hm = mm.cssText
        }
        return mm.styleSheet.href ? Tm(Hm, mm.styleSheet.href) : Hm
      } {
        let Um = mm.cssText;
        return function(mm) {
          return "selectorText" in mm
        }(mm) && mm.selectorText.includes(":") && (Um = function(mm) {
          const Hm = /(\[(?:[\w-]+)[^\\])(:(?:[\w-]+)\])/gm;
          return mm.replace(Hm, "$1\\$2")
        }(Um)), Hm ? Tm(Um, Hm) : Um
      }
    }
    class cm {
      constructor() {
        Bm(this, "idNodeMap", new Map), Bm(this, "nodeMetaMap", new WeakMap)
      }
      getId(mm) {
        var Hm;
        if (!mm) return -1;
        return (null == (Hm = this.getMeta(mm)) ? void 0 : Hm.id) ?? -1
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
        this.idNodeMap.delete(Hm), mm.childNodes && mm.childNodes.forEach((mm => this.removeNodeFromMap(mm)))
      }
      has(mm) {
        return this.idNodeMap.has(mm)
      }
      hasNode(mm) {
        return this.nodeMetaMap.has(mm)
      }
      add(mm, Hm) {
        const Um = Hm.id;
        this.idNodeMap.set(Um, mm), this.nodeMetaMap.set(mm, Hm)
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
    }

    function Xm() {
      return new cm
    }

    function tm(mm) {
      let {
        element: Hm,
        maskInputOptions: Um,
        tagName: dm,
        type: xm,
        value: Am,
        maskInputFn: Dm
      } = mm, Bm = Am || "";
      const Pm = xm && jm(xm);
      return (Um[dm.toLowerCase()] || Pm && Um[Pm]) && (Bm = Dm ? Dm(Bm, Hm) : "*".repeat(Bm.length)), Bm
    }

    function jm(mm) {
      return mm.toLowerCase()
    }
    const Zm = "__rrweb_original__";

    function Cm(mm) {
      const Hm = mm.type;
      return mm.hasAttribute("data-rr-is-password") ? "password" : Hm ? jm(Hm) : null
    }

    function nm(mm, Hm) {
      let Um;
      try {
        Um = new URL(mm, Hm ?? window.location.href)
      } catch (xm) {
        return null
      }
      const dm = Um.pathname.match(/\.([0-9a-z]+)(?:$)/i);
      return (null == dm ? void 0 : dm[1]) ?? null
    }
    const om = /url\((?:(')([^']*)'|(")(.*?)"|([^)]*))\)/gm,
      zm = /^(?:[a-z+]+:)?\/\//i,
      Jm = /^www\..*/i,
      um = /^(data:)([^,]*),(.*)/i;

    function Tm(mm, Hm) {
      return (mm || "").replace(om, ((mm, Um, dm, xm, Am, Dm) => {
        const Bm = dm || Am || Dm,
          Pm = Um || xm || "";
        if (!Bm) return mm;
        if (zm.test(Bm) || Jm.test(Bm)) return `url(${Pm}${Bm}${Pm})`;
        if (um.test(Bm)) return `url(${Pm}${Bm}${Pm})`;
        if ("/" === Bm[0]) return `url(${Pm}${function(mm){let Hm="";return Hm=mm.indexOf("//")>-1?mm.split("/").slice(0,3).join("/"):mm.split("/")[0],Hm=Hm.split("?")[0],Hm}(Hm)+Bm}${Pm})`;
        const Lm = Bm.split("#")[0],
          Fm = Bm.substring(Lm.length),
          hm = Hm.split("#")[0].split("/"),
          bm = Lm.split("/");
        hm.pop();
        for (const Hm of bm) "." !== Hm && (".." === Hm ? hm.pop() : hm.push(Hm));
        return `url(${Pm}${hm.join("/")}${Fm}${Pm})`
      }))
    }
    const em = "(?:/\\*[^*]*\\*/)|[\\s;]",
      Sm = new RegExp(`${em}|\\b(0)px?`, "g"),
      rm = new RegExp(em, "g");

    function gm(mm) {
      return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? mm.replace(rm, "") : mm.replace(Sm, "$1")
    }

    function ym(mm, Hm) {
      return function(mm, Hm) {
        let Um = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const dm = Array.from(Hm.childNodes),
          xm = [];
        let Am = 0;
        if (dm.length > 1 && mm && "string" === typeof mm) {
          let Hm = gm(mm, Um);
          const Dm = Hm.length / mm.length;
          for (let Bm = 1; Bm < dm.length; Bm++)
            if (dm[Bm].textContent && "string" === typeof dm[Bm].textContent) {
              const Pm = gm(dm[Bm].textContent, Um),
                Lm = 100;
              let Fm = 3;
              for (; Fm < Pm.length && (Pm[Fm].match(/[a-zA-Z0-9]/) || -1 !== Pm.indexOf(Pm.substring(0, Fm), 1)); Fm++);
              for (; Fm < Pm.length; Fm++) {
                let hm = Pm.substring(0, Fm),
                  bm = Hm.split(hm),
                  am = -1;
                if (2 === bm.length) am = bm[0].length;
                else if (bm.length > 2 && "" === bm[0] && "" !== dm[Bm - 1].textContent) am = Hm.indexOf(hm, 1);
                else if (1 === bm.length) {
                  if (hm = hm.substring(0, hm.length - 1), bm = Hm.split(hm), bm.length <= 1) return xm.push(mm), xm;
                  Fm = Lm + 1
                } else Fm === Pm.length - 1 && (am = Hm.indexOf(hm));
                if (bm.length >= 2 && Fm > Lm) {
                  const mm = dm[Bm - 1].textContent;
                  if (mm && "string" === typeof mm) {
                    const Um = gm(mm).length;
                    am = Hm.indexOf(hm, Um)
                  } - 1 === am && (am = bm[0].length)
                }
                if (-1 !== am) {
                  let Bm = Math.floor(am / Dm);
                  for (; Bm > 0 && Bm < mm.length;) {
                    if (Am += 1, Am > 50 * dm.length) return xm.push(mm), xm;
                    const Pm = gm(mm.substring(0, Bm), Um);
                    if (Pm.length === am) {
                      xm.push(mm.substring(0, Bm)), mm = mm.substring(Bm), Hm = Hm.substring(am);
                      break
                    }
                    Pm.length < am ? Bm += Math.max(1, Math.floor((am - Pm.length) / Dm)) : Bm -= Math.max(1, Math.floor((Pm.length - am) * Dm))
                  }
                  break
                }
              }
            }
        }
        return xm.push(mm), xm
      }(mm, Hm).join("/* rr_split */")
    }
    let Em = 1;
    const Vm = new RegExp("[^a-z0-9-_:]");

    function Wm() {
      return Em++
    }
    let Om, fm;
    const Gm = /^[^ \t\n\r\u000c]+/,
      wm = /^[, \t\n\r\u000c]+/;
    const Ym = new WeakMap;

    function im(mm, Hm) {
      return Hm && "" !== Hm.trim() ? HH(mm, Hm) : Hm
    }

    function mH(mm) {
      return Boolean("svg" === mm.tagName || mm.ownerSVGElement)
    }

    function HH(mm, Hm) {
      let Um = Ym.get(mm);
      if (Um || (Um = mm.createElement("a"), Ym.set(mm, Um)), Hm) {
        if (Hm.startsWith("blob:") || Hm.startsWith("data:")) return Hm
      } else Hm = "";
      return Um.setAttribute("href", Hm), Um.href
    }

    function UH(mm, Hm, Um, dm) {
      return dm ? "src" === Um || "href" === Um && ("use" !== Hm || "#" !== dm[0]) || "xlink:href" === Um && "#" !== dm[0] || "background" === Um && ["table", "td", "th"].includes(Hm) ? im(mm, dm) : "srcset" === Um ? function(mm, Hm) {
        if ("" === Hm.trim()) return Hm;
        let Um = 0;

        function dm(mm) {
          let dm;
          const xm = mm.exec(Hm.substring(Um));
          return xm ? (dm = xm[0], Um += dm.length, dm) : ""
        }
        const xm = [];
        for (; dm(wm), !(Um >= Hm.length);) {
          let Am = dm(Gm);
          if ("," === Am.slice(-1)) Am = im(mm, Am.substring(0, Am.length - 1)), xm.push(Am);
          else {
            let dm = "";
            Am = im(mm, Am);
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
      }(mm, dm) : "style" === Um ? Tm(dm, HH(mm)) : "object" === Hm && "data" === Um ? im(mm, dm) : dm : dm
    }

    function dH(mm, Hm, Um) {
      return ["video", "audio"].includes(mm) && "autoplay" === jm(Hm)
    }

    function xH(mm, Hm, Um) {
      if (!mm) return !1;
      if (mm.nodeType !== mm.ELEMENT_NODE) return !!Um && xH(sm.parentNode(mm), Hm, Um);
      for (let dm = mm.classList.length; dm--;) {
        const Um = mm.classList[dm];
        if (Hm.test(Um)) return !0
      }
      return !!Um && xH(sm.parentNode(mm), Hm, Um)
    }

    function AH(mm, Hm, Um, dm) {
      let xm;
      if (pm(mm)) {
        if (xm = mm, !sm.childNodes(xm).length) return !1
      } else {
        if (null === sm.parentElement(mm)) return !1;
        xm = sm.parentElement(mm)
      }
      try {
        if ("string" === typeof Hm) {
          if (dm) {
            if (xm.closest(`.${Hm}`)) return !0
          } else if (xm.classList.contains(Hm)) return !0
        } else if (xH(xm, Hm, dm)) return !0;
        if (Um)
          if (dm) {
            if (xm.closest(Um)) return !0
          } else if (xm.matches(Um)) return !0
      } catch (Am) {}
      return !1
    }

    function DH(mm, Hm) {
      const {
        doc: Um,
        mirror: dm,
        blockClass: xm,
        blockSelector: Am,
        needsMask: Dm,
        inlineStylesheet: Bm,
        maskInputOptions: Lm = {},
        maskTextFn: Fm,
        maskInputFn: hm,
        dataURLOptions: bm = {},
        inlineImages: am,
        recordCanvas: km,
        keepIframeSrcFn: Rm,
        newlyAddedElement: lm = !1,
        cssCaptured: Im = !1
      } = Hm, Nm = function(mm, Hm) {
        if (!Hm.hasNode(mm)) return;
        const Um = Hm.getId(mm);
        return 1 === Um ? void 0 : Um
      }(Um, dm);
      switch (mm.nodeType) {
        case mm.DOCUMENT_NODE:
          return "CSS1Compat" !== mm.compatMode ? {
            type: Pm.Document,
            childNodes: [],
            compatMode: mm.compatMode
          } : {
            type: Pm.Document,
            childNodes: []
          };
        case mm.DOCUMENT_TYPE_NODE:
          return {
            type: Pm.DocumentType, name: mm.name, publicId: mm.publicId, systemId: mm.systemId, rootId: Nm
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
              dataURLOptions: Lm = {},
              inlineImages: Fm,
              recordCanvas: hm,
              keepIframeSrcFn: bm,
              newlyAddedElement: am = !1,
              rootId: km
            } = Hm, Rm = function(mm, Hm, Um) {
              try {
                if ("string" === typeof Hm) {
                  if (mm.classList.contains(Hm)) return !0
                } else
                  for (let Um = mm.classList.length; Um--;) {
                    const dm = mm.classList[Um];
                    if (Hm.test(dm)) return !0
                  }
                if (Um) return mm.matches(Um)
              } catch (dm) {}
              return !1
            }(mm, dm, xm), lm = function(mm) {
              if (mm instanceof HTMLFormElement) return "form";
              const Hm = jm(mm.tagName);
              return Vm.test(Hm) ? "div" : Hm
            }(mm);
            let Im = {};
            const Nm = mm.attributes.length;
            for (let Pm = 0; Pm < Nm; Pm++) {
              const Hm = mm.attributes[Pm];
              dH(lm, Hm.name, Hm.value) || (Im[Hm.name] = UH(Um, lm, jm(Hm.name), Hm.value))
            }
            if ("link" === lm && Am) {
              const Hm = Array.from(Um.styleSheets).find((Hm => Hm.href === mm.href));
              let dm = null;
              Hm && (dm = Qm(Hm)), dm && (delete Im.rel, delete Im.href, Im._cssText = dm)
            }
            if ("style" === lm && mm.sheet) {
              let Hm = Qm(mm.sheet);
              Hm && (mm.childNodes.length > 1 && (Hm = ym(Hm, mm)), Im._cssText = Hm)
            }
            if (["input", "textarea", "select"].includes(lm)) {
              const Hm = mm.value,
                Um = mm.checked;
              "radio" !== Im.type && "checkbox" !== Im.type && "submit" !== Im.type && "button" !== Im.type && Hm ? Im.value = tm({
                element: mm,
                type: Cm(mm),
                tagName: lm,
                value: Hm,
                maskInputOptions: Dm,
                maskInputFn: Bm
              }) : Um && (Im.checked = Um)
            }
            "option" === lm && (mm.selected && !Dm.select ? Im.selected = !0 : delete Im.selected);
            "dialog" === lm && mm.open && (Im.rr_open_mode = mm.matches("dialog:modal") ? "modal" : "non-modal");
            if ("canvas" === lm && hm)
              if ("2d" === mm.__context)(function(mm) {
                const Hm = mm.getContext("2d");
                if (!Hm) return !0;
                for (let Um = 0; Um < mm.width; Um += 50)
                  for (let dm = 0; dm < mm.height; dm += 50) {
                    const xm = Hm.getImageData,
                      Am = Zm in xm ? xm[Zm] : xm;
                    if (new Uint32Array(Am.call(Hm, Um, dm, Math.min(50, mm.width - Um), Math.min(50, mm.height - dm)).data.buffer).some((mm => 0 !== mm))) return !1
                  }
                return !0
              })(mm) || (Im.rr_dataURL = mm.toDataURL(Lm.type, Lm.quality));
              else if (!("__context" in mm)) {
              const Hm = mm.toDataURL(Lm.type, Lm.quality),
                dm = Um.createElement("canvas");
              dm.width = mm.width, dm.height = mm.height;
              Hm !== dm.toDataURL(Lm.type, Lm.quality) && (Im.rr_dataURL = Hm)
            }
            if ("img" === lm && Fm) {
              Om || (Om = Um.createElement("canvas"), fm = Om.getContext("2d"));
              const Hm = mm,
                dm = Hm.currentSrc || Hm.getAttribute("src") || "<unknown-src>",
                xm = Hm.crossOrigin,
                Am = () => {
                  Hm.removeEventListener("load", Am);
                  try {
                    Om.width = Hm.naturalWidth, Om.height = Hm.naturalHeight, fm.drawImage(Hm, 0, 0), Im.rr_dataURL = Om.toDataURL(Lm.type, Lm.quality)
                  } catch (mm) {
                    if ("anonymous" !== Hm.crossOrigin) return Hm.crossOrigin = "anonymous", void(Hm.complete && 0 !== Hm.naturalWidth ? Am() : Hm.addEventListener("load", Am));
                    console.warn(`Cannot inline img src=${dm}! Error: ${mm}`)
                  }
                  "anonymous" === Hm.crossOrigin && (xm ? Im.crossOrigin = xm : Hm.removeAttribute("crossorigin"))
                };
              Hm.complete && 0 !== Hm.naturalWidth ? Am() : Hm.addEventListener("load", Am)
            }
            if (["audio", "video"].includes(lm)) {
              const Hm = Im;
              Hm.rr_mediaState = mm.paused ? "paused" : "played", Hm.rr_mediaCurrentTime = mm.currentTime, Hm.rr_mediaPlaybackRate = mm.playbackRate, Hm.rr_mediaMuted = mm.muted, Hm.rr_mediaLoop = mm.loop, Hm.rr_mediaVolume = mm.volume
            }
            am || (mm.scrollLeft && (Im.rr_scrollLeft = mm.scrollLeft), mm.scrollTop && (Im.rr_scrollTop = mm.scrollTop));
            if (Rm) {
              const {
                width: Hm,
                height: Um
              } = mm.getBoundingClientRect();
              Im = {
                class: Im.class,
                rr_width: `${Hm}px`,
                rr_height: `${Um}px`
              }
            }
            "iframe" !== lm || bm(Im.src) || (mm.contentDocument || (Im.rr_src = Im.src), delete Im.src);
            let sm;
            try {
              customElements.get(lm) && (sm = !0)
            } catch (pm) {}
            return {
              type: Pm.Element,
              tagName: lm,
              attributes: Im,
              childNodes: [],
              isSVG: mH(mm) || void 0,
              needBlock: Rm,
              rootId: km,
              isCustom: sm
            }
          }(mm, {
            doc: Um,
            blockClass: xm,
            blockSelector: Am,
            inlineStylesheet: Bm,
            maskInputOptions: Lm,
            maskInputFn: hm,
            dataURLOptions: bm,
            inlineImages: am,
            recordCanvas: km,
            keepIframeSrcFn: Rm,
            newlyAddedElement: lm,
            rootId: Nm
          });
        case mm.TEXT_NODE:
          return function(mm, Hm) {
            const {
              needsMask: Um,
              maskTextFn: dm,
              rootId: xm,
              cssCaptured: Am
            } = Hm, Dm = sm.parentNode(mm), Bm = Dm && Dm.tagName;
            let Lm = "";
            const Fm = "STYLE" === Bm || void 0,
              hm = "SCRIPT" === Bm || void 0;
            hm ? Lm = "SCRIPT_PLACEHOLDER" : Am || (Lm = sm.textContent(mm), Fm && Lm && (Lm = Tm(Lm, HH(Hm.doc))));
            !Fm && !hm && Lm && Um && (Lm = dm ? dm(Lm, sm.parentElement(mm)) : Lm.replace(/[\S]/g, "*"));
            return {
              type: Pm.Text,
              textContent: Lm || "",
              rootId: xm
            }
          }(mm, {
            doc: Um,
            needsMask: Dm,
            maskTextFn: Fm,
            rootId: Nm,
            cssCaptured: Im
          });
        case mm.CDATA_SECTION_NODE:
          return {
            type: Pm.CDATA, textContent: "", rootId: Nm
          };
        case mm.COMMENT_NODE:
          return {
            type: Pm.Comment, textContent: sm.textContent(mm) || "", rootId: Nm
          };
        default:
          return !1
      }
    }

    function BH(mm) {
      return void 0 === mm || null === mm ? "" : mm.toLowerCase()
    }

    function PH(mm) {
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

    function LH(mm, Hm) {
      const {
        doc: Um,
        mirror: dm,
        blockClass: xm,
        blockSelector: Am,
        maskTextClass: Dm,
        maskTextSelector: Bm,
        skipChild: Lm = !1,
        inlineStylesheet: Fm = !0,
        maskInputOptions: hm = {},
        maskTextFn: bm,
        maskInputFn: am,
        slimDOMOptions: km,
        dataURLOptions: Rm = {},
        inlineImages: lm = !1,
        recordCanvas: Im = !1,
        onSerialize: Nm,
        onIframeLoad: Qm,
        iframeLoadTimeout: qm = 5e3,
        onStylesheetLoad: cm,
        stylesheetLoadTimeout: Xm = 5e3,
        keepIframeSrcFn: tm = () => !1,
        newlyAddedElement: jm = !1,
        cssCaptured: Zm = !1
      } = Hm;
      let {
        needsMask: Cm
      } = Hm, {
        preserveWhiteSpace: om = !0
      } = Hm;
      if (!Cm) {
        Cm = AH(mm, Dm, Bm, void 0 === Cm)
      }
      const zm = DH(mm, {
        doc: Um,
        mirror: dm,
        blockClass: xm,
        blockSelector: Am,
        needsMask: Cm,
        inlineStylesheet: Fm,
        maskInputOptions: hm,
        maskTextFn: bm,
        maskInputFn: am,
        dataURLOptions: Rm,
        inlineImages: lm,
        recordCanvas: Im,
        keepIframeSrcFn: tm,
        newlyAddedElement: jm,
        cssCaptured: Zm
      });
      if (!zm) return console.warn(mm, "not serialized"), null;
      let Jm;
      Jm = dm.hasNode(mm) ? dm.getId(mm) : function(mm, Hm) {
        if (Hm.comment && mm.type === Pm.Comment) return !0;
        if (mm.type === Pm.Element) {
          if (Hm.script && ("script" === mm.tagName || "link" === mm.tagName && ("preload" === mm.attributes.rel && "script" === mm.attributes.as || "modulepreload" === mm.attributes.rel) || "link" === mm.tagName && "prefetch" === mm.attributes.rel && "string" === typeof mm.attributes.href && "js" === nm(mm.attributes.href))) return !0;
          if (Hm.headFavicon && ("link" === mm.tagName && "shortcut icon" === mm.attributes.rel || "meta" === mm.tagName && (BH(mm.attributes.name).match(/^msapplication-tile(image|color)$/) || "application-name" === BH(mm.attributes.name) || "icon" === BH(mm.attributes.rel) || "apple-touch-icon" === BH(mm.attributes.rel) || "shortcut icon" === BH(mm.attributes.rel)))) return !0;
          if ("meta" === mm.tagName) {
            if (Hm.headMetaDescKeywords && BH(mm.attributes.name).match(/^description|keywords$/)) return !0;
            if (Hm.headMetaSocial && (BH(mm.attributes.property).match(/^(og|twitter|fb):/) || BH(mm.attributes.name).match(/^(og|twitter):/) || "pinterest" === BH(mm.attributes.name))) return !0;
            if (Hm.headMetaRobots && ("robots" === BH(mm.attributes.name) || "googlebot" === BH(mm.attributes.name) || "bingbot" === BH(mm.attributes.name))) return !0;
            if (Hm.headMetaHttpEquiv && void 0 !== mm.attributes["http-equiv"]) return !0;
            if (Hm.headMetaAuthorship && ("author" === BH(mm.attributes.name) || "generator" === BH(mm.attributes.name) || "framework" === BH(mm.attributes.name) || "publisher" === BH(mm.attributes.name) || "progid" === BH(mm.attributes.name) || BH(mm.attributes.property).match(/^article:/) || BH(mm.attributes.property).match(/^product:/))) return !0;
            if (Hm.headMetaVerification && ("google-site-verification" === BH(mm.attributes.name) || "yandex-verification" === BH(mm.attributes.name) || "csrf-token" === BH(mm.attributes.name) || "p:domain_verify" === BH(mm.attributes.name) || "verify-v1" === BH(mm.attributes.name) || "verification" === BH(mm.attributes.name) || "shopify-checkout-api-token" === BH(mm.attributes.name))) return !0
          }
        }
        return !1
      }(zm, km) || !om && zm.type === Pm.Text && !zm.textContent.replace(/^\s+|\s+$/gm, "").length ? -2 : Wm();
      const um = Object.assign(zm, {
        id: Jm
      });
      if (dm.add(mm, um), -2 === Jm) return null;
      Nm && Nm(mm);
      let Tm = !Lm;
      if (um.type === Pm.Element) {
        Tm = Tm && !um.needBlock, delete um.needBlock;
        const Hm = sm.shadowRoot(mm);
        Hm && Km(Hm) && (um.isShadowHost = !0)
      }
      if ((um.type === Pm.Document || um.type === Pm.Element) && Tm) {
        km.headWhitespace && um.type === Pm.Element && "head" === um.tagName && (om = !1);
        const Hm = {
          doc: Um,
          mirror: dm,
          blockClass: xm,
          blockSelector: Am,
          needsMask: Cm,
          maskTextClass: Dm,
          maskTextSelector: Bm,
          skipChild: Lm,
          inlineStylesheet: Fm,
          maskInputOptions: hm,
          maskTextFn: bm,
          maskInputFn: am,
          slimDOMOptions: km,
          dataURLOptions: Rm,
          inlineImages: lm,
          recordCanvas: Im,
          preserveWhiteSpace: om,
          onSerialize: Nm,
          onIframeLoad: Qm,
          iframeLoadTimeout: qm,
          onStylesheetLoad: cm,
          stylesheetLoadTimeout: Xm,
          keepIframeSrcFn: tm,
          cssCaptured: !1
        };
        if (um.type === Pm.Element && "textarea" === um.tagName && void 0 !== um.attributes.value);
        else {
          um.type === Pm.Element && void 0 !== um.attributes._cssText && "string" === typeof um.attributes._cssText && (Hm.cssCaptured = !0);
          for (const Um of Array.from(sm.childNodes(mm))) {
            const mm = LH(Um, Hm);
            mm && um.childNodes.push(mm)
          }
        }
        let Mm = null;
        if (pm(mm) && (Mm = sm.shadowRoot(mm)))
          for (const mm of Array.from(sm.childNodes(Mm))) {
            const Um = LH(mm, Hm);
            Um && (Km(Mm) && (Um.isShadow = !0), um.childNodes.push(Um))
          }
      }
      const em = sm.parentNode(mm);
      return em && Mm(em) && Km(em) && (um.isShadow = !0), um.type === Pm.Element && "iframe" === um.tagName && function(mm, Hm, Um) {
        const dm = mm.contentWindow;
        if (!dm) return;
        let xm, Am = !1;
        try {
          xm = dm.document.readyState
        } catch (Bm) {
          return
        }
        if ("complete" !== xm) {
          const dm = setTimeout((() => {
            Am || (Hm(), Am = !0)
          }), Um);
          return void mm.addEventListener("load", (() => {
            clearTimeout(dm), Am = !0, Hm()
          }))
        }
        const Dm = "about:blank";
        if (dm.location.href !== Dm || mm.src === Dm || "" === mm.src) return setTimeout(Hm, 0), mm.addEventListener("load", Hm);
        mm.addEventListener("load", Hm)
      }(mm, (() => {
        const Hm = mm.contentDocument;
        if (Hm && Qm) {
          const Um = LH(Hm, {
            doc: Hm,
            mirror: dm,
            blockClass: xm,
            blockSelector: Am,
            needsMask: Cm,
            maskTextClass: Dm,
            maskTextSelector: Bm,
            skipChild: !1,
            inlineStylesheet: Fm,
            maskInputOptions: hm,
            maskTextFn: bm,
            maskInputFn: am,
            slimDOMOptions: km,
            dataURLOptions: Rm,
            inlineImages: lm,
            recordCanvas: Im,
            preserveWhiteSpace: om,
            onSerialize: Nm,
            onIframeLoad: Qm,
            iframeLoadTimeout: qm,
            onStylesheetLoad: cm,
            stylesheetLoadTimeout: Xm,
            keepIframeSrcFn: tm
          });
          Um && Qm(mm, Um)
        }
      }), qm), um.type === Pm.Element && "link" === um.tagName && "string" === typeof um.attributes.rel && ("stylesheet" === um.attributes.rel || "preload" === um.attributes.rel && "string" === typeof um.attributes.href && "css" === nm(um.attributes.href)) && function(mm, Hm, Um) {
        let dm, xm = !1;
        try {
          dm = mm.sheet
        } catch (Dm) {
          return
        }
        if (dm) return;
        const Am = setTimeout((() => {
          xm || (Hm(), xm = !0)
        }), Um);
        mm.addEventListener("load", (() => {
          clearTimeout(Am), xm = !0, Hm()
        }))
      }(mm, (() => {
        if (cm) {
          const Hm = LH(mm, {
            doc: Um,
            mirror: dm,
            blockClass: xm,
            blockSelector: Am,
            needsMask: Cm,
            maskTextClass: Dm,
            maskTextSelector: Bm,
            skipChild: !1,
            inlineStylesheet: Fm,
            maskInputOptions: hm,
            maskTextFn: bm,
            maskInputFn: am,
            slimDOMOptions: km,
            dataURLOptions: Rm,
            inlineImages: lm,
            recordCanvas: Im,
            preserveWhiteSpace: om,
            onSerialize: Nm,
            onIframeLoad: Qm,
            iframeLoadTimeout: qm,
            onStylesheetLoad: cm,
            stylesheetLoadTimeout: Xm,
            keepIframeSrcFn: tm
          });
          Hm && cm(mm, Hm)
        }
      }), Xm), um
    }
    const FH = new RegExp(/(max|min)-device-(width|height)/.source, "g"),
      hH = {
        postcssPlugin: "postcss-custom-selectors",
        prepare: () => ({
          postcssPlugin: "postcss-custom-selectors",
          AtRule: function(mm) {
            mm.params.match(FH) && (mm.params = mm.params.replace(FH, "$1-$2"))
          }
        })
      },
      bH = {
        postcssPlugin: "postcss-hover-classes",
        prepare: function() {
          const mm = [];
          return {
            Rule: function(Hm) {
              -1 === mm.indexOf(Hm) && (mm.push(Hm), Hm.selectors.forEach((function(mm) {
                mm.includes(":hover") && (Hm.selector += ",\n" + mm.replace(/:hover/g, ".\\:hover"))
              })))
            }
          }
        }
      };

    function aH(mm) {
      return mm && mm.__esModule && Object.prototype.hasOwnProperty.call(mm, "default") ? mm.default : mm
    }

    function kH(mm) {
      if (mm.__esModule) return mm;
      var Hm = mm.default;
      if ("function" == typeof Hm) {
        var Um = function mm() {
          return this instanceof mm ? Reflect.construct(Hm, arguments, this.constructor) : Hm.apply(this, arguments)
        };
        Um.prototype = Hm.prototype
      } else Um = {};
      return Object.defineProperty(Um, "__esModule", {
        value: !0
      }), Object.keys(mm).forEach((function(Hm) {
        var dm = Object.getOwnPropertyDescriptor(mm, Hm);
        Object.defineProperty(Um, Hm, dm.get ? dm : {
          enumerable: !0,
          get: function() {
            return mm[Hm]
          }
        })
      })), Um
    }
    var RH, lH = {
      exports: {}
    };

    function IH() {
      if (RH) return lH.exports;
      RH = 1;
      var mm = String,
        Hm = function() {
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
      return lH.exports = Hm(), lH.exports.createColors = Hm, lH.exports
    }
    const NH = kH(Object.freeze(Object.defineProperty({
      __proto__: null,
      default: {}
    }, Symbol.toStringTag, {
      value: "Module"
    })));
    var sH, pH;

    function MH() {
      if (pH) return sH;
      pH = 1;
      let mm = IH(),
        Hm = NH;
      class Um extends Error {
        constructor(mm, Hm, dm, xm, Am, Dm) {
          super(mm), this.name = "CssSyntaxError", this.reason = mm, Am && (this.file = Am), xm && (this.source = xm), Dm && (this.plugin = Dm), "undefined" !== typeof Hm && "undefined" !== typeof dm && ("number" === typeof Hm ? (this.line = Hm, this.column = dm) : (this.line = Hm.line, this.column = Hm.column, this.endLine = dm.line, this.endColumn = dm.column)), this.setMessage(), Error.captureStackTrace && Error.captureStackTrace(this, Um)
        }
        setMessage() {
          this.message = this.plugin ? this.plugin + ": " : "", this.message += this.file ? this.file : "<css input>", "undefined" !== typeof this.line && (this.message += ":" + this.line + ":" + this.column), this.message += ": " + this.reason
        }
        showSourceCode(Um) {
          if (!this.source) return "";
          let dm = this.source;
          null == Um && (Um = mm.isColorSupported), Hm && Um && (dm = Hm(dm));
          let xm, Am, Dm = dm.split(/\r?\n/),
            Bm = Math.max(this.line - 3, 0),
            Pm = Math.min(this.line + 2, Dm.length),
            Lm = String(Pm).length;
          if (Um) {
            let {
              bold: Hm,
              gray: Um,
              red: dm
            } = mm.createColors(!0);
            xm = mm => Hm(dm(mm)), Am = mm => Um(mm)
          } else xm = Am = mm => mm;
          return Dm.slice(Bm, Pm).map(((mm, Hm) => {
            let Um = Bm + 1 + Hm,
              dm = " " + (" " + Um).slice(-Lm) + " | ";
            if (Um === this.line) {
              let Hm = Am(dm.replace(/\d/g, " ")) + mm.slice(0, this.column - 1).replace(/[^\t]/g, " ");
              return xm(">") + Am(dm) + mm + "\n " + Hm + xm("^")
            }
            return " " + Am(dm) + mm
          })).join("\n")
        }
        toString() {
          let mm = this.showSourceCode();
          return mm && (mm = "\n\n" + mm + "\n"), this.name + ": " + this.message + mm
        }
      }
      return sH = Um, Um.default = Um, sH
    }
    var KH, QH, qH, cH, vH, XH, tH, jH, ZH, CH, nH, oH, zH, JH, uH, TH, eH, SH, rH, gH, yH, EH, VH, WH, OH, fH, GH, wH, YH, iH, mU, HU, UU, dU, xU, AU, DU, BU, PU, LU, FU, hU, bU, aU, kU, RU, lU, IU, NU, sU, pU, MU, KU, QU = {};

    function qU() {
      return KH || (KH = 1, QU.isClean = Symbol("isClean"), QU.my = Symbol("my")), QU
    }

    function cU() {
      if (qH) return QH;
      qH = 1;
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
      class Hm {
        constructor(mm) {
          this.builder = mm
        }
        atrule(mm, Hm) {
          let Um = "@" + mm.name,
            dm = mm.params ? this.rawValue(mm, "params") : "";
          if ("undefined" !== typeof mm.raws.afterName ? Um += mm.raws.afterName : dm && (Um += " "), mm.nodes) this.block(mm, Um + dm);
          else {
            let xm = (mm.raws.between || "") + (Hm ? ";" : "");
            this.builder(Um + dm + xm, mm)
          }
        }
        beforeAfter(mm, Hm) {
          let Um;
          Um = "decl" === mm.type ? this.raw(mm, null, "beforeDecl") : "comment" === mm.type ? this.raw(mm, null, "beforeComment") : "before" === Hm ? this.raw(mm, null, "beforeRule") : this.raw(mm, null, "beforeClose");
          let dm = mm.parent,
            xm = 0;
          for (; dm && "root" !== dm.type;) xm += 1, dm = dm.parent;
          if (Um.includes("\n")) {
            let Hm = this.raw(mm, null, "indent");
            if (Hm.length)
              for (let mm = 0; mm < xm; mm++) Um += Hm
          }
          return Um
        }
        block(mm, Hm) {
          let Um, dm = this.raw(mm, "between", "beforeOpen");
          this.builder(Hm + dm + "{", mm, "start"), mm.nodes && mm.nodes.length ? (this.body(mm), Um = this.raw(mm, "after")) : Um = this.raw(mm, "after", "emptyBody"), Um && this.builder(Um), this.builder("}", mm, "end")
        }
        body(mm) {
          let Hm = mm.nodes.length - 1;
          for (; Hm > 0 && "comment" === mm.nodes[Hm].type;) Hm -= 1;
          let Um = this.raw(mm, "semicolon");
          for (let dm = 0; dm < mm.nodes.length; dm++) {
            let xm = mm.nodes[dm],
              Am = this.raw(xm, "before");
            Am && this.builder(Am), this.stringify(xm, Hm !== dm || Um)
          }
        }
        comment(mm) {
          let Hm = this.raw(mm, "left", "commentLeft"),
            Um = this.raw(mm, "right", "commentRight");
          this.builder("/*" + Hm + mm.text + Um + "*/", mm)
        }
        decl(mm, Hm) {
          let Um = this.raw(mm, "between", "colon"),
            dm = mm.prop + Um + this.rawValue(mm, "value");
          mm.important && (dm += mm.raws.important || " !important"), Hm && (dm += ";"), this.builder(dm, mm)
        }
        document(mm) {
          this.body(mm)
        }
        raw(Hm, Um, dm) {
          let xm;
          if (dm || (dm = Um), Um && (xm = Hm.raws[Um], "undefined" !== typeof xm)) return xm;
          let Am = Hm.parent;
          if ("before" === dm) {
            if (!Am || "root" === Am.type && Am.first === Hm) return "";
            if (Am && "document" === Am.type) return ""
          }
          if (!Am) return mm[dm];
          let Dm = Hm.root();
          if (Dm.rawCache || (Dm.rawCache = {}), "undefined" !== typeof Dm.rawCache[dm]) return Dm.rawCache[dm];
          if ("before" === dm || "after" === dm) return this.beforeAfter(Hm, dm);
          {
            let mm = "raw" + ((Bm = dm)[0].toUpperCase() + Bm.slice(1));
            this[mm] ? xm = this[mm](Dm, Hm) : Dm.walk((mm => {
              if (xm = mm.raws[Um], "undefined" !== typeof xm) return !1
            }))
          }
          var Bm;
          return "undefined" === typeof xm && (xm = mm[dm]), Dm.rawCache[dm] = xm, xm
        }
        rawBeforeClose(mm) {
          let Hm;
          return mm.walk((mm => {
            if (mm.nodes && mm.nodes.length > 0 && "undefined" !== typeof mm.raws.after) return Hm = mm.raws.after, Hm.includes("\n") && (Hm = Hm.replace(/[^\n]+$/, "")), !1
          })), Hm && (Hm = Hm.replace(/\S/g, "")), Hm
        }
        rawBeforeComment(mm, Hm) {
          let Um;
          return mm.walkComments((mm => {
            if ("undefined" !== typeof mm.raws.before) return Um = mm.raws.before, Um.includes("\n") && (Um = Um.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof Um ? Um = this.raw(Hm, null, "beforeDecl") : Um && (Um = Um.replace(/\S/g, "")), Um
        }
        rawBeforeDecl(mm, Hm) {
          let Um;
          return mm.walkDecls((mm => {
            if ("undefined" !== typeof mm.raws.before) return Um = mm.raws.before, Um.includes("\n") && (Um = Um.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof Um ? Um = this.raw(Hm, null, "beforeRule") : Um && (Um = Um.replace(/\S/g, "")), Um
        }
        rawBeforeOpen(mm) {
          let Hm;
          return mm.walk((mm => {
            if ("decl" !== mm.type && (Hm = mm.raws.between, "undefined" !== typeof Hm)) return !1
          })), Hm
        }
        rawBeforeRule(mm) {
          let Hm;
          return mm.walk((Um => {
            if (Um.nodes && (Um.parent !== mm || mm.first !== Um) && "undefined" !== typeof Um.raws.before) return Hm = Um.raws.before, Hm.includes("\n") && (Hm = Hm.replace(/[^\n]+$/, "")), !1
          })), Hm && (Hm = Hm.replace(/\S/g, "")), Hm
        }
        rawColon(mm) {
          let Hm;
          return mm.walkDecls((mm => {
            if ("undefined" !== typeof mm.raws.between) return Hm = mm.raws.between.replace(/[^\s:]/g, ""), !1
          })), Hm
        }
        rawEmptyBody(mm) {
          let Hm;
          return mm.walk((mm => {
            if (mm.nodes && 0 === mm.nodes.length && (Hm = mm.raws.after, "undefined" !== typeof Hm)) return !1
          })), Hm
        }
        rawIndent(mm) {
          if (mm.raws.indent) return mm.raws.indent;
          let Hm;
          return mm.walk((Um => {
            let dm = Um.parent;
            if (dm && dm !== mm && dm.parent && dm.parent === mm && "undefined" !== typeof Um.raws.before) {
              let mm = Um.raws.before.split("\n");
              return Hm = mm[mm.length - 1], Hm = Hm.replace(/\S/g, ""), !1
            }
          })), Hm
        }
        rawSemicolon(mm) {
          let Hm;
          return mm.walk((mm => {
            if (mm.nodes && mm.nodes.length && "decl" === mm.last.type && (Hm = mm.raws.semicolon, "undefined" !== typeof Hm)) return !1
          })), Hm
        }
        rawValue(mm, Hm) {
          let Um = mm[Hm],
            dm = mm.raws[Hm];
          return dm && dm.value === Um ? dm.raw : Um
        }
        root(mm) {
          this.body(mm), mm.raws.after && this.builder(mm.raws.after)
        }
        rule(mm) {
          this.block(mm, this.rawValue(mm, "selector")), mm.raws.ownSemicolon && this.builder(mm.raws.ownSemicolon, mm, "end")
        }
        stringify(mm, Hm) {
          if (!this[mm.type]) throw new Error("Unknown AST node type " + mm.type + ". Maybe you need to change PostCSS stringifier.");
          this[mm.type](mm, Hm)
        }
      }
      return QH = Hm, Hm.default = Hm, QH
    }

    function vU() {
      if (vH) return cH;
      vH = 1;
      let mm = cU();

      function Hm(Hm, Um) {
        new mm(Um).stringify(Hm)
      }
      return cH = Hm, Hm.default = Hm, cH
    }

    function XU() {
      if (tH) return XH;
      tH = 1;
      let {
        isClean: mm,
        my: Hm
      } = qU(), Um = MH(), dm = cU(), xm = vU();

      function Am(mm, Hm) {
        let Um = new mm.constructor;
        for (let dm in mm) {
          if (!Object.prototype.hasOwnProperty.call(mm, dm)) continue;
          if ("proxyCache" === dm) continue;
          let xm = mm[dm],
            Dm = typeof xm;
          "parent" === dm && "object" === Dm ? Hm && (Um[dm] = Hm) : "source" === dm ? Um[dm] = xm : Array.isArray(xm) ? Um[dm] = xm.map((mm => Am(mm, Um))) : ("object" === Dm && null !== xm && (xm = Am(xm)), Um[dm] = xm)
        }
        return Um
      }
      class Dm {
        constructor() {
          let Um = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          this.raws = {}, this[mm] = !1, this[Hm] = !0;
          for (let mm in Um)
            if ("nodes" === mm) {
              this.nodes = [];
              for (let Hm of Um[mm]) "function" === typeof Hm.clone ? this.append(Hm.clone()) : this.append(Hm)
            } else this[mm] = Um[mm]
        }
        addToError(mm) {
          if (mm.postcssNode = this, mm.stack && this.source && /\n\s{4}at /.test(mm.stack)) {
            let Hm = this.source;
            mm.stack = mm.stack.replace(/\n\s{4}at /, `$&${Hm.input.from}:${Hm.start.line}:${Hm.start.column}$&`)
          }
          return mm
        }
        after(mm) {
          return this.parent.insertAfter(this, mm), this
        }
        assign() {
          let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          for (let Hm in mm) this[Hm] = mm[Hm];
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
            Hm = Am(this);
          for (let Um in mm) Hm[Um] = mm[Um];
          return Hm
        }
        cloneAfter() {
          let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            Hm = this.clone(mm);
          return this.parent.insertAfter(this, Hm), Hm
        }
        cloneBefore() {
          let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            Hm = this.clone(mm);
          return this.parent.insertBefore(this, Hm), Hm
        }
        error(mm) {
          let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.source) {
            let {
              end: Um,
              start: dm
            } = this.rangeBy(Hm);
            return this.source.input.error(mm, {
              column: dm.column,
              line: dm.line
            }, {
              column: Um.column,
              line: Um.line
            }, Hm)
          }
          return new Um(mm)
        }
        getProxyProcessor() {
          return {
            get: (mm, Hm) => "proxyOf" === Hm ? mm : "root" === Hm ? () => mm.root().toProxy() : mm[Hm],
            set: (mm, Hm, Um) => (mm[Hm] === Um || (mm[Hm] = Um, "prop" !== Hm && "value" !== Hm && "name" !== Hm && "params" !== Hm && "important" !== Hm && "text" !== Hm || mm.markDirty()), !0)
          }
        }
        markDirty() {
          if (this[mm]) {
            this[mm] = !1;
            let Hm = this;
            for (; Hm = Hm.parent;) Hm[mm] = !1
          }
        }
        next() {
          if (!this.parent) return;
          let mm = this.parent.index(this);
          return this.parent.nodes[mm + 1]
        }
        positionBy(mm, Hm) {
          let Um = this.source.start;
          if (mm.index) Um = this.positionInside(mm.index, Hm);
          else if (mm.word) {
            let dm = (Hm = this.toString()).indexOf(mm.word); - 1 !== dm && (Um = this.positionInside(dm, Hm))
          }
          return Um
        }
        positionInside(mm, Hm) {
          let Um = Hm || this.toString(),
            dm = this.source.start.column,
            xm = this.source.start.line;
          for (let Am = 0; Am < mm; Am++) "\n" === Um[Am] ? (dm = 1, xm += 1) : dm += 1;
          return {
            column: dm,
            line: xm
          }
        }
        prev() {
          if (!this.parent) return;
          let mm = this.parent.index(this);
          return this.parent.nodes[mm - 1]
        }
        rangeBy(mm) {
          let Hm = {
              column: this.source.start.column,
              line: this.source.start.line
            },
            Um = this.source.end ? {
              column: this.source.end.column + 1,
              line: this.source.end.line
            } : {
              column: Hm.column + 1,
              line: Hm.line
            };
          if (mm.word) {
            let dm = this.toString(),
              xm = dm.indexOf(mm.word); - 1 !== xm && (Hm = this.positionInside(xm, dm), Um = this.positionInside(xm + mm.word.length, dm))
          } else mm.start ? Hm = {
            column: mm.start.column,
            line: mm.start.line
          } : mm.index && (Hm = this.positionInside(mm.index)), mm.end ? Um = {
            column: mm.end.column,
            line: mm.end.line
          } : "number" === typeof mm.endIndex ? Um = this.positionInside(mm.endIndex) : mm.index && (Um = this.positionInside(mm.index + 1));
          return (Um.line < Hm.line || Um.line === Hm.line && Um.column <= Hm.column) && (Um = {
            column: Hm.column + 1,
            line: Hm.line
          }), {
            end: Um,
            start: Hm
          }
        }
        raw(mm, Hm) {
          return (new dm).raw(this, mm, Hm)
        }
        remove() {
          return this.parent && this.parent.removeChild(this), this.parent = void 0, this
        }
        replaceWith() {
          if (this.parent) {
            let dm = this,
              xm = !1;
            for (var mm = arguments.length, Hm = new Array(mm), Um = 0; Um < mm; Um++) Hm[Um] = arguments[Um];
            for (let mm of Hm) mm === this ? xm = !0 : xm ? (this.parent.insertAfter(dm, mm), dm = mm) : this.parent.insertBefore(dm, mm);
            xm || this.remove()
          }
          return this
        }
        root() {
          let mm = this;
          for (; mm.parent && "document" !== mm.parent.type;) mm = mm.parent;
          return mm
        }
        toJSON(mm, Hm) {
          let Um = {},
            dm = null == Hm;
          Hm = Hm || new Map;
          let xm = 0;
          for (let Am in this) {
            if (!Object.prototype.hasOwnProperty.call(this, Am)) continue;
            if ("parent" === Am || "proxyCache" === Am) continue;
            let mm = this[Am];
            if (Array.isArray(mm)) Um[Am] = mm.map((mm => "object" === typeof mm && mm.toJSON ? mm.toJSON(null, Hm) : mm));
            else if ("object" === typeof mm && mm.toJSON) Um[Am] = mm.toJSON(null, Hm);
            else if ("source" === Am) {
              let dm = Hm.get(mm.input);
              null == dm && (dm = xm, Hm.set(mm.input, xm), xm++), Um[Am] = {
                end: mm.end,
                inputId: dm,
                start: mm.start
              }
            } else Um[Am] = mm
          }
          return dm && (Um.inputs = [...Hm.keys()].map((mm => mm.toJSON()))), Um
        }
        toProxy() {
          return this.proxyCache || (this.proxyCache = new Proxy(this, this.getProxyProcessor())), this.proxyCache
        }
        toString() {
          let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : xm;
          mm.stringify && (mm = mm.stringify);
          let Hm = "";
          return mm(this, (mm => {
            Hm += mm
          })), Hm
        }
        warn(mm, Hm, Um) {
          let dm = {
            node: this
          };
          for (let xm in Um) dm[xm] = Um[xm];
          return mm.warn(Hm, dm)
        }
        get proxyOf() {
          return this
        }
      }
      return XH = Dm, Dm.default = Dm, XH
    }

    function tU() {
      if (ZH) return jH;
      ZH = 1;
      let mm = XU();
      class Hm extends mm {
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
      return jH = Hm, Hm.default = Hm, jH
    }

    function jU() {
      if (nH) return CH;
      nH = 1;
      return CH = {
        nanoid: function() {
          let mm = "",
            Hm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 21;
          for (; Hm--;) mm += "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict" [64 * Math.random() | 0];
          return mm
        },
        customAlphabet: function(mm) {
          let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 21;
          return function() {
            let Um = "",
              dm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Hm;
            for (; dm--;) Um += mm[Math.random() * mm.length | 0];
            return Um
          }
        }
      }, CH
    }

    function ZU() {
      if (zH) return oH;
      zH = 1;
      let {
        SourceMapConsumer: mm,
        SourceMapGenerator: Hm
      } = NH, {
        existsSync: Um,
        readFileSync: dm
      } = NH, {
        dirname: xm,
        join: Am
      } = NH;
      class Dm {
        constructor(mm, Hm) {
          if (!1 === Hm.map) return;
          this.loadAnnotation(mm), this.inline = this.startWith(this.annotation, "data:");
          let Um = Hm.map ? Hm.map.prev : void 0,
            dm = this.loadMap(Hm.from, Um);
          !this.mapFile && Hm.from && (this.mapFile = Hm.from), this.mapFile && (this.root = xm(this.mapFile)), dm && (this.text = dm)
        }
        consumer() {
          return this.consumerCache || (this.consumerCache = new mm(this.text)), this.consumerCache
        }
        decodeInline(mm) {
          if (/^data:application\/json;charset=utf-?8,/.test(mm) || /^data:application\/json,/.test(mm)) return decodeURIComponent(mm.substr(RegExp.lastMatch.length));
          if (/^data:application\/json;charset=utf-?8;base64,/.test(mm) || /^data:application\/json;base64,/.test(mm)) return Hm = mm.substr(RegExp.lastMatch.length), Buffer ? Buffer.from(Hm, "base64").toString() : window.atob(Hm);
          var Hm;
          let Um = mm.match(/data:application\/json;([^,]+),/)[1];
          throw new Error("Unsupported source map encoding " + Um)
        }
        getAnnotationURL(mm) {
          return mm.replace(/^\/\*\s*# sourceMappingURL=/, "").trim()
        }
        isMap(mm) {
          return "object" === typeof mm && ("string" === typeof mm.mappings || "string" === typeof mm._mappings || Array.isArray(mm.sections))
        }
        loadAnnotation(mm) {
          let Hm = mm.match(/\/\*\s*# sourceMappingURL=/gm);
          if (!Hm) return;
          let Um = mm.lastIndexOf(Hm.pop()),
            dm = mm.indexOf("*/", Um);
          Um > -1 && dm > -1 && (this.annotation = this.getAnnotationURL(mm.substring(Um, dm)))
        }
        loadFile(mm) {
          if (this.root = xm(mm), Um(mm)) return this.mapFile = mm, dm(mm, "utf-8").toString().trim()
        }
        loadMap(Um, dm) {
          if (!1 === dm) return !1;
          if (dm) {
            if ("string" === typeof dm) return dm;
            if ("function" !== typeof dm) {
              if (dm instanceof mm) return Hm.fromSourceMap(dm).toString();
              if (dm instanceof Hm) return dm.toString();
              if (this.isMap(dm)) return JSON.stringify(dm);
              throw new Error("Unsupported previous source map format: " + dm.toString())
            } {
              let mm = dm(Um);
              if (mm) {
                let Hm = this.loadFile(mm);
                if (!Hm) throw new Error("Unable to load previous source map: " + mm.toString());
                return Hm
              }
            }
          } else {
            if (this.inline) return this.decodeInline(this.annotation);
            if (this.annotation) {
              let mm = this.annotation;
              return Um && (mm = Am(xm(Um), mm)), this.loadFile(mm)
            }
          }
        }
        startWith(mm, Hm) {
          return !!mm && mm.substr(0, Hm.length) === Hm
        }
        withContent() {
          return !!(this.consumer().sourcesContent && this.consumer().sourcesContent.length > 0)
        }
      }
      return oH = Dm, Dm.default = Dm, oH
    }

    function CU() {
      if (uH) return JH;
      uH = 1;
      let {
        SourceMapConsumer: mm,
        SourceMapGenerator: Hm
      } = NH, {
        fileURLToPath: Um,
        pathToFileURL: dm
      } = NH, {
        isAbsolute: xm,
        resolve: Am
      } = NH, {
        nanoid: Dm
      } = jU(), Bm = NH, Pm = MH(), Lm = ZU(), Fm = Symbol("fromOffsetCache"), hm = Boolean(mm && Hm), bm = Boolean(Am && xm);
      class am {
        constructor(mm) {
          let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (null === mm || "undefined" === typeof mm || "object" === typeof mm && !mm.toString) throw new Error(`PostCSS received ${mm} instead of CSS string`);
          if (this.css = mm.toString(), "\ufeff" === this.css[0] || "\ufffe" === this.css[0] ? (this.hasBOM = !0, this.css = this.css.slice(1)) : this.hasBOM = !1, Hm.from && (!bm || /^\w+:\/\//.test(Hm.from) || xm(Hm.from) ? this.file = Hm.from : this.file = Am(Hm.from)), bm && hm) {
            let mm = new Lm(this.css, Hm);
            if (mm.text) {
              this.map = mm;
              let Hm = mm.consumer().file;
              !this.file && Hm && (this.file = this.mapResolve(Hm))
            }
          }
          this.file || (this.id = "<input css " + Dm(6) + ">"), this.map && (this.map.file = this.from)
        }
        error(mm, Hm, Um) {
          let xm, Am, Dm, Bm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
          if (Hm && "object" === typeof Hm) {
            let mm = Hm,
              dm = Um;
            if ("number" === typeof mm.offset) {
              let dm = this.fromOffset(mm.offset);
              Hm = dm.line, Um = dm.col
            } else Hm = mm.line, Um = mm.column;
            if ("number" === typeof dm.offset) {
              let mm = this.fromOffset(dm.offset);
              Am = mm.line, Dm = mm.col
            } else Am = dm.line, Dm = dm.column
          } else if (!Um) {
            let mm = this.fromOffset(Hm);
            Hm = mm.line, Um = mm.col
          }
          let Lm = this.origin(Hm, Um, Am, Dm);
          return xm = Lm ? new Pm(mm, void 0 === Lm.endLine ? Lm.line : {
            column: Lm.column,
            line: Lm.line
          }, void 0 === Lm.endLine ? Lm.column : {
            column: Lm.endColumn,
            line: Lm.endLine
          }, Lm.source, Lm.file, Bm.plugin) : new Pm(mm, void 0 === Am ? Hm : {
            column: Um,
            line: Hm
          }, void 0 === Am ? Um : {
            column: Dm,
            line: Am
          }, this.css, this.file, Bm.plugin), xm.input = {
            column: Um,
            endColumn: Dm,
            endLine: Am,
            line: Hm,
            source: this.css
          }, this.file && (dm && (xm.input.url = dm(this.file).toString()), xm.input.file = this.file), xm
        }
        fromOffset(mm) {
          let Hm, Um;
          if (this[Fm]) Um = this[Fm];
          else {
            let mm = this.css.split("\n");
            Um = new Array(mm.length);
            let Hm = 0;
            for (let dm = 0, xm = mm.length; dm < xm; dm++) Um[dm] = Hm, Hm += mm[dm].length + 1;
            this[Fm] = Um
          }
          Hm = Um[Um.length - 1];
          let dm = 0;
          if (mm >= Hm) dm = Um.length - 1;
          else {
            let Hm, xm = Um.length - 2;
            for (; dm < xm;)
              if (Hm = dm + (xm - dm >> 1), mm < Um[Hm]) xm = Hm - 1;
              else {
                if (!(mm >= Um[Hm + 1])) {
                  dm = Hm;
                  break
                }
                dm = Hm + 1
              }
          }
          return {
            col: mm - Um[dm] + 1,
            line: dm + 1
          }
        }
        mapResolve(mm) {
          return /^\w+:\/\//.test(mm) ? mm : Am(this.map.consumer().sourceRoot || this.map.root || ".", mm)
        }
        origin(mm, Hm, Am, Dm) {
          if (!this.map) return !1;
          let Bm, Pm, Lm = this.map.consumer(),
            Fm = Lm.originalPositionFor({
              column: Hm,
              line: mm
            });
          if (!Fm.source) return !1;
          "number" === typeof Am && (Bm = Lm.originalPositionFor({
            column: Dm,
            line: Am
          })), Pm = xm(Fm.source) ? dm(Fm.source) : new URL(Fm.source, this.map.consumer().sourceRoot || dm(this.map.mapFile));
          let hm = {
            column: Fm.column,
            endColumn: Bm && Bm.column,
            endLine: Bm && Bm.line,
            line: Fm.line,
            url: Pm.toString()
          };
          if ("file:" === Pm.protocol) {
            if (!Um) throw new Error("file: protocol is not available in this PostCSS build");
            hm.file = Um(Pm)
          }
          let bm = Lm.sourceContentFor(Fm.source);
          return bm && (hm.source = bm), hm
        }
        toJSON() {
          let mm = {};
          for (let Hm of ["hasBOM", "css", "file", "id"]) null != this[Hm] && (mm[Hm] = this[Hm]);
          return this.map && (mm.map = {
            ...this.map
          }, mm.map.consumerCache && (mm.map.consumerCache = void 0)), mm
        }
        get from() {
          return this.file || this.id
        }
      }
      return JH = am, am.default = am, Bm && Bm.registerInput && Bm.registerInput(am), JH
    }

    function nU() {
      if (eH) return TH;
      eH = 1;
      let {
        SourceMapConsumer: mm,
        SourceMapGenerator: Hm
      } = NH, {
        dirname: Um,
        relative: dm,
        resolve: xm,
        sep: Am
      } = NH, {
        pathToFileURL: Dm
      } = NH, Bm = CU(), Pm = Boolean(mm && Hm), Lm = Boolean(Um && xm && dm && Am);
      return TH = class {
        constructor(mm, Hm, Um, dm) {
          this.stringify = mm, this.mapOpts = Um.map || {}, this.root = Hm, this.opts = Um, this.css = dm, this.originalCSS = dm, this.usesFileUrls = !this.mapOpts.from && this.mapOpts.absolute, this.memoizedFileURLs = new Map, this.memoizedPaths = new Map, this.memoizedURLs = new Map
        }
        addAnnotation() {
          let mm;
          mm = this.isInline() ? "data:application/json;base64," + this.toBase64(this.map.toString()) : "string" === typeof this.mapOpts.annotation ? this.mapOpts.annotation : "function" === typeof this.mapOpts.annotation ? this.mapOpts.annotation(this.opts.to, this.root) : this.outputFile() + ".map";
          let Hm = "\n";
          this.css.includes("\r\n") && (Hm = "\r\n"), this.css += Hm + "/*# sourceMappingURL=" + mm + " */"
        }
        applyPrevMaps() {
          for (let Hm of this.previous()) {
            let dm, xm = this.toUrl(this.path(Hm.file)),
              Am = Hm.root || Um(Hm.file);
            !1 === this.mapOpts.sourcesContent ? (dm = new mm(Hm.text), dm.sourcesContent && (dm.sourcesContent = null)) : dm = Hm.consumer(), this.map.applySourceMap(dm, xm, this.toUrl(this.path(Am)))
          }
        }
        clearAnnotation() {
          if (!1 !== this.mapOpts.annotation)
            if (this.root) {
              let mm;
              for (let Hm = this.root.nodes.length - 1; Hm >= 0; Hm--) mm = this.root.nodes[Hm], "comment" === mm.type && 0 === mm.text.indexOf("# sourceMappingURL=") && this.root.removeChild(Hm)
            } else this.css && (this.css = this.css.replace(/\n*?\/\*#[\S\s]*?\*\/$/gm, ""))
        }
        generate() {
          if (this.clearAnnotation(), Lm && Pm && this.isMap()) return this.generateMap();
          {
            let mm = "";
            return this.stringify(this.root, (Hm => {
              mm += Hm
            })), [mm]
          }
        }
        generateMap() {
          if (this.root) this.generateString();
          else if (1 === this.previous().length) {
            let mm = this.previous()[0].consumer();
            mm.file = this.outputFile(), this.map = Hm.fromSourceMap(mm, {
              ignoreInvalidMapping: !0
            })
          } else this.map = new Hm({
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
          this.css = "", this.map = new Hm({
            file: this.outputFile(),
            ignoreInvalidMapping: !0
          });
          let mm, Um, dm = 1,
            xm = 1,
            Am = "<no source>",
            Dm = {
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
          this.stringify(this.root, ((Hm, Bm, Pm) => {
            if (this.css += Hm, Bm && "end" !== Pm && (Dm.generated.line = dm, Dm.generated.column = xm - 1, Bm.source && Bm.source.start ? (Dm.source = this.sourcePath(Bm), Dm.original.line = Bm.source.start.line, Dm.original.column = Bm.source.start.column - 1, this.map.addMapping(Dm)) : (Dm.source = Am, Dm.original.line = 1, Dm.original.column = 0, this.map.addMapping(Dm))), mm = Hm.match(/\n/g), mm ? (dm += mm.length, Um = Hm.lastIndexOf("\n"), xm = Hm.length - Um) : xm += Hm.length, Bm && "start" !== Pm) {
              let mm = Bm.parent || {
                raws: {}
              };
              ("decl" === Bm.type || "atrule" === Bm.type && !Bm.nodes) && Bm === mm.last && !mm.raws.semicolon || (Bm.source && Bm.source.end ? (Dm.source = this.sourcePath(Bm), Dm.original.line = Bm.source.end.line, Dm.original.column = Bm.source.end.column - 1, Dm.generated.line = dm, Dm.generated.column = xm - 2, this.map.addMapping(Dm)) : (Dm.source = Am, Dm.original.line = 1, Dm.original.column = 0, Dm.generated.line = dm, Dm.generated.column = xm - 1, this.map.addMapping(Dm)))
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
          let Hm = this.memoizedPaths.get(mm);
          if (Hm) return Hm;
          let Am = this.opts.to ? Um(this.opts.to) : ".";
          "string" === typeof this.mapOpts.annotation && (Am = Um(xm(Am, this.mapOpts.annotation)));
          let Dm = dm(Am, mm);
          return this.memoizedPaths.set(mm, Dm), Dm
        }
        previous() {
          if (!this.previousMaps)
            if (this.previousMaps = [], this.root) this.root.walk((mm => {
              if (mm.source && mm.source.input.map) {
                let Hm = mm.source.input.map;
                this.previousMaps.includes(Hm) || this.previousMaps.push(Hm)
              }
            }));
            else {
              let mm = new Bm(this.originalCSS, this.opts);
              mm.map && this.previousMaps.push(mm.map)
            } return this.previousMaps
        }
        setSourcesContent() {
          let mm = {};
          if (this.root) this.root.walk((Hm => {
            if (Hm.source) {
              let Um = Hm.source.input.from;
              if (Um && !mm[Um]) {
                mm[Um] = !0;
                let dm = this.usesFileUrls ? this.toFileUrl(Um) : this.toUrl(this.path(Um));
                this.map.setSourceContent(dm, Hm.source.input.css)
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
          let Hm = this.memoizedFileURLs.get(mm);
          if (Hm) return Hm;
          if (Dm) {
            let Hm = Dm(mm).toString();
            return this.memoizedFileURLs.set(mm, Hm), Hm
          }
          throw new Error("`map.absolute` option is not available in this PostCSS build")
        }
        toUrl(mm) {
          let Hm = this.memoizedURLs.get(mm);
          if (Hm) return Hm;
          "\\" === Am && (mm = mm.replace(/\\/g, "/"));
          let Um = encodeURI(mm).replace(/[#?]/g, encodeURIComponent);
          return this.memoizedURLs.set(mm, Um), Um
        }
      }
    }

    function oU() {
      if (rH) return SH;
      rH = 1;
      let mm = XU();
      class Hm extends mm {
        constructor(mm) {
          super(mm), this.type = "comment"
        }
      }
      return SH = Hm, Hm.default = Hm, SH
    }

    function zU() {
      if (yH) return gH;
      yH = 1;
      let mm, Hm, Um, dm, {
          isClean: xm,
          my: Am
        } = qU(),
        Dm = tU(),
        Bm = oU(),
        Pm = XU();

      function Lm(mm) {
        return mm.map((mm => (mm.nodes && (mm.nodes = Lm(mm.nodes)), delete mm.source, mm)))
      }

      function Fm(mm) {
        if (mm[xm] = !1, mm.proxyOf.nodes)
          for (let Hm of mm.proxyOf.nodes) Fm(Hm)
      }
      class hm extends Pm {
        append() {
          for (var mm = arguments.length, Hm = new Array(mm), Um = 0; Um < mm; Um++) Hm[Um] = arguments[Um];
          for (let dm of Hm) {
            let mm = this.normalize(dm, this.last);
            for (let Hm of mm) this.proxyOf.nodes.push(Hm)
          }
          return this.markDirty(), this
        }
        cleanRaws(mm) {
          if (super.cleanRaws(mm), this.nodes)
            for (let Hm of this.nodes) Hm.cleanRaws(mm)
        }
        each(mm) {
          if (!this.proxyOf.nodes) return;
          let Hm, Um, dm = this.getIterator();
          for (; this.indexes[dm] < this.proxyOf.nodes.length && (Hm = this.indexes[dm], Um = mm(this.proxyOf.nodes[Hm], Hm), !1 !== Um);) this.indexes[dm] += 1;
          return delete this.indexes[dm], Um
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
            get: (mm, Hm) => "proxyOf" === Hm ? mm : mm[Hm] ? "each" === Hm || "string" === typeof Hm && Hm.startsWith("walk") ? function() {
              for (var Um = arguments.length, dm = new Array(Um), xm = 0; xm < Um; xm++) dm[xm] = arguments[xm];
              return mm[Hm](...dm.map((mm => "function" === typeof mm ? (Hm, Um) => mm(Hm.toProxy(), Um) : mm)))
            } : "every" === Hm || "some" === Hm ? Um => mm[Hm]((function(mm) {
              for (var Hm = arguments.length, dm = new Array(Hm > 1 ? Hm - 1 : 0), xm = 1; xm < Hm; xm++) dm[xm - 1] = arguments[xm];
              return Um(mm.toProxy(), ...dm)
            })) : "root" === Hm ? () => mm.root().toProxy() : "nodes" === Hm ? mm.nodes.map((mm => mm.toProxy())) : "first" === Hm || "last" === Hm ? mm[Hm].toProxy() : mm[Hm] : mm[Hm],
            set: (mm, Hm, Um) => (mm[Hm] === Um || (mm[Hm] = Um, "name" !== Hm && "params" !== Hm && "selector" !== Hm || mm.markDirty()), !0)
          }
        }
        index(mm) {
          return "number" === typeof mm ? mm : (mm.proxyOf && (mm = mm.proxyOf), this.proxyOf.nodes.indexOf(mm))
        }
        insertAfter(mm, Hm) {
          let Um, dm = this.index(mm),
            xm = this.normalize(Hm, this.proxyOf.nodes[dm]).reverse();
          dm = this.index(mm);
          for (let Am of xm) this.proxyOf.nodes.splice(dm + 1, 0, Am);
          for (let Am in this.indexes) Um = this.indexes[Am], dm < Um && (this.indexes[Am] = Um + xm.length);
          return this.markDirty(), this
        }
        insertBefore(mm, Hm) {
          let Um, dm = this.index(mm),
            xm = 0 === dm && "prepend",
            Am = this.normalize(Hm, this.proxyOf.nodes[dm], xm).reverse();
          dm = this.index(mm);
          for (let Dm of Am) this.proxyOf.nodes.splice(dm, 0, Dm);
          for (let Dm in this.indexes) Um = this.indexes[Dm], dm <= Um && (this.indexes[Dm] = Um + Am.length);
          return this.markDirty(), this
        }
        normalize(dm, Pm) {
          if ("string" === typeof dm) dm = Lm(mm(dm).nodes);
          else if ("undefined" === typeof dm) dm = [];
          else if (Array.isArray(dm)) {
            dm = dm.slice(0);
            for (let mm of dm) mm.parent && mm.parent.removeChild(mm, "ignore")
          } else if ("root" === dm.type && "document" !== this.type) {
            dm = dm.nodes.slice(0);
            for (let mm of dm) mm.parent && mm.parent.removeChild(mm, "ignore")
          } else if (dm.type) dm = [dm];
          else if (dm.prop) {
            if ("undefined" === typeof dm.value) throw new Error("Value field is missed in node creation");
            "string" !== typeof dm.value && (dm.value = String(dm.value)), dm = [new Dm(dm)]
          } else if (dm.selector) dm = [new Hm(dm)];
          else if (dm.name) dm = [new Um(dm)];
          else {
            if (!dm.text) throw new Error("Unknown node type in node creation");
            dm = [new Bm(dm)]
          }
          return dm.map((mm => (mm[Am] || hm.rebuild(mm), (mm = mm.proxyOf).parent && mm.parent.removeChild(mm), mm[xm] && Fm(mm), "undefined" === typeof mm.raws.before && Pm && "undefined" !== typeof Pm.raws.before && (mm.raws.before = Pm.raws.before.replace(/\S/g, "")), mm.parent = this.proxyOf, mm)))
        }
        prepend() {
          for (var mm = arguments.length, Hm = new Array(mm), Um = 0; Um < mm; Um++) Hm[Um] = arguments[Um];
          Hm = Hm.reverse();
          for (let dm of Hm) {
            let mm = this.normalize(dm, this.first, "prepend").reverse();
            for (let Hm of mm) this.proxyOf.nodes.unshift(Hm);
            for (let Hm in this.indexes) this.indexes[Hm] = this.indexes[Hm] + mm.length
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
          let Hm;
          mm = this.index(mm), this.proxyOf.nodes[mm].parent = void 0, this.proxyOf.nodes.splice(mm, 1);
          for (let Um in this.indexes) Hm = this.indexes[Um], Hm >= mm && (this.indexes[Um] = Hm - 1);
          return this.markDirty(), this
        }
        replaceValues(mm, Hm, Um) {
          return Um || (Um = Hm, Hm = {}), this.walkDecls((dm => {
            Hm.props && !Hm.props.includes(dm.prop) || Hm.fast && !dm.value.includes(Hm.fast) || (dm.value = dm.value.replace(mm, Um))
          })), this.markDirty(), this
        }
        some(mm) {
          return this.nodes.some(mm)
        }
        walk(mm) {
          return this.each(((Hm, Um) => {
            let dm;
            try {
              dm = mm(Hm, Um)
            } catch (xm) {
              throw Hm.addToError(xm)
            }
            return !1 !== dm && Hm.walk && (dm = Hm.walk(mm)), dm
          }))
        }
        walkAtRules(mm, Hm) {
          return Hm ? mm instanceof RegExp ? this.walk(((Um, dm) => {
            if ("atrule" === Um.type && mm.test(Um.name)) return Hm(Um, dm)
          })) : this.walk(((Um, dm) => {
            if ("atrule" === Um.type && Um.name === mm) return Hm(Um, dm)
          })) : (Hm = mm, this.walk(((mm, Um) => {
            if ("atrule" === mm.type) return Hm(mm, Um)
          })))
        }
        walkComments(mm) {
          return this.walk(((Hm, Um) => {
            if ("comment" === Hm.type) return mm(Hm, Um)
          }))
        }
        walkDecls(mm, Hm) {
          return Hm ? mm instanceof RegExp ? this.walk(((Um, dm) => {
            if ("decl" === Um.type && mm.test(Um.prop)) return Hm(Um, dm)
          })) : this.walk(((Um, dm) => {
            if ("decl" === Um.type && Um.prop === mm) return Hm(Um, dm)
          })) : (Hm = mm, this.walk(((mm, Um) => {
            if ("decl" === mm.type) return Hm(mm, Um)
          })))
        }
        walkRules(mm, Hm) {
          return Hm ? mm instanceof RegExp ? this.walk(((Um, dm) => {
            if ("rule" === Um.type && mm.test(Um.selector)) return Hm(Um, dm)
          })) : this.walk(((Um, dm) => {
            if ("rule" === Um.type && Um.selector === mm) return Hm(Um, dm)
          })) : (Hm = mm, this.walk(((mm, Um) => {
            if ("rule" === mm.type) return Hm(mm, Um)
          })))
        }
        get first() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[0]
        }
        get last() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[this.proxyOf.nodes.length - 1]
        }
      }
      return hm.registerParse = Hm => {
        mm = Hm
      }, hm.registerRule = mm => {
        Hm = mm
      }, hm.registerAtRule = mm => {
        Um = mm
      }, hm.registerRoot = mm => {
        dm = mm
      }, gH = hm, hm.default = hm, hm.rebuild = mm => {
        "atrule" === mm.type ? Object.setPrototypeOf(mm, Um.prototype) : "rule" === mm.type ? Object.setPrototypeOf(mm, Hm.prototype) : "decl" === mm.type ? Object.setPrototypeOf(mm, Dm.prototype) : "comment" === mm.type ? Object.setPrototypeOf(mm, Bm.prototype) : "root" === mm.type && Object.setPrototypeOf(mm, dm.prototype), mm[Am] = !0, mm.nodes && mm.nodes.forEach((mm => {
          hm.rebuild(mm)
        }))
      }, gH
    }

    function JU() {
      if (VH) return EH;
      VH = 1;
      let mm, Hm, Um = zU();
      class dm extends Um {
        constructor(mm) {
          super({
            type: "document",
            ...mm
          }), this.nodes || (this.nodes = [])
        }
        toResult() {
          let Um = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new mm(new Hm, this, Um).stringify()
        }
      }
      return dm.registerLazyResult = Hm => {
        mm = Hm
      }, dm.registerProcessor = mm => {
        Hm = mm
      }, EH = dm, dm.default = dm, EH
    }

    function uU() {
      if (OH) return WH;
      OH = 1;
      let mm = {};
      return WH = function(Hm) {
        mm[Hm] || (mm[Hm] = !0, "undefined" !== typeof console && console.warn && console.warn(Hm))
      }
    }

    function TU() {
      if (GH) return fH;
      GH = 1;
      class mm {
        constructor(mm) {
          let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.type = "warning", this.text = mm, Hm.node && Hm.node.source) {
            let mm = Hm.node.rangeBy(Hm);
            this.line = mm.start.line, this.column = mm.start.column, this.endLine = mm.end.line, this.endColumn = mm.end.column
          }
          for (let Um in Hm) this[Um] = Hm[Um]
        }
        toString() {
          return this.node ? this.node.error(this.text, {
            index: this.index,
            plugin: this.plugin,
            word: this.word
          }).message : this.plugin ? this.plugin + ": " + this.text : this.text
        }
      }
      return fH = mm, mm.default = mm, fH
    }

    function eU() {
      if (YH) return wH;
      YH = 1;
      let mm = TU();
      class Hm {
        constructor(mm, Hm, Um) {
          this.processor = mm, this.messages = [], this.root = Hm, this.opts = Um, this.css = void 0, this.map = void 0
        }
        toString() {
          return this.css
        }
        warn(Hm) {
          let Um = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          Um.plugin || this.lastPlugin && this.lastPlugin.postcssPlugin && (Um.plugin = this.lastPlugin.postcssPlugin);
          let dm = new mm(Hm, Um);
          return this.messages.push(dm), dm
        }
        warnings() {
          return this.messages.filter((mm => "warning" === mm.type))
        }
        get content() {
          return this.css
        }
      }
      return wH = Hm, Hm.default = Hm, wH
    }

    function SU() {
      if (UU) return HU;
      UU = 1;
      let mm = zU();
      class Hm extends mm {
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
      return HU = Hm, Hm.default = Hm, mm.registerAtRule(Hm), HU
    }

    function rU() {
      if (xU) return dU;
      xU = 1;
      let mm, Hm, Um = zU();
      class dm extends Um {
        constructor(mm) {
          super(mm), this.type = "root", this.nodes || (this.nodes = [])
        }
        normalize(mm, Hm, Um) {
          let dm = super.normalize(mm);
          if (Hm)
            if ("prepend" === Um) this.nodes.length > 1 ? Hm.raws.before = this.nodes[1].raws.before : delete Hm.raws.before;
            else if (this.first !== Hm)
            for (let xm of dm) xm.raws.before = Hm.raws.before;
          return dm
        }
        removeChild(mm, Hm) {
          let Um = this.index(mm);
          return !Hm && 0 === Um && this.nodes.length > 1 && (this.nodes[1].raws.before = this.nodes[Um].raws.before), super.removeChild(mm)
        }
        toResult() {
          let Um = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new mm(new Hm, this, Um).stringify()
        }
      }
      return dm.registerLazyResult = Hm => {
        mm = Hm
      }, dm.registerProcessor = mm => {
        Hm = mm
      }, dU = dm, dm.default = dm, Um.registerRoot(dm), dU
    }

    function gU() {
      if (DU) return AU;
      DU = 1;
      let mm = {
        comma: Hm => mm.split(Hm, [","], !0),
        space: Hm => mm.split(Hm, [" ", "\n", "\t"]),
        split(mm, Hm, Um) {
          let dm = [],
            xm = "",
            Am = !1,
            Dm = 0,
            Bm = !1,
            Pm = "",
            Lm = !1;
          for (let Fm of mm) Lm ? Lm = !1 : "\\" === Fm ? Lm = !0 : Bm ? Fm === Pm && (Bm = !1) : '"' === Fm || "'" === Fm ? (Bm = !0, Pm = Fm) : "(" === Fm ? Dm += 1 : ")" === Fm ? Dm > 0 && (Dm -= 1) : 0 === Dm && Hm.includes(Fm) && (Am = !0), Am ? ("" !== xm && dm.push(xm.trim()), xm = "", Am = !1) : xm += Fm;
          return (Um || "" !== xm) && dm.push(xm.trim()), dm
        }
      };
      return AU = mm, mm.default = mm, AU
    }

    function yU() {
      if (PU) return BU;
      PU = 1;
      let mm = zU(),
        Hm = gU();
      class Um extends mm {
        constructor(mm) {
          super(mm), this.type = "rule", this.nodes || (this.nodes = [])
        }
        get selectors() {
          return Hm.comma(this.selector)
        }
        set selectors(mm) {
          let Hm = this.selector ? this.selector.match(/,\s*/) : null,
            Um = Hm ? Hm[0] : "," + this.raw("between", "beforeOpen");
          this.selector = mm.join(Um)
        }
      }
      return BU = Um, Um.default = Um, mm.registerRule(Um), BU
    }

    function EU() {
      if (FU) return LU;
      FU = 1;
      let mm = tU(),
        Hm = function() {
          if (mU) return iH;
          mU = 1;
          const mm = "'".charCodeAt(0),
            Hm = '"'.charCodeAt(0),
            Um = "\\".charCodeAt(0),
            dm = "/".charCodeAt(0),
            xm = "\n".charCodeAt(0),
            Am = " ".charCodeAt(0),
            Dm = "\f".charCodeAt(0),
            Bm = "\t".charCodeAt(0),
            Pm = "\r".charCodeAt(0),
            Lm = "[".charCodeAt(0),
            Fm = "]".charCodeAt(0),
            hm = "(".charCodeAt(0),
            bm = ")".charCodeAt(0),
            am = "{".charCodeAt(0),
            km = "}".charCodeAt(0),
            Rm = ";".charCodeAt(0),
            lm = "*".charCodeAt(0),
            Im = ":".charCodeAt(0),
            Nm = "@".charCodeAt(0),
            sm = /[\t\n\f\r "#'()/;[\\\]{}]/g,
            pm = /[\t\n\f\r !"#'():;@[\\\]{}]|\/(?=\*)/g,
            Mm = /.[\r\n"'(/\\]/,
            Km = /[\da-f]/i;
          return iH = function(Qm) {
            let qm, cm, Xm, tm, jm, Zm, Cm, nm, om, zm, Jm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
              um = Qm.css.valueOf(),
              Tm = Jm.ignoreErrors,
              em = um.length,
              Sm = 0,
              rm = [],
              gm = [];

            function ym(mm) {
              throw Qm.error("Unclosed " + mm, Sm)
            }
            return {
              back: function(mm) {
                gm.push(mm)
              },
              endOfFile: function() {
                return 0 === gm.length && Sm >= em
              },
              nextToken: function(Qm) {
                if (gm.length) return gm.pop();
                if (Sm >= em) return;
                let Jm = !!Qm && Qm.ignoreUnclosed;
                switch (qm = um.charCodeAt(Sm), qm) {
                  case xm:
                  case Am:
                  case Bm:
                  case Pm:
                  case Dm:
                    cm = Sm;
                    do {
                      cm += 1, qm = um.charCodeAt(cm)
                    } while (qm === Am || qm === xm || qm === Bm || qm === Pm || qm === Dm);
                    zm = ["space", um.slice(Sm, cm)], Sm = cm - 1;
                    break;
                  case Lm:
                  case Fm:
                  case am:
                  case km:
                  case Im:
                  case Rm:
                  case bm: {
                    let mm = String.fromCharCode(qm);
                    zm = [mm, mm, Sm];
                    break
                  }
                  case hm:
                    if (nm = rm.length ? rm.pop()[1] : "", om = um.charCodeAt(Sm + 1), "url" === nm && om !== mm && om !== Hm && om !== Am && om !== xm && om !== Bm && om !== Dm && om !== Pm) {
                      cm = Sm;
                      do {
                        if (Zm = !1, cm = um.indexOf(")", cm + 1), -1 === cm) {
                          if (Tm || Jm) {
                            cm = Sm;
                            break
                          }
                          ym("bracket")
                        }
                        for (Cm = cm; um.charCodeAt(Cm - 1) === Um;) Cm -= 1, Zm = !Zm
                      } while (Zm);
                      zm = ["brackets", um.slice(Sm, cm + 1), Sm, cm], Sm = cm
                    } else cm = um.indexOf(")", Sm + 1), tm = um.slice(Sm, cm + 1), -1 === cm || Mm.test(tm) ? zm = ["(", "(", Sm] : (zm = ["brackets", tm, Sm, cm], Sm = cm);
                    break;
                  case mm:
                  case Hm:
                    Xm = qm === mm ? "'" : '"', cm = Sm;
                    do {
                      if (Zm = !1, cm = um.indexOf(Xm, cm + 1), -1 === cm) {
                        if (Tm || Jm) {
                          cm = Sm + 1;
                          break
                        }
                        ym("string")
                      }
                      for (Cm = cm; um.charCodeAt(Cm - 1) === Um;) Cm -= 1, Zm = !Zm
                    } while (Zm);
                    zm = ["string", um.slice(Sm, cm + 1), Sm, cm], Sm = cm;
                    break;
                  case Nm:
                    sm.lastIndex = Sm + 1, sm.test(um), cm = 0 === sm.lastIndex ? um.length - 1 : sm.lastIndex - 2, zm = ["at-word", um.slice(Sm, cm + 1), Sm, cm], Sm = cm;
                    break;
                  case Um:
                    for (cm = Sm, jm = !0; um.charCodeAt(cm + 1) === Um;) cm += 1, jm = !jm;
                    if (qm = um.charCodeAt(cm + 1), jm && qm !== dm && qm !== Am && qm !== xm && qm !== Bm && qm !== Pm && qm !== Dm && (cm += 1, Km.test(um.charAt(cm)))) {
                      for (; Km.test(um.charAt(cm + 1));) cm += 1;
                      um.charCodeAt(cm + 1) === Am && (cm += 1)
                    }
                    zm = ["word", um.slice(Sm, cm + 1), Sm, cm], Sm = cm;
                    break;
                  default:
                    qm === dm && um.charCodeAt(Sm + 1) === lm ? (cm = um.indexOf("*/", Sm + 2) + 1, 0 === cm && (Tm || Jm ? cm = um.length : ym("comment")), zm = ["comment", um.slice(Sm, cm + 1), Sm, cm], Sm = cm) : (pm.lastIndex = Sm + 1, pm.test(um), cm = 0 === pm.lastIndex ? um.length - 1 : pm.lastIndex - 2, zm = ["word", um.slice(Sm, cm + 1), Sm, cm], rm.push(zm), Sm = cm)
                }
                return Sm++, zm
              },
              position: function() {
                return Sm
              }
            }
          }, iH
        }(),
        Um = oU(),
        dm = SU(),
        xm = rU(),
        Am = yU();
      const Dm = {
        empty: !0,
        space: !0
      };
      return LU = class {
        constructor(mm) {
          this.input = mm, this.root = new xm, this.current = this.root, this.spaces = "", this.semicolon = !1, this.createTokenizer(), this.root.source = {
            input: mm,
            start: {
              column: 1,
              line: 1,
              offset: 0
            }
          }
        }
        atrule(mm) {
          let Hm, Um, xm, Am = new dm;
          Am.name = mm[1].slice(1), "" === Am.name && this.unnamedAtrule(Am, mm), this.init(Am, mm[2]);
          let Dm = !1,
            Bm = !1,
            Pm = [],
            Lm = [];
          for (; !this.tokenizer.endOfFile();) {
            if (Hm = (mm = this.tokenizer.nextToken())[0], "(" === Hm || "[" === Hm ? Lm.push("(" === Hm ? ")" : "]") : "{" === Hm && Lm.length > 0 ? Lm.push("}") : Hm === Lm[Lm.length - 1] && Lm.pop(), 0 === Lm.length) {
              if (";" === Hm) {
                Am.source.end = this.zN(mm[2]), Am.source.end.offset++, this.semicolon = !0;
                break
              }
              if ("{" === Hm) {
                Bm = !0;
                break
              }
              if ("}" === Hm) {
                if (Pm.length > 0) {
                  for (xm = Pm.length - 1, Um = Pm[xm]; Um && "space" === Um[0];) Um = Pm[--xm];
                  Um && (Am.source.end = this.zN(Um[3] || Um[2]), Am.source.end.offset++)
                }
                this.end(mm);
                break
              }
              Pm.push(mm)
            } else Pm.push(mm);
            if (this.tokenizer.endOfFile()) {
              Dm = !0;
              break
            }
          }
          Am.raws.between = this.spacesAndCommentsFromEnd(Pm), Pm.length ? (Am.raws.afterName = this.spacesAndCommentsFromStart(Pm), this.raw(Am, "params", Pm), Dm && (mm = Pm[Pm.length - 1], Am.source.end = this.zN(mm[3] || mm[2]), Am.source.end.offset++, this.spaces = Am.raws.between, Am.raws.between = "")) : (Am.raws.afterName = "", Am.params = ""), Bm && (Am.nodes = [], this.current = Am)
        }
        checkMissedSemicolon(mm) {
          let Hm = this.colon(mm);
          if (!1 === Hm) return;
          let Um, dm = 0;
          for (let xm = Hm - 1; xm >= 0 && (Um = mm[xm], "space" === Um[0] || (dm += 1, 2 !== dm)); xm--);
          throw this.input.error("Missed semicolon", "word" === Um[0] ? Um[3] + 1 : Um[2])
        }
        colon(mm) {
          let Hm, Um, dm, xm = 0;
          for (let [Am, Dm] of mm.entries()) {
            if (Hm = Dm, Um = Hm[0], "(" === Um && (xm += 1), ")" === Um && (xm -= 1), 0 === xm && ":" === Um) {
              if (dm) {
                if ("word" === dm[0] && "progid" === dm[1]) continue;
                return Am
              }
              this.doubleColon(Hm)
            }
            dm = Hm
          }
          return !1
        }
        comment(mm) {
          let Hm = new Um;
          this.init(Hm, mm[2]), Hm.source.end = this.zN(mm[3] || mm[2]), Hm.source.end.offset++;
          let dm = mm[1].slice(2, -2);
          if (/^\s*$/.test(dm)) Hm.text = "", Hm.raws.left = dm, Hm.raws.right = "";
          else {
            let mm = dm.match(/^(\s*)([^]*\S)(\s*)$/);
            Hm.text = mm[2], Hm.raws.left = mm[1], Hm.raws.right = mm[3]
          }
        }
        createTokenizer() {
          this.tokenizer = Hm(this.input)
        }
        decl(Hm, Um) {
          let dm = new mm;
          this.init(dm, Hm[0][2]);
          let xm, Am = Hm[Hm.length - 1];
          for (";" === Am[0] && (this.semicolon = !0, Hm.pop()), dm.source.end = this.zN(Am[3] || Am[2] || function(mm) {
              for (let Hm = mm.length - 1; Hm >= 0; Hm--) {
                let Um = mm[Hm],
                  dm = Um[3] || Um[2];
                if (dm) return dm
              }
            }(Hm)), dm.source.end.offset++;
            "word" !== Hm[0][0];) 1 === Hm.length && this.unknownWord(Hm), dm.raws.before += Hm.shift()[1];
          for (dm.source.start = this.zN(Hm[0][2]), dm.prop = ""; Hm.length;) {
            let mm = Hm[0][0];
            if (":" === mm || "space" === mm || "comment" === mm) break;
            dm.prop += Hm.shift()[1]
          }
          for (dm.raws.between = ""; Hm.length;) {
            if (xm = Hm.shift(), ":" === xm[0]) {
              dm.raws.between += xm[1];
              break
            }
            "word" === xm[0] && /\w/.test(xm[1]) && this.unknownWord([xm]), dm.raws.between += xm[1]
          }
          "_" !== dm.prop[0] && "*" !== dm.prop[0] || (dm.raws.before += dm.prop[0], dm.prop = dm.prop.slice(1));
          let Dm, Bm = [];
          for (; Hm.length && (Dm = Hm[0][0], "space" === Dm || "comment" === Dm);) Bm.push(Hm.shift());
          this.precheckMissedSemicolon(Hm);
          for (let mm = Hm.length - 1; mm >= 0; mm--) {
            if (xm = Hm[mm], "!important" === xm[1].toLowerCase()) {
              dm.important = !0;
              let Um = this.stringFrom(Hm, mm);
              Um = this.spacesFromEnd(Hm) + Um, " !important" !== Um && (dm.raws.important = Um);
              break
            }
            if ("important" === xm[1].toLowerCase()) {
              let Um = Hm.slice(0),
                xm = "";
              for (let Hm = mm; Hm > 0; Hm--) {
                let mm = Um[Hm][0];
                if (0 === xm.trim().indexOf("!") && "space" !== mm) break;
                xm = Um.pop()[1] + xm
              }
              0 === xm.trim().indexOf("!") && (dm.important = !0, dm.raws.important = xm, Hm = Um)
            }
            if ("space" !== xm[0] && "comment" !== xm[0]) break
          }
          Hm.some((mm => "space" !== mm[0] && "comment" !== mm[0])) && (dm.raws.between += Bm.map((mm => mm[1])).join(""), Bm = []), this.raw(dm, "value", Bm.concat(Hm), Um), dm.value.includes(":") && !Um && this.checkMissedSemicolon(Hm)
        }
        doubleColon(mm) {
          throw this.input.error("Double colon", {
            offset: mm[2]
          }, {
            offset: mm[2] + mm[1].length
          })
        }
        emptyRule(mm) {
          let Hm = new Am;
          this.init(Hm, mm[2]), Hm.selector = "", Hm.raws.between = "", this.current = Hm
        }
        end(mm) {
          this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.semicolon = !1, this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.spaces = "", this.current.parent ? (this.current.source.end = this.zN(mm[2]), this.current.source.end.offset++, this.current = this.current.parent) : this.unexpectedClose(mm)
        }
        endFile() {
          this.current.parent && this.unclosedBlock(), this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.root.source.end = this.zN(this.tokenizer.position())
        }
        freeSemicolon(mm) {
          if (this.spaces += mm[1], this.current.nodes) {
            let mm = this.current.nodes[this.current.nodes.length - 1];
            mm && "rule" === mm.type && !mm.raws.ownSemicolon && (mm.raws.ownSemicolon = this.spaces, this.spaces = "")
          }
        }
        zN(mm) {
          let Hm = this.input.fromOffset(mm);
          return {
            column: Hm.col,
            line: Hm.line,
            offset: mm
          }
        }
        init(mm, Hm) {
          this.current.push(mm), mm.source = {
            input: this.input,
            start: this.zN(Hm)
          }, mm.raws.before = this.spaces, this.spaces = "", "comment" !== mm.type && (this.semicolon = !1)
        }
        other(mm) {
          let Hm = !1,
            Um = null,
            dm = !1,
            xm = null,
            Am = [],
            Dm = mm[1].startsWith("--"),
            Bm = [],
            Pm = mm;
          for (; Pm;) {
            if (Um = Pm[0], Bm.push(Pm), "(" === Um || "[" === Um) xm || (xm = Pm), Am.push("(" === Um ? ")" : "]");
            else if (Dm && dm && "{" === Um) xm || (xm = Pm), Am.push("}");
            else if (0 === Am.length) {
              if (";" === Um) {
                if (dm) return void this.decl(Bm, Dm);
                break
              }
              if ("{" === Um) return void this.rule(Bm);
              if ("}" === Um) {
                this.tokenizer.back(Bm.pop()), Hm = !0;
                break
              }
              ":" === Um && (dm = !0)
            } else Um === Am[Am.length - 1] && (Am.pop(), 0 === Am.length && (xm = null));
            Pm = this.tokenizer.nextToken()
          }
          if (this.tokenizer.endOfFile() && (Hm = !0), Am.length > 0 && this.unclosedBracket(xm), Hm && dm) {
            if (!Dm)
              for (; Bm.length && (Pm = Bm[Bm.length - 1][0], "space" === Pm || "comment" === Pm);) this.tokenizer.back(Bm.pop());
            this.decl(Bm, Dm)
          } else this.unknownWord(Bm)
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
        raw(mm, Hm, Um, dm) {
          let xm, Am, Bm, Pm, Lm = Um.length,
            Fm = "",
            hm = !0;
          for (let bm = 0; bm < Lm; bm += 1) xm = Um[bm], Am = xm[0], "space" !== Am || bm !== Lm - 1 || dm ? "comment" === Am ? (Pm = Um[bm - 1] ? Um[bm - 1][0] : "empty", Bm = Um[bm + 1] ? Um[bm + 1][0] : "empty", Dm[Pm] || Dm[Bm] || "," === Fm.slice(-1) ? hm = !1 : Fm += xm[1]) : Fm += xm[1] : hm = !1;
          if (!hm) {
            let dm = Um.reduce(((mm, Hm) => mm + Hm[1]), "");
            mm.raws[Hm] = {
              raw: dm,
              value: Fm
            }
          }
          mm[Hm] = Fm
        }
        rule(mm) {
          mm.pop();
          let Hm = new Am;
          this.init(Hm, mm[0][2]), Hm.raws.between = this.spacesAndCommentsFromEnd(mm), this.raw(Hm, "selector", mm), this.current = Hm
        }
        spacesAndCommentsFromEnd(mm) {
          let Hm, Um = "";
          for (; mm.length && (Hm = mm[mm.length - 1][0], "space" === Hm || "comment" === Hm);) Um = mm.pop()[1] + Um;
          return Um
        }
        spacesAndCommentsFromStart(mm) {
          let Hm, Um = "";
          for (; mm.length && (Hm = mm[0][0], "space" === Hm || "comment" === Hm);) Um += mm.shift()[1];
          return Um
        }
        spacesFromEnd(mm) {
          let Hm, Um = "";
          for (; mm.length && (Hm = mm[mm.length - 1][0], "space" === Hm);) Um = mm.pop()[1] + Um;
          return Um
        }
        stringFrom(mm, Hm) {
          let Um = "";
          for (let dm = Hm; dm < mm.length; dm++) Um += mm[dm][1];
          return mm.splice(Hm, mm.length - Hm), Um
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
        unnamedAtrule(mm, Hm) {
          throw this.input.error("At-rule without name", {
            offset: Hm[2]
          }, {
            offset: Hm[2] + Hm[1].length
          })
        }
      }
    }

    function VU() {
      if (bU) return hU;
      bU = 1;
      let mm = zU(),
        Hm = EU(),
        Um = CU();

      function dm(mm, dm) {
        let xm = new Um(mm, dm),
          Am = new Hm(xm);
        try {
          Am.parse()
        } catch (Dm) {
          throw Dm
        }
        return Am.root
      }
      return hU = dm, dm.default = dm, mm.registerParse(dm), hU
    }

    function WU() {
      if (kU) return aU;
      kU = 1;
      let {
        isClean: mm,
        my: Hm
      } = qU(), Um = nU(), dm = vU(), xm = zU(), Am = JU(), Dm = (uU(), eU()), Bm = VU(), Pm = rU();
      const Lm = {
          atrule: "AtRule",
          comment: "Comment",
          decl: "Declaration",
          document: "Document",
          root: "Root",
          rule: "Rule"
        },
        Fm = {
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
        hm = {
          Once: !0,
          postcssPlugin: !0,
          prepare: !0
        };

      function bm(mm) {
        return "object" === typeof mm && "function" === typeof mm.then
      }

      function am(mm) {
        let Hm = !1,
          Um = Lm[mm.type];
        return "decl" === mm.type ? Hm = mm.prop.toLowerCase() : "atrule" === mm.type && (Hm = mm.name.toLowerCase()), Hm && mm.append ? [Um, Um + "-" + Hm, 0, Um + "Exit", Um + "Exit-" + Hm] : Hm ? [Um, Um + "-" + Hm, Um + "Exit", Um + "Exit-" + Hm] : mm.append ? [Um, 0, Um + "Exit"] : [Um, Um + "Exit"]
      }

      function km(mm) {
        let Hm;
        return Hm = "document" === mm.type ? ["Document", 0, "DocumentExit"] : "root" === mm.type ? ["Root", 0, "RootExit"] : am(mm), {
          eventIndex: 0,
          events: Hm,
          iterator: 0,
          node: mm,
          visitorIndex: 0,
          visitors: []
        }
      }

      function Rm(Hm) {
        return Hm[mm] = !1, Hm.nodes && Hm.nodes.forEach((mm => Rm(mm))), Hm
      }
      let lm = {};
      class Im {
        constructor(mm, Um, dm) {
          let Am;
          if (this.stringified = !1, this.processed = !1, "object" !== typeof Um || null === Um || "root" !== Um.type && "document" !== Um.type)
            if (Um instanceof Im || Um instanceof Dm) Am = Rm(Um.root), Um.map && ("undefined" === typeof dm.map && (dm.map = {}), dm.map.inline || (dm.map.inline = !1), dm.map.prev = Um.map);
            else {
              let mm = Bm;
              dm.syntax && (mm = dm.syntax.parse), dm.parser && (mm = dm.parser), mm.parse && (mm = mm.parse);
              try {
                Am = mm(Um, dm)
              } catch (Pm) {
                this.processed = !0, this.error = Pm
              }
              Am && !Am[Hm] && xm.rebuild(Am)
            }
          else Am = Rm(Um);
          this.result = new Dm(mm, Am, dm), this.helpers = {
            ...lm,
            postcss: lm,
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
        handleError(mm, Hm) {
          let Um = this.result.lastPlugin;
          try {
            Hm && Hm.addToError(mm), this.error = mm, "CssSyntaxError" !== mm.name || mm.plugin ? Um.postcssVersion : (mm.plugin = Um.postcssPlugin, mm.setMessage())
          } catch (dm) {
            console && console.error && console.error(dm)
          }
          return mm
        }
        prepareVisitors() {
          this.listeners = {};
          let mm = (mm, Hm, Um) => {
            this.listeners[Hm] || (this.listeners[Hm] = []), this.listeners[Hm].push([mm, Um])
          };
          for (let Hm of this.plugins)
            if ("object" === typeof Hm)
              for (let Um in Hm) {
                if (!Fm[Um] && /^[A-Z]/.test(Um)) throw new Error(`Unknown event ${Um} in ${Hm.postcssPlugin}. Try to update PostCSS (${this.processor.version} now).`);
                if (!hm[Um])
                  if ("object" === typeof Hm[Um])
                    for (let dm in Hm[Um]) mm(Hm, "*" === dm ? Um : Um + "-" + dm.toLowerCase(), Hm[Um][dm]);
                  else "function" === typeof Hm[Um] && mm(Hm, Um, Hm[Um])
              }
          this.hasListener = Object.keys(this.listeners).length > 0
        }
        async runAsync() {
          this.plugin = 0;
          for (let mm = 0; mm < this.plugins.length; mm++) {
            let Um = this.plugins[mm],
              dm = this.runOnRoot(Um);
            if (bm(dm)) try {
              await dm
            } catch (Hm) {
              throw this.handleError(Hm)
            }
          }
          if (this.prepareVisitors(), this.hasListener) {
            let Hm = this.result.root;
            for (; !Hm[mm];) {
              Hm[mm] = !0;
              let dm = [km(Hm)];
              for (; dm.length > 0;) {
                let mm = this.visitTick(dm);
                if (bm(mm)) try {
                  await mm
                } catch (Um) {
                  let mm = dm[dm.length - 1].node;
                  throw this.handleError(Um, mm)
                }
              }
            }
            if (this.listeners.OnceExit)
              for (let [mm, dm] of this.listeners.OnceExit) {
                this.result.lastPlugin = mm;
                try {
                  if ("document" === Hm.type) {
                    let mm = Hm.nodes.map((mm => dm(mm, this.helpers)));
                    await Promise.all(mm)
                  } else await dm(Hm, this.helpers)
                } catch (Um) {
                  throw this.handleError(Um)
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
                let Hm = this.result.root.nodes.map((Hm => mm.Once(Hm, this.helpers)));
                return bm(Hm[0]) ? Promise.all(Hm) : Hm
              }
              return mm.Once(this.result.root, this.helpers)
            }
            if ("function" === typeof mm) return mm(this.result.root, this.result)
          } catch (Hm) {
            throw this.handleError(Hm)
          }
        }
        stringify() {
          if (this.error) throw this.error;
          if (this.stringified) return this.result;
          this.stringified = !0, this.sync();
          let mm = this.result.opts,
            Hm = dm;
          mm.syntax && (Hm = mm.syntax.stringify), mm.stringifier && (Hm = mm.stringifier), Hm.stringify && (Hm = Hm.stringify);
          let xm = new Um(Hm, this.result.root, this.result.opts).generate();
          return this.result.css = xm[0], this.result.map = xm[1], this.result
        }
        sync() {
          if (this.error) throw this.error;
          if (this.processed) return this.result;
          if (this.processed = !0, this.processing) throw this.getAsyncError();
          for (let mm of this.plugins) {
            if (bm(this.runOnRoot(mm))) throw this.getAsyncError()
          }
          if (this.prepareVisitors(), this.hasListener) {
            let Hm = this.result.root;
            for (; !Hm[mm];) Hm[mm] = !0, this.walkSync(Hm);
            if (this.listeners.OnceExit)
              if ("document" === Hm.type)
                for (let mm of Hm.nodes) this.visitSync(this.listeners.OnceExit, mm);
              else this.visitSync(this.listeners.OnceExit, Hm)
          }
          return this.result
        }
        then(mm, Hm) {
          return this.async().then(mm, Hm)
        }
        toString() {
          return this.css
        }
        visitSync(mm, Hm) {
          for (let [dm, xm] of mm) {
            let mm;
            this.result.lastPlugin = dm;
            try {
              mm = xm(Hm, this.helpers)
            } catch (Um) {
              throw this.handleError(Um, Hm.proxyOf)
            }
            if ("root" !== Hm.type && "document" !== Hm.type && !Hm.parent) return !0;
            if (bm(mm)) throw this.getAsyncError()
          }
        }
        visitTick(Hm) {
          let Um = Hm[Hm.length - 1],
            {
              node: dm,
              visitors: xm
            } = Um;
          if ("root" !== dm.type && "document" !== dm.type && !dm.parent) return void Hm.pop();
          if (xm.length > 0 && Um.visitorIndex < xm.length) {
            let [mm, Hm] = xm[Um.visitorIndex];
            Um.visitorIndex += 1, Um.visitorIndex === xm.length && (Um.visitors = [], Um.visitorIndex = 0), this.result.lastPlugin = mm;
            try {
              return Hm(dm.toProxy(), this.helpers)
            } catch (Dm) {
              throw this.handleError(Dm, dm)
            }
          }
          if (0 !== Um.iterator) {
            let xm, Am = Um.iterator;
            for (; xm = dm.nodes[dm.indexes[Am]];)
              if (dm.indexes[Am] += 1, !xm[mm]) return xm[mm] = !0, void Hm.push(km(xm));
            Um.iterator = 0, delete dm.indexes[Am]
          }
          let Am = Um.events;
          for (; Um.eventIndex < Am.length;) {
            let Hm = Am[Um.eventIndex];
            if (Um.eventIndex += 1, 0 === Hm) return void(dm.nodes && dm.nodes.length && (dm[mm] = !0, Um.iterator = dm.getIterator()));
            if (this.listeners[Hm]) return void(Um.visitors = this.listeners[Hm])
          }
          Hm.pop()
        }
        walkSync(Hm) {
          Hm[mm] = !0;
          let Um = am(Hm);
          for (let dm of Um)
            if (0 === dm) Hm.nodes && Hm.each((Hm => {
              Hm[mm] || this.walkSync(Hm)
            }));
            else {
              let mm = this.listeners[dm];
              if (mm && this.visitSync(mm, Hm.toProxy())) return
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
      return Im.registerPostcss = mm => {
        lm = mm
      }, aU = Im, Im.default = Im, Pm.registerLazyResult(Im), Am.registerLazyResult(Im), aU
    }

    function OU() {
      if (NU) return IU;
      NU = 1;
      let mm = function() {
          if (lU) return RU;
          lU = 1;
          let mm = nU(),
            Hm = vU(),
            Um = (uU(), VU());
          const dm = eU();
          class xm {
            constructor(Um, xm, Am) {
              let Dm;
              xm = xm.toString(), this.stringified = !1, this._processor = Um, this._css = xm, this._opts = Am, this._map = void 0;
              let Bm = Hm;
              this.result = new dm(this._processor, Dm, this._opts), this.result.css = xm;
              let Pm = this;
              Object.defineProperty(this.result, "root", {
                get: () => Pm.root
              });
              let Lm = new mm(Bm, Dm, this._opts, xm);
              if (Lm.isMap()) {
                let [mm, Hm] = Lm.generate();
                mm && (this.result.css = mm), Hm && (this.result.map = Hm)
              } else Lm.clearAnnotation(), this.result.css = Lm.css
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
            then(mm, Hm) {
              return this.async().then(mm, Hm)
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
              let mm, Hm = Um;
              try {
                mm = Hm(this._css, this._opts)
              } catch (dm) {
                this.error = dm
              }
              if (this.error) throw this.error;
              return this._root = mm, mm
            }
            get[Symbol.toStringTag]() {
              return "NoWorkResult"
            }
          }
          return RU = xm, xm.default = xm, RU
        }(),
        Hm = WU(),
        Um = JU(),
        dm = rU();
      class xm {
        constructor() {
          let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
          this.version = "8.4.38", this.plugins = this.normalize(mm)
        }
        normalize(mm) {
          let Hm = [];
          for (let Um of mm)
            if (!0 === Um.postcss ? Um = Um() : Um.postcss && (Um = Um.postcss), "object" === typeof Um && Array.isArray(Um.plugins)) Hm = Hm.concat(Um.plugins);
            else if ("object" === typeof Um && Um.postcssPlugin) Hm.push(Um);
          else if ("function" === typeof Um) Hm.push(Um);
          else {
            if ("object" !== typeof Um || !Um.parse && !Um.stringify) throw new Error(Um + " is not a PostCSS plugin")
          }
          return Hm
        }
        process(Um) {
          let dm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          return this.plugins.length || dm.parser || dm.stringifier || dm.syntax ? new Hm(this, Um, dm) : new mm(this, Um, dm)
        }
        use(mm) {
          return this.plugins = this.plugins.concat(this.normalize([mm])), this
        }
      }
      return IU = xm, xm.default = xm, dm.registerProcessor(xm), Um.registerProcessor(xm), IU
    }
    const fU = aH(function() {
      if (KU) return MU;
      KU = 1;
      let mm = MH(),
        Hm = tU(),
        Um = WU(),
        dm = zU(),
        xm = OU(),
        Am = vU(),
        Dm = function() {
          if (pU) return sU;
          pU = 1;
          let mm = tU(),
            Hm = ZU(),
            Um = oU(),
            dm = SU(),
            xm = CU(),
            Am = rU(),
            Dm = yU();

          function Bm(Pm, Lm) {
            if (Array.isArray(Pm)) return Pm.map((mm => Bm(mm)));
            let {
              inputs: Fm,
              ...hm
            } = Pm;
            if (Fm) {
              Lm = [];
              for (let mm of Fm) {
                let Um = {
                  ...mm,
                  __proto__: xm.prototype
                };
                Um.map && (Um.map = {
                  ...Um.map,
                  __proto__: Hm.prototype
                }), Lm.push(Um)
              }
            }
            if (hm.nodes && (hm.nodes = Pm.nodes.map((mm => Bm(mm, Lm)))), hm.source) {
              let {
                inputId: mm,
                ...Hm
              } = hm.source;
              hm.source = Hm, null != mm && (hm.source.input = Lm[mm])
            }
            if ("root" === hm.type) return new Am(hm);
            if ("decl" === hm.type) return new mm(hm);
            if ("rule" === hm.type) return new Dm(hm);
            if ("comment" === hm.type) return new Um(hm);
            if ("atrule" === hm.type) return new dm(hm);
            throw new Error("Unknown node type: " + Pm.type)
          }
          return sU = Bm, Bm.default = Bm, sU
        }(),
        Bm = JU(),
        Pm = TU(),
        Lm = oU(),
        Fm = SU(),
        hm = eU(),
        bm = CU(),
        am = VU(),
        km = gU(),
        Rm = yU(),
        lm = rU(),
        Im = XU();

      function Nm() {
        for (var mm = arguments.length, Hm = new Array(mm), Um = 0; Um < mm; Um++) Hm[Um] = arguments[Um];
        return 1 === Hm.length && Array.isArray(Hm[0]) && (Hm = Hm[0]), new xm(Hm)
      }
      return Nm.plugin = function(mm, Hm) {
        let Um, dm = !1;

        function Am() {
          console && console.warn && !dm && (dm = !0, console.warn(mm + ": postcss.plugin was deprecated. Migration guide:\nhttps://evilmartians.com/chronicles/postcss-8-plugin-migration"), {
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
          let Um = Hm(...arguments);
          return Um.postcssPlugin = mm, Um.postcssVersion = (new xm).version, Um
        }
        return Object.defineProperty(Am, "postcss", {
          get: () => (Um || (Um = Am()), Um)
        }), Am.process = function(mm, Hm, Um) {
          return Nm([Am(Um)]).process(mm, Hm)
        }, Am
      }, Nm.stringify = Am, Nm.parse = am, Nm.fromJSON = Dm, Nm.list = km, Nm.comment = mm => new Lm(mm), Nm.atRule = mm => new Fm(mm), Nm.decl = mm => new Hm(mm), Nm.rule = mm => new Rm(mm), Nm.root = mm => new lm(mm), Nm.document = mm => new Bm(mm), Nm.CssSyntaxError = mm, Nm.Declaration = Hm, Nm.Container = dm, Nm.Processor = xm, Nm.Document = Bm, Nm.Comment = Lm, Nm.Warning = Pm, Nm.AtRule = Fm, Nm.Result = hm, Nm.Input = bm, Nm.Rule = Rm, Nm.Root = lm, Nm.Node = Im, Um.registerPostcss(Nm), MU = Nm, Nm.default = Nm, MU
    }());
    fU.stringify, fU.fromJSON, fU.plugin, fU.parse, fU.list, fU.document, fU.comment, fU.atRule, fU.rule, fU.decl, fU.root, fU.CssSyntaxError, fU.Declaration, fU.Container, fU.Processor, fU.Document, fU.Comment, fU.Warning, fU.AtRule, fU.Result, fU.Input, fU.Rule, fU.Root, fU.Node;
    const GU = {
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

    function wU(mm, Hm) {
      const Um = null == Hm ? void 0 : Hm.stylesWithHoverClass.get(mm);
      if (Um) return Um;
      let dm = mm;
      try {
        dm = fU([hH, bH]).process(mm).css
      } catch (xm) {
        console.warn("Failed to adapt css for replay", xm)
      }
      return null == Hm || Hm.stylesWithHoverClass.set(mm, dm), dm
    }

    function YU() {
      return {
        stylesWithHoverClass: new Map
      }
    }
    const iU = "rrweb-snapshot.createSandboxedIframe() requires root to be connected to a document before creating a sandboxed iframe.",
      md = new WeakSet;

    function Hd(mm) {
      if (mm.UNSAFE_allowUnprotectedRebuild) return;
      const Hm = mm.doc.defaultView;
      if (Hm && (!md.has(mm.doc) || ! function(mm) {
          if (!mm || "IFRAME" !== mm.tagName) return !1;
          if (!("sandbox" in mm)) return !1;
          const Hm = Array.from(mm.sandbox);
          return 1 === Hm.length && "allow-same-origin" === Hm[0]
        }(Hm.frameElement))) throw new Error("rrweb-snapshot.rebuild() cannot rebuild into an unprotected browser document. Use rebuildIntoSandboxedIframe() or set UNSAFE_allowUnprotectedRebuild: true only when you accept the script-execution risk.")
    }

    function Ud(mm, Hm, Um, dm) {
      const {
        doc: xm,
        hackCss: Am,
        cache: Dm
      } = dm;
      mm.childNodes.length ? function(mm, Hm, Um, dm) {
        const xm = [];
        for (const Fm of mm.childNodes) Fm.type === Pm.Text && xm.push(Fm);
        const Am = Hm.split("/* rr_split */");
        for (; Am.length > 1 && Am.length > xm.length;) Am.splice(-2, 2, Am.slice(-2).join(""));
        let Dm = "";
        Um && (Dm = wU(Am.join(""), dm));
        let Bm = 0,
          Lm = -1;
        for (let Pm = 0; Pm < xm.length && Pm !== Am.length; Pm++) {
          const mm = xm[Pm];
          let Hm = Am[Pm];
          const dm = Pm < Am.length - 1 ? Am[Pm + 1] : null;
          if (Um && dm) {
            let mm = Bm,
              Um = dm.length;
            Um = Math.min(Um, 30);
            let xm = !1;
            for (; Um > 2; Um--) {
              const Hm = dm.substring(0, Um),
                Am = Dm.substring(Bm).indexOf(Hm);
              if (xm = -1 !== Am, xm) {
                mm += Am;
                break
              }
            }
            xm || (mm += Hm.length), Hm = Dm.substring(Bm, mm), Bm = mm
          } else Um && (Hm = Dm.substring(Bm)); - 1 !== Lm && (Hm = Hm.substring(Lm)), dm && (-1 !== Lm || Hm.endsWith("0p") && dm.startsWith("x")) && (Lm = dm.indexOf("}"), -1 !== Lm && (Lm += 1, Hm += dm.substring(0, Lm))), mm.textContent = Hm
        }
      }(mm, Um, Am, Dm) : (Am && (Um = wU(Um, Dm)), Hm.appendChild(xm.createTextNode(Um)))
    }

    function dd(mm, Hm) {
      var Um;
      const {
        doc: dm,
        hackCss: xm,
        cache: Am
      } = Hm;
      switch (mm.type) {
        case Pm.Document:
          return dm.implementation.createDocument(null, "", null);
        case Pm.DocumentType:
          return dm.implementation.createDocumentType(mm.name || "html", mm.publicId, mm.systemId);
        case Pm.Element: {
          const xm = function(mm) {
            let Hm = GU[mm.tagName] ? GU[mm.tagName] : mm.tagName;
            return "link" === Hm && mm.attributes._cssText && (Hm = "style"), Hm
          }(mm);
          let Am;
          mm.isSVG ? Am = dm.createElementNS("http://www.w3.org/2000/svg", xm) : (mm.isCustom && (null == (Um = dm.defaultView) ? void 0 : Um.customElements) && !dm.defaultView.customElements.get(mm.tagName) && dm.defaultView.customElements.define(mm.tagName, class extends dm.defaultView.HTMLElement {}), Am = dm.createElement(xm));
          const Bm = {};
          for (const Um in mm.attributes) {
            if (!Object.prototype.hasOwnProperty.call(mm.attributes, Um)) continue;
            let Pm = mm.attributes[Um];
            if (("option" !== xm || "selected" !== Um || !1 !== Pm) && null !== Pm)
              if (!0 === Pm && (Pm = ""), Um.startsWith("rr_")) Bm[Um] = Pm;
              else {
                if ("string" !== typeof Pm);
                else {
                  if ("style" === xm && "_cssText" === Um) {
                    Ud(mm, Am, Pm, Hm);
                    continue
                  }
                  if ("textarea" === xm && "value" === Um) {
                    Am.appendChild(dm.createTextNode(Pm)), mm.childNodes = [];
                    continue
                  }
                }
                try {
                  if (mm.isSVG && "xlink:href" === Um) Am.setAttributeNS("http://www.w3.org/1999/xlink", Um, Pm.toString());
                  else if ("onload" === Um || "onclick" === Um || "onmouse" === Um.substring(0, 7)) Am.setAttribute("_" + Um, Pm.toString());
                  else {
                    if ("meta" === xm && "Content-Security-Policy" === mm.attributes["http-equiv"] && "content" === Um) {
                      Am.setAttribute("csp-content", Pm.toString());
                      continue
                    }
                    "link" === xm && ("preload" === mm.attributes.rel && "script" === mm.attributes.as || "modulepreload" === mm.attributes.rel) || "link" === xm && "prefetch" === mm.attributes.rel && "string" === typeof mm.attributes.href && "js" === nm(mm.attributes.href) || ("img" === xm && mm.attributes.srcset && mm.attributes.rr_dataURL ? Am.setAttribute("rrweb-original-srcset", mm.attributes.srcset) : Am.setAttribute(Um, Pm.toString()))
                  }
                } catch (Dm) {}
              }
          }
          for (const Hm in Bm) {
            const Um = Bm[Hm];
            if ("canvas" === xm && "rr_dataURL" === Hm) {
              const mm = dm.createElement("img");
              mm.onload = () => {
                const Hm = Am.getContext("2d");
                Hm && Hm.drawImage(mm, 0, 0, mm.width, mm.height)
              }, mm.src = Um.toString(), Am.RRNodeType && (Am.rr_dataURL = Um.toString())
            } else if ("img" === xm && "rr_dataURL" === Hm) {
              const Hm = Am;
              Hm.currentSrc.startsWith("data:") || (Hm.setAttribute("rrweb-original-src", mm.attributes.src), Hm.src = Um.toString())
            }
            if ("rr_width" === Hm) Am.style.setProperty("width", Um.toString());
            else if ("rr_height" === Hm) Am.style.setProperty("height", Um.toString());
            else if ("rr_mediaCurrentTime" === Hm && "number" === typeof Um) Am.currentTime = Um;
            else if ("rr_mediaState" === Hm) switch (Um) {
              case "played":
                Am.play().catch((mm => console.warn("media playback error", mm)));
                break;
              case "paused":
                Am.pause()
            } else "rr_mediaPlaybackRate" === Hm && "number" === typeof Um ? Am.playbackRate = Um : "rr_mediaMuted" === Hm && "boolean" === typeof Um ? Am.muted = Um : "rr_mediaLoop" === Hm && "boolean" === typeof Um ? Am.loop = Um : "rr_mediaVolume" === Hm && "number" === typeof Um ? Am.volume = Um : "rr_open_mode" === Hm && Am.setAttribute("rr_open_mode", Um)
          }
          if (mm.isShadowHost)
            if (Am.shadowRoot)
              for (; Am.shadowRoot.firstChild;) Am.shadowRoot.removeChild(Am.shadowRoot.firstChild);
            else Am.attachShadow({
              mode: "open"
            });
          return "input" !== xm && "textarea" !== xm || Am.setAttribute("autocomplete", "off"), Am
        }
        case Pm.Text:
          return mm.isStyle && xm ? dm.createTextNode(wU(mm.textContent, Am)) : dm.createTextNode(mm.textContent);
        case Pm.CDATA:
          return dm.createCDATASection(mm.textContent);
        case Pm.Comment:
          return dm.createComment(mm.textContent);
        default:
          return null
      }
    }

    function xd(mm, Hm) {
      const {
        doc: Um,
        mirror: dm,
        skipChild: xm = !1,
        hackCss: Am = !0,
        afterAppend: Dm,
        cache: Bm
      } = Hm;
      if (dm.has(mm.id)) {
        const Hm = dm.getNode(mm.id),
          Um = dm.getMeta(Hm);
        if (Fm = mm, (Lm = Um) && Fm && Lm.type === Fm.type && (Lm.type === Pm.Document ? Lm.compatMode === Fm.compatMode : Lm.type === Pm.DocumentType ? Lm.name === Fm.name && Lm.publicId === Fm.publicId && Lm.systemId === Fm.systemId : Lm.type === Pm.Comment || Lm.type === Pm.Text || Lm.type === Pm.CDATA ? Lm.textContent === Fm.textContent : Lm.type === Pm.Element && Lm.tagName === Fm.tagName && JSON.stringify(Lm.attributes) === JSON.stringify(Fm.attributes) && Lm.isSVG === Fm.isSVG && Lm.needBlock === Fm.needBlock)) return dm.getNode(mm.id)
      }
      var Lm, Fm;
      let hm = dd(mm, {
        doc: Um,
        hackCss: Am,
        cache: Bm
      });
      if (!hm) return null;
      if (mm.rootId && dm.getNode(mm.rootId) !== Um && dm.replace(mm.rootId, Um), mm.type === Pm.Document && (Um.close(), Um.open(), "BackCompat" === mm.compatMode && mm.childNodes && mm.childNodes[0].type !== Pm.DocumentType && (mm.childNodes[0].type === Pm.Element && "xmlns" in mm.childNodes[0].attributes && "http://www.w3.org/1999/xhtml" === mm.childNodes[0].attributes.xmlns ? Um.write('<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "">') : Um.write('<!DOCTYPE html PUBLIC "-//W3C//DTD HTML 4.0 Transitional//EN" "">')), hm = Um), dm.add(hm, mm), (mm.type === Pm.Document || mm.type === Pm.Element) && !xm)
        for (const bm of mm.childNodes) {
          const Hm = xd(bm, {
            doc: Um,
            mirror: dm,
            skipChild: !1,
            hackCss: Am,
            afterAppend: Dm,
            cache: Bm
          });
          if (Hm) {
            if (bm.isShadow && pm(hm) && hm.shadowRoot) hm.shadowRoot.appendChild(Hm);
            else if (mm.type === Pm.Document && bm.type == Pm.Element) {
              const mm = Hm;
              let Um = null;
              mm.childNodes.forEach((mm => {
                "BODY" === mm.nodeName && (Um = mm)
              })), Um ? (mm.removeChild(Um), hm.appendChild(Hm), mm.appendChild(Um)) : hm.appendChild(Hm)
            } else hm.appendChild(Hm);
            Dm && Dm(Hm, bm.id)
          } else console.warn("Failed to rebuild", bm)
        }
      return hm
    }

    function Ad(mm, Hm) {
      Hd(Hm);
      const {
        doc: Um,
        onVisit: dm,
        hackCss: xm = !0,
        afterAppend: Am,
        cache: Dm,
        mirror: Bm = new cm
      } = Hm, Lm = xd(mm, {
        doc: Um,
        mirror: Bm,
        skipChild: !1,
        hackCss: xm,
        afterAppend: Am,
        cache: Dm
      });
      return function(mm, Hm) {
        for (const dm of mm.getIds()) mm.has(dm) && (Um = mm.getNode(dm), Hm(Um));
        var Um
      }(Bm, (mm => {
        dm && dm(mm),
          function(mm, Hm) {
            const Um = Hm.getMeta(mm);
            if ((null == Um ? void 0 : Um.type) !== Pm.Element) return;
            const dm = mm;
            for (const xm in Um.attributes) {
              if (!Object.prototype.hasOwnProperty.call(Um.attributes, xm) || !xm.startsWith("rr_")) continue;
              const mm = Um.attributes[xm];
              "rr_scrollLeft" === xm && (dm.scrollLeft = mm), "rr_scrollTop" === xm && (dm.scrollTop = mm)
            }
          }(mm, Bm)
      })), Lm
    }
    var Dd = Object.defineProperty,
      Bd = (mm, Hm, Um) => ((mm, Hm, Um) => Hm in mm ? Dd(mm, Hm, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: Um
      }) : mm[Hm] = Um)(mm, "symbol" !== typeof Hm ? Hm + "" : Hm, Um),
      Pd = Object.defineProperty,
      Ld = (mm, Hm, Um) => ((mm, Hm, Um) => Hm in mm ? Pd(mm, Hm, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: Um
      }) : mm[Hm] = Um)(mm, "symbol" !== typeof Hm ? Hm + "" : Hm, Um);
    Date.now().toString();
    let Fd = class {
      constructor() {
        Ld(this, "idNodeMap", new Map), Ld(this, "nodeMetaMap", new WeakMap)
      }
      getId(mm) {
        var Hm;
        if (!mm) return -1;
        return (null == (Hm = this.getMeta(mm)) ? void 0 : Hm.id) ?? -1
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
        this.idNodeMap.delete(Hm), mm.childNodes && mm.childNodes.forEach((mm => this.removeNodeFromMap(mm)))
      }
      has(mm) {
        return this.idNodeMap.has(mm)
      }
      hasNode(mm) {
        return this.nodeMetaMap.has(mm)
      }
      add(mm, Hm) {
        const Um = Hm.id;
        this.idNodeMap.set(Um, mm), this.nodeMetaMap.set(mm, Hm)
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

    function hd(mm) {
      return mm && mm.__esModule && Object.prototype.hasOwnProperty.call(mm, "default") ? mm.default : mm
    }

    function bd(mm) {
      if (mm.__esModule) return mm;
      var Hm = mm.default;
      if ("function" == typeof Hm) {
        var Um = function mm() {
          return this instanceof mm ? Reflect.construct(Hm, arguments, this.constructor) : Hm.apply(this, arguments)
        };
        Um.prototype = Hm.prototype
      } else Um = {};
      return Object.defineProperty(Um, "__esModule", {
        value: !0
      }), Object.keys(mm).forEach((function(Hm) {
        var dm = Object.getOwnPropertyDescriptor(mm, Hm);
        Object.defineProperty(Um, Hm, dm.get ? dm : {
          enumerable: !0,
          get: function() {
            return mm[Hm]
          }
        })
      })), Um
    }
    var kd, Rd = {
      exports: {}
    };

    function ld() {
      if (kd) return Rd.exports;
      kd = 1;
      var mm = String,
        Hm = function() {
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
      return Rd.exports = Hm(), Rd.exports.createColors = Hm, Rd.exports
    }
    const Id = bd(Object.freeze(Object.defineProperty({
      __proto__: null,
      default: {}
    }, Symbol.toStringTag, {
      value: "Module"
    })));
    var Nd, sd;

    function pd() {
      if (sd) return Nd;
      sd = 1;
      let mm = ld(),
        Hm = Id;
      class Um extends Error {
        constructor(mm, Hm, dm, xm, Am, Dm) {
          super(mm), this.name = "CssSyntaxError", this.reason = mm, Am && (this.file = Am), xm && (this.source = xm), Dm && (this.plugin = Dm), "undefined" !== typeof Hm && "undefined" !== typeof dm && ("number" === typeof Hm ? (this.line = Hm, this.column = dm) : (this.line = Hm.line, this.column = Hm.column, this.endLine = dm.line, this.endColumn = dm.column)), this.setMessage(), Error.captureStackTrace && Error.captureStackTrace(this, Um)
        }
        setMessage() {
          this.message = this.plugin ? this.plugin + ": " : "", this.message += this.file ? this.file : "<css input>", "undefined" !== typeof this.line && (this.message += ":" + this.line + ":" + this.column), this.message += ": " + this.reason
        }
        showSourceCode(Um) {
          if (!this.source) return "";
          let dm = this.source;
          null == Um && (Um = mm.isColorSupported), Hm && Um && (dm = Hm(dm));
          let xm, Am, Dm = dm.split(/\r?\n/),
            Bm = Math.max(this.line - 3, 0),
            Pm = Math.min(this.line + 2, Dm.length),
            Lm = String(Pm).length;
          if (Um) {
            let {
              bold: Hm,
              gray: Um,
              red: dm
            } = mm.createColors(!0);
            xm = mm => Hm(dm(mm)), Am = mm => Um(mm)
          } else xm = Am = mm => mm;
          return Dm.slice(Bm, Pm).map(((mm, Hm) => {
            let Um = Bm + 1 + Hm,
              dm = " " + (" " + Um).slice(-Lm) + " | ";
            if (Um === this.line) {
              let Hm = Am(dm.replace(/\d/g, " ")) + mm.slice(0, this.column - 1).replace(/[^\t]/g, " ");
              return xm(">") + Am(dm) + mm + "\n " + Hm + xm("^")
            }
            return " " + Am(dm) + mm
          })).join("\n")
        }
        toString() {
          let mm = this.showSourceCode();
          return mm && (mm = "\n\n" + mm + "\n"), this.name + ": " + this.message + mm
        }
      }
      return Nd = Um, Um.default = Um, Nd
    }
    var Md, Kd, Qd, qd, cd, vd, Xd, td, jd, Zd, Cd, nd, od, zd, Jd, ud, Td, ed, Sd, rd, gd, yd, Ed, Vd, Wd, Od, fd, Gd, wd, Yd, mx, Hx, Ux, dx, xx, Ax, Dx, Bx, Px, Lx, Fx, hx, bx, ax, kx, Rx, lx, Ix, Nx, sx, px, Mx, Kx, Qx = {};

    function qx() {
      return Md || (Md = 1, Qx.isClean = Symbol("isClean"), Qx.my = Symbol("my")), Qx
    }

    function cx() {
      if (Qd) return Kd;
      Qd = 1;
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
      class Hm {
        constructor(mm) {
          this.builder = mm
        }
        atrule(mm, Hm) {
          let Um = "@" + mm.name,
            dm = mm.params ? this.rawValue(mm, "params") : "";
          if ("undefined" !== typeof mm.raws.afterName ? Um += mm.raws.afterName : dm && (Um += " "), mm.nodes) this.block(mm, Um + dm);
          else {
            let xm = (mm.raws.between || "") + (Hm ? ";" : "");
            this.builder(Um + dm + xm, mm)
          }
        }
        beforeAfter(mm, Hm) {
          let Um;
          Um = "decl" === mm.type ? this.raw(mm, null, "beforeDecl") : "comment" === mm.type ? this.raw(mm, null, "beforeComment") : "before" === Hm ? this.raw(mm, null, "beforeRule") : this.raw(mm, null, "beforeClose");
          let dm = mm.parent,
            xm = 0;
          for (; dm && "root" !== dm.type;) xm += 1, dm = dm.parent;
          if (Um.includes("\n")) {
            let Hm = this.raw(mm, null, "indent");
            if (Hm.length)
              for (let mm = 0; mm < xm; mm++) Um += Hm
          }
          return Um
        }
        block(mm, Hm) {
          let Um, dm = this.raw(mm, "between", "beforeOpen");
          this.builder(Hm + dm + "{", mm, "start"), mm.nodes && mm.nodes.length ? (this.body(mm), Um = this.raw(mm, "after")) : Um = this.raw(mm, "after", "emptyBody"), Um && this.builder(Um), this.builder("}", mm, "end")
        }
        body(mm) {
          let Hm = mm.nodes.length - 1;
          for (; Hm > 0 && "comment" === mm.nodes[Hm].type;) Hm -= 1;
          let Um = this.raw(mm, "semicolon");
          for (let dm = 0; dm < mm.nodes.length; dm++) {
            let xm = mm.nodes[dm],
              Am = this.raw(xm, "before");
            Am && this.builder(Am), this.stringify(xm, Hm !== dm || Um)
          }
        }
        comment(mm) {
          let Hm = this.raw(mm, "left", "commentLeft"),
            Um = this.raw(mm, "right", "commentRight");
          this.builder("/*" + Hm + mm.text + Um + "*/", mm)
        }
        decl(mm, Hm) {
          let Um = this.raw(mm, "between", "colon"),
            dm = mm.prop + Um + this.rawValue(mm, "value");
          mm.important && (dm += mm.raws.important || " !important"), Hm && (dm += ";"), this.builder(dm, mm)
        }
        document(mm) {
          this.body(mm)
        }
        raw(Hm, Um, dm) {
          let xm;
          if (dm || (dm = Um), Um && (xm = Hm.raws[Um], "undefined" !== typeof xm)) return xm;
          let Am = Hm.parent;
          if ("before" === dm) {
            if (!Am || "root" === Am.type && Am.first === Hm) return "";
            if (Am && "document" === Am.type) return ""
          }
          if (!Am) return mm[dm];
          let Dm = Hm.root();
          if (Dm.rawCache || (Dm.rawCache = {}), "undefined" !== typeof Dm.rawCache[dm]) return Dm.rawCache[dm];
          if ("before" === dm || "after" === dm) return this.beforeAfter(Hm, dm);
          {
            let mm = "raw" + ((Bm = dm)[0].toUpperCase() + Bm.slice(1));
            this[mm] ? xm = this[mm](Dm, Hm) : Dm.walk((mm => {
              if (xm = mm.raws[Um], "undefined" !== typeof xm) return !1
            }))
          }
          var Bm;
          return "undefined" === typeof xm && (xm = mm[dm]), Dm.rawCache[dm] = xm, xm
        }
        rawBeforeClose(mm) {
          let Hm;
          return mm.walk((mm => {
            if (mm.nodes && mm.nodes.length > 0 && "undefined" !== typeof mm.raws.after) return Hm = mm.raws.after, Hm.includes("\n") && (Hm = Hm.replace(/[^\n]+$/, "")), !1
          })), Hm && (Hm = Hm.replace(/\S/g, "")), Hm
        }
        rawBeforeComment(mm, Hm) {
          let Um;
          return mm.walkComments((mm => {
            if ("undefined" !== typeof mm.raws.before) return Um = mm.raws.before, Um.includes("\n") && (Um = Um.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof Um ? Um = this.raw(Hm, null, "beforeDecl") : Um && (Um = Um.replace(/\S/g, "")), Um
        }
        rawBeforeDecl(mm, Hm) {
          let Um;
          return mm.walkDecls((mm => {
            if ("undefined" !== typeof mm.raws.before) return Um = mm.raws.before, Um.includes("\n") && (Um = Um.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof Um ? Um = this.raw(Hm, null, "beforeRule") : Um && (Um = Um.replace(/\S/g, "")), Um
        }
        rawBeforeOpen(mm) {
          let Hm;
          return mm.walk((mm => {
            if ("decl" !== mm.type && (Hm = mm.raws.between, "undefined" !== typeof Hm)) return !1
          })), Hm
        }
        rawBeforeRule(mm) {
          let Hm;
          return mm.walk((Um => {
            if (Um.nodes && (Um.parent !== mm || mm.first !== Um) && "undefined" !== typeof Um.raws.before) return Hm = Um.raws.before, Hm.includes("\n") && (Hm = Hm.replace(/[^\n]+$/, "")), !1
          })), Hm && (Hm = Hm.replace(/\S/g, "")), Hm
        }
        rawColon(mm) {
          let Hm;
          return mm.walkDecls((mm => {
            if ("undefined" !== typeof mm.raws.between) return Hm = mm.raws.between.replace(/[^\s:]/g, ""), !1
          })), Hm
        }
        rawEmptyBody(mm) {
          let Hm;
          return mm.walk((mm => {
            if (mm.nodes && 0 === mm.nodes.length && (Hm = mm.raws.after, "undefined" !== typeof Hm)) return !1
          })), Hm
        }
        rawIndent(mm) {
          if (mm.raws.indent) return mm.raws.indent;
          let Hm;
          return mm.walk((Um => {
            let dm = Um.parent;
            if (dm && dm !== mm && dm.parent && dm.parent === mm && "undefined" !== typeof Um.raws.before) {
              let mm = Um.raws.before.split("\n");
              return Hm = mm[mm.length - 1], Hm = Hm.replace(/\S/g, ""), !1
            }
          })), Hm
        }
        rawSemicolon(mm) {
          let Hm;
          return mm.walk((mm => {
            if (mm.nodes && mm.nodes.length && "decl" === mm.last.type && (Hm = mm.raws.semicolon, "undefined" !== typeof Hm)) return !1
          })), Hm
        }
        rawValue(mm, Hm) {
          let Um = mm[Hm],
            dm = mm.raws[Hm];
          return dm && dm.value === Um ? dm.raw : Um
        }
        root(mm) {
          this.body(mm), mm.raws.after && this.builder(mm.raws.after)
        }
        rule(mm) {
          this.block(mm, this.rawValue(mm, "selector")), mm.raws.ownSemicolon && this.builder(mm.raws.ownSemicolon, mm, "end")
        }
        stringify(mm, Hm) {
          if (!this[mm.type]) throw new Error("Unknown AST node type " + mm.type + ". Maybe you need to change PostCSS stringifier.");
          this[mm.type](mm, Hm)
        }
      }
      return Kd = Hm, Hm.default = Hm, Kd
    }

    function vx() {
      if (cd) return qd;
      cd = 1;
      let mm = cx();

      function Hm(Hm, Um) {
        new mm(Um).stringify(Hm)
      }
      return qd = Hm, Hm.default = Hm, qd
    }

    function Xx() {
      if (Xd) return vd;
      Xd = 1;
      let {
        isClean: mm,
        my: Hm
      } = qx(), Um = pd(), dm = cx(), xm = vx();

      function Am(mm, Hm) {
        let Um = new mm.constructor;
        for (let dm in mm) {
          if (!Object.prototype.hasOwnProperty.call(mm, dm)) continue;
          if ("proxyCache" === dm) continue;
          let xm = mm[dm],
            Dm = typeof xm;
          "parent" === dm && "object" === Dm ? Hm && (Um[dm] = Hm) : "source" === dm ? Um[dm] = xm : Array.isArray(xm) ? Um[dm] = xm.map((mm => Am(mm, Um))) : ("object" === Dm && null !== xm && (xm = Am(xm)), Um[dm] = xm)
        }
        return Um
      }
      class Dm {
        constructor() {
          let Um = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          this.raws = {}, this[mm] = !1, this[Hm] = !0;
          for (let mm in Um)
            if ("nodes" === mm) {
              this.nodes = [];
              for (let Hm of Um[mm]) "function" === typeof Hm.clone ? this.append(Hm.clone()) : this.append(Hm)
            } else this[mm] = Um[mm]
        }
        addToError(mm) {
          if (mm.postcssNode = this, mm.stack && this.source && /\n\s{4}at /.test(mm.stack)) {
            let Hm = this.source;
            mm.stack = mm.stack.replace(/\n\s{4}at /, `$&${Hm.input.from}:${Hm.start.line}:${Hm.start.column}$&`)
          }
          return mm
        }
        after(mm) {
          return this.parent.insertAfter(this, mm), this
        }
        assign() {
          let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          for (let Hm in mm) this[Hm] = mm[Hm];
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
            Hm = Am(this);
          for (let Um in mm) Hm[Um] = mm[Um];
          return Hm
        }
        cloneAfter() {
          let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            Hm = this.clone(mm);
          return this.parent.insertAfter(this, Hm), Hm
        }
        cloneBefore() {
          let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            Hm = this.clone(mm);
          return this.parent.insertBefore(this, Hm), Hm
        }
        error(mm) {
          let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.source) {
            let {
              end: Um,
              start: dm
            } = this.rangeBy(Hm);
            return this.source.input.error(mm, {
              column: dm.column,
              line: dm.line
            }, {
              column: Um.column,
              line: Um.line
            }, Hm)
          }
          return new Um(mm)
        }
        getProxyProcessor() {
          return {
            get: (mm, Hm) => "proxyOf" === Hm ? mm : "root" === Hm ? () => mm.root().toProxy() : mm[Hm],
            set: (mm, Hm, Um) => (mm[Hm] === Um || (mm[Hm] = Um, "prop" !== Hm && "value" !== Hm && "name" !== Hm && "params" !== Hm && "important" !== Hm && "text" !== Hm || mm.markDirty()), !0)
          }
        }
        markDirty() {
          if (this[mm]) {
            this[mm] = !1;
            let Hm = this;
            for (; Hm = Hm.parent;) Hm[mm] = !1
          }
        }
        next() {
          if (!this.parent) return;
          let mm = this.parent.index(this);
          return this.parent.nodes[mm + 1]
        }
        positionBy(mm, Hm) {
          let Um = this.source.start;
          if (mm.index) Um = this.positionInside(mm.index, Hm);
          else if (mm.word) {
            let dm = (Hm = this.toString()).indexOf(mm.word); - 1 !== dm && (Um = this.positionInside(dm, Hm))
          }
          return Um
        }
        positionInside(mm, Hm) {
          let Um = Hm || this.toString(),
            dm = this.source.start.column,
            xm = this.source.start.line;
          for (let Am = 0; Am < mm; Am++) "\n" === Um[Am] ? (dm = 1, xm += 1) : dm += 1;
          return {
            column: dm,
            line: xm
          }
        }
        prev() {
          if (!this.parent) return;
          let mm = this.parent.index(this);
          return this.parent.nodes[mm - 1]
        }
        rangeBy(mm) {
          let Hm = {
              column: this.source.start.column,
              line: this.source.start.line
            },
            Um = this.source.end ? {
              column: this.source.end.column + 1,
              line: this.source.end.line
            } : {
              column: Hm.column + 1,
              line: Hm.line
            };
          if (mm.word) {
            let dm = this.toString(),
              xm = dm.indexOf(mm.word); - 1 !== xm && (Hm = this.positionInside(xm, dm), Um = this.positionInside(xm + mm.word.length, dm))
          } else mm.start ? Hm = {
            column: mm.start.column,
            line: mm.start.line
          } : mm.index && (Hm = this.positionInside(mm.index)), mm.end ? Um = {
            column: mm.end.column,
            line: mm.end.line
          } : "number" === typeof mm.endIndex ? Um = this.positionInside(mm.endIndex) : mm.index && (Um = this.positionInside(mm.index + 1));
          return (Um.line < Hm.line || Um.line === Hm.line && Um.column <= Hm.column) && (Um = {
            column: Hm.column + 1,
            line: Hm.line
          }), {
            end: Um,
            start: Hm
          }
        }
        raw(mm, Hm) {
          return (new dm).raw(this, mm, Hm)
        }
        remove() {
          return this.parent && this.parent.removeChild(this), this.parent = void 0, this
        }
        replaceWith() {
          if (this.parent) {
            let dm = this,
              xm = !1;
            for (var mm = arguments.length, Hm = new Array(mm), Um = 0; Um < mm; Um++) Hm[Um] = arguments[Um];
            for (let mm of Hm) mm === this ? xm = !0 : xm ? (this.parent.insertAfter(dm, mm), dm = mm) : this.parent.insertBefore(dm, mm);
            xm || this.remove()
          }
          return this
        }
        root() {
          let mm = this;
          for (; mm.parent && "document" !== mm.parent.type;) mm = mm.parent;
          return mm
        }
        toJSON(mm, Hm) {
          let Um = {},
            dm = null == Hm;
          Hm = Hm || new Map;
          let xm = 0;
          for (let Am in this) {
            if (!Object.prototype.hasOwnProperty.call(this, Am)) continue;
            if ("parent" === Am || "proxyCache" === Am) continue;
            let mm = this[Am];
            if (Array.isArray(mm)) Um[Am] = mm.map((mm => "object" === typeof mm && mm.toJSON ? mm.toJSON(null, Hm) : mm));
            else if ("object" === typeof mm && mm.toJSON) Um[Am] = mm.toJSON(null, Hm);
            else if ("source" === Am) {
              let dm = Hm.get(mm.input);
              null == dm && (dm = xm, Hm.set(mm.input, xm), xm++), Um[Am] = {
                end: mm.end,
                inputId: dm,
                start: mm.start
              }
            } else Um[Am] = mm
          }
          return dm && (Um.inputs = [...Hm.keys()].map((mm => mm.toJSON()))), Um
        }
        toProxy() {
          return this.proxyCache || (this.proxyCache = new Proxy(this, this.getProxyProcessor())), this.proxyCache
        }
        toString() {
          let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : xm;
          mm.stringify && (mm = mm.stringify);
          let Hm = "";
          return mm(this, (mm => {
            Hm += mm
          })), Hm
        }
        warn(mm, Hm, Um) {
          let dm = {
            node: this
          };
          for (let xm in Um) dm[xm] = Um[xm];
          return mm.warn(Hm, dm)
        }
        get proxyOf() {
          return this
        }
      }
      return vd = Dm, Dm.default = Dm, vd
    }

    function tx() {
      if (jd) return td;
      jd = 1;
      let mm = Xx();
      class Hm extends mm {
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
      return td = Hm, Hm.default = Hm, td
    }

    function jx() {
      if (Cd) return Zd;
      Cd = 1;
      return Zd = {
        nanoid: function() {
          let mm = "",
            Hm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 21;
          for (; Hm--;) mm += "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict" [64 * Math.random() | 0];
          return mm
        },
        customAlphabet: function(mm) {
          let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 21;
          return function() {
            let Um = "",
              dm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Hm;
            for (; dm--;) Um += mm[Math.random() * mm.length | 0];
            return Um
          }
        }
      }, Zd
    }

    function Zx() {
      if (od) return nd;
      od = 1;
      let {
        SourceMapConsumer: mm,
        SourceMapGenerator: Hm
      } = Id, {
        existsSync: Um,
        readFileSync: dm
      } = Id, {
        dirname: xm,
        join: Am
      } = Id;
      class Dm {
        constructor(mm, Hm) {
          if (!1 === Hm.map) return;
          this.loadAnnotation(mm), this.inline = this.startWith(this.annotation, "data:");
          let Um = Hm.map ? Hm.map.prev : void 0,
            dm = this.loadMap(Hm.from, Um);
          !this.mapFile && Hm.from && (this.mapFile = Hm.from), this.mapFile && (this.root = xm(this.mapFile)), dm && (this.text = dm)
        }
        consumer() {
          return this.consumerCache || (this.consumerCache = new mm(this.text)), this.consumerCache
        }
        decodeInline(mm) {
          if (/^data:application\/json;charset=utf-?8,/.test(mm) || /^data:application\/json,/.test(mm)) return decodeURIComponent(mm.substr(RegExp.lastMatch.length));
          if (/^data:application\/json;charset=utf-?8;base64,/.test(mm) || /^data:application\/json;base64,/.test(mm)) return Hm = mm.substr(RegExp.lastMatch.length), Buffer ? Buffer.from(Hm, "base64").toString() : window.atob(Hm);
          var Hm;
          let Um = mm.match(/data:application\/json;([^,]+),/)[1];
          throw new Error("Unsupported source map encoding " + Um)
        }
        getAnnotationURL(mm) {
          return mm.replace(/^\/\*\s*# sourceMappingURL=/, "").trim()
        }
        isMap(mm) {
          return "object" === typeof mm && ("string" === typeof mm.mappings || "string" === typeof mm._mappings || Array.isArray(mm.sections))
        }
        loadAnnotation(mm) {
          let Hm = mm.match(/\/\*\s*# sourceMappingURL=/gm);
          if (!Hm) return;
          let Um = mm.lastIndexOf(Hm.pop()),
            dm = mm.indexOf("*/", Um);
          Um > -1 && dm > -1 && (this.annotation = this.getAnnotationURL(mm.substring(Um, dm)))
        }
        loadFile(mm) {
          if (this.root = xm(mm), Um(mm)) return this.mapFile = mm, dm(mm, "utf-8").toString().trim()
        }
        loadMap(Um, dm) {
          if (!1 === dm) return !1;
          if (dm) {
            if ("string" === typeof dm) return dm;
            if ("function" !== typeof dm) {
              if (dm instanceof mm) return Hm.fromSourceMap(dm).toString();
              if (dm instanceof Hm) return dm.toString();
              if (this.isMap(dm)) return JSON.stringify(dm);
              throw new Error("Unsupported previous source map format: " + dm.toString())
            } {
              let mm = dm(Um);
              if (mm) {
                let Hm = this.loadFile(mm);
                if (!Hm) throw new Error("Unable to load previous source map: " + mm.toString());
                return Hm
              }
            }
          } else {
            if (this.inline) return this.decodeInline(this.annotation);
            if (this.annotation) {
              let mm = this.annotation;
              return Um && (mm = Am(xm(Um), mm)), this.loadFile(mm)
            }
          }
        }
        startWith(mm, Hm) {
          return !!mm && mm.substr(0, Hm.length) === Hm
        }
        withContent() {
          return !!(this.consumer().sourcesContent && this.consumer().sourcesContent.length > 0)
        }
      }
      return nd = Dm, Dm.default = Dm, nd
    }

    function Cx() {
      if (Jd) return zd;
      Jd = 1;
      let {
        SourceMapConsumer: mm,
        SourceMapGenerator: Hm
      } = Id, {
        fileURLToPath: Um,
        pathToFileURL: dm
      } = Id, {
        isAbsolute: xm,
        resolve: Am
      } = Id, {
        nanoid: Dm
      } = jx(), Bm = Id, Pm = pd(), Lm = Zx(), Fm = Symbol("fromOffsetCache"), hm = Boolean(mm && Hm), bm = Boolean(Am && xm);
      class am {
        constructor(mm) {
          let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (null === mm || "undefined" === typeof mm || "object" === typeof mm && !mm.toString) throw new Error(`PostCSS received ${mm} instead of CSS string`);
          if (this.css = mm.toString(), "\ufeff" === this.css[0] || "\ufffe" === this.css[0] ? (this.hasBOM = !0, this.css = this.css.slice(1)) : this.hasBOM = !1, Hm.from && (!bm || /^\w+:\/\//.test(Hm.from) || xm(Hm.from) ? this.file = Hm.from : this.file = Am(Hm.from)), bm && hm) {
            let mm = new Lm(this.css, Hm);
            if (mm.text) {
              this.map = mm;
              let Hm = mm.consumer().file;
              !this.file && Hm && (this.file = this.mapResolve(Hm))
            }
          }
          this.file || (this.id = "<input css " + Dm(6) + ">"), this.map && (this.map.file = this.from)
        }
        error(mm, Hm, Um) {
          let xm, Am, Dm, Bm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
          if (Hm && "object" === typeof Hm) {
            let mm = Hm,
              dm = Um;
            if ("number" === typeof mm.offset) {
              let dm = this.fromOffset(mm.offset);
              Hm = dm.line, Um = dm.col
            } else Hm = mm.line, Um = mm.column;
            if ("number" === typeof dm.offset) {
              let mm = this.fromOffset(dm.offset);
              Am = mm.line, Dm = mm.col
            } else Am = dm.line, Dm = dm.column
          } else if (!Um) {
            let mm = this.fromOffset(Hm);
            Hm = mm.line, Um = mm.col
          }
          let Lm = this.origin(Hm, Um, Am, Dm);
          return xm = Lm ? new Pm(mm, void 0 === Lm.endLine ? Lm.line : {
            column: Lm.column,
            line: Lm.line
          }, void 0 === Lm.endLine ? Lm.column : {
            column: Lm.endColumn,
            line: Lm.endLine
          }, Lm.source, Lm.file, Bm.plugin) : new Pm(mm, void 0 === Am ? Hm : {
            column: Um,
            line: Hm
          }, void 0 === Am ? Um : {
            column: Dm,
            line: Am
          }, this.css, this.file, Bm.plugin), xm.input = {
            column: Um,
            endColumn: Dm,
            endLine: Am,
            line: Hm,
            source: this.css
          }, this.file && (dm && (xm.input.url = dm(this.file).toString()), xm.input.file = this.file), xm
        }
        fromOffset(mm) {
          let Hm, Um;
          if (this[Fm]) Um = this[Fm];
          else {
            let mm = this.css.split("\n");
            Um = new Array(mm.length);
            let Hm = 0;
            for (let dm = 0, xm = mm.length; dm < xm; dm++) Um[dm] = Hm, Hm += mm[dm].length + 1;
            this[Fm] = Um
          }
          Hm = Um[Um.length - 1];
          let dm = 0;
          if (mm >= Hm) dm = Um.length - 1;
          else {
            let Hm, xm = Um.length - 2;
            for (; dm < xm;)
              if (Hm = dm + (xm - dm >> 1), mm < Um[Hm]) xm = Hm - 1;
              else {
                if (!(mm >= Um[Hm + 1])) {
                  dm = Hm;
                  break
                }
                dm = Hm + 1
              }
          }
          return {
            col: mm - Um[dm] + 1,
            line: dm + 1
          }
        }
        mapResolve(mm) {
          return /^\w+:\/\//.test(mm) ? mm : Am(this.map.consumer().sourceRoot || this.map.root || ".", mm)
        }
        origin(mm, Hm, Am, Dm) {
          if (!this.map) return !1;
          let Bm, Pm, Lm = this.map.consumer(),
            Fm = Lm.originalPositionFor({
              column: Hm,
              line: mm
            });
          if (!Fm.source) return !1;
          "number" === typeof Am && (Bm = Lm.originalPositionFor({
            column: Dm,
            line: Am
          })), Pm = xm(Fm.source) ? dm(Fm.source) : new URL(Fm.source, this.map.consumer().sourceRoot || dm(this.map.mapFile));
          let hm = {
            column: Fm.column,
            endColumn: Bm && Bm.column,
            endLine: Bm && Bm.line,
            line: Fm.line,
            url: Pm.toString()
          };
          if ("file:" === Pm.protocol) {
            if (!Um) throw new Error("file: protocol is not available in this PostCSS build");
            hm.file = Um(Pm)
          }
          let bm = Lm.sourceContentFor(Fm.source);
          return bm && (hm.source = bm), hm
        }
        toJSON() {
          let mm = {};
          for (let Hm of ["hasBOM", "css", "file", "id"]) null != this[Hm] && (mm[Hm] = this[Hm]);
          return this.map && (mm.map = {
            ...this.map
          }, mm.map.consumerCache && (mm.map.consumerCache = void 0)), mm
        }
        get from() {
          return this.file || this.id
        }
      }
      return zd = am, am.default = am, Bm && Bm.registerInput && Bm.registerInput(am), zd
    }

    function nx() {
      if (Td) return ud;
      Td = 1;
      let {
        SourceMapConsumer: mm,
        SourceMapGenerator: Hm
      } = Id, {
        dirname: Um,
        relative: dm,
        resolve: xm,
        sep: Am
      } = Id, {
        pathToFileURL: Dm
      } = Id, Bm = Cx(), Pm = Boolean(mm && Hm), Lm = Boolean(Um && xm && dm && Am);
      return ud = class {
        constructor(mm, Hm, Um, dm) {
          this.stringify = mm, this.mapOpts = Um.map || {}, this.root = Hm, this.opts = Um, this.css = dm, this.originalCSS = dm, this.usesFileUrls = !this.mapOpts.from && this.mapOpts.absolute, this.memoizedFileURLs = new Map, this.memoizedPaths = new Map, this.memoizedURLs = new Map
        }
        addAnnotation() {
          let mm;
          mm = this.isInline() ? "data:application/json;base64," + this.toBase64(this.map.toString()) : "string" === typeof this.mapOpts.annotation ? this.mapOpts.annotation : "function" === typeof this.mapOpts.annotation ? this.mapOpts.annotation(this.opts.to, this.root) : this.outputFile() + ".map";
          let Hm = "\n";
          this.css.includes("\r\n") && (Hm = "\r\n"), this.css += Hm + "/*# sourceMappingURL=" + mm + " */"
        }
        applyPrevMaps() {
          for (let Hm of this.previous()) {
            let dm, xm = this.toUrl(this.path(Hm.file)),
              Am = Hm.root || Um(Hm.file);
            !1 === this.mapOpts.sourcesContent ? (dm = new mm(Hm.text), dm.sourcesContent && (dm.sourcesContent = null)) : dm = Hm.consumer(), this.map.applySourceMap(dm, xm, this.toUrl(this.path(Am)))
          }
        }
        clearAnnotation() {
          if (!1 !== this.mapOpts.annotation)
            if (this.root) {
              let mm;
              for (let Hm = this.root.nodes.length - 1; Hm >= 0; Hm--) mm = this.root.nodes[Hm], "comment" === mm.type && 0 === mm.text.indexOf("# sourceMappingURL=") && this.root.removeChild(Hm)
            } else this.css && (this.css = this.css.replace(/\n*?\/\*#[\S\s]*?\*\/$/gm, ""))
        }
        generate() {
          if (this.clearAnnotation(), Lm && Pm && this.isMap()) return this.generateMap();
          {
            let mm = "";
            return this.stringify(this.root, (Hm => {
              mm += Hm
            })), [mm]
          }
        }
        generateMap() {
          if (this.root) this.generateString();
          else if (1 === this.previous().length) {
            let mm = this.previous()[0].consumer();
            mm.file = this.outputFile(), this.map = Hm.fromSourceMap(mm, {
              ignoreInvalidMapping: !0
            })
          } else this.map = new Hm({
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
          this.css = "", this.map = new Hm({
            file: this.outputFile(),
            ignoreInvalidMapping: !0
          });
          let mm, Um, dm = 1,
            xm = 1,
            Am = "<no source>",
            Dm = {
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
          this.stringify(this.root, ((Hm, Bm, Pm) => {
            if (this.css += Hm, Bm && "end" !== Pm && (Dm.generated.line = dm, Dm.generated.column = xm - 1, Bm.source && Bm.source.start ? (Dm.source = this.sourcePath(Bm), Dm.original.line = Bm.source.start.line, Dm.original.column = Bm.source.start.column - 1, this.map.addMapping(Dm)) : (Dm.source = Am, Dm.original.line = 1, Dm.original.column = 0, this.map.addMapping(Dm))), mm = Hm.match(/\n/g), mm ? (dm += mm.length, Um = Hm.lastIndexOf("\n"), xm = Hm.length - Um) : xm += Hm.length, Bm && "start" !== Pm) {
              let mm = Bm.parent || {
                raws: {}
              };
              ("decl" === Bm.type || "atrule" === Bm.type && !Bm.nodes) && Bm === mm.last && !mm.raws.semicolon || (Bm.source && Bm.source.end ? (Dm.source = this.sourcePath(Bm), Dm.original.line = Bm.source.end.line, Dm.original.column = Bm.source.end.column - 1, Dm.generated.line = dm, Dm.generated.column = xm - 2, this.map.addMapping(Dm)) : (Dm.source = Am, Dm.original.line = 1, Dm.original.column = 0, Dm.generated.line = dm, Dm.generated.column = xm - 1, this.map.addMapping(Dm)))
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
          let Hm = this.memoizedPaths.get(mm);
          if (Hm) return Hm;
          let Am = this.opts.to ? Um(this.opts.to) : ".";
          "string" === typeof this.mapOpts.annotation && (Am = Um(xm(Am, this.mapOpts.annotation)));
          let Dm = dm(Am, mm);
          return this.memoizedPaths.set(mm, Dm), Dm
        }
        previous() {
          if (!this.previousMaps)
            if (this.previousMaps = [], this.root) this.root.walk((mm => {
              if (mm.source && mm.source.input.map) {
                let Hm = mm.source.input.map;
                this.previousMaps.includes(Hm) || this.previousMaps.push(Hm)
              }
            }));
            else {
              let mm = new Bm(this.originalCSS, this.opts);
              mm.map && this.previousMaps.push(mm.map)
            } return this.previousMaps
        }
        setSourcesContent() {
          let mm = {};
          if (this.root) this.root.walk((Hm => {
            if (Hm.source) {
              let Um = Hm.source.input.from;
              if (Um && !mm[Um]) {
                mm[Um] = !0;
                let dm = this.usesFileUrls ? this.toFileUrl(Um) : this.toUrl(this.path(Um));
                this.map.setSourceContent(dm, Hm.source.input.css)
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
          let Hm = this.memoizedFileURLs.get(mm);
          if (Hm) return Hm;
          if (Dm) {
            let Hm = Dm(mm).toString();
            return this.memoizedFileURLs.set(mm, Hm), Hm
          }
          throw new Error("`map.absolute` option is not available in this PostCSS build")
        }
        toUrl(mm) {
          let Hm = this.memoizedURLs.get(mm);
          if (Hm) return Hm;
          "\\" === Am && (mm = mm.replace(/\\/g, "/"));
          let Um = encodeURI(mm).replace(/[#?]/g, encodeURIComponent);
          return this.memoizedURLs.set(mm, Um), Um
        }
      }
    }

    function ox() {
      if (Sd) return ed;
      Sd = 1;
      let mm = Xx();
      class Hm extends mm {
        constructor(mm) {
          super(mm), this.type = "comment"
        }
      }
      return ed = Hm, Hm.default = Hm, ed
    }

    function zx() {
      if (gd) return rd;
      gd = 1;
      let mm, Hm, Um, dm, {
          isClean: xm,
          my: Am
        } = qx(),
        Dm = tx(),
        Bm = ox(),
        Pm = Xx();

      function Lm(mm) {
        return mm.map((mm => (mm.nodes && (mm.nodes = Lm(mm.nodes)), delete mm.source, mm)))
      }

      function Fm(mm) {
        if (mm[xm] = !1, mm.proxyOf.nodes)
          for (let Hm of mm.proxyOf.nodes) Fm(Hm)
      }
      class hm extends Pm {
        append() {
          for (var mm = arguments.length, Hm = new Array(mm), Um = 0; Um < mm; Um++) Hm[Um] = arguments[Um];
          for (let dm of Hm) {
            let mm = this.normalize(dm, this.last);
            for (let Hm of mm) this.proxyOf.nodes.push(Hm)
          }
          return this.markDirty(), this
        }
        cleanRaws(mm) {
          if (super.cleanRaws(mm), this.nodes)
            for (let Hm of this.nodes) Hm.cleanRaws(mm)
        }
        each(mm) {
          if (!this.proxyOf.nodes) return;
          let Hm, Um, dm = this.getIterator();
          for (; this.indexes[dm] < this.proxyOf.nodes.length && (Hm = this.indexes[dm], Um = mm(this.proxyOf.nodes[Hm], Hm), !1 !== Um);) this.indexes[dm] += 1;
          return delete this.indexes[dm], Um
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
            get: (mm, Hm) => "proxyOf" === Hm ? mm : mm[Hm] ? "each" === Hm || "string" === typeof Hm && Hm.startsWith("walk") ? function() {
              for (var Um = arguments.length, dm = new Array(Um), xm = 0; xm < Um; xm++) dm[xm] = arguments[xm];
              return mm[Hm](...dm.map((mm => "function" === typeof mm ? (Hm, Um) => mm(Hm.toProxy(), Um) : mm)))
            } : "every" === Hm || "some" === Hm ? Um => mm[Hm]((function(mm) {
              for (var Hm = arguments.length, dm = new Array(Hm > 1 ? Hm - 1 : 0), xm = 1; xm < Hm; xm++) dm[xm - 1] = arguments[xm];
              return Um(mm.toProxy(), ...dm)
            })) : "root" === Hm ? () => mm.root().toProxy() : "nodes" === Hm ? mm.nodes.map((mm => mm.toProxy())) : "first" === Hm || "last" === Hm ? mm[Hm].toProxy() : mm[Hm] : mm[Hm],
            set: (mm, Hm, Um) => (mm[Hm] === Um || (mm[Hm] = Um, "name" !== Hm && "params" !== Hm && "selector" !== Hm || mm.markDirty()), !0)
          }
        }
        index(mm) {
          return "number" === typeof mm ? mm : (mm.proxyOf && (mm = mm.proxyOf), this.proxyOf.nodes.indexOf(mm))
        }
        insertAfter(mm, Hm) {
          let Um, dm = this.index(mm),
            xm = this.normalize(Hm, this.proxyOf.nodes[dm]).reverse();
          dm = this.index(mm);
          for (let Am of xm) this.proxyOf.nodes.splice(dm + 1, 0, Am);
          for (let Am in this.indexes) Um = this.indexes[Am], dm < Um && (this.indexes[Am] = Um + xm.length);
          return this.markDirty(), this
        }
        insertBefore(mm, Hm) {
          let Um, dm = this.index(mm),
            xm = 0 === dm && "prepend",
            Am = this.normalize(Hm, this.proxyOf.nodes[dm], xm).reverse();
          dm = this.index(mm);
          for (let Dm of Am) this.proxyOf.nodes.splice(dm, 0, Dm);
          for (let Dm in this.indexes) Um = this.indexes[Dm], dm <= Um && (this.indexes[Dm] = Um + Am.length);
          return this.markDirty(), this
        }
        normalize(dm, Pm) {
          if ("string" === typeof dm) dm = Lm(mm(dm).nodes);
          else if ("undefined" === typeof dm) dm = [];
          else if (Array.isArray(dm)) {
            dm = dm.slice(0);
            for (let mm of dm) mm.parent && mm.parent.removeChild(mm, "ignore")
          } else if ("root" === dm.type && "document" !== this.type) {
            dm = dm.nodes.slice(0);
            for (let mm of dm) mm.parent && mm.parent.removeChild(mm, "ignore")
          } else if (dm.type) dm = [dm];
          else if (dm.prop) {
            if ("undefined" === typeof dm.value) throw new Error("Value field is missed in node creation");
            "string" !== typeof dm.value && (dm.value = String(dm.value)), dm = [new Dm(dm)]
          } else if (dm.selector) dm = [new Hm(dm)];
          else if (dm.name) dm = [new Um(dm)];
          else {
            if (!dm.text) throw new Error("Unknown node type in node creation");
            dm = [new Bm(dm)]
          }
          return dm.map((mm => (mm[Am] || hm.rebuild(mm), (mm = mm.proxyOf).parent && mm.parent.removeChild(mm), mm[xm] && Fm(mm), "undefined" === typeof mm.raws.before && Pm && "undefined" !== typeof Pm.raws.before && (mm.raws.before = Pm.raws.before.replace(/\S/g, "")), mm.parent = this.proxyOf, mm)))
        }
        prepend() {
          for (var mm = arguments.length, Hm = new Array(mm), Um = 0; Um < mm; Um++) Hm[Um] = arguments[Um];
          Hm = Hm.reverse();
          for (let dm of Hm) {
            let mm = this.normalize(dm, this.first, "prepend").reverse();
            for (let Hm of mm) this.proxyOf.nodes.unshift(Hm);
            for (let Hm in this.indexes) this.indexes[Hm] = this.indexes[Hm] + mm.length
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
          let Hm;
          mm = this.index(mm), this.proxyOf.nodes[mm].parent = void 0, this.proxyOf.nodes.splice(mm, 1);
          for (let Um in this.indexes) Hm = this.indexes[Um], Hm >= mm && (this.indexes[Um] = Hm - 1);
          return this.markDirty(), this
        }
        replaceValues(mm, Hm, Um) {
          return Um || (Um = Hm, Hm = {}), this.walkDecls((dm => {
            Hm.props && !Hm.props.includes(dm.prop) || Hm.fast && !dm.value.includes(Hm.fast) || (dm.value = dm.value.replace(mm, Um))
          })), this.markDirty(), this
        }
        some(mm) {
          return this.nodes.some(mm)
        }
        walk(mm) {
          return this.each(((Hm, Um) => {
            let dm;
            try {
              dm = mm(Hm, Um)
            } catch (xm) {
              throw Hm.addToError(xm)
            }
            return !1 !== dm && Hm.walk && (dm = Hm.walk(mm)), dm
          }))
        }
        walkAtRules(mm, Hm) {
          return Hm ? mm instanceof RegExp ? this.walk(((Um, dm) => {
            if ("atrule" === Um.type && mm.test(Um.name)) return Hm(Um, dm)
          })) : this.walk(((Um, dm) => {
            if ("atrule" === Um.type && Um.name === mm) return Hm(Um, dm)
          })) : (Hm = mm, this.walk(((mm, Um) => {
            if ("atrule" === mm.type) return Hm(mm, Um)
          })))
        }
        walkComments(mm) {
          return this.walk(((Hm, Um) => {
            if ("comment" === Hm.type) return mm(Hm, Um)
          }))
        }
        walkDecls(mm, Hm) {
          return Hm ? mm instanceof RegExp ? this.walk(((Um, dm) => {
            if ("decl" === Um.type && mm.test(Um.prop)) return Hm(Um, dm)
          })) : this.walk(((Um, dm) => {
            if ("decl" === Um.type && Um.prop === mm) return Hm(Um, dm)
          })) : (Hm = mm, this.walk(((mm, Um) => {
            if ("decl" === mm.type) return Hm(mm, Um)
          })))
        }
        walkRules(mm, Hm) {
          return Hm ? mm instanceof RegExp ? this.walk(((Um, dm) => {
            if ("rule" === Um.type && mm.test(Um.selector)) return Hm(Um, dm)
          })) : this.walk(((Um, dm) => {
            if ("rule" === Um.type && Um.selector === mm) return Hm(Um, dm)
          })) : (Hm = mm, this.walk(((mm, Um) => {
            if ("rule" === mm.type) return Hm(mm, Um)
          })))
        }
        get first() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[0]
        }
        get last() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[this.proxyOf.nodes.length - 1]
        }
      }
      return hm.registerParse = Hm => {
        mm = Hm
      }, hm.registerRule = mm => {
        Hm = mm
      }, hm.registerAtRule = mm => {
        Um = mm
      }, hm.registerRoot = mm => {
        dm = mm
      }, rd = hm, hm.default = hm, hm.rebuild = mm => {
        "atrule" === mm.type ? Object.setPrototypeOf(mm, Um.prototype) : "rule" === mm.type ? Object.setPrototypeOf(mm, Hm.prototype) : "decl" === mm.type ? Object.setPrototypeOf(mm, Dm.prototype) : "comment" === mm.type ? Object.setPrototypeOf(mm, Bm.prototype) : "root" === mm.type && Object.setPrototypeOf(mm, dm.prototype), mm[Am] = !0, mm.nodes && mm.nodes.forEach((mm => {
          hm.rebuild(mm)
        }))
      }, rd
    }

    function Jx() {
      if (Ed) return yd;
      Ed = 1;
      let mm, Hm, Um = zx();
      class dm extends Um {
        constructor(mm) {
          super({
            type: "document",
            ...mm
          }), this.nodes || (this.nodes = [])
        }
        toResult() {
          let Um = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new mm(new Hm, this, Um).stringify()
        }
      }
      return dm.registerLazyResult = Hm => {
        mm = Hm
      }, dm.registerProcessor = mm => {
        Hm = mm
      }, yd = dm, dm.default = dm, yd
    }

    function ux() {
      if (Wd) return Vd;
      Wd = 1;
      let mm = {};
      return Vd = function(Hm) {
        mm[Hm] || (mm[Hm] = !0, "undefined" !== typeof console && console.warn && console.warn(Hm))
      }
    }

    function Tx() {
      if (fd) return Od;
      fd = 1;
      class mm {
        constructor(mm) {
          let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.type = "warning", this.text = mm, Hm.node && Hm.node.source) {
            let mm = Hm.node.rangeBy(Hm);
            this.line = mm.start.line, this.column = mm.start.column, this.endLine = mm.end.line, this.endColumn = mm.end.column
          }
          for (let Um in Hm) this[Um] = Hm[Um]
        }
        toString() {
          return this.node ? this.node.error(this.text, {
            index: this.index,
            plugin: this.plugin,
            word: this.word
          }).message : this.plugin ? this.plugin + ": " + this.text : this.text
        }
      }
      return Od = mm, mm.default = mm, Od
    }

    function ex() {
      if (wd) return Gd;
      wd = 1;
      let mm = Tx();
      class Hm {
        constructor(mm, Hm, Um) {
          this.processor = mm, this.messages = [], this.root = Hm, this.opts = Um, this.css = void 0, this.map = void 0
        }
        toString() {
          return this.css
        }
        warn(Hm) {
          let Um = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          Um.plugin || this.lastPlugin && this.lastPlugin.postcssPlugin && (Um.plugin = this.lastPlugin.postcssPlugin);
          let dm = new mm(Hm, Um);
          return this.messages.push(dm), dm
        }
        warnings() {
          return this.messages.filter((mm => "warning" === mm.type))
        }
        get content() {
          return this.css
        }
      }
      return Gd = Hm, Hm.default = Hm, Gd
    }

    function Sx() {
      if (Ux) return Hx;
      Ux = 1;
      let mm = zx();
      class Hm extends mm {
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
      return Hx = Hm, Hm.default = Hm, mm.registerAtRule(Hm), Hx
    }

    function rx() {
      if (xx) return dx;
      xx = 1;
      let mm, Hm, Um = zx();
      class dm extends Um {
        constructor(mm) {
          super(mm), this.type = "root", this.nodes || (this.nodes = [])
        }
        normalize(mm, Hm, Um) {
          let dm = super.normalize(mm);
          if (Hm)
            if ("prepend" === Um) this.nodes.length > 1 ? Hm.raws.before = this.nodes[1].raws.before : delete Hm.raws.before;
            else if (this.first !== Hm)
            for (let xm of dm) xm.raws.before = Hm.raws.before;
          return dm
        }
        removeChild(mm, Hm) {
          let Um = this.index(mm);
          return !Hm && 0 === Um && this.nodes.length > 1 && (this.nodes[1].raws.before = this.nodes[Um].raws.before), super.removeChild(mm)
        }
        toResult() {
          let Um = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new mm(new Hm, this, Um).stringify()
        }
      }
      return dm.registerLazyResult = Hm => {
        mm = Hm
      }, dm.registerProcessor = mm => {
        Hm = mm
      }, dx = dm, dm.default = dm, Um.registerRoot(dm), dx
    }

    function gx() {
      if (Dx) return Ax;
      Dx = 1;
      let mm = {
        comma: Hm => mm.split(Hm, [","], !0),
        space: Hm => mm.split(Hm, [" ", "\n", "\t"]),
        split(mm, Hm, Um) {
          let dm = [],
            xm = "",
            Am = !1,
            Dm = 0,
            Bm = !1,
            Pm = "",
            Lm = !1;
          for (let Fm of mm) Lm ? Lm = !1 : "\\" === Fm ? Lm = !0 : Bm ? Fm === Pm && (Bm = !1) : '"' === Fm || "'" === Fm ? (Bm = !0, Pm = Fm) : "(" === Fm ? Dm += 1 : ")" === Fm ? Dm > 0 && (Dm -= 1) : 0 === Dm && Hm.includes(Fm) && (Am = !0), Am ? ("" !== xm && dm.push(xm.trim()), xm = "", Am = !1) : xm += Fm;
          return (Um || "" !== xm) && dm.push(xm.trim()), dm
        }
      };
      return Ax = mm, mm.default = mm, Ax
    }

    function yx() {
      if (Px) return Bx;
      Px = 1;
      let mm = zx(),
        Hm = gx();
      class Um extends mm {
        constructor(mm) {
          super(mm), this.type = "rule", this.nodes || (this.nodes = [])
        }
        get selectors() {
          return Hm.comma(this.selector)
        }
        set selectors(mm) {
          let Hm = this.selector ? this.selector.match(/,\s*/) : null,
            Um = Hm ? Hm[0] : "," + this.raw("between", "beforeOpen");
          this.selector = mm.join(Um)
        }
      }
      return Bx = Um, Um.default = Um, mm.registerRule(Um), Bx
    }

    function Ex() {
      if (Fx) return Lx;
      Fx = 1;
      let mm = tx(),
        Hm = function() {
          if (mx) return Yd;
          mx = 1;
          const mm = "'".charCodeAt(0),
            Hm = '"'.charCodeAt(0),
            Um = "\\".charCodeAt(0),
            dm = "/".charCodeAt(0),
            xm = "\n".charCodeAt(0),
            Am = " ".charCodeAt(0),
            Dm = "\f".charCodeAt(0),
            Bm = "\t".charCodeAt(0),
            Pm = "\r".charCodeAt(0),
            Lm = "[".charCodeAt(0),
            Fm = "]".charCodeAt(0),
            hm = "(".charCodeAt(0),
            bm = ")".charCodeAt(0),
            am = "{".charCodeAt(0),
            km = "}".charCodeAt(0),
            Rm = ";".charCodeAt(0),
            lm = "*".charCodeAt(0),
            Im = ":".charCodeAt(0),
            Nm = "@".charCodeAt(0),
            sm = /[\t\n\f\r "#'()/;[\\\]{}]/g,
            pm = /[\t\n\f\r !"#'():;@[\\\]{}]|\/(?=\*)/g,
            Mm = /.[\r\n"'(/\\]/,
            Km = /[\da-f]/i;
          return Yd = function(Qm) {
            let qm, cm, Xm, tm, jm, Zm, Cm, nm, om, zm, Jm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
              um = Qm.css.valueOf(),
              Tm = Jm.ignoreErrors,
              em = um.length,
              Sm = 0,
              rm = [],
              gm = [];

            function ym(mm) {
              throw Qm.error("Unclosed " + mm, Sm)
            }
            return {
              back: function(mm) {
                gm.push(mm)
              },
              endOfFile: function() {
                return 0 === gm.length && Sm >= em
              },
              nextToken: function(Qm) {
                if (gm.length) return gm.pop();
                if (Sm >= em) return;
                let Jm = !!Qm && Qm.ignoreUnclosed;
                switch (qm = um.charCodeAt(Sm), qm) {
                  case xm:
                  case Am:
                  case Bm:
                  case Pm:
                  case Dm:
                    cm = Sm;
                    do {
                      cm += 1, qm = um.charCodeAt(cm)
                    } while (qm === Am || qm === xm || qm === Bm || qm === Pm || qm === Dm);
                    zm = ["space", um.slice(Sm, cm)], Sm = cm - 1;
                    break;
                  case Lm:
                  case Fm:
                  case am:
                  case km:
                  case Im:
                  case Rm:
                  case bm: {
                    let mm = String.fromCharCode(qm);
                    zm = [mm, mm, Sm];
                    break
                  }
                  case hm:
                    if (nm = rm.length ? rm.pop()[1] : "", om = um.charCodeAt(Sm + 1), "url" === nm && om !== mm && om !== Hm && om !== Am && om !== xm && om !== Bm && om !== Dm && om !== Pm) {
                      cm = Sm;
                      do {
                        if (Zm = !1, cm = um.indexOf(")", cm + 1), -1 === cm) {
                          if (Tm || Jm) {
                            cm = Sm;
                            break
                          }
                          ym("bracket")
                        }
                        for (Cm = cm; um.charCodeAt(Cm - 1) === Um;) Cm -= 1, Zm = !Zm
                      } while (Zm);
                      zm = ["brackets", um.slice(Sm, cm + 1), Sm, cm], Sm = cm
                    } else cm = um.indexOf(")", Sm + 1), tm = um.slice(Sm, cm + 1), -1 === cm || Mm.test(tm) ? zm = ["(", "(", Sm] : (zm = ["brackets", tm, Sm, cm], Sm = cm);
                    break;
                  case mm:
                  case Hm:
                    Xm = qm === mm ? "'" : '"', cm = Sm;
                    do {
                      if (Zm = !1, cm = um.indexOf(Xm, cm + 1), -1 === cm) {
                        if (Tm || Jm) {
                          cm = Sm + 1;
                          break
                        }
                        ym("string")
                      }
                      for (Cm = cm; um.charCodeAt(Cm - 1) === Um;) Cm -= 1, Zm = !Zm
                    } while (Zm);
                    zm = ["string", um.slice(Sm, cm + 1), Sm, cm], Sm = cm;
                    break;
                  case Nm:
                    sm.lastIndex = Sm + 1, sm.test(um), cm = 0 === sm.lastIndex ? um.length - 1 : sm.lastIndex - 2, zm = ["at-word", um.slice(Sm, cm + 1), Sm, cm], Sm = cm;
                    break;
                  case Um:
                    for (cm = Sm, jm = !0; um.charCodeAt(cm + 1) === Um;) cm += 1, jm = !jm;
                    if (qm = um.charCodeAt(cm + 1), jm && qm !== dm && qm !== Am && qm !== xm && qm !== Bm && qm !== Pm && qm !== Dm && (cm += 1, Km.test(um.charAt(cm)))) {
                      for (; Km.test(um.charAt(cm + 1));) cm += 1;
                      um.charCodeAt(cm + 1) === Am && (cm += 1)
                    }
                    zm = ["word", um.slice(Sm, cm + 1), Sm, cm], Sm = cm;
                    break;
                  default:
                    qm === dm && um.charCodeAt(Sm + 1) === lm ? (cm = um.indexOf("*/", Sm + 2) + 1, 0 === cm && (Tm || Jm ? cm = um.length : ym("comment")), zm = ["comment", um.slice(Sm, cm + 1), Sm, cm], Sm = cm) : (pm.lastIndex = Sm + 1, pm.test(um), cm = 0 === pm.lastIndex ? um.length - 1 : pm.lastIndex - 2, zm = ["word", um.slice(Sm, cm + 1), Sm, cm], rm.push(zm), Sm = cm)
                }
                return Sm++, zm
              },
              position: function() {
                return Sm
              }
            }
          }, Yd
        }(),
        Um = ox(),
        dm = Sx(),
        xm = rx(),
        Am = yx();
      const Dm = {
        empty: !0,
        space: !0
      };
      return Lx = class {
        constructor(mm) {
          this.input = mm, this.root = new xm, this.current = this.root, this.spaces = "", this.semicolon = !1, this.createTokenizer(), this.root.source = {
            input: mm,
            start: {
              column: 1,
              line: 1,
              offset: 0
            }
          }
        }
        atrule(mm) {
          let Hm, Um, xm, Am = new dm;
          Am.name = mm[1].slice(1), "" === Am.name && this.unnamedAtrule(Am, mm), this.init(Am, mm[2]);
          let Dm = !1,
            Bm = !1,
            Pm = [],
            Lm = [];
          for (; !this.tokenizer.endOfFile();) {
            if (Hm = (mm = this.tokenizer.nextToken())[0], "(" === Hm || "[" === Hm ? Lm.push("(" === Hm ? ")" : "]") : "{" === Hm && Lm.length > 0 ? Lm.push("}") : Hm === Lm[Lm.length - 1] && Lm.pop(), 0 === Lm.length) {
              if (";" === Hm) {
                Am.source.end = this.zN(mm[2]), Am.source.end.offset++, this.semicolon = !0;
                break
              }
              if ("{" === Hm) {
                Bm = !0;
                break
              }
              if ("}" === Hm) {
                if (Pm.length > 0) {
                  for (xm = Pm.length - 1, Um = Pm[xm]; Um && "space" === Um[0];) Um = Pm[--xm];
                  Um && (Am.source.end = this.zN(Um[3] || Um[2]), Am.source.end.offset++)
                }
                this.end(mm);
                break
              }
              Pm.push(mm)
            } else Pm.push(mm);
            if (this.tokenizer.endOfFile()) {
              Dm = !0;
              break
            }
          }
          Am.raws.between = this.spacesAndCommentsFromEnd(Pm), Pm.length ? (Am.raws.afterName = this.spacesAndCommentsFromStart(Pm), this.raw(Am, "params", Pm), Dm && (mm = Pm[Pm.length - 1], Am.source.end = this.zN(mm[3] || mm[2]), Am.source.end.offset++, this.spaces = Am.raws.between, Am.raws.between = "")) : (Am.raws.afterName = "", Am.params = ""), Bm && (Am.nodes = [], this.current = Am)
        }
        checkMissedSemicolon(mm) {
          let Hm = this.colon(mm);
          if (!1 === Hm) return;
          let Um, dm = 0;
          for (let xm = Hm - 1; xm >= 0 && (Um = mm[xm], "space" === Um[0] || (dm += 1, 2 !== dm)); xm--);
          throw this.input.error("Missed semicolon", "word" === Um[0] ? Um[3] + 1 : Um[2])
        }
        colon(mm) {
          let Hm, Um, dm, xm = 0;
          for (let [Am, Dm] of mm.entries()) {
            if (Hm = Dm, Um = Hm[0], "(" === Um && (xm += 1), ")" === Um && (xm -= 1), 0 === xm && ":" === Um) {
              if (dm) {
                if ("word" === dm[0] && "progid" === dm[1]) continue;
                return Am
              }
              this.doubleColon(Hm)
            }
            dm = Hm
          }
          return !1
        }
        comment(mm) {
          let Hm = new Um;
          this.init(Hm, mm[2]), Hm.source.end = this.zN(mm[3] || mm[2]), Hm.source.end.offset++;
          let dm = mm[1].slice(2, -2);
          if (/^\s*$/.test(dm)) Hm.text = "", Hm.raws.left = dm, Hm.raws.right = "";
          else {
            let mm = dm.match(/^(\s*)([^]*\S)(\s*)$/);
            Hm.text = mm[2], Hm.raws.left = mm[1], Hm.raws.right = mm[3]
          }
        }
        createTokenizer() {
          this.tokenizer = Hm(this.input)
        }
        decl(Hm, Um) {
          let dm = new mm;
          this.init(dm, Hm[0][2]);
          let xm, Am = Hm[Hm.length - 1];
          for (";" === Am[0] && (this.semicolon = !0, Hm.pop()), dm.source.end = this.zN(Am[3] || Am[2] || function(mm) {
              for (let Hm = mm.length - 1; Hm >= 0; Hm--) {
                let Um = mm[Hm],
                  dm = Um[3] || Um[2];
                if (dm) return dm
              }
            }(Hm)), dm.source.end.offset++;
            "word" !== Hm[0][0];) 1 === Hm.length && this.unknownWord(Hm), dm.raws.before += Hm.shift()[1];
          for (dm.source.start = this.zN(Hm[0][2]), dm.prop = ""; Hm.length;) {
            let mm = Hm[0][0];
            if (":" === mm || "space" === mm || "comment" === mm) break;
            dm.prop += Hm.shift()[1]
          }
          for (dm.raws.between = ""; Hm.length;) {
            if (xm = Hm.shift(), ":" === xm[0]) {
              dm.raws.between += xm[1];
              break
            }
            "word" === xm[0] && /\w/.test(xm[1]) && this.unknownWord([xm]), dm.raws.between += xm[1]
          }
          "_" !== dm.prop[0] && "*" !== dm.prop[0] || (dm.raws.before += dm.prop[0], dm.prop = dm.prop.slice(1));
          let Dm, Bm = [];
          for (; Hm.length && (Dm = Hm[0][0], "space" === Dm || "comment" === Dm);) Bm.push(Hm.shift());
          this.precheckMissedSemicolon(Hm);
          for (let mm = Hm.length - 1; mm >= 0; mm--) {
            if (xm = Hm[mm], "!important" === xm[1].toLowerCase()) {
              dm.important = !0;
              let Um = this.stringFrom(Hm, mm);
              Um = this.spacesFromEnd(Hm) + Um, " !important" !== Um && (dm.raws.important = Um);
              break
            }
            if ("important" === xm[1].toLowerCase()) {
              let Um = Hm.slice(0),
                xm = "";
              for (let Hm = mm; Hm > 0; Hm--) {
                let mm = Um[Hm][0];
                if (0 === xm.trim().indexOf("!") && "space" !== mm) break;
                xm = Um.pop()[1] + xm
              }
              0 === xm.trim().indexOf("!") && (dm.important = !0, dm.raws.important = xm, Hm = Um)
            }
            if ("space" !== xm[0] && "comment" !== xm[0]) break
          }
          Hm.some((mm => "space" !== mm[0] && "comment" !== mm[0])) && (dm.raws.between += Bm.map((mm => mm[1])).join(""), Bm = []), this.raw(dm, "value", Bm.concat(Hm), Um), dm.value.includes(":") && !Um && this.checkMissedSemicolon(Hm)
        }
        doubleColon(mm) {
          throw this.input.error("Double colon", {
            offset: mm[2]
          }, {
            offset: mm[2] + mm[1].length
          })
        }
        emptyRule(mm) {
          let Hm = new Am;
          this.init(Hm, mm[2]), Hm.selector = "", Hm.raws.between = "", this.current = Hm
        }
        end(mm) {
          this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.semicolon = !1, this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.spaces = "", this.current.parent ? (this.current.source.end = this.zN(mm[2]), this.current.source.end.offset++, this.current = this.current.parent) : this.unexpectedClose(mm)
        }
        endFile() {
          this.current.parent && this.unclosedBlock(), this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.root.source.end = this.zN(this.tokenizer.position())
        }
        freeSemicolon(mm) {
          if (this.spaces += mm[1], this.current.nodes) {
            let mm = this.current.nodes[this.current.nodes.length - 1];
            mm && "rule" === mm.type && !mm.raws.ownSemicolon && (mm.raws.ownSemicolon = this.spaces, this.spaces = "")
          }
        }
        zN(mm) {
          let Hm = this.input.fromOffset(mm);
          return {
            column: Hm.col,
            line: Hm.line,
            offset: mm
          }
        }
        init(mm, Hm) {
          this.current.push(mm), mm.source = {
            input: this.input,
            start: this.zN(Hm)
          }, mm.raws.before = this.spaces, this.spaces = "", "comment" !== mm.type && (this.semicolon = !1)
        }
        other(mm) {
          let Hm = !1,
            Um = null,
            dm = !1,
            xm = null,
            Am = [],
            Dm = mm[1].startsWith("--"),
            Bm = [],
            Pm = mm;
          for (; Pm;) {
            if (Um = Pm[0], Bm.push(Pm), "(" === Um || "[" === Um) xm || (xm = Pm), Am.push("(" === Um ? ")" : "]");
            else if (Dm && dm && "{" === Um) xm || (xm = Pm), Am.push("}");
            else if (0 === Am.length) {
              if (";" === Um) {
                if (dm) return void this.decl(Bm, Dm);
                break
              }
              if ("{" === Um) return void this.rule(Bm);
              if ("}" === Um) {
                this.tokenizer.back(Bm.pop()), Hm = !0;
                break
              }
              ":" === Um && (dm = !0)
            } else Um === Am[Am.length - 1] && (Am.pop(), 0 === Am.length && (xm = null));
            Pm = this.tokenizer.nextToken()
          }
          if (this.tokenizer.endOfFile() && (Hm = !0), Am.length > 0 && this.unclosedBracket(xm), Hm && dm) {
            if (!Dm)
              for (; Bm.length && (Pm = Bm[Bm.length - 1][0], "space" === Pm || "comment" === Pm);) this.tokenizer.back(Bm.pop());
            this.decl(Bm, Dm)
          } else this.unknownWord(Bm)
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
        raw(mm, Hm, Um, dm) {
          let xm, Am, Bm, Pm, Lm = Um.length,
            Fm = "",
            hm = !0;
          for (let bm = 0; bm < Lm; bm += 1) xm = Um[bm], Am = xm[0], "space" !== Am || bm !== Lm - 1 || dm ? "comment" === Am ? (Pm = Um[bm - 1] ? Um[bm - 1][0] : "empty", Bm = Um[bm + 1] ? Um[bm + 1][0] : "empty", Dm[Pm] || Dm[Bm] || "," === Fm.slice(-1) ? hm = !1 : Fm += xm[1]) : Fm += xm[1] : hm = !1;
          if (!hm) {
            let dm = Um.reduce(((mm, Hm) => mm + Hm[1]), "");
            mm.raws[Hm] = {
              raw: dm,
              value: Fm
            }
          }
          mm[Hm] = Fm
        }
        rule(mm) {
          mm.pop();
          let Hm = new Am;
          this.init(Hm, mm[0][2]), Hm.raws.between = this.spacesAndCommentsFromEnd(mm), this.raw(Hm, "selector", mm), this.current = Hm
        }
        spacesAndCommentsFromEnd(mm) {
          let Hm, Um = "";
          for (; mm.length && (Hm = mm[mm.length - 1][0], "space" === Hm || "comment" === Hm);) Um = mm.pop()[1] + Um;
          return Um
        }
        spacesAndCommentsFromStart(mm) {
          let Hm, Um = "";
          for (; mm.length && (Hm = mm[0][0], "space" === Hm || "comment" === Hm);) Um += mm.shift()[1];
          return Um
        }
        spacesFromEnd(mm) {
          let Hm, Um = "";
          for (; mm.length && (Hm = mm[mm.length - 1][0], "space" === Hm);) Um = mm.pop()[1] + Um;
          return Um
        }
        stringFrom(mm, Hm) {
          let Um = "";
          for (let dm = Hm; dm < mm.length; dm++) Um += mm[dm][1];
          return mm.splice(Hm, mm.length - Hm), Um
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
        unnamedAtrule(mm, Hm) {
          throw this.input.error("At-rule without name", {
            offset: Hm[2]
          }, {
            offset: Hm[2] + Hm[1].length
          })
        }
      }
    }

    function Vx() {
      if (bx) return hx;
      bx = 1;
      let mm = zx(),
        Hm = Ex(),
        Um = Cx();

      function dm(mm, dm) {
        let xm = new Um(mm, dm),
          Am = new Hm(xm);
        try {
          Am.parse()
        } catch (Dm) {
          throw Dm
        }
        return Am.root
      }
      return hx = dm, dm.default = dm, mm.registerParse(dm), hx
    }

    function Wx() {
      if (kx) return ax;
      kx = 1;
      let {
        isClean: mm,
        my: Hm
      } = qx(), Um = nx(), dm = vx(), xm = zx(), Am = Jx(), Dm = (ux(), ex()), Bm = Vx(), Pm = rx();
      const Lm = {
          atrule: "AtRule",
          comment: "Comment",
          decl: "Declaration",
          document: "Document",
          root: "Root",
          rule: "Rule"
        },
        Fm = {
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
        hm = {
          Once: !0,
          postcssPlugin: !0,
          prepare: !0
        };

      function bm(mm) {
        return "object" === typeof mm && "function" === typeof mm.then
      }

      function am(mm) {
        let Hm = !1,
          Um = Lm[mm.type];
        return "decl" === mm.type ? Hm = mm.prop.toLowerCase() : "atrule" === mm.type && (Hm = mm.name.toLowerCase()), Hm && mm.append ? [Um, Um + "-" + Hm, 0, Um + "Exit", Um + "Exit-" + Hm] : Hm ? [Um, Um + "-" + Hm, Um + "Exit", Um + "Exit-" + Hm] : mm.append ? [Um, 0, Um + "Exit"] : [Um, Um + "Exit"]
      }

      function km(mm) {
        let Hm;
        return Hm = "document" === mm.type ? ["Document", 0, "DocumentExit"] : "root" === mm.type ? ["Root", 0, "RootExit"] : am(mm), {
          eventIndex: 0,
          events: Hm,
          iterator: 0,
          node: mm,
          visitorIndex: 0,
          visitors: []
        }
      }

      function Rm(Hm) {
        return Hm[mm] = !1, Hm.nodes && Hm.nodes.forEach((mm => Rm(mm))), Hm
      }
      let lm = {};
      class Im {
        constructor(mm, Um, dm) {
          let Am;
          if (this.stringified = !1, this.processed = !1, "object" !== typeof Um || null === Um || "root" !== Um.type && "document" !== Um.type)
            if (Um instanceof Im || Um instanceof Dm) Am = Rm(Um.root), Um.map && ("undefined" === typeof dm.map && (dm.map = {}), dm.map.inline || (dm.map.inline = !1), dm.map.prev = Um.map);
            else {
              let mm = Bm;
              dm.syntax && (mm = dm.syntax.parse), dm.parser && (mm = dm.parser), mm.parse && (mm = mm.parse);
              try {
                Am = mm(Um, dm)
              } catch (Pm) {
                this.processed = !0, this.error = Pm
              }
              Am && !Am[Hm] && xm.rebuild(Am)
            }
          else Am = Rm(Um);
          this.result = new Dm(mm, Am, dm), this.helpers = {
            ...lm,
            postcss: lm,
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
        handleError(mm, Hm) {
          let Um = this.result.lastPlugin;
          try {
            Hm && Hm.addToError(mm), this.error = mm, "CssSyntaxError" !== mm.name || mm.plugin ? Um.postcssVersion : (mm.plugin = Um.postcssPlugin, mm.setMessage())
          } catch (dm) {
            console && console.error && console.error(dm)
          }
          return mm
        }
        prepareVisitors() {
          this.listeners = {};
          let mm = (mm, Hm, Um) => {
            this.listeners[Hm] || (this.listeners[Hm] = []), this.listeners[Hm].push([mm, Um])
          };
          for (let Hm of this.plugins)
            if ("object" === typeof Hm)
              for (let Um in Hm) {
                if (!Fm[Um] && /^[A-Z]/.test(Um)) throw new Error(`Unknown event ${Um} in ${Hm.postcssPlugin}. Try to update PostCSS (${this.processor.version} now).`);
                if (!hm[Um])
                  if ("object" === typeof Hm[Um])
                    for (let dm in Hm[Um]) mm(Hm, "*" === dm ? Um : Um + "-" + dm.toLowerCase(), Hm[Um][dm]);
                  else "function" === typeof Hm[Um] && mm(Hm, Um, Hm[Um])
              }
          this.hasListener = Object.keys(this.listeners).length > 0
        }
        async runAsync() {
          this.plugin = 0;
          for (let mm = 0; mm < this.plugins.length; mm++) {
            let Um = this.plugins[mm],
              dm = this.runOnRoot(Um);
            if (bm(dm)) try {
              await dm
            } catch (Hm) {
              throw this.handleError(Hm)
            }
          }
          if (this.prepareVisitors(), this.hasListener) {
            let Hm = this.result.root;
            for (; !Hm[mm];) {
              Hm[mm] = !0;
              let dm = [km(Hm)];
              for (; dm.length > 0;) {
                let mm = this.visitTick(dm);
                if (bm(mm)) try {
                  await mm
                } catch (Um) {
                  let mm = dm[dm.length - 1].node;
                  throw this.handleError(Um, mm)
                }
              }
            }
            if (this.listeners.OnceExit)
              for (let [mm, dm] of this.listeners.OnceExit) {
                this.result.lastPlugin = mm;
                try {
                  if ("document" === Hm.type) {
                    let mm = Hm.nodes.map((mm => dm(mm, this.helpers)));
                    await Promise.all(mm)
                  } else await dm(Hm, this.helpers)
                } catch (Um) {
                  throw this.handleError(Um)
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
                let Hm = this.result.root.nodes.map((Hm => mm.Once(Hm, this.helpers)));
                return bm(Hm[0]) ? Promise.all(Hm) : Hm
              }
              return mm.Once(this.result.root, this.helpers)
            }
            if ("function" === typeof mm) return mm(this.result.root, this.result)
          } catch (Hm) {
            throw this.handleError(Hm)
          }
        }
        stringify() {
          if (this.error) throw this.error;
          if (this.stringified) return this.result;
          this.stringified = !0, this.sync();
          let mm = this.result.opts,
            Hm = dm;
          mm.syntax && (Hm = mm.syntax.stringify), mm.stringifier && (Hm = mm.stringifier), Hm.stringify && (Hm = Hm.stringify);
          let xm = new Um(Hm, this.result.root, this.result.opts).generate();
          return this.result.css = xm[0], this.result.map = xm[1], this.result
        }
        sync() {
          if (this.error) throw this.error;
          if (this.processed) return this.result;
          if (this.processed = !0, this.processing) throw this.getAsyncError();
          for (let mm of this.plugins) {
            if (bm(this.runOnRoot(mm))) throw this.getAsyncError()
          }
          if (this.prepareVisitors(), this.hasListener) {
            let Hm = this.result.root;
            for (; !Hm[mm];) Hm[mm] = !0, this.walkSync(Hm);
            if (this.listeners.OnceExit)
              if ("document" === Hm.type)
                for (let mm of Hm.nodes) this.visitSync(this.listeners.OnceExit, mm);
              else this.visitSync(this.listeners.OnceExit, Hm)
          }
          return this.result
        }
        then(mm, Hm) {
          return this.async().then(mm, Hm)
        }
        toString() {
          return this.css
        }
        visitSync(mm, Hm) {
          for (let [dm, xm] of mm) {
            let mm;
            this.result.lastPlugin = dm;
            try {
              mm = xm(Hm, this.helpers)
            } catch (Um) {
              throw this.handleError(Um, Hm.proxyOf)
            }
            if ("root" !== Hm.type && "document" !== Hm.type && !Hm.parent) return !0;
            if (bm(mm)) throw this.getAsyncError()
          }
        }
        visitTick(Hm) {
          let Um = Hm[Hm.length - 1],
            {
              node: dm,
              visitors: xm
            } = Um;
          if ("root" !== dm.type && "document" !== dm.type && !dm.parent) return void Hm.pop();
          if (xm.length > 0 && Um.visitorIndex < xm.length) {
            let [mm, Hm] = xm[Um.visitorIndex];
            Um.visitorIndex += 1, Um.visitorIndex === xm.length && (Um.visitors = [], Um.visitorIndex = 0), this.result.lastPlugin = mm;
            try {
              return Hm(dm.toProxy(), this.helpers)
            } catch (Dm) {
              throw this.handleError(Dm, dm)
            }
          }
          if (0 !== Um.iterator) {
            let xm, Am = Um.iterator;
            for (; xm = dm.nodes[dm.indexes[Am]];)
              if (dm.indexes[Am] += 1, !xm[mm]) return xm[mm] = !0, void Hm.push(km(xm));
            Um.iterator = 0, delete dm.indexes[Am]
          }
          let Am = Um.events;
          for (; Um.eventIndex < Am.length;) {
            let Hm = Am[Um.eventIndex];
            if (Um.eventIndex += 1, 0 === Hm) return void(dm.nodes && dm.nodes.length && (dm[mm] = !0, Um.iterator = dm.getIterator()));
            if (this.listeners[Hm]) return void(Um.visitors = this.listeners[Hm])
          }
          Hm.pop()
        }
        walkSync(Hm) {
          Hm[mm] = !0;
          let Um = am(Hm);
          for (let dm of Um)
            if (0 === dm) Hm.nodes && Hm.each((Hm => {
              Hm[mm] || this.walkSync(Hm)
            }));
            else {
              let mm = this.listeners[dm];
              if (mm && this.visitSync(mm, Hm.toProxy())) return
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
      return Im.registerPostcss = mm => {
        lm = mm
      }, ax = Im, Im.default = Im, Pm.registerLazyResult(Im), Am.registerLazyResult(Im), ax
    }

    function Ox() {
      if (Nx) return Ix;
      Nx = 1;
      let mm = function() {
          if (lx) return Rx;
          lx = 1;
          let mm = nx(),
            Hm = vx(),
            Um = (ux(), Vx());
          const dm = ex();
          class xm {
            constructor(Um, xm, Am) {
              let Dm;
              xm = xm.toString(), this.stringified = !1, this._processor = Um, this._css = xm, this._opts = Am, this._map = void 0;
              let Bm = Hm;
              this.result = new dm(this._processor, Dm, this._opts), this.result.css = xm;
              let Pm = this;
              Object.defineProperty(this.result, "root", {
                get: () => Pm.root
              });
              let Lm = new mm(Bm, Dm, this._opts, xm);
              if (Lm.isMap()) {
                let [mm, Hm] = Lm.generate();
                mm && (this.result.css = mm), Hm && (this.result.map = Hm)
              } else Lm.clearAnnotation(), this.result.css = Lm.css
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
            then(mm, Hm) {
              return this.async().then(mm, Hm)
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
              let mm, Hm = Um;
              try {
                mm = Hm(this._css, this._opts)
              } catch (dm) {
                this.error = dm
              }
              if (this.error) throw this.error;
              return this._root = mm, mm
            }
            get[Symbol.toStringTag]() {
              return "NoWorkResult"
            }
          }
          return Rx = xm, xm.default = xm, Rx
        }(),
        Hm = Wx(),
        Um = Jx(),
        dm = rx();
      class xm {
        constructor() {
          let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
          this.version = "8.4.38", this.plugins = this.normalize(mm)
        }
        normalize(mm) {
          let Hm = [];
          for (let Um of mm)
            if (!0 === Um.postcss ? Um = Um() : Um.postcss && (Um = Um.postcss), "object" === typeof Um && Array.isArray(Um.plugins)) Hm = Hm.concat(Um.plugins);
            else if ("object" === typeof Um && Um.postcssPlugin) Hm.push(Um);
          else if ("function" === typeof Um) Hm.push(Um);
          else {
            if ("object" !== typeof Um || !Um.parse && !Um.stringify) throw new Error(Um + " is not a PostCSS plugin")
          }
          return Hm
        }
        process(Um) {
          let dm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          return this.plugins.length || dm.parser || dm.stringifier || dm.syntax ? new Hm(this, Um, dm) : new mm(this, Um, dm)
        }
        use(mm) {
          return this.plugins = this.plugins.concat(this.normalize([mm])), this
        }
      }
      return Ix = xm, xm.default = xm, dm.registerProcessor(xm), Um.registerProcessor(xm), Ix
    }
    const fx = hd(function() {
      if (Kx) return Mx;
      Kx = 1;
      let mm = pd(),
        Hm = tx(),
        Um = Wx(),
        dm = zx(),
        xm = Ox(),
        Am = vx(),
        Dm = function() {
          if (px) return sx;
          px = 1;
          let mm = tx(),
            Hm = Zx(),
            Um = ox(),
            dm = Sx(),
            xm = Cx(),
            Am = rx(),
            Dm = yx();

          function Bm(Pm, Lm) {
            if (Array.isArray(Pm)) return Pm.map((mm => Bm(mm)));
            let {
              inputs: Fm,
              ...hm
            } = Pm;
            if (Fm) {
              Lm = [];
              for (let mm of Fm) {
                let Um = {
                  ...mm,
                  __proto__: xm.prototype
                };
                Um.map && (Um.map = {
                  ...Um.map,
                  __proto__: Hm.prototype
                }), Lm.push(Um)
              }
            }
            if (hm.nodes && (hm.nodes = Pm.nodes.map((mm => Bm(mm, Lm)))), hm.source) {
              let {
                inputId: mm,
                ...Hm
              } = hm.source;
              hm.source = Hm, null != mm && (hm.source.input = Lm[mm])
            }
            if ("root" === hm.type) return new Am(hm);
            if ("decl" === hm.type) return new mm(hm);
            if ("rule" === hm.type) return new Dm(hm);
            if ("comment" === hm.type) return new Um(hm);
            if ("atrule" === hm.type) return new dm(hm);
            throw new Error("Unknown node type: " + Pm.type)
          }
          return sx = Bm, Bm.default = Bm, sx
        }(),
        Bm = Jx(),
        Pm = Tx(),
        Lm = ox(),
        Fm = Sx(),
        hm = ex(),
        bm = Cx(),
        am = Vx(),
        km = gx(),
        Rm = yx(),
        lm = rx(),
        Im = Xx();

      function Nm() {
        for (var mm = arguments.length, Hm = new Array(mm), Um = 0; Um < mm; Um++) Hm[Um] = arguments[Um];
        return 1 === Hm.length && Array.isArray(Hm[0]) && (Hm = Hm[0]), new xm(Hm)
      }
      return Nm.plugin = function(mm, Hm) {
        let Um, dm = !1;

        function Am() {
          console && console.warn && !dm && (dm = !0, console.warn(mm + ": postcss.plugin was deprecated. Migration guide:\nhttps://evilmartians.com/chronicles/postcss-8-plugin-migration"), {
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
          let Um = Hm(...arguments);
          return Um.postcssPlugin = mm, Um.postcssVersion = (new xm).version, Um
        }
        return Object.defineProperty(Am, "postcss", {
          get: () => (Um || (Um = Am()), Um)
        }), Am.process = function(mm, Hm, Um) {
          return Nm([Am(Um)]).process(mm, Hm)
        }, Am
      }, Nm.stringify = Am, Nm.parse = am, Nm.fromJSON = Dm, Nm.list = km, Nm.comment = mm => new Lm(mm), Nm.atRule = mm => new Fm(mm), Nm.decl = mm => new Hm(mm), Nm.rule = mm => new Rm(mm), Nm.root = mm => new lm(mm), Nm.document = mm => new Bm(mm), Nm.CssSyntaxError = mm, Nm.Declaration = Hm, Nm.Container = dm, Nm.Processor = xm, Nm.Document = Bm, Nm.Comment = Lm, Nm.Warning = Pm, Nm.AtRule = Fm, Nm.Result = hm, Nm.Input = bm, Nm.Rule = Rm, Nm.Root = lm, Nm.Node = Im, Um.registerPostcss(Nm), Mx = Nm, Nm.default = Nm, Mx
    }());
    fx.stringify, fx.fromJSON, fx.plugin, fx.parse, fx.list, fx.document, fx.comment, fx.atRule, fx.rule, fx.decl, fx.root, fx.CssSyntaxError, fx.Declaration, fx.Container, fx.Processor, fx.Document, fx.Comment, fx.Warning, fx.AtRule, fx.Result, fx.Input, fx.Rule, fx.Root, fx.Node;
    var Gx = (mm => (mm[mm.Document = 0] = "Document", mm[mm.DocumentType = 1] = "DocumentType", mm[mm.Element = 2] = "Element", mm[mm.Text = 3] = "Text", mm[mm.CDATA = 4] = "CDATA", mm[mm.Comment = 5] = "Comment", mm))(Gx || {});

    function wx(mm) {
      const Hm = [];
      for (const Um in mm) {
        const dm = mm[Um];
        if ("string" !== typeof dm) continue;
        const xm = UA(Um);
        Hm.push(`${xm}: ${dm};`)
      }
      return Hm.join(" ")
    }
    const Yx = /-([a-z])/g,
      ix = /^--[a-zA-Z0-9-]+$/,
      mA = mm => ix.test(mm) ? mm : mm.replace(Yx, ((mm, Hm) => Hm ? Hm.toUpperCase() : "")),
      HA = /\B([A-Z])/g,
      UA = mm => mm.replace(HA, "-$1").toLowerCase();
    class dA {
      constructor() {
        Bd(this, "parentElement", null), Bd(this, "parentNode", null), Bd(this, "ownerDocument"), Bd(this, "firstChild", null), Bd(this, "lastChild", null), Bd(this, "previousSibling", null), Bd(this, "nextSibling", null), Bd(this, "ELEMENT_NODE", 1), Bd(this, "TEXT_NODE", 3), Bd(this, "nodeType"), Bd(this, "nodeName"), Bd(this, "RRNodeType")
      }
      get childNodes() {
        const mm = [];
        let Hm = this.firstChild;
        for (; Hm;) mm.push(Hm), Hm = Hm.nextSibling;
        return mm
      }
      contains(mm) {
        if (!(mm instanceof dA)) return !1;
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
      insertBefore(mm, Hm) {
        throw new Error("RRDomException: Failed to execute 'insertBefore' on 'RRNode': This RRNode type does not support this method.")
      }
      removeChild(mm) {
        throw new Error("RRDomException: Failed to execute 'removeChild' on 'RRNode': This RRNode type does not support this method.")
      }
      toString() {
        return "RRNode"
      }
    }
    class xA extends dA {
      constructor() {
        for (var mm = arguments.length, Hm = new Array(mm), Um = 0; Um < mm; Um++) Hm[Um] = arguments[Um];
        super(Hm), Bd(this, "nodeType", 9), Bd(this, "nodeName", "#document"), Bd(this, "compatMode", "CSS1Compat"), Bd(this, "RRNodeType", Gx.Document), Bd(this, "textContent", null), this.ownerDocument = this
      }
      get documentElement() {
        return this.childNodes.find((mm => mm.RRNodeType === Gx.Element && "HTML" === mm.tagName)) || null
      }
      get body() {
        var mm;
        return (null == (mm = this.documentElement) ? void 0 : mm.childNodes.find((mm => mm.RRNodeType === Gx.Element && "BODY" === mm.tagName))) || null
      }
      get head() {
        var mm;
        return (null == (mm = this.documentElement) ? void 0 : mm.childNodes.find((mm => mm.RRNodeType === Gx.Element && "HEAD" === mm.tagName))) || null
      }
      get implementation() {
        return this
      }
      get firstElementChild() {
        return this.documentElement
      }
      appendChild(mm) {
        const Hm = mm.RRNodeType;
        if ((Hm === Gx.Element || Hm === Gx.DocumentType) && this.childNodes.some((mm => mm.RRNodeType === Hm))) throw new Error(`RRDomException: Failed to execute 'appendChild' on 'RRNode': Only one ${Hm===Gx.Element?"RRElement":"RRDoctype"} on RRDocument allowed.`);
        const Um = aA(this, mm);
        return Um.parentElement = null, Um
      }
      insertBefore(mm, Hm) {
        const Um = mm.RRNodeType;
        if ((Um === Gx.Element || Um === Gx.DocumentType) && this.childNodes.some((mm => mm.RRNodeType === Um))) throw new Error(`RRDomException: Failed to execute 'insertBefore' on 'RRNode': Only one ${Um===Gx.Element?"RRElement":"RRDoctype"} on RRDocument allowed.`);
        const dm = kA(this, mm, Hm);
        return dm.parentElement = null, dm
      }
      removeChild(mm) {
        return RA(this, mm)
      }
      open() {
        this.firstChild = null, this.lastChild = null
      }
      close() {}
      write(mm) {
        let Hm;
        if ('<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "">' === mm ? Hm = "-//W3C//DTD XHTML 1.0 Transitional//EN" : '<!DOCTYPE html PUBLIC "-//W3C//DTD HTML 4.0 Transitional//EN" "">' === mm && (Hm = "-//W3C//DTD HTML 4.0 Transitional//EN"), Hm) {
          const mm = this.createDocumentType("html", Hm, "");
          this.open(), this.appendChild(mm)
        }
      }
      createDocument(mm, Hm, Um) {
        return new xA
      }
      createDocumentType(mm, Hm, Um) {
        const dm = new AA(mm, Hm, Um);
        return dm.ownerDocument = this, dm
      }
      createElement(mm) {
        const Hm = new DA(mm);
        return Hm.ownerDocument = this, Hm
      }
      createElementNS(mm, Hm) {
        return this.createElement(Hm)
      }
      createTextNode(mm) {
        const Hm = new LA(mm);
        return Hm.ownerDocument = this, Hm
      }
      createComment(mm) {
        const Hm = new FA(mm);
        return Hm.ownerDocument = this, Hm
      }
      createCDATASection(mm) {
        const Hm = new hA(mm);
        return Hm.ownerDocument = this, Hm
      }
      toString() {
        return "RRDocument"
      }
    }
    class AA extends dA {
      constructor(mm, Hm, Um) {
        super(), Bd(this, "nodeType", 10), Bd(this, "RRNodeType", Gx.DocumentType), Bd(this, "name"), Bd(this, "publicId"), Bd(this, "systemId"), Bd(this, "textContent", null), this.name = mm, this.publicId = Hm, this.systemId = Um, this.nodeName = mm
      }
      toString() {
        return "RRDocumentType"
      }
    }
    class DA extends dA {
      constructor(mm) {
        super(), Bd(this, "nodeType", 1), Bd(this, "RRNodeType", Gx.Element), Bd(this, "tagName"), Bd(this, "attributes", {}), Bd(this, "shadowRoot", null), Bd(this, "scrollLeft"), Bd(this, "scrollTop"), this.tagName = mm.toUpperCase(), this.nodeName = mm.toUpperCase()
      }
      get textContent() {
        let mm = "";
        return this.childNodes.forEach((Hm => mm += Hm.textContent)), mm
      }
      set textContent(mm) {
        this.firstChild = null, this.lastChild = null, this.appendChild(this.ownerDocument.createTextNode(mm))
      }
      get classList() {
        return new bA(this.attributes.class, (mm => {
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
            const Hm = {},
              Um = /:(.+)/;
            return mm.replace(/\/\*.*?\*\//g, "").split(/;(?![^(]*\))/g).forEach((function(mm) {
              if (mm) {
                const dm = mm.split(Um);
                dm.length > 1 && (Hm[mA(dm[0].trim())] = dm[1].trim())
              }
            })), Hm
          }(this.attributes.style) : {},
          Hm = /\B([A-Z])/g;
        return mm.setProperty = (Um, dm, xm) => {
          if (Hm.test(Um)) return;
          const Am = mA(Um);
          dm ? mm[Am] = dm : delete mm[Am], "important" === xm && (mm[Am] += " !important"), this.attributes.style = wx(mm)
        }, mm.removeProperty = Um => {
          if (Hm.test(Um)) return "";
          const dm = mA(Um),
            xm = mm[dm] || "";
          return delete mm[dm], this.attributes.style = wx(mm), xm
        }, mm
      }
      getAttribute(mm) {
        return void 0 === this.attributes[mm] ? null : this.attributes[mm]
      }
      setAttribute(mm, Hm) {
        this.attributes[mm] = Hm
      }
      setAttributeNS(mm, Hm, Um) {
        this.setAttribute(Hm, Um)
      }
      removeAttribute(mm) {
        delete this.attributes[mm]
      }
      appendChild(mm) {
        return aA(this, mm)
      }
      insertBefore(mm, Hm) {
        return kA(this, mm, Hm)
      }
      removeChild(mm) {
        return RA(this, mm)
      }
      attachShadow(mm) {
        const Hm = this.ownerDocument.createElement("SHADOWROOT");
        return this.shadowRoot = Hm, Hm
      }
      dispatchEvent(mm) {
        return !0
      }
      toString() {
        let mm = "";
        for (const Hm in this.attributes) mm += `${Hm}="${this.attributes[Hm]}" `;
        return `${this.tagName} ${mm}`
      }
    }
    class BA extends DA {
      constructor() {
        super(...arguments), Bd(this, "currentTime"), Bd(this, "volume"), Bd(this, "paused"), Bd(this, "muted"), Bd(this, "playbackRate"), Bd(this, "loop")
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
    class PA extends DA {
      constructor() {
        super(...arguments), Bd(this, "tagName", "DIALOG"), Bd(this, "nodeName", "DIALOG")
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
    class LA extends dA {
      constructor(mm) {
        super(), Bd(this, "nodeType", 3), Bd(this, "nodeName", "#text"), Bd(this, "RRNodeType", Gx.Text), Bd(this, "data"), this.data = mm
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
    class FA extends dA {
      constructor(mm) {
        super(), Bd(this, "nodeType", 8), Bd(this, "nodeName", "#comment"), Bd(this, "RRNodeType", Gx.Comment), Bd(this, "data"), this.data = mm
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
    class hA extends dA {
      constructor(mm) {
        super(), Bd(this, "nodeName", "#cdata-section"), Bd(this, "nodeType", 4), Bd(this, "RRNodeType", Gx.CDATA), Bd(this, "data"), this.data = mm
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
    class bA {
      constructor(mm, Hm) {
        var Um = this;
        if (Bd(this, "onChange"), Bd(this, "classes", []), Bd(this, "add", (function() {
            for (var mm = arguments.length, Hm = new Array(mm), dm = 0; dm < mm; dm++) Hm[dm] = arguments[dm];
            for (const xm of Hm) {
              const mm = String(xm);
              Um.classes.indexOf(mm) >= 0 || Um.classes.push(mm)
            }
            Um.onChange && Um.onChange(Um.classes.join(" "))
          })), Bd(this, "remove", (function() {
            for (var mm = arguments.length, Hm = new Array(mm), dm = 0; dm < mm; dm++) Hm[dm] = arguments[dm];
            Um.classes = Um.classes.filter((mm => -1 === Hm.indexOf(mm))), Um.onChange && Um.onChange(Um.classes.join(" "))
          })), mm) {
          const Hm = mm.trim().split(/\s+/);
          this.classes.push(...Hm)
        }
        this.onChange = Hm
      }
    }

    function aA(mm, Hm) {
      return Hm.parentNode && Hm.parentNode.removeChild(Hm), mm.lastChild ? (mm.lastChild.nextSibling = Hm, Hm.previousSibling = mm.lastChild) : (mm.firstChild = Hm, Hm.previousSibling = null), mm.lastChild = Hm, Hm.nextSibling = null, Hm.parentNode = mm, Hm.parentElement = mm, Hm.ownerDocument = mm.ownerDocument, Hm
    }

    function kA(mm, Hm, Um) {
      if (!Um) return aA(mm, Hm);
      if (Um.parentNode !== mm) throw new Error("Failed to execute 'insertBefore' on 'RRNode': The RRNode before which the new node is to be inserted is not a child of this RRNode.");
      return Hm === Um || (Hm.parentNode && Hm.parentNode.removeChild(Hm), Hm.previousSibling = Um.previousSibling, Um.previousSibling = Hm, Hm.nextSibling = Um, Hm.previousSibling ? Hm.previousSibling.nextSibling = Hm : mm.firstChild = Hm, Hm.parentElement = mm, Hm.parentNode = mm, Hm.ownerDocument = mm.ownerDocument), Hm
    }

    function RA(mm, Hm) {
      if (Hm.parentNode !== mm) throw new Error("Failed to execute 'removeChild' on 'RRNode': The RRNode to be removed is not a child of this RRNode.");
      return Hm.previousSibling ? Hm.previousSibling.nextSibling = Hm.nextSibling : mm.firstChild = Hm.nextSibling, Hm.nextSibling ? Hm.nextSibling.previousSibling = Hm.previousSibling : mm.lastChild = Hm.previousSibling, Hm.previousSibling = null, Hm.nextSibling = null, Hm.parentElement = null, Hm.parentNode = null, Hm
    }
    var lA = (mm => (mm[mm.PLACEHOLDER = 0] = "PLACEHOLDER", mm[mm.ELEMENT_NODE = 1] = "ELEMENT_NODE", mm[mm.ATTRIBUTE_NODE = 2] = "ATTRIBUTE_NODE", mm[mm.TEXT_NODE = 3] = "TEXT_NODE", mm[mm.CDATA_SECTION_NODE = 4] = "CDATA_SECTION_NODE", mm[mm.ENTITY_REFERENCE_NODE = 5] = "ENTITY_REFERENCE_NODE", mm[mm.ENTITY_NODE = 6] = "ENTITY_NODE", mm[mm.PROCESSING_INSTRUCTION_NODE = 7] = "PROCESSING_INSTRUCTION_NODE", mm[mm.COMMENT_NODE = 8] = "COMMENT_NODE", mm[mm.DOCUMENT_NODE = 9] = "DOCUMENT_NODE", mm[mm.DOCUMENT_TYPE_NODE = 10] = "DOCUMENT_TYPE_NODE", mm[mm.DOCUMENT_FRAGMENT_NODE = 11] = "DOCUMENT_FRAGMENT_NODE", mm))(lA || {});
    const IA = {
        svg: "http://www.w3.org/2000/svg",
        "xlink:href": "http://www.w3.org/1999/xlink",
        xmlns: "http://www.w3.org/2000/xmlns/"
      },
      NA = {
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
    let sA = null;

    function pA(mm, Hm, Um) {
      let dm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Hm.mirror || Hm.ownerDocument.mirror;
      mm = function(mm, Hm, Um, dm) {
          var xm;
          Um.afterAppend && !sA && (sA = new WeakSet, setTimeout((() => {
            sA = null
          }), 0));
          if (!QA(mm, Hm)) {
            const Am = KA(Hm, Um.mirror, dm);
            null == (xm = mm.parentNode) || xm.replaceChild(Am, mm), mm = Am
          }
          switch (Hm.RRNodeType) {
            case Gx.Document:
              if (!qA(mm, Hm, Um.mirror, dm)) {
                const xm = dm.getMeta(Hm);
                xm && (Um.mirror.removeNodeFromMap(mm), mm.close(), mm.open(), Um.mirror.add(mm, xm), null == sA || sA.add(mm))
              }
              break;
            case Gx.Element: {
              const xm = mm,
                Am = Hm;
              switch (Am.tagName) {
                case "IFRAME": {
                  const xm = mm.contentDocument;
                  if (!xm) break;
                  pA(xm, Hm.contentDocument, Um, dm);
                  break
                }
              }
              Am.shadowRoot && (xm.shadowRoot || xm.attachShadow({
                  mode: "open"
                }), MA(xm.shadowRoot, Am.shadowRoot, Um, dm)),
                function(mm, Hm, Um) {
                  const dm = mm.attributes,
                    xm = Hm.attributes;
                  for (const Dm in xm) {
                    const dm = xm[Dm],
                      Bm = Um.getMeta(Hm);
                    if ((null == Bm ? void 0 : Bm.isSVG) && IA[Dm]) mm.setAttributeNS(IA[Dm], Dm, dm);
                    else if ("CANVAS" === Hm.tagName && "rr_dataURL" === Dm) {
                      const Hm = document.createElement("img");
                      Hm.src = dm, Hm.onload = () => {
                        const Um = mm.getContext("2d");
                        Um && Um.drawImage(Hm, 0, 0, Hm.width, Hm.height)
                      }
                    } else {
                      if ("IFRAME" === Hm.tagName && "srcdoc" === Dm) continue;
                      try {
                        mm.setAttribute(Dm, dm)
                      } catch (Am) {
                        console.warn(Am)
                      }
                    }
                  }
                  for (const {
                      name: Dm
                    }
                    of Array.from(dm)) Dm in xm || mm.removeAttribute(Dm);
                  Hm.scrollLeft && (mm.scrollLeft = Hm.scrollLeft), Hm.scrollTop && (mm.scrollTop = Hm.scrollTop)
                }(xm, Am, dm);
              break
            }
          }
          return mm
        }(mm, Hm, Um, dm), MA(mm, Hm, Um, dm),
        function(mm, Hm, Um) {
          var dm;
          switch (Hm.RRNodeType) {
            case Gx.Document: {
              const mm = Hm.scrollData;
              mm && Um.applyScroll(mm, !0);
              break
            }
            case Gx.Element: {
              const dm = mm,
                Am = Hm;
              switch (Am.scrollData && Um.applyScroll(Am.scrollData, !0), Am.inputData && Um.applyInput(Am.inputData), Am.tagName) {
                case "AUDIO":
                case "VIDEO": {
                  const Hm = mm,
                    Um = Am;
                  void 0 !== Um.paused && (Um.paused ? Hm.pause() : Hm.play()), void 0 !== Um.muted && (Hm.muted = Um.muted), void 0 !== Um.volume && (Hm.volume = Um.volume), void 0 !== Um.currentTime && (Hm.currentTime = Um.currentTime), void 0 !== Um.playbackRate && (Hm.playbackRate = Um.playbackRate), void 0 !== Um.loop && (Hm.loop = Um.loop);
                  break
                }
                case "CANVAS": {
                  const xm = Hm;
                  if (null !== xm.rr_dataURL) {
                    const mm = document.createElement("img");
                    mm.onload = () => {
                      const Hm = dm.getContext("2d");
                      Hm && Hm.drawImage(mm, 0, 0, mm.width, mm.height)
                    }, mm.src = xm.rr_dataURL
                  }
                  xm.canvasMutations.forEach((Hm => Um.applyCanvas(Hm.event, Hm.mutation, mm)));
                  break
                }
                case "STYLE": {
                  const mm = dm.sheet;
                  mm && Hm.rules.forEach((Hm => Um.applyStyleSheetMutation(Hm, mm)));
                  break
                }
                case "DIALOG": {
                  const mm = dm,
                    Hm = Am,
                    Um = mm.open,
                    Dm = mm.matches("dialog:modal"),
                    Bm = Hm.open,
                    Pm = Hm.isModal,
                    Lm = Dm !== Pm,
                    Fm = Um !== Bm;
                  if ((Lm || Um && Fm) && mm.close(), Bm && (Fm || Lm)) try {
                    Pm ? mm.showModal() : mm.show()
                  } catch (xm) {
                    console.warn(xm)
                  }
                  break
                }
              }
              break
            }
            case Gx.Text:
            case Gx.Comment:
            case Gx.CDATA:
              mm.textContent !== Hm.data && (mm.textContent = Hm.data)
          }(null == sA ? void 0 : sA.has(mm)) && (sA.delete(mm), null == (dm = Um.afterAppend) || dm.call(Um, mm, Um.mirror.getId(mm)))
        }(mm, Hm, Um)
    }

    function MA(mm, Hm, Um, dm) {
      const xm = Array.from(mm.childNodes),
        Am = Hm.childNodes;
      if (0 === xm.length && 0 === Am.length) return;
      let Dm, Bm, Pm = 0,
        Lm = xm.length - 1,
        Fm = 0,
        hm = Am.length - 1,
        bm = xm[Pm],
        am = xm[Lm],
        km = Am[Fm],
        Rm = Am[hm];
      for (; Pm <= Lm && Fm <= hm;)
        if (void 0 === bm) bm = xm[++Pm];
        else if (void 0 === am) am = xm[--Lm];
      else if (qA(bm, km, Um.mirror, dm)) bm = xm[++Pm], km = Am[++Fm];
      else if (qA(am, Rm, Um.mirror, dm)) am = xm[--Lm], Rm = Am[--hm];
      else if (qA(bm, Rm, Um.mirror, dm)) {
        try {
          mm.insertBefore(bm, am.nextSibling)
        } catch (Nm) {
          console.warn(Nm)
        }
        bm = xm[++Pm], Rm = Am[--hm]
      } else if (qA(am, km, Um.mirror, dm)) {
        try {
          mm.insertBefore(am, bm)
        } catch (Nm) {
          console.warn(Nm)
        }
        am = xm[--Lm], km = Am[++Fm]
      } else {
        if (!Dm) {
          Dm = {};
          for (let mm = Pm; mm <= Lm; mm++) {
            const Hm = xm[mm];
            Hm && Um.mirror.hasNode(Hm) && (Dm[Um.mirror.getId(Hm)] = mm)
          }
        }
        Bm = Dm[dm.getId(km)];
        const Hm = xm[Bm];
        if (void 0 !== Bm && Hm && qA(Hm, km, Um.mirror, dm)) {
          try {
            mm.insertBefore(Hm, bm)
          } catch (Nm) {
            console.warn(Nm)
          }
          xm[Bm] = void 0
        } else {
          const Hm = KA(km, Um.mirror, dm);
          "#document" === mm.nodeName && bm && (Hm.nodeType === Hm.DOCUMENT_TYPE_NODE && bm.nodeType === bm.DOCUMENT_TYPE_NODE || Hm.nodeType === Hm.ELEMENT_NODE && bm.nodeType === bm.ELEMENT_NODE) && (mm.removeChild(bm), Um.mirror.removeNodeFromMap(bm), bm = xm[++Pm]);
          try {
            mm.insertBefore(Hm, bm || null)
          } catch (Nm) {
            console.warn(Nm)
          }
        }
        km = Am[++Fm]
      }
      if (Pm > Lm) {
        const Hm = Am[hm + 1];
        let xm = null;
        for (Hm && (xm = Um.mirror.getNode(dm.getId(Hm))); Fm <= hm; ++Fm) {
          const Hm = KA(Am[Fm], Um.mirror, dm);
          try {
            mm.insertBefore(Hm, xm)
          } catch (Nm) {
            console.warn(Nm)
          }
        }
      } else if (Fm > hm)
        for (; Pm <= Lm; Pm++) {
          const Hm = xm[Pm];
          if (Hm && Hm.parentNode === mm) try {
            mm.removeChild(Hm), Um.mirror.removeNodeFromMap(Hm)
          } catch (Nm) {
            console.warn(Nm)
          }
        }
      let lm = mm.firstChild,
        Im = Hm.firstChild;
      for (; null !== lm && null !== Im;) pA(lm, Im, Um, dm), lm = lm.nextSibling, Im = Im.nextSibling
    }

    function KA(mm, Hm, Um) {
      const dm = Um.getId(mm),
        xm = Um.getMeta(mm);
      let Am = null;
      if (dm > -1 && (Am = Hm.getNode(dm)), null !== Am && QA(Am, mm)) return Am;
      switch (mm.RRNodeType) {
        case Gx.Document:
          Am = new Document;
          break;
        case Gx.DocumentType:
          Am = document.implementation.createDocumentType(mm.name, mm.publicId, mm.systemId);
          break;
        case Gx.Element: {
          let Hm = mm.tagName.toLowerCase();
          Hm = NA[Hm] || Hm, Am = xm && "isSVG" in xm && (null == xm ? void 0 : xm.isSVG) ? document.createElementNS(IA.svg, Hm) : document.createElement(mm.tagName);
          break
        }
        case Gx.Text:
          Am = document.createTextNode(mm.data);
          break;
        case Gx.Comment:
          Am = document.createComment(mm.data);
          break;
        case Gx.CDATA:
          Am = document.createCDATASection(mm.data)
      }
      xm && Hm.add(Am, {
        ...xm
      });
      try {
        null == sA || sA.add(Am)
      } catch (Dm) {}
      return Am
    }

    function QA(mm, Hm) {
      return mm.nodeType === Hm.nodeType && (mm.nodeType !== mm.ELEMENT_NODE || mm.tagName.toUpperCase() === Hm.tagName)
    }

    function qA(mm, Hm, Um, dm) {
      const xm = Um.getId(mm),
        Am = dm.getId(Hm);
      return -1 !== xm && xm === Am && QA(mm, Hm)
    }
    class cA extends xA {
      constructor(mm) {
        super(), Bd(this, "UNSERIALIZED_STARTING_ID", -2), Bd(this, "_unserializedId", this.UNSERIALIZED_STARTING_ID), Bd(this, "mirror", new eA), Bd(this, "scrollData", null), mm && (this.mirror = mm)
      }
      get unserializedId() {
        return this._unserializedId--
      }
      createDocument(mm, Hm, Um) {
        return new cA
      }
      createDocumentType(mm, Hm, Um) {
        const dm = new vA(mm, Hm, Um);
        return dm.ownerDocument = this, dm
      }
      createElement(mm) {
        const Hm = mm.toUpperCase();
        let Um;
        switch (Hm) {
          case "AUDIO":
          case "VIDEO":
            Um = new tA(Hm);
            break;
          case "IFRAME":
            Um = new nA(Hm, this.mirror);
            break;
          case "CANVAS":
            Um = new ZA(Hm);
            break;
          case "STYLE":
            Um = new CA(Hm);
            break;
          case "DIALOG":
            Um = new jA(Hm);
            break;
          default:
            Um = new XA(Hm)
        }
        return Um.ownerDocument = this, Um
      }
      createComment(mm) {
        const Hm = new zA(mm);
        return Hm.ownerDocument = this, Hm
      }
      createCDATASection(mm) {
        const Hm = new JA(mm);
        return Hm.ownerDocument = this, Hm
      }
      createTextNode(mm) {
        const Hm = new oA(mm);
        return Hm.ownerDocument = this, Hm
      }
      destroyTree() {
        this.firstChild = null, this.lastChild = null, this.mirror.reset()
      }
      open() {
        super.open(), this._unserializedId = this.UNSERIALIZED_STARTING_ID
      }
    }
    const vA = AA;
    class XA extends DA {
      constructor() {
        super(...arguments), Bd(this, "inputData", null), Bd(this, "scrollData", null)
      }
    }
    class tA extends BA {}
    class jA extends PA {}
    class ZA extends XA {
      constructor() {
        super(...arguments), Bd(this, "rr_dataURL", null), Bd(this, "canvasMutations", [])
      }
      getContext() {
        return null
      }
    }
    class CA extends XA {
      constructor() {
        super(...arguments), Bd(this, "rules", [])
      }
    }
    class nA extends XA {
      constructor(mm, Hm) {
        super(mm), Bd(this, "contentDocument", new cA), this.contentDocument.mirror = Hm
      }
    }
    const oA = LA,
      zA = FA,
      JA = hA;

    function uA(mm, Hm, Um, dm) {
      let xm;
      switch (mm.nodeType) {
        case lA.DOCUMENT_NODE:
          dm && "IFRAME" === dm.nodeName ? xm = dm.contentDocument : (xm = Hm, xm.compatMode = mm.compatMode);
          break;
        case lA.DOCUMENT_TYPE_NODE: {
          const Um = mm;
          xm = Hm.createDocumentType(Um.name, Um.publicId, Um.systemId);
          break
        }
        case lA.ELEMENT_NODE: {
          const Um = mm,
            dm = (Am = Um) instanceof HTMLFormElement ? "FORM" : Am.tagName.toUpperCase();
          xm = Hm.createElement(dm);
          const Dm = xm;
          for (const {
              name: mm,
              value: Hm
            }
            of Array.from(Um.attributes)) Dm.attributes[mm] = Hm;
          Um.scrollLeft && (Dm.scrollLeft = Um.scrollLeft), Um.scrollTop && (Dm.scrollTop = Um.scrollTop);
          break
        }
        case lA.TEXT_NODE:
          xm = Hm.createTextNode(mm.textContent || "");
          break;
        case lA.CDATA_SECTION_NODE:
          xm = Hm.createCDATASection(mm.data);
          break;
        case lA.COMMENT_NODE:
          xm = Hm.createComment(mm.textContent || "");
          break;
        case lA.DOCUMENT_FRAGMENT_NODE:
          xm = dm.attachShadow({
            mode: "open"
          });
          break;
        default:
          return null
      }
      var Am;
      let Dm = Um.getMeta(mm);
      return Hm instanceof cA && (Dm || (Dm = SA(xm, Hm.unserializedId), Um.add(mm, Dm)), Hm.mirror.add(xm, {
        ...Dm
      })), xm
    }

    function TA(mm) {
      let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Fd,
        Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new cA;
      return function mm(dm, xm) {
        const Am = uA(dm, Um, Hm, xm);
        if (null !== Am)
          if ("IFRAME" !== (null == xm ? void 0 : xm.nodeName) && dm.nodeType !== lA.DOCUMENT_FRAGMENT_NODE && (null == xm || xm.appendChild(Am), Am.parentNode = xm, Am.parentElement = xm), "IFRAME" === dm.nodeName) {
            const Hm = dm.contentDocument;
            Hm && mm(Hm, Am)
          } else dm.nodeType !== lA.DOCUMENT_NODE && dm.nodeType !== lA.ELEMENT_NODE && dm.nodeType !== lA.DOCUMENT_FRAGMENT_NODE || (dm.nodeType === lA.ELEMENT_NODE && dm.shadowRoot && mm(dm.shadowRoot, Am), dm.childNodes.forEach((Hm => mm(Hm, Am))))
      }(mm, null), Um
    }
    class eA {
      constructor() {
        Bd(this, "idNodeMap", new Map), Bd(this, "nodeMetaMap", new WeakMap)
      }
      getId(mm) {
        var Hm;
        if (!mm) return -1;
        return (null == (Hm = this.getMeta(mm)) ? void 0 : Hm.id) ?? -1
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
        this.idNodeMap.delete(Hm), mm.childNodes && mm.childNodes.forEach((mm => this.removeNodeFromMap(mm)))
      }
      has(mm) {
        return this.idNodeMap.has(mm)
      }
      hasNode(mm) {
        return this.nodeMetaMap.has(mm)
      }
      add(mm, Hm) {
        const Um = Hm.id;
        this.idNodeMap.set(Um, mm), this.nodeMetaMap.set(mm, Hm)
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
    }

    function SA(mm, Hm) {
      switch (mm.RRNodeType) {
        case Gx.Document:
          return {
            id: Hm, type: mm.RRNodeType, childNodes: []
          };
        case Gx.DocumentType: {
          const Um = mm;
          return {
            id: Hm,
            type: mm.RRNodeType,
            name: Um.name,
            publicId: Um.publicId,
            systemId: Um.systemId
          }
        }
        case Gx.Element:
          return {
            id: Hm, type: mm.RRNodeType, tagName: mm.tagName.toLowerCase(), attributes: {}, childNodes: []
          };
        case Gx.Text:
        case Gx.Comment:
          return {
            id: Hm, type: mm.RRNodeType, textContent: mm.textContent || ""
          };
        case Gx.CDATA:
          return {
            id: Hm, type: mm.RRNodeType, textContent: ""
          }
      }
    }
    const rA = {
        Node: ["childNodes", "parentNode", "parentElement", "textContent", "ownerDocument", "firstChild", "lastChild", "nextSibling", "previousSibling"],
        ShadowRoot: ["host", "styleSheets"],
        Element: ["shadowRoot", "querySelector", "querySelectorAll"],
        MutationObserver: []
      },
      gA = {
        Node: ["contains", "getRootNode"],
        ShadowRoot: ["getSelection"],
        Element: [],
        MutationObserver: ["constructor"]
      },
      yA = {},
      EA = {};

    function VA(mm) {
      if (yA[mm]) return yA[mm];
      const Hm = globalThis[mm],
        Um = Hm.prototype,
        dm = mm in rA ? rA[mm] : void 0,
        xm = Boolean(dm && dm.every((mm => {
          var Hm, dm;
          return Boolean(null == (dm = null == (Hm = Object.getOwnPropertyDescriptor(Um, mm)) ? void 0 : Hm.get) ? void 0 : dm.toString().includes("[native code]"))
        }))),
        Am = mm in gA ? gA[mm] : void 0,
        Dm = Boolean(Am && Am.every((mm => {
          var Hm;
          return "function" === typeof Um[mm] && (null == (Hm = Um[mm]) ? void 0 : Hm.toString().includes("[native code]"))
        })));
      if (xm && Dm && !globalThis.Zone) return yA[mm] = Hm.prototype, Hm.prototype;
      try {
        const dm = document.createElement("iframe");
        dm.style.display = "none", document.body.appendChild(dm);
        const xm = dm.contentWindow;
        if (!xm) return Hm.prototype;
        const Am = xm[mm].prototype;
        if (!Am) return dm.remove(), Um;
        const Dm = navigator.userAgent;
        return Dm.includes("Safari") && !Dm.includes("Chrome") ? (dm.classList.add("rr-block"), dm.setAttribute("__rrwebUntaintedMutationObserver", ""), EA[mm] = () => dm.remove()) : dm.remove(), yA[mm] = Am
      } catch {
        return Um
      }
    }
    const WA = {};

    function OA(mm, Hm, Um) {
      var dm, xm;
      const Am = null == (dm = WA[mm]) ? void 0 : dm[Um];
      if (Am) return Am.call(Hm);
      const Dm = VA(mm),
        Bm = null == (xm = Object.getOwnPropertyDescriptor(Dm, Um)) ? void 0 : xm.get;
      return Bm ? ((WA[mm] || (WA[mm] = {}))[Um] = Bm, Bm.call(Hm)) : Hm[Um]
    }
    const fA = {};

    function GA(mm, Hm, Um) {
      const dm = `${mm}.${String(Um)}`;
      if (fA[dm]) return fA[dm].bind(Hm);
      const xm = VA(mm)[Um];
      return "function" !== typeof xm ? Hm[Um] : (fA[dm] = xm, xm.bind(Hm))
    }

    function wA() {
      return [VA("MutationObserver").constructor, EA.MutationObserver ?? (() => {})]
    }
    let YA = Date.now;

    function iA(mm, Hm, Um) {
      try {
        if (!(Hm in mm)) return () => {};
        const dm = mm[Hm],
          xm = Um(dm);
        return "function" === typeof xm && (xm.prototype = xm.prototype || {}, Object.defineProperties(xm, {
          __rrweb_original__: {
            enumerable: !1,
            value: dm
          }
        })), mm[Hm] = xm, () => {
          mm[Hm] = dm
        }
      } catch {
        return () => {}
      }
    }
    /[1-9][0-9]{12}/.test(Date.now().toString()) || (YA = () => (new Date).getTime());
    const mD = {
      ownerDocument: function(mm) {
        return OA("Node", mm, "ownerDocument")
      },
      childNodes: function(mm) {
        return OA("Node", mm, "childNodes")
      },
      parentNode: function(mm) {
        return OA("Node", mm, "parentNode")
      },
      parentElement: function(mm) {
        return OA("Node", mm, "parentElement")
      },
      textContent: function(mm) {
        return OA("Node", mm, "textContent")
      },
      firstChild: function(mm) {
        return OA("Node", mm, "firstChild")
      },
      lastChild: function(mm) {
        return OA("Node", mm, "lastChild")
      },
      nextSibling: function(mm) {
        return OA("Node", mm, "nextSibling")
      },
      previousSibling: function(mm) {
        return OA("Node", mm, "previousSibling")
      },
      contains: function(mm, Hm) {
        return GA("Node", mm, "contains")(Hm)
      },
      getRootNode: function(mm) {
        return GA("Node", mm, "getRootNode")()
      },
      host: function(mm) {
        return mm && "host" in mm ? OA("ShadowRoot", mm, "host") : null
      },
      styleSheets: function(mm) {
        return mm.styleSheets
      },
      shadowRoot: function(mm) {
        return mm && "shadowRoot" in mm ? OA("Element", mm, "shadowRoot") : null
      },
      querySelector: function(mm, Hm) {
        return OA("Element", mm, "querySelector")(Hm)
      },
      querySelectorAll: function(mm, Hm) {
        return OA("Element", mm, "querySelectorAll")(Hm)
      },
      nowTimestamp: YA,
      mutationObserverCtor: wA,
      patch: iA
    };

    function HD(mm, Hm) {
      let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : document;
      const dm = {
        capture: !0,
        passive: !0
      };
      return Um.addEventListener(mm, Hm, dm), () => Um.removeEventListener(mm, Hm, dm)
    }
    const UD = "Please stop import mirror directly. Instead of that,\r\nnow you can use replayer.getMirror() to access the mirror instance of a replayer,\r\nor you can use record.mirror to access the mirror instance during recording.";
    let dD = {
      map: {},
      getId: () => (console.error(UD), -1),
      getNode: () => (console.error(UD), null),
      removeNodeFromMap() {
        console.error(UD)
      },
      has: () => (console.error(UD), !1),
      reset() {
        console.error(UD)
      }
    };

    function xD(mm, Hm) {
      let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        dm = null,
        xm = 0;
      return function() {
        for (var Am = arguments.length, Dm = new Array(Am), Bm = 0; Bm < Am; Bm++) Dm[Bm] = arguments[Bm];
        const Pm = Date.now();
        xm || !1 !== Um.leading || (xm = Pm);
        const Lm = Hm - (Pm - xm),
          Fm = this;
        Lm <= 0 || Lm > Hm ? (dm && (clearTimeout(dm), dm = null), xm = Pm, mm.apply(Fm, Dm)) : dm || !1 === Um.trailing || (dm = setTimeout((() => {
          xm = !1 === Um.leading ? 0 : Date.now(), dm = null, mm.apply(Fm, Dm)
        }), Lm))
      }
    }

    function AD(mm, Hm, Um, dm) {
      let xm = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : window;
      const Am = xm.Object.getOwnPropertyDescriptor(mm, Hm);
      return xm.Object.defineProperty(mm, Hm, dm ? Um : {
        set(mm) {
          setTimeout((() => {
            Um.set.call(this, mm)
          }), 0), Am && Am.set && Am.set.call(this, mm)
        }
      }), () => AD(mm, Hm, Am || {}, !0)
    }

    function DD(mm) {
      var Hm, Um, dm, xm;
      const Am = mm.document;
      return {
        left: Am.scrollingElement ? Am.scrollingElement.scrollLeft : void 0 !== mm.pageXOffset ? mm.pageXOffset : Am.documentElement.scrollLeft || (null == Am ? void 0 : Am.body) && (null == (Hm = mD.parentElement(Am.body)) ? void 0 : Hm.scrollLeft) || (null == (Um = null == Am ? void 0 : Am.body) ? void 0 : Um.scrollLeft) || 0,
        top: Am.scrollingElement ? Am.scrollingElement.scrollTop : void 0 !== mm.pageYOffset ? mm.pageYOffset : (null == Am ? void 0 : Am.documentElement.scrollTop) || (null == Am ? void 0 : Am.body) && (null == (dm = mD.parentElement(Am.body)) ? void 0 : dm.scrollTop) || (null == (xm = null == Am ? void 0 : Am.body) ? void 0 : xm.scrollTop) || 0
      }
    }

    function BD() {
      return window.innerHeight || document.documentElement && document.documentElement.clientHeight || document.body && document.body.clientHeight
    }

    function PD() {
      return window.innerWidth || document.documentElement && document.documentElement.clientWidth || document.body && document.body.clientWidth
    }

    function LD(mm) {
      if (!mm) return null;
      return mm.nodeType === mm.ELEMENT_NODE ? mm : mD.parentElement(mm)
    }

    function FD(mm, Hm, Um, dm) {
      if (!mm) return !1;
      const xm = LD(mm);
      if (!xm) return !1;
      try {
        if ("string" === typeof Hm) {
          if (xm.classList.contains(Hm)) return !0;
          if (dm && null !== xm.closest("." + Hm)) return !0
        } else if (xH(xm, Hm, dm)) return !0
      } catch (Am) {}
      if (Um) {
        if (xm.matches(Um)) return !0;
        if (dm && null !== xm.closest(Um)) return !0
      }
      return !1
    }

    function hD(mm, Hm) {
      return -1 !== Hm.getId(mm)
    }

    function bD(mm, Hm, Um) {
      return !("TITLE" !== mm.tagName || !Um.headTitleMutations) || -2 === Hm.getId(mm)
    }

    function aD(mm, Hm) {
      if (Mm(mm)) return !1;
      const Um = Hm.getId(mm);
      if (!Hm.has(Um)) return !0;
      const dm = mD.parentNode(mm);
      return (!dm || dm.nodeType !== mm.DOCUMENT_NODE) && (!dm || aD(dm, Hm))
    }

    function kD(mm) {
      return Boolean(mm.changedTouches)
    }

    function RD() {
      let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
      "NodeList" in mm && !mm.NodeList.prototype.forEach && (mm.NodeList.prototype.forEach = Array.prototype.forEach), "DOMTokenList" in mm && !mm.DOMTokenList.prototype.forEach && (mm.DOMTokenList.prototype.forEach = Array.prototype.forEach)
    }

    function lD(mm) {
      const Hm = {},
        Um = (mm, Um) => {
          const dm = {
            value: mm,
            parent: Um,
            children: []
          };
          return Hm[mm.node.id] = dm, dm
        },
        dm = [];
      for (const xm of mm) {
        const {
          nextId: mm,
          parentId: Am
        } = xm;
        if (mm && mm in Hm) {
          const Am = Hm[mm];
          if (Am.parent) {
            const mm = Am.parent.children.indexOf(Am);
            Am.parent.children.splice(mm, 0, Um(xm, Am.parent))
          } else {
            const mm = dm.indexOf(Am);
            dm.splice(mm, 0, Um(xm, null))
          }
        } else if (Am in Hm) {
          const mm = Hm[Am];
          mm.children.push(Um(xm, mm))
        } else dm.push(Um(xm, null))
      }
      return dm
    }

    function ID(mm, Hm) {
      Hm(mm.value);
      for (let Um = mm.children.length - 1; Um >= 0; Um--) ID(mm.children[Um], Hm)
    }

    function ND(mm, Hm) {
      return Boolean("IFRAME" === mm.nodeName && Hm.getMeta(mm))
    }

    function sD(mm, Hm) {
      return Boolean("LINK" === mm.nodeName && mm.nodeType === mm.ELEMENT_NODE && mm.getAttribute && "stylesheet" === mm.getAttribute("rel") && Hm.getMeta(mm))
    }

    function pD(mm, Hm) {
      var Um, dm;
      const xm = null == (dm = null == (Um = mm.ownerDocument) ? void 0 : Um.defaultView) ? void 0 : dm.frameElement;
      if (!xm || xm === Hm) return {
        x: 0,
        y: 0,
        relativeScale: 1,
        absoluteScale: 1
      };
      const Am = xm.getBoundingClientRect(),
        Dm = pD(xm, Hm),
        Bm = Am.height / xm.clientHeight;
      return {
        x: Am.x * Dm.relativeScale + Dm.x,
        y: Am.y * Dm.relativeScale + Dm.y,
        relativeScale: Bm,
        absoluteScale: Dm.absoluteScale * Bm
      }
    }

    function MD(mm) {
      return !!mm && (mm instanceof dA && "shadowRoot" in mm ? Boolean(mm.shadowRoot) : Boolean(mD.shadowRoot(mm)))
    }

    function KD(mm, Hm) {
      const Um = null == mm ? void 0 : mm[Hm[0]];
      return Um ? 1 === Hm.length ? Um : KD(Um.cssRules, Hm.slice(1)) : null
    }

    function QD(mm) {
      const Hm = [...mm],
        Um = Hm.pop();
      return {
        positions: Hm,
        index: Um
      }
    }

    function qD(mm) {
      const Hm = new Set,
        Um = [];
      for (let dm = mm.length; dm--;) {
        const xm = mm[dm];
        Hm.has(xm.id) || (Um.push(xm), Hm.add(xm.id))
      }
      return Um
    }
    "undefined" !== typeof window && window.Proxy && window.Reflect && (dD = new Proxy(dD, {
      get: (mm, Hm, Um) => ("map" === Hm && console.error(UD), Reflect.get(mm, Hm, Um))
    }));
    class cD {
      constructor() {
        Am(this, "id", 1), Am(this, "styleIDMap", new WeakMap), Am(this, "idStyleMap", new Map)
      }
      getId(mm) {
        return this.styleIDMap.get(mm) ?? -1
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
    }

    function vD(mm) {
      var Hm;
      let Um = null;
      return "getRootNode" in mm && (null == (Hm = mD.getRootNode(mm)) ? void 0 : Hm.nodeType) === Node.DOCUMENT_FRAGMENT_NODE && mD.host(mD.getRootNode(mm)) && (Um = mD.host(mD.getRootNode(mm))), Um
    }

    function XD(mm) {
      let Hm, Um = mm;
      for (; Hm = vD(Um);) Um = Hm;
      return Um
    }

    function tD(mm) {
      const Hm = mD.ownerDocument(mm);
      if (!Hm) return !1;
      const Um = XD(mm);
      return mD.contains(Hm, Um)
    }

    function jD(mm) {
      const Hm = mD.ownerDocument(mm);
      return !!Hm && (mD.contains(Hm, mm) || tD(mm))
    }
    Symbol.toStringTag;
    var ZD = (mm => (mm[mm.DomContentLoaded = 0] = "DomContentLoaded", mm[mm.Load = 1] = "Load", mm[mm.FullSnapshot = 2] = "FullSnapshot", mm[mm.IncrementalSnapshot = 3] = "IncrementalSnapshot", mm[mm.Meta = 4] = "Meta", mm[mm.Custom = 5] = "Custom", mm[mm.Plugin = 6] = "Plugin", mm[mm.Asset = 7] = "Asset", mm))(ZD || {}),
      CD = (mm => (mm[mm.Mutation = 0] = "Mutation", mm[mm.MouseMove = 1] = "MouseMove", mm[mm.MouseInteraction = 2] = "MouseInteraction", mm[mm.Scroll = 3] = "Scroll", mm[mm.ViewportResize = 4] = "ViewportResize", mm[mm.Input = 5] = "Input", mm[mm.TouchMove = 6] = "TouchMove", mm[mm.MediaInteraction = 7] = "MediaInteraction", mm[mm.StyleSheetRule = 8] = "StyleSheetRule", mm[mm.CanvasMutation = 9] = "CanvasMutation", mm[mm.Font = 10] = "Font", mm[mm.Log = 11] = "Log", mm[mm.Drag = 12] = "Drag", mm[mm.StyleDeclaration = 13] = "StyleDeclaration", mm[mm.Selection = 14] = "Selection", mm[mm.AdoptedStyleSheet = 15] = "AdoptedStyleSheet", mm[mm.CustomElement = 16] = "CustomElement", mm))(CD || {}),
      nD = (mm => (mm[mm.MouseUp = 0] = "MouseUp", mm[mm.MouseDown = 1] = "MouseDown", mm[mm.Click = 2] = "Click", mm[mm.ContextMenu = 3] = "ContextMenu", mm[mm.DblClick = 4] = "DblClick", mm[mm.Focus = 5] = "Focus", mm[mm.Blur = 6] = "Blur", mm[mm.TouchStart = 7] = "TouchStart", mm[mm.TouchMove_Departed = 8] = "TouchMove_Departed", mm[mm.TouchEnd = 9] = "TouchEnd", mm[mm.TouchCancel = 10] = "TouchCancel", mm))(nD || {}),
      oD = (mm => (mm[mm.Mouse = 0] = "Mouse", mm[mm.Pen = 1] = "Pen", mm[mm.Touch = 2] = "Touch", mm))(oD || {}),
      zD = (mm => (mm[mm["2D"] = 0] = "2D", mm[mm.WebGL = 1] = "WebGL", mm[mm.WebGL2 = 2] = "WebGL2", mm))(zD || {}),
      JD = (mm => (mm[mm.Play = 0] = "Play", mm[mm.Pause = 1] = "Pause", mm[mm.Seeked = 2] = "Seeked", mm[mm.VolumeChange = 3] = "VolumeChange", mm[mm.RateChange = 4] = "RateChange", mm))(JD || {}),
      uD = (mm => (mm.Start = "start", mm.Pause = "pause", mm.Resume = "resume", mm.Resize = "resize", mm.Finish = "finish", mm.FullsnapshotRebuilded = "fullsnapshot-rebuilded", mm.LoadStylesheetStart = "load-stylesheet-start", mm.LoadStylesheetEnd = "load-stylesheet-end", mm.SkipStart = "skip-start", mm.SkipEnd = "skip-end", mm.MouseInteraction = "mouse-interaction", mm.EventCast = "event-cast", mm.CustomEvent = "custom-event", mm.Flush = "flush", mm.StateChange = "state-change", mm.PlayBack = "play-back", mm.Destroy = "destroy", mm))(uD || {}),
      TD = (mm => (mm[mm.Document = 0] = "Document", mm[mm.DocumentType = 1] = "DocumentType", mm[mm.Element = 2] = "Element", mm[mm.Text = 3] = "Text", mm[mm.CDATA = 4] = "CDATA", mm[mm.Comment = 5] = "Comment", mm))(TD || {});
    const eD = (mm, Hm) => `${mm}@${Hm}`;
    class SD {
      constructor() {
        Am(this, "frozen", !1), Am(this, "locked", !1), Am(this, "texts", []), Am(this, "attributes", []), Am(this, "attributeMap", new WeakMap), Am(this, "removes", []), Am(this, "mapRemoves", []), Am(this, "movedMap", {}), Am(this, "addedSet", new Set), Am(this, "movedSet", new Set), Am(this, "droppedSet", new Set), Am(this, "removesSubTreeCache", new Set), Am(this, "mutationCb"), Am(this, "blockClass"), Am(this, "blockSelector"), Am(this, "maskTextClass"), Am(this, "maskTextSelector"), Am(this, "inlineStylesheet"), Am(this, "maskInputOptions"), Am(this, "maskTextFn"), Am(this, "maskInputFn"), Am(this, "keepIframeSrcFn"), Am(this, "recordCanvas"), Am(this, "inlineImages"), Am(this, "slimDOMOptions"), Am(this, "dataURLOptions"), Am(this, "doc"), Am(this, "mirror"), Am(this, "iframeManager"), Am(this, "stylesheetManager"), Am(this, "shadowDomManager"), Am(this, "canvasManager"), Am(this, "processedNodeManager"), Am(this, "unattachedDoc"), Am(this, "processMutations", (mm => {
          mm.forEach(this.processMutation), this.emit()
        })), Am(this, "emit", (() => {
          if (this.frozen || this.locked) return;
          const mm = [],
            Hm = new Set;
          for (; this.mapRemoves.length;) this.mirror.removeNodeFromMap(this.mapRemoves.shift());
          for (const hm of this.movedSet) {
            const mm = mD.parentNode(hm);
            this.removesSubTreeCache.has(mm) && !this.movedSet.has(mm) || this.addedSet.add(hm)
          }
          let Um = null,
            dm = null,
            xm = -1,
            Am = null,
            Dm = !1;
          const Bm = new Set,
            Pm = this.addedSet.values();
          let Lm = Pm.next();
          for (; this.addedSet.size;) {
            if (null !== Um && this.addedSet.has(mD.previousSibling(Um))) Am = Um, Um = mD.previousSibling(Um);
            else {
              for (this.addedSet.has(Lm.value) || (Lm = Pm.next()), Um = Lm.value; dm = mD.parentNode(Um), this.addedSet.has(dm);) Um = dm;
              if (Bm.has(dm)) dm = null;
              else if (dm) {
                if (jD(dm) ? (Dm = gD(this.droppedSet, dm) || this.removesSubTreeCache.has(dm), Dm && gD(this.movedSet, Um) && (Dm = !1)) : Dm = !0, this.addedSet.has(mD.lastChild(dm))) Um = mD.lastChild(dm), Am = null;
                else
                  for (; Am = mD.nextSibling(Um), this.addedSet.has(Am);) Um = Am;
                if (xm = Mm(dm) ? this.mirror.getId(vD(Um)) : this.mirror.getId(dm), -1 === xm && dm.nodeType === Node.DOCUMENT_FRAGMENT_NODE) {
                  const mm = mD.host(dm);
                  xm = this.mirror.getId(mm)
                }
              }
            }
            if (this.addedSet.delete(Um), !dm || -1 === xm) {
              Bm.add(Um);
              continue
            }
            if (Dm) {
              this.droppedSet.add(Um);
              continue
            }
            let Fm = !1;
            if (Um.nodeType === Node.TEXT_NODE) {
              const mm = dm.tagName;
              if ("TEXTAREA" === mm) continue;
              "STYLE" === mm && Hm.has(xm) && (Fm = !0)
            }
            let hm = Am ? this.mirror.getId(Am) : null;
            for (; - 2 === hm;) Am = Am && mD.nextSibling(Am), hm = Am && this.mirror.getId(Am);
            if (-1 === hm) {
              console.warn("Couldn't record new node. Couldn't find mirror id for nextSibling:", Am), Um = null;
              continue
            }
            const bm = LH(Um, {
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
                ND(mm, this.mirror) && this.iframeManager.addIframe(mm), sD(mm, this.mirror) && this.stylesheetManager.trackLinkElement(mm), MD(Um) && this.shadowDomManager.addShadowRoot(mD.shadowRoot(Um), this.doc)
              },
              onIframeLoad: (mm, Hm) => {
                this.iframeManager.attachIframe(mm, Hm), this.shadowDomManager.observeAttachShadow(mm)
              },
              onStylesheetLoad: (mm, Hm) => {
                this.stylesheetManager.attachLinkElement(mm, Hm)
              },
              cssCaptured: Fm
            });
            bm && (mm.push({
              parentId: xm,
              nextId: hm,
              node: bm
            }), Hm.add(bm.id))
          }
          const Fm = {
            texts: this.texts.map((mm => {
              const Hm = mm.node,
                Um = mD.parentNode(Hm);
              return Um && "TEXTAREA" === Um.tagName && this.genTextAreaValueMutation(Um), {
                id: this.mirror.getId(Hm),
                value: mm.value
              }
            })).filter((mm => !Hm.has(mm.id))).filter((mm => this.mirror.has(mm.id))),
            attributes: this.attributes.map((mm => {
              const {
                attributes: Hm
              } = mm;
              if ("string" === typeof Hm.style) {
                const Um = JSON.stringify(mm.styleDiff),
                  dm = JSON.stringify(mm._unchangedStyles);
                Um.length < Hm.style.length && (Um + dm).split("var(").length === Hm.style.split("var(").length && (Hm.style = mm.styleDiff)
              }
              return {
                id: this.mirror.getId(mm.node),
                attributes: Hm
              }
            })).filter((mm => !Hm.has(mm.id))).filter((mm => this.mirror.has(mm.id))),
            removes: this.removes,
            adds: mm
          };
          (Fm.texts.length || Fm.attributes.length || Fm.removes.length || Fm.adds.length) && (this.texts = [], this.attributes = [], this.attributeMap = new WeakMap, this.removes = [], this.addedSet = new Set, this.movedSet = new Set, this.droppedSet = new Set, this.removesSubTreeCache = new Set, this.movedMap = {}, this.mutationCb(Fm))
        })), Am(this, "genTextAreaValueMutation", (mm => {
          let Hm = this.attributeMap.get(mm);
          Hm || (Hm = {
            node: mm,
            attributes: {},
            styleDiff: {},
            _unchangedStyles: {}
          }, this.attributes.push(Hm), this.attributeMap.set(mm, Hm));
          const Um = Array.from(mD.childNodes(mm), (mm => mD.textContent(mm) || "")).join("");
          Hm.attributes.value = tm({
            element: mm,
            maskInputOptions: this.maskInputOptions,
            tagName: mm.tagName,
            type: Cm(mm),
            value: Um,
            maskInputFn: this.maskInputFn
          })
        })), Am(this, "processMutation", (mm => {
          if (!bD(mm.target, this.mirror, this.slimDOMOptions)) switch (mm.type) {
            case "characterData": {
              const Hm = mD.textContent(mm.target);
              FD(mm.target, this.blockClass, this.blockSelector, !1) || Hm === mm.oldValue || this.texts.push({
                value: AH(mm.target, this.maskTextClass, this.maskTextSelector, !0) && Hm ? this.maskTextFn ? this.maskTextFn(Hm, LD(mm.target)) : Hm.replace(/[\S]/g, "*") : Hm,
                node: mm.target
              });
              break
            }
            case "attributes": {
              const Um = mm.target,
                dm = jm(Um.tagName);
              let xm = mm.attributeName,
                Am = mm.target.getAttribute(xm);
              if ("value" === xm) {
                const mm = Cm(Um);
                Am = tm({
                  element: Um,
                  maskInputOptions: this.maskInputOptions,
                  tagName: Um.tagName,
                  type: mm,
                  value: Am,
                  maskInputFn: this.maskInputFn
                })
              }
              if (FD(mm.target, this.blockClass, this.blockSelector, !1) || Am === mm.oldValue) return;
              let Dm = this.attributeMap.get(mm.target);
              if ("iframe" === dm && "src" === xm && !this.keepIframeSrcFn(Am)) {
                if (Um.contentDocument) return;
                xm = "rr_src"
              }
              if (Dm || (Dm = {
                  node: mm.target,
                  attributes: {},
                  styleDiff: {},
                  _unchangedStyles: {}
                }, this.attributes.push(Dm), this.attributeMap.set(mm.target, Dm)), "type" === xm && "input" === dm && "password" === (mm.oldValue || "").toLowerCase() && Um.setAttribute("data-rr-is-password", "true"), !dH(dm, xm))
                if (Dm.attributes[xm] = UH(this.doc, dm, jm(xm), Am), "style" === xm) {
                  if (!this.unattachedDoc) try {
                    this.unattachedDoc = document.implementation.createHTMLDocument()
                  } catch (Hm) {
                    this.unattachedDoc = this.doc
                  }
                  const dm = this.unattachedDoc.createElement("span");
                  mm.oldValue && dm.setAttribute("style", mm.oldValue);
                  for (const mm of Array.from(Um.style)) {
                    const Hm = Um.style.getPropertyValue(mm),
                      xm = Um.style.getPropertyPriority(mm);
                    Hm !== dm.style.getPropertyValue(mm) || xm !== dm.style.getPropertyPriority(mm) ? Dm.styleDiff[mm] = "" === xm ? Hm : [Hm, xm] : Dm._unchangedStyles[mm] = [Hm, xm]
                  }
                  for (const mm of Array.from(dm.style)) "" === Um.style.getPropertyValue(mm) && (Dm.styleDiff[mm] = !1)
                } else "open" === xm && "DIALOG" === Um.tagName && (Um.matches("dialog:modal") ? Dm.attributes.rr_open_mode = "modal" : Dm.attributes.rr_open_mode = "non-modal");
              break
            }
            case "childList":
              if (FD(mm.target, this.blockClass, this.blockSelector, !0)) return;
              if ("TEXTAREA" === mm.target.tagName) return void this.genTextAreaValueMutation(mm.target);
              mm.addedNodes.forEach((Hm => this.genAdds(Hm, mm.target))), mm.removedNodes.forEach((Hm => {
                const Um = this.mirror.getId(Hm),
                  dm = Mm(mm.target) ? this.mirror.getId(mD.host(mm.target)) : this.mirror.getId(mm.target);
                FD(mm.target, this.blockClass, this.blockSelector, !1) || bD(Hm, this.mirror, this.slimDOMOptions) || !hD(Hm, this.mirror) || (this.addedSet.has(Hm) ? (rD(this.addedSet, Hm), this.droppedSet.add(Hm)) : this.addedSet.has(mm.target) && -1 === Um || aD(mm.target, this.mirror) || (this.movedSet.has(Hm) && this.movedMap[eD(Um, dm)] ? rD(this.movedSet, Hm) : (this.removes.push({
                  parentId: dm,
                  id: Um,
                  isShadow: !(!Mm(mm.target) || !Km(mm.target)) || void 0
                }), function(mm, Hm) {
                  const Um = [mm];
                  for (; Um.length;) {
                    const mm = Um.pop();
                    Hm.has(mm) || (Hm.add(mm), mD.childNodes(mm).forEach((mm => Um.push(mm))))
                  }
                }(Hm, this.removesSubTreeCache))), this.mapRemoves.push(Hm))
              }))
          }
        })), Am(this, "genAdds", ((mm, Hm) => {
          if (!this.processedNodeManager.inOtherBuffer(mm, this) && !this.addedSet.has(mm) && !this.movedSet.has(mm)) {
            if (this.mirror.hasNode(mm)) {
              if (bD(mm, this.mirror, this.slimDOMOptions)) return;
              this.movedSet.add(mm);
              let Um = null;
              Hm && this.mirror.hasNode(Hm) && (Um = this.mirror.getId(Hm)), Um && -1 !== Um && (this.movedMap[eD(this.mirror.getId(mm), Um)] = !0)
            } else this.addedSet.add(mm), this.droppedSet.delete(mm);
            FD(mm, this.blockClass, this.blockSelector, !1) || (mD.childNodes(mm).forEach((mm => this.genAdds(mm))), MD(mm) && mD.childNodes(mD.shadowRoot(mm)).forEach((Hm => {
              this.processedNodeManager.add(Hm, this), this.genAdds(Hm, mm)
            })))
          }
        }))
      }
      init(mm) {
        ["mutationCb", "blockClass", "blockSelector", "maskTextClass", "maskTextSelector", "inlineStylesheet", "maskInputOptions", "maskTextFn", "maskInputFn", "keepIframeSrcFn", "recordCanvas", "inlineImages", "slimDOMOptions", "dataURLOptions", "doc", "mirror", "iframeManager", "stylesheetManager", "shadowDomManager", "canvasManager", "processedNodeManager"].forEach((Hm => {
          this[Hm] = mm[Hm]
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

    function rD(mm, Hm) {
      mm.delete(Hm), mD.childNodes(Hm).forEach((Hm => rD(mm, Hm)))
    }

    function gD(mm, Hm) {
      return 0 !== mm.size && yD(mm, Hm)
    }

    function yD(mm, Hm) {
      if (mm.has(Hm)) return !0;
      const Um = mD.parentNode(Hm);
      return !!Um && yD(mm, Um)
    }
    let ED;
    const VD = mm => {
        if (!ED) return mm;
        return function() {
          try {
            return mm(...arguments)
          } catch (Hm) {
            if (ED && !0 === ED(Hm)) return;
            throw Hm
          }
        }
      },
      WD = [];

    function OD(mm) {
      try {
        if ("composedPath" in mm) {
          const Hm = mm.composedPath();
          if (Hm.length) return Hm[0]
        } else if ("path" in mm && mm.path.length) return mm.path[0]
      } catch {}
      return mm && mm.target
    }

    function fD(mm, Hm) {
      const Um = new SD;
      WD.push(Um), Um.init(mm);
      const [dm, xm] = wA(), Am = new dm(VD(Um.processMutations.bind(Um)));
      return Am.observe(Hm, {
        attributes: !0,
        attributeOldValue: !0,
        characterData: !0,
        characterDataOldValue: !0,
        childList: !0,
        subtree: !0
      }), [Am, xm]
    }

    function GD(mm) {
      let {
        mouseInteractionCb: Hm,
        doc: Um,
        mirror: dm,
        blockClass: xm,
        blockSelector: Am,
        sampling: Dm
      } = mm;
      if (!1 === Dm.mouseInteraction) return () => {};
      const Bm = !0 === Dm.mouseInteraction || void 0 === Dm.mouseInteraction ? {} : Dm.mouseInteraction,
        Pm = [];
      let Lm = null;
      return Object.keys(nD).filter((mm => Number.isNaN(Number(mm)) && !mm.endsWith("_Departed") && !1 !== Bm[mm])).forEach((mm => {
        let Dm = jm(mm);
        const Bm = (mm => Um => {
          const Dm = OD(Um);
          if (FD(Dm, xm, Am, !0)) return;
          let Bm = null,
            Pm = mm;
          if ("pointerType" in Um) {
            switch (Um.pointerType) {
              case "mouse":
                Bm = oD.Mouse;
                break;
              case "touch":
                Bm = oD.Touch;
                break;
              case "pen":
                Bm = oD.Pen
            }
            Bm === oD.Touch ? nD[mm] === nD.MouseDown ? Pm = "TouchStart" : nD[mm] === nD.MouseUp && (Pm = "TouchEnd") : oD.Pen
          } else kD(Um) && (Bm = oD.Touch);
          null !== Bm ? (Lm = Bm, (Pm.startsWith("Touch") && Bm === oD.Touch || Pm.startsWith("Mouse") && Bm === oD.Mouse) && (Bm = null)) : nD[mm] === nD.Click && (Bm = Lm, Lm = null);
          const Fm = kD(Um) ? Um.changedTouches[0] : Um;
          if (!Fm) return;
          const hm = dm.getId(Dm),
            {
              clientX: bm,
              clientY: am
            } = Fm;
          VD(Hm)({
            type: nD[Pm],
            id: hm,
            x: bm,
            y: am,
            ...null !== Bm && {
              pointerType: Bm
            }
          })
        })(mm);
        if (window.PointerEvent) switch (nD[mm]) {
          case nD.MouseDown:
          case nD.MouseUp:
            Dm = Dm.replace("mouse", "pointer");
            break;
          case nD.TouchStart:
          case nD.TouchEnd:
            return
        }
        Pm.push(HD(Dm, Bm, Um))
      })), VD((() => {
        Pm.forEach((mm => mm()))
      }))
    }

    function wD(mm) {
      let {
        scrollCb: Hm,
        doc: Um,
        mirror: dm,
        blockClass: xm,
        blockSelector: Am,
        sampling: Dm
      } = mm;
      const Bm = VD(xD(VD((mm => {
        const Dm = OD(mm);
        if (!Dm || FD(Dm, xm, Am, !0)) return;
        const Bm = dm.getId(Dm);
        if (Dm === Um && Um.defaultView) {
          const mm = DD(Um.defaultView);
          Hm({
            id: Bm,
            x: mm.left,
            y: mm.top
          })
        } else Hm({
          id: Bm,
          x: Dm.scrollLeft,
          y: Dm.scrollTop
        })
      })), Dm.scroll || 100));
      return HD("scroll", Bm, Um)
    }
    const YD = ["INPUT", "TEXTAREA", "SELECT"],
      iD = new WeakMap;

    function mB(mm) {
      return function mm(Hm, Um) {
        if (xB("CSSGroupingRule") && Hm.parentRule instanceof CSSGroupingRule || xB("CSSMediaRule") && Hm.parentRule instanceof CSSMediaRule || xB("CSSSupportsRule") && Hm.parentRule instanceof CSSSupportsRule || xB("CSSConditionRule") && Hm.parentRule instanceof CSSConditionRule) {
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

    function HB(mm, Hm, Um) {
      let dm, xm;
      return mm ? (mm.ownerNode ? dm = Hm.getId(mm.ownerNode) : xm = Um.getId(mm), {
        styleId: xm,
        id: dm
      }) : {}
    }

    function UB(mm, Hm) {
      let {
        mirror: Um,
        stylesheetManager: dm
      } = mm;
      var xm, Am, Dm;
      let Bm = null;
      Bm = "#document" === Hm.nodeName ? Um.getId(Hm) : Um.getId(mD.host(Hm));
      const Pm = "#document" === Hm.nodeName ? null == (xm = Hm.defaultView) ? void 0 : xm.Document : null == (Dm = null == (Am = Hm.ownerDocument) ? void 0 : Am.defaultView) ? void 0 : Dm.ShadowRoot,
        Lm = (null == Pm ? void 0 : Pm.prototype) ? Object.getOwnPropertyDescriptor(null == Pm ? void 0 : Pm.prototype, "adoptedStyleSheets") : void 0;
      return null !== Bm && -1 !== Bm && Pm && Lm ? (Object.defineProperty(Hm, "adoptedStyleSheets", {
        configurable: Lm.configurable,
        enumerable: Lm.enumerable,
        get() {
          var mm;
          return null == (mm = Lm.get) ? void 0 : mm.call(this)
        },
        set(mm) {
          var Hm;
          const Um = null == (Hm = Lm.set) ? void 0 : Hm.call(this, mm);
          if (null !== Bm && -1 !== Bm) try {
            dm.adoptStyleSheets(mm, Bm)
          } catch (xm) {}
          return Um
        }
      }), VD((() => {
        Object.defineProperty(Hm, "adoptedStyleSheets", {
          configurable: Lm.configurable,
          enumerable: Lm.enumerable,
          get: Lm.get,
          set: Lm.set
        })
      }))) : () => {}
    }

    function dB(mm) {
      let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const Um = mm.doc.defaultView;
      if (!Um) return () => {};
      let dm;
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
      let xm = () => {};
      mm.recordDOM && ([dm, xm] = fD(mm, mm.doc));
      const Am = function(mm) {
          let {
            mousemoveCb: Hm,
            sampling: Um,
            doc: dm,
            mirror: xm
          } = mm;
          if (!1 === Um.mousemove) return () => {};
          const Am = "number" === typeof Um.mousemove ? Um.mousemove : 50,
            Dm = "number" === typeof Um.mousemoveCallback ? Um.mousemoveCallback : 500;
          let Bm, Pm = [];
          const Lm = xD(VD((mm => {
              const Um = Date.now() - Bm;
              Hm(Pm.map((mm => (mm.timeOffset -= Um, mm))), mm), Pm = [], Bm = null
            })), Dm),
            Fm = VD(xD(VD((mm => {
              const Hm = OD(mm),
                {
                  clientX: Um,
                  clientY: dm
                } = kD(mm) ? mm.changedTouches[0] : mm;
              Bm || (Bm = YA()), Pm.push({
                x: Um,
                y: dm,
                id: xm.getId(Hm),
                timeOffset: YA() - Bm
              }), Lm("undefined" !== typeof DragEvent && mm instanceof DragEvent ? CD.Drag : mm instanceof MouseEvent ? CD.MouseMove : CD.TouchMove)
            })), Am, {
              trailing: !1
            })),
            hm = [HD("mousemove", Fm, dm), HD("touchmove", Fm, dm), HD("drag", Fm, dm)];
          return VD((() => {
            hm.forEach((mm => mm()))
          }))
        }(mm),
        Dm = GD(mm),
        Bm = wD(mm),
        Pm = function(mm, Hm) {
          let {
            viewportResizeCb: Um
          } = mm, {
            win: dm
          } = Hm, xm = -1, Am = -1;
          return HD("resize", VD(xD(VD((() => {
            const mm = BD(),
              Hm = PD();
            xm === mm && Am === Hm || (Um({
              width: Number(Hm),
              height: Number(mm)
            }), xm = mm, Am = Hm)
          })), 200)), dm)
        }(mm, {
          win: Um
        }),
        Lm = function(mm) {
          let {
            inputCb: Hm,
            doc: Um,
            mirror: dm,
            blockClass: xm,
            blockSelector: Am,
            ignoreClass: Dm,
            ignoreSelector: Bm,
            maskInputOptions: Pm,
            maskInputFn: Lm,
            sampling: Fm,
            userTriggeredOnInput: hm
          } = mm;

          function bm(mm) {
            let Hm = OD(mm);
            const dm = mm.isTrusted,
              Fm = Hm && Hm.tagName;
            if (Hm && "OPTION" === Fm && (Hm = mD.parentElement(Hm)), !Hm || !Fm || YD.indexOf(Fm) < 0 || FD(Hm, xm, Am, !0)) return;
            if (Hm.classList.contains(Dm) || Bm && Hm.matches(Bm)) return;
            let bm = Hm.value,
              km = !1;
            const Rm = Cm(Hm) || "";
            "radio" === Rm || "checkbox" === Rm ? km = Hm.checked : (Pm[Fm.toLowerCase()] || Pm[Rm]) && (bm = tm({
              element: Hm,
              maskInputOptions: Pm,
              tagName: Fm,
              type: Rm,
              value: bm,
              maskInputFn: Lm
            })), am(Hm, hm ? {
              text: bm,
              isChecked: km,
              userTriggered: dm
            } : {
              text: bm,
              isChecked: km
            });
            const lm = Hm.name;
            "radio" === Rm && lm && km && Um.querySelectorAll(`input[type="radio"][name="${lm}"]`).forEach((mm => {
              if (mm !== Hm) {
                const Hm = mm.value;
                am(mm, hm ? {
                  text: Hm,
                  isChecked: !km,
                  userTriggered: !1
                } : {
                  text: Hm,
                  isChecked: !km
                })
              }
            }))
          }

          function am(mm, Um) {
            const xm = iD.get(mm);
            if (!xm || xm.text !== Um.text || xm.isChecked !== Um.isChecked) {
              iD.set(mm, Um);
              const xm = dm.getId(mm);
              VD(Hm)({
                ...Um,
                id: xm
              })
            }
          }
          const km = ("last" === Fm.input ? ["change"] : ["input", "change"]).map((mm => HD(mm, VD(bm), Um))),
            Rm = Um.defaultView;
          if (!Rm) return () => {
            km.forEach((mm => mm()))
          };
          const lm = Rm.Object.getOwnPropertyDescriptor(Rm.HTMLInputElement.prototype, "value"),
            Im = [
              [Rm.HTMLInputElement.prototype, "value"],
              [Rm.HTMLInputElement.prototype, "checked"],
              [Rm.HTMLSelectElement.prototype, "value"],
              [Rm.HTMLTextAreaElement.prototype, "value"],
              [Rm.HTMLSelectElement.prototype, "selectedIndex"],
              [Rm.HTMLOptionElement.prototype, "selected"]
            ];
          return lm && lm.set && km.push(...Im.map((mm => AD(mm[0], mm[1], {
            set() {
              VD(bm)({
                target: this,
                isTrusted: !1
              })
            }
          }, !1, Rm)))), VD((() => {
            km.forEach((mm => mm()))
          }))
        }(mm),
        Fm = function(mm) {
          let {
            mediaInteractionCb: Hm,
            blockClass: Um,
            blockSelector: dm,
            mirror: xm,
            sampling: Am,
            doc: Dm
          } = mm;
          const Bm = VD((mm => xD(VD((Am => {
              const Dm = OD(Am);
              if (!Dm || FD(Dm, Um, dm, !0)) return;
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
            Pm = [HD("play", Bm(JD.Play), Dm), HD("pause", Bm(JD.Pause), Dm), HD("seeked", Bm(JD.Seeked), Dm), HD("volumechange", Bm(JD.VolumeChange), Dm), HD("ratechange", Bm(JD.RateChange), Dm)];
          return VD((() => {
            Pm.forEach((mm => mm()))
          }))
        }(mm);
      let hm = () => {},
        bm = () => {},
        am = () => {},
        km = () => {};
      mm.recordDOM && (hm = function(mm, Hm) {
        let {
          styleSheetRuleCb: Um,
          mirror: dm,
          stylesheetManager: xm
        } = mm, {
          win: Am
        } = Hm;
        if (!Am.CSSStyleSheet || !Am.CSSStyleSheet.prototype) return () => {};
        const Dm = Am.CSSStyleSheet.prototype.insertRule;
        Am.CSSStyleSheet.prototype.insertRule = new Proxy(Dm, {
          apply: VD(((mm, Hm, Am) => {
            const [Dm, Bm] = Am, {
              id: Pm,
              styleId: Lm
            } = HB(Hm, dm, xm.styleMirror);
            return (Pm && -1 !== Pm || Lm && -1 !== Lm) && Um({
              id: Pm,
              styleId: Lm,
              adds: [{
                rule: Dm,
                index: Bm
              }]
            }), mm.apply(Hm, Am)
          }))
        }), Am.CSSStyleSheet.prototype.addRule = function(mm, Hm) {
          let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.cssRules.length;
          const dm = `${mm} { ${Hm} }`;
          return Am.CSSStyleSheet.prototype.insertRule.apply(this, [dm, Um])
        };
        const Bm = Am.CSSStyleSheet.prototype.deleteRule;
        let Pm, Lm;
        Am.CSSStyleSheet.prototype.deleteRule = new Proxy(Bm, {
          apply: VD(((mm, Hm, Am) => {
            const [Dm] = Am, {
              id: Bm,
              styleId: Pm
            } = HB(Hm, dm, xm.styleMirror);
            return (Bm && -1 !== Bm || Pm && -1 !== Pm) && Um({
              id: Bm,
              styleId: Pm,
              removes: [{
                index: Dm
              }]
            }), mm.apply(Hm, Am)
          }))
        }), Am.CSSStyleSheet.prototype.removeRule = function(mm) {
          return Am.CSSStyleSheet.prototype.deleteRule.apply(this, [mm])
        }, Am.CSSStyleSheet.prototype.replace && (Pm = Am.CSSStyleSheet.prototype.replace, Am.CSSStyleSheet.prototype.replace = new Proxy(Pm, {
          apply: VD(((mm, Hm, Am) => {
            const [Dm] = Am, {
              id: Bm,
              styleId: Pm
            } = HB(Hm, dm, xm.styleMirror);
            return (Bm && -1 !== Bm || Pm && -1 !== Pm) && Um({
              id: Bm,
              styleId: Pm,
              replace: Dm
            }), mm.apply(Hm, Am)
          }))
        })), Am.CSSStyleSheet.prototype.replaceSync && (Lm = Am.CSSStyleSheet.prototype.replaceSync, Am.CSSStyleSheet.prototype.replaceSync = new Proxy(Lm, {
          apply: VD(((mm, Hm, Am) => {
            const [Dm] = Am, {
              id: Bm,
              styleId: Pm
            } = HB(Hm, dm, xm.styleMirror);
            return (Bm && -1 !== Bm || Pm && -1 !== Pm) && Um({
              id: Bm,
              styleId: Pm,
              replaceSync: Dm
            }), mm.apply(Hm, Am)
          }))
        }));
        const Fm = {};
        AB("CSSGroupingRule") ? Fm.CSSGroupingRule = Am.CSSGroupingRule : (AB("CSSMediaRule") && (Fm.CSSMediaRule = Am.CSSMediaRule), AB("CSSConditionRule") && (Fm.CSSConditionRule = Am.CSSConditionRule), AB("CSSSupportsRule") && (Fm.CSSSupportsRule = Am.CSSSupportsRule));
        const hm = {};
        return Object.entries(Fm).forEach((mm => {
          let [Hm, Am] = mm;
          hm[Hm] = {
            insertRule: Am.prototype.insertRule,
            deleteRule: Am.prototype.deleteRule
          }, Am.prototype.insertRule = new Proxy(hm[Hm].insertRule, {
            apply: VD(((mm, Hm, Am) => {
              const [Dm, Bm] = Am, {
                id: Pm,
                styleId: Lm
              } = HB(Hm.parentStyleSheet, dm, xm.styleMirror);
              return (Pm && -1 !== Pm || Lm && -1 !== Lm) && Um({
                id: Pm,
                styleId: Lm,
                adds: [{
                  rule: Dm,
                  index: [...mB(Hm), Bm || 0]
                }]
              }), mm.apply(Hm, Am)
            }))
          }), Am.prototype.deleteRule = new Proxy(hm[Hm].deleteRule, {
            apply: VD(((mm, Hm, Am) => {
              const [Dm] = Am, {
                id: Bm,
                styleId: Pm
              } = HB(Hm.parentStyleSheet, dm, xm.styleMirror);
              return (Bm && -1 !== Bm || Pm && -1 !== Pm) && Um({
                id: Bm,
                styleId: Pm,
                removes: [{
                  index: [...mB(Hm), Dm]
                }]
              }), mm.apply(Hm, Am)
            }))
          })
        })), VD((() => {
          Am.CSSStyleSheet.prototype.insertRule = Dm, Am.CSSStyleSheet.prototype.deleteRule = Bm, Pm && (Am.CSSStyleSheet.prototype.replace = Pm), Lm && (Am.CSSStyleSheet.prototype.replaceSync = Lm), Object.entries(Fm).forEach((mm => {
            let [Hm, Um] = mm;
            Um.prototype.insertRule = hm[Hm].insertRule, Um.prototype.deleteRule = hm[Hm].deleteRule
          }))
        }))
      }(mm, {
        win: Um
      }), bm = UB(mm, mm.doc), am = function(mm, Hm) {
        let {
          styleDeclarationCb: Um,
          mirror: dm,
          ignoreCSSAttributes: xm,
          stylesheetManager: Am
        } = mm, {
          win: Dm
        } = Hm;
        const Bm = Dm.CSSStyleDeclaration.prototype.setProperty;
        Dm.CSSStyleDeclaration.prototype.setProperty = new Proxy(Bm, {
          apply: VD(((mm, Hm, Dm) => {
            var Pm;
            const [Lm, Fm, hm] = Dm;
            if (xm.has(Lm)) return Bm.apply(Hm, [Lm, Fm, hm]);
            const {
              id: bm,
              styleId: am
            } = HB(null == (Pm = Hm.parentRule) ? void 0 : Pm.parentStyleSheet, dm, Am.styleMirror);
            return (bm && -1 !== bm || am && -1 !== am) && Um({
              id: bm,
              styleId: am,
              set: {
                property: Lm,
                value: Fm,
                priority: hm
              },
              index: mB(Hm.parentRule)
            }), mm.apply(Hm, Dm)
          }))
        });
        const Pm = Dm.CSSStyleDeclaration.prototype.removeProperty;
        return Dm.CSSStyleDeclaration.prototype.removeProperty = new Proxy(Pm, {
          apply: VD(((mm, Hm, Dm) => {
            var Bm;
            const [Lm] = Dm;
            if (xm.has(Lm)) return Pm.apply(Hm, [Lm]);
            const {
              id: Fm,
              styleId: hm
            } = HB(null == (Bm = Hm.parentRule) ? void 0 : Bm.parentStyleSheet, dm, Am.styleMirror);
            return (Fm && -1 !== Fm || hm && -1 !== hm) && Um({
              id: Fm,
              styleId: hm,
              remove: {
                property: Lm
              },
              index: mB(Hm.parentRule)
            }), mm.apply(Hm, Dm)
          }))
        }), VD((() => {
          Dm.CSSStyleDeclaration.prototype.setProperty = Bm, Dm.CSSStyleDeclaration.prototype.removeProperty = Pm
        }))
      }(mm, {
        win: Um
      }), mm.collectFonts && (km = function(mm) {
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
            buffer: "string" !== typeof Hm,
            descriptors: Um,
            fontSource: "string" === typeof Hm ? Hm : JSON.stringify(Array.from(new Uint8Array(Hm)))
          }), dm
        };
        const Bm = iA(Um.fonts, "add", (function(mm) {
          return function(Um) {
            return setTimeout(VD((() => {
              const mm = Am.get(Um);
              mm && (Hm(mm), Am.delete(Um))
            })), 0), mm.apply(this, [Um])
          }
        }));
        return xm.push((() => {
          dm.FontFace = Dm
        })), xm.push(Bm), VD((() => {
          xm.forEach((mm => mm()))
        }))
      }(mm)));
      const Rm = function(mm) {
          const {
            doc: Hm,
            mirror: Um,
            blockClass: dm,
            blockSelector: xm,
            selectionCb: Am
          } = mm;
          let Dm = !0;
          const Bm = VD((() => {
            const mm = Hm.getSelection();
            if (!mm || Dm && (null == mm ? void 0 : mm.isCollapsed)) return;
            Dm = mm.isCollapsed || !1;
            const Bm = [],
              Pm = mm.rangeCount || 0;
            for (let Hm = 0; Hm < Pm; Hm++) {
              const Am = mm.getRangeAt(Hm),
                {
                  startContainer: Dm,
                  startOffset: Pm,
                  endContainer: Lm,
                  endOffset: Fm
                } = Am;
              FD(Dm, dm, xm, !0) || FD(Lm, dm, xm, !0) || Bm.push({
                start: Um.getId(Dm),
                startOffset: Pm,
                end: Um.getId(Lm),
                endOffset: Fm
              })
            }
            Am({
              ub: Bm
            })
          }));
          return Bm(), HD("selectionchange", Bm)
        }(mm),
        lm = function(mm) {
          let {
            doc: Hm,
            customElementCb: Um
          } = mm;
          const dm = Hm.defaultView;
          return dm && dm.customElements ? iA(dm.customElements, "define", (function(mm) {
            return function(Hm, dm, xm) {
              try {
                Um({
                  define: {
                    name: Hm
                  }
                })
              } catch (Am) {
                console.warn(`Custom element callback failed for ${Hm}`)
              }
              return mm.apply(this, [Hm, dm, xm])
            }
          })) : () => {}
        }(mm),
        Im = [];
      for (const Nm of mm.plugins) Im.push(Nm.observer(Nm.callback, Um, Nm.options));
      return VD((() => {
        WD.forEach((mm => mm.reset())), null == dm || dm.disconnect(), xm(), Am(), Dm(), Bm(), Pm(), Lm(), Fm(), hm(), bm(), am(), km(), Rm(), lm(), Im.forEach((mm => mm()))
      }))
    }

    function xB(mm) {
      return "undefined" !== typeof window[mm]
    }

    function AB(mm) {
      return Boolean("undefined" !== typeof window[mm] && window[mm].prototype && "insertRule" in window[mm].prototype && "deleteRule" in window[mm].prototype)
    }
    class DB {
      constructor(mm) {
        Am(this, "iframeIdToRemoteIdMap", new WeakMap), Am(this, "iframeRemoteIdToIdMap", new WeakMap), this.generateIdFn = mm
      }
      getId(mm, Hm, Um, dm) {
        const xm = Um || this.getIdToRemoteIdMap(mm),
          Am = dm || this.getRemoteIdToIdMap(mm);
        let Dm = xm.get(Hm);
        return Dm || (Dm = this.generateIdFn(), xm.set(Hm, Dm), Am.set(Dm, Hm)), Dm
      }
      getIds(mm, Hm) {
        const Um = this.getIdToRemoteIdMap(mm),
          dm = this.getRemoteIdToIdMap(mm);
        return Hm.map((Hm => this.getId(mm, Hm, Um, dm)))
      }
      getRemoteId(mm, Hm, Um) {
        const dm = Um || this.getRemoteIdToIdMap(mm);
        if ("number" !== typeof Hm) return Hm;
        const xm = dm.get(Hm);
        return xm || -1
      }
      getRemoteIds(mm, Hm) {
        const Um = this.getRemoteIdToIdMap(mm);
        return Hm.map((Hm => this.getRemoteId(mm, Hm, Um)))
      }
      reset(mm) {
        if (!mm) return this.iframeIdToRemoteIdMap = new WeakMap, void(this.iframeRemoteIdToIdMap = new WeakMap);
        this.iframeIdToRemoteIdMap.delete(mm), this.iframeRemoteIdToIdMap.delete(mm)
      }
      getIdToRemoteIdMap(mm) {
        let Hm = this.iframeIdToRemoteIdMap.get(mm);
        return Hm || (Hm = new Map, this.iframeIdToRemoteIdMap.set(mm, Hm)), Hm
      }
      getRemoteIdToIdMap(mm) {
        let Hm = this.iframeRemoteIdToIdMap.get(mm);
        return Hm || (Hm = new Map, this.iframeRemoteIdToIdMap.set(mm, Hm)), Hm
      }
    }
    class BB {
      constructor(mm) {
        Am(this, "iframes", new WeakMap), Am(this, "crossOriginIframeMap", new WeakMap), Am(this, "crossOriginIframeMirror", new DB(Wm)), Am(this, "crossOriginIframeStyleMirror"), Am(this, "crossOriginIframeRootIdMap", new WeakMap), Am(this, "mirror"), Am(this, "mutationCb"), Am(this, "wrappedEmit"), Am(this, "loadListener"), Am(this, "stylesheetManager"), Am(this, "recordCrossOriginIframes"), this.mutationCb = mm.mutationCb, this.wrappedEmit = mm.wrappedEmit, this.stylesheetManager = mm.stylesheetManager, this.recordCrossOriginIframes = mm.recordCrossOriginIframes, this.crossOriginIframeStyleMirror = new DB(this.stylesheetManager.styleMirror.generateId.bind(this.stylesheetManager.styleMirror)), this.mirror = mm.mirror, this.recordCrossOriginIframes && window.addEventListener("message", this.handleMessage.bind(this))
      }
      addIframe(mm) {
        this.iframes.set(mm, !0), mm.contentWindow && this.crossOriginIframeMap.set(mm.contentWindow, mm)
      }
      addLoadListener(mm) {
        this.loadListener = mm
      }
      attachIframe(mm, Hm) {
        var Um, dm;
        this.mutationCb({
          adds: [{
            parentId: this.mirror.getId(mm),
            nextId: null,
            node: Hm
          }],
          removes: [],
          texts: [],
          attributes: [],
          isAttachIframe: !0
        }), this.recordCrossOriginIframes && (null == (Um = mm.contentWindow) || Um.addEventListener("message", this.handleMessage.bind(this))), null == (dm = this.loadListener) || dm.call(this, mm), mm.contentDocument && mm.contentDocument.adoptedStyleSheets && mm.contentDocument.adoptedStyleSheets.length > 0 && this.stylesheetManager.adoptStyleSheets(mm.contentDocument.adoptedStyleSheets, this.mirror.getId(mm.contentDocument))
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
        var Um;
        switch (Hm.type) {
          case ZD.FullSnapshot: {
            this.crossOriginIframeMirror.reset(mm), this.crossOriginIframeStyleMirror.reset(mm), this.replaceIdOnNode(Hm.data.node, mm);
            const Um = Hm.data.node.id;
            return this.crossOriginIframeRootIdMap.set(mm, Um), this.patchRootIdOnNode(Hm.data.node, Um), {
              timestamp: Hm.timestamp,
              type: ZD.IncrementalSnapshot,
              data: {
                source: CD.Mutation,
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
          case ZD.Meta:
          case ZD.Load:
          case ZD.DomContentLoaded:
            return !1;
          case ZD.Plugin:
            return Hm;
          case ZD.Custom:
            return this.replaceIds(Hm.data.payload, mm, ["id", "parentId", "previousId", "nextId"]), Hm;
          case ZD.IncrementalSnapshot:
            switch (Hm.data.source) {
              case CD.Mutation:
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
              case CD.Drag:
              case CD.TouchMove:
              case CD.MouseMove:
                return Hm.data.positions.forEach((Hm => {
                  this.replaceIds(Hm, mm, ["id"])
                })), Hm;
              case CD.ViewportResize:
                return !1;
              case CD.MediaInteraction:
              case CD.MouseInteraction:
              case CD.Scroll:
              case CD.CanvasMutation:
              case CD.Input:
                return this.replaceIds(Hm.data, mm, ["id"]), Hm;
              case CD.StyleSheetRule:
              case CD.StyleDeclaration:
                return this.replaceIds(Hm.data, mm, ["id"]), this.replaceStyleIds(Hm.data, mm, ["styleId"]), Hm;
              case CD.Font:
                return Hm;
              case CD.Selection:
                return Hm.data.ub.forEach((Hm => {
                  this.replaceIds(Hm, mm, ["start", "end"])
                })), Hm;
              case CD.AdoptedStyleSheet:
                return this.replaceIds(Hm.data, mm, ["id"]), this.replaceStyleIds(Hm.data, mm, ["styleIds"]), null == (Um = Hm.data.styles) || Um.forEach((Hm => {
                  this.replaceStyleIds(Hm, mm, ["styleId"])
                })), Hm
            }
        }
        return !1
      }
      replace(mm, Hm, Um, dm) {
        for (const xm of dm)(Array.isArray(Hm[xm]) || "number" === typeof Hm[xm]) && (Array.isArray(Hm[xm]) ? Hm[xm] = mm.getIds(Um, Hm[xm]) : Hm[xm] = mm.getId(Um, Hm[xm]));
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
        mm.type === TD.Document || mm.rootId || (mm.rootId = Hm), "childNodes" in mm && mm.childNodes.forEach((mm => {
          this.patchRootIdOnNode(mm, Hm)
        }))
      }
    }
    class PB {
      constructor(mm) {
        Am(this, "shadowDoms", new WeakSet), Am(this, "mutationCb"), Am(this, "scrollCb"), Am(this, "bypassOptions"), Am(this, "mirror"), Am(this, "restoreHandlers", []), this.mutationCb = mm.mutationCb, this.scrollCb = mm.scrollCb, this.bypassOptions = mm.bypassOptions, this.mirror = mm.mirror, this.init()
      }
      init() {
        this.reset(), this.patchAttachShadow(Element, document)
      }
      addShadowRoot(mm, Hm) {
        if (!Km(mm)) return;
        if (this.shadowDoms.has(mm)) return;
        this.shadowDoms.add(mm);
        const [Um] = fD({
          ...this.bypassOptions,
          doc: Hm,
          mutationCb: this.mutationCb,
          mirror: this.mirror,
          shadowDomManager: this
        }, mm);
        this.restoreHandlers.push((() => Um.disconnect())), this.restoreHandlers.push(wD({
          ...this.bypassOptions,
          scrollCb: this.scrollCb,
          doc: mm,
          mirror: this.mirror
        })), setTimeout((() => {
          mm.adoptedStyleSheets && mm.adoptedStyleSheets.length > 0 && this.bypassOptions.stylesheetManager.adoptStyleSheets(mm.adoptedStyleSheets, this.mirror.getId(mD.host(mm))), this.restoreHandlers.push(UB({
            mirror: this.mirror,
            stylesheetManager: this.bypassOptions.stylesheetManager
          }, mm))
        }), 0)
      }
      observeAttachShadow(mm) {
        mm.contentWindow && mm.contentDocument && this.patchAttachShadow(mm.contentWindow.Element, mm.contentDocument)
      }
      patchAttachShadow(mm, Hm) {
        const Um = this;
        this.restoreHandlers.push(iA(mm.prototype, "attachShadow", (function(mm) {
          return function(dm) {
            const xm = mm.call(this, dm),
              Am = mD.shadowRoot(this);
            return Am && jD(this) && Um.addShadowRoot(Am, Hm), xm
          }
        })))
      }
      reset() {
        this.restoreHandlers.forEach((mm => {
          try {
            mm()
          } catch (Hm) {}
        })), this.restoreHandlers = [], this.shadowDoms = new WeakSet
      }
    }
    for (var LB = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", FB = "undefined" === typeof Uint8Array ? [] : new Uint8Array(256), hB = 0; hB < 64; hB++) FB[LB.charCodeAt(hB)] = hB;
    const bB = new Map;
    const aB = (mm, Hm, Um) => {
      if (!mm || !lB(mm, Hm) && "object" !== typeof mm) return;
      const dm = function(mm, Hm) {
        let Um = bB.get(mm);
        return Um || (Um = new Map, bB.set(mm, Um)), Um.has(Hm) || Um.set(Hm, []), Um.get(Hm)
      }(Um, mm.constructor.name);
      let xm = dm.indexOf(mm);
      return -1 === xm && (xm = dm.length, dm.push(mm)), xm
    };

    function kB(mm, Hm, Um) {
      if (mm instanceof Array) return mm.map((mm => kB(mm, Hm, Um)));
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
            var Hm, Um = new Uint8Array(mm),
              dm = Um.length,
              xm = "";
            for (Hm = 0; Hm < dm; Hm += 3) xm += LB[Um[Hm] >> 2], xm += LB[(3 & Um[Hm]) << 4 | Um[Hm + 1] >> 4], xm += LB[(15 & Um[Hm + 1]) << 2 | Um[Hm + 2] >> 6], xm += LB[63 & Um[Hm + 2]];
            return dm % 3 === 2 ? xm = xm.substring(0, xm.length - 1) + "=" : dm % 3 === 1 && (xm = xm.substring(0, xm.length - 2) + "=="), xm
          }(mm)
        }
      }
      if (mm instanceof DataView) {
        return {
          rr_type: mm.constructor.name,
          args: [kB(mm.buffer, Hm, Um), mm.byteOffset, mm.byteLength]
        }
      }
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
        return {
          rr_type: "HTMLImageElement",
          src: mm.toDataURL()
        }
      }
      if (mm instanceof ImageData) {
        return {
          rr_type: mm.constructor.name,
          args: [kB(mm.data, Hm, Um), mm.width, mm.height]
        }
      }
      if (lB(mm, Hm) || "object" === typeof mm) {
        return {
          rr_type: mm.constructor.name,
          index: aB(mm, Hm, Um)
        }
      }
      return mm
    }
    const RB = (mm, Hm, Um) => mm.map((mm => kB(mm, Hm, Um))),
      lB = (mm, Hm) => {
        const Um = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject", "WebGLVertexArrayObjectOES"].filter((mm => "function" === typeof Hm[mm]));
        return Boolean(Um.find((Um => mm instanceof Hm[Um])))
      };

    function IB(mm, Hm, Um, dm) {
      const xm = [];
      try {
        const Am = iA(mm.HTMLCanvasElement.prototype, "getContext", (function(mm) {
          return function(xm) {
            for (var Am = arguments.length, Dm = new Array(Am > 1 ? Am - 1 : 0), Bm = 1; Bm < Am; Bm++) Dm[Bm - 1] = arguments[Bm];
            if (!FD(this, Hm, Um, !0)) {
              const mm = function(mm) {
                return "experimental-webgl" === mm ? "webgl" : mm
              }(xm);
              if ("__context" in this || (this.__context = mm), dm && ["webgl", "webgl2"].includes(mm))
                if (Dm[0] && "object" === typeof Dm[0]) {
                  const mm = Dm[0];
                  mm.preserveDrawingBuffer || (mm.preserveDrawingBuffer = !0)
                } else Dm.splice(0, 1, {
                  preserveDrawingBuffer: !0
                })
            }
            return mm.apply(this, [xm, ...Dm])
          }
        }));
        xm.push(Am)
      } catch {
        console.error("failed to patch HTMLCanvasElement.prototype.getContext")
      }
      return () => {
        xm.forEach((mm => mm()))
      }
    }

    function NB(mm, Hm, Um, dm, xm, Am) {
      const Dm = [],
        Bm = Object.getOwnPropertyNames(mm);
      for (const Pm of Bm)
        if (!["isContextLost", "canvas", "drawingBufferWidth", "drawingBufferHeight"].includes(Pm)) try {
          if ("function" !== typeof mm[Pm]) continue;
          const Bm = iA(mm, Pm, (function(mm) {
            return function() {
              for (var Dm = arguments.length, Bm = new Array(Dm), Lm = 0; Lm < Dm; Lm++) Bm[Lm] = arguments[Lm];
              const Fm = mm.apply(this, Bm);
              if (aB(Fm, Am, this), "tagName" in this.canvas && !FD(this.canvas, dm, xm, !0)) {
                const mm = RB(Bm, Am, this),
                  dm = {
                    type: Hm,
                    property: Pm,
                    args: mm
                  };
                Um(this.canvas, dm)
              }
              return Fm
            }
          }));
          Dm.push(Bm)
        } catch {
          const dm = AD(mm, Pm, {
            set(mm) {
              Um(this.canvas, {
                type: Hm,
                property: Pm,
                args: [mm],
                setter: !0
              })
            }
          });
          Dm.push(dm)
        }
      return Dm
    }
    const sB = '(function() {\n  "use strict";\n  var chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";\n  var lookup = typeof Uint8Array === "undefined" ? [] : new Uint8Array(256);\n  for (var i = 0; i < chars.length; i++) {\n    lookup[chars.charCodeAt(i)] = i;\n  }\n  var encode = function(arraybuffer) {\n    var bytes = new Uint8Array(arraybuffer), i2, len = bytes.length, base64 = "";\n    for (i2 = 0; i2 < len; i2 += 3) {\n      base64 += chars[bytes[i2] >> 2];\n      base64 += chars[(bytes[i2] & 3) << 4 | bytes[i2 + 1] >> 4];\n      base64 += chars[(bytes[i2 + 1] & 15) << 2 | bytes[i2 + 2] >> 6];\n      base64 += chars[bytes[i2 + 2] & 63];\n    }\n    if (len % 3 === 2) {\n      base64 = base64.substring(0, base64.length - 1) + "=";\n    } else if (len % 3 === 1) {\n      base64 = base64.substring(0, base64.length - 2) + "==";\n    }\n    return base64;\n  };\n  const lastBlobMap = /* @__PURE__ */ new Map();\n  const transparentBlobMap = /* @__PURE__ */ new Map();\n  async function getTransparentBlobFor(width, height, dataURLOptions) {\n    const id = `${width}-${height}`;\n    if ("OffscreenCanvas" in globalThis) {\n      if (transparentBlobMap.has(id)) return transparentBlobMap.get(id);\n      const offscreen = new OffscreenCanvas(width, height);\n      offscreen.getContext("2d");\n      const blob = await offscreen.convertToBlob(dataURLOptions);\n      const arrayBuffer = await blob.arrayBuffer();\n      const base64 = encode(arrayBuffer);\n      transparentBlobMap.set(id, base64);\n      return base64;\n    } else {\n      return "";\n    }\n  }\n  const worker = self;\n  worker.onmessage = async function(e) {\n    if ("OffscreenCanvas" in globalThis) {\n      const { id, bitmap, width, height, dataURLOptions } = e.data;\n      const transparentBase64 = getTransparentBlobFor(\n        width,\n        height,\n        dataURLOptions\n      );\n      const offscreen = new OffscreenCanvas(width, height);\n      const ctx = offscreen.getContext("2d");\n      ctx.drawImage(bitmap, 0, 0);\n      bitmap.close();\n      const blob = await offscreen.convertToBlob(dataURLOptions);\n      const type = blob.type;\n      const arrayBuffer = await blob.arrayBuffer();\n      const base64 = encode(arrayBuffer);\n      if (!lastBlobMap.has(id) && await transparentBase64 === base64) {\n        lastBlobMap.set(id, base64);\n        return worker.postMessage({ id });\n      }\n      if (lastBlobMap.get(id) === base64) return worker.postMessage({ id });\n      worker.postMessage({\n        id,\n        type,\n        base64,\n        width,\n        height\n      });\n      lastBlobMap.set(id, base64);\n    } else {\n      return worker.postMessage({ id: e.data.id });\n    }\n  };\n})();\n//# sourceMappingURL=image-bitmap-data-url-worker-IJpC7g_b.js.map\n',
      pB = "undefined" !== typeof self && self.Blob && new Blob([sB], {
        type: "text/javascript;charset=utf-8"
      });

    function MB(mm) {
      let Hm;
      try {
        if (Hm = pB && (self.URL || self.webkitURL).createObjectURL(pB), !Hm) throw "";
        const Um = new Worker(Hm, {
          name: null == mm ? void 0 : mm.name
        });
        return Um.addEventListener("error", (() => {
          (self.URL || self.webkitURL).revokeObjectURL(Hm)
        })), Um
      } catch (Um) {
        return new Worker("data:text/javascript;charset=utf-8," + encodeURIComponent(sB), {
          name: null == mm ? void 0 : mm.name
        })
      } finally {
        Hm && (self.URL || self.webkitURL).revokeObjectURL(Hm)
      }
    }
    class KB {
      constructor(mm) {
        Am(this, "pendingCanvasMutations", new Map), Am(this, "rafStamps", {
          latestId: 0,
          invokeId: null
        }), Am(this, "mirror"), Am(this, "mutationCb"), Am(this, "resetObservers"), Am(this, "frozen", !1), Am(this, "locked", !1), Am(this, "processMutation", ((mm, Hm) => {
          !(this.rafStamps.invokeId && this.rafStamps.latestId !== this.rafStamps.invokeId) && this.rafStamps.invokeId || (this.rafStamps.invokeId = this.rafStamps.latestId), this.pendingCanvasMutations.has(mm) || this.pendingCanvasMutations.set(mm, []), this.pendingCanvasMutations.get(mm).push(Hm)
        }));
        const {
          sampling: Hm = "all",
          win: Um,
          blockClass: dm,
          blockSelector: xm,
          recordCanvas: Dm,
          dataURLOptions: Bm
        } = mm;
        this.mutationCb = mm.mutationCb, this.mirror = mm.mirror, Dm && "all" === Hm && this.initCanvasMutationObserver(Um, dm, xm), Dm && "number" === typeof Hm && this.initCanvasFPSObserver(Hm, Um, dm, xm, {
          dataURLOptions: Bm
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
      initCanvasFPSObserver(mm, Hm, Um, dm, xm) {
        const Am = IB(Hm, Um, dm, !0),
          Dm = new Map,
          Bm = new MB;
        Bm.onmessage = mm => {
          const {
            id: Hm
          } = mm.data;
          if (Dm.set(Hm, !1), !("base64" in mm.data)) return;
          const {
            base64: Um,
            type: dm,
            width: xm,
            height: Am
          } = mm.data;
          this.mutationCb({
            id: Hm,
            type: zD["2D"],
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
              }, 0, 0]
            }]
          })
        };
        const Pm = 1e3 / mm;
        let Lm, Fm = 0;
        const hm = mm => {
          Fm && mm - Fm < Pm || (Fm = mm, (() => {
            const mm = [];
            return Hm.document.querySelectorAll("canvas").forEach((Hm => {
              FD(Hm, Um, dm, !0) || mm.push(Hm)
            })), mm
          })().forEach((async mm => {
            var Hm;
            const Um = this.mirror.getId(mm);
            if (Dm.get(Um)) return;
            if (0 === mm.width || 0 === mm.height) return;
            if (Dm.set(Um, !0), ["webgl", "webgl2"].includes(mm.__context)) {
              const Um = mm.getContext(mm.__context);
              !1 === (null == (Hm = null == Um ? void 0 : Um.getContextAttributes()) ? void 0 : Hm.preserveDrawingBuffer) && Um.clear(Um.COLOR_BUFFER_BIT)
            }
            const dm = await createImageBitmap(mm);
            Bm.postMessage({
              id: Um,
              bitmap: dm,
              width: mm.width,
              height: mm.height,
              dataURLOptions: xm.dataURLOptions
            }, [dm])
          }))), Lm = requestAnimationFrame(hm)
        };
        Lm = requestAnimationFrame(hm), this.resetObservers = () => {
          Am(), cancelAnimationFrame(Lm)
        }
      }
      initCanvasMutationObserver(mm, Hm, Um) {
        this.startRAFTimestamping(), this.startPendingCanvasMutationFlusher();
        const dm = IB(mm, Hm, Um, !1),
          xm = function(mm, Hm, Um, dm) {
            const xm = [],
              Am = Object.getOwnPropertyNames(Hm.CanvasRenderingContext2D.prototype);
            for (const Dm of Am) try {
              if ("function" !== typeof Hm.CanvasRenderingContext2D.prototype[Dm]) continue;
              const Am = iA(Hm.CanvasRenderingContext2D.prototype, Dm, (function(xm) {
                return function() {
                  for (var Am = arguments.length, Bm = new Array(Am), Pm = 0; Pm < Am; Pm++) Bm[Pm] = arguments[Pm];
                  return FD(this.canvas, Um, dm, !0) || setTimeout((() => {
                    const Um = RB(Bm, Hm, this);
                    mm(this.canvas, {
                      type: zD["2D"],
                      property: Dm,
                      args: Um
                    })
                  }), 0), xm.apply(this, Bm)
                }
              }));
              xm.push(Am)
            } catch {
              const Um = AD(Hm.CanvasRenderingContext2D.prototype, Dm, {
                set(Hm) {
                  mm(this.canvas, {
                    type: zD["2D"],
                    property: Dm,
                    args: [Hm],
                    setter: !0
                  })
                }
              });
              xm.push(Um)
            }
            return () => {
              xm.forEach((mm => mm()))
            }
          }(this.processMutation.bind(this), mm, Hm, Um),
          Am = function(mm, Hm, Um, dm) {
            const xm = [];
            return "undefined" !== typeof Hm.WebGLRenderingContext && xm.push(...NB(Hm.WebGLRenderingContext.prototype, zD.WebGL, mm, Um, dm, Hm)), "undefined" !== typeof Hm.WebGL2RenderingContext && xm.push(...NB(Hm.WebGL2RenderingContext.prototype, zD.WebGL2, mm, Um, dm, Hm)), () => {
              xm.forEach((mm => mm()))
            }
          }(this.processMutation.bind(this), mm, Hm, Um);
        this.resetObservers = () => {
          dm(), xm(), Am()
        }
      }
      startPendingCanvasMutationFlusher() {
        requestAnimationFrame((() => this.flushPendingCanvasMutations()))
      }
      startRAFTimestamping() {
        const mm = Hm => {
          this.rafStamps.latestId = Hm, requestAnimationFrame(mm)
        };
        requestAnimationFrame(mm)
      }
      flushPendingCanvasMutations() {
        this.pendingCanvasMutations.forEach(((mm, Hm) => {
          const Um = this.mirror.getId(Hm);
          this.flushPendingCanvasMutationFor(Hm, Um)
        })), requestAnimationFrame((() => this.flushPendingCanvasMutations()))
      }
      flushPendingCanvasMutationFor(mm, Hm) {
        if (this.frozen || this.locked) return;
        const Um = this.pendingCanvasMutations.get(mm);
        if (!Um || -1 === Hm) return;
        const dm = Um.map((mm => {
            const {
              type: Hm,
              ...Um
            } = mm;
            return Um
          })),
          {
            type: xm
          } = Um[0];
        this.mutationCb({
          id: Hm,
          type: xm,
          commands: dm
        }), this.pendingCanvasMutations.delete(mm)
      }
    }
    class QB {
      constructor(mm) {
        Am(this, "trackedLinkElements", new WeakSet), Am(this, "mutationCb"), Am(this, "adoptedStyleSheetCb"), Am(this, "styleMirror", new cD), this.mutationCb = mm.mutationCb, this.adoptedStyleSheetCb = mm.adoptedStyleSheetCb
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
          this.styleMirror.has(xm) ? mm = this.styleMirror.getId(xm) : (mm = this.styleMirror.add(xm), dm.push({
            styleId: mm,
            rules: Array.from(xm.rules || CSSRule, ((mm, Hm) => ({
              rule: qm(mm, xm.href),
              index: Hm
            })))
          })), Um.styleIds.push(mm)
        }
        dm.length > 0 && (Um.styles = dm), this.adoptedStyleSheetCb(Um)
      }
      reset() {
        this.styleMirror.reset(), this.trackedLinkElements = new WeakSet
      }
      trackStylesheetInLinkElement(mm) {}
    }
    class qB {
      constructor() {
        Am(this, "nodeMap", new WeakMap), Am(this, "active", !1)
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
    }
    let cB, vB, XB, tB = !1;
    try {
      if (2 !== Array.from([1], (mm => 2 * mm))[0]) {
        const mm = document.createElement("iframe");
        document.body.appendChild(mm), Array.from = (null == (dm = mm.contentWindow) ? void 0 : dm.Array.from) || Array.from, document.body.removeChild(mm)
      }
    } catch (kP) {
      console.debug("Unable to override Array.from", kP)
    }
    const jB = Xm();

    function ZB() {
      let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const {
        emit: Hm,
        checkoutEveryNms: Um,
        checkoutEveryNth: dm,
        blockClass: xm = "rr-block",
        blockSelector: Am = null,
        ignoreClass: Dm = "rr-ignore",
        ignoreSelector: Bm = null,
        maskTextClass: Pm = "rr-mask",
        maskTextSelector: Lm = null,
        inlineStylesheet: Fm = !0,
        maskAllInputs: hm,
        maskInputOptions: bm,
        slimDOMOptions: am,
        maskInputFn: km,
        maskTextFn: Rm,
        hooks: lm,
        packFn: Im,
        sampling: Nm = {},
        dataURLOptions: sm = {},
        mousemoveWait: pm,
        recordDOM: Mm = !0,
        recordCanvas: Km = !1,
        recordCrossOriginIframes: Qm = !1,
        recordAfter: qm = ("DOMContentLoaded" === mm.recordAfter ? mm.recordAfter : "load"),
        userTriggeredOnInput: Xm = !1,
        collectFonts: tm = !1,
        inlineImages: jm = !1,
        plugins: Zm,
        keepIframeSrcFn: Cm = () => !1,
        ignoreCSSAttributes: nm = new Set([]),
        errorHandler: om
      } = mm;
      ED = om;
      const zm = !Qm || window.parent === window;
      let Jm = !1;
      if (!zm) try {
        window.parent.document && (Jm = !1)
      } catch (Gm) {
        Jm = !0
      }
      if (zm && !Hm) throw new Error("emit function is required");
      if (!zm && !Jm) return () => {};
      void 0 !== pm && void 0 === Nm.mousemove && (Nm.mousemove = pm), jB.reset();
      const um = !0 === hm ? {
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
        } : void 0 !== bm ? bm : {
          password: !0
        },
        Tm = PH(am);
      let em;
      RD();
      let Sm = 0;
      const rm = mm => {
        for (const Hm of Zm || []) Hm.eventProcessor && (mm = Hm.eventProcessor(mm));
        return Im && !Jm && (mm = Im(mm)), mm
      };
      cB = (mm, xm) => {
        var Am;
        const Dm = mm;
        if (Dm.timestamp = YA(), !(null == (Am = WD[0]) ? void 0 : Am.isFrozen()) || Dm.type === ZD.FullSnapshot || Dm.type === ZD.IncrementalSnapshot && Dm.data.source === CD.Mutation || WD.forEach((mm => mm.unfreeze())), zm) null == Hm || Hm(rm(Dm), xm);
        else if (Jm) {
          const mm = {
            type: "rrweb",
            event: rm(Dm),
            origin: window.location.origin,
            isCheckout: xm
          };
          window.parent.postMessage(mm, "*")
        }
        if (Dm.type === ZD.FullSnapshot) em = Dm, Sm = 0;
        else if (Dm.type === ZD.IncrementalSnapshot) {
          if (Dm.data.source === CD.Mutation && Dm.data.isAttachIframe) return;
          Sm++;
          const mm = dm && Sm >= dm,
            Hm = Um && Dm.timestamp - em.timestamp > Um;
          (mm || Hm) && vB(!0)
        }
      };
      const gm = mm => {
          cB({
            type: ZD.IncrementalSnapshot,
            data: {
              source: CD.Mutation,
              ...mm
            }
          })
        },
        ym = mm => cB({
          type: ZD.IncrementalSnapshot,
          data: {
            source: CD.Scroll,
            ...mm
          }
        }),
        Em = mm => cB({
          type: ZD.IncrementalSnapshot,
          data: {
            source: CD.CanvasMutation,
            ...mm
          }
        }),
        Vm = new QB({
          mutationCb: gm,
          adoptedStyleSheetCb: mm => cB({
            type: ZD.IncrementalSnapshot,
            data: {
              source: CD.AdoptedStyleSheet,
              ...mm
            }
          })
        }),
        Wm = new BB({
          mirror: jB,
          mutationCb: gm,
          stylesheetManager: Vm,
          recordCrossOriginIframes: Qm,
          wrappedEmit: cB
        });
      for (const cm of Zm || []) cm.getMirror && cm.getMirror({
        nodeMirror: jB,
        crossOriginIframeMirror: Wm.crossOriginIframeMirror,
        crossOriginIframeStyleMirror: Wm.crossOriginIframeStyleMirror
      });
      const Om = new qB;
      XB = new KB({
        recordCanvas: Km,
        mutationCb: Em,
        win: window,
        blockClass: xm,
        blockSelector: Am,
        mirror: jB,
        sampling: Nm.canvas,
        dataURLOptions: sm
      });
      const fm = new PB({
        mutationCb: gm,
        scrollCb: ym,
        bypassOptions: {
          blockClass: xm,
          blockSelector: Am,
          maskTextClass: Pm,
          maskTextSelector: Lm,
          inlineStylesheet: Fm,
          maskInputOptions: um,
          dataURLOptions: sm,
          maskTextFn: Rm,
          maskInputFn: km,
          recordCanvas: Km,
          inlineImages: jm,
          sampling: Nm,
          slimDOMOptions: Tm,
          iframeManager: Wm,
          stylesheetManager: Vm,
          canvasManager: XB,
          keepIframeSrcFn: Cm,
          processedNodeManager: Om
        },
        mirror: jB
      });
      vB = function() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (!Mm) return;
        cB({
          type: ZD.Meta,
          data: {
            href: window.location.href,
            width: PD(),
            height: BD()
          }
        }, mm), Vm.reset(), fm.init(), WD.forEach((mm => mm.lock()));
        const Hm = function(mm, Hm) {
          const {
            mirror: Um = new cm,
            blockClass: dm = "rr-block",
            blockSelector: xm = null,
            maskTextClass: Am = "rr-mask",
            maskTextSelector: Dm = null,
            inlineStylesheet: Bm = !0,
            inlineImages: Pm = !1,
            recordCanvas: Lm = !1,
            maskAllInputs: Fm = !1,
            maskTextFn: hm,
            maskInputFn: bm,
            slimDOM: am = !1,
            dataURLOptions: km,
            preserveWhiteSpace: Rm,
            onSerialize: lm,
            onIframeLoad: Im,
            iframeLoadTimeout: Nm,
            onStylesheetLoad: sm,
            stylesheetLoadTimeout: pm,
            keepIframeSrcFn: Mm = () => !1
          } = Hm;
          return LH(mm, {
            doc: mm,
            mirror: Um,
            blockClass: dm,
            blockSelector: xm,
            maskTextClass: Am,
            maskTextSelector: Dm,
            skipChild: !1,
            inlineStylesheet: Bm,
            maskInputOptions: !0 === Fm ? {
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
            } : !1 === Fm ? {
              password: !0
            } : Fm,
            maskTextFn: hm,
            maskInputFn: bm,
            slimDOMOptions: PH(am),
            dataURLOptions: km,
            inlineImages: Pm,
            recordCanvas: Lm,
            preserveWhiteSpace: Rm,
            onSerialize: lm,
            onIframeLoad: Im,
            iframeLoadTimeout: Nm,
            onStylesheetLoad: sm,
            stylesheetLoadTimeout: pm,
            keepIframeSrcFn: Mm,
            newlyAddedElement: !1
          })
        }(document, {
          mirror: jB,
          blockClass: xm,
          blockSelector: Am,
          maskTextClass: Pm,
          maskTextSelector: Lm,
          inlineStylesheet: Fm,
          maskAllInputs: um,
          maskTextFn: Rm,
          maskInputFn: km,
          slimDOM: Tm,
          dataURLOptions: sm,
          recordCanvas: Km,
          inlineImages: jm,
          onSerialize: mm => {
            ND(mm, jB) && Wm.addIframe(mm), sD(mm, jB) && Vm.trackLinkElement(mm), MD(mm) && fm.addShadowRoot(mD.shadowRoot(mm), document)
          },
          onIframeLoad: (mm, Hm) => {
            Wm.attachIframe(mm, Hm), fm.observeAttachShadow(mm)
          },
          onStylesheetLoad: (mm, Hm) => {
            Vm.attachLinkElement(mm, Hm)
          },
          keepIframeSrcFn: Cm
        });
        if (!Hm) return console.warn("Failed to snapshot the document");
        cB({
          type: ZD.FullSnapshot,
          data: {
            node: Hm,
            initialOffset: DD(window)
          }
        }, mm), WD.forEach((mm => mm.unlock())), document.adoptedStyleSheets && document.adoptedStyleSheets.length > 0 && Vm.adoptStyleSheets(document.adoptedStyleSheets, jB.getId(document))
      };
      try {
        const mm = [],
          Hm = mm => {
            var Hm;
            return VD(dB)({
              mutationCb: gm,
              mousemoveCb: (mm, Hm) => cB({
                type: ZD.IncrementalSnapshot,
                data: {
                  source: Hm,
                  positions: mm
                }
              }),
              mouseInteractionCb: mm => cB({
                type: ZD.IncrementalSnapshot,
                data: {
                  source: CD.MouseInteraction,
                  ...mm
                }
              }),
              scrollCb: ym,
              viewportResizeCb: mm => cB({
                type: ZD.IncrementalSnapshot,
                data: {
                  source: CD.ViewportResize,
                  ...mm
                }
              }),
              inputCb: mm => cB({
                type: ZD.IncrementalSnapshot,
                data: {
                  source: CD.Input,
                  ...mm
                }
              }),
              mediaInteractionCb: mm => cB({
                type: ZD.IncrementalSnapshot,
                data: {
                  source: CD.MediaInteraction,
                  ...mm
                }
              }),
              styleSheetRuleCb: mm => cB({
                type: ZD.IncrementalSnapshot,
                data: {
                  source: CD.StyleSheetRule,
                  ...mm
                }
              }),
              styleDeclarationCb: mm => cB({
                type: ZD.IncrementalSnapshot,
                data: {
                  source: CD.StyleDeclaration,
                  ...mm
                }
              }),
              canvasMutationCb: Em,
              fontCb: mm => cB({
                type: ZD.IncrementalSnapshot,
                data: {
                  source: CD.Font,
                  ...mm
                }
              }),
              selectionCb: mm => {
                cB({
                  type: ZD.IncrementalSnapshot,
                  data: {
                    source: CD.Selection,
                    ...mm
                  }
                })
              },
              customElementCb: mm => {
                cB({
                  type: ZD.IncrementalSnapshot,
                  data: {
                    source: CD.CustomElement,
                    ...mm
                  }
                })
              },
              blockClass: xm,
              ignoreClass: Dm,
              ignoreSelector: Bm,
              maskTextClass: Pm,
              maskTextSelector: Lm,
              maskInputOptions: um,
              inlineStylesheet: Fm,
              sampling: Nm,
              recordDOM: Mm,
              recordCanvas: Km,
              inlineImages: jm,
              userTriggeredOnInput: Xm,
              collectFonts: tm,
              doc: mm,
              maskInputFn: km,
              maskTextFn: Rm,
              keepIframeSrcFn: Cm,
              blockSelector: Am,
              slimDOMOptions: Tm,
              dataURLOptions: sm,
              mirror: jB,
              iframeManager: Wm,
              stylesheetManager: Vm,
              shadowDomManager: fm,
              processedNodeManager: Om,
              canvasManager: XB,
              ignoreCSSAttributes: nm,
              plugins: (null == (Hm = null == Zm ? void 0 : Zm.filter((mm => mm.observer))) ? void 0 : Hm.map((mm => ({
                observer: mm.observer,
                options: mm.options,
                callback: Hm => cB({
                  type: ZD.Plugin,
                  data: {
                    plugin: mm.name,
                    payload: Hm
                  }
                })
              })))) || []
            }, lm)
          };
        Wm.addLoadListener((Um => {
          try {
            mm.push(Hm(Um.contentDocument))
          } catch (dm) {
            console.warn(dm)
          }
        }));
        const Um = () => {
          vB(), mm.push(Hm(document)), tB = !0
        };
        return ["interactive", "complete"].includes(document.readyState) ? Um() : (mm.push(HD("DOMContentLoaded", (() => {
          cB({
            type: ZD.DomContentLoaded,
            data: {}
          }), "DOMContentLoaded" === qm && Um()
        }))), mm.push(HD("load", (() => {
          cB({
            type: ZD.Load,
            data: {}
          }), "load" === qm && Um()
        }), window))), () => {
          mm.forEach((mm => {
            try {
              mm()
            } catch (Hm) {
              String(Hm).toLowerCase().includes("cross-origin") || console.warn(Hm)
            }
          })), Om.destroy(), tB = !1, ED = void 0
        }
      } catch (wm) {
        console.warn(wm)
      }
    }

    function CB() {
      let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window,
        Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : document;
      if ("scrollBehavior" in Hm.documentElement.style && !0 !== mm.__forceSmoothScrollPolyfill__) return;
      const Um = mm.HTMLElement || mm.Element,
        dm = {
          scroll: mm.scroll || mm.scrollTo,
          scrollBy: mm.scrollBy,
          elementScroll: Um.prototype.scroll || Bm,
          scrollIntoView: Um.prototype.scrollIntoView
        },
        xm = mm.performance && mm.performance.now ? mm.performance.now.bind(mm.performance) : Date.now;
      const Am = (Dm = mm.navigator.userAgent, new RegExp(["MSIE ", "Trident/", "Edge/"].join("|")).test(Dm) ? 1 : 0);
      var Dm;

      function Bm(mm, Hm) {
        this.scrollLeft = mm, this.scrollTop = Hm
      }

      function Pm(mm) {
        if (null === mm || "object" !== typeof mm || void 0 === mm.behavior || "auto" === mm.behavior || "instant" === mm.behavior) return !0;
        if ("object" === typeof mm && "smooth" === mm.behavior) return !1;
        throw new TypeError("behavior member of ScrollOptions " + mm.behavior + " is not a valid value for enumeration ScrollBehavior.")
      }

      function Lm(mm, Hm) {
        return "Y" === Hm ? mm.clientHeight + Am < mm.scrollHeight : "X" === Hm ? mm.clientWidth + Am < mm.scrollWidth : void 0
      }

      function Fm(Hm, Um) {
        const dm = mm.getComputedStyle(Hm, null)["overflow" + Um];
        return "auto" === dm || "scroll" === dm
      }

      function hm(mm) {
        const Hm = Lm(mm, "Y") && Fm(mm, "Y"),
          Um = Lm(mm, "X") && Fm(mm, "X");
        return Hm || Um
      }

      function bm(Hm) {
        let Um, dm, Am, Dm = (xm() - Hm.startTime) / 468;
        var Bm;
        Dm = Dm > 1 ? 1 : Dm, Bm = Dm, Um = .5 * (1 - Math.cos(Math.PI * Bm)), dm = Hm.startX + (Hm.x - Hm.startX) * Um, Am = Hm.startY + (Hm.y - Hm.startY) * Um, Hm.method.call(Hm.scrollable, dm, Am), dm === Hm.x && Am === Hm.y || mm.requestAnimationFrame(bm.bind(mm, Hm))
      }

      function am(Um, Am, Dm) {
        let Pm, Lm, Fm, hm;
        const am = xm();
        Um === Hm.body ? (Pm = mm, Lm = mm.scrollX || mm.pageXOffset, Fm = mm.scrollY || mm.pageYOffset, hm = dm.scroll) : (Pm = Um, Lm = Um.scrollLeft, Fm = Um.scrollTop, hm = Bm), bm({
          scrollable: Pm,
          method: hm,
          startTime: am,
          startX: Lm,
          startY: Fm,
          x: Am,
          y: Dm
        })
      }
      mm.scroll = mm.scrollTo = function() {
        void 0 !== arguments[0] && (!0 !== Pm(arguments[0]) ? am.call(mm, Hm.body, void 0 !== arguments[0].left ? ~~arguments[0].left : mm.scrollX || mm.pageXOffset, void 0 !== arguments[0].top ? ~~arguments[0].top : mm.scrollY || mm.pageYOffset) : dm.scroll.call(mm, void 0 !== arguments[0].left ? arguments[0].left : "object" !== typeof arguments[0] ? arguments[0] : mm.scrollX || mm.pageXOffset, void 0 !== arguments[0].top ? arguments[0].top : void 0 !== arguments[1] ? arguments[1] : mm.scrollY || mm.pageYOffset))
      }, mm.scrollBy = function() {
        void 0 !== arguments[0] && (Pm(arguments[0]) ? dm.scrollBy.call(mm, void 0 !== arguments[0].left ? arguments[0].left : "object" !== typeof arguments[0] ? arguments[0] : 0, void 0 !== arguments[0].top ? arguments[0].top : void 0 !== arguments[1] ? arguments[1] : 0) : am.call(mm, Hm.body, ~~arguments[0].left + (mm.scrollX || mm.pageXOffset), ~~arguments[0].top + (mm.scrollY || mm.pageYOffset)))
      }, Um.prototype.scroll = Um.prototype.scrollTo = function() {
        if (void 0 === arguments[0]) return;
        if (!0 === Pm(arguments[0])) {
          if ("number" === typeof arguments[0] && void 0 === arguments[1]) throw new SyntaxError("Value could not be converted");
          return void dm.elementScroll.call(this, void 0 !== arguments[0].left ? ~~arguments[0].left : "object" !== typeof arguments[0] ? ~~arguments[0] : this.scrollLeft, void 0 !== arguments[0].top ? ~~arguments[0].top : void 0 !== arguments[1] ? ~~arguments[1] : this.scrollTop)
        }
        const mm = arguments[0].left,
          Hm = arguments[0].top;
        am.call(this, this, "undefined" === typeof mm ? this.scrollLeft : ~~mm, "undefined" === typeof Hm ? this.scrollTop : ~~Hm)
      }, Um.prototype.scrollBy = function() {
        void 0 !== arguments[0] && (!0 !== Pm(arguments[0]) ? this.scroll({
          left: ~~arguments[0].left + this.scrollLeft,
          top: ~~arguments[0].top + this.scrollTop,
          behavior: arguments[0].behavior
        }) : dm.elementScroll.call(this, void 0 !== arguments[0].left ? ~~arguments[0].left + this.scrollLeft : ~~arguments[0] + this.scrollLeft, void 0 !== arguments[0].top ? ~~arguments[0].top + this.scrollTop : ~~arguments[1] + this.scrollTop))
      }, Um.prototype.scrollIntoView = function() {
        if (!0 === Pm(arguments[0])) return void dm.scrollIntoView.call(this, void 0 === arguments[0] || arguments[0]);
        const Um = function(mm) {
            for (; mm !== Hm.body && !1 === hm(mm);) mm = mm.parentNode || mm.host;
            return mm
          }(this),
          xm = Um.getBoundingClientRect(),
          Am = this.getBoundingClientRect();
        Um !== Hm.body ? (am.call(this, Um, Um.scrollLeft + Am.left - xm.left, Um.scrollTop + Am.top - xm.top), "fixed" !== mm.getComputedStyle(Um).position && mm.scrollBy({
          left: xm.left,
          top: xm.top,
          behavior: "smooth"
        })) : mm.scrollBy({
          left: Am.left,
          top: Am.top,
          behavior: "smooth"
        })
      }
    }
    ZB.addCustomEvent = (mm, Hm) => {
      if (!tB) throw new Error("please add custom event after start recording");
      cB({
        type: ZD.Custom,
        data: {
          tag: mm,
          payload: Hm
        }
      })
    }, ZB.freezePage = () => {
      WD.forEach((mm => mm.freeze()))
    }, ZB.takeFullSnapshot = mm => {
      if (!tB) throw new Error("please take full snapshot after start recording");
      vB(mm)
    }, ZB.mirror = jB;
    class nB {
      constructor() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
          Hm = arguments.length > 1 ? arguments[1] : void 0;
        Am(this, "timeOffset", 0), Am(this, "speed"), Am(this, "actions"), Am(this, "raf", null), Am(this, "lastTimestamp"), this.actions = mm, this.speed = Hm.speed
      }
      addAction(mm) {
        const Hm = !0 === this.raf;
        if (!this.actions.length || this.actions[this.actions.length - 1].delay <= mm.delay) this.actions.push(mm);
        else {
          const Hm = this.findActionIndex(mm);
          this.actions.splice(Hm, 0, mm)
        }
        Hm && (this.raf = requestAnimationFrame(this.rafCheck.bind(this)))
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
        let Hm = 0,
          Um = this.actions.length - 1;
        for (; Hm <= Um;) {
          const dm = Math.floor((Hm + Um) / 2);
          if (this.actions[dm].delay < mm.delay) Hm = dm + 1;
          else {
            if (!(this.actions[dm].delay > mm.delay)) return dm + 1;
            Um = dm - 1
          }
        }
        return Hm
      }
    }

    function oB(mm, Hm) {
      if (mm.type === ZD.IncrementalSnapshot && mm.data.source === CD.MouseMove && mm.data.positions && mm.data.positions.length) {
        const Um = mm.data.positions[0].timeOffset,
          dm = mm.timestamp + Um;
        return mm.delay = dm - Hm, dm - Hm
      }
      return mm.delay = mm.timestamp - Hm, mm.delay
    }

    function zB(mm, Hm) {
      var Um = "function" == typeof Symbol && mm[Symbol.iterator];
      if (!Um) return mm;
      var dm, xm, Am = Um.call(mm),
        Dm = [];
      try {
        for (;
          (void 0 === Hm || Hm-- > 0) && !(dm = Am.next()).done;) Dm.push(dm.value)
      } catch (Bm) {
        xm = {
          error: Bm
        }
      } finally {
        try {
          dm && !dm.done && (Um = Am.return) && Um.call(Am)
        } finally {
          if (xm) throw xm.error
        }
      }
      return Dm
    }
    var JB, uB;
    (uB = JB || (JB = {}))[uB.NotStarted = 0] = "NotStarted", uB[uB.Running = 1] = "Running", uB[uB.Stopped = 2] = "Stopped";
    var TB = {
      type: "xstate.init"
    };

    function eB(mm) {
      return void 0 === mm ? [] : [].concat(mm)
    }

    function SB(mm) {
      return {
        type: "xstate.assign",
        assignment: mm
      }
    }

    function rB(mm, Hm) {
      return "string" == typeof(mm = "string" == typeof mm && Hm && Hm[mm] ? Hm[mm] : mm) ? {
        type: mm
      } : "function" == typeof mm ? {
        type: mm.name,
        exec: mm
      } : mm
    }

    function gB(mm) {
      return function(Hm) {
        return mm === Hm
      }
    }

    function yB(mm) {
      return "string" == typeof mm ? {
        type: mm
      } : mm
    }

    function EB(mm, Hm) {
      return {
        value: mm,
        context: Hm,
        actions: [],
        changed: !1,
        matches: gB(mm)
      }
    }

    function VB(mm, Hm, Um) {
      var dm = Hm,
        xm = !1;
      return [mm.filter((function(mm) {
        if ("xstate.assign" === mm.type) {
          xm = !0;
          var Hm = Object.assign({}, dm);
          return "function" == typeof mm.assignment ? Hm = mm.assignment(dm, Um) : Object.keys(mm.assignment).forEach((function(xm) {
            Hm[xm] = "function" == typeof mm.assignment[xm] ? mm.assignment[xm](dm, Um) : mm.assignment[xm]
          })), dm = Hm, !1
        }
        return !0
      })), dm, xm]
    }

    function WB(mm, Hm) {
      void 0 === Hm && (Hm = {});
      var Um = zB(VB(eB(mm.states[mm.initial].entry).map((function(mm) {
          return rB(mm, Hm.actions)
        })), mm.context, TB), 2),
        dm = Um[0],
        xm = Um[1],
        Am = {
          config: mm,
          _options: Hm,
          initialState: {
            value: mm.initial,
            actions: dm,
            context: xm,
            matches: gB(mm.initial)
          },
          transition: function(Hm, Um) {
            var dm, xm, Dm = "string" == typeof Hm ? {
                value: Hm,
                context: mm.context
              } : Hm,
              Bm = Dm.value,
              Pm = Dm.context,
              Lm = yB(Um),
              Fm = mm.states[Bm];
            if (Fm.on) {
              var hm = eB(Fm.on[Lm.type]);
              try {
                for (var bm = function(mm) {
                    var Hm = "function" == typeof Symbol && Symbol.iterator,
                      Um = Hm && mm[Hm],
                      dm = 0;
                    if (Um) return Um.call(mm);
                    if (mm && "number" == typeof mm.length) return {
                      next: function() {
                        return mm && dm >= mm.length && (mm = void 0), {
                          value: mm && mm[dm++],
                          done: !mm
                        }
                      }
                    };
                    throw new TypeError(Hm ? "Object is not iterable." : "Symbol.iterator is not defined.")
                  }(hm), am = bm.next(); !am.done; am = bm.next()) {
                  var km = am.value;
                  if (void 0 === km) return EB(Bm, Pm);
                  var Rm = "string" == typeof km ? {
                      target: km
                    } : km,
                    lm = Rm.target,
                    Im = Rm.actions,
                    Nm = void 0 === Im ? [] : Im,
                    sm = Rm.cond,
                    pm = void 0 === sm ? function() {
                      return !0
                    } : sm,
                    Mm = void 0 === lm,
                    Km = null != lm ? lm : Bm,
                    Qm = mm.states[Km];
                  if (pm(Pm, Lm)) {
                    var qm = zB(VB((Mm ? eB(Nm) : [].concat(Fm.exit, Nm, Qm.entry).filter((function(mm) {
                        return mm
                      }))).map((function(mm) {
                        return rB(mm, Am._options.actions)
                      })), Pm, Lm), 3),
                      cm = qm[0],
                      Xm = qm[1],
                      tm = qm[2],
                      jm = null != lm ? lm : Bm;
                    return {
                      value: jm,
                      context: Xm,
                      actions: cm,
                      changed: lm !== Bm || cm.length > 0 || tm,
                      matches: gB(jm)
                    }
                  }
                }
              } catch (uB) {
                dm = {
                  error: uB
                }
              } finally {
                try {
                  am && !am.done && (xm = bm.return) && xm.call(bm)
                } finally {
                  if (dm) throw dm.error
                }
              }
            }
            return EB(Bm, Pm)
          }
        };
      return Am
    }
    var OB = function(mm, Hm) {
      return mm.actions.forEach((function(Um) {
        var dm = Um.exec;
        return dm && dm(mm.context, Hm)
      }))
    };

    function fB(mm) {
      var Hm = mm.initialState,
        Um = JB.NotStarted,
        dm = new Set,
        xm = {
          _machine: mm,
          send: function(xm) {
            Um === JB.Running && (Hm = mm.transition(Hm, xm), OB(Hm, yB(xm)), dm.forEach((function(mm) {
              return mm(Hm)
            })))
          },
          subscribe: function(mm) {
            return dm.add(mm), mm(Hm), {
              unsubscribe: function() {
                return dm.delete(mm)
              }
            }
          },
          start: function(dm) {
            if (dm) {
              var Am = "object" == typeof dm ? dm : {
                context: mm.config.context,
                value: dm
              };
              Hm = {
                value: Am.value,
                actions: [],
                context: Am.context,
                matches: gB(Am.value)
              }
            }
            return Um = JB.Running, OB(Hm, TB), xm
          },
          stop: function() {
            return Um = JB.Stopped, dm.clear(), xm
          },
          get state() {
            return Hm
          },
          get status() {
            return Um
          }
        };
      return xm
    }

    function GB(mm, Hm) {
      let {
        getCastFn: Um,
        applyEventsSynchronously: dm,
        emitter: xm
      } = Hm;
      return fB(WB({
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
          castEvent: SB({
            lastPlayedEvent: (mm, Hm) => "CAST_EVENT" === Hm.type ? Hm.payload.event : mm.lastPlayedEvent
          }),
          recordTimeOffset: SB(((mm, Hm) => {
            let Um = mm.timeOffset;
            return "payload" in Hm && "timeOffset" in Hm.payload && (Um = Hm.payload.timeOffset), {
              ...mm,
              timeOffset: Um,
              baselineTime: mm.events[0].timestamp + Um
            }
          })),
          play(mm) {
            var Hm;
            const {
              timer: Am,
              events: Dm,
              baselineTime: Bm,
              lastPlayedEvent: Pm
            } = mm;
            Am.clear();
            for (const Um of Dm) oB(Um, Bm);
            const Lm = function(mm, Hm) {
              for (let Um = mm.length - 1; Um >= 0; Um--) {
                const dm = mm[Um];
                if (dm.type === ZD.Meta && dm.timestamp <= Hm) return mm.slice(Um)
              }
              return mm
            }(Dm, Bm);
            let Fm = null == Pm ? void 0 : Pm.timestamp;
            (null == Pm ? void 0 : Pm.type) === ZD.IncrementalSnapshot && Pm.data.source === CD.MouseMove && (Fm = Pm.timestamp + (null == (Hm = Pm.data.positions[0]) ? void 0 : Hm.timeOffset)), Bm < (Fm || 0) && xm.emit(uD.PlayBack);
            const hm = new Array;
            for (const dm of Lm)
              if (!(Fm && Fm < Bm && (dm.timestamp <= Fm || dm === Pm)))
                if (dm.timestamp < Bm) hm.push(dm);
                else {
                  const mm = Um(dm, !1);
                  Am.addAction({
                    doAction: () => {
                      mm()
                    },
                    delay: dm.delay
                  })
                } dm(hm), xm.emit(uD.Flush), Am.start()
          },
          pause(mm) {
            mm.timer.clear()
          },
          resetLastPlayedEvent: SB((mm => ({
            ...mm,
            lastPlayedEvent: null
          }))),
          startLive: SB({
            baselineTime: (mm, Hm) => (mm.timer.start(), "TO_LIVE" === Hm.type && Hm.payload.baselineTime ? Hm.payload.baselineTime : Date.now())
          }),
          addEvent: SB(((mm, Hm) => {
            const {
              baselineTime: dm,
              timer: xm,
              events: Am
            } = mm;
            if ("ADD_EVENT" === Hm.type) {
              const {
                event: mm
              } = Hm.payload;
              oB(mm, dm);
              let Dm = Am.length - 1;
              if (!Am[Dm] || Am[Dm].timestamp <= mm.timestamp) Am.push(mm);
              else {
                let Hm = -1,
                  Um = 0;
                for (; Um <= Dm;) {
                  const Hm = Math.floor((Um + Dm) / 2);
                  Am[Hm].timestamp <= mm.timestamp ? Um = Hm + 1 : Dm = Hm - 1
                } - 1 === Hm && (Hm = Um), Am.splice(Hm, 0, mm)
              }
              const Bm = mm.timestamp < dm,
                Pm = Um(mm, Bm);
              Bm ? Pm() : xm.isActive() && xm.addAction({
                doAction: () => {
                  Pm()
                },
                delay: mm.delay
              })
            }
            return {
              ...mm,
              events: Am
            }
          }))
        }
      }))
    }
    const wB = new Map;

    function YB(mm, Hm) {
      let Um = wB.get(mm);
      return Um || (Um = new Map, wB.set(mm, Um)), Um.has(Hm) || Um.set(Hm, []), Um.get(Hm)
    }

    function iB(mm, Hm, Um) {
      return async dm => {
        if (dm && "object" === typeof dm && "rr_type" in dm) {
          if (Um && (Um.isUnchanged = !1), "ImageBitmap" === dm.rr_type && "args" in dm) {
            const xm = await iB(mm, Hm, Um)(dm.args);
            return await createImageBitmap.apply(null, xm)
          }
          if ("index" in dm) {
            if (Um || null === Hm) return dm;
            const {
              rr_type: mm,
              index: xm
            } = dm;
            return YB(Hm, mm)[xm]
          }
          if ("args" in dm) {
            const {
              rr_type: xm,
              args: Am
            } = dm;
            return new(0, window[xm])(...await Promise.all(Am.map(iB(mm, Hm, Um))))
          }
          if ("base64" in dm) return function(mm) {
            var Hm, Um, dm, xm, Am, Dm = .75 * mm.length,
              Bm = mm.length,
              Pm = 0;
            "=" === mm[mm.length - 1] && (Dm--, "=" === mm[mm.length - 2] && Dm--);
            var Lm = new ArrayBuffer(Dm),
              Fm = new Uint8Array(Lm);
            for (Hm = 0; Hm < Bm; Hm += 4) Um = FB[mm.charCodeAt(Hm)], dm = FB[mm.charCodeAt(Hm + 1)], xm = FB[mm.charCodeAt(Hm + 2)], Am = FB[mm.charCodeAt(Hm + 3)], Fm[Pm++] = Um << 2 | dm >> 4, Fm[Pm++] = (15 & dm) << 4 | xm >> 2, Fm[Pm++] = (3 & xm) << 6 | 63 & Am;
            return Lm
          }(dm.base64);
          if ("src" in dm) {
            const Hm = mm.get(dm.src);
            if (Hm) return Hm;
            {
              const Hm = new Image;
              return Hm.src = dm.src, mm.set(dm.src, Hm), Hm
            }
          }
          if ("data" in dm && "Blob" === dm.rr_type) {
            const xm = await Promise.all(dm.data.map(iB(mm, Hm, Um)));
            return new Blob(xm, {
              type: dm.type
            })
          }
        } else if (Array.isArray(dm)) {
          return await Promise.all(dm.map(iB(mm, Hm, Um)))
        }
        return dm
      }
    }
    const mP = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject"];
    async function HP(mm) {
      let {
        mutation: Hm,
        target: Um,
        type: dm,
        imageMap: xm,
        errorHandler: Am
      } = mm;
      try {
        const mm = function(mm, Hm) {
          try {
            return Hm === zD.WebGL ? mm.getContext("webgl") || mm.getContext("experimental-webgl") : mm.getContext("webgl2")
          } catch (Um) {
            return null
          }
        }(Um, dm);
        if (!mm) return;
        if (Hm.setter) return void(mm[Hm.property] = Hm.args[0]);
        const Am = mm[Hm.property],
          Dm = await Promise.all(Hm.args.map(iB(xm, mm)));
        ! function(mm, Hm) {
          if (!(null == Hm ? void 0 : Hm.constructor)) return;
          const {
            name: Um
          } = Hm.constructor;
          if (!mP.includes(Um)) return;
          const dm = YB(mm, Um);
          dm.includes(Hm) || dm.push(Hm)
        }(mm, Am.apply(mm, Dm))
      } catch (Dm) {
        Am(Hm, Dm)
      }
    }
    async function UP(mm) {
      let {
        event: Hm,
        mutation: Um,
        target: dm,
        imageMap: xm,
        canvasEventMap: Am,
        errorHandler: Dm
      } = mm;
      try {
        const mm = Am.get(Hm) || Um,
          Bm = "commands" in mm ? mm.commands : [mm];
        if ([zD.WebGL, zD.WebGL2].includes(Um.type)) {
          for (let mm = 0; mm < Bm.length; mm++) {
            const Hm = Bm[mm];
            await HP({
              mutation: Hm,
              type: Um.type,
              target: dm,
              imageMap: xm,
              errorHandler: Dm
            })
          }
          return
        }
        await async function(mm) {
          let {
            event: Hm,
            mutations: Um,
            target: dm,
            imageMap: xm,
            errorHandler: Am
          } = mm;
          const Dm = dm.getContext("2d");
          if (!Dm) return void Am(Um[0], new Error("Canvas context is null"));
          const Bm = Um.map((async mm => Promise.all(mm.args.map(iB(xm, Dm)))));
          (await Promise.all(Bm)).forEach(((mm, dm) => {
            const Bm = Um[dm];
            try {
              if (Bm.setter) return void(Dm[Bm.property] = Bm.args[0]);
              const Um = Dm[Bm.property];
              "drawImage" === Bm.property && "string" === typeof Bm.args[0] ? (xm.get(Hm), Um.apply(Dm, Bm.args)) : Um.apply(Dm, mm)
            } catch (Pm) {
              Am(Bm, Pm)
            }
          }))
        }({
          event: Hm,
          mutations: Bm,
          target: dm,
          imageMap: xm,
          errorHandler: Dm
        })
      } catch (Bm) {
        Dm(Um, Bm)
      }
    }
    class dP {
      constructor(mm) {
        Am(this, "mediaMap", new Map), Am(this, "warn"), Am(this, "service"), Am(this, "speedService"), Am(this, "emitter"), Am(this, "getCurrentTime"), Am(this, "metadataCallbackMap", new Map), this.warn = mm.warn, this.service = mm.service, this.speedService = mm.speedService, this.emitter = mm.emitter, this.getCurrentTime = mm.getCurrentTime, this.emitter.on(uD.Start, this.start.bind(this)), this.emitter.on(uD.SkipStart, this.start.bind(this)), this.emitter.on(uD.Pause, this.pause.bind(this)), this.emitter.on(uD.Finish, this.pause.bind(this)), this.speedService.subscribe((() => {
          this.syncAllMediaElements()
        }))
      }
      syncAllMediaElements() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          pause: !1
        };
        this.mediaMap.forEach(((Hm, Um) => {
          this.syncTargetWithState(Um), mm.pause && Um.pause()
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
          time: Hm,
          target: Um,
          mediaState: dm
        } = mm;
        if (dm.isPlaying) {
          const mm = (Hm - dm.lastInteractionTimeOffset) / 1e3 * dm.playbackRate,
            xm = "duration" in Um && Um.duration;
          if (Number.isNaN(xm)) return void this.waitForMetadata(Um);
          let Am = dm.currentTimeAtLastInteraction + mm;
          Um.loop && !1 !== xm && (Am %= xm), Um.currentTime = Am
        } else Um.pause(), Um.currentTime = dm.currentTimeAtLastInteraction
      }
      waitForMetadata(mm) {
        if (this.metadataCallbackMap.has(mm)) return;
        if (!("addEventListener" in mm)) return;
        const Hm = () => {
          this.metadataCallbackMap.delete(mm);
          const Hm = this.mediaMap.get(mm);
          Hm && this.seekTo({
            time: this.getCurrentTime(),
            target: mm,
            mediaState: Hm
          })
        };
        this.metadataCallbackMap.set(mm, Hm), mm.addEventListener("loadedmetadata", Hm, {
          once: !0
        })
      }
      getMediaStateFromMutation(mm) {
        let {
          target: Hm,
          timeOffset: Um,
          mutation: dm
        } = mm;
        const xm = this.mediaMap.get(Hm),
          {
            type: Am,
            playbackRate: Dm,
            currentTime: Bm,
            muted: Pm,
            volume: Lm,
            loop: Fm
          } = dm;
        return {
          isPlaying: Am === JD.Play || Am !== JD.Pause && ((null == xm ? void 0 : xm.isPlaying) || null !== Hm.getAttribute("autoplay")),
          currentTimeAtLastInteraction: Bm ?? (null == xm ? void 0 : xm.currentTimeAtLastInteraction) ?? 0,
          lastInteractionTimeOffset: Um,
          playbackRate: Dm ?? (null == xm ? void 0 : xm.playbackRate) ?? 1,
          volume: Lm ?? (null == xm ? void 0 : xm.volume) ?? 1,
          muted: Pm ?? (null == xm ? void 0 : xm.muted) ?? null === Hm.getAttribute("muted"),
          loop: Fm ?? (null == xm ? void 0 : xm.loop) ?? null === Hm.getAttribute("loop")
        }
      }
      syncTargetWithState(mm) {
        const Hm = this.mediaMap.get(mm);
        if (!Hm) return;
        const {
          muted: Um,
          loop: dm,
          volume: xm,
          isPlaying: Am
        } = Hm, Dm = this.service.state.matches("paused"), Bm = Hm.playbackRate * this.speedService.state.context.timer.speed;
        try {
          this.seekTo({
            time: this.getCurrentTime(),
            target: mm,
            mediaState: Hm
          }), mm.volume !== xm && (mm.volume = xm), mm.muted = Um, mm.loop = dm, mm.playbackRate !== Bm && (mm.playbackRate = Bm), Am && !Dm ? mm.play() : mm.pause()
        } catch (Pm) {
          this.warn(`Failed to replay media interactions: ${Pm.message||Pm}`)
        }
      }
      addMediaElements(mm, Hm, Um) {
        if (!["AUDIO", "VIDEO"].includes(mm.nodeName)) return;
        const dm = mm,
          xm = Um.getMeta(dm);
        if (!xm || !("attributes" in xm)) return;
        const Am = this.service.state.matches("paused"),
          Dm = xm.attributes;
        let Bm = !1;
        Bm = Dm.rr_mediaState ? "played" === Dm.rr_mediaState : null !== dm.getAttribute("autoplay"), Bm && Am && dm.pause();
        let Pm = 1;
        "number" === typeof Dm.rr_mediaPlaybackRate && (Pm = Dm.rr_mediaPlaybackRate);
        let Lm = !1;
        Lm = "boolean" === typeof Dm.rr_mediaMuted ? Dm.rr_mediaMuted : null !== dm.getAttribute("muted");
        let Fm = !1;
        Fm = "boolean" === typeof Dm.rr_mediaLoop ? Dm.rr_mediaLoop : null !== dm.getAttribute("loop");
        let hm = 1;
        "number" === typeof Dm.rr_mediaVolume && (hm = Dm.rr_mediaVolume);
        let bm = 0;
        "number" === typeof Dm.rr_mediaCurrentTime && (bm = Dm.rr_mediaCurrentTime), this.mediaMap.set(dm, {
          isPlaying: Bm,
          currentTimeAtLastInteraction: bm,
          lastInteractionTimeOffset: Hm,
          playbackRate: Pm,
          volume: hm,
          muted: Lm,
          loop: Fm
        }), this.syncTargetWithState(dm)
      }
      mediaMutation(mm) {
        let {
          target: Hm,
          timeOffset: Um,
          mutation: dm
        } = mm;
        this.mediaMap.set(Hm, this.getMediaStateFromMutation({
          target: Hm,
          timeOffset: Um,
          mutation: dm
        })), this.syncTargetWithState(Hm)
      }
      isSupportedMediaElement(mm) {
        return ["AUDIO", "VIDEO"].includes(mm.nodeName)
      }
      reset() {
        this.mediaMap.clear()
      }
    }

    function xP(mm, Hm) {
      if ("DIALOG" !== mm.nodeName || mm instanceof dA) return;
      const Um = mm,
        dm = Um.open,
        xm = dm && Um.matches("dialog:modal"),
        Am = Um.getAttribute("rr_open_mode"),
        Dm = "string" === typeof(null == Hm ? void 0 : Hm.attributes.open) || "string" === typeof Um.getAttribute("open"),
        Bm = "modal" === Am;
      dm && !(xm && "non-modal" === Am || !xm && Bm) || (Um.isConnected ? (dm && Um.close(), Dm && (Bm ? Um.showModal() : Um.show())) : console.warn("dialog is not attached to the dom", Um))
    }

    function AP(mm, Hm) {
      if ("DIALOG" !== mm.nodeName || mm instanceof dA) return;
      const Um = mm;
      Um.isConnected ? null === Hm.attributes.open && (Um.removeAttribute("open"), Um.removeAttribute("rr_open_mode")) : console.warn("dialog is not attached to the dom", Um)
    }
    const DP = function(mm) {
        return {
          all: mm = mm || new Map,
          on: function(Hm, Um) {
            var dm = mm.get(Hm);
            dm ? dm.push(Um) : mm.set(Hm, [Um])
          },
          off: function(Hm, Um) {
            var dm = mm.get(Hm);
            dm && (Um ? dm.splice(dm.indexOf(Um) >>> 0, 1) : mm.set(Hm, []))
          },
          emit: function(Hm, Um) {
            var dm = mm.get(Hm);
            dm && dm.slice().map((function(mm) {
              mm(Um)
            })), (dm = mm.get("*")) && dm.slice().map((function(mm) {
              mm(Hm, Um)
            }))
          }
        }
      },
      BP = "[replayer]",
      PP = {
        duration: 500,
        lineCap: "round",
        lineWidth: 3,
        strokeStyle: "red"
      };

    function LP(mm) {
      return mm.type == ZD.IncrementalSnapshot && (mm.data.source == CD.TouchMove || mm.data.source == CD.MouseInteraction && mm.data.type == nD.TouchStart)
    }
    class FP {
      constructor(mm, Hm) {
        var Um = this;
        if (Am(this, "wrapper"), Am(this, "iframe"), Am(this, "UNSAFE_replayCanvas", !1), Am(this, "service"), Am(this, "speedService"), Am(this, "config"), Am(this, "usingVirtualDom", !1), Am(this, "virtualDom", new cA), Am(this, "mouse"), Am(this, "mouseTail", null), Am(this, "tailPositions", []), Am(this, "emitter", DP()), Am(this, "nextUserInteractionEvent"), Am(this, "legacy_missingNodeRetryMap", {}), Am(this, "cache", YU()), Am(this, "imageMap", new Map), Am(this, "canvasEventMap", new Map), Am(this, "mirror", Xm()), Am(this, "styleMirror", new cD), Am(this, "mediaManager"), Am(this, "firstFullSnapshot", null), Am(this, "newDocumentQueue", []), Am(this, "mousePos", null), Am(this, "touchActive", null), Am(this, "lastMouseDownEvent", null), Am(this, "lastHoveredRootNode"), Am(this, "lastSelectionData", null), Am(this, "constructedStyleMutations", []), Am(this, "adoptedStyleSheets", []), Am(this, "handleResize", (mm => {
            this.iframe.style.display = "inherit";
            for (const Hm of [this.mouseTail, this.iframe]) Hm && (Hm.setAttribute("width", String(mm.width)), Hm.setAttribute("height", String(mm.height)))
          })), Am(this, "applyEventsSynchronously", (mm => {
            for (const Hm of mm) {
              switch (Hm.type) {
                case ZD.DomContentLoaded:
                case ZD.Load:
                  continue;
                case ZD.FullSnapshot:
                case ZD.Meta:
                case ZD.Plugin:
                case ZD.IncrementalSnapshot:
              }
              this.getCastFn(Hm, !0)()
            }
          })), Am(this, "getCastFn", (function(mm) {
            let Hm, dm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            switch (mm.type) {
              case ZD.DomContentLoaded:
              case ZD.Load:
                break;
              case ZD.Custom:
                Hm = () => {
                  Um.emitter.emit(uD.CustomEvent, mm)
                };
                break;
              case ZD.Meta:
                Hm = () => Um.emitter.emit(uD.Resize, {
                  width: mm.data.width,
                  height: mm.data.height
                });
                break;
              case ZD.FullSnapshot:
                Hm = () => {
                  var Hm;
                  if (Um.firstFullSnapshot) {
                    if (Um.firstFullSnapshot === mm) return void(Um.firstFullSnapshot = !0)
                  } else Um.firstFullSnapshot = !0;
                  Um.mediaManager.reset(), Um.styleMirror.reset(), Um.rebuildFullSnapshot(mm, dm), null == (Hm = Um.iframe.contentWindow) || Hm.scrollTo(mm.data.initialOffset)
                };
                break;
              case ZD.IncrementalSnapshot:
                Hm = () => {
                  if (Um.applyIncremental(mm, dm), !dm && (mm === Um.nextUserInteractionEvent && (Um.nextUserInteractionEvent = null, Um.backToNormal()), Um.config.skipInactive && !Um.nextUserInteractionEvent)) {
                    for (const Hm of Um.service.state.context.events)
                      if (!(Hm.timestamp <= mm.timestamp) && Um.isUserInteraction(Hm)) {
                        Hm.delay - mm.delay > Um.config.inactivePeriodThreshold * Um.speedService.state.context.timer.speed && (Um.nextUserInteractionEvent = Hm);
                        break
                      } if (Um.nextUserInteractionEvent) {
                      const Hm = Um.nextUserInteractionEvent.delay - mm.delay,
                        dm = {
                          speed: Math.min(Math.round(Hm / 5e3), Um.config.maxSpeed)
                        };
                      Um.speedService.send({
                        type: "FAST_FORWARD",
                        payload: dm
                      }), Um.emitter.emit(uD.SkipStart, dm)
                    }
                  }
                }
            }
            return () => {
              Hm && Hm();
              for (const Hm of Um.config.plugins || []) Hm.handler && Hm.handler(mm, dm, {
                replayer: Um
              });
              Um.service.send({
                type: "CAST_EVENT",
                payload: {
                  event: mm
                }
              });
              const xm = Um.service.state.context.events.length - 1;
              if (!Um.config.liveMode && mm === Um.service.state.context.events[xm]) {
                const Hm = () => {
                  xm < Um.service.state.context.events.length - 1 || (Um.backToNormal(), Um.service.send("END"), Um.emitter.emit(uD.Finish))
                };
                let dm = 50;
                mm.type === ZD.IncrementalSnapshot && mm.data.source === CD.MouseMove && mm.data.positions.length && (dm += Math.max(0, -mm.data.positions[0].timeOffset)), setTimeout(Hm, dm)
              }
              Um.emitter.emit(uD.EventCast, mm)
            }
          })), !(null == Hm ? void 0 : Hm.liveMode) && mm.length < 2) throw new Error("Replayer need at least 2 events.");
        const dm = {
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
          mouseTail: PP,
          useVirtualDom: !0,
          logger: console
        };
        this.config = Object.assign({}, dm, Hm), this.handleResize = this.handleResize.bind(this), this.getCastFn = this.getCastFn.bind(this), this.applyEventsSynchronously = this.applyEventsSynchronously.bind(this), this.emitter.on(uD.Resize, this.handleResize), this.setupDom();
        for (const Am of this.config.plugins || []) Am.getMirror && Am.getMirror({
          nodeMirror: this.mirror
        });
        this.emitter.on(uD.Flush, (() => {
          if (this.usingVirtualDom) {
            const Um = {
              mirror: this.mirror,
              applyCanvas: (mm, Hm, Um) => {
                UP({
                  event: mm,
                  mutation: Hm,
                  target: Um,
                  imageMap: this.imageMap,
                  canvasEventMap: this.canvasEventMap,
                  errorHandler: this.warnCanvasMutationFailed.bind(this)
                })
              },
              applyInput: this.applyInput.bind(this),
              applyScroll: this.applyScroll.bind(this),
              applyStyleSheetMutation: (mm, Hm) => {
                mm.source === CD.StyleSheetRule ? this.applyStyleSheetRule(mm, Hm) : mm.source === CD.StyleDeclaration && this.applyStyleDeclaration(mm, Hm)
              },
              afterAppend: (mm, Hm) => {
                for (const Um of this.config.plugins || []) Um.onBuild && Um.onBuild(mm, {
                  id: Hm,
                  replayer: this
                })
              }
            };
            if (this.iframe.contentDocument) try {
              pA(this.iframe.contentDocument, this.virtualDom, Um, this.virtualDom.mirror)
            } catch (mm) {
              this.warn(mm)
            }
            if (this.virtualDom.destroyTree(), this.usingVirtualDom = !1, Object.keys(this.legacy_missingNodeRetryMap).length)
              for (const mm in this.legacy_missingNodeRetryMap) try {
                const Hm = this.legacy_missingNodeRetryMap[mm],
                  dm = KA(Hm.node, this.mirror, this.virtualDom.mirror);
                pA(dm, Hm.node, Um, this.virtualDom.mirror), Hm.node = dm
              } catch (Hm) {
                this.warn(Hm)
              }
            this.constructedStyleMutations.forEach((mm => {
              this.applyStyleSheetMutation(mm)
            })), this.constructedStyleMutations = [], this.adoptedStyleSheets.forEach((mm => {
              this.applyAdoptedStyleSheet(mm)
            })), this.adoptedStyleSheets = []
          }
          if (this.mousePos && (this.moveAndHover(this.mousePos.x, this.mousePos.y, this.mousePos.id, !0, this.mousePos.debugData), this.mousePos = null), !0 === this.touchActive ? this.mouse.classList.add("touch-active") : !1 === this.touchActive && this.mouse.classList.remove("touch-active"), this.touchActive = null, this.lastMouseDownEvent) {
            const [mm, Hm] = this.lastMouseDownEvent;
            mm.dispatchEvent(Hm)
          }
          this.lastMouseDownEvent = null, this.lastSelectionData && (this.applySelection(this.lastSelectionData), this.lastSelectionData = null)
        })), this.emitter.on(uD.PlayBack, (() => {
          this.firstFullSnapshot = null, this.mirror.reset(), this.styleMirror.reset(), this.mediaManager.reset()
        }));
        const xm = new nB([], {
          speed: this.config.speed
        });
        this.service = GB({
          events: mm.map((mm => Hm && Hm.unpackFn ? Hm.unpackFn(mm) : mm)).sort(((mm, Hm) => mm.timestamp - Hm.timestamp)),
          timer: xm,
          timeOffset: 0,
          baselineTime: 0,
          lastPlayedEvent: null
        }, {
          getCastFn: this.getCastFn,
          applyEventsSynchronously: this.applyEventsSynchronously,
          emitter: this.emitter
        }), this.service.start(), this.service.subscribe((mm => {
          this.emitter.emit(uD.StateChange, {
            player: mm
          })
        })), this.speedService = fB(WB({
          id: "speed",
          context: {
            normalSpeed: -1,
            timer: xm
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
            setSpeed: (mm, Hm) => {
              "payload" in Hm && mm.timer.setSpeed(Hm.payload.speed)
            },
            recordSpeed: SB({
              normalSpeed: mm => mm.timer.speed
            }),
            restoreSpeed: mm => {
              mm.timer.setSpeed(mm.normalSpeed)
            }
          }
        })), this.speedService.start(), this.speedService.subscribe((mm => {
          this.emitter.emit(uD.StateChange, {
            speed: mm
          })
        })), this.mediaManager = new dP({
          warn: this.warn.bind(this),
          service: this.service,
          speedService: this.speedService,
          emitter: this.emitter,
          getCurrentTime: this.getCurrentTime.bind(this)
        });
        const Dm = this.service.state.context.events.find((mm => mm.type === ZD.Meta)),
          Bm = this.service.state.context.events.find((mm => mm.type === ZD.FullSnapshot));
        if (Dm) {
          const {
            width: mm,
            height: Hm
          } = Dm.data;
          setTimeout((() => {
            this.emitter.emit(uD.Resize, {
              width: mm,
              height: Hm
            })
          }), 0)
        }
        Bm && setTimeout((() => {
          var mm;
          this.firstFullSnapshot || (this.firstFullSnapshot = Bm, this.rebuildFullSnapshot(Bm), null == (mm = this.iframe.contentWindow) || mm.scrollTo(Bm.data.initialOffset))
        }), 1), this.service.state.context.events.find(LP) && this.mouse.classList.add("touch-device")
      }
      get timer() {
        return this.service.state.context.timer
      }
      on(mm, Hm) {
        return this.emitter.on(mm, Hm), this
      }
      off(mm, Hm) {
        return this.emitter.off(mm, Hm), this
      }
      setConfig(mm) {
        Object.keys(mm).forEach((Hm => {
          mm[Hm], this.config[Hm] = mm[Hm]
        })), this.config.skipInactive || this.backToNormal(), "undefined" !== typeof mm.speed && this.speedService.send({
          type: "SET_SPEED",
          payload: {
            speed: mm.speed
          }
        }), "undefined" !== typeof mm.mouseTail && (!1 === mm.mouseTail ? this.mouseTail && (this.mouseTail.style.display = "none") : (this.mouseTail || (this.mouseTail = document.createElement("canvas"), this.mouseTail.width = Number.parseFloat(this.iframe.width), this.mouseTail.height = Number.parseFloat(this.iframe.height), this.mouseTail.classList.add("replayer-mouse-tail"), this.wrapper.insertBefore(this.mouseTail, this.iframe)), this.mouseTail.style.display = "inherit"))
      }
      getMetaData() {
        const mm = this.service.state.context.events[0],
          Hm = this.service.state.context.events[this.service.state.context.events.length - 1];
        return {
          startTime: mm.timestamp,
          endTime: Hm.timestamp,
          totalTime: Hm.timestamp - mm.timestamp
        }
      }
      getCurrentTime() {
        return this.config.liveMode && this.timer.updateLiveTime(), this.timer.timeOffset + this.getTimeOffset()
      }
      getTimeOffset() {
        const {
          baselineTime: mm,
          events: Hm
        } = this.service.state.context;
        return mm - Hm[0].timestamp
      }
      getMirror() {
        return this.mirror
      }
      play() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        var Hm, Um;
        this.service.state.matches("paused") || this.service.send({
          type: "PAUSE"
        }), this.service.send({
          type: "PLAY",
          payload: {
            timeOffset: mm
          }
        }), null == (Um = null == (Hm = this.iframe.contentDocument) ? void 0 : Hm.getElementsByTagName("html")[0]) || Um.classList.remove("rrweb-paused"), this.emitter.emit(uD.Start)
      }
      pause(mm) {
        var Hm, Um;
        void 0 === mm && this.service.state.matches("playing") && this.service.send({
          type: "PAUSE"
        }), "number" === typeof mm && (this.play(mm), this.service.send({
          type: "PAUSE"
        })), null == (Um = null == (Hm = this.iframe.contentDocument) ? void 0 : Hm.getElementsByTagName("html")[0]) || Um.classList.add("rrweb-paused"), this.emitter.emit(uD.Pause)
      }
      resume() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        this.warn("The 'resume' was deprecated in 1.0. Please use 'play' method which has the same interface."), this.play(mm), this.emitter.emit(uD.Resume)
      }
      destroy() {
        this.pause(), this.mirror.reset(), this.styleMirror.reset(), this.mediaManager.reset(), this.config.root.removeChild(this.wrapper), this.emitter.emit(uD.Destroy)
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
        const Hm = this.config.unpackFn ? this.config.unpackFn(mm) : mm;
        LP(Hm) && this.mouse.classList.add("touch-device"), Promise.resolve().then((() => this.service.send({
          type: "ADD_EVENT",
          payload: {
            event: Hm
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
        this.cache = YU()
      }
      setupDom() {
        this.wrapper = document.createElement("div"), this.wrapper.classList.add("replayer-wrapper"), this.config.root.appendChild(this.wrapper), this.mouse = document.createElement("div"), this.mouse.classList.add("replayer-mouse"), this.wrapper.appendChild(this.mouse), !1 !== this.config.mouseTail && (this.mouseTail = document.createElement("canvas"), this.mouseTail.classList.add("replayer-mouse-tail"), this.mouseTail.style.display = "inherit", this.wrapper.appendChild(this.mouseTail)), this.config.UNSAFE_replayCanvas ? (this.iframe = document.createElement("iframe"), this.iframe.setAttribute("sandbox", "allow-same-origin allow-scripts"), this.wrapper.appendChild(this.iframe), this.UNSAFE_replayCanvas = !0) : (this.iframe = function(mm) {
          var Hm;
          if (!mm.root.isConnected) throw new Error(iU);
          const Um = mm.root.ownerDocument.createElement("iframe");
          for (const [xm, Am] of Object.entries(mm.iframeAttributes || {})) "sandbox" !== xm && Um.setAttribute(xm, Am);
          Um.setAttribute("sandbox", "allow-same-origin"), mm.root.appendChild(Um);
          const dm = Um.contentDocument;
          if (!dm || !Um.contentWindow) throw null == (Hm = Um.parentNode) || Hm.removeChild(Um), new Error(iU);
          return md.add(dm), Um
        }({
          root: this.wrapper
        }), this.UNSAFE_replayCanvas = !1), this.iframe.style.display = "none", this.disableInteract(), this.iframe.contentWindow && this.iframe.contentDocument && (CB(this.iframe.contentWindow, this.iframe.contentDocument), RD(this.iframe.contentWindow))
      }
      rebuildFullSnapshot(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (!this.iframe.contentDocument) return this.warn("Looks like your replayer has been destroyed.");
        Object.keys(this.legacy_missingNodeRetryMap).length && this.warn("Found unresolved missing node map", this.legacy_missingNodeRetryMap), this.legacy_missingNodeRetryMap = {};
        const Um = [],
          dm = new Set,
          xm = (Hm, xm) => {
            if ("DIALOG" === Hm.nodeName && dm.add(Hm), this.collectIframeAndAttachDocument(Um, Hm), this.mediaManager.isSupportedMediaElement(Hm)) {
              const {
                events: Um
              } = this.service.state.context;
              this.mediaManager.addMediaElements(Hm, mm.timestamp - Um[0].timestamp, this.mirror)
            }
            for (const mm of this.config.plugins || []) mm.onBuild && mm.onBuild(Hm, {
              id: xm,
              replayer: this
            })
          };
        this.usingVirtualDom && (this.virtualDom.destroyTree(), this.usingVirtualDom = !1), this.mirror.reset(), Ad(mm.data.node, {
          doc: this.iframe.contentDocument,
          afterAppend: xm,
          cache: this.cache,
          mirror: this.mirror,
          UNSAFE_allowUnprotectedRebuild: this.UNSAFE_replayCanvas
        }), xm(this.iframe.contentDocument, mm.data.node.id);
        for (const {
            mutationInQueue: Bm,
            builtNode: Pm
          }
          of Um) this.attachDocumentToIframe(Bm, Pm), this.newDocumentQueue = this.newDocumentQueue.filter((mm => mm !== Bm));
        const {
          documentElement: Am,
          head: Dm
        } = this.iframe.contentDocument;
        this.insertStyleRules(Am, Dm), dm.forEach((mm => xP(mm))), this.service.state.matches("playing") || this.iframe.contentDocument.getElementsByTagName("html")[0].classList.add("rrweb-paused"), this.emitter.emit(uD.FullsnapshotRebuilded, mm), Hm || this.waitForStylesheetLoad(), this.config.UNSAFE_replayCanvas && this.preloadAllImages()
      }
      insertStyleRules(mm, Hm) {
        var Um;
        const dm = (xm = this.config.blockClass, [`.${xm} { background: currentColor }`, "noscript { display: none !important; }"]).concat(this.config.insertStyleRules);
        var xm;
        if (this.config.pauseAnimation && dm.push("html.rrweb-paused *, html.rrweb-paused *:before, html.rrweb-paused *:after { animation-play-state: paused !important; }"), dm.length)
          if (this.usingVirtualDom) {
            const Um = this.virtualDom.createElement("style");
            this.virtualDom.mirror.add(Um, SA(Um, this.virtualDom.unserializedId)), mm.insertBefore(Um, Hm), Um.rules.push({
              source: CD.StyleSheetRule,
              adds: dm.map(((mm, Hm) => ({
                rule: mm,
                index: Hm
              })))
            })
          } else {
            const xm = document.createElement("style");
            mm.insertBefore(xm, Hm);
            for (let mm = 0; mm < dm.length; mm++) null == (Um = xm.sheet) || Um.insertRule(dm[mm], mm)
          }
      }
      attachDocumentToIframe(mm, Hm) {
        const Um = this.usingVirtualDom ? this.virtualDom.mirror : this.mirror,
          dm = [],
          xm = new Set,
          Am = (mm, Am) => {
            "DIALOG" === mm.nodeName && xm.add(mm), this.collectIframeAndAttachDocument(dm, mm);
            const Dm = Um.getMeta(mm);
            if ((null == Dm ? void 0 : Dm.type) === TD.Element && "HTML" === (null == Dm ? void 0 : Dm.tagName.toUpperCase())) {
              const {
                documentElement: mm,
                head: Um
              } = Hm.contentDocument;
              this.insertStyleRules(mm, Um)
            }
            if (!this.usingVirtualDom)
              for (const Hm of this.config.plugins || []) Hm.onBuild && Hm.onBuild(mm, {
                id: Am,
                replayer: this
              })
          };
        xd(mm.node, {
          doc: Hm.contentDocument,
          mirror: Um,
          hackCss: !0,
          skipChild: !1,
          afterAppend: Am,
          cache: this.cache
        }), Am(Hm.contentDocument, mm.node.id);
        for (const {
            mutationInQueue: Dm,
            builtNode: Bm
          }
          of dm) this.attachDocumentToIframe(Dm, Bm), this.newDocumentQueue = this.newDocumentQueue.filter((mm => mm !== Dm));
        xm.forEach((mm => xP(mm)))
      }
      collectIframeAndAttachDocument(mm, Hm) {
        if (ND(Hm, this.mirror)) {
          const Um = this.newDocumentQueue.find((mm => mm.parentId === this.mirror.getId(Hm)));
          Um && mm.push({
            mutationInQueue: Um,
            builtNode: Hm
          })
        }
      }
      waitForStylesheetLoad() {
        var mm;
        const Hm = null == (mm = this.iframe.contentDocument) ? void 0 : mm.head;
        if (Hm) {
          const mm = new Set;
          let Um, dm = this.service.state;
          const xm = () => {
            dm = this.service.state
          };
          this.emitter.on(uD.Start, xm), this.emitter.on(uD.Pause, xm);
          const Am = () => {
            this.emitter.off(uD.Start, xm), this.emitter.off(uD.Pause, xm)
          };
          Hm.querySelectorAll('link[rel="stylesheet"]').forEach((Hm => {
            Hm.sheet || (mm.add(Hm), Hm.addEventListener("load", (() => {
              mm.delete(Hm), 0 === mm.size && -1 !== Um && (dm.matches("playing") && this.play(this.getCurrentTime()), this.emitter.emit(uD.LoadStylesheetEnd), Um && clearTimeout(Um), Am())
            })))
          })), mm.size > 0 && (this.service.send({
            type: "PAUSE"
          }), this.emitter.emit(uD.LoadStylesheetStart), Um = setTimeout((() => {
            dm.matches("playing") && this.play(this.getCurrentTime()), Um = -1, Am()
          }), this.config.loadTimeout))
        }
      }
      async preloadAllImages() {
        const mm = [];
        for (const Hm of this.service.state.context.events)
          if (Hm.type === ZD.IncrementalSnapshot && Hm.data.source === CD.CanvasMutation) {
            mm.push(this.deserializeAndPreloadCanvasEvents(Hm.data, Hm));
            ("commands" in Hm.data ? Hm.data.commands : [Hm.data]).forEach((mm => {
              this.preloadImages(mm, Hm)
            }))
          } return Promise.all(mm)
      }
      preloadImages(mm, Hm) {
        if ("drawImage" === mm.property && "string" === typeof mm.args[0] && !this.imageMap.has(Hm)) {
          const mm = document.createElement("canvas"),
            Hm = mm.getContext("2d"),
            Um = null == Hm ? void 0 : Hm.createImageData(mm.width, mm.height);
          null == Hm || Hm.putImageData(Um, 0, 0)
        }
      }
      async deserializeAndPreloadCanvasEvents(mm, Hm) {
        if (!this.canvasEventMap.has(Hm)) {
          const Um = {
            isUnchanged: !0
          };
          if ("commands" in mm) {
            const dm = await Promise.all(mm.commands.map((async mm => {
              const Hm = await Promise.all(mm.args.map(iB(this.imageMap, null, Um)));
              return {
                ...mm,
                args: Hm
              }
            })));
            !1 === Um.isUnchanged && this.canvasEventMap.set(Hm, {
              ...mm,
              commands: dm
            })
          } else {
            const dm = await Promise.all(mm.args.map(iB(this.imageMap, null, Um)));
            !1 === Um.isUnchanged && this.canvasEventMap.set(Hm, {
              ...mm,
              args: dm
            })
          }
        }
      }
      applyIncremental(mm, Hm) {
        var Um, dm, xm;
        const {
          data: Am
        } = mm;
        switch (Am.source) {
          case CD.Mutation:
            try {
              this.applyMutation(Am, Hm)
            } catch (Dm) {
              this.warn(`Exception in mutation ${Dm.message||Dm}`, Am)
            }
            break;
          case CD.Drag:
          case CD.TouchMove:
          case CD.MouseMove:
            if (Hm) {
              const mm = Am.positions[Am.positions.length - 1];
              this.mousePos = {
                x: mm.x,
                y: mm.y,
                id: mm.id,
                debugData: Am
              }
            } else Am.positions.forEach((Um => {
              const dm = {
                doAction: () => {
                  this.moveAndHover(Um.x, Um.y, Um.id, Hm, Am)
                },
                delay: Um.timeOffset + mm.timestamp - this.service.state.context.baselineTime
              };
              this.timer.addAction(dm)
            })), this.timer.addAction({
              doAction() {},
              delay: mm.delay - (null == (Um = Am.positions[0]) ? void 0 : Um.timeOffset)
            });
            break;
          case CD.MouseInteraction: {
            if (-1 === Am.id) break;
            const mm = new Event(jm(nD[Am.type])),
              Um = this.mirror.getNode(Am.id);
            if (!Um) return this.debugNodeNotFound(Am, Am.id);
            this.emitter.emit(uD.MouseInteraction, {
              type: Am.type,
              target: Um
            });
            const {
              triggerFocus: dm
            } = this.config;
            switch (Am.type) {
              case nD.Blur:
                "blur" in Um && Um.blur();
                break;
              case nD.Focus:
                dm && Um.focus && Um.focus({
                  preventScroll: !0
                });
                break;
              case nD.Click:
              case nD.TouchStart:
              case nD.TouchEnd:
              case nD.MouseDown:
              case nD.MouseUp:
                Hm ? (Am.type === nD.TouchStart ? this.touchActive = !0 : Am.type === nD.TouchEnd && (this.touchActive = !1), Am.type === nD.MouseDown ? this.lastMouseDownEvent = [Um, mm] : Am.type === nD.MouseUp && (this.lastMouseDownEvent = null), this.mousePos = {
                  x: Am.x || 0,
                  y: Am.y || 0,
                  id: Am.id,
                  debugData: Am
                }) : (Am.type === nD.TouchStart && (this.tailPositions.length = 0), this.moveAndHover(Am.x || 0, Am.y || 0, Am.id, Hm, Am), Am.type === nD.Click ? (this.mouse.classList.remove("active"), this.mouse.offsetWidth, this.mouse.classList.add("active")) : Am.type === nD.TouchStart ? (this.mouse.offsetWidth, this.mouse.classList.add("touch-active")) : Am.type === nD.TouchEnd ? this.mouse.classList.remove("touch-active") : Um.dispatchEvent(mm));
                break;
              case nD.TouchCancel:
                Hm ? this.touchActive = !1 : this.mouse.classList.remove("touch-active");
                break;
              default:
                Um.dispatchEvent(mm)
            }
            break
          }
          case CD.Scroll:
            if (-1 === Am.id) break;
            if (this.usingVirtualDom) {
              const mm = this.virtualDom.mirror.getNode(Am.id);
              if (!mm) return this.debugNodeNotFound(Am, Am.id);
              mm.scrollData = Am;
              break
            }
            this.applyScroll(Am, Hm);
            break;
          case CD.ViewportResize:
            this.emitter.emit(uD.Resize, {
              width: Am.width,
              height: Am.height
            });
            break;
          case CD.Input:
            if (-1 === Am.id) break;
            if (this.usingVirtualDom) {
              const mm = this.virtualDom.mirror.getNode(Am.id);
              if (!mm) return this.debugNodeNotFound(Am, Am.id);
              mm.inputData = Am;
              break
            }
            this.applyInput(Am);
            break;
          case CD.MediaInteraction: {
            const Hm = this.usingVirtualDom ? this.virtualDom.mirror.getNode(Am.id) : this.mirror.getNode(Am.id);
            if (!Hm) return this.debugNodeNotFound(Am, Am.id);
            const Um = Hm,
              {
                events: dm
              } = this.service.state.context;
            this.mediaManager.mediaMutation({
              target: Um,
              timeOffset: mm.timestamp - dm[0].timestamp,
              mutation: Am
            });
            break
          }
          case CD.StyleSheetRule:
          case CD.StyleDeclaration:
            this.usingVirtualDom ? Am.styleId ? this.constructedStyleMutations.push(Am) : Am.id && (null == (dm = this.virtualDom.mirror.getNode(Am.id)) || dm.rules.push(Am)) : this.applyStyleSheetMutation(Am);
            break;
          case CD.CanvasMutation:
            if (!this.config.UNSAFE_replayCanvas) return;
            if (this.usingVirtualDom) {
              const Hm = this.virtualDom.mirror.getNode(Am.id);
              if (!Hm) return this.debugNodeNotFound(Am, Am.id);
              Hm.canvasMutations.push({
                event: mm,
                mutation: Am
              })
            } else {
              const Hm = this.mirror.getNode(Am.id);
              if (!Hm) return this.debugNodeNotFound(Am, Am.id);
              UP({
                event: mm,
                mutation: Am,
                target: Hm,
                imageMap: this.imageMap,
                canvasEventMap: this.canvasEventMap,
                errorHandler: this.warnCanvasMutationFailed.bind(this)
              })
            }
            break;
          case CD.Font:
            try {
              const mm = new FontFace(Am.family, Am.buffer ? new Uint8Array(JSON.parse(Am.fontSource)) : Am.fontSource, Am.descriptors);
              null == (xm = this.iframe.contentDocument) || xm.fonts.add(mm)
            } catch (Dm) {
              this.warn(Dm)
            }
            break;
          case CD.Selection:
            if (Hm) {
              this.lastSelectionData = Am;
              break
            }
            this.applySelection(Am);
            break;
          case CD.AdoptedStyleSheet:
            this.usingVirtualDom ? this.adoptedStyleSheets.push(Am) : this.applyAdoptedStyleSheet(Am)
        }
      }
      applyMutation(mm, Hm) {
        if (this.config.useVirtualDom && !this.usingVirtualDom && Hm && (this.usingVirtualDom = !0, TA(this.iframe.contentDocument, this.mirror, this.virtualDom), Object.keys(this.legacy_missingNodeRetryMap).length))
          for (const Pm in this.legacy_missingNodeRetryMap) try {
            const mm = this.legacy_missingNodeRetryMap[Pm],
              Hm = uA(mm.node, this.virtualDom, this.mirror);
            Hm && (mm.node = Hm)
          } catch (Bm) {
            this.warn(Bm)
          }
        const Um = this.usingVirtualDom ? this.virtualDom.mirror : this.mirror;
        mm.removes = mm.removes.filter((Hm => !!Um.getNode(Hm.id) || (this.warnNodeNotFound(mm, Hm.id), !1))), mm.removes.forEach((Hm => {
          var dm;
          const xm = Um.getNode(Hm.id);
          if (!xm) return;
          let Am = Um.getNode(Hm.parentId);
          if (!Am) return this.warnNodeNotFound(mm, Hm.parentId);
          if (Hm.isShadow && MD(Am) && (Am = Am.shadowRoot), Um.removeNodeFromMap(xm), Am) try {
            Am.removeChild(xm), this.usingVirtualDom && "#text" === xm.nodeName && "STYLE" === Am.nodeName && (null == (dm = Am.rules) ? void 0 : dm.length) > 0 && (Am.rules = [])
          } catch (Bm) {
            if (!(Bm instanceof DOMException)) throw Bm;
            this.warn("parent could not remove child in mutation", Am, xm, mm)
          }
        }));
        const dm = {
            ...this.legacy_missingNodeRetryMap
          },
          xm = [],
          Am = mm => {
            var Hm, Am;
            if (!this.iframe.contentDocument) return this.warn("Looks like your replayer has been destroyed.");
            let Dm = Um.getNode(mm.parentId);
            if (!Dm) return mm.node.type === TD.Document ? this.newDocumentQueue.push(mm) : xm.push(mm);
            mm.node.isShadow && (MD(Dm) || Dm.attachShadow({
              mode: "open"
            }), Dm = Dm.shadowRoot);
            let Bm = null,
              Pm = null;
            if (mm.previousId && (Bm = Um.getNode(mm.previousId)), mm.nextId && (Pm = Um.getNode(mm.nextId)), (mm => {
                let Hm = null;
                return mm.nextId && (Hm = Um.getNode(mm.nextId)), null !== mm.nextId && void 0 !== mm.nextId && -1 !== mm.nextId && !Hm
              })(mm)) return xm.push(mm);
            if (mm.node.rootId && !Um.getNode(mm.node.rootId)) return;
            const Lm = mm.node.rootId ? Um.getNode(mm.node.rootId) : this.usingVirtualDom ? this.virtualDom : this.iframe.contentDocument;
            if (ND(Dm, Um)) return void this.attachDocumentToIframe(mm, Dm);
            const Fm = (mm, Hm) => {
                if (!this.usingVirtualDom) {
                  xP(mm);
                  for (const Um of this.config.plugins || []) Um.onBuild && Um.onBuild(mm, {
                    id: Hm,
                    replayer: this
                  })
                }
              },
              hm = xd(mm.node, {
                doc: Lm,
                mirror: Um,
                skipChild: !0,
                hackCss: !0,
                cache: this.cache,
                afterAppend: Fm
              });
            if (-1 === mm.previousId || -1 === mm.nextId) return void(dm[mm.node.id] = {
              node: hm,
              mutation: mm
            });
            const bm = Um.getMeta(Dm);
            if (bm && bm.type === TD.Element && mm.node.type === TD.Text) {
              const mm = Array.isArray(Dm.childNodes) ? Dm.childNodes : Array.from(Dm.childNodes);
              if ("textarea" === bm.tagName)
                for (const Hm of mm) Hm.nodeType === Dm.TEXT_NODE && Dm.removeChild(Hm);
              else if ("style" === bm.tagName && 1 === mm.length)
                for (const Hm of mm) Hm.nodeType !== Dm.TEXT_NODE || Um.hasNode(Hm) || (hm.textContent = Hm.textContent, Dm.removeChild(Hm))
            } else if ((null == bm ? void 0 : bm.type) === TD.Document) {
              const Um = Dm;
              mm.node.type === TD.DocumentType && (null == (Hm = Um.childNodes[0]) ? void 0 : Hm.nodeType) === Node.DOCUMENT_TYPE_NODE && Um.removeChild(Um.childNodes[0]), "HTML" === hm.nodeName && Um.documentElement && Um.removeChild(Um.documentElement)
            }
            if (Bm && Bm.nextSibling && Bm.nextSibling.parentNode ? Dm.insertBefore(hm, Bm.nextSibling) : Pm && Pm.parentNode ? Dm.contains(Pm) ? Dm.insertBefore(hm, Pm) : Dm.insertBefore(hm, null) : Dm.appendChild(hm), Fm(hm, mm.node.id), this.usingVirtualDom && "#text" === hm.nodeName && "STYLE" === Dm.nodeName && (null == (Am = Dm.rules) ? void 0 : Am.length) > 0 && (Dm.rules = []), ND(hm, this.mirror)) {
              const mm = this.mirror.getId(hm),
                Hm = this.newDocumentQueue.find((Hm => Hm.parentId === mm));
              Hm && (this.attachDocumentToIframe(Hm, hm), this.newDocumentQueue = this.newDocumentQueue.filter((mm => mm !== Hm)))
            }(mm.previousId || mm.nextId) && this.legacy_resolveMissingNode(dm, Dm, hm, mm)
          };
        mm.adds.forEach((mm => {
          Am(mm)
        }));
        const Dm = Date.now();
        for (; xm.length;) {
          const mm = lD(xm);
          if (xm.length = 0, Date.now() - Dm > 500) {
            this.warn("Timeout in the loop, please check the resolve tree data:", mm);
            break
          }
          for (const Hm of mm) {
            Um.getNode(Hm.value.parentId) ? ID(Hm, (mm => {
              Am(mm)
            })) : this.debug("Drop resolve tree since there is no parent for the root node.", Hm)
          }
        }
        Object.keys(dm).length && Object.assign(this.legacy_missingNodeRetryMap, dm), qD(mm.texts).forEach((Hm => {
          var dm;
          const xm = Um.getNode(Hm.id);
          if (!xm) {
            if (mm.removes.find((mm => mm.id === Hm.id))) return;
            return this.warnNodeNotFound(mm, Hm.id)
          }
          const Am = xm.parentElement;
          if (Hm.value && Am && "STYLE" === Am.tagName ? xm.textContent = wU(Hm.value, this.cache) : xm.textContent = Hm.value, this.usingVirtualDom) {
            const mm = xm.parentNode;
            (null == (dm = null == mm ? void 0 : mm.rules) ? void 0 : dm.length) > 0 && (mm.rules = [])
          }
        })), mm.attributes.forEach((Hm => {
          var dm;
          const xm = Um.getNode(Hm.id);
          if (!xm) {
            if (mm.removes.find((mm => mm.id === Hm.id))) return;
            return this.warnNodeNotFound(mm, Hm.id)
          }
          for (const mm in Hm.attributes)
            if ("string" === typeof mm) {
              const Dm = Hm.attributes[mm];
              if (null === Dm) xm.removeAttribute(mm), "open" === mm && AP(xm, Hm);
              else if ("string" === typeof Dm) try {
                if ("_cssText" === mm && ("LINK" === xm.nodeName || "STYLE" === xm.nodeName)) try {
                  const mm = Um.getMeta(xm),
                    dm = xd({
                      ...mm,
                      attributes: {
                        ...mm.attributes,
                        ...Hm.attributes
                      }
                    }, {
                      doc: xm.ownerDocument,
                      mirror: Um,
                      skipChild: !0,
                      hackCss: !0,
                      cache: this.cache
                    });
                  Object.assign(mm.attributes, Hm.attributes);
                  const Am = xm.nextSibling,
                    Dm = xm.parentNode;
                  if (dm && Dm) {
                    Dm.removeChild(xm), Dm.insertBefore(dm, Am), Um.replace(Hm.id, dm);
                    break
                  }
                } catch (Am) {}
                if ("value" === mm && "TEXTAREA" === xm.nodeName) {
                  const mm = xm;
                  mm.childNodes.forEach((Hm => mm.removeChild(Hm)));
                  const Hm = null == (dm = xm.ownerDocument) ? void 0 : dm.createTextNode(Dm);
                  Hm && mm.appendChild(Hm)
                } else xm.setAttribute(mm, Dm);
                "rr_open_mode" === mm && "DIALOG" === xm.nodeName && xP(xm, Hm)
              } catch (Bm) {
                this.warn("An error occurred may due to the checkout feature.", Bm)
              } else if ("style" === mm) {
                const mm = Dm,
                  Hm = xm;
                for (const Um in mm)
                  if (!1 === mm[Um]) Hm.style.removeProperty(Um);
                  else if (mm[Um] instanceof Array) {
                  const dm = mm[Um];
                  Hm.style.setProperty(Um, dm[0], dm[1])
                } else {
                  const dm = mm[Um];
                  Hm.style.setProperty(Um, dm)
                }
              }
            }
        }))
      }
      applyScroll(mm, Hm) {
        var Um, dm;
        const xm = this.mirror.getNode(mm.id);
        if (!xm) return this.debugNodeNotFound(mm, mm.id);
        const Am = this.mirror.getMeta(xm);
        if (xm === this.iframe.contentDocument) null == (Um = this.iframe.contentWindow) || Um.scrollTo({
          top: mm.y,
          left: mm.x,
          behavior: Hm ? "auto" : "smooth"
        });
        else if ((null == Am ? void 0 : Am.type) === TD.Document) null == (dm = xm.defaultView) || dm.scrollTo({
          top: mm.y,
          left: mm.x,
          behavior: Hm ? "auto" : "smooth"
        });
        else try {
          xm.scrollTo({
            top: mm.y,
            left: mm.x,
            behavior: Hm ? "auto" : "smooth"
          })
        } catch (Dm) {}
      }
      applyInput(mm) {
        const Hm = this.mirror.getNode(mm.id);
        if (!Hm) return this.debugNodeNotFound(mm, mm.id);
        try {
          Hm.checked = mm.isChecked, Hm.value = mm.text
        } catch (Um) {}
      }
      applySelection(mm) {
        try {
          const Hm = new Set,
            Um = mm.ub.map((mm => {
              let {
                start: Um,
                startOffset: dm,
                end: xm,
                endOffset: Am
              } = mm;
              const Dm = this.mirror.getNode(Um),
                Bm = this.mirror.getNode(xm);
              if (!Dm || !Bm) return;
              const Pm = new Range;
              Pm.setStart(Dm, dm), Pm.setEnd(Bm, Am);
              const Lm = Dm.ownerDocument,
                Fm = null == Lm ? void 0 : Lm.getSelection();
              return Fm && Hm.add(Fm), {
                range: Pm,
                selection: Fm
              }
            }));
          Hm.forEach((mm => mm.removeAllRanges())), Um.forEach((mm => {
            var Hm;
            return mm && (null == (Hm = mm.selection) ? void 0 : Hm.addRange(mm.range))
          }))
        } catch (Hm) {}
      }
      applyStyleSheetMutation(mm) {
        var Hm;
        let Um = null;
        mm.styleId ? Um = this.styleMirror.getStyle(mm.styleId) : mm.id && (Um = (null == (Hm = this.mirror.getNode(mm.id)) ? void 0 : Hm.sheet) || null), Um && (mm.source === CD.StyleSheetRule ? this.applyStyleSheetRule(mm, Um) : mm.source === CD.StyleDeclaration && this.applyStyleDeclaration(mm, Um))
      }
      applyStyleSheetRule(mm, Hm) {
        var Um, dm, xm, Am;
        if (null == (Um = mm.adds) || Um.forEach((mm => {
            let {
              rule: Um,
              index: dm
            } = mm;
            try {
              if (Array.isArray(dm)) {
                const {
                  positions: mm,
                  index: xm
                } = QD(dm), Am = KD(Hm.cssRules, mm);
                null == Am || Am.insertRule(Um, xm)
              } else {
                const mm = void 0 === dm ? void 0 : Math.min(dm, Hm.cssRules.length);
                null == Hm || Hm.insertRule(Um, mm)
              }
            } catch (xm) {}
          })), null == (dm = mm.removes) || dm.forEach((mm => {
            let {
              index: Um
            } = mm;
            try {
              if (Array.isArray(Um)) {
                const {
                  positions: mm,
                  index: dm
                } = QD(Um), xm = KD(Hm.cssRules, mm);
                null == xm || xm.deleteRule(dm || 0)
              } else null == Hm || Hm.deleteRule(Um)
            } catch (dm) {}
          })), "string" === typeof mm.replace) try {
          null == (xm = Hm.replace) || xm.call(Hm, mm.replace)
        } catch (Dm) {}
        if ("string" === typeof mm.replaceSync) try {
          null == (Am = Hm.replaceSync) || Am.call(Hm, mm.replaceSync)
        } catch (Dm) {}
      }
      applyStyleDeclaration(mm, Hm) {
        if (mm.set) {
          const Um = KD(Hm.rules, mm.index);
          (null == Um ? void 0 : Um.style) && Um.style.setProperty(mm.set.property, mm.set.value, mm.set.priority)
        }
        if (mm.remove) {
          const Um = KD(Hm.rules, mm.index);
          (null == Um ? void 0 : Um.style) && Um.style.removeProperty(mm.remove.property)
        }
      }
      applyAdoptedStyleSheet(mm) {
        var Hm;
        const Um = this.mirror.getNode(mm.id);
        if (!Um) return;
        null == (Hm = mm.styles) || Hm.forEach((mm => {
          var Hm;
          let dm = null,
            xm = null;
          if (MD(Um) ? xm = (null == (Hm = Um.ownerDocument) ? void 0 : Hm.defaultView) || null : "#document" === Um.nodeName && (xm = Um.defaultView), xm) try {
            dm = new xm.CSSStyleSheet, this.styleMirror.add(dm, mm.styleId), this.applyStyleSheetRule({
              source: CD.StyleSheetRule,
              adds: mm.rules
            }, dm)
          } catch (Am) {}
        }));
        let dm = 0;
        const xm = (mm, Hm) => {
          const Um = Hm.map((mm => this.styleMirror.getStyle(mm))).filter((mm => null !== mm));
          MD(mm) ? mm.shadowRoot.adoptedStyleSheets = Um : "#document" === mm.nodeName && (mm.adoptedStyleSheets = Um), Um.length !== Hm.length && dm < 10 && (setTimeout((() => xm(mm, Hm)), 0 + 100 * dm), dm++)
        };
        xm(Um, mm.styleIds)
      }
      legacy_resolveMissingNode(mm, Hm, Um, dm) {
        const {
          previousId: xm,
          nextId: Am
        } = dm, Dm = xm && mm[xm], Bm = Am && mm[Am];
        if (Dm) {
          const {
            node: dm,
            mutation: xm
          } = Dm;
          Hm.insertBefore(dm, Um), delete mm[xm.node.id], delete this.legacy_missingNodeRetryMap[xm.node.id], (xm.previousId || xm.nextId) && this.legacy_resolveMissingNode(mm, Hm, dm, xm)
        }
        if (Bm) {
          const {
            node: dm,
            mutation: xm
          } = Bm;
          Hm.insertBefore(dm, Um.nextSibling), delete mm[xm.node.id], delete this.legacy_missingNodeRetryMap[xm.node.id], (xm.previousId || xm.nextId) && this.legacy_resolveMissingNode(mm, Hm, dm, xm)
        }
      }
      moveAndHover(mm, Hm, Um, dm, xm) {
        const Am = this.mirror.getNode(Um);
        if (!Am) return this.debugNodeNotFound(xm, Um);
        const Dm = pD(Am, this.iframe),
          Bm = mm * Dm.absoluteScale + Dm.x,
          Pm = Hm * Dm.absoluteScale + Dm.y;
        this.mouse.style.left = `${Bm}px`, this.mouse.style.top = `${Pm}px`, dm || this.drawMouseTail({
          x: Bm,
          y: Pm
        }), this.hoverElements(Am)
      }
      drawMouseTail(mm) {
        if (!this.mouseTail) return;
        const {
          lineCap: Hm,
          lineWidth: Um,
          strokeStyle: dm,
          duration: xm
        } = !0 === this.config.mouseTail ? PP : Object.assign({}, PP, this.config.mouseTail), Am = () => {
          if (!this.mouseTail) return;
          const mm = this.mouseTail.getContext("2d");
          mm && this.tailPositions.length && (mm.clearRect(0, 0, this.mouseTail.width, this.mouseTail.height), mm.beginPath(), mm.lineWidth = Um, mm.lineCap = Hm, mm.strokeStyle = dm, mm.moveTo(this.tailPositions[0].x, this.tailPositions[0].y), this.tailPositions.forEach((Hm => mm.lineTo(Hm.x, Hm.y))), mm.stroke())
        };
        this.tailPositions.push(mm), Am(), setTimeout((() => {
          this.tailPositions = this.tailPositions.filter((Hm => Hm !== mm)), Am()
        }), xm / this.speedService.state.context.timer.speed)
      }
      hoverElements(mm) {
        var Hm;
        null == (Hm = this.lastHoveredRootNode || this.iframe.contentDocument) || Hm.querySelectorAll(".\\:hover").forEach((mm => {
          mm.classList.remove(":hover")
        })), this.lastHoveredRootNode = mm.getRootNode();
        let Um = mm;
        for (; Um;) Um.classList && Um.classList.add(":hover"), Um = Um.parentElement
      }
      isUserInteraction(mm) {
        return mm.type === ZD.IncrementalSnapshot && (mm.data.source > CD.Mutation && mm.data.source <= CD.Input)
      }
      backToNormal() {
        this.nextUserInteractionEvent = null, this.speedService.state.matches("normal") || (this.speedService.send({
          type: "BACK_TO_NORMAL"
        }), this.emitter.emit(uD.SkipEnd, {
          speed: this.speedService.state.context.normalSpeed
        }))
      }
      warnNodeNotFound(mm, Hm) {
        this.warn(`Node with id '${Hm}' not found. `, mm)
      }
      warnCanvasMutationFailed(mm, Hm) {
        this.warn("Has error on canvas update", Hm, "canvas mutation:", mm)
      }
      debugNodeNotFound(mm, Hm) {
        this.debug(`Node with id '${Hm}' not found. `, mm)
      }
      warn() {
        if (this.config.showWarning) {
          for (var mm = arguments.length, Hm = new Array(mm), Um = 0; Um < mm; Um++) Hm[Um] = arguments[Um];
          this.config.logger.warn(BP, ...Hm)
        }
      }
      debug() {
        if (this.config.showDebug) {
          for (var mm = arguments.length, Hm = new Array(mm), Um = 0; Um < mm; Um++) Hm[Um] = arguments[Um];
          this.config.logger.log(BP, ...Hm)
        }
      }
    }
    const {
      addCustomEvent: hP
    } = ZB, {
      freezePage: bP
    } = ZB, {
      takeFullSnapshot: aP
    } = ZB
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);