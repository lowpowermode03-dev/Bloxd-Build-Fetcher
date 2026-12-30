/*! For license information please see damc28.340.602796cd.chunk.js.LICENSE.txt */
export const id = 340;
export const ids = [340];
export const modules = {
  44347: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => hv,
      d: () => qv,
      h: () => uv,
      i: () => YW
    });
    var sw, Kw = Object.defineProperty,
      ow = (ww, dw, xw) => ((ww, dw, xw) => dw in ww ? Kw(ww, dw, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: xw
      }) : ww[dw] = xw)(ww, "symbol" !== typeof dw ? dw + "" : dw, xw),
      vw = Object.defineProperty,
      Ow = (ww, dw, xw) => ((ww, dw, xw) => dw in ww ? vw(ww, dw, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: xw
      }) : ww[dw] = xw)(ww, "symbol" !== typeof dw ? dw + "" : dw, xw),
      Ww = (ww => (ww[ww.Document = 0] = "Document", ww[ww.DocumentType = 1] = "DocumentType", ww[ww.Element = 2] = "Element", ww[ww.Text = 3] = "Text", ww[ww.CDATA = 4] = "CDATA", ww[ww.Comment = 5] = "Comment", ww))(Ww || {});
    const Sw = {
        Node: ["childNodes", "parentNode", "parentElement", "textContent", "ownerDocument", "firstChild", "lastChild", "nextSibling", "previousSibling"],
        ShadowRoot: ["host", "styleSheets"],
        Element: ["shadowRoot", "querySelector", "querySelectorAll"],
        MutationObserver: []
      },
      Cw = {
        Node: ["contains", "getRootNode"],
        ShadowRoot: ["getSelection"],
        Element: [],
        MutationObserver: ["constructor"]
      },
      Hw = {},
      bw = {};

    function mw(ww) {
      if (Hw[ww]) return Hw[ww];
      const dw = globalThis[ww],
        xw = dw.prototype,
        sw = ww in Sw ? Sw[ww] : void 0,
        Kw = Boolean(sw && sw.every((ww => {
          var dw, sw;
          return Boolean(null == (sw = null == (dw = Object.getOwnPropertyDescriptor(xw, ww)) ? void 0 : dw.get) ? void 0 : sw.toString().includes("[native code]"))
        }))),
        ow = ww in Cw ? Cw[ww] : void 0,
        vw = Boolean(ow && ow.every((ww => {
          var dw;
          return "function" === typeof xw[ww] && (null == (dw = xw[ww]) ? void 0 : dw.toString().includes("[native code]"))
        })));
      if (Kw && vw && !globalThis.Zone) return Hw[ww] = dw.prototype, dw.prototype;
      try {
        const sw = document.createElement("iframe");
        sw.style.display = "none", document.body.appendChild(sw);
        const Kw = sw.contentWindow;
        if (!Kw) return dw.prototype;
        const ow = Kw[ww].prototype;
        if (!ow) return sw.remove(), xw;
        const vw = navigator.userAgent;
        return vw.includes("Safari") && !vw.includes("Chrome") ? (sw.classList.add("rr-block"), sw.setAttribute("__rrwebUntaintedMutationObserver", ""), bw[ww] = () => sw.remove()) : sw.remove(), Hw[ww] = ow
      } catch {
        return xw
      }
    }
    const Dw = {};

    function Yw(ww, dw, xw) {
      var sw, Kw;
      const ow = null == (sw = Dw[ww]) ? void 0 : sw[xw];
      if (ow) return ow.call(dw);
      const vw = mw(ww),
        Ow = null == (Kw = Object.getOwnPropertyDescriptor(vw, xw)) ? void 0 : Kw.get;
      return Ow ? ((Dw[ww] || (Dw[ww] = {}))[xw] = Ow, Ow.call(dw)) : dw[xw]
    }
    const tw = {};

    function Mw(ww, dw, xw) {
      const sw = `${ww}.${String(xw)}`;
      if (tw[sw]) return tw[sw].bind(dw);
      const Kw = mw(ww)[xw];
      return "function" !== typeof Kw ? dw[xw] : (tw[sw] = Kw, Kw.bind(dw))
    }
    let nw = Date.now;
    /[1-9][0-9]{12}/.test(Date.now().toString()) || (nw = () => (new Date).getTime());
    const Vw = {
      ownerDocument: function(ww) {
        return Yw("Node", ww, "ownerDocument")
      },
      childNodes: function(ww) {
        return Yw("Node", ww, "childNodes")
      },
      parentNode: function(ww) {
        return Yw("Node", ww, "parentNode")
      },
      parentElement: function(ww) {
        return Yw("Node", ww, "parentElement")
      },
      textContent: function(ww) {
        return Yw("Node", ww, "textContent")
      },
      firstChild: function(ww) {
        return Yw("Node", ww, "firstChild")
      },
      lastChild: function(ww) {
        return Yw("Node", ww, "lastChild")
      },
      nextSibling: function(ww) {
        return Yw("Node", ww, "nextSibling")
      },
      previousSibling: function(ww) {
        return Yw("Node", ww, "previousSibling")
      },
      contains: function(ww, dw) {
        return Mw("Node", ww, "contains")(dw)
      },
      getRootNode: function(ww) {
        return Mw("Node", ww, "getRootNode")()
      },
      host: function(ww) {
        return ww && "host" in ww ? Yw("ShadowRoot", ww, "host") : null
      },
      styleSheets: function(ww) {
        return ww.styleSheets
      },
      shadowRoot: function(ww) {
        return ww && "shadowRoot" in ww ? Yw("Element", ww, "shadowRoot") : null
      },
      querySelector: function(ww, dw) {
        return Yw("Element", ww, "querySelector")(dw)
      },
      querySelectorAll: function(ww, dw) {
        return Yw("Element", ww, "querySelectorAll")(dw)
      },
      nowTimestamp: nw,
      mutationObserverCtor: function() {
        return [mw("MutationObserver").constructor, bw.MutationObserver ?? (() => {})]
      },
      patch: function(ww, dw, xw) {
        try {
          if (!(dw in ww)) return () => {};
          const sw = ww[dw],
            Kw = xw(sw);
          return "function" === typeof Kw && (Kw.prototype = Kw.prototype || {}, Object.defineProperties(Kw, {
            __rrweb_original__: {
              enumerable: !1,
              value: sw
            }
          })), ww[dw] = Kw, () => {
            ww[dw] = sw
          }
        } catch {
          return () => {}
        }
      }
    };

    function Iw(ww) {
      return ww.nodeType === ww.ELEMENT_NODE
    }

    function Nw(ww) {
      const dw = ww && "host" in ww && "mode" in ww && Vw.host(ww) || null;
      return Boolean(dw && "shadowRoot" in dw && Vw.shadowRoot(dw) === ww)
    }

    function Pw(ww) {
      return "[object ShadowRoot]" === Object.prototype.toString.call(ww)
    }

    function yw(ww) {
      try {
        const xw = ww.rules || ww.cssRules;
        if (!xw) return null;
        let sw = ww.href;
        !sw && ww.ownerNode && (sw = ww.ownerNode.baseURI);
        const Kw = Array.from(xw, (ww => Ew(ww, sw))).join("");
        return (dw = Kw).includes(" background-clip: text;") && !dw.includes(" -webkit-background-clip: text;") && (dw = dw.replace(/\sbackground-clip:\s*text;/g, " -webkit-background-clip: text; background-clip: text;")), dw
      } catch (xw) {
        return null
      }
      var dw
    }

    function Ew(ww, dw) {
      if (function(ww) {
          return "styleSheet" in ww
        }(ww)) {
        let dw;
        try {
          dw = yw(ww.styleSheet) || function(ww) {
            const {
              cssText: dw
            } = ww;
            if (dw.split('"').length < 3) return dw;
            const xw = ["@import", `url(${JSON.stringify(ww.href)})`];
            return "" === ww.layerName ? xw.push("layer") : ww.layerName && xw.push(`layer(${ww.layerName})`), ww.supportsText && xw.push(`supports(${ww.supportsText})`), ww.media.length && xw.push(ww.media.mediaText), xw.join(" ") + ";"
          }(ww)
        } catch (xw) {
          dw = ww.cssText
        }
        return ww.styleSheet.href ? uw(dw, ww.styleSheet.href) : dw
      } {
        let xw = ww.cssText;
        return function(ww) {
          return "selectorText" in ww
        }(ww) && ww.selectorText.includes(":") && (xw = function(ww) {
          const dw = /(\[(?:[\w-]+)[^\\])(:(?:[\w-]+)\])/gm;
          return ww.replace(dw, "$1\\$2")
        }(xw)), dw ? uw(xw, dw) : xw
      }
    }
    class fw {
      constructor() {
        Ow(this, "idNodeMap", new Map), Ow(this, "nodeMetaMap", new WeakMap)
      }
      getId(ww) {
        var dw;
        if (!ww) return -1;
        return (null == (dw = this.getMeta(ww)) ? void 0 : dw.id) ?? -1
      }
      getNode(ww) {
        return this.idNodeMap.get(ww) || null
      }
      getIds() {
        return Array.from(this.idNodeMap.keys())
      }
      getMeta(ww) {
        return this.nodeMetaMap.get(ww) || null
      }
      removeNodeFromMap(ww) {
        const dw = this.getId(ww);
        this.idNodeMap.delete(dw), ww.childNodes && ww.childNodes.forEach((ww => this.removeNodeFromMap(ww)))
      }
      has(ww) {
        return this.idNodeMap.has(ww)
      }
      hasNode(ww) {
        return this.nodeMetaMap.has(ww)
      }
      add(ww, dw) {
        const xw = dw.id;
        this.idNodeMap.set(xw, ww), this.nodeMetaMap.set(ww, dw)
      }
      replace(ww, dw) {
        const xw = this.getNode(ww);
        if (xw) {
          const ww = this.nodeMetaMap.get(xw);
          ww && this.nodeMetaMap.set(dw, ww)
        }
        this.idNodeMap.set(ww, dw)
      }
      reset() {
        this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
      }
    }

    function Jw() {
      return new fw
    }

    function pw(ww) {
      let {
        element: dw,
        maskInputOptions: xw,
        tagName: sw,
        type: Kw,
        value: ow,
        maskInputFn: vw
      } = ww, Ow = ow || "";
      const Ww = Kw && Tw(Kw);
      return (xw[sw.toLowerCase()] || Ww && xw[Ww]) && (Ow = vw ? vw(Ow, dw) : "*".repeat(Ow.length)), Ow
    }

    function Tw(ww) {
      return ww.toLowerCase()
    }
    const Uw = "__rrweb_original__";

    function iw(ww) {
      const dw = ww.type;
      return ww.hasAttribute("data-rr-is-password") ? "password" : dw ? Tw(dw) : null
    }

    function aw(ww, dw) {
      let xw;
      try {
        xw = new URL(ww, dw ?? window.location.href)
      } catch (Kw) {
        return null
      }
      const sw = xw.pathname.match(/\.([0-9a-z]+)(?:$)/i);
      return (null == sw ? void 0 : sw[1]) ?? null
    }
    const Aw = /url\((?:(')([^']*)'|(")(.*?)"|([^)]*))\)/gm,
      jw = /^(?:[a-z+]+:)?\/\//i,
      hw = /^www\..*/i,
      qw = /^(data:)([^,]*),(.*)/i;

    function uw(ww, dw) {
      return (ww || "").replace(Aw, ((ww, xw, sw, Kw, ow, vw) => {
        const Ow = sw || ow || vw,
          Ww = xw || Kw || "";
        if (!Ow) return ww;
        if (jw.test(Ow) || hw.test(Ow)) return `url(${Ww}${Ow}${Ww})`;
        if (qw.test(Ow)) return `url(${Ww}${Ow}${Ww})`;
        if ("/" === Ow[0]) return `url(${Ww}${function(ww){let dw="";return dw=ww.indexOf("//")>-1?ww.split("/").slice(0,3).join("/"):ww.split("/")[0],dw=dw.split("?")[0],dw}(dw)+Ow}${Ww})`;
        const Sw = Ow.split("#")[0],
          Cw = Ow.substring(Sw.length),
          Hw = dw.split("#")[0].split("/"),
          bw = Sw.split("/");
        Hw.pop();
        for (const dw of bw) "." !== dw && (".." === dw ? Hw.pop() : Hw.push(dw));
        return `url(${Ww}${Hw.join("/")}${Cw}${Ww})`
      }))
    }
    const rw = "(?:/\\*[^*]*\\*/)|[\\s;]",
      lw = new RegExp(`${rw}|\\b(0)px?`, "g"),
      kw = new RegExp(rw, "g");

    function Qw(ww) {
      return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? ww.replace(kw, "") : ww.replace(lw, "$1")
    }

    function Rw(ww, dw) {
      return function(ww, dw) {
        let xw = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const sw = Array.from(dw.childNodes),
          Kw = [];
        let ow = 0;
        if (sw.length > 1 && ww && "string" === typeof ww) {
          let dw = Qw(ww, xw);
          const vw = dw.length / ww.length;
          for (let Ow = 1; Ow < sw.length; Ow++)
            if (sw[Ow].textContent && "string" === typeof sw[Ow].textContent) {
              const Ww = Qw(sw[Ow].textContent, xw),
                Sw = 100;
              let Cw = 3;
              for (; Cw < Ww.length && (Ww[Cw].match(/[a-zA-Z0-9]/) || -1 !== Ww.indexOf(Ww.substring(0, Cw), 1)); Cw++);
              for (; Cw < Ww.length; Cw++) {
                let Hw = Ww.substring(0, Cw),
                  bw = dw.split(Hw),
                  mw = -1;
                if (2 === bw.length) mw = bw[0].length;
                else if (bw.length > 2 && "" === bw[0] && "" !== sw[Ow - 1].textContent) mw = dw.indexOf(Hw, 1);
                else if (1 === bw.length) {
                  if (Hw = Hw.substring(0, Hw.length - 1), bw = dw.split(Hw), bw.length <= 1) return Kw.push(ww), Kw;
                  Cw = Sw + 1
                } else Cw === Ww.length - 1 && (mw = dw.indexOf(Hw));
                if (bw.length >= 2 && Cw > Sw) {
                  const ww = sw[Ow - 1].textContent;
                  if (ww && "string" === typeof ww) {
                    const xw = Qw(ww).length;
                    mw = dw.indexOf(Hw, xw)
                  } - 1 === mw && (mw = bw[0].length)
                }
                if (-1 !== mw) {
                  let Ow = Math.floor(mw / vw);
                  for (; Ow > 0 && Ow < ww.length;) {
                    if (ow += 1, ow > 50 * sw.length) return Kw.push(ww), Kw;
                    const Ww = Qw(ww.substring(0, Ow), xw);
                    if (Ww.length === mw) {
                      Kw.push(ww.substring(0, Ow)), ww = ww.substring(Ow), dw = dw.substring(mw);
                      break
                    }
                    Ww.length < mw ? Ow += Math.max(1, Math.floor((mw - Ww.length) / vw)) : Ow -= Math.max(1, Math.floor((Ww.length - mw) * vw))
                  }
                  break
                }
              }
            }
        }
        return Kw.push(ww), Kw
      }(ww, dw).join("/* rr_split */")
    }
    let zw = 1;
    const ew = new RegExp("[^a-z0-9-_:]");

    function Gw() {
      return zw++
    }
    let Fw, Zw;
    const Xw = /^[^ \t\n\r\u000c]+/,
      Bw = /^[, \t\n\r\u000c]+/;
    const Lw = new WeakMap;

    function gw(ww, dw) {
      return dw && "" !== dw.trim() ? dd(ww, dw) : dw
    }

    function wd(ww) {
      return Boolean("svg" === ww.tagName || ww.ownerSVGElement)
    }

    function dd(ww, dw) {
      let xw = Lw.get(ww);
      if (xw || (xw = ww.createElement("a"), Lw.set(ww, xw)), dw) {
        if (dw.startsWith("blob:") || dw.startsWith("data:")) return dw
      } else dw = "";
      return xw.setAttribute("href", dw), xw.href
    }

    function xd(ww, dw, xw, sw) {
      return sw ? "src" === xw || "href" === xw && ("use" !== dw || "#" !== sw[0]) || "xlink:href" === xw && "#" !== sw[0] || "background" === xw && ["table", "td", "th"].includes(dw) ? gw(ww, sw) : "srcset" === xw ? function(ww, dw) {
        if ("" === dw.trim()) return dw;
        let xw = 0;

        function sw(ww) {
          let sw;
          const Kw = ww.exec(dw.substring(xw));
          return Kw ? (sw = Kw[0], xw += sw.length, sw) : ""
        }
        const Kw = [];
        for (; sw(Bw), !(xw >= dw.length);) {
          let ow = sw(Xw);
          if ("," === ow.slice(-1)) ow = gw(ww, ow.substring(0, ow.length - 1)), Kw.push(ow);
          else {
            let sw = "";
            ow = gw(ww, ow);
            let vw = !1;
            for (;;) {
              const ww = dw.charAt(xw);
              if ("" === ww) {
                Kw.push((ow + sw).trim());
                break
              }
              if (vw) ")" === ww && (vw = !1);
              else {
                if ("," === ww) {
                  xw += 1, Kw.push((ow + sw).trim());
                  break
                }
                "(" === ww && (vw = !0)
              }
              sw += ww, xw += 1
            }
          }
        }
        return Kw.join(", ")
      }(ww, sw) : "style" === xw ? uw(sw, dd(ww)) : "object" === dw && "data" === xw ? gw(ww, sw) : sw : sw
    }

    function sd(ww, dw, xw) {
      return ["video", "audio"].includes(ww) && "autoplay" === Tw(dw)
    }

    function Kd(ww, dw, xw) {
      if (!ww) return !1;
      if (ww.nodeType !== ww.ELEMENT_NODE) return !!xw && Kd(Vw.parentNode(ww), dw, xw);
      for (let sw = ww.classList.length; sw--;) {
        const xw = ww.classList[sw];
        if (dw.test(xw)) return !0
      }
      return !!xw && Kd(Vw.parentNode(ww), dw, xw)
    }

    function od(ww, dw, xw, sw) {
      let Kw;
      if (Iw(ww)) {
        if (Kw = ww, !Vw.childNodes(Kw).length) return !1
      } else {
        if (null === Vw.parentElement(ww)) return !1;
        Kw = Vw.parentElement(ww)
      }
      try {
        if ("string" === typeof dw) {
          if (sw) {
            if (Kw.closest(`.${dw}`)) return !0
          } else if (Kw.classList.contains(dw)) return !0
        } else if (Kd(Kw, dw, sw)) return !0;
        if (xw)
          if (sw) {
            if (Kw.closest(xw)) return !0
          } else if (Kw.matches(xw)) return !0
      } catch (ow) {}
      return !1
    }

    function vd(ww, dw) {
      const {
        doc: xw,
        mirror: sw,
        blockClass: Kw,
        blockSelector: ow,
        needsMask: vw,
        inlineStylesheet: Ow,
        maskInputOptions: Sw = {},
        maskTextFn: Cw,
        maskInputFn: Hw,
        dataURLOptions: bw = {},
        inlineImages: mw,
        recordCanvas: Dw,
        keepIframeSrcFn: Yw,
        newlyAddedElement: tw = !1,
        cssCaptured: Mw = !1
      } = dw, nw = function(ww, dw) {
        if (!dw.hasNode(ww)) return;
        const xw = dw.getId(ww);
        return 1 === xw ? void 0 : xw
      }(xw, sw);
      switch (ww.nodeType) {
        case ww.DOCUMENT_NODE:
          return "CSS1Compat" !== ww.compatMode ? {
            type: Ww.Document,
            childNodes: [],
            compatMode: ww.compatMode
          } : {
            type: Ww.Document,
            childNodes: []
          };
        case ww.DOCUMENT_TYPE_NODE:
          return {
            type: Ww.DocumentType, name: ww.name, publicId: ww.publicId, systemId: ww.systemId, rootId: nw
          };
        case ww.ELEMENT_NODE:
          return function(ww, dw) {
            const {
              doc: xw,
              blockClass: sw,
              blockSelector: Kw,
              inlineStylesheet: ow,
              maskInputOptions: vw = {},
              maskInputFn: Ow,
              dataURLOptions: Sw = {},
              inlineImages: Cw,
              recordCanvas: Hw,
              keepIframeSrcFn: bw,
              newlyAddedElement: mw = !1,
              rootId: Dw
            } = dw, Yw = function(ww, dw, xw) {
              try {
                if ("string" === typeof dw) {
                  if (ww.classList.contains(dw)) return !0
                } else
                  for (let xw = ww.classList.length; xw--;) {
                    const sw = ww.classList[xw];
                    if (dw.test(sw)) return !0
                  }
                if (xw) return ww.matches(xw)
              } catch (sw) {}
              return !1
            }(ww, sw, Kw), tw = function(ww) {
              if (ww instanceof HTMLFormElement) return "form";
              const dw = Tw(ww.tagName);
              return ew.test(dw) ? "div" : dw
            }(ww);
            let Mw = {};
            const nw = ww.attributes.length;
            for (let Ww = 0; Ww < nw; Ww++) {
              const dw = ww.attributes[Ww];
              sd(tw, dw.name, dw.value) || (Mw[dw.name] = xd(xw, tw, Tw(dw.name), dw.value))
            }
            if ("link" === tw && ow) {
              const dw = Array.from(xw.styleSheets).find((dw => dw.href === ww.href));
              let sw = null;
              dw && (sw = yw(dw)), sw && (delete Mw.rel, delete Mw.href, Mw._cssText = sw)
            }
            if ("style" === tw && ww.sheet) {
              let dw = yw(ww.sheet);
              dw && (ww.childNodes.length > 1 && (dw = Rw(dw, ww)), Mw._cssText = dw)
            }
            if (["input", "textarea", "select"].includes(tw)) {
              const dw = ww.value,
                xw = ww.checked;
              "radio" !== Mw.type && "checkbox" !== Mw.type && "submit" !== Mw.type && "button" !== Mw.type && dw ? Mw.value = pw({
                element: ww,
                type: iw(ww),
                tagName: tw,
                value: dw,
                maskInputOptions: vw,
                maskInputFn: Ow
              }) : xw && (Mw.checked = xw)
            }
            "option" === tw && (ww.selected && !vw.select ? Mw.selected = !0 : delete Mw.selected);
            "dialog" === tw && ww.open && (Mw.rr_open_mode = ww.matches("dialog:modal") ? "modal" : "non-modal");
            if ("canvas" === tw && Hw)
              if ("2d" === ww.__context)(function(ww) {
                const dw = ww.getContext("2d");
                if (!dw) return !0;
                for (let xw = 0; xw < ww.width; xw += 50)
                  for (let sw = 0; sw < ww.height; sw += 50) {
                    const Kw = dw.getImageData,
                      ow = Uw in Kw ? Kw[Uw] : Kw;
                    if (new Uint32Array(ow.call(dw, xw, sw, Math.min(50, ww.width - xw), Math.min(50, ww.height - sw)).data.buffer).some((ww => 0 !== ww))) return !1
                  }
                return !0
              })(ww) || (Mw.rr_dataURL = ww.toDataURL(Sw.type, Sw.quality));
              else if (!("__context" in ww)) {
              const dw = ww.toDataURL(Sw.type, Sw.quality),
                sw = xw.createElement("canvas");
              sw.width = ww.width, sw.height = ww.height;
              dw !== sw.toDataURL(Sw.type, Sw.quality) && (Mw.rr_dataURL = dw)
            }
            if ("img" === tw && Cw) {
              Fw || (Fw = xw.createElement("canvas"), Zw = Fw.getContext("2d"));
              const dw = ww,
                sw = dw.currentSrc || dw.getAttribute("src") || "<unknown-src>",
                Kw = dw.crossOrigin,
                ow = () => {
                  dw.removeEventListener("load", ow);
                  try {
                    Fw.width = dw.naturalWidth, Fw.height = dw.naturalHeight, Zw.drawImage(dw, 0, 0), Mw.rr_dataURL = Fw.toDataURL(Sw.type, Sw.quality)
                  } catch (ww) {
                    if ("anonymous" !== dw.crossOrigin) return dw.crossOrigin = "anonymous", void(dw.complete && 0 !== dw.naturalWidth ? ow() : dw.addEventListener("load", ow));
                    console.warn(`Cannot inline img src=${sw}! Error: ${ww}`)
                  }
                  "anonymous" === dw.crossOrigin && (Kw ? Mw.crossOrigin = Kw : dw.removeAttribute("crossorigin"))
                };
              dw.complete && 0 !== dw.naturalWidth ? ow() : dw.addEventListener("load", ow)
            }
            if (["audio", "video"].includes(tw)) {
              const dw = Mw;
              dw.rr_mediaState = ww.paused ? "paused" : "played", dw.rr_mediaCurrentTime = ww.currentTime, dw.rr_mediaPlaybackRate = ww.playbackRate, dw.rr_mediaMuted = ww.muted, dw.rr_mediaLoop = ww.loop, dw.rr_mediaVolume = ww.volume
            }
            mw || (ww.scrollLeft && (Mw.rr_scrollLeft = ww.scrollLeft), ww.scrollTop && (Mw.rr_scrollTop = ww.scrollTop));
            if (Yw) {
              const {
                width: dw,
                height: xw
              } = ww.getBoundingClientRect();
              Mw = {
                class: Mw.class,
                rr_width: `${dw}px`,
                rr_height: `${xw}px`
              }
            }
            "iframe" !== tw || bw(Mw.src) || (ww.contentDocument || (Mw.rr_src = Mw.src), delete Mw.src);
            let Vw;
            try {
              customElements.get(tw) && (Vw = !0)
            } catch (Iw) {}
            return {
              type: Ww.Element,
              tagName: tw,
              attributes: Mw,
              childNodes: [],
              isSVG: wd(ww) || void 0,
              needBlock: Yw,
              rootId: Dw,
              isCustom: Vw
            }
          }(ww, {
            doc: xw,
            blockClass: Kw,
            blockSelector: ow,
            inlineStylesheet: Ow,
            maskInputOptions: Sw,
            maskInputFn: Hw,
            dataURLOptions: bw,
            inlineImages: mw,
            recordCanvas: Dw,
            keepIframeSrcFn: Yw,
            newlyAddedElement: tw,
            rootId: nw
          });
        case ww.TEXT_NODE:
          return function(ww, dw) {
            const {
              needsMask: xw,
              maskTextFn: sw,
              rootId: Kw,
              cssCaptured: ow
            } = dw, vw = Vw.parentNode(ww), Ow = vw && vw.tagName;
            let Sw = "";
            const Cw = "STYLE" === Ow || void 0,
              Hw = "SCRIPT" === Ow || void 0;
            Hw ? Sw = "SCRIPT_PLACEHOLDER" : ow || (Sw = Vw.textContent(ww), Cw && Sw && (Sw = uw(Sw, dd(dw.doc))));
            !Cw && !Hw && Sw && xw && (Sw = sw ? sw(Sw, Vw.parentElement(ww)) : Sw.replace(/[\S]/g, "*"));
            return {
              type: Ww.Text,
              textContent: Sw || "",
              rootId: Kw
            }
          }(ww, {
            doc: xw,
            needsMask: vw,
            maskTextFn: Cw,
            rootId: nw,
            cssCaptured: Mw
          });
        case ww.CDATA_SECTION_NODE:
          return {
            type: Ww.CDATA, textContent: "", rootId: nw
          };
        case ww.COMMENT_NODE:
          return {
            type: Ww.Comment, textContent: Vw.textContent(ww) || "", rootId: nw
          };
        default:
          return !1
      }
    }

    function Od(ww) {
      return void 0 === ww || null === ww ? "" : ww.toLowerCase()
    }

    function Wd(ww) {
      return !0 === ww || "all" === ww ? {
        script: !0,
        comment: !0,
        headFavicon: !0,
        headWhitespace: !0,
        headMetaSocial: !0,
        headMetaRobots: !0,
        headMetaHttpEquiv: !0,
        headMetaVerification: !0,
        headMetaAuthorship: "all" === ww,
        headMetaDescKeywords: "all" === ww,
        headTitleMutations: "all" === ww
      } : ww || {}
    }

    function Sd(ww, dw) {
      const {
        doc: xw,
        mirror: sw,
        blockClass: Kw,
        blockSelector: ow,
        maskTextClass: vw,
        maskTextSelector: Ow,
        skipChild: Sw = !1,
        inlineStylesheet: Cw = !0,
        maskInputOptions: Hw = {},
        maskTextFn: bw,
        maskInputFn: mw,
        slimDOMOptions: Dw,
        dataURLOptions: Yw = {},
        inlineImages: tw = !1,
        recordCanvas: Mw = !1,
        onSerialize: nw,
        onIframeLoad: yw,
        iframeLoadTimeout: Ew = 5e3,
        onStylesheetLoad: fw,
        stylesheetLoadTimeout: Jw = 5e3,
        keepIframeSrcFn: pw = () => !1,
        newlyAddedElement: Tw = !1,
        cssCaptured: Uw = !1
      } = dw;
      let {
        needsMask: iw
      } = dw, {
        preserveWhiteSpace: Aw = !0
      } = dw;
      if (!iw) {
        iw = od(ww, vw, Ow, void 0 === iw)
      }
      const jw = vd(ww, {
        doc: xw,
        mirror: sw,
        blockClass: Kw,
        blockSelector: ow,
        needsMask: iw,
        inlineStylesheet: Cw,
        maskInputOptions: Hw,
        maskTextFn: bw,
        maskInputFn: mw,
        dataURLOptions: Yw,
        inlineImages: tw,
        recordCanvas: Mw,
        keepIframeSrcFn: pw,
        newlyAddedElement: Tw,
        cssCaptured: Uw
      });
      if (!jw) return console.warn(ww, "not serialized"), null;
      let hw;
      hw = sw.hasNode(ww) ? sw.getId(ww) : function(ww, dw) {
        if (dw.comment && ww.type === Ww.Comment) return !0;
        if (ww.type === Ww.Element) {
          if (dw.script && ("script" === ww.tagName || "link" === ww.tagName && ("preload" === ww.attributes.rel && "script" === ww.attributes.as || "modulepreload" === ww.attributes.rel) || "link" === ww.tagName && "prefetch" === ww.attributes.rel && "string" === typeof ww.attributes.href && "js" === aw(ww.attributes.href))) return !0;
          if (dw.headFavicon && ("link" === ww.tagName && "shortcut icon" === ww.attributes.rel || "meta" === ww.tagName && (Od(ww.attributes.name).match(/^msapplication-tile(image|color)$/) || "application-name" === Od(ww.attributes.name) || "icon" === Od(ww.attributes.rel) || "apple-touch-icon" === Od(ww.attributes.rel) || "shortcut icon" === Od(ww.attributes.rel)))) return !0;
          if ("meta" === ww.tagName) {
            if (dw.headMetaDescKeywords && Od(ww.attributes.name).match(/^description|keywords$/)) return !0;
            if (dw.headMetaSocial && (Od(ww.attributes.property).match(/^(og|twitter|fb):/) || Od(ww.attributes.name).match(/^(og|twitter):/) || "pinterest" === Od(ww.attributes.name))) return !0;
            if (dw.headMetaRobots && ("robots" === Od(ww.attributes.name) || "googlebot" === Od(ww.attributes.name) || "bingbot" === Od(ww.attributes.name))) return !0;
            if (dw.headMetaHttpEquiv && void 0 !== ww.attributes["http-equiv"]) return !0;
            if (dw.headMetaAuthorship && ("author" === Od(ww.attributes.name) || "generator" === Od(ww.attributes.name) || "framework" === Od(ww.attributes.name) || "publisher" === Od(ww.attributes.name) || "progid" === Od(ww.attributes.name) || Od(ww.attributes.property).match(/^article:/) || Od(ww.attributes.property).match(/^product:/))) return !0;
            if (dw.headMetaVerification && ("google-site-verification" === Od(ww.attributes.name) || "yandex-verification" === Od(ww.attributes.name) || "csrf-token" === Od(ww.attributes.name) || "p:domain_verify" === Od(ww.attributes.name) || "verify-v1" === Od(ww.attributes.name) || "verification" === Od(ww.attributes.name) || "shopify-checkout-api-token" === Od(ww.attributes.name))) return !0
          }
        }
        return !1
      }(jw, Dw) || !Aw && jw.type === Ww.Text && !jw.textContent.replace(/^\s+|\s+$/gm, "").length ? -2 : Gw();
      const qw = Object.assign(jw, {
        id: hw
      });
      if (sw.add(ww, qw), -2 === hw) return null;
      nw && nw(ww);
      let uw = !Sw;
      if (qw.type === Ww.Element) {
        uw = uw && !qw.needBlock, delete qw.needBlock;
        const dw = Vw.shadowRoot(ww);
        dw && Pw(dw) && (qw.isShadowHost = !0)
      }
      if ((qw.type === Ww.Document || qw.type === Ww.Element) && uw) {
        Dw.headWhitespace && qw.type === Ww.Element && "head" === qw.tagName && (Aw = !1);
        const dw = {
          doc: xw,
          mirror: sw,
          blockClass: Kw,
          blockSelector: ow,
          needsMask: iw,
          maskTextClass: vw,
          maskTextSelector: Ow,
          skipChild: Sw,
          inlineStylesheet: Cw,
          maskInputOptions: Hw,
          maskTextFn: bw,
          maskInputFn: mw,
          slimDOMOptions: Dw,
          dataURLOptions: Yw,
          inlineImages: tw,
          recordCanvas: Mw,
          preserveWhiteSpace: Aw,
          onSerialize: nw,
          onIframeLoad: yw,
          iframeLoadTimeout: Ew,
          onStylesheetLoad: fw,
          stylesheetLoadTimeout: Jw,
          keepIframeSrcFn: pw,
          cssCaptured: !1
        };
        if (qw.type === Ww.Element && "textarea" === qw.tagName && void 0 !== qw.attributes.value);
        else {
          qw.type === Ww.Element && void 0 !== qw.attributes._cssText && "string" === typeof qw.attributes._cssText && (dw.cssCaptured = !0);
          for (const xw of Array.from(Vw.childNodes(ww))) {
            const ww = Sd(xw, dw);
            ww && qw.childNodes.push(ww)
          }
        }
        let Nw = null;
        if (Iw(ww) && (Nw = Vw.shadowRoot(ww)))
          for (const ww of Array.from(Vw.childNodes(Nw))) {
            const xw = Sd(ww, dw);
            xw && (Pw(Nw) && (xw.isShadow = !0), qw.childNodes.push(xw))
          }
      }
      const rw = Vw.parentNode(ww);
      return rw && Nw(rw) && Pw(rw) && (qw.isShadow = !0), qw.type === Ww.Element && "iframe" === qw.tagName && function(ww, dw, xw) {
        const sw = ww.contentWindow;
        if (!sw) return;
        let Kw, ow = !1;
        try {
          Kw = sw.document.readyState
        } catch (Ow) {
          return
        }
        if ("complete" !== Kw) {
          const sw = setTimeout((() => {
            ow || (dw(), ow = !0)
          }), xw);
          return void ww.addEventListener("load", (() => {
            clearTimeout(sw), ow = !0, dw()
          }))
        }
        const vw = "about:blank";
        if (sw.location.href !== vw || ww.src === vw || "" === ww.src) return setTimeout(dw, 0), ww.addEventListener("load", dw);
        ww.addEventListener("load", dw)
      }(ww, (() => {
        const dw = ww.contentDocument;
        if (dw && yw) {
          const xw = Sd(dw, {
            doc: dw,
            mirror: sw,
            blockClass: Kw,
            blockSelector: ow,
            needsMask: iw,
            maskTextClass: vw,
            maskTextSelector: Ow,
            skipChild: !1,
            inlineStylesheet: Cw,
            maskInputOptions: Hw,
            maskTextFn: bw,
            maskInputFn: mw,
            slimDOMOptions: Dw,
            dataURLOptions: Yw,
            inlineImages: tw,
            recordCanvas: Mw,
            preserveWhiteSpace: Aw,
            onSerialize: nw,
            onIframeLoad: yw,
            iframeLoadTimeout: Ew,
            onStylesheetLoad: fw,
            stylesheetLoadTimeout: Jw,
            keepIframeSrcFn: pw
          });
          xw && yw(ww, xw)
        }
      }), Ew), qw.type === Ww.Element && "link" === qw.tagName && "string" === typeof qw.attributes.rel && ("stylesheet" === qw.attributes.rel || "preload" === qw.attributes.rel && "string" === typeof qw.attributes.href && "css" === aw(qw.attributes.href)) && function(ww, dw, xw) {
        let sw, Kw = !1;
        try {
          sw = ww.sheet
        } catch (vw) {
          return
        }
        if (sw) return;
        const ow = setTimeout((() => {
          Kw || (dw(), Kw = !0)
        }), xw);
        ww.addEventListener("load", (() => {
          clearTimeout(ow), Kw = !0, dw()
        }))
      }(ww, (() => {
        if (fw) {
          const dw = Sd(ww, {
            doc: xw,
            mirror: sw,
            blockClass: Kw,
            blockSelector: ow,
            needsMask: iw,
            maskTextClass: vw,
            maskTextSelector: Ow,
            skipChild: !1,
            inlineStylesheet: Cw,
            maskInputOptions: Hw,
            maskTextFn: bw,
            maskInputFn: mw,
            slimDOMOptions: Dw,
            dataURLOptions: Yw,
            inlineImages: tw,
            recordCanvas: Mw,
            preserveWhiteSpace: Aw,
            onSerialize: nw,
            onIframeLoad: yw,
            iframeLoadTimeout: Ew,
            onStylesheetLoad: fw,
            stylesheetLoadTimeout: Jw,
            keepIframeSrcFn: pw
          });
          dw && fw(ww, dw)
        }
      }), Jw), qw
    }
    const Cd = new RegExp(/(max|min)-device-(width|height)/.source, "g"),
      Hd = {
        postcssPlugin: "postcss-custom-selectors",
        prepare: () => ({
          postcssPlugin: "postcss-custom-selectors",
          AtRule: function(ww) {
            ww.params.match(Cd) && (ww.params = ww.params.replace(Cd, "$1-$2"))
          }
        })
      },
      bd = {
        postcssPlugin: "postcss-hover-classes",
        prepare: function() {
          const ww = [];
          return {
            Rule: function(dw) {
              -1 === ww.indexOf(dw) && (ww.push(dw), dw.selectors.forEach((function(ww) {
                ww.includes(":hover") && (dw.selector += ",\n" + ww.replace(/:hover/g, ".\\:hover"))
              })))
            }
          }
        }
      };

    function md(ww) {
      return ww && ww.__esModule && Object.prototype.hasOwnProperty.call(ww, "default") ? ww.default : ww
    }

    function Dd(ww) {
      if (ww.__esModule) return ww;
      var dw = ww.default;
      if ("function" == typeof dw) {
        var xw = function ww() {
          return this instanceof ww ? Reflect.construct(dw, arguments, this.constructor) : dw.apply(this, arguments)
        };
        xw.prototype = dw.prototype
      } else xw = {};
      return Object.defineProperty(xw, "__esModule", {
        value: !0
      }), Object.keys(ww).forEach((function(dw) {
        var sw = Object.getOwnPropertyDescriptor(ww, dw);
        Object.defineProperty(xw, dw, sw.get ? sw : {
          enumerable: !0,
          get: function() {
            return ww[dw]
          }
        })
      })), xw
    }
    var Yd, td = {
      exports: {}
    };

    function cd() {
      if (Yd) return td.exports;
      Yd = 1;
      var ww = String,
        dw = function() {
          return {
            isColorSupported: !1,
            reset: ww,
            bold: ww,
            dim: ww,
            italic: ww,
            underline: ww,
            inverse: ww,
            hidden: ww,
            strikethrough: ww,
            black: ww,
            red: ww,
            green: ww,
            yellow: ww,
            blue: ww,
            magenta: ww,
            cyan: ww,
            white: ww,
            gray: ww,
            bgBlack: ww,
            bgRed: ww,
            bgGreen: ww,
            bgYellow: ww,
            bgBlue: ww,
            bgMagenta: ww,
            bgCyan: ww,
            bgWhite: ww
          }
        };
      return td.exports = dw(), td.exports.createColors = dw, td.exports
    }
    const Md = Dd(Object.freeze(Object.defineProperty({
      __proto__: null,
      default: {}
    }, Symbol.toStringTag, {
      value: "Module"
    })));
    var nd, Vd;

    function Id() {
      if (Vd) return nd;
      Vd = 1;
      let ww = cd(),
        dw = Md;
      class xw extends Error {
        constructor(ww, dw, sw, Kw, ow, vw) {
          super(ww), this.name = "CssSyntaxError", this.reason = ww, ow && (this.file = ow), Kw && (this.source = Kw), vw && (this.plugin = vw), "undefined" !== typeof dw && "undefined" !== typeof sw && ("number" === typeof dw ? (this.line = dw, this.column = sw) : (this.line = dw.line, this.column = dw.column, this.endLine = sw.line, this.endColumn = sw.column)), this.setMessage(), Error.captureStackTrace && Error.captureStackTrace(this, xw)
        }
        setMessage() {
          this.message = this.plugin ? this.plugin + ": " : "", this.message += this.file ? this.file : "<css input>", "undefined" !== typeof this.line && (this.message += ":" + this.line + ":" + this.column), this.message += ": " + this.reason
        }
        showSourceCode(xw) {
          if (!this.source) return "";
          let sw = this.source;
          null == xw && (xw = ww.isColorSupported), dw && xw && (sw = dw(sw));
          let Kw, ow, vw = sw.split(/\r?\n/),
            Ow = Math.max(this.line - 3, 0),
            Ww = Math.min(this.line + 2, vw.length),
            Sw = String(Ww).length;
          if (xw) {
            let {
              bold: dw,
              gray: xw,
              red: sw
            } = ww.createColors(!0);
            Kw = ww => dw(sw(ww)), ow = ww => xw(ww)
          } else Kw = ow = ww => ww;
          return vw.slice(Ow, Ww).map(((ww, dw) => {
            let xw = Ow + 1 + dw,
              sw = " " + (" " + xw).slice(-Sw) + " | ";
            if (xw === this.line) {
              let dw = ow(sw.replace(/\d/g, " ")) + ww.slice(0, this.column - 1).replace(/[^\t]/g, " ");
              return Kw(">") + ow(sw) + ww + "\n " + dw + Kw("^")
            }
            return " " + ow(sw) + ww
          })).join("\n")
        }
        toString() {
          let ww = this.showSourceCode();
          return ww && (ww = "\n\n" + ww + "\n"), this.name + ": " + this.message + ww
        }
      }
      return nd = xw, xw.default = xw, nd
    }
    var Nd, Pd, yd, Ed, fd, Jd, pd, Td, Ud, Ad, jd, hd, qd, ud, rd, ld, kd, Qd, Rd, zd, ed, Gd, Fd, Zd, Xd, Bd, Ld, gd, wx, dx, xx, sx, Kx, ox, vx, Ox, Wx, Sx, Cx, Hx, bx, mx, Dx, Yx, tx, cx, Mx, nx, Vx, Ix, Nx, Px, yx, Ex = {};

    function fx() {
      return Nd || (Nd = 1, Ex.isClean = Symbol("isClean"), Ex.my = Symbol("my")), Ex
    }

    function Jx() {
      if (yd) return Pd;
      yd = 1;
      const ww = {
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
      class dw {
        constructor(ww) {
          this.builder = ww
        }
        atrule(ww, dw) {
          let xw = "@" + ww.name,
            sw = ww.params ? this.rawValue(ww, "params") : "";
          if ("undefined" !== typeof ww.raws.afterName ? xw += ww.raws.afterName : sw && (xw += " "), ww.nodes) this.block(ww, xw + sw);
          else {
            let Kw = (ww.raws.between || "") + (dw ? ";" : "");
            this.builder(xw + sw + Kw, ww)
          }
        }
        beforeAfter(ww, dw) {
          let xw;
          xw = "decl" === ww.type ? this.raw(ww, null, "beforeDecl") : "comment" === ww.type ? this.raw(ww, null, "beforeComment") : "before" === dw ? this.raw(ww, null, "beforeRule") : this.raw(ww, null, "beforeClose");
          let sw = ww.parent,
            Kw = 0;
          for (; sw && "root" !== sw.type;) Kw += 1, sw = sw.parent;
          if (xw.includes("\n")) {
            let dw = this.raw(ww, null, "indent");
            if (dw.length)
              for (let ww = 0; ww < Kw; ww++) xw += dw
          }
          return xw
        }
        block(ww, dw) {
          let xw, sw = this.raw(ww, "between", "beforeOpen");
          this.builder(dw + sw + "{", ww, "start"), ww.nodes && ww.nodes.length ? (this.body(ww), xw = this.raw(ww, "after")) : xw = this.raw(ww, "after", "emptyBody"), xw && this.builder(xw), this.builder("}", ww, "end")
        }
        body(ww) {
          let dw = ww.nodes.length - 1;
          for (; dw > 0 && "comment" === ww.nodes[dw].type;) dw -= 1;
          let xw = this.raw(ww, "semicolon");
          for (let sw = 0; sw < ww.nodes.length; sw++) {
            let Kw = ww.nodes[sw],
              ow = this.raw(Kw, "before");
            ow && this.builder(ow), this.stringify(Kw, dw !== sw || xw)
          }
        }
        comment(ww) {
          let dw = this.raw(ww, "left", "commentLeft"),
            xw = this.raw(ww, "right", "commentRight");
          this.builder("/*" + dw + ww.text + xw + "*/", ww)
        }
        decl(ww, dw) {
          let xw = this.raw(ww, "between", "colon"),
            sw = ww.prop + xw + this.rawValue(ww, "value");
          ww.important && (sw += ww.raws.important || " !important"), dw && (sw += ";"), this.builder(sw, ww)
        }
        document(ww) {
          this.body(ww)
        }
        raw(dw, xw, sw) {
          let Kw;
          if (sw || (sw = xw), xw && (Kw = dw.raws[xw], "undefined" !== typeof Kw)) return Kw;
          let ow = dw.parent;
          if ("before" === sw) {
            if (!ow || "root" === ow.type && ow.first === dw) return "";
            if (ow && "document" === ow.type) return ""
          }
          if (!ow) return ww[sw];
          let vw = dw.root();
          if (vw.rawCache || (vw.rawCache = {}), "undefined" !== typeof vw.rawCache[sw]) return vw.rawCache[sw];
          if ("before" === sw || "after" === sw) return this.beforeAfter(dw, sw);
          {
            let ww = "raw" + ((Ow = sw)[0].toUpperCase() + Ow.slice(1));
            this[ww] ? Kw = this[ww](vw, dw) : vw.walk((ww => {
              if (Kw = ww.raws[xw], "undefined" !== typeof Kw) return !1
            }))
          }
          var Ow;
          return "undefined" === typeof Kw && (Kw = ww[sw]), vw.rawCache[sw] = Kw, Kw
        }
        rawBeforeClose(ww) {
          let dw;
          return ww.walk((ww => {
            if (ww.nodes && ww.nodes.length > 0 && "undefined" !== typeof ww.raws.after) return dw = ww.raws.after, dw.includes("\n") && (dw = dw.replace(/[^\n]+$/, "")), !1
          })), dw && (dw = dw.replace(/\S/g, "")), dw
        }
        rawBeforeComment(ww, dw) {
          let xw;
          return ww.walkComments((ww => {
            if ("undefined" !== typeof ww.raws.before) return xw = ww.raws.before, xw.includes("\n") && (xw = xw.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof xw ? xw = this.raw(dw, null, "beforeDecl") : xw && (xw = xw.replace(/\S/g, "")), xw
        }
        rawBeforeDecl(ww, dw) {
          let xw;
          return ww.walkDecls((ww => {
            if ("undefined" !== typeof ww.raws.before) return xw = ww.raws.before, xw.includes("\n") && (xw = xw.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof xw ? xw = this.raw(dw, null, "beforeRule") : xw && (xw = xw.replace(/\S/g, "")), xw
        }
        rawBeforeOpen(ww) {
          let dw;
          return ww.walk((ww => {
            if ("decl" !== ww.type && (dw = ww.raws.between, "undefined" !== typeof dw)) return !1
          })), dw
        }
        rawBeforeRule(ww) {
          let dw;
          return ww.walk((xw => {
            if (xw.nodes && (xw.parent !== ww || ww.first !== xw) && "undefined" !== typeof xw.raws.before) return dw = xw.raws.before, dw.includes("\n") && (dw = dw.replace(/[^\n]+$/, "")), !1
          })), dw && (dw = dw.replace(/\S/g, "")), dw
        }
        rawColon(ww) {
          let dw;
          return ww.walkDecls((ww => {
            if ("undefined" !== typeof ww.raws.between) return dw = ww.raws.between.replace(/[^\s:]/g, ""), !1
          })), dw
        }
        rawEmptyBody(ww) {
          let dw;
          return ww.walk((ww => {
            if (ww.nodes && 0 === ww.nodes.length && (dw = ww.raws.after, "undefined" !== typeof dw)) return !1
          })), dw
        }
        rawIndent(ww) {
          if (ww.raws.indent) return ww.raws.indent;
          let dw;
          return ww.walk((xw => {
            let sw = xw.parent;
            if (sw && sw !== ww && sw.parent && sw.parent === ww && "undefined" !== typeof xw.raws.before) {
              let ww = xw.raws.before.split("\n");
              return dw = ww[ww.length - 1], dw = dw.replace(/\S/g, ""), !1
            }
          })), dw
        }
        rawSemicolon(ww) {
          let dw;
          return ww.walk((ww => {
            if (ww.nodes && ww.nodes.length && "decl" === ww.last.type && (dw = ww.raws.semicolon, "undefined" !== typeof dw)) return !1
          })), dw
        }
        rawValue(ww, dw) {
          let xw = ww[dw],
            sw = ww.raws[dw];
          return sw && sw.value === xw ? sw.raw : xw
        }
        root(ww) {
          this.body(ww), ww.raws.after && this.builder(ww.raws.after)
        }
        rule(ww) {
          this.block(ww, this.rawValue(ww, "selector")), ww.raws.ownSemicolon && this.builder(ww.raws.ownSemicolon, ww, "end")
        }
        stringify(ww, dw) {
          if (!this[ww.type]) throw new Error("Unknown AST node type " + ww.type + ". Maybe you need to change PostCSS stringifier.");
          this[ww.type](ww, dw)
        }
      }
      return Pd = dw, dw.default = dw, Pd
    }

    function px() {
      if (fd) return Ed;
      fd = 1;
      let ww = Jx();

      function dw(dw, xw) {
        new ww(xw).stringify(dw)
      }
      return Ed = dw, dw.default = dw, Ed
    }

    function Tx() {
      if (pd) return Jd;
      pd = 1;
      let {
        isClean: ww,
        my: dw
      } = fx(), xw = Id(), sw = Jx(), Kw = px();

      function ow(ww, dw) {
        let xw = new ww.constructor;
        for (let sw in ww) {
          if (!Object.prototype.hasOwnProperty.call(ww, sw)) continue;
          if ("proxyCache" === sw) continue;
          let Kw = ww[sw],
            vw = typeof Kw;
          "parent" === sw && "object" === vw ? dw && (xw[sw] = dw) : "source" === sw ? xw[sw] = Kw : Array.isArray(Kw) ? xw[sw] = Kw.map((ww => ow(ww, xw))) : ("object" === vw && null !== Kw && (Kw = ow(Kw)), xw[sw] = Kw)
        }
        return xw
      }
      class vw {
        constructor() {
          let xw = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          this.raws = {}, this[ww] = !1, this[dw] = !0;
          for (let ww in xw)
            if ("nodes" === ww) {
              this.nodes = [];
              for (let dw of xw[ww]) "function" === typeof dw.clone ? this.append(dw.clone()) : this.append(dw)
            } else this[ww] = xw[ww]
        }
        addToError(ww) {
          if (ww.postcssNode = this, ww.stack && this.source && /\n\s{4}at /.test(ww.stack)) {
            let dw = this.source;
            ww.stack = ww.stack.replace(/\n\s{4}at /, `$&${dw.input.from}:${dw.start.line}:${dw.start.column}$&`)
          }
          return ww
        }
        after(ww) {
          return this.parent.insertAfter(this, ww), this
        }
        assign() {
          let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          for (let dw in ww) this[dw] = ww[dw];
          return this
        }
        before(ww) {
          return this.parent.insertBefore(this, ww), this
        }
        cleanRaws(ww) {
          delete this.raws.before, delete this.raws.after, ww || delete this.raws.between
        }
        clone() {
          let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            dw = ow(this);
          for (let xw in ww) dw[xw] = ww[xw];
          return dw
        }
        cloneAfter() {
          let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            dw = this.clone(ww);
          return this.parent.insertAfter(this, dw), dw
        }
        cloneBefore() {
          let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            dw = this.clone(ww);
          return this.parent.insertBefore(this, dw), dw
        }
        error(ww) {
          let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.source) {
            let {
              end: xw,
              start: sw
            } = this.rangeBy(dw);
            return this.source.input.error(ww, {
              column: sw.column,
              line: sw.line
            }, {
              column: xw.column,
              line: xw.line
            }, dw)
          }
          return new xw(ww)
        }
        getProxyProcessor() {
          return {
            get: (ww, dw) => "proxyOf" === dw ? ww : "root" === dw ? () => ww.root().toProxy() : ww[dw],
            set: (ww, dw, xw) => (ww[dw] === xw || (ww[dw] = xw, "prop" !== dw && "value" !== dw && "name" !== dw && "params" !== dw && "important" !== dw && "text" !== dw || ww.markDirty()), !0)
          }
        }
        markDirty() {
          if (this[ww]) {
            this[ww] = !1;
            let dw = this;
            for (; dw = dw.parent;) dw[ww] = !1
          }
        }
        next() {
          if (!this.parent) return;
          let ww = this.parent.index(this);
          return this.parent.nodes[ww + 1]
        }
        positionBy(ww, dw) {
          let xw = this.source.start;
          if (ww.index) xw = this.positionInside(ww.index, dw);
          else if (ww.word) {
            let sw = (dw = this.toString()).indexOf(ww.word); - 1 !== sw && (xw = this.positionInside(sw, dw))
          }
          return xw
        }
        positionInside(ww, dw) {
          let xw = dw || this.toString(),
            sw = this.source.start.column,
            Kw = this.source.start.line;
          for (let ow = 0; ow < ww; ow++) "\n" === xw[ow] ? (sw = 1, Kw += 1) : sw += 1;
          return {
            column: sw,
            line: Kw
          }
        }
        prev() {
          if (!this.parent) return;
          let ww = this.parent.index(this);
          return this.parent.nodes[ww - 1]
        }
        rangeBy(ww) {
          let dw = {
              column: this.source.start.column,
              line: this.source.start.line
            },
            xw = this.source.end ? {
              column: this.source.end.column + 1,
              line: this.source.end.line
            } : {
              column: dw.column + 1,
              line: dw.line
            };
          if (ww.word) {
            let sw = this.toString(),
              Kw = sw.indexOf(ww.word); - 1 !== Kw && (dw = this.positionInside(Kw, sw), xw = this.positionInside(Kw + ww.word.length, sw))
          } else ww.start ? dw = {
            column: ww.start.column,
            line: ww.start.line
          } : ww.index && (dw = this.positionInside(ww.index)), ww.end ? xw = {
            column: ww.end.column,
            line: ww.end.line
          } : "number" === typeof ww.endIndex ? xw = this.positionInside(ww.endIndex) : ww.index && (xw = this.positionInside(ww.index + 1));
          return (xw.line < dw.line || xw.line === dw.line && xw.column <= dw.column) && (xw = {
            column: dw.column + 1,
            line: dw.line
          }), {
            end: xw,
            start: dw
          }
        }
        raw(ww, dw) {
          return (new sw).raw(this, ww, dw)
        }
        remove() {
          return this.parent && this.parent.removeChild(this), this.parent = void 0, this
        }
        replaceWith() {
          if (this.parent) {
            let sw = this,
              Kw = !1;
            for (var ww = arguments.length, dw = new Array(ww), xw = 0; xw < ww; xw++) dw[xw] = arguments[xw];
            for (let ww of dw) ww === this ? Kw = !0 : Kw ? (this.parent.insertAfter(sw, ww), sw = ww) : this.parent.insertBefore(sw, ww);
            Kw || this.remove()
          }
          return this
        }
        root() {
          let ww = this;
          for (; ww.parent && "document" !== ww.parent.type;) ww = ww.parent;
          return ww
        }
        toJSON(ww, dw) {
          let xw = {},
            sw = null == dw;
          dw = dw || new Map;
          let Kw = 0;
          for (let ow in this) {
            if (!Object.prototype.hasOwnProperty.call(this, ow)) continue;
            if ("parent" === ow || "proxyCache" === ow) continue;
            let ww = this[ow];
            if (Array.isArray(ww)) xw[ow] = ww.map((ww => "object" === typeof ww && ww.toJSON ? ww.toJSON(null, dw) : ww));
            else if ("object" === typeof ww && ww.toJSON) xw[ow] = ww.toJSON(null, dw);
            else if ("source" === ow) {
              let sw = dw.get(ww.input);
              null == sw && (sw = Kw, dw.set(ww.input, Kw), Kw++), xw[ow] = {
                end: ww.end,
                inputId: sw,
                start: ww.start
              }
            } else xw[ow] = ww
          }
          return sw && (xw.inputs = [...dw.keys()].map((ww => ww.toJSON()))), xw
        }
        toProxy() {
          return this.proxyCache || (this.proxyCache = new Proxy(this, this.getProxyProcessor())), this.proxyCache
        }
        toString() {
          let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Kw;
          ww.stringify && (ww = ww.stringify);
          let dw = "";
          return ww(this, (ww => {
            dw += ww
          })), dw
        }
        warn(ww, dw, xw) {
          let sw = {
            node: this
          };
          for (let Kw in xw) sw[Kw] = xw[Kw];
          return ww.warn(dw, sw)
        }
        get proxyOf() {
          return this
        }
      }
      return Jd = vw, vw.default = vw, Jd
    }

    function Ux() {
      if (Ud) return Td;
      Ud = 1;
      let ww = Tx();
      class dw extends ww {
        constructor(ww) {
          ww && "undefined" !== typeof ww.value && "string" !== typeof ww.value && (ww = {
            ...ww,
            value: String(ww.value)
          }), super(ww), this.type = "decl"
        }
        get variable() {
          return this.prop.startsWith("--") || "$" === this.prop[0]
        }
      }
      return Td = dw, dw.default = dw, Td
    }

    function ix() {
      if (jd) return Ad;
      jd = 1;
      return Ad = {
        nanoid: function() {
          let ww = "",
            dw = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 21;
          for (; dw--;) ww += "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict" [64 * Math.random() | 0];
          return ww
        },
        customAlphabet: function(ww) {
          let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 21;
          return function() {
            let xw = "",
              sw = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : dw;
            for (; sw--;) xw += ww[Math.random() * ww.length | 0];
            return xw
          }
        }
      }, Ad
    }

    function ax() {
      if (qd) return hd;
      qd = 1;
      let {
        SourceMapConsumer: ww,
        SourceMapGenerator: dw
      } = Md, {
        existsSync: xw,
        readFileSync: sw
      } = Md, {
        dirname: Kw,
        join: ow
      } = Md;
      class vw {
        constructor(ww, dw) {
          if (!1 === dw.map) return;
          this.loadAnnotation(ww), this.inline = this.startWith(this.annotation, "data:");
          let xw = dw.map ? dw.map.prev : void 0,
            sw = this.loadMap(dw.from, xw);
          !this.mapFile && dw.from && (this.mapFile = dw.from), this.mapFile && (this.root = Kw(this.mapFile)), sw && (this.text = sw)
        }
        consumer() {
          return this.consumerCache || (this.consumerCache = new ww(this.text)), this.consumerCache
        }
        decodeInline(ww) {
          if (/^data:application\/json;charset=utf-?8,/.test(ww) || /^data:application\/json,/.test(ww)) return decodeURIComponent(ww.substr(RegExp.lastMatch.length));
          if (/^data:application\/json;charset=utf-?8;base64,/.test(ww) || /^data:application\/json;base64,/.test(ww)) return dw = ww.substr(RegExp.lastMatch.length), Buffer ? Buffer.from(dw, "base64").toString() : window.atob(dw);
          var dw;
          let xw = ww.match(/data:application\/json;([^,]+),/)[1];
          throw new Error("Unsupported source map encoding " + xw)
        }
        getAnnotationURL(ww) {
          return ww.replace(/^\/\*\s*# sourceMappingURL=/, "").trim()
        }
        isMap(ww) {
          return "object" === typeof ww && ("string" === typeof ww.mappings || "string" === typeof ww._mappings || Array.isArray(ww.sections))
        }
        loadAnnotation(ww) {
          let dw = ww.match(/\/\*\s*# sourceMappingURL=/gm);
          if (!dw) return;
          let xw = ww.lastIndexOf(dw.pop()),
            sw = ww.indexOf("*/", xw);
          xw > -1 && sw > -1 && (this.annotation = this.getAnnotationURL(ww.substring(xw, sw)))
        }
        loadFile(ww) {
          if (this.root = Kw(ww), xw(ww)) return this.mapFile = ww, sw(ww, "utf-8").toString().trim()
        }
        loadMap(xw, sw) {
          if (!1 === sw) return !1;
          if (sw) {
            if ("string" === typeof sw) return sw;
            if ("function" !== typeof sw) {
              if (sw instanceof ww) return dw.fromSourceMap(sw).toString();
              if (sw instanceof dw) return sw.toString();
              if (this.isMap(sw)) return JSON.stringify(sw);
              throw new Error("Unsupported previous source map format: " + sw.toString())
            } {
              let ww = sw(xw);
              if (ww) {
                let dw = this.loadFile(ww);
                if (!dw) throw new Error("Unable to load previous source map: " + ww.toString());
                return dw
              }
            }
          } else {
            if (this.inline) return this.decodeInline(this.annotation);
            if (this.annotation) {
              let ww = this.annotation;
              return xw && (ww = ow(Kw(xw), ww)), this.loadFile(ww)
            }
          }
        }
        startWith(ww, dw) {
          return !!ww && ww.substr(0, dw.length) === dw
        }
        withContent() {
          return !!(this.consumer().sourcesContent && this.consumer().sourcesContent.length > 0)
        }
      }
      return hd = vw, vw.default = vw, hd
    }

    function Ax() {
      if (rd) return ud;
      rd = 1;
      let {
        SourceMapConsumer: ww,
        SourceMapGenerator: dw
      } = Md, {
        fileURLToPath: xw,
        pathToFileURL: sw
      } = Md, {
        isAbsolute: Kw,
        resolve: ow
      } = Md, {
        nanoid: vw
      } = ix(), Ow = Md, Ww = Id(), Sw = ax(), Cw = Symbol("fromOffsetCache"), Hw = Boolean(ww && dw), bw = Boolean(ow && Kw);
      class mw {
        constructor(ww) {
          let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (null === ww || "undefined" === typeof ww || "object" === typeof ww && !ww.toString) throw new Error(`PostCSS received ${ww} instead of CSS string`);
          if (this.css = ww.toString(), "\ufeff" === this.css[0] || "\ufffe" === this.css[0] ? (this.hasBOM = !0, this.css = this.css.slice(1)) : this.hasBOM = !1, dw.from && (!bw || /^\w+:\/\//.test(dw.from) || Kw(dw.from) ? this.file = dw.from : this.file = ow(dw.from)), bw && Hw) {
            let ww = new Sw(this.css, dw);
            if (ww.text) {
              this.map = ww;
              let dw = ww.consumer().file;
              !this.file && dw && (this.file = this.mapResolve(dw))
            }
          }
          this.file || (this.id = "<input css " + vw(6) + ">"), this.map && (this.map.file = this.from)
        }
        error(ww, dw, xw) {
          let Kw, ow, vw, Ow = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
          if (dw && "object" === typeof dw) {
            let ww = dw,
              sw = xw;
            if ("number" === typeof ww.offset) {
              let sw = this.fromOffset(ww.offset);
              dw = sw.line, xw = sw.col
            } else dw = ww.line, xw = ww.column;
            if ("number" === typeof sw.offset) {
              let ww = this.fromOffset(sw.offset);
              ow = ww.line, vw = ww.col
            } else ow = sw.line, vw = sw.column
          } else if (!xw) {
            let ww = this.fromOffset(dw);
            dw = ww.line, xw = ww.col
          }
          let Sw = this.origin(dw, xw, ow, vw);
          return Kw = Sw ? new Ww(ww, void 0 === Sw.endLine ? Sw.line : {
            column: Sw.column,
            line: Sw.line
          }, void 0 === Sw.endLine ? Sw.column : {
            column: Sw.endColumn,
            line: Sw.endLine
          }, Sw.source, Sw.file, Ow.plugin) : new Ww(ww, void 0 === ow ? dw : {
            column: xw,
            line: dw
          }, void 0 === ow ? xw : {
            column: vw,
            line: ow
          }, this.css, this.file, Ow.plugin), Kw.input = {
            column: xw,
            endColumn: vw,
            endLine: ow,
            line: dw,
            source: this.css
          }, this.file && (sw && (Kw.input.url = sw(this.file).toString()), Kw.input.file = this.file), Kw
        }
        fromOffset(ww) {
          let dw, xw;
          if (this[Cw]) xw = this[Cw];
          else {
            let ww = this.css.split("\n");
            xw = new Array(ww.length);
            let dw = 0;
            for (let sw = 0, Kw = ww.length; sw < Kw; sw++) xw[sw] = dw, dw += ww[sw].length + 1;
            this[Cw] = xw
          }
          dw = xw[xw.length - 1];
          let sw = 0;
          if (ww >= dw) sw = xw.length - 1;
          else {
            let dw, Kw = xw.length - 2;
            for (; sw < Kw;)
              if (dw = sw + (Kw - sw >> 1), ww < xw[dw]) Kw = dw - 1;
              else {
                if (!(ww >= xw[dw + 1])) {
                  sw = dw;
                  break
                }
                sw = dw + 1
              }
          }
          return {
            col: ww - xw[sw] + 1,
            line: sw + 1
          }
        }
        mapResolve(ww) {
          return /^\w+:\/\//.test(ww) ? ww : ow(this.map.consumer().sourceRoot || this.map.root || ".", ww)
        }
        origin(ww, dw, ow, vw) {
          if (!this.map) return !1;
          let Ow, Ww, Sw = this.map.consumer(),
            Cw = Sw.originalPositionFor({
              column: dw,
              line: ww
            });
          if (!Cw.source) return !1;
          "number" === typeof ow && (Ow = Sw.originalPositionFor({
            column: vw,
            line: ow
          })), Ww = Kw(Cw.source) ? sw(Cw.source) : new URL(Cw.source, this.map.consumer().sourceRoot || sw(this.map.mapFile));
          let Hw = {
            column: Cw.column,
            endColumn: Ow && Ow.column,
            endLine: Ow && Ow.line,
            line: Cw.line,
            url: Ww.toString()
          };
          if ("file:" === Ww.protocol) {
            if (!xw) throw new Error("file: protocol is not available in this PostCSS build");
            Hw.file = xw(Ww)
          }
          let bw = Sw.sourceContentFor(Cw.source);
          return bw && (Hw.source = bw), Hw
        }
        toJSON() {
          let ww = {};
          for (let dw of ["hasBOM", "css", "file", "id"]) null != this[dw] && (ww[dw] = this[dw]);
          return this.map && (ww.map = {
            ...this.map
          }, ww.map.consumerCache && (ww.map.consumerCache = void 0)), ww
        }
        get from() {
          return this.file || this.id
        }
      }
      return ud = mw, mw.default = mw, Ow && Ow.registerInput && Ow.registerInput(mw), ud
    }

    function jx() {
      if (kd) return ld;
      kd = 1;
      let {
        SourceMapConsumer: ww,
        SourceMapGenerator: dw
      } = Md, {
        dirname: xw,
        relative: sw,
        resolve: Kw,
        sep: ow
      } = Md, {
        pathToFileURL: vw
      } = Md, Ow = Ax(), Ww = Boolean(ww && dw), Sw = Boolean(xw && Kw && sw && ow);
      return ld = class {
        constructor(ww, dw, xw, sw) {
          this.stringify = ww, this.mapOpts = xw.map || {}, this.root = dw, this.opts = xw, this.css = sw, this.originalCSS = sw, this.usesFileUrls = !this.mapOpts.from && this.mapOpts.absolute, this.memoizedFileURLs = new Map, this.memoizedPaths = new Map, this.memoizedURLs = new Map
        }
        addAnnotation() {
          let ww;
          ww = this.isInline() ? "data:application/json;base64," + this.toBase64(this.map.toString()) : "string" === typeof this.mapOpts.annotation ? this.mapOpts.annotation : "function" === typeof this.mapOpts.annotation ? this.mapOpts.annotation(this.opts.to, this.root) : this.outputFile() + ".map";
          let dw = "\n";
          this.css.includes("\r\n") && (dw = "\r\n"), this.css += dw + "/*# sourceMappingURL=" + ww + " */"
        }
        applyPrevMaps() {
          for (let dw of this.previous()) {
            let sw, Kw = this.toUrl(this.path(dw.file)),
              ow = dw.root || xw(dw.file);
            !1 === this.mapOpts.sourcesContent ? (sw = new ww(dw.text), sw.sourcesContent && (sw.sourcesContent = null)) : sw = dw.consumer(), this.map.applySourceMap(sw, Kw, this.toUrl(this.path(ow)))
          }
        }
        clearAnnotation() {
          if (!1 !== this.mapOpts.annotation)
            if (this.root) {
              let ww;
              for (let dw = this.root.nodes.length - 1; dw >= 0; dw--) ww = this.root.nodes[dw], "comment" === ww.type && 0 === ww.text.indexOf("# sourceMappingURL=") && this.root.removeChild(dw)
            } else this.css && (this.css = this.css.replace(/\n*?\/\*#[\S\s]*?\*\/$/gm, ""))
        }
        generate() {
          if (this.clearAnnotation(), Sw && Ww && this.isMap()) return this.generateMap();
          {
            let ww = "";
            return this.stringify(this.root, (dw => {
              ww += dw
            })), [ww]
          }
        }
        generateMap() {
          if (this.root) this.generateString();
          else if (1 === this.previous().length) {
            let ww = this.previous()[0].consumer();
            ww.file = this.outputFile(), this.map = dw.fromSourceMap(ww, {
              ignoreInvalidMapping: !0
            })
          } else this.map = new dw({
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
          this.css = "", this.map = new dw({
            file: this.outputFile(),
            ignoreInvalidMapping: !0
          });
          let ww, xw, sw = 1,
            Kw = 1,
            ow = "<no source>",
            vw = {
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
          this.stringify(this.root, ((dw, Ow, Ww) => {
            if (this.css += dw, Ow && "end" !== Ww && (vw.generated.line = sw, vw.generated.column = Kw - 1, Ow.source && Ow.source.start ? (vw.source = this.sourcePath(Ow), vw.original.line = Ow.source.start.line, vw.original.column = Ow.source.start.column - 1, this.map.addMapping(vw)) : (vw.source = ow, vw.original.line = 1, vw.original.column = 0, this.map.addMapping(vw))), ww = dw.match(/\n/g), ww ? (sw += ww.length, xw = dw.lastIndexOf("\n"), Kw = dw.length - xw) : Kw += dw.length, Ow && "start" !== Ww) {
              let ww = Ow.parent || {
                raws: {}
              };
              ("decl" === Ow.type || "atrule" === Ow.type && !Ow.nodes) && Ow === ww.last && !ww.raws.semicolon || (Ow.source && Ow.source.end ? (vw.source = this.sourcePath(Ow), vw.original.line = Ow.source.end.line, vw.original.column = Ow.source.end.column - 1, vw.generated.line = sw, vw.generated.column = Kw - 2, this.map.addMapping(vw)) : (vw.source = ow, vw.original.line = 1, vw.original.column = 0, vw.generated.line = sw, vw.generated.column = Kw - 1, this.map.addMapping(vw)))
            }
          }))
        }
        isAnnotation() {
          return !!this.isInline() || ("undefined" !== typeof this.mapOpts.annotation ? this.mapOpts.annotation : !this.previous().length || this.previous().some((ww => ww.annotation)))
        }
        isInline() {
          if ("undefined" !== typeof this.mapOpts.inline) return this.mapOpts.inline;
          let ww = this.mapOpts.annotation;
          return ("undefined" === typeof ww || !0 === ww) && (!this.previous().length || this.previous().some((ww => ww.inline)))
        }
        isMap() {
          return "undefined" !== typeof this.opts.map ? !!this.opts.map : this.previous().length > 0
        }
        isSourcesContent() {
          return "undefined" !== typeof this.mapOpts.sourcesContent ? this.mapOpts.sourcesContent : !this.previous().length || this.previous().some((ww => ww.withContent()))
        }
        outputFile() {
          return this.opts.to ? this.path(this.opts.to) : this.opts.from ? this.path(this.opts.from) : "to.css"
        }
        path(ww) {
          if (this.mapOpts.absolute) return ww;
          if (60 === ww.charCodeAt(0)) return ww;
          if (/^\w+:\/\//.test(ww)) return ww;
          let dw = this.memoizedPaths.get(ww);
          if (dw) return dw;
          let ow = this.opts.to ? xw(this.opts.to) : ".";
          "string" === typeof this.mapOpts.annotation && (ow = xw(Kw(ow, this.mapOpts.annotation)));
          let vw = sw(ow, ww);
          return this.memoizedPaths.set(ww, vw), vw
        }
        previous() {
          if (!this.previousMaps)
            if (this.previousMaps = [], this.root) this.root.walk((ww => {
              if (ww.source && ww.source.input.map) {
                let dw = ww.source.input.map;
                this.previousMaps.includes(dw) || this.previousMaps.push(dw)
              }
            }));
            else {
              let ww = new Ow(this.originalCSS, this.opts);
              ww.map && this.previousMaps.push(ww.map)
            } return this.previousMaps
        }
        setSourcesContent() {
          let ww = {};
          if (this.root) this.root.walk((dw => {
            if (dw.source) {
              let xw = dw.source.input.from;
              if (xw && !ww[xw]) {
                ww[xw] = !0;
                let sw = this.usesFileUrls ? this.toFileUrl(xw) : this.toUrl(this.path(xw));
                this.map.setSourceContent(sw, dw.source.input.css)
              }
            }
          }));
          else if (this.css) {
            let ww = this.opts.from ? this.toUrl(this.path(this.opts.from)) : "<no source>";
            this.map.setSourceContent(ww, this.css)
          }
        }
        sourcePath(ww) {
          return this.mapOpts.from ? this.toUrl(this.mapOpts.from) : this.usesFileUrls ? this.toFileUrl(ww.source.input.from) : this.toUrl(this.path(ww.source.input.from))
        }
        toBase64(ww) {
          return Buffer ? Buffer.from(ww).toString("base64") : window.btoa(unescape(encodeURIComponent(ww)))
        }
        toFileUrl(ww) {
          let dw = this.memoizedFileURLs.get(ww);
          if (dw) return dw;
          if (vw) {
            let dw = vw(ww).toString();
            return this.memoizedFileURLs.set(ww, dw), dw
          }
          throw new Error("`map.absolute` option is not available in this PostCSS build")
        }
        toUrl(ww) {
          let dw = this.memoizedURLs.get(ww);
          if (dw) return dw;
          "\\" === ow && (ww = ww.replace(/\\/g, "/"));
          let xw = encodeURI(ww).replace(/[#?]/g, encodeURIComponent);
          return this.memoizedURLs.set(ww, xw), xw
        }
      }
    }

    function hx() {
      if (Rd) return Qd;
      Rd = 1;
      let ww = Tx();
      class dw extends ww {
        constructor(ww) {
          super(ww), this.type = "comment"
        }
      }
      return Qd = dw, dw.default = dw, Qd
    }

    function qx() {
      if (ed) return zd;
      ed = 1;
      let ww, dw, xw, sw, {
          isClean: Kw,
          my: ow
        } = fx(),
        vw = Ux(),
        Ow = hx(),
        Ww = Tx();

      function Sw(ww) {
        return ww.map((ww => (ww.nodes && (ww.nodes = Sw(ww.nodes)), delete ww.source, ww)))
      }

      function Cw(ww) {
        if (ww[Kw] = !1, ww.proxyOf.nodes)
          for (let dw of ww.proxyOf.nodes) Cw(dw)
      }
      class Hw extends Ww {
        append() {
          for (var ww = arguments.length, dw = new Array(ww), xw = 0; xw < ww; xw++) dw[xw] = arguments[xw];
          for (let sw of dw) {
            let ww = this.normalize(sw, this.last);
            for (let dw of ww) this.proxyOf.nodes.push(dw)
          }
          return this.markDirty(), this
        }
        cleanRaws(ww) {
          if (super.cleanRaws(ww), this.nodes)
            for (let dw of this.nodes) dw.cleanRaws(ww)
        }
        each(ww) {
          if (!this.proxyOf.nodes) return;
          let dw, xw, sw = this.getIterator();
          for (; this.indexes[sw] < this.proxyOf.nodes.length && (dw = this.indexes[sw], xw = ww(this.proxyOf.nodes[dw], dw), !1 !== xw);) this.indexes[sw] += 1;
          return delete this.indexes[sw], xw
        }
        every(ww) {
          return this.nodes.every(ww)
        }
        getIterator() {
          this.lastEach || (this.lastEach = 0), this.indexes || (this.indexes = {}), this.lastEach += 1;
          let ww = this.lastEach;
          return this.indexes[ww] = 0, ww
        }
        getProxyProcessor() {
          return {
            get: (ww, dw) => "proxyOf" === dw ? ww : ww[dw] ? "each" === dw || "string" === typeof dw && dw.startsWith("walk") ? function() {
              for (var xw = arguments.length, sw = new Array(xw), Kw = 0; Kw < xw; Kw++) sw[Kw] = arguments[Kw];
              return ww[dw](...sw.map((ww => "function" === typeof ww ? (dw, xw) => ww(dw.toProxy(), xw) : ww)))
            } : "every" === dw || "some" === dw ? xw => ww[dw]((function(ww) {
              for (var dw = arguments.length, sw = new Array(dw > 1 ? dw - 1 : 0), Kw = 1; Kw < dw; Kw++) sw[Kw - 1] = arguments[Kw];
              return xw(ww.toProxy(), ...sw)
            })) : "root" === dw ? () => ww.root().toProxy() : "nodes" === dw ? ww.nodes.map((ww => ww.toProxy())) : "first" === dw || "last" === dw ? ww[dw].toProxy() : ww[dw] : ww[dw],
            set: (ww, dw, xw) => (ww[dw] === xw || (ww[dw] = xw, "name" !== dw && "params" !== dw && "selector" !== dw || ww.markDirty()), !0)
          }
        }
        index(ww) {
          return "number" === typeof ww ? ww : (ww.proxyOf && (ww = ww.proxyOf), this.proxyOf.nodes.indexOf(ww))
        }
        insertAfter(ww, dw) {
          let xw, sw = this.index(ww),
            Kw = this.normalize(dw, this.proxyOf.nodes[sw]).reverse();
          sw = this.index(ww);
          for (let ow of Kw) this.proxyOf.nodes.splice(sw + 1, 0, ow);
          for (let ow in this.indexes) xw = this.indexes[ow], sw < xw && (this.indexes[ow] = xw + Kw.length);
          return this.markDirty(), this
        }
        insertBefore(ww, dw) {
          let xw, sw = this.index(ww),
            Kw = 0 === sw && "prepend",
            ow = this.normalize(dw, this.proxyOf.nodes[sw], Kw).reverse();
          sw = this.index(ww);
          for (let vw of ow) this.proxyOf.nodes.splice(sw, 0, vw);
          for (let vw in this.indexes) xw = this.indexes[vw], sw <= xw && (this.indexes[vw] = xw + ow.length);
          return this.markDirty(), this
        }
        normalize(sw, Ww) {
          if ("string" === typeof sw) sw = Sw(ww(sw).nodes);
          else if ("undefined" === typeof sw) sw = [];
          else if (Array.isArray(sw)) {
            sw = sw.slice(0);
            for (let ww of sw) ww.parent && ww.parent.removeChild(ww, "ignore")
          } else if ("root" === sw.type && "document" !== this.type) {
            sw = sw.nodes.slice(0);
            for (let ww of sw) ww.parent && ww.parent.removeChild(ww, "ignore")
          } else if (sw.type) sw = [sw];
          else if (sw.prop) {
            if ("undefined" === typeof sw.value) throw new Error("Value field is missed in node creation");
            "string" !== typeof sw.value && (sw.value = String(sw.value)), sw = [new vw(sw)]
          } else if (sw.selector) sw = [new dw(sw)];
          else if (sw.name) sw = [new xw(sw)];
          else {
            if (!sw.text) throw new Error("Unknown node type in node creation");
            sw = [new Ow(sw)]
          }
          return sw.map((ww => (ww[ow] || Hw.rebuild(ww), (ww = ww.proxyOf).parent && ww.parent.removeChild(ww), ww[Kw] && Cw(ww), "undefined" === typeof ww.raws.before && Ww && "undefined" !== typeof Ww.raws.before && (ww.raws.before = Ww.raws.before.replace(/\S/g, "")), ww.parent = this.proxyOf, ww)))
        }
        prepend() {
          for (var ww = arguments.length, dw = new Array(ww), xw = 0; xw < ww; xw++) dw[xw] = arguments[xw];
          dw = dw.reverse();
          for (let sw of dw) {
            let ww = this.normalize(sw, this.first, "prepend").reverse();
            for (let dw of ww) this.proxyOf.nodes.unshift(dw);
            for (let dw in this.indexes) this.indexes[dw] = this.indexes[dw] + ww.length
          }
          return this.markDirty(), this
        }
        push(ww) {
          return ww.parent = this, this.proxyOf.nodes.push(ww), this
        }
        removeAll() {
          for (let ww of this.proxyOf.nodes) ww.parent = void 0;
          return this.proxyOf.nodes = [], this.markDirty(), this
        }
        removeChild(ww) {
          let dw;
          ww = this.index(ww), this.proxyOf.nodes[ww].parent = void 0, this.proxyOf.nodes.splice(ww, 1);
          for (let xw in this.indexes) dw = this.indexes[xw], dw >= ww && (this.indexes[xw] = dw - 1);
          return this.markDirty(), this
        }
        replaceValues(ww, dw, xw) {
          return xw || (xw = dw, dw = {}), this.walkDecls((sw => {
            dw.props && !dw.props.includes(sw.prop) || dw.fast && !sw.value.includes(dw.fast) || (sw.value = sw.value.replace(ww, xw))
          })), this.markDirty(), this
        }
        some(ww) {
          return this.nodes.some(ww)
        }
        walk(ww) {
          return this.each(((dw, xw) => {
            let sw;
            try {
              sw = ww(dw, xw)
            } catch (Kw) {
              throw dw.addToError(Kw)
            }
            return !1 !== sw && dw.walk && (sw = dw.walk(ww)), sw
          }))
        }
        walkAtRules(ww, dw) {
          return dw ? ww instanceof RegExp ? this.walk(((xw, sw) => {
            if ("atrule" === xw.type && ww.test(xw.name)) return dw(xw, sw)
          })) : this.walk(((xw, sw) => {
            if ("atrule" === xw.type && xw.name === ww) return dw(xw, sw)
          })) : (dw = ww, this.walk(((ww, xw) => {
            if ("atrule" === ww.type) return dw(ww, xw)
          })))
        }
        walkComments(ww) {
          return this.walk(((dw, xw) => {
            if ("comment" === dw.type) return ww(dw, xw)
          }))
        }
        walkDecls(ww, dw) {
          return dw ? ww instanceof RegExp ? this.walk(((xw, sw) => {
            if ("decl" === xw.type && ww.test(xw.prop)) return dw(xw, sw)
          })) : this.walk(((xw, sw) => {
            if ("decl" === xw.type && xw.prop === ww) return dw(xw, sw)
          })) : (dw = ww, this.walk(((ww, xw) => {
            if ("decl" === ww.type) return dw(ww, xw)
          })))
        }
        walkRules(ww, dw) {
          return dw ? ww instanceof RegExp ? this.walk(((xw, sw) => {
            if ("rule" === xw.type && ww.test(xw.selector)) return dw(xw, sw)
          })) : this.walk(((xw, sw) => {
            if ("rule" === xw.type && xw.selector === ww) return dw(xw, sw)
          })) : (dw = ww, this.walk(((ww, xw) => {
            if ("rule" === ww.type) return dw(ww, xw)
          })))
        }
        get first() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[0]
        }
        get last() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[this.proxyOf.nodes.length - 1]
        }
      }
      return Hw.registerParse = dw => {
        ww = dw
      }, Hw.registerRule = ww => {
        dw = ww
      }, Hw.registerAtRule = ww => {
        xw = ww
      }, Hw.registerRoot = ww => {
        sw = ww
      }, zd = Hw, Hw.default = Hw, Hw.rebuild = ww => {
        "atrule" === ww.type ? Object.setPrototypeOf(ww, xw.prototype) : "rule" === ww.type ? Object.setPrototypeOf(ww, dw.prototype) : "decl" === ww.type ? Object.setPrototypeOf(ww, vw.prototype) : "comment" === ww.type ? Object.setPrototypeOf(ww, Ow.prototype) : "root" === ww.type && Object.setPrototypeOf(ww, sw.prototype), ww[ow] = !0, ww.nodes && ww.nodes.forEach((ww => {
          Hw.rebuild(ww)
        }))
      }, zd
    }

    function ux() {
      if (Fd) return Gd;
      Fd = 1;
      let ww, dw, xw = qx();
      class sw extends xw {
        constructor(ww) {
          super({
            type: "document",
            ...ww
          }), this.nodes || (this.nodes = [])
        }
        toResult() {
          let xw = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new ww(new dw, this, xw).stringify()
        }
      }
      return sw.registerLazyResult = dw => {
        ww = dw
      }, sw.registerProcessor = ww => {
        dw = ww
      }, Gd = sw, sw.default = sw, Gd
    }

    function rx() {
      if (Xd) return Zd;
      Xd = 1;
      let ww = {};
      return Zd = function(dw) {
        ww[dw] || (ww[dw] = !0, "undefined" !== typeof console && console.warn && console.warn(dw))
      }
    }

    function lx() {
      if (Ld) return Bd;
      Ld = 1;
      class ww {
        constructor(ww) {
          let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.type = "warning", this.text = ww, dw.node && dw.node.source) {
            let ww = dw.node.rangeBy(dw);
            this.line = ww.start.line, this.column = ww.start.column, this.endLine = ww.end.line, this.endColumn = ww.end.column
          }
          for (let xw in dw) this[xw] = dw[xw]
        }
        toString() {
          return this.node ? this.node.error(this.text, {
            index: this.index,
            plugin: this.plugin,
            word: this.word
          }).message : this.plugin ? this.plugin + ": " + this.text : this.text
        }
      }
      return Bd = ww, ww.default = ww, Bd
    }

    function kx() {
      if (wx) return gd;
      wx = 1;
      let ww = lx();
      class dw {
        constructor(ww, dw, xw) {
          this.processor = ww, this.messages = [], this.root = dw, this.opts = xw, this.css = void 0, this.map = void 0
        }
        toString() {
          return this.css
        }
        warn(dw) {
          let xw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          xw.plugin || this.lastPlugin && this.lastPlugin.postcssPlugin && (xw.plugin = this.lastPlugin.postcssPlugin);
          let sw = new ww(dw, xw);
          return this.messages.push(sw), sw
        }
        warnings() {
          return this.messages.filter((ww => "warning" === ww.type))
        }
        get content() {
          return this.css
        }
      }
      return gd = dw, dw.default = dw, gd
    }

    function Qx() {
      if (Kx) return sx;
      Kx = 1;
      let ww = qx();
      class dw extends ww {
        constructor(ww) {
          super(ww), this.type = "atrule"
        }
        append() {
          return this.proxyOf.nodes || (this.nodes = []), super.append(...arguments)
        }
        prepend() {
          return this.proxyOf.nodes || (this.nodes = []), super.prepend(...arguments)
        }
      }
      return sx = dw, dw.default = dw, ww.registerAtRule(dw), sx
    }

    function Rx() {
      if (vx) return ox;
      vx = 1;
      let ww, dw, xw = qx();
      class sw extends xw {
        constructor(ww) {
          super(ww), this.type = "root", this.nodes || (this.nodes = [])
        }
        normalize(ww, dw, xw) {
          let sw = super.normalize(ww);
          if (dw)
            if ("prepend" === xw) this.nodes.length > 1 ? dw.raws.before = this.nodes[1].raws.before : delete dw.raws.before;
            else if (this.first !== dw)
            for (let Kw of sw) Kw.raws.before = dw.raws.before;
          return sw
        }
        removeChild(ww, dw) {
          let xw = this.index(ww);
          return !dw && 0 === xw && this.nodes.length > 1 && (this.nodes[1].raws.before = this.nodes[xw].raws.before), super.removeChild(ww)
        }
        toResult() {
          let xw = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new ww(new dw, this, xw).stringify()
        }
      }
      return sw.registerLazyResult = dw => {
        ww = dw
      }, sw.registerProcessor = ww => {
        dw = ww
      }, ox = sw, sw.default = sw, xw.registerRoot(sw), ox
    }

    function zx() {
      if (Wx) return Ox;
      Wx = 1;
      let ww = {
        comma: dw => ww.split(dw, [","], !0),
        space: dw => ww.split(dw, [" ", "\n", "\t"]),
        split(ww, dw, xw) {
          let sw = [],
            Kw = "",
            ow = !1,
            vw = 0,
            Ow = !1,
            Ww = "",
            Sw = !1;
          for (let Cw of ww) Sw ? Sw = !1 : "\\" === Cw ? Sw = !0 : Ow ? Cw === Ww && (Ow = !1) : '"' === Cw || "'" === Cw ? (Ow = !0, Ww = Cw) : "(" === Cw ? vw += 1 : ")" === Cw ? vw > 0 && (vw -= 1) : 0 === vw && dw.includes(Cw) && (ow = !0), ow ? ("" !== Kw && sw.push(Kw.trim()), Kw = "", ow = !1) : Kw += Cw;
          return (xw || "" !== Kw) && sw.push(Kw.trim()), sw
        }
      };
      return Ox = ww, ww.default = ww, Ox
    }

    function ex() {
      if (Cx) return Sx;
      Cx = 1;
      let ww = qx(),
        dw = zx();
      class xw extends ww {
        constructor(ww) {
          super(ww), this.type = "rule", this.nodes || (this.nodes = [])
        }
        get selectors() {
          return dw.comma(this.selector)
        }
        set selectors(ww) {
          let dw = this.selector ? this.selector.match(/,\s*/) : null,
            xw = dw ? dw[0] : "," + this.raw("between", "beforeOpen");
          this.selector = ww.join(xw)
        }
      }
      return Sx = xw, xw.default = xw, ww.registerRule(xw), Sx
    }

    function Gx() {
      if (bx) return Hx;
      bx = 1;
      let ww = Ux(),
        dw = function() {
          if (xx) return dx;
          xx = 1;
          const ww = "'".charCodeAt(0),
            dw = '"'.charCodeAt(0),
            xw = "\\".charCodeAt(0),
            sw = "/".charCodeAt(0),
            Kw = "\n".charCodeAt(0),
            ow = " ".charCodeAt(0),
            vw = "\f".charCodeAt(0),
            Ow = "\t".charCodeAt(0),
            Ww = "\r".charCodeAt(0),
            Sw = "[".charCodeAt(0),
            Cw = "]".charCodeAt(0),
            Hw = "(".charCodeAt(0),
            bw = ")".charCodeAt(0),
            mw = "{".charCodeAt(0),
            Dw = "}".charCodeAt(0),
            Yw = ";".charCodeAt(0),
            tw = "*".charCodeAt(0),
            Mw = ":".charCodeAt(0),
            nw = "@".charCodeAt(0),
            Vw = /[\t\n\f\r "#'()/;[\\\]{}]/g,
            Iw = /[\t\n\f\r !"#'():;@[\\\]{}]|\/(?=\*)/g,
            Nw = /.[\r\n"'(/\\]/,
            Pw = /[\da-f]/i;
          return dx = function(yw) {
            let Ew, fw, Jw, pw, Tw, Uw, iw, aw, Aw, jw, hw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
              qw = yw.css.valueOf(),
              uw = hw.ignoreErrors,
              rw = qw.length,
              lw = 0,
              kw = [],
              Qw = [];

            function Rw(ww) {
              throw yw.error("Unclosed " + ww, lw)
            }
            return {
              back: function(ww) {
                Qw.push(ww)
              },
              endOfFile: function() {
                return 0 === Qw.length && lw >= rw
              },
              nextToken: function(yw) {
                if (Qw.length) return Qw.pop();
                if (lw >= rw) return;
                let hw = !!yw && yw.ignoreUnclosed;
                switch (Ew = qw.charCodeAt(lw), Ew) {
                  case Kw:
                  case ow:
                  case Ow:
                  case Ww:
                  case vw:
                    fw = lw;
                    do {
                      fw += 1, Ew = qw.charCodeAt(fw)
                    } while (Ew === ow || Ew === Kw || Ew === Ow || Ew === Ww || Ew === vw);
                    jw = ["space", qw.slice(lw, fw)], lw = fw - 1;
                    break;
                  case Sw:
                  case Cw:
                  case mw:
                  case Dw:
                  case Mw:
                  case Yw:
                  case bw: {
                    let ww = String.fromCharCode(Ew);
                    jw = [ww, ww, lw];
                    break
                  }
                  case Hw:
                    if (aw = kw.length ? kw.pop()[1] : "", Aw = qw.charCodeAt(lw + 1), "url" === aw && Aw !== ww && Aw !== dw && Aw !== ow && Aw !== Kw && Aw !== Ow && Aw !== vw && Aw !== Ww) {
                      fw = lw;
                      do {
                        if (Uw = !1, fw = qw.indexOf(")", fw + 1), -1 === fw) {
                          if (uw || hw) {
                            fw = lw;
                            break
                          }
                          Rw("bracket")
                        }
                        for (iw = fw; qw.charCodeAt(iw - 1) === xw;) iw -= 1, Uw = !Uw
                      } while (Uw);
                      jw = ["brackets", qw.slice(lw, fw + 1), lw, fw], lw = fw
                    } else fw = qw.indexOf(")", lw + 1), pw = qw.slice(lw, fw + 1), -1 === fw || Nw.test(pw) ? jw = ["(", "(", lw] : (jw = ["brackets", pw, lw, fw], lw = fw);
                    break;
                  case ww:
                  case dw:
                    Jw = Ew === ww ? "'" : '"', fw = lw;
                    do {
                      if (Uw = !1, fw = qw.indexOf(Jw, fw + 1), -1 === fw) {
                        if (uw || hw) {
                          fw = lw + 1;
                          break
                        }
                        Rw("string")
                      }
                      for (iw = fw; qw.charCodeAt(iw - 1) === xw;) iw -= 1, Uw = !Uw
                    } while (Uw);
                    jw = ["string", qw.slice(lw, fw + 1), lw, fw], lw = fw;
                    break;
                  case nw:
                    Vw.lastIndex = lw + 1, Vw.test(qw), fw = 0 === Vw.lastIndex ? qw.length - 1 : Vw.lastIndex - 2, jw = ["at-word", qw.slice(lw, fw + 1), lw, fw], lw = fw;
                    break;
                  case xw:
                    for (fw = lw, Tw = !0; qw.charCodeAt(fw + 1) === xw;) fw += 1, Tw = !Tw;
                    if (Ew = qw.charCodeAt(fw + 1), Tw && Ew !== sw && Ew !== ow && Ew !== Kw && Ew !== Ow && Ew !== Ww && Ew !== vw && (fw += 1, Pw.test(qw.charAt(fw)))) {
                      for (; Pw.test(qw.charAt(fw + 1));) fw += 1;
                      qw.charCodeAt(fw + 1) === ow && (fw += 1)
                    }
                    jw = ["word", qw.slice(lw, fw + 1), lw, fw], lw = fw;
                    break;
                  default:
                    Ew === sw && qw.charCodeAt(lw + 1) === tw ? (fw = qw.indexOf("*/", lw + 2) + 1, 0 === fw && (uw || hw ? fw = qw.length : Rw("comment")), jw = ["comment", qw.slice(lw, fw + 1), lw, fw], lw = fw) : (Iw.lastIndex = lw + 1, Iw.test(qw), fw = 0 === Iw.lastIndex ? qw.length - 1 : Iw.lastIndex - 2, jw = ["word", qw.slice(lw, fw + 1), lw, fw], kw.push(jw), lw = fw)
                }
                return lw++, jw
              },
              position: function() {
                return lw
              }
            }
          }, dx
        }(),
        xw = hx(),
        sw = Qx(),
        Kw = Rx(),
        ow = ex();
      const vw = {
        empty: !0,
        space: !0
      };
      return Hx = class {
        constructor(ww) {
          this.input = ww, this.root = new Kw, this.current = this.root, this.spaces = "", this.semicolon = !1, this.createTokenizer(), this.root.source = {
            input: ww,
            start: {
              column: 1,
              line: 1,
              offset: 0
            }
          }
        }
        atrule(ww) {
          let dw, xw, Kw, ow = new sw;
          ow.name = ww[1].slice(1), "" === ow.name && this.unnamedAtrule(ow, ww), this.init(ow, ww[2]);
          let vw = !1,
            Ow = !1,
            Ww = [],
            Sw = [];
          for (; !this.tokenizer.endOfFile();) {
            if (dw = (ww = this.tokenizer.nextToken())[0], "(" === dw || "[" === dw ? Sw.push("(" === dw ? ")" : "]") : "{" === dw && Sw.length > 0 ? Sw.push("}") : dw === Sw[Sw.length - 1] && Sw.pop(), 0 === Sw.length) {
              if (";" === dw) {
                ow.source.end = this.yI(ww[2]), ow.source.end.offset++, this.semicolon = !0;
                break
              }
              if ("{" === dw) {
                Ow = !0;
                break
              }
              if ("}" === dw) {
                if (Ww.length > 0) {
                  for (Kw = Ww.length - 1, xw = Ww[Kw]; xw && "space" === xw[0];) xw = Ww[--Kw];
                  xw && (ow.source.end = this.yI(xw[3] || xw[2]), ow.source.end.offset++)
                }
                this.end(ww);
                break
              }
              Ww.push(ww)
            } else Ww.push(ww);
            if (this.tokenizer.endOfFile()) {
              vw = !0;
              break
            }
          }
          ow.raws.between = this.spacesAndCommentsFromEnd(Ww), Ww.length ? (ow.raws.afterName = this.spacesAndCommentsFromStart(Ww), this.raw(ow, "params", Ww), vw && (ww = Ww[Ww.length - 1], ow.source.end = this.yI(ww[3] || ww[2]), ow.source.end.offset++, this.spaces = ow.raws.between, ow.raws.between = "")) : (ow.raws.afterName = "", ow.params = ""), Ow && (ow.nodes = [], this.current = ow)
        }
        checkMissedSemicolon(ww) {
          let dw = this.colon(ww);
          if (!1 === dw) return;
          let xw, sw = 0;
          for (let Kw = dw - 1; Kw >= 0 && (xw = ww[Kw], "space" === xw[0] || (sw += 1, 2 !== sw)); Kw--);
          throw this.input.error("Missed semicolon", "word" === xw[0] ? xw[3] + 1 : xw[2])
        }
        colon(ww) {
          let dw, xw, sw, Kw = 0;
          for (let [ow, vw] of ww.entries()) {
            if (dw = vw, xw = dw[0], "(" === xw && (Kw += 1), ")" === xw && (Kw -= 1), 0 === Kw && ":" === xw) {
              if (sw) {
                if ("word" === sw[0] && "progid" === sw[1]) continue;
                return ow
              }
              this.doubleColon(dw)
            }
            sw = dw
          }
          return !1
        }
        comment(ww) {
          let dw = new xw;
          this.init(dw, ww[2]), dw.source.end = this.yI(ww[3] || ww[2]), dw.source.end.offset++;
          let sw = ww[1].slice(2, -2);
          if (/^\s*$/.test(sw)) dw.text = "", dw.raws.left = sw, dw.raws.right = "";
          else {
            let ww = sw.match(/^(\s*)([^]*\S)(\s*)$/);
            dw.text = ww[2], dw.raws.left = ww[1], dw.raws.right = ww[3]
          }
        }
        createTokenizer() {
          this.tokenizer = dw(this.input)
        }
        decl(dw, xw) {
          let sw = new ww;
          this.init(sw, dw[0][2]);
          let Kw, ow = dw[dw.length - 1];
          for (";" === ow[0] && (this.semicolon = !0, dw.pop()), sw.source.end = this.yI(ow[3] || ow[2] || function(ww) {
              for (let dw = ww.length - 1; dw >= 0; dw--) {
                let xw = ww[dw],
                  sw = xw[3] || xw[2];
                if (sw) return sw
              }
            }(dw)), sw.source.end.offset++;
            "word" !== dw[0][0];) 1 === dw.length && this.unknownWord(dw), sw.raws.before += dw.shift()[1];
          for (sw.source.start = this.yI(dw[0][2]), sw.prop = ""; dw.length;) {
            let ww = dw[0][0];
            if (":" === ww || "space" === ww || "comment" === ww) break;
            sw.prop += dw.shift()[1]
          }
          for (sw.raws.between = ""; dw.length;) {
            if (Kw = dw.shift(), ":" === Kw[0]) {
              sw.raws.between += Kw[1];
              break
            }
            "word" === Kw[0] && /\w/.test(Kw[1]) && this.unknownWord([Kw]), sw.raws.between += Kw[1]
          }
          "_" !== sw.prop[0] && "*" !== sw.prop[0] || (sw.raws.before += sw.prop[0], sw.prop = sw.prop.slice(1));
          let vw, Ow = [];
          for (; dw.length && (vw = dw[0][0], "space" === vw || "comment" === vw);) Ow.push(dw.shift());
          this.precheckMissedSemicolon(dw);
          for (let ww = dw.length - 1; ww >= 0; ww--) {
            if (Kw = dw[ww], "!important" === Kw[1].toLowerCase()) {
              sw.important = !0;
              let xw = this.stringFrom(dw, ww);
              xw = this.spacesFromEnd(dw) + xw, " !important" !== xw && (sw.raws.important = xw);
              break
            }
            if ("important" === Kw[1].toLowerCase()) {
              let xw = dw.slice(0),
                Kw = "";
              for (let dw = ww; dw > 0; dw--) {
                let ww = xw[dw][0];
                if (0 === Kw.trim().indexOf("!") && "space" !== ww) break;
                Kw = xw.pop()[1] + Kw
              }
              0 === Kw.trim().indexOf("!") && (sw.important = !0, sw.raws.important = Kw, dw = xw)
            }
            if ("space" !== Kw[0] && "comment" !== Kw[0]) break
          }
          dw.some((ww => "space" !== ww[0] && "comment" !== ww[0])) && (sw.raws.between += Ow.map((ww => ww[1])).join(""), Ow = []), this.raw(sw, "value", Ow.concat(dw), xw), sw.value.includes(":") && !xw && this.checkMissedSemicolon(dw)
        }
        doubleColon(ww) {
          throw this.input.error("Double colon", {
            offset: ww[2]
          }, {
            offset: ww[2] + ww[1].length
          })
        }
        emptyRule(ww) {
          let dw = new ow;
          this.init(dw, ww[2]), dw.selector = "", dw.raws.between = "", this.current = dw
        }
        end(ww) {
          this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.semicolon = !1, this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.spaces = "", this.current.parent ? (this.current.source.end = this.yI(ww[2]), this.current.source.end.offset++, this.current = this.current.parent) : this.unexpectedClose(ww)
        }
        endFile() {
          this.current.parent && this.unclosedBlock(), this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.root.source.end = this.yI(this.tokenizer.position())
        }
        freeSemicolon(ww) {
          if (this.spaces += ww[1], this.current.nodes) {
            let ww = this.current.nodes[this.current.nodes.length - 1];
            ww && "rule" === ww.type && !ww.raws.ownSemicolon && (ww.raws.ownSemicolon = this.spaces, this.spaces = "")
          }
        }
        yI(ww) {
          let dw = this.input.fromOffset(ww);
          return {
            column: dw.col,
            line: dw.line,
            offset: ww
          }
        }
        init(ww, dw) {
          this.current.push(ww), ww.source = {
            input: this.input,
            start: this.yI(dw)
          }, ww.raws.before = this.spaces, this.spaces = "", "comment" !== ww.type && (this.semicolon = !1)
        }
        other(ww) {
          let dw = !1,
            xw = null,
            sw = !1,
            Kw = null,
            ow = [],
            vw = ww[1].startsWith("--"),
            Ow = [],
            Ww = ww;
          for (; Ww;) {
            if (xw = Ww[0], Ow.push(Ww), "(" === xw || "[" === xw) Kw || (Kw = Ww), ow.push("(" === xw ? ")" : "]");
            else if (vw && sw && "{" === xw) Kw || (Kw = Ww), ow.push("}");
            else if (0 === ow.length) {
              if (";" === xw) {
                if (sw) return void this.decl(Ow, vw);
                break
              }
              if ("{" === xw) return void this.rule(Ow);
              if ("}" === xw) {
                this.tokenizer.back(Ow.pop()), dw = !0;
                break
              }
              ":" === xw && (sw = !0)
            } else xw === ow[ow.length - 1] && (ow.pop(), 0 === ow.length && (Kw = null));
            Ww = this.tokenizer.nextToken()
          }
          if (this.tokenizer.endOfFile() && (dw = !0), ow.length > 0 && this.unclosedBracket(Kw), dw && sw) {
            if (!vw)
              for (; Ow.length && (Ww = Ow[Ow.length - 1][0], "space" === Ww || "comment" === Ww);) this.tokenizer.back(Ow.pop());
            this.decl(Ow, vw)
          } else this.unknownWord(Ow)
        }
        parse() {
          let ww;
          for (; !this.tokenizer.endOfFile();) switch (ww = this.tokenizer.nextToken(), ww[0]) {
            case "space":
              this.spaces += ww[1];
              break;
            case ";":
              this.freeSemicolon(ww);
              break;
            case "}":
              this.end(ww);
              break;
            case "comment":
              this.comment(ww);
              break;
            case "at-word":
              this.atrule(ww);
              break;
            case "{":
              this.emptyRule(ww);
              break;
            default:
              this.other(ww)
          }
          this.endFile()
        }
        precheckMissedSemicolon() {}
        raw(ww, dw, xw, sw) {
          let Kw, ow, Ow, Ww, Sw = xw.length,
            Cw = "",
            Hw = !0;
          for (let bw = 0; bw < Sw; bw += 1) Kw = xw[bw], ow = Kw[0], "space" !== ow || bw !== Sw - 1 || sw ? "comment" === ow ? (Ww = xw[bw - 1] ? xw[bw - 1][0] : "empty", Ow = xw[bw + 1] ? xw[bw + 1][0] : "empty", vw[Ww] || vw[Ow] || "," === Cw.slice(-1) ? Hw = !1 : Cw += Kw[1]) : Cw += Kw[1] : Hw = !1;
          if (!Hw) {
            let sw = xw.reduce(((ww, dw) => ww + dw[1]), "");
            ww.raws[dw] = {
              raw: sw,
              value: Cw
            }
          }
          ww[dw] = Cw
        }
        rule(ww) {
          ww.pop();
          let dw = new ow;
          this.init(dw, ww[0][2]), dw.raws.between = this.spacesAndCommentsFromEnd(ww), this.raw(dw, "selector", ww), this.current = dw
        }
        spacesAndCommentsFromEnd(ww) {
          let dw, xw = "";
          for (; ww.length && (dw = ww[ww.length - 1][0], "space" === dw || "comment" === dw);) xw = ww.pop()[1] + xw;
          return xw
        }
        spacesAndCommentsFromStart(ww) {
          let dw, xw = "";
          for (; ww.length && (dw = ww[0][0], "space" === dw || "comment" === dw);) xw += ww.shift()[1];
          return xw
        }
        spacesFromEnd(ww) {
          let dw, xw = "";
          for (; ww.length && (dw = ww[ww.length - 1][0], "space" === dw);) xw = ww.pop()[1] + xw;
          return xw
        }
        stringFrom(ww, dw) {
          let xw = "";
          for (let sw = dw; sw < ww.length; sw++) xw += ww[sw][1];
          return ww.splice(dw, ww.length - dw), xw
        }
        unclosedBlock() {
          let ww = this.current.source.start;
          throw this.input.error("Unclosed block", ww.line, ww.column)
        }
        unclosedBracket(ww) {
          throw this.input.error("Unclosed bracket", {
            offset: ww[2]
          }, {
            offset: ww[2] + 1
          })
        }
        unexpectedClose(ww) {
          throw this.input.error("Unexpected }", {
            offset: ww[2]
          }, {
            offset: ww[2] + 1
          })
        }
        unknownWord(ww) {
          throw this.input.error("Unknown word", {
            offset: ww[0][2]
          }, {
            offset: ww[0][2] + ww[0][1].length
          })
        }
        unnamedAtrule(ww, dw) {
          throw this.input.error("At-rule without name", {
            offset: dw[2]
          }, {
            offset: dw[2] + dw[1].length
          })
        }
      }
    }

    function Fx() {
      if (Dx) return mx;
      Dx = 1;
      let ww = qx(),
        dw = Gx(),
        xw = Ax();

      function sw(ww, sw) {
        let Kw = new xw(ww, sw),
          ow = new dw(Kw);
        try {
          ow.parse()
        } catch (vw) {
          throw vw
        }
        return ow.root
      }
      return mx = sw, sw.default = sw, ww.registerParse(sw), mx
    }

    function Zx() {
      if (tx) return Yx;
      tx = 1;
      let {
        isClean: ww,
        my: dw
      } = fx(), xw = jx(), sw = px(), Kw = qx(), ow = ux(), vw = (rx(), kx()), Ow = Fx(), Ww = Rx();
      const Sw = {
          atrule: "AtRule",
          comment: "Comment",
          decl: "Declaration",
          document: "Document",
          root: "Root",
          rule: "Rule"
        },
        Cw = {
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
        Hw = {
          Once: !0,
          postcssPlugin: !0,
          prepare: !0
        };

      function bw(ww) {
        return "object" === typeof ww && "function" === typeof ww.then
      }

      function mw(ww) {
        let dw = !1,
          xw = Sw[ww.type];
        return "decl" === ww.type ? dw = ww.prop.toLowerCase() : "atrule" === ww.type && (dw = ww.name.toLowerCase()), dw && ww.append ? [xw, xw + "-" + dw, 0, xw + "Exit", xw + "Exit-" + dw] : dw ? [xw, xw + "-" + dw, xw + "Exit", xw + "Exit-" + dw] : ww.append ? [xw, 0, xw + "Exit"] : [xw, xw + "Exit"]
      }

      function Dw(ww) {
        let dw;
        return dw = "document" === ww.type ? ["Document", 0, "DocumentExit"] : "root" === ww.type ? ["Root", 0, "RootExit"] : mw(ww), {
          eventIndex: 0,
          events: dw,
          iterator: 0,
          node: ww,
          visitorIndex: 0,
          visitors: []
        }
      }

      function Yw(dw) {
        return dw[ww] = !1, dw.nodes && dw.nodes.forEach((ww => Yw(ww))), dw
      }
      let tw = {};
      class Mw {
        constructor(ww, xw, sw) {
          let ow;
          if (this.stringified = !1, this.processed = !1, "object" !== typeof xw || null === xw || "root" !== xw.type && "document" !== xw.type)
            if (xw instanceof Mw || xw instanceof vw) ow = Yw(xw.root), xw.map && ("undefined" === typeof sw.map && (sw.map = {}), sw.map.inline || (sw.map.inline = !1), sw.map.prev = xw.map);
            else {
              let ww = Ow;
              sw.syntax && (ww = sw.syntax.parse), sw.parser && (ww = sw.parser), ww.parse && (ww = ww.parse);
              try {
                ow = ww(xw, sw)
              } catch (Ww) {
                this.processed = !0, this.error = Ww
              }
              ow && !ow[dw] && Kw.rebuild(ow)
            }
          else ow = Yw(xw);
          this.result = new vw(ww, ow, sw), this.helpers = {
            ...tw,
            postcss: tw,
            result: this.result
          }, this.plugins = this.processor.plugins.map((ww => "object" === typeof ww && ww.prepare ? {
            ...ww,
            ...ww.prepare(this.result)
          } : ww))
        }
        async () {
          return this.error ? Promise.reject(this.error) : this.processed ? Promise.resolve(this.result) : (this.processing || (this.processing = this.runAsync()), this.processing)
        } catch (ww) {
          return this.async().catch(ww)
        } finally(ww) {
          return this.async().then(ww, ww)
        }
        getAsyncError() {
          throw new Error("Use process(css).then(cb) to work with async plugins")
        }
        handleError(ww, dw) {
          let xw = this.result.lastPlugin;
          try {
            dw && dw.addToError(ww), this.error = ww, "CssSyntaxError" !== ww.name || ww.plugin ? xw.postcssVersion : (ww.plugin = xw.postcssPlugin, ww.setMessage())
          } catch (sw) {
            console && console.error && console.error(sw)
          }
          return ww
        }
        prepareVisitors() {
          this.listeners = {};
          let ww = (ww, dw, xw) => {
            this.listeners[dw] || (this.listeners[dw] = []), this.listeners[dw].push([ww, xw])
          };
          for (let dw of this.plugins)
            if ("object" === typeof dw)
              for (let xw in dw) {
                if (!Cw[xw] && /^[A-Z]/.test(xw)) throw new Error(`Unknown event ${xw} in ${dw.postcssPlugin}. Try to update PostCSS (${this.processor.version} now).`);
                if (!Hw[xw])
                  if ("object" === typeof dw[xw])
                    for (let sw in dw[xw]) ww(dw, "*" === sw ? xw : xw + "-" + sw.toLowerCase(), dw[xw][sw]);
                  else "function" === typeof dw[xw] && ww(dw, xw, dw[xw])
              }
          this.hasListener = Object.keys(this.listeners).length > 0
        }
        async runAsync() {
          this.plugin = 0;
          for (let ww = 0; ww < this.plugins.length; ww++) {
            let xw = this.plugins[ww],
              sw = this.runOnRoot(xw);
            if (bw(sw)) try {
              await sw
            } catch (dw) {
              throw this.handleError(dw)
            }
          }
          if (this.prepareVisitors(), this.hasListener) {
            let dw = this.result.root;
            for (; !dw[ww];) {
              dw[ww] = !0;
              let sw = [Dw(dw)];
              for (; sw.length > 0;) {
                let ww = this.visitTick(sw);
                if (bw(ww)) try {
                  await ww
                } catch (xw) {
                  let ww = sw[sw.length - 1].node;
                  throw this.handleError(xw, ww)
                }
              }
            }
            if (this.listeners.OnceExit)
              for (let [ww, sw] of this.listeners.OnceExit) {
                this.result.lastPlugin = ww;
                try {
                  if ("document" === dw.type) {
                    let ww = dw.nodes.map((ww => sw(ww, this.helpers)));
                    await Promise.all(ww)
                  } else await sw(dw, this.helpers)
                } catch (xw) {
                  throw this.handleError(xw)
                }
              }
          }
          return this.processed = !0, this.stringify()
        }
        runOnRoot(ww) {
          this.result.lastPlugin = ww;
          try {
            if ("object" === typeof ww && ww.Once) {
              if ("document" === this.result.root.type) {
                let dw = this.result.root.nodes.map((dw => ww.Once(dw, this.helpers)));
                return bw(dw[0]) ? Promise.all(dw) : dw
              }
              return ww.Once(this.result.root, this.helpers)
            }
            if ("function" === typeof ww) return ww(this.result.root, this.result)
          } catch (dw) {
            throw this.handleError(dw)
          }
        }
        stringify() {
          if (this.error) throw this.error;
          if (this.stringified) return this.result;
          this.stringified = !0, this.sync();
          let ww = this.result.opts,
            dw = sw;
          ww.syntax && (dw = ww.syntax.stringify), ww.stringifier && (dw = ww.stringifier), dw.stringify && (dw = dw.stringify);
          let Kw = new xw(dw, this.result.root, this.result.opts).generate();
          return this.result.css = Kw[0], this.result.map = Kw[1], this.result
        }
        sync() {
          if (this.error) throw this.error;
          if (this.processed) return this.result;
          if (this.processed = !0, this.processing) throw this.getAsyncError();
          for (let ww of this.plugins) {
            if (bw(this.runOnRoot(ww))) throw this.getAsyncError()
          }
          if (this.prepareVisitors(), this.hasListener) {
            let dw = this.result.root;
            for (; !dw[ww];) dw[ww] = !0, this.walkSync(dw);
            if (this.listeners.OnceExit)
              if ("document" === dw.type)
                for (let ww of dw.nodes) this.visitSync(this.listeners.OnceExit, ww);
              else this.visitSync(this.listeners.OnceExit, dw)
          }
          return this.result
        }
        then(ww, dw) {
          return this.async().then(ww, dw)
        }
        toString() {
          return this.css
        }
        visitSync(ww, dw) {
          for (let [sw, Kw] of ww) {
            let ww;
            this.result.lastPlugin = sw;
            try {
              ww = Kw(dw, this.helpers)
            } catch (xw) {
              throw this.handleError(xw, dw.proxyOf)
            }
            if ("root" !== dw.type && "document" !== dw.type && !dw.parent) return !0;
            if (bw(ww)) throw this.getAsyncError()
          }
        }
        visitTick(dw) {
          let xw = dw[dw.length - 1],
            {
              node: sw,
              visitors: Kw
            } = xw;
          if ("root" !== sw.type && "document" !== sw.type && !sw.parent) return void dw.pop();
          if (Kw.length > 0 && xw.visitorIndex < Kw.length) {
            let [ww, dw] = Kw[xw.visitorIndex];
            xw.visitorIndex += 1, xw.visitorIndex === Kw.length && (xw.visitors = [], xw.visitorIndex = 0), this.result.lastPlugin = ww;
            try {
              return dw(sw.toProxy(), this.helpers)
            } catch (vw) {
              throw this.handleError(vw, sw)
            }
          }
          if (0 !== xw.iterator) {
            let Kw, ow = xw.iterator;
            for (; Kw = sw.nodes[sw.indexes[ow]];)
              if (sw.indexes[ow] += 1, !Kw[ww]) return Kw[ww] = !0, void dw.push(Dw(Kw));
            xw.iterator = 0, delete sw.indexes[ow]
          }
          let ow = xw.events;
          for (; xw.eventIndex < ow.length;) {
            let dw = ow[xw.eventIndex];
            if (xw.eventIndex += 1, 0 === dw) return void(sw.nodes && sw.nodes.length && (sw[ww] = !0, xw.iterator = sw.getIterator()));
            if (this.listeners[dw]) return void(xw.visitors = this.listeners[dw])
          }
          dw.pop()
        }
        walkSync(dw) {
          dw[ww] = !0;
          let xw = mw(dw);
          for (let sw of xw)
            if (0 === sw) dw.nodes && dw.each((dw => {
              dw[ww] || this.walkSync(dw)
            }));
            else {
              let ww = this.listeners[sw];
              if (ww && this.visitSync(ww, dw.toProxy())) return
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
      return Mw.registerPostcss = ww => {
        tw = ww
      }, Yx = Mw, Mw.default = Mw, Ww.registerLazyResult(Mw), ow.registerLazyResult(Mw), Yx
    }

    function Xx() {
      if (Vx) return nx;
      Vx = 1;
      let ww = function() {
          if (Mx) return cx;
          Mx = 1;
          let ww = jx(),
            dw = px(),
            xw = (rx(), Fx());
          const sw = kx();
          class Kw {
            constructor(xw, Kw, ow) {
              let vw;
              Kw = Kw.toString(), this.stringified = !1, this._processor = xw, this._css = Kw, this._opts = ow, this._map = void 0;
              let Ow = dw;
              this.result = new sw(this._processor, vw, this._opts), this.result.css = Kw;
              let Ww = this;
              Object.defineProperty(this.result, "root", {
                get: () => Ww.root
              });
              let Sw = new ww(Ow, vw, this._opts, Kw);
              if (Sw.isMap()) {
                let [ww, dw] = Sw.generate();
                ww && (this.result.css = ww), dw && (this.result.map = dw)
              } else Sw.clearAnnotation(), this.result.css = Sw.css
            }
            async () {
              return this.error ? Promise.reject(this.error) : Promise.resolve(this.result)
            } catch (ww) {
              return this.async().catch(ww)
            } finally(ww) {
              return this.async().then(ww, ww)
            }
            sync() {
              if (this.error) throw this.error;
              return this.result
            }
            then(ww, dw) {
              return this.async().then(ww, dw)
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
              let ww, dw = xw;
              try {
                ww = dw(this._css, this._opts)
              } catch (sw) {
                this.error = sw
              }
              if (this.error) throw this.error;
              return this._root = ww, ww
            }
            get[Symbol.toStringTag]() {
              return "NoWorkResult"
            }
          }
          return cx = Kw, Kw.default = Kw, cx
        }(),
        dw = Zx(),
        xw = ux(),
        sw = Rx();
      class Kw {
        constructor() {
          let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
          this.version = "8.4.38", this.plugins = this.normalize(ww)
        }
        normalize(ww) {
          let dw = [];
          for (let xw of ww)
            if (!0 === xw.postcss ? xw = xw() : xw.postcss && (xw = xw.postcss), "object" === typeof xw && Array.isArray(xw.plugins)) dw = dw.concat(xw.plugins);
            else if ("object" === typeof xw && xw.postcssPlugin) dw.push(xw);
          else if ("function" === typeof xw) dw.push(xw);
          else {
            if ("object" !== typeof xw || !xw.parse && !xw.stringify) throw new Error(xw + " is not a PostCSS plugin")
          }
          return dw
        }
        process(xw) {
          let sw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          return this.plugins.length || sw.parser || sw.stringifier || sw.syntax ? new dw(this, xw, sw) : new ww(this, xw, sw)
        }
        use(ww) {
          return this.plugins = this.plugins.concat(this.normalize([ww])), this
        }
      }
      return nx = Kw, Kw.default = Kw, sw.registerProcessor(Kw), xw.registerProcessor(Kw), nx
    }
    const Bx = md(function() {
      if (yx) return Px;
      yx = 1;
      let ww = Id(),
        dw = Ux(),
        xw = Zx(),
        sw = qx(),
        Kw = Xx(),
        ow = px(),
        vw = function() {
          if (Nx) return Ix;
          Nx = 1;
          let ww = Ux(),
            dw = ax(),
            xw = hx(),
            sw = Qx(),
            Kw = Ax(),
            ow = Rx(),
            vw = ex();

          function Ow(Ww, Sw) {
            if (Array.isArray(Ww)) return Ww.map((ww => Ow(ww)));
            let {
              inputs: Cw,
              ...Hw
            } = Ww;
            if (Cw) {
              Sw = [];
              for (let ww of Cw) {
                let xw = {
                  ...ww,
                  __proto__: Kw.prototype
                };
                xw.map && (xw.map = {
                  ...xw.map,
                  __proto__: dw.prototype
                }), Sw.push(xw)
              }
            }
            if (Hw.nodes && (Hw.nodes = Ww.nodes.map((ww => Ow(ww, Sw)))), Hw.source) {
              let {
                inputId: ww,
                ...dw
              } = Hw.source;
              Hw.source = dw, null != ww && (Hw.source.input = Sw[ww])
            }
            if ("root" === Hw.type) return new ow(Hw);
            if ("decl" === Hw.type) return new ww(Hw);
            if ("rule" === Hw.type) return new vw(Hw);
            if ("comment" === Hw.type) return new xw(Hw);
            if ("atrule" === Hw.type) return new sw(Hw);
            throw new Error("Unknown node type: " + Ww.type)
          }
          return Ix = Ow, Ow.default = Ow, Ix
        }(),
        Ow = ux(),
        Ww = lx(),
        Sw = hx(),
        Cw = Qx(),
        Hw = kx(),
        bw = Ax(),
        mw = Fx(),
        Dw = zx(),
        Yw = ex(),
        tw = Rx(),
        Mw = Tx();

      function nw() {
        for (var ww = arguments.length, dw = new Array(ww), xw = 0; xw < ww; xw++) dw[xw] = arguments[xw];
        return 1 === dw.length && Array.isArray(dw[0]) && (dw = dw[0]), new Kw(dw)
      }
      return nw.plugin = function(ww, dw) {
        let xw, sw = !1;

        function ow() {
          console && console.warn && !sw && (sw = !0, console.warn(ww + ": postcss.plugin was deprecated. Migration guide:\nhttps://evilmartians.com/chronicles/postcss-8-plugin-migration"), {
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
          }.LANG.startsWith("cn") && console.warn(ww + ": \u91cc\u9762 postcss.plugin \u88ab\u5f03\u7528. \u8fc1\u79fb\u6307\u5357:\nhttps://www.w3ctech.com/topic/2226"));
          let xw = dw(...arguments);
          return xw.postcssPlugin = ww, xw.postcssVersion = (new Kw).version, xw
        }
        return Object.defineProperty(ow, "postcss", {
          get: () => (xw || (xw = ow()), xw)
        }), ow.process = function(ww, dw, xw) {
          return nw([ow(xw)]).process(ww, dw)
        }, ow
      }, nw.stringify = ow, nw.parse = mw, nw.fromJSON = vw, nw.list = Dw, nw.comment = ww => new Sw(ww), nw.atRule = ww => new Cw(ww), nw.decl = ww => new dw(ww), nw.rule = ww => new Yw(ww), nw.root = ww => new tw(ww), nw.document = ww => new Ow(ww), nw.CssSyntaxError = ww, nw.Declaration = dw, nw.Container = sw, nw.Processor = Kw, nw.Document = Ow, nw.Comment = Sw, nw.Warning = Ww, nw.AtRule = Cw, nw.Result = Hw, nw.Input = bw, nw.Rule = Yw, nw.Root = tw, nw.Node = Mw, xw.registerPostcss(nw), Px = nw, nw.default = nw, Px
    }());
    Bx.stringify, Bx.fromJSON, Bx.plugin, Bx.parse, Bx.list, Bx.document, Bx.comment, Bx.atRule, Bx.rule, Bx.decl, Bx.root, Bx.CssSyntaxError, Bx.Declaration, Bx.Container, Bx.Processor, Bx.Document, Bx.Comment, Bx.Warning, Bx.AtRule, Bx.Result, Bx.Input, Bx.Rule, Bx.Root, Bx.Node;
    const Lx = {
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

    function gx(ww, dw) {
      const xw = null == dw ? void 0 : dw.stylesWithHoverClass.get(ww);
      if (xw) return xw;
      let sw = ww;
      try {
        sw = Bx([Hd, bd]).process(ww).css
      } catch (Kw) {
        console.warn("Failed to adapt css for replay", Kw)
      }
      return null == dw || dw.stylesWithHoverClass.set(ww, sw), sw
    }

    function ws() {
      return {
        stylesWithHoverClass: new Map
      }
    }
    const ds = "rrweb-snapshot.createSandboxedIframe() requires root to be connected to a document before creating a sandboxed iframe.",
      xs = new WeakSet;

    function ss(ww) {
      if (ww.UNSAFE_allowUnprotectedRebuild) return;
      const dw = ww.doc.defaultView;
      if (dw && (!xs.has(ww.doc) || ! function(ww) {
          if (!ww || "IFRAME" !== ww.tagName) return !1;
          if (!("sandbox" in ww)) return !1;
          const dw = Array.from(ww.sandbox);
          return 1 === dw.length && "allow-same-origin" === dw[0]
        }(dw.frameElement))) throw new Error("rrweb-snapshot.rebuild() cannot rebuild into an unprotected browser document. Use rebuildIntoSandboxedIframe() or set UNSAFE_allowUnprotectedRebuild: true only when you accept the script-execution risk.")
    }

    function Ks(ww, dw, xw, sw) {
      const {
        doc: Kw,
        hackCss: ow,
        cache: vw
      } = sw;
      ww.childNodes.length ? function(ww, dw, xw, sw) {
        const Kw = [];
        for (const Cw of ww.childNodes) Cw.type === Ww.Text && Kw.push(Cw);
        const ow = dw.split("/* rr_split */");
        for (; ow.length > 1 && ow.length > Kw.length;) ow.splice(-2, 2, ow.slice(-2).join(""));
        let vw = "";
        xw && (vw = gx(ow.join(""), sw));
        let Ow = 0,
          Sw = -1;
        for (let Ww = 0; Ww < Kw.length && Ww !== ow.length; Ww++) {
          const ww = Kw[Ww];
          let dw = ow[Ww];
          const sw = Ww < ow.length - 1 ? ow[Ww + 1] : null;
          if (xw && sw) {
            let ww = Ow,
              xw = sw.length;
            xw = Math.min(xw, 30);
            let Kw = !1;
            for (; xw > 2; xw--) {
              const dw = sw.substring(0, xw),
                ow = vw.substring(Ow).indexOf(dw);
              if (Kw = -1 !== ow, Kw) {
                ww += ow;
                break
              }
            }
            Kw || (ww += dw.length), dw = vw.substring(Ow, ww), Ow = ww
          } else xw && (dw = vw.substring(Ow)); - 1 !== Sw && (dw = dw.substring(Sw)), sw && (-1 !== Sw || dw.endsWith("0p") && sw.startsWith("x")) && (Sw = sw.indexOf("}"), -1 !== Sw && (Sw += 1, dw += sw.substring(0, Sw))), ww.textContent = dw
        }
      }(ww, xw, ow, vw) : (ow && (xw = gx(xw, vw)), dw.appendChild(Kw.createTextNode(xw)))
    }

    function os(ww, dw) {
      var xw;
      const {
        doc: sw,
        hackCss: Kw,
        cache: ow
      } = dw;
      switch (ww.type) {
        case Ww.Document:
          return sw.implementation.createDocument(null, "", null);
        case Ww.DocumentType:
          return sw.implementation.createDocumentType(ww.name || "html", ww.publicId, ww.systemId);
        case Ww.Element: {
          const Kw = function(ww) {
            let dw = Lx[ww.tagName] ? Lx[ww.tagName] : ww.tagName;
            return "link" === dw && ww.attributes._cssText && (dw = "style"), dw
          }(ww);
          let ow;
          ww.isSVG ? ow = sw.createElementNS("http://www.w3.org/2000/svg", Kw) : (ww.isCustom && (null == (xw = sw.defaultView) ? void 0 : xw.customElements) && !sw.defaultView.customElements.get(ww.tagName) && sw.defaultView.customElements.define(ww.tagName, class extends sw.defaultView.HTMLElement {}), ow = sw.createElement(Kw));
          const Ow = {};
          for (const xw in ww.attributes) {
            if (!Object.prototype.hasOwnProperty.call(ww.attributes, xw)) continue;
            let Ww = ww.attributes[xw];
            if (("option" !== Kw || "selected" !== xw || !1 !== Ww) && null !== Ww)
              if (!0 === Ww && (Ww = ""), xw.startsWith("rr_")) Ow[xw] = Ww;
              else {
                if ("string" !== typeof Ww);
                else {
                  if ("style" === Kw && "_cssText" === xw) {
                    Ks(ww, ow, Ww, dw);
                    continue
                  }
                  if ("textarea" === Kw && "value" === xw) {
                    ow.appendChild(sw.createTextNode(Ww)), ww.childNodes = [];
                    continue
                  }
                }
                try {
                  if (ww.isSVG && "xlink:href" === xw) ow.setAttributeNS("http://www.w3.org/1999/xlink", xw, Ww.toString());
                  else if ("onload" === xw || "onclick" === xw || "onmouse" === xw.substring(0, 7)) ow.setAttribute("_" + xw, Ww.toString());
                  else {
                    if ("meta" === Kw && "Content-Security-Policy" === ww.attributes["http-equiv"] && "content" === xw) {
                      ow.setAttribute("csp-content", Ww.toString());
                      continue
                    }
                    "link" === Kw && ("preload" === ww.attributes.rel && "script" === ww.attributes.as || "modulepreload" === ww.attributes.rel) || "link" === Kw && "prefetch" === ww.attributes.rel && "string" === typeof ww.attributes.href && "js" === aw(ww.attributes.href) || ("img" === Kw && ww.attributes.srcset && ww.attributes.rr_dataURL ? ow.setAttribute("rrweb-original-srcset", ww.attributes.srcset) : ow.setAttribute(xw, Ww.toString()))
                  }
                } catch (vw) {}
              }
          }
          for (const dw in Ow) {
            const xw = Ow[dw];
            if ("canvas" === Kw && "rr_dataURL" === dw) {
              const ww = sw.createElement("img");
              ww.onload = () => {
                const dw = ow.getContext("2d");
                dw && dw.drawImage(ww, 0, 0, ww.width, ww.height)
              }, ww.src = xw.toString(), ow.RRNodeType && (ow.rr_dataURL = xw.toString())
            } else if ("img" === Kw && "rr_dataURL" === dw) {
              const dw = ow;
              dw.currentSrc.startsWith("data:") || (dw.setAttribute("rrweb-original-src", ww.attributes.src), dw.src = xw.toString())
            }
            if ("rr_width" === dw) ow.style.setProperty("width", xw.toString());
            else if ("rr_height" === dw) ow.style.setProperty("height", xw.toString());
            else if ("rr_mediaCurrentTime" === dw && "number" === typeof xw) ow.currentTime = xw;
            else if ("rr_mediaState" === dw) switch (xw) {
              case "played":
                ow.play().catch((ww => console.warn("media playback error", ww)));
                break;
              case "paused":
                ow.pause()
            } else "rr_mediaPlaybackRate" === dw && "number" === typeof xw ? ow.playbackRate = xw : "rr_mediaMuted" === dw && "boolean" === typeof xw ? ow.muted = xw : "rr_mediaLoop" === dw && "boolean" === typeof xw ? ow.loop = xw : "rr_mediaVolume" === dw && "number" === typeof xw ? ow.volume = xw : "rr_open_mode" === dw && ow.setAttribute("rr_open_mode", xw)
          }
          if (ww.isShadowHost)
            if (ow.shadowRoot)
              for (; ow.shadowRoot.firstChild;) ow.shadowRoot.removeChild(ow.shadowRoot.firstChild);
            else ow.attachShadow({
              mode: "open"
            });
          return "input" !== Kw && "textarea" !== Kw || ow.setAttribute("autocomplete", "off"), ow
        }
        case Ww.Text:
          return ww.isStyle && Kw ? sw.createTextNode(gx(ww.textContent, ow)) : sw.createTextNode(ww.textContent);
        case Ww.CDATA:
          return sw.createCDATASection(ww.textContent);
        case Ww.Comment:
          return sw.createComment(ww.textContent);
        default:
          return null
      }
    }

    function vs(ww, dw) {
      const {
        doc: xw,
        mirror: sw,
        skipChild: Kw = !1,
        hackCss: ow = !0,
        afterAppend: vw,
        cache: Ow
      } = dw;
      if (sw.has(ww.id)) {
        const dw = sw.getNode(ww.id),
          xw = sw.getMeta(dw);
        if (Cw = ww, (Sw = xw) && Cw && Sw.type === Cw.type && (Sw.type === Ww.Document ? Sw.compatMode === Cw.compatMode : Sw.type === Ww.DocumentType ? Sw.name === Cw.name && Sw.publicId === Cw.publicId && Sw.systemId === Cw.systemId : Sw.type === Ww.Comment || Sw.type === Ww.Text || Sw.type === Ww.CDATA ? Sw.textContent === Cw.textContent : Sw.type === Ww.Element && Sw.tagName === Cw.tagName && JSON.stringify(Sw.attributes) === JSON.stringify(Cw.attributes) && Sw.isSVG === Cw.isSVG && Sw.needBlock === Cw.needBlock)) return sw.getNode(ww.id)
      }
      var Sw, Cw;
      let Hw = os(ww, {
        doc: xw,
        hackCss: ow,
        cache: Ow
      });
      if (!Hw) return null;
      if (ww.rootId && sw.getNode(ww.rootId) !== xw && sw.replace(ww.rootId, xw), ww.type === Ww.Document && (xw.close(), xw.open(), "BackCompat" === ww.compatMode && ww.childNodes && ww.childNodes[0].type !== Ww.DocumentType && (ww.childNodes[0].type === Ww.Element && "xmlns" in ww.childNodes[0].attributes && "http://www.w3.org/1999/xhtml" === ww.childNodes[0].attributes.xmlns ? xw.write('<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "">') : xw.write('<!DOCTYPE html PUBLIC "-//W3C//DTD HTML 4.0 Transitional//EN" "">')), Hw = xw), sw.add(Hw, ww), (ww.type === Ww.Document || ww.type === Ww.Element) && !Kw)
        for (const bw of ww.childNodes) {
          const dw = vs(bw, {
            doc: xw,
            mirror: sw,
            skipChild: !1,
            hackCss: ow,
            afterAppend: vw,
            cache: Ow
          });
          if (dw) {
            if (bw.isShadow && Iw(Hw) && Hw.shadowRoot) Hw.shadowRoot.appendChild(dw);
            else if (ww.type === Ww.Document && bw.type == Ww.Element) {
              const ww = dw;
              let xw = null;
              ww.childNodes.forEach((ww => {
                "BODY" === ww.nodeName && (xw = ww)
              })), xw ? (ww.removeChild(xw), Hw.appendChild(dw), ww.appendChild(xw)) : Hw.appendChild(dw)
            } else Hw.appendChild(dw);
            vw && vw(dw, bw.id)
          } else console.warn("Failed to rebuild", bw)
        }
      return Hw
    }

    function Os(ww, dw) {
      ss(dw);
      const {
        doc: xw,
        onVisit: sw,
        hackCss: Kw = !0,
        afterAppend: ow,
        cache: vw,
        mirror: Ow = new fw
      } = dw, Sw = vs(ww, {
        doc: xw,
        mirror: Ow,
        skipChild: !1,
        hackCss: Kw,
        afterAppend: ow,
        cache: vw
      });
      return function(ww, dw) {
        for (const sw of ww.getIds()) ww.has(sw) && (xw = ww.getNode(sw), dw(xw));
        var xw
      }(Ow, (ww => {
        sw && sw(ww),
          function(ww, dw) {
            const xw = dw.getMeta(ww);
            if ((null == xw ? void 0 : xw.type) !== Ww.Element) return;
            const sw = ww;
            for (const Kw in xw.attributes) {
              if (!Object.prototype.hasOwnProperty.call(xw.attributes, Kw) || !Kw.startsWith("rr_")) continue;
              const ww = xw.attributes[Kw];
              "rr_scrollLeft" === Kw && (sw.scrollLeft = ww), "rr_scrollTop" === Kw && (sw.scrollTop = ww)
            }
          }(ww, Ow)
      })), Sw
    }
    var Ws = Object.defineProperty,
      Ss = (ww, dw, xw) => ((ww, dw, xw) => dw in ww ? Ws(ww, dw, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: xw
      }) : ww[dw] = xw)(ww, "symbol" !== typeof dw ? dw + "" : dw, xw),
      Cs = Object.defineProperty,
      Hs = (ww, dw, xw) => ((ww, dw, xw) => dw in ww ? Cs(ww, dw, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: xw
      }) : ww[dw] = xw)(ww, "symbol" !== typeof dw ? dw + "" : dw, xw);
    Date.now().toString();
    let bs = class {
      constructor() {
        Hs(this, "idNodeMap", new Map), Hs(this, "nodeMetaMap", new WeakMap)
      }
      getId(ww) {
        var dw;
        if (!ww) return -1;
        return (null == (dw = this.getMeta(ww)) ? void 0 : dw.id) ?? -1
      }
      getNode(ww) {
        return this.idNodeMap.get(ww) || null
      }
      getIds() {
        return Array.from(this.idNodeMap.keys())
      }
      getMeta(ww) {
        return this.nodeMetaMap.get(ww) || null
      }
      removeNodeFromMap(ww) {
        const dw = this.getId(ww);
        this.idNodeMap.delete(dw), ww.childNodes && ww.childNodes.forEach((ww => this.removeNodeFromMap(ww)))
      }
      has(ww) {
        return this.idNodeMap.has(ww)
      }
      hasNode(ww) {
        return this.nodeMetaMap.has(ww)
      }
      add(ww, dw) {
        const xw = dw.id;
        this.idNodeMap.set(xw, ww), this.nodeMetaMap.set(ww, dw)
      }
      replace(ww, dw) {
        const xw = this.getNode(ww);
        if (xw) {
          const ww = this.nodeMetaMap.get(xw);
          ww && this.nodeMetaMap.set(dw, ww)
        }
        this.idNodeMap.set(ww, dw)
      }
      reset() {
        this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
      }
    };

    function ms(ww) {
      return ww && ww.__esModule && Object.prototype.hasOwnProperty.call(ww, "default") ? ww.default : ww
    }

    function Ds(ww) {
      if (ww.__esModule) return ww;
      var dw = ww.default;
      if ("function" == typeof dw) {
        var xw = function ww() {
          return this instanceof ww ? Reflect.construct(dw, arguments, this.constructor) : dw.apply(this, arguments)
        };
        xw.prototype = dw.prototype
      } else xw = {};
      return Object.defineProperty(xw, "__esModule", {
        value: !0
      }), Object.keys(ww).forEach((function(dw) {
        var sw = Object.getOwnPropertyDescriptor(ww, dw);
        Object.defineProperty(xw, dw, sw.get ? sw : {
          enumerable: !0,
          get: function() {
            return ww[dw]
          }
        })
      })), xw
    }
    var Ys, ts = {
      exports: {}
    };

    function cs() {
      if (Ys) return ts.exports;
      Ys = 1;
      var ww = String,
        dw = function() {
          return {
            isColorSupported: !1,
            reset: ww,
            bold: ww,
            dim: ww,
            italic: ww,
            underline: ww,
            inverse: ww,
            hidden: ww,
            strikethrough: ww,
            black: ww,
            red: ww,
            green: ww,
            yellow: ww,
            blue: ww,
            magenta: ww,
            cyan: ww,
            white: ww,
            gray: ww,
            bgBlack: ww,
            bgRed: ww,
            bgGreen: ww,
            bgYellow: ww,
            bgBlue: ww,
            bgMagenta: ww,
            bgCyan: ww,
            bgWhite: ww
          }
        };
      return ts.exports = dw(), ts.exports.createColors = dw, ts.exports
    }
    const Ms = Ds(Object.freeze(Object.defineProperty({
      __proto__: null,
      default: {}
    }, Symbol.toStringTag, {
      value: "Module"
    })));
    var ns, Vs;

    function Is() {
      if (Vs) return ns;
      Vs = 1;
      let ww = cs(),
        dw = Ms;
      class xw extends Error {
        constructor(ww, dw, sw, Kw, ow, vw) {
          super(ww), this.name = "CssSyntaxError", this.reason = ww, ow && (this.file = ow), Kw && (this.source = Kw), vw && (this.plugin = vw), "undefined" !== typeof dw && "undefined" !== typeof sw && ("number" === typeof dw ? (this.line = dw, this.column = sw) : (this.line = dw.line, this.column = dw.column, this.endLine = sw.line, this.endColumn = sw.column)), this.setMessage(), Error.captureStackTrace && Error.captureStackTrace(this, xw)
        }
        setMessage() {
          this.message = this.plugin ? this.plugin + ": " : "", this.message += this.file ? this.file : "<css input>", "undefined" !== typeof this.line && (this.message += ":" + this.line + ":" + this.column), this.message += ": " + this.reason
        }
        showSourceCode(xw) {
          if (!this.source) return "";
          let sw = this.source;
          null == xw && (xw = ww.isColorSupported), dw && xw && (sw = dw(sw));
          let Kw, ow, vw = sw.split(/\r?\n/),
            Ow = Math.max(this.line - 3, 0),
            Ww = Math.min(this.line + 2, vw.length),
            Sw = String(Ww).length;
          if (xw) {
            let {
              bold: dw,
              gray: xw,
              red: sw
            } = ww.createColors(!0);
            Kw = ww => dw(sw(ww)), ow = ww => xw(ww)
          } else Kw = ow = ww => ww;
          return vw.slice(Ow, Ww).map(((ww, dw) => {
            let xw = Ow + 1 + dw,
              sw = " " + (" " + xw).slice(-Sw) + " | ";
            if (xw === this.line) {
              let dw = ow(sw.replace(/\d/g, " ")) + ww.slice(0, this.column - 1).replace(/[^\t]/g, " ");
              return Kw(">") + ow(sw) + ww + "\n " + dw + Kw("^")
            }
            return " " + ow(sw) + ww
          })).join("\n")
        }
        toString() {
          let ww = this.showSourceCode();
          return ww && (ww = "\n\n" + ww + "\n"), this.name + ": " + this.message + ww
        }
      }
      return ns = xw, xw.default = xw, ns
    }
    var Ns, Ps, ys, Es, fs, ps, Ts, Us, as, As, hs, qs, us, rs, ls, ks, Qs, Rs, zs, es, Gs, Fs, Zs, Xs, Bs, Ls, gs, wK, dK, xK, sK, KK, oK, vK, OK, WK, SK, CK, HK, bK, mK, DK, YK, tK, cK, MK, nK, VK, IK, NK, PK, yK, EK, fK = {};

    function JK() {
      return Ns || (Ns = 1, fK.isClean = Symbol("isClean"), fK.my = Symbol("my")), fK
    }

    function pK() {
      if (ys) return Ps;
      ys = 1;
      const ww = {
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
      class dw {
        constructor(ww) {
          this.builder = ww
        }
        atrule(ww, dw) {
          let xw = "@" + ww.name,
            sw = ww.params ? this.rawValue(ww, "params") : "";
          if ("undefined" !== typeof ww.raws.afterName ? xw += ww.raws.afterName : sw && (xw += " "), ww.nodes) this.block(ww, xw + sw);
          else {
            let Kw = (ww.raws.between || "") + (dw ? ";" : "");
            this.builder(xw + sw + Kw, ww)
          }
        }
        beforeAfter(ww, dw) {
          let xw;
          xw = "decl" === ww.type ? this.raw(ww, null, "beforeDecl") : "comment" === ww.type ? this.raw(ww, null, "beforeComment") : "before" === dw ? this.raw(ww, null, "beforeRule") : this.raw(ww, null, "beforeClose");
          let sw = ww.parent,
            Kw = 0;
          for (; sw && "root" !== sw.type;) Kw += 1, sw = sw.parent;
          if (xw.includes("\n")) {
            let dw = this.raw(ww, null, "indent");
            if (dw.length)
              for (let ww = 0; ww < Kw; ww++) xw += dw
          }
          return xw
        }
        block(ww, dw) {
          let xw, sw = this.raw(ww, "between", "beforeOpen");
          this.builder(dw + sw + "{", ww, "start"), ww.nodes && ww.nodes.length ? (this.body(ww), xw = this.raw(ww, "after")) : xw = this.raw(ww, "after", "emptyBody"), xw && this.builder(xw), this.builder("}", ww, "end")
        }
        body(ww) {
          let dw = ww.nodes.length - 1;
          for (; dw > 0 && "comment" === ww.nodes[dw].type;) dw -= 1;
          let xw = this.raw(ww, "semicolon");
          for (let sw = 0; sw < ww.nodes.length; sw++) {
            let Kw = ww.nodes[sw],
              ow = this.raw(Kw, "before");
            ow && this.builder(ow), this.stringify(Kw, dw !== sw || xw)
          }
        }
        comment(ww) {
          let dw = this.raw(ww, "left", "commentLeft"),
            xw = this.raw(ww, "right", "commentRight");
          this.builder("/*" + dw + ww.text + xw + "*/", ww)
        }
        decl(ww, dw) {
          let xw = this.raw(ww, "between", "colon"),
            sw = ww.prop + xw + this.rawValue(ww, "value");
          ww.important && (sw += ww.raws.important || " !important"), dw && (sw += ";"), this.builder(sw, ww)
        }
        document(ww) {
          this.body(ww)
        }
        raw(dw, xw, sw) {
          let Kw;
          if (sw || (sw = xw), xw && (Kw = dw.raws[xw], "undefined" !== typeof Kw)) return Kw;
          let ow = dw.parent;
          if ("before" === sw) {
            if (!ow || "root" === ow.type && ow.first === dw) return "";
            if (ow && "document" === ow.type) return ""
          }
          if (!ow) return ww[sw];
          let vw = dw.root();
          if (vw.rawCache || (vw.rawCache = {}), "undefined" !== typeof vw.rawCache[sw]) return vw.rawCache[sw];
          if ("before" === sw || "after" === sw) return this.beforeAfter(dw, sw);
          {
            let ww = "raw" + ((Ow = sw)[0].toUpperCase() + Ow.slice(1));
            this[ww] ? Kw = this[ww](vw, dw) : vw.walk((ww => {
              if (Kw = ww.raws[xw], "undefined" !== typeof Kw) return !1
            }))
          }
          var Ow;
          return "undefined" === typeof Kw && (Kw = ww[sw]), vw.rawCache[sw] = Kw, Kw
        }
        rawBeforeClose(ww) {
          let dw;
          return ww.walk((ww => {
            if (ww.nodes && ww.nodes.length > 0 && "undefined" !== typeof ww.raws.after) return dw = ww.raws.after, dw.includes("\n") && (dw = dw.replace(/[^\n]+$/, "")), !1
          })), dw && (dw = dw.replace(/\S/g, "")), dw
        }
        rawBeforeComment(ww, dw) {
          let xw;
          return ww.walkComments((ww => {
            if ("undefined" !== typeof ww.raws.before) return xw = ww.raws.before, xw.includes("\n") && (xw = xw.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof xw ? xw = this.raw(dw, null, "beforeDecl") : xw && (xw = xw.replace(/\S/g, "")), xw
        }
        rawBeforeDecl(ww, dw) {
          let xw;
          return ww.walkDecls((ww => {
            if ("undefined" !== typeof ww.raws.before) return xw = ww.raws.before, xw.includes("\n") && (xw = xw.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof xw ? xw = this.raw(dw, null, "beforeRule") : xw && (xw = xw.replace(/\S/g, "")), xw
        }
        rawBeforeOpen(ww) {
          let dw;
          return ww.walk((ww => {
            if ("decl" !== ww.type && (dw = ww.raws.between, "undefined" !== typeof dw)) return !1
          })), dw
        }
        rawBeforeRule(ww) {
          let dw;
          return ww.walk((xw => {
            if (xw.nodes && (xw.parent !== ww || ww.first !== xw) && "undefined" !== typeof xw.raws.before) return dw = xw.raws.before, dw.includes("\n") && (dw = dw.replace(/[^\n]+$/, "")), !1
          })), dw && (dw = dw.replace(/\S/g, "")), dw
        }
        rawColon(ww) {
          let dw;
          return ww.walkDecls((ww => {
            if ("undefined" !== typeof ww.raws.between) return dw = ww.raws.between.replace(/[^\s:]/g, ""), !1
          })), dw
        }
        rawEmptyBody(ww) {
          let dw;
          return ww.walk((ww => {
            if (ww.nodes && 0 === ww.nodes.length && (dw = ww.raws.after, "undefined" !== typeof dw)) return !1
          })), dw
        }
        rawIndent(ww) {
          if (ww.raws.indent) return ww.raws.indent;
          let dw;
          return ww.walk((xw => {
            let sw = xw.parent;
            if (sw && sw !== ww && sw.parent && sw.parent === ww && "undefined" !== typeof xw.raws.before) {
              let ww = xw.raws.before.split("\n");
              return dw = ww[ww.length - 1], dw = dw.replace(/\S/g, ""), !1
            }
          })), dw
        }
        rawSemicolon(ww) {
          let dw;
          return ww.walk((ww => {
            if (ww.nodes && ww.nodes.length && "decl" === ww.last.type && (dw = ww.raws.semicolon, "undefined" !== typeof dw)) return !1
          })), dw
        }
        rawValue(ww, dw) {
          let xw = ww[dw],
            sw = ww.raws[dw];
          return sw && sw.value === xw ? sw.raw : xw
        }
        root(ww) {
          this.body(ww), ww.raws.after && this.builder(ww.raws.after)
        }
        rule(ww) {
          this.block(ww, this.rawValue(ww, "selector")), ww.raws.ownSemicolon && this.builder(ww.raws.ownSemicolon, ww, "end")
        }
        stringify(ww, dw) {
          if (!this[ww.type]) throw new Error("Unknown AST node type " + ww.type + ". Maybe you need to change PostCSS stringifier.");
          this[ww.type](ww, dw)
        }
      }
      return Ps = dw, dw.default = dw, Ps
    }

    function TK() {
      if (fs) return Es;
      fs = 1;
      let ww = pK();

      function dw(dw, xw) {
        new ww(xw).stringify(dw)
      }
      return Es = dw, dw.default = dw, Es
    }

    function UK() {
      if (Ts) return ps;
      Ts = 1;
      let {
        isClean: ww,
        my: dw
      } = JK(), xw = Is(), sw = pK(), Kw = TK();

      function ow(ww, dw) {
        let xw = new ww.constructor;
        for (let sw in ww) {
          if (!Object.prototype.hasOwnProperty.call(ww, sw)) continue;
          if ("proxyCache" === sw) continue;
          let Kw = ww[sw],
            vw = typeof Kw;
          "parent" === sw && "object" === vw ? dw && (xw[sw] = dw) : "source" === sw ? xw[sw] = Kw : Array.isArray(Kw) ? xw[sw] = Kw.map((ww => ow(ww, xw))) : ("object" === vw && null !== Kw && (Kw = ow(Kw)), xw[sw] = Kw)
        }
        return xw
      }
      class vw {
        constructor() {
          let xw = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          this.raws = {}, this[ww] = !1, this[dw] = !0;
          for (let ww in xw)
            if ("nodes" === ww) {
              this.nodes = [];
              for (let dw of xw[ww]) "function" === typeof dw.clone ? this.append(dw.clone()) : this.append(dw)
            } else this[ww] = xw[ww]
        }
        addToError(ww) {
          if (ww.postcssNode = this, ww.stack && this.source && /\n\s{4}at /.test(ww.stack)) {
            let dw = this.source;
            ww.stack = ww.stack.replace(/\n\s{4}at /, `$&${dw.input.from}:${dw.start.line}:${dw.start.column}$&`)
          }
          return ww
        }
        after(ww) {
          return this.parent.insertAfter(this, ww), this
        }
        assign() {
          let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          for (let dw in ww) this[dw] = ww[dw];
          return this
        }
        before(ww) {
          return this.parent.insertBefore(this, ww), this
        }
        cleanRaws(ww) {
          delete this.raws.before, delete this.raws.after, ww || delete this.raws.between
        }
        clone() {
          let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            dw = ow(this);
          for (let xw in ww) dw[xw] = ww[xw];
          return dw
        }
        cloneAfter() {
          let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            dw = this.clone(ww);
          return this.parent.insertAfter(this, dw), dw
        }
        cloneBefore() {
          let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            dw = this.clone(ww);
          return this.parent.insertBefore(this, dw), dw
        }
        error(ww) {
          let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.source) {
            let {
              end: xw,
              start: sw
            } = this.rangeBy(dw);
            return this.source.input.error(ww, {
              column: sw.column,
              line: sw.line
            }, {
              column: xw.column,
              line: xw.line
            }, dw)
          }
          return new xw(ww)
        }
        getProxyProcessor() {
          return {
            get: (ww, dw) => "proxyOf" === dw ? ww : "root" === dw ? () => ww.root().toProxy() : ww[dw],
            set: (ww, dw, xw) => (ww[dw] === xw || (ww[dw] = xw, "prop" !== dw && "value" !== dw && "name" !== dw && "params" !== dw && "important" !== dw && "text" !== dw || ww.markDirty()), !0)
          }
        }
        markDirty() {
          if (this[ww]) {
            this[ww] = !1;
            let dw = this;
            for (; dw = dw.parent;) dw[ww] = !1
          }
        }
        next() {
          if (!this.parent) return;
          let ww = this.parent.index(this);
          return this.parent.nodes[ww + 1]
        }
        positionBy(ww, dw) {
          let xw = this.source.start;
          if (ww.index) xw = this.positionInside(ww.index, dw);
          else if (ww.word) {
            let sw = (dw = this.toString()).indexOf(ww.word); - 1 !== sw && (xw = this.positionInside(sw, dw))
          }
          return xw
        }
        positionInside(ww, dw) {
          let xw = dw || this.toString(),
            sw = this.source.start.column,
            Kw = this.source.start.line;
          for (let ow = 0; ow < ww; ow++) "\n" === xw[ow] ? (sw = 1, Kw += 1) : sw += 1;
          return {
            column: sw,
            line: Kw
          }
        }
        prev() {
          if (!this.parent) return;
          let ww = this.parent.index(this);
          return this.parent.nodes[ww - 1]
        }
        rangeBy(ww) {
          let dw = {
              column: this.source.start.column,
              line: this.source.start.line
            },
            xw = this.source.end ? {
              column: this.source.end.column + 1,
              line: this.source.end.line
            } : {
              column: dw.column + 1,
              line: dw.line
            };
          if (ww.word) {
            let sw = this.toString(),
              Kw = sw.indexOf(ww.word); - 1 !== Kw && (dw = this.positionInside(Kw, sw), xw = this.positionInside(Kw + ww.word.length, sw))
          } else ww.start ? dw = {
            column: ww.start.column,
            line: ww.start.line
          } : ww.index && (dw = this.positionInside(ww.index)), ww.end ? xw = {
            column: ww.end.column,
            line: ww.end.line
          } : "number" === typeof ww.endIndex ? xw = this.positionInside(ww.endIndex) : ww.index && (xw = this.positionInside(ww.index + 1));
          return (xw.line < dw.line || xw.line === dw.line && xw.column <= dw.column) && (xw = {
            column: dw.column + 1,
            line: dw.line
          }), {
            end: xw,
            start: dw
          }
        }
        raw(ww, dw) {
          return (new sw).raw(this, ww, dw)
        }
        remove() {
          return this.parent && this.parent.removeChild(this), this.parent = void 0, this
        }
        replaceWith() {
          if (this.parent) {
            let sw = this,
              Kw = !1;
            for (var ww = arguments.length, dw = new Array(ww), xw = 0; xw < ww; xw++) dw[xw] = arguments[xw];
            for (let ww of dw) ww === this ? Kw = !0 : Kw ? (this.parent.insertAfter(sw, ww), sw = ww) : this.parent.insertBefore(sw, ww);
            Kw || this.remove()
          }
          return this
        }
        root() {
          let ww = this;
          for (; ww.parent && "document" !== ww.parent.type;) ww = ww.parent;
          return ww
        }
        toJSON(ww, dw) {
          let xw = {},
            sw = null == dw;
          dw = dw || new Map;
          let Kw = 0;
          for (let ow in this) {
            if (!Object.prototype.hasOwnProperty.call(this, ow)) continue;
            if ("parent" === ow || "proxyCache" === ow) continue;
            let ww = this[ow];
            if (Array.isArray(ww)) xw[ow] = ww.map((ww => "object" === typeof ww && ww.toJSON ? ww.toJSON(null, dw) : ww));
            else if ("object" === typeof ww && ww.toJSON) xw[ow] = ww.toJSON(null, dw);
            else if ("source" === ow) {
              let sw = dw.get(ww.input);
              null == sw && (sw = Kw, dw.set(ww.input, Kw), Kw++), xw[ow] = {
                end: ww.end,
                inputId: sw,
                start: ww.start
              }
            } else xw[ow] = ww
          }
          return sw && (xw.inputs = [...dw.keys()].map((ww => ww.toJSON()))), xw
        }
        toProxy() {
          return this.proxyCache || (this.proxyCache = new Proxy(this, this.getProxyProcessor())), this.proxyCache
        }
        toString() {
          let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Kw;
          ww.stringify && (ww = ww.stringify);
          let dw = "";
          return ww(this, (ww => {
            dw += ww
          })), dw
        }
        warn(ww, dw, xw) {
          let sw = {
            node: this
          };
          for (let Kw in xw) sw[Kw] = xw[Kw];
          return ww.warn(dw, sw)
        }
        get proxyOf() {
          return this
        }
      }
      return ps = vw, vw.default = vw, ps
    }

    function iK() {
      if (as) return Us;
      as = 1;
      let ww = UK();
      class dw extends ww {
        constructor(ww) {
          ww && "undefined" !== typeof ww.value && "string" !== typeof ww.value && (ww = {
            ...ww,
            value: String(ww.value)
          }), super(ww), this.type = "decl"
        }
        get variable() {
          return this.prop.startsWith("--") || "$" === this.prop[0]
        }
      }
      return Us = dw, dw.default = dw, Us
    }

    function aK() {
      if (hs) return As;
      hs = 1;
      return As = {
        nanoid: function() {
          let ww = "",
            dw = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 21;
          for (; dw--;) ww += "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict" [64 * Math.random() | 0];
          return ww
        },
        customAlphabet: function(ww) {
          let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 21;
          return function() {
            let xw = "",
              sw = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : dw;
            for (; sw--;) xw += ww[Math.random() * ww.length | 0];
            return xw
          }
        }
      }, As
    }

    function AK() {
      if (us) return qs;
      us = 1;
      let {
        SourceMapConsumer: ww,
        SourceMapGenerator: dw
      } = Ms, {
        existsSync: xw,
        readFileSync: sw
      } = Ms, {
        dirname: Kw,
        join: ow
      } = Ms;
      class vw {
        constructor(ww, dw) {
          if (!1 === dw.map) return;
          this.loadAnnotation(ww), this.inline = this.startWith(this.annotation, "data:");
          let xw = dw.map ? dw.map.prev : void 0,
            sw = this.loadMap(dw.from, xw);
          !this.mapFile && dw.from && (this.mapFile = dw.from), this.mapFile && (this.root = Kw(this.mapFile)), sw && (this.text = sw)
        }
        consumer() {
          return this.consumerCache || (this.consumerCache = new ww(this.text)), this.consumerCache
        }
        decodeInline(ww) {
          if (/^data:application\/json;charset=utf-?8,/.test(ww) || /^data:application\/json,/.test(ww)) return decodeURIComponent(ww.substr(RegExp.lastMatch.length));
          if (/^data:application\/json;charset=utf-?8;base64,/.test(ww) || /^data:application\/json;base64,/.test(ww)) return dw = ww.substr(RegExp.lastMatch.length), Buffer ? Buffer.from(dw, "base64").toString() : window.atob(dw);
          var dw;
          let xw = ww.match(/data:application\/json;([^,]+),/)[1];
          throw new Error("Unsupported source map encoding " + xw)
        }
        getAnnotationURL(ww) {
          return ww.replace(/^\/\*\s*# sourceMappingURL=/, "").trim()
        }
        isMap(ww) {
          return "object" === typeof ww && ("string" === typeof ww.mappings || "string" === typeof ww._mappings || Array.isArray(ww.sections))
        }
        loadAnnotation(ww) {
          let dw = ww.match(/\/\*\s*# sourceMappingURL=/gm);
          if (!dw) return;
          let xw = ww.lastIndexOf(dw.pop()),
            sw = ww.indexOf("*/", xw);
          xw > -1 && sw > -1 && (this.annotation = this.getAnnotationURL(ww.substring(xw, sw)))
        }
        loadFile(ww) {
          if (this.root = Kw(ww), xw(ww)) return this.mapFile = ww, sw(ww, "utf-8").toString().trim()
        }
        loadMap(xw, sw) {
          if (!1 === sw) return !1;
          if (sw) {
            if ("string" === typeof sw) return sw;
            if ("function" !== typeof sw) {
              if (sw instanceof ww) return dw.fromSourceMap(sw).toString();
              if (sw instanceof dw) return sw.toString();
              if (this.isMap(sw)) return JSON.stringify(sw);
              throw new Error("Unsupported previous source map format: " + sw.toString())
            } {
              let ww = sw(xw);
              if (ww) {
                let dw = this.loadFile(ww);
                if (!dw) throw new Error("Unable to load previous source map: " + ww.toString());
                return dw
              }
            }
          } else {
            if (this.inline) return this.decodeInline(this.annotation);
            if (this.annotation) {
              let ww = this.annotation;
              return xw && (ww = ow(Kw(xw), ww)), this.loadFile(ww)
            }
          }
        }
        startWith(ww, dw) {
          return !!ww && ww.substr(0, dw.length) === dw
        }
        withContent() {
          return !!(this.consumer().sourcesContent && this.consumer().sourcesContent.length > 0)
        }
      }
      return qs = vw, vw.default = vw, qs
    }

    function jK() {
      if (ls) return rs;
      ls = 1;
      let {
        SourceMapConsumer: ww,
        SourceMapGenerator: dw
      } = Ms, {
        fileURLToPath: xw,
        pathToFileURL: sw
      } = Ms, {
        isAbsolute: Kw,
        resolve: ow
      } = Ms, {
        nanoid: vw
      } = aK(), Ow = Ms, Ww = Is(), Sw = AK(), Cw = Symbol("fromOffsetCache"), Hw = Boolean(ww && dw), bw = Boolean(ow && Kw);
      class mw {
        constructor(ww) {
          let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (null === ww || "undefined" === typeof ww || "object" === typeof ww && !ww.toString) throw new Error(`PostCSS received ${ww} instead of CSS string`);
          if (this.css = ww.toString(), "\ufeff" === this.css[0] || "\ufffe" === this.css[0] ? (this.hasBOM = !0, this.css = this.css.slice(1)) : this.hasBOM = !1, dw.from && (!bw || /^\w+:\/\//.test(dw.from) || Kw(dw.from) ? this.file = dw.from : this.file = ow(dw.from)), bw && Hw) {
            let ww = new Sw(this.css, dw);
            if (ww.text) {
              this.map = ww;
              let dw = ww.consumer().file;
              !this.file && dw && (this.file = this.mapResolve(dw))
            }
          }
          this.file || (this.id = "<input css " + vw(6) + ">"), this.map && (this.map.file = this.from)
        }
        error(ww, dw, xw) {
          let Kw, ow, vw, Ow = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
          if (dw && "object" === typeof dw) {
            let ww = dw,
              sw = xw;
            if ("number" === typeof ww.offset) {
              let sw = this.fromOffset(ww.offset);
              dw = sw.line, xw = sw.col
            } else dw = ww.line, xw = ww.column;
            if ("number" === typeof sw.offset) {
              let ww = this.fromOffset(sw.offset);
              ow = ww.line, vw = ww.col
            } else ow = sw.line, vw = sw.column
          } else if (!xw) {
            let ww = this.fromOffset(dw);
            dw = ww.line, xw = ww.col
          }
          let Sw = this.origin(dw, xw, ow, vw);
          return Kw = Sw ? new Ww(ww, void 0 === Sw.endLine ? Sw.line : {
            column: Sw.column,
            line: Sw.line
          }, void 0 === Sw.endLine ? Sw.column : {
            column: Sw.endColumn,
            line: Sw.endLine
          }, Sw.source, Sw.file, Ow.plugin) : new Ww(ww, void 0 === ow ? dw : {
            column: xw,
            line: dw
          }, void 0 === ow ? xw : {
            column: vw,
            line: ow
          }, this.css, this.file, Ow.plugin), Kw.input = {
            column: xw,
            endColumn: vw,
            endLine: ow,
            line: dw,
            source: this.css
          }, this.file && (sw && (Kw.input.url = sw(this.file).toString()), Kw.input.file = this.file), Kw
        }
        fromOffset(ww) {
          let dw, xw;
          if (this[Cw]) xw = this[Cw];
          else {
            let ww = this.css.split("\n");
            xw = new Array(ww.length);
            let dw = 0;
            for (let sw = 0, Kw = ww.length; sw < Kw; sw++) xw[sw] = dw, dw += ww[sw].length + 1;
            this[Cw] = xw
          }
          dw = xw[xw.length - 1];
          let sw = 0;
          if (ww >= dw) sw = xw.length - 1;
          else {
            let dw, Kw = xw.length - 2;
            for (; sw < Kw;)
              if (dw = sw + (Kw - sw >> 1), ww < xw[dw]) Kw = dw - 1;
              else {
                if (!(ww >= xw[dw + 1])) {
                  sw = dw;
                  break
                }
                sw = dw + 1
              }
          }
          return {
            col: ww - xw[sw] + 1,
            line: sw + 1
          }
        }
        mapResolve(ww) {
          return /^\w+:\/\//.test(ww) ? ww : ow(this.map.consumer().sourceRoot || this.map.root || ".", ww)
        }
        origin(ww, dw, ow, vw) {
          if (!this.map) return !1;
          let Ow, Ww, Sw = this.map.consumer(),
            Cw = Sw.originalPositionFor({
              column: dw,
              line: ww
            });
          if (!Cw.source) return !1;
          "number" === typeof ow && (Ow = Sw.originalPositionFor({
            column: vw,
            line: ow
          })), Ww = Kw(Cw.source) ? sw(Cw.source) : new URL(Cw.source, this.map.consumer().sourceRoot || sw(this.map.mapFile));
          let Hw = {
            column: Cw.column,
            endColumn: Ow && Ow.column,
            endLine: Ow && Ow.line,
            line: Cw.line,
            url: Ww.toString()
          };
          if ("file:" === Ww.protocol) {
            if (!xw) throw new Error("file: protocol is not available in this PostCSS build");
            Hw.file = xw(Ww)
          }
          let bw = Sw.sourceContentFor(Cw.source);
          return bw && (Hw.source = bw), Hw
        }
        toJSON() {
          let ww = {};
          for (let dw of ["hasBOM", "css", "file", "id"]) null != this[dw] && (ww[dw] = this[dw]);
          return this.map && (ww.map = {
            ...this.map
          }, ww.map.consumerCache && (ww.map.consumerCache = void 0)), ww
        }
        get from() {
          return this.file || this.id
        }
      }
      return rs = mw, mw.default = mw, Ow && Ow.registerInput && Ow.registerInput(mw), rs
    }

    function hK() {
      if (Qs) return ks;
      Qs = 1;
      let {
        SourceMapConsumer: ww,
        SourceMapGenerator: dw
      } = Ms, {
        dirname: xw,
        relative: sw,
        resolve: Kw,
        sep: ow
      } = Ms, {
        pathToFileURL: vw
      } = Ms, Ow = jK(), Ww = Boolean(ww && dw), Sw = Boolean(xw && Kw && sw && ow);
      return ks = class {
        constructor(ww, dw, xw, sw) {
          this.stringify = ww, this.mapOpts = xw.map || {}, this.root = dw, this.opts = xw, this.css = sw, this.originalCSS = sw, this.usesFileUrls = !this.mapOpts.from && this.mapOpts.absolute, this.memoizedFileURLs = new Map, this.memoizedPaths = new Map, this.memoizedURLs = new Map
        }
        addAnnotation() {
          let ww;
          ww = this.isInline() ? "data:application/json;base64," + this.toBase64(this.map.toString()) : "string" === typeof this.mapOpts.annotation ? this.mapOpts.annotation : "function" === typeof this.mapOpts.annotation ? this.mapOpts.annotation(this.opts.to, this.root) : this.outputFile() + ".map";
          let dw = "\n";
          this.css.includes("\r\n") && (dw = "\r\n"), this.css += dw + "/*# sourceMappingURL=" + ww + " */"
        }
        applyPrevMaps() {
          for (let dw of this.previous()) {
            let sw, Kw = this.toUrl(this.path(dw.file)),
              ow = dw.root || xw(dw.file);
            !1 === this.mapOpts.sourcesContent ? (sw = new ww(dw.text), sw.sourcesContent && (sw.sourcesContent = null)) : sw = dw.consumer(), this.map.applySourceMap(sw, Kw, this.toUrl(this.path(ow)))
          }
        }
        clearAnnotation() {
          if (!1 !== this.mapOpts.annotation)
            if (this.root) {
              let ww;
              for (let dw = this.root.nodes.length - 1; dw >= 0; dw--) ww = this.root.nodes[dw], "comment" === ww.type && 0 === ww.text.indexOf("# sourceMappingURL=") && this.root.removeChild(dw)
            } else this.css && (this.css = this.css.replace(/\n*?\/\*#[\S\s]*?\*\/$/gm, ""))
        }
        generate() {
          if (this.clearAnnotation(), Sw && Ww && this.isMap()) return this.generateMap();
          {
            let ww = "";
            return this.stringify(this.root, (dw => {
              ww += dw
            })), [ww]
          }
        }
        generateMap() {
          if (this.root) this.generateString();
          else if (1 === this.previous().length) {
            let ww = this.previous()[0].consumer();
            ww.file = this.outputFile(), this.map = dw.fromSourceMap(ww, {
              ignoreInvalidMapping: !0
            })
          } else this.map = new dw({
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
          this.css = "", this.map = new dw({
            file: this.outputFile(),
            ignoreInvalidMapping: !0
          });
          let ww, xw, sw = 1,
            Kw = 1,
            ow = "<no source>",
            vw = {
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
          this.stringify(this.root, ((dw, Ow, Ww) => {
            if (this.css += dw, Ow && "end" !== Ww && (vw.generated.line = sw, vw.generated.column = Kw - 1, Ow.source && Ow.source.start ? (vw.source = this.sourcePath(Ow), vw.original.line = Ow.source.start.line, vw.original.column = Ow.source.start.column - 1, this.map.addMapping(vw)) : (vw.source = ow, vw.original.line = 1, vw.original.column = 0, this.map.addMapping(vw))), ww = dw.match(/\n/g), ww ? (sw += ww.length, xw = dw.lastIndexOf("\n"), Kw = dw.length - xw) : Kw += dw.length, Ow && "start" !== Ww) {
              let ww = Ow.parent || {
                raws: {}
              };
              ("decl" === Ow.type || "atrule" === Ow.type && !Ow.nodes) && Ow === ww.last && !ww.raws.semicolon || (Ow.source && Ow.source.end ? (vw.source = this.sourcePath(Ow), vw.original.line = Ow.source.end.line, vw.original.column = Ow.source.end.column - 1, vw.generated.line = sw, vw.generated.column = Kw - 2, this.map.addMapping(vw)) : (vw.source = ow, vw.original.line = 1, vw.original.column = 0, vw.generated.line = sw, vw.generated.column = Kw - 1, this.map.addMapping(vw)))
            }
          }))
        }
        isAnnotation() {
          return !!this.isInline() || ("undefined" !== typeof this.mapOpts.annotation ? this.mapOpts.annotation : !this.previous().length || this.previous().some((ww => ww.annotation)))
        }
        isInline() {
          if ("undefined" !== typeof this.mapOpts.inline) return this.mapOpts.inline;
          let ww = this.mapOpts.annotation;
          return ("undefined" === typeof ww || !0 === ww) && (!this.previous().length || this.previous().some((ww => ww.inline)))
        }
        isMap() {
          return "undefined" !== typeof this.opts.map ? !!this.opts.map : this.previous().length > 0
        }
        isSourcesContent() {
          return "undefined" !== typeof this.mapOpts.sourcesContent ? this.mapOpts.sourcesContent : !this.previous().length || this.previous().some((ww => ww.withContent()))
        }
        outputFile() {
          return this.opts.to ? this.path(this.opts.to) : this.opts.from ? this.path(this.opts.from) : "to.css"
        }
        path(ww) {
          if (this.mapOpts.absolute) return ww;
          if (60 === ww.charCodeAt(0)) return ww;
          if (/^\w+:\/\//.test(ww)) return ww;
          let dw = this.memoizedPaths.get(ww);
          if (dw) return dw;
          let ow = this.opts.to ? xw(this.opts.to) : ".";
          "string" === typeof this.mapOpts.annotation && (ow = xw(Kw(ow, this.mapOpts.annotation)));
          let vw = sw(ow, ww);
          return this.memoizedPaths.set(ww, vw), vw
        }
        previous() {
          if (!this.previousMaps)
            if (this.previousMaps = [], this.root) this.root.walk((ww => {
              if (ww.source && ww.source.input.map) {
                let dw = ww.source.input.map;
                this.previousMaps.includes(dw) || this.previousMaps.push(dw)
              }
            }));
            else {
              let ww = new Ow(this.originalCSS, this.opts);
              ww.map && this.previousMaps.push(ww.map)
            } return this.previousMaps
        }
        setSourcesContent() {
          let ww = {};
          if (this.root) this.root.walk((dw => {
            if (dw.source) {
              let xw = dw.source.input.from;
              if (xw && !ww[xw]) {
                ww[xw] = !0;
                let sw = this.usesFileUrls ? this.toFileUrl(xw) : this.toUrl(this.path(xw));
                this.map.setSourceContent(sw, dw.source.input.css)
              }
            }
          }));
          else if (this.css) {
            let ww = this.opts.from ? this.toUrl(this.path(this.opts.from)) : "<no source>";
            this.map.setSourceContent(ww, this.css)
          }
        }
        sourcePath(ww) {
          return this.mapOpts.from ? this.toUrl(this.mapOpts.from) : this.usesFileUrls ? this.toFileUrl(ww.source.input.from) : this.toUrl(this.path(ww.source.input.from))
        }
        toBase64(ww) {
          return Buffer ? Buffer.from(ww).toString("base64") : window.btoa(unescape(encodeURIComponent(ww)))
        }
        toFileUrl(ww) {
          let dw = this.memoizedFileURLs.get(ww);
          if (dw) return dw;
          if (vw) {
            let dw = vw(ww).toString();
            return this.memoizedFileURLs.set(ww, dw), dw
          }
          throw new Error("`map.absolute` option is not available in this PostCSS build")
        }
        toUrl(ww) {
          let dw = this.memoizedURLs.get(ww);
          if (dw) return dw;
          "\\" === ow && (ww = ww.replace(/\\/g, "/"));
          let xw = encodeURI(ww).replace(/[#?]/g, encodeURIComponent);
          return this.memoizedURLs.set(ww, xw), xw
        }
      }
    }

    function qK() {
      if (zs) return Rs;
      zs = 1;
      let ww = UK();
      class dw extends ww {
        constructor(ww) {
          super(ww), this.type = "comment"
        }
      }
      return Rs = dw, dw.default = dw, Rs
    }

    function uK() {
      if (Gs) return es;
      Gs = 1;
      let ww, dw, xw, sw, {
          isClean: Kw,
          my: ow
        } = JK(),
        vw = iK(),
        Ow = qK(),
        Ww = UK();

      function Sw(ww) {
        return ww.map((ww => (ww.nodes && (ww.nodes = Sw(ww.nodes)), delete ww.source, ww)))
      }

      function Cw(ww) {
        if (ww[Kw] = !1, ww.proxyOf.nodes)
          for (let dw of ww.proxyOf.nodes) Cw(dw)
      }
      class Hw extends Ww {
        append() {
          for (var ww = arguments.length, dw = new Array(ww), xw = 0; xw < ww; xw++) dw[xw] = arguments[xw];
          for (let sw of dw) {
            let ww = this.normalize(sw, this.last);
            for (let dw of ww) this.proxyOf.nodes.push(dw)
          }
          return this.markDirty(), this
        }
        cleanRaws(ww) {
          if (super.cleanRaws(ww), this.nodes)
            for (let dw of this.nodes) dw.cleanRaws(ww)
        }
        each(ww) {
          if (!this.proxyOf.nodes) return;
          let dw, xw, sw = this.getIterator();
          for (; this.indexes[sw] < this.proxyOf.nodes.length && (dw = this.indexes[sw], xw = ww(this.proxyOf.nodes[dw], dw), !1 !== xw);) this.indexes[sw] += 1;
          return delete this.indexes[sw], xw
        }
        every(ww) {
          return this.nodes.every(ww)
        }
        getIterator() {
          this.lastEach || (this.lastEach = 0), this.indexes || (this.indexes = {}), this.lastEach += 1;
          let ww = this.lastEach;
          return this.indexes[ww] = 0, ww
        }
        getProxyProcessor() {
          return {
            get: (ww, dw) => "proxyOf" === dw ? ww : ww[dw] ? "each" === dw || "string" === typeof dw && dw.startsWith("walk") ? function() {
              for (var xw = arguments.length, sw = new Array(xw), Kw = 0; Kw < xw; Kw++) sw[Kw] = arguments[Kw];
              return ww[dw](...sw.map((ww => "function" === typeof ww ? (dw, xw) => ww(dw.toProxy(), xw) : ww)))
            } : "every" === dw || "some" === dw ? xw => ww[dw]((function(ww) {
              for (var dw = arguments.length, sw = new Array(dw > 1 ? dw - 1 : 0), Kw = 1; Kw < dw; Kw++) sw[Kw - 1] = arguments[Kw];
              return xw(ww.toProxy(), ...sw)
            })) : "root" === dw ? () => ww.root().toProxy() : "nodes" === dw ? ww.nodes.map((ww => ww.toProxy())) : "first" === dw || "last" === dw ? ww[dw].toProxy() : ww[dw] : ww[dw],
            set: (ww, dw, xw) => (ww[dw] === xw || (ww[dw] = xw, "name" !== dw && "params" !== dw && "selector" !== dw || ww.markDirty()), !0)
          }
        }
        index(ww) {
          return "number" === typeof ww ? ww : (ww.proxyOf && (ww = ww.proxyOf), this.proxyOf.nodes.indexOf(ww))
        }
        insertAfter(ww, dw) {
          let xw, sw = this.index(ww),
            Kw = this.normalize(dw, this.proxyOf.nodes[sw]).reverse();
          sw = this.index(ww);
          for (let ow of Kw) this.proxyOf.nodes.splice(sw + 1, 0, ow);
          for (let ow in this.indexes) xw = this.indexes[ow], sw < xw && (this.indexes[ow] = xw + Kw.length);
          return this.markDirty(), this
        }
        insertBefore(ww, dw) {
          let xw, sw = this.index(ww),
            Kw = 0 === sw && "prepend",
            ow = this.normalize(dw, this.proxyOf.nodes[sw], Kw).reverse();
          sw = this.index(ww);
          for (let vw of ow) this.proxyOf.nodes.splice(sw, 0, vw);
          for (let vw in this.indexes) xw = this.indexes[vw], sw <= xw && (this.indexes[vw] = xw + ow.length);
          return this.markDirty(), this
        }
        normalize(sw, Ww) {
          if ("string" === typeof sw) sw = Sw(ww(sw).nodes);
          else if ("undefined" === typeof sw) sw = [];
          else if (Array.isArray(sw)) {
            sw = sw.slice(0);
            for (let ww of sw) ww.parent && ww.parent.removeChild(ww, "ignore")
          } else if ("root" === sw.type && "document" !== this.type) {
            sw = sw.nodes.slice(0);
            for (let ww of sw) ww.parent && ww.parent.removeChild(ww, "ignore")
          } else if (sw.type) sw = [sw];
          else if (sw.prop) {
            if ("undefined" === typeof sw.value) throw new Error("Value field is missed in node creation");
            "string" !== typeof sw.value && (sw.value = String(sw.value)), sw = [new vw(sw)]
          } else if (sw.selector) sw = [new dw(sw)];
          else if (sw.name) sw = [new xw(sw)];
          else {
            if (!sw.text) throw new Error("Unknown node type in node creation");
            sw = [new Ow(sw)]
          }
          return sw.map((ww => (ww[ow] || Hw.rebuild(ww), (ww = ww.proxyOf).parent && ww.parent.removeChild(ww), ww[Kw] && Cw(ww), "undefined" === typeof ww.raws.before && Ww && "undefined" !== typeof Ww.raws.before && (ww.raws.before = Ww.raws.before.replace(/\S/g, "")), ww.parent = this.proxyOf, ww)))
        }
        prepend() {
          for (var ww = arguments.length, dw = new Array(ww), xw = 0; xw < ww; xw++) dw[xw] = arguments[xw];
          dw = dw.reverse();
          for (let sw of dw) {
            let ww = this.normalize(sw, this.first, "prepend").reverse();
            for (let dw of ww) this.proxyOf.nodes.unshift(dw);
            for (let dw in this.indexes) this.indexes[dw] = this.indexes[dw] + ww.length
          }
          return this.markDirty(), this
        }
        push(ww) {
          return ww.parent = this, this.proxyOf.nodes.push(ww), this
        }
        removeAll() {
          for (let ww of this.proxyOf.nodes) ww.parent = void 0;
          return this.proxyOf.nodes = [], this.markDirty(), this
        }
        removeChild(ww) {
          let dw;
          ww = this.index(ww), this.proxyOf.nodes[ww].parent = void 0, this.proxyOf.nodes.splice(ww, 1);
          for (let xw in this.indexes) dw = this.indexes[xw], dw >= ww && (this.indexes[xw] = dw - 1);
          return this.markDirty(), this
        }
        replaceValues(ww, dw, xw) {
          return xw || (xw = dw, dw = {}), this.walkDecls((sw => {
            dw.props && !dw.props.includes(sw.prop) || dw.fast && !sw.value.includes(dw.fast) || (sw.value = sw.value.replace(ww, xw))
          })), this.markDirty(), this
        }
        some(ww) {
          return this.nodes.some(ww)
        }
        walk(ww) {
          return this.each(((dw, xw) => {
            let sw;
            try {
              sw = ww(dw, xw)
            } catch (Kw) {
              throw dw.addToError(Kw)
            }
            return !1 !== sw && dw.walk && (sw = dw.walk(ww)), sw
          }))
        }
        walkAtRules(ww, dw) {
          return dw ? ww instanceof RegExp ? this.walk(((xw, sw) => {
            if ("atrule" === xw.type && ww.test(xw.name)) return dw(xw, sw)
          })) : this.walk(((xw, sw) => {
            if ("atrule" === xw.type && xw.name === ww) return dw(xw, sw)
          })) : (dw = ww, this.walk(((ww, xw) => {
            if ("atrule" === ww.type) return dw(ww, xw)
          })))
        }
        walkComments(ww) {
          return this.walk(((dw, xw) => {
            if ("comment" === dw.type) return ww(dw, xw)
          }))
        }
        walkDecls(ww, dw) {
          return dw ? ww instanceof RegExp ? this.walk(((xw, sw) => {
            if ("decl" === xw.type && ww.test(xw.prop)) return dw(xw, sw)
          })) : this.walk(((xw, sw) => {
            if ("decl" === xw.type && xw.prop === ww) return dw(xw, sw)
          })) : (dw = ww, this.walk(((ww, xw) => {
            if ("decl" === ww.type) return dw(ww, xw)
          })))
        }
        walkRules(ww, dw) {
          return dw ? ww instanceof RegExp ? this.walk(((xw, sw) => {
            if ("rule" === xw.type && ww.test(xw.selector)) return dw(xw, sw)
          })) : this.walk(((xw, sw) => {
            if ("rule" === xw.type && xw.selector === ww) return dw(xw, sw)
          })) : (dw = ww, this.walk(((ww, xw) => {
            if ("rule" === ww.type) return dw(ww, xw)
          })))
        }
        get first() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[0]
        }
        get last() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[this.proxyOf.nodes.length - 1]
        }
      }
      return Hw.registerParse = dw => {
        ww = dw
      }, Hw.registerRule = ww => {
        dw = ww
      }, Hw.registerAtRule = ww => {
        xw = ww
      }, Hw.registerRoot = ww => {
        sw = ww
      }, es = Hw, Hw.default = Hw, Hw.rebuild = ww => {
        "atrule" === ww.type ? Object.setPrototypeOf(ww, xw.prototype) : "rule" === ww.type ? Object.setPrototypeOf(ww, dw.prototype) : "decl" === ww.type ? Object.setPrototypeOf(ww, vw.prototype) : "comment" === ww.type ? Object.setPrototypeOf(ww, Ow.prototype) : "root" === ww.type && Object.setPrototypeOf(ww, sw.prototype), ww[ow] = !0, ww.nodes && ww.nodes.forEach((ww => {
          Hw.rebuild(ww)
        }))
      }, es
    }

    function rK() {
      if (Zs) return Fs;
      Zs = 1;
      let ww, dw, xw = uK();
      class sw extends xw {
        constructor(ww) {
          super({
            type: "document",
            ...ww
          }), this.nodes || (this.nodes = [])
        }
        toResult() {
          let xw = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new ww(new dw, this, xw).stringify()
        }
      }
      return sw.registerLazyResult = dw => {
        ww = dw
      }, sw.registerProcessor = ww => {
        dw = ww
      }, Fs = sw, sw.default = sw, Fs
    }

    function lK() {
      if (Bs) return Xs;
      Bs = 1;
      let ww = {};
      return Xs = function(dw) {
        ww[dw] || (ww[dw] = !0, "undefined" !== typeof console && console.warn && console.warn(dw))
      }
    }

    function kK() {
      if (gs) return Ls;
      gs = 1;
      class ww {
        constructor(ww) {
          let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.type = "warning", this.text = ww, dw.node && dw.node.source) {
            let ww = dw.node.rangeBy(dw);
            this.line = ww.start.line, this.column = ww.start.column, this.endLine = ww.end.line, this.endColumn = ww.end.column
          }
          for (let xw in dw) this[xw] = dw[xw]
        }
        toString() {
          return this.node ? this.node.error(this.text, {
            index: this.index,
            plugin: this.plugin,
            word: this.word
          }).message : this.plugin ? this.plugin + ": " + this.text : this.text
        }
      }
      return Ls = ww, ww.default = ww, Ls
    }

    function QK() {
      if (dK) return wK;
      dK = 1;
      let ww = kK();
      class dw {
        constructor(ww, dw, xw) {
          this.processor = ww, this.messages = [], this.root = dw, this.opts = xw, this.css = void 0, this.map = void 0
        }
        toString() {
          return this.css
        }
        warn(dw) {
          let xw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          xw.plugin || this.lastPlugin && this.lastPlugin.postcssPlugin && (xw.plugin = this.lastPlugin.postcssPlugin);
          let sw = new ww(dw, xw);
          return this.messages.push(sw), sw
        }
        warnings() {
          return this.messages.filter((ww => "warning" === ww.type))
        }
        get content() {
          return this.css
        }
      }
      return wK = dw, dw.default = dw, wK
    }

    function RK() {
      if (oK) return KK;
      oK = 1;
      let ww = uK();
      class dw extends ww {
        constructor(ww) {
          super(ww), this.type = "atrule"
        }
        append() {
          return this.proxyOf.nodes || (this.nodes = []), super.append(...arguments)
        }
        prepend() {
          return this.proxyOf.nodes || (this.nodes = []), super.prepend(...arguments)
        }
      }
      return KK = dw, dw.default = dw, ww.registerAtRule(dw), KK
    }

    function zK() {
      if (OK) return vK;
      OK = 1;
      let ww, dw, xw = uK();
      class sw extends xw {
        constructor(ww) {
          super(ww), this.type = "root", this.nodes || (this.nodes = [])
        }
        normalize(ww, dw, xw) {
          let sw = super.normalize(ww);
          if (dw)
            if ("prepend" === xw) this.nodes.length > 1 ? dw.raws.before = this.nodes[1].raws.before : delete dw.raws.before;
            else if (this.first !== dw)
            for (let Kw of sw) Kw.raws.before = dw.raws.before;
          return sw
        }
        removeChild(ww, dw) {
          let xw = this.index(ww);
          return !dw && 0 === xw && this.nodes.length > 1 && (this.nodes[1].raws.before = this.nodes[xw].raws.before), super.removeChild(ww)
        }
        toResult() {
          let xw = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new ww(new dw, this, xw).stringify()
        }
      }
      return sw.registerLazyResult = dw => {
        ww = dw
      }, sw.registerProcessor = ww => {
        dw = ww
      }, vK = sw, sw.default = sw, xw.registerRoot(sw), vK
    }

    function eK() {
      if (SK) return WK;
      SK = 1;
      let ww = {
        comma: dw => ww.split(dw, [","], !0),
        space: dw => ww.split(dw, [" ", "\n", "\t"]),
        split(ww, dw, xw) {
          let sw = [],
            Kw = "",
            ow = !1,
            vw = 0,
            Ow = !1,
            Ww = "",
            Sw = !1;
          for (let Cw of ww) Sw ? Sw = !1 : "\\" === Cw ? Sw = !0 : Ow ? Cw === Ww && (Ow = !1) : '"' === Cw || "'" === Cw ? (Ow = !0, Ww = Cw) : "(" === Cw ? vw += 1 : ")" === Cw ? vw > 0 && (vw -= 1) : 0 === vw && dw.includes(Cw) && (ow = !0), ow ? ("" !== Kw && sw.push(Kw.trim()), Kw = "", ow = !1) : Kw += Cw;
          return (xw || "" !== Kw) && sw.push(Kw.trim()), sw
        }
      };
      return WK = ww, ww.default = ww, WK
    }

    function GK() {
      if (HK) return CK;
      HK = 1;
      let ww = uK(),
        dw = eK();
      class xw extends ww {
        constructor(ww) {
          super(ww), this.type = "rule", this.nodes || (this.nodes = [])
        }
        get selectors() {
          return dw.comma(this.selector)
        }
        set selectors(ww) {
          let dw = this.selector ? this.selector.match(/,\s*/) : null,
            xw = dw ? dw[0] : "," + this.raw("between", "beforeOpen");
          this.selector = ww.join(xw)
        }
      }
      return CK = xw, xw.default = xw, ww.registerRule(xw), CK
    }

    function FK() {
      if (mK) return bK;
      mK = 1;
      let ww = iK(),
        dw = function() {
          if (sK) return xK;
          sK = 1;
          const ww = "'".charCodeAt(0),
            dw = '"'.charCodeAt(0),
            xw = "\\".charCodeAt(0),
            sw = "/".charCodeAt(0),
            Kw = "\n".charCodeAt(0),
            ow = " ".charCodeAt(0),
            vw = "\f".charCodeAt(0),
            Ow = "\t".charCodeAt(0),
            Ww = "\r".charCodeAt(0),
            Sw = "[".charCodeAt(0),
            Cw = "]".charCodeAt(0),
            Hw = "(".charCodeAt(0),
            bw = ")".charCodeAt(0),
            mw = "{".charCodeAt(0),
            Dw = "}".charCodeAt(0),
            Yw = ";".charCodeAt(0),
            tw = "*".charCodeAt(0),
            Mw = ":".charCodeAt(0),
            nw = "@".charCodeAt(0),
            Vw = /[\t\n\f\r "#'()/;[\\\]{}]/g,
            Iw = /[\t\n\f\r !"#'():;@[\\\]{}]|\/(?=\*)/g,
            Nw = /.[\r\n"'(/\\]/,
            Pw = /[\da-f]/i;
          return xK = function(yw) {
            let Ew, fw, Jw, pw, Tw, Uw, iw, aw, Aw, jw, hw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
              qw = yw.css.valueOf(),
              uw = hw.ignoreErrors,
              rw = qw.length,
              lw = 0,
              kw = [],
              Qw = [];

            function Rw(ww) {
              throw yw.error("Unclosed " + ww, lw)
            }
            return {
              back: function(ww) {
                Qw.push(ww)
              },
              endOfFile: function() {
                return 0 === Qw.length && lw >= rw
              },
              nextToken: function(yw) {
                if (Qw.length) return Qw.pop();
                if (lw >= rw) return;
                let hw = !!yw && yw.ignoreUnclosed;
                switch (Ew = qw.charCodeAt(lw), Ew) {
                  case Kw:
                  case ow:
                  case Ow:
                  case Ww:
                  case vw:
                    fw = lw;
                    do {
                      fw += 1, Ew = qw.charCodeAt(fw)
                    } while (Ew === ow || Ew === Kw || Ew === Ow || Ew === Ww || Ew === vw);
                    jw = ["space", qw.slice(lw, fw)], lw = fw - 1;
                    break;
                  case Sw:
                  case Cw:
                  case mw:
                  case Dw:
                  case Mw:
                  case Yw:
                  case bw: {
                    let ww = String.fromCharCode(Ew);
                    jw = [ww, ww, lw];
                    break
                  }
                  case Hw:
                    if (aw = kw.length ? kw.pop()[1] : "", Aw = qw.charCodeAt(lw + 1), "url" === aw && Aw !== ww && Aw !== dw && Aw !== ow && Aw !== Kw && Aw !== Ow && Aw !== vw && Aw !== Ww) {
                      fw = lw;
                      do {
                        if (Uw = !1, fw = qw.indexOf(")", fw + 1), -1 === fw) {
                          if (uw || hw) {
                            fw = lw;
                            break
                          }
                          Rw("bracket")
                        }
                        for (iw = fw; qw.charCodeAt(iw - 1) === xw;) iw -= 1, Uw = !Uw
                      } while (Uw);
                      jw = ["brackets", qw.slice(lw, fw + 1), lw, fw], lw = fw
                    } else fw = qw.indexOf(")", lw + 1), pw = qw.slice(lw, fw + 1), -1 === fw || Nw.test(pw) ? jw = ["(", "(", lw] : (jw = ["brackets", pw, lw, fw], lw = fw);
                    break;
                  case ww:
                  case dw:
                    Jw = Ew === ww ? "'" : '"', fw = lw;
                    do {
                      if (Uw = !1, fw = qw.indexOf(Jw, fw + 1), -1 === fw) {
                        if (uw || hw) {
                          fw = lw + 1;
                          break
                        }
                        Rw("string")
                      }
                      for (iw = fw; qw.charCodeAt(iw - 1) === xw;) iw -= 1, Uw = !Uw
                    } while (Uw);
                    jw = ["string", qw.slice(lw, fw + 1), lw, fw], lw = fw;
                    break;
                  case nw:
                    Vw.lastIndex = lw + 1, Vw.test(qw), fw = 0 === Vw.lastIndex ? qw.length - 1 : Vw.lastIndex - 2, jw = ["at-word", qw.slice(lw, fw + 1), lw, fw], lw = fw;
                    break;
                  case xw:
                    for (fw = lw, Tw = !0; qw.charCodeAt(fw + 1) === xw;) fw += 1, Tw = !Tw;
                    if (Ew = qw.charCodeAt(fw + 1), Tw && Ew !== sw && Ew !== ow && Ew !== Kw && Ew !== Ow && Ew !== Ww && Ew !== vw && (fw += 1, Pw.test(qw.charAt(fw)))) {
                      for (; Pw.test(qw.charAt(fw + 1));) fw += 1;
                      qw.charCodeAt(fw + 1) === ow && (fw += 1)
                    }
                    jw = ["word", qw.slice(lw, fw + 1), lw, fw], lw = fw;
                    break;
                  default:
                    Ew === sw && qw.charCodeAt(lw + 1) === tw ? (fw = qw.indexOf("*/", lw + 2) + 1, 0 === fw && (uw || hw ? fw = qw.length : Rw("comment")), jw = ["comment", qw.slice(lw, fw + 1), lw, fw], lw = fw) : (Iw.lastIndex = lw + 1, Iw.test(qw), fw = 0 === Iw.lastIndex ? qw.length - 1 : Iw.lastIndex - 2, jw = ["word", qw.slice(lw, fw + 1), lw, fw], kw.push(jw), lw = fw)
                }
                return lw++, jw
              },
              position: function() {
                return lw
              }
            }
          }, xK
        }(),
        xw = qK(),
        sw = RK(),
        Kw = zK(),
        ow = GK();
      const vw = {
        empty: !0,
        space: !0
      };
      return bK = class {
        constructor(ww) {
          this.input = ww, this.root = new Kw, this.current = this.root, this.spaces = "", this.semicolon = !1, this.createTokenizer(), this.root.source = {
            input: ww,
            start: {
              column: 1,
              line: 1,
              offset: 0
            }
          }
        }
        atrule(ww) {
          let dw, xw, Kw, ow = new sw;
          ow.name = ww[1].slice(1), "" === ow.name && this.unnamedAtrule(ow, ww), this.init(ow, ww[2]);
          let vw = !1,
            Ow = !1,
            Ww = [],
            Sw = [];
          for (; !this.tokenizer.endOfFile();) {
            if (dw = (ww = this.tokenizer.nextToken())[0], "(" === dw || "[" === dw ? Sw.push("(" === dw ? ")" : "]") : "{" === dw && Sw.length > 0 ? Sw.push("}") : dw === Sw[Sw.length - 1] && Sw.pop(), 0 === Sw.length) {
              if (";" === dw) {
                ow.source.end = this.yI(ww[2]), ow.source.end.offset++, this.semicolon = !0;
                break
              }
              if ("{" === dw) {
                Ow = !0;
                break
              }
              if ("}" === dw) {
                if (Ww.length > 0) {
                  for (Kw = Ww.length - 1, xw = Ww[Kw]; xw && "space" === xw[0];) xw = Ww[--Kw];
                  xw && (ow.source.end = this.yI(xw[3] || xw[2]), ow.source.end.offset++)
                }
                this.end(ww);
                break
              }
              Ww.push(ww)
            } else Ww.push(ww);
            if (this.tokenizer.endOfFile()) {
              vw = !0;
              break
            }
          }
          ow.raws.between = this.spacesAndCommentsFromEnd(Ww), Ww.length ? (ow.raws.afterName = this.spacesAndCommentsFromStart(Ww), this.raw(ow, "params", Ww), vw && (ww = Ww[Ww.length - 1], ow.source.end = this.yI(ww[3] || ww[2]), ow.source.end.offset++, this.spaces = ow.raws.between, ow.raws.between = "")) : (ow.raws.afterName = "", ow.params = ""), Ow && (ow.nodes = [], this.current = ow)
        }
        checkMissedSemicolon(ww) {
          let dw = this.colon(ww);
          if (!1 === dw) return;
          let xw, sw = 0;
          for (let Kw = dw - 1; Kw >= 0 && (xw = ww[Kw], "space" === xw[0] || (sw += 1, 2 !== sw)); Kw--);
          throw this.input.error("Missed semicolon", "word" === xw[0] ? xw[3] + 1 : xw[2])
        }
        colon(ww) {
          let dw, xw, sw, Kw = 0;
          for (let [ow, vw] of ww.entries()) {
            if (dw = vw, xw = dw[0], "(" === xw && (Kw += 1), ")" === xw && (Kw -= 1), 0 === Kw && ":" === xw) {
              if (sw) {
                if ("word" === sw[0] && "progid" === sw[1]) continue;
                return ow
              }
              this.doubleColon(dw)
            }
            sw = dw
          }
          return !1
        }
        comment(ww) {
          let dw = new xw;
          this.init(dw, ww[2]), dw.source.end = this.yI(ww[3] || ww[2]), dw.source.end.offset++;
          let sw = ww[1].slice(2, -2);
          if (/^\s*$/.test(sw)) dw.text = "", dw.raws.left = sw, dw.raws.right = "";
          else {
            let ww = sw.match(/^(\s*)([^]*\S)(\s*)$/);
            dw.text = ww[2], dw.raws.left = ww[1], dw.raws.right = ww[3]
          }
        }
        createTokenizer() {
          this.tokenizer = dw(this.input)
        }
        decl(dw, xw) {
          let sw = new ww;
          this.init(sw, dw[0][2]);
          let Kw, ow = dw[dw.length - 1];
          for (";" === ow[0] && (this.semicolon = !0, dw.pop()), sw.source.end = this.yI(ow[3] || ow[2] || function(ww) {
              for (let dw = ww.length - 1; dw >= 0; dw--) {
                let xw = ww[dw],
                  sw = xw[3] || xw[2];
                if (sw) return sw
              }
            }(dw)), sw.source.end.offset++;
            "word" !== dw[0][0];) 1 === dw.length && this.unknownWord(dw), sw.raws.before += dw.shift()[1];
          for (sw.source.start = this.yI(dw[0][2]), sw.prop = ""; dw.length;) {
            let ww = dw[0][0];
            if (":" === ww || "space" === ww || "comment" === ww) break;
            sw.prop += dw.shift()[1]
          }
          for (sw.raws.between = ""; dw.length;) {
            if (Kw = dw.shift(), ":" === Kw[0]) {
              sw.raws.between += Kw[1];
              break
            }
            "word" === Kw[0] && /\w/.test(Kw[1]) && this.unknownWord([Kw]), sw.raws.between += Kw[1]
          }
          "_" !== sw.prop[0] && "*" !== sw.prop[0] || (sw.raws.before += sw.prop[0], sw.prop = sw.prop.slice(1));
          let vw, Ow = [];
          for (; dw.length && (vw = dw[0][0], "space" === vw || "comment" === vw);) Ow.push(dw.shift());
          this.precheckMissedSemicolon(dw);
          for (let ww = dw.length - 1; ww >= 0; ww--) {
            if (Kw = dw[ww], "!important" === Kw[1].toLowerCase()) {
              sw.important = !0;
              let xw = this.stringFrom(dw, ww);
              xw = this.spacesFromEnd(dw) + xw, " !important" !== xw && (sw.raws.important = xw);
              break
            }
            if ("important" === Kw[1].toLowerCase()) {
              let xw = dw.slice(0),
                Kw = "";
              for (let dw = ww; dw > 0; dw--) {
                let ww = xw[dw][0];
                if (0 === Kw.trim().indexOf("!") && "space" !== ww) break;
                Kw = xw.pop()[1] + Kw
              }
              0 === Kw.trim().indexOf("!") && (sw.important = !0, sw.raws.important = Kw, dw = xw)
            }
            if ("space" !== Kw[0] && "comment" !== Kw[0]) break
          }
          dw.some((ww => "space" !== ww[0] && "comment" !== ww[0])) && (sw.raws.between += Ow.map((ww => ww[1])).join(""), Ow = []), this.raw(sw, "value", Ow.concat(dw), xw), sw.value.includes(":") && !xw && this.checkMissedSemicolon(dw)
        }
        doubleColon(ww) {
          throw this.input.error("Double colon", {
            offset: ww[2]
          }, {
            offset: ww[2] + ww[1].length
          })
        }
        emptyRule(ww) {
          let dw = new ow;
          this.init(dw, ww[2]), dw.selector = "", dw.raws.between = "", this.current = dw
        }
        end(ww) {
          this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.semicolon = !1, this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.spaces = "", this.current.parent ? (this.current.source.end = this.yI(ww[2]), this.current.source.end.offset++, this.current = this.current.parent) : this.unexpectedClose(ww)
        }
        endFile() {
          this.current.parent && this.unclosedBlock(), this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.root.source.end = this.yI(this.tokenizer.position())
        }
        freeSemicolon(ww) {
          if (this.spaces += ww[1], this.current.nodes) {
            let ww = this.current.nodes[this.current.nodes.length - 1];
            ww && "rule" === ww.type && !ww.raws.ownSemicolon && (ww.raws.ownSemicolon = this.spaces, this.spaces = "")
          }
        }
        yI(ww) {
          let dw = this.input.fromOffset(ww);
          return {
            column: dw.col,
            line: dw.line,
            offset: ww
          }
        }
        init(ww, dw) {
          this.current.push(ww), ww.source = {
            input: this.input,
            start: this.yI(dw)
          }, ww.raws.before = this.spaces, this.spaces = "", "comment" !== ww.type && (this.semicolon = !1)
        }
        other(ww) {
          let dw = !1,
            xw = null,
            sw = !1,
            Kw = null,
            ow = [],
            vw = ww[1].startsWith("--"),
            Ow = [],
            Ww = ww;
          for (; Ww;) {
            if (xw = Ww[0], Ow.push(Ww), "(" === xw || "[" === xw) Kw || (Kw = Ww), ow.push("(" === xw ? ")" : "]");
            else if (vw && sw && "{" === xw) Kw || (Kw = Ww), ow.push("}");
            else if (0 === ow.length) {
              if (";" === xw) {
                if (sw) return void this.decl(Ow, vw);
                break
              }
              if ("{" === xw) return void this.rule(Ow);
              if ("}" === xw) {
                this.tokenizer.back(Ow.pop()), dw = !0;
                break
              }
              ":" === xw && (sw = !0)
            } else xw === ow[ow.length - 1] && (ow.pop(), 0 === ow.length && (Kw = null));
            Ww = this.tokenizer.nextToken()
          }
          if (this.tokenizer.endOfFile() && (dw = !0), ow.length > 0 && this.unclosedBracket(Kw), dw && sw) {
            if (!vw)
              for (; Ow.length && (Ww = Ow[Ow.length - 1][0], "space" === Ww || "comment" === Ww);) this.tokenizer.back(Ow.pop());
            this.decl(Ow, vw)
          } else this.unknownWord(Ow)
        }
        parse() {
          let ww;
          for (; !this.tokenizer.endOfFile();) switch (ww = this.tokenizer.nextToken(), ww[0]) {
            case "space":
              this.spaces += ww[1];
              break;
            case ";":
              this.freeSemicolon(ww);
              break;
            case "}":
              this.end(ww);
              break;
            case "comment":
              this.comment(ww);
              break;
            case "at-word":
              this.atrule(ww);
              break;
            case "{":
              this.emptyRule(ww);
              break;
            default:
              this.other(ww)
          }
          this.endFile()
        }
        precheckMissedSemicolon() {}
        raw(ww, dw, xw, sw) {
          let Kw, ow, Ow, Ww, Sw = xw.length,
            Cw = "",
            Hw = !0;
          for (let bw = 0; bw < Sw; bw += 1) Kw = xw[bw], ow = Kw[0], "space" !== ow || bw !== Sw - 1 || sw ? "comment" === ow ? (Ww = xw[bw - 1] ? xw[bw - 1][0] : "empty", Ow = xw[bw + 1] ? xw[bw + 1][0] : "empty", vw[Ww] || vw[Ow] || "," === Cw.slice(-1) ? Hw = !1 : Cw += Kw[1]) : Cw += Kw[1] : Hw = !1;
          if (!Hw) {
            let sw = xw.reduce(((ww, dw) => ww + dw[1]), "");
            ww.raws[dw] = {
              raw: sw,
              value: Cw
            }
          }
          ww[dw] = Cw
        }
        rule(ww) {
          ww.pop();
          let dw = new ow;
          this.init(dw, ww[0][2]), dw.raws.between = this.spacesAndCommentsFromEnd(ww), this.raw(dw, "selector", ww), this.current = dw
        }
        spacesAndCommentsFromEnd(ww) {
          let dw, xw = "";
          for (; ww.length && (dw = ww[ww.length - 1][0], "space" === dw || "comment" === dw);) xw = ww.pop()[1] + xw;
          return xw
        }
        spacesAndCommentsFromStart(ww) {
          let dw, xw = "";
          for (; ww.length && (dw = ww[0][0], "space" === dw || "comment" === dw);) xw += ww.shift()[1];
          return xw
        }
        spacesFromEnd(ww) {
          let dw, xw = "";
          for (; ww.length && (dw = ww[ww.length - 1][0], "space" === dw);) xw = ww.pop()[1] + xw;
          return xw
        }
        stringFrom(ww, dw) {
          let xw = "";
          for (let sw = dw; sw < ww.length; sw++) xw += ww[sw][1];
          return ww.splice(dw, ww.length - dw), xw
        }
        unclosedBlock() {
          let ww = this.current.source.start;
          throw this.input.error("Unclosed block", ww.line, ww.column)
        }
        unclosedBracket(ww) {
          throw this.input.error("Unclosed bracket", {
            offset: ww[2]
          }, {
            offset: ww[2] + 1
          })
        }
        unexpectedClose(ww) {
          throw this.input.error("Unexpected }", {
            offset: ww[2]
          }, {
            offset: ww[2] + 1
          })
        }
        unknownWord(ww) {
          throw this.input.error("Unknown word", {
            offset: ww[0][2]
          }, {
            offset: ww[0][2] + ww[0][1].length
          })
        }
        unnamedAtrule(ww, dw) {
          throw this.input.error("At-rule without name", {
            offset: dw[2]
          }, {
            offset: dw[2] + dw[1].length
          })
        }
      }
    }

    function ZK() {
      if (YK) return DK;
      YK = 1;
      let ww = uK(),
        dw = FK(),
        xw = jK();

      function sw(ww, sw) {
        let Kw = new xw(ww, sw),
          ow = new dw(Kw);
        try {
          ow.parse()
        } catch (vw) {
          throw vw
        }
        return ow.root
      }
      return DK = sw, sw.default = sw, ww.registerParse(sw), DK
    }

    function XK() {
      if (cK) return tK;
      cK = 1;
      let {
        isClean: ww,
        my: dw
      } = JK(), xw = hK(), sw = TK(), Kw = uK(), ow = rK(), vw = (lK(), QK()), Ow = ZK(), Ww = zK();
      const Sw = {
          atrule: "AtRule",
          comment: "Comment",
          decl: "Declaration",
          document: "Document",
          root: "Root",
          rule: "Rule"
        },
        Cw = {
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
        Hw = {
          Once: !0,
          postcssPlugin: !0,
          prepare: !0
        };

      function bw(ww) {
        return "object" === typeof ww && "function" === typeof ww.then
      }

      function mw(ww) {
        let dw = !1,
          xw = Sw[ww.type];
        return "decl" === ww.type ? dw = ww.prop.toLowerCase() : "atrule" === ww.type && (dw = ww.name.toLowerCase()), dw && ww.append ? [xw, xw + "-" + dw, 0, xw + "Exit", xw + "Exit-" + dw] : dw ? [xw, xw + "-" + dw, xw + "Exit", xw + "Exit-" + dw] : ww.append ? [xw, 0, xw + "Exit"] : [xw, xw + "Exit"]
      }

      function Dw(ww) {
        let dw;
        return dw = "document" === ww.type ? ["Document", 0, "DocumentExit"] : "root" === ww.type ? ["Root", 0, "RootExit"] : mw(ww), {
          eventIndex: 0,
          events: dw,
          iterator: 0,
          node: ww,
          visitorIndex: 0,
          visitors: []
        }
      }

      function Yw(dw) {
        return dw[ww] = !1, dw.nodes && dw.nodes.forEach((ww => Yw(ww))), dw
      }
      let tw = {};
      class Mw {
        constructor(ww, xw, sw) {
          let ow;
          if (this.stringified = !1, this.processed = !1, "object" !== typeof xw || null === xw || "root" !== xw.type && "document" !== xw.type)
            if (xw instanceof Mw || xw instanceof vw) ow = Yw(xw.root), xw.map && ("undefined" === typeof sw.map && (sw.map = {}), sw.map.inline || (sw.map.inline = !1), sw.map.prev = xw.map);
            else {
              let ww = Ow;
              sw.syntax && (ww = sw.syntax.parse), sw.parser && (ww = sw.parser), ww.parse && (ww = ww.parse);
              try {
                ow = ww(xw, sw)
              } catch (Ww) {
                this.processed = !0, this.error = Ww
              }
              ow && !ow[dw] && Kw.rebuild(ow)
            }
          else ow = Yw(xw);
          this.result = new vw(ww, ow, sw), this.helpers = {
            ...tw,
            postcss: tw,
            result: this.result
          }, this.plugins = this.processor.plugins.map((ww => "object" === typeof ww && ww.prepare ? {
            ...ww,
            ...ww.prepare(this.result)
          } : ww))
        }
        async () {
          return this.error ? Promise.reject(this.error) : this.processed ? Promise.resolve(this.result) : (this.processing || (this.processing = this.runAsync()), this.processing)
        } catch (ww) {
          return this.async().catch(ww)
        } finally(ww) {
          return this.async().then(ww, ww)
        }
        getAsyncError() {
          throw new Error("Use process(css).then(cb) to work with async plugins")
        }
        handleError(ww, dw) {
          let xw = this.result.lastPlugin;
          try {
            dw && dw.addToError(ww), this.error = ww, "CssSyntaxError" !== ww.name || ww.plugin ? xw.postcssVersion : (ww.plugin = xw.postcssPlugin, ww.setMessage())
          } catch (sw) {
            console && console.error && console.error(sw)
          }
          return ww
        }
        prepareVisitors() {
          this.listeners = {};
          let ww = (ww, dw, xw) => {
            this.listeners[dw] || (this.listeners[dw] = []), this.listeners[dw].push([ww, xw])
          };
          for (let dw of this.plugins)
            if ("object" === typeof dw)
              for (let xw in dw) {
                if (!Cw[xw] && /^[A-Z]/.test(xw)) throw new Error(`Unknown event ${xw} in ${dw.postcssPlugin}. Try to update PostCSS (${this.processor.version} now).`);
                if (!Hw[xw])
                  if ("object" === typeof dw[xw])
                    for (let sw in dw[xw]) ww(dw, "*" === sw ? xw : xw + "-" + sw.toLowerCase(), dw[xw][sw]);
                  else "function" === typeof dw[xw] && ww(dw, xw, dw[xw])
              }
          this.hasListener = Object.keys(this.listeners).length > 0
        }
        async runAsync() {
          this.plugin = 0;
          for (let ww = 0; ww < this.plugins.length; ww++) {
            let xw = this.plugins[ww],
              sw = this.runOnRoot(xw);
            if (bw(sw)) try {
              await sw
            } catch (dw) {
              throw this.handleError(dw)
            }
          }
          if (this.prepareVisitors(), this.hasListener) {
            let dw = this.result.root;
            for (; !dw[ww];) {
              dw[ww] = !0;
              let sw = [Dw(dw)];
              for (; sw.length > 0;) {
                let ww = this.visitTick(sw);
                if (bw(ww)) try {
                  await ww
                } catch (xw) {
                  let ww = sw[sw.length - 1].node;
                  throw this.handleError(xw, ww)
                }
              }
            }
            if (this.listeners.OnceExit)
              for (let [ww, sw] of this.listeners.OnceExit) {
                this.result.lastPlugin = ww;
                try {
                  if ("document" === dw.type) {
                    let ww = dw.nodes.map((ww => sw(ww, this.helpers)));
                    await Promise.all(ww)
                  } else await sw(dw, this.helpers)
                } catch (xw) {
                  throw this.handleError(xw)
                }
              }
          }
          return this.processed = !0, this.stringify()
        }
        runOnRoot(ww) {
          this.result.lastPlugin = ww;
          try {
            if ("object" === typeof ww && ww.Once) {
              if ("document" === this.result.root.type) {
                let dw = this.result.root.nodes.map((dw => ww.Once(dw, this.helpers)));
                return bw(dw[0]) ? Promise.all(dw) : dw
              }
              return ww.Once(this.result.root, this.helpers)
            }
            if ("function" === typeof ww) return ww(this.result.root, this.result)
          } catch (dw) {
            throw this.handleError(dw)
          }
        }
        stringify() {
          if (this.error) throw this.error;
          if (this.stringified) return this.result;
          this.stringified = !0, this.sync();
          let ww = this.result.opts,
            dw = sw;
          ww.syntax && (dw = ww.syntax.stringify), ww.stringifier && (dw = ww.stringifier), dw.stringify && (dw = dw.stringify);
          let Kw = new xw(dw, this.result.root, this.result.opts).generate();
          return this.result.css = Kw[0], this.result.map = Kw[1], this.result
        }
        sync() {
          if (this.error) throw this.error;
          if (this.processed) return this.result;
          if (this.processed = !0, this.processing) throw this.getAsyncError();
          for (let ww of this.plugins) {
            if (bw(this.runOnRoot(ww))) throw this.getAsyncError()
          }
          if (this.prepareVisitors(), this.hasListener) {
            let dw = this.result.root;
            for (; !dw[ww];) dw[ww] = !0, this.walkSync(dw);
            if (this.listeners.OnceExit)
              if ("document" === dw.type)
                for (let ww of dw.nodes) this.visitSync(this.listeners.OnceExit, ww);
              else this.visitSync(this.listeners.OnceExit, dw)
          }
          return this.result
        }
        then(ww, dw) {
          return this.async().then(ww, dw)
        }
        toString() {
          return this.css
        }
        visitSync(ww, dw) {
          for (let [sw, Kw] of ww) {
            let ww;
            this.result.lastPlugin = sw;
            try {
              ww = Kw(dw, this.helpers)
            } catch (xw) {
              throw this.handleError(xw, dw.proxyOf)
            }
            if ("root" !== dw.type && "document" !== dw.type && !dw.parent) return !0;
            if (bw(ww)) throw this.getAsyncError()
          }
        }
        visitTick(dw) {
          let xw = dw[dw.length - 1],
            {
              node: sw,
              visitors: Kw
            } = xw;
          if ("root" !== sw.type && "document" !== sw.type && !sw.parent) return void dw.pop();
          if (Kw.length > 0 && xw.visitorIndex < Kw.length) {
            let [ww, dw] = Kw[xw.visitorIndex];
            xw.visitorIndex += 1, xw.visitorIndex === Kw.length && (xw.visitors = [], xw.visitorIndex = 0), this.result.lastPlugin = ww;
            try {
              return dw(sw.toProxy(), this.helpers)
            } catch (vw) {
              throw this.handleError(vw, sw)
            }
          }
          if (0 !== xw.iterator) {
            let Kw, ow = xw.iterator;
            for (; Kw = sw.nodes[sw.indexes[ow]];)
              if (sw.indexes[ow] += 1, !Kw[ww]) return Kw[ww] = !0, void dw.push(Dw(Kw));
            xw.iterator = 0, delete sw.indexes[ow]
          }
          let ow = xw.events;
          for (; xw.eventIndex < ow.length;) {
            let dw = ow[xw.eventIndex];
            if (xw.eventIndex += 1, 0 === dw) return void(sw.nodes && sw.nodes.length && (sw[ww] = !0, xw.iterator = sw.getIterator()));
            if (this.listeners[dw]) return void(xw.visitors = this.listeners[dw])
          }
          dw.pop()
        }
        walkSync(dw) {
          dw[ww] = !0;
          let xw = mw(dw);
          for (let sw of xw)
            if (0 === sw) dw.nodes && dw.each((dw => {
              dw[ww] || this.walkSync(dw)
            }));
            else {
              let ww = this.listeners[sw];
              if (ww && this.visitSync(ww, dw.toProxy())) return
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
      return Mw.registerPostcss = ww => {
        tw = ww
      }, tK = Mw, Mw.default = Mw, Ww.registerLazyResult(Mw), ow.registerLazyResult(Mw), tK
    }

    function BK() {
      if (IK) return VK;
      IK = 1;
      let ww = function() {
          if (nK) return MK;
          nK = 1;
          let ww = hK(),
            dw = TK(),
            xw = (lK(), ZK());
          const sw = QK();
          class Kw {
            constructor(xw, Kw, ow) {
              let vw;
              Kw = Kw.toString(), this.stringified = !1, this._processor = xw, this._css = Kw, this._opts = ow, this._map = void 0;
              let Ow = dw;
              this.result = new sw(this._processor, vw, this._opts), this.result.css = Kw;
              let Ww = this;
              Object.defineProperty(this.result, "root", {
                get: () => Ww.root
              });
              let Sw = new ww(Ow, vw, this._opts, Kw);
              if (Sw.isMap()) {
                let [ww, dw] = Sw.generate();
                ww && (this.result.css = ww), dw && (this.result.map = dw)
              } else Sw.clearAnnotation(), this.result.css = Sw.css
            }
            async () {
              return this.error ? Promise.reject(this.error) : Promise.resolve(this.result)
            } catch (ww) {
              return this.async().catch(ww)
            } finally(ww) {
              return this.async().then(ww, ww)
            }
            sync() {
              if (this.error) throw this.error;
              return this.result
            }
            then(ww, dw) {
              return this.async().then(ww, dw)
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
              let ww, dw = xw;
              try {
                ww = dw(this._css, this._opts)
              } catch (sw) {
                this.error = sw
              }
              if (this.error) throw this.error;
              return this._root = ww, ww
            }
            get[Symbol.toStringTag]() {
              return "NoWorkResult"
            }
          }
          return MK = Kw, Kw.default = Kw, MK
        }(),
        dw = XK(),
        xw = rK(),
        sw = zK();
      class Kw {
        constructor() {
          let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
          this.version = "8.4.38", this.plugins = this.normalize(ww)
        }
        normalize(ww) {
          let dw = [];
          for (let xw of ww)
            if (!0 === xw.postcss ? xw = xw() : xw.postcss && (xw = xw.postcss), "object" === typeof xw && Array.isArray(xw.plugins)) dw = dw.concat(xw.plugins);
            else if ("object" === typeof xw && xw.postcssPlugin) dw.push(xw);
          else if ("function" === typeof xw) dw.push(xw);
          else {
            if ("object" !== typeof xw || !xw.parse && !xw.stringify) throw new Error(xw + " is not a PostCSS plugin")
          }
          return dw
        }
        process(xw) {
          let sw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          return this.plugins.length || sw.parser || sw.stringifier || sw.syntax ? new dw(this, xw, sw) : new ww(this, xw, sw)
        }
        use(ww) {
          return this.plugins = this.plugins.concat(this.normalize([ww])), this
        }
      }
      return VK = Kw, Kw.default = Kw, sw.registerProcessor(Kw), xw.registerProcessor(Kw), VK
    }
    const LK = ms(function() {
      if (EK) return yK;
      EK = 1;
      let ww = Is(),
        dw = iK(),
        xw = XK(),
        sw = uK(),
        Kw = BK(),
        ow = TK(),
        vw = function() {
          if (PK) return NK;
          PK = 1;
          let ww = iK(),
            dw = AK(),
            xw = qK(),
            sw = RK(),
            Kw = jK(),
            ow = zK(),
            vw = GK();

          function Ow(Ww, Sw) {
            if (Array.isArray(Ww)) return Ww.map((ww => Ow(ww)));
            let {
              inputs: Cw,
              ...Hw
            } = Ww;
            if (Cw) {
              Sw = [];
              for (let ww of Cw) {
                let xw = {
                  ...ww,
                  __proto__: Kw.prototype
                };
                xw.map && (xw.map = {
                  ...xw.map,
                  __proto__: dw.prototype
                }), Sw.push(xw)
              }
            }
            if (Hw.nodes && (Hw.nodes = Ww.nodes.map((ww => Ow(ww, Sw)))), Hw.source) {
              let {
                inputId: ww,
                ...dw
              } = Hw.source;
              Hw.source = dw, null != ww && (Hw.source.input = Sw[ww])
            }
            if ("root" === Hw.type) return new ow(Hw);
            if ("decl" === Hw.type) return new ww(Hw);
            if ("rule" === Hw.type) return new vw(Hw);
            if ("comment" === Hw.type) return new xw(Hw);
            if ("atrule" === Hw.type) return new sw(Hw);
            throw new Error("Unknown node type: " + Ww.type)
          }
          return NK = Ow, Ow.default = Ow, NK
        }(),
        Ow = rK(),
        Ww = kK(),
        Sw = qK(),
        Cw = RK(),
        Hw = QK(),
        bw = jK(),
        mw = ZK(),
        Dw = eK(),
        Yw = GK(),
        tw = zK(),
        Mw = UK();

      function nw() {
        for (var ww = arguments.length, dw = new Array(ww), xw = 0; xw < ww; xw++) dw[xw] = arguments[xw];
        return 1 === dw.length && Array.isArray(dw[0]) && (dw = dw[0]), new Kw(dw)
      }
      return nw.plugin = function(ww, dw) {
        let xw, sw = !1;

        function ow() {
          console && console.warn && !sw && (sw = !0, console.warn(ww + ": postcss.plugin was deprecated. Migration guide:\nhttps://evilmartians.com/chronicles/postcss-8-plugin-migration"), {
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
          }.LANG.startsWith("cn") && console.warn(ww + ": \u91cc\u9762 postcss.plugin \u88ab\u5f03\u7528. \u8fc1\u79fb\u6307\u5357:\nhttps://www.w3ctech.com/topic/2226"));
          let xw = dw(...arguments);
          return xw.postcssPlugin = ww, xw.postcssVersion = (new Kw).version, xw
        }
        return Object.defineProperty(ow, "postcss", {
          get: () => (xw || (xw = ow()), xw)
        }), ow.process = function(ww, dw, xw) {
          return nw([ow(xw)]).process(ww, dw)
        }, ow
      }, nw.stringify = ow, nw.parse = mw, nw.fromJSON = vw, nw.list = Dw, nw.comment = ww => new Sw(ww), nw.atRule = ww => new Cw(ww), nw.decl = ww => new dw(ww), nw.rule = ww => new Yw(ww), nw.root = ww => new tw(ww), nw.document = ww => new Ow(ww), nw.CssSyntaxError = ww, nw.Declaration = dw, nw.Container = sw, nw.Processor = Kw, nw.Document = Ow, nw.Comment = Sw, nw.Warning = Ww, nw.AtRule = Cw, nw.Result = Hw, nw.Input = bw, nw.Rule = Yw, nw.Root = tw, nw.Node = Mw, xw.registerPostcss(nw), yK = nw, nw.default = nw, yK
    }());
    LK.stringify, LK.fromJSON, LK.plugin, LK.parse, LK.list, LK.document, LK.comment, LK.atRule, LK.rule, LK.decl, LK.root, LK.CssSyntaxError, LK.Declaration, LK.Container, LK.Processor, LK.Document, LK.Comment, LK.Warning, LK.AtRule, LK.Result, LK.Input, LK.Rule, LK.Root, LK.Node;
    var gK = (ww => (ww[ww.Document = 0] = "Document", ww[ww.DocumentType = 1] = "DocumentType", ww[ww.Element = 2] = "Element", ww[ww.Text = 3] = "Text", ww[ww.CDATA = 4] = "CDATA", ww[ww.Comment = 5] = "Comment", ww))(gK || {});

    function wo(ww) {
      const dw = [];
      for (const xw in ww) {
        const sw = ww[xw];
        if ("string" !== typeof sw) continue;
        const Kw = vo(xw);
        dw.push(`${Kw}: ${sw};`)
      }
      return dw.join(" ")
    }
    const xo = /-([a-z])/g,
      so = /^--[a-zA-Z0-9-]+$/,
      Ko = ww => so.test(ww) ? ww : ww.replace(xo, ((ww, dw) => dw ? dw.toUpperCase() : "")),
      oo = /\B([A-Z])/g,
      vo = ww => ww.replace(oo, "-$1").toLowerCase();
    class Oo {
      constructor() {
        Ss(this, "parentElement", null), Ss(this, "parentNode", null), Ss(this, "ownerDocument"), Ss(this, "firstChild", null), Ss(this, "lastChild", null), Ss(this, "previousSibling", null), Ss(this, "nextSibling", null), Ss(this, "ELEMENT_NODE", 1), Ss(this, "TEXT_NODE", 3), Ss(this, "nodeType"), Ss(this, "nodeName"), Ss(this, "RRNodeType")
      }
      get childNodes() {
        const ww = [];
        let dw = this.firstChild;
        for (; dw;) ww.push(dw), dw = dw.nextSibling;
        return ww
      }
      contains(ww) {
        if (!(ww instanceof Oo)) return !1;
        if (ww.ownerDocument !== this.ownerDocument) return !1;
        if (ww === this) return !0;
        for (; ww.parentNode;) {
          if (ww.parentNode === this) return !0;
          ww = ww.parentNode
        }
        return !1
      }
      appendChild(ww) {
        throw new Error("RRDomException: Failed to execute 'appendChild' on 'RRNode': This RRNode type does not support this method.")
      }
      insertBefore(ww, dw) {
        throw new Error("RRDomException: Failed to execute 'insertBefore' on 'RRNode': This RRNode type does not support this method.")
      }
      removeChild(ww) {
        throw new Error("RRDomException: Failed to execute 'removeChild' on 'RRNode': This RRNode type does not support this method.")
      }
      toString() {
        return "RRNode"
      }
    }
    class Wo extends Oo {
      constructor() {
        for (var ww = arguments.length, dw = new Array(ww), xw = 0; xw < ww; xw++) dw[xw] = arguments[xw];
        super(dw), Ss(this, "nodeType", 9), Ss(this, "nodeName", "#document"), Ss(this, "compatMode", "CSS1Compat"), Ss(this, "RRNodeType", gK.Document), Ss(this, "textContent", null), this.ownerDocument = this
      }
      get documentElement() {
        return this.childNodes.find((ww => ww.RRNodeType === gK.Element && "HTML" === ww.tagName)) || null
      }
      get body() {
        var ww;
        return (null == (ww = this.documentElement) ? void 0 : ww.childNodes.find((ww => ww.RRNodeType === gK.Element && "BODY" === ww.tagName))) || null
      }
      get head() {
        var ww;
        return (null == (ww = this.documentElement) ? void 0 : ww.childNodes.find((ww => ww.RRNodeType === gK.Element && "HEAD" === ww.tagName))) || null
      }
      get implementation() {
        return this
      }
      get firstElementChild() {
        return this.documentElement
      }
      appendChild(ww) {
        const dw = ww.RRNodeType;
        if ((dw === gK.Element || dw === gK.DocumentType) && this.childNodes.some((ww => ww.RRNodeType === dw))) throw new Error(`RRDomException: Failed to execute 'appendChild' on 'RRNode': Only one ${dw===gK.Element?"RRElement":"RRDoctype"} on RRDocument allowed.`);
        const xw = co(this, ww);
        return xw.parentElement = null, xw
      }
      insertBefore(ww, dw) {
        const xw = ww.RRNodeType;
        if ((xw === gK.Element || xw === gK.DocumentType) && this.childNodes.some((ww => ww.RRNodeType === xw))) throw new Error(`RRDomException: Failed to execute 'insertBefore' on 'RRNode': Only one ${xw===gK.Element?"RRElement":"RRDoctype"} on RRDocument allowed.`);
        const sw = Mo(this, ww, dw);
        return sw.parentElement = null, sw
      }
      removeChild(ww) {
        return no(this, ww)
      }
      open() {
        this.firstChild = null, this.lastChild = null
      }
      close() {}
      write(ww) {
        let dw;
        if ('<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "">' === ww ? dw = "-//W3C//DTD XHTML 1.0 Transitional//EN" : '<!DOCTYPE html PUBLIC "-//W3C//DTD HTML 4.0 Transitional//EN" "">' === ww && (dw = "-//W3C//DTD HTML 4.0 Transitional//EN"), dw) {
          const ww = this.createDocumentType("html", dw, "");
          this.open(), this.appendChild(ww)
        }
      }
      createDocument(ww, dw, xw) {
        return new Wo
      }
      createDocumentType(ww, dw, xw) {
        const sw = new So(ww, dw, xw);
        return sw.ownerDocument = this, sw
      }
      createElement(ww) {
        const dw = new Co(ww);
        return dw.ownerDocument = this, dw
      }
      createElementNS(ww, dw) {
        return this.createElement(dw)
      }
      createTextNode(ww) {
        const dw = new mo(ww);
        return dw.ownerDocument = this, dw
      }
      createComment(ww) {
        const dw = new Do(ww);
        return dw.ownerDocument = this, dw
      }
      createCDATASection(ww) {
        const dw = new Yo(ww);
        return dw.ownerDocument = this, dw
      }
      toString() {
        return "RRDocument"
      }
    }
    class So extends Oo {
      constructor(ww, dw, xw) {
        super(), Ss(this, "nodeType", 10), Ss(this, "RRNodeType", gK.DocumentType), Ss(this, "name"), Ss(this, "publicId"), Ss(this, "systemId"), Ss(this, "textContent", null), this.name = ww, this.publicId = dw, this.systemId = xw, this.nodeName = ww
      }
      toString() {
        return "RRDocumentType"
      }
    }
    class Co extends Oo {
      constructor(ww) {
        super(), Ss(this, "nodeType", 1), Ss(this, "RRNodeType", gK.Element), Ss(this, "tagName"), Ss(this, "attributes", {}), Ss(this, "shadowRoot", null), Ss(this, "scrollLeft"), Ss(this, "scrollTop"), this.tagName = ww.toUpperCase(), this.nodeName = ww.toUpperCase()
      }
      get textContent() {
        let ww = "";
        return this.childNodes.forEach((dw => ww += dw.textContent)), ww
      }
      set textContent(ww) {
        this.firstChild = null, this.lastChild = null, this.appendChild(this.ownerDocument.createTextNode(ww))
      }
      get classList() {
        return new to(this.attributes.class, (ww => {
          this.attributes.class = ww
        }))
      }
      get id() {
        return this.attributes.id || ""
      }
      get className() {
        return this.attributes.class || ""
      }
      get style() {
        const ww = this.attributes.style ? function(ww) {
            const dw = {},
              xw = /:(.+)/;
            return ww.replace(/\/\*.*?\*\//g, "").split(/;(?![^(]*\))/g).forEach((function(ww) {
              if (ww) {
                const sw = ww.split(xw);
                sw.length > 1 && (dw[Ko(sw[0].trim())] = sw[1].trim())
              }
            })), dw
          }(this.attributes.style) : {},
          dw = /\B([A-Z])/g;
        return ww.setProperty = (xw, sw, Kw) => {
          if (dw.test(xw)) return;
          const ow = Ko(xw);
          sw ? ww[ow] = sw : delete ww[ow], "important" === Kw && (ww[ow] += " !important"), this.attributes.style = wo(ww)
        }, ww.removeProperty = xw => {
          if (dw.test(xw)) return "";
          const sw = Ko(xw),
            Kw = ww[sw] || "";
          return delete ww[sw], this.attributes.style = wo(ww), Kw
        }, ww
      }
      getAttribute(ww) {
        return void 0 === this.attributes[ww] ? null : this.attributes[ww]
      }
      setAttribute(ww, dw) {
        this.attributes[ww] = dw
      }
      setAttributeNS(ww, dw, xw) {
        this.setAttribute(dw, xw)
      }
      removeAttribute(ww) {
        delete this.attributes[ww]
      }
      appendChild(ww) {
        return co(this, ww)
      }
      insertBefore(ww, dw) {
        return Mo(this, ww, dw)
      }
      removeChild(ww) {
        return no(this, ww)
      }
      attachShadow(ww) {
        const dw = this.ownerDocument.createElement("SHADOWROOT");
        return this.shadowRoot = dw, dw
      }
      dispatchEvent(ww) {
        return !0
      }
      toString() {
        let ww = "";
        for (const dw in this.attributes) ww += `${dw}="${this.attributes[dw]}" `;
        return `${this.tagName} ${ww}`
      }
    }
    class Ho extends Co {
      constructor() {
        super(...arguments), Ss(this, "currentTime"), Ss(this, "volume"), Ss(this, "paused"), Ss(this, "muted"), Ss(this, "playbackRate"), Ss(this, "loop")
      }
      attachShadow(ww) {
        throw new Error("RRDomException: Failed to execute 'attachShadow' on 'RRElement': This RRElement does not support attachShadow")
      }
      play() {
        this.paused = !1
      }
      pause() {
        this.paused = !0
      }
    }
    class bo extends Co {
      constructor() {
        super(...arguments), Ss(this, "tagName", "DIALOG"), Ss(this, "nodeName", "DIALOG")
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
    class mo extends Oo {
      constructor(ww) {
        super(), Ss(this, "nodeType", 3), Ss(this, "nodeName", "#text"), Ss(this, "RRNodeType", gK.Text), Ss(this, "data"), this.data = ww
      }
      get textContent() {
        return this.data
      }
      set textContent(ww) {
        this.data = ww
      }
      toString() {
        return `RRText text=${JSON.stringify(this.data)}`
      }
    }
    class Do extends Oo {
      constructor(ww) {
        super(), Ss(this, "nodeType", 8), Ss(this, "nodeName", "#comment"), Ss(this, "RRNodeType", gK.Comment), Ss(this, "data"), this.data = ww
      }
      get textContent() {
        return this.data
      }
      set textContent(ww) {
        this.data = ww
      }
      toString() {
        return `RRComment text=${JSON.stringify(this.data)}`
      }
    }
    class Yo extends Oo {
      constructor(ww) {
        super(), Ss(this, "nodeName", "#cdata-section"), Ss(this, "nodeType", 4), Ss(this, "RRNodeType", gK.CDATA), Ss(this, "data"), this.data = ww
      }
      get textContent() {
        return this.data
      }
      set textContent(ww) {
        this.data = ww
      }
      toString() {
        return `RRCDATASection data=${JSON.stringify(this.data)}`
      }
    }
    class to {
      constructor(ww, dw) {
        var xw = this;
        if (Ss(this, "onChange"), Ss(this, "classes", []), Ss(this, "add", (function() {
            for (var ww = arguments.length, dw = new Array(ww), sw = 0; sw < ww; sw++) dw[sw] = arguments[sw];
            for (const Kw of dw) {
              const ww = String(Kw);
              xw.classes.indexOf(ww) >= 0 || xw.classes.push(ww)
            }
            xw.onChange && xw.onChange(xw.classes.join(" "))
          })), Ss(this, "remove", (function() {
            for (var ww = arguments.length, dw = new Array(ww), sw = 0; sw < ww; sw++) dw[sw] = arguments[sw];
            xw.classes = xw.classes.filter((ww => -1 === dw.indexOf(ww))), xw.onChange && xw.onChange(xw.classes.join(" "))
          })), ww) {
          const dw = ww.trim().split(/\s+/);
          this.classes.push(...dw)
        }
        this.onChange = dw
      }
    }

    function co(ww, dw) {
      return dw.parentNode && dw.parentNode.removeChild(dw), ww.lastChild ? (ww.lastChild.nextSibling = dw, dw.previousSibling = ww.lastChild) : (ww.firstChild = dw, dw.previousSibling = null), ww.lastChild = dw, dw.nextSibling = null, dw.parentNode = ww, dw.parentElement = ww, dw.ownerDocument = ww.ownerDocument, dw
    }

    function Mo(ww, dw, xw) {
      if (!xw) return co(ww, dw);
      if (xw.parentNode !== ww) throw new Error("Failed to execute 'insertBefore' on 'RRNode': The RRNode before which the new node is to be inserted is not a child of this RRNode.");
      return dw === xw || (dw.parentNode && dw.parentNode.removeChild(dw), dw.previousSibling = xw.previousSibling, xw.previousSibling = dw, dw.nextSibling = xw, dw.previousSibling ? dw.previousSibling.nextSibling = dw : ww.firstChild = dw, dw.parentElement = ww, dw.parentNode = ww, dw.ownerDocument = ww.ownerDocument), dw
    }

    function no(ww, dw) {
      if (dw.parentNode !== ww) throw new Error("Failed to execute 'removeChild' on 'RRNode': The RRNode to be removed is not a child of this RRNode.");
      return dw.previousSibling ? dw.previousSibling.nextSibling = dw.nextSibling : ww.firstChild = dw.nextSibling, dw.nextSibling ? dw.nextSibling.previousSibling = dw.previousSibling : ww.lastChild = dw.previousSibling, dw.previousSibling = null, dw.nextSibling = null, dw.parentElement = null, dw.parentNode = null, dw
    }
    var Vo = (ww => (ww[ww.PLACEHOLDER = 0] = "PLACEHOLDER", ww[ww.ELEMENT_NODE = 1] = "ELEMENT_NODE", ww[ww.ATTRIBUTE_NODE = 2] = "ATTRIBUTE_NODE", ww[ww.TEXT_NODE = 3] = "TEXT_NODE", ww[ww.CDATA_SECTION_NODE = 4] = "CDATA_SECTION_NODE", ww[ww.ENTITY_REFERENCE_NODE = 5] = "ENTITY_REFERENCE_NODE", ww[ww.ENTITY_NODE = 6] = "ENTITY_NODE", ww[ww.PROCESSING_INSTRUCTION_NODE = 7] = "PROCESSING_INSTRUCTION_NODE", ww[ww.COMMENT_NODE = 8] = "COMMENT_NODE", ww[ww.DOCUMENT_NODE = 9] = "DOCUMENT_NODE", ww[ww.DOCUMENT_TYPE_NODE = 10] = "DOCUMENT_TYPE_NODE", ww[ww.DOCUMENT_FRAGMENT_NODE = 11] = "DOCUMENT_FRAGMENT_NODE", ww))(Vo || {});
    const Io = {
        svg: "http://www.w3.org/2000/svg",
        "xlink:href": "http://www.w3.org/1999/xlink",
        xmlns: "http://www.w3.org/2000/xmlns/"
      },
      No = {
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
    let Po = null;

    function yo(ww, dw, xw) {
      let sw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : dw.mirror || dw.ownerDocument.mirror;
      ww = function(ww, dw, xw, sw) {
          var Kw;
          xw.afterAppend && !Po && (Po = new WeakSet, setTimeout((() => {
            Po = null
          }), 0));
          if (!Jo(ww, dw)) {
            const ow = fo(dw, xw.mirror, sw);
            null == (Kw = ww.parentNode) || Kw.replaceChild(ow, ww), ww = ow
          }
          switch (dw.RRNodeType) {
            case gK.Document:
              if (!po(ww, dw, xw.mirror, sw)) {
                const Kw = sw.getMeta(dw);
                Kw && (xw.mirror.removeNodeFromMap(ww), ww.close(), ww.open(), xw.mirror.add(ww, Kw), null == Po || Po.add(ww))
              }
              break;
            case gK.Element: {
              const Kw = ww,
                ow = dw;
              switch (ow.tagName) {
                case "IFRAME": {
                  const Kw = ww.contentDocument;
                  if (!Kw) break;
                  yo(Kw, dw.contentDocument, xw, sw);
                  break
                }
              }
              ow.shadowRoot && (Kw.shadowRoot || Kw.attachShadow({
                  mode: "open"
                }), Eo(Kw.shadowRoot, ow.shadowRoot, xw, sw)),
                function(ww, dw, xw) {
                  const sw = ww.attributes,
                    Kw = dw.attributes;
                  for (const vw in Kw) {
                    const sw = Kw[vw],
                      Ow = xw.getMeta(dw);
                    if ((null == Ow ? void 0 : Ow.isSVG) && Io[vw]) ww.setAttributeNS(Io[vw], vw, sw);
                    else if ("CANVAS" === dw.tagName && "rr_dataURL" === vw) {
                      const dw = document.createElement("img");
                      dw.src = sw, dw.onload = () => {
                        const xw = ww.getContext("2d");
                        xw && xw.drawImage(dw, 0, 0, dw.width, dw.height)
                      }
                    } else {
                      if ("IFRAME" === dw.tagName && "srcdoc" === vw) continue;
                      try {
                        ww.setAttribute(vw, sw)
                      } catch (ow) {
                        console.warn(ow)
                      }
                    }
                  }
                  for (const {
                      name: vw
                    }
                    of Array.from(sw)) vw in Kw || ww.removeAttribute(vw);
                  dw.scrollLeft && (ww.scrollLeft = dw.scrollLeft), dw.scrollTop && (ww.scrollTop = dw.scrollTop)
                }(Kw, ow, sw);
              break
            }
          }
          return ww
        }(ww, dw, xw, sw), Eo(ww, dw, xw, sw),
        function(ww, dw, xw) {
          var sw;
          switch (dw.RRNodeType) {
            case gK.Document: {
              const ww = dw.scrollData;
              ww && xw.applyScroll(ww, !0);
              break
            }
            case gK.Element: {
              const sw = ww,
                ow = dw;
              switch (ow.scrollData && xw.applyScroll(ow.scrollData, !0), ow.inputData && xw.applyInput(ow.inputData), ow.tagName) {
                case "AUDIO":
                case "VIDEO": {
                  const dw = ww,
                    xw = ow;
                  void 0 !== xw.paused && (xw.paused ? dw.pause() : dw.play()), void 0 !== xw.muted && (dw.muted = xw.muted), void 0 !== xw.volume && (dw.volume = xw.volume), void 0 !== xw.currentTime && (dw.currentTime = xw.currentTime), void 0 !== xw.playbackRate && (dw.playbackRate = xw.playbackRate), void 0 !== xw.loop && (dw.loop = xw.loop);
                  break
                }
                case "CANVAS": {
                  const Kw = dw;
                  if (null !== Kw.rr_dataURL) {
                    const ww = document.createElement("img");
                    ww.onload = () => {
                      const dw = sw.getContext("2d");
                      dw && dw.drawImage(ww, 0, 0, ww.width, ww.height)
                    }, ww.src = Kw.rr_dataURL
                  }
                  Kw.canvasMutations.forEach((dw => xw.applyCanvas(dw.event, dw.mutation, ww)));
                  break
                }
                case "STYLE": {
                  const ww = sw.sheet;
                  ww && dw.rules.forEach((dw => xw.applyStyleSheetMutation(dw, ww)));
                  break
                }
                case "DIALOG": {
                  const ww = sw,
                    dw = ow,
                    xw = ww.open,
                    vw = ww.matches("dialog:modal"),
                    Ow = dw.open,
                    Ww = dw.isModal,
                    Sw = vw !== Ww,
                    Cw = xw !== Ow;
                  if ((Sw || xw && Cw) && ww.close(), Ow && (Cw || Sw)) try {
                    Ww ? ww.showModal() : ww.show()
                  } catch (Kw) {
                    console.warn(Kw)
                  }
                  break
                }
              }
              break
            }
            case gK.Text:
            case gK.Comment:
            case gK.CDATA:
              ww.textContent !== dw.data && (ww.textContent = dw.data)
          }(null == Po ? void 0 : Po.has(ww)) && (Po.delete(ww), null == (sw = xw.afterAppend) || sw.call(xw, ww, xw.mirror.getId(ww)))
        }(ww, dw, xw)
    }

    function Eo(ww, dw, xw, sw) {
      const Kw = Array.from(ww.childNodes),
        ow = dw.childNodes;
      if (0 === Kw.length && 0 === ow.length) return;
      let vw, Ow, Ww = 0,
        Sw = Kw.length - 1,
        Cw = 0,
        Hw = ow.length - 1,
        bw = Kw[Ww],
        mw = Kw[Sw],
        Dw = ow[Cw],
        Yw = ow[Hw];
      for (; Ww <= Sw && Cw <= Hw;)
        if (void 0 === bw) bw = Kw[++Ww];
        else if (void 0 === mw) mw = Kw[--Sw];
      else if (po(bw, Dw, xw.mirror, sw)) bw = Kw[++Ww], Dw = ow[++Cw];
      else if (po(mw, Yw, xw.mirror, sw)) mw = Kw[--Sw], Yw = ow[--Hw];
      else if (po(bw, Yw, xw.mirror, sw)) {
        try {
          ww.insertBefore(bw, mw.nextSibling)
        } catch (nw) {
          console.warn(nw)
        }
        bw = Kw[++Ww], Yw = ow[--Hw]
      } else if (po(mw, Dw, xw.mirror, sw)) {
        try {
          ww.insertBefore(mw, bw)
        } catch (nw) {
          console.warn(nw)
        }
        mw = Kw[--Sw], Dw = ow[++Cw]
      } else {
        if (!vw) {
          vw = {};
          for (let ww = Ww; ww <= Sw; ww++) {
            const dw = Kw[ww];
            dw && xw.mirror.hasNode(dw) && (vw[xw.mirror.getId(dw)] = ww)
          }
        }
        Ow = vw[sw.getId(Dw)];
        const dw = Kw[Ow];
        if (void 0 !== Ow && dw && po(dw, Dw, xw.mirror, sw)) {
          try {
            ww.insertBefore(dw, bw)
          } catch (nw) {
            console.warn(nw)
          }
          Kw[Ow] = void 0
        } else {
          const dw = fo(Dw, xw.mirror, sw);
          "#document" === ww.nodeName && bw && (dw.nodeType === dw.DOCUMENT_TYPE_NODE && bw.nodeType === bw.DOCUMENT_TYPE_NODE || dw.nodeType === dw.ELEMENT_NODE && bw.nodeType === bw.ELEMENT_NODE) && (ww.removeChild(bw), xw.mirror.removeNodeFromMap(bw), bw = Kw[++Ww]);
          try {
            ww.insertBefore(dw, bw || null)
          } catch (nw) {
            console.warn(nw)
          }
        }
        Dw = ow[++Cw]
      }
      if (Ww > Sw) {
        const dw = ow[Hw + 1];
        let Kw = null;
        for (dw && (Kw = xw.mirror.getNode(sw.getId(dw))); Cw <= Hw; ++Cw) {
          const dw = fo(ow[Cw], xw.mirror, sw);
          try {
            ww.insertBefore(dw, Kw)
          } catch (nw) {
            console.warn(nw)
          }
        }
      } else if (Cw > Hw)
        for (; Ww <= Sw; Ww++) {
          const dw = Kw[Ww];
          if (dw && dw.parentNode === ww) try {
            ww.removeChild(dw), xw.mirror.removeNodeFromMap(dw)
          } catch (nw) {
            console.warn(nw)
          }
        }
      let tw = ww.firstChild,
        Mw = dw.firstChild;
      for (; null !== tw && null !== Mw;) yo(tw, Mw, xw, sw), tw = tw.nextSibling, Mw = Mw.nextSibling
    }

    function fo(ww, dw, xw) {
      const sw = xw.getId(ww),
        Kw = xw.getMeta(ww);
      let ow = null;
      if (sw > -1 && (ow = dw.getNode(sw)), null !== ow && Jo(ow, ww)) return ow;
      switch (ww.RRNodeType) {
        case gK.Document:
          ow = new Document;
          break;
        case gK.DocumentType:
          ow = document.implementation.createDocumentType(ww.name, ww.publicId, ww.systemId);
          break;
        case gK.Element: {
          let dw = ww.tagName.toLowerCase();
          dw = No[dw] || dw, ow = Kw && "isSVG" in Kw && (null == Kw ? void 0 : Kw.isSVG) ? document.createElementNS(Io.svg, dw) : document.createElement(ww.tagName);
          break
        }
        case gK.Text:
          ow = document.createTextNode(ww.data);
          break;
        case gK.Comment:
          ow = document.createComment(ww.data);
          break;
        case gK.CDATA:
          ow = document.createCDATASection(ww.data)
      }
      Kw && dw.add(ow, {
        ...Kw
      });
      try {
        null == Po || Po.add(ow)
      } catch (vw) {}
      return ow
    }

    function Jo(ww, dw) {
      return ww.nodeType === dw.nodeType && (ww.nodeType !== ww.ELEMENT_NODE || ww.tagName.toUpperCase() === dw.tagName)
    }

    function po(ww, dw, xw, sw) {
      const Kw = xw.getId(ww),
        ow = sw.getId(dw);
      return -1 !== Kw && Kw === ow && Jo(ww, dw)
    }
    class To extends Wo {
      constructor(ww) {
        super(), Ss(this, "UNSERIALIZED_STARTING_ID", -2), Ss(this, "_unserializedId", this.UNSERIALIZED_STARTING_ID), Ss(this, "mirror", new zo), Ss(this, "scrollData", null), ww && (this.mirror = ww)
      }
      get unserializedId() {
        return this._unserializedId--
      }
      createDocument(ww, dw, xw) {
        return new To
      }
      createDocumentType(ww, dw, xw) {
        const sw = new Uo(ww, dw, xw);
        return sw.ownerDocument = this, sw
      }
      createElement(ww) {
        const dw = ww.toUpperCase();
        let xw;
        switch (dw) {
          case "AUDIO":
          case "VIDEO":
            xw = new ao(dw);
            break;
          case "IFRAME":
            xw = new qo(dw, this.mirror);
            break;
          case "CANVAS":
            xw = new jo(dw);
            break;
          case "STYLE":
            xw = new ho(dw);
            break;
          case "DIALOG":
            xw = new Ao(dw);
            break;
          default:
            xw = new io(dw)
        }
        return xw.ownerDocument = this, xw
      }
      createComment(ww) {
        const dw = new ro(ww);
        return dw.ownerDocument = this, dw
      }
      createCDATASection(ww) {
        const dw = new ko(ww);
        return dw.ownerDocument = this, dw
      }
      createTextNode(ww) {
        const dw = new uo(ww);
        return dw.ownerDocument = this, dw
      }
      destroyTree() {
        this.firstChild = null, this.lastChild = null, this.mirror.reset()
      }
      open() {
        super.open(), this._unserializedId = this.UNSERIALIZED_STARTING_ID
      }
    }
    const Uo = So;
    class io extends Co {
      constructor() {
        super(...arguments), Ss(this, "inputData", null), Ss(this, "scrollData", null)
      }
    }
    class ao extends Ho {}
    class Ao extends bo {}
    class jo extends io {
      constructor() {
        super(...arguments), Ss(this, "rr_dataURL", null), Ss(this, "canvasMutations", [])
      }
      getContext() {
        return null
      }
    }
    class ho extends io {
      constructor() {
        super(...arguments), Ss(this, "rules", [])
      }
    }
    class qo extends io {
      constructor(ww, dw) {
        super(ww), Ss(this, "contentDocument", new To), this.contentDocument.mirror = dw
      }
    }
    const uo = mo,
      ro = Do,
      ko = Yo;

    function Qo(ww, dw, xw, sw) {
      let Kw;
      switch (ww.nodeType) {
        case Vo.DOCUMENT_NODE:
          sw && "IFRAME" === sw.nodeName ? Kw = sw.contentDocument : (Kw = dw, Kw.compatMode = ww.compatMode);
          break;
        case Vo.DOCUMENT_TYPE_NODE: {
          const xw = ww;
          Kw = dw.createDocumentType(xw.name, xw.publicId, xw.systemId);
          break
        }
        case Vo.ELEMENT_NODE: {
          const xw = ww,
            sw = (ow = xw) instanceof HTMLFormElement ? "FORM" : ow.tagName.toUpperCase();
          Kw = dw.createElement(sw);
          const vw = Kw;
          for (const {
              name: ww,
              value: dw
            }
            of Array.from(xw.attributes)) vw.attributes[ww] = dw;
          xw.scrollLeft && (vw.scrollLeft = xw.scrollLeft), xw.scrollTop && (vw.scrollTop = xw.scrollTop);
          break
        }
        case Vo.TEXT_NODE:
          Kw = dw.createTextNode(ww.textContent || "");
          break;
        case Vo.CDATA_SECTION_NODE:
          Kw = dw.createCDATASection(ww.data);
          break;
        case Vo.COMMENT_NODE:
          Kw = dw.createComment(ww.textContent || "");
          break;
        case Vo.DOCUMENT_FRAGMENT_NODE:
          Kw = sw.attachShadow({
            mode: "open"
          });
          break;
        default:
          return null
      }
      var ow;
      let vw = xw.getMeta(ww);
      return dw instanceof To && (vw || (vw = eo(Kw, dw.unserializedId), xw.add(ww, vw)), dw.mirror.add(Kw, {
        ...vw
      })), Kw
    }

    function Ro(ww) {
      let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new bs,
        xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new To;
      return function ww(sw, Kw) {
        const ow = Qo(sw, xw, dw, Kw);
        if (null !== ow)
          if ("IFRAME" !== (null == Kw ? void 0 : Kw.nodeName) && sw.nodeType !== Vo.DOCUMENT_FRAGMENT_NODE && (null == Kw || Kw.appendChild(ow), ow.parentNode = Kw, ow.parentElement = Kw), "IFRAME" === sw.nodeName) {
            const dw = sw.contentDocument;
            dw && ww(dw, ow)
          } else sw.nodeType !== Vo.DOCUMENT_NODE && sw.nodeType !== Vo.ELEMENT_NODE && sw.nodeType !== Vo.DOCUMENT_FRAGMENT_NODE || (sw.nodeType === Vo.ELEMENT_NODE && sw.shadowRoot && ww(sw.shadowRoot, ow), sw.childNodes.forEach((dw => ww(dw, ow))))
      }(ww, null), xw
    }
    class zo {
      constructor() {
        Ss(this, "idNodeMap", new Map), Ss(this, "nodeMetaMap", new WeakMap)
      }
      getId(ww) {
        var dw;
        if (!ww) return -1;
        return (null == (dw = this.getMeta(ww)) ? void 0 : dw.id) ?? -1
      }
      getNode(ww) {
        return this.idNodeMap.get(ww) || null
      }
      getIds() {
        return Array.from(this.idNodeMap.keys())
      }
      getMeta(ww) {
        return this.nodeMetaMap.get(ww) || null
      }
      removeNodeFromMap(ww) {
        const dw = this.getId(ww);
        this.idNodeMap.delete(dw), ww.childNodes && ww.childNodes.forEach((ww => this.removeNodeFromMap(ww)))
      }
      has(ww) {
        return this.idNodeMap.has(ww)
      }
      hasNode(ww) {
        return this.nodeMetaMap.has(ww)
      }
      add(ww, dw) {
        const xw = dw.id;
        this.idNodeMap.set(xw, ww), this.nodeMetaMap.set(ww, dw)
      }
      replace(ww, dw) {
        const xw = this.getNode(ww);
        if (xw) {
          const ww = this.nodeMetaMap.get(xw);
          ww && this.nodeMetaMap.set(dw, ww)
        }
        this.idNodeMap.set(ww, dw)
      }
      reset() {
        this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
      }
    }

    function eo(ww, dw) {
      switch (ww.RRNodeType) {
        case gK.Document:
          return {
            id: dw, type: ww.RRNodeType, childNodes: []
          };
        case gK.DocumentType: {
          const xw = ww;
          return {
            id: dw,
            type: ww.RRNodeType,
            name: xw.name,
            publicId: xw.publicId,
            systemId: xw.systemId
          }
        }
        case gK.Element:
          return {
            id: dw, type: ww.RRNodeType, tagName: ww.tagName.toLowerCase(), attributes: {}, childNodes: []
          };
        case gK.Text:
        case gK.Comment:
          return {
            id: dw, type: ww.RRNodeType, textContent: ww.textContent || ""
          };
        case gK.CDATA:
          return {
            id: dw, type: ww.RRNodeType, textContent: ""
          }
      }
    }
    const Go = {
        Node: ["childNodes", "parentNode", "parentElement", "textContent", "ownerDocument", "firstChild", "lastChild", "nextSibling", "previousSibling"],
        ShadowRoot: ["host", "styleSheets"],
        Element: ["shadowRoot", "querySelector", "querySelectorAll"],
        MutationObserver: []
      },
      Fo = {
        Node: ["contains", "getRootNode"],
        ShadowRoot: ["getSelection"],
        Element: [],
        MutationObserver: ["constructor"]
      },
      Zo = {},
      Xo = {};

    function Bo(ww) {
      if (Zo[ww]) return Zo[ww];
      const dw = globalThis[ww],
        xw = dw.prototype,
        sw = ww in Go ? Go[ww] : void 0,
        Kw = Boolean(sw && sw.every((ww => {
          var dw, sw;
          return Boolean(null == (sw = null == (dw = Object.getOwnPropertyDescriptor(xw, ww)) ? void 0 : dw.get) ? void 0 : sw.toString().includes("[native code]"))
        }))),
        ow = ww in Fo ? Fo[ww] : void 0,
        vw = Boolean(ow && ow.every((ww => {
          var dw;
          return "function" === typeof xw[ww] && (null == (dw = xw[ww]) ? void 0 : dw.toString().includes("[native code]"))
        })));
      if (Kw && vw && !globalThis.Zone) return Zo[ww] = dw.prototype, dw.prototype;
      try {
        const sw = document.createElement("iframe");
        sw.style.display = "none", document.body.appendChild(sw);
        const Kw = sw.contentWindow;
        if (!Kw) return dw.prototype;
        const ow = Kw[ww].prototype;
        if (!ow) return sw.remove(), xw;
        const vw = navigator.userAgent;
        return vw.includes("Safari") && !vw.includes("Chrome") ? (sw.classList.add("rr-block"), sw.setAttribute("__rrwebUntaintedMutationObserver", ""), Xo[ww] = () => sw.remove()) : sw.remove(), Zo[ww] = ow
      } catch {
        return xw
      }
    }
    const Lo = {};

    function go(ww, dw, xw) {
      var sw, Kw;
      const ow = null == (sw = Lo[ww]) ? void 0 : sw[xw];
      if (ow) return ow.call(dw);
      const vw = Bo(ww),
        Ow = null == (Kw = Object.getOwnPropertyDescriptor(vw, xw)) ? void 0 : Kw.get;
      return Ow ? ((Lo[ww] || (Lo[ww] = {}))[xw] = Ow, Ow.call(dw)) : dw[xw]
    }
    const wv = {};

    function dv(ww, dw, xw) {
      const sw = `${ww}.${String(xw)}`;
      if (wv[sw]) return wv[sw].bind(dw);
      const Kw = Bo(ww)[xw];
      return "function" !== typeof Kw ? dw[xw] : (wv[sw] = Kw, Kw.bind(dw))
    }

    function xv() {
      return [Bo("MutationObserver").constructor, Xo.MutationObserver ?? (() => {})]
    }
    let sv = Date.now;

    function Kv(ww, dw, xw) {
      try {
        if (!(dw in ww)) return () => {};
        const sw = ww[dw],
          Kw = xw(sw);
        return "function" === typeof Kw && (Kw.prototype = Kw.prototype || {}, Object.defineProperties(Kw, {
          __rrweb_original__: {
            enumerable: !1,
            value: sw
          }
        })), ww[dw] = Kw, () => {
          ww[dw] = sw
        }
      } catch {
        return () => {}
      }
    }
    /[1-9][0-9]{12}/.test(Date.now().toString()) || (sv = () => (new Date).getTime());
    const ov = {
      ownerDocument: function(ww) {
        return go("Node", ww, "ownerDocument")
      },
      childNodes: function(ww) {
        return go("Node", ww, "childNodes")
      },
      parentNode: function(ww) {
        return go("Node", ww, "parentNode")
      },
      parentElement: function(ww) {
        return go("Node", ww, "parentElement")
      },
      textContent: function(ww) {
        return go("Node", ww, "textContent")
      },
      firstChild: function(ww) {
        return go("Node", ww, "firstChild")
      },
      lastChild: function(ww) {
        return go("Node", ww, "lastChild")
      },
      nextSibling: function(ww) {
        return go("Node", ww, "nextSibling")
      },
      previousSibling: function(ww) {
        return go("Node", ww, "previousSibling")
      },
      contains: function(ww, dw) {
        return dv("Node", ww, "contains")(dw)
      },
      getRootNode: function(ww) {
        return dv("Node", ww, "getRootNode")()
      },
      host: function(ww) {
        return ww && "host" in ww ? go("ShadowRoot", ww, "host") : null
      },
      styleSheets: function(ww) {
        return ww.styleSheets
      },
      shadowRoot: function(ww) {
        return ww && "shadowRoot" in ww ? go("Element", ww, "shadowRoot") : null
      },
      querySelector: function(ww, dw) {
        return go("Element", ww, "querySelector")(dw)
      },
      querySelectorAll: function(ww, dw) {
        return go("Element", ww, "querySelectorAll")(dw)
      },
      nowTimestamp: sv,
      mutationObserverCtor: xv,
      patch: Kv
    };

    function vv(ww, dw) {
      let xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : document;
      const sw = {
        capture: !0,
        passive: !0
      };
      return xw.addEventListener(ww, dw, sw), () => xw.removeEventListener(ww, dw, sw)
    }
    const Ov = "Please stop import mirror directly. Instead of that,\r\nnow you can use replayer.getMirror() to access the mirror instance of a replayer,\r\nor you can use record.mirror to access the mirror instance during recording.";
    let Wv = {
      map: {},
      getId: () => (console.error(Ov), -1),
      getNode: () => (console.error(Ov), null),
      removeNodeFromMap() {
        console.error(Ov)
      },
      has: () => (console.error(Ov), !1),
      reset() {
        console.error(Ov)
      }
    };

    function Sv(ww, dw) {
      let xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        sw = null,
        Kw = 0;
      return function() {
        for (var ow = arguments.length, vw = new Array(ow), Ow = 0; Ow < ow; Ow++) vw[Ow] = arguments[Ow];
        const Ww = Date.now();
        Kw || !1 !== xw.leading || (Kw = Ww);
        const Sw = dw - (Ww - Kw),
          Cw = this;
        Sw <= 0 || Sw > dw ? (sw && (clearTimeout(sw), sw = null), Kw = Ww, ww.apply(Cw, vw)) : sw || !1 === xw.trailing || (sw = setTimeout((() => {
          Kw = !1 === xw.leading ? 0 : Date.now(), sw = null, ww.apply(Cw, vw)
        }), Sw))
      }
    }

    function Cv(ww, dw, xw, sw) {
      let Kw = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : window;
      const ow = Kw.Object.getOwnPropertyDescriptor(ww, dw);
      return Kw.Object.defineProperty(ww, dw, sw ? xw : {
        set(ww) {
          setTimeout((() => {
            xw.set.call(this, ww)
          }), 0), ow && ow.set && ow.set.call(this, ww)
        }
      }), () => Cv(ww, dw, ow || {}, !0)
    }

    function Hv(ww) {
      var dw, xw, sw, Kw;
      const ow = ww.document;
      return {
        left: ow.scrollingElement ? ow.scrollingElement.scrollLeft : void 0 !== ww.pageXOffset ? ww.pageXOffset : ow.documentElement.scrollLeft || (null == ow ? void 0 : ow.body) && (null == (dw = ov.parentElement(ow.body)) ? void 0 : dw.scrollLeft) || (null == (xw = null == ow ? void 0 : ow.body) ? void 0 : xw.scrollLeft) || 0,
        top: ow.scrollingElement ? ow.scrollingElement.scrollTop : void 0 !== ww.pageYOffset ? ww.pageYOffset : (null == ow ? void 0 : ow.documentElement.scrollTop) || (null == ow ? void 0 : ow.body) && (null == (sw = ov.parentElement(ow.body)) ? void 0 : sw.scrollTop) || (null == (Kw = null == ow ? void 0 : ow.body) ? void 0 : Kw.scrollTop) || 0
      }
    }

    function bv() {
      return window.innerHeight || document.documentElement && document.documentElement.clientHeight || document.body && document.body.clientHeight
    }

    function mv() {
      return window.innerWidth || document.documentElement && document.documentElement.clientWidth || document.body && document.body.clientWidth
    }

    function Dv(ww) {
      if (!ww) return null;
      return ww.nodeType === ww.ELEMENT_NODE ? ww : ov.parentElement(ww)
    }

    function Yv(ww, dw, xw, sw) {
      if (!ww) return !1;
      const Kw = Dv(ww);
      if (!Kw) return !1;
      try {
        if ("string" === typeof dw) {
          if (Kw.classList.contains(dw)) return !0;
          if (sw && null !== Kw.closest("." + dw)) return !0
        } else if (Kd(Kw, dw, sw)) return !0
      } catch (ow) {}
      if (xw) {
        if (Kw.matches(xw)) return !0;
        if (sw && null !== Kw.closest(xw)) return !0
      }
      return !1
    }

    function tv(ww, dw) {
      return -1 !== dw.getId(ww)
    }

    function cv(ww, dw, xw) {
      return !("TITLE" !== ww.tagName || !xw.headTitleMutations) || -2 === dw.getId(ww)
    }

    function Mv(ww, dw) {
      if (Nw(ww)) return !1;
      const xw = dw.getId(ww);
      if (!dw.has(xw)) return !0;
      const sw = ov.parentNode(ww);
      return (!sw || sw.nodeType !== ww.DOCUMENT_NODE) && (!sw || Mv(sw, dw))
    }

    function nv(ww) {
      return Boolean(ww.changedTouches)
    }

    function Vv() {
      let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
      "NodeList" in ww && !ww.NodeList.prototype.forEach && (ww.NodeList.prototype.forEach = Array.prototype.forEach), "DOMTokenList" in ww && !ww.DOMTokenList.prototype.forEach && (ww.DOMTokenList.prototype.forEach = Array.prototype.forEach)
    }

    function Iv(ww) {
      const dw = {},
        xw = (ww, xw) => {
          const sw = {
            value: ww,
            parent: xw,
            children: []
          };
          return dw[ww.node.id] = sw, sw
        },
        sw = [];
      for (const Kw of ww) {
        const {
          nextId: ww,
          parentId: ow
        } = Kw;
        if (ww && ww in dw) {
          const ow = dw[ww];
          if (ow.parent) {
            const ww = ow.parent.children.indexOf(ow);
            ow.parent.children.splice(ww, 0, xw(Kw, ow.parent))
          } else {
            const ww = sw.indexOf(ow);
            sw.splice(ww, 0, xw(Kw, null))
          }
        } else if (ow in dw) {
          const ww = dw[ow];
          ww.children.push(xw(Kw, ww))
        } else sw.push(xw(Kw, null))
      }
      return sw
    }

    function Nv(ww, dw) {
      dw(ww.value);
      for (let xw = ww.children.length - 1; xw >= 0; xw--) Nv(ww.children[xw], dw)
    }

    function Pv(ww, dw) {
      return Boolean("IFRAME" === ww.nodeName && dw.getMeta(ww))
    }

    function yv(ww, dw) {
      return Boolean("LINK" === ww.nodeName && ww.nodeType === ww.ELEMENT_NODE && ww.getAttribute && "stylesheet" === ww.getAttribute("rel") && dw.getMeta(ww))
    }

    function Ev(ww, dw) {
      var xw, sw;
      const Kw = null == (sw = null == (xw = ww.ownerDocument) ? void 0 : xw.defaultView) ? void 0 : sw.frameElement;
      if (!Kw || Kw === dw) return {
        x: 0,
        y: 0,
        relativeScale: 1,
        absoluteScale: 1
      };
      const ow = Kw.getBoundingClientRect(),
        vw = Ev(Kw, dw),
        Ow = ow.height / Kw.clientHeight;
      return {
        x: ow.x * vw.relativeScale + vw.x,
        y: ow.y * vw.relativeScale + vw.y,
        relativeScale: Ow,
        absoluteScale: vw.absoluteScale * Ow
      }
    }

    function fv(ww) {
      return !!ww && (ww instanceof Oo && "shadowRoot" in ww ? Boolean(ww.shadowRoot) : Boolean(ov.shadowRoot(ww)))
    }

    function Jv(ww, dw) {
      const xw = null == ww ? void 0 : ww[dw[0]];
      return xw ? 1 === dw.length ? xw : Jv(xw.cssRules, dw.slice(1)) : null
    }

    function pv(ww) {
      const dw = [...ww],
        xw = dw.pop();
      return {
        positions: dw,
        index: xw
      }
    }

    function Tv(ww) {
      const dw = new Set,
        xw = [];
      for (let sw = ww.length; sw--;) {
        const Kw = ww[sw];
        dw.has(Kw.id) || (xw.push(Kw), dw.add(Kw.id))
      }
      return xw
    }
    "undefined" !== typeof window && window.Proxy && window.Reflect && (Wv = new Proxy(Wv, {
      get: (ww, dw, xw) => ("map" === dw && console.error(Ov), Reflect.get(ww, dw, xw))
    }));
    class Uv {
      constructor() {
        ow(this, "id", 1), ow(this, "styleIDMap", new WeakMap), ow(this, "idStyleMap", new Map)
      }
      getId(ww) {
        return this.styleIDMap.get(ww) ?? -1
      }
      has(ww) {
        return this.styleIDMap.has(ww)
      }
      add(ww, dw) {
        if (this.has(ww)) return this.getId(ww);
        let xw;
        return xw = void 0 === dw ? this.id++ : dw, this.styleIDMap.set(ww, xw), this.idStyleMap.set(xw, ww), xw
      }
      getStyle(ww) {
        return this.idStyleMap.get(ww) || null
      }
      reset() {
        this.styleIDMap = new WeakMap, this.idStyleMap = new Map, this.id = 1
      }
      generateId() {
        return this.id++
      }
    }

    function iv(ww) {
      var dw;
      let xw = null;
      return "getRootNode" in ww && (null == (dw = ov.getRootNode(ww)) ? void 0 : dw.nodeType) === Node.DOCUMENT_FRAGMENT_NODE && ov.host(ov.getRootNode(ww)) && (xw = ov.host(ov.getRootNode(ww))), xw
    }

    function av(ww) {
      let dw, xw = ww;
      for (; dw = iv(xw);) xw = dw;
      return xw
    }

    function Av(ww) {
      const dw = ov.ownerDocument(ww);
      if (!dw) return !1;
      const xw = av(ww);
      return ov.contains(dw, xw)
    }

    function jv(ww) {
      const dw = ov.ownerDocument(ww);
      return !!dw && (ov.contains(dw, ww) || Av(ww))
    }
    Symbol.toStringTag;
    var hv = (ww => (ww[ww.DomContentLoaded = 0] = "DomContentLoaded", ww[ww.Load = 1] = "Load", ww[ww.FullSnapshot = 2] = "FullSnapshot", ww[ww.IncrementalSnapshot = 3] = "IncrementalSnapshot", ww[ww.Meta = 4] = "Meta", ww[ww.Custom = 5] = "Custom", ww[ww.Plugin = 6] = "Plugin", ww[ww.Asset = 7] = "Asset", ww))(hv || {}),
      qv = (ww => (ww[ww.Mutation = 0] = "Mutation", ww[ww.MouseMove = 1] = "MouseMove", ww[ww.MouseInteraction = 2] = "MouseInteraction", ww[ww.Scroll = 3] = "Scroll", ww[ww.ViewportResize = 4] = "ViewportResize", ww[ww.Input = 5] = "Input", ww[ww.TouchMove = 6] = "TouchMove", ww[ww.MediaInteraction = 7] = "MediaInteraction", ww[ww.StyleSheetRule = 8] = "StyleSheetRule", ww[ww.CanvasMutation = 9] = "CanvasMutation", ww[ww.Font = 10] = "Font", ww[ww.Log = 11] = "Log", ww[ww.Drag = 12] = "Drag", ww[ww.StyleDeclaration = 13] = "StyleDeclaration", ww[ww.Selection = 14] = "Selection", ww[ww.AdoptedStyleSheet = 15] = "AdoptedStyleSheet", ww[ww.CustomElement = 16] = "CustomElement", ww))(qv || {}),
      uv = (ww => (ww[ww.MouseUp = 0] = "MouseUp", ww[ww.MouseDown = 1] = "MouseDown", ww[ww.Click = 2] = "Click", ww[ww.ContextMenu = 3] = "ContextMenu", ww[ww.DblClick = 4] = "DblClick", ww[ww.Focus = 5] = "Focus", ww[ww.Blur = 6] = "Blur", ww[ww.TouchStart = 7] = "TouchStart", ww[ww.TouchMove_Departed = 8] = "TouchMove_Departed", ww[ww.TouchEnd = 9] = "TouchEnd", ww[ww.TouchCancel = 10] = "TouchCancel", ww))(uv || {}),
      rv = (ww => (ww[ww.Mouse = 0] = "Mouse", ww[ww.Pen = 1] = "Pen", ww[ww.Touch = 2] = "Touch", ww))(rv || {}),
      lv = (ww => (ww[ww["2D"] = 0] = "2D", ww[ww.WebGL = 1] = "WebGL", ww[ww.WebGL2 = 2] = "WebGL2", ww))(lv || {}),
      kv = (ww => (ww[ww.Play = 0] = "Play", ww[ww.Pause = 1] = "Pause", ww[ww.Seeked = 2] = "Seeked", ww[ww.VolumeChange = 3] = "VolumeChange", ww[ww.RateChange = 4] = "RateChange", ww))(kv || {}),
      Qv = (ww => (ww.Start = "start", ww.Pause = "pause", ww.Resume = "resume", ww.Resize = "resize", ww.Finish = "finish", ww.FullsnapshotRebuilded = "fullsnapshot-rebuilded", ww.LoadStylesheetStart = "load-stylesheet-start", ww.LoadStylesheetEnd = "load-stylesheet-end", ww.SkipStart = "skip-start", ww.SkipEnd = "skip-end", ww.MouseInteraction = "mouse-interaction", ww.EventCast = "event-cast", ww.CustomEvent = "custom-event", ww.Flush = "flush", ww.StateChange = "state-change", ww.PlayBack = "play-back", ww.Destroy = "destroy", ww))(Qv || {}),
      Rv = (ww => (ww[ww.Document = 0] = "Document", ww[ww.DocumentType = 1] = "DocumentType", ww[ww.Element = 2] = "Element", ww[ww.Text = 3] = "Text", ww[ww.CDATA = 4] = "CDATA", ww[ww.Comment = 5] = "Comment", ww))(Rv || {});
    const zv = (ww, dw) => `${ww}@${dw}`;
    class ev {
      constructor() {
        ow(this, "frozen", !1), ow(this, "locked", !1), ow(this, "texts", []), ow(this, "attributes", []), ow(this, "attributeMap", new WeakMap), ow(this, "removes", []), ow(this, "mapRemoves", []), ow(this, "movedMap", {}), ow(this, "addedSet", new Set), ow(this, "movedSet", new Set), ow(this, "droppedSet", new Set), ow(this, "removesSubTreeCache", new Set), ow(this, "mutationCb"), ow(this, "blockClass"), ow(this, "blockSelector"), ow(this, "maskTextClass"), ow(this, "maskTextSelector"), ow(this, "inlineStylesheet"), ow(this, "maskInputOptions"), ow(this, "maskTextFn"), ow(this, "maskInputFn"), ow(this, "keepIframeSrcFn"), ow(this, "recordCanvas"), ow(this, "inlineImages"), ow(this, "slimDOMOptions"), ow(this, "dataURLOptions"), ow(this, "doc"), ow(this, "mirror"), ow(this, "iframeManager"), ow(this, "stylesheetManager"), ow(this, "shadowDomManager"), ow(this, "canvasManager"), ow(this, "processedNodeManager"), ow(this, "unattachedDoc"), ow(this, "processMutations", (ww => {
          ww.forEach(this.processMutation), this.emit()
        })), ow(this, "emit", (() => {
          if (this.frozen || this.locked) return;
          const ww = [],
            dw = new Set;
          for (; this.mapRemoves.length;) this.mirror.removeNodeFromMap(this.mapRemoves.shift());
          for (const Hw of this.movedSet) {
            const ww = ov.parentNode(Hw);
            this.removesSubTreeCache.has(ww) && !this.movedSet.has(ww) || this.addedSet.add(Hw)
          }
          let xw = null,
            sw = null,
            Kw = -1,
            ow = null,
            vw = !1;
          const Ow = new Set,
            Ww = this.addedSet.values();
          let Sw = Ww.next();
          for (; this.addedSet.size;) {
            if (null !== xw && this.addedSet.has(ov.previousSibling(xw))) ow = xw, xw = ov.previousSibling(xw);
            else {
              for (this.addedSet.has(Sw.value) || (Sw = Ww.next()), xw = Sw.value; sw = ov.parentNode(xw), this.addedSet.has(sw);) xw = sw;
              if (Ow.has(sw)) sw = null;
              else if (sw) {
                if (jv(sw) ? (vw = Fv(this.droppedSet, sw) || this.removesSubTreeCache.has(sw), vw && Fv(this.movedSet, xw) && (vw = !1)) : vw = !0, this.addedSet.has(ov.lastChild(sw))) xw = ov.lastChild(sw), ow = null;
                else
                  for (; ow = ov.nextSibling(xw), this.addedSet.has(ow);) xw = ow;
                if (Kw = Nw(sw) ? this.mirror.getId(iv(xw)) : this.mirror.getId(sw), -1 === Kw && sw.nodeType === Node.DOCUMENT_FRAGMENT_NODE) {
                  const ww = ov.host(sw);
                  Kw = this.mirror.getId(ww)
                }
              }
            }
            if (this.addedSet.delete(xw), !sw || -1 === Kw) {
              Ow.add(xw);
              continue
            }
            if (vw) {
              this.droppedSet.add(xw);
              continue
            }
            let Cw = !1;
            if (xw.nodeType === Node.TEXT_NODE) {
              const ww = sw.tagName;
              if ("TEXTAREA" === ww) continue;
              "STYLE" === ww && dw.has(Kw) && (Cw = !0)
            }
            let Hw = ow ? this.mirror.getId(ow) : null;
            for (; - 2 === Hw;) ow = ow && ov.nextSibling(ow), Hw = ow && this.mirror.getId(ow);
            if (-1 === Hw) {
              console.warn("Couldn't record new node. Couldn't find mirror id for nextSibling:", ow), xw = null;
              continue
            }
            const bw = Sd(xw, {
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
              onSerialize: ww => {
                Pv(ww, this.mirror) && this.iframeManager.addIframe(ww), yv(ww, this.mirror) && this.stylesheetManager.trackLinkElement(ww), fv(xw) && this.shadowDomManager.addShadowRoot(ov.shadowRoot(xw), this.doc)
              },
              onIframeLoad: (ww, dw) => {
                this.iframeManager.attachIframe(ww, dw), this.shadowDomManager.observeAttachShadow(ww)
              },
              onStylesheetLoad: (ww, dw) => {
                this.stylesheetManager.attachLinkElement(ww, dw)
              },
              cssCaptured: Cw
            });
            bw && (ww.push({
              parentId: Kw,
              nextId: Hw,
              node: bw
            }), dw.add(bw.id))
          }
          const Cw = {
            texts: this.texts.map((ww => {
              const dw = ww.node,
                xw = ov.parentNode(dw);
              return xw && "TEXTAREA" === xw.tagName && this.genTextAreaValueMutation(xw), {
                id: this.mirror.getId(dw),
                value: ww.value
              }
            })).filter((ww => !dw.has(ww.id))).filter((ww => this.mirror.has(ww.id))),
            attributes: this.attributes.map((ww => {
              const {
                attributes: dw
              } = ww;
              if ("string" === typeof dw.style) {
                const xw = JSON.stringify(ww.styleDiff),
                  sw = JSON.stringify(ww._unchangedStyles);
                xw.length < dw.style.length && (xw + sw).split("var(").length === dw.style.split("var(").length && (dw.style = ww.styleDiff)
              }
              return {
                id: this.mirror.getId(ww.node),
                attributes: dw
              }
            })).filter((ww => !dw.has(ww.id))).filter((ww => this.mirror.has(ww.id))),
            removes: this.removes,
            adds: ww
          };
          (Cw.texts.length || Cw.attributes.length || Cw.removes.length || Cw.adds.length) && (this.texts = [], this.attributes = [], this.attributeMap = new WeakMap, this.removes = [], this.addedSet = new Set, this.movedSet = new Set, this.droppedSet = new Set, this.removesSubTreeCache = new Set, this.movedMap = {}, this.mutationCb(Cw))
        })), ow(this, "genTextAreaValueMutation", (ww => {
          let dw = this.attributeMap.get(ww);
          dw || (dw = {
            node: ww,
            attributes: {},
            styleDiff: {},
            _unchangedStyles: {}
          }, this.attributes.push(dw), this.attributeMap.set(ww, dw));
          const xw = Array.from(ov.childNodes(ww), (ww => ov.textContent(ww) || "")).join("");
          dw.attributes.value = pw({
            element: ww,
            maskInputOptions: this.maskInputOptions,
            tagName: ww.tagName,
            type: iw(ww),
            value: xw,
            maskInputFn: this.maskInputFn
          })
        })), ow(this, "processMutation", (ww => {
          if (!cv(ww.target, this.mirror, this.slimDOMOptions)) switch (ww.type) {
            case "characterData": {
              const dw = ov.textContent(ww.target);
              Yv(ww.target, this.blockClass, this.blockSelector, !1) || dw === ww.oldValue || this.texts.push({
                value: od(ww.target, this.maskTextClass, this.maskTextSelector, !0) && dw ? this.maskTextFn ? this.maskTextFn(dw, Dv(ww.target)) : dw.replace(/[\S]/g, "*") : dw,
                node: ww.target
              });
              break
            }
            case "attributes": {
              const xw = ww.target,
                sw = Tw(xw.tagName);
              let Kw = ww.attributeName,
                ow = ww.target.getAttribute(Kw);
              if ("value" === Kw) {
                const ww = iw(xw);
                ow = pw({
                  element: xw,
                  maskInputOptions: this.maskInputOptions,
                  tagName: xw.tagName,
                  type: ww,
                  value: ow,
                  maskInputFn: this.maskInputFn
                })
              }
              if (Yv(ww.target, this.blockClass, this.blockSelector, !1) || ow === ww.oldValue) return;
              let vw = this.attributeMap.get(ww.target);
              if ("iframe" === sw && "src" === Kw && !this.keepIframeSrcFn(ow)) {
                if (xw.contentDocument) return;
                Kw = "rr_src"
              }
              if (vw || (vw = {
                  node: ww.target,
                  attributes: {},
                  styleDiff: {},
                  _unchangedStyles: {}
                }, this.attributes.push(vw), this.attributeMap.set(ww.target, vw)), "type" === Kw && "input" === sw && "password" === (ww.oldValue || "").toLowerCase() && xw.setAttribute("data-rr-is-password", "true"), !sd(sw, Kw))
                if (vw.attributes[Kw] = xd(this.doc, sw, Tw(Kw), ow), "style" === Kw) {
                  if (!this.unattachedDoc) try {
                    this.unattachedDoc = document.implementation.createHTMLDocument()
                  } catch (dw) {
                    this.unattachedDoc = this.doc
                  }
                  const sw = this.unattachedDoc.createElement("span");
                  ww.oldValue && sw.setAttribute("style", ww.oldValue);
                  for (const ww of Array.from(xw.style)) {
                    const dw = xw.style.getPropertyValue(ww),
                      Kw = xw.style.getPropertyPriority(ww);
                    dw !== sw.style.getPropertyValue(ww) || Kw !== sw.style.getPropertyPriority(ww) ? vw.styleDiff[ww] = "" === Kw ? dw : [dw, Kw] : vw._unchangedStyles[ww] = [dw, Kw]
                  }
                  for (const ww of Array.from(sw.style)) "" === xw.style.getPropertyValue(ww) && (vw.styleDiff[ww] = !1)
                } else "open" === Kw && "DIALOG" === xw.tagName && (xw.matches("dialog:modal") ? vw.attributes.rr_open_mode = "modal" : vw.attributes.rr_open_mode = "non-modal");
              break
            }
            case "childList":
              if (Yv(ww.target, this.blockClass, this.blockSelector, !0)) return;
              if ("TEXTAREA" === ww.target.tagName) return void this.genTextAreaValueMutation(ww.target);
              ww.addedNodes.forEach((dw => this.genAdds(dw, ww.target))), ww.removedNodes.forEach((dw => {
                const xw = this.mirror.getId(dw),
                  sw = Nw(ww.target) ? this.mirror.getId(ov.host(ww.target)) : this.mirror.getId(ww.target);
                Yv(ww.target, this.blockClass, this.blockSelector, !1) || cv(dw, this.mirror, this.slimDOMOptions) || !tv(dw, this.mirror) || (this.addedSet.has(dw) ? (Gv(this.addedSet, dw), this.droppedSet.add(dw)) : this.addedSet.has(ww.target) && -1 === xw || Mv(ww.target, this.mirror) || (this.movedSet.has(dw) && this.movedMap[zv(xw, sw)] ? Gv(this.movedSet, dw) : (this.removes.push({
                  parentId: sw,
                  id: xw,
                  isShadow: !(!Nw(ww.target) || !Pw(ww.target)) || void 0
                }), function(ww, dw) {
                  const xw = [ww];
                  for (; xw.length;) {
                    const ww = xw.pop();
                    dw.has(ww) || (dw.add(ww), ov.childNodes(ww).forEach((ww => xw.push(ww))))
                  }
                }(dw, this.removesSubTreeCache))), this.mapRemoves.push(dw))
              }))
          }
        })), ow(this, "genAdds", ((ww, dw) => {
          if (!this.processedNodeManager.inOtherBuffer(ww, this) && !this.addedSet.has(ww) && !this.movedSet.has(ww)) {
            if (this.mirror.hasNode(ww)) {
              if (cv(ww, this.mirror, this.slimDOMOptions)) return;
              this.movedSet.add(ww);
              let xw = null;
              dw && this.mirror.hasNode(dw) && (xw = this.mirror.getId(dw)), xw && -1 !== xw && (this.movedMap[zv(this.mirror.getId(ww), xw)] = !0)
            } else this.addedSet.add(ww), this.droppedSet.delete(ww);
            Yv(ww, this.blockClass, this.blockSelector, !1) || (ov.childNodes(ww).forEach((ww => this.genAdds(ww))), fv(ww) && ov.childNodes(ov.shadowRoot(ww)).forEach((dw => {
              this.processedNodeManager.add(dw, this), this.genAdds(dw, ww)
            })))
          }
        }))
      }
      init(ww) {
        ["mutationCb", "blockClass", "blockSelector", "maskTextClass", "maskTextSelector", "inlineStylesheet", "maskInputOptions", "maskTextFn", "maskInputFn", "keepIframeSrcFn", "recordCanvas", "inlineImages", "slimDOMOptions", "dataURLOptions", "doc", "mirror", "iframeManager", "stylesheetManager", "shadowDomManager", "canvasManager", "processedNodeManager"].forEach((dw => {
          this[dw] = ww[dw]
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

    function Gv(ww, dw) {
      ww.delete(dw), ov.childNodes(dw).forEach((dw => Gv(ww, dw)))
    }

    function Fv(ww, dw) {
      return 0 !== ww.size && Zv(ww, dw)
    }

    function Zv(ww, dw) {
      if (ww.has(dw)) return !0;
      const xw = ov.parentNode(dw);
      return !!xw && Zv(ww, xw)
    }
    let Xv;
    const Bv = ww => {
        if (!Xv) return ww;
        return function() {
          try {
            return ww(...arguments)
          } catch (dw) {
            if (Xv && !0 === Xv(dw)) return;
            throw dw
          }
        }
      },
      Lv = [];

    function gv(ww) {
      try {
        if ("composedPath" in ww) {
          const dw = ww.composedPath();
          if (dw.length) return dw[0]
        } else if ("path" in ww && ww.path.length) return ww.path[0]
      } catch {}
      return ww && ww.target
    }

    function wO(ww, dw) {
      const xw = new ev;
      Lv.push(xw), xw.init(ww);
      const [sw, Kw] = xv(), ow = new sw(Bv(xw.processMutations.bind(xw)));
      return ow.observe(dw, {
        attributes: !0,
        attributeOldValue: !0,
        characterData: !0,
        characterDataOldValue: !0,
        childList: !0,
        subtree: !0
      }), [ow, Kw]
    }

    function dO(ww) {
      let {
        mouseInteractionCb: dw,
        doc: xw,
        mirror: sw,
        blockClass: Kw,
        blockSelector: ow,
        sampling: vw
      } = ww;
      if (!1 === vw.mouseInteraction) return () => {};
      const Ow = !0 === vw.mouseInteraction || void 0 === vw.mouseInteraction ? {} : vw.mouseInteraction,
        Ww = [];
      let Sw = null;
      return Object.keys(uv).filter((ww => Number.isNaN(Number(ww)) && !ww.endsWith("_Departed") && !1 !== Ow[ww])).forEach((ww => {
        let vw = Tw(ww);
        const Ow = (ww => xw => {
          const vw = gv(xw);
          if (Yv(vw, Kw, ow, !0)) return;
          let Ow = null,
            Ww = ww;
          if ("pointerType" in xw) {
            switch (xw.pointerType) {
              case "mouse":
                Ow = rv.Mouse;
                break;
              case "touch":
                Ow = rv.Touch;
                break;
              case "pen":
                Ow = rv.Pen
            }
            Ow === rv.Touch ? uv[ww] === uv.MouseDown ? Ww = "TouchStart" : uv[ww] === uv.MouseUp && (Ww = "TouchEnd") : rv.Pen
          } else nv(xw) && (Ow = rv.Touch);
          null !== Ow ? (Sw = Ow, (Ww.startsWith("Touch") && Ow === rv.Touch || Ww.startsWith("Mouse") && Ow === rv.Mouse) && (Ow = null)) : uv[ww] === uv.Click && (Ow = Sw, Sw = null);
          const Cw = nv(xw) ? xw.changedTouches[0] : xw;
          if (!Cw) return;
          const Hw = sw.getId(vw),
            {
              clientX: bw,
              clientY: mw
            } = Cw;
          Bv(dw)({
            type: uv[Ww],
            id: Hw,
            x: bw,
            y: mw,
            ...null !== Ow && {
              pointerType: Ow
            }
          })
        })(ww);
        if (window.PointerEvent) switch (uv[ww]) {
          case uv.MouseDown:
          case uv.MouseUp:
            vw = vw.replace("mouse", "pointer");
            break;
          case uv.TouchStart:
          case uv.TouchEnd:
            return
        }
        Ww.push(vv(vw, Ow, xw))
      })), Bv((() => {
        Ww.forEach((ww => ww()))
      }))
    }

    function xO(ww) {
      let {
        scrollCb: dw,
        doc: xw,
        mirror: sw,
        blockClass: Kw,
        blockSelector: ow,
        sampling: vw
      } = ww;
      const Ow = Bv(Sv(Bv((ww => {
        const vw = gv(ww);
        if (!vw || Yv(vw, Kw, ow, !0)) return;
        const Ow = sw.getId(vw);
        if (vw === xw && xw.defaultView) {
          const ww = Hv(xw.defaultView);
          dw({
            id: Ow,
            x: ww.left,
            y: ww.top
          })
        } else dw({
          id: Ow,
          x: vw.scrollLeft,
          y: vw.scrollTop
        })
      })), vw.scroll || 100));
      return vv("scroll", Ow, xw)
    }
    const sO = ["INPUT", "TEXTAREA", "SELECT"],
      KO = new WeakMap;

    function oO(ww) {
      return function ww(dw, xw) {
        if (SO("CSSGroupingRule") && dw.parentRule instanceof CSSGroupingRule || SO("CSSMediaRule") && dw.parentRule instanceof CSSMediaRule || SO("CSSSupportsRule") && dw.parentRule instanceof CSSSupportsRule || SO("CSSConditionRule") && dw.parentRule instanceof CSSConditionRule) {
          const sw = Array.from(dw.parentRule.cssRules).indexOf(dw);
          return xw.unshift(sw), ww(dw.parentRule, xw)
        }
        if (dw.parentStyleSheet) {
          const ww = Array.from(dw.parentStyleSheet.cssRules).indexOf(dw);
          xw.unshift(ww)
        }
        return xw
      }(ww, [])
    }

    function vO(ww, dw, xw) {
      let sw, Kw;
      return ww ? (ww.ownerNode ? sw = dw.getId(ww.ownerNode) : Kw = xw.getId(ww), {
        styleId: Kw,
        id: sw
      }) : {}
    }

    function OO(ww, dw) {
      let {
        mirror: xw,
        stylesheetManager: sw
      } = ww;
      var Kw, ow, vw;
      let Ow = null;
      Ow = "#document" === dw.nodeName ? xw.getId(dw) : xw.getId(ov.host(dw));
      const Ww = "#document" === dw.nodeName ? null == (Kw = dw.defaultView) ? void 0 : Kw.Document : null == (vw = null == (ow = dw.ownerDocument) ? void 0 : ow.defaultView) ? void 0 : vw.ShadowRoot,
        Sw = (null == Ww ? void 0 : Ww.prototype) ? Object.getOwnPropertyDescriptor(null == Ww ? void 0 : Ww.prototype, "adoptedStyleSheets") : void 0;
      return null !== Ow && -1 !== Ow && Ww && Sw ? (Object.defineProperty(dw, "adoptedStyleSheets", {
        configurable: Sw.configurable,
        enumerable: Sw.enumerable,
        get() {
          var ww;
          return null == (ww = Sw.get) ? void 0 : ww.call(this)
        },
        set(ww) {
          var dw;
          const xw = null == (dw = Sw.set) ? void 0 : dw.call(this, ww);
          if (null !== Ow && -1 !== Ow) try {
            sw.adoptStyleSheets(ww, Ow)
          } catch (Kw) {}
          return xw
        }
      }), Bv((() => {
        Object.defineProperty(dw, "adoptedStyleSheets", {
          configurable: Sw.configurable,
          enumerable: Sw.enumerable,
          get: Sw.get,
          set: Sw.set
        })
      }))) : () => {}
    }

    function WO(ww) {
      let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const xw = ww.doc.defaultView;
      if (!xw) return () => {};
      let sw;
      ! function(ww, dw) {
        const {
          mutationCb: xw,
          mousemoveCb: sw,
          mouseInteractionCb: Kw,
          scrollCb: ow,
          viewportResizeCb: vw,
          inputCb: Ow,
          mediaInteractionCb: Ww,
          styleSheetRuleCb: Sw,
          styleDeclarationCb: Cw,
          canvasMutationCb: Hw,
          fontCb: bw,
          selectionCb: mw,
          customElementCb: Dw
        } = ww;
        ww.mutationCb = function() {
          dw.mutation && dw.mutation(...arguments), xw(...arguments)
        }, ww.mousemoveCb = function() {
          dw.mousemove && dw.mousemove(...arguments), sw(...arguments)
        }, ww.mouseInteractionCb = function() {
          dw.mouseInteraction && dw.mouseInteraction(...arguments), Kw(...arguments)
        }, ww.scrollCb = function() {
          dw.scroll && dw.scroll(...arguments), ow(...arguments)
        }, ww.viewportResizeCb = function() {
          dw.viewportResize && dw.viewportResize(...arguments), vw(...arguments)
        }, ww.inputCb = function() {
          dw.input && dw.input(...arguments), Ow(...arguments)
        }, ww.mediaInteractionCb = function() {
          dw.mediaInteaction && dw.mediaInteaction(...arguments), Ww(...arguments)
        }, ww.styleSheetRuleCb = function() {
          dw.styleSheetRule && dw.styleSheetRule(...arguments), Sw(...arguments)
        }, ww.styleDeclarationCb = function() {
          dw.styleDeclaration && dw.styleDeclaration(...arguments), Cw(...arguments)
        }, ww.canvasMutationCb = function() {
          dw.canvasMutation && dw.canvasMutation(...arguments), Hw(...arguments)
        }, ww.fontCb = function() {
          dw.font && dw.font(...arguments), bw(...arguments)
        }, ww.selectionCb = function() {
          dw.selection && dw.selection(...arguments), mw(...arguments)
        }, ww.customElementCb = function() {
          dw.customElement && dw.customElement(...arguments), Dw(...arguments)
        }
      }(ww, dw);
      let Kw = () => {};
      ww.recordDOM && ([sw, Kw] = wO(ww, ww.doc));
      const ow = function(ww) {
          let {
            mousemoveCb: dw,
            sampling: xw,
            doc: sw,
            mirror: Kw
          } = ww;
          if (!1 === xw.mousemove) return () => {};
          const ow = "number" === typeof xw.mousemove ? xw.mousemove : 50,
            vw = "number" === typeof xw.mousemoveCallback ? xw.mousemoveCallback : 500;
          let Ow, Ww = [];
          const Sw = Sv(Bv((ww => {
              const xw = Date.now() - Ow;
              dw(Ww.map((ww => (ww.timeOffset -= xw, ww))), ww), Ww = [], Ow = null
            })), vw),
            Cw = Bv(Sv(Bv((ww => {
              const dw = gv(ww),
                {
                  clientX: xw,
                  clientY: sw
                } = nv(ww) ? ww.changedTouches[0] : ww;
              Ow || (Ow = sv()), Ww.push({
                x: xw,
                y: sw,
                id: Kw.getId(dw),
                timeOffset: sv() - Ow
              }), Sw("undefined" !== typeof DragEvent && ww instanceof DragEvent ? qv.Drag : ww instanceof MouseEvent ? qv.MouseMove : qv.TouchMove)
            })), ow, {
              trailing: !1
            })),
            Hw = [vv("mousemove", Cw, sw), vv("touchmove", Cw, sw), vv("drag", Cw, sw)];
          return Bv((() => {
            Hw.forEach((ww => ww()))
          }))
        }(ww),
        vw = dO(ww),
        Ow = xO(ww),
        Ww = function(ww, dw) {
          let {
            viewportResizeCb: xw
          } = ww, {
            win: sw
          } = dw, Kw = -1, ow = -1;
          return vv("resize", Bv(Sv(Bv((() => {
            const ww = bv(),
              dw = mv();
            Kw === ww && ow === dw || (xw({
              width: Number(dw),
              height: Number(ww)
            }), Kw = ww, ow = dw)
          })), 200)), sw)
        }(ww, {
          win: xw
        }),
        Sw = function(ww) {
          let {
            inputCb: dw,
            doc: xw,
            mirror: sw,
            blockClass: Kw,
            blockSelector: ow,
            ignoreClass: vw,
            ignoreSelector: Ow,
            maskInputOptions: Ww,
            maskInputFn: Sw,
            sampling: Cw,
            userTriggeredOnInput: Hw
          } = ww;

          function bw(ww) {
            let dw = gv(ww);
            const sw = ww.isTrusted,
              Cw = dw && dw.tagName;
            if (dw && "OPTION" === Cw && (dw = ov.parentElement(dw)), !dw || !Cw || sO.indexOf(Cw) < 0 || Yv(dw, Kw, ow, !0)) return;
            if (dw.classList.contains(vw) || Ow && dw.matches(Ow)) return;
            let bw = dw.value,
              Dw = !1;
            const Yw = iw(dw) || "";
            "radio" === Yw || "checkbox" === Yw ? Dw = dw.checked : (Ww[Cw.toLowerCase()] || Ww[Yw]) && (bw = pw({
              element: dw,
              maskInputOptions: Ww,
              tagName: Cw,
              type: Yw,
              value: bw,
              maskInputFn: Sw
            })), mw(dw, Hw ? {
              text: bw,
              isChecked: Dw,
              userTriggered: sw
            } : {
              text: bw,
              isChecked: Dw
            });
            const tw = dw.name;
            "radio" === Yw && tw && Dw && xw.querySelectorAll(`input[type="radio"][name="${tw}"]`).forEach((ww => {
              if (ww !== dw) {
                const dw = ww.value;
                mw(ww, Hw ? {
                  text: dw,
                  isChecked: !Dw,
                  userTriggered: !1
                } : {
                  text: dw,
                  isChecked: !Dw
                })
              }
            }))
          }

          function mw(ww, xw) {
            const Kw = KO.get(ww);
            if (!Kw || Kw.text !== xw.text || Kw.isChecked !== xw.isChecked) {
              KO.set(ww, xw);
              const Kw = sw.getId(ww);
              Bv(dw)({
                ...xw,
                id: Kw
              })
            }
          }
          const Dw = ("last" === Cw.input ? ["change"] : ["input", "change"]).map((ww => vv(ww, Bv(bw), xw))),
            Yw = xw.defaultView;
          if (!Yw) return () => {
            Dw.forEach((ww => ww()))
          };
          const tw = Yw.Object.getOwnPropertyDescriptor(Yw.HTMLInputElement.prototype, "value"),
            Mw = [
              [Yw.HTMLInputElement.prototype, "value"],
              [Yw.HTMLInputElement.prototype, "checked"],
              [Yw.HTMLSelectElement.prototype, "value"],
              [Yw.HTMLTextAreaElement.prototype, "value"],
              [Yw.HTMLSelectElement.prototype, "selectedIndex"],
              [Yw.HTMLOptionElement.prototype, "selected"]
            ];
          return tw && tw.set && Dw.push(...Mw.map((ww => Cv(ww[0], ww[1], {
            set() {
              Bv(bw)({
                target: this,
                isTrusted: !1
              })
            }
          }, !1, Yw)))), Bv((() => {
            Dw.forEach((ww => ww()))
          }))
        }(ww),
        Cw = function(ww) {
          let {
            mediaInteractionCb: dw,
            blockClass: xw,
            blockSelector: sw,
            mirror: Kw,
            sampling: ow,
            doc: vw
          } = ww;
          const Ow = Bv((ww => Sv(Bv((ow => {
              const vw = gv(ow);
              if (!vw || Yv(vw, xw, sw, !0)) return;
              const {
                currentTime: Ow,
                volume: Ww,
                muted: Sw,
                playbackRate: Cw,
                loop: Hw
              } = vw;
              dw({
                type: ww,
                id: Kw.getId(vw),
                currentTime: Ow,
                volume: Ww,
                muted: Sw,
                playbackRate: Cw,
                loop: Hw
              })
            })), ow.media || 500))),
            Ww = [vv("play", Ow(kv.Play), vw), vv("pause", Ow(kv.Pause), vw), vv("seeked", Ow(kv.Seeked), vw), vv("volumechange", Ow(kv.VolumeChange), vw), vv("ratechange", Ow(kv.RateChange), vw)];
          return Bv((() => {
            Ww.forEach((ww => ww()))
          }))
        }(ww);
      let Hw = () => {},
        bw = () => {},
        mw = () => {},
        Dw = () => {};
      ww.recordDOM && (Hw = function(ww, dw) {
        let {
          styleSheetRuleCb: xw,
          mirror: sw,
          stylesheetManager: Kw
        } = ww, {
          win: ow
        } = dw;
        if (!ow.CSSStyleSheet || !ow.CSSStyleSheet.prototype) return () => {};
        const vw = ow.CSSStyleSheet.prototype.insertRule;
        ow.CSSStyleSheet.prototype.insertRule = new Proxy(vw, {
          apply: Bv(((ww, dw, ow) => {
            const [vw, Ow] = ow, {
              id: Ww,
              styleId: Sw
            } = vO(dw, sw, Kw.styleMirror);
            return (Ww && -1 !== Ww || Sw && -1 !== Sw) && xw({
              id: Ww,
              styleId: Sw,
              adds: [{
                rule: vw,
                index: Ow
              }]
            }), ww.apply(dw, ow)
          }))
        }), ow.CSSStyleSheet.prototype.addRule = function(ww, dw) {
          let xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.cssRules.length;
          const sw = `${ww} { ${dw} }`;
          return ow.CSSStyleSheet.prototype.insertRule.apply(this, [sw, xw])
        };
        const Ow = ow.CSSStyleSheet.prototype.deleteRule;
        let Ww, Sw;
        ow.CSSStyleSheet.prototype.deleteRule = new Proxy(Ow, {
          apply: Bv(((ww, dw, ow) => {
            const [vw] = ow, {
              id: Ow,
              styleId: Ww
            } = vO(dw, sw, Kw.styleMirror);
            return (Ow && -1 !== Ow || Ww && -1 !== Ww) && xw({
              id: Ow,
              styleId: Ww,
              removes: [{
                index: vw
              }]
            }), ww.apply(dw, ow)
          }))
        }), ow.CSSStyleSheet.prototype.removeRule = function(ww) {
          return ow.CSSStyleSheet.prototype.deleteRule.apply(this, [ww])
        }, ow.CSSStyleSheet.prototype.replace && (Ww = ow.CSSStyleSheet.prototype.replace, ow.CSSStyleSheet.prototype.replace = new Proxy(Ww, {
          apply: Bv(((ww, dw, ow) => {
            const [vw] = ow, {
              id: Ow,
              styleId: Ww
            } = vO(dw, sw, Kw.styleMirror);
            return (Ow && -1 !== Ow || Ww && -1 !== Ww) && xw({
              id: Ow,
              styleId: Ww,
              replace: vw
            }), ww.apply(dw, ow)
          }))
        })), ow.CSSStyleSheet.prototype.replaceSync && (Sw = ow.CSSStyleSheet.prototype.replaceSync, ow.CSSStyleSheet.prototype.replaceSync = new Proxy(Sw, {
          apply: Bv(((ww, dw, ow) => {
            const [vw] = ow, {
              id: Ow,
              styleId: Ww
            } = vO(dw, sw, Kw.styleMirror);
            return (Ow && -1 !== Ow || Ww && -1 !== Ww) && xw({
              id: Ow,
              styleId: Ww,
              replaceSync: vw
            }), ww.apply(dw, ow)
          }))
        }));
        const Cw = {};
        CO("CSSGroupingRule") ? Cw.CSSGroupingRule = ow.CSSGroupingRule : (CO("CSSMediaRule") && (Cw.CSSMediaRule = ow.CSSMediaRule), CO("CSSConditionRule") && (Cw.CSSConditionRule = ow.CSSConditionRule), CO("CSSSupportsRule") && (Cw.CSSSupportsRule = ow.CSSSupportsRule));
        const Hw = {};
        return Object.entries(Cw).forEach((ww => {
          let [dw, ow] = ww;
          Hw[dw] = {
            insertRule: ow.prototype.insertRule,
            deleteRule: ow.prototype.deleteRule
          }, ow.prototype.insertRule = new Proxy(Hw[dw].insertRule, {
            apply: Bv(((ww, dw, ow) => {
              const [vw, Ow] = ow, {
                id: Ww,
                styleId: Sw
              } = vO(dw.parentStyleSheet, sw, Kw.styleMirror);
              return (Ww && -1 !== Ww || Sw && -1 !== Sw) && xw({
                id: Ww,
                styleId: Sw,
                adds: [{
                  rule: vw,
                  index: [...oO(dw), Ow || 0]
                }]
              }), ww.apply(dw, ow)
            }))
          }), ow.prototype.deleteRule = new Proxy(Hw[dw].deleteRule, {
            apply: Bv(((ww, dw, ow) => {
              const [vw] = ow, {
                id: Ow,
                styleId: Ww
              } = vO(dw.parentStyleSheet, sw, Kw.styleMirror);
              return (Ow && -1 !== Ow || Ww && -1 !== Ww) && xw({
                id: Ow,
                styleId: Ww,
                removes: [{
                  index: [...oO(dw), vw]
                }]
              }), ww.apply(dw, ow)
            }))
          })
        })), Bv((() => {
          ow.CSSStyleSheet.prototype.insertRule = vw, ow.CSSStyleSheet.prototype.deleteRule = Ow, Ww && (ow.CSSStyleSheet.prototype.replace = Ww), Sw && (ow.CSSStyleSheet.prototype.replaceSync = Sw), Object.entries(Cw).forEach((ww => {
            let [dw, xw] = ww;
            xw.prototype.insertRule = Hw[dw].insertRule, xw.prototype.deleteRule = Hw[dw].deleteRule
          }))
        }))
      }(ww, {
        win: xw
      }), bw = OO(ww, ww.doc), mw = function(ww, dw) {
        let {
          styleDeclarationCb: xw,
          mirror: sw,
          ignoreCSSAttributes: Kw,
          stylesheetManager: ow
        } = ww, {
          win: vw
        } = dw;
        const Ow = vw.CSSStyleDeclaration.prototype.setProperty;
        vw.CSSStyleDeclaration.prototype.setProperty = new Proxy(Ow, {
          apply: Bv(((ww, dw, vw) => {
            var Ww;
            const [Sw, Cw, Hw] = vw;
            if (Kw.has(Sw)) return Ow.apply(dw, [Sw, Cw, Hw]);
            const {
              id: bw,
              styleId: mw
            } = vO(null == (Ww = dw.parentRule) ? void 0 : Ww.parentStyleSheet, sw, ow.styleMirror);
            return (bw && -1 !== bw || mw && -1 !== mw) && xw({
              id: bw,
              styleId: mw,
              set: {
                property: Sw,
                value: Cw,
                priority: Hw
              },
              index: oO(dw.parentRule)
            }), ww.apply(dw, vw)
          }))
        });
        const Ww = vw.CSSStyleDeclaration.prototype.removeProperty;
        return vw.CSSStyleDeclaration.prototype.removeProperty = new Proxy(Ww, {
          apply: Bv(((ww, dw, vw) => {
            var Ow;
            const [Sw] = vw;
            if (Kw.has(Sw)) return Ww.apply(dw, [Sw]);
            const {
              id: Cw,
              styleId: Hw
            } = vO(null == (Ow = dw.parentRule) ? void 0 : Ow.parentStyleSheet, sw, ow.styleMirror);
            return (Cw && -1 !== Cw || Hw && -1 !== Hw) && xw({
              id: Cw,
              styleId: Hw,
              remove: {
                property: Sw
              },
              index: oO(dw.parentRule)
            }), ww.apply(dw, vw)
          }))
        }), Bv((() => {
          vw.CSSStyleDeclaration.prototype.setProperty = Ow, vw.CSSStyleDeclaration.prototype.removeProperty = Ww
        }))
      }(ww, {
        win: xw
      }), ww.collectFonts && (Dw = function(ww) {
        let {
          fontCb: dw,
          doc: xw
        } = ww;
        const sw = xw.defaultView;
        if (!sw) return () => {};
        const Kw = [],
          ow = new WeakMap,
          vw = sw.FontFace;
        sw.FontFace = function(ww, dw, xw) {
          const sw = new vw(ww, dw, xw);
          return ow.set(sw, {
            family: ww,
            buffer: "string" !== typeof dw,
            descriptors: xw,
            fontSource: "string" === typeof dw ? dw : JSON.stringify(Array.from(new Uint8Array(dw)))
          }), sw
        };
        const Ow = Kv(xw.fonts, "add", (function(ww) {
          return function(xw) {
            return setTimeout(Bv((() => {
              const ww = ow.get(xw);
              ww && (dw(ww), ow.delete(xw))
            })), 0), ww.apply(this, [xw])
          }
        }));
        return Kw.push((() => {
          sw.FontFace = vw
        })), Kw.push(Ow), Bv((() => {
          Kw.forEach((ww => ww()))
        }))
      }(ww)));
      const Yw = function(ww) {
          const {
            doc: dw,
            mirror: xw,
            blockClass: sw,
            blockSelector: Kw,
            selectionCb: ow
          } = ww;
          let vw = !0;
          const Ow = Bv((() => {
            const ww = dw.getSelection();
            if (!ww || vw && (null == ww ? void 0 : ww.isCollapsed)) return;
            vw = ww.isCollapsed || !1;
            const Ow = [],
              Ww = ww.rangeCount || 0;
            for (let dw = 0; dw < Ww; dw++) {
              const ow = ww.getRangeAt(dw),
                {
                  startContainer: vw,
                  startOffset: Ww,
                  endContainer: Sw,
                  endOffset: Cw
                } = ow;
              Yv(vw, sw, Kw, !0) || Yv(Sw, sw, Kw, !0) || Ow.push({
                start: xw.getId(vw),
                startOffset: Ww,
                end: xw.getId(Sw),
                endOffset: Cw
              })
            }
            ow({
              Fb: Ow
            })
          }));
          return Ow(), vv("selectionchange", Ow)
        }(ww),
        tw = function(ww) {
          let {
            doc: dw,
            customElementCb: xw
          } = ww;
          const sw = dw.defaultView;
          return sw && sw.customElements ? Kv(sw.customElements, "define", (function(ww) {
            return function(dw, sw, Kw) {
              try {
                xw({
                  define: {
                    name: dw
                  }
                })
              } catch (ow) {
                console.warn(`Custom element callback failed for ${dw}`)
              }
              return ww.apply(this, [dw, sw, Kw])
            }
          })) : () => {}
        }(ww),
        Mw = [];
      for (const nw of ww.plugins) Mw.push(nw.observer(nw.callback, xw, nw.options));
      return Bv((() => {
        Lv.forEach((ww => ww.reset())), null == sw || sw.disconnect(), Kw(), ow(), vw(), Ow(), Ww(), Sw(), Cw(), Hw(), bw(), mw(), Dw(), Yw(), tw(), Mw.forEach((ww => ww()))
      }))
    }

    function SO(ww) {
      return "undefined" !== typeof window[ww]
    }

    function CO(ww) {
      return Boolean("undefined" !== typeof window[ww] && window[ww].prototype && "insertRule" in window[ww].prototype && "deleteRule" in window[ww].prototype)
    }
    class HO {
      constructor(ww) {
        ow(this, "iframeIdToRemoteIdMap", new WeakMap), ow(this, "iframeRemoteIdToIdMap", new WeakMap), this.generateIdFn = ww
      }
      getId(ww, dw, xw, sw) {
        const Kw = xw || this.getIdToRemoteIdMap(ww),
          ow = sw || this.getRemoteIdToIdMap(ww);
        let vw = Kw.get(dw);
        return vw || (vw = this.generateIdFn(), Kw.set(dw, vw), ow.set(vw, dw)), vw
      }
      getIds(ww, dw) {
        const xw = this.getIdToRemoteIdMap(ww),
          sw = this.getRemoteIdToIdMap(ww);
        return dw.map((dw => this.getId(ww, dw, xw, sw)))
      }
      getRemoteId(ww, dw, xw) {
        const sw = xw || this.getRemoteIdToIdMap(ww);
        if ("number" !== typeof dw) return dw;
        const Kw = sw.get(dw);
        return Kw || -1
      }
      getRemoteIds(ww, dw) {
        const xw = this.getRemoteIdToIdMap(ww);
        return dw.map((dw => this.getRemoteId(ww, dw, xw)))
      }
      reset(ww) {
        if (!ww) return this.iframeIdToRemoteIdMap = new WeakMap, void(this.iframeRemoteIdToIdMap = new WeakMap);
        this.iframeIdToRemoteIdMap.delete(ww), this.iframeRemoteIdToIdMap.delete(ww)
      }
      getIdToRemoteIdMap(ww) {
        let dw = this.iframeIdToRemoteIdMap.get(ww);
        return dw || (dw = new Map, this.iframeIdToRemoteIdMap.set(ww, dw)), dw
      }
      getRemoteIdToIdMap(ww) {
        let dw = this.iframeRemoteIdToIdMap.get(ww);
        return dw || (dw = new Map, this.iframeRemoteIdToIdMap.set(ww, dw)), dw
      }
    }
    class bO {
      constructor(ww) {
        ow(this, "iframes", new WeakMap), ow(this, "crossOriginIframeMap", new WeakMap), ow(this, "crossOriginIframeMirror", new HO(Gw)), ow(this, "crossOriginIframeStyleMirror"), ow(this, "crossOriginIframeRootIdMap", new WeakMap), ow(this, "mirror"), ow(this, "mutationCb"), ow(this, "wrappedEmit"), ow(this, "loadListener"), ow(this, "stylesheetManager"), ow(this, "recordCrossOriginIframes"), this.mutationCb = ww.mutationCb, this.wrappedEmit = ww.wrappedEmit, this.stylesheetManager = ww.stylesheetManager, this.recordCrossOriginIframes = ww.recordCrossOriginIframes, this.crossOriginIframeStyleMirror = new HO(this.stylesheetManager.styleMirror.generateId.bind(this.stylesheetManager.styleMirror)), this.mirror = ww.mirror, this.recordCrossOriginIframes && window.addEventListener("message", this.handleMessage.bind(this))
      }
      addIframe(ww) {
        this.iframes.set(ww, !0), ww.contentWindow && this.crossOriginIframeMap.set(ww.contentWindow, ww)
      }
      addLoadListener(ww) {
        this.loadListener = ww
      }
      attachIframe(ww, dw) {
        var xw, sw;
        this.mutationCb({
          adds: [{
            parentId: this.mirror.getId(ww),
            nextId: null,
            node: dw
          }],
          removes: [],
          texts: [],
          attributes: [],
          isAttachIframe: !0
        }), this.recordCrossOriginIframes && (null == (xw = ww.contentWindow) || xw.addEventListener("message", this.handleMessage.bind(this))), null == (sw = this.loadListener) || sw.call(this, ww), ww.contentDocument && ww.contentDocument.adoptedStyleSheets && ww.contentDocument.adoptedStyleSheets.length > 0 && this.stylesheetManager.adoptStyleSheets(ww.contentDocument.adoptedStyleSheets, this.mirror.getId(ww.contentDocument))
      }
      handleMessage(ww) {
        const dw = ww;
        if ("rrweb" !== dw.data.type || dw.origin !== dw.data.origin) return;
        if (!ww.source) return;
        const xw = this.crossOriginIframeMap.get(ww.source);
        if (!xw) return;
        const sw = this.transformCrossOriginEvent(xw, dw.data.event);
        sw && this.wrappedEmit(sw, dw.data.isCheckout)
      }
      transformCrossOriginEvent(ww, dw) {
        var xw;
        switch (dw.type) {
          case hv.FullSnapshot: {
            this.crossOriginIframeMirror.reset(ww), this.crossOriginIframeStyleMirror.reset(ww), this.replaceIdOnNode(dw.data.node, ww);
            const xw = dw.data.node.id;
            return this.crossOriginIframeRootIdMap.set(ww, xw), this.patchRootIdOnNode(dw.data.node, xw), {
              timestamp: dw.timestamp,
              type: hv.IncrementalSnapshot,
              data: {
                source: qv.Mutation,
                adds: [{
                  parentId: this.mirror.getId(ww),
                  nextId: null,
                  node: dw.data.node
                }],
                removes: [],
                texts: [],
                attributes: [],
                isAttachIframe: !0
              }
            }
          }
          case hv.Meta:
          case hv.Load:
          case hv.DomContentLoaded:
            return !1;
          case hv.Plugin:
            return dw;
          case hv.Custom:
            return this.replaceIds(dw.data.payload, ww, ["id", "parentId", "previousId", "nextId"]), dw;
          case hv.IncrementalSnapshot:
            switch (dw.data.source) {
              case qv.Mutation:
                return dw.data.adds.forEach((dw => {
                  this.replaceIds(dw, ww, ["parentId", "nextId", "previousId"]), this.replaceIdOnNode(dw.node, ww);
                  const xw = this.crossOriginIframeRootIdMap.get(ww);
                  xw && this.patchRootIdOnNode(dw.node, xw)
                })), dw.data.removes.forEach((dw => {
                  this.replaceIds(dw, ww, ["parentId", "id"])
                })), dw.data.attributes.forEach((dw => {
                  this.replaceIds(dw, ww, ["id"])
                })), dw.data.texts.forEach((dw => {
                  this.replaceIds(dw, ww, ["id"])
                })), dw;
              case qv.Drag:
              case qv.TouchMove:
              case qv.MouseMove:
                return dw.data.positions.forEach((dw => {
                  this.replaceIds(dw, ww, ["id"])
                })), dw;
              case qv.ViewportResize:
                return !1;
              case qv.MediaInteraction:
              case qv.MouseInteraction:
              case qv.Scroll:
              case qv.CanvasMutation:
              case qv.Input:
                return this.replaceIds(dw.data, ww, ["id"]), dw;
              case qv.StyleSheetRule:
              case qv.StyleDeclaration:
                return this.replaceIds(dw.data, ww, ["id"]), this.replaceStyleIds(dw.data, ww, ["styleId"]), dw;
              case qv.Font:
                return dw;
              case qv.Selection:
                return dw.data.Fb.forEach((dw => {
                  this.replaceIds(dw, ww, ["start", "end"])
                })), dw;
              case qv.AdoptedStyleSheet:
                return this.replaceIds(dw.data, ww, ["id"]), this.replaceStyleIds(dw.data, ww, ["styleIds"]), null == (xw = dw.data.styles) || xw.forEach((dw => {
                  this.replaceStyleIds(dw, ww, ["styleId"])
                })), dw
            }
        }
        return !1
      }
      replace(ww, dw, xw, sw) {
        for (const Kw of sw)(Array.isArray(dw[Kw]) || "number" === typeof dw[Kw]) && (Array.isArray(dw[Kw]) ? dw[Kw] = ww.getIds(xw, dw[Kw]) : dw[Kw] = ww.getId(xw, dw[Kw]));
        return dw
      }
      replaceIds(ww, dw, xw) {
        return this.replace(this.crossOriginIframeMirror, ww, dw, xw)
      }
      replaceStyleIds(ww, dw, xw) {
        return this.replace(this.crossOriginIframeStyleMirror, ww, dw, xw)
      }
      replaceIdOnNode(ww, dw) {
        this.replaceIds(ww, dw, ["id", "rootId"]), "childNodes" in ww && ww.childNodes.forEach((ww => {
          this.replaceIdOnNode(ww, dw)
        }))
      }
      patchRootIdOnNode(ww, dw) {
        ww.type === Rv.Document || ww.rootId || (ww.rootId = dw), "childNodes" in ww && ww.childNodes.forEach((ww => {
          this.patchRootIdOnNode(ww, dw)
        }))
      }
    }
    class mO {
      constructor(ww) {
        ow(this, "shadowDoms", new WeakSet), ow(this, "mutationCb"), ow(this, "scrollCb"), ow(this, "bypassOptions"), ow(this, "mirror"), ow(this, "restoreHandlers", []), this.mutationCb = ww.mutationCb, this.scrollCb = ww.scrollCb, this.bypassOptions = ww.bypassOptions, this.mirror = ww.mirror, this.init()
      }
      init() {
        this.reset(), this.patchAttachShadow(Element, document)
      }
      addShadowRoot(ww, dw) {
        if (!Pw(ww)) return;
        if (this.shadowDoms.has(ww)) return;
        this.shadowDoms.add(ww);
        const [xw] = wO({
          ...this.bypassOptions,
          doc: dw,
          mutationCb: this.mutationCb,
          mirror: this.mirror,
          shadowDomManager: this
        }, ww);
        this.restoreHandlers.push((() => xw.disconnect())), this.restoreHandlers.push(xO({
          ...this.bypassOptions,
          scrollCb: this.scrollCb,
          doc: ww,
          mirror: this.mirror
        })), setTimeout((() => {
          ww.adoptedStyleSheets && ww.adoptedStyleSheets.length > 0 && this.bypassOptions.stylesheetManager.adoptStyleSheets(ww.adoptedStyleSheets, this.mirror.getId(ov.host(ww))), this.restoreHandlers.push(OO({
            mirror: this.mirror,
            stylesheetManager: this.bypassOptions.stylesheetManager
          }, ww))
        }), 0)
      }
      observeAttachShadow(ww) {
        ww.contentWindow && ww.contentDocument && this.patchAttachShadow(ww.contentWindow.Element, ww.contentDocument)
      }
      patchAttachShadow(ww, dw) {
        const xw = this;
        this.restoreHandlers.push(Kv(ww.prototype, "attachShadow", (function(ww) {
          return function(sw) {
            const Kw = ww.call(this, sw),
              ow = ov.shadowRoot(this);
            return ow && jv(this) && xw.addShadowRoot(ow, dw), Kw
          }
        })))
      }
      reset() {
        this.restoreHandlers.forEach((ww => {
          try {
            ww()
          } catch (dw) {}
        })), this.restoreHandlers = [], this.shadowDoms = new WeakSet
      }
    }
    for (var DO = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", YO = "undefined" === typeof Uint8Array ? [] : new Uint8Array(256), tO = 0; tO < 64; tO++) YO[DO.charCodeAt(tO)] = tO;
    const cO = new Map;
    const MO = (ww, dw, xw) => {
      if (!ww || !IO(ww, dw) && "object" !== typeof ww) return;
      const sw = function(ww, dw) {
        let xw = cO.get(ww);
        return xw || (xw = new Map, cO.set(ww, xw)), xw.has(dw) || xw.set(dw, []), xw.get(dw)
      }(xw, ww.constructor.name);
      let Kw = sw.indexOf(ww);
      return -1 === Kw && (Kw = sw.length, sw.push(ww)), Kw
    };

    function nO(ww, dw, xw) {
      if (ww instanceof Array) return ww.map((ww => nO(ww, dw, xw)));
      if (null === ww) return ww;
      if (ww instanceof Float32Array || ww instanceof Float64Array || ww instanceof Int32Array || ww instanceof Uint32Array || ww instanceof Uint8Array || ww instanceof Uint16Array || ww instanceof Int16Array || ww instanceof Int8Array || ww instanceof Uint8ClampedArray) {
        return {
          rr_type: ww.constructor.name,
          args: [Object.values(ww)]
        }
      }
      if (ww instanceof ArrayBuffer) {
        return {
          rr_type: ww.constructor.name,
          base64: function(ww) {
            var dw, xw = new Uint8Array(ww),
              sw = xw.length,
              Kw = "";
            for (dw = 0; dw < sw; dw += 3) Kw += DO[xw[dw] >> 2], Kw += DO[(3 & xw[dw]) << 4 | xw[dw + 1] >> 4], Kw += DO[(15 & xw[dw + 1]) << 2 | xw[dw + 2] >> 6], Kw += DO[63 & xw[dw + 2]];
            return sw % 3 === 2 ? Kw = Kw.substring(0, Kw.length - 1) + "=" : sw % 3 === 1 && (Kw = Kw.substring(0, Kw.length - 2) + "=="), Kw
          }(ww)
        }
      }
      if (ww instanceof DataView) {
        return {
          rr_type: ww.constructor.name,
          args: [nO(ww.buffer, dw, xw), ww.byteOffset, ww.byteLength]
        }
      }
      if (ww instanceof HTMLImageElement) {
        const dw = ww.constructor.name,
          {
            src: xw
          } = ww;
        return {
          rr_type: dw,
          src: xw
        }
      }
      if (ww instanceof HTMLCanvasElement) {
        return {
          rr_type: "HTMLImageElement",
          src: ww.toDataURL()
        }
      }
      if (ww instanceof ImageData) {
        return {
          rr_type: ww.constructor.name,
          args: [nO(ww.data, dw, xw), ww.width, ww.height]
        }
      }
      if (IO(ww, dw) || "object" === typeof ww) {
        return {
          rr_type: ww.constructor.name,
          index: MO(ww, dw, xw)
        }
      }
      return ww
    }
    const VO = (ww, dw, xw) => ww.map((ww => nO(ww, dw, xw))),
      IO = (ww, dw) => {
        const xw = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject", "WebGLVertexArrayObjectOES"].filter((ww => "function" === typeof dw[ww]));
        return Boolean(xw.find((xw => ww instanceof dw[xw])))
      };

    function NO(ww, dw, xw, sw) {
      const Kw = [];
      try {
        const ow = Kv(ww.HTMLCanvasElement.prototype, "getContext", (function(ww) {
          return function(Kw) {
            for (var ow = arguments.length, vw = new Array(ow > 1 ? ow - 1 : 0), Ow = 1; Ow < ow; Ow++) vw[Ow - 1] = arguments[Ow];
            if (!Yv(this, dw, xw, !0)) {
              const ww = function(ww) {
                return "experimental-webgl" === ww ? "webgl" : ww
              }(Kw);
              if ("__context" in this || (this.__context = ww), sw && ["webgl", "webgl2"].includes(ww))
                if (vw[0] && "object" === typeof vw[0]) {
                  const ww = vw[0];
                  ww.preserveDrawingBuffer || (ww.preserveDrawingBuffer = !0)
                } else vw.splice(0, 1, {
                  preserveDrawingBuffer: !0
                })
            }
            return ww.apply(this, [Kw, ...vw])
          }
        }));
        Kw.push(ow)
      } catch {
        console.error("failed to patch HTMLCanvasElement.prototype.getContext")
      }
      return () => {
        Kw.forEach((ww => ww()))
      }
    }

    function PO(ww, dw, xw, sw, Kw, ow) {
      const vw = [],
        Ow = Object.getOwnPropertyNames(ww);
      for (const Ww of Ow)
        if (!["isContextLost", "canvas", "drawingBufferWidth", "drawingBufferHeight"].includes(Ww)) try {
          if ("function" !== typeof ww[Ww]) continue;
          const Ow = Kv(ww, Ww, (function(ww) {
            return function() {
              for (var vw = arguments.length, Ow = new Array(vw), Sw = 0; Sw < vw; Sw++) Ow[Sw] = arguments[Sw];
              const Cw = ww.apply(this, Ow);
              if (MO(Cw, ow, this), "tagName" in this.canvas && !Yv(this.canvas, sw, Kw, !0)) {
                const ww = VO(Ow, ow, this),
                  sw = {
                    type: dw,
                    property: Ww,
                    args: ww
                  };
                xw(this.canvas, sw)
              }
              return Cw
            }
          }));
          vw.push(Ow)
        } catch {
          const sw = Cv(ww, Ww, {
            set(ww) {
              xw(this.canvas, {
                type: dw,
                property: Ww,
                args: [ww],
                setter: !0
              })
            }
          });
          vw.push(sw)
        }
      return vw
    }
    const yO = '(function() {\n  "use strict";\n  var chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";\n  var lookup = typeof Uint8Array === "undefined" ? [] : new Uint8Array(256);\n  for (var i = 0; i < chars.length; i++) {\n    lookup[chars.charCodeAt(i)] = i;\n  }\n  var encode = function(arraybuffer) {\n    var bytes = new Uint8Array(arraybuffer), i2, len = bytes.length, base64 = "";\n    for (i2 = 0; i2 < len; i2 += 3) {\n      base64 += chars[bytes[i2] >> 2];\n      base64 += chars[(bytes[i2] & 3) << 4 | bytes[i2 + 1] >> 4];\n      base64 += chars[(bytes[i2 + 1] & 15) << 2 | bytes[i2 + 2] >> 6];\n      base64 += chars[bytes[i2 + 2] & 63];\n    }\n    if (len % 3 === 2) {\n      base64 = base64.substring(0, base64.length - 1) + "=";\n    } else if (len % 3 === 1) {\n      base64 = base64.substring(0, base64.length - 2) + "==";\n    }\n    return base64;\n  };\n  const lastBlobMap = /* @__PURE__ */ new Map();\n  const transparentBlobMap = /* @__PURE__ */ new Map();\n  async function getTransparentBlobFor(width, height, dataURLOptions) {\n    const id = `${width}-${height}`;\n    if ("OffscreenCanvas" in globalThis) {\n      if (transparentBlobMap.has(id)) return transparentBlobMap.get(id);\n      const offscreen = new OffscreenCanvas(width, height);\n      offscreen.getContext("2d");\n      const blob = await offscreen.convertToBlob(dataURLOptions);\n      const arrayBuffer = await blob.arrayBuffer();\n      const base64 = encode(arrayBuffer);\n      transparentBlobMap.set(id, base64);\n      return base64;\n    } else {\n      return "";\n    }\n  }\n  const worker = self;\n  worker.onmessage = async function(e) {\n    if ("OffscreenCanvas" in globalThis) {\n      const { id, bitmap, width, height, dataURLOptions } = e.data;\n      const transparentBase64 = getTransparentBlobFor(\n        width,\n        height,\n        dataURLOptions\n      );\n      const offscreen = new OffscreenCanvas(width, height);\n      const ctx = offscreen.getContext("2d");\n      ctx.drawImage(bitmap, 0, 0);\n      bitmap.close();\n      const blob = await offscreen.convertToBlob(dataURLOptions);\n      const type = blob.type;\n      const arrayBuffer = await blob.arrayBuffer();\n      const base64 = encode(arrayBuffer);\n      if (!lastBlobMap.has(id) && await transparentBase64 === base64) {\n        lastBlobMap.set(id, base64);\n        return worker.postMessage({ id });\n      }\n      if (lastBlobMap.get(id) === base64) return worker.postMessage({ id });\n      worker.postMessage({\n        id,\n        type,\n        base64,\n        width,\n        height\n      });\n      lastBlobMap.set(id, base64);\n    } else {\n      return worker.postMessage({ id: e.data.id });\n    }\n  };\n})();\n//# sourceMappingURL=image-bitmap-data-url-worker-IJpC7g_b.js.map\n',
      EO = "undefined" !== typeof self && self.Blob && new Blob([yO], {
        type: "text/javascript;charset=utf-8"
      });

    function fO(ww) {
      let dw;
      try {
        if (dw = EO && (self.URL || self.webkitURL).createObjectURL(EO), !dw) throw "";
        const xw = new Worker(dw, {
          name: null == ww ? void 0 : ww.name
        });
        return xw.addEventListener("error", (() => {
          (self.URL || self.webkitURL).revokeObjectURL(dw)
        })), xw
      } catch (xw) {
        return new Worker("data:text/javascript;charset=utf-8," + encodeURIComponent(yO), {
          name: null == ww ? void 0 : ww.name
        })
      } finally {
        dw && (self.URL || self.webkitURL).revokeObjectURL(dw)
      }
    }
    class JO {
      constructor(ww) {
        ow(this, "pendingCanvasMutations", new Map), ow(this, "rafStamps", {
          latestId: 0,
          invokeId: null
        }), ow(this, "mirror"), ow(this, "mutationCb"), ow(this, "resetObservers"), ow(this, "frozen", !1), ow(this, "locked", !1), ow(this, "processMutation", ((ww, dw) => {
          !(this.rafStamps.invokeId && this.rafStamps.latestId !== this.rafStamps.invokeId) && this.rafStamps.invokeId || (this.rafStamps.invokeId = this.rafStamps.latestId), this.pendingCanvasMutations.has(ww) || this.pendingCanvasMutations.set(ww, []), this.pendingCanvasMutations.get(ww).push(dw)
        }));
        const {
          sampling: dw = "all",
          win: xw,
          blockClass: sw,
          blockSelector: Kw,
          recordCanvas: vw,
          dataURLOptions: Ow
        } = ww;
        this.mutationCb = ww.mutationCb, this.mirror = ww.mirror, vw && "all" === dw && this.initCanvasMutationObserver(xw, sw, Kw), vw && "number" === typeof dw && this.initCanvasFPSObserver(dw, xw, sw, Kw, {
          dataURLOptions: Ow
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
      initCanvasFPSObserver(ww, dw, xw, sw, Kw) {
        const ow = NO(dw, xw, sw, !0),
          vw = new Map,
          Ow = new fO;
        Ow.onmessage = ww => {
          const {
            id: dw
          } = ww.data;
          if (vw.set(dw, !1), !("base64" in ww.data)) return;
          const {
            base64: xw,
            type: sw,
            width: Kw,
            height: ow
          } = ww.data;
          this.mutationCb({
            id: dw,
            type: lv["2D"],
            commands: [{
              property: "clearRect",
              args: [0, 0, Kw, ow]
            }, {
              property: "drawImage",
              args: [{
                rr_type: "ImageBitmap",
                args: [{
                  rr_type: "Blob",
                  data: [{
                    rr_type: "ArrayBuffer",
                    base64: xw
                  }],
                  type: sw
                }]
              }, 0, 0]
            }]
          })
        };
        const Ww = 1e3 / ww;
        let Sw, Cw = 0;
        const Hw = ww => {
          Cw && ww - Cw < Ww || (Cw = ww, (() => {
            const ww = [];
            return dw.document.querySelectorAll("canvas").forEach((dw => {
              Yv(dw, xw, sw, !0) || ww.push(dw)
            })), ww
          })().forEach((async ww => {
            var dw;
            const xw = this.mirror.getId(ww);
            if (vw.get(xw)) return;
            if (0 === ww.width || 0 === ww.height) return;
            if (vw.set(xw, !0), ["webgl", "webgl2"].includes(ww.__context)) {
              const xw = ww.getContext(ww.__context);
              !1 === (null == (dw = null == xw ? void 0 : xw.getContextAttributes()) ? void 0 : dw.preserveDrawingBuffer) && xw.clear(xw.COLOR_BUFFER_BIT)
            }
            const sw = await createImageBitmap(ww);
            Ow.postMessage({
              id: xw,
              bitmap: sw,
              width: ww.width,
              height: ww.height,
              dataURLOptions: Kw.dataURLOptions
            }, [sw])
          }))), Sw = requestAnimationFrame(Hw)
        };
        Sw = requestAnimationFrame(Hw), this.resetObservers = () => {
          ow(), cancelAnimationFrame(Sw)
        }
      }
      initCanvasMutationObserver(ww, dw, xw) {
        this.startRAFTimestamping(), this.startPendingCanvasMutationFlusher();
        const sw = NO(ww, dw, xw, !1),
          Kw = function(ww, dw, xw, sw) {
            const Kw = [],
              ow = Object.getOwnPropertyNames(dw.CanvasRenderingContext2D.prototype);
            for (const vw of ow) try {
              if ("function" !== typeof dw.CanvasRenderingContext2D.prototype[vw]) continue;
              const ow = Kv(dw.CanvasRenderingContext2D.prototype, vw, (function(Kw) {
                return function() {
                  for (var ow = arguments.length, Ow = new Array(ow), Ww = 0; Ww < ow; Ww++) Ow[Ww] = arguments[Ww];
                  return Yv(this.canvas, xw, sw, !0) || setTimeout((() => {
                    const xw = VO(Ow, dw, this);
                    ww(this.canvas, {
                      type: lv["2D"],
                      property: vw,
                      args: xw
                    })
                  }), 0), Kw.apply(this, Ow)
                }
              }));
              Kw.push(ow)
            } catch {
              const xw = Cv(dw.CanvasRenderingContext2D.prototype, vw, {
                set(dw) {
                  ww(this.canvas, {
                    type: lv["2D"],
                    property: vw,
                    args: [dw],
                    setter: !0
                  })
                }
              });
              Kw.push(xw)
            }
            return () => {
              Kw.forEach((ww => ww()))
            }
          }(this.processMutation.bind(this), ww, dw, xw),
          ow = function(ww, dw, xw, sw) {
            const Kw = [];
            return "undefined" !== typeof dw.WebGLRenderingContext && Kw.push(...PO(dw.WebGLRenderingContext.prototype, lv.WebGL, ww, xw, sw, dw)), "undefined" !== typeof dw.WebGL2RenderingContext && Kw.push(...PO(dw.WebGL2RenderingContext.prototype, lv.WebGL2, ww, xw, sw, dw)), () => {
              Kw.forEach((ww => ww()))
            }
          }(this.processMutation.bind(this), ww, dw, xw);
        this.resetObservers = () => {
          sw(), Kw(), ow()
        }
      }
      startPendingCanvasMutationFlusher() {
        requestAnimationFrame((() => this.flushPendingCanvasMutations()))
      }
      startRAFTimestamping() {
        const ww = dw => {
          this.rafStamps.latestId = dw, requestAnimationFrame(ww)
        };
        requestAnimationFrame(ww)
      }
      flushPendingCanvasMutations() {
        this.pendingCanvasMutations.forEach(((ww, dw) => {
          const xw = this.mirror.getId(dw);
          this.flushPendingCanvasMutationFor(dw, xw)
        })), requestAnimationFrame((() => this.flushPendingCanvasMutations()))
      }
      flushPendingCanvasMutationFor(ww, dw) {
        if (this.frozen || this.locked) return;
        const xw = this.pendingCanvasMutations.get(ww);
        if (!xw || -1 === dw) return;
        const sw = xw.map((ww => {
            const {
              type: dw,
              ...xw
            } = ww;
            return xw
          })),
          {
            type: Kw
          } = xw[0];
        this.mutationCb({
          id: dw,
          type: Kw,
          commands: sw
        }), this.pendingCanvasMutations.delete(ww)
      }
    }
    class pO {
      constructor(ww) {
        ow(this, "trackedLinkElements", new WeakSet), ow(this, "mutationCb"), ow(this, "adoptedStyleSheetCb"), ow(this, "styleMirror", new Uv), this.mutationCb = ww.mutationCb, this.adoptedStyleSheetCb = ww.adoptedStyleSheetCb
      }
      attachLinkElement(ww, dw) {
        "_cssText" in dw.attributes && this.mutationCb({
          adds: [],
          removes: [],
          texts: [],
          attributes: [{
            id: dw.id,
            attributes: dw.attributes
          }]
        }), this.trackLinkElement(ww)
      }
      trackLinkElement(ww) {
        this.trackedLinkElements.has(ww) || (this.trackedLinkElements.add(ww), this.trackStylesheetInLinkElement(ww))
      }
      adoptStyleSheets(ww, dw) {
        if (0 === ww.length) return;
        const xw = {
            id: dw,
            styleIds: []
          },
          sw = [];
        for (const Kw of ww) {
          let ww;
          this.styleMirror.has(Kw) ? ww = this.styleMirror.getId(Kw) : (ww = this.styleMirror.add(Kw), sw.push({
            styleId: ww,
            rules: Array.from(Kw.rules || CSSRule, ((ww, dw) => ({
              rule: Ew(ww, Kw.href),
              index: dw
            })))
          })), xw.styleIds.push(ww)
        }
        sw.length > 0 && (xw.styles = sw), this.adoptedStyleSheetCb(xw)
      }
      reset() {
        this.styleMirror.reset(), this.trackedLinkElements = new WeakSet
      }
      trackStylesheetInLinkElement(ww) {}
    }
    class TO {
      constructor() {
        ow(this, "nodeMap", new WeakMap), ow(this, "active", !1)
      }
      inOtherBuffer(ww, dw) {
        const xw = this.nodeMap.get(ww);
        return xw && Array.from(xw).some((ww => ww !== dw))
      }
      add(ww, dw) {
        this.active || (this.active = !0, requestAnimationFrame((() => {
          this.nodeMap = new WeakMap, this.active = !1
        }))), this.nodeMap.set(ww, (this.nodeMap.get(ww) || new Set).add(dw))
      }
      destroy() {}
    }
    let UO, iO, aO, AO = !1;
    try {
      if (2 !== Array.from([1], (ww => 2 * ww))[0]) {
        const ww = document.createElement("iframe");
        document.body.appendChild(ww), Array.from = (null == (sw = ww.contentWindow) ? void 0 : sw.Array.from) || Array.from, document.body.removeChild(ww)
      }
    } catch (nW) {
      console.debug("Unable to override Array.from", nW)
    }
    const jO = Jw();

    function hO() {
      let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const {
        emit: dw,
        checkoutEveryNms: xw,
        checkoutEveryNth: sw,
        blockClass: Kw = "rr-block",
        blockSelector: ow = null,
        ignoreClass: vw = "rr-ignore",
        ignoreSelector: Ow = null,
        maskTextClass: Ww = "rr-mask",
        maskTextSelector: Sw = null,
        inlineStylesheet: Cw = !0,
        maskAllInputs: Hw,
        maskInputOptions: bw,
        slimDOMOptions: mw,
        maskInputFn: Dw,
        maskTextFn: Yw,
        hooks: tw,
        packFn: Mw,
        sampling: nw = {},
        dataURLOptions: Vw = {},
        mousemoveWait: Iw,
        recordDOM: Nw = !0,
        recordCanvas: Pw = !1,
        recordCrossOriginIframes: yw = !1,
        recordAfter: Ew = ("DOMContentLoaded" === ww.recordAfter ? ww.recordAfter : "load"),
        userTriggeredOnInput: Jw = !1,
        collectFonts: pw = !1,
        inlineImages: Tw = !1,
        plugins: Uw,
        keepIframeSrcFn: iw = () => !1,
        ignoreCSSAttributes: aw = new Set([]),
        errorHandler: Aw
      } = ww;
      Xv = Aw;
      const jw = !yw || window.parent === window;
      let hw = !1;
      if (!jw) try {
        window.parent.document && (hw = !1)
      } catch (Xw) {
        hw = !0
      }
      if (jw && !dw) throw new Error("emit function is required");
      if (!jw && !hw) return () => {};
      void 0 !== Iw && void 0 === nw.mousemove && (nw.mousemove = Iw), jO.reset();
      const qw = !0 === Hw ? {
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
        } : void 0 !== bw ? bw : {
          password: !0
        },
        uw = Wd(mw);
      let rw;
      Vv();
      let lw = 0;
      const kw = ww => {
        for (const dw of Uw || []) dw.eventProcessor && (ww = dw.eventProcessor(ww));
        return Mw && !hw && (ww = Mw(ww)), ww
      };
      UO = (ww, Kw) => {
        var ow;
        const vw = ww;
        if (vw.timestamp = sv(), !(null == (ow = Lv[0]) ? void 0 : ow.isFrozen()) || vw.type === hv.FullSnapshot || vw.type === hv.IncrementalSnapshot && vw.data.source === qv.Mutation || Lv.forEach((ww => ww.unfreeze())), jw) null == dw || dw(kw(vw), Kw);
        else if (hw) {
          const ww = {
            type: "rrweb",
            event: kw(vw),
            origin: window.location.origin,
            isCheckout: Kw
          };
          window.parent.postMessage(ww, "*")
        }
        if (vw.type === hv.FullSnapshot) rw = vw, lw = 0;
        else if (vw.type === hv.IncrementalSnapshot) {
          if (vw.data.source === qv.Mutation && vw.data.isAttachIframe) return;
          lw++;
          const ww = sw && lw >= sw,
            dw = xw && vw.timestamp - rw.timestamp > xw;
          (ww || dw) && iO(!0)
        }
      };
      const Qw = ww => {
          UO({
            type: hv.IncrementalSnapshot,
            data: {
              source: qv.Mutation,
              ...ww
            }
          })
        },
        Rw = ww => UO({
          type: hv.IncrementalSnapshot,
          data: {
            source: qv.Scroll,
            ...ww
          }
        }),
        zw = ww => UO({
          type: hv.IncrementalSnapshot,
          data: {
            source: qv.CanvasMutation,
            ...ww
          }
        }),
        ew = new pO({
          mutationCb: Qw,
          adoptedStyleSheetCb: ww => UO({
            type: hv.IncrementalSnapshot,
            data: {
              source: qv.AdoptedStyleSheet,
              ...ww
            }
          })
        }),
        Gw = new bO({
          mirror: jO,
          mutationCb: Qw,
          stylesheetManager: ew,
          recordCrossOriginIframes: yw,
          wrappedEmit: UO
        });
      for (const fw of Uw || []) fw.getMirror && fw.getMirror({
        nodeMirror: jO,
        crossOriginIframeMirror: Gw.crossOriginIframeMirror,
        crossOriginIframeStyleMirror: Gw.crossOriginIframeStyleMirror
      });
      const Fw = new TO;
      aO = new JO({
        recordCanvas: Pw,
        mutationCb: zw,
        win: window,
        blockClass: Kw,
        blockSelector: ow,
        mirror: jO,
        sampling: nw.canvas,
        dataURLOptions: Vw
      });
      const Zw = new mO({
        mutationCb: Qw,
        scrollCb: Rw,
        bypassOptions: {
          blockClass: Kw,
          blockSelector: ow,
          maskTextClass: Ww,
          maskTextSelector: Sw,
          inlineStylesheet: Cw,
          maskInputOptions: qw,
          dataURLOptions: Vw,
          maskTextFn: Yw,
          maskInputFn: Dw,
          recordCanvas: Pw,
          inlineImages: Tw,
          sampling: nw,
          slimDOMOptions: uw,
          iframeManager: Gw,
          stylesheetManager: ew,
          canvasManager: aO,
          keepIframeSrcFn: iw,
          processedNodeManager: Fw
        },
        mirror: jO
      });
      iO = function() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (!Nw) return;
        UO({
          type: hv.Meta,
          data: {
            href: window.location.href,
            width: mv(),
            height: bv()
          }
        }, ww), ew.reset(), Zw.init(), Lv.forEach((ww => ww.lock()));
        const dw = function(ww, dw) {
          const {
            mirror: xw = new fw,
            blockClass: sw = "rr-block",
            blockSelector: Kw = null,
            maskTextClass: ow = "rr-mask",
            maskTextSelector: vw = null,
            inlineStylesheet: Ow = !0,
            inlineImages: Ww = !1,
            recordCanvas: Sw = !1,
            maskAllInputs: Cw = !1,
            maskTextFn: Hw,
            maskInputFn: bw,
            slimDOM: mw = !1,
            dataURLOptions: Dw,
            preserveWhiteSpace: Yw,
            onSerialize: tw,
            onIframeLoad: Mw,
            iframeLoadTimeout: nw,
            onStylesheetLoad: Vw,
            stylesheetLoadTimeout: Iw,
            keepIframeSrcFn: Nw = () => !1
          } = dw;
          return Sd(ww, {
            doc: ww,
            mirror: xw,
            blockClass: sw,
            blockSelector: Kw,
            maskTextClass: ow,
            maskTextSelector: vw,
            skipChild: !1,
            inlineStylesheet: Ow,
            maskInputOptions: !0 === Cw ? {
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
            } : !1 === Cw ? {
              password: !0
            } : Cw,
            maskTextFn: Hw,
            maskInputFn: bw,
            slimDOMOptions: Wd(mw),
            dataURLOptions: Dw,
            inlineImages: Ww,
            recordCanvas: Sw,
            preserveWhiteSpace: Yw,
            onSerialize: tw,
            onIframeLoad: Mw,
            iframeLoadTimeout: nw,
            onStylesheetLoad: Vw,
            stylesheetLoadTimeout: Iw,
            keepIframeSrcFn: Nw,
            newlyAddedElement: !1
          })
        }(document, {
          mirror: jO,
          blockClass: Kw,
          blockSelector: ow,
          maskTextClass: Ww,
          maskTextSelector: Sw,
          inlineStylesheet: Cw,
          maskAllInputs: qw,
          maskTextFn: Yw,
          maskInputFn: Dw,
          slimDOM: uw,
          dataURLOptions: Vw,
          recordCanvas: Pw,
          inlineImages: Tw,
          onSerialize: ww => {
            Pv(ww, jO) && Gw.addIframe(ww), yv(ww, jO) && ew.trackLinkElement(ww), fv(ww) && Zw.addShadowRoot(ov.shadowRoot(ww), document)
          },
          onIframeLoad: (ww, dw) => {
            Gw.attachIframe(ww, dw), Zw.observeAttachShadow(ww)
          },
          onStylesheetLoad: (ww, dw) => {
            ew.attachLinkElement(ww, dw)
          },
          keepIframeSrcFn: iw
        });
        if (!dw) return console.warn("Failed to snapshot the document");
        UO({
          type: hv.FullSnapshot,
          data: {
            node: dw,
            initialOffset: Hv(window)
          }
        }, ww), Lv.forEach((ww => ww.unlock())), document.adoptedStyleSheets && document.adoptedStyleSheets.length > 0 && ew.adoptStyleSheets(document.adoptedStyleSheets, jO.getId(document))
      };
      try {
        const ww = [],
          dw = ww => {
            var dw;
            return Bv(WO)({
              mutationCb: Qw,
              mousemoveCb: (ww, dw) => UO({
                type: hv.IncrementalSnapshot,
                data: {
                  source: dw,
                  positions: ww
                }
              }),
              mouseInteractionCb: ww => UO({
                type: hv.IncrementalSnapshot,
                data: {
                  source: qv.MouseInteraction,
                  ...ww
                }
              }),
              scrollCb: Rw,
              viewportResizeCb: ww => UO({
                type: hv.IncrementalSnapshot,
                data: {
                  source: qv.ViewportResize,
                  ...ww
                }
              }),
              inputCb: ww => UO({
                type: hv.IncrementalSnapshot,
                data: {
                  source: qv.Input,
                  ...ww
                }
              }),
              mediaInteractionCb: ww => UO({
                type: hv.IncrementalSnapshot,
                data: {
                  source: qv.MediaInteraction,
                  ...ww
                }
              }),
              styleSheetRuleCb: ww => UO({
                type: hv.IncrementalSnapshot,
                data: {
                  source: qv.StyleSheetRule,
                  ...ww
                }
              }),
              styleDeclarationCb: ww => UO({
                type: hv.IncrementalSnapshot,
                data: {
                  source: qv.StyleDeclaration,
                  ...ww
                }
              }),
              canvasMutationCb: zw,
              fontCb: ww => UO({
                type: hv.IncrementalSnapshot,
                data: {
                  source: qv.Font,
                  ...ww
                }
              }),
              selectionCb: ww => {
                UO({
                  type: hv.IncrementalSnapshot,
                  data: {
                    source: qv.Selection,
                    ...ww
                  }
                })
              },
              customElementCb: ww => {
                UO({
                  type: hv.IncrementalSnapshot,
                  data: {
                    source: qv.CustomElement,
                    ...ww
                  }
                })
              },
              blockClass: Kw,
              ignoreClass: vw,
              ignoreSelector: Ow,
              maskTextClass: Ww,
              maskTextSelector: Sw,
              maskInputOptions: qw,
              inlineStylesheet: Cw,
              sampling: nw,
              recordDOM: Nw,
              recordCanvas: Pw,
              inlineImages: Tw,
              userTriggeredOnInput: Jw,
              collectFonts: pw,
              doc: ww,
              maskInputFn: Dw,
              maskTextFn: Yw,
              keepIframeSrcFn: iw,
              blockSelector: ow,
              slimDOMOptions: uw,
              dataURLOptions: Vw,
              mirror: jO,
              iframeManager: Gw,
              stylesheetManager: ew,
              shadowDomManager: Zw,
              processedNodeManager: Fw,
              canvasManager: aO,
              ignoreCSSAttributes: aw,
              plugins: (null == (dw = null == Uw ? void 0 : Uw.filter((ww => ww.observer))) ? void 0 : dw.map((ww => ({
                observer: ww.observer,
                options: ww.options,
                callback: dw => UO({
                  type: hv.Plugin,
                  data: {
                    plugin: ww.name,
                    payload: dw
                  }
                })
              })))) || []
            }, tw)
          };
        Gw.addLoadListener((xw => {
          try {
            ww.push(dw(xw.contentDocument))
          } catch (sw) {
            console.warn(sw)
          }
        }));
        const xw = () => {
          iO(), ww.push(dw(document)), AO = !0
        };
        return ["interactive", "complete"].includes(document.readyState) ? xw() : (ww.push(vv("DOMContentLoaded", (() => {
          UO({
            type: hv.DomContentLoaded,
            data: {}
          }), "DOMContentLoaded" === Ew && xw()
        }))), ww.push(vv("load", (() => {
          UO({
            type: hv.Load,
            data: {}
          }), "load" === Ew && xw()
        }), window))), () => {
          ww.forEach((ww => {
            try {
              ww()
            } catch (dw) {
              String(dw).toLowerCase().includes("cross-origin") || console.warn(dw)
            }
          })), Fw.destroy(), AO = !1, Xv = void 0
        }
      } catch (Bw) {
        console.warn(Bw)
      }
    }

    function qO() {
      let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window,
        dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : document;
      if ("scrollBehavior" in dw.documentElement.style && !0 !== ww.__forceSmoothScrollPolyfill__) return;
      const xw = ww.HTMLElement || ww.Element,
        sw = {
          scroll: ww.scroll || ww.scrollTo,
          scrollBy: ww.scrollBy,
          elementScroll: xw.prototype.scroll || Ow,
          scrollIntoView: xw.prototype.scrollIntoView
        },
        Kw = ww.performance && ww.performance.now ? ww.performance.now.bind(ww.performance) : Date.now;
      const ow = (vw = ww.navigator.userAgent, new RegExp(["MSIE ", "Trident/", "Edge/"].join("|")).test(vw) ? 1 : 0);
      var vw;

      function Ow(ww, dw) {
        this.scrollLeft = ww, this.scrollTop = dw
      }

      function Ww(ww) {
        if (null === ww || "object" !== typeof ww || void 0 === ww.behavior || "auto" === ww.behavior || "instant" === ww.behavior) return !0;
        if ("object" === typeof ww && "smooth" === ww.behavior) return !1;
        throw new TypeError("behavior member of ScrollOptions " + ww.behavior + " is not a valid value for enumeration ScrollBehavior.")
      }

      function Sw(ww, dw) {
        return "Y" === dw ? ww.clientHeight + ow < ww.scrollHeight : "X" === dw ? ww.clientWidth + ow < ww.scrollWidth : void 0
      }

      function Cw(dw, xw) {
        const sw = ww.getComputedStyle(dw, null)["overflow" + xw];
        return "auto" === sw || "scroll" === sw
      }

      function Hw(ww) {
        const dw = Sw(ww, "Y") && Cw(ww, "Y"),
          xw = Sw(ww, "X") && Cw(ww, "X");
        return dw || xw
      }

      function bw(dw) {
        let xw, sw, ow, vw = (Kw() - dw.startTime) / 468;
        var Ow;
        vw = vw > 1 ? 1 : vw, Ow = vw, xw = .5 * (1 - Math.cos(Math.PI * Ow)), sw = dw.startX + (dw.x - dw.startX) * xw, ow = dw.startY + (dw.y - dw.startY) * xw, dw.method.call(dw.scrollable, sw, ow), sw === dw.x && ow === dw.y || ww.requestAnimationFrame(bw.bind(ww, dw))
      }

      function mw(xw, ow, vw) {
        let Ww, Sw, Cw, Hw;
        const mw = Kw();
        xw === dw.body ? (Ww = ww, Sw = ww.scrollX || ww.pageXOffset, Cw = ww.scrollY || ww.pageYOffset, Hw = sw.scroll) : (Ww = xw, Sw = xw.scrollLeft, Cw = xw.scrollTop, Hw = Ow), bw({
          scrollable: Ww,
          method: Hw,
          startTime: mw,
          startX: Sw,
          startY: Cw,
          x: ow,
          y: vw
        })
      }
      ww.scroll = ww.scrollTo = function() {
        void 0 !== arguments[0] && (!0 !== Ww(arguments[0]) ? mw.call(ww, dw.body, void 0 !== arguments[0].left ? ~~arguments[0].left : ww.scrollX || ww.pageXOffset, void 0 !== arguments[0].top ? ~~arguments[0].top : ww.scrollY || ww.pageYOffset) : sw.scroll.call(ww, void 0 !== arguments[0].left ? arguments[0].left : "object" !== typeof arguments[0] ? arguments[0] : ww.scrollX || ww.pageXOffset, void 0 !== arguments[0].top ? arguments[0].top : void 0 !== arguments[1] ? arguments[1] : ww.scrollY || ww.pageYOffset))
      }, ww.scrollBy = function() {
        void 0 !== arguments[0] && (Ww(arguments[0]) ? sw.scrollBy.call(ww, void 0 !== arguments[0].left ? arguments[0].left : "object" !== typeof arguments[0] ? arguments[0] : 0, void 0 !== arguments[0].top ? arguments[0].top : void 0 !== arguments[1] ? arguments[1] : 0) : mw.call(ww, dw.body, ~~arguments[0].left + (ww.scrollX || ww.pageXOffset), ~~arguments[0].top + (ww.scrollY || ww.pageYOffset)))
      }, xw.prototype.scroll = xw.prototype.scrollTo = function() {
        if (void 0 === arguments[0]) return;
        if (!0 === Ww(arguments[0])) {
          if ("number" === typeof arguments[0] && void 0 === arguments[1]) throw new SyntaxError("Value could not be converted");
          return void sw.elementScroll.call(this, void 0 !== arguments[0].left ? ~~arguments[0].left : "object" !== typeof arguments[0] ? ~~arguments[0] : this.scrollLeft, void 0 !== arguments[0].top ? ~~arguments[0].top : void 0 !== arguments[1] ? ~~arguments[1] : this.scrollTop)
        }
        const ww = arguments[0].left,
          dw = arguments[0].top;
        mw.call(this, this, "undefined" === typeof ww ? this.scrollLeft : ~~ww, "undefined" === typeof dw ? this.scrollTop : ~~dw)
      }, xw.prototype.scrollBy = function() {
        void 0 !== arguments[0] && (!0 !== Ww(arguments[0]) ? this.scroll({
          left: ~~arguments[0].left + this.scrollLeft,
          top: ~~arguments[0].top + this.scrollTop,
          behavior: arguments[0].behavior
        }) : sw.elementScroll.call(this, void 0 !== arguments[0].left ? ~~arguments[0].left + this.scrollLeft : ~~arguments[0] + this.scrollLeft, void 0 !== arguments[0].top ? ~~arguments[0].top + this.scrollTop : ~~arguments[1] + this.scrollTop))
      }, xw.prototype.scrollIntoView = function() {
        if (!0 === Ww(arguments[0])) return void sw.scrollIntoView.call(this, void 0 === arguments[0] || arguments[0]);
        const xw = function(ww) {
            for (; ww !== dw.body && !1 === Hw(ww);) ww = ww.parentNode || ww.host;
            return ww
          }(this),
          Kw = xw.getBoundingClientRect(),
          ow = this.getBoundingClientRect();
        xw !== dw.body ? (mw.call(this, xw, xw.scrollLeft + ow.left - Kw.left, xw.scrollTop + ow.top - Kw.top), "fixed" !== ww.getComputedStyle(xw).position && ww.scrollBy({
          left: Kw.left,
          top: Kw.top,
          behavior: "smooth"
        })) : ww.scrollBy({
          left: ow.left,
          top: ow.top,
          behavior: "smooth"
        })
      }
    }
    hO.addCustomEvent = (ww, dw) => {
      if (!AO) throw new Error("please add custom event after start recording");
      UO({
        type: hv.Custom,
        data: {
          tag: ww,
          payload: dw
        }
      })
    }, hO.freezePage = () => {
      Lv.forEach((ww => ww.freeze()))
    }, hO.takeFullSnapshot = ww => {
      if (!AO) throw new Error("please take full snapshot after start recording");
      iO(ww)
    }, hO.mirror = jO;
    class uO {
      constructor() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
          dw = arguments.length > 1 ? arguments[1] : void 0;
        ow(this, "timeOffset", 0), ow(this, "speed"), ow(this, "actions"), ow(this, "raf", null), ow(this, "lastTimestamp"), this.actions = ww, this.speed = dw.speed
      }
      addAction(ww) {
        const dw = !0 === this.raf;
        if (!this.actions.length || this.actions[this.actions.length - 1].delay <= ww.delay) this.actions.push(ww);
        else {
          const dw = this.findActionIndex(ww);
          this.actions.splice(dw, 0, ww)
        }
        dw && (this.raf = requestAnimationFrame(this.rafCheck.bind(this)))
      }
      start() {
        this.timeOffset = 0, this.lastTimestamp = performance.now(), this.raf = requestAnimationFrame(this.rafCheck.bind(this))
      }
      updateLiveTime() {
        !0 === this.raf && this.rafCheck()
      }
      rafCheck() {
        const ww = performance.now();
        for (this.timeOffset += (ww - this.lastTimestamp) * this.speed, this.lastTimestamp = ww; this.actions.length;) {
          const ww = this.actions[0];
          if (!(this.timeOffset >= ww.delay)) break;
          this.actions.shift(), ww.doAction()
        }
        this.actions.length > 0 ? this.raf = requestAnimationFrame(this.rafCheck.bind(this)) : this.raf = !0
      }
      clear() {
        this.raf && (!0 !== this.raf && cancelAnimationFrame(this.raf), this.raf = null), this.actions.length = 0
      }
      setSpeed(ww) {
        this.speed = ww
      }
      isActive() {
        return null !== this.raf
      }
      findActionIndex(ww) {
        let dw = 0,
          xw = this.actions.length - 1;
        for (; dw <= xw;) {
          const sw = Math.floor((dw + xw) / 2);
          if (this.actions[sw].delay < ww.delay) dw = sw + 1;
          else {
            if (!(this.actions[sw].delay > ww.delay)) return sw + 1;
            xw = sw - 1
          }
        }
        return dw
      }
    }

    function rO(ww, dw) {
      if (ww.type === hv.IncrementalSnapshot && ww.data.source === qv.MouseMove && ww.data.positions && ww.data.positions.length) {
        const xw = ww.data.positions[0].timeOffset,
          sw = ww.timestamp + xw;
        return ww.delay = sw - dw, sw - dw
      }
      return ww.delay = ww.timestamp - dw, ww.delay
    }

    function lO(ww, dw) {
      var xw = "function" == typeof Symbol && ww[Symbol.iterator];
      if (!xw) return ww;
      var sw, Kw, ow = xw.call(ww),
        vw = [];
      try {
        for (;
          (void 0 === dw || dw-- > 0) && !(sw = ow.next()).done;) vw.push(sw.value)
      } catch (Ow) {
        Kw = {
          error: Ow
        }
      } finally {
        try {
          sw && !sw.done && (xw = ow.return) && xw.call(ow)
        } finally {
          if (Kw) throw Kw.error
        }
      }
      return vw
    }
    var kO, QO;
    (QO = kO || (kO = {}))[QO.NotStarted = 0] = "NotStarted", QO[QO.Running = 1] = "Running", QO[QO.Stopped = 2] = "Stopped";
    var RO = {
      type: "xstate.init"
    };

    function zO(ww) {
      return void 0 === ww ? [] : [].concat(ww)
    }

    function eO(ww) {
      return {
        type: "xstate.assign",
        assignment: ww
      }
    }

    function GO(ww, dw) {
      return "string" == typeof(ww = "string" == typeof ww && dw && dw[ww] ? dw[ww] : ww) ? {
        type: ww
      } : "function" == typeof ww ? {
        type: ww.name,
        exec: ww
      } : ww
    }

    function FO(ww) {
      return function(dw) {
        return ww === dw
      }
    }

    function ZO(ww) {
      return "string" == typeof ww ? {
        type: ww
      } : ww
    }

    function XO(ww, dw) {
      return {
        value: ww,
        context: dw,
        actions: [],
        changed: !1,
        matches: FO(ww)
      }
    }

    function BO(ww, dw, xw) {
      var sw = dw,
        Kw = !1;
      return [ww.filter((function(ww) {
        if ("xstate.assign" === ww.type) {
          Kw = !0;
          var dw = Object.assign({}, sw);
          return "function" == typeof ww.assignment ? dw = ww.assignment(sw, xw) : Object.keys(ww.assignment).forEach((function(Kw) {
            dw[Kw] = "function" == typeof ww.assignment[Kw] ? ww.assignment[Kw](sw, xw) : ww.assignment[Kw]
          })), sw = dw, !1
        }
        return !0
      })), sw, Kw]
    }

    function LO(ww, dw) {
      void 0 === dw && (dw = {});
      var xw = lO(BO(zO(ww.states[ww.initial].entry).map((function(ww) {
          return GO(ww, dw.actions)
        })), ww.context, RO), 2),
        sw = xw[0],
        Kw = xw[1],
        ow = {
          config: ww,
          _options: dw,
          initialState: {
            value: ww.initial,
            actions: sw,
            context: Kw,
            matches: FO(ww.initial)
          },
          transition: function(dw, xw) {
            var sw, Kw, vw = "string" == typeof dw ? {
                value: dw,
                context: ww.context
              } : dw,
              Ow = vw.value,
              Ww = vw.context,
              Sw = ZO(xw),
              Cw = ww.states[Ow];
            if (Cw.on) {
              var Hw = zO(Cw.on[Sw.type]);
              try {
                for (var bw = function(ww) {
                    var dw = "function" == typeof Symbol && Symbol.iterator,
                      xw = dw && ww[dw],
                      sw = 0;
                    if (xw) return xw.call(ww);
                    if (ww && "number" == typeof ww.length) return {
                      next: function() {
                        return ww && sw >= ww.length && (ww = void 0), {
                          value: ww && ww[sw++],
                          done: !ww
                        }
                      }
                    };
                    throw new TypeError(dw ? "Object is not iterable." : "Symbol.iterator is not defined.")
                  }(Hw), mw = bw.next(); !mw.done; mw = bw.next()) {
                  var Dw = mw.value;
                  if (void 0 === Dw) return XO(Ow, Ww);
                  var Yw = "string" == typeof Dw ? {
                      target: Dw
                    } : Dw,
                    tw = Yw.target,
                    Mw = Yw.actions,
                    nw = void 0 === Mw ? [] : Mw,
                    Vw = Yw.cond,
                    Iw = void 0 === Vw ? function() {
                      return !0
                    } : Vw,
                    Nw = void 0 === tw,
                    Pw = null != tw ? tw : Ow,
                    yw = ww.states[Pw];
                  if (Iw(Ww, Sw)) {
                    var Ew = lO(BO((Nw ? zO(nw) : [].concat(Cw.exit, nw, yw.entry).filter((function(ww) {
                        return ww
                      }))).map((function(ww) {
                        return GO(ww, ow._options.actions)
                      })), Ww, Sw), 3),
                      fw = Ew[0],
                      Jw = Ew[1],
                      pw = Ew[2],
                      Tw = null != tw ? tw : Ow;
                    return {
                      value: Tw,
                      context: Jw,
                      actions: fw,
                      changed: tw !== Ow || fw.length > 0 || pw,
                      matches: FO(Tw)
                    }
                  }
                }
              } catch (QO) {
                sw = {
                  error: QO
                }
              } finally {
                try {
                  mw && !mw.done && (Kw = bw.return) && Kw.call(bw)
                } finally {
                  if (sw) throw sw.error
                }
              }
            }
            return XO(Ow, Ww)
          }
        };
      return ow
    }
    var gO = function(ww, dw) {
      return ww.actions.forEach((function(xw) {
        var sw = xw.exec;
        return sw && sw(ww.context, dw)
      }))
    };

    function wW(ww) {
      var dw = ww.initialState,
        xw = kO.NotStarted,
        sw = new Set,
        Kw = {
          _machine: ww,
          send: function(Kw) {
            xw === kO.Running && (dw = ww.transition(dw, Kw), gO(dw, ZO(Kw)), sw.forEach((function(ww) {
              return ww(dw)
            })))
          },
          subscribe: function(ww) {
            return sw.add(ww), ww(dw), {
              unsubscribe: function() {
                return sw.delete(ww)
              }
            }
          },
          start: function(sw) {
            if (sw) {
              var ow = "object" == typeof sw ? sw : {
                context: ww.config.context,
                value: sw
              };
              dw = {
                value: ow.value,
                actions: [],
                context: ow.context,
                matches: FO(ow.value)
              }
            }
            return xw = kO.Running, gO(dw, RO), Kw
          },
          stop: function() {
            return xw = kO.Stopped, sw.clear(), Kw
          },
          get state() {
            return dw
          },
          get status() {
            return xw
          }
        };
      return Kw
    }

    function dW(ww, dw) {
      let {
        getCastFn: xw,
        applyEventsSynchronously: sw,
        emitter: Kw
      } = dw;
      return wW(LO({
        id: "player",
        context: ww,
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
          castEvent: eO({
            lastPlayedEvent: (ww, dw) => "CAST_EVENT" === dw.type ? dw.payload.event : ww.lastPlayedEvent
          }),
          recordTimeOffset: eO(((ww, dw) => {
            let xw = ww.timeOffset;
            return "payload" in dw && "timeOffset" in dw.payload && (xw = dw.payload.timeOffset), {
              ...ww,
              timeOffset: xw,
              baselineTime: ww.events[0].timestamp + xw
            }
          })),
          play(ww) {
            var dw;
            const {
              timer: ow,
              events: vw,
              baselineTime: Ow,
              lastPlayedEvent: Ww
            } = ww;
            ow.clear();
            for (const xw of vw) rO(xw, Ow);
            const Sw = function(ww, dw) {
              for (let xw = ww.length - 1; xw >= 0; xw--) {
                const sw = ww[xw];
                if (sw.type === hv.Meta && sw.timestamp <= dw) return ww.slice(xw)
              }
              return ww
            }(vw, Ow);
            let Cw = null == Ww ? void 0 : Ww.timestamp;
            (null == Ww ? void 0 : Ww.type) === hv.IncrementalSnapshot && Ww.data.source === qv.MouseMove && (Cw = Ww.timestamp + (null == (dw = Ww.data.positions[0]) ? void 0 : dw.timeOffset)), Ow < (Cw || 0) && Kw.emit(Qv.PlayBack);
            const Hw = new Array;
            for (const sw of Sw)
              if (!(Cw && Cw < Ow && (sw.timestamp <= Cw || sw === Ww)))
                if (sw.timestamp < Ow) Hw.push(sw);
                else {
                  const ww = xw(sw, !1);
                  ow.addAction({
                    doAction: () => {
                      ww()
                    },
                    delay: sw.delay
                  })
                } sw(Hw), Kw.emit(Qv.Flush), ow.start()
          },
          pause(ww) {
            ww.timer.clear()
          },
          resetLastPlayedEvent: eO((ww => ({
            ...ww,
            lastPlayedEvent: null
          }))),
          startLive: eO({
            baselineTime: (ww, dw) => (ww.timer.start(), "TO_LIVE" === dw.type && dw.payload.baselineTime ? dw.payload.baselineTime : Date.now())
          }),
          addEvent: eO(((ww, dw) => {
            const {
              baselineTime: sw,
              timer: Kw,
              events: ow
            } = ww;
            if ("ADD_EVENT" === dw.type) {
              const {
                event: ww
              } = dw.payload;
              rO(ww, sw);
              let vw = ow.length - 1;
              if (!ow[vw] || ow[vw].timestamp <= ww.timestamp) ow.push(ww);
              else {
                let dw = -1,
                  xw = 0;
                for (; xw <= vw;) {
                  const dw = Math.floor((xw + vw) / 2);
                  ow[dw].timestamp <= ww.timestamp ? xw = dw + 1 : vw = dw - 1
                } - 1 === dw && (dw = xw), ow.splice(dw, 0, ww)
              }
              const Ow = ww.timestamp < sw,
                Ww = xw(ww, Ow);
              Ow ? Ww() : Kw.isActive() && Kw.addAction({
                doAction: () => {
                  Ww()
                },
                delay: ww.delay
              })
            }
            return {
              ...ww,
              events: ow
            }
          }))
        }
      }))
    }
    const xW = new Map;

    function sW(ww, dw) {
      let xw = xW.get(ww);
      return xw || (xw = new Map, xW.set(ww, xw)), xw.has(dw) || xw.set(dw, []), xw.get(dw)
    }

    function KW(ww, dw, xw) {
      return async sw => {
        if (sw && "object" === typeof sw && "rr_type" in sw) {
          if (xw && (xw.isUnchanged = !1), "ImageBitmap" === sw.rr_type && "args" in sw) {
            const Kw = await KW(ww, dw, xw)(sw.args);
            return await createImageBitmap.apply(null, Kw)
          }
          if ("index" in sw) {
            if (xw || null === dw) return sw;
            const {
              rr_type: ww,
              index: Kw
            } = sw;
            return sW(dw, ww)[Kw]
          }
          if ("args" in sw) {
            const {
              rr_type: Kw,
              args: ow
            } = sw;
            return new(0, window[Kw])(...await Promise.all(ow.map(KW(ww, dw, xw))))
          }
          if ("base64" in sw) return function(ww) {
            var dw, xw, sw, Kw, ow, vw = .75 * ww.length,
              Ow = ww.length,
              Ww = 0;
            "=" === ww[ww.length - 1] && (vw--, "=" === ww[ww.length - 2] && vw--);
            var Sw = new ArrayBuffer(vw),
              Cw = new Uint8Array(Sw);
            for (dw = 0; dw < Ow; dw += 4) xw = YO[ww.charCodeAt(dw)], sw = YO[ww.charCodeAt(dw + 1)], Kw = YO[ww.charCodeAt(dw + 2)], ow = YO[ww.charCodeAt(dw + 3)], Cw[Ww++] = xw << 2 | sw >> 4, Cw[Ww++] = (15 & sw) << 4 | Kw >> 2, Cw[Ww++] = (3 & Kw) << 6 | 63 & ow;
            return Sw
          }(sw.base64);
          if ("src" in sw) {
            const dw = ww.get(sw.src);
            if (dw) return dw;
            {
              const dw = new Image;
              return dw.src = sw.src, ww.set(sw.src, dw), dw
            }
          }
          if ("data" in sw && "Blob" === sw.rr_type) {
            const Kw = await Promise.all(sw.data.map(KW(ww, dw, xw)));
            return new Blob(Kw, {
              type: sw.type
            })
          }
        } else if (Array.isArray(sw)) {
          return await Promise.all(sw.map(KW(ww, dw, xw)))
        }
        return sw
      }
    }
    const oW = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject"];
    async function vW(ww) {
      let {
        mutation: dw,
        target: xw,
        type: sw,
        imageMap: Kw,
        errorHandler: ow
      } = ww;
      try {
        const ww = function(ww, dw) {
          try {
            return dw === lv.WebGL ? ww.getContext("webgl") || ww.getContext("experimental-webgl") : ww.getContext("webgl2")
          } catch (xw) {
            return null
          }
        }(xw, sw);
        if (!ww) return;
        if (dw.setter) return void(ww[dw.property] = dw.args[0]);
        const ow = ww[dw.property],
          vw = await Promise.all(dw.args.map(KW(Kw, ww)));
        ! function(ww, dw) {
          if (!(null == dw ? void 0 : dw.constructor)) return;
          const {
            name: xw
          } = dw.constructor;
          if (!oW.includes(xw)) return;
          const sw = sW(ww, xw);
          sw.includes(dw) || sw.push(dw)
        }(ww, ow.apply(ww, vw))
      } catch (vw) {
        ow(dw, vw)
      }
    }
    async function OW(ww) {
      let {
        event: dw,
        mutation: xw,
        target: sw,
        imageMap: Kw,
        canvasEventMap: ow,
        errorHandler: vw
      } = ww;
      try {
        const ww = ow.get(dw) || xw,
          Ow = "commands" in ww ? ww.commands : [ww];
        if ([lv.WebGL, lv.WebGL2].includes(xw.type)) {
          for (let ww = 0; ww < Ow.length; ww++) {
            const dw = Ow[ww];
            await vW({
              mutation: dw,
              type: xw.type,
              target: sw,
              imageMap: Kw,
              errorHandler: vw
            })
          }
          return
        }
        await async function(ww) {
          let {
            event: dw,
            mutations: xw,
            target: sw,
            imageMap: Kw,
            errorHandler: ow
          } = ww;
          const vw = sw.getContext("2d");
          if (!vw) return void ow(xw[0], new Error("Canvas context is null"));
          const Ow = xw.map((async ww => Promise.all(ww.args.map(KW(Kw, vw)))));
          (await Promise.all(Ow)).forEach(((ww, sw) => {
            const Ow = xw[sw];
            try {
              if (Ow.setter) return void(vw[Ow.property] = Ow.args[0]);
              const xw = vw[Ow.property];
              "drawImage" === Ow.property && "string" === typeof Ow.args[0] ? (Kw.get(dw), xw.apply(vw, Ow.args)) : xw.apply(vw, ww)
            } catch (Ww) {
              ow(Ow, Ww)
            }
          }))
        }({
          event: dw,
          mutations: Ow,
          target: sw,
          imageMap: Kw,
          errorHandler: vw
        })
      } catch (Ow) {
        vw(xw, Ow)
      }
    }
    class WW {
      constructor(ww) {
        ow(this, "mediaMap", new Map), ow(this, "warn"), ow(this, "service"), ow(this, "speedService"), ow(this, "emitter"), ow(this, "getCurrentTime"), ow(this, "metadataCallbackMap", new Map), this.warn = ww.warn, this.service = ww.service, this.speedService = ww.speedService, this.emitter = ww.emitter, this.getCurrentTime = ww.getCurrentTime, this.emitter.on(Qv.Start, this.start.bind(this)), this.emitter.on(Qv.SkipStart, this.start.bind(this)), this.emitter.on(Qv.Pause, this.pause.bind(this)), this.emitter.on(Qv.Finish, this.pause.bind(this)), this.speedService.subscribe((() => {
          this.syncAllMediaElements()
        }))
      }
      syncAllMediaElements() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          pause: !1
        };
        this.mediaMap.forEach(((dw, xw) => {
          this.syncTargetWithState(xw), ww.pause && xw.pause()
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
      seekTo(ww) {
        let {
          time: dw,
          target: xw,
          mediaState: sw
        } = ww;
        if (sw.isPlaying) {
          const ww = (dw - sw.lastInteractionTimeOffset) / 1e3 * sw.playbackRate,
            Kw = "duration" in xw && xw.duration;
          if (Number.isNaN(Kw)) return void this.waitForMetadata(xw);
          let ow = sw.currentTimeAtLastInteraction + ww;
          xw.loop && !1 !== Kw && (ow %= Kw), xw.currentTime = ow
        } else xw.pause(), xw.currentTime = sw.currentTimeAtLastInteraction
      }
      waitForMetadata(ww) {
        if (this.metadataCallbackMap.has(ww)) return;
        if (!("addEventListener" in ww)) return;
        const dw = () => {
          this.metadataCallbackMap.delete(ww);
          const dw = this.mediaMap.get(ww);
          dw && this.seekTo({
            time: this.getCurrentTime(),
            target: ww,
            mediaState: dw
          })
        };
        this.metadataCallbackMap.set(ww, dw), ww.addEventListener("loadedmetadata", dw, {
          once: !0
        })
      }
      getMediaStateFromMutation(ww) {
        let {
          target: dw,
          timeOffset: xw,
          mutation: sw
        } = ww;
        const Kw = this.mediaMap.get(dw),
          {
            type: ow,
            playbackRate: vw,
            currentTime: Ow,
            muted: Ww,
            volume: Sw,
            loop: Cw
          } = sw;
        return {
          isPlaying: ow === kv.Play || ow !== kv.Pause && ((null == Kw ? void 0 : Kw.isPlaying) || null !== dw.getAttribute("autoplay")),
          currentTimeAtLastInteraction: Ow ?? (null == Kw ? void 0 : Kw.currentTimeAtLastInteraction) ?? 0,
          lastInteractionTimeOffset: xw,
          playbackRate: vw ?? (null == Kw ? void 0 : Kw.playbackRate) ?? 1,
          volume: Sw ?? (null == Kw ? void 0 : Kw.volume) ?? 1,
          muted: Ww ?? (null == Kw ? void 0 : Kw.muted) ?? null === dw.getAttribute("muted"),
          loop: Cw ?? (null == Kw ? void 0 : Kw.loop) ?? null === dw.getAttribute("loop")
        }
      }
      syncTargetWithState(ww) {
        const dw = this.mediaMap.get(ww);
        if (!dw) return;
        const {
          muted: xw,
          loop: sw,
          volume: Kw,
          isPlaying: ow
        } = dw, vw = this.service.state.matches("paused"), Ow = dw.playbackRate * this.speedService.state.context.timer.speed;
        try {
          this.seekTo({
            time: this.getCurrentTime(),
            target: ww,
            mediaState: dw
          }), ww.volume !== Kw && (ww.volume = Kw), ww.muted = xw, ww.loop = sw, ww.playbackRate !== Ow && (ww.playbackRate = Ow), ow && !vw ? ww.play() : ww.pause()
        } catch (Ww) {
          this.warn(`Failed to replay media interactions: ${Ww.message||Ww}`)
        }
      }
      addMediaElements(ww, dw, xw) {
        if (!["AUDIO", "VIDEO"].includes(ww.nodeName)) return;
        const sw = ww,
          Kw = xw.getMeta(sw);
        if (!Kw || !("attributes" in Kw)) return;
        const ow = this.service.state.matches("paused"),
          vw = Kw.attributes;
        let Ow = !1;
        Ow = vw.rr_mediaState ? "played" === vw.rr_mediaState : null !== sw.getAttribute("autoplay"), Ow && ow && sw.pause();
        let Ww = 1;
        "number" === typeof vw.rr_mediaPlaybackRate && (Ww = vw.rr_mediaPlaybackRate);
        let Sw = !1;
        Sw = "boolean" === typeof vw.rr_mediaMuted ? vw.rr_mediaMuted : null !== sw.getAttribute("muted");
        let Cw = !1;
        Cw = "boolean" === typeof vw.rr_mediaLoop ? vw.rr_mediaLoop : null !== sw.getAttribute("loop");
        let Hw = 1;
        "number" === typeof vw.rr_mediaVolume && (Hw = vw.rr_mediaVolume);
        let bw = 0;
        "number" === typeof vw.rr_mediaCurrentTime && (bw = vw.rr_mediaCurrentTime), this.mediaMap.set(sw, {
          isPlaying: Ow,
          currentTimeAtLastInteraction: bw,
          lastInteractionTimeOffset: dw,
          playbackRate: Ww,
          volume: Hw,
          muted: Sw,
          loop: Cw
        }), this.syncTargetWithState(sw)
      }
      mediaMutation(ww) {
        let {
          target: dw,
          timeOffset: xw,
          mutation: sw
        } = ww;
        this.mediaMap.set(dw, this.getMediaStateFromMutation({
          target: dw,
          timeOffset: xw,
          mutation: sw
        })), this.syncTargetWithState(dw)
      }
      isSupportedMediaElement(ww) {
        return ["AUDIO", "VIDEO"].includes(ww.nodeName)
      }
      reset() {
        this.mediaMap.clear()
      }
    }

    function SW(ww, dw) {
      if ("DIALOG" !== ww.nodeName || ww instanceof Oo) return;
      const xw = ww,
        sw = xw.open,
        Kw = sw && xw.matches("dialog:modal"),
        ow = xw.getAttribute("rr_open_mode"),
        vw = "string" === typeof(null == dw ? void 0 : dw.attributes.open) || "string" === typeof xw.getAttribute("open"),
        Ow = "modal" === ow;
      sw && !(Kw && "non-modal" === ow || !Kw && Ow) || (xw.isConnected ? (sw && xw.close(), vw && (Ow ? xw.showModal() : xw.show())) : console.warn("dialog is not attached to the dom", xw))
    }

    function CW(ww, dw) {
      if ("DIALOG" !== ww.nodeName || ww instanceof Oo) return;
      const xw = ww;
      xw.isConnected ? null === dw.attributes.open && (xw.removeAttribute("open"), xw.removeAttribute("rr_open_mode")) : console.warn("dialog is not attached to the dom", xw)
    }
    const HW = function(ww) {
        return {
          all: ww = ww || new Map,
          on: function(dw, xw) {
            var sw = ww.get(dw);
            sw ? sw.push(xw) : ww.set(dw, [xw])
          },
          off: function(dw, xw) {
            var sw = ww.get(dw);
            sw && (xw ? sw.splice(sw.indexOf(xw) >>> 0, 1) : ww.set(dw, []))
          },
          emit: function(dw, xw) {
            var sw = ww.get(dw);
            sw && sw.slice().map((function(ww) {
              ww(xw)
            })), (sw = ww.get("*")) && sw.slice().map((function(ww) {
              ww(dw, xw)
            }))
          }
        }
      },
      bW = "[replayer]",
      mW = {
        duration: 500,
        lineCap: "round",
        lineWidth: 3,
        strokeStyle: "red"
      };

    function DW(ww) {
      return ww.type == hv.IncrementalSnapshot && (ww.data.source == qv.TouchMove || ww.data.source == qv.MouseInteraction && ww.data.type == uv.TouchStart)
    }
    class YW {
      constructor(ww, dw) {
        var xw = this;
        if (ow(this, "wrapper"), ow(this, "iframe"), ow(this, "UNSAFE_replayCanvas", !1), ow(this, "service"), ow(this, "speedService"), ow(this, "config"), ow(this, "usingVirtualDom", !1), ow(this, "virtualDom", new To), ow(this, "mouse"), ow(this, "mouseTail", null), ow(this, "tailPositions", []), ow(this, "emitter", HW()), ow(this, "nextUserInteractionEvent"), ow(this, "legacy_missingNodeRetryMap", {}), ow(this, "cache", ws()), ow(this, "imageMap", new Map), ow(this, "canvasEventMap", new Map), ow(this, "mirror", Jw()), ow(this, "styleMirror", new Uv), ow(this, "mediaManager"), ow(this, "firstFullSnapshot", null), ow(this, "newDocumentQueue", []), ow(this, "mousePos", null), ow(this, "touchActive", null), ow(this, "lastMouseDownEvent", null), ow(this, "lastHoveredRootNode"), ow(this, "lastSelectionData", null), ow(this, "constructedStyleMutations", []), ow(this, "adoptedStyleSheets", []), ow(this, "handleResize", (ww => {
            this.iframe.style.display = "inherit";
            for (const dw of [this.mouseTail, this.iframe]) dw && (dw.setAttribute("width", String(ww.width)), dw.setAttribute("height", String(ww.height)))
          })), ow(this, "applyEventsSynchronously", (ww => {
            for (const dw of ww) {
              switch (dw.type) {
                case hv.DomContentLoaded:
                case hv.Load:
                  continue;
                case hv.FullSnapshot:
                case hv.Meta:
                case hv.Plugin:
                case hv.IncrementalSnapshot:
              }
              this.getCastFn(dw, !0)()
            }
          })), ow(this, "getCastFn", (function(ww) {
            let dw, sw = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            switch (ww.type) {
              case hv.DomContentLoaded:
              case hv.Load:
                break;
              case hv.Custom:
                dw = () => {
                  xw.emitter.emit(Qv.CustomEvent, ww)
                };
                break;
              case hv.Meta:
                dw = () => xw.emitter.emit(Qv.Resize, {
                  width: ww.data.width,
                  height: ww.data.height
                });
                break;
              case hv.FullSnapshot:
                dw = () => {
                  var dw;
                  if (xw.firstFullSnapshot) {
                    if (xw.firstFullSnapshot === ww) return void(xw.firstFullSnapshot = !0)
                  } else xw.firstFullSnapshot = !0;
                  xw.mediaManager.reset(), xw.styleMirror.reset(), xw.rebuildFullSnapshot(ww, sw), null == (dw = xw.iframe.contentWindow) || dw.scrollTo(ww.data.initialOffset)
                };
                break;
              case hv.IncrementalSnapshot:
                dw = () => {
                  if (xw.applyIncremental(ww, sw), !sw && (ww === xw.nextUserInteractionEvent && (xw.nextUserInteractionEvent = null, xw.backToNormal()), xw.config.skipInactive && !xw.nextUserInteractionEvent)) {
                    for (const dw of xw.service.state.context.events)
                      if (!(dw.timestamp <= ww.timestamp) && xw.isUserInteraction(dw)) {
                        dw.delay - ww.delay > xw.config.inactivePeriodThreshold * xw.speedService.state.context.timer.speed && (xw.nextUserInteractionEvent = dw);
                        break
                      } if (xw.nextUserInteractionEvent) {
                      const dw = xw.nextUserInteractionEvent.delay - ww.delay,
                        sw = {
                          speed: Math.min(Math.round(dw / 5e3), xw.config.maxSpeed)
                        };
                      xw.speedService.send({
                        type: "FAST_FORWARD",
                        payload: sw
                      }), xw.emitter.emit(Qv.SkipStart, sw)
                    }
                  }
                }
            }
            return () => {
              dw && dw();
              for (const dw of xw.config.plugins || []) dw.handler && dw.handler(ww, sw, {
                replayer: xw
              });
              xw.service.send({
                type: "CAST_EVENT",
                payload: {
                  event: ww
                }
              });
              const Kw = xw.service.state.context.events.length - 1;
              if (!xw.config.liveMode && ww === xw.service.state.context.events[Kw]) {
                const dw = () => {
                  Kw < xw.service.state.context.events.length - 1 || (xw.backToNormal(), xw.service.send("END"), xw.emitter.emit(Qv.Finish))
                };
                let sw = 50;
                ww.type === hv.IncrementalSnapshot && ww.data.source === qv.MouseMove && ww.data.positions.length && (sw += Math.max(0, -ww.data.positions[0].timeOffset)), setTimeout(dw, sw)
              }
              xw.emitter.emit(Qv.EventCast, ww)
            }
          })), !(null == dw ? void 0 : dw.liveMode) && ww.length < 2) throw new Error("Replayer need at least 2 events.");
        const sw = {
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
          mouseTail: mW,
          useVirtualDom: !0,
          logger: console
        };
        this.config = Object.assign({}, sw, dw), this.handleResize = this.handleResize.bind(this), this.getCastFn = this.getCastFn.bind(this), this.applyEventsSynchronously = this.applyEventsSynchronously.bind(this), this.emitter.on(Qv.Resize, this.handleResize), this.setupDom();
        for (const ow of this.config.plugins || []) ow.getMirror && ow.getMirror({
          nodeMirror: this.mirror
        });
        this.emitter.on(Qv.Flush, (() => {
          if (this.usingVirtualDom) {
            const xw = {
              mirror: this.mirror,
              applyCanvas: (ww, dw, xw) => {
                OW({
                  event: ww,
                  mutation: dw,
                  target: xw,
                  imageMap: this.imageMap,
                  canvasEventMap: this.canvasEventMap,
                  errorHandler: this.warnCanvasMutationFailed.bind(this)
                })
              },
              applyInput: this.applyInput.bind(this),
              applyScroll: this.applyScroll.bind(this),
              applyStyleSheetMutation: (ww, dw) => {
                ww.source === qv.StyleSheetRule ? this.applyStyleSheetRule(ww, dw) : ww.source === qv.StyleDeclaration && this.applyStyleDeclaration(ww, dw)
              },
              afterAppend: (ww, dw) => {
                for (const xw of this.config.plugins || []) xw.onBuild && xw.onBuild(ww, {
                  id: dw,
                  replayer: this
                })
              }
            };
            if (this.iframe.contentDocument) try {
              yo(this.iframe.contentDocument, this.virtualDom, xw, this.virtualDom.mirror)
            } catch (ww) {
              this.warn(ww)
            }
            if (this.virtualDom.destroyTree(), this.usingVirtualDom = !1, Object.keys(this.legacy_missingNodeRetryMap).length)
              for (const ww in this.legacy_missingNodeRetryMap) try {
                const dw = this.legacy_missingNodeRetryMap[ww],
                  sw = fo(dw.node, this.mirror, this.virtualDom.mirror);
                yo(sw, dw.node, xw, this.virtualDom.mirror), dw.node = sw
              } catch (dw) {
                this.warn(dw)
              }
            this.constructedStyleMutations.forEach((ww => {
              this.applyStyleSheetMutation(ww)
            })), this.constructedStyleMutations = [], this.adoptedStyleSheets.forEach((ww => {
              this.applyAdoptedStyleSheet(ww)
            })), this.adoptedStyleSheets = []
          }
          if (this.mousePos && (this.moveAndHover(this.mousePos.x, this.mousePos.y, this.mousePos.id, !0, this.mousePos.debugData), this.mousePos = null), !0 === this.touchActive ? this.mouse.classList.add("touch-active") : !1 === this.touchActive && this.mouse.classList.remove("touch-active"), this.touchActive = null, this.lastMouseDownEvent) {
            const [ww, dw] = this.lastMouseDownEvent;
            ww.dispatchEvent(dw)
          }
          this.lastMouseDownEvent = null, this.lastSelectionData && (this.applySelection(this.lastSelectionData), this.lastSelectionData = null)
        })), this.emitter.on(Qv.PlayBack, (() => {
          this.firstFullSnapshot = null, this.mirror.reset(), this.styleMirror.reset(), this.mediaManager.reset()
        }));
        const Kw = new uO([], {
          speed: this.config.speed
        });
        this.service = dW({
          events: ww.map((ww => dw && dw.unpackFn ? dw.unpackFn(ww) : ww)).sort(((ww, dw) => ww.timestamp - dw.timestamp)),
          timer: Kw,
          timeOffset: 0,
          baselineTime: 0,
          lastPlayedEvent: null
        }, {
          getCastFn: this.getCastFn,
          applyEventsSynchronously: this.applyEventsSynchronously,
          emitter: this.emitter
        }), this.service.start(), this.service.subscribe((ww => {
          this.emitter.emit(Qv.StateChange, {
            player: ww
          })
        })), this.speedService = wW(LO({
          id: "speed",
          context: {
            normalSpeed: -1,
            timer: Kw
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
            setSpeed: (ww, dw) => {
              "payload" in dw && ww.timer.setSpeed(dw.payload.speed)
            },
            recordSpeed: eO({
              normalSpeed: ww => ww.timer.speed
            }),
            restoreSpeed: ww => {
              ww.timer.setSpeed(ww.normalSpeed)
            }
          }
        })), this.speedService.start(), this.speedService.subscribe((ww => {
          this.emitter.emit(Qv.StateChange, {
            speed: ww
          })
        })), this.mediaManager = new WW({
          warn: this.warn.bind(this),
          service: this.service,
          speedService: this.speedService,
          emitter: this.emitter,
          getCurrentTime: this.getCurrentTime.bind(this)
        });
        const vw = this.service.state.context.events.find((ww => ww.type === hv.Meta)),
          Ow = this.service.state.context.events.find((ww => ww.type === hv.FullSnapshot));
        if (vw) {
          const {
            width: ww,
            height: dw
          } = vw.data;
          setTimeout((() => {
            this.emitter.emit(Qv.Resize, {
              width: ww,
              height: dw
            })
          }), 0)
        }
        Ow && setTimeout((() => {
          var ww;
          this.firstFullSnapshot || (this.firstFullSnapshot = Ow, this.rebuildFullSnapshot(Ow), null == (ww = this.iframe.contentWindow) || ww.scrollTo(Ow.data.initialOffset))
        }), 1), this.service.state.context.events.find(DW) && this.mouse.classList.add("touch-device")
      }
      get timer() {
        return this.service.state.context.timer
      }
      on(ww, dw) {
        return this.emitter.on(ww, dw), this
      }
      off(ww, dw) {
        return this.emitter.off(ww, dw), this
      }
      setConfig(ww) {
        Object.keys(ww).forEach((dw => {
          ww[dw], this.config[dw] = ww[dw]
        })), this.config.skipInactive || this.backToNormal(), "undefined" !== typeof ww.speed && this.speedService.send({
          type: "SET_SPEED",
          payload: {
            speed: ww.speed
          }
        }), "undefined" !== typeof ww.mouseTail && (!1 === ww.mouseTail ? this.mouseTail && (this.mouseTail.style.display = "none") : (this.mouseTail || (this.mouseTail = document.createElement("canvas"), this.mouseTail.width = Number.parseFloat(this.iframe.width), this.mouseTail.height = Number.parseFloat(this.iframe.height), this.mouseTail.classList.add("replayer-mouse-tail"), this.wrapper.insertBefore(this.mouseTail, this.iframe)), this.mouseTail.style.display = "inherit"))
      }
      getMetaData() {
        const ww = this.service.state.context.events[0],
          dw = this.service.state.context.events[this.service.state.context.events.length - 1];
        return {
          startTime: ww.timestamp,
          endTime: dw.timestamp,
          totalTime: dw.timestamp - ww.timestamp
        }
      }
      getCurrentTime() {
        return this.config.liveMode && this.timer.updateLiveTime(), this.timer.timeOffset + this.getTimeOffset()
      }
      getTimeOffset() {
        const {
          baselineTime: ww,
          events: dw
        } = this.service.state.context;
        return ww - dw[0].timestamp
      }
      getMirror() {
        return this.mirror
      }
      play() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        var dw, xw;
        this.service.state.matches("paused") || this.service.send({
          type: "PAUSE"
        }), this.service.send({
          type: "PLAY",
          payload: {
            timeOffset: ww
          }
        }), null == (xw = null == (dw = this.iframe.contentDocument) ? void 0 : dw.getElementsByTagName("html")[0]) || xw.classList.remove("rrweb-paused"), this.emitter.emit(Qv.Start)
      }
      pause(ww) {
        var dw, xw;
        void 0 === ww && this.service.state.matches("playing") && this.service.send({
          type: "PAUSE"
        }), "number" === typeof ww && (this.play(ww), this.service.send({
          type: "PAUSE"
        })), null == (xw = null == (dw = this.iframe.contentDocument) ? void 0 : dw.getElementsByTagName("html")[0]) || xw.classList.add("rrweb-paused"), this.emitter.emit(Qv.Pause)
      }
      resume() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        this.warn("The 'resume' was deprecated in 1.0. Please use 'play' method which has the same interface."), this.play(ww), this.emitter.emit(Qv.Resume)
      }
      destroy() {
        this.pause(), this.mirror.reset(), this.styleMirror.reset(), this.mediaManager.reset(), this.config.root.removeChild(this.wrapper), this.emitter.emit(Qv.Destroy)
      }
      startLive(ww) {
        this.service.send({
          type: "TO_LIVE",
          payload: {
            baselineTime: ww
          }
        })
      }
      addEvent(ww) {
        const dw = this.config.unpackFn ? this.config.unpackFn(ww) : ww;
        DW(dw) && this.mouse.classList.add("touch-device"), Promise.resolve().then((() => this.service.send({
          type: "ADD_EVENT",
          payload: {
            event: dw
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
        this.cache = ws()
      }
      setupDom() {
        this.wrapper = document.createElement("div"), this.wrapper.classList.add("replayer-wrapper"), this.config.root.appendChild(this.wrapper), this.mouse = document.createElement("div"), this.mouse.classList.add("replayer-mouse"), this.wrapper.appendChild(this.mouse), !1 !== this.config.mouseTail && (this.mouseTail = document.createElement("canvas"), this.mouseTail.classList.add("replayer-mouse-tail"), this.mouseTail.style.display = "inherit", this.wrapper.appendChild(this.mouseTail)), this.config.UNSAFE_replayCanvas ? (this.iframe = document.createElement("iframe"), this.iframe.setAttribute("sandbox", "allow-same-origin allow-scripts"), this.wrapper.appendChild(this.iframe), this.UNSAFE_replayCanvas = !0) : (this.iframe = function(ww) {
          var dw;
          if (!ww.root.isConnected) throw new Error(ds);
          const xw = ww.root.ownerDocument.createElement("iframe");
          for (const [Kw, ow] of Object.entries(ww.iframeAttributes || {})) "sandbox" !== Kw && xw.setAttribute(Kw, ow);
          xw.setAttribute("sandbox", "allow-same-origin"), ww.root.appendChild(xw);
          const sw = xw.contentDocument;
          if (!sw || !xw.contentWindow) throw null == (dw = xw.parentNode) || dw.removeChild(xw), new Error(ds);
          return xs.add(sw), xw
        }({
          root: this.wrapper
        }), this.UNSAFE_replayCanvas = !1), this.iframe.style.display = "none", this.disableInteract(), this.iframe.contentWindow && this.iframe.contentDocument && (qO(this.iframe.contentWindow, this.iframe.contentDocument), Vv(this.iframe.contentWindow))
      }
      rebuildFullSnapshot(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (!this.iframe.contentDocument) return this.warn("Looks like your replayer has been destroyed.");
        Object.keys(this.legacy_missingNodeRetryMap).length && this.warn("Found unresolved missing node map", this.legacy_missingNodeRetryMap), this.legacy_missingNodeRetryMap = {};
        const xw = [],
          sw = new Set,
          Kw = (dw, Kw) => {
            if ("DIALOG" === dw.nodeName && sw.add(dw), this.collectIframeAndAttachDocument(xw, dw), this.mediaManager.isSupportedMediaElement(dw)) {
              const {
                events: xw
              } = this.service.state.context;
              this.mediaManager.addMediaElements(dw, ww.timestamp - xw[0].timestamp, this.mirror)
            }
            for (const ww of this.config.plugins || []) ww.onBuild && ww.onBuild(dw, {
              id: Kw,
              replayer: this
            })
          };
        this.usingVirtualDom && (this.virtualDom.destroyTree(), this.usingVirtualDom = !1), this.mirror.reset(), Os(ww.data.node, {
          doc: this.iframe.contentDocument,
          afterAppend: Kw,
          cache: this.cache,
          mirror: this.mirror,
          UNSAFE_allowUnprotectedRebuild: this.UNSAFE_replayCanvas
        }), Kw(this.iframe.contentDocument, ww.data.node.id);
        for (const {
            mutationInQueue: Ow,
            builtNode: Ww
          }
          of xw) this.attachDocumentToIframe(Ow, Ww), this.newDocumentQueue = this.newDocumentQueue.filter((ww => ww !== Ow));
        const {
          documentElement: ow,
          head: vw
        } = this.iframe.contentDocument;
        this.insertStyleRules(ow, vw), sw.forEach((ww => SW(ww))), this.service.state.matches("playing") || this.iframe.contentDocument.getElementsByTagName("html")[0].classList.add("rrweb-paused"), this.emitter.emit(Qv.FullsnapshotRebuilded, ww), dw || this.waitForStylesheetLoad(), this.config.UNSAFE_replayCanvas && this.preloadAllImages()
      }
      insertStyleRules(ww, dw) {
        var xw;
        const sw = (Kw = this.config.blockClass, [`.${Kw} { background: currentColor }`, "noscript { display: none !important; }"]).concat(this.config.insertStyleRules);
        var Kw;
        if (this.config.pauseAnimation && sw.push("html.rrweb-paused *, html.rrweb-paused *:before, html.rrweb-paused *:after { animation-play-state: paused !important; }"), sw.length)
          if (this.usingVirtualDom) {
            const xw = this.virtualDom.createElement("style");
            this.virtualDom.mirror.add(xw, eo(xw, this.virtualDom.unserializedId)), ww.insertBefore(xw, dw), xw.rules.push({
              source: qv.StyleSheetRule,
              adds: sw.map(((ww, dw) => ({
                rule: ww,
                index: dw
              })))
            })
          } else {
            const Kw = document.createElement("style");
            ww.insertBefore(Kw, dw);
            for (let ww = 0; ww < sw.length; ww++) null == (xw = Kw.sheet) || xw.insertRule(sw[ww], ww)
          }
      }
      attachDocumentToIframe(ww, dw) {
        const xw = this.usingVirtualDom ? this.virtualDom.mirror : this.mirror,
          sw = [],
          Kw = new Set,
          ow = (ww, ow) => {
            "DIALOG" === ww.nodeName && Kw.add(ww), this.collectIframeAndAttachDocument(sw, ww);
            const vw = xw.getMeta(ww);
            if ((null == vw ? void 0 : vw.type) === Rv.Element && "HTML" === (null == vw ? void 0 : vw.tagName.toUpperCase())) {
              const {
                documentElement: ww,
                head: xw
              } = dw.contentDocument;
              this.insertStyleRules(ww, xw)
            }
            if (!this.usingVirtualDom)
              for (const dw of this.config.plugins || []) dw.onBuild && dw.onBuild(ww, {
                id: ow,
                replayer: this
              })
          };
        vs(ww.node, {
          doc: dw.contentDocument,
          mirror: xw,
          hackCss: !0,
          skipChild: !1,
          afterAppend: ow,
          cache: this.cache
        }), ow(dw.contentDocument, ww.node.id);
        for (const {
            mutationInQueue: vw,
            builtNode: Ow
          }
          of sw) this.attachDocumentToIframe(vw, Ow), this.newDocumentQueue = this.newDocumentQueue.filter((ww => ww !== vw));
        Kw.forEach((ww => SW(ww)))
      }
      collectIframeAndAttachDocument(ww, dw) {
        if (Pv(dw, this.mirror)) {
          const xw = this.newDocumentQueue.find((ww => ww.parentId === this.mirror.getId(dw)));
          xw && ww.push({
            mutationInQueue: xw,
            builtNode: dw
          })
        }
      }
      waitForStylesheetLoad() {
        var ww;
        const dw = null == (ww = this.iframe.contentDocument) ? void 0 : ww.head;
        if (dw) {
          const ww = new Set;
          let xw, sw = this.service.state;
          const Kw = () => {
            sw = this.service.state
          };
          this.emitter.on(Qv.Start, Kw), this.emitter.on(Qv.Pause, Kw);
          const ow = () => {
            this.emitter.off(Qv.Start, Kw), this.emitter.off(Qv.Pause, Kw)
          };
          dw.querySelectorAll('link[rel="stylesheet"]').forEach((dw => {
            dw.sheet || (ww.add(dw), dw.addEventListener("load", (() => {
              ww.delete(dw), 0 === ww.size && -1 !== xw && (sw.matches("playing") && this.play(this.getCurrentTime()), this.emitter.emit(Qv.LoadStylesheetEnd), xw && clearTimeout(xw), ow())
            })))
          })), ww.size > 0 && (this.service.send({
            type: "PAUSE"
          }), this.emitter.emit(Qv.LoadStylesheetStart), xw = setTimeout((() => {
            sw.matches("playing") && this.play(this.getCurrentTime()), xw = -1, ow()
          }), this.config.loadTimeout))
        }
      }
      async preloadAllImages() {
        const ww = [];
        for (const dw of this.service.state.context.events)
          if (dw.type === hv.IncrementalSnapshot && dw.data.source === qv.CanvasMutation) {
            ww.push(this.deserializeAndPreloadCanvasEvents(dw.data, dw));
            ("commands" in dw.data ? dw.data.commands : [dw.data]).forEach((ww => {
              this.preloadImages(ww, dw)
            }))
          } return Promise.all(ww)
      }
      preloadImages(ww, dw) {
        if ("drawImage" === ww.property && "string" === typeof ww.args[0] && !this.imageMap.has(dw)) {
          const ww = document.createElement("canvas"),
            dw = ww.getContext("2d"),
            xw = null == dw ? void 0 : dw.createImageData(ww.width, ww.height);
          null == dw || dw.putImageData(xw, 0, 0)
        }
      }
      async deserializeAndPreloadCanvasEvents(ww, dw) {
        if (!this.canvasEventMap.has(dw)) {
          const xw = {
            isUnchanged: !0
          };
          if ("commands" in ww) {
            const sw = await Promise.all(ww.commands.map((async ww => {
              const dw = await Promise.all(ww.args.map(KW(this.imageMap, null, xw)));
              return {
                ...ww,
                args: dw
              }
            })));
            !1 === xw.isUnchanged && this.canvasEventMap.set(dw, {
              ...ww,
              commands: sw
            })
          } else {
            const sw = await Promise.all(ww.args.map(KW(this.imageMap, null, xw)));
            !1 === xw.isUnchanged && this.canvasEventMap.set(dw, {
              ...ww,
              args: sw
            })
          }
        }
      }
      applyIncremental(ww, dw) {
        var xw, sw, Kw;
        const {
          data: ow
        } = ww;
        switch (ow.source) {
          case qv.Mutation:
            try {
              this.applyMutation(ow, dw)
            } catch (vw) {
              this.warn(`Exception in mutation ${vw.message||vw}`, ow)
            }
            break;
          case qv.Drag:
          case qv.TouchMove:
          case qv.MouseMove:
            if (dw) {
              const ww = ow.positions[ow.positions.length - 1];
              this.mousePos = {
                x: ww.x,
                y: ww.y,
                id: ww.id,
                debugData: ow
              }
            } else ow.positions.forEach((xw => {
              const sw = {
                doAction: () => {
                  this.moveAndHover(xw.x, xw.y, xw.id, dw, ow)
                },
                delay: xw.timeOffset + ww.timestamp - this.service.state.context.baselineTime
              };
              this.timer.addAction(sw)
            })), this.timer.addAction({
              doAction() {},
              delay: ww.delay - (null == (xw = ow.positions[0]) ? void 0 : xw.timeOffset)
            });
            break;
          case qv.MouseInteraction: {
            if (-1 === ow.id) break;
            const ww = new Event(Tw(uv[ow.type])),
              xw = this.mirror.getNode(ow.id);
            if (!xw) return this.debugNodeNotFound(ow, ow.id);
            this.emitter.emit(Qv.MouseInteraction, {
              type: ow.type,
              target: xw
            });
            const {
              triggerFocus: sw
            } = this.config;
            switch (ow.type) {
              case uv.Blur:
                "blur" in xw && xw.blur();
                break;
              case uv.Focus:
                sw && xw.focus && xw.focus({
                  preventScroll: !0
                });
                break;
              case uv.Click:
              case uv.TouchStart:
              case uv.TouchEnd:
              case uv.MouseDown:
              case uv.MouseUp:
                dw ? (ow.type === uv.TouchStart ? this.touchActive = !0 : ow.type === uv.TouchEnd && (this.touchActive = !1), ow.type === uv.MouseDown ? this.lastMouseDownEvent = [xw, ww] : ow.type === uv.MouseUp && (this.lastMouseDownEvent = null), this.mousePos = {
                  x: ow.x || 0,
                  y: ow.y || 0,
                  id: ow.id,
                  debugData: ow
                }) : (ow.type === uv.TouchStart && (this.tailPositions.length = 0), this.moveAndHover(ow.x || 0, ow.y || 0, ow.id, dw, ow), ow.type === uv.Click ? (this.mouse.classList.remove("active"), this.mouse.offsetWidth, this.mouse.classList.add("active")) : ow.type === uv.TouchStart ? (this.mouse.offsetWidth, this.mouse.classList.add("touch-active")) : ow.type === uv.TouchEnd ? this.mouse.classList.remove("touch-active") : xw.dispatchEvent(ww));
                break;
              case uv.TouchCancel:
                dw ? this.touchActive = !1 : this.mouse.classList.remove("touch-active");
                break;
              default:
                xw.dispatchEvent(ww)
            }
            break
          }
          case qv.Scroll:
            if (-1 === ow.id) break;
            if (this.usingVirtualDom) {
              const ww = this.virtualDom.mirror.getNode(ow.id);
              if (!ww) return this.debugNodeNotFound(ow, ow.id);
              ww.scrollData = ow;
              break
            }
            this.applyScroll(ow, dw);
            break;
          case qv.ViewportResize:
            this.emitter.emit(Qv.Resize, {
              width: ow.width,
              height: ow.height
            });
            break;
          case qv.Input:
            if (-1 === ow.id) break;
            if (this.usingVirtualDom) {
              const ww = this.virtualDom.mirror.getNode(ow.id);
              if (!ww) return this.debugNodeNotFound(ow, ow.id);
              ww.inputData = ow;
              break
            }
            this.applyInput(ow);
            break;
          case qv.MediaInteraction: {
            const dw = this.usingVirtualDom ? this.virtualDom.mirror.getNode(ow.id) : this.mirror.getNode(ow.id);
            if (!dw) return this.debugNodeNotFound(ow, ow.id);
            const xw = dw,
              {
                events: sw
              } = this.service.state.context;
            this.mediaManager.mediaMutation({
              target: xw,
              timeOffset: ww.timestamp - sw[0].timestamp,
              mutation: ow
            });
            break
          }
          case qv.StyleSheetRule:
          case qv.StyleDeclaration:
            this.usingVirtualDom ? ow.styleId ? this.constructedStyleMutations.push(ow) : ow.id && (null == (sw = this.virtualDom.mirror.getNode(ow.id)) || sw.rules.push(ow)) : this.applyStyleSheetMutation(ow);
            break;
          case qv.CanvasMutation:
            if (!this.config.UNSAFE_replayCanvas) return;
            if (this.usingVirtualDom) {
              const dw = this.virtualDom.mirror.getNode(ow.id);
              if (!dw) return this.debugNodeNotFound(ow, ow.id);
              dw.canvasMutations.push({
                event: ww,
                mutation: ow
              })
            } else {
              const dw = this.mirror.getNode(ow.id);
              if (!dw) return this.debugNodeNotFound(ow, ow.id);
              OW({
                event: ww,
                mutation: ow,
                target: dw,
                imageMap: this.imageMap,
                canvasEventMap: this.canvasEventMap,
                errorHandler: this.warnCanvasMutationFailed.bind(this)
              })
            }
            break;
          case qv.Font:
            try {
              const ww = new FontFace(ow.family, ow.buffer ? new Uint8Array(JSON.parse(ow.fontSource)) : ow.fontSource, ow.descriptors);
              null == (Kw = this.iframe.contentDocument) || Kw.fonts.add(ww)
            } catch (vw) {
              this.warn(vw)
            }
            break;
          case qv.Selection:
            if (dw) {
              this.lastSelectionData = ow;
              break
            }
            this.applySelection(ow);
            break;
          case qv.AdoptedStyleSheet:
            this.usingVirtualDom ? this.adoptedStyleSheets.push(ow) : this.applyAdoptedStyleSheet(ow)
        }
      }
      applyMutation(ww, dw) {
        if (this.config.useVirtualDom && !this.usingVirtualDom && dw && (this.usingVirtualDom = !0, Ro(this.iframe.contentDocument, this.mirror, this.virtualDom), Object.keys(this.legacy_missingNodeRetryMap).length))
          for (const Ww in this.legacy_missingNodeRetryMap) try {
            const ww = this.legacy_missingNodeRetryMap[Ww],
              dw = Qo(ww.node, this.virtualDom, this.mirror);
            dw && (ww.node = dw)
          } catch (Ow) {
            this.warn(Ow)
          }
        const xw = this.usingVirtualDom ? this.virtualDom.mirror : this.mirror;
        ww.removes = ww.removes.filter((dw => !!xw.getNode(dw.id) || (this.warnNodeNotFound(ww, dw.id), !1))), ww.removes.forEach((dw => {
          var sw;
          const Kw = xw.getNode(dw.id);
          if (!Kw) return;
          let ow = xw.getNode(dw.parentId);
          if (!ow) return this.warnNodeNotFound(ww, dw.parentId);
          if (dw.isShadow && fv(ow) && (ow = ow.shadowRoot), xw.removeNodeFromMap(Kw), ow) try {
            ow.removeChild(Kw), this.usingVirtualDom && "#text" === Kw.nodeName && "STYLE" === ow.nodeName && (null == (sw = ow.rules) ? void 0 : sw.length) > 0 && (ow.rules = [])
          } catch (Ow) {
            if (!(Ow instanceof DOMException)) throw Ow;
            this.warn("parent could not remove child in mutation", ow, Kw, ww)
          }
        }));
        const sw = {
            ...this.legacy_missingNodeRetryMap
          },
          Kw = [],
          ow = ww => {
            var dw, ow;
            if (!this.iframe.contentDocument) return this.warn("Looks like your replayer has been destroyed.");
            let vw = xw.getNode(ww.parentId);
            if (!vw) return ww.node.type === Rv.Document ? this.newDocumentQueue.push(ww) : Kw.push(ww);
            ww.node.isShadow && (fv(vw) || vw.attachShadow({
              mode: "open"
            }), vw = vw.shadowRoot);
            let Ow = null,
              Ww = null;
            if (ww.previousId && (Ow = xw.getNode(ww.previousId)), ww.nextId && (Ww = xw.getNode(ww.nextId)), (ww => {
                let dw = null;
                return ww.nextId && (dw = xw.getNode(ww.nextId)), null !== ww.nextId && void 0 !== ww.nextId && -1 !== ww.nextId && !dw
              })(ww)) return Kw.push(ww);
            if (ww.node.rootId && !xw.getNode(ww.node.rootId)) return;
            const Sw = ww.node.rootId ? xw.getNode(ww.node.rootId) : this.usingVirtualDom ? this.virtualDom : this.iframe.contentDocument;
            if (Pv(vw, xw)) return void this.attachDocumentToIframe(ww, vw);
            const Cw = (ww, dw) => {
                if (!this.usingVirtualDom) {
                  SW(ww);
                  for (const xw of this.config.plugins || []) xw.onBuild && xw.onBuild(ww, {
                    id: dw,
                    replayer: this
                  })
                }
              },
              Hw = vs(ww.node, {
                doc: Sw,
                mirror: xw,
                skipChild: !0,
                hackCss: !0,
                cache: this.cache,
                afterAppend: Cw
              });
            if (-1 === ww.previousId || -1 === ww.nextId) return void(sw[ww.node.id] = {
              node: Hw,
              mutation: ww
            });
            const bw = xw.getMeta(vw);
            if (bw && bw.type === Rv.Element && ww.node.type === Rv.Text) {
              const ww = Array.isArray(vw.childNodes) ? vw.childNodes : Array.from(vw.childNodes);
              if ("textarea" === bw.tagName)
                for (const dw of ww) dw.nodeType === vw.TEXT_NODE && vw.removeChild(dw);
              else if ("style" === bw.tagName && 1 === ww.length)
                for (const dw of ww) dw.nodeType !== vw.TEXT_NODE || xw.hasNode(dw) || (Hw.textContent = dw.textContent, vw.removeChild(dw))
            } else if ((null == bw ? void 0 : bw.type) === Rv.Document) {
              const xw = vw;
              ww.node.type === Rv.DocumentType && (null == (dw = xw.childNodes[0]) ? void 0 : dw.nodeType) === Node.DOCUMENT_TYPE_NODE && xw.removeChild(xw.childNodes[0]), "HTML" === Hw.nodeName && xw.documentElement && xw.removeChild(xw.documentElement)
            }
            if (Ow && Ow.nextSibling && Ow.nextSibling.parentNode ? vw.insertBefore(Hw, Ow.nextSibling) : Ww && Ww.parentNode ? vw.contains(Ww) ? vw.insertBefore(Hw, Ww) : vw.insertBefore(Hw, null) : vw.appendChild(Hw), Cw(Hw, ww.node.id), this.usingVirtualDom && "#text" === Hw.nodeName && "STYLE" === vw.nodeName && (null == (ow = vw.rules) ? void 0 : ow.length) > 0 && (vw.rules = []), Pv(Hw, this.mirror)) {
              const ww = this.mirror.getId(Hw),
                dw = this.newDocumentQueue.find((dw => dw.parentId === ww));
              dw && (this.attachDocumentToIframe(dw, Hw), this.newDocumentQueue = this.newDocumentQueue.filter((ww => ww !== dw)))
            }(ww.previousId || ww.nextId) && this.legacy_resolveMissingNode(sw, vw, Hw, ww)
          };
        ww.adds.forEach((ww => {
          ow(ww)
        }));
        const vw = Date.now();
        for (; Kw.length;) {
          const ww = Iv(Kw);
          if (Kw.length = 0, Date.now() - vw > 500) {
            this.warn("Timeout in the loop, please check the resolve tree data:", ww);
            break
          }
          for (const dw of ww) {
            xw.getNode(dw.value.parentId) ? Nv(dw, (ww => {
              ow(ww)
            })) : this.debug("Drop resolve tree since there is no parent for the root node.", dw)
          }
        }
        Object.keys(sw).length && Object.assign(this.legacy_missingNodeRetryMap, sw), Tv(ww.texts).forEach((dw => {
          var sw;
          const Kw = xw.getNode(dw.id);
          if (!Kw) {
            if (ww.removes.find((ww => ww.id === dw.id))) return;
            return this.warnNodeNotFound(ww, dw.id)
          }
          const ow = Kw.parentElement;
          if (dw.value && ow && "STYLE" === ow.tagName ? Kw.textContent = gx(dw.value, this.cache) : Kw.textContent = dw.value, this.usingVirtualDom) {
            const ww = Kw.parentNode;
            (null == (sw = null == ww ? void 0 : ww.rules) ? void 0 : sw.length) > 0 && (ww.rules = [])
          }
        })), ww.attributes.forEach((dw => {
          var sw;
          const Kw = xw.getNode(dw.id);
          if (!Kw) {
            if (ww.removes.find((ww => ww.id === dw.id))) return;
            return this.warnNodeNotFound(ww, dw.id)
          }
          for (const ww in dw.attributes)
            if ("string" === typeof ww) {
              const vw = dw.attributes[ww];
              if (null === vw) Kw.removeAttribute(ww), "open" === ww && CW(Kw, dw);
              else if ("string" === typeof vw) try {
                if ("_cssText" === ww && ("LINK" === Kw.nodeName || "STYLE" === Kw.nodeName)) try {
                  const ww = xw.getMeta(Kw),
                    sw = vs({
                      ...ww,
                      attributes: {
                        ...ww.attributes,
                        ...dw.attributes
                      }
                    }, {
                      doc: Kw.ownerDocument,
                      mirror: xw,
                      skipChild: !0,
                      hackCss: !0,
                      cache: this.cache
                    });
                  Object.assign(ww.attributes, dw.attributes);
                  const ow = Kw.nextSibling,
                    vw = Kw.parentNode;
                  if (sw && vw) {
                    vw.removeChild(Kw), vw.insertBefore(sw, ow), xw.replace(dw.id, sw);
                    break
                  }
                } catch (ow) {}
                if ("value" === ww && "TEXTAREA" === Kw.nodeName) {
                  const ww = Kw;
                  ww.childNodes.forEach((dw => ww.removeChild(dw)));
                  const dw = null == (sw = Kw.ownerDocument) ? void 0 : sw.createTextNode(vw);
                  dw && ww.appendChild(dw)
                } else Kw.setAttribute(ww, vw);
                "rr_open_mode" === ww && "DIALOG" === Kw.nodeName && SW(Kw, dw)
              } catch (Ow) {
                this.warn("An error occurred may due to the checkout feature.", Ow)
              } else if ("style" === ww) {
                const ww = vw,
                  dw = Kw;
                for (const xw in ww)
                  if (!1 === ww[xw]) dw.style.removeProperty(xw);
                  else if (ww[xw] instanceof Array) {
                  const sw = ww[xw];
                  dw.style.setProperty(xw, sw[0], sw[1])
                } else {
                  const sw = ww[xw];
                  dw.style.setProperty(xw, sw)
                }
              }
            }
        }))
      }
      applyScroll(ww, dw) {
        var xw, sw;
        const Kw = this.mirror.getNode(ww.id);
        if (!Kw) return this.debugNodeNotFound(ww, ww.id);
        const ow = this.mirror.getMeta(Kw);
        if (Kw === this.iframe.contentDocument) null == (xw = this.iframe.contentWindow) || xw.scrollTo({
          top: ww.y,
          left: ww.x,
          behavior: dw ? "auto" : "smooth"
        });
        else if ((null == ow ? void 0 : ow.type) === Rv.Document) null == (sw = Kw.defaultView) || sw.scrollTo({
          top: ww.y,
          left: ww.x,
          behavior: dw ? "auto" : "smooth"
        });
        else try {
          Kw.scrollTo({
            top: ww.y,
            left: ww.x,
            behavior: dw ? "auto" : "smooth"
          })
        } catch (vw) {}
      }
      applyInput(ww) {
        const dw = this.mirror.getNode(ww.id);
        if (!dw) return this.debugNodeNotFound(ww, ww.id);
        try {
          dw.checked = ww.isChecked, dw.value = ww.text
        } catch (xw) {}
      }
      applySelection(ww) {
        try {
          const dw = new Set,
            xw = ww.Fb.map((ww => {
              let {
                start: xw,
                startOffset: sw,
                end: Kw,
                endOffset: ow
              } = ww;
              const vw = this.mirror.getNode(xw),
                Ow = this.mirror.getNode(Kw);
              if (!vw || !Ow) return;
              const Ww = new Range;
              Ww.setStart(vw, sw), Ww.setEnd(Ow, ow);
              const Sw = vw.ownerDocument,
                Cw = null == Sw ? void 0 : Sw.getSelection();
              return Cw && dw.add(Cw), {
                range: Ww,
                selection: Cw
              }
            }));
          dw.forEach((ww => ww.removeAllRanges())), xw.forEach((ww => {
            var dw;
            return ww && (null == (dw = ww.selection) ? void 0 : dw.addRange(ww.range))
          }))
        } catch (dw) {}
      }
      applyStyleSheetMutation(ww) {
        var dw;
        let xw = null;
        ww.styleId ? xw = this.styleMirror.getStyle(ww.styleId) : ww.id && (xw = (null == (dw = this.mirror.getNode(ww.id)) ? void 0 : dw.sheet) || null), xw && (ww.source === qv.StyleSheetRule ? this.applyStyleSheetRule(ww, xw) : ww.source === qv.StyleDeclaration && this.applyStyleDeclaration(ww, xw))
      }
      applyStyleSheetRule(ww, dw) {
        var xw, sw, Kw, ow;
        if (null == (xw = ww.adds) || xw.forEach((ww => {
            let {
              rule: xw,
              index: sw
            } = ww;
            try {
              if (Array.isArray(sw)) {
                const {
                  positions: ww,
                  index: Kw
                } = pv(sw), ow = Jv(dw.cssRules, ww);
                null == ow || ow.insertRule(xw, Kw)
              } else {
                const ww = void 0 === sw ? void 0 : Math.min(sw, dw.cssRules.length);
                null == dw || dw.insertRule(xw, ww)
              }
            } catch (Kw) {}
          })), null == (sw = ww.removes) || sw.forEach((ww => {
            let {
              index: xw
            } = ww;
            try {
              if (Array.isArray(xw)) {
                const {
                  positions: ww,
                  index: sw
                } = pv(xw), Kw = Jv(dw.cssRules, ww);
                null == Kw || Kw.deleteRule(sw || 0)
              } else null == dw || dw.deleteRule(xw)
            } catch (sw) {}
          })), "string" === typeof ww.replace) try {
          null == (Kw = dw.replace) || Kw.call(dw, ww.replace)
        } catch (vw) {}
        if ("string" === typeof ww.replaceSync) try {
          null == (ow = dw.replaceSync) || ow.call(dw, ww.replaceSync)
        } catch (vw) {}
      }
      applyStyleDeclaration(ww, dw) {
        if (ww.set) {
          const xw = Jv(dw.rules, ww.index);
          (null == xw ? void 0 : xw.style) && xw.style.setProperty(ww.set.property, ww.set.value, ww.set.priority)
        }
        if (ww.remove) {
          const xw = Jv(dw.rules, ww.index);
          (null == xw ? void 0 : xw.style) && xw.style.removeProperty(ww.remove.property)
        }
      }
      applyAdoptedStyleSheet(ww) {
        var dw;
        const xw = this.mirror.getNode(ww.id);
        if (!xw) return;
        null == (dw = ww.styles) || dw.forEach((ww => {
          var dw;
          let sw = null,
            Kw = null;
          if (fv(xw) ? Kw = (null == (dw = xw.ownerDocument) ? void 0 : dw.defaultView) || null : "#document" === xw.nodeName && (Kw = xw.defaultView), Kw) try {
            sw = new Kw.CSSStyleSheet, this.styleMirror.add(sw, ww.styleId), this.applyStyleSheetRule({
              source: qv.StyleSheetRule,
              adds: ww.rules
            }, sw)
          } catch (ow) {}
        }));
        let sw = 0;
        const Kw = (ww, dw) => {
          const xw = dw.map((ww => this.styleMirror.getStyle(ww))).filter((ww => null !== ww));
          fv(ww) ? ww.shadowRoot.adoptedStyleSheets = xw : "#document" === ww.nodeName && (ww.adoptedStyleSheets = xw), xw.length !== dw.length && sw < 10 && (setTimeout((() => Kw(ww, dw)), 0 + 100 * sw), sw++)
        };
        Kw(xw, ww.styleIds)
      }
      legacy_resolveMissingNode(ww, dw, xw, sw) {
        const {
          previousId: Kw,
          nextId: ow
        } = sw, vw = Kw && ww[Kw], Ow = ow && ww[ow];
        if (vw) {
          const {
            node: sw,
            mutation: Kw
          } = vw;
          dw.insertBefore(sw, xw), delete ww[Kw.node.id], delete this.legacy_missingNodeRetryMap[Kw.node.id], (Kw.previousId || Kw.nextId) && this.legacy_resolveMissingNode(ww, dw, sw, Kw)
        }
        if (Ow) {
          const {
            node: sw,
            mutation: Kw
          } = Ow;
          dw.insertBefore(sw, xw.nextSibling), delete ww[Kw.node.id], delete this.legacy_missingNodeRetryMap[Kw.node.id], (Kw.previousId || Kw.nextId) && this.legacy_resolveMissingNode(ww, dw, sw, Kw)
        }
      }
      moveAndHover(ww, dw, xw, sw, Kw) {
        const ow = this.mirror.getNode(xw);
        if (!ow) return this.debugNodeNotFound(Kw, xw);
        const vw = Ev(ow, this.iframe),
          Ow = ww * vw.absoluteScale + vw.x,
          Ww = dw * vw.absoluteScale + vw.y;
        this.mouse.style.left = `${Ow}px`, this.mouse.style.top = `${Ww}px`, sw || this.drawMouseTail({
          x: Ow,
          y: Ww
        }), this.hoverElements(ow)
      }
      drawMouseTail(ww) {
        if (!this.mouseTail) return;
        const {
          lineCap: dw,
          lineWidth: xw,
          strokeStyle: sw,
          duration: Kw
        } = !0 === this.config.mouseTail ? mW : Object.assign({}, mW, this.config.mouseTail), ow = () => {
          if (!this.mouseTail) return;
          const ww = this.mouseTail.getContext("2d");
          ww && this.tailPositions.length && (ww.clearRect(0, 0, this.mouseTail.width, this.mouseTail.height), ww.beginPath(), ww.lineWidth = xw, ww.lineCap = dw, ww.strokeStyle = sw, ww.moveTo(this.tailPositions[0].x, this.tailPositions[0].y), this.tailPositions.forEach((dw => ww.lineTo(dw.x, dw.y))), ww.stroke())
        };
        this.tailPositions.push(ww), ow(), setTimeout((() => {
          this.tailPositions = this.tailPositions.filter((dw => dw !== ww)), ow()
        }), Kw / this.speedService.state.context.timer.speed)
      }
      hoverElements(ww) {
        var dw;
        null == (dw = this.lastHoveredRootNode || this.iframe.contentDocument) || dw.querySelectorAll(".\\:hover").forEach((ww => {
          ww.classList.remove(":hover")
        })), this.lastHoveredRootNode = ww.getRootNode();
        let xw = ww;
        for (; xw;) xw.classList && xw.classList.add(":hover"), xw = xw.parentElement
      }
      isUserInteraction(ww) {
        return ww.type === hv.IncrementalSnapshot && (ww.data.source > qv.Mutation && ww.data.source <= qv.Input)
      }
      backToNormal() {
        this.nextUserInteractionEvent = null, this.speedService.state.matches("normal") || (this.speedService.send({
          type: "BACK_TO_NORMAL"
        }), this.emitter.emit(Qv.SkipEnd, {
          speed: this.speedService.state.context.normalSpeed
        }))
      }
      warnNodeNotFound(ww, dw) {
        this.warn(`Node with id '${dw}' not found. `, ww)
      }
      warnCanvasMutationFailed(ww, dw) {
        this.warn("Has error on canvas update", dw, "canvas mutation:", ww)
      }
      debugNodeNotFound(ww, dw) {
        this.debug(`Node with id '${dw}' not found. `, ww)
      }
      warn() {
        if (this.config.showWarning) {
          for (var ww = arguments.length, dw = new Array(ww), xw = 0; xw < ww; xw++) dw[xw] = arguments[xw];
          this.config.logger.warn(bW, ...dw)
        }
      }
      debug() {
        if (this.config.showDebug) {
          for (var ww = arguments.length, dw = new Array(ww), xw = 0; xw < ww; xw++) dw[xw] = arguments[xw];
          this.config.logger.log(bW, ...dw)
        }
      }
    }
    const {
      addCustomEvent: tW
    } = hO, {
      freezePage: cW
    } = hO, {
      takeFullSnapshot: MW
    } = hO
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);