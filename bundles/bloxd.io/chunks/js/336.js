/*! For license information please see 72s1ex.336.edca8c1e.chunk.js.LICENSE.txt */
export const id = 336;
export const ids = [336];
export const modules = {
  43799: (II, LI, eI) => {
    eI.d(LI, {
      b: () => WK,
      f: () => FK,
      i: () => lK,
      j: () => Sf
    });
    var AI, XI = Object.defineProperty,
      aI = (II, LI, eI) => ((II, LI, eI) => LI in II ? XI(II, LI, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: eI
      }) : II[LI] = eI)(II, "symbol" !== typeof LI ? LI + "" : LI, eI),
      KI = Object.defineProperty,
      SI = (II, LI, eI) => ((II, LI, eI) => LI in II ? KI(II, LI, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: eI
      }) : II[LI] = eI)(II, "symbol" !== typeof LI ? LI + "" : LI, eI),
      fI = (II => (II[II.Document = 0] = "Document", II[II.DocumentType = 1] = "DocumentType", II[II.Element = 2] = "Element", II[II.Text = 3] = "Text", II[II.CDATA = 4] = "CDATA", II[II.Comment = 5] = "Comment", II))(fI || {});
    const GI = {
        Node: ["childNodes", "parentNode", "parentElement", "textContent", "ownerDocument", "firstChild", "lastChild", "nextSibling", "previousSibling"],
        ShadowRoot: ["host", "styleSheets"],
        Element: ["shadowRoot", "querySelector", "querySelectorAll"],
        MutationObserver: []
      },
      uI = {
        Node: ["contains", "getRootNode"],
        ShadowRoot: ["getSelection"],
        Element: [],
        MutationObserver: ["constructor"]
      },
      yI = {},
      TI = {};

    function HI(II) {
      if (yI[II]) return yI[II];
      const LI = globalThis[II],
        eI = LI.prototype,
        AI = II in GI ? GI[II] : void 0,
        XI = Boolean(AI && AI.every((II => {
          var LI, AI;
          return Boolean(null == (AI = null == (LI = Object.getOwnPropertyDescriptor(eI, II)) ? void 0 : LI.get) ? void 0 : AI.toString().includes("[native code]"))
        }))),
        aI = II in uI ? uI[II] : void 0,
        KI = Boolean(aI && aI.every((II => {
          var LI;
          return "function" === typeof eI[II] && (null == (LI = eI[II]) ? void 0 : LI.toString().includes("[native code]"))
        })));
      if (XI && KI && !globalThis.Zone) return yI[II] = LI.prototype, LI.prototype;
      try {
        const AI = document.createElement("iframe");
        AI.style.display = "none", document.body.appendChild(AI);
        const XI = AI.contentWindow;
        if (!XI) return LI.prototype;
        const aI = XI[II].prototype;
        if (!aI) return AI.remove(), eI;
        const KI = navigator.userAgent;
        return KI.includes("Safari") && !KI.includes("Chrome") ? (AI.classList.add("rr-block"), AI.setAttribute("__rrwebUntaintedMutationObserver", ""), TI[II] = () => AI.remove()) : AI.remove(), yI[II] = aI
      } catch {
        return eI
      }
    }
    const vI = {};

    function cI(II, LI, eI) {
      var AI, XI;
      const aI = null == (AI = vI[II]) ? void 0 : AI[eI];
      if (aI) return aI.call(LI);
      const KI = HI(II),
        SI = null == (XI = Object.getOwnPropertyDescriptor(KI, eI)) ? void 0 : XI.get;
      return SI ? ((vI[II] || (vI[II] = {}))[eI] = SI, SI.call(LI)) : LI[eI]
    }
    const JI = {};

    function BI(II, LI, eI) {
      const AI = `${II}.${String(eI)}`;
      if (JI[AI]) return JI[AI].bind(LI);
      const XI = HI(II)[eI];
      return "function" !== typeof XI ? LI[eI] : (JI[AI] = XI, XI.bind(LI))
    }
    let hI = Date.now;
    /[1-9][0-9]{12}/.test(Date.now().toString()) || (hI = () => (new Date).getTime());
    const pI = {
      ownerDocument: function(II) {
        return cI("Node", II, "ownerDocument")
      },
      childNodes: function(II) {
        return cI("Node", II, "childNodes")
      },
      parentNode: function(II) {
        return cI("Node", II, "parentNode")
      },
      parentElement: function(II) {
        return cI("Node", II, "parentElement")
      },
      textContent: function(II) {
        return cI("Node", II, "textContent")
      },
      firstChild: function(II) {
        return cI("Node", II, "firstChild")
      },
      lastChild: function(II) {
        return cI("Node", II, "lastChild")
      },
      nextSibling: function(II) {
        return cI("Node", II, "nextSibling")
      },
      previousSibling: function(II) {
        return cI("Node", II, "previousSibling")
      },
      contains: function(II, LI) {
        return BI("Node", II, "contains")(LI)
      },
      getRootNode: function(II) {
        return BI("Node", II, "getRootNode")()
      },
      host: function(II) {
        return II && "host" in II ? cI("ShadowRoot", II, "host") : null
      },
      styleSheets: function(II) {
        return II.styleSheets
      },
      shadowRoot: function(II) {
        return II && "shadowRoot" in II ? cI("Element", II, "shadowRoot") : null
      },
      querySelector: function(II, LI) {
        return cI("Element", II, "querySelector")(LI)
      },
      querySelectorAll: function(II, LI) {
        return cI("Element", II, "querySelectorAll")(LI)
      },
      nowTimestamp: hI,
      mutationObserverCtor: function() {
        return [HI("MutationObserver").constructor, TI.MutationObserver ?? (() => {})]
      },
      patch: function(II, LI, eI) {
        try {
          if (!(LI in II)) return () => {};
          const AI = II[LI],
            XI = eI(AI);
          return "function" === typeof XI && (XI.prototype = XI.prototype || {}, Object.defineProperties(XI, {
            __rrweb_original__: {
              enumerable: !1,
              value: AI
            }
          })), II[LI] = XI, () => {
            II[LI] = AI
          }
        } catch {
          return () => {}
        }
      }
    };

    function zI(II) {
      return II.nodeType === II.ELEMENT_NODE
    }

    function dI(II) {
      const LI = II && "host" in II && "mode" in II && pI.host(II) || null;
      return Boolean(LI && "shadowRoot" in LI && pI.shadowRoot(LI) === II)
    }

    function CI(II) {
      return "[object ShadowRoot]" === Object.prototype.toString.call(II)
    }

    function wI(II) {
      try {
        const eI = II.rules || II.cssRules;
        if (!eI) return null;
        let AI = II.href;
        !AI && II.ownerNode && (AI = II.ownerNode.baseURI);
        const XI = Array.from(eI, (II => mI(II, AI))).join("");
        return (LI = XI).includes(" background-clip: text;") && !LI.includes(" -webkit-background-clip: text;") && (LI = LI.replace(/\sbackground-clip:\s*text;/g, " -webkit-background-clip: text; background-clip: text;")), LI
      } catch (eI) {
        return null
      }
      var LI
    }

    function mI(II, LI) {
      if (function(II) {
          return "styleSheet" in II
        }(II)) {
        let LI;
        try {
          LI = wI(II.styleSheet) || function(II) {
            const {
              cssText: LI
            } = II;
            if (LI.split('"').length < 3) return LI;
            const eI = ["@import", `url(${JSON.stringify(II.href)})`];
            return "" === II.layerName ? eI.push("layer") : II.layerName && eI.push(`layer(${II.layerName})`), II.supportsText && eI.push(`supports(${II.supportsText})`), II.media.length && eI.push(II.media.mediaText), eI.join(" ") + ";"
          }(II)
        } catch (eI) {
          LI = II.cssText
        }
        return II.styleSheet.href ? jI(LI, II.styleSheet.href) : LI
      } {
        let eI = II.cssText;
        return function(II) {
          return "selectorText" in II
        }(II) && II.selectorText.includes(":") && (eI = function(II) {
          const LI = /(\[(?:[\w-]+)[^\\])(:(?:[\w-]+)\])/gm;
          return II.replace(LI, "$1\\$2")
        }(eI)), LI ? jI(eI, LI) : eI
      }
    }
    class UI {
      constructor() {
        SI(this, "idNodeMap", new Map), SI(this, "nodeMetaMap", new WeakMap)
      }
      getId(II) {
        var LI;
        if (!II) return -1;
        return (null == (LI = this.getMeta(II)) ? void 0 : LI.id) ?? -1
      }
      wZ(II) {
        return this.idNodeMap.get(II) || null
      }
      getIds() {
        return Array.from(this.idNodeMap.keys())
      }
      getMeta(II) {
        return this.nodeMetaMap.get(II) || null
      }
      removeNodeFromMap(II) {
        const LI = this.getId(II);
        this.idNodeMap.delete(LI), II.childNodes && II.childNodes.forEach((II => this.removeNodeFromMap(II)))
      }
      has(II) {
        return this.idNodeMap.has(II)
      }
      hasNode(II) {
        return this.nodeMetaMap.has(II)
      }
      add(II, LI) {
        const eI = LI.id;
        this.idNodeMap.set(eI, II), this.nodeMetaMap.set(II, LI)
      }
      replace(II, LI) {
        const eI = this.wZ(II);
        if (eI) {
          const II = this.nodeMetaMap.get(eI);
          II && this.nodeMetaMap.set(LI, II)
        }
        this.idNodeMap.set(II, LI)
      }
      reset() {
        this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
      }
    }

    function sI() {
      return new UI
    }

    function WI(II) {
      let {
        element: LI,
        maskInputOptions: eI,
        tagName: AI,
        type: XI,
        value: aI,
        maskInputFn: KI
      } = II, SI = aI || "";
      const fI = XI && FI(XI);
      return (eI[AI.toLowerCase()] || fI && eI[fI]) && (SI = KI ? KI(SI, LI) : "*".repeat(SI.length)), SI
    }

    function FI(II) {
      return II.toLowerCase()
    }
    const lI = "__rrweb_original__";

    function nI(II) {
      const LI = II.type;
      return II.hasAttribute("data-rr-is-password") ? "password" : LI ? FI(LI) : null
    }

    function DI(II, LI) {
      let eI;
      try {
        eI = new URL(II, LI ?? window.location.href)
      } catch (XI) {
        return null
      }
      const AI = eI.pathname.match(/\.([0-9a-z]+)(?:$)/i);
      return (null == AI ? void 0 : AI[1]) ?? null
    }
    const OI = /url\((?:(')([^']*)'|(")(.*?)"|([^)]*))\)/gm,
      MI = /^(?:[a-z+]+:)?\/\//i,
      NI = /^www\..*/i,
      ZI = /^(data:)([^,]*),(.*)/i;

    function jI(II, LI) {
      return (II || "").replace(OI, ((II, eI, AI, XI, aI, KI) => {
        const SI = AI || aI || KI,
          fI = eI || XI || "";
        if (!SI) return II;
        if (MI.test(SI) || NI.test(SI)) return `url(${fI}${SI}${fI})`;
        if (ZI.test(SI)) return `url(${fI}${SI}${fI})`;
        if ("/" === SI[0]) return `url(${fI}${function(II){let LI="";return LI=II.indexOf("//")>-1?II.split("/").slice(0,3).join("/"):II.split("/")[0],LI=LI.split("?")[0],LI}(LI)+SI}${fI})`;
        const GI = SI.split("#")[0],
          uI = SI.substring(GI.length),
          yI = LI.split("#")[0].split("/"),
          TI = GI.split("/");
        yI.pop();
        for (const LI of TI) "." !== LI && (".." === LI ? yI.pop() : yI.push(LI));
        return `url(${fI}${yI.join("/")}${uI}${fI})`
      }))
    }
    const QI = "(?:/\\*[^*]*\\*/)|[\\s;]",
      iI = new RegExp(`${QI}|\\b(0)px?`, "g"),
      VI = new RegExp(QI, "g");

    function EI(II) {
      return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? II.replace(VI, "") : II.replace(iI, "$1")
    }

    function xI(II, LI) {
      return function(II, LI) {
        let eI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const AI = Array.from(LI.childNodes),
          XI = [];
        let aI = 0;
        if (AI.length > 1 && II && "string" === typeof II) {
          let LI = EI(II, eI);
          const KI = LI.length / II.length;
          for (let SI = 1; SI < AI.length; SI++)
            if (AI[SI].textContent && "string" === typeof AI[SI].textContent) {
              const fI = EI(AI[SI].textContent, eI),
                GI = 100;
              let uI = 3;
              for (; uI < fI.length && (fI[uI].match(/[a-zA-Z0-9]/) || -1 !== fI.indexOf(fI.substring(0, uI), 1)); uI++);
              for (; uI < fI.length; uI++) {
                let yI = fI.substring(0, uI),
                  TI = LI.split(yI),
                  HI = -1;
                if (2 === TI.length) HI = TI[0].length;
                else if (TI.length > 2 && "" === TI[0] && "" !== AI[SI - 1].textContent) HI = LI.indexOf(yI, 1);
                else if (1 === TI.length) {
                  if (yI = yI.substring(0, yI.length - 1), TI = LI.split(yI), TI.length <= 1) return XI.push(II), XI;
                  uI = GI + 1
                } else uI === fI.length - 1 && (HI = LI.indexOf(yI));
                if (TI.length >= 2 && uI > GI) {
                  const II = AI[SI - 1].textContent;
                  if (II && "string" === typeof II) {
                    const eI = EI(II).length;
                    HI = LI.indexOf(yI, eI)
                  } - 1 === HI && (HI = TI[0].length)
                }
                if (-1 !== HI) {
                  let SI = Math.floor(HI / KI);
                  for (; SI > 0 && SI < II.length;) {
                    if (aI += 1, aI > 50 * AI.length) return XI.push(II), XI;
                    const fI = EI(II.substring(0, SI), eI);
                    if (fI.length === HI) {
                      XI.push(II.substring(0, SI)), II = II.substring(SI), LI = LI.substring(HI);
                      break
                    }
                    fI.length < HI ? SI += Math.max(1, Math.floor((HI - fI.length) / KI)) : SI -= Math.max(1, Math.floor((fI.length - HI) * KI))
                  }
                  break
                }
              }
            }
        }
        return XI.push(II), XI
      }(II, LI).join("/* rr_split */")
    }
    let YI = 1;
    const rI = new RegExp("[^a-z0-9-_:]");

    function RI() {
      return YI++
    }
    let qI, tI;
    const gI = /^[^ \t\n\r\u000c]+/,
      PI = /^[, \t\n\r\u000c]+/;
    const bI = new WeakMap;

    function kI(II, LI) {
      return LI && "" !== LI.trim() ? IL(II, LI) : LI
    }

    function oI(II) {
      return Boolean("svg" === II.tagName || II.ownerSVGElement)
    }

    function IL(II, LI) {
      let eI = bI.get(II);
      if (eI || (eI = II.createElement("a"), bI.set(II, eI)), LI) {
        if (LI.startsWith("blob:") || LI.startsWith("data:")) return LI
      } else LI = "";
      return eI.setAttribute("href", LI), eI.href
    }

    function LL(II, LI, eI, AI) {
      return AI ? "src" === eI || "href" === eI && ("use" !== LI || "#" !== AI[0]) || "xlink:href" === eI && "#" !== AI[0] || "background" === eI && ["table", "td", "th"].includes(LI) ? kI(II, AI) : "srcset" === eI ? function(II, LI) {
        if ("" === LI.trim()) return LI;
        let eI = 0;

        function AI(II) {
          let AI;
          const XI = II.exec(LI.substring(eI));
          return XI ? (AI = XI[0], eI += AI.length, AI) : ""
        }
        const XI = [];
        for (; AI(PI), !(eI >= LI.length);) {
          let aI = AI(gI);
          if ("," === aI.slice(-1)) aI = kI(II, aI.substring(0, aI.length - 1)), XI.push(aI);
          else {
            let AI = "";
            aI = kI(II, aI);
            let KI = !1;
            for (;;) {
              const II = LI.charAt(eI);
              if ("" === II) {
                XI.push((aI + AI).trim());
                break
              }
              if (KI) ")" === II && (KI = !1);
              else {
                if ("," === II) {
                  eI += 1, XI.push((aI + AI).trim());
                  break
                }
                "(" === II && (KI = !0)
              }
              AI += II, eI += 1
            }
          }
        }
        return XI.join(", ")
      }(II, AI) : "style" === eI ? jI(AI, IL(II)) : "object" === LI && "data" === eI ? kI(II, AI) : AI : AI
    }

    function eL(II, LI, eI) {
      return ["video", "audio"].includes(II) && "autoplay" === FI(LI)
    }

    function AL(II, LI, eI) {
      if (!II) return !1;
      if (II.nodeType !== II.ELEMENT_NODE) return !!eI && AL(pI.parentNode(II), LI, eI);
      for (let AI = II.classList.length; AI--;) {
        const eI = II.classList[AI];
        if (LI.test(eI)) return !0
      }
      return !!eI && AL(pI.parentNode(II), LI, eI)
    }

    function XL(II, LI, eI, AI) {
      let XI;
      if (zI(II)) {
        if (XI = II, !pI.childNodes(XI).length) return !1
      } else {
        if (null === pI.parentElement(II)) return !1;
        XI = pI.parentElement(II)
      }
      try {
        if ("string" === typeof LI) {
          if (AI) {
            if (XI.closest(`.${LI}`)) return !0
          } else if (XI.classList.contains(LI)) return !0
        } else if (AL(XI, LI, AI)) return !0;
        if (eI)
          if (AI) {
            if (XI.closest(eI)) return !0
          } else if (XI.matches(eI)) return !0
      } catch (aI) {}
      return !1
    }

    function aL(II, LI) {
      const {
        doc: eI,
        mirror: AI,
        blockClass: XI,
        blockSelector: aI,
        needsMask: KI,
        inlineStylesheet: SI,
        maskInputOptions: GI = {},
        maskTextFn: uI,
        maskInputFn: yI,
        dataURLOptions: TI = {},
        inlineImages: HI,
        recordCanvas: vI,
        keepIframeSrcFn: cI,
        newlyAddedElement: JI = !1,
        cssCaptured: BI = !1
      } = LI, hI = function(II, LI) {
        if (!LI.hasNode(II)) return;
        const eI = LI.getId(II);
        return 1 === eI ? void 0 : eI
      }(eI, AI);
      switch (II.nodeType) {
        case II.DOCUMENT_NODE:
          return "CSS1Compat" !== II.compatMode ? {
            type: fI.Document,
            childNodes: [],
            compatMode: II.compatMode
          } : {
            type: fI.Document,
            childNodes: []
          };
        case II.DOCUMENT_TYPE_NODE:
          return {
            type: fI.DocumentType, name: II.name, publicId: II.publicId, systemId: II.systemId, rootId: hI
          };
        case II.ELEMENT_NODE:
          return function(II, LI) {
            const {
              doc: eI,
              blockClass: AI,
              blockSelector: XI,
              inlineStylesheet: aI,
              maskInputOptions: KI = {},
              maskInputFn: SI,
              dataURLOptions: GI = {},
              inlineImages: uI,
              recordCanvas: yI,
              keepIframeSrcFn: TI,
              newlyAddedElement: HI = !1,
              rootId: vI
            } = LI, cI = function(II, LI, eI) {
              try {
                if ("string" === typeof LI) {
                  if (II.classList.contains(LI)) return !0
                } else
                  for (let eI = II.classList.length; eI--;) {
                    const AI = II.classList[eI];
                    if (LI.test(AI)) return !0
                  }
                if (eI) return II.matches(eI)
              } catch (AI) {}
              return !1
            }(II, AI, XI), JI = function(II) {
              if (II instanceof HTMLFormElement) return "form";
              const LI = FI(II.tagName);
              return rI.test(LI) ? "div" : LI
            }(II);
            let BI = {};
            const hI = II.attributes.length;
            for (let fI = 0; fI < hI; fI++) {
              const LI = II.attributes[fI];
              eL(JI, LI.name, LI.value) || (BI[LI.name] = LL(eI, JI, FI(LI.name), LI.value))
            }
            if ("link" === JI && aI) {
              const LI = Array.from(eI.styleSheets).find((LI => LI.href === II.href));
              let AI = null;
              LI && (AI = wI(LI)), AI && (delete BI.rel, delete BI.href, BI._cssText = AI)
            }
            if ("style" === JI && II.sheet) {
              let LI = wI(II.sheet);
              LI && (II.childNodes.length > 1 && (LI = xI(LI, II)), BI._cssText = LI)
            }
            if (["input", "textarea", "select"].includes(JI)) {
              const LI = II.value,
                eI = II.checked;
              "radio" !== BI.type && "checkbox" !== BI.type && "submit" !== BI.type && "button" !== BI.type && LI ? BI.value = WI({
                element: II,
                type: nI(II),
                tagName: JI,
                value: LI,
                maskInputOptions: KI,
                maskInputFn: SI
              }) : eI && (BI.checked = eI)
            }
            "option" === JI && (II.selected && !KI.select ? BI.selected = !0 : delete BI.selected);
            "dialog" === JI && II.open && (BI.rr_open_mode = II.matches("dialog:modal") ? "modal" : "non-modal");
            if ("canvas" === JI && yI)
              if ("2d" === II.__context)(function(II) {
                const LI = II.getContext("2d");
                if (!LI) return !0;
                for (let eI = 0; eI < II.width; eI += 50)
                  for (let AI = 0; AI < II.height; AI += 50) {
                    const XI = LI.getImageData,
                      aI = lI in XI ? XI[lI] : XI;
                    if (new Uint32Array(aI.call(LI, eI, AI, Math.min(50, II.width - eI), Math.min(50, II.height - AI)).data.buffer).some((II => 0 !== II))) return !1
                  }
                return !0
              })(II) || (BI.rr_dataURL = II.toDataURL(GI.type, GI.quality));
              else if (!("__context" in II)) {
              const LI = II.toDataURL(GI.type, GI.quality),
                AI = eI.createElement("canvas");
              AI.width = II.width, AI.height = II.height;
              LI !== AI.toDataURL(GI.type, GI.quality) && (BI.rr_dataURL = LI)
            }
            if ("img" === JI && uI) {
              qI || (qI = eI.createElement("canvas"), tI = qI.getContext("2d"));
              const LI = II,
                AI = LI.currentSrc || LI.getAttribute("src") || "<unknown-src>",
                XI = LI.crossOrigin,
                aI = () => {
                  LI.removeEventListener("load", aI);
                  try {
                    qI.width = LI.naturalWidth, qI.height = LI.naturalHeight, tI.drawImage(LI, 0, 0), BI.rr_dataURL = qI.toDataURL(GI.type, GI.quality)
                  } catch (II) {
                    if ("anonymous" !== LI.crossOrigin) return LI.crossOrigin = "anonymous", void(LI.complete && 0 !== LI.naturalWidth ? aI() : LI.addEventListener("load", aI));
                    console.warn(`Cannot inline img src=${AI}! Error: ${II}`)
                  }
                  "anonymous" === LI.crossOrigin && (XI ? BI.crossOrigin = XI : LI.removeAttribute("crossorigin"))
                };
              LI.complete && 0 !== LI.naturalWidth ? aI() : LI.addEventListener("load", aI)
            }
            if (["audio", "video"].includes(JI)) {
              const LI = BI;
              LI.rr_mediaState = II.paused ? "paused" : "played", LI.rr_mediaCurrentTime = II.currentTime, LI.rr_mediaPlaybackRate = II.playbackRate, LI.rr_mediaMuted = II.muted, LI.rr_mediaLoop = II.loop, LI.rr_mediaVolume = II.volume
            }
            HI || (II.scrollLeft && (BI.rr_scrollLeft = II.scrollLeft), II.scrollTop && (BI.rr_scrollTop = II.scrollTop));
            if (cI) {
              const {
                width: LI,
                height: eI
              } = II.getBoundingClientRect();
              BI = {
                class: BI.class,
                rr_width: `${LI}px`,
                rr_height: `${eI}px`
              }
            }
            "iframe" !== JI || TI(BI.src) || (II.contentDocument || (BI.rr_src = BI.src), delete BI.src);
            let pI;
            try {
              customElements.get(JI) && (pI = !0)
            } catch (zI) {}
            return {
              type: fI.Element,
              tagName: JI,
              attributes: BI,
              childNodes: [],
              isSVG: oI(II) || void 0,
              needBlock: cI,
              rootId: vI,
              isCustom: pI
            }
          }(II, {
            doc: eI,
            blockClass: XI,
            blockSelector: aI,
            inlineStylesheet: SI,
            maskInputOptions: GI,
            maskInputFn: yI,
            dataURLOptions: TI,
            inlineImages: HI,
            recordCanvas: vI,
            keepIframeSrcFn: cI,
            newlyAddedElement: JI,
            rootId: hI
          });
        case II.TEXT_NODE:
          return function(II, LI) {
            const {
              needsMask: eI,
              maskTextFn: AI,
              rootId: XI,
              cssCaptured: aI
            } = LI, KI = pI.parentNode(II), SI = KI && KI.tagName;
            let GI = "";
            const uI = "STYLE" === SI || void 0,
              yI = "SCRIPT" === SI || void 0;
            yI ? GI = "SCRIPT_PLACEHOLDER" : aI || (GI = pI.textContent(II), uI && GI && (GI = jI(GI, IL(LI.doc))));
            !uI && !yI && GI && eI && (GI = AI ? AI(GI, pI.parentElement(II)) : GI.replace(/[\S]/g, "*"));
            return {
              type: fI.Text,
              textContent: GI || "",
              rootId: XI
            }
          }(II, {
            doc: eI,
            needsMask: KI,
            maskTextFn: uI,
            rootId: hI,
            cssCaptured: BI
          });
        case II.CDATA_SECTION_NODE:
          return {
            type: fI.CDATA, textContent: "", rootId: hI
          };
        case II.COMMENT_NODE:
          return {
            type: fI.Comment, textContent: pI.textContent(II) || "", rootId: hI
          };
        default:
          return !1
      }
    }

    function KL(II) {
      return void 0 === II || null === II ? "" : II.toLowerCase()
    }

    function SL(II) {
      return !0 === II || "all" === II ? {
        script: !0,
        comment: !0,
        headFavicon: !0,
        headWhitespace: !0,
        headMetaSocial: !0,
        headMetaRobots: !0,
        headMetaHttpEquiv: !0,
        headMetaVerification: !0,
        headMetaAuthorship: "all" === II,
        headMetaDescKeywords: "all" === II,
        headTitleMutations: "all" === II
      } : II || {}
    }

    function fL(II, LI) {
      const {
        doc: eI,
        mirror: AI,
        blockClass: XI,
        blockSelector: aI,
        maskTextClass: KI,
        maskTextSelector: SI,
        skipChild: GI = !1,
        inlineStylesheet: uI = !0,
        maskInputOptions: yI = {},
        maskTextFn: TI,
        maskInputFn: HI,
        slimDOMOptions: vI,
        dataURLOptions: cI = {},
        inlineImages: JI = !1,
        recordCanvas: BI = !1,
        onSerialize: hI,
        onIframeLoad: wI,
        iframeLoadTimeout: mI = 5e3,
        onStylesheetLoad: UI,
        stylesheetLoadTimeout: sI = 5e3,
        keepIframeSrcFn: WI = () => !1,
        newlyAddedElement: FI = !1,
        cssCaptured: lI = !1
      } = LI;
      let {
        needsMask: nI
      } = LI, {
        preserveWhiteSpace: OI = !0
      } = LI;
      if (!nI) {
        nI = XL(II, KI, SI, void 0 === nI)
      }
      const MI = aL(II, {
        doc: eI,
        mirror: AI,
        blockClass: XI,
        blockSelector: aI,
        needsMask: nI,
        inlineStylesheet: uI,
        maskInputOptions: yI,
        maskTextFn: TI,
        maskInputFn: HI,
        dataURLOptions: cI,
        inlineImages: JI,
        recordCanvas: BI,
        keepIframeSrcFn: WI,
        newlyAddedElement: FI,
        cssCaptured: lI
      });
      if (!MI) return console.warn(II, "not serialized"), null;
      let NI;
      NI = AI.hasNode(II) ? AI.getId(II) : function(II, LI) {
        if (LI.comment && II.type === fI.Comment) return !0;
        if (II.type === fI.Element) {
          if (LI.script && ("script" === II.tagName || "link" === II.tagName && ("preload" === II.attributes.rel && "script" === II.attributes.as || "modulepreload" === II.attributes.rel) || "link" === II.tagName && "prefetch" === II.attributes.rel && "string" === typeof II.attributes.href && "js" === DI(II.attributes.href))) return !0;
          if (LI.headFavicon && ("link" === II.tagName && "shortcut icon" === II.attributes.rel || "meta" === II.tagName && (KL(II.attributes.name).match(/^msapplication-tile(image|color)$/) || "application-name" === KL(II.attributes.name) || "icon" === KL(II.attributes.rel) || "apple-touch-icon" === KL(II.attributes.rel) || "shortcut icon" === KL(II.attributes.rel)))) return !0;
          if ("meta" === II.tagName) {
            if (LI.headMetaDescKeywords && KL(II.attributes.name).match(/^description|keywords$/)) return !0;
            if (LI.headMetaSocial && (KL(II.attributes.property).match(/^(og|twitter|fb):/) || KL(II.attributes.name).match(/^(og|twitter):/) || "pinterest" === KL(II.attributes.name))) return !0;
            if (LI.headMetaRobots && ("robots" === KL(II.attributes.name) || "googlebot" === KL(II.attributes.name) || "bingbot" === KL(II.attributes.name))) return !0;
            if (LI.headMetaHttpEquiv && void 0 !== II.attributes["http-equiv"]) return !0;
            if (LI.headMetaAuthorship && ("author" === KL(II.attributes.name) || "generator" === KL(II.attributes.name) || "framework" === KL(II.attributes.name) || "publisher" === KL(II.attributes.name) || "progid" === KL(II.attributes.name) || KL(II.attributes.property).match(/^article:/) || KL(II.attributes.property).match(/^product:/))) return !0;
            if (LI.headMetaVerification && ("google-site-verification" === KL(II.attributes.name) || "yandex-verification" === KL(II.attributes.name) || "csrf-token" === KL(II.attributes.name) || "p:domain_verify" === KL(II.attributes.name) || "verify-v1" === KL(II.attributes.name) || "verification" === KL(II.attributes.name) || "shopify-checkout-api-token" === KL(II.attributes.name))) return !0
          }
        }
        return !1
      }(MI, vI) || !OI && MI.type === fI.Text && !MI.textContent.replace(/^\s+|\s+$/gm, "").length ? -2 : RI();
      const ZI = Object.assign(MI, {
        id: NI
      });
      if (AI.add(II, ZI), -2 === NI) return null;
      hI && hI(II);
      let jI = !GI;
      if (ZI.type === fI.Element) {
        jI = jI && !ZI.needBlock, delete ZI.needBlock;
        const LI = pI.shadowRoot(II);
        LI && CI(LI) && (ZI.isShadowHost = !0)
      }
      if ((ZI.type === fI.Document || ZI.type === fI.Element) && jI) {
        vI.headWhitespace && ZI.type === fI.Element && "head" === ZI.tagName && (OI = !1);
        const LI = {
          doc: eI,
          mirror: AI,
          blockClass: XI,
          blockSelector: aI,
          needsMask: nI,
          maskTextClass: KI,
          maskTextSelector: SI,
          skipChild: GI,
          inlineStylesheet: uI,
          maskInputOptions: yI,
          maskTextFn: TI,
          maskInputFn: HI,
          slimDOMOptions: vI,
          dataURLOptions: cI,
          inlineImages: JI,
          recordCanvas: BI,
          preserveWhiteSpace: OI,
          onSerialize: hI,
          onIframeLoad: wI,
          iframeLoadTimeout: mI,
          onStylesheetLoad: UI,
          stylesheetLoadTimeout: sI,
          keepIframeSrcFn: WI,
          cssCaptured: !1
        };
        if (ZI.type === fI.Element && "textarea" === ZI.tagName && void 0 !== ZI.attributes.value);
        else {
          ZI.type === fI.Element && void 0 !== ZI.attributes._cssText && "string" === typeof ZI.attributes._cssText && (LI.cssCaptured = !0);
          for (const eI of Array.from(pI.childNodes(II))) {
            const II = fL(eI, LI);
            II && ZI.childNodes.push(II)
          }
        }
        let dI = null;
        if (zI(II) && (dI = pI.shadowRoot(II)))
          for (const II of Array.from(pI.childNodes(dI))) {
            const eI = fL(II, LI);
            eI && (CI(dI) && (eI.isShadow = !0), ZI.childNodes.push(eI))
          }
      }
      const QI = pI.parentNode(II);
      return QI && dI(QI) && CI(QI) && (ZI.isShadow = !0), ZI.type === fI.Element && "iframe" === ZI.tagName && function(II, LI, eI) {
        const AI = II.contentWindow;
        if (!AI) return;
        let XI, aI = !1;
        try {
          XI = AI.document.readyState
        } catch (SI) {
          return
        }
        if ("complete" !== XI) {
          const AI = setTimeout((() => {
            aI || (LI(), aI = !0)
          }), eI);
          return void II.addEventListener("load", (() => {
            clearTimeout(AI), aI = !0, LI()
          }))
        }
        const KI = "about:blank";
        if (AI.location.href !== KI || II.src === KI || "" === II.src) return setTimeout(LI, 0), II.addEventListener("load", LI);
        II.addEventListener("load", LI)
      }(II, (() => {
        const LI = II.contentDocument;
        if (LI && wI) {
          const eI = fL(LI, {
            doc: LI,
            mirror: AI,
            blockClass: XI,
            blockSelector: aI,
            needsMask: nI,
            maskTextClass: KI,
            maskTextSelector: SI,
            skipChild: !1,
            inlineStylesheet: uI,
            maskInputOptions: yI,
            maskTextFn: TI,
            maskInputFn: HI,
            slimDOMOptions: vI,
            dataURLOptions: cI,
            inlineImages: JI,
            recordCanvas: BI,
            preserveWhiteSpace: OI,
            onSerialize: hI,
            onIframeLoad: wI,
            iframeLoadTimeout: mI,
            onStylesheetLoad: UI,
            stylesheetLoadTimeout: sI,
            keepIframeSrcFn: WI
          });
          eI && wI(II, eI)
        }
      }), mI), ZI.type === fI.Element && "link" === ZI.tagName && "string" === typeof ZI.attributes.rel && ("stylesheet" === ZI.attributes.rel || "preload" === ZI.attributes.rel && "string" === typeof ZI.attributes.href && "css" === DI(ZI.attributes.href)) && function(II, LI, eI) {
        let AI, XI = !1;
        try {
          AI = II.sheet
        } catch (KI) {
          return
        }
        if (AI) return;
        const aI = setTimeout((() => {
          XI || (LI(), XI = !0)
        }), eI);
        II.addEventListener("load", (() => {
          clearTimeout(aI), XI = !0, LI()
        }))
      }(II, (() => {
        if (UI) {
          const LI = fL(II, {
            doc: eI,
            mirror: AI,
            blockClass: XI,
            blockSelector: aI,
            needsMask: nI,
            maskTextClass: KI,
            maskTextSelector: SI,
            skipChild: !1,
            inlineStylesheet: uI,
            maskInputOptions: yI,
            maskTextFn: TI,
            maskInputFn: HI,
            slimDOMOptions: vI,
            dataURLOptions: cI,
            inlineImages: JI,
            recordCanvas: BI,
            preserveWhiteSpace: OI,
            onSerialize: hI,
            onIframeLoad: wI,
            iframeLoadTimeout: mI,
            onStylesheetLoad: UI,
            stylesheetLoadTimeout: sI,
            keepIframeSrcFn: WI
          });
          LI && UI(II, LI)
        }
      }), sI), ZI
    }
    const GL = new RegExp(/(max|min)-device-(width|height)/.source, "g"),
      uL = {
        postcssPlugin: "postcss-custom-selectors",
        prepare: () => ({
          postcssPlugin: "postcss-custom-selectors",
          AtRule: function(II) {
            II.params.match(GL) && (II.params = II.params.replace(GL, "$1-$2"))
          }
        })
      },
      yL = {
        postcssPlugin: "postcss-hover-classes",
        prepare: function() {
          const II = [];
          return {
            Rule: function(LI) {
              -1 === II.indexOf(LI) && (II.push(LI), LI.selectors.forEach((function(II) {
                II.includes(":hover") && (LI.selector += ",\n" + II.replace(/:hover/g, ".\\:hover"))
              })))
            }
          }
        }
      };

    function TL(II) {
      return II && II.__esModule && Object.prototype.hasOwnProperty.call(II, "default") ? II.default : II
    }

    function HL(II) {
      if (II.__esModule) return II;
      var LI = II.default;
      if ("function" == typeof LI) {
        var eI = function II() {
          return this instanceof II ? Reflect.construct(LI, arguments, this.constructor) : LI.apply(this, arguments)
        };
        eI.prototype = LI.prototype
      } else eI = {};
      return Object.defineProperty(eI, "__esModule", {
        value: !0
      }), Object.keys(II).forEach((function(LI) {
        var AI = Object.getOwnPropertyDescriptor(II, LI);
        Object.defineProperty(eI, LI, AI.get ? AI : {
          enumerable: !0,
          get: function() {
            return II[LI]
          }
        })
      })), eI
    }
    var vL, cL = {
      exports: {}
    };

    function JL() {
      if (vL) return cL.exports;
      vL = 1;
      var II = String,
        LI = function() {
          return {
            isColorSupported: !1,
            reset: II,
            bold: II,
            dim: II,
            italic: II,
            underline: II,
            inverse: II,
            hidden: II,
            strikethrough: II,
            black: II,
            red: II,
            green: II,
            yellow: II,
            blue: II,
            magenta: II,
            cyan: II,
            white: II,
            gray: II,
            bgBlack: II,
            bgRed: II,
            bgGreen: II,
            bgYellow: II,
            bgBlue: II,
            bgMagenta: II,
            bgCyan: II,
            bgWhite: II
          }
        };
      return cL.exports = LI(), cL.exports.createColors = LI, cL.exports
    }
    const BL = HL(Object.freeze(Object.defineProperty({
      __proto__: null,
      default: {}
    }, Symbol.toStringTag, {
      value: "Module"
    })));
    var hL, pL;

    function zL() {
      if (pL) return hL;
      pL = 1;
      let II = JL(),
        LI = BL;
      class eI extends Error {
        constructor(II, LI, AI, XI, aI, KI) {
          super(II), this.name = "CssSyntaxError", this.reason = II, aI && (this.file = aI), XI && (this.source = XI), KI && (this.plugin = KI), "undefined" !== typeof LI && "undefined" !== typeof AI && ("number" === typeof LI ? (this.line = LI, this.column = AI) : (this.line = LI.line, this.column = LI.column, this.endLine = AI.line, this.endColumn = AI.column)), this.setMessage(), Error.captureStackTrace && Error.captureStackTrace(this, eI)
        }
        setMessage() {
          this.message = this.plugin ? this.plugin + ": " : "", this.message += this.file ? this.file : "<css input>", "undefined" !== typeof this.line && (this.message += ":" + this.line + ":" + this.column), this.message += ": " + this.reason
        }
        showSourceCode(eI) {
          if (!this.source) return "";
          let AI = this.source;
          null == eI && (eI = II.isColorSupported), LI && eI && (AI = LI(AI));
          let XI, aI, KI = AI.split(/\r?\n/),
            SI = Math.max(this.line - 3, 0),
            fI = Math.min(this.line + 2, KI.length),
            GI = String(fI).length;
          if (eI) {
            let {
              bold: LI,
              gray: eI,
              red: AI
            } = II.createColors(!0);
            XI = II => LI(AI(II)), aI = II => eI(II)
          } else XI = aI = II => II;
          return KI.slice(SI, fI).map(((II, LI) => {
            let eI = SI + 1 + LI,
              AI = " " + (" " + eI).slice(-GI) + " | ";
            if (eI === this.line) {
              let LI = aI(AI.replace(/\d/g, " ")) + II.slice(0, this.column - 1).replace(/[^\t]/g, " ");
              return XI(">") + aI(AI) + II + "\n " + LI + XI("^")
            }
            return " " + aI(AI) + II
          })).join("\n")
        }
        toString() {
          let II = this.showSourceCode();
          return II && (II = "\n\n" + II + "\n"), this.name + ": " + this.message + II
        }
      }
      return hL = eI, eI.default = eI, hL
    }
    var dL, CL, wL, mL, UL, sL, WL, FL, lL, nL, DL, OL, ML, NL, ZL, jL, QL, iL, VL, EL, xL, YL, rL, RL, qL, tL, gL, PL, bL, kL, oL, Ie, Le, ee, Ae, Xe, ae, Ke, Se, fe, Ge, ue, ye, Te, He, ve, ce, Je, Be, he, pe, ze, de, Ce = {};

    function we() {
      return dL || (dL = 1, Ce.isClean = Symbol("isClean"), Ce.my = Symbol("my")), Ce
    }

    function me() {
      if (wL) return CL;
      wL = 1;
      const II = {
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
      class LI {
        constructor(II) {
          this.builder = II
        }
        atrule(II, LI) {
          let eI = "@" + II.name,
            AI = II.params ? this.rawValue(II, "params") : "";
          if ("undefined" !== typeof II.raws.afterName ? eI += II.raws.afterName : AI && (eI += " "), II.nodes) this.block(II, eI + AI);
          else {
            let XI = (II.raws.between || "") + (LI ? ";" : "");
            this.builder(eI + AI + XI, II)
          }
        }
        beforeAfter(II, LI) {
          let eI;
          eI = "decl" === II.type ? this.raw(II, null, "beforeDecl") : "comment" === II.type ? this.raw(II, null, "beforeComment") : "before" === LI ? this.raw(II, null, "beforeRule") : this.raw(II, null, "beforeClose");
          let AI = II.parent,
            XI = 0;
          for (; AI && "root" !== AI.type;) XI += 1, AI = AI.parent;
          if (eI.includes("\n")) {
            let LI = this.raw(II, null, "indent");
            if (LI.length)
              for (let II = 0; II < XI; II++) eI += LI
          }
          return eI
        }
        block(II, LI) {
          let eI, AI = this.raw(II, "between", "beforeOpen");
          this.builder(LI + AI + "{", II, "start"), II.nodes && II.nodes.length ? (this.body(II), eI = this.raw(II, "after")) : eI = this.raw(II, "after", "emptyBody"), eI && this.builder(eI), this.builder("}", II, "end")
        }
        body(II) {
          let LI = II.nodes.length - 1;
          for (; LI > 0 && "comment" === II.nodes[LI].type;) LI -= 1;
          let eI = this.raw(II, "semicolon");
          for (let AI = 0; AI < II.nodes.length; AI++) {
            let XI = II.nodes[AI],
              aI = this.raw(XI, "before");
            aI && this.builder(aI), this.stringify(XI, LI !== AI || eI)
          }
        }
        comment(II) {
          let LI = this.raw(II, "left", "commentLeft"),
            eI = this.raw(II, "right", "commentRight");
          this.builder("/*" + LI + II.text + eI + "*/", II)
        }
        decl(II, LI) {
          let eI = this.raw(II, "between", "colon"),
            AI = II.prop + eI + this.rawValue(II, "value");
          II.important && (AI += II.raws.important || " !important"), LI && (AI += ";"), this.builder(AI, II)
        }
        document(II) {
          this.body(II)
        }
        raw(LI, eI, AI) {
          let XI;
          if (AI || (AI = eI), eI && (XI = LI.raws[eI], "undefined" !== typeof XI)) return XI;
          let aI = LI.parent;
          if ("before" === AI) {
            if (!aI || "root" === aI.type && aI.first === LI) return "";
            if (aI && "document" === aI.type) return ""
          }
          if (!aI) return II[AI];
          let KI = LI.root();
          if (KI.rawCache || (KI.rawCache = {}), "undefined" !== typeof KI.rawCache[AI]) return KI.rawCache[AI];
          if ("before" === AI || "after" === AI) return this.beforeAfter(LI, AI);
          {
            let II = "raw" + ((SI = AI)[0].toUpperCase() + SI.slice(1));
            this[II] ? XI = this[II](KI, LI) : KI.walk((II => {
              if (XI = II.raws[eI], "undefined" !== typeof XI) return !1
            }))
          }
          var SI;
          return "undefined" === typeof XI && (XI = II[AI]), KI.rawCache[AI] = XI, XI
        }
        rawBeforeClose(II) {
          let LI;
          return II.walk((II => {
            if (II.nodes && II.nodes.length > 0 && "undefined" !== typeof II.raws.after) return LI = II.raws.after, LI.includes("\n") && (LI = LI.replace(/[^\n]+$/, "")), !1
          })), LI && (LI = LI.replace(/\S/g, "")), LI
        }
        rawBeforeComment(II, LI) {
          let eI;
          return II.walkComments((II => {
            if ("undefined" !== typeof II.raws.before) return eI = II.raws.before, eI.includes("\n") && (eI = eI.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof eI ? eI = this.raw(LI, null, "beforeDecl") : eI && (eI = eI.replace(/\S/g, "")), eI
        }
        rawBeforeDecl(II, LI) {
          let eI;
          return II.walkDecls((II => {
            if ("undefined" !== typeof II.raws.before) return eI = II.raws.before, eI.includes("\n") && (eI = eI.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof eI ? eI = this.raw(LI, null, "beforeRule") : eI && (eI = eI.replace(/\S/g, "")), eI
        }
        rawBeforeOpen(II) {
          let LI;
          return II.walk((II => {
            if ("decl" !== II.type && (LI = II.raws.between, "undefined" !== typeof LI)) return !1
          })), LI
        }
        rawBeforeRule(II) {
          let LI;
          return II.walk((eI => {
            if (eI.nodes && (eI.parent !== II || II.first !== eI) && "undefined" !== typeof eI.raws.before) return LI = eI.raws.before, LI.includes("\n") && (LI = LI.replace(/[^\n]+$/, "")), !1
          })), LI && (LI = LI.replace(/\S/g, "")), LI
        }
        rawColon(II) {
          let LI;
          return II.walkDecls((II => {
            if ("undefined" !== typeof II.raws.between) return LI = II.raws.between.replace(/[^\s:]/g, ""), !1
          })), LI
        }
        rawEmptyBody(II) {
          let LI;
          return II.walk((II => {
            if (II.nodes && 0 === II.nodes.length && (LI = II.raws.after, "undefined" !== typeof LI)) return !1
          })), LI
        }
        rawIndent(II) {
          if (II.raws.indent) return II.raws.indent;
          let LI;
          return II.walk((eI => {
            let AI = eI.parent;
            if (AI && AI !== II && AI.parent && AI.parent === II && "undefined" !== typeof eI.raws.before) {
              let II = eI.raws.before.split("\n");
              return LI = II[II.length - 1], LI = LI.replace(/\S/g, ""), !1
            }
          })), LI
        }
        rawSemicolon(II) {
          let LI;
          return II.walk((II => {
            if (II.nodes && II.nodes.length && "decl" === II.last.type && (LI = II.raws.semicolon, "undefined" !== typeof LI)) return !1
          })), LI
        }
        rawValue(II, LI) {
          let eI = II[LI],
            AI = II.raws[LI];
          return AI && AI.value === eI ? AI.raw : eI
        }
        root(II) {
          this.body(II), II.raws.after && this.builder(II.raws.after)
        }
        rule(II) {
          this.block(II, this.rawValue(II, "selector")), II.raws.ownSemicolon && this.builder(II.raws.ownSemicolon, II, "end")
        }
        stringify(II, LI) {
          if (!this[II.type]) throw new Error("Unknown AST node type " + II.type + ". Maybe you need to change PostCSS stringifier.");
          this[II.type](II, LI)
        }
      }
      return CL = LI, LI.default = LI, CL
    }

    function Ue() {
      if (UL) return mL;
      UL = 1;
      let II = me();

      function LI(LI, eI) {
        new II(eI).stringify(LI)
      }
      return mL = LI, LI.default = LI, mL
    }

    function se() {
      if (WL) return sL;
      WL = 1;
      let {
        isClean: II,
        my: LI
      } = we(), eI = zL(), AI = me(), XI = Ue();

      function aI(II, LI) {
        let eI = new II.constructor;
        for (let AI in II) {
          if (!Object.prototype.hasOwnProperty.call(II, AI)) continue;
          if ("proxyCache" === AI) continue;
          let XI = II[AI],
            KI = typeof XI;
          "parent" === AI && "object" === KI ? LI && (eI[AI] = LI) : "source" === AI ? eI[AI] = XI : Array.isArray(XI) ? eI[AI] = XI.map((II => aI(II, eI))) : ("object" === KI && null !== XI && (XI = aI(XI)), eI[AI] = XI)
        }
        return eI
      }
      class KI {
        constructor() {
          let eI = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          this.raws = {}, this[II] = !1, this[LI] = !0;
          for (let II in eI)
            if ("nodes" === II) {
              this.nodes = [];
              for (let LI of eI[II]) "function" === typeof LI.clone ? this.append(LI.clone()) : this.append(LI)
            } else this[II] = eI[II]
        }
        addToError(II) {
          if (II.postcssNode = this, II.stack && this.source && /\n\s{4}at /.test(II.stack)) {
            let LI = this.source;
            II.stack = II.stack.replace(/\n\s{4}at /, `$&${LI.input.from}:${LI.start.line}:${LI.start.column}$&`)
          }
          return II
        }
        after(II) {
          return this.parent.insertAfter(this, II), this
        }
        assign() {
          let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          for (let LI in II) this[LI] = II[LI];
          return this
        }
        before(II) {
          return this.parent.insertBefore(this, II), this
        }
        cleanRaws(II) {
          delete this.raws.before, delete this.raws.after, II || delete this.raws.between
        }
        clone() {
          let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            LI = aI(this);
          for (let eI in II) LI[eI] = II[eI];
          return LI
        }
        cloneAfter() {
          let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            LI = this.clone(II);
          return this.parent.insertAfter(this, LI), LI
        }
        cloneBefore() {
          let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            LI = this.clone(II);
          return this.parent.insertBefore(this, LI), LI
        }
        error(II) {
          let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.source) {
            let {
              end: eI,
              start: AI
            } = this.rangeBy(LI);
            return this.source.input.error(II, {
              column: AI.column,
              line: AI.line
            }, {
              column: eI.column,
              line: eI.line
            }, LI)
          }
          return new eI(II)
        }
        getProxyProcessor() {
          return {
            get: (II, LI) => "proxyOf" === LI ? II : "root" === LI ? () => II.root().toProxy() : II[LI],
            set: (II, LI, eI) => (II[LI] === eI || (II[LI] = eI, "prop" !== LI && "value" !== LI && "name" !== LI && "params" !== LI && "important" !== LI && "text" !== LI || II.markDirty()), !0)
          }
        }
        markDirty() {
          if (this[II]) {
            this[II] = !1;
            let LI = this;
            for (; LI = LI.parent;) LI[II] = !1
          }
        }
        next() {
          if (!this.parent) return;
          let II = this.parent.index(this);
          return this.parent.nodes[II + 1]
        }
        positionBy(II, LI) {
          let eI = this.source.start;
          if (II.index) eI = this.positionInside(II.index, LI);
          else if (II.word) {
            let AI = (LI = this.toString()).indexOf(II.word); - 1 !== AI && (eI = this.positionInside(AI, LI))
          }
          return eI
        }
        positionInside(II, LI) {
          let eI = LI || this.toString(),
            AI = this.source.start.column,
            XI = this.source.start.line;
          for (let aI = 0; aI < II; aI++) "\n" === eI[aI] ? (AI = 1, XI += 1) : AI += 1;
          return {
            column: AI,
            line: XI
          }
        }
        prev() {
          if (!this.parent) return;
          let II = this.parent.index(this);
          return this.parent.nodes[II - 1]
        }
        rangeBy(II) {
          let LI = {
              column: this.source.start.column,
              line: this.source.start.line
            },
            eI = this.source.end ? {
              column: this.source.end.column + 1,
              line: this.source.end.line
            } : {
              column: LI.column + 1,
              line: LI.line
            };
          if (II.word) {
            let AI = this.toString(),
              XI = AI.indexOf(II.word); - 1 !== XI && (LI = this.positionInside(XI, AI), eI = this.positionInside(XI + II.word.length, AI))
          } else II.start ? LI = {
            column: II.start.column,
            line: II.start.line
          } : II.index && (LI = this.positionInside(II.index)), II.end ? eI = {
            column: II.end.column,
            line: II.end.line
          } : "number" === typeof II.endIndex ? eI = this.positionInside(II.endIndex) : II.index && (eI = this.positionInside(II.index + 1));
          return (eI.line < LI.line || eI.line === LI.line && eI.column <= LI.column) && (eI = {
            column: LI.column + 1,
            line: LI.line
          }), {
            end: eI,
            start: LI
          }
        }
        raw(II, LI) {
          return (new AI).raw(this, II, LI)
        }
        remove() {
          return this.parent && this.parent.removeChild(this), this.parent = void 0, this
        }
        replaceWith() {
          if (this.parent) {
            let AI = this,
              XI = !1;
            for (var II = arguments.length, LI = new Array(II), eI = 0; eI < II; eI++) LI[eI] = arguments[eI];
            for (let II of LI) II === this ? XI = !0 : XI ? (this.parent.insertAfter(AI, II), AI = II) : this.parent.insertBefore(AI, II);
            XI || this.remove()
          }
          return this
        }
        root() {
          let II = this;
          for (; II.parent && "document" !== II.parent.type;) II = II.parent;
          return II
        }
        toJSON(II, LI) {
          let eI = {},
            AI = null == LI;
          LI = LI || new Map;
          let XI = 0;
          for (let aI in this) {
            if (!Object.prototype.hasOwnProperty.call(this, aI)) continue;
            if ("parent" === aI || "proxyCache" === aI) continue;
            let II = this[aI];
            if (Array.isArray(II)) eI[aI] = II.map((II => "object" === typeof II && II.toJSON ? II.toJSON(null, LI) : II));
            else if ("object" === typeof II && II.toJSON) eI[aI] = II.toJSON(null, LI);
            else if ("source" === aI) {
              let AI = LI.get(II.input);
              null == AI && (AI = XI, LI.set(II.input, XI), XI++), eI[aI] = {
                end: II.end,
                inputId: AI,
                start: II.start
              }
            } else eI[aI] = II
          }
          return AI && (eI.inputs = [...LI.keys()].map((II => II.toJSON()))), eI
        }
        toProxy() {
          return this.proxyCache || (this.proxyCache = new Proxy(this, this.getProxyProcessor())), this.proxyCache
        }
        toString() {
          let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : XI;
          II.stringify && (II = II.stringify);
          let LI = "";
          return II(this, (II => {
            LI += II
          })), LI
        }
        warn(II, LI, eI) {
          let AI = {
            node: this
          };
          for (let XI in eI) AI[XI] = eI[XI];
          return II.warn(LI, AI)
        }
        get proxyOf() {
          return this
        }
      }
      return sL = KI, KI.default = KI, sL
    }

    function We() {
      if (lL) return FL;
      lL = 1;
      let II = se();
      class LI extends II {
        constructor(II) {
          II && "undefined" !== typeof II.value && "string" !== typeof II.value && (II = {
            ...II,
            value: String(II.value)
          }), super(II), this.type = "decl"
        }
        get variable() {
          return this.prop.startsWith("--") || "$" === this.prop[0]
        }
      }
      return FL = LI, LI.default = LI, FL
    }

    function Fe() {
      if (DL) return nL;
      DL = 1;
      return nL = {
        nanoid: function() {
          let II = "",
            LI = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 21;
          for (; LI--;) II += "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict" [64 * Math.random() | 0];
          return II
        },
        customAlphabet: function(II) {
          let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 21;
          return function() {
            let eI = "",
              AI = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : LI;
            for (; AI--;) eI += II[Math.random() * II.length | 0];
            return eI
          }
        }
      }, nL
    }

    function le() {
      if (ML) return OL;
      ML = 1;
      let {
        SourceMapConsumer: II,
        SourceMapGenerator: LI
      } = BL, {
        existsSync: eI,
        readFileSync: AI
      } = BL, {
        dirname: XI,
        join: aI
      } = BL;
      class KI {
        constructor(II, LI) {
          if (!1 === LI.map) return;
          this.loadAnnotation(II), this.inline = this.startWith(this.annotation, "data:");
          let eI = LI.map ? LI.map.prev : void 0,
            AI = this.loadMap(LI.from, eI);
          !this.mapFile && LI.from && (this.mapFile = LI.from), this.mapFile && (this.root = XI(this.mapFile)), AI && (this.text = AI)
        }
        consumer() {
          return this.consumerCache || (this.consumerCache = new II(this.text)), this.consumerCache
        }
        decodeInline(II) {
          if (/^data:application\/json;charset=utf-?8,/.test(II) || /^data:application\/json,/.test(II)) return decodeURIComponent(II.substr(RegExp.lastMatch.length));
          if (/^data:application\/json;charset=utf-?8;base64,/.test(II) || /^data:application\/json;base64,/.test(II)) return LI = II.substr(RegExp.lastMatch.length), Buffer ? Buffer.from(LI, "base64").toString() : window.atob(LI);
          var LI;
          let eI = II.match(/data:application\/json;([^,]+),/)[1];
          throw new Error("Unsupported source map encoding " + eI)
        }
        getAnnotationURL(II) {
          return II.replace(/^\/\*\s*# sourceMappingURL=/, "").trim()
        }
        isMap(II) {
          return "object" === typeof II && ("string" === typeof II.mappings || "string" === typeof II._mappings || Array.isArray(II.sections))
        }
        loadAnnotation(II) {
          let LI = II.match(/\/\*\s*# sourceMappingURL=/gm);
          if (!LI) return;
          let eI = II.lastIndexOf(LI.pop()),
            AI = II.indexOf("*/", eI);
          eI > -1 && AI > -1 && (this.annotation = this.getAnnotationURL(II.substring(eI, AI)))
        }
        loadFile(II) {
          if (this.root = XI(II), eI(II)) return this.mapFile = II, AI(II, "utf-8").toString().trim()
        }
        loadMap(eI, AI) {
          if (!1 === AI) return !1;
          if (AI) {
            if ("string" === typeof AI) return AI;
            if ("function" !== typeof AI) {
              if (AI instanceof II) return LI.fromSourceMap(AI).toString();
              if (AI instanceof LI) return AI.toString();
              if (this.isMap(AI)) return JSON.stringify(AI);
              throw new Error("Unsupported previous source map format: " + AI.toString())
            } {
              let II = AI(eI);
              if (II) {
                let LI = this.loadFile(II);
                if (!LI) throw new Error("Unable to load previous source map: " + II.toString());
                return LI
              }
            }
          } else {
            if (this.inline) return this.decodeInline(this.annotation);
            if (this.annotation) {
              let II = this.annotation;
              return eI && (II = aI(XI(eI), II)), this.loadFile(II)
            }
          }
        }
        startWith(II, LI) {
          return !!II && II.substr(0, LI.length) === LI
        }
        withContent() {
          return !!(this.consumer().sourcesContent && this.consumer().sourcesContent.length > 0)
        }
      }
      return OL = KI, KI.default = KI, OL
    }

    function ne() {
      if (ZL) return NL;
      ZL = 1;
      let {
        SourceMapConsumer: II,
        SourceMapGenerator: LI
      } = BL, {
        fileURLToPath: eI,
        pathToFileURL: AI
      } = BL, {
        isAbsolute: XI,
        resolve: aI
      } = BL, {
        nanoid: KI
      } = Fe(), SI = BL, fI = zL(), GI = le(), uI = Symbol("fromOffsetCache"), yI = Boolean(II && LI), TI = Boolean(aI && XI);
      class HI {
        constructor(II) {
          let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (null === II || "undefined" === typeof II || "object" === typeof II && !II.toString) throw new Error(`PostCSS received ${II} instead of CSS string`);
          if (this.css = II.toString(), "\ufeff" === this.css[0] || "\ufffe" === this.css[0] ? (this.hasBOM = !0, this.css = this.css.slice(1)) : this.hasBOM = !1, LI.from && (!TI || /^\w+:\/\//.test(LI.from) || XI(LI.from) ? this.file = LI.from : this.file = aI(LI.from)), TI && yI) {
            let II = new GI(this.css, LI);
            if (II.text) {
              this.map = II;
              let LI = II.consumer().file;
              !this.file && LI && (this.file = this.mapResolve(LI))
            }
          }
          this.file || (this.id = "<input css " + KI(6) + ">"), this.map && (this.map.file = this.from)
        }
        error(II, LI, eI) {
          let XI, aI, KI, SI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
          if (LI && "object" === typeof LI) {
            let II = LI,
              AI = eI;
            if ("number" === typeof II.offset) {
              let AI = this.fromOffset(II.offset);
              LI = AI.line, eI = AI.col
            } else LI = II.line, eI = II.column;
            if ("number" === typeof AI.offset) {
              let II = this.fromOffset(AI.offset);
              aI = II.line, KI = II.col
            } else aI = AI.line, KI = AI.column
          } else if (!eI) {
            let II = this.fromOffset(LI);
            LI = II.line, eI = II.col
          }
          let GI = this.origin(LI, eI, aI, KI);
          return XI = GI ? new fI(II, void 0 === GI.endLine ? GI.line : {
            column: GI.column,
            line: GI.line
          }, void 0 === GI.endLine ? GI.column : {
            column: GI.endColumn,
            line: GI.endLine
          }, GI.source, GI.file, SI.plugin) : new fI(II, void 0 === aI ? LI : {
            column: eI,
            line: LI
          }, void 0 === aI ? eI : {
            column: KI,
            line: aI
          }, this.css, this.file, SI.plugin), XI.input = {
            column: eI,
            endColumn: KI,
            endLine: aI,
            line: LI,
            source: this.css
          }, this.file && (AI && (XI.input.url = AI(this.file).toString()), XI.input.file = this.file), XI
        }
        fromOffset(II) {
          let LI, eI;
          if (this[uI]) eI = this[uI];
          else {
            let II = this.css.split("\n");
            eI = new Array(II.length);
            let LI = 0;
            for (let AI = 0, XI = II.length; AI < XI; AI++) eI[AI] = LI, LI += II[AI].length + 1;
            this[uI] = eI
          }
          LI = eI[eI.length - 1];
          let AI = 0;
          if (II >= LI) AI = eI.length - 1;
          else {
            let LI, XI = eI.length - 2;
            for (; AI < XI;)
              if (LI = AI + (XI - AI >> 1), II < eI[LI]) XI = LI - 1;
              else {
                if (!(II >= eI[LI + 1])) {
                  AI = LI;
                  break
                }
                AI = LI + 1
              }
          }
          return {
            col: II - eI[AI] + 1,
            line: AI + 1
          }
        }
        mapResolve(II) {
          return /^\w+:\/\//.test(II) ? II : aI(this.map.consumer().sourceRoot || this.map.root || ".", II)
        }
        origin(II, LI, aI, KI) {
          if (!this.map) return !1;
          let SI, fI, GI = this.map.consumer(),
            uI = GI.originalPositionFor({
              column: LI,
              line: II
            });
          if (!uI.source) return !1;
          "number" === typeof aI && (SI = GI.originalPositionFor({
            column: KI,
            line: aI
          })), fI = XI(uI.source) ? AI(uI.source) : new URL(uI.source, this.map.consumer().sourceRoot || AI(this.map.mapFile));
          let yI = {
            column: uI.column,
            endColumn: SI && SI.column,
            endLine: SI && SI.line,
            line: uI.line,
            url: fI.toString()
          };
          if ("file:" === fI.protocol) {
            if (!eI) throw new Error("file: protocol is not available in this PostCSS build");
            yI.file = eI(fI)
          }
          let TI = GI.sourceContentFor(uI.source);
          return TI && (yI.source = TI), yI
        }
        toJSON() {
          let II = {};
          for (let LI of ["hasBOM", "css", "file", "id"]) null != this[LI] && (II[LI] = this[LI]);
          return this.map && (II.map = {
            ...this.map
          }, II.map.consumerCache && (II.map.consumerCache = void 0)), II
        }
        get from() {
          return this.file || this.id
        }
      }
      return NL = HI, HI.default = HI, SI && SI.registerInput && SI.registerInput(HI), NL
    }

    function De() {
      if (QL) return jL;
      QL = 1;
      let {
        SourceMapConsumer: II,
        SourceMapGenerator: LI
      } = BL, {
        dirname: eI,
        relative: AI,
        resolve: XI,
        sep: aI
      } = BL, {
        pathToFileURL: KI
      } = BL, SI = ne(), fI = Boolean(II && LI), GI = Boolean(eI && XI && AI && aI);
      return jL = class {
        constructor(II, LI, eI, AI) {
          this.stringify = II, this.mapOpts = eI.map || {}, this.root = LI, this.opts = eI, this.css = AI, this.originalCSS = AI, this.usesFileUrls = !this.mapOpts.from && this.mapOpts.absolute, this.memoizedFileURLs = new Map, this.memoizedPaths = new Map, this.memoizedURLs = new Map
        }
        addAnnotation() {
          let II;
          II = this.isInline() ? "data:application/json;base64," + this.toBase64(this.map.toString()) : "string" === typeof this.mapOpts.annotation ? this.mapOpts.annotation : "function" === typeof this.mapOpts.annotation ? this.mapOpts.annotation(this.opts.to, this.root) : this.outputFile() + ".map";
          let LI = "\n";
          this.css.includes("\r\n") && (LI = "\r\n"), this.css += LI + "/*# sourceMappingURL=" + II + " */"
        }
        applyPrevMaps() {
          for (let LI of this.previous()) {
            let AI, XI = this.toUrl(this.path(LI.file)),
              aI = LI.root || eI(LI.file);
            !1 === this.mapOpts.sourcesContent ? (AI = new II(LI.text), AI.sourcesContent && (AI.sourcesContent = null)) : AI = LI.consumer(), this.map.applySourceMap(AI, XI, this.toUrl(this.path(aI)))
          }
        }
        clearAnnotation() {
          if (!1 !== this.mapOpts.annotation)
            if (this.root) {
              let II;
              for (let LI = this.root.nodes.length - 1; LI >= 0; LI--) II = this.root.nodes[LI], "comment" === II.type && 0 === II.text.indexOf("# sourceMappingURL=") && this.root.removeChild(LI)
            } else this.css && (this.css = this.css.replace(/\n*?\/\*#[\S\s]*?\*\/$/gm, ""))
        }
        generate() {
          if (this.clearAnnotation(), GI && fI && this.isMap()) return this.generateMap();
          {
            let II = "";
            return this.stringify(this.root, (LI => {
              II += LI
            })), [II]
          }
        }
        generateMap() {
          if (this.root) this.generateString();
          else if (1 === this.previous().length) {
            let II = this.previous()[0].consumer();
            II.file = this.outputFile(), this.map = LI.fromSourceMap(II, {
              ignoreInvalidMapping: !0
            })
          } else this.map = new LI({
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
          this.css = "", this.map = new LI({
            file: this.outputFile(),
            ignoreInvalidMapping: !0
          });
          let II, eI, AI = 1,
            XI = 1,
            aI = "<no source>",
            KI = {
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
          this.stringify(this.root, ((LI, SI, fI) => {
            if (this.css += LI, SI && "end" !== fI && (KI.generated.line = AI, KI.generated.column = XI - 1, SI.source && SI.source.start ? (KI.source = this.sourcePath(SI), KI.original.line = SI.source.start.line, KI.original.column = SI.source.start.column - 1, this.map.addMapping(KI)) : (KI.source = aI, KI.original.line = 1, KI.original.column = 0, this.map.addMapping(KI))), II = LI.match(/\n/g), II ? (AI += II.length, eI = LI.lastIndexOf("\n"), XI = LI.length - eI) : XI += LI.length, SI && "start" !== fI) {
              let II = SI.parent || {
                raws: {}
              };
              ("decl" === SI.type || "atrule" === SI.type && !SI.nodes) && SI === II.last && !II.raws.semicolon || (SI.source && SI.source.end ? (KI.source = this.sourcePath(SI), KI.original.line = SI.source.end.line, KI.original.column = SI.source.end.column - 1, KI.generated.line = AI, KI.generated.column = XI - 2, this.map.addMapping(KI)) : (KI.source = aI, KI.original.line = 1, KI.original.column = 0, KI.generated.line = AI, KI.generated.column = XI - 1, this.map.addMapping(KI)))
            }
          }))
        }
        isAnnotation() {
          return !!this.isInline() || ("undefined" !== typeof this.mapOpts.annotation ? this.mapOpts.annotation : !this.previous().length || this.previous().some((II => II.annotation)))
        }
        isInline() {
          if ("undefined" !== typeof this.mapOpts.inline) return this.mapOpts.inline;
          let II = this.mapOpts.annotation;
          return ("undefined" === typeof II || !0 === II) && (!this.previous().length || this.previous().some((II => II.inline)))
        }
        isMap() {
          return "undefined" !== typeof this.opts.map ? !!this.opts.map : this.previous().length > 0
        }
        isSourcesContent() {
          return "undefined" !== typeof this.mapOpts.sourcesContent ? this.mapOpts.sourcesContent : !this.previous().length || this.previous().some((II => II.withContent()))
        }
        outputFile() {
          return this.opts.to ? this.path(this.opts.to) : this.opts.from ? this.path(this.opts.from) : "to.css"
        }
        path(II) {
          if (this.mapOpts.absolute) return II;
          if (60 === II.charCodeAt(0)) return II;
          if (/^\w+:\/\//.test(II)) return II;
          let LI = this.memoizedPaths.get(II);
          if (LI) return LI;
          let aI = this.opts.to ? eI(this.opts.to) : ".";
          "string" === typeof this.mapOpts.annotation && (aI = eI(XI(aI, this.mapOpts.annotation)));
          let KI = AI(aI, II);
          return this.memoizedPaths.set(II, KI), KI
        }
        previous() {
          if (!this.previousMaps)
            if (this.previousMaps = [], this.root) this.root.walk((II => {
              if (II.source && II.source.input.map) {
                let LI = II.source.input.map;
                this.previousMaps.includes(LI) || this.previousMaps.push(LI)
              }
            }));
            else {
              let II = new SI(this.originalCSS, this.opts);
              II.map && this.previousMaps.push(II.map)
            } return this.previousMaps
        }
        setSourcesContent() {
          let II = {};
          if (this.root) this.root.walk((LI => {
            if (LI.source) {
              let eI = LI.source.input.from;
              if (eI && !II[eI]) {
                II[eI] = !0;
                let AI = this.usesFileUrls ? this.toFileUrl(eI) : this.toUrl(this.path(eI));
                this.map.setSourceContent(AI, LI.source.input.css)
              }
            }
          }));
          else if (this.css) {
            let II = this.opts.from ? this.toUrl(this.path(this.opts.from)) : "<no source>";
            this.map.setSourceContent(II, this.css)
          }
        }
        sourcePath(II) {
          return this.mapOpts.from ? this.toUrl(this.mapOpts.from) : this.usesFileUrls ? this.toFileUrl(II.source.input.from) : this.toUrl(this.path(II.source.input.from))
        }
        toBase64(II) {
          return Buffer ? Buffer.from(II).toString("base64") : window.btoa(unescape(encodeURIComponent(II)))
        }
        toFileUrl(II) {
          let LI = this.memoizedFileURLs.get(II);
          if (LI) return LI;
          if (KI) {
            let LI = KI(II).toString();
            return this.memoizedFileURLs.set(II, LI), LI
          }
          throw new Error("`map.absolute` option is not available in this PostCSS build")
        }
        toUrl(II) {
          let LI = this.memoizedURLs.get(II);
          if (LI) return LI;
          "\\" === aI && (II = II.replace(/\\/g, "/"));
          let eI = encodeURI(II).replace(/[#?]/g, encodeURIComponent);
          return this.memoizedURLs.set(II, eI), eI
        }
      }
    }

    function Oe() {
      if (VL) return iL;
      VL = 1;
      let II = se();
      class LI extends II {
        constructor(II) {
          super(II), this.type = "comment"
        }
      }
      return iL = LI, LI.default = LI, iL
    }

    function Me() {
      if (xL) return EL;
      xL = 1;
      let II, LI, eI, AI, {
          isClean: XI,
          my: aI
        } = we(),
        KI = We(),
        SI = Oe(),
        fI = se();

      function GI(II) {
        return II.map((II => (II.nodes && (II.nodes = GI(II.nodes)), delete II.source, II)))
      }

      function uI(II) {
        if (II[XI] = !1, II.proxyOf.nodes)
          for (let LI of II.proxyOf.nodes) uI(LI)
      }
      class yI extends fI {
        append() {
          for (var II = arguments.length, LI = new Array(II), eI = 0; eI < II; eI++) LI[eI] = arguments[eI];
          for (let AI of LI) {
            let II = this.normalize(AI, this.last);
            for (let LI of II) this.proxyOf.nodes.push(LI)
          }
          return this.markDirty(), this
        }
        cleanRaws(II) {
          if (super.cleanRaws(II), this.nodes)
            for (let LI of this.nodes) LI.cleanRaws(II)
        }
        each(II) {
          if (!this.proxyOf.nodes) return;
          let LI, eI, AI = this.getIterator();
          for (; this.indexes[AI] < this.proxyOf.nodes.length && (LI = this.indexes[AI], eI = II(this.proxyOf.nodes[LI], LI), !1 !== eI);) this.indexes[AI] += 1;
          return delete this.indexes[AI], eI
        }
        every(II) {
          return this.nodes.every(II)
        }
        getIterator() {
          this.lastEach || (this.lastEach = 0), this.indexes || (this.indexes = {}), this.lastEach += 1;
          let II = this.lastEach;
          return this.indexes[II] = 0, II
        }
        getProxyProcessor() {
          return {
            get: (II, LI) => "proxyOf" === LI ? II : II[LI] ? "each" === LI || "string" === typeof LI && LI.startsWith("walk") ? function() {
              for (var eI = arguments.length, AI = new Array(eI), XI = 0; XI < eI; XI++) AI[XI] = arguments[XI];
              return II[LI](...AI.map((II => "function" === typeof II ? (LI, eI) => II(LI.toProxy(), eI) : II)))
            } : "every" === LI || "some" === LI ? eI => II[LI]((function(II) {
              for (var LI = arguments.length, AI = new Array(LI > 1 ? LI - 1 : 0), XI = 1; XI < LI; XI++) AI[XI - 1] = arguments[XI];
              return eI(II.toProxy(), ...AI)
            })) : "root" === LI ? () => II.root().toProxy() : "nodes" === LI ? II.nodes.map((II => II.toProxy())) : "first" === LI || "last" === LI ? II[LI].toProxy() : II[LI] : II[LI],
            set: (II, LI, eI) => (II[LI] === eI || (II[LI] = eI, "name" !== LI && "params" !== LI && "selector" !== LI || II.markDirty()), !0)
          }
        }
        index(II) {
          return "number" === typeof II ? II : (II.proxyOf && (II = II.proxyOf), this.proxyOf.nodes.indexOf(II))
        }
        insertAfter(II, LI) {
          let eI, AI = this.index(II),
            XI = this.normalize(LI, this.proxyOf.nodes[AI]).reverse();
          AI = this.index(II);
          for (let aI of XI) this.proxyOf.nodes.splice(AI + 1, 0, aI);
          for (let aI in this.indexes) eI = this.indexes[aI], AI < eI && (this.indexes[aI] = eI + XI.length);
          return this.markDirty(), this
        }
        insertBefore(II, LI) {
          let eI, AI = this.index(II),
            XI = 0 === AI && "prepend",
            aI = this.normalize(LI, this.proxyOf.nodes[AI], XI).reverse();
          AI = this.index(II);
          for (let KI of aI) this.proxyOf.nodes.splice(AI, 0, KI);
          for (let KI in this.indexes) eI = this.indexes[KI], AI <= eI && (this.indexes[KI] = eI + aI.length);
          return this.markDirty(), this
        }
        normalize(AI, fI) {
          if ("string" === typeof AI) AI = GI(II(AI).nodes);
          else if ("undefined" === typeof AI) AI = [];
          else if (Array.isArray(AI)) {
            AI = AI.slice(0);
            for (let II of AI) II.parent && II.parent.removeChild(II, "ignore")
          } else if ("root" === AI.type && "document" !== this.type) {
            AI = AI.nodes.slice(0);
            for (let II of AI) II.parent && II.parent.removeChild(II, "ignore")
          } else if (AI.type) AI = [AI];
          else if (AI.prop) {
            if ("undefined" === typeof AI.value) throw new Error("Value field is missed in node creation");
            "string" !== typeof AI.value && (AI.value = String(AI.value)), AI = [new KI(AI)]
          } else if (AI.selector) AI = [new LI(AI)];
          else if (AI.name) AI = [new eI(AI)];
          else {
            if (!AI.text) throw new Error("Unknown node type in node creation");
            AI = [new SI(AI)]
          }
          return AI.map((II => (II[aI] || yI.rebuild(II), (II = II.proxyOf).parent && II.parent.removeChild(II), II[XI] && uI(II), "undefined" === typeof II.raws.before && fI && "undefined" !== typeof fI.raws.before && (II.raws.before = fI.raws.before.replace(/\S/g, "")), II.parent = this.proxyOf, II)))
        }
        prepend() {
          for (var II = arguments.length, LI = new Array(II), eI = 0; eI < II; eI++) LI[eI] = arguments[eI];
          LI = LI.reverse();
          for (let AI of LI) {
            let II = this.normalize(AI, this.first, "prepend").reverse();
            for (let LI of II) this.proxyOf.nodes.unshift(LI);
            for (let LI in this.indexes) this.indexes[LI] = this.indexes[LI] + II.length
          }
          return this.markDirty(), this
        }
        push(II) {
          return II.parent = this, this.proxyOf.nodes.push(II), this
        }
        removeAll() {
          for (let II of this.proxyOf.nodes) II.parent = void 0;
          return this.proxyOf.nodes = [], this.markDirty(), this
        }
        removeChild(II) {
          let LI;
          II = this.index(II), this.proxyOf.nodes[II].parent = void 0, this.proxyOf.nodes.splice(II, 1);
          for (let eI in this.indexes) LI = this.indexes[eI], LI >= II && (this.indexes[eI] = LI - 1);
          return this.markDirty(), this
        }
        replaceValues(II, LI, eI) {
          return eI || (eI = LI, LI = {}), this.walkDecls((AI => {
            LI.props && !LI.props.includes(AI.prop) || LI.fast && !AI.value.includes(LI.fast) || (AI.value = AI.value.replace(II, eI))
          })), this.markDirty(), this
        }
        some(II) {
          return this.nodes.some(II)
        }
        walk(II) {
          return this.each(((LI, eI) => {
            let AI;
            try {
              AI = II(LI, eI)
            } catch (XI) {
              throw LI.addToError(XI)
            }
            return !1 !== AI && LI.walk && (AI = LI.walk(II)), AI
          }))
        }
        walkAtRules(II, LI) {
          return LI ? II instanceof RegExp ? this.walk(((eI, AI) => {
            if ("atrule" === eI.type && II.test(eI.name)) return LI(eI, AI)
          })) : this.walk(((eI, AI) => {
            if ("atrule" === eI.type && eI.name === II) return LI(eI, AI)
          })) : (LI = II, this.walk(((II, eI) => {
            if ("atrule" === II.type) return LI(II, eI)
          })))
        }
        walkComments(II) {
          return this.walk(((LI, eI) => {
            if ("comment" === LI.type) return II(LI, eI)
          }))
        }
        walkDecls(II, LI) {
          return LI ? II instanceof RegExp ? this.walk(((eI, AI) => {
            if ("decl" === eI.type && II.test(eI.prop)) return LI(eI, AI)
          })) : this.walk(((eI, AI) => {
            if ("decl" === eI.type && eI.prop === II) return LI(eI, AI)
          })) : (LI = II, this.walk(((II, eI) => {
            if ("decl" === II.type) return LI(II, eI)
          })))
        }
        walkRules(II, LI) {
          return LI ? II instanceof RegExp ? this.walk(((eI, AI) => {
            if ("rule" === eI.type && II.test(eI.selector)) return LI(eI, AI)
          })) : this.walk(((eI, AI) => {
            if ("rule" === eI.type && eI.selector === II) return LI(eI, AI)
          })) : (LI = II, this.walk(((II, eI) => {
            if ("rule" === II.type) return LI(II, eI)
          })))
        }
        get first() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[0]
        }
        get last() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[this.proxyOf.nodes.length - 1]
        }
      }
      return yI.registerParse = LI => {
        II = LI
      }, yI.registerRule = II => {
        LI = II
      }, yI.registerAtRule = II => {
        eI = II
      }, yI.registerRoot = II => {
        AI = II
      }, EL = yI, yI.default = yI, yI.rebuild = II => {
        "atrule" === II.type ? Object.setPrototypeOf(II, eI.prototype) : "rule" === II.type ? Object.setPrototypeOf(II, LI.prototype) : "decl" === II.type ? Object.setPrototypeOf(II, KI.prototype) : "comment" === II.type ? Object.setPrototypeOf(II, SI.prototype) : "root" === II.type && Object.setPrototypeOf(II, AI.prototype), II[aI] = !0, II.nodes && II.nodes.forEach((II => {
          yI.rebuild(II)
        }))
      }, EL
    }

    function Ne() {
      if (rL) return YL;
      rL = 1;
      let II, LI, eI = Me();
      class AI extends eI {
        constructor(II) {
          super({
            type: "document",
            ...II
          }), this.nodes || (this.nodes = [])
        }
        toResult() {
          let eI = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new II(new LI, this, eI).stringify()
        }
      }
      return AI.registerLazyResult = LI => {
        II = LI
      }, AI.registerProcessor = II => {
        LI = II
      }, YL = AI, AI.default = AI, YL
    }

    function Ze() {
      if (qL) return RL;
      qL = 1;
      let II = {};
      return RL = function(LI) {
        II[LI] || (II[LI] = !0, "undefined" !== typeof console && console.warn && console.warn(LI))
      }
    }

    function je() {
      if (gL) return tL;
      gL = 1;
      class II {
        constructor(II) {
          let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.type = "warning", this.text = II, LI.node && LI.node.source) {
            let II = LI.node.rangeBy(LI);
            this.line = II.start.line, this.column = II.start.column, this.endLine = II.end.line, this.endColumn = II.end.column
          }
          for (let eI in LI) this[eI] = LI[eI]
        }
        toString() {
          return this.node ? this.node.error(this.text, {
            index: this.index,
            plugin: this.plugin,
            word: this.word
          }).message : this.plugin ? this.plugin + ": " + this.text : this.text
        }
      }
      return tL = II, II.default = II, tL
    }

    function Qe() {
      if (bL) return PL;
      bL = 1;
      let II = je();
      class LI {
        constructor(II, LI, eI) {
          this.processor = II, this.messages = [], this.root = LI, this.opts = eI, this.css = void 0, this.map = void 0
        }
        toString() {
          return this.css
        }
        warn(LI) {
          let eI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          eI.plugin || this.lastPlugin && this.lastPlugin.postcssPlugin && (eI.plugin = this.lastPlugin.postcssPlugin);
          let AI = new II(LI, eI);
          return this.messages.push(AI), AI
        }
        warnings() {
          return this.messages.filter((II => "warning" === II.type))
        }
        get content() {
          return this.css
        }
      }
      return PL = LI, LI.default = LI, PL
    }

    function ie() {
      if (Le) return Ie;
      Le = 1;
      let II = Me();
      class LI extends II {
        constructor(II) {
          super(II), this.type = "atrule"
        }
        append() {
          return this.proxyOf.nodes || (this.nodes = []), super.append(...arguments)
        }
        prepend() {
          return this.proxyOf.nodes || (this.nodes = []), super.prepend(...arguments)
        }
      }
      return Ie = LI, LI.default = LI, II.registerAtRule(LI), Ie
    }

    function Ve() {
      if (Ae) return ee;
      Ae = 1;
      let II, LI, eI = Me();
      class AI extends eI {
        constructor(II) {
          super(II), this.type = "root", this.nodes || (this.nodes = [])
        }
        normalize(II, LI, eI) {
          let AI = super.normalize(II);
          if (LI)
            if ("prepend" === eI) this.nodes.length > 1 ? LI.raws.before = this.nodes[1].raws.before : delete LI.raws.before;
            else if (this.first !== LI)
            for (let XI of AI) XI.raws.before = LI.raws.before;
          return AI
        }
        removeChild(II, LI) {
          let eI = this.index(II);
          return !LI && 0 === eI && this.nodes.length > 1 && (this.nodes[1].raws.before = this.nodes[eI].raws.before), super.removeChild(II)
        }
        toResult() {
          let eI = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new II(new LI, this, eI).stringify()
        }
      }
      return AI.registerLazyResult = LI => {
        II = LI
      }, AI.registerProcessor = II => {
        LI = II
      }, ee = AI, AI.default = AI, eI.registerRoot(AI), ee
    }

    function Ee() {
      if (ae) return Xe;
      ae = 1;
      let II = {
        comma: LI => II.split(LI, [","], !0),
        space: LI => II.split(LI, [" ", "\n", "\t"]),
        split(II, LI, eI) {
          let AI = [],
            XI = "",
            aI = !1,
            KI = 0,
            SI = !1,
            fI = "",
            GI = !1;
          for (let uI of II) GI ? GI = !1 : "\\" === uI ? GI = !0 : SI ? uI === fI && (SI = !1) : '"' === uI || "'" === uI ? (SI = !0, fI = uI) : "(" === uI ? KI += 1 : ")" === uI ? KI > 0 && (KI -= 1) : 0 === KI && LI.includes(uI) && (aI = !0), aI ? ("" !== XI && AI.push(XI.trim()), XI = "", aI = !1) : XI += uI;
          return (eI || "" !== XI) && AI.push(XI.trim()), AI
        }
      };
      return Xe = II, II.default = II, Xe
    }

    function xe() {
      if (Se) return Ke;
      Se = 1;
      let II = Me(),
        LI = Ee();
      class eI extends II {
        constructor(II) {
          super(II), this.type = "rule", this.nodes || (this.nodes = [])
        }
        get selectors() {
          return LI.comma(this.selector)
        }
        set selectors(II) {
          let LI = this.selector ? this.selector.match(/,\s*/) : null,
            eI = LI ? LI[0] : "," + this.raw("between", "beforeOpen");
          this.selector = II.join(eI)
        }
      }
      return Ke = eI, eI.default = eI, II.registerRule(eI), Ke
    }

    function Ye() {
      if (Ge) return fe;
      Ge = 1;
      let II = We(),
        LI = function() {
          if (oL) return kL;
          oL = 1;
          const II = "'".charCodeAt(0),
            LI = '"'.charCodeAt(0),
            eI = "\\".charCodeAt(0),
            AI = "/".charCodeAt(0),
            XI = "\n".charCodeAt(0),
            aI = " ".charCodeAt(0),
            KI = "\f".charCodeAt(0),
            SI = "\t".charCodeAt(0),
            fI = "\r".charCodeAt(0),
            GI = "[".charCodeAt(0),
            uI = "]".charCodeAt(0),
            yI = "(".charCodeAt(0),
            TI = ")".charCodeAt(0),
            HI = "{".charCodeAt(0),
            vI = "}".charCodeAt(0),
            cI = ";".charCodeAt(0),
            JI = "*".charCodeAt(0),
            BI = ":".charCodeAt(0),
            hI = "@".charCodeAt(0),
            pI = /[\t\n\f\r "#'()/;[\\\]{}]/g,
            zI = /[\t\n\f\r !"#'():;@[\\\]{}]|\/(?=\*)/g,
            dI = /.[\r\n"'(/\\]/,
            CI = /[\da-f]/i;
          return kL = function(wI) {
            let mI, UI, sI, WI, FI, lI, nI, DI, OI, MI, NI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
              ZI = wI.css.valueOf(),
              jI = NI.ignoreErrors,
              QI = ZI.length,
              iI = 0,
              VI = [],
              EI = [];

            function xI(II) {
              throw wI.error("Unclosed " + II, iI)
            }
            return {
              back: function(II) {
                EI.push(II)
              },
              endOfFile: function() {
                return 0 === EI.length && iI >= QI
              },
              nextToken: function(wI) {
                if (EI.length) return EI.pop();
                if (iI >= QI) return;
                let NI = !!wI && wI.ignoreUnclosed;
                switch (mI = ZI.charCodeAt(iI), mI) {
                  case XI:
                  case aI:
                  case SI:
                  case fI:
                  case KI:
                    UI = iI;
                    do {
                      UI += 1, mI = ZI.charCodeAt(UI)
                    } while (mI === aI || mI === XI || mI === SI || mI === fI || mI === KI);
                    MI = ["space", ZI.slice(iI, UI)], iI = UI - 1;
                    break;
                  case GI:
                  case uI:
                  case HI:
                  case vI:
                  case BI:
                  case cI:
                  case TI: {
                    let II = String.fromCharCode(mI);
                    MI = [II, II, iI];
                    break
                  }
                  case yI:
                    if (DI = VI.length ? VI.pop()[1] : "", OI = ZI.charCodeAt(iI + 1), "url" === DI && OI !== II && OI !== LI && OI !== aI && OI !== XI && OI !== SI && OI !== KI && OI !== fI) {
                      UI = iI;
                      do {
                        if (lI = !1, UI = ZI.indexOf(")", UI + 1), -1 === UI) {
                          if (jI || NI) {
                            UI = iI;
                            break
                          }
                          xI("bracket")
                        }
                        for (nI = UI; ZI.charCodeAt(nI - 1) === eI;) nI -= 1, lI = !lI
                      } while (lI);
                      MI = ["brackets", ZI.slice(iI, UI + 1), iI, UI], iI = UI
                    } else UI = ZI.indexOf(")", iI + 1), WI = ZI.slice(iI, UI + 1), -1 === UI || dI.test(WI) ? MI = ["(", "(", iI] : (MI = ["brackets", WI, iI, UI], iI = UI);
                    break;
                  case II:
                  case LI:
                    sI = mI === II ? "'" : '"', UI = iI;
                    do {
                      if (lI = !1, UI = ZI.indexOf(sI, UI + 1), -1 === UI) {
                        if (jI || NI) {
                          UI = iI + 1;
                          break
                        }
                        xI("string")
                      }
                      for (nI = UI; ZI.charCodeAt(nI - 1) === eI;) nI -= 1, lI = !lI
                    } while (lI);
                    MI = ["string", ZI.slice(iI, UI + 1), iI, UI], iI = UI;
                    break;
                  case hI:
                    pI.lastIndex = iI + 1, pI.test(ZI), UI = 0 === pI.lastIndex ? ZI.length - 1 : pI.lastIndex - 2, MI = ["at-word", ZI.slice(iI, UI + 1), iI, UI], iI = UI;
                    break;
                  case eI:
                    for (UI = iI, FI = !0; ZI.charCodeAt(UI + 1) === eI;) UI += 1, FI = !FI;
                    if (mI = ZI.charCodeAt(UI + 1), FI && mI !== AI && mI !== aI && mI !== XI && mI !== SI && mI !== fI && mI !== KI && (UI += 1, CI.test(ZI.charAt(UI)))) {
                      for (; CI.test(ZI.charAt(UI + 1));) UI += 1;
                      ZI.charCodeAt(UI + 1) === aI && (UI += 1)
                    }
                    MI = ["word", ZI.slice(iI, UI + 1), iI, UI], iI = UI;
                    break;
                  default:
                    mI === AI && ZI.charCodeAt(iI + 1) === JI ? (UI = ZI.indexOf("*/", iI + 2) + 1, 0 === UI && (jI || NI ? UI = ZI.length : xI("comment")), MI = ["comment", ZI.slice(iI, UI + 1), iI, UI], iI = UI) : (zI.lastIndex = iI + 1, zI.test(ZI), UI = 0 === zI.lastIndex ? ZI.length - 1 : zI.lastIndex - 2, MI = ["word", ZI.slice(iI, UI + 1), iI, UI], VI.push(MI), iI = UI)
                }
                return iI++, MI
              },
              position: function() {
                return iI
              }
            }
          }, kL
        }(),
        eI = Oe(),
        AI = ie(),
        XI = Ve(),
        aI = xe();
      const KI = {
        empty: !0,
        space: !0
      };
      return fe = class {
        constructor(II) {
          this.input = II, this.root = new XI, this.current = this.root, this.spaces = "", this.semicolon = !1, this.createTokenizer(), this.root.source = {
            input: II,
            start: {
              column: 1,
              line: 1,
              offset: 0
            }
          }
        }
        atrule(II) {
          let LI, eI, XI, aI = new AI;
          aI.name = II[1].slice(1), "" === aI.name && this.unnamedAtrule(aI, II), this.init(aI, II[2]);
          let KI = !1,
            SI = !1,
            fI = [],
            GI = [];
          for (; !this.tokenizer.endOfFile();) {
            if (LI = (II = this.tokenizer.nextToken())[0], "(" === LI || "[" === LI ? GI.push("(" === LI ? ")" : "]") : "{" === LI && GI.length > 0 ? GI.push("}") : LI === GI[GI.length - 1] && GI.pop(), 0 === GI.length) {
              if (";" === LI) {
                aI.source.end = this.uC(II[2]), aI.source.end.offset++, this.semicolon = !0;
                break
              }
              if ("{" === LI) {
                SI = !0;
                break
              }
              if ("}" === LI) {
                if (fI.length > 0) {
                  for (XI = fI.length - 1, eI = fI[XI]; eI && "space" === eI[0];) eI = fI[--XI];
                  eI && (aI.source.end = this.uC(eI[3] || eI[2]), aI.source.end.offset++)
                }
                this.end(II);
                break
              }
              fI.push(II)
            } else fI.push(II);
            if (this.tokenizer.endOfFile()) {
              KI = !0;
              break
            }
          }
          aI.raws.between = this.spacesAndCommentsFromEnd(fI), fI.length ? (aI.raws.afterName = this.spacesAndCommentsFromStart(fI), this.raw(aI, "params", fI), KI && (II = fI[fI.length - 1], aI.source.end = this.uC(II[3] || II[2]), aI.source.end.offset++, this.spaces = aI.raws.between, aI.raws.between = "")) : (aI.raws.afterName = "", aI.params = ""), SI && (aI.nodes = [], this.current = aI)
        }
        checkMissedSemicolon(II) {
          let LI = this.colon(II);
          if (!1 === LI) return;
          let eI, AI = 0;
          for (let XI = LI - 1; XI >= 0 && (eI = II[XI], "space" === eI[0] || (AI += 1, 2 !== AI)); XI--);
          throw this.input.error("Missed semicolon", "word" === eI[0] ? eI[3] + 1 : eI[2])
        }
        colon(II) {
          let LI, eI, AI, XI = 0;
          for (let [aI, KI] of II.entries()) {
            if (LI = KI, eI = LI[0], "(" === eI && (XI += 1), ")" === eI && (XI -= 1), 0 === XI && ":" === eI) {
              if (AI) {
                if ("word" === AI[0] && "progid" === AI[1]) continue;
                return aI
              }
              this.doubleColon(LI)
            }
            AI = LI
          }
          return !1
        }
        comment(II) {
          let LI = new eI;
          this.init(LI, II[2]), LI.source.end = this.uC(II[3] || II[2]), LI.source.end.offset++;
          let AI = II[1].slice(2, -2);
          if (/^\s*$/.test(AI)) LI.text = "", LI.raws.left = AI, LI.raws.right = "";
          else {
            let II = AI.match(/^(\s*)([^]*\S)(\s*)$/);
            LI.text = II[2], LI.raws.left = II[1], LI.raws.right = II[3]
          }
        }
        createTokenizer() {
          this.tokenizer = LI(this.input)
        }
        decl(LI, eI) {
          let AI = new II;
          this.init(AI, LI[0][2]);
          let XI, aI = LI[LI.length - 1];
          for (";" === aI[0] && (this.semicolon = !0, LI.pop()), AI.source.end = this.uC(aI[3] || aI[2] || function(II) {
              for (let LI = II.length - 1; LI >= 0; LI--) {
                let eI = II[LI],
                  AI = eI[3] || eI[2];
                if (AI) return AI
              }
            }(LI)), AI.source.end.offset++;
            "word" !== LI[0][0];) 1 === LI.length && this.unknownWord(LI), AI.raws.before += LI.shift()[1];
          for (AI.source.start = this.uC(LI[0][2]), AI.prop = ""; LI.length;) {
            let II = LI[0][0];
            if (":" === II || "space" === II || "comment" === II) break;
            AI.prop += LI.shift()[1]
          }
          for (AI.raws.between = ""; LI.length;) {
            if (XI = LI.shift(), ":" === XI[0]) {
              AI.raws.between += XI[1];
              break
            }
            "word" === XI[0] && /\w/.test(XI[1]) && this.unknownWord([XI]), AI.raws.between += XI[1]
          }
          "_" !== AI.prop[0] && "*" !== AI.prop[0] || (AI.raws.before += AI.prop[0], AI.prop = AI.prop.slice(1));
          let KI, SI = [];
          for (; LI.length && (KI = LI[0][0], "space" === KI || "comment" === KI);) SI.push(LI.shift());
          this.precheckMissedSemicolon(LI);
          for (let II = LI.length - 1; II >= 0; II--) {
            if (XI = LI[II], "!important" === XI[1].toLowerCase()) {
              AI.important = !0;
              let eI = this.stringFrom(LI, II);
              eI = this.spacesFromEnd(LI) + eI, " !important" !== eI && (AI.raws.important = eI);
              break
            }
            if ("important" === XI[1].toLowerCase()) {
              let eI = LI.slice(0),
                XI = "";
              for (let LI = II; LI > 0; LI--) {
                let II = eI[LI][0];
                if (0 === XI.trim().indexOf("!") && "space" !== II) break;
                XI = eI.pop()[1] + XI
              }
              0 === XI.trim().indexOf("!") && (AI.important = !0, AI.raws.important = XI, LI = eI)
            }
            if ("space" !== XI[0] && "comment" !== XI[0]) break
          }
          LI.some((II => "space" !== II[0] && "comment" !== II[0])) && (AI.raws.between += SI.map((II => II[1])).join(""), SI = []), this.raw(AI, "value", SI.concat(LI), eI), AI.value.includes(":") && !eI && this.checkMissedSemicolon(LI)
        }
        doubleColon(II) {
          throw this.input.error("Double colon", {
            offset: II[2]
          }, {
            offset: II[2] + II[1].length
          })
        }
        emptyRule(II) {
          let LI = new aI;
          this.init(LI, II[2]), LI.selector = "", LI.raws.between = "", this.current = LI
        }
        end(II) {
          this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.semicolon = !1, this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.spaces = "", this.current.parent ? (this.current.source.end = this.uC(II[2]), this.current.source.end.offset++, this.current = this.current.parent) : this.unexpectedClose(II)
        }
        endFile() {
          this.current.parent && this.unclosedBlock(), this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.root.source.end = this.uC(this.tokenizer.position())
        }
        freeSemicolon(II) {
          if (this.spaces += II[1], this.current.nodes) {
            let II = this.current.nodes[this.current.nodes.length - 1];
            II && "rule" === II.type && !II.raws.ownSemicolon && (II.raws.ownSemicolon = this.spaces, this.spaces = "")
          }
        }
        uC(II) {
          let LI = this.input.fromOffset(II);
          return {
            column: LI.col,
            line: LI.line,
            offset: II
          }
        }
        init(II, LI) {
          this.current.push(II), II.source = {
            input: this.input,
            start: this.uC(LI)
          }, II.raws.before = this.spaces, this.spaces = "", "comment" !== II.type && (this.semicolon = !1)
        }
        other(II) {
          let LI = !1,
            eI = null,
            AI = !1,
            XI = null,
            aI = [],
            KI = II[1].startsWith("--"),
            SI = [],
            fI = II;
          for (; fI;) {
            if (eI = fI[0], SI.push(fI), "(" === eI || "[" === eI) XI || (XI = fI), aI.push("(" === eI ? ")" : "]");
            else if (KI && AI && "{" === eI) XI || (XI = fI), aI.push("}");
            else if (0 === aI.length) {
              if (";" === eI) {
                if (AI) return void this.decl(SI, KI);
                break
              }
              if ("{" === eI) return void this.rule(SI);
              if ("}" === eI) {
                this.tokenizer.back(SI.pop()), LI = !0;
                break
              }
              ":" === eI && (AI = !0)
            } else eI === aI[aI.length - 1] && (aI.pop(), 0 === aI.length && (XI = null));
            fI = this.tokenizer.nextToken()
          }
          if (this.tokenizer.endOfFile() && (LI = !0), aI.length > 0 && this.unclosedBracket(XI), LI && AI) {
            if (!KI)
              for (; SI.length && (fI = SI[SI.length - 1][0], "space" === fI || "comment" === fI);) this.tokenizer.back(SI.pop());
            this.decl(SI, KI)
          } else this.unknownWord(SI)
        }
        parse() {
          let II;
          for (; !this.tokenizer.endOfFile();) switch (II = this.tokenizer.nextToken(), II[0]) {
            case "space":
              this.spaces += II[1];
              break;
            case ";":
              this.freeSemicolon(II);
              break;
            case "}":
              this.end(II);
              break;
            case "comment":
              this.comment(II);
              break;
            case "at-word":
              this.atrule(II);
              break;
            case "{":
              this.emptyRule(II);
              break;
            default:
              this.other(II)
          }
          this.endFile()
        }
        precheckMissedSemicolon() {}
        raw(II, LI, eI, AI) {
          let XI, aI, SI, fI, GI = eI.length,
            uI = "",
            yI = !0;
          for (let TI = 0; TI < GI; TI += 1) XI = eI[TI], aI = XI[0], "space" !== aI || TI !== GI - 1 || AI ? "comment" === aI ? (fI = eI[TI - 1] ? eI[TI - 1][0] : "empty", SI = eI[TI + 1] ? eI[TI + 1][0] : "empty", KI[fI] || KI[SI] || "," === uI.slice(-1) ? yI = !1 : uI += XI[1]) : uI += XI[1] : yI = !1;
          if (!yI) {
            let AI = eI.reduce(((II, LI) => II + LI[1]), "");
            II.raws[LI] = {
              raw: AI,
              value: uI
            }
          }
          II[LI] = uI
        }
        rule(II) {
          II.pop();
          let LI = new aI;
          this.init(LI, II[0][2]), LI.raws.between = this.spacesAndCommentsFromEnd(II), this.raw(LI, "selector", II), this.current = LI
        }
        spacesAndCommentsFromEnd(II) {
          let LI, eI = "";
          for (; II.length && (LI = II[II.length - 1][0], "space" === LI || "comment" === LI);) eI = II.pop()[1] + eI;
          return eI
        }
        spacesAndCommentsFromStart(II) {
          let LI, eI = "";
          for (; II.length && (LI = II[0][0], "space" === LI || "comment" === LI);) eI += II.shift()[1];
          return eI
        }
        spacesFromEnd(II) {
          let LI, eI = "";
          for (; II.length && (LI = II[II.length - 1][0], "space" === LI);) eI = II.pop()[1] + eI;
          return eI
        }
        stringFrom(II, LI) {
          let eI = "";
          for (let AI = LI; AI < II.length; AI++) eI += II[AI][1];
          return II.splice(LI, II.length - LI), eI
        }
        unclosedBlock() {
          let II = this.current.source.start;
          throw this.input.error("Unclosed block", II.line, II.column)
        }
        unclosedBracket(II) {
          throw this.input.error("Unclosed bracket", {
            offset: II[2]
          }, {
            offset: II[2] + 1
          })
        }
        unexpectedClose(II) {
          throw this.input.error("Unexpected }", {
            offset: II[2]
          }, {
            offset: II[2] + 1
          })
        }
        unknownWord(II) {
          throw this.input.error("Unknown word", {
            offset: II[0][2]
          }, {
            offset: II[0][2] + II[0][1].length
          })
        }
        unnamedAtrule(II, LI) {
          throw this.input.error("At-rule without name", {
            offset: LI[2]
          }, {
            offset: LI[2] + LI[1].length
          })
        }
      }
    }

    function re() {
      if (ye) return ue;
      ye = 1;
      let II = Me(),
        LI = Ye(),
        eI = ne();

      function AI(II, AI) {
        let XI = new eI(II, AI),
          aI = new LI(XI);
        try {
          aI.parse()
        } catch (KI) {
          throw KI
        }
        return aI.root
      }
      return ue = AI, AI.default = AI, II.registerParse(AI), ue
    }

    function Re() {
      if (He) return Te;
      He = 1;
      let {
        isClean: II,
        my: LI
      } = we(), eI = De(), AI = Ue(), XI = Me(), aI = Ne(), KI = (Ze(), Qe()), SI = re(), fI = Ve();
      const GI = {
          atrule: "AtRule",
          comment: "Comment",
          decl: "Declaration",
          document: "Document",
          root: "Root",
          rule: "Rule"
        },
        uI = {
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
        yI = {
          Once: !0,
          postcssPlugin: !0,
          prepare: !0
        };

      function TI(II) {
        return "object" === typeof II && "function" === typeof II.then
      }

      function HI(II) {
        let LI = !1,
          eI = GI[II.type];
        return "decl" === II.type ? LI = II.prop.toLowerCase() : "atrule" === II.type && (LI = II.name.toLowerCase()), LI && II.append ? [eI, eI + "-" + LI, 0, eI + "Exit", eI + "Exit-" + LI] : LI ? [eI, eI + "-" + LI, eI + "Exit", eI + "Exit-" + LI] : II.append ? [eI, 0, eI + "Exit"] : [eI, eI + "Exit"]
      }

      function vI(II) {
        let LI;
        return LI = "document" === II.type ? ["Document", 0, "DocumentExit"] : "root" === II.type ? ["Root", 0, "RootExit"] : HI(II), {
          eventIndex: 0,
          events: LI,
          iterator: 0,
          node: II,
          visitorIndex: 0,
          visitors: []
        }
      }

      function cI(LI) {
        return LI[II] = !1, LI.nodes && LI.nodes.forEach((II => cI(II))), LI
      }
      let JI = {};
      class BI {
        constructor(II, eI, AI) {
          let aI;
          if (this.stringified = !1, this.processed = !1, "object" !== typeof eI || null === eI || "root" !== eI.type && "document" !== eI.type)
            if (eI instanceof BI || eI instanceof KI) aI = cI(eI.root), eI.map && ("undefined" === typeof AI.map && (AI.map = {}), AI.map.inline || (AI.map.inline = !1), AI.map.prev = eI.map);
            else {
              let II = SI;
              AI.syntax && (II = AI.syntax.parse), AI.parser && (II = AI.parser), II.parse && (II = II.parse);
              try {
                aI = II(eI, AI)
              } catch (fI) {
                this.processed = !0, this.error = fI
              }
              aI && !aI[LI] && XI.rebuild(aI)
            }
          else aI = cI(eI);
          this.result = new KI(II, aI, AI), this.helpers = {
            ...JI,
            postcss: JI,
            result: this.result
          }, this.plugins = this.processor.plugins.map((II => "object" === typeof II && II.prepare ? {
            ...II,
            ...II.prepare(this.result)
          } : II))
        }
        async () {
          return this.error ? Promise.reject(this.error) : this.processed ? Promise.resolve(this.result) : (this.processing || (this.processing = this.runAsync()), this.processing)
        } catch (II) {
          return this.async().catch(II)
        } finally(II) {
          return this.async().then(II, II)
        }
        getAsyncError() {
          throw new Error("Use process(css).then(cb) to work with async plugins")
        }
        handleError(II, LI) {
          let eI = this.result.lastPlugin;
          try {
            LI && LI.addToError(II), this.error = II, "CssSyntaxError" !== II.name || II.plugin ? eI.postcssVersion : (II.plugin = eI.postcssPlugin, II.setMessage())
          } catch (AI) {
            console && console.error && console.error(AI)
          }
          return II
        }
        prepareVisitors() {
          this.listeners = {};
          let II = (II, LI, eI) => {
            this.listeners[LI] || (this.listeners[LI] = []), this.listeners[LI].push([II, eI])
          };
          for (let LI of this.plugins)
            if ("object" === typeof LI)
              for (let eI in LI) {
                if (!uI[eI] && /^[A-Z]/.test(eI)) throw new Error(`Unknown event ${eI} in ${LI.postcssPlugin}. Try to update PostCSS (${this.processor.version} now).`);
                if (!yI[eI])
                  if ("object" === typeof LI[eI])
                    for (let AI in LI[eI]) II(LI, "*" === AI ? eI : eI + "-" + AI.toLowerCase(), LI[eI][AI]);
                  else "function" === typeof LI[eI] && II(LI, eI, LI[eI])
              }
          this.hasListener = Object.keys(this.listeners).length > 0
        }
        async runAsync() {
          this.plugin = 0;
          for (let II = 0; II < this.plugins.length; II++) {
            let eI = this.plugins[II],
              AI = this.runOnRoot(eI);
            if (TI(AI)) try {
              await AI
            } catch (LI) {
              throw this.handleError(LI)
            }
          }
          if (this.prepareVisitors(), this.hasListener) {
            let LI = this.result.root;
            for (; !LI[II];) {
              LI[II] = !0;
              let AI = [vI(LI)];
              for (; AI.length > 0;) {
                let II = this.visitTick(AI);
                if (TI(II)) try {
                  await II
                } catch (eI) {
                  let II = AI[AI.length - 1].node;
                  throw this.handleError(eI, II)
                }
              }
            }
            if (this.listeners.OnceExit)
              for (let [II, AI] of this.listeners.OnceExit) {
                this.result.lastPlugin = II;
                try {
                  if ("document" === LI.type) {
                    let II = LI.nodes.map((II => AI(II, this.helpers)));
                    await Promise.all(II)
                  } else await AI(LI, this.helpers)
                } catch (eI) {
                  throw this.handleError(eI)
                }
              }
          }
          return this.processed = !0, this.stringify()
        }
        runOnRoot(II) {
          this.result.lastPlugin = II;
          try {
            if ("object" === typeof II && II.Once) {
              if ("document" === this.result.root.type) {
                let LI = this.result.root.nodes.map((LI => II.Once(LI, this.helpers)));
                return TI(LI[0]) ? Promise.all(LI) : LI
              }
              return II.Once(this.result.root, this.helpers)
            }
            if ("function" === typeof II) return II(this.result.root, this.result)
          } catch (LI) {
            throw this.handleError(LI)
          }
        }
        stringify() {
          if (this.error) throw this.error;
          if (this.stringified) return this.result;
          this.stringified = !0, this.sync();
          let II = this.result.opts,
            LI = AI;
          II.syntax && (LI = II.syntax.stringify), II.stringifier && (LI = II.stringifier), LI.stringify && (LI = LI.stringify);
          let XI = new eI(LI, this.result.root, this.result.opts).generate();
          return this.result.css = XI[0], this.result.map = XI[1], this.result
        }
        sync() {
          if (this.error) throw this.error;
          if (this.processed) return this.result;
          if (this.processed = !0, this.processing) throw this.getAsyncError();
          for (let II of this.plugins) {
            if (TI(this.runOnRoot(II))) throw this.getAsyncError()
          }
          if (this.prepareVisitors(), this.hasListener) {
            let LI = this.result.root;
            for (; !LI[II];) LI[II] = !0, this.walkSync(LI);
            if (this.listeners.OnceExit)
              if ("document" === LI.type)
                for (let II of LI.nodes) this.visitSync(this.listeners.OnceExit, II);
              else this.visitSync(this.listeners.OnceExit, LI)
          }
          return this.result
        }
        then(II, LI) {
          return this.async().then(II, LI)
        }
        toString() {
          return this.css
        }
        visitSync(II, LI) {
          for (let [AI, XI] of II) {
            let II;
            this.result.lastPlugin = AI;
            try {
              II = XI(LI, this.helpers)
            } catch (eI) {
              throw this.handleError(eI, LI.proxyOf)
            }
            if ("root" !== LI.type && "document" !== LI.type && !LI.parent) return !0;
            if (TI(II)) throw this.getAsyncError()
          }
        }
        visitTick(LI) {
          let eI = LI[LI.length - 1],
            {
              node: AI,
              visitors: XI
            } = eI;
          if ("root" !== AI.type && "document" !== AI.type && !AI.parent) return void LI.pop();
          if (XI.length > 0 && eI.visitorIndex < XI.length) {
            let [II, LI] = XI[eI.visitorIndex];
            eI.visitorIndex += 1, eI.visitorIndex === XI.length && (eI.visitors = [], eI.visitorIndex = 0), this.result.lastPlugin = II;
            try {
              return LI(AI.toProxy(), this.helpers)
            } catch (KI) {
              throw this.handleError(KI, AI)
            }
          }
          if (0 !== eI.iterator) {
            let XI, aI = eI.iterator;
            for (; XI = AI.nodes[AI.indexes[aI]];)
              if (AI.indexes[aI] += 1, !XI[II]) return XI[II] = !0, void LI.push(vI(XI));
            eI.iterator = 0, delete AI.indexes[aI]
          }
          let aI = eI.events;
          for (; eI.eventIndex < aI.length;) {
            let LI = aI[eI.eventIndex];
            if (eI.eventIndex += 1, 0 === LI) return void(AI.nodes && AI.nodes.length && (AI[II] = !0, eI.iterator = AI.getIterator()));
            if (this.listeners[LI]) return void(eI.visitors = this.listeners[LI])
          }
          LI.pop()
        }
        walkSync(LI) {
          LI[II] = !0;
          let eI = HI(LI);
          for (let AI of eI)
            if (0 === AI) LI.nodes && LI.each((LI => {
              LI[II] || this.walkSync(LI)
            }));
            else {
              let II = this.listeners[AI];
              if (II && this.visitSync(II, LI.toProxy())) return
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
      return BI.registerPostcss = II => {
        JI = II
      }, Te = BI, BI.default = BI, fI.registerLazyResult(BI), aI.registerLazyResult(BI), Te
    }

    function qe() {
      if (Be) return Je;
      Be = 1;
      let II = function() {
          if (ce) return ve;
          ce = 1;
          let II = De(),
            LI = Ue(),
            eI = (Ze(), re());
          const AI = Qe();
          class XI {
            constructor(eI, XI, aI) {
              let KI;
              XI = XI.toString(), this.stringified = !1, this._processor = eI, this._css = XI, this._opts = aI, this._map = void 0;
              let SI = LI;
              this.result = new AI(this._processor, KI, this._opts), this.result.css = XI;
              let fI = this;
              Object.defineProperty(this.result, "root", {
                get: () => fI.root
              });
              let GI = new II(SI, KI, this._opts, XI);
              if (GI.isMap()) {
                let [II, LI] = GI.generate();
                II && (this.result.css = II), LI && (this.result.map = LI)
              } else GI.clearAnnotation(), this.result.css = GI.css
            }
            async () {
              return this.error ? Promise.reject(this.error) : Promise.resolve(this.result)
            } catch (II) {
              return this.async().catch(II)
            } finally(II) {
              return this.async().then(II, II)
            }
            sync() {
              if (this.error) throw this.error;
              return this.result
            }
            then(II, LI) {
              return this.async().then(II, LI)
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
              let II, LI = eI;
              try {
                II = LI(this._css, this._opts)
              } catch (AI) {
                this.error = AI
              }
              if (this.error) throw this.error;
              return this._root = II, II
            }
            get[Symbol.toStringTag]() {
              return "NoWorkResult"
            }
          }
          return ve = XI, XI.default = XI, ve
        }(),
        LI = Re(),
        eI = Ne(),
        AI = Ve();
      class XI {
        constructor() {
          let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
          this.version = "8.4.38", this.plugins = this.normalize(II)
        }
        normalize(II) {
          let LI = [];
          for (let eI of II)
            if (!0 === eI.postcss ? eI = eI() : eI.postcss && (eI = eI.postcss), "object" === typeof eI && Array.isArray(eI.plugins)) LI = LI.concat(eI.plugins);
            else if ("object" === typeof eI && eI.postcssPlugin) LI.push(eI);
          else if ("function" === typeof eI) LI.push(eI);
          else {
            if ("object" !== typeof eI || !eI.parse && !eI.stringify) throw new Error(eI + " is not a PostCSS plugin")
          }
          return LI
        }
        process(eI) {
          let AI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          return this.plugins.length || AI.parser || AI.stringifier || AI.syntax ? new LI(this, eI, AI) : new II(this, eI, AI)
        }
        use(II) {
          return this.plugins = this.plugins.concat(this.normalize([II])), this
        }
      }
      return Je = XI, XI.default = XI, AI.registerProcessor(XI), eI.registerProcessor(XI), Je
    }
    const te = TL(function() {
      if (de) return ze;
      de = 1;
      let II = zL(),
        LI = We(),
        eI = Re(),
        AI = Me(),
        XI = qe(),
        aI = Ue(),
        KI = function() {
          if (pe) return he;
          pe = 1;
          let II = We(),
            LI = le(),
            eI = Oe(),
            AI = ie(),
            XI = ne(),
            aI = Ve(),
            KI = xe();

          function SI(fI, GI) {
            if (Array.isArray(fI)) return fI.map((II => SI(II)));
            let {
              inputs: uI,
              ...yI
            } = fI;
            if (uI) {
              GI = [];
              for (let II of uI) {
                let eI = {
                  ...II,
                  __proto__: XI.prototype
                };
                eI.map && (eI.map = {
                  ...eI.map,
                  __proto__: LI.prototype
                }), GI.push(eI)
              }
            }
            if (yI.nodes && (yI.nodes = fI.nodes.map((II => SI(II, GI)))), yI.source) {
              let {
                inputId: II,
                ...LI
              } = yI.source;
              yI.source = LI, null != II && (yI.source.input = GI[II])
            }
            if ("root" === yI.type) return new aI(yI);
            if ("decl" === yI.type) return new II(yI);
            if ("rule" === yI.type) return new KI(yI);
            if ("comment" === yI.type) return new eI(yI);
            if ("atrule" === yI.type) return new AI(yI);
            throw new Error("Unknown node type: " + fI.type)
          }
          return he = SI, SI.default = SI, he
        }(),
        SI = Ne(),
        fI = je(),
        GI = Oe(),
        uI = ie(),
        yI = Qe(),
        TI = ne(),
        HI = re(),
        vI = Ee(),
        cI = xe(),
        JI = Ve(),
        BI = se();

      function hI() {
        for (var II = arguments.length, LI = new Array(II), eI = 0; eI < II; eI++) LI[eI] = arguments[eI];
        return 1 === LI.length && Array.isArray(LI[0]) && (LI = LI[0]), new XI(LI)
      }
      return hI.plugin = function(II, LI) {
        let eI, AI = !1;

        function aI() {
          console && console.warn && !AI && (AI = !0, console.warn(II + ": postcss.plugin was deprecated. Migration guide:\nhttps://evilmartians.com/chronicles/postcss-8-plugin-migration"), {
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
          }.LANG.startsWith("cn") && console.warn(II + ": \u91cc\u9762 postcss.plugin \u88ab\u5f03\u7528. \u8fc1\u79fb\u6307\u5357:\nhttps://www.w3ctech.com/topic/2226"));
          let eI = LI(...arguments);
          return eI.postcssPlugin = II, eI.postcssVersion = (new XI).version, eI
        }
        return Object.defineProperty(aI, "postcss", {
          get: () => (eI || (eI = aI()), eI)
        }), aI.process = function(II, LI, eI) {
          return hI([aI(eI)]).process(II, LI)
        }, aI
      }, hI.stringify = aI, hI.parse = HI, hI.fromJSON = KI, hI.list = vI, hI.comment = II => new GI(II), hI.atRule = II => new uI(II), hI.decl = II => new LI(II), hI.rule = II => new cI(II), hI.root = II => new JI(II), hI.document = II => new SI(II), hI.CssSyntaxError = II, hI.Declaration = LI, hI.CeI = AI, hI.Processor = XI, hI.Document = SI, hI.Comment = GI, hI.Warning = fI, hI.AtRule = uI, hI.Result = yI, hI.Input = TI, hI.Rule = cI, hI.Root = JI, hI.Node = BI, eI.registerPostcss(hI), ze = hI, hI.default = hI, ze
    }());
    te.stringify, te.fromJSON, te.plugin, te.parse, te.list, te.document, te.comment, te.atRule, te.rule, te.decl, te.root, te.CssSyntaxError, te.Declaration, te.CeI, te.Processor, te.Document, te.Comment, te.Warning, te.AtRule, te.Result, te.Input, te.Rule, te.Root, te.Node;
    const ge = {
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

    function Pe(II, LI) {
      const eI = null == LI ? void 0 : LI.stylesWithHoverClass.get(II);
      if (eI) return eI;
      let AI = II;
      try {
        AI = te([uL, yL]).process(II).css
      } catch (XI) {
        console.warn("Failed to adapt css for replay", XI)
      }
      return null == LI || LI.stylesWithHoverClass.set(II, AI), AI
    }

    function be() {
      return {
        stylesWithHoverClass: new Map
      }
    }
    const ke = "rrweb-snapshot.createSandboxedIframe() requires root to be connected to a document before creating a sandboxed iframe.",
      oe = new WeakSet;

    function IA(II) {
      if (II.UNSAFE_allowUnprotectedRebuild) return;
      const LI = II.doc.defaultView;
      if (LI && (!oe.has(II.doc) || ! function(II) {
          if (!II || "IFRAME" !== II.tagName) return !1;
          if (!("sandbox" in II)) return !1;
          const LI = Array.from(II.sandbox);
          return 1 === LI.length && "allow-same-origin" === LI[0]
        }(LI.frameElement))) throw new Error("rrweb-snapshot.rebuild() cannot rebuild into an unprotected browser document. Use rebuildIntoSandboxedIframe() or set UNSAFE_allowUnprotectedRebuild: true only when you accept the script-execution risk.")
    }

    function LA(II, LI, eI, AI) {
      const {
        doc: XI,
        hackCss: aI,
        cache: KI
      } = AI;
      II.childNodes.length ? function(II, LI, eI, AI) {
        const XI = [];
        for (const uI of II.childNodes) uI.type === fI.Text && XI.push(uI);
        const aI = LI.split("/* rr_split */");
        for (; aI.length > 1 && aI.length > XI.length;) aI.splice(-2, 2, aI.slice(-2).join(""));
        let KI = "";
        eI && (KI = Pe(aI.join(""), AI));
        let SI = 0,
          GI = -1;
        for (let fI = 0; fI < XI.length && fI !== aI.length; fI++) {
          const II = XI[fI];
          let LI = aI[fI];
          const AI = fI < aI.length - 1 ? aI[fI + 1] : null;
          if (eI && AI) {
            let II = SI,
              eI = AI.length;
            eI = Math.min(eI, 30);
            let XI = !1;
            for (; eI > 2; eI--) {
              const LI = AI.substring(0, eI),
                aI = KI.substring(SI).indexOf(LI);
              if (XI = -1 !== aI, XI) {
                II += aI;
                break
              }
            }
            XI || (II += LI.length), LI = KI.substring(SI, II), SI = II
          } else eI && (LI = KI.substring(SI)); - 1 !== GI && (LI = LI.substring(GI)), AI && (-1 !== GI || LI.endsWith("0p") && AI.startsWith("x")) && (GI = AI.indexOf("}"), -1 !== GI && (GI += 1, LI += AI.substring(0, GI))), II.textContent = LI
        }
      }(II, eI, aI, KI) : (aI && (eI = Pe(eI, KI)), LI.appendChild(XI.createTextNode(eI)))
    }

    function eA(II, LI) {
      var eI;
      const {
        doc: AI,
        hackCss: XI,
        cache: aI
      } = LI;
      switch (II.type) {
        case fI.Document:
          return AI.implementation.createDocument(null, "", null);
        case fI.DocumentType:
          return AI.implementation.createDocumentType(II.name || "html", II.publicId, II.systemId);
        case fI.Element: {
          const XI = function(II) {
            let LI = ge[II.tagName] ? ge[II.tagName] : II.tagName;
            return "link" === LI && II.attributes._cssText && (LI = "style"), LI
          }(II);
          let aI;
          II.isSVG ? aI = AI.createElementNS("http://www.w3.org/2000/svg", XI) : (II.isCustom && (null == (eI = AI.defaultView) ? void 0 : eI.customElements) && !AI.defaultView.customElements.get(II.tagName) && AI.defaultView.customElements.define(II.tagName, class extends AI.defaultView.HTMLElement {}), aI = AI.createElement(XI));
          const SI = {};
          for (const eI in II.attributes) {
            if (!Object.prototype.hasOwnProperty.call(II.attributes, eI)) continue;
            let fI = II.attributes[eI];
            if (("option" !== XI || "selected" !== eI || !1 !== fI) && null !== fI)
              if (!0 === fI && (fI = ""), eI.startsWith("rr_")) SI[eI] = fI;
              else {
                if ("string" !== typeof fI);
                else {
                  if ("style" === XI && "_cssText" === eI) {
                    LA(II, aI, fI, LI);
                    continue
                  }
                  if ("textarea" === XI && "value" === eI) {
                    aI.appendChild(AI.createTextNode(fI)), II.childNodes = [];
                    continue
                  }
                }
                try {
                  if (II.isSVG && "xlink:href" === eI) aI.setAttributeNS("http://www.w3.org/1999/xlink", eI, fI.toString());
                  else if ("onload" === eI || "onclick" === eI || "onmouse" === eI.substring(0, 7)) aI.setAttribute("_" + eI, fI.toString());
                  else {
                    if ("meta" === XI && "Content-Security-Policy" === II.attributes["http-equiv"] && "content" === eI) {
                      aI.setAttribute("csp-content", fI.toString());
                      continue
                    }
                    "link" === XI && ("preload" === II.attributes.rel && "script" === II.attributes.as || "modulepreload" === II.attributes.rel) || "link" === XI && "prefetch" === II.attributes.rel && "string" === typeof II.attributes.href && "js" === DI(II.attributes.href) || ("img" === XI && II.attributes.srcset && II.attributes.rr_dataURL ? aI.setAttribute("rrweb-original-srcset", II.attributes.srcset) : aI.setAttribute(eI, fI.toString()))
                  }
                } catch (KI) {}
              }
          }
          for (const LI in SI) {
            const eI = SI[LI];
            if ("canvas" === XI && "rr_dataURL" === LI) {
              const II = AI.createElement("img");
              II.onload = () => {
                const LI = aI.getContext("2d");
                LI && LI.drawImage(II, 0, 0, II.width, II.height)
              }, II.src = eI.toString(), aI.RRNodeType && (aI.rr_dataURL = eI.toString())
            } else if ("img" === XI && "rr_dataURL" === LI) {
              const LI = aI;
              LI.currentSrc.startsWith("data:") || (LI.setAttribute("rrweb-original-src", II.attributes.src), LI.src = eI.toString())
            }
            if ("rr_width" === LI) aI.style.setProperty("width", eI.toString());
            else if ("rr_height" === LI) aI.style.setProperty("height", eI.toString());
            else if ("rr_mediaCurrentTime" === LI && "number" === typeof eI) aI.currentTime = eI;
            else if ("rr_mediaState" === LI) switch (eI) {
              case "played":
                aI.play().catch((II => console.warn("media playback error", II)));
                break;
              case "paused":
                aI.pause()
            } else "rr_mediaPlaybackRate" === LI && "number" === typeof eI ? aI.playbackRate = eI : "rr_mediaMuted" === LI && "boolean" === typeof eI ? aI.muted = eI : "rr_mediaLoop" === LI && "boolean" === typeof eI ? aI.loop = eI : "rr_mediaVolume" === LI && "number" === typeof eI ? aI.volume = eI : "rr_open_mode" === LI && aI.setAttribute("rr_open_mode", eI)
          }
          if (II.isShadowHost)
            if (aI.shadowRoot)
              for (; aI.shadowRoot.firstChild;) aI.shadowRoot.removeChild(aI.shadowRoot.firstChild);
            else aI.attachShadow({
              mode: "open"
            });
          return "input" !== XI && "textarea" !== XI || aI.setAttribute("autocomplete", "off"), aI
        }
        case fI.Text:
          return II.isStyle && XI ? AI.createTextNode(Pe(II.textContent, aI)) : AI.createTextNode(II.textContent);
        case fI.CDATA:
          return AI.createCDATASection(II.textContent);
        case fI.Comment:
          return AI.createComment(II.textContent);
        default:
          return null
      }
    }

    function AA(II, LI) {
      const {
        doc: eI,
        mirror: AI,
        skipChild: XI = !1,
        hackCss: aI = !0,
        afterAppend: KI,
        cache: SI
      } = LI;
      if (AI.has(II.id)) {
        const LI = AI.wZ(II.id),
          eI = AI.getMeta(LI);
        if (uI = II, (GI = eI) && uI && GI.type === uI.type && (GI.type === fI.Document ? GI.compatMode === uI.compatMode : GI.type === fI.DocumentType ? GI.name === uI.name && GI.publicId === uI.publicId && GI.systemId === uI.systemId : GI.type === fI.Comment || GI.type === fI.Text || GI.type === fI.CDATA ? GI.textContent === uI.textContent : GI.type === fI.Element && GI.tagName === uI.tagName && JSON.stringify(GI.attributes) === JSON.stringify(uI.attributes) && GI.isSVG === uI.isSVG && GI.needBlock === uI.needBlock)) return AI.wZ(II.id)
      }
      var GI, uI;
      let yI = eA(II, {
        doc: eI,
        hackCss: aI,
        cache: SI
      });
      if (!yI) return null;
      if (II.rootId && AI.wZ(II.rootId) !== eI && AI.replace(II.rootId, eI), II.type === fI.Document && (eI.close(), eI.open(), "BackCompat" === II.compatMode && II.childNodes && II.childNodes[0].type !== fI.DocumentType && (II.childNodes[0].type === fI.Element && "xmlns" in II.childNodes[0].attributes && "http://www.w3.org/1999/xhtml" === II.childNodes[0].attributes.xmlns ? eI.write('<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "">') : eI.write('<!DOCTYPE html PUBLIC "-//W3C//DTD HTML 4.0 Transitional//EN" "">')), yI = eI), AI.add(yI, II), (II.type === fI.Document || II.type === fI.Element) && !XI)
        for (const TI of II.childNodes) {
          const LI = AA(TI, {
            doc: eI,
            mirror: AI,
            skipChild: !1,
            hackCss: aI,
            afterAppend: KI,
            cache: SI
          });
          if (LI) {
            if (TI.isShadow && zI(yI) && yI.shadowRoot) yI.shadowRoot.appendChild(LI);
            else if (II.type === fI.Document && TI.type == fI.Element) {
              const II = LI;
              let eI = null;
              II.childNodes.forEach((II => {
                "BODY" === II.nodeName && (eI = II)
              })), eI ? (II.removeChild(eI), yI.appendChild(LI), II.appendChild(eI)) : yI.appendChild(LI)
            } else yI.appendChild(LI);
            KI && KI(LI, TI.id)
          } else console.warn("Failed to rebuild", TI)
        }
      return yI
    }

    function XA(II, LI) {
      IA(LI);
      const {
        doc: eI,
        onVisit: AI,
        hackCss: XI = !0,
        afterAppend: aI,
        cache: KI,
        mirror: SI = new UI
      } = LI, GI = AA(II, {
        doc: eI,
        mirror: SI,
        skipChild: !1,
        hackCss: XI,
        afterAppend: aI,
        cache: KI
      });
      return function(II, LI) {
        for (const AI of II.getIds()) II.has(AI) && (eI = II.wZ(AI), LI(eI));
        var eI
      }(SI, (II => {
        AI && AI(II),
          function(II, LI) {
            const eI = LI.getMeta(II);
            if ((null == eI ? void 0 : eI.type) !== fI.Element) return;
            const AI = II;
            for (const XI in eI.attributes) {
              if (!Object.prototype.hasOwnProperty.call(eI.attributes, XI) || !XI.startsWith("rr_")) continue;
              const II = eI.attributes[XI];
              "rr_scrollLeft" === XI && (AI.scrollLeft = II), "rr_scrollTop" === XI && (AI.scrollTop = II)
            }
          }(II, SI)
      })), GI
    }
    var aA = Object.defineProperty,
      KA = (II, LI, eI) => ((II, LI, eI) => LI in II ? aA(II, LI, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: eI
      }) : II[LI] = eI)(II, "symbol" !== typeof LI ? LI + "" : LI, eI),
      SA = Object.defineProperty,
      fA = (II, LI, eI) => ((II, LI, eI) => LI in II ? SA(II, LI, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: eI
      }) : II[LI] = eI)(II, "symbol" !== typeof LI ? LI + "" : LI, eI);
    Date.now().toString();
    let GA = class {
      constructor() {
        fA(this, "idNodeMap", new Map), fA(this, "nodeMetaMap", new WeakMap)
      }
      getId(II) {
        var LI;
        if (!II) return -1;
        return (null == (LI = this.getMeta(II)) ? void 0 : LI.id) ?? -1
      }
      wZ(II) {
        return this.idNodeMap.get(II) || null
      }
      getIds() {
        return Array.from(this.idNodeMap.keys())
      }
      getMeta(II) {
        return this.nodeMetaMap.get(II) || null
      }
      removeNodeFromMap(II) {
        const LI = this.getId(II);
        this.idNodeMap.delete(LI), II.childNodes && II.childNodes.forEach((II => this.removeNodeFromMap(II)))
      }
      has(II) {
        return this.idNodeMap.has(II)
      }
      hasNode(II) {
        return this.nodeMetaMap.has(II)
      }
      add(II, LI) {
        const eI = LI.id;
        this.idNodeMap.set(eI, II), this.nodeMetaMap.set(II, LI)
      }
      replace(II, LI) {
        const eI = this.wZ(II);
        if (eI) {
          const II = this.nodeMetaMap.get(eI);
          II && this.nodeMetaMap.set(LI, II)
        }
        this.idNodeMap.set(II, LI)
      }
      reset() {
        this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
      }
    };

    function uA(II) {
      return II && II.__esModule && Object.prototype.hasOwnProperty.call(II, "default") ? II.default : II
    }

    function yA(II) {
      if (II.__esModule) return II;
      var LI = II.default;
      if ("function" == typeof LI) {
        var eI = function II() {
          return this instanceof II ? Reflect.construct(LI, arguments, this.constructor) : LI.apply(this, arguments)
        };
        eI.prototype = LI.prototype
      } else eI = {};
      return Object.defineProperty(eI, "__esModule", {
        value: !0
      }), Object.keys(II).forEach((function(LI) {
        var AI = Object.getOwnPropertyDescriptor(II, LI);
        Object.defineProperty(eI, LI, AI.get ? AI : {
          enumerable: !0,
          get: function() {
            return II[LI]
          }
        })
      })), eI
    }
    var TA, HA = {
      exports: {}
    };

    function vA() {
      if (TA) return HA.exports;
      TA = 1;
      var II = String,
        LI = function() {
          return {
            isColorSupported: !1,
            reset: II,
            bold: II,
            dim: II,
            italic: II,
            underline: II,
            inverse: II,
            hidden: II,
            strikethrough: II,
            black: II,
            red: II,
            green: II,
            yellow: II,
            blue: II,
            magenta: II,
            cyan: II,
            white: II,
            gray: II,
            bgBlack: II,
            bgRed: II,
            bgGreen: II,
            bgYellow: II,
            bgBlue: II,
            bgMagenta: II,
            bgCyan: II,
            bgWhite: II
          }
        };
      return HA.exports = LI(), HA.exports.createColors = LI, HA.exports
    }
    const cA = yA(Object.freeze(Object.defineProperty({
      __proto__: null,
      default: {}
    }, Symbol.toStringTag, {
      value: "Module"
    })));
    var JA, BA;

    function hA() {
      if (BA) return JA;
      BA = 1;
      let II = vA(),
        LI = cA;
      class eI extends Error {
        constructor(II, LI, AI, XI, aI, KI) {
          super(II), this.name = "CssSyntaxError", this.reason = II, aI && (this.file = aI), XI && (this.source = XI), KI && (this.plugin = KI), "undefined" !== typeof LI && "undefined" !== typeof AI && ("number" === typeof LI ? (this.line = LI, this.column = AI) : (this.line = LI.line, this.column = LI.column, this.endLine = AI.line, this.endColumn = AI.column)), this.setMessage(), Error.captureStackTrace && Error.captureStackTrace(this, eI)
        }
        setMessage() {
          this.message = this.plugin ? this.plugin + ": " : "", this.message += this.file ? this.file : "<css input>", "undefined" !== typeof this.line && (this.message += ":" + this.line + ":" + this.column), this.message += ": " + this.reason
        }
        showSourceCode(eI) {
          if (!this.source) return "";
          let AI = this.source;
          null == eI && (eI = II.isColorSupported), LI && eI && (AI = LI(AI));
          let XI, aI, KI = AI.split(/\r?\n/),
            SI = Math.max(this.line - 3, 0),
            fI = Math.min(this.line + 2, KI.length),
            GI = String(fI).length;
          if (eI) {
            let {
              bold: LI,
              gray: eI,
              red: AI
            } = II.createColors(!0);
            XI = II => LI(AI(II)), aI = II => eI(II)
          } else XI = aI = II => II;
          return KI.slice(SI, fI).map(((II, LI) => {
            let eI = SI + 1 + LI,
              AI = " " + (" " + eI).slice(-GI) + " | ";
            if (eI === this.line) {
              let LI = aI(AI.replace(/\d/g, " ")) + II.slice(0, this.column - 1).replace(/[^\t]/g, " ");
              return XI(">") + aI(AI) + II + "\n " + LI + XI("^")
            }
            return " " + aI(AI) + II
          })).join("\n")
        }
        toString() {
          let II = this.showSourceCode();
          return II && (II = "\n\n" + II + "\n"), this.name + ": " + this.message + II
        }
      }
      return JA = eI, eI.default = eI, JA
    }
    var pA, zA, dA, CA, wA, mA, UA, sA, WA, FA, lA, nA, DA, OA, MA, NA, ZA, jA, QA, iA, VA, EA, xA, YA, rA, RA, qA, tA, gA, PA, bA, kA, oA, IX, LX, eX, AX, XX, aX, KX, SX, fX, GX, uX, yX, TX, HX, vX, cX, JX, BX, hX, pX, zX = {};

    function dX() {
      return pA || (pA = 1, zX.isClean = Symbol("isClean"), zX.my = Symbol("my")), zX
    }

    function CX() {
      if (dA) return zA;
      dA = 1;
      const II = {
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
      class LI {
        constructor(II) {
          this.builder = II
        }
        atrule(II, LI) {
          let eI = "@" + II.name,
            AI = II.params ? this.rawValue(II, "params") : "";
          if ("undefined" !== typeof II.raws.afterName ? eI += II.raws.afterName : AI && (eI += " "), II.nodes) this.block(II, eI + AI);
          else {
            let XI = (II.raws.between || "") + (LI ? ";" : "");
            this.builder(eI + AI + XI, II)
          }
        }
        beforeAfter(II, LI) {
          let eI;
          eI = "decl" === II.type ? this.raw(II, null, "beforeDecl") : "comment" === II.type ? this.raw(II, null, "beforeComment") : "before" === LI ? this.raw(II, null, "beforeRule") : this.raw(II, null, "beforeClose");
          let AI = II.parent,
            XI = 0;
          for (; AI && "root" !== AI.type;) XI += 1, AI = AI.parent;
          if (eI.includes("\n")) {
            let LI = this.raw(II, null, "indent");
            if (LI.length)
              for (let II = 0; II < XI; II++) eI += LI
          }
          return eI
        }
        block(II, LI) {
          let eI, AI = this.raw(II, "between", "beforeOpen");
          this.builder(LI + AI + "{", II, "start"), II.nodes && II.nodes.length ? (this.body(II), eI = this.raw(II, "after")) : eI = this.raw(II, "after", "emptyBody"), eI && this.builder(eI), this.builder("}", II, "end")
        }
        body(II) {
          let LI = II.nodes.length - 1;
          for (; LI > 0 && "comment" === II.nodes[LI].type;) LI -= 1;
          let eI = this.raw(II, "semicolon");
          for (let AI = 0; AI < II.nodes.length; AI++) {
            let XI = II.nodes[AI],
              aI = this.raw(XI, "before");
            aI && this.builder(aI), this.stringify(XI, LI !== AI || eI)
          }
        }
        comment(II) {
          let LI = this.raw(II, "left", "commentLeft"),
            eI = this.raw(II, "right", "commentRight");
          this.builder("/*" + LI + II.text + eI + "*/", II)
        }
        decl(II, LI) {
          let eI = this.raw(II, "between", "colon"),
            AI = II.prop + eI + this.rawValue(II, "value");
          II.important && (AI += II.raws.important || " !important"), LI && (AI += ";"), this.builder(AI, II)
        }
        document(II) {
          this.body(II)
        }
        raw(LI, eI, AI) {
          let XI;
          if (AI || (AI = eI), eI && (XI = LI.raws[eI], "undefined" !== typeof XI)) return XI;
          let aI = LI.parent;
          if ("before" === AI) {
            if (!aI || "root" === aI.type && aI.first === LI) return "";
            if (aI && "document" === aI.type) return ""
          }
          if (!aI) return II[AI];
          let KI = LI.root();
          if (KI.rawCache || (KI.rawCache = {}), "undefined" !== typeof KI.rawCache[AI]) return KI.rawCache[AI];
          if ("before" === AI || "after" === AI) return this.beforeAfter(LI, AI);
          {
            let II = "raw" + ((SI = AI)[0].toUpperCase() + SI.slice(1));
            this[II] ? XI = this[II](KI, LI) : KI.walk((II => {
              if (XI = II.raws[eI], "undefined" !== typeof XI) return !1
            }))
          }
          var SI;
          return "undefined" === typeof XI && (XI = II[AI]), KI.rawCache[AI] = XI, XI
        }
        rawBeforeClose(II) {
          let LI;
          return II.walk((II => {
            if (II.nodes && II.nodes.length > 0 && "undefined" !== typeof II.raws.after) return LI = II.raws.after, LI.includes("\n") && (LI = LI.replace(/[^\n]+$/, "")), !1
          })), LI && (LI = LI.replace(/\S/g, "")), LI
        }
        rawBeforeComment(II, LI) {
          let eI;
          return II.walkComments((II => {
            if ("undefined" !== typeof II.raws.before) return eI = II.raws.before, eI.includes("\n") && (eI = eI.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof eI ? eI = this.raw(LI, null, "beforeDecl") : eI && (eI = eI.replace(/\S/g, "")), eI
        }
        rawBeforeDecl(II, LI) {
          let eI;
          return II.walkDecls((II => {
            if ("undefined" !== typeof II.raws.before) return eI = II.raws.before, eI.includes("\n") && (eI = eI.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof eI ? eI = this.raw(LI, null, "beforeRule") : eI && (eI = eI.replace(/\S/g, "")), eI
        }
        rawBeforeOpen(II) {
          let LI;
          return II.walk((II => {
            if ("decl" !== II.type && (LI = II.raws.between, "undefined" !== typeof LI)) return !1
          })), LI
        }
        rawBeforeRule(II) {
          let LI;
          return II.walk((eI => {
            if (eI.nodes && (eI.parent !== II || II.first !== eI) && "undefined" !== typeof eI.raws.before) return LI = eI.raws.before, LI.includes("\n") && (LI = LI.replace(/[^\n]+$/, "")), !1
          })), LI && (LI = LI.replace(/\S/g, "")), LI
        }
        rawColon(II) {
          let LI;
          return II.walkDecls((II => {
            if ("undefined" !== typeof II.raws.between) return LI = II.raws.between.replace(/[^\s:]/g, ""), !1
          })), LI
        }
        rawEmptyBody(II) {
          let LI;
          return II.walk((II => {
            if (II.nodes && 0 === II.nodes.length && (LI = II.raws.after, "undefined" !== typeof LI)) return !1
          })), LI
        }
        rawIndent(II) {
          if (II.raws.indent) return II.raws.indent;
          let LI;
          return II.walk((eI => {
            let AI = eI.parent;
            if (AI && AI !== II && AI.parent && AI.parent === II && "undefined" !== typeof eI.raws.before) {
              let II = eI.raws.before.split("\n");
              return LI = II[II.length - 1], LI = LI.replace(/\S/g, ""), !1
            }
          })), LI
        }
        rawSemicolon(II) {
          let LI;
          return II.walk((II => {
            if (II.nodes && II.nodes.length && "decl" === II.last.type && (LI = II.raws.semicolon, "undefined" !== typeof LI)) return !1
          })), LI
        }
        rawValue(II, LI) {
          let eI = II[LI],
            AI = II.raws[LI];
          return AI && AI.value === eI ? AI.raw : eI
        }
        root(II) {
          this.body(II), II.raws.after && this.builder(II.raws.after)
        }
        rule(II) {
          this.block(II, this.rawValue(II, "selector")), II.raws.ownSemicolon && this.builder(II.raws.ownSemicolon, II, "end")
        }
        stringify(II, LI) {
          if (!this[II.type]) throw new Error("Unknown AST node type " + II.type + ". Maybe you need to change PostCSS stringifier.");
          this[II.type](II, LI)
        }
      }
      return zA = LI, LI.default = LI, zA
    }

    function wX() {
      if (wA) return CA;
      wA = 1;
      let II = CX();

      function LI(LI, eI) {
        new II(eI).stringify(LI)
      }
      return CA = LI, LI.default = LI, CA
    }

    function mX() {
      if (UA) return mA;
      UA = 1;
      let {
        isClean: II,
        my: LI
      } = dX(), eI = hA(), AI = CX(), XI = wX();

      function aI(II, LI) {
        let eI = new II.constructor;
        for (let AI in II) {
          if (!Object.prototype.hasOwnProperty.call(II, AI)) continue;
          if ("proxyCache" === AI) continue;
          let XI = II[AI],
            KI = typeof XI;
          "parent" === AI && "object" === KI ? LI && (eI[AI] = LI) : "source" === AI ? eI[AI] = XI : Array.isArray(XI) ? eI[AI] = XI.map((II => aI(II, eI))) : ("object" === KI && null !== XI && (XI = aI(XI)), eI[AI] = XI)
        }
        return eI
      }
      class KI {
        constructor() {
          let eI = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          this.raws = {}, this[II] = !1, this[LI] = !0;
          for (let II in eI)
            if ("nodes" === II) {
              this.nodes = [];
              for (let LI of eI[II]) "function" === typeof LI.clone ? this.append(LI.clone()) : this.append(LI)
            } else this[II] = eI[II]
        }
        addToError(II) {
          if (II.postcssNode = this, II.stack && this.source && /\n\s{4}at /.test(II.stack)) {
            let LI = this.source;
            II.stack = II.stack.replace(/\n\s{4}at /, `$&${LI.input.from}:${LI.start.line}:${LI.start.column}$&`)
          }
          return II
        }
        after(II) {
          return this.parent.insertAfter(this, II), this
        }
        assign() {
          let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          for (let LI in II) this[LI] = II[LI];
          return this
        }
        before(II) {
          return this.parent.insertBefore(this, II), this
        }
        cleanRaws(II) {
          delete this.raws.before, delete this.raws.after, II || delete this.raws.between
        }
        clone() {
          let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            LI = aI(this);
          for (let eI in II) LI[eI] = II[eI];
          return LI
        }
        cloneAfter() {
          let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            LI = this.clone(II);
          return this.parent.insertAfter(this, LI), LI
        }
        cloneBefore() {
          let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            LI = this.clone(II);
          return this.parent.insertBefore(this, LI), LI
        }
        error(II) {
          let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.source) {
            let {
              end: eI,
              start: AI
            } = this.rangeBy(LI);
            return this.source.input.error(II, {
              column: AI.column,
              line: AI.line
            }, {
              column: eI.column,
              line: eI.line
            }, LI)
          }
          return new eI(II)
        }
        getProxyProcessor() {
          return {
            get: (II, LI) => "proxyOf" === LI ? II : "root" === LI ? () => II.root().toProxy() : II[LI],
            set: (II, LI, eI) => (II[LI] === eI || (II[LI] = eI, "prop" !== LI && "value" !== LI && "name" !== LI && "params" !== LI && "important" !== LI && "text" !== LI || II.markDirty()), !0)
          }
        }
        markDirty() {
          if (this[II]) {
            this[II] = !1;
            let LI = this;
            for (; LI = LI.parent;) LI[II] = !1
          }
        }
        next() {
          if (!this.parent) return;
          let II = this.parent.index(this);
          return this.parent.nodes[II + 1]
        }
        positionBy(II, LI) {
          let eI = this.source.start;
          if (II.index) eI = this.positionInside(II.index, LI);
          else if (II.word) {
            let AI = (LI = this.toString()).indexOf(II.word); - 1 !== AI && (eI = this.positionInside(AI, LI))
          }
          return eI
        }
        positionInside(II, LI) {
          let eI = LI || this.toString(),
            AI = this.source.start.column,
            XI = this.source.start.line;
          for (let aI = 0; aI < II; aI++) "\n" === eI[aI] ? (AI = 1, XI += 1) : AI += 1;
          return {
            column: AI,
            line: XI
          }
        }
        prev() {
          if (!this.parent) return;
          let II = this.parent.index(this);
          return this.parent.nodes[II - 1]
        }
        rangeBy(II) {
          let LI = {
              column: this.source.start.column,
              line: this.source.start.line
            },
            eI = this.source.end ? {
              column: this.source.end.column + 1,
              line: this.source.end.line
            } : {
              column: LI.column + 1,
              line: LI.line
            };
          if (II.word) {
            let AI = this.toString(),
              XI = AI.indexOf(II.word); - 1 !== XI && (LI = this.positionInside(XI, AI), eI = this.positionInside(XI + II.word.length, AI))
          } else II.start ? LI = {
            column: II.start.column,
            line: II.start.line
          } : II.index && (LI = this.positionInside(II.index)), II.end ? eI = {
            column: II.end.column,
            line: II.end.line
          } : "number" === typeof II.endIndex ? eI = this.positionInside(II.endIndex) : II.index && (eI = this.positionInside(II.index + 1));
          return (eI.line < LI.line || eI.line === LI.line && eI.column <= LI.column) && (eI = {
            column: LI.column + 1,
            line: LI.line
          }), {
            end: eI,
            start: LI
          }
        }
        raw(II, LI) {
          return (new AI).raw(this, II, LI)
        }
        remove() {
          return this.parent && this.parent.removeChild(this), this.parent = void 0, this
        }
        replaceWith() {
          if (this.parent) {
            let AI = this,
              XI = !1;
            for (var II = arguments.length, LI = new Array(II), eI = 0; eI < II; eI++) LI[eI] = arguments[eI];
            for (let II of LI) II === this ? XI = !0 : XI ? (this.parent.insertAfter(AI, II), AI = II) : this.parent.insertBefore(AI, II);
            XI || this.remove()
          }
          return this
        }
        root() {
          let II = this;
          for (; II.parent && "document" !== II.parent.type;) II = II.parent;
          return II
        }
        toJSON(II, LI) {
          let eI = {},
            AI = null == LI;
          LI = LI || new Map;
          let XI = 0;
          for (let aI in this) {
            if (!Object.prototype.hasOwnProperty.call(this, aI)) continue;
            if ("parent" === aI || "proxyCache" === aI) continue;
            let II = this[aI];
            if (Array.isArray(II)) eI[aI] = II.map((II => "object" === typeof II && II.toJSON ? II.toJSON(null, LI) : II));
            else if ("object" === typeof II && II.toJSON) eI[aI] = II.toJSON(null, LI);
            else if ("source" === aI) {
              let AI = LI.get(II.input);
              null == AI && (AI = XI, LI.set(II.input, XI), XI++), eI[aI] = {
                end: II.end,
                inputId: AI,
                start: II.start
              }
            } else eI[aI] = II
          }
          return AI && (eI.inputs = [...LI.keys()].map((II => II.toJSON()))), eI
        }
        toProxy() {
          return this.proxyCache || (this.proxyCache = new Proxy(this, this.getProxyProcessor())), this.proxyCache
        }
        toString() {
          let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : XI;
          II.stringify && (II = II.stringify);
          let LI = "";
          return II(this, (II => {
            LI += II
          })), LI
        }
        warn(II, LI, eI) {
          let AI = {
            node: this
          };
          for (let XI in eI) AI[XI] = eI[XI];
          return II.warn(LI, AI)
        }
        get proxyOf() {
          return this
        }
      }
      return mA = KI, KI.default = KI, mA
    }

    function UX() {
      if (WA) return sA;
      WA = 1;
      let II = mX();
      class LI extends II {
        constructor(II) {
          II && "undefined" !== typeof II.value && "string" !== typeof II.value && (II = {
            ...II,
            value: String(II.value)
          }), super(II), this.type = "decl"
        }
        get variable() {
          return this.prop.startsWith("--") || "$" === this.prop[0]
        }
      }
      return sA = LI, LI.default = LI, sA
    }

    function sX() {
      if (lA) return FA;
      lA = 1;
      return FA = {
        nanoid: function() {
          let II = "",
            LI = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 21;
          for (; LI--;) II += "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict" [64 * Math.random() | 0];
          return II
        },
        customAlphabet: function(II) {
          let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 21;
          return function() {
            let eI = "",
              AI = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : LI;
            for (; AI--;) eI += II[Math.random() * II.length | 0];
            return eI
          }
        }
      }, FA
    }

    function WX() {
      if (DA) return nA;
      DA = 1;
      let {
        SourceMapConsumer: II,
        SourceMapGenerator: LI
      } = cA, {
        existsSync: eI,
        readFileSync: AI
      } = cA, {
        dirname: XI,
        join: aI
      } = cA;
      class KI {
        constructor(II, LI) {
          if (!1 === LI.map) return;
          this.loadAnnotation(II), this.inline = this.startWith(this.annotation, "data:");
          let eI = LI.map ? LI.map.prev : void 0,
            AI = this.loadMap(LI.from, eI);
          !this.mapFile && LI.from && (this.mapFile = LI.from), this.mapFile && (this.root = XI(this.mapFile)), AI && (this.text = AI)
        }
        consumer() {
          return this.consumerCache || (this.consumerCache = new II(this.text)), this.consumerCache
        }
        decodeInline(II) {
          if (/^data:application\/json;charset=utf-?8,/.test(II) || /^data:application\/json,/.test(II)) return decodeURIComponent(II.substr(RegExp.lastMatch.length));
          if (/^data:application\/json;charset=utf-?8;base64,/.test(II) || /^data:application\/json;base64,/.test(II)) return LI = II.substr(RegExp.lastMatch.length), Buffer ? Buffer.from(LI, "base64").toString() : window.atob(LI);
          var LI;
          let eI = II.match(/data:application\/json;([^,]+),/)[1];
          throw new Error("Unsupported source map encoding " + eI)
        }
        getAnnotationURL(II) {
          return II.replace(/^\/\*\s*# sourceMappingURL=/, "").trim()
        }
        isMap(II) {
          return "object" === typeof II && ("string" === typeof II.mappings || "string" === typeof II._mappings || Array.isArray(II.sections))
        }
        loadAnnotation(II) {
          let LI = II.match(/\/\*\s*# sourceMappingURL=/gm);
          if (!LI) return;
          let eI = II.lastIndexOf(LI.pop()),
            AI = II.indexOf("*/", eI);
          eI > -1 && AI > -1 && (this.annotation = this.getAnnotationURL(II.substring(eI, AI)))
        }
        loadFile(II) {
          if (this.root = XI(II), eI(II)) return this.mapFile = II, AI(II, "utf-8").toString().trim()
        }
        loadMap(eI, AI) {
          if (!1 === AI) return !1;
          if (AI) {
            if ("string" === typeof AI) return AI;
            if ("function" !== typeof AI) {
              if (AI instanceof II) return LI.fromSourceMap(AI).toString();
              if (AI instanceof LI) return AI.toString();
              if (this.isMap(AI)) return JSON.stringify(AI);
              throw new Error("Unsupported previous source map format: " + AI.toString())
            } {
              let II = AI(eI);
              if (II) {
                let LI = this.loadFile(II);
                if (!LI) throw new Error("Unable to load previous source map: " + II.toString());
                return LI
              }
            }
          } else {
            if (this.inline) return this.decodeInline(this.annotation);
            if (this.annotation) {
              let II = this.annotation;
              return eI && (II = aI(XI(eI), II)), this.loadFile(II)
            }
          }
        }
        startWith(II, LI) {
          return !!II && II.substr(0, LI.length) === LI
        }
        withContent() {
          return !!(this.consumer().sourcesContent && this.consumer().sourcesContent.length > 0)
        }
      }
      return nA = KI, KI.default = KI, nA
    }

    function FX() {
      if (MA) return OA;
      MA = 1;
      let {
        SourceMapConsumer: II,
        SourceMapGenerator: LI
      } = cA, {
        fileURLToPath: eI,
        pathToFileURL: AI
      } = cA, {
        isAbsolute: XI,
        resolve: aI
      } = cA, {
        nanoid: KI
      } = sX(), SI = cA, fI = hA(), GI = WX(), uI = Symbol("fromOffsetCache"), yI = Boolean(II && LI), TI = Boolean(aI && XI);
      class HI {
        constructor(II) {
          let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (null === II || "undefined" === typeof II || "object" === typeof II && !II.toString) throw new Error(`PostCSS received ${II} instead of CSS string`);
          if (this.css = II.toString(), "\ufeff" === this.css[0] || "\ufffe" === this.css[0] ? (this.hasBOM = !0, this.css = this.css.slice(1)) : this.hasBOM = !1, LI.from && (!TI || /^\w+:\/\//.test(LI.from) || XI(LI.from) ? this.file = LI.from : this.file = aI(LI.from)), TI && yI) {
            let II = new GI(this.css, LI);
            if (II.text) {
              this.map = II;
              let LI = II.consumer().file;
              !this.file && LI && (this.file = this.mapResolve(LI))
            }
          }
          this.file || (this.id = "<input css " + KI(6) + ">"), this.map && (this.map.file = this.from)
        }
        error(II, LI, eI) {
          let XI, aI, KI, SI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
          if (LI && "object" === typeof LI) {
            let II = LI,
              AI = eI;
            if ("number" === typeof II.offset) {
              let AI = this.fromOffset(II.offset);
              LI = AI.line, eI = AI.col
            } else LI = II.line, eI = II.column;
            if ("number" === typeof AI.offset) {
              let II = this.fromOffset(AI.offset);
              aI = II.line, KI = II.col
            } else aI = AI.line, KI = AI.column
          } else if (!eI) {
            let II = this.fromOffset(LI);
            LI = II.line, eI = II.col
          }
          let GI = this.origin(LI, eI, aI, KI);
          return XI = GI ? new fI(II, void 0 === GI.endLine ? GI.line : {
            column: GI.column,
            line: GI.line
          }, void 0 === GI.endLine ? GI.column : {
            column: GI.endColumn,
            line: GI.endLine
          }, GI.source, GI.file, SI.plugin) : new fI(II, void 0 === aI ? LI : {
            column: eI,
            line: LI
          }, void 0 === aI ? eI : {
            column: KI,
            line: aI
          }, this.css, this.file, SI.plugin), XI.input = {
            column: eI,
            endColumn: KI,
            endLine: aI,
            line: LI,
            source: this.css
          }, this.file && (AI && (XI.input.url = AI(this.file).toString()), XI.input.file = this.file), XI
        }
        fromOffset(II) {
          let LI, eI;
          if (this[uI]) eI = this[uI];
          else {
            let II = this.css.split("\n");
            eI = new Array(II.length);
            let LI = 0;
            for (let AI = 0, XI = II.length; AI < XI; AI++) eI[AI] = LI, LI += II[AI].length + 1;
            this[uI] = eI
          }
          LI = eI[eI.length - 1];
          let AI = 0;
          if (II >= LI) AI = eI.length - 1;
          else {
            let LI, XI = eI.length - 2;
            for (; AI < XI;)
              if (LI = AI + (XI - AI >> 1), II < eI[LI]) XI = LI - 1;
              else {
                if (!(II >= eI[LI + 1])) {
                  AI = LI;
                  break
                }
                AI = LI + 1
              }
          }
          return {
            col: II - eI[AI] + 1,
            line: AI + 1
          }
        }
        mapResolve(II) {
          return /^\w+:\/\//.test(II) ? II : aI(this.map.consumer().sourceRoot || this.map.root || ".", II)
        }
        origin(II, LI, aI, KI) {
          if (!this.map) return !1;
          let SI, fI, GI = this.map.consumer(),
            uI = GI.originalPositionFor({
              column: LI,
              line: II
            });
          if (!uI.source) return !1;
          "number" === typeof aI && (SI = GI.originalPositionFor({
            column: KI,
            line: aI
          })), fI = XI(uI.source) ? AI(uI.source) : new URL(uI.source, this.map.consumer().sourceRoot || AI(this.map.mapFile));
          let yI = {
            column: uI.column,
            endColumn: SI && SI.column,
            endLine: SI && SI.line,
            line: uI.line,
            url: fI.toString()
          };
          if ("file:" === fI.protocol) {
            if (!eI) throw new Error("file: protocol is not available in this PostCSS build");
            yI.file = eI(fI)
          }
          let TI = GI.sourceContentFor(uI.source);
          return TI && (yI.source = TI), yI
        }
        toJSON() {
          let II = {};
          for (let LI of ["hasBOM", "css", "file", "id"]) null != this[LI] && (II[LI] = this[LI]);
          return this.map && (II.map = {
            ...this.map
          }, II.map.consumerCache && (II.map.consumerCache = void 0)), II
        }
        get from() {
          return this.file || this.id
        }
      }
      return OA = HI, HI.default = HI, SI && SI.registerInput && SI.registerInput(HI), OA
    }

    function lX() {
      if (ZA) return NA;
      ZA = 1;
      let {
        SourceMapConsumer: II,
        SourceMapGenerator: LI
      } = cA, {
        dirname: eI,
        relative: AI,
        resolve: XI,
        sep: aI
      } = cA, {
        pathToFileURL: KI
      } = cA, SI = FX(), fI = Boolean(II && LI), GI = Boolean(eI && XI && AI && aI);
      return NA = class {
        constructor(II, LI, eI, AI) {
          this.stringify = II, this.mapOpts = eI.map || {}, this.root = LI, this.opts = eI, this.css = AI, this.originalCSS = AI, this.usesFileUrls = !this.mapOpts.from && this.mapOpts.absolute, this.memoizedFileURLs = new Map, this.memoizedPaths = new Map, this.memoizedURLs = new Map
        }
        addAnnotation() {
          let II;
          II = this.isInline() ? "data:application/json;base64," + this.toBase64(this.map.toString()) : "string" === typeof this.mapOpts.annotation ? this.mapOpts.annotation : "function" === typeof this.mapOpts.annotation ? this.mapOpts.annotation(this.opts.to, this.root) : this.outputFile() + ".map";
          let LI = "\n";
          this.css.includes("\r\n") && (LI = "\r\n"), this.css += LI + "/*# sourceMappingURL=" + II + " */"
        }
        applyPrevMaps() {
          for (let LI of this.previous()) {
            let AI, XI = this.toUrl(this.path(LI.file)),
              aI = LI.root || eI(LI.file);
            !1 === this.mapOpts.sourcesContent ? (AI = new II(LI.text), AI.sourcesContent && (AI.sourcesContent = null)) : AI = LI.consumer(), this.map.applySourceMap(AI, XI, this.toUrl(this.path(aI)))
          }
        }
        clearAnnotation() {
          if (!1 !== this.mapOpts.annotation)
            if (this.root) {
              let II;
              for (let LI = this.root.nodes.length - 1; LI >= 0; LI--) II = this.root.nodes[LI], "comment" === II.type && 0 === II.text.indexOf("# sourceMappingURL=") && this.root.removeChild(LI)
            } else this.css && (this.css = this.css.replace(/\n*?\/\*#[\S\s]*?\*\/$/gm, ""))
        }
        generate() {
          if (this.clearAnnotation(), GI && fI && this.isMap()) return this.generateMap();
          {
            let II = "";
            return this.stringify(this.root, (LI => {
              II += LI
            })), [II]
          }
        }
        generateMap() {
          if (this.root) this.generateString();
          else if (1 === this.previous().length) {
            let II = this.previous()[0].consumer();
            II.file = this.outputFile(), this.map = LI.fromSourceMap(II, {
              ignoreInvalidMapping: !0
            })
          } else this.map = new LI({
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
          this.css = "", this.map = new LI({
            file: this.outputFile(),
            ignoreInvalidMapping: !0
          });
          let II, eI, AI = 1,
            XI = 1,
            aI = "<no source>",
            KI = {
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
          this.stringify(this.root, ((LI, SI, fI) => {
            if (this.css += LI, SI && "end" !== fI && (KI.generated.line = AI, KI.generated.column = XI - 1, SI.source && SI.source.start ? (KI.source = this.sourcePath(SI), KI.original.line = SI.source.start.line, KI.original.column = SI.source.start.column - 1, this.map.addMapping(KI)) : (KI.source = aI, KI.original.line = 1, KI.original.column = 0, this.map.addMapping(KI))), II = LI.match(/\n/g), II ? (AI += II.length, eI = LI.lastIndexOf("\n"), XI = LI.length - eI) : XI += LI.length, SI && "start" !== fI) {
              let II = SI.parent || {
                raws: {}
              };
              ("decl" === SI.type || "atrule" === SI.type && !SI.nodes) && SI === II.last && !II.raws.semicolon || (SI.source && SI.source.end ? (KI.source = this.sourcePath(SI), KI.original.line = SI.source.end.line, KI.original.column = SI.source.end.column - 1, KI.generated.line = AI, KI.generated.column = XI - 2, this.map.addMapping(KI)) : (KI.source = aI, KI.original.line = 1, KI.original.column = 0, KI.generated.line = AI, KI.generated.column = XI - 1, this.map.addMapping(KI)))
            }
          }))
        }
        isAnnotation() {
          return !!this.isInline() || ("undefined" !== typeof this.mapOpts.annotation ? this.mapOpts.annotation : !this.previous().length || this.previous().some((II => II.annotation)))
        }
        isInline() {
          if ("undefined" !== typeof this.mapOpts.inline) return this.mapOpts.inline;
          let II = this.mapOpts.annotation;
          return ("undefined" === typeof II || !0 === II) && (!this.previous().length || this.previous().some((II => II.inline)))
        }
        isMap() {
          return "undefined" !== typeof this.opts.map ? !!this.opts.map : this.previous().length > 0
        }
        isSourcesContent() {
          return "undefined" !== typeof this.mapOpts.sourcesContent ? this.mapOpts.sourcesContent : !this.previous().length || this.previous().some((II => II.withContent()))
        }
        outputFile() {
          return this.opts.to ? this.path(this.opts.to) : this.opts.from ? this.path(this.opts.from) : "to.css"
        }
        path(II) {
          if (this.mapOpts.absolute) return II;
          if (60 === II.charCodeAt(0)) return II;
          if (/^\w+:\/\//.test(II)) return II;
          let LI = this.memoizedPaths.get(II);
          if (LI) return LI;
          let aI = this.opts.to ? eI(this.opts.to) : ".";
          "string" === typeof this.mapOpts.annotation && (aI = eI(XI(aI, this.mapOpts.annotation)));
          let KI = AI(aI, II);
          return this.memoizedPaths.set(II, KI), KI
        }
        previous() {
          if (!this.previousMaps)
            if (this.previousMaps = [], this.root) this.root.walk((II => {
              if (II.source && II.source.input.map) {
                let LI = II.source.input.map;
                this.previousMaps.includes(LI) || this.previousMaps.push(LI)
              }
            }));
            else {
              let II = new SI(this.originalCSS, this.opts);
              II.map && this.previousMaps.push(II.map)
            } return this.previousMaps
        }
        setSourcesContent() {
          let II = {};
          if (this.root) this.root.walk((LI => {
            if (LI.source) {
              let eI = LI.source.input.from;
              if (eI && !II[eI]) {
                II[eI] = !0;
                let AI = this.usesFileUrls ? this.toFileUrl(eI) : this.toUrl(this.path(eI));
                this.map.setSourceContent(AI, LI.source.input.css)
              }
            }
          }));
          else if (this.css) {
            let II = this.opts.from ? this.toUrl(this.path(this.opts.from)) : "<no source>";
            this.map.setSourceContent(II, this.css)
          }
        }
        sourcePath(II) {
          return this.mapOpts.from ? this.toUrl(this.mapOpts.from) : this.usesFileUrls ? this.toFileUrl(II.source.input.from) : this.toUrl(this.path(II.source.input.from))
        }
        toBase64(II) {
          return Buffer ? Buffer.from(II).toString("base64") : window.btoa(unescape(encodeURIComponent(II)))
        }
        toFileUrl(II) {
          let LI = this.memoizedFileURLs.get(II);
          if (LI) return LI;
          if (KI) {
            let LI = KI(II).toString();
            return this.memoizedFileURLs.set(II, LI), LI
          }
          throw new Error("`map.absolute` option is not available in this PostCSS build")
        }
        toUrl(II) {
          let LI = this.memoizedURLs.get(II);
          if (LI) return LI;
          "\\" === aI && (II = II.replace(/\\/g, "/"));
          let eI = encodeURI(II).replace(/[#?]/g, encodeURIComponent);
          return this.memoizedURLs.set(II, eI), eI
        }
      }
    }

    function nX() {
      if (QA) return jA;
      QA = 1;
      let II = mX();
      class LI extends II {
        constructor(II) {
          super(II), this.type = "comment"
        }
      }
      return jA = LI, LI.default = LI, jA
    }

    function DX() {
      if (VA) return iA;
      VA = 1;
      let II, LI, eI, AI, {
          isClean: XI,
          my: aI
        } = dX(),
        KI = UX(),
        SI = nX(),
        fI = mX();

      function GI(II) {
        return II.map((II => (II.nodes && (II.nodes = GI(II.nodes)), delete II.source, II)))
      }

      function uI(II) {
        if (II[XI] = !1, II.proxyOf.nodes)
          for (let LI of II.proxyOf.nodes) uI(LI)
      }
      class yI extends fI {
        append() {
          for (var II = arguments.length, LI = new Array(II), eI = 0; eI < II; eI++) LI[eI] = arguments[eI];
          for (let AI of LI) {
            let II = this.normalize(AI, this.last);
            for (let LI of II) this.proxyOf.nodes.push(LI)
          }
          return this.markDirty(), this
        }
        cleanRaws(II) {
          if (super.cleanRaws(II), this.nodes)
            for (let LI of this.nodes) LI.cleanRaws(II)
        }
        each(II) {
          if (!this.proxyOf.nodes) return;
          let LI, eI, AI = this.getIterator();
          for (; this.indexes[AI] < this.proxyOf.nodes.length && (LI = this.indexes[AI], eI = II(this.proxyOf.nodes[LI], LI), !1 !== eI);) this.indexes[AI] += 1;
          return delete this.indexes[AI], eI
        }
        every(II) {
          return this.nodes.every(II)
        }
        getIterator() {
          this.lastEach || (this.lastEach = 0), this.indexes || (this.indexes = {}), this.lastEach += 1;
          let II = this.lastEach;
          return this.indexes[II] = 0, II
        }
        getProxyProcessor() {
          return {
            get: (II, LI) => "proxyOf" === LI ? II : II[LI] ? "each" === LI || "string" === typeof LI && LI.startsWith("walk") ? function() {
              for (var eI = arguments.length, AI = new Array(eI), XI = 0; XI < eI; XI++) AI[XI] = arguments[XI];
              return II[LI](...AI.map((II => "function" === typeof II ? (LI, eI) => II(LI.toProxy(), eI) : II)))
            } : "every" === LI || "some" === LI ? eI => II[LI]((function(II) {
              for (var LI = arguments.length, AI = new Array(LI > 1 ? LI - 1 : 0), XI = 1; XI < LI; XI++) AI[XI - 1] = arguments[XI];
              return eI(II.toProxy(), ...AI)
            })) : "root" === LI ? () => II.root().toProxy() : "nodes" === LI ? II.nodes.map((II => II.toProxy())) : "first" === LI || "last" === LI ? II[LI].toProxy() : II[LI] : II[LI],
            set: (II, LI, eI) => (II[LI] === eI || (II[LI] = eI, "name" !== LI && "params" !== LI && "selector" !== LI || II.markDirty()), !0)
          }
        }
        index(II) {
          return "number" === typeof II ? II : (II.proxyOf && (II = II.proxyOf), this.proxyOf.nodes.indexOf(II))
        }
        insertAfter(II, LI) {
          let eI, AI = this.index(II),
            XI = this.normalize(LI, this.proxyOf.nodes[AI]).reverse();
          AI = this.index(II);
          for (let aI of XI) this.proxyOf.nodes.splice(AI + 1, 0, aI);
          for (let aI in this.indexes) eI = this.indexes[aI], AI < eI && (this.indexes[aI] = eI + XI.length);
          return this.markDirty(), this
        }
        insertBefore(II, LI) {
          let eI, AI = this.index(II),
            XI = 0 === AI && "prepend",
            aI = this.normalize(LI, this.proxyOf.nodes[AI], XI).reverse();
          AI = this.index(II);
          for (let KI of aI) this.proxyOf.nodes.splice(AI, 0, KI);
          for (let KI in this.indexes) eI = this.indexes[KI], AI <= eI && (this.indexes[KI] = eI + aI.length);
          return this.markDirty(), this
        }
        normalize(AI, fI) {
          if ("string" === typeof AI) AI = GI(II(AI).nodes);
          else if ("undefined" === typeof AI) AI = [];
          else if (Array.isArray(AI)) {
            AI = AI.slice(0);
            for (let II of AI) II.parent && II.parent.removeChild(II, "ignore")
          } else if ("root" === AI.type && "document" !== this.type) {
            AI = AI.nodes.slice(0);
            for (let II of AI) II.parent && II.parent.removeChild(II, "ignore")
          } else if (AI.type) AI = [AI];
          else if (AI.prop) {
            if ("undefined" === typeof AI.value) throw new Error("Value field is missed in node creation");
            "string" !== typeof AI.value && (AI.value = String(AI.value)), AI = [new KI(AI)]
          } else if (AI.selector) AI = [new LI(AI)];
          else if (AI.name) AI = [new eI(AI)];
          else {
            if (!AI.text) throw new Error("Unknown node type in node creation");
            AI = [new SI(AI)]
          }
          return AI.map((II => (II[aI] || yI.rebuild(II), (II = II.proxyOf).parent && II.parent.removeChild(II), II[XI] && uI(II), "undefined" === typeof II.raws.before && fI && "undefined" !== typeof fI.raws.before && (II.raws.before = fI.raws.before.replace(/\S/g, "")), II.parent = this.proxyOf, II)))
        }
        prepend() {
          for (var II = arguments.length, LI = new Array(II), eI = 0; eI < II; eI++) LI[eI] = arguments[eI];
          LI = LI.reverse();
          for (let AI of LI) {
            let II = this.normalize(AI, this.first, "prepend").reverse();
            for (let LI of II) this.proxyOf.nodes.unshift(LI);
            for (let LI in this.indexes) this.indexes[LI] = this.indexes[LI] + II.length
          }
          return this.markDirty(), this
        }
        push(II) {
          return II.parent = this, this.proxyOf.nodes.push(II), this
        }
        removeAll() {
          for (let II of this.proxyOf.nodes) II.parent = void 0;
          return this.proxyOf.nodes = [], this.markDirty(), this
        }
        removeChild(II) {
          let LI;
          II = this.index(II), this.proxyOf.nodes[II].parent = void 0, this.proxyOf.nodes.splice(II, 1);
          for (let eI in this.indexes) LI = this.indexes[eI], LI >= II && (this.indexes[eI] = LI - 1);
          return this.markDirty(), this
        }
        replaceValues(II, LI, eI) {
          return eI || (eI = LI, LI = {}), this.walkDecls((AI => {
            LI.props && !LI.props.includes(AI.prop) || LI.fast && !AI.value.includes(LI.fast) || (AI.value = AI.value.replace(II, eI))
          })), this.markDirty(), this
        }
        some(II) {
          return this.nodes.some(II)
        }
        walk(II) {
          return this.each(((LI, eI) => {
            let AI;
            try {
              AI = II(LI, eI)
            } catch (XI) {
              throw LI.addToError(XI)
            }
            return !1 !== AI && LI.walk && (AI = LI.walk(II)), AI
          }))
        }
        walkAtRules(II, LI) {
          return LI ? II instanceof RegExp ? this.walk(((eI, AI) => {
            if ("atrule" === eI.type && II.test(eI.name)) return LI(eI, AI)
          })) : this.walk(((eI, AI) => {
            if ("atrule" === eI.type && eI.name === II) return LI(eI, AI)
          })) : (LI = II, this.walk(((II, eI) => {
            if ("atrule" === II.type) return LI(II, eI)
          })))
        }
        walkComments(II) {
          return this.walk(((LI, eI) => {
            if ("comment" === LI.type) return II(LI, eI)
          }))
        }
        walkDecls(II, LI) {
          return LI ? II instanceof RegExp ? this.walk(((eI, AI) => {
            if ("decl" === eI.type && II.test(eI.prop)) return LI(eI, AI)
          })) : this.walk(((eI, AI) => {
            if ("decl" === eI.type && eI.prop === II) return LI(eI, AI)
          })) : (LI = II, this.walk(((II, eI) => {
            if ("decl" === II.type) return LI(II, eI)
          })))
        }
        walkRules(II, LI) {
          return LI ? II instanceof RegExp ? this.walk(((eI, AI) => {
            if ("rule" === eI.type && II.test(eI.selector)) return LI(eI, AI)
          })) : this.walk(((eI, AI) => {
            if ("rule" === eI.type && eI.selector === II) return LI(eI, AI)
          })) : (LI = II, this.walk(((II, eI) => {
            if ("rule" === II.type) return LI(II, eI)
          })))
        }
        get first() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[0]
        }
        get last() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[this.proxyOf.nodes.length - 1]
        }
      }
      return yI.registerParse = LI => {
        II = LI
      }, yI.registerRule = II => {
        LI = II
      }, yI.registerAtRule = II => {
        eI = II
      }, yI.registerRoot = II => {
        AI = II
      }, iA = yI, yI.default = yI, yI.rebuild = II => {
        "atrule" === II.type ? Object.setPrototypeOf(II, eI.prototype) : "rule" === II.type ? Object.setPrototypeOf(II, LI.prototype) : "decl" === II.type ? Object.setPrototypeOf(II, KI.prototype) : "comment" === II.type ? Object.setPrototypeOf(II, SI.prototype) : "root" === II.type && Object.setPrototypeOf(II, AI.prototype), II[aI] = !0, II.nodes && II.nodes.forEach((II => {
          yI.rebuild(II)
        }))
      }, iA
    }

    function OX() {
      if (xA) return EA;
      xA = 1;
      let II, LI, eI = DX();
      class AI extends eI {
        constructor(II) {
          super({
            type: "document",
            ...II
          }), this.nodes || (this.nodes = [])
        }
        toResult() {
          let eI = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new II(new LI, this, eI).stringify()
        }
      }
      return AI.registerLazyResult = LI => {
        II = LI
      }, AI.registerProcessor = II => {
        LI = II
      }, EA = AI, AI.default = AI, EA
    }

    function MX() {
      if (rA) return YA;
      rA = 1;
      let II = {};
      return YA = function(LI) {
        II[LI] || (II[LI] = !0, "undefined" !== typeof console && console.warn && console.warn(LI))
      }
    }

    function NX() {
      if (qA) return RA;
      qA = 1;
      class II {
        constructor(II) {
          let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.type = "warning", this.text = II, LI.node && LI.node.source) {
            let II = LI.node.rangeBy(LI);
            this.line = II.start.line, this.column = II.start.column, this.endLine = II.end.line, this.endColumn = II.end.column
          }
          for (let eI in LI) this[eI] = LI[eI]
        }
        toString() {
          return this.node ? this.node.error(this.text, {
            index: this.index,
            plugin: this.plugin,
            word: this.word
          }).message : this.plugin ? this.plugin + ": " + this.text : this.text
        }
      }
      return RA = II, II.default = II, RA
    }

    function ZX() {
      if (gA) return tA;
      gA = 1;
      let II = NX();
      class LI {
        constructor(II, LI, eI) {
          this.processor = II, this.messages = [], this.root = LI, this.opts = eI, this.css = void 0, this.map = void 0
        }
        toString() {
          return this.css
        }
        warn(LI) {
          let eI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          eI.plugin || this.lastPlugin && this.lastPlugin.postcssPlugin && (eI.plugin = this.lastPlugin.postcssPlugin);
          let AI = new II(LI, eI);
          return this.messages.push(AI), AI
        }
        warnings() {
          return this.messages.filter((II => "warning" === II.type))
        }
        get content() {
          return this.css
        }
      }
      return tA = LI, LI.default = LI, tA
    }

    function jX() {
      if (oA) return kA;
      oA = 1;
      let II = DX();
      class LI extends II {
        constructor(II) {
          super(II), this.type = "atrule"
        }
        append() {
          return this.proxyOf.nodes || (this.nodes = []), super.append(...arguments)
        }
        prepend() {
          return this.proxyOf.nodes || (this.nodes = []), super.prepend(...arguments)
        }
      }
      return kA = LI, LI.default = LI, II.registerAtRule(LI), kA
    }

    function QX() {
      if (LX) return IX;
      LX = 1;
      let II, LI, eI = DX();
      class AI extends eI {
        constructor(II) {
          super(II), this.type = "root", this.nodes || (this.nodes = [])
        }
        normalize(II, LI, eI) {
          let AI = super.normalize(II);
          if (LI)
            if ("prepend" === eI) this.nodes.length > 1 ? LI.raws.before = this.nodes[1].raws.before : delete LI.raws.before;
            else if (this.first !== LI)
            for (let XI of AI) XI.raws.before = LI.raws.before;
          return AI
        }
        removeChild(II, LI) {
          let eI = this.index(II);
          return !LI && 0 === eI && this.nodes.length > 1 && (this.nodes[1].raws.before = this.nodes[eI].raws.before), super.removeChild(II)
        }
        toResult() {
          let eI = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new II(new LI, this, eI).stringify()
        }
      }
      return AI.registerLazyResult = LI => {
        II = LI
      }, AI.registerProcessor = II => {
        LI = II
      }, IX = AI, AI.default = AI, eI.registerRoot(AI), IX
    }

    function iX() {
      if (AX) return eX;
      AX = 1;
      let II = {
        comma: LI => II.split(LI, [","], !0),
        space: LI => II.split(LI, [" ", "\n", "\t"]),
        split(II, LI, eI) {
          let AI = [],
            XI = "",
            aI = !1,
            KI = 0,
            SI = !1,
            fI = "",
            GI = !1;
          for (let uI of II) GI ? GI = !1 : "\\" === uI ? GI = !0 : SI ? uI === fI && (SI = !1) : '"' === uI || "'" === uI ? (SI = !0, fI = uI) : "(" === uI ? KI += 1 : ")" === uI ? KI > 0 && (KI -= 1) : 0 === KI && LI.includes(uI) && (aI = !0), aI ? ("" !== XI && AI.push(XI.trim()), XI = "", aI = !1) : XI += uI;
          return (eI || "" !== XI) && AI.push(XI.trim()), AI
        }
      };
      return eX = II, II.default = II, eX
    }

    function VX() {
      if (aX) return XX;
      aX = 1;
      let II = DX(),
        LI = iX();
      class eI extends II {
        constructor(II) {
          super(II), this.type = "rule", this.nodes || (this.nodes = [])
        }
        get selectors() {
          return LI.comma(this.selector)
        }
        set selectors(II) {
          let LI = this.selector ? this.selector.match(/,\s*/) : null,
            eI = LI ? LI[0] : "," + this.raw("between", "beforeOpen");
          this.selector = II.join(eI)
        }
      }
      return XX = eI, eI.default = eI, II.registerRule(eI), XX
    }

    function EX() {
      if (SX) return KX;
      SX = 1;
      let II = UX(),
        LI = function() {
          if (bA) return PA;
          bA = 1;
          const II = "'".charCodeAt(0),
            LI = '"'.charCodeAt(0),
            eI = "\\".charCodeAt(0),
            AI = "/".charCodeAt(0),
            XI = "\n".charCodeAt(0),
            aI = " ".charCodeAt(0),
            KI = "\f".charCodeAt(0),
            SI = "\t".charCodeAt(0),
            fI = "\r".charCodeAt(0),
            GI = "[".charCodeAt(0),
            uI = "]".charCodeAt(0),
            yI = "(".charCodeAt(0),
            TI = ")".charCodeAt(0),
            HI = "{".charCodeAt(0),
            vI = "}".charCodeAt(0),
            cI = ";".charCodeAt(0),
            JI = "*".charCodeAt(0),
            BI = ":".charCodeAt(0),
            hI = "@".charCodeAt(0),
            pI = /[\t\n\f\r "#'()/;[\\\]{}]/g,
            zI = /[\t\n\f\r !"#'():;@[\\\]{}]|\/(?=\*)/g,
            dI = /.[\r\n"'(/\\]/,
            CI = /[\da-f]/i;
          return PA = function(wI) {
            let mI, UI, sI, WI, FI, lI, nI, DI, OI, MI, NI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
              ZI = wI.css.valueOf(),
              jI = NI.ignoreErrors,
              QI = ZI.length,
              iI = 0,
              VI = [],
              EI = [];

            function xI(II) {
              throw wI.error("Unclosed " + II, iI)
            }
            return {
              back: function(II) {
                EI.push(II)
              },
              endOfFile: function() {
                return 0 === EI.length && iI >= QI
              },
              nextToken: function(wI) {
                if (EI.length) return EI.pop();
                if (iI >= QI) return;
                let NI = !!wI && wI.ignoreUnclosed;
                switch (mI = ZI.charCodeAt(iI), mI) {
                  case XI:
                  case aI:
                  case SI:
                  case fI:
                  case KI:
                    UI = iI;
                    do {
                      UI += 1, mI = ZI.charCodeAt(UI)
                    } while (mI === aI || mI === XI || mI === SI || mI === fI || mI === KI);
                    MI = ["space", ZI.slice(iI, UI)], iI = UI - 1;
                    break;
                  case GI:
                  case uI:
                  case HI:
                  case vI:
                  case BI:
                  case cI:
                  case TI: {
                    let II = String.fromCharCode(mI);
                    MI = [II, II, iI];
                    break
                  }
                  case yI:
                    if (DI = VI.length ? VI.pop()[1] : "", OI = ZI.charCodeAt(iI + 1), "url" === DI && OI !== II && OI !== LI && OI !== aI && OI !== XI && OI !== SI && OI !== KI && OI !== fI) {
                      UI = iI;
                      do {
                        if (lI = !1, UI = ZI.indexOf(")", UI + 1), -1 === UI) {
                          if (jI || NI) {
                            UI = iI;
                            break
                          }
                          xI("bracket")
                        }
                        for (nI = UI; ZI.charCodeAt(nI - 1) === eI;) nI -= 1, lI = !lI
                      } while (lI);
                      MI = ["brackets", ZI.slice(iI, UI + 1), iI, UI], iI = UI
                    } else UI = ZI.indexOf(")", iI + 1), WI = ZI.slice(iI, UI + 1), -1 === UI || dI.test(WI) ? MI = ["(", "(", iI] : (MI = ["brackets", WI, iI, UI], iI = UI);
                    break;
                  case II:
                  case LI:
                    sI = mI === II ? "'" : '"', UI = iI;
                    do {
                      if (lI = !1, UI = ZI.indexOf(sI, UI + 1), -1 === UI) {
                        if (jI || NI) {
                          UI = iI + 1;
                          break
                        }
                        xI("string")
                      }
                      for (nI = UI; ZI.charCodeAt(nI - 1) === eI;) nI -= 1, lI = !lI
                    } while (lI);
                    MI = ["string", ZI.slice(iI, UI + 1), iI, UI], iI = UI;
                    break;
                  case hI:
                    pI.lastIndex = iI + 1, pI.test(ZI), UI = 0 === pI.lastIndex ? ZI.length - 1 : pI.lastIndex - 2, MI = ["at-word", ZI.slice(iI, UI + 1), iI, UI], iI = UI;
                    break;
                  case eI:
                    for (UI = iI, FI = !0; ZI.charCodeAt(UI + 1) === eI;) UI += 1, FI = !FI;
                    if (mI = ZI.charCodeAt(UI + 1), FI && mI !== AI && mI !== aI && mI !== XI && mI !== SI && mI !== fI && mI !== KI && (UI += 1, CI.test(ZI.charAt(UI)))) {
                      for (; CI.test(ZI.charAt(UI + 1));) UI += 1;
                      ZI.charCodeAt(UI + 1) === aI && (UI += 1)
                    }
                    MI = ["word", ZI.slice(iI, UI + 1), iI, UI], iI = UI;
                    break;
                  default:
                    mI === AI && ZI.charCodeAt(iI + 1) === JI ? (UI = ZI.indexOf("*/", iI + 2) + 1, 0 === UI && (jI || NI ? UI = ZI.length : xI("comment")), MI = ["comment", ZI.slice(iI, UI + 1), iI, UI], iI = UI) : (zI.lastIndex = iI + 1, zI.test(ZI), UI = 0 === zI.lastIndex ? ZI.length - 1 : zI.lastIndex - 2, MI = ["word", ZI.slice(iI, UI + 1), iI, UI], VI.push(MI), iI = UI)
                }
                return iI++, MI
              },
              position: function() {
                return iI
              }
            }
          }, PA
        }(),
        eI = nX(),
        AI = jX(),
        XI = QX(),
        aI = VX();
      const KI = {
        empty: !0,
        space: !0
      };
      return KX = class {
        constructor(II) {
          this.input = II, this.root = new XI, this.current = this.root, this.spaces = "", this.semicolon = !1, this.createTokenizer(), this.root.source = {
            input: II,
            start: {
              column: 1,
              line: 1,
              offset: 0
            }
          }
        }
        atrule(II) {
          let LI, eI, XI, aI = new AI;
          aI.name = II[1].slice(1), "" === aI.name && this.unnamedAtrule(aI, II), this.init(aI, II[2]);
          let KI = !1,
            SI = !1,
            fI = [],
            GI = [];
          for (; !this.tokenizer.endOfFile();) {
            if (LI = (II = this.tokenizer.nextToken())[0], "(" === LI || "[" === LI ? GI.push("(" === LI ? ")" : "]") : "{" === LI && GI.length > 0 ? GI.push("}") : LI === GI[GI.length - 1] && GI.pop(), 0 === GI.length) {
              if (";" === LI) {
                aI.source.end = this.uC(II[2]), aI.source.end.offset++, this.semicolon = !0;
                break
              }
              if ("{" === LI) {
                SI = !0;
                break
              }
              if ("}" === LI) {
                if (fI.length > 0) {
                  for (XI = fI.length - 1, eI = fI[XI]; eI && "space" === eI[0];) eI = fI[--XI];
                  eI && (aI.source.end = this.uC(eI[3] || eI[2]), aI.source.end.offset++)
                }
                this.end(II);
                break
              }
              fI.push(II)
            } else fI.push(II);
            if (this.tokenizer.endOfFile()) {
              KI = !0;
              break
            }
          }
          aI.raws.between = this.spacesAndCommentsFromEnd(fI), fI.length ? (aI.raws.afterName = this.spacesAndCommentsFromStart(fI), this.raw(aI, "params", fI), KI && (II = fI[fI.length - 1], aI.source.end = this.uC(II[3] || II[2]), aI.source.end.offset++, this.spaces = aI.raws.between, aI.raws.between = "")) : (aI.raws.afterName = "", aI.params = ""), SI && (aI.nodes = [], this.current = aI)
        }
        checkMissedSemicolon(II) {
          let LI = this.colon(II);
          if (!1 === LI) return;
          let eI, AI = 0;
          for (let XI = LI - 1; XI >= 0 && (eI = II[XI], "space" === eI[0] || (AI += 1, 2 !== AI)); XI--);
          throw this.input.error("Missed semicolon", "word" === eI[0] ? eI[3] + 1 : eI[2])
        }
        colon(II) {
          let LI, eI, AI, XI = 0;
          for (let [aI, KI] of II.entries()) {
            if (LI = KI, eI = LI[0], "(" === eI && (XI += 1), ")" === eI && (XI -= 1), 0 === XI && ":" === eI) {
              if (AI) {
                if ("word" === AI[0] && "progid" === AI[1]) continue;
                return aI
              }
              this.doubleColon(LI)
            }
            AI = LI
          }
          return !1
        }
        comment(II) {
          let LI = new eI;
          this.init(LI, II[2]), LI.source.end = this.uC(II[3] || II[2]), LI.source.end.offset++;
          let AI = II[1].slice(2, -2);
          if (/^\s*$/.test(AI)) LI.text = "", LI.raws.left = AI, LI.raws.right = "";
          else {
            let II = AI.match(/^(\s*)([^]*\S)(\s*)$/);
            LI.text = II[2], LI.raws.left = II[1], LI.raws.right = II[3]
          }
        }
        createTokenizer() {
          this.tokenizer = LI(this.input)
        }
        decl(LI, eI) {
          let AI = new II;
          this.init(AI, LI[0][2]);
          let XI, aI = LI[LI.length - 1];
          for (";" === aI[0] && (this.semicolon = !0, LI.pop()), AI.source.end = this.uC(aI[3] || aI[2] || function(II) {
              for (let LI = II.length - 1; LI >= 0; LI--) {
                let eI = II[LI],
                  AI = eI[3] || eI[2];
                if (AI) return AI
              }
            }(LI)), AI.source.end.offset++;
            "word" !== LI[0][0];) 1 === LI.length && this.unknownWord(LI), AI.raws.before += LI.shift()[1];
          for (AI.source.start = this.uC(LI[0][2]), AI.prop = ""; LI.length;) {
            let II = LI[0][0];
            if (":" === II || "space" === II || "comment" === II) break;
            AI.prop += LI.shift()[1]
          }
          for (AI.raws.between = ""; LI.length;) {
            if (XI = LI.shift(), ":" === XI[0]) {
              AI.raws.between += XI[1];
              break
            }
            "word" === XI[0] && /\w/.test(XI[1]) && this.unknownWord([XI]), AI.raws.between += XI[1]
          }
          "_" !== AI.prop[0] && "*" !== AI.prop[0] || (AI.raws.before += AI.prop[0], AI.prop = AI.prop.slice(1));
          let KI, SI = [];
          for (; LI.length && (KI = LI[0][0], "space" === KI || "comment" === KI);) SI.push(LI.shift());
          this.precheckMissedSemicolon(LI);
          for (let II = LI.length - 1; II >= 0; II--) {
            if (XI = LI[II], "!important" === XI[1].toLowerCase()) {
              AI.important = !0;
              let eI = this.stringFrom(LI, II);
              eI = this.spacesFromEnd(LI) + eI, " !important" !== eI && (AI.raws.important = eI);
              break
            }
            if ("important" === XI[1].toLowerCase()) {
              let eI = LI.slice(0),
                XI = "";
              for (let LI = II; LI > 0; LI--) {
                let II = eI[LI][0];
                if (0 === XI.trim().indexOf("!") && "space" !== II) break;
                XI = eI.pop()[1] + XI
              }
              0 === XI.trim().indexOf("!") && (AI.important = !0, AI.raws.important = XI, LI = eI)
            }
            if ("space" !== XI[0] && "comment" !== XI[0]) break
          }
          LI.some((II => "space" !== II[0] && "comment" !== II[0])) && (AI.raws.between += SI.map((II => II[1])).join(""), SI = []), this.raw(AI, "value", SI.concat(LI), eI), AI.value.includes(":") && !eI && this.checkMissedSemicolon(LI)
        }
        doubleColon(II) {
          throw this.input.error("Double colon", {
            offset: II[2]
          }, {
            offset: II[2] + II[1].length
          })
        }
        emptyRule(II) {
          let LI = new aI;
          this.init(LI, II[2]), LI.selector = "", LI.raws.between = "", this.current = LI
        }
        end(II) {
          this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.semicolon = !1, this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.spaces = "", this.current.parent ? (this.current.source.end = this.uC(II[2]), this.current.source.end.offset++, this.current = this.current.parent) : this.unexpectedClose(II)
        }
        endFile() {
          this.current.parent && this.unclosedBlock(), this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.root.source.end = this.uC(this.tokenizer.position())
        }
        freeSemicolon(II) {
          if (this.spaces += II[1], this.current.nodes) {
            let II = this.current.nodes[this.current.nodes.length - 1];
            II && "rule" === II.type && !II.raws.ownSemicolon && (II.raws.ownSemicolon = this.spaces, this.spaces = "")
          }
        }
        uC(II) {
          let LI = this.input.fromOffset(II);
          return {
            column: LI.col,
            line: LI.line,
            offset: II
          }
        }
        init(II, LI) {
          this.current.push(II), II.source = {
            input: this.input,
            start: this.uC(LI)
          }, II.raws.before = this.spaces, this.spaces = "", "comment" !== II.type && (this.semicolon = !1)
        }
        other(II) {
          let LI = !1,
            eI = null,
            AI = !1,
            XI = null,
            aI = [],
            KI = II[1].startsWith("--"),
            SI = [],
            fI = II;
          for (; fI;) {
            if (eI = fI[0], SI.push(fI), "(" === eI || "[" === eI) XI || (XI = fI), aI.push("(" === eI ? ")" : "]");
            else if (KI && AI && "{" === eI) XI || (XI = fI), aI.push("}");
            else if (0 === aI.length) {
              if (";" === eI) {
                if (AI) return void this.decl(SI, KI);
                break
              }
              if ("{" === eI) return void this.rule(SI);
              if ("}" === eI) {
                this.tokenizer.back(SI.pop()), LI = !0;
                break
              }
              ":" === eI && (AI = !0)
            } else eI === aI[aI.length - 1] && (aI.pop(), 0 === aI.length && (XI = null));
            fI = this.tokenizer.nextToken()
          }
          if (this.tokenizer.endOfFile() && (LI = !0), aI.length > 0 && this.unclosedBracket(XI), LI && AI) {
            if (!KI)
              for (; SI.length && (fI = SI[SI.length - 1][0], "space" === fI || "comment" === fI);) this.tokenizer.back(SI.pop());
            this.decl(SI, KI)
          } else this.unknownWord(SI)
        }
        parse() {
          let II;
          for (; !this.tokenizer.endOfFile();) switch (II = this.tokenizer.nextToken(), II[0]) {
            case "space":
              this.spaces += II[1];
              break;
            case ";":
              this.freeSemicolon(II);
              break;
            case "}":
              this.end(II);
              break;
            case "comment":
              this.comment(II);
              break;
            case "at-word":
              this.atrule(II);
              break;
            case "{":
              this.emptyRule(II);
              break;
            default:
              this.other(II)
          }
          this.endFile()
        }
        precheckMissedSemicolon() {}
        raw(II, LI, eI, AI) {
          let XI, aI, SI, fI, GI = eI.length,
            uI = "",
            yI = !0;
          for (let TI = 0; TI < GI; TI += 1) XI = eI[TI], aI = XI[0], "space" !== aI || TI !== GI - 1 || AI ? "comment" === aI ? (fI = eI[TI - 1] ? eI[TI - 1][0] : "empty", SI = eI[TI + 1] ? eI[TI + 1][0] : "empty", KI[fI] || KI[SI] || "," === uI.slice(-1) ? yI = !1 : uI += XI[1]) : uI += XI[1] : yI = !1;
          if (!yI) {
            let AI = eI.reduce(((II, LI) => II + LI[1]), "");
            II.raws[LI] = {
              raw: AI,
              value: uI
            }
          }
          II[LI] = uI
        }
        rule(II) {
          II.pop();
          let LI = new aI;
          this.init(LI, II[0][2]), LI.raws.between = this.spacesAndCommentsFromEnd(II), this.raw(LI, "selector", II), this.current = LI
        }
        spacesAndCommentsFromEnd(II) {
          let LI, eI = "";
          for (; II.length && (LI = II[II.length - 1][0], "space" === LI || "comment" === LI);) eI = II.pop()[1] + eI;
          return eI
        }
        spacesAndCommentsFromStart(II) {
          let LI, eI = "";
          for (; II.length && (LI = II[0][0], "space" === LI || "comment" === LI);) eI += II.shift()[1];
          return eI
        }
        spacesFromEnd(II) {
          let LI, eI = "";
          for (; II.length && (LI = II[II.length - 1][0], "space" === LI);) eI = II.pop()[1] + eI;
          return eI
        }
        stringFrom(II, LI) {
          let eI = "";
          for (let AI = LI; AI < II.length; AI++) eI += II[AI][1];
          return II.splice(LI, II.length - LI), eI
        }
        unclosedBlock() {
          let II = this.current.source.start;
          throw this.input.error("Unclosed block", II.line, II.column)
        }
        unclosedBracket(II) {
          throw this.input.error("Unclosed bracket", {
            offset: II[2]
          }, {
            offset: II[2] + 1
          })
        }
        unexpectedClose(II) {
          throw this.input.error("Unexpected }", {
            offset: II[2]
          }, {
            offset: II[2] + 1
          })
        }
        unknownWord(II) {
          throw this.input.error("Unknown word", {
            offset: II[0][2]
          }, {
            offset: II[0][2] + II[0][1].length
          })
        }
        unnamedAtrule(II, LI) {
          throw this.input.error("At-rule without name", {
            offset: LI[2]
          }, {
            offset: LI[2] + LI[1].length
          })
        }
      }
    }

    function xX() {
      if (GX) return fX;
      GX = 1;
      let II = DX(),
        LI = EX(),
        eI = FX();

      function AI(II, AI) {
        let XI = new eI(II, AI),
          aI = new LI(XI);
        try {
          aI.parse()
        } catch (KI) {
          throw KI
        }
        return aI.root
      }
      return fX = AI, AI.default = AI, II.registerParse(AI), fX
    }

    function YX() {
      if (yX) return uX;
      yX = 1;
      let {
        isClean: II,
        my: LI
      } = dX(), eI = lX(), AI = wX(), XI = DX(), aI = OX(), KI = (MX(), ZX()), SI = xX(), fI = QX();
      const GI = {
          atrule: "AtRule",
          comment: "Comment",
          decl: "Declaration",
          document: "Document",
          root: "Root",
          rule: "Rule"
        },
        uI = {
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
        yI = {
          Once: !0,
          postcssPlugin: !0,
          prepare: !0
        };

      function TI(II) {
        return "object" === typeof II && "function" === typeof II.then
      }

      function HI(II) {
        let LI = !1,
          eI = GI[II.type];
        return "decl" === II.type ? LI = II.prop.toLowerCase() : "atrule" === II.type && (LI = II.name.toLowerCase()), LI && II.append ? [eI, eI + "-" + LI, 0, eI + "Exit", eI + "Exit-" + LI] : LI ? [eI, eI + "-" + LI, eI + "Exit", eI + "Exit-" + LI] : II.append ? [eI, 0, eI + "Exit"] : [eI, eI + "Exit"]
      }

      function vI(II) {
        let LI;
        return LI = "document" === II.type ? ["Document", 0, "DocumentExit"] : "root" === II.type ? ["Root", 0, "RootExit"] : HI(II), {
          eventIndex: 0,
          events: LI,
          iterator: 0,
          node: II,
          visitorIndex: 0,
          visitors: []
        }
      }

      function cI(LI) {
        return LI[II] = !1, LI.nodes && LI.nodes.forEach((II => cI(II))), LI
      }
      let JI = {};
      class BI {
        constructor(II, eI, AI) {
          let aI;
          if (this.stringified = !1, this.processed = !1, "object" !== typeof eI || null === eI || "root" !== eI.type && "document" !== eI.type)
            if (eI instanceof BI || eI instanceof KI) aI = cI(eI.root), eI.map && ("undefined" === typeof AI.map && (AI.map = {}), AI.map.inline || (AI.map.inline = !1), AI.map.prev = eI.map);
            else {
              let II = SI;
              AI.syntax && (II = AI.syntax.parse), AI.parser && (II = AI.parser), II.parse && (II = II.parse);
              try {
                aI = II(eI, AI)
              } catch (fI) {
                this.processed = !0, this.error = fI
              }
              aI && !aI[LI] && XI.rebuild(aI)
            }
          else aI = cI(eI);
          this.result = new KI(II, aI, AI), this.helpers = {
            ...JI,
            postcss: JI,
            result: this.result
          }, this.plugins = this.processor.plugins.map((II => "object" === typeof II && II.prepare ? {
            ...II,
            ...II.prepare(this.result)
          } : II))
        }
        async () {
          return this.error ? Promise.reject(this.error) : this.processed ? Promise.resolve(this.result) : (this.processing || (this.processing = this.runAsync()), this.processing)
        } catch (II) {
          return this.async().catch(II)
        } finally(II) {
          return this.async().then(II, II)
        }
        getAsyncError() {
          throw new Error("Use process(css).then(cb) to work with async plugins")
        }
        handleError(II, LI) {
          let eI = this.result.lastPlugin;
          try {
            LI && LI.addToError(II), this.error = II, "CssSyntaxError" !== II.name || II.plugin ? eI.postcssVersion : (II.plugin = eI.postcssPlugin, II.setMessage())
          } catch (AI) {
            console && console.error && console.error(AI)
          }
          return II
        }
        prepareVisitors() {
          this.listeners = {};
          let II = (II, LI, eI) => {
            this.listeners[LI] || (this.listeners[LI] = []), this.listeners[LI].push([II, eI])
          };
          for (let LI of this.plugins)
            if ("object" === typeof LI)
              for (let eI in LI) {
                if (!uI[eI] && /^[A-Z]/.test(eI)) throw new Error(`Unknown event ${eI} in ${LI.postcssPlugin}. Try to update PostCSS (${this.processor.version} now).`);
                if (!yI[eI])
                  if ("object" === typeof LI[eI])
                    for (let AI in LI[eI]) II(LI, "*" === AI ? eI : eI + "-" + AI.toLowerCase(), LI[eI][AI]);
                  else "function" === typeof LI[eI] && II(LI, eI, LI[eI])
              }
          this.hasListener = Object.keys(this.listeners).length > 0
        }
        async runAsync() {
          this.plugin = 0;
          for (let II = 0; II < this.plugins.length; II++) {
            let eI = this.plugins[II],
              AI = this.runOnRoot(eI);
            if (TI(AI)) try {
              await AI
            } catch (LI) {
              throw this.handleError(LI)
            }
          }
          if (this.prepareVisitors(), this.hasListener) {
            let LI = this.result.root;
            for (; !LI[II];) {
              LI[II] = !0;
              let AI = [vI(LI)];
              for (; AI.length > 0;) {
                let II = this.visitTick(AI);
                if (TI(II)) try {
                  await II
                } catch (eI) {
                  let II = AI[AI.length - 1].node;
                  throw this.handleError(eI, II)
                }
              }
            }
            if (this.listeners.OnceExit)
              for (let [II, AI] of this.listeners.OnceExit) {
                this.result.lastPlugin = II;
                try {
                  if ("document" === LI.type) {
                    let II = LI.nodes.map((II => AI(II, this.helpers)));
                    await Promise.all(II)
                  } else await AI(LI, this.helpers)
                } catch (eI) {
                  throw this.handleError(eI)
                }
              }
          }
          return this.processed = !0, this.stringify()
        }
        runOnRoot(II) {
          this.result.lastPlugin = II;
          try {
            if ("object" === typeof II && II.Once) {
              if ("document" === this.result.root.type) {
                let LI = this.result.root.nodes.map((LI => II.Once(LI, this.helpers)));
                return TI(LI[0]) ? Promise.all(LI) : LI
              }
              return II.Once(this.result.root, this.helpers)
            }
            if ("function" === typeof II) return II(this.result.root, this.result)
          } catch (LI) {
            throw this.handleError(LI)
          }
        }
        stringify() {
          if (this.error) throw this.error;
          if (this.stringified) return this.result;
          this.stringified = !0, this.sync();
          let II = this.result.opts,
            LI = AI;
          II.syntax && (LI = II.syntax.stringify), II.stringifier && (LI = II.stringifier), LI.stringify && (LI = LI.stringify);
          let XI = new eI(LI, this.result.root, this.result.opts).generate();
          return this.result.css = XI[0], this.result.map = XI[1], this.result
        }
        sync() {
          if (this.error) throw this.error;
          if (this.processed) return this.result;
          if (this.processed = !0, this.processing) throw this.getAsyncError();
          for (let II of this.plugins) {
            if (TI(this.runOnRoot(II))) throw this.getAsyncError()
          }
          if (this.prepareVisitors(), this.hasListener) {
            let LI = this.result.root;
            for (; !LI[II];) LI[II] = !0, this.walkSync(LI);
            if (this.listeners.OnceExit)
              if ("document" === LI.type)
                for (let II of LI.nodes) this.visitSync(this.listeners.OnceExit, II);
              else this.visitSync(this.listeners.OnceExit, LI)
          }
          return this.result
        }
        then(II, LI) {
          return this.async().then(II, LI)
        }
        toString() {
          return this.css
        }
        visitSync(II, LI) {
          for (let [AI, XI] of II) {
            let II;
            this.result.lastPlugin = AI;
            try {
              II = XI(LI, this.helpers)
            } catch (eI) {
              throw this.handleError(eI, LI.proxyOf)
            }
            if ("root" !== LI.type && "document" !== LI.type && !LI.parent) return !0;
            if (TI(II)) throw this.getAsyncError()
          }
        }
        visitTick(LI) {
          let eI = LI[LI.length - 1],
            {
              node: AI,
              visitors: XI
            } = eI;
          if ("root" !== AI.type && "document" !== AI.type && !AI.parent) return void LI.pop();
          if (XI.length > 0 && eI.visitorIndex < XI.length) {
            let [II, LI] = XI[eI.visitorIndex];
            eI.visitorIndex += 1, eI.visitorIndex === XI.length && (eI.visitors = [], eI.visitorIndex = 0), this.result.lastPlugin = II;
            try {
              return LI(AI.toProxy(), this.helpers)
            } catch (KI) {
              throw this.handleError(KI, AI)
            }
          }
          if (0 !== eI.iterator) {
            let XI, aI = eI.iterator;
            for (; XI = AI.nodes[AI.indexes[aI]];)
              if (AI.indexes[aI] += 1, !XI[II]) return XI[II] = !0, void LI.push(vI(XI));
            eI.iterator = 0, delete AI.indexes[aI]
          }
          let aI = eI.events;
          for (; eI.eventIndex < aI.length;) {
            let LI = aI[eI.eventIndex];
            if (eI.eventIndex += 1, 0 === LI) return void(AI.nodes && AI.nodes.length && (AI[II] = !0, eI.iterator = AI.getIterator()));
            if (this.listeners[LI]) return void(eI.visitors = this.listeners[LI])
          }
          LI.pop()
        }
        walkSync(LI) {
          LI[II] = !0;
          let eI = HI(LI);
          for (let AI of eI)
            if (0 === AI) LI.nodes && LI.each((LI => {
              LI[II] || this.walkSync(LI)
            }));
            else {
              let II = this.listeners[AI];
              if (II && this.visitSync(II, LI.toProxy())) return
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
      return BI.registerPostcss = II => {
        JI = II
      }, uX = BI, BI.default = BI, fI.registerLazyResult(BI), aI.registerLazyResult(BI), uX
    }

    function rX() {
      if (cX) return vX;
      cX = 1;
      let II = function() {
          if (HX) return TX;
          HX = 1;
          let II = lX(),
            LI = wX(),
            eI = (MX(), xX());
          const AI = ZX();
          class XI {
            constructor(eI, XI, aI) {
              let KI;
              XI = XI.toString(), this.stringified = !1, this._processor = eI, this._css = XI, this._opts = aI, this._map = void 0;
              let SI = LI;
              this.result = new AI(this._processor, KI, this._opts), this.result.css = XI;
              let fI = this;
              Object.defineProperty(this.result, "root", {
                get: () => fI.root
              });
              let GI = new II(SI, KI, this._opts, XI);
              if (GI.isMap()) {
                let [II, LI] = GI.generate();
                II && (this.result.css = II), LI && (this.result.map = LI)
              } else GI.clearAnnotation(), this.result.css = GI.css
            }
            async () {
              return this.error ? Promise.reject(this.error) : Promise.resolve(this.result)
            } catch (II) {
              return this.async().catch(II)
            } finally(II) {
              return this.async().then(II, II)
            }
            sync() {
              if (this.error) throw this.error;
              return this.result
            }
            then(II, LI) {
              return this.async().then(II, LI)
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
              let II, LI = eI;
              try {
                II = LI(this._css, this._opts)
              } catch (AI) {
                this.error = AI
              }
              if (this.error) throw this.error;
              return this._root = II, II
            }
            get[Symbol.toStringTag]() {
              return "NoWorkResult"
            }
          }
          return TX = XI, XI.default = XI, TX
        }(),
        LI = YX(),
        eI = OX(),
        AI = QX();
      class XI {
        constructor() {
          let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
          this.version = "8.4.38", this.plugins = this.normalize(II)
        }
        normalize(II) {
          let LI = [];
          for (let eI of II)
            if (!0 === eI.postcss ? eI = eI() : eI.postcss && (eI = eI.postcss), "object" === typeof eI && Array.isArray(eI.plugins)) LI = LI.concat(eI.plugins);
            else if ("object" === typeof eI && eI.postcssPlugin) LI.push(eI);
          else if ("function" === typeof eI) LI.push(eI);
          else {
            if ("object" !== typeof eI || !eI.parse && !eI.stringify) throw new Error(eI + " is not a PostCSS plugin")
          }
          return LI
        }
        process(eI) {
          let AI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          return this.plugins.length || AI.parser || AI.stringifier || AI.syntax ? new LI(this, eI, AI) : new II(this, eI, AI)
        }
        use(II) {
          return this.plugins = this.plugins.concat(this.normalize([II])), this
        }
      }
      return vX = XI, XI.default = XI, AI.registerProcessor(XI), eI.registerProcessor(XI), vX
    }
    const RX = uA(function() {
      if (pX) return hX;
      pX = 1;
      let II = hA(),
        LI = UX(),
        eI = YX(),
        AI = DX(),
        XI = rX(),
        aI = wX(),
        KI = function() {
          if (BX) return JX;
          BX = 1;
          let II = UX(),
            LI = WX(),
            eI = nX(),
            AI = jX(),
            XI = FX(),
            aI = QX(),
            KI = VX();

          function SI(fI, GI) {
            if (Array.isArray(fI)) return fI.map((II => SI(II)));
            let {
              inputs: uI,
              ...yI
            } = fI;
            if (uI) {
              GI = [];
              for (let II of uI) {
                let eI = {
                  ...II,
                  __proto__: XI.prototype
                };
                eI.map && (eI.map = {
                  ...eI.map,
                  __proto__: LI.prototype
                }), GI.push(eI)
              }
            }
            if (yI.nodes && (yI.nodes = fI.nodes.map((II => SI(II, GI)))), yI.source) {
              let {
                inputId: II,
                ...LI
              } = yI.source;
              yI.source = LI, null != II && (yI.source.input = GI[II])
            }
            if ("root" === yI.type) return new aI(yI);
            if ("decl" === yI.type) return new II(yI);
            if ("rule" === yI.type) return new KI(yI);
            if ("comment" === yI.type) return new eI(yI);
            if ("atrule" === yI.type) return new AI(yI);
            throw new Error("Unknown node type: " + fI.type)
          }
          return JX = SI, SI.default = SI, JX
        }(),
        SI = OX(),
        fI = NX(),
        GI = nX(),
        uI = jX(),
        yI = ZX(),
        TI = FX(),
        HI = xX(),
        vI = iX(),
        cI = VX(),
        JI = QX(),
        BI = mX();

      function hI() {
        for (var II = arguments.length, LI = new Array(II), eI = 0; eI < II; eI++) LI[eI] = arguments[eI];
        return 1 === LI.length && Array.isArray(LI[0]) && (LI = LI[0]), new XI(LI)
      }
      return hI.plugin = function(II, LI) {
        let eI, AI = !1;

        function aI() {
          console && console.warn && !AI && (AI = !0, console.warn(II + ": postcss.plugin was deprecated. Migration guide:\nhttps://evilmartians.com/chronicles/postcss-8-plugin-migration"), {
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
          }.LANG.startsWith("cn") && console.warn(II + ": \u91cc\u9762 postcss.plugin \u88ab\u5f03\u7528. \u8fc1\u79fb\u6307\u5357:\nhttps://www.w3ctech.com/topic/2226"));
          let eI = LI(...arguments);
          return eI.postcssPlugin = II, eI.postcssVersion = (new XI).version, eI
        }
        return Object.defineProperty(aI, "postcss", {
          get: () => (eI || (eI = aI()), eI)
        }), aI.process = function(II, LI, eI) {
          return hI([aI(eI)]).process(II, LI)
        }, aI
      }, hI.stringify = aI, hI.parse = HI, hI.fromJSON = KI, hI.list = vI, hI.comment = II => new GI(II), hI.atRule = II => new uI(II), hI.decl = II => new LI(II), hI.rule = II => new cI(II), hI.root = II => new JI(II), hI.document = II => new SI(II), hI.CssSyntaxError = II, hI.Declaration = LI, hI.CeI = AI, hI.Processor = XI, hI.Document = SI, hI.Comment = GI, hI.Warning = fI, hI.AtRule = uI, hI.Result = yI, hI.Input = TI, hI.Rule = cI, hI.Root = JI, hI.Node = BI, eI.registerPostcss(hI), hX = hI, hI.default = hI, hX
    }());
    RX.stringify, RX.fromJSON, RX.plugin, RX.parse, RX.list, RX.document, RX.comment, RX.atRule, RX.rule, RX.decl, RX.root, RX.CssSyntaxError, RX.Declaration, RX.CeI, RX.Processor, RX.Document, RX.Comment, RX.Warning, RX.AtRule, RX.Result, RX.Input, RX.Rule, RX.Root, RX.Node;
    var qX = (II => (II[II.Document = 0] = "Document", II[II.DocumentType = 1] = "DocumentType", II[II.Element = 2] = "Element", II[II.Text = 3] = "Text", II[II.CDATA = 4] = "CDATA", II[II.Comment = 5] = "Comment", II))(qX || {});

    function tX(II) {
      const LI = [];
      for (const eI in II) {
        const AI = II[eI];
        if ("string" !== typeof AI) continue;
        const XI = oX(eI);
        LI.push(`${XI}: ${AI};`)
      }
      return LI.join(" ")
    }
    const gX = /-([a-z])/g,
      PX = /^--[a-zA-Z0-9-]+$/,
      bX = II => PX.test(II) ? II : II.replace(gX, ((II, LI) => LI ? LI.toUpperCase() : "")),
      kX = /\B([A-Z])/g,
      oX = II => II.replace(kX, "-$1").toLowerCase();
    class Ia {
      constructor() {
        KA(this, "parentElement", null), KA(this, "parentNode", null), KA(this, "ownerDocument"), KA(this, "firstChild", null), KA(this, "lastChild", null), KA(this, "previousSibling", null), KA(this, "nextSibling", null), KA(this, "ELEMENT_NODE", 1), KA(this, "TEXT_NODE", 3), KA(this, "nodeType"), KA(this, "nodeName"), KA(this, "RRNodeType")
      }
      get childNodes() {
        const II = [];
        let LI = this.firstChild;
        for (; LI;) II.push(LI), LI = LI.nextSibling;
        return II
      }
      contains(II) {
        if (!(II instanceof Ia)) return !1;
        if (II.ownerDocument !== this.ownerDocument) return !1;
        if (II === this) return !0;
        for (; II.parentNode;) {
          if (II.parentNode === this) return !0;
          II = II.parentNode
        }
        return !1
      }
      appendChild(II) {
        throw new Error("RRDomException: Failed to execute 'appendChild' on 'RRNode': This RRNode type does not support this method.")
      }
      insertBefore(II, LI) {
        throw new Error("RRDomException: Failed to execute 'insertBefore' on 'RRNode': This RRNode type does not support this method.")
      }
      removeChild(II) {
        throw new Error("RRDomException: Failed to execute 'removeChild' on 'RRNode': This RRNode type does not support this method.")
      }
      toString() {
        return "RRNode"
      }
    }
    class La extends Ia {
      constructor() {
        for (var II = arguments.length, LI = new Array(II), eI = 0; eI < II; eI++) LI[eI] = arguments[eI];
        super(LI), KA(this, "nodeType", 9), KA(this, "nodeName", "#document"), KA(this, "compatMode", "CSS1Compat"), KA(this, "RRNodeType", qX.Document), KA(this, "textContent", null), this.ownerDocument = this
      }
      get documentElement() {
        return this.childNodes.find((II => II.RRNodeType === qX.Element && "HTML" === II.tagName)) || null
      }
      get body() {
        var II;
        return (null == (II = this.documentElement) ? void 0 : II.childNodes.find((II => II.RRNodeType === qX.Element && "BODY" === II.tagName))) || null
      }
      get head() {
        var II;
        return (null == (II = this.documentElement) ? void 0 : II.childNodes.find((II => II.RRNodeType === qX.Element && "HEAD" === II.tagName))) || null
      }
      get implementation() {
        return this
      }
      get firstElementChild() {
        return this.documentElement
      }
      appendChild(II) {
        const LI = II.RRNodeType;
        if ((LI === qX.Element || LI === qX.DocumentType) && this.childNodes.some((II => II.RRNodeType === LI))) throw new Error(`RRDomException: Failed to execute 'appendChild' on 'RRNode': Only one ${LI===qX.Element?"RRElement":"RRDoctype"} on RRDocument allowed.`);
        const eI = ua(this, II);
        return eI.parentElement = null, eI
      }
      insertBefore(II, LI) {
        const eI = II.RRNodeType;
        if ((eI === qX.Element || eI === qX.DocumentType) && this.childNodes.some((II => II.RRNodeType === eI))) throw new Error(`RRDomException: Failed to execute 'insertBefore' on 'RRNode': Only one ${eI===qX.Element?"RRElement":"RRDoctype"} on RRDocument allowed.`);
        const AI = ya(this, II, LI);
        return AI.parentElement = null, AI
      }
      removeChild(II) {
        return Ta(this, II)
      }
      open() {
        this.firstChild = null, this.lastChild = null
      }
      close() {}
      write(II) {
        let LI;
        if ('<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "">' === II ? LI = "-//W3C//DTD XHTML 1.0 Transitional//EN" : '<!DOCTYPE html PUBLIC "-//W3C//DTD HTML 4.0 Transitional//EN" "">' === II && (LI = "-//W3C//DTD HTML 4.0 Transitional//EN"), LI) {
          const II = this.createDocumentType("html", LI, "");
          this.open(), this.appendChild(II)
        }
      }
      createDocument(II, LI, eI) {
        return new La
      }
      createDocumentType(II, LI, eI) {
        const AI = new ea(II, LI, eI);
        return AI.ownerDocument = this, AI
      }
      createElement(II) {
        const LI = new Aa(II);
        return LI.ownerDocument = this, LI
      }
      createElementNS(II, LI) {
        return this.createElement(LI)
      }
      createTextNode(II) {
        const LI = new Ka(II);
        return LI.ownerDocument = this, LI
      }
      createComment(II) {
        const LI = new Sa(II);
        return LI.ownerDocument = this, LI
      }
      createCDATASection(II) {
        const LI = new fa(II);
        return LI.ownerDocument = this, LI
      }
      toString() {
        return "RRDocument"
      }
    }
    class ea extends Ia {
      constructor(II, LI, eI) {
        super(), KA(this, "nodeType", 10), KA(this, "RRNodeType", qX.DocumentType), KA(this, "name"), KA(this, "publicId"), KA(this, "systemId"), KA(this, "textContent", null), this.name = II, this.publicId = LI, this.systemId = eI, this.nodeName = II
      }
      toString() {
        return "RRDocumentType"
      }
    }
    class Aa extends Ia {
      constructor(II) {
        super(), KA(this, "nodeType", 1), KA(this, "RRNodeType", qX.Element), KA(this, "tagName"), KA(this, "attributes", {}), KA(this, "shadowRoot", null), KA(this, "scrollLeft"), KA(this, "scrollTop"), this.tagName = II.toUpperCase(), this.nodeName = II.toUpperCase()
      }
      get textContent() {
        let II = "";
        return this.childNodes.forEach((LI => II += LI.textContent)), II
      }
      set textContent(II) {
        this.firstChild = null, this.lastChild = null, this.appendChild(this.ownerDocument.createTextNode(II))
      }
      get classList() {
        return new Ga(this.attributes.class, (II => {
          this.attributes.class = II
        }))
      }
      get id() {
        return this.attributes.id || ""
      }
      get className() {
        return this.attributes.class || ""
      }
      get style() {
        const II = this.attributes.style ? function(II) {
            const LI = {},
              eI = /:(.+)/;
            return II.replace(/\/\*.*?\*\//g, "").split(/;(?![^(]*\))/g).forEach((function(II) {
              if (II) {
                const AI = II.split(eI);
                AI.length > 1 && (LI[bX(AI[0].trim())] = AI[1].trim())
              }
            })), LI
          }(this.attributes.style) : {},
          LI = /\B([A-Z])/g;
        return II.setProperty = (eI, AI, XI) => {
          if (LI.test(eI)) return;
          const aI = bX(eI);
          AI ? II[aI] = AI : delete II[aI], "important" === XI && (II[aI] += " !important"), this.attributes.style = tX(II)
        }, II.removeProperty = eI => {
          if (LI.test(eI)) return "";
          const AI = bX(eI),
            XI = II[AI] || "";
          return delete II[AI], this.attributes.style = tX(II), XI
        }, II
      }
      getAttribute(II) {
        return void 0 === this.attributes[II] ? null : this.attributes[II]
      }
      setAttribute(II, LI) {
        this.attributes[II] = LI
      }
      setAttributeNS(II, LI, eI) {
        this.setAttribute(LI, eI)
      }
      removeAttribute(II) {
        delete this.attributes[II]
      }
      appendChild(II) {
        return ua(this, II)
      }
      insertBefore(II, LI) {
        return ya(this, II, LI)
      }
      removeChild(II) {
        return Ta(this, II)
      }
      attachShadow(II) {
        const LI = this.ownerDocument.createElement("SHADOWROOT");
        return this.shadowRoot = LI, LI
      }
      dispatchEvent(II) {
        return !0
      }
      toString() {
        let II = "";
        for (const LI in this.attributes) II += `${LI}="${this.attributes[LI]}" `;
        return `${this.tagName} ${II}`
      }
    }
    class Xa extends Aa {
      constructor() {
        super(...arguments), KA(this, "currentTime"), KA(this, "volume"), KA(this, "paused"), KA(this, "muted"), KA(this, "playbackRate"), KA(this, "loop")
      }
      attachShadow(II) {
        throw new Error("RRDomException: Failed to execute 'attachShadow' on 'RRElement': This RRElement does not support attachShadow")
      }
      play() {
        this.paused = !1
      }
      pause() {
        this.paused = !0
      }
    }
    class aa extends Aa {
      constructor() {
        super(...arguments), KA(this, "tagName", "DIALOG"), KA(this, "nodeName", "DIALOG")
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
    class Ka extends Ia {
      constructor(II) {
        super(), KA(this, "nodeType", 3), KA(this, "nodeName", "#text"), KA(this, "RRNodeType", qX.Text), KA(this, "data"), this.data = II
      }
      get textContent() {
        return this.data
      }
      set textContent(II) {
        this.data = II
      }
      toString() {
        return `RRText text=${JSON.stringify(this.data)}`
      }
    }
    class Sa extends Ia {
      constructor(II) {
        super(), KA(this, "nodeType", 8), KA(this, "nodeName", "#comment"), KA(this, "RRNodeType", qX.Comment), KA(this, "data"), this.data = II
      }
      get textContent() {
        return this.data
      }
      set textContent(II) {
        this.data = II
      }
      toString() {
        return `RRComment text=${JSON.stringify(this.data)}`
      }
    }
    class fa extends Ia {
      constructor(II) {
        super(), KA(this, "nodeName", "#cdata-section"), KA(this, "nodeType", 4), KA(this, "RRNodeType", qX.CDATA), KA(this, "data"), this.data = II
      }
      get textContent() {
        return this.data
      }
      set textContent(II) {
        this.data = II
      }
      toString() {
        return `RRCDATASection data=${JSON.stringify(this.data)}`
      }
    }
    class Ga {
      constructor(II, LI) {
        var eI = this;
        if (KA(this, "onChange"), KA(this, "classes", []), KA(this, "add", (function() {
            for (var II = arguments.length, LI = new Array(II), AI = 0; AI < II; AI++) LI[AI] = arguments[AI];
            for (const XI of LI) {
              const II = String(XI);
              eI.classes.indexOf(II) >= 0 || eI.classes.push(II)
            }
            eI.onChange && eI.onChange(eI.classes.join(" "))
          })), KA(this, "remove", (function() {
            for (var II = arguments.length, LI = new Array(II), AI = 0; AI < II; AI++) LI[AI] = arguments[AI];
            eI.classes = eI.classes.filter((II => -1 === LI.indexOf(II))), eI.onChange && eI.onChange(eI.classes.join(" "))
          })), II) {
          const LI = II.trim().split(/\s+/);
          this.classes.push(...LI)
        }
        this.onChange = LI
      }
    }

    function ua(II, LI) {
      return LI.parentNode && LI.parentNode.removeChild(LI), II.lastChild ? (II.lastChild.nextSibling = LI, LI.previousSibling = II.lastChild) : (II.firstChild = LI, LI.previousSibling = null), II.lastChild = LI, LI.nextSibling = null, LI.parentNode = II, LI.parentElement = II, LI.ownerDocument = II.ownerDocument, LI
    }

    function ya(II, LI, eI) {
      if (!eI) return ua(II, LI);
      if (eI.parentNode !== II) throw new Error("Failed to execute 'insertBefore' on 'RRNode': The RRNode before which the new node is to be inserted is not a child of this RRNode.");
      return LI === eI || (LI.parentNode && LI.parentNode.removeChild(LI), LI.previousSibling = eI.previousSibling, eI.previousSibling = LI, LI.nextSibling = eI, LI.previousSibling ? LI.previousSibling.nextSibling = LI : II.firstChild = LI, LI.parentElement = II, LI.parentNode = II, LI.ownerDocument = II.ownerDocument), LI
    }

    function Ta(II, LI) {
      if (LI.parentNode !== II) throw new Error("Failed to execute 'removeChild' on 'RRNode': The RRNode to be removed is not a child of this RRNode.");
      return LI.previousSibling ? LI.previousSibling.nextSibling = LI.nextSibling : II.firstChild = LI.nextSibling, LI.nextSibling ? LI.nextSibling.previousSibling = LI.previousSibling : II.lastChild = LI.previousSibling, LI.previousSibling = null, LI.nextSibling = null, LI.parentElement = null, LI.parentNode = null, LI
    }
    var Ha = (II => (II[II.PLACEHOLDER = 0] = "PLACEHOLDER", II[II.ELEMENT_NODE = 1] = "ELEMENT_NODE", II[II.ATTRIBUTE_NODE = 2] = "ATTRIBUTE_NODE", II[II.TEXT_NODE = 3] = "TEXT_NODE", II[II.CDATA_SECTION_NODE = 4] = "CDATA_SECTION_NODE", II[II.ENTITY_REFERENCE_NODE = 5] = "ENTITY_REFERENCE_NODE", II[II.ENTITY_NODE = 6] = "ENTITY_NODE", II[II.PROCESSING_INSTRUCTION_NODE = 7] = "PROCESSING_INSTRUCTION_NODE", II[II.COMMENT_NODE = 8] = "COMMENT_NODE", II[II.DOCUMENT_NODE = 9] = "DOCUMENT_NODE", II[II.DOCUMENT_TYPE_NODE = 10] = "DOCUMENT_TYPE_NODE", II[II.DOCUMENT_FRAGMENT_NODE = 11] = "DOCUMENT_FRAGMENT_NODE", II))(Ha || {});
    const va = {
        svg: "http://www.w3.org/2000/svg",
        "xlink:href": "http://www.w3.org/1999/xlink",
        xmlns: "http://www.w3.org/2000/xmlns/"
      },
      ca = {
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
    let Ja = null;

    function Ba(II, LI, eI) {
      let AI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : LI.mirror || LI.ownerDocument.mirror;
      II = function(II, LI, eI, AI) {
          var XI;
          eI.afterAppend && !Ja && (Ja = new WeakSet, setTimeout((() => {
            Ja = null
          }), 0));
          if (!za(II, LI)) {
            const aI = pa(LI, eI.mirror, AI);
            null == (XI = II.parentNode) || XI.replaceChild(aI, II), II = aI
          }
          switch (LI.RRNodeType) {
            case qX.Document:
              if (!da(II, LI, eI.mirror, AI)) {
                const XI = AI.getMeta(LI);
                XI && (eI.mirror.removeNodeFromMap(II), II.close(), II.open(), eI.mirror.add(II, XI), null == Ja || Ja.add(II))
              }
              break;
            case qX.Element: {
              const XI = II,
                aI = LI;
              switch (aI.tagName) {
                case "IFRAME": {
                  const XI = II.contentDocument;
                  if (!XI) break;
                  Ba(XI, LI.contentDocument, eI, AI);
                  break
                }
              }
              aI.shadowRoot && (XI.shadowRoot || XI.attachShadow({
                  mode: "open"
                }), ha(XI.shadowRoot, aI.shadowRoot, eI, AI)),
                function(II, LI, eI) {
                  const AI = II.attributes,
                    XI = LI.attributes;
                  for (const KI in XI) {
                    const AI = XI[KI],
                      SI = eI.getMeta(LI);
                    if ((null == SI ? void 0 : SI.isSVG) && va[KI]) II.setAttributeNS(va[KI], KI, AI);
                    else if ("CANVAS" === LI.tagName && "rr_dataURL" === KI) {
                      const LI = document.createElement("img");
                      LI.src = AI, LI.onload = () => {
                        const eI = II.getContext("2d");
                        eI && eI.drawImage(LI, 0, 0, LI.width, LI.height)
                      }
                    } else {
                      if ("IFRAME" === LI.tagName && "srcdoc" === KI) continue;
                      try {
                        II.setAttribute(KI, AI)
                      } catch (aI) {
                        console.warn(aI)
                      }
                    }
                  }
                  for (const {
                      name: KI
                    }
                    of Array.from(AI)) KI in XI || II.removeAttribute(KI);
                  LI.scrollLeft && (II.scrollLeft = LI.scrollLeft), LI.scrollTop && (II.scrollTop = LI.scrollTop)
                }(XI, aI, AI);
              break
            }
          }
          return II
        }(II, LI, eI, AI), ha(II, LI, eI, AI),
        function(II, LI, eI) {
          var AI;
          switch (LI.RRNodeType) {
            case qX.Document: {
              const II = LI.scrollData;
              II && eI.applyScroll(II, !0);
              break
            }
            case qX.Element: {
              const AI = II,
                aI = LI;
              switch (aI.scrollData && eI.applyScroll(aI.scrollData, !0), aI.inputData && eI.applyInput(aI.inputData), aI.tagName) {
                case "AUDIO":
                case "VIDEO": {
                  const LI = II,
                    eI = aI;
                  void 0 !== eI.paused && (eI.paused ? LI.pause() : LI.play()), void 0 !== eI.muted && (LI.muted = eI.muted), void 0 !== eI.volume && (LI.volume = eI.volume), void 0 !== eI.currentTime && (LI.currentTime = eI.currentTime), void 0 !== eI.playbackRate && (LI.playbackRate = eI.playbackRate), void 0 !== eI.loop && (LI.loop = eI.loop);
                  break
                }
                case "CANVAS": {
                  const XI = LI;
                  if (null !== XI.rr_dataURL) {
                    const II = document.createElement("img");
                    II.onload = () => {
                      const LI = AI.getContext("2d");
                      LI && LI.drawImage(II, 0, 0, II.width, II.height)
                    }, II.src = XI.rr_dataURL
                  }
                  XI.canvasMutations.forEach((LI => eI.applyCanvas(LI.event, LI.mutation, II)));
                  break
                }
                case "STYLE": {
                  const II = AI.sheet;
                  II && LI.rules.forEach((LI => eI.applyStyleSheetMutation(LI, II)));
                  break
                }
                case "DIALOG": {
                  const II = AI,
                    LI = aI,
                    eI = II.open,
                    KI = II.matches("dialog:modal"),
                    SI = LI.open,
                    fI = LI.isModal,
                    GI = KI !== fI,
                    uI = eI !== SI;
                  if ((GI || eI && uI) && II.close(), SI && (uI || GI)) try {
                    fI ? II.showModal() : II.show()
                  } catch (XI) {
                    console.warn(XI)
                  }
                  break
                }
              }
              break
            }
            case qX.Text:
            case qX.Comment:
            case qX.CDATA:
              II.textContent !== LI.data && (II.textContent = LI.data)
          }(null == Ja ? void 0 : Ja.has(II)) && (Ja.delete(II), null == (AI = eI.afterAppend) || AI.call(eI, II, eI.mirror.getId(II)))
        }(II, LI, eI)
    }

    function ha(II, LI, eI, AI) {
      const XI = Array.from(II.childNodes),
        aI = LI.childNodes;
      if (0 === XI.length && 0 === aI.length) return;
      let KI, SI, fI = 0,
        GI = XI.length - 1,
        uI = 0,
        yI = aI.length - 1,
        TI = XI[fI],
        HI = XI[GI],
        vI = aI[uI],
        cI = aI[yI];
      for (; fI <= GI && uI <= yI;)
        if (void 0 === TI) TI = XI[++fI];
        else if (void 0 === HI) HI = XI[--GI];
      else if (da(TI, vI, eI.mirror, AI)) TI = XI[++fI], vI = aI[++uI];
      else if (da(HI, cI, eI.mirror, AI)) HI = XI[--GI], cI = aI[--yI];
      else if (da(TI, cI, eI.mirror, AI)) {
        try {
          II.insertBefore(TI, HI.nextSibling)
        } catch (hI) {
          console.warn(hI)
        }
        TI = XI[++fI], cI = aI[--yI]
      } else if (da(HI, vI, eI.mirror, AI)) {
        try {
          II.insertBefore(HI, TI)
        } catch (hI) {
          console.warn(hI)
        }
        HI = XI[--GI], vI = aI[++uI]
      } else {
        if (!KI) {
          KI = {};
          for (let II = fI; II <= GI; II++) {
            const LI = XI[II];
            LI && eI.mirror.hasNode(LI) && (KI[eI.mirror.getId(LI)] = II)
          }
        }
        SI = KI[AI.getId(vI)];
        const LI = XI[SI];
        if (void 0 !== SI && LI && da(LI, vI, eI.mirror, AI)) {
          try {
            II.insertBefore(LI, TI)
          } catch (hI) {
            console.warn(hI)
          }
          XI[SI] = void 0
        } else {
          const LI = pa(vI, eI.mirror, AI);
          "#document" === II.nodeName && TI && (LI.nodeType === LI.DOCUMENT_TYPE_NODE && TI.nodeType === TI.DOCUMENT_TYPE_NODE || LI.nodeType === LI.ELEMENT_NODE && TI.nodeType === TI.ELEMENT_NODE) && (II.removeChild(TI), eI.mirror.removeNodeFromMap(TI), TI = XI[++fI]);
          try {
            II.insertBefore(LI, TI || null)
          } catch (hI) {
            console.warn(hI)
          }
        }
        vI = aI[++uI]
      }
      if (fI > GI) {
        const LI = aI[yI + 1];
        let XI = null;
        for (LI && (XI = eI.mirror.wZ(AI.getId(LI))); uI <= yI; ++uI) {
          const LI = pa(aI[uI], eI.mirror, AI);
          try {
            II.insertBefore(LI, XI)
          } catch (hI) {
            console.warn(hI)
          }
        }
      } else if (uI > yI)
        for (; fI <= GI; fI++) {
          const LI = XI[fI];
          if (LI && LI.parentNode === II) try {
            II.removeChild(LI), eI.mirror.removeNodeFromMap(LI)
          } catch (hI) {
            console.warn(hI)
          }
        }
      let JI = II.firstChild,
        BI = LI.firstChild;
      for (; null !== JI && null !== BI;) Ba(JI, BI, eI, AI), JI = JI.nextSibling, BI = BI.nextSibling
    }

    function pa(II, LI, eI) {
      const AI = eI.getId(II),
        XI = eI.getMeta(II);
      let aI = null;
      if (AI > -1 && (aI = LI.wZ(AI)), null !== aI && za(aI, II)) return aI;
      switch (II.RRNodeType) {
        case qX.Document:
          aI = new Document;
          break;
        case qX.DocumentType:
          aI = document.implementation.createDocumentType(II.name, II.publicId, II.systemId);
          break;
        case qX.Element: {
          let LI = II.tagName.toLowerCase();
          LI = ca[LI] || LI, aI = XI && "isSVG" in XI && (null == XI ? void 0 : XI.isSVG) ? document.createElementNS(va.svg, LI) : document.createElement(II.tagName);
          break
        }
        case qX.Text:
          aI = document.createTextNode(II.data);
          break;
        case qX.Comment:
          aI = document.createComment(II.data);
          break;
        case qX.CDATA:
          aI = document.createCDATASection(II.data)
      }
      XI && LI.add(aI, {
        ...XI
      });
      try {
        null == Ja || Ja.add(aI)
      } catch (KI) {}
      return aI
    }

    function za(II, LI) {
      return II.nodeType === LI.nodeType && (II.nodeType !== II.ELEMENT_NODE || II.tagName.toUpperCase() === LI.tagName)
    }

    function da(II, LI, eI, AI) {
      const XI = eI.getId(II),
        aI = AI.getId(LI);
      return -1 !== XI && XI === aI && za(II, LI)
    }
    class Ca extends La {
      constructor(II) {
        super(), KA(this, "UNSERIALIZED_STARTING_ID", -2), KA(this, "_unserializedId", this.UNSERIALIZED_STARTING_ID), KA(this, "mirror", new Za), KA(this, "scrollData", null), II && (this.mirror = II)
      }
      get unserializedId() {
        return this._unserializedId--
      }
      createDocument(II, LI, eI) {
        return new Ca
      }
      createDocumentType(II, LI, eI) {
        const AI = new wa(II, LI, eI);
        return AI.ownerDocument = this, AI
      }
      createElement(II) {
        const LI = II.toUpperCase();
        let eI;
        switch (LI) {
          case "AUDIO":
          case "VIDEO":
            eI = new Ua(LI);
            break;
          case "IFRAME":
            eI = new la(LI, this.mirror);
            break;
          case "CANVAS":
            eI = new Wa(LI);
            break;
          case "STYLE":
            eI = new Fa(LI);
            break;
          case "DIALOG":
            eI = new sa(LI);
            break;
          default:
            eI = new ma(LI)
        }
        return eI.ownerDocument = this, eI
      }
      createComment(II) {
        const LI = new Da(II);
        return LI.ownerDocument = this, LI
      }
      createCDATASection(II) {
        const LI = new Oa(II);
        return LI.ownerDocument = this, LI
      }
      createTextNode(II) {
        const LI = new na(II);
        return LI.ownerDocument = this, LI
      }
      destroyTree() {
        this.firstChild = null, this.lastChild = null, this.mirror.reset()
      }
      open() {
        super.open(), this._unserializedId = this.UNSERIALIZED_STARTING_ID
      }
    }
    const wa = ea;
    class ma extends Aa {
      constructor() {
        super(...arguments), KA(this, "inputData", null), KA(this, "scrollData", null)
      }
    }
    class Ua extends Xa {}
    class sa extends aa {}
    class Wa extends ma {
      constructor() {
        super(...arguments), KA(this, "rr_dataURL", null), KA(this, "canvasMutations", [])
      }
      getContext() {
        return null
      }
    }
    class Fa extends ma {
      constructor() {
        super(...arguments), KA(this, "rules", [])
      }
    }
    class la extends ma {
      constructor(II, LI) {
        super(II), KA(this, "contentDocument", new Ca), this.contentDocument.mirror = LI
      }
    }
    const na = Ka,
      Da = Sa,
      Oa = fa;

    function Ma(II, LI, eI, AI) {
      let XI;
      switch (II.nodeType) {
        case Ha.DOCUMENT_NODE:
          AI && "IFRAME" === AI.nodeName ? XI = AI.contentDocument : (XI = LI, XI.compatMode = II.compatMode);
          break;
        case Ha.DOCUMENT_TYPE_NODE: {
          const eI = II;
          XI = LI.createDocumentType(eI.name, eI.publicId, eI.systemId);
          break
        }
        case Ha.ELEMENT_NODE: {
          const eI = II,
            AI = (aI = eI) instanceof HTMLFormElement ? "FORM" : aI.tagName.toUpperCase();
          XI = LI.createElement(AI);
          const KI = XI;
          for (const {
              name: II,
              value: LI
            }
            of Array.from(eI.attributes)) KI.attributes[II] = LI;
          eI.scrollLeft && (KI.scrollLeft = eI.scrollLeft), eI.scrollTop && (KI.scrollTop = eI.scrollTop);
          break
        }
        case Ha.TEXT_NODE:
          XI = LI.createTextNode(II.textContent || "");
          break;
        case Ha.CDATA_SECTION_NODE:
          XI = LI.createCDATASection(II.data);
          break;
        case Ha.COMMENT_NODE:
          XI = LI.createComment(II.textContent || "");
          break;
        case Ha.DOCUMENT_FRAGMENT_NODE:
          XI = AI.attachShadow({
            mode: "open"
          });
          break;
        default:
          return null
      }
      var aI;
      let KI = eI.getMeta(II);
      return LI instanceof Ca && (KI || (KI = ja(XI, LI.unserializedId), eI.add(II, KI)), LI.mirror.add(XI, {
        ...KI
      })), XI
    }

    function Na(II) {
      let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new GA,
        eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Ca;
      return function II(AI, XI) {
        const aI = Ma(AI, eI, LI, XI);
        if (null !== aI)
          if ("IFRAME" !== (null == XI ? void 0 : XI.nodeName) && AI.nodeType !== Ha.DOCUMENT_FRAGMENT_NODE && (null == XI || XI.appendChild(aI), aI.parentNode = XI, aI.parentElement = XI), "IFRAME" === AI.nodeName) {
            const LI = AI.contentDocument;
            LI && II(LI, aI)
          } else AI.nodeType !== Ha.DOCUMENT_NODE && AI.nodeType !== Ha.ELEMENT_NODE && AI.nodeType !== Ha.DOCUMENT_FRAGMENT_NODE || (AI.nodeType === Ha.ELEMENT_NODE && AI.shadowRoot && II(AI.shadowRoot, aI), AI.childNodes.forEach((LI => II(LI, aI))))
      }(II, null), eI
    }
    class Za {
      constructor() {
        KA(this, "idNodeMap", new Map), KA(this, "nodeMetaMap", new WeakMap)
      }
      getId(II) {
        var LI;
        if (!II) return -1;
        return (null == (LI = this.getMeta(II)) ? void 0 : LI.id) ?? -1
      }
      wZ(II) {
        return this.idNodeMap.get(II) || null
      }
      getIds() {
        return Array.from(this.idNodeMap.keys())
      }
      getMeta(II) {
        return this.nodeMetaMap.get(II) || null
      }
      removeNodeFromMap(II) {
        const LI = this.getId(II);
        this.idNodeMap.delete(LI), II.childNodes && II.childNodes.forEach((II => this.removeNodeFromMap(II)))
      }
      has(II) {
        return this.idNodeMap.has(II)
      }
      hasNode(II) {
        return this.nodeMetaMap.has(II)
      }
      add(II, LI) {
        const eI = LI.id;
        this.idNodeMap.set(eI, II), this.nodeMetaMap.set(II, LI)
      }
      replace(II, LI) {
        const eI = this.wZ(II);
        if (eI) {
          const II = this.nodeMetaMap.get(eI);
          II && this.nodeMetaMap.set(LI, II)
        }
        this.idNodeMap.set(II, LI)
      }
      reset() {
        this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
      }
    }

    function ja(II, LI) {
      switch (II.RRNodeType) {
        case qX.Document:
          return {
            id: LI, type: II.RRNodeType, childNodes: []
          };
        case qX.DocumentType: {
          const eI = II;
          return {
            id: LI,
            type: II.RRNodeType,
            name: eI.name,
            publicId: eI.publicId,
            systemId: eI.systemId
          }
        }
        case qX.Element:
          return {
            id: LI, type: II.RRNodeType, tagName: II.tagName.toLowerCase(), attributes: {}, childNodes: []
          };
        case qX.Text:
        case qX.Comment:
          return {
            id: LI, type: II.RRNodeType, textContent: II.textContent || ""
          };
        case qX.CDATA:
          return {
            id: LI, type: II.RRNodeType, textContent: ""
          }
      }
    }
    const Qa = {
        Node: ["childNodes", "parentNode", "parentElement", "textContent", "ownerDocument", "firstChild", "lastChild", "nextSibling", "previousSibling"],
        ShadowRoot: ["host", "styleSheets"],
        Element: ["shadowRoot", "querySelector", "querySelectorAll"],
        MutationObserver: []
      },
      ia = {
        Node: ["contains", "getRootNode"],
        ShadowRoot: ["getSelection"],
        Element: [],
        MutationObserver: ["constructor"]
      },
      Va = {},
      Ea = {};

    function xa(II) {
      if (Va[II]) return Va[II];
      const LI = globalThis[II],
        eI = LI.prototype,
        AI = II in Qa ? Qa[II] : void 0,
        XI = Boolean(AI && AI.every((II => {
          var LI, AI;
          return Boolean(null == (AI = null == (LI = Object.getOwnPropertyDescriptor(eI, II)) ? void 0 : LI.get) ? void 0 : AI.toString().includes("[native code]"))
        }))),
        aI = II in ia ? ia[II] : void 0,
        KI = Boolean(aI && aI.every((II => {
          var LI;
          return "function" === typeof eI[II] && (null == (LI = eI[II]) ? void 0 : LI.toString().includes("[native code]"))
        })));
      if (XI && KI && !globalThis.Zone) return Va[II] = LI.prototype, LI.prototype;
      try {
        const AI = document.createElement("iframe");
        AI.style.display = "none", document.body.appendChild(AI);
        const XI = AI.contentWindow;
        if (!XI) return LI.prototype;
        const aI = XI[II].prototype;
        if (!aI) return AI.remove(), eI;
        const KI = navigator.userAgent;
        return KI.includes("Safari") && !KI.includes("Chrome") ? (AI.classList.add("rr-block"), AI.setAttribute("__rrwebUntaintedMutationObserver", ""), Ea[II] = () => AI.remove()) : AI.remove(), Va[II] = aI
      } catch {
        return eI
      }
    }
    const Ya = {};

    function ra(II, LI, eI) {
      var AI, XI;
      const aI = null == (AI = Ya[II]) ? void 0 : AI[eI];
      if (aI) return aI.call(LI);
      const KI = xa(II),
        SI = null == (XI = Object.getOwnPropertyDescriptor(KI, eI)) ? void 0 : XI.get;
      return SI ? ((Ya[II] || (Ya[II] = {}))[eI] = SI, SI.call(LI)) : LI[eI]
    }
    const Ra = {};

    function qa(II, LI, eI) {
      const AI = `${II}.${String(eI)}`;
      if (Ra[AI]) return Ra[AI].bind(LI);
      const XI = xa(II)[eI];
      return "function" !== typeof XI ? LI[eI] : (Ra[AI] = XI, XI.bind(LI))
    }

    function ta() {
      return [xa("MutationObserver").constructor, Ea.MutationObserver ?? (() => {})]
    }
    let ga = Date.now;

    function Pa(II, LI, eI) {
      try {
        if (!(LI in II)) return () => {};
        const AI = II[LI],
          XI = eI(AI);
        return "function" === typeof XI && (XI.prototype = XI.prototype || {}, Object.defineProperties(XI, {
          __rrweb_original__: {
            enumerable: !1,
            value: AI
          }
        })), II[LI] = XI, () => {
          II[LI] = AI
        }
      } catch {
        return () => {}
      }
    }
    /[1-9][0-9]{12}/.test(Date.now().toString()) || (ga = () => (new Date).getTime());
    const ba = {
      ownerDocument: function(II) {
        return ra("Node", II, "ownerDocument")
      },
      childNodes: function(II) {
        return ra("Node", II, "childNodes")
      },
      parentNode: function(II) {
        return ra("Node", II, "parentNode")
      },
      parentElement: function(II) {
        return ra("Node", II, "parentElement")
      },
      textContent: function(II) {
        return ra("Node", II, "textContent")
      },
      firstChild: function(II) {
        return ra("Node", II, "firstChild")
      },
      lastChild: function(II) {
        return ra("Node", II, "lastChild")
      },
      nextSibling: function(II) {
        return ra("Node", II, "nextSibling")
      },
      previousSibling: function(II) {
        return ra("Node", II, "previousSibling")
      },
      contains: function(II, LI) {
        return qa("Node", II, "contains")(LI)
      },
      getRootNode: function(II) {
        return qa("Node", II, "getRootNode")()
      },
      host: function(II) {
        return II && "host" in II ? ra("ShadowRoot", II, "host") : null
      },
      styleSheets: function(II) {
        return II.styleSheets
      },
      shadowRoot: function(II) {
        return II && "shadowRoot" in II ? ra("Element", II, "shadowRoot") : null
      },
      querySelector: function(II, LI) {
        return ra("Element", II, "querySelector")(LI)
      },
      querySelectorAll: function(II, LI) {
        return ra("Element", II, "querySelectorAll")(LI)
      },
      nowTimestamp: ga,
      mutationObserverCtor: ta,
      patch: Pa
    };

    function ka(II, LI) {
      let eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : document;
      const AI = {
        capture: !0,
        passive: !0
      };
      return eI.addEventListener(II, LI, AI), () => eI.removeEventListener(II, LI, AI)
    }
    const oa = "Please stop import mirror directly. Instead of that,\r\nnow you can use replayer.getMirror() to access the mirror instance of a replayer,\r\nor you can use record.mirror to access the mirror instance during recording.";
    let IK = {
      map: {},
      getId: () => (console.error(oa), -1),
      wZ: () => (console.error(oa), null),
      removeNodeFromMap() {
        console.error(oa)
      },
      has: () => (console.error(oa), !1),
      reset() {
        console.error(oa)
      }
    };

    function LK(II, LI) {
      let eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        AI = null,
        XI = 0;
      return function() {
        for (var aI = arguments.length, KI = new Array(aI), SI = 0; SI < aI; SI++) KI[SI] = arguments[SI];
        const fI = Date.now();
        XI || !1 !== eI.leading || (XI = fI);
        const GI = LI - (fI - XI),
          uI = this;
        GI <= 0 || GI > LI ? (AI && (clearTimeout(AI), AI = null), XI = fI, II.apply(uI, KI)) : AI || !1 === eI.trailing || (AI = setTimeout((() => {
          XI = !1 === eI.leading ? 0 : Date.now(), AI = null, II.apply(uI, KI)
        }), GI))
      }
    }

    function eK(II, LI, eI, AI) {
      let XI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : window;
      const aI = XI.Object.getOwnPropertyDescriptor(II, LI);
      return XI.Object.defineProperty(II, LI, AI ? eI : {
        set(II) {
          setTimeout((() => {
            eI.set.call(this, II)
          }), 0), aI && aI.set && aI.set.call(this, II)
        }
      }), () => eK(II, LI, aI || {}, !0)
    }

    function AK(II) {
      var LI, eI, AI, XI;
      const aI = II.document;
      return {
        left: aI.scrollingElement ? aI.scrollingElement.scrollLeft : void 0 !== II.pageXOffset ? II.pageXOffset : aI.documentElement.scrollLeft || (null == aI ? void 0 : aI.body) && (null == (LI = ba.parentElement(aI.body)) ? void 0 : LI.scrollLeft) || (null == (eI = null == aI ? void 0 : aI.body) ? void 0 : eI.scrollLeft) || 0,
        top: aI.scrollingElement ? aI.scrollingElement.scrollTop : void 0 !== II.pageYOffset ? II.pageYOffset : (null == aI ? void 0 : aI.documentElement.scrollTop) || (null == aI ? void 0 : aI.body) && (null == (AI = ba.parentElement(aI.body)) ? void 0 : AI.scrollTop) || (null == (XI = null == aI ? void 0 : aI.body) ? void 0 : XI.scrollTop) || 0
      }
    }

    function XK() {
      return window.innerHeight || document.documentElement && document.documentElement.clientHeight || document.body && document.body.clientHeight
    }

    function aK() {
      return window.innerWidth || document.documentElement && document.documentElement.clientWidth || document.body && document.body.clientWidth
    }

    function KK(II) {
      if (!II) return null;
      return II.nodeType === II.ELEMENT_NODE ? II : ba.parentElement(II)
    }

    function SK(II, LI, eI, AI) {
      if (!II) return !1;
      const XI = KK(II);
      if (!XI) return !1;
      try {
        if ("string" === typeof LI) {
          if (XI.classList.contains(LI)) return !0;
          if (AI && null !== XI.closest("." + LI)) return !0
        } else if (AL(XI, LI, AI)) return !0
      } catch (aI) {}
      if (eI) {
        if (XI.matches(eI)) return !0;
        if (AI && null !== XI.closest(eI)) return !0
      }
      return !1
    }

    function fK(II, LI) {
      return -1 !== LI.getId(II)
    }

    function GK(II, LI, eI) {
      return !("TITLE" !== II.tagName || !eI.headTitleMutations) || -2 === LI.getId(II)
    }

    function uK(II, LI) {
      if (dI(II)) return !1;
      const eI = LI.getId(II);
      if (!LI.has(eI)) return !0;
      const AI = ba.parentNode(II);
      return (!AI || AI.nodeType !== II.DOCUMENT_NODE) && (!AI || uK(AI, LI))
    }

    function yK(II) {
      return Boolean(II.changedTouches)
    }

    function TK() {
      let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
      "NodeList" in II && !II.NodeList.prototype.forEach && (II.NodeList.prototype.forEach = Array.prototype.forEach), "DOMTokenList" in II && !II.DOMTokenList.prototype.forEach && (II.DOMTokenList.prototype.forEach = Array.prototype.forEach)
    }

    function HK(II) {
      const LI = {},
        eI = (II, eI) => {
          const AI = {
            value: II,
            parent: eI,
            children: []
          };
          return LI[II.node.id] = AI, AI
        },
        AI = [];
      for (const XI of II) {
        const {
          nextId: II,
          parentId: aI
        } = XI;
        if (II && II in LI) {
          const aI = LI[II];
          if (aI.parent) {
            const II = aI.parent.children.indexOf(aI);
            aI.parent.children.splice(II, 0, eI(XI, aI.parent))
          } else {
            const II = AI.indexOf(aI);
            AI.splice(II, 0, eI(XI, null))
          }
        } else if (aI in LI) {
          const II = LI[aI];
          II.children.push(eI(XI, II))
        } else AI.push(eI(XI, null))
      }
      return AI
    }

    function vK(II, LI) {
      LI(II.value);
      for (let eI = II.children.length - 1; eI >= 0; eI--) vK(II.children[eI], LI)
    }

    function cK(II, LI) {
      return Boolean("IFRAME" === II.nodeName && LI.getMeta(II))
    }

    function JK(II, LI) {
      return Boolean("LINK" === II.nodeName && II.nodeType === II.ELEMENT_NODE && II.getAttribute && "stylesheet" === II.getAttribute("rel") && LI.getMeta(II))
    }

    function BK(II, LI) {
      var eI, AI;
      const XI = null == (AI = null == (eI = II.ownerDocument) ? void 0 : eI.defaultView) ? void 0 : AI.frameElement;
      if (!XI || XI === LI) return {
        x: 0,
        y: 0,
        relativeScale: 1,
        absoluteScale: 1
      };
      const aI = XI.getBoundingClientRect(),
        KI = BK(XI, LI),
        SI = aI.height / XI.clientHeight;
      return {
        x: aI.x * KI.relativeScale + KI.x,
        y: aI.y * KI.relativeScale + KI.y,
        relativeScale: SI,
        absoluteScale: KI.absoluteScale * SI
      }
    }

    function hK(II) {
      return !!II && (II instanceof Ia && "shadowRoot" in II ? Boolean(II.shadowRoot) : Boolean(ba.shadowRoot(II)))
    }

    function pK(II, LI) {
      const eI = null == II ? void 0 : II[LI[0]];
      return eI ? 1 === LI.length ? eI : pK(eI.cssRules, LI.slice(1)) : null
    }

    function zK(II) {
      const LI = [...II],
        eI = LI.pop();
      return {
        positions: LI,
        index: eI
      }
    }

    function dK(II) {
      const LI = new Set,
        eI = [];
      for (let AI = II.length; AI--;) {
        const XI = II[AI];
        LI.has(XI.id) || (eI.push(XI), LI.add(XI.id))
      }
      return eI
    }
    "undefined" !== typeof window && window.Proxy && window.Reflect && (IK = new Proxy(IK, {
      get: (II, LI, eI) => ("map" === LI && console.error(oa), Reflect.get(II, LI, eI))
    }));
    class CK {
      constructor() {
        aI(this, "id", 1), aI(this, "styleIDMap", new WeakMap), aI(this, "idStyleMap", new Map)
      }
      getId(II) {
        return this.styleIDMap.get(II) ?? -1
      }
      has(II) {
        return this.styleIDMap.has(II)
      }
      add(II, LI) {
        if (this.has(II)) return this.getId(II);
        let eI;
        return eI = void 0 === LI ? this.id++ : LI, this.styleIDMap.set(II, eI), this.idStyleMap.set(eI, II), eI
      }
      getStyle(II) {
        return this.idStyleMap.get(II) || null
      }
      reset() {
        this.styleIDMap = new WeakMap, this.idStyleMap = new Map, this.id = 1
      }
      generateId() {
        return this.id++
      }
    }

    function wK(II) {
      var LI;
      let eI = null;
      return "getRootNode" in II && (null == (LI = ba.getRootNode(II)) ? void 0 : LI.nodeType) === Node.DOCUMENT_FRAGMENT_NODE && ba.host(ba.getRootNode(II)) && (eI = ba.host(ba.getRootNode(II))), eI
    }

    function mK(II) {
      let LI, eI = II;
      for (; LI = wK(eI);) eI = LI;
      return eI
    }

    function UK(II) {
      const LI = ba.ownerDocument(II);
      if (!LI) return !1;
      const eI = mK(II);
      return ba.contains(LI, eI)
    }

    function sK(II) {
      const LI = ba.ownerDocument(II);
      return !!LI && (ba.contains(LI, II) || UK(II))
    }
    Symbol.toStringTag;
    var WK = (II => (II[II.DomContentLoaded = 0] = "DomContentLoaded", II[II.Load = 1] = "Load", II[II.FullSnapshot = 2] = "FullSnapshot", II[II.IncrementalSnapshot = 3] = "IncrementalSnapshot", II[II.Meta = 4] = "Meta", II[II.Custom = 5] = "Custom", II[II.Plugin = 6] = "Plugin", II[II.Asset = 7] = "Asset", II))(WK || {}),
      FK = (II => (II[II.Mutation = 0] = "Mutation", II[II.MouseMove = 1] = "MouseMove", II[II.MouseInteraction = 2] = "MouseInteraction", II[II.Scroll = 3] = "Scroll", II[II.ViewportResize = 4] = "ViewportResize", II[II.Input = 5] = "Input", II[II.TouchMove = 6] = "TouchMove", II[II.MediaInteraction = 7] = "MediaInteraction", II[II.StyleSheetRule = 8] = "StyleSheetRule", II[II.CanvasMutation = 9] = "CanvasMutation", II[II.Font = 10] = "Font", II[II.Log = 11] = "Log", II[II.Drag = 12] = "Drag", II[II.StyleDeclaration = 13] = "StyleDeclaration", II[II.Selection = 14] = "Selection", II[II.AdoptedStyleSheet = 15] = "AdoptedStyleSheet", II[II.CustomElement = 16] = "CustomElement", II))(FK || {}),
      lK = (II => (II[II.MouseUp = 0] = "MouseUp", II[II.MouseDown = 1] = "MouseDown", II[II.Click = 2] = "Click", II[II.ContextMenu = 3] = "ContextMenu", II[II.DblClick = 4] = "DblClick", II[II.Focus = 5] = "Focus", II[II.Blur = 6] = "Blur", II[II.TouchStart = 7] = "TouchStart", II[II.TouchMove_Departed = 8] = "TouchMove_Departed", II[II.TouchEnd = 9] = "TouchEnd", II[II.TouchCancel = 10] = "TouchCancel", II))(lK || {}),
      nK = (II => (II[II.Mouse = 0] = "Mouse", II[II.Pen = 1] = "Pen", II[II.Touch = 2] = "Touch", II))(nK || {}),
      DK = (II => (II[II["2D"] = 0] = "2D", II[II.WebGL = 1] = "WebGL", II[II.WebGL2 = 2] = "WebGL2", II))(DK || {}),
      OK = (II => (II[II.Play = 0] = "Play", II[II.Pause = 1] = "Pause", II[II.Seeked = 2] = "Seeked", II[II.VolumeChange = 3] = "VolumeChange", II[II.RateChange = 4] = "RateChange", II))(OK || {}),
      MK = (II => (II.Start = "start", II.Pause = "pause", II.Resume = "resume", II.Resize = "resize", II.Finish = "finish", II.FullsnapshotRebuilded = "fullsnapshot-rebuilded", II.LoadStylesheetStart = "load-stylesheet-start", II.LoadStylesheetEnd = "load-stylesheet-end", II.SkipStart = "skip-start", II.SkipEnd = "skip-end", II.MouseInteraction = "mouse-interaction", II.EventCast = "event-cast", II.CustomEvent = "custom-event", II.Flush = "flush", II.StateChange = "state-change", II.PlayBack = "play-back", II.Destroy = "destroy", II))(MK || {}),
      NK = (II => (II[II.Document = 0] = "Document", II[II.DocumentType = 1] = "DocumentType", II[II.Element = 2] = "Element", II[II.Text = 3] = "Text", II[II.CDATA = 4] = "CDATA", II[II.Comment = 5] = "Comment", II))(NK || {});
    const ZK = (II, LI) => `${II}@${LI}`;
    class jK {
      constructor() {
        aI(this, "frozen", !1), aI(this, "locked", !1), aI(this, "texts", []), aI(this, "attributes", []), aI(this, "attributeMap", new WeakMap), aI(this, "removes", []), aI(this, "mapRemoves", []), aI(this, "movedMap", {}), aI(this, "addedSet", new Set), aI(this, "movedSet", new Set), aI(this, "droppedSet", new Set), aI(this, "removesSubTreeCache", new Set), aI(this, "mutationCb"), aI(this, "blockClass"), aI(this, "blockSelector"), aI(this, "maskTextClass"), aI(this, "maskTextSelector"), aI(this, "inlineStylesheet"), aI(this, "maskInputOptions"), aI(this, "maskTextFn"), aI(this, "maskInputFn"), aI(this, "keepIframeSrcFn"), aI(this, "recordCanvas"), aI(this, "inlineImages"), aI(this, "slimDOMOptions"), aI(this, "dataURLOptions"), aI(this, "doc"), aI(this, "mirror"), aI(this, "iframeManager"), aI(this, "stylesheetManager"), aI(this, "shadowDomManager"), aI(this, "canvasManager"), aI(this, "processedNodeManager"), aI(this, "unattachedDoc"), aI(this, "processMutations", (II => {
          II.forEach(this.processMutation), this.emit()
        })), aI(this, "emit", (() => {
          if (this.frozen || this.locked) return;
          const II = [],
            LI = new Set;
          for (; this.mapRemoves.length;) this.mirror.removeNodeFromMap(this.mapRemoves.shift());
          for (const yI of this.movedSet) {
            const II = ba.parentNode(yI);
            this.removesSubTreeCache.has(II) && !this.movedSet.has(II) || this.addedSet.add(yI)
          }
          let eI = null,
            AI = null,
            XI = -1,
            aI = null,
            KI = !1;
          const SI = new Set,
            fI = this.addedSet.values();
          let GI = fI.next();
          for (; this.addedSet.size;) {
            if (null !== eI && this.addedSet.has(ba.previousSibling(eI))) aI = eI, eI = ba.previousSibling(eI);
            else {
              for (this.addedSet.has(GI.value) || (GI = fI.next()), eI = GI.value; AI = ba.parentNode(eI), this.addedSet.has(AI);) eI = AI;
              if (SI.has(AI)) AI = null;
              else if (AI) {
                if (sK(AI) ? (KI = iK(this.droppedSet, AI) || this.removesSubTreeCache.has(AI), KI && iK(this.movedSet, eI) && (KI = !1)) : KI = !0, this.addedSet.has(ba.lastChild(AI))) eI = ba.lastChild(AI), aI = null;
                else
                  for (; aI = ba.nextSibling(eI), this.addedSet.has(aI);) eI = aI;
                if (XI = dI(AI) ? this.mirror.getId(wK(eI)) : this.mirror.getId(AI), -1 === XI && AI.nodeType === Node.DOCUMENT_FRAGMENT_NODE) {
                  const II = ba.host(AI);
                  XI = this.mirror.getId(II)
                }
              }
            }
            if (this.addedSet.delete(eI), !AI || -1 === XI) {
              SI.add(eI);
              continue
            }
            if (KI) {
              this.droppedSet.add(eI);
              continue
            }
            let uI = !1;
            if (eI.nodeType === Node.TEXT_NODE) {
              const II = AI.tagName;
              if ("TEXTAREA" === II) continue;
              "STYLE" === II && LI.has(XI) && (uI = !0)
            }
            let yI = aI ? this.mirror.getId(aI) : null;
            for (; - 2 === yI;) aI = aI && ba.nextSibling(aI), yI = aI && this.mirror.getId(aI);
            if (-1 === yI) {
              console.warn("Couldn't record new node. Couldn't find mirror id for nextSibling:", aI), eI = null;
              continue
            }
            const TI = fL(eI, {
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
              onSerialize: II => {
                cK(II, this.mirror) && this.iframeManager.addIframe(II), JK(II, this.mirror) && this.stylesheetManager.trackLinkElement(II), hK(eI) && this.shadowDomManager.addShadowRoot(ba.shadowRoot(eI), this.doc)
              },
              onIframeLoad: (II, LI) => {
                this.iframeManager.attachIframe(II, LI), this.shadowDomManager.observeAttachShadow(II)
              },
              onStylesheetLoad: (II, LI) => {
                this.stylesheetManager.attachLinkElement(II, LI)
              },
              cssCaptured: uI
            });
            TI && (II.push({
              parentId: XI,
              nextId: yI,
              node: TI
            }), LI.add(TI.id))
          }
          const uI = {
            texts: this.texts.map((II => {
              const LI = II.node,
                eI = ba.parentNode(LI);
              return eI && "TEXTAREA" === eI.tagName && this.genTextAreaValueMutation(eI), {
                id: this.mirror.getId(LI),
                value: II.value
              }
            })).filter((II => !LI.has(II.id))).filter((II => this.mirror.has(II.id))),
            attributes: this.attributes.map((II => {
              const {
                attributes: LI
              } = II;
              if ("string" === typeof LI.style) {
                const eI = JSON.stringify(II.styleDiff),
                  AI = JSON.stringify(II._unchangedStyles);
                eI.length < LI.style.length && (eI + AI).split("var(").length === LI.style.split("var(").length && (LI.style = II.styleDiff)
              }
              return {
                id: this.mirror.getId(II.node),
                attributes: LI
              }
            })).filter((II => !LI.has(II.id))).filter((II => this.mirror.has(II.id))),
            removes: this.removes,
            adds: II
          };
          (uI.texts.length || uI.attributes.length || uI.removes.length || uI.adds.length) && (this.texts = [], this.attributes = [], this.attributeMap = new WeakMap, this.removes = [], this.addedSet = new Set, this.movedSet = new Set, this.droppedSet = new Set, this.removesSubTreeCache = new Set, this.movedMap = {}, this.mutationCb(uI))
        })), aI(this, "genTextAreaValueMutation", (II => {
          let LI = this.attributeMap.get(II);
          LI || (LI = {
            node: II,
            attributes: {},
            styleDiff: {},
            _unchangedStyles: {}
          }, this.attributes.push(LI), this.attributeMap.set(II, LI));
          const eI = Array.from(ba.childNodes(II), (II => ba.textContent(II) || "")).join("");
          LI.attributes.value = WI({
            element: II,
            maskInputOptions: this.maskInputOptions,
            tagName: II.tagName,
            type: nI(II),
            value: eI,
            maskInputFn: this.maskInputFn
          })
        })), aI(this, "processMutation", (II => {
          if (!GK(II.target, this.mirror, this.slimDOMOptions)) switch (II.type) {
            case "characterData": {
              const LI = ba.textContent(II.target);
              SK(II.target, this.blockClass, this.blockSelector, !1) || LI === II.oldValue || this.texts.push({
                value: XL(II.target, this.maskTextClass, this.maskTextSelector, !0) && LI ? this.maskTextFn ? this.maskTextFn(LI, KK(II.target)) : LI.replace(/[\S]/g, "*") : LI,
                node: II.target
              });
              break
            }
            case "attributes": {
              const eI = II.target,
                AI = FI(eI.tagName);
              let XI = II.attributeName,
                aI = II.target.getAttribute(XI);
              if ("value" === XI) {
                const II = nI(eI);
                aI = WI({
                  element: eI,
                  maskInputOptions: this.maskInputOptions,
                  tagName: eI.tagName,
                  type: II,
                  value: aI,
                  maskInputFn: this.maskInputFn
                })
              }
              if (SK(II.target, this.blockClass, this.blockSelector, !1) || aI === II.oldValue) return;
              let KI = this.attributeMap.get(II.target);
              if ("iframe" === AI && "src" === XI && !this.keepIframeSrcFn(aI)) {
                if (eI.contentDocument) return;
                XI = "rr_src"
              }
              if (KI || (KI = {
                  node: II.target,
                  attributes: {},
                  styleDiff: {},
                  _unchangedStyles: {}
                }, this.attributes.push(KI), this.attributeMap.set(II.target, KI)), "type" === XI && "input" === AI && "password" === (II.oldValue || "").toLowerCase() && eI.setAttribute("data-rr-is-password", "true"), !eL(AI, XI))
                if (KI.attributes[XI] = LL(this.doc, AI, FI(XI), aI), "style" === XI) {
                  if (!this.unattachedDoc) try {
                    this.unattachedDoc = document.implementation.createHTMLDocument()
                  } catch (LI) {
                    this.unattachedDoc = this.doc
                  }
                  const AI = this.unattachedDoc.createElement("span");
                  II.oldValue && AI.setAttribute("style", II.oldValue);
                  for (const II of Array.from(eI.style)) {
                    const LI = eI.style.getPropertyValue(II),
                      XI = eI.style.getPropertyPriority(II);
                    LI !== AI.style.getPropertyValue(II) || XI !== AI.style.getPropertyPriority(II) ? KI.styleDiff[II] = "" === XI ? LI : [LI, XI] : KI._unchangedStyles[II] = [LI, XI]
                  }
                  for (const II of Array.from(AI.style)) "" === eI.style.getPropertyValue(II) && (KI.styleDiff[II] = !1)
                } else "open" === XI && "DIALOG" === eI.tagName && (eI.matches("dialog:modal") ? KI.attributes.rr_open_mode = "modal" : KI.attributes.rr_open_mode = "non-modal");
              break
            }
            case "childList":
              if (SK(II.target, this.blockClass, this.blockSelector, !0)) return;
              if ("TEXTAREA" === II.target.tagName) return void this.genTextAreaValueMutation(II.target);
              II.addedNodes.forEach((LI => this.genAdds(LI, II.target))), II.removedNodes.forEach((LI => {
                const eI = this.mirror.getId(LI),
                  AI = dI(II.target) ? this.mirror.getId(ba.host(II.target)) : this.mirror.getId(II.target);
                SK(II.target, this.blockClass, this.blockSelector, !1) || GK(LI, this.mirror, this.slimDOMOptions) || !fK(LI, this.mirror) || (this.addedSet.has(LI) ? (QK(this.addedSet, LI), this.droppedSet.add(LI)) : this.addedSet.has(II.target) && -1 === eI || uK(II.target, this.mirror) || (this.movedSet.has(LI) && this.movedMap[ZK(eI, AI)] ? QK(this.movedSet, LI) : (this.removes.push({
                  parentId: AI,
                  id: eI,
                  isShadow: !(!dI(II.target) || !CI(II.target)) || void 0
                }), function(II, LI) {
                  const eI = [II];
                  for (; eI.length;) {
                    const II = eI.pop();
                    LI.has(II) || (LI.add(II), ba.childNodes(II).forEach((II => eI.push(II))))
                  }
                }(LI, this.removesSubTreeCache))), this.mapRemoves.push(LI))
              }))
          }
        })), aI(this, "genAdds", ((II, LI) => {
          if (!this.processedNodeManager.inOtherBuffer(II, this) && !this.addedSet.has(II) && !this.movedSet.has(II)) {
            if (this.mirror.hasNode(II)) {
              if (GK(II, this.mirror, this.slimDOMOptions)) return;
              this.movedSet.add(II);
              let eI = null;
              LI && this.mirror.hasNode(LI) && (eI = this.mirror.getId(LI)), eI && -1 !== eI && (this.movedMap[ZK(this.mirror.getId(II), eI)] = !0)
            } else this.addedSet.add(II), this.droppedSet.delete(II);
            SK(II, this.blockClass, this.blockSelector, !1) || (ba.childNodes(II).forEach((II => this.genAdds(II))), hK(II) && ba.childNodes(ba.shadowRoot(II)).forEach((LI => {
              this.processedNodeManager.add(LI, this), this.genAdds(LI, II)
            })))
          }
        }))
      }
      init(II) {
        ["mutationCb", "blockClass", "blockSelector", "maskTextClass", "maskTextSelector", "inlineStylesheet", "maskInputOptions", "maskTextFn", "maskInputFn", "keepIframeSrcFn", "recordCanvas", "inlineImages", "slimDOMOptions", "dataURLOptions", "doc", "mirror", "iframeManager", "stylesheetManager", "shadowDomManager", "canvasManager", "processedNodeManager"].forEach((LI => {
          this[LI] = II[LI]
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

    function QK(II, LI) {
      II.delete(LI), ba.childNodes(LI).forEach((LI => QK(II, LI)))
    }

    function iK(II, LI) {
      return 0 !== II.size && VK(II, LI)
    }

    function VK(II, LI) {
      if (II.has(LI)) return !0;
      const eI = ba.parentNode(LI);
      return !!eI && VK(II, eI)
    }
    let EK;
    const xK = II => {
        if (!EK) return II;
        return function() {
          try {
            return II(...arguments)
          } catch (LI) {
            if (EK && !0 === EK(LI)) return;
            throw LI
          }
        }
      },
      YK = [];

    function rK(II) {
      try {
        if ("composedPath" in II) {
          const LI = II.composedPath();
          if (LI.length) return LI[0]
        } else if ("path" in II && II.path.length) return II.path[0]
      } catch {}
      return II && II.target
    }

    function RK(II, LI) {
      const eI = new jK;
      YK.push(eI), eI.init(II);
      const [AI, XI] = ta(), aI = new AI(xK(eI.processMutations.bind(eI)));
      return aI.observe(LI, {
        attributes: !0,
        attributeOldValue: !0,
        characterData: !0,
        characterDataOldValue: !0,
        childList: !0,
        subtree: !0
      }), [aI, XI]
    }

    function qK(II) {
      let {
        mouseInteractionCb: LI,
        doc: eI,
        mirror: AI,
        blockClass: XI,
        blockSelector: aI,
        sampling: KI
      } = II;
      if (!1 === KI.mouseInteraction) return () => {};
      const SI = !0 === KI.mouseInteraction || void 0 === KI.mouseInteraction ? {} : KI.mouseInteraction,
        fI = [];
      let GI = null;
      return Object.keys(lK).filter((II => Number.isNaN(Number(II)) && !II.endsWith("_Departed") && !1 !== SI[II])).forEach((II => {
        let KI = FI(II);
        const SI = (II => eI => {
          const KI = rK(eI);
          if (SK(KI, XI, aI, !0)) return;
          let SI = null,
            fI = II;
          if ("pointerType" in eI) {
            switch (eI.pointerType) {
              case "mouse":
                SI = nK.Mouse;
                break;
              case "touch":
                SI = nK.Touch;
                break;
              case "pen":
                SI = nK.Pen
            }
            SI === nK.Touch ? lK[II] === lK.MouseDown ? fI = "TouchStart" : lK[II] === lK.MouseUp && (fI = "TouchEnd") : nK.Pen
          } else yK(eI) && (SI = nK.Touch);
          null !== SI ? (GI = SI, (fI.startsWith("Touch") && SI === nK.Touch || fI.startsWith("Mouse") && SI === nK.Mouse) && (SI = null)) : lK[II] === lK.Click && (SI = GI, GI = null);
          const uI = yK(eI) ? eI.changedTouches[0] : eI;
          if (!uI) return;
          const yI = AI.getId(KI),
            {
              clientX: TI,
              clientY: HI
            } = uI;
          xK(LI)({
            type: lK[fI],
            id: yI,
            x: TI,
            y: HI,
            ...null !== SI && {
              pointerType: SI
            }
          })
        })(II);
        if (window.PointerEvent) switch (lK[II]) {
          case lK.MouseDown:
          case lK.MouseUp:
            KI = KI.replace("mouse", "pointer");
            break;
          case lK.TouchStart:
          case lK.TouchEnd:
            return
        }
        fI.push(ka(KI, SI, eI))
      })), xK((() => {
        fI.forEach((II => II()))
      }))
    }

    function tK(II) {
      let {
        scrollCb: LI,
        doc: eI,
        mirror: AI,
        blockClass: XI,
        blockSelector: aI,
        sampling: KI
      } = II;
      const SI = xK(LK(xK((II => {
        const KI = rK(II);
        if (!KI || SK(KI, XI, aI, !0)) return;
        const SI = AI.getId(KI);
        if (KI === eI && eI.defaultView) {
          const II = AK(eI.defaultView);
          LI({
            id: SI,
            x: II.left,
            y: II.top
          })
        } else LI({
          id: SI,
          x: KI.scrollLeft,
          y: KI.scrollTop
        })
      })), KI.scroll || 100));
      return ka("scroll", SI, eI)
    }
    const gK = ["INPUT", "TEXTAREA", "SELECT"],
      PK = new WeakMap;

    function bK(II) {
      return function II(LI, eI) {
        if (LS("CSSGroupingRule") && LI.parentRule instanceof CSSGroupingRule || LS("CSSMediaRule") && LI.parentRule instanceof CSSMediaRule || LS("CSSSupportsRule") && LI.parentRule instanceof CSSSupportsRule || LS("CSSConditionRule") && LI.parentRule instanceof CSSConditionRule) {
          const AI = Array.from(LI.parentRule.cssRules).indexOf(LI);
          return eI.unshift(AI), II(LI.parentRule, eI)
        }
        if (LI.parentStyleSheet) {
          const II = Array.from(LI.parentStyleSheet.cssRules).indexOf(LI);
          eI.unshift(II)
        }
        return eI
      }(II, [])
    }

    function kK(II, LI, eI) {
      let AI, XI;
      return II ? (II.ownerNode ? AI = LI.getId(II.ownerNode) : XI = eI.getId(II), {
        styleId: XI,
        id: AI
      }) : {}
    }

    function oK(II, LI) {
      let {
        mirror: eI,
        stylesheetManager: AI
      } = II;
      var XI, aI, KI;
      let SI = null;
      SI = "#document" === LI.nodeName ? eI.getId(LI) : eI.getId(ba.host(LI));
      const fI = "#document" === LI.nodeName ? null == (XI = LI.defaultView) ? void 0 : XI.Document : null == (KI = null == (aI = LI.ownerDocument) ? void 0 : aI.defaultView) ? void 0 : KI.ShadowRoot,
        GI = (null == fI ? void 0 : fI.prototype) ? Object.getOwnPropertyDescriptor(null == fI ? void 0 : fI.prototype, "adoptedStyleSheets") : void 0;
      return null !== SI && -1 !== SI && fI && GI ? (Object.defineProperty(LI, "adoptedStyleSheets", {
        configurable: GI.configurable,
        enumerable: GI.enumerable,
        get() {
          var II;
          return null == (II = GI.get) ? void 0 : II.call(this)
        },
        set(II) {
          var LI;
          const eI = null == (LI = GI.set) ? void 0 : LI.call(this, II);
          if (null !== SI && -1 !== SI) try {
            AI.adoptStyleSheets(II, SI)
          } catch (XI) {}
          return eI
        }
      }), xK((() => {
        Object.defineProperty(LI, "adoptedStyleSheets", {
          configurable: GI.configurable,
          enumerable: GI.enumerable,
          get: GI.get,
          set: GI.set
        })
      }))) : () => {}
    }

    function IS(II) {
      let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const eI = II.doc.defaultView;
      if (!eI) return () => {};
      let AI;
      ! function(II, LI) {
        const {
          mutationCb: eI,
          mousemoveCb: AI,
          mouseInteractionCb: XI,
          scrollCb: aI,
          viewportResizeCb: KI,
          inputCb: SI,
          mediaInteractionCb: fI,
          styleSheetRuleCb: GI,
          styleDeclarationCb: uI,
          canvasMutationCb: yI,
          fontCb: TI,
          selectionCb: HI,
          customElementCb: vI
        } = II;
        II.mutationCb = function() {
          LI.mutation && LI.mutation(...arguments), eI(...arguments)
        }, II.mousemoveCb = function() {
          LI.mousemove && LI.mousemove(...arguments), AI(...arguments)
        }, II.mouseInteractionCb = function() {
          LI.mouseInteraction && LI.mouseInteraction(...arguments), XI(...arguments)
        }, II.scrollCb = function() {
          LI.scroll && LI.scroll(...arguments), aI(...arguments)
        }, II.viewportResizeCb = function() {
          LI.viewportResize && LI.viewportResize(...arguments), KI(...arguments)
        }, II.inputCb = function() {
          LI.input && LI.input(...arguments), SI(...arguments)
        }, II.mediaInteractionCb = function() {
          LI.mediaInteaction && LI.mediaInteaction(...arguments), fI(...arguments)
        }, II.styleSheetRuleCb = function() {
          LI.styleSheetRule && LI.styleSheetRule(...arguments), GI(...arguments)
        }, II.styleDeclarationCb = function() {
          LI.styleDeclaration && LI.styleDeclaration(...arguments), uI(...arguments)
        }, II.canvasMutationCb = function() {
          LI.canvasMutation && LI.canvasMutation(...arguments), yI(...arguments)
        }, II.fontCb = function() {
          LI.font && LI.font(...arguments), TI(...arguments)
        }, II.selectionCb = function() {
          LI.selection && LI.selection(...arguments), HI(...arguments)
        }, II.customElementCb = function() {
          LI.customElement && LI.customElement(...arguments), vI(...arguments)
        }
      }(II, LI);
      let XI = () => {};
      II.recordDOM && ([AI, XI] = RK(II, II.doc));
      const aI = function(II) {
          let {
            mousemoveCb: LI,
            sampling: eI,
            doc: AI,
            mirror: XI
          } = II;
          if (!1 === eI.mousemove) return () => {};
          const aI = "number" === typeof eI.mousemove ? eI.mousemove : 50,
            KI = "number" === typeof eI.mousemoveCallback ? eI.mousemoveCallback : 500;
          let SI, fI = [];
          const GI = LK(xK((II => {
              const eI = Date.now() - SI;
              LI(fI.map((II => (II.timeOffset -= eI, II))), II), fI = [], SI = null
            })), KI),
            uI = xK(LK(xK((II => {
              const LI = rK(II),
                {
                  clientX: eI,
                  clientY: AI
                } = yK(II) ? II.changedTouches[0] : II;
              SI || (SI = ga()), fI.push({
                x: eI,
                y: AI,
                id: XI.getId(LI),
                timeOffset: ga() - SI
              }), GI("undefined" !== typeof DragEvent && II instanceof DragEvent ? FK.Drag : II instanceof MouseEvent ? FK.MouseMove : FK.TouchMove)
            })), aI, {
              trailing: !1
            })),
            yI = [ka("mousemove", uI, AI), ka("touchmove", uI, AI), ka("drag", uI, AI)];
          return xK((() => {
            yI.forEach((II => II()))
          }))
        }(II),
        KI = qK(II),
        SI = tK(II),
        fI = function(II, LI) {
          let {
            viewportResizeCb: eI
          } = II, {
            win: AI
          } = LI, XI = -1, aI = -1;
          return ka("resize", xK(LK(xK((() => {
            const II = XK(),
              LI = aK();
            XI === II && aI === LI || (eI({
              width: Number(LI),
              height: Number(II)
            }), XI = II, aI = LI)
          })), 200)), AI)
        }(II, {
          win: eI
        }),
        GI = function(II) {
          let {
            inputCb: LI,
            doc: eI,
            mirror: AI,
            blockClass: XI,
            blockSelector: aI,
            ignoreClass: KI,
            ignoreSelector: SI,
            maskInputOptions: fI,
            maskInputFn: GI,
            sampling: uI,
            userTriggeredOnInput: yI
          } = II;

          function TI(II) {
            let LI = rK(II);
            const AI = II.isTrusted,
              uI = LI && LI.tagName;
            if (LI && "OPTION" === uI && (LI = ba.parentElement(LI)), !LI || !uI || gK.indexOf(uI) < 0 || SK(LI, XI, aI, !0)) return;
            if (LI.classList.contains(KI) || SI && LI.matches(SI)) return;
            let TI = LI.value,
              vI = !1;
            const cI = nI(LI) || "";
            "radio" === cI || "checkbox" === cI ? vI = LI.checked : (fI[uI.toLowerCase()] || fI[cI]) && (TI = WI({
              element: LI,
              maskInputOptions: fI,
              tagName: uI,
              type: cI,
              value: TI,
              maskInputFn: GI
            })), HI(LI, yI ? {
              text: TI,
              isChecked: vI,
              userTriggered: AI
            } : {
              text: TI,
              isChecked: vI
            });
            const JI = LI.name;
            "radio" === cI && JI && vI && eI.querySelectorAll(`input[type="radio"][name="${JI}"]`).forEach((II => {
              if (II !== LI) {
                const LI = II.value;
                HI(II, yI ? {
                  text: LI,
                  isChecked: !vI,
                  userTriggered: !1
                } : {
                  text: LI,
                  isChecked: !vI
                })
              }
            }))
          }

          function HI(II, eI) {
            const XI = PK.get(II);
            if (!XI || XI.text !== eI.text || XI.isChecked !== eI.isChecked) {
              PK.set(II, eI);
              const XI = AI.getId(II);
              xK(LI)({
                ...eI,
                id: XI
              })
            }
          }
          const vI = ("last" === uI.input ? ["change"] : ["input", "change"]).map((II => ka(II, xK(TI), eI))),
            cI = eI.defaultView;
          if (!cI) return () => {
            vI.forEach((II => II()))
          };
          const JI = cI.Object.getOwnPropertyDescriptor(cI.HTMLInputElement.prototype, "value"),
            BI = [
              [cI.HTMLInputElement.prototype, "value"],
              [cI.HTMLInputElement.prototype, "checked"],
              [cI.HTMLSelectElement.prototype, "value"],
              [cI.HTMLTextAreaElement.prototype, "value"],
              [cI.HTMLSelectElement.prototype, "selectedIndex"],
              [cI.HTMLOptionElement.prototype, "selected"]
            ];
          return JI && JI.set && vI.push(...BI.map((II => eK(II[0], II[1], {
            set() {
              xK(TI)({
                target: this,
                isTrusted: !1
              })
            }
          }, !1, cI)))), xK((() => {
            vI.forEach((II => II()))
          }))
        }(II),
        uI = function(II) {
          let {
            mediaInteractionCb: LI,
            blockClass: eI,
            blockSelector: AI,
            mirror: XI,
            sampling: aI,
            doc: KI
          } = II;
          const SI = xK((II => LK(xK((aI => {
              const KI = rK(aI);
              if (!KI || SK(KI, eI, AI, !0)) return;
              const {
                currentTime: SI,
                volume: fI,
                muted: GI,
                playbackRate: uI,
                loop: yI
              } = KI;
              LI({
                type: II,
                id: XI.getId(KI),
                currentTime: SI,
                volume: fI,
                muted: GI,
                playbackRate: uI,
                loop: yI
              })
            })), aI.media || 500))),
            fI = [ka("play", SI(OK.Play), KI), ka("pause", SI(OK.Pause), KI), ka("seeked", SI(OK.Seeked), KI), ka("volumechange", SI(OK.VolumeChange), KI), ka("ratechange", SI(OK.RateChange), KI)];
          return xK((() => {
            fI.forEach((II => II()))
          }))
        }(II);
      let yI = () => {},
        TI = () => {},
        HI = () => {},
        vI = () => {};
      II.recordDOM && (yI = function(II, LI) {
        let {
          styleSheetRuleCb: eI,
          mirror: AI,
          stylesheetManager: XI
        } = II, {
          win: aI
        } = LI;
        if (!aI.CSSStyleSheet || !aI.CSSStyleSheet.prototype) return () => {};
        const KI = aI.CSSStyleSheet.prototype.insertRule;
        aI.CSSStyleSheet.prototype.insertRule = new Proxy(KI, {
          apply: xK(((II, LI, aI) => {
            const [KI, SI] = aI, {
              id: fI,
              styleId: GI
            } = kK(LI, AI, XI.styleMirror);
            return (fI && -1 !== fI || GI && -1 !== GI) && eI({
              id: fI,
              styleId: GI,
              adds: [{
                rule: KI,
                index: SI
              }]
            }), II.apply(LI, aI)
          }))
        }), aI.CSSStyleSheet.prototype.addRule = function(II, LI) {
          let eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.cssRules.length;
          const AI = `${II} { ${LI} }`;
          return aI.CSSStyleSheet.prototype.insertRule.apply(this, [AI, eI])
        };
        const SI = aI.CSSStyleSheet.prototype.deleteRule;
        let fI, GI;
        aI.CSSStyleSheet.prototype.deleteRule = new Proxy(SI, {
          apply: xK(((II, LI, aI) => {
            const [KI] = aI, {
              id: SI,
              styleId: fI
            } = kK(LI, AI, XI.styleMirror);
            return (SI && -1 !== SI || fI && -1 !== fI) && eI({
              id: SI,
              styleId: fI,
              removes: [{
                index: KI
              }]
            }), II.apply(LI, aI)
          }))
        }), aI.CSSStyleSheet.prototype.removeRule = function(II) {
          return aI.CSSStyleSheet.prototype.deleteRule.apply(this, [II])
        }, aI.CSSStyleSheet.prototype.replace && (fI = aI.CSSStyleSheet.prototype.replace, aI.CSSStyleSheet.prototype.replace = new Proxy(fI, {
          apply: xK(((II, LI, aI) => {
            const [KI] = aI, {
              id: SI,
              styleId: fI
            } = kK(LI, AI, XI.styleMirror);
            return (SI && -1 !== SI || fI && -1 !== fI) && eI({
              id: SI,
              styleId: fI,
              replace: KI
            }), II.apply(LI, aI)
          }))
        })), aI.CSSStyleSheet.prototype.replaceSync && (GI = aI.CSSStyleSheet.prototype.replaceSync, aI.CSSStyleSheet.prototype.replaceSync = new Proxy(GI, {
          apply: xK(((II, LI, aI) => {
            const [KI] = aI, {
              id: SI,
              styleId: fI
            } = kK(LI, AI, XI.styleMirror);
            return (SI && -1 !== SI || fI && -1 !== fI) && eI({
              id: SI,
              styleId: fI,
              replaceSync: KI
            }), II.apply(LI, aI)
          }))
        }));
        const uI = {};
        eS("CSSGroupingRule") ? uI.CSSGroupingRule = aI.CSSGroupingRule : (eS("CSSMediaRule") && (uI.CSSMediaRule = aI.CSSMediaRule), eS("CSSConditionRule") && (uI.CSSConditionRule = aI.CSSConditionRule), eS("CSSSupportsRule") && (uI.CSSSupportsRule = aI.CSSSupportsRule));
        const yI = {};
        return Object.entries(uI).forEach((II => {
          let [LI, aI] = II;
          yI[LI] = {
            insertRule: aI.prototype.insertRule,
            deleteRule: aI.prototype.deleteRule
          }, aI.prototype.insertRule = new Proxy(yI[LI].insertRule, {
            apply: xK(((II, LI, aI) => {
              const [KI, SI] = aI, {
                id: fI,
                styleId: GI
              } = kK(LI.parentStyleSheet, AI, XI.styleMirror);
              return (fI && -1 !== fI || GI && -1 !== GI) && eI({
                id: fI,
                styleId: GI,
                adds: [{
                  rule: KI,
                  index: [...bK(LI), SI || 0]
                }]
              }), II.apply(LI, aI)
            }))
          }), aI.prototype.deleteRule = new Proxy(yI[LI].deleteRule, {
            apply: xK(((II, LI, aI) => {
              const [KI] = aI, {
                id: SI,
                styleId: fI
              } = kK(LI.parentStyleSheet, AI, XI.styleMirror);
              return (SI && -1 !== SI || fI && -1 !== fI) && eI({
                id: SI,
                styleId: fI,
                removes: [{
                  index: [...bK(LI), KI]
                }]
              }), II.apply(LI, aI)
            }))
          })
        })), xK((() => {
          aI.CSSStyleSheet.prototype.insertRule = KI, aI.CSSStyleSheet.prototype.deleteRule = SI, fI && (aI.CSSStyleSheet.prototype.replace = fI), GI && (aI.CSSStyleSheet.prototype.replaceSync = GI), Object.entries(uI).forEach((II => {
            let [LI, eI] = II;
            eI.prototype.insertRule = yI[LI].insertRule, eI.prototype.deleteRule = yI[LI].deleteRule
          }))
        }))
      }(II, {
        win: eI
      }), TI = oK(II, II.doc), HI = function(II, LI) {
        let {
          styleDeclarationCb: eI,
          mirror: AI,
          ignoreCSSAttributes: XI,
          stylesheetManager: aI
        } = II, {
          win: KI
        } = LI;
        const SI = KI.CSSStyleDeclaration.prototype.setProperty;
        KI.CSSStyleDeclaration.prototype.setProperty = new Proxy(SI, {
          apply: xK(((II, LI, KI) => {
            var fI;
            const [GI, uI, yI] = KI;
            if (XI.has(GI)) return SI.apply(LI, [GI, uI, yI]);
            const {
              id: TI,
              styleId: HI
            } = kK(null == (fI = LI.parentRule) ? void 0 : fI.parentStyleSheet, AI, aI.styleMirror);
            return (TI && -1 !== TI || HI && -1 !== HI) && eI({
              id: TI,
              styleId: HI,
              set: {
                property: GI,
                value: uI,
                priority: yI
              },
              index: bK(LI.parentRule)
            }), II.apply(LI, KI)
          }))
        });
        const fI = KI.CSSStyleDeclaration.prototype.removeProperty;
        return KI.CSSStyleDeclaration.prototype.removeProperty = new Proxy(fI, {
          apply: xK(((II, LI, KI) => {
            var SI;
            const [GI] = KI;
            if (XI.has(GI)) return fI.apply(LI, [GI]);
            const {
              id: uI,
              styleId: yI
            } = kK(null == (SI = LI.parentRule) ? void 0 : SI.parentStyleSheet, AI, aI.styleMirror);
            return (uI && -1 !== uI || yI && -1 !== yI) && eI({
              id: uI,
              styleId: yI,
              remove: {
                property: GI
              },
              index: bK(LI.parentRule)
            }), II.apply(LI, KI)
          }))
        }), xK((() => {
          KI.CSSStyleDeclaration.prototype.setProperty = SI, KI.CSSStyleDeclaration.prototype.removeProperty = fI
        }))
      }(II, {
        win: eI
      }), II.collectFonts && (vI = function(II) {
        let {
          fontCb: LI,
          doc: eI
        } = II;
        const AI = eI.defaultView;
        if (!AI) return () => {};
        const XI = [],
          aI = new WeakMap,
          KI = AI.FontFace;
        AI.FontFace = function(II, LI, eI) {
          const AI = new KI(II, LI, eI);
          return aI.set(AI, {
            family: II,
            buffer: "string" !== typeof LI,
            descriptors: eI,
            fontSource: "string" === typeof LI ? LI : JSON.stringify(Array.from(new Uint8Array(LI)))
          }), AI
        };
        const SI = Pa(eI.fonts, "add", (function(II) {
          return function(eI) {
            return setTimeout(xK((() => {
              const II = aI.get(eI);
              II && (LI(II), aI.delete(eI))
            })), 0), II.apply(this, [eI])
          }
        }));
        return XI.push((() => {
          AI.FontFace = KI
        })), XI.push(SI), xK((() => {
          XI.forEach((II => II()))
        }))
      }(II)));
      const cI = function(II) {
          const {
            doc: LI,
            mirror: eI,
            blockClass: AI,
            blockSelector: XI,
            selectionCb: aI
          } = II;
          let KI = !0;
          const SI = xK((() => {
            const II = LI.getSelection();
            if (!II || KI && (null == II ? void 0 : II.isCollapsed)) return;
            KI = II.isCollapsed || !1;
            const SI = [],
              fI = II.rangeCount || 0;
            for (let LI = 0; LI < fI; LI++) {
              const aI = II.getRangeAt(LI),
                {
                  startContainer: KI,
                  startOffset: fI,
                  endContainer: GI,
                  endOffset: uI
                } = aI;
              SK(KI, AI, XI, !0) || SK(GI, AI, XI, !0) || SI.push({
                start: eI.getId(KI),
                startOffset: fI,
                end: eI.getId(GI),
                endOffset: uI
              })
            }
            aI({
              cT: SI
            })
          }));
          return SI(), ka("selectionchange", SI)
        }(II),
        JI = function(II) {
          let {
            doc: LI,
            customElementCb: eI
          } = II;
          const AI = LI.defaultView;
          return AI && AI.customElements ? Pa(AI.customElements, "define", (function(II) {
            return function(LI, AI, XI) {
              try {
                eI({
                  define: {
                    name: LI
                  }
                })
              } catch (aI) {
                console.warn(`Custom element callback failed for ${LI}`)
              }
              return II.apply(this, [LI, AI, XI])
            }
          })) : () => {}
        }(II),
        BI = [];
      for (const hI of II.plugins) BI.push(hI.observer(hI.callback, eI, hI.options));
      return xK((() => {
        YK.forEach((II => II.reset())), null == AI || AI.disconnect(), XI(), aI(), KI(), SI(), fI(), GI(), uI(), yI(), TI(), HI(), vI(), cI(), JI(), BI.forEach((II => II()))
      }))
    }

    function LS(II) {
      return "undefined" !== typeof window[II]
    }

    function eS(II) {
      return Boolean("undefined" !== typeof window[II] && window[II].prototype && "insertRule" in window[II].prototype && "deleteRule" in window[II].prototype)
    }
    class AS {
      constructor(II) {
        aI(this, "iframeIdToRemoteIdMap", new WeakMap), aI(this, "iframeRemoteIdToIdMap", new WeakMap), this.generateIdFn = II
      }
      getId(II, LI, eI, AI) {
        const XI = eI || this.getIdToRemoteIdMap(II),
          aI = AI || this.getRemoteIdToIdMap(II);
        let KI = XI.get(LI);
        return KI || (KI = this.generateIdFn(), XI.set(LI, KI), aI.set(KI, LI)), KI
      }
      getIds(II, LI) {
        const eI = this.getIdToRemoteIdMap(II),
          AI = this.getRemoteIdToIdMap(II);
        return LI.map((LI => this.getId(II, LI, eI, AI)))
      }
      getRemoteId(II, LI, eI) {
        const AI = eI || this.getRemoteIdToIdMap(II);
        if ("number" !== typeof LI) return LI;
        const XI = AI.get(LI);
        return XI || -1
      }
      getRemoteIds(II, LI) {
        const eI = this.getRemoteIdToIdMap(II);
        return LI.map((LI => this.getRemoteId(II, LI, eI)))
      }
      reset(II) {
        if (!II) return this.iframeIdToRemoteIdMap = new WeakMap, void(this.iframeRemoteIdToIdMap = new WeakMap);
        this.iframeIdToRemoteIdMap.delete(II), this.iframeRemoteIdToIdMap.delete(II)
      }
      getIdToRemoteIdMap(II) {
        let LI = this.iframeIdToRemoteIdMap.get(II);
        return LI || (LI = new Map, this.iframeIdToRemoteIdMap.set(II, LI)), LI
      }
      getRemoteIdToIdMap(II) {
        let LI = this.iframeRemoteIdToIdMap.get(II);
        return LI || (LI = new Map, this.iframeRemoteIdToIdMap.set(II, LI)), LI
      }
    }
    class XS {
      constructor(II) {
        aI(this, "iframes", new WeakMap), aI(this, "crossOriginIframeMap", new WeakMap), aI(this, "crossOriginIframeMirror", new AS(RI)), aI(this, "crossOriginIframeStyleMirror"), aI(this, "crossOriginIframeRootIdMap", new WeakMap), aI(this, "mirror"), aI(this, "mutationCb"), aI(this, "wrappedEmit"), aI(this, "loadListener"), aI(this, "stylesheetManager"), aI(this, "recordCrossOriginIframes"), this.mutationCb = II.mutationCb, this.wrappedEmit = II.wrappedEmit, this.stylesheetManager = II.stylesheetManager, this.recordCrossOriginIframes = II.recordCrossOriginIframes, this.crossOriginIframeStyleMirror = new AS(this.stylesheetManager.styleMirror.generateId.bind(this.stylesheetManager.styleMirror)), this.mirror = II.mirror, this.recordCrossOriginIframes && window.addEventListener("message", this.handleMessage.bind(this))
      }
      addIframe(II) {
        this.iframes.set(II, !0), II.contentWindow && this.crossOriginIframeMap.set(II.contentWindow, II)
      }
      addLoadListener(II) {
        this.loadListener = II
      }
      attachIframe(II, LI) {
        var eI, AI;
        this.mutationCb({
          adds: [{
            parentId: this.mirror.getId(II),
            nextId: null,
            node: LI
          }],
          removes: [],
          texts: [],
          attributes: [],
          isAttachIframe: !0
        }), this.recordCrossOriginIframes && (null == (eI = II.contentWindow) || eI.addEventListener("message", this.handleMessage.bind(this))), null == (AI = this.loadListener) || AI.call(this, II), II.contentDocument && II.contentDocument.adoptedStyleSheets && II.contentDocument.adoptedStyleSheets.length > 0 && this.stylesheetManager.adoptStyleSheets(II.contentDocument.adoptedStyleSheets, this.mirror.getId(II.contentDocument))
      }
      handleMessage(II) {
        const LI = II;
        if ("rrweb" !== LI.data.type || LI.origin !== LI.data.origin) return;
        if (!II.source) return;
        const eI = this.crossOriginIframeMap.get(II.source);
        if (!eI) return;
        const AI = this.transformCrossOriginEvent(eI, LI.data.event);
        AI && this.wrappedEmit(AI, LI.data.isCheckout)
      }
      transformCrossOriginEvent(II, LI) {
        var eI;
        switch (LI.type) {
          case WK.FullSnapshot: {
            this.crossOriginIframeMirror.reset(II), this.crossOriginIframeStyleMirror.reset(II), this.replaceIdOnNode(LI.data.node, II);
            const eI = LI.data.node.id;
            return this.crossOriginIframeRootIdMap.set(II, eI), this.patchRootIdOnNode(LI.data.node, eI), {
              timestamp: LI.timestamp,
              type: WK.IncrementalSnapshot,
              data: {
                source: FK.Mutation,
                adds: [{
                  parentId: this.mirror.getId(II),
                  nextId: null,
                  node: LI.data.node
                }],
                removes: [],
                texts: [],
                attributes: [],
                isAttachIframe: !0
              }
            }
          }
          case WK.Meta:
          case WK.Load:
          case WK.DomContentLoaded:
            return !1;
          case WK.Plugin:
            return LI;
          case WK.Custom:
            return this.replaceIds(LI.data.payload, II, ["id", "parentId", "previousId", "nextId"]), LI;
          case WK.IncrementalSnapshot:
            switch (LI.data.source) {
              case FK.Mutation:
                return LI.data.adds.forEach((LI => {
                  this.replaceIds(LI, II, ["parentId", "nextId", "previousId"]), this.replaceIdOnNode(LI.node, II);
                  const eI = this.crossOriginIframeRootIdMap.get(II);
                  eI && this.patchRootIdOnNode(LI.node, eI)
                })), LI.data.removes.forEach((LI => {
                  this.replaceIds(LI, II, ["parentId", "id"])
                })), LI.data.attributes.forEach((LI => {
                  this.replaceIds(LI, II, ["id"])
                })), LI.data.texts.forEach((LI => {
                  this.replaceIds(LI, II, ["id"])
                })), LI;
              case FK.Drag:
              case FK.TouchMove:
              case FK.MouseMove:
                return LI.data.positions.forEach((LI => {
                  this.replaceIds(LI, II, ["id"])
                })), LI;
              case FK.ViewportResize:
                return !1;
              case FK.MediaInteraction:
              case FK.MouseInteraction:
              case FK.Scroll:
              case FK.CanvasMutation:
              case FK.Input:
                return this.replaceIds(LI.data, II, ["id"]), LI;
              case FK.StyleSheetRule:
              case FK.StyleDeclaration:
                return this.replaceIds(LI.data, II, ["id"]), this.replaceStyleIds(LI.data, II, ["styleId"]), LI;
              case FK.Font:
                return LI;
              case FK.Selection:
                return LI.data.cT.forEach((LI => {
                  this.replaceIds(LI, II, ["start", "end"])
                })), LI;
              case FK.AdoptedStyleSheet:
                return this.replaceIds(LI.data, II, ["id"]), this.replaceStyleIds(LI.data, II, ["styleIds"]), null == (eI = LI.data.styles) || eI.forEach((LI => {
                  this.replaceStyleIds(LI, II, ["styleId"])
                })), LI
            }
        }
        return !1
      }
      replace(II, LI, eI, AI) {
        for (const XI of AI)(Array.isArray(LI[XI]) || "number" === typeof LI[XI]) && (Array.isArray(LI[XI]) ? LI[XI] = II.getIds(eI, LI[XI]) : LI[XI] = II.getId(eI, LI[XI]));
        return LI
      }
      replaceIds(II, LI, eI) {
        return this.replace(this.crossOriginIframeMirror, II, LI, eI)
      }
      replaceStyleIds(II, LI, eI) {
        return this.replace(this.crossOriginIframeStyleMirror, II, LI, eI)
      }
      replaceIdOnNode(II, LI) {
        this.replaceIds(II, LI, ["id", "rootId"]), "childNodes" in II && II.childNodes.forEach((II => {
          this.replaceIdOnNode(II, LI)
        }))
      }
      patchRootIdOnNode(II, LI) {
        II.type === NK.Document || II.rootId || (II.rootId = LI), "childNodes" in II && II.childNodes.forEach((II => {
          this.patchRootIdOnNode(II, LI)
        }))
      }
    }
    class aS {
      constructor(II) {
        aI(this, "shadowDoms", new WeakSet), aI(this, "mutationCb"), aI(this, "scrollCb"), aI(this, "bypassOptions"), aI(this, "mirror"), aI(this, "restoreHandlers", []), this.mutationCb = II.mutationCb, this.scrollCb = II.scrollCb, this.bypassOptions = II.bypassOptions, this.mirror = II.mirror, this.init()
      }
      init() {
        this.reset(), this.patchAttachShadow(Element, document)
      }
      addShadowRoot(II, LI) {
        if (!CI(II)) return;
        if (this.shadowDoms.has(II)) return;
        this.shadowDoms.add(II);
        const [eI] = RK({
          ...this.bypassOptions,
          doc: LI,
          mutationCb: this.mutationCb,
          mirror: this.mirror,
          shadowDomManager: this
        }, II);
        this.restoreHandlers.push((() => eI.disconnect())), this.restoreHandlers.push(tK({
          ...this.bypassOptions,
          scrollCb: this.scrollCb,
          doc: II,
          mirror: this.mirror
        })), setTimeout((() => {
          II.adoptedStyleSheets && II.adoptedStyleSheets.length > 0 && this.bypassOptions.stylesheetManager.adoptStyleSheets(II.adoptedStyleSheets, this.mirror.getId(ba.host(II))), this.restoreHandlers.push(oK({
            mirror: this.mirror,
            stylesheetManager: this.bypassOptions.stylesheetManager
          }, II))
        }), 0)
      }
      observeAttachShadow(II) {
        II.contentWindow && II.contentDocument && this.patchAttachShadow(II.contentWindow.Element, II.contentDocument)
      }
      patchAttachShadow(II, LI) {
        const eI = this;
        this.restoreHandlers.push(Pa(II.prototype, "attachShadow", (function(II) {
          return function(AI) {
            const XI = II.call(this, AI),
              aI = ba.shadowRoot(this);
            return aI && sK(this) && eI.addShadowRoot(aI, LI), XI
          }
        })))
      }
      reset() {
        this.restoreHandlers.forEach((II => {
          try {
            II()
          } catch (LI) {}
        })), this.restoreHandlers = [], this.shadowDoms = new WeakSet
      }
    }
    for (var KS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", SS = "undefined" === typeof Uint8Array ? [] : new Uint8Array(256), fS = 0; fS < 64; fS++) SS[KS.charCodeAt(fS)] = fS;
    const GS = new Map;
    const uS = (II, LI, eI) => {
      if (!II || !HS(II, LI) && "object" !== typeof II) return;
      const AI = function(II, LI) {
        let eI = GS.get(II);
        return eI || (eI = new Map, GS.set(II, eI)), eI.has(LI) || eI.set(LI, []), eI.get(LI)
      }(eI, II.constructor.name);
      let XI = AI.indexOf(II);
      return -1 === XI && (XI = AI.length, AI.push(II)), XI
    };

    function yS(II, LI, eI) {
      if (II instanceof Array) return II.map((II => yS(II, LI, eI)));
      if (null === II) return II;
      if (II instanceof Float32Array || II instanceof Float64Array || II instanceof Int32Array || II instanceof Uint32Array || II instanceof Uint8Array || II instanceof Uint16Array || II instanceof Int16Array || II instanceof Int8Array || II instanceof Uint8ClampedArray) {
        return {
          rr_type: II.constructor.name,
          args: [Object.values(II)]
        }
      }
      if (II instanceof ArrayBuffer) {
        return {
          rr_type: II.constructor.name,
          base64: function(II) {
            var LI, eI = new Uint8Array(II),
              AI = eI.length,
              XI = "";
            for (LI = 0; LI < AI; LI += 3) XI += KS[eI[LI] >> 2], XI += KS[(3 & eI[LI]) << 4 | eI[LI + 1] >> 4], XI += KS[(15 & eI[LI + 1]) << 2 | eI[LI + 2] >> 6], XI += KS[63 & eI[LI + 2]];
            return AI % 3 === 2 ? XI = XI.substring(0, XI.length - 1) + "=" : AI % 3 === 1 && (XI = XI.substring(0, XI.length - 2) + "=="), XI
          }(II)
        }
      }
      if (II instanceof DataView) {
        return {
          rr_type: II.constructor.name,
          args: [yS(II.buffer, LI, eI), II.byteOffset, II.byteLength]
        }
      }
      if (II instanceof HTMLImageElement) {
        const LI = II.constructor.name,
          {
            src: eI
          } = II;
        return {
          rr_type: LI,
          src: eI
        }
      }
      if (II instanceof HTMLCanvasElement) {
        return {
          rr_type: "HTMLImageElement",
          src: II.toDataURL()
        }
      }
      if (II instanceof ImageData) {
        return {
          rr_type: II.constructor.name,
          args: [yS(II.data, LI, eI), II.width, II.height]
        }
      }
      if (HS(II, LI) || "object" === typeof II) {
        return {
          rr_type: II.constructor.name,
          index: uS(II, LI, eI)
        }
      }
      return II
    }
    const TS = (II, LI, eI) => II.map((II => yS(II, LI, eI))),
      HS = (II, LI) => {
        const eI = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject", "WebGLVertexArrayObjectOES"].filter((II => "function" === typeof LI[II]));
        return Boolean(eI.find((eI => II instanceof LI[eI])))
      };

    function vS(II, LI, eI, AI) {
      const XI = [];
      try {
        const aI = Pa(II.HTMLCanvasElement.prototype, "getContext", (function(II) {
          return function(XI) {
            for (var aI = arguments.length, KI = new Array(aI > 1 ? aI - 1 : 0), SI = 1; SI < aI; SI++) KI[SI - 1] = arguments[SI];
            if (!SK(this, LI, eI, !0)) {
              const II = function(II) {
                return "experimental-webgl" === II ? "webgl" : II
              }(XI);
              if ("__context" in this || (this.__context = II), AI && ["webgl", "webgl2"].includes(II))
                if (KI[0] && "object" === typeof KI[0]) {
                  const II = KI[0];
                  II.preserveDrawingBuffer || (II.preserveDrawingBuffer = !0)
                } else KI.splice(0, 1, {
                  preserveDrawingBuffer: !0
                })
            }
            return II.apply(this, [XI, ...KI])
          }
        }));
        XI.push(aI)
      } catch {
        console.error("failed to patch HTMLCanvasElement.prototype.getContext")
      }
      return () => {
        XI.forEach((II => II()))
      }
    }

    function cS(II, LI, eI, AI, XI, aI) {
      const KI = [],
        SI = Object.getOwnPropertyNames(II);
      for (const fI of SI)
        if (!["isContextLost", "canvas", "drawingBufferWidth", "drawingBufferHeight"].includes(fI)) try {
          if ("function" !== typeof II[fI]) continue;
          const SI = Pa(II, fI, (function(II) {
            return function() {
              for (var KI = arguments.length, SI = new Array(KI), GI = 0; GI < KI; GI++) SI[GI] = arguments[GI];
              const uI = II.apply(this, SI);
              if (uS(uI, aI, this), "tagName" in this.canvas && !SK(this.canvas, AI, XI, !0)) {
                const II = TS(SI, aI, this),
                  AI = {
                    type: LI,
                    property: fI,
                    args: II
                  };
                eI(this.canvas, AI)
              }
              return uI
            }
          }));
          KI.push(SI)
        } catch {
          const AI = eK(II, fI, {
            set(II) {
              eI(this.canvas, {
                type: LI,
                property: fI,
                args: [II],
                setter: !0
              })
            }
          });
          KI.push(AI)
        }
      return KI
    }
    const JS = '(function() {\n  "use strict";\n  var chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";\n  var lookup = typeof Uint8Array === "undefined" ? [] : new Uint8Array(256);\n  for (var i = 0; i < chars.length; i++) {\n    lookup[chars.charCodeAt(i)] = i;\n  }\n  var encode = function(arraybuffer) {\n    var bytes = new Uint8Array(arraybuffer), i2, len = bytes.length, base64 = "";\n    for (i2 = 0; i2 < len; i2 += 3) {\n      base64 += chars[bytes[i2] >> 2];\n      base64 += chars[(bytes[i2] & 3) << 4 | bytes[i2 + 1] >> 4];\n      base64 += chars[(bytes[i2 + 1] & 15) << 2 | bytes[i2 + 2] >> 6];\n      base64 += chars[bytes[i2 + 2] & 63];\n    }\n    if (len % 3 === 2) {\n      base64 = base64.substring(0, base64.length - 1) + "=";\n    } else if (len % 3 === 1) {\n      base64 = base64.substring(0, base64.length - 2) + "==";\n    }\n    return base64;\n  };\n  const lastBlobMap = /* @__PURE__ */ new Map();\n  const transparentBlobMap = /* @__PURE__ */ new Map();\n  async function getTransparentBlobFor(width, height, dataURLOptions) {\n    const id = `${width}-${height}`;\n    if ("OffscreenCanvas" in globalThis) {\n      if (transparentBlobMap.has(id)) return transparentBlobMap.get(id);\n      const offscreen = new OffscreenCanvas(width, height);\n      offscreen.getContext("2d");\n      const blob = await offscreen.convertToBlob(dataURLOptions);\n      const arrayBuffer = await blob.arrayBuffer();\n      const base64 = encode(arrayBuffer);\n      transparentBlobMap.set(id, base64);\n      return base64;\n    } else {\n      return "";\n    }\n  }\n  const worker = self;\n  worker.onmessage = async function(e) {\n    if ("OffscreenCanvas" in globalThis) {\n      const { id, bitmap, width, height, dataURLOptions } = e.data;\n      const transparentBase64 = getTransparentBlobFor(\n        width,\n        height,\n        dataURLOptions\n      );\n      const offscreen = new OffscreenCanvas(width, height);\n      const ctx = offscreen.getContext("2d");\n      ctx.drawImage(bitmap, 0, 0);\n      bitmap.close();\n      const blob = await offscreen.convertToBlob(dataURLOptions);\n      const type = blob.type;\n      const arrayBuffer = await blob.arrayBuffer();\n      const base64 = encode(arrayBuffer);\n      if (!lastBlobMap.has(id) && await transparentBase64 === base64) {\n        lastBlobMap.set(id, base64);\n        return worker.postMessage({ id });\n      }\n      if (lastBlobMap.get(id) === base64) return worker.postMessage({ id });\n      worker.postMessage({\n        id,\n        type,\n        base64,\n        width,\n        height\n      });\n      lastBlobMap.set(id, base64);\n    } else {\n      return worker.postMessage({ id: e.data.id });\n    }\n  };\n})();\n//# sourceMappingURL=image-bitmap-data-url-worker-IJpC7g_b.js.map\n',
      BS = "undefined" !== typeof self && self.Blob && new Blob([JS], {
        type: "text/javascript;charset=utf-8"
      });

    function hS(II) {
      let LI;
      try {
        if (LI = BS && (self.URL || self.webkitURL).createObjectURL(BS), !LI) throw "";
        const eI = new Worker(LI, {
          name: null == II ? void 0 : II.name
        });
        return eI.addEventListener("error", (() => {
          (self.URL || self.webkitURL).revokeObjectURL(LI)
        })), eI
      } catch (eI) {
        return new Worker("data:text/javascript;charset=utf-8," + encodeURIComponent(JS), {
          name: null == II ? void 0 : II.name
        })
      } finally {
        LI && (self.URL || self.webkitURL).revokeObjectURL(LI)
      }
    }
    class pS {
      constructor(II) {
        aI(this, "pendingCanvasMutations", new Map), aI(this, "rafStamps", {
          latestId: 0,
          invokeId: null
        }), aI(this, "mirror"), aI(this, "mutationCb"), aI(this, "resetObservers"), aI(this, "frozen", !1), aI(this, "locked", !1), aI(this, "processMutation", ((II, LI) => {
          !(this.rafStamps.invokeId && this.rafStamps.latestId !== this.rafStamps.invokeId) && this.rafStamps.invokeId || (this.rafStamps.invokeId = this.rafStamps.latestId), this.pendingCanvasMutations.has(II) || this.pendingCanvasMutations.set(II, []), this.pendingCanvasMutations.get(II).push(LI)
        }));
        const {
          sampling: LI = "all",
          win: eI,
          blockClass: AI,
          blockSelector: XI,
          recordCanvas: KI,
          dataURLOptions: SI
        } = II;
        this.mutationCb = II.mutationCb, this.mirror = II.mirror, KI && "all" === LI && this.initCanvasMutationObserver(eI, AI, XI), KI && "number" === typeof LI && this.initCanvasFPSObserver(LI, eI, AI, XI, {
          dataURLOptions: SI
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
      initCanvasFPSObserver(II, LI, eI, AI, XI) {
        const aI = vS(LI, eI, AI, !0),
          KI = new Map,
          SI = new hS;
        SI.onmessage = II => {
          const {
            id: LI
          } = II.data;
          if (KI.set(LI, !1), !("base64" in II.data)) return;
          const {
            base64: eI,
            type: AI,
            width: XI,
            height: aI
          } = II.data;
          this.mutationCb({
            id: LI,
            type: DK["2D"],
            commands: [{
              property: "clearRect",
              args: [0, 0, XI, aI]
            }, {
              property: "drawImage",
              args: [{
                rr_type: "ImageBitmap",
                args: [{
                  rr_type: "Blob",
                  data: [{
                    rr_type: "ArrayBuffer",
                    base64: eI
                  }],
                  type: AI
                }]
              }, 0, 0]
            }]
          })
        };
        const fI = 1e3 / II;
        let GI, uI = 0;
        const yI = II => {
          uI && II - uI < fI || (uI = II, (() => {
            const II = [];
            return LI.document.querySelectorAll("canvas").forEach((LI => {
              SK(LI, eI, AI, !0) || II.push(LI)
            })), II
          })().forEach((async II => {
            var LI;
            const eI = this.mirror.getId(II);
            if (KI.get(eI)) return;
            if (0 === II.width || 0 === II.height) return;
            if (KI.set(eI, !0), ["webgl", "webgl2"].includes(II.__context)) {
              const eI = II.getContext(II.__context);
              !1 === (null == (LI = null == eI ? void 0 : eI.getContextAttributes()) ? void 0 : LI.preserveDrawingBuffer) && eI.clear(eI.COLOR_BUFFER_BIT)
            }
            const AI = await createImageBitmap(II);
            SI.postMessage({
              id: eI,
              bitmap: AI,
              width: II.width,
              height: II.height,
              dataURLOptions: XI.dataURLOptions
            }, [AI])
          }))), GI = requestAnimationFrame(yI)
        };
        GI = requestAnimationFrame(yI), this.resetObservers = () => {
          aI(), cancelAnimationFrame(GI)
        }
      }
      initCanvasMutationObserver(II, LI, eI) {
        this.startRAFTimestamping(), this.startPendingCanvasMutationFlusher();
        const AI = vS(II, LI, eI, !1),
          XI = function(II, LI, eI, AI) {
            const XI = [],
              aI = Object.getOwnPropertyNames(LI.CanvasRenderingContext2D.prototype);
            for (const KI of aI) try {
              if ("function" !== typeof LI.CanvasRenderingContext2D.prototype[KI]) continue;
              const aI = Pa(LI.CanvasRenderingContext2D.prototype, KI, (function(XI) {
                return function() {
                  for (var aI = arguments.length, SI = new Array(aI), fI = 0; fI < aI; fI++) SI[fI] = arguments[fI];
                  return SK(this.canvas, eI, AI, !0) || setTimeout((() => {
                    const eI = TS(SI, LI, this);
                    II(this.canvas, {
                      type: DK["2D"],
                      property: KI,
                      args: eI
                    })
                  }), 0), XI.apply(this, SI)
                }
              }));
              XI.push(aI)
            } catch {
              const eI = eK(LI.CanvasRenderingContext2D.prototype, KI, {
                set(LI) {
                  II(this.canvas, {
                    type: DK["2D"],
                    property: KI,
                    args: [LI],
                    setter: !0
                  })
                }
              });
              XI.push(eI)
            }
            return () => {
              XI.forEach((II => II()))
            }
          }(this.processMutation.bind(this), II, LI, eI),
          aI = function(II, LI, eI, AI) {
            const XI = [];
            return "undefined" !== typeof LI.WebGLRenderingContext && XI.push(...cS(LI.WebGLRenderingContext.prototype, DK.WebGL, II, eI, AI, LI)), "undefined" !== typeof LI.WebGL2RenderingContext && XI.push(...cS(LI.WebGL2RenderingContext.prototype, DK.WebGL2, II, eI, AI, LI)), () => {
              XI.forEach((II => II()))
            }
          }(this.processMutation.bind(this), II, LI, eI);
        this.resetObservers = () => {
          AI(), XI(), aI()
        }
      }
      startPendingCanvasMutationFlusher() {
        requestAnimationFrame((() => this.flushPendingCanvasMutations()))
      }
      startRAFTimestamping() {
        const II = LI => {
          this.rafStamps.latestId = LI, requestAnimationFrame(II)
        };
        requestAnimationFrame(II)
      }
      flushPendingCanvasMutations() {
        this.pendingCanvasMutations.forEach(((II, LI) => {
          const eI = this.mirror.getId(LI);
          this.flushPendingCanvasMutationFor(LI, eI)
        })), requestAnimationFrame((() => this.flushPendingCanvasMutations()))
      }
      flushPendingCanvasMutationFor(II, LI) {
        if (this.frozen || this.locked) return;
        const eI = this.pendingCanvasMutations.get(II);
        if (!eI || -1 === LI) return;
        const AI = eI.map((II => {
            const {
              type: LI,
              ...eI
            } = II;
            return eI
          })),
          {
            type: XI
          } = eI[0];
        this.mutationCb({
          id: LI,
          type: XI,
          commands: AI
        }), this.pendingCanvasMutations.delete(II)
      }
    }
    class zS {
      constructor(II) {
        aI(this, "trackedLinkElements", new WeakSet), aI(this, "mutationCb"), aI(this, "adoptedStyleSheetCb"), aI(this, "styleMirror", new CK), this.mutationCb = II.mutationCb, this.adoptedStyleSheetCb = II.adoptedStyleSheetCb
      }
      attachLinkElement(II, LI) {
        "_cssText" in LI.attributes && this.mutationCb({
          adds: [],
          removes: [],
          texts: [],
          attributes: [{
            id: LI.id,
            attributes: LI.attributes
          }]
        }), this.trackLinkElement(II)
      }
      trackLinkElement(II) {
        this.trackedLinkElements.has(II) || (this.trackedLinkElements.add(II), this.trackStylesheetInLinkElement(II))
      }
      adoptStyleSheets(II, LI) {
        if (0 === II.length) return;
        const eI = {
            id: LI,
            styleIds: []
          },
          AI = [];
        for (const XI of II) {
          let II;
          this.styleMirror.has(XI) ? II = this.styleMirror.getId(XI) : (II = this.styleMirror.add(XI), AI.push({
            styleId: II,
            rules: Array.from(XI.rules || CSSRule, ((II, LI) => ({
              rule: mI(II, XI.href),
              index: LI
            })))
          })), eI.styleIds.push(II)
        }
        AI.length > 0 && (eI.styles = AI), this.adoptedStyleSheetCb(eI)
      }
      reset() {
        this.styleMirror.reset(), this.trackedLinkElements = new WeakSet
      }
      trackStylesheetInLinkElement(II) {}
    }
    class dS {
      constructor() {
        aI(this, "nodeMap", new WeakMap), aI(this, "active", !1)
      }
      inOtherBuffer(II, LI) {
        const eI = this.nodeMap.get(II);
        return eI && Array.from(eI).some((II => II !== LI))
      }
      add(II, LI) {
        this.active || (this.active = !0, requestAnimationFrame((() => {
          this.nodeMap = new WeakMap, this.active = !1
        }))), this.nodeMap.set(II, (this.nodeMap.get(II) || new Set).add(LI))
      }
      destroy() {}
    }
    let CS, wS, mS, US = !1;
    try {
      if (2 !== Array.from([1], (II => 2 * II))[0]) {
        const II = document.createElement("iframe");
        document.body.appendChild(II), Array.from = (null == (AI = II.contentWindow) ? void 0 : AI.Array.from) || Array.from, document.body.removeChild(II)
      }
    } catch (yf) {
      console.debug("Unable to override Array.from", yf)
    }
    const sS = sI();

    function WS() {
      let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const {
        emit: LI,
        checkoutEveryNms: eI,
        checkoutEveryNth: AI,
        blockClass: XI = "rr-block",
        blockSelector: aI = null,
        ignoreClass: KI = "rr-ignore",
        ignoreSelector: SI = null,
        maskTextClass: fI = "rr-mask",
        maskTextSelector: GI = null,
        inlineStylesheet: uI = !0,
        maskAllInputs: yI,
        maskInputOptions: TI,
        slimDOMOptions: HI,
        maskInputFn: vI,
        maskTextFn: cI,
        hooks: JI,
        packFn: BI,
        sampling: hI = {},
        dataURLOptions: pI = {},
        mousemoveWait: zI,
        recordDOM: dI = !0,
        recordCanvas: CI = !1,
        recordCrossOriginIframes: wI = !1,
        recordAfter: mI = ("DOMContentLoaded" === II.recordAfter ? II.recordAfter : "load"),
        userTriggeredOnInput: sI = !1,
        collectFonts: WI = !1,
        inlineImages: FI = !1,
        plugins: lI,
        keepIframeSrcFn: nI = () => !1,
        ignoreCSSAttributes: DI = new Set([]),
        errorHandler: OI
      } = II;
      EK = OI;
      const MI = !wI || window.parent === window;
      let NI = !1;
      if (!MI) try {
        window.parent.document && (NI = !1)
      } catch (gI) {
        NI = !0
      }
      if (MI && !LI) throw new Error("emit function is required");
      if (!MI && !NI) return () => {};
      void 0 !== zI && void 0 === hI.mousemove && (hI.mousemove = zI), sS.reset();
      const ZI = !0 === yI ? {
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
        } : void 0 !== TI ? TI : {
          password: !0
        },
        jI = SL(HI);
      let QI;
      TK();
      let iI = 0;
      const VI = II => {
        for (const LI of lI || []) LI.eventProcessor && (II = LI.eventProcessor(II));
        return BI && !NI && (II = BI(II)), II
      };
      CS = (II, XI) => {
        var aI;
        const KI = II;
        if (KI.timestamp = ga(), !(null == (aI = YK[0]) ? void 0 : aI.isFrozen()) || KI.type === WK.FullSnapshot || KI.type === WK.IncrementalSnapshot && KI.data.source === FK.Mutation || YK.forEach((II => II.unfreeze())), MI) null == LI || LI(VI(KI), XI);
        else if (NI) {
          const II = {
            type: "rrweb",
            event: VI(KI),
            origin: window.location.origin,
            isCheckout: XI
          };
          window.parent.postMessage(II, "*")
        }
        if (KI.type === WK.FullSnapshot) QI = KI, iI = 0;
        else if (KI.type === WK.IncrementalSnapshot) {
          if (KI.data.source === FK.Mutation && KI.data.isAttachIframe) return;
          iI++;
          const II = AI && iI >= AI,
            LI = eI && KI.timestamp - QI.timestamp > eI;
          (II || LI) && wS(!0)
        }
      };
      const EI = II => {
          CS({
            type: WK.IncrementalSnapshot,
            data: {
              source: FK.Mutation,
              ...II
            }
          })
        },
        xI = II => CS({
          type: WK.IncrementalSnapshot,
          data: {
            source: FK.Scroll,
            ...II
          }
        }),
        YI = II => CS({
          type: WK.IncrementalSnapshot,
          data: {
            source: FK.CanvasMutation,
            ...II
          }
        }),
        rI = new zS({
          mutationCb: EI,
          adoptedStyleSheetCb: II => CS({
            type: WK.IncrementalSnapshot,
            data: {
              source: FK.AdoptedStyleSheet,
              ...II
            }
          })
        }),
        RI = new XS({
          mirror: sS,
          mutationCb: EI,
          stylesheetManager: rI,
          recordCrossOriginIframes: wI,
          wrappedEmit: CS
        });
      for (const UI of lI || []) UI.getMirror && UI.getMirror({
        nodeMirror: sS,
        crossOriginIframeMirror: RI.crossOriginIframeMirror,
        crossOriginIframeStyleMirror: RI.crossOriginIframeStyleMirror
      });
      const qI = new dS;
      mS = new pS({
        recordCanvas: CI,
        mutationCb: YI,
        win: window,
        blockClass: XI,
        blockSelector: aI,
        mirror: sS,
        sampling: hI.canvas,
        dataURLOptions: pI
      });
      const tI = new aS({
        mutationCb: EI,
        scrollCb: xI,
        bypassOptions: {
          blockClass: XI,
          blockSelector: aI,
          maskTextClass: fI,
          maskTextSelector: GI,
          inlineStylesheet: uI,
          maskInputOptions: ZI,
          dataURLOptions: pI,
          maskTextFn: cI,
          maskInputFn: vI,
          recordCanvas: CI,
          inlineImages: FI,
          sampling: hI,
          slimDOMOptions: jI,
          iframeManager: RI,
          stylesheetManager: rI,
          canvasManager: mS,
          keepIframeSrcFn: nI,
          processedNodeManager: qI
        },
        mirror: sS
      });
      wS = function() {
        let II = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (!dI) return;
        CS({
          type: WK.Meta,
          data: {
            href: window.location.href,
            width: aK(),
            height: XK()
          }
        }, II), rI.reset(), tI.init(), YK.forEach((II => II.lock()));
        const LI = function(II, LI) {
          const {
            mirror: eI = new UI,
            blockClass: AI = "rr-block",
            blockSelector: XI = null,
            maskTextClass: aI = "rr-mask",
            maskTextSelector: KI = null,
            inlineStylesheet: SI = !0,
            inlineImages: fI = !1,
            recordCanvas: GI = !1,
            maskAllInputs: uI = !1,
            maskTextFn: yI,
            maskInputFn: TI,
            slimDOM: HI = !1,
            dataURLOptions: vI,
            preserveWhiteSpace: cI,
            onSerialize: JI,
            onIframeLoad: BI,
            iframeLoadTimeout: hI,
            onStylesheetLoad: pI,
            stylesheetLoadTimeout: zI,
            keepIframeSrcFn: dI = () => !1
          } = LI;
          return fL(II, {
            doc: II,
            mirror: eI,
            blockClass: AI,
            blockSelector: XI,
            maskTextClass: aI,
            maskTextSelector: KI,
            skipChild: !1,
            inlineStylesheet: SI,
            maskInputOptions: !0 === uI ? {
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
            } : !1 === uI ? {
              password: !0
            } : uI,
            maskTextFn: yI,
            maskInputFn: TI,
            slimDOMOptions: SL(HI),
            dataURLOptions: vI,
            inlineImages: fI,
            recordCanvas: GI,
            preserveWhiteSpace: cI,
            onSerialize: JI,
            onIframeLoad: BI,
            iframeLoadTimeout: hI,
            onStylesheetLoad: pI,
            stylesheetLoadTimeout: zI,
            keepIframeSrcFn: dI,
            newlyAddedElement: !1
          })
        }(document, {
          mirror: sS,
          blockClass: XI,
          blockSelector: aI,
          maskTextClass: fI,
          maskTextSelector: GI,
          inlineStylesheet: uI,
          maskAllInputs: ZI,
          maskTextFn: cI,
          maskInputFn: vI,
          slimDOM: jI,
          dataURLOptions: pI,
          recordCanvas: CI,
          inlineImages: FI,
          onSerialize: II => {
            cK(II, sS) && RI.addIframe(II), JK(II, sS) && rI.trackLinkElement(II), hK(II) && tI.addShadowRoot(ba.shadowRoot(II), document)
          },
          onIframeLoad: (II, LI) => {
            RI.attachIframe(II, LI), tI.observeAttachShadow(II)
          },
          onStylesheetLoad: (II, LI) => {
            rI.attachLinkElement(II, LI)
          },
          keepIframeSrcFn: nI
        });
        if (!LI) return console.warn("Failed to snapshot the document");
        CS({
          type: WK.FullSnapshot,
          data: {
            node: LI,
            initialOffset: AK(window)
          }
        }, II), YK.forEach((II => II.unlock())), document.adoptedStyleSheets && document.adoptedStyleSheets.length > 0 && rI.adoptStyleSheets(document.adoptedStyleSheets, sS.getId(document))
      };
      try {
        const II = [],
          LI = II => {
            var LI;
            return xK(IS)({
              mutationCb: EI,
              mousemoveCb: (II, LI) => CS({
                type: WK.IncrementalSnapshot,
                data: {
                  source: LI,
                  positions: II
                }
              }),
              mouseInteractionCb: II => CS({
                type: WK.IncrementalSnapshot,
                data: {
                  source: FK.MouseInteraction,
                  ...II
                }
              }),
              scrollCb: xI,
              viewportResizeCb: II => CS({
                type: WK.IncrementalSnapshot,
                data: {
                  source: FK.ViewportResize,
                  ...II
                }
              }),
              inputCb: II => CS({
                type: WK.IncrementalSnapshot,
                data: {
                  source: FK.Input,
                  ...II
                }
              }),
              mediaInteractionCb: II => CS({
                type: WK.IncrementalSnapshot,
                data: {
                  source: FK.MediaInteraction,
                  ...II
                }
              }),
              styleSheetRuleCb: II => CS({
                type: WK.IncrementalSnapshot,
                data: {
                  source: FK.StyleSheetRule,
                  ...II
                }
              }),
              styleDeclarationCb: II => CS({
                type: WK.IncrementalSnapshot,
                data: {
                  source: FK.StyleDeclaration,
                  ...II
                }
              }),
              canvasMutationCb: YI,
              fontCb: II => CS({
                type: WK.IncrementalSnapshot,
                data: {
                  source: FK.Font,
                  ...II
                }
              }),
              selectionCb: II => {
                CS({
                  type: WK.IncrementalSnapshot,
                  data: {
                    source: FK.Selection,
                    ...II
                  }
                })
              },
              customElementCb: II => {
                CS({
                  type: WK.IncrementalSnapshot,
                  data: {
                    source: FK.CustomElement,
                    ...II
                  }
                })
              },
              blockClass: XI,
              ignoreClass: KI,
              ignoreSelector: SI,
              maskTextClass: fI,
              maskTextSelector: GI,
              maskInputOptions: ZI,
              inlineStylesheet: uI,
              sampling: hI,
              recordDOM: dI,
              recordCanvas: CI,
              inlineImages: FI,
              userTriggeredOnInput: sI,
              collectFonts: WI,
              doc: II,
              maskInputFn: vI,
              maskTextFn: cI,
              keepIframeSrcFn: nI,
              blockSelector: aI,
              slimDOMOptions: jI,
              dataURLOptions: pI,
              mirror: sS,
              iframeManager: RI,
              stylesheetManager: rI,
              shadowDomManager: tI,
              processedNodeManager: qI,
              canvasManager: mS,
              ignoreCSSAttributes: DI,
              plugins: (null == (LI = null == lI ? void 0 : lI.filter((II => II.observer))) ? void 0 : LI.map((II => ({
                observer: II.observer,
                options: II.options,
                callback: LI => CS({
                  type: WK.Plugin,
                  data: {
                    plugin: II.name,
                    payload: LI
                  }
                })
              })))) || []
            }, JI)
          };
        RI.addLoadListener((eI => {
          try {
            II.push(LI(eI.contentDocument))
          } catch (AI) {
            console.warn(AI)
          }
        }));
        const eI = () => {
          wS(), II.push(LI(document)), US = !0
        };
        return ["interactive", "complete"].includes(document.readyState) ? eI() : (II.push(ka("DOMContentLoaded", (() => {
          CS({
            type: WK.DomContentLoaded,
            data: {}
          }), "DOMContentLoaded" === mI && eI()
        }))), II.push(ka("load", (() => {
          CS({
            type: WK.Load,
            data: {}
          }), "load" === mI && eI()
        }), window))), () => {
          II.forEach((II => {
            try {
              II()
            } catch (LI) {
              String(LI).toLowerCase().includes("cross-origin") || console.warn(LI)
            }
          })), qI.destroy(), US = !1, EK = void 0
        }
      } catch (PI) {
        console.warn(PI)
      }
    }

    function FS() {
      let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window,
        LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : document;
      if ("scrollBehavior" in LI.documentElement.style && !0 !== II.__forceSmoothScrollPolyfill__) return;
      const eI = II.HTMLElement || II.Element,
        AI = {
          scroll: II.scroll || II.scrollTo,
          scrollBy: II.scrollBy,
          elementScroll: eI.prototype.scroll || SI,
          scrollIntoView: eI.prototype.scrollIntoView
        },
        XI = II.performance && II.performance.now ? II.performance.now.bind(II.performance) : Date.now;
      const aI = (KI = II.navigator.userAgent, new RegExp(["MSIE ", "Trident/", "Edge/"].join("|")).test(KI) ? 1 : 0);
      var KI;

      function SI(II, LI) {
        this.scrollLeft = II, this.scrollTop = LI
      }

      function fI(II) {
        if (null === II || "object" !== typeof II || void 0 === II.behavior || "auto" === II.behavior || "instant" === II.behavior) return !0;
        if ("object" === typeof II && "smooth" === II.behavior) return !1;
        throw new TypeError("behavior member of ScrollOptions " + II.behavior + " is not a valid value for enumeration ScrollBehavior.")
      }

      function GI(II, LI) {
        return "Y" === LI ? II.clientHeight + aI < II.scrollHeight : "X" === LI ? II.clientWidth + aI < II.scrollWidth : void 0
      }

      function uI(LI, eI) {
        const AI = II.getComputedStyle(LI, null)["overflow" + eI];
        return "auto" === AI || "scroll" === AI
      }

      function yI(II) {
        const LI = GI(II, "Y") && uI(II, "Y"),
          eI = GI(II, "X") && uI(II, "X");
        return LI || eI
      }

      function TI(LI) {
        let eI, AI, aI, KI = (XI() - LI.startTime) / 468;
        var SI;
        KI = KI > 1 ? 1 : KI, SI = KI, eI = .5 * (1 - Math.cos(Math.PI * SI)), AI = LI.startX + (LI.x - LI.startX) * eI, aI = LI.startY + (LI.y - LI.startY) * eI, LI.method.call(LI.scrollable, AI, aI), AI === LI.x && aI === LI.y || II.requestAnimationFrame(TI.bind(II, LI))
      }

      function HI(eI, aI, KI) {
        let fI, GI, uI, yI;
        const HI = XI();
        eI === LI.body ? (fI = II, GI = II.scrollX || II.pageXOffset, uI = II.scrollY || II.pageYOffset, yI = AI.scroll) : (fI = eI, GI = eI.scrollLeft, uI = eI.scrollTop, yI = SI), TI({
          scrollable: fI,
          method: yI,
          startTime: HI,
          startX: GI,
          startY: uI,
          x: aI,
          y: KI
        })
      }
      II.scroll = II.scrollTo = function() {
        void 0 !== arguments[0] && (!0 !== fI(arguments[0]) ? HI.call(II, LI.body, void 0 !== arguments[0].left ? ~~arguments[0].left : II.scrollX || II.pageXOffset, void 0 !== arguments[0].top ? ~~arguments[0].top : II.scrollY || II.pageYOffset) : AI.scroll.call(II, void 0 !== arguments[0].left ? arguments[0].left : "object" !== typeof arguments[0] ? arguments[0] : II.scrollX || II.pageXOffset, void 0 !== arguments[0].top ? arguments[0].top : void 0 !== arguments[1] ? arguments[1] : II.scrollY || II.pageYOffset))
      }, II.scrollBy = function() {
        void 0 !== arguments[0] && (fI(arguments[0]) ? AI.scrollBy.call(II, void 0 !== arguments[0].left ? arguments[0].left : "object" !== typeof arguments[0] ? arguments[0] : 0, void 0 !== arguments[0].top ? arguments[0].top : void 0 !== arguments[1] ? arguments[1] : 0) : HI.call(II, LI.body, ~~arguments[0].left + (II.scrollX || II.pageXOffset), ~~arguments[0].top + (II.scrollY || II.pageYOffset)))
      }, eI.prototype.scroll = eI.prototype.scrollTo = function() {
        if (void 0 === arguments[0]) return;
        if (!0 === fI(arguments[0])) {
          if ("number" === typeof arguments[0] && void 0 === arguments[1]) throw new SyntaxError("Value could not be converted");
          return void AI.elementScroll.call(this, void 0 !== arguments[0].left ? ~~arguments[0].left : "object" !== typeof arguments[0] ? ~~arguments[0] : this.scrollLeft, void 0 !== arguments[0].top ? ~~arguments[0].top : void 0 !== arguments[1] ? ~~arguments[1] : this.scrollTop)
        }
        const II = arguments[0].left,
          LI = arguments[0].top;
        HI.call(this, this, "undefined" === typeof II ? this.scrollLeft : ~~II, "undefined" === typeof LI ? this.scrollTop : ~~LI)
      }, eI.prototype.scrollBy = function() {
        void 0 !== arguments[0] && (!0 !== fI(arguments[0]) ? this.scroll({
          left: ~~arguments[0].left + this.scrollLeft,
          top: ~~arguments[0].top + this.scrollTop,
          behavior: arguments[0].behavior
        }) : AI.elementScroll.call(this, void 0 !== arguments[0].left ? ~~arguments[0].left + this.scrollLeft : ~~arguments[0] + this.scrollLeft, void 0 !== arguments[0].top ? ~~arguments[0].top + this.scrollTop : ~~arguments[1] + this.scrollTop))
      }, eI.prototype.scrollIntoView = function() {
        if (!0 === fI(arguments[0])) return void AI.scrollIntoView.call(this, void 0 === arguments[0] || arguments[0]);
        const eI = function(II) {
            for (; II !== LI.body && !1 === yI(II);) II = II.parentNode || II.host;
            return II
          }(this),
          XI = eI.getBoundingClientRect(),
          aI = this.getBoundingClientRect();
        eI !== LI.body ? (HI.call(this, eI, eI.scrollLeft + aI.left - XI.left, eI.scrollTop + aI.top - XI.top), "fixed" !== II.getComputedStyle(eI).position && II.scrollBy({
          left: XI.left,
          top: XI.top,
          behavior: "smooth"
        })) : II.scrollBy({
          left: aI.left,
          top: aI.top,
          behavior: "smooth"
        })
      }
    }
    WS.addCustomEvent = (II, LI) => {
      if (!US) throw new Error("please add custom event after start recording");
      CS({
        type: WK.Custom,
        data: {
          tag: II,
          payload: LI
        }
      })
    }, WS.freezePage = () => {
      YK.forEach((II => II.freeze()))
    }, WS.takeFullSnapshot = II => {
      if (!US) throw new Error("please take full snapshot after start recording");
      wS(II)
    }, WS.mirror = sS;
    class lS {
      constructor() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
          LI = arguments.length > 1 ? arguments[1] : void 0;
        aI(this, "timeOffset", 0), aI(this, "speed"), aI(this, "actions"), aI(this, "raf", null), aI(this, "lastTimestamp"), this.actions = II, this.speed = LI.speed
      }
      addAction(II) {
        const LI = !0 === this.raf;
        if (!this.actions.length || this.actions[this.actions.length - 1].delay <= II.delay) this.actions.push(II);
        else {
          const LI = this.findActionIndex(II);
          this.actions.splice(LI, 0, II)
        }
        LI && (this.raf = requestAnimationFrame(this.rafCheck.bind(this)))
      }
      start() {
        this.timeOffset = 0, this.lastTimestamp = performance.now(), this.raf = requestAnimationFrame(this.rafCheck.bind(this))
      }
      updateLiveTime() {
        !0 === this.raf && this.rafCheck()
      }
      rafCheck() {
        const II = performance.now();
        for (this.timeOffset += (II - this.lastTimestamp) * this.speed, this.lastTimestamp = II; this.actions.length;) {
          const II = this.actions[0];
          if (!(this.timeOffset >= II.delay)) break;
          this.actions.shift(), II.doAction()
        }
        this.actions.length > 0 ? this.raf = requestAnimationFrame(this.rafCheck.bind(this)) : this.raf = !0
      }
      clear() {
        this.raf && (!0 !== this.raf && cancelAnimationFrame(this.raf), this.raf = null), this.actions.length = 0
      }
      setSpeed(II) {
        this.speed = II
      }
      isActive() {
        return null !== this.raf
      }
      findActionIndex(II) {
        let LI = 0,
          eI = this.actions.length - 1;
        for (; LI <= eI;) {
          const AI = Math.floor((LI + eI) / 2);
          if (this.actions[AI].delay < II.delay) LI = AI + 1;
          else {
            if (!(this.actions[AI].delay > II.delay)) return AI + 1;
            eI = AI - 1
          }
        }
        return LI
      }
    }

    function nS(II, LI) {
      if (II.type === WK.IncrementalSnapshot && II.data.source === FK.MouseMove && II.data.positions && II.data.positions.length) {
        const eI = II.data.positions[0].timeOffset,
          AI = II.timestamp + eI;
        return II.delay = AI - LI, AI - LI
      }
      return II.delay = II.timestamp - LI, II.delay
    }

    function DS(II, LI) {
      var eI = "function" == typeof Symbol && II[Symbol.iterator];
      if (!eI) return II;
      var AI, XI, aI = eI.call(II),
        KI = [];
      try {
        for (;
          (void 0 === LI || LI-- > 0) && !(AI = aI.next()).done;) KI.push(AI.value)
      } catch (SI) {
        XI = {
          error: SI
        }
      } finally {
        try {
          AI && !AI.done && (eI = aI.return) && eI.call(aI)
        } finally {
          if (XI) throw XI.error
        }
      }
      return KI
    }
    var OS, MS;
    (MS = OS || (OS = {}))[MS.NotStarted = 0] = "NotStarted", MS[MS.Running = 1] = "Running", MS[MS.Stopped = 2] = "Stopped";
    var NS = {
      type: "xstate.init"
    };

    function ZS(II) {
      return void 0 === II ? [] : [].concat(II)
    }

    function jS(II) {
      return {
        type: "xstate.assign",
        assignment: II
      }
    }

    function QS(II, LI) {
      return "string" == typeof(II = "string" == typeof II && LI && LI[II] ? LI[II] : II) ? {
        type: II
      } : "function" == typeof II ? {
        type: II.name,
        exec: II
      } : II
    }

    function iS(II) {
      return function(LI) {
        return II === LI
      }
    }

    function VS(II) {
      return "string" == typeof II ? {
        type: II
      } : II
    }

    function ES(II, LI) {
      return {
        value: II,
        context: LI,
        actions: [],
        changed: !1,
        matches: iS(II)
      }
    }

    function xS(II, LI, eI) {
      var AI = LI,
        XI = !1;
      return [II.filter((function(II) {
        if ("xstate.assign" === II.type) {
          XI = !0;
          var LI = Object.assign({}, AI);
          return "function" == typeof II.assignment ? LI = II.assignment(AI, eI) : Object.keys(II.assignment).forEach((function(XI) {
            LI[XI] = "function" == typeof II.assignment[XI] ? II.assignment[XI](AI, eI) : II.assignment[XI]
          })), AI = LI, !1
        }
        return !0
      })), AI, XI]
    }

    function YS(II, LI) {
      void 0 === LI && (LI = {});
      var eI = DS(xS(ZS(II.states[II.initial].entry).map((function(II) {
          return QS(II, LI.actions)
        })), II.context, NS), 2),
        AI = eI[0],
        XI = eI[1],
        aI = {
          config: II,
          _options: LI,
          initialState: {
            value: II.initial,
            actions: AI,
            context: XI,
            matches: iS(II.initial)
          },
          transition: function(LI, eI) {
            var AI, XI, KI = "string" == typeof LI ? {
                value: LI,
                context: II.context
              } : LI,
              SI = KI.value,
              fI = KI.context,
              GI = VS(eI),
              uI = II.states[SI];
            if (uI.on) {
              var yI = ZS(uI.on[GI.type]);
              try {
                for (var TI = function(II) {
                    var LI = "function" == typeof Symbol && Symbol.iterator,
                      eI = LI && II[LI],
                      AI = 0;
                    if (eI) return eI.call(II);
                    if (II && "number" == typeof II.length) return {
                      next: function() {
                        return II && AI >= II.length && (II = void 0), {
                          value: II && II[AI++],
                          done: !II
                        }
                      }
                    };
                    throw new TypeError(LI ? "Object is not iterable." : "Symbol.iterator is not defined.")
                  }(yI), HI = TI.next(); !HI.done; HI = TI.next()) {
                  var vI = HI.value;
                  if (void 0 === vI) return ES(SI, fI);
                  var cI = "string" == typeof vI ? {
                      target: vI
                    } : vI,
                    JI = cI.target,
                    BI = cI.actions,
                    hI = void 0 === BI ? [] : BI,
                    pI = cI.cond,
                    zI = void 0 === pI ? function() {
                      return !0
                    } : pI,
                    dI = void 0 === JI,
                    CI = null != JI ? JI : SI,
                    wI = II.states[CI];
                  if (zI(fI, GI)) {
                    var mI = DS(xS((dI ? ZS(hI) : [].concat(uI.exit, hI, wI.entry).filter((function(II) {
                        return II
                      }))).map((function(II) {
                        return QS(II, aI._options.actions)
                      })), fI, GI), 3),
                      UI = mI[0],
                      sI = mI[1],
                      WI = mI[2],
                      FI = null != JI ? JI : SI;
                    return {
                      value: FI,
                      context: sI,
                      actions: UI,
                      changed: JI !== SI || UI.length > 0 || WI,
                      matches: iS(FI)
                    }
                  }
                }
              } catch (MS) {
                AI = {
                  error: MS
                }
              } finally {
                try {
                  HI && !HI.done && (XI = TI.return) && XI.call(TI)
                } finally {
                  if (AI) throw AI.error
                }
              }
            }
            return ES(SI, fI)
          }
        };
      return aI
    }
    var rS = function(II, LI) {
      return II.actions.forEach((function(eI) {
        var AI = eI.exec;
        return AI && AI(II.context, LI)
      }))
    };

    function RS(II) {
      var LI = II.initialState,
        eI = OS.NotStarted,
        AI = new Set,
        XI = {
          _machine: II,
          send: function(XI) {
            eI === OS.Running && (LI = II.transition(LI, XI), rS(LI, VS(XI)), AI.forEach((function(II) {
              return II(LI)
            })))
          },
          subscribe: function(II) {
            return AI.add(II), II(LI), {
              unsubscribe: function() {
                return AI.delete(II)
              }
            }
          },
          start: function(AI) {
            if (AI) {
              var aI = "object" == typeof AI ? AI : {
                context: II.config.context,
                value: AI
              };
              LI = {
                value: aI.value,
                actions: [],
                context: aI.context,
                matches: iS(aI.value)
              }
            }
            return eI = OS.Running, rS(LI, NS), XI
          },
          stop: function() {
            return eI = OS.Stopped, AI.clear(), XI
          },
          get state() {
            return LI
          },
          get status() {
            return eI
          }
        };
      return XI
    }

    function qS(II, LI) {
      let {
        getCastFn: eI,
        applyEventsSynchronously: AI,
        emitter: XI
      } = LI;
      return RS(YS({
        id: "player",
        context: II,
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
          castEvent: jS({
            lastPlayedEvent: (II, LI) => "CAST_EVENT" === LI.type ? LI.payload.event : II.lastPlayedEvent
          }),
          recordTimeOffset: jS(((II, LI) => {
            let eI = II.timeOffset;
            return "payload" in LI && "timeOffset" in LI.payload && (eI = LI.payload.timeOffset), {
              ...II,
              timeOffset: eI,
              baselineTime: II.events[0].timestamp + eI
            }
          })),
          play(II) {
            var LI;
            const {
              timer: aI,
              events: KI,
              baselineTime: SI,
              lastPlayedEvent: fI
            } = II;
            aI.clear();
            for (const eI of KI) nS(eI, SI);
            const GI = function(II, LI) {
              for (let eI = II.length - 1; eI >= 0; eI--) {
                const AI = II[eI];
                if (AI.type === WK.Meta && AI.timestamp <= LI) return II.slice(eI)
              }
              return II
            }(KI, SI);
            let uI = null == fI ? void 0 : fI.timestamp;
            (null == fI ? void 0 : fI.type) === WK.IncrementalSnapshot && fI.data.source === FK.MouseMove && (uI = fI.timestamp + (null == (LI = fI.data.positions[0]) ? void 0 : LI.timeOffset)), SI < (uI || 0) && XI.emit(MK.PlayBack);
            const yI = new Array;
            for (const AI of GI)
              if (!(uI && uI < SI && (AI.timestamp <= uI || AI === fI)))
                if (AI.timestamp < SI) yI.push(AI);
                else {
                  const II = eI(AI, !1);
                  aI.addAction({
                    doAction: () => {
                      II()
                    },
                    delay: AI.delay
                  })
                } AI(yI), XI.emit(MK.Flush), aI.start()
          },
          pause(II) {
            II.timer.clear()
          },
          resetLastPlayedEvent: jS((II => ({
            ...II,
            lastPlayedEvent: null
          }))),
          startLive: jS({
            baselineTime: (II, LI) => (II.timer.start(), "TO_LIVE" === LI.type && LI.payload.baselineTime ? LI.payload.baselineTime : Date.now())
          }),
          addEvent: jS(((II, LI) => {
            const {
              baselineTime: AI,
              timer: XI,
              events: aI
            } = II;
            if ("ADD_EVENT" === LI.type) {
              const {
                event: II
              } = LI.payload;
              nS(II, AI);
              let KI = aI.length - 1;
              if (!aI[KI] || aI[KI].timestamp <= II.timestamp) aI.push(II);
              else {
                let LI = -1,
                  eI = 0;
                for (; eI <= KI;) {
                  const LI = Math.floor((eI + KI) / 2);
                  aI[LI].timestamp <= II.timestamp ? eI = LI + 1 : KI = LI - 1
                } - 1 === LI && (LI = eI), aI.splice(LI, 0, II)
              }
              const SI = II.timestamp < AI,
                fI = eI(II, SI);
              SI ? fI() : XI.isActive() && XI.addAction({
                doAction: () => {
                  fI()
                },
                delay: II.delay
              })
            }
            return {
              ...II,
              events: aI
            }
          }))
        }
      }))
    }
    const tS = new Map;

    function gS(II, LI) {
      let eI = tS.get(II);
      return eI || (eI = new Map, tS.set(II, eI)), eI.has(LI) || eI.set(LI, []), eI.get(LI)
    }

    function PS(II, LI, eI) {
      return async AI => {
        if (AI && "object" === typeof AI && "rr_type" in AI) {
          if (eI && (eI.isUnchanged = !1), "ImageBitmap" === AI.rr_type && "args" in AI) {
            const XI = await PS(II, LI, eI)(AI.args);
            return await createImageBitmap.apply(null, XI)
          }
          if ("index" in AI) {
            if (eI || null === LI) return AI;
            const {
              rr_type: II,
              index: XI
            } = AI;
            return gS(LI, II)[XI]
          }
          if ("args" in AI) {
            const {
              rr_type: XI,
              args: aI
            } = AI;
            return new(0, window[XI])(...await Promise.all(aI.map(PS(II, LI, eI))))
          }
          if ("base64" in AI) return function(II) {
            var LI, eI, AI, XI, aI, KI = .75 * II.length,
              SI = II.length,
              fI = 0;
            "=" === II[II.length - 1] && (KI--, "=" === II[II.length - 2] && KI--);
            var GI = new ArrayBuffer(KI),
              uI = new Uint8Array(GI);
            for (LI = 0; LI < SI; LI += 4) eI = SS[II.charCodeAt(LI)], AI = SS[II.charCodeAt(LI + 1)], XI = SS[II.charCodeAt(LI + 2)], aI = SS[II.charCodeAt(LI + 3)], uI[fI++] = eI << 2 | AI >> 4, uI[fI++] = (15 & AI) << 4 | XI >> 2, uI[fI++] = (3 & XI) << 6 | 63 & aI;
            return GI
          }(AI.base64);
          if ("src" in AI) {
            const LI = II.get(AI.src);
            if (LI) return LI;
            {
              const LI = new Image;
              return LI.src = AI.src, II.set(AI.src, LI), LI
            }
          }
          if ("data" in AI && "Blob" === AI.rr_type) {
            const XI = await Promise.all(AI.data.map(PS(II, LI, eI)));
            return new Blob(XI, {
              type: AI.type
            })
          }
        } else if (Array.isArray(AI)) {
          return await Promise.all(AI.map(PS(II, LI, eI)))
        }
        return AI
      }
    }
    const bS = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject"];
    async function kS(II) {
      let {
        mutation: LI,
        target: eI,
        type: AI,
        imageMap: XI,
        errorHandler: aI
      } = II;
      try {
        const II = function(II, LI) {
          try {
            return LI === DK.WebGL ? II.getContext("webgl") || II.getContext("experimental-webgl") : II.getContext("webgl2")
          } catch (eI) {
            return null
          }
        }(eI, AI);
        if (!II) return;
        if (LI.setter) return void(II[LI.property] = LI.args[0]);
        const aI = II[LI.property],
          KI = await Promise.all(LI.args.map(PS(XI, II)));
        ! function(II, LI) {
          if (!(null == LI ? void 0 : LI.constructor)) return;
          const {
            name: eI
          } = LI.constructor;
          if (!bS.includes(eI)) return;
          const AI = gS(II, eI);
          AI.includes(LI) || AI.push(LI)
        }(II, aI.apply(II, KI))
      } catch (KI) {
        aI(LI, KI)
      }
    }
    async function oS(II) {
      let {
        event: LI,
        mutation: eI,
        target: AI,
        imageMap: XI,
        canvasEventMap: aI,
        errorHandler: KI
      } = II;
      try {
        const II = aI.get(LI) || eI,
          SI = "commands" in II ? II.commands : [II];
        if ([DK.WebGL, DK.WebGL2].includes(eI.type)) {
          for (let II = 0; II < SI.length; II++) {
            const LI = SI[II];
            await kS({
              mutation: LI,
              type: eI.type,
              target: AI,
              imageMap: XI,
              errorHandler: KI
            })
          }
          return
        }
        await async function(II) {
          let {
            event: LI,
            mutations: eI,
            target: AI,
            imageMap: XI,
            errorHandler: aI
          } = II;
          const KI = AI.getContext("2d");
          if (!KI) return void aI(eI[0], new Error("Canvas context is null"));
          const SI = eI.map((async II => Promise.all(II.args.map(PS(XI, KI)))));
          (await Promise.all(SI)).forEach(((II, AI) => {
            const SI = eI[AI];
            try {
              if (SI.setter) return void(KI[SI.property] = SI.args[0]);
              const eI = KI[SI.property];
              "drawImage" === SI.property && "string" === typeof SI.args[0] ? (XI.get(LI), eI.apply(KI, SI.args)) : eI.apply(KI, II)
            } catch (fI) {
              aI(SI, fI)
            }
          }))
        }({
          event: LI,
          mutations: SI,
          target: AI,
          imageMap: XI,
          errorHandler: KI
        })
      } catch (SI) {
        KI(eI, SI)
      }
    }
    class If {
      constructor(II) {
        aI(this, "mediaMap", new Map), aI(this, "warn"), aI(this, "service"), aI(this, "speedService"), aI(this, "emitter"), aI(this, "getCurrentTime"), aI(this, "metadataCallbackMap", new Map), this.warn = II.warn, this.service = II.service, this.speedService = II.speedService, this.emitter = II.emitter, this.getCurrentTime = II.getCurrentTime, this.emitter.on(MK.Start, this.start.bind(this)), this.emitter.on(MK.SkipStart, this.start.bind(this)), this.emitter.on(MK.Pause, this.pause.bind(this)), this.emitter.on(MK.Finish, this.pause.bind(this)), this.speedService.subscribe((() => {
          this.syncAllMediaElements()
        }))
      }
      syncAllMediaElements() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          pause: !1
        };
        this.mediaMap.forEach(((LI, eI) => {
          this.syncTargetWithState(eI), II.pause && eI.pause()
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
      seekTo(II) {
        let {
          time: LI,
          target: eI,
          mediaState: AI
        } = II;
        if (AI.isPlaying) {
          const II = (LI - AI.lastInteractionTimeOffset) / 1e3 * AI.playbackRate,
            XI = "duration" in eI && eI.duration;
          if (Number.isNaN(XI)) return void this.waitForMetadata(eI);
          let aI = AI.currentTimeAtLastInteraction + II;
          eI.loop && !1 !== XI && (aI %= XI), eI.currentTime = aI
        } else eI.pause(), eI.currentTime = AI.currentTimeAtLastInteraction
      }
      waitForMetadata(II) {
        if (this.metadataCallbackMap.has(II)) return;
        if (!("addEventListener" in II)) return;
        const LI = () => {
          this.metadataCallbackMap.delete(II);
          const LI = this.mediaMap.get(II);
          LI && this.seekTo({
            time: this.getCurrentTime(),
            target: II,
            mediaState: LI
          })
        };
        this.metadataCallbackMap.set(II, LI), II.addEventListener("loadedmetadata", LI, {
          once: !0
        })
      }
      getMediaStateFromMutation(II) {
        let {
          target: LI,
          timeOffset: eI,
          mutation: AI
        } = II;
        const XI = this.mediaMap.get(LI),
          {
            type: aI,
            playbackRate: KI,
            currentTime: SI,
            muted: fI,
            volume: GI,
            loop: uI
          } = AI;
        return {
          isPlaying: aI === OK.Play || aI !== OK.Pause && ((null == XI ? void 0 : XI.isPlaying) || null !== LI.getAttribute("autoplay")),
          currentTimeAtLastInteraction: SI ?? (null == XI ? void 0 : XI.currentTimeAtLastInteraction) ?? 0,
          lastInteractionTimeOffset: eI,
          playbackRate: KI ?? (null == XI ? void 0 : XI.playbackRate) ?? 1,
          volume: GI ?? (null == XI ? void 0 : XI.volume) ?? 1,
          muted: fI ?? (null == XI ? void 0 : XI.muted) ?? null === LI.getAttribute("muted"),
          loop: uI ?? (null == XI ? void 0 : XI.loop) ?? null === LI.getAttribute("loop")
        }
      }
      syncTargetWithState(II) {
        const LI = this.mediaMap.get(II);
        if (!LI) return;
        const {
          muted: eI,
          loop: AI,
          volume: XI,
          isPlaying: aI
        } = LI, KI = this.service.state.matches("paused"), SI = LI.playbackRate * this.speedService.state.context.timer.speed;
        try {
          this.seekTo({
            time: this.getCurrentTime(),
            target: II,
            mediaState: LI
          }), II.volume !== XI && (II.volume = XI), II.muted = eI, II.loop = AI, II.playbackRate !== SI && (II.playbackRate = SI), aI && !KI ? II.play() : II.pause()
        } catch (fI) {
          this.warn(`Failed to replay media interactions: ${fI.message||fI}`)
        }
      }
      addMediaElements(II, LI, eI) {
        if (!["AUDIO", "VIDEO"].includes(II.nodeName)) return;
        const AI = II,
          XI = eI.getMeta(AI);
        if (!XI || !("attributes" in XI)) return;
        const aI = this.service.state.matches("paused"),
          KI = XI.attributes;
        let SI = !1;
        SI = KI.rr_mediaState ? "played" === KI.rr_mediaState : null !== AI.getAttribute("autoplay"), SI && aI && AI.pause();
        let fI = 1;
        "number" === typeof KI.rr_mediaPlaybackRate && (fI = KI.rr_mediaPlaybackRate);
        let GI = !1;
        GI = "boolean" === typeof KI.rr_mediaMuted ? KI.rr_mediaMuted : null !== AI.getAttribute("muted");
        let uI = !1;
        uI = "boolean" === typeof KI.rr_mediaLoop ? KI.rr_mediaLoop : null !== AI.getAttribute("loop");
        let yI = 1;
        "number" === typeof KI.rr_mediaVolume && (yI = KI.rr_mediaVolume);
        let TI = 0;
        "number" === typeof KI.rr_mediaCurrentTime && (TI = KI.rr_mediaCurrentTime), this.mediaMap.set(AI, {
          isPlaying: SI,
          currentTimeAtLastInteraction: TI,
          lastInteractionTimeOffset: LI,
          playbackRate: fI,
          volume: yI,
          muted: GI,
          loop: uI
        }), this.syncTargetWithState(AI)
      }
      mediaMutation(II) {
        let {
          target: LI,
          timeOffset: eI,
          mutation: AI
        } = II;
        this.mediaMap.set(LI, this.getMediaStateFromMutation({
          target: LI,
          timeOffset: eI,
          mutation: AI
        })), this.syncTargetWithState(LI)
      }
      isSupportedMediaElement(II) {
        return ["AUDIO", "VIDEO"].includes(II.nodeName)
      }
      reset() {
        this.mediaMap.clear()
      }
    }

    function Lf(II, LI) {
      if ("DIALOG" !== II.nodeName || II instanceof Ia) return;
      const eI = II,
        AI = eI.open,
        XI = AI && eI.matches("dialog:modal"),
        aI = eI.getAttribute("rr_open_mode"),
        KI = "string" === typeof(null == LI ? void 0 : LI.attributes.open) || "string" === typeof eI.getAttribute("open"),
        SI = "modal" === aI;
      AI && !(XI && "non-modal" === aI || !XI && SI) || (eI.isConnected ? (AI && eI.close(), KI && (SI ? eI.showModal() : eI.show())) : console.warn("dialog is not attached to the dom", eI))
    }

    function ef(II, LI) {
      if ("DIALOG" !== II.nodeName || II instanceof Ia) return;
      const eI = II;
      eI.isConnected ? null === LI.attributes.open && (eI.removeAttribute("open"), eI.removeAttribute("rr_open_mode")) : console.warn("dialog is not attached to the dom", eI)
    }
    const Af = function(II) {
        return {
          all: II = II || new Map,
          on: function(LI, eI) {
            var AI = II.get(LI);
            AI ? AI.push(eI) : II.set(LI, [eI])
          },
          off: function(LI, eI) {
            var AI = II.get(LI);
            AI && (eI ? AI.splice(AI.indexOf(eI) >>> 0, 1) : II.set(LI, []))
          },
          emit: function(LI, eI) {
            var AI = II.get(LI);
            AI && AI.slice().map((function(II) {
              II(eI)
            })), (AI = II.get("*")) && AI.slice().map((function(II) {
              II(LI, eI)
            }))
          }
        }
      },
      Xf = "[replayer]",
      af = {
        duration: 500,
        lineCap: "round",
        lineWidth: 3,
        strokeStyle: "red"
      };

    function Kf(II) {
      return II.type == WK.IncrementalSnapshot && (II.data.source == FK.TouchMove || II.data.source == FK.MouseInteraction && II.data.type == lK.TouchStart)
    }
    class Sf {
      constructor(II, LI) {
        var eI = this;
        if (aI(this, "wrapper"), aI(this, "iframe"), aI(this, "UNSAFE_replayCanvas", !1), aI(this, "service"), aI(this, "speedService"), aI(this, "config"), aI(this, "usingVirtualDom", !1), aI(this, "virtualDom", new Ca), aI(this, "mouse"), aI(this, "mouseTail", null), aI(this, "tailPositions", []), aI(this, "emitter", Af()), aI(this, "nextUserInteractionEvent"), aI(this, "legacy_missingNodeRetryMap", {}), aI(this, "cache", be()), aI(this, "imageMap", new Map), aI(this, "canvasEventMap", new Map), aI(this, "mirror", sI()), aI(this, "styleMirror", new CK), aI(this, "mediaManager"), aI(this, "firstFullSnapshot", null), aI(this, "newDocumentQueue", []), aI(this, "mousePos", null), aI(this, "touchActive", null), aI(this, "lastMouseDownEvent", null), aI(this, "lastHoveredRootNode"), aI(this, "lastSelectionData", null), aI(this, "constructedStyleMutations", []), aI(this, "adoptedStyleSheets", []), aI(this, "handleResize", (II => {
            this.iframe.style.display = "inherit";
            for (const LI of [this.mouseTail, this.iframe]) LI && (LI.setAttribute("width", String(II.width)), LI.setAttribute("height", String(II.height)))
          })), aI(this, "applyEventsSynchronously", (II => {
            for (const LI of II) {
              switch (LI.type) {
                case WK.DomContentLoaded:
                case WK.Load:
                  continue;
                case WK.FullSnapshot:
                case WK.Meta:
                case WK.Plugin:
                case WK.IncrementalSnapshot:
              }
              this.getCastFn(LI, !0)()
            }
          })), aI(this, "getCastFn", (function(II) {
            let LI, AI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            switch (II.type) {
              case WK.DomContentLoaded:
              case WK.Load:
                break;
              case WK.Custom:
                LI = () => {
                  eI.emitter.emit(MK.CustomEvent, II)
                };
                break;
              case WK.Meta:
                LI = () => eI.emitter.emit(MK.Resize, {
                  width: II.data.width,
                  height: II.data.height
                });
                break;
              case WK.FullSnapshot:
                LI = () => {
                  var LI;
                  if (eI.firstFullSnapshot) {
                    if (eI.firstFullSnapshot === II) return void(eI.firstFullSnapshot = !0)
                  } else eI.firstFullSnapshot = !0;
                  eI.mediaManager.reset(), eI.styleMirror.reset(), eI.rebuildFullSnapshot(II, AI), null == (LI = eI.iframe.contentWindow) || LI.scrollTo(II.data.initialOffset)
                };
                break;
              case WK.IncrementalSnapshot:
                LI = () => {
                  if (eI.applyIncremental(II, AI), !AI && (II === eI.nextUserInteractionEvent && (eI.nextUserInteractionEvent = null, eI.backToNormal()), eI.config.skipInactive && !eI.nextUserInteractionEvent)) {
                    for (const LI of eI.service.state.context.events)
                      if (!(LI.timestamp <= II.timestamp) && eI.isUserInteraction(LI)) {
                        LI.delay - II.delay > eI.config.inactivePeriodThreshold * eI.speedService.state.context.timer.speed && (eI.nextUserInteractionEvent = LI);
                        break
                      } if (eI.nextUserInteractionEvent) {
                      const LI = eI.nextUserInteractionEvent.delay - II.delay,
                        AI = {
                          speed: Math.min(Math.round(LI / 5e3), eI.config.maxSpeed)
                        };
                      eI.speedService.send({
                        type: "FAST_FORWARD",
                        payload: AI
                      }), eI.emitter.emit(MK.SkipStart, AI)
                    }
                  }
                }
            }
            return () => {
              LI && LI();
              for (const LI of eI.config.plugins || []) LI.handler && LI.handler(II, AI, {
                replayer: eI
              });
              eI.service.send({
                type: "CAST_EVENT",
                payload: {
                  event: II
                }
              });
              const XI = eI.service.state.context.events.length - 1;
              if (!eI.config.liveMode && II === eI.service.state.context.events[XI]) {
                const LI = () => {
                  XI < eI.service.state.context.events.length - 1 || (eI.backToNormal(), eI.service.send("END"), eI.emitter.emit(MK.Finish))
                };
                let AI = 50;
                II.type === WK.IncrementalSnapshot && II.data.source === FK.MouseMove && II.data.positions.length && (AI += Math.max(0, -II.data.positions[0].timeOffset)), setTimeout(LI, AI)
              }
              eI.emitter.emit(MK.EventCast, II)
            }
          })), !(null == LI ? void 0 : LI.liveMode) && II.length < 2) throw new Error("Replayer need at least 2 events.");
        const AI = {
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
          mouseTail: af,
          useVirtualDom: !0,
          logger: console
        };
        this.config = Object.assign({}, AI, LI), this.handleResize = this.handleResize.bind(this), this.getCastFn = this.getCastFn.bind(this), this.applyEventsSynchronously = this.applyEventsSynchronously.bind(this), this.emitter.on(MK.Resize, this.handleResize), this.setupDom();
        for (const aI of this.config.plugins || []) aI.getMirror && aI.getMirror({
          nodeMirror: this.mirror
        });
        this.emitter.on(MK.Flush, (() => {
          if (this.usingVirtualDom) {
            const eI = {
              mirror: this.mirror,
              applyCanvas: (II, LI, eI) => {
                oS({
                  event: II,
                  mutation: LI,
                  target: eI,
                  imageMap: this.imageMap,
                  canvasEventMap: this.canvasEventMap,
                  errorHandler: this.warnCanvasMutationFailed.bind(this)
                })
              },
              applyInput: this.applyInput.bind(this),
              applyScroll: this.applyScroll.bind(this),
              applyStyleSheetMutation: (II, LI) => {
                II.source === FK.StyleSheetRule ? this.applyStyleSheetRule(II, LI) : II.source === FK.StyleDeclaration && this.applyStyleDeclaration(II, LI)
              },
              afterAppend: (II, LI) => {
                for (const eI of this.config.plugins || []) eI.onBuild && eI.onBuild(II, {
                  id: LI,
                  replayer: this
                })
              }
            };
            if (this.iframe.contentDocument) try {
              Ba(this.iframe.contentDocument, this.virtualDom, eI, this.virtualDom.mirror)
            } catch (II) {
              this.warn(II)
            }
            if (this.virtualDom.destroyTree(), this.usingVirtualDom = !1, Object.keys(this.legacy_missingNodeRetryMap).length)
              for (const II in this.legacy_missingNodeRetryMap) try {
                const LI = this.legacy_missingNodeRetryMap[II],
                  AI = pa(LI.node, this.mirror, this.virtualDom.mirror);
                Ba(AI, LI.node, eI, this.virtualDom.mirror), LI.node = AI
              } catch (LI) {
                this.warn(LI)
              }
            this.constructedStyleMutations.forEach((II => {
              this.applyStyleSheetMutation(II)
            })), this.constructedStyleMutations = [], this.adoptedStyleSheets.forEach((II => {
              this.applyAdoptedStyleSheet(II)
            })), this.adoptedStyleSheets = []
          }
          if (this.mousePos && (this.moveAndHover(this.mousePos.x, this.mousePos.y, this.mousePos.id, !0, this.mousePos.debugData), this.mousePos = null), !0 === this.touchActive ? this.mouse.classList.add("touch-active") : !1 === this.touchActive && this.mouse.classList.remove("touch-active"), this.touchActive = null, this.lastMouseDownEvent) {
            const [II, LI] = this.lastMouseDownEvent;
            II.dispatchEvent(LI)
          }
          this.lastMouseDownEvent = null, this.lastSelectionData && (this.applySelection(this.lastSelectionData), this.lastSelectionData = null)
        })), this.emitter.on(MK.PlayBack, (() => {
          this.firstFullSnapshot = null, this.mirror.reset(), this.styleMirror.reset(), this.mediaManager.reset()
        }));
        const XI = new lS([], {
          speed: this.config.speed
        });
        this.service = qS({
          events: II.map((II => LI && LI.unpackFn ? LI.unpackFn(II) : II)).sort(((II, LI) => II.timestamp - LI.timestamp)),
          timer: XI,
          timeOffset: 0,
          baselineTime: 0,
          lastPlayedEvent: null
        }, {
          getCastFn: this.getCastFn,
          applyEventsSynchronously: this.applyEventsSynchronously,
          emitter: this.emitter
        }), this.service.start(), this.service.subscribe((II => {
          this.emitter.emit(MK.StateChange, {
            player: II
          })
        })), this.speedService = RS(YS({
          id: "speed",
          context: {
            normalSpeed: -1,
            timer: XI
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
            setSpeed: (II, LI) => {
              "payload" in LI && II.timer.setSpeed(LI.payload.speed)
            },
            recordSpeed: jS({
              normalSpeed: II => II.timer.speed
            }),
            restoreSpeed: II => {
              II.timer.setSpeed(II.normalSpeed)
            }
          }
        })), this.speedService.start(), this.speedService.subscribe((II => {
          this.emitter.emit(MK.StateChange, {
            speed: II
          })
        })), this.mediaManager = new If({
          warn: this.warn.bind(this),
          service: this.service,
          speedService: this.speedService,
          emitter: this.emitter,
          getCurrentTime: this.getCurrentTime.bind(this)
        });
        const KI = this.service.state.context.events.find((II => II.type === WK.Meta)),
          SI = this.service.state.context.events.find((II => II.type === WK.FullSnapshot));
        if (KI) {
          const {
            width: II,
            height: LI
          } = KI.data;
          setTimeout((() => {
            this.emitter.emit(MK.Resize, {
              width: II,
              height: LI
            })
          }), 0)
        }
        SI && setTimeout((() => {
          var II;
          this.firstFullSnapshot || (this.firstFullSnapshot = SI, this.rebuildFullSnapshot(SI), null == (II = this.iframe.contentWindow) || II.scrollTo(SI.data.initialOffset))
        }), 1), this.service.state.context.events.find(Kf) && this.mouse.classList.add("touch-device")
      }
      get timer() {
        return this.service.state.context.timer
      }
      on(II, LI) {
        return this.emitter.on(II, LI), this
      }
      off(II, LI) {
        return this.emitter.off(II, LI), this
      }
      setConfig(II) {
        Object.keys(II).forEach((LI => {
          II[LI], this.config[LI] = II[LI]
        })), this.config.skipInactive || this.backToNormal(), "undefined" !== typeof II.speed && this.speedService.send({
          type: "SET_SPEED",
          payload: {
            speed: II.speed
          }
        }), "undefined" !== typeof II.mouseTail && (!1 === II.mouseTail ? this.mouseTail && (this.mouseTail.style.display = "none") : (this.mouseTail || (this.mouseTail = document.createElement("canvas"), this.mouseTail.width = Number.parseFloat(this.iframe.width), this.mouseTail.height = Number.parseFloat(this.iframe.height), this.mouseTail.classList.add("replayer-mouse-tail"), this.wrapper.insertBefore(this.mouseTail, this.iframe)), this.mouseTail.style.display = "inherit"))
      }
      getMetaData() {
        const II = this.service.state.context.events[0],
          LI = this.service.state.context.events[this.service.state.context.events.length - 1];
        return {
          startTime: II.timestamp,
          endTime: LI.timestamp,
          totalTime: LI.timestamp - II.timestamp
        }
      }
      getCurrentTime() {
        return this.config.liveMode && this.timer.updateLiveTime(), this.timer.timeOffset + this.getTimeOffset()
      }
      getTimeOffset() {
        const {
          baselineTime: II,
          events: LI
        } = this.service.state.context;
        return II - LI[0].timestamp
      }
      getMirror() {
        return this.mirror
      }
      play() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        var LI, eI;
        this.service.state.matches("paused") || this.service.send({
          type: "PAUSE"
        }), this.service.send({
          type: "PLAY",
          payload: {
            timeOffset: II
          }
        }), null == (eI = null == (LI = this.iframe.contentDocument) ? void 0 : LI.getElementsByTagName("html")[0]) || eI.classList.remove("rrweb-paused"), this.emitter.emit(MK.Start)
      }
      pause(II) {
        var LI, eI;
        void 0 === II && this.service.state.matches("playing") && this.service.send({
          type: "PAUSE"
        }), "number" === typeof II && (this.play(II), this.service.send({
          type: "PAUSE"
        })), null == (eI = null == (LI = this.iframe.contentDocument) ? void 0 : LI.getElementsByTagName("html")[0]) || eI.classList.add("rrweb-paused"), this.emitter.emit(MK.Pause)
      }
      resume() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        this.warn("The 'resume' was deprecated in 1.0. Please use 'play' method which has the same interface."), this.play(II), this.emitter.emit(MK.Resume)
      }
      destroy() {
        this.pause(), this.mirror.reset(), this.styleMirror.reset(), this.mediaManager.reset(), this.config.root.removeChild(this.wrapper), this.emitter.emit(MK.Destroy)
      }
      startLive(II) {
        this.service.send({
          type: "TO_LIVE",
          payload: {
            baselineTime: II
          }
        })
      }
      addEvent(II) {
        const LI = this.config.unpackFn ? this.config.unpackFn(II) : II;
        Kf(LI) && this.mouse.classList.add("touch-device"), Promise.resolve().then((() => this.service.send({
          type: "ADD_EVENT",
          payload: {
            event: LI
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
        this.cache = be()
      }
      setupDom() {
        this.wrapper = document.createElement("div"), this.wrapper.classList.add("replayer-wrapper"), this.config.root.appendChild(this.wrapper), this.mouse = document.createElement("div"), this.mouse.classList.add("replayer-mouse"), this.wrapper.appendChild(this.mouse), !1 !== this.config.mouseTail && (this.mouseTail = document.createElement("canvas"), this.mouseTail.classList.add("replayer-mouse-tail"), this.mouseTail.style.display = "inherit", this.wrapper.appendChild(this.mouseTail)), this.config.UNSAFE_replayCanvas ? (this.iframe = document.createElement("iframe"), this.iframe.setAttribute("sandbox", "allow-same-origin allow-scripts"), this.wrapper.appendChild(this.iframe), this.UNSAFE_replayCanvas = !0) : (this.iframe = function(II) {
          var LI;
          if (!II.root.isConnected) throw new Error(ke);
          const eI = II.root.ownerDocument.createElement("iframe");
          for (const [XI, aI] of Object.entries(II.iframeAttributes || {})) "sandbox" !== XI && eI.setAttribute(XI, aI);
          eI.setAttribute("sandbox", "allow-same-origin"), II.root.appendChild(eI);
          const AI = eI.contentDocument;
          if (!AI || !eI.contentWindow) throw null == (LI = eI.parentNode) || LI.removeChild(eI), new Error(ke);
          return oe.add(AI), eI
        }({
          root: this.wrapper
        }), this.UNSAFE_replayCanvas = !1), this.iframe.style.display = "none", this.disableInteract(), this.iframe.contentWindow && this.iframe.contentDocument && (FS(this.iframe.contentWindow, this.iframe.contentDocument), TK(this.iframe.contentWindow))
      }
      rebuildFullSnapshot(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (!this.iframe.contentDocument) return this.warn("Looks like your replayer has been destroyed.");
        Object.keys(this.legacy_missingNodeRetryMap).length && this.warn("Found unresolved missing node map", this.legacy_missingNodeRetryMap), this.legacy_missingNodeRetryMap = {};
        const eI = [],
          AI = new Set,
          XI = (LI, XI) => {
            if ("DIALOG" === LI.nodeName && AI.add(LI), this.collectIframeAndAttachDocument(eI, LI), this.mediaManager.isSupportedMediaElement(LI)) {
              const {
                events: eI
              } = this.service.state.context;
              this.mediaManager.addMediaElements(LI, II.timestamp - eI[0].timestamp, this.mirror)
            }
            for (const II of this.config.plugins || []) II.onBuild && II.onBuild(LI, {
              id: XI,
              replayer: this
            })
          };
        this.usingVirtualDom && (this.virtualDom.destroyTree(), this.usingVirtualDom = !1), this.mirror.reset(), XA(II.data.node, {
          doc: this.iframe.contentDocument,
          afterAppend: XI,
          cache: this.cache,
          mirror: this.mirror,
          UNSAFE_allowUnprotectedRebuild: this.UNSAFE_replayCanvas
        }), XI(this.iframe.contentDocument, II.data.node.id);
        for (const {
            mutationInQueue: SI,
            builtNode: fI
          }
          of eI) this.attachDocumentToIframe(SI, fI), this.newDocumentQueue = this.newDocumentQueue.filter((II => II !== SI));
        const {
          documentElement: aI,
          head: KI
        } = this.iframe.contentDocument;
        this.insertStyleRules(aI, KI), AI.forEach((II => Lf(II))), this.service.state.matches("playing") || this.iframe.contentDocument.getElementsByTagName("html")[0].classList.add("rrweb-paused"), this.emitter.emit(MK.FullsnapshotRebuilded, II), LI || this.waitForStylesheetLoad(), this.config.UNSAFE_replayCanvas && this.preloadAllImages()
      }
      insertStyleRules(II, LI) {
        var eI;
        const AI = (XI = this.config.blockClass, [`.${XI} { background: currentColor }`, "noscript { display: none !important; }"]).concat(this.config.insertStyleRules);
        var XI;
        if (this.config.pauseAnimation && AI.push("html.rrweb-paused *, html.rrweb-paused *:before, html.rrweb-paused *:after { animation-play-state: paused !important; }"), AI.length)
          if (this.usingVirtualDom) {
            const eI = this.virtualDom.createElement("style");
            this.virtualDom.mirror.add(eI, ja(eI, this.virtualDom.unserializedId)), II.insertBefore(eI, LI), eI.rules.push({
              source: FK.StyleSheetRule,
              adds: AI.map(((II, LI) => ({
                rule: II,
                index: LI
              })))
            })
          } else {
            const XI = document.createElement("style");
            II.insertBefore(XI, LI);
            for (let II = 0; II < AI.length; II++) null == (eI = XI.sheet) || eI.insertRule(AI[II], II)
          }
      }
      attachDocumentToIframe(II, LI) {
        const eI = this.usingVirtualDom ? this.virtualDom.mirror : this.mirror,
          AI = [],
          XI = new Set,
          aI = (II, aI) => {
            "DIALOG" === II.nodeName && XI.add(II), this.collectIframeAndAttachDocument(AI, II);
            const KI = eI.getMeta(II);
            if ((null == KI ? void 0 : KI.type) === NK.Element && "HTML" === (null == KI ? void 0 : KI.tagName.toUpperCase())) {
              const {
                documentElement: II,
                head: eI
              } = LI.contentDocument;
              this.insertStyleRules(II, eI)
            }
            if (!this.usingVirtualDom)
              for (const LI of this.config.plugins || []) LI.onBuild && LI.onBuild(II, {
                id: aI,
                replayer: this
              })
          };
        AA(II.node, {
          doc: LI.contentDocument,
          mirror: eI,
          hackCss: !0,
          skipChild: !1,
          afterAppend: aI,
          cache: this.cache
        }), aI(LI.contentDocument, II.node.id);
        for (const {
            mutationInQueue: KI,
            builtNode: SI
          }
          of AI) this.attachDocumentToIframe(KI, SI), this.newDocumentQueue = this.newDocumentQueue.filter((II => II !== KI));
        XI.forEach((II => Lf(II)))
      }
      collectIframeAndAttachDocument(II, LI) {
        if (cK(LI, this.mirror)) {
          const eI = this.newDocumentQueue.find((II => II.parentId === this.mirror.getId(LI)));
          eI && II.push({
            mutationInQueue: eI,
            builtNode: LI
          })
        }
      }
      waitForStylesheetLoad() {
        var II;
        const LI = null == (II = this.iframe.contentDocument) ? void 0 : II.head;
        if (LI) {
          const II = new Set;
          let eI, AI = this.service.state;
          const XI = () => {
            AI = this.service.state
          };
          this.emitter.on(MK.Start, XI), this.emitter.on(MK.Pause, XI);
          const aI = () => {
            this.emitter.off(MK.Start, XI), this.emitter.off(MK.Pause, XI)
          };
          LI.querySelectorAll('link[rel="stylesheet"]').forEach((LI => {
            LI.sheet || (II.add(LI), LI.addEventListener("load", (() => {
              II.delete(LI), 0 === II.size && -1 !== eI && (AI.matches("playing") && this.play(this.getCurrentTime()), this.emitter.emit(MK.LoadStylesheetEnd), eI && clearTimeout(eI), aI())
            })))
          })), II.size > 0 && (this.service.send({
            type: "PAUSE"
          }), this.emitter.emit(MK.LoadStylesheetStart), eI = setTimeout((() => {
            AI.matches("playing") && this.play(this.getCurrentTime()), eI = -1, aI()
          }), this.config.loadTimeout))
        }
      }
      async preloadAllImages() {
        const II = [];
        for (const LI of this.service.state.context.events)
          if (LI.type === WK.IncrementalSnapshot && LI.data.source === FK.CanvasMutation) {
            II.push(this.deserializeAndPreloadCanvasEvents(LI.data, LI));
            ("commands" in LI.data ? LI.data.commands : [LI.data]).forEach((II => {
              this.preloadImages(II, LI)
            }))
          } return Promise.all(II)
      }
      preloadImages(II, LI) {
        if ("drawImage" === II.property && "string" === typeof II.args[0] && !this.imageMap.has(LI)) {
          const II = document.createElement("canvas"),
            LI = II.getContext("2d"),
            eI = null == LI ? void 0 : LI.createImageData(II.width, II.height);
          null == LI || LI.putImageData(eI, 0, 0)
        }
      }
      async deserializeAndPreloadCanvasEvents(II, LI) {
        if (!this.canvasEventMap.has(LI)) {
          const eI = {
            isUnchanged: !0
          };
          if ("commands" in II) {
            const AI = await Promise.all(II.commands.map((async II => {
              const LI = await Promise.all(II.args.map(PS(this.imageMap, null, eI)));
              return {
                ...II,
                args: LI
              }
            })));
            !1 === eI.isUnchanged && this.canvasEventMap.set(LI, {
              ...II,
              commands: AI
            })
          } else {
            const AI = await Promise.all(II.args.map(PS(this.imageMap, null, eI)));
            !1 === eI.isUnchanged && this.canvasEventMap.set(LI, {
              ...II,
              args: AI
            })
          }
        }
      }
      applyIncremental(II, LI) {
        var eI, AI, XI;
        const {
          data: aI
        } = II;
        switch (aI.source) {
          case FK.Mutation:
            try {
              this.applyMutation(aI, LI)
            } catch (KI) {
              this.warn(`Exception in mutation ${KI.message||KI}`, aI)
            }
            break;
          case FK.Drag:
          case FK.TouchMove:
          case FK.MouseMove:
            if (LI) {
              const II = aI.positions[aI.positions.length - 1];
              this.mousePos = {
                x: II.x,
                y: II.y,
                id: II.id,
                debugData: aI
              }
            } else aI.positions.forEach((eI => {
              const AI = {
                doAction: () => {
                  this.moveAndHover(eI.x, eI.y, eI.id, LI, aI)
                },
                delay: eI.timeOffset + II.timestamp - this.service.state.context.baselineTime
              };
              this.timer.addAction(AI)
            })), this.timer.addAction({
              doAction() {},
              delay: II.delay - (null == (eI = aI.positions[0]) ? void 0 : eI.timeOffset)
            });
            break;
          case FK.MouseInteraction: {
            if (-1 === aI.id) break;
            const II = new Event(FI(lK[aI.type])),
              eI = this.mirror.wZ(aI.id);
            if (!eI) return this.debugNodeNotFound(aI, aI.id);
            this.emitter.emit(MK.MouseInteraction, {
              type: aI.type,
              target: eI
            });
            const {
              triggerFocus: AI
            } = this.config;
            switch (aI.type) {
              case lK.Blur:
                "blur" in eI && eI.blur();
                break;
              case lK.Focus:
                AI && eI.focus && eI.focus({
                  preventScroll: !0
                });
                break;
              case lK.Click:
              case lK.TouchStart:
              case lK.TouchEnd:
              case lK.MouseDown:
              case lK.MouseUp:
                LI ? (aI.type === lK.TouchStart ? this.touchActive = !0 : aI.type === lK.TouchEnd && (this.touchActive = !1), aI.type === lK.MouseDown ? this.lastMouseDownEvent = [eI, II] : aI.type === lK.MouseUp && (this.lastMouseDownEvent = null), this.mousePos = {
                  x: aI.x || 0,
                  y: aI.y || 0,
                  id: aI.id,
                  debugData: aI
                }) : (aI.type === lK.TouchStart && (this.tailPositions.length = 0), this.moveAndHover(aI.x || 0, aI.y || 0, aI.id, LI, aI), aI.type === lK.Click ? (this.mouse.classList.remove("active"), this.mouse.offsetWidth, this.mouse.classList.add("active")) : aI.type === lK.TouchStart ? (this.mouse.offsetWidth, this.mouse.classList.add("touch-active")) : aI.type === lK.TouchEnd ? this.mouse.classList.remove("touch-active") : eI.dispatchEvent(II));
                break;
              case lK.TouchCancel:
                LI ? this.touchActive = !1 : this.mouse.classList.remove("touch-active");
                break;
              default:
                eI.dispatchEvent(II)
            }
            break
          }
          case FK.Scroll:
            if (-1 === aI.id) break;
            if (this.usingVirtualDom) {
              const II = this.virtualDom.mirror.wZ(aI.id);
              if (!II) return this.debugNodeNotFound(aI, aI.id);
              II.scrollData = aI;
              break
            }
            this.applyScroll(aI, LI);
            break;
          case FK.ViewportResize:
            this.emitter.emit(MK.Resize, {
              width: aI.width,
              height: aI.height
            });
            break;
          case FK.Input:
            if (-1 === aI.id) break;
            if (this.usingVirtualDom) {
              const II = this.virtualDom.mirror.wZ(aI.id);
              if (!II) return this.debugNodeNotFound(aI, aI.id);
              II.inputData = aI;
              break
            }
            this.applyInput(aI);
            break;
          case FK.MediaInteraction: {
            const LI = this.usingVirtualDom ? this.virtualDom.mirror.wZ(aI.id) : this.mirror.wZ(aI.id);
            if (!LI) return this.debugNodeNotFound(aI, aI.id);
            const eI = LI,
              {
                events: AI
              } = this.service.state.context;
            this.mediaManager.mediaMutation({
              target: eI,
              timeOffset: II.timestamp - AI[0].timestamp,
              mutation: aI
            });
            break
          }
          case FK.StyleSheetRule:
          case FK.StyleDeclaration:
            this.usingVirtualDom ? aI.styleId ? this.constructedStyleMutations.push(aI) : aI.id && (null == (AI = this.virtualDom.mirror.wZ(aI.id)) || AI.rules.push(aI)) : this.applyStyleSheetMutation(aI);
            break;
          case FK.CanvasMutation:
            if (!this.config.UNSAFE_replayCanvas) return;
            if (this.usingVirtualDom) {
              const LI = this.virtualDom.mirror.wZ(aI.id);
              if (!LI) return this.debugNodeNotFound(aI, aI.id);
              LI.canvasMutations.push({
                event: II,
                mutation: aI
              })
            } else {
              const LI = this.mirror.wZ(aI.id);
              if (!LI) return this.debugNodeNotFound(aI, aI.id);
              oS({
                event: II,
                mutation: aI,
                target: LI,
                imageMap: this.imageMap,
                canvasEventMap: this.canvasEventMap,
                errorHandler: this.warnCanvasMutationFailed.bind(this)
              })
            }
            break;
          case FK.Font:
            try {
              const II = new FontFace(aI.family, aI.buffer ? new Uint8Array(JSON.parse(aI.fontSource)) : aI.fontSource, aI.descriptors);
              null == (XI = this.iframe.contentDocument) || XI.fonts.add(II)
            } catch (KI) {
              this.warn(KI)
            }
            break;
          case FK.Selection:
            if (LI) {
              this.lastSelectionData = aI;
              break
            }
            this.applySelection(aI);
            break;
          case FK.AdoptedStyleSheet:
            this.usingVirtualDom ? this.adoptedStyleSheets.push(aI) : this.applyAdoptedStyleSheet(aI)
        }
      }
      applyMutation(II, LI) {
        if (this.config.useVirtualDom && !this.usingVirtualDom && LI && (this.usingVirtualDom = !0, Na(this.iframe.contentDocument, this.mirror, this.virtualDom), Object.keys(this.legacy_missingNodeRetryMap).length))
          for (const fI in this.legacy_missingNodeRetryMap) try {
            const II = this.legacy_missingNodeRetryMap[fI],
              LI = Ma(II.node, this.virtualDom, this.mirror);
            LI && (II.node = LI)
          } catch (SI) {
            this.warn(SI)
          }
        const eI = this.usingVirtualDom ? this.virtualDom.mirror : this.mirror;
        II.removes = II.removes.filter((LI => !!eI.wZ(LI.id) || (this.warnNodeNotFound(II, LI.id), !1))), II.removes.forEach((LI => {
          var AI;
          const XI = eI.wZ(LI.id);
          if (!XI) return;
          let aI = eI.wZ(LI.parentId);
          if (!aI) return this.warnNodeNotFound(II, LI.parentId);
          if (LI.isShadow && hK(aI) && (aI = aI.shadowRoot), eI.removeNodeFromMap(XI), aI) try {
            aI.removeChild(XI), this.usingVirtualDom && "#text" === XI.nodeName && "STYLE" === aI.nodeName && (null == (AI = aI.rules) ? void 0 : AI.length) > 0 && (aI.rules = [])
          } catch (SI) {
            if (!(SI instanceof DOMException)) throw SI;
            this.warn("parent could not remove child in mutation", aI, XI, II)
          }
        }));
        const AI = {
            ...this.legacy_missingNodeRetryMap
          },
          XI = [],
          aI = II => {
            var LI, aI;
            if (!this.iframe.contentDocument) return this.warn("Looks like your replayer has been destroyed.");
            let KI = eI.wZ(II.parentId);
            if (!KI) return II.node.type === NK.Document ? this.newDocumentQueue.push(II) : XI.push(II);
            II.node.isShadow && (hK(KI) || KI.attachShadow({
              mode: "open"
            }), KI = KI.shadowRoot);
            let SI = null,
              fI = null;
            if (II.previousId && (SI = eI.wZ(II.previousId)), II.nextId && (fI = eI.wZ(II.nextId)), (II => {
                let LI = null;
                return II.nextId && (LI = eI.wZ(II.nextId)), null !== II.nextId && void 0 !== II.nextId && -1 !== II.nextId && !LI
              })(II)) return XI.push(II);
            if (II.node.rootId && !eI.wZ(II.node.rootId)) return;
            const GI = II.node.rootId ? eI.wZ(II.node.rootId) : this.usingVirtualDom ? this.virtualDom : this.iframe.contentDocument;
            if (cK(KI, eI)) return void this.attachDocumentToIframe(II, KI);
            const uI = (II, LI) => {
                if (!this.usingVirtualDom) {
                  Lf(II);
                  for (const eI of this.config.plugins || []) eI.onBuild && eI.onBuild(II, {
                    id: LI,
                    replayer: this
                  })
                }
              },
              yI = AA(II.node, {
                doc: GI,
                mirror: eI,
                skipChild: !0,
                hackCss: !0,
                cache: this.cache,
                afterAppend: uI
              });
            if (-1 === II.previousId || -1 === II.nextId) return void(AI[II.node.id] = {
              node: yI,
              mutation: II
            });
            const TI = eI.getMeta(KI);
            if (TI && TI.type === NK.Element && II.node.type === NK.Text) {
              const II = Array.isArray(KI.childNodes) ? KI.childNodes : Array.from(KI.childNodes);
              if ("textarea" === TI.tagName)
                for (const LI of II) LI.nodeType === KI.TEXT_NODE && KI.removeChild(LI);
              else if ("style" === TI.tagName && 1 === II.length)
                for (const LI of II) LI.nodeType !== KI.TEXT_NODE || eI.hasNode(LI) || (yI.textContent = LI.textContent, KI.removeChild(LI))
            } else if ((null == TI ? void 0 : TI.type) === NK.Document) {
              const eI = KI;
              II.node.type === NK.DocumentType && (null == (LI = eI.childNodes[0]) ? void 0 : LI.nodeType) === Node.DOCUMENT_TYPE_NODE && eI.removeChild(eI.childNodes[0]), "HTML" === yI.nodeName && eI.documentElement && eI.removeChild(eI.documentElement)
            }
            if (SI && SI.nextSibling && SI.nextSibling.parentNode ? KI.insertBefore(yI, SI.nextSibling) : fI && fI.parentNode ? KI.contains(fI) ? KI.insertBefore(yI, fI) : KI.insertBefore(yI, null) : KI.appendChild(yI), uI(yI, II.node.id), this.usingVirtualDom && "#text" === yI.nodeName && "STYLE" === KI.nodeName && (null == (aI = KI.rules) ? void 0 : aI.length) > 0 && (KI.rules = []), cK(yI, this.mirror)) {
              const II = this.mirror.getId(yI),
                LI = this.newDocumentQueue.find((LI => LI.parentId === II));
              LI && (this.attachDocumentToIframe(LI, yI), this.newDocumentQueue = this.newDocumentQueue.filter((II => II !== LI)))
            }(II.previousId || II.nextId) && this.legacy_resolveMissingNode(AI, KI, yI, II)
          };
        II.adds.forEach((II => {
          aI(II)
        }));
        const KI = Date.now();
        for (; XI.length;) {
          const II = HK(XI);
          if (XI.length = 0, Date.now() - KI > 500) {
            this.warn("Timeout in the loop, please check the resolve tree data:", II);
            break
          }
          for (const LI of II) {
            eI.wZ(LI.value.parentId) ? vK(LI, (II => {
              aI(II)
            })) : this.debug("Drop resolve tree since there is no parent for the root node.", LI)
          }
        }
        Object.keys(AI).length && Object.assign(this.legacy_missingNodeRetryMap, AI), dK(II.texts).forEach((LI => {
          var AI;
          const XI = eI.wZ(LI.id);
          if (!XI) {
            if (II.removes.find((II => II.id === LI.id))) return;
            return this.warnNodeNotFound(II, LI.id)
          }
          const aI = XI.parentElement;
          if (LI.value && aI && "STYLE" === aI.tagName ? XI.textContent = Pe(LI.value, this.cache) : XI.textContent = LI.value, this.usingVirtualDom) {
            const II = XI.parentNode;
            (null == (AI = null == II ? void 0 : II.rules) ? void 0 : AI.length) > 0 && (II.rules = [])
          }
        })), II.attributes.forEach((LI => {
          var AI;
          const XI = eI.wZ(LI.id);
          if (!XI) {
            if (II.removes.find((II => II.id === LI.id))) return;
            return this.warnNodeNotFound(II, LI.id)
          }
          for (const II in LI.attributes)
            if ("string" === typeof II) {
              const KI = LI.attributes[II];
              if (null === KI) XI.removeAttribute(II), "open" === II && ef(XI, LI);
              else if ("string" === typeof KI) try {
                if ("_cssText" === II && ("LINK" === XI.nodeName || "STYLE" === XI.nodeName)) try {
                  const II = eI.getMeta(XI),
                    AI = AA({
                      ...II,
                      attributes: {
                        ...II.attributes,
                        ...LI.attributes
                      }
                    }, {
                      doc: XI.ownerDocument,
                      mirror: eI,
                      skipChild: !0,
                      hackCss: !0,
                      cache: this.cache
                    });
                  Object.assign(II.attributes, LI.attributes);
                  const aI = XI.nextSibling,
                    KI = XI.parentNode;
                  if (AI && KI) {
                    KI.removeChild(XI), KI.insertBefore(AI, aI), eI.replace(LI.id, AI);
                    break
                  }
                } catch (aI) {}
                if ("value" === II && "TEXTAREA" === XI.nodeName) {
                  const II = XI;
                  II.childNodes.forEach((LI => II.removeChild(LI)));
                  const LI = null == (AI = XI.ownerDocument) ? void 0 : AI.createTextNode(KI);
                  LI && II.appendChild(LI)
                } else XI.setAttribute(II, KI);
                "rr_open_mode" === II && "DIALOG" === XI.nodeName && Lf(XI, LI)
              } catch (SI) {
                this.warn("An error occurred may due to the checkout feature.", SI)
              } else if ("style" === II) {
                const II = KI,
                  LI = XI;
                for (const eI in II)
                  if (!1 === II[eI]) LI.style.removeProperty(eI);
                  else if (II[eI] instanceof Array) {
                  const AI = II[eI];
                  LI.style.setProperty(eI, AI[0], AI[1])
                } else {
                  const AI = II[eI];
                  LI.style.setProperty(eI, AI)
                }
              }
            }
        }))
      }
      applyScroll(II, LI) {
        var eI, AI;
        const XI = this.mirror.wZ(II.id);
        if (!XI) return this.debugNodeNotFound(II, II.id);
        const aI = this.mirror.getMeta(XI);
        if (XI === this.iframe.contentDocument) null == (eI = this.iframe.contentWindow) || eI.scrollTo({
          top: II.y,
          left: II.x,
          behavior: LI ? "auto" : "smooth"
        });
        else if ((null == aI ? void 0 : aI.type) === NK.Document) null == (AI = XI.defaultView) || AI.scrollTo({
          top: II.y,
          left: II.x,
          behavior: LI ? "auto" : "smooth"
        });
        else try {
          XI.scrollTo({
            top: II.y,
            left: II.x,
            behavior: LI ? "auto" : "smooth"
          })
        } catch (KI) {}
      }
      applyInput(II) {
        const LI = this.mirror.wZ(II.id);
        if (!LI) return this.debugNodeNotFound(II, II.id);
        try {
          LI.checked = II.isChecked, LI.value = II.text
        } catch (eI) {}
      }
      applySelection(II) {
        try {
          const LI = new Set,
            eI = II.cT.map((II => {
              let {
                start: eI,
                startOffset: AI,
                end: XI,
                endOffset: aI
              } = II;
              const KI = this.mirror.wZ(eI),
                SI = this.mirror.wZ(XI);
              if (!KI || !SI) return;
              const fI = new Range;
              fI.setStart(KI, AI), fI.setEnd(SI, aI);
              const GI = KI.ownerDocument,
                uI = null == GI ? void 0 : GI.getSelection();
              return uI && LI.add(uI), {
                range: fI,
                selection: uI
              }
            }));
          LI.forEach((II => II.removeAllRanges())), eI.forEach((II => {
            var LI;
            return II && (null == (LI = II.selection) ? void 0 : LI.addRange(II.range))
          }))
        } catch (LI) {}
      }
      applyStyleSheetMutation(II) {
        var LI;
        let eI = null;
        II.styleId ? eI = this.styleMirror.getStyle(II.styleId) : II.id && (eI = (null == (LI = this.mirror.wZ(II.id)) ? void 0 : LI.sheet) || null), eI && (II.source === FK.StyleSheetRule ? this.applyStyleSheetRule(II, eI) : II.source === FK.StyleDeclaration && this.applyStyleDeclaration(II, eI))
      }
      applyStyleSheetRule(II, LI) {
        var eI, AI, XI, aI;
        if (null == (eI = II.adds) || eI.forEach((II => {
            let {
              rule: eI,
              index: AI
            } = II;
            try {
              if (Array.isArray(AI)) {
                const {
                  positions: II,
                  index: XI
                } = zK(AI), aI = pK(LI.cssRules, II);
                null == aI || aI.insertRule(eI, XI)
              } else {
                const II = void 0 === AI ? void 0 : Math.min(AI, LI.cssRules.length);
                null == LI || LI.insertRule(eI, II)
              }
            } catch (XI) {}
          })), null == (AI = II.removes) || AI.forEach((II => {
            let {
              index: eI
            } = II;
            try {
              if (Array.isArray(eI)) {
                const {
                  positions: II,
                  index: AI
                } = zK(eI), XI = pK(LI.cssRules, II);
                null == XI || XI.deleteRule(AI || 0)
              } else null == LI || LI.deleteRule(eI)
            } catch (AI) {}
          })), "string" === typeof II.replace) try {
          null == (XI = LI.replace) || XI.call(LI, II.replace)
        } catch (KI) {}
        if ("string" === typeof II.replaceSync) try {
          null == (aI = LI.replaceSync) || aI.call(LI, II.replaceSync)
        } catch (KI) {}
      }
      applyStyleDeclaration(II, LI) {
        if (II.set) {
          const eI = pK(LI.rules, II.index);
          (null == eI ? void 0 : eI.style) && eI.style.setProperty(II.set.property, II.set.value, II.set.priority)
        }
        if (II.remove) {
          const eI = pK(LI.rules, II.index);
          (null == eI ? void 0 : eI.style) && eI.style.removeProperty(II.remove.property)
        }
      }
      applyAdoptedStyleSheet(II) {
        var LI;
        const eI = this.mirror.wZ(II.id);
        if (!eI) return;
        null == (LI = II.styles) || LI.forEach((II => {
          var LI;
          let AI = null,
            XI = null;
          if (hK(eI) ? XI = (null == (LI = eI.ownerDocument) ? void 0 : LI.defaultView) || null : "#document" === eI.nodeName && (XI = eI.defaultView), XI) try {
            AI = new XI.CSSStyleSheet, this.styleMirror.add(AI, II.styleId), this.applyStyleSheetRule({
              source: FK.StyleSheetRule,
              adds: II.rules
            }, AI)
          } catch (aI) {}
        }));
        let AI = 0;
        const XI = (II, LI) => {
          const eI = LI.map((II => this.styleMirror.getStyle(II))).filter((II => null !== II));
          hK(II) ? II.shadowRoot.adoptedStyleSheets = eI : "#document" === II.nodeName && (II.adoptedStyleSheets = eI), eI.length !== LI.length && AI < 10 && (setTimeout((() => XI(II, LI)), 0 + 100 * AI), AI++)
        };
        XI(eI, II.styleIds)
      }
      legacy_resolveMissingNode(II, LI, eI, AI) {
        const {
          previousId: XI,
          nextId: aI
        } = AI, KI = XI && II[XI], SI = aI && II[aI];
        if (KI) {
          const {
            node: AI,
            mutation: XI
          } = KI;
          LI.insertBefore(AI, eI), delete II[XI.node.id], delete this.legacy_missingNodeRetryMap[XI.node.id], (XI.previousId || XI.nextId) && this.legacy_resolveMissingNode(II, LI, AI, XI)
        }
        if (SI) {
          const {
            node: AI,
            mutation: XI
          } = SI;
          LI.insertBefore(AI, eI.nextSibling), delete II[XI.node.id], delete this.legacy_missingNodeRetryMap[XI.node.id], (XI.previousId || XI.nextId) && this.legacy_resolveMissingNode(II, LI, AI, XI)
        }
      }
      moveAndHover(II, LI, eI, AI, XI) {
        const aI = this.mirror.wZ(eI);
        if (!aI) return this.debugNodeNotFound(XI, eI);
        const KI = BK(aI, this.iframe),
          SI = II * KI.absoluteScale + KI.x,
          fI = LI * KI.absoluteScale + KI.y;
        this.mouse.style.left = `${SI}px`, this.mouse.style.top = `${fI}px`, AI || this.drawMouseTail({
          x: SI,
          y: fI
        }), this.hoverElements(aI)
      }
      drawMouseTail(II) {
        if (!this.mouseTail) return;
        const {
          lineCap: LI,
          lineWidth: eI,
          strokeStyle: AI,
          duration: XI
        } = !0 === this.config.mouseTail ? af : Object.assign({}, af, this.config.mouseTail), aI = () => {
          if (!this.mouseTail) return;
          const II = this.mouseTail.getContext("2d");
          II && this.tailPositions.length && (II.clearRect(0, 0, this.mouseTail.width, this.mouseTail.height), II.beginPath(), II.lineWidth = eI, II.lineCap = LI, II.strokeStyle = AI, II.moveTo(this.tailPositions[0].x, this.tailPositions[0].y), this.tailPositions.forEach((LI => II.lineTo(LI.x, LI.y))), II.stroke())
        };
        this.tailPositions.push(II), aI(), setTimeout((() => {
          this.tailPositions = this.tailPositions.filter((LI => LI !== II)), aI()
        }), XI / this.speedService.state.context.timer.speed)
      }
      hoverElements(II) {
        var LI;
        null == (LI = this.lastHoveredRootNode || this.iframe.contentDocument) || LI.querySelectorAll(".\\:hover").forEach((II => {
          II.classList.remove(":hover")
        })), this.lastHoveredRootNode = II.getRootNode();
        let eI = II;
        for (; eI;) eI.classList && eI.classList.add(":hover"), eI = eI.parentElement
      }
      isUserInteraction(II) {
        return II.type === WK.IncrementalSnapshot && (II.data.source > FK.Mutation && II.data.source <= FK.Input)
      }
      backToNormal() {
        this.nextUserInteractionEvent = null, this.speedService.state.matches("normal") || (this.speedService.send({
          type: "BACK_TO_NORMAL"
        }), this.emitter.emit(MK.SkipEnd, {
          speed: this.speedService.state.context.normalSpeed
        }))
      }
      warnNodeNotFound(II, LI) {
        this.warn(`Node with id '${LI}' not found. `, II)
      }
      warnCanvasMutationFailed(II, LI) {
        this.warn("Has error on canvas update", LI, "canvas mutation:", II)
      }
      debugNodeNotFound(II, LI) {
        this.debug(`Node with id '${LI}' not found. `, II)
      }
      warn() {
        if (this.config.showWarning) {
          for (var II = arguments.length, LI = new Array(II), eI = 0; eI < II; eI++) LI[eI] = arguments[eI];
          this.config.logger.warn(Xf, ...LI)
        }
      }
      debug() {
        if (this.config.showDebug) {
          for (var II = arguments.length, LI = new Array(II), eI = 0; eI < II; eI++) LI[eI] = arguments[eI];
          this.config.logger.log(Xf, ...LI)
        }
      }
    }
    const {
      addCustomEvent: ff
    } = WS, {
      freezePage: Gf
    } = WS, {
      takeFullSnapshot: uf
    } = WS
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);