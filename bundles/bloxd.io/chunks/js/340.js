/*! For license information please see vzkonn.340.43cf295e.chunk.js.LICENSE.txt */
export const id = 340;
export const ids = [340];
export const modules = {
  44297: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => dO,
      g: () => IO,
      h: () => JO,
      j: () => ZZ
    });
    var xh, Vh = Object.defineProperty,
      kh = (hh, bh, Bh) => ((hh, bh, Bh) => bh in hh ? Vh(hh, bh, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: Bh
      }) : hh[bh] = Bh)(hh, "symbol" !== typeof bh ? bh + "" : bh, Bh),
      Oh = Object.defineProperty,
      vh = (hh, bh, Bh) => ((hh, bh, Bh) => bh in hh ? Oh(hh, bh, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: Bh
      }) : hh[bh] = Bh)(hh, "symbol" !== typeof bh ? bh + "" : bh, Bh),
      Zh = (hh => (hh[hh.Document = 0] = "Document", hh[hh.DocumentType = 1] = "DocumentType", hh[hh.Element = 2] = "Element", hh[hh.Text = 3] = "Text", hh[hh.CDATA = 4] = "CDATA", hh[hh.Comment = 5] = "Comment", hh))(Zh || {});
    const Rh = {
        Node: ["childNodes", "parentNode", "parentElement", "textContent", "ownerDocument", "firstChild", "lastChild", "nextSibling", "previousSibling"],
        ShadowRoot: ["host", "styleSheets"],
        Element: ["shadowRoot", "querySelector", "querySelectorAll"],
        MutationObserver: []
      },
      nh = {
        Node: ["contains", "getRootNode"],
        ShadowRoot: ["getSelection"],
        Element: [],
        MutationObserver: ["constructor"]
      },
      oh = {},
      Wh = {};

    function Th(hh) {
      if (oh[hh]) return oh[hh];
      const bh = globalThis[hh],
        Bh = bh.prototype,
        xh = hh in Rh ? Rh[hh] : void 0,
        Vh = Boolean(xh && xh.every((hh => {
          var bh, xh;
          return Boolean(null == (xh = null == (bh = Object.getOwnPropertyDescriptor(Bh, hh)) ? void 0 : bh.get) ? void 0 : xh.toString().includes("[native code]"))
        }))),
        kh = hh in nh ? nh[hh] : void 0,
        Oh = Boolean(kh && kh.every((hh => {
          var bh;
          return "function" === typeof Bh[hh] && (null == (bh = Bh[hh]) ? void 0 : bh.toString().includes("[native code]"))
        })));
      if (Vh && Oh && !globalThis.Zone) return oh[hh] = bh.prototype, bh.prototype;
      try {
        const xh = document.createElement("iframe");
        xh.style.display = "none", document.body.appendChild(xh);
        const Vh = xh.contentWindow;
        if (!Vh) return bh.prototype;
        const kh = Vh[hh].prototype;
        if (!kh) return xh.remove(), Bh;
        const Oh = navigator.userAgent;
        return Oh.includes("Safari") && !Oh.includes("Chrome") ? (xh.classList.add("rr-block"), xh.setAttribute("__rrwebUntaintedMutationObserver", ""), Wh[hh] = () => xh.remove()) : xh.remove(), oh[hh] = kh
      } catch {
        return Bh
      }
    }
    const Hh = {};

    function th(hh, bh, Bh) {
      var xh, Vh;
      const kh = null == (xh = Hh[hh]) ? void 0 : xh[Bh];
      if (kh) return kh.call(bh);
      const Oh = Th(hh),
        vh = null == (Vh = Object.getOwnPropertyDescriptor(Oh, Bh)) ? void 0 : Vh.get;
      return vh ? ((Hh[hh] || (Hh[hh] = {}))[Bh] = vh, vh.call(bh)) : bh[Bh]
    }
    const fh = {};

    function Xh(hh, bh, Bh) {
      const xh = `${hh}.${String(Bh)}`;
      if (fh[xh]) return fh[xh].bind(bh);
      const Vh = Th(hh)[Bh];
      return "function" !== typeof Vh ? bh[Bh] : (fh[xh] = Vh, Vh.bind(bh))
    }
    let Kh = Date.now;
    /[1-9][0-9]{12}/.test(Date.now().toString()) || (Kh = () => (new Date).getTime());
    const mh = {
      ownerDocument: function(hh) {
        return th("Node", hh, "ownerDocument")
      },
      childNodes: function(hh) {
        return th("Node", hh, "childNodes")
      },
      parentNode: function(hh) {
        return th("Node", hh, "parentNode")
      },
      parentElement: function(hh) {
        return th("Node", hh, "parentElement")
      },
      textContent: function(hh) {
        return th("Node", hh, "textContent")
      },
      firstChild: function(hh) {
        return th("Node", hh, "firstChild")
      },
      lastChild: function(hh) {
        return th("Node", hh, "lastChild")
      },
      nextSibling: function(hh) {
        return th("Node", hh, "nextSibling")
      },
      previousSibling: function(hh) {
        return th("Node", hh, "previousSibling")
      },
      contains: function(hh, bh) {
        return Xh("Node", hh, "contains")(bh)
      },
      getRootNode: function(hh) {
        return Xh("Node", hh, "getRootNode")()
      },
      host: function(hh) {
        return hh && "host" in hh ? th("ShadowRoot", hh, "host") : null
      },
      styleSheets: function(hh) {
        return hh.styleSheets
      },
      shadowRoot: function(hh) {
        return hh && "shadowRoot" in hh ? th("Element", hh, "shadowRoot") : null
      },
      querySelector: function(hh, bh) {
        return th("Element", hh, "querySelector")(bh)
      },
      querySelectorAll: function(hh, bh) {
        return th("Element", hh, "querySelectorAll")(bh)
      },
      nowTimestamp: Kh,
      mutationObserverCtor: function() {
        return [Th("MutationObserver").constructor, Wh.MutationObserver ?? (() => {})]
      },
      patch: function(hh, bh, Bh) {
        try {
          if (!(bh in hh)) return () => {};
          const xh = hh[bh],
            Vh = Bh(xh);
          return "function" === typeof Vh && (Vh.prototype = Vh.prototype || {}, Object.defineProperties(Vh, {
            __rrweb_original__: {
              enumerable: !1,
              value: xh
            }
          })), hh[bh] = Vh, () => {
            hh[bh] = xh
          }
        } catch {
          return () => {}
        }
      }
    };

    function wh(hh) {
      return hh.nodeType === hh.ELEMENT_NODE
    }

    function lh(hh) {
      const bh = hh && "host" in hh && "mode" in hh && mh.host(hh) || null;
      return Boolean(bh && "shadowRoot" in bh && mh.shadowRoot(bh) === hh)
    }

    function Ch(hh) {
      return "[object ShadowRoot]" === Object.prototype.toString.call(hh)
    }

    function ih(hh) {
      try {
        const Bh = hh.rules || hh.cssRules;
        if (!Bh) return null;
        let xh = hh.href;
        !xh && hh.ownerNode && (xh = hh.ownerNode.baseURI);
        const Vh = Array.from(Bh, (hh => Yh(hh, xh))).join("");
        return (bh = Vh).includes(" background-clip: text;") && !bh.includes(" -webkit-background-clip: text;") && (bh = bh.replace(/\sbackground-clip:\s*text;/g, " -webkit-background-clip: text; background-clip: text;")), bh
      } catch (Bh) {
        return null
      }
      var bh
    }

    function Yh(hh, bh) {
      if (function(hh) {
          return "styleSheet" in hh
        }(hh)) {
        let bh;
        try {
          bh = ih(hh.styleSheet) || function(hh) {
            const {
              cssText: bh
            } = hh;
            if (bh.split('"').length < 3) return bh;
            const Bh = ["@import", `url(${JSON.stringify(hh.href)})`];
            return "" === hh.layerName ? Bh.push("layer") : hh.layerName && Bh.push(`layer(${hh.layerName})`), hh.supportsText && Bh.push(`supports(${hh.supportsText})`), hh.media.length && Bh.push(hh.media.mediaText), Bh.join(" ") + ";"
          }(hh)
        } catch (Bh) {
          bh = hh.cssText
        }
        return hh.styleSheet.href ? sh(bh, hh.styleSheet.href) : bh
      } {
        let Bh = hh.cssText;
        return function(hh) {
          return "selectorText" in hh
        }(hh) && hh.selectorText.includes(":") && (Bh = function(hh) {
          const bh = /(\[(?:[\w-]+)[^\\])(:(?:[\w-]+)\])/gm;
          return hh.replace(bh, "$1\\$2")
        }(Bh)), bh ? sh(Bh, bh) : Bh
      }
    }
    class Qh {
      constructor() {
        vh(this, "idNodeMap", new Map), vh(this, "nodeMetaMap", new WeakMap)
      }
      getId(hh) {
        var bh;
        if (!hh) return -1;
        return (null == (bh = this.getMeta(hh)) ? void 0 : bh.id) ?? -1
      }
      getNode(hh) {
        return this.idNodeMap.get(hh) || null
      }
      getIds() {
        return Array.from(this.idNodeMap.keys())
      }
      getMeta(hh) {
        return this.nodeMetaMap.get(hh) || null
      }
      removeNodeFromMap(hh) {
        const bh = this.getId(hh);
        this.idNodeMap.delete(bh), hh.childNodes && hh.childNodes.forEach((hh => this.removeNodeFromMap(hh)))
      }
      has(hh) {
        return this.idNodeMap.has(hh)
      }
      hasNode(hh) {
        return this.nodeMetaMap.has(hh)
      }
      add(hh, bh) {
        const Bh = bh.id;
        this.idNodeMap.set(Bh, hh), this.nodeMetaMap.set(hh, bh)
      }
      replace(hh, bh) {
        const Bh = this.getNode(hh);
        if (Bh) {
          const hh = this.nodeMetaMap.get(Bh);
          hh && this.nodeMetaMap.set(bh, hh)
        }
        this.idNodeMap.set(hh, bh)
      }
      reset() {
        this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
      }
    }

    function Lh() {
      return new Qh
    }

    function ph(hh) {
      let {
        element: bh,
        maskInputOptions: Bh,
        tagName: xh,
        type: Vh,
        value: kh,
        maskInputFn: Oh
      } = hh, vh = kh || "";
      const Zh = Vh && dh(Vh);
      return (Bh[xh.toLowerCase()] || Zh && Bh[Zh]) && (vh = Oh ? Oh(vh, bh) : "*".repeat(vh.length)), vh
    }

    function dh(hh) {
      return hh.toLowerCase()
    }
    const Ih = "__rrweb_original__";

    function Jh(hh) {
      const bh = hh.type;
      return hh.hasAttribute("data-rr-is-password") ? "password" : bh ? dh(bh) : null
    }

    function Sh(hh, bh) {
      let Bh;
      try {
        Bh = new URL(hh, bh ?? window.location.href)
      } catch (Vh) {
        return null
      }
      const xh = Bh.pathname.match(/\.([0-9a-z]+)(?:$)/i);
      return (null == xh ? void 0 : xh[1]) ?? null
    }
    const ah = /url\((?:(')([^']*)'|(")(.*?)"|([^)]*))\)/gm,
      Nh = /^(?:[a-z+]+:)?\/\//i,
      gh = /^www\..*/i,
      Fh = /^(data:)([^,]*),(.*)/i;

    function sh(hh, bh) {
      return (hh || "").replace(ah, ((hh, Bh, xh, Vh, kh, Oh) => {
        const vh = xh || kh || Oh,
          Zh = Bh || Vh || "";
        if (!vh) return hh;
        if (Nh.test(vh) || gh.test(vh)) return `url(${Zh}${vh}${Zh})`;
        if (Fh.test(vh)) return `url(${Zh}${vh}${Zh})`;
        if ("/" === vh[0]) return `url(${Zh}${function(hh){let bh="";return bh=hh.indexOf("//")>-1?hh.split("/").slice(0,3).join("/"):hh.split("/")[0],bh=bh.split("?")[0],bh}(bh)+vh}${Zh})`;
        const Rh = vh.split("#")[0],
          nh = vh.substring(Rh.length),
          oh = bh.split("#")[0].split("/"),
          Wh = Rh.split("/");
        oh.pop();
        for (const bh of Wh) "." !== bh && (".." === bh ? oh.pop() : oh.push(bh));
        return `url(${Zh}${oh.join("/")}${nh}${Zh})`
      }))
    }
    const qh = "(?:/\\*[^*]*\\*/)|[\\s;]",
      zh = new RegExp(`${qh}|\\b(0)px?`, "g"),
      ch = new RegExp(qh, "g");

    function Dh(hh) {
      return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? hh.replace(ch, "") : hh.replace(zh, "$1")
    }

    function jh(hh, bh) {
      return function(hh, bh) {
        let Bh = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const xh = Array.from(bh.childNodes),
          Vh = [];
        let kh = 0;
        if (xh.length > 1 && hh && "string" === typeof hh) {
          let bh = Dh(hh, Bh);
          const Oh = bh.length / hh.length;
          for (let vh = 1; vh < xh.length; vh++)
            if (xh[vh].textContent && "string" === typeof xh[vh].textContent) {
              const Zh = Dh(xh[vh].textContent, Bh),
                Rh = 100;
              let nh = 3;
              for (; nh < Zh.length && (Zh[nh].match(/[a-zA-Z0-9]/) || -1 !== Zh.indexOf(Zh.substring(0, nh), 1)); nh++);
              for (; nh < Zh.length; nh++) {
                let oh = Zh.substring(0, nh),
                  Wh = bh.split(oh),
                  Th = -1;
                if (2 === Wh.length) Th = Wh[0].length;
                else if (Wh.length > 2 && "" === Wh[0] && "" !== xh[vh - 1].textContent) Th = bh.indexOf(oh, 1);
                else if (1 === Wh.length) {
                  if (oh = oh.substring(0, oh.length - 1), Wh = bh.split(oh), Wh.length <= 1) return Vh.push(hh), Vh;
                  nh = Rh + 1
                } else nh === Zh.length - 1 && (Th = bh.indexOf(oh));
                if (Wh.length >= 2 && nh > Rh) {
                  const hh = xh[vh - 1].textContent;
                  if (hh && "string" === typeof hh) {
                    const Bh = Dh(hh).length;
                    Th = bh.indexOf(oh, Bh)
                  } - 1 === Th && (Th = Wh[0].length)
                }
                if (-1 !== Th) {
                  let vh = Math.floor(Th / Oh);
                  for (; vh > 0 && vh < hh.length;) {
                    if (kh += 1, kh > 50 * xh.length) return Vh.push(hh), Vh;
                    const Zh = Dh(hh.substring(0, vh), Bh);
                    if (Zh.length === Th) {
                      Vh.push(hh.substring(0, vh)), hh = hh.substring(vh), bh = bh.substring(Th);
                      break
                    }
                    Zh.length < Th ? vh += Math.max(1, Math.floor((Th - Zh.length) / Oh)) : vh -= Math.max(1, Math.floor((Zh.length - Th) * Oh))
                  }
                  break
                }
              }
            }
        }
        return Vh.push(hh), Vh
      }(hh, bh).join("/* rr_split */")
    }
    let eh = 1;
    const Gh = new RegExp("[^a-z0-9-_:]");

    function yh() {
      return eh++
    }
    let Ph, rh;
    const Uh = /^[^ \t\n\r\u000c]+/,
      Ah = /^[, \t\n\r\u000c]+/;
    const Mh = new WeakMap;

    function Eh(hh, bh) {
      return bh && "" !== bh.trim() ? hb(hh, bh) : bh
    }

    function uh(hh) {
      return Boolean("svg" === hh.tagName || hh.ownerSVGElement)
    }

    function hb(hh, bh) {
      let Bh = Mh.get(hh);
      if (Bh || (Bh = hh.createElement("a"), Mh.set(hh, Bh)), bh) {
        if (bh.startsWith("blob:") || bh.startsWith("data:")) return bh
      } else bh = "";
      return Bh.setAttribute("href", bh), Bh.href
    }

    function bb(hh, bh, Bh, xh) {
      return xh ? "src" === Bh || "href" === Bh && ("use" !== bh || "#" !== xh[0]) || "xlink:href" === Bh && "#" !== xh[0] || "background" === Bh && ["table", "td", "th"].includes(bh) ? Eh(hh, xh) : "srcset" === Bh ? function(hh, bh) {
        if ("" === bh.trim()) return bh;
        let Bh = 0;

        function xh(hh) {
          let xh;
          const Vh = hh.exec(bh.substring(Bh));
          return Vh ? (xh = Vh[0], Bh += xh.length, xh) : ""
        }
        const Vh = [];
        for (; xh(Ah), !(Bh >= bh.length);) {
          let kh = xh(Uh);
          if ("," === kh.slice(-1)) kh = Eh(hh, kh.substring(0, kh.length - 1)), Vh.push(kh);
          else {
            let xh = "";
            kh = Eh(hh, kh);
            let Oh = !1;
            for (;;) {
              const hh = bh.charAt(Bh);
              if ("" === hh) {
                Vh.push((kh + xh).trim());
                break
              }
              if (Oh) ")" === hh && (Oh = !1);
              else {
                if ("," === hh) {
                  Bh += 1, Vh.push((kh + xh).trim());
                  break
                }
                "(" === hh && (Oh = !0)
              }
              xh += hh, Bh += 1
            }
          }
        }
        return Vh.join(", ")
      }(hh, xh) : "style" === Bh ? sh(xh, hb(hh)) : "object" === bh && "data" === Bh ? Eh(hh, xh) : xh : xh
    }

    function Bb(hh, bh, Bh) {
      return ["video", "audio"].includes(hh) && "autoplay" === dh(bh)
    }

    function xb(hh, bh, Bh) {
      if (!hh) return !1;
      if (hh.nodeType !== hh.ELEMENT_NODE) return !!Bh && xb(mh.parentNode(hh), bh, Bh);
      for (let xh = hh.classList.length; xh--;) {
        const Bh = hh.classList[xh];
        if (bh.test(Bh)) return !0
      }
      return !!Bh && xb(mh.parentNode(hh), bh, Bh)
    }

    function Vb(hh, bh, Bh, xh) {
      let Vh;
      if (wh(hh)) {
        if (Vh = hh, !mh.childNodes(Vh).length) return !1
      } else {
        if (null === mh.parentElement(hh)) return !1;
        Vh = mh.parentElement(hh)
      }
      try {
        if ("string" === typeof bh) {
          if (xh) {
            if (Vh.closest(`.${bh}`)) return !0
          } else if (Vh.classList.contains(bh)) return !0
        } else if (xb(Vh, bh, xh)) return !0;
        if (Bh)
          if (xh) {
            if (Vh.closest(Bh)) return !0
          } else if (Vh.matches(Bh)) return !0
      } catch (kh) {}
      return !1
    }

    function kb(hh, bh) {
      const {
        doc: Bh,
        mirror: xh,
        blockClass: Vh,
        blockSelector: kh,
        needsMask: Oh,
        inlineStylesheet: vh,
        maskInputOptions: Rh = {},
        maskTextFn: nh,
        maskInputFn: oh,
        dataURLOptions: Wh = {},
        inlineImages: Th,
        recordCanvas: Hh,
        keepIframeSrcFn: th,
        newlyAddedElement: fh = !1,
        cssCaptured: Xh = !1
      } = bh, Kh = function(hh, bh) {
        if (!bh.hasNode(hh)) return;
        const Bh = bh.getId(hh);
        return 1 === Bh ? void 0 : Bh
      }(Bh, xh);
      switch (hh.nodeType) {
        case hh.DOCUMENT_NODE:
          return "CSS1Compat" !== hh.compatMode ? {
            type: Zh.Document,
            childNodes: [],
            compatMode: hh.compatMode
          } : {
            type: Zh.Document,
            childNodes: []
          };
        case hh.DOCUMENT_TYPE_NODE:
          return {
            type: Zh.DocumentType, name: hh.name, publicId: hh.publicId, systemId: hh.systemId, rootId: Kh
          };
        case hh.ELEMENT_NODE:
          return function(hh, bh) {
            const {
              doc: Bh,
              blockClass: xh,
              blockSelector: Vh,
              inlineStylesheet: kh,
              maskInputOptions: Oh = {},
              maskInputFn: vh,
              dataURLOptions: Rh = {},
              inlineImages: nh,
              recordCanvas: oh,
              keepIframeSrcFn: Wh,
              newlyAddedElement: Th = !1,
              rootId: Hh
            } = bh, th = function(hh, bh, Bh) {
              try {
                if ("string" === typeof bh) {
                  if (hh.classList.contains(bh)) return !0
                } else
                  for (let Bh = hh.classList.length; Bh--;) {
                    const xh = hh.classList[Bh];
                    if (bh.test(xh)) return !0
                  }
                if (Bh) return hh.matches(Bh)
              } catch (xh) {}
              return !1
            }(hh, xh, Vh), fh = function(hh) {
              if (hh instanceof HTMLFormElement) return "form";
              const bh = dh(hh.tagName);
              return Gh.test(bh) ? "div" : bh
            }(hh);
            let Xh = {};
            const Kh = hh.attributes.length;
            for (let Zh = 0; Zh < Kh; Zh++) {
              const bh = hh.attributes[Zh];
              Bb(fh, bh.name, bh.value) || (Xh[bh.name] = bb(Bh, fh, dh(bh.name), bh.value))
            }
            if ("link" === fh && kh) {
              const bh = Array.from(Bh.styleSheets).find((bh => bh.href === hh.href));
              let xh = null;
              bh && (xh = ih(bh)), xh && (delete Xh.rel, delete Xh.href, Xh._cssText = xh)
            }
            if ("style" === fh && hh.sheet) {
              let bh = ih(hh.sheet);
              bh && (hh.childNodes.length > 1 && (bh = jh(bh, hh)), Xh._cssText = bh)
            }
            if (["input", "textarea", "select"].includes(fh)) {
              const bh = hh.value,
                Bh = hh.checked;
              "radio" !== Xh.type && "checkbox" !== Xh.type && "submit" !== Xh.type && "button" !== Xh.type && bh ? Xh.value = ph({
                element: hh,
                type: Jh(hh),
                tagName: fh,
                value: bh,
                maskInputOptions: Oh,
                maskInputFn: vh
              }) : Bh && (Xh.checked = Bh)
            }
            "option" === fh && (hh.selected && !Oh.select ? Xh.selected = !0 : delete Xh.selected);
            "dialog" === fh && hh.open && (Xh.rr_open_mode = hh.matches("dialog:modal") ? "modal" : "non-modal");
            if ("canvas" === fh && oh)
              if ("2d" === hh.__context)(function(hh) {
                const bh = hh.getContext("2d");
                if (!bh) return !0;
                for (let Bh = 0; Bh < hh.width; Bh += 50)
                  for (let xh = 0; xh < hh.height; xh += 50) {
                    const Vh = bh.getImageData,
                      kh = Ih in Vh ? Vh[Ih] : Vh;
                    if (new Uint32Array(kh.call(bh, Bh, xh, Math.min(50, hh.width - Bh), Math.min(50, hh.height - xh)).data.buffer).some((hh => 0 !== hh))) return !1
                  }
                return !0
              })(hh) || (Xh.rr_dataURL = hh.toDataURL(Rh.type, Rh.quality));
              else if (!("__context" in hh)) {
              const bh = hh.toDataURL(Rh.type, Rh.quality),
                xh = Bh.createElement("canvas");
              xh.width = hh.width, xh.height = hh.height;
              bh !== xh.toDataURL(Rh.type, Rh.quality) && (Xh.rr_dataURL = bh)
            }
            if ("img" === fh && nh) {
              Ph || (Ph = Bh.createElement("canvas"), rh = Ph.getContext("2d"));
              const bh = hh,
                xh = bh.currentSrc || bh.getAttribute("src") || "<unknown-src>",
                Vh = bh.crossOrigin,
                kh = () => {
                  bh.removeEventListener("load", kh);
                  try {
                    Ph.width = bh.naturalWidth, Ph.height = bh.naturalHeight, rh.drawImage(bh, 0, 0), Xh.rr_dataURL = Ph.toDataURL(Rh.type, Rh.quality)
                  } catch (hh) {
                    if ("anonymous" !== bh.crossOrigin) return bh.crossOrigin = "anonymous", void(bh.complete && 0 !== bh.naturalWidth ? kh() : bh.addEventListener("load", kh));
                    console.warn(`Cannot inline img src=${xh}! Error: ${hh}`)
                  }
                  "anonymous" === bh.crossOrigin && (Vh ? Xh.crossOrigin = Vh : bh.removeAttribute("crossorigin"))
                };
              bh.complete && 0 !== bh.naturalWidth ? kh() : bh.addEventListener("load", kh)
            }
            if (["audio", "video"].includes(fh)) {
              const bh = Xh;
              bh.rr_mediaState = hh.paused ? "paused" : "played", bh.rr_mediaCurrentTime = hh.currentTime, bh.rr_mediaPlaybackRate = hh.playbackRate, bh.rr_mediaMuted = hh.muted, bh.rr_mediaLoop = hh.loop, bh.rr_mediaVolume = hh.volume
            }
            Th || (hh.scrollLeft && (Xh.rr_scrollLeft = hh.scrollLeft), hh.scrollTop && (Xh.rr_scrollTop = hh.scrollTop));
            if (th) {
              const {
                width: bh,
                height: Bh
              } = hh.getBoundingClientRect();
              Xh = {
                class: Xh.class,
                rr_width: `${bh}px`,
                rr_height: `${Bh}px`
              }
            }
            "iframe" !== fh || Wh(Xh.src) || (hh.contentDocument || (Xh.rr_src = Xh.src), delete Xh.src);
            let mh;
            try {
              customElements.get(fh) && (mh = !0)
            } catch (wh) {}
            return {
              type: Zh.Element,
              tagName: fh,
              attributes: Xh,
              childNodes: [],
              isSVG: uh(hh) || void 0,
              needBlock: th,
              rootId: Hh,
              isCustom: mh
            }
          }(hh, {
            doc: Bh,
            blockClass: Vh,
            blockSelector: kh,
            inlineStylesheet: vh,
            maskInputOptions: Rh,
            maskInputFn: oh,
            dataURLOptions: Wh,
            inlineImages: Th,
            recordCanvas: Hh,
            keepIframeSrcFn: th,
            newlyAddedElement: fh,
            rootId: Kh
          });
        case hh.TEXT_NODE:
          return function(hh, bh) {
            const {
              needsMask: Bh,
              maskTextFn: xh,
              rootId: Vh,
              cssCaptured: kh
            } = bh, Oh = mh.parentNode(hh), vh = Oh && Oh.tagName;
            let Rh = "";
            const nh = "STYLE" === vh || void 0,
              oh = "SCRIPT" === vh || void 0;
            oh ? Rh = "SCRIPT_PLACEHOLDER" : kh || (Rh = mh.textContent(hh), nh && Rh && (Rh = sh(Rh, hb(bh.doc))));
            !nh && !oh && Rh && Bh && (Rh = xh ? xh(Rh, mh.parentElement(hh)) : Rh.replace(/[\S]/g, "*"));
            return {
              type: Zh.Text,
              textContent: Rh || "",
              rootId: Vh
            }
          }(hh, {
            doc: Bh,
            needsMask: Oh,
            maskTextFn: nh,
            rootId: Kh,
            cssCaptured: Xh
          });
        case hh.CDATA_SECTION_NODE:
          return {
            type: Zh.CDATA, textContent: "", rootId: Kh
          };
        case hh.COMMENT_NODE:
          return {
            type: Zh.Comment, textContent: mh.textContent(hh) || "", rootId: Kh
          };
        default:
          return !1
      }
    }

    function Ob(hh) {
      return void 0 === hh || null === hh ? "" : hh.toLowerCase()
    }

    function vb(hh) {
      return !0 === hh || "all" === hh ? {
        script: !0,
        comment: !0,
        headFavicon: !0,
        headWhitespace: !0,
        headMetaSocial: !0,
        headMetaRobots: !0,
        headMetaHttpEquiv: !0,
        headMetaVerification: !0,
        headMetaAuthorship: "all" === hh,
        headMetaDescKeywords: "all" === hh,
        headTitleMutations: "all" === hh
      } : hh || {}
    }

    function Zb(hh, bh) {
      const {
        doc: Bh,
        mirror: xh,
        blockClass: Vh,
        blockSelector: kh,
        maskTextClass: Oh,
        maskTextSelector: vh,
        skipChild: Rh = !1,
        inlineStylesheet: nh = !0,
        maskInputOptions: oh = {},
        maskTextFn: Wh,
        maskInputFn: Th,
        slimDOMOptions: Hh,
        dataURLOptions: th = {},
        inlineImages: fh = !1,
        recordCanvas: Xh = !1,
        onSerialize: Kh,
        onIframeLoad: ih,
        iframeLoadTimeout: Yh = 5e3,
        onStylesheetLoad: Qh,
        stylesheetLoadTimeout: Lh = 5e3,
        keepIframeSrcFn: ph = () => !1,
        newlyAddedElement: dh = !1,
        cssCaptured: Ih = !1
      } = bh;
      let {
        needsMask: Jh
      } = bh, {
        preserveWhiteSpace: ah = !0
      } = bh;
      if (!Jh) {
        Jh = Vb(hh, Oh, vh, void 0 === Jh)
      }
      const Nh = kb(hh, {
        doc: Bh,
        mirror: xh,
        blockClass: Vh,
        blockSelector: kh,
        needsMask: Jh,
        inlineStylesheet: nh,
        maskInputOptions: oh,
        maskTextFn: Wh,
        maskInputFn: Th,
        dataURLOptions: th,
        inlineImages: fh,
        recordCanvas: Xh,
        keepIframeSrcFn: ph,
        newlyAddedElement: dh,
        cssCaptured: Ih
      });
      if (!Nh) return console.warn(hh, "not serialized"), null;
      let gh;
      gh = xh.hasNode(hh) ? xh.getId(hh) : function(hh, bh) {
        if (bh.comment && hh.type === Zh.Comment) return !0;
        if (hh.type === Zh.Element) {
          if (bh.script && ("script" === hh.tagName || "link" === hh.tagName && ("preload" === hh.attributes.rel && "script" === hh.attributes.as || "modulepreload" === hh.attributes.rel) || "link" === hh.tagName && "prefetch" === hh.attributes.rel && "string" === typeof hh.attributes.href && "js" === Sh(hh.attributes.href))) return !0;
          if (bh.headFavicon && ("link" === hh.tagName && "shortcut icon" === hh.attributes.rel || "meta" === hh.tagName && (Ob(hh.attributes.name).match(/^msapplication-tile(image|color)$/) || "application-name" === Ob(hh.attributes.name) || "icon" === Ob(hh.attributes.rel) || "apple-touch-icon" === Ob(hh.attributes.rel) || "shortcut icon" === Ob(hh.attributes.rel)))) return !0;
          if ("meta" === hh.tagName) {
            if (bh.headMetaDescKeywords && Ob(hh.attributes.name).match(/^description|keywords$/)) return !0;
            if (bh.headMetaSocial && (Ob(hh.attributes.property).match(/^(og|twitter|fb):/) || Ob(hh.attributes.name).match(/^(og|twitter):/) || "pinterest" === Ob(hh.attributes.name))) return !0;
            if (bh.headMetaRobots && ("robots" === Ob(hh.attributes.name) || "googlebot" === Ob(hh.attributes.name) || "bingbot" === Ob(hh.attributes.name))) return !0;
            if (bh.headMetaHttpEquiv && void 0 !== hh.attributes["http-equiv"]) return !0;
            if (bh.headMetaAuthorship && ("author" === Ob(hh.attributes.name) || "generator" === Ob(hh.attributes.name) || "framework" === Ob(hh.attributes.name) || "publisher" === Ob(hh.attributes.name) || "progid" === Ob(hh.attributes.name) || Ob(hh.attributes.property).match(/^article:/) || Ob(hh.attributes.property).match(/^product:/))) return !0;
            if (bh.headMetaVerification && ("google-site-verification" === Ob(hh.attributes.name) || "yandex-verification" === Ob(hh.attributes.name) || "csrf-token" === Ob(hh.attributes.name) || "p:domain_verify" === Ob(hh.attributes.name) || "verify-v1" === Ob(hh.attributes.name) || "verification" === Ob(hh.attributes.name) || "shopify-checkout-api-token" === Ob(hh.attributes.name))) return !0
          }
        }
        return !1
      }(Nh, Hh) || !ah && Nh.type === Zh.Text && !Nh.textContent.replace(/^\s+|\s+$/gm, "").length ? -2 : yh();
      const Fh = Object.assign(Nh, {
        id: gh
      });
      if (xh.add(hh, Fh), -2 === gh) return null;
      Kh && Kh(hh);
      let sh = !Rh;
      if (Fh.type === Zh.Element) {
        sh = sh && !Fh.needBlock, delete Fh.needBlock;
        const bh = mh.shadowRoot(hh);
        bh && Ch(bh) && (Fh.isShadowHost = !0)
      }
      if ((Fh.type === Zh.Document || Fh.type === Zh.Element) && sh) {
        Hh.headWhitespace && Fh.type === Zh.Element && "head" === Fh.tagName && (ah = !1);
        const bh = {
          doc: Bh,
          mirror: xh,
          blockClass: Vh,
          blockSelector: kh,
          needsMask: Jh,
          maskTextClass: Oh,
          maskTextSelector: vh,
          skipChild: Rh,
          inlineStylesheet: nh,
          maskInputOptions: oh,
          maskTextFn: Wh,
          maskInputFn: Th,
          slimDOMOptions: Hh,
          dataURLOptions: th,
          inlineImages: fh,
          recordCanvas: Xh,
          preserveWhiteSpace: ah,
          onSerialize: Kh,
          onIframeLoad: ih,
          iframeLoadTimeout: Yh,
          onStylesheetLoad: Qh,
          stylesheetLoadTimeout: Lh,
          keepIframeSrcFn: ph,
          cssCaptured: !1
        };
        if (Fh.type === Zh.Element && "textarea" === Fh.tagName && void 0 !== Fh.attributes.value);
        else {
          Fh.type === Zh.Element && void 0 !== Fh.attributes._cssText && "string" === typeof Fh.attributes._cssText && (bh.cssCaptured = !0);
          for (const Bh of Array.from(mh.childNodes(hh))) {
            const hh = Zb(Bh, bh);
            hh && Fh.childNodes.push(hh)
          }
        }
        let lh = null;
        if (wh(hh) && (lh = mh.shadowRoot(hh)))
          for (const hh of Array.from(mh.childNodes(lh))) {
            const Bh = Zb(hh, bh);
            Bh && (Ch(lh) && (Bh.isShadow = !0), Fh.childNodes.push(Bh))
          }
      }
      const qh = mh.parentNode(hh);
      return qh && lh(qh) && Ch(qh) && (Fh.isShadow = !0), Fh.type === Zh.Element && "iframe" === Fh.tagName && function(hh, bh, Bh) {
        const xh = hh.contentWindow;
        if (!xh) return;
        let Vh, kh = !1;
        try {
          Vh = xh.document.readyState
        } catch (vh) {
          return
        }
        if ("complete" !== Vh) {
          const xh = setTimeout((() => {
            kh || (bh(), kh = !0)
          }), Bh);
          return void hh.addEventListener("load", (() => {
            clearTimeout(xh), kh = !0, bh()
          }))
        }
        const Oh = "about:blank";
        if (xh.location.href !== Oh || hh.src === Oh || "" === hh.src) return setTimeout(bh, 0), hh.addEventListener("load", bh);
        hh.addEventListener("load", bh)
      }(hh, (() => {
        const bh = hh.contentDocument;
        if (bh && ih) {
          const Bh = Zb(bh, {
            doc: bh,
            mirror: xh,
            blockClass: Vh,
            blockSelector: kh,
            needsMask: Jh,
            maskTextClass: Oh,
            maskTextSelector: vh,
            skipChild: !1,
            inlineStylesheet: nh,
            maskInputOptions: oh,
            maskTextFn: Wh,
            maskInputFn: Th,
            slimDOMOptions: Hh,
            dataURLOptions: th,
            inlineImages: fh,
            recordCanvas: Xh,
            preserveWhiteSpace: ah,
            onSerialize: Kh,
            onIframeLoad: ih,
            iframeLoadTimeout: Yh,
            onStylesheetLoad: Qh,
            stylesheetLoadTimeout: Lh,
            keepIframeSrcFn: ph
          });
          Bh && ih(hh, Bh)
        }
      }), Yh), Fh.type === Zh.Element && "link" === Fh.tagName && "string" === typeof Fh.attributes.rel && ("stylesheet" === Fh.attributes.rel || "preload" === Fh.attributes.rel && "string" === typeof Fh.attributes.href && "css" === Sh(Fh.attributes.href)) && function(hh, bh, Bh) {
        let xh, Vh = !1;
        try {
          xh = hh.sheet
        } catch (Oh) {
          return
        }
        if (xh) return;
        const kh = setTimeout((() => {
          Vh || (bh(), Vh = !0)
        }), Bh);
        hh.addEventListener("load", (() => {
          clearTimeout(kh), Vh = !0, bh()
        }))
      }(hh, (() => {
        if (Qh) {
          const bh = Zb(hh, {
            doc: Bh,
            mirror: xh,
            blockClass: Vh,
            blockSelector: kh,
            needsMask: Jh,
            maskTextClass: Oh,
            maskTextSelector: vh,
            skipChild: !1,
            inlineStylesheet: nh,
            maskInputOptions: oh,
            maskTextFn: Wh,
            maskInputFn: Th,
            slimDOMOptions: Hh,
            dataURLOptions: th,
            inlineImages: fh,
            recordCanvas: Xh,
            preserveWhiteSpace: ah,
            onSerialize: Kh,
            onIframeLoad: ih,
            iframeLoadTimeout: Yh,
            onStylesheetLoad: Qh,
            stylesheetLoadTimeout: Lh,
            keepIframeSrcFn: ph
          });
          bh && Qh(hh, bh)
        }
      }), Lh), Fh
    }
    const Rb = new RegExp(/(max|min)-device-(width|height)/.source, "g"),
      nb = {
        postcssPlugin: "postcss-custom-selectors",
        prepare: () => ({
          postcssPlugin: "postcss-custom-selectors",
          AtRule: function(hh) {
            hh.params.match(Rb) && (hh.params = hh.params.replace(Rb, "$1-$2"))
          }
        })
      },
      ob = {
        postcssPlugin: "postcss-hover-classes",
        prepare: function() {
          const hh = [];
          return {
            Rule: function(bh) {
              -1 === hh.indexOf(bh) && (hh.push(bh), bh.selectors.forEach((function(hh) {
                hh.includes(":hover") && (bh.selector += ",\n" + hh.replace(/:hover/g, ".\\:hover"))
              })))
            }
          }
        }
      };

    function Wb(hh) {
      return hh && hh.__esModule && Object.prototype.hasOwnProperty.call(hh, "default") ? hh.default : hh
    }

    function Tb(hh) {
      if (hh.__esModule) return hh;
      var bh = hh.default;
      if ("function" == typeof bh) {
        var Bh = function hh() {
          return this instanceof hh ? Reflect.construct(bh, arguments, this.constructor) : bh.apply(this, arguments)
        };
        Bh.prototype = bh.prototype
      } else Bh = {};
      return Object.defineProperty(Bh, "__esModule", {
        value: !0
      }), Object.keys(hh).forEach((function(bh) {
        var xh = Object.getOwnPropertyDescriptor(hh, bh);
        Object.defineProperty(Bh, bh, xh.get ? xh : {
          enumerable: !0,
          get: function() {
            return hh[bh]
          }
        })
      })), Bh
    }
    var Hb, tb = {
      exports: {}
    };

    function fb() {
      if (Hb) return tb.exports;
      Hb = 1;
      var hh = String,
        bh = function() {
          return {
            isColorSupported: !1,
            reset: hh,
            bold: hh,
            dim: hh,
            italic: hh,
            underline: hh,
            inverse: hh,
            hidden: hh,
            strikethrough: hh,
            black: hh,
            red: hh,
            green: hh,
            yellow: hh,
            blue: hh,
            magenta: hh,
            cyan: hh,
            white: hh,
            gray: hh,
            bgBlack: hh,
            bgRed: hh,
            bgGreen: hh,
            bgYellow: hh,
            bgBlue: hh,
            bgMagenta: hh,
            bgCyan: hh,
            bgWhite: hh
          }
        };
      return tb.exports = bh(), tb.exports.createColors = bh, tb.exports
    }
    const Xb = Tb(Object.freeze(Object.defineProperty({
      __proto__: null,
      default: {}
    }, Symbol.toStringTag, {
      value: "Module"
    })));
    var Kb, mb;

    function wb() {
      if (mb) return Kb;
      mb = 1;
      let hh = fb(),
        bh = Xb;
      class Bh extends Error {
        constructor(hh, bh, xh, Vh, kh, Oh) {
          super(hh), this.name = "CssSyntaxError", this.reason = hh, kh && (this.file = kh), Vh && (this.source = Vh), Oh && (this.plugin = Oh), "undefined" !== typeof bh && "undefined" !== typeof xh && ("number" === typeof bh ? (this.line = bh, this.column = xh) : (this.line = bh.line, this.column = bh.column, this.endLine = xh.line, this.endColumn = xh.column)), this.setMessage(), Error.captureStackTrace && Error.captureStackTrace(this, Bh)
        }
        setMessage() {
          this.message = this.plugin ? this.plugin + ": " : "", this.message += this.file ? this.file : "<css input>", "undefined" !== typeof this.line && (this.message += ":" + this.line + ":" + this.column), this.message += ": " + this.reason
        }
        showSourceCode(Bh) {
          if (!this.source) return "";
          let xh = this.source;
          null == Bh && (Bh = hh.isColorSupported), bh && Bh && (xh = bh(xh));
          let Vh, kh, Oh = xh.split(/\r?\n/),
            vh = Math.max(this.line - 3, 0),
            Zh = Math.min(this.line + 2, Oh.length),
            Rh = String(Zh).length;
          if (Bh) {
            let {
              bold: bh,
              gray: Bh,
              red: xh
            } = hh.createColors(!0);
            Vh = hh => bh(xh(hh)), kh = hh => Bh(hh)
          } else Vh = kh = hh => hh;
          return Oh.slice(vh, Zh).map(((hh, bh) => {
            let Bh = vh + 1 + bh,
              xh = " " + (" " + Bh).slice(-Rh) + " | ";
            if (Bh === this.line) {
              let bh = kh(xh.replace(/\d/g, " ")) + hh.slice(0, this.column - 1).replace(/[^\t]/g, " ");
              return Vh(">") + kh(xh) + hh + "\n " + bh + Vh("^")
            }
            return " " + kh(xh) + hh
          })).join("\n")
        }
        toString() {
          let hh = this.showSourceCode();
          return hh && (hh = "\n\n" + hh + "\n"), this.name + ": " + this.message + hh
        }
      }
      return Kb = Bh, Bh.default = Bh, Kb
    }
    var lb, Cb, ib, Yb, Qb, Lb, pb, db, Ib, Jb, Sb, ab, Nb, gb, Fb, sb, qb, zb, cb, Db, jb, eb, Gb, yb, Pb, rb, Ub, Ab, Mb, Eb, ub, hB, bB, BB, xB, VB, kB, OB, vB, ZB, RB, nB, oB, WB, TB, HB, tB, fB, XB, KB, mB, wB, lB, CB = {};

    function iB() {
      return lb || (lb = 1, CB.isClean = Symbol("isClean"), CB.my = Symbol("my")), CB
    }

    function YB() {
      if (ib) return Cb;
      ib = 1;
      const hh = {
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
      class bh {
        constructor(hh) {
          this.builder = hh
        }
        atrule(hh, bh) {
          let Bh = "@" + hh.name,
            xh = hh.params ? this.rawValue(hh, "params") : "";
          if ("undefined" !== typeof hh.raws.afterName ? Bh += hh.raws.afterName : xh && (Bh += " "), hh.nodes) this.block(hh, Bh + xh);
          else {
            let Vh = (hh.raws.between || "") + (bh ? ";" : "");
            this.builder(Bh + xh + Vh, hh)
          }
        }
        beforeAfter(hh, bh) {
          let Bh;
          Bh = "decl" === hh.type ? this.raw(hh, null, "beforeDecl") : "comment" === hh.type ? this.raw(hh, null, "beforeComment") : "before" === bh ? this.raw(hh, null, "beforeRule") : this.raw(hh, null, "beforeClose");
          let xh = hh.parent,
            Vh = 0;
          for (; xh && "root" !== xh.type;) Vh += 1, xh = xh.parent;
          if (Bh.includes("\n")) {
            let bh = this.raw(hh, null, "indent");
            if (bh.length)
              for (let hh = 0; hh < Vh; hh++) Bh += bh
          }
          return Bh
        }
        block(hh, bh) {
          let Bh, xh = this.raw(hh, "between", "beforeOpen");
          this.builder(bh + xh + "{", hh, "start"), hh.nodes && hh.nodes.length ? (this.body(hh), Bh = this.raw(hh, "after")) : Bh = this.raw(hh, "after", "emptyBody"), Bh && this.builder(Bh), this.builder("}", hh, "end")
        }
        body(hh) {
          let bh = hh.nodes.length - 1;
          for (; bh > 0 && "comment" === hh.nodes[bh].type;) bh -= 1;
          let Bh = this.raw(hh, "semicolon");
          for (let xh = 0; xh < hh.nodes.length; xh++) {
            let Vh = hh.nodes[xh],
              kh = this.raw(Vh, "before");
            kh && this.builder(kh), this.stringify(Vh, bh !== xh || Bh)
          }
        }
        comment(hh) {
          let bh = this.raw(hh, "left", "commentLeft"),
            Bh = this.raw(hh, "right", "commentRight");
          this.builder("/*" + bh + hh.text + Bh + "*/", hh)
        }
        decl(hh, bh) {
          let Bh = this.raw(hh, "between", "colon"),
            xh = hh.prop + Bh + this.rawValue(hh, "value");
          hh.important && (xh += hh.raws.important || " !important"), bh && (xh += ";"), this.builder(xh, hh)
        }
        document(hh) {
          this.body(hh)
        }
        raw(bh, Bh, xh) {
          let Vh;
          if (xh || (xh = Bh), Bh && (Vh = bh.raws[Bh], "undefined" !== typeof Vh)) return Vh;
          let kh = bh.parent;
          if ("before" === xh) {
            if (!kh || "root" === kh.type && kh.first === bh) return "";
            if (kh && "document" === kh.type) return ""
          }
          if (!kh) return hh[xh];
          let Oh = bh.root();
          if (Oh.rawCache || (Oh.rawCache = {}), "undefined" !== typeof Oh.rawCache[xh]) return Oh.rawCache[xh];
          if ("before" === xh || "after" === xh) return this.beforeAfter(bh, xh);
          {
            let hh = "raw" + ((vh = xh)[0].toUpperCase() + vh.slice(1));
            this[hh] ? Vh = this[hh](Oh, bh) : Oh.walk((hh => {
              if (Vh = hh.raws[Bh], "undefined" !== typeof Vh) return !1
            }))
          }
          var vh;
          return "undefined" === typeof Vh && (Vh = hh[xh]), Oh.rawCache[xh] = Vh, Vh
        }
        rawBeforeClose(hh) {
          let bh;
          return hh.walk((hh => {
            if (hh.nodes && hh.nodes.length > 0 && "undefined" !== typeof hh.raws.after) return bh = hh.raws.after, bh.includes("\n") && (bh = bh.replace(/[^\n]+$/, "")), !1
          })), bh && (bh = bh.replace(/\S/g, "")), bh
        }
        rawBeforeComment(hh, bh) {
          let Bh;
          return hh.walkComments((hh => {
            if ("undefined" !== typeof hh.raws.before) return Bh = hh.raws.before, Bh.includes("\n") && (Bh = Bh.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof Bh ? Bh = this.raw(bh, null, "beforeDecl") : Bh && (Bh = Bh.replace(/\S/g, "")), Bh
        }
        rawBeforeDecl(hh, bh) {
          let Bh;
          return hh.walkDecls((hh => {
            if ("undefined" !== typeof hh.raws.before) return Bh = hh.raws.before, Bh.includes("\n") && (Bh = Bh.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof Bh ? Bh = this.raw(bh, null, "beforeRule") : Bh && (Bh = Bh.replace(/\S/g, "")), Bh
        }
        rawBeforeOpen(hh) {
          let bh;
          return hh.walk((hh => {
            if ("decl" !== hh.type && (bh = hh.raws.between, "undefined" !== typeof bh)) return !1
          })), bh
        }
        rawBeforeRule(hh) {
          let bh;
          return hh.walk((Bh => {
            if (Bh.nodes && (Bh.parent !== hh || hh.first !== Bh) && "undefined" !== typeof Bh.raws.before) return bh = Bh.raws.before, bh.includes("\n") && (bh = bh.replace(/[^\n]+$/, "")), !1
          })), bh && (bh = bh.replace(/\S/g, "")), bh
        }
        rawColon(hh) {
          let bh;
          return hh.walkDecls((hh => {
            if ("undefined" !== typeof hh.raws.between) return bh = hh.raws.between.replace(/[^\s:]/g, ""), !1
          })), bh
        }
        rawEmptyBody(hh) {
          let bh;
          return hh.walk((hh => {
            if (hh.nodes && 0 === hh.nodes.length && (bh = hh.raws.after, "undefined" !== typeof bh)) return !1
          })), bh
        }
        rawIndent(hh) {
          if (hh.raws.indent) return hh.raws.indent;
          let bh;
          return hh.walk((Bh => {
            let xh = Bh.parent;
            if (xh && xh !== hh && xh.parent && xh.parent === hh && "undefined" !== typeof Bh.raws.before) {
              let hh = Bh.raws.before.split("\n");
              return bh = hh[hh.length - 1], bh = bh.replace(/\S/g, ""), !1
            }
          })), bh
        }
        rawSemicolon(hh) {
          let bh;
          return hh.walk((hh => {
            if (hh.nodes && hh.nodes.length && "decl" === hh.last.type && (bh = hh.raws.semicolon, "undefined" !== typeof bh)) return !1
          })), bh
        }
        rawValue(hh, bh) {
          let Bh = hh[bh],
            xh = hh.raws[bh];
          return xh && xh.value === Bh ? xh.raw : Bh
        }
        root(hh) {
          this.body(hh), hh.raws.after && this.builder(hh.raws.after)
        }
        rule(hh) {
          this.block(hh, this.rawValue(hh, "selector")), hh.raws.ownSemicolon && this.builder(hh.raws.ownSemicolon, hh, "end")
        }
        stringify(hh, bh) {
          if (!this[hh.type]) throw new Error("Unknown AST node type " + hh.type + ". Maybe you need to change PostCSS stringifier.");
          this[hh.type](hh, bh)
        }
      }
      return Cb = bh, bh.default = bh, Cb
    }

    function QB() {
      if (Qb) return Yb;
      Qb = 1;
      let hh = YB();

      function bh(bh, Bh) {
        new hh(Bh).stringify(bh)
      }
      return Yb = bh, bh.default = bh, Yb
    }

    function LB() {
      if (pb) return Lb;
      pb = 1;
      let {
        isClean: hh,
        my: bh
      } = iB(), Bh = wb(), xh = YB(), Vh = QB();

      function kh(hh, bh) {
        let Bh = new hh.constructor;
        for (let xh in hh) {
          if (!Object.prototype.hasOwnProperty.call(hh, xh)) continue;
          if ("proxyCache" === xh) continue;
          let Vh = hh[xh],
            Oh = typeof Vh;
          "parent" === xh && "object" === Oh ? bh && (Bh[xh] = bh) : "source" === xh ? Bh[xh] = Vh : Array.isArray(Vh) ? Bh[xh] = Vh.map((hh => kh(hh, Bh))) : ("object" === Oh && null !== Vh && (Vh = kh(Vh)), Bh[xh] = Vh)
        }
        return Bh
      }
      class Oh {
        constructor() {
          let Bh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          this.raws = {}, this[hh] = !1, this[bh] = !0;
          for (let hh in Bh)
            if ("nodes" === hh) {
              this.nodes = [];
              for (let bh of Bh[hh]) "function" === typeof bh.clone ? this.append(bh.clone()) : this.append(bh)
            } else this[hh] = Bh[hh]
        }
        addToError(hh) {
          if (hh.postcssNode = this, hh.stack && this.source && /\n\s{4}at /.test(hh.stack)) {
            let bh = this.source;
            hh.stack = hh.stack.replace(/\n\s{4}at /, `$&${bh.input.from}:${bh.start.line}:${bh.start.column}$&`)
          }
          return hh
        }
        after(hh) {
          return this.parent.insertAfter(this, hh), this
        }
        assign() {
          let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          for (let bh in hh) this[bh] = hh[bh];
          return this
        }
        before(hh) {
          return this.parent.insertBefore(this, hh), this
        }
        cleanRaws(hh) {
          delete this.raws.before, delete this.raws.after, hh || delete this.raws.between
        }
        clone() {
          let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            bh = kh(this);
          for (let Bh in hh) bh[Bh] = hh[Bh];
          return bh
        }
        cloneAfter() {
          let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            bh = this.clone(hh);
          return this.parent.insertAfter(this, bh), bh
        }
        cloneBefore() {
          let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            bh = this.clone(hh);
          return this.parent.insertBefore(this, bh), bh
        }
        error(hh) {
          let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.source) {
            let {
              end: Bh,
              start: xh
            } = this.rangeBy(bh);
            return this.source.input.error(hh, {
              column: xh.column,
              line: xh.line
            }, {
              column: Bh.column,
              line: Bh.line
            }, bh)
          }
          return new Bh(hh)
        }
        getProxyProcessor() {
          return {
            get: (hh, bh) => "proxyOf" === bh ? hh : "root" === bh ? () => hh.root().toProxy() : hh[bh],
            set: (hh, bh, Bh) => (hh[bh] === Bh || (hh[bh] = Bh, "prop" !== bh && "value" !== bh && "name" !== bh && "params" !== bh && "important" !== bh && "text" !== bh || hh.markDirty()), !0)
          }
        }
        markDirty() {
          if (this[hh]) {
            this[hh] = !1;
            let bh = this;
            for (; bh = bh.parent;) bh[hh] = !1
          }
        }
        next() {
          if (!this.parent) return;
          let hh = this.parent.index(this);
          return this.parent.nodes[hh + 1]
        }
        positionBy(hh, bh) {
          let Bh = this.source.start;
          if (hh.index) Bh = this.positionInside(hh.index, bh);
          else if (hh.word) {
            let xh = (bh = this.toString()).indexOf(hh.word); - 1 !== xh && (Bh = this.positionInside(xh, bh))
          }
          return Bh
        }
        positionInside(hh, bh) {
          let Bh = bh || this.toString(),
            xh = this.source.start.column,
            Vh = this.source.start.line;
          for (let kh = 0; kh < hh; kh++) "\n" === Bh[kh] ? (xh = 1, Vh += 1) : xh += 1;
          return {
            column: xh,
            line: Vh
          }
        }
        prev() {
          if (!this.parent) return;
          let hh = this.parent.index(this);
          return this.parent.nodes[hh - 1]
        }
        rangeBy(hh) {
          let bh = {
              column: this.source.start.column,
              line: this.source.start.line
            },
            Bh = this.source.end ? {
              column: this.source.end.column + 1,
              line: this.source.end.line
            } : {
              column: bh.column + 1,
              line: bh.line
            };
          if (hh.word) {
            let xh = this.toString(),
              Vh = xh.indexOf(hh.word); - 1 !== Vh && (bh = this.positionInside(Vh, xh), Bh = this.positionInside(Vh + hh.word.length, xh))
          } else hh.start ? bh = {
            column: hh.start.column,
            line: hh.start.line
          } : hh.index && (bh = this.positionInside(hh.index)), hh.end ? Bh = {
            column: hh.end.column,
            line: hh.end.line
          } : "number" === typeof hh.endIndex ? Bh = this.positionInside(hh.endIndex) : hh.index && (Bh = this.positionInside(hh.index + 1));
          return (Bh.line < bh.line || Bh.line === bh.line && Bh.column <= bh.column) && (Bh = {
            column: bh.column + 1,
            line: bh.line
          }), {
            end: Bh,
            start: bh
          }
        }
        raw(hh, bh) {
          return (new xh).raw(this, hh, bh)
        }
        remove() {
          return this.parent && this.parent.removeChild(this), this.parent = void 0, this
        }
        replaceWith() {
          if (this.parent) {
            let xh = this,
              Vh = !1;
            for (var hh = arguments.length, bh = new Array(hh), Bh = 0; Bh < hh; Bh++) bh[Bh] = arguments[Bh];
            for (let hh of bh) hh === this ? Vh = !0 : Vh ? (this.parent.insertAfter(xh, hh), xh = hh) : this.parent.insertBefore(xh, hh);
            Vh || this.remove()
          }
          return this
        }
        root() {
          let hh = this;
          for (; hh.parent && "document" !== hh.parent.type;) hh = hh.parent;
          return hh
        }
        toJSON(hh, bh) {
          let Bh = {},
            xh = null == bh;
          bh = bh || new Map;
          let Vh = 0;
          for (let kh in this) {
            if (!Object.prototype.hasOwnProperty.call(this, kh)) continue;
            if ("parent" === kh || "proxyCache" === kh) continue;
            let hh = this[kh];
            if (Array.isArray(hh)) Bh[kh] = hh.map((hh => "object" === typeof hh && hh.toJSON ? hh.toJSON(null, bh) : hh));
            else if ("object" === typeof hh && hh.toJSON) Bh[kh] = hh.toJSON(null, bh);
            else if ("source" === kh) {
              let xh = bh.get(hh.input);
              null == xh && (xh = Vh, bh.set(hh.input, Vh), Vh++), Bh[kh] = {
                end: hh.end,
                inputId: xh,
                start: hh.start
              }
            } else Bh[kh] = hh
          }
          return xh && (Bh.inputs = [...bh.keys()].map((hh => hh.toJSON()))), Bh
        }
        toProxy() {
          return this.proxyCache || (this.proxyCache = new Proxy(this, this.getProxyProcessor())), this.proxyCache
        }
        toString() {
          let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Vh;
          hh.stringify && (hh = hh.stringify);
          let bh = "";
          return hh(this, (hh => {
            bh += hh
          })), bh
        }
        warn(hh, bh, Bh) {
          let xh = {
            node: this
          };
          for (let Vh in Bh) xh[Vh] = Bh[Vh];
          return hh.warn(bh, xh)
        }
        get proxyOf() {
          return this
        }
      }
      return Lb = Oh, Oh.default = Oh, Lb
    }

    function pB() {
      if (Ib) return db;
      Ib = 1;
      let hh = LB();
      class bh extends hh {
        constructor(hh) {
          hh && "undefined" !== typeof hh.value && "string" !== typeof hh.value && (hh = {
            ...hh,
            value: String(hh.value)
          }), super(hh), this.type = "decl"
        }
        get variable() {
          return this.prop.startsWith("--") || "$" === this.prop[0]
        }
      }
      return db = bh, bh.default = bh, db
    }

    function dB() {
      if (Sb) return Jb;
      Sb = 1;
      return Jb = {
        nanoid: function() {
          let hh = "",
            bh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 21;
          for (; bh--;) hh += "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict" [64 * Math.random() | 0];
          return hh
        },
        customAlphabet: function(hh) {
          let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 21;
          return function() {
            let Bh = "",
              xh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : bh;
            for (; xh--;) Bh += hh[Math.random() * hh.length | 0];
            return Bh
          }
        }
      }, Jb
    }

    function IB() {
      if (Nb) return ab;
      Nb = 1;
      let {
        SourceMapConsumer: hh,
        SourceMapGenerator: bh
      } = Xb, {
        existsSync: Bh,
        readFileSync: xh
      } = Xb, {
        dirname: Vh,
        join: kh
      } = Xb;
      class Oh {
        constructor(hh, bh) {
          if (!1 === bh.map) return;
          this.loadAnnotation(hh), this.inline = this.startWith(this.annotation, "data:");
          let Bh = bh.map ? bh.map.prev : void 0,
            xh = this.loadMap(bh.from, Bh);
          !this.mapFile && bh.from && (this.mapFile = bh.from), this.mapFile && (this.root = Vh(this.mapFile)), xh && (this.text = xh)
        }
        consumer() {
          return this.consumerCache || (this.consumerCache = new hh(this.text)), this.consumerCache
        }
        decodeInline(hh) {
          if (/^data:application\/json;charset=utf-?8,/.test(hh) || /^data:application\/json,/.test(hh)) return decodeURIComponent(hh.substr(RegExp.lastMatch.length));
          if (/^data:application\/json;charset=utf-?8;base64,/.test(hh) || /^data:application\/json;base64,/.test(hh)) return bh = hh.substr(RegExp.lastMatch.length), Buffer ? Buffer.from(bh, "base64").toString() : window.atob(bh);
          var bh;
          let Bh = hh.match(/data:application\/json;([^,]+),/)[1];
          throw new Error("Unsupported source map encoding " + Bh)
        }
        getAnnotationURL(hh) {
          return hh.replace(/^\/\*\s*# sourceMappingURL=/, "").trim()
        }
        isMap(hh) {
          return "object" === typeof hh && ("string" === typeof hh.mappings || "string" === typeof hh._mappings || Array.isArray(hh.sections))
        }
        loadAnnotation(hh) {
          let bh = hh.match(/\/\*\s*# sourceMappingURL=/gm);
          if (!bh) return;
          let Bh = hh.lastIndexOf(bh.pop()),
            xh = hh.indexOf("*/", Bh);
          Bh > -1 && xh > -1 && (this.annotation = this.getAnnotationURL(hh.substring(Bh, xh)))
        }
        loadFile(hh) {
          if (this.root = Vh(hh), Bh(hh)) return this.mapFile = hh, xh(hh, "utf-8").toString().trim()
        }
        loadMap(Bh, xh) {
          if (!1 === xh) return !1;
          if (xh) {
            if ("string" === typeof xh) return xh;
            if ("function" !== typeof xh) {
              if (xh instanceof hh) return bh.fromSourceMap(xh).toString();
              if (xh instanceof bh) return xh.toString();
              if (this.isMap(xh)) return JSON.stringify(xh);
              throw new Error("Unsupported previous source map format: " + xh.toString())
            } {
              let hh = xh(Bh);
              if (hh) {
                let bh = this.loadFile(hh);
                if (!bh) throw new Error("Unable to load previous source map: " + hh.toString());
                return bh
              }
            }
          } else {
            if (this.inline) return this.decodeInline(this.annotation);
            if (this.annotation) {
              let hh = this.annotation;
              return Bh && (hh = kh(Vh(Bh), hh)), this.loadFile(hh)
            }
          }
        }
        startWith(hh, bh) {
          return !!hh && hh.substr(0, bh.length) === bh
        }
        withContent() {
          return !!(this.consumer().sourcesContent && this.consumer().sourcesContent.length > 0)
        }
      }
      return ab = Oh, Oh.default = Oh, ab
    }

    function JB() {
      if (Fb) return gb;
      Fb = 1;
      let {
        SourceMapConsumer: hh,
        SourceMapGenerator: bh
      } = Xb, {
        fileURLToPath: Bh,
        pathToFileURL: xh
      } = Xb, {
        isAbsolute: Vh,
        resolve: kh
      } = Xb, {
        nanoid: Oh
      } = dB(), vh = Xb, Zh = wb(), Rh = IB(), nh = Symbol("fromOffsetCache"), oh = Boolean(hh && bh), Wh = Boolean(kh && Vh);
      class Th {
        constructor(hh) {
          let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (null === hh || "undefined" === typeof hh || "object" === typeof hh && !hh.toString) throw new Error(`PostCSS received ${hh} instead of CSS string`);
          if (this.css = hh.toString(), "\ufeff" === this.css[0] || "\ufffe" === this.css[0] ? (this.hasBOM = !0, this.css = this.css.slice(1)) : this.hasBOM = !1, bh.from && (!Wh || /^\w+:\/\//.test(bh.from) || Vh(bh.from) ? this.file = bh.from : this.file = kh(bh.from)), Wh && oh) {
            let hh = new Rh(this.css, bh);
            if (hh.text) {
              this.map = hh;
              let bh = hh.consumer().file;
              !this.file && bh && (this.file = this.mapResolve(bh))
            }
          }
          this.file || (this.id = "<input css " + Oh(6) + ">"), this.map && (this.map.file = this.from)
        }
        error(hh, bh, Bh) {
          let Vh, kh, Oh, vh = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
          if (bh && "object" === typeof bh) {
            let hh = bh,
              xh = Bh;
            if ("number" === typeof hh.offset) {
              let xh = this.fromOffset(hh.offset);
              bh = xh.line, Bh = xh.col
            } else bh = hh.line, Bh = hh.column;
            if ("number" === typeof xh.offset) {
              let hh = this.fromOffset(xh.offset);
              kh = hh.line, Oh = hh.col
            } else kh = xh.line, Oh = xh.column
          } else if (!Bh) {
            let hh = this.fromOffset(bh);
            bh = hh.line, Bh = hh.col
          }
          let Rh = this.origin(bh, Bh, kh, Oh);
          return Vh = Rh ? new Zh(hh, void 0 === Rh.endLine ? Rh.line : {
            column: Rh.column,
            line: Rh.line
          }, void 0 === Rh.endLine ? Rh.column : {
            column: Rh.endColumn,
            line: Rh.endLine
          }, Rh.source, Rh.file, vh.plugin) : new Zh(hh, void 0 === kh ? bh : {
            column: Bh,
            line: bh
          }, void 0 === kh ? Bh : {
            column: Oh,
            line: kh
          }, this.css, this.file, vh.plugin), Vh.input = {
            column: Bh,
            endColumn: Oh,
            endLine: kh,
            line: bh,
            source: this.css
          }, this.file && (xh && (Vh.input.url = xh(this.file).toString()), Vh.input.file = this.file), Vh
        }
        fromOffset(hh) {
          let bh, Bh;
          if (this[nh]) Bh = this[nh];
          else {
            let hh = this.css.split("\n");
            Bh = new Array(hh.length);
            let bh = 0;
            for (let xh = 0, Vh = hh.length; xh < Vh; xh++) Bh[xh] = bh, bh += hh[xh].length + 1;
            this[nh] = Bh
          }
          bh = Bh[Bh.length - 1];
          let xh = 0;
          if (hh >= bh) xh = Bh.length - 1;
          else {
            let bh, Vh = Bh.length - 2;
            for (; xh < Vh;)
              if (bh = xh + (Vh - xh >> 1), hh < Bh[bh]) Vh = bh - 1;
              else {
                if (!(hh >= Bh[bh + 1])) {
                  xh = bh;
                  break
                }
                xh = bh + 1
              }
          }
          return {
            col: hh - Bh[xh] + 1,
            line: xh + 1
          }
        }
        mapResolve(hh) {
          return /^\w+:\/\//.test(hh) ? hh : kh(this.map.consumer().sourceRoot || this.map.root || ".", hh)
        }
        origin(hh, bh, kh, Oh) {
          if (!this.map) return !1;
          let vh, Zh, Rh = this.map.consumer(),
            nh = Rh.originalPositionFor({
              column: bh,
              line: hh
            });
          if (!nh.source) return !1;
          "number" === typeof kh && (vh = Rh.originalPositionFor({
            column: Oh,
            line: kh
          })), Zh = Vh(nh.source) ? xh(nh.source) : new URL(nh.source, this.map.consumer().sourceRoot || xh(this.map.mapFile));
          let oh = {
            column: nh.column,
            endColumn: vh && vh.column,
            endLine: vh && vh.line,
            line: nh.line,
            url: Zh.toString()
          };
          if ("file:" === Zh.protocol) {
            if (!Bh) throw new Error("file: protocol is not available in this PostCSS build");
            oh.file = Bh(Zh)
          }
          let Wh = Rh.sourceContentFor(nh.source);
          return Wh && (oh.source = Wh), oh
        }
        toJSON() {
          let hh = {};
          for (let bh of ["hasBOM", "css", "file", "id"]) null != this[bh] && (hh[bh] = this[bh]);
          return this.map && (hh.map = {
            ...this.map
          }, hh.map.consumerCache && (hh.map.consumerCache = void 0)), hh
        }
        get from() {
          return this.file || this.id
        }
      }
      return gb = Th, Th.default = Th, vh && vh.registerInput && vh.registerInput(Th), gb
    }

    function SB() {
      if (qb) return sb;
      qb = 1;
      let {
        SourceMapConsumer: hh,
        SourceMapGenerator: bh
      } = Xb, {
        dirname: Bh,
        relative: xh,
        resolve: Vh,
        sep: kh
      } = Xb, {
        pathToFileURL: Oh
      } = Xb, vh = JB(), Zh = Boolean(hh && bh), Rh = Boolean(Bh && Vh && xh && kh);
      return sb = class {
        constructor(hh, bh, Bh, xh) {
          this.stringify = hh, this.mapOpts = Bh.map || {}, this.root = bh, this.opts = Bh, this.css = xh, this.originalCSS = xh, this.usesFileUrls = !this.mapOpts.from && this.mapOpts.absolute, this.memoizedFileURLs = new Map, this.memoizedPaths = new Map, this.memoizedURLs = new Map
        }
        addAnnotation() {
          let hh;
          hh = this.isInline() ? "data:application/json;base64," + this.toBase64(this.map.toString()) : "string" === typeof this.mapOpts.annotation ? this.mapOpts.annotation : "function" === typeof this.mapOpts.annotation ? this.mapOpts.annotation(this.opts.to, this.root) : this.outputFile() + ".map";
          let bh = "\n";
          this.css.includes("\r\n") && (bh = "\r\n"), this.css += bh + "/*# sourceMappingURL=" + hh + " */"
        }
        applyPrevMaps() {
          for (let bh of this.previous()) {
            let xh, Vh = this.toUrl(this.path(bh.file)),
              kh = bh.root || Bh(bh.file);
            !1 === this.mapOpts.sourcesContent ? (xh = new hh(bh.text), xh.sourcesContent && (xh.sourcesContent = null)) : xh = bh.consumer(), this.map.applySourceMap(xh, Vh, this.toUrl(this.path(kh)))
          }
        }
        clearAnnotation() {
          if (!1 !== this.mapOpts.annotation)
            if (this.root) {
              let hh;
              for (let bh = this.root.nodes.length - 1; bh >= 0; bh--) hh = this.root.nodes[bh], "comment" === hh.type && 0 === hh.text.indexOf("# sourceMappingURL=") && this.root.removeChild(bh)
            } else this.css && (this.css = this.css.replace(/\n*?\/\*#[\S\s]*?\*\/$/gm, ""))
        }
        generate() {
          if (this.clearAnnotation(), Rh && Zh && this.isMap()) return this.generateMap();
          {
            let hh = "";
            return this.stringify(this.root, (bh => {
              hh += bh
            })), [hh]
          }
        }
        generateMap() {
          if (this.root) this.generateString();
          else if (1 === this.previous().length) {
            let hh = this.previous()[0].consumer();
            hh.file = this.outputFile(), this.map = bh.fromSourceMap(hh, {
              ignoreInvalidMapping: !0
            })
          } else this.map = new bh({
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
          this.css = "", this.map = new bh({
            file: this.outputFile(),
            ignoreInvalidMapping: !0
          });
          let hh, Bh, xh = 1,
            Vh = 1,
            kh = "<no source>",
            Oh = {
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
          this.stringify(this.root, ((bh, vh, Zh) => {
            if (this.css += bh, vh && "end" !== Zh && (Oh.generated.line = xh, Oh.generated.column = Vh - 1, vh.source && vh.source.start ? (Oh.source = this.sourcePath(vh), Oh.original.line = vh.source.start.line, Oh.original.column = vh.source.start.column - 1, this.map.addMapping(Oh)) : (Oh.source = kh, Oh.original.line = 1, Oh.original.column = 0, this.map.addMapping(Oh))), hh = bh.match(/\n/g), hh ? (xh += hh.length, Bh = bh.lastIndexOf("\n"), Vh = bh.length - Bh) : Vh += bh.length, vh && "start" !== Zh) {
              let hh = vh.parent || {
                raws: {}
              };
              ("decl" === vh.type || "atrule" === vh.type && !vh.nodes) && vh === hh.last && !hh.raws.semicolon || (vh.source && vh.source.end ? (Oh.source = this.sourcePath(vh), Oh.original.line = vh.source.end.line, Oh.original.column = vh.source.end.column - 1, Oh.generated.line = xh, Oh.generated.column = Vh - 2, this.map.addMapping(Oh)) : (Oh.source = kh, Oh.original.line = 1, Oh.original.column = 0, Oh.generated.line = xh, Oh.generated.column = Vh - 1, this.map.addMapping(Oh)))
            }
          }))
        }
        isAnnotation() {
          return !!this.isInline() || ("undefined" !== typeof this.mapOpts.annotation ? this.mapOpts.annotation : !this.previous().length || this.previous().some((hh => hh.annotation)))
        }
        isInline() {
          if ("undefined" !== typeof this.mapOpts.inline) return this.mapOpts.inline;
          let hh = this.mapOpts.annotation;
          return ("undefined" === typeof hh || !0 === hh) && (!this.previous().length || this.previous().some((hh => hh.inline)))
        }
        isMap() {
          return "undefined" !== typeof this.opts.map ? !!this.opts.map : this.previous().length > 0
        }
        isSourcesContent() {
          return "undefined" !== typeof this.mapOpts.sourcesContent ? this.mapOpts.sourcesContent : !this.previous().length || this.previous().some((hh => hh.withContent()))
        }
        outputFile() {
          return this.opts.to ? this.path(this.opts.to) : this.opts.from ? this.path(this.opts.from) : "to.css"
        }
        path(hh) {
          if (this.mapOpts.absolute) return hh;
          if (60 === hh.charCodeAt(0)) return hh;
          if (/^\w+:\/\//.test(hh)) return hh;
          let bh = this.memoizedPaths.get(hh);
          if (bh) return bh;
          let kh = this.opts.to ? Bh(this.opts.to) : ".";
          "string" === typeof this.mapOpts.annotation && (kh = Bh(Vh(kh, this.mapOpts.annotation)));
          let Oh = xh(kh, hh);
          return this.memoizedPaths.set(hh, Oh), Oh
        }
        previous() {
          if (!this.previousMaps)
            if (this.previousMaps = [], this.root) this.root.walk((hh => {
              if (hh.source && hh.source.input.map) {
                let bh = hh.source.input.map;
                this.previousMaps.includes(bh) || this.previousMaps.push(bh)
              }
            }));
            else {
              let hh = new vh(this.originalCSS, this.opts);
              hh.map && this.previousMaps.push(hh.map)
            } return this.previousMaps
        }
        setSourcesContent() {
          let hh = {};
          if (this.root) this.root.walk((bh => {
            if (bh.source) {
              let Bh = bh.source.input.from;
              if (Bh && !hh[Bh]) {
                hh[Bh] = !0;
                let xh = this.usesFileUrls ? this.toFileUrl(Bh) : this.toUrl(this.path(Bh));
                this.map.setSourceContent(xh, bh.source.input.css)
              }
            }
          }));
          else if (this.css) {
            let hh = this.opts.from ? this.toUrl(this.path(this.opts.from)) : "<no source>";
            this.map.setSourceContent(hh, this.css)
          }
        }
        sourcePath(hh) {
          return this.mapOpts.from ? this.toUrl(this.mapOpts.from) : this.usesFileUrls ? this.toFileUrl(hh.source.input.from) : this.toUrl(this.path(hh.source.input.from))
        }
        toBase64(hh) {
          return Buffer ? Buffer.from(hh).toString("base64") : window.btoa(unescape(encodeURIComponent(hh)))
        }
        toFileUrl(hh) {
          let bh = this.memoizedFileURLs.get(hh);
          if (bh) return bh;
          if (Oh) {
            let bh = Oh(hh).toString();
            return this.memoizedFileURLs.set(hh, bh), bh
          }
          throw new Error("`map.absolute` option is not available in this PostCSS build")
        }
        toUrl(hh) {
          let bh = this.memoizedURLs.get(hh);
          if (bh) return bh;
          "\\" === kh && (hh = hh.replace(/\\/g, "/"));
          let Bh = encodeURI(hh).replace(/[#?]/g, encodeURIComponent);
          return this.memoizedURLs.set(hh, Bh), Bh
        }
      }
    }

    function aB() {
      if (cb) return zb;
      cb = 1;
      let hh = LB();
      class bh extends hh {
        constructor(hh) {
          super(hh), this.type = "comment"
        }
      }
      return zb = bh, bh.default = bh, zb
    }

    function NB() {
      if (jb) return Db;
      jb = 1;
      let hh, bh, Bh, xh, {
          isClean: Vh,
          my: kh
        } = iB(),
        Oh = pB(),
        vh = aB(),
        Zh = LB();

      function Rh(hh) {
        return hh.map((hh => (hh.nodes && (hh.nodes = Rh(hh.nodes)), delete hh.source, hh)))
      }

      function nh(hh) {
        if (hh[Vh] = !1, hh.proxyOf.nodes)
          for (let bh of hh.proxyOf.nodes) nh(bh)
      }
      class oh extends Zh {
        append() {
          for (var hh = arguments.length, bh = new Array(hh), Bh = 0; Bh < hh; Bh++) bh[Bh] = arguments[Bh];
          for (let xh of bh) {
            let hh = this.normalize(xh, this.last);
            for (let bh of hh) this.proxyOf.nodes.push(bh)
          }
          return this.markDirty(), this
        }
        cleanRaws(hh) {
          if (super.cleanRaws(hh), this.nodes)
            for (let bh of this.nodes) bh.cleanRaws(hh)
        }
        each(hh) {
          if (!this.proxyOf.nodes) return;
          let bh, Bh, xh = this.getIterator();
          for (; this.indexes[xh] < this.proxyOf.nodes.length && (bh = this.indexes[xh], Bh = hh(this.proxyOf.nodes[bh], bh), !1 !== Bh);) this.indexes[xh] += 1;
          return delete this.indexes[xh], Bh
        }
        every(hh) {
          return this.nodes.every(hh)
        }
        getIterator() {
          this.lastEach || (this.lastEach = 0), this.indexes || (this.indexes = {}), this.lastEach += 1;
          let hh = this.lastEach;
          return this.indexes[hh] = 0, hh
        }
        getProxyProcessor() {
          return {
            get: (hh, bh) => "proxyOf" === bh ? hh : hh[bh] ? "each" === bh || "string" === typeof bh && bh.startsWith("walk") ? function() {
              for (var Bh = arguments.length, xh = new Array(Bh), Vh = 0; Vh < Bh; Vh++) xh[Vh] = arguments[Vh];
              return hh[bh](...xh.map((hh => "function" === typeof hh ? (bh, Bh) => hh(bh.toProxy(), Bh) : hh)))
            } : "every" === bh || "some" === bh ? Bh => hh[bh]((function(hh) {
              for (var bh = arguments.length, xh = new Array(bh > 1 ? bh - 1 : 0), Vh = 1; Vh < bh; Vh++) xh[Vh - 1] = arguments[Vh];
              return Bh(hh.toProxy(), ...xh)
            })) : "root" === bh ? () => hh.root().toProxy() : "nodes" === bh ? hh.nodes.map((hh => hh.toProxy())) : "first" === bh || "last" === bh ? hh[bh].toProxy() : hh[bh] : hh[bh],
            set: (hh, bh, Bh) => (hh[bh] === Bh || (hh[bh] = Bh, "name" !== bh && "params" !== bh && "selector" !== bh || hh.markDirty()), !0)
          }
        }
        index(hh) {
          return "number" === typeof hh ? hh : (hh.proxyOf && (hh = hh.proxyOf), this.proxyOf.nodes.indexOf(hh))
        }
        insertAfter(hh, bh) {
          let Bh, xh = this.index(hh),
            Vh = this.normalize(bh, this.proxyOf.nodes[xh]).reverse();
          xh = this.index(hh);
          for (let kh of Vh) this.proxyOf.nodes.splice(xh + 1, 0, kh);
          for (let kh in this.indexes) Bh = this.indexes[kh], xh < Bh && (this.indexes[kh] = Bh + Vh.length);
          return this.markDirty(), this
        }
        insertBefore(hh, bh) {
          let Bh, xh = this.index(hh),
            Vh = 0 === xh && "prepend",
            kh = this.normalize(bh, this.proxyOf.nodes[xh], Vh).reverse();
          xh = this.index(hh);
          for (let Oh of kh) this.proxyOf.nodes.splice(xh, 0, Oh);
          for (let Oh in this.indexes) Bh = this.indexes[Oh], xh <= Bh && (this.indexes[Oh] = Bh + kh.length);
          return this.markDirty(), this
        }
        normalize(xh, Zh) {
          if ("string" === typeof xh) xh = Rh(hh(xh).nodes);
          else if ("undefined" === typeof xh) xh = [];
          else if (Array.isArray(xh)) {
            xh = xh.slice(0);
            for (let hh of xh) hh.parent && hh.parent.removeChild(hh, "ignore")
          } else if ("root" === xh.type && "document" !== this.type) {
            xh = xh.nodes.slice(0);
            for (let hh of xh) hh.parent && hh.parent.removeChild(hh, "ignore")
          } else if (xh.type) xh = [xh];
          else if (xh.prop) {
            if ("undefined" === typeof xh.value) throw new Error("Value field is missed in node creation");
            "string" !== typeof xh.value && (xh.value = String(xh.value)), xh = [new Oh(xh)]
          } else if (xh.selector) xh = [new bh(xh)];
          else if (xh.name) xh = [new Bh(xh)];
          else {
            if (!xh.text) throw new Error("Unknown node type in node creation");
            xh = [new vh(xh)]
          }
          return xh.map((hh => (hh[kh] || oh.rebuild(hh), (hh = hh.proxyOf).parent && hh.parent.removeChild(hh), hh[Vh] && nh(hh), "undefined" === typeof hh.raws.before && Zh && "undefined" !== typeof Zh.raws.before && (hh.raws.before = Zh.raws.before.replace(/\S/g, "")), hh.parent = this.proxyOf, hh)))
        }
        prepend() {
          for (var hh = arguments.length, bh = new Array(hh), Bh = 0; Bh < hh; Bh++) bh[Bh] = arguments[Bh];
          bh = bh.reverse();
          for (let xh of bh) {
            let hh = this.normalize(xh, this.first, "prepend").reverse();
            for (let bh of hh) this.proxyOf.nodes.unshift(bh);
            for (let bh in this.indexes) this.indexes[bh] = this.indexes[bh] + hh.length
          }
          return this.markDirty(), this
        }
        push(hh) {
          return hh.parent = this, this.proxyOf.nodes.push(hh), this
        }
        removeAll() {
          for (let hh of this.proxyOf.nodes) hh.parent = void 0;
          return this.proxyOf.nodes = [], this.markDirty(), this
        }
        removeChild(hh) {
          let bh;
          hh = this.index(hh), this.proxyOf.nodes[hh].parent = void 0, this.proxyOf.nodes.splice(hh, 1);
          for (let Bh in this.indexes) bh = this.indexes[Bh], bh >= hh && (this.indexes[Bh] = bh - 1);
          return this.markDirty(), this
        }
        replaceValues(hh, bh, Bh) {
          return Bh || (Bh = bh, bh = {}), this.walkDecls((xh => {
            bh.props && !bh.props.includes(xh.prop) || bh.fast && !xh.value.includes(bh.fast) || (xh.value = xh.value.replace(hh, Bh))
          })), this.markDirty(), this
        }
        some(hh) {
          return this.nodes.some(hh)
        }
        walk(hh) {
          return this.each(((bh, Bh) => {
            let xh;
            try {
              xh = hh(bh, Bh)
            } catch (Vh) {
              throw bh.addToError(Vh)
            }
            return !1 !== xh && bh.walk && (xh = bh.walk(hh)), xh
          }))
        }
        walkAtRules(hh, bh) {
          return bh ? hh instanceof RegExp ? this.walk(((Bh, xh) => {
            if ("atrule" === Bh.type && hh.test(Bh.name)) return bh(Bh, xh)
          })) : this.walk(((Bh, xh) => {
            if ("atrule" === Bh.type && Bh.name === hh) return bh(Bh, xh)
          })) : (bh = hh, this.walk(((hh, Bh) => {
            if ("atrule" === hh.type) return bh(hh, Bh)
          })))
        }
        walkComments(hh) {
          return this.walk(((bh, Bh) => {
            if ("comment" === bh.type) return hh(bh, Bh)
          }))
        }
        walkDecls(hh, bh) {
          return bh ? hh instanceof RegExp ? this.walk(((Bh, xh) => {
            if ("decl" === Bh.type && hh.test(Bh.prop)) return bh(Bh, xh)
          })) : this.walk(((Bh, xh) => {
            if ("decl" === Bh.type && Bh.prop === hh) return bh(Bh, xh)
          })) : (bh = hh, this.walk(((hh, Bh) => {
            if ("decl" === hh.type) return bh(hh, Bh)
          })))
        }
        walkRules(hh, bh) {
          return bh ? hh instanceof RegExp ? this.walk(((Bh, xh) => {
            if ("rule" === Bh.type && hh.test(Bh.selector)) return bh(Bh, xh)
          })) : this.walk(((Bh, xh) => {
            if ("rule" === Bh.type && Bh.selector === hh) return bh(Bh, xh)
          })) : (bh = hh, this.walk(((hh, Bh) => {
            if ("rule" === hh.type) return bh(hh, Bh)
          })))
        }
        get first() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[0]
        }
        get last() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[this.proxyOf.nodes.length - 1]
        }
      }
      return oh.registerParse = bh => {
        hh = bh
      }, oh.registerRule = hh => {
        bh = hh
      }, oh.registerAtRule = hh => {
        Bh = hh
      }, oh.registerRoot = hh => {
        xh = hh
      }, Db = oh, oh.default = oh, oh.rebuild = hh => {
        "atrule" === hh.type ? Object.setPrototypeOf(hh, Bh.prototype) : "rule" === hh.type ? Object.setPrototypeOf(hh, bh.prototype) : "decl" === hh.type ? Object.setPrototypeOf(hh, Oh.prototype) : "comment" === hh.type ? Object.setPrototypeOf(hh, vh.prototype) : "root" === hh.type && Object.setPrototypeOf(hh, xh.prototype), hh[kh] = !0, hh.nodes && hh.nodes.forEach((hh => {
          oh.rebuild(hh)
        }))
      }, Db
    }

    function gB() {
      if (Gb) return eb;
      Gb = 1;
      let hh, bh, Bh = NB();
      class xh extends Bh {
        constructor(hh) {
          super({
            type: "document",
            ...hh
          }), this.nodes || (this.nodes = [])
        }
        toResult() {
          let Bh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new hh(new bh, this, Bh).stringify()
        }
      }
      return xh.registerLazyResult = bh => {
        hh = bh
      }, xh.registerProcessor = hh => {
        bh = hh
      }, eb = xh, xh.default = xh, eb
    }

    function FB() {
      if (Pb) return yb;
      Pb = 1;
      let hh = {};
      return yb = function(bh) {
        hh[bh] || (hh[bh] = !0, "undefined" !== typeof console && console.warn && console.warn(bh))
      }
    }

    function sB() {
      if (Ub) return rb;
      Ub = 1;
      class hh {
        constructor(hh) {
          let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.type = "warning", this.text = hh, bh.node && bh.node.source) {
            let hh = bh.node.rangeBy(bh);
            this.line = hh.start.line, this.column = hh.start.column, this.endLine = hh.end.line, this.endColumn = hh.end.column
          }
          for (let Bh in bh) this[Bh] = bh[Bh]
        }
        toString() {
          return this.node ? this.node.error(this.text, {
            index: this.index,
            plugin: this.plugin,
            word: this.word
          }).message : this.plugin ? this.plugin + ": " + this.text : this.text
        }
      }
      return rb = hh, hh.default = hh, rb
    }

    function qB() {
      if (Mb) return Ab;
      Mb = 1;
      let hh = sB();
      class bh {
        constructor(hh, bh, Bh) {
          this.processor = hh, this.messages = [], this.root = bh, this.opts = Bh, this.css = void 0, this.map = void 0
        }
        toString() {
          return this.css
        }
        warn(bh) {
          let Bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          Bh.plugin || this.lastPlugin && this.lastPlugin.postcssPlugin && (Bh.plugin = this.lastPlugin.postcssPlugin);
          let xh = new hh(bh, Bh);
          return this.messages.push(xh), xh
        }
        warnings() {
          return this.messages.filter((hh => "warning" === hh.type))
        }
        get content() {
          return this.css
        }
      }
      return Ab = bh, bh.default = bh, Ab
    }

    function zB() {
      if (bB) return hB;
      bB = 1;
      let hh = NB();
      class bh extends hh {
        constructor(hh) {
          super(hh), this.type = "atrule"
        }
        append() {
          return this.proxyOf.nodes || (this.nodes = []), super.append(...arguments)
        }
        prepend() {
          return this.proxyOf.nodes || (this.nodes = []), super.prepend(...arguments)
        }
      }
      return hB = bh, bh.default = bh, hh.registerAtRule(bh), hB
    }

    function cB() {
      if (xB) return BB;
      xB = 1;
      let hh, bh, Bh = NB();
      class xh extends Bh {
        constructor(hh) {
          super(hh), this.type = "root", this.nodes || (this.nodes = [])
        }
        normalize(hh, bh, Bh) {
          let xh = super.normalize(hh);
          if (bh)
            if ("prepend" === Bh) this.nodes.length > 1 ? bh.raws.before = this.nodes[1].raws.before : delete bh.raws.before;
            else if (this.first !== bh)
            for (let Vh of xh) Vh.raws.before = bh.raws.before;
          return xh
        }
        removeChild(hh, bh) {
          let Bh = this.index(hh);
          return !bh && 0 === Bh && this.nodes.length > 1 && (this.nodes[1].raws.before = this.nodes[Bh].raws.before), super.removeChild(hh)
        }
        toResult() {
          let Bh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new hh(new bh, this, Bh).stringify()
        }
      }
      return xh.registerLazyResult = bh => {
        hh = bh
      }, xh.registerProcessor = hh => {
        bh = hh
      }, BB = xh, xh.default = xh, Bh.registerRoot(xh), BB
    }

    function DB() {
      if (kB) return VB;
      kB = 1;
      let hh = {
        comma: bh => hh.split(bh, [","], !0),
        space: bh => hh.split(bh, [" ", "\n", "\t"]),
        split(hh, bh, Bh) {
          let xh = [],
            Vh = "",
            kh = !1,
            Oh = 0,
            vh = !1,
            Zh = "",
            Rh = !1;
          for (let nh of hh) Rh ? Rh = !1 : "\\" === nh ? Rh = !0 : vh ? nh === Zh && (vh = !1) : '"' === nh || "'" === nh ? (vh = !0, Zh = nh) : "(" === nh ? Oh += 1 : ")" === nh ? Oh > 0 && (Oh -= 1) : 0 === Oh && bh.includes(nh) && (kh = !0), kh ? ("" !== Vh && xh.push(Vh.trim()), Vh = "", kh = !1) : Vh += nh;
          return (Bh || "" !== Vh) && xh.push(Vh.trim()), xh
        }
      };
      return VB = hh, hh.default = hh, VB
    }

    function jB() {
      if (vB) return OB;
      vB = 1;
      let hh = NB(),
        bh = DB();
      class Bh extends hh {
        constructor(hh) {
          super(hh), this.type = "rule", this.nodes || (this.nodes = [])
        }
        get selectors() {
          return bh.comma(this.selector)
        }
        set selectors(hh) {
          let bh = this.selector ? this.selector.match(/,\s*/) : null,
            Bh = bh ? bh[0] : "," + this.raw("between", "beforeOpen");
          this.selector = hh.join(Bh)
        }
      }
      return OB = Bh, Bh.default = Bh, hh.registerRule(Bh), OB
    }

    function eB() {
      if (RB) return ZB;
      RB = 1;
      let hh = pB(),
        bh = function() {
          if (ub) return Eb;
          ub = 1;
          const hh = "'".charCodeAt(0),
            bh = '"'.charCodeAt(0),
            Bh = "\\".charCodeAt(0),
            xh = "/".charCodeAt(0),
            Vh = "\n".charCodeAt(0),
            kh = " ".charCodeAt(0),
            Oh = "\f".charCodeAt(0),
            vh = "\t".charCodeAt(0),
            Zh = "\r".charCodeAt(0),
            Rh = "[".charCodeAt(0),
            nh = "]".charCodeAt(0),
            oh = "(".charCodeAt(0),
            Wh = ")".charCodeAt(0),
            Th = "{".charCodeAt(0),
            Hh = "}".charCodeAt(0),
            th = ";".charCodeAt(0),
            fh = "*".charCodeAt(0),
            Xh = ":".charCodeAt(0),
            Kh = "@".charCodeAt(0),
            mh = /[\t\n\f\r "#'()/;[\\\]{}]/g,
            wh = /[\t\n\f\r !"#'():;@[\\\]{}]|\/(?=\*)/g,
            lh = /.[\r\n"'(/\\]/,
            Ch = /[\da-f]/i;
          return Eb = function(ih) {
            let Yh, Qh, Lh, ph, dh, Ih, Jh, Sh, ah, Nh, gh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
              Fh = ih.css.valueOf(),
              sh = gh.ignoreErrors,
              qh = Fh.length,
              zh = 0,
              ch = [],
              Dh = [];

            function jh(hh) {
              throw ih.error("Unclosed " + hh, zh)
            }
            return {
              back: function(hh) {
                Dh.push(hh)
              },
              endOfFile: function() {
                return 0 === Dh.length && zh >= qh
              },
              nextToken: function(ih) {
                if (Dh.length) return Dh.pop();
                if (zh >= qh) return;
                let gh = !!ih && ih.ignoreUnclosed;
                switch (Yh = Fh.charCodeAt(zh), Yh) {
                  case Vh:
                  case kh:
                  case vh:
                  case Zh:
                  case Oh:
                    Qh = zh;
                    do {
                      Qh += 1, Yh = Fh.charCodeAt(Qh)
                    } while (Yh === kh || Yh === Vh || Yh === vh || Yh === Zh || Yh === Oh);
                    Nh = ["space", Fh.slice(zh, Qh)], zh = Qh - 1;
                    break;
                  case Rh:
                  case nh:
                  case Th:
                  case Hh:
                  case Xh:
                  case th:
                  case Wh: {
                    let hh = String.fromCharCode(Yh);
                    Nh = [hh, hh, zh];
                    break
                  }
                  case oh:
                    if (Sh = ch.length ? ch.pop()[1] : "", ah = Fh.charCodeAt(zh + 1), "url" === Sh && ah !== hh && ah !== bh && ah !== kh && ah !== Vh && ah !== vh && ah !== Oh && ah !== Zh) {
                      Qh = zh;
                      do {
                        if (Ih = !1, Qh = Fh.indexOf(")", Qh + 1), -1 === Qh) {
                          if (sh || gh) {
                            Qh = zh;
                            break
                          }
                          jh("bracket")
                        }
                        for (Jh = Qh; Fh.charCodeAt(Jh - 1) === Bh;) Jh -= 1, Ih = !Ih
                      } while (Ih);
                      Nh = ["brackets", Fh.slice(zh, Qh + 1), zh, Qh], zh = Qh
                    } else Qh = Fh.indexOf(")", zh + 1), ph = Fh.slice(zh, Qh + 1), -1 === Qh || lh.test(ph) ? Nh = ["(", "(", zh] : (Nh = ["brackets", ph, zh, Qh], zh = Qh);
                    break;
                  case hh:
                  case bh:
                    Lh = Yh === hh ? "'" : '"', Qh = zh;
                    do {
                      if (Ih = !1, Qh = Fh.indexOf(Lh, Qh + 1), -1 === Qh) {
                        if (sh || gh) {
                          Qh = zh + 1;
                          break
                        }
                        jh("string")
                      }
                      for (Jh = Qh; Fh.charCodeAt(Jh - 1) === Bh;) Jh -= 1, Ih = !Ih
                    } while (Ih);
                    Nh = ["string", Fh.slice(zh, Qh + 1), zh, Qh], zh = Qh;
                    break;
                  case Kh:
                    mh.lastIndex = zh + 1, mh.test(Fh), Qh = 0 === mh.lastIndex ? Fh.length - 1 : mh.lastIndex - 2, Nh = ["at-word", Fh.slice(zh, Qh + 1), zh, Qh], zh = Qh;
                    break;
                  case Bh:
                    for (Qh = zh, dh = !0; Fh.charCodeAt(Qh + 1) === Bh;) Qh += 1, dh = !dh;
                    if (Yh = Fh.charCodeAt(Qh + 1), dh && Yh !== xh && Yh !== kh && Yh !== Vh && Yh !== vh && Yh !== Zh && Yh !== Oh && (Qh += 1, Ch.test(Fh.charAt(Qh)))) {
                      for (; Ch.test(Fh.charAt(Qh + 1));) Qh += 1;
                      Fh.charCodeAt(Qh + 1) === kh && (Qh += 1)
                    }
                    Nh = ["word", Fh.slice(zh, Qh + 1), zh, Qh], zh = Qh;
                    break;
                  default:
                    Yh === xh && Fh.charCodeAt(zh + 1) === fh ? (Qh = Fh.indexOf("*/", zh + 2) + 1, 0 === Qh && (sh || gh ? Qh = Fh.length : jh("comment")), Nh = ["comment", Fh.slice(zh, Qh + 1), zh, Qh], zh = Qh) : (wh.lastIndex = zh + 1, wh.test(Fh), Qh = 0 === wh.lastIndex ? Fh.length - 1 : wh.lastIndex - 2, Nh = ["word", Fh.slice(zh, Qh + 1), zh, Qh], ch.push(Nh), zh = Qh)
                }
                return zh++, Nh
              },
              position: function() {
                return zh
              }
            }
          }, Eb
        }(),
        Bh = aB(),
        xh = zB(),
        Vh = cB(),
        kh = jB();
      const Oh = {
        empty: !0,
        space: !0
      };
      return ZB = class {
        constructor(hh) {
          this.input = hh, this.root = new Vh, this.current = this.root, this.spaces = "", this.semicolon = !1, this.createTokenizer(), this.root.source = {
            input: hh,
            start: {
              column: 1,
              line: 1,
              offset: 0
            }
          }
        }
        atrule(hh) {
          let bh, Bh, Vh, kh = new xh;
          kh.name = hh[1].slice(1), "" === kh.name && this.unnamedAtrule(kh, hh), this.init(kh, hh[2]);
          let Oh = !1,
            vh = !1,
            Zh = [],
            Rh = [];
          for (; !this.tokenizer.endOfFile();) {
            if (bh = (hh = this.tokenizer.nextToken())[0], "(" === bh || "[" === bh ? Rh.push("(" === bh ? ")" : "]") : "{" === bh && Rh.length > 0 ? Rh.push("}") : bh === Rh[Rh.length - 1] && Rh.pop(), 0 === Rh.length) {
              if (";" === bh) {
                kh.source.end = this.mC(hh[2]), kh.source.end.offset++, this.semicolon = !0;
                break
              }
              if ("{" === bh) {
                vh = !0;
                break
              }
              if ("}" === bh) {
                if (Zh.length > 0) {
                  for (Vh = Zh.length - 1, Bh = Zh[Vh]; Bh && "space" === Bh[0];) Bh = Zh[--Vh];
                  Bh && (kh.source.end = this.mC(Bh[3] || Bh[2]), kh.source.end.offset++)
                }
                this.end(hh);
                break
              }
              Zh.push(hh)
            } else Zh.push(hh);
            if (this.tokenizer.endOfFile()) {
              Oh = !0;
              break
            }
          }
          kh.raws.between = this.spacesAndCommentsFromEnd(Zh), Zh.length ? (kh.raws.afterName = this.spacesAndCommentsFromStart(Zh), this.raw(kh, "params", Zh), Oh && (hh = Zh[Zh.length - 1], kh.source.end = this.mC(hh[3] || hh[2]), kh.source.end.offset++, this.spaces = kh.raws.between, kh.raws.between = "")) : (kh.raws.afterName = "", kh.params = ""), vh && (kh.nodes = [], this.current = kh)
        }
        checkMissedSemicolon(hh) {
          let bh = this.colon(hh);
          if (!1 === bh) return;
          let Bh, xh = 0;
          for (let Vh = bh - 1; Vh >= 0 && (Bh = hh[Vh], "space" === Bh[0] || (xh += 1, 2 !== xh)); Vh--);
          throw this.input.error("Missed semicolon", "word" === Bh[0] ? Bh[3] + 1 : Bh[2])
        }
        colon(hh) {
          let bh, Bh, xh, Vh = 0;
          for (let [kh, Oh] of hh.entries()) {
            if (bh = Oh, Bh = bh[0], "(" === Bh && (Vh += 1), ")" === Bh && (Vh -= 1), 0 === Vh && ":" === Bh) {
              if (xh) {
                if ("word" === xh[0] && "progid" === xh[1]) continue;
                return kh
              }
              this.doubleColon(bh)
            }
            xh = bh
          }
          return !1
        }
        comment(hh) {
          let bh = new Bh;
          this.init(bh, hh[2]), bh.source.end = this.mC(hh[3] || hh[2]), bh.source.end.offset++;
          let xh = hh[1].slice(2, -2);
          if (/^\s*$/.test(xh)) bh.text = "", bh.raws.left = xh, bh.raws.right = "";
          else {
            let hh = xh.match(/^(\s*)([^]*\S)(\s*)$/);
            bh.text = hh[2], bh.raws.left = hh[1], bh.raws.right = hh[3]
          }
        }
        createTokenizer() {
          this.tokenizer = bh(this.input)
        }
        decl(bh, Bh) {
          let xh = new hh;
          this.init(xh, bh[0][2]);
          let Vh, kh = bh[bh.length - 1];
          for (";" === kh[0] && (this.semicolon = !0, bh.pop()), xh.source.end = this.mC(kh[3] || kh[2] || function(hh) {
              for (let bh = hh.length - 1; bh >= 0; bh--) {
                let Bh = hh[bh],
                  xh = Bh[3] || Bh[2];
                if (xh) return xh
              }
            }(bh)), xh.source.end.offset++;
            "word" !== bh[0][0];) 1 === bh.length && this.unknownWord(bh), xh.raws.before += bh.shift()[1];
          for (xh.source.start = this.mC(bh[0][2]), xh.prop = ""; bh.length;) {
            let hh = bh[0][0];
            if (":" === hh || "space" === hh || "comment" === hh) break;
            xh.prop += bh.shift()[1]
          }
          for (xh.raws.between = ""; bh.length;) {
            if (Vh = bh.shift(), ":" === Vh[0]) {
              xh.raws.between += Vh[1];
              break
            }
            "word" === Vh[0] && /\w/.test(Vh[1]) && this.unknownWord([Vh]), xh.raws.between += Vh[1]
          }
          "_" !== xh.prop[0] && "*" !== xh.prop[0] || (xh.raws.before += xh.prop[0], xh.prop = xh.prop.slice(1));
          let Oh, vh = [];
          for (; bh.length && (Oh = bh[0][0], "space" === Oh || "comment" === Oh);) vh.push(bh.shift());
          this.precheckMissedSemicolon(bh);
          for (let hh = bh.length - 1; hh >= 0; hh--) {
            if (Vh = bh[hh], "!important" === Vh[1].toLowerCase()) {
              xh.important = !0;
              let Bh = this.stringFrom(bh, hh);
              Bh = this.spacesFromEnd(bh) + Bh, " !important" !== Bh && (xh.raws.important = Bh);
              break
            }
            if ("important" === Vh[1].toLowerCase()) {
              let Bh = bh.slice(0),
                Vh = "";
              for (let bh = hh; bh > 0; bh--) {
                let hh = Bh[bh][0];
                if (0 === Vh.trim().indexOf("!") && "space" !== hh) break;
                Vh = Bh.pop()[1] + Vh
              }
              0 === Vh.trim().indexOf("!") && (xh.important = !0, xh.raws.important = Vh, bh = Bh)
            }
            if ("space" !== Vh[0] && "comment" !== Vh[0]) break
          }
          bh.some((hh => "space" !== hh[0] && "comment" !== hh[0])) && (xh.raws.between += vh.map((hh => hh[1])).join(""), vh = []), this.raw(xh, "value", vh.concat(bh), Bh), xh.value.includes(":") && !Bh && this.checkMissedSemicolon(bh)
        }
        doubleColon(hh) {
          throw this.input.error("Double colon", {
            offset: hh[2]
          }, {
            offset: hh[2] + hh[1].length
          })
        }
        emptyRule(hh) {
          let bh = new kh;
          this.init(bh, hh[2]), bh.selector = "", bh.raws.between = "", this.current = bh
        }
        end(hh) {
          this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.semicolon = !1, this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.spaces = "", this.current.parent ? (this.current.source.end = this.mC(hh[2]), this.current.source.end.offset++, this.current = this.current.parent) : this.unexpectedClose(hh)
        }
        endFile() {
          this.current.parent && this.unclosedBlock(), this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.root.source.end = this.mC(this.tokenizer.position())
        }
        freeSemicolon(hh) {
          if (this.spaces += hh[1], this.current.nodes) {
            let hh = this.current.nodes[this.current.nodes.length - 1];
            hh && "rule" === hh.type && !hh.raws.ownSemicolon && (hh.raws.ownSemicolon = this.spaces, this.spaces = "")
          }
        }
        mC(hh) {
          let bh = this.input.fromOffset(hh);
          return {
            column: bh.col,
            line: bh.line,
            offset: hh
          }
        }
        init(hh, bh) {
          this.current.push(hh), hh.source = {
            input: this.input,
            start: this.mC(bh)
          }, hh.raws.before = this.spaces, this.spaces = "", "comment" !== hh.type && (this.semicolon = !1)
        }
        other(hh) {
          let bh = !1,
            Bh = null,
            xh = !1,
            Vh = null,
            kh = [],
            Oh = hh[1].startsWith("--"),
            vh = [],
            Zh = hh;
          for (; Zh;) {
            if (Bh = Zh[0], vh.push(Zh), "(" === Bh || "[" === Bh) Vh || (Vh = Zh), kh.push("(" === Bh ? ")" : "]");
            else if (Oh && xh && "{" === Bh) Vh || (Vh = Zh), kh.push("}");
            else if (0 === kh.length) {
              if (";" === Bh) {
                if (xh) return void this.decl(vh, Oh);
                break
              }
              if ("{" === Bh) return void this.rule(vh);
              if ("}" === Bh) {
                this.tokenizer.back(vh.pop()), bh = !0;
                break
              }
              ":" === Bh && (xh = !0)
            } else Bh === kh[kh.length - 1] && (kh.pop(), 0 === kh.length && (Vh = null));
            Zh = this.tokenizer.nextToken()
          }
          if (this.tokenizer.endOfFile() && (bh = !0), kh.length > 0 && this.unclosedBracket(Vh), bh && xh) {
            if (!Oh)
              for (; vh.length && (Zh = vh[vh.length - 1][0], "space" === Zh || "comment" === Zh);) this.tokenizer.back(vh.pop());
            this.decl(vh, Oh)
          } else this.unknownWord(vh)
        }
        parse() {
          let hh;
          for (; !this.tokenizer.endOfFile();) switch (hh = this.tokenizer.nextToken(), hh[0]) {
            case "space":
              this.spaces += hh[1];
              break;
            case ";":
              this.freeSemicolon(hh);
              break;
            case "}":
              this.end(hh);
              break;
            case "comment":
              this.comment(hh);
              break;
            case "at-word":
              this.atrule(hh);
              break;
            case "{":
              this.emptyRule(hh);
              break;
            default:
              this.other(hh)
          }
          this.endFile()
        }
        precheckMissedSemicolon() {}
        raw(hh, bh, Bh, xh) {
          let Vh, kh, vh, Zh, Rh = Bh.length,
            nh = "",
            oh = !0;
          for (let Wh = 0; Wh < Rh; Wh += 1) Vh = Bh[Wh], kh = Vh[0], "space" !== kh || Wh !== Rh - 1 || xh ? "comment" === kh ? (Zh = Bh[Wh - 1] ? Bh[Wh - 1][0] : "empty", vh = Bh[Wh + 1] ? Bh[Wh + 1][0] : "empty", Oh[Zh] || Oh[vh] || "," === nh.slice(-1) ? oh = !1 : nh += Vh[1]) : nh += Vh[1] : oh = !1;
          if (!oh) {
            let xh = Bh.reduce(((hh, bh) => hh + bh[1]), "");
            hh.raws[bh] = {
              raw: xh,
              value: nh
            }
          }
          hh[bh] = nh
        }
        rule(hh) {
          hh.pop();
          let bh = new kh;
          this.init(bh, hh[0][2]), bh.raws.between = this.spacesAndCommentsFromEnd(hh), this.raw(bh, "selector", hh), this.current = bh
        }
        spacesAndCommentsFromEnd(hh) {
          let bh, Bh = "";
          for (; hh.length && (bh = hh[hh.length - 1][0], "space" === bh || "comment" === bh);) Bh = hh.pop()[1] + Bh;
          return Bh
        }
        spacesAndCommentsFromStart(hh) {
          let bh, Bh = "";
          for (; hh.length && (bh = hh[0][0], "space" === bh || "comment" === bh);) Bh += hh.shift()[1];
          return Bh
        }
        spacesFromEnd(hh) {
          let bh, Bh = "";
          for (; hh.length && (bh = hh[hh.length - 1][0], "space" === bh);) Bh = hh.pop()[1] + Bh;
          return Bh
        }
        stringFrom(hh, bh) {
          let Bh = "";
          for (let xh = bh; xh < hh.length; xh++) Bh += hh[xh][1];
          return hh.splice(bh, hh.length - bh), Bh
        }
        unclosedBlock() {
          let hh = this.current.source.start;
          throw this.input.error("Unclosed block", hh.line, hh.column)
        }
        unclosedBracket(hh) {
          throw this.input.error("Unclosed bracket", {
            offset: hh[2]
          }, {
            offset: hh[2] + 1
          })
        }
        unexpectedClose(hh) {
          throw this.input.error("Unexpected }", {
            offset: hh[2]
          }, {
            offset: hh[2] + 1
          })
        }
        unknownWord(hh) {
          throw this.input.error("Unknown word", {
            offset: hh[0][2]
          }, {
            offset: hh[0][2] + hh[0][1].length
          })
        }
        unnamedAtrule(hh, bh) {
          throw this.input.error("At-rule without name", {
            offset: bh[2]
          }, {
            offset: bh[2] + bh[1].length
          })
        }
      }
    }

    function GB() {
      if (oB) return nB;
      oB = 1;
      let hh = NB(),
        bh = eB(),
        Bh = JB();

      function xh(hh, xh) {
        let Vh = new Bh(hh, xh),
          kh = new bh(Vh);
        try {
          kh.parse()
        } catch (Oh) {
          throw Oh
        }
        return kh.root
      }
      return nB = xh, xh.default = xh, hh.registerParse(xh), nB
    }

    function yB() {
      if (TB) return WB;
      TB = 1;
      let {
        isClean: hh,
        my: bh
      } = iB(), Bh = SB(), xh = QB(), Vh = NB(), kh = gB(), Oh = (FB(), qB()), vh = GB(), Zh = cB();
      const Rh = {
          atrule: "AtRule",
          comment: "Comment",
          decl: "Declaration",
          document: "Document",
          root: "Root",
          rule: "Rule"
        },
        nh = {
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
        oh = {
          Once: !0,
          postcssPlugin: !0,
          prepare: !0
        };

      function Wh(hh) {
        return "object" === typeof hh && "function" === typeof hh.then
      }

      function Th(hh) {
        let bh = !1,
          Bh = Rh[hh.type];
        return "decl" === hh.type ? bh = hh.prop.toLowerCase() : "atrule" === hh.type && (bh = hh.name.toLowerCase()), bh && hh.append ? [Bh, Bh + "-" + bh, 0, Bh + "Exit", Bh + "Exit-" + bh] : bh ? [Bh, Bh + "-" + bh, Bh + "Exit", Bh + "Exit-" + bh] : hh.append ? [Bh, 0, Bh + "Exit"] : [Bh, Bh + "Exit"]
      }

      function Hh(hh) {
        let bh;
        return bh = "document" === hh.type ? ["Document", 0, "DocumentExit"] : "root" === hh.type ? ["Root", 0, "RootExit"] : Th(hh), {
          eventIndex: 0,
          events: bh,
          iterator: 0,
          node: hh,
          visitorIndex: 0,
          visitors: []
        }
      }

      function th(bh) {
        return bh[hh] = !1, bh.nodes && bh.nodes.forEach((hh => th(hh))), bh
      }
      let fh = {};
      class Xh {
        constructor(hh, Bh, xh) {
          let kh;
          if (this.stringified = !1, this.processed = !1, "object" !== typeof Bh || null === Bh || "root" !== Bh.type && "document" !== Bh.type)
            if (Bh instanceof Xh || Bh instanceof Oh) kh = th(Bh.root), Bh.map && ("undefined" === typeof xh.map && (xh.map = {}), xh.map.inline || (xh.map.inline = !1), xh.map.prev = Bh.map);
            else {
              let hh = vh;
              xh.syntax && (hh = xh.syntax.parse), xh.parser && (hh = xh.parser), hh.parse && (hh = hh.parse);
              try {
                kh = hh(Bh, xh)
              } catch (Zh) {
                this.processed = !0, this.error = Zh
              }
              kh && !kh[bh] && Vh.rebuild(kh)
            }
          else kh = th(Bh);
          this.result = new Oh(hh, kh, xh), this.helpers = {
            ...fh,
            postcss: fh,
            result: this.result
          }, this.plugins = this.processor.plugins.map((hh => "object" === typeof hh && hh.prepare ? {
            ...hh,
            ...hh.prepare(this.result)
          } : hh))
        }
        async () {
          return this.error ? Promise.reject(this.error) : this.processed ? Promise.resolve(this.result) : (this.processing || (this.processing = this.runAsync()), this.processing)
        } catch (hh) {
          return this.async().catch(hh)
        } finally(hh) {
          return this.async().then(hh, hh)
        }
        getAsyncError() {
          throw new Error("Use process(css).then(cb) to work with async plugins")
        }
        handleError(hh, bh) {
          let Bh = this.result.lastPlugin;
          try {
            bh && bh.addToError(hh), this.error = hh, "CssSyntaxError" !== hh.name || hh.plugin ? Bh.postcssVersion : (hh.plugin = Bh.postcssPlugin, hh.setMessage())
          } catch (xh) {
            console && console.error && console.error(xh)
          }
          return hh
        }
        prepareVisitors() {
          this.listeners = {};
          let hh = (hh, bh, Bh) => {
            this.listeners[bh] || (this.listeners[bh] = []), this.listeners[bh].push([hh, Bh])
          };
          for (let bh of this.plugins)
            if ("object" === typeof bh)
              for (let Bh in bh) {
                if (!nh[Bh] && /^[A-Z]/.test(Bh)) throw new Error(`Unknown event ${Bh} in ${bh.postcssPlugin}. Try to update PostCSS (${this.processor.version} now).`);
                if (!oh[Bh])
                  if ("object" === typeof bh[Bh])
                    for (let xh in bh[Bh]) hh(bh, "*" === xh ? Bh : Bh + "-" + xh.toLowerCase(), bh[Bh][xh]);
                  else "function" === typeof bh[Bh] && hh(bh, Bh, bh[Bh])
              }
          this.hasListener = Object.keys(this.listeners).length > 0
        }
        async runAsync() {
          this.plugin = 0;
          for (let hh = 0; hh < this.plugins.length; hh++) {
            let Bh = this.plugins[hh],
              xh = this.runOnRoot(Bh);
            if (Wh(xh)) try {
              await xh
            } catch (bh) {
              throw this.handleError(bh)
            }
          }
          if (this.prepareVisitors(), this.hasListener) {
            let bh = this.result.root;
            for (; !bh[hh];) {
              bh[hh] = !0;
              let xh = [Hh(bh)];
              for (; xh.length > 0;) {
                let hh = this.visitTick(xh);
                if (Wh(hh)) try {
                  await hh
                } catch (Bh) {
                  let hh = xh[xh.length - 1].node;
                  throw this.handleError(Bh, hh)
                }
              }
            }
            if (this.listeners.OnceExit)
              for (let [hh, xh] of this.listeners.OnceExit) {
                this.result.lastPlugin = hh;
                try {
                  if ("document" === bh.type) {
                    let hh = bh.nodes.map((hh => xh(hh, this.helpers)));
                    await Promise.all(hh)
                  } else await xh(bh, this.helpers)
                } catch (Bh) {
                  throw this.handleError(Bh)
                }
              }
          }
          return this.processed = !0, this.stringify()
        }
        runOnRoot(hh) {
          this.result.lastPlugin = hh;
          try {
            if ("object" === typeof hh && hh.Once) {
              if ("document" === this.result.root.type) {
                let bh = this.result.root.nodes.map((bh => hh.Once(bh, this.helpers)));
                return Wh(bh[0]) ? Promise.all(bh) : bh
              }
              return hh.Once(this.result.root, this.helpers)
            }
            if ("function" === typeof hh) return hh(this.result.root, this.result)
          } catch (bh) {
            throw this.handleError(bh)
          }
        }
        stringify() {
          if (this.error) throw this.error;
          if (this.stringified) return this.result;
          this.stringified = !0, this.sync();
          let hh = this.result.opts,
            bh = xh;
          hh.syntax && (bh = hh.syntax.stringify), hh.stringifier && (bh = hh.stringifier), bh.stringify && (bh = bh.stringify);
          let Vh = new Bh(bh, this.result.root, this.result.opts).generate();
          return this.result.css = Vh[0], this.result.map = Vh[1], this.result
        }
        sync() {
          if (this.error) throw this.error;
          if (this.processed) return this.result;
          if (this.processed = !0, this.processing) throw this.getAsyncError();
          for (let hh of this.plugins) {
            if (Wh(this.runOnRoot(hh))) throw this.getAsyncError()
          }
          if (this.prepareVisitors(), this.hasListener) {
            let bh = this.result.root;
            for (; !bh[hh];) bh[hh] = !0, this.walkSync(bh);
            if (this.listeners.OnceExit)
              if ("document" === bh.type)
                for (let hh of bh.nodes) this.visitSync(this.listeners.OnceExit, hh);
              else this.visitSync(this.listeners.OnceExit, bh)
          }
          return this.result
        }
        then(hh, bh) {
          return this.async().then(hh, bh)
        }
        toString() {
          return this.css
        }
        visitSync(hh, bh) {
          for (let [xh, Vh] of hh) {
            let hh;
            this.result.lastPlugin = xh;
            try {
              hh = Vh(bh, this.helpers)
            } catch (Bh) {
              throw this.handleError(Bh, bh.proxyOf)
            }
            if ("root" !== bh.type && "document" !== bh.type && !bh.parent) return !0;
            if (Wh(hh)) throw this.getAsyncError()
          }
        }
        visitTick(bh) {
          let Bh = bh[bh.length - 1],
            {
              node: xh,
              visitors: Vh
            } = Bh;
          if ("root" !== xh.type && "document" !== xh.type && !xh.parent) return void bh.pop();
          if (Vh.length > 0 && Bh.visitorIndex < Vh.length) {
            let [hh, bh] = Vh[Bh.visitorIndex];
            Bh.visitorIndex += 1, Bh.visitorIndex === Vh.length && (Bh.visitors = [], Bh.visitorIndex = 0), this.result.lastPlugin = hh;
            try {
              return bh(xh.toProxy(), this.helpers)
            } catch (Oh) {
              throw this.handleError(Oh, xh)
            }
          }
          if (0 !== Bh.iterator) {
            let Vh, kh = Bh.iterator;
            for (; Vh = xh.nodes[xh.indexes[kh]];)
              if (xh.indexes[kh] += 1, !Vh[hh]) return Vh[hh] = !0, void bh.push(Hh(Vh));
            Bh.iterator = 0, delete xh.indexes[kh]
          }
          let kh = Bh.events;
          for (; Bh.eventIndex < kh.length;) {
            let bh = kh[Bh.eventIndex];
            if (Bh.eventIndex += 1, 0 === bh) return void(xh.nodes && xh.nodes.length && (xh[hh] = !0, Bh.iterator = xh.getIterator()));
            if (this.listeners[bh]) return void(Bh.visitors = this.listeners[bh])
          }
          bh.pop()
        }
        walkSync(bh) {
          bh[hh] = !0;
          let Bh = Th(bh);
          for (let xh of Bh)
            if (0 === xh) bh.nodes && bh.each((bh => {
              bh[hh] || this.walkSync(bh)
            }));
            else {
              let hh = this.listeners[xh];
              if (hh && this.visitSync(hh, bh.toProxy())) return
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
      return Xh.registerPostcss = hh => {
        fh = hh
      }, WB = Xh, Xh.default = Xh, Zh.registerLazyResult(Xh), kh.registerLazyResult(Xh), WB
    }

    function PB() {
      if (XB) return fB;
      XB = 1;
      let hh = function() {
          if (tB) return HB;
          tB = 1;
          let hh = SB(),
            bh = QB(),
            Bh = (FB(), GB());
          const xh = qB();
          class Vh {
            constructor(Bh, Vh, kh) {
              let Oh;
              Vh = Vh.toString(), this.stringified = !1, this._processor = Bh, this._css = Vh, this._opts = kh, this._map = void 0;
              let vh = bh;
              this.result = new xh(this._processor, Oh, this._opts), this.result.css = Vh;
              let Zh = this;
              Object.defineProperty(this.result, "root", {
                get: () => Zh.root
              });
              let Rh = new hh(vh, Oh, this._opts, Vh);
              if (Rh.isMap()) {
                let [hh, bh] = Rh.generate();
                hh && (this.result.css = hh), bh && (this.result.map = bh)
              } else Rh.clearAnnotation(), this.result.css = Rh.css
            }
            async () {
              return this.error ? Promise.reject(this.error) : Promise.resolve(this.result)
            } catch (hh) {
              return this.async().catch(hh)
            } finally(hh) {
              return this.async().then(hh, hh)
            }
            sync() {
              if (this.error) throw this.error;
              return this.result
            }
            then(hh, bh) {
              return this.async().then(hh, bh)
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
              let hh, bh = Bh;
              try {
                hh = bh(this._css, this._opts)
              } catch (xh) {
                this.error = xh
              }
              if (this.error) throw this.error;
              return this._root = hh, hh
            }
            get[Symbol.toStringTag]() {
              return "NoWorkResult"
            }
          }
          return HB = Vh, Vh.default = Vh, HB
        }(),
        bh = yB(),
        Bh = gB(),
        xh = cB();
      class Vh {
        constructor() {
          let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
          this.version = "8.4.38", this.plugins = this.normalize(hh)
        }
        normalize(hh) {
          let bh = [];
          for (let Bh of hh)
            if (!0 === Bh.postcss ? Bh = Bh() : Bh.postcss && (Bh = Bh.postcss), "object" === typeof Bh && Array.isArray(Bh.plugins)) bh = bh.concat(Bh.plugins);
            else if ("object" === typeof Bh && Bh.postcssPlugin) bh.push(Bh);
          else if ("function" === typeof Bh) bh.push(Bh);
          else {
            if ("object" !== typeof Bh || !Bh.parse && !Bh.stringify) throw new Error(Bh + " is not a PostCSS plugin")
          }
          return bh
        }
        process(Bh) {
          let xh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          return this.plugins.length || xh.parser || xh.stringifier || xh.syntax ? new bh(this, Bh, xh) : new hh(this, Bh, xh)
        }
        use(hh) {
          return this.plugins = this.plugins.concat(this.normalize([hh])), this
        }
      }
      return fB = Vh, Vh.default = Vh, xh.registerProcessor(Vh), Bh.registerProcessor(Vh), fB
    }
    const rB = Wb(function() {
      if (lB) return wB;
      lB = 1;
      let hh = wb(),
        bh = pB(),
        Bh = yB(),
        xh = NB(),
        Vh = PB(),
        kh = QB(),
        Oh = function() {
          if (mB) return KB;
          mB = 1;
          let hh = pB(),
            bh = IB(),
            Bh = aB(),
            xh = zB(),
            Vh = JB(),
            kh = cB(),
            Oh = jB();

          function vh(Zh, Rh) {
            if (Array.isArray(Zh)) return Zh.map((hh => vh(hh)));
            let {
              inputs: nh,
              ...oh
            } = Zh;
            if (nh) {
              Rh = [];
              for (let hh of nh) {
                let Bh = {
                  ...hh,
                  __proto__: Vh.prototype
                };
                Bh.map && (Bh.map = {
                  ...Bh.map,
                  __proto__: bh.prototype
                }), Rh.push(Bh)
              }
            }
            if (oh.nodes && (oh.nodes = Zh.nodes.map((hh => vh(hh, Rh)))), oh.source) {
              let {
                inputId: hh,
                ...bh
              } = oh.source;
              oh.source = bh, null != hh && (oh.source.input = Rh[hh])
            }
            if ("root" === oh.type) return new kh(oh);
            if ("decl" === oh.type) return new hh(oh);
            if ("rule" === oh.type) return new Oh(oh);
            if ("comment" === oh.type) return new Bh(oh);
            if ("atrule" === oh.type) return new xh(oh);
            throw new Error("Unknown node type: " + Zh.type)
          }
          return KB = vh, vh.default = vh, KB
        }(),
        vh = gB(),
        Zh = sB(),
        Rh = aB(),
        nh = zB(),
        oh = qB(),
        Wh = JB(),
        Th = GB(),
        Hh = DB(),
        th = jB(),
        fh = cB(),
        Xh = LB();

      function Kh() {
        for (var hh = arguments.length, bh = new Array(hh), Bh = 0; Bh < hh; Bh++) bh[Bh] = arguments[Bh];
        return 1 === bh.length && Array.isArray(bh[0]) && (bh = bh[0]), new Vh(bh)
      }
      return Kh.plugin = function(hh, bh) {
        let Bh, xh = !1;

        function kh() {
          console && console.warn && !xh && (xh = !0, console.warn(hh + ": postcss.plugin was deprecated. Migration guide:\nhttps://evilmartians.com/chronicles/postcss-8-plugin-migration"), {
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
          }.LANG.startsWith("cn") && console.warn(hh + ": \u91cc\u9762 postcss.plugin \u88ab\u5f03\u7528. \u8fc1\u79fb\u6307\u5357:\nhttps://www.w3ctech.com/topic/2226"));
          let Bh = bh(...arguments);
          return Bh.postcssPlugin = hh, Bh.postcssVersion = (new Vh).version, Bh
        }
        return Object.defineProperty(kh, "postcss", {
          get: () => (Bh || (Bh = kh()), Bh)
        }), kh.process = function(hh, bh, Bh) {
          return Kh([kh(Bh)]).process(hh, bh)
        }, kh
      }, Kh.stringify = kh, Kh.parse = Th, Kh.fromJSON = Oh, Kh.list = Hh, Kh.comment = hh => new Rh(hh), Kh.atRule = hh => new nh(hh), Kh.decl = hh => new bh(hh), Kh.rule = hh => new th(hh), Kh.root = hh => new fh(hh), Kh.document = hh => new vh(hh), Kh.CssSyntaxError = hh, Kh.Declaration = bh, Kh.Container = xh, Kh.Processor = Vh, Kh.Document = vh, Kh.Comment = Rh, Kh.Warning = Zh, Kh.AtRule = nh, Kh.Result = oh, Kh.Input = Wh, Kh.Rule = th, Kh.Root = fh, Kh.Node = Xh, Bh.registerPostcss(Kh), wB = Kh, Kh.default = Kh, wB
    }());
    rB.stringify, rB.fromJSON, rB.plugin, rB.parse, rB.list, rB.document, rB.comment, rB.atRule, rB.rule, rB.decl, rB.root, rB.CssSyntaxError, rB.Declaration, rB.Container, rB.Processor, rB.Document, rB.Comment, rB.Warning, rB.AtRule, rB.Result, rB.Input, rB.Rule, rB.Root, rB.Node;
    const UB = {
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

    function AB(hh, bh) {
      const Bh = null == bh ? void 0 : bh.stylesWithHoverClass.get(hh);
      if (Bh) return Bh;
      let xh = hh;
      try {
        xh = rB([nb, ob]).process(hh).css
      } catch (Vh) {
        console.warn("Failed to adapt css for replay", Vh)
      }
      return null == bh || bh.stylesWithHoverClass.set(hh, xh), xh
    }

    function MB() {
      return {
        stylesWithHoverClass: new Map
      }
    }
    const EB = "rrweb-snapshot.createSandboxedIframe() requires root to be connected to a document before creating a sandboxed iframe.",
      uB = new WeakSet;

    function hx(hh) {
      if (hh.UNSAFE_allowUnprotectedRebuild) return;
      const bh = hh.doc.defaultView;
      if (bh && (!uB.has(hh.doc) || ! function(hh) {
          if (!hh || "IFRAME" !== hh.tagName) return !1;
          if (!("sandbox" in hh)) return !1;
          const bh = Array.from(hh.sandbox);
          return 1 === bh.length && "allow-same-origin" === bh[0]
        }(bh.frameElement))) throw new Error("rrweb-snapshot.rebuild() cannot rebuild into an unprotected browser document. Use rebuildIntoSandboxedIframe() or set UNSAFE_allowUnprotectedRebuild: true only when you accept the script-execution risk.")
    }

    function bx(hh, bh, Bh, xh) {
      const {
        doc: Vh,
        hackCss: kh,
        cache: Oh
      } = xh;
      hh.childNodes.length ? function(hh, bh, Bh, xh) {
        const Vh = [];
        for (const nh of hh.childNodes) nh.type === Zh.Text && Vh.push(nh);
        const kh = bh.split("/* rr_split */");
        for (; kh.length > 1 && kh.length > Vh.length;) kh.splice(-2, 2, kh.slice(-2).join(""));
        let Oh = "";
        Bh && (Oh = AB(kh.join(""), xh));
        let vh = 0,
          Rh = -1;
        for (let Zh = 0; Zh < Vh.length && Zh !== kh.length; Zh++) {
          const hh = Vh[Zh];
          let bh = kh[Zh];
          const xh = Zh < kh.length - 1 ? kh[Zh + 1] : null;
          if (Bh && xh) {
            let hh = vh,
              Bh = xh.length;
            Bh = Math.min(Bh, 30);
            let Vh = !1;
            for (; Bh > 2; Bh--) {
              const bh = xh.substring(0, Bh),
                kh = Oh.substring(vh).indexOf(bh);
              if (Vh = -1 !== kh, Vh) {
                hh += kh;
                break
              }
            }
            Vh || (hh += bh.length), bh = Oh.substring(vh, hh), vh = hh
          } else Bh && (bh = Oh.substring(vh)); - 1 !== Rh && (bh = bh.substring(Rh)), xh && (-1 !== Rh || bh.endsWith("0p") && xh.startsWith("x")) && (Rh = xh.indexOf("}"), -1 !== Rh && (Rh += 1, bh += xh.substring(0, Rh))), hh.textContent = bh
        }
      }(hh, Bh, kh, Oh) : (kh && (Bh = AB(Bh, Oh)), bh.appendChild(Vh.createTextNode(Bh)))
    }

    function Bx(hh, bh) {
      var Bh;
      const {
        doc: xh,
        hackCss: Vh,
        cache: kh
      } = bh;
      switch (hh.type) {
        case Zh.Document:
          return xh.implementation.createDocument(null, "", null);
        case Zh.DocumentType:
          return xh.implementation.createDocumentType(hh.name || "html", hh.publicId, hh.systemId);
        case Zh.Element: {
          const Vh = function(hh) {
            let bh = UB[hh.tagName] ? UB[hh.tagName] : hh.tagName;
            return "link" === bh && hh.attributes._cssText && (bh = "style"), bh
          }(hh);
          let kh;
          hh.isSVG ? kh = xh.createElementNS("http://www.w3.org/2000/svg", Vh) : (hh.isCustom && (null == (Bh = xh.defaultView) ? void 0 : Bh.customElements) && !xh.defaultView.customElements.get(hh.tagName) && xh.defaultView.customElements.define(hh.tagName, class extends xh.defaultView.HTMLElement {}), kh = xh.createElement(Vh));
          const vh = {};
          for (const Bh in hh.attributes) {
            if (!Object.prototype.hasOwnProperty.call(hh.attributes, Bh)) continue;
            let Zh = hh.attributes[Bh];
            if (("option" !== Vh || "selected" !== Bh || !1 !== Zh) && null !== Zh)
              if (!0 === Zh && (Zh = ""), Bh.startsWith("rr_")) vh[Bh] = Zh;
              else {
                if ("string" !== typeof Zh);
                else {
                  if ("style" === Vh && "_cssText" === Bh) {
                    bx(hh, kh, Zh, bh);
                    continue
                  }
                  if ("textarea" === Vh && "value" === Bh) {
                    kh.appendChild(xh.createTextNode(Zh)), hh.childNodes = [];
                    continue
                  }
                }
                try {
                  if (hh.isSVG && "xlink:href" === Bh) kh.setAttributeNS("http://www.w3.org/1999/xlink", Bh, Zh.toString());
                  else if ("onload" === Bh || "onclick" === Bh || "onmouse" === Bh.substring(0, 7)) kh.setAttribute("_" + Bh, Zh.toString());
                  else {
                    if ("meta" === Vh && "Content-Security-Policy" === hh.attributes["http-equiv"] && "content" === Bh) {
                      kh.setAttribute("csp-content", Zh.toString());
                      continue
                    }
                    "link" === Vh && ("preload" === hh.attributes.rel && "script" === hh.attributes.as || "modulepreload" === hh.attributes.rel) || "link" === Vh && "prefetch" === hh.attributes.rel && "string" === typeof hh.attributes.href && "js" === Sh(hh.attributes.href) || ("img" === Vh && hh.attributes.srcset && hh.attributes.rr_dataURL ? kh.setAttribute("rrweb-original-srcset", hh.attributes.srcset) : kh.setAttribute(Bh, Zh.toString()))
                  }
                } catch (Oh) {}
              }
          }
          for (const bh in vh) {
            const Bh = vh[bh];
            if ("canvas" === Vh && "rr_dataURL" === bh) {
              const hh = xh.createElement("img");
              hh.onload = () => {
                const bh = kh.getContext("2d");
                bh && bh.drawImage(hh, 0, 0, hh.width, hh.height)
              }, hh.src = Bh.toString(), kh.RRNodeType && (kh.rr_dataURL = Bh.toString())
            } else if ("img" === Vh && "rr_dataURL" === bh) {
              const bh = kh;
              bh.currentSrc.startsWith("data:") || (bh.setAttribute("rrweb-original-src", hh.attributes.src), bh.src = Bh.toString())
            }
            if ("rr_width" === bh) kh.style.setProperty("width", Bh.toString());
            else if ("rr_height" === bh) kh.style.setProperty("height", Bh.toString());
            else if ("rr_mediaCurrentTime" === bh && "number" === typeof Bh) kh.currentTime = Bh;
            else if ("rr_mediaState" === bh) switch (Bh) {
              case "played":
                kh.play().catch((hh => console.warn("media playback error", hh)));
                break;
              case "paused":
                kh.pause()
            } else "rr_mediaPlaybackRate" === bh && "number" === typeof Bh ? kh.playbackRate = Bh : "rr_mediaMuted" === bh && "boolean" === typeof Bh ? kh.muted = Bh : "rr_mediaLoop" === bh && "boolean" === typeof Bh ? kh.loop = Bh : "rr_mediaVolume" === bh && "number" === typeof Bh ? kh.volume = Bh : "rr_open_mode" === bh && kh.setAttribute("rr_open_mode", Bh)
          }
          if (hh.isShadowHost)
            if (kh.shadowRoot)
              for (; kh.shadowRoot.firstChild;) kh.shadowRoot.removeChild(kh.shadowRoot.firstChild);
            else kh.attachShadow({
              mode: "open"
            });
          return "input" !== Vh && "textarea" !== Vh || kh.setAttribute("autocomplete", "off"), kh
        }
        case Zh.Text:
          return hh.isStyle && Vh ? xh.createTextNode(AB(hh.textContent, kh)) : xh.createTextNode(hh.textContent);
        case Zh.CDATA:
          return xh.createCDATASection(hh.textContent);
        case Zh.Comment:
          return xh.createComment(hh.textContent);
        default:
          return null
      }
    }

    function xx(hh, bh) {
      const {
        doc: Bh,
        mirror: xh,
        skipChild: Vh = !1,
        hackCss: kh = !0,
        afterAppend: Oh,
        cache: vh
      } = bh;
      if (xh.has(hh.id)) {
        const bh = xh.getNode(hh.id),
          Bh = xh.getMeta(bh);
        if (nh = hh, (Rh = Bh) && nh && Rh.type === nh.type && (Rh.type === Zh.Document ? Rh.compatMode === nh.compatMode : Rh.type === Zh.DocumentType ? Rh.name === nh.name && Rh.publicId === nh.publicId && Rh.systemId === nh.systemId : Rh.type === Zh.Comment || Rh.type === Zh.Text || Rh.type === Zh.CDATA ? Rh.textContent === nh.textContent : Rh.type === Zh.Element && Rh.tagName === nh.tagName && JSON.stringify(Rh.attributes) === JSON.stringify(nh.attributes) && Rh.isSVG === nh.isSVG && Rh.needBlock === nh.needBlock)) return xh.getNode(hh.id)
      }
      var Rh, nh;
      let oh = Bx(hh, {
        doc: Bh,
        hackCss: kh,
        cache: vh
      });
      if (!oh) return null;
      if (hh.rootId && xh.getNode(hh.rootId) !== Bh && xh.replace(hh.rootId, Bh), hh.type === Zh.Document && (Bh.close(), Bh.open(), "BackCompat" === hh.compatMode && hh.childNodes && hh.childNodes[0].type !== Zh.DocumentType && (hh.childNodes[0].type === Zh.Element && "xmlns" in hh.childNodes[0].attributes && "http://www.w3.org/1999/xhtml" === hh.childNodes[0].attributes.xmlns ? Bh.write('<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "">') : Bh.write('<!DOCTYPE html PUBLIC "-//W3C//DTD HTML 4.0 Transitional//EN" "">')), oh = Bh), xh.add(oh, hh), (hh.type === Zh.Document || hh.type === Zh.Element) && !Vh)
        for (const Wh of hh.childNodes) {
          const bh = xx(Wh, {
            doc: Bh,
            mirror: xh,
            skipChild: !1,
            hackCss: kh,
            afterAppend: Oh,
            cache: vh
          });
          if (bh) {
            if (Wh.isShadow && wh(oh) && oh.shadowRoot) oh.shadowRoot.appendChild(bh);
            else if (hh.type === Zh.Document && Wh.type == Zh.Element) {
              const hh = bh;
              let Bh = null;
              hh.childNodes.forEach((hh => {
                "BODY" === hh.nodeName && (Bh = hh)
              })), Bh ? (hh.removeChild(Bh), oh.appendChild(bh), hh.appendChild(Bh)) : oh.appendChild(bh)
            } else oh.appendChild(bh);
            Oh && Oh(bh, Wh.id)
          } else console.warn("Failed to rebuild", Wh)
        }
      return oh
    }

    function Vx(hh, bh) {
      hx(bh);
      const {
        doc: Bh,
        onVisit: xh,
        hackCss: Vh = !0,
        afterAppend: kh,
        cache: Oh,
        mirror: vh = new Qh
      } = bh, Rh = xx(hh, {
        doc: Bh,
        mirror: vh,
        skipChild: !1,
        hackCss: Vh,
        afterAppend: kh,
        cache: Oh
      });
      return function(hh, bh) {
        for (const xh of hh.getIds()) hh.has(xh) && (Bh = hh.getNode(xh), bh(Bh));
        var Bh
      }(vh, (hh => {
        xh && xh(hh),
          function(hh, bh) {
            const Bh = bh.getMeta(hh);
            if ((null == Bh ? void 0 : Bh.type) !== Zh.Element) return;
            const xh = hh;
            for (const Vh in Bh.attributes) {
              if (!Object.prototype.hasOwnProperty.call(Bh.attributes, Vh) || !Vh.startsWith("rr_")) continue;
              const hh = Bh.attributes[Vh];
              "rr_scrollLeft" === Vh && (xh.scrollLeft = hh), "rr_scrollTop" === Vh && (xh.scrollTop = hh)
            }
          }(hh, vh)
      })), Rh
    }
    var kx = Object.defineProperty,
      Ox = (hh, bh, Bh) => ((hh, bh, Bh) => bh in hh ? kx(hh, bh, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: Bh
      }) : hh[bh] = Bh)(hh, "symbol" !== typeof bh ? bh + "" : bh, Bh),
      vx = Object.defineProperty,
      Zx = (hh, bh, Bh) => ((hh, bh, Bh) => bh in hh ? vx(hh, bh, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: Bh
      }) : hh[bh] = Bh)(hh, "symbol" !== typeof bh ? bh + "" : bh, Bh);
    Date.now().toString();
    let Rx = class {
      constructor() {
        Zx(this, "idNodeMap", new Map), Zx(this, "nodeMetaMap", new WeakMap)
      }
      getId(hh) {
        var bh;
        if (!hh) return -1;
        return (null == (bh = this.getMeta(hh)) ? void 0 : bh.id) ?? -1
      }
      getNode(hh) {
        return this.idNodeMap.get(hh) || null
      }
      getIds() {
        return Array.from(this.idNodeMap.keys())
      }
      getMeta(hh) {
        return this.nodeMetaMap.get(hh) || null
      }
      removeNodeFromMap(hh) {
        const bh = this.getId(hh);
        this.idNodeMap.delete(bh), hh.childNodes && hh.childNodes.forEach((hh => this.removeNodeFromMap(hh)))
      }
      has(hh) {
        return this.idNodeMap.has(hh)
      }
      hasNode(hh) {
        return this.nodeMetaMap.has(hh)
      }
      add(hh, bh) {
        const Bh = bh.id;
        this.idNodeMap.set(Bh, hh), this.nodeMetaMap.set(hh, bh)
      }
      replace(hh, bh) {
        const Bh = this.getNode(hh);
        if (Bh) {
          const hh = this.nodeMetaMap.get(Bh);
          hh && this.nodeMetaMap.set(bh, hh)
        }
        this.idNodeMap.set(hh, bh)
      }
      reset() {
        this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
      }
    };

    function nx(hh) {
      return hh && hh.__esModule && Object.prototype.hasOwnProperty.call(hh, "default") ? hh.default : hh
    }

    function ox(hh) {
      if (hh.__esModule) return hh;
      var bh = hh.default;
      if ("function" == typeof bh) {
        var Bh = function hh() {
          return this instanceof hh ? Reflect.construct(bh, arguments, this.constructor) : bh.apply(this, arguments)
        };
        Bh.prototype = bh.prototype
      } else Bh = {};
      return Object.defineProperty(Bh, "__esModule", {
        value: !0
      }), Object.keys(hh).forEach((function(bh) {
        var xh = Object.getOwnPropertyDescriptor(hh, bh);
        Object.defineProperty(Bh, bh, xh.get ? xh : {
          enumerable: !0,
          get: function() {
            return hh[bh]
          }
        })
      })), Bh
    }
    var Wx, Tx = {
      exports: {}
    };

    function Hx() {
      if (Wx) return Tx.exports;
      Wx = 1;
      var hh = String,
        bh = function() {
          return {
            isColorSupported: !1,
            reset: hh,
            bold: hh,
            dim: hh,
            italic: hh,
            underline: hh,
            inverse: hh,
            hidden: hh,
            strikethrough: hh,
            black: hh,
            red: hh,
            green: hh,
            yellow: hh,
            blue: hh,
            magenta: hh,
            cyan: hh,
            white: hh,
            gray: hh,
            bgBlack: hh,
            bgRed: hh,
            bgGreen: hh,
            bgYellow: hh,
            bgBlue: hh,
            bgMagenta: hh,
            bgCyan: hh,
            bgWhite: hh
          }
        };
      return Tx.exports = bh(), Tx.exports.createColors = bh, Tx.exports
    }
    const tx = ox(Object.freeze(Object.defineProperty({
      __proto__: null,
      default: {}
    }, Symbol.toStringTag, {
      value: "Module"
    })));
    var fx, Xx;

    function Kx() {
      if (Xx) return fx;
      Xx = 1;
      let hh = Hx(),
        bh = tx;
      class Bh extends Error {
        constructor(hh, bh, xh, Vh, kh, Oh) {
          super(hh), this.name = "CssSyntaxError", this.reason = hh, kh && (this.file = kh), Vh && (this.source = Vh), Oh && (this.plugin = Oh), "undefined" !== typeof bh && "undefined" !== typeof xh && ("number" === typeof bh ? (this.line = bh, this.column = xh) : (this.line = bh.line, this.column = bh.column, this.endLine = xh.line, this.endColumn = xh.column)), this.setMessage(), Error.captureStackTrace && Error.captureStackTrace(this, Bh)
        }
        setMessage() {
          this.message = this.plugin ? this.plugin + ": " : "", this.message += this.file ? this.file : "<css input>", "undefined" !== typeof this.line && (this.message += ":" + this.line + ":" + this.column), this.message += ": " + this.reason
        }
        showSourceCode(Bh) {
          if (!this.source) return "";
          let xh = this.source;
          null == Bh && (Bh = hh.isColorSupported), bh && Bh && (xh = bh(xh));
          let Vh, kh, Oh = xh.split(/\r?\n/),
            vh = Math.max(this.line - 3, 0),
            Zh = Math.min(this.line + 2, Oh.length),
            Rh = String(Zh).length;
          if (Bh) {
            let {
              bold: bh,
              gray: Bh,
              red: xh
            } = hh.createColors(!0);
            Vh = hh => bh(xh(hh)), kh = hh => Bh(hh)
          } else Vh = kh = hh => hh;
          return Oh.slice(vh, Zh).map(((hh, bh) => {
            let Bh = vh + 1 + bh,
              xh = " " + (" " + Bh).slice(-Rh) + " | ";
            if (Bh === this.line) {
              let bh = kh(xh.replace(/\d/g, " ")) + hh.slice(0, this.column - 1).replace(/[^\t]/g, " ");
              return Vh(">") + kh(xh) + hh + "\n " + bh + Vh("^")
            }
            return " " + kh(xh) + hh
          })).join("\n")
        }
        toString() {
          let hh = this.showSourceCode();
          return hh && (hh = "\n\n" + hh + "\n"), this.name + ": " + this.message + hh
        }
      }
      return fx = Bh, Bh.default = Bh, fx
    }
    var mx, wx, lx, Cx, ix, Yx, Qx, Lx, px, dx, Ix, Jx, Sx, ax, Nx, gx, Fx, sx, qx, zx, cx, Dx, jx, ex, Gx, yx, Px, rx, Ux, Ax, Mx, Ex, ux, hV, bV, BV, xV, VV, kV, OV, vV, ZV, RV, nV, oV, WV, TV, HV, tV, fV, XV, KV, mV, wV = {};

    function lV() {
      return mx || (mx = 1, wV.isClean = Symbol("isClean"), wV.my = Symbol("my")), wV
    }

    function CV() {
      if (lx) return wx;
      lx = 1;
      const hh = {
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
      class bh {
        constructor(hh) {
          this.builder = hh
        }
        atrule(hh, bh) {
          let Bh = "@" + hh.name,
            xh = hh.params ? this.rawValue(hh, "params") : "";
          if ("undefined" !== typeof hh.raws.afterName ? Bh += hh.raws.afterName : xh && (Bh += " "), hh.nodes) this.block(hh, Bh + xh);
          else {
            let Vh = (hh.raws.between || "") + (bh ? ";" : "");
            this.builder(Bh + xh + Vh, hh)
          }
        }
        beforeAfter(hh, bh) {
          let Bh;
          Bh = "decl" === hh.type ? this.raw(hh, null, "beforeDecl") : "comment" === hh.type ? this.raw(hh, null, "beforeComment") : "before" === bh ? this.raw(hh, null, "beforeRule") : this.raw(hh, null, "beforeClose");
          let xh = hh.parent,
            Vh = 0;
          for (; xh && "root" !== xh.type;) Vh += 1, xh = xh.parent;
          if (Bh.includes("\n")) {
            let bh = this.raw(hh, null, "indent");
            if (bh.length)
              for (let hh = 0; hh < Vh; hh++) Bh += bh
          }
          return Bh
        }
        block(hh, bh) {
          let Bh, xh = this.raw(hh, "between", "beforeOpen");
          this.builder(bh + xh + "{", hh, "start"), hh.nodes && hh.nodes.length ? (this.body(hh), Bh = this.raw(hh, "after")) : Bh = this.raw(hh, "after", "emptyBody"), Bh && this.builder(Bh), this.builder("}", hh, "end")
        }
        body(hh) {
          let bh = hh.nodes.length - 1;
          for (; bh > 0 && "comment" === hh.nodes[bh].type;) bh -= 1;
          let Bh = this.raw(hh, "semicolon");
          for (let xh = 0; xh < hh.nodes.length; xh++) {
            let Vh = hh.nodes[xh],
              kh = this.raw(Vh, "before");
            kh && this.builder(kh), this.stringify(Vh, bh !== xh || Bh)
          }
        }
        comment(hh) {
          let bh = this.raw(hh, "left", "commentLeft"),
            Bh = this.raw(hh, "right", "commentRight");
          this.builder("/*" + bh + hh.text + Bh + "*/", hh)
        }
        decl(hh, bh) {
          let Bh = this.raw(hh, "between", "colon"),
            xh = hh.prop + Bh + this.rawValue(hh, "value");
          hh.important && (xh += hh.raws.important || " !important"), bh && (xh += ";"), this.builder(xh, hh)
        }
        document(hh) {
          this.body(hh)
        }
        raw(bh, Bh, xh) {
          let Vh;
          if (xh || (xh = Bh), Bh && (Vh = bh.raws[Bh], "undefined" !== typeof Vh)) return Vh;
          let kh = bh.parent;
          if ("before" === xh) {
            if (!kh || "root" === kh.type && kh.first === bh) return "";
            if (kh && "document" === kh.type) return ""
          }
          if (!kh) return hh[xh];
          let Oh = bh.root();
          if (Oh.rawCache || (Oh.rawCache = {}), "undefined" !== typeof Oh.rawCache[xh]) return Oh.rawCache[xh];
          if ("before" === xh || "after" === xh) return this.beforeAfter(bh, xh);
          {
            let hh = "raw" + ((vh = xh)[0].toUpperCase() + vh.slice(1));
            this[hh] ? Vh = this[hh](Oh, bh) : Oh.walk((hh => {
              if (Vh = hh.raws[Bh], "undefined" !== typeof Vh) return !1
            }))
          }
          var vh;
          return "undefined" === typeof Vh && (Vh = hh[xh]), Oh.rawCache[xh] = Vh, Vh
        }
        rawBeforeClose(hh) {
          let bh;
          return hh.walk((hh => {
            if (hh.nodes && hh.nodes.length > 0 && "undefined" !== typeof hh.raws.after) return bh = hh.raws.after, bh.includes("\n") && (bh = bh.replace(/[^\n]+$/, "")), !1
          })), bh && (bh = bh.replace(/\S/g, "")), bh
        }
        rawBeforeComment(hh, bh) {
          let Bh;
          return hh.walkComments((hh => {
            if ("undefined" !== typeof hh.raws.before) return Bh = hh.raws.before, Bh.includes("\n") && (Bh = Bh.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof Bh ? Bh = this.raw(bh, null, "beforeDecl") : Bh && (Bh = Bh.replace(/\S/g, "")), Bh
        }
        rawBeforeDecl(hh, bh) {
          let Bh;
          return hh.walkDecls((hh => {
            if ("undefined" !== typeof hh.raws.before) return Bh = hh.raws.before, Bh.includes("\n") && (Bh = Bh.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof Bh ? Bh = this.raw(bh, null, "beforeRule") : Bh && (Bh = Bh.replace(/\S/g, "")), Bh
        }
        rawBeforeOpen(hh) {
          let bh;
          return hh.walk((hh => {
            if ("decl" !== hh.type && (bh = hh.raws.between, "undefined" !== typeof bh)) return !1
          })), bh
        }
        rawBeforeRule(hh) {
          let bh;
          return hh.walk((Bh => {
            if (Bh.nodes && (Bh.parent !== hh || hh.first !== Bh) && "undefined" !== typeof Bh.raws.before) return bh = Bh.raws.before, bh.includes("\n") && (bh = bh.replace(/[^\n]+$/, "")), !1
          })), bh && (bh = bh.replace(/\S/g, "")), bh
        }
        rawColon(hh) {
          let bh;
          return hh.walkDecls((hh => {
            if ("undefined" !== typeof hh.raws.between) return bh = hh.raws.between.replace(/[^\s:]/g, ""), !1
          })), bh
        }
        rawEmptyBody(hh) {
          let bh;
          return hh.walk((hh => {
            if (hh.nodes && 0 === hh.nodes.length && (bh = hh.raws.after, "undefined" !== typeof bh)) return !1
          })), bh
        }
        rawIndent(hh) {
          if (hh.raws.indent) return hh.raws.indent;
          let bh;
          return hh.walk((Bh => {
            let xh = Bh.parent;
            if (xh && xh !== hh && xh.parent && xh.parent === hh && "undefined" !== typeof Bh.raws.before) {
              let hh = Bh.raws.before.split("\n");
              return bh = hh[hh.length - 1], bh = bh.replace(/\S/g, ""), !1
            }
          })), bh
        }
        rawSemicolon(hh) {
          let bh;
          return hh.walk((hh => {
            if (hh.nodes && hh.nodes.length && "decl" === hh.last.type && (bh = hh.raws.semicolon, "undefined" !== typeof bh)) return !1
          })), bh
        }
        rawValue(hh, bh) {
          let Bh = hh[bh],
            xh = hh.raws[bh];
          return xh && xh.value === Bh ? xh.raw : Bh
        }
        root(hh) {
          this.body(hh), hh.raws.after && this.builder(hh.raws.after)
        }
        rule(hh) {
          this.block(hh, this.rawValue(hh, "selector")), hh.raws.ownSemicolon && this.builder(hh.raws.ownSemicolon, hh, "end")
        }
        stringify(hh, bh) {
          if (!this[hh.type]) throw new Error("Unknown AST node type " + hh.type + ". Maybe you need to change PostCSS stringifier.");
          this[hh.type](hh, bh)
        }
      }
      return wx = bh, bh.default = bh, wx
    }

    function iV() {
      if (ix) return Cx;
      ix = 1;
      let hh = CV();

      function bh(bh, Bh) {
        new hh(Bh).stringify(bh)
      }
      return Cx = bh, bh.default = bh, Cx
    }

    function YV() {
      if (Qx) return Yx;
      Qx = 1;
      let {
        isClean: hh,
        my: bh
      } = lV(), Bh = Kx(), xh = CV(), Vh = iV();

      function kh(hh, bh) {
        let Bh = new hh.constructor;
        for (let xh in hh) {
          if (!Object.prototype.hasOwnProperty.call(hh, xh)) continue;
          if ("proxyCache" === xh) continue;
          let Vh = hh[xh],
            Oh = typeof Vh;
          "parent" === xh && "object" === Oh ? bh && (Bh[xh] = bh) : "source" === xh ? Bh[xh] = Vh : Array.isArray(Vh) ? Bh[xh] = Vh.map((hh => kh(hh, Bh))) : ("object" === Oh && null !== Vh && (Vh = kh(Vh)), Bh[xh] = Vh)
        }
        return Bh
      }
      class Oh {
        constructor() {
          let Bh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          this.raws = {}, this[hh] = !1, this[bh] = !0;
          for (let hh in Bh)
            if ("nodes" === hh) {
              this.nodes = [];
              for (let bh of Bh[hh]) "function" === typeof bh.clone ? this.append(bh.clone()) : this.append(bh)
            } else this[hh] = Bh[hh]
        }
        addToError(hh) {
          if (hh.postcssNode = this, hh.stack && this.source && /\n\s{4}at /.test(hh.stack)) {
            let bh = this.source;
            hh.stack = hh.stack.replace(/\n\s{4}at /, `$&${bh.input.from}:${bh.start.line}:${bh.start.column}$&`)
          }
          return hh
        }
        after(hh) {
          return this.parent.insertAfter(this, hh), this
        }
        assign() {
          let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          for (let bh in hh) this[bh] = hh[bh];
          return this
        }
        before(hh) {
          return this.parent.insertBefore(this, hh), this
        }
        cleanRaws(hh) {
          delete this.raws.before, delete this.raws.after, hh || delete this.raws.between
        }
        clone() {
          let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            bh = kh(this);
          for (let Bh in hh) bh[Bh] = hh[Bh];
          return bh
        }
        cloneAfter() {
          let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            bh = this.clone(hh);
          return this.parent.insertAfter(this, bh), bh
        }
        cloneBefore() {
          let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            bh = this.clone(hh);
          return this.parent.insertBefore(this, bh), bh
        }
        error(hh) {
          let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.source) {
            let {
              end: Bh,
              start: xh
            } = this.rangeBy(bh);
            return this.source.input.error(hh, {
              column: xh.column,
              line: xh.line
            }, {
              column: Bh.column,
              line: Bh.line
            }, bh)
          }
          return new Bh(hh)
        }
        getProxyProcessor() {
          return {
            get: (hh, bh) => "proxyOf" === bh ? hh : "root" === bh ? () => hh.root().toProxy() : hh[bh],
            set: (hh, bh, Bh) => (hh[bh] === Bh || (hh[bh] = Bh, "prop" !== bh && "value" !== bh && "name" !== bh && "params" !== bh && "important" !== bh && "text" !== bh || hh.markDirty()), !0)
          }
        }
        markDirty() {
          if (this[hh]) {
            this[hh] = !1;
            let bh = this;
            for (; bh = bh.parent;) bh[hh] = !1
          }
        }
        next() {
          if (!this.parent) return;
          let hh = this.parent.index(this);
          return this.parent.nodes[hh + 1]
        }
        positionBy(hh, bh) {
          let Bh = this.source.start;
          if (hh.index) Bh = this.positionInside(hh.index, bh);
          else if (hh.word) {
            let xh = (bh = this.toString()).indexOf(hh.word); - 1 !== xh && (Bh = this.positionInside(xh, bh))
          }
          return Bh
        }
        positionInside(hh, bh) {
          let Bh = bh || this.toString(),
            xh = this.source.start.column,
            Vh = this.source.start.line;
          for (let kh = 0; kh < hh; kh++) "\n" === Bh[kh] ? (xh = 1, Vh += 1) : xh += 1;
          return {
            column: xh,
            line: Vh
          }
        }
        prev() {
          if (!this.parent) return;
          let hh = this.parent.index(this);
          return this.parent.nodes[hh - 1]
        }
        rangeBy(hh) {
          let bh = {
              column: this.source.start.column,
              line: this.source.start.line
            },
            Bh = this.source.end ? {
              column: this.source.end.column + 1,
              line: this.source.end.line
            } : {
              column: bh.column + 1,
              line: bh.line
            };
          if (hh.word) {
            let xh = this.toString(),
              Vh = xh.indexOf(hh.word); - 1 !== Vh && (bh = this.positionInside(Vh, xh), Bh = this.positionInside(Vh + hh.word.length, xh))
          } else hh.start ? bh = {
            column: hh.start.column,
            line: hh.start.line
          } : hh.index && (bh = this.positionInside(hh.index)), hh.end ? Bh = {
            column: hh.end.column,
            line: hh.end.line
          } : "number" === typeof hh.endIndex ? Bh = this.positionInside(hh.endIndex) : hh.index && (Bh = this.positionInside(hh.index + 1));
          return (Bh.line < bh.line || Bh.line === bh.line && Bh.column <= bh.column) && (Bh = {
            column: bh.column + 1,
            line: bh.line
          }), {
            end: Bh,
            start: bh
          }
        }
        raw(hh, bh) {
          return (new xh).raw(this, hh, bh)
        }
        remove() {
          return this.parent && this.parent.removeChild(this), this.parent = void 0, this
        }
        replaceWith() {
          if (this.parent) {
            let xh = this,
              Vh = !1;
            for (var hh = arguments.length, bh = new Array(hh), Bh = 0; Bh < hh; Bh++) bh[Bh] = arguments[Bh];
            for (let hh of bh) hh === this ? Vh = !0 : Vh ? (this.parent.insertAfter(xh, hh), xh = hh) : this.parent.insertBefore(xh, hh);
            Vh || this.remove()
          }
          return this
        }
        root() {
          let hh = this;
          for (; hh.parent && "document" !== hh.parent.type;) hh = hh.parent;
          return hh
        }
        toJSON(hh, bh) {
          let Bh = {},
            xh = null == bh;
          bh = bh || new Map;
          let Vh = 0;
          for (let kh in this) {
            if (!Object.prototype.hasOwnProperty.call(this, kh)) continue;
            if ("parent" === kh || "proxyCache" === kh) continue;
            let hh = this[kh];
            if (Array.isArray(hh)) Bh[kh] = hh.map((hh => "object" === typeof hh && hh.toJSON ? hh.toJSON(null, bh) : hh));
            else if ("object" === typeof hh && hh.toJSON) Bh[kh] = hh.toJSON(null, bh);
            else if ("source" === kh) {
              let xh = bh.get(hh.input);
              null == xh && (xh = Vh, bh.set(hh.input, Vh), Vh++), Bh[kh] = {
                end: hh.end,
                inputId: xh,
                start: hh.start
              }
            } else Bh[kh] = hh
          }
          return xh && (Bh.inputs = [...bh.keys()].map((hh => hh.toJSON()))), Bh
        }
        toProxy() {
          return this.proxyCache || (this.proxyCache = new Proxy(this, this.getProxyProcessor())), this.proxyCache
        }
        toString() {
          let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Vh;
          hh.stringify && (hh = hh.stringify);
          let bh = "";
          return hh(this, (hh => {
            bh += hh
          })), bh
        }
        warn(hh, bh, Bh) {
          let xh = {
            node: this
          };
          for (let Vh in Bh) xh[Vh] = Bh[Vh];
          return hh.warn(bh, xh)
        }
        get proxyOf() {
          return this
        }
      }
      return Yx = Oh, Oh.default = Oh, Yx
    }

    function QV() {
      if (px) return Lx;
      px = 1;
      let hh = YV();
      class bh extends hh {
        constructor(hh) {
          hh && "undefined" !== typeof hh.value && "string" !== typeof hh.value && (hh = {
            ...hh,
            value: String(hh.value)
          }), super(hh), this.type = "decl"
        }
        get variable() {
          return this.prop.startsWith("--") || "$" === this.prop[0]
        }
      }
      return Lx = bh, bh.default = bh, Lx
    }

    function LV() {
      if (Ix) return dx;
      Ix = 1;
      return dx = {
        nanoid: function() {
          let hh = "",
            bh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 21;
          for (; bh--;) hh += "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict" [64 * Math.random() | 0];
          return hh
        },
        customAlphabet: function(hh) {
          let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 21;
          return function() {
            let Bh = "",
              xh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : bh;
            for (; xh--;) Bh += hh[Math.random() * hh.length | 0];
            return Bh
          }
        }
      }, dx
    }

    function pV() {
      if (Sx) return Jx;
      Sx = 1;
      let {
        SourceMapConsumer: hh,
        SourceMapGenerator: bh
      } = tx, {
        existsSync: Bh,
        readFileSync: xh
      } = tx, {
        dirname: Vh,
        join: kh
      } = tx;
      class Oh {
        constructor(hh, bh) {
          if (!1 === bh.map) return;
          this.loadAnnotation(hh), this.inline = this.startWith(this.annotation, "data:");
          let Bh = bh.map ? bh.map.prev : void 0,
            xh = this.loadMap(bh.from, Bh);
          !this.mapFile && bh.from && (this.mapFile = bh.from), this.mapFile && (this.root = Vh(this.mapFile)), xh && (this.text = xh)
        }
        consumer() {
          return this.consumerCache || (this.consumerCache = new hh(this.text)), this.consumerCache
        }
        decodeInline(hh) {
          if (/^data:application\/json;charset=utf-?8,/.test(hh) || /^data:application\/json,/.test(hh)) return decodeURIComponent(hh.substr(RegExp.lastMatch.length));
          if (/^data:application\/json;charset=utf-?8;base64,/.test(hh) || /^data:application\/json;base64,/.test(hh)) return bh = hh.substr(RegExp.lastMatch.length), Buffer ? Buffer.from(bh, "base64").toString() : window.atob(bh);
          var bh;
          let Bh = hh.match(/data:application\/json;([^,]+),/)[1];
          throw new Error("Unsupported source map encoding " + Bh)
        }
        getAnnotationURL(hh) {
          return hh.replace(/^\/\*\s*# sourceMappingURL=/, "").trim()
        }
        isMap(hh) {
          return "object" === typeof hh && ("string" === typeof hh.mappings || "string" === typeof hh._mappings || Array.isArray(hh.sections))
        }
        loadAnnotation(hh) {
          let bh = hh.match(/\/\*\s*# sourceMappingURL=/gm);
          if (!bh) return;
          let Bh = hh.lastIndexOf(bh.pop()),
            xh = hh.indexOf("*/", Bh);
          Bh > -1 && xh > -1 && (this.annotation = this.getAnnotationURL(hh.substring(Bh, xh)))
        }
        loadFile(hh) {
          if (this.root = Vh(hh), Bh(hh)) return this.mapFile = hh, xh(hh, "utf-8").toString().trim()
        }
        loadMap(Bh, xh) {
          if (!1 === xh) return !1;
          if (xh) {
            if ("string" === typeof xh) return xh;
            if ("function" !== typeof xh) {
              if (xh instanceof hh) return bh.fromSourceMap(xh).toString();
              if (xh instanceof bh) return xh.toString();
              if (this.isMap(xh)) return JSON.stringify(xh);
              throw new Error("Unsupported previous source map format: " + xh.toString())
            } {
              let hh = xh(Bh);
              if (hh) {
                let bh = this.loadFile(hh);
                if (!bh) throw new Error("Unable to load previous source map: " + hh.toString());
                return bh
              }
            }
          } else {
            if (this.inline) return this.decodeInline(this.annotation);
            if (this.annotation) {
              let hh = this.annotation;
              return Bh && (hh = kh(Vh(Bh), hh)), this.loadFile(hh)
            }
          }
        }
        startWith(hh, bh) {
          return !!hh && hh.substr(0, bh.length) === bh
        }
        withContent() {
          return !!(this.consumer().sourcesContent && this.consumer().sourcesContent.length > 0)
        }
      }
      return Jx = Oh, Oh.default = Oh, Jx
    }

    function dV() {
      if (Nx) return ax;
      Nx = 1;
      let {
        SourceMapConsumer: hh,
        SourceMapGenerator: bh
      } = tx, {
        fileURLToPath: Bh,
        pathToFileURL: xh
      } = tx, {
        isAbsolute: Vh,
        resolve: kh
      } = tx, {
        nanoid: Oh
      } = LV(), vh = tx, Zh = Kx(), Rh = pV(), nh = Symbol("fromOffsetCache"), oh = Boolean(hh && bh), Wh = Boolean(kh && Vh);
      class Th {
        constructor(hh) {
          let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (null === hh || "undefined" === typeof hh || "object" === typeof hh && !hh.toString) throw new Error(`PostCSS received ${hh} instead of CSS string`);
          if (this.css = hh.toString(), "\ufeff" === this.css[0] || "\ufffe" === this.css[0] ? (this.hasBOM = !0, this.css = this.css.slice(1)) : this.hasBOM = !1, bh.from && (!Wh || /^\w+:\/\//.test(bh.from) || Vh(bh.from) ? this.file = bh.from : this.file = kh(bh.from)), Wh && oh) {
            let hh = new Rh(this.css, bh);
            if (hh.text) {
              this.map = hh;
              let bh = hh.consumer().file;
              !this.file && bh && (this.file = this.mapResolve(bh))
            }
          }
          this.file || (this.id = "<input css " + Oh(6) + ">"), this.map && (this.map.file = this.from)
        }
        error(hh, bh, Bh) {
          let Vh, kh, Oh, vh = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
          if (bh && "object" === typeof bh) {
            let hh = bh,
              xh = Bh;
            if ("number" === typeof hh.offset) {
              let xh = this.fromOffset(hh.offset);
              bh = xh.line, Bh = xh.col
            } else bh = hh.line, Bh = hh.column;
            if ("number" === typeof xh.offset) {
              let hh = this.fromOffset(xh.offset);
              kh = hh.line, Oh = hh.col
            } else kh = xh.line, Oh = xh.column
          } else if (!Bh) {
            let hh = this.fromOffset(bh);
            bh = hh.line, Bh = hh.col
          }
          let Rh = this.origin(bh, Bh, kh, Oh);
          return Vh = Rh ? new Zh(hh, void 0 === Rh.endLine ? Rh.line : {
            column: Rh.column,
            line: Rh.line
          }, void 0 === Rh.endLine ? Rh.column : {
            column: Rh.endColumn,
            line: Rh.endLine
          }, Rh.source, Rh.file, vh.plugin) : new Zh(hh, void 0 === kh ? bh : {
            column: Bh,
            line: bh
          }, void 0 === kh ? Bh : {
            column: Oh,
            line: kh
          }, this.css, this.file, vh.plugin), Vh.input = {
            column: Bh,
            endColumn: Oh,
            endLine: kh,
            line: bh,
            source: this.css
          }, this.file && (xh && (Vh.input.url = xh(this.file).toString()), Vh.input.file = this.file), Vh
        }
        fromOffset(hh) {
          let bh, Bh;
          if (this[nh]) Bh = this[nh];
          else {
            let hh = this.css.split("\n");
            Bh = new Array(hh.length);
            let bh = 0;
            for (let xh = 0, Vh = hh.length; xh < Vh; xh++) Bh[xh] = bh, bh += hh[xh].length + 1;
            this[nh] = Bh
          }
          bh = Bh[Bh.length - 1];
          let xh = 0;
          if (hh >= bh) xh = Bh.length - 1;
          else {
            let bh, Vh = Bh.length - 2;
            for (; xh < Vh;)
              if (bh = xh + (Vh - xh >> 1), hh < Bh[bh]) Vh = bh - 1;
              else {
                if (!(hh >= Bh[bh + 1])) {
                  xh = bh;
                  break
                }
                xh = bh + 1
              }
          }
          return {
            col: hh - Bh[xh] + 1,
            line: xh + 1
          }
        }
        mapResolve(hh) {
          return /^\w+:\/\//.test(hh) ? hh : kh(this.map.consumer().sourceRoot || this.map.root || ".", hh)
        }
        origin(hh, bh, kh, Oh) {
          if (!this.map) return !1;
          let vh, Zh, Rh = this.map.consumer(),
            nh = Rh.originalPositionFor({
              column: bh,
              line: hh
            });
          if (!nh.source) return !1;
          "number" === typeof kh && (vh = Rh.originalPositionFor({
            column: Oh,
            line: kh
          })), Zh = Vh(nh.source) ? xh(nh.source) : new URL(nh.source, this.map.consumer().sourceRoot || xh(this.map.mapFile));
          let oh = {
            column: nh.column,
            endColumn: vh && vh.column,
            endLine: vh && vh.line,
            line: nh.line,
            url: Zh.toString()
          };
          if ("file:" === Zh.protocol) {
            if (!Bh) throw new Error("file: protocol is not available in this PostCSS build");
            oh.file = Bh(Zh)
          }
          let Wh = Rh.sourceContentFor(nh.source);
          return Wh && (oh.source = Wh), oh
        }
        toJSON() {
          let hh = {};
          for (let bh of ["hasBOM", "css", "file", "id"]) null != this[bh] && (hh[bh] = this[bh]);
          return this.map && (hh.map = {
            ...this.map
          }, hh.map.consumerCache && (hh.map.consumerCache = void 0)), hh
        }
        get from() {
          return this.file || this.id
        }
      }
      return ax = Th, Th.default = Th, vh && vh.registerInput && vh.registerInput(Th), ax
    }

    function IV() {
      if (Fx) return gx;
      Fx = 1;
      let {
        SourceMapConsumer: hh,
        SourceMapGenerator: bh
      } = tx, {
        dirname: Bh,
        relative: xh,
        resolve: Vh,
        sep: kh
      } = tx, {
        pathToFileURL: Oh
      } = tx, vh = dV(), Zh = Boolean(hh && bh), Rh = Boolean(Bh && Vh && xh && kh);
      return gx = class {
        constructor(hh, bh, Bh, xh) {
          this.stringify = hh, this.mapOpts = Bh.map || {}, this.root = bh, this.opts = Bh, this.css = xh, this.originalCSS = xh, this.usesFileUrls = !this.mapOpts.from && this.mapOpts.absolute, this.memoizedFileURLs = new Map, this.memoizedPaths = new Map, this.memoizedURLs = new Map
        }
        addAnnotation() {
          let hh;
          hh = this.isInline() ? "data:application/json;base64," + this.toBase64(this.map.toString()) : "string" === typeof this.mapOpts.annotation ? this.mapOpts.annotation : "function" === typeof this.mapOpts.annotation ? this.mapOpts.annotation(this.opts.to, this.root) : this.outputFile() + ".map";
          let bh = "\n";
          this.css.includes("\r\n") && (bh = "\r\n"), this.css += bh + "/*# sourceMappingURL=" + hh + " */"
        }
        applyPrevMaps() {
          for (let bh of this.previous()) {
            let xh, Vh = this.toUrl(this.path(bh.file)),
              kh = bh.root || Bh(bh.file);
            !1 === this.mapOpts.sourcesContent ? (xh = new hh(bh.text), xh.sourcesContent && (xh.sourcesContent = null)) : xh = bh.consumer(), this.map.applySourceMap(xh, Vh, this.toUrl(this.path(kh)))
          }
        }
        clearAnnotation() {
          if (!1 !== this.mapOpts.annotation)
            if (this.root) {
              let hh;
              for (let bh = this.root.nodes.length - 1; bh >= 0; bh--) hh = this.root.nodes[bh], "comment" === hh.type && 0 === hh.text.indexOf("# sourceMappingURL=") && this.root.removeChild(bh)
            } else this.css && (this.css = this.css.replace(/\n*?\/\*#[\S\s]*?\*\/$/gm, ""))
        }
        generate() {
          if (this.clearAnnotation(), Rh && Zh && this.isMap()) return this.generateMap();
          {
            let hh = "";
            return this.stringify(this.root, (bh => {
              hh += bh
            })), [hh]
          }
        }
        generateMap() {
          if (this.root) this.generateString();
          else if (1 === this.previous().length) {
            let hh = this.previous()[0].consumer();
            hh.file = this.outputFile(), this.map = bh.fromSourceMap(hh, {
              ignoreInvalidMapping: !0
            })
          } else this.map = new bh({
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
          this.css = "", this.map = new bh({
            file: this.outputFile(),
            ignoreInvalidMapping: !0
          });
          let hh, Bh, xh = 1,
            Vh = 1,
            kh = "<no source>",
            Oh = {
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
          this.stringify(this.root, ((bh, vh, Zh) => {
            if (this.css += bh, vh && "end" !== Zh && (Oh.generated.line = xh, Oh.generated.column = Vh - 1, vh.source && vh.source.start ? (Oh.source = this.sourcePath(vh), Oh.original.line = vh.source.start.line, Oh.original.column = vh.source.start.column - 1, this.map.addMapping(Oh)) : (Oh.source = kh, Oh.original.line = 1, Oh.original.column = 0, this.map.addMapping(Oh))), hh = bh.match(/\n/g), hh ? (xh += hh.length, Bh = bh.lastIndexOf("\n"), Vh = bh.length - Bh) : Vh += bh.length, vh && "start" !== Zh) {
              let hh = vh.parent || {
                raws: {}
              };
              ("decl" === vh.type || "atrule" === vh.type && !vh.nodes) && vh === hh.last && !hh.raws.semicolon || (vh.source && vh.source.end ? (Oh.source = this.sourcePath(vh), Oh.original.line = vh.source.end.line, Oh.original.column = vh.source.end.column - 1, Oh.generated.line = xh, Oh.generated.column = Vh - 2, this.map.addMapping(Oh)) : (Oh.source = kh, Oh.original.line = 1, Oh.original.column = 0, Oh.generated.line = xh, Oh.generated.column = Vh - 1, this.map.addMapping(Oh)))
            }
          }))
        }
        isAnnotation() {
          return !!this.isInline() || ("undefined" !== typeof this.mapOpts.annotation ? this.mapOpts.annotation : !this.previous().length || this.previous().some((hh => hh.annotation)))
        }
        isInline() {
          if ("undefined" !== typeof this.mapOpts.inline) return this.mapOpts.inline;
          let hh = this.mapOpts.annotation;
          return ("undefined" === typeof hh || !0 === hh) && (!this.previous().length || this.previous().some((hh => hh.inline)))
        }
        isMap() {
          return "undefined" !== typeof this.opts.map ? !!this.opts.map : this.previous().length > 0
        }
        isSourcesContent() {
          return "undefined" !== typeof this.mapOpts.sourcesContent ? this.mapOpts.sourcesContent : !this.previous().length || this.previous().some((hh => hh.withContent()))
        }
        outputFile() {
          return this.opts.to ? this.path(this.opts.to) : this.opts.from ? this.path(this.opts.from) : "to.css"
        }
        path(hh) {
          if (this.mapOpts.absolute) return hh;
          if (60 === hh.charCodeAt(0)) return hh;
          if (/^\w+:\/\//.test(hh)) return hh;
          let bh = this.memoizedPaths.get(hh);
          if (bh) return bh;
          let kh = this.opts.to ? Bh(this.opts.to) : ".";
          "string" === typeof this.mapOpts.annotation && (kh = Bh(Vh(kh, this.mapOpts.annotation)));
          let Oh = xh(kh, hh);
          return this.memoizedPaths.set(hh, Oh), Oh
        }
        previous() {
          if (!this.previousMaps)
            if (this.previousMaps = [], this.root) this.root.walk((hh => {
              if (hh.source && hh.source.input.map) {
                let bh = hh.source.input.map;
                this.previousMaps.includes(bh) || this.previousMaps.push(bh)
              }
            }));
            else {
              let hh = new vh(this.originalCSS, this.opts);
              hh.map && this.previousMaps.push(hh.map)
            } return this.previousMaps
        }
        setSourcesContent() {
          let hh = {};
          if (this.root) this.root.walk((bh => {
            if (bh.source) {
              let Bh = bh.source.input.from;
              if (Bh && !hh[Bh]) {
                hh[Bh] = !0;
                let xh = this.usesFileUrls ? this.toFileUrl(Bh) : this.toUrl(this.path(Bh));
                this.map.setSourceContent(xh, bh.source.input.css)
              }
            }
          }));
          else if (this.css) {
            let hh = this.opts.from ? this.toUrl(this.path(this.opts.from)) : "<no source>";
            this.map.setSourceContent(hh, this.css)
          }
        }
        sourcePath(hh) {
          return this.mapOpts.from ? this.toUrl(this.mapOpts.from) : this.usesFileUrls ? this.toFileUrl(hh.source.input.from) : this.toUrl(this.path(hh.source.input.from))
        }
        toBase64(hh) {
          return Buffer ? Buffer.from(hh).toString("base64") : window.btoa(unescape(encodeURIComponent(hh)))
        }
        toFileUrl(hh) {
          let bh = this.memoizedFileURLs.get(hh);
          if (bh) return bh;
          if (Oh) {
            let bh = Oh(hh).toString();
            return this.memoizedFileURLs.set(hh, bh), bh
          }
          throw new Error("`map.absolute` option is not available in this PostCSS build")
        }
        toUrl(hh) {
          let bh = this.memoizedURLs.get(hh);
          if (bh) return bh;
          "\\" === kh && (hh = hh.replace(/\\/g, "/"));
          let Bh = encodeURI(hh).replace(/[#?]/g, encodeURIComponent);
          return this.memoizedURLs.set(hh, Bh), Bh
        }
      }
    }

    function JV() {
      if (qx) return sx;
      qx = 1;
      let hh = YV();
      class bh extends hh {
        constructor(hh) {
          super(hh), this.type = "comment"
        }
      }
      return sx = bh, bh.default = bh, sx
    }

    function SV() {
      if (cx) return zx;
      cx = 1;
      let hh, bh, Bh, xh, {
          isClean: Vh,
          my: kh
        } = lV(),
        Oh = QV(),
        vh = JV(),
        Zh = YV();

      function Rh(hh) {
        return hh.map((hh => (hh.nodes && (hh.nodes = Rh(hh.nodes)), delete hh.source, hh)))
      }

      function nh(hh) {
        if (hh[Vh] = !1, hh.proxyOf.nodes)
          for (let bh of hh.proxyOf.nodes) nh(bh)
      }
      class oh extends Zh {
        append() {
          for (var hh = arguments.length, bh = new Array(hh), Bh = 0; Bh < hh; Bh++) bh[Bh] = arguments[Bh];
          for (let xh of bh) {
            let hh = this.normalize(xh, this.last);
            for (let bh of hh) this.proxyOf.nodes.push(bh)
          }
          return this.markDirty(), this
        }
        cleanRaws(hh) {
          if (super.cleanRaws(hh), this.nodes)
            for (let bh of this.nodes) bh.cleanRaws(hh)
        }
        each(hh) {
          if (!this.proxyOf.nodes) return;
          let bh, Bh, xh = this.getIterator();
          for (; this.indexes[xh] < this.proxyOf.nodes.length && (bh = this.indexes[xh], Bh = hh(this.proxyOf.nodes[bh], bh), !1 !== Bh);) this.indexes[xh] += 1;
          return delete this.indexes[xh], Bh
        }
        every(hh) {
          return this.nodes.every(hh)
        }
        getIterator() {
          this.lastEach || (this.lastEach = 0), this.indexes || (this.indexes = {}), this.lastEach += 1;
          let hh = this.lastEach;
          return this.indexes[hh] = 0, hh
        }
        getProxyProcessor() {
          return {
            get: (hh, bh) => "proxyOf" === bh ? hh : hh[bh] ? "each" === bh || "string" === typeof bh && bh.startsWith("walk") ? function() {
              for (var Bh = arguments.length, xh = new Array(Bh), Vh = 0; Vh < Bh; Vh++) xh[Vh] = arguments[Vh];
              return hh[bh](...xh.map((hh => "function" === typeof hh ? (bh, Bh) => hh(bh.toProxy(), Bh) : hh)))
            } : "every" === bh || "some" === bh ? Bh => hh[bh]((function(hh) {
              for (var bh = arguments.length, xh = new Array(bh > 1 ? bh - 1 : 0), Vh = 1; Vh < bh; Vh++) xh[Vh - 1] = arguments[Vh];
              return Bh(hh.toProxy(), ...xh)
            })) : "root" === bh ? () => hh.root().toProxy() : "nodes" === bh ? hh.nodes.map((hh => hh.toProxy())) : "first" === bh || "last" === bh ? hh[bh].toProxy() : hh[bh] : hh[bh],
            set: (hh, bh, Bh) => (hh[bh] === Bh || (hh[bh] = Bh, "name" !== bh && "params" !== bh && "selector" !== bh || hh.markDirty()), !0)
          }
        }
        index(hh) {
          return "number" === typeof hh ? hh : (hh.proxyOf && (hh = hh.proxyOf), this.proxyOf.nodes.indexOf(hh))
        }
        insertAfter(hh, bh) {
          let Bh, xh = this.index(hh),
            Vh = this.normalize(bh, this.proxyOf.nodes[xh]).reverse();
          xh = this.index(hh);
          for (let kh of Vh) this.proxyOf.nodes.splice(xh + 1, 0, kh);
          for (let kh in this.indexes) Bh = this.indexes[kh], xh < Bh && (this.indexes[kh] = Bh + Vh.length);
          return this.markDirty(), this
        }
        insertBefore(hh, bh) {
          let Bh, xh = this.index(hh),
            Vh = 0 === xh && "prepend",
            kh = this.normalize(bh, this.proxyOf.nodes[xh], Vh).reverse();
          xh = this.index(hh);
          for (let Oh of kh) this.proxyOf.nodes.splice(xh, 0, Oh);
          for (let Oh in this.indexes) Bh = this.indexes[Oh], xh <= Bh && (this.indexes[Oh] = Bh + kh.length);
          return this.markDirty(), this
        }
        normalize(xh, Zh) {
          if ("string" === typeof xh) xh = Rh(hh(xh).nodes);
          else if ("undefined" === typeof xh) xh = [];
          else if (Array.isArray(xh)) {
            xh = xh.slice(0);
            for (let hh of xh) hh.parent && hh.parent.removeChild(hh, "ignore")
          } else if ("root" === xh.type && "document" !== this.type) {
            xh = xh.nodes.slice(0);
            for (let hh of xh) hh.parent && hh.parent.removeChild(hh, "ignore")
          } else if (xh.type) xh = [xh];
          else if (xh.prop) {
            if ("undefined" === typeof xh.value) throw new Error("Value field is missed in node creation");
            "string" !== typeof xh.value && (xh.value = String(xh.value)), xh = [new Oh(xh)]
          } else if (xh.selector) xh = [new bh(xh)];
          else if (xh.name) xh = [new Bh(xh)];
          else {
            if (!xh.text) throw new Error("Unknown node type in node creation");
            xh = [new vh(xh)]
          }
          return xh.map((hh => (hh[kh] || oh.rebuild(hh), (hh = hh.proxyOf).parent && hh.parent.removeChild(hh), hh[Vh] && nh(hh), "undefined" === typeof hh.raws.before && Zh && "undefined" !== typeof Zh.raws.before && (hh.raws.before = Zh.raws.before.replace(/\S/g, "")), hh.parent = this.proxyOf, hh)))
        }
        prepend() {
          for (var hh = arguments.length, bh = new Array(hh), Bh = 0; Bh < hh; Bh++) bh[Bh] = arguments[Bh];
          bh = bh.reverse();
          for (let xh of bh) {
            let hh = this.normalize(xh, this.first, "prepend").reverse();
            for (let bh of hh) this.proxyOf.nodes.unshift(bh);
            for (let bh in this.indexes) this.indexes[bh] = this.indexes[bh] + hh.length
          }
          return this.markDirty(), this
        }
        push(hh) {
          return hh.parent = this, this.proxyOf.nodes.push(hh), this
        }
        removeAll() {
          for (let hh of this.proxyOf.nodes) hh.parent = void 0;
          return this.proxyOf.nodes = [], this.markDirty(), this
        }
        removeChild(hh) {
          let bh;
          hh = this.index(hh), this.proxyOf.nodes[hh].parent = void 0, this.proxyOf.nodes.splice(hh, 1);
          for (let Bh in this.indexes) bh = this.indexes[Bh], bh >= hh && (this.indexes[Bh] = bh - 1);
          return this.markDirty(), this
        }
        replaceValues(hh, bh, Bh) {
          return Bh || (Bh = bh, bh = {}), this.walkDecls((xh => {
            bh.props && !bh.props.includes(xh.prop) || bh.fast && !xh.value.includes(bh.fast) || (xh.value = xh.value.replace(hh, Bh))
          })), this.markDirty(), this
        }
        some(hh) {
          return this.nodes.some(hh)
        }
        walk(hh) {
          return this.each(((bh, Bh) => {
            let xh;
            try {
              xh = hh(bh, Bh)
            } catch (Vh) {
              throw bh.addToError(Vh)
            }
            return !1 !== xh && bh.walk && (xh = bh.walk(hh)), xh
          }))
        }
        walkAtRules(hh, bh) {
          return bh ? hh instanceof RegExp ? this.walk(((Bh, xh) => {
            if ("atrule" === Bh.type && hh.test(Bh.name)) return bh(Bh, xh)
          })) : this.walk(((Bh, xh) => {
            if ("atrule" === Bh.type && Bh.name === hh) return bh(Bh, xh)
          })) : (bh = hh, this.walk(((hh, Bh) => {
            if ("atrule" === hh.type) return bh(hh, Bh)
          })))
        }
        walkComments(hh) {
          return this.walk(((bh, Bh) => {
            if ("comment" === bh.type) return hh(bh, Bh)
          }))
        }
        walkDecls(hh, bh) {
          return bh ? hh instanceof RegExp ? this.walk(((Bh, xh) => {
            if ("decl" === Bh.type && hh.test(Bh.prop)) return bh(Bh, xh)
          })) : this.walk(((Bh, xh) => {
            if ("decl" === Bh.type && Bh.prop === hh) return bh(Bh, xh)
          })) : (bh = hh, this.walk(((hh, Bh) => {
            if ("decl" === hh.type) return bh(hh, Bh)
          })))
        }
        walkRules(hh, bh) {
          return bh ? hh instanceof RegExp ? this.walk(((Bh, xh) => {
            if ("rule" === Bh.type && hh.test(Bh.selector)) return bh(Bh, xh)
          })) : this.walk(((Bh, xh) => {
            if ("rule" === Bh.type && Bh.selector === hh) return bh(Bh, xh)
          })) : (bh = hh, this.walk(((hh, Bh) => {
            if ("rule" === hh.type) return bh(hh, Bh)
          })))
        }
        get first() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[0]
        }
        get last() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[this.proxyOf.nodes.length - 1]
        }
      }
      return oh.registerParse = bh => {
        hh = bh
      }, oh.registerRule = hh => {
        bh = hh
      }, oh.registerAtRule = hh => {
        Bh = hh
      }, oh.registerRoot = hh => {
        xh = hh
      }, zx = oh, oh.default = oh, oh.rebuild = hh => {
        "atrule" === hh.type ? Object.setPrototypeOf(hh, Bh.prototype) : "rule" === hh.type ? Object.setPrototypeOf(hh, bh.prototype) : "decl" === hh.type ? Object.setPrototypeOf(hh, Oh.prototype) : "comment" === hh.type ? Object.setPrototypeOf(hh, vh.prototype) : "root" === hh.type && Object.setPrototypeOf(hh, xh.prototype), hh[kh] = !0, hh.nodes && hh.nodes.forEach((hh => {
          oh.rebuild(hh)
        }))
      }, zx
    }

    function aV() {
      if (jx) return Dx;
      jx = 1;
      let hh, bh, Bh = SV();
      class xh extends Bh {
        constructor(hh) {
          super({
            type: "document",
            ...hh
          }), this.nodes || (this.nodes = [])
        }
        toResult() {
          let Bh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new hh(new bh, this, Bh).stringify()
        }
      }
      return xh.registerLazyResult = bh => {
        hh = bh
      }, xh.registerProcessor = hh => {
        bh = hh
      }, Dx = xh, xh.default = xh, Dx
    }

    function NV() {
      if (Gx) return ex;
      Gx = 1;
      let hh = {};
      return ex = function(bh) {
        hh[bh] || (hh[bh] = !0, "undefined" !== typeof console && console.warn && console.warn(bh))
      }
    }

    function gV() {
      if (Px) return yx;
      Px = 1;
      class hh {
        constructor(hh) {
          let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.type = "warning", this.text = hh, bh.node && bh.node.source) {
            let hh = bh.node.rangeBy(bh);
            this.line = hh.start.line, this.column = hh.start.column, this.endLine = hh.end.line, this.endColumn = hh.end.column
          }
          for (let Bh in bh) this[Bh] = bh[Bh]
        }
        toString() {
          return this.node ? this.node.error(this.text, {
            index: this.index,
            plugin: this.plugin,
            word: this.word
          }).message : this.plugin ? this.plugin + ": " + this.text : this.text
        }
      }
      return yx = hh, hh.default = hh, yx
    }

    function FV() {
      if (Ux) return rx;
      Ux = 1;
      let hh = gV();
      class bh {
        constructor(hh, bh, Bh) {
          this.processor = hh, this.messages = [], this.root = bh, this.opts = Bh, this.css = void 0, this.map = void 0
        }
        toString() {
          return this.css
        }
        warn(bh) {
          let Bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          Bh.plugin || this.lastPlugin && this.lastPlugin.postcssPlugin && (Bh.plugin = this.lastPlugin.postcssPlugin);
          let xh = new hh(bh, Bh);
          return this.messages.push(xh), xh
        }
        warnings() {
          return this.messages.filter((hh => "warning" === hh.type))
        }
        get content() {
          return this.css
        }
      }
      return rx = bh, bh.default = bh, rx
    }

    function sV() {
      if (ux) return Ex;
      ux = 1;
      let hh = SV();
      class bh extends hh {
        constructor(hh) {
          super(hh), this.type = "atrule"
        }
        append() {
          return this.proxyOf.nodes || (this.nodes = []), super.append(...arguments)
        }
        prepend() {
          return this.proxyOf.nodes || (this.nodes = []), super.prepend(...arguments)
        }
      }
      return Ex = bh, bh.default = bh, hh.registerAtRule(bh), Ex
    }

    function qV() {
      if (bV) return hV;
      bV = 1;
      let hh, bh, Bh = SV();
      class xh extends Bh {
        constructor(hh) {
          super(hh), this.type = "root", this.nodes || (this.nodes = [])
        }
        normalize(hh, bh, Bh) {
          let xh = super.normalize(hh);
          if (bh)
            if ("prepend" === Bh) this.nodes.length > 1 ? bh.raws.before = this.nodes[1].raws.before : delete bh.raws.before;
            else if (this.first !== bh)
            for (let Vh of xh) Vh.raws.before = bh.raws.before;
          return xh
        }
        removeChild(hh, bh) {
          let Bh = this.index(hh);
          return !bh && 0 === Bh && this.nodes.length > 1 && (this.nodes[1].raws.before = this.nodes[Bh].raws.before), super.removeChild(hh)
        }
        toResult() {
          let Bh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new hh(new bh, this, Bh).stringify()
        }
      }
      return xh.registerLazyResult = bh => {
        hh = bh
      }, xh.registerProcessor = hh => {
        bh = hh
      }, hV = xh, xh.default = xh, Bh.registerRoot(xh), hV
    }

    function zV() {
      if (xV) return BV;
      xV = 1;
      let hh = {
        comma: bh => hh.split(bh, [","], !0),
        space: bh => hh.split(bh, [" ", "\n", "\t"]),
        split(hh, bh, Bh) {
          let xh = [],
            Vh = "",
            kh = !1,
            Oh = 0,
            vh = !1,
            Zh = "",
            Rh = !1;
          for (let nh of hh) Rh ? Rh = !1 : "\\" === nh ? Rh = !0 : vh ? nh === Zh && (vh = !1) : '"' === nh || "'" === nh ? (vh = !0, Zh = nh) : "(" === nh ? Oh += 1 : ")" === nh ? Oh > 0 && (Oh -= 1) : 0 === Oh && bh.includes(nh) && (kh = !0), kh ? ("" !== Vh && xh.push(Vh.trim()), Vh = "", kh = !1) : Vh += nh;
          return (Bh || "" !== Vh) && xh.push(Vh.trim()), xh
        }
      };
      return BV = hh, hh.default = hh, BV
    }

    function cV() {
      if (kV) return VV;
      kV = 1;
      let hh = SV(),
        bh = zV();
      class Bh extends hh {
        constructor(hh) {
          super(hh), this.type = "rule", this.nodes || (this.nodes = [])
        }
        get selectors() {
          return bh.comma(this.selector)
        }
        set selectors(hh) {
          let bh = this.selector ? this.selector.match(/,\s*/) : null,
            Bh = bh ? bh[0] : "," + this.raw("between", "beforeOpen");
          this.selector = hh.join(Bh)
        }
      }
      return VV = Bh, Bh.default = Bh, hh.registerRule(Bh), VV
    }

    function DV() {
      if (vV) return OV;
      vV = 1;
      let hh = QV(),
        bh = function() {
          if (Mx) return Ax;
          Mx = 1;
          const hh = "'".charCodeAt(0),
            bh = '"'.charCodeAt(0),
            Bh = "\\".charCodeAt(0),
            xh = "/".charCodeAt(0),
            Vh = "\n".charCodeAt(0),
            kh = " ".charCodeAt(0),
            Oh = "\f".charCodeAt(0),
            vh = "\t".charCodeAt(0),
            Zh = "\r".charCodeAt(0),
            Rh = "[".charCodeAt(0),
            nh = "]".charCodeAt(0),
            oh = "(".charCodeAt(0),
            Wh = ")".charCodeAt(0),
            Th = "{".charCodeAt(0),
            Hh = "}".charCodeAt(0),
            th = ";".charCodeAt(0),
            fh = "*".charCodeAt(0),
            Xh = ":".charCodeAt(0),
            Kh = "@".charCodeAt(0),
            mh = /[\t\n\f\r "#'()/;[\\\]{}]/g,
            wh = /[\t\n\f\r !"#'():;@[\\\]{}]|\/(?=\*)/g,
            lh = /.[\r\n"'(/\\]/,
            Ch = /[\da-f]/i;
          return Ax = function(ih) {
            let Yh, Qh, Lh, ph, dh, Ih, Jh, Sh, ah, Nh, gh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
              Fh = ih.css.valueOf(),
              sh = gh.ignoreErrors,
              qh = Fh.length,
              zh = 0,
              ch = [],
              Dh = [];

            function jh(hh) {
              throw ih.error("Unclosed " + hh, zh)
            }
            return {
              back: function(hh) {
                Dh.push(hh)
              },
              endOfFile: function() {
                return 0 === Dh.length && zh >= qh
              },
              nextToken: function(ih) {
                if (Dh.length) return Dh.pop();
                if (zh >= qh) return;
                let gh = !!ih && ih.ignoreUnclosed;
                switch (Yh = Fh.charCodeAt(zh), Yh) {
                  case Vh:
                  case kh:
                  case vh:
                  case Zh:
                  case Oh:
                    Qh = zh;
                    do {
                      Qh += 1, Yh = Fh.charCodeAt(Qh)
                    } while (Yh === kh || Yh === Vh || Yh === vh || Yh === Zh || Yh === Oh);
                    Nh = ["space", Fh.slice(zh, Qh)], zh = Qh - 1;
                    break;
                  case Rh:
                  case nh:
                  case Th:
                  case Hh:
                  case Xh:
                  case th:
                  case Wh: {
                    let hh = String.fromCharCode(Yh);
                    Nh = [hh, hh, zh];
                    break
                  }
                  case oh:
                    if (Sh = ch.length ? ch.pop()[1] : "", ah = Fh.charCodeAt(zh + 1), "url" === Sh && ah !== hh && ah !== bh && ah !== kh && ah !== Vh && ah !== vh && ah !== Oh && ah !== Zh) {
                      Qh = zh;
                      do {
                        if (Ih = !1, Qh = Fh.indexOf(")", Qh + 1), -1 === Qh) {
                          if (sh || gh) {
                            Qh = zh;
                            break
                          }
                          jh("bracket")
                        }
                        for (Jh = Qh; Fh.charCodeAt(Jh - 1) === Bh;) Jh -= 1, Ih = !Ih
                      } while (Ih);
                      Nh = ["brackets", Fh.slice(zh, Qh + 1), zh, Qh], zh = Qh
                    } else Qh = Fh.indexOf(")", zh + 1), ph = Fh.slice(zh, Qh + 1), -1 === Qh || lh.test(ph) ? Nh = ["(", "(", zh] : (Nh = ["brackets", ph, zh, Qh], zh = Qh);
                    break;
                  case hh:
                  case bh:
                    Lh = Yh === hh ? "'" : '"', Qh = zh;
                    do {
                      if (Ih = !1, Qh = Fh.indexOf(Lh, Qh + 1), -1 === Qh) {
                        if (sh || gh) {
                          Qh = zh + 1;
                          break
                        }
                        jh("string")
                      }
                      for (Jh = Qh; Fh.charCodeAt(Jh - 1) === Bh;) Jh -= 1, Ih = !Ih
                    } while (Ih);
                    Nh = ["string", Fh.slice(zh, Qh + 1), zh, Qh], zh = Qh;
                    break;
                  case Kh:
                    mh.lastIndex = zh + 1, mh.test(Fh), Qh = 0 === mh.lastIndex ? Fh.length - 1 : mh.lastIndex - 2, Nh = ["at-word", Fh.slice(zh, Qh + 1), zh, Qh], zh = Qh;
                    break;
                  case Bh:
                    for (Qh = zh, dh = !0; Fh.charCodeAt(Qh + 1) === Bh;) Qh += 1, dh = !dh;
                    if (Yh = Fh.charCodeAt(Qh + 1), dh && Yh !== xh && Yh !== kh && Yh !== Vh && Yh !== vh && Yh !== Zh && Yh !== Oh && (Qh += 1, Ch.test(Fh.charAt(Qh)))) {
                      for (; Ch.test(Fh.charAt(Qh + 1));) Qh += 1;
                      Fh.charCodeAt(Qh + 1) === kh && (Qh += 1)
                    }
                    Nh = ["word", Fh.slice(zh, Qh + 1), zh, Qh], zh = Qh;
                    break;
                  default:
                    Yh === xh && Fh.charCodeAt(zh + 1) === fh ? (Qh = Fh.indexOf("*/", zh + 2) + 1, 0 === Qh && (sh || gh ? Qh = Fh.length : jh("comment")), Nh = ["comment", Fh.slice(zh, Qh + 1), zh, Qh], zh = Qh) : (wh.lastIndex = zh + 1, wh.test(Fh), Qh = 0 === wh.lastIndex ? Fh.length - 1 : wh.lastIndex - 2, Nh = ["word", Fh.slice(zh, Qh + 1), zh, Qh], ch.push(Nh), zh = Qh)
                }
                return zh++, Nh
              },
              position: function() {
                return zh
              }
            }
          }, Ax
        }(),
        Bh = JV(),
        xh = sV(),
        Vh = qV(),
        kh = cV();
      const Oh = {
        empty: !0,
        space: !0
      };
      return OV = class {
        constructor(hh) {
          this.input = hh, this.root = new Vh, this.current = this.root, this.spaces = "", this.semicolon = !1, this.createTokenizer(), this.root.source = {
            input: hh,
            start: {
              column: 1,
              line: 1,
              offset: 0
            }
          }
        }
        atrule(hh) {
          let bh, Bh, Vh, kh = new xh;
          kh.name = hh[1].slice(1), "" === kh.name && this.unnamedAtrule(kh, hh), this.init(kh, hh[2]);
          let Oh = !1,
            vh = !1,
            Zh = [],
            Rh = [];
          for (; !this.tokenizer.endOfFile();) {
            if (bh = (hh = this.tokenizer.nextToken())[0], "(" === bh || "[" === bh ? Rh.push("(" === bh ? ")" : "]") : "{" === bh && Rh.length > 0 ? Rh.push("}") : bh === Rh[Rh.length - 1] && Rh.pop(), 0 === Rh.length) {
              if (";" === bh) {
                kh.source.end = this.mC(hh[2]), kh.source.end.offset++, this.semicolon = !0;
                break
              }
              if ("{" === bh) {
                vh = !0;
                break
              }
              if ("}" === bh) {
                if (Zh.length > 0) {
                  for (Vh = Zh.length - 1, Bh = Zh[Vh]; Bh && "space" === Bh[0];) Bh = Zh[--Vh];
                  Bh && (kh.source.end = this.mC(Bh[3] || Bh[2]), kh.source.end.offset++)
                }
                this.end(hh);
                break
              }
              Zh.push(hh)
            } else Zh.push(hh);
            if (this.tokenizer.endOfFile()) {
              Oh = !0;
              break
            }
          }
          kh.raws.between = this.spacesAndCommentsFromEnd(Zh), Zh.length ? (kh.raws.afterName = this.spacesAndCommentsFromStart(Zh), this.raw(kh, "params", Zh), Oh && (hh = Zh[Zh.length - 1], kh.source.end = this.mC(hh[3] || hh[2]), kh.source.end.offset++, this.spaces = kh.raws.between, kh.raws.between = "")) : (kh.raws.afterName = "", kh.params = ""), vh && (kh.nodes = [], this.current = kh)
        }
        checkMissedSemicolon(hh) {
          let bh = this.colon(hh);
          if (!1 === bh) return;
          let Bh, xh = 0;
          for (let Vh = bh - 1; Vh >= 0 && (Bh = hh[Vh], "space" === Bh[0] || (xh += 1, 2 !== xh)); Vh--);
          throw this.input.error("Missed semicolon", "word" === Bh[0] ? Bh[3] + 1 : Bh[2])
        }
        colon(hh) {
          let bh, Bh, xh, Vh = 0;
          for (let [kh, Oh] of hh.entries()) {
            if (bh = Oh, Bh = bh[0], "(" === Bh && (Vh += 1), ")" === Bh && (Vh -= 1), 0 === Vh && ":" === Bh) {
              if (xh) {
                if ("word" === xh[0] && "progid" === xh[1]) continue;
                return kh
              }
              this.doubleColon(bh)
            }
            xh = bh
          }
          return !1
        }
        comment(hh) {
          let bh = new Bh;
          this.init(bh, hh[2]), bh.source.end = this.mC(hh[3] || hh[2]), bh.source.end.offset++;
          let xh = hh[1].slice(2, -2);
          if (/^\s*$/.test(xh)) bh.text = "", bh.raws.left = xh, bh.raws.right = "";
          else {
            let hh = xh.match(/^(\s*)([^]*\S)(\s*)$/);
            bh.text = hh[2], bh.raws.left = hh[1], bh.raws.right = hh[3]
          }
        }
        createTokenizer() {
          this.tokenizer = bh(this.input)
        }
        decl(bh, Bh) {
          let xh = new hh;
          this.init(xh, bh[0][2]);
          let Vh, kh = bh[bh.length - 1];
          for (";" === kh[0] && (this.semicolon = !0, bh.pop()), xh.source.end = this.mC(kh[3] || kh[2] || function(hh) {
              for (let bh = hh.length - 1; bh >= 0; bh--) {
                let Bh = hh[bh],
                  xh = Bh[3] || Bh[2];
                if (xh) return xh
              }
            }(bh)), xh.source.end.offset++;
            "word" !== bh[0][0];) 1 === bh.length && this.unknownWord(bh), xh.raws.before += bh.shift()[1];
          for (xh.source.start = this.mC(bh[0][2]), xh.prop = ""; bh.length;) {
            let hh = bh[0][0];
            if (":" === hh || "space" === hh || "comment" === hh) break;
            xh.prop += bh.shift()[1]
          }
          for (xh.raws.between = ""; bh.length;) {
            if (Vh = bh.shift(), ":" === Vh[0]) {
              xh.raws.between += Vh[1];
              break
            }
            "word" === Vh[0] && /\w/.test(Vh[1]) && this.unknownWord([Vh]), xh.raws.between += Vh[1]
          }
          "_" !== xh.prop[0] && "*" !== xh.prop[0] || (xh.raws.before += xh.prop[0], xh.prop = xh.prop.slice(1));
          let Oh, vh = [];
          for (; bh.length && (Oh = bh[0][0], "space" === Oh || "comment" === Oh);) vh.push(bh.shift());
          this.precheckMissedSemicolon(bh);
          for (let hh = bh.length - 1; hh >= 0; hh--) {
            if (Vh = bh[hh], "!important" === Vh[1].toLowerCase()) {
              xh.important = !0;
              let Bh = this.stringFrom(bh, hh);
              Bh = this.spacesFromEnd(bh) + Bh, " !important" !== Bh && (xh.raws.important = Bh);
              break
            }
            if ("important" === Vh[1].toLowerCase()) {
              let Bh = bh.slice(0),
                Vh = "";
              for (let bh = hh; bh > 0; bh--) {
                let hh = Bh[bh][0];
                if (0 === Vh.trim().indexOf("!") && "space" !== hh) break;
                Vh = Bh.pop()[1] + Vh
              }
              0 === Vh.trim().indexOf("!") && (xh.important = !0, xh.raws.important = Vh, bh = Bh)
            }
            if ("space" !== Vh[0] && "comment" !== Vh[0]) break
          }
          bh.some((hh => "space" !== hh[0] && "comment" !== hh[0])) && (xh.raws.between += vh.map((hh => hh[1])).join(""), vh = []), this.raw(xh, "value", vh.concat(bh), Bh), xh.value.includes(":") && !Bh && this.checkMissedSemicolon(bh)
        }
        doubleColon(hh) {
          throw this.input.error("Double colon", {
            offset: hh[2]
          }, {
            offset: hh[2] + hh[1].length
          })
        }
        emptyRule(hh) {
          let bh = new kh;
          this.init(bh, hh[2]), bh.selector = "", bh.raws.between = "", this.current = bh
        }
        end(hh) {
          this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.semicolon = !1, this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.spaces = "", this.current.parent ? (this.current.source.end = this.mC(hh[2]), this.current.source.end.offset++, this.current = this.current.parent) : this.unexpectedClose(hh)
        }
        endFile() {
          this.current.parent && this.unclosedBlock(), this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.root.source.end = this.mC(this.tokenizer.position())
        }
        freeSemicolon(hh) {
          if (this.spaces += hh[1], this.current.nodes) {
            let hh = this.current.nodes[this.current.nodes.length - 1];
            hh && "rule" === hh.type && !hh.raws.ownSemicolon && (hh.raws.ownSemicolon = this.spaces, this.spaces = "")
          }
        }
        mC(hh) {
          let bh = this.input.fromOffset(hh);
          return {
            column: bh.col,
            line: bh.line,
            offset: hh
          }
        }
        init(hh, bh) {
          this.current.push(hh), hh.source = {
            input: this.input,
            start: this.mC(bh)
          }, hh.raws.before = this.spaces, this.spaces = "", "comment" !== hh.type && (this.semicolon = !1)
        }
        other(hh) {
          let bh = !1,
            Bh = null,
            xh = !1,
            Vh = null,
            kh = [],
            Oh = hh[1].startsWith("--"),
            vh = [],
            Zh = hh;
          for (; Zh;) {
            if (Bh = Zh[0], vh.push(Zh), "(" === Bh || "[" === Bh) Vh || (Vh = Zh), kh.push("(" === Bh ? ")" : "]");
            else if (Oh && xh && "{" === Bh) Vh || (Vh = Zh), kh.push("}");
            else if (0 === kh.length) {
              if (";" === Bh) {
                if (xh) return void this.decl(vh, Oh);
                break
              }
              if ("{" === Bh) return void this.rule(vh);
              if ("}" === Bh) {
                this.tokenizer.back(vh.pop()), bh = !0;
                break
              }
              ":" === Bh && (xh = !0)
            } else Bh === kh[kh.length - 1] && (kh.pop(), 0 === kh.length && (Vh = null));
            Zh = this.tokenizer.nextToken()
          }
          if (this.tokenizer.endOfFile() && (bh = !0), kh.length > 0 && this.unclosedBracket(Vh), bh && xh) {
            if (!Oh)
              for (; vh.length && (Zh = vh[vh.length - 1][0], "space" === Zh || "comment" === Zh);) this.tokenizer.back(vh.pop());
            this.decl(vh, Oh)
          } else this.unknownWord(vh)
        }
        parse() {
          let hh;
          for (; !this.tokenizer.endOfFile();) switch (hh = this.tokenizer.nextToken(), hh[0]) {
            case "space":
              this.spaces += hh[1];
              break;
            case ";":
              this.freeSemicolon(hh);
              break;
            case "}":
              this.end(hh);
              break;
            case "comment":
              this.comment(hh);
              break;
            case "at-word":
              this.atrule(hh);
              break;
            case "{":
              this.emptyRule(hh);
              break;
            default:
              this.other(hh)
          }
          this.endFile()
        }
        precheckMissedSemicolon() {}
        raw(hh, bh, Bh, xh) {
          let Vh, kh, vh, Zh, Rh = Bh.length,
            nh = "",
            oh = !0;
          for (let Wh = 0; Wh < Rh; Wh += 1) Vh = Bh[Wh], kh = Vh[0], "space" !== kh || Wh !== Rh - 1 || xh ? "comment" === kh ? (Zh = Bh[Wh - 1] ? Bh[Wh - 1][0] : "empty", vh = Bh[Wh + 1] ? Bh[Wh + 1][0] : "empty", Oh[Zh] || Oh[vh] || "," === nh.slice(-1) ? oh = !1 : nh += Vh[1]) : nh += Vh[1] : oh = !1;
          if (!oh) {
            let xh = Bh.reduce(((hh, bh) => hh + bh[1]), "");
            hh.raws[bh] = {
              raw: xh,
              value: nh
            }
          }
          hh[bh] = nh
        }
        rule(hh) {
          hh.pop();
          let bh = new kh;
          this.init(bh, hh[0][2]), bh.raws.between = this.spacesAndCommentsFromEnd(hh), this.raw(bh, "selector", hh), this.current = bh
        }
        spacesAndCommentsFromEnd(hh) {
          let bh, Bh = "";
          for (; hh.length && (bh = hh[hh.length - 1][0], "space" === bh || "comment" === bh);) Bh = hh.pop()[1] + Bh;
          return Bh
        }
        spacesAndCommentsFromStart(hh) {
          let bh, Bh = "";
          for (; hh.length && (bh = hh[0][0], "space" === bh || "comment" === bh);) Bh += hh.shift()[1];
          return Bh
        }
        spacesFromEnd(hh) {
          let bh, Bh = "";
          for (; hh.length && (bh = hh[hh.length - 1][0], "space" === bh);) Bh = hh.pop()[1] + Bh;
          return Bh
        }
        stringFrom(hh, bh) {
          let Bh = "";
          for (let xh = bh; xh < hh.length; xh++) Bh += hh[xh][1];
          return hh.splice(bh, hh.length - bh), Bh
        }
        unclosedBlock() {
          let hh = this.current.source.start;
          throw this.input.error("Unclosed block", hh.line, hh.column)
        }
        unclosedBracket(hh) {
          throw this.input.error("Unclosed bracket", {
            offset: hh[2]
          }, {
            offset: hh[2] + 1
          })
        }
        unexpectedClose(hh) {
          throw this.input.error("Unexpected }", {
            offset: hh[2]
          }, {
            offset: hh[2] + 1
          })
        }
        unknownWord(hh) {
          throw this.input.error("Unknown word", {
            offset: hh[0][2]
          }, {
            offset: hh[0][2] + hh[0][1].length
          })
        }
        unnamedAtrule(hh, bh) {
          throw this.input.error("At-rule without name", {
            offset: bh[2]
          }, {
            offset: bh[2] + bh[1].length
          })
        }
      }
    }

    function jV() {
      if (RV) return ZV;
      RV = 1;
      let hh = SV(),
        bh = DV(),
        Bh = dV();

      function xh(hh, xh) {
        let Vh = new Bh(hh, xh),
          kh = new bh(Vh);
        try {
          kh.parse()
        } catch (Oh) {
          throw Oh
        }
        return kh.root
      }
      return ZV = xh, xh.default = xh, hh.registerParse(xh), ZV
    }

    function eV() {
      if (oV) return nV;
      oV = 1;
      let {
        isClean: hh,
        my: bh
      } = lV(), Bh = IV(), xh = iV(), Vh = SV(), kh = aV(), Oh = (NV(), FV()), vh = jV(), Zh = qV();
      const Rh = {
          atrule: "AtRule",
          comment: "Comment",
          decl: "Declaration",
          document: "Document",
          root: "Root",
          rule: "Rule"
        },
        nh = {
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
        oh = {
          Once: !0,
          postcssPlugin: !0,
          prepare: !0
        };

      function Wh(hh) {
        return "object" === typeof hh && "function" === typeof hh.then
      }

      function Th(hh) {
        let bh = !1,
          Bh = Rh[hh.type];
        return "decl" === hh.type ? bh = hh.prop.toLowerCase() : "atrule" === hh.type && (bh = hh.name.toLowerCase()), bh && hh.append ? [Bh, Bh + "-" + bh, 0, Bh + "Exit", Bh + "Exit-" + bh] : bh ? [Bh, Bh + "-" + bh, Bh + "Exit", Bh + "Exit-" + bh] : hh.append ? [Bh, 0, Bh + "Exit"] : [Bh, Bh + "Exit"]
      }

      function Hh(hh) {
        let bh;
        return bh = "document" === hh.type ? ["Document", 0, "DocumentExit"] : "root" === hh.type ? ["Root", 0, "RootExit"] : Th(hh), {
          eventIndex: 0,
          events: bh,
          iterator: 0,
          node: hh,
          visitorIndex: 0,
          visitors: []
        }
      }

      function th(bh) {
        return bh[hh] = !1, bh.nodes && bh.nodes.forEach((hh => th(hh))), bh
      }
      let fh = {};
      class Xh {
        constructor(hh, Bh, xh) {
          let kh;
          if (this.stringified = !1, this.processed = !1, "object" !== typeof Bh || null === Bh || "root" !== Bh.type && "document" !== Bh.type)
            if (Bh instanceof Xh || Bh instanceof Oh) kh = th(Bh.root), Bh.map && ("undefined" === typeof xh.map && (xh.map = {}), xh.map.inline || (xh.map.inline = !1), xh.map.prev = Bh.map);
            else {
              let hh = vh;
              xh.syntax && (hh = xh.syntax.parse), xh.parser && (hh = xh.parser), hh.parse && (hh = hh.parse);
              try {
                kh = hh(Bh, xh)
              } catch (Zh) {
                this.processed = !0, this.error = Zh
              }
              kh && !kh[bh] && Vh.rebuild(kh)
            }
          else kh = th(Bh);
          this.result = new Oh(hh, kh, xh), this.helpers = {
            ...fh,
            postcss: fh,
            result: this.result
          }, this.plugins = this.processor.plugins.map((hh => "object" === typeof hh && hh.prepare ? {
            ...hh,
            ...hh.prepare(this.result)
          } : hh))
        }
        async () {
          return this.error ? Promise.reject(this.error) : this.processed ? Promise.resolve(this.result) : (this.processing || (this.processing = this.runAsync()), this.processing)
        } catch (hh) {
          return this.async().catch(hh)
        } finally(hh) {
          return this.async().then(hh, hh)
        }
        getAsyncError() {
          throw new Error("Use process(css).then(cb) to work with async plugins")
        }
        handleError(hh, bh) {
          let Bh = this.result.lastPlugin;
          try {
            bh && bh.addToError(hh), this.error = hh, "CssSyntaxError" !== hh.name || hh.plugin ? Bh.postcssVersion : (hh.plugin = Bh.postcssPlugin, hh.setMessage())
          } catch (xh) {
            console && console.error && console.error(xh)
          }
          return hh
        }
        prepareVisitors() {
          this.listeners = {};
          let hh = (hh, bh, Bh) => {
            this.listeners[bh] || (this.listeners[bh] = []), this.listeners[bh].push([hh, Bh])
          };
          for (let bh of this.plugins)
            if ("object" === typeof bh)
              for (let Bh in bh) {
                if (!nh[Bh] && /^[A-Z]/.test(Bh)) throw new Error(`Unknown event ${Bh} in ${bh.postcssPlugin}. Try to update PostCSS (${this.processor.version} now).`);
                if (!oh[Bh])
                  if ("object" === typeof bh[Bh])
                    for (let xh in bh[Bh]) hh(bh, "*" === xh ? Bh : Bh + "-" + xh.toLowerCase(), bh[Bh][xh]);
                  else "function" === typeof bh[Bh] && hh(bh, Bh, bh[Bh])
              }
          this.hasListener = Object.keys(this.listeners).length > 0
        }
        async runAsync() {
          this.plugin = 0;
          for (let hh = 0; hh < this.plugins.length; hh++) {
            let Bh = this.plugins[hh],
              xh = this.runOnRoot(Bh);
            if (Wh(xh)) try {
              await xh
            } catch (bh) {
              throw this.handleError(bh)
            }
          }
          if (this.prepareVisitors(), this.hasListener) {
            let bh = this.result.root;
            for (; !bh[hh];) {
              bh[hh] = !0;
              let xh = [Hh(bh)];
              for (; xh.length > 0;) {
                let hh = this.visitTick(xh);
                if (Wh(hh)) try {
                  await hh
                } catch (Bh) {
                  let hh = xh[xh.length - 1].node;
                  throw this.handleError(Bh, hh)
                }
              }
            }
            if (this.listeners.OnceExit)
              for (let [hh, xh] of this.listeners.OnceExit) {
                this.result.lastPlugin = hh;
                try {
                  if ("document" === bh.type) {
                    let hh = bh.nodes.map((hh => xh(hh, this.helpers)));
                    await Promise.all(hh)
                  } else await xh(bh, this.helpers)
                } catch (Bh) {
                  throw this.handleError(Bh)
                }
              }
          }
          return this.processed = !0, this.stringify()
        }
        runOnRoot(hh) {
          this.result.lastPlugin = hh;
          try {
            if ("object" === typeof hh && hh.Once) {
              if ("document" === this.result.root.type) {
                let bh = this.result.root.nodes.map((bh => hh.Once(bh, this.helpers)));
                return Wh(bh[0]) ? Promise.all(bh) : bh
              }
              return hh.Once(this.result.root, this.helpers)
            }
            if ("function" === typeof hh) return hh(this.result.root, this.result)
          } catch (bh) {
            throw this.handleError(bh)
          }
        }
        stringify() {
          if (this.error) throw this.error;
          if (this.stringified) return this.result;
          this.stringified = !0, this.sync();
          let hh = this.result.opts,
            bh = xh;
          hh.syntax && (bh = hh.syntax.stringify), hh.stringifier && (bh = hh.stringifier), bh.stringify && (bh = bh.stringify);
          let Vh = new Bh(bh, this.result.root, this.result.opts).generate();
          return this.result.css = Vh[0], this.result.map = Vh[1], this.result
        }
        sync() {
          if (this.error) throw this.error;
          if (this.processed) return this.result;
          if (this.processed = !0, this.processing) throw this.getAsyncError();
          for (let hh of this.plugins) {
            if (Wh(this.runOnRoot(hh))) throw this.getAsyncError()
          }
          if (this.prepareVisitors(), this.hasListener) {
            let bh = this.result.root;
            for (; !bh[hh];) bh[hh] = !0, this.walkSync(bh);
            if (this.listeners.OnceExit)
              if ("document" === bh.type)
                for (let hh of bh.nodes) this.visitSync(this.listeners.OnceExit, hh);
              else this.visitSync(this.listeners.OnceExit, bh)
          }
          return this.result
        }
        then(hh, bh) {
          return this.async().then(hh, bh)
        }
        toString() {
          return this.css
        }
        visitSync(hh, bh) {
          for (let [xh, Vh] of hh) {
            let hh;
            this.result.lastPlugin = xh;
            try {
              hh = Vh(bh, this.helpers)
            } catch (Bh) {
              throw this.handleError(Bh, bh.proxyOf)
            }
            if ("root" !== bh.type && "document" !== bh.type && !bh.parent) return !0;
            if (Wh(hh)) throw this.getAsyncError()
          }
        }
        visitTick(bh) {
          let Bh = bh[bh.length - 1],
            {
              node: xh,
              visitors: Vh
            } = Bh;
          if ("root" !== xh.type && "document" !== xh.type && !xh.parent) return void bh.pop();
          if (Vh.length > 0 && Bh.visitorIndex < Vh.length) {
            let [hh, bh] = Vh[Bh.visitorIndex];
            Bh.visitorIndex += 1, Bh.visitorIndex === Vh.length && (Bh.visitors = [], Bh.visitorIndex = 0), this.result.lastPlugin = hh;
            try {
              return bh(xh.toProxy(), this.helpers)
            } catch (Oh) {
              throw this.handleError(Oh, xh)
            }
          }
          if (0 !== Bh.iterator) {
            let Vh, kh = Bh.iterator;
            for (; Vh = xh.nodes[xh.indexes[kh]];)
              if (xh.indexes[kh] += 1, !Vh[hh]) return Vh[hh] = !0, void bh.push(Hh(Vh));
            Bh.iterator = 0, delete xh.indexes[kh]
          }
          let kh = Bh.events;
          for (; Bh.eventIndex < kh.length;) {
            let bh = kh[Bh.eventIndex];
            if (Bh.eventIndex += 1, 0 === bh) return void(xh.nodes && xh.nodes.length && (xh[hh] = !0, Bh.iterator = xh.getIterator()));
            if (this.listeners[bh]) return void(Bh.visitors = this.listeners[bh])
          }
          bh.pop()
        }
        walkSync(bh) {
          bh[hh] = !0;
          let Bh = Th(bh);
          for (let xh of Bh)
            if (0 === xh) bh.nodes && bh.each((bh => {
              bh[hh] || this.walkSync(bh)
            }));
            else {
              let hh = this.listeners[xh];
              if (hh && this.visitSync(hh, bh.toProxy())) return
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
      return Xh.registerPostcss = hh => {
        fh = hh
      }, nV = Xh, Xh.default = Xh, Zh.registerLazyResult(Xh), kh.registerLazyResult(Xh), nV
    }

    function GV() {
      if (tV) return HV;
      tV = 1;
      let hh = function() {
          if (TV) return WV;
          TV = 1;
          let hh = IV(),
            bh = iV(),
            Bh = (NV(), jV());
          const xh = FV();
          class Vh {
            constructor(Bh, Vh, kh) {
              let Oh;
              Vh = Vh.toString(), this.stringified = !1, this._processor = Bh, this._css = Vh, this._opts = kh, this._map = void 0;
              let vh = bh;
              this.result = new xh(this._processor, Oh, this._opts), this.result.css = Vh;
              let Zh = this;
              Object.defineProperty(this.result, "root", {
                get: () => Zh.root
              });
              let Rh = new hh(vh, Oh, this._opts, Vh);
              if (Rh.isMap()) {
                let [hh, bh] = Rh.generate();
                hh && (this.result.css = hh), bh && (this.result.map = bh)
              } else Rh.clearAnnotation(), this.result.css = Rh.css
            }
            async () {
              return this.error ? Promise.reject(this.error) : Promise.resolve(this.result)
            } catch (hh) {
              return this.async().catch(hh)
            } finally(hh) {
              return this.async().then(hh, hh)
            }
            sync() {
              if (this.error) throw this.error;
              return this.result
            }
            then(hh, bh) {
              return this.async().then(hh, bh)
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
              let hh, bh = Bh;
              try {
                hh = bh(this._css, this._opts)
              } catch (xh) {
                this.error = xh
              }
              if (this.error) throw this.error;
              return this._root = hh, hh
            }
            get[Symbol.toStringTag]() {
              return "NoWorkResult"
            }
          }
          return WV = Vh, Vh.default = Vh, WV
        }(),
        bh = eV(),
        Bh = aV(),
        xh = qV();
      class Vh {
        constructor() {
          let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
          this.version = "8.4.38", this.plugins = this.normalize(hh)
        }
        normalize(hh) {
          let bh = [];
          for (let Bh of hh)
            if (!0 === Bh.postcss ? Bh = Bh() : Bh.postcss && (Bh = Bh.postcss), "object" === typeof Bh && Array.isArray(Bh.plugins)) bh = bh.concat(Bh.plugins);
            else if ("object" === typeof Bh && Bh.postcssPlugin) bh.push(Bh);
          else if ("function" === typeof Bh) bh.push(Bh);
          else {
            if ("object" !== typeof Bh || !Bh.parse && !Bh.stringify) throw new Error(Bh + " is not a PostCSS plugin")
          }
          return bh
        }
        process(Bh) {
          let xh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          return this.plugins.length || xh.parser || xh.stringifier || xh.syntax ? new bh(this, Bh, xh) : new hh(this, Bh, xh)
        }
        use(hh) {
          return this.plugins = this.plugins.concat(this.normalize([hh])), this
        }
      }
      return HV = Vh, Vh.default = Vh, xh.registerProcessor(Vh), Bh.registerProcessor(Vh), HV
    }
    const yV = nx(function() {
      if (mV) return KV;
      mV = 1;
      let hh = Kx(),
        bh = QV(),
        Bh = eV(),
        xh = SV(),
        Vh = GV(),
        kh = iV(),
        Oh = function() {
          if (XV) return fV;
          XV = 1;
          let hh = QV(),
            bh = pV(),
            Bh = JV(),
            xh = sV(),
            Vh = dV(),
            kh = qV(),
            Oh = cV();

          function vh(Zh, Rh) {
            if (Array.isArray(Zh)) return Zh.map((hh => vh(hh)));
            let {
              inputs: nh,
              ...oh
            } = Zh;
            if (nh) {
              Rh = [];
              for (let hh of nh) {
                let Bh = {
                  ...hh,
                  __proto__: Vh.prototype
                };
                Bh.map && (Bh.map = {
                  ...Bh.map,
                  __proto__: bh.prototype
                }), Rh.push(Bh)
              }
            }
            if (oh.nodes && (oh.nodes = Zh.nodes.map((hh => vh(hh, Rh)))), oh.source) {
              let {
                inputId: hh,
                ...bh
              } = oh.source;
              oh.source = bh, null != hh && (oh.source.input = Rh[hh])
            }
            if ("root" === oh.type) return new kh(oh);
            if ("decl" === oh.type) return new hh(oh);
            if ("rule" === oh.type) return new Oh(oh);
            if ("comment" === oh.type) return new Bh(oh);
            if ("atrule" === oh.type) return new xh(oh);
            throw new Error("Unknown node type: " + Zh.type)
          }
          return fV = vh, vh.default = vh, fV
        }(),
        vh = aV(),
        Zh = gV(),
        Rh = JV(),
        nh = sV(),
        oh = FV(),
        Wh = dV(),
        Th = jV(),
        Hh = zV(),
        th = cV(),
        fh = qV(),
        Xh = YV();

      function Kh() {
        for (var hh = arguments.length, bh = new Array(hh), Bh = 0; Bh < hh; Bh++) bh[Bh] = arguments[Bh];
        return 1 === bh.length && Array.isArray(bh[0]) && (bh = bh[0]), new Vh(bh)
      }
      return Kh.plugin = function(hh, bh) {
        let Bh, xh = !1;

        function kh() {
          console && console.warn && !xh && (xh = !0, console.warn(hh + ": postcss.plugin was deprecated. Migration guide:\nhttps://evilmartians.com/chronicles/postcss-8-plugin-migration"), {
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
          }.LANG.startsWith("cn") && console.warn(hh + ": \u91cc\u9762 postcss.plugin \u88ab\u5f03\u7528. \u8fc1\u79fb\u6307\u5357:\nhttps://www.w3ctech.com/topic/2226"));
          let Bh = bh(...arguments);
          return Bh.postcssPlugin = hh, Bh.postcssVersion = (new Vh).version, Bh
        }
        return Object.defineProperty(kh, "postcss", {
          get: () => (Bh || (Bh = kh()), Bh)
        }), kh.process = function(hh, bh, Bh) {
          return Kh([kh(Bh)]).process(hh, bh)
        }, kh
      }, Kh.stringify = kh, Kh.parse = Th, Kh.fromJSON = Oh, Kh.list = Hh, Kh.comment = hh => new Rh(hh), Kh.atRule = hh => new nh(hh), Kh.decl = hh => new bh(hh), Kh.rule = hh => new th(hh), Kh.root = hh => new fh(hh), Kh.document = hh => new vh(hh), Kh.CssSyntaxError = hh, Kh.Declaration = bh, Kh.Container = xh, Kh.Processor = Vh, Kh.Document = vh, Kh.Comment = Rh, Kh.Warning = Zh, Kh.AtRule = nh, Kh.Result = oh, Kh.Input = Wh, Kh.Rule = th, Kh.Root = fh, Kh.Node = Xh, Bh.registerPostcss(Kh), KV = Kh, Kh.default = Kh, KV
    }());
    yV.stringify, yV.fromJSON, yV.plugin, yV.parse, yV.list, yV.document, yV.comment, yV.atRule, yV.rule, yV.decl, yV.root, yV.CssSyntaxError, yV.Declaration, yV.Container, yV.Processor, yV.Document, yV.Comment, yV.Warning, yV.AtRule, yV.Result, yV.Input, yV.Rule, yV.Root, yV.Node;
    var PV = (hh => (hh[hh.Document = 0] = "Document", hh[hh.DocumentType = 1] = "DocumentType", hh[hh.Element = 2] = "Element", hh[hh.Text = 3] = "Text", hh[hh.CDATA = 4] = "CDATA", hh[hh.Comment = 5] = "Comment", hh))(PV || {});

    function rV(hh) {
      const bh = [];
      for (const Bh in hh) {
        const xh = hh[Bh];
        if ("string" !== typeof xh) continue;
        const Vh = uV(Bh);
        bh.push(`${Vh}: ${xh};`)
      }
      return bh.join(" ")
    }
    const UV = /-([a-z])/g,
      AV = /^--[a-zA-Z0-9-]+$/,
      MV = hh => AV.test(hh) ? hh : hh.replace(UV, ((hh, bh) => bh ? bh.toUpperCase() : "")),
      EV = /\B([A-Z])/g,
      uV = hh => hh.replace(EV, "-$1").toLowerCase();
    class hk {
      constructor() {
        Ox(this, "parentElement", null), Ox(this, "parentNode", null), Ox(this, "ownerDocument"), Ox(this, "firstChild", null), Ox(this, "lastChild", null), Ox(this, "previousSibling", null), Ox(this, "nextSibling", null), Ox(this, "ELEMENT_NODE", 1), Ox(this, "TEXT_NODE", 3), Ox(this, "nodeType"), Ox(this, "nodeName"), Ox(this, "RRNodeType")
      }
      get childNodes() {
        const hh = [];
        let bh = this.firstChild;
        for (; bh;) hh.push(bh), bh = bh.nextSibling;
        return hh
      }
      contains(hh) {
        if (!(hh instanceof hk)) return !1;
        if (hh.ownerDocument !== this.ownerDocument) return !1;
        if (hh === this) return !0;
        for (; hh.parentNode;) {
          if (hh.parentNode === this) return !0;
          hh = hh.parentNode
        }
        return !1
      }
      appendChild(hh) {
        throw new Error("RRDomException: Failed to execute 'appendChild' on 'RRNode': This RRNode type does not support this method.")
      }
      insertBefore(hh, bh) {
        throw new Error("RRDomException: Failed to execute 'insertBefore' on 'RRNode': This RRNode type does not support this method.")
      }
      removeChild(hh) {
        throw new Error("RRDomException: Failed to execute 'removeChild' on 'RRNode': This RRNode type does not support this method.")
      }
      toString() {
        return "RRNode"
      }
    }
    class bk extends hk {
      constructor() {
        for (var hh = arguments.length, bh = new Array(hh), Bh = 0; Bh < hh; Bh++) bh[Bh] = arguments[Bh];
        super(bh), Ox(this, "nodeType", 9), Ox(this, "nodeName", "#document"), Ox(this, "compatMode", "CSS1Compat"), Ox(this, "RRNodeType", PV.Document), Ox(this, "textContent", null), this.ownerDocument = this
      }
      get documentElement() {
        return this.childNodes.find((hh => hh.RRNodeType === PV.Element && "HTML" === hh.tagName)) || null
      }
      get body() {
        var hh;
        return (null == (hh = this.documentElement) ? void 0 : hh.childNodes.find((hh => hh.RRNodeType === PV.Element && "BODY" === hh.tagName))) || null
      }
      get head() {
        var hh;
        return (null == (hh = this.documentElement) ? void 0 : hh.childNodes.find((hh => hh.RRNodeType === PV.Element && "HEAD" === hh.tagName))) || null
      }
      get implementation() {
        return this
      }
      get firstElementChild() {
        return this.documentElement
      }
      appendChild(hh) {
        const bh = hh.RRNodeType;
        if ((bh === PV.Element || bh === PV.DocumentType) && this.childNodes.some((hh => hh.RRNodeType === bh))) throw new Error(`RRDomException: Failed to execute 'appendChild' on 'RRNode': Only one ${bh===PV.Element?"RRElement":"RRDoctype"} on RRDocument allowed.`);
        const Bh = nk(this, hh);
        return Bh.parentElement = null, Bh
      }
      insertBefore(hh, bh) {
        const Bh = hh.RRNodeType;
        if ((Bh === PV.Element || Bh === PV.DocumentType) && this.childNodes.some((hh => hh.RRNodeType === Bh))) throw new Error(`RRDomException: Failed to execute 'insertBefore' on 'RRNode': Only one ${Bh===PV.Element?"RRElement":"RRDoctype"} on RRDocument allowed.`);
        const xh = Wk(this, hh, bh);
        return xh.parentElement = null, xh
      }
      removeChild(hh) {
        return Tk(this, hh)
      }
      open() {
        this.firstChild = null, this.lastChild = null
      }
      close() {}
      write(hh) {
        let bh;
        if ('<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "">' === hh ? bh = "-//W3C//DTD XHTML 1.0 Transitional//EN" : '<!DOCTYPE html PUBLIC "-//W3C//DTD HTML 4.0 Transitional//EN" "">' === hh && (bh = "-//W3C//DTD HTML 4.0 Transitional//EN"), bh) {
          const hh = this.createDocumentType("html", bh, "");
          this.open(), this.appendChild(hh)
        }
      }
      createDocument(hh, bh, Bh) {
        return new bk
      }
      createDocumentType(hh, bh, Bh) {
        const xh = new Bk(hh, bh, Bh);
        return xh.ownerDocument = this, xh
      }
      createElement(hh) {
        const bh = new xk(hh);
        return bh.ownerDocument = this, bh
      }
      createElementNS(hh, bh) {
        return this.createElement(bh)
      }
      createTextNode(hh) {
        const bh = new Ok(hh);
        return bh.ownerDocument = this, bh
      }
      createComment(hh) {
        const bh = new vk(hh);
        return bh.ownerDocument = this, bh
      }
      createCDATASection(hh) {
        const bh = new Zk(hh);
        return bh.ownerDocument = this, bh
      }
      toString() {
        return "RRDocument"
      }
    }
    class Bk extends hk {
      constructor(hh, bh, Bh) {
        super(), Ox(this, "nodeType", 10), Ox(this, "RRNodeType", PV.DocumentType), Ox(this, "name"), Ox(this, "publicId"), Ox(this, "systemId"), Ox(this, "textContent", null), this.name = hh, this.publicId = bh, this.systemId = Bh, this.nodeName = hh
      }
      toString() {
        return "RRDocumentType"
      }
    }
    class xk extends hk {
      constructor(hh) {
        super(), Ox(this, "nodeType", 1), Ox(this, "RRNodeType", PV.Element), Ox(this, "tagName"), Ox(this, "attributes", {}), Ox(this, "shadowRoot", null), Ox(this, "scrollLeft"), Ox(this, "scrollTop"), this.tagName = hh.toUpperCase(), this.nodeName = hh.toUpperCase()
      }
      get textContent() {
        let hh = "";
        return this.childNodes.forEach((bh => hh += bh.textContent)), hh
      }
      set textContent(hh) {
        this.firstChild = null, this.lastChild = null, this.appendChild(this.ownerDocument.createTextNode(hh))
      }
      get classList() {
        return new Rk(this.attributes.class, (hh => {
          this.attributes.class = hh
        }))
      }
      get id() {
        return this.attributes.id || ""
      }
      get className() {
        return this.attributes.class || ""
      }
      get style() {
        const hh = this.attributes.style ? function(hh) {
            const bh = {},
              Bh = /:(.+)/;
            return hh.replace(/\/\*.*?\*\//g, "").split(/;(?![^(]*\))/g).forEach((function(hh) {
              if (hh) {
                const xh = hh.split(Bh);
                xh.length > 1 && (bh[MV(xh[0].trim())] = xh[1].trim())
              }
            })), bh
          }(this.attributes.style) : {},
          bh = /\B([A-Z])/g;
        return hh.setProperty = (Bh, xh, Vh) => {
          if (bh.test(Bh)) return;
          const kh = MV(Bh);
          xh ? hh[kh] = xh : delete hh[kh], "important" === Vh && (hh[kh] += " !important"), this.attributes.style = rV(hh)
        }, hh.removeProperty = Bh => {
          if (bh.test(Bh)) return "";
          const xh = MV(Bh),
            Vh = hh[xh] || "";
          return delete hh[xh], this.attributes.style = rV(hh), Vh
        }, hh
      }
      getAttribute(hh) {
        return void 0 === this.attributes[hh] ? null : this.attributes[hh]
      }
      setAttribute(hh, bh) {
        this.attributes[hh] = bh
      }
      setAttributeNS(hh, bh, Bh) {
        this.setAttribute(bh, Bh)
      }
      removeAttribute(hh) {
        delete this.attributes[hh]
      }
      appendChild(hh) {
        return nk(this, hh)
      }
      insertBefore(hh, bh) {
        return Wk(this, hh, bh)
      }
      removeChild(hh) {
        return Tk(this, hh)
      }
      attachShadow(hh) {
        const bh = this.ownerDocument.createElement("SHADOWROOT");
        return this.shadowRoot = bh, bh
      }
      dispatchEvent(hh) {
        return !0
      }
      toString() {
        let hh = "";
        for (const bh in this.attributes) hh += `${bh}="${this.attributes[bh]}" `;
        return `${this.tagName} ${hh}`
      }
    }
    class Vk extends xk {
      constructor() {
        super(...arguments), Ox(this, "currentTime"), Ox(this, "volume"), Ox(this, "paused"), Ox(this, "muted"), Ox(this, "playbackRate"), Ox(this, "loop")
      }
      attachShadow(hh) {
        throw new Error("RRDomException: Failed to execute 'attachShadow' on 'RRElement': This RRElement does not support attachShadow")
      }
      play() {
        this.paused = !1
      }
      pause() {
        this.paused = !0
      }
    }
    class kk extends xk {
      constructor() {
        super(...arguments), Ox(this, "tagName", "DIALOG"), Ox(this, "nodeName", "DIALOG")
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
    class Ok extends hk {
      constructor(hh) {
        super(), Ox(this, "nodeType", 3), Ox(this, "nodeName", "#text"), Ox(this, "RRNodeType", PV.Text), Ox(this, "data"), this.data = hh
      }
      get textContent() {
        return this.data
      }
      set textContent(hh) {
        this.data = hh
      }
      toString() {
        return `RRText text=${JSON.stringify(this.data)}`
      }
    }
    class vk extends hk {
      constructor(hh) {
        super(), Ox(this, "nodeType", 8), Ox(this, "nodeName", "#comment"), Ox(this, "RRNodeType", PV.Comment), Ox(this, "data"), this.data = hh
      }
      get textContent() {
        return this.data
      }
      set textContent(hh) {
        this.data = hh
      }
      toString() {
        return `RRComment text=${JSON.stringify(this.data)}`
      }
    }
    class Zk extends hk {
      constructor(hh) {
        super(), Ox(this, "nodeName", "#cdata-section"), Ox(this, "nodeType", 4), Ox(this, "RRNodeType", PV.CDATA), Ox(this, "data"), this.data = hh
      }
      get textContent() {
        return this.data
      }
      set textContent(hh) {
        this.data = hh
      }
      toString() {
        return `RRCDATASection data=${JSON.stringify(this.data)}`
      }
    }
    class Rk {
      constructor(hh, bh) {
        var Bh = this;
        if (Ox(this, "onChange"), Ox(this, "classes", []), Ox(this, "add", (function() {
            for (var hh = arguments.length, bh = new Array(hh), xh = 0; xh < hh; xh++) bh[xh] = arguments[xh];
            for (const Vh of bh) {
              const hh = String(Vh);
              Bh.classes.indexOf(hh) >= 0 || Bh.classes.push(hh)
            }
            Bh.onChange && Bh.onChange(Bh.classes.join(" "))
          })), Ox(this, "remove", (function() {
            for (var hh = arguments.length, bh = new Array(hh), xh = 0; xh < hh; xh++) bh[xh] = arguments[xh];
            Bh.classes = Bh.classes.filter((hh => -1 === bh.indexOf(hh))), Bh.onChange && Bh.onChange(Bh.classes.join(" "))
          })), hh) {
          const bh = hh.trim().split(/\s+/);
          this.classes.push(...bh)
        }
        this.onChange = bh
      }
    }

    function nk(hh, bh) {
      return bh.parentNode && bh.parentNode.removeChild(bh), hh.lastChild ? (hh.lastChild.nextSibling = bh, bh.previousSibling = hh.lastChild) : (hh.firstChild = bh, bh.previousSibling = null), hh.lastChild = bh, bh.nextSibling = null, bh.parentNode = hh, bh.parentElement = hh, bh.ownerDocument = hh.ownerDocument, bh
    }

    function Wk(hh, bh, Bh) {
      if (!Bh) return nk(hh, bh);
      if (Bh.parentNode !== hh) throw new Error("Failed to execute 'insertBefore' on 'RRNode': The RRNode before which the new node is to be inserted is not a child of this RRNode.");
      return bh === Bh || (bh.parentNode && bh.parentNode.removeChild(bh), bh.previousSibling = Bh.previousSibling, Bh.previousSibling = bh, bh.nextSibling = Bh, bh.previousSibling ? bh.previousSibling.nextSibling = bh : hh.firstChild = bh, bh.parentElement = hh, bh.parentNode = hh, bh.ownerDocument = hh.ownerDocument), bh
    }

    function Tk(hh, bh) {
      if (bh.parentNode !== hh) throw new Error("Failed to execute 'removeChild' on 'RRNode': The RRNode to be removed is not a child of this RRNode.");
      return bh.previousSibling ? bh.previousSibling.nextSibling = bh.nextSibling : hh.firstChild = bh.nextSibling, bh.nextSibling ? bh.nextSibling.previousSibling = bh.previousSibling : hh.lastChild = bh.previousSibling, bh.previousSibling = null, bh.nextSibling = null, bh.parentElement = null, bh.parentNode = null, bh
    }
    var Hk = (hh => (hh[hh.PLACEHOLDER = 0] = "PLACEHOLDER", hh[hh.ELEMENT_NODE = 1] = "ELEMENT_NODE", hh[hh.ATTRIBUTE_NODE = 2] = "ATTRIBUTE_NODE", hh[hh.TEXT_NODE = 3] = "TEXT_NODE", hh[hh.CDATA_SECTION_NODE = 4] = "CDATA_SECTION_NODE", hh[hh.ENTITY_REFERENCE_NODE = 5] = "ENTITY_REFERENCE_NODE", hh[hh.ENTITY_NODE = 6] = "ENTITY_NODE", hh[hh.PROCESSING_INSTRUCTION_NODE = 7] = "PROCESSING_INSTRUCTION_NODE", hh[hh.COMMENT_NODE = 8] = "COMMENT_NODE", hh[hh.DOCUMENT_NODE = 9] = "DOCUMENT_NODE", hh[hh.DOCUMENT_TYPE_NODE = 10] = "DOCUMENT_TYPE_NODE", hh[hh.DOCUMENT_FRAGMENT_NODE = 11] = "DOCUMENT_FRAGMENT_NODE", hh))(Hk || {});
    const tk = {
        svg: "http://www.w3.org/2000/svg",
        "xlink:href": "http://www.w3.org/1999/xlink",
        xmlns: "http://www.w3.org/2000/xmlns/"
      },
      fk = {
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
    let Xk = null;

    function Kk(hh, bh, Bh) {
      let xh = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : bh.mirror || bh.ownerDocument.mirror;
      hh = function(hh, bh, Bh, xh) {
          var Vh;
          Bh.afterAppend && !Xk && (Xk = new WeakSet, setTimeout((() => {
            Xk = null
          }), 0));
          if (!lk(hh, bh)) {
            const kh = wk(bh, Bh.mirror, xh);
            null == (Vh = hh.parentNode) || Vh.replaceChild(kh, hh), hh = kh
          }
          switch (bh.RRNodeType) {
            case PV.Document:
              if (!Ck(hh, bh, Bh.mirror, xh)) {
                const Vh = xh.getMeta(bh);
                Vh && (Bh.mirror.removeNodeFromMap(hh), hh.close(), hh.open(), Bh.mirror.add(hh, Vh), null == Xk || Xk.add(hh))
              }
              break;
            case PV.Element: {
              const Vh = hh,
                kh = bh;
              switch (kh.tagName) {
                case "IFRAME": {
                  const Vh = hh.contentDocument;
                  if (!Vh) break;
                  Kk(Vh, bh.contentDocument, Bh, xh);
                  break
                }
              }
              kh.shadowRoot && (Vh.shadowRoot || Vh.attachShadow({
                  mode: "open"
                }), mk(Vh.shadowRoot, kh.shadowRoot, Bh, xh)),
                function(hh, bh, Bh) {
                  const xh = hh.attributes,
                    Vh = bh.attributes;
                  for (const Oh in Vh) {
                    const xh = Vh[Oh],
                      vh = Bh.getMeta(bh);
                    if ((null == vh ? void 0 : vh.isSVG) && tk[Oh]) hh.setAttributeNS(tk[Oh], Oh, xh);
                    else if ("CANVAS" === bh.tagName && "rr_dataURL" === Oh) {
                      const bh = document.createElement("img");
                      bh.src = xh, bh.onload = () => {
                        const Bh = hh.getContext("2d");
                        Bh && Bh.drawImage(bh, 0, 0, bh.width, bh.height)
                      }
                    } else {
                      if ("IFRAME" === bh.tagName && "srcdoc" === Oh) continue;
                      try {
                        hh.setAttribute(Oh, xh)
                      } catch (kh) {
                        console.warn(kh)
                      }
                    }
                  }
                  for (const {
                      name: Oh
                    }
                    of Array.from(xh)) Oh in Vh || hh.removeAttribute(Oh);
                  bh.scrollLeft && (hh.scrollLeft = bh.scrollLeft), bh.scrollTop && (hh.scrollTop = bh.scrollTop)
                }(Vh, kh, xh);
              break
            }
          }
          return hh
        }(hh, bh, Bh, xh), mk(hh, bh, Bh, xh),
        function(hh, bh, Bh) {
          var xh;
          switch (bh.RRNodeType) {
            case PV.Document: {
              const hh = bh.scrollData;
              hh && Bh.applyScroll(hh, !0);
              break
            }
            case PV.Element: {
              const xh = hh,
                kh = bh;
              switch (kh.scrollData && Bh.applyScroll(kh.scrollData, !0), kh.inputData && Bh.applyInput(kh.inputData), kh.tagName) {
                case "AUDIO":
                case "VIDEO": {
                  const bh = hh,
                    Bh = kh;
                  void 0 !== Bh.paused && (Bh.paused ? bh.pause() : bh.play()), void 0 !== Bh.muted && (bh.muted = Bh.muted), void 0 !== Bh.volume && (bh.volume = Bh.volume), void 0 !== Bh.currentTime && (bh.currentTime = Bh.currentTime), void 0 !== Bh.playbackRate && (bh.playbackRate = Bh.playbackRate), void 0 !== Bh.loop && (bh.loop = Bh.loop);
                  break
                }
                case "CANVAS": {
                  const Vh = bh;
                  if (null !== Vh.rr_dataURL) {
                    const hh = document.createElement("img");
                    hh.onload = () => {
                      const bh = xh.getContext("2d");
                      bh && bh.drawImage(hh, 0, 0, hh.width, hh.height)
                    }, hh.src = Vh.rr_dataURL
                  }
                  Vh.canvasMutations.forEach((bh => Bh.applyCanvas(bh.event, bh.mutation, hh)));
                  break
                }
                case "STYLE": {
                  const hh = xh.sheet;
                  hh && bh.rules.forEach((bh => Bh.applyStyleSheetMutation(bh, hh)));
                  break
                }
                case "DIALOG": {
                  const hh = xh,
                    bh = kh,
                    Bh = hh.open,
                    Oh = hh.matches("dialog:modal"),
                    vh = bh.open,
                    Zh = bh.isModal,
                    Rh = Oh !== Zh,
                    nh = Bh !== vh;
                  if ((Rh || Bh && nh) && hh.close(), vh && (nh || Rh)) try {
                    Zh ? hh.showModal() : hh.show()
                  } catch (Vh) {
                    console.warn(Vh)
                  }
                  break
                }
              }
              break
            }
            case PV.Text:
            case PV.Comment:
            case PV.CDATA:
              hh.textContent !== bh.data && (hh.textContent = bh.data)
          }(null == Xk ? void 0 : Xk.has(hh)) && (Xk.delete(hh), null == (xh = Bh.afterAppend) || xh.call(Bh, hh, Bh.mirror.getId(hh)))
        }(hh, bh, Bh)
    }

    function mk(hh, bh, Bh, xh) {
      const Vh = Array.from(hh.childNodes),
        kh = bh.childNodes;
      if (0 === Vh.length && 0 === kh.length) return;
      let Oh, vh, Zh = 0,
        Rh = Vh.length - 1,
        nh = 0,
        oh = kh.length - 1,
        Wh = Vh[Zh],
        Th = Vh[Rh],
        Hh = kh[nh],
        th = kh[oh];
      for (; Zh <= Rh && nh <= oh;)
        if (void 0 === Wh) Wh = Vh[++Zh];
        else if (void 0 === Th) Th = Vh[--Rh];
      else if (Ck(Wh, Hh, Bh.mirror, xh)) Wh = Vh[++Zh], Hh = kh[++nh];
      else if (Ck(Th, th, Bh.mirror, xh)) Th = Vh[--Rh], th = kh[--oh];
      else if (Ck(Wh, th, Bh.mirror, xh)) {
        try {
          hh.insertBefore(Wh, Th.nextSibling)
        } catch (Kh) {
          console.warn(Kh)
        }
        Wh = Vh[++Zh], th = kh[--oh]
      } else if (Ck(Th, Hh, Bh.mirror, xh)) {
        try {
          hh.insertBefore(Th, Wh)
        } catch (Kh) {
          console.warn(Kh)
        }
        Th = Vh[--Rh], Hh = kh[++nh]
      } else {
        if (!Oh) {
          Oh = {};
          for (let hh = Zh; hh <= Rh; hh++) {
            const bh = Vh[hh];
            bh && Bh.mirror.hasNode(bh) && (Oh[Bh.mirror.getId(bh)] = hh)
          }
        }
        vh = Oh[xh.getId(Hh)];
        const bh = Vh[vh];
        if (void 0 !== vh && bh && Ck(bh, Hh, Bh.mirror, xh)) {
          try {
            hh.insertBefore(bh, Wh)
          } catch (Kh) {
            console.warn(Kh)
          }
          Vh[vh] = void 0
        } else {
          const bh = wk(Hh, Bh.mirror, xh);
          "#document" === hh.nodeName && Wh && (bh.nodeType === bh.DOCUMENT_TYPE_NODE && Wh.nodeType === Wh.DOCUMENT_TYPE_NODE || bh.nodeType === bh.ELEMENT_NODE && Wh.nodeType === Wh.ELEMENT_NODE) && (hh.removeChild(Wh), Bh.mirror.removeNodeFromMap(Wh), Wh = Vh[++Zh]);
          try {
            hh.insertBefore(bh, Wh || null)
          } catch (Kh) {
            console.warn(Kh)
          }
        }
        Hh = kh[++nh]
      }
      if (Zh > Rh) {
        const bh = kh[oh + 1];
        let Vh = null;
        for (bh && (Vh = Bh.mirror.getNode(xh.getId(bh))); nh <= oh; ++nh) {
          const bh = wk(kh[nh], Bh.mirror, xh);
          try {
            hh.insertBefore(bh, Vh)
          } catch (Kh) {
            console.warn(Kh)
          }
        }
      } else if (nh > oh)
        for (; Zh <= Rh; Zh++) {
          const bh = Vh[Zh];
          if (bh && bh.parentNode === hh) try {
            hh.removeChild(bh), Bh.mirror.removeNodeFromMap(bh)
          } catch (Kh) {
            console.warn(Kh)
          }
        }
      let fh = hh.firstChild,
        Xh = bh.firstChild;
      for (; null !== fh && null !== Xh;) Kk(fh, Xh, Bh, xh), fh = fh.nextSibling, Xh = Xh.nextSibling
    }

    function wk(hh, bh, Bh) {
      const xh = Bh.getId(hh),
        Vh = Bh.getMeta(hh);
      let kh = null;
      if (xh > -1 && (kh = bh.getNode(xh)), null !== kh && lk(kh, hh)) return kh;
      switch (hh.RRNodeType) {
        case PV.Document:
          kh = new Document;
          break;
        case PV.DocumentType:
          kh = document.implementation.createDocumentType(hh.name, hh.publicId, hh.systemId);
          break;
        case PV.Element: {
          let bh = hh.tagName.toLowerCase();
          bh = fk[bh] || bh, kh = Vh && "isSVG" in Vh && (null == Vh ? void 0 : Vh.isSVG) ? document.createElementNS(tk.svg, bh) : document.createElement(hh.tagName);
          break
        }
        case PV.Text:
          kh = document.createTextNode(hh.data);
          break;
        case PV.Comment:
          kh = document.createComment(hh.data);
          break;
        case PV.CDATA:
          kh = document.createCDATASection(hh.data)
      }
      Vh && bh.add(kh, {
        ...Vh
      });
      try {
        null == Xk || Xk.add(kh)
      } catch (Oh) {}
      return kh
    }

    function lk(hh, bh) {
      return hh.nodeType === bh.nodeType && (hh.nodeType !== hh.ELEMENT_NODE || hh.tagName.toUpperCase() === bh.tagName)
    }

    function Ck(hh, bh, Bh, xh) {
      const Vh = Bh.getId(hh),
        kh = xh.getId(bh);
      return -1 !== Vh && Vh === kh && lk(hh, bh)
    }
    class ik extends bk {
      constructor(hh) {
        super(), Ox(this, "UNSERIALIZED_STARTING_ID", -2), Ox(this, "_unserializedId", this.UNSERIALIZED_STARTING_ID), Ox(this, "mirror", new sk), Ox(this, "scrollData", null), hh && (this.mirror = hh)
      }
      get unserializedId() {
        return this._unserializedId--
      }
      createDocument(hh, bh, Bh) {
        return new ik
      }
      createDocumentType(hh, bh, Bh) {
        const xh = new Yk(hh, bh, Bh);
        return xh.ownerDocument = this, xh
      }
      createElement(hh) {
        const bh = hh.toUpperCase();
        let Bh;
        switch (bh) {
          case "AUDIO":
          case "VIDEO":
            Bh = new Lk(bh);
            break;
          case "IFRAME":
            Bh = new Jk(bh, this.mirror);
            break;
          case "CANVAS":
            Bh = new dk(bh);
            break;
          case "STYLE":
            Bh = new Ik(bh);
            break;
          case "DIALOG":
            Bh = new pk(bh);
            break;
          default:
            Bh = new Qk(bh)
        }
        return Bh.ownerDocument = this, Bh
      }
      createComment(hh) {
        const bh = new ak(hh);
        return bh.ownerDocument = this, bh
      }
      createCDATASection(hh) {
        const bh = new Nk(hh);
        return bh.ownerDocument = this, bh
      }
      createTextNode(hh) {
        const bh = new Sk(hh);
        return bh.ownerDocument = this, bh
      }
      destroyTree() {
        this.firstChild = null, this.lastChild = null, this.mirror.reset()
      }
      open() {
        super.open(), this._unserializedId = this.UNSERIALIZED_STARTING_ID
      }
    }
    const Yk = Bk;
    class Qk extends xk {
      constructor() {
        super(...arguments), Ox(this, "inputData", null), Ox(this, "scrollData", null)
      }
    }
    class Lk extends Vk {}
    class pk extends kk {}
    class dk extends Qk {
      constructor() {
        super(...arguments), Ox(this, "rr_dataURL", null), Ox(this, "canvasMutations", [])
      }
      getContext() {
        return null
      }
    }
    class Ik extends Qk {
      constructor() {
        super(...arguments), Ox(this, "rules", [])
      }
    }
    class Jk extends Qk {
      constructor(hh, bh) {
        super(hh), Ox(this, "contentDocument", new ik), this.contentDocument.mirror = bh
      }
    }
    const Sk = Ok,
      ak = vk,
      Nk = Zk;

    function gk(hh, bh, Bh, xh) {
      let Vh;
      switch (hh.nodeType) {
        case Hk.DOCUMENT_NODE:
          xh && "IFRAME" === xh.nodeName ? Vh = xh.contentDocument : (Vh = bh, Vh.compatMode = hh.compatMode);
          break;
        case Hk.DOCUMENT_TYPE_NODE: {
          const Bh = hh;
          Vh = bh.createDocumentType(Bh.name, Bh.publicId, Bh.systemId);
          break
        }
        case Hk.ELEMENT_NODE: {
          const Bh = hh,
            xh = (kh = Bh) instanceof HTMLFormElement ? "FORM" : kh.tagName.toUpperCase();
          Vh = bh.createElement(xh);
          const Oh = Vh;
          for (const {
              name: hh,
              value: bh
            }
            of Array.from(Bh.attributes)) Oh.attributes[hh] = bh;
          Bh.scrollLeft && (Oh.scrollLeft = Bh.scrollLeft), Bh.scrollTop && (Oh.scrollTop = Bh.scrollTop);
          break
        }
        case Hk.TEXT_NODE:
          Vh = bh.createTextNode(hh.textContent || "");
          break;
        case Hk.CDATA_SECTION_NODE:
          Vh = bh.createCDATASection(hh.data);
          break;
        case Hk.COMMENT_NODE:
          Vh = bh.createComment(hh.textContent || "");
          break;
        case Hk.DOCUMENT_FRAGMENT_NODE:
          Vh = xh.attachShadow({
            mode: "open"
          });
          break;
        default:
          return null
      }
      var kh;
      let Oh = Bh.getMeta(hh);
      return bh instanceof ik && (Oh || (Oh = qk(Vh, bh.unserializedId), Bh.add(hh, Oh)), bh.mirror.add(Vh, {
        ...Oh
      })), Vh
    }

    function Fk(hh) {
      let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Rx,
        Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new ik;
      return function hh(xh, Vh) {
        const kh = gk(xh, Bh, bh, Vh);
        if (null !== kh)
          if ("IFRAME" !== (null == Vh ? void 0 : Vh.nodeName) && xh.nodeType !== Hk.DOCUMENT_FRAGMENT_NODE && (null == Vh || Vh.appendChild(kh), kh.parentNode = Vh, kh.parentElement = Vh), "IFRAME" === xh.nodeName) {
            const bh = xh.contentDocument;
            bh && hh(bh, kh)
          } else xh.nodeType !== Hk.DOCUMENT_NODE && xh.nodeType !== Hk.ELEMENT_NODE && xh.nodeType !== Hk.DOCUMENT_FRAGMENT_NODE || (xh.nodeType === Hk.ELEMENT_NODE && xh.shadowRoot && hh(xh.shadowRoot, kh), xh.childNodes.forEach((bh => hh(bh, kh))))
      }(hh, null), Bh
    }
    class sk {
      constructor() {
        Ox(this, "idNodeMap", new Map), Ox(this, "nodeMetaMap", new WeakMap)
      }
      getId(hh) {
        var bh;
        if (!hh) return -1;
        return (null == (bh = this.getMeta(hh)) ? void 0 : bh.id) ?? -1
      }
      getNode(hh) {
        return this.idNodeMap.get(hh) || null
      }
      getIds() {
        return Array.from(this.idNodeMap.keys())
      }
      getMeta(hh) {
        return this.nodeMetaMap.get(hh) || null
      }
      removeNodeFromMap(hh) {
        const bh = this.getId(hh);
        this.idNodeMap.delete(bh), hh.childNodes && hh.childNodes.forEach((hh => this.removeNodeFromMap(hh)))
      }
      has(hh) {
        return this.idNodeMap.has(hh)
      }
      hasNode(hh) {
        return this.nodeMetaMap.has(hh)
      }
      add(hh, bh) {
        const Bh = bh.id;
        this.idNodeMap.set(Bh, hh), this.nodeMetaMap.set(hh, bh)
      }
      replace(hh, bh) {
        const Bh = this.getNode(hh);
        if (Bh) {
          const hh = this.nodeMetaMap.get(Bh);
          hh && this.nodeMetaMap.set(bh, hh)
        }
        this.idNodeMap.set(hh, bh)
      }
      reset() {
        this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
      }
    }

    function qk(hh, bh) {
      switch (hh.RRNodeType) {
        case PV.Document:
          return {
            id: bh, type: hh.RRNodeType, childNodes: []
          };
        case PV.DocumentType: {
          const Bh = hh;
          return {
            id: bh,
            type: hh.RRNodeType,
            name: Bh.name,
            publicId: Bh.publicId,
            systemId: Bh.systemId
          }
        }
        case PV.Element:
          return {
            id: bh, type: hh.RRNodeType, tagName: hh.tagName.toLowerCase(), attributes: {}, childNodes: []
          };
        case PV.Text:
        case PV.Comment:
          return {
            id: bh, type: hh.RRNodeType, textContent: hh.textContent || ""
          };
        case PV.CDATA:
          return {
            id: bh, type: hh.RRNodeType, textContent: ""
          }
      }
    }
    const zk = {
        Node: ["childNodes", "parentNode", "parentElement", "textContent", "ownerDocument", "firstChild", "lastChild", "nextSibling", "previousSibling"],
        ShadowRoot: ["host", "styleSheets"],
        Element: ["shadowRoot", "querySelector", "querySelectorAll"],
        MutationObserver: []
      },
      ck = {
        Node: ["contains", "getRootNode"],
        ShadowRoot: ["getSelection"],
        Element: [],
        MutationObserver: ["constructor"]
      },
      Dk = {},
      jk = {};

    function ek(hh) {
      if (Dk[hh]) return Dk[hh];
      const bh = globalThis[hh],
        Bh = bh.prototype,
        xh = hh in zk ? zk[hh] : void 0,
        Vh = Boolean(xh && xh.every((hh => {
          var bh, xh;
          return Boolean(null == (xh = null == (bh = Object.getOwnPropertyDescriptor(Bh, hh)) ? void 0 : bh.get) ? void 0 : xh.toString().includes("[native code]"))
        }))),
        kh = hh in ck ? ck[hh] : void 0,
        Oh = Boolean(kh && kh.every((hh => {
          var bh;
          return "function" === typeof Bh[hh] && (null == (bh = Bh[hh]) ? void 0 : bh.toString().includes("[native code]"))
        })));
      if (Vh && Oh && !globalThis.Zone) return Dk[hh] = bh.prototype, bh.prototype;
      try {
        const xh = document.createElement("iframe");
        xh.style.display = "none", document.body.appendChild(xh);
        const Vh = xh.contentWindow;
        if (!Vh) return bh.prototype;
        const kh = Vh[hh].prototype;
        if (!kh) return xh.remove(), Bh;
        const Oh = navigator.userAgent;
        return Oh.includes("Safari") && !Oh.includes("Chrome") ? (xh.classList.add("rr-block"), xh.setAttribute("__rrwebUntaintedMutationObserver", ""), jk[hh] = () => xh.remove()) : xh.remove(), Dk[hh] = kh
      } catch {
        return Bh
      }
    }
    const Gk = {};

    function yk(hh, bh, Bh) {
      var xh, Vh;
      const kh = null == (xh = Gk[hh]) ? void 0 : xh[Bh];
      if (kh) return kh.call(bh);
      const Oh = ek(hh),
        vh = null == (Vh = Object.getOwnPropertyDescriptor(Oh, Bh)) ? void 0 : Vh.get;
      return vh ? ((Gk[hh] || (Gk[hh] = {}))[Bh] = vh, vh.call(bh)) : bh[Bh]
    }
    const Pk = {};

    function rk(hh, bh, Bh) {
      const xh = `${hh}.${String(Bh)}`;
      if (Pk[xh]) return Pk[xh].bind(bh);
      const Vh = ek(hh)[Bh];
      return "function" !== typeof Vh ? bh[Bh] : (Pk[xh] = Vh, Vh.bind(bh))
    }

    function Uk() {
      return [ek("MutationObserver").constructor, jk.MutationObserver ?? (() => {})]
    }
    let Ak = Date.now;

    function Mk(hh, bh, Bh) {
      try {
        if (!(bh in hh)) return () => {};
        const xh = hh[bh],
          Vh = Bh(xh);
        return "function" === typeof Vh && (Vh.prototype = Vh.prototype || {}, Object.defineProperties(Vh, {
          __rrweb_original__: {
            enumerable: !1,
            value: xh
          }
        })), hh[bh] = Vh, () => {
          hh[bh] = xh
        }
      } catch {
        return () => {}
      }
    }
    /[1-9][0-9]{12}/.test(Date.now().toString()) || (Ak = () => (new Date).getTime());
    const Ek = {
      ownerDocument: function(hh) {
        return yk("Node", hh, "ownerDocument")
      },
      childNodes: function(hh) {
        return yk("Node", hh, "childNodes")
      },
      parentNode: function(hh) {
        return yk("Node", hh, "parentNode")
      },
      parentElement: function(hh) {
        return yk("Node", hh, "parentElement")
      },
      textContent: function(hh) {
        return yk("Node", hh, "textContent")
      },
      firstChild: function(hh) {
        return yk("Node", hh, "firstChild")
      },
      lastChild: function(hh) {
        return yk("Node", hh, "lastChild")
      },
      nextSibling: function(hh) {
        return yk("Node", hh, "nextSibling")
      },
      previousSibling: function(hh) {
        return yk("Node", hh, "previousSibling")
      },
      contains: function(hh, bh) {
        return rk("Node", hh, "contains")(bh)
      },
      getRootNode: function(hh) {
        return rk("Node", hh, "getRootNode")()
      },
      host: function(hh) {
        return hh && "host" in hh ? yk("ShadowRoot", hh, "host") : null
      },
      styleSheets: function(hh) {
        return hh.styleSheets
      },
      shadowRoot: function(hh) {
        return hh && "shadowRoot" in hh ? yk("Element", hh, "shadowRoot") : null
      },
      querySelector: function(hh, bh) {
        return yk("Element", hh, "querySelector")(bh)
      },
      querySelectorAll: function(hh, bh) {
        return yk("Element", hh, "querySelectorAll")(bh)
      },
      nowTimestamp: Ak,
      mutationObserverCtor: Uk,
      patch: Mk
    };

    function uk(hh, bh) {
      let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : document;
      const xh = {
        capture: !0,
        passive: !0
      };
      return Bh.addEventListener(hh, bh, xh), () => Bh.removeEventListener(hh, bh, xh)
    }
    const hO = "Please stop import mirror directly. Instead of that,\r\nnow you can use replayer.getMirror() to access the mirror instance of a replayer,\r\nor you can use record.mirror to access the mirror instance during recording.";
    let bO = {
      map: {},
      getId: () => (console.error(hO), -1),
      getNode: () => (console.error(hO), null),
      removeNodeFromMap() {
        console.error(hO)
      },
      has: () => (console.error(hO), !1),
      reset() {
        console.error(hO)
      }
    };

    function BO(hh, bh) {
      let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        xh = null,
        Vh = 0;
      return function() {
        for (var kh = arguments.length, Oh = new Array(kh), vh = 0; vh < kh; vh++) Oh[vh] = arguments[vh];
        const Zh = Date.now();
        Vh || !1 !== Bh.leading || (Vh = Zh);
        const Rh = bh - (Zh - Vh),
          nh = this;
        Rh <= 0 || Rh > bh ? (xh && (clearTimeout(xh), xh = null), Vh = Zh, hh.apply(nh, Oh)) : xh || !1 === Bh.trailing || (xh = setTimeout((() => {
          Vh = !1 === Bh.leading ? 0 : Date.now(), xh = null, hh.apply(nh, Oh)
        }), Rh))
      }
    }

    function xO(hh, bh, Bh, xh) {
      let Vh = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : window;
      const kh = Vh.Object.getOwnPropertyDescriptor(hh, bh);
      return Vh.Object.defineProperty(hh, bh, xh ? Bh : {
        set(hh) {
          setTimeout((() => {
            Bh.set.call(this, hh)
          }), 0), kh && kh.set && kh.set.call(this, hh)
        }
      }), () => xO(hh, bh, kh || {}, !0)
    }

    function VO(hh) {
      var bh, Bh, xh, Vh;
      const kh = hh.document;
      return {
        left: kh.scrollingElement ? kh.scrollingElement.scrollLeft : void 0 !== hh.pageXOffset ? hh.pageXOffset : kh.documentElement.scrollLeft || (null == kh ? void 0 : kh.body) && (null == (bh = Ek.parentElement(kh.body)) ? void 0 : bh.scrollLeft) || (null == (Bh = null == kh ? void 0 : kh.body) ? void 0 : Bh.scrollLeft) || 0,
        top: kh.scrollingElement ? kh.scrollingElement.scrollTop : void 0 !== hh.pageYOffset ? hh.pageYOffset : (null == kh ? void 0 : kh.documentElement.scrollTop) || (null == kh ? void 0 : kh.body) && (null == (xh = Ek.parentElement(kh.body)) ? void 0 : xh.scrollTop) || (null == (Vh = null == kh ? void 0 : kh.body) ? void 0 : Vh.scrollTop) || 0
      }
    }

    function kO() {
      return window.innerHeight || document.documentElement && document.documentElement.clientHeight || document.body && document.body.clientHeight
    }

    function OO() {
      return window.innerWidth || document.documentElement && document.documentElement.clientWidth || document.body && document.body.clientWidth
    }

    function vO(hh) {
      if (!hh) return null;
      return hh.nodeType === hh.ELEMENT_NODE ? hh : Ek.parentElement(hh)
    }

    function ZO(hh, bh, Bh, xh) {
      if (!hh) return !1;
      const Vh = vO(hh);
      if (!Vh) return !1;
      try {
        if ("string" === typeof bh) {
          if (Vh.classList.contains(bh)) return !0;
          if (xh && null !== Vh.closest("." + bh)) return !0
        } else if (xb(Vh, bh, xh)) return !0
      } catch (kh) {}
      if (Bh) {
        if (Vh.matches(Bh)) return !0;
        if (xh && null !== Vh.closest(Bh)) return !0
      }
      return !1
    }

    function RO(hh, bh) {
      return -1 !== bh.getId(hh)
    }

    function nO(hh, bh, Bh) {
      return !("TITLE" !== hh.tagName || !Bh.headTitleMutations) || -2 === bh.getId(hh)
    }

    function oO(hh, bh) {
      if (lh(hh)) return !1;
      const Bh = bh.getId(hh);
      if (!bh.has(Bh)) return !0;
      const xh = Ek.parentNode(hh);
      return (!xh || xh.nodeType !== hh.DOCUMENT_NODE) && (!xh || oO(xh, bh))
    }

    function WO(hh) {
      return Boolean(hh.changedTouches)
    }

    function TO() {
      let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
      "NodeList" in hh && !hh.NodeList.prototype.forEach && (hh.NodeList.prototype.forEach = Array.prototype.forEach), "DOMTokenList" in hh && !hh.DOMTokenList.prototype.forEach && (hh.DOMTokenList.prototype.forEach = Array.prototype.forEach)
    }

    function HO(hh) {
      const bh = {},
        Bh = (hh, Bh) => {
          const xh = {
            value: hh,
            parent: Bh,
            children: []
          };
          return bh[hh.node.id] = xh, xh
        },
        xh = [];
      for (const Vh of hh) {
        const {
          nextId: hh,
          parentId: kh
        } = Vh;
        if (hh && hh in bh) {
          const kh = bh[hh];
          if (kh.parent) {
            const hh = kh.parent.children.indexOf(kh);
            kh.parent.children.splice(hh, 0, Bh(Vh, kh.parent))
          } else {
            const hh = xh.indexOf(kh);
            xh.splice(hh, 0, Bh(Vh, null))
          }
        } else if (kh in bh) {
          const hh = bh[kh];
          hh.children.push(Bh(Vh, hh))
        } else xh.push(Bh(Vh, null))
      }
      return xh
    }

    function tO(hh, bh) {
      bh(hh.value);
      for (let Bh = hh.children.length - 1; Bh >= 0; Bh--) tO(hh.children[Bh], bh)
    }

    function fO(hh, bh) {
      return Boolean("IFRAME" === hh.nodeName && bh.getMeta(hh))
    }

    function XO(hh, bh) {
      return Boolean("LINK" === hh.nodeName && hh.nodeType === hh.ELEMENT_NODE && hh.getAttribute && "stylesheet" === hh.getAttribute("rel") && bh.getMeta(hh))
    }

    function KO(hh, bh) {
      var Bh, xh;
      const Vh = null == (xh = null == (Bh = hh.ownerDocument) ? void 0 : Bh.defaultView) ? void 0 : xh.frameElement;
      if (!Vh || Vh === bh) return {
        x: 0,
        y: 0,
        relativeScale: 1,
        absoluteScale: 1
      };
      const kh = Vh.getBoundingClientRect(),
        Oh = KO(Vh, bh),
        vh = kh.height / Vh.clientHeight;
      return {
        x: kh.x * Oh.relativeScale + Oh.x,
        y: kh.y * Oh.relativeScale + Oh.y,
        relativeScale: vh,
        absoluteScale: Oh.absoluteScale * vh
      }
    }

    function mO(hh) {
      return !!hh && (hh instanceof hk && "shadowRoot" in hh ? Boolean(hh.shadowRoot) : Boolean(Ek.shadowRoot(hh)))
    }

    function wO(hh, bh) {
      const Bh = null == hh ? void 0 : hh[bh[0]];
      return Bh ? 1 === bh.length ? Bh : wO(Bh.cssRules, bh.slice(1)) : null
    }

    function lO(hh) {
      const bh = [...hh],
        Bh = bh.pop();
      return {
        positions: bh,
        index: Bh
      }
    }

    function CO(hh) {
      const bh = new Set,
        Bh = [];
      for (let xh = hh.length; xh--;) {
        const Vh = hh[xh];
        bh.has(Vh.id) || (Bh.push(Vh), bh.add(Vh.id))
      }
      return Bh
    }
    "undefined" !== typeof window && window.Proxy && window.Reflect && (bO = new Proxy(bO, {
      get: (hh, bh, Bh) => ("map" === bh && console.error(hO), Reflect.get(hh, bh, Bh))
    }));
    class iO {
      constructor() {
        kh(this, "id", 1), kh(this, "styleIDMap", new WeakMap), kh(this, "idStyleMap", new Map)
      }
      getId(hh) {
        return this.styleIDMap.get(hh) ?? -1
      }
      has(hh) {
        return this.styleIDMap.has(hh)
      }
      add(hh, bh) {
        if (this.has(hh)) return this.getId(hh);
        let Bh;
        return Bh = void 0 === bh ? this.id++ : bh, this.styleIDMap.set(hh, Bh), this.idStyleMap.set(Bh, hh), Bh
      }
      getStyle(hh) {
        return this.idStyleMap.get(hh) || null
      }
      reset() {
        this.styleIDMap = new WeakMap, this.idStyleMap = new Map, this.id = 1
      }
      generateId() {
        return this.id++
      }
    }

    function YO(hh) {
      var bh;
      let Bh = null;
      return "getRootNode" in hh && (null == (bh = Ek.getRootNode(hh)) ? void 0 : bh.nodeType) === Node.DOCUMENT_FRAGMENT_NODE && Ek.host(Ek.getRootNode(hh)) && (Bh = Ek.host(Ek.getRootNode(hh))), Bh
    }

    function QO(hh) {
      let bh, Bh = hh;
      for (; bh = YO(Bh);) Bh = bh;
      return Bh
    }

    function LO(hh) {
      const bh = Ek.ownerDocument(hh);
      if (!bh) return !1;
      const Bh = QO(hh);
      return Ek.contains(bh, Bh)
    }

    function pO(hh) {
      const bh = Ek.ownerDocument(hh);
      return !!bh && (Ek.contains(bh, hh) || LO(hh))
    }
    Symbol.toStringTag;
    var dO = (hh => (hh[hh.DomContentLoaded = 0] = "DomContentLoaded", hh[hh.Load = 1] = "Load", hh[hh.FullSnapshot = 2] = "FullSnapshot", hh[hh.IncrementalSnapshot = 3] = "IncrementalSnapshot", hh[hh.Meta = 4] = "Meta", hh[hh.Custom = 5] = "Custom", hh[hh.Plugin = 6] = "Plugin", hh[hh.Asset = 7] = "Asset", hh))(dO || {}),
      IO = (hh => (hh[hh.Mutation = 0] = "Mutation", hh[hh.MouseMove = 1] = "MouseMove", hh[hh.MouseInteraction = 2] = "MouseInteraction", hh[hh.Scroll = 3] = "Scroll", hh[hh.ViewportResize = 4] = "ViewportResize", hh[hh.Input = 5] = "Input", hh[hh.TouchMove = 6] = "TouchMove", hh[hh.MediaInteraction = 7] = "MediaInteraction", hh[hh.StyleSheetRule = 8] = "StyleSheetRule", hh[hh.CanvasMutation = 9] = "CanvasMutation", hh[hh.Font = 10] = "Font", hh[hh.Log = 11] = "Log", hh[hh.Drag = 12] = "Drag", hh[hh.StyleDeclaration = 13] = "StyleDeclaration", hh[hh.Selection = 14] = "Selection", hh[hh.AdoptedStyleSheet = 15] = "AdoptedStyleSheet", hh[hh.CustomElement = 16] = "CustomElement", hh))(IO || {}),
      JO = (hh => (hh[hh.MouseUp = 0] = "MouseUp", hh[hh.MouseDown = 1] = "MouseDown", hh[hh.Click = 2] = "Click", hh[hh.ContextMenu = 3] = "ContextMenu", hh[hh.DblClick = 4] = "DblClick", hh[hh.Focus = 5] = "Focus", hh[hh.Blur = 6] = "Blur", hh[hh.TouchStart = 7] = "TouchStart", hh[hh.TouchMove_Departed = 8] = "TouchMove_Departed", hh[hh.TouchEnd = 9] = "TouchEnd", hh[hh.TouchCancel = 10] = "TouchCancel", hh))(JO || {}),
      SO = (hh => (hh[hh.Mouse = 0] = "Mouse", hh[hh.Pen = 1] = "Pen", hh[hh.Touch = 2] = "Touch", hh))(SO || {}),
      aO = (hh => (hh[hh["2D"] = 0] = "2D", hh[hh.WebGL = 1] = "WebGL", hh[hh.WebGL2 = 2] = "WebGL2", hh))(aO || {}),
      NO = (hh => (hh[hh.Play = 0] = "Play", hh[hh.Pause = 1] = "Pause", hh[hh.Seeked = 2] = "Seeked", hh[hh.VolumeChange = 3] = "VolumeChange", hh[hh.RateChange = 4] = "RateChange", hh))(NO || {}),
      gO = (hh => (hh.Start = "start", hh.Pause = "pause", hh.Resume = "resume", hh.Resize = "resize", hh.Finish = "finish", hh.FullsnapshotRebuilded = "fullsnapshot-rebuilded", hh.LoadStylesheetStart = "load-stylesheet-start", hh.LoadStylesheetEnd = "load-stylesheet-end", hh.SkipStart = "skip-start", hh.SkipEnd = "skip-end", hh.MouseInteraction = "mouse-interaction", hh.EventCast = "event-cast", hh.CustomEvent = "custom-event", hh.Flush = "flush", hh.StateChange = "state-change", hh.PlayBack = "play-back", hh.Destroy = "destroy", hh))(gO || {}),
      FO = (hh => (hh[hh.Document = 0] = "Document", hh[hh.DocumentType = 1] = "DocumentType", hh[hh.Element = 2] = "Element", hh[hh.Text = 3] = "Text", hh[hh.CDATA = 4] = "CDATA", hh[hh.Comment = 5] = "Comment", hh))(FO || {});
    const sO = (hh, bh) => `${hh}@${bh}`;
    class qO {
      constructor() {
        kh(this, "frozen", !1), kh(this, "locked", !1), kh(this, "texts", []), kh(this, "attributes", []), kh(this, "attributeMap", new WeakMap), kh(this, "removes", []), kh(this, "mapRemoves", []), kh(this, "movedMap", {}), kh(this, "addedSet", new Set), kh(this, "movedSet", new Set), kh(this, "droppedSet", new Set), kh(this, "removesSubTreeCache", new Set), kh(this, "mutationCb"), kh(this, "blockClass"), kh(this, "blockSelector"), kh(this, "maskTextClass"), kh(this, "maskTextSelector"), kh(this, "inlineStylesheet"), kh(this, "maskInputOptions"), kh(this, "maskTextFn"), kh(this, "maskInputFn"), kh(this, "keepIframeSrcFn"), kh(this, "recordCanvas"), kh(this, "inlineImages"), kh(this, "slimDOMOptions"), kh(this, "dataURLOptions"), kh(this, "doc"), kh(this, "mirror"), kh(this, "iframeManager"), kh(this, "stylesheetManager"), kh(this, "shadowDomManager"), kh(this, "canvasManager"), kh(this, "processedNodeManager"), kh(this, "unattachedDoc"), kh(this, "processMutations", (hh => {
          hh.forEach(this.processMutation), this.emit()
        })), kh(this, "emit", (() => {
          if (this.frozen || this.locked) return;
          const hh = [],
            bh = new Set;
          for (; this.mapRemoves.length;) this.mirror.removeNodeFromMap(this.mapRemoves.shift());
          for (const oh of this.movedSet) {
            const hh = Ek.parentNode(oh);
            this.removesSubTreeCache.has(hh) && !this.movedSet.has(hh) || this.addedSet.add(oh)
          }
          let Bh = null,
            xh = null,
            Vh = -1,
            kh = null,
            Oh = !1;
          const vh = new Set,
            Zh = this.addedSet.values();
          let Rh = Zh.next();
          for (; this.addedSet.size;) {
            if (null !== Bh && this.addedSet.has(Ek.previousSibling(Bh))) kh = Bh, Bh = Ek.previousSibling(Bh);
            else {
              for (this.addedSet.has(Rh.value) || (Rh = Zh.next()), Bh = Rh.value; xh = Ek.parentNode(Bh), this.addedSet.has(xh);) Bh = xh;
              if (vh.has(xh)) xh = null;
              else if (xh) {
                if (pO(xh) ? (Oh = cO(this.droppedSet, xh) || this.removesSubTreeCache.has(xh), Oh && cO(this.movedSet, Bh) && (Oh = !1)) : Oh = !0, this.addedSet.has(Ek.lastChild(xh))) Bh = Ek.lastChild(xh), kh = null;
                else
                  for (; kh = Ek.nextSibling(Bh), this.addedSet.has(kh);) Bh = kh;
                if (Vh = lh(xh) ? this.mirror.getId(YO(Bh)) : this.mirror.getId(xh), -1 === Vh && xh.nodeType === Node.DOCUMENT_FRAGMENT_NODE) {
                  const hh = Ek.host(xh);
                  Vh = this.mirror.getId(hh)
                }
              }
            }
            if (this.addedSet.delete(Bh), !xh || -1 === Vh) {
              vh.add(Bh);
              continue
            }
            if (Oh) {
              this.droppedSet.add(Bh);
              continue
            }
            let nh = !1;
            if (Bh.nodeType === Node.TEXT_NODE) {
              const hh = xh.tagName;
              if ("TEXTAREA" === hh) continue;
              "STYLE" === hh && bh.has(Vh) && (nh = !0)
            }
            let oh = kh ? this.mirror.getId(kh) : null;
            for (; - 2 === oh;) kh = kh && Ek.nextSibling(kh), oh = kh && this.mirror.getId(kh);
            if (-1 === oh) {
              console.warn("Couldn't record new node. Couldn't find mirror id for nextSibling:", kh), Bh = null;
              continue
            }
            const Wh = Zb(Bh, {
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
              onSerialize: hh => {
                fO(hh, this.mirror) && this.iframeManager.addIframe(hh), XO(hh, this.mirror) && this.stylesheetManager.trackLinkElement(hh), mO(Bh) && this.shadowDomManager.addShadowRoot(Ek.shadowRoot(Bh), this.doc)
              },
              onIframeLoad: (hh, bh) => {
                this.iframeManager.attachIframe(hh, bh), this.shadowDomManager.observeAttachShadow(hh)
              },
              onStylesheetLoad: (hh, bh) => {
                this.stylesheetManager.attachLinkElement(hh, bh)
              },
              cssCaptured: nh
            });
            Wh && (hh.push({
              parentId: Vh,
              nextId: oh,
              node: Wh
            }), bh.add(Wh.id))
          }
          const nh = {
            texts: this.texts.map((hh => {
              const bh = hh.node,
                Bh = Ek.parentNode(bh);
              return Bh && "TEXTAREA" === Bh.tagName && this.genTextAreaValueMutation(Bh), {
                id: this.mirror.getId(bh),
                value: hh.value
              }
            })).filter((hh => !bh.has(hh.id))).filter((hh => this.mirror.has(hh.id))),
            attributes: this.attributes.map((hh => {
              const {
                attributes: bh
              } = hh;
              if ("string" === typeof bh.style) {
                const Bh = JSON.stringify(hh.styleDiff),
                  xh = JSON.stringify(hh._unchangedStyles);
                Bh.length < bh.style.length && (Bh + xh).split("var(").length === bh.style.split("var(").length && (bh.style = hh.styleDiff)
              }
              return {
                id: this.mirror.getId(hh.node),
                attributes: bh
              }
            })).filter((hh => !bh.has(hh.id))).filter((hh => this.mirror.has(hh.id))),
            removes: this.removes,
            adds: hh
          };
          (nh.texts.length || nh.attributes.length || nh.removes.length || nh.adds.length) && (this.texts = [], this.attributes = [], this.attributeMap = new WeakMap, this.removes = [], this.addedSet = new Set, this.movedSet = new Set, this.droppedSet = new Set, this.removesSubTreeCache = new Set, this.movedMap = {}, this.mutationCb(nh))
        })), kh(this, "genTextAreaValueMutation", (hh => {
          let bh = this.attributeMap.get(hh);
          bh || (bh = {
            node: hh,
            attributes: {},
            styleDiff: {},
            _unchangedStyles: {}
          }, this.attributes.push(bh), this.attributeMap.set(hh, bh));
          const Bh = Array.from(Ek.childNodes(hh), (hh => Ek.textContent(hh) || "")).join("");
          bh.attributes.value = ph({
            element: hh,
            maskInputOptions: this.maskInputOptions,
            tagName: hh.tagName,
            type: Jh(hh),
            value: Bh,
            maskInputFn: this.maskInputFn
          })
        })), kh(this, "processMutation", (hh => {
          if (!nO(hh.target, this.mirror, this.slimDOMOptions)) switch (hh.type) {
            case "characterData": {
              const bh = Ek.textContent(hh.target);
              ZO(hh.target, this.blockClass, this.blockSelector, !1) || bh === hh.oldValue || this.texts.push({
                value: Vb(hh.target, this.maskTextClass, this.maskTextSelector, !0) && bh ? this.maskTextFn ? this.maskTextFn(bh, vO(hh.target)) : bh.replace(/[\S]/g, "*") : bh,
                node: hh.target
              });
              break
            }
            case "attributes": {
              const Bh = hh.target,
                xh = dh(Bh.tagName);
              let Vh = hh.attributeName,
                kh = hh.target.getAttribute(Vh);
              if ("value" === Vh) {
                const hh = Jh(Bh);
                kh = ph({
                  element: Bh,
                  maskInputOptions: this.maskInputOptions,
                  tagName: Bh.tagName,
                  type: hh,
                  value: kh,
                  maskInputFn: this.maskInputFn
                })
              }
              if (ZO(hh.target, this.blockClass, this.blockSelector, !1) || kh === hh.oldValue) return;
              let Oh = this.attributeMap.get(hh.target);
              if ("iframe" === xh && "src" === Vh && !this.keepIframeSrcFn(kh)) {
                if (Bh.contentDocument) return;
                Vh = "rr_src"
              }
              if (Oh || (Oh = {
                  node: hh.target,
                  attributes: {},
                  styleDiff: {},
                  _unchangedStyles: {}
                }, this.attributes.push(Oh), this.attributeMap.set(hh.target, Oh)), "type" === Vh && "input" === xh && "password" === (hh.oldValue || "").toLowerCase() && Bh.setAttribute("data-rr-is-password", "true"), !Bb(xh, Vh))
                if (Oh.attributes[Vh] = bb(this.doc, xh, dh(Vh), kh), "style" === Vh) {
                  if (!this.unattachedDoc) try {
                    this.unattachedDoc = document.implementation.createHTMLDocument()
                  } catch (bh) {
                    this.unattachedDoc = this.doc
                  }
                  const xh = this.unattachedDoc.createElement("span");
                  hh.oldValue && xh.setAttribute("style", hh.oldValue);
                  for (const hh of Array.from(Bh.style)) {
                    const bh = Bh.style.getPropertyValue(hh),
                      Vh = Bh.style.getPropertyPriority(hh);
                    bh !== xh.style.getPropertyValue(hh) || Vh !== xh.style.getPropertyPriority(hh) ? Oh.styleDiff[hh] = "" === Vh ? bh : [bh, Vh] : Oh._unchangedStyles[hh] = [bh, Vh]
                  }
                  for (const hh of Array.from(xh.style)) "" === Bh.style.getPropertyValue(hh) && (Oh.styleDiff[hh] = !1)
                } else "open" === Vh && "DIALOG" === Bh.tagName && (Bh.matches("dialog:modal") ? Oh.attributes.rr_open_mode = "modal" : Oh.attributes.rr_open_mode = "non-modal");
              break
            }
            case "childList":
              if (ZO(hh.target, this.blockClass, this.blockSelector, !0)) return;
              if ("TEXTAREA" === hh.target.tagName) return void this.genTextAreaValueMutation(hh.target);
              hh.addedNodes.forEach((bh => this.genAdds(bh, hh.target))), hh.removedNodes.forEach((bh => {
                const Bh = this.mirror.getId(bh),
                  xh = lh(hh.target) ? this.mirror.getId(Ek.host(hh.target)) : this.mirror.getId(hh.target);
                ZO(hh.target, this.blockClass, this.blockSelector, !1) || nO(bh, this.mirror, this.slimDOMOptions) || !RO(bh, this.mirror) || (this.addedSet.has(bh) ? (zO(this.addedSet, bh), this.droppedSet.add(bh)) : this.addedSet.has(hh.target) && -1 === Bh || oO(hh.target, this.mirror) || (this.movedSet.has(bh) && this.movedMap[sO(Bh, xh)] ? zO(this.movedSet, bh) : (this.removes.push({
                  parentId: xh,
                  id: Bh,
                  isShadow: !(!lh(hh.target) || !Ch(hh.target)) || void 0
                }), function(hh, bh) {
                  const Bh = [hh];
                  for (; Bh.length;) {
                    const hh = Bh.pop();
                    bh.has(hh) || (bh.add(hh), Ek.childNodes(hh).forEach((hh => Bh.push(hh))))
                  }
                }(bh, this.removesSubTreeCache))), this.mapRemoves.push(bh))
              }))
          }
        })), kh(this, "genAdds", ((hh, bh) => {
          if (!this.processedNodeManager.inOtherBuffer(hh, this) && !this.addedSet.has(hh) && !this.movedSet.has(hh)) {
            if (this.mirror.hasNode(hh)) {
              if (nO(hh, this.mirror, this.slimDOMOptions)) return;
              this.movedSet.add(hh);
              let Bh = null;
              bh && this.mirror.hasNode(bh) && (Bh = this.mirror.getId(bh)), Bh && -1 !== Bh && (this.movedMap[sO(this.mirror.getId(hh), Bh)] = !0)
            } else this.addedSet.add(hh), this.droppedSet.delete(hh);
            ZO(hh, this.blockClass, this.blockSelector, !1) || (Ek.childNodes(hh).forEach((hh => this.genAdds(hh))), mO(hh) && Ek.childNodes(Ek.shadowRoot(hh)).forEach((bh => {
              this.processedNodeManager.add(bh, this), this.genAdds(bh, hh)
            })))
          }
        }))
      }
      init(hh) {
        ["mutationCb", "blockClass", "blockSelector", "maskTextClass", "maskTextSelector", "inlineStylesheet", "maskInputOptions", "maskTextFn", "maskInputFn", "keepIframeSrcFn", "recordCanvas", "inlineImages", "slimDOMOptions", "dataURLOptions", "doc", "mirror", "iframeManager", "stylesheetManager", "shadowDomManager", "canvasManager", "processedNodeManager"].forEach((bh => {
          this[bh] = hh[bh]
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

    function zO(hh, bh) {
      hh.delete(bh), Ek.childNodes(bh).forEach((bh => zO(hh, bh)))
    }

    function cO(hh, bh) {
      return 0 !== hh.size && DO(hh, bh)
    }

    function DO(hh, bh) {
      if (hh.has(bh)) return !0;
      const Bh = Ek.parentNode(bh);
      return !!Bh && DO(hh, Bh)
    }
    let jO;
    const eO = hh => {
        if (!jO) return hh;
        return function() {
          try {
            return hh(...arguments)
          } catch (bh) {
            if (jO && !0 === jO(bh)) return;
            throw bh
          }
        }
      },
      GO = [];

    function yO(hh) {
      try {
        if ("composedPath" in hh) {
          const bh = hh.composedPath();
          if (bh.length) return bh[0]
        } else if ("path" in hh && hh.path.length) return hh.path[0]
      } catch {}
      return hh && hh.target
    }

    function PO(hh, bh) {
      const Bh = new qO;
      GO.push(Bh), Bh.init(hh);
      const [xh, Vh] = Uk(), kh = new xh(eO(Bh.processMutations.bind(Bh)));
      return kh.observe(bh, {
        attributes: !0,
        attributeOldValue: !0,
        characterData: !0,
        characterDataOldValue: !0,
        childList: !0,
        subtree: !0
      }), [kh, Vh]
    }

    function rO(hh) {
      let {
        mouseInteractionCb: bh,
        doc: Bh,
        mirror: xh,
        blockClass: Vh,
        blockSelector: kh,
        sampling: Oh
      } = hh;
      if (!1 === Oh.mouseInteraction) return () => {};
      const vh = !0 === Oh.mouseInteraction || void 0 === Oh.mouseInteraction ? {} : Oh.mouseInteraction,
        Zh = [];
      let Rh = null;
      return Object.keys(JO).filter((hh => Number.isNaN(Number(hh)) && !hh.endsWith("_Departed") && !1 !== vh[hh])).forEach((hh => {
        let Oh = dh(hh);
        const vh = (hh => Bh => {
          const Oh = yO(Bh);
          if (ZO(Oh, Vh, kh, !0)) return;
          let vh = null,
            Zh = hh;
          if ("pointerType" in Bh) {
            switch (Bh.pointerType) {
              case "mouse":
                vh = SO.Mouse;
                break;
              case "touch":
                vh = SO.Touch;
                break;
              case "pen":
                vh = SO.Pen
            }
            vh === SO.Touch ? JO[hh] === JO.MouseDown ? Zh = "TouchStart" : JO[hh] === JO.MouseUp && (Zh = "TouchEnd") : SO.Pen
          } else WO(Bh) && (vh = SO.Touch);
          null !== vh ? (Rh = vh, (Zh.startsWith("Touch") && vh === SO.Touch || Zh.startsWith("Mouse") && vh === SO.Mouse) && (vh = null)) : JO[hh] === JO.Click && (vh = Rh, Rh = null);
          const nh = WO(Bh) ? Bh.changedTouches[0] : Bh;
          if (!nh) return;
          const oh = xh.getId(Oh),
            {
              clientX: Wh,
              clientY: Th
            } = nh;
          eO(bh)({
            type: JO[Zh],
            id: oh,
            x: Wh,
            y: Th,
            ...null !== vh && {
              pointerType: vh
            }
          })
        })(hh);
        if (window.PointerEvent) switch (JO[hh]) {
          case JO.MouseDown:
          case JO.MouseUp:
            Oh = Oh.replace("mouse", "pointer");
            break;
          case JO.TouchStart:
          case JO.TouchEnd:
            return
        }
        Zh.push(uk(Oh, vh, Bh))
      })), eO((() => {
        Zh.forEach((hh => hh()))
      }))
    }

    function UO(hh) {
      let {
        scrollCb: bh,
        doc: Bh,
        mirror: xh,
        blockClass: Vh,
        blockSelector: kh,
        sampling: Oh
      } = hh;
      const vh = eO(BO(eO((hh => {
        const Oh = yO(hh);
        if (!Oh || ZO(Oh, Vh, kh, !0)) return;
        const vh = xh.getId(Oh);
        if (Oh === Bh && Bh.defaultView) {
          const hh = VO(Bh.defaultView);
          bh({
            id: vh,
            x: hh.left,
            y: hh.top
          })
        } else bh({
          id: vh,
          x: Oh.scrollLeft,
          y: Oh.scrollTop
        })
      })), Oh.scroll || 100));
      return uk("scroll", vh, Bh)
    }
    const AO = ["INPUT", "TEXTAREA", "SELECT"],
      MO = new WeakMap;

    function EO(hh) {
      return function hh(bh, Bh) {
        if (Bv("CSSGroupingRule") && bh.parentRule instanceof CSSGroupingRule || Bv("CSSMediaRule") && bh.parentRule instanceof CSSMediaRule || Bv("CSSSupportsRule") && bh.parentRule instanceof CSSSupportsRule || Bv("CSSConditionRule") && bh.parentRule instanceof CSSConditionRule) {
          const xh = Array.from(bh.parentRule.cssRules).indexOf(bh);
          return Bh.unshift(xh), hh(bh.parentRule, Bh)
        }
        if (bh.parentStyleSheet) {
          const hh = Array.from(bh.parentStyleSheet.cssRules).indexOf(bh);
          Bh.unshift(hh)
        }
        return Bh
      }(hh, [])
    }

    function uO(hh, bh, Bh) {
      let xh, Vh;
      return hh ? (hh.ownerNode ? xh = bh.getId(hh.ownerNode) : Vh = Bh.getId(hh), {
        styleId: Vh,
        id: xh
      }) : {}
    }

    function hv(hh, bh) {
      let {
        mirror: Bh,
        stylesheetManager: xh
      } = hh;
      var Vh, kh, Oh;
      let vh = null;
      vh = "#document" === bh.nodeName ? Bh.getId(bh) : Bh.getId(Ek.host(bh));
      const Zh = "#document" === bh.nodeName ? null == (Vh = bh.defaultView) ? void 0 : Vh.Document : null == (Oh = null == (kh = bh.ownerDocument) ? void 0 : kh.defaultView) ? void 0 : Oh.ShadowRoot,
        Rh = (null == Zh ? void 0 : Zh.prototype) ? Object.getOwnPropertyDescriptor(null == Zh ? void 0 : Zh.prototype, "adoptedStyleSheets") : void 0;
      return null !== vh && -1 !== vh && Zh && Rh ? (Object.defineProperty(bh, "adoptedStyleSheets", {
        configurable: Rh.configurable,
        enumerable: Rh.enumerable,
        get() {
          var hh;
          return null == (hh = Rh.get) ? void 0 : hh.call(this)
        },
        set(hh) {
          var bh;
          const Bh = null == (bh = Rh.set) ? void 0 : bh.call(this, hh);
          if (null !== vh && -1 !== vh) try {
            xh.adoptStyleSheets(hh, vh)
          } catch (Vh) {}
          return Bh
        }
      }), eO((() => {
        Object.defineProperty(bh, "adoptedStyleSheets", {
          configurable: Rh.configurable,
          enumerable: Rh.enumerable,
          get: Rh.get,
          set: Rh.set
        })
      }))) : () => {}
    }

    function bv(hh) {
      let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const Bh = hh.doc.defaultView;
      if (!Bh) return () => {};
      let xh;
      ! function(hh, bh) {
        const {
          mutationCb: Bh,
          mousemoveCb: xh,
          mouseInteractionCb: Vh,
          scrollCb: kh,
          viewportResizeCb: Oh,
          inputCb: vh,
          mediaInteractionCb: Zh,
          styleSheetRuleCb: Rh,
          styleDeclarationCb: nh,
          canvasMutationCb: oh,
          fontCb: Wh,
          selectionCb: Th,
          customElementCb: Hh
        } = hh;
        hh.mutationCb = function() {
          bh.mutation && bh.mutation(...arguments), Bh(...arguments)
        }, hh.mousemoveCb = function() {
          bh.mousemove && bh.mousemove(...arguments), xh(...arguments)
        }, hh.mouseInteractionCb = function() {
          bh.mouseInteraction && bh.mouseInteraction(...arguments), Vh(...arguments)
        }, hh.scrollCb = function() {
          bh.scroll && bh.scroll(...arguments), kh(...arguments)
        }, hh.viewportResizeCb = function() {
          bh.viewportResize && bh.viewportResize(...arguments), Oh(...arguments)
        }, hh.inputCb = function() {
          bh.input && bh.input(...arguments), vh(...arguments)
        }, hh.mediaInteractionCb = function() {
          bh.mediaInteaction && bh.mediaInteaction(...arguments), Zh(...arguments)
        }, hh.styleSheetRuleCb = function() {
          bh.styleSheetRule && bh.styleSheetRule(...arguments), Rh(...arguments)
        }, hh.styleDeclarationCb = function() {
          bh.styleDeclaration && bh.styleDeclaration(...arguments), nh(...arguments)
        }, hh.canvasMutationCb = function() {
          bh.canvasMutation && bh.canvasMutation(...arguments), oh(...arguments)
        }, hh.fontCb = function() {
          bh.font && bh.font(...arguments), Wh(...arguments)
        }, hh.selectionCb = function() {
          bh.selection && bh.selection(...arguments), Th(...arguments)
        }, hh.customElementCb = function() {
          bh.customElement && bh.customElement(...arguments), Hh(...arguments)
        }
      }(hh, bh);
      let Vh = () => {};
      hh.recordDOM && ([xh, Vh] = PO(hh, hh.doc));
      const kh = function(hh) {
          let {
            mousemoveCb: bh,
            sampling: Bh,
            doc: xh,
            mirror: Vh
          } = hh;
          if (!1 === Bh.mousemove) return () => {};
          const kh = "number" === typeof Bh.mousemove ? Bh.mousemove : 50,
            Oh = "number" === typeof Bh.mousemoveCallback ? Bh.mousemoveCallback : 500;
          let vh, Zh = [];
          const Rh = BO(eO((hh => {
              const Bh = Date.now() - vh;
              bh(Zh.map((hh => (hh.timeOffset -= Bh, hh))), hh), Zh = [], vh = null
            })), Oh),
            nh = eO(BO(eO((hh => {
              const bh = yO(hh),
                {
                  clientX: Bh,
                  clientY: xh
                } = WO(hh) ? hh.changedTouches[0] : hh;
              vh || (vh = Ak()), Zh.push({
                x: Bh,
                y: xh,
                id: Vh.getId(bh),
                timeOffset: Ak() - vh
              }), Rh("undefined" !== typeof DragEvent && hh instanceof DragEvent ? IO.Drag : hh instanceof MouseEvent ? IO.MouseMove : IO.TouchMove)
            })), kh, {
              trailing: !1
            })),
            oh = [uk("mousemove", nh, xh), uk("touchmove", nh, xh), uk("drag", nh, xh)];
          return eO((() => {
            oh.forEach((hh => hh()))
          }))
        }(hh),
        Oh = rO(hh),
        vh = UO(hh),
        Zh = function(hh, bh) {
          let {
            viewportResizeCb: Bh
          } = hh, {
            win: xh
          } = bh, Vh = -1, kh = -1;
          return uk("resize", eO(BO(eO((() => {
            const hh = kO(),
              bh = OO();
            Vh === hh && kh === bh || (Bh({
              width: Number(bh),
              height: Number(hh)
            }), Vh = hh, kh = bh)
          })), 200)), xh)
        }(hh, {
          win: Bh
        }),
        Rh = function(hh) {
          let {
            inputCb: bh,
            doc: Bh,
            mirror: xh,
            blockClass: Vh,
            blockSelector: kh,
            ignoreClass: Oh,
            ignoreSelector: vh,
            maskInputOptions: Zh,
            maskInputFn: Rh,
            sampling: nh,
            userTriggeredOnInput: oh
          } = hh;

          function Wh(hh) {
            let bh = yO(hh);
            const xh = hh.isTrusted,
              nh = bh && bh.tagName;
            if (bh && "OPTION" === nh && (bh = Ek.parentElement(bh)), !bh || !nh || AO.indexOf(nh) < 0 || ZO(bh, Vh, kh, !0)) return;
            if (bh.classList.contains(Oh) || vh && bh.matches(vh)) return;
            let Wh = bh.value,
              Hh = !1;
            const th = Jh(bh) || "";
            "radio" === th || "checkbox" === th ? Hh = bh.checked : (Zh[nh.toLowerCase()] || Zh[th]) && (Wh = ph({
              element: bh,
              maskInputOptions: Zh,
              tagName: nh,
              type: th,
              value: Wh,
              maskInputFn: Rh
            })), Th(bh, oh ? {
              text: Wh,
              isChecked: Hh,
              userTriggered: xh
            } : {
              text: Wh,
              isChecked: Hh
            });
            const fh = bh.name;
            "radio" === th && fh && Hh && Bh.querySelectorAll(`input[type="radio"][name="${fh}"]`).forEach((hh => {
              if (hh !== bh) {
                const bh = hh.value;
                Th(hh, oh ? {
                  text: bh,
                  isChecked: !Hh,
                  userTriggered: !1
                } : {
                  text: bh,
                  isChecked: !Hh
                })
              }
            }))
          }

          function Th(hh, Bh) {
            const Vh = MO.get(hh);
            if (!Vh || Vh.text !== Bh.text || Vh.isChecked !== Bh.isChecked) {
              MO.set(hh, Bh);
              const Vh = xh.getId(hh);
              eO(bh)({
                ...Bh,
                id: Vh
              })
            }
          }
          const Hh = ("last" === nh.input ? ["change"] : ["input", "change"]).map((hh => uk(hh, eO(Wh), Bh))),
            th = Bh.defaultView;
          if (!th) return () => {
            Hh.forEach((hh => hh()))
          };
          const fh = th.Object.getOwnPropertyDescriptor(th.HTMLInputElement.prototype, "value"),
            Xh = [
              [th.HTMLInputElement.prototype, "value"],
              [th.HTMLInputElement.prototype, "checked"],
              [th.HTMLSelectElement.prototype, "value"],
              [th.HTMLTextAreaElement.prototype, "value"],
              [th.HTMLSelectElement.prototype, "selectedIndex"],
              [th.HTMLOptionElement.prototype, "selected"]
            ];
          return fh && fh.set && Hh.push(...Xh.map((hh => xO(hh[0], hh[1], {
            set() {
              eO(Wh)({
                target: this,
                isTrusted: !1
              })
            }
          }, !1, th)))), eO((() => {
            Hh.forEach((hh => hh()))
          }))
        }(hh),
        nh = function(hh) {
          let {
            mediaInteractionCb: bh,
            blockClass: Bh,
            blockSelector: xh,
            mirror: Vh,
            sampling: kh,
            doc: Oh
          } = hh;
          const vh = eO((hh => BO(eO((kh => {
              const Oh = yO(kh);
              if (!Oh || ZO(Oh, Bh, xh, !0)) return;
              const {
                currentTime: vh,
                volume: Zh,
                muted: Rh,
                playbackRate: nh,
                loop: oh
              } = Oh;
              bh({
                type: hh,
                id: Vh.getId(Oh),
                currentTime: vh,
                volume: Zh,
                muted: Rh,
                playbackRate: nh,
                loop: oh
              })
            })), kh.media || 500))),
            Zh = [uk("play", vh(NO.Play), Oh), uk("pause", vh(NO.Pause), Oh), uk("seeked", vh(NO.Seeked), Oh), uk("volumechange", vh(NO.VolumeChange), Oh), uk("ratechange", vh(NO.RateChange), Oh)];
          return eO((() => {
            Zh.forEach((hh => hh()))
          }))
        }(hh);
      let oh = () => {},
        Wh = () => {},
        Th = () => {},
        Hh = () => {};
      hh.recordDOM && (oh = function(hh, bh) {
        let {
          styleSheetRuleCb: Bh,
          mirror: xh,
          stylesheetManager: Vh
        } = hh, {
          win: kh
        } = bh;
        if (!kh.CSSStyleSheet || !kh.CSSStyleSheet.prototype) return () => {};
        const Oh = kh.CSSStyleSheet.prototype.insertRule;
        kh.CSSStyleSheet.prototype.insertRule = new Proxy(Oh, {
          apply: eO(((hh, bh, kh) => {
            const [Oh, vh] = kh, {
              id: Zh,
              styleId: Rh
            } = uO(bh, xh, Vh.styleMirror);
            return (Zh && -1 !== Zh || Rh && -1 !== Rh) && Bh({
              id: Zh,
              styleId: Rh,
              adds: [{
                rule: Oh,
                index: vh
              }]
            }), hh.apply(bh, kh)
          }))
        }), kh.CSSStyleSheet.prototype.addRule = function(hh, bh) {
          let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.cssRules.length;
          const xh = `${hh} { ${bh} }`;
          return kh.CSSStyleSheet.prototype.insertRule.apply(this, [xh, Bh])
        };
        const vh = kh.CSSStyleSheet.prototype.deleteRule;
        let Zh, Rh;
        kh.CSSStyleSheet.prototype.deleteRule = new Proxy(vh, {
          apply: eO(((hh, bh, kh) => {
            const [Oh] = kh, {
              id: vh,
              styleId: Zh
            } = uO(bh, xh, Vh.styleMirror);
            return (vh && -1 !== vh || Zh && -1 !== Zh) && Bh({
              id: vh,
              styleId: Zh,
              removes: [{
                index: Oh
              }]
            }), hh.apply(bh, kh)
          }))
        }), kh.CSSStyleSheet.prototype.removeRule = function(hh) {
          return kh.CSSStyleSheet.prototype.deleteRule.apply(this, [hh])
        }, kh.CSSStyleSheet.prototype.replace && (Zh = kh.CSSStyleSheet.prototype.replace, kh.CSSStyleSheet.prototype.replace = new Proxy(Zh, {
          apply: eO(((hh, bh, kh) => {
            const [Oh] = kh, {
              id: vh,
              styleId: Zh
            } = uO(bh, xh, Vh.styleMirror);
            return (vh && -1 !== vh || Zh && -1 !== Zh) && Bh({
              id: vh,
              styleId: Zh,
              replace: Oh
            }), hh.apply(bh, kh)
          }))
        })), kh.CSSStyleSheet.prototype.replaceSync && (Rh = kh.CSSStyleSheet.prototype.replaceSync, kh.CSSStyleSheet.prototype.replaceSync = new Proxy(Rh, {
          apply: eO(((hh, bh, kh) => {
            const [Oh] = kh, {
              id: vh,
              styleId: Zh
            } = uO(bh, xh, Vh.styleMirror);
            return (vh && -1 !== vh || Zh && -1 !== Zh) && Bh({
              id: vh,
              styleId: Zh,
              replaceSync: Oh
            }), hh.apply(bh, kh)
          }))
        }));
        const nh = {};
        xv("CSSGroupingRule") ? nh.CSSGroupingRule = kh.CSSGroupingRule : (xv("CSSMediaRule") && (nh.CSSMediaRule = kh.CSSMediaRule), xv("CSSConditionRule") && (nh.CSSConditionRule = kh.CSSConditionRule), xv("CSSSupportsRule") && (nh.CSSSupportsRule = kh.CSSSupportsRule));
        const oh = {};
        return Object.entries(nh).forEach((hh => {
          let [bh, kh] = hh;
          oh[bh] = {
            insertRule: kh.prototype.insertRule,
            deleteRule: kh.prototype.deleteRule
          }, kh.prototype.insertRule = new Proxy(oh[bh].insertRule, {
            apply: eO(((hh, bh, kh) => {
              const [Oh, vh] = kh, {
                id: Zh,
                styleId: Rh
              } = uO(bh.parentStyleSheet, xh, Vh.styleMirror);
              return (Zh && -1 !== Zh || Rh && -1 !== Rh) && Bh({
                id: Zh,
                styleId: Rh,
                adds: [{
                  rule: Oh,
                  index: [...EO(bh), vh || 0]
                }]
              }), hh.apply(bh, kh)
            }))
          }), kh.prototype.deleteRule = new Proxy(oh[bh].deleteRule, {
            apply: eO(((hh, bh, kh) => {
              const [Oh] = kh, {
                id: vh,
                styleId: Zh
              } = uO(bh.parentStyleSheet, xh, Vh.styleMirror);
              return (vh && -1 !== vh || Zh && -1 !== Zh) && Bh({
                id: vh,
                styleId: Zh,
                removes: [{
                  index: [...EO(bh), Oh]
                }]
              }), hh.apply(bh, kh)
            }))
          })
        })), eO((() => {
          kh.CSSStyleSheet.prototype.insertRule = Oh, kh.CSSStyleSheet.prototype.deleteRule = vh, Zh && (kh.CSSStyleSheet.prototype.replace = Zh), Rh && (kh.CSSStyleSheet.prototype.replaceSync = Rh), Object.entries(nh).forEach((hh => {
            let [bh, Bh] = hh;
            Bh.prototype.insertRule = oh[bh].insertRule, Bh.prototype.deleteRule = oh[bh].deleteRule
          }))
        }))
      }(hh, {
        win: Bh
      }), Wh = hv(hh, hh.doc), Th = function(hh, bh) {
        let {
          styleDeclarationCb: Bh,
          mirror: xh,
          ignoreCSSAttributes: Vh,
          stylesheetManager: kh
        } = hh, {
          win: Oh
        } = bh;
        const vh = Oh.CSSStyleDeclaration.prototype.setProperty;
        Oh.CSSStyleDeclaration.prototype.setProperty = new Proxy(vh, {
          apply: eO(((hh, bh, Oh) => {
            var Zh;
            const [Rh, nh, oh] = Oh;
            if (Vh.has(Rh)) return vh.apply(bh, [Rh, nh, oh]);
            const {
              id: Wh,
              styleId: Th
            } = uO(null == (Zh = bh.parentRule) ? void 0 : Zh.parentStyleSheet, xh, kh.styleMirror);
            return (Wh && -1 !== Wh || Th && -1 !== Th) && Bh({
              id: Wh,
              styleId: Th,
              set: {
                property: Rh,
                value: nh,
                priority: oh
              },
              index: EO(bh.parentRule)
            }), hh.apply(bh, Oh)
          }))
        });
        const Zh = Oh.CSSStyleDeclaration.prototype.removeProperty;
        return Oh.CSSStyleDeclaration.prototype.removeProperty = new Proxy(Zh, {
          apply: eO(((hh, bh, Oh) => {
            var vh;
            const [Rh] = Oh;
            if (Vh.has(Rh)) return Zh.apply(bh, [Rh]);
            const {
              id: nh,
              styleId: oh
            } = uO(null == (vh = bh.parentRule) ? void 0 : vh.parentStyleSheet, xh, kh.styleMirror);
            return (nh && -1 !== nh || oh && -1 !== oh) && Bh({
              id: nh,
              styleId: oh,
              remove: {
                property: Rh
              },
              index: EO(bh.parentRule)
            }), hh.apply(bh, Oh)
          }))
        }), eO((() => {
          Oh.CSSStyleDeclaration.prototype.setProperty = vh, Oh.CSSStyleDeclaration.prototype.removeProperty = Zh
        }))
      }(hh, {
        win: Bh
      }), hh.collectFonts && (Hh = function(hh) {
        let {
          fontCb: bh,
          doc: Bh
        } = hh;
        const xh = Bh.defaultView;
        if (!xh) return () => {};
        const Vh = [],
          kh = new WeakMap,
          Oh = xh.FontFace;
        xh.FontFace = function(hh, bh, Bh) {
          const xh = new Oh(hh, bh, Bh);
          return kh.set(xh, {
            family: hh,
            buffer: "string" !== typeof bh,
            descriptors: Bh,
            fontSource: "string" === typeof bh ? bh : JSON.stringify(Array.from(new Uint8Array(bh)))
          }), xh
        };
        const vh = Mk(Bh.fonts, "add", (function(hh) {
          return function(Bh) {
            return setTimeout(eO((() => {
              const hh = kh.get(Bh);
              hh && (bh(hh), kh.delete(Bh))
            })), 0), hh.apply(this, [Bh])
          }
        }));
        return Vh.push((() => {
          xh.FontFace = Oh
        })), Vh.push(vh), eO((() => {
          Vh.forEach((hh => hh()))
        }))
      }(hh)));
      const th = function(hh) {
          const {
            doc: bh,
            mirror: Bh,
            blockClass: xh,
            blockSelector: Vh,
            selectionCb: kh
          } = hh;
          let Oh = !0;
          const vh = eO((() => {
            const hh = bh.getSelection();
            if (!hh || Oh && (null == hh ? void 0 : hh.isCollapsed)) return;
            Oh = hh.isCollapsed || !1;
            const vh = [],
              Zh = hh.rangeCount || 0;
            for (let bh = 0; bh < Zh; bh++) {
              const kh = hh.getRangeAt(bh),
                {
                  startContainer: Oh,
                  startOffset: Zh,
                  endContainer: Rh,
                  endOffset: nh
                } = kh;
              ZO(Oh, xh, Vh, !0) || ZO(Rh, xh, Vh, !0) || vh.push({
                start: Bh.getId(Oh),
                startOffset: Zh,
                end: Bh.getId(Rh),
                endOffset: nh
              })
            }
            kh({
              eW: vh
            })
          }));
          return vh(), uk("selectionchange", vh)
        }(hh),
        fh = function(hh) {
          let {
            doc: bh,
            customElementCb: Bh
          } = hh;
          const xh = bh.defaultView;
          return xh && xh.customElements ? Mk(xh.customElements, "define", (function(hh) {
            return function(bh, xh, Vh) {
              try {
                Bh({
                  define: {
                    name: bh
                  }
                })
              } catch (kh) {
                console.warn(`Custom element callback failed for ${bh}`)
              }
              return hh.apply(this, [bh, xh, Vh])
            }
          })) : () => {}
        }(hh),
        Xh = [];
      for (const Kh of hh.plugins) Xh.push(Kh.observer(Kh.callback, Bh, Kh.options));
      return eO((() => {
        GO.forEach((hh => hh.reset())), null == xh || xh.disconnect(), Vh(), kh(), Oh(), vh(), Zh(), Rh(), nh(), oh(), Wh(), Th(), Hh(), th(), fh(), Xh.forEach((hh => hh()))
      }))
    }

    function Bv(hh) {
      return "undefined" !== typeof window[hh]
    }

    function xv(hh) {
      return Boolean("undefined" !== typeof window[hh] && window[hh].prototype && "insertRule" in window[hh].prototype && "deleteRule" in window[hh].prototype)
    }
    class Vv {
      constructor(hh) {
        kh(this, "iframeIdToRemoteIdMap", new WeakMap), kh(this, "iframeRemoteIdToIdMap", new WeakMap), this.generateIdFn = hh
      }
      getId(hh, bh, Bh, xh) {
        const Vh = Bh || this.getIdToRemoteIdMap(hh),
          kh = xh || this.getRemoteIdToIdMap(hh);
        let Oh = Vh.get(bh);
        return Oh || (Oh = this.generateIdFn(), Vh.set(bh, Oh), kh.set(Oh, bh)), Oh
      }
      getIds(hh, bh) {
        const Bh = this.getIdToRemoteIdMap(hh),
          xh = this.getRemoteIdToIdMap(hh);
        return bh.map((bh => this.getId(hh, bh, Bh, xh)))
      }
      getRemoteId(hh, bh, Bh) {
        const xh = Bh || this.getRemoteIdToIdMap(hh);
        if ("number" !== typeof bh) return bh;
        const Vh = xh.get(bh);
        return Vh || -1
      }
      getRemoteIds(hh, bh) {
        const Bh = this.getRemoteIdToIdMap(hh);
        return bh.map((bh => this.getRemoteId(hh, bh, Bh)))
      }
      reset(hh) {
        if (!hh) return this.iframeIdToRemoteIdMap = new WeakMap, void(this.iframeRemoteIdToIdMap = new WeakMap);
        this.iframeIdToRemoteIdMap.delete(hh), this.iframeRemoteIdToIdMap.delete(hh)
      }
      getIdToRemoteIdMap(hh) {
        let bh = this.iframeIdToRemoteIdMap.get(hh);
        return bh || (bh = new Map, this.iframeIdToRemoteIdMap.set(hh, bh)), bh
      }
      getRemoteIdToIdMap(hh) {
        let bh = this.iframeRemoteIdToIdMap.get(hh);
        return bh || (bh = new Map, this.iframeRemoteIdToIdMap.set(hh, bh)), bh
      }
    }
    class kv {
      constructor(hh) {
        kh(this, "iframes", new WeakMap), kh(this, "crossOriginIframeMap", new WeakMap), kh(this, "crossOriginIframeMirror", new Vv(yh)), kh(this, "crossOriginIframeStyleMirror"), kh(this, "crossOriginIframeRootIdMap", new WeakMap), kh(this, "mirror"), kh(this, "mutationCb"), kh(this, "wrappedEmit"), kh(this, "loadListener"), kh(this, "stylesheetManager"), kh(this, "recordCrossOriginIframes"), this.mutationCb = hh.mutationCb, this.wrappedEmit = hh.wrappedEmit, this.stylesheetManager = hh.stylesheetManager, this.recordCrossOriginIframes = hh.recordCrossOriginIframes, this.crossOriginIframeStyleMirror = new Vv(this.stylesheetManager.styleMirror.generateId.bind(this.stylesheetManager.styleMirror)), this.mirror = hh.mirror, this.recordCrossOriginIframes && window.addEventListener("message", this.handleMessage.bind(this))
      }
      addIframe(hh) {
        this.iframes.set(hh, !0), hh.contentWindow && this.crossOriginIframeMap.set(hh.contentWindow, hh)
      }
      addLoadListener(hh) {
        this.loadListener = hh
      }
      attachIframe(hh, bh) {
        var Bh, xh;
        this.mutationCb({
          adds: [{
            parentId: this.mirror.getId(hh),
            nextId: null,
            node: bh
          }],
          removes: [],
          texts: [],
          attributes: [],
          isAttachIframe: !0
        }), this.recordCrossOriginIframes && (null == (Bh = hh.contentWindow) || Bh.addEventListener("message", this.handleMessage.bind(this))), null == (xh = this.loadListener) || xh.call(this, hh), hh.contentDocument && hh.contentDocument.adoptedStyleSheets && hh.contentDocument.adoptedStyleSheets.length > 0 && this.stylesheetManager.adoptStyleSheets(hh.contentDocument.adoptedStyleSheets, this.mirror.getId(hh.contentDocument))
      }
      handleMessage(hh) {
        const bh = hh;
        if ("rrweb" !== bh.data.type || bh.origin !== bh.data.origin) return;
        if (!hh.source) return;
        const Bh = this.crossOriginIframeMap.get(hh.source);
        if (!Bh) return;
        const xh = this.transformCrossOriginEvent(Bh, bh.data.event);
        xh && this.wrappedEmit(xh, bh.data.isCheckout)
      }
      transformCrossOriginEvent(hh, bh) {
        var Bh;
        switch (bh.type) {
          case dO.FullSnapshot: {
            this.crossOriginIframeMirror.reset(hh), this.crossOriginIframeStyleMirror.reset(hh), this.replaceIdOnNode(bh.data.node, hh);
            const Bh = bh.data.node.id;
            return this.crossOriginIframeRootIdMap.set(hh, Bh), this.patchRootIdOnNode(bh.data.node, Bh), {
              timestamp: bh.timestamp,
              type: dO.IncrementalSnapshot,
              data: {
                source: IO.Mutation,
                adds: [{
                  parentId: this.mirror.getId(hh),
                  nextId: null,
                  node: bh.data.node
                }],
                removes: [],
                texts: [],
                attributes: [],
                isAttachIframe: !0
              }
            }
          }
          case dO.Meta:
          case dO.Load:
          case dO.DomContentLoaded:
            return !1;
          case dO.Plugin:
            return bh;
          case dO.Custom:
            return this.replaceIds(bh.data.payload, hh, ["id", "parentId", "previousId", "nextId"]), bh;
          case dO.IncrementalSnapshot:
            switch (bh.data.source) {
              case IO.Mutation:
                return bh.data.adds.forEach((bh => {
                  this.replaceIds(bh, hh, ["parentId", "nextId", "previousId"]), this.replaceIdOnNode(bh.node, hh);
                  const Bh = this.crossOriginIframeRootIdMap.get(hh);
                  Bh && this.patchRootIdOnNode(bh.node, Bh)
                })), bh.data.removes.forEach((bh => {
                  this.replaceIds(bh, hh, ["parentId", "id"])
                })), bh.data.attributes.forEach((bh => {
                  this.replaceIds(bh, hh, ["id"])
                })), bh.data.texts.forEach((bh => {
                  this.replaceIds(bh, hh, ["id"])
                })), bh;
              case IO.Drag:
              case IO.TouchMove:
              case IO.MouseMove:
                return bh.data.positions.forEach((bh => {
                  this.replaceIds(bh, hh, ["id"])
                })), bh;
              case IO.ViewportResize:
                return !1;
              case IO.MediaInteraction:
              case IO.MouseInteraction:
              case IO.Scroll:
              case IO.CanvasMutation:
              case IO.Input:
                return this.replaceIds(bh.data, hh, ["id"]), bh;
              case IO.StyleSheetRule:
              case IO.StyleDeclaration:
                return this.replaceIds(bh.data, hh, ["id"]), this.replaceStyleIds(bh.data, hh, ["styleId"]), bh;
              case IO.Font:
                return bh;
              case IO.Selection:
                return bh.data.eW.forEach((bh => {
                  this.replaceIds(bh, hh, ["start", "end"])
                })), bh;
              case IO.AdoptedStyleSheet:
                return this.replaceIds(bh.data, hh, ["id"]), this.replaceStyleIds(bh.data, hh, ["styleIds"]), null == (Bh = bh.data.styles) || Bh.forEach((bh => {
                  this.replaceStyleIds(bh, hh, ["styleId"])
                })), bh
            }
        }
        return !1
      }
      replace(hh, bh, Bh, xh) {
        for (const Vh of xh)(Array.isArray(bh[Vh]) || "number" === typeof bh[Vh]) && (Array.isArray(bh[Vh]) ? bh[Vh] = hh.getIds(Bh, bh[Vh]) : bh[Vh] = hh.getId(Bh, bh[Vh]));
        return bh
      }
      replaceIds(hh, bh, Bh) {
        return this.replace(this.crossOriginIframeMirror, hh, bh, Bh)
      }
      replaceStyleIds(hh, bh, Bh) {
        return this.replace(this.crossOriginIframeStyleMirror, hh, bh, Bh)
      }
      replaceIdOnNode(hh, bh) {
        this.replaceIds(hh, bh, ["id", "rootId"]), "childNodes" in hh && hh.childNodes.forEach((hh => {
          this.replaceIdOnNode(hh, bh)
        }))
      }
      patchRootIdOnNode(hh, bh) {
        hh.type === FO.Document || hh.rootId || (hh.rootId = bh), "childNodes" in hh && hh.childNodes.forEach((hh => {
          this.patchRootIdOnNode(hh, bh)
        }))
      }
    }
    class Ov {
      constructor(hh) {
        kh(this, "shadowDoms", new WeakSet), kh(this, "mutationCb"), kh(this, "scrollCb"), kh(this, "bypassOptions"), kh(this, "mirror"), kh(this, "restoreHandlers", []), this.mutationCb = hh.mutationCb, this.scrollCb = hh.scrollCb, this.bypassOptions = hh.bypassOptions, this.mirror = hh.mirror, this.init()
      }
      init() {
        this.reset(), this.patchAttachShadow(Element, document)
      }
      addShadowRoot(hh, bh) {
        if (!Ch(hh)) return;
        if (this.shadowDoms.has(hh)) return;
        this.shadowDoms.add(hh);
        const [Bh] = PO({
          ...this.bypassOptions,
          doc: bh,
          mutationCb: this.mutationCb,
          mirror: this.mirror,
          shadowDomManager: this
        }, hh);
        this.restoreHandlers.push((() => Bh.disconnect())), this.restoreHandlers.push(UO({
          ...this.bypassOptions,
          scrollCb: this.scrollCb,
          doc: hh,
          mirror: this.mirror
        })), setTimeout((() => {
          hh.adoptedStyleSheets && hh.adoptedStyleSheets.length > 0 && this.bypassOptions.stylesheetManager.adoptStyleSheets(hh.adoptedStyleSheets, this.mirror.getId(Ek.host(hh))), this.restoreHandlers.push(hv({
            mirror: this.mirror,
            stylesheetManager: this.bypassOptions.stylesheetManager
          }, hh))
        }), 0)
      }
      observeAttachShadow(hh) {
        hh.contentWindow && hh.contentDocument && this.patchAttachShadow(hh.contentWindow.Element, hh.contentDocument)
      }
      patchAttachShadow(hh, bh) {
        const Bh = this;
        this.restoreHandlers.push(Mk(hh.prototype, "attachShadow", (function(hh) {
          return function(xh) {
            const Vh = hh.call(this, xh),
              kh = Ek.shadowRoot(this);
            return kh && pO(this) && Bh.addShadowRoot(kh, bh), Vh
          }
        })))
      }
      reset() {
        this.restoreHandlers.forEach((hh => {
          try {
            hh()
          } catch (bh) {}
        })), this.restoreHandlers = [], this.shadowDoms = new WeakSet
      }
    }
    for (var vv = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", Zv = "undefined" === typeof Uint8Array ? [] : new Uint8Array(256), Rv = 0; Rv < 64; Rv++) Zv[vv.charCodeAt(Rv)] = Rv;
    const nv = new Map;
    const ov = (hh, bh, Bh) => {
      if (!hh || !Hv(hh, bh) && "object" !== typeof hh) return;
      const xh = function(hh, bh) {
        let Bh = nv.get(hh);
        return Bh || (Bh = new Map, nv.set(hh, Bh)), Bh.has(bh) || Bh.set(bh, []), Bh.get(bh)
      }(Bh, hh.constructor.name);
      let Vh = xh.indexOf(hh);
      return -1 === Vh && (Vh = xh.length, xh.push(hh)), Vh
    };

    function Wv(hh, bh, Bh) {
      if (hh instanceof Array) return hh.map((hh => Wv(hh, bh, Bh)));
      if (null === hh) return hh;
      if (hh instanceof Float32Array || hh instanceof Float64Array || hh instanceof Int32Array || hh instanceof Uint32Array || hh instanceof Uint8Array || hh instanceof Uint16Array || hh instanceof Int16Array || hh instanceof Int8Array || hh instanceof Uint8ClampedArray) {
        return {
          rr_type: hh.constructor.name,
          args: [Object.values(hh)]
        }
      }
      if (hh instanceof ArrayBuffer) {
        return {
          rr_type: hh.constructor.name,
          base64: function(hh) {
            var bh, Bh = new Uint8Array(hh),
              xh = Bh.length,
              Vh = "";
            for (bh = 0; bh < xh; bh += 3) Vh += vv[Bh[bh] >> 2], Vh += vv[(3 & Bh[bh]) << 4 | Bh[bh + 1] >> 4], Vh += vv[(15 & Bh[bh + 1]) << 2 | Bh[bh + 2] >> 6], Vh += vv[63 & Bh[bh + 2]];
            return xh % 3 === 2 ? Vh = Vh.substring(0, Vh.length - 1) + "=" : xh % 3 === 1 && (Vh = Vh.substring(0, Vh.length - 2) + "=="), Vh
          }(hh)
        }
      }
      if (hh instanceof DataView) {
        return {
          rr_type: hh.constructor.name,
          args: [Wv(hh.buffer, bh, Bh), hh.byteOffset, hh.byteLength]
        }
      }
      if (hh instanceof HTMLImageElement) {
        const bh = hh.constructor.name,
          {
            src: Bh
          } = hh;
        return {
          rr_type: bh,
          src: Bh
        }
      }
      if (hh instanceof HTMLCanvasElement) {
        return {
          rr_type: "HTMLImageElement",
          src: hh.toDataURL()
        }
      }
      if (hh instanceof ImageData) {
        return {
          rr_type: hh.constructor.name,
          args: [Wv(hh.data, bh, Bh), hh.width, hh.height]
        }
      }
      if (Hv(hh, bh) || "object" === typeof hh) {
        return {
          rr_type: hh.constructor.name,
          index: ov(hh, bh, Bh)
        }
      }
      return hh
    }
    const Tv = (hh, bh, Bh) => hh.map((hh => Wv(hh, bh, Bh))),
      Hv = (hh, bh) => {
        const Bh = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject", "WebGLVertexArrayObjectOES"].filter((hh => "function" === typeof bh[hh]));
        return Boolean(Bh.find((Bh => hh instanceof bh[Bh])))
      };

    function tv(hh, bh, Bh, xh) {
      const Vh = [];
      try {
        const kh = Mk(hh.HTMLCanvasElement.prototype, "getContext", (function(hh) {
          return function(Vh) {
            for (var kh = arguments.length, Oh = new Array(kh > 1 ? kh - 1 : 0), vh = 1; vh < kh; vh++) Oh[vh - 1] = arguments[vh];
            if (!ZO(this, bh, Bh, !0)) {
              const hh = function(hh) {
                return "experimental-webgl" === hh ? "webgl" : hh
              }(Vh);
              if ("__context" in this || (this.__context = hh), xh && ["webgl", "webgl2"].includes(hh))
                if (Oh[0] && "object" === typeof Oh[0]) {
                  const hh = Oh[0];
                  hh.preserveDrawingBuffer || (hh.preserveDrawingBuffer = !0)
                } else Oh.splice(0, 1, {
                  preserveDrawingBuffer: !0
                })
            }
            return hh.apply(this, [Vh, ...Oh])
          }
        }));
        Vh.push(kh)
      } catch {
        console.error("failed to patch HTMLCanvasElement.prototype.getContext")
      }
      return () => {
        Vh.forEach((hh => hh()))
      }
    }

    function fv(hh, bh, Bh, xh, Vh, kh) {
      const Oh = [],
        vh = Object.getOwnPropertyNames(hh);
      for (const Zh of vh)
        if (!["isContextLost", "canvas", "drawingBufferWidth", "drawingBufferHeight"].includes(Zh)) try {
          if ("function" !== typeof hh[Zh]) continue;
          const vh = Mk(hh, Zh, (function(hh) {
            return function() {
              for (var Oh = arguments.length, vh = new Array(Oh), Rh = 0; Rh < Oh; Rh++) vh[Rh] = arguments[Rh];
              const nh = hh.apply(this, vh);
              if (ov(nh, kh, this), "tagName" in this.canvas && !ZO(this.canvas, xh, Vh, !0)) {
                const hh = Tv(vh, kh, this),
                  xh = {
                    type: bh,
                    property: Zh,
                    args: hh
                  };
                Bh(this.canvas, xh)
              }
              return nh
            }
          }));
          Oh.push(vh)
        } catch {
          const xh = xO(hh, Zh, {
            set(hh) {
              Bh(this.canvas, {
                type: bh,
                property: Zh,
                args: [hh],
                setter: !0
              })
            }
          });
          Oh.push(xh)
        }
      return Oh
    }
    const Xv = '(function() {\n  "use strict";\n  var chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";\n  var lookup = typeof Uint8Array === "undefined" ? [] : new Uint8Array(256);\n  for (var i = 0; i < chars.length; i++) {\n    lookup[chars.charCodeAt(i)] = i;\n  }\n  var encode = function(arraybuffer) {\n    var bytes = new Uint8Array(arraybuffer), i2, len = bytes.length, base64 = "";\n    for (i2 = 0; i2 < len; i2 += 3) {\n      base64 += chars[bytes[i2] >> 2];\n      base64 += chars[(bytes[i2] & 3) << 4 | bytes[i2 + 1] >> 4];\n      base64 += chars[(bytes[i2 + 1] & 15) << 2 | bytes[i2 + 2] >> 6];\n      base64 += chars[bytes[i2 + 2] & 63];\n    }\n    if (len % 3 === 2) {\n      base64 = base64.substring(0, base64.length - 1) + "=";\n    } else if (len % 3 === 1) {\n      base64 = base64.substring(0, base64.length - 2) + "==";\n    }\n    return base64;\n  };\n  const lastBlobMap = /* @__PURE__ */ new Map();\n  const transparentBlobMap = /* @__PURE__ */ new Map();\n  async function getTransparentBlobFor(width, height, dataURLOptions) {\n    const id = `${width}-${height}`;\n    if ("OffscreenCanvas" in globalThis) {\n      if (transparentBlobMap.has(id)) return transparentBlobMap.get(id);\n      const offscreen = new OffscreenCanvas(width, height);\n      offscreen.getContext("2d");\n      const blob = await offscreen.convertToBlob(dataURLOptions);\n      const arrayBuffer = await blob.arrayBuffer();\n      const base64 = encode(arrayBuffer);\n      transparentBlobMap.set(id, base64);\n      return base64;\n    } else {\n      return "";\n    }\n  }\n  const worker = self;\n  worker.onmessage = async function(e) {\n    if ("OffscreenCanvas" in globalThis) {\n      const { id, bitmap, width, height, dataURLOptions } = e.data;\n      const transparentBase64 = getTransparentBlobFor(\n        width,\n        height,\n        dataURLOptions\n      );\n      const offscreen = new OffscreenCanvas(width, height);\n      const ctx = offscreen.getContext("2d");\n      ctx.drawImage(bitmap, 0, 0);\n      bitmap.close();\n      const blob = await offscreen.convertToBlob(dataURLOptions);\n      const type = blob.type;\n      const arrayBuffer = await blob.arrayBuffer();\n      const base64 = encode(arrayBuffer);\n      if (!lastBlobMap.has(id) && await transparentBase64 === base64) {\n        lastBlobMap.set(id, base64);\n        return worker.postMessage({ id });\n      }\n      if (lastBlobMap.get(id) === base64) return worker.postMessage({ id });\n      worker.postMessage({\n        id,\n        type,\n        base64,\n        width,\n        height\n      });\n      lastBlobMap.set(id, base64);\n    } else {\n      return worker.postMessage({ id: e.data.id });\n    }\n  };\n})();\n//# sourceMappingURL=image-bitmap-data-url-worker-IJpC7g_b.js.map\n',
      Kv = "undefined" !== typeof self && self.Blob && new Blob([Xv], {
        type: "text/javascript;charset=utf-8"
      });

    function mv(hh) {
      let bh;
      try {
        if (bh = Kv && (self.URL || self.webkitURL).createObjectURL(Kv), !bh) throw "";
        const Bh = new Worker(bh, {
          name: null == hh ? void 0 : hh.name
        });
        return Bh.addEventListener("error", (() => {
          (self.URL || self.webkitURL).revokeObjectURL(bh)
        })), Bh
      } catch (Bh) {
        return new Worker("data:text/javascript;charset=utf-8," + encodeURIComponent(Xv), {
          name: null == hh ? void 0 : hh.name
        })
      } finally {
        bh && (self.URL || self.webkitURL).revokeObjectURL(bh)
      }
    }
    class wv {
      constructor(hh) {
        kh(this, "pendingCanvasMutations", new Map), kh(this, "rafStamps", {
          latestId: 0,
          invokeId: null
        }), kh(this, "mirror"), kh(this, "mutationCb"), kh(this, "resetObservers"), kh(this, "frozen", !1), kh(this, "locked", !1), kh(this, "processMutation", ((hh, bh) => {
          !(this.rafStamps.invokeId && this.rafStamps.latestId !== this.rafStamps.invokeId) && this.rafStamps.invokeId || (this.rafStamps.invokeId = this.rafStamps.latestId), this.pendingCanvasMutations.has(hh) || this.pendingCanvasMutations.set(hh, []), this.pendingCanvasMutations.get(hh).push(bh)
        }));
        const {
          sampling: bh = "all",
          win: Bh,
          blockClass: xh,
          blockSelector: Vh,
          recordCanvas: Oh,
          dataURLOptions: vh
        } = hh;
        this.mutationCb = hh.mutationCb, this.mirror = hh.mirror, Oh && "all" === bh && this.initCanvasMutationObserver(Bh, xh, Vh), Oh && "number" === typeof bh && this.initCanvasFPSObserver(bh, Bh, xh, Vh, {
          dataURLOptions: vh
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
      initCanvasFPSObserver(hh, bh, Bh, xh, Vh) {
        const kh = tv(bh, Bh, xh, !0),
          Oh = new Map,
          vh = new mv;
        vh.onmessage = hh => {
          const {
            id: bh
          } = hh.data;
          if (Oh.set(bh, !1), !("base64" in hh.data)) return;
          const {
            base64: Bh,
            type: xh,
            width: Vh,
            height: kh
          } = hh.data;
          this.mutationCb({
            id: bh,
            type: aO["2D"],
            commands: [{
              property: "clearRect",
              args: [0, 0, Vh, kh]
            }, {
              property: "drawImage",
              args: [{
                rr_type: "ImageBitmap",
                args: [{
                  rr_type: "Blob",
                  data: [{
                    rr_type: "ArrayBuffer",
                    base64: Bh
                  }],
                  type: xh
                }]
              }, 0, 0]
            }]
          })
        };
        const Zh = 1e3 / hh;
        let Rh, nh = 0;
        const oh = hh => {
          nh && hh - nh < Zh || (nh = hh, (() => {
            const hh = [];
            return bh.document.querySelectorAll("canvas").forEach((bh => {
              ZO(bh, Bh, xh, !0) || hh.push(bh)
            })), hh
          })().forEach((async hh => {
            var bh;
            const Bh = this.mirror.getId(hh);
            if (Oh.get(Bh)) return;
            if (0 === hh.width || 0 === hh.height) return;
            if (Oh.set(Bh, !0), ["webgl", "webgl2"].includes(hh.__context)) {
              const Bh = hh.getContext(hh.__context);
              !1 === (null == (bh = null == Bh ? void 0 : Bh.getContextAttributes()) ? void 0 : bh.preserveDrawingBuffer) && Bh.clear(Bh.COLOR_BUFFER_BIT)
            }
            const xh = await createImageBitmap(hh);
            vh.postMessage({
              id: Bh,
              bitmap: xh,
              width: hh.width,
              height: hh.height,
              dataURLOptions: Vh.dataURLOptions
            }, [xh])
          }))), Rh = requestAnimationFrame(oh)
        };
        Rh = requestAnimationFrame(oh), this.resetObservers = () => {
          kh(), cancelAnimationFrame(Rh)
        }
      }
      initCanvasMutationObserver(hh, bh, Bh) {
        this.startRAFTimestamping(), this.startPendingCanvasMutationFlusher();
        const xh = tv(hh, bh, Bh, !1),
          Vh = function(hh, bh, Bh, xh) {
            const Vh = [],
              kh = Object.getOwnPropertyNames(bh.CanvasRenderingContext2D.prototype);
            for (const Oh of kh) try {
              if ("function" !== typeof bh.CanvasRenderingContext2D.prototype[Oh]) continue;
              const kh = Mk(bh.CanvasRenderingContext2D.prototype, Oh, (function(Vh) {
                return function() {
                  for (var kh = arguments.length, vh = new Array(kh), Zh = 0; Zh < kh; Zh++) vh[Zh] = arguments[Zh];
                  return ZO(this.canvas, Bh, xh, !0) || setTimeout((() => {
                    const Bh = Tv(vh, bh, this);
                    hh(this.canvas, {
                      type: aO["2D"],
                      property: Oh,
                      args: Bh
                    })
                  }), 0), Vh.apply(this, vh)
                }
              }));
              Vh.push(kh)
            } catch {
              const Bh = xO(bh.CanvasRenderingContext2D.prototype, Oh, {
                set(bh) {
                  hh(this.canvas, {
                    type: aO["2D"],
                    property: Oh,
                    args: [bh],
                    setter: !0
                  })
                }
              });
              Vh.push(Bh)
            }
            return () => {
              Vh.forEach((hh => hh()))
            }
          }(this.processMutation.bind(this), hh, bh, Bh),
          kh = function(hh, bh, Bh, xh) {
            const Vh = [];
            return "undefined" !== typeof bh.WebGLRenderingContext && Vh.push(...fv(bh.WebGLRenderingContext.prototype, aO.WebGL, hh, Bh, xh, bh)), "undefined" !== typeof bh.WebGL2RenderingContext && Vh.push(...fv(bh.WebGL2RenderingContext.prototype, aO.WebGL2, hh, Bh, xh, bh)), () => {
              Vh.forEach((hh => hh()))
            }
          }(this.processMutation.bind(this), hh, bh, Bh);
        this.resetObservers = () => {
          xh(), Vh(), kh()
        }
      }
      startPendingCanvasMutationFlusher() {
        requestAnimationFrame((() => this.flushPendingCanvasMutations()))
      }
      startRAFTimestamping() {
        const hh = bh => {
          this.rafStamps.latestId = bh, requestAnimationFrame(hh)
        };
        requestAnimationFrame(hh)
      }
      flushPendingCanvasMutations() {
        this.pendingCanvasMutations.forEach(((hh, bh) => {
          const Bh = this.mirror.getId(bh);
          this.flushPendingCanvasMutationFor(bh, Bh)
        })), requestAnimationFrame((() => this.flushPendingCanvasMutations()))
      }
      flushPendingCanvasMutationFor(hh, bh) {
        if (this.frozen || this.locked) return;
        const Bh = this.pendingCanvasMutations.get(hh);
        if (!Bh || -1 === bh) return;
        const xh = Bh.map((hh => {
            const {
              type: bh,
              ...Bh
            } = hh;
            return Bh
          })),
          {
            type: Vh
          } = Bh[0];
        this.mutationCb({
          id: bh,
          type: Vh,
          commands: xh
        }), this.pendingCanvasMutations.delete(hh)
      }
    }
    class lv {
      constructor(hh) {
        kh(this, "trackedLinkElements", new WeakSet), kh(this, "mutationCb"), kh(this, "adoptedStyleSheetCb"), kh(this, "styleMirror", new iO), this.mutationCb = hh.mutationCb, this.adoptedStyleSheetCb = hh.adoptedStyleSheetCb
      }
      attachLinkElement(hh, bh) {
        "_cssText" in bh.attributes && this.mutationCb({
          adds: [],
          removes: [],
          texts: [],
          attributes: [{
            id: bh.id,
            attributes: bh.attributes
          }]
        }), this.trackLinkElement(hh)
      }
      trackLinkElement(hh) {
        this.trackedLinkElements.has(hh) || (this.trackedLinkElements.add(hh), this.trackStylesheetInLinkElement(hh))
      }
      adoptStyleSheets(hh, bh) {
        if (0 === hh.length) return;
        const Bh = {
            id: bh,
            styleIds: []
          },
          xh = [];
        for (const Vh of hh) {
          let hh;
          this.styleMirror.has(Vh) ? hh = this.styleMirror.getId(Vh) : (hh = this.styleMirror.add(Vh), xh.push({
            styleId: hh,
            rules: Array.from(Vh.rules || CSSRule, ((hh, bh) => ({
              rule: Yh(hh, Vh.href),
              index: bh
            })))
          })), Bh.styleIds.push(hh)
        }
        xh.length > 0 && (Bh.styles = xh), this.adoptedStyleSheetCb(Bh)
      }
      reset() {
        this.styleMirror.reset(), this.trackedLinkElements = new WeakSet
      }
      trackStylesheetInLinkElement(hh) {}
    }
    class Cv {
      constructor() {
        kh(this, "nodeMap", new WeakMap), kh(this, "active", !1)
      }
      inOtherBuffer(hh, bh) {
        const Bh = this.nodeMap.get(hh);
        return Bh && Array.from(Bh).some((hh => hh !== bh))
      }
      add(hh, bh) {
        this.active || (this.active = !0, requestAnimationFrame((() => {
          this.nodeMap = new WeakMap, this.active = !1
        }))), this.nodeMap.set(hh, (this.nodeMap.get(hh) || new Set).add(bh))
      }
      destroy() {}
    }
    let iv, Yv, Qv, Lv = !1;
    try {
      if (2 !== Array.from([1], (hh => 2 * hh))[0]) {
        const hh = document.createElement("iframe");
        document.body.appendChild(hh), Array.from = (null == (xh = hh.contentWindow) ? void 0 : xh.Array.from) || Array.from, document.body.removeChild(hh)
      }
    } catch (WZ) {
      console.debug("Unable to override Array.from", WZ)
    }
    const pv = Lh();

    function dv() {
      let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const {
        emit: bh,
        checkoutEveryNms: Bh,
        checkoutEveryNth: xh,
        blockClass: Vh = "rr-block",
        blockSelector: kh = null,
        ignoreClass: Oh = "rr-ignore",
        ignoreSelector: vh = null,
        maskTextClass: Zh = "rr-mask",
        maskTextSelector: Rh = null,
        inlineStylesheet: nh = !0,
        maskAllInputs: oh,
        maskInputOptions: Wh,
        slimDOMOptions: Th,
        maskInputFn: Hh,
        maskTextFn: th,
        hooks: fh,
        packFn: Xh,
        sampling: Kh = {},
        dataURLOptions: mh = {},
        mousemoveWait: wh,
        recordDOM: lh = !0,
        recordCanvas: Ch = !1,
        recordCrossOriginIframes: ih = !1,
        recordAfter: Yh = ("DOMContentLoaded" === hh.recordAfter ? hh.recordAfter : "load"),
        userTriggeredOnInput: Lh = !1,
        collectFonts: ph = !1,
        inlineImages: dh = !1,
        plugins: Ih,
        keepIframeSrcFn: Jh = () => !1,
        ignoreCSSAttributes: Sh = new Set([]),
        errorHandler: ah
      } = hh;
      jO = ah;
      const Nh = !ih || window.parent === window;
      let gh = !1;
      if (!Nh) try {
        window.parent.document && (gh = !1)
      } catch (Uh) {
        gh = !0
      }
      if (Nh && !bh) throw new Error("emit function is required");
      if (!Nh && !gh) return () => {};
      void 0 !== wh && void 0 === Kh.mousemove && (Kh.mousemove = wh), pv.reset();
      const Fh = !0 === oh ? {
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
        } : void 0 !== Wh ? Wh : {
          password: !0
        },
        sh = vb(Th);
      let qh;
      TO();
      let zh = 0;
      const ch = hh => {
        for (const bh of Ih || []) bh.eventProcessor && (hh = bh.eventProcessor(hh));
        return Xh && !gh && (hh = Xh(hh)), hh
      };
      iv = (hh, Vh) => {
        var kh;
        const Oh = hh;
        if (Oh.timestamp = Ak(), !(null == (kh = GO[0]) ? void 0 : kh.isFrozen()) || Oh.type === dO.FullSnapshot || Oh.type === dO.IncrementalSnapshot && Oh.data.source === IO.Mutation || GO.forEach((hh => hh.unfreeze())), Nh) null == bh || bh(ch(Oh), Vh);
        else if (gh) {
          const hh = {
            type: "rrweb",
            event: ch(Oh),
            origin: window.location.origin,
            isCheckout: Vh
          };
          window.parent.postMessage(hh, "*")
        }
        if (Oh.type === dO.FullSnapshot) qh = Oh, zh = 0;
        else if (Oh.type === dO.IncrementalSnapshot) {
          if (Oh.data.source === IO.Mutation && Oh.data.isAttachIframe) return;
          zh++;
          const hh = xh && zh >= xh,
            bh = Bh && Oh.timestamp - qh.timestamp > Bh;
          (hh || bh) && Yv(!0)
        }
      };
      const Dh = hh => {
          iv({
            type: dO.IncrementalSnapshot,
            data: {
              source: IO.Mutation,
              ...hh
            }
          })
        },
        jh = hh => iv({
          type: dO.IncrementalSnapshot,
          data: {
            source: IO.Scroll,
            ...hh
          }
        }),
        eh = hh => iv({
          type: dO.IncrementalSnapshot,
          data: {
            source: IO.CanvasMutation,
            ...hh
          }
        }),
        Gh = new lv({
          mutationCb: Dh,
          adoptedStyleSheetCb: hh => iv({
            type: dO.IncrementalSnapshot,
            data: {
              source: IO.AdoptedStyleSheet,
              ...hh
            }
          })
        }),
        yh = new kv({
          mirror: pv,
          mutationCb: Dh,
          stylesheetManager: Gh,
          recordCrossOriginIframes: ih,
          wrappedEmit: iv
        });
      for (const Qh of Ih || []) Qh.getMirror && Qh.getMirror({
        nodeMirror: pv,
        crossOriginIframeMirror: yh.crossOriginIframeMirror,
        crossOriginIframeStyleMirror: yh.crossOriginIframeStyleMirror
      });
      const Ph = new Cv;
      Qv = new wv({
        recordCanvas: Ch,
        mutationCb: eh,
        win: window,
        blockClass: Vh,
        blockSelector: kh,
        mirror: pv,
        sampling: Kh.canvas,
        dataURLOptions: mh
      });
      const rh = new Ov({
        mutationCb: Dh,
        scrollCb: jh,
        bypassOptions: {
          blockClass: Vh,
          blockSelector: kh,
          maskTextClass: Zh,
          maskTextSelector: Rh,
          inlineStylesheet: nh,
          maskInputOptions: Fh,
          dataURLOptions: mh,
          maskTextFn: th,
          maskInputFn: Hh,
          recordCanvas: Ch,
          inlineImages: dh,
          sampling: Kh,
          slimDOMOptions: sh,
          iframeManager: yh,
          stylesheetManager: Gh,
          canvasManager: Qv,
          keepIframeSrcFn: Jh,
          processedNodeManager: Ph
        },
        mirror: pv
      });
      Yv = function() {
        let hh = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (!lh) return;
        iv({
          type: dO.Meta,
          data: {
            href: window.location.href,
            width: OO(),
            height: kO()
          }
        }, hh), Gh.reset(), rh.init(), GO.forEach((hh => hh.lock()));
        const bh = function(hh, bh) {
          const {
            mirror: Bh = new Qh,
            blockClass: xh = "rr-block",
            blockSelector: Vh = null,
            maskTextClass: kh = "rr-mask",
            maskTextSelector: Oh = null,
            inlineStylesheet: vh = !0,
            inlineImages: Zh = !1,
            recordCanvas: Rh = !1,
            maskAllInputs: nh = !1,
            maskTextFn: oh,
            maskInputFn: Wh,
            slimDOM: Th = !1,
            dataURLOptions: Hh,
            preserveWhiteSpace: th,
            onSerialize: fh,
            onIframeLoad: Xh,
            iframeLoadTimeout: Kh,
            onStylesheetLoad: mh,
            stylesheetLoadTimeout: wh,
            keepIframeSrcFn: lh = () => !1
          } = bh;
          return Zb(hh, {
            doc: hh,
            mirror: Bh,
            blockClass: xh,
            blockSelector: Vh,
            maskTextClass: kh,
            maskTextSelector: Oh,
            skipChild: !1,
            inlineStylesheet: vh,
            maskInputOptions: !0 === nh ? {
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
            } : !1 === nh ? {
              password: !0
            } : nh,
            maskTextFn: oh,
            maskInputFn: Wh,
            slimDOMOptions: vb(Th),
            dataURLOptions: Hh,
            inlineImages: Zh,
            recordCanvas: Rh,
            preserveWhiteSpace: th,
            onSerialize: fh,
            onIframeLoad: Xh,
            iframeLoadTimeout: Kh,
            onStylesheetLoad: mh,
            stylesheetLoadTimeout: wh,
            keepIframeSrcFn: lh,
            newlyAddedElement: !1
          })
        }(document, {
          mirror: pv,
          blockClass: Vh,
          blockSelector: kh,
          maskTextClass: Zh,
          maskTextSelector: Rh,
          inlineStylesheet: nh,
          maskAllInputs: Fh,
          maskTextFn: th,
          maskInputFn: Hh,
          slimDOM: sh,
          dataURLOptions: mh,
          recordCanvas: Ch,
          inlineImages: dh,
          onSerialize: hh => {
            fO(hh, pv) && yh.addIframe(hh), XO(hh, pv) && Gh.trackLinkElement(hh), mO(hh) && rh.addShadowRoot(Ek.shadowRoot(hh), document)
          },
          onIframeLoad: (hh, bh) => {
            yh.attachIframe(hh, bh), rh.observeAttachShadow(hh)
          },
          onStylesheetLoad: (hh, bh) => {
            Gh.attachLinkElement(hh, bh)
          },
          keepIframeSrcFn: Jh
        });
        if (!bh) return console.warn("Failed to snapshot the document");
        iv({
          type: dO.FullSnapshot,
          data: {
            node: bh,
            initialOffset: VO(window)
          }
        }, hh), GO.forEach((hh => hh.unlock())), document.adoptedStyleSheets && document.adoptedStyleSheets.length > 0 && Gh.adoptStyleSheets(document.adoptedStyleSheets, pv.getId(document))
      };
      try {
        const hh = [],
          bh = hh => {
            var bh;
            return eO(bv)({
              mutationCb: Dh,
              mousemoveCb: (hh, bh) => iv({
                type: dO.IncrementalSnapshot,
                data: {
                  source: bh,
                  positions: hh
                }
              }),
              mouseInteractionCb: hh => iv({
                type: dO.IncrementalSnapshot,
                data: {
                  source: IO.MouseInteraction,
                  ...hh
                }
              }),
              scrollCb: jh,
              viewportResizeCb: hh => iv({
                type: dO.IncrementalSnapshot,
                data: {
                  source: IO.ViewportResize,
                  ...hh
                }
              }),
              inputCb: hh => iv({
                type: dO.IncrementalSnapshot,
                data: {
                  source: IO.Input,
                  ...hh
                }
              }),
              mediaInteractionCb: hh => iv({
                type: dO.IncrementalSnapshot,
                data: {
                  source: IO.MediaInteraction,
                  ...hh
                }
              }),
              styleSheetRuleCb: hh => iv({
                type: dO.IncrementalSnapshot,
                data: {
                  source: IO.StyleSheetRule,
                  ...hh
                }
              }),
              styleDeclarationCb: hh => iv({
                type: dO.IncrementalSnapshot,
                data: {
                  source: IO.StyleDeclaration,
                  ...hh
                }
              }),
              canvasMutationCb: eh,
              fontCb: hh => iv({
                type: dO.IncrementalSnapshot,
                data: {
                  source: IO.Font,
                  ...hh
                }
              }),
              selectionCb: hh => {
                iv({
                  type: dO.IncrementalSnapshot,
                  data: {
                    source: IO.Selection,
                    ...hh
                  }
                })
              },
              customElementCb: hh => {
                iv({
                  type: dO.IncrementalSnapshot,
                  data: {
                    source: IO.CustomElement,
                    ...hh
                  }
                })
              },
              blockClass: Vh,
              ignoreClass: Oh,
              ignoreSelector: vh,
              maskTextClass: Zh,
              maskTextSelector: Rh,
              maskInputOptions: Fh,
              inlineStylesheet: nh,
              sampling: Kh,
              recordDOM: lh,
              recordCanvas: Ch,
              inlineImages: dh,
              userTriggeredOnInput: Lh,
              collectFonts: ph,
              doc: hh,
              maskInputFn: Hh,
              maskTextFn: th,
              keepIframeSrcFn: Jh,
              blockSelector: kh,
              slimDOMOptions: sh,
              dataURLOptions: mh,
              mirror: pv,
              iframeManager: yh,
              stylesheetManager: Gh,
              shadowDomManager: rh,
              processedNodeManager: Ph,
              canvasManager: Qv,
              ignoreCSSAttributes: Sh,
              plugins: (null == (bh = null == Ih ? void 0 : Ih.filter((hh => hh.observer))) ? void 0 : bh.map((hh => ({
                observer: hh.observer,
                options: hh.options,
                callback: bh => iv({
                  type: dO.Plugin,
                  data: {
                    plugin: hh.name,
                    payload: bh
                  }
                })
              })))) || []
            }, fh)
          };
        yh.addLoadListener((Bh => {
          try {
            hh.push(bh(Bh.contentDocument))
          } catch (xh) {
            console.warn(xh)
          }
        }));
        const Bh = () => {
          Yv(), hh.push(bh(document)), Lv = !0
        };
        return ["interactive", "complete"].includes(document.readyState) ? Bh() : (hh.push(uk("DOMContentLoaded", (() => {
          iv({
            type: dO.DomContentLoaded,
            data: {}
          }), "DOMContentLoaded" === Yh && Bh()
        }))), hh.push(uk("load", (() => {
          iv({
            type: dO.Load,
            data: {}
          }), "load" === Yh && Bh()
        }), window))), () => {
          hh.forEach((hh => {
            try {
              hh()
            } catch (bh) {
              String(bh).toLowerCase().includes("cross-origin") || console.warn(bh)
            }
          })), Ph.destroy(), Lv = !1, jO = void 0
        }
      } catch (Ah) {
        console.warn(Ah)
      }
    }

    function Iv() {
      let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window,
        bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : document;
      if ("scrollBehavior" in bh.documentElement.style && !0 !== hh.__forceSmoothScrollPolyfill__) return;
      const Bh = hh.HTMLElement || hh.Element,
        xh = {
          scroll: hh.scroll || hh.scrollTo,
          scrollBy: hh.scrollBy,
          elementScroll: Bh.prototype.scroll || vh,
          scrollIntoView: Bh.prototype.scrollIntoView
        },
        Vh = hh.performance && hh.performance.now ? hh.performance.now.bind(hh.performance) : Date.now;
      const kh = (Oh = hh.navigator.userAgent, new RegExp(["MSIE ", "Trident/", "Edge/"].join("|")).test(Oh) ? 1 : 0);
      var Oh;

      function vh(hh, bh) {
        this.scrollLeft = hh, this.scrollTop = bh
      }

      function Zh(hh) {
        if (null === hh || "object" !== typeof hh || void 0 === hh.behavior || "auto" === hh.behavior || "instant" === hh.behavior) return !0;
        if ("object" === typeof hh && "smooth" === hh.behavior) return !1;
        throw new TypeError("behavior member of ScrollOptions " + hh.behavior + " is not a valid value for enumeration ScrollBehavior.")
      }

      function Rh(hh, bh) {
        return "Y" === bh ? hh.clientHeight + kh < hh.scrollHeight : "X" === bh ? hh.clientWidth + kh < hh.scrollWidth : void 0
      }

      function nh(bh, Bh) {
        const xh = hh.getComputedStyle(bh, null)["overflow" + Bh];
        return "auto" === xh || "scroll" === xh
      }

      function oh(hh) {
        const bh = Rh(hh, "Y") && nh(hh, "Y"),
          Bh = Rh(hh, "X") && nh(hh, "X");
        return bh || Bh
      }

      function Wh(bh) {
        let Bh, xh, kh, Oh = (Vh() - bh.startTime) / 468;
        var vh;
        Oh = Oh > 1 ? 1 : Oh, vh = Oh, Bh = .5 * (1 - Math.cos(Math.PI * vh)), xh = bh.startX + (bh.x - bh.startX) * Bh, kh = bh.startY + (bh.y - bh.startY) * Bh, bh.method.call(bh.scrollable, xh, kh), xh === bh.x && kh === bh.y || hh.requestAnimationFrame(Wh.bind(hh, bh))
      }

      function Th(Bh, kh, Oh) {
        let Zh, Rh, nh, oh;
        const Th = Vh();
        Bh === bh.body ? (Zh = hh, Rh = hh.scrollX || hh.pageXOffset, nh = hh.scrollY || hh.pageYOffset, oh = xh.scroll) : (Zh = Bh, Rh = Bh.scrollLeft, nh = Bh.scrollTop, oh = vh), Wh({
          scrollable: Zh,
          method: oh,
          startTime: Th,
          startX: Rh,
          startY: nh,
          x: kh,
          y: Oh
        })
      }
      hh.scroll = hh.scrollTo = function() {
        void 0 !== arguments[0] && (!0 !== Zh(arguments[0]) ? Th.call(hh, bh.body, void 0 !== arguments[0].left ? ~~arguments[0].left : hh.scrollX || hh.pageXOffset, void 0 !== arguments[0].top ? ~~arguments[0].top : hh.scrollY || hh.pageYOffset) : xh.scroll.call(hh, void 0 !== arguments[0].left ? arguments[0].left : "object" !== typeof arguments[0] ? arguments[0] : hh.scrollX || hh.pageXOffset, void 0 !== arguments[0].top ? arguments[0].top : void 0 !== arguments[1] ? arguments[1] : hh.scrollY || hh.pageYOffset))
      }, hh.scrollBy = function() {
        void 0 !== arguments[0] && (Zh(arguments[0]) ? xh.scrollBy.call(hh, void 0 !== arguments[0].left ? arguments[0].left : "object" !== typeof arguments[0] ? arguments[0] : 0, void 0 !== arguments[0].top ? arguments[0].top : void 0 !== arguments[1] ? arguments[1] : 0) : Th.call(hh, bh.body, ~~arguments[0].left + (hh.scrollX || hh.pageXOffset), ~~arguments[0].top + (hh.scrollY || hh.pageYOffset)))
      }, Bh.prototype.scroll = Bh.prototype.scrollTo = function() {
        if (void 0 === arguments[0]) return;
        if (!0 === Zh(arguments[0])) {
          if ("number" === typeof arguments[0] && void 0 === arguments[1]) throw new SyntaxError("Value could not be converted");
          return void xh.elementScroll.call(this, void 0 !== arguments[0].left ? ~~arguments[0].left : "object" !== typeof arguments[0] ? ~~arguments[0] : this.scrollLeft, void 0 !== arguments[0].top ? ~~arguments[0].top : void 0 !== arguments[1] ? ~~arguments[1] : this.scrollTop)
        }
        const hh = arguments[0].left,
          bh = arguments[0].top;
        Th.call(this, this, "undefined" === typeof hh ? this.scrollLeft : ~~hh, "undefined" === typeof bh ? this.scrollTop : ~~bh)
      }, Bh.prototype.scrollBy = function() {
        void 0 !== arguments[0] && (!0 !== Zh(arguments[0]) ? this.scroll({
          left: ~~arguments[0].left + this.scrollLeft,
          top: ~~arguments[0].top + this.scrollTop,
          behavior: arguments[0].behavior
        }) : xh.elementScroll.call(this, void 0 !== arguments[0].left ? ~~arguments[0].left + this.scrollLeft : ~~arguments[0] + this.scrollLeft, void 0 !== arguments[0].top ? ~~arguments[0].top + this.scrollTop : ~~arguments[1] + this.scrollTop))
      }, Bh.prototype.scrollIntoView = function() {
        if (!0 === Zh(arguments[0])) return void xh.scrollIntoView.call(this, void 0 === arguments[0] || arguments[0]);
        const Bh = function(hh) {
            for (; hh !== bh.body && !1 === oh(hh);) hh = hh.parentNode || hh.host;
            return hh
          }(this),
          Vh = Bh.getBoundingClientRect(),
          kh = this.getBoundingClientRect();
        Bh !== bh.body ? (Th.call(this, Bh, Bh.scrollLeft + kh.left - Vh.left, Bh.scrollTop + kh.top - Vh.top), "fixed" !== hh.getComputedStyle(Bh).position && hh.scrollBy({
          left: Vh.left,
          top: Vh.top,
          behavior: "smooth"
        })) : hh.scrollBy({
          left: kh.left,
          top: kh.top,
          behavior: "smooth"
        })
      }
    }
    dv.addCustomEvent = (hh, bh) => {
      if (!Lv) throw new Error("please add custom event after start recording");
      iv({
        type: dO.Custom,
        data: {
          tag: hh,
          payload: bh
        }
      })
    }, dv.freezePage = () => {
      GO.forEach((hh => hh.freeze()))
    }, dv.takeFullSnapshot = hh => {
      if (!Lv) throw new Error("please take full snapshot after start recording");
      Yv(hh)
    }, dv.mirror = pv;
    class Jv {
      constructor() {
        let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
          bh = arguments.length > 1 ? arguments[1] : void 0;
        kh(this, "timeOffset", 0), kh(this, "speed"), kh(this, "actions"), kh(this, "raf", null), kh(this, "lastTimestamp"), this.actions = hh, this.speed = bh.speed
      }
      addAction(hh) {
        const bh = !0 === this.raf;
        if (!this.actions.length || this.actions[this.actions.length - 1].delay <= hh.delay) this.actions.push(hh);
        else {
          const bh = this.findActionIndex(hh);
          this.actions.splice(bh, 0, hh)
        }
        bh && (this.raf = requestAnimationFrame(this.rafCheck.bind(this)))
      }
      start() {
        this.timeOffset = 0, this.lastTimestamp = performance.now(), this.raf = requestAnimationFrame(this.rafCheck.bind(this))
      }
      updateLiveTime() {
        !0 === this.raf && this.rafCheck()
      }
      rafCheck() {
        const hh = performance.now();
        for (this.timeOffset += (hh - this.lastTimestamp) * this.speed, this.lastTimestamp = hh; this.actions.length;) {
          const hh = this.actions[0];
          if (!(this.timeOffset >= hh.delay)) break;
          this.actions.shift(), hh.doAction()
        }
        this.actions.length > 0 ? this.raf = requestAnimationFrame(this.rafCheck.bind(this)) : this.raf = !0
      }
      clear() {
        this.raf && (!0 !== this.raf && cancelAnimationFrame(this.raf), this.raf = null), this.actions.length = 0
      }
      setSpeed(hh) {
        this.speed = hh
      }
      isActive() {
        return null !== this.raf
      }
      findActionIndex(hh) {
        let bh = 0,
          Bh = this.actions.length - 1;
        for (; bh <= Bh;) {
          const xh = Math.floor((bh + Bh) / 2);
          if (this.actions[xh].delay < hh.delay) bh = xh + 1;
          else {
            if (!(this.actions[xh].delay > hh.delay)) return xh + 1;
            Bh = xh - 1
          }
        }
        return bh
      }
    }

    function Sv(hh, bh) {
      if (hh.type === dO.IncrementalSnapshot && hh.data.source === IO.MouseMove && hh.data.positions && hh.data.positions.length) {
        const Bh = hh.data.positions[0].timeOffset,
          xh = hh.timestamp + Bh;
        return hh.delay = xh - bh, xh - bh
      }
      return hh.delay = hh.timestamp - bh, hh.delay
    }

    function av(hh, bh) {
      var Bh = "function" == typeof Symbol && hh[Symbol.iterator];
      if (!Bh) return hh;
      var xh, Vh, kh = Bh.call(hh),
        Oh = [];
      try {
        for (;
          (void 0 === bh || bh-- > 0) && !(xh = kh.next()).done;) Oh.push(xh.value)
      } catch (vh) {
        Vh = {
          error: vh
        }
      } finally {
        try {
          xh && !xh.done && (Bh = kh.return) && Bh.call(kh)
        } finally {
          if (Vh) throw Vh.error
        }
      }
      return Oh
    }
    var Nv, gv;
    (gv = Nv || (Nv = {}))[gv.NotStarted = 0] = "NotStarted", gv[gv.Running = 1] = "Running", gv[gv.Stopped = 2] = "Stopped";
    var Fv = {
      type: "xstate.init"
    };

    function sv(hh) {
      return void 0 === hh ? [] : [].concat(hh)
    }

    function qv(hh) {
      return {
        type: "xstate.assign",
        assignment: hh
      }
    }

    function zv(hh, bh) {
      return "string" == typeof(hh = "string" == typeof hh && bh && bh[hh] ? bh[hh] : hh) ? {
        type: hh
      } : "function" == typeof hh ? {
        type: hh.name,
        exec: hh
      } : hh
    }

    function cv(hh) {
      return function(bh) {
        return hh === bh
      }
    }

    function Dv(hh) {
      return "string" == typeof hh ? {
        type: hh
      } : hh
    }

    function jv(hh, bh) {
      return {
        value: hh,
        context: bh,
        actions: [],
        changed: !1,
        matches: cv(hh)
      }
    }

    function ev(hh, bh, Bh) {
      var xh = bh,
        Vh = !1;
      return [hh.filter((function(hh) {
        if ("xstate.assign" === hh.type) {
          Vh = !0;
          var bh = Object.assign({}, xh);
          return "function" == typeof hh.assignment ? bh = hh.assignment(xh, Bh) : Object.keys(hh.assignment).forEach((function(Vh) {
            bh[Vh] = "function" == typeof hh.assignment[Vh] ? hh.assignment[Vh](xh, Bh) : hh.assignment[Vh]
          })), xh = bh, !1
        }
        return !0
      })), xh, Vh]
    }

    function Gv(hh, bh) {
      void 0 === bh && (bh = {});
      var Bh = av(ev(sv(hh.states[hh.initial].entry).map((function(hh) {
          return zv(hh, bh.actions)
        })), hh.context, Fv), 2),
        xh = Bh[0],
        Vh = Bh[1],
        kh = {
          config: hh,
          _options: bh,
          initialState: {
            value: hh.initial,
            actions: xh,
            context: Vh,
            matches: cv(hh.initial)
          },
          transition: function(bh, Bh) {
            var xh, Vh, Oh = "string" == typeof bh ? {
                value: bh,
                context: hh.context
              } : bh,
              vh = Oh.value,
              Zh = Oh.context,
              Rh = Dv(Bh),
              nh = hh.states[vh];
            if (nh.on) {
              var oh = sv(nh.on[Rh.type]);
              try {
                for (var Wh = function(hh) {
                    var bh = "function" == typeof Symbol && Symbol.iterator,
                      Bh = bh && hh[bh],
                      xh = 0;
                    if (Bh) return Bh.call(hh);
                    if (hh && "number" == typeof hh.length) return {
                      next: function() {
                        return hh && xh >= hh.length && (hh = void 0), {
                          value: hh && hh[xh++],
                          done: !hh
                        }
                      }
                    };
                    throw new TypeError(bh ? "Object is not iterable." : "Symbol.iterator is not defined.")
                  }(oh), Th = Wh.next(); !Th.done; Th = Wh.next()) {
                  var Hh = Th.value;
                  if (void 0 === Hh) return jv(vh, Zh);
                  var th = "string" == typeof Hh ? {
                      target: Hh
                    } : Hh,
                    fh = th.target,
                    Xh = th.actions,
                    Kh = void 0 === Xh ? [] : Xh,
                    mh = th.cond,
                    wh = void 0 === mh ? function() {
                      return !0
                    } : mh,
                    lh = void 0 === fh,
                    Ch = null != fh ? fh : vh,
                    ih = hh.states[Ch];
                  if (wh(Zh, Rh)) {
                    var Yh = av(ev((lh ? sv(Kh) : [].concat(nh.exit, Kh, ih.entry).filter((function(hh) {
                        return hh
                      }))).map((function(hh) {
                        return zv(hh, kh._options.actions)
                      })), Zh, Rh), 3),
                      Qh = Yh[0],
                      Lh = Yh[1],
                      ph = Yh[2],
                      dh = null != fh ? fh : vh;
                    return {
                      value: dh,
                      context: Lh,
                      actions: Qh,
                      changed: fh !== vh || Qh.length > 0 || ph,
                      matches: cv(dh)
                    }
                  }
                }
              } catch (gv) {
                xh = {
                  error: gv
                }
              } finally {
                try {
                  Th && !Th.done && (Vh = Wh.return) && Vh.call(Wh)
                } finally {
                  if (xh) throw xh.error
                }
              }
            }
            return jv(vh, Zh)
          }
        };
      return kh
    }
    var yv = function(hh, bh) {
      return hh.actions.forEach((function(Bh) {
        var xh = Bh.exec;
        return xh && xh(hh.context, bh)
      }))
    };

    function Pv(hh) {
      var bh = hh.initialState,
        Bh = Nv.NotStarted,
        xh = new Set,
        Vh = {
          _machine: hh,
          send: function(Vh) {
            Bh === Nv.Running && (bh = hh.transition(bh, Vh), yv(bh, Dv(Vh)), xh.forEach((function(hh) {
              return hh(bh)
            })))
          },
          subscribe: function(hh) {
            return xh.add(hh), hh(bh), {
              unsubscribe: function() {
                return xh.delete(hh)
              }
            }
          },
          start: function(xh) {
            if (xh) {
              var kh = "object" == typeof xh ? xh : {
                context: hh.config.context,
                value: xh
              };
              bh = {
                value: kh.value,
                actions: [],
                context: kh.context,
                matches: cv(kh.value)
              }
            }
            return Bh = Nv.Running, yv(bh, Fv), Vh
          },
          stop: function() {
            return Bh = Nv.Stopped, xh.clear(), Vh
          },
          get state() {
            return bh
          },
          get status() {
            return Bh
          }
        };
      return Vh
    }

    function rv(hh, bh) {
      let {
        getCastFn: Bh,
        applyEventsSynchronously: xh,
        emitter: Vh
      } = bh;
      return Pv(Gv({
        id: "player",
        context: hh,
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
          castEvent: qv({
            lastPlayedEvent: (hh, bh) => "CAST_EVENT" === bh.type ? bh.payload.event : hh.lastPlayedEvent
          }),
          recordTimeOffset: qv(((hh, bh) => {
            let Bh = hh.timeOffset;
            return "payload" in bh && "timeOffset" in bh.payload && (Bh = bh.payload.timeOffset), {
              ...hh,
              timeOffset: Bh,
              baselineTime: hh.events[0].timestamp + Bh
            }
          })),
          play(hh) {
            var bh;
            const {
              timer: kh,
              events: Oh,
              baselineTime: vh,
              lastPlayedEvent: Zh
            } = hh;
            kh.clear();
            for (const Bh of Oh) Sv(Bh, vh);
            const Rh = function(hh, bh) {
              for (let Bh = hh.length - 1; Bh >= 0; Bh--) {
                const xh = hh[Bh];
                if (xh.type === dO.Meta && xh.timestamp <= bh) return hh.slice(Bh)
              }
              return hh
            }(Oh, vh);
            let nh = null == Zh ? void 0 : Zh.timestamp;
            (null == Zh ? void 0 : Zh.type) === dO.IncrementalSnapshot && Zh.data.source === IO.MouseMove && (nh = Zh.timestamp + (null == (bh = Zh.data.positions[0]) ? void 0 : bh.timeOffset)), vh < (nh || 0) && Vh.emit(gO.PlayBack);
            const oh = new Array;
            for (const xh of Rh)
              if (!(nh && nh < vh && (xh.timestamp <= nh || xh === Zh)))
                if (xh.timestamp < vh) oh.push(xh);
                else {
                  const hh = Bh(xh, !1);
                  kh.addAction({
                    doAction: () => {
                      hh()
                    },
                    delay: xh.delay
                  })
                } xh(oh), Vh.emit(gO.Flush), kh.start()
          },
          pause(hh) {
            hh.timer.clear()
          },
          resetLastPlayedEvent: qv((hh => ({
            ...hh,
            lastPlayedEvent: null
          }))),
          startLive: qv({
            baselineTime: (hh, bh) => (hh.timer.start(), "TO_LIVE" === bh.type && bh.payload.baselineTime ? bh.payload.baselineTime : Date.now())
          }),
          addEvent: qv(((hh, bh) => {
            const {
              baselineTime: xh,
              timer: Vh,
              events: kh
            } = hh;
            if ("ADD_EVENT" === bh.type) {
              const {
                event: hh
              } = bh.payload;
              Sv(hh, xh);
              let Oh = kh.length - 1;
              if (!kh[Oh] || kh[Oh].timestamp <= hh.timestamp) kh.push(hh);
              else {
                let bh = -1,
                  Bh = 0;
                for (; Bh <= Oh;) {
                  const bh = Math.floor((Bh + Oh) / 2);
                  kh[bh].timestamp <= hh.timestamp ? Bh = bh + 1 : Oh = bh - 1
                } - 1 === bh && (bh = Bh), kh.splice(bh, 0, hh)
              }
              const vh = hh.timestamp < xh,
                Zh = Bh(hh, vh);
              vh ? Zh() : Vh.isActive() && Vh.addAction({
                doAction: () => {
                  Zh()
                },
                delay: hh.delay
              })
            }
            return {
              ...hh,
              events: kh
            }
          }))
        }
      }))
    }
    const Uv = new Map;

    function Av(hh, bh) {
      let Bh = Uv.get(hh);
      return Bh || (Bh = new Map, Uv.set(hh, Bh)), Bh.has(bh) || Bh.set(bh, []), Bh.get(bh)
    }

    function Mv(hh, bh, Bh) {
      return async xh => {
        if (xh && "object" === typeof xh && "rr_type" in xh) {
          if (Bh && (Bh.isUnchanged = !1), "ImageBitmap" === xh.rr_type && "args" in xh) {
            const Vh = await Mv(hh, bh, Bh)(xh.args);
            return await createImageBitmap.apply(null, Vh)
          }
          if ("index" in xh) {
            if (Bh || null === bh) return xh;
            const {
              rr_type: hh,
              index: Vh
            } = xh;
            return Av(bh, hh)[Vh]
          }
          if ("args" in xh) {
            const {
              rr_type: Vh,
              args: kh
            } = xh;
            return new(0, window[Vh])(...await Promise.all(kh.map(Mv(hh, bh, Bh))))
          }
          if ("base64" in xh) return function(hh) {
            var bh, Bh, xh, Vh, kh, Oh = .75 * hh.length,
              vh = hh.length,
              Zh = 0;
            "=" === hh[hh.length - 1] && (Oh--, "=" === hh[hh.length - 2] && Oh--);
            var Rh = new ArrayBuffer(Oh),
              nh = new Uint8Array(Rh);
            for (bh = 0; bh < vh; bh += 4) Bh = Zv[hh.charCodeAt(bh)], xh = Zv[hh.charCodeAt(bh + 1)], Vh = Zv[hh.charCodeAt(bh + 2)], kh = Zv[hh.charCodeAt(bh + 3)], nh[Zh++] = Bh << 2 | xh >> 4, nh[Zh++] = (15 & xh) << 4 | Vh >> 2, nh[Zh++] = (3 & Vh) << 6 | 63 & kh;
            return Rh
          }(xh.base64);
          if ("src" in xh) {
            const bh = hh.get(xh.src);
            if (bh) return bh;
            {
              const bh = new Image;
              return bh.src = xh.src, hh.set(xh.src, bh), bh
            }
          }
          if ("data" in xh && "Blob" === xh.rr_type) {
            const Vh = await Promise.all(xh.data.map(Mv(hh, bh, Bh)));
            return new Blob(Vh, {
              type: xh.type
            })
          }
        } else if (Array.isArray(xh)) {
          return await Promise.all(xh.map(Mv(hh, bh, Bh)))
        }
        return xh
      }
    }
    const Ev = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject"];
    async function uv(hh) {
      let {
        mutation: bh,
        target: Bh,
        type: xh,
        imageMap: Vh,
        errorHandler: kh
      } = hh;
      try {
        const hh = function(hh, bh) {
          try {
            return bh === aO.WebGL ? hh.getContext("webgl") || hh.getContext("experimental-webgl") : hh.getContext("webgl2")
          } catch (Bh) {
            return null
          }
        }(Bh, xh);
        if (!hh) return;
        if (bh.setter) return void(hh[bh.property] = bh.args[0]);
        const kh = hh[bh.property],
          Oh = await Promise.all(bh.args.map(Mv(Vh, hh)));
        ! function(hh, bh) {
          if (!(null == bh ? void 0 : bh.constructor)) return;
          const {
            name: Bh
          } = bh.constructor;
          if (!Ev.includes(Bh)) return;
          const xh = Av(hh, Bh);
          xh.includes(bh) || xh.push(bh)
        }(hh, kh.apply(hh, Oh))
      } catch (Oh) {
        kh(bh, Oh)
      }
    }
    async function hZ(hh) {
      let {
        event: bh,
        mutation: Bh,
        target: xh,
        imageMap: Vh,
        canvasEventMap: kh,
        errorHandler: Oh
      } = hh;
      try {
        const hh = kh.get(bh) || Bh,
          vh = "commands" in hh ? hh.commands : [hh];
        if ([aO.WebGL, aO.WebGL2].includes(Bh.type)) {
          for (let hh = 0; hh < vh.length; hh++) {
            const bh = vh[hh];
            await uv({
              mutation: bh,
              type: Bh.type,
              target: xh,
              imageMap: Vh,
              errorHandler: Oh
            })
          }
          return
        }
        await async function(hh) {
          let {
            event: bh,
            mutations: Bh,
            target: xh,
            imageMap: Vh,
            errorHandler: kh
          } = hh;
          const Oh = xh.getContext("2d");
          if (!Oh) return void kh(Bh[0], new Error("Canvas context is null"));
          const vh = Bh.map((async hh => Promise.all(hh.args.map(Mv(Vh, Oh)))));
          (await Promise.all(vh)).forEach(((hh, xh) => {
            const vh = Bh[xh];
            try {
              if (vh.setter) return void(Oh[vh.property] = vh.args[0]);
              const Bh = Oh[vh.property];
              "drawImage" === vh.property && "string" === typeof vh.args[0] ? (Vh.get(bh), Bh.apply(Oh, vh.args)) : Bh.apply(Oh, hh)
            } catch (Zh) {
              kh(vh, Zh)
            }
          }))
        }({
          event: bh,
          mutations: vh,
          target: xh,
          imageMap: Vh,
          errorHandler: Oh
        })
      } catch (vh) {
        Oh(Bh, vh)
      }
    }
    class bZ {
      constructor(hh) {
        kh(this, "mediaMap", new Map), kh(this, "warn"), kh(this, "service"), kh(this, "speedService"), kh(this, "emitter"), kh(this, "getCurrentTime"), kh(this, "metadataCallbackMap", new Map), this.warn = hh.warn, this.service = hh.service, this.speedService = hh.speedService, this.emitter = hh.emitter, this.getCurrentTime = hh.getCurrentTime, this.emitter.on(gO.Start, this.start.bind(this)), this.emitter.on(gO.SkipStart, this.start.bind(this)), this.emitter.on(gO.Pause, this.pause.bind(this)), this.emitter.on(gO.Finish, this.pause.bind(this)), this.speedService.subscribe((() => {
          this.syncAllMediaElements()
        }))
      }
      syncAllMediaElements() {
        let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          pause: !1
        };
        this.mediaMap.forEach(((bh, Bh) => {
          this.syncTargetWithState(Bh), hh.pause && Bh.pause()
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
      seekTo(hh) {
        let {
          time: bh,
          target: Bh,
          mediaState: xh
        } = hh;
        if (xh.isPlaying) {
          const hh = (bh - xh.lastInteractionTimeOffset) / 1e3 * xh.playbackRate,
            Vh = "duration" in Bh && Bh.duration;
          if (Number.isNaN(Vh)) return void this.waitForMetadata(Bh);
          let kh = xh.currentTimeAtLastInteraction + hh;
          Bh.loop && !1 !== Vh && (kh %= Vh), Bh.currentTime = kh
        } else Bh.pause(), Bh.currentTime = xh.currentTimeAtLastInteraction
      }
      waitForMetadata(hh) {
        if (this.metadataCallbackMap.has(hh)) return;
        if (!("addEventListener" in hh)) return;
        const bh = () => {
          this.metadataCallbackMap.delete(hh);
          const bh = this.mediaMap.get(hh);
          bh && this.seekTo({
            time: this.getCurrentTime(),
            target: hh,
            mediaState: bh
          })
        };
        this.metadataCallbackMap.set(hh, bh), hh.addEventListener("loadedmetadata", bh, {
          once: !0
        })
      }
      getMediaStateFromMutation(hh) {
        let {
          target: bh,
          timeOffset: Bh,
          mutation: xh
        } = hh;
        const Vh = this.mediaMap.get(bh),
          {
            type: kh,
            playbackRate: Oh,
            currentTime: vh,
            muted: Zh,
            volume: Rh,
            loop: nh
          } = xh;
        return {
          isPlaying: kh === NO.Play || kh !== NO.Pause && ((null == Vh ? void 0 : Vh.isPlaying) || null !== bh.getAttribute("autoplay")),
          currentTimeAtLastInteraction: vh ?? (null == Vh ? void 0 : Vh.currentTimeAtLastInteraction) ?? 0,
          lastInteractionTimeOffset: Bh,
          playbackRate: Oh ?? (null == Vh ? void 0 : Vh.playbackRate) ?? 1,
          volume: Rh ?? (null == Vh ? void 0 : Vh.volume) ?? 1,
          muted: Zh ?? (null == Vh ? void 0 : Vh.muted) ?? null === bh.getAttribute("muted"),
          loop: nh ?? (null == Vh ? void 0 : Vh.loop) ?? null === bh.getAttribute("loop")
        }
      }
      syncTargetWithState(hh) {
        const bh = this.mediaMap.get(hh);
        if (!bh) return;
        const {
          muted: Bh,
          loop: xh,
          volume: Vh,
          isPlaying: kh
        } = bh, Oh = this.service.state.matches("paused"), vh = bh.playbackRate * this.speedService.state.context.timer.speed;
        try {
          this.seekTo({
            time: this.getCurrentTime(),
            target: hh,
            mediaState: bh
          }), hh.volume !== Vh && (hh.volume = Vh), hh.muted = Bh, hh.loop = xh, hh.playbackRate !== vh && (hh.playbackRate = vh), kh && !Oh ? hh.play() : hh.pause()
        } catch (Zh) {
          this.warn(`Failed to replay media interactions: ${Zh.message||Zh}`)
        }
      }
      addMediaElements(hh, bh, Bh) {
        if (!["AUDIO", "VIDEO"].includes(hh.nodeName)) return;
        const xh = hh,
          Vh = Bh.getMeta(xh);
        if (!Vh || !("attributes" in Vh)) return;
        const kh = this.service.state.matches("paused"),
          Oh = Vh.attributes;
        let vh = !1;
        vh = Oh.rr_mediaState ? "played" === Oh.rr_mediaState : null !== xh.getAttribute("autoplay"), vh && kh && xh.pause();
        let Zh = 1;
        "number" === typeof Oh.rr_mediaPlaybackRate && (Zh = Oh.rr_mediaPlaybackRate);
        let Rh = !1;
        Rh = "boolean" === typeof Oh.rr_mediaMuted ? Oh.rr_mediaMuted : null !== xh.getAttribute("muted");
        let nh = !1;
        nh = "boolean" === typeof Oh.rr_mediaLoop ? Oh.rr_mediaLoop : null !== xh.getAttribute("loop");
        let oh = 1;
        "number" === typeof Oh.rr_mediaVolume && (oh = Oh.rr_mediaVolume);
        let Wh = 0;
        "number" === typeof Oh.rr_mediaCurrentTime && (Wh = Oh.rr_mediaCurrentTime), this.mediaMap.set(xh, {
          isPlaying: vh,
          currentTimeAtLastInteraction: Wh,
          lastInteractionTimeOffset: bh,
          playbackRate: Zh,
          volume: oh,
          muted: Rh,
          loop: nh
        }), this.syncTargetWithState(xh)
      }
      mediaMutation(hh) {
        let {
          target: bh,
          timeOffset: Bh,
          mutation: xh
        } = hh;
        this.mediaMap.set(bh, this.getMediaStateFromMutation({
          target: bh,
          timeOffset: Bh,
          mutation: xh
        })), this.syncTargetWithState(bh)
      }
      isSupportedMediaElement(hh) {
        return ["AUDIO", "VIDEO"].includes(hh.nodeName)
      }
      reset() {
        this.mediaMap.clear()
      }
    }

    function BZ(hh, bh) {
      if ("DIALOG" !== hh.nodeName || hh instanceof hk) return;
      const Bh = hh,
        xh = Bh.open,
        Vh = xh && Bh.matches("dialog:modal"),
        kh = Bh.getAttribute("rr_open_mode"),
        Oh = "string" === typeof(null == bh ? void 0 : bh.attributes.open) || "string" === typeof Bh.getAttribute("open"),
        vh = "modal" === kh;
      xh && !(Vh && "non-modal" === kh || !Vh && vh) || (Bh.isConnected ? (xh && Bh.close(), Oh && (vh ? Bh.showModal() : Bh.show())) : console.warn("dialog is not attached to the dom", Bh))
    }

    function xZ(hh, bh) {
      if ("DIALOG" !== hh.nodeName || hh instanceof hk) return;
      const Bh = hh;
      Bh.isConnected ? null === bh.attributes.open && (Bh.removeAttribute("open"), Bh.removeAttribute("rr_open_mode")) : console.warn("dialog is not attached to the dom", Bh)
    }
    const VZ = function(hh) {
        return {
          all: hh = hh || new Map,
          on: function(bh, Bh) {
            var xh = hh.get(bh);
            xh ? xh.push(Bh) : hh.set(bh, [Bh])
          },
          off: function(bh, Bh) {
            var xh = hh.get(bh);
            xh && (Bh ? xh.splice(xh.indexOf(Bh) >>> 0, 1) : hh.set(bh, []))
          },
          emit: function(bh, Bh) {
            var xh = hh.get(bh);
            xh && xh.slice().map((function(hh) {
              hh(Bh)
            })), (xh = hh.get("*")) && xh.slice().map((function(hh) {
              hh(bh, Bh)
            }))
          }
        }
      },
      kZ = "[replayer]",
      OZ = {
        duration: 500,
        lineCap: "round",
        lineWidth: 3,
        strokeStyle: "red"
      };

    function vZ(hh) {
      return hh.type == dO.IncrementalSnapshot && (hh.data.source == IO.TouchMove || hh.data.source == IO.MouseInteraction && hh.data.type == JO.TouchStart)
    }
    class ZZ {
      constructor(hh, bh) {
        var Bh = this;
        if (kh(this, "wrapper"), kh(this, "iframe"), kh(this, "UNSAFE_replayCanvas", !1), kh(this, "service"), kh(this, "speedService"), kh(this, "config"), kh(this, "usingVirtualDom", !1), kh(this, "virtualDom", new ik), kh(this, "mouse"), kh(this, "mouseTail", null), kh(this, "tailPositions", []), kh(this, "emitter", VZ()), kh(this, "nextUserInteractionEvent"), kh(this, "legacy_missingNodeRetryMap", {}), kh(this, "cache", MB()), kh(this, "imageMap", new Map), kh(this, "canvasEventMap", new Map), kh(this, "mirror", Lh()), kh(this, "styleMirror", new iO), kh(this, "mediaManager"), kh(this, "firstFullSnapshot", null), kh(this, "newDocumentQueue", []), kh(this, "mousePos", null), kh(this, "touchActive", null), kh(this, "lastMouseDownEvent", null), kh(this, "lastHoveredRootNode"), kh(this, "lastSelectionData", null), kh(this, "constructedStyleMutations", []), kh(this, "adoptedStyleSheets", []), kh(this, "handleResize", (hh => {
            this.iframe.style.display = "inherit";
            for (const bh of [this.mouseTail, this.iframe]) bh && (bh.setAttribute("width", String(hh.width)), bh.setAttribute("height", String(hh.height)))
          })), kh(this, "applyEventsSynchronously", (hh => {
            for (const bh of hh) {
              switch (bh.type) {
                case dO.DomContentLoaded:
                case dO.Load:
                  continue;
                case dO.FullSnapshot:
                case dO.Meta:
                case dO.Plugin:
                case dO.IncrementalSnapshot:
              }
              this.getCastFn(bh, !0)()
            }
          })), kh(this, "getCastFn", (function(hh) {
            let bh, xh = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            switch (hh.type) {
              case dO.DomContentLoaded:
              case dO.Load:
                break;
              case dO.Custom:
                bh = () => {
                  Bh.emitter.emit(gO.CustomEvent, hh)
                };
                break;
              case dO.Meta:
                bh = () => Bh.emitter.emit(gO.Resize, {
                  width: hh.data.width,
                  height: hh.data.height
                });
                break;
              case dO.FullSnapshot:
                bh = () => {
                  var bh;
                  if (Bh.firstFullSnapshot) {
                    if (Bh.firstFullSnapshot === hh) return void(Bh.firstFullSnapshot = !0)
                  } else Bh.firstFullSnapshot = !0;
                  Bh.mediaManager.reset(), Bh.styleMirror.reset(), Bh.rebuildFullSnapshot(hh, xh), null == (bh = Bh.iframe.contentWindow) || bh.scrollTo(hh.data.initialOffset)
                };
                break;
              case dO.IncrementalSnapshot:
                bh = () => {
                  if (Bh.applyIncremental(hh, xh), !xh && (hh === Bh.nextUserInteractionEvent && (Bh.nextUserInteractionEvent = null, Bh.backToNormal()), Bh.config.skipInactive && !Bh.nextUserInteractionEvent)) {
                    for (const bh of Bh.service.state.context.events)
                      if (!(bh.timestamp <= hh.timestamp) && Bh.isUserInteraction(bh)) {
                        bh.delay - hh.delay > Bh.config.inactivePeriodThreshold * Bh.speedService.state.context.timer.speed && (Bh.nextUserInteractionEvent = bh);
                        break
                      } if (Bh.nextUserInteractionEvent) {
                      const bh = Bh.nextUserInteractionEvent.delay - hh.delay,
                        xh = {
                          speed: Math.min(Math.round(bh / 5e3), Bh.config.maxSpeed)
                        };
                      Bh.speedService.send({
                        type: "FAST_FORWARD",
                        payload: xh
                      }), Bh.emitter.emit(gO.SkipStart, xh)
                    }
                  }
                }
            }
            return () => {
              bh && bh();
              for (const bh of Bh.config.plugins || []) bh.handler && bh.handler(hh, xh, {
                replayer: Bh
              });
              Bh.service.send({
                type: "CAST_EVENT",
                payload: {
                  event: hh
                }
              });
              const Vh = Bh.service.state.context.events.length - 1;
              if (!Bh.config.liveMode && hh === Bh.service.state.context.events[Vh]) {
                const bh = () => {
                  Vh < Bh.service.state.context.events.length - 1 || (Bh.backToNormal(), Bh.service.send("END"), Bh.emitter.emit(gO.Finish))
                };
                let xh = 50;
                hh.type === dO.IncrementalSnapshot && hh.data.source === IO.MouseMove && hh.data.positions.length && (xh += Math.max(0, -hh.data.positions[0].timeOffset)), setTimeout(bh, xh)
              }
              Bh.emitter.emit(gO.EventCast, hh)
            }
          })), !(null == bh ? void 0 : bh.liveMode) && hh.length < 2) throw new Error("Replayer need at least 2 events.");
        const xh = {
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
          mouseTail: OZ,
          useVirtualDom: !0,
          logger: console
        };
        this.config = Object.assign({}, xh, bh), this.handleResize = this.handleResize.bind(this), this.getCastFn = this.getCastFn.bind(this), this.applyEventsSynchronously = this.applyEventsSynchronously.bind(this), this.emitter.on(gO.Resize, this.handleResize), this.setupDom();
        for (const kh of this.config.plugins || []) kh.getMirror && kh.getMirror({
          nodeMirror: this.mirror
        });
        this.emitter.on(gO.Flush, (() => {
          if (this.usingVirtualDom) {
            const Bh = {
              mirror: this.mirror,
              applyCanvas: (hh, bh, Bh) => {
                hZ({
                  event: hh,
                  mutation: bh,
                  target: Bh,
                  imageMap: this.imageMap,
                  canvasEventMap: this.canvasEventMap,
                  errorHandler: this.warnCanvasMutationFailed.bind(this)
                })
              },
              applyInput: this.applyInput.bind(this),
              applyScroll: this.applyScroll.bind(this),
              applyStyleSheetMutation: (hh, bh) => {
                hh.source === IO.StyleSheetRule ? this.applyStyleSheetRule(hh, bh) : hh.source === IO.StyleDeclaration && this.applyStyleDeclaration(hh, bh)
              },
              afterAppend: (hh, bh) => {
                for (const Bh of this.config.plugins || []) Bh.onBuild && Bh.onBuild(hh, {
                  id: bh,
                  replayer: this
                })
              }
            };
            if (this.iframe.contentDocument) try {
              Kk(this.iframe.contentDocument, this.virtualDom, Bh, this.virtualDom.mirror)
            } catch (hh) {
              this.warn(hh)
            }
            if (this.virtualDom.destroyTree(), this.usingVirtualDom = !1, Object.keys(this.legacy_missingNodeRetryMap).length)
              for (const hh in this.legacy_missingNodeRetryMap) try {
                const bh = this.legacy_missingNodeRetryMap[hh],
                  xh = wk(bh.node, this.mirror, this.virtualDom.mirror);
                Kk(xh, bh.node, Bh, this.virtualDom.mirror), bh.node = xh
              } catch (bh) {
                this.warn(bh)
              }
            this.constructedStyleMutations.forEach((hh => {
              this.applyStyleSheetMutation(hh)
            })), this.constructedStyleMutations = [], this.adoptedStyleSheets.forEach((hh => {
              this.applyAdoptedStyleSheet(hh)
            })), this.adoptedStyleSheets = []
          }
          if (this.mousePos && (this.moveAndHover(this.mousePos.x, this.mousePos.y, this.mousePos.id, !0, this.mousePos.debugData), this.mousePos = null), !0 === this.touchActive ? this.mouse.classList.add("touch-active") : !1 === this.touchActive && this.mouse.classList.remove("touch-active"), this.touchActive = null, this.lastMouseDownEvent) {
            const [hh, bh] = this.lastMouseDownEvent;
            hh.dispatchEvent(bh)
          }
          this.lastMouseDownEvent = null, this.lastSelectionData && (this.applySelection(this.lastSelectionData), this.lastSelectionData = null)
        })), this.emitter.on(gO.PlayBack, (() => {
          this.firstFullSnapshot = null, this.mirror.reset(), this.styleMirror.reset(), this.mediaManager.reset()
        }));
        const Vh = new Jv([], {
          speed: this.config.speed
        });
        this.service = rv({
          events: hh.map((hh => bh && bh.unpackFn ? bh.unpackFn(hh) : hh)).sort(((hh, bh) => hh.timestamp - bh.timestamp)),
          timer: Vh,
          timeOffset: 0,
          baselineTime: 0,
          lastPlayedEvent: null
        }, {
          getCastFn: this.getCastFn,
          applyEventsSynchronously: this.applyEventsSynchronously,
          emitter: this.emitter
        }), this.service.start(), this.service.subscribe((hh => {
          this.emitter.emit(gO.StateChange, {
            player: hh
          })
        })), this.speedService = Pv(Gv({
          id: "speed",
          context: {
            normalSpeed: -1,
            timer: Vh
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
            setSpeed: (hh, bh) => {
              "payload" in bh && hh.timer.setSpeed(bh.payload.speed)
            },
            recordSpeed: qv({
              normalSpeed: hh => hh.timer.speed
            }),
            restoreSpeed: hh => {
              hh.timer.setSpeed(hh.normalSpeed)
            }
          }
        })), this.speedService.start(), this.speedService.subscribe((hh => {
          this.emitter.emit(gO.StateChange, {
            speed: hh
          })
        })), this.mediaManager = new bZ({
          warn: this.warn.bind(this),
          service: this.service,
          speedService: this.speedService,
          emitter: this.emitter,
          getCurrentTime: this.getCurrentTime.bind(this)
        });
        const Oh = this.service.state.context.events.find((hh => hh.type === dO.Meta)),
          vh = this.service.state.context.events.find((hh => hh.type === dO.FullSnapshot));
        if (Oh) {
          const {
            width: hh,
            height: bh
          } = Oh.data;
          setTimeout((() => {
            this.emitter.emit(gO.Resize, {
              width: hh,
              height: bh
            })
          }), 0)
        }
        vh && setTimeout((() => {
          var hh;
          this.firstFullSnapshot || (this.firstFullSnapshot = vh, this.rebuildFullSnapshot(vh), null == (hh = this.iframe.contentWindow) || hh.scrollTo(vh.data.initialOffset))
        }), 1), this.service.state.context.events.find(vZ) && this.mouse.classList.add("touch-device")
      }
      get timer() {
        return this.service.state.context.timer
      }
      on(hh, bh) {
        return this.emitter.on(hh, bh), this
      }
      off(hh, bh) {
        return this.emitter.off(hh, bh), this
      }
      setConfig(hh) {
        Object.keys(hh).forEach((bh => {
          hh[bh], this.config[bh] = hh[bh]
        })), this.config.skipInactive || this.backToNormal(), "undefined" !== typeof hh.speed && this.speedService.send({
          type: "SET_SPEED",
          payload: {
            speed: hh.speed
          }
        }), "undefined" !== typeof hh.mouseTail && (!1 === hh.mouseTail ? this.mouseTail && (this.mouseTail.style.display = "none") : (this.mouseTail || (this.mouseTail = document.createElement("canvas"), this.mouseTail.width = Number.parseFloat(this.iframe.width), this.mouseTail.height = Number.parseFloat(this.iframe.height), this.mouseTail.classList.add("replayer-mouse-tail"), this.wrapper.insertBefore(this.mouseTail, this.iframe)), this.mouseTail.style.display = "inherit"))
      }
      getMetaData() {
        const hh = this.service.state.context.events[0],
          bh = this.service.state.context.events[this.service.state.context.events.length - 1];
        return {
          startTime: hh.timestamp,
          endTime: bh.timestamp,
          totalTime: bh.timestamp - hh.timestamp
        }
      }
      getCurrentTime() {
        return this.config.liveMode && this.timer.updateLiveTime(), this.timer.timeOffset + this.getTimeOffset()
      }
      getTimeOffset() {
        const {
          baselineTime: hh,
          events: bh
        } = this.service.state.context;
        return hh - bh[0].timestamp
      }
      getMirror() {
        return this.mirror
      }
      play() {
        let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        var bh, Bh;
        this.service.state.matches("paused") || this.service.send({
          type: "PAUSE"
        }), this.service.send({
          type: "PLAY",
          payload: {
            timeOffset: hh
          }
        }), null == (Bh = null == (bh = this.iframe.contentDocument) ? void 0 : bh.getElementsByTagName("html")[0]) || Bh.classList.remove("rrweb-paused"), this.emitter.emit(gO.Start)
      }
      pause(hh) {
        var bh, Bh;
        void 0 === hh && this.service.state.matches("playing") && this.service.send({
          type: "PAUSE"
        }), "number" === typeof hh && (this.play(hh), this.service.send({
          type: "PAUSE"
        })), null == (Bh = null == (bh = this.iframe.contentDocument) ? void 0 : bh.getElementsByTagName("html")[0]) || Bh.classList.add("rrweb-paused"), this.emitter.emit(gO.Pause)
      }
      resume() {
        let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        this.warn("The 'resume' was deprecated in 1.0. Please use 'play' method which has the same interface."), this.play(hh), this.emitter.emit(gO.Resume)
      }
      destroy() {
        this.pause(), this.mirror.reset(), this.styleMirror.reset(), this.mediaManager.reset(), this.config.root.removeChild(this.wrapper), this.emitter.emit(gO.Destroy)
      }
      startLive(hh) {
        this.service.send({
          type: "TO_LIVE",
          payload: {
            baselineTime: hh
          }
        })
      }
      addEvent(hh) {
        const bh = this.config.unpackFn ? this.config.unpackFn(hh) : hh;
        vZ(bh) && this.mouse.classList.add("touch-device"), Promise.resolve().then((() => this.service.send({
          type: "ADD_EVENT",
          payload: {
            event: bh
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
        this.cache = MB()
      }
      setupDom() {
        this.wrapper = document.createElement("div"), this.wrapper.classList.add("replayer-wrapper"), this.config.root.appendChild(this.wrapper), this.mouse = document.createElement("div"), this.mouse.classList.add("replayer-mouse"), this.wrapper.appendChild(this.mouse), !1 !== this.config.mouseTail && (this.mouseTail = document.createElement("canvas"), this.mouseTail.classList.add("replayer-mouse-tail"), this.mouseTail.style.display = "inherit", this.wrapper.appendChild(this.mouseTail)), this.config.UNSAFE_replayCanvas ? (this.iframe = document.createElement("iframe"), this.iframe.setAttribute("sandbox", "allow-same-origin allow-scripts"), this.wrapper.appendChild(this.iframe), this.UNSAFE_replayCanvas = !0) : (this.iframe = function(hh) {
          var bh;
          if (!hh.root.isConnected) throw new Error(EB);
          const Bh = hh.root.ownerDocument.createElement("iframe");
          for (const [Vh, kh] of Object.entries(hh.iframeAttributes || {})) "sandbox" !== Vh && Bh.setAttribute(Vh, kh);
          Bh.setAttribute("sandbox", "allow-same-origin"), hh.root.appendChild(Bh);
          const xh = Bh.contentDocument;
          if (!xh || !Bh.contentWindow) throw null == (bh = Bh.parentNode) || bh.removeChild(Bh), new Error(EB);
          return uB.add(xh), Bh
        }({
          root: this.wrapper
        }), this.UNSAFE_replayCanvas = !1), this.iframe.style.display = "none", this.disableInteract(), this.iframe.contentWindow && this.iframe.contentDocument && (Iv(this.iframe.contentWindow, this.iframe.contentDocument), TO(this.iframe.contentWindow))
      }
      rebuildFullSnapshot(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (!this.iframe.contentDocument) return this.warn("Looks like your replayer has been destroyed.");
        Object.keys(this.legacy_missingNodeRetryMap).length && this.warn("Found unresolved missing node map", this.legacy_missingNodeRetryMap), this.legacy_missingNodeRetryMap = {};
        const Bh = [],
          xh = new Set,
          Vh = (bh, Vh) => {
            if ("DIALOG" === bh.nodeName && xh.add(bh), this.collectIframeAndAttachDocument(Bh, bh), this.mediaManager.isSupportedMediaElement(bh)) {
              const {
                events: Bh
              } = this.service.state.context;
              this.mediaManager.addMediaElements(bh, hh.timestamp - Bh[0].timestamp, this.mirror)
            }
            for (const hh of this.config.plugins || []) hh.onBuild && hh.onBuild(bh, {
              id: Vh,
              replayer: this
            })
          };
        this.usingVirtualDom && (this.virtualDom.destroyTree(), this.usingVirtualDom = !1), this.mirror.reset(), Vx(hh.data.node, {
          doc: this.iframe.contentDocument,
          afterAppend: Vh,
          cache: this.cache,
          mirror: this.mirror,
          UNSAFE_allowUnprotectedRebuild: this.UNSAFE_replayCanvas
        }), Vh(this.iframe.contentDocument, hh.data.node.id);
        for (const {
            mutationInQueue: vh,
            builtNode: Zh
          }
          of Bh) this.attachDocumentToIframe(vh, Zh), this.newDocumentQueue = this.newDocumentQueue.filter((hh => hh !== vh));
        const {
          documentElement: kh,
          head: Oh
        } = this.iframe.contentDocument;
        this.insertStyleRules(kh, Oh), xh.forEach((hh => BZ(hh))), this.service.state.matches("playing") || this.iframe.contentDocument.getElementsByTagName("html")[0].classList.add("rrweb-paused"), this.emitter.emit(gO.FullsnapshotRebuilded, hh), bh || this.waitForStylesheetLoad(), this.config.UNSAFE_replayCanvas && this.preloadAllImages()
      }
      insertStyleRules(hh, bh) {
        var Bh;
        const xh = (Vh = this.config.blockClass, [`.${Vh} { background: currentColor }`, "noscript { display: none !important; }"]).concat(this.config.insertStyleRules);
        var Vh;
        if (this.config.pauseAnimation && xh.push("html.rrweb-paused *, html.rrweb-paused *:before, html.rrweb-paused *:after { animation-play-state: paused !important; }"), xh.length)
          if (this.usingVirtualDom) {
            const Bh = this.virtualDom.createElement("style");
            this.virtualDom.mirror.add(Bh, qk(Bh, this.virtualDom.unserializedId)), hh.insertBefore(Bh, bh), Bh.rules.push({
              source: IO.StyleSheetRule,
              adds: xh.map(((hh, bh) => ({
                rule: hh,
                index: bh
              })))
            })
          } else {
            const Vh = document.createElement("style");
            hh.insertBefore(Vh, bh);
            for (let hh = 0; hh < xh.length; hh++) null == (Bh = Vh.sheet) || Bh.insertRule(xh[hh], hh)
          }
      }
      attachDocumentToIframe(hh, bh) {
        const Bh = this.usingVirtualDom ? this.virtualDom.mirror : this.mirror,
          xh = [],
          Vh = new Set,
          kh = (hh, kh) => {
            "DIALOG" === hh.nodeName && Vh.add(hh), this.collectIframeAndAttachDocument(xh, hh);
            const Oh = Bh.getMeta(hh);
            if ((null == Oh ? void 0 : Oh.type) === FO.Element && "HTML" === (null == Oh ? void 0 : Oh.tagName.toUpperCase())) {
              const {
                documentElement: hh,
                head: Bh
              } = bh.contentDocument;
              this.insertStyleRules(hh, Bh)
            }
            if (!this.usingVirtualDom)
              for (const bh of this.config.plugins || []) bh.onBuild && bh.onBuild(hh, {
                id: kh,
                replayer: this
              })
          };
        xx(hh.node, {
          doc: bh.contentDocument,
          mirror: Bh,
          hackCss: !0,
          skipChild: !1,
          afterAppend: kh,
          cache: this.cache
        }), kh(bh.contentDocument, hh.node.id);
        for (const {
            mutationInQueue: Oh,
            builtNode: vh
          }
          of xh) this.attachDocumentToIframe(Oh, vh), this.newDocumentQueue = this.newDocumentQueue.filter((hh => hh !== Oh));
        Vh.forEach((hh => BZ(hh)))
      }
      collectIframeAndAttachDocument(hh, bh) {
        if (fO(bh, this.mirror)) {
          const Bh = this.newDocumentQueue.find((hh => hh.parentId === this.mirror.getId(bh)));
          Bh && hh.push({
            mutationInQueue: Bh,
            builtNode: bh
          })
        }
      }
      waitForStylesheetLoad() {
        var hh;
        const bh = null == (hh = this.iframe.contentDocument) ? void 0 : hh.head;
        if (bh) {
          const hh = new Set;
          let Bh, xh = this.service.state;
          const Vh = () => {
            xh = this.service.state
          };
          this.emitter.on(gO.Start, Vh), this.emitter.on(gO.Pause, Vh);
          const kh = () => {
            this.emitter.off(gO.Start, Vh), this.emitter.off(gO.Pause, Vh)
          };
          bh.querySelectorAll('link[rel="stylesheet"]').forEach((bh => {
            bh.sheet || (hh.add(bh), bh.addEventListener("load", (() => {
              hh.delete(bh), 0 === hh.size && -1 !== Bh && (xh.matches("playing") && this.play(this.getCurrentTime()), this.emitter.emit(gO.LoadStylesheetEnd), Bh && clearTimeout(Bh), kh())
            })))
          })), hh.size > 0 && (this.service.send({
            type: "PAUSE"
          }), this.emitter.emit(gO.LoadStylesheetStart), Bh = setTimeout((() => {
            xh.matches("playing") && this.play(this.getCurrentTime()), Bh = -1, kh()
          }), this.config.loadTimeout))
        }
      }
      async preloadAllImages() {
        const hh = [];
        for (const bh of this.service.state.context.events)
          if (bh.type === dO.IncrementalSnapshot && bh.data.source === IO.CanvasMutation) {
            hh.push(this.deserializeAndPreloadCanvasEvents(bh.data, bh));
            ("commands" in bh.data ? bh.data.commands : [bh.data]).forEach((hh => {
              this.preloadImages(hh, bh)
            }))
          } return Promise.all(hh)
      }
      preloadImages(hh, bh) {
        if ("drawImage" === hh.property && "string" === typeof hh.args[0] && !this.imageMap.has(bh)) {
          const hh = document.createElement("canvas"),
            bh = hh.getContext("2d"),
            Bh = null == bh ? void 0 : bh.createImageData(hh.width, hh.height);
          null == bh || bh.putImageData(Bh, 0, 0)
        }
      }
      async deserializeAndPreloadCanvasEvents(hh, bh) {
        if (!this.canvasEventMap.has(bh)) {
          const Bh = {
            isUnchanged: !0
          };
          if ("commands" in hh) {
            const xh = await Promise.all(hh.commands.map((async hh => {
              const bh = await Promise.all(hh.args.map(Mv(this.imageMap, null, Bh)));
              return {
                ...hh,
                args: bh
              }
            })));
            !1 === Bh.isUnchanged && this.canvasEventMap.set(bh, {
              ...hh,
              commands: xh
            })
          } else {
            const xh = await Promise.all(hh.args.map(Mv(this.imageMap, null, Bh)));
            !1 === Bh.isUnchanged && this.canvasEventMap.set(bh, {
              ...hh,
              args: xh
            })
          }
        }
      }
      applyIncremental(hh, bh) {
        var Bh, xh, Vh;
        const {
          data: kh
        } = hh;
        switch (kh.source) {
          case IO.Mutation:
            try {
              this.applyMutation(kh, bh)
            } catch (Oh) {
              this.warn(`Exception in mutation ${Oh.message||Oh}`, kh)
            }
            break;
          case IO.Drag:
          case IO.TouchMove:
          case IO.MouseMove:
            if (bh) {
              const hh = kh.positions[kh.positions.length - 1];
              this.mousePos = {
                x: hh.x,
                y: hh.y,
                id: hh.id,
                debugData: kh
              }
            } else kh.positions.forEach((Bh => {
              const xh = {
                doAction: () => {
                  this.moveAndHover(Bh.x, Bh.y, Bh.id, bh, kh)
                },
                delay: Bh.timeOffset + hh.timestamp - this.service.state.context.baselineTime
              };
              this.timer.addAction(xh)
            })), this.timer.addAction({
              doAction() {},
              delay: hh.delay - (null == (Bh = kh.positions[0]) ? void 0 : Bh.timeOffset)
            });
            break;
          case IO.MouseInteraction: {
            if (-1 === kh.id) break;
            const hh = new Event(dh(JO[kh.type])),
              Bh = this.mirror.getNode(kh.id);
            if (!Bh) return this.debugNodeNotFound(kh, kh.id);
            this.emitter.emit(gO.MouseInteraction, {
              type: kh.type,
              target: Bh
            });
            const {
              triggerFocus: xh
            } = this.config;
            switch (kh.type) {
              case JO.Blur:
                "blur" in Bh && Bh.blur();
                break;
              case JO.Focus:
                xh && Bh.focus && Bh.focus({
                  preventScroll: !0
                });
                break;
              case JO.Click:
              case JO.TouchStart:
              case JO.TouchEnd:
              case JO.MouseDown:
              case JO.MouseUp:
                bh ? (kh.type === JO.TouchStart ? this.touchActive = !0 : kh.type === JO.TouchEnd && (this.touchActive = !1), kh.type === JO.MouseDown ? this.lastMouseDownEvent = [Bh, hh] : kh.type === JO.MouseUp && (this.lastMouseDownEvent = null), this.mousePos = {
                  x: kh.x || 0,
                  y: kh.y || 0,
                  id: kh.id,
                  debugData: kh
                }) : (kh.type === JO.TouchStart && (this.tailPositions.length = 0), this.moveAndHover(kh.x || 0, kh.y || 0, kh.id, bh, kh), kh.type === JO.Click ? (this.mouse.classList.remove("active"), this.mouse.offsetWidth, this.mouse.classList.add("active")) : kh.type === JO.TouchStart ? (this.mouse.offsetWidth, this.mouse.classList.add("touch-active")) : kh.type === JO.TouchEnd ? this.mouse.classList.remove("touch-active") : Bh.dispatchEvent(hh));
                break;
              case JO.TouchCancel:
                bh ? this.touchActive = !1 : this.mouse.classList.remove("touch-active");
                break;
              default:
                Bh.dispatchEvent(hh)
            }
            break
          }
          case IO.Scroll:
            if (-1 === kh.id) break;
            if (this.usingVirtualDom) {
              const hh = this.virtualDom.mirror.getNode(kh.id);
              if (!hh) return this.debugNodeNotFound(kh, kh.id);
              hh.scrollData = kh;
              break
            }
            this.applyScroll(kh, bh);
            break;
          case IO.ViewportResize:
            this.emitter.emit(gO.Resize, {
              width: kh.width,
              height: kh.height
            });
            break;
          case IO.Input:
            if (-1 === kh.id) break;
            if (this.usingVirtualDom) {
              const hh = this.virtualDom.mirror.getNode(kh.id);
              if (!hh) return this.debugNodeNotFound(kh, kh.id);
              hh.inputData = kh;
              break
            }
            this.applyInput(kh);
            break;
          case IO.MediaInteraction: {
            const bh = this.usingVirtualDom ? this.virtualDom.mirror.getNode(kh.id) : this.mirror.getNode(kh.id);
            if (!bh) return this.debugNodeNotFound(kh, kh.id);
            const Bh = bh,
              {
                events: xh
              } = this.service.state.context;
            this.mediaManager.mediaMutation({
              target: Bh,
              timeOffset: hh.timestamp - xh[0].timestamp,
              mutation: kh
            });
            break
          }
          case IO.StyleSheetRule:
          case IO.StyleDeclaration:
            this.usingVirtualDom ? kh.styleId ? this.constructedStyleMutations.push(kh) : kh.id && (null == (xh = this.virtualDom.mirror.getNode(kh.id)) || xh.rules.push(kh)) : this.applyStyleSheetMutation(kh);
            break;
          case IO.CanvasMutation:
            if (!this.config.UNSAFE_replayCanvas) return;
            if (this.usingVirtualDom) {
              const bh = this.virtualDom.mirror.getNode(kh.id);
              if (!bh) return this.debugNodeNotFound(kh, kh.id);
              bh.canvasMutations.push({
                event: hh,
                mutation: kh
              })
            } else {
              const bh = this.mirror.getNode(kh.id);
              if (!bh) return this.debugNodeNotFound(kh, kh.id);
              hZ({
                event: hh,
                mutation: kh,
                target: bh,
                imageMap: this.imageMap,
                canvasEventMap: this.canvasEventMap,
                errorHandler: this.warnCanvasMutationFailed.bind(this)
              })
            }
            break;
          case IO.Font:
            try {
              const hh = new FontFace(kh.family, kh.buffer ? new Uint8Array(JSON.parse(kh.fontSource)) : kh.fontSource, kh.descriptors);
              null == (Vh = this.iframe.contentDocument) || Vh.fonts.add(hh)
            } catch (Oh) {
              this.warn(Oh)
            }
            break;
          case IO.Selection:
            if (bh) {
              this.lastSelectionData = kh;
              break
            }
            this.applySelection(kh);
            break;
          case IO.AdoptedStyleSheet:
            this.usingVirtualDom ? this.adoptedStyleSheets.push(kh) : this.applyAdoptedStyleSheet(kh)
        }
      }
      applyMutation(hh, bh) {
        if (this.config.useVirtualDom && !this.usingVirtualDom && bh && (this.usingVirtualDom = !0, Fk(this.iframe.contentDocument, this.mirror, this.virtualDom), Object.keys(this.legacy_missingNodeRetryMap).length))
          for (const Zh in this.legacy_missingNodeRetryMap) try {
            const hh = this.legacy_missingNodeRetryMap[Zh],
              bh = gk(hh.node, this.virtualDom, this.mirror);
            bh && (hh.node = bh)
          } catch (vh) {
            this.warn(vh)
          }
        const Bh = this.usingVirtualDom ? this.virtualDom.mirror : this.mirror;
        hh.removes = hh.removes.filter((bh => !!Bh.getNode(bh.id) || (this.warnNodeNotFound(hh, bh.id), !1))), hh.removes.forEach((bh => {
          var xh;
          const Vh = Bh.getNode(bh.id);
          if (!Vh) return;
          let kh = Bh.getNode(bh.parentId);
          if (!kh) return this.warnNodeNotFound(hh, bh.parentId);
          if (bh.isShadow && mO(kh) && (kh = kh.shadowRoot), Bh.removeNodeFromMap(Vh), kh) try {
            kh.removeChild(Vh), this.usingVirtualDom && "#text" === Vh.nodeName && "STYLE" === kh.nodeName && (null == (xh = kh.rules) ? void 0 : xh.length) > 0 && (kh.rules = [])
          } catch (vh) {
            if (!(vh instanceof DOMException)) throw vh;
            this.warn("parent could not remove child in mutation", kh, Vh, hh)
          }
        }));
        const xh = {
            ...this.legacy_missingNodeRetryMap
          },
          Vh = [],
          kh = hh => {
            var bh, kh;
            if (!this.iframe.contentDocument) return this.warn("Looks like your replayer has been destroyed.");
            let Oh = Bh.getNode(hh.parentId);
            if (!Oh) return hh.node.type === FO.Document ? this.newDocumentQueue.push(hh) : Vh.push(hh);
            hh.node.isShadow && (mO(Oh) || Oh.attachShadow({
              mode: "open"
            }), Oh = Oh.shadowRoot);
            let vh = null,
              Zh = null;
            if (hh.previousId && (vh = Bh.getNode(hh.previousId)), hh.nextId && (Zh = Bh.getNode(hh.nextId)), (hh => {
                let bh = null;
                return hh.nextId && (bh = Bh.getNode(hh.nextId)), null !== hh.nextId && void 0 !== hh.nextId && -1 !== hh.nextId && !bh
              })(hh)) return Vh.push(hh);
            if (hh.node.rootId && !Bh.getNode(hh.node.rootId)) return;
            const Rh = hh.node.rootId ? Bh.getNode(hh.node.rootId) : this.usingVirtualDom ? this.virtualDom : this.iframe.contentDocument;
            if (fO(Oh, Bh)) return void this.attachDocumentToIframe(hh, Oh);
            const nh = (hh, bh) => {
                if (!this.usingVirtualDom) {
                  BZ(hh);
                  for (const Bh of this.config.plugins || []) Bh.onBuild && Bh.onBuild(hh, {
                    id: bh,
                    replayer: this
                  })
                }
              },
              oh = xx(hh.node, {
                doc: Rh,
                mirror: Bh,
                skipChild: !0,
                hackCss: !0,
                cache: this.cache,
                afterAppend: nh
              });
            if (-1 === hh.previousId || -1 === hh.nextId) return void(xh[hh.node.id] = {
              node: oh,
              mutation: hh
            });
            const Wh = Bh.getMeta(Oh);
            if (Wh && Wh.type === FO.Element && hh.node.type === FO.Text) {
              const hh = Array.isArray(Oh.childNodes) ? Oh.childNodes : Array.from(Oh.childNodes);
              if ("textarea" === Wh.tagName)
                for (const bh of hh) bh.nodeType === Oh.TEXT_NODE && Oh.removeChild(bh);
              else if ("style" === Wh.tagName && 1 === hh.length)
                for (const bh of hh) bh.nodeType !== Oh.TEXT_NODE || Bh.hasNode(bh) || (oh.textContent = bh.textContent, Oh.removeChild(bh))
            } else if ((null == Wh ? void 0 : Wh.type) === FO.Document) {
              const Bh = Oh;
              hh.node.type === FO.DocumentType && (null == (bh = Bh.childNodes[0]) ? void 0 : bh.nodeType) === Node.DOCUMENT_TYPE_NODE && Bh.removeChild(Bh.childNodes[0]), "HTML" === oh.nodeName && Bh.documentElement && Bh.removeChild(Bh.documentElement)
            }
            if (vh && vh.nextSibling && vh.nextSibling.parentNode ? Oh.insertBefore(oh, vh.nextSibling) : Zh && Zh.parentNode ? Oh.contains(Zh) ? Oh.insertBefore(oh, Zh) : Oh.insertBefore(oh, null) : Oh.appendChild(oh), nh(oh, hh.node.id), this.usingVirtualDom && "#text" === oh.nodeName && "STYLE" === Oh.nodeName && (null == (kh = Oh.rules) ? void 0 : kh.length) > 0 && (Oh.rules = []), fO(oh, this.mirror)) {
              const hh = this.mirror.getId(oh),
                bh = this.newDocumentQueue.find((bh => bh.parentId === hh));
              bh && (this.attachDocumentToIframe(bh, oh), this.newDocumentQueue = this.newDocumentQueue.filter((hh => hh !== bh)))
            }(hh.previousId || hh.nextId) && this.legacy_resolveMissingNode(xh, Oh, oh, hh)
          };
        hh.adds.forEach((hh => {
          kh(hh)
        }));
        const Oh = Date.now();
        for (; Vh.length;) {
          const hh = HO(Vh);
          if (Vh.length = 0, Date.now() - Oh > 500) {
            this.warn("Timeout in the loop, please check the resolve tree data:", hh);
            break
          }
          for (const bh of hh) {
            Bh.getNode(bh.value.parentId) ? tO(bh, (hh => {
              kh(hh)
            })) : this.debug("Drop resolve tree since there is no parent for the root node.", bh)
          }
        }
        Object.keys(xh).length && Object.assign(this.legacy_missingNodeRetryMap, xh), CO(hh.texts).forEach((bh => {
          var xh;
          const Vh = Bh.getNode(bh.id);
          if (!Vh) {
            if (hh.removes.find((hh => hh.id === bh.id))) return;
            return this.warnNodeNotFound(hh, bh.id)
          }
          const kh = Vh.parentElement;
          if (bh.value && kh && "STYLE" === kh.tagName ? Vh.textContent = AB(bh.value, this.cache) : Vh.textContent = bh.value, this.usingVirtualDom) {
            const hh = Vh.parentNode;
            (null == (xh = null == hh ? void 0 : hh.rules) ? void 0 : xh.length) > 0 && (hh.rules = [])
          }
        })), hh.attributes.forEach((bh => {
          var xh;
          const Vh = Bh.getNode(bh.id);
          if (!Vh) {
            if (hh.removes.find((hh => hh.id === bh.id))) return;
            return this.warnNodeNotFound(hh, bh.id)
          }
          for (const hh in bh.attributes)
            if ("string" === typeof hh) {
              const Oh = bh.attributes[hh];
              if (null === Oh) Vh.removeAttribute(hh), "open" === hh && xZ(Vh, bh);
              else if ("string" === typeof Oh) try {
                if ("_cssText" === hh && ("LINK" === Vh.nodeName || "STYLE" === Vh.nodeName)) try {
                  const hh = Bh.getMeta(Vh),
                    xh = xx({
                      ...hh,
                      attributes: {
                        ...hh.attributes,
                        ...bh.attributes
                      }
                    }, {
                      doc: Vh.ownerDocument,
                      mirror: Bh,
                      skipChild: !0,
                      hackCss: !0,
                      cache: this.cache
                    });
                  Object.assign(hh.attributes, bh.attributes);
                  const kh = Vh.nextSibling,
                    Oh = Vh.parentNode;
                  if (xh && Oh) {
                    Oh.removeChild(Vh), Oh.insertBefore(xh, kh), Bh.replace(bh.id, xh);
                    break
                  }
                } catch (kh) {}
                if ("value" === hh && "TEXTAREA" === Vh.nodeName) {
                  const hh = Vh;
                  hh.childNodes.forEach((bh => hh.removeChild(bh)));
                  const bh = null == (xh = Vh.ownerDocument) ? void 0 : xh.createTextNode(Oh);
                  bh && hh.appendChild(bh)
                } else Vh.setAttribute(hh, Oh);
                "rr_open_mode" === hh && "DIALOG" === Vh.nodeName && BZ(Vh, bh)
              } catch (vh) {
                this.warn("An error occurred may due to the checkout feature.", vh)
              } else if ("style" === hh) {
                const hh = Oh,
                  bh = Vh;
                for (const Bh in hh)
                  if (!1 === hh[Bh]) bh.style.removeProperty(Bh);
                  else if (hh[Bh] instanceof Array) {
                  const xh = hh[Bh];
                  bh.style.setProperty(Bh, xh[0], xh[1])
                } else {
                  const xh = hh[Bh];
                  bh.style.setProperty(Bh, xh)
                }
              }
            }
        }))
      }
      applyScroll(hh, bh) {
        var Bh, xh;
        const Vh = this.mirror.getNode(hh.id);
        if (!Vh) return this.debugNodeNotFound(hh, hh.id);
        const kh = this.mirror.getMeta(Vh);
        if (Vh === this.iframe.contentDocument) null == (Bh = this.iframe.contentWindow) || Bh.scrollTo({
          top: hh.y,
          left: hh.x,
          behavior: bh ? "auto" : "smooth"
        });
        else if ((null == kh ? void 0 : kh.type) === FO.Document) null == (xh = Vh.defaultView) || xh.scrollTo({
          top: hh.y,
          left: hh.x,
          behavior: bh ? "auto" : "smooth"
        });
        else try {
          Vh.scrollTo({
            top: hh.y,
            left: hh.x,
            behavior: bh ? "auto" : "smooth"
          })
        } catch (Oh) {}
      }
      applyInput(hh) {
        const bh = this.mirror.getNode(hh.id);
        if (!bh) return this.debugNodeNotFound(hh, hh.id);
        try {
          bh.checked = hh.isChecked, bh.value = hh.text
        } catch (Bh) {}
      }
      applySelection(hh) {
        try {
          const bh = new Set,
            Bh = hh.eW.map((hh => {
              let {
                start: Bh,
                startOffset: xh,
                end: Vh,
                endOffset: kh
              } = hh;
              const Oh = this.mirror.getNode(Bh),
                vh = this.mirror.getNode(Vh);
              if (!Oh || !vh) return;
              const Zh = new Range;
              Zh.setStart(Oh, xh), Zh.setEnd(vh, kh);
              const Rh = Oh.ownerDocument,
                nh = null == Rh ? void 0 : Rh.getSelection();
              return nh && bh.add(nh), {
                range: Zh,
                selection: nh
              }
            }));
          bh.forEach((hh => hh.removeAllRanges())), Bh.forEach((hh => {
            var bh;
            return hh && (null == (bh = hh.selection) ? void 0 : bh.addRange(hh.range))
          }))
        } catch (bh) {}
      }
      applyStyleSheetMutation(hh) {
        var bh;
        let Bh = null;
        hh.styleId ? Bh = this.styleMirror.getStyle(hh.styleId) : hh.id && (Bh = (null == (bh = this.mirror.getNode(hh.id)) ? void 0 : bh.sheet) || null), Bh && (hh.source === IO.StyleSheetRule ? this.applyStyleSheetRule(hh, Bh) : hh.source === IO.StyleDeclaration && this.applyStyleDeclaration(hh, Bh))
      }
      applyStyleSheetRule(hh, bh) {
        var Bh, xh, Vh, kh;
        if (null == (Bh = hh.adds) || Bh.forEach((hh => {
            let {
              rule: Bh,
              index: xh
            } = hh;
            try {
              if (Array.isArray(xh)) {
                const {
                  positions: hh,
                  index: Vh
                } = lO(xh), kh = wO(bh.cssRules, hh);
                null == kh || kh.insertRule(Bh, Vh)
              } else {
                const hh = void 0 === xh ? void 0 : Math.min(xh, bh.cssRules.length);
                null == bh || bh.insertRule(Bh, hh)
              }
            } catch (Vh) {}
          })), null == (xh = hh.removes) || xh.forEach((hh => {
            let {
              index: Bh
            } = hh;
            try {
              if (Array.isArray(Bh)) {
                const {
                  positions: hh,
                  index: xh
                } = lO(Bh), Vh = wO(bh.cssRules, hh);
                null == Vh || Vh.deleteRule(xh || 0)
              } else null == bh || bh.deleteRule(Bh)
            } catch (xh) {}
          })), "string" === typeof hh.replace) try {
          null == (Vh = bh.replace) || Vh.call(bh, hh.replace)
        } catch (Oh) {}
        if ("string" === typeof hh.replaceSync) try {
          null == (kh = bh.replaceSync) || kh.call(bh, hh.replaceSync)
        } catch (Oh) {}
      }
      applyStyleDeclaration(hh, bh) {
        if (hh.set) {
          const Bh = wO(bh.rules, hh.index);
          (null == Bh ? void 0 : Bh.style) && Bh.style.setProperty(hh.set.property, hh.set.value, hh.set.priority)
        }
        if (hh.remove) {
          const Bh = wO(bh.rules, hh.index);
          (null == Bh ? void 0 : Bh.style) && Bh.style.removeProperty(hh.remove.property)
        }
      }
      applyAdoptedStyleSheet(hh) {
        var bh;
        const Bh = this.mirror.getNode(hh.id);
        if (!Bh) return;
        null == (bh = hh.styles) || bh.forEach((hh => {
          var bh;
          let xh = null,
            Vh = null;
          if (mO(Bh) ? Vh = (null == (bh = Bh.ownerDocument) ? void 0 : bh.defaultView) || null : "#document" === Bh.nodeName && (Vh = Bh.defaultView), Vh) try {
            xh = new Vh.CSSStyleSheet, this.styleMirror.add(xh, hh.styleId), this.applyStyleSheetRule({
              source: IO.StyleSheetRule,
              adds: hh.rules
            }, xh)
          } catch (kh) {}
        }));
        let xh = 0;
        const Vh = (hh, bh) => {
          const Bh = bh.map((hh => this.styleMirror.getStyle(hh))).filter((hh => null !== hh));
          mO(hh) ? hh.shadowRoot.adoptedStyleSheets = Bh : "#document" === hh.nodeName && (hh.adoptedStyleSheets = Bh), Bh.length !== bh.length && xh < 10 && (setTimeout((() => Vh(hh, bh)), 0 + 100 * xh), xh++)
        };
        Vh(Bh, hh.styleIds)
      }
      legacy_resolveMissingNode(hh, bh, Bh, xh) {
        const {
          previousId: Vh,
          nextId: kh
        } = xh, Oh = Vh && hh[Vh], vh = kh && hh[kh];
        if (Oh) {
          const {
            node: xh,
            mutation: Vh
          } = Oh;
          bh.insertBefore(xh, Bh), delete hh[Vh.node.id], delete this.legacy_missingNodeRetryMap[Vh.node.id], (Vh.previousId || Vh.nextId) && this.legacy_resolveMissingNode(hh, bh, xh, Vh)
        }
        if (vh) {
          const {
            node: xh,
            mutation: Vh
          } = vh;
          bh.insertBefore(xh, Bh.nextSibling), delete hh[Vh.node.id], delete this.legacy_missingNodeRetryMap[Vh.node.id], (Vh.previousId || Vh.nextId) && this.legacy_resolveMissingNode(hh, bh, xh, Vh)
        }
      }
      moveAndHover(hh, bh, Bh, xh, Vh) {
        const kh = this.mirror.getNode(Bh);
        if (!kh) return this.debugNodeNotFound(Vh, Bh);
        const Oh = KO(kh, this.iframe),
          vh = hh * Oh.absoluteScale + Oh.x,
          Zh = bh * Oh.absoluteScale + Oh.y;
        this.mouse.style.left = `${vh}px`, this.mouse.style.top = `${Zh}px`, xh || this.drawMouseTail({
          x: vh,
          y: Zh
        }), this.hoverElements(kh)
      }
      drawMouseTail(hh) {
        if (!this.mouseTail) return;
        const {
          lineCap: bh,
          lineWidth: Bh,
          strokeStyle: xh,
          duration: Vh
        } = !0 === this.config.mouseTail ? OZ : Object.assign({}, OZ, this.config.mouseTail), kh = () => {
          if (!this.mouseTail) return;
          const hh = this.mouseTail.getContext("2d");
          hh && this.tailPositions.length && (hh.clearRect(0, 0, this.mouseTail.width, this.mouseTail.height), hh.beginPath(), hh.lineWidth = Bh, hh.lineCap = bh, hh.strokeStyle = xh, hh.moveTo(this.tailPositions[0].x, this.tailPositions[0].y), this.tailPositions.forEach((bh => hh.lineTo(bh.x, bh.y))), hh.stroke())
        };
        this.tailPositions.push(hh), kh(), setTimeout((() => {
          this.tailPositions = this.tailPositions.filter((bh => bh !== hh)), kh()
        }), Vh / this.speedService.state.context.timer.speed)
      }
      hoverElements(hh) {
        var bh;
        null == (bh = this.lastHoveredRootNode || this.iframe.contentDocument) || bh.querySelectorAll(".\\:hover").forEach((hh => {
          hh.classList.remove(":hover")
        })), this.lastHoveredRootNode = hh.getRootNode();
        let Bh = hh;
        for (; Bh;) Bh.classList && Bh.classList.add(":hover"), Bh = Bh.parentElement
      }
      isUserInteraction(hh) {
        return hh.type === dO.IncrementalSnapshot && (hh.data.source > IO.Mutation && hh.data.source <= IO.Input)
      }
      backToNormal() {
        this.nextUserInteractionEvent = null, this.speedService.state.matches("normal") || (this.speedService.send({
          type: "BACK_TO_NORMAL"
        }), this.emitter.emit(gO.SkipEnd, {
          speed: this.speedService.state.context.normalSpeed
        }))
      }
      warnNodeNotFound(hh, bh) {
        this.warn(`Node with id '${bh}' not found. `, hh)
      }
      warnCanvasMutationFailed(hh, bh) {
        this.warn("Has error on canvas update", bh, "canvas mutation:", hh)
      }
      debugNodeNotFound(hh, bh) {
        this.debug(`Node with id '${bh}' not found. `, hh)
      }
      warn() {
        if (this.config.showWarning) {
          for (var hh = arguments.length, bh = new Array(hh), Bh = 0; Bh < hh; Bh++) bh[Bh] = arguments[Bh];
          this.config.logger.warn(kZ, ...bh)
        }
      }
      debug() {
        if (this.config.showDebug) {
          for (var hh = arguments.length, bh = new Array(hh), Bh = 0; Bh < hh; Bh++) bh[Bh] = arguments[Bh];
          this.config.logger.log(kZ, ...bh)
        }
      }
    }
    const {
      addCustomEvent: RZ
    } = dv, {
      freezePage: nZ
    } = dv, {
      takeFullSnapshot: oZ
    } = dv
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);