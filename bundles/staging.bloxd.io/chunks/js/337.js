/*! For license information please see bh5xp.337.4e665ae0.chunk.js.LICENSE.txt */
export const id = 337;
export const ids = [337];
export const modules = {
  43879: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => mg,
      g: () => yg,
      h: () => Fg,
      k: () => DY
    });
    var kt, St = Object.defineProperty,
      Nt = (tt, rt, Bt) => ((tt, rt, Bt) => rt in tt ? St(tt, rt, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: Bt
      }) : tt[rt] = Bt)(tt, "symbol" !== typeof rt ? rt + "" : rt, Bt),
      gt = Object.defineProperty,
      Lt = (tt, rt, Bt) => ((tt, rt, Bt) => rt in tt ? gt(tt, rt, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: Bt
      }) : tt[rt] = Bt)(tt, "symbol" !== typeof rt ? rt + "" : rt, Bt),
      Yt = (tt => (tt[tt.Document = 0] = "Document", tt[tt.DocumentType = 1] = "DocumentType", tt[tt.Element = 2] = "Element", tt[tt.Text = 3] = "Text", tt[tt.CDATA = 4] = "CDATA", tt[tt.Comment = 5] = "Comment", tt))(Yt || {});
    const Dt = {
        Node: ["childNodes", "parentNode", "parentElement", "textContent", "ownerDocument", "firstChild", "lastChild", "nextSibling", "previousSibling"],
        ShadowRoot: ["host", "styleSheets"],
        Element: ["shadowRoot", "querySelector", "querySelectorAll"],
        MutationObserver: []
      },
      dt = {
        Node: ["contains", "getRootNode"],
        ShadowRoot: ["getSelection"],
        Element: [],
        MutationObserver: ["constructor"]
      },
      xt = {},
      nt = {};

    function Ut(tt) {
      if (xt[tt]) return xt[tt];
      const rt = globalThis[tt],
        Bt = rt.prototype,
        kt = tt in Dt ? Dt[tt] : void 0,
        St = Boolean(kt && kt.every((tt => {
          var rt, kt;
          return Boolean(null == (kt = null == (rt = Object.getOwnPropertyDescriptor(Bt, tt)) ? void 0 : rt.get) ? void 0 : kt.toString().includes("[native code]"))
        }))),
        Nt = tt in dt ? dt[tt] : void 0,
        gt = Boolean(Nt && Nt.every((tt => {
          var rt;
          return "function" === typeof Bt[tt] && (null == (rt = Bt[tt]) ? void 0 : rt.toString().includes("[native code]"))
        })));
      if (St && gt && !globalThis.Zone) return xt[tt] = rt.prototype, rt.prototype;
      try {
        const kt = document.createElement("iframe");
        kt.style.display = "none", document.body.appendChild(kt);
        const St = kt.contentWindow;
        if (!St) return rt.prototype;
        const Nt = St[tt].prototype;
        if (!Nt) return kt.remove(), Bt;
        const gt = navigator.userAgent;
        return gt.includes("Safari") && !gt.includes("Chrome") ? (kt.classList.add("rr-block"), kt.setAttribute("__rrwebUntaintedMutationObserver", ""), nt[tt] = () => kt.remove()) : kt.remove(), xt[tt] = Nt
      } catch {
        return Bt
      }
    }
    const Mt = {};

    function it(tt, rt, Bt) {
      var kt, St;
      const Nt = null == (kt = Mt[tt]) ? void 0 : kt[Bt];
      if (Nt) return Nt.call(rt);
      const gt = Ut(tt),
        Lt = null == (St = Object.getOwnPropertyDescriptor(gt, Bt)) ? void 0 : St.get;
      return Lt ? ((Mt[tt] || (Mt[tt] = {}))[Bt] = Lt, Lt.call(rt)) : rt[Bt]
    }
    const Wt = {};

    function ft(tt, rt, Bt) {
      const kt = `${tt}.${String(Bt)}`;
      if (Wt[kt]) return Wt[kt].bind(rt);
      const St = Ut(tt)[Bt];
      return "function" !== typeof St ? rt[Bt] : (Wt[kt] = St, St.bind(rt))
    }
    let Kt = Date.now;
    /[1-9][0-9]{12}/.test(Date.now().toString()) || (Kt = () => (new Date).getTime());
    const Zt = {
      ownerDocument: function(tt) {
        return it("Node", tt, "ownerDocument")
      },
      childNodes: function(tt) {
        return it("Node", tt, "childNodes")
      },
      parentNode: function(tt) {
        return it("Node", tt, "parentNode")
      },
      parentElement: function(tt) {
        return it("Node", tt, "parentElement")
      },
      textContent: function(tt) {
        return it("Node", tt, "textContent")
      },
      firstChild: function(tt) {
        return it("Node", tt, "firstChild")
      },
      lastChild: function(tt) {
        return it("Node", tt, "lastChild")
      },
      nextSibling: function(tt) {
        return it("Node", tt, "nextSibling")
      },
      previousSibling: function(tt) {
        return it("Node", tt, "previousSibling")
      },
      contains: function(tt, rt) {
        return ft("Node", tt, "contains")(rt)
      },
      getRootNode: function(tt) {
        return ft("Node", tt, "getRootNode")()
      },
      host: function(tt) {
        return tt && "host" in tt ? it("ShadowRoot", tt, "host") : null
      },
      styleSheets: function(tt) {
        return tt.styleSheets
      },
      shadowRoot: function(tt) {
        return tt && "shadowRoot" in tt ? it("Element", tt, "shadowRoot") : null
      },
      querySelector: function(tt, rt) {
        return it("Element", tt, "querySelector")(rt)
      },
      querySelectorAll: function(tt, rt) {
        return it("Element", tt, "querySelectorAll")(rt)
      },
      nowTimestamp: Kt,
      mutationObserverCtor: function() {
        return [Ut("MutationObserver").constructor, nt.MutationObserver ?? (() => {})]
      },
      patch: function(tt, rt, Bt) {
        try {
          if (!(rt in tt)) return () => {};
          const kt = tt[rt],
            St = Bt(kt);
          return "function" === typeof St && (St.prototype = St.prototype || {}, Object.defineProperties(St, {
            __rrweb_original__: {
              enumerable: !1,
              value: kt
            }
          })), tt[rt] = St, () => {
            tt[rt] = kt
          }
        } catch {
          return () => {}
        }
      }
    };

    function Xt(tt) {
      return tt.nodeType === tt.ELEMENT_NODE
    }

    function Qt(tt) {
      const rt = tt && "host" in tt && "mode" in tt && Zt.host(tt) || null;
      return Boolean(rt && "shadowRoot" in rt && Zt.shadowRoot(rt) === tt)
    }

    function wt(tt) {
      return "[object ShadowRoot]" === Object.prototype.toString.call(tt)
    }

    function ht(tt) {
      try {
        const Bt = tt.rules || tt.cssRules;
        if (!Bt) return null;
        let kt = tt.href;
        !kt && tt.ownerNode && (kt = tt.ownerNode.baseURI);
        const St = Array.from(Bt, (tt => Ot(tt, kt))).join("");
        return (rt = St).includes(" background-clip: text;") && !rt.includes(" -webkit-background-clip: text;") && (rt = rt.replace(/\sbackground-clip:\s*text;/g, " -webkit-background-clip: text; background-clip: text;")), rt
      } catch (Bt) {
        return null
      }
      var rt
    }

    function Ot(tt, rt) {
      if (function(tt) {
          return "styleSheet" in tt
        }(tt)) {
        let rt;
        try {
          rt = ht(tt.styleSheet) || function(tt) {
            const {
              cssText: rt
            } = tt;
            if (rt.split('"').length < 3) return rt;
            const Bt = ["@import", `url(${JSON.stringify(tt.href)})`];
            return "" === tt.layerName ? Bt.push("layer") : tt.layerName && Bt.push(`layer(${tt.layerName})`), tt.supportsText && Bt.push(`supports(${tt.supportsText})`), tt.media.length && Bt.push(tt.media.mediaText), Bt.join(" ") + ";"
          }(tt)
        } catch (Bt) {
          rt = tt.cssText
        }
        return tt.styleSheet.href ? Tt(rt, tt.styleSheet.href) : rt
      } {
        let Bt = tt.cssText;
        return function(tt) {
          return "selectorText" in tt
        }(tt) && tt.selectorText.includes(":") && (Bt = function(tt) {
          const rt = /(\[(?:[\w-]+)[^\\])(:(?:[\w-]+)\])/gm;
          return tt.replace(rt, "$1\\$2")
        }(Bt)), rt ? Tt(Bt, rt) : Bt
      }
    }
    class jt {
      constructor() {
        Lt(this, "idNodeMap", new Map), Lt(this, "nodeMetaMap", new WeakMap)
      }
      getId(tt) {
        var rt;
        if (!tt) return -1;
        return (null == (rt = this.getMeta(tt)) ? void 0 : rt.id) ?? -1
      }
      getNode(tt) {
        return this.idNodeMap.get(tt) || null
      }
      getIds() {
        return Array.from(this.idNodeMap.keys())
      }
      getMeta(tt) {
        return this.nodeMetaMap.get(tt) || null
      }
      removeNodeFromMap(tt) {
        const rt = this.getId(tt);
        this.idNodeMap.delete(rt), tt.childNodes && tt.childNodes.forEach((tt => this.removeNodeFromMap(tt)))
      }
      has(tt) {
        return this.idNodeMap.has(tt)
      }
      hasNode(tt) {
        return this.nodeMetaMap.has(tt)
      }
      add(tt, rt) {
        const Bt = rt.id;
        this.idNodeMap.set(Bt, tt), this.nodeMetaMap.set(tt, rt)
      }
      replace(tt, rt) {
        const Bt = this.getNode(tt);
        if (Bt) {
          const tt = this.nodeMetaMap.get(Bt);
          tt && this.nodeMetaMap.set(rt, tt)
        }
        this.idNodeMap.set(tt, rt)
      }
      reset() {
        this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
      }
    }

    function Pt() {
      return new jt
    }

    function ct(tt) {
      let {
        element: rt,
        maskInputOptions: Bt,
        tagName: kt,
        type: St,
        value: Nt,
        maskInputFn: gt
      } = tt, Lt = Nt || "";
      const Yt = St && bt(St);
      return (Bt[kt.toLowerCase()] || Yt && Bt[Yt]) && (Lt = gt ? gt(Lt, rt) : "*".repeat(Lt.length)), Lt
    }

    function bt(tt) {
      return tt.toLowerCase()
    }
    const mt = "__rrweb_original__";

    function yt(tt) {
      const rt = tt.type;
      return tt.hasAttribute("data-rr-is-password") ? "password" : rt ? bt(rt) : null
    }

    function Ft(tt, rt) {
      let Bt;
      try {
        Bt = new URL(tt, rt ?? window.location.href)
      } catch (St) {
        return null
      }
      const kt = Bt.pathname.match(/\.([0-9a-z]+)(?:$)/i);
      return (null == kt ? void 0 : kt[1]) ?? null
    }
    const pt = /url\((?:(')([^']*)'|(")(.*?)"|([^)]*))\)/gm,
      st = /^(?:[a-z+]+:)?\/\//i,
      Ct = /^www\..*/i,
      Vt = /^(data:)([^,]*),(.*)/i;

    function Tt(tt, rt) {
      return (tt || "").replace(pt, ((tt, Bt, kt, St, Nt, gt) => {
        const Lt = kt || Nt || gt,
          Yt = Bt || St || "";
        if (!Lt) return tt;
        if (st.test(Lt) || Ct.test(Lt)) return `url(${Yt}${Lt}${Yt})`;
        if (Vt.test(Lt)) return `url(${Yt}${Lt}${Yt})`;
        if ("/" === Lt[0]) return `url(${Yt}${function(tt){let rt="";return rt=tt.indexOf("//")>-1?tt.split("/").slice(0,3).join("/"):tt.split("/")[0],rt=rt.split("?")[0],rt}(rt)+Lt}${Yt})`;
        const Dt = Lt.split("#")[0],
          dt = Lt.substring(Dt.length),
          xt = rt.split("#")[0].split("/"),
          nt = Dt.split("/");
        xt.pop();
        for (const rt of nt) "." !== rt && (".." === rt ? xt.pop() : xt.push(rt));
        return `url(${Yt}${xt.join("/")}${dt}${Yt})`
      }))
    }
    const ut = "(?:/\\*[^*]*\\*/)|[\\s;]",
      Jt = new RegExp(`${ut}|\\b(0)px?`, "g"),
      At = new RegExp(ut, "g");

    function qt(tt) {
      return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? tt.replace(At, "") : tt.replace(Jt, "$1")
    }

    function zt(tt, rt) {
      return function(tt, rt) {
        let Bt = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const kt = Array.from(rt.childNodes),
          St = [];
        let Nt = 0;
        if (kt.length > 1 && tt && "string" === typeof tt) {
          let rt = qt(tt, Bt);
          const gt = rt.length / tt.length;
          for (let Lt = 1; Lt < kt.length; Lt++)
            if (kt[Lt].textContent && "string" === typeof kt[Lt].textContent) {
              const Yt = qt(kt[Lt].textContent, Bt),
                Dt = 100;
              let dt = 3;
              for (; dt < Yt.length && (Yt[dt].match(/[a-zA-Z0-9]/) || -1 !== Yt.indexOf(Yt.substring(0, dt), 1)); dt++);
              for (; dt < Yt.length; dt++) {
                let xt = Yt.substring(0, dt),
                  nt = rt.split(xt),
                  Ut = -1;
                if (2 === nt.length) Ut = nt[0].length;
                else if (nt.length > 2 && "" === nt[0] && "" !== kt[Lt - 1].textContent) Ut = rt.indexOf(xt, 1);
                else if (1 === nt.length) {
                  if (xt = xt.substring(0, xt.length - 1), nt = rt.split(xt), nt.length <= 1) return St.push(tt), St;
                  dt = Dt + 1
                } else dt === Yt.length - 1 && (Ut = rt.indexOf(xt));
                if (nt.length >= 2 && dt > Dt) {
                  const tt = kt[Lt - 1].textContent;
                  if (tt && "string" === typeof tt) {
                    const Bt = qt(tt).length;
                    Ut = rt.indexOf(xt, Bt)
                  } - 1 === Ut && (Ut = nt[0].length)
                }
                if (-1 !== Ut) {
                  let Lt = Math.floor(Ut / gt);
                  for (; Lt > 0 && Lt < tt.length;) {
                    if (Nt += 1, Nt > 50 * kt.length) return St.push(tt), St;
                    const Yt = qt(tt.substring(0, Lt), Bt);
                    if (Yt.length === Ut) {
                      St.push(tt.substring(0, Lt)), tt = tt.substring(Lt), rt = rt.substring(Ut);
                      break
                    }
                    Yt.length < Ut ? Lt += Math.max(1, Math.floor((Ut - Yt.length) / gt)) : Lt -= Math.max(1, Math.floor((Yt.length - Ut) * gt))
                  }
                  break
                }
              }
            }
        }
        return St.push(tt), St
      }(tt, rt).join("/* rr_split */")
    }
    let lt = 1;
    const ot = new RegExp("[^a-z0-9-_:]");

    function et() {
      return lt++
    }
    let Ht, vt;
    const It = /^[^ \t\n\r\u000c]+/,
      Gt = /^[, \t\n\r\u000c]+/;
    const Rt = new WeakMap;

    function Et(tt, rt) {
      return rt && "" !== rt.trim() ? rr(tt, rt) : rt
    }

    function tr(tt) {
      return Boolean("svg" === tt.tagName || tt.ownerSVGElement)
    }

    function rr(tt, rt) {
      let Bt = Rt.get(tt);
      if (Bt || (Bt = tt.createElement("a"), Rt.set(tt, Bt)), rt) {
        if (rt.startsWith("blob:") || rt.startsWith("data:")) return rt
      } else rt = "";
      return Bt.setAttribute("href", rt), Bt.href
    }

    function Br(tt, rt, Bt, kt) {
      return kt ? "src" === Bt || "href" === Bt && ("use" !== rt || "#" !== kt[0]) || "xlink:href" === Bt && "#" !== kt[0] || "background" === Bt && ["table", "td", "th"].includes(rt) ? Et(tt, kt) : "srcset" === Bt ? function(tt, rt) {
        if ("" === rt.trim()) return rt;
        let Bt = 0;

        function kt(tt) {
          let kt;
          const St = tt.exec(rt.substring(Bt));
          return St ? (kt = St[0], Bt += kt.length, kt) : ""
        }
        const St = [];
        for (; kt(Gt), !(Bt >= rt.length);) {
          let Nt = kt(It);
          if ("," === Nt.slice(-1)) Nt = Et(tt, Nt.substring(0, Nt.length - 1)), St.push(Nt);
          else {
            let kt = "";
            Nt = Et(tt, Nt);
            let gt = !1;
            for (;;) {
              const tt = rt.charAt(Bt);
              if ("" === tt) {
                St.push((Nt + kt).trim());
                break
              }
              if (gt) ")" === tt && (gt = !1);
              else {
                if ("," === tt) {
                  Bt += 1, St.push((Nt + kt).trim());
                  break
                }
                "(" === tt && (gt = !0)
              }
              kt += tt, Bt += 1
            }
          }
        }
        return St.join(", ")
      }(tt, kt) : "style" === Bt ? Tt(kt, rr(tt)) : "object" === rt && "data" === Bt ? Et(tt, kt) : kt : kt
    }

    function kr(tt, rt, Bt) {
      return ["video", "audio"].includes(tt) && "autoplay" === bt(rt)
    }

    function Sr(tt, rt, Bt) {
      if (!tt) return !1;
      if (tt.nodeType !== tt.ELEMENT_NODE) return !!Bt && Sr(Zt.parentNode(tt), rt, Bt);
      for (let kt = tt.classList.length; kt--;) {
        const Bt = tt.classList[kt];
        if (rt.test(Bt)) return !0
      }
      return !!Bt && Sr(Zt.parentNode(tt), rt, Bt)
    }

    function Nr(tt, rt, Bt, kt) {
      let St;
      if (Xt(tt)) {
        if (St = tt, !Zt.childNodes(St).length) return !1
      } else {
        if (null === Zt.parentElement(tt)) return !1;
        St = Zt.parentElement(tt)
      }
      try {
        if ("string" === typeof rt) {
          if (kt) {
            if (St.closest(`.${rt}`)) return !0
          } else if (St.classList.contains(rt)) return !0
        } else if (Sr(St, rt, kt)) return !0;
        if (Bt)
          if (kt) {
            if (St.closest(Bt)) return !0
          } else if (St.matches(Bt)) return !0
      } catch (Nt) {}
      return !1
    }

    function gr(tt, rt) {
      const {
        doc: Bt,
        mirror: kt,
        blockClass: St,
        blockSelector: Nt,
        needsMask: gt,
        inlineStylesheet: Lt,
        maskInputOptions: Dt = {},
        maskTextFn: dt,
        maskInputFn: xt,
        dataURLOptions: nt = {},
        inlineImages: Ut,
        recordCanvas: Mt,
        keepIframeSrcFn: it,
        newlyAddedElement: Wt = !1,
        cssCaptured: ft = !1
      } = rt, Kt = function(tt, rt) {
        if (!rt.hasNode(tt)) return;
        const Bt = rt.getId(tt);
        return 1 === Bt ? void 0 : Bt
      }(Bt, kt);
      switch (tt.nodeType) {
        case tt.DOCUMENT_NODE:
          return "CSS1Compat" !== tt.compatMode ? {
            type: Yt.Document,
            childNodes: [],
            compatMode: tt.compatMode
          } : {
            type: Yt.Document,
            childNodes: []
          };
        case tt.DOCUMENT_TYPE_NODE:
          return {
            type: Yt.DocumentType, name: tt.name, publicId: tt.publicId, systemId: tt.systemId, rootId: Kt
          };
        case tt.ELEMENT_NODE:
          return function(tt, rt) {
            const {
              doc: Bt,
              blockClass: kt,
              blockSelector: St,
              inlineStylesheet: Nt,
              maskInputOptions: gt = {},
              maskInputFn: Lt,
              dataURLOptions: Dt = {},
              inlineImages: dt,
              recordCanvas: xt,
              keepIframeSrcFn: nt,
              newlyAddedElement: Ut = !1,
              rootId: Mt
            } = rt, it = function(tt, rt, Bt) {
              try {
                if ("string" === typeof rt) {
                  if (tt.classList.contains(rt)) return !0
                } else
                  for (let Bt = tt.classList.length; Bt--;) {
                    const kt = tt.classList[Bt];
                    if (rt.test(kt)) return !0
                  }
                if (Bt) return tt.matches(Bt)
              } catch (kt) {}
              return !1
            }(tt, kt, St), Wt = function(tt) {
              if (tt instanceof HTMLFormElement) return "form";
              const rt = bt(tt.tagName);
              return ot.test(rt) ? "div" : rt
            }(tt);
            let ft = {};
            const Kt = tt.attributes.length;
            for (let Yt = 0; Yt < Kt; Yt++) {
              const rt = tt.attributes[Yt];
              kr(Wt, rt.name, rt.value) || (ft[rt.name] = Br(Bt, Wt, bt(rt.name), rt.value))
            }
            if ("link" === Wt && Nt) {
              const rt = Array.from(Bt.styleSheets).find((rt => rt.href === tt.href));
              let kt = null;
              rt && (kt = ht(rt)), kt && (delete ft.rel, delete ft.href, ft._cssText = kt)
            }
            if ("style" === Wt && tt.sheet) {
              let rt = ht(tt.sheet);
              rt && (tt.childNodes.length > 1 && (rt = zt(rt, tt)), ft._cssText = rt)
            }
            if (["input", "textarea", "select"].includes(Wt)) {
              const rt = tt.value,
                Bt = tt.checked;
              "radio" !== ft.type && "checkbox" !== ft.type && "submit" !== ft.type && "button" !== ft.type && rt ? ft.value = ct({
                element: tt,
                type: yt(tt),
                tagName: Wt,
                value: rt,
                maskInputOptions: gt,
                maskInputFn: Lt
              }) : Bt && (ft.checked = Bt)
            }
            "option" === Wt && (tt.selected && !gt.select ? ft.selected = !0 : delete ft.selected);
            "dialog" === Wt && tt.open && (ft.rr_open_mode = tt.matches("dialog:modal") ? "modal" : "non-modal");
            if ("canvas" === Wt && xt)
              if ("2d" === tt.__context)(function(tt) {
                const rt = tt.getContext("2d");
                if (!rt) return !0;
                for (let Bt = 0; Bt < tt.width; Bt += 50)
                  for (let kt = 0; kt < tt.height; kt += 50) {
                    const St = rt.getImageData,
                      Nt = mt in St ? St[mt] : St;
                    if (new Uint32Array(Nt.call(rt, Bt, kt, Math.min(50, tt.width - Bt), Math.min(50, tt.height - kt)).data.buffer).some((tt => 0 !== tt))) return !1
                  }
                return !0
              })(tt) || (ft.rr_dataURL = tt.toDataURL(Dt.type, Dt.quality));
              else if (!("__context" in tt)) {
              const rt = tt.toDataURL(Dt.type, Dt.quality),
                kt = Bt.createElement("canvas");
              kt.width = tt.width, kt.height = tt.height;
              rt !== kt.toDataURL(Dt.type, Dt.quality) && (ft.rr_dataURL = rt)
            }
            if ("img" === Wt && dt) {
              Ht || (Ht = Bt.createElement("canvas"), vt = Ht.getContext("2d"));
              const rt = tt,
                kt = rt.currentSrc || rt.getAttribute("src") || "<unknown-src>",
                St = rt.crossOrigin,
                Nt = () => {
                  rt.removeEventListener("load", Nt);
                  try {
                    Ht.width = rt.naturalWidth, Ht.height = rt.naturalHeight, vt.drawImage(rt, 0, 0), ft.rr_dataURL = Ht.toDataURL(Dt.type, Dt.quality)
                  } catch (tt) {
                    if ("anonymous" !== rt.crossOrigin) return rt.crossOrigin = "anonymous", void(rt.complete && 0 !== rt.naturalWidth ? Nt() : rt.addEventListener("load", Nt));
                    console.warn(`Cannot inline img src=${kt}! Error: ${tt}`)
                  }
                  "anonymous" === rt.crossOrigin && (St ? ft.crossOrigin = St : rt.removeAttribute("crossorigin"))
                };
              rt.complete && 0 !== rt.naturalWidth ? Nt() : rt.addEventListener("load", Nt)
            }
            if (["audio", "video"].includes(Wt)) {
              const rt = ft;
              rt.rr_mediaState = tt.paused ? "paused" : "played", rt.rr_mediaCurrentTime = tt.currentTime, rt.rr_mediaPlaybackRate = tt.playbackRate, rt.rr_mediaMuted = tt.muted, rt.rr_mediaLoop = tt.loop, rt.rr_mediaVolume = tt.volume
            }
            Ut || (tt.scrollLeft && (ft.rr_scrollLeft = tt.scrollLeft), tt.scrollTop && (ft.rr_scrollTop = tt.scrollTop));
            if (it) {
              const {
                width: rt,
                height: Bt
              } = tt.getBoundingClientRect();
              ft = {
                class: ft.class,
                rr_width: `${rt}px`,
                rr_height: `${Bt}px`
              }
            }
            "iframe" !== Wt || nt(ft.src) || (tt.contentDocument || (ft.rr_src = ft.src), delete ft.src);
            let Zt;
            try {
              customElements.get(Wt) && (Zt = !0)
            } catch (Xt) {}
            return {
              type: Yt.Element,
              tagName: Wt,
              attributes: ft,
              childNodes: [],
              isSVG: tr(tt) || void 0,
              needBlock: it,
              rootId: Mt,
              isCustom: Zt
            }
          }(tt, {
            doc: Bt,
            blockClass: St,
            blockSelector: Nt,
            inlineStylesheet: Lt,
            maskInputOptions: Dt,
            maskInputFn: xt,
            dataURLOptions: nt,
            inlineImages: Ut,
            recordCanvas: Mt,
            keepIframeSrcFn: it,
            newlyAddedElement: Wt,
            rootId: Kt
          });
        case tt.TEXT_NODE:
          return function(tt, rt) {
            const {
              needsMask: Bt,
              maskTextFn: kt,
              rootId: St,
              cssCaptured: Nt
            } = rt, gt = Zt.parentNode(tt), Lt = gt && gt.tagName;
            let Dt = "";
            const dt = "STYLE" === Lt || void 0,
              xt = "SCRIPT" === Lt || void 0;
            xt ? Dt = "SCRIPT_PLACEHOLDER" : Nt || (Dt = Zt.textContent(tt), dt && Dt && (Dt = Tt(Dt, rr(rt.doc))));
            !dt && !xt && Dt && Bt && (Dt = kt ? kt(Dt, Zt.parentElement(tt)) : Dt.replace(/[\S]/g, "*"));
            return {
              type: Yt.Text,
              textContent: Dt || "",
              rootId: St
            }
          }(tt, {
            doc: Bt,
            needsMask: gt,
            maskTextFn: dt,
            rootId: Kt,
            cssCaptured: ft
          });
        case tt.CDATA_SECTION_NODE:
          return {
            type: Yt.CDATA, textContent: "", rootId: Kt
          };
        case tt.COMMENT_NODE:
          return {
            type: Yt.Comment, textContent: Zt.textContent(tt) || "", rootId: Kt
          };
        default:
          return !1
      }
    }

    function Lr(tt) {
      return void 0 === tt || null === tt ? "" : tt.toLowerCase()
    }

    function Yr(tt) {
      return !0 === tt || "all" === tt ? {
        script: !0,
        comment: !0,
        headFavicon: !0,
        headWhitespace: !0,
        headMetaSocial: !0,
        headMetaRobots: !0,
        headMetaHttpEquiv: !0,
        headMetaVerification: !0,
        headMetaAuthorship: "all" === tt,
        headMetaDescKeywords: "all" === tt,
        headTitleMutations: "all" === tt
      } : tt || {}
    }

    function Dr(tt, rt) {
      const {
        doc: Bt,
        mirror: kt,
        blockClass: St,
        blockSelector: Nt,
        maskTextClass: gt,
        maskTextSelector: Lt,
        skipChild: Dt = !1,
        inlineStylesheet: dt = !0,
        maskInputOptions: xt = {},
        maskTextFn: nt,
        maskInputFn: Ut,
        slimDOMOptions: Mt,
        dataURLOptions: it = {},
        inlineImages: Wt = !1,
        recordCanvas: ft = !1,
        onSerialize: Kt,
        onIframeLoad: ht,
        iframeLoadTimeout: Ot = 5e3,
        onStylesheetLoad: jt,
        stylesheetLoadTimeout: Pt = 5e3,
        keepIframeSrcFn: ct = () => !1,
        newlyAddedElement: bt = !1,
        cssCaptured: mt = !1
      } = rt;
      let {
        needsMask: yt
      } = rt, {
        preserveWhiteSpace: pt = !0
      } = rt;
      if (!yt) {
        yt = Nr(tt, gt, Lt, void 0 === yt)
      }
      const st = gr(tt, {
        doc: Bt,
        mirror: kt,
        blockClass: St,
        blockSelector: Nt,
        needsMask: yt,
        inlineStylesheet: dt,
        maskInputOptions: xt,
        maskTextFn: nt,
        maskInputFn: Ut,
        dataURLOptions: it,
        inlineImages: Wt,
        recordCanvas: ft,
        keepIframeSrcFn: ct,
        newlyAddedElement: bt,
        cssCaptured: mt
      });
      if (!st) return console.warn(tt, "not serialized"), null;
      let Ct;
      Ct = kt.hasNode(tt) ? kt.getId(tt) : function(tt, rt) {
        if (rt.comment && tt.type === Yt.Comment) return !0;
        if (tt.type === Yt.Element) {
          if (rt.script && ("script" === tt.tagName || "link" === tt.tagName && ("preload" === tt.attributes.rel && "script" === tt.attributes.as || "modulepreload" === tt.attributes.rel) || "link" === tt.tagName && "prefetch" === tt.attributes.rel && "string" === typeof tt.attributes.href && "js" === Ft(tt.attributes.href))) return !0;
          if (rt.headFavicon && ("link" === tt.tagName && "shortcut icon" === tt.attributes.rel || "meta" === tt.tagName && (Lr(tt.attributes.name).match(/^msapplication-tile(image|color)$/) || "application-name" === Lr(tt.attributes.name) || "icon" === Lr(tt.attributes.rel) || "apple-touch-icon" === Lr(tt.attributes.rel) || "shortcut icon" === Lr(tt.attributes.rel)))) return !0;
          if ("meta" === tt.tagName) {
            if (rt.headMetaDescKeywords && Lr(tt.attributes.name).match(/^description|keywords$/)) return !0;
            if (rt.headMetaSocial && (Lr(tt.attributes.property).match(/^(og|twitter|fb):/) || Lr(tt.attributes.name).match(/^(og|twitter):/) || "pinterest" === Lr(tt.attributes.name))) return !0;
            if (rt.headMetaRobots && ("robots" === Lr(tt.attributes.name) || "googlebot" === Lr(tt.attributes.name) || "bingbot" === Lr(tt.attributes.name))) return !0;
            if (rt.headMetaHttpEquiv && void 0 !== tt.attributes["http-equiv"]) return !0;
            if (rt.headMetaAuthorship && ("author" === Lr(tt.attributes.name) || "generator" === Lr(tt.attributes.name) || "framework" === Lr(tt.attributes.name) || "publisher" === Lr(tt.attributes.name) || "progid" === Lr(tt.attributes.name) || Lr(tt.attributes.property).match(/^article:/) || Lr(tt.attributes.property).match(/^product:/))) return !0;
            if (rt.headMetaVerification && ("google-site-verification" === Lr(tt.attributes.name) || "yandex-verification" === Lr(tt.attributes.name) || "csrf-token" === Lr(tt.attributes.name) || "p:domain_verify" === Lr(tt.attributes.name) || "verify-v1" === Lr(tt.attributes.name) || "verification" === Lr(tt.attributes.name) || "shopify-checkout-api-token" === Lr(tt.attributes.name))) return !0
          }
        }
        return !1
      }(st, Mt) || !pt && st.type === Yt.Text && !st.textContent.replace(/^\s+|\s+$/gm, "").length ? -2 : et();
      const Vt = Object.assign(st, {
        id: Ct
      });
      if (kt.add(tt, Vt), -2 === Ct) return null;
      Kt && Kt(tt);
      let Tt = !Dt;
      if (Vt.type === Yt.Element) {
        Tt = Tt && !Vt.needBlock, delete Vt.needBlock;
        const rt = Zt.shadowRoot(tt);
        rt && wt(rt) && (Vt.isShadowHost = !0)
      }
      if ((Vt.type === Yt.Document || Vt.type === Yt.Element) && Tt) {
        Mt.headWhitespace && Vt.type === Yt.Element && "head" === Vt.tagName && (pt = !1);
        const rt = {
          doc: Bt,
          mirror: kt,
          blockClass: St,
          blockSelector: Nt,
          needsMask: yt,
          maskTextClass: gt,
          maskTextSelector: Lt,
          skipChild: Dt,
          inlineStylesheet: dt,
          maskInputOptions: xt,
          maskTextFn: nt,
          maskInputFn: Ut,
          slimDOMOptions: Mt,
          dataURLOptions: it,
          inlineImages: Wt,
          recordCanvas: ft,
          preserveWhiteSpace: pt,
          onSerialize: Kt,
          onIframeLoad: ht,
          iframeLoadTimeout: Ot,
          onStylesheetLoad: jt,
          stylesheetLoadTimeout: Pt,
          keepIframeSrcFn: ct,
          cssCaptured: !1
        };
        if (Vt.type === Yt.Element && "textarea" === Vt.tagName && void 0 !== Vt.attributes.value);
        else {
          Vt.type === Yt.Element && void 0 !== Vt.attributes._cssText && "string" === typeof Vt.attributes._cssText && (rt.cssCaptured = !0);
          for (const Bt of Array.from(Zt.childNodes(tt))) {
            const tt = Dr(Bt, rt);
            tt && Vt.childNodes.push(tt)
          }
        }
        let Qt = null;
        if (Xt(tt) && (Qt = Zt.shadowRoot(tt)))
          for (const tt of Array.from(Zt.childNodes(Qt))) {
            const Bt = Dr(tt, rt);
            Bt && (wt(Qt) && (Bt.isShadow = !0), Vt.childNodes.push(Bt))
          }
      }
      const ut = Zt.parentNode(tt);
      return ut && Qt(ut) && wt(ut) && (Vt.isShadow = !0), Vt.type === Yt.Element && "iframe" === Vt.tagName && function(tt, rt, Bt) {
        const kt = tt.contentWindow;
        if (!kt) return;
        let St, Nt = !1;
        try {
          St = kt.document.readyState
        } catch (Lt) {
          return
        }
        if ("complete" !== St) {
          const kt = setTimeout((() => {
            Nt || (rt(), Nt = !0)
          }), Bt);
          return void tt.addEventListener("load", (() => {
            clearTimeout(kt), Nt = !0, rt()
          }))
        }
        const gt = "about:blank";
        if (kt.location.href !== gt || tt.src === gt || "" === tt.src) return setTimeout(rt, 0), tt.addEventListener("load", rt);
        tt.addEventListener("load", rt)
      }(tt, (() => {
        const rt = tt.contentDocument;
        if (rt && ht) {
          const Bt = Dr(rt, {
            doc: rt,
            mirror: kt,
            blockClass: St,
            blockSelector: Nt,
            needsMask: yt,
            maskTextClass: gt,
            maskTextSelector: Lt,
            skipChild: !1,
            inlineStylesheet: dt,
            maskInputOptions: xt,
            maskTextFn: nt,
            maskInputFn: Ut,
            slimDOMOptions: Mt,
            dataURLOptions: it,
            inlineImages: Wt,
            recordCanvas: ft,
            preserveWhiteSpace: pt,
            onSerialize: Kt,
            onIframeLoad: ht,
            iframeLoadTimeout: Ot,
            onStylesheetLoad: jt,
            stylesheetLoadTimeout: Pt,
            keepIframeSrcFn: ct
          });
          Bt && ht(tt, Bt)
        }
      }), Ot), Vt.type === Yt.Element && "link" === Vt.tagName && "string" === typeof Vt.attributes.rel && ("stylesheet" === Vt.attributes.rel || "preload" === Vt.attributes.rel && "string" === typeof Vt.attributes.href && "css" === Ft(Vt.attributes.href)) && function(tt, rt, Bt) {
        let kt, St = !1;
        try {
          kt = tt.sheet
        } catch (gt) {
          return
        }
        if (kt) return;
        const Nt = setTimeout((() => {
          St || (rt(), St = !0)
        }), Bt);
        tt.addEventListener("load", (() => {
          clearTimeout(Nt), St = !0, rt()
        }))
      }(tt, (() => {
        if (jt) {
          const rt = Dr(tt, {
            doc: Bt,
            mirror: kt,
            blockClass: St,
            blockSelector: Nt,
            needsMask: yt,
            maskTextClass: gt,
            maskTextSelector: Lt,
            skipChild: !1,
            inlineStylesheet: dt,
            maskInputOptions: xt,
            maskTextFn: nt,
            maskInputFn: Ut,
            slimDOMOptions: Mt,
            dataURLOptions: it,
            inlineImages: Wt,
            recordCanvas: ft,
            preserveWhiteSpace: pt,
            onSerialize: Kt,
            onIframeLoad: ht,
            iframeLoadTimeout: Ot,
            onStylesheetLoad: jt,
            stylesheetLoadTimeout: Pt,
            keepIframeSrcFn: ct
          });
          rt && jt(tt, rt)
        }
      }), Pt), Vt
    }
    const dr = new RegExp(/(max|min)-device-(width|height)/.source, "g"),
      xr = {
        postcssPlugin: "postcss-custom-selectors",
        prepare: () => ({
          postcssPlugin: "postcss-custom-selectors",
          AtRule: function(tt) {
            tt.params.match(dr) && (tt.params = tt.params.replace(dr, "$1-$2"))
          }
        })
      },
      nr = {
        postcssPlugin: "postcss-hover-classes",
        prepare: function() {
          const tt = [];
          return {
            Rule: function(rt) {
              -1 === tt.indexOf(rt) && (tt.push(rt), rt.selectors.forEach((function(tt) {
                tt.includes(":hover") && (rt.selector += ",\n" + tt.replace(/:hover/g, ".\\:hover"))
              })))
            }
          }
        }
      };

    function Ur(tt) {
      return tt && tt.__esModule && Object.prototype.hasOwnProperty.call(tt, "default") ? tt.default : tt
    }

    function Mr(tt) {
      if (tt.__esModule) return tt;
      var rt = tt.default;
      if ("function" == typeof rt) {
        var Bt = function tt() {
          return this instanceof tt ? Reflect.construct(rt, arguments, this.constructor) : rt.apply(this, arguments)
        };
        Bt.prototype = rt.prototype
      } else Bt = {};
      return Object.defineProperty(Bt, "__esModule", {
        value: !0
      }), Object.keys(tt).forEach((function(rt) {
        var kt = Object.getOwnPropertyDescriptor(tt, rt);
        Object.defineProperty(Bt, rt, kt.get ? kt : {
          enumerable: !0,
          get: function() {
            return tt[rt]
          }
        })
      })), Bt
    }
    var ir, Wr = {
      exports: {}
    };

    function fr() {
      if (ir) return Wr.exports;
      ir = 1;
      var tt = String,
        rt = function() {
          return {
            isColorSupported: !1,
            reset: tt,
            bold: tt,
            dim: tt,
            italic: tt,
            underline: tt,
            inverse: tt,
            hidden: tt,
            strikethrough: tt,
            black: tt,
            red: tt,
            green: tt,
            yellow: tt,
            blue: tt,
            magenta: tt,
            cyan: tt,
            white: tt,
            gray: tt,
            bgBlack: tt,
            bgRed: tt,
            bgGreen: tt,
            bgYellow: tt,
            bgBlue: tt,
            bgMagenta: tt,
            bgCyan: tt,
            bgWhite: tt
          }
        };
      return Wr.exports = rt(), Wr.exports.createColors = rt, Wr.exports
    }
    const Kr = Mr(Object.freeze(Object.defineProperty({
      __proto__: null,
      default: {}
    }, Symbol.toStringTag, {
      value: "Module"
    })));
    var Zr, Xr;

    function Qr() {
      if (Xr) return Zr;
      Xr = 1;
      let tt = fr(),
        rt = Kr;
      class Bt extends Error {
        constructor(tt, rt, kt, St, Nt, gt) {
          super(tt), this.name = "CssSyntaxError", this.reason = tt, Nt && (this.file = Nt), St && (this.source = St), gt && (this.plugin = gt), "undefined" !== typeof rt && "undefined" !== typeof kt && ("number" === typeof rt ? (this.line = rt, this.column = kt) : (this.line = rt.line, this.column = rt.column, this.endLine = kt.line, this.endColumn = kt.column)), this.setMessage(), Error.captureStackTrace && Error.captureStackTrace(this, Bt)
        }
        setMessage() {
          this.message = this.plugin ? this.plugin + ": " : "", this.message += this.file ? this.file : "<css input>", "undefined" !== typeof this.line && (this.message += ":" + this.line + ":" + this.column), this.message += ": " + this.reason
        }
        showSourceCode(Bt) {
          if (!this.source) return "";
          let kt = this.source;
          null == Bt && (Bt = tt.isColorSupported), rt && Bt && (kt = rt(kt));
          let St, Nt, gt = kt.split(/\r?\n/),
            Lt = Math.max(this.line - 3, 0),
            Yt = Math.min(this.line + 2, gt.length),
            Dt = String(Yt).length;
          if (Bt) {
            let {
              bold: rt,
              gray: Bt,
              red: kt
            } = tt.createColors(!0);
            St = tt => rt(kt(tt)), Nt = tt => Bt(tt)
          } else St = Nt = tt => tt;
          return gt.slice(Lt, Yt).map(((tt, rt) => {
            let Bt = Lt + 1 + rt,
              kt = " " + (" " + Bt).slice(-Dt) + " | ";
            if (Bt === this.line) {
              let rt = Nt(kt.replace(/\d/g, " ")) + tt.slice(0, this.column - 1).replace(/[^\t]/g, " ");
              return St(">") + Nt(kt) + tt + "\n " + rt + St("^")
            }
            return " " + Nt(kt) + tt
          })).join("\n")
        }
        toString() {
          let tt = this.showSourceCode();
          return tt && (tt = "\n\n" + tt + "\n"), this.name + ": " + this.message + tt
        }
      }
      return Zr = Bt, Bt.default = Bt, Zr
    }
    var wr, hr, Or, jr, Pr, cr, br, mr, yr, Fr, pr, ar, sr, Cr, Vr, Tr, ur, Jr, Ar, qr, zr, lr, or, er, Hr, vr, Ir, Gr, Rr, Er, tB, rB, BB, kB, SB, NB, gB, LB, YB, DB, dB, xB, nB, UB, MB, iB, WB, fB, KB, ZB, XB, QB, wB, hB = {};

    function OB() {
      return wr || (wr = 1, hB.isClean = Symbol("isClean"), hB.my = Symbol("my")), hB
    }

    function jB() {
      if (Or) return hr;
      Or = 1;
      const tt = {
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
      class rt {
        constructor(tt) {
          this.builder = tt
        }
        atrule(tt, rt) {
          let Bt = "@" + tt.name,
            kt = tt.params ? this.rawValue(tt, "params") : "";
          if ("undefined" !== typeof tt.raws.afterName ? Bt += tt.raws.afterName : kt && (Bt += " "), tt.nodes) this.block(tt, Bt + kt);
          else {
            let St = (tt.raws.between || "") + (rt ? ";" : "");
            this.builder(Bt + kt + St, tt)
          }
        }
        beforeAfter(tt, rt) {
          let Bt;
          Bt = "decl" === tt.type ? this.raw(tt, null, "beforeDecl") : "comment" === tt.type ? this.raw(tt, null, "beforeComment") : "before" === rt ? this.raw(tt, null, "beforeRule") : this.raw(tt, null, "beforeClose");
          let kt = tt.parent,
            St = 0;
          for (; kt && "root" !== kt.type;) St += 1, kt = kt.parent;
          if (Bt.includes("\n")) {
            let rt = this.raw(tt, null, "indent");
            if (rt.length)
              for (let tt = 0; tt < St; tt++) Bt += rt
          }
          return Bt
        }
        block(tt, rt) {
          let Bt, kt = this.raw(tt, "between", "beforeOpen");
          this.builder(rt + kt + "{", tt, "start"), tt.nodes && tt.nodes.length ? (this.body(tt), Bt = this.raw(tt, "after")) : Bt = this.raw(tt, "after", "emptyBody"), Bt && this.builder(Bt), this.builder("}", tt, "end")
        }
        body(tt) {
          let rt = tt.nodes.length - 1;
          for (; rt > 0 && "comment" === tt.nodes[rt].type;) rt -= 1;
          let Bt = this.raw(tt, "semicolon");
          for (let kt = 0; kt < tt.nodes.length; kt++) {
            let St = tt.nodes[kt],
              Nt = this.raw(St, "before");
            Nt && this.builder(Nt), this.stringify(St, rt !== kt || Bt)
          }
        }
        comment(tt) {
          let rt = this.raw(tt, "left", "commentLeft"),
            Bt = this.raw(tt, "right", "commentRight");
          this.builder("/*" + rt + tt.text + Bt + "*/", tt)
        }
        decl(tt, rt) {
          let Bt = this.raw(tt, "between", "colon"),
            kt = tt.prop + Bt + this.rawValue(tt, "value");
          tt.important && (kt += tt.raws.important || " !important"), rt && (kt += ";"), this.builder(kt, tt)
        }
        document(tt) {
          this.body(tt)
        }
        raw(rt, Bt, kt) {
          let St;
          if (kt || (kt = Bt), Bt && (St = rt.raws[Bt], "undefined" !== typeof St)) return St;
          let Nt = rt.parent;
          if ("before" === kt) {
            if (!Nt || "root" === Nt.type && Nt.first === rt) return "";
            if (Nt && "document" === Nt.type) return ""
          }
          if (!Nt) return tt[kt];
          let gt = rt.root();
          if (gt.rawCache || (gt.rawCache = {}), "undefined" !== typeof gt.rawCache[kt]) return gt.rawCache[kt];
          if ("before" === kt || "after" === kt) return this.beforeAfter(rt, kt);
          {
            let tt = "raw" + ((Lt = kt)[0].toUpperCase() + Lt.slice(1));
            this[tt] ? St = this[tt](gt, rt) : gt.walk((tt => {
              if (St = tt.raws[Bt], "undefined" !== typeof St) return !1
            }))
          }
          var Lt;
          return "undefined" === typeof St && (St = tt[kt]), gt.rawCache[kt] = St, St
        }
        rawBeforeClose(tt) {
          let rt;
          return tt.walk((tt => {
            if (tt.nodes && tt.nodes.length > 0 && "undefined" !== typeof tt.raws.after) return rt = tt.raws.after, rt.includes("\n") && (rt = rt.replace(/[^\n]+$/, "")), !1
          })), rt && (rt = rt.replace(/\S/g, "")), rt
        }
        rawBeforeComment(tt, rt) {
          let Bt;
          return tt.walkComments((tt => {
            if ("undefined" !== typeof tt.raws.before) return Bt = tt.raws.before, Bt.includes("\n") && (Bt = Bt.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof Bt ? Bt = this.raw(rt, null, "beforeDecl") : Bt && (Bt = Bt.replace(/\S/g, "")), Bt
        }
        rawBeforeDecl(tt, rt) {
          let Bt;
          return tt.walkDecls((tt => {
            if ("undefined" !== typeof tt.raws.before) return Bt = tt.raws.before, Bt.includes("\n") && (Bt = Bt.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof Bt ? Bt = this.raw(rt, null, "beforeRule") : Bt && (Bt = Bt.replace(/\S/g, "")), Bt
        }
        rawBeforeOpen(tt) {
          let rt;
          return tt.walk((tt => {
            if ("decl" !== tt.type && (rt = tt.raws.between, "undefined" !== typeof rt)) return !1
          })), rt
        }
        rawBeforeRule(tt) {
          let rt;
          return tt.walk((Bt => {
            if (Bt.nodes && (Bt.parent !== tt || tt.first !== Bt) && "undefined" !== typeof Bt.raws.before) return rt = Bt.raws.before, rt.includes("\n") && (rt = rt.replace(/[^\n]+$/, "")), !1
          })), rt && (rt = rt.replace(/\S/g, "")), rt
        }
        rawColon(tt) {
          let rt;
          return tt.walkDecls((tt => {
            if ("undefined" !== typeof tt.raws.between) return rt = tt.raws.between.replace(/[^\s:]/g, ""), !1
          })), rt
        }
        rawEmptyBody(tt) {
          let rt;
          return tt.walk((tt => {
            if (tt.nodes && 0 === tt.nodes.length && (rt = tt.raws.after, "undefined" !== typeof rt)) return !1
          })), rt
        }
        rawIndent(tt) {
          if (tt.raws.indent) return tt.raws.indent;
          let rt;
          return tt.walk((Bt => {
            let kt = Bt.parent;
            if (kt && kt !== tt && kt.parent && kt.parent === tt && "undefined" !== typeof Bt.raws.before) {
              let tt = Bt.raws.before.split("\n");
              return rt = tt[tt.length - 1], rt = rt.replace(/\S/g, ""), !1
            }
          })), rt
        }
        rawSemicolon(tt) {
          let rt;
          return tt.walk((tt => {
            if (tt.nodes && tt.nodes.length && "decl" === tt.last.type && (rt = tt.raws.semicolon, "undefined" !== typeof rt)) return !1
          })), rt
        }
        rawValue(tt, rt) {
          let Bt = tt[rt],
            kt = tt.raws[rt];
          return kt && kt.value === Bt ? kt.raw : Bt
        }
        root(tt) {
          this.body(tt), tt.raws.after && this.builder(tt.raws.after)
        }
        rule(tt) {
          this.block(tt, this.rawValue(tt, "selector")), tt.raws.ownSemicolon && this.builder(tt.raws.ownSemicolon, tt, "end")
        }
        stringify(tt, rt) {
          if (!this[tt.type]) throw new Error("Unknown AST node type " + tt.type + ". Maybe you need to change PostCSS stringifier.");
          this[tt.type](tt, rt)
        }
      }
      return hr = rt, rt.default = rt, hr
    }

    function PB() {
      if (Pr) return jr;
      Pr = 1;
      let tt = jB();

      function rt(rt, Bt) {
        new tt(Bt).stringify(rt)
      }
      return jr = rt, rt.default = rt, jr
    }

    function cB() {
      if (br) return cr;
      br = 1;
      let {
        isClean: tt,
        my: rt
      } = OB(), Bt = Qr(), kt = jB(), St = PB();

      function Nt(tt, rt) {
        let Bt = new tt.constructor;
        for (let kt in tt) {
          if (!Object.prototype.hasOwnProperty.call(tt, kt)) continue;
          if ("proxyCache" === kt) continue;
          let St = tt[kt],
            gt = typeof St;
          "parent" === kt && "object" === gt ? rt && (Bt[kt] = rt) : "source" === kt ? Bt[kt] = St : Array.isArray(St) ? Bt[kt] = St.map((tt => Nt(tt, Bt))) : ("object" === gt && null !== St && (St = Nt(St)), Bt[kt] = St)
        }
        return Bt
      }
      class gt {
        constructor() {
          let Bt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          this.raws = {}, this[tt] = !1, this[rt] = !0;
          for (let tt in Bt)
            if ("nodes" === tt) {
              this.nodes = [];
              for (let rt of Bt[tt]) "function" === typeof rt.clone ? this.append(rt.clone()) : this.append(rt)
            } else this[tt] = Bt[tt]
        }
        addToError(tt) {
          if (tt.postcssNode = this, tt.stack && this.source && /\n\s{4}at /.test(tt.stack)) {
            let rt = this.source;
            tt.stack = tt.stack.replace(/\n\s{4}at /, `$&${rt.input.from}:${rt.start.line}:${rt.start.column}$&`)
          }
          return tt
        }
        after(tt) {
          return this.parent.insertAfter(this, tt), this
        }
        assign() {
          let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          for (let rt in tt) this[rt] = tt[rt];
          return this
        }
        before(tt) {
          return this.parent.insertBefore(this, tt), this
        }
        cleanRaws(tt) {
          delete this.raws.before, delete this.raws.after, tt || delete this.raws.between
        }
        clone() {
          let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            rt = Nt(this);
          for (let Bt in tt) rt[Bt] = tt[Bt];
          return rt
        }
        cloneAfter() {
          let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            rt = this.clone(tt);
          return this.parent.insertAfter(this, rt), rt
        }
        cloneBefore() {
          let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            rt = this.clone(tt);
          return this.parent.insertBefore(this, rt), rt
        }
        error(tt) {
          let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.source) {
            let {
              end: Bt,
              start: kt
            } = this.rangeBy(rt);
            return this.source.input.error(tt, {
              column: kt.column,
              line: kt.line
            }, {
              column: Bt.column,
              line: Bt.line
            }, rt)
          }
          return new Bt(tt)
        }
        getProxyProcessor() {
          return {
            get: (tt, rt) => "proxyOf" === rt ? tt : "root" === rt ? () => tt.root().toProxy() : tt[rt],
            set: (tt, rt, Bt) => (tt[rt] === Bt || (tt[rt] = Bt, "prop" !== rt && "value" !== rt && "name" !== rt && "params" !== rt && "important" !== rt && "text" !== rt || tt.markDirty()), !0)
          }
        }
        markDirty() {
          if (this[tt]) {
            this[tt] = !1;
            let rt = this;
            for (; rt = rt.parent;) rt[tt] = !1
          }
        }
        next() {
          if (!this.parent) return;
          let tt = this.parent.index(this);
          return this.parent.nodes[tt + 1]
        }
        positionBy(tt, rt) {
          let Bt = this.source.start;
          if (tt.index) Bt = this.positionInside(tt.index, rt);
          else if (tt.word) {
            let kt = (rt = this.toString()).indexOf(tt.word); - 1 !== kt && (Bt = this.positionInside(kt, rt))
          }
          return Bt
        }
        positionInside(tt, rt) {
          let Bt = rt || this.toString(),
            kt = this.source.start.column,
            St = this.source.start.line;
          for (let Nt = 0; Nt < tt; Nt++) "\n" === Bt[Nt] ? (kt = 1, St += 1) : kt += 1;
          return {
            column: kt,
            line: St
          }
        }
        prev() {
          if (!this.parent) return;
          let tt = this.parent.index(this);
          return this.parent.nodes[tt - 1]
        }
        rangeBy(tt) {
          let rt = {
              column: this.source.start.column,
              line: this.source.start.line
            },
            Bt = this.source.end ? {
              column: this.source.end.column + 1,
              line: this.source.end.line
            } : {
              column: rt.column + 1,
              line: rt.line
            };
          if (tt.word) {
            let kt = this.toString(),
              St = kt.indexOf(tt.word); - 1 !== St && (rt = this.positionInside(St, kt), Bt = this.positionInside(St + tt.word.length, kt))
          } else tt.start ? rt = {
            column: tt.start.column,
            line: tt.start.line
          } : tt.index && (rt = this.positionInside(tt.index)), tt.end ? Bt = {
            column: tt.end.column,
            line: tt.end.line
          } : "number" === typeof tt.endIndex ? Bt = this.positionInside(tt.endIndex) : tt.index && (Bt = this.positionInside(tt.index + 1));
          return (Bt.line < rt.line || Bt.line === rt.line && Bt.column <= rt.column) && (Bt = {
            column: rt.column + 1,
            line: rt.line
          }), {
            end: Bt,
            start: rt
          }
        }
        raw(tt, rt) {
          return (new kt).raw(this, tt, rt)
        }
        remove() {
          return this.parent && this.parent.removeChild(this), this.parent = void 0, this
        }
        replaceWith() {
          if (this.parent) {
            let kt = this,
              St = !1;
            for (var tt = arguments.length, rt = new Array(tt), Bt = 0; Bt < tt; Bt++) rt[Bt] = arguments[Bt];
            for (let tt of rt) tt === this ? St = !0 : St ? (this.parent.insertAfter(kt, tt), kt = tt) : this.parent.insertBefore(kt, tt);
            St || this.remove()
          }
          return this
        }
        root() {
          let tt = this;
          for (; tt.parent && "document" !== tt.parent.type;) tt = tt.parent;
          return tt
        }
        toJSON(tt, rt) {
          let Bt = {},
            kt = null == rt;
          rt = rt || new Map;
          let St = 0;
          for (let Nt in this) {
            if (!Object.prototype.hasOwnProperty.call(this, Nt)) continue;
            if ("parent" === Nt || "proxyCache" === Nt) continue;
            let tt = this[Nt];
            if (Array.isArray(tt)) Bt[Nt] = tt.map((tt => "object" === typeof tt && tt.toJSON ? tt.toJSON(null, rt) : tt));
            else if ("object" === typeof tt && tt.toJSON) Bt[Nt] = tt.toJSON(null, rt);
            else if ("source" === Nt) {
              let kt = rt.get(tt.input);
              null == kt && (kt = St, rt.set(tt.input, St), St++), Bt[Nt] = {
                end: tt.end,
                inputId: kt,
                start: tt.start
              }
            } else Bt[Nt] = tt
          }
          return kt && (Bt.inputs = [...rt.keys()].map((tt => tt.toJSON()))), Bt
        }
        toProxy() {
          return this.proxyCache || (this.proxyCache = new Proxy(this, this.getProxyProcessor())), this.proxyCache
        }
        toString() {
          let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : St;
          tt.stringify && (tt = tt.stringify);
          let rt = "";
          return tt(this, (tt => {
            rt += tt
          })), rt
        }
        warn(tt, rt, Bt) {
          let kt = {
            node: this
          };
          for (let St in Bt) kt[St] = Bt[St];
          return tt.warn(rt, kt)
        }
        get proxyOf() {
          return this
        }
      }
      return cr = gt, gt.default = gt, cr
    }

    function bB() {
      if (yr) return mr;
      yr = 1;
      let tt = cB();
      class rt extends tt {
        constructor(tt) {
          tt && "undefined" !== typeof tt.value && "string" !== typeof tt.value && (tt = {
            ...tt,
            value: String(tt.value)
          }), super(tt), this.type = "decl"
        }
        get variable() {
          return this.prop.startsWith("--") || "$" === this.prop[0]
        }
      }
      return mr = rt, rt.default = rt, mr
    }

    function mB() {
      if (pr) return Fr;
      pr = 1;
      return Fr = {
        nanoid: function() {
          let tt = "",
            rt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 21;
          for (; rt--;) tt += "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict" [64 * Math.random() | 0];
          return tt
        },
        customAlphabet: function(tt) {
          let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 21;
          return function() {
            let Bt = "",
              kt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : rt;
            for (; kt--;) Bt += tt[Math.random() * tt.length | 0];
            return Bt
          }
        }
      }, Fr
    }

    function yB() {
      if (sr) return ar;
      sr = 1;
      let {
        SourceMapConsumer: tt,
        SourceMapGenerator: rt
      } = Kr, {
        existsSync: Bt,
        readFileSync: kt
      } = Kr, {
        dirname: St,
        join: Nt
      } = Kr;
      class gt {
        constructor(tt, rt) {
          if (!1 === rt.map) return;
          this.loadAnnotation(tt), this.inline = this.startWith(this.annotation, "data:");
          let Bt = rt.map ? rt.map.prev : void 0,
            kt = this.loadMap(rt.from, Bt);
          !this.mapFile && rt.from && (this.mapFile = rt.from), this.mapFile && (this.root = St(this.mapFile)), kt && (this.text = kt)
        }
        consumer() {
          return this.consumerCache || (this.consumerCache = new tt(this.text)), this.consumerCache
        }
        decodeInline(tt) {
          if (/^data:application\/json;charset=utf-?8,/.test(tt) || /^data:application\/json,/.test(tt)) return decodeURIComponent(tt.substr(RegExp.lastMatch.length));
          if (/^data:application\/json;charset=utf-?8;base64,/.test(tt) || /^data:application\/json;base64,/.test(tt)) return rt = tt.substr(RegExp.lastMatch.length), Buffer ? Buffer.from(rt, "base64").toString() : window.atob(rt);
          var rt;
          let Bt = tt.match(/data:application\/json;([^,]+),/)[1];
          throw new Error("Unsupported source map encoding " + Bt)
        }
        getAnnotationURL(tt) {
          return tt.replace(/^\/\*\s*# sourceMappingURL=/, "").trim()
        }
        isMap(tt) {
          return "object" === typeof tt && ("string" === typeof tt.mappings || "string" === typeof tt._mappings || Array.isArray(tt.sections))
        }
        loadAnnotation(tt) {
          let rt = tt.match(/\/\*\s*# sourceMappingURL=/gm);
          if (!rt) return;
          let Bt = tt.lastIndexOf(rt.pop()),
            kt = tt.indexOf("*/", Bt);
          Bt > -1 && kt > -1 && (this.annotation = this.getAnnotationURL(tt.substring(Bt, kt)))
        }
        loadFile(tt) {
          if (this.root = St(tt), Bt(tt)) return this.mapFile = tt, kt(tt, "utf-8").toString().trim()
        }
        loadMap(Bt, kt) {
          if (!1 === kt) return !1;
          if (kt) {
            if ("string" === typeof kt) return kt;
            if ("function" !== typeof kt) {
              if (kt instanceof tt) return rt.fromSourceMap(kt).toString();
              if (kt instanceof rt) return kt.toString();
              if (this.isMap(kt)) return JSON.stringify(kt);
              throw new Error("Unsupported previous source map format: " + kt.toString())
            } {
              let tt = kt(Bt);
              if (tt) {
                let rt = this.loadFile(tt);
                if (!rt) throw new Error("Unable to load previous source map: " + tt.toString());
                return rt
              }
            }
          } else {
            if (this.inline) return this.decodeInline(this.annotation);
            if (this.annotation) {
              let tt = this.annotation;
              return Bt && (tt = Nt(St(Bt), tt)), this.loadFile(tt)
            }
          }
        }
        startWith(tt, rt) {
          return !!tt && tt.substr(0, rt.length) === rt
        }
        withContent() {
          return !!(this.consumer().sourcesContent && this.consumer().sourcesContent.length > 0)
        }
      }
      return ar = gt, gt.default = gt, ar
    }

    function FB() {
      if (Vr) return Cr;
      Vr = 1;
      let {
        SourceMapConsumer: tt,
        SourceMapGenerator: rt
      } = Kr, {
        fileURLToPath: Bt,
        pathToFileURL: kt
      } = Kr, {
        isAbsolute: St,
        resolve: Nt
      } = Kr, {
        nanoid: gt
      } = mB(), Lt = Kr, Yt = Qr(), Dt = yB(), dt = Symbol("fromOffsetCache"), xt = Boolean(tt && rt), nt = Boolean(Nt && St);
      class Ut {
        constructor(tt) {
          let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (null === tt || "undefined" === typeof tt || "object" === typeof tt && !tt.toString) throw new Error(`PostCSS received ${tt} instead of CSS string`);
          if (this.css = tt.toString(), "\ufeff" === this.css[0] || "\ufffe" === this.css[0] ? (this.hasBOM = !0, this.css = this.css.slice(1)) : this.hasBOM = !1, rt.from && (!nt || /^\w+:\/\//.test(rt.from) || St(rt.from) ? this.file = rt.from : this.file = Nt(rt.from)), nt && xt) {
            let tt = new Dt(this.css, rt);
            if (tt.text) {
              this.map = tt;
              let rt = tt.consumer().file;
              !this.file && rt && (this.file = this.mapResolve(rt))
            }
          }
          this.file || (this.id = "<input css " + gt(6) + ">"), this.map && (this.map.file = this.from)
        }
        error(tt, rt, Bt) {
          let St, Nt, gt, Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
          if (rt && "object" === typeof rt) {
            let tt = rt,
              kt = Bt;
            if ("number" === typeof tt.offset) {
              let kt = this.fromOffset(tt.offset);
              rt = kt.line, Bt = kt.col
            } else rt = tt.line, Bt = tt.column;
            if ("number" === typeof kt.offset) {
              let tt = this.fromOffset(kt.offset);
              Nt = tt.line, gt = tt.col
            } else Nt = kt.line, gt = kt.column
          } else if (!Bt) {
            let tt = this.fromOffset(rt);
            rt = tt.line, Bt = tt.col
          }
          let Dt = this.origin(rt, Bt, Nt, gt);
          return St = Dt ? new Yt(tt, void 0 === Dt.endLine ? Dt.line : {
            column: Dt.column,
            line: Dt.line
          }, void 0 === Dt.endLine ? Dt.column : {
            column: Dt.endColumn,
            line: Dt.endLine
          }, Dt.source, Dt.file, Lt.plugin) : new Yt(tt, void 0 === Nt ? rt : {
            column: Bt,
            line: rt
          }, void 0 === Nt ? Bt : {
            column: gt,
            line: Nt
          }, this.css, this.file, Lt.plugin), St.input = {
            column: Bt,
            endColumn: gt,
            endLine: Nt,
            line: rt,
            source: this.css
          }, this.file && (kt && (St.input.url = kt(this.file).toString()), St.input.file = this.file), St
        }
        fromOffset(tt) {
          let rt, Bt;
          if (this[dt]) Bt = this[dt];
          else {
            let tt = this.css.split("\n");
            Bt = new Array(tt.length);
            let rt = 0;
            for (let kt = 0, St = tt.length; kt < St; kt++) Bt[kt] = rt, rt += tt[kt].length + 1;
            this[dt] = Bt
          }
          rt = Bt[Bt.length - 1];
          let kt = 0;
          if (tt >= rt) kt = Bt.length - 1;
          else {
            let rt, St = Bt.length - 2;
            for (; kt < St;)
              if (rt = kt + (St - kt >> 1), tt < Bt[rt]) St = rt - 1;
              else {
                if (!(tt >= Bt[rt + 1])) {
                  kt = rt;
                  break
                }
                kt = rt + 1
              }
          }
          return {
            col: tt - Bt[kt] + 1,
            line: kt + 1
          }
        }
        mapResolve(tt) {
          return /^\w+:\/\//.test(tt) ? tt : Nt(this.map.consumer().sourceRoot || this.map.root || ".", tt)
        }
        origin(tt, rt, Nt, gt) {
          if (!this.map) return !1;
          let Lt, Yt, Dt = this.map.consumer(),
            dt = Dt.originalPositionFor({
              column: rt,
              line: tt
            });
          if (!dt.source) return !1;
          "number" === typeof Nt && (Lt = Dt.originalPositionFor({
            column: gt,
            line: Nt
          })), Yt = St(dt.source) ? kt(dt.source) : new URL(dt.source, this.map.consumer().sourceRoot || kt(this.map.mapFile));
          let xt = {
            column: dt.column,
            endColumn: Lt && Lt.column,
            endLine: Lt && Lt.line,
            line: dt.line,
            url: Yt.toString()
          };
          if ("file:" === Yt.protocol) {
            if (!Bt) throw new Error("file: protocol is not available in this PostCSS build");
            xt.file = Bt(Yt)
          }
          let nt = Dt.sourceContentFor(dt.source);
          return nt && (xt.source = nt), xt
        }
        toJSON() {
          let tt = {};
          for (let rt of ["hasBOM", "css", "file", "id"]) null != this[rt] && (tt[rt] = this[rt]);
          return this.map && (tt.map = {
            ...this.map
          }, tt.map.consumerCache && (tt.map.consumerCache = void 0)), tt
        }
        get from() {
          return this.file || this.id
        }
      }
      return Cr = Ut, Ut.default = Ut, Lt && Lt.registerInput && Lt.registerInput(Ut), Cr
    }

    function pB() {
      if (ur) return Tr;
      ur = 1;
      let {
        SourceMapConsumer: tt,
        SourceMapGenerator: rt
      } = Kr, {
        dirname: Bt,
        relative: kt,
        resolve: St,
        sep: Nt
      } = Kr, {
        pathToFileURL: gt
      } = Kr, Lt = FB(), Yt = Boolean(tt && rt), Dt = Boolean(Bt && St && kt && Nt);
      return Tr = class {
        constructor(tt, rt, Bt, kt) {
          this.stringify = tt, this.mapOpts = Bt.map || {}, this.root = rt, this.opts = Bt, this.css = kt, this.originalCSS = kt, this.usesFileUrls = !this.mapOpts.from && this.mapOpts.absolute, this.memoizedFileURLs = new Map, this.memoizedPaths = new Map, this.memoizedURLs = new Map
        }
        addAnnotation() {
          let tt;
          tt = this.isInline() ? "data:application/json;base64," + this.toBase64(this.map.toString()) : "string" === typeof this.mapOpts.annotation ? this.mapOpts.annotation : "function" === typeof this.mapOpts.annotation ? this.mapOpts.annotation(this.opts.to, this.root) : this.outputFile() + ".map";
          let rt = "\n";
          this.css.includes("\r\n") && (rt = "\r\n"), this.css += rt + "/*# sourceMappingURL=" + tt + " */"
        }
        applyPrevMaps() {
          for (let rt of this.previous()) {
            let kt, St = this.toUrl(this.path(rt.file)),
              Nt = rt.root || Bt(rt.file);
            !1 === this.mapOpts.sourcesContent ? (kt = new tt(rt.text), kt.sourcesContent && (kt.sourcesContent = null)) : kt = rt.consumer(), this.map.applySourceMap(kt, St, this.toUrl(this.path(Nt)))
          }
        }
        clearAnnotation() {
          if (!1 !== this.mapOpts.annotation)
            if (this.root) {
              let tt;
              for (let rt = this.root.nodes.length - 1; rt >= 0; rt--) tt = this.root.nodes[rt], "comment" === tt.type && 0 === tt.text.indexOf("# sourceMappingURL=") && this.root.removeChild(rt)
            } else this.css && (this.css = this.css.replace(/\n*?\/\*#[\S\s]*?\*\/$/gm, ""))
        }
        generate() {
          if (this.clearAnnotation(), Dt && Yt && this.isMap()) return this.generateMap();
          {
            let tt = "";
            return this.stringify(this.root, (rt => {
              tt += rt
            })), [tt]
          }
        }
        generateMap() {
          if (this.root) this.generateString();
          else if (1 === this.previous().length) {
            let tt = this.previous()[0].consumer();
            tt.file = this.outputFile(), this.map = rt.fromSourceMap(tt, {
              ignoreInvalidMapping: !0
            })
          } else this.map = new rt({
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
          this.css = "", this.map = new rt({
            file: this.outputFile(),
            ignoreInvalidMapping: !0
          });
          let tt, Bt, kt = 1,
            St = 1,
            Nt = "<no source>",
            gt = {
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
          this.stringify(this.root, ((rt, Lt, Yt) => {
            if (this.css += rt, Lt && "end" !== Yt && (gt.generated.line = kt, gt.generated.column = St - 1, Lt.source && Lt.source.start ? (gt.source = this.sourcePath(Lt), gt.original.line = Lt.source.start.line, gt.original.column = Lt.source.start.column - 1, this.map.addMapping(gt)) : (gt.source = Nt, gt.original.line = 1, gt.original.column = 0, this.map.addMapping(gt))), tt = rt.match(/\n/g), tt ? (kt += tt.length, Bt = rt.lastIndexOf("\n"), St = rt.length - Bt) : St += rt.length, Lt && "start" !== Yt) {
              let tt = Lt.parent || {
                raws: {}
              };
              ("decl" === Lt.type || "atrule" === Lt.type && !Lt.nodes) && Lt === tt.last && !tt.raws.semicolon || (Lt.source && Lt.source.end ? (gt.source = this.sourcePath(Lt), gt.original.line = Lt.source.end.line, gt.original.column = Lt.source.end.column - 1, gt.generated.line = kt, gt.generated.column = St - 2, this.map.addMapping(gt)) : (gt.source = Nt, gt.original.line = 1, gt.original.column = 0, gt.generated.line = kt, gt.generated.column = St - 1, this.map.addMapping(gt)))
            }
          }))
        }
        isAnnotation() {
          return !!this.isInline() || ("undefined" !== typeof this.mapOpts.annotation ? this.mapOpts.annotation : !this.previous().length || this.previous().some((tt => tt.annotation)))
        }
        isInline() {
          if ("undefined" !== typeof this.mapOpts.inline) return this.mapOpts.inline;
          let tt = this.mapOpts.annotation;
          return ("undefined" === typeof tt || !0 === tt) && (!this.previous().length || this.previous().some((tt => tt.inline)))
        }
        isMap() {
          return "undefined" !== typeof this.opts.map ? !!this.opts.map : this.previous().length > 0
        }
        isSourcesContent() {
          return "undefined" !== typeof this.mapOpts.sourcesContent ? this.mapOpts.sourcesContent : !this.previous().length || this.previous().some((tt => tt.withContent()))
        }
        outputFile() {
          return this.opts.to ? this.path(this.opts.to) : this.opts.from ? this.path(this.opts.from) : "to.css"
        }
        path(tt) {
          if (this.mapOpts.absolute) return tt;
          if (60 === tt.charCodeAt(0)) return tt;
          if (/^\w+:\/\//.test(tt)) return tt;
          let rt = this.memoizedPaths.get(tt);
          if (rt) return rt;
          let Nt = this.opts.to ? Bt(this.opts.to) : ".";
          "string" === typeof this.mapOpts.annotation && (Nt = Bt(St(Nt, this.mapOpts.annotation)));
          let gt = kt(Nt, tt);
          return this.memoizedPaths.set(tt, gt), gt
        }
        previous() {
          if (!this.previousMaps)
            if (this.previousMaps = [], this.root) this.root.walk((tt => {
              if (tt.source && tt.source.input.map) {
                let rt = tt.source.input.map;
                this.previousMaps.includes(rt) || this.previousMaps.push(rt)
              }
            }));
            else {
              let tt = new Lt(this.originalCSS, this.opts);
              tt.map && this.previousMaps.push(tt.map)
            } return this.previousMaps
        }
        setSourcesContent() {
          let tt = {};
          if (this.root) this.root.walk((rt => {
            if (rt.source) {
              let Bt = rt.source.input.from;
              if (Bt && !tt[Bt]) {
                tt[Bt] = !0;
                let kt = this.usesFileUrls ? this.toFileUrl(Bt) : this.toUrl(this.path(Bt));
                this.map.setSourceContent(kt, rt.source.input.css)
              }
            }
          }));
          else if (this.css) {
            let tt = this.opts.from ? this.toUrl(this.path(this.opts.from)) : "<no source>";
            this.map.setSourceContent(tt, this.css)
          }
        }
        sourcePath(tt) {
          return this.mapOpts.from ? this.toUrl(this.mapOpts.from) : this.usesFileUrls ? this.toFileUrl(tt.source.input.from) : this.toUrl(this.path(tt.source.input.from))
        }
        toBase64(tt) {
          return Buffer ? Buffer.from(tt).toString("base64") : window.btoa(unescape(encodeURIComponent(tt)))
        }
        toFileUrl(tt) {
          let rt = this.memoizedFileURLs.get(tt);
          if (rt) return rt;
          if (gt) {
            let rt = gt(tt).toString();
            return this.memoizedFileURLs.set(tt, rt), rt
          }
          throw new Error("`map.absolute` option is not available in this PostCSS build")
        }
        toUrl(tt) {
          let rt = this.memoizedURLs.get(tt);
          if (rt) return rt;
          "\\" === Nt && (tt = tt.replace(/\\/g, "/"));
          let Bt = encodeURI(tt).replace(/[#?]/g, encodeURIComponent);
          return this.memoizedURLs.set(tt, Bt), Bt
        }
      }
    }

    function aB() {
      if (Ar) return Jr;
      Ar = 1;
      let tt = cB();
      class rt extends tt {
        constructor(tt) {
          super(tt), this.type = "comment"
        }
      }
      return Jr = rt, rt.default = rt, Jr
    }

    function sB() {
      if (zr) return qr;
      zr = 1;
      let tt, rt, Bt, kt, {
          isClean: St,
          my: Nt
        } = OB(),
        gt = bB(),
        Lt = aB(),
        Yt = cB();

      function Dt(tt) {
        return tt.map((tt => (tt.nodes && (tt.nodes = Dt(tt.nodes)), delete tt.source, tt)))
      }

      function dt(tt) {
        if (tt[St] = !1, tt.proxyOf.nodes)
          for (let rt of tt.proxyOf.nodes) dt(rt)
      }
      class xt extends Yt {
        append() {
          for (var tt = arguments.length, rt = new Array(tt), Bt = 0; Bt < tt; Bt++) rt[Bt] = arguments[Bt];
          for (let kt of rt) {
            let tt = this.normalize(kt, this.last);
            for (let rt of tt) this.proxyOf.nodes.push(rt)
          }
          return this.markDirty(), this
        }
        cleanRaws(tt) {
          if (super.cleanRaws(tt), this.nodes)
            for (let rt of this.nodes) rt.cleanRaws(tt)
        }
        each(tt) {
          if (!this.proxyOf.nodes) return;
          let rt, Bt, kt = this.getIterator();
          for (; this.indexes[kt] < this.proxyOf.nodes.length && (rt = this.indexes[kt], Bt = tt(this.proxyOf.nodes[rt], rt), !1 !== Bt);) this.indexes[kt] += 1;
          return delete this.indexes[kt], Bt
        }
        every(tt) {
          return this.nodes.every(tt)
        }
        getIterator() {
          this.lastEach || (this.lastEach = 0), this.indexes || (this.indexes = {}), this.lastEach += 1;
          let tt = this.lastEach;
          return this.indexes[tt] = 0, tt
        }
        getProxyProcessor() {
          return {
            get: (tt, rt) => "proxyOf" === rt ? tt : tt[rt] ? "each" === rt || "string" === typeof rt && rt.startsWith("walk") ? function() {
              for (var Bt = arguments.length, kt = new Array(Bt), St = 0; St < Bt; St++) kt[St] = arguments[St];
              return tt[rt](...kt.map((tt => "function" === typeof tt ? (rt, Bt) => tt(rt.toProxy(), Bt) : tt)))
            } : "every" === rt || "some" === rt ? Bt => tt[rt]((function(tt) {
              for (var rt = arguments.length, kt = new Array(rt > 1 ? rt - 1 : 0), St = 1; St < rt; St++) kt[St - 1] = arguments[St];
              return Bt(tt.toProxy(), ...kt)
            })) : "root" === rt ? () => tt.root().toProxy() : "nodes" === rt ? tt.nodes.map((tt => tt.toProxy())) : "first" === rt || "last" === rt ? tt[rt].toProxy() : tt[rt] : tt[rt],
            set: (tt, rt, Bt) => (tt[rt] === Bt || (tt[rt] = Bt, "name" !== rt && "params" !== rt && "selector" !== rt || tt.markDirty()), !0)
          }
        }
        index(tt) {
          return "number" === typeof tt ? tt : (tt.proxyOf && (tt = tt.proxyOf), this.proxyOf.nodes.indexOf(tt))
        }
        insertAfter(tt, rt) {
          let Bt, kt = this.index(tt),
            St = this.normalize(rt, this.proxyOf.nodes[kt]).reverse();
          kt = this.index(tt);
          for (let Nt of St) this.proxyOf.nodes.splice(kt + 1, 0, Nt);
          for (let Nt in this.indexes) Bt = this.indexes[Nt], kt < Bt && (this.indexes[Nt] = Bt + St.length);
          return this.markDirty(), this
        }
        insertBefore(tt, rt) {
          let Bt, kt = this.index(tt),
            St = 0 === kt && "prepend",
            Nt = this.normalize(rt, this.proxyOf.nodes[kt], St).reverse();
          kt = this.index(tt);
          for (let gt of Nt) this.proxyOf.nodes.splice(kt, 0, gt);
          for (let gt in this.indexes) Bt = this.indexes[gt], kt <= Bt && (this.indexes[gt] = Bt + Nt.length);
          return this.markDirty(), this
        }
        normalize(kt, Yt) {
          if ("string" === typeof kt) kt = Dt(tt(kt).nodes);
          else if ("undefined" === typeof kt) kt = [];
          else if (Array.isArray(kt)) {
            kt = kt.slice(0);
            for (let tt of kt) tt.parent && tt.parent.removeChild(tt, "ignore")
          } else if ("root" === kt.type && "document" !== this.type) {
            kt = kt.nodes.slice(0);
            for (let tt of kt) tt.parent && tt.parent.removeChild(tt, "ignore")
          } else if (kt.type) kt = [kt];
          else if (kt.prop) {
            if ("undefined" === typeof kt.value) throw new Error("Value field is missed in node creation");
            "string" !== typeof kt.value && (kt.value = String(kt.value)), kt = [new gt(kt)]
          } else if (kt.selector) kt = [new rt(kt)];
          else if (kt.name) kt = [new Bt(kt)];
          else {
            if (!kt.text) throw new Error("Unknown node type in node creation");
            kt = [new Lt(kt)]
          }
          return kt.map((tt => (tt[Nt] || xt.rebuild(tt), (tt = tt.proxyOf).parent && tt.parent.removeChild(tt), tt[St] && dt(tt), "undefined" === typeof tt.raws.before && Yt && "undefined" !== typeof Yt.raws.before && (tt.raws.before = Yt.raws.before.replace(/\S/g, "")), tt.parent = this.proxyOf, tt)))
        }
        prepend() {
          for (var tt = arguments.length, rt = new Array(tt), Bt = 0; Bt < tt; Bt++) rt[Bt] = arguments[Bt];
          rt = rt.reverse();
          for (let kt of rt) {
            let tt = this.normalize(kt, this.first, "prepend").reverse();
            for (let rt of tt) this.proxyOf.nodes.unshift(rt);
            for (let rt in this.indexes) this.indexes[rt] = this.indexes[rt] + tt.length
          }
          return this.markDirty(), this
        }
        push(tt) {
          return tt.parent = this, this.proxyOf.nodes.push(tt), this
        }
        removeAll() {
          for (let tt of this.proxyOf.nodes) tt.parent = void 0;
          return this.proxyOf.nodes = [], this.markDirty(), this
        }
        removeChild(tt) {
          let rt;
          tt = this.index(tt), this.proxyOf.nodes[tt].parent = void 0, this.proxyOf.nodes.splice(tt, 1);
          for (let Bt in this.indexes) rt = this.indexes[Bt], rt >= tt && (this.indexes[Bt] = rt - 1);
          return this.markDirty(), this
        }
        replaceValues(tt, rt, Bt) {
          return Bt || (Bt = rt, rt = {}), this.walkDecls((kt => {
            rt.props && !rt.props.includes(kt.prop) || rt.fast && !kt.value.includes(rt.fast) || (kt.value = kt.value.replace(tt, Bt))
          })), this.markDirty(), this
        }
        some(tt) {
          return this.nodes.some(tt)
        }
        walk(tt) {
          return this.each(((rt, Bt) => {
            let kt;
            try {
              kt = tt(rt, Bt)
            } catch (St) {
              throw rt.addToError(St)
            }
            return !1 !== kt && rt.walk && (kt = rt.walk(tt)), kt
          }))
        }
        walkAtRules(tt, rt) {
          return rt ? tt instanceof RegExp ? this.walk(((Bt, kt) => {
            if ("atrule" === Bt.type && tt.test(Bt.name)) return rt(Bt, kt)
          })) : this.walk(((Bt, kt) => {
            if ("atrule" === Bt.type && Bt.name === tt) return rt(Bt, kt)
          })) : (rt = tt, this.walk(((tt, Bt) => {
            if ("atrule" === tt.type) return rt(tt, Bt)
          })))
        }
        walkComments(tt) {
          return this.walk(((rt, Bt) => {
            if ("comment" === rt.type) return tt(rt, Bt)
          }))
        }
        walkDecls(tt, rt) {
          return rt ? tt instanceof RegExp ? this.walk(((Bt, kt) => {
            if ("decl" === Bt.type && tt.test(Bt.prop)) return rt(Bt, kt)
          })) : this.walk(((Bt, kt) => {
            if ("decl" === Bt.type && Bt.prop === tt) return rt(Bt, kt)
          })) : (rt = tt, this.walk(((tt, Bt) => {
            if ("decl" === tt.type) return rt(tt, Bt)
          })))
        }
        walkRules(tt, rt) {
          return rt ? tt instanceof RegExp ? this.walk(((Bt, kt) => {
            if ("rule" === Bt.type && tt.test(Bt.selector)) return rt(Bt, kt)
          })) : this.walk(((Bt, kt) => {
            if ("rule" === Bt.type && Bt.selector === tt) return rt(Bt, kt)
          })) : (rt = tt, this.walk(((tt, Bt) => {
            if ("rule" === tt.type) return rt(tt, Bt)
          })))
        }
        get first() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[0]
        }
        get last() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[this.proxyOf.nodes.length - 1]
        }
      }
      return xt.registerParse = rt => {
        tt = rt
      }, xt.registerRule = tt => {
        rt = tt
      }, xt.registerAtRule = tt => {
        Bt = tt
      }, xt.registerRoot = tt => {
        kt = tt
      }, qr = xt, xt.default = xt, xt.rebuild = tt => {
        "atrule" === tt.type ? Object.setPrototypeOf(tt, Bt.prototype) : "rule" === tt.type ? Object.setPrototypeOf(tt, rt.prototype) : "decl" === tt.type ? Object.setPrototypeOf(tt, gt.prototype) : "comment" === tt.type ? Object.setPrototypeOf(tt, Lt.prototype) : "root" === tt.type && Object.setPrototypeOf(tt, kt.prototype), tt[Nt] = !0, tt.nodes && tt.nodes.forEach((tt => {
          xt.rebuild(tt)
        }))
      }, qr
    }

    function CB() {
      if (or) return lr;
      or = 1;
      let tt, rt, Bt = sB();
      class kt extends Bt {
        constructor(tt) {
          super({
            type: "document",
            ...tt
          }), this.nodes || (this.nodes = [])
        }
        toResult() {
          let Bt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new tt(new rt, this, Bt).stringify()
        }
      }
      return kt.registerLazyResult = rt => {
        tt = rt
      }, kt.registerProcessor = tt => {
        rt = tt
      }, lr = kt, kt.default = kt, lr
    }

    function VB() {
      if (Hr) return er;
      Hr = 1;
      let tt = {};
      return er = function(rt) {
        tt[rt] || (tt[rt] = !0, "undefined" !== typeof console && console.warn && console.warn(rt))
      }
    }

    function TB() {
      if (Ir) return vr;
      Ir = 1;
      class tt {
        constructor(tt) {
          let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.type = "warning", this.text = tt, rt.node && rt.node.source) {
            let tt = rt.node.rangeBy(rt);
            this.line = tt.start.line, this.column = tt.start.column, this.endLine = tt.end.line, this.endColumn = tt.end.column
          }
          for (let Bt in rt) this[Bt] = rt[Bt]
        }
        toString() {
          return this.node ? this.node.error(this.text, {
            index: this.index,
            plugin: this.plugin,
            word: this.word
          }).message : this.plugin ? this.plugin + ": " + this.text : this.text
        }
      }
      return vr = tt, tt.default = tt, vr
    }

    function uB() {
      if (Rr) return Gr;
      Rr = 1;
      let tt = TB();
      class rt {
        constructor(tt, rt, Bt) {
          this.processor = tt, this.messages = [], this.root = rt, this.opts = Bt, this.css = void 0, this.map = void 0
        }
        toString() {
          return this.css
        }
        warn(rt) {
          let Bt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          Bt.plugin || this.lastPlugin && this.lastPlugin.postcssPlugin && (Bt.plugin = this.lastPlugin.postcssPlugin);
          let kt = new tt(rt, Bt);
          return this.messages.push(kt), kt
        }
        warnings() {
          return this.messages.filter((tt => "warning" === tt.type))
        }
        get content() {
          return this.css
        }
      }
      return Gr = rt, rt.default = rt, Gr
    }

    function JB() {
      if (BB) return rB;
      BB = 1;
      let tt = sB();
      class rt extends tt {
        constructor(tt) {
          super(tt), this.type = "atrule"
        }
        append() {
          return this.proxyOf.nodes || (this.nodes = []), super.append(...arguments)
        }
        prepend() {
          return this.proxyOf.nodes || (this.nodes = []), super.prepend(...arguments)
        }
      }
      return rB = rt, rt.default = rt, tt.registerAtRule(rt), rB
    }

    function AB() {
      if (SB) return kB;
      SB = 1;
      let tt, rt, Bt = sB();
      class kt extends Bt {
        constructor(tt) {
          super(tt), this.type = "root", this.nodes || (this.nodes = [])
        }
        normalize(tt, rt, Bt) {
          let kt = super.normalize(tt);
          if (rt)
            if ("prepend" === Bt) this.nodes.length > 1 ? rt.raws.before = this.nodes[1].raws.before : delete rt.raws.before;
            else if (this.first !== rt)
            for (let St of kt) St.raws.before = rt.raws.before;
          return kt
        }
        removeChild(tt, rt) {
          let Bt = this.index(tt);
          return !rt && 0 === Bt && this.nodes.length > 1 && (this.nodes[1].raws.before = this.nodes[Bt].raws.before), super.removeChild(tt)
        }
        toResult() {
          let Bt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new tt(new rt, this, Bt).stringify()
        }
      }
      return kt.registerLazyResult = rt => {
        tt = rt
      }, kt.registerProcessor = tt => {
        rt = tt
      }, kB = kt, kt.default = kt, Bt.registerRoot(kt), kB
    }

    function qB() {
      if (gB) return NB;
      gB = 1;
      let tt = {
        comma: rt => tt.split(rt, [","], !0),
        space: rt => tt.split(rt, [" ", "\n", "\t"]),
        split(tt, rt, Bt) {
          let kt = [],
            St = "",
            Nt = !1,
            gt = 0,
            Lt = !1,
            Yt = "",
            Dt = !1;
          for (let dt of tt) Dt ? Dt = !1 : "\\" === dt ? Dt = !0 : Lt ? dt === Yt && (Lt = !1) : '"' === dt || "'" === dt ? (Lt = !0, Yt = dt) : "(" === dt ? gt += 1 : ")" === dt ? gt > 0 && (gt -= 1) : 0 === gt && rt.includes(dt) && (Nt = !0), Nt ? ("" !== St && kt.push(St.trim()), St = "", Nt = !1) : St += dt;
          return (Bt || "" !== St) && kt.push(St.trim()), kt
        }
      };
      return NB = tt, tt.default = tt, NB
    }

    function zB() {
      if (YB) return LB;
      YB = 1;
      let tt = sB(),
        rt = qB();
      class Bt extends tt {
        constructor(tt) {
          super(tt), this.type = "rule", this.nodes || (this.nodes = [])
        }
        get selectors() {
          return rt.comma(this.selector)
        }
        set selectors(tt) {
          let rt = this.selector ? this.selector.match(/,\s*/) : null,
            Bt = rt ? rt[0] : "," + this.raw("between", "beforeOpen");
          this.selector = tt.join(Bt)
        }
      }
      return LB = Bt, Bt.default = Bt, tt.registerRule(Bt), LB
    }

    function lB() {
      if (dB) return DB;
      dB = 1;
      let tt = bB(),
        rt = function() {
          if (tB) return Er;
          tB = 1;
          const tt = "'".charCodeAt(0),
            rt = '"'.charCodeAt(0),
            Bt = "\\".charCodeAt(0),
            kt = "/".charCodeAt(0),
            St = "\n".charCodeAt(0),
            Nt = " ".charCodeAt(0),
            gt = "\f".charCodeAt(0),
            Lt = "\t".charCodeAt(0),
            Yt = "\r".charCodeAt(0),
            Dt = "[".charCodeAt(0),
            dt = "]".charCodeAt(0),
            xt = "(".charCodeAt(0),
            nt = ")".charCodeAt(0),
            Ut = "{".charCodeAt(0),
            Mt = "}".charCodeAt(0),
            it = ";".charCodeAt(0),
            Wt = "*".charCodeAt(0),
            ft = ":".charCodeAt(0),
            Kt = "@".charCodeAt(0),
            Zt = /[\t\n\f\r "#'()/;[\\\]{}]/g,
            Xt = /[\t\n\f\r !"#'():;@[\\\]{}]|\/(?=\*)/g,
            Qt = /.[\r\n"'(/\\]/,
            wt = /[\da-f]/i;
          return Er = function(ht) {
            let Ot, jt, Pt, ct, bt, mt, yt, Ft, pt, st, Ct = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
              Vt = ht.css.valueOf(),
              Tt = Ct.ignoreErrors,
              ut = Vt.length,
              Jt = 0,
              At = [],
              qt = [];

            function zt(tt) {
              throw ht.error("Unclosed " + tt, Jt)
            }
            return {
              back: function(tt) {
                qt.push(tt)
              },
              endOfFile: function() {
                return 0 === qt.length && Jt >= ut
              },
              nextToken: function(ht) {
                if (qt.length) return qt.pop();
                if (Jt >= ut) return;
                let Ct = !!ht && ht.ignoreUnclosed;
                switch (Ot = Vt.charCodeAt(Jt), Ot) {
                  case St:
                  case Nt:
                  case Lt:
                  case Yt:
                  case gt:
                    jt = Jt;
                    do {
                      jt += 1, Ot = Vt.charCodeAt(jt)
                    } while (Ot === Nt || Ot === St || Ot === Lt || Ot === Yt || Ot === gt);
                    st = ["space", Vt.slice(Jt, jt)], Jt = jt - 1;
                    break;
                  case Dt:
                  case dt:
                  case Ut:
                  case Mt:
                  case ft:
                  case it:
                  case nt: {
                    let tt = String.fromCharCode(Ot);
                    st = [tt, tt, Jt];
                    break
                  }
                  case xt:
                    if (Ft = At.length ? At.pop()[1] : "", pt = Vt.charCodeAt(Jt + 1), "url" === Ft && pt !== tt && pt !== rt && pt !== Nt && pt !== St && pt !== Lt && pt !== gt && pt !== Yt) {
                      jt = Jt;
                      do {
                        if (mt = !1, jt = Vt.indexOf(")", jt + 1), -1 === jt) {
                          if (Tt || Ct) {
                            jt = Jt;
                            break
                          }
                          zt("bracket")
                        }
                        for (yt = jt; Vt.charCodeAt(yt - 1) === Bt;) yt -= 1, mt = !mt
                      } while (mt);
                      st = ["brackets", Vt.slice(Jt, jt + 1), Jt, jt], Jt = jt
                    } else jt = Vt.indexOf(")", Jt + 1), ct = Vt.slice(Jt, jt + 1), -1 === jt || Qt.test(ct) ? st = ["(", "(", Jt] : (st = ["brackets", ct, Jt, jt], Jt = jt);
                    break;
                  case tt:
                  case rt:
                    Pt = Ot === tt ? "'" : '"', jt = Jt;
                    do {
                      if (mt = !1, jt = Vt.indexOf(Pt, jt + 1), -1 === jt) {
                        if (Tt || Ct) {
                          jt = Jt + 1;
                          break
                        }
                        zt("string")
                      }
                      for (yt = jt; Vt.charCodeAt(yt - 1) === Bt;) yt -= 1, mt = !mt
                    } while (mt);
                    st = ["string", Vt.slice(Jt, jt + 1), Jt, jt], Jt = jt;
                    break;
                  case Kt:
                    Zt.lastIndex = Jt + 1, Zt.test(Vt), jt = 0 === Zt.lastIndex ? Vt.length - 1 : Zt.lastIndex - 2, st = ["at-word", Vt.slice(Jt, jt + 1), Jt, jt], Jt = jt;
                    break;
                  case Bt:
                    for (jt = Jt, bt = !0; Vt.charCodeAt(jt + 1) === Bt;) jt += 1, bt = !bt;
                    if (Ot = Vt.charCodeAt(jt + 1), bt && Ot !== kt && Ot !== Nt && Ot !== St && Ot !== Lt && Ot !== Yt && Ot !== gt && (jt += 1, wt.test(Vt.charAt(jt)))) {
                      for (; wt.test(Vt.charAt(jt + 1));) jt += 1;
                      Vt.charCodeAt(jt + 1) === Nt && (jt += 1)
                    }
                    st = ["word", Vt.slice(Jt, jt + 1), Jt, jt], Jt = jt;
                    break;
                  default:
                    Ot === kt && Vt.charCodeAt(Jt + 1) === Wt ? (jt = Vt.indexOf("*/", Jt + 2) + 1, 0 === jt && (Tt || Ct ? jt = Vt.length : zt("comment")), st = ["comment", Vt.slice(Jt, jt + 1), Jt, jt], Jt = jt) : (Xt.lastIndex = Jt + 1, Xt.test(Vt), jt = 0 === Xt.lastIndex ? Vt.length - 1 : Xt.lastIndex - 2, st = ["word", Vt.slice(Jt, jt + 1), Jt, jt], At.push(st), Jt = jt)
                }
                return Jt++, st
              },
              position: function() {
                return Jt
              }
            }
          }, Er
        }(),
        Bt = aB(),
        kt = JB(),
        St = AB(),
        Nt = zB();
      const gt = {
        empty: !0,
        space: !0
      };
      return DB = class {
        constructor(tt) {
          this.input = tt, this.root = new St, this.current = this.root, this.spaces = "", this.semicolon = !1, this.createTokenizer(), this.root.source = {
            input: tt,
            start: {
              column: 1,
              line: 1,
              offset: 0
            }
          }
        }
        atrule(tt) {
          let rt, Bt, St, Nt = new kt;
          Nt.name = tt[1].slice(1), "" === Nt.name && this.unnamedAtrule(Nt, tt), this.init(Nt, tt[2]);
          let gt = !1,
            Lt = !1,
            Yt = [],
            Dt = [];
          for (; !this.tokenizer.endOfFile();) {
            if (rt = (tt = this.tokenizer.nextToken())[0], "(" === rt || "[" === rt ? Dt.push("(" === rt ? ")" : "]") : "{" === rt && Dt.length > 0 ? Dt.push("}") : rt === Dt[Dt.length - 1] && Dt.pop(), 0 === Dt.length) {
              if (";" === rt) {
                Nt.source.end = this.wZ(tt[2]), Nt.source.end.offset++, this.semicolon = !0;
                break
              }
              if ("{" === rt) {
                Lt = !0;
                break
              }
              if ("}" === rt) {
                if (Yt.length > 0) {
                  for (St = Yt.length - 1, Bt = Yt[St]; Bt && "space" === Bt[0];) Bt = Yt[--St];
                  Bt && (Nt.source.end = this.wZ(Bt[3] || Bt[2]), Nt.source.end.offset++)
                }
                this.end(tt);
                break
              }
              Yt.push(tt)
            } else Yt.push(tt);
            if (this.tokenizer.endOfFile()) {
              gt = !0;
              break
            }
          }
          Nt.raws.between = this.spacesAndCommentsFromEnd(Yt), Yt.length ? (Nt.raws.afterName = this.spacesAndCommentsFromStart(Yt), this.raw(Nt, "params", Yt), gt && (tt = Yt[Yt.length - 1], Nt.source.end = this.wZ(tt[3] || tt[2]), Nt.source.end.offset++, this.spaces = Nt.raws.between, Nt.raws.between = "")) : (Nt.raws.afterName = "", Nt.params = ""), Lt && (Nt.nodes = [], this.current = Nt)
        }
        checkMissedSemicolon(tt) {
          let rt = this.colon(tt);
          if (!1 === rt) return;
          let Bt, kt = 0;
          for (let St = rt - 1; St >= 0 && (Bt = tt[St], "space" === Bt[0] || (kt += 1, 2 !== kt)); St--);
          throw this.input.error("Missed semicolon", "word" === Bt[0] ? Bt[3] + 1 : Bt[2])
        }
        colon(tt) {
          let rt, Bt, kt, St = 0;
          for (let [Nt, gt] of tt.entries()) {
            if (rt = gt, Bt = rt[0], "(" === Bt && (St += 1), ")" === Bt && (St -= 1), 0 === St && ":" === Bt) {
              if (kt) {
                if ("word" === kt[0] && "progid" === kt[1]) continue;
                return Nt
              }
              this.doubleColon(rt)
            }
            kt = rt
          }
          return !1
        }
        comment(tt) {
          let rt = new Bt;
          this.init(rt, tt[2]), rt.source.end = this.wZ(tt[3] || tt[2]), rt.source.end.offset++;
          let kt = tt[1].slice(2, -2);
          if (/^\s*$/.test(kt)) rt.text = "", rt.raws.left = kt, rt.raws.right = "";
          else {
            let tt = kt.match(/^(\s*)([^]*\S)(\s*)$/);
            rt.text = tt[2], rt.raws.left = tt[1], rt.raws.right = tt[3]
          }
        }
        createTokenizer() {
          this.tokenizer = rt(this.input)
        }
        decl(rt, Bt) {
          let kt = new tt;
          this.init(kt, rt[0][2]);
          let St, Nt = rt[rt.length - 1];
          for (";" === Nt[0] && (this.semicolon = !0, rt.pop()), kt.source.end = this.wZ(Nt[3] || Nt[2] || function(tt) {
              for (let rt = tt.length - 1; rt >= 0; rt--) {
                let Bt = tt[rt],
                  kt = Bt[3] || Bt[2];
                if (kt) return kt
              }
            }(rt)), kt.source.end.offset++;
            "word" !== rt[0][0];) 1 === rt.length && this.unknownWord(rt), kt.raws.before += rt.shift()[1];
          for (kt.source.start = this.wZ(rt[0][2]), kt.prop = ""; rt.length;) {
            let tt = rt[0][0];
            if (":" === tt || "space" === tt || "comment" === tt) break;
            kt.prop += rt.shift()[1]
          }
          for (kt.raws.between = ""; rt.length;) {
            if (St = rt.shift(), ":" === St[0]) {
              kt.raws.between += St[1];
              break
            }
            "word" === St[0] && /\w/.test(St[1]) && this.unknownWord([St]), kt.raws.between += St[1]
          }
          "_" !== kt.prop[0] && "*" !== kt.prop[0] || (kt.raws.before += kt.prop[0], kt.prop = kt.prop.slice(1));
          let gt, Lt = [];
          for (; rt.length && (gt = rt[0][0], "space" === gt || "comment" === gt);) Lt.push(rt.shift());
          this.precheckMissedSemicolon(rt);
          for (let tt = rt.length - 1; tt >= 0; tt--) {
            if (St = rt[tt], "!important" === St[1].toLowerCase()) {
              kt.important = !0;
              let Bt = this.stringFrom(rt, tt);
              Bt = this.spacesFromEnd(rt) + Bt, " !important" !== Bt && (kt.raws.important = Bt);
              break
            }
            if ("important" === St[1].toLowerCase()) {
              let Bt = rt.slice(0),
                St = "";
              for (let rt = tt; rt > 0; rt--) {
                let tt = Bt[rt][0];
                if (0 === St.trim().indexOf("!") && "space" !== tt) break;
                St = Bt.pop()[1] + St
              }
              0 === St.trim().indexOf("!") && (kt.important = !0, kt.raws.important = St, rt = Bt)
            }
            if ("space" !== St[0] && "comment" !== St[0]) break
          }
          rt.some((tt => "space" !== tt[0] && "comment" !== tt[0])) && (kt.raws.between += Lt.map((tt => tt[1])).join(""), Lt = []), this.raw(kt, "value", Lt.concat(rt), Bt), kt.value.includes(":") && !Bt && this.checkMissedSemicolon(rt)
        }
        doubleColon(tt) {
          throw this.input.error("Double colon", {
            offset: tt[2]
          }, {
            offset: tt[2] + tt[1].length
          })
        }
        emptyRule(tt) {
          let rt = new Nt;
          this.init(rt, tt[2]), rt.selector = "", rt.raws.between = "", this.current = rt
        }
        end(tt) {
          this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.semicolon = !1, this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.spaces = "", this.current.parent ? (this.current.source.end = this.wZ(tt[2]), this.current.source.end.offset++, this.current = this.current.parent) : this.unexpectedClose(tt)
        }
        endFile() {
          this.current.parent && this.unclosedBlock(), this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.root.source.end = this.wZ(this.tokenizer.position())
        }
        freeSemicolon(tt) {
          if (this.spaces += tt[1], this.current.nodes) {
            let tt = this.current.nodes[this.current.nodes.length - 1];
            tt && "rule" === tt.type && !tt.raws.ownSemicolon && (tt.raws.ownSemicolon = this.spaces, this.spaces = "")
          }
        }
        wZ(tt) {
          let rt = this.input.fromOffset(tt);
          return {
            column: rt.col,
            line: rt.line,
            offset: tt
          }
        }
        init(tt, rt) {
          this.current.push(tt), tt.source = {
            input: this.input,
            start: this.wZ(rt)
          }, tt.raws.before = this.spaces, this.spaces = "", "comment" !== tt.type && (this.semicolon = !1)
        }
        other(tt) {
          let rt = !1,
            Bt = null,
            kt = !1,
            St = null,
            Nt = [],
            gt = tt[1].startsWith("--"),
            Lt = [],
            Yt = tt;
          for (; Yt;) {
            if (Bt = Yt[0], Lt.push(Yt), "(" === Bt || "[" === Bt) St || (St = Yt), Nt.push("(" === Bt ? ")" : "]");
            else if (gt && kt && "{" === Bt) St || (St = Yt), Nt.push("}");
            else if (0 === Nt.length) {
              if (";" === Bt) {
                if (kt) return void this.decl(Lt, gt);
                break
              }
              if ("{" === Bt) return void this.rule(Lt);
              if ("}" === Bt) {
                this.tokenizer.back(Lt.pop()), rt = !0;
                break
              }
              ":" === Bt && (kt = !0)
            } else Bt === Nt[Nt.length - 1] && (Nt.pop(), 0 === Nt.length && (St = null));
            Yt = this.tokenizer.nextToken()
          }
          if (this.tokenizer.endOfFile() && (rt = !0), Nt.length > 0 && this.unclosedBracket(St), rt && kt) {
            if (!gt)
              for (; Lt.length && (Yt = Lt[Lt.length - 1][0], "space" === Yt || "comment" === Yt);) this.tokenizer.back(Lt.pop());
            this.decl(Lt, gt)
          } else this.unknownWord(Lt)
        }
        parse() {
          let tt;
          for (; !this.tokenizer.endOfFile();) switch (tt = this.tokenizer.nextToken(), tt[0]) {
            case "space":
              this.spaces += tt[1];
              break;
            case ";":
              this.freeSemicolon(tt);
              break;
            case "}":
              this.end(tt);
              break;
            case "comment":
              this.comment(tt);
              break;
            case "at-word":
              this.atrule(tt);
              break;
            case "{":
              this.emptyRule(tt);
              break;
            default:
              this.other(tt)
          }
          this.endFile()
        }
        precheckMissedSemicolon() {}
        raw(tt, rt, Bt, kt) {
          let St, Nt, Lt, Yt, Dt = Bt.length,
            dt = "",
            xt = !0;
          for (let nt = 0; nt < Dt; nt += 1) St = Bt[nt], Nt = St[0], "space" !== Nt || nt !== Dt - 1 || kt ? "comment" === Nt ? (Yt = Bt[nt - 1] ? Bt[nt - 1][0] : "empty", Lt = Bt[nt + 1] ? Bt[nt + 1][0] : "empty", gt[Yt] || gt[Lt] || "," === dt.slice(-1) ? xt = !1 : dt += St[1]) : dt += St[1] : xt = !1;
          if (!xt) {
            let kt = Bt.reduce(((tt, rt) => tt + rt[1]), "");
            tt.raws[rt] = {
              raw: kt,
              value: dt
            }
          }
          tt[rt] = dt
        }
        rule(tt) {
          tt.pop();
          let rt = new Nt;
          this.init(rt, tt[0][2]), rt.raws.between = this.spacesAndCommentsFromEnd(tt), this.raw(rt, "selector", tt), this.current = rt
        }
        spacesAndCommentsFromEnd(tt) {
          let rt, Bt = "";
          for (; tt.length && (rt = tt[tt.length - 1][0], "space" === rt || "comment" === rt);) Bt = tt.pop()[1] + Bt;
          return Bt
        }
        spacesAndCommentsFromStart(tt) {
          let rt, Bt = "";
          for (; tt.length && (rt = tt[0][0], "space" === rt || "comment" === rt);) Bt += tt.shift()[1];
          return Bt
        }
        spacesFromEnd(tt) {
          let rt, Bt = "";
          for (; tt.length && (rt = tt[tt.length - 1][0], "space" === rt);) Bt = tt.pop()[1] + Bt;
          return Bt
        }
        stringFrom(tt, rt) {
          let Bt = "";
          for (let kt = rt; kt < tt.length; kt++) Bt += tt[kt][1];
          return tt.splice(rt, tt.length - rt), Bt
        }
        unclosedBlock() {
          let tt = this.current.source.start;
          throw this.input.error("Unclosed block", tt.line, tt.column)
        }
        unclosedBracket(tt) {
          throw this.input.error("Unclosed bracket", {
            offset: tt[2]
          }, {
            offset: tt[2] + 1
          })
        }
        unexpectedClose(tt) {
          throw this.input.error("Unexpected }", {
            offset: tt[2]
          }, {
            offset: tt[2] + 1
          })
        }
        unknownWord(tt) {
          throw this.input.error("Unknown word", {
            offset: tt[0][2]
          }, {
            offset: tt[0][2] + tt[0][1].length
          })
        }
        unnamedAtrule(tt, rt) {
          throw this.input.error("At-rule without name", {
            offset: rt[2]
          }, {
            offset: rt[2] + rt[1].length
          })
        }
      }
    }

    function oB() {
      if (nB) return xB;
      nB = 1;
      let tt = sB(),
        rt = lB(),
        Bt = FB();

      function kt(tt, kt) {
        let St = new Bt(tt, kt),
          Nt = new rt(St);
        try {
          Nt.parse()
        } catch (gt) {
          throw gt
        }
        return Nt.root
      }
      return xB = kt, kt.default = kt, tt.registerParse(kt), xB
    }

    function eB() {
      if (MB) return UB;
      MB = 1;
      let {
        isClean: tt,
        my: rt
      } = OB(), Bt = pB(), kt = PB(), St = sB(), Nt = CB(), gt = (VB(), uB()), Lt = oB(), Yt = AB();
      const Dt = {
          atrule: "AtRule",
          comment: "Comment",
          decl: "Declaration",
          document: "Document",
          root: "Root",
          rule: "Rule"
        },
        dt = {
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
        xt = {
          Once: !0,
          postcssPlugin: !0,
          prepare: !0
        };

      function nt(tt) {
        return "object" === typeof tt && "function" === typeof tt.then
      }

      function Ut(tt) {
        let rt = !1,
          Bt = Dt[tt.type];
        return "decl" === tt.type ? rt = tt.prop.toLowerCase() : "atrule" === tt.type && (rt = tt.name.toLowerCase()), rt && tt.append ? [Bt, Bt + "-" + rt, 0, Bt + "Exit", Bt + "Exit-" + rt] : rt ? [Bt, Bt + "-" + rt, Bt + "Exit", Bt + "Exit-" + rt] : tt.append ? [Bt, 0, Bt + "Exit"] : [Bt, Bt + "Exit"]
      }

      function Mt(tt) {
        let rt;
        return rt = "document" === tt.type ? ["Document", 0, "DocumentExit"] : "root" === tt.type ? ["Root", 0, "RootExit"] : Ut(tt), {
          eventIndex: 0,
          events: rt,
          iterator: 0,
          node: tt,
          visitorIndex: 0,
          visitors: []
        }
      }

      function it(rt) {
        return rt[tt] = !1, rt.nodes && rt.nodes.forEach((tt => it(tt))), rt
      }
      let Wt = {};
      class ft {
        constructor(tt, Bt, kt) {
          let Nt;
          if (this.stringified = !1, this.processed = !1, "object" !== typeof Bt || null === Bt || "root" !== Bt.type && "document" !== Bt.type)
            if (Bt instanceof ft || Bt instanceof gt) Nt = it(Bt.root), Bt.map && ("undefined" === typeof kt.map && (kt.map = {}), kt.map.inline || (kt.map.inline = !1), kt.map.prev = Bt.map);
            else {
              let tt = Lt;
              kt.syntax && (tt = kt.syntax.parse), kt.parser && (tt = kt.parser), tt.parse && (tt = tt.parse);
              try {
                Nt = tt(Bt, kt)
              } catch (Yt) {
                this.processed = !0, this.error = Yt
              }
              Nt && !Nt[rt] && St.rebuild(Nt)
            }
          else Nt = it(Bt);
          this.result = new gt(tt, Nt, kt), this.helpers = {
            ...Wt,
            postcss: Wt,
            result: this.result
          }, this.plugins = this.processor.plugins.map((tt => "object" === typeof tt && tt.prepare ? {
            ...tt,
            ...tt.prepare(this.result)
          } : tt))
        }
        async () {
          return this.error ? Promise.reject(this.error) : this.processed ? Promise.resolve(this.result) : (this.processing || (this.processing = this.runAsync()), this.processing)
        } catch (tt) {
          return this.async().catch(tt)
        } finally(tt) {
          return this.async().then(tt, tt)
        }
        getAsyncError() {
          throw new Error("Use process(css).then(cb) to work with async plugins")
        }
        handleError(tt, rt) {
          let Bt = this.result.lastPlugin;
          try {
            rt && rt.addToError(tt), this.error = tt, "CssSyntaxError" !== tt.name || tt.plugin ? Bt.postcssVersion : (tt.plugin = Bt.postcssPlugin, tt.setMessage())
          } catch (kt) {
            console && console.error && console.error(kt)
          }
          return tt
        }
        prepareVisitors() {
          this.listeners = {};
          let tt = (tt, rt, Bt) => {
            this.listeners[rt] || (this.listeners[rt] = []), this.listeners[rt].push([tt, Bt])
          };
          for (let rt of this.plugins)
            if ("object" === typeof rt)
              for (let Bt in rt) {
                if (!dt[Bt] && /^[A-Z]/.test(Bt)) throw new Error(`Unknown event ${Bt} in ${rt.postcssPlugin}. Try to update PostCSS (${this.processor.version} now).`);
                if (!xt[Bt])
                  if ("object" === typeof rt[Bt])
                    for (let kt in rt[Bt]) tt(rt, "*" === kt ? Bt : Bt + "-" + kt.toLowerCase(), rt[Bt][kt]);
                  else "function" === typeof rt[Bt] && tt(rt, Bt, rt[Bt])
              }
          this.hasListener = Object.keys(this.listeners).length > 0
        }
        async runAsync() {
          this.plugin = 0;
          for (let tt = 0; tt < this.plugins.length; tt++) {
            let Bt = this.plugins[tt],
              kt = this.runOnRoot(Bt);
            if (nt(kt)) try {
              await kt
            } catch (rt) {
              throw this.handleError(rt)
            }
          }
          if (this.prepareVisitors(), this.hasListener) {
            let rt = this.result.root;
            for (; !rt[tt];) {
              rt[tt] = !0;
              let kt = [Mt(rt)];
              for (; kt.length > 0;) {
                let tt = this.visitTick(kt);
                if (nt(tt)) try {
                  await tt
                } catch (Bt) {
                  let tt = kt[kt.length - 1].node;
                  throw this.handleError(Bt, tt)
                }
              }
            }
            if (this.listeners.OnceExit)
              for (let [tt, kt] of this.listeners.OnceExit) {
                this.result.lastPlugin = tt;
                try {
                  if ("document" === rt.type) {
                    let tt = rt.nodes.map((tt => kt(tt, this.helpers)));
                    await Promise.all(tt)
                  } else await kt(rt, this.helpers)
                } catch (Bt) {
                  throw this.handleError(Bt)
                }
              }
          }
          return this.processed = !0, this.stringify()
        }
        runOnRoot(tt) {
          this.result.lastPlugin = tt;
          try {
            if ("object" === typeof tt && tt.Once) {
              if ("document" === this.result.root.type) {
                let rt = this.result.root.nodes.map((rt => tt.Once(rt, this.helpers)));
                return nt(rt[0]) ? Promise.all(rt) : rt
              }
              return tt.Once(this.result.root, this.helpers)
            }
            if ("function" === typeof tt) return tt(this.result.root, this.result)
          } catch (rt) {
            throw this.handleError(rt)
          }
        }
        stringify() {
          if (this.error) throw this.error;
          if (this.stringified) return this.result;
          this.stringified = !0, this.sync();
          let tt = this.result.opts,
            rt = kt;
          tt.syntax && (rt = tt.syntax.stringify), tt.stringifier && (rt = tt.stringifier), rt.stringify && (rt = rt.stringify);
          let St = new Bt(rt, this.result.root, this.result.opts).generate();
          return this.result.css = St[0], this.result.map = St[1], this.result
        }
        sync() {
          if (this.error) throw this.error;
          if (this.processed) return this.result;
          if (this.processed = !0, this.processing) throw this.getAsyncError();
          for (let tt of this.plugins) {
            if (nt(this.runOnRoot(tt))) throw this.getAsyncError()
          }
          if (this.prepareVisitors(), this.hasListener) {
            let rt = this.result.root;
            for (; !rt[tt];) rt[tt] = !0, this.walkSync(rt);
            if (this.listeners.OnceExit)
              if ("document" === rt.type)
                for (let tt of rt.nodes) this.visitSync(this.listeners.OnceExit, tt);
              else this.visitSync(this.listeners.OnceExit, rt)
          }
          return this.result
        }
        then(tt, rt) {
          return this.async().then(tt, rt)
        }
        toString() {
          return this.css
        }
        visitSync(tt, rt) {
          for (let [kt, St] of tt) {
            let tt;
            this.result.lastPlugin = kt;
            try {
              tt = St(rt, this.helpers)
            } catch (Bt) {
              throw this.handleError(Bt, rt.proxyOf)
            }
            if ("root" !== rt.type && "document" !== rt.type && !rt.parent) return !0;
            if (nt(tt)) throw this.getAsyncError()
          }
        }
        visitTick(rt) {
          let Bt = rt[rt.length - 1],
            {
              node: kt,
              visitors: St
            } = Bt;
          if ("root" !== kt.type && "document" !== kt.type && !kt.parent) return void rt.pop();
          if (St.length > 0 && Bt.visitorIndex < St.length) {
            let [tt, rt] = St[Bt.visitorIndex];
            Bt.visitorIndex += 1, Bt.visitorIndex === St.length && (Bt.visitors = [], Bt.visitorIndex = 0), this.result.lastPlugin = tt;
            try {
              return rt(kt.toProxy(), this.helpers)
            } catch (gt) {
              throw this.handleError(gt, kt)
            }
          }
          if (0 !== Bt.iterator) {
            let St, Nt = Bt.iterator;
            for (; St = kt.nodes[kt.indexes[Nt]];)
              if (kt.indexes[Nt] += 1, !St[tt]) return St[tt] = !0, void rt.push(Mt(St));
            Bt.iterator = 0, delete kt.indexes[Nt]
          }
          let Nt = Bt.events;
          for (; Bt.eventIndex < Nt.length;) {
            let rt = Nt[Bt.eventIndex];
            if (Bt.eventIndex += 1, 0 === rt) return void(kt.nodes && kt.nodes.length && (kt[tt] = !0, Bt.iterator = kt.getIterator()));
            if (this.listeners[rt]) return void(Bt.visitors = this.listeners[rt])
          }
          rt.pop()
        }
        walkSync(rt) {
          rt[tt] = !0;
          let Bt = Ut(rt);
          for (let kt of Bt)
            if (0 === kt) rt.nodes && rt.each((rt => {
              rt[tt] || this.walkSync(rt)
            }));
            else {
              let tt = this.listeners[kt];
              if (tt && this.visitSync(tt, rt.toProxy())) return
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
      return ft.registerPostcss = tt => {
        Wt = tt
      }, UB = ft, ft.default = ft, Yt.registerLazyResult(ft), Nt.registerLazyResult(ft), UB
    }

    function HB() {
      if (KB) return fB;
      KB = 1;
      let tt = function() {
          if (WB) return iB;
          WB = 1;
          let tt = pB(),
            rt = PB(),
            Bt = (VB(), oB());
          const kt = uB();
          class St {
            constructor(Bt, St, Nt) {
              let gt;
              St = St.toString(), this.stringified = !1, this._processor = Bt, this._css = St, this._opts = Nt, this._map = void 0;
              let Lt = rt;
              this.result = new kt(this._processor, gt, this._opts), this.result.css = St;
              let Yt = this;
              Object.defineProperty(this.result, "root", {
                get: () => Yt.root
              });
              let Dt = new tt(Lt, gt, this._opts, St);
              if (Dt.isMap()) {
                let [tt, rt] = Dt.generate();
                tt && (this.result.css = tt), rt && (this.result.map = rt)
              } else Dt.clearAnnotation(), this.result.css = Dt.css
            }
            async () {
              return this.error ? Promise.reject(this.error) : Promise.resolve(this.result)
            } catch (tt) {
              return this.async().catch(tt)
            } finally(tt) {
              return this.async().then(tt, tt)
            }
            sync() {
              if (this.error) throw this.error;
              return this.result
            }
            then(tt, rt) {
              return this.async().then(tt, rt)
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
              let tt, rt = Bt;
              try {
                tt = rt(this._css, this._opts)
              } catch (kt) {
                this.error = kt
              }
              if (this.error) throw this.error;
              return this._root = tt, tt
            }
            get[Symbol.toStringTag]() {
              return "NoWorkResult"
            }
          }
          return iB = St, St.default = St, iB
        }(),
        rt = eB(),
        Bt = CB(),
        kt = AB();
      class St {
        constructor() {
          let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
          this.version = "8.4.38", this.plugins = this.normalize(tt)
        }
        normalize(tt) {
          let rt = [];
          for (let Bt of tt)
            if (!0 === Bt.postcss ? Bt = Bt() : Bt.postcss && (Bt = Bt.postcss), "object" === typeof Bt && Array.isArray(Bt.plugins)) rt = rt.concat(Bt.plugins);
            else if ("object" === typeof Bt && Bt.postcssPlugin) rt.push(Bt);
          else if ("function" === typeof Bt) rt.push(Bt);
          else {
            if ("object" !== typeof Bt || !Bt.parse && !Bt.stringify) throw new Error(Bt + " is not a PostCSS plugin")
          }
          return rt
        }
        process(Bt) {
          let kt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          return this.plugins.length || kt.parser || kt.stringifier || kt.syntax ? new rt(this, Bt, kt) : new tt(this, Bt, kt)
        }
        use(tt) {
          return this.plugins = this.plugins.concat(this.normalize([tt])), this
        }
      }
      return fB = St, St.default = St, kt.registerProcessor(St), Bt.registerProcessor(St), fB
    }
    const vB = Ur(function() {
      if (wB) return QB;
      wB = 1;
      let tt = Qr(),
        rt = bB(),
        Bt = eB(),
        kt = sB(),
        St = HB(),
        Nt = PB(),
        gt = function() {
          if (XB) return ZB;
          XB = 1;
          let tt = bB(),
            rt = yB(),
            Bt = aB(),
            kt = JB(),
            St = FB(),
            Nt = AB(),
            gt = zB();

          function Lt(Yt, Dt) {
            if (Array.isArray(Yt)) return Yt.map((tt => Lt(tt)));
            let {
              inputs: dt,
              ...xt
            } = Yt;
            if (dt) {
              Dt = [];
              for (let tt of dt) {
                let Bt = {
                  ...tt,
                  __proto__: St.prototype
                };
                Bt.map && (Bt.map = {
                  ...Bt.map,
                  __proto__: rt.prototype
                }), Dt.push(Bt)
              }
            }
            if (xt.nodes && (xt.nodes = Yt.nodes.map((tt => Lt(tt, Dt)))), xt.source) {
              let {
                inputId: tt,
                ...rt
              } = xt.source;
              xt.source = rt, null != tt && (xt.source.input = Dt[tt])
            }
            if ("root" === xt.type) return new Nt(xt);
            if ("decl" === xt.type) return new tt(xt);
            if ("rule" === xt.type) return new gt(xt);
            if ("comment" === xt.type) return new Bt(xt);
            if ("atrule" === xt.type) return new kt(xt);
            throw new Error("Unknown node type: " + Yt.type)
          }
          return ZB = Lt, Lt.default = Lt, ZB
        }(),
        Lt = CB(),
        Yt = TB(),
        Dt = aB(),
        dt = JB(),
        xt = uB(),
        nt = FB(),
        Ut = oB(),
        Mt = qB(),
        it = zB(),
        Wt = AB(),
        ft = cB();

      function Kt() {
        for (var tt = arguments.length, rt = new Array(tt), Bt = 0; Bt < tt; Bt++) rt[Bt] = arguments[Bt];
        return 1 === rt.length && Array.isArray(rt[0]) && (rt = rt[0]), new St(rt)
      }
      return Kt.plugin = function(tt, rt) {
        let Bt, kt = !1;

        function Nt() {
          console && console.warn && !kt && (kt = !0, console.warn(tt + ": postcss.plugin was deprecated. Migration guide:\nhttps://evilmartians.com/chronicles/postcss-8-plugin-migration"), {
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
          }.LANG.startsWith("cn") && console.warn(tt + ": \u91cc\u9762 postcss.plugin \u88ab\u5f03\u7528. \u8fc1\u79fb\u6307\u5357:\nhttps://www.w3ctech.com/topic/2226"));
          let Bt = rt(...arguments);
          return Bt.postcssPlugin = tt, Bt.postcssVersion = (new St).version, Bt
        }
        return Object.defineProperty(Nt, "postcss", {
          get: () => (Bt || (Bt = Nt()), Bt)
        }), Nt.process = function(tt, rt, Bt) {
          return Kt([Nt(Bt)]).process(tt, rt)
        }, Nt
      }, Kt.stringify = Nt, Kt.parse = Ut, Kt.fromJSON = gt, Kt.list = Mt, Kt.comment = tt => new Dt(tt), Kt.atRule = tt => new dt(tt), Kt.decl = tt => new rt(tt), Kt.rule = tt => new it(tt), Kt.root = tt => new Wt(tt), Kt.document = tt => new Lt(tt), Kt.CssSyntaxError = tt, Kt.Declaration = rt, Kt.Container = kt, Kt.Processor = St, Kt.Document = Lt, Kt.Comment = Dt, Kt.Warning = Yt, Kt.AtRule = dt, Kt.Result = xt, Kt.Input = nt, Kt.Rule = it, Kt.Root = Wt, Kt.Node = ft, Bt.registerPostcss(Kt), QB = Kt, Kt.default = Kt, QB
    }());
    vB.stringify, vB.fromJSON, vB.plugin, vB.parse, vB.list, vB.document, vB.comment, vB.atRule, vB.rule, vB.decl, vB.root, vB.CssSyntaxError, vB.Declaration, vB.Container, vB.Processor, vB.Document, vB.Comment, vB.Warning, vB.AtRule, vB.Result, vB.Input, vB.Rule, vB.Root, vB.Node;
    const IB = {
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

    function GB(tt, rt) {
      const Bt = null == rt ? void 0 : rt.stylesWithHoverClass.get(tt);
      if (Bt) return Bt;
      let kt = tt;
      try {
        kt = vB([xr, nr]).process(tt).css
      } catch (St) {
        console.warn("Failed to adapt css for replay", St)
      }
      return null == rt || rt.stylesWithHoverClass.set(tt, kt), kt
    }

    function RB() {
      return {
        stylesWithHoverClass: new Map
      }
    }
    const EB = "rrweb-snapshot.createSandboxedIframe() requires root to be connected to a document before creating a sandboxed iframe.",
      tk = new WeakSet;

    function rk(tt) {
      if (tt.UNSAFE_allowUnprotectedRebuild) return;
      const rt = tt.doc.defaultView;
      if (rt && (!tk.has(tt.doc) || ! function(tt) {
          if (!tt || "IFRAME" !== tt.tagName) return !1;
          if (!("sandbox" in tt)) return !1;
          const rt = Array.from(tt.sandbox);
          return 1 === rt.length && "allow-same-origin" === rt[0]
        }(rt.frameElement))) throw new Error("rrweb-snapshot.rebuild() cannot rebuild into an unprotected browser document. Use rebuildIntoSandboxedIframe() or set UNSAFE_allowUnprotectedRebuild: true only when you accept the script-execution risk.")
    }

    function Bk(tt, rt, Bt, kt) {
      const {
        doc: St,
        hackCss: Nt,
        cache: gt
      } = kt;
      tt.childNodes.length ? function(tt, rt, Bt, kt) {
        const St = [];
        for (const dt of tt.childNodes) dt.type === Yt.Text && St.push(dt);
        const Nt = rt.split("/* rr_split */");
        for (; Nt.length > 1 && Nt.length > St.length;) Nt.splice(-2, 2, Nt.slice(-2).join(""));
        let gt = "";
        Bt && (gt = GB(Nt.join(""), kt));
        let Lt = 0,
          Dt = -1;
        for (let Yt = 0; Yt < St.length && Yt !== Nt.length; Yt++) {
          const tt = St[Yt];
          let rt = Nt[Yt];
          const kt = Yt < Nt.length - 1 ? Nt[Yt + 1] : null;
          if (Bt && kt) {
            let tt = Lt,
              Bt = kt.length;
            Bt = Math.min(Bt, 30);
            let St = !1;
            for (; Bt > 2; Bt--) {
              const rt = kt.substring(0, Bt),
                Nt = gt.substring(Lt).indexOf(rt);
              if (St = -1 !== Nt, St) {
                tt += Nt;
                break
              }
            }
            St || (tt += rt.length), rt = gt.substring(Lt, tt), Lt = tt
          } else Bt && (rt = gt.substring(Lt)); - 1 !== Dt && (rt = rt.substring(Dt)), kt && (-1 !== Dt || rt.endsWith("0p") && kt.startsWith("x")) && (Dt = kt.indexOf("}"), -1 !== Dt && (Dt += 1, rt += kt.substring(0, Dt))), tt.textContent = rt
        }
      }(tt, Bt, Nt, gt) : (Nt && (Bt = GB(Bt, gt)), rt.appendChild(St.createTextNode(Bt)))
    }

    function kk(tt, rt) {
      var Bt;
      const {
        doc: kt,
        hackCss: St,
        cache: Nt
      } = rt;
      switch (tt.type) {
        case Yt.Document:
          return kt.implementation.createDocument(null, "", null);
        case Yt.DocumentType:
          return kt.implementation.createDocumentType(tt.name || "html", tt.publicId, tt.systemId);
        case Yt.Element: {
          const St = function(tt) {
            let rt = IB[tt.tagName] ? IB[tt.tagName] : tt.tagName;
            return "link" === rt && tt.attributes._cssText && (rt = "style"), rt
          }(tt);
          let Nt;
          tt.isSVG ? Nt = kt.createElementNS("http://www.w3.org/2000/svg", St) : (tt.isCustom && (null == (Bt = kt.defaultView) ? void 0 : Bt.customElements) && !kt.defaultView.customElements.get(tt.tagName) && kt.defaultView.customElements.define(tt.tagName, class extends kt.defaultView.HTMLElement {}), Nt = kt.createElement(St));
          const Lt = {};
          for (const Bt in tt.attributes) {
            if (!Object.prototype.hasOwnProperty.call(tt.attributes, Bt)) continue;
            let Yt = tt.attributes[Bt];
            if (("option" !== St || "selected" !== Bt || !1 !== Yt) && null !== Yt)
              if (!0 === Yt && (Yt = ""), Bt.startsWith("rr_")) Lt[Bt] = Yt;
              else {
                if ("string" !== typeof Yt);
                else {
                  if ("style" === St && "_cssText" === Bt) {
                    Bk(tt, Nt, Yt, rt);
                    continue
                  }
                  if ("textarea" === St && "value" === Bt) {
                    Nt.appendChild(kt.createTextNode(Yt)), tt.childNodes = [];
                    continue
                  }
                }
                try {
                  if (tt.isSVG && "xlink:href" === Bt) Nt.setAttributeNS("http://www.w3.org/1999/xlink", Bt, Yt.toString());
                  else if ("onload" === Bt || "onclick" === Bt || "onmouse" === Bt.substring(0, 7)) Nt.setAttribute("_" + Bt, Yt.toString());
                  else {
                    if ("meta" === St && "Content-Security-Policy" === tt.attributes["http-equiv"] && "content" === Bt) {
                      Nt.setAttribute("csp-content", Yt.toString());
                      continue
                    }
                    "link" === St && ("preload" === tt.attributes.rel && "script" === tt.attributes.as || "modulepreload" === tt.attributes.rel) || "link" === St && "prefetch" === tt.attributes.rel && "string" === typeof tt.attributes.href && "js" === Ft(tt.attributes.href) || ("img" === St && tt.attributes.srcset && tt.attributes.rr_dataURL ? Nt.setAttribute("rrweb-original-srcset", tt.attributes.srcset) : Nt.setAttribute(Bt, Yt.toString()))
                  }
                } catch (gt) {}
              }
          }
          for (const rt in Lt) {
            const Bt = Lt[rt];
            if ("canvas" === St && "rr_dataURL" === rt) {
              const tt = kt.createElement("img");
              tt.onload = () => {
                const rt = Nt.getContext("2d");
                rt && rt.drawImage(tt, 0, 0, tt.width, tt.height)
              }, tt.src = Bt.toString(), Nt.RRNodeType && (Nt.rr_dataURL = Bt.toString())
            } else if ("img" === St && "rr_dataURL" === rt) {
              const rt = Nt;
              rt.currentSrc.startsWith("data:") || (rt.setAttribute("rrweb-original-src", tt.attributes.src), rt.src = Bt.toString())
            }
            if ("rr_width" === rt) Nt.style.setProperty("width", Bt.toString());
            else if ("rr_height" === rt) Nt.style.setProperty("height", Bt.toString());
            else if ("rr_mediaCurrentTime" === rt && "number" === typeof Bt) Nt.currentTime = Bt;
            else if ("rr_mediaState" === rt) switch (Bt) {
              case "played":
                Nt.play().catch((tt => console.warn("media playback error", tt)));
                break;
              case "paused":
                Nt.pause()
            } else "rr_mediaPlaybackRate" === rt && "number" === typeof Bt ? Nt.playbackRate = Bt : "rr_mediaMuted" === rt && "boolean" === typeof Bt ? Nt.muted = Bt : "rr_mediaLoop" === rt && "boolean" === typeof Bt ? Nt.loop = Bt : "rr_mediaVolume" === rt && "number" === typeof Bt ? Nt.volume = Bt : "rr_open_mode" === rt && Nt.setAttribute("rr_open_mode", Bt)
          }
          if (tt.isShadowHost)
            if (Nt.shadowRoot)
              for (; Nt.shadowRoot.firstChild;) Nt.shadowRoot.removeChild(Nt.shadowRoot.firstChild);
            else Nt.attachShadow({
              mode: "open"
            });
          return "input" !== St && "textarea" !== St || Nt.setAttribute("autocomplete", "off"), Nt
        }
        case Yt.Text:
          return tt.isStyle && St ? kt.createTextNode(GB(tt.textContent, Nt)) : kt.createTextNode(tt.textContent);
        case Yt.CDATA:
          return kt.createCDATASection(tt.textContent);
        case Yt.Comment:
          return kt.createComment(tt.textContent);
        default:
          return null
      }
    }

    function Sk(tt, rt) {
      const {
        doc: Bt,
        mirror: kt,
        skipChild: St = !1,
        hackCss: Nt = !0,
        afterAppend: gt,
        cache: Lt
      } = rt;
      if (kt.has(tt.id)) {
        const rt = kt.getNode(tt.id),
          Bt = kt.getMeta(rt);
        if (dt = tt, (Dt = Bt) && dt && Dt.type === dt.type && (Dt.type === Yt.Document ? Dt.compatMode === dt.compatMode : Dt.type === Yt.DocumentType ? Dt.name === dt.name && Dt.publicId === dt.publicId && Dt.systemId === dt.systemId : Dt.type === Yt.Comment || Dt.type === Yt.Text || Dt.type === Yt.CDATA ? Dt.textContent === dt.textContent : Dt.type === Yt.Element && Dt.tagName === dt.tagName && JSON.stringify(Dt.attributes) === JSON.stringify(dt.attributes) && Dt.isSVG === dt.isSVG && Dt.needBlock === dt.needBlock)) return kt.getNode(tt.id)
      }
      var Dt, dt;
      let xt = kk(tt, {
        doc: Bt,
        hackCss: Nt,
        cache: Lt
      });
      if (!xt) return null;
      if (tt.rootId && kt.getNode(tt.rootId) !== Bt && kt.replace(tt.rootId, Bt), tt.type === Yt.Document && (Bt.close(), Bt.open(), "BackCompat" === tt.compatMode && tt.childNodes && tt.childNodes[0].type !== Yt.DocumentType && (tt.childNodes[0].type === Yt.Element && "xmlns" in tt.childNodes[0].attributes && "http://www.w3.org/1999/xhtml" === tt.childNodes[0].attributes.xmlns ? Bt.write('<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "">') : Bt.write('<!DOCTYPE html PUBLIC "-//W3C//DTD HTML 4.0 Transitional//EN" "">')), xt = Bt), kt.add(xt, tt), (tt.type === Yt.Document || tt.type === Yt.Element) && !St)
        for (const nt of tt.childNodes) {
          const rt = Sk(nt, {
            doc: Bt,
            mirror: kt,
            skipChild: !1,
            hackCss: Nt,
            afterAppend: gt,
            cache: Lt
          });
          if (rt) {
            if (nt.isShadow && Xt(xt) && xt.shadowRoot) xt.shadowRoot.appendChild(rt);
            else if (tt.type === Yt.Document && nt.type == Yt.Element) {
              const tt = rt;
              let Bt = null;
              tt.childNodes.forEach((tt => {
                "BODY" === tt.nodeName && (Bt = tt)
              })), Bt ? (tt.removeChild(Bt), xt.appendChild(rt), tt.appendChild(Bt)) : xt.appendChild(rt)
            } else xt.appendChild(rt);
            gt && gt(rt, nt.id)
          } else console.warn("Failed to rebuild", nt)
        }
      return xt
    }

    function Nk(tt, rt) {
      rk(rt);
      const {
        doc: Bt,
        onVisit: kt,
        hackCss: St = !0,
        afterAppend: Nt,
        cache: gt,
        mirror: Lt = new jt
      } = rt, Dt = Sk(tt, {
        doc: Bt,
        mirror: Lt,
        skipChild: !1,
        hackCss: St,
        afterAppend: Nt,
        cache: gt
      });
      return function(tt, rt) {
        for (const kt of tt.getIds()) tt.has(kt) && (Bt = tt.getNode(kt), rt(Bt));
        var Bt
      }(Lt, (tt => {
        kt && kt(tt),
          function(tt, rt) {
            const Bt = rt.getMeta(tt);
            if ((null == Bt ? void 0 : Bt.type) !== Yt.Element) return;
            const kt = tt;
            for (const St in Bt.attributes) {
              if (!Object.prototype.hasOwnProperty.call(Bt.attributes, St) || !St.startsWith("rr_")) continue;
              const tt = Bt.attributes[St];
              "rr_scrollLeft" === St && (kt.scrollLeft = tt), "rr_scrollTop" === St && (kt.scrollTop = tt)
            }
          }(tt, Lt)
      })), Dt
    }
    var gk = Object.defineProperty,
      Lk = (tt, rt, Bt) => ((tt, rt, Bt) => rt in tt ? gk(tt, rt, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: Bt
      }) : tt[rt] = Bt)(tt, "symbol" !== typeof rt ? rt + "" : rt, Bt),
      Yk = Object.defineProperty,
      Dk = (tt, rt, Bt) => ((tt, rt, Bt) => rt in tt ? Yk(tt, rt, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: Bt
      }) : tt[rt] = Bt)(tt, "symbol" !== typeof rt ? rt + "" : rt, Bt);
    Date.now().toString();
    let dk = class {
      constructor() {
        Dk(this, "idNodeMap", new Map), Dk(this, "nodeMetaMap", new WeakMap)
      }
      getId(tt) {
        var rt;
        if (!tt) return -1;
        return (null == (rt = this.getMeta(tt)) ? void 0 : rt.id) ?? -1
      }
      getNode(tt) {
        return this.idNodeMap.get(tt) || null
      }
      getIds() {
        return Array.from(this.idNodeMap.keys())
      }
      getMeta(tt) {
        return this.nodeMetaMap.get(tt) || null
      }
      removeNodeFromMap(tt) {
        const rt = this.getId(tt);
        this.idNodeMap.delete(rt), tt.childNodes && tt.childNodes.forEach((tt => this.removeNodeFromMap(tt)))
      }
      has(tt) {
        return this.idNodeMap.has(tt)
      }
      hasNode(tt) {
        return this.nodeMetaMap.has(tt)
      }
      add(tt, rt) {
        const Bt = rt.id;
        this.idNodeMap.set(Bt, tt), this.nodeMetaMap.set(tt, rt)
      }
      replace(tt, rt) {
        const Bt = this.getNode(tt);
        if (Bt) {
          const tt = this.nodeMetaMap.get(Bt);
          tt && this.nodeMetaMap.set(rt, tt)
        }
        this.idNodeMap.set(tt, rt)
      }
      reset() {
        this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
      }
    };

    function xk(tt) {
      return tt && tt.__esModule && Object.prototype.hasOwnProperty.call(tt, "default") ? tt.default : tt
    }

    function nk(tt) {
      if (tt.__esModule) return tt;
      var rt = tt.default;
      if ("function" == typeof rt) {
        var Bt = function tt() {
          return this instanceof tt ? Reflect.construct(rt, arguments, this.constructor) : rt.apply(this, arguments)
        };
        Bt.prototype = rt.prototype
      } else Bt = {};
      return Object.defineProperty(Bt, "__esModule", {
        value: !0
      }), Object.keys(tt).forEach((function(rt) {
        var kt = Object.getOwnPropertyDescriptor(tt, rt);
        Object.defineProperty(Bt, rt, kt.get ? kt : {
          enumerable: !0,
          get: function() {
            return tt[rt]
          }
        })
      })), Bt
    }
    var Uk, Mk = {
      exports: {}
    };

    function ik() {
      if (Uk) return Mk.exports;
      Uk = 1;
      var tt = String,
        rt = function() {
          return {
            isColorSupported: !1,
            reset: tt,
            bold: tt,
            dim: tt,
            italic: tt,
            underline: tt,
            inverse: tt,
            hidden: tt,
            strikethrough: tt,
            black: tt,
            red: tt,
            green: tt,
            yellow: tt,
            blue: tt,
            magenta: tt,
            cyan: tt,
            white: tt,
            gray: tt,
            bgBlack: tt,
            bgRed: tt,
            bgGreen: tt,
            bgYellow: tt,
            bgBlue: tt,
            bgMagenta: tt,
            bgCyan: tt,
            bgWhite: tt
          }
        };
      return Mk.exports = rt(), Mk.exports.createColors = rt, Mk.exports
    }
    const Wk = nk(Object.freeze(Object.defineProperty({
      __proto__: null,
      default: {}
    }, Symbol.toStringTag, {
      value: "Module"
    })));
    var fk, Kk;

    function Zk() {
      if (Kk) return fk;
      Kk = 1;
      let tt = ik(),
        rt = Wk;
      class Bt extends Error {
        constructor(tt, rt, kt, St, Nt, gt) {
          super(tt), this.name = "CssSyntaxError", this.reason = tt, Nt && (this.file = Nt), St && (this.source = St), gt && (this.plugin = gt), "undefined" !== typeof rt && "undefined" !== typeof kt && ("number" === typeof rt ? (this.line = rt, this.column = kt) : (this.line = rt.line, this.column = rt.column, this.endLine = kt.line, this.endColumn = kt.column)), this.setMessage(), Error.captureStackTrace && Error.captureStackTrace(this, Bt)
        }
        setMessage() {
          this.message = this.plugin ? this.plugin + ": " : "", this.message += this.file ? this.file : "<css input>", "undefined" !== typeof this.line && (this.message += ":" + this.line + ":" + this.column), this.message += ": " + this.reason
        }
        showSourceCode(Bt) {
          if (!this.source) return "";
          let kt = this.source;
          null == Bt && (Bt = tt.isColorSupported), rt && Bt && (kt = rt(kt));
          let St, Nt, gt = kt.split(/\r?\n/),
            Lt = Math.max(this.line - 3, 0),
            Yt = Math.min(this.line + 2, gt.length),
            Dt = String(Yt).length;
          if (Bt) {
            let {
              bold: rt,
              gray: Bt,
              red: kt
            } = tt.createColors(!0);
            St = tt => rt(kt(tt)), Nt = tt => Bt(tt)
          } else St = Nt = tt => tt;
          return gt.slice(Lt, Yt).map(((tt, rt) => {
            let Bt = Lt + 1 + rt,
              kt = " " + (" " + Bt).slice(-Dt) + " | ";
            if (Bt === this.line) {
              let rt = Nt(kt.replace(/\d/g, " ")) + tt.slice(0, this.column - 1).replace(/[^\t]/g, " ");
              return St(">") + Nt(kt) + tt + "\n " + rt + St("^")
            }
            return " " + Nt(kt) + tt
          })).join("\n")
        }
        toString() {
          let tt = this.showSourceCode();
          return tt && (tt = "\n\n" + tt + "\n"), this.name + ": " + this.message + tt
        }
      }
      return fk = Bt, Bt.default = Bt, fk
    }
    var Xk, Qk, wk, hk, Ok, jk, Pk, ck, bk, mk, yk, Fk, pk, ak, sk, Ck, Vk, Tk, uk, Jk, Ak, qk, zk, lk, ek, Hk, vk, Ik, Gk, Rk, Ek, tS, rS, BS, kS, SS, NS, gS, LS, YS, DS, dS, xS, nS, US, MS, iS, WS, fS, KS, ZS, XS, QS, wS = {};

    function hS() {
      return Xk || (Xk = 1, wS.isClean = Symbol("isClean"), wS.my = Symbol("my")), wS
    }

    function OS() {
      if (wk) return Qk;
      wk = 1;
      const tt = {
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
      class rt {
        constructor(tt) {
          this.builder = tt
        }
        atrule(tt, rt) {
          let Bt = "@" + tt.name,
            kt = tt.params ? this.rawValue(tt, "params") : "";
          if ("undefined" !== typeof tt.raws.afterName ? Bt += tt.raws.afterName : kt && (Bt += " "), tt.nodes) this.block(tt, Bt + kt);
          else {
            let St = (tt.raws.between || "") + (rt ? ";" : "");
            this.builder(Bt + kt + St, tt)
          }
        }
        beforeAfter(tt, rt) {
          let Bt;
          Bt = "decl" === tt.type ? this.raw(tt, null, "beforeDecl") : "comment" === tt.type ? this.raw(tt, null, "beforeComment") : "before" === rt ? this.raw(tt, null, "beforeRule") : this.raw(tt, null, "beforeClose");
          let kt = tt.parent,
            St = 0;
          for (; kt && "root" !== kt.type;) St += 1, kt = kt.parent;
          if (Bt.includes("\n")) {
            let rt = this.raw(tt, null, "indent");
            if (rt.length)
              for (let tt = 0; tt < St; tt++) Bt += rt
          }
          return Bt
        }
        block(tt, rt) {
          let Bt, kt = this.raw(tt, "between", "beforeOpen");
          this.builder(rt + kt + "{", tt, "start"), tt.nodes && tt.nodes.length ? (this.body(tt), Bt = this.raw(tt, "after")) : Bt = this.raw(tt, "after", "emptyBody"), Bt && this.builder(Bt), this.builder("}", tt, "end")
        }
        body(tt) {
          let rt = tt.nodes.length - 1;
          for (; rt > 0 && "comment" === tt.nodes[rt].type;) rt -= 1;
          let Bt = this.raw(tt, "semicolon");
          for (let kt = 0; kt < tt.nodes.length; kt++) {
            let St = tt.nodes[kt],
              Nt = this.raw(St, "before");
            Nt && this.builder(Nt), this.stringify(St, rt !== kt || Bt)
          }
        }
        comment(tt) {
          let rt = this.raw(tt, "left", "commentLeft"),
            Bt = this.raw(tt, "right", "commentRight");
          this.builder("/*" + rt + tt.text + Bt + "*/", tt)
        }
        decl(tt, rt) {
          let Bt = this.raw(tt, "between", "colon"),
            kt = tt.prop + Bt + this.rawValue(tt, "value");
          tt.important && (kt += tt.raws.important || " !important"), rt && (kt += ";"), this.builder(kt, tt)
        }
        document(tt) {
          this.body(tt)
        }
        raw(rt, Bt, kt) {
          let St;
          if (kt || (kt = Bt), Bt && (St = rt.raws[Bt], "undefined" !== typeof St)) return St;
          let Nt = rt.parent;
          if ("before" === kt) {
            if (!Nt || "root" === Nt.type && Nt.first === rt) return "";
            if (Nt && "document" === Nt.type) return ""
          }
          if (!Nt) return tt[kt];
          let gt = rt.root();
          if (gt.rawCache || (gt.rawCache = {}), "undefined" !== typeof gt.rawCache[kt]) return gt.rawCache[kt];
          if ("before" === kt || "after" === kt) return this.beforeAfter(rt, kt);
          {
            let tt = "raw" + ((Lt = kt)[0].toUpperCase() + Lt.slice(1));
            this[tt] ? St = this[tt](gt, rt) : gt.walk((tt => {
              if (St = tt.raws[Bt], "undefined" !== typeof St) return !1
            }))
          }
          var Lt;
          return "undefined" === typeof St && (St = tt[kt]), gt.rawCache[kt] = St, St
        }
        rawBeforeClose(tt) {
          let rt;
          return tt.walk((tt => {
            if (tt.nodes && tt.nodes.length > 0 && "undefined" !== typeof tt.raws.after) return rt = tt.raws.after, rt.includes("\n") && (rt = rt.replace(/[^\n]+$/, "")), !1
          })), rt && (rt = rt.replace(/\S/g, "")), rt
        }
        rawBeforeComment(tt, rt) {
          let Bt;
          return tt.walkComments((tt => {
            if ("undefined" !== typeof tt.raws.before) return Bt = tt.raws.before, Bt.includes("\n") && (Bt = Bt.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof Bt ? Bt = this.raw(rt, null, "beforeDecl") : Bt && (Bt = Bt.replace(/\S/g, "")), Bt
        }
        rawBeforeDecl(tt, rt) {
          let Bt;
          return tt.walkDecls((tt => {
            if ("undefined" !== typeof tt.raws.before) return Bt = tt.raws.before, Bt.includes("\n") && (Bt = Bt.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof Bt ? Bt = this.raw(rt, null, "beforeRule") : Bt && (Bt = Bt.replace(/\S/g, "")), Bt
        }
        rawBeforeOpen(tt) {
          let rt;
          return tt.walk((tt => {
            if ("decl" !== tt.type && (rt = tt.raws.between, "undefined" !== typeof rt)) return !1
          })), rt
        }
        rawBeforeRule(tt) {
          let rt;
          return tt.walk((Bt => {
            if (Bt.nodes && (Bt.parent !== tt || tt.first !== Bt) && "undefined" !== typeof Bt.raws.before) return rt = Bt.raws.before, rt.includes("\n") && (rt = rt.replace(/[^\n]+$/, "")), !1
          })), rt && (rt = rt.replace(/\S/g, "")), rt
        }
        rawColon(tt) {
          let rt;
          return tt.walkDecls((tt => {
            if ("undefined" !== typeof tt.raws.between) return rt = tt.raws.between.replace(/[^\s:]/g, ""), !1
          })), rt
        }
        rawEmptyBody(tt) {
          let rt;
          return tt.walk((tt => {
            if (tt.nodes && 0 === tt.nodes.length && (rt = tt.raws.after, "undefined" !== typeof rt)) return !1
          })), rt
        }
        rawIndent(tt) {
          if (tt.raws.indent) return tt.raws.indent;
          let rt;
          return tt.walk((Bt => {
            let kt = Bt.parent;
            if (kt && kt !== tt && kt.parent && kt.parent === tt && "undefined" !== typeof Bt.raws.before) {
              let tt = Bt.raws.before.split("\n");
              return rt = tt[tt.length - 1], rt = rt.replace(/\S/g, ""), !1
            }
          })), rt
        }
        rawSemicolon(tt) {
          let rt;
          return tt.walk((tt => {
            if (tt.nodes && tt.nodes.length && "decl" === tt.last.type && (rt = tt.raws.semicolon, "undefined" !== typeof rt)) return !1
          })), rt
        }
        rawValue(tt, rt) {
          let Bt = tt[rt],
            kt = tt.raws[rt];
          return kt && kt.value === Bt ? kt.raw : Bt
        }
        root(tt) {
          this.body(tt), tt.raws.after && this.builder(tt.raws.after)
        }
        rule(tt) {
          this.block(tt, this.rawValue(tt, "selector")), tt.raws.ownSemicolon && this.builder(tt.raws.ownSemicolon, tt, "end")
        }
        stringify(tt, rt) {
          if (!this[tt.type]) throw new Error("Unknown AST node type " + tt.type + ". Maybe you need to change PostCSS stringifier.");
          this[tt.type](tt, rt)
        }
      }
      return Qk = rt, rt.default = rt, Qk
    }

    function jS() {
      if (Ok) return hk;
      Ok = 1;
      let tt = OS();

      function rt(rt, Bt) {
        new tt(Bt).stringify(rt)
      }
      return hk = rt, rt.default = rt, hk
    }

    function PS() {
      if (Pk) return jk;
      Pk = 1;
      let {
        isClean: tt,
        my: rt
      } = hS(), Bt = Zk(), kt = OS(), St = jS();

      function Nt(tt, rt) {
        let Bt = new tt.constructor;
        for (let kt in tt) {
          if (!Object.prototype.hasOwnProperty.call(tt, kt)) continue;
          if ("proxyCache" === kt) continue;
          let St = tt[kt],
            gt = typeof St;
          "parent" === kt && "object" === gt ? rt && (Bt[kt] = rt) : "source" === kt ? Bt[kt] = St : Array.isArray(St) ? Bt[kt] = St.map((tt => Nt(tt, Bt))) : ("object" === gt && null !== St && (St = Nt(St)), Bt[kt] = St)
        }
        return Bt
      }
      class gt {
        constructor() {
          let Bt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          this.raws = {}, this[tt] = !1, this[rt] = !0;
          for (let tt in Bt)
            if ("nodes" === tt) {
              this.nodes = [];
              for (let rt of Bt[tt]) "function" === typeof rt.clone ? this.append(rt.clone()) : this.append(rt)
            } else this[tt] = Bt[tt]
        }
        addToError(tt) {
          if (tt.postcssNode = this, tt.stack && this.source && /\n\s{4}at /.test(tt.stack)) {
            let rt = this.source;
            tt.stack = tt.stack.replace(/\n\s{4}at /, `$&${rt.input.from}:${rt.start.line}:${rt.start.column}$&`)
          }
          return tt
        }
        after(tt) {
          return this.parent.insertAfter(this, tt), this
        }
        assign() {
          let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          for (let rt in tt) this[rt] = tt[rt];
          return this
        }
        before(tt) {
          return this.parent.insertBefore(this, tt), this
        }
        cleanRaws(tt) {
          delete this.raws.before, delete this.raws.after, tt || delete this.raws.between
        }
        clone() {
          let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            rt = Nt(this);
          for (let Bt in tt) rt[Bt] = tt[Bt];
          return rt
        }
        cloneAfter() {
          let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            rt = this.clone(tt);
          return this.parent.insertAfter(this, rt), rt
        }
        cloneBefore() {
          let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            rt = this.clone(tt);
          return this.parent.insertBefore(this, rt), rt
        }
        error(tt) {
          let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.source) {
            let {
              end: Bt,
              start: kt
            } = this.rangeBy(rt);
            return this.source.input.error(tt, {
              column: kt.column,
              line: kt.line
            }, {
              column: Bt.column,
              line: Bt.line
            }, rt)
          }
          return new Bt(tt)
        }
        getProxyProcessor() {
          return {
            get: (tt, rt) => "proxyOf" === rt ? tt : "root" === rt ? () => tt.root().toProxy() : tt[rt],
            set: (tt, rt, Bt) => (tt[rt] === Bt || (tt[rt] = Bt, "prop" !== rt && "value" !== rt && "name" !== rt && "params" !== rt && "important" !== rt && "text" !== rt || tt.markDirty()), !0)
          }
        }
        markDirty() {
          if (this[tt]) {
            this[tt] = !1;
            let rt = this;
            for (; rt = rt.parent;) rt[tt] = !1
          }
        }
        next() {
          if (!this.parent) return;
          let tt = this.parent.index(this);
          return this.parent.nodes[tt + 1]
        }
        positionBy(tt, rt) {
          let Bt = this.source.start;
          if (tt.index) Bt = this.positionInside(tt.index, rt);
          else if (tt.word) {
            let kt = (rt = this.toString()).indexOf(tt.word); - 1 !== kt && (Bt = this.positionInside(kt, rt))
          }
          return Bt
        }
        positionInside(tt, rt) {
          let Bt = rt || this.toString(),
            kt = this.source.start.column,
            St = this.source.start.line;
          for (let Nt = 0; Nt < tt; Nt++) "\n" === Bt[Nt] ? (kt = 1, St += 1) : kt += 1;
          return {
            column: kt,
            line: St
          }
        }
        prev() {
          if (!this.parent) return;
          let tt = this.parent.index(this);
          return this.parent.nodes[tt - 1]
        }
        rangeBy(tt) {
          let rt = {
              column: this.source.start.column,
              line: this.source.start.line
            },
            Bt = this.source.end ? {
              column: this.source.end.column + 1,
              line: this.source.end.line
            } : {
              column: rt.column + 1,
              line: rt.line
            };
          if (tt.word) {
            let kt = this.toString(),
              St = kt.indexOf(tt.word); - 1 !== St && (rt = this.positionInside(St, kt), Bt = this.positionInside(St + tt.word.length, kt))
          } else tt.start ? rt = {
            column: tt.start.column,
            line: tt.start.line
          } : tt.index && (rt = this.positionInside(tt.index)), tt.end ? Bt = {
            column: tt.end.column,
            line: tt.end.line
          } : "number" === typeof tt.endIndex ? Bt = this.positionInside(tt.endIndex) : tt.index && (Bt = this.positionInside(tt.index + 1));
          return (Bt.line < rt.line || Bt.line === rt.line && Bt.column <= rt.column) && (Bt = {
            column: rt.column + 1,
            line: rt.line
          }), {
            end: Bt,
            start: rt
          }
        }
        raw(tt, rt) {
          return (new kt).raw(this, tt, rt)
        }
        remove() {
          return this.parent && this.parent.removeChild(this), this.parent = void 0, this
        }
        replaceWith() {
          if (this.parent) {
            let kt = this,
              St = !1;
            for (var tt = arguments.length, rt = new Array(tt), Bt = 0; Bt < tt; Bt++) rt[Bt] = arguments[Bt];
            for (let tt of rt) tt === this ? St = !0 : St ? (this.parent.insertAfter(kt, tt), kt = tt) : this.parent.insertBefore(kt, tt);
            St || this.remove()
          }
          return this
        }
        root() {
          let tt = this;
          for (; tt.parent && "document" !== tt.parent.type;) tt = tt.parent;
          return tt
        }
        toJSON(tt, rt) {
          let Bt = {},
            kt = null == rt;
          rt = rt || new Map;
          let St = 0;
          for (let Nt in this) {
            if (!Object.prototype.hasOwnProperty.call(this, Nt)) continue;
            if ("parent" === Nt || "proxyCache" === Nt) continue;
            let tt = this[Nt];
            if (Array.isArray(tt)) Bt[Nt] = tt.map((tt => "object" === typeof tt && tt.toJSON ? tt.toJSON(null, rt) : tt));
            else if ("object" === typeof tt && tt.toJSON) Bt[Nt] = tt.toJSON(null, rt);
            else if ("source" === Nt) {
              let kt = rt.get(tt.input);
              null == kt && (kt = St, rt.set(tt.input, St), St++), Bt[Nt] = {
                end: tt.end,
                inputId: kt,
                start: tt.start
              }
            } else Bt[Nt] = tt
          }
          return kt && (Bt.inputs = [...rt.keys()].map((tt => tt.toJSON()))), Bt
        }
        toProxy() {
          return this.proxyCache || (this.proxyCache = new Proxy(this, this.getProxyProcessor())), this.proxyCache
        }
        toString() {
          let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : St;
          tt.stringify && (tt = tt.stringify);
          let rt = "";
          return tt(this, (tt => {
            rt += tt
          })), rt
        }
        warn(tt, rt, Bt) {
          let kt = {
            node: this
          };
          for (let St in Bt) kt[St] = Bt[St];
          return tt.warn(rt, kt)
        }
        get proxyOf() {
          return this
        }
      }
      return jk = gt, gt.default = gt, jk
    }

    function cS() {
      if (bk) return ck;
      bk = 1;
      let tt = PS();
      class rt extends tt {
        constructor(tt) {
          tt && "undefined" !== typeof tt.value && "string" !== typeof tt.value && (tt = {
            ...tt,
            value: String(tt.value)
          }), super(tt), this.type = "decl"
        }
        get variable() {
          return this.prop.startsWith("--") || "$" === this.prop[0]
        }
      }
      return ck = rt, rt.default = rt, ck
    }

    function bS() {
      if (yk) return mk;
      yk = 1;
      return mk = {
        nanoid: function() {
          let tt = "",
            rt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 21;
          for (; rt--;) tt += "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict" [64 * Math.random() | 0];
          return tt
        },
        customAlphabet: function(tt) {
          let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 21;
          return function() {
            let Bt = "",
              kt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : rt;
            for (; kt--;) Bt += tt[Math.random() * tt.length | 0];
            return Bt
          }
        }
      }, mk
    }

    function mS() {
      if (pk) return Fk;
      pk = 1;
      let {
        SourceMapConsumer: tt,
        SourceMapGenerator: rt
      } = Wk, {
        existsSync: Bt,
        readFileSync: kt
      } = Wk, {
        dirname: St,
        join: Nt
      } = Wk;
      class gt {
        constructor(tt, rt) {
          if (!1 === rt.map) return;
          this.loadAnnotation(tt), this.inline = this.startWith(this.annotation, "data:");
          let Bt = rt.map ? rt.map.prev : void 0,
            kt = this.loadMap(rt.from, Bt);
          !this.mapFile && rt.from && (this.mapFile = rt.from), this.mapFile && (this.root = St(this.mapFile)), kt && (this.text = kt)
        }
        consumer() {
          return this.consumerCache || (this.consumerCache = new tt(this.text)), this.consumerCache
        }
        decodeInline(tt) {
          if (/^data:application\/json;charset=utf-?8,/.test(tt) || /^data:application\/json,/.test(tt)) return decodeURIComponent(tt.substr(RegExp.lastMatch.length));
          if (/^data:application\/json;charset=utf-?8;base64,/.test(tt) || /^data:application\/json;base64,/.test(tt)) return rt = tt.substr(RegExp.lastMatch.length), Buffer ? Buffer.from(rt, "base64").toString() : window.atob(rt);
          var rt;
          let Bt = tt.match(/data:application\/json;([^,]+),/)[1];
          throw new Error("Unsupported source map encoding " + Bt)
        }
        getAnnotationURL(tt) {
          return tt.replace(/^\/\*\s*# sourceMappingURL=/, "").trim()
        }
        isMap(tt) {
          return "object" === typeof tt && ("string" === typeof tt.mappings || "string" === typeof tt._mappings || Array.isArray(tt.sections))
        }
        loadAnnotation(tt) {
          let rt = tt.match(/\/\*\s*# sourceMappingURL=/gm);
          if (!rt) return;
          let Bt = tt.lastIndexOf(rt.pop()),
            kt = tt.indexOf("*/", Bt);
          Bt > -1 && kt > -1 && (this.annotation = this.getAnnotationURL(tt.substring(Bt, kt)))
        }
        loadFile(tt) {
          if (this.root = St(tt), Bt(tt)) return this.mapFile = tt, kt(tt, "utf-8").toString().trim()
        }
        loadMap(Bt, kt) {
          if (!1 === kt) return !1;
          if (kt) {
            if ("string" === typeof kt) return kt;
            if ("function" !== typeof kt) {
              if (kt instanceof tt) return rt.fromSourceMap(kt).toString();
              if (kt instanceof rt) return kt.toString();
              if (this.isMap(kt)) return JSON.stringify(kt);
              throw new Error("Unsupported previous source map format: " + kt.toString())
            } {
              let tt = kt(Bt);
              if (tt) {
                let rt = this.loadFile(tt);
                if (!rt) throw new Error("Unable to load previous source map: " + tt.toString());
                return rt
              }
            }
          } else {
            if (this.inline) return this.decodeInline(this.annotation);
            if (this.annotation) {
              let tt = this.annotation;
              return Bt && (tt = Nt(St(Bt), tt)), this.loadFile(tt)
            }
          }
        }
        startWith(tt, rt) {
          return !!tt && tt.substr(0, rt.length) === rt
        }
        withContent() {
          return !!(this.consumer().sourcesContent && this.consumer().sourcesContent.length > 0)
        }
      }
      return Fk = gt, gt.default = gt, Fk
    }

    function yS() {
      if (sk) return ak;
      sk = 1;
      let {
        SourceMapConsumer: tt,
        SourceMapGenerator: rt
      } = Wk, {
        fileURLToPath: Bt,
        pathToFileURL: kt
      } = Wk, {
        isAbsolute: St,
        resolve: Nt
      } = Wk, {
        nanoid: gt
      } = bS(), Lt = Wk, Yt = Zk(), Dt = mS(), dt = Symbol("fromOffsetCache"), xt = Boolean(tt && rt), nt = Boolean(Nt && St);
      class Ut {
        constructor(tt) {
          let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (null === tt || "undefined" === typeof tt || "object" === typeof tt && !tt.toString) throw new Error(`PostCSS received ${tt} instead of CSS string`);
          if (this.css = tt.toString(), "\ufeff" === this.css[0] || "\ufffe" === this.css[0] ? (this.hasBOM = !0, this.css = this.css.slice(1)) : this.hasBOM = !1, rt.from && (!nt || /^\w+:\/\//.test(rt.from) || St(rt.from) ? this.file = rt.from : this.file = Nt(rt.from)), nt && xt) {
            let tt = new Dt(this.css, rt);
            if (tt.text) {
              this.map = tt;
              let rt = tt.consumer().file;
              !this.file && rt && (this.file = this.mapResolve(rt))
            }
          }
          this.file || (this.id = "<input css " + gt(6) + ">"), this.map && (this.map.file = this.from)
        }
        error(tt, rt, Bt) {
          let St, Nt, gt, Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
          if (rt && "object" === typeof rt) {
            let tt = rt,
              kt = Bt;
            if ("number" === typeof tt.offset) {
              let kt = this.fromOffset(tt.offset);
              rt = kt.line, Bt = kt.col
            } else rt = tt.line, Bt = tt.column;
            if ("number" === typeof kt.offset) {
              let tt = this.fromOffset(kt.offset);
              Nt = tt.line, gt = tt.col
            } else Nt = kt.line, gt = kt.column
          } else if (!Bt) {
            let tt = this.fromOffset(rt);
            rt = tt.line, Bt = tt.col
          }
          let Dt = this.origin(rt, Bt, Nt, gt);
          return St = Dt ? new Yt(tt, void 0 === Dt.endLine ? Dt.line : {
            column: Dt.column,
            line: Dt.line
          }, void 0 === Dt.endLine ? Dt.column : {
            column: Dt.endColumn,
            line: Dt.endLine
          }, Dt.source, Dt.file, Lt.plugin) : new Yt(tt, void 0 === Nt ? rt : {
            column: Bt,
            line: rt
          }, void 0 === Nt ? Bt : {
            column: gt,
            line: Nt
          }, this.css, this.file, Lt.plugin), St.input = {
            column: Bt,
            endColumn: gt,
            endLine: Nt,
            line: rt,
            source: this.css
          }, this.file && (kt && (St.input.url = kt(this.file).toString()), St.input.file = this.file), St
        }
        fromOffset(tt) {
          let rt, Bt;
          if (this[dt]) Bt = this[dt];
          else {
            let tt = this.css.split("\n");
            Bt = new Array(tt.length);
            let rt = 0;
            for (let kt = 0, St = tt.length; kt < St; kt++) Bt[kt] = rt, rt += tt[kt].length + 1;
            this[dt] = Bt
          }
          rt = Bt[Bt.length - 1];
          let kt = 0;
          if (tt >= rt) kt = Bt.length - 1;
          else {
            let rt, St = Bt.length - 2;
            for (; kt < St;)
              if (rt = kt + (St - kt >> 1), tt < Bt[rt]) St = rt - 1;
              else {
                if (!(tt >= Bt[rt + 1])) {
                  kt = rt;
                  break
                }
                kt = rt + 1
              }
          }
          return {
            col: tt - Bt[kt] + 1,
            line: kt + 1
          }
        }
        mapResolve(tt) {
          return /^\w+:\/\//.test(tt) ? tt : Nt(this.map.consumer().sourceRoot || this.map.root || ".", tt)
        }
        origin(tt, rt, Nt, gt) {
          if (!this.map) return !1;
          let Lt, Yt, Dt = this.map.consumer(),
            dt = Dt.originalPositionFor({
              column: rt,
              line: tt
            });
          if (!dt.source) return !1;
          "number" === typeof Nt && (Lt = Dt.originalPositionFor({
            column: gt,
            line: Nt
          })), Yt = St(dt.source) ? kt(dt.source) : new URL(dt.source, this.map.consumer().sourceRoot || kt(this.map.mapFile));
          let xt = {
            column: dt.column,
            endColumn: Lt && Lt.column,
            endLine: Lt && Lt.line,
            line: dt.line,
            url: Yt.toString()
          };
          if ("file:" === Yt.protocol) {
            if (!Bt) throw new Error("file: protocol is not available in this PostCSS build");
            xt.file = Bt(Yt)
          }
          let nt = Dt.sourceContentFor(dt.source);
          return nt && (xt.source = nt), xt
        }
        toJSON() {
          let tt = {};
          for (let rt of ["hasBOM", "css", "file", "id"]) null != this[rt] && (tt[rt] = this[rt]);
          return this.map && (tt.map = {
            ...this.map
          }, tt.map.consumerCache && (tt.map.consumerCache = void 0)), tt
        }
        get from() {
          return this.file || this.id
        }
      }
      return ak = Ut, Ut.default = Ut, Lt && Lt.registerInput && Lt.registerInput(Ut), ak
    }

    function FS() {
      if (Vk) return Ck;
      Vk = 1;
      let {
        SourceMapConsumer: tt,
        SourceMapGenerator: rt
      } = Wk, {
        dirname: Bt,
        relative: kt,
        resolve: St,
        sep: Nt
      } = Wk, {
        pathToFileURL: gt
      } = Wk, Lt = yS(), Yt = Boolean(tt && rt), Dt = Boolean(Bt && St && kt && Nt);
      return Ck = class {
        constructor(tt, rt, Bt, kt) {
          this.stringify = tt, this.mapOpts = Bt.map || {}, this.root = rt, this.opts = Bt, this.css = kt, this.originalCSS = kt, this.usesFileUrls = !this.mapOpts.from && this.mapOpts.absolute, this.memoizedFileURLs = new Map, this.memoizedPaths = new Map, this.memoizedURLs = new Map
        }
        addAnnotation() {
          let tt;
          tt = this.isInline() ? "data:application/json;base64," + this.toBase64(this.map.toString()) : "string" === typeof this.mapOpts.annotation ? this.mapOpts.annotation : "function" === typeof this.mapOpts.annotation ? this.mapOpts.annotation(this.opts.to, this.root) : this.outputFile() + ".map";
          let rt = "\n";
          this.css.includes("\r\n") && (rt = "\r\n"), this.css += rt + "/*# sourceMappingURL=" + tt + " */"
        }
        applyPrevMaps() {
          for (let rt of this.previous()) {
            let kt, St = this.toUrl(this.path(rt.file)),
              Nt = rt.root || Bt(rt.file);
            !1 === this.mapOpts.sourcesContent ? (kt = new tt(rt.text), kt.sourcesContent && (kt.sourcesContent = null)) : kt = rt.consumer(), this.map.applySourceMap(kt, St, this.toUrl(this.path(Nt)))
          }
        }
        clearAnnotation() {
          if (!1 !== this.mapOpts.annotation)
            if (this.root) {
              let tt;
              for (let rt = this.root.nodes.length - 1; rt >= 0; rt--) tt = this.root.nodes[rt], "comment" === tt.type && 0 === tt.text.indexOf("# sourceMappingURL=") && this.root.removeChild(rt)
            } else this.css && (this.css = this.css.replace(/\n*?\/\*#[\S\s]*?\*\/$/gm, ""))
        }
        generate() {
          if (this.clearAnnotation(), Dt && Yt && this.isMap()) return this.generateMap();
          {
            let tt = "";
            return this.stringify(this.root, (rt => {
              tt += rt
            })), [tt]
          }
        }
        generateMap() {
          if (this.root) this.generateString();
          else if (1 === this.previous().length) {
            let tt = this.previous()[0].consumer();
            tt.file = this.outputFile(), this.map = rt.fromSourceMap(tt, {
              ignoreInvalidMapping: !0
            })
          } else this.map = new rt({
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
          this.css = "", this.map = new rt({
            file: this.outputFile(),
            ignoreInvalidMapping: !0
          });
          let tt, Bt, kt = 1,
            St = 1,
            Nt = "<no source>",
            gt = {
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
          this.stringify(this.root, ((rt, Lt, Yt) => {
            if (this.css += rt, Lt && "end" !== Yt && (gt.generated.line = kt, gt.generated.column = St - 1, Lt.source && Lt.source.start ? (gt.source = this.sourcePath(Lt), gt.original.line = Lt.source.start.line, gt.original.column = Lt.source.start.column - 1, this.map.addMapping(gt)) : (gt.source = Nt, gt.original.line = 1, gt.original.column = 0, this.map.addMapping(gt))), tt = rt.match(/\n/g), tt ? (kt += tt.length, Bt = rt.lastIndexOf("\n"), St = rt.length - Bt) : St += rt.length, Lt && "start" !== Yt) {
              let tt = Lt.parent || {
                raws: {}
              };
              ("decl" === Lt.type || "atrule" === Lt.type && !Lt.nodes) && Lt === tt.last && !tt.raws.semicolon || (Lt.source && Lt.source.end ? (gt.source = this.sourcePath(Lt), gt.original.line = Lt.source.end.line, gt.original.column = Lt.source.end.column - 1, gt.generated.line = kt, gt.generated.column = St - 2, this.map.addMapping(gt)) : (gt.source = Nt, gt.original.line = 1, gt.original.column = 0, gt.generated.line = kt, gt.generated.column = St - 1, this.map.addMapping(gt)))
            }
          }))
        }
        isAnnotation() {
          return !!this.isInline() || ("undefined" !== typeof this.mapOpts.annotation ? this.mapOpts.annotation : !this.previous().length || this.previous().some((tt => tt.annotation)))
        }
        isInline() {
          if ("undefined" !== typeof this.mapOpts.inline) return this.mapOpts.inline;
          let tt = this.mapOpts.annotation;
          return ("undefined" === typeof tt || !0 === tt) && (!this.previous().length || this.previous().some((tt => tt.inline)))
        }
        isMap() {
          return "undefined" !== typeof this.opts.map ? !!this.opts.map : this.previous().length > 0
        }
        isSourcesContent() {
          return "undefined" !== typeof this.mapOpts.sourcesContent ? this.mapOpts.sourcesContent : !this.previous().length || this.previous().some((tt => tt.withContent()))
        }
        outputFile() {
          return this.opts.to ? this.path(this.opts.to) : this.opts.from ? this.path(this.opts.from) : "to.css"
        }
        path(tt) {
          if (this.mapOpts.absolute) return tt;
          if (60 === tt.charCodeAt(0)) return tt;
          if (/^\w+:\/\//.test(tt)) return tt;
          let rt = this.memoizedPaths.get(tt);
          if (rt) return rt;
          let Nt = this.opts.to ? Bt(this.opts.to) : ".";
          "string" === typeof this.mapOpts.annotation && (Nt = Bt(St(Nt, this.mapOpts.annotation)));
          let gt = kt(Nt, tt);
          return this.memoizedPaths.set(tt, gt), gt
        }
        previous() {
          if (!this.previousMaps)
            if (this.previousMaps = [], this.root) this.root.walk((tt => {
              if (tt.source && tt.source.input.map) {
                let rt = tt.source.input.map;
                this.previousMaps.includes(rt) || this.previousMaps.push(rt)
              }
            }));
            else {
              let tt = new Lt(this.originalCSS, this.opts);
              tt.map && this.previousMaps.push(tt.map)
            } return this.previousMaps
        }
        setSourcesContent() {
          let tt = {};
          if (this.root) this.root.walk((rt => {
            if (rt.source) {
              let Bt = rt.source.input.from;
              if (Bt && !tt[Bt]) {
                tt[Bt] = !0;
                let kt = this.usesFileUrls ? this.toFileUrl(Bt) : this.toUrl(this.path(Bt));
                this.map.setSourceContent(kt, rt.source.input.css)
              }
            }
          }));
          else if (this.css) {
            let tt = this.opts.from ? this.toUrl(this.path(this.opts.from)) : "<no source>";
            this.map.setSourceContent(tt, this.css)
          }
        }
        sourcePath(tt) {
          return this.mapOpts.from ? this.toUrl(this.mapOpts.from) : this.usesFileUrls ? this.toFileUrl(tt.source.input.from) : this.toUrl(this.path(tt.source.input.from))
        }
        toBase64(tt) {
          return Buffer ? Buffer.from(tt).toString("base64") : window.btoa(unescape(encodeURIComponent(tt)))
        }
        toFileUrl(tt) {
          let rt = this.memoizedFileURLs.get(tt);
          if (rt) return rt;
          if (gt) {
            let rt = gt(tt).toString();
            return this.memoizedFileURLs.set(tt, rt), rt
          }
          throw new Error("`map.absolute` option is not available in this PostCSS build")
        }
        toUrl(tt) {
          let rt = this.memoizedURLs.get(tt);
          if (rt) return rt;
          "\\" === Nt && (tt = tt.replace(/\\/g, "/"));
          let Bt = encodeURI(tt).replace(/[#?]/g, encodeURIComponent);
          return this.memoizedURLs.set(tt, Bt), Bt
        }
      }
    }

    function pS() {
      if (uk) return Tk;
      uk = 1;
      let tt = PS();
      class rt extends tt {
        constructor(tt) {
          super(tt), this.type = "comment"
        }
      }
      return Tk = rt, rt.default = rt, Tk
    }

    function aS() {
      if (Ak) return Jk;
      Ak = 1;
      let tt, rt, Bt, kt, {
          isClean: St,
          my: Nt
        } = hS(),
        gt = cS(),
        Lt = pS(),
        Yt = PS();

      function Dt(tt) {
        return tt.map((tt => (tt.nodes && (tt.nodes = Dt(tt.nodes)), delete tt.source, tt)))
      }

      function dt(tt) {
        if (tt[St] = !1, tt.proxyOf.nodes)
          for (let rt of tt.proxyOf.nodes) dt(rt)
      }
      class xt extends Yt {
        append() {
          for (var tt = arguments.length, rt = new Array(tt), Bt = 0; Bt < tt; Bt++) rt[Bt] = arguments[Bt];
          for (let kt of rt) {
            let tt = this.normalize(kt, this.last);
            for (let rt of tt) this.proxyOf.nodes.push(rt)
          }
          return this.markDirty(), this
        }
        cleanRaws(tt) {
          if (super.cleanRaws(tt), this.nodes)
            for (let rt of this.nodes) rt.cleanRaws(tt)
        }
        each(tt) {
          if (!this.proxyOf.nodes) return;
          let rt, Bt, kt = this.getIterator();
          for (; this.indexes[kt] < this.proxyOf.nodes.length && (rt = this.indexes[kt], Bt = tt(this.proxyOf.nodes[rt], rt), !1 !== Bt);) this.indexes[kt] += 1;
          return delete this.indexes[kt], Bt
        }
        every(tt) {
          return this.nodes.every(tt)
        }
        getIterator() {
          this.lastEach || (this.lastEach = 0), this.indexes || (this.indexes = {}), this.lastEach += 1;
          let tt = this.lastEach;
          return this.indexes[tt] = 0, tt
        }
        getProxyProcessor() {
          return {
            get: (tt, rt) => "proxyOf" === rt ? tt : tt[rt] ? "each" === rt || "string" === typeof rt && rt.startsWith("walk") ? function() {
              for (var Bt = arguments.length, kt = new Array(Bt), St = 0; St < Bt; St++) kt[St] = arguments[St];
              return tt[rt](...kt.map((tt => "function" === typeof tt ? (rt, Bt) => tt(rt.toProxy(), Bt) : tt)))
            } : "every" === rt || "some" === rt ? Bt => tt[rt]((function(tt) {
              for (var rt = arguments.length, kt = new Array(rt > 1 ? rt - 1 : 0), St = 1; St < rt; St++) kt[St - 1] = arguments[St];
              return Bt(tt.toProxy(), ...kt)
            })) : "root" === rt ? () => tt.root().toProxy() : "nodes" === rt ? tt.nodes.map((tt => tt.toProxy())) : "first" === rt || "last" === rt ? tt[rt].toProxy() : tt[rt] : tt[rt],
            set: (tt, rt, Bt) => (tt[rt] === Bt || (tt[rt] = Bt, "name" !== rt && "params" !== rt && "selector" !== rt || tt.markDirty()), !0)
          }
        }
        index(tt) {
          return "number" === typeof tt ? tt : (tt.proxyOf && (tt = tt.proxyOf), this.proxyOf.nodes.indexOf(tt))
        }
        insertAfter(tt, rt) {
          let Bt, kt = this.index(tt),
            St = this.normalize(rt, this.proxyOf.nodes[kt]).reverse();
          kt = this.index(tt);
          for (let Nt of St) this.proxyOf.nodes.splice(kt + 1, 0, Nt);
          for (let Nt in this.indexes) Bt = this.indexes[Nt], kt < Bt && (this.indexes[Nt] = Bt + St.length);
          return this.markDirty(), this
        }
        insertBefore(tt, rt) {
          let Bt, kt = this.index(tt),
            St = 0 === kt && "prepend",
            Nt = this.normalize(rt, this.proxyOf.nodes[kt], St).reverse();
          kt = this.index(tt);
          for (let gt of Nt) this.proxyOf.nodes.splice(kt, 0, gt);
          for (let gt in this.indexes) Bt = this.indexes[gt], kt <= Bt && (this.indexes[gt] = Bt + Nt.length);
          return this.markDirty(), this
        }
        normalize(kt, Yt) {
          if ("string" === typeof kt) kt = Dt(tt(kt).nodes);
          else if ("undefined" === typeof kt) kt = [];
          else if (Array.isArray(kt)) {
            kt = kt.slice(0);
            for (let tt of kt) tt.parent && tt.parent.removeChild(tt, "ignore")
          } else if ("root" === kt.type && "document" !== this.type) {
            kt = kt.nodes.slice(0);
            for (let tt of kt) tt.parent && tt.parent.removeChild(tt, "ignore")
          } else if (kt.type) kt = [kt];
          else if (kt.prop) {
            if ("undefined" === typeof kt.value) throw new Error("Value field is missed in node creation");
            "string" !== typeof kt.value && (kt.value = String(kt.value)), kt = [new gt(kt)]
          } else if (kt.selector) kt = [new rt(kt)];
          else if (kt.name) kt = [new Bt(kt)];
          else {
            if (!kt.text) throw new Error("Unknown node type in node creation");
            kt = [new Lt(kt)]
          }
          return kt.map((tt => (tt[Nt] || xt.rebuild(tt), (tt = tt.proxyOf).parent && tt.parent.removeChild(tt), tt[St] && dt(tt), "undefined" === typeof tt.raws.before && Yt && "undefined" !== typeof Yt.raws.before && (tt.raws.before = Yt.raws.before.replace(/\S/g, "")), tt.parent = this.proxyOf, tt)))
        }
        prepend() {
          for (var tt = arguments.length, rt = new Array(tt), Bt = 0; Bt < tt; Bt++) rt[Bt] = arguments[Bt];
          rt = rt.reverse();
          for (let kt of rt) {
            let tt = this.normalize(kt, this.first, "prepend").reverse();
            for (let rt of tt) this.proxyOf.nodes.unshift(rt);
            for (let rt in this.indexes) this.indexes[rt] = this.indexes[rt] + tt.length
          }
          return this.markDirty(), this
        }
        push(tt) {
          return tt.parent = this, this.proxyOf.nodes.push(tt), this
        }
        removeAll() {
          for (let tt of this.proxyOf.nodes) tt.parent = void 0;
          return this.proxyOf.nodes = [], this.markDirty(), this
        }
        removeChild(tt) {
          let rt;
          tt = this.index(tt), this.proxyOf.nodes[tt].parent = void 0, this.proxyOf.nodes.splice(tt, 1);
          for (let Bt in this.indexes) rt = this.indexes[Bt], rt >= tt && (this.indexes[Bt] = rt - 1);
          return this.markDirty(), this
        }
        replaceValues(tt, rt, Bt) {
          return Bt || (Bt = rt, rt = {}), this.walkDecls((kt => {
            rt.props && !rt.props.includes(kt.prop) || rt.fast && !kt.value.includes(rt.fast) || (kt.value = kt.value.replace(tt, Bt))
          })), this.markDirty(), this
        }
        some(tt) {
          return this.nodes.some(tt)
        }
        walk(tt) {
          return this.each(((rt, Bt) => {
            let kt;
            try {
              kt = tt(rt, Bt)
            } catch (St) {
              throw rt.addToError(St)
            }
            return !1 !== kt && rt.walk && (kt = rt.walk(tt)), kt
          }))
        }
        walkAtRules(tt, rt) {
          return rt ? tt instanceof RegExp ? this.walk(((Bt, kt) => {
            if ("atrule" === Bt.type && tt.test(Bt.name)) return rt(Bt, kt)
          })) : this.walk(((Bt, kt) => {
            if ("atrule" === Bt.type && Bt.name === tt) return rt(Bt, kt)
          })) : (rt = tt, this.walk(((tt, Bt) => {
            if ("atrule" === tt.type) return rt(tt, Bt)
          })))
        }
        walkComments(tt) {
          return this.walk(((rt, Bt) => {
            if ("comment" === rt.type) return tt(rt, Bt)
          }))
        }
        walkDecls(tt, rt) {
          return rt ? tt instanceof RegExp ? this.walk(((Bt, kt) => {
            if ("decl" === Bt.type && tt.test(Bt.prop)) return rt(Bt, kt)
          })) : this.walk(((Bt, kt) => {
            if ("decl" === Bt.type && Bt.prop === tt) return rt(Bt, kt)
          })) : (rt = tt, this.walk(((tt, Bt) => {
            if ("decl" === tt.type) return rt(tt, Bt)
          })))
        }
        walkRules(tt, rt) {
          return rt ? tt instanceof RegExp ? this.walk(((Bt, kt) => {
            if ("rule" === Bt.type && tt.test(Bt.selector)) return rt(Bt, kt)
          })) : this.walk(((Bt, kt) => {
            if ("rule" === Bt.type && Bt.selector === tt) return rt(Bt, kt)
          })) : (rt = tt, this.walk(((tt, Bt) => {
            if ("rule" === tt.type) return rt(tt, Bt)
          })))
        }
        get first() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[0]
        }
        get last() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[this.proxyOf.nodes.length - 1]
        }
      }
      return xt.registerParse = rt => {
        tt = rt
      }, xt.registerRule = tt => {
        rt = tt
      }, xt.registerAtRule = tt => {
        Bt = tt
      }, xt.registerRoot = tt => {
        kt = tt
      }, Jk = xt, xt.default = xt, xt.rebuild = tt => {
        "atrule" === tt.type ? Object.setPrototypeOf(tt, Bt.prototype) : "rule" === tt.type ? Object.setPrototypeOf(tt, rt.prototype) : "decl" === tt.type ? Object.setPrototypeOf(tt, gt.prototype) : "comment" === tt.type ? Object.setPrototypeOf(tt, Lt.prototype) : "root" === tt.type && Object.setPrototypeOf(tt, kt.prototype), tt[Nt] = !0, tt.nodes && tt.nodes.forEach((tt => {
          xt.rebuild(tt)
        }))
      }, Jk
    }

    function sS() {
      if (zk) return qk;
      zk = 1;
      let tt, rt, Bt = aS();
      class kt extends Bt {
        constructor(tt) {
          super({
            type: "document",
            ...tt
          }), this.nodes || (this.nodes = [])
        }
        toResult() {
          let Bt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new tt(new rt, this, Bt).stringify()
        }
      }
      return kt.registerLazyResult = rt => {
        tt = rt
      }, kt.registerProcessor = tt => {
        rt = tt
      }, qk = kt, kt.default = kt, qk
    }

    function CS() {
      if (ek) return lk;
      ek = 1;
      let tt = {};
      return lk = function(rt) {
        tt[rt] || (tt[rt] = !0, "undefined" !== typeof console && console.warn && console.warn(rt))
      }
    }

    function VS() {
      if (vk) return Hk;
      vk = 1;
      class tt {
        constructor(tt) {
          let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.type = "warning", this.text = tt, rt.node && rt.node.source) {
            let tt = rt.node.rangeBy(rt);
            this.line = tt.start.line, this.column = tt.start.column, this.endLine = tt.end.line, this.endColumn = tt.end.column
          }
          for (let Bt in rt) this[Bt] = rt[Bt]
        }
        toString() {
          return this.node ? this.node.error(this.text, {
            index: this.index,
            plugin: this.plugin,
            word: this.word
          }).message : this.plugin ? this.plugin + ": " + this.text : this.text
        }
      }
      return Hk = tt, tt.default = tt, Hk
    }

    function TS() {
      if (Gk) return Ik;
      Gk = 1;
      let tt = VS();
      class rt {
        constructor(tt, rt, Bt) {
          this.processor = tt, this.messages = [], this.root = rt, this.opts = Bt, this.css = void 0, this.map = void 0
        }
        toString() {
          return this.css
        }
        warn(rt) {
          let Bt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          Bt.plugin || this.lastPlugin && this.lastPlugin.postcssPlugin && (Bt.plugin = this.lastPlugin.postcssPlugin);
          let kt = new tt(rt, Bt);
          return this.messages.push(kt), kt
        }
        warnings() {
          return this.messages.filter((tt => "warning" === tt.type))
        }
        get content() {
          return this.css
        }
      }
      return Ik = rt, rt.default = rt, Ik
    }

    function uS() {
      if (rS) return tS;
      rS = 1;
      let tt = aS();
      class rt extends tt {
        constructor(tt) {
          super(tt), this.type = "atrule"
        }
        append() {
          return this.proxyOf.nodes || (this.nodes = []), super.append(...arguments)
        }
        prepend() {
          return this.proxyOf.nodes || (this.nodes = []), super.prepend(...arguments)
        }
      }
      return tS = rt, rt.default = rt, tt.registerAtRule(rt), tS
    }

    function JS() {
      if (kS) return BS;
      kS = 1;
      let tt, rt, Bt = aS();
      class kt extends Bt {
        constructor(tt) {
          super(tt), this.type = "root", this.nodes || (this.nodes = [])
        }
        normalize(tt, rt, Bt) {
          let kt = super.normalize(tt);
          if (rt)
            if ("prepend" === Bt) this.nodes.length > 1 ? rt.raws.before = this.nodes[1].raws.before : delete rt.raws.before;
            else if (this.first !== rt)
            for (let St of kt) St.raws.before = rt.raws.before;
          return kt
        }
        removeChild(tt, rt) {
          let Bt = this.index(tt);
          return !rt && 0 === Bt && this.nodes.length > 1 && (this.nodes[1].raws.before = this.nodes[Bt].raws.before), super.removeChild(tt)
        }
        toResult() {
          let Bt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new tt(new rt, this, Bt).stringify()
        }
      }
      return kt.registerLazyResult = rt => {
        tt = rt
      }, kt.registerProcessor = tt => {
        rt = tt
      }, BS = kt, kt.default = kt, Bt.registerRoot(kt), BS
    }

    function AS() {
      if (NS) return SS;
      NS = 1;
      let tt = {
        comma: rt => tt.split(rt, [","], !0),
        space: rt => tt.split(rt, [" ", "\n", "\t"]),
        split(tt, rt, Bt) {
          let kt = [],
            St = "",
            Nt = !1,
            gt = 0,
            Lt = !1,
            Yt = "",
            Dt = !1;
          for (let dt of tt) Dt ? Dt = !1 : "\\" === dt ? Dt = !0 : Lt ? dt === Yt && (Lt = !1) : '"' === dt || "'" === dt ? (Lt = !0, Yt = dt) : "(" === dt ? gt += 1 : ")" === dt ? gt > 0 && (gt -= 1) : 0 === gt && rt.includes(dt) && (Nt = !0), Nt ? ("" !== St && kt.push(St.trim()), St = "", Nt = !1) : St += dt;
          return (Bt || "" !== St) && kt.push(St.trim()), kt
        }
      };
      return SS = tt, tt.default = tt, SS
    }

    function qS() {
      if (LS) return gS;
      LS = 1;
      let tt = aS(),
        rt = AS();
      class Bt extends tt {
        constructor(tt) {
          super(tt), this.type = "rule", this.nodes || (this.nodes = [])
        }
        get selectors() {
          return rt.comma(this.selector)
        }
        set selectors(tt) {
          let rt = this.selector ? this.selector.match(/,\s*/) : null,
            Bt = rt ? rt[0] : "," + this.raw("between", "beforeOpen");
          this.selector = tt.join(Bt)
        }
      }
      return gS = Bt, Bt.default = Bt, tt.registerRule(Bt), gS
    }

    function zS() {
      if (DS) return YS;
      DS = 1;
      let tt = cS(),
        rt = function() {
          if (Ek) return Rk;
          Ek = 1;
          const tt = "'".charCodeAt(0),
            rt = '"'.charCodeAt(0),
            Bt = "\\".charCodeAt(0),
            kt = "/".charCodeAt(0),
            St = "\n".charCodeAt(0),
            Nt = " ".charCodeAt(0),
            gt = "\f".charCodeAt(0),
            Lt = "\t".charCodeAt(0),
            Yt = "\r".charCodeAt(0),
            Dt = "[".charCodeAt(0),
            dt = "]".charCodeAt(0),
            xt = "(".charCodeAt(0),
            nt = ")".charCodeAt(0),
            Ut = "{".charCodeAt(0),
            Mt = "}".charCodeAt(0),
            it = ";".charCodeAt(0),
            Wt = "*".charCodeAt(0),
            ft = ":".charCodeAt(0),
            Kt = "@".charCodeAt(0),
            Zt = /[\t\n\f\r "#'()/;[\\\]{}]/g,
            Xt = /[\t\n\f\r !"#'():;@[\\\]{}]|\/(?=\*)/g,
            Qt = /.[\r\n"'(/\\]/,
            wt = /[\da-f]/i;
          return Rk = function(ht) {
            let Ot, jt, Pt, ct, bt, mt, yt, Ft, pt, st, Ct = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
              Vt = ht.css.valueOf(),
              Tt = Ct.ignoreErrors,
              ut = Vt.length,
              Jt = 0,
              At = [],
              qt = [];

            function zt(tt) {
              throw ht.error("Unclosed " + tt, Jt)
            }
            return {
              back: function(tt) {
                qt.push(tt)
              },
              endOfFile: function() {
                return 0 === qt.length && Jt >= ut
              },
              nextToken: function(ht) {
                if (qt.length) return qt.pop();
                if (Jt >= ut) return;
                let Ct = !!ht && ht.ignoreUnclosed;
                switch (Ot = Vt.charCodeAt(Jt), Ot) {
                  case St:
                  case Nt:
                  case Lt:
                  case Yt:
                  case gt:
                    jt = Jt;
                    do {
                      jt += 1, Ot = Vt.charCodeAt(jt)
                    } while (Ot === Nt || Ot === St || Ot === Lt || Ot === Yt || Ot === gt);
                    st = ["space", Vt.slice(Jt, jt)], Jt = jt - 1;
                    break;
                  case Dt:
                  case dt:
                  case Ut:
                  case Mt:
                  case ft:
                  case it:
                  case nt: {
                    let tt = String.fromCharCode(Ot);
                    st = [tt, tt, Jt];
                    break
                  }
                  case xt:
                    if (Ft = At.length ? At.pop()[1] : "", pt = Vt.charCodeAt(Jt + 1), "url" === Ft && pt !== tt && pt !== rt && pt !== Nt && pt !== St && pt !== Lt && pt !== gt && pt !== Yt) {
                      jt = Jt;
                      do {
                        if (mt = !1, jt = Vt.indexOf(")", jt + 1), -1 === jt) {
                          if (Tt || Ct) {
                            jt = Jt;
                            break
                          }
                          zt("bracket")
                        }
                        for (yt = jt; Vt.charCodeAt(yt - 1) === Bt;) yt -= 1, mt = !mt
                      } while (mt);
                      st = ["brackets", Vt.slice(Jt, jt + 1), Jt, jt], Jt = jt
                    } else jt = Vt.indexOf(")", Jt + 1), ct = Vt.slice(Jt, jt + 1), -1 === jt || Qt.test(ct) ? st = ["(", "(", Jt] : (st = ["brackets", ct, Jt, jt], Jt = jt);
                    break;
                  case tt:
                  case rt:
                    Pt = Ot === tt ? "'" : '"', jt = Jt;
                    do {
                      if (mt = !1, jt = Vt.indexOf(Pt, jt + 1), -1 === jt) {
                        if (Tt || Ct) {
                          jt = Jt + 1;
                          break
                        }
                        zt("string")
                      }
                      for (yt = jt; Vt.charCodeAt(yt - 1) === Bt;) yt -= 1, mt = !mt
                    } while (mt);
                    st = ["string", Vt.slice(Jt, jt + 1), Jt, jt], Jt = jt;
                    break;
                  case Kt:
                    Zt.lastIndex = Jt + 1, Zt.test(Vt), jt = 0 === Zt.lastIndex ? Vt.length - 1 : Zt.lastIndex - 2, st = ["at-word", Vt.slice(Jt, jt + 1), Jt, jt], Jt = jt;
                    break;
                  case Bt:
                    for (jt = Jt, bt = !0; Vt.charCodeAt(jt + 1) === Bt;) jt += 1, bt = !bt;
                    if (Ot = Vt.charCodeAt(jt + 1), bt && Ot !== kt && Ot !== Nt && Ot !== St && Ot !== Lt && Ot !== Yt && Ot !== gt && (jt += 1, wt.test(Vt.charAt(jt)))) {
                      for (; wt.test(Vt.charAt(jt + 1));) jt += 1;
                      Vt.charCodeAt(jt + 1) === Nt && (jt += 1)
                    }
                    st = ["word", Vt.slice(Jt, jt + 1), Jt, jt], Jt = jt;
                    break;
                  default:
                    Ot === kt && Vt.charCodeAt(Jt + 1) === Wt ? (jt = Vt.indexOf("*/", Jt + 2) + 1, 0 === jt && (Tt || Ct ? jt = Vt.length : zt("comment")), st = ["comment", Vt.slice(Jt, jt + 1), Jt, jt], Jt = jt) : (Xt.lastIndex = Jt + 1, Xt.test(Vt), jt = 0 === Xt.lastIndex ? Vt.length - 1 : Xt.lastIndex - 2, st = ["word", Vt.slice(Jt, jt + 1), Jt, jt], At.push(st), Jt = jt)
                }
                return Jt++, st
              },
              position: function() {
                return Jt
              }
            }
          }, Rk
        }(),
        Bt = pS(),
        kt = uS(),
        St = JS(),
        Nt = qS();
      const gt = {
        empty: !0,
        space: !0
      };
      return YS = class {
        constructor(tt) {
          this.input = tt, this.root = new St, this.current = this.root, this.spaces = "", this.semicolon = !1, this.createTokenizer(), this.root.source = {
            input: tt,
            start: {
              column: 1,
              line: 1,
              offset: 0
            }
          }
        }
        atrule(tt) {
          let rt, Bt, St, Nt = new kt;
          Nt.name = tt[1].slice(1), "" === Nt.name && this.unnamedAtrule(Nt, tt), this.init(Nt, tt[2]);
          let gt = !1,
            Lt = !1,
            Yt = [],
            Dt = [];
          for (; !this.tokenizer.endOfFile();) {
            if (rt = (tt = this.tokenizer.nextToken())[0], "(" === rt || "[" === rt ? Dt.push("(" === rt ? ")" : "]") : "{" === rt && Dt.length > 0 ? Dt.push("}") : rt === Dt[Dt.length - 1] && Dt.pop(), 0 === Dt.length) {
              if (";" === rt) {
                Nt.source.end = this.wZ(tt[2]), Nt.source.end.offset++, this.semicolon = !0;
                break
              }
              if ("{" === rt) {
                Lt = !0;
                break
              }
              if ("}" === rt) {
                if (Yt.length > 0) {
                  for (St = Yt.length - 1, Bt = Yt[St]; Bt && "space" === Bt[0];) Bt = Yt[--St];
                  Bt && (Nt.source.end = this.wZ(Bt[3] || Bt[2]), Nt.source.end.offset++)
                }
                this.end(tt);
                break
              }
              Yt.push(tt)
            } else Yt.push(tt);
            if (this.tokenizer.endOfFile()) {
              gt = !0;
              break
            }
          }
          Nt.raws.between = this.spacesAndCommentsFromEnd(Yt), Yt.length ? (Nt.raws.afterName = this.spacesAndCommentsFromStart(Yt), this.raw(Nt, "params", Yt), gt && (tt = Yt[Yt.length - 1], Nt.source.end = this.wZ(tt[3] || tt[2]), Nt.source.end.offset++, this.spaces = Nt.raws.between, Nt.raws.between = "")) : (Nt.raws.afterName = "", Nt.params = ""), Lt && (Nt.nodes = [], this.current = Nt)
        }
        checkMissedSemicolon(tt) {
          let rt = this.colon(tt);
          if (!1 === rt) return;
          let Bt, kt = 0;
          for (let St = rt - 1; St >= 0 && (Bt = tt[St], "space" === Bt[0] || (kt += 1, 2 !== kt)); St--);
          throw this.input.error("Missed semicolon", "word" === Bt[0] ? Bt[3] + 1 : Bt[2])
        }
        colon(tt) {
          let rt, Bt, kt, St = 0;
          for (let [Nt, gt] of tt.entries()) {
            if (rt = gt, Bt = rt[0], "(" === Bt && (St += 1), ")" === Bt && (St -= 1), 0 === St && ":" === Bt) {
              if (kt) {
                if ("word" === kt[0] && "progid" === kt[1]) continue;
                return Nt
              }
              this.doubleColon(rt)
            }
            kt = rt
          }
          return !1
        }
        comment(tt) {
          let rt = new Bt;
          this.init(rt, tt[2]), rt.source.end = this.wZ(tt[3] || tt[2]), rt.source.end.offset++;
          let kt = tt[1].slice(2, -2);
          if (/^\s*$/.test(kt)) rt.text = "", rt.raws.left = kt, rt.raws.right = "";
          else {
            let tt = kt.match(/^(\s*)([^]*\S)(\s*)$/);
            rt.text = tt[2], rt.raws.left = tt[1], rt.raws.right = tt[3]
          }
        }
        createTokenizer() {
          this.tokenizer = rt(this.input)
        }
        decl(rt, Bt) {
          let kt = new tt;
          this.init(kt, rt[0][2]);
          let St, Nt = rt[rt.length - 1];
          for (";" === Nt[0] && (this.semicolon = !0, rt.pop()), kt.source.end = this.wZ(Nt[3] || Nt[2] || function(tt) {
              for (let rt = tt.length - 1; rt >= 0; rt--) {
                let Bt = tt[rt],
                  kt = Bt[3] || Bt[2];
                if (kt) return kt
              }
            }(rt)), kt.source.end.offset++;
            "word" !== rt[0][0];) 1 === rt.length && this.unknownWord(rt), kt.raws.before += rt.shift()[1];
          for (kt.source.start = this.wZ(rt[0][2]), kt.prop = ""; rt.length;) {
            let tt = rt[0][0];
            if (":" === tt || "space" === tt || "comment" === tt) break;
            kt.prop += rt.shift()[1]
          }
          for (kt.raws.between = ""; rt.length;) {
            if (St = rt.shift(), ":" === St[0]) {
              kt.raws.between += St[1];
              break
            }
            "word" === St[0] && /\w/.test(St[1]) && this.unknownWord([St]), kt.raws.between += St[1]
          }
          "_" !== kt.prop[0] && "*" !== kt.prop[0] || (kt.raws.before += kt.prop[0], kt.prop = kt.prop.slice(1));
          let gt, Lt = [];
          for (; rt.length && (gt = rt[0][0], "space" === gt || "comment" === gt);) Lt.push(rt.shift());
          this.precheckMissedSemicolon(rt);
          for (let tt = rt.length - 1; tt >= 0; tt--) {
            if (St = rt[tt], "!important" === St[1].toLowerCase()) {
              kt.important = !0;
              let Bt = this.stringFrom(rt, tt);
              Bt = this.spacesFromEnd(rt) + Bt, " !important" !== Bt && (kt.raws.important = Bt);
              break
            }
            if ("important" === St[1].toLowerCase()) {
              let Bt = rt.slice(0),
                St = "";
              for (let rt = tt; rt > 0; rt--) {
                let tt = Bt[rt][0];
                if (0 === St.trim().indexOf("!") && "space" !== tt) break;
                St = Bt.pop()[1] + St
              }
              0 === St.trim().indexOf("!") && (kt.important = !0, kt.raws.important = St, rt = Bt)
            }
            if ("space" !== St[0] && "comment" !== St[0]) break
          }
          rt.some((tt => "space" !== tt[0] && "comment" !== tt[0])) && (kt.raws.between += Lt.map((tt => tt[1])).join(""), Lt = []), this.raw(kt, "value", Lt.concat(rt), Bt), kt.value.includes(":") && !Bt && this.checkMissedSemicolon(rt)
        }
        doubleColon(tt) {
          throw this.input.error("Double colon", {
            offset: tt[2]
          }, {
            offset: tt[2] + tt[1].length
          })
        }
        emptyRule(tt) {
          let rt = new Nt;
          this.init(rt, tt[2]), rt.selector = "", rt.raws.between = "", this.current = rt
        }
        end(tt) {
          this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.semicolon = !1, this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.spaces = "", this.current.parent ? (this.current.source.end = this.wZ(tt[2]), this.current.source.end.offset++, this.current = this.current.parent) : this.unexpectedClose(tt)
        }
        endFile() {
          this.current.parent && this.unclosedBlock(), this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.root.source.end = this.wZ(this.tokenizer.position())
        }
        freeSemicolon(tt) {
          if (this.spaces += tt[1], this.current.nodes) {
            let tt = this.current.nodes[this.current.nodes.length - 1];
            tt && "rule" === tt.type && !tt.raws.ownSemicolon && (tt.raws.ownSemicolon = this.spaces, this.spaces = "")
          }
        }
        wZ(tt) {
          let rt = this.input.fromOffset(tt);
          return {
            column: rt.col,
            line: rt.line,
            offset: tt
          }
        }
        init(tt, rt) {
          this.current.push(tt), tt.source = {
            input: this.input,
            start: this.wZ(rt)
          }, tt.raws.before = this.spaces, this.spaces = "", "comment" !== tt.type && (this.semicolon = !1)
        }
        other(tt) {
          let rt = !1,
            Bt = null,
            kt = !1,
            St = null,
            Nt = [],
            gt = tt[1].startsWith("--"),
            Lt = [],
            Yt = tt;
          for (; Yt;) {
            if (Bt = Yt[0], Lt.push(Yt), "(" === Bt || "[" === Bt) St || (St = Yt), Nt.push("(" === Bt ? ")" : "]");
            else if (gt && kt && "{" === Bt) St || (St = Yt), Nt.push("}");
            else if (0 === Nt.length) {
              if (";" === Bt) {
                if (kt) return void this.decl(Lt, gt);
                break
              }
              if ("{" === Bt) return void this.rule(Lt);
              if ("}" === Bt) {
                this.tokenizer.back(Lt.pop()), rt = !0;
                break
              }
              ":" === Bt && (kt = !0)
            } else Bt === Nt[Nt.length - 1] && (Nt.pop(), 0 === Nt.length && (St = null));
            Yt = this.tokenizer.nextToken()
          }
          if (this.tokenizer.endOfFile() && (rt = !0), Nt.length > 0 && this.unclosedBracket(St), rt && kt) {
            if (!gt)
              for (; Lt.length && (Yt = Lt[Lt.length - 1][0], "space" === Yt || "comment" === Yt);) this.tokenizer.back(Lt.pop());
            this.decl(Lt, gt)
          } else this.unknownWord(Lt)
        }
        parse() {
          let tt;
          for (; !this.tokenizer.endOfFile();) switch (tt = this.tokenizer.nextToken(), tt[0]) {
            case "space":
              this.spaces += tt[1];
              break;
            case ";":
              this.freeSemicolon(tt);
              break;
            case "}":
              this.end(tt);
              break;
            case "comment":
              this.comment(tt);
              break;
            case "at-word":
              this.atrule(tt);
              break;
            case "{":
              this.emptyRule(tt);
              break;
            default:
              this.other(tt)
          }
          this.endFile()
        }
        precheckMissedSemicolon() {}
        raw(tt, rt, Bt, kt) {
          let St, Nt, Lt, Yt, Dt = Bt.length,
            dt = "",
            xt = !0;
          for (let nt = 0; nt < Dt; nt += 1) St = Bt[nt], Nt = St[0], "space" !== Nt || nt !== Dt - 1 || kt ? "comment" === Nt ? (Yt = Bt[nt - 1] ? Bt[nt - 1][0] : "empty", Lt = Bt[nt + 1] ? Bt[nt + 1][0] : "empty", gt[Yt] || gt[Lt] || "," === dt.slice(-1) ? xt = !1 : dt += St[1]) : dt += St[1] : xt = !1;
          if (!xt) {
            let kt = Bt.reduce(((tt, rt) => tt + rt[1]), "");
            tt.raws[rt] = {
              raw: kt,
              value: dt
            }
          }
          tt[rt] = dt
        }
        rule(tt) {
          tt.pop();
          let rt = new Nt;
          this.init(rt, tt[0][2]), rt.raws.between = this.spacesAndCommentsFromEnd(tt), this.raw(rt, "selector", tt), this.current = rt
        }
        spacesAndCommentsFromEnd(tt) {
          let rt, Bt = "";
          for (; tt.length && (rt = tt[tt.length - 1][0], "space" === rt || "comment" === rt);) Bt = tt.pop()[1] + Bt;
          return Bt
        }
        spacesAndCommentsFromStart(tt) {
          let rt, Bt = "";
          for (; tt.length && (rt = tt[0][0], "space" === rt || "comment" === rt);) Bt += tt.shift()[1];
          return Bt
        }
        spacesFromEnd(tt) {
          let rt, Bt = "";
          for (; tt.length && (rt = tt[tt.length - 1][0], "space" === rt);) Bt = tt.pop()[1] + Bt;
          return Bt
        }
        stringFrom(tt, rt) {
          let Bt = "";
          for (let kt = rt; kt < tt.length; kt++) Bt += tt[kt][1];
          return tt.splice(rt, tt.length - rt), Bt
        }
        unclosedBlock() {
          let tt = this.current.source.start;
          throw this.input.error("Unclosed block", tt.line, tt.column)
        }
        unclosedBracket(tt) {
          throw this.input.error("Unclosed bracket", {
            offset: tt[2]
          }, {
            offset: tt[2] + 1
          })
        }
        unexpectedClose(tt) {
          throw this.input.error("Unexpected }", {
            offset: tt[2]
          }, {
            offset: tt[2] + 1
          })
        }
        unknownWord(tt) {
          throw this.input.error("Unknown word", {
            offset: tt[0][2]
          }, {
            offset: tt[0][2] + tt[0][1].length
          })
        }
        unnamedAtrule(tt, rt) {
          throw this.input.error("At-rule without name", {
            offset: rt[2]
          }, {
            offset: rt[2] + rt[1].length
          })
        }
      }
    }

    function lS() {
      if (xS) return dS;
      xS = 1;
      let tt = aS(),
        rt = zS(),
        Bt = yS();

      function kt(tt, kt) {
        let St = new Bt(tt, kt),
          Nt = new rt(St);
        try {
          Nt.parse()
        } catch (gt) {
          throw gt
        }
        return Nt.root
      }
      return dS = kt, kt.default = kt, tt.registerParse(kt), dS
    }

    function oS() {
      if (US) return nS;
      US = 1;
      let {
        isClean: tt,
        my: rt
      } = hS(), Bt = FS(), kt = jS(), St = aS(), Nt = sS(), gt = (CS(), TS()), Lt = lS(), Yt = JS();
      const Dt = {
          atrule: "AtRule",
          comment: "Comment",
          decl: "Declaration",
          document: "Document",
          root: "Root",
          rule: "Rule"
        },
        dt = {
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
        xt = {
          Once: !0,
          postcssPlugin: !0,
          prepare: !0
        };

      function nt(tt) {
        return "object" === typeof tt && "function" === typeof tt.then
      }

      function Ut(tt) {
        let rt = !1,
          Bt = Dt[tt.type];
        return "decl" === tt.type ? rt = tt.prop.toLowerCase() : "atrule" === tt.type && (rt = tt.name.toLowerCase()), rt && tt.append ? [Bt, Bt + "-" + rt, 0, Bt + "Exit", Bt + "Exit-" + rt] : rt ? [Bt, Bt + "-" + rt, Bt + "Exit", Bt + "Exit-" + rt] : tt.append ? [Bt, 0, Bt + "Exit"] : [Bt, Bt + "Exit"]
      }

      function Mt(tt) {
        let rt;
        return rt = "document" === tt.type ? ["Document", 0, "DocumentExit"] : "root" === tt.type ? ["Root", 0, "RootExit"] : Ut(tt), {
          eventIndex: 0,
          events: rt,
          iterator: 0,
          node: tt,
          visitorIndex: 0,
          visitors: []
        }
      }

      function it(rt) {
        return rt[tt] = !1, rt.nodes && rt.nodes.forEach((tt => it(tt))), rt
      }
      let Wt = {};
      class ft {
        constructor(tt, Bt, kt) {
          let Nt;
          if (this.stringified = !1, this.processed = !1, "object" !== typeof Bt || null === Bt || "root" !== Bt.type && "document" !== Bt.type)
            if (Bt instanceof ft || Bt instanceof gt) Nt = it(Bt.root), Bt.map && ("undefined" === typeof kt.map && (kt.map = {}), kt.map.inline || (kt.map.inline = !1), kt.map.prev = Bt.map);
            else {
              let tt = Lt;
              kt.syntax && (tt = kt.syntax.parse), kt.parser && (tt = kt.parser), tt.parse && (tt = tt.parse);
              try {
                Nt = tt(Bt, kt)
              } catch (Yt) {
                this.processed = !0, this.error = Yt
              }
              Nt && !Nt[rt] && St.rebuild(Nt)
            }
          else Nt = it(Bt);
          this.result = new gt(tt, Nt, kt), this.helpers = {
            ...Wt,
            postcss: Wt,
            result: this.result
          }, this.plugins = this.processor.plugins.map((tt => "object" === typeof tt && tt.prepare ? {
            ...tt,
            ...tt.prepare(this.result)
          } : tt))
        }
        async () {
          return this.error ? Promise.reject(this.error) : this.processed ? Promise.resolve(this.result) : (this.processing || (this.processing = this.runAsync()), this.processing)
        } catch (tt) {
          return this.async().catch(tt)
        } finally(tt) {
          return this.async().then(tt, tt)
        }
        getAsyncError() {
          throw new Error("Use process(css).then(cb) to work with async plugins")
        }
        handleError(tt, rt) {
          let Bt = this.result.lastPlugin;
          try {
            rt && rt.addToError(tt), this.error = tt, "CssSyntaxError" !== tt.name || tt.plugin ? Bt.postcssVersion : (tt.plugin = Bt.postcssPlugin, tt.setMessage())
          } catch (kt) {
            console && console.error && console.error(kt)
          }
          return tt
        }
        prepareVisitors() {
          this.listeners = {};
          let tt = (tt, rt, Bt) => {
            this.listeners[rt] || (this.listeners[rt] = []), this.listeners[rt].push([tt, Bt])
          };
          for (let rt of this.plugins)
            if ("object" === typeof rt)
              for (let Bt in rt) {
                if (!dt[Bt] && /^[A-Z]/.test(Bt)) throw new Error(`Unknown event ${Bt} in ${rt.postcssPlugin}. Try to update PostCSS (${this.processor.version} now).`);
                if (!xt[Bt])
                  if ("object" === typeof rt[Bt])
                    for (let kt in rt[Bt]) tt(rt, "*" === kt ? Bt : Bt + "-" + kt.toLowerCase(), rt[Bt][kt]);
                  else "function" === typeof rt[Bt] && tt(rt, Bt, rt[Bt])
              }
          this.hasListener = Object.keys(this.listeners).length > 0
        }
        async runAsync() {
          this.plugin = 0;
          for (let tt = 0; tt < this.plugins.length; tt++) {
            let Bt = this.plugins[tt],
              kt = this.runOnRoot(Bt);
            if (nt(kt)) try {
              await kt
            } catch (rt) {
              throw this.handleError(rt)
            }
          }
          if (this.prepareVisitors(), this.hasListener) {
            let rt = this.result.root;
            for (; !rt[tt];) {
              rt[tt] = !0;
              let kt = [Mt(rt)];
              for (; kt.length > 0;) {
                let tt = this.visitTick(kt);
                if (nt(tt)) try {
                  await tt
                } catch (Bt) {
                  let tt = kt[kt.length - 1].node;
                  throw this.handleError(Bt, tt)
                }
              }
            }
            if (this.listeners.OnceExit)
              for (let [tt, kt] of this.listeners.OnceExit) {
                this.result.lastPlugin = tt;
                try {
                  if ("document" === rt.type) {
                    let tt = rt.nodes.map((tt => kt(tt, this.helpers)));
                    await Promise.all(tt)
                  } else await kt(rt, this.helpers)
                } catch (Bt) {
                  throw this.handleError(Bt)
                }
              }
          }
          return this.processed = !0, this.stringify()
        }
        runOnRoot(tt) {
          this.result.lastPlugin = tt;
          try {
            if ("object" === typeof tt && tt.Once) {
              if ("document" === this.result.root.type) {
                let rt = this.result.root.nodes.map((rt => tt.Once(rt, this.helpers)));
                return nt(rt[0]) ? Promise.all(rt) : rt
              }
              return tt.Once(this.result.root, this.helpers)
            }
            if ("function" === typeof tt) return tt(this.result.root, this.result)
          } catch (rt) {
            throw this.handleError(rt)
          }
        }
        stringify() {
          if (this.error) throw this.error;
          if (this.stringified) return this.result;
          this.stringified = !0, this.sync();
          let tt = this.result.opts,
            rt = kt;
          tt.syntax && (rt = tt.syntax.stringify), tt.stringifier && (rt = tt.stringifier), rt.stringify && (rt = rt.stringify);
          let St = new Bt(rt, this.result.root, this.result.opts).generate();
          return this.result.css = St[0], this.result.map = St[1], this.result
        }
        sync() {
          if (this.error) throw this.error;
          if (this.processed) return this.result;
          if (this.processed = !0, this.processing) throw this.getAsyncError();
          for (let tt of this.plugins) {
            if (nt(this.runOnRoot(tt))) throw this.getAsyncError()
          }
          if (this.prepareVisitors(), this.hasListener) {
            let rt = this.result.root;
            for (; !rt[tt];) rt[tt] = !0, this.walkSync(rt);
            if (this.listeners.OnceExit)
              if ("document" === rt.type)
                for (let tt of rt.nodes) this.visitSync(this.listeners.OnceExit, tt);
              else this.visitSync(this.listeners.OnceExit, rt)
          }
          return this.result
        }
        then(tt, rt) {
          return this.async().then(tt, rt)
        }
        toString() {
          return this.css
        }
        visitSync(tt, rt) {
          for (let [kt, St] of tt) {
            let tt;
            this.result.lastPlugin = kt;
            try {
              tt = St(rt, this.helpers)
            } catch (Bt) {
              throw this.handleError(Bt, rt.proxyOf)
            }
            if ("root" !== rt.type && "document" !== rt.type && !rt.parent) return !0;
            if (nt(tt)) throw this.getAsyncError()
          }
        }
        visitTick(rt) {
          let Bt = rt[rt.length - 1],
            {
              node: kt,
              visitors: St
            } = Bt;
          if ("root" !== kt.type && "document" !== kt.type && !kt.parent) return void rt.pop();
          if (St.length > 0 && Bt.visitorIndex < St.length) {
            let [tt, rt] = St[Bt.visitorIndex];
            Bt.visitorIndex += 1, Bt.visitorIndex === St.length && (Bt.visitors = [], Bt.visitorIndex = 0), this.result.lastPlugin = tt;
            try {
              return rt(kt.toProxy(), this.helpers)
            } catch (gt) {
              throw this.handleError(gt, kt)
            }
          }
          if (0 !== Bt.iterator) {
            let St, Nt = Bt.iterator;
            for (; St = kt.nodes[kt.indexes[Nt]];)
              if (kt.indexes[Nt] += 1, !St[tt]) return St[tt] = !0, void rt.push(Mt(St));
            Bt.iterator = 0, delete kt.indexes[Nt]
          }
          let Nt = Bt.events;
          for (; Bt.eventIndex < Nt.length;) {
            let rt = Nt[Bt.eventIndex];
            if (Bt.eventIndex += 1, 0 === rt) return void(kt.nodes && kt.nodes.length && (kt[tt] = !0, Bt.iterator = kt.getIterator()));
            if (this.listeners[rt]) return void(Bt.visitors = this.listeners[rt])
          }
          rt.pop()
        }
        walkSync(rt) {
          rt[tt] = !0;
          let Bt = Ut(rt);
          for (let kt of Bt)
            if (0 === kt) rt.nodes && rt.each((rt => {
              rt[tt] || this.walkSync(rt)
            }));
            else {
              let tt = this.listeners[kt];
              if (tt && this.visitSync(tt, rt.toProxy())) return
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
      return ft.registerPostcss = tt => {
        Wt = tt
      }, nS = ft, ft.default = ft, Yt.registerLazyResult(ft), Nt.registerLazyResult(ft), nS
    }

    function eS() {
      if (fS) return WS;
      fS = 1;
      let tt = function() {
          if (iS) return MS;
          iS = 1;
          let tt = FS(),
            rt = jS(),
            Bt = (CS(), lS());
          const kt = TS();
          class St {
            constructor(Bt, St, Nt) {
              let gt;
              St = St.toString(), this.stringified = !1, this._processor = Bt, this._css = St, this._opts = Nt, this._map = void 0;
              let Lt = rt;
              this.result = new kt(this._processor, gt, this._opts), this.result.css = St;
              let Yt = this;
              Object.defineProperty(this.result, "root", {
                get: () => Yt.root
              });
              let Dt = new tt(Lt, gt, this._opts, St);
              if (Dt.isMap()) {
                let [tt, rt] = Dt.generate();
                tt && (this.result.css = tt), rt && (this.result.map = rt)
              } else Dt.clearAnnotation(), this.result.css = Dt.css
            }
            async () {
              return this.error ? Promise.reject(this.error) : Promise.resolve(this.result)
            } catch (tt) {
              return this.async().catch(tt)
            } finally(tt) {
              return this.async().then(tt, tt)
            }
            sync() {
              if (this.error) throw this.error;
              return this.result
            }
            then(tt, rt) {
              return this.async().then(tt, rt)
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
              let tt, rt = Bt;
              try {
                tt = rt(this._css, this._opts)
              } catch (kt) {
                this.error = kt
              }
              if (this.error) throw this.error;
              return this._root = tt, tt
            }
            get[Symbol.toStringTag]() {
              return "NoWorkResult"
            }
          }
          return MS = St, St.default = St, MS
        }(),
        rt = oS(),
        Bt = sS(),
        kt = JS();
      class St {
        constructor() {
          let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
          this.version = "8.4.38", this.plugins = this.normalize(tt)
        }
        normalize(tt) {
          let rt = [];
          for (let Bt of tt)
            if (!0 === Bt.postcss ? Bt = Bt() : Bt.postcss && (Bt = Bt.postcss), "object" === typeof Bt && Array.isArray(Bt.plugins)) rt = rt.concat(Bt.plugins);
            else if ("object" === typeof Bt && Bt.postcssPlugin) rt.push(Bt);
          else if ("function" === typeof Bt) rt.push(Bt);
          else {
            if ("object" !== typeof Bt || !Bt.parse && !Bt.stringify) throw new Error(Bt + " is not a PostCSS plugin")
          }
          return rt
        }
        process(Bt) {
          let kt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          return this.plugins.length || kt.parser || kt.stringifier || kt.syntax ? new rt(this, Bt, kt) : new tt(this, Bt, kt)
        }
        use(tt) {
          return this.plugins = this.plugins.concat(this.normalize([tt])), this
        }
      }
      return WS = St, St.default = St, kt.registerProcessor(St), Bt.registerProcessor(St), WS
    }
    const HS = xk(function() {
      if (QS) return XS;
      QS = 1;
      let tt = Zk(),
        rt = cS(),
        Bt = oS(),
        kt = aS(),
        St = eS(),
        Nt = jS(),
        gt = function() {
          if (ZS) return KS;
          ZS = 1;
          let tt = cS(),
            rt = mS(),
            Bt = pS(),
            kt = uS(),
            St = yS(),
            Nt = JS(),
            gt = qS();

          function Lt(Yt, Dt) {
            if (Array.isArray(Yt)) return Yt.map((tt => Lt(tt)));
            let {
              inputs: dt,
              ...xt
            } = Yt;
            if (dt) {
              Dt = [];
              for (let tt of dt) {
                let Bt = {
                  ...tt,
                  __proto__: St.prototype
                };
                Bt.map && (Bt.map = {
                  ...Bt.map,
                  __proto__: rt.prototype
                }), Dt.push(Bt)
              }
            }
            if (xt.nodes && (xt.nodes = Yt.nodes.map((tt => Lt(tt, Dt)))), xt.source) {
              let {
                inputId: tt,
                ...rt
              } = xt.source;
              xt.source = rt, null != tt && (xt.source.input = Dt[tt])
            }
            if ("root" === xt.type) return new Nt(xt);
            if ("decl" === xt.type) return new tt(xt);
            if ("rule" === xt.type) return new gt(xt);
            if ("comment" === xt.type) return new Bt(xt);
            if ("atrule" === xt.type) return new kt(xt);
            throw new Error("Unknown node type: " + Yt.type)
          }
          return KS = Lt, Lt.default = Lt, KS
        }(),
        Lt = sS(),
        Yt = VS(),
        Dt = pS(),
        dt = uS(),
        xt = TS(),
        nt = yS(),
        Ut = lS(),
        Mt = AS(),
        it = qS(),
        Wt = JS(),
        ft = PS();

      function Kt() {
        for (var tt = arguments.length, rt = new Array(tt), Bt = 0; Bt < tt; Bt++) rt[Bt] = arguments[Bt];
        return 1 === rt.length && Array.isArray(rt[0]) && (rt = rt[0]), new St(rt)
      }
      return Kt.plugin = function(tt, rt) {
        let Bt, kt = !1;

        function Nt() {
          console && console.warn && !kt && (kt = !0, console.warn(tt + ": postcss.plugin was deprecated. Migration guide:\nhttps://evilmartians.com/chronicles/postcss-8-plugin-migration"), {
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
          }.LANG.startsWith("cn") && console.warn(tt + ": \u91cc\u9762 postcss.plugin \u88ab\u5f03\u7528. \u8fc1\u79fb\u6307\u5357:\nhttps://www.w3ctech.com/topic/2226"));
          let Bt = rt(...arguments);
          return Bt.postcssPlugin = tt, Bt.postcssVersion = (new St).version, Bt
        }
        return Object.defineProperty(Nt, "postcss", {
          get: () => (Bt || (Bt = Nt()), Bt)
        }), Nt.process = function(tt, rt, Bt) {
          return Kt([Nt(Bt)]).process(tt, rt)
        }, Nt
      }, Kt.stringify = Nt, Kt.parse = Ut, Kt.fromJSON = gt, Kt.list = Mt, Kt.comment = tt => new Dt(tt), Kt.atRule = tt => new dt(tt), Kt.decl = tt => new rt(tt), Kt.rule = tt => new it(tt), Kt.root = tt => new Wt(tt), Kt.document = tt => new Lt(tt), Kt.CssSyntaxError = tt, Kt.Declaration = rt, Kt.Container = kt, Kt.Processor = St, Kt.Document = Lt, Kt.Comment = Dt, Kt.Warning = Yt, Kt.AtRule = dt, Kt.Result = xt, Kt.Input = nt, Kt.Rule = it, Kt.Root = Wt, Kt.Node = ft, Bt.registerPostcss(Kt), XS = Kt, Kt.default = Kt, XS
    }());
    HS.stringify, HS.fromJSON, HS.plugin, HS.parse, HS.list, HS.document, HS.comment, HS.atRule, HS.rule, HS.decl, HS.root, HS.CssSyntaxError, HS.Declaration, HS.Container, HS.Processor, HS.Document, HS.Comment, HS.Warning, HS.AtRule, HS.Result, HS.Input, HS.Rule, HS.Root, HS.Node;
    var vS = (tt => (tt[tt.Document = 0] = "Document", tt[tt.DocumentType = 1] = "DocumentType", tt[tt.Element = 2] = "Element", tt[tt.Text = 3] = "Text", tt[tt.CDATA = 4] = "CDATA", tt[tt.Comment = 5] = "Comment", tt))(vS || {});

    function IS(tt) {
      const rt = [];
      for (const Bt in tt) {
        const kt = tt[Bt];
        if ("string" !== typeof kt) continue;
        const St = rN(Bt);
        rt.push(`${St}: ${kt};`)
      }
      return rt.join(" ")
    }
    const GS = /-([a-z])/g,
      RS = /^--[a-zA-Z0-9-]+$/,
      ES = tt => RS.test(tt) ? tt : tt.replace(GS, ((tt, rt) => rt ? rt.toUpperCase() : "")),
      tN = /\B([A-Z])/g,
      rN = tt => tt.replace(tN, "-$1").toLowerCase();
    class BN {
      constructor() {
        Lk(this, "parentElement", null), Lk(this, "parentNode", null), Lk(this, "ownerDocument"), Lk(this, "firstChild", null), Lk(this, "lastChild", null), Lk(this, "previousSibling", null), Lk(this, "nextSibling", null), Lk(this, "ELEMENT_NODE", 1), Lk(this, "TEXT_NODE", 3), Lk(this, "nodeType"), Lk(this, "nodeName"), Lk(this, "RRNodeType")
      }
      get childNodes() {
        const tt = [];
        let rt = this.firstChild;
        for (; rt;) tt.push(rt), rt = rt.nextSibling;
        return tt
      }
      contains(tt) {
        if (!(tt instanceof BN)) return !1;
        if (tt.ownerDocument !== this.ownerDocument) return !1;
        if (tt === this) return !0;
        for (; tt.parentNode;) {
          if (tt.parentNode === this) return !0;
          tt = tt.parentNode
        }
        return !1
      }
      appendChild(tt) {
        throw new Error("RRDomException: Failed to execute 'appendChild' on 'RRNode': This RRNode type does not support this method.")
      }
      insertBefore(tt, rt) {
        throw new Error("RRDomException: Failed to execute 'insertBefore' on 'RRNode': This RRNode type does not support this method.")
      }
      removeChild(tt) {
        throw new Error("RRDomException: Failed to execute 'removeChild' on 'RRNode': This RRNode type does not support this method.")
      }
      toString() {
        return "RRNode"
      }
    }
    class kN extends BN {
      constructor() {
        for (var tt = arguments.length, rt = new Array(tt), Bt = 0; Bt < tt; Bt++) rt[Bt] = arguments[Bt];
        super(rt), Lk(this, "nodeType", 9), Lk(this, "nodeName", "#document"), Lk(this, "compatMode", "CSS1Compat"), Lk(this, "RRNodeType", vS.Document), Lk(this, "textContent", null), this.ownerDocument = this
      }
      get documentElement() {
        return this.childNodes.find((tt => tt.RRNodeType === vS.Element && "HTML" === tt.tagName)) || null
      }
      get body() {
        var tt;
        return (null == (tt = this.documentElement) ? void 0 : tt.childNodes.find((tt => tt.RRNodeType === vS.Element && "BODY" === tt.tagName))) || null
      }
      get head() {
        var tt;
        return (null == (tt = this.documentElement) ? void 0 : tt.childNodes.find((tt => tt.RRNodeType === vS.Element && "HEAD" === tt.tagName))) || null
      }
      get implementation() {
        return this
      }
      get firstElementChild() {
        return this.documentElement
      }
      appendChild(tt) {
        const rt = tt.RRNodeType;
        if ((rt === vS.Element || rt === vS.DocumentType) && this.childNodes.some((tt => tt.RRNodeType === rt))) throw new Error(`RRDomException: Failed to execute 'appendChild' on 'RRNode': Only one ${rt===vS.Element?"RRElement":"RRDoctype"} on RRDocument allowed.`);
        const Bt = nN(this, tt);
        return Bt.parentElement = null, Bt
      }
      insertBefore(tt, rt) {
        const Bt = tt.RRNodeType;
        if ((Bt === vS.Element || Bt === vS.DocumentType) && this.childNodes.some((tt => tt.RRNodeType === Bt))) throw new Error(`RRDomException: Failed to execute 'insertBefore' on 'RRNode': Only one ${Bt===vS.Element?"RRElement":"RRDoctype"} on RRDocument allowed.`);
        const kt = UN(this, tt, rt);
        return kt.parentElement = null, kt
      }
      removeChild(tt) {
        return MN(this, tt)
      }
      open() {
        this.firstChild = null, this.lastChild = null
      }
      close() {}
      write(tt) {
        let rt;
        if ('<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "">' === tt ? rt = "-//W3C//DTD XHTML 1.0 Transitional//EN" : '<!DOCTYPE html PUBLIC "-//W3C//DTD HTML 4.0 Transitional//EN" "">' === tt && (rt = "-//W3C//DTD HTML 4.0 Transitional//EN"), rt) {
          const tt = this.createDocumentType("html", rt, "");
          this.open(), this.appendChild(tt)
        }
      }
      createDocument(tt, rt, Bt) {
        return new kN
      }
      createDocumentType(tt, rt, Bt) {
        const kt = new SN(tt, rt, Bt);
        return kt.ownerDocument = this, kt
      }
      createElement(tt) {
        const rt = new NN(tt);
        return rt.ownerDocument = this, rt
      }
      createElementNS(tt, rt) {
        return this.createElement(rt)
      }
      createTextNode(tt) {
        const rt = new YN(tt);
        return rt.ownerDocument = this, rt
      }
      createComment(tt) {
        const rt = new DN(tt);
        return rt.ownerDocument = this, rt
      }
      createCDATASection(tt) {
        const rt = new dN(tt);
        return rt.ownerDocument = this, rt
      }
      toString() {
        return "RRDocument"
      }
    }
    class SN extends BN {
      constructor(tt, rt, Bt) {
        super(), Lk(this, "nodeType", 10), Lk(this, "RRNodeType", vS.DocumentType), Lk(this, "name"), Lk(this, "publicId"), Lk(this, "systemId"), Lk(this, "textContent", null), this.name = tt, this.publicId = rt, this.systemId = Bt, this.nodeName = tt
      }
      toString() {
        return "RRDocumentType"
      }
    }
    class NN extends BN {
      constructor(tt) {
        super(), Lk(this, "nodeType", 1), Lk(this, "RRNodeType", vS.Element), Lk(this, "tagName"), Lk(this, "attributes", {}), Lk(this, "shadowRoot", null), Lk(this, "scrollLeft"), Lk(this, "scrollTop"), this.tagName = tt.toUpperCase(), this.nodeName = tt.toUpperCase()
      }
      get textContent() {
        let tt = "";
        return this.childNodes.forEach((rt => tt += rt.textContent)), tt
      }
      set textContent(tt) {
        this.firstChild = null, this.lastChild = null, this.appendChild(this.ownerDocument.createTextNode(tt))
      }
      get classList() {
        return new xN(this.attributes.class, (tt => {
          this.attributes.class = tt
        }))
      }
      get id() {
        return this.attributes.id || ""
      }
      get className() {
        return this.attributes.class || ""
      }
      get style() {
        const tt = this.attributes.style ? function(tt) {
            const rt = {},
              Bt = /:(.+)/;
            return tt.replace(/\/\*.*?\*\//g, "").split(/;(?![^(]*\))/g).forEach((function(tt) {
              if (tt) {
                const kt = tt.split(Bt);
                kt.length > 1 && (rt[ES(kt[0].trim())] = kt[1].trim())
              }
            })), rt
          }(this.attributes.style) : {},
          rt = /\B([A-Z])/g;
        return tt.setProperty = (Bt, kt, St) => {
          if (rt.test(Bt)) return;
          const Nt = ES(Bt);
          kt ? tt[Nt] = kt : delete tt[Nt], "important" === St && (tt[Nt] += " !important"), this.attributes.style = IS(tt)
        }, tt.removeProperty = Bt => {
          if (rt.test(Bt)) return "";
          const kt = ES(Bt),
            St = tt[kt] || "";
          return delete tt[kt], this.attributes.style = IS(tt), St
        }, tt
      }
      getAttribute(tt) {
        return void 0 === this.attributes[tt] ? null : this.attributes[tt]
      }
      setAttribute(tt, rt) {
        this.attributes[tt] = rt
      }
      setAttributeNS(tt, rt, Bt) {
        this.setAttribute(rt, Bt)
      }
      removeAttribute(tt) {
        delete this.attributes[tt]
      }
      appendChild(tt) {
        return nN(this, tt)
      }
      insertBefore(tt, rt) {
        return UN(this, tt, rt)
      }
      removeChild(tt) {
        return MN(this, tt)
      }
      attachShadow(tt) {
        const rt = this.ownerDocument.createElement("SHADOWROOT");
        return this.shadowRoot = rt, rt
      }
      dispatchEvent(tt) {
        return !0
      }
      toString() {
        let tt = "";
        for (const rt in this.attributes) tt += `${rt}="${this.attributes[rt]}" `;
        return `${this.tagName} ${tt}`
      }
    }
    class gN extends NN {
      constructor() {
        super(...arguments), Lk(this, "currentTime"), Lk(this, "volume"), Lk(this, "paused"), Lk(this, "muted"), Lk(this, "playbackRate"), Lk(this, "loop")
      }
      attachShadow(tt) {
        throw new Error("RRDomException: Failed to execute 'attachShadow' on 'RRElement': This RRElement does not support attachShadow")
      }
      play() {
        this.paused = !1
      }
      pause() {
        this.paused = !0
      }
    }
    class LN extends NN {
      constructor() {
        super(...arguments), Lk(this, "tagName", "DIALOG"), Lk(this, "nodeName", "DIALOG")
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
    class YN extends BN {
      constructor(tt) {
        super(), Lk(this, "nodeType", 3), Lk(this, "nodeName", "#text"), Lk(this, "RRNodeType", vS.Text), Lk(this, "data"), this.data = tt
      }
      get textContent() {
        return this.data
      }
      set textContent(tt) {
        this.data = tt
      }
      toString() {
        return `RRText text=${JSON.stringify(this.data)}`
      }
    }
    class DN extends BN {
      constructor(tt) {
        super(), Lk(this, "nodeType", 8), Lk(this, "nodeName", "#comment"), Lk(this, "RRNodeType", vS.Comment), Lk(this, "data"), this.data = tt
      }
      get textContent() {
        return this.data
      }
      set textContent(tt) {
        this.data = tt
      }
      toString() {
        return `RRComment text=${JSON.stringify(this.data)}`
      }
    }
    class dN extends BN {
      constructor(tt) {
        super(), Lk(this, "nodeName", "#cdata-section"), Lk(this, "nodeType", 4), Lk(this, "RRNodeType", vS.CDATA), Lk(this, "data"), this.data = tt
      }
      get textContent() {
        return this.data
      }
      set textContent(tt) {
        this.data = tt
      }
      toString() {
        return `RRCDATASection data=${JSON.stringify(this.data)}`
      }
    }
    class xN {
      constructor(tt, rt) {
        var Bt = this;
        if (Lk(this, "onChange"), Lk(this, "classes", []), Lk(this, "add", (function() {
            for (var tt = arguments.length, rt = new Array(tt), kt = 0; kt < tt; kt++) rt[kt] = arguments[kt];
            for (const St of rt) {
              const tt = String(St);
              Bt.classes.indexOf(tt) >= 0 || Bt.classes.push(tt)
            }
            Bt.onChange && Bt.onChange(Bt.classes.join(" "))
          })), Lk(this, "remove", (function() {
            for (var tt = arguments.length, rt = new Array(tt), kt = 0; kt < tt; kt++) rt[kt] = arguments[kt];
            Bt.classes = Bt.classes.filter((tt => -1 === rt.indexOf(tt))), Bt.onChange && Bt.onChange(Bt.classes.join(" "))
          })), tt) {
          const rt = tt.trim().split(/\s+/);
          this.classes.push(...rt)
        }
        this.onChange = rt
      }
    }

    function nN(tt, rt) {
      return rt.parentNode && rt.parentNode.removeChild(rt), tt.lastChild ? (tt.lastChild.nextSibling = rt, rt.previousSibling = tt.lastChild) : (tt.firstChild = rt, rt.previousSibling = null), tt.lastChild = rt, rt.nextSibling = null, rt.parentNode = tt, rt.parentElement = tt, rt.ownerDocument = tt.ownerDocument, rt
    }

    function UN(tt, rt, Bt) {
      if (!Bt) return nN(tt, rt);
      if (Bt.parentNode !== tt) throw new Error("Failed to execute 'insertBefore' on 'RRNode': The RRNode before which the new node is to be inserted is not a child of this RRNode.");
      return rt === Bt || (rt.parentNode && rt.parentNode.removeChild(rt), rt.previousSibling = Bt.previousSibling, Bt.previousSibling = rt, rt.nextSibling = Bt, rt.previousSibling ? rt.previousSibling.nextSibling = rt : tt.firstChild = rt, rt.parentElement = tt, rt.parentNode = tt, rt.ownerDocument = tt.ownerDocument), rt
    }

    function MN(tt, rt) {
      if (rt.parentNode !== tt) throw new Error("Failed to execute 'removeChild' on 'RRNode': The RRNode to be removed is not a child of this RRNode.");
      return rt.previousSibling ? rt.previousSibling.nextSibling = rt.nextSibling : tt.firstChild = rt.nextSibling, rt.nextSibling ? rt.nextSibling.previousSibling = rt.previousSibling : tt.lastChild = rt.previousSibling, rt.previousSibling = null, rt.nextSibling = null, rt.parentElement = null, rt.parentNode = null, rt
    }
    var iN = (tt => (tt[tt.PLACEHOLDER = 0] = "PLACEHOLDER", tt[tt.ELEMENT_NODE = 1] = "ELEMENT_NODE", tt[tt.ATTRIBUTE_NODE = 2] = "ATTRIBUTE_NODE", tt[tt.TEXT_NODE = 3] = "TEXT_NODE", tt[tt.CDATA_SECTION_NODE = 4] = "CDATA_SECTION_NODE", tt[tt.ENTITY_REFERENCE_NODE = 5] = "ENTITY_REFERENCE_NODE", tt[tt.ENTITY_NODE = 6] = "ENTITY_NODE", tt[tt.PROCESSING_INSTRUCTION_NODE = 7] = "PROCESSING_INSTRUCTION_NODE", tt[tt.COMMENT_NODE = 8] = "COMMENT_NODE", tt[tt.DOCUMENT_NODE = 9] = "DOCUMENT_NODE", tt[tt.DOCUMENT_TYPE_NODE = 10] = "DOCUMENT_TYPE_NODE", tt[tt.DOCUMENT_FRAGMENT_NODE = 11] = "DOCUMENT_FRAGMENT_NODE", tt))(iN || {});
    const WN = {
        svg: "http://www.w3.org/2000/svg",
        "xlink:href": "http://www.w3.org/1999/xlink",
        xmlns: "http://www.w3.org/2000/xmlns/"
      },
      fN = {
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
    let KN = null;

    function ZN(tt, rt, Bt) {
      let kt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : rt.mirror || rt.ownerDocument.mirror;
      tt = function(tt, rt, Bt, kt) {
          var St;
          Bt.afterAppend && !KN && (KN = new WeakSet, setTimeout((() => {
            KN = null
          }), 0));
          if (!wN(tt, rt)) {
            const Nt = QN(rt, Bt.mirror, kt);
            null == (St = tt.parentNode) || St.replaceChild(Nt, tt), tt = Nt
          }
          switch (rt.RRNodeType) {
            case vS.Document:
              if (!hN(tt, rt, Bt.mirror, kt)) {
                const St = kt.getMeta(rt);
                St && (Bt.mirror.removeNodeFromMap(tt), tt.close(), tt.open(), Bt.mirror.add(tt, St), null == KN || KN.add(tt))
              }
              break;
            case vS.Element: {
              const St = tt,
                Nt = rt;
              switch (Nt.tagName) {
                case "IFRAME": {
                  const St = tt.contentDocument;
                  if (!St) break;
                  ZN(St, rt.contentDocument, Bt, kt);
                  break
                }
              }
              Nt.shadowRoot && (St.shadowRoot || St.attachShadow({
                  mode: "open"
                }), XN(St.shadowRoot, Nt.shadowRoot, Bt, kt)),
                function(tt, rt, Bt) {
                  const kt = tt.attributes,
                    St = rt.attributes;
                  for (const gt in St) {
                    const kt = St[gt],
                      Lt = Bt.getMeta(rt);
                    if ((null == Lt ? void 0 : Lt.isSVG) && WN[gt]) tt.setAttributeNS(WN[gt], gt, kt);
                    else if ("CANVAS" === rt.tagName && "rr_dataURL" === gt) {
                      const rt = document.createElement("img");
                      rt.src = kt, rt.onload = () => {
                        const Bt = tt.getContext("2d");
                        Bt && Bt.drawImage(rt, 0, 0, rt.width, rt.height)
                      }
                    } else {
                      if ("IFRAME" === rt.tagName && "srcdoc" === gt) continue;
                      try {
                        tt.setAttribute(gt, kt)
                      } catch (Nt) {
                        console.warn(Nt)
                      }
                    }
                  }
                  for (const {
                      name: gt
                    }
                    of Array.from(kt)) gt in St || tt.removeAttribute(gt);
                  rt.scrollLeft && (tt.scrollLeft = rt.scrollLeft), rt.scrollTop && (tt.scrollTop = rt.scrollTop)
                }(St, Nt, kt);
              break
            }
          }
          return tt
        }(tt, rt, Bt, kt), XN(tt, rt, Bt, kt),
        function(tt, rt, Bt) {
          var kt;
          switch (rt.RRNodeType) {
            case vS.Document: {
              const tt = rt.scrollData;
              tt && Bt.applyScroll(tt, !0);
              break
            }
            case vS.Element: {
              const kt = tt,
                Nt = rt;
              switch (Nt.scrollData && Bt.applyScroll(Nt.scrollData, !0), Nt.inputData && Bt.applyInput(Nt.inputData), Nt.tagName) {
                case "AUDIO":
                case "VIDEO": {
                  const rt = tt,
                    Bt = Nt;
                  void 0 !== Bt.paused && (Bt.paused ? rt.pause() : rt.play()), void 0 !== Bt.muted && (rt.muted = Bt.muted), void 0 !== Bt.volume && (rt.volume = Bt.volume), void 0 !== Bt.currentTime && (rt.currentTime = Bt.currentTime), void 0 !== Bt.playbackRate && (rt.playbackRate = Bt.playbackRate), void 0 !== Bt.loop && (rt.loop = Bt.loop);
                  break
                }
                case "CANVAS": {
                  const St = rt;
                  if (null !== St.rr_dataURL) {
                    const tt = document.createElement("img");
                    tt.onload = () => {
                      const rt = kt.getContext("2d");
                      rt && rt.drawImage(tt, 0, 0, tt.width, tt.height)
                    }, tt.src = St.rr_dataURL
                  }
                  St.canvasMutations.forEach((rt => Bt.applyCanvas(rt.event, rt.mutation, tt)));
                  break
                }
                case "STYLE": {
                  const tt = kt.sheet;
                  tt && rt.rules.forEach((rt => Bt.applyStyleSheetMutation(rt, tt)));
                  break
                }
                case "DIALOG": {
                  const tt = kt,
                    rt = Nt,
                    Bt = tt.open,
                    gt = tt.matches("dialog:modal"),
                    Lt = rt.open,
                    Yt = rt.isModal,
                    Dt = gt !== Yt,
                    dt = Bt !== Lt;
                  if ((Dt || Bt && dt) && tt.close(), Lt && (dt || Dt)) try {
                    Yt ? tt.showModal() : tt.show()
                  } catch (St) {
                    console.warn(St)
                  }
                  break
                }
              }
              break
            }
            case vS.Text:
            case vS.Comment:
            case vS.CDATA:
              tt.textContent !== rt.data && (tt.textContent = rt.data)
          }(null == KN ? void 0 : KN.has(tt)) && (KN.delete(tt), null == (kt = Bt.afterAppend) || kt.call(Bt, tt, Bt.mirror.getId(tt)))
        }(tt, rt, Bt)
    }

    function XN(tt, rt, Bt, kt) {
      const St = Array.from(tt.childNodes),
        Nt = rt.childNodes;
      if (0 === St.length && 0 === Nt.length) return;
      let gt, Lt, Yt = 0,
        Dt = St.length - 1,
        dt = 0,
        xt = Nt.length - 1,
        nt = St[Yt],
        Ut = St[Dt],
        Mt = Nt[dt],
        it = Nt[xt];
      for (; Yt <= Dt && dt <= xt;)
        if (void 0 === nt) nt = St[++Yt];
        else if (void 0 === Ut) Ut = St[--Dt];
      else if (hN(nt, Mt, Bt.mirror, kt)) nt = St[++Yt], Mt = Nt[++dt];
      else if (hN(Ut, it, Bt.mirror, kt)) Ut = St[--Dt], it = Nt[--xt];
      else if (hN(nt, it, Bt.mirror, kt)) {
        try {
          tt.insertBefore(nt, Ut.nextSibling)
        } catch (Kt) {
          console.warn(Kt)
        }
        nt = St[++Yt], it = Nt[--xt]
      } else if (hN(Ut, Mt, Bt.mirror, kt)) {
        try {
          tt.insertBefore(Ut, nt)
        } catch (Kt) {
          console.warn(Kt)
        }
        Ut = St[--Dt], Mt = Nt[++dt]
      } else {
        if (!gt) {
          gt = {};
          for (let tt = Yt; tt <= Dt; tt++) {
            const rt = St[tt];
            rt && Bt.mirror.hasNode(rt) && (gt[Bt.mirror.getId(rt)] = tt)
          }
        }
        Lt = gt[kt.getId(Mt)];
        const rt = St[Lt];
        if (void 0 !== Lt && rt && hN(rt, Mt, Bt.mirror, kt)) {
          try {
            tt.insertBefore(rt, nt)
          } catch (Kt) {
            console.warn(Kt)
          }
          St[Lt] = void 0
        } else {
          const rt = QN(Mt, Bt.mirror, kt);
          "#document" === tt.nodeName && nt && (rt.nodeType === rt.DOCUMENT_TYPE_NODE && nt.nodeType === nt.DOCUMENT_TYPE_NODE || rt.nodeType === rt.ELEMENT_NODE && nt.nodeType === nt.ELEMENT_NODE) && (tt.removeChild(nt), Bt.mirror.removeNodeFromMap(nt), nt = St[++Yt]);
          try {
            tt.insertBefore(rt, nt || null)
          } catch (Kt) {
            console.warn(Kt)
          }
        }
        Mt = Nt[++dt]
      }
      if (Yt > Dt) {
        const rt = Nt[xt + 1];
        let St = null;
        for (rt && (St = Bt.mirror.getNode(kt.getId(rt))); dt <= xt; ++dt) {
          const rt = QN(Nt[dt], Bt.mirror, kt);
          try {
            tt.insertBefore(rt, St)
          } catch (Kt) {
            console.warn(Kt)
          }
        }
      } else if (dt > xt)
        for (; Yt <= Dt; Yt++) {
          const rt = St[Yt];
          if (rt && rt.parentNode === tt) try {
            tt.removeChild(rt), Bt.mirror.removeNodeFromMap(rt)
          } catch (Kt) {
            console.warn(Kt)
          }
        }
      let Wt = tt.firstChild,
        ft = rt.firstChild;
      for (; null !== Wt && null !== ft;) ZN(Wt, ft, Bt, kt), Wt = Wt.nextSibling, ft = ft.nextSibling
    }

    function QN(tt, rt, Bt) {
      const kt = Bt.getId(tt),
        St = Bt.getMeta(tt);
      let Nt = null;
      if (kt > -1 && (Nt = rt.getNode(kt)), null !== Nt && wN(Nt, tt)) return Nt;
      switch (tt.RRNodeType) {
        case vS.Document:
          Nt = new Document;
          break;
        case vS.DocumentType:
          Nt = document.implementation.createDocumentType(tt.name, tt.publicId, tt.systemId);
          break;
        case vS.Element: {
          let rt = tt.tagName.toLowerCase();
          rt = fN[rt] || rt, Nt = St && "isSVG" in St && (null == St ? void 0 : St.isSVG) ? document.createElementNS(WN.svg, rt) : document.createElement(tt.tagName);
          break
        }
        case vS.Text:
          Nt = document.createTextNode(tt.data);
          break;
        case vS.Comment:
          Nt = document.createComment(tt.data);
          break;
        case vS.CDATA:
          Nt = document.createCDATASection(tt.data)
      }
      St && rt.add(Nt, {
        ...St
      });
      try {
        null == KN || KN.add(Nt)
      } catch (gt) {}
      return Nt
    }

    function wN(tt, rt) {
      return tt.nodeType === rt.nodeType && (tt.nodeType !== tt.ELEMENT_NODE || tt.tagName.toUpperCase() === rt.tagName)
    }

    function hN(tt, rt, Bt, kt) {
      const St = Bt.getId(tt),
        Nt = kt.getId(rt);
      return -1 !== St && St === Nt && wN(tt, rt)
    }
    class ON extends kN {
      constructor(tt) {
        super(), Lk(this, "UNSERIALIZED_STARTING_ID", -2), Lk(this, "_unserializedId", this.UNSERIALIZED_STARTING_ID), Lk(this, "mirror", new TN), Lk(this, "scrollData", null), tt && (this.mirror = tt)
      }
      get unserializedId() {
        return this._unserializedId--
      }
      createDocument(tt, rt, Bt) {
        return new ON
      }
      createDocumentType(tt, rt, Bt) {
        const kt = new jN(tt, rt, Bt);
        return kt.ownerDocument = this, kt
      }
      createElement(tt) {
        const rt = tt.toUpperCase();
        let Bt;
        switch (rt) {
          case "AUDIO":
          case "VIDEO":
            Bt = new cN(rt);
            break;
          case "IFRAME":
            Bt = new FN(rt, this.mirror);
            break;
          case "CANVAS":
            Bt = new mN(rt);
            break;
          case "STYLE":
            Bt = new yN(rt);
            break;
          case "DIALOG":
            Bt = new bN(rt);
            break;
          default:
            Bt = new PN(rt)
        }
        return Bt.ownerDocument = this, Bt
      }
      createComment(tt) {
        const rt = new aN(tt);
        return rt.ownerDocument = this, rt
      }
      createCDATASection(tt) {
        const rt = new sN(tt);
        return rt.ownerDocument = this, rt
      }
      createTextNode(tt) {
        const rt = new pN(tt);
        return rt.ownerDocument = this, rt
      }
      destroyTree() {
        this.firstChild = null, this.lastChild = null, this.mirror.reset()
      }
      open() {
        super.open(), this._unserializedId = this.UNSERIALIZED_STARTING_ID
      }
    }
    const jN = SN;
    class PN extends NN {
      constructor() {
        super(...arguments), Lk(this, "inputData", null), Lk(this, "scrollData", null)
      }
    }
    class cN extends gN {}
    class bN extends LN {}
    class mN extends PN {
      constructor() {
        super(...arguments), Lk(this, "rr_dataURL", null), Lk(this, "canvasMutations", [])
      }
      getContext() {
        return null
      }
    }
    class yN extends PN {
      constructor() {
        super(...arguments), Lk(this, "rules", [])
      }
    }
    class FN extends PN {
      constructor(tt, rt) {
        super(tt), Lk(this, "contentDocument", new ON), this.contentDocument.mirror = rt
      }
    }
    const pN = YN,
      aN = DN,
      sN = dN;

    function CN(tt, rt, Bt, kt) {
      let St;
      switch (tt.nodeType) {
        case iN.DOCUMENT_NODE:
          kt && "IFRAME" === kt.nodeName ? St = kt.contentDocument : (St = rt, St.compatMode = tt.compatMode);
          break;
        case iN.DOCUMENT_TYPE_NODE: {
          const Bt = tt;
          St = rt.createDocumentType(Bt.name, Bt.publicId, Bt.systemId);
          break
        }
        case iN.ELEMENT_NODE: {
          const Bt = tt,
            kt = (Nt = Bt) instanceof HTMLFormElement ? "FORM" : Nt.tagName.toUpperCase();
          St = rt.createElement(kt);
          const gt = St;
          for (const {
              name: tt,
              value: rt
            }
            of Array.from(Bt.attributes)) gt.attributes[tt] = rt;
          Bt.scrollLeft && (gt.scrollLeft = Bt.scrollLeft), Bt.scrollTop && (gt.scrollTop = Bt.scrollTop);
          break
        }
        case iN.TEXT_NODE:
          St = rt.createTextNode(tt.textContent || "");
          break;
        case iN.CDATA_SECTION_NODE:
          St = rt.createCDATASection(tt.data);
          break;
        case iN.COMMENT_NODE:
          St = rt.createComment(tt.textContent || "");
          break;
        case iN.DOCUMENT_FRAGMENT_NODE:
          St = kt.attachShadow({
            mode: "open"
          });
          break;
        default:
          return null
      }
      var Nt;
      let gt = Bt.getMeta(tt);
      return rt instanceof ON && (gt || (gt = uN(St, rt.unserializedId), Bt.add(tt, gt)), rt.mirror.add(St, {
        ...gt
      })), St
    }

    function VN(tt) {
      let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new dk,
        Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new ON;
      return function tt(kt, St) {
        const Nt = CN(kt, Bt, rt, St);
        if (null !== Nt)
          if ("IFRAME" !== (null == St ? void 0 : St.nodeName) && kt.nodeType !== iN.DOCUMENT_FRAGMENT_NODE && (null == St || St.appendChild(Nt), Nt.parentNode = St, Nt.parentElement = St), "IFRAME" === kt.nodeName) {
            const rt = kt.contentDocument;
            rt && tt(rt, Nt)
          } else kt.nodeType !== iN.DOCUMENT_NODE && kt.nodeType !== iN.ELEMENT_NODE && kt.nodeType !== iN.DOCUMENT_FRAGMENT_NODE || (kt.nodeType === iN.ELEMENT_NODE && kt.shadowRoot && tt(kt.shadowRoot, Nt), kt.childNodes.forEach((rt => tt(rt, Nt))))
      }(tt, null), Bt
    }
    class TN {
      constructor() {
        Lk(this, "idNodeMap", new Map), Lk(this, "nodeMetaMap", new WeakMap)
      }
      getId(tt) {
        var rt;
        if (!tt) return -1;
        return (null == (rt = this.getMeta(tt)) ? void 0 : rt.id) ?? -1
      }
      getNode(tt) {
        return this.idNodeMap.get(tt) || null
      }
      getIds() {
        return Array.from(this.idNodeMap.keys())
      }
      getMeta(tt) {
        return this.nodeMetaMap.get(tt) || null
      }
      removeNodeFromMap(tt) {
        const rt = this.getId(tt);
        this.idNodeMap.delete(rt), tt.childNodes && tt.childNodes.forEach((tt => this.removeNodeFromMap(tt)))
      }
      has(tt) {
        return this.idNodeMap.has(tt)
      }
      hasNode(tt) {
        return this.nodeMetaMap.has(tt)
      }
      add(tt, rt) {
        const Bt = rt.id;
        this.idNodeMap.set(Bt, tt), this.nodeMetaMap.set(tt, rt)
      }
      replace(tt, rt) {
        const Bt = this.getNode(tt);
        if (Bt) {
          const tt = this.nodeMetaMap.get(Bt);
          tt && this.nodeMetaMap.set(rt, tt)
        }
        this.idNodeMap.set(tt, rt)
      }
      reset() {
        this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
      }
    }

    function uN(tt, rt) {
      switch (tt.RRNodeType) {
        case vS.Document:
          return {
            id: rt, type: tt.RRNodeType, childNodes: []
          };
        case vS.DocumentType: {
          const Bt = tt;
          return {
            id: rt,
            type: tt.RRNodeType,
            name: Bt.name,
            publicId: Bt.publicId,
            systemId: Bt.systemId
          }
        }
        case vS.Element:
          return {
            id: rt, type: tt.RRNodeType, tagName: tt.tagName.toLowerCase(), attributes: {}, childNodes: []
          };
        case vS.Text:
        case vS.Comment:
          return {
            id: rt, type: tt.RRNodeType, textContent: tt.textContent || ""
          };
        case vS.CDATA:
          return {
            id: rt, type: tt.RRNodeType, textContent: ""
          }
      }
    }
    const JN = {
        Node: ["childNodes", "parentNode", "parentElement", "textContent", "ownerDocument", "firstChild", "lastChild", "nextSibling", "previousSibling"],
        ShadowRoot: ["host", "styleSheets"],
        Element: ["shadowRoot", "querySelector", "querySelectorAll"],
        MutationObserver: []
      },
      AN = {
        Node: ["contains", "getRootNode"],
        ShadowRoot: ["getSelection"],
        Element: [],
        MutationObserver: ["constructor"]
      },
      qN = {},
      zN = {};

    function lN(tt) {
      if (qN[tt]) return qN[tt];
      const rt = globalThis[tt],
        Bt = rt.prototype,
        kt = tt in JN ? JN[tt] : void 0,
        St = Boolean(kt && kt.every((tt => {
          var rt, kt;
          return Boolean(null == (kt = null == (rt = Object.getOwnPropertyDescriptor(Bt, tt)) ? void 0 : rt.get) ? void 0 : kt.toString().includes("[native code]"))
        }))),
        Nt = tt in AN ? AN[tt] : void 0,
        gt = Boolean(Nt && Nt.every((tt => {
          var rt;
          return "function" === typeof Bt[tt] && (null == (rt = Bt[tt]) ? void 0 : rt.toString().includes("[native code]"))
        })));
      if (St && gt && !globalThis.Zone) return qN[tt] = rt.prototype, rt.prototype;
      try {
        const kt = document.createElement("iframe");
        kt.style.display = "none", document.body.appendChild(kt);
        const St = kt.contentWindow;
        if (!St) return rt.prototype;
        const Nt = St[tt].prototype;
        if (!Nt) return kt.remove(), Bt;
        const gt = navigator.userAgent;
        return gt.includes("Safari") && !gt.includes("Chrome") ? (kt.classList.add("rr-block"), kt.setAttribute("__rrwebUntaintedMutationObserver", ""), zN[tt] = () => kt.remove()) : kt.remove(), qN[tt] = Nt
      } catch {
        return Bt
      }
    }
    const oN = {};

    function eN(tt, rt, Bt) {
      var kt, St;
      const Nt = null == (kt = oN[tt]) ? void 0 : kt[Bt];
      if (Nt) return Nt.call(rt);
      const gt = lN(tt),
        Lt = null == (St = Object.getOwnPropertyDescriptor(gt, Bt)) ? void 0 : St.get;
      return Lt ? ((oN[tt] || (oN[tt] = {}))[Bt] = Lt, Lt.call(rt)) : rt[Bt]
    }
    const HN = {};

    function vN(tt, rt, Bt) {
      const kt = `${tt}.${String(Bt)}`;
      if (HN[kt]) return HN[kt].bind(rt);
      const St = lN(tt)[Bt];
      return "function" !== typeof St ? rt[Bt] : (HN[kt] = St, St.bind(rt))
    }

    function IN() {
      return [lN("MutationObserver").constructor, zN.MutationObserver ?? (() => {})]
    }
    let GN = Date.now;

    function RN(tt, rt, Bt) {
      try {
        if (!(rt in tt)) return () => {};
        const kt = tt[rt],
          St = Bt(kt);
        return "function" === typeof St && (St.prototype = St.prototype || {}, Object.defineProperties(St, {
          __rrweb_original__: {
            enumerable: !1,
            value: kt
          }
        })), tt[rt] = St, () => {
          tt[rt] = kt
        }
      } catch {
        return () => {}
      }
    }
    /[1-9][0-9]{12}/.test(Date.now().toString()) || (GN = () => (new Date).getTime());
    const EN = {
      ownerDocument: function(tt) {
        return eN("Node", tt, "ownerDocument")
      },
      childNodes: function(tt) {
        return eN("Node", tt, "childNodes")
      },
      parentNode: function(tt) {
        return eN("Node", tt, "parentNode")
      },
      parentElement: function(tt) {
        return eN("Node", tt, "parentElement")
      },
      textContent: function(tt) {
        return eN("Node", tt, "textContent")
      },
      firstChild: function(tt) {
        return eN("Node", tt, "firstChild")
      },
      lastChild: function(tt) {
        return eN("Node", tt, "lastChild")
      },
      nextSibling: function(tt) {
        return eN("Node", tt, "nextSibling")
      },
      previousSibling: function(tt) {
        return eN("Node", tt, "previousSibling")
      },
      contains: function(tt, rt) {
        return vN("Node", tt, "contains")(rt)
      },
      getRootNode: function(tt) {
        return vN("Node", tt, "getRootNode")()
      },
      host: function(tt) {
        return tt && "host" in tt ? eN("ShadowRoot", tt, "host") : null
      },
      styleSheets: function(tt) {
        return tt.styleSheets
      },
      shadowRoot: function(tt) {
        return tt && "shadowRoot" in tt ? eN("Element", tt, "shadowRoot") : null
      },
      querySelector: function(tt, rt) {
        return eN("Element", tt, "querySelector")(rt)
      },
      querySelectorAll: function(tt, rt) {
        return eN("Element", tt, "querySelectorAll")(rt)
      },
      nowTimestamp: GN,
      mutationObserverCtor: IN,
      patch: RN
    };

    function tg(tt, rt) {
      let Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : document;
      const kt = {
        capture: !0,
        passive: !0
      };
      return Bt.addEventListener(tt, rt, kt), () => Bt.removeEventListener(tt, rt, kt)
    }
    const rg = "Please stop import mirror directly. Instead of that,\r\nnow you can use replayer.getMirror() to access the mirror instance of a replayer,\r\nor you can use record.mirror to access the mirror instance during recording.";
    let Bg = {
      map: {},
      getId: () => (console.error(rg), -1),
      getNode: () => (console.error(rg), null),
      removeNodeFromMap() {
        console.error(rg)
      },
      has: () => (console.error(rg), !1),
      reset() {
        console.error(rg)
      }
    };

    function kg(tt, rt) {
      let Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        kt = null,
        St = 0;
      return function() {
        for (var Nt = arguments.length, gt = new Array(Nt), Lt = 0; Lt < Nt; Lt++) gt[Lt] = arguments[Lt];
        const Yt = Date.now();
        St || !1 !== Bt.leading || (St = Yt);
        const Dt = rt - (Yt - St),
          dt = this;
        Dt <= 0 || Dt > rt ? (kt && (clearTimeout(kt), kt = null), St = Yt, tt.apply(dt, gt)) : kt || !1 === Bt.trailing || (kt = setTimeout((() => {
          St = !1 === Bt.leading ? 0 : Date.now(), kt = null, tt.apply(dt, gt)
        }), Dt))
      }
    }

    function Sg(tt, rt, Bt, kt) {
      let St = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : window;
      const Nt = St.Object.getOwnPropertyDescriptor(tt, rt);
      return St.Object.defineProperty(tt, rt, kt ? Bt : {
        set(tt) {
          setTimeout((() => {
            Bt.set.call(this, tt)
          }), 0), Nt && Nt.set && Nt.set.call(this, tt)
        }
      }), () => Sg(tt, rt, Nt || {}, !0)
    }

    function Ng(tt) {
      var rt, Bt, kt, St;
      const Nt = tt.document;
      return {
        left: Nt.scrollingElement ? Nt.scrollingElement.scrollLeft : void 0 !== tt.pageXOffset ? tt.pageXOffset : Nt.documentElement.scrollLeft || (null == Nt ? void 0 : Nt.body) && (null == (rt = EN.parentElement(Nt.body)) ? void 0 : rt.scrollLeft) || (null == (Bt = null == Nt ? void 0 : Nt.body) ? void 0 : Bt.scrollLeft) || 0,
        top: Nt.scrollingElement ? Nt.scrollingElement.scrollTop : void 0 !== tt.pageYOffset ? tt.pageYOffset : (null == Nt ? void 0 : Nt.documentElement.scrollTop) || (null == Nt ? void 0 : Nt.body) && (null == (kt = EN.parentElement(Nt.body)) ? void 0 : kt.scrollTop) || (null == (St = null == Nt ? void 0 : Nt.body) ? void 0 : St.scrollTop) || 0
      }
    }

    function gg() {
      return window.innerHeight || document.documentElement && document.documentElement.clientHeight || document.body && document.body.clientHeight
    }

    function Lg() {
      return window.innerWidth || document.documentElement && document.documentElement.clientWidth || document.body && document.body.clientWidth
    }

    function Yg(tt) {
      if (!tt) return null;
      return tt.nodeType === tt.ELEMENT_NODE ? tt : EN.parentElement(tt)
    }

    function Dg(tt, rt, Bt, kt) {
      if (!tt) return !1;
      const St = Yg(tt);
      if (!St) return !1;
      try {
        if ("string" === typeof rt) {
          if (St.classList.contains(rt)) return !0;
          if (kt && null !== St.closest("." + rt)) return !0
        } else if (Sr(St, rt, kt)) return !0
      } catch (Nt) {}
      if (Bt) {
        if (St.matches(Bt)) return !0;
        if (kt && null !== St.closest(Bt)) return !0
      }
      return !1
    }

    function dg(tt, rt) {
      return -1 !== rt.getId(tt)
    }

    function xg(tt, rt, Bt) {
      return !("TITLE" !== tt.tagName || !Bt.headTitleMutations) || -2 === rt.getId(tt)
    }

    function ng(tt, rt) {
      if (Qt(tt)) return !1;
      const Bt = rt.getId(tt);
      if (!rt.has(Bt)) return !0;
      const kt = EN.parentNode(tt);
      return (!kt || kt.nodeType !== tt.DOCUMENT_NODE) && (!kt || ng(kt, rt))
    }

    function Ug(tt) {
      return Boolean(tt.changedTouches)
    }

    function Mg() {
      let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
      "NodeList" in tt && !tt.NodeList.prototype.forEach && (tt.NodeList.prototype.forEach = Array.prototype.forEach), "DOMTokenList" in tt && !tt.DOMTokenList.prototype.forEach && (tt.DOMTokenList.prototype.forEach = Array.prototype.forEach)
    }

    function ig(tt) {
      const rt = {},
        Bt = (tt, Bt) => {
          const kt = {
            value: tt,
            parent: Bt,
            children: []
          };
          return rt[tt.node.id] = kt, kt
        },
        kt = [];
      for (const St of tt) {
        const {
          nextId: tt,
          parentId: Nt
        } = St;
        if (tt && tt in rt) {
          const Nt = rt[tt];
          if (Nt.parent) {
            const tt = Nt.parent.children.indexOf(Nt);
            Nt.parent.children.splice(tt, 0, Bt(St, Nt.parent))
          } else {
            const tt = kt.indexOf(Nt);
            kt.splice(tt, 0, Bt(St, null))
          }
        } else if (Nt in rt) {
          const tt = rt[Nt];
          tt.children.push(Bt(St, tt))
        } else kt.push(Bt(St, null))
      }
      return kt
    }

    function Wg(tt, rt) {
      rt(tt.value);
      for (let Bt = tt.children.length - 1; Bt >= 0; Bt--) Wg(tt.children[Bt], rt)
    }

    function fg(tt, rt) {
      return Boolean("IFRAME" === tt.nodeName && rt.getMeta(tt))
    }

    function Kg(tt, rt) {
      return Boolean("LINK" === tt.nodeName && tt.nodeType === tt.ELEMENT_NODE && tt.getAttribute && "stylesheet" === tt.getAttribute("rel") && rt.getMeta(tt))
    }

    function Zg(tt, rt) {
      var Bt, kt;
      const St = null == (kt = null == (Bt = tt.ownerDocument) ? void 0 : Bt.defaultView) ? void 0 : kt.frameElement;
      if (!St || St === rt) return {
        x: 0,
        y: 0,
        relativeScale: 1,
        absoluteScale: 1
      };
      const Nt = St.getBoundingClientRect(),
        gt = Zg(St, rt),
        Lt = Nt.height / St.clientHeight;
      return {
        x: Nt.x * gt.relativeScale + gt.x,
        y: Nt.y * gt.relativeScale + gt.y,
        relativeScale: Lt,
        absoluteScale: gt.absoluteScale * Lt
      }
    }

    function Xg(tt) {
      return !!tt && (tt instanceof BN && "shadowRoot" in tt ? Boolean(tt.shadowRoot) : Boolean(EN.shadowRoot(tt)))
    }

    function Qg(tt, rt) {
      const Bt = null == tt ? void 0 : tt[rt[0]];
      return Bt ? 1 === rt.length ? Bt : Qg(Bt.cssRules, rt.slice(1)) : null
    }

    function wg(tt) {
      const rt = [...tt],
        Bt = rt.pop();
      return {
        positions: rt,
        index: Bt
      }
    }

    function hg(tt) {
      const rt = new Set,
        Bt = [];
      for (let kt = tt.length; kt--;) {
        const St = tt[kt];
        rt.has(St.id) || (Bt.push(St), rt.add(St.id))
      }
      return Bt
    }
    "undefined" !== typeof window && window.Proxy && window.Reflect && (Bg = new Proxy(Bg, {
      get: (tt, rt, Bt) => ("map" === rt && console.error(rg), Reflect.get(tt, rt, Bt))
    }));
    class Og {
      constructor() {
        Nt(this, "id", 1), Nt(this, "styleIDMap", new WeakMap), Nt(this, "idStyleMap", new Map)
      }
      getId(tt) {
        return this.styleIDMap.get(tt) ?? -1
      }
      has(tt) {
        return this.styleIDMap.has(tt)
      }
      add(tt, rt) {
        if (this.has(tt)) return this.getId(tt);
        let Bt;
        return Bt = void 0 === rt ? this.id++ : rt, this.styleIDMap.set(tt, Bt), this.idStyleMap.set(Bt, tt), Bt
      }
      getStyle(tt) {
        return this.idStyleMap.get(tt) || null
      }
      reset() {
        this.styleIDMap = new WeakMap, this.idStyleMap = new Map, this.id = 1
      }
      generateId() {
        return this.id++
      }
    }

    function jg(tt) {
      var rt;
      let Bt = null;
      return "getRootNode" in tt && (null == (rt = EN.getRootNode(tt)) ? void 0 : rt.nodeType) === Node.DOCUMENT_FRAGMENT_NODE && EN.host(EN.getRootNode(tt)) && (Bt = EN.host(EN.getRootNode(tt))), Bt
    }

    function Pg(tt) {
      let rt, Bt = tt;
      for (; rt = jg(Bt);) Bt = rt;
      return Bt
    }

    function cg(tt) {
      const rt = EN.ownerDocument(tt);
      if (!rt) return !1;
      const Bt = Pg(tt);
      return EN.contains(rt, Bt)
    }

    function bg(tt) {
      const rt = EN.ownerDocument(tt);
      return !!rt && (EN.contains(rt, tt) || cg(tt))
    }
    Symbol.toStringTag;
    var mg = (tt => (tt[tt.DomContentLoaded = 0] = "DomContentLoaded", tt[tt.Load = 1] = "Load", tt[tt.FullSnapshot = 2] = "FullSnapshot", tt[tt.IncrementalSnapshot = 3] = "IncrementalSnapshot", tt[tt.Meta = 4] = "Meta", tt[tt.Custom = 5] = "Custom", tt[tt.Plugin = 6] = "Plugin", tt[tt.Asset = 7] = "Asset", tt))(mg || {}),
      yg = (tt => (tt[tt.Mutation = 0] = "Mutation", tt[tt.MouseMove = 1] = "MouseMove", tt[tt.MouseInteraction = 2] = "MouseInteraction", tt[tt.Scroll = 3] = "Scroll", tt[tt.ViewportResize = 4] = "ViewportResize", tt[tt.Input = 5] = "Input", tt[tt.TouchMove = 6] = "TouchMove", tt[tt.MediaInteraction = 7] = "MediaInteraction", tt[tt.StyleSheetRule = 8] = "StyleSheetRule", tt[tt.CanvasMutation = 9] = "CanvasMutation", tt[tt.Font = 10] = "Font", tt[tt.Log = 11] = "Log", tt[tt.Drag = 12] = "Drag", tt[tt.StyleDeclaration = 13] = "StyleDeclaration", tt[tt.Selection = 14] = "Selection", tt[tt.AdoptedStyleSheet = 15] = "AdoptedStyleSheet", tt[tt.CustomElement = 16] = "CustomElement", tt))(yg || {}),
      Fg = (tt => (tt[tt.MouseUp = 0] = "MouseUp", tt[tt.MouseDown = 1] = "MouseDown", tt[tt.Click = 2] = "Click", tt[tt.ContextMenu = 3] = "ContextMenu", tt[tt.DblClick = 4] = "DblClick", tt[tt.Focus = 5] = "Focus", tt[tt.Blur = 6] = "Blur", tt[tt.TouchStart = 7] = "TouchStart", tt[tt.TouchMove_Departed = 8] = "TouchMove_Departed", tt[tt.TouchEnd = 9] = "TouchEnd", tt[tt.TouchCancel = 10] = "TouchCancel", tt))(Fg || {}),
      pg = (tt => (tt[tt.Mouse = 0] = "Mouse", tt[tt.Pen = 1] = "Pen", tt[tt.Touch = 2] = "Touch", tt))(pg || {}),
      ag = (tt => (tt[tt["2D"] = 0] = "2D", tt[tt.WebGL = 1] = "WebGL", tt[tt.WebGL2 = 2] = "WebGL2", tt))(ag || {}),
      sg = (tt => (tt[tt.Play = 0] = "Play", tt[tt.Pause = 1] = "Pause", tt[tt.Seeked = 2] = "Seeked", tt[tt.VolumeChange = 3] = "VolumeChange", tt[tt.RateChange = 4] = "RateChange", tt))(sg || {}),
      Cg = (tt => (tt.Start = "start", tt.Pause = "pause", tt.Resume = "resume", tt.Resize = "resize", tt.Finish = "finish", tt.FullsnapshotRebuilded = "fullsnapshot-rebuilded", tt.LoadStylesheetStart = "load-stylesheet-start", tt.LoadStylesheetEnd = "load-stylesheet-end", tt.SkipStart = "skip-start", tt.SkipEnd = "skip-end", tt.MouseInteraction = "mouse-interaction", tt.EventCast = "event-cast", tt.CustomEvent = "custom-event", tt.Flush = "flush", tt.StateChange = "state-change", tt.PlayBack = "play-back", tt.Destroy = "destroy", tt))(Cg || {}),
      Vg = (tt => (tt[tt.Document = 0] = "Document", tt[tt.DocumentType = 1] = "DocumentType", tt[tt.Element = 2] = "Element", tt[tt.Text = 3] = "Text", tt[tt.CDATA = 4] = "CDATA", tt[tt.Comment = 5] = "Comment", tt))(Vg || {});
    const Tg = (tt, rt) => `${tt}@${rt}`;
    class ug {
      constructor() {
        Nt(this, "frozen", !1), Nt(this, "locked", !1), Nt(this, "texts", []), Nt(this, "attributes", []), Nt(this, "attributeMap", new WeakMap), Nt(this, "removes", []), Nt(this, "mapRemoves", []), Nt(this, "movedMap", {}), Nt(this, "addedSet", new Set), Nt(this, "movedSet", new Set), Nt(this, "droppedSet", new Set), Nt(this, "removesSubTreeCache", new Set), Nt(this, "mutationCb"), Nt(this, "blockClass"), Nt(this, "blockSelector"), Nt(this, "maskTextClass"), Nt(this, "maskTextSelector"), Nt(this, "inlineStylesheet"), Nt(this, "maskInputOptions"), Nt(this, "maskTextFn"), Nt(this, "maskInputFn"), Nt(this, "keepIframeSrcFn"), Nt(this, "recordCanvas"), Nt(this, "inlineImages"), Nt(this, "slimDOMOptions"), Nt(this, "dataURLOptions"), Nt(this, "doc"), Nt(this, "mirror"), Nt(this, "iframeManager"), Nt(this, "stylesheetManager"), Nt(this, "shadowDomManager"), Nt(this, "canvasManager"), Nt(this, "processedNodeManager"), Nt(this, "unattachedDoc"), Nt(this, "processMutations", (tt => {
          tt.forEach(this.processMutation), this.emit()
        })), Nt(this, "emit", (() => {
          if (this.frozen || this.locked) return;
          const tt = [],
            rt = new Set;
          for (; this.mapRemoves.length;) this.mirror.removeNodeFromMap(this.mapRemoves.shift());
          for (const xt of this.movedSet) {
            const tt = EN.parentNode(xt);
            this.removesSubTreeCache.has(tt) && !this.movedSet.has(tt) || this.addedSet.add(xt)
          }
          let Bt = null,
            kt = null,
            St = -1,
            Nt = null,
            gt = !1;
          const Lt = new Set,
            Yt = this.addedSet.values();
          let Dt = Yt.next();
          for (; this.addedSet.size;) {
            if (null !== Bt && this.addedSet.has(EN.previousSibling(Bt))) Nt = Bt, Bt = EN.previousSibling(Bt);
            else {
              for (this.addedSet.has(Dt.value) || (Dt = Yt.next()), Bt = Dt.value; kt = EN.parentNode(Bt), this.addedSet.has(kt);) Bt = kt;
              if (Lt.has(kt)) kt = null;
              else if (kt) {
                if (bg(kt) ? (gt = Ag(this.droppedSet, kt) || this.removesSubTreeCache.has(kt), gt && Ag(this.movedSet, Bt) && (gt = !1)) : gt = !0, this.addedSet.has(EN.lastChild(kt))) Bt = EN.lastChild(kt), Nt = null;
                else
                  for (; Nt = EN.nextSibling(Bt), this.addedSet.has(Nt);) Bt = Nt;
                if (St = Qt(kt) ? this.mirror.getId(jg(Bt)) : this.mirror.getId(kt), -1 === St && kt.nodeType === Node.DOCUMENT_FRAGMENT_NODE) {
                  const tt = EN.host(kt);
                  St = this.mirror.getId(tt)
                }
              }
            }
            if (this.addedSet.delete(Bt), !kt || -1 === St) {
              Lt.add(Bt);
              continue
            }
            if (gt) {
              this.droppedSet.add(Bt);
              continue
            }
            let dt = !1;
            if (Bt.nodeType === Node.TEXT_NODE) {
              const tt = kt.tagName;
              if ("TEXTAREA" === tt) continue;
              "STYLE" === tt && rt.has(St) && (dt = !0)
            }
            let xt = Nt ? this.mirror.getId(Nt) : null;
            for (; - 2 === xt;) Nt = Nt && EN.nextSibling(Nt), xt = Nt && this.mirror.getId(Nt);
            if (-1 === xt) {
              console.warn("Couldn't record new node. Couldn't find mirror id for nextSibling:", Nt), Bt = null;
              continue
            }
            const nt = Dr(Bt, {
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
              onSerialize: tt => {
                fg(tt, this.mirror) && this.iframeManager.addIframe(tt), Kg(tt, this.mirror) && this.stylesheetManager.trackLinkElement(tt), Xg(Bt) && this.shadowDomManager.addShadowRoot(EN.shadowRoot(Bt), this.doc)
              },
              onIframeLoad: (tt, rt) => {
                this.iframeManager.attachIframe(tt, rt), this.shadowDomManager.observeAttachShadow(tt)
              },
              onStylesheetLoad: (tt, rt) => {
                this.stylesheetManager.attachLinkElement(tt, rt)
              },
              cssCaptured: dt
            });
            nt && (tt.push({
              parentId: St,
              nextId: xt,
              node: nt
            }), rt.add(nt.id))
          }
          const dt = {
            texts: this.texts.map((tt => {
              const rt = tt.node,
                Bt = EN.parentNode(rt);
              return Bt && "TEXTAREA" === Bt.tagName && this.genTextAreaValueMutation(Bt), {
                id: this.mirror.getId(rt),
                value: tt.value
              }
            })).filter((tt => !rt.has(tt.id))).filter((tt => this.mirror.has(tt.id))),
            attributes: this.attributes.map((tt => {
              const {
                attributes: rt
              } = tt;
              if ("string" === typeof rt.style) {
                const Bt = JSON.stringify(tt.styleDiff),
                  kt = JSON.stringify(tt._unchangedStyles);
                Bt.length < rt.style.length && (Bt + kt).split("var(").length === rt.style.split("var(").length && (rt.style = tt.styleDiff)
              }
              return {
                id: this.mirror.getId(tt.node),
                attributes: rt
              }
            })).filter((tt => !rt.has(tt.id))).filter((tt => this.mirror.has(tt.id))),
            removes: this.removes,
            adds: tt
          };
          (dt.texts.length || dt.attributes.length || dt.removes.length || dt.adds.length) && (this.texts = [], this.attributes = [], this.attributeMap = new WeakMap, this.removes = [], this.addedSet = new Set, this.movedSet = new Set, this.droppedSet = new Set, this.removesSubTreeCache = new Set, this.movedMap = {}, this.mutationCb(dt))
        })), Nt(this, "genTextAreaValueMutation", (tt => {
          let rt = this.attributeMap.get(tt);
          rt || (rt = {
            node: tt,
            attributes: {},
            styleDiff: {},
            _unchangedStyles: {}
          }, this.attributes.push(rt), this.attributeMap.set(tt, rt));
          const Bt = Array.from(EN.childNodes(tt), (tt => EN.textContent(tt) || "")).join("");
          rt.attributes.value = ct({
            element: tt,
            maskInputOptions: this.maskInputOptions,
            tagName: tt.tagName,
            type: yt(tt),
            value: Bt,
            maskInputFn: this.maskInputFn
          })
        })), Nt(this, "processMutation", (tt => {
          if (!xg(tt.target, this.mirror, this.slimDOMOptions)) switch (tt.type) {
            case "characterData": {
              const rt = EN.textContent(tt.target);
              Dg(tt.target, this.blockClass, this.blockSelector, !1) || rt === tt.oldValue || this.texts.push({
                value: Nr(tt.target, this.maskTextClass, this.maskTextSelector, !0) && rt ? this.maskTextFn ? this.maskTextFn(rt, Yg(tt.target)) : rt.replace(/[\S]/g, "*") : rt,
                node: tt.target
              });
              break
            }
            case "attributes": {
              const Bt = tt.target,
                kt = bt(Bt.tagName);
              let St = tt.attributeName,
                Nt = tt.target.getAttribute(St);
              if ("value" === St) {
                const tt = yt(Bt);
                Nt = ct({
                  element: Bt,
                  maskInputOptions: this.maskInputOptions,
                  tagName: Bt.tagName,
                  type: tt,
                  value: Nt,
                  maskInputFn: this.maskInputFn
                })
              }
              if (Dg(tt.target, this.blockClass, this.blockSelector, !1) || Nt === tt.oldValue) return;
              let gt = this.attributeMap.get(tt.target);
              if ("iframe" === kt && "src" === St && !this.keepIframeSrcFn(Nt)) {
                if (Bt.contentDocument) return;
                St = "rr_src"
              }
              if (gt || (gt = {
                  node: tt.target,
                  attributes: {},
                  styleDiff: {},
                  _unchangedStyles: {}
                }, this.attributes.push(gt), this.attributeMap.set(tt.target, gt)), "type" === St && "input" === kt && "password" === (tt.oldValue || "").toLowerCase() && Bt.setAttribute("data-rr-is-password", "true"), !kr(kt, St))
                if (gt.attributes[St] = Br(this.doc, kt, bt(St), Nt), "style" === St) {
                  if (!this.unattachedDoc) try {
                    this.unattachedDoc = document.implementation.createHTMLDocument()
                  } catch (rt) {
                    this.unattachedDoc = this.doc
                  }
                  const kt = this.unattachedDoc.createElement("span");
                  tt.oldValue && kt.setAttribute("style", tt.oldValue);
                  for (const tt of Array.from(Bt.style)) {
                    const rt = Bt.style.getPropertyValue(tt),
                      St = Bt.style.getPropertyPriority(tt);
                    rt !== kt.style.getPropertyValue(tt) || St !== kt.style.getPropertyPriority(tt) ? gt.styleDiff[tt] = "" === St ? rt : [rt, St] : gt._unchangedStyles[tt] = [rt, St]
                  }
                  for (const tt of Array.from(kt.style)) "" === Bt.style.getPropertyValue(tt) && (gt.styleDiff[tt] = !1)
                } else "open" === St && "DIALOG" === Bt.tagName && (Bt.matches("dialog:modal") ? gt.attributes.rr_open_mode = "modal" : gt.attributes.rr_open_mode = "non-modal");
              break
            }
            case "childList":
              if (Dg(tt.target, this.blockClass, this.blockSelector, !0)) return;
              if ("TEXTAREA" === tt.target.tagName) return void this.genTextAreaValueMutation(tt.target);
              tt.addedNodes.forEach((rt => this.genAdds(rt, tt.target))), tt.removedNodes.forEach((rt => {
                const Bt = this.mirror.getId(rt),
                  kt = Qt(tt.target) ? this.mirror.getId(EN.host(tt.target)) : this.mirror.getId(tt.target);
                Dg(tt.target, this.blockClass, this.blockSelector, !1) || xg(rt, this.mirror, this.slimDOMOptions) || !dg(rt, this.mirror) || (this.addedSet.has(rt) ? (Jg(this.addedSet, rt), this.droppedSet.add(rt)) : this.addedSet.has(tt.target) && -1 === Bt || ng(tt.target, this.mirror) || (this.movedSet.has(rt) && this.movedMap[Tg(Bt, kt)] ? Jg(this.movedSet, rt) : (this.removes.push({
                  parentId: kt,
                  id: Bt,
                  isShadow: !(!Qt(tt.target) || !wt(tt.target)) || void 0
                }), function(tt, rt) {
                  const Bt = [tt];
                  for (; Bt.length;) {
                    const tt = Bt.pop();
                    rt.has(tt) || (rt.add(tt), EN.childNodes(tt).forEach((tt => Bt.push(tt))))
                  }
                }(rt, this.removesSubTreeCache))), this.mapRemoves.push(rt))
              }))
          }
        })), Nt(this, "genAdds", ((tt, rt) => {
          if (!this.processedNodeManager.inOtherBuffer(tt, this) && !this.addedSet.has(tt) && !this.movedSet.has(tt)) {
            if (this.mirror.hasNode(tt)) {
              if (xg(tt, this.mirror, this.slimDOMOptions)) return;
              this.movedSet.add(tt);
              let Bt = null;
              rt && this.mirror.hasNode(rt) && (Bt = this.mirror.getId(rt)), Bt && -1 !== Bt && (this.movedMap[Tg(this.mirror.getId(tt), Bt)] = !0)
            } else this.addedSet.add(tt), this.droppedSet.delete(tt);
            Dg(tt, this.blockClass, this.blockSelector, !1) || (EN.childNodes(tt).forEach((tt => this.genAdds(tt))), Xg(tt) && EN.childNodes(EN.shadowRoot(tt)).forEach((rt => {
              this.processedNodeManager.add(rt, this), this.genAdds(rt, tt)
            })))
          }
        }))
      }
      init(tt) {
        ["mutationCb", "blockClass", "blockSelector", "maskTextClass", "maskTextSelector", "inlineStylesheet", "maskInputOptions", "maskTextFn", "maskInputFn", "keepIframeSrcFn", "recordCanvas", "inlineImages", "slimDOMOptions", "dataURLOptions", "doc", "mirror", "iframeManager", "stylesheetManager", "shadowDomManager", "canvasManager", "processedNodeManager"].forEach((rt => {
          this[rt] = tt[rt]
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

    function Jg(tt, rt) {
      tt.delete(rt), EN.childNodes(rt).forEach((rt => Jg(tt, rt)))
    }

    function Ag(tt, rt) {
      return 0 !== tt.size && qg(tt, rt)
    }

    function qg(tt, rt) {
      if (tt.has(rt)) return !0;
      const Bt = EN.parentNode(rt);
      return !!Bt && qg(tt, Bt)
    }
    let zg;
    const lg = tt => {
        if (!zg) return tt;
        return function() {
          try {
            return tt(...arguments)
          } catch (rt) {
            if (zg && !0 === zg(rt)) return;
            throw rt
          }
        }
      },
      og = [];

    function eg(tt) {
      try {
        if ("composedPath" in tt) {
          const rt = tt.composedPath();
          if (rt.length) return rt[0]
        } else if ("path" in tt && tt.path.length) return tt.path[0]
      } catch {}
      return tt && tt.target
    }

    function Hg(tt, rt) {
      const Bt = new ug;
      og.push(Bt), Bt.init(tt);
      const [kt, St] = IN(), Nt = new kt(lg(Bt.processMutations.bind(Bt)));
      return Nt.observe(rt, {
        attributes: !0,
        attributeOldValue: !0,
        characterData: !0,
        characterDataOldValue: !0,
        childList: !0,
        subtree: !0
      }), [Nt, St]
    }

    function vg(tt) {
      let {
        mouseInteractionCb: rt,
        doc: Bt,
        mirror: kt,
        blockClass: St,
        blockSelector: Nt,
        sampling: gt
      } = tt;
      if (!1 === gt.mouseInteraction) return () => {};
      const Lt = !0 === gt.mouseInteraction || void 0 === gt.mouseInteraction ? {} : gt.mouseInteraction,
        Yt = [];
      let Dt = null;
      return Object.keys(Fg).filter((tt => Number.isNaN(Number(tt)) && !tt.endsWith("_Departed") && !1 !== Lt[tt])).forEach((tt => {
        let gt = bt(tt);
        const Lt = (tt => Bt => {
          const gt = eg(Bt);
          if (Dg(gt, St, Nt, !0)) return;
          let Lt = null,
            Yt = tt;
          if ("pointerType" in Bt) {
            switch (Bt.pointerType) {
              case "mouse":
                Lt = pg.Mouse;
                break;
              case "touch":
                Lt = pg.Touch;
                break;
              case "pen":
                Lt = pg.Pen
            }
            Lt === pg.Touch ? Fg[tt] === Fg.MouseDown ? Yt = "TouchStart" : Fg[tt] === Fg.MouseUp && (Yt = "TouchEnd") : pg.Pen
          } else Ug(Bt) && (Lt = pg.Touch);
          null !== Lt ? (Dt = Lt, (Yt.startsWith("Touch") && Lt === pg.Touch || Yt.startsWith("Mouse") && Lt === pg.Mouse) && (Lt = null)) : Fg[tt] === Fg.Click && (Lt = Dt, Dt = null);
          const dt = Ug(Bt) ? Bt.changedTouches[0] : Bt;
          if (!dt) return;
          const xt = kt.getId(gt),
            {
              clientX: nt,
              clientY: Ut
            } = dt;
          lg(rt)({
            type: Fg[Yt],
            id: xt,
            x: nt,
            y: Ut,
            ...null !== Lt && {
              pointerType: Lt
            }
          })
        })(tt);
        if (window.PointerEvent) switch (Fg[tt]) {
          case Fg.MouseDown:
          case Fg.MouseUp:
            gt = gt.replace("mouse", "pointer");
            break;
          case Fg.TouchStart:
          case Fg.TouchEnd:
            return
        }
        Yt.push(tg(gt, Lt, Bt))
      })), lg((() => {
        Yt.forEach((tt => tt()))
      }))
    }

    function Ig(tt) {
      let {
        scrollCb: rt,
        doc: Bt,
        mirror: kt,
        blockClass: St,
        blockSelector: Nt,
        sampling: gt
      } = tt;
      const Lt = lg(kg(lg((tt => {
        const gt = eg(tt);
        if (!gt || Dg(gt, St, Nt, !0)) return;
        const Lt = kt.getId(gt);
        if (gt === Bt && Bt.defaultView) {
          const tt = Ng(Bt.defaultView);
          rt({
            id: Lt,
            x: tt.left,
            y: tt.top
          })
        } else rt({
          id: Lt,
          x: gt.scrollLeft,
          y: gt.scrollTop
        })
      })), gt.scroll || 100));
      return tg("scroll", Lt, Bt)
    }
    const Gg = ["INPUT", "TEXTAREA", "SELECT"],
      Rg = new WeakMap;

    function Eg(tt) {
      return function tt(rt, Bt) {
        if (kL("CSSGroupingRule") && rt.parentRule instanceof CSSGroupingRule || kL("CSSMediaRule") && rt.parentRule instanceof CSSMediaRule || kL("CSSSupportsRule") && rt.parentRule instanceof CSSSupportsRule || kL("CSSConditionRule") && rt.parentRule instanceof CSSConditionRule) {
          const kt = Array.from(rt.parentRule.cssRules).indexOf(rt);
          return Bt.unshift(kt), tt(rt.parentRule, Bt)
        }
        if (rt.parentStyleSheet) {
          const tt = Array.from(rt.parentStyleSheet.cssRules).indexOf(rt);
          Bt.unshift(tt)
        }
        return Bt
      }(tt, [])
    }

    function tL(tt, rt, Bt) {
      let kt, St;
      return tt ? (tt.ownerNode ? kt = rt.getId(tt.ownerNode) : St = Bt.getId(tt), {
        styleId: St,
        id: kt
      }) : {}
    }

    function rL(tt, rt) {
      let {
        mirror: Bt,
        stylesheetManager: kt
      } = tt;
      var St, Nt, gt;
      let Lt = null;
      Lt = "#document" === rt.nodeName ? Bt.getId(rt) : Bt.getId(EN.host(rt));
      const Yt = "#document" === rt.nodeName ? null == (St = rt.defaultView) ? void 0 : St.Document : null == (gt = null == (Nt = rt.ownerDocument) ? void 0 : Nt.defaultView) ? void 0 : gt.ShadowRoot,
        Dt = (null == Yt ? void 0 : Yt.prototype) ? Object.getOwnPropertyDescriptor(null == Yt ? void 0 : Yt.prototype, "adoptedStyleSheets") : void 0;
      return null !== Lt && -1 !== Lt && Yt && Dt ? (Object.defineProperty(rt, "adoptedStyleSheets", {
        configurable: Dt.configurable,
        enumerable: Dt.enumerable,
        get() {
          var tt;
          return null == (tt = Dt.get) ? void 0 : tt.call(this)
        },
        set(tt) {
          var rt;
          const Bt = null == (rt = Dt.set) ? void 0 : rt.call(this, tt);
          if (null !== Lt && -1 !== Lt) try {
            kt.adoptStyleSheets(tt, Lt)
          } catch (St) {}
          return Bt
        }
      }), lg((() => {
        Object.defineProperty(rt, "adoptedStyleSheets", {
          configurable: Dt.configurable,
          enumerable: Dt.enumerable,
          get: Dt.get,
          set: Dt.set
        })
      }))) : () => {}
    }

    function BL(tt) {
      let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const Bt = tt.doc.defaultView;
      if (!Bt) return () => {};
      let kt;
      ! function(tt, rt) {
        const {
          mutationCb: Bt,
          mousemoveCb: kt,
          mouseInteractionCb: St,
          scrollCb: Nt,
          viewportResizeCb: gt,
          inputCb: Lt,
          mediaInteractionCb: Yt,
          styleSheetRuleCb: Dt,
          styleDeclarationCb: dt,
          canvasMutationCb: xt,
          fontCb: nt,
          selectionCb: Ut,
          customElementCb: Mt
        } = tt;
        tt.mutationCb = function() {
          rt.mutation && rt.mutation(...arguments), Bt(...arguments)
        }, tt.mousemoveCb = function() {
          rt.mousemove && rt.mousemove(...arguments), kt(...arguments)
        }, tt.mouseInteractionCb = function() {
          rt.mouseInteraction && rt.mouseInteraction(...arguments), St(...arguments)
        }, tt.scrollCb = function() {
          rt.scroll && rt.scroll(...arguments), Nt(...arguments)
        }, tt.viewportResizeCb = function() {
          rt.viewportResize && rt.viewportResize(...arguments), gt(...arguments)
        }, tt.inputCb = function() {
          rt.input && rt.input(...arguments), Lt(...arguments)
        }, tt.mediaInteractionCb = function() {
          rt.mediaInteaction && rt.mediaInteaction(...arguments), Yt(...arguments)
        }, tt.styleSheetRuleCb = function() {
          rt.styleSheetRule && rt.styleSheetRule(...arguments), Dt(...arguments)
        }, tt.styleDeclarationCb = function() {
          rt.styleDeclaration && rt.styleDeclaration(...arguments), dt(...arguments)
        }, tt.canvasMutationCb = function() {
          rt.canvasMutation && rt.canvasMutation(...arguments), xt(...arguments)
        }, tt.fontCb = function() {
          rt.font && rt.font(...arguments), nt(...arguments)
        }, tt.selectionCb = function() {
          rt.selection && rt.selection(...arguments), Ut(...arguments)
        }, tt.customElementCb = function() {
          rt.customElement && rt.customElement(...arguments), Mt(...arguments)
        }
      }(tt, rt);
      let St = () => {};
      tt.recordDOM && ([kt, St] = Hg(tt, tt.doc));
      const Nt = function(tt) {
          let {
            mousemoveCb: rt,
            sampling: Bt,
            doc: kt,
            mirror: St
          } = tt;
          if (!1 === Bt.mousemove) return () => {};
          const Nt = "number" === typeof Bt.mousemove ? Bt.mousemove : 50,
            gt = "number" === typeof Bt.mousemoveCallback ? Bt.mousemoveCallback : 500;
          let Lt, Yt = [];
          const Dt = kg(lg((tt => {
              const Bt = Date.now() - Lt;
              rt(Yt.map((tt => (tt.timeOffset -= Bt, tt))), tt), Yt = [], Lt = null
            })), gt),
            dt = lg(kg(lg((tt => {
              const rt = eg(tt),
                {
                  clientX: Bt,
                  clientY: kt
                } = Ug(tt) ? tt.changedTouches[0] : tt;
              Lt || (Lt = GN()), Yt.push({
                x: Bt,
                y: kt,
                id: St.getId(rt),
                timeOffset: GN() - Lt
              }), Dt("undefined" !== typeof DragEvent && tt instanceof DragEvent ? yg.Drag : tt instanceof MouseEvent ? yg.MouseMove : yg.TouchMove)
            })), Nt, {
              trailing: !1
            })),
            xt = [tg("mousemove", dt, kt), tg("touchmove", dt, kt), tg("drag", dt, kt)];
          return lg((() => {
            xt.forEach((tt => tt()))
          }))
        }(tt),
        gt = vg(tt),
        Lt = Ig(tt),
        Yt = function(tt, rt) {
          let {
            viewportResizeCb: Bt
          } = tt, {
            win: kt
          } = rt, St = -1, Nt = -1;
          return tg("resize", lg(kg(lg((() => {
            const tt = gg(),
              rt = Lg();
            St === tt && Nt === rt || (Bt({
              width: Number(rt),
              height: Number(tt)
            }), St = tt, Nt = rt)
          })), 200)), kt)
        }(tt, {
          win: Bt
        }),
        Dt = function(tt) {
          let {
            inputCb: rt,
            doc: Bt,
            mirror: kt,
            blockClass: St,
            blockSelector: Nt,
            ignoreClass: gt,
            ignoreSelector: Lt,
            maskInputOptions: Yt,
            maskInputFn: Dt,
            sampling: dt,
            userTriggeredOnInput: xt
          } = tt;

          function nt(tt) {
            let rt = eg(tt);
            const kt = tt.isTrusted,
              dt = rt && rt.tagName;
            if (rt && "OPTION" === dt && (rt = EN.parentElement(rt)), !rt || !dt || Gg.indexOf(dt) < 0 || Dg(rt, St, Nt, !0)) return;
            if (rt.classList.contains(gt) || Lt && rt.matches(Lt)) return;
            let nt = rt.value,
              Mt = !1;
            const it = yt(rt) || "";
            "radio" === it || "checkbox" === it ? Mt = rt.checked : (Yt[dt.toLowerCase()] || Yt[it]) && (nt = ct({
              element: rt,
              maskInputOptions: Yt,
              tagName: dt,
              type: it,
              value: nt,
              maskInputFn: Dt
            })), Ut(rt, xt ? {
              text: nt,
              isChecked: Mt,
              userTriggered: kt
            } : {
              text: nt,
              isChecked: Mt
            });
            const Wt = rt.name;
            "radio" === it && Wt && Mt && Bt.querySelectorAll(`input[type="radio"][name="${Wt}"]`).forEach((tt => {
              if (tt !== rt) {
                const rt = tt.value;
                Ut(tt, xt ? {
                  text: rt,
                  isChecked: !Mt,
                  userTriggered: !1
                } : {
                  text: rt,
                  isChecked: !Mt
                })
              }
            }))
          }

          function Ut(tt, Bt) {
            const St = Rg.get(tt);
            if (!St || St.text !== Bt.text || St.isChecked !== Bt.isChecked) {
              Rg.set(tt, Bt);
              const St = kt.getId(tt);
              lg(rt)({
                ...Bt,
                id: St
              })
            }
          }
          const Mt = ("last" === dt.input ? ["change"] : ["input", "change"]).map((tt => tg(tt, lg(nt), Bt))),
            it = Bt.defaultView;
          if (!it) return () => {
            Mt.forEach((tt => tt()))
          };
          const Wt = it.Object.getOwnPropertyDescriptor(it.HTMLInputElement.prototype, "value"),
            ft = [
              [it.HTMLInputElement.prototype, "value"],
              [it.HTMLInputElement.prototype, "checked"],
              [it.HTMLSelectElement.prototype, "value"],
              [it.HTMLTextAreaElement.prototype, "value"],
              [it.HTMLSelectElement.prototype, "selectedIndex"],
              [it.HTMLOptionElement.prototype, "selected"]
            ];
          return Wt && Wt.set && Mt.push(...ft.map((tt => Sg(tt[0], tt[1], {
            set() {
              lg(nt)({
                target: this,
                isTrusted: !1
              })
            }
          }, !1, it)))), lg((() => {
            Mt.forEach((tt => tt()))
          }))
        }(tt),
        dt = function(tt) {
          let {
            mediaInteractionCb: rt,
            blockClass: Bt,
            blockSelector: kt,
            mirror: St,
            sampling: Nt,
            doc: gt
          } = tt;
          const Lt = lg((tt => kg(lg((Nt => {
              const gt = eg(Nt);
              if (!gt || Dg(gt, Bt, kt, !0)) return;
              const {
                currentTime: Lt,
                volume: Yt,
                muted: Dt,
                playbackRate: dt,
                loop: xt
              } = gt;
              rt({
                type: tt,
                id: St.getId(gt),
                currentTime: Lt,
                volume: Yt,
                muted: Dt,
                playbackRate: dt,
                loop: xt
              })
            })), Nt.media || 500))),
            Yt = [tg("play", Lt(sg.Play), gt), tg("pause", Lt(sg.Pause), gt), tg("seeked", Lt(sg.Seeked), gt), tg("volumechange", Lt(sg.VolumeChange), gt), tg("ratechange", Lt(sg.RateChange), gt)];
          return lg((() => {
            Yt.forEach((tt => tt()))
          }))
        }(tt);
      let xt = () => {},
        nt = () => {},
        Ut = () => {},
        Mt = () => {};
      tt.recordDOM && (xt = function(tt, rt) {
        let {
          styleSheetRuleCb: Bt,
          mirror: kt,
          stylesheetManager: St
        } = tt, {
          win: Nt
        } = rt;
        if (!Nt.CSSStyleSheet || !Nt.CSSStyleSheet.prototype) return () => {};
        const gt = Nt.CSSStyleSheet.prototype.insertRule;
        Nt.CSSStyleSheet.prototype.insertRule = new Proxy(gt, {
          apply: lg(((tt, rt, Nt) => {
            const [gt, Lt] = Nt, {
              id: Yt,
              styleId: Dt
            } = tL(rt, kt, St.styleMirror);
            return (Yt && -1 !== Yt || Dt && -1 !== Dt) && Bt({
              id: Yt,
              styleId: Dt,
              adds: [{
                rule: gt,
                index: Lt
              }]
            }), tt.apply(rt, Nt)
          }))
        }), Nt.CSSStyleSheet.prototype.addRule = function(tt, rt) {
          let Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.cssRules.length;
          const kt = `${tt} { ${rt} }`;
          return Nt.CSSStyleSheet.prototype.insertRule.apply(this, [kt, Bt])
        };
        const Lt = Nt.CSSStyleSheet.prototype.deleteRule;
        let Yt, Dt;
        Nt.CSSStyleSheet.prototype.deleteRule = new Proxy(Lt, {
          apply: lg(((tt, rt, Nt) => {
            const [gt] = Nt, {
              id: Lt,
              styleId: Yt
            } = tL(rt, kt, St.styleMirror);
            return (Lt && -1 !== Lt || Yt && -1 !== Yt) && Bt({
              id: Lt,
              styleId: Yt,
              removes: [{
                index: gt
              }]
            }), tt.apply(rt, Nt)
          }))
        }), Nt.CSSStyleSheet.prototype.removeRule = function(tt) {
          return Nt.CSSStyleSheet.prototype.deleteRule.apply(this, [tt])
        }, Nt.CSSStyleSheet.prototype.replace && (Yt = Nt.CSSStyleSheet.prototype.replace, Nt.CSSStyleSheet.prototype.replace = new Proxy(Yt, {
          apply: lg(((tt, rt, Nt) => {
            const [gt] = Nt, {
              id: Lt,
              styleId: Yt
            } = tL(rt, kt, St.styleMirror);
            return (Lt && -1 !== Lt || Yt && -1 !== Yt) && Bt({
              id: Lt,
              styleId: Yt,
              replace: gt
            }), tt.apply(rt, Nt)
          }))
        })), Nt.CSSStyleSheet.prototype.replaceSync && (Dt = Nt.CSSStyleSheet.prototype.replaceSync, Nt.CSSStyleSheet.prototype.replaceSync = new Proxy(Dt, {
          apply: lg(((tt, rt, Nt) => {
            const [gt] = Nt, {
              id: Lt,
              styleId: Yt
            } = tL(rt, kt, St.styleMirror);
            return (Lt && -1 !== Lt || Yt && -1 !== Yt) && Bt({
              id: Lt,
              styleId: Yt,
              replaceSync: gt
            }), tt.apply(rt, Nt)
          }))
        }));
        const dt = {};
        SL("CSSGroupingRule") ? dt.CSSGroupingRule = Nt.CSSGroupingRule : (SL("CSSMediaRule") && (dt.CSSMediaRule = Nt.CSSMediaRule), SL("CSSConditionRule") && (dt.CSSConditionRule = Nt.CSSConditionRule), SL("CSSSupportsRule") && (dt.CSSSupportsRule = Nt.CSSSupportsRule));
        const xt = {};
        return Object.entries(dt).forEach((tt => {
          let [rt, Nt] = tt;
          xt[rt] = {
            insertRule: Nt.prototype.insertRule,
            deleteRule: Nt.prototype.deleteRule
          }, Nt.prototype.insertRule = new Proxy(xt[rt].insertRule, {
            apply: lg(((tt, rt, Nt) => {
              const [gt, Lt] = Nt, {
                id: Yt,
                styleId: Dt
              } = tL(rt.parentStyleSheet, kt, St.styleMirror);
              return (Yt && -1 !== Yt || Dt && -1 !== Dt) && Bt({
                id: Yt,
                styleId: Dt,
                adds: [{
                  rule: gt,
                  index: [...Eg(rt), Lt || 0]
                }]
              }), tt.apply(rt, Nt)
            }))
          }), Nt.prototype.deleteRule = new Proxy(xt[rt].deleteRule, {
            apply: lg(((tt, rt, Nt) => {
              const [gt] = Nt, {
                id: Lt,
                styleId: Yt
              } = tL(rt.parentStyleSheet, kt, St.styleMirror);
              return (Lt && -1 !== Lt || Yt && -1 !== Yt) && Bt({
                id: Lt,
                styleId: Yt,
                removes: [{
                  index: [...Eg(rt), gt]
                }]
              }), tt.apply(rt, Nt)
            }))
          })
        })), lg((() => {
          Nt.CSSStyleSheet.prototype.insertRule = gt, Nt.CSSStyleSheet.prototype.deleteRule = Lt, Yt && (Nt.CSSStyleSheet.prototype.replace = Yt), Dt && (Nt.CSSStyleSheet.prototype.replaceSync = Dt), Object.entries(dt).forEach((tt => {
            let [rt, Bt] = tt;
            Bt.prototype.insertRule = xt[rt].insertRule, Bt.prototype.deleteRule = xt[rt].deleteRule
          }))
        }))
      }(tt, {
        win: Bt
      }), nt = rL(tt, tt.doc), Ut = function(tt, rt) {
        let {
          styleDeclarationCb: Bt,
          mirror: kt,
          ignoreCSSAttributes: St,
          stylesheetManager: Nt
        } = tt, {
          win: gt
        } = rt;
        const Lt = gt.CSSStyleDeclaration.prototype.setProperty;
        gt.CSSStyleDeclaration.prototype.setProperty = new Proxy(Lt, {
          apply: lg(((tt, rt, gt) => {
            var Yt;
            const [Dt, dt, xt] = gt;
            if (St.has(Dt)) return Lt.apply(rt, [Dt, dt, xt]);
            const {
              id: nt,
              styleId: Ut
            } = tL(null == (Yt = rt.parentRule) ? void 0 : Yt.parentStyleSheet, kt, Nt.styleMirror);
            return (nt && -1 !== nt || Ut && -1 !== Ut) && Bt({
              id: nt,
              styleId: Ut,
              set: {
                property: Dt,
                value: dt,
                priority: xt
              },
              index: Eg(rt.parentRule)
            }), tt.apply(rt, gt)
          }))
        });
        const Yt = gt.CSSStyleDeclaration.prototype.removeProperty;
        return gt.CSSStyleDeclaration.prototype.removeProperty = new Proxy(Yt, {
          apply: lg(((tt, rt, gt) => {
            var Lt;
            const [Dt] = gt;
            if (St.has(Dt)) return Yt.apply(rt, [Dt]);
            const {
              id: dt,
              styleId: xt
            } = tL(null == (Lt = rt.parentRule) ? void 0 : Lt.parentStyleSheet, kt, Nt.styleMirror);
            return (dt && -1 !== dt || xt && -1 !== xt) && Bt({
              id: dt,
              styleId: xt,
              remove: {
                property: Dt
              },
              index: Eg(rt.parentRule)
            }), tt.apply(rt, gt)
          }))
        }), lg((() => {
          gt.CSSStyleDeclaration.prototype.setProperty = Lt, gt.CSSStyleDeclaration.prototype.removeProperty = Yt
        }))
      }(tt, {
        win: Bt
      }), tt.collectFonts && (Mt = function(tt) {
        let {
          fontCb: rt,
          doc: Bt
        } = tt;
        const kt = Bt.defaultView;
        if (!kt) return () => {};
        const St = [],
          Nt = new WeakMap,
          gt = kt.FontFace;
        kt.FontFace = function(tt, rt, Bt) {
          const kt = new gt(tt, rt, Bt);
          return Nt.set(kt, {
            family: tt,
            buffer: "string" !== typeof rt,
            descriptors: Bt,
            fontSource: "string" === typeof rt ? rt : JSON.stringify(Array.from(new Uint8Array(rt)))
          }), kt
        };
        const Lt = RN(Bt.fonts, "add", (function(tt) {
          return function(Bt) {
            return setTimeout(lg((() => {
              const tt = Nt.get(Bt);
              tt && (rt(tt), Nt.delete(Bt))
            })), 0), tt.apply(this, [Bt])
          }
        }));
        return St.push((() => {
          kt.FontFace = gt
        })), St.push(Lt), lg((() => {
          St.forEach((tt => tt()))
        }))
      }(tt)));
      const it = function(tt) {
          const {
            doc: rt,
            mirror: Bt,
            blockClass: kt,
            blockSelector: St,
            selectionCb: Nt
          } = tt;
          let gt = !0;
          const Lt = lg((() => {
            const tt = rt.getSelection();
            if (!tt || gt && (null == tt ? void 0 : tt.isCollapsed)) return;
            gt = tt.isCollapsed || !1;
            const Lt = [],
              Yt = tt.rangeCount || 0;
            for (let rt = 0; rt < Yt; rt++) {
              const Nt = tt.getRangeAt(rt),
                {
                  startContainer: gt,
                  startOffset: Yt,
                  endContainer: Dt,
                  endOffset: dt
                } = Nt;
              Dg(gt, kt, St, !0) || Dg(Dt, kt, St, !0) || Lt.push({
                start: Bt.getId(gt),
                startOffset: Yt,
                end: Bt.getId(Dt),
                endOffset: dt
              })
            }
            Nt({
              Kn: Lt
            })
          }));
          return Lt(), tg("selectionchange", Lt)
        }(tt),
        Wt = function(tt) {
          let {
            doc: rt,
            customElementCb: Bt
          } = tt;
          const kt = rt.defaultView;
          return kt && kt.customElements ? RN(kt.customElements, "define", (function(tt) {
            return function(rt, kt, St) {
              try {
                Bt({
                  define: {
                    name: rt
                  }
                })
              } catch (Nt) {
                console.warn(`Custom element callback failed for ${rt}`)
              }
              return tt.apply(this, [rt, kt, St])
            }
          })) : () => {}
        }(tt),
        ft = [];
      for (const Kt of tt.plugins) ft.push(Kt.observer(Kt.callback, Bt, Kt.options));
      return lg((() => {
        og.forEach((tt => tt.reset())), null == kt || kt.disconnect(), St(), Nt(), gt(), Lt(), Yt(), Dt(), dt(), xt(), nt(), Ut(), Mt(), it(), Wt(), ft.forEach((tt => tt()))
      }))
    }

    function kL(tt) {
      return "undefined" !== typeof window[tt]
    }

    function SL(tt) {
      return Boolean("undefined" !== typeof window[tt] && window[tt].prototype && "insertRule" in window[tt].prototype && "deleteRule" in window[tt].prototype)
    }
    class NL {
      constructor(tt) {
        Nt(this, "iframeIdToRemoteIdMap", new WeakMap), Nt(this, "iframeRemoteIdToIdMap", new WeakMap), this.generateIdFn = tt
      }
      getId(tt, rt, Bt, kt) {
        const St = Bt || this.getIdToRemoteIdMap(tt),
          Nt = kt || this.getRemoteIdToIdMap(tt);
        let gt = St.get(rt);
        return gt || (gt = this.generateIdFn(), St.set(rt, gt), Nt.set(gt, rt)), gt
      }
      getIds(tt, rt) {
        const Bt = this.getIdToRemoteIdMap(tt),
          kt = this.getRemoteIdToIdMap(tt);
        return rt.map((rt => this.getId(tt, rt, Bt, kt)))
      }
      getRemoteId(tt, rt, Bt) {
        const kt = Bt || this.getRemoteIdToIdMap(tt);
        if ("number" !== typeof rt) return rt;
        const St = kt.get(rt);
        return St || -1
      }
      getRemoteIds(tt, rt) {
        const Bt = this.getRemoteIdToIdMap(tt);
        return rt.map((rt => this.getRemoteId(tt, rt, Bt)))
      }
      reset(tt) {
        if (!tt) return this.iframeIdToRemoteIdMap = new WeakMap, void(this.iframeRemoteIdToIdMap = new WeakMap);
        this.iframeIdToRemoteIdMap.delete(tt), this.iframeRemoteIdToIdMap.delete(tt)
      }
      getIdToRemoteIdMap(tt) {
        let rt = this.iframeIdToRemoteIdMap.get(tt);
        return rt || (rt = new Map, this.iframeIdToRemoteIdMap.set(tt, rt)), rt
      }
      getRemoteIdToIdMap(tt) {
        let rt = this.iframeRemoteIdToIdMap.get(tt);
        return rt || (rt = new Map, this.iframeRemoteIdToIdMap.set(tt, rt)), rt
      }
    }
    class gL {
      constructor(tt) {
        Nt(this, "iframes", new WeakMap), Nt(this, "crossOriginIframeMap", new WeakMap), Nt(this, "crossOriginIframeMirror", new NL(et)), Nt(this, "crossOriginIframeStyleMirror"), Nt(this, "crossOriginIframeRootIdMap", new WeakMap), Nt(this, "mirror"), Nt(this, "mutationCb"), Nt(this, "wrappedEmit"), Nt(this, "loadListener"), Nt(this, "stylesheetManager"), Nt(this, "recordCrossOriginIframes"), this.mutationCb = tt.mutationCb, this.wrappedEmit = tt.wrappedEmit, this.stylesheetManager = tt.stylesheetManager, this.recordCrossOriginIframes = tt.recordCrossOriginIframes, this.crossOriginIframeStyleMirror = new NL(this.stylesheetManager.styleMirror.generateId.bind(this.stylesheetManager.styleMirror)), this.mirror = tt.mirror, this.recordCrossOriginIframes && window.addEventListener("message", this.handleMessage.bind(this))
      }
      addIframe(tt) {
        this.iframes.set(tt, !0), tt.contentWindow && this.crossOriginIframeMap.set(tt.contentWindow, tt)
      }
      addLoadListener(tt) {
        this.loadListener = tt
      }
      attachIframe(tt, rt) {
        var Bt, kt;
        this.mutationCb({
          adds: [{
            parentId: this.mirror.getId(tt),
            nextId: null,
            node: rt
          }],
          removes: [],
          texts: [],
          attributes: [],
          isAttachIframe: !0
        }), this.recordCrossOriginIframes && (null == (Bt = tt.contentWindow) || Bt.addEventListener("message", this.handleMessage.bind(this))), null == (kt = this.loadListener) || kt.call(this, tt), tt.contentDocument && tt.contentDocument.adoptedStyleSheets && tt.contentDocument.adoptedStyleSheets.length > 0 && this.stylesheetManager.adoptStyleSheets(tt.contentDocument.adoptedStyleSheets, this.mirror.getId(tt.contentDocument))
      }
      handleMessage(tt) {
        const rt = tt;
        if ("rrweb" !== rt.data.type || rt.origin !== rt.data.origin) return;
        if (!tt.source) return;
        const Bt = this.crossOriginIframeMap.get(tt.source);
        if (!Bt) return;
        const kt = this.transformCrossOriginEvent(Bt, rt.data.event);
        kt && this.wrappedEmit(kt, rt.data.isCheckout)
      }
      transformCrossOriginEvent(tt, rt) {
        var Bt;
        switch (rt.type) {
          case mg.FullSnapshot: {
            this.crossOriginIframeMirror.reset(tt), this.crossOriginIframeStyleMirror.reset(tt), this.replaceIdOnNode(rt.data.node, tt);
            const Bt = rt.data.node.id;
            return this.crossOriginIframeRootIdMap.set(tt, Bt), this.patchRootIdOnNode(rt.data.node, Bt), {
              timestamp: rt.timestamp,
              type: mg.IncrementalSnapshot,
              data: {
                source: yg.Mutation,
                adds: [{
                  parentId: this.mirror.getId(tt),
                  nextId: null,
                  node: rt.data.node
                }],
                removes: [],
                texts: [],
                attributes: [],
                isAttachIframe: !0
              }
            }
          }
          case mg.Meta:
          case mg.Load:
          case mg.DomContentLoaded:
            return !1;
          case mg.Plugin:
            return rt;
          case mg.Custom:
            return this.replaceIds(rt.data.payload, tt, ["id", "parentId", "previousId", "nextId"]), rt;
          case mg.IncrementalSnapshot:
            switch (rt.data.source) {
              case yg.Mutation:
                return rt.data.adds.forEach((rt => {
                  this.replaceIds(rt, tt, ["parentId", "nextId", "previousId"]), this.replaceIdOnNode(rt.node, tt);
                  const Bt = this.crossOriginIframeRootIdMap.get(tt);
                  Bt && this.patchRootIdOnNode(rt.node, Bt)
                })), rt.data.removes.forEach((rt => {
                  this.replaceIds(rt, tt, ["parentId", "id"])
                })), rt.data.attributes.forEach((rt => {
                  this.replaceIds(rt, tt, ["id"])
                })), rt.data.texts.forEach((rt => {
                  this.replaceIds(rt, tt, ["id"])
                })), rt;
              case yg.Drag:
              case yg.TouchMove:
              case yg.MouseMove:
                return rt.data.positions.forEach((rt => {
                  this.replaceIds(rt, tt, ["id"])
                })), rt;
              case yg.ViewportResize:
                return !1;
              case yg.MediaInteraction:
              case yg.MouseInteraction:
              case yg.Scroll:
              case yg.CanvasMutation:
              case yg.Input:
                return this.replaceIds(rt.data, tt, ["id"]), rt;
              case yg.StyleSheetRule:
              case yg.StyleDeclaration:
                return this.replaceIds(rt.data, tt, ["id"]), this.replaceStyleIds(rt.data, tt, ["styleId"]), rt;
              case yg.Font:
                return rt;
              case yg.Selection:
                return rt.data.Kn.forEach((rt => {
                  this.replaceIds(rt, tt, ["start", "end"])
                })), rt;
              case yg.AdoptedStyleSheet:
                return this.replaceIds(rt.data, tt, ["id"]), this.replaceStyleIds(rt.data, tt, ["styleIds"]), null == (Bt = rt.data.styles) || Bt.forEach((rt => {
                  this.replaceStyleIds(rt, tt, ["styleId"])
                })), rt
            }
        }
        return !1
      }
      replace(tt, rt, Bt, kt) {
        for (const St of kt)(Array.isArray(rt[St]) || "number" === typeof rt[St]) && (Array.isArray(rt[St]) ? rt[St] = tt.getIds(Bt, rt[St]) : rt[St] = tt.getId(Bt, rt[St]));
        return rt
      }
      replaceIds(tt, rt, Bt) {
        return this.replace(this.crossOriginIframeMirror, tt, rt, Bt)
      }
      replaceStyleIds(tt, rt, Bt) {
        return this.replace(this.crossOriginIframeStyleMirror, tt, rt, Bt)
      }
      replaceIdOnNode(tt, rt) {
        this.replaceIds(tt, rt, ["id", "rootId"]), "childNodes" in tt && tt.childNodes.forEach((tt => {
          this.replaceIdOnNode(tt, rt)
        }))
      }
      patchRootIdOnNode(tt, rt) {
        tt.type === Vg.Document || tt.rootId || (tt.rootId = rt), "childNodes" in tt && tt.childNodes.forEach((tt => {
          this.patchRootIdOnNode(tt, rt)
        }))
      }
    }
    class LL {
      constructor(tt) {
        Nt(this, "shadowDoms", new WeakSet), Nt(this, "mutationCb"), Nt(this, "scrollCb"), Nt(this, "bypassOptions"), Nt(this, "mirror"), Nt(this, "restoreHandlers", []), this.mutationCb = tt.mutationCb, this.scrollCb = tt.scrollCb, this.bypassOptions = tt.bypassOptions, this.mirror = tt.mirror, this.init()
      }
      init() {
        this.reset(), this.patchAttachShadow(Element, document)
      }
      addShadowRoot(tt, rt) {
        if (!wt(tt)) return;
        if (this.shadowDoms.has(tt)) return;
        this.shadowDoms.add(tt);
        const [Bt] = Hg({
          ...this.bypassOptions,
          doc: rt,
          mutationCb: this.mutationCb,
          mirror: this.mirror,
          shadowDomManager: this
        }, tt);
        this.restoreHandlers.push((() => Bt.disconnect())), this.restoreHandlers.push(Ig({
          ...this.bypassOptions,
          scrollCb: this.scrollCb,
          doc: tt,
          mirror: this.mirror
        })), setTimeout((() => {
          tt.adoptedStyleSheets && tt.adoptedStyleSheets.length > 0 && this.bypassOptions.stylesheetManager.adoptStyleSheets(tt.adoptedStyleSheets, this.mirror.getId(EN.host(tt))), this.restoreHandlers.push(rL({
            mirror: this.mirror,
            stylesheetManager: this.bypassOptions.stylesheetManager
          }, tt))
        }), 0)
      }
      observeAttachShadow(tt) {
        tt.contentWindow && tt.contentDocument && this.patchAttachShadow(tt.contentWindow.Element, tt.contentDocument)
      }
      patchAttachShadow(tt, rt) {
        const Bt = this;
        this.restoreHandlers.push(RN(tt.prototype, "attachShadow", (function(tt) {
          return function(kt) {
            const St = tt.call(this, kt),
              Nt = EN.shadowRoot(this);
            return Nt && bg(this) && Bt.addShadowRoot(Nt, rt), St
          }
        })))
      }
      reset() {
        this.restoreHandlers.forEach((tt => {
          try {
            tt()
          } catch (rt) {}
        })), this.restoreHandlers = [], this.shadowDoms = new WeakSet
      }
    }
    for (var YL = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", DL = "undefined" === typeof Uint8Array ? [] : new Uint8Array(256), dL = 0; dL < 64; dL++) DL[YL.charCodeAt(dL)] = dL;
    const xL = new Map;
    const nL = (tt, rt, Bt) => {
      if (!tt || !iL(tt, rt) && "object" !== typeof tt) return;
      const kt = function(tt, rt) {
        let Bt = xL.get(tt);
        return Bt || (Bt = new Map, xL.set(tt, Bt)), Bt.has(rt) || Bt.set(rt, []), Bt.get(rt)
      }(Bt, tt.constructor.name);
      let St = kt.indexOf(tt);
      return -1 === St && (St = kt.length, kt.push(tt)), St
    };

    function UL(tt, rt, Bt) {
      if (tt instanceof Array) return tt.map((tt => UL(tt, rt, Bt)));
      if (null === tt) return tt;
      if (tt instanceof Float32Array || tt instanceof Float64Array || tt instanceof Int32Array || tt instanceof Uint32Array || tt instanceof Uint8Array || tt instanceof Uint16Array || tt instanceof Int16Array || tt instanceof Int8Array || tt instanceof Uint8ClampedArray) {
        return {
          rr_type: tt.constructor.name,
          args: [Object.values(tt)]
        }
      }
      if (tt instanceof ArrayBuffer) {
        return {
          rr_type: tt.constructor.name,
          base64: function(tt) {
            var rt, Bt = new Uint8Array(tt),
              kt = Bt.length,
              St = "";
            for (rt = 0; rt < kt; rt += 3) St += YL[Bt[rt] >> 2], St += YL[(3 & Bt[rt]) << 4 | Bt[rt + 1] >> 4], St += YL[(15 & Bt[rt + 1]) << 2 | Bt[rt + 2] >> 6], St += YL[63 & Bt[rt + 2]];
            return kt % 3 === 2 ? St = St.substring(0, St.length - 1) + "=" : kt % 3 === 1 && (St = St.substring(0, St.length - 2) + "=="), St
          }(tt)
        }
      }
      if (tt instanceof DataView) {
        return {
          rr_type: tt.constructor.name,
          args: [UL(tt.buffer, rt, Bt), tt.byteOffset, tt.byteLength]
        }
      }
      if (tt instanceof HTMLImageElement) {
        const rt = tt.constructor.name,
          {
            src: Bt
          } = tt;
        return {
          rr_type: rt,
          src: Bt
        }
      }
      if (tt instanceof HTMLCanvasElement) {
        return {
          rr_type: "HTMLImageElement",
          src: tt.toDataURL()
        }
      }
      if (tt instanceof ImageData) {
        return {
          rr_type: tt.constructor.name,
          args: [UL(tt.data, rt, Bt), tt.width, tt.height]
        }
      }
      if (iL(tt, rt) || "object" === typeof tt) {
        return {
          rr_type: tt.constructor.name,
          index: nL(tt, rt, Bt)
        }
      }
      return tt
    }
    const ML = (tt, rt, Bt) => tt.map((tt => UL(tt, rt, Bt))),
      iL = (tt, rt) => {
        const Bt = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject", "WebGLVertexArrayObjectOES"].filter((tt => "function" === typeof rt[tt]));
        return Boolean(Bt.find((Bt => tt instanceof rt[Bt])))
      };

    function WL(tt, rt, Bt, kt) {
      const St = [];
      try {
        const Nt = RN(tt.HTMLCanvasElement.prototype, "getContext", (function(tt) {
          return function(St) {
            for (var Nt = arguments.length, gt = new Array(Nt > 1 ? Nt - 1 : 0), Lt = 1; Lt < Nt; Lt++) gt[Lt - 1] = arguments[Lt];
            if (!Dg(this, rt, Bt, !0)) {
              const tt = function(tt) {
                return "experimental-webgl" === tt ? "webgl" : tt
              }(St);
              if ("__context" in this || (this.__context = tt), kt && ["webgl", "webgl2"].includes(tt))
                if (gt[0] && "object" === typeof gt[0]) {
                  const tt = gt[0];
                  tt.preserveDrawingBuffer || (tt.preserveDrawingBuffer = !0)
                } else gt.splice(0, 1, {
                  preserveDrawingBuffer: !0
                })
            }
            return tt.apply(this, [St, ...gt])
          }
        }));
        St.push(Nt)
      } catch {
        console.error("failed to patch HTMLCanvasElement.prototype.getContext")
      }
      return () => {
        St.forEach((tt => tt()))
      }
    }

    function fL(tt, rt, Bt, kt, St, Nt) {
      const gt = [],
        Lt = Object.getOwnPropertyNames(tt);
      for (const Yt of Lt)
        if (!["isContextLost", "canvas", "drawingBufferWidth", "drawingBufferHeight"].includes(Yt)) try {
          if ("function" !== typeof tt[Yt]) continue;
          const Lt = RN(tt, Yt, (function(tt) {
            return function() {
              for (var gt = arguments.length, Lt = new Array(gt), Dt = 0; Dt < gt; Dt++) Lt[Dt] = arguments[Dt];
              const dt = tt.apply(this, Lt);
              if (nL(dt, Nt, this), "tagName" in this.canvas && !Dg(this.canvas, kt, St, !0)) {
                const tt = ML(Lt, Nt, this),
                  kt = {
                    type: rt,
                    property: Yt,
                    args: tt
                  };
                Bt(this.canvas, kt)
              }
              return dt
            }
          }));
          gt.push(Lt)
        } catch {
          const kt = Sg(tt, Yt, {
            set(tt) {
              Bt(this.canvas, {
                type: rt,
                property: Yt,
                args: [tt],
                setter: !0
              })
            }
          });
          gt.push(kt)
        }
      return gt
    }
    const KL = '(function() {\n  "use strict";\n  var chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";\n  var lookup = typeof Uint8Array === "undefined" ? [] : new Uint8Array(256);\n  for (var i = 0; i < chars.length; i++) {\n    lookup[chars.charCodeAt(i)] = i;\n  }\n  var encode = function(arraybuffer) {\n    var bytes = new Uint8Array(arraybuffer), i2, len = bytes.length, base64 = "";\n    for (i2 = 0; i2 < len; i2 += 3) {\n      base64 += chars[bytes[i2] >> 2];\n      base64 += chars[(bytes[i2] & 3) << 4 | bytes[i2 + 1] >> 4];\n      base64 += chars[(bytes[i2 + 1] & 15) << 2 | bytes[i2 + 2] >> 6];\n      base64 += chars[bytes[i2 + 2] & 63];\n    }\n    if (len % 3 === 2) {\n      base64 = base64.substring(0, base64.length - 1) + "=";\n    } else if (len % 3 === 1) {\n      base64 = base64.substring(0, base64.length - 2) + "==";\n    }\n    return base64;\n  };\n  const lastBlobMap = /* @__PURE__ */ new Map();\n  const transparentBlobMap = /* @__PURE__ */ new Map();\n  async function getTransparentBlobFor(width, height, dataURLOptions) {\n    const id = `${width}-${height}`;\n    if ("OffscreenCanvas" in globalThis) {\n      if (transparentBlobMap.has(id)) return transparentBlobMap.get(id);\n      const offscreen = new OffscreenCanvas(width, height);\n      offscreen.getContext("2d");\n      const blob = await offscreen.convertToBlob(dataURLOptions);\n      const arrayBuffer = await blob.arrayBuffer();\n      const base64 = encode(arrayBuffer);\n      transparentBlobMap.set(id, base64);\n      return base64;\n    } else {\n      return "";\n    }\n  }\n  const worker = self;\n  worker.onmessage = async function(e) {\n    if ("OffscreenCanvas" in globalThis) {\n      const { id, bitmap, width, height, dataURLOptions } = e.data;\n      const transparentBase64 = getTransparentBlobFor(\n        width,\n        height,\n        dataURLOptions\n      );\n      const offscreen = new OffscreenCanvas(width, height);\n      const ctx = offscreen.getContext("2d");\n      ctx.drawImage(bitmap, 0, 0);\n      bitmap.close();\n      const blob = await offscreen.convertToBlob(dataURLOptions);\n      const type = blob.type;\n      const arrayBuffer = await blob.arrayBuffer();\n      const base64 = encode(arrayBuffer);\n      if (!lastBlobMap.has(id) && await transparentBase64 === base64) {\n        lastBlobMap.set(id, base64);\n        return worker.postMessage({ id });\n      }\n      if (lastBlobMap.get(id) === base64) return worker.postMessage({ id });\n      worker.postMessage({\n        id,\n        type,\n        base64,\n        width,\n        height\n      });\n      lastBlobMap.set(id, base64);\n    } else {\n      return worker.postMessage({ id: e.data.id });\n    }\n  };\n})();\n//# sourceMappingURL=image-bitmap-data-url-worker-IJpC7g_b.js.map\n',
      ZL = "undefined" !== typeof self && self.Blob && new Blob([KL], {
        type: "text/javascript;charset=utf-8"
      });

    function XL(tt) {
      let rt;
      try {
        if (rt = ZL && (self.URL || self.webkitURL).createObjectURL(ZL), !rt) throw "";
        const Bt = new Worker(rt, {
          name: null == tt ? void 0 : tt.name
        });
        return Bt.addEventListener("error", (() => {
          (self.URL || self.webkitURL).revokeObjectURL(rt)
        })), Bt
      } catch (Bt) {
        return new Worker("data:text/javascript;charset=utf-8," + encodeURIComponent(KL), {
          name: null == tt ? void 0 : tt.name
        })
      } finally {
        rt && (self.URL || self.webkitURL).revokeObjectURL(rt)
      }
    }
    class QL {
      constructor(tt) {
        Nt(this, "pendingCanvasMutations", new Map), Nt(this, "rafStamps", {
          latestId: 0,
          invokeId: null
        }), Nt(this, "mirror"), Nt(this, "mutationCb"), Nt(this, "resetObservers"), Nt(this, "frozen", !1), Nt(this, "locked", !1), Nt(this, "processMutation", ((tt, rt) => {
          !(this.rafStamps.invokeId && this.rafStamps.latestId !== this.rafStamps.invokeId) && this.rafStamps.invokeId || (this.rafStamps.invokeId = this.rafStamps.latestId), this.pendingCanvasMutations.has(tt) || this.pendingCanvasMutations.set(tt, []), this.pendingCanvasMutations.get(tt).push(rt)
        }));
        const {
          sampling: rt = "all",
          win: Bt,
          blockClass: kt,
          blockSelector: St,
          recordCanvas: gt,
          dataURLOptions: Lt
        } = tt;
        this.mutationCb = tt.mutationCb, this.mirror = tt.mirror, gt && "all" === rt && this.initCanvasMutationObserver(Bt, kt, St), gt && "number" === typeof rt && this.initCanvasFPSObserver(rt, Bt, kt, St, {
          dataURLOptions: Lt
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
      initCanvasFPSObserver(tt, rt, Bt, kt, St) {
        const Nt = WL(rt, Bt, kt, !0),
          gt = new Map,
          Lt = new XL;
        Lt.onmessage = tt => {
          const {
            id: rt
          } = tt.data;
          if (gt.set(rt, !1), !("base64" in tt.data)) return;
          const {
            base64: Bt,
            type: kt,
            width: St,
            height: Nt
          } = tt.data;
          this.mutationCb({
            id: rt,
            type: ag["2D"],
            commands: [{
              property: "clearRect",
              args: [0, 0, St, Nt]
            }, {
              property: "drawImage",
              args: [{
                rr_type: "ImageBitmap",
                args: [{
                  rr_type: "Blob",
                  data: [{
                    rr_type: "ArrayBuffer",
                    base64: Bt
                  }],
                  type: kt
                }]
              }, 0, 0]
            }]
          })
        };
        const Yt = 1e3 / tt;
        let Dt, dt = 0;
        const xt = tt => {
          dt && tt - dt < Yt || (dt = tt, (() => {
            const tt = [];
            return rt.document.querySelectorAll("canvas").forEach((rt => {
              Dg(rt, Bt, kt, !0) || tt.push(rt)
            })), tt
          })().forEach((async tt => {
            var rt;
            const Bt = this.mirror.getId(tt);
            if (gt.get(Bt)) return;
            if (0 === tt.width || 0 === tt.height) return;
            if (gt.set(Bt, !0), ["webgl", "webgl2"].includes(tt.__context)) {
              const Bt = tt.getContext(tt.__context);
              !1 === (null == (rt = null == Bt ? void 0 : Bt.getContextAttributes()) ? void 0 : rt.preserveDrawingBuffer) && Bt.clear(Bt.COLOR_BUFFER_BIT)
            }
            const kt = await createImageBitmap(tt);
            Lt.postMessage({
              id: Bt,
              bitmap: kt,
              width: tt.width,
              height: tt.height,
              dataURLOptions: St.dataURLOptions
            }, [kt])
          }))), Dt = requestAnimationFrame(xt)
        };
        Dt = requestAnimationFrame(xt), this.resetObservers = () => {
          Nt(), cancelAnimationFrame(Dt)
        }
      }
      initCanvasMutationObserver(tt, rt, Bt) {
        this.startRAFTimestamping(), this.startPendingCanvasMutationFlusher();
        const kt = WL(tt, rt, Bt, !1),
          St = function(tt, rt, Bt, kt) {
            const St = [],
              Nt = Object.getOwnPropertyNames(rt.CanvasRenderingContext2D.prototype);
            for (const gt of Nt) try {
              if ("function" !== typeof rt.CanvasRenderingContext2D.prototype[gt]) continue;
              const Nt = RN(rt.CanvasRenderingContext2D.prototype, gt, (function(St) {
                return function() {
                  for (var Nt = arguments.length, Lt = new Array(Nt), Yt = 0; Yt < Nt; Yt++) Lt[Yt] = arguments[Yt];
                  return Dg(this.canvas, Bt, kt, !0) || setTimeout((() => {
                    const Bt = ML(Lt, rt, this);
                    tt(this.canvas, {
                      type: ag["2D"],
                      property: gt,
                      args: Bt
                    })
                  }), 0), St.apply(this, Lt)
                }
              }));
              St.push(Nt)
            } catch {
              const Bt = Sg(rt.CanvasRenderingContext2D.prototype, gt, {
                set(rt) {
                  tt(this.canvas, {
                    type: ag["2D"],
                    property: gt,
                    args: [rt],
                    setter: !0
                  })
                }
              });
              St.push(Bt)
            }
            return () => {
              St.forEach((tt => tt()))
            }
          }(this.processMutation.bind(this), tt, rt, Bt),
          Nt = function(tt, rt, Bt, kt) {
            const St = [];
            return "undefined" !== typeof rt.WebGLRenderingContext && St.push(...fL(rt.WebGLRenderingContext.prototype, ag.WebGL, tt, Bt, kt, rt)), "undefined" !== typeof rt.WebGL2RenderingContext && St.push(...fL(rt.WebGL2RenderingContext.prototype, ag.WebGL2, tt, Bt, kt, rt)), () => {
              St.forEach((tt => tt()))
            }
          }(this.processMutation.bind(this), tt, rt, Bt);
        this.resetObservers = () => {
          kt(), St(), Nt()
        }
      }
      startPendingCanvasMutationFlusher() {
        requestAnimationFrame((() => this.flushPendingCanvasMutations()))
      }
      startRAFTimestamping() {
        const tt = rt => {
          this.rafStamps.latestId = rt, requestAnimationFrame(tt)
        };
        requestAnimationFrame(tt)
      }
      flushPendingCanvasMutations() {
        this.pendingCanvasMutations.forEach(((tt, rt) => {
          const Bt = this.mirror.getId(rt);
          this.flushPendingCanvasMutationFor(rt, Bt)
        })), requestAnimationFrame((() => this.flushPendingCanvasMutations()))
      }
      flushPendingCanvasMutationFor(tt, rt) {
        if (this.frozen || this.locked) return;
        const Bt = this.pendingCanvasMutations.get(tt);
        if (!Bt || -1 === rt) return;
        const kt = Bt.map((tt => {
            const {
              type: rt,
              ...Bt
            } = tt;
            return Bt
          })),
          {
            type: St
          } = Bt[0];
        this.mutationCb({
          id: rt,
          type: St,
          commands: kt
        }), this.pendingCanvasMutations.delete(tt)
      }
    }
    class wL {
      constructor(tt) {
        Nt(this, "trackedLinkElements", new WeakSet), Nt(this, "mutationCb"), Nt(this, "adoptedStyleSheetCb"), Nt(this, "styleMirror", new Og), this.mutationCb = tt.mutationCb, this.adoptedStyleSheetCb = tt.adoptedStyleSheetCb
      }
      attachLinkElement(tt, rt) {
        "_cssText" in rt.attributes && this.mutationCb({
          adds: [],
          removes: [],
          texts: [],
          attributes: [{
            id: rt.id,
            attributes: rt.attributes
          }]
        }), this.trackLinkElement(tt)
      }
      trackLinkElement(tt) {
        this.trackedLinkElements.has(tt) || (this.trackedLinkElements.add(tt), this.trackStylesheetInLinkElement(tt))
      }
      adoptStyleSheets(tt, rt) {
        if (0 === tt.length) return;
        const Bt = {
            id: rt,
            styleIds: []
          },
          kt = [];
        for (const St of tt) {
          let tt;
          this.styleMirror.has(St) ? tt = this.styleMirror.getId(St) : (tt = this.styleMirror.add(St), kt.push({
            styleId: tt,
            rules: Array.from(St.rules || CSSRule, ((tt, rt) => ({
              rule: Ot(tt, St.href),
              index: rt
            })))
          })), Bt.styleIds.push(tt)
        }
        kt.length > 0 && (Bt.styles = kt), this.adoptedStyleSheetCb(Bt)
      }
      reset() {
        this.styleMirror.reset(), this.trackedLinkElements = new WeakSet
      }
      trackStylesheetInLinkElement(tt) {}
    }
    class hL {
      constructor() {
        Nt(this, "nodeMap", new WeakMap), Nt(this, "active", !1)
      }
      inOtherBuffer(tt, rt) {
        const Bt = this.nodeMap.get(tt);
        return Bt && Array.from(Bt).some((tt => tt !== rt))
      }
      add(tt, rt) {
        this.active || (this.active = !0, requestAnimationFrame((() => {
          this.nodeMap = new WeakMap, this.active = !1
        }))), this.nodeMap.set(tt, (this.nodeMap.get(tt) || new Set).add(rt))
      }
      destroy() {}
    }
    let OL, jL, PL, cL = !1;
    try {
      if (2 !== Array.from([1], (tt => 2 * tt))[0]) {
        const tt = document.createElement("iframe");
        document.body.appendChild(tt), Array.from = (null == (kt = tt.contentWindow) ? void 0 : kt.Array.from) || Array.from, document.body.removeChild(tt)
      }
    } catch (UY) {
      console.debug("Unable to override Array.from", UY)
    }
    const bL = Pt();

    function mL() {
      let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const {
        emit: rt,
        checkoutEveryNms: Bt,
        checkoutEveryNth: kt,
        blockClass: St = "rr-block",
        blockSelector: Nt = null,
        ignoreClass: gt = "rr-ignore",
        ignoreSelector: Lt = null,
        maskTextClass: Yt = "rr-mask",
        maskTextSelector: Dt = null,
        inlineStylesheet: dt = !0,
        maskAllInputs: xt,
        maskInputOptions: nt,
        slimDOMOptions: Ut,
        maskInputFn: Mt,
        maskTextFn: it,
        hooks: Wt,
        packFn: ft,
        sampling: Kt = {},
        dataURLOptions: Zt = {},
        mousemoveWait: Xt,
        recordDOM: Qt = !0,
        recordCanvas: wt = !1,
        recordCrossOriginIframes: ht = !1,
        recordAfter: Ot = ("DOMContentLoaded" === tt.recordAfter ? tt.recordAfter : "load"),
        userTriggeredOnInput: Pt = !1,
        collectFonts: ct = !1,
        inlineImages: bt = !1,
        plugins: mt,
        keepIframeSrcFn: yt = () => !1,
        ignoreCSSAttributes: Ft = new Set([]),
        errorHandler: pt
      } = tt;
      zg = pt;
      const st = !ht || window.parent === window;
      let Ct = !1;
      if (!st) try {
        window.parent.document && (Ct = !1)
      } catch (It) {
        Ct = !0
      }
      if (st && !rt) throw new Error("emit function is required");
      if (!st && !Ct) return () => {};
      void 0 !== Xt && void 0 === Kt.mousemove && (Kt.mousemove = Xt), bL.reset();
      const Vt = !0 === xt ? {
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
        } : void 0 !== nt ? nt : {
          password: !0
        },
        Tt = Yr(Ut);
      let ut;
      Mg();
      let Jt = 0;
      const At = tt => {
        for (const rt of mt || []) rt.eventProcessor && (tt = rt.eventProcessor(tt));
        return ft && !Ct && (tt = ft(tt)), tt
      };
      OL = (tt, St) => {
        var Nt;
        const gt = tt;
        if (gt.timestamp = GN(), !(null == (Nt = og[0]) ? void 0 : Nt.isFrozen()) || gt.type === mg.FullSnapshot || gt.type === mg.IncrementalSnapshot && gt.data.source === yg.Mutation || og.forEach((tt => tt.unfreeze())), st) null == rt || rt(At(gt), St);
        else if (Ct) {
          const tt = {
            type: "rrweb",
            event: At(gt),
            origin: window.location.origin,
            isCheckout: St
          };
          window.parent.postMessage(tt, "*")
        }
        if (gt.type === mg.FullSnapshot) ut = gt, Jt = 0;
        else if (gt.type === mg.IncrementalSnapshot) {
          if (gt.data.source === yg.Mutation && gt.data.isAttachIframe) return;
          Jt++;
          const tt = kt && Jt >= kt,
            rt = Bt && gt.timestamp - ut.timestamp > Bt;
          (tt || rt) && jL(!0)
        }
      };
      const qt = tt => {
          OL({
            type: mg.IncrementalSnapshot,
            data: {
              source: yg.Mutation,
              ...tt
            }
          })
        },
        zt = tt => OL({
          type: mg.IncrementalSnapshot,
          data: {
            source: yg.Scroll,
            ...tt
          }
        }),
        lt = tt => OL({
          type: mg.IncrementalSnapshot,
          data: {
            source: yg.CanvasMutation,
            ...tt
          }
        }),
        ot = new wL({
          mutationCb: qt,
          adoptedStyleSheetCb: tt => OL({
            type: mg.IncrementalSnapshot,
            data: {
              source: yg.AdoptedStyleSheet,
              ...tt
            }
          })
        }),
        et = new gL({
          mirror: bL,
          mutationCb: qt,
          stylesheetManager: ot,
          recordCrossOriginIframes: ht,
          wrappedEmit: OL
        });
      for (const jt of mt || []) jt.getMirror && jt.getMirror({
        nodeMirror: bL,
        crossOriginIframeMirror: et.crossOriginIframeMirror,
        crossOriginIframeStyleMirror: et.crossOriginIframeStyleMirror
      });
      const Ht = new hL;
      PL = new QL({
        recordCanvas: wt,
        mutationCb: lt,
        win: window,
        blockClass: St,
        blockSelector: Nt,
        mirror: bL,
        sampling: Kt.canvas,
        dataURLOptions: Zt
      });
      const vt = new LL({
        mutationCb: qt,
        scrollCb: zt,
        bypassOptions: {
          blockClass: St,
          blockSelector: Nt,
          maskTextClass: Yt,
          maskTextSelector: Dt,
          inlineStylesheet: dt,
          maskInputOptions: Vt,
          dataURLOptions: Zt,
          maskTextFn: it,
          maskInputFn: Mt,
          recordCanvas: wt,
          inlineImages: bt,
          sampling: Kt,
          slimDOMOptions: Tt,
          iframeManager: et,
          stylesheetManager: ot,
          canvasManager: PL,
          keepIframeSrcFn: yt,
          processedNodeManager: Ht
        },
        mirror: bL
      });
      jL = function() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (!Qt) return;
        OL({
          type: mg.Meta,
          data: {
            href: window.location.href,
            width: Lg(),
            height: gg()
          }
        }, tt), ot.reset(), vt.init(), og.forEach((tt => tt.lock()));
        const rt = function(tt, rt) {
          const {
            mirror: Bt = new jt,
            blockClass: kt = "rr-block",
            blockSelector: St = null,
            maskTextClass: Nt = "rr-mask",
            maskTextSelector: gt = null,
            inlineStylesheet: Lt = !0,
            inlineImages: Yt = !1,
            recordCanvas: Dt = !1,
            maskAllInputs: dt = !1,
            maskTextFn: xt,
            maskInputFn: nt,
            slimDOM: Ut = !1,
            dataURLOptions: Mt,
            preserveWhiteSpace: it,
            onSerialize: Wt,
            onIframeLoad: ft,
            iframeLoadTimeout: Kt,
            onStylesheetLoad: Zt,
            stylesheetLoadTimeout: Xt,
            keepIframeSrcFn: Qt = () => !1
          } = rt;
          return Dr(tt, {
            doc: tt,
            mirror: Bt,
            blockClass: kt,
            blockSelector: St,
            maskTextClass: Nt,
            maskTextSelector: gt,
            skipChild: !1,
            inlineStylesheet: Lt,
            maskInputOptions: !0 === dt ? {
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
            } : !1 === dt ? {
              password: !0
            } : dt,
            maskTextFn: xt,
            maskInputFn: nt,
            slimDOMOptions: Yr(Ut),
            dataURLOptions: Mt,
            inlineImages: Yt,
            recordCanvas: Dt,
            preserveWhiteSpace: it,
            onSerialize: Wt,
            onIframeLoad: ft,
            iframeLoadTimeout: Kt,
            onStylesheetLoad: Zt,
            stylesheetLoadTimeout: Xt,
            keepIframeSrcFn: Qt,
            newlyAddedElement: !1
          })
        }(document, {
          mirror: bL,
          blockClass: St,
          blockSelector: Nt,
          maskTextClass: Yt,
          maskTextSelector: Dt,
          inlineStylesheet: dt,
          maskAllInputs: Vt,
          maskTextFn: it,
          maskInputFn: Mt,
          slimDOM: Tt,
          dataURLOptions: Zt,
          recordCanvas: wt,
          inlineImages: bt,
          onSerialize: tt => {
            fg(tt, bL) && et.addIframe(tt), Kg(tt, bL) && ot.trackLinkElement(tt), Xg(tt) && vt.addShadowRoot(EN.shadowRoot(tt), document)
          },
          onIframeLoad: (tt, rt) => {
            et.attachIframe(tt, rt), vt.observeAttachShadow(tt)
          },
          onStylesheetLoad: (tt, rt) => {
            ot.attachLinkElement(tt, rt)
          },
          keepIframeSrcFn: yt
        });
        if (!rt) return console.warn("Failed to snapshot the document");
        OL({
          type: mg.FullSnapshot,
          data: {
            node: rt,
            initialOffset: Ng(window)
          }
        }, tt), og.forEach((tt => tt.unlock())), document.adoptedStyleSheets && document.adoptedStyleSheets.length > 0 && ot.adoptStyleSheets(document.adoptedStyleSheets, bL.getId(document))
      };
      try {
        const tt = [],
          rt = tt => {
            var rt;
            return lg(BL)({
              mutationCb: qt,
              mousemoveCb: (tt, rt) => OL({
                type: mg.IncrementalSnapshot,
                data: {
                  source: rt,
                  positions: tt
                }
              }),
              mouseInteractionCb: tt => OL({
                type: mg.IncrementalSnapshot,
                data: {
                  source: yg.MouseInteraction,
                  ...tt
                }
              }),
              scrollCb: zt,
              viewportResizeCb: tt => OL({
                type: mg.IncrementalSnapshot,
                data: {
                  source: yg.ViewportResize,
                  ...tt
                }
              }),
              inputCb: tt => OL({
                type: mg.IncrementalSnapshot,
                data: {
                  source: yg.Input,
                  ...tt
                }
              }),
              mediaInteractionCb: tt => OL({
                type: mg.IncrementalSnapshot,
                data: {
                  source: yg.MediaInteraction,
                  ...tt
                }
              }),
              styleSheetRuleCb: tt => OL({
                type: mg.IncrementalSnapshot,
                data: {
                  source: yg.StyleSheetRule,
                  ...tt
                }
              }),
              styleDeclarationCb: tt => OL({
                type: mg.IncrementalSnapshot,
                data: {
                  source: yg.StyleDeclaration,
                  ...tt
                }
              }),
              canvasMutationCb: lt,
              fontCb: tt => OL({
                type: mg.IncrementalSnapshot,
                data: {
                  source: yg.Font,
                  ...tt
                }
              }),
              selectionCb: tt => {
                OL({
                  type: mg.IncrementalSnapshot,
                  data: {
                    source: yg.Selection,
                    ...tt
                  }
                })
              },
              customElementCb: tt => {
                OL({
                  type: mg.IncrementalSnapshot,
                  data: {
                    source: yg.CustomElement,
                    ...tt
                  }
                })
              },
              blockClass: St,
              ignoreClass: gt,
              ignoreSelector: Lt,
              maskTextClass: Yt,
              maskTextSelector: Dt,
              maskInputOptions: Vt,
              inlineStylesheet: dt,
              sampling: Kt,
              recordDOM: Qt,
              recordCanvas: wt,
              inlineImages: bt,
              userTriggeredOnInput: Pt,
              collectFonts: ct,
              doc: tt,
              maskInputFn: Mt,
              maskTextFn: it,
              keepIframeSrcFn: yt,
              blockSelector: Nt,
              slimDOMOptions: Tt,
              dataURLOptions: Zt,
              mirror: bL,
              iframeManager: et,
              stylesheetManager: ot,
              shadowDomManager: vt,
              processedNodeManager: Ht,
              canvasManager: PL,
              ignoreCSSAttributes: Ft,
              plugins: (null == (rt = null == mt ? void 0 : mt.filter((tt => tt.observer))) ? void 0 : rt.map((tt => ({
                observer: tt.observer,
                options: tt.options,
                callback: rt => OL({
                  type: mg.Plugin,
                  data: {
                    plugin: tt.name,
                    payload: rt
                  }
                })
              })))) || []
            }, Wt)
          };
        et.addLoadListener((Bt => {
          try {
            tt.push(rt(Bt.contentDocument))
          } catch (kt) {
            console.warn(kt)
          }
        }));
        const Bt = () => {
          jL(), tt.push(rt(document)), cL = !0
        };
        return ["interactive", "complete"].includes(document.readyState) ? Bt() : (tt.push(tg("DOMContentLoaded", (() => {
          OL({
            type: mg.DomContentLoaded,
            data: {}
          }), "DOMContentLoaded" === Ot && Bt()
        }))), tt.push(tg("load", (() => {
          OL({
            type: mg.Load,
            data: {}
          }), "load" === Ot && Bt()
        }), window))), () => {
          tt.forEach((tt => {
            try {
              tt()
            } catch (rt) {
              String(rt).toLowerCase().includes("cross-origin") || console.warn(rt)
            }
          })), Ht.destroy(), cL = !1, zg = void 0
        }
      } catch (Gt) {
        console.warn(Gt)
      }
    }

    function yL() {
      let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window,
        rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : document;
      if ("scrollBehavior" in rt.documentElement.style && !0 !== tt.__forceSmoothScrollPolyfill__) return;
      const Bt = tt.HTMLElement || tt.Element,
        kt = {
          scroll: tt.scroll || tt.scrollTo,
          scrollBy: tt.scrollBy,
          elementScroll: Bt.prototype.scroll || Lt,
          scrollIntoView: Bt.prototype.scrollIntoView
        },
        St = tt.performance && tt.performance.now ? tt.performance.now.bind(tt.performance) : Date.now;
      const Nt = (gt = tt.navigator.userAgent, new RegExp(["MSIE ", "Trident/", "Edge/"].join("|")).test(gt) ? 1 : 0);
      var gt;

      function Lt(tt, rt) {
        this.scrollLeft = tt, this.scrollTop = rt
      }

      function Yt(tt) {
        if (null === tt || "object" !== typeof tt || void 0 === tt.behavior || "auto" === tt.behavior || "instant" === tt.behavior) return !0;
        if ("object" === typeof tt && "smooth" === tt.behavior) return !1;
        throw new TypeError("behavior member of ScrollOptions " + tt.behavior + " is not a valid value for enumeration ScrollBehavior.")
      }

      function Dt(tt, rt) {
        return "Y" === rt ? tt.clientHeight + Nt < tt.scrollHeight : "X" === rt ? tt.clientWidth + Nt < tt.scrollWidth : void 0
      }

      function dt(rt, Bt) {
        const kt = tt.getComputedStyle(rt, null)["overflow" + Bt];
        return "auto" === kt || "scroll" === kt
      }

      function xt(tt) {
        const rt = Dt(tt, "Y") && dt(tt, "Y"),
          Bt = Dt(tt, "X") && dt(tt, "X");
        return rt || Bt
      }

      function nt(rt) {
        let Bt, kt, Nt, gt = (St() - rt.startTime) / 468;
        var Lt;
        gt = gt > 1 ? 1 : gt, Lt = gt, Bt = .5 * (1 - Math.cos(Math.PI * Lt)), kt = rt.startX + (rt.x - rt.startX) * Bt, Nt = rt.startY + (rt.y - rt.startY) * Bt, rt.method.call(rt.scrollable, kt, Nt), kt === rt.x && Nt === rt.y || tt.requestAnimationFrame(nt.bind(tt, rt))
      }

      function Ut(Bt, Nt, gt) {
        let Yt, Dt, dt, xt;
        const Ut = St();
        Bt === rt.body ? (Yt = tt, Dt = tt.scrollX || tt.pageXOffset, dt = tt.scrollY || tt.pageYOffset, xt = kt.scroll) : (Yt = Bt, Dt = Bt.scrollLeft, dt = Bt.scrollTop, xt = Lt), nt({
          scrollable: Yt,
          method: xt,
          startTime: Ut,
          startX: Dt,
          startY: dt,
          x: Nt,
          y: gt
        })
      }
      tt.scroll = tt.scrollTo = function() {
        void 0 !== arguments[0] && (!0 !== Yt(arguments[0]) ? Ut.call(tt, rt.body, void 0 !== arguments[0].left ? ~~arguments[0].left : tt.scrollX || tt.pageXOffset, void 0 !== arguments[0].top ? ~~arguments[0].top : tt.scrollY || tt.pageYOffset) : kt.scroll.call(tt, void 0 !== arguments[0].left ? arguments[0].left : "object" !== typeof arguments[0] ? arguments[0] : tt.scrollX || tt.pageXOffset, void 0 !== arguments[0].top ? arguments[0].top : void 0 !== arguments[1] ? arguments[1] : tt.scrollY || tt.pageYOffset))
      }, tt.scrollBy = function() {
        void 0 !== arguments[0] && (Yt(arguments[0]) ? kt.scrollBy.call(tt, void 0 !== arguments[0].left ? arguments[0].left : "object" !== typeof arguments[0] ? arguments[0] : 0, void 0 !== arguments[0].top ? arguments[0].top : void 0 !== arguments[1] ? arguments[1] : 0) : Ut.call(tt, rt.body, ~~arguments[0].left + (tt.scrollX || tt.pageXOffset), ~~arguments[0].top + (tt.scrollY || tt.pageYOffset)))
      }, Bt.prototype.scroll = Bt.prototype.scrollTo = function() {
        if (void 0 === arguments[0]) return;
        if (!0 === Yt(arguments[0])) {
          if ("number" === typeof arguments[0] && void 0 === arguments[1]) throw new SyntaxError("Value could not be converted");
          return void kt.elementScroll.call(this, void 0 !== arguments[0].left ? ~~arguments[0].left : "object" !== typeof arguments[0] ? ~~arguments[0] : this.scrollLeft, void 0 !== arguments[0].top ? ~~arguments[0].top : void 0 !== arguments[1] ? ~~arguments[1] : this.scrollTop)
        }
        const tt = arguments[0].left,
          rt = arguments[0].top;
        Ut.call(this, this, "undefined" === typeof tt ? this.scrollLeft : ~~tt, "undefined" === typeof rt ? this.scrollTop : ~~rt)
      }, Bt.prototype.scrollBy = function() {
        void 0 !== arguments[0] && (!0 !== Yt(arguments[0]) ? this.scroll({
          left: ~~arguments[0].left + this.scrollLeft,
          top: ~~arguments[0].top + this.scrollTop,
          behavior: arguments[0].behavior
        }) : kt.elementScroll.call(this, void 0 !== arguments[0].left ? ~~arguments[0].left + this.scrollLeft : ~~arguments[0] + this.scrollLeft, void 0 !== arguments[0].top ? ~~arguments[0].top + this.scrollTop : ~~arguments[1] + this.scrollTop))
      }, Bt.prototype.scrollIntoView = function() {
        if (!0 === Yt(arguments[0])) return void kt.scrollIntoView.call(this, void 0 === arguments[0] || arguments[0]);
        const Bt = function(tt) {
            for (; tt !== rt.body && !1 === xt(tt);) tt = tt.parentNode || tt.host;
            return tt
          }(this),
          St = Bt.getBoundingClientRect(),
          Nt = this.getBoundingClientRect();
        Bt !== rt.body ? (Ut.call(this, Bt, Bt.scrollLeft + Nt.left - St.left, Bt.scrollTop + Nt.top - St.top), "fixed" !== tt.getComputedStyle(Bt).position && tt.scrollBy({
          left: St.left,
          top: St.top,
          behavior: "smooth"
        })) : tt.scrollBy({
          left: Nt.left,
          top: Nt.top,
          behavior: "smooth"
        })
      }
    }
    mL.addCustomEvent = (tt, rt) => {
      if (!cL) throw new Error("please add custom event after start recording");
      OL({
        type: mg.Custom,
        data: {
          tag: tt,
          payload: rt
        }
      })
    }, mL.freezePage = () => {
      og.forEach((tt => tt.freeze()))
    }, mL.takeFullSnapshot = tt => {
      if (!cL) throw new Error("please take full snapshot after start recording");
      jL(tt)
    }, mL.mirror = bL;
    class FL {
      constructor() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
          rt = arguments.length > 1 ? arguments[1] : void 0;
        Nt(this, "timeOffset", 0), Nt(this, "speed"), Nt(this, "actions"), Nt(this, "raf", null), Nt(this, "lastTimestamp"), this.actions = tt, this.speed = rt.speed
      }
      addAction(tt) {
        const rt = !0 === this.raf;
        if (!this.actions.length || this.actions[this.actions.length - 1].delay <= tt.delay) this.actions.push(tt);
        else {
          const rt = this.findActionIndex(tt);
          this.actions.splice(rt, 0, tt)
        }
        rt && (this.raf = requestAnimationFrame(this.rafCheck.bind(this)))
      }
      start() {
        this.timeOffset = 0, this.lastTimestamp = performance.now(), this.raf = requestAnimationFrame(this.rafCheck.bind(this))
      }
      updateLiveTime() {
        !0 === this.raf && this.rafCheck()
      }
      rafCheck() {
        const tt = performance.now();
        for (this.timeOffset += (tt - this.lastTimestamp) * this.speed, this.lastTimestamp = tt; this.actions.length;) {
          const tt = this.actions[0];
          if (!(this.timeOffset >= tt.delay)) break;
          this.actions.shift(), tt.doAction()
        }
        this.actions.length > 0 ? this.raf = requestAnimationFrame(this.rafCheck.bind(this)) : this.raf = !0
      }
      clear() {
        this.raf && (!0 !== this.raf && cancelAnimationFrame(this.raf), this.raf = null), this.actions.length = 0
      }
      setSpeed(tt) {
        this.speed = tt
      }
      isActive() {
        return null !== this.raf
      }
      findActionIndex(tt) {
        let rt = 0,
          Bt = this.actions.length - 1;
        for (; rt <= Bt;) {
          const kt = Math.floor((rt + Bt) / 2);
          if (this.actions[kt].delay < tt.delay) rt = kt + 1;
          else {
            if (!(this.actions[kt].delay > tt.delay)) return kt + 1;
            Bt = kt - 1
          }
        }
        return rt
      }
    }

    function pL(tt, rt) {
      if (tt.type === mg.IncrementalSnapshot && tt.data.source === yg.MouseMove && tt.data.positions && tt.data.positions.length) {
        const Bt = tt.data.positions[0].timeOffset,
          kt = tt.timestamp + Bt;
        return tt.delay = kt - rt, kt - rt
      }
      return tt.delay = tt.timestamp - rt, tt.delay
    }

    function aL(tt, rt) {
      var Bt = "function" == typeof Symbol && tt[Symbol.iterator];
      if (!Bt) return tt;
      var kt, St, Nt = Bt.call(tt),
        gt = [];
      try {
        for (;
          (void 0 === rt || rt-- > 0) && !(kt = Nt.next()).done;) gt.push(kt.value)
      } catch (Lt) {
        St = {
          error: Lt
        }
      } finally {
        try {
          kt && !kt.done && (Bt = Nt.return) && Bt.call(Nt)
        } finally {
          if (St) throw St.error
        }
      }
      return gt
    }
    var sL, CL;
    (CL = sL || (sL = {}))[CL.NotStarted = 0] = "NotStarted", CL[CL.Running = 1] = "Running", CL[CL.Stopped = 2] = "Stopped";
    var VL = {
      type: "xstate.init"
    };

    function TL(tt) {
      return void 0 === tt ? [] : [].concat(tt)
    }

    function uL(tt) {
      return {
        type: "xstate.assign",
        assignment: tt
      }
    }

    function JL(tt, rt) {
      return "string" == typeof(tt = "string" == typeof tt && rt && rt[tt] ? rt[tt] : tt) ? {
        type: tt
      } : "function" == typeof tt ? {
        type: tt.name,
        exec: tt
      } : tt
    }

    function AL(tt) {
      return function(rt) {
        return tt === rt
      }
    }

    function qL(tt) {
      return "string" == typeof tt ? {
        type: tt
      } : tt
    }

    function zL(tt, rt) {
      return {
        value: tt,
        context: rt,
        actions: [],
        changed: !1,
        matches: AL(tt)
      }
    }

    function lL(tt, rt, Bt) {
      var kt = rt,
        St = !1;
      return [tt.filter((function(tt) {
        if ("xstate.assign" === tt.type) {
          St = !0;
          var rt = Object.assign({}, kt);
          return "function" == typeof tt.assignment ? rt = tt.assignment(kt, Bt) : Object.keys(tt.assignment).forEach((function(St) {
            rt[St] = "function" == typeof tt.assignment[St] ? tt.assignment[St](kt, Bt) : tt.assignment[St]
          })), kt = rt, !1
        }
        return !0
      })), kt, St]
    }

    function oL(tt, rt) {
      void 0 === rt && (rt = {});
      var Bt = aL(lL(TL(tt.states[tt.initial].entry).map((function(tt) {
          return JL(tt, rt.actions)
        })), tt.context, VL), 2),
        kt = Bt[0],
        St = Bt[1],
        Nt = {
          config: tt,
          _options: rt,
          initialState: {
            value: tt.initial,
            actions: kt,
            context: St,
            matches: AL(tt.initial)
          },
          transition: function(rt, Bt) {
            var kt, St, gt = "string" == typeof rt ? {
                value: rt,
                context: tt.context
              } : rt,
              Lt = gt.value,
              Yt = gt.context,
              Dt = qL(Bt),
              dt = tt.states[Lt];
            if (dt.on) {
              var xt = TL(dt.on[Dt.type]);
              try {
                for (var nt = function(tt) {
                    var rt = "function" == typeof Symbol && Symbol.iterator,
                      Bt = rt && tt[rt],
                      kt = 0;
                    if (Bt) return Bt.call(tt);
                    if (tt && "number" == typeof tt.length) return {
                      next: function() {
                        return tt && kt >= tt.length && (tt = void 0), {
                          value: tt && tt[kt++],
                          done: !tt
                        }
                      }
                    };
                    throw new TypeError(rt ? "Object is not iterable." : "Symbol.iterator is not defined.")
                  }(xt), Ut = nt.next(); !Ut.done; Ut = nt.next()) {
                  var Mt = Ut.value;
                  if (void 0 === Mt) return zL(Lt, Yt);
                  var it = "string" == typeof Mt ? {
                      target: Mt
                    } : Mt,
                    Wt = it.target,
                    ft = it.actions,
                    Kt = void 0 === ft ? [] : ft,
                    Zt = it.cond,
                    Xt = void 0 === Zt ? function() {
                      return !0
                    } : Zt,
                    Qt = void 0 === Wt,
                    wt = null != Wt ? Wt : Lt,
                    ht = tt.states[wt];
                  if (Xt(Yt, Dt)) {
                    var Ot = aL(lL((Qt ? TL(Kt) : [].concat(dt.exit, Kt, ht.entry).filter((function(tt) {
                        return tt
                      }))).map((function(tt) {
                        return JL(tt, Nt._options.actions)
                      })), Yt, Dt), 3),
                      jt = Ot[0],
                      Pt = Ot[1],
                      ct = Ot[2],
                      bt = null != Wt ? Wt : Lt;
                    return {
                      value: bt,
                      context: Pt,
                      actions: jt,
                      changed: Wt !== Lt || jt.length > 0 || ct,
                      matches: AL(bt)
                    }
                  }
                }
              } catch (CL) {
                kt = {
                  error: CL
                }
              } finally {
                try {
                  Ut && !Ut.done && (St = nt.return) && St.call(nt)
                } finally {
                  if (kt) throw kt.error
                }
              }
            }
            return zL(Lt, Yt)
          }
        };
      return Nt
    }
    var eL = function(tt, rt) {
      return tt.actions.forEach((function(Bt) {
        var kt = Bt.exec;
        return kt && kt(tt.context, rt)
      }))
    };

    function HL(tt) {
      var rt = tt.initialState,
        Bt = sL.NotStarted,
        kt = new Set,
        St = {
          _machine: tt,
          send: function(St) {
            Bt === sL.Running && (rt = tt.transition(rt, St), eL(rt, qL(St)), kt.forEach((function(tt) {
              return tt(rt)
            })))
          },
          subscribe: function(tt) {
            return kt.add(tt), tt(rt), {
              unsubscribe: function() {
                return kt.delete(tt)
              }
            }
          },
          start: function(kt) {
            if (kt) {
              var Nt = "object" == typeof kt ? kt : {
                context: tt.config.context,
                value: kt
              };
              rt = {
                value: Nt.value,
                actions: [],
                context: Nt.context,
                matches: AL(Nt.value)
              }
            }
            return Bt = sL.Running, eL(rt, VL), St
          },
          stop: function() {
            return Bt = sL.Stopped, kt.clear(), St
          },
          get state() {
            return rt
          },
          get status() {
            return Bt
          }
        };
      return St
    }

    function vL(tt, rt) {
      let {
        getCastFn: Bt,
        applyEventsSynchronously: kt,
        emitter: St
      } = rt;
      return HL(oL({
        id: "player",
        context: tt,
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
          castEvent: uL({
            lastPlayedEvent: (tt, rt) => "CAST_EVENT" === rt.type ? rt.payload.event : tt.lastPlayedEvent
          }),
          recordTimeOffset: uL(((tt, rt) => {
            let Bt = tt.timeOffset;
            return "payload" in rt && "timeOffset" in rt.payload && (Bt = rt.payload.timeOffset), {
              ...tt,
              timeOffset: Bt,
              baselineTime: tt.events[0].timestamp + Bt
            }
          })),
          play(tt) {
            var rt;
            const {
              timer: Nt,
              events: gt,
              baselineTime: Lt,
              lastPlayedEvent: Yt
            } = tt;
            Nt.clear();
            for (const Bt of gt) pL(Bt, Lt);
            const Dt = function(tt, rt) {
              for (let Bt = tt.length - 1; Bt >= 0; Bt--) {
                const kt = tt[Bt];
                if (kt.type === mg.Meta && kt.timestamp <= rt) return tt.slice(Bt)
              }
              return tt
            }(gt, Lt);
            let dt = null == Yt ? void 0 : Yt.timestamp;
            (null == Yt ? void 0 : Yt.type) === mg.IncrementalSnapshot && Yt.data.source === yg.MouseMove && (dt = Yt.timestamp + (null == (rt = Yt.data.positions[0]) ? void 0 : rt.timeOffset)), Lt < (dt || 0) && St.emit(Cg.PlayBack);
            const xt = new Array;
            for (const kt of Dt)
              if (!(dt && dt < Lt && (kt.timestamp <= dt || kt === Yt)))
                if (kt.timestamp < Lt) xt.push(kt);
                else {
                  const tt = Bt(kt, !1);
                  Nt.addAction({
                    doAction: () => {
                      tt()
                    },
                    delay: kt.delay
                  })
                } kt(xt), St.emit(Cg.Flush), Nt.start()
          },
          pause(tt) {
            tt.timer.clear()
          },
          resetLastPlayedEvent: uL((tt => ({
            ...tt,
            lastPlayedEvent: null
          }))),
          startLive: uL({
            baselineTime: (tt, rt) => (tt.timer.start(), "TO_LIVE" === rt.type && rt.payload.baselineTime ? rt.payload.baselineTime : Date.now())
          }),
          addEvent: uL(((tt, rt) => {
            const {
              baselineTime: kt,
              timer: St,
              events: Nt
            } = tt;
            if ("ADD_EVENT" === rt.type) {
              const {
                event: tt
              } = rt.payload;
              pL(tt, kt);
              let gt = Nt.length - 1;
              if (!Nt[gt] || Nt[gt].timestamp <= tt.timestamp) Nt.push(tt);
              else {
                let rt = -1,
                  Bt = 0;
                for (; Bt <= gt;) {
                  const rt = Math.floor((Bt + gt) / 2);
                  Nt[rt].timestamp <= tt.timestamp ? Bt = rt + 1 : gt = rt - 1
                } - 1 === rt && (rt = Bt), Nt.splice(rt, 0, tt)
              }
              const Lt = tt.timestamp < kt,
                Yt = Bt(tt, Lt);
              Lt ? Yt() : St.isActive() && St.addAction({
                doAction: () => {
                  Yt()
                },
                delay: tt.delay
              })
            }
            return {
              ...tt,
              events: Nt
            }
          }))
        }
      }))
    }
    const IL = new Map;

    function GL(tt, rt) {
      let Bt = IL.get(tt);
      return Bt || (Bt = new Map, IL.set(tt, Bt)), Bt.has(rt) || Bt.set(rt, []), Bt.get(rt)
    }

    function RL(tt, rt, Bt) {
      return async kt => {
        if (kt && "object" === typeof kt && "rr_type" in kt) {
          if (Bt && (Bt.isUnchanged = !1), "ImageBitmap" === kt.rr_type && "args" in kt) {
            const St = await RL(tt, rt, Bt)(kt.args);
            return await createImageBitmap.apply(null, St)
          }
          if ("index" in kt) {
            if (Bt || null === rt) return kt;
            const {
              rr_type: tt,
              index: St
            } = kt;
            return GL(rt, tt)[St]
          }
          if ("args" in kt) {
            const {
              rr_type: St,
              args: Nt
            } = kt;
            return new(0, window[St])(...await Promise.all(Nt.map(RL(tt, rt, Bt))))
          }
          if ("base64" in kt) return function(tt) {
            var rt, Bt, kt, St, Nt, gt = .75 * tt.length,
              Lt = tt.length,
              Yt = 0;
            "=" === tt[tt.length - 1] && (gt--, "=" === tt[tt.length - 2] && gt--);
            var Dt = new ArrayBuffer(gt),
              dt = new Uint8Array(Dt);
            for (rt = 0; rt < Lt; rt += 4) Bt = DL[tt.charCodeAt(rt)], kt = DL[tt.charCodeAt(rt + 1)], St = DL[tt.charCodeAt(rt + 2)], Nt = DL[tt.charCodeAt(rt + 3)], dt[Yt++] = Bt << 2 | kt >> 4, dt[Yt++] = (15 & kt) << 4 | St >> 2, dt[Yt++] = (3 & St) << 6 | 63 & Nt;
            return Dt
          }(kt.base64);
          if ("src" in kt) {
            const rt = tt.get(kt.src);
            if (rt) return rt;
            {
              const rt = new Image;
              return rt.src = kt.src, tt.set(kt.src, rt), rt
            }
          }
          if ("data" in kt && "Blob" === kt.rr_type) {
            const St = await Promise.all(kt.data.map(RL(tt, rt, Bt)));
            return new Blob(St, {
              type: kt.type
            })
          }
        } else if (Array.isArray(kt)) {
          return await Promise.all(kt.map(RL(tt, rt, Bt)))
        }
        return kt
      }
    }
    const EL = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject"];
    async function tY(tt) {
      let {
        mutation: rt,
        target: Bt,
        type: kt,
        imageMap: St,
        errorHandler: Nt
      } = tt;
      try {
        const tt = function(tt, rt) {
          try {
            return rt === ag.WebGL ? tt.getContext("webgl") || tt.getContext("experimental-webgl") : tt.getContext("webgl2")
          } catch (Bt) {
            return null
          }
        }(Bt, kt);
        if (!tt) return;
        if (rt.setter) return void(tt[rt.property] = rt.args[0]);
        const Nt = tt[rt.property],
          gt = await Promise.all(rt.args.map(RL(St, tt)));
        ! function(tt, rt) {
          if (!(null == rt ? void 0 : rt.constructor)) return;
          const {
            name: Bt
          } = rt.constructor;
          if (!EL.includes(Bt)) return;
          const kt = GL(tt, Bt);
          kt.includes(rt) || kt.push(rt)
        }(tt, Nt.apply(tt, gt))
      } catch (gt) {
        Nt(rt, gt)
      }
    }
    async function rY(tt) {
      let {
        event: rt,
        mutation: Bt,
        target: kt,
        imageMap: St,
        canvasEventMap: Nt,
        errorHandler: gt
      } = tt;
      try {
        const tt = Nt.get(rt) || Bt,
          Lt = "commands" in tt ? tt.commands : [tt];
        if ([ag.WebGL, ag.WebGL2].includes(Bt.type)) {
          for (let tt = 0; tt < Lt.length; tt++) {
            const rt = Lt[tt];
            await tY({
              mutation: rt,
              type: Bt.type,
              target: kt,
              imageMap: St,
              errorHandler: gt
            })
          }
          return
        }
        await async function(tt) {
          let {
            event: rt,
            mutations: Bt,
            target: kt,
            imageMap: St,
            errorHandler: Nt
          } = tt;
          const gt = kt.getContext("2d");
          if (!gt) return void Nt(Bt[0], new Error("Canvas context is null"));
          const Lt = Bt.map((async tt => Promise.all(tt.args.map(RL(St, gt)))));
          (await Promise.all(Lt)).forEach(((tt, kt) => {
            const Lt = Bt[kt];
            try {
              if (Lt.setter) return void(gt[Lt.property] = Lt.args[0]);
              const Bt = gt[Lt.property];
              "drawImage" === Lt.property && "string" === typeof Lt.args[0] ? (St.get(rt), Bt.apply(gt, Lt.args)) : Bt.apply(gt, tt)
            } catch (Yt) {
              Nt(Lt, Yt)
            }
          }))
        }({
          event: rt,
          mutations: Lt,
          target: kt,
          imageMap: St,
          errorHandler: gt
        })
      } catch (Lt) {
        gt(Bt, Lt)
      }
    }
    class BY {
      constructor(tt) {
        Nt(this, "mediaMap", new Map), Nt(this, "warn"), Nt(this, "service"), Nt(this, "speedService"), Nt(this, "emitter"), Nt(this, "getCurrentTime"), Nt(this, "metadataCallbackMap", new Map), this.warn = tt.warn, this.service = tt.service, this.speedService = tt.speedService, this.emitter = tt.emitter, this.getCurrentTime = tt.getCurrentTime, this.emitter.on(Cg.Start, this.start.bind(this)), this.emitter.on(Cg.SkipStart, this.start.bind(this)), this.emitter.on(Cg.Pause, this.pause.bind(this)), this.emitter.on(Cg.Finish, this.pause.bind(this)), this.speedService.subscribe((() => {
          this.syncAllMediaElements()
        }))
      }
      syncAllMediaElements() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          pause: !1
        };
        this.mediaMap.forEach(((rt, Bt) => {
          this.syncTargetWithState(Bt), tt.pause && Bt.pause()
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
      seekTo(tt) {
        let {
          time: rt,
          target: Bt,
          mediaState: kt
        } = tt;
        if (kt.isPlaying) {
          const tt = (rt - kt.lastInteractionTimeOffset) / 1e3 * kt.playbackRate,
            St = "duration" in Bt && Bt.duration;
          if (Number.isNaN(St)) return void this.waitForMetadata(Bt);
          let Nt = kt.currentTimeAtLastInteraction + tt;
          Bt.loop && !1 !== St && (Nt %= St), Bt.currentTime = Nt
        } else Bt.pause(), Bt.currentTime = kt.currentTimeAtLastInteraction
      }
      waitForMetadata(tt) {
        if (this.metadataCallbackMap.has(tt)) return;
        if (!("addEventListener" in tt)) return;
        const rt = () => {
          this.metadataCallbackMap.delete(tt);
          const rt = this.mediaMap.get(tt);
          rt && this.seekTo({
            time: this.getCurrentTime(),
            target: tt,
            mediaState: rt
          })
        };
        this.metadataCallbackMap.set(tt, rt), tt.addEventListener("loadedmetadata", rt, {
          once: !0
        })
      }
      getMediaStateFromMutation(tt) {
        let {
          target: rt,
          timeOffset: Bt,
          mutation: kt
        } = tt;
        const St = this.mediaMap.get(rt),
          {
            type: Nt,
            playbackRate: gt,
            currentTime: Lt,
            muted: Yt,
            volume: Dt,
            loop: dt
          } = kt;
        return {
          isPlaying: Nt === sg.Play || Nt !== sg.Pause && ((null == St ? void 0 : St.isPlaying) || null !== rt.getAttribute("autoplay")),
          currentTimeAtLastInteraction: Lt ?? (null == St ? void 0 : St.currentTimeAtLastInteraction) ?? 0,
          lastInteractionTimeOffset: Bt,
          playbackRate: gt ?? (null == St ? void 0 : St.playbackRate) ?? 1,
          volume: Dt ?? (null == St ? void 0 : St.volume) ?? 1,
          muted: Yt ?? (null == St ? void 0 : St.muted) ?? null === rt.getAttribute("muted"),
          loop: dt ?? (null == St ? void 0 : St.loop) ?? null === rt.getAttribute("loop")
        }
      }
      syncTargetWithState(tt) {
        const rt = this.mediaMap.get(tt);
        if (!rt) return;
        const {
          muted: Bt,
          loop: kt,
          volume: St,
          isPlaying: Nt
        } = rt, gt = this.service.state.matches("paused"), Lt = rt.playbackRate * this.speedService.state.context.timer.speed;
        try {
          this.seekTo({
            time: this.getCurrentTime(),
            target: tt,
            mediaState: rt
          }), tt.volume !== St && (tt.volume = St), tt.muted = Bt, tt.loop = kt, tt.playbackRate !== Lt && (tt.playbackRate = Lt), Nt && !gt ? tt.play() : tt.pause()
        } catch (Yt) {
          this.warn(`Failed to replay media interactions: ${Yt.message||Yt}`)
        }
      }
      addMediaElements(tt, rt, Bt) {
        if (!["AUDIO", "VIDEO"].includes(tt.nodeName)) return;
        const kt = tt,
          St = Bt.getMeta(kt);
        if (!St || !("attributes" in St)) return;
        const Nt = this.service.state.matches("paused"),
          gt = St.attributes;
        let Lt = !1;
        Lt = gt.rr_mediaState ? "played" === gt.rr_mediaState : null !== kt.getAttribute("autoplay"), Lt && Nt && kt.pause();
        let Yt = 1;
        "number" === typeof gt.rr_mediaPlaybackRate && (Yt = gt.rr_mediaPlaybackRate);
        let Dt = !1;
        Dt = "boolean" === typeof gt.rr_mediaMuted ? gt.rr_mediaMuted : null !== kt.getAttribute("muted");
        let dt = !1;
        dt = "boolean" === typeof gt.rr_mediaLoop ? gt.rr_mediaLoop : null !== kt.getAttribute("loop");
        let xt = 1;
        "number" === typeof gt.rr_mediaVolume && (xt = gt.rr_mediaVolume);
        let nt = 0;
        "number" === typeof gt.rr_mediaCurrentTime && (nt = gt.rr_mediaCurrentTime), this.mediaMap.set(kt, {
          isPlaying: Lt,
          currentTimeAtLastInteraction: nt,
          lastInteractionTimeOffset: rt,
          playbackRate: Yt,
          volume: xt,
          muted: Dt,
          loop: dt
        }), this.syncTargetWithState(kt)
      }
      mediaMutation(tt) {
        let {
          target: rt,
          timeOffset: Bt,
          mutation: kt
        } = tt;
        this.mediaMap.set(rt, this.getMediaStateFromMutation({
          target: rt,
          timeOffset: Bt,
          mutation: kt
        })), this.syncTargetWithState(rt)
      }
      isSupportedMediaElement(tt) {
        return ["AUDIO", "VIDEO"].includes(tt.nodeName)
      }
      reset() {
        this.mediaMap.clear()
      }
    }

    function kY(tt, rt) {
      if ("DIALOG" !== tt.nodeName || tt instanceof BN) return;
      const Bt = tt,
        kt = Bt.open,
        St = kt && Bt.matches("dialog:modal"),
        Nt = Bt.getAttribute("rr_open_mode"),
        gt = "string" === typeof(null == rt ? void 0 : rt.attributes.open) || "string" === typeof Bt.getAttribute("open"),
        Lt = "modal" === Nt;
      kt && !(St && "non-modal" === Nt || !St && Lt) || (Bt.isConnected ? (kt && Bt.close(), gt && (Lt ? Bt.showModal() : Bt.show())) : console.warn("dialog is not attached to the dom", Bt))
    }

    function SY(tt, rt) {
      if ("DIALOG" !== tt.nodeName || tt instanceof BN) return;
      const Bt = tt;
      Bt.isConnected ? null === rt.attributes.open && (Bt.removeAttribute("open"), Bt.removeAttribute("rr_open_mode")) : console.warn("dialog is not attached to the dom", Bt)
    }
    const NY = function(tt) {
        return {
          all: tt = tt || new Map,
          on: function(rt, Bt) {
            var kt = tt.get(rt);
            kt ? kt.push(Bt) : tt.set(rt, [Bt])
          },
          off: function(rt, Bt) {
            var kt = tt.get(rt);
            kt && (Bt ? kt.splice(kt.indexOf(Bt) >>> 0, 1) : tt.set(rt, []))
          },
          emit: function(rt, Bt) {
            var kt = tt.get(rt);
            kt && kt.slice().map((function(tt) {
              tt(Bt)
            })), (kt = tt.get("*")) && kt.slice().map((function(tt) {
              tt(rt, Bt)
            }))
          }
        }
      },
      gY = "[replayer]",
      LY = {
        duration: 500,
        lineCap: "round",
        lineWidth: 3,
        strokeStyle: "red"
      };

    function YY(tt) {
      return tt.type == mg.IncrementalSnapshot && (tt.data.source == yg.TouchMove || tt.data.source == yg.MouseInteraction && tt.data.type == Fg.TouchStart)
    }
    class DY {
      constructor(tt, rt) {
        var Bt = this;
        if (Nt(this, "wrapper"), Nt(this, "iframe"), Nt(this, "UNSAFE_replayCanvas", !1), Nt(this, "service"), Nt(this, "speedService"), Nt(this, "config"), Nt(this, "usingVirtualDom", !1), Nt(this, "virtualDom", new ON), Nt(this, "mouse"), Nt(this, "mouseTail", null), Nt(this, "tailPositions", []), Nt(this, "emitter", NY()), Nt(this, "nextUserInteractionEvent"), Nt(this, "legacy_missingNodeRetryMap", {}), Nt(this, "cache", RB()), Nt(this, "imageMap", new Map), Nt(this, "canvasEventMap", new Map), Nt(this, "mirror", Pt()), Nt(this, "styleMirror", new Og), Nt(this, "mediaManager"), Nt(this, "firstFullSnapshot", null), Nt(this, "newDocumentQueue", []), Nt(this, "mousePos", null), Nt(this, "touchActive", null), Nt(this, "lastMouseDownEvent", null), Nt(this, "lastHoveredRootNode"), Nt(this, "lastSelectionData", null), Nt(this, "constructedStyleMutations", []), Nt(this, "adoptedStyleSheets", []), Nt(this, "handleResize", (tt => {
            this.iframe.style.display = "inherit";
            for (const rt of [this.mouseTail, this.iframe]) rt && (rt.setAttribute("width", String(tt.width)), rt.setAttribute("height", String(tt.height)))
          })), Nt(this, "applyEventsSynchronously", (tt => {
            for (const rt of tt) {
              switch (rt.type) {
                case mg.DomContentLoaded:
                case mg.Load:
                  continue;
                case mg.FullSnapshot:
                case mg.Meta:
                case mg.Plugin:
                case mg.IncrementalSnapshot:
              }
              this.getCastFn(rt, !0)()
            }
          })), Nt(this, "getCastFn", (function(tt) {
            let rt, kt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            switch (tt.type) {
              case mg.DomContentLoaded:
              case mg.Load:
                break;
              case mg.Custom:
                rt = () => {
                  Bt.emitter.emit(Cg.CustomEvent, tt)
                };
                break;
              case mg.Meta:
                rt = () => Bt.emitter.emit(Cg.Resize, {
                  width: tt.data.width,
                  height: tt.data.height
                });
                break;
              case mg.FullSnapshot:
                rt = () => {
                  var rt;
                  if (Bt.firstFullSnapshot) {
                    if (Bt.firstFullSnapshot === tt) return void(Bt.firstFullSnapshot = !0)
                  } else Bt.firstFullSnapshot = !0;
                  Bt.mediaManager.reset(), Bt.styleMirror.reset(), Bt.rebuildFullSnapshot(tt, kt), null == (rt = Bt.iframe.contentWindow) || rt.scrollTo(tt.data.initialOffset)
                };
                break;
              case mg.IncrementalSnapshot:
                rt = () => {
                  if (Bt.applyIncremental(tt, kt), !kt && (tt === Bt.nextUserInteractionEvent && (Bt.nextUserInteractionEvent = null, Bt.backToNormal()), Bt.config.skipInactive && !Bt.nextUserInteractionEvent)) {
                    for (const rt of Bt.service.state.context.events)
                      if (!(rt.timestamp <= tt.timestamp) && Bt.isUserInteraction(rt)) {
                        rt.delay - tt.delay > Bt.config.inactivePeriodThreshold * Bt.speedService.state.context.timer.speed && (Bt.nextUserInteractionEvent = rt);
                        break
                      } if (Bt.nextUserInteractionEvent) {
                      const rt = Bt.nextUserInteractionEvent.delay - tt.delay,
                        kt = {
                          speed: Math.min(Math.round(rt / 5e3), Bt.config.maxSpeed)
                        };
                      Bt.speedService.send({
                        type: "FAST_FORWARD",
                        payload: kt
                      }), Bt.emitter.emit(Cg.SkipStart, kt)
                    }
                  }
                }
            }
            return () => {
              rt && rt();
              for (const rt of Bt.config.plugins || []) rt.handler && rt.handler(tt, kt, {
                replayer: Bt
              });
              Bt.service.send({
                type: "CAST_EVENT",
                payload: {
                  event: tt
                }
              });
              const St = Bt.service.state.context.events.length - 1;
              if (!Bt.config.liveMode && tt === Bt.service.state.context.events[St]) {
                const rt = () => {
                  St < Bt.service.state.context.events.length - 1 || (Bt.backToNormal(), Bt.service.send("END"), Bt.emitter.emit(Cg.Finish))
                };
                let kt = 50;
                tt.type === mg.IncrementalSnapshot && tt.data.source === yg.MouseMove && tt.data.positions.length && (kt += Math.max(0, -tt.data.positions[0].timeOffset)), setTimeout(rt, kt)
              }
              Bt.emitter.emit(Cg.EventCast, tt)
            }
          })), !(null == rt ? void 0 : rt.liveMode) && tt.length < 2) throw new Error("Replayer need at least 2 events.");
        const kt = {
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
          mouseTail: LY,
          useVirtualDom: !0,
          logger: console
        };
        this.config = Object.assign({}, kt, rt), this.handleResize = this.handleResize.bind(this), this.getCastFn = this.getCastFn.bind(this), this.applyEventsSynchronously = this.applyEventsSynchronously.bind(this), this.emitter.on(Cg.Resize, this.handleResize), this.setupDom();
        for (const Nt of this.config.plugins || []) Nt.getMirror && Nt.getMirror({
          nodeMirror: this.mirror
        });
        this.emitter.on(Cg.Flush, (() => {
          if (this.usingVirtualDom) {
            const Bt = {
              mirror: this.mirror,
              applyCanvas: (tt, rt, Bt) => {
                rY({
                  event: tt,
                  mutation: rt,
                  target: Bt,
                  imageMap: this.imageMap,
                  canvasEventMap: this.canvasEventMap,
                  errorHandler: this.warnCanvasMutationFailed.bind(this)
                })
              },
              applyInput: this.applyInput.bind(this),
              applyScroll: this.applyScroll.bind(this),
              applyStyleSheetMutation: (tt, rt) => {
                tt.source === yg.StyleSheetRule ? this.applyStyleSheetRule(tt, rt) : tt.source === yg.StyleDeclaration && this.applyStyleDeclaration(tt, rt)
              },
              afterAppend: (tt, rt) => {
                for (const Bt of this.config.plugins || []) Bt.onBuild && Bt.onBuild(tt, {
                  id: rt,
                  replayer: this
                })
              }
            };
            if (this.iframe.contentDocument) try {
              ZN(this.iframe.contentDocument, this.virtualDom, Bt, this.virtualDom.mirror)
            } catch (tt) {
              this.warn(tt)
            }
            if (this.virtualDom.destroyTree(), this.usingVirtualDom = !1, Object.keys(this.legacy_missingNodeRetryMap).length)
              for (const tt in this.legacy_missingNodeRetryMap) try {
                const rt = this.legacy_missingNodeRetryMap[tt],
                  kt = QN(rt.node, this.mirror, this.virtualDom.mirror);
                ZN(kt, rt.node, Bt, this.virtualDom.mirror), rt.node = kt
              } catch (rt) {
                this.warn(rt)
              }
            this.constructedStyleMutations.forEach((tt => {
              this.applyStyleSheetMutation(tt)
            })), this.constructedStyleMutations = [], this.adoptedStyleSheets.forEach((tt => {
              this.applyAdoptedStyleSheet(tt)
            })), this.adoptedStyleSheets = []
          }
          if (this.mousePos && (this.moveAndHover(this.mousePos.x, this.mousePos.y, this.mousePos.id, !0, this.mousePos.debugData), this.mousePos = null), !0 === this.touchActive ? this.mouse.classList.add("touch-active") : !1 === this.touchActive && this.mouse.classList.remove("touch-active"), this.touchActive = null, this.lastMouseDownEvent) {
            const [tt, rt] = this.lastMouseDownEvent;
            tt.dispatchEvent(rt)
          }
          this.lastMouseDownEvent = null, this.lastSelectionData && (this.applySelection(this.lastSelectionData), this.lastSelectionData = null)
        })), this.emitter.on(Cg.PlayBack, (() => {
          this.firstFullSnapshot = null, this.mirror.reset(), this.styleMirror.reset(), this.mediaManager.reset()
        }));
        const St = new FL([], {
          speed: this.config.speed
        });
        this.service = vL({
          events: tt.map((tt => rt && rt.unpackFn ? rt.unpackFn(tt) : tt)).sort(((tt, rt) => tt.timestamp - rt.timestamp)),
          timer: St,
          timeOffset: 0,
          baselineTime: 0,
          lastPlayedEvent: null
        }, {
          getCastFn: this.getCastFn,
          applyEventsSynchronously: this.applyEventsSynchronously,
          emitter: this.emitter
        }), this.service.start(), this.service.subscribe((tt => {
          this.emitter.emit(Cg.StateChange, {
            player: tt
          })
        })), this.speedService = HL(oL({
          id: "speed",
          context: {
            normalSpeed: -1,
            timer: St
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
            setSpeed: (tt, rt) => {
              "payload" in rt && tt.timer.setSpeed(rt.payload.speed)
            },
            recordSpeed: uL({
              normalSpeed: tt => tt.timer.speed
            }),
            restoreSpeed: tt => {
              tt.timer.setSpeed(tt.normalSpeed)
            }
          }
        })), this.speedService.start(), this.speedService.subscribe((tt => {
          this.emitter.emit(Cg.StateChange, {
            speed: tt
          })
        })), this.mediaManager = new BY({
          warn: this.warn.bind(this),
          service: this.service,
          speedService: this.speedService,
          emitter: this.emitter,
          getCurrentTime: this.getCurrentTime.bind(this)
        });
        const gt = this.service.state.context.events.find((tt => tt.type === mg.Meta)),
          Lt = this.service.state.context.events.find((tt => tt.type === mg.FullSnapshot));
        if (gt) {
          const {
            width: tt,
            height: rt
          } = gt.data;
          setTimeout((() => {
            this.emitter.emit(Cg.Resize, {
              width: tt,
              height: rt
            })
          }), 0)
        }
        Lt && setTimeout((() => {
          var tt;
          this.firstFullSnapshot || (this.firstFullSnapshot = Lt, this.rebuildFullSnapshot(Lt), null == (tt = this.iframe.contentWindow) || tt.scrollTo(Lt.data.initialOffset))
        }), 1), this.service.state.context.events.find(YY) && this.mouse.classList.add("touch-device")
      }
      get timer() {
        return this.service.state.context.timer
      }
      on(tt, rt) {
        return this.emitter.on(tt, rt), this
      }
      off(tt, rt) {
        return this.emitter.off(tt, rt), this
      }
      setConfig(tt) {
        Object.keys(tt).forEach((rt => {
          tt[rt], this.config[rt] = tt[rt]
        })), this.config.skipInactive || this.backToNormal(), "undefined" !== typeof tt.speed && this.speedService.send({
          type: "SET_SPEED",
          payload: {
            speed: tt.speed
          }
        }), "undefined" !== typeof tt.mouseTail && (!1 === tt.mouseTail ? this.mouseTail && (this.mouseTail.style.display = "none") : (this.mouseTail || (this.mouseTail = document.createElement("canvas"), this.mouseTail.width = Number.parseFloat(this.iframe.width), this.mouseTail.height = Number.parseFloat(this.iframe.height), this.mouseTail.classList.add("replayer-mouse-tail"), this.wrapper.insertBefore(this.mouseTail, this.iframe)), this.mouseTail.style.display = "inherit"))
      }
      getMetaData() {
        const tt = this.service.state.context.events[0],
          rt = this.service.state.context.events[this.service.state.context.events.length - 1];
        return {
          startTime: tt.timestamp,
          endTime: rt.timestamp,
          totalTime: rt.timestamp - tt.timestamp
        }
      }
      getCurrentTime() {
        return this.config.liveMode && this.timer.updateLiveTime(), this.timer.timeOffset + this.getTimeOffset()
      }
      getTimeOffset() {
        const {
          baselineTime: tt,
          events: rt
        } = this.service.state.context;
        return tt - rt[0].timestamp
      }
      getMirror() {
        return this.mirror
      }
      play() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        var rt, Bt;
        this.service.state.matches("paused") || this.service.send({
          type: "PAUSE"
        }), this.service.send({
          type: "PLAY",
          payload: {
            timeOffset: tt
          }
        }), null == (Bt = null == (rt = this.iframe.contentDocument) ? void 0 : rt.getElementsByTagName("html")[0]) || Bt.classList.remove("rrweb-paused"), this.emitter.emit(Cg.Start)
      }
      pause(tt) {
        var rt, Bt;
        void 0 === tt && this.service.state.matches("playing") && this.service.send({
          type: "PAUSE"
        }), "number" === typeof tt && (this.play(tt), this.service.send({
          type: "PAUSE"
        })), null == (Bt = null == (rt = this.iframe.contentDocument) ? void 0 : rt.getElementsByTagName("html")[0]) || Bt.classList.add("rrweb-paused"), this.emitter.emit(Cg.Pause)
      }
      resume() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        this.warn("The 'resume' was deprecated in 1.0. Please use 'play' method which has the same interface."), this.play(tt), this.emitter.emit(Cg.Resume)
      }
      destroy() {
        this.pause(), this.mirror.reset(), this.styleMirror.reset(), this.mediaManager.reset(), this.config.root.removeChild(this.wrapper), this.emitter.emit(Cg.Destroy)
      }
      startLive(tt) {
        this.service.send({
          type: "TO_LIVE",
          payload: {
            baselineTime: tt
          }
        })
      }
      addEvent(tt) {
        const rt = this.config.unpackFn ? this.config.unpackFn(tt) : tt;
        YY(rt) && this.mouse.classList.add("touch-device"), Promise.resolve().then((() => this.service.send({
          type: "ADD_EVENT",
          payload: {
            event: rt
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
        this.cache = RB()
      }
      setupDom() {
        this.wrapper = document.createElement("div"), this.wrapper.classList.add("replayer-wrapper"), this.config.root.appendChild(this.wrapper), this.mouse = document.createElement("div"), this.mouse.classList.add("replayer-mouse"), this.wrapper.appendChild(this.mouse), !1 !== this.config.mouseTail && (this.mouseTail = document.createElement("canvas"), this.mouseTail.classList.add("replayer-mouse-tail"), this.mouseTail.style.display = "inherit", this.wrapper.appendChild(this.mouseTail)), this.config.UNSAFE_replayCanvas ? (this.iframe = document.createElement("iframe"), this.iframe.setAttribute("sandbox", "allow-same-origin allow-scripts"), this.wrapper.appendChild(this.iframe), this.UNSAFE_replayCanvas = !0) : (this.iframe = function(tt) {
          var rt;
          if (!tt.root.isConnected) throw new Error(EB);
          const Bt = tt.root.ownerDocument.createElement("iframe");
          for (const [St, Nt] of Object.entries(tt.iframeAttributes || {})) "sandbox" !== St && Bt.setAttribute(St, Nt);
          Bt.setAttribute("sandbox", "allow-same-origin"), tt.root.appendChild(Bt);
          const kt = Bt.contentDocument;
          if (!kt || !Bt.contentWindow) throw null == (rt = Bt.parentNode) || rt.removeChild(Bt), new Error(EB);
          return tk.add(kt), Bt
        }({
          root: this.wrapper
        }), this.UNSAFE_replayCanvas = !1), this.iframe.style.display = "none", this.disableInteract(), this.iframe.contentWindow && this.iframe.contentDocument && (yL(this.iframe.contentWindow, this.iframe.contentDocument), Mg(this.iframe.contentWindow))
      }
      rebuildFullSnapshot(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (!this.iframe.contentDocument) return this.warn("Looks like your replayer has been destroyed.");
        Object.keys(this.legacy_missingNodeRetryMap).length && this.warn("Found unresolved missing node map", this.legacy_missingNodeRetryMap), this.legacy_missingNodeRetryMap = {};
        const Bt = [],
          kt = new Set,
          St = (rt, St) => {
            if ("DIALOG" === rt.nodeName && kt.add(rt), this.collectIframeAndAttachDocument(Bt, rt), this.mediaManager.isSupportedMediaElement(rt)) {
              const {
                events: Bt
              } = this.service.state.context;
              this.mediaManager.addMediaElements(rt, tt.timestamp - Bt[0].timestamp, this.mirror)
            }
            for (const tt of this.config.plugins || []) tt.onBuild && tt.onBuild(rt, {
              id: St,
              replayer: this
            })
          };
        this.usingVirtualDom && (this.virtualDom.destroyTree(), this.usingVirtualDom = !1), this.mirror.reset(), Nk(tt.data.node, {
          doc: this.iframe.contentDocument,
          afterAppend: St,
          cache: this.cache,
          mirror: this.mirror,
          UNSAFE_allowUnprotectedRebuild: this.UNSAFE_replayCanvas
        }), St(this.iframe.contentDocument, tt.data.node.id);
        for (const {
            mutationInQueue: Lt,
            builtNode: Yt
          }
          of Bt) this.attachDocumentToIframe(Lt, Yt), this.newDocumentQueue = this.newDocumentQueue.filter((tt => tt !== Lt));
        const {
          documentElement: Nt,
          head: gt
        } = this.iframe.contentDocument;
        this.insertStyleRules(Nt, gt), kt.forEach((tt => kY(tt))), this.service.state.matches("playing") || this.iframe.contentDocument.getElementsByTagName("html")[0].classList.add("rrweb-paused"), this.emitter.emit(Cg.FullsnapshotRebuilded, tt), rt || this.waitForStylesheetLoad(), this.config.UNSAFE_replayCanvas && this.preloadAllImages()
      }
      insertStyleRules(tt, rt) {
        var Bt;
        const kt = (St = this.config.blockClass, [`.${St} { background: currentColor }`, "noscript { display: none !important; }"]).concat(this.config.insertStyleRules);
        var St;
        if (this.config.pauseAnimation && kt.push("html.rrweb-paused *, html.rrweb-paused *:before, html.rrweb-paused *:after { animation-play-state: paused !important; }"), kt.length)
          if (this.usingVirtualDom) {
            const Bt = this.virtualDom.createElement("style");
            this.virtualDom.mirror.add(Bt, uN(Bt, this.virtualDom.unserializedId)), tt.insertBefore(Bt, rt), Bt.rules.push({
              source: yg.StyleSheetRule,
              adds: kt.map(((tt, rt) => ({
                rule: tt,
                index: rt
              })))
            })
          } else {
            const St = document.createElement("style");
            tt.insertBefore(St, rt);
            for (let tt = 0; tt < kt.length; tt++) null == (Bt = St.sheet) || Bt.insertRule(kt[tt], tt)
          }
      }
      attachDocumentToIframe(tt, rt) {
        const Bt = this.usingVirtualDom ? this.virtualDom.mirror : this.mirror,
          kt = [],
          St = new Set,
          Nt = (tt, Nt) => {
            "DIALOG" === tt.nodeName && St.add(tt), this.collectIframeAndAttachDocument(kt, tt);
            const gt = Bt.getMeta(tt);
            if ((null == gt ? void 0 : gt.type) === Vg.Element && "HTML" === (null == gt ? void 0 : gt.tagName.toUpperCase())) {
              const {
                documentElement: tt,
                head: Bt
              } = rt.contentDocument;
              this.insertStyleRules(tt, Bt)
            }
            if (!this.usingVirtualDom)
              for (const rt of this.config.plugins || []) rt.onBuild && rt.onBuild(tt, {
                id: Nt,
                replayer: this
              })
          };
        Sk(tt.node, {
          doc: rt.contentDocument,
          mirror: Bt,
          hackCss: !0,
          skipChild: !1,
          afterAppend: Nt,
          cache: this.cache
        }), Nt(rt.contentDocument, tt.node.id);
        for (const {
            mutationInQueue: gt,
            builtNode: Lt
          }
          of kt) this.attachDocumentToIframe(gt, Lt), this.newDocumentQueue = this.newDocumentQueue.filter((tt => tt !== gt));
        St.forEach((tt => kY(tt)))
      }
      collectIframeAndAttachDocument(tt, rt) {
        if (fg(rt, this.mirror)) {
          const Bt = this.newDocumentQueue.find((tt => tt.parentId === this.mirror.getId(rt)));
          Bt && tt.push({
            mutationInQueue: Bt,
            builtNode: rt
          })
        }
      }
      waitForStylesheetLoad() {
        var tt;
        const rt = null == (tt = this.iframe.contentDocument) ? void 0 : tt.head;
        if (rt) {
          const tt = new Set;
          let Bt, kt = this.service.state;
          const St = () => {
            kt = this.service.state
          };
          this.emitter.on(Cg.Start, St), this.emitter.on(Cg.Pause, St);
          const Nt = () => {
            this.emitter.off(Cg.Start, St), this.emitter.off(Cg.Pause, St)
          };
          rt.querySelectorAll('link[rel="stylesheet"]').forEach((rt => {
            rt.sheet || (tt.add(rt), rt.addEventListener("load", (() => {
              tt.delete(rt), 0 === tt.size && -1 !== Bt && (kt.matches("playing") && this.play(this.getCurrentTime()), this.emitter.emit(Cg.LoadStylesheetEnd), Bt && clearTimeout(Bt), Nt())
            })))
          })), tt.size > 0 && (this.service.send({
            type: "PAUSE"
          }), this.emitter.emit(Cg.LoadStylesheetStart), Bt = setTimeout((() => {
            kt.matches("playing") && this.play(this.getCurrentTime()), Bt = -1, Nt()
          }), this.config.loadTimeout))
        }
      }
      async preloadAllImages() {
        const tt = [];
        for (const rt of this.service.state.context.events)
          if (rt.type === mg.IncrementalSnapshot && rt.data.source === yg.CanvasMutation) {
            tt.push(this.deserializeAndPreloadCanvasEvents(rt.data, rt));
            ("commands" in rt.data ? rt.data.commands : [rt.data]).forEach((tt => {
              this.preloadImages(tt, rt)
            }))
          } return Promise.all(tt)
      }
      preloadImages(tt, rt) {
        if ("drawImage" === tt.property && "string" === typeof tt.args[0] && !this.imageMap.has(rt)) {
          const tt = document.createElement("canvas"),
            rt = tt.getContext("2d"),
            Bt = null == rt ? void 0 : rt.createImageData(tt.width, tt.height);
          null == rt || rt.putImageData(Bt, 0, 0)
        }
      }
      async deserializeAndPreloadCanvasEvents(tt, rt) {
        if (!this.canvasEventMap.has(rt)) {
          const Bt = {
            isUnchanged: !0
          };
          if ("commands" in tt) {
            const kt = await Promise.all(tt.commands.map((async tt => {
              const rt = await Promise.all(tt.args.map(RL(this.imageMap, null, Bt)));
              return {
                ...tt,
                args: rt
              }
            })));
            !1 === Bt.isUnchanged && this.canvasEventMap.set(rt, {
              ...tt,
              commands: kt
            })
          } else {
            const kt = await Promise.all(tt.args.map(RL(this.imageMap, null, Bt)));
            !1 === Bt.isUnchanged && this.canvasEventMap.set(rt, {
              ...tt,
              args: kt
            })
          }
        }
      }
      applyIncremental(tt, rt) {
        var Bt, kt, St;
        const {
          data: Nt
        } = tt;
        switch (Nt.source) {
          case yg.Mutation:
            try {
              this.applyMutation(Nt, rt)
            } catch (gt) {
              this.warn(`Exception in mutation ${gt.message||gt}`, Nt)
            }
            break;
          case yg.Drag:
          case yg.TouchMove:
          case yg.MouseMove:
            if (rt) {
              const tt = Nt.positions[Nt.positions.length - 1];
              this.mousePos = {
                x: tt.x,
                y: tt.y,
                id: tt.id,
                debugData: Nt
              }
            } else Nt.positions.forEach((Bt => {
              const kt = {
                doAction: () => {
                  this.moveAndHover(Bt.x, Bt.y, Bt.id, rt, Nt)
                },
                delay: Bt.timeOffset + tt.timestamp - this.service.state.context.baselineTime
              };
              this.timer.addAction(kt)
            })), this.timer.addAction({
              doAction() {},
              delay: tt.delay - (null == (Bt = Nt.positions[0]) ? void 0 : Bt.timeOffset)
            });
            break;
          case yg.MouseInteraction: {
            if (-1 === Nt.id) break;
            const tt = new Event(bt(Fg[Nt.type])),
              Bt = this.mirror.getNode(Nt.id);
            if (!Bt) return this.debugNodeNotFound(Nt, Nt.id);
            this.emitter.emit(Cg.MouseInteraction, {
              type: Nt.type,
              target: Bt
            });
            const {
              triggerFocus: kt
            } = this.config;
            switch (Nt.type) {
              case Fg.Blur:
                "blur" in Bt && Bt.blur();
                break;
              case Fg.Focus:
                kt && Bt.focus && Bt.focus({
                  preventScroll: !0
                });
                break;
              case Fg.Click:
              case Fg.TouchStart:
              case Fg.TouchEnd:
              case Fg.MouseDown:
              case Fg.MouseUp:
                rt ? (Nt.type === Fg.TouchStart ? this.touchActive = !0 : Nt.type === Fg.TouchEnd && (this.touchActive = !1), Nt.type === Fg.MouseDown ? this.lastMouseDownEvent = [Bt, tt] : Nt.type === Fg.MouseUp && (this.lastMouseDownEvent = null), this.mousePos = {
                  x: Nt.x || 0,
                  y: Nt.y || 0,
                  id: Nt.id,
                  debugData: Nt
                }) : (Nt.type === Fg.TouchStart && (this.tailPositions.length = 0), this.moveAndHover(Nt.x || 0, Nt.y || 0, Nt.id, rt, Nt), Nt.type === Fg.Click ? (this.mouse.classList.remove("active"), this.mouse.offsetWidth, this.mouse.classList.add("active")) : Nt.type === Fg.TouchStart ? (this.mouse.offsetWidth, this.mouse.classList.add("touch-active")) : Nt.type === Fg.TouchEnd ? this.mouse.classList.remove("touch-active") : Bt.dispatchEvent(tt));
                break;
              case Fg.TouchCancel:
                rt ? this.touchActive = !1 : this.mouse.classList.remove("touch-active");
                break;
              default:
                Bt.dispatchEvent(tt)
            }
            break
          }
          case yg.Scroll:
            if (-1 === Nt.id) break;
            if (this.usingVirtualDom) {
              const tt = this.virtualDom.mirror.getNode(Nt.id);
              if (!tt) return this.debugNodeNotFound(Nt, Nt.id);
              tt.scrollData = Nt;
              break
            }
            this.applyScroll(Nt, rt);
            break;
          case yg.ViewportResize:
            this.emitter.emit(Cg.Resize, {
              width: Nt.width,
              height: Nt.height
            });
            break;
          case yg.Input:
            if (-1 === Nt.id) break;
            if (this.usingVirtualDom) {
              const tt = this.virtualDom.mirror.getNode(Nt.id);
              if (!tt) return this.debugNodeNotFound(Nt, Nt.id);
              tt.inputData = Nt;
              break
            }
            this.applyInput(Nt);
            break;
          case yg.MediaInteraction: {
            const rt = this.usingVirtualDom ? this.virtualDom.mirror.getNode(Nt.id) : this.mirror.getNode(Nt.id);
            if (!rt) return this.debugNodeNotFound(Nt, Nt.id);
            const Bt = rt,
              {
                events: kt
              } = this.service.state.context;
            this.mediaManager.mediaMutation({
              target: Bt,
              timeOffset: tt.timestamp - kt[0].timestamp,
              mutation: Nt
            });
            break
          }
          case yg.StyleSheetRule:
          case yg.StyleDeclaration:
            this.usingVirtualDom ? Nt.styleId ? this.constructedStyleMutations.push(Nt) : Nt.id && (null == (kt = this.virtualDom.mirror.getNode(Nt.id)) || kt.rules.push(Nt)) : this.applyStyleSheetMutation(Nt);
            break;
          case yg.CanvasMutation:
            if (!this.config.UNSAFE_replayCanvas) return;
            if (this.usingVirtualDom) {
              const rt = this.virtualDom.mirror.getNode(Nt.id);
              if (!rt) return this.debugNodeNotFound(Nt, Nt.id);
              rt.canvasMutations.push({
                event: tt,
                mutation: Nt
              })
            } else {
              const rt = this.mirror.getNode(Nt.id);
              if (!rt) return this.debugNodeNotFound(Nt, Nt.id);
              rY({
                event: tt,
                mutation: Nt,
                target: rt,
                imageMap: this.imageMap,
                canvasEventMap: this.canvasEventMap,
                errorHandler: this.warnCanvasMutationFailed.bind(this)
              })
            }
            break;
          case yg.Font:
            try {
              const tt = new FontFace(Nt.family, Nt.buffer ? new Uint8Array(JSON.parse(Nt.fontSource)) : Nt.fontSource, Nt.descriptors);
              null == (St = this.iframe.contentDocument) || St.fonts.add(tt)
            } catch (gt) {
              this.warn(gt)
            }
            break;
          case yg.Selection:
            if (rt) {
              this.lastSelectionData = Nt;
              break
            }
            this.applySelection(Nt);
            break;
          case yg.AdoptedStyleSheet:
            this.usingVirtualDom ? this.adoptedStyleSheets.push(Nt) : this.applyAdoptedStyleSheet(Nt)
        }
      }
      applyMutation(tt, rt) {
        if (this.config.useVirtualDom && !this.usingVirtualDom && rt && (this.usingVirtualDom = !0, VN(this.iframe.contentDocument, this.mirror, this.virtualDom), Object.keys(this.legacy_missingNodeRetryMap).length))
          for (const Yt in this.legacy_missingNodeRetryMap) try {
            const tt = this.legacy_missingNodeRetryMap[Yt],
              rt = CN(tt.node, this.virtualDom, this.mirror);
            rt && (tt.node = rt)
          } catch (Lt) {
            this.warn(Lt)
          }
        const Bt = this.usingVirtualDom ? this.virtualDom.mirror : this.mirror;
        tt.removes = tt.removes.filter((rt => !!Bt.getNode(rt.id) || (this.warnNodeNotFound(tt, rt.id), !1))), tt.removes.forEach((rt => {
          var kt;
          const St = Bt.getNode(rt.id);
          if (!St) return;
          let Nt = Bt.getNode(rt.parentId);
          if (!Nt) return this.warnNodeNotFound(tt, rt.parentId);
          if (rt.isShadow && Xg(Nt) && (Nt = Nt.shadowRoot), Bt.removeNodeFromMap(St), Nt) try {
            Nt.removeChild(St), this.usingVirtualDom && "#text" === St.nodeName && "STYLE" === Nt.nodeName && (null == (kt = Nt.rules) ? void 0 : kt.length) > 0 && (Nt.rules = [])
          } catch (Lt) {
            if (!(Lt instanceof DOMException)) throw Lt;
            this.warn("parent could not remove child in mutation", Nt, St, tt)
          }
        }));
        const kt = {
            ...this.legacy_missingNodeRetryMap
          },
          St = [],
          Nt = tt => {
            var rt, Nt;
            if (!this.iframe.contentDocument) return this.warn("Looks like your replayer has been destroyed.");
            let gt = Bt.getNode(tt.parentId);
            if (!gt) return tt.node.type === Vg.Document ? this.newDocumentQueue.push(tt) : St.push(tt);
            tt.node.isShadow && (Xg(gt) || gt.attachShadow({
              mode: "open"
            }), gt = gt.shadowRoot);
            let Lt = null,
              Yt = null;
            if (tt.previousId && (Lt = Bt.getNode(tt.previousId)), tt.nextId && (Yt = Bt.getNode(tt.nextId)), (tt => {
                let rt = null;
                return tt.nextId && (rt = Bt.getNode(tt.nextId)), null !== tt.nextId && void 0 !== tt.nextId && -1 !== tt.nextId && !rt
              })(tt)) return St.push(tt);
            if (tt.node.rootId && !Bt.getNode(tt.node.rootId)) return;
            const Dt = tt.node.rootId ? Bt.getNode(tt.node.rootId) : this.usingVirtualDom ? this.virtualDom : this.iframe.contentDocument;
            if (fg(gt, Bt)) return void this.attachDocumentToIframe(tt, gt);
            const dt = (tt, rt) => {
                if (!this.usingVirtualDom) {
                  kY(tt);
                  for (const Bt of this.config.plugins || []) Bt.onBuild && Bt.onBuild(tt, {
                    id: rt,
                    replayer: this
                  })
                }
              },
              xt = Sk(tt.node, {
                doc: Dt,
                mirror: Bt,
                skipChild: !0,
                hackCss: !0,
                cache: this.cache,
                afterAppend: dt
              });
            if (-1 === tt.previousId || -1 === tt.nextId) return void(kt[tt.node.id] = {
              node: xt,
              mutation: tt
            });
            const nt = Bt.getMeta(gt);
            if (nt && nt.type === Vg.Element && tt.node.type === Vg.Text) {
              const tt = Array.isArray(gt.childNodes) ? gt.childNodes : Array.from(gt.childNodes);
              if ("textarea" === nt.tagName)
                for (const rt of tt) rt.nodeType === gt.TEXT_NODE && gt.removeChild(rt);
              else if ("style" === nt.tagName && 1 === tt.length)
                for (const rt of tt) rt.nodeType !== gt.TEXT_NODE || Bt.hasNode(rt) || (xt.textContent = rt.textContent, gt.removeChild(rt))
            } else if ((null == nt ? void 0 : nt.type) === Vg.Document) {
              const Bt = gt;
              tt.node.type === Vg.DocumentType && (null == (rt = Bt.childNodes[0]) ? void 0 : rt.nodeType) === Node.DOCUMENT_TYPE_NODE && Bt.removeChild(Bt.childNodes[0]), "HTML" === xt.nodeName && Bt.documentElement && Bt.removeChild(Bt.documentElement)
            }
            if (Lt && Lt.nextSibling && Lt.nextSibling.parentNode ? gt.insertBefore(xt, Lt.nextSibling) : Yt && Yt.parentNode ? gt.contains(Yt) ? gt.insertBefore(xt, Yt) : gt.insertBefore(xt, null) : gt.appendChild(xt), dt(xt, tt.node.id), this.usingVirtualDom && "#text" === xt.nodeName && "STYLE" === gt.nodeName && (null == (Nt = gt.rules) ? void 0 : Nt.length) > 0 && (gt.rules = []), fg(xt, this.mirror)) {
              const tt = this.mirror.getId(xt),
                rt = this.newDocumentQueue.find((rt => rt.parentId === tt));
              rt && (this.attachDocumentToIframe(rt, xt), this.newDocumentQueue = this.newDocumentQueue.filter((tt => tt !== rt)))
            }(tt.previousId || tt.nextId) && this.legacy_resolveMissingNode(kt, gt, xt, tt)
          };
        tt.adds.forEach((tt => {
          Nt(tt)
        }));
        const gt = Date.now();
        for (; St.length;) {
          const tt = ig(St);
          if (St.length = 0, Date.now() - gt > 500) {
            this.warn("Timeout in the loop, please check the resolve tree data:", tt);
            break
          }
          for (const rt of tt) {
            Bt.getNode(rt.value.parentId) ? Wg(rt, (tt => {
              Nt(tt)
            })) : this.debug("Drop resolve tree since there is no parent for the root node.", rt)
          }
        }
        Object.keys(kt).length && Object.assign(this.legacy_missingNodeRetryMap, kt), hg(tt.texts).forEach((rt => {
          var kt;
          const St = Bt.getNode(rt.id);
          if (!St) {
            if (tt.removes.find((tt => tt.id === rt.id))) return;
            return this.warnNodeNotFound(tt, rt.id)
          }
          const Nt = St.parentElement;
          if (rt.value && Nt && "STYLE" === Nt.tagName ? St.textContent = GB(rt.value, this.cache) : St.textContent = rt.value, this.usingVirtualDom) {
            const tt = St.parentNode;
            (null == (kt = null == tt ? void 0 : tt.rules) ? void 0 : kt.length) > 0 && (tt.rules = [])
          }
        })), tt.attributes.forEach((rt => {
          var kt;
          const St = Bt.getNode(rt.id);
          if (!St) {
            if (tt.removes.find((tt => tt.id === rt.id))) return;
            return this.warnNodeNotFound(tt, rt.id)
          }
          for (const tt in rt.attributes)
            if ("string" === typeof tt) {
              const gt = rt.attributes[tt];
              if (null === gt) St.removeAttribute(tt), "open" === tt && SY(St, rt);
              else if ("string" === typeof gt) try {
                if ("_cssText" === tt && ("LINK" === St.nodeName || "STYLE" === St.nodeName)) try {
                  const tt = Bt.getMeta(St),
                    kt = Sk({
                      ...tt,
                      attributes: {
                        ...tt.attributes,
                        ...rt.attributes
                      }
                    }, {
                      doc: St.ownerDocument,
                      mirror: Bt,
                      skipChild: !0,
                      hackCss: !0,
                      cache: this.cache
                    });
                  Object.assign(tt.attributes, rt.attributes);
                  const Nt = St.nextSibling,
                    gt = St.parentNode;
                  if (kt && gt) {
                    gt.removeChild(St), gt.insertBefore(kt, Nt), Bt.replace(rt.id, kt);
                    break
                  }
                } catch (Nt) {}
                if ("value" === tt && "TEXTAREA" === St.nodeName) {
                  const tt = St;
                  tt.childNodes.forEach((rt => tt.removeChild(rt)));
                  const rt = null == (kt = St.ownerDocument) ? void 0 : kt.createTextNode(gt);
                  rt && tt.appendChild(rt)
                } else St.setAttribute(tt, gt);
                "rr_open_mode" === tt && "DIALOG" === St.nodeName && kY(St, rt)
              } catch (Lt) {
                this.warn("An error occurred may due to the checkout feature.", Lt)
              } else if ("style" === tt) {
                const tt = gt,
                  rt = St;
                for (const Bt in tt)
                  if (!1 === tt[Bt]) rt.style.removeProperty(Bt);
                  else if (tt[Bt] instanceof Array) {
                  const kt = tt[Bt];
                  rt.style.setProperty(Bt, kt[0], kt[1])
                } else {
                  const kt = tt[Bt];
                  rt.style.setProperty(Bt, kt)
                }
              }
            }
        }))
      }
      applyScroll(tt, rt) {
        var Bt, kt;
        const St = this.mirror.getNode(tt.id);
        if (!St) return this.debugNodeNotFound(tt, tt.id);
        const Nt = this.mirror.getMeta(St);
        if (St === this.iframe.contentDocument) null == (Bt = this.iframe.contentWindow) || Bt.scrollTo({
          top: tt.y,
          left: tt.x,
          behavior: rt ? "auto" : "smooth"
        });
        else if ((null == Nt ? void 0 : Nt.type) === Vg.Document) null == (kt = St.defaultView) || kt.scrollTo({
          top: tt.y,
          left: tt.x,
          behavior: rt ? "auto" : "smooth"
        });
        else try {
          St.scrollTo({
            top: tt.y,
            left: tt.x,
            behavior: rt ? "auto" : "smooth"
          })
        } catch (gt) {}
      }
      applyInput(tt) {
        const rt = this.mirror.getNode(tt.id);
        if (!rt) return this.debugNodeNotFound(tt, tt.id);
        try {
          rt.checked = tt.isChecked, rt.value = tt.text
        } catch (Bt) {}
      }
      applySelection(tt) {
        try {
          const rt = new Set,
            Bt = tt.Kn.map((tt => {
              let {
                start: Bt,
                startOffset: kt,
                end: St,
                endOffset: Nt
              } = tt;
              const gt = this.mirror.getNode(Bt),
                Lt = this.mirror.getNode(St);
              if (!gt || !Lt) return;
              const Yt = new Range;
              Yt.setStart(gt, kt), Yt.setEnd(Lt, Nt);
              const Dt = gt.ownerDocument,
                dt = null == Dt ? void 0 : Dt.getSelection();
              return dt && rt.add(dt), {
                range: Yt,
                selection: dt
              }
            }));
          rt.forEach((tt => tt.removeAllRanges())), Bt.forEach((tt => {
            var rt;
            return tt && (null == (rt = tt.selection) ? void 0 : rt.addRange(tt.range))
          }))
        } catch (rt) {}
      }
      applyStyleSheetMutation(tt) {
        var rt;
        let Bt = null;
        tt.styleId ? Bt = this.styleMirror.getStyle(tt.styleId) : tt.id && (Bt = (null == (rt = this.mirror.getNode(tt.id)) ? void 0 : rt.sheet) || null), Bt && (tt.source === yg.StyleSheetRule ? this.applyStyleSheetRule(tt, Bt) : tt.source === yg.StyleDeclaration && this.applyStyleDeclaration(tt, Bt))
      }
      applyStyleSheetRule(tt, rt) {
        var Bt, kt, St, Nt;
        if (null == (Bt = tt.adds) || Bt.forEach((tt => {
            let {
              rule: Bt,
              index: kt
            } = tt;
            try {
              if (Array.isArray(kt)) {
                const {
                  positions: tt,
                  index: St
                } = wg(kt), Nt = Qg(rt.cssRules, tt);
                null == Nt || Nt.insertRule(Bt, St)
              } else {
                const tt = void 0 === kt ? void 0 : Math.min(kt, rt.cssRules.length);
                null == rt || rt.insertRule(Bt, tt)
              }
            } catch (St) {}
          })), null == (kt = tt.removes) || kt.forEach((tt => {
            let {
              index: Bt
            } = tt;
            try {
              if (Array.isArray(Bt)) {
                const {
                  positions: tt,
                  index: kt
                } = wg(Bt), St = Qg(rt.cssRules, tt);
                null == St || St.deleteRule(kt || 0)
              } else null == rt || rt.deleteRule(Bt)
            } catch (kt) {}
          })), "string" === typeof tt.replace) try {
          null == (St = rt.replace) || St.call(rt, tt.replace)
        } catch (gt) {}
        if ("string" === typeof tt.replaceSync) try {
          null == (Nt = rt.replaceSync) || Nt.call(rt, tt.replaceSync)
        } catch (gt) {}
      }
      applyStyleDeclaration(tt, rt) {
        if (tt.set) {
          const Bt = Qg(rt.rules, tt.index);
          (null == Bt ? void 0 : Bt.style) && Bt.style.setProperty(tt.set.property, tt.set.value, tt.set.priority)
        }
        if (tt.remove) {
          const Bt = Qg(rt.rules, tt.index);
          (null == Bt ? void 0 : Bt.style) && Bt.style.removeProperty(tt.remove.property)
        }
      }
      applyAdoptedStyleSheet(tt) {
        var rt;
        const Bt = this.mirror.getNode(tt.id);
        if (!Bt) return;
        null == (rt = tt.styles) || rt.forEach((tt => {
          var rt;
          let kt = null,
            St = null;
          if (Xg(Bt) ? St = (null == (rt = Bt.ownerDocument) ? void 0 : rt.defaultView) || null : "#document" === Bt.nodeName && (St = Bt.defaultView), St) try {
            kt = new St.CSSStyleSheet, this.styleMirror.add(kt, tt.styleId), this.applyStyleSheetRule({
              source: yg.StyleSheetRule,
              adds: tt.rules
            }, kt)
          } catch (Nt) {}
        }));
        let kt = 0;
        const St = (tt, rt) => {
          const Bt = rt.map((tt => this.styleMirror.getStyle(tt))).filter((tt => null !== tt));
          Xg(tt) ? tt.shadowRoot.adoptedStyleSheets = Bt : "#document" === tt.nodeName && (tt.adoptedStyleSheets = Bt), Bt.length !== rt.length && kt < 10 && (setTimeout((() => St(tt, rt)), 0 + 100 * kt), kt++)
        };
        St(Bt, tt.styleIds)
      }
      legacy_resolveMissingNode(tt, rt, Bt, kt) {
        const {
          previousId: St,
          nextId: Nt
        } = kt, gt = St && tt[St], Lt = Nt && tt[Nt];
        if (gt) {
          const {
            node: kt,
            mutation: St
          } = gt;
          rt.insertBefore(kt, Bt), delete tt[St.node.id], delete this.legacy_missingNodeRetryMap[St.node.id], (St.previousId || St.nextId) && this.legacy_resolveMissingNode(tt, rt, kt, St)
        }
        if (Lt) {
          const {
            node: kt,
            mutation: St
          } = Lt;
          rt.insertBefore(kt, Bt.nextSibling), delete tt[St.node.id], delete this.legacy_missingNodeRetryMap[St.node.id], (St.previousId || St.nextId) && this.legacy_resolveMissingNode(tt, rt, kt, St)
        }
      }
      moveAndHover(tt, rt, Bt, kt, St) {
        const Nt = this.mirror.getNode(Bt);
        if (!Nt) return this.debugNodeNotFound(St, Bt);
        const gt = Zg(Nt, this.iframe),
          Lt = tt * gt.absoluteScale + gt.x,
          Yt = rt * gt.absoluteScale + gt.y;
        this.mouse.style.left = `${Lt}px`, this.mouse.style.top = `${Yt}px`, kt || this.drawMouseTail({
          x: Lt,
          y: Yt
        }), this.hoverElements(Nt)
      }
      drawMouseTail(tt) {
        if (!this.mouseTail) return;
        const {
          lineCap: rt,
          lineWidth: Bt,
          strokeStyle: kt,
          duration: St
        } = !0 === this.config.mouseTail ? LY : Object.assign({}, LY, this.config.mouseTail), Nt = () => {
          if (!this.mouseTail) return;
          const tt = this.mouseTail.getContext("2d");
          tt && this.tailPositions.length && (tt.clearRect(0, 0, this.mouseTail.width, this.mouseTail.height), tt.beginPath(), tt.lineWidth = Bt, tt.lineCap = rt, tt.strokeStyle = kt, tt.moveTo(this.tailPositions[0].x, this.tailPositions[0].y), this.tailPositions.forEach((rt => tt.lineTo(rt.x, rt.y))), tt.stroke())
        };
        this.tailPositions.push(tt), Nt(), setTimeout((() => {
          this.tailPositions = this.tailPositions.filter((rt => rt !== tt)), Nt()
        }), St / this.speedService.state.context.timer.speed)
      }
      hoverElements(tt) {
        var rt;
        null == (rt = this.lastHoveredRootNode || this.iframe.contentDocument) || rt.querySelectorAll(".\\:hover").forEach((tt => {
          tt.classList.remove(":hover")
        })), this.lastHoveredRootNode = tt.getRootNode();
        let Bt = tt;
        for (; Bt;) Bt.classList && Bt.classList.add(":hover"), Bt = Bt.parentElement
      }
      isUserInteraction(tt) {
        return tt.type === mg.IncrementalSnapshot && (tt.data.source > yg.Mutation && tt.data.source <= yg.Input)
      }
      backToNormal() {
        this.nextUserInteractionEvent = null, this.speedService.state.matches("normal") || (this.speedService.send({
          type: "BACK_TO_NORMAL"
        }), this.emitter.emit(Cg.SkipEnd, {
          speed: this.speedService.state.context.normalSpeed
        }))
      }
      warnNodeNotFound(tt, rt) {
        this.warn(`Node with id '${rt}' not found. `, tt)
      }
      warnCanvasMutationFailed(tt, rt) {
        this.warn("Has error on canvas update", rt, "canvas mutation:", tt)
      }
      debugNodeNotFound(tt, rt) {
        this.debug(`Node with id '${rt}' not found. `, tt)
      }
      warn() {
        if (this.config.showWarning) {
          for (var tt = arguments.length, rt = new Array(tt), Bt = 0; Bt < tt; Bt++) rt[Bt] = arguments[Bt];
          this.config.logger.warn(gY, ...rt)
        }
      }
      debug() {
        if (this.config.showDebug) {
          for (var tt = arguments.length, rt = new Array(tt), Bt = 0; Bt < tt; Bt++) rt[Bt] = arguments[Bt];
          this.config.logger.log(gY, ...rt)
        }
      }
    }
    const {
      addCustomEvent: dY
    } = mL, {
      freezePage: xY
    } = mL, {
      takeFullSnapshot: nY
    } = mL
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);