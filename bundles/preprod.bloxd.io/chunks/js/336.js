/*! For license information please see n07lhx.336.69ce91c0.chunk.js.LICENSE.txt */
export const id = 336;
export const ids = [336];
export const modules = {
  43890: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => vx,
      h: () => Sx,
      k: () => ux,
      m: () => dJ
    });
    var Qk, hk = Object.defineProperty,
      ck = (kk, mk, Gk) => ((kk, mk, Gk) => mk in kk ? hk(kk, mk, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: Gk
      }) : kk[mk] = Gk)(kk, "symbol" !== typeof mk ? mk + "" : mk, Gk),
      xk = Object.defineProperty,
      Hk = (kk, mk, Gk) => ((kk, mk, Gk) => mk in kk ? xk(kk, mk, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: Gk
      }) : kk[mk] = Gk)(kk, "symbol" !== typeof mk ? mk + "" : mk, Gk),
      Jk = (kk => (kk[kk.Document = 0] = "Document", kk[kk.DocumentType = 1] = "DocumentType", kk[kk.Element = 2] = "Element", kk[kk.Text = 3] = "Text", kk[kk.CDATA = 4] = "CDATA", kk[kk.Comment = 5] = "Comment", kk))(Jk || {});
    const dk = {
        Node: ["childNodes", "parentNode", "parentElement", "textContent", "ownerDocument", "firstChild", "lastChild", "nextSibling", "previousSibling"],
        ShadowRoot: ["host", "styleSheets"],
        Element: ["shadowRoot", "querySelector", "querySelectorAll"],
        MutationObserver: []
      },
      Zk = {
        Node: ["contains", "getRootNode"],
        ShadowRoot: ["getSelection"],
        Element: [],
        MutationObserver: ["constructor"]
      },
      jk = {},
      Mk = {};

    function nk(kk) {
      if (jk[kk]) return jk[kk];
      const mk = globalThis[kk],
        Gk = mk.prototype,
        Qk = kk in dk ? dk[kk] : void 0,
        hk = Boolean(Qk && Qk.every((kk => {
          var mk, Qk;
          return Boolean(null == (Qk = null == (mk = Object.getOwnPropertyDescriptor(Gk, kk)) ? void 0 : mk.get) ? void 0 : Qk.toString().includes("[native code]"))
        }))),
        ck = kk in Zk ? Zk[kk] : void 0,
        xk = Boolean(ck && ck.every((kk => {
          var mk;
          return "function" === typeof Gk[kk] && (null == (mk = Gk[kk]) ? void 0 : mk.toString().includes("[native code]"))
        })));
      if (hk && xk && !globalThis.Zone) return jk[kk] = mk.prototype, mk.prototype;
      try {
        const Qk = document.createElement("iframe");
        Qk.style.display = "none", document.body.appendChild(Qk);
        const hk = Qk.contentWindow;
        if (!hk) return mk.prototype;
        const ck = hk[kk].prototype;
        if (!ck) return Qk.remove(), Gk;
        const xk = navigator.userAgent;
        return xk.includes("Safari") && !xk.includes("Chrome") ? (Qk.classList.add("rr-block"), Qk.setAttribute("__rrwebUntaintedMutationObserver", ""), Mk[kk] = () => Qk.remove()) : Qk.remove(), jk[kk] = ck
      } catch {
        return Gk
      }
    }
    const ek = {};

    function Xk(kk, mk, Gk) {
      var Qk, hk;
      const ck = null == (Qk = ek[kk]) ? void 0 : Qk[Gk];
      if (ck) return ck.call(mk);
      const xk = nk(kk),
        Hk = null == (hk = Object.getOwnPropertyDescriptor(xk, Gk)) ? void 0 : hk.get;
      return Hk ? ((ek[kk] || (ek[kk] = {}))[Gk] = Hk, Hk.call(mk)) : mk[Gk]
    }
    const Uk = {};

    function gk(kk, mk, Gk) {
      const Qk = `${kk}.${String(Gk)}`;
      if (Uk[Qk]) return Uk[Qk].bind(mk);
      const hk = nk(kk)[Gk];
      return "function" !== typeof hk ? mk[Gk] : (Uk[Qk] = hk, hk.bind(mk))
    }
    let lk = Date.now;
    /[1-9][0-9]{12}/.test(Date.now().toString()) || (lk = () => (new Date).getTime());
    const pk = {
      ownerDocument: function(kk) {
        return Xk("Node", kk, "ownerDocument")
      },
      childNodes: function(kk) {
        return Xk("Node", kk, "childNodes")
      },
      parentNode: function(kk) {
        return Xk("Node", kk, "parentNode")
      },
      parentElement: function(kk) {
        return Xk("Node", kk, "parentElement")
      },
      textContent: function(kk) {
        return Xk("Node", kk, "textContent")
      },
      firstChild: function(kk) {
        return Xk("Node", kk, "firstChild")
      },
      lastChild: function(kk) {
        return Xk("Node", kk, "lastChild")
      },
      nextSibling: function(kk) {
        return Xk("Node", kk, "nextSibling")
      },
      previousSibling: function(kk) {
        return Xk("Node", kk, "previousSibling")
      },
      contains: function(kk, mk) {
        return gk("Node", kk, "contains")(mk)
      },
      getRootNode: function(kk) {
        return gk("Node", kk, "getRootNode")()
      },
      host: function(kk) {
        return kk && "host" in kk ? Xk("ShadowRoot", kk, "host") : null
      },
      styleSheets: function(kk) {
        return kk.styleSheets
      },
      shadowRoot: function(kk) {
        return kk && "shadowRoot" in kk ? Xk("Element", kk, "shadowRoot") : null
      },
      querySelector: function(kk, mk) {
        return Xk("Element", kk, "querySelector")(mk)
      },
      querySelectorAll: function(kk, mk) {
        return Xk("Element", kk, "querySelectorAll")(mk)
      },
      nowTimestamp: lk,
      mutationObserverCtor: function() {
        return [nk("MutationObserver").constructor, Mk.MutationObserver ?? (() => {})]
      },
      patch: function(kk, mk, Gk) {
        try {
          if (!(mk in kk)) return () => {};
          const Qk = kk[mk],
            hk = Gk(Qk);
          return "function" === typeof hk && (hk.prototype = hk.prototype || {}, Object.defineProperties(hk, {
            __rrweb_original__: {
              enumerable: !1,
              value: Qk
            }
          })), kk[mk] = hk, () => {
            kk[mk] = Qk
          }
        } catch {
          return () => {}
        }
      }
    };

    function qk(kk) {
      return kk.nodeType === kk.ELEMENT_NODE
    }

    function Ck(kk) {
      const mk = kk && "host" in kk && "mode" in kk && pk.host(kk) || null;
      return Boolean(mk && "shadowRoot" in mk && pk.shadowRoot(mk) === kk)
    }

    function Rk(kk) {
      return "[object ShadowRoot]" === Object.prototype.toString.call(kk)
    }

    function Pk(kk) {
      try {
        const Gk = kk.rules || kk.cssRules;
        if (!Gk) return null;
        let Qk = kk.href;
        !Qk && kk.ownerNode && (Qk = kk.ownerNode.baseURI);
        const hk = Array.from(Gk, (kk => Lk(kk, Qk))).join("");
        return (mk = hk).includes(" background-clip: text;") && !mk.includes(" -webkit-background-clip: text;") && (mk = mk.replace(/\sbackground-clip:\s*text;/g, " -webkit-background-clip: text; background-clip: text;")), mk
      } catch (Gk) {
        return null
      }
      var mk
    }

    function Lk(kk, mk) {
      if (function(kk) {
          return "styleSheet" in kk
        }(kk)) {
        let mk;
        try {
          mk = Pk(kk.styleSheet) || function(kk) {
            const {
              cssText: mk
            } = kk;
            if (mk.split('"').length < 3) return mk;
            const Gk = ["@import", `url(${JSON.stringify(kk.href)})`];
            return "" === kk.layerName ? Gk.push("layer") : kk.layerName && Gk.push(`layer(${kk.layerName})`), kk.supportsText && Gk.push(`supports(${kk.supportsText})`), kk.media.length && Gk.push(kk.media.mediaText), Gk.join(" ") + ";"
          }(kk)
        } catch (Gk) {
          mk = kk.cssText
        }
        return kk.styleSheet.href ? Ok(mk, kk.styleSheet.href) : mk
      } {
        let Gk = kk.cssText;
        return function(kk) {
          return "selectorText" in kk
        }(kk) && kk.selectorText.includes(":") && (Gk = function(kk) {
          const mk = /(\[(?:[\w-]+)[^\\])(:(?:[\w-]+)\])/gm;
          return kk.replace(mk, "$1\\$2")
        }(Gk)), mk ? Ok(Gk, mk) : Gk
      }
    }
    class ik {
      constructor() {
        Hk(this, "idNodeMap", new Map), Hk(this, "nodeMetaMap", new WeakMap)
      }
      getId(kk) {
        var mk;
        if (!kk) return -1;
        return (null == (mk = this.getMeta(kk)) ? void 0 : mk.id) ?? -1
      }
      hK(kk) {
        return this.idNodeMap.get(kk) || null
      }
      getIds() {
        return Array.from(this.idNodeMap.keys())
      }
      getMeta(kk) {
        return this.nodeMetaMap.get(kk) || null
      }
      removeNodeFromMap(kk) {
        const mk = this.getId(kk);
        this.idNodeMap.delete(mk), kk.childNodes && kk.childNodes.forEach((kk => this.removeNodeFromMap(kk)))
      }
      has(kk) {
        return this.idNodeMap.has(kk)
      }
      hasNode(kk) {
        return this.nodeMetaMap.has(kk)
      }
      add(kk, mk) {
        const Gk = mk.id;
        this.idNodeMap.set(Gk, kk), this.nodeMetaMap.set(kk, mk)
      }
      replace(kk, mk) {
        const Gk = this.hK(kk);
        if (Gk) {
          const kk = this.nodeMetaMap.get(Gk);
          kk && this.nodeMetaMap.set(mk, kk)
        }
        this.idNodeMap.set(kk, mk)
      }
      reset() {
        this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
      }
    }

    function Ik() {
      return new ik
    }

    function Tk(kk) {
      let {
        element: mk,
        maskInputOptions: Gk,
        tagName: Qk,
        type: hk,
        value: ck,
        maskInputFn: xk
      } = kk, Hk = ck || "";
      const Jk = hk && vk(hk);
      return (Gk[Qk.toLowerCase()] || Jk && Gk[Jk]) && (Hk = xk ? xk(Hk, mk) : "*".repeat(Hk.length)), Hk
    }

    function vk(kk) {
      return kk.toLowerCase()
    }
    const Sk = "__rrweb_original__";

    function uk(kk) {
      const mk = kk.type;
      return kk.hasAttribute("data-rr-is-password") ? "password" : mk ? vk(mk) : null
    }

    function Dk(kk, mk) {
      let Gk;
      try {
        Gk = new URL(kk, mk ?? window.location.href)
      } catch (hk) {
        return null
      }
      const Qk = Gk.pathname.match(/\.([0-9a-z]+)(?:$)/i);
      return (null == Qk ? void 0 : Qk[1]) ?? null
    }
    const ak = /url\((?:(')([^']*)'|(")(.*?)"|([^)]*))\)/gm,
      wk = /^(?:[a-z+]+:)?\/\//i,
      Ek = /^www\..*/i,
      Yk = /^(data:)([^,]*),(.*)/i;

    function Ok(kk, mk) {
      return (kk || "").replace(ak, ((kk, Gk, Qk, hk, ck, xk) => {
        const Hk = Qk || ck || xk,
          Jk = Gk || hk || "";
        if (!Hk) return kk;
        if (wk.test(Hk) || Ek.test(Hk)) return `url(${Jk}${Hk}${Jk})`;
        if (Yk.test(Hk)) return `url(${Jk}${Hk}${Jk})`;
        if ("/" === Hk[0]) return `url(${Jk}${function(kk){let mk="";return mk=kk.indexOf("//")>-1?kk.split("/").slice(0,3).join("/"):kk.split("/")[0],mk=mk.split("?")[0],mk}(mk)+Hk}${Jk})`;
        const dk = Hk.split("#")[0],
          Zk = Hk.substring(dk.length),
          jk = mk.split("#")[0].split("/"),
          Mk = dk.split("/");
        jk.pop();
        for (const mk of Mk) "." !== mk && (".." === mk ? jk.pop() : jk.push(mk));
        return `url(${Jk}${jk.join("/")}${Zk}${Jk})`
      }))
    }
    const Kk = "(?:/\\*[^*]*\\*/)|[\\s;]",
      bk = new RegExp(`${Kk}|\\b(0)px?`, "g"),
      tk = new RegExp(Kk, "g");

    function Bk(kk) {
      return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? kk.replace(tk, "") : kk.replace(bk, "$1")
    }

    function Nk(kk, mk) {
      return function(kk, mk) {
        let Gk = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const Qk = Array.from(mk.childNodes),
          hk = [];
        let ck = 0;
        if (Qk.length > 1 && kk && "string" === typeof kk) {
          let mk = Bk(kk, Gk);
          const xk = mk.length / kk.length;
          for (let Hk = 1; Hk < Qk.length; Hk++)
            if (Qk[Hk].textContent && "string" === typeof Qk[Hk].textContent) {
              const Jk = Bk(Qk[Hk].textContent, Gk),
                dk = 100;
              let Zk = 3;
              for (; Zk < Jk.length && (Jk[Zk].match(/[a-zA-Z0-9]/) || -1 !== Jk.indexOf(Jk.substring(0, Zk), 1)); Zk++);
              for (; Zk < Jk.length; Zk++) {
                let jk = Jk.substring(0, Zk),
                  Mk = mk.split(jk),
                  nk = -1;
                if (2 === Mk.length) nk = Mk[0].length;
                else if (Mk.length > 2 && "" === Mk[0] && "" !== Qk[Hk - 1].textContent) nk = mk.indexOf(jk, 1);
                else if (1 === Mk.length) {
                  if (jk = jk.substring(0, jk.length - 1), Mk = mk.split(jk), Mk.length <= 1) return hk.push(kk), hk;
                  Zk = dk + 1
                } else Zk === Jk.length - 1 && (nk = mk.indexOf(jk));
                if (Mk.length >= 2 && Zk > dk) {
                  const kk = Qk[Hk - 1].textContent;
                  if (kk && "string" === typeof kk) {
                    const Gk = Bk(kk).length;
                    nk = mk.indexOf(jk, Gk)
                  } - 1 === nk && (nk = Mk[0].length)
                }
                if (-1 !== nk) {
                  let Hk = Math.floor(nk / xk);
                  for (; Hk > 0 && Hk < kk.length;) {
                    if (ck += 1, ck > 50 * Qk.length) return hk.push(kk), hk;
                    const Jk = Bk(kk.substring(0, Hk), Gk);
                    if (Jk.length === nk) {
                      hk.push(kk.substring(0, Hk)), kk = kk.substring(Hk), mk = mk.substring(nk);
                      break
                    }
                    Jk.length < nk ? Hk += Math.max(1, Math.floor((nk - Jk.length) / xk)) : Hk -= Math.max(1, Math.floor((Jk.length - nk) * xk))
                  }
                  break
                }
              }
            }
        }
        return hk.push(kk), hk
      }(kk, mk).join("/* rr_split */")
    }
    let Wk = 1;
    const Vk = new RegExp("[^a-z0-9-_:]");

    function zk() {
      return Wk++
    }
    let Ak, yk;
    const Fk = /^[^ \t\n\r\u000c]+/,
      fk = /^[, \t\n\r\u000c]+/;
    const rk = new WeakMap;

    function sk(kk, mk) {
      return mk && "" !== mk.trim() ? mm(kk, mk) : mk
    }

    function km(kk) {
      return Boolean("svg" === kk.tagName || kk.ownerSVGElement)
    }

    function mm(kk, mk) {
      let Gk = rk.get(kk);
      if (Gk || (Gk = kk.createElement("a"), rk.set(kk, Gk)), mk) {
        if (mk.startsWith("blob:") || mk.startsWith("data:")) return mk
      } else mk = "";
      return Gk.setAttribute("href", mk), Gk.href
    }

    function Gm(kk, mk, Gk, Qk) {
      return Qk ? "src" === Gk || "href" === Gk && ("use" !== mk || "#" !== Qk[0]) || "xlink:href" === Gk && "#" !== Qk[0] || "background" === Gk && ["table", "td", "th"].includes(mk) ? sk(kk, Qk) : "srcset" === Gk ? function(kk, mk) {
        if ("" === mk.trim()) return mk;
        let Gk = 0;

        function Qk(kk) {
          let Qk;
          const hk = kk.exec(mk.substring(Gk));
          return hk ? (Qk = hk[0], Gk += Qk.length, Qk) : ""
        }
        const hk = [];
        for (; Qk(fk), !(Gk >= mk.length);) {
          let ck = Qk(Fk);
          if ("," === ck.slice(-1)) ck = sk(kk, ck.substring(0, ck.length - 1)), hk.push(ck);
          else {
            let Qk = "";
            ck = sk(kk, ck);
            let xk = !1;
            for (;;) {
              const kk = mk.charAt(Gk);
              if ("" === kk) {
                hk.push((ck + Qk).trim());
                break
              }
              if (xk) ")" === kk && (xk = !1);
              else {
                if ("," === kk) {
                  Gk += 1, hk.push((ck + Qk).trim());
                  break
                }
                "(" === kk && (xk = !0)
              }
              Qk += kk, Gk += 1
            }
          }
        }
        return hk.join(", ")
      }(kk, Qk) : "style" === Gk ? Ok(Qk, mm(kk)) : "object" === mk && "data" === Gk ? sk(kk, Qk) : Qk : Qk
    }

    function Qm(kk, mk, Gk) {
      return ["video", "audio"].includes(kk) && "autoplay" === vk(mk)
    }

    function hm(kk, mk, Gk) {
      if (!kk) return !1;
      if (kk.nodeType !== kk.ELEMENT_NODE) return !!Gk && hm(pk.parentNode(kk), mk, Gk);
      for (let Qk = kk.classList.length; Qk--;) {
        const Gk = kk.classList[Qk];
        if (mk.test(Gk)) return !0
      }
      return !!Gk && hm(pk.parentNode(kk), mk, Gk)
    }

    function cm(kk, mk, Gk, Qk) {
      let hk;
      if (qk(kk)) {
        if (hk = kk, !pk.childNodes(hk).length) return !1
      } else {
        if (null === pk.parentElement(kk)) return !1;
        hk = pk.parentElement(kk)
      }
      try {
        if ("string" === typeof mk) {
          if (Qk) {
            if (hk.closest(`.${mk}`)) return !0
          } else if (hk.classList.contains(mk)) return !0
        } else if (hm(hk, mk, Qk)) return !0;
        if (Gk)
          if (Qk) {
            if (hk.closest(Gk)) return !0
          } else if (hk.matches(Gk)) return !0
      } catch (ck) {}
      return !1
    }

    function xm(kk, mk) {
      const {
        doc: Gk,
        mirror: Qk,
        blockClass: hk,
        blockSelector: ck,
        needsMask: xk,
        inlineStylesheet: Hk,
        maskInputOptions: dk = {},
        maskTextFn: Zk,
        maskInputFn: jk,
        dataURLOptions: Mk = {},
        inlineImages: nk,
        recordCanvas: ek,
        keepIframeSrcFn: Xk,
        newlyAddedElement: Uk = !1,
        cssCaptured: gk = !1
      } = mk, lk = function(kk, mk) {
        if (!mk.hasNode(kk)) return;
        const Gk = mk.getId(kk);
        return 1 === Gk ? void 0 : Gk
      }(Gk, Qk);
      switch (kk.nodeType) {
        case kk.DOCUMENT_NODE:
          return "CSS1Compat" !== kk.compatMode ? {
            type: Jk.Document,
            childNodes: [],
            compatMode: kk.compatMode
          } : {
            type: Jk.Document,
            childNodes: []
          };
        case kk.DOCUMENT_TYPE_NODE:
          return {
            type: Jk.DocumentType, name: kk.name, publicId: kk.publicId, systemId: kk.systemId, rootId: lk
          };
        case kk.ELEMENT_NODE:
          return function(kk, mk) {
            const {
              doc: Gk,
              blockClass: Qk,
              blockSelector: hk,
              inlineStylesheet: ck,
              maskInputOptions: xk = {},
              maskInputFn: Hk,
              dataURLOptions: dk = {},
              inlineImages: Zk,
              recordCanvas: jk,
              keepIframeSrcFn: Mk,
              newlyAddedElement: nk = !1,
              rootId: ek
            } = mk, Xk = function(kk, mk, Gk) {
              try {
                if ("string" === typeof mk) {
                  if (kk.classList.contains(mk)) return !0
                } else
                  for (let Gk = kk.classList.length; Gk--;) {
                    const Qk = kk.classList[Gk];
                    if (mk.test(Qk)) return !0
                  }
                if (Gk) return kk.matches(Gk)
              } catch (Qk) {}
              return !1
            }(kk, Qk, hk), Uk = function(kk) {
              if (kk instanceof HTMLFormElement) return "form";
              const mk = vk(kk.tagName);
              return Vk.test(mk) ? "div" : mk
            }(kk);
            let gk = {};
            const lk = kk.attributes.length;
            for (let Jk = 0; Jk < lk; Jk++) {
              const mk = kk.attributes[Jk];
              Qm(Uk, mk.name, mk.value) || (gk[mk.name] = Gm(Gk, Uk, vk(mk.name), mk.value))
            }
            if ("link" === Uk && ck) {
              const mk = Array.from(Gk.styleSheets).find((mk => mk.href === kk.href));
              let Qk = null;
              mk && (Qk = Pk(mk)), Qk && (delete gk.rel, delete gk.href, gk._cssText = Qk)
            }
            if ("style" === Uk && kk.sheet) {
              let mk = Pk(kk.sheet);
              mk && (kk.childNodes.length > 1 && (mk = Nk(mk, kk)), gk._cssText = mk)
            }
            if (["input", "textarea", "select"].includes(Uk)) {
              const mk = kk.value,
                Gk = kk.checked;
              "radio" !== gk.type && "checkbox" !== gk.type && "submit" !== gk.type && "button" !== gk.type && mk ? gk.value = Tk({
                element: kk,
                type: uk(kk),
                tagName: Uk,
                value: mk,
                maskInputOptions: xk,
                maskInputFn: Hk
              }) : Gk && (gk.checked = Gk)
            }
            "option" === Uk && (kk.selected && !xk.select ? gk.selected = !0 : delete gk.selected);
            "dialog" === Uk && kk.open && (gk.rr_open_mode = kk.matches("dialog:modal") ? "modal" : "non-modal");
            if ("canvas" === Uk && jk)
              if ("2d" === kk.__context)(function(kk) {
                const mk = kk.getContext("2d");
                if (!mk) return !0;
                for (let Gk = 0; Gk < kk.width; Gk += 50)
                  for (let Qk = 0; Qk < kk.height; Qk += 50) {
                    const hk = mk.getImageData,
                      ck = Sk in hk ? hk[Sk] : hk;
                    if (new Uint32Array(ck.call(mk, Gk, Qk, Math.min(50, kk.width - Gk), Math.min(50, kk.height - Qk)).data.buffer).some((kk => 0 !== kk))) return !1
                  }
                return !0
              })(kk) || (gk.rr_dataURL = kk.toDataURL(dk.type, dk.quality));
              else if (!("__context" in kk)) {
              const mk = kk.toDataURL(dk.type, dk.quality),
                Qk = Gk.createElement("canvas");
              Qk.width = kk.width, Qk.height = kk.height;
              mk !== Qk.toDataURL(dk.type, dk.quality) && (gk.rr_dataURL = mk)
            }
            if ("img" === Uk && Zk) {
              Ak || (Ak = Gk.createElement("canvas"), yk = Ak.getContext("2d"));
              const mk = kk,
                Qk = mk.currentSrc || mk.getAttribute("src") || "<unknown-src>",
                hk = mk.crossOrigin,
                ck = () => {
                  mk.removeEventListener("load", ck);
                  try {
                    Ak.width = mk.naturalWidth, Ak.height = mk.naturalHeight, yk.drawImage(mk, 0, 0), gk.rr_dataURL = Ak.toDataURL(dk.type, dk.quality)
                  } catch (kk) {
                    if ("anonymous" !== mk.crossOrigin) return mk.crossOrigin = "anonymous", void(mk.complete && 0 !== mk.naturalWidth ? ck() : mk.addEventListener("load", ck));
                    console.warn(`Cannot inline img src=${Qk}! Error: ${kk}`)
                  }
                  "anonymous" === mk.crossOrigin && (hk ? gk.crossOrigin = hk : mk.removeAttribute("crossorigin"))
                };
              mk.complete && 0 !== mk.naturalWidth ? ck() : mk.addEventListener("load", ck)
            }
            if (["audio", "video"].includes(Uk)) {
              const mk = gk;
              mk.rr_mediaState = kk.paused ? "paused" : "played", mk.rr_mediaCurrentTime = kk.currentTime, mk.rr_mediaPlaybackRate = kk.playbackRate, mk.rr_mediaMuted = kk.muted, mk.rr_mediaLoop = kk.loop, mk.rr_mediaVolume = kk.volume
            }
            nk || (kk.scrollLeft && (gk.rr_scrollLeft = kk.scrollLeft), kk.scrollTop && (gk.rr_scrollTop = kk.scrollTop));
            if (Xk) {
              const {
                width: mk,
                height: Gk
              } = kk.getBoundingClientRect();
              gk = {
                class: gk.class,
                rr_width: `${mk}px`,
                rr_height: `${Gk}px`
              }
            }
            "iframe" !== Uk || Mk(gk.src) || (kk.contentDocument || (gk.rr_src = gk.src), delete gk.src);
            let pk;
            try {
              customElements.get(Uk) && (pk = !0)
            } catch (qk) {}
            return {
              type: Jk.Element,
              tagName: Uk,
              attributes: gk,
              childNodes: [],
              isSVG: km(kk) || void 0,
              needBlock: Xk,
              rootId: ek,
              isCustom: pk
            }
          }(kk, {
            doc: Gk,
            blockClass: hk,
            blockSelector: ck,
            inlineStylesheet: Hk,
            maskInputOptions: dk,
            maskInputFn: jk,
            dataURLOptions: Mk,
            inlineImages: nk,
            recordCanvas: ek,
            keepIframeSrcFn: Xk,
            newlyAddedElement: Uk,
            rootId: lk
          });
        case kk.TEXT_NODE:
          return function(kk, mk) {
            const {
              needsMask: Gk,
              maskTextFn: Qk,
              rootId: hk,
              cssCaptured: ck
            } = mk, xk = pk.parentNode(kk), Hk = xk && xk.tagName;
            let dk = "";
            const Zk = "STYLE" === Hk || void 0,
              jk = "SCRIPT" === Hk || void 0;
            jk ? dk = "SCRIPT_PLACEHOLDER" : ck || (dk = pk.textContent(kk), Zk && dk && (dk = Ok(dk, mm(mk.doc))));
            !Zk && !jk && dk && Gk && (dk = Qk ? Qk(dk, pk.parentElement(kk)) : dk.replace(/[\S]/g, "*"));
            return {
              type: Jk.Text,
              textContent: dk || "",
              rootId: hk
            }
          }(kk, {
            doc: Gk,
            needsMask: xk,
            maskTextFn: Zk,
            rootId: lk,
            cssCaptured: gk
          });
        case kk.CDATA_SECTION_NODE:
          return {
            type: Jk.CDATA, textContent: "", rootId: lk
          };
        case kk.COMMENT_NODE:
          return {
            type: Jk.Comment, textContent: pk.textContent(kk) || "", rootId: lk
          };
        default:
          return !1
      }
    }

    function Hm(kk) {
      return void 0 === kk || null === kk ? "" : kk.toLowerCase()
    }

    function Jm(kk) {
      return !0 === kk || "all" === kk ? {
        script: !0,
        comment: !0,
        headFavicon: !0,
        headWhitespace: !0,
        headMetaSocial: !0,
        headMetaRobots: !0,
        headMetaHttpEquiv: !0,
        headMetaVerification: !0,
        headMetaAuthorship: "all" === kk,
        headMetaDescKeywords: "all" === kk,
        headTitleMutations: "all" === kk
      } : kk || {}
    }

    function dm(kk, mk) {
      const {
        doc: Gk,
        mirror: Qk,
        blockClass: hk,
        blockSelector: ck,
        maskTextClass: xk,
        maskTextSelector: Hk,
        skipChild: dk = !1,
        inlineStylesheet: Zk = !0,
        maskInputOptions: jk = {},
        maskTextFn: Mk,
        maskInputFn: nk,
        slimDOMOptions: ek,
        dataURLOptions: Xk = {},
        inlineImages: Uk = !1,
        recordCanvas: gk = !1,
        onSerialize: lk,
        onIframeLoad: Pk,
        iframeLoadTimeout: Lk = 5e3,
        onStylesheetLoad: ik,
        stylesheetLoadTimeout: Ik = 5e3,
        keepIframeSrcFn: Tk = () => !1,
        newlyAddedElement: vk = !1,
        cssCaptured: Sk = !1
      } = mk;
      let {
        needsMask: uk
      } = mk, {
        preserveWhiteSpace: ak = !0
      } = mk;
      if (!uk) {
        uk = cm(kk, xk, Hk, void 0 === uk)
      }
      const wk = xm(kk, {
        doc: Gk,
        mirror: Qk,
        blockClass: hk,
        blockSelector: ck,
        needsMask: uk,
        inlineStylesheet: Zk,
        maskInputOptions: jk,
        maskTextFn: Mk,
        maskInputFn: nk,
        dataURLOptions: Xk,
        inlineImages: Uk,
        recordCanvas: gk,
        keepIframeSrcFn: Tk,
        newlyAddedElement: vk,
        cssCaptured: Sk
      });
      if (!wk) return console.warn(kk, "not serialized"), null;
      let Ek;
      Ek = Qk.hasNode(kk) ? Qk.getId(kk) : function(kk, mk) {
        if (mk.comment && kk.type === Jk.Comment) return !0;
        if (kk.type === Jk.Element) {
          if (mk.script && ("script" === kk.tagName || "link" === kk.tagName && ("preload" === kk.attributes.rel && "script" === kk.attributes.as || "modulepreload" === kk.attributes.rel) || "link" === kk.tagName && "prefetch" === kk.attributes.rel && "string" === typeof kk.attributes.href && "js" === Dk(kk.attributes.href))) return !0;
          if (mk.headFavicon && ("link" === kk.tagName && "shortcut icon" === kk.attributes.rel || "meta" === kk.tagName && (Hm(kk.attributes.name).match(/^msapplication-tile(image|color)$/) || "application-name" === Hm(kk.attributes.name) || "icon" === Hm(kk.attributes.rel) || "apple-touch-icon" === Hm(kk.attributes.rel) || "shortcut icon" === Hm(kk.attributes.rel)))) return !0;
          if ("meta" === kk.tagName) {
            if (mk.headMetaDescKeywords && Hm(kk.attributes.name).match(/^description|keywords$/)) return !0;
            if (mk.headMetaSocial && (Hm(kk.attributes.property).match(/^(og|twitter|fb):/) || Hm(kk.attributes.name).match(/^(og|twitter):/) || "pinterest" === Hm(kk.attributes.name))) return !0;
            if (mk.headMetaRobots && ("robots" === Hm(kk.attributes.name) || "googlebot" === Hm(kk.attributes.name) || "bingbot" === Hm(kk.attributes.name))) return !0;
            if (mk.headMetaHttpEquiv && void 0 !== kk.attributes["http-equiv"]) return !0;
            if (mk.headMetaAuthorship && ("author" === Hm(kk.attributes.name) || "generator" === Hm(kk.attributes.name) || "framework" === Hm(kk.attributes.name) || "publisher" === Hm(kk.attributes.name) || "progid" === Hm(kk.attributes.name) || Hm(kk.attributes.property).match(/^article:/) || Hm(kk.attributes.property).match(/^product:/))) return !0;
            if (mk.headMetaVerification && ("google-site-verification" === Hm(kk.attributes.name) || "yandex-verification" === Hm(kk.attributes.name) || "csrf-token" === Hm(kk.attributes.name) || "p:domain_verify" === Hm(kk.attributes.name) || "verify-v1" === Hm(kk.attributes.name) || "verification" === Hm(kk.attributes.name) || "shopify-checkout-api-token" === Hm(kk.attributes.name))) return !0
          }
        }
        return !1
      }(wk, ek) || !ak && wk.type === Jk.Text && !wk.textContent.replace(/^\s+|\s+$/gm, "").length ? -2 : zk();
      const Yk = Object.assign(wk, {
        id: Ek
      });
      if (Qk.add(kk, Yk), -2 === Ek) return null;
      lk && lk(kk);
      let Ok = !dk;
      if (Yk.type === Jk.Element) {
        Ok = Ok && !Yk.needBlock, delete Yk.needBlock;
        const mk = pk.shadowRoot(kk);
        mk && Rk(mk) && (Yk.isShadowHost = !0)
      }
      if ((Yk.type === Jk.Document || Yk.type === Jk.Element) && Ok) {
        ek.headWhitespace && Yk.type === Jk.Element && "head" === Yk.tagName && (ak = !1);
        const mk = {
          doc: Gk,
          mirror: Qk,
          blockClass: hk,
          blockSelector: ck,
          needsMask: uk,
          maskTextClass: xk,
          maskTextSelector: Hk,
          skipChild: dk,
          inlineStylesheet: Zk,
          maskInputOptions: jk,
          maskTextFn: Mk,
          maskInputFn: nk,
          slimDOMOptions: ek,
          dataURLOptions: Xk,
          inlineImages: Uk,
          recordCanvas: gk,
          preserveWhiteSpace: ak,
          onSerialize: lk,
          onIframeLoad: Pk,
          iframeLoadTimeout: Lk,
          onStylesheetLoad: ik,
          stylesheetLoadTimeout: Ik,
          keepIframeSrcFn: Tk,
          cssCaptured: !1
        };
        if (Yk.type === Jk.Element && "textarea" === Yk.tagName && void 0 !== Yk.attributes.value);
        else {
          Yk.type === Jk.Element && void 0 !== Yk.attributes._cssText && "string" === typeof Yk.attributes._cssText && (mk.cssCaptured = !0);
          for (const Gk of Array.from(pk.childNodes(kk))) {
            const kk = dm(Gk, mk);
            kk && Yk.childNodes.push(kk)
          }
        }
        let Ck = null;
        if (qk(kk) && (Ck = pk.shadowRoot(kk)))
          for (const kk of Array.from(pk.childNodes(Ck))) {
            const Gk = dm(kk, mk);
            Gk && (Rk(Ck) && (Gk.isShadow = !0), Yk.childNodes.push(Gk))
          }
      }
      const Kk = pk.parentNode(kk);
      return Kk && Ck(Kk) && Rk(Kk) && (Yk.isShadow = !0), Yk.type === Jk.Element && "iframe" === Yk.tagName && function(kk, mk, Gk) {
        const Qk = kk.contentWindow;
        if (!Qk) return;
        let hk, ck = !1;
        try {
          hk = Qk.document.readyState
        } catch (Hk) {
          return
        }
        if ("complete" !== hk) {
          const Qk = setTimeout((() => {
            ck || (mk(), ck = !0)
          }), Gk);
          return void kk.addEventListener("load", (() => {
            clearTimeout(Qk), ck = !0, mk()
          }))
        }
        const xk = "about:blank";
        if (Qk.location.href !== xk || kk.src === xk || "" === kk.src) return setTimeout(mk, 0), kk.addEventListener("load", mk);
        kk.addEventListener("load", mk)
      }(kk, (() => {
        const mk = kk.contentDocument;
        if (mk && Pk) {
          const Gk = dm(mk, {
            doc: mk,
            mirror: Qk,
            blockClass: hk,
            blockSelector: ck,
            needsMask: uk,
            maskTextClass: xk,
            maskTextSelector: Hk,
            skipChild: !1,
            inlineStylesheet: Zk,
            maskInputOptions: jk,
            maskTextFn: Mk,
            maskInputFn: nk,
            slimDOMOptions: ek,
            dataURLOptions: Xk,
            inlineImages: Uk,
            recordCanvas: gk,
            preserveWhiteSpace: ak,
            onSerialize: lk,
            onIframeLoad: Pk,
            iframeLoadTimeout: Lk,
            onStylesheetLoad: ik,
            stylesheetLoadTimeout: Ik,
            keepIframeSrcFn: Tk
          });
          Gk && Pk(kk, Gk)
        }
      }), Lk), Yk.type === Jk.Element && "link" === Yk.tagName && "string" === typeof Yk.attributes.rel && ("stylesheet" === Yk.attributes.rel || "preload" === Yk.attributes.rel && "string" === typeof Yk.attributes.href && "css" === Dk(Yk.attributes.href)) && function(kk, mk, Gk) {
        let Qk, hk = !1;
        try {
          Qk = kk.sheet
        } catch (xk) {
          return
        }
        if (Qk) return;
        const ck = setTimeout((() => {
          hk || (mk(), hk = !0)
        }), Gk);
        kk.addEventListener("load", (() => {
          clearTimeout(ck), hk = !0, mk()
        }))
      }(kk, (() => {
        if (ik) {
          const mk = dm(kk, {
            doc: Gk,
            mirror: Qk,
            blockClass: hk,
            blockSelector: ck,
            needsMask: uk,
            maskTextClass: xk,
            maskTextSelector: Hk,
            skipChild: !1,
            inlineStylesheet: Zk,
            maskInputOptions: jk,
            maskTextFn: Mk,
            maskInputFn: nk,
            slimDOMOptions: ek,
            dataURLOptions: Xk,
            inlineImages: Uk,
            recordCanvas: gk,
            preserveWhiteSpace: ak,
            onSerialize: lk,
            onIframeLoad: Pk,
            iframeLoadTimeout: Lk,
            onStylesheetLoad: ik,
            stylesheetLoadTimeout: Ik,
            keepIframeSrcFn: Tk
          });
          mk && ik(kk, mk)
        }
      }), Ik), Yk
    }
    const Zm = new RegExp(/(max|min)-device-(width|height)/.source, "g"),
      jm = {
        postcssPlugin: "postcss-custom-selectors",
        prepare: () => ({
          postcssPlugin: "postcss-custom-selectors",
          AtRule: function(kk) {
            kk.params.match(Zm) && (kk.params = kk.params.replace(Zm, "$1-$2"))
          }
        })
      },
      Mm = {
        postcssPlugin: "postcss-hover-classes",
        prepare: function() {
          const kk = [];
          return {
            Rule: function(mk) {
              -1 === kk.indexOf(mk) && (kk.push(mk), mk.selectors.forEach((function(kk) {
                kk.includes(":hover") && (mk.selector += ",\n" + kk.replace(/:hover/g, ".\\:hover"))
              })))
            }
          }
        }
      };

    function nm(kk) {
      return kk && kk.__esModule && Object.prototype.hasOwnProperty.call(kk, "default") ? kk.default : kk
    }

    function em(kk) {
      if (kk.__esModule) return kk;
      var mk = kk.default;
      if ("function" == typeof mk) {
        var Gk = function kk() {
          return this instanceof kk ? Reflect.construct(mk, arguments, this.constructor) : mk.apply(this, arguments)
        };
        Gk.prototype = mk.prototype
      } else Gk = {};
      return Object.defineProperty(Gk, "__esModule", {
        value: !0
      }), Object.keys(kk).forEach((function(mk) {
        var Qk = Object.getOwnPropertyDescriptor(kk, mk);
        Object.defineProperty(Gk, mk, Qk.get ? Qk : {
          enumerable: !0,
          get: function() {
            return kk[mk]
          }
        })
      })), Gk
    }
    var Xm, Um = {
      exports: {}
    };

    function gm() {
      if (Xm) return Um.exports;
      Xm = 1;
      var kk = String,
        mk = function() {
          return {
            isColorSupported: !1,
            reset: kk,
            bold: kk,
            dim: kk,
            italic: kk,
            underline: kk,
            inverse: kk,
            hidden: kk,
            strikethrough: kk,
            black: kk,
            red: kk,
            green: kk,
            yellow: kk,
            blue: kk,
            magenta: kk,
            cyan: kk,
            white: kk,
            gray: kk,
            bgBlack: kk,
            bgRed: kk,
            bgGreen: kk,
            bgYellow: kk,
            bgBlue: kk,
            bgMagenta: kk,
            bgCyan: kk,
            bgWhite: kk
          }
        };
      return Um.exports = mk(), Um.exports.createColors = mk, Um.exports
    }
    const lm = em(Object.freeze(Object.defineProperty({
      __proto__: null,
      default: {}
    }, Symbol.toStringTag, {
      value: "Module"
    })));
    var pm, qm;

    function Cm() {
      if (qm) return pm;
      qm = 1;
      let kk = gm(),
        mk = lm;
      class Gk extends Error {
        constructor(kk, mk, Qk, hk, ck, xk) {
          super(kk), this.name = "CssSyntaxError", this.reason = kk, ck && (this.file = ck), hk && (this.source = hk), xk && (this.plugin = xk), "undefined" !== typeof mk && "undefined" !== typeof Qk && ("number" === typeof mk ? (this.line = mk, this.column = Qk) : (this.line = mk.line, this.column = mk.column, this.endLine = Qk.line, this.endColumn = Qk.column)), this.setMessage(), Error.captureStackTrace && Error.captureStackTrace(this, Gk)
        }
        setMessage() {
          this.message = this.plugin ? this.plugin + ": " : "", this.message += this.file ? this.file : "<css input>", "undefined" !== typeof this.line && (this.message += ":" + this.line + ":" + this.column), this.message += ": " + this.reason
        }
        showSourceCode(Gk) {
          if (!this.source) return "";
          let Qk = this.source;
          null == Gk && (Gk = kk.isColorSupported), mk && Gk && (Qk = mk(Qk));
          let hk, ck, xk = Qk.split(/\r?\n/),
            Hk = Math.max(this.line - 3, 0),
            Jk = Math.min(this.line + 2, xk.length),
            dk = String(Jk).length;
          if (Gk) {
            let {
              bold: mk,
              gray: Gk,
              red: Qk
            } = kk.createColors(!0);
            hk = kk => mk(Qk(kk)), ck = kk => Gk(kk)
          } else hk = ck = kk => kk;
          return xk.slice(Hk, Jk).map(((kk, mk) => {
            let Gk = Hk + 1 + mk,
              Qk = " " + (" " + Gk).slice(-dk) + " | ";
            if (Gk === this.line) {
              let mk = ck(Qk.replace(/\d/g, " ")) + kk.slice(0, this.column - 1).replace(/[^\t]/g, " ");
              return hk(">") + ck(Qk) + kk + "\n " + mk + hk("^")
            }
            return " " + ck(Qk) + kk
          })).join("\n")
        }
        toString() {
          let kk = this.showSourceCode();
          return kk && (kk = "\n\n" + kk + "\n"), this.name + ": " + this.message + kk
        }
      }
      return pm = Gk, Gk.default = Gk, pm
    }
    var om, Rm, Pm, Lm, im, Im, Tm, Sm, um, Dm, am, wm, Em, Ym, Om, Km, bm, tm, Bm, Nm, Wm, Vm, zm, Am, ym, Fm, fm, rm, sm, kG, mG, GG, QG, hG, cG, xG, HG, JG, dG, ZG, jG, MG, nG, eG, XG, UG, gG, lG, pG, qG, CG, oG, RG, PG = {};

    function LG() {
      return om || (om = 1, PG.isClean = Symbol("isClean"), PG.my = Symbol("my")), PG
    }

    function iG() {
      if (Pm) return Rm;
      Pm = 1;
      const kk = {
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
      class mk {
        constructor(kk) {
          this.builder = kk
        }
        atrule(kk, mk) {
          let Gk = "@" + kk.name,
            Qk = kk.params ? this.rawValue(kk, "params") : "";
          if ("undefined" !== typeof kk.raws.afterName ? Gk += kk.raws.afterName : Qk && (Gk += " "), kk.nodes) this.block(kk, Gk + Qk);
          else {
            let hk = (kk.raws.between || "") + (mk ? ";" : "");
            this.builder(Gk + Qk + hk, kk)
          }
        }
        beforeAfter(kk, mk) {
          let Gk;
          Gk = "decl" === kk.type ? this.raw(kk, null, "beforeDecl") : "comment" === kk.type ? this.raw(kk, null, "beforeComment") : "before" === mk ? this.raw(kk, null, "beforeRule") : this.raw(kk, null, "beforeClose");
          let Qk = kk.parent,
            hk = 0;
          for (; Qk && "root" !== Qk.type;) hk += 1, Qk = Qk.parent;
          if (Gk.includes("\n")) {
            let mk = this.raw(kk, null, "indent");
            if (mk.length)
              for (let kk = 0; kk < hk; kk++) Gk += mk
          }
          return Gk
        }
        block(kk, mk) {
          let Gk, Qk = this.raw(kk, "between", "beforeOpen");
          this.builder(mk + Qk + "{", kk, "start"), kk.nodes && kk.nodes.length ? (this.body(kk), Gk = this.raw(kk, "after")) : Gk = this.raw(kk, "after", "emptyBody"), Gk && this.builder(Gk), this.builder("}", kk, "end")
        }
        body(kk) {
          let mk = kk.nodes.length - 1;
          for (; mk > 0 && "comment" === kk.nodes[mk].type;) mk -= 1;
          let Gk = this.raw(kk, "semicolon");
          for (let Qk = 0; Qk < kk.nodes.length; Qk++) {
            let hk = kk.nodes[Qk],
              ck = this.raw(hk, "before");
            ck && this.builder(ck), this.stringify(hk, mk !== Qk || Gk)
          }
        }
        comment(kk) {
          let mk = this.raw(kk, "left", "commentLeft"),
            Gk = this.raw(kk, "right", "commentRight");
          this.builder("/*" + mk + kk.text + Gk + "*/", kk)
        }
        decl(kk, mk) {
          let Gk = this.raw(kk, "between", "colon"),
            Qk = kk.prop + Gk + this.rawValue(kk, "value");
          kk.important && (Qk += kk.raws.important || " !important"), mk && (Qk += ";"), this.builder(Qk, kk)
        }
        document(kk) {
          this.body(kk)
        }
        raw(mk, Gk, Qk) {
          let hk;
          if (Qk || (Qk = Gk), Gk && (hk = mk.raws[Gk], "undefined" !== typeof hk)) return hk;
          let ck = mk.parent;
          if ("before" === Qk) {
            if (!ck || "root" === ck.type && ck.first === mk) return "";
            if (ck && "document" === ck.type) return ""
          }
          if (!ck) return kk[Qk];
          let xk = mk.root();
          if (xk.rawCache || (xk.rawCache = {}), "undefined" !== typeof xk.rawCache[Qk]) return xk.rawCache[Qk];
          if ("before" === Qk || "after" === Qk) return this.beforeAfter(mk, Qk);
          {
            let kk = "raw" + ((Hk = Qk)[0].toUpperCase() + Hk.slice(1));
            this[kk] ? hk = this[kk](xk, mk) : xk.walk((kk => {
              if (hk = kk.raws[Gk], "undefined" !== typeof hk) return !1
            }))
          }
          var Hk;
          return "undefined" === typeof hk && (hk = kk[Qk]), xk.rawCache[Qk] = hk, hk
        }
        rawBeforeClose(kk) {
          let mk;
          return kk.walk((kk => {
            if (kk.nodes && kk.nodes.length > 0 && "undefined" !== typeof kk.raws.after) return mk = kk.raws.after, mk.includes("\n") && (mk = mk.replace(/[^\n]+$/, "")), !1
          })), mk && (mk = mk.replace(/\S/g, "")), mk
        }
        rawBeforeComment(kk, mk) {
          let Gk;
          return kk.walkComments((kk => {
            if ("undefined" !== typeof kk.raws.before) return Gk = kk.raws.before, Gk.includes("\n") && (Gk = Gk.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof Gk ? Gk = this.raw(mk, null, "beforeDecl") : Gk && (Gk = Gk.replace(/\S/g, "")), Gk
        }
        rawBeforeDecl(kk, mk) {
          let Gk;
          return kk.walkDecls((kk => {
            if ("undefined" !== typeof kk.raws.before) return Gk = kk.raws.before, Gk.includes("\n") && (Gk = Gk.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof Gk ? Gk = this.raw(mk, null, "beforeRule") : Gk && (Gk = Gk.replace(/\S/g, "")), Gk
        }
        rawBeforeOpen(kk) {
          let mk;
          return kk.walk((kk => {
            if ("decl" !== kk.type && (mk = kk.raws.between, "undefined" !== typeof mk)) return !1
          })), mk
        }
        rawBeforeRule(kk) {
          let mk;
          return kk.walk((Gk => {
            if (Gk.nodes && (Gk.parent !== kk || kk.first !== Gk) && "undefined" !== typeof Gk.raws.before) return mk = Gk.raws.before, mk.includes("\n") && (mk = mk.replace(/[^\n]+$/, "")), !1
          })), mk && (mk = mk.replace(/\S/g, "")), mk
        }
        rawColon(kk) {
          let mk;
          return kk.walkDecls((kk => {
            if ("undefined" !== typeof kk.raws.between) return mk = kk.raws.between.replace(/[^\s:]/g, ""), !1
          })), mk
        }
        rawEmptyBody(kk) {
          let mk;
          return kk.walk((kk => {
            if (kk.nodes && 0 === kk.nodes.length && (mk = kk.raws.after, "undefined" !== typeof mk)) return !1
          })), mk
        }
        rawIndent(kk) {
          if (kk.raws.indent) return kk.raws.indent;
          let mk;
          return kk.walk((Gk => {
            let Qk = Gk.parent;
            if (Qk && Qk !== kk && Qk.parent && Qk.parent === kk && "undefined" !== typeof Gk.raws.before) {
              let kk = Gk.raws.before.split("\n");
              return mk = kk[kk.length - 1], mk = mk.replace(/\S/g, ""), !1
            }
          })), mk
        }
        rawSemicolon(kk) {
          let mk;
          return kk.walk((kk => {
            if (kk.nodes && kk.nodes.length && "decl" === kk.last.type && (mk = kk.raws.semicolon, "undefined" !== typeof mk)) return !1
          })), mk
        }
        rawValue(kk, mk) {
          let Gk = kk[mk],
            Qk = kk.raws[mk];
          return Qk && Qk.value === Gk ? Qk.raw : Gk
        }
        root(kk) {
          this.body(kk), kk.raws.after && this.builder(kk.raws.after)
        }
        rule(kk) {
          this.block(kk, this.rawValue(kk, "selector")), kk.raws.ownSemicolon && this.builder(kk.raws.ownSemicolon, kk, "end")
        }
        stringify(kk, mk) {
          if (!this[kk.type]) throw new Error("Unknown AST node type " + kk.type + ". Maybe you need to change PostCSS stringifier.");
          this[kk.type](kk, mk)
        }
      }
      return Rm = mk, mk.default = mk, Rm
    }

    function IG() {
      if (im) return Lm;
      im = 1;
      let kk = iG();

      function mk(mk, Gk) {
        new kk(Gk).stringify(mk)
      }
      return Lm = mk, mk.default = mk, Lm
    }

    function TG() {
      if (Tm) return Im;
      Tm = 1;
      let {
        isClean: kk,
        my: mk
      } = LG(), Gk = Cm(), Qk = iG(), hk = IG();

      function ck(kk, mk) {
        let Gk = new kk.constructor;
        for (let Qk in kk) {
          if (!Object.prototype.hasOwnProperty.call(kk, Qk)) continue;
          if ("proxyCache" === Qk) continue;
          let hk = kk[Qk],
            xk = typeof hk;
          "parent" === Qk && "object" === xk ? mk && (Gk[Qk] = mk) : "source" === Qk ? Gk[Qk] = hk : Array.isArray(hk) ? Gk[Qk] = hk.map((kk => ck(kk, Gk))) : ("object" === xk && null !== hk && (hk = ck(hk)), Gk[Qk] = hk)
        }
        return Gk
      }
      class xk {
        constructor() {
          let Gk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          this.raws = {}, this[kk] = !1, this[mk] = !0;
          for (let kk in Gk)
            if ("nodes" === kk) {
              this.nodes = [];
              for (let mk of Gk[kk]) "function" === typeof mk.clone ? this.append(mk.clone()) : this.append(mk)
            } else this[kk] = Gk[kk]
        }
        addToError(kk) {
          if (kk.postcssNode = this, kk.stack && this.source && /\n\s{4}at /.test(kk.stack)) {
            let mk = this.source;
            kk.stack = kk.stack.replace(/\n\s{4}at /, `$&${mk.input.from}:${mk.start.line}:${mk.start.column}$&`)
          }
          return kk
        }
        after(kk) {
          return this.parent.insertAfter(this, kk), this
        }
        assign() {
          let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          for (let mk in kk) this[mk] = kk[mk];
          return this
        }
        before(kk) {
          return this.parent.insertBefore(this, kk), this
        }
        cleanRaws(kk) {
          delete this.raws.before, delete this.raws.after, kk || delete this.raws.between
        }
        clone() {
          let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            mk = ck(this);
          for (let Gk in kk) mk[Gk] = kk[Gk];
          return mk
        }
        cloneAfter() {
          let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            mk = this.clone(kk);
          return this.parent.insertAfter(this, mk), mk
        }
        cloneBefore() {
          let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            mk = this.clone(kk);
          return this.parent.insertBefore(this, mk), mk
        }
        error(kk) {
          let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.source) {
            let {
              end: Gk,
              start: Qk
            } = this.rangeBy(mk);
            return this.source.input.error(kk, {
              column: Qk.column,
              line: Qk.line
            }, {
              column: Gk.column,
              line: Gk.line
            }, mk)
          }
          return new Gk(kk)
        }
        getProxyProcessor() {
          return {
            get: (kk, mk) => "proxyOf" === mk ? kk : "root" === mk ? () => kk.root().toProxy() : kk[mk],
            set: (kk, mk, Gk) => (kk[mk] === Gk || (kk[mk] = Gk, "prop" !== mk && "value" !== mk && "name" !== mk && "params" !== mk && "important" !== mk && "text" !== mk || kk.markDirty()), !0)
          }
        }
        markDirty() {
          if (this[kk]) {
            this[kk] = !1;
            let mk = this;
            for (; mk = mk.parent;) mk[kk] = !1
          }
        }
        next() {
          if (!this.parent) return;
          let kk = this.parent.index(this);
          return this.parent.nodes[kk + 1]
        }
        positionBy(kk, mk) {
          let Gk = this.source.start;
          if (kk.index) Gk = this.positionInside(kk.index, mk);
          else if (kk.word) {
            let Qk = (mk = this.toString()).indexOf(kk.word); - 1 !== Qk && (Gk = this.positionInside(Qk, mk))
          }
          return Gk
        }
        positionInside(kk, mk) {
          let Gk = mk || this.toString(),
            Qk = this.source.start.column,
            hk = this.source.start.line;
          for (let ck = 0; ck < kk; ck++) "\n" === Gk[ck] ? (Qk = 1, hk += 1) : Qk += 1;
          return {
            column: Qk,
            line: hk
          }
        }
        prev() {
          if (!this.parent) return;
          let kk = this.parent.index(this);
          return this.parent.nodes[kk - 1]
        }
        rangeBy(kk) {
          let mk = {
              column: this.source.start.column,
              line: this.source.start.line
            },
            Gk = this.source.end ? {
              column: this.source.end.column + 1,
              line: this.source.end.line
            } : {
              column: mk.column + 1,
              line: mk.line
            };
          if (kk.word) {
            let Qk = this.toString(),
              hk = Qk.indexOf(kk.word); - 1 !== hk && (mk = this.positionInside(hk, Qk), Gk = this.positionInside(hk + kk.word.length, Qk))
          } else kk.start ? mk = {
            column: kk.start.column,
            line: kk.start.line
          } : kk.index && (mk = this.positionInside(kk.index)), kk.end ? Gk = {
            column: kk.end.column,
            line: kk.end.line
          } : "number" === typeof kk.endIndex ? Gk = this.positionInside(kk.endIndex) : kk.index && (Gk = this.positionInside(kk.index + 1));
          return (Gk.line < mk.line || Gk.line === mk.line && Gk.column <= mk.column) && (Gk = {
            column: mk.column + 1,
            line: mk.line
          }), {
            end: Gk,
            start: mk
          }
        }
        raw(kk, mk) {
          return (new Qk).raw(this, kk, mk)
        }
        remove() {
          return this.parent && this.parent.removeChild(this), this.parent = void 0, this
        }
        replaceWith() {
          if (this.parent) {
            let Qk = this,
              hk = !1;
            for (var kk = arguments.length, mk = new Array(kk), Gk = 0; Gk < kk; Gk++) mk[Gk] = arguments[Gk];
            for (let kk of mk) kk === this ? hk = !0 : hk ? (this.parent.insertAfter(Qk, kk), Qk = kk) : this.parent.insertBefore(Qk, kk);
            hk || this.remove()
          }
          return this
        }
        root() {
          let kk = this;
          for (; kk.parent && "document" !== kk.parent.type;) kk = kk.parent;
          return kk
        }
        toJSON(kk, mk) {
          let Gk = {},
            Qk = null == mk;
          mk = mk || new Map;
          let hk = 0;
          for (let ck in this) {
            if (!Object.prototype.hasOwnProperty.call(this, ck)) continue;
            if ("parent" === ck || "proxyCache" === ck) continue;
            let kk = this[ck];
            if (Array.isArray(kk)) Gk[ck] = kk.map((kk => "object" === typeof kk && kk.toJSON ? kk.toJSON(null, mk) : kk));
            else if ("object" === typeof kk && kk.toJSON) Gk[ck] = kk.toJSON(null, mk);
            else if ("source" === ck) {
              let Qk = mk.get(kk.input);
              null == Qk && (Qk = hk, mk.set(kk.input, hk), hk++), Gk[ck] = {
                end: kk.end,
                inputId: Qk,
                start: kk.start
              }
            } else Gk[ck] = kk
          }
          return Qk && (Gk.inputs = [...mk.keys()].map((kk => kk.toJSON()))), Gk
        }
        toProxy() {
          return this.proxyCache || (this.proxyCache = new Proxy(this, this.getProxyProcessor())), this.proxyCache
        }
        toString() {
          let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : hk;
          kk.stringify && (kk = kk.stringify);
          let mk = "";
          return kk(this, (kk => {
            mk += kk
          })), mk
        }
        warn(kk, mk, Gk) {
          let Qk = {
            node: this
          };
          for (let hk in Gk) Qk[hk] = Gk[hk];
          return kk.warn(mk, Qk)
        }
        get proxyOf() {
          return this
        }
      }
      return Im = xk, xk.default = xk, Im
    }

    function vG() {
      if (um) return Sm;
      um = 1;
      let kk = TG();
      class mk extends kk {
        constructor(kk) {
          kk && "undefined" !== typeof kk.value && "string" !== typeof kk.value && (kk = {
            ...kk,
            value: String(kk.value)
          }), super(kk), this.type = "decl"
        }
        get variable() {
          return this.prop.startsWith("--") || "$" === this.prop[0]
        }
      }
      return Sm = mk, mk.default = mk, Sm
    }

    function SG() {
      if (am) return Dm;
      am = 1;
      return Dm = {
        nanoid: function() {
          let kk = "",
            mk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 21;
          for (; mk--;) kk += "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict" [64 * Math.random() | 0];
          return kk
        },
        customAlphabet: function(kk) {
          let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 21;
          return function() {
            let Gk = "",
              Qk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : mk;
            for (; Qk--;) Gk += kk[Math.random() * kk.length | 0];
            return Gk
          }
        }
      }, Dm
    }

    function uG() {
      if (Em) return wm;
      Em = 1;
      let {
        SourceMapConsumer: kk,
        SourceMapGenerator: mk
      } = lm, {
        existsSync: Gk,
        readFileSync: Qk
      } = lm, {
        dirname: hk,
        join: ck
      } = lm;
      class xk {
        constructor(kk, mk) {
          if (!1 === mk.map) return;
          this.loadAnnotation(kk), this.inline = this.startWith(this.annotation, "data:");
          let Gk = mk.map ? mk.map.prev : void 0,
            Qk = this.loadMap(mk.from, Gk);
          !this.mapFile && mk.from && (this.mapFile = mk.from), this.mapFile && (this.root = hk(this.mapFile)), Qk && (this.text = Qk)
        }
        consumer() {
          return this.consumerCache || (this.consumerCache = new kk(this.text)), this.consumerCache
        }
        decodeInline(kk) {
          if (/^data:application\/json;charset=utf-?8,/.test(kk) || /^data:application\/json,/.test(kk)) return decodeURIComponent(kk.substr(RegExp.lastMatch.length));
          if (/^data:application\/json;charset=utf-?8;base64,/.test(kk) || /^data:application\/json;base64,/.test(kk)) return mk = kk.substr(RegExp.lastMatch.length), Buffer ? Buffer.from(mk, "base64").toString() : window.atob(mk);
          var mk;
          let Gk = kk.match(/data:application\/json;([^,]+),/)[1];
          throw new Error("Unsupported source map encoding " + Gk)
        }
        getAnnotationURL(kk) {
          return kk.replace(/^\/\*\s*# sourceMappingURL=/, "").trim()
        }
        isMap(kk) {
          return "object" === typeof kk && ("string" === typeof kk.mappings || "string" === typeof kk._mappings || Array.isArray(kk.sections))
        }
        loadAnnotation(kk) {
          let mk = kk.match(/\/\*\s*# sourceMappingURL=/gm);
          if (!mk) return;
          let Gk = kk.lastIndexOf(mk.pop()),
            Qk = kk.indexOf("*/", Gk);
          Gk > -1 && Qk > -1 && (this.annotation = this.getAnnotationURL(kk.substring(Gk, Qk)))
        }
        loadFile(kk) {
          if (this.root = hk(kk), Gk(kk)) return this.mapFile = kk, Qk(kk, "utf-8").toString().trim()
        }
        loadMap(Gk, Qk) {
          if (!1 === Qk) return !1;
          if (Qk) {
            if ("string" === typeof Qk) return Qk;
            if ("function" !== typeof Qk) {
              if (Qk instanceof kk) return mk.fromSourceMap(Qk).toString();
              if (Qk instanceof mk) return Qk.toString();
              if (this.isMap(Qk)) return JSON.stringify(Qk);
              throw new Error("Unsupported previous source map format: " + Qk.toString())
            } {
              let kk = Qk(Gk);
              if (kk) {
                let mk = this.loadFile(kk);
                if (!mk) throw new Error("Unable to load previous source map: " + kk.toString());
                return mk
              }
            }
          } else {
            if (this.inline) return this.decodeInline(this.annotation);
            if (this.annotation) {
              let kk = this.annotation;
              return Gk && (kk = ck(hk(Gk), kk)), this.loadFile(kk)
            }
          }
        }
        startWith(kk, mk) {
          return !!kk && kk.substr(0, mk.length) === mk
        }
        withContent() {
          return !!(this.consumer().sourcesContent && this.consumer().sourcesContent.length > 0)
        }
      }
      return wm = xk, xk.default = xk, wm
    }

    function DG() {
      if (Om) return Ym;
      Om = 1;
      let {
        SourceMapConsumer: kk,
        SourceMapGenerator: mk
      } = lm, {
        fileURLToPath: Gk,
        pathToFileURL: Qk
      } = lm, {
        isAbsolute: hk,
        resolve: ck
      } = lm, {
        nanoid: xk
      } = SG(), Hk = lm, Jk = Cm(), dk = uG(), Zk = Symbol("fromOffsetCache"), jk = Boolean(kk && mk), Mk = Boolean(ck && hk);
      class nk {
        constructor(kk) {
          let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (null === kk || "undefined" === typeof kk || "object" === typeof kk && !kk.toString) throw new Error(`PostCSS received ${kk} instead of CSS string`);
          if (this.css = kk.toString(), "\ufeff" === this.css[0] || "\ufffe" === this.css[0] ? (this.hasBOM = !0, this.css = this.css.slice(1)) : this.hasBOM = !1, mk.from && (!Mk || /^\w+:\/\//.test(mk.from) || hk(mk.from) ? this.file = mk.from : this.file = ck(mk.from)), Mk && jk) {
            let kk = new dk(this.css, mk);
            if (kk.text) {
              this.map = kk;
              let mk = kk.consumer().file;
              !this.file && mk && (this.file = this.mapResolve(mk))
            }
          }
          this.file || (this.id = "<input css " + xk(6) + ">"), this.map && (this.map.file = this.from)
        }
        error(kk, mk, Gk) {
          let hk, ck, xk, Hk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
          if (mk && "object" === typeof mk) {
            let kk = mk,
              Qk = Gk;
            if ("number" === typeof kk.offset) {
              let Qk = this.fromOffset(kk.offset);
              mk = Qk.line, Gk = Qk.col
            } else mk = kk.line, Gk = kk.column;
            if ("number" === typeof Qk.offset) {
              let kk = this.fromOffset(Qk.offset);
              ck = kk.line, xk = kk.col
            } else ck = Qk.line, xk = Qk.column
          } else if (!Gk) {
            let kk = this.fromOffset(mk);
            mk = kk.line, Gk = kk.col
          }
          let dk = this.origin(mk, Gk, ck, xk);
          return hk = dk ? new Jk(kk, void 0 === dk.endLine ? dk.line : {
            column: dk.column,
            line: dk.line
          }, void 0 === dk.endLine ? dk.column : {
            column: dk.endColumn,
            line: dk.endLine
          }, dk.source, dk.file, Hk.plugin) : new Jk(kk, void 0 === ck ? mk : {
            column: Gk,
            line: mk
          }, void 0 === ck ? Gk : {
            column: xk,
            line: ck
          }, this.css, this.file, Hk.plugin), hk.input = {
            column: Gk,
            endColumn: xk,
            endLine: ck,
            line: mk,
            source: this.css
          }, this.file && (Qk && (hk.input.url = Qk(this.file).toString()), hk.input.file = this.file), hk
        }
        fromOffset(kk) {
          let mk, Gk;
          if (this[Zk]) Gk = this[Zk];
          else {
            let kk = this.css.split("\n");
            Gk = new Array(kk.length);
            let mk = 0;
            for (let Qk = 0, hk = kk.length; Qk < hk; Qk++) Gk[Qk] = mk, mk += kk[Qk].length + 1;
            this[Zk] = Gk
          }
          mk = Gk[Gk.length - 1];
          let Qk = 0;
          if (kk >= mk) Qk = Gk.length - 1;
          else {
            let mk, hk = Gk.length - 2;
            for (; Qk < hk;)
              if (mk = Qk + (hk - Qk >> 1), kk < Gk[mk]) hk = mk - 1;
              else {
                if (!(kk >= Gk[mk + 1])) {
                  Qk = mk;
                  break
                }
                Qk = mk + 1
              }
          }
          return {
            col: kk - Gk[Qk] + 1,
            line: Qk + 1
          }
        }
        mapResolve(kk) {
          return /^\w+:\/\//.test(kk) ? kk : ck(this.map.consumer().sourceRoot || this.map.root || ".", kk)
        }
        origin(kk, mk, ck, xk) {
          if (!this.map) return !1;
          let Hk, Jk, dk = this.map.consumer(),
            Zk = dk.originalPositionFor({
              column: mk,
              line: kk
            });
          if (!Zk.source) return !1;
          "number" === typeof ck && (Hk = dk.originalPositionFor({
            column: xk,
            line: ck
          })), Jk = hk(Zk.source) ? Qk(Zk.source) : new URL(Zk.source, this.map.consumer().sourceRoot || Qk(this.map.mapFile));
          let jk = {
            column: Zk.column,
            endColumn: Hk && Hk.column,
            endLine: Hk && Hk.line,
            line: Zk.line,
            url: Jk.toString()
          };
          if ("file:" === Jk.protocol) {
            if (!Gk) throw new Error("file: protocol is not available in this PostCSS build");
            jk.file = Gk(Jk)
          }
          let Mk = dk.sourceContentFor(Zk.source);
          return Mk && (jk.source = Mk), jk
        }
        toJSON() {
          let kk = {};
          for (let mk of ["hasBOM", "css", "file", "id"]) null != this[mk] && (kk[mk] = this[mk]);
          return this.map && (kk.map = {
            ...this.map
          }, kk.map.consumerCache && (kk.map.consumerCache = void 0)), kk
        }
        get from() {
          return this.file || this.id
        }
      }
      return Ym = nk, nk.default = nk, Hk && Hk.registerInput && Hk.registerInput(nk), Ym
    }

    function aG() {
      if (bm) return Km;
      bm = 1;
      let {
        SourceMapConsumer: kk,
        SourceMapGenerator: mk
      } = lm, {
        dirname: Gk,
        relative: Qk,
        resolve: hk,
        sep: ck
      } = lm, {
        pathToFileURL: xk
      } = lm, Hk = DG(), Jk = Boolean(kk && mk), dk = Boolean(Gk && hk && Qk && ck);
      return Km = class {
        constructor(kk, mk, Gk, Qk) {
          this.stringify = kk, this.mapOpts = Gk.map || {}, this.root = mk, this.opts = Gk, this.css = Qk, this.originalCSS = Qk, this.usesFileUrls = !this.mapOpts.from && this.mapOpts.absolute, this.memoizedFileURLs = new Map, this.memoizedPaths = new Map, this.memoizedURLs = new Map
        }
        addAnnotation() {
          let kk;
          kk = this.isInline() ? "data:application/json;base64," + this.toBase64(this.map.toString()) : "string" === typeof this.mapOpts.annotation ? this.mapOpts.annotation : "function" === typeof this.mapOpts.annotation ? this.mapOpts.annotation(this.opts.to, this.root) : this.outputFile() + ".map";
          let mk = "\n";
          this.css.includes("\r\n") && (mk = "\r\n"), this.css += mk + "/*# sourceMappingURL=" + kk + " */"
        }
        applyPrevMaps() {
          for (let mk of this.previous()) {
            let Qk, hk = this.toUrl(this.path(mk.file)),
              ck = mk.root || Gk(mk.file);
            !1 === this.mapOpts.sourcesContent ? (Qk = new kk(mk.text), Qk.sourcesContent && (Qk.sourcesContent = null)) : Qk = mk.consumer(), this.map.applySourceMap(Qk, hk, this.toUrl(this.path(ck)))
          }
        }
        clearAnnotation() {
          if (!1 !== this.mapOpts.annotation)
            if (this.root) {
              let kk;
              for (let mk = this.root.nodes.length - 1; mk >= 0; mk--) kk = this.root.nodes[mk], "comment" === kk.type && 0 === kk.text.indexOf("# sourceMappingURL=") && this.root.removeChild(mk)
            } else this.css && (this.css = this.css.replace(/\n*?\/\*#[\S\s]*?\*\/$/gm, ""))
        }
        generate() {
          if (this.clearAnnotation(), dk && Jk && this.isMap()) return this.generateMap();
          {
            let kk = "";
            return this.stringify(this.root, (mk => {
              kk += mk
            })), [kk]
          }
        }
        generateMap() {
          if (this.root) this.generateString();
          else if (1 === this.previous().length) {
            let kk = this.previous()[0].consumer();
            kk.file = this.outputFile(), this.map = mk.fromSourceMap(kk, {
              ignoreInvalidMapping: !0
            })
          } else this.map = new mk({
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
          this.css = "", this.map = new mk({
            file: this.outputFile(),
            ignoreInvalidMapping: !0
          });
          let kk, Gk, Qk = 1,
            hk = 1,
            ck = "<no source>",
            xk = {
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
          this.stringify(this.root, ((mk, Hk, Jk) => {
            if (this.css += mk, Hk && "end" !== Jk && (xk.generated.line = Qk, xk.generated.column = hk - 1, Hk.source && Hk.source.start ? (xk.source = this.sourcePath(Hk), xk.original.line = Hk.source.start.line, xk.original.column = Hk.source.start.column - 1, this.map.addMapping(xk)) : (xk.source = ck, xk.original.line = 1, xk.original.column = 0, this.map.addMapping(xk))), kk = mk.match(/\n/g), kk ? (Qk += kk.length, Gk = mk.lastIndexOf("\n"), hk = mk.length - Gk) : hk += mk.length, Hk && "start" !== Jk) {
              let kk = Hk.parent || {
                raws: {}
              };
              ("decl" === Hk.type || "atrule" === Hk.type && !Hk.nodes) && Hk === kk.last && !kk.raws.semicolon || (Hk.source && Hk.source.end ? (xk.source = this.sourcePath(Hk), xk.original.line = Hk.source.end.line, xk.original.column = Hk.source.end.column - 1, xk.generated.line = Qk, xk.generated.column = hk - 2, this.map.addMapping(xk)) : (xk.source = ck, xk.original.line = 1, xk.original.column = 0, xk.generated.line = Qk, xk.generated.column = hk - 1, this.map.addMapping(xk)))
            }
          }))
        }
        isAnnotation() {
          return !!this.isInline() || ("undefined" !== typeof this.mapOpts.annotation ? this.mapOpts.annotation : !this.previous().length || this.previous().some((kk => kk.annotation)))
        }
        isInline() {
          if ("undefined" !== typeof this.mapOpts.inline) return this.mapOpts.inline;
          let kk = this.mapOpts.annotation;
          return ("undefined" === typeof kk || !0 === kk) && (!this.previous().length || this.previous().some((kk => kk.inline)))
        }
        isMap() {
          return "undefined" !== typeof this.opts.map ? !!this.opts.map : this.previous().length > 0
        }
        isSourcesContent() {
          return "undefined" !== typeof this.mapOpts.sourcesContent ? this.mapOpts.sourcesContent : !this.previous().length || this.previous().some((kk => kk.withContent()))
        }
        outputFile() {
          return this.opts.to ? this.path(this.opts.to) : this.opts.from ? this.path(this.opts.from) : "to.css"
        }
        path(kk) {
          if (this.mapOpts.absolute) return kk;
          if (60 === kk.charCodeAt(0)) return kk;
          if (/^\w+:\/\//.test(kk)) return kk;
          let mk = this.memoizedPaths.get(kk);
          if (mk) return mk;
          let ck = this.opts.to ? Gk(this.opts.to) : ".";
          "string" === typeof this.mapOpts.annotation && (ck = Gk(hk(ck, this.mapOpts.annotation)));
          let xk = Qk(ck, kk);
          return this.memoizedPaths.set(kk, xk), xk
        }
        previous() {
          if (!this.previousMaps)
            if (this.previousMaps = [], this.root) this.root.walk((kk => {
              if (kk.source && kk.source.input.map) {
                let mk = kk.source.input.map;
                this.previousMaps.includes(mk) || this.previousMaps.push(mk)
              }
            }));
            else {
              let kk = new Hk(this.originalCSS, this.opts);
              kk.map && this.previousMaps.push(kk.map)
            } return this.previousMaps
        }
        setSourcesContent() {
          let kk = {};
          if (this.root) this.root.walk((mk => {
            if (mk.source) {
              let Gk = mk.source.input.from;
              if (Gk && !kk[Gk]) {
                kk[Gk] = !0;
                let Qk = this.usesFileUrls ? this.toFileUrl(Gk) : this.toUrl(this.path(Gk));
                this.map.setSourceContent(Qk, mk.source.input.css)
              }
            }
          }));
          else if (this.css) {
            let kk = this.opts.from ? this.toUrl(this.path(this.opts.from)) : "<no source>";
            this.map.setSourceContent(kk, this.css)
          }
        }
        sourcePath(kk) {
          return this.mapOpts.from ? this.toUrl(this.mapOpts.from) : this.usesFileUrls ? this.toFileUrl(kk.source.input.from) : this.toUrl(this.path(kk.source.input.from))
        }
        toBase64(kk) {
          return Buffer ? Buffer.from(kk).toString("base64") : window.btoa(unescape(encodeURIComponent(kk)))
        }
        toFileUrl(kk) {
          let mk = this.memoizedFileURLs.get(kk);
          if (mk) return mk;
          if (xk) {
            let mk = xk(kk).toString();
            return this.memoizedFileURLs.set(kk, mk), mk
          }
          throw new Error("`map.absolute` option is not available in this PostCSS build")
        }
        toUrl(kk) {
          let mk = this.memoizedURLs.get(kk);
          if (mk) return mk;
          "\\" === ck && (kk = kk.replace(/\\/g, "/"));
          let Gk = encodeURI(kk).replace(/[#?]/g, encodeURIComponent);
          return this.memoizedURLs.set(kk, Gk), Gk
        }
      }
    }

    function wG() {
      if (Bm) return tm;
      Bm = 1;
      let kk = TG();
      class mk extends kk {
        constructor(kk) {
          super(kk), this.type = "comment"
        }
      }
      return tm = mk, mk.default = mk, tm
    }

    function EG() {
      if (Wm) return Nm;
      Wm = 1;
      let kk, mk, Gk, Qk, {
          isClean: hk,
          my: ck
        } = LG(),
        xk = vG(),
        Hk = wG(),
        Jk = TG();

      function dk(kk) {
        return kk.map((kk => (kk.nodes && (kk.nodes = dk(kk.nodes)), delete kk.source, kk)))
      }

      function Zk(kk) {
        if (kk[hk] = !1, kk.proxyOf.nodes)
          for (let mk of kk.proxyOf.nodes) Zk(mk)
      }
      class jk extends Jk {
        append() {
          for (var kk = arguments.length, mk = new Array(kk), Gk = 0; Gk < kk; Gk++) mk[Gk] = arguments[Gk];
          for (let Qk of mk) {
            let kk = this.normalize(Qk, this.last);
            for (let mk of kk) this.proxyOf.nodes.push(mk)
          }
          return this.markDirty(), this
        }
        cleanRaws(kk) {
          if (super.cleanRaws(kk), this.nodes)
            for (let mk of this.nodes) mk.cleanRaws(kk)
        }
        each(kk) {
          if (!this.proxyOf.nodes) return;
          let mk, Gk, Qk = this.getIterator();
          for (; this.indexes[Qk] < this.proxyOf.nodes.length && (mk = this.indexes[Qk], Gk = kk(this.proxyOf.nodes[mk], mk), !1 !== Gk);) this.indexes[Qk] += 1;
          return delete this.indexes[Qk], Gk
        }
        every(kk) {
          return this.nodes.every(kk)
        }
        getIterator() {
          this.lastEach || (this.lastEach = 0), this.indexes || (this.indexes = {}), this.lastEach += 1;
          let kk = this.lastEach;
          return this.indexes[kk] = 0, kk
        }
        getProxyProcessor() {
          return {
            get: (kk, mk) => "proxyOf" === mk ? kk : kk[mk] ? "each" === mk || "string" === typeof mk && mk.startsWith("walk") ? function() {
              for (var Gk = arguments.length, Qk = new Array(Gk), hk = 0; hk < Gk; hk++) Qk[hk] = arguments[hk];
              return kk[mk](...Qk.map((kk => "function" === typeof kk ? (mk, Gk) => kk(mk.toProxy(), Gk) : kk)))
            } : "every" === mk || "some" === mk ? Gk => kk[mk]((function(kk) {
              for (var mk = arguments.length, Qk = new Array(mk > 1 ? mk - 1 : 0), hk = 1; hk < mk; hk++) Qk[hk - 1] = arguments[hk];
              return Gk(kk.toProxy(), ...Qk)
            })) : "root" === mk ? () => kk.root().toProxy() : "nodes" === mk ? kk.nodes.map((kk => kk.toProxy())) : "first" === mk || "last" === mk ? kk[mk].toProxy() : kk[mk] : kk[mk],
            set: (kk, mk, Gk) => (kk[mk] === Gk || (kk[mk] = Gk, "name" !== mk && "params" !== mk && "selector" !== mk || kk.markDirty()), !0)
          }
        }
        index(kk) {
          return "number" === typeof kk ? kk : (kk.proxyOf && (kk = kk.proxyOf), this.proxyOf.nodes.indexOf(kk))
        }
        insertAfter(kk, mk) {
          let Gk, Qk = this.index(kk),
            hk = this.normalize(mk, this.proxyOf.nodes[Qk]).reverse();
          Qk = this.index(kk);
          for (let ck of hk) this.proxyOf.nodes.splice(Qk + 1, 0, ck);
          for (let ck in this.indexes) Gk = this.indexes[ck], Qk < Gk && (this.indexes[ck] = Gk + hk.length);
          return this.markDirty(), this
        }
        insertBefore(kk, mk) {
          let Gk, Qk = this.index(kk),
            hk = 0 === Qk && "prepend",
            ck = this.normalize(mk, this.proxyOf.nodes[Qk], hk).reverse();
          Qk = this.index(kk);
          for (let xk of ck) this.proxyOf.nodes.splice(Qk, 0, xk);
          for (let xk in this.indexes) Gk = this.indexes[xk], Qk <= Gk && (this.indexes[xk] = Gk + ck.length);
          return this.markDirty(), this
        }
        normalize(Qk, Jk) {
          if ("string" === typeof Qk) Qk = dk(kk(Qk).nodes);
          else if ("undefined" === typeof Qk) Qk = [];
          else if (Array.isArray(Qk)) {
            Qk = Qk.slice(0);
            for (let kk of Qk) kk.parent && kk.parent.removeChild(kk, "ignore")
          } else if ("root" === Qk.type && "document" !== this.type) {
            Qk = Qk.nodes.slice(0);
            for (let kk of Qk) kk.parent && kk.parent.removeChild(kk, "ignore")
          } else if (Qk.type) Qk = [Qk];
          else if (Qk.prop) {
            if ("undefined" === typeof Qk.value) throw new Error("Value field is missed in node creation");
            "string" !== typeof Qk.value && (Qk.value = String(Qk.value)), Qk = [new xk(Qk)]
          } else if (Qk.selector) Qk = [new mk(Qk)];
          else if (Qk.name) Qk = [new Gk(Qk)];
          else {
            if (!Qk.text) throw new Error("Unknown node type in node creation");
            Qk = [new Hk(Qk)]
          }
          return Qk.map((kk => (kk[ck] || jk.rebuild(kk), (kk = kk.proxyOf).parent && kk.parent.removeChild(kk), kk[hk] && Zk(kk), "undefined" === typeof kk.raws.before && Jk && "undefined" !== typeof Jk.raws.before && (kk.raws.before = Jk.raws.before.replace(/\S/g, "")), kk.parent = this.proxyOf, kk)))
        }
        prepend() {
          for (var kk = arguments.length, mk = new Array(kk), Gk = 0; Gk < kk; Gk++) mk[Gk] = arguments[Gk];
          mk = mk.reverse();
          for (let Qk of mk) {
            let kk = this.normalize(Qk, this.first, "prepend").reverse();
            for (let mk of kk) this.proxyOf.nodes.unshift(mk);
            for (let mk in this.indexes) this.indexes[mk] = this.indexes[mk] + kk.length
          }
          return this.markDirty(), this
        }
        push(kk) {
          return kk.parent = this, this.proxyOf.nodes.push(kk), this
        }
        removeAll() {
          for (let kk of this.proxyOf.nodes) kk.parent = void 0;
          return this.proxyOf.nodes = [], this.markDirty(), this
        }
        removeChild(kk) {
          let mk;
          kk = this.index(kk), this.proxyOf.nodes[kk].parent = void 0, this.proxyOf.nodes.splice(kk, 1);
          for (let Gk in this.indexes) mk = this.indexes[Gk], mk >= kk && (this.indexes[Gk] = mk - 1);
          return this.markDirty(), this
        }
        replaceValues(kk, mk, Gk) {
          return Gk || (Gk = mk, mk = {}), this.walkDecls((Qk => {
            mk.props && !mk.props.includes(Qk.prop) || mk.fast && !Qk.value.includes(mk.fast) || (Qk.value = Qk.value.replace(kk, Gk))
          })), this.markDirty(), this
        }
        some(kk) {
          return this.nodes.some(kk)
        }
        walk(kk) {
          return this.each(((mk, Gk) => {
            let Qk;
            try {
              Qk = kk(mk, Gk)
            } catch (hk) {
              throw mk.addToError(hk)
            }
            return !1 !== Qk && mk.walk && (Qk = mk.walk(kk)), Qk
          }))
        }
        walkAtRules(kk, mk) {
          return mk ? kk instanceof RegExp ? this.walk(((Gk, Qk) => {
            if ("atrule" === Gk.type && kk.test(Gk.name)) return mk(Gk, Qk)
          })) : this.walk(((Gk, Qk) => {
            if ("atrule" === Gk.type && Gk.name === kk) return mk(Gk, Qk)
          })) : (mk = kk, this.walk(((kk, Gk) => {
            if ("atrule" === kk.type) return mk(kk, Gk)
          })))
        }
        walkComments(kk) {
          return this.walk(((mk, Gk) => {
            if ("comment" === mk.type) return kk(mk, Gk)
          }))
        }
        walkDecls(kk, mk) {
          return mk ? kk instanceof RegExp ? this.walk(((Gk, Qk) => {
            if ("decl" === Gk.type && kk.test(Gk.prop)) return mk(Gk, Qk)
          })) : this.walk(((Gk, Qk) => {
            if ("decl" === Gk.type && Gk.prop === kk) return mk(Gk, Qk)
          })) : (mk = kk, this.walk(((kk, Gk) => {
            if ("decl" === kk.type) return mk(kk, Gk)
          })))
        }
        walkRules(kk, mk) {
          return mk ? kk instanceof RegExp ? this.walk(((Gk, Qk) => {
            if ("rule" === Gk.type && kk.test(Gk.selector)) return mk(Gk, Qk)
          })) : this.walk(((Gk, Qk) => {
            if ("rule" === Gk.type && Gk.selector === kk) return mk(Gk, Qk)
          })) : (mk = kk, this.walk(((kk, Gk) => {
            if ("rule" === kk.type) return mk(kk, Gk)
          })))
        }
        get first() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[0]
        }
        get last() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[this.proxyOf.nodes.length - 1]
        }
      }
      return jk.registerParse = mk => {
        kk = mk
      }, jk.registerRule = kk => {
        mk = kk
      }, jk.registerAtRule = kk => {
        Gk = kk
      }, jk.registerRoot = kk => {
        Qk = kk
      }, Nm = jk, jk.default = jk, jk.rebuild = kk => {
        "atrule" === kk.type ? Object.setPrototypeOf(kk, Gk.prototype) : "rule" === kk.type ? Object.setPrototypeOf(kk, mk.prototype) : "decl" === kk.type ? Object.setPrototypeOf(kk, xk.prototype) : "comment" === kk.type ? Object.setPrototypeOf(kk, Hk.prototype) : "root" === kk.type && Object.setPrototypeOf(kk, Qk.prototype), kk[ck] = !0, kk.nodes && kk.nodes.forEach((kk => {
          jk.rebuild(kk)
        }))
      }, Nm
    }

    function YG() {
      if (zm) return Vm;
      zm = 1;
      let kk, mk, Gk = EG();
      class Qk extends Gk {
        constructor(kk) {
          super({
            type: "document",
            ...kk
          }), this.nodes || (this.nodes = [])
        }
        toResult() {
          let Gk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new kk(new mk, this, Gk).stringify()
        }
      }
      return Qk.registerLazyResult = mk => {
        kk = mk
      }, Qk.registerProcessor = kk => {
        mk = kk
      }, Vm = Qk, Qk.default = Qk, Vm
    }

    function OG() {
      if (ym) return Am;
      ym = 1;
      let kk = {};
      return Am = function(mk) {
        kk[mk] || (kk[mk] = !0, "undefined" !== typeof console && console.warn && console.warn(mk))
      }
    }

    function KG() {
      if (fm) return Fm;
      fm = 1;
      class kk {
        constructor(kk) {
          let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.type = "warning", this.text = kk, mk.node && mk.node.source) {
            let kk = mk.node.rangeBy(mk);
            this.line = kk.start.line, this.column = kk.start.column, this.endLine = kk.end.line, this.endColumn = kk.end.column
          }
          for (let Gk in mk) this[Gk] = mk[Gk]
        }
        toString() {
          return this.node ? this.node.error(this.text, {
            index: this.index,
            plugin: this.plugin,
            word: this.word
          }).message : this.plugin ? this.plugin + ": " + this.text : this.text
        }
      }
      return Fm = kk, kk.default = kk, Fm
    }

    function bG() {
      if (sm) return rm;
      sm = 1;
      let kk = KG();
      class mk {
        constructor(kk, mk, Gk) {
          this.processor = kk, this.messages = [], this.root = mk, this.opts = Gk, this.css = void 0, this.map = void 0
        }
        toString() {
          return this.css
        }
        warn(mk) {
          let Gk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          Gk.plugin || this.lastPlugin && this.lastPlugin.postcssPlugin && (Gk.plugin = this.lastPlugin.postcssPlugin);
          let Qk = new kk(mk, Gk);
          return this.messages.push(Qk), Qk
        }
        warnings() {
          return this.messages.filter((kk => "warning" === kk.type))
        }
        get content() {
          return this.css
        }
      }
      return rm = mk, mk.default = mk, rm
    }

    function tG() {
      if (QG) return GG;
      QG = 1;
      let kk = EG();
      class mk extends kk {
        constructor(kk) {
          super(kk), this.type = "atrule"
        }
        append() {
          return this.proxyOf.nodes || (this.nodes = []), super.append(...arguments)
        }
        prepend() {
          return this.proxyOf.nodes || (this.nodes = []), super.prepend(...arguments)
        }
      }
      return GG = mk, mk.default = mk, kk.registerAtRule(mk), GG
    }

    function BG() {
      if (cG) return hG;
      cG = 1;
      let kk, mk, Gk = EG();
      class Qk extends Gk {
        constructor(kk) {
          super(kk), this.type = "root", this.nodes || (this.nodes = [])
        }
        normalize(kk, mk, Gk) {
          let Qk = super.normalize(kk);
          if (mk)
            if ("prepend" === Gk) this.nodes.length > 1 ? mk.raws.before = this.nodes[1].raws.before : delete mk.raws.before;
            else if (this.first !== mk)
            for (let hk of Qk) hk.raws.before = mk.raws.before;
          return Qk
        }
        removeChild(kk, mk) {
          let Gk = this.index(kk);
          return !mk && 0 === Gk && this.nodes.length > 1 && (this.nodes[1].raws.before = this.nodes[Gk].raws.before), super.removeChild(kk)
        }
        toResult() {
          let Gk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new kk(new mk, this, Gk).stringify()
        }
      }
      return Qk.registerLazyResult = mk => {
        kk = mk
      }, Qk.registerProcessor = kk => {
        mk = kk
      }, hG = Qk, Qk.default = Qk, Gk.registerRoot(Qk), hG
    }

    function NG() {
      if (HG) return xG;
      HG = 1;
      let kk = {
        comma: mk => kk.split(mk, [","], !0),
        space: mk => kk.split(mk, [" ", "\n", "\t"]),
        split(kk, mk, Gk) {
          let Qk = [],
            hk = "",
            ck = !1,
            xk = 0,
            Hk = !1,
            Jk = "",
            dk = !1;
          for (let Zk of kk) dk ? dk = !1 : "\\" === Zk ? dk = !0 : Hk ? Zk === Jk && (Hk = !1) : '"' === Zk || "'" === Zk ? (Hk = !0, Jk = Zk) : "(" === Zk ? xk += 1 : ")" === Zk ? xk > 0 && (xk -= 1) : 0 === xk && mk.includes(Zk) && (ck = !0), ck ? ("" !== hk && Qk.push(hk.trim()), hk = "", ck = !1) : hk += Zk;
          return (Gk || "" !== hk) && Qk.push(hk.trim()), Qk
        }
      };
      return xG = kk, kk.default = kk, xG
    }

    function WG() {
      if (dG) return JG;
      dG = 1;
      let kk = EG(),
        mk = NG();
      class Gk extends kk {
        constructor(kk) {
          super(kk), this.type = "rule", this.nodes || (this.nodes = [])
        }
        get selectors() {
          return mk.comma(this.selector)
        }
        set selectors(kk) {
          let mk = this.selector ? this.selector.match(/,\s*/) : null,
            Gk = mk ? mk[0] : "," + this.raw("between", "beforeOpen");
          this.selector = kk.join(Gk)
        }
      }
      return JG = Gk, Gk.default = Gk, kk.registerRule(Gk), JG
    }

    function VG() {
      if (jG) return ZG;
      jG = 1;
      let kk = vG(),
        mk = function() {
          if (mG) return kG;
          mG = 1;
          const kk = "'".charCodeAt(0),
            mk = '"'.charCodeAt(0),
            Gk = "\\".charCodeAt(0),
            Qk = "/".charCodeAt(0),
            hk = "\n".charCodeAt(0),
            ck = " ".charCodeAt(0),
            xk = "\f".charCodeAt(0),
            Hk = "\t".charCodeAt(0),
            Jk = "\r".charCodeAt(0),
            dk = "[".charCodeAt(0),
            Zk = "]".charCodeAt(0),
            jk = "(".charCodeAt(0),
            Mk = ")".charCodeAt(0),
            nk = "{".charCodeAt(0),
            ek = "}".charCodeAt(0),
            Xk = ";".charCodeAt(0),
            Uk = "*".charCodeAt(0),
            gk = ":".charCodeAt(0),
            lk = "@".charCodeAt(0),
            pk = /[\t\n\f\r "#'()/;[\\\]{}]/g,
            qk = /[\t\n\f\r !"#'():;@[\\\]{}]|\/(?=\*)/g,
            Ck = /.[\r\n"'(/\\]/,
            Rk = /[\da-f]/i;
          return kG = function(Pk) {
            let Lk, ik, Ik, Tk, vk, Sk, uk, Dk, ak, wk, Ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
              Yk = Pk.css.valueOf(),
              Ok = Ek.ignoreErrors,
              Kk = Yk.length,
              bk = 0,
              tk = [],
              Bk = [];

            function Nk(kk) {
              throw Pk.error("Unclosed " + kk, bk)
            }
            return {
              back: function(kk) {
                Bk.push(kk)
              },
              endOfFile: function() {
                return 0 === Bk.length && bk >= Kk
              },
              nextToken: function(Pk) {
                if (Bk.length) return Bk.pop();
                if (bk >= Kk) return;
                let Ek = !!Pk && Pk.ignoreUnclosed;
                switch (Lk = Yk.charCodeAt(bk), Lk) {
                  case hk:
                  case ck:
                  case Hk:
                  case Jk:
                  case xk:
                    ik = bk;
                    do {
                      ik += 1, Lk = Yk.charCodeAt(ik)
                    } while (Lk === ck || Lk === hk || Lk === Hk || Lk === Jk || Lk === xk);
                    wk = ["space", Yk.slice(bk, ik)], bk = ik - 1;
                    break;
                  case dk:
                  case Zk:
                  case nk:
                  case ek:
                  case gk:
                  case Xk:
                  case Mk: {
                    let kk = String.fromCharCode(Lk);
                    wk = [kk, kk, bk];
                    break
                  }
                  case jk:
                    if (Dk = tk.length ? tk.pop()[1] : "", ak = Yk.charCodeAt(bk + 1), "url" === Dk && ak !== kk && ak !== mk && ak !== ck && ak !== hk && ak !== Hk && ak !== xk && ak !== Jk) {
                      ik = bk;
                      do {
                        if (Sk = !1, ik = Yk.indexOf(")", ik + 1), -1 === ik) {
                          if (Ok || Ek) {
                            ik = bk;
                            break
                          }
                          Nk("bracket")
                        }
                        for (uk = ik; Yk.charCodeAt(uk - 1) === Gk;) uk -= 1, Sk = !Sk
                      } while (Sk);
                      wk = ["brackets", Yk.slice(bk, ik + 1), bk, ik], bk = ik
                    } else ik = Yk.indexOf(")", bk + 1), Tk = Yk.slice(bk, ik + 1), -1 === ik || Ck.test(Tk) ? wk = ["(", "(", bk] : (wk = ["brackets", Tk, bk, ik], bk = ik);
                    break;
                  case kk:
                  case mk:
                    Ik = Lk === kk ? "'" : '"', ik = bk;
                    do {
                      if (Sk = !1, ik = Yk.indexOf(Ik, ik + 1), -1 === ik) {
                        if (Ok || Ek) {
                          ik = bk + 1;
                          break
                        }
                        Nk("string")
                      }
                      for (uk = ik; Yk.charCodeAt(uk - 1) === Gk;) uk -= 1, Sk = !Sk
                    } while (Sk);
                    wk = ["string", Yk.slice(bk, ik + 1), bk, ik], bk = ik;
                    break;
                  case lk:
                    pk.lastIndex = bk + 1, pk.test(Yk), ik = 0 === pk.lastIndex ? Yk.length - 1 : pk.lastIndex - 2, wk = ["at-word", Yk.slice(bk, ik + 1), bk, ik], bk = ik;
                    break;
                  case Gk:
                    for (ik = bk, vk = !0; Yk.charCodeAt(ik + 1) === Gk;) ik += 1, vk = !vk;
                    if (Lk = Yk.charCodeAt(ik + 1), vk && Lk !== Qk && Lk !== ck && Lk !== hk && Lk !== Hk && Lk !== Jk && Lk !== xk && (ik += 1, Rk.test(Yk.charAt(ik)))) {
                      for (; Rk.test(Yk.charAt(ik + 1));) ik += 1;
                      Yk.charCodeAt(ik + 1) === ck && (ik += 1)
                    }
                    wk = ["word", Yk.slice(bk, ik + 1), bk, ik], bk = ik;
                    break;
                  default:
                    Lk === Qk && Yk.charCodeAt(bk + 1) === Uk ? (ik = Yk.indexOf("*/", bk + 2) + 1, 0 === ik && (Ok || Ek ? ik = Yk.length : Nk("comment")), wk = ["comment", Yk.slice(bk, ik + 1), bk, ik], bk = ik) : (qk.lastIndex = bk + 1, qk.test(Yk), ik = 0 === qk.lastIndex ? Yk.length - 1 : qk.lastIndex - 2, wk = ["word", Yk.slice(bk, ik + 1), bk, ik], tk.push(wk), bk = ik)
                }
                return bk++, wk
              },
              position: function() {
                return bk
              }
            }
          }, kG
        }(),
        Gk = wG(),
        Qk = tG(),
        hk = BG(),
        ck = WG();
      const xk = {
        empty: !0,
        space: !0
      };
      return ZG = class {
        constructor(kk) {
          this.input = kk, this.root = new hk, this.current = this.root, this.spaces = "", this.semicolon = !1, this.createTokenizer(), this.root.source = {
            input: kk,
            start: {
              column: 1,
              line: 1,
              offset: 0
            }
          }
        }
        atrule(kk) {
          let mk, Gk, hk, ck = new Qk;
          ck.name = kk[1].slice(1), "" === ck.name && this.unnamedAtrule(ck, kk), this.init(ck, kk[2]);
          let xk = !1,
            Hk = !1,
            Jk = [],
            dk = [];
          for (; !this.tokenizer.endOfFile();) {
            if (mk = (kk = this.tokenizer.nextToken())[0], "(" === mk || "[" === mk ? dk.push("(" === mk ? ")" : "]") : "{" === mk && dk.length > 0 ? dk.push("}") : mk === dk[dk.length - 1] && dk.pop(), 0 === dk.length) {
              if (";" === mk) {
                ck.source.end = this.zC(kk[2]), ck.source.end.offset++, this.semicolon = !0;
                break
              }
              if ("{" === mk) {
                Hk = !0;
                break
              }
              if ("}" === mk) {
                if (Jk.length > 0) {
                  for (hk = Jk.length - 1, Gk = Jk[hk]; Gk && "space" === Gk[0];) Gk = Jk[--hk];
                  Gk && (ck.source.end = this.zC(Gk[3] || Gk[2]), ck.source.end.offset++)
                }
                this.end(kk);
                break
              }
              Jk.push(kk)
            } else Jk.push(kk);
            if (this.tokenizer.endOfFile()) {
              xk = !0;
              break
            }
          }
          ck.raws.between = this.spacesAndCommentsFromEnd(Jk), Jk.length ? (ck.raws.afterName = this.spacesAndCommentsFromStart(Jk), this.raw(ck, "params", Jk), xk && (kk = Jk[Jk.length - 1], ck.source.end = this.zC(kk[3] || kk[2]), ck.source.end.offset++, this.spaces = ck.raws.between, ck.raws.between = "")) : (ck.raws.afterName = "", ck.params = ""), Hk && (ck.nodes = [], this.current = ck)
        }
        checkMissedSemicolon(kk) {
          let mk = this.colon(kk);
          if (!1 === mk) return;
          let Gk, Qk = 0;
          for (let hk = mk - 1; hk >= 0 && (Gk = kk[hk], "space" === Gk[0] || (Qk += 1, 2 !== Qk)); hk--);
          throw this.input.error("Missed semicolon", "word" === Gk[0] ? Gk[3] + 1 : Gk[2])
        }
        colon(kk) {
          let mk, Gk, Qk, hk = 0;
          for (let [ck, xk] of kk.entries()) {
            if (mk = xk, Gk = mk[0], "(" === Gk && (hk += 1), ")" === Gk && (hk -= 1), 0 === hk && ":" === Gk) {
              if (Qk) {
                if ("word" === Qk[0] && "progid" === Qk[1]) continue;
                return ck
              }
              this.doubleColon(mk)
            }
            Qk = mk
          }
          return !1
        }
        comment(kk) {
          let mk = new Gk;
          this.init(mk, kk[2]), mk.source.end = this.zC(kk[3] || kk[2]), mk.source.end.offset++;
          let Qk = kk[1].slice(2, -2);
          if (/^\s*$/.test(Qk)) mk.text = "", mk.raws.left = Qk, mk.raws.right = "";
          else {
            let kk = Qk.match(/^(\s*)([^]*\S)(\s*)$/);
            mk.text = kk[2], mk.raws.left = kk[1], mk.raws.right = kk[3]
          }
        }
        createTokenizer() {
          this.tokenizer = mk(this.input)
        }
        decl(mk, Gk) {
          let Qk = new kk;
          this.init(Qk, mk[0][2]);
          let hk, ck = mk[mk.length - 1];
          for (";" === ck[0] && (this.semicolon = !0, mk.pop()), Qk.source.end = this.zC(ck[3] || ck[2] || function(kk) {
              for (let mk = kk.length - 1; mk >= 0; mk--) {
                let Gk = kk[mk],
                  Qk = Gk[3] || Gk[2];
                if (Qk) return Qk
              }
            }(mk)), Qk.source.end.offset++;
            "word" !== mk[0][0];) 1 === mk.length && this.unknownWord(mk), Qk.raws.before += mk.shift()[1];
          for (Qk.source.start = this.zC(mk[0][2]), Qk.prop = ""; mk.length;) {
            let kk = mk[0][0];
            if (":" === kk || "space" === kk || "comment" === kk) break;
            Qk.prop += mk.shift()[1]
          }
          for (Qk.raws.between = ""; mk.length;) {
            if (hk = mk.shift(), ":" === hk[0]) {
              Qk.raws.between += hk[1];
              break
            }
            "word" === hk[0] && /\w/.test(hk[1]) && this.unknownWord([hk]), Qk.raws.between += hk[1]
          }
          "_" !== Qk.prop[0] && "*" !== Qk.prop[0] || (Qk.raws.before += Qk.prop[0], Qk.prop = Qk.prop.slice(1));
          let xk, Hk = [];
          for (; mk.length && (xk = mk[0][0], "space" === xk || "comment" === xk);) Hk.push(mk.shift());
          this.precheckMissedSemicolon(mk);
          for (let kk = mk.length - 1; kk >= 0; kk--) {
            if (hk = mk[kk], "!important" === hk[1].toLowerCase()) {
              Qk.important = !0;
              let Gk = this.stringFrom(mk, kk);
              Gk = this.spacesFromEnd(mk) + Gk, " !important" !== Gk && (Qk.raws.important = Gk);
              break
            }
            if ("important" === hk[1].toLowerCase()) {
              let Gk = mk.slice(0),
                hk = "";
              for (let mk = kk; mk > 0; mk--) {
                let kk = Gk[mk][0];
                if (0 === hk.trim().indexOf("!") && "space" !== kk) break;
                hk = Gk.pop()[1] + hk
              }
              0 === hk.trim().indexOf("!") && (Qk.important = !0, Qk.raws.important = hk, mk = Gk)
            }
            if ("space" !== hk[0] && "comment" !== hk[0]) break
          }
          mk.some((kk => "space" !== kk[0] && "comment" !== kk[0])) && (Qk.raws.between += Hk.map((kk => kk[1])).join(""), Hk = []), this.raw(Qk, "value", Hk.concat(mk), Gk), Qk.value.includes(":") && !Gk && this.checkMissedSemicolon(mk)
        }
        doubleColon(kk) {
          throw this.input.error("Double colon", {
            offset: kk[2]
          }, {
            offset: kk[2] + kk[1].length
          })
        }
        emptyRule(kk) {
          let mk = new ck;
          this.init(mk, kk[2]), mk.selector = "", mk.raws.between = "", this.current = mk
        }
        end(kk) {
          this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.semicolon = !1, this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.spaces = "", this.current.parent ? (this.current.source.end = this.zC(kk[2]), this.current.source.end.offset++, this.current = this.current.parent) : this.unexpectedClose(kk)
        }
        endFile() {
          this.current.parent && this.unclosedBlock(), this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.root.source.end = this.zC(this.tokenizer.position())
        }
        freeSemicolon(kk) {
          if (this.spaces += kk[1], this.current.nodes) {
            let kk = this.current.nodes[this.current.nodes.length - 1];
            kk && "rule" === kk.type && !kk.raws.ownSemicolon && (kk.raws.ownSemicolon = this.spaces, this.spaces = "")
          }
        }
        zC(kk) {
          let mk = this.input.fromOffset(kk);
          return {
            column: mk.col,
            line: mk.line,
            offset: kk
          }
        }
        init(kk, mk) {
          this.current.push(kk), kk.source = {
            input: this.input,
            start: this.zC(mk)
          }, kk.raws.before = this.spaces, this.spaces = "", "comment" !== kk.type && (this.semicolon = !1)
        }
        other(kk) {
          let mk = !1,
            Gk = null,
            Qk = !1,
            hk = null,
            ck = [],
            xk = kk[1].startsWith("--"),
            Hk = [],
            Jk = kk;
          for (; Jk;) {
            if (Gk = Jk[0], Hk.push(Jk), "(" === Gk || "[" === Gk) hk || (hk = Jk), ck.push("(" === Gk ? ")" : "]");
            else if (xk && Qk && "{" === Gk) hk || (hk = Jk), ck.push("}");
            else if (0 === ck.length) {
              if (";" === Gk) {
                if (Qk) return void this.decl(Hk, xk);
                break
              }
              if ("{" === Gk) return void this.rule(Hk);
              if ("}" === Gk) {
                this.tokenizer.back(Hk.pop()), mk = !0;
                break
              }
              ":" === Gk && (Qk = !0)
            } else Gk === ck[ck.length - 1] && (ck.pop(), 0 === ck.length && (hk = null));
            Jk = this.tokenizer.nextToken()
          }
          if (this.tokenizer.endOfFile() && (mk = !0), ck.length > 0 && this.unclosedBracket(hk), mk && Qk) {
            if (!xk)
              for (; Hk.length && (Jk = Hk[Hk.length - 1][0], "space" === Jk || "comment" === Jk);) this.tokenizer.back(Hk.pop());
            this.decl(Hk, xk)
          } else this.unknownWord(Hk)
        }
        parse() {
          let kk;
          for (; !this.tokenizer.endOfFile();) switch (kk = this.tokenizer.nextToken(), kk[0]) {
            case "space":
              this.spaces += kk[1];
              break;
            case ";":
              this.freeSemicolon(kk);
              break;
            case "}":
              this.end(kk);
              break;
            case "comment":
              this.comment(kk);
              break;
            case "at-word":
              this.atrule(kk);
              break;
            case "{":
              this.emptyRule(kk);
              break;
            default:
              this.other(kk)
          }
          this.endFile()
        }
        precheckMissedSemicolon() {}
        raw(kk, mk, Gk, Qk) {
          let hk, ck, Hk, Jk, dk = Gk.length,
            Zk = "",
            jk = !0;
          for (let Mk = 0; Mk < dk; Mk += 1) hk = Gk[Mk], ck = hk[0], "space" !== ck || Mk !== dk - 1 || Qk ? "comment" === ck ? (Jk = Gk[Mk - 1] ? Gk[Mk - 1][0] : "empty", Hk = Gk[Mk + 1] ? Gk[Mk + 1][0] : "empty", xk[Jk] || xk[Hk] || "," === Zk.slice(-1) ? jk = !1 : Zk += hk[1]) : Zk += hk[1] : jk = !1;
          if (!jk) {
            let Qk = Gk.reduce(((kk, mk) => kk + mk[1]), "");
            kk.raws[mk] = {
              raw: Qk,
              value: Zk
            }
          }
          kk[mk] = Zk
        }
        rule(kk) {
          kk.pop();
          let mk = new ck;
          this.init(mk, kk[0][2]), mk.raws.between = this.spacesAndCommentsFromEnd(kk), this.raw(mk, "selector", kk), this.current = mk
        }
        spacesAndCommentsFromEnd(kk) {
          let mk, Gk = "";
          for (; kk.length && (mk = kk[kk.length - 1][0], "space" === mk || "comment" === mk);) Gk = kk.pop()[1] + Gk;
          return Gk
        }
        spacesAndCommentsFromStart(kk) {
          let mk, Gk = "";
          for (; kk.length && (mk = kk[0][0], "space" === mk || "comment" === mk);) Gk += kk.shift()[1];
          return Gk
        }
        spacesFromEnd(kk) {
          let mk, Gk = "";
          for (; kk.length && (mk = kk[kk.length - 1][0], "space" === mk);) Gk = kk.pop()[1] + Gk;
          return Gk
        }
        stringFrom(kk, mk) {
          let Gk = "";
          for (let Qk = mk; Qk < kk.length; Qk++) Gk += kk[Qk][1];
          return kk.splice(mk, kk.length - mk), Gk
        }
        unclosedBlock() {
          let kk = this.current.source.start;
          throw this.input.error("Unclosed block", kk.line, kk.column)
        }
        unclosedBracket(kk) {
          throw this.input.error("Unclosed bracket", {
            offset: kk[2]
          }, {
            offset: kk[2] + 1
          })
        }
        unexpectedClose(kk) {
          throw this.input.error("Unexpected }", {
            offset: kk[2]
          }, {
            offset: kk[2] + 1
          })
        }
        unknownWord(kk) {
          throw this.input.error("Unknown word", {
            offset: kk[0][2]
          }, {
            offset: kk[0][2] + kk[0][1].length
          })
        }
        unnamedAtrule(kk, mk) {
          throw this.input.error("At-rule without name", {
            offset: mk[2]
          }, {
            offset: mk[2] + mk[1].length
          })
        }
      }
    }

    function zG() {
      if (nG) return MG;
      nG = 1;
      let kk = EG(),
        mk = VG(),
        Gk = DG();

      function Qk(kk, Qk) {
        let hk = new Gk(kk, Qk),
          ck = new mk(hk);
        try {
          ck.parse()
        } catch (xk) {
          throw xk
        }
        return ck.root
      }
      return MG = Qk, Qk.default = Qk, kk.registerParse(Qk), MG
    }

    function AG() {
      if (XG) return eG;
      XG = 1;
      let {
        isClean: kk,
        my: mk
      } = LG(), Gk = aG(), Qk = IG(), hk = EG(), ck = YG(), xk = (OG(), bG()), Hk = zG(), Jk = BG();
      const dk = {
          atrule: "AtRule",
          comment: "Comment",
          decl: "Declaration",
          document: "Document",
          root: "Root",
          rule: "Rule"
        },
        Zk = {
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
        jk = {
          Once: !0,
          postcssPlugin: !0,
          prepare: !0
        };

      function Mk(kk) {
        return "object" === typeof kk && "function" === typeof kk.then
      }

      function nk(kk) {
        let mk = !1,
          Gk = dk[kk.type];
        return "decl" === kk.type ? mk = kk.prop.toLowerCase() : "atrule" === kk.type && (mk = kk.name.toLowerCase()), mk && kk.append ? [Gk, Gk + "-" + mk, 0, Gk + "Exit", Gk + "Exit-" + mk] : mk ? [Gk, Gk + "-" + mk, Gk + "Exit", Gk + "Exit-" + mk] : kk.append ? [Gk, 0, Gk + "Exit"] : [Gk, Gk + "Exit"]
      }

      function ek(kk) {
        let mk;
        return mk = "document" === kk.type ? ["Document", 0, "DocumentExit"] : "root" === kk.type ? ["Root", 0, "RootExit"] : nk(kk), {
          eventIndex: 0,
          events: mk,
          iterator: 0,
          node: kk,
          visitorIndex: 0,
          visitors: []
        }
      }

      function Xk(mk) {
        return mk[kk] = !1, mk.nodes && mk.nodes.forEach((kk => Xk(kk))), mk
      }
      let Uk = {};
      class gk {
        constructor(kk, Gk, Qk) {
          let ck;
          if (this.stringified = !1, this.processed = !1, "object" !== typeof Gk || null === Gk || "root" !== Gk.type && "document" !== Gk.type)
            if (Gk instanceof gk || Gk instanceof xk) ck = Xk(Gk.root), Gk.map && ("undefined" === typeof Qk.map && (Qk.map = {}), Qk.map.inline || (Qk.map.inline = !1), Qk.map.prev = Gk.map);
            else {
              let kk = Hk;
              Qk.syntax && (kk = Qk.syntax.parse), Qk.parser && (kk = Qk.parser), kk.parse && (kk = kk.parse);
              try {
                ck = kk(Gk, Qk)
              } catch (Jk) {
                this.processed = !0, this.error = Jk
              }
              ck && !ck[mk] && hk.rebuild(ck)
            }
          else ck = Xk(Gk);
          this.result = new xk(kk, ck, Qk), this.helpers = {
            ...Uk,
            postcss: Uk,
            result: this.result
          }, this.plugins = this.processor.plugins.map((kk => "object" === typeof kk && kk.prepare ? {
            ...kk,
            ...kk.prepare(this.result)
          } : kk))
        }
        async () {
          return this.error ? Promise.reject(this.error) : this.processed ? Promise.resolve(this.result) : (this.processing || (this.processing = this.runAsync()), this.processing)
        } catch (kk) {
          return this.async().catch(kk)
        } finally(kk) {
          return this.async().then(kk, kk)
        }
        getAsyncError() {
          throw new Error("Use process(css).then(cb) to work with async plugins")
        }
        handleError(kk, mk) {
          let Gk = this.result.lastPlugin;
          try {
            mk && mk.addToError(kk), this.error = kk, "CssSyntaxError" !== kk.name || kk.plugin ? Gk.postcssVersion : (kk.plugin = Gk.postcssPlugin, kk.setMessage())
          } catch (Qk) {
            console && console.error && console.error(Qk)
          }
          return kk
        }
        prepareVisitors() {
          this.listeners = {};
          let kk = (kk, mk, Gk) => {
            this.listeners[mk] || (this.listeners[mk] = []), this.listeners[mk].push([kk, Gk])
          };
          for (let mk of this.plugins)
            if ("object" === typeof mk)
              for (let Gk in mk) {
                if (!Zk[Gk] && /^[A-Z]/.test(Gk)) throw new Error(`Unknown event ${Gk} in ${mk.postcssPlugin}. Try to update PostCSS (${this.processor.version} now).`);
                if (!jk[Gk])
                  if ("object" === typeof mk[Gk])
                    for (let Qk in mk[Gk]) kk(mk, "*" === Qk ? Gk : Gk + "-" + Qk.toLowerCase(), mk[Gk][Qk]);
                  else "function" === typeof mk[Gk] && kk(mk, Gk, mk[Gk])
              }
          this.hasListener = Object.keys(this.listeners).length > 0
        }
        async runAsync() {
          this.plugin = 0;
          for (let kk = 0; kk < this.plugins.length; kk++) {
            let Gk = this.plugins[kk],
              Qk = this.runOnRoot(Gk);
            if (Mk(Qk)) try {
              await Qk
            } catch (mk) {
              throw this.handleError(mk)
            }
          }
          if (this.prepareVisitors(), this.hasListener) {
            let mk = this.result.root;
            for (; !mk[kk];) {
              mk[kk] = !0;
              let Qk = [ek(mk)];
              for (; Qk.length > 0;) {
                let kk = this.visitTick(Qk);
                if (Mk(kk)) try {
                  await kk
                } catch (Gk) {
                  let kk = Qk[Qk.length - 1].node;
                  throw this.handleError(Gk, kk)
                }
              }
            }
            if (this.listeners.OnceExit)
              for (let [kk, Qk] of this.listeners.OnceExit) {
                this.result.lastPlugin = kk;
                try {
                  if ("document" === mk.type) {
                    let kk = mk.nodes.map((kk => Qk(kk, this.helpers)));
                    await Promise.all(kk)
                  } else await Qk(mk, this.helpers)
                } catch (Gk) {
                  throw this.handleError(Gk)
                }
              }
          }
          return this.processed = !0, this.stringify()
        }
        runOnRoot(kk) {
          this.result.lastPlugin = kk;
          try {
            if ("object" === typeof kk && kk.Once) {
              if ("document" === this.result.root.type) {
                let mk = this.result.root.nodes.map((mk => kk.Once(mk, this.helpers)));
                return Mk(mk[0]) ? Promise.all(mk) : mk
              }
              return kk.Once(this.result.root, this.helpers)
            }
            if ("function" === typeof kk) return kk(this.result.root, this.result)
          } catch (mk) {
            throw this.handleError(mk)
          }
        }
        stringify() {
          if (this.error) throw this.error;
          if (this.stringified) return this.result;
          this.stringified = !0, this.sync();
          let kk = this.result.opts,
            mk = Qk;
          kk.syntax && (mk = kk.syntax.stringify), kk.stringifier && (mk = kk.stringifier), mk.stringify && (mk = mk.stringify);
          let hk = new Gk(mk, this.result.root, this.result.opts).generate();
          return this.result.css = hk[0], this.result.map = hk[1], this.result
        }
        sync() {
          if (this.error) throw this.error;
          if (this.processed) return this.result;
          if (this.processed = !0, this.processing) throw this.getAsyncError();
          for (let kk of this.plugins) {
            if (Mk(this.runOnRoot(kk))) throw this.getAsyncError()
          }
          if (this.prepareVisitors(), this.hasListener) {
            let mk = this.result.root;
            for (; !mk[kk];) mk[kk] = !0, this.walkSync(mk);
            if (this.listeners.OnceExit)
              if ("document" === mk.type)
                for (let kk of mk.nodes) this.visitSync(this.listeners.OnceExit, kk);
              else this.visitSync(this.listeners.OnceExit, mk)
          }
          return this.result
        }
        then(kk, mk) {
          return this.async().then(kk, mk)
        }
        toString() {
          return this.css
        }
        visitSync(kk, mk) {
          for (let [Qk, hk] of kk) {
            let kk;
            this.result.lastPlugin = Qk;
            try {
              kk = hk(mk, this.helpers)
            } catch (Gk) {
              throw this.handleError(Gk, mk.proxyOf)
            }
            if ("root" !== mk.type && "document" !== mk.type && !mk.parent) return !0;
            if (Mk(kk)) throw this.getAsyncError()
          }
        }
        visitTick(mk) {
          let Gk = mk[mk.length - 1],
            {
              node: Qk,
              visitors: hk
            } = Gk;
          if ("root" !== Qk.type && "document" !== Qk.type && !Qk.parent) return void mk.pop();
          if (hk.length > 0 && Gk.visitorIndex < hk.length) {
            let [kk, mk] = hk[Gk.visitorIndex];
            Gk.visitorIndex += 1, Gk.visitorIndex === hk.length && (Gk.visitors = [], Gk.visitorIndex = 0), this.result.lastPlugin = kk;
            try {
              return mk(Qk.toProxy(), this.helpers)
            } catch (xk) {
              throw this.handleError(xk, Qk)
            }
          }
          if (0 !== Gk.iterator) {
            let hk, ck = Gk.iterator;
            for (; hk = Qk.nodes[Qk.indexes[ck]];)
              if (Qk.indexes[ck] += 1, !hk[kk]) return hk[kk] = !0, void mk.push(ek(hk));
            Gk.iterator = 0, delete Qk.indexes[ck]
          }
          let ck = Gk.events;
          for (; Gk.eventIndex < ck.length;) {
            let mk = ck[Gk.eventIndex];
            if (Gk.eventIndex += 1, 0 === mk) return void(Qk.nodes && Qk.nodes.length && (Qk[kk] = !0, Gk.iterator = Qk.getIterator()));
            if (this.listeners[mk]) return void(Gk.visitors = this.listeners[mk])
          }
          mk.pop()
        }
        walkSync(mk) {
          mk[kk] = !0;
          let Gk = nk(mk);
          for (let Qk of Gk)
            if (0 === Qk) mk.nodes && mk.each((mk => {
              mk[kk] || this.walkSync(mk)
            }));
            else {
              let kk = this.listeners[Qk];
              if (kk && this.visitSync(kk, mk.toProxy())) return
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
      return gk.registerPostcss = kk => {
        Uk = kk
      }, eG = gk, gk.default = gk, Jk.registerLazyResult(gk), ck.registerLazyResult(gk), eG
    }

    function yG() {
      if (pG) return lG;
      pG = 1;
      let kk = function() {
          if (gG) return UG;
          gG = 1;
          let kk = aG(),
            mk = IG(),
            Gk = (OG(), zG());
          const Qk = bG();
          class hk {
            constructor(Gk, hk, ck) {
              let xk;
              hk = hk.toString(), this.stringified = !1, this._processor = Gk, this._css = hk, this._opts = ck, this._map = void 0;
              let Hk = mk;
              this.result = new Qk(this._processor, xk, this._opts), this.result.css = hk;
              let Jk = this;
              Object.defineProperty(this.result, "root", {
                get: () => Jk.root
              });
              let dk = new kk(Hk, xk, this._opts, hk);
              if (dk.isMap()) {
                let [kk, mk] = dk.generate();
                kk && (this.result.css = kk), mk && (this.result.map = mk)
              } else dk.clearAnnotation(), this.result.css = dk.css
            }
            async () {
              return this.error ? Promise.reject(this.error) : Promise.resolve(this.result)
            } catch (kk) {
              return this.async().catch(kk)
            } finally(kk) {
              return this.async().then(kk, kk)
            }
            sync() {
              if (this.error) throw this.error;
              return this.result
            }
            then(kk, mk) {
              return this.async().then(kk, mk)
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
              let kk, mk = Gk;
              try {
                kk = mk(this._css, this._opts)
              } catch (Qk) {
                this.error = Qk
              }
              if (this.error) throw this.error;
              return this._root = kk, kk
            }
            get[Symbol.toStringTag]() {
              return "NoWorkResult"
            }
          }
          return UG = hk, hk.default = hk, UG
        }(),
        mk = AG(),
        Gk = YG(),
        Qk = BG();
      class hk {
        constructor() {
          let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
          this.version = "8.4.38", this.plugins = this.normalize(kk)
        }
        normalize(kk) {
          let mk = [];
          for (let Gk of kk)
            if (!0 === Gk.postcss ? Gk = Gk() : Gk.postcss && (Gk = Gk.postcss), "object" === typeof Gk && Array.isArray(Gk.plugins)) mk = mk.concat(Gk.plugins);
            else if ("object" === typeof Gk && Gk.postcssPlugin) mk.push(Gk);
          else if ("function" === typeof Gk) mk.push(Gk);
          else {
            if ("object" !== typeof Gk || !Gk.parse && !Gk.stringify) throw new Error(Gk + " is not a PostCSS plugin")
          }
          return mk
        }
        process(Gk) {
          let Qk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          return this.plugins.length || Qk.parser || Qk.stringifier || Qk.syntax ? new mk(this, Gk, Qk) : new kk(this, Gk, Qk)
        }
        use(kk) {
          return this.plugins = this.plugins.concat(this.normalize([kk])), this
        }
      }
      return lG = hk, hk.default = hk, Qk.registerProcessor(hk), Gk.registerProcessor(hk), lG
    }
    const FG = nm(function() {
      if (RG) return oG;
      RG = 1;
      let kk = Cm(),
        mk = vG(),
        Gk = AG(),
        Qk = EG(),
        hk = yG(),
        ck = IG(),
        xk = function() {
          if (CG) return qG;
          CG = 1;
          let kk = vG(),
            mk = uG(),
            Gk = wG(),
            Qk = tG(),
            hk = DG(),
            ck = BG(),
            xk = WG();

          function Hk(Jk, dk) {
            if (Array.isArray(Jk)) return Jk.map((kk => Hk(kk)));
            let {
              inputs: Zk,
              ...jk
            } = Jk;
            if (Zk) {
              dk = [];
              for (let kk of Zk) {
                let Gk = {
                  ...kk,
                  __proto__: hk.prototype
                };
                Gk.map && (Gk.map = {
                  ...Gk.map,
                  __proto__: mk.prototype
                }), dk.push(Gk)
              }
            }
            if (jk.nodes && (jk.nodes = Jk.nodes.map((kk => Hk(kk, dk)))), jk.source) {
              let {
                inputId: kk,
                ...mk
              } = jk.source;
              jk.source = mk, null != kk && (jk.source.input = dk[kk])
            }
            if ("root" === jk.type) return new ck(jk);
            if ("decl" === jk.type) return new kk(jk);
            if ("rule" === jk.type) return new xk(jk);
            if ("comment" === jk.type) return new Gk(jk);
            if ("atrule" === jk.type) return new Qk(jk);
            throw new Error("Unknown node type: " + Jk.type)
          }
          return qG = Hk, Hk.default = Hk, qG
        }(),
        Hk = YG(),
        Jk = KG(),
        dk = wG(),
        Zk = tG(),
        jk = bG(),
        Mk = DG(),
        nk = zG(),
        ek = NG(),
        Xk = WG(),
        Uk = BG(),
        gk = TG();

      function lk() {
        for (var kk = arguments.length, mk = new Array(kk), Gk = 0; Gk < kk; Gk++) mk[Gk] = arguments[Gk];
        return 1 === mk.length && Array.isArray(mk[0]) && (mk = mk[0]), new hk(mk)
      }
      return lk.plugin = function(kk, mk) {
        let Gk, Qk = !1;

        function ck() {
          console && console.warn && !Qk && (Qk = !0, console.warn(kk + ": postcss.plugin was deprecated. Migration guide:\nhttps://evilmartians.com/chronicles/postcss-8-plugin-migration"), {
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
          }.LANG.startsWith("cn") && console.warn(kk + ": \u91cc\u9762 postcss.plugin \u88ab\u5f03\u7528. \u8fc1\u79fb\u6307\u5357:\nhttps://www.w3ctech.com/topic/2226"));
          let Gk = mk(...arguments);
          return Gk.postcssPlugin = kk, Gk.postcssVersion = (new hk).version, Gk
        }
        return Object.defineProperty(ck, "postcss", {
          get: () => (Gk || (Gk = ck()), Gk)
        }), ck.process = function(kk, mk, Gk) {
          return lk([ck(Gk)]).process(kk, mk)
        }, ck
      }, lk.stringify = ck, lk.parse = nk, lk.fromJSON = xk, lk.list = ek, lk.comment = kk => new dk(kk), lk.atRule = kk => new Zk(kk), lk.decl = kk => new mk(kk), lk.rule = kk => new Xk(kk), lk.root = kk => new Uk(kk), lk.document = kk => new Hk(kk), lk.CssSyntaxError = kk, lk.Declaration = mk, lk.TGk = Qk, lk.Processor = hk, lk.Document = Hk, lk.Comment = dk, lk.Warning = Jk, lk.AtRule = Zk, lk.Result = jk, lk.Input = Mk, lk.Rule = Xk, lk.Root = Uk, lk.Node = gk, Gk.registerPostcss(lk), oG = lk, lk.default = lk, oG
    }());
    FG.stringify, FG.fromJSON, FG.plugin, FG.parse, FG.list, FG.document, FG.comment, FG.atRule, FG.rule, FG.decl, FG.root, FG.CssSyntaxError, FG.Declaration, FG.TGk, FG.Processor, FG.Document, FG.Comment, FG.Warning, FG.AtRule, FG.Result, FG.Input, FG.Rule, FG.Root, FG.Node;
    const fG = {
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

    function rG(kk, mk) {
      const Gk = null == mk ? void 0 : mk.stylesWithHoverClass.get(kk);
      if (Gk) return Gk;
      let Qk = kk;
      try {
        Qk = FG([jm, Mm]).process(kk).css
      } catch (hk) {
        console.warn("Failed to adapt css for replay", hk)
      }
      return null == mk || mk.stylesWithHoverClass.set(kk, Qk), Qk
    }

    function sG() {
      return {
        stylesWithHoverClass: new Map
      }
    }
    const kQ = "rrweb-snapshot.createSandboxedIframe() requires root to be connected to a document before creating a sandboxed iframe.",
      mQ = new WeakSet;

    function GQ(kk) {
      if (kk.UNSAFE_allowUnprotectedRebuild) return;
      const mk = kk.doc.defaultView;
      if (mk && (!mQ.has(kk.doc) || ! function(kk) {
          if (!kk || "IFRAME" !== kk.tagName) return !1;
          if (!("sandbox" in kk)) return !1;
          const mk = Array.from(kk.sandbox);
          return 1 === mk.length && "allow-same-origin" === mk[0]
        }(mk.frameElement))) throw new Error("rrweb-snapshot.rebuild() cannot rebuild into an unprotected browser document. Use rebuildIntoSandboxedIframe() or set UNSAFE_allowUnprotectedRebuild: true only when you accept the script-execution risk.")
    }

    function QQ(kk, mk, Gk, Qk) {
      const {
        doc: hk,
        hackCss: ck,
        cache: xk
      } = Qk;
      kk.childNodes.length ? function(kk, mk, Gk, Qk) {
        const hk = [];
        for (const Zk of kk.childNodes) Zk.type === Jk.Text && hk.push(Zk);
        const ck = mk.split("/* rr_split */");
        for (; ck.length > 1 && ck.length > hk.length;) ck.splice(-2, 2, ck.slice(-2).join(""));
        let xk = "";
        Gk && (xk = rG(ck.join(""), Qk));
        let Hk = 0,
          dk = -1;
        for (let Jk = 0; Jk < hk.length && Jk !== ck.length; Jk++) {
          const kk = hk[Jk];
          let mk = ck[Jk];
          const Qk = Jk < ck.length - 1 ? ck[Jk + 1] : null;
          if (Gk && Qk) {
            let kk = Hk,
              Gk = Qk.length;
            Gk = Math.min(Gk, 30);
            let hk = !1;
            for (; Gk > 2; Gk--) {
              const mk = Qk.substring(0, Gk),
                ck = xk.substring(Hk).indexOf(mk);
              if (hk = -1 !== ck, hk) {
                kk += ck;
                break
              }
            }
            hk || (kk += mk.length), mk = xk.substring(Hk, kk), Hk = kk
          } else Gk && (mk = xk.substring(Hk)); - 1 !== dk && (mk = mk.substring(dk)), Qk && (-1 !== dk || mk.endsWith("0p") && Qk.startsWith("x")) && (dk = Qk.indexOf("}"), -1 !== dk && (dk += 1, mk += Qk.substring(0, dk))), kk.textContent = mk
        }
      }(kk, Gk, ck, xk) : (ck && (Gk = rG(Gk, xk)), mk.appendChild(hk.createTextNode(Gk)))
    }

    function hQ(kk, mk) {
      var Gk;
      const {
        doc: Qk,
        hackCss: hk,
        cache: ck
      } = mk;
      switch (kk.type) {
        case Jk.Document:
          return Qk.implementation.createDocument(null, "", null);
        case Jk.DocumentType:
          return Qk.implementation.createDocumentType(kk.name || "html", kk.publicId, kk.systemId);
        case Jk.Element: {
          const hk = function(kk) {
            let mk = fG[kk.tagName] ? fG[kk.tagName] : kk.tagName;
            return "link" === mk && kk.attributes._cssText && (mk = "style"), mk
          }(kk);
          let ck;
          kk.isSVG ? ck = Qk.createElementNS("http://www.w3.org/2000/svg", hk) : (kk.isCustom && (null == (Gk = Qk.defaultView) ? void 0 : Gk.customElements) && !Qk.defaultView.customElements.get(kk.tagName) && Qk.defaultView.customElements.define(kk.tagName, class extends Qk.defaultView.HTMLElement {}), ck = Qk.createElement(hk));
          const Hk = {};
          for (const Gk in kk.attributes) {
            if (!Object.prototype.hasOwnProperty.call(kk.attributes, Gk)) continue;
            let Jk = kk.attributes[Gk];
            if (("option" !== hk || "selected" !== Gk || !1 !== Jk) && null !== Jk)
              if (!0 === Jk && (Jk = ""), Gk.startsWith("rr_")) Hk[Gk] = Jk;
              else {
                if ("string" !== typeof Jk);
                else {
                  if ("style" === hk && "_cssText" === Gk) {
                    QQ(kk, ck, Jk, mk);
                    continue
                  }
                  if ("textarea" === hk && "value" === Gk) {
                    ck.appendChild(Qk.createTextNode(Jk)), kk.childNodes = [];
                    continue
                  }
                }
                try {
                  if (kk.isSVG && "xlink:href" === Gk) ck.setAttributeNS("http://www.w3.org/1999/xlink", Gk, Jk.toString());
                  else if ("onload" === Gk || "onclick" === Gk || "onmouse" === Gk.substring(0, 7)) ck.setAttribute("_" + Gk, Jk.toString());
                  else {
                    if ("meta" === hk && "Content-Security-Policy" === kk.attributes["http-equiv"] && "content" === Gk) {
                      ck.setAttribute("csp-content", Jk.toString());
                      continue
                    }
                    "link" === hk && ("preload" === kk.attributes.rel && "script" === kk.attributes.as || "modulepreload" === kk.attributes.rel) || "link" === hk && "prefetch" === kk.attributes.rel && "string" === typeof kk.attributes.href && "js" === Dk(kk.attributes.href) || ("img" === hk && kk.attributes.srcset && kk.attributes.rr_dataURL ? ck.setAttribute("rrweb-original-srcset", kk.attributes.srcset) : ck.setAttribute(Gk, Jk.toString()))
                  }
                } catch (xk) {}
              }
          }
          for (const mk in Hk) {
            const Gk = Hk[mk];
            if ("canvas" === hk && "rr_dataURL" === mk) {
              const kk = Qk.createElement("img");
              kk.onload = () => {
                const mk = ck.getContext("2d");
                mk && mk.drawImage(kk, 0, 0, kk.width, kk.height)
              }, kk.src = Gk.toString(), ck.RRNodeType && (ck.rr_dataURL = Gk.toString())
            } else if ("img" === hk && "rr_dataURL" === mk) {
              const mk = ck;
              mk.currentSrc.startsWith("data:") || (mk.setAttribute("rrweb-original-src", kk.attributes.src), mk.src = Gk.toString())
            }
            if ("rr_width" === mk) ck.style.setProperty("width", Gk.toString());
            else if ("rr_height" === mk) ck.style.setProperty("height", Gk.toString());
            else if ("rr_mediaCurrentTime" === mk && "number" === typeof Gk) ck.currentTime = Gk;
            else if ("rr_mediaState" === mk) switch (Gk) {
              case "played":
                ck.play().catch((kk => console.warn("media playback error", kk)));
                break;
              case "paused":
                ck.pause()
            } else "rr_mediaPlaybackRate" === mk && "number" === typeof Gk ? ck.playbackRate = Gk : "rr_mediaMuted" === mk && "boolean" === typeof Gk ? ck.muted = Gk : "rr_mediaLoop" === mk && "boolean" === typeof Gk ? ck.loop = Gk : "rr_mediaVolume" === mk && "number" === typeof Gk ? ck.volume = Gk : "rr_open_mode" === mk && ck.setAttribute("rr_open_mode", Gk)
          }
          if (kk.isShadowHost)
            if (ck.shadowRoot)
              for (; ck.shadowRoot.firstChild;) ck.shadowRoot.removeChild(ck.shadowRoot.firstChild);
            else ck.attachShadow({
              mode: "open"
            });
          return "input" !== hk && "textarea" !== hk || ck.setAttribute("autocomplete", "off"), ck
        }
        case Jk.Text:
          return kk.isStyle && hk ? Qk.createTextNode(rG(kk.textContent, ck)) : Qk.createTextNode(kk.textContent);
        case Jk.CDATA:
          return Qk.createCDATASection(kk.textContent);
        case Jk.Comment:
          return Qk.createComment(kk.textContent);
        default:
          return null
      }
    }

    function cQ(kk, mk) {
      const {
        doc: Gk,
        mirror: Qk,
        skipChild: hk = !1,
        hackCss: ck = !0,
        afterAppend: xk,
        cache: Hk
      } = mk;
      if (Qk.has(kk.id)) {
        const mk = Qk.hK(kk.id),
          Gk = Qk.getMeta(mk);
        if (Zk = kk, (dk = Gk) && Zk && dk.type === Zk.type && (dk.type === Jk.Document ? dk.compatMode === Zk.compatMode : dk.type === Jk.DocumentType ? dk.name === Zk.name && dk.publicId === Zk.publicId && dk.systemId === Zk.systemId : dk.type === Jk.Comment || dk.type === Jk.Text || dk.type === Jk.CDATA ? dk.textContent === Zk.textContent : dk.type === Jk.Element && dk.tagName === Zk.tagName && JSON.stringify(dk.attributes) === JSON.stringify(Zk.attributes) && dk.isSVG === Zk.isSVG && dk.needBlock === Zk.needBlock)) return Qk.hK(kk.id)
      }
      var dk, Zk;
      let jk = hQ(kk, {
        doc: Gk,
        hackCss: ck,
        cache: Hk
      });
      if (!jk) return null;
      if (kk.rootId && Qk.hK(kk.rootId) !== Gk && Qk.replace(kk.rootId, Gk), kk.type === Jk.Document && (Gk.close(), Gk.open(), "BackCompat" === kk.compatMode && kk.childNodes && kk.childNodes[0].type !== Jk.DocumentType && (kk.childNodes[0].type === Jk.Element && "xmlns" in kk.childNodes[0].attributes && "http://www.w3.org/1999/xhtml" === kk.childNodes[0].attributes.xmlns ? Gk.write('<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "">') : Gk.write('<!DOCTYPE html PUBLIC "-//W3C//DTD HTML 4.0 Transitional//EN" "">')), jk = Gk), Qk.add(jk, kk), (kk.type === Jk.Document || kk.type === Jk.Element) && !hk)
        for (const Mk of kk.childNodes) {
          const mk = cQ(Mk, {
            doc: Gk,
            mirror: Qk,
            skipChild: !1,
            hackCss: ck,
            afterAppend: xk,
            cache: Hk
          });
          if (mk) {
            if (Mk.isShadow && qk(jk) && jk.shadowRoot) jk.shadowRoot.appendChild(mk);
            else if (kk.type === Jk.Document && Mk.type == Jk.Element) {
              const kk = mk;
              let Gk = null;
              kk.childNodes.forEach((kk => {
                "BODY" === kk.nodeName && (Gk = kk)
              })), Gk ? (kk.removeChild(Gk), jk.appendChild(mk), kk.appendChild(Gk)) : jk.appendChild(mk)
            } else jk.appendChild(mk);
            xk && xk(mk, Mk.id)
          } else console.warn("Failed to rebuild", Mk)
        }
      return jk
    }

    function xQ(kk, mk) {
      GQ(mk);
      const {
        doc: Gk,
        onVisit: Qk,
        hackCss: hk = !0,
        afterAppend: ck,
        cache: xk,
        mirror: Hk = new ik
      } = mk, dk = cQ(kk, {
        doc: Gk,
        mirror: Hk,
        skipChild: !1,
        hackCss: hk,
        afterAppend: ck,
        cache: xk
      });
      return function(kk, mk) {
        for (const Qk of kk.getIds()) kk.has(Qk) && (Gk = kk.hK(Qk), mk(Gk));
        var Gk
      }(Hk, (kk => {
        Qk && Qk(kk),
          function(kk, mk) {
            const Gk = mk.getMeta(kk);
            if ((null == Gk ? void 0 : Gk.type) !== Jk.Element) return;
            const Qk = kk;
            for (const hk in Gk.attributes) {
              if (!Object.prototype.hasOwnProperty.call(Gk.attributes, hk) || !hk.startsWith("rr_")) continue;
              const kk = Gk.attributes[hk];
              "rr_scrollLeft" === hk && (Qk.scrollLeft = kk), "rr_scrollTop" === hk && (Qk.scrollTop = kk)
            }
          }(kk, Hk)
      })), dk
    }
    var HQ = Object.defineProperty,
      JQ = (kk, mk, Gk) => ((kk, mk, Gk) => mk in kk ? HQ(kk, mk, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: Gk
      }) : kk[mk] = Gk)(kk, "symbol" !== typeof mk ? mk + "" : mk, Gk),
      dQ = Object.defineProperty,
      ZQ = (kk, mk, Gk) => ((kk, mk, Gk) => mk in kk ? dQ(kk, mk, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: Gk
      }) : kk[mk] = Gk)(kk, "symbol" !== typeof mk ? mk + "" : mk, Gk);
    Date.now().toString();
    let jQ = class {
      constructor() {
        ZQ(this, "idNodeMap", new Map), ZQ(this, "nodeMetaMap", new WeakMap)
      }
      getId(kk) {
        var mk;
        if (!kk) return -1;
        return (null == (mk = this.getMeta(kk)) ? void 0 : mk.id) ?? -1
      }
      hK(kk) {
        return this.idNodeMap.get(kk) || null
      }
      getIds() {
        return Array.from(this.idNodeMap.keys())
      }
      getMeta(kk) {
        return this.nodeMetaMap.get(kk) || null
      }
      removeNodeFromMap(kk) {
        const mk = this.getId(kk);
        this.idNodeMap.delete(mk), kk.childNodes && kk.childNodes.forEach((kk => this.removeNodeFromMap(kk)))
      }
      has(kk) {
        return this.idNodeMap.has(kk)
      }
      hasNode(kk) {
        return this.nodeMetaMap.has(kk)
      }
      add(kk, mk) {
        const Gk = mk.id;
        this.idNodeMap.set(Gk, kk), this.nodeMetaMap.set(kk, mk)
      }
      replace(kk, mk) {
        const Gk = this.hK(kk);
        if (Gk) {
          const kk = this.nodeMetaMap.get(Gk);
          kk && this.nodeMetaMap.set(mk, kk)
        }
        this.idNodeMap.set(kk, mk)
      }
      reset() {
        this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
      }
    };

    function MQ(kk) {
      return kk && kk.__esModule && Object.prototype.hasOwnProperty.call(kk, "default") ? kk.default : kk
    }

    function nQ(kk) {
      if (kk.__esModule) return kk;
      var mk = kk.default;
      if ("function" == typeof mk) {
        var Gk = function kk() {
          return this instanceof kk ? Reflect.construct(mk, arguments, this.constructor) : mk.apply(this, arguments)
        };
        Gk.prototype = mk.prototype
      } else Gk = {};
      return Object.defineProperty(Gk, "__esModule", {
        value: !0
      }), Object.keys(kk).forEach((function(mk) {
        var Qk = Object.getOwnPropertyDescriptor(kk, mk);
        Object.defineProperty(Gk, mk, Qk.get ? Qk : {
          enumerable: !0,
          get: function() {
            return kk[mk]
          }
        })
      })), Gk
    }
    var eQ, XQ = {
      exports: {}
    };

    function UQ() {
      if (eQ) return XQ.exports;
      eQ = 1;
      var kk = String,
        mk = function() {
          return {
            isColorSupported: !1,
            reset: kk,
            bold: kk,
            dim: kk,
            italic: kk,
            underline: kk,
            inverse: kk,
            hidden: kk,
            strikethrough: kk,
            black: kk,
            red: kk,
            green: kk,
            yellow: kk,
            blue: kk,
            magenta: kk,
            cyan: kk,
            white: kk,
            gray: kk,
            bgBlack: kk,
            bgRed: kk,
            bgGreen: kk,
            bgYellow: kk,
            bgBlue: kk,
            bgMagenta: kk,
            bgCyan: kk,
            bgWhite: kk
          }
        };
      return XQ.exports = mk(), XQ.exports.createColors = mk, XQ.exports
    }
    const gQ = nQ(Object.freeze(Object.defineProperty({
      __proto__: null,
      default: {}
    }, Symbol.toStringTag, {
      value: "Module"
    })));
    var lQ, pQ;

    function qQ() {
      if (pQ) return lQ;
      pQ = 1;
      let kk = UQ(),
        mk = gQ;
      class Gk extends Error {
        constructor(kk, mk, Qk, hk, ck, xk) {
          super(kk), this.name = "CssSyntaxError", this.reason = kk, ck && (this.file = ck), hk && (this.source = hk), xk && (this.plugin = xk), "undefined" !== typeof mk && "undefined" !== typeof Qk && ("number" === typeof mk ? (this.line = mk, this.column = Qk) : (this.line = mk.line, this.column = mk.column, this.endLine = Qk.line, this.endColumn = Qk.column)), this.setMessage(), Error.captureStackTrace && Error.captureStackTrace(this, Gk)
        }
        setMessage() {
          this.message = this.plugin ? this.plugin + ": " : "", this.message += this.file ? this.file : "<css input>", "undefined" !== typeof this.line && (this.message += ":" + this.line + ":" + this.column), this.message += ": " + this.reason
        }
        showSourceCode(Gk) {
          if (!this.source) return "";
          let Qk = this.source;
          null == Gk && (Gk = kk.isColorSupported), mk && Gk && (Qk = mk(Qk));
          let hk, ck, xk = Qk.split(/\r?\n/),
            Hk = Math.max(this.line - 3, 0),
            Jk = Math.min(this.line + 2, xk.length),
            dk = String(Jk).length;
          if (Gk) {
            let {
              bold: mk,
              gray: Gk,
              red: Qk
            } = kk.createColors(!0);
            hk = kk => mk(Qk(kk)), ck = kk => Gk(kk)
          } else hk = ck = kk => kk;
          return xk.slice(Hk, Jk).map(((kk, mk) => {
            let Gk = Hk + 1 + mk,
              Qk = " " + (" " + Gk).slice(-dk) + " | ";
            if (Gk === this.line) {
              let mk = ck(Qk.replace(/\d/g, " ")) + kk.slice(0, this.column - 1).replace(/[^\t]/g, " ");
              return hk(">") + ck(Qk) + kk + "\n " + mk + hk("^")
            }
            return " " + ck(Qk) + kk
          })).join("\n")
        }
        toString() {
          let kk = this.showSourceCode();
          return kk && (kk = "\n\n" + kk + "\n"), this.name + ": " + this.message + kk
        }
      }
      return lQ = Gk, Gk.default = Gk, lQ
    }
    var CQ, oQ, RQ, PQ, LQ, iQ, IQ, TQ, vQ, SQ, uQ, DQ, aQ, wQ, EQ, YQ, OQ, KQ, bQ, tQ, BQ, NQ, WQ, VQ, zQ, AQ, yQ, FQ, fQ, rQ, sQ, kh, mh, Gh, Qh, hh, ch, xh, Hh, Jh, dh, Zh, jh, Mh, nh, eh, Xh, Uh, gh, lh, ph, qh, Ch, oh = {};

    function Rh() {
      return CQ || (CQ = 1, oh.isClean = Symbol("isClean"), oh.my = Symbol("my")), oh
    }

    function Ph() {
      if (RQ) return oQ;
      RQ = 1;
      const kk = {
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
      class mk {
        constructor(kk) {
          this.builder = kk
        }
        atrule(kk, mk) {
          let Gk = "@" + kk.name,
            Qk = kk.params ? this.rawValue(kk, "params") : "";
          if ("undefined" !== typeof kk.raws.afterName ? Gk += kk.raws.afterName : Qk && (Gk += " "), kk.nodes) this.block(kk, Gk + Qk);
          else {
            let hk = (kk.raws.between || "") + (mk ? ";" : "");
            this.builder(Gk + Qk + hk, kk)
          }
        }
        beforeAfter(kk, mk) {
          let Gk;
          Gk = "decl" === kk.type ? this.raw(kk, null, "beforeDecl") : "comment" === kk.type ? this.raw(kk, null, "beforeComment") : "before" === mk ? this.raw(kk, null, "beforeRule") : this.raw(kk, null, "beforeClose");
          let Qk = kk.parent,
            hk = 0;
          for (; Qk && "root" !== Qk.type;) hk += 1, Qk = Qk.parent;
          if (Gk.includes("\n")) {
            let mk = this.raw(kk, null, "indent");
            if (mk.length)
              for (let kk = 0; kk < hk; kk++) Gk += mk
          }
          return Gk
        }
        block(kk, mk) {
          let Gk, Qk = this.raw(kk, "between", "beforeOpen");
          this.builder(mk + Qk + "{", kk, "start"), kk.nodes && kk.nodes.length ? (this.body(kk), Gk = this.raw(kk, "after")) : Gk = this.raw(kk, "after", "emptyBody"), Gk && this.builder(Gk), this.builder("}", kk, "end")
        }
        body(kk) {
          let mk = kk.nodes.length - 1;
          for (; mk > 0 && "comment" === kk.nodes[mk].type;) mk -= 1;
          let Gk = this.raw(kk, "semicolon");
          for (let Qk = 0; Qk < kk.nodes.length; Qk++) {
            let hk = kk.nodes[Qk],
              ck = this.raw(hk, "before");
            ck && this.builder(ck), this.stringify(hk, mk !== Qk || Gk)
          }
        }
        comment(kk) {
          let mk = this.raw(kk, "left", "commentLeft"),
            Gk = this.raw(kk, "right", "commentRight");
          this.builder("/*" + mk + kk.text + Gk + "*/", kk)
        }
        decl(kk, mk) {
          let Gk = this.raw(kk, "between", "colon"),
            Qk = kk.prop + Gk + this.rawValue(kk, "value");
          kk.important && (Qk += kk.raws.important || " !important"), mk && (Qk += ";"), this.builder(Qk, kk)
        }
        document(kk) {
          this.body(kk)
        }
        raw(mk, Gk, Qk) {
          let hk;
          if (Qk || (Qk = Gk), Gk && (hk = mk.raws[Gk], "undefined" !== typeof hk)) return hk;
          let ck = mk.parent;
          if ("before" === Qk) {
            if (!ck || "root" === ck.type && ck.first === mk) return "";
            if (ck && "document" === ck.type) return ""
          }
          if (!ck) return kk[Qk];
          let xk = mk.root();
          if (xk.rawCache || (xk.rawCache = {}), "undefined" !== typeof xk.rawCache[Qk]) return xk.rawCache[Qk];
          if ("before" === Qk || "after" === Qk) return this.beforeAfter(mk, Qk);
          {
            let kk = "raw" + ((Hk = Qk)[0].toUpperCase() + Hk.slice(1));
            this[kk] ? hk = this[kk](xk, mk) : xk.walk((kk => {
              if (hk = kk.raws[Gk], "undefined" !== typeof hk) return !1
            }))
          }
          var Hk;
          return "undefined" === typeof hk && (hk = kk[Qk]), xk.rawCache[Qk] = hk, hk
        }
        rawBeforeClose(kk) {
          let mk;
          return kk.walk((kk => {
            if (kk.nodes && kk.nodes.length > 0 && "undefined" !== typeof kk.raws.after) return mk = kk.raws.after, mk.includes("\n") && (mk = mk.replace(/[^\n]+$/, "")), !1
          })), mk && (mk = mk.replace(/\S/g, "")), mk
        }
        rawBeforeComment(kk, mk) {
          let Gk;
          return kk.walkComments((kk => {
            if ("undefined" !== typeof kk.raws.before) return Gk = kk.raws.before, Gk.includes("\n") && (Gk = Gk.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof Gk ? Gk = this.raw(mk, null, "beforeDecl") : Gk && (Gk = Gk.replace(/\S/g, "")), Gk
        }
        rawBeforeDecl(kk, mk) {
          let Gk;
          return kk.walkDecls((kk => {
            if ("undefined" !== typeof kk.raws.before) return Gk = kk.raws.before, Gk.includes("\n") && (Gk = Gk.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof Gk ? Gk = this.raw(mk, null, "beforeRule") : Gk && (Gk = Gk.replace(/\S/g, "")), Gk
        }
        rawBeforeOpen(kk) {
          let mk;
          return kk.walk((kk => {
            if ("decl" !== kk.type && (mk = kk.raws.between, "undefined" !== typeof mk)) return !1
          })), mk
        }
        rawBeforeRule(kk) {
          let mk;
          return kk.walk((Gk => {
            if (Gk.nodes && (Gk.parent !== kk || kk.first !== Gk) && "undefined" !== typeof Gk.raws.before) return mk = Gk.raws.before, mk.includes("\n") && (mk = mk.replace(/[^\n]+$/, "")), !1
          })), mk && (mk = mk.replace(/\S/g, "")), mk
        }
        rawColon(kk) {
          let mk;
          return kk.walkDecls((kk => {
            if ("undefined" !== typeof kk.raws.between) return mk = kk.raws.between.replace(/[^\s:]/g, ""), !1
          })), mk
        }
        rawEmptyBody(kk) {
          let mk;
          return kk.walk((kk => {
            if (kk.nodes && 0 === kk.nodes.length && (mk = kk.raws.after, "undefined" !== typeof mk)) return !1
          })), mk
        }
        rawIndent(kk) {
          if (kk.raws.indent) return kk.raws.indent;
          let mk;
          return kk.walk((Gk => {
            let Qk = Gk.parent;
            if (Qk && Qk !== kk && Qk.parent && Qk.parent === kk && "undefined" !== typeof Gk.raws.before) {
              let kk = Gk.raws.before.split("\n");
              return mk = kk[kk.length - 1], mk = mk.replace(/\S/g, ""), !1
            }
          })), mk
        }
        rawSemicolon(kk) {
          let mk;
          return kk.walk((kk => {
            if (kk.nodes && kk.nodes.length && "decl" === kk.last.type && (mk = kk.raws.semicolon, "undefined" !== typeof mk)) return !1
          })), mk
        }
        rawValue(kk, mk) {
          let Gk = kk[mk],
            Qk = kk.raws[mk];
          return Qk && Qk.value === Gk ? Qk.raw : Gk
        }
        root(kk) {
          this.body(kk), kk.raws.after && this.builder(kk.raws.after)
        }
        rule(kk) {
          this.block(kk, this.rawValue(kk, "selector")), kk.raws.ownSemicolon && this.builder(kk.raws.ownSemicolon, kk, "end")
        }
        stringify(kk, mk) {
          if (!this[kk.type]) throw new Error("Unknown AST node type " + kk.type + ". Maybe you need to change PostCSS stringifier.");
          this[kk.type](kk, mk)
        }
      }
      return oQ = mk, mk.default = mk, oQ
    }

    function Lh() {
      if (LQ) return PQ;
      LQ = 1;
      let kk = Ph();

      function mk(mk, Gk) {
        new kk(Gk).stringify(mk)
      }
      return PQ = mk, mk.default = mk, PQ
    }

    function ih() {
      if (IQ) return iQ;
      IQ = 1;
      let {
        isClean: kk,
        my: mk
      } = Rh(), Gk = qQ(), Qk = Ph(), hk = Lh();

      function ck(kk, mk) {
        let Gk = new kk.constructor;
        for (let Qk in kk) {
          if (!Object.prototype.hasOwnProperty.call(kk, Qk)) continue;
          if ("proxyCache" === Qk) continue;
          let hk = kk[Qk],
            xk = typeof hk;
          "parent" === Qk && "object" === xk ? mk && (Gk[Qk] = mk) : "source" === Qk ? Gk[Qk] = hk : Array.isArray(hk) ? Gk[Qk] = hk.map((kk => ck(kk, Gk))) : ("object" === xk && null !== hk && (hk = ck(hk)), Gk[Qk] = hk)
        }
        return Gk
      }
      class xk {
        constructor() {
          let Gk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          this.raws = {}, this[kk] = !1, this[mk] = !0;
          for (let kk in Gk)
            if ("nodes" === kk) {
              this.nodes = [];
              for (let mk of Gk[kk]) "function" === typeof mk.clone ? this.append(mk.clone()) : this.append(mk)
            } else this[kk] = Gk[kk]
        }
        addToError(kk) {
          if (kk.postcssNode = this, kk.stack && this.source && /\n\s{4}at /.test(kk.stack)) {
            let mk = this.source;
            kk.stack = kk.stack.replace(/\n\s{4}at /, `$&${mk.input.from}:${mk.start.line}:${mk.start.column}$&`)
          }
          return kk
        }
        after(kk) {
          return this.parent.insertAfter(this, kk), this
        }
        assign() {
          let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          for (let mk in kk) this[mk] = kk[mk];
          return this
        }
        before(kk) {
          return this.parent.insertBefore(this, kk), this
        }
        cleanRaws(kk) {
          delete this.raws.before, delete this.raws.after, kk || delete this.raws.between
        }
        clone() {
          let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            mk = ck(this);
          for (let Gk in kk) mk[Gk] = kk[Gk];
          return mk
        }
        cloneAfter() {
          let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            mk = this.clone(kk);
          return this.parent.insertAfter(this, mk), mk
        }
        cloneBefore() {
          let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            mk = this.clone(kk);
          return this.parent.insertBefore(this, mk), mk
        }
        error(kk) {
          let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.source) {
            let {
              end: Gk,
              start: Qk
            } = this.rangeBy(mk);
            return this.source.input.error(kk, {
              column: Qk.column,
              line: Qk.line
            }, {
              column: Gk.column,
              line: Gk.line
            }, mk)
          }
          return new Gk(kk)
        }
        getProxyProcessor() {
          return {
            get: (kk, mk) => "proxyOf" === mk ? kk : "root" === mk ? () => kk.root().toProxy() : kk[mk],
            set: (kk, mk, Gk) => (kk[mk] === Gk || (kk[mk] = Gk, "prop" !== mk && "value" !== mk && "name" !== mk && "params" !== mk && "important" !== mk && "text" !== mk || kk.markDirty()), !0)
          }
        }
        markDirty() {
          if (this[kk]) {
            this[kk] = !1;
            let mk = this;
            for (; mk = mk.parent;) mk[kk] = !1
          }
        }
        next() {
          if (!this.parent) return;
          let kk = this.parent.index(this);
          return this.parent.nodes[kk + 1]
        }
        positionBy(kk, mk) {
          let Gk = this.source.start;
          if (kk.index) Gk = this.positionInside(kk.index, mk);
          else if (kk.word) {
            let Qk = (mk = this.toString()).indexOf(kk.word); - 1 !== Qk && (Gk = this.positionInside(Qk, mk))
          }
          return Gk
        }
        positionInside(kk, mk) {
          let Gk = mk || this.toString(),
            Qk = this.source.start.column,
            hk = this.source.start.line;
          for (let ck = 0; ck < kk; ck++) "\n" === Gk[ck] ? (Qk = 1, hk += 1) : Qk += 1;
          return {
            column: Qk,
            line: hk
          }
        }
        prev() {
          if (!this.parent) return;
          let kk = this.parent.index(this);
          return this.parent.nodes[kk - 1]
        }
        rangeBy(kk) {
          let mk = {
              column: this.source.start.column,
              line: this.source.start.line
            },
            Gk = this.source.end ? {
              column: this.source.end.column + 1,
              line: this.source.end.line
            } : {
              column: mk.column + 1,
              line: mk.line
            };
          if (kk.word) {
            let Qk = this.toString(),
              hk = Qk.indexOf(kk.word); - 1 !== hk && (mk = this.positionInside(hk, Qk), Gk = this.positionInside(hk + kk.word.length, Qk))
          } else kk.start ? mk = {
            column: kk.start.column,
            line: kk.start.line
          } : kk.index && (mk = this.positionInside(kk.index)), kk.end ? Gk = {
            column: kk.end.column,
            line: kk.end.line
          } : "number" === typeof kk.endIndex ? Gk = this.positionInside(kk.endIndex) : kk.index && (Gk = this.positionInside(kk.index + 1));
          return (Gk.line < mk.line || Gk.line === mk.line && Gk.column <= mk.column) && (Gk = {
            column: mk.column + 1,
            line: mk.line
          }), {
            end: Gk,
            start: mk
          }
        }
        raw(kk, mk) {
          return (new Qk).raw(this, kk, mk)
        }
        remove() {
          return this.parent && this.parent.removeChild(this), this.parent = void 0, this
        }
        replaceWith() {
          if (this.parent) {
            let Qk = this,
              hk = !1;
            for (var kk = arguments.length, mk = new Array(kk), Gk = 0; Gk < kk; Gk++) mk[Gk] = arguments[Gk];
            for (let kk of mk) kk === this ? hk = !0 : hk ? (this.parent.insertAfter(Qk, kk), Qk = kk) : this.parent.insertBefore(Qk, kk);
            hk || this.remove()
          }
          return this
        }
        root() {
          let kk = this;
          for (; kk.parent && "document" !== kk.parent.type;) kk = kk.parent;
          return kk
        }
        toJSON(kk, mk) {
          let Gk = {},
            Qk = null == mk;
          mk = mk || new Map;
          let hk = 0;
          for (let ck in this) {
            if (!Object.prototype.hasOwnProperty.call(this, ck)) continue;
            if ("parent" === ck || "proxyCache" === ck) continue;
            let kk = this[ck];
            if (Array.isArray(kk)) Gk[ck] = kk.map((kk => "object" === typeof kk && kk.toJSON ? kk.toJSON(null, mk) : kk));
            else if ("object" === typeof kk && kk.toJSON) Gk[ck] = kk.toJSON(null, mk);
            else if ("source" === ck) {
              let Qk = mk.get(kk.input);
              null == Qk && (Qk = hk, mk.set(kk.input, hk), hk++), Gk[ck] = {
                end: kk.end,
                inputId: Qk,
                start: kk.start
              }
            } else Gk[ck] = kk
          }
          return Qk && (Gk.inputs = [...mk.keys()].map((kk => kk.toJSON()))), Gk
        }
        toProxy() {
          return this.proxyCache || (this.proxyCache = new Proxy(this, this.getProxyProcessor())), this.proxyCache
        }
        toString() {
          let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : hk;
          kk.stringify && (kk = kk.stringify);
          let mk = "";
          return kk(this, (kk => {
            mk += kk
          })), mk
        }
        warn(kk, mk, Gk) {
          let Qk = {
            node: this
          };
          for (let hk in Gk) Qk[hk] = Gk[hk];
          return kk.warn(mk, Qk)
        }
        get proxyOf() {
          return this
        }
      }
      return iQ = xk, xk.default = xk, iQ
    }

    function Ih() {
      if (vQ) return TQ;
      vQ = 1;
      let kk = ih();
      class mk extends kk {
        constructor(kk) {
          kk && "undefined" !== typeof kk.value && "string" !== typeof kk.value && (kk = {
            ...kk,
            value: String(kk.value)
          }), super(kk), this.type = "decl"
        }
        get variable() {
          return this.prop.startsWith("--") || "$" === this.prop[0]
        }
      }
      return TQ = mk, mk.default = mk, TQ
    }

    function Th() {
      if (uQ) return SQ;
      uQ = 1;
      return SQ = {
        nanoid: function() {
          let kk = "",
            mk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 21;
          for (; mk--;) kk += "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict" [64 * Math.random() | 0];
          return kk
        },
        customAlphabet: function(kk) {
          let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 21;
          return function() {
            let Gk = "",
              Qk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : mk;
            for (; Qk--;) Gk += kk[Math.random() * kk.length | 0];
            return Gk
          }
        }
      }, SQ
    }

    function vh() {
      if (aQ) return DQ;
      aQ = 1;
      let {
        SourceMapConsumer: kk,
        SourceMapGenerator: mk
      } = gQ, {
        existsSync: Gk,
        readFileSync: Qk
      } = gQ, {
        dirname: hk,
        join: ck
      } = gQ;
      class xk {
        constructor(kk, mk) {
          if (!1 === mk.map) return;
          this.loadAnnotation(kk), this.inline = this.startWith(this.annotation, "data:");
          let Gk = mk.map ? mk.map.prev : void 0,
            Qk = this.loadMap(mk.from, Gk);
          !this.mapFile && mk.from && (this.mapFile = mk.from), this.mapFile && (this.root = hk(this.mapFile)), Qk && (this.text = Qk)
        }
        consumer() {
          return this.consumerCache || (this.consumerCache = new kk(this.text)), this.consumerCache
        }
        decodeInline(kk) {
          if (/^data:application\/json;charset=utf-?8,/.test(kk) || /^data:application\/json,/.test(kk)) return decodeURIComponent(kk.substr(RegExp.lastMatch.length));
          if (/^data:application\/json;charset=utf-?8;base64,/.test(kk) || /^data:application\/json;base64,/.test(kk)) return mk = kk.substr(RegExp.lastMatch.length), Buffer ? Buffer.from(mk, "base64").toString() : window.atob(mk);
          var mk;
          let Gk = kk.match(/data:application\/json;([^,]+),/)[1];
          throw new Error("Unsupported source map encoding " + Gk)
        }
        getAnnotationURL(kk) {
          return kk.replace(/^\/\*\s*# sourceMappingURL=/, "").trim()
        }
        isMap(kk) {
          return "object" === typeof kk && ("string" === typeof kk.mappings || "string" === typeof kk._mappings || Array.isArray(kk.sections))
        }
        loadAnnotation(kk) {
          let mk = kk.match(/\/\*\s*# sourceMappingURL=/gm);
          if (!mk) return;
          let Gk = kk.lastIndexOf(mk.pop()),
            Qk = kk.indexOf("*/", Gk);
          Gk > -1 && Qk > -1 && (this.annotation = this.getAnnotationURL(kk.substring(Gk, Qk)))
        }
        loadFile(kk) {
          if (this.root = hk(kk), Gk(kk)) return this.mapFile = kk, Qk(kk, "utf-8").toString().trim()
        }
        loadMap(Gk, Qk) {
          if (!1 === Qk) return !1;
          if (Qk) {
            if ("string" === typeof Qk) return Qk;
            if ("function" !== typeof Qk) {
              if (Qk instanceof kk) return mk.fromSourceMap(Qk).toString();
              if (Qk instanceof mk) return Qk.toString();
              if (this.isMap(Qk)) return JSON.stringify(Qk);
              throw new Error("Unsupported previous source map format: " + Qk.toString())
            } {
              let kk = Qk(Gk);
              if (kk) {
                let mk = this.loadFile(kk);
                if (!mk) throw new Error("Unable to load previous source map: " + kk.toString());
                return mk
              }
            }
          } else {
            if (this.inline) return this.decodeInline(this.annotation);
            if (this.annotation) {
              let kk = this.annotation;
              return Gk && (kk = ck(hk(Gk), kk)), this.loadFile(kk)
            }
          }
        }
        startWith(kk, mk) {
          return !!kk && kk.substr(0, mk.length) === mk
        }
        withContent() {
          return !!(this.consumer().sourcesContent && this.consumer().sourcesContent.length > 0)
        }
      }
      return DQ = xk, xk.default = xk, DQ
    }

    function Sh() {
      if (EQ) return wQ;
      EQ = 1;
      let {
        SourceMapConsumer: kk,
        SourceMapGenerator: mk
      } = gQ, {
        fileURLToPath: Gk,
        pathToFileURL: Qk
      } = gQ, {
        isAbsolute: hk,
        resolve: ck
      } = gQ, {
        nanoid: xk
      } = Th(), Hk = gQ, Jk = qQ(), dk = vh(), Zk = Symbol("fromOffsetCache"), jk = Boolean(kk && mk), Mk = Boolean(ck && hk);
      class nk {
        constructor(kk) {
          let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (null === kk || "undefined" === typeof kk || "object" === typeof kk && !kk.toString) throw new Error(`PostCSS received ${kk} instead of CSS string`);
          if (this.css = kk.toString(), "\ufeff" === this.css[0] || "\ufffe" === this.css[0] ? (this.hasBOM = !0, this.css = this.css.slice(1)) : this.hasBOM = !1, mk.from && (!Mk || /^\w+:\/\//.test(mk.from) || hk(mk.from) ? this.file = mk.from : this.file = ck(mk.from)), Mk && jk) {
            let kk = new dk(this.css, mk);
            if (kk.text) {
              this.map = kk;
              let mk = kk.consumer().file;
              !this.file && mk && (this.file = this.mapResolve(mk))
            }
          }
          this.file || (this.id = "<input css " + xk(6) + ">"), this.map && (this.map.file = this.from)
        }
        error(kk, mk, Gk) {
          let hk, ck, xk, Hk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
          if (mk && "object" === typeof mk) {
            let kk = mk,
              Qk = Gk;
            if ("number" === typeof kk.offset) {
              let Qk = this.fromOffset(kk.offset);
              mk = Qk.line, Gk = Qk.col
            } else mk = kk.line, Gk = kk.column;
            if ("number" === typeof Qk.offset) {
              let kk = this.fromOffset(Qk.offset);
              ck = kk.line, xk = kk.col
            } else ck = Qk.line, xk = Qk.column
          } else if (!Gk) {
            let kk = this.fromOffset(mk);
            mk = kk.line, Gk = kk.col
          }
          let dk = this.origin(mk, Gk, ck, xk);
          return hk = dk ? new Jk(kk, void 0 === dk.endLine ? dk.line : {
            column: dk.column,
            line: dk.line
          }, void 0 === dk.endLine ? dk.column : {
            column: dk.endColumn,
            line: dk.endLine
          }, dk.source, dk.file, Hk.plugin) : new Jk(kk, void 0 === ck ? mk : {
            column: Gk,
            line: mk
          }, void 0 === ck ? Gk : {
            column: xk,
            line: ck
          }, this.css, this.file, Hk.plugin), hk.input = {
            column: Gk,
            endColumn: xk,
            endLine: ck,
            line: mk,
            source: this.css
          }, this.file && (Qk && (hk.input.url = Qk(this.file).toString()), hk.input.file = this.file), hk
        }
        fromOffset(kk) {
          let mk, Gk;
          if (this[Zk]) Gk = this[Zk];
          else {
            let kk = this.css.split("\n");
            Gk = new Array(kk.length);
            let mk = 0;
            for (let Qk = 0, hk = kk.length; Qk < hk; Qk++) Gk[Qk] = mk, mk += kk[Qk].length + 1;
            this[Zk] = Gk
          }
          mk = Gk[Gk.length - 1];
          let Qk = 0;
          if (kk >= mk) Qk = Gk.length - 1;
          else {
            let mk, hk = Gk.length - 2;
            for (; Qk < hk;)
              if (mk = Qk + (hk - Qk >> 1), kk < Gk[mk]) hk = mk - 1;
              else {
                if (!(kk >= Gk[mk + 1])) {
                  Qk = mk;
                  break
                }
                Qk = mk + 1
              }
          }
          return {
            col: kk - Gk[Qk] + 1,
            line: Qk + 1
          }
        }
        mapResolve(kk) {
          return /^\w+:\/\//.test(kk) ? kk : ck(this.map.consumer().sourceRoot || this.map.root || ".", kk)
        }
        origin(kk, mk, ck, xk) {
          if (!this.map) return !1;
          let Hk, Jk, dk = this.map.consumer(),
            Zk = dk.originalPositionFor({
              column: mk,
              line: kk
            });
          if (!Zk.source) return !1;
          "number" === typeof ck && (Hk = dk.originalPositionFor({
            column: xk,
            line: ck
          })), Jk = hk(Zk.source) ? Qk(Zk.source) : new URL(Zk.source, this.map.consumer().sourceRoot || Qk(this.map.mapFile));
          let jk = {
            column: Zk.column,
            endColumn: Hk && Hk.column,
            endLine: Hk && Hk.line,
            line: Zk.line,
            url: Jk.toString()
          };
          if ("file:" === Jk.protocol) {
            if (!Gk) throw new Error("file: protocol is not available in this PostCSS build");
            jk.file = Gk(Jk)
          }
          let Mk = dk.sourceContentFor(Zk.source);
          return Mk && (jk.source = Mk), jk
        }
        toJSON() {
          let kk = {};
          for (let mk of ["hasBOM", "css", "file", "id"]) null != this[mk] && (kk[mk] = this[mk]);
          return this.map && (kk.map = {
            ...this.map
          }, kk.map.consumerCache && (kk.map.consumerCache = void 0)), kk
        }
        get from() {
          return this.file || this.id
        }
      }
      return wQ = nk, nk.default = nk, Hk && Hk.registerInput && Hk.registerInput(nk), wQ
    }

    function uh() {
      if (OQ) return YQ;
      OQ = 1;
      let {
        SourceMapConsumer: kk,
        SourceMapGenerator: mk
      } = gQ, {
        dirname: Gk,
        relative: Qk,
        resolve: hk,
        sep: ck
      } = gQ, {
        pathToFileURL: xk
      } = gQ, Hk = Sh(), Jk = Boolean(kk && mk), dk = Boolean(Gk && hk && Qk && ck);
      return YQ = class {
        constructor(kk, mk, Gk, Qk) {
          this.stringify = kk, this.mapOpts = Gk.map || {}, this.root = mk, this.opts = Gk, this.css = Qk, this.originalCSS = Qk, this.usesFileUrls = !this.mapOpts.from && this.mapOpts.absolute, this.memoizedFileURLs = new Map, this.memoizedPaths = new Map, this.memoizedURLs = new Map
        }
        addAnnotation() {
          let kk;
          kk = this.isInline() ? "data:application/json;base64," + this.toBase64(this.map.toString()) : "string" === typeof this.mapOpts.annotation ? this.mapOpts.annotation : "function" === typeof this.mapOpts.annotation ? this.mapOpts.annotation(this.opts.to, this.root) : this.outputFile() + ".map";
          let mk = "\n";
          this.css.includes("\r\n") && (mk = "\r\n"), this.css += mk + "/*# sourceMappingURL=" + kk + " */"
        }
        applyPrevMaps() {
          for (let mk of this.previous()) {
            let Qk, hk = this.toUrl(this.path(mk.file)),
              ck = mk.root || Gk(mk.file);
            !1 === this.mapOpts.sourcesContent ? (Qk = new kk(mk.text), Qk.sourcesContent && (Qk.sourcesContent = null)) : Qk = mk.consumer(), this.map.applySourceMap(Qk, hk, this.toUrl(this.path(ck)))
          }
        }
        clearAnnotation() {
          if (!1 !== this.mapOpts.annotation)
            if (this.root) {
              let kk;
              for (let mk = this.root.nodes.length - 1; mk >= 0; mk--) kk = this.root.nodes[mk], "comment" === kk.type && 0 === kk.text.indexOf("# sourceMappingURL=") && this.root.removeChild(mk)
            } else this.css && (this.css = this.css.replace(/\n*?\/\*#[\S\s]*?\*\/$/gm, ""))
        }
        generate() {
          if (this.clearAnnotation(), dk && Jk && this.isMap()) return this.generateMap();
          {
            let kk = "";
            return this.stringify(this.root, (mk => {
              kk += mk
            })), [kk]
          }
        }
        generateMap() {
          if (this.root) this.generateString();
          else if (1 === this.previous().length) {
            let kk = this.previous()[0].consumer();
            kk.file = this.outputFile(), this.map = mk.fromSourceMap(kk, {
              ignoreInvalidMapping: !0
            })
          } else this.map = new mk({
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
          this.css = "", this.map = new mk({
            file: this.outputFile(),
            ignoreInvalidMapping: !0
          });
          let kk, Gk, Qk = 1,
            hk = 1,
            ck = "<no source>",
            xk = {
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
          this.stringify(this.root, ((mk, Hk, Jk) => {
            if (this.css += mk, Hk && "end" !== Jk && (xk.generated.line = Qk, xk.generated.column = hk - 1, Hk.source && Hk.source.start ? (xk.source = this.sourcePath(Hk), xk.original.line = Hk.source.start.line, xk.original.column = Hk.source.start.column - 1, this.map.addMapping(xk)) : (xk.source = ck, xk.original.line = 1, xk.original.column = 0, this.map.addMapping(xk))), kk = mk.match(/\n/g), kk ? (Qk += kk.length, Gk = mk.lastIndexOf("\n"), hk = mk.length - Gk) : hk += mk.length, Hk && "start" !== Jk) {
              let kk = Hk.parent || {
                raws: {}
              };
              ("decl" === Hk.type || "atrule" === Hk.type && !Hk.nodes) && Hk === kk.last && !kk.raws.semicolon || (Hk.source && Hk.source.end ? (xk.source = this.sourcePath(Hk), xk.original.line = Hk.source.end.line, xk.original.column = Hk.source.end.column - 1, xk.generated.line = Qk, xk.generated.column = hk - 2, this.map.addMapping(xk)) : (xk.source = ck, xk.original.line = 1, xk.original.column = 0, xk.generated.line = Qk, xk.generated.column = hk - 1, this.map.addMapping(xk)))
            }
          }))
        }
        isAnnotation() {
          return !!this.isInline() || ("undefined" !== typeof this.mapOpts.annotation ? this.mapOpts.annotation : !this.previous().length || this.previous().some((kk => kk.annotation)))
        }
        isInline() {
          if ("undefined" !== typeof this.mapOpts.inline) return this.mapOpts.inline;
          let kk = this.mapOpts.annotation;
          return ("undefined" === typeof kk || !0 === kk) && (!this.previous().length || this.previous().some((kk => kk.inline)))
        }
        isMap() {
          return "undefined" !== typeof this.opts.map ? !!this.opts.map : this.previous().length > 0
        }
        isSourcesContent() {
          return "undefined" !== typeof this.mapOpts.sourcesContent ? this.mapOpts.sourcesContent : !this.previous().length || this.previous().some((kk => kk.withContent()))
        }
        outputFile() {
          return this.opts.to ? this.path(this.opts.to) : this.opts.from ? this.path(this.opts.from) : "to.css"
        }
        path(kk) {
          if (this.mapOpts.absolute) return kk;
          if (60 === kk.charCodeAt(0)) return kk;
          if (/^\w+:\/\//.test(kk)) return kk;
          let mk = this.memoizedPaths.get(kk);
          if (mk) return mk;
          let ck = this.opts.to ? Gk(this.opts.to) : ".";
          "string" === typeof this.mapOpts.annotation && (ck = Gk(hk(ck, this.mapOpts.annotation)));
          let xk = Qk(ck, kk);
          return this.memoizedPaths.set(kk, xk), xk
        }
        previous() {
          if (!this.previousMaps)
            if (this.previousMaps = [], this.root) this.root.walk((kk => {
              if (kk.source && kk.source.input.map) {
                let mk = kk.source.input.map;
                this.previousMaps.includes(mk) || this.previousMaps.push(mk)
              }
            }));
            else {
              let kk = new Hk(this.originalCSS, this.opts);
              kk.map && this.previousMaps.push(kk.map)
            } return this.previousMaps
        }
        setSourcesContent() {
          let kk = {};
          if (this.root) this.root.walk((mk => {
            if (mk.source) {
              let Gk = mk.source.input.from;
              if (Gk && !kk[Gk]) {
                kk[Gk] = !0;
                let Qk = this.usesFileUrls ? this.toFileUrl(Gk) : this.toUrl(this.path(Gk));
                this.map.setSourceContent(Qk, mk.source.input.css)
              }
            }
          }));
          else if (this.css) {
            let kk = this.opts.from ? this.toUrl(this.path(this.opts.from)) : "<no source>";
            this.map.setSourceContent(kk, this.css)
          }
        }
        sourcePath(kk) {
          return this.mapOpts.from ? this.toUrl(this.mapOpts.from) : this.usesFileUrls ? this.toFileUrl(kk.source.input.from) : this.toUrl(this.path(kk.source.input.from))
        }
        toBase64(kk) {
          return Buffer ? Buffer.from(kk).toString("base64") : window.btoa(unescape(encodeURIComponent(kk)))
        }
        toFileUrl(kk) {
          let mk = this.memoizedFileURLs.get(kk);
          if (mk) return mk;
          if (xk) {
            let mk = xk(kk).toString();
            return this.memoizedFileURLs.set(kk, mk), mk
          }
          throw new Error("`map.absolute` option is not available in this PostCSS build")
        }
        toUrl(kk) {
          let mk = this.memoizedURLs.get(kk);
          if (mk) return mk;
          "\\" === ck && (kk = kk.replace(/\\/g, "/"));
          let Gk = encodeURI(kk).replace(/[#?]/g, encodeURIComponent);
          return this.memoizedURLs.set(kk, Gk), Gk
        }
      }
    }

    function Dh() {
      if (bQ) return KQ;
      bQ = 1;
      let kk = ih();
      class mk extends kk {
        constructor(kk) {
          super(kk), this.type = "comment"
        }
      }
      return KQ = mk, mk.default = mk, KQ
    }

    function ah() {
      if (BQ) return tQ;
      BQ = 1;
      let kk, mk, Gk, Qk, {
          isClean: hk,
          my: ck
        } = Rh(),
        xk = Ih(),
        Hk = Dh(),
        Jk = ih();

      function dk(kk) {
        return kk.map((kk => (kk.nodes && (kk.nodes = dk(kk.nodes)), delete kk.source, kk)))
      }

      function Zk(kk) {
        if (kk[hk] = !1, kk.proxyOf.nodes)
          for (let mk of kk.proxyOf.nodes) Zk(mk)
      }
      class jk extends Jk {
        append() {
          for (var kk = arguments.length, mk = new Array(kk), Gk = 0; Gk < kk; Gk++) mk[Gk] = arguments[Gk];
          for (let Qk of mk) {
            let kk = this.normalize(Qk, this.last);
            for (let mk of kk) this.proxyOf.nodes.push(mk)
          }
          return this.markDirty(), this
        }
        cleanRaws(kk) {
          if (super.cleanRaws(kk), this.nodes)
            for (let mk of this.nodes) mk.cleanRaws(kk)
        }
        each(kk) {
          if (!this.proxyOf.nodes) return;
          let mk, Gk, Qk = this.getIterator();
          for (; this.indexes[Qk] < this.proxyOf.nodes.length && (mk = this.indexes[Qk], Gk = kk(this.proxyOf.nodes[mk], mk), !1 !== Gk);) this.indexes[Qk] += 1;
          return delete this.indexes[Qk], Gk
        }
        every(kk) {
          return this.nodes.every(kk)
        }
        getIterator() {
          this.lastEach || (this.lastEach = 0), this.indexes || (this.indexes = {}), this.lastEach += 1;
          let kk = this.lastEach;
          return this.indexes[kk] = 0, kk
        }
        getProxyProcessor() {
          return {
            get: (kk, mk) => "proxyOf" === mk ? kk : kk[mk] ? "each" === mk || "string" === typeof mk && mk.startsWith("walk") ? function() {
              for (var Gk = arguments.length, Qk = new Array(Gk), hk = 0; hk < Gk; hk++) Qk[hk] = arguments[hk];
              return kk[mk](...Qk.map((kk => "function" === typeof kk ? (mk, Gk) => kk(mk.toProxy(), Gk) : kk)))
            } : "every" === mk || "some" === mk ? Gk => kk[mk]((function(kk) {
              for (var mk = arguments.length, Qk = new Array(mk > 1 ? mk - 1 : 0), hk = 1; hk < mk; hk++) Qk[hk - 1] = arguments[hk];
              return Gk(kk.toProxy(), ...Qk)
            })) : "root" === mk ? () => kk.root().toProxy() : "nodes" === mk ? kk.nodes.map((kk => kk.toProxy())) : "first" === mk || "last" === mk ? kk[mk].toProxy() : kk[mk] : kk[mk],
            set: (kk, mk, Gk) => (kk[mk] === Gk || (kk[mk] = Gk, "name" !== mk && "params" !== mk && "selector" !== mk || kk.markDirty()), !0)
          }
        }
        index(kk) {
          return "number" === typeof kk ? kk : (kk.proxyOf && (kk = kk.proxyOf), this.proxyOf.nodes.indexOf(kk))
        }
        insertAfter(kk, mk) {
          let Gk, Qk = this.index(kk),
            hk = this.normalize(mk, this.proxyOf.nodes[Qk]).reverse();
          Qk = this.index(kk);
          for (let ck of hk) this.proxyOf.nodes.splice(Qk + 1, 0, ck);
          for (let ck in this.indexes) Gk = this.indexes[ck], Qk < Gk && (this.indexes[ck] = Gk + hk.length);
          return this.markDirty(), this
        }
        insertBefore(kk, mk) {
          let Gk, Qk = this.index(kk),
            hk = 0 === Qk && "prepend",
            ck = this.normalize(mk, this.proxyOf.nodes[Qk], hk).reverse();
          Qk = this.index(kk);
          for (let xk of ck) this.proxyOf.nodes.splice(Qk, 0, xk);
          for (let xk in this.indexes) Gk = this.indexes[xk], Qk <= Gk && (this.indexes[xk] = Gk + ck.length);
          return this.markDirty(), this
        }
        normalize(Qk, Jk) {
          if ("string" === typeof Qk) Qk = dk(kk(Qk).nodes);
          else if ("undefined" === typeof Qk) Qk = [];
          else if (Array.isArray(Qk)) {
            Qk = Qk.slice(0);
            for (let kk of Qk) kk.parent && kk.parent.removeChild(kk, "ignore")
          } else if ("root" === Qk.type && "document" !== this.type) {
            Qk = Qk.nodes.slice(0);
            for (let kk of Qk) kk.parent && kk.parent.removeChild(kk, "ignore")
          } else if (Qk.type) Qk = [Qk];
          else if (Qk.prop) {
            if ("undefined" === typeof Qk.value) throw new Error("Value field is missed in node creation");
            "string" !== typeof Qk.value && (Qk.value = String(Qk.value)), Qk = [new xk(Qk)]
          } else if (Qk.selector) Qk = [new mk(Qk)];
          else if (Qk.name) Qk = [new Gk(Qk)];
          else {
            if (!Qk.text) throw new Error("Unknown node type in node creation");
            Qk = [new Hk(Qk)]
          }
          return Qk.map((kk => (kk[ck] || jk.rebuild(kk), (kk = kk.proxyOf).parent && kk.parent.removeChild(kk), kk[hk] && Zk(kk), "undefined" === typeof kk.raws.before && Jk && "undefined" !== typeof Jk.raws.before && (kk.raws.before = Jk.raws.before.replace(/\S/g, "")), kk.parent = this.proxyOf, kk)))
        }
        prepend() {
          for (var kk = arguments.length, mk = new Array(kk), Gk = 0; Gk < kk; Gk++) mk[Gk] = arguments[Gk];
          mk = mk.reverse();
          for (let Qk of mk) {
            let kk = this.normalize(Qk, this.first, "prepend").reverse();
            for (let mk of kk) this.proxyOf.nodes.unshift(mk);
            for (let mk in this.indexes) this.indexes[mk] = this.indexes[mk] + kk.length
          }
          return this.markDirty(), this
        }
        push(kk) {
          return kk.parent = this, this.proxyOf.nodes.push(kk), this
        }
        removeAll() {
          for (let kk of this.proxyOf.nodes) kk.parent = void 0;
          return this.proxyOf.nodes = [], this.markDirty(), this
        }
        removeChild(kk) {
          let mk;
          kk = this.index(kk), this.proxyOf.nodes[kk].parent = void 0, this.proxyOf.nodes.splice(kk, 1);
          for (let Gk in this.indexes) mk = this.indexes[Gk], mk >= kk && (this.indexes[Gk] = mk - 1);
          return this.markDirty(), this
        }
        replaceValues(kk, mk, Gk) {
          return Gk || (Gk = mk, mk = {}), this.walkDecls((Qk => {
            mk.props && !mk.props.includes(Qk.prop) || mk.fast && !Qk.value.includes(mk.fast) || (Qk.value = Qk.value.replace(kk, Gk))
          })), this.markDirty(), this
        }
        some(kk) {
          return this.nodes.some(kk)
        }
        walk(kk) {
          return this.each(((mk, Gk) => {
            let Qk;
            try {
              Qk = kk(mk, Gk)
            } catch (hk) {
              throw mk.addToError(hk)
            }
            return !1 !== Qk && mk.walk && (Qk = mk.walk(kk)), Qk
          }))
        }
        walkAtRules(kk, mk) {
          return mk ? kk instanceof RegExp ? this.walk(((Gk, Qk) => {
            if ("atrule" === Gk.type && kk.test(Gk.name)) return mk(Gk, Qk)
          })) : this.walk(((Gk, Qk) => {
            if ("atrule" === Gk.type && Gk.name === kk) return mk(Gk, Qk)
          })) : (mk = kk, this.walk(((kk, Gk) => {
            if ("atrule" === kk.type) return mk(kk, Gk)
          })))
        }
        walkComments(kk) {
          return this.walk(((mk, Gk) => {
            if ("comment" === mk.type) return kk(mk, Gk)
          }))
        }
        walkDecls(kk, mk) {
          return mk ? kk instanceof RegExp ? this.walk(((Gk, Qk) => {
            if ("decl" === Gk.type && kk.test(Gk.prop)) return mk(Gk, Qk)
          })) : this.walk(((Gk, Qk) => {
            if ("decl" === Gk.type && Gk.prop === kk) return mk(Gk, Qk)
          })) : (mk = kk, this.walk(((kk, Gk) => {
            if ("decl" === kk.type) return mk(kk, Gk)
          })))
        }
        walkRules(kk, mk) {
          return mk ? kk instanceof RegExp ? this.walk(((Gk, Qk) => {
            if ("rule" === Gk.type && kk.test(Gk.selector)) return mk(Gk, Qk)
          })) : this.walk(((Gk, Qk) => {
            if ("rule" === Gk.type && Gk.selector === kk) return mk(Gk, Qk)
          })) : (mk = kk, this.walk(((kk, Gk) => {
            if ("rule" === kk.type) return mk(kk, Gk)
          })))
        }
        get first() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[0]
        }
        get last() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[this.proxyOf.nodes.length - 1]
        }
      }
      return jk.registerParse = mk => {
        kk = mk
      }, jk.registerRule = kk => {
        mk = kk
      }, jk.registerAtRule = kk => {
        Gk = kk
      }, jk.registerRoot = kk => {
        Qk = kk
      }, tQ = jk, jk.default = jk, jk.rebuild = kk => {
        "atrule" === kk.type ? Object.setPrototypeOf(kk, Gk.prototype) : "rule" === kk.type ? Object.setPrototypeOf(kk, mk.prototype) : "decl" === kk.type ? Object.setPrototypeOf(kk, xk.prototype) : "comment" === kk.type ? Object.setPrototypeOf(kk, Hk.prototype) : "root" === kk.type && Object.setPrototypeOf(kk, Qk.prototype), kk[ck] = !0, kk.nodes && kk.nodes.forEach((kk => {
          jk.rebuild(kk)
        }))
      }, tQ
    }

    function wh() {
      if (WQ) return NQ;
      WQ = 1;
      let kk, mk, Gk = ah();
      class Qk extends Gk {
        constructor(kk) {
          super({
            type: "document",
            ...kk
          }), this.nodes || (this.nodes = [])
        }
        toResult() {
          let Gk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new kk(new mk, this, Gk).stringify()
        }
      }
      return Qk.registerLazyResult = mk => {
        kk = mk
      }, Qk.registerProcessor = kk => {
        mk = kk
      }, NQ = Qk, Qk.default = Qk, NQ
    }

    function Eh() {
      if (zQ) return VQ;
      zQ = 1;
      let kk = {};
      return VQ = function(mk) {
        kk[mk] || (kk[mk] = !0, "undefined" !== typeof console && console.warn && console.warn(mk))
      }
    }

    function Yh() {
      if (yQ) return AQ;
      yQ = 1;
      class kk {
        constructor(kk) {
          let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.type = "warning", this.text = kk, mk.node && mk.node.source) {
            let kk = mk.node.rangeBy(mk);
            this.line = kk.start.line, this.column = kk.start.column, this.endLine = kk.end.line, this.endColumn = kk.end.column
          }
          for (let Gk in mk) this[Gk] = mk[Gk]
        }
        toString() {
          return this.node ? this.node.error(this.text, {
            index: this.index,
            plugin: this.plugin,
            word: this.word
          }).message : this.plugin ? this.plugin + ": " + this.text : this.text
        }
      }
      return AQ = kk, kk.default = kk, AQ
    }

    function Oh() {
      if (fQ) return FQ;
      fQ = 1;
      let kk = Yh();
      class mk {
        constructor(kk, mk, Gk) {
          this.processor = kk, this.messages = [], this.root = mk, this.opts = Gk, this.css = void 0, this.map = void 0
        }
        toString() {
          return this.css
        }
        warn(mk) {
          let Gk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          Gk.plugin || this.lastPlugin && this.lastPlugin.postcssPlugin && (Gk.plugin = this.lastPlugin.postcssPlugin);
          let Qk = new kk(mk, Gk);
          return this.messages.push(Qk), Qk
        }
        warnings() {
          return this.messages.filter((kk => "warning" === kk.type))
        }
        get content() {
          return this.css
        }
      }
      return FQ = mk, mk.default = mk, FQ
    }

    function Kh() {
      if (mh) return kh;
      mh = 1;
      let kk = ah();
      class mk extends kk {
        constructor(kk) {
          super(kk), this.type = "atrule"
        }
        append() {
          return this.proxyOf.nodes || (this.nodes = []), super.append(...arguments)
        }
        prepend() {
          return this.proxyOf.nodes || (this.nodes = []), super.prepend(...arguments)
        }
      }
      return kh = mk, mk.default = mk, kk.registerAtRule(mk), kh
    }

    function bh() {
      if (Qh) return Gh;
      Qh = 1;
      let kk, mk, Gk = ah();
      class Qk extends Gk {
        constructor(kk) {
          super(kk), this.type = "root", this.nodes || (this.nodes = [])
        }
        normalize(kk, mk, Gk) {
          let Qk = super.normalize(kk);
          if (mk)
            if ("prepend" === Gk) this.nodes.length > 1 ? mk.raws.before = this.nodes[1].raws.before : delete mk.raws.before;
            else if (this.first !== mk)
            for (let hk of Qk) hk.raws.before = mk.raws.before;
          return Qk
        }
        removeChild(kk, mk) {
          let Gk = this.index(kk);
          return !mk && 0 === Gk && this.nodes.length > 1 && (this.nodes[1].raws.before = this.nodes[Gk].raws.before), super.removeChild(kk)
        }
        toResult() {
          let Gk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new kk(new mk, this, Gk).stringify()
        }
      }
      return Qk.registerLazyResult = mk => {
        kk = mk
      }, Qk.registerProcessor = kk => {
        mk = kk
      }, Gh = Qk, Qk.default = Qk, Gk.registerRoot(Qk), Gh
    }

    function th() {
      if (ch) return hh;
      ch = 1;
      let kk = {
        comma: mk => kk.split(mk, [","], !0),
        space: mk => kk.split(mk, [" ", "\n", "\t"]),
        split(kk, mk, Gk) {
          let Qk = [],
            hk = "",
            ck = !1,
            xk = 0,
            Hk = !1,
            Jk = "",
            dk = !1;
          for (let Zk of kk) dk ? dk = !1 : "\\" === Zk ? dk = !0 : Hk ? Zk === Jk && (Hk = !1) : '"' === Zk || "'" === Zk ? (Hk = !0, Jk = Zk) : "(" === Zk ? xk += 1 : ")" === Zk ? xk > 0 && (xk -= 1) : 0 === xk && mk.includes(Zk) && (ck = !0), ck ? ("" !== hk && Qk.push(hk.trim()), hk = "", ck = !1) : hk += Zk;
          return (Gk || "" !== hk) && Qk.push(hk.trim()), Qk
        }
      };
      return hh = kk, kk.default = kk, hh
    }

    function Bh() {
      if (Hh) return xh;
      Hh = 1;
      let kk = ah(),
        mk = th();
      class Gk extends kk {
        constructor(kk) {
          super(kk), this.type = "rule", this.nodes || (this.nodes = [])
        }
        get selectors() {
          return mk.comma(this.selector)
        }
        set selectors(kk) {
          let mk = this.selector ? this.selector.match(/,\s*/) : null,
            Gk = mk ? mk[0] : "," + this.raw("between", "beforeOpen");
          this.selector = kk.join(Gk)
        }
      }
      return xh = Gk, Gk.default = Gk, kk.registerRule(Gk), xh
    }

    function Nh() {
      if (dh) return Jh;
      dh = 1;
      let kk = Ih(),
        mk = function() {
          if (sQ) return rQ;
          sQ = 1;
          const kk = "'".charCodeAt(0),
            mk = '"'.charCodeAt(0),
            Gk = "\\".charCodeAt(0),
            Qk = "/".charCodeAt(0),
            hk = "\n".charCodeAt(0),
            ck = " ".charCodeAt(0),
            xk = "\f".charCodeAt(0),
            Hk = "\t".charCodeAt(0),
            Jk = "\r".charCodeAt(0),
            dk = "[".charCodeAt(0),
            Zk = "]".charCodeAt(0),
            jk = "(".charCodeAt(0),
            Mk = ")".charCodeAt(0),
            nk = "{".charCodeAt(0),
            ek = "}".charCodeAt(0),
            Xk = ";".charCodeAt(0),
            Uk = "*".charCodeAt(0),
            gk = ":".charCodeAt(0),
            lk = "@".charCodeAt(0),
            pk = /[\t\n\f\r "#'()/;[\\\]{}]/g,
            qk = /[\t\n\f\r !"#'():;@[\\\]{}]|\/(?=\*)/g,
            Ck = /.[\r\n"'(/\\]/,
            Rk = /[\da-f]/i;
          return rQ = function(Pk) {
            let Lk, ik, Ik, Tk, vk, Sk, uk, Dk, ak, wk, Ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
              Yk = Pk.css.valueOf(),
              Ok = Ek.ignoreErrors,
              Kk = Yk.length,
              bk = 0,
              tk = [],
              Bk = [];

            function Nk(kk) {
              throw Pk.error("Unclosed " + kk, bk)
            }
            return {
              back: function(kk) {
                Bk.push(kk)
              },
              endOfFile: function() {
                return 0 === Bk.length && bk >= Kk
              },
              nextToken: function(Pk) {
                if (Bk.length) return Bk.pop();
                if (bk >= Kk) return;
                let Ek = !!Pk && Pk.ignoreUnclosed;
                switch (Lk = Yk.charCodeAt(bk), Lk) {
                  case hk:
                  case ck:
                  case Hk:
                  case Jk:
                  case xk:
                    ik = bk;
                    do {
                      ik += 1, Lk = Yk.charCodeAt(ik)
                    } while (Lk === ck || Lk === hk || Lk === Hk || Lk === Jk || Lk === xk);
                    wk = ["space", Yk.slice(bk, ik)], bk = ik - 1;
                    break;
                  case dk:
                  case Zk:
                  case nk:
                  case ek:
                  case gk:
                  case Xk:
                  case Mk: {
                    let kk = String.fromCharCode(Lk);
                    wk = [kk, kk, bk];
                    break
                  }
                  case jk:
                    if (Dk = tk.length ? tk.pop()[1] : "", ak = Yk.charCodeAt(bk + 1), "url" === Dk && ak !== kk && ak !== mk && ak !== ck && ak !== hk && ak !== Hk && ak !== xk && ak !== Jk) {
                      ik = bk;
                      do {
                        if (Sk = !1, ik = Yk.indexOf(")", ik + 1), -1 === ik) {
                          if (Ok || Ek) {
                            ik = bk;
                            break
                          }
                          Nk("bracket")
                        }
                        for (uk = ik; Yk.charCodeAt(uk - 1) === Gk;) uk -= 1, Sk = !Sk
                      } while (Sk);
                      wk = ["brackets", Yk.slice(bk, ik + 1), bk, ik], bk = ik
                    } else ik = Yk.indexOf(")", bk + 1), Tk = Yk.slice(bk, ik + 1), -1 === ik || Ck.test(Tk) ? wk = ["(", "(", bk] : (wk = ["brackets", Tk, bk, ik], bk = ik);
                    break;
                  case kk:
                  case mk:
                    Ik = Lk === kk ? "'" : '"', ik = bk;
                    do {
                      if (Sk = !1, ik = Yk.indexOf(Ik, ik + 1), -1 === ik) {
                        if (Ok || Ek) {
                          ik = bk + 1;
                          break
                        }
                        Nk("string")
                      }
                      for (uk = ik; Yk.charCodeAt(uk - 1) === Gk;) uk -= 1, Sk = !Sk
                    } while (Sk);
                    wk = ["string", Yk.slice(bk, ik + 1), bk, ik], bk = ik;
                    break;
                  case lk:
                    pk.lastIndex = bk + 1, pk.test(Yk), ik = 0 === pk.lastIndex ? Yk.length - 1 : pk.lastIndex - 2, wk = ["at-word", Yk.slice(bk, ik + 1), bk, ik], bk = ik;
                    break;
                  case Gk:
                    for (ik = bk, vk = !0; Yk.charCodeAt(ik + 1) === Gk;) ik += 1, vk = !vk;
                    if (Lk = Yk.charCodeAt(ik + 1), vk && Lk !== Qk && Lk !== ck && Lk !== hk && Lk !== Hk && Lk !== Jk && Lk !== xk && (ik += 1, Rk.test(Yk.charAt(ik)))) {
                      for (; Rk.test(Yk.charAt(ik + 1));) ik += 1;
                      Yk.charCodeAt(ik + 1) === ck && (ik += 1)
                    }
                    wk = ["word", Yk.slice(bk, ik + 1), bk, ik], bk = ik;
                    break;
                  default:
                    Lk === Qk && Yk.charCodeAt(bk + 1) === Uk ? (ik = Yk.indexOf("*/", bk + 2) + 1, 0 === ik && (Ok || Ek ? ik = Yk.length : Nk("comment")), wk = ["comment", Yk.slice(bk, ik + 1), bk, ik], bk = ik) : (qk.lastIndex = bk + 1, qk.test(Yk), ik = 0 === qk.lastIndex ? Yk.length - 1 : qk.lastIndex - 2, wk = ["word", Yk.slice(bk, ik + 1), bk, ik], tk.push(wk), bk = ik)
                }
                return bk++, wk
              },
              position: function() {
                return bk
              }
            }
          }, rQ
        }(),
        Gk = Dh(),
        Qk = Kh(),
        hk = bh(),
        ck = Bh();
      const xk = {
        empty: !0,
        space: !0
      };
      return Jh = class {
        constructor(kk) {
          this.input = kk, this.root = new hk, this.current = this.root, this.spaces = "", this.semicolon = !1, this.createTokenizer(), this.root.source = {
            input: kk,
            start: {
              column: 1,
              line: 1,
              offset: 0
            }
          }
        }
        atrule(kk) {
          let mk, Gk, hk, ck = new Qk;
          ck.name = kk[1].slice(1), "" === ck.name && this.unnamedAtrule(ck, kk), this.init(ck, kk[2]);
          let xk = !1,
            Hk = !1,
            Jk = [],
            dk = [];
          for (; !this.tokenizer.endOfFile();) {
            if (mk = (kk = this.tokenizer.nextToken())[0], "(" === mk || "[" === mk ? dk.push("(" === mk ? ")" : "]") : "{" === mk && dk.length > 0 ? dk.push("}") : mk === dk[dk.length - 1] && dk.pop(), 0 === dk.length) {
              if (";" === mk) {
                ck.source.end = this.zC(kk[2]), ck.source.end.offset++, this.semicolon = !0;
                break
              }
              if ("{" === mk) {
                Hk = !0;
                break
              }
              if ("}" === mk) {
                if (Jk.length > 0) {
                  for (hk = Jk.length - 1, Gk = Jk[hk]; Gk && "space" === Gk[0];) Gk = Jk[--hk];
                  Gk && (ck.source.end = this.zC(Gk[3] || Gk[2]), ck.source.end.offset++)
                }
                this.end(kk);
                break
              }
              Jk.push(kk)
            } else Jk.push(kk);
            if (this.tokenizer.endOfFile()) {
              xk = !0;
              break
            }
          }
          ck.raws.between = this.spacesAndCommentsFromEnd(Jk), Jk.length ? (ck.raws.afterName = this.spacesAndCommentsFromStart(Jk), this.raw(ck, "params", Jk), xk && (kk = Jk[Jk.length - 1], ck.source.end = this.zC(kk[3] || kk[2]), ck.source.end.offset++, this.spaces = ck.raws.between, ck.raws.between = "")) : (ck.raws.afterName = "", ck.params = ""), Hk && (ck.nodes = [], this.current = ck)
        }
        checkMissedSemicolon(kk) {
          let mk = this.colon(kk);
          if (!1 === mk) return;
          let Gk, Qk = 0;
          for (let hk = mk - 1; hk >= 0 && (Gk = kk[hk], "space" === Gk[0] || (Qk += 1, 2 !== Qk)); hk--);
          throw this.input.error("Missed semicolon", "word" === Gk[0] ? Gk[3] + 1 : Gk[2])
        }
        colon(kk) {
          let mk, Gk, Qk, hk = 0;
          for (let [ck, xk] of kk.entries()) {
            if (mk = xk, Gk = mk[0], "(" === Gk && (hk += 1), ")" === Gk && (hk -= 1), 0 === hk && ":" === Gk) {
              if (Qk) {
                if ("word" === Qk[0] && "progid" === Qk[1]) continue;
                return ck
              }
              this.doubleColon(mk)
            }
            Qk = mk
          }
          return !1
        }
        comment(kk) {
          let mk = new Gk;
          this.init(mk, kk[2]), mk.source.end = this.zC(kk[3] || kk[2]), mk.source.end.offset++;
          let Qk = kk[1].slice(2, -2);
          if (/^\s*$/.test(Qk)) mk.text = "", mk.raws.left = Qk, mk.raws.right = "";
          else {
            let kk = Qk.match(/^(\s*)([^]*\S)(\s*)$/);
            mk.text = kk[2], mk.raws.left = kk[1], mk.raws.right = kk[3]
          }
        }
        createTokenizer() {
          this.tokenizer = mk(this.input)
        }
        decl(mk, Gk) {
          let Qk = new kk;
          this.init(Qk, mk[0][2]);
          let hk, ck = mk[mk.length - 1];
          for (";" === ck[0] && (this.semicolon = !0, mk.pop()), Qk.source.end = this.zC(ck[3] || ck[2] || function(kk) {
              for (let mk = kk.length - 1; mk >= 0; mk--) {
                let Gk = kk[mk],
                  Qk = Gk[3] || Gk[2];
                if (Qk) return Qk
              }
            }(mk)), Qk.source.end.offset++;
            "word" !== mk[0][0];) 1 === mk.length && this.unknownWord(mk), Qk.raws.before += mk.shift()[1];
          for (Qk.source.start = this.zC(mk[0][2]), Qk.prop = ""; mk.length;) {
            let kk = mk[0][0];
            if (":" === kk || "space" === kk || "comment" === kk) break;
            Qk.prop += mk.shift()[1]
          }
          for (Qk.raws.between = ""; mk.length;) {
            if (hk = mk.shift(), ":" === hk[0]) {
              Qk.raws.between += hk[1];
              break
            }
            "word" === hk[0] && /\w/.test(hk[1]) && this.unknownWord([hk]), Qk.raws.between += hk[1]
          }
          "_" !== Qk.prop[0] && "*" !== Qk.prop[0] || (Qk.raws.before += Qk.prop[0], Qk.prop = Qk.prop.slice(1));
          let xk, Hk = [];
          for (; mk.length && (xk = mk[0][0], "space" === xk || "comment" === xk);) Hk.push(mk.shift());
          this.precheckMissedSemicolon(mk);
          for (let kk = mk.length - 1; kk >= 0; kk--) {
            if (hk = mk[kk], "!important" === hk[1].toLowerCase()) {
              Qk.important = !0;
              let Gk = this.stringFrom(mk, kk);
              Gk = this.spacesFromEnd(mk) + Gk, " !important" !== Gk && (Qk.raws.important = Gk);
              break
            }
            if ("important" === hk[1].toLowerCase()) {
              let Gk = mk.slice(0),
                hk = "";
              for (let mk = kk; mk > 0; mk--) {
                let kk = Gk[mk][0];
                if (0 === hk.trim().indexOf("!") && "space" !== kk) break;
                hk = Gk.pop()[1] + hk
              }
              0 === hk.trim().indexOf("!") && (Qk.important = !0, Qk.raws.important = hk, mk = Gk)
            }
            if ("space" !== hk[0] && "comment" !== hk[0]) break
          }
          mk.some((kk => "space" !== kk[0] && "comment" !== kk[0])) && (Qk.raws.between += Hk.map((kk => kk[1])).join(""), Hk = []), this.raw(Qk, "value", Hk.concat(mk), Gk), Qk.value.includes(":") && !Gk && this.checkMissedSemicolon(mk)
        }
        doubleColon(kk) {
          throw this.input.error("Double colon", {
            offset: kk[2]
          }, {
            offset: kk[2] + kk[1].length
          })
        }
        emptyRule(kk) {
          let mk = new ck;
          this.init(mk, kk[2]), mk.selector = "", mk.raws.between = "", this.current = mk
        }
        end(kk) {
          this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.semicolon = !1, this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.spaces = "", this.current.parent ? (this.current.source.end = this.zC(kk[2]), this.current.source.end.offset++, this.current = this.current.parent) : this.unexpectedClose(kk)
        }
        endFile() {
          this.current.parent && this.unclosedBlock(), this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.root.source.end = this.zC(this.tokenizer.position())
        }
        freeSemicolon(kk) {
          if (this.spaces += kk[1], this.current.nodes) {
            let kk = this.current.nodes[this.current.nodes.length - 1];
            kk && "rule" === kk.type && !kk.raws.ownSemicolon && (kk.raws.ownSemicolon = this.spaces, this.spaces = "")
          }
        }
        zC(kk) {
          let mk = this.input.fromOffset(kk);
          return {
            column: mk.col,
            line: mk.line,
            offset: kk
          }
        }
        init(kk, mk) {
          this.current.push(kk), kk.source = {
            input: this.input,
            start: this.zC(mk)
          }, kk.raws.before = this.spaces, this.spaces = "", "comment" !== kk.type && (this.semicolon = !1)
        }
        other(kk) {
          let mk = !1,
            Gk = null,
            Qk = !1,
            hk = null,
            ck = [],
            xk = kk[1].startsWith("--"),
            Hk = [],
            Jk = kk;
          for (; Jk;) {
            if (Gk = Jk[0], Hk.push(Jk), "(" === Gk || "[" === Gk) hk || (hk = Jk), ck.push("(" === Gk ? ")" : "]");
            else if (xk && Qk && "{" === Gk) hk || (hk = Jk), ck.push("}");
            else if (0 === ck.length) {
              if (";" === Gk) {
                if (Qk) return void this.decl(Hk, xk);
                break
              }
              if ("{" === Gk) return void this.rule(Hk);
              if ("}" === Gk) {
                this.tokenizer.back(Hk.pop()), mk = !0;
                break
              }
              ":" === Gk && (Qk = !0)
            } else Gk === ck[ck.length - 1] && (ck.pop(), 0 === ck.length && (hk = null));
            Jk = this.tokenizer.nextToken()
          }
          if (this.tokenizer.endOfFile() && (mk = !0), ck.length > 0 && this.unclosedBracket(hk), mk && Qk) {
            if (!xk)
              for (; Hk.length && (Jk = Hk[Hk.length - 1][0], "space" === Jk || "comment" === Jk);) this.tokenizer.back(Hk.pop());
            this.decl(Hk, xk)
          } else this.unknownWord(Hk)
        }
        parse() {
          let kk;
          for (; !this.tokenizer.endOfFile();) switch (kk = this.tokenizer.nextToken(), kk[0]) {
            case "space":
              this.spaces += kk[1];
              break;
            case ";":
              this.freeSemicolon(kk);
              break;
            case "}":
              this.end(kk);
              break;
            case "comment":
              this.comment(kk);
              break;
            case "at-word":
              this.atrule(kk);
              break;
            case "{":
              this.emptyRule(kk);
              break;
            default:
              this.other(kk)
          }
          this.endFile()
        }
        precheckMissedSemicolon() {}
        raw(kk, mk, Gk, Qk) {
          let hk, ck, Hk, Jk, dk = Gk.length,
            Zk = "",
            jk = !0;
          for (let Mk = 0; Mk < dk; Mk += 1) hk = Gk[Mk], ck = hk[0], "space" !== ck || Mk !== dk - 1 || Qk ? "comment" === ck ? (Jk = Gk[Mk - 1] ? Gk[Mk - 1][0] : "empty", Hk = Gk[Mk + 1] ? Gk[Mk + 1][0] : "empty", xk[Jk] || xk[Hk] || "," === Zk.slice(-1) ? jk = !1 : Zk += hk[1]) : Zk += hk[1] : jk = !1;
          if (!jk) {
            let Qk = Gk.reduce(((kk, mk) => kk + mk[1]), "");
            kk.raws[mk] = {
              raw: Qk,
              value: Zk
            }
          }
          kk[mk] = Zk
        }
        rule(kk) {
          kk.pop();
          let mk = new ck;
          this.init(mk, kk[0][2]), mk.raws.between = this.spacesAndCommentsFromEnd(kk), this.raw(mk, "selector", kk), this.current = mk
        }
        spacesAndCommentsFromEnd(kk) {
          let mk, Gk = "";
          for (; kk.length && (mk = kk[kk.length - 1][0], "space" === mk || "comment" === mk);) Gk = kk.pop()[1] + Gk;
          return Gk
        }
        spacesAndCommentsFromStart(kk) {
          let mk, Gk = "";
          for (; kk.length && (mk = kk[0][0], "space" === mk || "comment" === mk);) Gk += kk.shift()[1];
          return Gk
        }
        spacesFromEnd(kk) {
          let mk, Gk = "";
          for (; kk.length && (mk = kk[kk.length - 1][0], "space" === mk);) Gk = kk.pop()[1] + Gk;
          return Gk
        }
        stringFrom(kk, mk) {
          let Gk = "";
          for (let Qk = mk; Qk < kk.length; Qk++) Gk += kk[Qk][1];
          return kk.splice(mk, kk.length - mk), Gk
        }
        unclosedBlock() {
          let kk = this.current.source.start;
          throw this.input.error("Unclosed block", kk.line, kk.column)
        }
        unclosedBracket(kk) {
          throw this.input.error("Unclosed bracket", {
            offset: kk[2]
          }, {
            offset: kk[2] + 1
          })
        }
        unexpectedClose(kk) {
          throw this.input.error("Unexpected }", {
            offset: kk[2]
          }, {
            offset: kk[2] + 1
          })
        }
        unknownWord(kk) {
          throw this.input.error("Unknown word", {
            offset: kk[0][2]
          }, {
            offset: kk[0][2] + kk[0][1].length
          })
        }
        unnamedAtrule(kk, mk) {
          throw this.input.error("At-rule without name", {
            offset: mk[2]
          }, {
            offset: mk[2] + mk[1].length
          })
        }
      }
    }

    function Wh() {
      if (jh) return Zh;
      jh = 1;
      let kk = ah(),
        mk = Nh(),
        Gk = Sh();

      function Qk(kk, Qk) {
        let hk = new Gk(kk, Qk),
          ck = new mk(hk);
        try {
          ck.parse()
        } catch (xk) {
          throw xk
        }
        return ck.root
      }
      return Zh = Qk, Qk.default = Qk, kk.registerParse(Qk), Zh
    }

    function Vh() {
      if (nh) return Mh;
      nh = 1;
      let {
        isClean: kk,
        my: mk
      } = Rh(), Gk = uh(), Qk = Lh(), hk = ah(), ck = wh(), xk = (Eh(), Oh()), Hk = Wh(), Jk = bh();
      const dk = {
          atrule: "AtRule",
          comment: "Comment",
          decl: "Declaration",
          document: "Document",
          root: "Root",
          rule: "Rule"
        },
        Zk = {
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
        jk = {
          Once: !0,
          postcssPlugin: !0,
          prepare: !0
        };

      function Mk(kk) {
        return "object" === typeof kk && "function" === typeof kk.then
      }

      function nk(kk) {
        let mk = !1,
          Gk = dk[kk.type];
        return "decl" === kk.type ? mk = kk.prop.toLowerCase() : "atrule" === kk.type && (mk = kk.name.toLowerCase()), mk && kk.append ? [Gk, Gk + "-" + mk, 0, Gk + "Exit", Gk + "Exit-" + mk] : mk ? [Gk, Gk + "-" + mk, Gk + "Exit", Gk + "Exit-" + mk] : kk.append ? [Gk, 0, Gk + "Exit"] : [Gk, Gk + "Exit"]
      }

      function ek(kk) {
        let mk;
        return mk = "document" === kk.type ? ["Document", 0, "DocumentExit"] : "root" === kk.type ? ["Root", 0, "RootExit"] : nk(kk), {
          eventIndex: 0,
          events: mk,
          iterator: 0,
          node: kk,
          visitorIndex: 0,
          visitors: []
        }
      }

      function Xk(mk) {
        return mk[kk] = !1, mk.nodes && mk.nodes.forEach((kk => Xk(kk))), mk
      }
      let Uk = {};
      class gk {
        constructor(kk, Gk, Qk) {
          let ck;
          if (this.stringified = !1, this.processed = !1, "object" !== typeof Gk || null === Gk || "root" !== Gk.type && "document" !== Gk.type)
            if (Gk instanceof gk || Gk instanceof xk) ck = Xk(Gk.root), Gk.map && ("undefined" === typeof Qk.map && (Qk.map = {}), Qk.map.inline || (Qk.map.inline = !1), Qk.map.prev = Gk.map);
            else {
              let kk = Hk;
              Qk.syntax && (kk = Qk.syntax.parse), Qk.parser && (kk = Qk.parser), kk.parse && (kk = kk.parse);
              try {
                ck = kk(Gk, Qk)
              } catch (Jk) {
                this.processed = !0, this.error = Jk
              }
              ck && !ck[mk] && hk.rebuild(ck)
            }
          else ck = Xk(Gk);
          this.result = new xk(kk, ck, Qk), this.helpers = {
            ...Uk,
            postcss: Uk,
            result: this.result
          }, this.plugins = this.processor.plugins.map((kk => "object" === typeof kk && kk.prepare ? {
            ...kk,
            ...kk.prepare(this.result)
          } : kk))
        }
        async () {
          return this.error ? Promise.reject(this.error) : this.processed ? Promise.resolve(this.result) : (this.processing || (this.processing = this.runAsync()), this.processing)
        } catch (kk) {
          return this.async().catch(kk)
        } finally(kk) {
          return this.async().then(kk, kk)
        }
        getAsyncError() {
          throw new Error("Use process(css).then(cb) to work with async plugins")
        }
        handleError(kk, mk) {
          let Gk = this.result.lastPlugin;
          try {
            mk && mk.addToError(kk), this.error = kk, "CssSyntaxError" !== kk.name || kk.plugin ? Gk.postcssVersion : (kk.plugin = Gk.postcssPlugin, kk.setMessage())
          } catch (Qk) {
            console && console.error && console.error(Qk)
          }
          return kk
        }
        prepareVisitors() {
          this.listeners = {};
          let kk = (kk, mk, Gk) => {
            this.listeners[mk] || (this.listeners[mk] = []), this.listeners[mk].push([kk, Gk])
          };
          for (let mk of this.plugins)
            if ("object" === typeof mk)
              for (let Gk in mk) {
                if (!Zk[Gk] && /^[A-Z]/.test(Gk)) throw new Error(`Unknown event ${Gk} in ${mk.postcssPlugin}. Try to update PostCSS (${this.processor.version} now).`);
                if (!jk[Gk])
                  if ("object" === typeof mk[Gk])
                    for (let Qk in mk[Gk]) kk(mk, "*" === Qk ? Gk : Gk + "-" + Qk.toLowerCase(), mk[Gk][Qk]);
                  else "function" === typeof mk[Gk] && kk(mk, Gk, mk[Gk])
              }
          this.hasListener = Object.keys(this.listeners).length > 0
        }
        async runAsync() {
          this.plugin = 0;
          for (let kk = 0; kk < this.plugins.length; kk++) {
            let Gk = this.plugins[kk],
              Qk = this.runOnRoot(Gk);
            if (Mk(Qk)) try {
              await Qk
            } catch (mk) {
              throw this.handleError(mk)
            }
          }
          if (this.prepareVisitors(), this.hasListener) {
            let mk = this.result.root;
            for (; !mk[kk];) {
              mk[kk] = !0;
              let Qk = [ek(mk)];
              for (; Qk.length > 0;) {
                let kk = this.visitTick(Qk);
                if (Mk(kk)) try {
                  await kk
                } catch (Gk) {
                  let kk = Qk[Qk.length - 1].node;
                  throw this.handleError(Gk, kk)
                }
              }
            }
            if (this.listeners.OnceExit)
              for (let [kk, Qk] of this.listeners.OnceExit) {
                this.result.lastPlugin = kk;
                try {
                  if ("document" === mk.type) {
                    let kk = mk.nodes.map((kk => Qk(kk, this.helpers)));
                    await Promise.all(kk)
                  } else await Qk(mk, this.helpers)
                } catch (Gk) {
                  throw this.handleError(Gk)
                }
              }
          }
          return this.processed = !0, this.stringify()
        }
        runOnRoot(kk) {
          this.result.lastPlugin = kk;
          try {
            if ("object" === typeof kk && kk.Once) {
              if ("document" === this.result.root.type) {
                let mk = this.result.root.nodes.map((mk => kk.Once(mk, this.helpers)));
                return Mk(mk[0]) ? Promise.all(mk) : mk
              }
              return kk.Once(this.result.root, this.helpers)
            }
            if ("function" === typeof kk) return kk(this.result.root, this.result)
          } catch (mk) {
            throw this.handleError(mk)
          }
        }
        stringify() {
          if (this.error) throw this.error;
          if (this.stringified) return this.result;
          this.stringified = !0, this.sync();
          let kk = this.result.opts,
            mk = Qk;
          kk.syntax && (mk = kk.syntax.stringify), kk.stringifier && (mk = kk.stringifier), mk.stringify && (mk = mk.stringify);
          let hk = new Gk(mk, this.result.root, this.result.opts).generate();
          return this.result.css = hk[0], this.result.map = hk[1], this.result
        }
        sync() {
          if (this.error) throw this.error;
          if (this.processed) return this.result;
          if (this.processed = !0, this.processing) throw this.getAsyncError();
          for (let kk of this.plugins) {
            if (Mk(this.runOnRoot(kk))) throw this.getAsyncError()
          }
          if (this.prepareVisitors(), this.hasListener) {
            let mk = this.result.root;
            for (; !mk[kk];) mk[kk] = !0, this.walkSync(mk);
            if (this.listeners.OnceExit)
              if ("document" === mk.type)
                for (let kk of mk.nodes) this.visitSync(this.listeners.OnceExit, kk);
              else this.visitSync(this.listeners.OnceExit, mk)
          }
          return this.result
        }
        then(kk, mk) {
          return this.async().then(kk, mk)
        }
        toString() {
          return this.css
        }
        visitSync(kk, mk) {
          for (let [Qk, hk] of kk) {
            let kk;
            this.result.lastPlugin = Qk;
            try {
              kk = hk(mk, this.helpers)
            } catch (Gk) {
              throw this.handleError(Gk, mk.proxyOf)
            }
            if ("root" !== mk.type && "document" !== mk.type && !mk.parent) return !0;
            if (Mk(kk)) throw this.getAsyncError()
          }
        }
        visitTick(mk) {
          let Gk = mk[mk.length - 1],
            {
              node: Qk,
              visitors: hk
            } = Gk;
          if ("root" !== Qk.type && "document" !== Qk.type && !Qk.parent) return void mk.pop();
          if (hk.length > 0 && Gk.visitorIndex < hk.length) {
            let [kk, mk] = hk[Gk.visitorIndex];
            Gk.visitorIndex += 1, Gk.visitorIndex === hk.length && (Gk.visitors = [], Gk.visitorIndex = 0), this.result.lastPlugin = kk;
            try {
              return mk(Qk.toProxy(), this.helpers)
            } catch (xk) {
              throw this.handleError(xk, Qk)
            }
          }
          if (0 !== Gk.iterator) {
            let hk, ck = Gk.iterator;
            for (; hk = Qk.nodes[Qk.indexes[ck]];)
              if (Qk.indexes[ck] += 1, !hk[kk]) return hk[kk] = !0, void mk.push(ek(hk));
            Gk.iterator = 0, delete Qk.indexes[ck]
          }
          let ck = Gk.events;
          for (; Gk.eventIndex < ck.length;) {
            let mk = ck[Gk.eventIndex];
            if (Gk.eventIndex += 1, 0 === mk) return void(Qk.nodes && Qk.nodes.length && (Qk[kk] = !0, Gk.iterator = Qk.getIterator()));
            if (this.listeners[mk]) return void(Gk.visitors = this.listeners[mk])
          }
          mk.pop()
        }
        walkSync(mk) {
          mk[kk] = !0;
          let Gk = nk(mk);
          for (let Qk of Gk)
            if (0 === Qk) mk.nodes && mk.each((mk => {
              mk[kk] || this.walkSync(mk)
            }));
            else {
              let kk = this.listeners[Qk];
              if (kk && this.visitSync(kk, mk.toProxy())) return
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
      return gk.registerPostcss = kk => {
        Uk = kk
      }, Mh = gk, gk.default = gk, Jk.registerLazyResult(gk), ck.registerLazyResult(gk), Mh
    }

    function zh() {
      if (gh) return Uh;
      gh = 1;
      let kk = function() {
          if (Xh) return eh;
          Xh = 1;
          let kk = uh(),
            mk = Lh(),
            Gk = (Eh(), Wh());
          const Qk = Oh();
          class hk {
            constructor(Gk, hk, ck) {
              let xk;
              hk = hk.toString(), this.stringified = !1, this._processor = Gk, this._css = hk, this._opts = ck, this._map = void 0;
              let Hk = mk;
              this.result = new Qk(this._processor, xk, this._opts), this.result.css = hk;
              let Jk = this;
              Object.defineProperty(this.result, "root", {
                get: () => Jk.root
              });
              let dk = new kk(Hk, xk, this._opts, hk);
              if (dk.isMap()) {
                let [kk, mk] = dk.generate();
                kk && (this.result.css = kk), mk && (this.result.map = mk)
              } else dk.clearAnnotation(), this.result.css = dk.css
            }
            async () {
              return this.error ? Promise.reject(this.error) : Promise.resolve(this.result)
            } catch (kk) {
              return this.async().catch(kk)
            } finally(kk) {
              return this.async().then(kk, kk)
            }
            sync() {
              if (this.error) throw this.error;
              return this.result
            }
            then(kk, mk) {
              return this.async().then(kk, mk)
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
              let kk, mk = Gk;
              try {
                kk = mk(this._css, this._opts)
              } catch (Qk) {
                this.error = Qk
              }
              if (this.error) throw this.error;
              return this._root = kk, kk
            }
            get[Symbol.toStringTag]() {
              return "NoWorkResult"
            }
          }
          return eh = hk, hk.default = hk, eh
        }(),
        mk = Vh(),
        Gk = wh(),
        Qk = bh();
      class hk {
        constructor() {
          let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
          this.version = "8.4.38", this.plugins = this.normalize(kk)
        }
        normalize(kk) {
          let mk = [];
          for (let Gk of kk)
            if (!0 === Gk.postcss ? Gk = Gk() : Gk.postcss && (Gk = Gk.postcss), "object" === typeof Gk && Array.isArray(Gk.plugins)) mk = mk.concat(Gk.plugins);
            else if ("object" === typeof Gk && Gk.postcssPlugin) mk.push(Gk);
          else if ("function" === typeof Gk) mk.push(Gk);
          else {
            if ("object" !== typeof Gk || !Gk.parse && !Gk.stringify) throw new Error(Gk + " is not a PostCSS plugin")
          }
          return mk
        }
        process(Gk) {
          let Qk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          return this.plugins.length || Qk.parser || Qk.stringifier || Qk.syntax ? new mk(this, Gk, Qk) : new kk(this, Gk, Qk)
        }
        use(kk) {
          return this.plugins = this.plugins.concat(this.normalize([kk])), this
        }
      }
      return Uh = hk, hk.default = hk, Qk.registerProcessor(hk), Gk.registerProcessor(hk), Uh
    }
    const Ah = MQ(function() {
      if (Ch) return qh;
      Ch = 1;
      let kk = qQ(),
        mk = Ih(),
        Gk = Vh(),
        Qk = ah(),
        hk = zh(),
        ck = Lh(),
        xk = function() {
          if (ph) return lh;
          ph = 1;
          let kk = Ih(),
            mk = vh(),
            Gk = Dh(),
            Qk = Kh(),
            hk = Sh(),
            ck = bh(),
            xk = Bh();

          function Hk(Jk, dk) {
            if (Array.isArray(Jk)) return Jk.map((kk => Hk(kk)));
            let {
              inputs: Zk,
              ...jk
            } = Jk;
            if (Zk) {
              dk = [];
              for (let kk of Zk) {
                let Gk = {
                  ...kk,
                  __proto__: hk.prototype
                };
                Gk.map && (Gk.map = {
                  ...Gk.map,
                  __proto__: mk.prototype
                }), dk.push(Gk)
              }
            }
            if (jk.nodes && (jk.nodes = Jk.nodes.map((kk => Hk(kk, dk)))), jk.source) {
              let {
                inputId: kk,
                ...mk
              } = jk.source;
              jk.source = mk, null != kk && (jk.source.input = dk[kk])
            }
            if ("root" === jk.type) return new ck(jk);
            if ("decl" === jk.type) return new kk(jk);
            if ("rule" === jk.type) return new xk(jk);
            if ("comment" === jk.type) return new Gk(jk);
            if ("atrule" === jk.type) return new Qk(jk);
            throw new Error("Unknown node type: " + Jk.type)
          }
          return lh = Hk, Hk.default = Hk, lh
        }(),
        Hk = wh(),
        Jk = Yh(),
        dk = Dh(),
        Zk = Kh(),
        jk = Oh(),
        Mk = Sh(),
        nk = Wh(),
        ek = th(),
        Xk = Bh(),
        Uk = bh(),
        gk = ih();

      function lk() {
        for (var kk = arguments.length, mk = new Array(kk), Gk = 0; Gk < kk; Gk++) mk[Gk] = arguments[Gk];
        return 1 === mk.length && Array.isArray(mk[0]) && (mk = mk[0]), new hk(mk)
      }
      return lk.plugin = function(kk, mk) {
        let Gk, Qk = !1;

        function ck() {
          console && console.warn && !Qk && (Qk = !0, console.warn(kk + ": postcss.plugin was deprecated. Migration guide:\nhttps://evilmartians.com/chronicles/postcss-8-plugin-migration"), {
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
          }.LANG.startsWith("cn") && console.warn(kk + ": \u91cc\u9762 postcss.plugin \u88ab\u5f03\u7528. \u8fc1\u79fb\u6307\u5357:\nhttps://www.w3ctech.com/topic/2226"));
          let Gk = mk(...arguments);
          return Gk.postcssPlugin = kk, Gk.postcssVersion = (new hk).version, Gk
        }
        return Object.defineProperty(ck, "postcss", {
          get: () => (Gk || (Gk = ck()), Gk)
        }), ck.process = function(kk, mk, Gk) {
          return lk([ck(Gk)]).process(kk, mk)
        }, ck
      }, lk.stringify = ck, lk.parse = nk, lk.fromJSON = xk, lk.list = ek, lk.comment = kk => new dk(kk), lk.atRule = kk => new Zk(kk), lk.decl = kk => new mk(kk), lk.rule = kk => new Xk(kk), lk.root = kk => new Uk(kk), lk.document = kk => new Hk(kk), lk.CssSyntaxError = kk, lk.Declaration = mk, lk.TGk = Qk, lk.Processor = hk, lk.Document = Hk, lk.Comment = dk, lk.Warning = Jk, lk.AtRule = Zk, lk.Result = jk, lk.Input = Mk, lk.Rule = Xk, lk.Root = Uk, lk.Node = gk, Gk.registerPostcss(lk), qh = lk, lk.default = lk, qh
    }());
    Ah.stringify, Ah.fromJSON, Ah.plugin, Ah.parse, Ah.list, Ah.document, Ah.comment, Ah.atRule, Ah.rule, Ah.decl, Ah.root, Ah.CssSyntaxError, Ah.Declaration, Ah.TGk, Ah.Processor, Ah.Document, Ah.Comment, Ah.Warning, Ah.AtRule, Ah.Result, Ah.Input, Ah.Rule, Ah.Root, Ah.Node;
    var yh = (kk => (kk[kk.Document = 0] = "Document", kk[kk.DocumentType = 1] = "DocumentType", kk[kk.Element = 2] = "Element", kk[kk.Text = 3] = "Text", kk[kk.CDATA = 4] = "CDATA", kk[kk.Comment = 5] = "Comment", kk))(yh || {});

    function Fh(kk) {
      const mk = [];
      for (const Gk in kk) {
        const Qk = kk[Gk];
        if ("string" !== typeof Qk) continue;
        const hk = mc(Gk);
        mk.push(`${hk}: ${Qk};`)
      }
      return mk.join(" ")
    }
    const fh = /-([a-z])/g,
      rh = /^--[a-zA-Z0-9-]+$/,
      sh = kk => rh.test(kk) ? kk : kk.replace(fh, ((kk, mk) => mk ? mk.toUpperCase() : "")),
      kc = /\B([A-Z])/g,
      mc = kk => kk.replace(kc, "-$1").toLowerCase();
    class Gc {
      constructor() {
        JQ(this, "parentElement", null), JQ(this, "parentNode", null), JQ(this, "ownerDocument"), JQ(this, "firstChild", null), JQ(this, "lastChild", null), JQ(this, "previousSibling", null), JQ(this, "nextSibling", null), JQ(this, "ELEMENT_NODE", 1), JQ(this, "TEXT_NODE", 3), JQ(this, "nodeType"), JQ(this, "nodeName"), JQ(this, "RRNodeType")
      }
      get childNodes() {
        const kk = [];
        let mk = this.firstChild;
        for (; mk;) kk.push(mk), mk = mk.nextSibling;
        return kk
      }
      contains(kk) {
        if (!(kk instanceof Gc)) return !1;
        if (kk.ownerDocument !== this.ownerDocument) return !1;
        if (kk === this) return !0;
        for (; kk.parentNode;) {
          if (kk.parentNode === this) return !0;
          kk = kk.parentNode
        }
        return !1
      }
      appendChild(kk) {
        throw new Error("RRDomException: Failed to execute 'appendChild' on 'RRNode': This RRNode type does not support this method.")
      }
      insertBefore(kk, mk) {
        throw new Error("RRDomException: Failed to execute 'insertBefore' on 'RRNode': This RRNode type does not support this method.")
      }
      removeChild(kk) {
        throw new Error("RRDomException: Failed to execute 'removeChild' on 'RRNode': This RRNode type does not support this method.")
      }
      toString() {
        return "RRNode"
      }
    }
    class Qc extends Gc {
      constructor() {
        for (var kk = arguments.length, mk = new Array(kk), Gk = 0; Gk < kk; Gk++) mk[Gk] = arguments[Gk];
        super(mk), JQ(this, "nodeType", 9), JQ(this, "nodeName", "#document"), JQ(this, "compatMode", "CSS1Compat"), JQ(this, "RRNodeType", yh.Document), JQ(this, "textContent", null), this.ownerDocument = this
      }
      get documentElement() {
        return this.childNodes.find((kk => kk.RRNodeType === yh.Element && "HTML" === kk.tagName)) || null
      }
      get body() {
        var kk;
        return (null == (kk = this.documentElement) ? void 0 : kk.childNodes.find((kk => kk.RRNodeType === yh.Element && "BODY" === kk.tagName))) || null
      }
      get head() {
        var kk;
        return (null == (kk = this.documentElement) ? void 0 : kk.childNodes.find((kk => kk.RRNodeType === yh.Element && "HEAD" === kk.tagName))) || null
      }
      get implementation() {
        return this
      }
      get firstElementChild() {
        return this.documentElement
      }
      appendChild(kk) {
        const mk = kk.RRNodeType;
        if ((mk === yh.Element || mk === yh.DocumentType) && this.childNodes.some((kk => kk.RRNodeType === mk))) throw new Error(`RRDomException: Failed to execute 'appendChild' on 'RRNode': Only one ${mk===yh.Element?"RRElement":"RRDoctype"} on RRDocument allowed.`);
        const Gk = Mc(this, kk);
        return Gk.parentElement = null, Gk
      }
      insertBefore(kk, mk) {
        const Gk = kk.RRNodeType;
        if ((Gk === yh.Element || Gk === yh.DocumentType) && this.childNodes.some((kk => kk.RRNodeType === Gk))) throw new Error(`RRDomException: Failed to execute 'insertBefore' on 'RRNode': Only one ${Gk===yh.Element?"RRElement":"RRDoctype"} on RRDocument allowed.`);
        const Qk = nc(this, kk, mk);
        return Qk.parentElement = null, Qk
      }
      removeChild(kk) {
        return ec(this, kk)
      }
      open() {
        this.firstChild = null, this.lastChild = null
      }
      close() {}
      write(kk) {
        let mk;
        if ('<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "">' === kk ? mk = "-//W3C//DTD XHTML 1.0 Transitional//EN" : '<!DOCTYPE html PUBLIC "-//W3C//DTD HTML 4.0 Transitional//EN" "">' === kk && (mk = "-//W3C//DTD HTML 4.0 Transitional//EN"), mk) {
          const kk = this.createDocumentType("html", mk, "");
          this.open(), this.appendChild(kk)
        }
      }
      createDocument(kk, mk, Gk) {
        return new Qc
      }
      createDocumentType(kk, mk, Gk) {
        const Qk = new hc(kk, mk, Gk);
        return Qk.ownerDocument = this, Qk
      }
      createElement(kk) {
        const mk = new cc(kk);
        return mk.ownerDocument = this, mk
      }
      createElementNS(kk, mk) {
        return this.createElement(mk)
      }
      createTextNode(kk) {
        const mk = new Jc(kk);
        return mk.ownerDocument = this, mk
      }
      createComment(kk) {
        const mk = new dc(kk);
        return mk.ownerDocument = this, mk
      }
      createCDATASection(kk) {
        const mk = new Zc(kk);
        return mk.ownerDocument = this, mk
      }
      toString() {
        return "RRDocument"
      }
    }
    class hc extends Gc {
      constructor(kk, mk, Gk) {
        super(), JQ(this, "nodeType", 10), JQ(this, "RRNodeType", yh.DocumentType), JQ(this, "name"), JQ(this, "publicId"), JQ(this, "systemId"), JQ(this, "textContent", null), this.name = kk, this.publicId = mk, this.systemId = Gk, this.nodeName = kk
      }
      toString() {
        return "RRDocumentType"
      }
    }
    class cc extends Gc {
      constructor(kk) {
        super(), JQ(this, "nodeType", 1), JQ(this, "RRNodeType", yh.Element), JQ(this, "tagName"), JQ(this, "attributes", {}), JQ(this, "shadowRoot", null), JQ(this, "scrollLeft"), JQ(this, "scrollTop"), this.tagName = kk.toUpperCase(), this.nodeName = kk.toUpperCase()
      }
      get textContent() {
        let kk = "";
        return this.childNodes.forEach((mk => kk += mk.textContent)), kk
      }
      set textContent(kk) {
        this.firstChild = null, this.lastChild = null, this.appendChild(this.ownerDocument.createTextNode(kk))
      }
      get classList() {
        return new jc(this.attributes.class, (kk => {
          this.attributes.class = kk
        }))
      }
      get id() {
        return this.attributes.id || ""
      }
      get className() {
        return this.attributes.class || ""
      }
      get style() {
        const kk = this.attributes.style ? function(kk) {
            const mk = {},
              Gk = /:(.+)/;
            return kk.replace(/\/\*.*?\*\//g, "").split(/;(?![^(]*\))/g).forEach((function(kk) {
              if (kk) {
                const Qk = kk.split(Gk);
                Qk.length > 1 && (mk[sh(Qk[0].trim())] = Qk[1].trim())
              }
            })), mk
          }(this.attributes.style) : {},
          mk = /\B([A-Z])/g;
        return kk.setProperty = (Gk, Qk, hk) => {
          if (mk.test(Gk)) return;
          const ck = sh(Gk);
          Qk ? kk[ck] = Qk : delete kk[ck], "important" === hk && (kk[ck] += " !important"), this.attributes.style = Fh(kk)
        }, kk.removeProperty = Gk => {
          if (mk.test(Gk)) return "";
          const Qk = sh(Gk),
            hk = kk[Qk] || "";
          return delete kk[Qk], this.attributes.style = Fh(kk), hk
        }, kk
      }
      getAttribute(kk) {
        return void 0 === this.attributes[kk] ? null : this.attributes[kk]
      }
      setAttribute(kk, mk) {
        this.attributes[kk] = mk
      }
      setAttributeNS(kk, mk, Gk) {
        this.setAttribute(mk, Gk)
      }
      removeAttribute(kk) {
        delete this.attributes[kk]
      }
      appendChild(kk) {
        return Mc(this, kk)
      }
      insertBefore(kk, mk) {
        return nc(this, kk, mk)
      }
      removeChild(kk) {
        return ec(this, kk)
      }
      attachShadow(kk) {
        const mk = this.ownerDocument.createElement("SHADOWROOT");
        return this.shadowRoot = mk, mk
      }
      dispatchEvent(kk) {
        return !0
      }
      toString() {
        let kk = "";
        for (const mk in this.attributes) kk += `${mk}="${this.attributes[mk]}" `;
        return `${this.tagName} ${kk}`
      }
    }
    class xc extends cc {
      constructor() {
        super(...arguments), JQ(this, "currentTime"), JQ(this, "volume"), JQ(this, "paused"), JQ(this, "muted"), JQ(this, "playbackRate"), JQ(this, "loop")
      }
      attachShadow(kk) {
        throw new Error("RRDomException: Failed to execute 'attachShadow' on 'RRElement': This RRElement does not support attachShadow")
      }
      play() {
        this.paused = !1
      }
      pause() {
        this.paused = !0
      }
    }
    class Hc extends cc {
      constructor() {
        super(...arguments), JQ(this, "tagName", "DIALOG"), JQ(this, "nodeName", "DIALOG")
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
    class Jc extends Gc {
      constructor(kk) {
        super(), JQ(this, "nodeType", 3), JQ(this, "nodeName", "#text"), JQ(this, "RRNodeType", yh.Text), JQ(this, "data"), this.data = kk
      }
      get textContent() {
        return this.data
      }
      set textContent(kk) {
        this.data = kk
      }
      toString() {
        return `RRText text=${JSON.stringify(this.data)}`
      }
    }
    class dc extends Gc {
      constructor(kk) {
        super(), JQ(this, "nodeType", 8), JQ(this, "nodeName", "#comment"), JQ(this, "RRNodeType", yh.Comment), JQ(this, "data"), this.data = kk
      }
      get textContent() {
        return this.data
      }
      set textContent(kk) {
        this.data = kk
      }
      toString() {
        return `RRComment text=${JSON.stringify(this.data)}`
      }
    }
    class Zc extends Gc {
      constructor(kk) {
        super(), JQ(this, "nodeName", "#cdata-section"), JQ(this, "nodeType", 4), JQ(this, "RRNodeType", yh.CDATA), JQ(this, "data"), this.data = kk
      }
      get textContent() {
        return this.data
      }
      set textContent(kk) {
        this.data = kk
      }
      toString() {
        return `RRCDATASection data=${JSON.stringify(this.data)}`
      }
    }
    class jc {
      constructor(kk, mk) {
        var Gk = this;
        if (JQ(this, "onChange"), JQ(this, "classes", []), JQ(this, "add", (function() {
            for (var kk = arguments.length, mk = new Array(kk), Qk = 0; Qk < kk; Qk++) mk[Qk] = arguments[Qk];
            for (const hk of mk) {
              const kk = String(hk);
              Gk.classes.indexOf(kk) >= 0 || Gk.classes.push(kk)
            }
            Gk.onChange && Gk.onChange(Gk.classes.join(" "))
          })), JQ(this, "remove", (function() {
            for (var kk = arguments.length, mk = new Array(kk), Qk = 0; Qk < kk; Qk++) mk[Qk] = arguments[Qk];
            Gk.classes = Gk.classes.filter((kk => -1 === mk.indexOf(kk))), Gk.onChange && Gk.onChange(Gk.classes.join(" "))
          })), kk) {
          const mk = kk.trim().split(/\s+/);
          this.classes.push(...mk)
        }
        this.onChange = mk
      }
    }

    function Mc(kk, mk) {
      return mk.parentNode && mk.parentNode.removeChild(mk), kk.lastChild ? (kk.lastChild.nextSibling = mk, mk.previousSibling = kk.lastChild) : (kk.firstChild = mk, mk.previousSibling = null), kk.lastChild = mk, mk.nextSibling = null, mk.parentNode = kk, mk.parentElement = kk, mk.ownerDocument = kk.ownerDocument, mk
    }

    function nc(kk, mk, Gk) {
      if (!Gk) return Mc(kk, mk);
      if (Gk.parentNode !== kk) throw new Error("Failed to execute 'insertBefore' on 'RRNode': The RRNode before which the new node is to be inserted is not a child of this RRNode.");
      return mk === Gk || (mk.parentNode && mk.parentNode.removeChild(mk), mk.previousSibling = Gk.previousSibling, Gk.previousSibling = mk, mk.nextSibling = Gk, mk.previousSibling ? mk.previousSibling.nextSibling = mk : kk.firstChild = mk, mk.parentElement = kk, mk.parentNode = kk, mk.ownerDocument = kk.ownerDocument), mk
    }

    function ec(kk, mk) {
      if (mk.parentNode !== kk) throw new Error("Failed to execute 'removeChild' on 'RRNode': The RRNode to be removed is not a child of this RRNode.");
      return mk.previousSibling ? mk.previousSibling.nextSibling = mk.nextSibling : kk.firstChild = mk.nextSibling, mk.nextSibling ? mk.nextSibling.previousSibling = mk.previousSibling : kk.lastChild = mk.previousSibling, mk.previousSibling = null, mk.nextSibling = null, mk.parentElement = null, mk.parentNode = null, mk
    }
    var Xc = (kk => (kk[kk.PLACEHOLDER = 0] = "PLACEHOLDER", kk[kk.ELEMENT_NODE = 1] = "ELEMENT_NODE", kk[kk.ATTRIBUTE_NODE = 2] = "ATTRIBUTE_NODE", kk[kk.TEXT_NODE = 3] = "TEXT_NODE", kk[kk.CDATA_SECTION_NODE = 4] = "CDATA_SECTION_NODE", kk[kk.ENTITY_REFERENCE_NODE = 5] = "ENTITY_REFERENCE_NODE", kk[kk.ENTITY_NODE = 6] = "ENTITY_NODE", kk[kk.PROCESSING_INSTRUCTION_NODE = 7] = "PROCESSING_INSTRUCTION_NODE", kk[kk.COMMENT_NODE = 8] = "COMMENT_NODE", kk[kk.DOCUMENT_NODE = 9] = "DOCUMENT_NODE", kk[kk.DOCUMENT_TYPE_NODE = 10] = "DOCUMENT_TYPE_NODE", kk[kk.DOCUMENT_FRAGMENT_NODE = 11] = "DOCUMENT_FRAGMENT_NODE", kk))(Xc || {});
    const Uc = {
        svg: "http://www.w3.org/2000/svg",
        "xlink:href": "http://www.w3.org/1999/xlink",
        xmlns: "http://www.w3.org/2000/xmlns/"
      },
      gc = {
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
    let lc = null;

    function pc(kk, mk, Gk) {
      let Qk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : mk.mirror || mk.ownerDocument.mirror;
      kk = function(kk, mk, Gk, Qk) {
          var hk;
          Gk.afterAppend && !lc && (lc = new WeakSet, setTimeout((() => {
            lc = null
          }), 0));
          if (!oc(kk, mk)) {
            const ck = Cc(mk, Gk.mirror, Qk);
            null == (hk = kk.parentNode) || hk.replaceChild(ck, kk), kk = ck
          }
          switch (mk.RRNodeType) {
            case yh.Document:
              if (!Rc(kk, mk, Gk.mirror, Qk)) {
                const hk = Qk.getMeta(mk);
                hk && (Gk.mirror.removeNodeFromMap(kk), kk.close(), kk.open(), Gk.mirror.add(kk, hk), null == lc || lc.add(kk))
              }
              break;
            case yh.Element: {
              const hk = kk,
                ck = mk;
              switch (ck.tagName) {
                case "IFRAME": {
                  const hk = kk.contentDocument;
                  if (!hk) break;
                  pc(hk, mk.contentDocument, Gk, Qk);
                  break
                }
              }
              ck.shadowRoot && (hk.shadowRoot || hk.attachShadow({
                  mode: "open"
                }), qc(hk.shadowRoot, ck.shadowRoot, Gk, Qk)),
                function(kk, mk, Gk) {
                  const Qk = kk.attributes,
                    hk = mk.attributes;
                  for (const xk in hk) {
                    const Qk = hk[xk],
                      Hk = Gk.getMeta(mk);
                    if ((null == Hk ? void 0 : Hk.isSVG) && Uc[xk]) kk.setAttributeNS(Uc[xk], xk, Qk);
                    else if ("CANVAS" === mk.tagName && "rr_dataURL" === xk) {
                      const mk = document.createElement("img");
                      mk.src = Qk, mk.onload = () => {
                        const Gk = kk.getContext("2d");
                        Gk && Gk.drawImage(mk, 0, 0, mk.width, mk.height)
                      }
                    } else {
                      if ("IFRAME" === mk.tagName && "srcdoc" === xk) continue;
                      try {
                        kk.setAttribute(xk, Qk)
                      } catch (ck) {
                        console.warn(ck)
                      }
                    }
                  }
                  for (const {
                      name: xk
                    }
                    of Array.from(Qk)) xk in hk || kk.removeAttribute(xk);
                  mk.scrollLeft && (kk.scrollLeft = mk.scrollLeft), mk.scrollTop && (kk.scrollTop = mk.scrollTop)
                }(hk, ck, Qk);
              break
            }
          }
          return kk
        }(kk, mk, Gk, Qk), qc(kk, mk, Gk, Qk),
        function(kk, mk, Gk) {
          var Qk;
          switch (mk.RRNodeType) {
            case yh.Document: {
              const kk = mk.scrollData;
              kk && Gk.applyScroll(kk, !0);
              break
            }
            case yh.Element: {
              const Qk = kk,
                ck = mk;
              switch (ck.scrollData && Gk.applyScroll(ck.scrollData, !0), ck.inputData && Gk.applyInput(ck.inputData), ck.tagName) {
                case "AUDIO":
                case "VIDEO": {
                  const mk = kk,
                    Gk = ck;
                  void 0 !== Gk.paused && (Gk.paused ? mk.pause() : mk.play()), void 0 !== Gk.muted && (mk.muted = Gk.muted), void 0 !== Gk.volume && (mk.volume = Gk.volume), void 0 !== Gk.currentTime && (mk.currentTime = Gk.currentTime), void 0 !== Gk.playbackRate && (mk.playbackRate = Gk.playbackRate), void 0 !== Gk.loop && (mk.loop = Gk.loop);
                  break
                }
                case "CANVAS": {
                  const hk = mk;
                  if (null !== hk.rr_dataURL) {
                    const kk = document.createElement("img");
                    kk.onload = () => {
                      const mk = Qk.getContext("2d");
                      mk && mk.drawImage(kk, 0, 0, kk.width, kk.height)
                    }, kk.src = hk.rr_dataURL
                  }
                  hk.canvasMutations.forEach((mk => Gk.applyCanvas(mk.event, mk.mutation, kk)));
                  break
                }
                case "STYLE": {
                  const kk = Qk.sheet;
                  kk && mk.rules.forEach((mk => Gk.applyStyleSheetMutation(mk, kk)));
                  break
                }
                case "DIALOG": {
                  const kk = Qk,
                    mk = ck,
                    Gk = kk.open,
                    xk = kk.matches("dialog:modal"),
                    Hk = mk.open,
                    Jk = mk.isModal,
                    dk = xk !== Jk,
                    Zk = Gk !== Hk;
                  if ((dk || Gk && Zk) && kk.close(), Hk && (Zk || dk)) try {
                    Jk ? kk.showModal() : kk.show()
                  } catch (hk) {
                    console.warn(hk)
                  }
                  break
                }
              }
              break
            }
            case yh.Text:
            case yh.Comment:
            case yh.CDATA:
              kk.textContent !== mk.data && (kk.textContent = mk.data)
          }(null == lc ? void 0 : lc.has(kk)) && (lc.delete(kk), null == (Qk = Gk.afterAppend) || Qk.call(Gk, kk, Gk.mirror.getId(kk)))
        }(kk, mk, Gk)
    }

    function qc(kk, mk, Gk, Qk) {
      const hk = Array.from(kk.childNodes),
        ck = mk.childNodes;
      if (0 === hk.length && 0 === ck.length) return;
      let xk, Hk, Jk = 0,
        dk = hk.length - 1,
        Zk = 0,
        jk = ck.length - 1,
        Mk = hk[Jk],
        nk = hk[dk],
        ek = ck[Zk],
        Xk = ck[jk];
      for (; Jk <= dk && Zk <= jk;)
        if (void 0 === Mk) Mk = hk[++Jk];
        else if (void 0 === nk) nk = hk[--dk];
      else if (Rc(Mk, ek, Gk.mirror, Qk)) Mk = hk[++Jk], ek = ck[++Zk];
      else if (Rc(nk, Xk, Gk.mirror, Qk)) nk = hk[--dk], Xk = ck[--jk];
      else if (Rc(Mk, Xk, Gk.mirror, Qk)) {
        try {
          kk.insertBefore(Mk, nk.nextSibling)
        } catch (lk) {
          console.warn(lk)
        }
        Mk = hk[++Jk], Xk = ck[--jk]
      } else if (Rc(nk, ek, Gk.mirror, Qk)) {
        try {
          kk.insertBefore(nk, Mk)
        } catch (lk) {
          console.warn(lk)
        }
        nk = hk[--dk], ek = ck[++Zk]
      } else {
        if (!xk) {
          xk = {};
          for (let kk = Jk; kk <= dk; kk++) {
            const mk = hk[kk];
            mk && Gk.mirror.hasNode(mk) && (xk[Gk.mirror.getId(mk)] = kk)
          }
        }
        Hk = xk[Qk.getId(ek)];
        const mk = hk[Hk];
        if (void 0 !== Hk && mk && Rc(mk, ek, Gk.mirror, Qk)) {
          try {
            kk.insertBefore(mk, Mk)
          } catch (lk) {
            console.warn(lk)
          }
          hk[Hk] = void 0
        } else {
          const mk = Cc(ek, Gk.mirror, Qk);
          "#document" === kk.nodeName && Mk && (mk.nodeType === mk.DOCUMENT_TYPE_NODE && Mk.nodeType === Mk.DOCUMENT_TYPE_NODE || mk.nodeType === mk.ELEMENT_NODE && Mk.nodeType === Mk.ELEMENT_NODE) && (kk.removeChild(Mk), Gk.mirror.removeNodeFromMap(Mk), Mk = hk[++Jk]);
          try {
            kk.insertBefore(mk, Mk || null)
          } catch (lk) {
            console.warn(lk)
          }
        }
        ek = ck[++Zk]
      }
      if (Jk > dk) {
        const mk = ck[jk + 1];
        let hk = null;
        for (mk && (hk = Gk.mirror.hK(Qk.getId(mk))); Zk <= jk; ++Zk) {
          const mk = Cc(ck[Zk], Gk.mirror, Qk);
          try {
            kk.insertBefore(mk, hk)
          } catch (lk) {
            console.warn(lk)
          }
        }
      } else if (Zk > jk)
        for (; Jk <= dk; Jk++) {
          const mk = hk[Jk];
          if (mk && mk.parentNode === kk) try {
            kk.removeChild(mk), Gk.mirror.removeNodeFromMap(mk)
          } catch (lk) {
            console.warn(lk)
          }
        }
      let Uk = kk.firstChild,
        gk = mk.firstChild;
      for (; null !== Uk && null !== gk;) pc(Uk, gk, Gk, Qk), Uk = Uk.nextSibling, gk = gk.nextSibling
    }

    function Cc(kk, mk, Gk) {
      const Qk = Gk.getId(kk),
        hk = Gk.getMeta(kk);
      let ck = null;
      if (Qk > -1 && (ck = mk.hK(Qk)), null !== ck && oc(ck, kk)) return ck;
      switch (kk.RRNodeType) {
        case yh.Document:
          ck = new Document;
          break;
        case yh.DocumentType:
          ck = document.implementation.createDocumentType(kk.name, kk.publicId, kk.systemId);
          break;
        case yh.Element: {
          let mk = kk.tagName.toLowerCase();
          mk = gc[mk] || mk, ck = hk && "isSVG" in hk && (null == hk ? void 0 : hk.isSVG) ? document.createElementNS(Uc.svg, mk) : document.createElement(kk.tagName);
          break
        }
        case yh.Text:
          ck = document.createTextNode(kk.data);
          break;
        case yh.Comment:
          ck = document.createComment(kk.data);
          break;
        case yh.CDATA:
          ck = document.createCDATASection(kk.data)
      }
      hk && mk.add(ck, {
        ...hk
      });
      try {
        null == lc || lc.add(ck)
      } catch (xk) {}
      return ck
    }

    function oc(kk, mk) {
      return kk.nodeType === mk.nodeType && (kk.nodeType !== kk.ELEMENT_NODE || kk.tagName.toUpperCase() === mk.tagName)
    }

    function Rc(kk, mk, Gk, Qk) {
      const hk = Gk.getId(kk),
        ck = Qk.getId(mk);
      return -1 !== hk && hk === ck && oc(kk, mk)
    }
    class Pc extends Qc {
      constructor(kk) {
        super(), JQ(this, "UNSERIALIZED_STARTING_ID", -2), JQ(this, "_unserializedId", this.UNSERIALIZED_STARTING_ID), JQ(this, "mirror", new Oc), JQ(this, "scrollData", null), kk && (this.mirror = kk)
      }
      get unserializedId() {
        return this._unserializedId--
      }
      createDocument(kk, mk, Gk) {
        return new Pc
      }
      createDocumentType(kk, mk, Gk) {
        const Qk = new Lc(kk, mk, Gk);
        return Qk.ownerDocument = this, Qk
      }
      createElement(kk) {
        const mk = kk.toUpperCase();
        let Gk;
        switch (mk) {
          case "AUDIO":
          case "VIDEO":
            Gk = new Ic(mk);
            break;
          case "IFRAME":
            Gk = new uc(mk, this.mirror);
            break;
          case "CANVAS":
            Gk = new vc(mk);
            break;
          case "STYLE":
            Gk = new Sc(mk);
            break;
          case "DIALOG":
            Gk = new Tc(mk);
            break;
          default:
            Gk = new ic(mk)
        }
        return Gk.ownerDocument = this, Gk
      }
      createComment(kk) {
        const mk = new ac(kk);
        return mk.ownerDocument = this, mk
      }
      createCDATASection(kk) {
        const mk = new wc(kk);
        return mk.ownerDocument = this, mk
      }
      createTextNode(kk) {
        const mk = new Dc(kk);
        return mk.ownerDocument = this, mk
      }
      destroyTree() {
        this.firstChild = null, this.lastChild = null, this.mirror.reset()
      }
      open() {
        super.open(), this._unserializedId = this.UNSERIALIZED_STARTING_ID
      }
    }
    const Lc = hc;
    class ic extends cc {
      constructor() {
        super(...arguments), JQ(this, "inputData", null), JQ(this, "scrollData", null)
      }
    }
    class Ic extends xc {}
    class Tc extends Hc {}
    class vc extends ic {
      constructor() {
        super(...arguments), JQ(this, "rr_dataURL", null), JQ(this, "canvasMutations", [])
      }
      getContext() {
        return null
      }
    }
    class Sc extends ic {
      constructor() {
        super(...arguments), JQ(this, "rules", [])
      }
    }
    class uc extends ic {
      constructor(kk, mk) {
        super(kk), JQ(this, "contentDocument", new Pc), this.contentDocument.mirror = mk
      }
    }
    const Dc = Jc,
      ac = dc,
      wc = Zc;

    function Ec(kk, mk, Gk, Qk) {
      let hk;
      switch (kk.nodeType) {
        case Xc.DOCUMENT_NODE:
          Qk && "IFRAME" === Qk.nodeName ? hk = Qk.contentDocument : (hk = mk, hk.compatMode = kk.compatMode);
          break;
        case Xc.DOCUMENT_TYPE_NODE: {
          const Gk = kk;
          hk = mk.createDocumentType(Gk.name, Gk.publicId, Gk.systemId);
          break
        }
        case Xc.ELEMENT_NODE: {
          const Gk = kk,
            Qk = (ck = Gk) instanceof HTMLFormElement ? "FORM" : ck.tagName.toUpperCase();
          hk = mk.createElement(Qk);
          const xk = hk;
          for (const {
              name: kk,
              value: mk
            }
            of Array.from(Gk.attributes)) xk.attributes[kk] = mk;
          Gk.scrollLeft && (xk.scrollLeft = Gk.scrollLeft), Gk.scrollTop && (xk.scrollTop = Gk.scrollTop);
          break
        }
        case Xc.TEXT_NODE:
          hk = mk.createTextNode(kk.textContent || "");
          break;
        case Xc.CDATA_SECTION_NODE:
          hk = mk.createCDATASection(kk.data);
          break;
        case Xc.COMMENT_NODE:
          hk = mk.createComment(kk.textContent || "");
          break;
        case Xc.DOCUMENT_FRAGMENT_NODE:
          hk = Qk.attachShadow({
            mode: "open"
          });
          break;
        default:
          return null
      }
      var ck;
      let xk = Gk.getMeta(kk);
      return mk instanceof Pc && (xk || (xk = Kc(hk, mk.unserializedId), Gk.add(kk, xk)), mk.mirror.add(hk, {
        ...xk
      })), hk
    }

    function Yc(kk) {
      let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new jQ,
        Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Pc;
      return function kk(Qk, hk) {
        const ck = Ec(Qk, Gk, mk, hk);
        if (null !== ck)
          if ("IFRAME" !== (null == hk ? void 0 : hk.nodeName) && Qk.nodeType !== Xc.DOCUMENT_FRAGMENT_NODE && (null == hk || hk.appendChild(ck), ck.parentNode = hk, ck.parentElement = hk), "IFRAME" === Qk.nodeName) {
            const mk = Qk.contentDocument;
            mk && kk(mk, ck)
          } else Qk.nodeType !== Xc.DOCUMENT_NODE && Qk.nodeType !== Xc.ELEMENT_NODE && Qk.nodeType !== Xc.DOCUMENT_FRAGMENT_NODE || (Qk.nodeType === Xc.ELEMENT_NODE && Qk.shadowRoot && kk(Qk.shadowRoot, ck), Qk.childNodes.forEach((mk => kk(mk, ck))))
      }(kk, null), Gk
    }
    class Oc {
      constructor() {
        JQ(this, "idNodeMap", new Map), JQ(this, "nodeMetaMap", new WeakMap)
      }
      getId(kk) {
        var mk;
        if (!kk) return -1;
        return (null == (mk = this.getMeta(kk)) ? void 0 : mk.id) ?? -1
      }
      hK(kk) {
        return this.idNodeMap.get(kk) || null
      }
      getIds() {
        return Array.from(this.idNodeMap.keys())
      }
      getMeta(kk) {
        return this.nodeMetaMap.get(kk) || null
      }
      removeNodeFromMap(kk) {
        const mk = this.getId(kk);
        this.idNodeMap.delete(mk), kk.childNodes && kk.childNodes.forEach((kk => this.removeNodeFromMap(kk)))
      }
      has(kk) {
        return this.idNodeMap.has(kk)
      }
      hasNode(kk) {
        return this.nodeMetaMap.has(kk)
      }
      add(kk, mk) {
        const Gk = mk.id;
        this.idNodeMap.set(Gk, kk), this.nodeMetaMap.set(kk, mk)
      }
      replace(kk, mk) {
        const Gk = this.hK(kk);
        if (Gk) {
          const kk = this.nodeMetaMap.get(Gk);
          kk && this.nodeMetaMap.set(mk, kk)
        }
        this.idNodeMap.set(kk, mk)
      }
      reset() {
        this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
      }
    }

    function Kc(kk, mk) {
      switch (kk.RRNodeType) {
        case yh.Document:
          return {
            id: mk, type: kk.RRNodeType, childNodes: []
          };
        case yh.DocumentType: {
          const Gk = kk;
          return {
            id: mk,
            type: kk.RRNodeType,
            name: Gk.name,
            publicId: Gk.publicId,
            systemId: Gk.systemId
          }
        }
        case yh.Element:
          return {
            id: mk, type: kk.RRNodeType, tagName: kk.tagName.toLowerCase(), attributes: {}, childNodes: []
          };
        case yh.Text:
        case yh.Comment:
          return {
            id: mk, type: kk.RRNodeType, textContent: kk.textContent || ""
          };
        case yh.CDATA:
          return {
            id: mk, type: kk.RRNodeType, textContent: ""
          }
      }
    }
    const bc = {
        Node: ["childNodes", "parentNode", "parentElement", "textContent", "ownerDocument", "firstChild", "lastChild", "nextSibling", "previousSibling"],
        ShadowRoot: ["host", "styleSheets"],
        Element: ["shadowRoot", "querySelector", "querySelectorAll"],
        MutationObserver: []
      },
      tc = {
        Node: ["contains", "getRootNode"],
        ShadowRoot: ["getSelection"],
        Element: [],
        MutationObserver: ["constructor"]
      },
      Bc = {},
      Nc = {};

    function Wc(kk) {
      if (Bc[kk]) return Bc[kk];
      const mk = globalThis[kk],
        Gk = mk.prototype,
        Qk = kk in bc ? bc[kk] : void 0,
        hk = Boolean(Qk && Qk.every((kk => {
          var mk, Qk;
          return Boolean(null == (Qk = null == (mk = Object.getOwnPropertyDescriptor(Gk, kk)) ? void 0 : mk.get) ? void 0 : Qk.toString().includes("[native code]"))
        }))),
        ck = kk in tc ? tc[kk] : void 0,
        xk = Boolean(ck && ck.every((kk => {
          var mk;
          return "function" === typeof Gk[kk] && (null == (mk = Gk[kk]) ? void 0 : mk.toString().includes("[native code]"))
        })));
      if (hk && xk && !globalThis.Zone) return Bc[kk] = mk.prototype, mk.prototype;
      try {
        const Qk = document.createElement("iframe");
        Qk.style.display = "none", document.body.appendChild(Qk);
        const hk = Qk.contentWindow;
        if (!hk) return mk.prototype;
        const ck = hk[kk].prototype;
        if (!ck) return Qk.remove(), Gk;
        const xk = navigator.userAgent;
        return xk.includes("Safari") && !xk.includes("Chrome") ? (Qk.classList.add("rr-block"), Qk.setAttribute("__rrwebUntaintedMutationObserver", ""), Nc[kk] = () => Qk.remove()) : Qk.remove(), Bc[kk] = ck
      } catch {
        return Gk
      }
    }
    const Vc = {};

    function zc(kk, mk, Gk) {
      var Qk, hk;
      const ck = null == (Qk = Vc[kk]) ? void 0 : Qk[Gk];
      if (ck) return ck.call(mk);
      const xk = Wc(kk),
        Hk = null == (hk = Object.getOwnPropertyDescriptor(xk, Gk)) ? void 0 : hk.get;
      return Hk ? ((Vc[kk] || (Vc[kk] = {}))[Gk] = Hk, Hk.call(mk)) : mk[Gk]
    }
    const Ac = {};

    function yc(kk, mk, Gk) {
      const Qk = `${kk}.${String(Gk)}`;
      if (Ac[Qk]) return Ac[Qk].bind(mk);
      const hk = Wc(kk)[Gk];
      return "function" !== typeof hk ? mk[Gk] : (Ac[Qk] = hk, hk.bind(mk))
    }

    function Fc() {
      return [Wc("MutationObserver").constructor, Nc.MutationObserver ?? (() => {})]
    }
    let fc = Date.now;

    function rc(kk, mk, Gk) {
      try {
        if (!(mk in kk)) return () => {};
        const Qk = kk[mk],
          hk = Gk(Qk);
        return "function" === typeof hk && (hk.prototype = hk.prototype || {}, Object.defineProperties(hk, {
          __rrweb_original__: {
            enumerable: !1,
            value: Qk
          }
        })), kk[mk] = hk, () => {
          kk[mk] = Qk
        }
      } catch {
        return () => {}
      }
    }
    /[1-9][0-9]{12}/.test(Date.now().toString()) || (fc = () => (new Date).getTime());
    const sc = {
      ownerDocument: function(kk) {
        return zc("Node", kk, "ownerDocument")
      },
      childNodes: function(kk) {
        return zc("Node", kk, "childNodes")
      },
      parentNode: function(kk) {
        return zc("Node", kk, "parentNode")
      },
      parentElement: function(kk) {
        return zc("Node", kk, "parentElement")
      },
      textContent: function(kk) {
        return zc("Node", kk, "textContent")
      },
      firstChild: function(kk) {
        return zc("Node", kk, "firstChild")
      },
      lastChild: function(kk) {
        return zc("Node", kk, "lastChild")
      },
      nextSibling: function(kk) {
        return zc("Node", kk, "nextSibling")
      },
      previousSibling: function(kk) {
        return zc("Node", kk, "previousSibling")
      },
      contains: function(kk, mk) {
        return yc("Node", kk, "contains")(mk)
      },
      getRootNode: function(kk) {
        return yc("Node", kk, "getRootNode")()
      },
      host: function(kk) {
        return kk && "host" in kk ? zc("ShadowRoot", kk, "host") : null
      },
      styleSheets: function(kk) {
        return kk.styleSheets
      },
      shadowRoot: function(kk) {
        return kk && "shadowRoot" in kk ? zc("Element", kk, "shadowRoot") : null
      },
      querySelector: function(kk, mk) {
        return zc("Element", kk, "querySelector")(mk)
      },
      querySelectorAll: function(kk, mk) {
        return zc("Element", kk, "querySelectorAll")(mk)
      },
      nowTimestamp: fc,
      mutationObserverCtor: Fc,
      patch: rc
    };

    function kx(kk, mk) {
      let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : document;
      const Qk = {
        capture: !0,
        passive: !0
      };
      return Gk.addEventListener(kk, mk, Qk), () => Gk.removeEventListener(kk, mk, Qk)
    }
    const mx = "Please stop import mirror directly. Instead of that,\r\nnow you can use replayer.getMirror() to access the mirror instance of a replayer,\r\nor you can use record.mirror to access the mirror instance during recording.";
    let Gx = {
      map: {},
      getId: () => (console.error(mx), -1),
      hK: () => (console.error(mx), null),
      removeNodeFromMap() {
        console.error(mx)
      },
      has: () => (console.error(mx), !1),
      reset() {
        console.error(mx)
      }
    };

    function Qx(kk, mk) {
      let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        Qk = null,
        hk = 0;
      return function() {
        for (var ck = arguments.length, xk = new Array(ck), Hk = 0; Hk < ck; Hk++) xk[Hk] = arguments[Hk];
        const Jk = Date.now();
        hk || !1 !== Gk.leading || (hk = Jk);
        const dk = mk - (Jk - hk),
          Zk = this;
        dk <= 0 || dk > mk ? (Qk && (clearTimeout(Qk), Qk = null), hk = Jk, kk.apply(Zk, xk)) : Qk || !1 === Gk.trailing || (Qk = setTimeout((() => {
          hk = !1 === Gk.leading ? 0 : Date.now(), Qk = null, kk.apply(Zk, xk)
        }), dk))
      }
    }

    function hx(kk, mk, Gk, Qk) {
      let hk = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : window;
      const ck = hk.Object.getOwnPropertyDescriptor(kk, mk);
      return hk.Object.defineProperty(kk, mk, Qk ? Gk : {
        set(kk) {
          setTimeout((() => {
            Gk.set.call(this, kk)
          }), 0), ck && ck.set && ck.set.call(this, kk)
        }
      }), () => hx(kk, mk, ck || {}, !0)
    }

    function cx(kk) {
      var mk, Gk, Qk, hk;
      const ck = kk.document;
      return {
        left: ck.scrollingElement ? ck.scrollingElement.scrollLeft : void 0 !== kk.pageXOffset ? kk.pageXOffset : ck.documentElement.scrollLeft || (null == ck ? void 0 : ck.body) && (null == (mk = sc.parentElement(ck.body)) ? void 0 : mk.scrollLeft) || (null == (Gk = null == ck ? void 0 : ck.body) ? void 0 : Gk.scrollLeft) || 0,
        top: ck.scrollingElement ? ck.scrollingElement.scrollTop : void 0 !== kk.pageYOffset ? kk.pageYOffset : (null == ck ? void 0 : ck.documentElement.scrollTop) || (null == ck ? void 0 : ck.body) && (null == (Qk = sc.parentElement(ck.body)) ? void 0 : Qk.scrollTop) || (null == (hk = null == ck ? void 0 : ck.body) ? void 0 : hk.scrollTop) || 0
      }
    }

    function xx() {
      return window.innerHeight || document.documentElement && document.documentElement.clientHeight || document.body && document.body.clientHeight
    }

    function Hx() {
      return window.innerWidth || document.documentElement && document.documentElement.clientWidth || document.body && document.body.clientWidth
    }

    function Jx(kk) {
      if (!kk) return null;
      return kk.nodeType === kk.ELEMENT_NODE ? kk : sc.parentElement(kk)
    }

    function dx(kk, mk, Gk, Qk) {
      if (!kk) return !1;
      const hk = Jx(kk);
      if (!hk) return !1;
      try {
        if ("string" === typeof mk) {
          if (hk.classList.contains(mk)) return !0;
          if (Qk && null !== hk.closest("." + mk)) return !0
        } else if (hm(hk, mk, Qk)) return !0
      } catch (ck) {}
      if (Gk) {
        if (hk.matches(Gk)) return !0;
        if (Qk && null !== hk.closest(Gk)) return !0
      }
      return !1
    }

    function Zx(kk, mk) {
      return -1 !== mk.getId(kk)
    }

    function jx(kk, mk, Gk) {
      return !("TITLE" !== kk.tagName || !Gk.headTitleMutations) || -2 === mk.getId(kk)
    }

    function Mx(kk, mk) {
      if (Ck(kk)) return !1;
      const Gk = mk.getId(kk);
      if (!mk.has(Gk)) return !0;
      const Qk = sc.parentNode(kk);
      return (!Qk || Qk.nodeType !== kk.DOCUMENT_NODE) && (!Qk || Mx(Qk, mk))
    }

    function nx(kk) {
      return Boolean(kk.changedTouches)
    }

    function ex() {
      let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
      "NodeList" in kk && !kk.NodeList.prototype.forEach && (kk.NodeList.prototype.forEach = Array.prototype.forEach), "DOMTokenList" in kk && !kk.DOMTokenList.prototype.forEach && (kk.DOMTokenList.prototype.forEach = Array.prototype.forEach)
    }

    function Xx(kk) {
      const mk = {},
        Gk = (kk, Gk) => {
          const Qk = {
            value: kk,
            parent: Gk,
            children: []
          };
          return mk[kk.node.id] = Qk, Qk
        },
        Qk = [];
      for (const hk of kk) {
        const {
          nextId: kk,
          parentId: ck
        } = hk;
        if (kk && kk in mk) {
          const ck = mk[kk];
          if (ck.parent) {
            const kk = ck.parent.children.indexOf(ck);
            ck.parent.children.splice(kk, 0, Gk(hk, ck.parent))
          } else {
            const kk = Qk.indexOf(ck);
            Qk.splice(kk, 0, Gk(hk, null))
          }
        } else if (ck in mk) {
          const kk = mk[ck];
          kk.children.push(Gk(hk, kk))
        } else Qk.push(Gk(hk, null))
      }
      return Qk
    }

    function Ux(kk, mk) {
      mk(kk.value);
      for (let Gk = kk.children.length - 1; Gk >= 0; Gk--) Ux(kk.children[Gk], mk)
    }

    function gx(kk, mk) {
      return Boolean("IFRAME" === kk.nodeName && mk.getMeta(kk))
    }

    function lx(kk, mk) {
      return Boolean("LINK" === kk.nodeName && kk.nodeType === kk.ELEMENT_NODE && kk.getAttribute && "stylesheet" === kk.getAttribute("rel") && mk.getMeta(kk))
    }

    function px(kk, mk) {
      var Gk, Qk;
      const hk = null == (Qk = null == (Gk = kk.ownerDocument) ? void 0 : Gk.defaultView) ? void 0 : Qk.frameElement;
      if (!hk || hk === mk) return {
        x: 0,
        y: 0,
        relativeScale: 1,
        absoluteScale: 1
      };
      const ck = hk.getBoundingClientRect(),
        xk = px(hk, mk),
        Hk = ck.height / hk.clientHeight;
      return {
        x: ck.x * xk.relativeScale + xk.x,
        y: ck.y * xk.relativeScale + xk.y,
        relativeScale: Hk,
        absoluteScale: xk.absoluteScale * Hk
      }
    }

    function qx(kk) {
      return !!kk && (kk instanceof Gc && "shadowRoot" in kk ? Boolean(kk.shadowRoot) : Boolean(sc.shadowRoot(kk)))
    }

    function Cx(kk, mk) {
      const Gk = null == kk ? void 0 : kk[mk[0]];
      return Gk ? 1 === mk.length ? Gk : Cx(Gk.cssRules, mk.slice(1)) : null
    }

    function ox(kk) {
      const mk = [...kk],
        Gk = mk.pop();
      return {
        positions: mk,
        index: Gk
      }
    }

    function Rx(kk) {
      const mk = new Set,
        Gk = [];
      for (let Qk = kk.length; Qk--;) {
        const hk = kk[Qk];
        mk.has(hk.id) || (Gk.push(hk), mk.add(hk.id))
      }
      return Gk
    }
    "undefined" !== typeof window && window.Proxy && window.Reflect && (Gx = new Proxy(Gx, {
      get: (kk, mk, Gk) => ("map" === mk && console.error(mx), Reflect.get(kk, mk, Gk))
    }));
    class Px {
      constructor() {
        ck(this, "id", 1), ck(this, "styleIDMap", new WeakMap), ck(this, "idStyleMap", new Map)
      }
      getId(kk) {
        return this.styleIDMap.get(kk) ?? -1
      }
      has(kk) {
        return this.styleIDMap.has(kk)
      }
      add(kk, mk) {
        if (this.has(kk)) return this.getId(kk);
        let Gk;
        return Gk = void 0 === mk ? this.id++ : mk, this.styleIDMap.set(kk, Gk), this.idStyleMap.set(Gk, kk), Gk
      }
      getStyle(kk) {
        return this.idStyleMap.get(kk) || null
      }
      reset() {
        this.styleIDMap = new WeakMap, this.idStyleMap = new Map, this.id = 1
      }
      generateId() {
        return this.id++
      }
    }

    function Lx(kk) {
      var mk;
      let Gk = null;
      return "getRootNode" in kk && (null == (mk = sc.getRootNode(kk)) ? void 0 : mk.nodeType) === Node.DOCUMENT_FRAGMENT_NODE && sc.host(sc.getRootNode(kk)) && (Gk = sc.host(sc.getRootNode(kk))), Gk
    }

    function ix(kk) {
      let mk, Gk = kk;
      for (; mk = Lx(Gk);) Gk = mk;
      return Gk
    }

    function Ix(kk) {
      const mk = sc.ownerDocument(kk);
      if (!mk) return !1;
      const Gk = ix(kk);
      return sc.contains(mk, Gk)
    }

    function Tx(kk) {
      const mk = sc.ownerDocument(kk);
      return !!mk && (sc.contains(mk, kk) || Ix(kk))
    }
    Symbol.toStringTag;
    var vx = (kk => (kk[kk.DomContentLoaded = 0] = "DomContentLoaded", kk[kk.Load = 1] = "Load", kk[kk.FullSnapshot = 2] = "FullSnapshot", kk[kk.IncrementalSnapshot = 3] = "IncrementalSnapshot", kk[kk.Meta = 4] = "Meta", kk[kk.Custom = 5] = "Custom", kk[kk.Plugin = 6] = "Plugin", kk[kk.Asset = 7] = "Asset", kk))(vx || {}),
      Sx = (kk => (kk[kk.Mutation = 0] = "Mutation", kk[kk.MouseMove = 1] = "MouseMove", kk[kk.MouseInteraction = 2] = "MouseInteraction", kk[kk.Scroll = 3] = "Scroll", kk[kk.ViewportResize = 4] = "ViewportResize", kk[kk.Input = 5] = "Input", kk[kk.TouchMove = 6] = "TouchMove", kk[kk.MediaInteraction = 7] = "MediaInteraction", kk[kk.StyleSheetRule = 8] = "StyleSheetRule", kk[kk.CanvasMutation = 9] = "CanvasMutation", kk[kk.Font = 10] = "Font", kk[kk.Log = 11] = "Log", kk[kk.Drag = 12] = "Drag", kk[kk.StyleDeclaration = 13] = "StyleDeclaration", kk[kk.Selection = 14] = "Selection", kk[kk.AdoptedStyleSheet = 15] = "AdoptedStyleSheet", kk[kk.CustomElement = 16] = "CustomElement", kk))(Sx || {}),
      ux = (kk => (kk[kk.MouseUp = 0] = "MouseUp", kk[kk.MouseDown = 1] = "MouseDown", kk[kk.Click = 2] = "Click", kk[kk.ContextMenu = 3] = "ContextMenu", kk[kk.DblClick = 4] = "DblClick", kk[kk.Focus = 5] = "Focus", kk[kk.Blur = 6] = "Blur", kk[kk.TouchStart = 7] = "TouchStart", kk[kk.TouchMove_Departed = 8] = "TouchMove_Departed", kk[kk.TouchEnd = 9] = "TouchEnd", kk[kk.TouchCancel = 10] = "TouchCancel", kk))(ux || {}),
      Dx = (kk => (kk[kk.Mouse = 0] = "Mouse", kk[kk.Pen = 1] = "Pen", kk[kk.Touch = 2] = "Touch", kk))(Dx || {}),
      ax = (kk => (kk[kk["2D"] = 0] = "2D", kk[kk.WebGL = 1] = "WebGL", kk[kk.WebGL2 = 2] = "WebGL2", kk))(ax || {}),
      wx = (kk => (kk[kk.Play = 0] = "Play", kk[kk.Pause = 1] = "Pause", kk[kk.Seeked = 2] = "Seeked", kk[kk.VolumeChange = 3] = "VolumeChange", kk[kk.RateChange = 4] = "RateChange", kk))(wx || {}),
      Ex = (kk => (kk.Start = "start", kk.Pause = "pause", kk.Resume = "resume", kk.Resize = "resize", kk.Finish = "finish", kk.FullsnapshotRebuilded = "fullsnapshot-rebuilded", kk.LoadStylesheetStart = "load-stylesheet-start", kk.LoadStylesheetEnd = "load-stylesheet-end", kk.SkipStart = "skip-start", kk.SkipEnd = "skip-end", kk.MouseInteraction = "mouse-interaction", kk.EventCast = "event-cast", kk.CustomEvent = "custom-event", kk.Flush = "flush", kk.StateChange = "state-change", kk.PlayBack = "play-back", kk.Destroy = "destroy", kk))(Ex || {}),
      Yx = (kk => (kk[kk.Document = 0] = "Document", kk[kk.DocumentType = 1] = "DocumentType", kk[kk.Element = 2] = "Element", kk[kk.Text = 3] = "Text", kk[kk.CDATA = 4] = "CDATA", kk[kk.Comment = 5] = "Comment", kk))(Yx || {});
    const Ox = (kk, mk) => `${kk}@${mk}`;
    class Kx {
      constructor() {
        ck(this, "frozen", !1), ck(this, "locked", !1), ck(this, "texts", []), ck(this, "attributes", []), ck(this, "attributeMap", new WeakMap), ck(this, "removes", []), ck(this, "mapRemoves", []), ck(this, "movedMap", {}), ck(this, "addedSet", new Set), ck(this, "movedSet", new Set), ck(this, "droppedSet", new Set), ck(this, "removesSubTreeCache", new Set), ck(this, "mutationCb"), ck(this, "blockClass"), ck(this, "blockSelector"), ck(this, "maskTextClass"), ck(this, "maskTextSelector"), ck(this, "inlineStylesheet"), ck(this, "maskInputOptions"), ck(this, "maskTextFn"), ck(this, "maskInputFn"), ck(this, "keepIframeSrcFn"), ck(this, "recordCanvas"), ck(this, "inlineImages"), ck(this, "slimDOMOptions"), ck(this, "dataURLOptions"), ck(this, "doc"), ck(this, "mirror"), ck(this, "iframeManager"), ck(this, "stylesheetManager"), ck(this, "shadowDomManager"), ck(this, "canvasManager"), ck(this, "processedNodeManager"), ck(this, "unattachedDoc"), ck(this, "processMutations", (kk => {
          kk.forEach(this.processMutation), this.emit()
        })), ck(this, "emit", (() => {
          if (this.frozen || this.locked) return;
          const kk = [],
            mk = new Set;
          for (; this.mapRemoves.length;) this.mirror.removeNodeFromMap(this.mapRemoves.shift());
          for (const jk of this.movedSet) {
            const kk = sc.parentNode(jk);
            this.removesSubTreeCache.has(kk) && !this.movedSet.has(kk) || this.addedSet.add(jk)
          }
          let Gk = null,
            Qk = null,
            hk = -1,
            ck = null,
            xk = !1;
          const Hk = new Set,
            Jk = this.addedSet.values();
          let dk = Jk.next();
          for (; this.addedSet.size;) {
            if (null !== Gk && this.addedSet.has(sc.previousSibling(Gk))) ck = Gk, Gk = sc.previousSibling(Gk);
            else {
              for (this.addedSet.has(dk.value) || (dk = Jk.next()), Gk = dk.value; Qk = sc.parentNode(Gk), this.addedSet.has(Qk);) Gk = Qk;
              if (Hk.has(Qk)) Qk = null;
              else if (Qk) {
                if (Tx(Qk) ? (xk = tx(this.droppedSet, Qk) || this.removesSubTreeCache.has(Qk), xk && tx(this.movedSet, Gk) && (xk = !1)) : xk = !0, this.addedSet.has(sc.lastChild(Qk))) Gk = sc.lastChild(Qk), ck = null;
                else
                  for (; ck = sc.nextSibling(Gk), this.addedSet.has(ck);) Gk = ck;
                if (hk = Ck(Qk) ? this.mirror.getId(Lx(Gk)) : this.mirror.getId(Qk), -1 === hk && Qk.nodeType === Node.DOCUMENT_FRAGMENT_NODE) {
                  const kk = sc.host(Qk);
                  hk = this.mirror.getId(kk)
                }
              }
            }
            if (this.addedSet.delete(Gk), !Qk || -1 === hk) {
              Hk.add(Gk);
              continue
            }
            if (xk) {
              this.droppedSet.add(Gk);
              continue
            }
            let Zk = !1;
            if (Gk.nodeType === Node.TEXT_NODE) {
              const kk = Qk.tagName;
              if ("TEXTAREA" === kk) continue;
              "STYLE" === kk && mk.has(hk) && (Zk = !0)
            }
            let jk = ck ? this.mirror.getId(ck) : null;
            for (; - 2 === jk;) ck = ck && sc.nextSibling(ck), jk = ck && this.mirror.getId(ck);
            if (-1 === jk) {
              console.warn("Couldn't record new node. Couldn't find mirror id for nextSibling:", ck), Gk = null;
              continue
            }
            const Mk = dm(Gk, {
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
              onSerialize: kk => {
                gx(kk, this.mirror) && this.iframeManager.addIframe(kk), lx(kk, this.mirror) && this.stylesheetManager.trackLinkElement(kk), qx(Gk) && this.shadowDomManager.addShadowRoot(sc.shadowRoot(Gk), this.doc)
              },
              onIframeLoad: (kk, mk) => {
                this.iframeManager.attachIframe(kk, mk), this.shadowDomManager.observeAttachShadow(kk)
              },
              onStylesheetLoad: (kk, mk) => {
                this.stylesheetManager.attachLinkElement(kk, mk)
              },
              cssCaptured: Zk
            });
            Mk && (kk.push({
              parentId: hk,
              nextId: jk,
              node: Mk
            }), mk.add(Mk.id))
          }
          const Zk = {
            texts: this.texts.map((kk => {
              const mk = kk.node,
                Gk = sc.parentNode(mk);
              return Gk && "TEXTAREA" === Gk.tagName && this.genTextAreaValueMutation(Gk), {
                id: this.mirror.getId(mk),
                value: kk.value
              }
            })).filter((kk => !mk.has(kk.id))).filter((kk => this.mirror.has(kk.id))),
            attributes: this.attributes.map((kk => {
              const {
                attributes: mk
              } = kk;
              if ("string" === typeof mk.style) {
                const Gk = JSON.stringify(kk.styleDiff),
                  Qk = JSON.stringify(kk._unchangedStyles);
                Gk.length < mk.style.length && (Gk + Qk).split("var(").length === mk.style.split("var(").length && (mk.style = kk.styleDiff)
              }
              return {
                id: this.mirror.getId(kk.node),
                attributes: mk
              }
            })).filter((kk => !mk.has(kk.id))).filter((kk => this.mirror.has(kk.id))),
            removes: this.removes,
            adds: kk
          };
          (Zk.texts.length || Zk.attributes.length || Zk.removes.length || Zk.adds.length) && (this.texts = [], this.attributes = [], this.attributeMap = new WeakMap, this.removes = [], this.addedSet = new Set, this.movedSet = new Set, this.droppedSet = new Set, this.removesSubTreeCache = new Set, this.movedMap = {}, this.mutationCb(Zk))
        })), ck(this, "genTextAreaValueMutation", (kk => {
          let mk = this.attributeMap.get(kk);
          mk || (mk = {
            node: kk,
            attributes: {},
            styleDiff: {},
            _unchangedStyles: {}
          }, this.attributes.push(mk), this.attributeMap.set(kk, mk));
          const Gk = Array.from(sc.childNodes(kk), (kk => sc.textContent(kk) || "")).join("");
          mk.attributes.value = Tk({
            element: kk,
            maskInputOptions: this.maskInputOptions,
            tagName: kk.tagName,
            type: uk(kk),
            value: Gk,
            maskInputFn: this.maskInputFn
          })
        })), ck(this, "processMutation", (kk => {
          if (!jx(kk.target, this.mirror, this.slimDOMOptions)) switch (kk.type) {
            case "characterData": {
              const mk = sc.textContent(kk.target);
              dx(kk.target, this.blockClass, this.blockSelector, !1) || mk === kk.oldValue || this.texts.push({
                value: cm(kk.target, this.maskTextClass, this.maskTextSelector, !0) && mk ? this.maskTextFn ? this.maskTextFn(mk, Jx(kk.target)) : mk.replace(/[\S]/g, "*") : mk,
                node: kk.target
              });
              break
            }
            case "attributes": {
              const Gk = kk.target,
                Qk = vk(Gk.tagName);
              let hk = kk.attributeName,
                ck = kk.target.getAttribute(hk);
              if ("value" === hk) {
                const kk = uk(Gk);
                ck = Tk({
                  element: Gk,
                  maskInputOptions: this.maskInputOptions,
                  tagName: Gk.tagName,
                  type: kk,
                  value: ck,
                  maskInputFn: this.maskInputFn
                })
              }
              if (dx(kk.target, this.blockClass, this.blockSelector, !1) || ck === kk.oldValue) return;
              let xk = this.attributeMap.get(kk.target);
              if ("iframe" === Qk && "src" === hk && !this.keepIframeSrcFn(ck)) {
                if (Gk.contentDocument) return;
                hk = "rr_src"
              }
              if (xk || (xk = {
                  node: kk.target,
                  attributes: {},
                  styleDiff: {},
                  _unchangedStyles: {}
                }, this.attributes.push(xk), this.attributeMap.set(kk.target, xk)), "type" === hk && "input" === Qk && "password" === (kk.oldValue || "").toLowerCase() && Gk.setAttribute("data-rr-is-password", "true"), !Qm(Qk, hk))
                if (xk.attributes[hk] = Gm(this.doc, Qk, vk(hk), ck), "style" === hk) {
                  if (!this.unattachedDoc) try {
                    this.unattachedDoc = document.implementation.createHTMLDocument()
                  } catch (mk) {
                    this.unattachedDoc = this.doc
                  }
                  const Qk = this.unattachedDoc.createElement("span");
                  kk.oldValue && Qk.setAttribute("style", kk.oldValue);
                  for (const kk of Array.from(Gk.style)) {
                    const mk = Gk.style.getPropertyValue(kk),
                      hk = Gk.style.getPropertyPriority(kk);
                    mk !== Qk.style.getPropertyValue(kk) || hk !== Qk.style.getPropertyPriority(kk) ? xk.styleDiff[kk] = "" === hk ? mk : [mk, hk] : xk._unchangedStyles[kk] = [mk, hk]
                  }
                  for (const kk of Array.from(Qk.style)) "" === Gk.style.getPropertyValue(kk) && (xk.styleDiff[kk] = !1)
                } else "open" === hk && "DIALOG" === Gk.tagName && (Gk.matches("dialog:modal") ? xk.attributes.rr_open_mode = "modal" : xk.attributes.rr_open_mode = "non-modal");
              break
            }
            case "childList":
              if (dx(kk.target, this.blockClass, this.blockSelector, !0)) return;
              if ("TEXTAREA" === kk.target.tagName) return void this.genTextAreaValueMutation(kk.target);
              kk.addedNodes.forEach((mk => this.genAdds(mk, kk.target))), kk.removedNodes.forEach((mk => {
                const Gk = this.mirror.getId(mk),
                  Qk = Ck(kk.target) ? this.mirror.getId(sc.host(kk.target)) : this.mirror.getId(kk.target);
                dx(kk.target, this.blockClass, this.blockSelector, !1) || jx(mk, this.mirror, this.slimDOMOptions) || !Zx(mk, this.mirror) || (this.addedSet.has(mk) ? (bx(this.addedSet, mk), this.droppedSet.add(mk)) : this.addedSet.has(kk.target) && -1 === Gk || Mx(kk.target, this.mirror) || (this.movedSet.has(mk) && this.movedMap[Ox(Gk, Qk)] ? bx(this.movedSet, mk) : (this.removes.push({
                  parentId: Qk,
                  id: Gk,
                  isShadow: !(!Ck(kk.target) || !Rk(kk.target)) || void 0
                }), function(kk, mk) {
                  const Gk = [kk];
                  for (; Gk.length;) {
                    const kk = Gk.pop();
                    mk.has(kk) || (mk.add(kk), sc.childNodes(kk).forEach((kk => Gk.push(kk))))
                  }
                }(mk, this.removesSubTreeCache))), this.mapRemoves.push(mk))
              }))
          }
        })), ck(this, "genAdds", ((kk, mk) => {
          if (!this.processedNodeManager.inOtherBuffer(kk, this) && !this.addedSet.has(kk) && !this.movedSet.has(kk)) {
            if (this.mirror.hasNode(kk)) {
              if (jx(kk, this.mirror, this.slimDOMOptions)) return;
              this.movedSet.add(kk);
              let Gk = null;
              mk && this.mirror.hasNode(mk) && (Gk = this.mirror.getId(mk)), Gk && -1 !== Gk && (this.movedMap[Ox(this.mirror.getId(kk), Gk)] = !0)
            } else this.addedSet.add(kk), this.droppedSet.delete(kk);
            dx(kk, this.blockClass, this.blockSelector, !1) || (sc.childNodes(kk).forEach((kk => this.genAdds(kk))), qx(kk) && sc.childNodes(sc.shadowRoot(kk)).forEach((mk => {
              this.processedNodeManager.add(mk, this), this.genAdds(mk, kk)
            })))
          }
        }))
      }
      init(kk) {
        ["mutationCb", "blockClass", "blockSelector", "maskTextClass", "maskTextSelector", "inlineStylesheet", "maskInputOptions", "maskTextFn", "maskInputFn", "keepIframeSrcFn", "recordCanvas", "inlineImages", "slimDOMOptions", "dataURLOptions", "doc", "mirror", "iframeManager", "stylesheetManager", "shadowDomManager", "canvasManager", "processedNodeManager"].forEach((mk => {
          this[mk] = kk[mk]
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

    function bx(kk, mk) {
      kk.delete(mk), sc.childNodes(mk).forEach((mk => bx(kk, mk)))
    }

    function tx(kk, mk) {
      return 0 !== kk.size && Bx(kk, mk)
    }

    function Bx(kk, mk) {
      if (kk.has(mk)) return !0;
      const Gk = sc.parentNode(mk);
      return !!Gk && Bx(kk, Gk)
    }
    let Nx;
    const Wx = kk => {
        if (!Nx) return kk;
        return function() {
          try {
            return kk(...arguments)
          } catch (mk) {
            if (Nx && !0 === Nx(mk)) return;
            throw mk
          }
        }
      },
      Vx = [];

    function zx(kk) {
      try {
        if ("composedPath" in kk) {
          const mk = kk.composedPath();
          if (mk.length) return mk[0]
        } else if ("path" in kk && kk.path.length) return kk.path[0]
      } catch {}
      return kk && kk.target
    }

    function Ax(kk, mk) {
      const Gk = new Kx;
      Vx.push(Gk), Gk.init(kk);
      const [Qk, hk] = Fc(), ck = new Qk(Wx(Gk.processMutations.bind(Gk)));
      return ck.observe(mk, {
        attributes: !0,
        attributeOldValue: !0,
        characterData: !0,
        characterDataOldValue: !0,
        childList: !0,
        subtree: !0
      }), [ck, hk]
    }

    function yx(kk) {
      let {
        mouseInteractionCb: mk,
        doc: Gk,
        mirror: Qk,
        blockClass: hk,
        blockSelector: ck,
        sampling: xk
      } = kk;
      if (!1 === xk.mouseInteraction) return () => {};
      const Hk = !0 === xk.mouseInteraction || void 0 === xk.mouseInteraction ? {} : xk.mouseInteraction,
        Jk = [];
      let dk = null;
      return Object.keys(ux).filter((kk => Number.isNaN(Number(kk)) && !kk.endsWith("_Departed") && !1 !== Hk[kk])).forEach((kk => {
        let xk = vk(kk);
        const Hk = (kk => Gk => {
          const xk = zx(Gk);
          if (dx(xk, hk, ck, !0)) return;
          let Hk = null,
            Jk = kk;
          if ("pointerType" in Gk) {
            switch (Gk.pointerType) {
              case "mouse":
                Hk = Dx.Mouse;
                break;
              case "touch":
                Hk = Dx.Touch;
                break;
              case "pen":
                Hk = Dx.Pen
            }
            Hk === Dx.Touch ? ux[kk] === ux.MouseDown ? Jk = "TouchStart" : ux[kk] === ux.MouseUp && (Jk = "TouchEnd") : Dx.Pen
          } else nx(Gk) && (Hk = Dx.Touch);
          null !== Hk ? (dk = Hk, (Jk.startsWith("Touch") && Hk === Dx.Touch || Jk.startsWith("Mouse") && Hk === Dx.Mouse) && (Hk = null)) : ux[kk] === ux.Click && (Hk = dk, dk = null);
          const Zk = nx(Gk) ? Gk.changedTouches[0] : Gk;
          if (!Zk) return;
          const jk = Qk.getId(xk),
            {
              clientX: Mk,
              clientY: nk
            } = Zk;
          Wx(mk)({
            type: ux[Jk],
            id: jk,
            x: Mk,
            y: nk,
            ...null !== Hk && {
              pointerType: Hk
            }
          })
        })(kk);
        if (window.PointerEvent) switch (ux[kk]) {
          case ux.MouseDown:
          case ux.MouseUp:
            xk = xk.replace("mouse", "pointer");
            break;
          case ux.TouchStart:
          case ux.TouchEnd:
            return
        }
        Jk.push(kx(xk, Hk, Gk))
      })), Wx((() => {
        Jk.forEach((kk => kk()))
      }))
    }

    function Fx(kk) {
      let {
        scrollCb: mk,
        doc: Gk,
        mirror: Qk,
        blockClass: hk,
        blockSelector: ck,
        sampling: xk
      } = kk;
      const Hk = Wx(Qx(Wx((kk => {
        const xk = zx(kk);
        if (!xk || dx(xk, hk, ck, !0)) return;
        const Hk = Qk.getId(xk);
        if (xk === Gk && Gk.defaultView) {
          const kk = cx(Gk.defaultView);
          mk({
            id: Hk,
            x: kk.left,
            y: kk.top
          })
        } else mk({
          id: Hk,
          x: xk.scrollLeft,
          y: xk.scrollTop
        })
      })), xk.scroll || 100));
      return kx("scroll", Hk, Gk)
    }
    const fx = ["INPUT", "TEXTAREA", "SELECT"],
      rx = new WeakMap;

    function sx(kk) {
      return function kk(mk, Gk) {
        if (QH("CSSGroupingRule") && mk.parentRule instanceof CSSGroupingRule || QH("CSSMediaRule") && mk.parentRule instanceof CSSMediaRule || QH("CSSSupportsRule") && mk.parentRule instanceof CSSSupportsRule || QH("CSSConditionRule") && mk.parentRule instanceof CSSConditionRule) {
          const Qk = Array.from(mk.parentRule.cssRules).indexOf(mk);
          return Gk.unshift(Qk), kk(mk.parentRule, Gk)
        }
        if (mk.parentStyleSheet) {
          const kk = Array.from(mk.parentStyleSheet.cssRules).indexOf(mk);
          Gk.unshift(kk)
        }
        return Gk
      }(kk, [])
    }

    function kH(kk, mk, Gk) {
      let Qk, hk;
      return kk ? (kk.ownerNode ? Qk = mk.getId(kk.ownerNode) : hk = Gk.getId(kk), {
        styleId: hk,
        id: Qk
      }) : {}
    }

    function mH(kk, mk) {
      let {
        mirror: Gk,
        stylesheetManager: Qk
      } = kk;
      var hk, ck, xk;
      let Hk = null;
      Hk = "#document" === mk.nodeName ? Gk.getId(mk) : Gk.getId(sc.host(mk));
      const Jk = "#document" === mk.nodeName ? null == (hk = mk.defaultView) ? void 0 : hk.Document : null == (xk = null == (ck = mk.ownerDocument) ? void 0 : ck.defaultView) ? void 0 : xk.ShadowRoot,
        dk = (null == Jk ? void 0 : Jk.prototype) ? Object.getOwnPropertyDescriptor(null == Jk ? void 0 : Jk.prototype, "adoptedStyleSheets") : void 0;
      return null !== Hk && -1 !== Hk && Jk && dk ? (Object.defineProperty(mk, "adoptedStyleSheets", {
        configurable: dk.configurable,
        enumerable: dk.enumerable,
        get() {
          var kk;
          return null == (kk = dk.get) ? void 0 : kk.call(this)
        },
        set(kk) {
          var mk;
          const Gk = null == (mk = dk.set) ? void 0 : mk.call(this, kk);
          if (null !== Hk && -1 !== Hk) try {
            Qk.adoptStyleSheets(kk, Hk)
          } catch (hk) {}
          return Gk
        }
      }), Wx((() => {
        Object.defineProperty(mk, "adoptedStyleSheets", {
          configurable: dk.configurable,
          enumerable: dk.enumerable,
          get: dk.get,
          set: dk.set
        })
      }))) : () => {}
    }

    function GH(kk) {
      let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const Gk = kk.doc.defaultView;
      if (!Gk) return () => {};
      let Qk;
      ! function(kk, mk) {
        const {
          mutationCb: Gk,
          mousemoveCb: Qk,
          mouseInteractionCb: hk,
          scrollCb: ck,
          viewportResizeCb: xk,
          inputCb: Hk,
          mediaInteractionCb: Jk,
          styleSheetRuleCb: dk,
          styleDeclarationCb: Zk,
          canvasMutationCb: jk,
          fontCb: Mk,
          selectionCb: nk,
          customElementCb: ek
        } = kk;
        kk.mutationCb = function() {
          mk.mutation && mk.mutation(...arguments), Gk(...arguments)
        }, kk.mousemoveCb = function() {
          mk.mousemove && mk.mousemove(...arguments), Qk(...arguments)
        }, kk.mouseInteractionCb = function() {
          mk.mouseInteraction && mk.mouseInteraction(...arguments), hk(...arguments)
        }, kk.scrollCb = function() {
          mk.scroll && mk.scroll(...arguments), ck(...arguments)
        }, kk.viewportResizeCb = function() {
          mk.viewportResize && mk.viewportResize(...arguments), xk(...arguments)
        }, kk.inputCb = function() {
          mk.input && mk.input(...arguments), Hk(...arguments)
        }, kk.mediaInteractionCb = function() {
          mk.mediaInteaction && mk.mediaInteaction(...arguments), Jk(...arguments)
        }, kk.styleSheetRuleCb = function() {
          mk.styleSheetRule && mk.styleSheetRule(...arguments), dk(...arguments)
        }, kk.styleDeclarationCb = function() {
          mk.styleDeclaration && mk.styleDeclaration(...arguments), Zk(...arguments)
        }, kk.canvasMutationCb = function() {
          mk.canvasMutation && mk.canvasMutation(...arguments), jk(...arguments)
        }, kk.fontCb = function() {
          mk.font && mk.font(...arguments), Mk(...arguments)
        }, kk.selectionCb = function() {
          mk.selection && mk.selection(...arguments), nk(...arguments)
        }, kk.customElementCb = function() {
          mk.customElement && mk.customElement(...arguments), ek(...arguments)
        }
      }(kk, mk);
      let hk = () => {};
      kk.recordDOM && ([Qk, hk] = Ax(kk, kk.doc));
      const ck = function(kk) {
          let {
            mousemoveCb: mk,
            sampling: Gk,
            doc: Qk,
            mirror: hk
          } = kk;
          if (!1 === Gk.mousemove) return () => {};
          const ck = "number" === typeof Gk.mousemove ? Gk.mousemove : 50,
            xk = "number" === typeof Gk.mousemoveCallback ? Gk.mousemoveCallback : 500;
          let Hk, Jk = [];
          const dk = Qx(Wx((kk => {
              const Gk = Date.now() - Hk;
              mk(Jk.map((kk => (kk.timeOffset -= Gk, kk))), kk), Jk = [], Hk = null
            })), xk),
            Zk = Wx(Qx(Wx((kk => {
              const mk = zx(kk),
                {
                  clientX: Gk,
                  clientY: Qk
                } = nx(kk) ? kk.changedTouches[0] : kk;
              Hk || (Hk = fc()), Jk.push({
                x: Gk,
                y: Qk,
                id: hk.getId(mk),
                timeOffset: fc() - Hk
              }), dk("undefined" !== typeof DragEvent && kk instanceof DragEvent ? Sx.Drag : kk instanceof MouseEvent ? Sx.MouseMove : Sx.TouchMove)
            })), ck, {
              trailing: !1
            })),
            jk = [kx("mousemove", Zk, Qk), kx("touchmove", Zk, Qk), kx("drag", Zk, Qk)];
          return Wx((() => {
            jk.forEach((kk => kk()))
          }))
        }(kk),
        xk = yx(kk),
        Hk = Fx(kk),
        Jk = function(kk, mk) {
          let {
            viewportResizeCb: Gk
          } = kk, {
            win: Qk
          } = mk, hk = -1, ck = -1;
          return kx("resize", Wx(Qx(Wx((() => {
            const kk = xx(),
              mk = Hx();
            hk === kk && ck === mk || (Gk({
              width: Number(mk),
              height: Number(kk)
            }), hk = kk, ck = mk)
          })), 200)), Qk)
        }(kk, {
          win: Gk
        }),
        dk = function(kk) {
          let {
            inputCb: mk,
            doc: Gk,
            mirror: Qk,
            blockClass: hk,
            blockSelector: ck,
            ignoreClass: xk,
            ignoreSelector: Hk,
            maskInputOptions: Jk,
            maskInputFn: dk,
            sampling: Zk,
            userTriggeredOnInput: jk
          } = kk;

          function Mk(kk) {
            let mk = zx(kk);
            const Qk = kk.isTrusted,
              Zk = mk && mk.tagName;
            if (mk && "OPTION" === Zk && (mk = sc.parentElement(mk)), !mk || !Zk || fx.indexOf(Zk) < 0 || dx(mk, hk, ck, !0)) return;
            if (mk.classList.contains(xk) || Hk && mk.matches(Hk)) return;
            let Mk = mk.value,
              ek = !1;
            const Xk = uk(mk) || "";
            "radio" === Xk || "checkbox" === Xk ? ek = mk.checked : (Jk[Zk.toLowerCase()] || Jk[Xk]) && (Mk = Tk({
              element: mk,
              maskInputOptions: Jk,
              tagName: Zk,
              type: Xk,
              value: Mk,
              maskInputFn: dk
            })), nk(mk, jk ? {
              text: Mk,
              isChecked: ek,
              userTriggered: Qk
            } : {
              text: Mk,
              isChecked: ek
            });
            const Uk = mk.name;
            "radio" === Xk && Uk && ek && Gk.querySelectorAll(`input[type="radio"][name="${Uk}"]`).forEach((kk => {
              if (kk !== mk) {
                const mk = kk.value;
                nk(kk, jk ? {
                  text: mk,
                  isChecked: !ek,
                  userTriggered: !1
                } : {
                  text: mk,
                  isChecked: !ek
                })
              }
            }))
          }

          function nk(kk, Gk) {
            const hk = rx.get(kk);
            if (!hk || hk.text !== Gk.text || hk.isChecked !== Gk.isChecked) {
              rx.set(kk, Gk);
              const hk = Qk.getId(kk);
              Wx(mk)({
                ...Gk,
                id: hk
              })
            }
          }
          const ek = ("last" === Zk.input ? ["change"] : ["input", "change"]).map((kk => kx(kk, Wx(Mk), Gk))),
            Xk = Gk.defaultView;
          if (!Xk) return () => {
            ek.forEach((kk => kk()))
          };
          const Uk = Xk.Object.getOwnPropertyDescriptor(Xk.HTMLInputElement.prototype, "value"),
            gk = [
              [Xk.HTMLInputElement.prototype, "value"],
              [Xk.HTMLInputElement.prototype, "checked"],
              [Xk.HTMLSelectElement.prototype, "value"],
              [Xk.HTMLTextAreaElement.prototype, "value"],
              [Xk.HTMLSelectElement.prototype, "selectedIndex"],
              [Xk.HTMLOptionElement.prototype, "selected"]
            ];
          return Uk && Uk.set && ek.push(...gk.map((kk => hx(kk[0], kk[1], {
            set() {
              Wx(Mk)({
                target: this,
                isTrusted: !1
              })
            }
          }, !1, Xk)))), Wx((() => {
            ek.forEach((kk => kk()))
          }))
        }(kk),
        Zk = function(kk) {
          let {
            mediaInteractionCb: mk,
            blockClass: Gk,
            blockSelector: Qk,
            mirror: hk,
            sampling: ck,
            doc: xk
          } = kk;
          const Hk = Wx((kk => Qx(Wx((ck => {
              const xk = zx(ck);
              if (!xk || dx(xk, Gk, Qk, !0)) return;
              const {
                currentTime: Hk,
                volume: Jk,
                muted: dk,
                playbackRate: Zk,
                loop: jk
              } = xk;
              mk({
                type: kk,
                id: hk.getId(xk),
                currentTime: Hk,
                volume: Jk,
                muted: dk,
                playbackRate: Zk,
                loop: jk
              })
            })), ck.media || 500))),
            Jk = [kx("play", Hk(wx.Play), xk), kx("pause", Hk(wx.Pause), xk), kx("seeked", Hk(wx.Seeked), xk), kx("volumechange", Hk(wx.VolumeChange), xk), kx("ratechange", Hk(wx.RateChange), xk)];
          return Wx((() => {
            Jk.forEach((kk => kk()))
          }))
        }(kk);
      let jk = () => {},
        Mk = () => {},
        nk = () => {},
        ek = () => {};
      kk.recordDOM && (jk = function(kk, mk) {
        let {
          styleSheetRuleCb: Gk,
          mirror: Qk,
          stylesheetManager: hk
        } = kk, {
          win: ck
        } = mk;
        if (!ck.CSSStyleSheet || !ck.CSSStyleSheet.prototype) return () => {};
        const xk = ck.CSSStyleSheet.prototype.insertRule;
        ck.CSSStyleSheet.prototype.insertRule = new Proxy(xk, {
          apply: Wx(((kk, mk, ck) => {
            const [xk, Hk] = ck, {
              id: Jk,
              styleId: dk
            } = kH(mk, Qk, hk.styleMirror);
            return (Jk && -1 !== Jk || dk && -1 !== dk) && Gk({
              id: Jk,
              styleId: dk,
              adds: [{
                rule: xk,
                index: Hk
              }]
            }), kk.apply(mk, ck)
          }))
        }), ck.CSSStyleSheet.prototype.addRule = function(kk, mk) {
          let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.cssRules.length;
          const Qk = `${kk} { ${mk} }`;
          return ck.CSSStyleSheet.prototype.insertRule.apply(this, [Qk, Gk])
        };
        const Hk = ck.CSSStyleSheet.prototype.deleteRule;
        let Jk, dk;
        ck.CSSStyleSheet.prototype.deleteRule = new Proxy(Hk, {
          apply: Wx(((kk, mk, ck) => {
            const [xk] = ck, {
              id: Hk,
              styleId: Jk
            } = kH(mk, Qk, hk.styleMirror);
            return (Hk && -1 !== Hk || Jk && -1 !== Jk) && Gk({
              id: Hk,
              styleId: Jk,
              removes: [{
                index: xk
              }]
            }), kk.apply(mk, ck)
          }))
        }), ck.CSSStyleSheet.prototype.removeRule = function(kk) {
          return ck.CSSStyleSheet.prototype.deleteRule.apply(this, [kk])
        }, ck.CSSStyleSheet.prototype.replace && (Jk = ck.CSSStyleSheet.prototype.replace, ck.CSSStyleSheet.prototype.replace = new Proxy(Jk, {
          apply: Wx(((kk, mk, ck) => {
            const [xk] = ck, {
              id: Hk,
              styleId: Jk
            } = kH(mk, Qk, hk.styleMirror);
            return (Hk && -1 !== Hk || Jk && -1 !== Jk) && Gk({
              id: Hk,
              styleId: Jk,
              replace: xk
            }), kk.apply(mk, ck)
          }))
        })), ck.CSSStyleSheet.prototype.replaceSync && (dk = ck.CSSStyleSheet.prototype.replaceSync, ck.CSSStyleSheet.prototype.replaceSync = new Proxy(dk, {
          apply: Wx(((kk, mk, ck) => {
            const [xk] = ck, {
              id: Hk,
              styleId: Jk
            } = kH(mk, Qk, hk.styleMirror);
            return (Hk && -1 !== Hk || Jk && -1 !== Jk) && Gk({
              id: Hk,
              styleId: Jk,
              replaceSync: xk
            }), kk.apply(mk, ck)
          }))
        }));
        const Zk = {};
        hH("CSSGroupingRule") ? Zk.CSSGroupingRule = ck.CSSGroupingRule : (hH("CSSMediaRule") && (Zk.CSSMediaRule = ck.CSSMediaRule), hH("CSSConditionRule") && (Zk.CSSConditionRule = ck.CSSConditionRule), hH("CSSSupportsRule") && (Zk.CSSSupportsRule = ck.CSSSupportsRule));
        const jk = {};
        return Object.entries(Zk).forEach((kk => {
          let [mk, ck] = kk;
          jk[mk] = {
            insertRule: ck.prototype.insertRule,
            deleteRule: ck.prototype.deleteRule
          }, ck.prototype.insertRule = new Proxy(jk[mk].insertRule, {
            apply: Wx(((kk, mk, ck) => {
              const [xk, Hk] = ck, {
                id: Jk,
                styleId: dk
              } = kH(mk.parentStyleSheet, Qk, hk.styleMirror);
              return (Jk && -1 !== Jk || dk && -1 !== dk) && Gk({
                id: Jk,
                styleId: dk,
                adds: [{
                  rule: xk,
                  index: [...sx(mk), Hk || 0]
                }]
              }), kk.apply(mk, ck)
            }))
          }), ck.prototype.deleteRule = new Proxy(jk[mk].deleteRule, {
            apply: Wx(((kk, mk, ck) => {
              const [xk] = ck, {
                id: Hk,
                styleId: Jk
              } = kH(mk.parentStyleSheet, Qk, hk.styleMirror);
              return (Hk && -1 !== Hk || Jk && -1 !== Jk) && Gk({
                id: Hk,
                styleId: Jk,
                removes: [{
                  index: [...sx(mk), xk]
                }]
              }), kk.apply(mk, ck)
            }))
          })
        })), Wx((() => {
          ck.CSSStyleSheet.prototype.insertRule = xk, ck.CSSStyleSheet.prototype.deleteRule = Hk, Jk && (ck.CSSStyleSheet.prototype.replace = Jk), dk && (ck.CSSStyleSheet.prototype.replaceSync = dk), Object.entries(Zk).forEach((kk => {
            let [mk, Gk] = kk;
            Gk.prototype.insertRule = jk[mk].insertRule, Gk.prototype.deleteRule = jk[mk].deleteRule
          }))
        }))
      }(kk, {
        win: Gk
      }), Mk = mH(kk, kk.doc), nk = function(kk, mk) {
        let {
          styleDeclarationCb: Gk,
          mirror: Qk,
          ignoreCSSAttributes: hk,
          stylesheetManager: ck
        } = kk, {
          win: xk
        } = mk;
        const Hk = xk.CSSStyleDeclaration.prototype.setProperty;
        xk.CSSStyleDeclaration.prototype.setProperty = new Proxy(Hk, {
          apply: Wx(((kk, mk, xk) => {
            var Jk;
            const [dk, Zk, jk] = xk;
            if (hk.has(dk)) return Hk.apply(mk, [dk, Zk, jk]);
            const {
              id: Mk,
              styleId: nk
            } = kH(null == (Jk = mk.parentRule) ? void 0 : Jk.parentStyleSheet, Qk, ck.styleMirror);
            return (Mk && -1 !== Mk || nk && -1 !== nk) && Gk({
              id: Mk,
              styleId: nk,
              set: {
                property: dk,
                value: Zk,
                priority: jk
              },
              index: sx(mk.parentRule)
            }), kk.apply(mk, xk)
          }))
        });
        const Jk = xk.CSSStyleDeclaration.prototype.removeProperty;
        return xk.CSSStyleDeclaration.prototype.removeProperty = new Proxy(Jk, {
          apply: Wx(((kk, mk, xk) => {
            var Hk;
            const [dk] = xk;
            if (hk.has(dk)) return Jk.apply(mk, [dk]);
            const {
              id: Zk,
              styleId: jk
            } = kH(null == (Hk = mk.parentRule) ? void 0 : Hk.parentStyleSheet, Qk, ck.styleMirror);
            return (Zk && -1 !== Zk || jk && -1 !== jk) && Gk({
              id: Zk,
              styleId: jk,
              remove: {
                property: dk
              },
              index: sx(mk.parentRule)
            }), kk.apply(mk, xk)
          }))
        }), Wx((() => {
          xk.CSSStyleDeclaration.prototype.setProperty = Hk, xk.CSSStyleDeclaration.prototype.removeProperty = Jk
        }))
      }(kk, {
        win: Gk
      }), kk.collectFonts && (ek = function(kk) {
        let {
          fontCb: mk,
          doc: Gk
        } = kk;
        const Qk = Gk.defaultView;
        if (!Qk) return () => {};
        const hk = [],
          ck = new WeakMap,
          xk = Qk.FontFace;
        Qk.FontFace = function(kk, mk, Gk) {
          const Qk = new xk(kk, mk, Gk);
          return ck.set(Qk, {
            family: kk,
            buffer: "string" !== typeof mk,
            descriptors: Gk,
            fontSource: "string" === typeof mk ? mk : JSON.stringify(Array.from(new Uint8Array(mk)))
          }), Qk
        };
        const Hk = rc(Gk.fonts, "add", (function(kk) {
          return function(Gk) {
            return setTimeout(Wx((() => {
              const kk = ck.get(Gk);
              kk && (mk(kk), ck.delete(Gk))
            })), 0), kk.apply(this, [Gk])
          }
        }));
        return hk.push((() => {
          Qk.FontFace = xk
        })), hk.push(Hk), Wx((() => {
          hk.forEach((kk => kk()))
        }))
      }(kk)));
      const Xk = function(kk) {
          const {
            doc: mk,
            mirror: Gk,
            blockClass: Qk,
            blockSelector: hk,
            selectionCb: ck
          } = kk;
          let xk = !0;
          const Hk = Wx((() => {
            const kk = mk.getSelection();
            if (!kk || xk && (null == kk ? void 0 : kk.isCollapsed)) return;
            xk = kk.isCollapsed || !1;
            const Hk = [],
              Jk = kk.rangeCount || 0;
            for (let mk = 0; mk < Jk; mk++) {
              const ck = kk.getRangeAt(mk),
                {
                  startContainer: xk,
                  startOffset: Jk,
                  endContainer: dk,
                  endOffset: Zk
                } = ck;
              dx(xk, Qk, hk, !0) || dx(dk, Qk, hk, !0) || Hk.push({
                start: Gk.getId(xk),
                startOffset: Jk,
                end: Gk.getId(dk),
                endOffset: Zk
              })
            }
            ck({
              RM: Hk
            })
          }));
          return Hk(), kx("selectionchange", Hk)
        }(kk),
        Uk = function(kk) {
          let {
            doc: mk,
            customElementCb: Gk
          } = kk;
          const Qk = mk.defaultView;
          return Qk && Qk.customElements ? rc(Qk.customElements, "define", (function(kk) {
            return function(mk, Qk, hk) {
              try {
                Gk({
                  define: {
                    name: mk
                  }
                })
              } catch (ck) {
                console.warn(`Custom element callback failed for ${mk}`)
              }
              return kk.apply(this, [mk, Qk, hk])
            }
          })) : () => {}
        }(kk),
        gk = [];
      for (const lk of kk.plugins) gk.push(lk.observer(lk.callback, Gk, lk.options));
      return Wx((() => {
        Vx.forEach((kk => kk.reset())), null == Qk || Qk.disconnect(), hk(), ck(), xk(), Hk(), Jk(), dk(), Zk(), jk(), Mk(), nk(), ek(), Xk(), Uk(), gk.forEach((kk => kk()))
      }))
    }

    function QH(kk) {
      return "undefined" !== typeof window[kk]
    }

    function hH(kk) {
      return Boolean("undefined" !== typeof window[kk] && window[kk].prototype && "insertRule" in window[kk].prototype && "deleteRule" in window[kk].prototype)
    }
    class cH {
      constructor(kk) {
        ck(this, "iframeIdToRemoteIdMap", new WeakMap), ck(this, "iframeRemoteIdToIdMap", new WeakMap), this.generateIdFn = kk
      }
      getId(kk, mk, Gk, Qk) {
        const hk = Gk || this.getIdToRemoteIdMap(kk),
          ck = Qk || this.getRemoteIdToIdMap(kk);
        let xk = hk.get(mk);
        return xk || (xk = this.generateIdFn(), hk.set(mk, xk), ck.set(xk, mk)), xk
      }
      getIds(kk, mk) {
        const Gk = this.getIdToRemoteIdMap(kk),
          Qk = this.getRemoteIdToIdMap(kk);
        return mk.map((mk => this.getId(kk, mk, Gk, Qk)))
      }
      getRemoteId(kk, mk, Gk) {
        const Qk = Gk || this.getRemoteIdToIdMap(kk);
        if ("number" !== typeof mk) return mk;
        const hk = Qk.get(mk);
        return hk || -1
      }
      getRemoteIds(kk, mk) {
        const Gk = this.getRemoteIdToIdMap(kk);
        return mk.map((mk => this.getRemoteId(kk, mk, Gk)))
      }
      reset(kk) {
        if (!kk) return this.iframeIdToRemoteIdMap = new WeakMap, void(this.iframeRemoteIdToIdMap = new WeakMap);
        this.iframeIdToRemoteIdMap.delete(kk), this.iframeRemoteIdToIdMap.delete(kk)
      }
      getIdToRemoteIdMap(kk) {
        let mk = this.iframeIdToRemoteIdMap.get(kk);
        return mk || (mk = new Map, this.iframeIdToRemoteIdMap.set(kk, mk)), mk
      }
      getRemoteIdToIdMap(kk) {
        let mk = this.iframeRemoteIdToIdMap.get(kk);
        return mk || (mk = new Map, this.iframeRemoteIdToIdMap.set(kk, mk)), mk
      }
    }
    class xH {
      constructor(kk) {
        ck(this, "iframes", new WeakMap), ck(this, "crossOriginIframeMap", new WeakMap), ck(this, "crossOriginIframeMirror", new cH(zk)), ck(this, "crossOriginIframeStyleMirror"), ck(this, "crossOriginIframeRootIdMap", new WeakMap), ck(this, "mirror"), ck(this, "mutationCb"), ck(this, "wrappedEmit"), ck(this, "loadListener"), ck(this, "stylesheetManager"), ck(this, "recordCrossOriginIframes"), this.mutationCb = kk.mutationCb, this.wrappedEmit = kk.wrappedEmit, this.stylesheetManager = kk.stylesheetManager, this.recordCrossOriginIframes = kk.recordCrossOriginIframes, this.crossOriginIframeStyleMirror = new cH(this.stylesheetManager.styleMirror.generateId.bind(this.stylesheetManager.styleMirror)), this.mirror = kk.mirror, this.recordCrossOriginIframes && window.addEventListener("message", this.handleMessage.bind(this))
      }
      addIframe(kk) {
        this.iframes.set(kk, !0), kk.contentWindow && this.crossOriginIframeMap.set(kk.contentWindow, kk)
      }
      addLoadListener(kk) {
        this.loadListener = kk
      }
      attachIframe(kk, mk) {
        var Gk, Qk;
        this.mutationCb({
          adds: [{
            parentId: this.mirror.getId(kk),
            nextId: null,
            node: mk
          }],
          removes: [],
          texts: [],
          attributes: [],
          isAttachIframe: !0
        }), this.recordCrossOriginIframes && (null == (Gk = kk.contentWindow) || Gk.addEventListener("message", this.handleMessage.bind(this))), null == (Qk = this.loadListener) || Qk.call(this, kk), kk.contentDocument && kk.contentDocument.adoptedStyleSheets && kk.contentDocument.adoptedStyleSheets.length > 0 && this.stylesheetManager.adoptStyleSheets(kk.contentDocument.adoptedStyleSheets, this.mirror.getId(kk.contentDocument))
      }
      handleMessage(kk) {
        const mk = kk;
        if ("rrweb" !== mk.data.type || mk.origin !== mk.data.origin) return;
        if (!kk.source) return;
        const Gk = this.crossOriginIframeMap.get(kk.source);
        if (!Gk) return;
        const Qk = this.transformCrossOriginEvent(Gk, mk.data.event);
        Qk && this.wrappedEmit(Qk, mk.data.isCheckout)
      }
      transformCrossOriginEvent(kk, mk) {
        var Gk;
        switch (mk.type) {
          case vx.FullSnapshot: {
            this.crossOriginIframeMirror.reset(kk), this.crossOriginIframeStyleMirror.reset(kk), this.replaceIdOnNode(mk.data.node, kk);
            const Gk = mk.data.node.id;
            return this.crossOriginIframeRootIdMap.set(kk, Gk), this.patchRootIdOnNode(mk.data.node, Gk), {
              timestamp: mk.timestamp,
              type: vx.IncrementalSnapshot,
              data: {
                source: Sx.Mutation,
                adds: [{
                  parentId: this.mirror.getId(kk),
                  nextId: null,
                  node: mk.data.node
                }],
                removes: [],
                texts: [],
                attributes: [],
                isAttachIframe: !0
              }
            }
          }
          case vx.Meta:
          case vx.Load:
          case vx.DomContentLoaded:
            return !1;
          case vx.Plugin:
            return mk;
          case vx.Custom:
            return this.replaceIds(mk.data.payload, kk, ["id", "parentId", "previousId", "nextId"]), mk;
          case vx.IncrementalSnapshot:
            switch (mk.data.source) {
              case Sx.Mutation:
                return mk.data.adds.forEach((mk => {
                  this.replaceIds(mk, kk, ["parentId", "nextId", "previousId"]), this.replaceIdOnNode(mk.node, kk);
                  const Gk = this.crossOriginIframeRootIdMap.get(kk);
                  Gk && this.patchRootIdOnNode(mk.node, Gk)
                })), mk.data.removes.forEach((mk => {
                  this.replaceIds(mk, kk, ["parentId", "id"])
                })), mk.data.attributes.forEach((mk => {
                  this.replaceIds(mk, kk, ["id"])
                })), mk.data.texts.forEach((mk => {
                  this.replaceIds(mk, kk, ["id"])
                })), mk;
              case Sx.Drag:
              case Sx.TouchMove:
              case Sx.MouseMove:
                return mk.data.positions.forEach((mk => {
                  this.replaceIds(mk, kk, ["id"])
                })), mk;
              case Sx.ViewportResize:
                return !1;
              case Sx.MediaInteraction:
              case Sx.MouseInteraction:
              case Sx.Scroll:
              case Sx.CanvasMutation:
              case Sx.Input:
                return this.replaceIds(mk.data, kk, ["id"]), mk;
              case Sx.StyleSheetRule:
              case Sx.StyleDeclaration:
                return this.replaceIds(mk.data, kk, ["id"]), this.replaceStyleIds(mk.data, kk, ["styleId"]), mk;
              case Sx.Font:
                return mk;
              case Sx.Selection:
                return mk.data.RM.forEach((mk => {
                  this.replaceIds(mk, kk, ["start", "end"])
                })), mk;
              case Sx.AdoptedStyleSheet:
                return this.replaceIds(mk.data, kk, ["id"]), this.replaceStyleIds(mk.data, kk, ["styleIds"]), null == (Gk = mk.data.styles) || Gk.forEach((mk => {
                  this.replaceStyleIds(mk, kk, ["styleId"])
                })), mk
            }
        }
        return !1
      }
      replace(kk, mk, Gk, Qk) {
        for (const hk of Qk)(Array.isArray(mk[hk]) || "number" === typeof mk[hk]) && (Array.isArray(mk[hk]) ? mk[hk] = kk.getIds(Gk, mk[hk]) : mk[hk] = kk.getId(Gk, mk[hk]));
        return mk
      }
      replaceIds(kk, mk, Gk) {
        return this.replace(this.crossOriginIframeMirror, kk, mk, Gk)
      }
      replaceStyleIds(kk, mk, Gk) {
        return this.replace(this.crossOriginIframeStyleMirror, kk, mk, Gk)
      }
      replaceIdOnNode(kk, mk) {
        this.replaceIds(kk, mk, ["id", "rootId"]), "childNodes" in kk && kk.childNodes.forEach((kk => {
          this.replaceIdOnNode(kk, mk)
        }))
      }
      patchRootIdOnNode(kk, mk) {
        kk.type === Yx.Document || kk.rootId || (kk.rootId = mk), "childNodes" in kk && kk.childNodes.forEach((kk => {
          this.patchRootIdOnNode(kk, mk)
        }))
      }
    }
    class HH {
      constructor(kk) {
        ck(this, "shadowDoms", new WeakSet), ck(this, "mutationCb"), ck(this, "scrollCb"), ck(this, "bypassOptions"), ck(this, "mirror"), ck(this, "restoreHandlers", []), this.mutationCb = kk.mutationCb, this.scrollCb = kk.scrollCb, this.bypassOptions = kk.bypassOptions, this.mirror = kk.mirror, this.init()
      }
      init() {
        this.reset(), this.patchAttachShadow(Element, document)
      }
      addShadowRoot(kk, mk) {
        if (!Rk(kk)) return;
        if (this.shadowDoms.has(kk)) return;
        this.shadowDoms.add(kk);
        const [Gk] = Ax({
          ...this.bypassOptions,
          doc: mk,
          mutationCb: this.mutationCb,
          mirror: this.mirror,
          shadowDomManager: this
        }, kk);
        this.restoreHandlers.push((() => Gk.disconnect())), this.restoreHandlers.push(Fx({
          ...this.bypassOptions,
          scrollCb: this.scrollCb,
          doc: kk,
          mirror: this.mirror
        })), setTimeout((() => {
          kk.adoptedStyleSheets && kk.adoptedStyleSheets.length > 0 && this.bypassOptions.stylesheetManager.adoptStyleSheets(kk.adoptedStyleSheets, this.mirror.getId(sc.host(kk))), this.restoreHandlers.push(mH({
            mirror: this.mirror,
            stylesheetManager: this.bypassOptions.stylesheetManager
          }, kk))
        }), 0)
      }
      observeAttachShadow(kk) {
        kk.contentWindow && kk.contentDocument && this.patchAttachShadow(kk.contentWindow.Element, kk.contentDocument)
      }
      patchAttachShadow(kk, mk) {
        const Gk = this;
        this.restoreHandlers.push(rc(kk.prototype, "attachShadow", (function(kk) {
          return function(Qk) {
            const hk = kk.call(this, Qk),
              ck = sc.shadowRoot(this);
            return ck && Tx(this) && Gk.addShadowRoot(ck, mk), hk
          }
        })))
      }
      reset() {
        this.restoreHandlers.forEach((kk => {
          try {
            kk()
          } catch (mk) {}
        })), this.restoreHandlers = [], this.shadowDoms = new WeakSet
      }
    }
    for (var JH = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", dH = "undefined" === typeof Uint8Array ? [] : new Uint8Array(256), ZH = 0; ZH < 64; ZH++) dH[JH.charCodeAt(ZH)] = ZH;
    const jH = new Map;
    const MH = (kk, mk, Gk) => {
      if (!kk || !XH(kk, mk) && "object" !== typeof kk) return;
      const Qk = function(kk, mk) {
        let Gk = jH.get(kk);
        return Gk || (Gk = new Map, jH.set(kk, Gk)), Gk.has(mk) || Gk.set(mk, []), Gk.get(mk)
      }(Gk, kk.constructor.name);
      let hk = Qk.indexOf(kk);
      return -1 === hk && (hk = Qk.length, Qk.push(kk)), hk
    };

    function nH(kk, mk, Gk) {
      if (kk instanceof Array) return kk.map((kk => nH(kk, mk, Gk)));
      if (null === kk) return kk;
      if (kk instanceof Float32Array || kk instanceof Float64Array || kk instanceof Int32Array || kk instanceof Uint32Array || kk instanceof Uint8Array || kk instanceof Uint16Array || kk instanceof Int16Array || kk instanceof Int8Array || kk instanceof Uint8ClampedArray) {
        return {
          rr_type: kk.constructor.name,
          args: [Object.values(kk)]
        }
      }
      if (kk instanceof ArrayBuffer) {
        return {
          rr_type: kk.constructor.name,
          base64: function(kk) {
            var mk, Gk = new Uint8Array(kk),
              Qk = Gk.length,
              hk = "";
            for (mk = 0; mk < Qk; mk += 3) hk += JH[Gk[mk] >> 2], hk += JH[(3 & Gk[mk]) << 4 | Gk[mk + 1] >> 4], hk += JH[(15 & Gk[mk + 1]) << 2 | Gk[mk + 2] >> 6], hk += JH[63 & Gk[mk + 2]];
            return Qk % 3 === 2 ? hk = hk.substring(0, hk.length - 1) + "=" : Qk % 3 === 1 && (hk = hk.substring(0, hk.length - 2) + "=="), hk
          }(kk)
        }
      }
      if (kk instanceof DataView) {
        return {
          rr_type: kk.constructor.name,
          args: [nH(kk.buffer, mk, Gk), kk.byteOffset, kk.byteLength]
        }
      }
      if (kk instanceof HTMLImageElement) {
        const mk = kk.constructor.name,
          {
            src: Gk
          } = kk;
        return {
          rr_type: mk,
          src: Gk
        }
      }
      if (kk instanceof HTMLCanvasElement) {
        return {
          rr_type: "HTMLImageElement",
          src: kk.toDataURL()
        }
      }
      if (kk instanceof ImageData) {
        return {
          rr_type: kk.constructor.name,
          args: [nH(kk.data, mk, Gk), kk.width, kk.height]
        }
      }
      if (XH(kk, mk) || "object" === typeof kk) {
        return {
          rr_type: kk.constructor.name,
          index: MH(kk, mk, Gk)
        }
      }
      return kk
    }
    const eH = (kk, mk, Gk) => kk.map((kk => nH(kk, mk, Gk))),
      XH = (kk, mk) => {
        const Gk = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject", "WebGLVertexArrayObjectOES"].filter((kk => "function" === typeof mk[kk]));
        return Boolean(Gk.find((Gk => kk instanceof mk[Gk])))
      };

    function UH(kk, mk, Gk, Qk) {
      const hk = [];
      try {
        const ck = rc(kk.HTMLCanvasElement.prototype, "getContext", (function(kk) {
          return function(hk) {
            for (var ck = arguments.length, xk = new Array(ck > 1 ? ck - 1 : 0), Hk = 1; Hk < ck; Hk++) xk[Hk - 1] = arguments[Hk];
            if (!dx(this, mk, Gk, !0)) {
              const kk = function(kk) {
                return "experimental-webgl" === kk ? "webgl" : kk
              }(hk);
              if ("__context" in this || (this.__context = kk), Qk && ["webgl", "webgl2"].includes(kk))
                if (xk[0] && "object" === typeof xk[0]) {
                  const kk = xk[0];
                  kk.preserveDrawingBuffer || (kk.preserveDrawingBuffer = !0)
                } else xk.splice(0, 1, {
                  preserveDrawingBuffer: !0
                })
            }
            return kk.apply(this, [hk, ...xk])
          }
        }));
        hk.push(ck)
      } catch {
        console.error("failed to patch HTMLCanvasElement.prototype.getContext")
      }
      return () => {
        hk.forEach((kk => kk()))
      }
    }

    function gH(kk, mk, Gk, Qk, hk, ck) {
      const xk = [],
        Hk = Object.getOwnPropertyNames(kk);
      for (const Jk of Hk)
        if (!["isContextLost", "canvas", "drawingBufferWidth", "drawingBufferHeight"].includes(Jk)) try {
          if ("function" !== typeof kk[Jk]) continue;
          const Hk = rc(kk, Jk, (function(kk) {
            return function() {
              for (var xk = arguments.length, Hk = new Array(xk), dk = 0; dk < xk; dk++) Hk[dk] = arguments[dk];
              const Zk = kk.apply(this, Hk);
              if (MH(Zk, ck, this), "tagName" in this.canvas && !dx(this.canvas, Qk, hk, !0)) {
                const kk = eH(Hk, ck, this),
                  Qk = {
                    type: mk,
                    property: Jk,
                    args: kk
                  };
                Gk(this.canvas, Qk)
              }
              return Zk
            }
          }));
          xk.push(Hk)
        } catch {
          const Qk = hx(kk, Jk, {
            set(kk) {
              Gk(this.canvas, {
                type: mk,
                property: Jk,
                args: [kk],
                setter: !0
              })
            }
          });
          xk.push(Qk)
        }
      return xk
    }
    const lH = '(function() {\n  "use strict";\n  var chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";\n  var lookup = typeof Uint8Array === "undefined" ? [] : new Uint8Array(256);\n  for (var i = 0; i < chars.length; i++) {\n    lookup[chars.charCodeAt(i)] = i;\n  }\n  var encode = function(arraybuffer) {\n    var bytes = new Uint8Array(arraybuffer), i2, len = bytes.length, base64 = "";\n    for (i2 = 0; i2 < len; i2 += 3) {\n      base64 += chars[bytes[i2] >> 2];\n      base64 += chars[(bytes[i2] & 3) << 4 | bytes[i2 + 1] >> 4];\n      base64 += chars[(bytes[i2 + 1] & 15) << 2 | bytes[i2 + 2] >> 6];\n      base64 += chars[bytes[i2 + 2] & 63];\n    }\n    if (len % 3 === 2) {\n      base64 = base64.substring(0, base64.length - 1) + "=";\n    } else if (len % 3 === 1) {\n      base64 = base64.substring(0, base64.length - 2) + "==";\n    }\n    return base64;\n  };\n  const lastBlobMap = /* @__PURE__ */ new Map();\n  const transparentBlobMap = /* @__PURE__ */ new Map();\n  async function getTransparentBlobFor(width, height, dataURLOptions) {\n    const id = `${width}-${height}`;\n    if ("OffscreenCanvas" in globalThis) {\n      if (transparentBlobMap.has(id)) return transparentBlobMap.get(id);\n      const offscreen = new OffscreenCanvas(width, height);\n      offscreen.getContext("2d");\n      const blob = await offscreen.convertToBlob(dataURLOptions);\n      const arrayBuffer = await blob.arrayBuffer();\n      const base64 = encode(arrayBuffer);\n      transparentBlobMap.set(id, base64);\n      return base64;\n    } else {\n      return "";\n    }\n  }\n  const worker = self;\n  worker.onmessage = async function(e) {\n    if ("OffscreenCanvas" in globalThis) {\n      const { id, bitmap, width, height, dataURLOptions } = e.data;\n      const transparentBase64 = getTransparentBlobFor(\n        width,\n        height,\n        dataURLOptions\n      );\n      const offscreen = new OffscreenCanvas(width, height);\n      const ctx = offscreen.getContext("2d");\n      ctx.drawImage(bitmap, 0, 0);\n      bitmap.close();\n      const blob = await offscreen.convertToBlob(dataURLOptions);\n      const type = blob.type;\n      const arrayBuffer = await blob.arrayBuffer();\n      const base64 = encode(arrayBuffer);\n      if (!lastBlobMap.has(id) && await transparentBase64 === base64) {\n        lastBlobMap.set(id, base64);\n        return worker.postMessage({ id });\n      }\n      if (lastBlobMap.get(id) === base64) return worker.postMessage({ id });\n      worker.postMessage({\n        id,\n        type,\n        base64,\n        width,\n        height\n      });\n      lastBlobMap.set(id, base64);\n    } else {\n      return worker.postMessage({ id: e.data.id });\n    }\n  };\n})();\n//# sourceMappingURL=image-bitmap-data-url-worker-IJpC7g_b.js.map\n',
      pH = "undefined" !== typeof self && self.Blob && new Blob([lH], {
        type: "text/javascript;charset=utf-8"
      });

    function qH(kk) {
      let mk;
      try {
        if (mk = pH && (self.URL || self.webkitURL).createObjectURL(pH), !mk) throw "";
        const Gk = new Worker(mk, {
          name: null == kk ? void 0 : kk.name
        });
        return Gk.addEventListener("error", (() => {
          (self.URL || self.webkitURL).revokeObjectURL(mk)
        })), Gk
      } catch (Gk) {
        return new Worker("data:text/javascript;charset=utf-8," + encodeURIComponent(lH), {
          name: null == kk ? void 0 : kk.name
        })
      } finally {
        mk && (self.URL || self.webkitURL).revokeObjectURL(mk)
      }
    }
    class CH {
      constructor(kk) {
        ck(this, "pendingCanvasMutations", new Map), ck(this, "rafStamps", {
          latestId: 0,
          invokeId: null
        }), ck(this, "mirror"), ck(this, "mutationCb"), ck(this, "resetObservers"), ck(this, "frozen", !1), ck(this, "locked", !1), ck(this, "processMutation", ((kk, mk) => {
          !(this.rafStamps.invokeId && this.rafStamps.latestId !== this.rafStamps.invokeId) && this.rafStamps.invokeId || (this.rafStamps.invokeId = this.rafStamps.latestId), this.pendingCanvasMutations.has(kk) || this.pendingCanvasMutations.set(kk, []), this.pendingCanvasMutations.get(kk).push(mk)
        }));
        const {
          sampling: mk = "all",
          win: Gk,
          blockClass: Qk,
          blockSelector: hk,
          recordCanvas: xk,
          dataURLOptions: Hk
        } = kk;
        this.mutationCb = kk.mutationCb, this.mirror = kk.mirror, xk && "all" === mk && this.initCanvasMutationObserver(Gk, Qk, hk), xk && "number" === typeof mk && this.initCanvasFPSObserver(mk, Gk, Qk, hk, {
          dataURLOptions: Hk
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
      initCanvasFPSObserver(kk, mk, Gk, Qk, hk) {
        const ck = UH(mk, Gk, Qk, !0),
          xk = new Map,
          Hk = new qH;
        Hk.onmessage = kk => {
          const {
            id: mk
          } = kk.data;
          if (xk.set(mk, !1), !("base64" in kk.data)) return;
          const {
            base64: Gk,
            type: Qk,
            width: hk,
            height: ck
          } = kk.data;
          this.mutationCb({
            id: mk,
            type: ax["2D"],
            commands: [{
              property: "clearRect",
              args: [0, 0, hk, ck]
            }, {
              property: "drawImage",
              args: [{
                rr_type: "ImageBitmap",
                args: [{
                  rr_type: "Blob",
                  data: [{
                    rr_type: "ArrayBuffer",
                    base64: Gk
                  }],
                  type: Qk
                }]
              }, 0, 0]
            }]
          })
        };
        const Jk = 1e3 / kk;
        let dk, Zk = 0;
        const jk = kk => {
          Zk && kk - Zk < Jk || (Zk = kk, (() => {
            const kk = [];
            return mk.document.querySelectorAll("canvas").forEach((mk => {
              dx(mk, Gk, Qk, !0) || kk.push(mk)
            })), kk
          })().forEach((async kk => {
            var mk;
            const Gk = this.mirror.getId(kk);
            if (xk.get(Gk)) return;
            if (0 === kk.width || 0 === kk.height) return;
            if (xk.set(Gk, !0), ["webgl", "webgl2"].includes(kk.__context)) {
              const Gk = kk.getContext(kk.__context);
              !1 === (null == (mk = null == Gk ? void 0 : Gk.getContextAttributes()) ? void 0 : mk.preserveDrawingBuffer) && Gk.clear(Gk.COLOR_BUFFER_BIT)
            }
            const Qk = await createImageBitmap(kk);
            Hk.postMessage({
              id: Gk,
              bitmap: Qk,
              width: kk.width,
              height: kk.height,
              dataURLOptions: hk.dataURLOptions
            }, [Qk])
          }))), dk = requestAnimationFrame(jk)
        };
        dk = requestAnimationFrame(jk), this.resetObservers = () => {
          ck(), cancelAnimationFrame(dk)
        }
      }
      initCanvasMutationObserver(kk, mk, Gk) {
        this.startRAFTimestamping(), this.startPendingCanvasMutationFlusher();
        const Qk = UH(kk, mk, Gk, !1),
          hk = function(kk, mk, Gk, Qk) {
            const hk = [],
              ck = Object.getOwnPropertyNames(mk.CanvasRenderingContext2D.prototype);
            for (const xk of ck) try {
              if ("function" !== typeof mk.CanvasRenderingContext2D.prototype[xk]) continue;
              const ck = rc(mk.CanvasRenderingContext2D.prototype, xk, (function(hk) {
                return function() {
                  for (var ck = arguments.length, Hk = new Array(ck), Jk = 0; Jk < ck; Jk++) Hk[Jk] = arguments[Jk];
                  return dx(this.canvas, Gk, Qk, !0) || setTimeout((() => {
                    const Gk = eH(Hk, mk, this);
                    kk(this.canvas, {
                      type: ax["2D"],
                      property: xk,
                      args: Gk
                    })
                  }), 0), hk.apply(this, Hk)
                }
              }));
              hk.push(ck)
            } catch {
              const Gk = hx(mk.CanvasRenderingContext2D.prototype, xk, {
                set(mk) {
                  kk(this.canvas, {
                    type: ax["2D"],
                    property: xk,
                    args: [mk],
                    setter: !0
                  })
                }
              });
              hk.push(Gk)
            }
            return () => {
              hk.forEach((kk => kk()))
            }
          }(this.processMutation.bind(this), kk, mk, Gk),
          ck = function(kk, mk, Gk, Qk) {
            const hk = [];
            return "undefined" !== typeof mk.WebGLRenderingContext && hk.push(...gH(mk.WebGLRenderingContext.prototype, ax.WebGL, kk, Gk, Qk, mk)), "undefined" !== typeof mk.WebGL2RenderingContext && hk.push(...gH(mk.WebGL2RenderingContext.prototype, ax.WebGL2, kk, Gk, Qk, mk)), () => {
              hk.forEach((kk => kk()))
            }
          }(this.processMutation.bind(this), kk, mk, Gk);
        this.resetObservers = () => {
          Qk(), hk(), ck()
        }
      }
      startPendingCanvasMutationFlusher() {
        requestAnimationFrame((() => this.flushPendingCanvasMutations()))
      }
      startRAFTimestamping() {
        const kk = mk => {
          this.rafStamps.latestId = mk, requestAnimationFrame(kk)
        };
        requestAnimationFrame(kk)
      }
      flushPendingCanvasMutations() {
        this.pendingCanvasMutations.forEach(((kk, mk) => {
          const Gk = this.mirror.getId(mk);
          this.flushPendingCanvasMutationFor(mk, Gk)
        })), requestAnimationFrame((() => this.flushPendingCanvasMutations()))
      }
      flushPendingCanvasMutationFor(kk, mk) {
        if (this.frozen || this.locked) return;
        const Gk = this.pendingCanvasMutations.get(kk);
        if (!Gk || -1 === mk) return;
        const Qk = Gk.map((kk => {
            const {
              type: mk,
              ...Gk
            } = kk;
            return Gk
          })),
          {
            type: hk
          } = Gk[0];
        this.mutationCb({
          id: mk,
          type: hk,
          commands: Qk
        }), this.pendingCanvasMutations.delete(kk)
      }
    }
    class oH {
      constructor(kk) {
        ck(this, "trackedLinkElements", new WeakSet), ck(this, "mutationCb"), ck(this, "adoptedStyleSheetCb"), ck(this, "styleMirror", new Px), this.mutationCb = kk.mutationCb, this.adoptedStyleSheetCb = kk.adoptedStyleSheetCb
      }
      attachLinkElement(kk, mk) {
        "_cssText" in mk.attributes && this.mutationCb({
          adds: [],
          removes: [],
          texts: [],
          attributes: [{
            id: mk.id,
            attributes: mk.attributes
          }]
        }), this.trackLinkElement(kk)
      }
      trackLinkElement(kk) {
        this.trackedLinkElements.has(kk) || (this.trackedLinkElements.add(kk), this.trackStylesheetInLinkElement(kk))
      }
      adoptStyleSheets(kk, mk) {
        if (0 === kk.length) return;
        const Gk = {
            id: mk,
            styleIds: []
          },
          Qk = [];
        for (const hk of kk) {
          let kk;
          this.styleMirror.has(hk) ? kk = this.styleMirror.getId(hk) : (kk = this.styleMirror.add(hk), Qk.push({
            styleId: kk,
            rules: Array.from(hk.rules || CSSRule, ((kk, mk) => ({
              rule: Lk(kk, hk.href),
              index: mk
            })))
          })), Gk.styleIds.push(kk)
        }
        Qk.length > 0 && (Gk.styles = Qk), this.adoptedStyleSheetCb(Gk)
      }
      reset() {
        this.styleMirror.reset(), this.trackedLinkElements = new WeakSet
      }
      trackStylesheetInLinkElement(kk) {}
    }
    class RH {
      constructor() {
        ck(this, "nodeMap", new WeakMap), ck(this, "active", !1)
      }
      inOtherBuffer(kk, mk) {
        const Gk = this.nodeMap.get(kk);
        return Gk && Array.from(Gk).some((kk => kk !== mk))
      }
      add(kk, mk) {
        this.active || (this.active = !0, requestAnimationFrame((() => {
          this.nodeMap = new WeakMap, this.active = !1
        }))), this.nodeMap.set(kk, (this.nodeMap.get(kk) || new Set).add(mk))
      }
      destroy() {}
    }
    let PH, LH, iH, IH = !1;
    try {
      if (2 !== Array.from([1], (kk => 2 * kk))[0]) {
        const kk = document.createElement("iframe");
        document.body.appendChild(kk), Array.from = (null == (Qk = kk.contentWindow) ? void 0 : Qk.Array.from) || Array.from, document.body.removeChild(kk)
      }
    } catch (nJ) {
      console.debug("Unable to override Array.from", nJ)
    }
    const TH = Ik();

    function vH() {
      let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const {
        emit: mk,
        checkoutEveryNms: Gk,
        checkoutEveryNth: Qk,
        blockClass: hk = "rr-block",
        blockSelector: ck = null,
        ignoreClass: xk = "rr-ignore",
        ignoreSelector: Hk = null,
        maskTextClass: Jk = "rr-mask",
        maskTextSelector: dk = null,
        inlineStylesheet: Zk = !0,
        maskAllInputs: jk,
        maskInputOptions: Mk,
        slimDOMOptions: nk,
        maskInputFn: ek,
        maskTextFn: Xk,
        hooks: Uk,
        packFn: gk,
        sampling: lk = {},
        dataURLOptions: pk = {},
        mousemoveWait: qk,
        recordDOM: Ck = !0,
        recordCanvas: Rk = !1,
        recordCrossOriginIframes: Pk = !1,
        recordAfter: Lk = ("DOMContentLoaded" === kk.recordAfter ? kk.recordAfter : "load"),
        userTriggeredOnInput: Ik = !1,
        collectFonts: Tk = !1,
        inlineImages: vk = !1,
        plugins: Sk,
        keepIframeSrcFn: uk = () => !1,
        ignoreCSSAttributes: Dk = new Set([]),
        errorHandler: ak
      } = kk;
      Nx = ak;
      const wk = !Pk || window.parent === window;
      let Ek = !1;
      if (!wk) try {
        window.parent.document && (Ek = !1)
      } catch (Fk) {
        Ek = !0
      }
      if (wk && !mk) throw new Error("emit function is required");
      if (!wk && !Ek) return () => {};
      void 0 !== qk && void 0 === lk.mousemove && (lk.mousemove = qk), TH.reset();
      const Yk = !0 === jk ? {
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
        } : void 0 !== Mk ? Mk : {
          password: !0
        },
        Ok = Jm(nk);
      let Kk;
      ex();
      let bk = 0;
      const tk = kk => {
        for (const mk of Sk || []) mk.eventProcessor && (kk = mk.eventProcessor(kk));
        return gk && !Ek && (kk = gk(kk)), kk
      };
      PH = (kk, hk) => {
        var ck;
        const xk = kk;
        if (xk.timestamp = fc(), !(null == (ck = Vx[0]) ? void 0 : ck.isFrozen()) || xk.type === vx.FullSnapshot || xk.type === vx.IncrementalSnapshot && xk.data.source === Sx.Mutation || Vx.forEach((kk => kk.unfreeze())), wk) null == mk || mk(tk(xk), hk);
        else if (Ek) {
          const kk = {
            type: "rrweb",
            event: tk(xk),
            origin: window.location.origin,
            isCheckout: hk
          };
          window.parent.postMessage(kk, "*")
        }
        if (xk.type === vx.FullSnapshot) Kk = xk, bk = 0;
        else if (xk.type === vx.IncrementalSnapshot) {
          if (xk.data.source === Sx.Mutation && xk.data.isAttachIframe) return;
          bk++;
          const kk = Qk && bk >= Qk,
            mk = Gk && xk.timestamp - Kk.timestamp > Gk;
          (kk || mk) && LH(!0)
        }
      };
      const Bk = kk => {
          PH({
            type: vx.IncrementalSnapshot,
            data: {
              source: Sx.Mutation,
              ...kk
            }
          })
        },
        Nk = kk => PH({
          type: vx.IncrementalSnapshot,
          data: {
            source: Sx.Scroll,
            ...kk
          }
        }),
        Wk = kk => PH({
          type: vx.IncrementalSnapshot,
          data: {
            source: Sx.CanvasMutation,
            ...kk
          }
        }),
        Vk = new oH({
          mutationCb: Bk,
          adoptedStyleSheetCb: kk => PH({
            type: vx.IncrementalSnapshot,
            data: {
              source: Sx.AdoptedStyleSheet,
              ...kk
            }
          })
        }),
        zk = new xH({
          mirror: TH,
          mutationCb: Bk,
          stylesheetManager: Vk,
          recordCrossOriginIframes: Pk,
          wrappedEmit: PH
        });
      for (const ik of Sk || []) ik.getMirror && ik.getMirror({
        nodeMirror: TH,
        crossOriginIframeMirror: zk.crossOriginIframeMirror,
        crossOriginIframeStyleMirror: zk.crossOriginIframeStyleMirror
      });
      const Ak = new RH;
      iH = new CH({
        recordCanvas: Rk,
        mutationCb: Wk,
        win: window,
        blockClass: hk,
        blockSelector: ck,
        mirror: TH,
        sampling: lk.canvas,
        dataURLOptions: pk
      });
      const yk = new HH({
        mutationCb: Bk,
        scrollCb: Nk,
        bypassOptions: {
          blockClass: hk,
          blockSelector: ck,
          maskTextClass: Jk,
          maskTextSelector: dk,
          inlineStylesheet: Zk,
          maskInputOptions: Yk,
          dataURLOptions: pk,
          maskTextFn: Xk,
          maskInputFn: ek,
          recordCanvas: Rk,
          inlineImages: vk,
          sampling: lk,
          slimDOMOptions: Ok,
          iframeManager: zk,
          stylesheetManager: Vk,
          canvasManager: iH,
          keepIframeSrcFn: uk,
          processedNodeManager: Ak
        },
        mirror: TH
      });
      LH = function() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (!Ck) return;
        PH({
          type: vx.Meta,
          data: {
            href: window.location.href,
            width: Hx(),
            height: xx()
          }
        }, kk), Vk.reset(), yk.init(), Vx.forEach((kk => kk.lock()));
        const mk = function(kk, mk) {
          const {
            mirror: Gk = new ik,
            blockClass: Qk = "rr-block",
            blockSelector: hk = null,
            maskTextClass: ck = "rr-mask",
            maskTextSelector: xk = null,
            inlineStylesheet: Hk = !0,
            inlineImages: Jk = !1,
            recordCanvas: dk = !1,
            maskAllInputs: Zk = !1,
            maskTextFn: jk,
            maskInputFn: Mk,
            slimDOM: nk = !1,
            dataURLOptions: ek,
            preserveWhiteSpace: Xk,
            onSerialize: Uk,
            onIframeLoad: gk,
            iframeLoadTimeout: lk,
            onStylesheetLoad: pk,
            stylesheetLoadTimeout: qk,
            keepIframeSrcFn: Ck = () => !1
          } = mk;
          return dm(kk, {
            doc: kk,
            mirror: Gk,
            blockClass: Qk,
            blockSelector: hk,
            maskTextClass: ck,
            maskTextSelector: xk,
            skipChild: !1,
            inlineStylesheet: Hk,
            maskInputOptions: !0 === Zk ? {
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
            } : !1 === Zk ? {
              password: !0
            } : Zk,
            maskTextFn: jk,
            maskInputFn: Mk,
            slimDOMOptions: Jm(nk),
            dataURLOptions: ek,
            inlineImages: Jk,
            recordCanvas: dk,
            preserveWhiteSpace: Xk,
            onSerialize: Uk,
            onIframeLoad: gk,
            iframeLoadTimeout: lk,
            onStylesheetLoad: pk,
            stylesheetLoadTimeout: qk,
            keepIframeSrcFn: Ck,
            newlyAddedElement: !1
          })
        }(document, {
          mirror: TH,
          blockClass: hk,
          blockSelector: ck,
          maskTextClass: Jk,
          maskTextSelector: dk,
          inlineStylesheet: Zk,
          maskAllInputs: Yk,
          maskTextFn: Xk,
          maskInputFn: ek,
          slimDOM: Ok,
          dataURLOptions: pk,
          recordCanvas: Rk,
          inlineImages: vk,
          onSerialize: kk => {
            gx(kk, TH) && zk.addIframe(kk), lx(kk, TH) && Vk.trackLinkElement(kk), qx(kk) && yk.addShadowRoot(sc.shadowRoot(kk), document)
          },
          onIframeLoad: (kk, mk) => {
            zk.attachIframe(kk, mk), yk.observeAttachShadow(kk)
          },
          onStylesheetLoad: (kk, mk) => {
            Vk.attachLinkElement(kk, mk)
          },
          keepIframeSrcFn: uk
        });
        if (!mk) return console.warn("Failed to snapshot the document");
        PH({
          type: vx.FullSnapshot,
          data: {
            node: mk,
            initialOffset: cx(window)
          }
        }, kk), Vx.forEach((kk => kk.unlock())), document.adoptedStyleSheets && document.adoptedStyleSheets.length > 0 && Vk.adoptStyleSheets(document.adoptedStyleSheets, TH.getId(document))
      };
      try {
        const kk = [],
          mk = kk => {
            var mk;
            return Wx(GH)({
              mutationCb: Bk,
              mousemoveCb: (kk, mk) => PH({
                type: vx.IncrementalSnapshot,
                data: {
                  source: mk,
                  positions: kk
                }
              }),
              mouseInteractionCb: kk => PH({
                type: vx.IncrementalSnapshot,
                data: {
                  source: Sx.MouseInteraction,
                  ...kk
                }
              }),
              scrollCb: Nk,
              viewportResizeCb: kk => PH({
                type: vx.IncrementalSnapshot,
                data: {
                  source: Sx.ViewportResize,
                  ...kk
                }
              }),
              inputCb: kk => PH({
                type: vx.IncrementalSnapshot,
                data: {
                  source: Sx.Input,
                  ...kk
                }
              }),
              mediaInteractionCb: kk => PH({
                type: vx.IncrementalSnapshot,
                data: {
                  source: Sx.MediaInteraction,
                  ...kk
                }
              }),
              styleSheetRuleCb: kk => PH({
                type: vx.IncrementalSnapshot,
                data: {
                  source: Sx.StyleSheetRule,
                  ...kk
                }
              }),
              styleDeclarationCb: kk => PH({
                type: vx.IncrementalSnapshot,
                data: {
                  source: Sx.StyleDeclaration,
                  ...kk
                }
              }),
              canvasMutationCb: Wk,
              fontCb: kk => PH({
                type: vx.IncrementalSnapshot,
                data: {
                  source: Sx.Font,
                  ...kk
                }
              }),
              selectionCb: kk => {
                PH({
                  type: vx.IncrementalSnapshot,
                  data: {
                    source: Sx.Selection,
                    ...kk
                  }
                })
              },
              customElementCb: kk => {
                PH({
                  type: vx.IncrementalSnapshot,
                  data: {
                    source: Sx.CustomElement,
                    ...kk
                  }
                })
              },
              blockClass: hk,
              ignoreClass: xk,
              ignoreSelector: Hk,
              maskTextClass: Jk,
              maskTextSelector: dk,
              maskInputOptions: Yk,
              inlineStylesheet: Zk,
              sampling: lk,
              recordDOM: Ck,
              recordCanvas: Rk,
              inlineImages: vk,
              userTriggeredOnInput: Ik,
              collectFonts: Tk,
              doc: kk,
              maskInputFn: ek,
              maskTextFn: Xk,
              keepIframeSrcFn: uk,
              blockSelector: ck,
              slimDOMOptions: Ok,
              dataURLOptions: pk,
              mirror: TH,
              iframeManager: zk,
              stylesheetManager: Vk,
              shadowDomManager: yk,
              processedNodeManager: Ak,
              canvasManager: iH,
              ignoreCSSAttributes: Dk,
              plugins: (null == (mk = null == Sk ? void 0 : Sk.filter((kk => kk.observer))) ? void 0 : mk.map((kk => ({
                observer: kk.observer,
                options: kk.options,
                callback: mk => PH({
                  type: vx.Plugin,
                  data: {
                    plugin: kk.name,
                    payload: mk
                  }
                })
              })))) || []
            }, Uk)
          };
        zk.addLoadListener((Gk => {
          try {
            kk.push(mk(Gk.contentDocument))
          } catch (Qk) {
            console.warn(Qk)
          }
        }));
        const Gk = () => {
          LH(), kk.push(mk(document)), IH = !0
        };
        return ["interactive", "complete"].includes(document.readyState) ? Gk() : (kk.push(kx("DOMContentLoaded", (() => {
          PH({
            type: vx.DomContentLoaded,
            data: {}
          }), "DOMContentLoaded" === Lk && Gk()
        }))), kk.push(kx("load", (() => {
          PH({
            type: vx.Load,
            data: {}
          }), "load" === Lk && Gk()
        }), window))), () => {
          kk.forEach((kk => {
            try {
              kk()
            } catch (mk) {
              String(mk).toLowerCase().includes("cross-origin") || console.warn(mk)
            }
          })), Ak.destroy(), IH = !1, Nx = void 0
        }
      } catch (fk) {
        console.warn(fk)
      }
    }

    function SH() {
      let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window,
        mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : document;
      if ("scrollBehavior" in mk.documentElement.style && !0 !== kk.__forceSmoothScrollPolyfill__) return;
      const Gk = kk.HTMLElement || kk.Element,
        Qk = {
          scroll: kk.scroll || kk.scrollTo,
          scrollBy: kk.scrollBy,
          elementScroll: Gk.prototype.scroll || Hk,
          scrollIntoView: Gk.prototype.scrollIntoView
        },
        hk = kk.performance && kk.performance.now ? kk.performance.now.bind(kk.performance) : Date.now;
      const ck = (xk = kk.navigator.userAgent, new RegExp(["MSIE ", "Trident/", "Edge/"].join("|")).test(xk) ? 1 : 0);
      var xk;

      function Hk(kk, mk) {
        this.scrollLeft = kk, this.scrollTop = mk
      }

      function Jk(kk) {
        if (null === kk || "object" !== typeof kk || void 0 === kk.behavior || "auto" === kk.behavior || "instant" === kk.behavior) return !0;
        if ("object" === typeof kk && "smooth" === kk.behavior) return !1;
        throw new TypeError("behavior member of ScrollOptions " + kk.behavior + " is not a valid value for enumeration ScrollBehavior.")
      }

      function dk(kk, mk) {
        return "Y" === mk ? kk.clientHeight + ck < kk.scrollHeight : "X" === mk ? kk.clientWidth + ck < kk.scrollWidth : void 0
      }

      function Zk(mk, Gk) {
        const Qk = kk.getComputedStyle(mk, null)["overflow" + Gk];
        return "auto" === Qk || "scroll" === Qk
      }

      function jk(kk) {
        const mk = dk(kk, "Y") && Zk(kk, "Y"),
          Gk = dk(kk, "X") && Zk(kk, "X");
        return mk || Gk
      }

      function Mk(mk) {
        let Gk, Qk, ck, xk = (hk() - mk.startTime) / 468;
        var Hk;
        xk = xk > 1 ? 1 : xk, Hk = xk, Gk = .5 * (1 - Math.cos(Math.PI * Hk)), Qk = mk.startX + (mk.x - mk.startX) * Gk, ck = mk.startY + (mk.y - mk.startY) * Gk, mk.method.call(mk.scrollable, Qk, ck), Qk === mk.x && ck === mk.y || kk.requestAnimationFrame(Mk.bind(kk, mk))
      }

      function nk(Gk, ck, xk) {
        let Jk, dk, Zk, jk;
        const nk = hk();
        Gk === mk.body ? (Jk = kk, dk = kk.scrollX || kk.pageXOffset, Zk = kk.scrollY || kk.pageYOffset, jk = Qk.scroll) : (Jk = Gk, dk = Gk.scrollLeft, Zk = Gk.scrollTop, jk = Hk), Mk({
          scrollable: Jk,
          method: jk,
          startTime: nk,
          startX: dk,
          startY: Zk,
          x: ck,
          y: xk
        })
      }
      kk.scroll = kk.scrollTo = function() {
        void 0 !== arguments[0] && (!0 !== Jk(arguments[0]) ? nk.call(kk, mk.body, void 0 !== arguments[0].left ? ~~arguments[0].left : kk.scrollX || kk.pageXOffset, void 0 !== arguments[0].top ? ~~arguments[0].top : kk.scrollY || kk.pageYOffset) : Qk.scroll.call(kk, void 0 !== arguments[0].left ? arguments[0].left : "object" !== typeof arguments[0] ? arguments[0] : kk.scrollX || kk.pageXOffset, void 0 !== arguments[0].top ? arguments[0].top : void 0 !== arguments[1] ? arguments[1] : kk.scrollY || kk.pageYOffset))
      }, kk.scrollBy = function() {
        void 0 !== arguments[0] && (Jk(arguments[0]) ? Qk.scrollBy.call(kk, void 0 !== arguments[0].left ? arguments[0].left : "object" !== typeof arguments[0] ? arguments[0] : 0, void 0 !== arguments[0].top ? arguments[0].top : void 0 !== arguments[1] ? arguments[1] : 0) : nk.call(kk, mk.body, ~~arguments[0].left + (kk.scrollX || kk.pageXOffset), ~~arguments[0].top + (kk.scrollY || kk.pageYOffset)))
      }, Gk.prototype.scroll = Gk.prototype.scrollTo = function() {
        if (void 0 === arguments[0]) return;
        if (!0 === Jk(arguments[0])) {
          if ("number" === typeof arguments[0] && void 0 === arguments[1]) throw new SyntaxError("Value could not be converted");
          return void Qk.elementScroll.call(this, void 0 !== arguments[0].left ? ~~arguments[0].left : "object" !== typeof arguments[0] ? ~~arguments[0] : this.scrollLeft, void 0 !== arguments[0].top ? ~~arguments[0].top : void 0 !== arguments[1] ? ~~arguments[1] : this.scrollTop)
        }
        const kk = arguments[0].left,
          mk = arguments[0].top;
        nk.call(this, this, "undefined" === typeof kk ? this.scrollLeft : ~~kk, "undefined" === typeof mk ? this.scrollTop : ~~mk)
      }, Gk.prototype.scrollBy = function() {
        void 0 !== arguments[0] && (!0 !== Jk(arguments[0]) ? this.scroll({
          left: ~~arguments[0].left + this.scrollLeft,
          top: ~~arguments[0].top + this.scrollTop,
          behavior: arguments[0].behavior
        }) : Qk.elementScroll.call(this, void 0 !== arguments[0].left ? ~~arguments[0].left + this.scrollLeft : ~~arguments[0] + this.scrollLeft, void 0 !== arguments[0].top ? ~~arguments[0].top + this.scrollTop : ~~arguments[1] + this.scrollTop))
      }, Gk.prototype.scrollIntoView = function() {
        if (!0 === Jk(arguments[0])) return void Qk.scrollIntoView.call(this, void 0 === arguments[0] || arguments[0]);
        const Gk = function(kk) {
            for (; kk !== mk.body && !1 === jk(kk);) kk = kk.parentNode || kk.host;
            return kk
          }(this),
          hk = Gk.getBoundingClientRect(),
          ck = this.getBoundingClientRect();
        Gk !== mk.body ? (nk.call(this, Gk, Gk.scrollLeft + ck.left - hk.left, Gk.scrollTop + ck.top - hk.top), "fixed" !== kk.getComputedStyle(Gk).position && kk.scrollBy({
          left: hk.left,
          top: hk.top,
          behavior: "smooth"
        })) : kk.scrollBy({
          left: ck.left,
          top: ck.top,
          behavior: "smooth"
        })
      }
    }
    vH.addCustomEvent = (kk, mk) => {
      if (!IH) throw new Error("please add custom event after start recording");
      PH({
        type: vx.Custom,
        data: {
          tag: kk,
          payload: mk
        }
      })
    }, vH.freezePage = () => {
      Vx.forEach((kk => kk.freeze()))
    }, vH.takeFullSnapshot = kk => {
      if (!IH) throw new Error("please take full snapshot after start recording");
      LH(kk)
    }, vH.mirror = TH;
    class uH {
      constructor() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
          mk = arguments.length > 1 ? arguments[1] : void 0;
        ck(this, "timeOffset", 0), ck(this, "speed"), ck(this, "actions"), ck(this, "raf", null), ck(this, "lastTimestamp"), this.actions = kk, this.speed = mk.speed
      }
      addAction(kk) {
        const mk = !0 === this.raf;
        if (!this.actions.length || this.actions[this.actions.length - 1].delay <= kk.delay) this.actions.push(kk);
        else {
          const mk = this.findActionIndex(kk);
          this.actions.splice(mk, 0, kk)
        }
        mk && (this.raf = requestAnimationFrame(this.rafCheck.bind(this)))
      }
      start() {
        this.timeOffset = 0, this.lastTimestamp = performance.now(), this.raf = requestAnimationFrame(this.rafCheck.bind(this))
      }
      updateLiveTime() {
        !0 === this.raf && this.rafCheck()
      }
      rafCheck() {
        const kk = performance.now();
        for (this.timeOffset += (kk - this.lastTimestamp) * this.speed, this.lastTimestamp = kk; this.actions.length;) {
          const kk = this.actions[0];
          if (!(this.timeOffset >= kk.delay)) break;
          this.actions.shift(), kk.doAction()
        }
        this.actions.length > 0 ? this.raf = requestAnimationFrame(this.rafCheck.bind(this)) : this.raf = !0
      }
      clear() {
        this.raf && (!0 !== this.raf && cancelAnimationFrame(this.raf), this.raf = null), this.actions.length = 0
      }
      setSpeed(kk) {
        this.speed = kk
      }
      isActive() {
        return null !== this.raf
      }
      findActionIndex(kk) {
        let mk = 0,
          Gk = this.actions.length - 1;
        for (; mk <= Gk;) {
          const Qk = Math.floor((mk + Gk) / 2);
          if (this.actions[Qk].delay < kk.delay) mk = Qk + 1;
          else {
            if (!(this.actions[Qk].delay > kk.delay)) return Qk + 1;
            Gk = Qk - 1
          }
        }
        return mk
      }
    }

    function DH(kk, mk) {
      if (kk.type === vx.IncrementalSnapshot && kk.data.source === Sx.MouseMove && kk.data.positions && kk.data.positions.length) {
        const Gk = kk.data.positions[0].timeOffset,
          Qk = kk.timestamp + Gk;
        return kk.delay = Qk - mk, Qk - mk
      }
      return kk.delay = kk.timestamp - mk, kk.delay
    }

    function aH(kk, mk) {
      var Gk = "function" == typeof Symbol && kk[Symbol.iterator];
      if (!Gk) return kk;
      var Qk, hk, ck = Gk.call(kk),
        xk = [];
      try {
        for (;
          (void 0 === mk || mk-- > 0) && !(Qk = ck.next()).done;) xk.push(Qk.value)
      } catch (Hk) {
        hk = {
          error: Hk
        }
      } finally {
        try {
          Qk && !Qk.done && (Gk = ck.return) && Gk.call(ck)
        } finally {
          if (hk) throw hk.error
        }
      }
      return xk
    }
    var wH, EH;
    (EH = wH || (wH = {}))[EH.NotStarted = 0] = "NotStarted", EH[EH.Running = 1] = "Running", EH[EH.Stopped = 2] = "Stopped";
    var YH = {
      type: "xstate.init"
    };

    function OH(kk) {
      return void 0 === kk ? [] : [].concat(kk)
    }

    function KH(kk) {
      return {
        type: "xstate.assign",
        assignment: kk
      }
    }

    function bH(kk, mk) {
      return "string" == typeof(kk = "string" == typeof kk && mk && mk[kk] ? mk[kk] : kk) ? {
        type: kk
      } : "function" == typeof kk ? {
        type: kk.name,
        exec: kk
      } : kk
    }

    function tH(kk) {
      return function(mk) {
        return kk === mk
      }
    }

    function BH(kk) {
      return "string" == typeof kk ? {
        type: kk
      } : kk
    }

    function NH(kk, mk) {
      return {
        value: kk,
        context: mk,
        actions: [],
        changed: !1,
        matches: tH(kk)
      }
    }

    function WH(kk, mk, Gk) {
      var Qk = mk,
        hk = !1;
      return [kk.filter((function(kk) {
        if ("xstate.assign" === kk.type) {
          hk = !0;
          var mk = Object.assign({}, Qk);
          return "function" == typeof kk.assignment ? mk = kk.assignment(Qk, Gk) : Object.keys(kk.assignment).forEach((function(hk) {
            mk[hk] = "function" == typeof kk.assignment[hk] ? kk.assignment[hk](Qk, Gk) : kk.assignment[hk]
          })), Qk = mk, !1
        }
        return !0
      })), Qk, hk]
    }

    function VH(kk, mk) {
      void 0 === mk && (mk = {});
      var Gk = aH(WH(OH(kk.states[kk.initial].entry).map((function(kk) {
          return bH(kk, mk.actions)
        })), kk.context, YH), 2),
        Qk = Gk[0],
        hk = Gk[1],
        ck = {
          config: kk,
          _options: mk,
          initialState: {
            value: kk.initial,
            actions: Qk,
            context: hk,
            matches: tH(kk.initial)
          },
          transition: function(mk, Gk) {
            var Qk, hk, xk = "string" == typeof mk ? {
                value: mk,
                context: kk.context
              } : mk,
              Hk = xk.value,
              Jk = xk.context,
              dk = BH(Gk),
              Zk = kk.states[Hk];
            if (Zk.on) {
              var jk = OH(Zk.on[dk.type]);
              try {
                for (var Mk = function(kk) {
                    var mk = "function" == typeof Symbol && Symbol.iterator,
                      Gk = mk && kk[mk],
                      Qk = 0;
                    if (Gk) return Gk.call(kk);
                    if (kk && "number" == typeof kk.length) return {
                      next: function() {
                        return kk && Qk >= kk.length && (kk = void 0), {
                          value: kk && kk[Qk++],
                          done: !kk
                        }
                      }
                    };
                    throw new TypeError(mk ? "Object is not iterable." : "Symbol.iterator is not defined.")
                  }(jk), nk = Mk.next(); !nk.done; nk = Mk.next()) {
                  var ek = nk.value;
                  if (void 0 === ek) return NH(Hk, Jk);
                  var Xk = "string" == typeof ek ? {
                      target: ek
                    } : ek,
                    Uk = Xk.target,
                    gk = Xk.actions,
                    lk = void 0 === gk ? [] : gk,
                    pk = Xk.cond,
                    qk = void 0 === pk ? function() {
                      return !0
                    } : pk,
                    Ck = void 0 === Uk,
                    Rk = null != Uk ? Uk : Hk,
                    Pk = kk.states[Rk];
                  if (qk(Jk, dk)) {
                    var Lk = aH(WH((Ck ? OH(lk) : [].concat(Zk.exit, lk, Pk.entry).filter((function(kk) {
                        return kk
                      }))).map((function(kk) {
                        return bH(kk, ck._options.actions)
                      })), Jk, dk), 3),
                      ik = Lk[0],
                      Ik = Lk[1],
                      Tk = Lk[2],
                      vk = null != Uk ? Uk : Hk;
                    return {
                      value: vk,
                      context: Ik,
                      actions: ik,
                      changed: Uk !== Hk || ik.length > 0 || Tk,
                      matches: tH(vk)
                    }
                  }
                }
              } catch (EH) {
                Qk = {
                  error: EH
                }
              } finally {
                try {
                  nk && !nk.done && (hk = Mk.return) && hk.call(Mk)
                } finally {
                  if (Qk) throw Qk.error
                }
              }
            }
            return NH(Hk, Jk)
          }
        };
      return ck
    }
    var zH = function(kk, mk) {
      return kk.actions.forEach((function(Gk) {
        var Qk = Gk.exec;
        return Qk && Qk(kk.context, mk)
      }))
    };

    function AH(kk) {
      var mk = kk.initialState,
        Gk = wH.NotStarted,
        Qk = new Set,
        hk = {
          _machine: kk,
          send: function(hk) {
            Gk === wH.Running && (mk = kk.transition(mk, hk), zH(mk, BH(hk)), Qk.forEach((function(kk) {
              return kk(mk)
            })))
          },
          subscribe: function(kk) {
            return Qk.add(kk), kk(mk), {
              unsubscribe: function() {
                return Qk.delete(kk)
              }
            }
          },
          start: function(Qk) {
            if (Qk) {
              var ck = "object" == typeof Qk ? Qk : {
                context: kk.config.context,
                value: Qk
              };
              mk = {
                value: ck.value,
                actions: [],
                context: ck.context,
                matches: tH(ck.value)
              }
            }
            return Gk = wH.Running, zH(mk, YH), hk
          },
          stop: function() {
            return Gk = wH.Stopped, Qk.clear(), hk
          },
          get state() {
            return mk
          },
          get status() {
            return Gk
          }
        };
      return hk
    }

    function yH(kk, mk) {
      let {
        getCastFn: Gk,
        applyEventsSynchronously: Qk,
        emitter: hk
      } = mk;
      return AH(VH({
        id: "player",
        context: kk,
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
          castEvent: KH({
            lastPlayedEvent: (kk, mk) => "CAST_EVENT" === mk.type ? mk.payload.event : kk.lastPlayedEvent
          }),
          recordTimeOffset: KH(((kk, mk) => {
            let Gk = kk.timeOffset;
            return "payload" in mk && "timeOffset" in mk.payload && (Gk = mk.payload.timeOffset), {
              ...kk,
              timeOffset: Gk,
              baselineTime: kk.events[0].timestamp + Gk
            }
          })),
          play(kk) {
            var mk;
            const {
              timer: ck,
              events: xk,
              baselineTime: Hk,
              lastPlayedEvent: Jk
            } = kk;
            ck.clear();
            for (const Gk of xk) DH(Gk, Hk);
            const dk = function(kk, mk) {
              for (let Gk = kk.length - 1; Gk >= 0; Gk--) {
                const Qk = kk[Gk];
                if (Qk.type === vx.Meta && Qk.timestamp <= mk) return kk.slice(Gk)
              }
              return kk
            }(xk, Hk);
            let Zk = null == Jk ? void 0 : Jk.timestamp;
            (null == Jk ? void 0 : Jk.type) === vx.IncrementalSnapshot && Jk.data.source === Sx.MouseMove && (Zk = Jk.timestamp + (null == (mk = Jk.data.positions[0]) ? void 0 : mk.timeOffset)), Hk < (Zk || 0) && hk.emit(Ex.PlayBack);
            const jk = new Array;
            for (const Qk of dk)
              if (!(Zk && Zk < Hk && (Qk.timestamp <= Zk || Qk === Jk)))
                if (Qk.timestamp < Hk) jk.push(Qk);
                else {
                  const kk = Gk(Qk, !1);
                  ck.addAction({
                    doAction: () => {
                      kk()
                    },
                    delay: Qk.delay
                  })
                } Qk(jk), hk.emit(Ex.Flush), ck.start()
          },
          pause(kk) {
            kk.timer.clear()
          },
          resetLastPlayedEvent: KH((kk => ({
            ...kk,
            lastPlayedEvent: null
          }))),
          startLive: KH({
            baselineTime: (kk, mk) => (kk.timer.start(), "TO_LIVE" === mk.type && mk.payload.baselineTime ? mk.payload.baselineTime : Date.now())
          }),
          addEvent: KH(((kk, mk) => {
            const {
              baselineTime: Qk,
              timer: hk,
              events: ck
            } = kk;
            if ("ADD_EVENT" === mk.type) {
              const {
                event: kk
              } = mk.payload;
              DH(kk, Qk);
              let xk = ck.length - 1;
              if (!ck[xk] || ck[xk].timestamp <= kk.timestamp) ck.push(kk);
              else {
                let mk = -1,
                  Gk = 0;
                for (; Gk <= xk;) {
                  const mk = Math.floor((Gk + xk) / 2);
                  ck[mk].timestamp <= kk.timestamp ? Gk = mk + 1 : xk = mk - 1
                } - 1 === mk && (mk = Gk), ck.splice(mk, 0, kk)
              }
              const Hk = kk.timestamp < Qk,
                Jk = Gk(kk, Hk);
              Hk ? Jk() : hk.isActive() && hk.addAction({
                doAction: () => {
                  Jk()
                },
                delay: kk.delay
              })
            }
            return {
              ...kk,
              events: ck
            }
          }))
        }
      }))
    }
    const FH = new Map;

    function fH(kk, mk) {
      let Gk = FH.get(kk);
      return Gk || (Gk = new Map, FH.set(kk, Gk)), Gk.has(mk) || Gk.set(mk, []), Gk.get(mk)
    }

    function rH(kk, mk, Gk) {
      return async Qk => {
        if (Qk && "object" === typeof Qk && "rr_type" in Qk) {
          if (Gk && (Gk.isUnchanged = !1), "ImageBitmap" === Qk.rr_type && "args" in Qk) {
            const hk = await rH(kk, mk, Gk)(Qk.args);
            return await createImageBitmap.apply(null, hk)
          }
          if ("index" in Qk) {
            if (Gk || null === mk) return Qk;
            const {
              rr_type: kk,
              index: hk
            } = Qk;
            return fH(mk, kk)[hk]
          }
          if ("args" in Qk) {
            const {
              rr_type: hk,
              args: ck
            } = Qk;
            return new(0, window[hk])(...await Promise.all(ck.map(rH(kk, mk, Gk))))
          }
          if ("base64" in Qk) return function(kk) {
            var mk, Gk, Qk, hk, ck, xk = .75 * kk.length,
              Hk = kk.length,
              Jk = 0;
            "=" === kk[kk.length - 1] && (xk--, "=" === kk[kk.length - 2] && xk--);
            var dk = new ArrayBuffer(xk),
              Zk = new Uint8Array(dk);
            for (mk = 0; mk < Hk; mk += 4) Gk = dH[kk.charCodeAt(mk)], Qk = dH[kk.charCodeAt(mk + 1)], hk = dH[kk.charCodeAt(mk + 2)], ck = dH[kk.charCodeAt(mk + 3)], Zk[Jk++] = Gk << 2 | Qk >> 4, Zk[Jk++] = (15 & Qk) << 4 | hk >> 2, Zk[Jk++] = (3 & hk) << 6 | 63 & ck;
            return dk
          }(Qk.base64);
          if ("src" in Qk) {
            const mk = kk.get(Qk.src);
            if (mk) return mk;
            {
              const mk = new Image;
              return mk.src = Qk.src, kk.set(Qk.src, mk), mk
            }
          }
          if ("data" in Qk && "Blob" === Qk.rr_type) {
            const hk = await Promise.all(Qk.data.map(rH(kk, mk, Gk)));
            return new Blob(hk, {
              type: Qk.type
            })
          }
        } else if (Array.isArray(Qk)) {
          return await Promise.all(Qk.map(rH(kk, mk, Gk)))
        }
        return Qk
      }
    }
    const sH = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject"];
    async function kJ(kk) {
      let {
        mutation: mk,
        target: Gk,
        type: Qk,
        imageMap: hk,
        errorHandler: ck
      } = kk;
      try {
        const kk = function(kk, mk) {
          try {
            return mk === ax.WebGL ? kk.getContext("webgl") || kk.getContext("experimental-webgl") : kk.getContext("webgl2")
          } catch (Gk) {
            return null
          }
        }(Gk, Qk);
        if (!kk) return;
        if (mk.setter) return void(kk[mk.property] = mk.args[0]);
        const ck = kk[mk.property],
          xk = await Promise.all(mk.args.map(rH(hk, kk)));
        ! function(kk, mk) {
          if (!(null == mk ? void 0 : mk.constructor)) return;
          const {
            name: Gk
          } = mk.constructor;
          if (!sH.includes(Gk)) return;
          const Qk = fH(kk, Gk);
          Qk.includes(mk) || Qk.push(mk)
        }(kk, ck.apply(kk, xk))
      } catch (xk) {
        ck(mk, xk)
      }
    }
    async function mJ(kk) {
      let {
        event: mk,
        mutation: Gk,
        target: Qk,
        imageMap: hk,
        canvasEventMap: ck,
        errorHandler: xk
      } = kk;
      try {
        const kk = ck.get(mk) || Gk,
          Hk = "commands" in kk ? kk.commands : [kk];
        if ([ax.WebGL, ax.WebGL2].includes(Gk.type)) {
          for (let kk = 0; kk < Hk.length; kk++) {
            const mk = Hk[kk];
            await kJ({
              mutation: mk,
              type: Gk.type,
              target: Qk,
              imageMap: hk,
              errorHandler: xk
            })
          }
          return
        }
        await async function(kk) {
          let {
            event: mk,
            mutations: Gk,
            target: Qk,
            imageMap: hk,
            errorHandler: ck
          } = kk;
          const xk = Qk.getContext("2d");
          if (!xk) return void ck(Gk[0], new Error("Canvas context is null"));
          const Hk = Gk.map((async kk => Promise.all(kk.args.map(rH(hk, xk)))));
          (await Promise.all(Hk)).forEach(((kk, Qk) => {
            const Hk = Gk[Qk];
            try {
              if (Hk.setter) return void(xk[Hk.property] = Hk.args[0]);
              const Gk = xk[Hk.property];
              "drawImage" === Hk.property && "string" === typeof Hk.args[0] ? (hk.get(mk), Gk.apply(xk, Hk.args)) : Gk.apply(xk, kk)
            } catch (Jk) {
              ck(Hk, Jk)
            }
          }))
        }({
          event: mk,
          mutations: Hk,
          target: Qk,
          imageMap: hk,
          errorHandler: xk
        })
      } catch (Hk) {
        xk(Gk, Hk)
      }
    }
    class GJ {
      constructor(kk) {
        ck(this, "mediaMap", new Map), ck(this, "warn"), ck(this, "service"), ck(this, "speedService"), ck(this, "emitter"), ck(this, "getCurrentTime"), ck(this, "metadataCallbackMap", new Map), this.warn = kk.warn, this.service = kk.service, this.speedService = kk.speedService, this.emitter = kk.emitter, this.getCurrentTime = kk.getCurrentTime, this.emitter.on(Ex.Start, this.start.bind(this)), this.emitter.on(Ex.SkipStart, this.start.bind(this)), this.emitter.on(Ex.Pause, this.pause.bind(this)), this.emitter.on(Ex.Finish, this.pause.bind(this)), this.speedService.subscribe((() => {
          this.syncAllMediaElements()
        }))
      }
      syncAllMediaElements() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          pause: !1
        };
        this.mediaMap.forEach(((mk, Gk) => {
          this.syncTargetWithState(Gk), kk.pause && Gk.pause()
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
      seekTo(kk) {
        let {
          time: mk,
          target: Gk,
          mediaState: Qk
        } = kk;
        if (Qk.isPlaying) {
          const kk = (mk - Qk.lastInteractionTimeOffset) / 1e3 * Qk.playbackRate,
            hk = "duration" in Gk && Gk.duration;
          if (Number.isNaN(hk)) return void this.waitForMetadata(Gk);
          let ck = Qk.currentTimeAtLastInteraction + kk;
          Gk.loop && !1 !== hk && (ck %= hk), Gk.currentTime = ck
        } else Gk.pause(), Gk.currentTime = Qk.currentTimeAtLastInteraction
      }
      waitForMetadata(kk) {
        if (this.metadataCallbackMap.has(kk)) return;
        if (!("addEventListener" in kk)) return;
        const mk = () => {
          this.metadataCallbackMap.delete(kk);
          const mk = this.mediaMap.get(kk);
          mk && this.seekTo({
            time: this.getCurrentTime(),
            target: kk,
            mediaState: mk
          })
        };
        this.metadataCallbackMap.set(kk, mk), kk.addEventListener("loadedmetadata", mk, {
          once: !0
        })
      }
      getMediaStateFromMutation(kk) {
        let {
          target: mk,
          timeOffset: Gk,
          mutation: Qk
        } = kk;
        const hk = this.mediaMap.get(mk),
          {
            type: ck,
            playbackRate: xk,
            currentTime: Hk,
            muted: Jk,
            volume: dk,
            loop: Zk
          } = Qk;
        return {
          isPlaying: ck === wx.Play || ck !== wx.Pause && ((null == hk ? void 0 : hk.isPlaying) || null !== mk.getAttribute("autoplay")),
          currentTimeAtLastInteraction: Hk ?? (null == hk ? void 0 : hk.currentTimeAtLastInteraction) ?? 0,
          lastInteractionTimeOffset: Gk,
          playbackRate: xk ?? (null == hk ? void 0 : hk.playbackRate) ?? 1,
          volume: dk ?? (null == hk ? void 0 : hk.volume) ?? 1,
          muted: Jk ?? (null == hk ? void 0 : hk.muted) ?? null === mk.getAttribute("muted"),
          loop: Zk ?? (null == hk ? void 0 : hk.loop) ?? null === mk.getAttribute("loop")
        }
      }
      syncTargetWithState(kk) {
        const mk = this.mediaMap.get(kk);
        if (!mk) return;
        const {
          muted: Gk,
          loop: Qk,
          volume: hk,
          isPlaying: ck
        } = mk, xk = this.service.state.matches("paused"), Hk = mk.playbackRate * this.speedService.state.context.timer.speed;
        try {
          this.seekTo({
            time: this.getCurrentTime(),
            target: kk,
            mediaState: mk
          }), kk.volume !== hk && (kk.volume = hk), kk.muted = Gk, kk.loop = Qk, kk.playbackRate !== Hk && (kk.playbackRate = Hk), ck && !xk ? kk.play() : kk.pause()
        } catch (Jk) {
          this.warn(`Failed to replay media interactions: ${Jk.message||Jk}`)
        }
      }
      addMediaElements(kk, mk, Gk) {
        if (!["AUDIO", "VIDEO"].includes(kk.nodeName)) return;
        const Qk = kk,
          hk = Gk.getMeta(Qk);
        if (!hk || !("attributes" in hk)) return;
        const ck = this.service.state.matches("paused"),
          xk = hk.attributes;
        let Hk = !1;
        Hk = xk.rr_mediaState ? "played" === xk.rr_mediaState : null !== Qk.getAttribute("autoplay"), Hk && ck && Qk.pause();
        let Jk = 1;
        "number" === typeof xk.rr_mediaPlaybackRate && (Jk = xk.rr_mediaPlaybackRate);
        let dk = !1;
        dk = "boolean" === typeof xk.rr_mediaMuted ? xk.rr_mediaMuted : null !== Qk.getAttribute("muted");
        let Zk = !1;
        Zk = "boolean" === typeof xk.rr_mediaLoop ? xk.rr_mediaLoop : null !== Qk.getAttribute("loop");
        let jk = 1;
        "number" === typeof xk.rr_mediaVolume && (jk = xk.rr_mediaVolume);
        let Mk = 0;
        "number" === typeof xk.rr_mediaCurrentTime && (Mk = xk.rr_mediaCurrentTime), this.mediaMap.set(Qk, {
          isPlaying: Hk,
          currentTimeAtLastInteraction: Mk,
          lastInteractionTimeOffset: mk,
          playbackRate: Jk,
          volume: jk,
          muted: dk,
          loop: Zk
        }), this.syncTargetWithState(Qk)
      }
      mediaMutation(kk) {
        let {
          target: mk,
          timeOffset: Gk,
          mutation: Qk
        } = kk;
        this.mediaMap.set(mk, this.getMediaStateFromMutation({
          target: mk,
          timeOffset: Gk,
          mutation: Qk
        })), this.syncTargetWithState(mk)
      }
      isSupportedMediaElement(kk) {
        return ["AUDIO", "VIDEO"].includes(kk.nodeName)
      }
      reset() {
        this.mediaMap.clear()
      }
    }

    function QJ(kk, mk) {
      if ("DIALOG" !== kk.nodeName || kk instanceof Gc) return;
      const Gk = kk,
        Qk = Gk.open,
        hk = Qk && Gk.matches("dialog:modal"),
        ck = Gk.getAttribute("rr_open_mode"),
        xk = "string" === typeof(null == mk ? void 0 : mk.attributes.open) || "string" === typeof Gk.getAttribute("open"),
        Hk = "modal" === ck;
      Qk && !(hk && "non-modal" === ck || !hk && Hk) || (Gk.isConnected ? (Qk && Gk.close(), xk && (Hk ? Gk.showModal() : Gk.show())) : console.warn("dialog is not attached to the dom", Gk))
    }

    function hJ(kk, mk) {
      if ("DIALOG" !== kk.nodeName || kk instanceof Gc) return;
      const Gk = kk;
      Gk.isConnected ? null === mk.attributes.open && (Gk.removeAttribute("open"), Gk.removeAttribute("rr_open_mode")) : console.warn("dialog is not attached to the dom", Gk)
    }
    const cJ = function(kk) {
        return {
          all: kk = kk || new Map,
          on: function(mk, Gk) {
            var Qk = kk.get(mk);
            Qk ? Qk.push(Gk) : kk.set(mk, [Gk])
          },
          off: function(mk, Gk) {
            var Qk = kk.get(mk);
            Qk && (Gk ? Qk.splice(Qk.indexOf(Gk) >>> 0, 1) : kk.set(mk, []))
          },
          emit: function(mk, Gk) {
            var Qk = kk.get(mk);
            Qk && Qk.slice().map((function(kk) {
              kk(Gk)
            })), (Qk = kk.get("*")) && Qk.slice().map((function(kk) {
              kk(mk, Gk)
            }))
          }
        }
      },
      xJ = "[replayer]",
      HJ = {
        duration: 500,
        lineCap: "round",
        lineWidth: 3,
        strokeStyle: "red"
      };

    function JJ(kk) {
      return kk.type == vx.IncrementalSnapshot && (kk.data.source == Sx.TouchMove || kk.data.source == Sx.MouseInteraction && kk.data.type == ux.TouchStart)
    }
    class dJ {
      constructor(kk, mk) {
        var Gk = this;
        if (ck(this, "wrapper"), ck(this, "iframe"), ck(this, "UNSAFE_replayCanvas", !1), ck(this, "service"), ck(this, "speedService"), ck(this, "config"), ck(this, "usingVirtualDom", !1), ck(this, "virtualDom", new Pc), ck(this, "mouse"), ck(this, "mouseTail", null), ck(this, "tailPositions", []), ck(this, "emitter", cJ()), ck(this, "nextUserInteractionEvent"), ck(this, "legacy_missingNodeRetryMap", {}), ck(this, "cache", sG()), ck(this, "imageMap", new Map), ck(this, "canvasEventMap", new Map), ck(this, "mirror", Ik()), ck(this, "styleMirror", new Px), ck(this, "mediaManager"), ck(this, "firstFullSnapshot", null), ck(this, "newDocumentQueue", []), ck(this, "mousePos", null), ck(this, "touchActive", null), ck(this, "lastMouseDownEvent", null), ck(this, "lastHoveredRootNode"), ck(this, "lastSelectionData", null), ck(this, "constructedStyleMutations", []), ck(this, "adoptedStyleSheets", []), ck(this, "handleResize", (kk => {
            this.iframe.style.display = "inherit";
            for (const mk of [this.mouseTail, this.iframe]) mk && (mk.setAttribute("width", String(kk.width)), mk.setAttribute("height", String(kk.height)))
          })), ck(this, "applyEventsSynchronously", (kk => {
            for (const mk of kk) {
              switch (mk.type) {
                case vx.DomContentLoaded:
                case vx.Load:
                  continue;
                case vx.FullSnapshot:
                case vx.Meta:
                case vx.Plugin:
                case vx.IncrementalSnapshot:
              }
              this.getCastFn(mk, !0)()
            }
          })), ck(this, "getCastFn", (function(kk) {
            let mk, Qk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            switch (kk.type) {
              case vx.DomContentLoaded:
              case vx.Load:
                break;
              case vx.Custom:
                mk = () => {
                  Gk.emitter.emit(Ex.CustomEvent, kk)
                };
                break;
              case vx.Meta:
                mk = () => Gk.emitter.emit(Ex.Resize, {
                  width: kk.data.width,
                  height: kk.data.height
                });
                break;
              case vx.FullSnapshot:
                mk = () => {
                  var mk;
                  if (Gk.firstFullSnapshot) {
                    if (Gk.firstFullSnapshot === kk) return void(Gk.firstFullSnapshot = !0)
                  } else Gk.firstFullSnapshot = !0;
                  Gk.mediaManager.reset(), Gk.styleMirror.reset(), Gk.rebuildFullSnapshot(kk, Qk), null == (mk = Gk.iframe.contentWindow) || mk.scrollTo(kk.data.initialOffset)
                };
                break;
              case vx.IncrementalSnapshot:
                mk = () => {
                  if (Gk.applyIncremental(kk, Qk), !Qk && (kk === Gk.nextUserInteractionEvent && (Gk.nextUserInteractionEvent = null, Gk.backToNormal()), Gk.config.skipInactive && !Gk.nextUserInteractionEvent)) {
                    for (const mk of Gk.service.state.context.events)
                      if (!(mk.timestamp <= kk.timestamp) && Gk.isUserInteraction(mk)) {
                        mk.delay - kk.delay > Gk.config.inactivePeriodThreshold * Gk.speedService.state.context.timer.speed && (Gk.nextUserInteractionEvent = mk);
                        break
                      } if (Gk.nextUserInteractionEvent) {
                      const mk = Gk.nextUserInteractionEvent.delay - kk.delay,
                        Qk = {
                          speed: Math.min(Math.round(mk / 5e3), Gk.config.maxSpeed)
                        };
                      Gk.speedService.send({
                        type: "FAST_FORWARD",
                        payload: Qk
                      }), Gk.emitter.emit(Ex.SkipStart, Qk)
                    }
                  }
                }
            }
            return () => {
              mk && mk();
              for (const mk of Gk.config.plugins || []) mk.handler && mk.handler(kk, Qk, {
                replayer: Gk
              });
              Gk.service.send({
                type: "CAST_EVENT",
                payload: {
                  event: kk
                }
              });
              const hk = Gk.service.state.context.events.length - 1;
              if (!Gk.config.liveMode && kk === Gk.service.state.context.events[hk]) {
                const mk = () => {
                  hk < Gk.service.state.context.events.length - 1 || (Gk.backToNormal(), Gk.service.send("END"), Gk.emitter.emit(Ex.Finish))
                };
                let Qk = 50;
                kk.type === vx.IncrementalSnapshot && kk.data.source === Sx.MouseMove && kk.data.positions.length && (Qk += Math.max(0, -kk.data.positions[0].timeOffset)), setTimeout(mk, Qk)
              }
              Gk.emitter.emit(Ex.EventCast, kk)
            }
          })), !(null == mk ? void 0 : mk.liveMode) && kk.length < 2) throw new Error("Replayer need at least 2 events.");
        const Qk = {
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
          mouseTail: HJ,
          useVirtualDom: !0,
          logger: console
        };
        this.config = Object.assign({}, Qk, mk), this.handleResize = this.handleResize.bind(this), this.getCastFn = this.getCastFn.bind(this), this.applyEventsSynchronously = this.applyEventsSynchronously.bind(this), this.emitter.on(Ex.Resize, this.handleResize), this.setupDom();
        for (const ck of this.config.plugins || []) ck.getMirror && ck.getMirror({
          nodeMirror: this.mirror
        });
        this.emitter.on(Ex.Flush, (() => {
          if (this.usingVirtualDom) {
            const Gk = {
              mirror: this.mirror,
              applyCanvas: (kk, mk, Gk) => {
                mJ({
                  event: kk,
                  mutation: mk,
                  target: Gk,
                  imageMap: this.imageMap,
                  canvasEventMap: this.canvasEventMap,
                  errorHandler: this.warnCanvasMutationFailed.bind(this)
                })
              },
              applyInput: this.applyInput.bind(this),
              applyScroll: this.applyScroll.bind(this),
              applyStyleSheetMutation: (kk, mk) => {
                kk.source === Sx.StyleSheetRule ? this.applyStyleSheetRule(kk, mk) : kk.source === Sx.StyleDeclaration && this.applyStyleDeclaration(kk, mk)
              },
              afterAppend: (kk, mk) => {
                for (const Gk of this.config.plugins || []) Gk.onBuild && Gk.onBuild(kk, {
                  id: mk,
                  replayer: this
                })
              }
            };
            if (this.iframe.contentDocument) try {
              pc(this.iframe.contentDocument, this.virtualDom, Gk, this.virtualDom.mirror)
            } catch (kk) {
              this.warn(kk)
            }
            if (this.virtualDom.destroyTree(), this.usingVirtualDom = !1, Object.keys(this.legacy_missingNodeRetryMap).length)
              for (const kk in this.legacy_missingNodeRetryMap) try {
                const mk = this.legacy_missingNodeRetryMap[kk],
                  Qk = Cc(mk.node, this.mirror, this.virtualDom.mirror);
                pc(Qk, mk.node, Gk, this.virtualDom.mirror), mk.node = Qk
              } catch (mk) {
                this.warn(mk)
              }
            this.constructedStyleMutations.forEach((kk => {
              this.applyStyleSheetMutation(kk)
            })), this.constructedStyleMutations = [], this.adoptedStyleSheets.forEach((kk => {
              this.applyAdoptedStyleSheet(kk)
            })), this.adoptedStyleSheets = []
          }
          if (this.mousePos && (this.moveAndHover(this.mousePos.x, this.mousePos.y, this.mousePos.id, !0, this.mousePos.debugData), this.mousePos = null), !0 === this.touchActive ? this.mouse.classList.add("touch-active") : !1 === this.touchActive && this.mouse.classList.remove("touch-active"), this.touchActive = null, this.lastMouseDownEvent) {
            const [kk, mk] = this.lastMouseDownEvent;
            kk.dispatchEvent(mk)
          }
          this.lastMouseDownEvent = null, this.lastSelectionData && (this.applySelection(this.lastSelectionData), this.lastSelectionData = null)
        })), this.emitter.on(Ex.PlayBack, (() => {
          this.firstFullSnapshot = null, this.mirror.reset(), this.styleMirror.reset(), this.mediaManager.reset()
        }));
        const hk = new uH([], {
          speed: this.config.speed
        });
        this.service = yH({
          events: kk.map((kk => mk && mk.unpackFn ? mk.unpackFn(kk) : kk)).sort(((kk, mk) => kk.timestamp - mk.timestamp)),
          timer: hk,
          timeOffset: 0,
          baselineTime: 0,
          lastPlayedEvent: null
        }, {
          getCastFn: this.getCastFn,
          applyEventsSynchronously: this.applyEventsSynchronously,
          emitter: this.emitter
        }), this.service.start(), this.service.subscribe((kk => {
          this.emitter.emit(Ex.StateChange, {
            player: kk
          })
        })), this.speedService = AH(VH({
          id: "speed",
          context: {
            normalSpeed: -1,
            timer: hk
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
            setSpeed: (kk, mk) => {
              "payload" in mk && kk.timer.setSpeed(mk.payload.speed)
            },
            recordSpeed: KH({
              normalSpeed: kk => kk.timer.speed
            }),
            restoreSpeed: kk => {
              kk.timer.setSpeed(kk.normalSpeed)
            }
          }
        })), this.speedService.start(), this.speedService.subscribe((kk => {
          this.emitter.emit(Ex.StateChange, {
            speed: kk
          })
        })), this.mediaManager = new GJ({
          warn: this.warn.bind(this),
          service: this.service,
          speedService: this.speedService,
          emitter: this.emitter,
          getCurrentTime: this.getCurrentTime.bind(this)
        });
        const xk = this.service.state.context.events.find((kk => kk.type === vx.Meta)),
          Hk = this.service.state.context.events.find((kk => kk.type === vx.FullSnapshot));
        if (xk) {
          const {
            width: kk,
            height: mk
          } = xk.data;
          setTimeout((() => {
            this.emitter.emit(Ex.Resize, {
              width: kk,
              height: mk
            })
          }), 0)
        }
        Hk && setTimeout((() => {
          var kk;
          this.firstFullSnapshot || (this.firstFullSnapshot = Hk, this.rebuildFullSnapshot(Hk), null == (kk = this.iframe.contentWindow) || kk.scrollTo(Hk.data.initialOffset))
        }), 1), this.service.state.context.events.find(JJ) && this.mouse.classList.add("touch-device")
      }
      get timer() {
        return this.service.state.context.timer
      }
      on(kk, mk) {
        return this.emitter.on(kk, mk), this
      }
      off(kk, mk) {
        return this.emitter.off(kk, mk), this
      }
      setConfig(kk) {
        Object.keys(kk).forEach((mk => {
          kk[mk], this.config[mk] = kk[mk]
        })), this.config.skipInactive || this.backToNormal(), "undefined" !== typeof kk.speed && this.speedService.send({
          type: "SET_SPEED",
          payload: {
            speed: kk.speed
          }
        }), "undefined" !== typeof kk.mouseTail && (!1 === kk.mouseTail ? this.mouseTail && (this.mouseTail.style.display = "none") : (this.mouseTail || (this.mouseTail = document.createElement("canvas"), this.mouseTail.width = Number.parseFloat(this.iframe.width), this.mouseTail.height = Number.parseFloat(this.iframe.height), this.mouseTail.classList.add("replayer-mouse-tail"), this.wrapper.insertBefore(this.mouseTail, this.iframe)), this.mouseTail.style.display = "inherit"))
      }
      getMetaData() {
        const kk = this.service.state.context.events[0],
          mk = this.service.state.context.events[this.service.state.context.events.length - 1];
        return {
          startTime: kk.timestamp,
          endTime: mk.timestamp,
          totalTime: mk.timestamp - kk.timestamp
        }
      }
      getCurrentTime() {
        return this.config.liveMode && this.timer.updateLiveTime(), this.timer.timeOffset + this.getTimeOffset()
      }
      getTimeOffset() {
        const {
          baselineTime: kk,
          events: mk
        } = this.service.state.context;
        return kk - mk[0].timestamp
      }
      getMirror() {
        return this.mirror
      }
      play() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        var mk, Gk;
        this.service.state.matches("paused") || this.service.send({
          type: "PAUSE"
        }), this.service.send({
          type: "PLAY",
          payload: {
            timeOffset: kk
          }
        }), null == (Gk = null == (mk = this.iframe.contentDocument) ? void 0 : mk.getElementsByTagName("html")[0]) || Gk.classList.remove("rrweb-paused"), this.emitter.emit(Ex.Start)
      }
      pause(kk) {
        var mk, Gk;
        void 0 === kk && this.service.state.matches("playing") && this.service.send({
          type: "PAUSE"
        }), "number" === typeof kk && (this.play(kk), this.service.send({
          type: "PAUSE"
        })), null == (Gk = null == (mk = this.iframe.contentDocument) ? void 0 : mk.getElementsByTagName("html")[0]) || Gk.classList.add("rrweb-paused"), this.emitter.emit(Ex.Pause)
      }
      resume() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        this.warn("The 'resume' was deprecated in 1.0. Please use 'play' method which has the same interface."), this.play(kk), this.emitter.emit(Ex.Resume)
      }
      destroy() {
        this.pause(), this.mirror.reset(), this.styleMirror.reset(), this.mediaManager.reset(), this.config.root.removeChild(this.wrapper), this.emitter.emit(Ex.Destroy)
      }
      startLive(kk) {
        this.service.send({
          type: "TO_LIVE",
          payload: {
            baselineTime: kk
          }
        })
      }
      addEvent(kk) {
        const mk = this.config.unpackFn ? this.config.unpackFn(kk) : kk;
        JJ(mk) && this.mouse.classList.add("touch-device"), Promise.resolve().then((() => this.service.send({
          type: "ADD_EVENT",
          payload: {
            event: mk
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
        this.cache = sG()
      }
      setupDom() {
        this.wrapper = document.createElement("div"), this.wrapper.classList.add("replayer-wrapper"), this.config.root.appendChild(this.wrapper), this.mouse = document.createElement("div"), this.mouse.classList.add("replayer-mouse"), this.wrapper.appendChild(this.mouse), !1 !== this.config.mouseTail && (this.mouseTail = document.createElement("canvas"), this.mouseTail.classList.add("replayer-mouse-tail"), this.mouseTail.style.display = "inherit", this.wrapper.appendChild(this.mouseTail)), this.config.UNSAFE_replayCanvas ? (this.iframe = document.createElement("iframe"), this.iframe.setAttribute("sandbox", "allow-same-origin allow-scripts"), this.wrapper.appendChild(this.iframe), this.UNSAFE_replayCanvas = !0) : (this.iframe = function(kk) {
          var mk;
          if (!kk.root.isConnected) throw new Error(kQ);
          const Gk = kk.root.ownerDocument.createElement("iframe");
          for (const [hk, ck] of Object.entries(kk.iframeAttributes || {})) "sandbox" !== hk && Gk.setAttribute(hk, ck);
          Gk.setAttribute("sandbox", "allow-same-origin"), kk.root.appendChild(Gk);
          const Qk = Gk.contentDocument;
          if (!Qk || !Gk.contentWindow) throw null == (mk = Gk.parentNode) || mk.removeChild(Gk), new Error(kQ);
          return mQ.add(Qk), Gk
        }({
          root: this.wrapper
        }), this.UNSAFE_replayCanvas = !1), this.iframe.style.display = "none", this.disableInteract(), this.iframe.contentWindow && this.iframe.contentDocument && (SH(this.iframe.contentWindow, this.iframe.contentDocument), ex(this.iframe.contentWindow))
      }
      rebuildFullSnapshot(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (!this.iframe.contentDocument) return this.warn("Looks like your replayer has been destroyed.");
        Object.keys(this.legacy_missingNodeRetryMap).length && this.warn("Found unresolved missing node map", this.legacy_missingNodeRetryMap), this.legacy_missingNodeRetryMap = {};
        const Gk = [],
          Qk = new Set,
          hk = (mk, hk) => {
            if ("DIALOG" === mk.nodeName && Qk.add(mk), this.collectIframeAndAttachDocument(Gk, mk), this.mediaManager.isSupportedMediaElement(mk)) {
              const {
                events: Gk
              } = this.service.state.context;
              this.mediaManager.addMediaElements(mk, kk.timestamp - Gk[0].timestamp, this.mirror)
            }
            for (const kk of this.config.plugins || []) kk.onBuild && kk.onBuild(mk, {
              id: hk,
              replayer: this
            })
          };
        this.usingVirtualDom && (this.virtualDom.destroyTree(), this.usingVirtualDom = !1), this.mirror.reset(), xQ(kk.data.node, {
          doc: this.iframe.contentDocument,
          afterAppend: hk,
          cache: this.cache,
          mirror: this.mirror,
          UNSAFE_allowUnprotectedRebuild: this.UNSAFE_replayCanvas
        }), hk(this.iframe.contentDocument, kk.data.node.id);
        for (const {
            mutationInQueue: Hk,
            builtNode: Jk
          }
          of Gk) this.attachDocumentToIframe(Hk, Jk), this.newDocumentQueue = this.newDocumentQueue.filter((kk => kk !== Hk));
        const {
          documentElement: ck,
          head: xk
        } = this.iframe.contentDocument;
        this.insertStyleRules(ck, xk), Qk.forEach((kk => QJ(kk))), this.service.state.matches("playing") || this.iframe.contentDocument.getElementsByTagName("html")[0].classList.add("rrweb-paused"), this.emitter.emit(Ex.FullsnapshotRebuilded, kk), mk || this.waitForStylesheetLoad(), this.config.UNSAFE_replayCanvas && this.preloadAllImages()
      }
      insertStyleRules(kk, mk) {
        var Gk;
        const Qk = (hk = this.config.blockClass, [`.${hk} { background: currentColor }`, "noscript { display: none !important; }"]).concat(this.config.insertStyleRules);
        var hk;
        if (this.config.pauseAnimation && Qk.push("html.rrweb-paused *, html.rrweb-paused *:before, html.rrweb-paused *:after { animation-play-state: paused !important; }"), Qk.length)
          if (this.usingVirtualDom) {
            const Gk = this.virtualDom.createElement("style");
            this.virtualDom.mirror.add(Gk, Kc(Gk, this.virtualDom.unserializedId)), kk.insertBefore(Gk, mk), Gk.rules.push({
              source: Sx.StyleSheetRule,
              adds: Qk.map(((kk, mk) => ({
                rule: kk,
                index: mk
              })))
            })
          } else {
            const hk = document.createElement("style");
            kk.insertBefore(hk, mk);
            for (let kk = 0; kk < Qk.length; kk++) null == (Gk = hk.sheet) || Gk.insertRule(Qk[kk], kk)
          }
      }
      attachDocumentToIframe(kk, mk) {
        const Gk = this.usingVirtualDom ? this.virtualDom.mirror : this.mirror,
          Qk = [],
          hk = new Set,
          ck = (kk, ck) => {
            "DIALOG" === kk.nodeName && hk.add(kk), this.collectIframeAndAttachDocument(Qk, kk);
            const xk = Gk.getMeta(kk);
            if ((null == xk ? void 0 : xk.type) === Yx.Element && "HTML" === (null == xk ? void 0 : xk.tagName.toUpperCase())) {
              const {
                documentElement: kk,
                head: Gk
              } = mk.contentDocument;
              this.insertStyleRules(kk, Gk)
            }
            if (!this.usingVirtualDom)
              for (const mk of this.config.plugins || []) mk.onBuild && mk.onBuild(kk, {
                id: ck,
                replayer: this
              })
          };
        cQ(kk.node, {
          doc: mk.contentDocument,
          mirror: Gk,
          hackCss: !0,
          skipChild: !1,
          afterAppend: ck,
          cache: this.cache
        }), ck(mk.contentDocument, kk.node.id);
        for (const {
            mutationInQueue: xk,
            builtNode: Hk
          }
          of Qk) this.attachDocumentToIframe(xk, Hk), this.newDocumentQueue = this.newDocumentQueue.filter((kk => kk !== xk));
        hk.forEach((kk => QJ(kk)))
      }
      collectIframeAndAttachDocument(kk, mk) {
        if (gx(mk, this.mirror)) {
          const Gk = this.newDocumentQueue.find((kk => kk.parentId === this.mirror.getId(mk)));
          Gk && kk.push({
            mutationInQueue: Gk,
            builtNode: mk
          })
        }
      }
      waitForStylesheetLoad() {
        var kk;
        const mk = null == (kk = this.iframe.contentDocument) ? void 0 : kk.head;
        if (mk) {
          const kk = new Set;
          let Gk, Qk = this.service.state;
          const hk = () => {
            Qk = this.service.state
          };
          this.emitter.on(Ex.Start, hk), this.emitter.on(Ex.Pause, hk);
          const ck = () => {
            this.emitter.off(Ex.Start, hk), this.emitter.off(Ex.Pause, hk)
          };
          mk.querySelectorAll('link[rel="stylesheet"]').forEach((mk => {
            mk.sheet || (kk.add(mk), mk.addEventListener("load", (() => {
              kk.delete(mk), 0 === kk.size && -1 !== Gk && (Qk.matches("playing") && this.play(this.getCurrentTime()), this.emitter.emit(Ex.LoadStylesheetEnd), Gk && clearTimeout(Gk), ck())
            })))
          })), kk.size > 0 && (this.service.send({
            type: "PAUSE"
          }), this.emitter.emit(Ex.LoadStylesheetStart), Gk = setTimeout((() => {
            Qk.matches("playing") && this.play(this.getCurrentTime()), Gk = -1, ck()
          }), this.config.loadTimeout))
        }
      }
      async preloadAllImages() {
        const kk = [];
        for (const mk of this.service.state.context.events)
          if (mk.type === vx.IncrementalSnapshot && mk.data.source === Sx.CanvasMutation) {
            kk.push(this.deserializeAndPreloadCanvasEvents(mk.data, mk));
            ("commands" in mk.data ? mk.data.commands : [mk.data]).forEach((kk => {
              this.preloadImages(kk, mk)
            }))
          } return Promise.all(kk)
      }
      preloadImages(kk, mk) {
        if ("drawImage" === kk.property && "string" === typeof kk.args[0] && !this.imageMap.has(mk)) {
          const kk = document.createElement("canvas"),
            mk = kk.getContext("2d"),
            Gk = null == mk ? void 0 : mk.createImageData(kk.width, kk.height);
          null == mk || mk.putImageData(Gk, 0, 0)
        }
      }
      async deserializeAndPreloadCanvasEvents(kk, mk) {
        if (!this.canvasEventMap.has(mk)) {
          const Gk = {
            isUnchanged: !0
          };
          if ("commands" in kk) {
            const Qk = await Promise.all(kk.commands.map((async kk => {
              const mk = await Promise.all(kk.args.map(rH(this.imageMap, null, Gk)));
              return {
                ...kk,
                args: mk
              }
            })));
            !1 === Gk.isUnchanged && this.canvasEventMap.set(mk, {
              ...kk,
              commands: Qk
            })
          } else {
            const Qk = await Promise.all(kk.args.map(rH(this.imageMap, null, Gk)));
            !1 === Gk.isUnchanged && this.canvasEventMap.set(mk, {
              ...kk,
              args: Qk
            })
          }
        }
      }
      applyIncremental(kk, mk) {
        var Gk, Qk, hk;
        const {
          data: ck
        } = kk;
        switch (ck.source) {
          case Sx.Mutation:
            try {
              this.applyMutation(ck, mk)
            } catch (xk) {
              this.warn(`Exception in mutation ${xk.message||xk}`, ck)
            }
            break;
          case Sx.Drag:
          case Sx.TouchMove:
          case Sx.MouseMove:
            if (mk) {
              const kk = ck.positions[ck.positions.length - 1];
              this.mousePos = {
                x: kk.x,
                y: kk.y,
                id: kk.id,
                debugData: ck
              }
            } else ck.positions.forEach((Gk => {
              const Qk = {
                doAction: () => {
                  this.moveAndHover(Gk.x, Gk.y, Gk.id, mk, ck)
                },
                delay: Gk.timeOffset + kk.timestamp - this.service.state.context.baselineTime
              };
              this.timer.addAction(Qk)
            })), this.timer.addAction({
              doAction() {},
              delay: kk.delay - (null == (Gk = ck.positions[0]) ? void 0 : Gk.timeOffset)
            });
            break;
          case Sx.MouseInteraction: {
            if (-1 === ck.id) break;
            const kk = new Event(vk(ux[ck.type])),
              Gk = this.mirror.hK(ck.id);
            if (!Gk) return this.debugNodeNotFound(ck, ck.id);
            this.emitter.emit(Ex.MouseInteraction, {
              type: ck.type,
              target: Gk
            });
            const {
              triggerFocus: Qk
            } = this.config;
            switch (ck.type) {
              case ux.Blur:
                "blur" in Gk && Gk.blur();
                break;
              case ux.Focus:
                Qk && Gk.focus && Gk.focus({
                  preventScroll: !0
                });
                break;
              case ux.Click:
              case ux.TouchStart:
              case ux.TouchEnd:
              case ux.MouseDown:
              case ux.MouseUp:
                mk ? (ck.type === ux.TouchStart ? this.touchActive = !0 : ck.type === ux.TouchEnd && (this.touchActive = !1), ck.type === ux.MouseDown ? this.lastMouseDownEvent = [Gk, kk] : ck.type === ux.MouseUp && (this.lastMouseDownEvent = null), this.mousePos = {
                  x: ck.x || 0,
                  y: ck.y || 0,
                  id: ck.id,
                  debugData: ck
                }) : (ck.type === ux.TouchStart && (this.tailPositions.length = 0), this.moveAndHover(ck.x || 0, ck.y || 0, ck.id, mk, ck), ck.type === ux.Click ? (this.mouse.classList.remove("active"), this.mouse.offsetWidth, this.mouse.classList.add("active")) : ck.type === ux.TouchStart ? (this.mouse.offsetWidth, this.mouse.classList.add("touch-active")) : ck.type === ux.TouchEnd ? this.mouse.classList.remove("touch-active") : Gk.dispatchEvent(kk));
                break;
              case ux.TouchCancel:
                mk ? this.touchActive = !1 : this.mouse.classList.remove("touch-active");
                break;
              default:
                Gk.dispatchEvent(kk)
            }
            break
          }
          case Sx.Scroll:
            if (-1 === ck.id) break;
            if (this.usingVirtualDom) {
              const kk = this.virtualDom.mirror.hK(ck.id);
              if (!kk) return this.debugNodeNotFound(ck, ck.id);
              kk.scrollData = ck;
              break
            }
            this.applyScroll(ck, mk);
            break;
          case Sx.ViewportResize:
            this.emitter.emit(Ex.Resize, {
              width: ck.width,
              height: ck.height
            });
            break;
          case Sx.Input:
            if (-1 === ck.id) break;
            if (this.usingVirtualDom) {
              const kk = this.virtualDom.mirror.hK(ck.id);
              if (!kk) return this.debugNodeNotFound(ck, ck.id);
              kk.inputData = ck;
              break
            }
            this.applyInput(ck);
            break;
          case Sx.MediaInteraction: {
            const mk = this.usingVirtualDom ? this.virtualDom.mirror.hK(ck.id) : this.mirror.hK(ck.id);
            if (!mk) return this.debugNodeNotFound(ck, ck.id);
            const Gk = mk,
              {
                events: Qk
              } = this.service.state.context;
            this.mediaManager.mediaMutation({
              target: Gk,
              timeOffset: kk.timestamp - Qk[0].timestamp,
              mutation: ck
            });
            break
          }
          case Sx.StyleSheetRule:
          case Sx.StyleDeclaration:
            this.usingVirtualDom ? ck.styleId ? this.constructedStyleMutations.push(ck) : ck.id && (null == (Qk = this.virtualDom.mirror.hK(ck.id)) || Qk.rules.push(ck)) : this.applyStyleSheetMutation(ck);
            break;
          case Sx.CanvasMutation:
            if (!this.config.UNSAFE_replayCanvas) return;
            if (this.usingVirtualDom) {
              const mk = this.virtualDom.mirror.hK(ck.id);
              if (!mk) return this.debugNodeNotFound(ck, ck.id);
              mk.canvasMutations.push({
                event: kk,
                mutation: ck
              })
            } else {
              const mk = this.mirror.hK(ck.id);
              if (!mk) return this.debugNodeNotFound(ck, ck.id);
              mJ({
                event: kk,
                mutation: ck,
                target: mk,
                imageMap: this.imageMap,
                canvasEventMap: this.canvasEventMap,
                errorHandler: this.warnCanvasMutationFailed.bind(this)
              })
            }
            break;
          case Sx.Font:
            try {
              const kk = new FontFace(ck.family, ck.buffer ? new Uint8Array(JSON.parse(ck.fontSource)) : ck.fontSource, ck.descriptors);
              null == (hk = this.iframe.contentDocument) || hk.fonts.add(kk)
            } catch (xk) {
              this.warn(xk)
            }
            break;
          case Sx.Selection:
            if (mk) {
              this.lastSelectionData = ck;
              break
            }
            this.applySelection(ck);
            break;
          case Sx.AdoptedStyleSheet:
            this.usingVirtualDom ? this.adoptedStyleSheets.push(ck) : this.applyAdoptedStyleSheet(ck)
        }
      }
      applyMutation(kk, mk) {
        if (this.config.useVirtualDom && !this.usingVirtualDom && mk && (this.usingVirtualDom = !0, Yc(this.iframe.contentDocument, this.mirror, this.virtualDom), Object.keys(this.legacy_missingNodeRetryMap).length))
          for (const Jk in this.legacy_missingNodeRetryMap) try {
            const kk = this.legacy_missingNodeRetryMap[Jk],
              mk = Ec(kk.node, this.virtualDom, this.mirror);
            mk && (kk.node = mk)
          } catch (Hk) {
            this.warn(Hk)
          }
        const Gk = this.usingVirtualDom ? this.virtualDom.mirror : this.mirror;
        kk.removes = kk.removes.filter((mk => !!Gk.hK(mk.id) || (this.warnNodeNotFound(kk, mk.id), !1))), kk.removes.forEach((mk => {
          var Qk;
          const hk = Gk.hK(mk.id);
          if (!hk) return;
          let ck = Gk.hK(mk.parentId);
          if (!ck) return this.warnNodeNotFound(kk, mk.parentId);
          if (mk.isShadow && qx(ck) && (ck = ck.shadowRoot), Gk.removeNodeFromMap(hk), ck) try {
            ck.removeChild(hk), this.usingVirtualDom && "#text" === hk.nodeName && "STYLE" === ck.nodeName && (null == (Qk = ck.rules) ? void 0 : Qk.length) > 0 && (ck.rules = [])
          } catch (Hk) {
            if (!(Hk instanceof DOMException)) throw Hk;
            this.warn("parent could not remove child in mutation", ck, hk, kk)
          }
        }));
        const Qk = {
            ...this.legacy_missingNodeRetryMap
          },
          hk = [],
          ck = kk => {
            var mk, ck;
            if (!this.iframe.contentDocument) return this.warn("Looks like your replayer has been destroyed.");
            let xk = Gk.hK(kk.parentId);
            if (!xk) return kk.node.type === Yx.Document ? this.newDocumentQueue.push(kk) : hk.push(kk);
            kk.node.isShadow && (qx(xk) || xk.attachShadow({
              mode: "open"
            }), xk = xk.shadowRoot);
            let Hk = null,
              Jk = null;
            if (kk.previousId && (Hk = Gk.hK(kk.previousId)), kk.nextId && (Jk = Gk.hK(kk.nextId)), (kk => {
                let mk = null;
                return kk.nextId && (mk = Gk.hK(kk.nextId)), null !== kk.nextId && void 0 !== kk.nextId && -1 !== kk.nextId && !mk
              })(kk)) return hk.push(kk);
            if (kk.node.rootId && !Gk.hK(kk.node.rootId)) return;
            const dk = kk.node.rootId ? Gk.hK(kk.node.rootId) : this.usingVirtualDom ? this.virtualDom : this.iframe.contentDocument;
            if (gx(xk, Gk)) return void this.attachDocumentToIframe(kk, xk);
            const Zk = (kk, mk) => {
                if (!this.usingVirtualDom) {
                  QJ(kk);
                  for (const Gk of this.config.plugins || []) Gk.onBuild && Gk.onBuild(kk, {
                    id: mk,
                    replayer: this
                  })
                }
              },
              jk = cQ(kk.node, {
                doc: dk,
                mirror: Gk,
                skipChild: !0,
                hackCss: !0,
                cache: this.cache,
                afterAppend: Zk
              });
            if (-1 === kk.previousId || -1 === kk.nextId) return void(Qk[kk.node.id] = {
              node: jk,
              mutation: kk
            });
            const Mk = Gk.getMeta(xk);
            if (Mk && Mk.type === Yx.Element && kk.node.type === Yx.Text) {
              const kk = Array.isArray(xk.childNodes) ? xk.childNodes : Array.from(xk.childNodes);
              if ("textarea" === Mk.tagName)
                for (const mk of kk) mk.nodeType === xk.TEXT_NODE && xk.removeChild(mk);
              else if ("style" === Mk.tagName && 1 === kk.length)
                for (const mk of kk) mk.nodeType !== xk.TEXT_NODE || Gk.hasNode(mk) || (jk.textContent = mk.textContent, xk.removeChild(mk))
            } else if ((null == Mk ? void 0 : Mk.type) === Yx.Document) {
              const Gk = xk;
              kk.node.type === Yx.DocumentType && (null == (mk = Gk.childNodes[0]) ? void 0 : mk.nodeType) === Node.DOCUMENT_TYPE_NODE && Gk.removeChild(Gk.childNodes[0]), "HTML" === jk.nodeName && Gk.documentElement && Gk.removeChild(Gk.documentElement)
            }
            if (Hk && Hk.nextSibling && Hk.nextSibling.parentNode ? xk.insertBefore(jk, Hk.nextSibling) : Jk && Jk.parentNode ? xk.contains(Jk) ? xk.insertBefore(jk, Jk) : xk.insertBefore(jk, null) : xk.appendChild(jk), Zk(jk, kk.node.id), this.usingVirtualDom && "#text" === jk.nodeName && "STYLE" === xk.nodeName && (null == (ck = xk.rules) ? void 0 : ck.length) > 0 && (xk.rules = []), gx(jk, this.mirror)) {
              const kk = this.mirror.getId(jk),
                mk = this.newDocumentQueue.find((mk => mk.parentId === kk));
              mk && (this.attachDocumentToIframe(mk, jk), this.newDocumentQueue = this.newDocumentQueue.filter((kk => kk !== mk)))
            }(kk.previousId || kk.nextId) && this.legacy_resolveMissingNode(Qk, xk, jk, kk)
          };
        kk.adds.forEach((kk => {
          ck(kk)
        }));
        const xk = Date.now();
        for (; hk.length;) {
          const kk = Xx(hk);
          if (hk.length = 0, Date.now() - xk > 500) {
            this.warn("Timeout in the loop, please check the resolve tree data:", kk);
            break
          }
          for (const mk of kk) {
            Gk.hK(mk.value.parentId) ? Ux(mk, (kk => {
              ck(kk)
            })) : this.debug("Drop resolve tree since there is no parent for the root node.", mk)
          }
        }
        Object.keys(Qk).length && Object.assign(this.legacy_missingNodeRetryMap, Qk), Rx(kk.texts).forEach((mk => {
          var Qk;
          const hk = Gk.hK(mk.id);
          if (!hk) {
            if (kk.removes.find((kk => kk.id === mk.id))) return;
            return this.warnNodeNotFound(kk, mk.id)
          }
          const ck = hk.parentElement;
          if (mk.value && ck && "STYLE" === ck.tagName ? hk.textContent = rG(mk.value, this.cache) : hk.textContent = mk.value, this.usingVirtualDom) {
            const kk = hk.parentNode;
            (null == (Qk = null == kk ? void 0 : kk.rules) ? void 0 : Qk.length) > 0 && (kk.rules = [])
          }
        })), kk.attributes.forEach((mk => {
          var Qk;
          const hk = Gk.hK(mk.id);
          if (!hk) {
            if (kk.removes.find((kk => kk.id === mk.id))) return;
            return this.warnNodeNotFound(kk, mk.id)
          }
          for (const kk in mk.attributes)
            if ("string" === typeof kk) {
              const xk = mk.attributes[kk];
              if (null === xk) hk.removeAttribute(kk), "open" === kk && hJ(hk, mk);
              else if ("string" === typeof xk) try {
                if ("_cssText" === kk && ("LINK" === hk.nodeName || "STYLE" === hk.nodeName)) try {
                  const kk = Gk.getMeta(hk),
                    Qk = cQ({
                      ...kk,
                      attributes: {
                        ...kk.attributes,
                        ...mk.attributes
                      }
                    }, {
                      doc: hk.ownerDocument,
                      mirror: Gk,
                      skipChild: !0,
                      hackCss: !0,
                      cache: this.cache
                    });
                  Object.assign(kk.attributes, mk.attributes);
                  const ck = hk.nextSibling,
                    xk = hk.parentNode;
                  if (Qk && xk) {
                    xk.removeChild(hk), xk.insertBefore(Qk, ck), Gk.replace(mk.id, Qk);
                    break
                  }
                } catch (ck) {}
                if ("value" === kk && "TEXTAREA" === hk.nodeName) {
                  const kk = hk;
                  kk.childNodes.forEach((mk => kk.removeChild(mk)));
                  const mk = null == (Qk = hk.ownerDocument) ? void 0 : Qk.createTextNode(xk);
                  mk && kk.appendChild(mk)
                } else hk.setAttribute(kk, xk);
                "rr_open_mode" === kk && "DIALOG" === hk.nodeName && QJ(hk, mk)
              } catch (Hk) {
                this.warn("An error occurred may due to the checkout feature.", Hk)
              } else if ("style" === kk) {
                const kk = xk,
                  mk = hk;
                for (const Gk in kk)
                  if (!1 === kk[Gk]) mk.style.removeProperty(Gk);
                  else if (kk[Gk] instanceof Array) {
                  const Qk = kk[Gk];
                  mk.style.setProperty(Gk, Qk[0], Qk[1])
                } else {
                  const Qk = kk[Gk];
                  mk.style.setProperty(Gk, Qk)
                }
              }
            }
        }))
      }
      applyScroll(kk, mk) {
        var Gk, Qk;
        const hk = this.mirror.hK(kk.id);
        if (!hk) return this.debugNodeNotFound(kk, kk.id);
        const ck = this.mirror.getMeta(hk);
        if (hk === this.iframe.contentDocument) null == (Gk = this.iframe.contentWindow) || Gk.scrollTo({
          top: kk.y,
          left: kk.x,
          behavior: mk ? "auto" : "smooth"
        });
        else if ((null == ck ? void 0 : ck.type) === Yx.Document) null == (Qk = hk.defaultView) || Qk.scrollTo({
          top: kk.y,
          left: kk.x,
          behavior: mk ? "auto" : "smooth"
        });
        else try {
          hk.scrollTo({
            top: kk.y,
            left: kk.x,
            behavior: mk ? "auto" : "smooth"
          })
        } catch (xk) {}
      }
      applyInput(kk) {
        const mk = this.mirror.hK(kk.id);
        if (!mk) return this.debugNodeNotFound(kk, kk.id);
        try {
          mk.checked = kk.isChecked, mk.value = kk.text
        } catch (Gk) {}
      }
      applySelection(kk) {
        try {
          const mk = new Set,
            Gk = kk.RM.map((kk => {
              let {
                start: Gk,
                startOffset: Qk,
                end: hk,
                endOffset: ck
              } = kk;
              const xk = this.mirror.hK(Gk),
                Hk = this.mirror.hK(hk);
              if (!xk || !Hk) return;
              const Jk = new Range;
              Jk.setStart(xk, Qk), Jk.setEnd(Hk, ck);
              const dk = xk.ownerDocument,
                Zk = null == dk ? void 0 : dk.getSelection();
              return Zk && mk.add(Zk), {
                range: Jk,
                selection: Zk
              }
            }));
          mk.forEach((kk => kk.removeAllRanges())), Gk.forEach((kk => {
            var mk;
            return kk && (null == (mk = kk.selection) ? void 0 : mk.addRange(kk.range))
          }))
        } catch (mk) {}
      }
      applyStyleSheetMutation(kk) {
        var mk;
        let Gk = null;
        kk.styleId ? Gk = this.styleMirror.getStyle(kk.styleId) : kk.id && (Gk = (null == (mk = this.mirror.hK(kk.id)) ? void 0 : mk.sheet) || null), Gk && (kk.source === Sx.StyleSheetRule ? this.applyStyleSheetRule(kk, Gk) : kk.source === Sx.StyleDeclaration && this.applyStyleDeclaration(kk, Gk))
      }
      applyStyleSheetRule(kk, mk) {
        var Gk, Qk, hk, ck;
        if (null == (Gk = kk.adds) || Gk.forEach((kk => {
            let {
              rule: Gk,
              index: Qk
            } = kk;
            try {
              if (Array.isArray(Qk)) {
                const {
                  positions: kk,
                  index: hk
                } = ox(Qk), ck = Cx(mk.cssRules, kk);
                null == ck || ck.insertRule(Gk, hk)
              } else {
                const kk = void 0 === Qk ? void 0 : Math.min(Qk, mk.cssRules.length);
                null == mk || mk.insertRule(Gk, kk)
              }
            } catch (hk) {}
          })), null == (Qk = kk.removes) || Qk.forEach((kk => {
            let {
              index: Gk
            } = kk;
            try {
              if (Array.isArray(Gk)) {
                const {
                  positions: kk,
                  index: Qk
                } = ox(Gk), hk = Cx(mk.cssRules, kk);
                null == hk || hk.deleteRule(Qk || 0)
              } else null == mk || mk.deleteRule(Gk)
            } catch (Qk) {}
          })), "string" === typeof kk.replace) try {
          null == (hk = mk.replace) || hk.call(mk, kk.replace)
        } catch (xk) {}
        if ("string" === typeof kk.replaceSync) try {
          null == (ck = mk.replaceSync) || ck.call(mk, kk.replaceSync)
        } catch (xk) {}
      }
      applyStyleDeclaration(kk, mk) {
        if (kk.set) {
          const Gk = Cx(mk.rules, kk.index);
          (null == Gk ? void 0 : Gk.style) && Gk.style.setProperty(kk.set.property, kk.set.value, kk.set.priority)
        }
        if (kk.remove) {
          const Gk = Cx(mk.rules, kk.index);
          (null == Gk ? void 0 : Gk.style) && Gk.style.removeProperty(kk.remove.property)
        }
      }
      applyAdoptedStyleSheet(kk) {
        var mk;
        const Gk = this.mirror.hK(kk.id);
        if (!Gk) return;
        null == (mk = kk.styles) || mk.forEach((kk => {
          var mk;
          let Qk = null,
            hk = null;
          if (qx(Gk) ? hk = (null == (mk = Gk.ownerDocument) ? void 0 : mk.defaultView) || null : "#document" === Gk.nodeName && (hk = Gk.defaultView), hk) try {
            Qk = new hk.CSSStyleSheet, this.styleMirror.add(Qk, kk.styleId), this.applyStyleSheetRule({
              source: Sx.StyleSheetRule,
              adds: kk.rules
            }, Qk)
          } catch (ck) {}
        }));
        let Qk = 0;
        const hk = (kk, mk) => {
          const Gk = mk.map((kk => this.styleMirror.getStyle(kk))).filter((kk => null !== kk));
          qx(kk) ? kk.shadowRoot.adoptedStyleSheets = Gk : "#document" === kk.nodeName && (kk.adoptedStyleSheets = Gk), Gk.length !== mk.length && Qk < 10 && (setTimeout((() => hk(kk, mk)), 0 + 100 * Qk), Qk++)
        };
        hk(Gk, kk.styleIds)
      }
      legacy_resolveMissingNode(kk, mk, Gk, Qk) {
        const {
          previousId: hk,
          nextId: ck
        } = Qk, xk = hk && kk[hk], Hk = ck && kk[ck];
        if (xk) {
          const {
            node: Qk,
            mutation: hk
          } = xk;
          mk.insertBefore(Qk, Gk), delete kk[hk.node.id], delete this.legacy_missingNodeRetryMap[hk.node.id], (hk.previousId || hk.nextId) && this.legacy_resolveMissingNode(kk, mk, Qk, hk)
        }
        if (Hk) {
          const {
            node: Qk,
            mutation: hk
          } = Hk;
          mk.insertBefore(Qk, Gk.nextSibling), delete kk[hk.node.id], delete this.legacy_missingNodeRetryMap[hk.node.id], (hk.previousId || hk.nextId) && this.legacy_resolveMissingNode(kk, mk, Qk, hk)
        }
      }
      moveAndHover(kk, mk, Gk, Qk, hk) {
        const ck = this.mirror.hK(Gk);
        if (!ck) return this.debugNodeNotFound(hk, Gk);
        const xk = px(ck, this.iframe),
          Hk = kk * xk.absoluteScale + xk.x,
          Jk = mk * xk.absoluteScale + xk.y;
        this.mouse.style.left = `${Hk}px`, this.mouse.style.top = `${Jk}px`, Qk || this.drawMouseTail({
          x: Hk,
          y: Jk
        }), this.hoverElements(ck)
      }
      drawMouseTail(kk) {
        if (!this.mouseTail) return;
        const {
          lineCap: mk,
          lineWidth: Gk,
          strokeStyle: Qk,
          duration: hk
        } = !0 === this.config.mouseTail ? HJ : Object.assign({}, HJ, this.config.mouseTail), ck = () => {
          if (!this.mouseTail) return;
          const kk = this.mouseTail.getContext("2d");
          kk && this.tailPositions.length && (kk.clearRect(0, 0, this.mouseTail.width, this.mouseTail.height), kk.beginPath(), kk.lineWidth = Gk, kk.lineCap = mk, kk.strokeStyle = Qk, kk.moveTo(this.tailPositions[0].x, this.tailPositions[0].y), this.tailPositions.forEach((mk => kk.lineTo(mk.x, mk.y))), kk.stroke())
        };
        this.tailPositions.push(kk), ck(), setTimeout((() => {
          this.tailPositions = this.tailPositions.filter((mk => mk !== kk)), ck()
        }), hk / this.speedService.state.context.timer.speed)
      }
      hoverElements(kk) {
        var mk;
        null == (mk = this.lastHoveredRootNode || this.iframe.contentDocument) || mk.querySelectorAll(".\\:hover").forEach((kk => {
          kk.classList.remove(":hover")
        })), this.lastHoveredRootNode = kk.getRootNode();
        let Gk = kk;
        for (; Gk;) Gk.classList && Gk.classList.add(":hover"), Gk = Gk.parentElement
      }
      isUserInteraction(kk) {
        return kk.type === vx.IncrementalSnapshot && (kk.data.source > Sx.Mutation && kk.data.source <= Sx.Input)
      }
      backToNormal() {
        this.nextUserInteractionEvent = null, this.speedService.state.matches("normal") || (this.speedService.send({
          type: "BACK_TO_NORMAL"
        }), this.emitter.emit(Ex.SkipEnd, {
          speed: this.speedService.state.context.normalSpeed
        }))
      }
      warnNodeNotFound(kk, mk) {
        this.warn(`Node with id '${mk}' not found. `, kk)
      }
      warnCanvasMutationFailed(kk, mk) {
        this.warn("Has error on canvas update", mk, "canvas mutation:", kk)
      }
      debugNodeNotFound(kk, mk) {
        this.debug(`Node with id '${mk}' not found. `, kk)
      }
      warn() {
        if (this.config.showWarning) {
          for (var kk = arguments.length, mk = new Array(kk), Gk = 0; Gk < kk; Gk++) mk[Gk] = arguments[Gk];
          this.config.logger.warn(xJ, ...mk)
        }
      }
      debug() {
        if (this.config.showDebug) {
          for (var kk = arguments.length, mk = new Array(kk), Gk = 0; Gk < kk; Gk++) mk[Gk] = arguments[Gk];
          this.config.logger.log(xJ, ...mk)
        }
      }
    }
    const {
      addCustomEvent: ZJ
    } = vH, {
      freezePage: jJ
    } = vH, {
      takeFullSnapshot: MJ
    } = vH
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);