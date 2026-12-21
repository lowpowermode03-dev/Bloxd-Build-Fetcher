/*! For license information please see 6mv4m.330.4259c975.chunk.js.LICENSE.txt */
export const id = 330;
export const ids = [330];
export const modules = {
  43467: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => il,
      d: () => sl,
      f: () => Rl,
      h: () => qD
    });
    var uE, OE = Object.defineProperty,
      pE = (EE, mE, XE) => ((EE, mE, XE) => mE in EE ? OE(EE, mE, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: XE
      }) : EE[mE] = XE)(EE, "symbol" !== typeof mE ? mE + "" : mE, XE),
      lE = Object.defineProperty,
      UE = (EE, mE, XE) => ((EE, mE, XE) => mE in EE ? lE(EE, mE, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: XE
      }) : EE[mE] = XE)(EE, "symbol" !== typeof mE ? mE + "" : mE, XE),
      DE = (EE => (EE[EE.Document = 0] = "Document", EE[EE.DocumentType = 1] = "DocumentType", EE[EE.Element = 2] = "Element", EE[EE.Text = 3] = "Text", EE[EE.CDATA = 4] = "CDATA", EE[EE.Comment = 5] = "Comment", EE))(DE || {});
    const qE = {
        Node: ["childNodes", "parentNode", "parentElement", "textContent", "ownerDocument", "firstChild", "lastChild", "nextSibling", "previousSibling"],
        ShadowRoot: ["host", "styleSheets"],
        Element: ["shadowRoot", "querySelector", "querySelectorAll"],
        MutationObserver: []
      },
      CE = {
        Node: ["contains", "getRootNode"],
        ShadowRoot: ["getSelection"],
        Element: [],
        MutationObserver: ["constructor"]
      },
      IE = {},
      cE = {};

    function LE(EE) {
      if (IE[EE]) return IE[EE];
      const mE = globalThis[EE],
        XE = mE.prototype,
        uE = EE in qE ? qE[EE] : void 0,
        OE = Boolean(uE && uE.every((EE => {
          var mE, uE;
          return Boolean(null == (uE = null == (mE = Object.getOwnPropertyDescriptor(XE, EE)) ? void 0 : mE.get) ? void 0 : uE.toString().includes("[native code]"))
        }))),
        pE = EE in CE ? CE[EE] : void 0,
        lE = Boolean(pE && pE.every((EE => {
          var mE;
          return "function" === typeof XE[EE] && (null == (mE = XE[EE]) ? void 0 : mE.toString().includes("[native code]"))
        })));
      if (OE && lE && !globalThis.Zone) return IE[EE] = mE.prototype, mE.prototype;
      try {
        const uE = document.createElement("iframe");
        uE.style.display = "none", document.body.appendChild(uE);
        const OE = uE.contentWindow;
        if (!OE) return mE.prototype;
        const pE = OE[EE].prototype;
        if (!pE) return uE.remove(), XE;
        const lE = navigator.userAgent;
        return lE.includes("Safari") && !lE.includes("Chrome") ? (uE.classList.add("rr-block"), uE.setAttribute("__rrwebUntaintedMutationObserver", ""), cE[EE] = () => uE.remove()) : uE.remove(), IE[EE] = pE
      } catch {
        return XE
      }
    }
    const ME = {};

    function eE(EE, mE, XE) {
      var uE, OE;
      const pE = null == (uE = ME[EE]) ? void 0 : uE[XE];
      if (pE) return pE.call(mE);
      const lE = LE(EE),
        UE = null == (OE = Object.getOwnPropertyDescriptor(lE, XE)) ? void 0 : OE.get;
      return UE ? ((ME[EE] || (ME[EE] = {}))[XE] = UE, UE.call(mE)) : mE[XE]
    }
    const AE = {};

    function PE(EE, mE, XE) {
      const uE = `${EE}.${String(XE)}`;
      if (AE[uE]) return AE[uE].bind(mE);
      const OE = LE(EE)[XE];
      return "function" !== typeof OE ? mE[XE] : (AE[uE] = OE, OE.bind(mE))
    }
    let oE = Date.now;
    /[1-9][0-9]{12}/.test(Date.now().toString()) || (oE = () => (new Date).getTime());
    const JE = {
      ownerDocument: function(EE) {
        return eE("Node", EE, "ownerDocument")
      },
      childNodes: function(EE) {
        return eE("Node", EE, "childNodes")
      },
      parentNode: function(EE) {
        return eE("Node", EE, "parentNode")
      },
      parentElement: function(EE) {
        return eE("Node", EE, "parentElement")
      },
      textContent: function(EE) {
        return eE("Node", EE, "textContent")
      },
      firstChild: function(EE) {
        return eE("Node", EE, "firstChild")
      },
      lastChild: function(EE) {
        return eE("Node", EE, "lastChild")
      },
      nextSibling: function(EE) {
        return eE("Node", EE, "nextSibling")
      },
      previousSibling: function(EE) {
        return eE("Node", EE, "previousSibling")
      },
      contains: function(EE, mE) {
        return PE("Node", EE, "contains")(mE)
      },
      getRootNode: function(EE) {
        return PE("Node", EE, "getRootNode")()
      },
      host: function(EE) {
        return EE && "host" in EE ? eE("ShadowRoot", EE, "host") : null
      },
      styleSheets: function(EE) {
        return EE.styleSheets
      },
      shadowRoot: function(EE) {
        return EE && "shadowRoot" in EE ? eE("Element", EE, "shadowRoot") : null
      },
      querySelector: function(EE, mE) {
        return eE("Element", EE, "querySelector")(mE)
      },
      querySelectorAll: function(EE, mE) {
        return eE("Element", EE, "querySelectorAll")(mE)
      },
      nowTimestamp: oE,
      mutationObserverCtor: function() {
        return [LE("MutationObserver").constructor, cE.MutationObserver ?? (() => {})]
      },
      patch: function(EE, mE, XE) {
        try {
          if (!(mE in EE)) return () => {};
          const uE = EE[mE],
            OE = XE(uE);
          return "function" === typeof OE && (OE.prototype = OE.prototype || {}, Object.defineProperties(OE, {
            __rrweb_original__: {
              enumerable: !1,
              value: uE
            }
          })), EE[mE] = OE, () => {
            EE[mE] = uE
          }
        } catch {
          return () => {}
        }
      }
    };

    function TE(EE) {
      return EE.nodeType === EE.ELEMENT_NODE
    }

    function yE(EE) {
      const mE = EE && "host" in EE && "mode" in EE && JE.host(EE) || null;
      return Boolean(mE && "shadowRoot" in mE && JE.shadowRoot(mE) === EE)
    }

    function bE(EE) {
      return "[object ShadowRoot]" === Object.prototype.toString.call(EE)
    }

    function HE(EE) {
      try {
        const XE = EE.rules || EE.cssRules;
        if (!XE) return null;
        let uE = EE.href;
        !uE && EE.ownerNode && (uE = EE.ownerNode.baseURI);
        const OE = Array.from(XE, (EE => hE(EE, uE))).join("");
        return (mE = OE).includes(" background-clip: text;") && !mE.includes(" -webkit-background-clip: text;") && (mE = mE.replace(/\sbackground-clip:\s*text;/g, " -webkit-background-clip: text; background-clip: text;")), mE
      } catch (XE) {
        return null
      }
      var mE
    }

    function hE(EE, mE) {
      if (function(EE) {
          return "styleSheet" in EE
        }(EE)) {
        let mE;
        try {
          mE = HE(EE.styleSheet) || function(EE) {
            const {
              cssText: mE
            } = EE;
            if (mE.split('"').length < 3) return mE;
            const XE = ["@import", `url(${JSON.stringify(EE.href)})`];
            return "" === EE.layerName ? XE.push("layer") : EE.layerName && XE.push(`layer(${EE.layerName})`), EE.supportsText && XE.push(`supports(${EE.supportsText})`), EE.media.length && XE.push(EE.media.mediaText), XE.join(" ") + ";"
          }(EE)
        } catch (XE) {
          mE = EE.cssText
        }
        return EE.styleSheet.href ? WE(mE, EE.styleSheet.href) : mE
      } {
        let XE = EE.cssText;
        return function(EE) {
          return "selectorText" in EE
        }(EE) && EE.selectorText.includes(":") && (XE = function(EE) {
          const mE = /(\[(?:[\w-]+)[^\\])(:(?:[\w-]+)\])/gm;
          return EE.replace(mE, "$1\\$2")
        }(XE)), mE ? WE(XE, mE) : XE
      }
    }
    class jE {
      constructor() {
        UE(this, "idNodeMap", new Map), UE(this, "nodeMetaMap", new WeakMap)
      }
      getId(EE) {
        var mE;
        if (!EE) return -1;
        return (null == (mE = this.getMeta(EE)) ? void 0 : mE.id) ?? -1
      }
      Qv(EE) {
        return this.idNodeMap.get(EE) || null
      }
      getIds() {
        return Array.from(this.idNodeMap.keys())
      }
      getMeta(EE) {
        return this.nodeMetaMap.get(EE) || null
      }
      removeNodeFromMap(EE) {
        const mE = this.getId(EE);
        this.idNodeMap.delete(mE), EE.childNodes && EE.childNodes.forEach((EE => this.removeNodeFromMap(EE)))
      }
      has(EE) {
        return this.idNodeMap.has(EE)
      }
      hasNode(EE) {
        return this.nodeMetaMap.has(EE)
      }
      add(EE, mE) {
        const XE = mE.id;
        this.idNodeMap.set(XE, EE), this.nodeMetaMap.set(EE, mE)
      }
      replace(EE, mE) {
        const XE = this.Qv(EE);
        if (XE) {
          const EE = this.nodeMetaMap.get(XE);
          EE && this.nodeMetaMap.set(mE, EE)
        }
        this.idNodeMap.set(EE, mE)
      }
      reset() {
        this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
      }
    }

    function zE() {
      return new jE
    }

    function QE(EE) {
      let {
        element: mE,
        maskInputOptions: XE,
        tagName: uE,
        type: OE,
        value: pE,
        maskInputFn: lE
      } = EE, UE = pE || "";
      const DE = OE && SE(OE);
      return (XE[uE.toLowerCase()] || DE && XE[DE]) && (UE = lE ? lE(UE, mE) : "*".repeat(UE.length)), UE
    }

    function SE(EE) {
      return EE.toLowerCase()
    }
    const iE = "__rrweb_original__";

    function sE(EE) {
      const mE = EE.type;
      return EE.hasAttribute("data-rr-is-password") ? "password" : mE ? SE(mE) : null
    }

    function RE(EE, mE) {
      let XE;
      try {
        XE = new URL(EE, mE ?? window.location.href)
      } catch (OE) {
        return null
      }
      const uE = XE.pathname.match(/\.([0-9a-z]+)(?:$)/i);
      return (null == uE ? void 0 : uE[1]) ?? null
    }
    const BE = /url\((?:(')([^']*)'|(")(.*?)"|([^)]*))\)/gm,
      fE = /^(?:[a-z+]+:)?\/\//i,
      KE = /^www\..*/i,
      gE = /^(data:)([^,]*),(.*)/i;

    function WE(EE, mE) {
      return (EE || "").replace(BE, ((EE, XE, uE, OE, pE, lE) => {
        const UE = uE || pE || lE,
          DE = XE || OE || "";
        if (!UE) return EE;
        if (fE.test(UE) || KE.test(UE)) return `url(${DE}${UE}${DE})`;
        if (gE.test(UE)) return `url(${DE}${UE}${DE})`;
        if ("/" === UE[0]) return `url(${DE}${function(EE){let mE="";return mE=EE.indexOf("//")>-1?EE.split("/").slice(0,3).join("/"):EE.split("/")[0],mE=mE.split("?")[0],mE}(mE)+UE}${DE})`;
        const qE = UE.split("#")[0],
          CE = UE.substring(qE.length),
          IE = mE.split("#")[0].split("/"),
          cE = qE.split("/");
        IE.pop();
        for (const mE of cE) "." !== mE && (".." === mE ? IE.pop() : IE.push(mE));
        return `url(${DE}${IE.join("/")}${CE}${DE})`
      }))
    }
    const xE = "(?:/\\*[^*]*\\*/)|[\\s;]",
      NE = new RegExp(`${xE}|\\b(0)px?`, "g"),
      FE = new RegExp(xE, "g");

    function wE(EE) {
      return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? EE.replace(FE, "") : EE.replace(NE, "$1")
    }

    function GE(EE, mE) {
      return function(EE, mE) {
        let XE = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const uE = Array.from(mE.childNodes),
          OE = [];
        let pE = 0;
        if (uE.length > 1 && EE && "string" === typeof EE) {
          let mE = wE(EE, XE);
          const lE = mE.length / EE.length;
          for (let UE = 1; UE < uE.length; UE++)
            if (uE[UE].textContent && "string" === typeof uE[UE].textContent) {
              const DE = wE(uE[UE].textContent, XE),
                qE = 100;
              let CE = 3;
              for (; CE < DE.length && (DE[CE].match(/[a-zA-Z0-9]/) || -1 !== DE.indexOf(DE.substring(0, CE), 1)); CE++);
              for (; CE < DE.length; CE++) {
                let IE = DE.substring(0, CE),
                  cE = mE.split(IE),
                  LE = -1;
                if (2 === cE.length) LE = cE[0].length;
                else if (cE.length > 2 && "" === cE[0] && "" !== uE[UE - 1].textContent) LE = mE.indexOf(IE, 1);
                else if (1 === cE.length) {
                  if (IE = IE.substring(0, IE.length - 1), cE = mE.split(IE), cE.length <= 1) return OE.push(EE), OE;
                  CE = qE + 1
                } else CE === DE.length - 1 && (LE = mE.indexOf(IE));
                if (cE.length >= 2 && CE > qE) {
                  const EE = uE[UE - 1].textContent;
                  if (EE && "string" === typeof EE) {
                    const XE = wE(EE).length;
                    LE = mE.indexOf(IE, XE)
                  } - 1 === LE && (LE = cE[0].length)
                }
                if (-1 !== LE) {
                  let UE = Math.floor(LE / lE);
                  for (; UE > 0 && UE < EE.length;) {
                    if (pE += 1, pE > 50 * uE.length) return OE.push(EE), OE;
                    const DE = wE(EE.substring(0, UE), XE);
                    if (DE.length === LE) {
                      OE.push(EE.substring(0, UE)), EE = EE.substring(UE), mE = mE.substring(LE);
                      break
                    }
                    DE.length < LE ? UE += Math.max(1, Math.floor((LE - DE.length) / lE)) : UE -= Math.max(1, Math.floor((DE.length - LE) * lE))
                  }
                  break
                }
              }
            }
        }
        return OE.push(EE), OE
      }(EE, mE).join("/* rr_split */")
    }
    let vE = 1;
    const nE = new RegExp("[^a-z0-9-_:]");

    function VE() {
      return vE++
    }
    let YE, kE;
    const rE = /^[^ \t\n\r\u000c]+/,
      ZE = /^[, \t\n\r\u000c]+/;
    const dE = new WeakMap;

    function aE(EE, mE) {
      return mE && "" !== mE.trim() ? Em(EE, mE) : mE
    }

    function tE(EE) {
      return Boolean("svg" === EE.tagName || EE.ownerSVGElement)
    }

    function Em(EE, mE) {
      let XE = dE.get(EE);
      if (XE || (XE = EE.createElement("a"), dE.set(EE, XE)), mE) {
        if (mE.startsWith("blob:") || mE.startsWith("data:")) return mE
      } else mE = "";
      return XE.setAttribute("href", mE), XE.href
    }

    function mm(EE, mE, XE, uE) {
      return uE ? "src" === XE || "href" === XE && ("use" !== mE || "#" !== uE[0]) || "xlink:href" === XE && "#" !== uE[0] || "background" === XE && ["table", "td", "th"].includes(mE) ? aE(EE, uE) : "srcset" === XE ? function(EE, mE) {
        if ("" === mE.trim()) return mE;
        let XE = 0;

        function uE(EE) {
          let uE;
          const OE = EE.exec(mE.substring(XE));
          return OE ? (uE = OE[0], XE += uE.length, uE) : ""
        }
        const OE = [];
        for (; uE(ZE), !(XE >= mE.length);) {
          let pE = uE(rE);
          if ("," === pE.slice(-1)) pE = aE(EE, pE.substring(0, pE.length - 1)), OE.push(pE);
          else {
            let uE = "";
            pE = aE(EE, pE);
            let lE = !1;
            for (;;) {
              const EE = mE.charAt(XE);
              if ("" === EE) {
                OE.push((pE + uE).trim());
                break
              }
              if (lE) ")" === EE && (lE = !1);
              else {
                if ("," === EE) {
                  XE += 1, OE.push((pE + uE).trim());
                  break
                }
                "(" === EE && (lE = !0)
              }
              uE += EE, XE += 1
            }
          }
        }
        return OE.join(", ")
      }(EE, uE) : "style" === XE ? WE(uE, Em(EE)) : "object" === mE && "data" === XE ? aE(EE, uE) : uE : uE
    }

    function Xm(EE, mE, XE) {
      return ["video", "audio"].includes(EE) && "autoplay" === SE(mE)
    }

    function um(EE, mE, XE) {
      if (!EE) return !1;
      if (EE.nodeType !== EE.ELEMENT_NODE) return !!XE && um(JE.parentNode(EE), mE, XE);
      for (let uE = EE.classList.length; uE--;) {
        const XE = EE.classList[uE];
        if (mE.test(XE)) return !0
      }
      return !!XE && um(JE.parentNode(EE), mE, XE)
    }

    function Om(EE, mE, XE, uE) {
      let OE;
      if (TE(EE)) {
        if (OE = EE, !JE.childNodes(OE).length) return !1
      } else {
        if (null === JE.parentElement(EE)) return !1;
        OE = JE.parentElement(EE)
      }
      try {
        if ("string" === typeof mE) {
          if (uE) {
            if (OE.closest(`.${mE}`)) return !0
          } else if (OE.classList.contains(mE)) return !0
        } else if (um(OE, mE, uE)) return !0;
        if (XE)
          if (uE) {
            if (OE.closest(XE)) return !0
          } else if (OE.matches(XE)) return !0
      } catch (pE) {}
      return !1
    }

    function pm(EE, mE) {
      const {
        doc: XE,
        mirror: uE,
        blockClass: OE,
        blockSelector: pE,
        needsMask: lE,
        inlineStylesheet: UE,
        maskInputOptions: qE = {},
        maskTextFn: CE,
        maskInputFn: IE,
        dataURLOptions: cE = {},
        inlineImages: LE,
        recordCanvas: ME,
        keepIframeSrcFn: eE,
        newlyAddedElement: AE = !1,
        cssCaptured: PE = !1
      } = mE, oE = function(EE, mE) {
        if (!mE.hasNode(EE)) return;
        const XE = mE.getId(EE);
        return 1 === XE ? void 0 : XE
      }(XE, uE);
      switch (EE.nodeType) {
        case EE.DOCUMENT_NODE:
          return "CSS1Compat" !== EE.compatMode ? {
            type: DE.Document,
            childNodes: [],
            compatMode: EE.compatMode
          } : {
            type: DE.Document,
            childNodes: []
          };
        case EE.DOCUMENT_TYPE_NODE:
          return {
            type: DE.DocumentType, name: EE.name, publicId: EE.publicId, systemId: EE.systemId, rootId: oE
          };
        case EE.ELEMENT_NODE:
          return function(EE, mE) {
            const {
              doc: XE,
              blockClass: uE,
              blockSelector: OE,
              inlineStylesheet: pE,
              maskInputOptions: lE = {},
              maskInputFn: UE,
              dataURLOptions: qE = {},
              inlineImages: CE,
              recordCanvas: IE,
              keepIframeSrcFn: cE,
              newlyAddedElement: LE = !1,
              rootId: ME
            } = mE, eE = function(EE, mE, XE) {
              try {
                if ("string" === typeof mE) {
                  if (EE.classList.contains(mE)) return !0
                } else
                  for (let XE = EE.classList.length; XE--;) {
                    const uE = EE.classList[XE];
                    if (mE.test(uE)) return !0
                  }
                if (XE) return EE.matches(XE)
              } catch (uE) {}
              return !1
            }(EE, uE, OE), AE = function(EE) {
              if (EE instanceof HTMLFormElement) return "form";
              const mE = SE(EE.tagName);
              return nE.test(mE) ? "div" : mE
            }(EE);
            let PE = {};
            const oE = EE.attributes.length;
            for (let DE = 0; DE < oE; DE++) {
              const mE = EE.attributes[DE];
              Xm(AE, mE.name, mE.value) || (PE[mE.name] = mm(XE, AE, SE(mE.name), mE.value))
            }
            if ("link" === AE && pE) {
              const mE = Array.from(XE.styleSheets).find((mE => mE.href === EE.href));
              let uE = null;
              mE && (uE = HE(mE)), uE && (delete PE.rel, delete PE.href, PE._cssText = uE)
            }
            if ("style" === AE && EE.sheet) {
              let mE = HE(EE.sheet);
              mE && (EE.childNodes.length > 1 && (mE = GE(mE, EE)), PE._cssText = mE)
            }
            if (["input", "textarea", "select"].includes(AE)) {
              const mE = EE.value,
                XE = EE.checked;
              "radio" !== PE.type && "checkbox" !== PE.type && "submit" !== PE.type && "button" !== PE.type && mE ? PE.value = QE({
                element: EE,
                type: sE(EE),
                tagName: AE,
                value: mE,
                maskInputOptions: lE,
                maskInputFn: UE
              }) : XE && (PE.checked = XE)
            }
            "option" === AE && (EE.selected && !lE.select ? PE.selected = !0 : delete PE.selected);
            "dialog" === AE && EE.open && (PE.rr_open_mode = EE.matches("dialog:modal") ? "modal" : "non-modal");
            if ("canvas" === AE && IE)
              if ("2d" === EE.__context)(function(EE) {
                const mE = EE.getContext("2d");
                if (!mE) return !0;
                for (let XE = 0; XE < EE.width; XE += 50)
                  for (let uE = 0; uE < EE.height; uE += 50) {
                    const OE = mE.getImageData,
                      pE = iE in OE ? OE[iE] : OE;
                    if (new Uint32Array(pE.call(mE, XE, uE, Math.min(50, EE.width - XE), Math.min(50, EE.height - uE)).data.buffer).some((EE => 0 !== EE))) return !1
                  }
                return !0
              })(EE) || (PE.rr_dataURL = EE.toDataURL(qE.type, qE.quality));
              else if (!("__context" in EE)) {
              const mE = EE.toDataURL(qE.type, qE.quality),
                uE = XE.createElement("canvas");
              uE.width = EE.width, uE.height = EE.height;
              mE !== uE.toDataURL(qE.type, qE.quality) && (PE.rr_dataURL = mE)
            }
            if ("img" === AE && CE) {
              YE || (YE = XE.createElement("canvas"), kE = YE.getContext("2d"));
              const mE = EE,
                uE = mE.currentSrc || mE.getAttribute("src") || "<unknown-src>",
                OE = mE.crossOrigin,
                pE = () => {
                  mE.removeEventListener("load", pE);
                  try {
                    YE.width = mE.naturalWidth, YE.height = mE.naturalHeight, kE.drawImage(mE, 0, 0), PE.rr_dataURL = YE.toDataURL(qE.type, qE.quality)
                  } catch (EE) {
                    if ("anonymous" !== mE.crossOrigin) return mE.crossOrigin = "anonymous", void(mE.complete && 0 !== mE.naturalWidth ? pE() : mE.addEventListener("load", pE));
                    console.warn(`Cannot inline img src=${uE}! Error: ${EE}`)
                  }
                  "anonymous" === mE.crossOrigin && (OE ? PE.crossOrigin = OE : mE.removeAttribute("crossorigin"))
                };
              mE.complete && 0 !== mE.naturalWidth ? pE() : mE.addEventListener("load", pE)
            }
            if (["audio", "video"].includes(AE)) {
              const mE = PE;
              mE.rr_mediaState = EE.paused ? "paused" : "played", mE.rr_mediaCurrentTime = EE.currentTime, mE.rr_mediaPlaybackRate = EE.playbackRate, mE.rr_mediaMuted = EE.muted, mE.rr_mediaLoop = EE.loop, mE.rr_mediaVolume = EE.volume
            }
            LE || (EE.scrollLeft && (PE.rr_scrollLeft = EE.scrollLeft), EE.scrollTop && (PE.rr_scrollTop = EE.scrollTop));
            if (eE) {
              const {
                width: mE,
                height: XE
              } = EE.getBoundingClientRect();
              PE = {
                class: PE.class,
                rr_width: `${mE}px`,
                rr_height: `${XE}px`
              }
            }
            "iframe" !== AE || cE(PE.src) || (EE.contentDocument || (PE.rr_src = PE.src), delete PE.src);
            let JE;
            try {
              customElements.get(AE) && (JE = !0)
            } catch (TE) {}
            return {
              type: DE.Element,
              tagName: AE,
              attributes: PE,
              childNodes: [],
              isSVG: tE(EE) || void 0,
              needBlock: eE,
              rootId: ME,
              isCustom: JE
            }
          }(EE, {
            doc: XE,
            blockClass: OE,
            blockSelector: pE,
            inlineStylesheet: UE,
            maskInputOptions: qE,
            maskInputFn: IE,
            dataURLOptions: cE,
            inlineImages: LE,
            recordCanvas: ME,
            keepIframeSrcFn: eE,
            newlyAddedElement: AE,
            rootId: oE
          });
        case EE.TEXT_NODE:
          return function(EE, mE) {
            const {
              needsMask: XE,
              maskTextFn: uE,
              rootId: OE,
              cssCaptured: pE
            } = mE, lE = JE.parentNode(EE), UE = lE && lE.tagName;
            let qE = "";
            const CE = "STYLE" === UE || void 0,
              IE = "SCRIPT" === UE || void 0;
            IE ? qE = "SCRIPT_PLACEHOLDER" : pE || (qE = JE.textContent(EE), CE && qE && (qE = WE(qE, Em(mE.doc))));
            !CE && !IE && qE && XE && (qE = uE ? uE(qE, JE.parentElement(EE)) : qE.replace(/[\S]/g, "*"));
            return {
              type: DE.Text,
              textContent: qE || "",
              rootId: OE
            }
          }(EE, {
            doc: XE,
            needsMask: lE,
            maskTextFn: CE,
            rootId: oE,
            cssCaptured: PE
          });
        case EE.CDATA_SECTION_NODE:
          return {
            type: DE.CDATA, textContent: "", rootId: oE
          };
        case EE.COMMENT_NODE:
          return {
            type: DE.Comment, textContent: JE.textContent(EE) || "", rootId: oE
          };
        default:
          return !1
      }
    }

    function lm(EE) {
      return void 0 === EE || null === EE ? "" : EE.toLowerCase()
    }

    function Um(EE) {
      return !0 === EE || "all" === EE ? {
        script: !0,
        comment: !0,
        headFavicon: !0,
        headWhitespace: !0,
        headMetaSocial: !0,
        headMetaRobots: !0,
        headMetaHttpEquiv: !0,
        headMetaVerification: !0,
        headMetaAuthorship: "all" === EE,
        headMetaDescKeywords: "all" === EE,
        headTitleMutations: "all" === EE
      } : EE || {}
    }

    function Dm(EE, mE) {
      const {
        doc: XE,
        mirror: uE,
        blockClass: OE,
        blockSelector: pE,
        maskTextClass: lE,
        maskTextSelector: UE,
        skipChild: qE = !1,
        inlineStylesheet: CE = !0,
        maskInputOptions: IE = {},
        maskTextFn: cE,
        maskInputFn: LE,
        slimDOMOptions: ME,
        dataURLOptions: eE = {},
        inlineImages: AE = !1,
        recordCanvas: PE = !1,
        onSerialize: oE,
        onIframeLoad: HE,
        iframeLoadTimeout: hE = 5e3,
        onStylesheetLoad: jE,
        stylesheetLoadTimeout: zE = 5e3,
        keepIframeSrcFn: QE = () => !1,
        newlyAddedElement: SE = !1,
        cssCaptured: iE = !1
      } = mE;
      let {
        needsMask: sE
      } = mE, {
        preserveWhiteSpace: BE = !0
      } = mE;
      if (!sE) {
        sE = Om(EE, lE, UE, void 0 === sE)
      }
      const fE = pm(EE, {
        doc: XE,
        mirror: uE,
        blockClass: OE,
        blockSelector: pE,
        needsMask: sE,
        inlineStylesheet: CE,
        maskInputOptions: IE,
        maskTextFn: cE,
        maskInputFn: LE,
        dataURLOptions: eE,
        inlineImages: AE,
        recordCanvas: PE,
        keepIframeSrcFn: QE,
        newlyAddedElement: SE,
        cssCaptured: iE
      });
      if (!fE) return console.warn(EE, "not serialized"), null;
      let KE;
      KE = uE.hasNode(EE) ? uE.getId(EE) : function(EE, mE) {
        if (mE.comment && EE.type === DE.Comment) return !0;
        if (EE.type === DE.Element) {
          if (mE.script && ("script" === EE.tagName || "link" === EE.tagName && ("preload" === EE.attributes.rel && "script" === EE.attributes.as || "modulepreload" === EE.attributes.rel) || "link" === EE.tagName && "prefetch" === EE.attributes.rel && "string" === typeof EE.attributes.href && "js" === RE(EE.attributes.href))) return !0;
          if (mE.headFavicon && ("link" === EE.tagName && "shortcut icon" === EE.attributes.rel || "meta" === EE.tagName && (lm(EE.attributes.name).match(/^msapplication-tile(image|color)$/) || "application-name" === lm(EE.attributes.name) || "icon" === lm(EE.attributes.rel) || "apple-touch-icon" === lm(EE.attributes.rel) || "shortcut icon" === lm(EE.attributes.rel)))) return !0;
          if ("meta" === EE.tagName) {
            if (mE.headMetaDescKeywords && lm(EE.attributes.name).match(/^description|keywords$/)) return !0;
            if (mE.headMetaSocial && (lm(EE.attributes.property).match(/^(og|twitter|fb):/) || lm(EE.attributes.name).match(/^(og|twitter):/) || "pinterest" === lm(EE.attributes.name))) return !0;
            if (mE.headMetaRobots && ("robots" === lm(EE.attributes.name) || "googlebot" === lm(EE.attributes.name) || "bingbot" === lm(EE.attributes.name))) return !0;
            if (mE.headMetaHttpEquiv && void 0 !== EE.attributes["http-equiv"]) return !0;
            if (mE.headMetaAuthorship && ("author" === lm(EE.attributes.name) || "generator" === lm(EE.attributes.name) || "framework" === lm(EE.attributes.name) || "publisher" === lm(EE.attributes.name) || "progid" === lm(EE.attributes.name) || lm(EE.attributes.property).match(/^article:/) || lm(EE.attributes.property).match(/^product:/))) return !0;
            if (mE.headMetaVerification && ("google-site-verification" === lm(EE.attributes.name) || "yandex-verification" === lm(EE.attributes.name) || "csrf-token" === lm(EE.attributes.name) || "p:domain_verify" === lm(EE.attributes.name) || "verify-v1" === lm(EE.attributes.name) || "verification" === lm(EE.attributes.name) || "shopify-checkout-api-token" === lm(EE.attributes.name))) return !0
          }
        }
        return !1
      }(fE, ME) || !BE && fE.type === DE.Text && !fE.textContent.replace(/^\s+|\s+$/gm, "").length ? -2 : VE();
      const gE = Object.assign(fE, {
        id: KE
      });
      if (uE.add(EE, gE), -2 === KE) return null;
      oE && oE(EE);
      let WE = !qE;
      if (gE.type === DE.Element) {
        WE = WE && !gE.needBlock, delete gE.needBlock;
        const mE = JE.shadowRoot(EE);
        mE && bE(mE) && (gE.isShadowHost = !0)
      }
      if ((gE.type === DE.Document || gE.type === DE.Element) && WE) {
        ME.headWhitespace && gE.type === DE.Element && "head" === gE.tagName && (BE = !1);
        const mE = {
          doc: XE,
          mirror: uE,
          blockClass: OE,
          blockSelector: pE,
          needsMask: sE,
          maskTextClass: lE,
          maskTextSelector: UE,
          skipChild: qE,
          inlineStylesheet: CE,
          maskInputOptions: IE,
          maskTextFn: cE,
          maskInputFn: LE,
          slimDOMOptions: ME,
          dataURLOptions: eE,
          inlineImages: AE,
          recordCanvas: PE,
          preserveWhiteSpace: BE,
          onSerialize: oE,
          onIframeLoad: HE,
          iframeLoadTimeout: hE,
          onStylesheetLoad: jE,
          stylesheetLoadTimeout: zE,
          keepIframeSrcFn: QE,
          cssCaptured: !1
        };
        if (gE.type === DE.Element && "textarea" === gE.tagName && void 0 !== gE.attributes.value);
        else {
          gE.type === DE.Element && void 0 !== gE.attributes._cssText && "string" === typeof gE.attributes._cssText && (mE.cssCaptured = !0);
          for (const XE of Array.from(JE.childNodes(EE))) {
            const EE = Dm(XE, mE);
            EE && gE.childNodes.push(EE)
          }
        }
        let yE = null;
        if (TE(EE) && (yE = JE.shadowRoot(EE)))
          for (const EE of Array.from(JE.childNodes(yE))) {
            const XE = Dm(EE, mE);
            XE && (bE(yE) && (XE.isShadow = !0), gE.childNodes.push(XE))
          }
      }
      const xE = JE.parentNode(EE);
      return xE && yE(xE) && bE(xE) && (gE.isShadow = !0), gE.type === DE.Element && "iframe" === gE.tagName && function(EE, mE, XE) {
        const uE = EE.contentWindow;
        if (!uE) return;
        let OE, pE = !1;
        try {
          OE = uE.document.readyState
        } catch (UE) {
          return
        }
        if ("complete" !== OE) {
          const uE = setTimeout((() => {
            pE || (mE(), pE = !0)
          }), XE);
          return void EE.addEventListener("load", (() => {
            clearTimeout(uE), pE = !0, mE()
          }))
        }
        const lE = "about:blank";
        if (uE.location.href !== lE || EE.src === lE || "" === EE.src) return setTimeout(mE, 0), EE.addEventListener("load", mE);
        EE.addEventListener("load", mE)
      }(EE, (() => {
        const mE = EE.contentDocument;
        if (mE && HE) {
          const XE = Dm(mE, {
            doc: mE,
            mirror: uE,
            blockClass: OE,
            blockSelector: pE,
            needsMask: sE,
            maskTextClass: lE,
            maskTextSelector: UE,
            skipChild: !1,
            inlineStylesheet: CE,
            maskInputOptions: IE,
            maskTextFn: cE,
            maskInputFn: LE,
            slimDOMOptions: ME,
            dataURLOptions: eE,
            inlineImages: AE,
            recordCanvas: PE,
            preserveWhiteSpace: BE,
            onSerialize: oE,
            onIframeLoad: HE,
            iframeLoadTimeout: hE,
            onStylesheetLoad: jE,
            stylesheetLoadTimeout: zE,
            keepIframeSrcFn: QE
          });
          XE && HE(EE, XE)
        }
      }), hE), gE.type === DE.Element && "link" === gE.tagName && "string" === typeof gE.attributes.rel && ("stylesheet" === gE.attributes.rel || "preload" === gE.attributes.rel && "string" === typeof gE.attributes.href && "css" === RE(gE.attributes.href)) && function(EE, mE, XE) {
        let uE, OE = !1;
        try {
          uE = EE.sheet
        } catch (lE) {
          return
        }
        if (uE) return;
        const pE = setTimeout((() => {
          OE || (mE(), OE = !0)
        }), XE);
        EE.addEventListener("load", (() => {
          clearTimeout(pE), OE = !0, mE()
        }))
      }(EE, (() => {
        if (jE) {
          const mE = Dm(EE, {
            doc: XE,
            mirror: uE,
            blockClass: OE,
            blockSelector: pE,
            needsMask: sE,
            maskTextClass: lE,
            maskTextSelector: UE,
            skipChild: !1,
            inlineStylesheet: CE,
            maskInputOptions: IE,
            maskTextFn: cE,
            maskInputFn: LE,
            slimDOMOptions: ME,
            dataURLOptions: eE,
            inlineImages: AE,
            recordCanvas: PE,
            preserveWhiteSpace: BE,
            onSerialize: oE,
            onIframeLoad: HE,
            iframeLoadTimeout: hE,
            onStylesheetLoad: jE,
            stylesheetLoadTimeout: zE,
            keepIframeSrcFn: QE
          });
          mE && jE(EE, mE)
        }
      }), zE), gE
    }
    const qm = new RegExp(/(max|min)-device-(width|height)/.source, "g"),
      Cm = {
        postcssPlugin: "postcss-custom-selectors",
        prepare: () => ({
          postcssPlugin: "postcss-custom-selectors",
          AtRule: function(EE) {
            EE.params.match(qm) && (EE.params = EE.params.replace(qm, "$1-$2"))
          }
        })
      },
      Im = {
        postcssPlugin: "postcss-hover-classes",
        prepare: function() {
          const EE = [];
          return {
            Rule: function(mE) {
              -1 === EE.indexOf(mE) && (EE.push(mE), mE.selectors.forEach((function(EE) {
                EE.includes(":hover") && (mE.selector += ",\n" + EE.replace(/:hover/g, ".\\:hover"))
              })))
            }
          }
        }
      };

    function cm(EE) {
      return EE && EE.__esModule && Object.prototype.hasOwnProperty.call(EE, "default") ? EE.default : EE
    }

    function Lm(EE) {
      if (EE.__esModule) return EE;
      var mE = EE.default;
      if ("function" == typeof mE) {
        var XE = function EE() {
          return this instanceof EE ? Reflect.construct(mE, arguments, this.constructor) : mE.apply(this, arguments)
        };
        XE.prototype = mE.prototype
      } else XE = {};
      return Object.defineProperty(XE, "__esModule", {
        value: !0
      }), Object.keys(EE).forEach((function(mE) {
        var uE = Object.getOwnPropertyDescriptor(EE, mE);
        Object.defineProperty(XE, mE, uE.get ? uE : {
          enumerable: !0,
          get: function() {
            return EE[mE]
          }
        })
      })), XE
    }
    var Mm, em = {
      exports: {}
    };

    function Am() {
      if (Mm) return em.exports;
      Mm = 1;
      var EE = String,
        mE = function() {
          return {
            isColorSupported: !1,
            reset: EE,
            bold: EE,
            dim: EE,
            italic: EE,
            underline: EE,
            inverse: EE,
            hidden: EE,
            strikethrough: EE,
            black: EE,
            red: EE,
            green: EE,
            yellow: EE,
            blue: EE,
            magenta: EE,
            cyan: EE,
            white: EE,
            gray: EE,
            bgBlack: EE,
            bgRed: EE,
            bgGreen: EE,
            bgYellow: EE,
            bgBlue: EE,
            bgMagenta: EE,
            bgCyan: EE,
            bgWhite: EE
          }
        };
      return em.exports = mE(), em.exports.createColors = mE, em.exports
    }
    const Pm = Lm(Object.freeze(Object.defineProperty({
      __proto__: null,
      default: {}
    }, Symbol.toStringTag, {
      value: "Module"
    })));
    var om, Jm;

    function Tm() {
      if (Jm) return om;
      Jm = 1;
      let EE = Am(),
        mE = Pm;
      class XE extends Error {
        constructor(EE, mE, uE, OE, pE, lE) {
          super(EE), this.name = "CssSyntaxError", this.reason = EE, pE && (this.file = pE), OE && (this.source = OE), lE && (this.plugin = lE), "undefined" !== typeof mE && "undefined" !== typeof uE && ("number" === typeof mE ? (this.line = mE, this.column = uE) : (this.line = mE.line, this.column = mE.column, this.endLine = uE.line, this.endColumn = uE.column)), this.setMessage(), Error.captureStackTrace && Error.captureStackTrace(this, XE)
        }
        setMessage() {
          this.message = this.plugin ? this.plugin + ": " : "", this.message += this.file ? this.file : "<css input>", "undefined" !== typeof this.line && (this.message += ":" + this.line + ":" + this.column), this.message += ": " + this.reason
        }
        showSourceCode(XE) {
          if (!this.source) return "";
          let uE = this.source;
          null == XE && (XE = EE.isColorSupported), mE && XE && (uE = mE(uE));
          let OE, pE, lE = uE.split(/\r?\n/),
            UE = Math.max(this.line - 3, 0),
            DE = Math.min(this.line + 2, lE.length),
            qE = String(DE).length;
          if (XE) {
            let {
              bold: mE,
              gray: XE,
              red: uE
            } = EE.createColors(!0);
            OE = EE => mE(uE(EE)), pE = EE => XE(EE)
          } else OE = pE = EE => EE;
          return lE.slice(UE, DE).map(((EE, mE) => {
            let XE = UE + 1 + mE,
              uE = " " + (" " + XE).slice(-qE) + " | ";
            if (XE === this.line) {
              let mE = pE(uE.replace(/\d/g, " ")) + EE.slice(0, this.column - 1).replace(/[^\t]/g, " ");
              return OE(">") + pE(uE) + EE + "\n " + mE + OE("^")
            }
            return " " + pE(uE) + EE
          })).join("\n")
        }
        toString() {
          let EE = this.showSourceCode();
          return EE && (EE = "\n\n" + EE + "\n"), this.name + ": " + this.message + EE
        }
      }
      return om = XE, XE.default = XE, om
    }
    var ym, bm, Hm, hm, jm, zm, Qm, Sm, im, sm, Rm, Bm, fm, Km, gm, Wm, xm, Nm, Fm, wm, Gm, nm, Vm, Ym, km, rm, Zm, dm, am, tm, EX, mX, XX, uX, OX, pX, lX, UX, DX, qX, CX, IX, cX, LX, MX, eX, AX, PX, oX, JX, TX, yX, bX, HX = {};

    function hX() {
      return ym || (ym = 1, HX.isClean = Symbol("isClean"), HX.my = Symbol("my")), HX
    }

    function jX() {
      if (Hm) return bm;
      Hm = 1;
      const EE = {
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
      class mE {
        constructor(EE) {
          this.builder = EE
        }
        atrule(EE, mE) {
          let XE = "@" + EE.name,
            uE = EE.params ? this.rawValue(EE, "params") : "";
          if ("undefined" !== typeof EE.raws.afterName ? XE += EE.raws.afterName : uE && (XE += " "), EE.nodes) this.block(EE, XE + uE);
          else {
            let OE = (EE.raws.between || "") + (mE ? ";" : "");
            this.builder(XE + uE + OE, EE)
          }
        }
        beforeAfter(EE, mE) {
          let XE;
          XE = "decl" === EE.type ? this.raw(EE, null, "beforeDecl") : "comment" === EE.type ? this.raw(EE, null, "beforeComment") : "before" === mE ? this.raw(EE, null, "beforeRule") : this.raw(EE, null, "beforeClose");
          let uE = EE.parent,
            OE = 0;
          for (; uE && "root" !== uE.type;) OE += 1, uE = uE.parent;
          if (XE.includes("\n")) {
            let mE = this.raw(EE, null, "indent");
            if (mE.length)
              for (let EE = 0; EE < OE; EE++) XE += mE
          }
          return XE
        }
        block(EE, mE) {
          let XE, uE = this.raw(EE, "between", "beforeOpen");
          this.builder(mE + uE + "{", EE, "start"), EE.nodes && EE.nodes.length ? (this.body(EE), XE = this.raw(EE, "after")) : XE = this.raw(EE, "after", "emptyBody"), XE && this.builder(XE), this.builder("}", EE, "end")
        }
        body(EE) {
          let mE = EE.nodes.length - 1;
          for (; mE > 0 && "comment" === EE.nodes[mE].type;) mE -= 1;
          let XE = this.raw(EE, "semicolon");
          for (let uE = 0; uE < EE.nodes.length; uE++) {
            let OE = EE.nodes[uE],
              pE = this.raw(OE, "before");
            pE && this.builder(pE), this.stringify(OE, mE !== uE || XE)
          }
        }
        comment(EE) {
          let mE = this.raw(EE, "left", "commentLeft"),
            XE = this.raw(EE, "right", "commentRight");
          this.builder("/*" + mE + EE.text + XE + "*/", EE)
        }
        decl(EE, mE) {
          let XE = this.raw(EE, "between", "colon"),
            uE = EE.prop + XE + this.rawValue(EE, "value");
          EE.important && (uE += EE.raws.important || " !important"), mE && (uE += ";"), this.builder(uE, EE)
        }
        document(EE) {
          this.body(EE)
        }
        raw(mE, XE, uE) {
          let OE;
          if (uE || (uE = XE), XE && (OE = mE.raws[XE], "undefined" !== typeof OE)) return OE;
          let pE = mE.parent;
          if ("before" === uE) {
            if (!pE || "root" === pE.type && pE.first === mE) return "";
            if (pE && "document" === pE.type) return ""
          }
          if (!pE) return EE[uE];
          let lE = mE.root();
          if (lE.rawCache || (lE.rawCache = {}), "undefined" !== typeof lE.rawCache[uE]) return lE.rawCache[uE];
          if ("before" === uE || "after" === uE) return this.beforeAfter(mE, uE);
          {
            let EE = "raw" + ((UE = uE)[0].toUpperCase() + UE.slice(1));
            this[EE] ? OE = this[EE](lE, mE) : lE.walk((EE => {
              if (OE = EE.raws[XE], "undefined" !== typeof OE) return !1
            }))
          }
          var UE;
          return "undefined" === typeof OE && (OE = EE[uE]), lE.rawCache[uE] = OE, OE
        }
        rawBeforeClose(EE) {
          let mE;
          return EE.walk((EE => {
            if (EE.nodes && EE.nodes.length > 0 && "undefined" !== typeof EE.raws.after) return mE = EE.raws.after, mE.includes("\n") && (mE = mE.replace(/[^\n]+$/, "")), !1
          })), mE && (mE = mE.replace(/\S/g, "")), mE
        }
        rawBeforeComment(EE, mE) {
          let XE;
          return EE.walkComments((EE => {
            if ("undefined" !== typeof EE.raws.before) return XE = EE.raws.before, XE.includes("\n") && (XE = XE.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof XE ? XE = this.raw(mE, null, "beforeDecl") : XE && (XE = XE.replace(/\S/g, "")), XE
        }
        rawBeforeDecl(EE, mE) {
          let XE;
          return EE.walkDecls((EE => {
            if ("undefined" !== typeof EE.raws.before) return XE = EE.raws.before, XE.includes("\n") && (XE = XE.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof XE ? XE = this.raw(mE, null, "beforeRule") : XE && (XE = XE.replace(/\S/g, "")), XE
        }
        rawBeforeOpen(EE) {
          let mE;
          return EE.walk((EE => {
            if ("decl" !== EE.type && (mE = EE.raws.between, "undefined" !== typeof mE)) return !1
          })), mE
        }
        rawBeforeRule(EE) {
          let mE;
          return EE.walk((XE => {
            if (XE.nodes && (XE.parent !== EE || EE.first !== XE) && "undefined" !== typeof XE.raws.before) return mE = XE.raws.before, mE.includes("\n") && (mE = mE.replace(/[^\n]+$/, "")), !1
          })), mE && (mE = mE.replace(/\S/g, "")), mE
        }
        rawColon(EE) {
          let mE;
          return EE.walkDecls((EE => {
            if ("undefined" !== typeof EE.raws.between) return mE = EE.raws.between.replace(/[^\s:]/g, ""), !1
          })), mE
        }
        rawEmptyBody(EE) {
          let mE;
          return EE.walk((EE => {
            if (EE.nodes && 0 === EE.nodes.length && (mE = EE.raws.after, "undefined" !== typeof mE)) return !1
          })), mE
        }
        rawIndent(EE) {
          if (EE.raws.indent) return EE.raws.indent;
          let mE;
          return EE.walk((XE => {
            let uE = XE.parent;
            if (uE && uE !== EE && uE.parent && uE.parent === EE && "undefined" !== typeof XE.raws.before) {
              let EE = XE.raws.before.split("\n");
              return mE = EE[EE.length - 1], mE = mE.replace(/\S/g, ""), !1
            }
          })), mE
        }
        rawSemicolon(EE) {
          let mE;
          return EE.walk((EE => {
            if (EE.nodes && EE.nodes.length && "decl" === EE.last.type && (mE = EE.raws.semicolon, "undefined" !== typeof mE)) return !1
          })), mE
        }
        rawValue(EE, mE) {
          let XE = EE[mE],
            uE = EE.raws[mE];
          return uE && uE.value === XE ? uE.raw : XE
        }
        root(EE) {
          this.body(EE), EE.raws.after && this.builder(EE.raws.after)
        }
        rule(EE) {
          this.block(EE, this.rawValue(EE, "selector")), EE.raws.ownSemicolon && this.builder(EE.raws.ownSemicolon, EE, "end")
        }
        stringify(EE, mE) {
          if (!this[EE.type]) throw new Error("Unknown AST node type " + EE.type + ". Maybe you need to change PostCSS stringifier.");
          this[EE.type](EE, mE)
        }
      }
      return bm = mE, mE.default = mE, bm
    }

    function zX() {
      if (jm) return hm;
      jm = 1;
      let EE = jX();

      function mE(mE, XE) {
        new EE(XE).stringify(mE)
      }
      return hm = mE, mE.default = mE, hm
    }

    function QX() {
      if (Qm) return zm;
      Qm = 1;
      let {
        isClean: EE,
        my: mE
      } = hX(), XE = Tm(), uE = jX(), OE = zX();

      function pE(EE, mE) {
        let XE = new EE.constructor;
        for (let uE in EE) {
          if (!Object.prototype.hasOwnProperty.call(EE, uE)) continue;
          if ("proxyCache" === uE) continue;
          let OE = EE[uE],
            lE = typeof OE;
          "parent" === uE && "object" === lE ? mE && (XE[uE] = mE) : "source" === uE ? XE[uE] = OE : Array.isArray(OE) ? XE[uE] = OE.map((EE => pE(EE, XE))) : ("object" === lE && null !== OE && (OE = pE(OE)), XE[uE] = OE)
        }
        return XE
      }
      class lE {
        constructor() {
          let XE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          this.raws = {}, this[EE] = !1, this[mE] = !0;
          for (let EE in XE)
            if ("nodes" === EE) {
              this.nodes = [];
              for (let mE of XE[EE]) "function" === typeof mE.clone ? this.append(mE.clone()) : this.append(mE)
            } else this[EE] = XE[EE]
        }
        addToError(EE) {
          if (EE.postcssNode = this, EE.stack && this.source && /\n\s{4}at /.test(EE.stack)) {
            let mE = this.source;
            EE.stack = EE.stack.replace(/\n\s{4}at /, `$&${mE.input.from}:${mE.start.line}:${mE.start.column}$&`)
          }
          return EE
        }
        after(EE) {
          return this.parent.insertAfter(this, EE), this
        }
        assign() {
          let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          for (let mE in EE) this[mE] = EE[mE];
          return this
        }
        before(EE) {
          return this.parent.insertBefore(this, EE), this
        }
        cleanRaws(EE) {
          delete this.raws.before, delete this.raws.after, EE || delete this.raws.between
        }
        clone() {
          let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            mE = pE(this);
          for (let XE in EE) mE[XE] = EE[XE];
          return mE
        }
        cloneAfter() {
          let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            mE = this.clone(EE);
          return this.parent.insertAfter(this, mE), mE
        }
        cloneBefore() {
          let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            mE = this.clone(EE);
          return this.parent.insertBefore(this, mE), mE
        }
        error(EE) {
          let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.source) {
            let {
              end: XE,
              start: uE
            } = this.rangeBy(mE);
            return this.source.input.error(EE, {
              column: uE.column,
              line: uE.line
            }, {
              column: XE.column,
              line: XE.line
            }, mE)
          }
          return new XE(EE)
        }
        getProxyProcessor() {
          return {
            get: (EE, mE) => "proxyOf" === mE ? EE : "root" === mE ? () => EE.root().toProxy() : EE[mE],
            set: (EE, mE, XE) => (EE[mE] === XE || (EE[mE] = XE, "prop" !== mE && "value" !== mE && "name" !== mE && "params" !== mE && "important" !== mE && "text" !== mE || EE.markDirty()), !0)
          }
        }
        markDirty() {
          if (this[EE]) {
            this[EE] = !1;
            let mE = this;
            for (; mE = mE.parent;) mE[EE] = !1
          }
        }
        next() {
          if (!this.parent) return;
          let EE = this.parent.index(this);
          return this.parent.nodes[EE + 1]
        }
        positionBy(EE, mE) {
          let XE = this.source.start;
          if (EE.index) XE = this.positionInside(EE.index, mE);
          else if (EE.word) {
            let uE = (mE = this.toString()).indexOf(EE.word); - 1 !== uE && (XE = this.positionInside(uE, mE))
          }
          return XE
        }
        positionInside(EE, mE) {
          let XE = mE || this.toString(),
            uE = this.source.start.column,
            OE = this.source.start.line;
          for (let pE = 0; pE < EE; pE++) "\n" === XE[pE] ? (uE = 1, OE += 1) : uE += 1;
          return {
            column: uE,
            line: OE
          }
        }
        prev() {
          if (!this.parent) return;
          let EE = this.parent.index(this);
          return this.parent.nodes[EE - 1]
        }
        rangeBy(EE) {
          let mE = {
              column: this.source.start.column,
              line: this.source.start.line
            },
            XE = this.source.end ? {
              column: this.source.end.column + 1,
              line: this.source.end.line
            } : {
              column: mE.column + 1,
              line: mE.line
            };
          if (EE.word) {
            let uE = this.toString(),
              OE = uE.indexOf(EE.word); - 1 !== OE && (mE = this.positionInside(OE, uE), XE = this.positionInside(OE + EE.word.length, uE))
          } else EE.start ? mE = {
            column: EE.start.column,
            line: EE.start.line
          } : EE.index && (mE = this.positionInside(EE.index)), EE.end ? XE = {
            column: EE.end.column,
            line: EE.end.line
          } : "number" === typeof EE.endIndex ? XE = this.positionInside(EE.endIndex) : EE.index && (XE = this.positionInside(EE.index + 1));
          return (XE.line < mE.line || XE.line === mE.line && XE.column <= mE.column) && (XE = {
            column: mE.column + 1,
            line: mE.line
          }), {
            end: XE,
            start: mE
          }
        }
        raw(EE, mE) {
          return (new uE).raw(this, EE, mE)
        }
        remove() {
          return this.parent && this.parent.removeChild(this), this.parent = void 0, this
        }
        replaceWith() {
          if (this.parent) {
            let uE = this,
              OE = !1;
            for (var EE = arguments.length, mE = new Array(EE), XE = 0; XE < EE; XE++) mE[XE] = arguments[XE];
            for (let EE of mE) EE === this ? OE = !0 : OE ? (this.parent.insertAfter(uE, EE), uE = EE) : this.parent.insertBefore(uE, EE);
            OE || this.remove()
          }
          return this
        }
        root() {
          let EE = this;
          for (; EE.parent && "document" !== EE.parent.type;) EE = EE.parent;
          return EE
        }
        toJSON(EE, mE) {
          let XE = {},
            uE = null == mE;
          mE = mE || new Map;
          let OE = 0;
          for (let pE in this) {
            if (!Object.prototype.hasOwnProperty.call(this, pE)) continue;
            if ("parent" === pE || "proxyCache" === pE) continue;
            let EE = this[pE];
            if (Array.isArray(EE)) XE[pE] = EE.map((EE => "object" === typeof EE && EE.toJSON ? EE.toJSON(null, mE) : EE));
            else if ("object" === typeof EE && EE.toJSON) XE[pE] = EE.toJSON(null, mE);
            else if ("source" === pE) {
              let uE = mE.get(EE.input);
              null == uE && (uE = OE, mE.set(EE.input, OE), OE++), XE[pE] = {
                end: EE.end,
                inputId: uE,
                start: EE.start
              }
            } else XE[pE] = EE
          }
          return uE && (XE.inputs = [...mE.keys()].map((EE => EE.toJSON()))), XE
        }
        toProxy() {
          return this.proxyCache || (this.proxyCache = new Proxy(this, this.getProxyProcessor())), this.proxyCache
        }
        toString() {
          let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : OE;
          EE.stringify && (EE = EE.stringify);
          let mE = "";
          return EE(this, (EE => {
            mE += EE
          })), mE
        }
        warn(EE, mE, XE) {
          let uE = {
            node: this
          };
          for (let OE in XE) uE[OE] = XE[OE];
          return EE.warn(mE, uE)
        }
        get proxyOf() {
          return this
        }
      }
      return zm = lE, lE.default = lE, zm
    }

    function SX() {
      if (im) return Sm;
      im = 1;
      let EE = QX();
      class mE extends EE {
        constructor(EE) {
          EE && "undefined" !== typeof EE.value && "string" !== typeof EE.value && (EE = {
            ...EE,
            value: String(EE.value)
          }), super(EE), this.type = "decl"
        }
        get variable() {
          return this.prop.startsWith("--") || "$" === this.prop[0]
        }
      }
      return Sm = mE, mE.default = mE, Sm
    }

    function iX() {
      if (Rm) return sm;
      Rm = 1;
      return sm = {
        nanoid: function() {
          let EE = "",
            mE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 21;
          for (; mE--;) EE += "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict" [64 * Math.random() | 0];
          return EE
        },
        customAlphabet: function(EE) {
          let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 21;
          return function() {
            let XE = "",
              uE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : mE;
            for (; uE--;) XE += EE[Math.random() * EE.length | 0];
            return XE
          }
        }
      }, sm
    }

    function sX() {
      if (fm) return Bm;
      fm = 1;
      let {
        SourceMapConsumer: EE,
        SourceMapGenerator: mE
      } = Pm, {
        existsSync: XE,
        readFileSync: uE
      } = Pm, {
        dirname: OE,
        join: pE
      } = Pm;
      class lE {
        constructor(EE, mE) {
          if (!1 === mE.map) return;
          this.loadAnnotation(EE), this.inline = this.startWith(this.annotation, "data:");
          let XE = mE.map ? mE.map.prev : void 0,
            uE = this.loadMap(mE.from, XE);
          !this.mapFile && mE.from && (this.mapFile = mE.from), this.mapFile && (this.root = OE(this.mapFile)), uE && (this.text = uE)
        }
        consumer() {
          return this.consumerCache || (this.consumerCache = new EE(this.text)), this.consumerCache
        }
        decodeInline(EE) {
          if (/^data:application\/json;charset=utf-?8,/.test(EE) || /^data:application\/json,/.test(EE)) return decodeURIComponent(EE.substr(RegExp.lastMatch.length));
          if (/^data:application\/json;charset=utf-?8;base64,/.test(EE) || /^data:application\/json;base64,/.test(EE)) return mE = EE.substr(RegExp.lastMatch.length), Buffer ? Buffer.from(mE, "base64").toString() : window.atob(mE);
          var mE;
          let XE = EE.match(/data:application\/json;([^,]+),/)[1];
          throw new Error("Unsupported source map encoding " + XE)
        }
        getAnnotationURL(EE) {
          return EE.replace(/^\/\*\s*# sourceMappingURL=/, "").trim()
        }
        isMap(EE) {
          return "object" === typeof EE && ("string" === typeof EE.mappings || "string" === typeof EE._mappings || Array.isArray(EE.sections))
        }
        loadAnnotation(EE) {
          let mE = EE.match(/\/\*\s*# sourceMappingURL=/gm);
          if (!mE) return;
          let XE = EE.lastIndexOf(mE.pop()),
            uE = EE.indexOf("*/", XE);
          XE > -1 && uE > -1 && (this.annotation = this.getAnnotationURL(EE.substring(XE, uE)))
        }
        loadFile(EE) {
          if (this.root = OE(EE), XE(EE)) return this.mapFile = EE, uE(EE, "utf-8").toString().trim()
        }
        loadMap(XE, uE) {
          if (!1 === uE) return !1;
          if (uE) {
            if ("string" === typeof uE) return uE;
            if ("function" !== typeof uE) {
              if (uE instanceof EE) return mE.fromSourceMap(uE).toString();
              if (uE instanceof mE) return uE.toString();
              if (this.isMap(uE)) return JSON.stringify(uE);
              throw new Error("Unsupported previous source map format: " + uE.toString())
            } {
              let EE = uE(XE);
              if (EE) {
                let mE = this.loadFile(EE);
                if (!mE) throw new Error("Unable to load previous source map: " + EE.toString());
                return mE
              }
            }
          } else {
            if (this.inline) return this.decodeInline(this.annotation);
            if (this.annotation) {
              let EE = this.annotation;
              return XE && (EE = pE(OE(XE), EE)), this.loadFile(EE)
            }
          }
        }
        startWith(EE, mE) {
          return !!EE && EE.substr(0, mE.length) === mE
        }
        withContent() {
          return !!(this.consumer().sourcesContent && this.consumer().sourcesContent.length > 0)
        }
      }
      return Bm = lE, lE.default = lE, Bm
    }

    function RX() {
      if (gm) return Km;
      gm = 1;
      let {
        SourceMapConsumer: EE,
        SourceMapGenerator: mE
      } = Pm, {
        fileURLToPath: XE,
        pathToFileURL: uE
      } = Pm, {
        isAbsolute: OE,
        resolve: pE
      } = Pm, {
        nanoid: lE
      } = iX(), UE = Pm, DE = Tm(), qE = sX(), CE = Symbol("fromOffsetCache"), IE = Boolean(EE && mE), cE = Boolean(pE && OE);
      class LE {
        constructor(EE) {
          let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (null === EE || "undefined" === typeof EE || "object" === typeof EE && !EE.toString) throw new Error(`PostCSS received ${EE} instead of CSS string`);
          if (this.css = EE.toString(), "\ufeff" === this.css[0] || "\ufffe" === this.css[0] ? (this.hasBOM = !0, this.css = this.css.slice(1)) : this.hasBOM = !1, mE.from && (!cE || /^\w+:\/\//.test(mE.from) || OE(mE.from) ? this.file = mE.from : this.file = pE(mE.from)), cE && IE) {
            let EE = new qE(this.css, mE);
            if (EE.text) {
              this.map = EE;
              let mE = EE.consumer().file;
              !this.file && mE && (this.file = this.mapResolve(mE))
            }
          }
          this.file || (this.id = "<input css " + lE(6) + ">"), this.map && (this.map.file = this.from)
        }
        error(EE, mE, XE) {
          let OE, pE, lE, UE = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
          if (mE && "object" === typeof mE) {
            let EE = mE,
              uE = XE;
            if ("number" === typeof EE.offset) {
              let uE = this.fromOffset(EE.offset);
              mE = uE.line, XE = uE.col
            } else mE = EE.line, XE = EE.column;
            if ("number" === typeof uE.offset) {
              let EE = this.fromOffset(uE.offset);
              pE = EE.line, lE = EE.col
            } else pE = uE.line, lE = uE.column
          } else if (!XE) {
            let EE = this.fromOffset(mE);
            mE = EE.line, XE = EE.col
          }
          let qE = this.origin(mE, XE, pE, lE);
          return OE = qE ? new DE(EE, void 0 === qE.endLine ? qE.line : {
            column: qE.column,
            line: qE.line
          }, void 0 === qE.endLine ? qE.column : {
            column: qE.endColumn,
            line: qE.endLine
          }, qE.source, qE.file, UE.plugin) : new DE(EE, void 0 === pE ? mE : {
            column: XE,
            line: mE
          }, void 0 === pE ? XE : {
            column: lE,
            line: pE
          }, this.css, this.file, UE.plugin), OE.input = {
            column: XE,
            endColumn: lE,
            endLine: pE,
            line: mE,
            source: this.css
          }, this.file && (uE && (OE.input.url = uE(this.file).toString()), OE.input.file = this.file), OE
        }
        fromOffset(EE) {
          let mE, XE;
          if (this[CE]) XE = this[CE];
          else {
            let EE = this.css.split("\n");
            XE = new Array(EE.length);
            let mE = 0;
            for (let uE = 0, OE = EE.length; uE < OE; uE++) XE[uE] = mE, mE += EE[uE].length + 1;
            this[CE] = XE
          }
          mE = XE[XE.length - 1];
          let uE = 0;
          if (EE >= mE) uE = XE.length - 1;
          else {
            let mE, OE = XE.length - 2;
            for (; uE < OE;)
              if (mE = uE + (OE - uE >> 1), EE < XE[mE]) OE = mE - 1;
              else {
                if (!(EE >= XE[mE + 1])) {
                  uE = mE;
                  break
                }
                uE = mE + 1
              }
          }
          return {
            col: EE - XE[uE] + 1,
            line: uE + 1
          }
        }
        mapResolve(EE) {
          return /^\w+:\/\//.test(EE) ? EE : pE(this.map.consumer().sourceRoot || this.map.root || ".", EE)
        }
        origin(EE, mE, pE, lE) {
          if (!this.map) return !1;
          let UE, DE, qE = this.map.consumer(),
            CE = qE.originalPositionFor({
              column: mE,
              line: EE
            });
          if (!CE.source) return !1;
          "number" === typeof pE && (UE = qE.originalPositionFor({
            column: lE,
            line: pE
          })), DE = OE(CE.source) ? uE(CE.source) : new URL(CE.source, this.map.consumer().sourceRoot || uE(this.map.mapFile));
          let IE = {
            column: CE.column,
            endColumn: UE && UE.column,
            endLine: UE && UE.line,
            line: CE.line,
            url: DE.toString()
          };
          if ("file:" === DE.protocol) {
            if (!XE) throw new Error("file: protocol is not available in this PostCSS build");
            IE.file = XE(DE)
          }
          let cE = qE.sourceContentFor(CE.source);
          return cE && (IE.source = cE), IE
        }
        toJSON() {
          let EE = {};
          for (let mE of ["hasBOM", "css", "file", "id"]) null != this[mE] && (EE[mE] = this[mE]);
          return this.map && (EE.map = {
            ...this.map
          }, EE.map.consumerCache && (EE.map.consumerCache = void 0)), EE
        }
        get from() {
          return this.file || this.id
        }
      }
      return Km = LE, LE.default = LE, UE && UE.registerInput && UE.registerInput(LE), Km
    }

    function BX() {
      if (xm) return Wm;
      xm = 1;
      let {
        SourceMapConsumer: EE,
        SourceMapGenerator: mE
      } = Pm, {
        dirname: XE,
        relative: uE,
        resolve: OE,
        sep: pE
      } = Pm, {
        pathToFileURL: lE
      } = Pm, UE = RX(), DE = Boolean(EE && mE), qE = Boolean(XE && OE && uE && pE);
      return Wm = class {
        constructor(EE, mE, XE, uE) {
          this.stringify = EE, this.mapOpts = XE.map || {}, this.root = mE, this.opts = XE, this.css = uE, this.originalCSS = uE, this.usesFileUrls = !this.mapOpts.from && this.mapOpts.absolute, this.memoizedFileURLs = new Map, this.memoizedPaths = new Map, this.memoizedURLs = new Map
        }
        addAnnotation() {
          let EE;
          EE = this.isInline() ? "data:application/json;base64," + this.toBase64(this.map.toString()) : "string" === typeof this.mapOpts.annotation ? this.mapOpts.annotation : "function" === typeof this.mapOpts.annotation ? this.mapOpts.annotation(this.opts.to, this.root) : this.outputFile() + ".map";
          let mE = "\n";
          this.css.includes("\r\n") && (mE = "\r\n"), this.css += mE + "/*# sourceMappingURL=" + EE + " */"
        }
        applyPrevMaps() {
          for (let mE of this.previous()) {
            let uE, OE = this.toUrl(this.path(mE.file)),
              pE = mE.root || XE(mE.file);
            !1 === this.mapOpts.sourcesContent ? (uE = new EE(mE.text), uE.sourcesContent && (uE.sourcesContent = null)) : uE = mE.consumer(), this.map.applySourceMap(uE, OE, this.toUrl(this.path(pE)))
          }
        }
        clearAnnotation() {
          if (!1 !== this.mapOpts.annotation)
            if (this.root) {
              let EE;
              for (let mE = this.root.nodes.length - 1; mE >= 0; mE--) EE = this.root.nodes[mE], "comment" === EE.type && 0 === EE.text.indexOf("# sourceMappingURL=") && this.root.removeChild(mE)
            } else this.css && (this.css = this.css.replace(/\n*?\/\*#[\S\s]*?\*\/$/gm, ""))
        }
        generate() {
          if (this.clearAnnotation(), qE && DE && this.isMap()) return this.generateMap();
          {
            let EE = "";
            return this.stringify(this.root, (mE => {
              EE += mE
            })), [EE]
          }
        }
        generateMap() {
          if (this.root) this.generateString();
          else if (1 === this.previous().length) {
            let EE = this.previous()[0].consumer();
            EE.file = this.outputFile(), this.map = mE.fromSourceMap(EE, {
              ignoreInvalidMapping: !0
            })
          } else this.map = new mE({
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
          this.css = "", this.map = new mE({
            file: this.outputFile(),
            ignoreInvalidMapping: !0
          });
          let EE, XE, uE = 1,
            OE = 1,
            pE = "<no source>",
            lE = {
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
          this.stringify(this.root, ((mE, UE, DE) => {
            if (this.css += mE, UE && "end" !== DE && (lE.generated.line = uE, lE.generated.column = OE - 1, UE.source && UE.source.start ? (lE.source = this.sourcePath(UE), lE.original.line = UE.source.start.line, lE.original.column = UE.source.start.column - 1, this.map.addMapping(lE)) : (lE.source = pE, lE.original.line = 1, lE.original.column = 0, this.map.addMapping(lE))), EE = mE.match(/\n/g), EE ? (uE += EE.length, XE = mE.lastIndexOf("\n"), OE = mE.length - XE) : OE += mE.length, UE && "start" !== DE) {
              let EE = UE.parent || {
                raws: {}
              };
              ("decl" === UE.type || "atrule" === UE.type && !UE.nodes) && UE === EE.last && !EE.raws.semicolon || (UE.source && UE.source.end ? (lE.source = this.sourcePath(UE), lE.original.line = UE.source.end.line, lE.original.column = UE.source.end.column - 1, lE.generated.line = uE, lE.generated.column = OE - 2, this.map.addMapping(lE)) : (lE.source = pE, lE.original.line = 1, lE.original.column = 0, lE.generated.line = uE, lE.generated.column = OE - 1, this.map.addMapping(lE)))
            }
          }))
        }
        isAnnotation() {
          return !!this.isInline() || ("undefined" !== typeof this.mapOpts.annotation ? this.mapOpts.annotation : !this.previous().length || this.previous().some((EE => EE.annotation)))
        }
        isInline() {
          if ("undefined" !== typeof this.mapOpts.inline) return this.mapOpts.inline;
          let EE = this.mapOpts.annotation;
          return ("undefined" === typeof EE || !0 === EE) && (!this.previous().length || this.previous().some((EE => EE.inline)))
        }
        isMap() {
          return "undefined" !== typeof this.opts.map ? !!this.opts.map : this.previous().length > 0
        }
        isSourcesContent() {
          return "undefined" !== typeof this.mapOpts.sourcesContent ? this.mapOpts.sourcesContent : !this.previous().length || this.previous().some((EE => EE.withContent()))
        }
        outputFile() {
          return this.opts.to ? this.path(this.opts.to) : this.opts.from ? this.path(this.opts.from) : "to.css"
        }
        path(EE) {
          if (this.mapOpts.absolute) return EE;
          if (60 === EE.charCodeAt(0)) return EE;
          if (/^\w+:\/\//.test(EE)) return EE;
          let mE = this.memoizedPaths.get(EE);
          if (mE) return mE;
          let pE = this.opts.to ? XE(this.opts.to) : ".";
          "string" === typeof this.mapOpts.annotation && (pE = XE(OE(pE, this.mapOpts.annotation)));
          let lE = uE(pE, EE);
          return this.memoizedPaths.set(EE, lE), lE
        }
        previous() {
          if (!this.previousMaps)
            if (this.previousMaps = [], this.root) this.root.walk((EE => {
              if (EE.source && EE.source.input.map) {
                let mE = EE.source.input.map;
                this.previousMaps.includes(mE) || this.previousMaps.push(mE)
              }
            }));
            else {
              let EE = new UE(this.originalCSS, this.opts);
              EE.map && this.previousMaps.push(EE.map)
            } return this.previousMaps
        }
        setSourcesContent() {
          let EE = {};
          if (this.root) this.root.walk((mE => {
            if (mE.source) {
              let XE = mE.source.input.from;
              if (XE && !EE[XE]) {
                EE[XE] = !0;
                let uE = this.usesFileUrls ? this.toFileUrl(XE) : this.toUrl(this.path(XE));
                this.map.setSourceContent(uE, mE.source.input.css)
              }
            }
          }));
          else if (this.css) {
            let EE = this.opts.from ? this.toUrl(this.path(this.opts.from)) : "<no source>";
            this.map.setSourceContent(EE, this.css)
          }
        }
        sourcePath(EE) {
          return this.mapOpts.from ? this.toUrl(this.mapOpts.from) : this.usesFileUrls ? this.toFileUrl(EE.source.input.from) : this.toUrl(this.path(EE.source.input.from))
        }
        toBase64(EE) {
          return Buffer ? Buffer.from(EE).toString("base64") : window.btoa(unescape(encodeURIComponent(EE)))
        }
        toFileUrl(EE) {
          let mE = this.memoizedFileURLs.get(EE);
          if (mE) return mE;
          if (lE) {
            let mE = lE(EE).toString();
            return this.memoizedFileURLs.set(EE, mE), mE
          }
          throw new Error("`map.absolute` option is not available in this PostCSS build")
        }
        toUrl(EE) {
          let mE = this.memoizedURLs.get(EE);
          if (mE) return mE;
          "\\" === pE && (EE = EE.replace(/\\/g, "/"));
          let XE = encodeURI(EE).replace(/[#?]/g, encodeURIComponent);
          return this.memoizedURLs.set(EE, XE), XE
        }
      }
    }

    function fX() {
      if (Fm) return Nm;
      Fm = 1;
      let EE = QX();
      class mE extends EE {
        constructor(EE) {
          super(EE), this.type = "comment"
        }
      }
      return Nm = mE, mE.default = mE, Nm
    }

    function KX() {
      if (Gm) return wm;
      Gm = 1;
      let EE, mE, XE, uE, {
          isClean: OE,
          my: pE
        } = hX(),
        lE = SX(),
        UE = fX(),
        DE = QX();

      function qE(EE) {
        return EE.map((EE => (EE.nodes && (EE.nodes = qE(EE.nodes)), delete EE.source, EE)))
      }

      function CE(EE) {
        if (EE[OE] = !1, EE.proxyOf.nodes)
          for (let mE of EE.proxyOf.nodes) CE(mE)
      }
      class IE extends DE {
        append() {
          for (var EE = arguments.length, mE = new Array(EE), XE = 0; XE < EE; XE++) mE[XE] = arguments[XE];
          for (let uE of mE) {
            let EE = this.normalize(uE, this.last);
            for (let mE of EE) this.proxyOf.nodes.push(mE)
          }
          return this.markDirty(), this
        }
        cleanRaws(EE) {
          if (super.cleanRaws(EE), this.nodes)
            for (let mE of this.nodes) mE.cleanRaws(EE)
        }
        each(EE) {
          if (!this.proxyOf.nodes) return;
          let mE, XE, uE = this.getIterator();
          for (; this.indexes[uE] < this.proxyOf.nodes.length && (mE = this.indexes[uE], XE = EE(this.proxyOf.nodes[mE], mE), !1 !== XE);) this.indexes[uE] += 1;
          return delete this.indexes[uE], XE
        }
        every(EE) {
          return this.nodes.every(EE)
        }
        getIterator() {
          this.lastEach || (this.lastEach = 0), this.indexes || (this.indexes = {}), this.lastEach += 1;
          let EE = this.lastEach;
          return this.indexes[EE] = 0, EE
        }
        getProxyProcessor() {
          return {
            get: (EE, mE) => "proxyOf" === mE ? EE : EE[mE] ? "each" === mE || "string" === typeof mE && mE.startsWith("walk") ? function() {
              for (var XE = arguments.length, uE = new Array(XE), OE = 0; OE < XE; OE++) uE[OE] = arguments[OE];
              return EE[mE](...uE.map((EE => "function" === typeof EE ? (mE, XE) => EE(mE.toProxy(), XE) : EE)))
            } : "every" === mE || "some" === mE ? XE => EE[mE]((function(EE) {
              for (var mE = arguments.length, uE = new Array(mE > 1 ? mE - 1 : 0), OE = 1; OE < mE; OE++) uE[OE - 1] = arguments[OE];
              return XE(EE.toProxy(), ...uE)
            })) : "root" === mE ? () => EE.root().toProxy() : "nodes" === mE ? EE.nodes.map((EE => EE.toProxy())) : "first" === mE || "last" === mE ? EE[mE].toProxy() : EE[mE] : EE[mE],
            set: (EE, mE, XE) => (EE[mE] === XE || (EE[mE] = XE, "name" !== mE && "params" !== mE && "selector" !== mE || EE.markDirty()), !0)
          }
        }
        index(EE) {
          return "number" === typeof EE ? EE : (EE.proxyOf && (EE = EE.proxyOf), this.proxyOf.nodes.indexOf(EE))
        }
        insertAfter(EE, mE) {
          let XE, uE = this.index(EE),
            OE = this.normalize(mE, this.proxyOf.nodes[uE]).reverse();
          uE = this.index(EE);
          for (let pE of OE) this.proxyOf.nodes.splice(uE + 1, 0, pE);
          for (let pE in this.indexes) XE = this.indexes[pE], uE < XE && (this.indexes[pE] = XE + OE.length);
          return this.markDirty(), this
        }
        insertBefore(EE, mE) {
          let XE, uE = this.index(EE),
            OE = 0 === uE && "prepend",
            pE = this.normalize(mE, this.proxyOf.nodes[uE], OE).reverse();
          uE = this.index(EE);
          for (let lE of pE) this.proxyOf.nodes.splice(uE, 0, lE);
          for (let lE in this.indexes) XE = this.indexes[lE], uE <= XE && (this.indexes[lE] = XE + pE.length);
          return this.markDirty(), this
        }
        normalize(uE, DE) {
          if ("string" === typeof uE) uE = qE(EE(uE).nodes);
          else if ("undefined" === typeof uE) uE = [];
          else if (Array.isArray(uE)) {
            uE = uE.slice(0);
            for (let EE of uE) EE.parent && EE.parent.removeChild(EE, "ignore")
          } else if ("root" === uE.type && "document" !== this.type) {
            uE = uE.nodes.slice(0);
            for (let EE of uE) EE.parent && EE.parent.removeChild(EE, "ignore")
          } else if (uE.type) uE = [uE];
          else if (uE.prop) {
            if ("undefined" === typeof uE.value) throw new Error("Value field is missed in node creation");
            "string" !== typeof uE.value && (uE.value = String(uE.value)), uE = [new lE(uE)]
          } else if (uE.selector) uE = [new mE(uE)];
          else if (uE.name) uE = [new XE(uE)];
          else {
            if (!uE.text) throw new Error("Unknown node type in node creation");
            uE = [new UE(uE)]
          }
          return uE.map((EE => (EE[pE] || IE.rebuild(EE), (EE = EE.proxyOf).parent && EE.parent.removeChild(EE), EE[OE] && CE(EE), "undefined" === typeof EE.raws.before && DE && "undefined" !== typeof DE.raws.before && (EE.raws.before = DE.raws.before.replace(/\S/g, "")), EE.parent = this.proxyOf, EE)))
        }
        prepend() {
          for (var EE = arguments.length, mE = new Array(EE), XE = 0; XE < EE; XE++) mE[XE] = arguments[XE];
          mE = mE.reverse();
          for (let uE of mE) {
            let EE = this.normalize(uE, this.first, "prepend").reverse();
            for (let mE of EE) this.proxyOf.nodes.unshift(mE);
            for (let mE in this.indexes) this.indexes[mE] = this.indexes[mE] + EE.length
          }
          return this.markDirty(), this
        }
        push(EE) {
          return EE.parent = this, this.proxyOf.nodes.push(EE), this
        }
        removeAll() {
          for (let EE of this.proxyOf.nodes) EE.parent = void 0;
          return this.proxyOf.nodes = [], this.markDirty(), this
        }
        removeChild(EE) {
          let mE;
          EE = this.index(EE), this.proxyOf.nodes[EE].parent = void 0, this.proxyOf.nodes.splice(EE, 1);
          for (let XE in this.indexes) mE = this.indexes[XE], mE >= EE && (this.indexes[XE] = mE - 1);
          return this.markDirty(), this
        }
        replaceValues(EE, mE, XE) {
          return XE || (XE = mE, mE = {}), this.walkDecls((uE => {
            mE.props && !mE.props.includes(uE.prop) || mE.fast && !uE.value.includes(mE.fast) || (uE.value = uE.value.replace(EE, XE))
          })), this.markDirty(), this
        }
        some(EE) {
          return this.nodes.some(EE)
        }
        walk(EE) {
          return this.each(((mE, XE) => {
            let uE;
            try {
              uE = EE(mE, XE)
            } catch (OE) {
              throw mE.addToError(OE)
            }
            return !1 !== uE && mE.walk && (uE = mE.walk(EE)), uE
          }))
        }
        walkAtRules(EE, mE) {
          return mE ? EE instanceof RegExp ? this.walk(((XE, uE) => {
            if ("atrule" === XE.type && EE.test(XE.name)) return mE(XE, uE)
          })) : this.walk(((XE, uE) => {
            if ("atrule" === XE.type && XE.name === EE) return mE(XE, uE)
          })) : (mE = EE, this.walk(((EE, XE) => {
            if ("atrule" === EE.type) return mE(EE, XE)
          })))
        }
        walkComments(EE) {
          return this.walk(((mE, XE) => {
            if ("comment" === mE.type) return EE(mE, XE)
          }))
        }
        walkDecls(EE, mE) {
          return mE ? EE instanceof RegExp ? this.walk(((XE, uE) => {
            if ("decl" === XE.type && EE.test(XE.prop)) return mE(XE, uE)
          })) : this.walk(((XE, uE) => {
            if ("decl" === XE.type && XE.prop === EE) return mE(XE, uE)
          })) : (mE = EE, this.walk(((EE, XE) => {
            if ("decl" === EE.type) return mE(EE, XE)
          })))
        }
        walkRules(EE, mE) {
          return mE ? EE instanceof RegExp ? this.walk(((XE, uE) => {
            if ("rule" === XE.type && EE.test(XE.selector)) return mE(XE, uE)
          })) : this.walk(((XE, uE) => {
            if ("rule" === XE.type && XE.selector === EE) return mE(XE, uE)
          })) : (mE = EE, this.walk(((EE, XE) => {
            if ("rule" === EE.type) return mE(EE, XE)
          })))
        }
        get first() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[0]
        }
        get last() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[this.proxyOf.nodes.length - 1]
        }
      }
      return IE.registerParse = mE => {
        EE = mE
      }, IE.registerRule = EE => {
        mE = EE
      }, IE.registerAtRule = EE => {
        XE = EE
      }, IE.registerRoot = EE => {
        uE = EE
      }, wm = IE, IE.default = IE, IE.rebuild = EE => {
        "atrule" === EE.type ? Object.setPrototypeOf(EE, XE.prototype) : "rule" === EE.type ? Object.setPrototypeOf(EE, mE.prototype) : "decl" === EE.type ? Object.setPrototypeOf(EE, lE.prototype) : "comment" === EE.type ? Object.setPrototypeOf(EE, UE.prototype) : "root" === EE.type && Object.setPrototypeOf(EE, uE.prototype), EE[pE] = !0, EE.nodes && EE.nodes.forEach((EE => {
          IE.rebuild(EE)
        }))
      }, wm
    }

    function gX() {
      if (Vm) return nm;
      Vm = 1;
      let EE, mE, XE = KX();
      class uE extends XE {
        constructor(EE) {
          super({
            type: "document",
            ...EE
          }), this.nodes || (this.nodes = [])
        }
        toResult() {
          let XE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new EE(new mE, this, XE).stringify()
        }
      }
      return uE.registerLazyResult = mE => {
        EE = mE
      }, uE.registerProcessor = EE => {
        mE = EE
      }, nm = uE, uE.default = uE, nm
    }

    function WX() {
      if (km) return Ym;
      km = 1;
      let EE = {};
      return Ym = function(mE) {
        EE[mE] || (EE[mE] = !0, "undefined" !== typeof console && console.warn && console.warn(mE))
      }
    }

    function xX() {
      if (Zm) return rm;
      Zm = 1;
      class EE {
        constructor(EE) {
          let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.type = "warning", this.text = EE, mE.node && mE.node.source) {
            let EE = mE.node.rangeBy(mE);
            this.line = EE.start.line, this.column = EE.start.column, this.endLine = EE.end.line, this.endColumn = EE.end.column
          }
          for (let XE in mE) this[XE] = mE[XE]
        }
        toString() {
          return this.node ? this.node.error(this.text, {
            index: this.index,
            plugin: this.plugin,
            word: this.word
          }).message : this.plugin ? this.plugin + ": " + this.text : this.text
        }
      }
      return rm = EE, EE.default = EE, rm
    }

    function NX() {
      if (am) return dm;
      am = 1;
      let EE = xX();
      class mE {
        constructor(EE, mE, XE) {
          this.processor = EE, this.messages = [], this.root = mE, this.opts = XE, this.css = void 0, this.map = void 0
        }
        toString() {
          return this.css
        }
        warn(mE) {
          let XE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          XE.plugin || this.lastPlugin && this.lastPlugin.postcssPlugin && (XE.plugin = this.lastPlugin.postcssPlugin);
          let uE = new EE(mE, XE);
          return this.messages.push(uE), uE
        }
        warnings() {
          return this.messages.filter((EE => "warning" === EE.type))
        }
        get content() {
          return this.css
        }
      }
      return dm = mE, mE.default = mE, dm
    }

    function FX() {
      if (XX) return mX;
      XX = 1;
      let EE = KX();
      class mE extends EE {
        constructor(EE) {
          super(EE), this.type = "atrule"
        }
        append() {
          return this.proxyOf.nodes || (this.nodes = []), super.append(...arguments)
        }
        prepend() {
          return this.proxyOf.nodes || (this.nodes = []), super.prepend(...arguments)
        }
      }
      return mX = mE, mE.default = mE, EE.registerAtRule(mE), mX
    }

    function wX() {
      if (OX) return uX;
      OX = 1;
      let EE, mE, XE = KX();
      class uE extends XE {
        constructor(EE) {
          super(EE), this.type = "root", this.nodes || (this.nodes = [])
        }
        normalize(EE, mE, XE) {
          let uE = super.normalize(EE);
          if (mE)
            if ("prepend" === XE) this.nodes.length > 1 ? mE.raws.before = this.nodes[1].raws.before : delete mE.raws.before;
            else if (this.first !== mE)
            for (let OE of uE) OE.raws.before = mE.raws.before;
          return uE
        }
        removeChild(EE, mE) {
          let XE = this.index(EE);
          return !mE && 0 === XE && this.nodes.length > 1 && (this.nodes[1].raws.before = this.nodes[XE].raws.before), super.removeChild(EE)
        }
        toResult() {
          let XE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new EE(new mE, this, XE).stringify()
        }
      }
      return uE.registerLazyResult = mE => {
        EE = mE
      }, uE.registerProcessor = EE => {
        mE = EE
      }, uX = uE, uE.default = uE, XE.registerRoot(uE), uX
    }

    function GX() {
      if (lX) return pX;
      lX = 1;
      let EE = {
        comma: mE => EE.split(mE, [","], !0),
        space: mE => EE.split(mE, [" ", "\n", "\t"]),
        split(EE, mE, XE) {
          let uE = [],
            OE = "",
            pE = !1,
            lE = 0,
            UE = !1,
            DE = "",
            qE = !1;
          for (let CE of EE) qE ? qE = !1 : "\\" === CE ? qE = !0 : UE ? CE === DE && (UE = !1) : '"' === CE || "'" === CE ? (UE = !0, DE = CE) : "(" === CE ? lE += 1 : ")" === CE ? lE > 0 && (lE -= 1) : 0 === lE && mE.includes(CE) && (pE = !0), pE ? ("" !== OE && uE.push(OE.trim()), OE = "", pE = !1) : OE += CE;
          return (XE || "" !== OE) && uE.push(OE.trim()), uE
        }
      };
      return pX = EE, EE.default = EE, pX
    }

    function vX() {
      if (DX) return UX;
      DX = 1;
      let EE = KX(),
        mE = GX();
      class XE extends EE {
        constructor(EE) {
          super(EE), this.type = "rule", this.nodes || (this.nodes = [])
        }
        get selectors() {
          return mE.comma(this.selector)
        }
        set selectors(EE) {
          let mE = this.selector ? this.selector.match(/,\s*/) : null,
            XE = mE ? mE[0] : "," + this.raw("between", "beforeOpen");
          this.selector = EE.join(XE)
        }
      }
      return UX = XE, XE.default = XE, EE.registerRule(XE), UX
    }

    function nX() {
      if (CX) return qX;
      CX = 1;
      let EE = SX(),
        mE = function() {
          if (EX) return tm;
          EX = 1;
          const EE = "'".charCodeAt(0),
            mE = '"'.charCodeAt(0),
            XE = "\\".charCodeAt(0),
            uE = "/".charCodeAt(0),
            OE = "\n".charCodeAt(0),
            pE = " ".charCodeAt(0),
            lE = "\f".charCodeAt(0),
            UE = "\t".charCodeAt(0),
            DE = "\r".charCodeAt(0),
            qE = "[".charCodeAt(0),
            CE = "]".charCodeAt(0),
            IE = "(".charCodeAt(0),
            cE = ")".charCodeAt(0),
            LE = "{".charCodeAt(0),
            ME = "}".charCodeAt(0),
            eE = ";".charCodeAt(0),
            AE = "*".charCodeAt(0),
            PE = ":".charCodeAt(0),
            oE = "@".charCodeAt(0),
            JE = /[\t\n\f\r "#'()/;[\\\]{}]/g,
            TE = /[\t\n\f\r !"#'():;@[\\\]{}]|\/(?=\*)/g,
            yE = /.[\r\n"'(/\\]/,
            bE = /[\da-f]/i;
          return tm = function(HE) {
            let hE, jE, zE, QE, SE, iE, sE, RE, BE, fE, KE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
              gE = HE.css.valueOf(),
              WE = KE.ignoreErrors,
              xE = gE.length,
              NE = 0,
              FE = [],
              wE = [];

            function GE(EE) {
              throw HE.error("Unclosed " + EE, NE)
            }
            return {
              back: function(EE) {
                wE.push(EE)
              },
              endOfFile: function() {
                return 0 === wE.length && NE >= xE
              },
              nextToken: function(HE) {
                if (wE.length) return wE.pop();
                if (NE >= xE) return;
                let KE = !!HE && HE.ignoreUnclosed;
                switch (hE = gE.charCodeAt(NE), hE) {
                  case OE:
                  case pE:
                  case UE:
                  case DE:
                  case lE:
                    jE = NE;
                    do {
                      jE += 1, hE = gE.charCodeAt(jE)
                    } while (hE === pE || hE === OE || hE === UE || hE === DE || hE === lE);
                    fE = ["space", gE.slice(NE, jE)], NE = jE - 1;
                    break;
                  case qE:
                  case CE:
                  case LE:
                  case ME:
                  case PE:
                  case eE:
                  case cE: {
                    let EE = String.fromCharCode(hE);
                    fE = [EE, EE, NE];
                    break
                  }
                  case IE:
                    if (RE = FE.length ? FE.pop()[1] : "", BE = gE.charCodeAt(NE + 1), "url" === RE && BE !== EE && BE !== mE && BE !== pE && BE !== OE && BE !== UE && BE !== lE && BE !== DE) {
                      jE = NE;
                      do {
                        if (iE = !1, jE = gE.indexOf(")", jE + 1), -1 === jE) {
                          if (WE || KE) {
                            jE = NE;
                            break
                          }
                          GE("bracket")
                        }
                        for (sE = jE; gE.charCodeAt(sE - 1) === XE;) sE -= 1, iE = !iE
                      } while (iE);
                      fE = ["brackets", gE.slice(NE, jE + 1), NE, jE], NE = jE
                    } else jE = gE.indexOf(")", NE + 1), QE = gE.slice(NE, jE + 1), -1 === jE || yE.test(QE) ? fE = ["(", "(", NE] : (fE = ["brackets", QE, NE, jE], NE = jE);
                    break;
                  case EE:
                  case mE:
                    zE = hE === EE ? "'" : '"', jE = NE;
                    do {
                      if (iE = !1, jE = gE.indexOf(zE, jE + 1), -1 === jE) {
                        if (WE || KE) {
                          jE = NE + 1;
                          break
                        }
                        GE("string")
                      }
                      for (sE = jE; gE.charCodeAt(sE - 1) === XE;) sE -= 1, iE = !iE
                    } while (iE);
                    fE = ["string", gE.slice(NE, jE + 1), NE, jE], NE = jE;
                    break;
                  case oE:
                    JE.lastIndex = NE + 1, JE.test(gE), jE = 0 === JE.lastIndex ? gE.length - 1 : JE.lastIndex - 2, fE = ["at-word", gE.slice(NE, jE + 1), NE, jE], NE = jE;
                    break;
                  case XE:
                    for (jE = NE, SE = !0; gE.charCodeAt(jE + 1) === XE;) jE += 1, SE = !SE;
                    if (hE = gE.charCodeAt(jE + 1), SE && hE !== uE && hE !== pE && hE !== OE && hE !== UE && hE !== DE && hE !== lE && (jE += 1, bE.test(gE.charAt(jE)))) {
                      for (; bE.test(gE.charAt(jE + 1));) jE += 1;
                      gE.charCodeAt(jE + 1) === pE && (jE += 1)
                    }
                    fE = ["word", gE.slice(NE, jE + 1), NE, jE], NE = jE;
                    break;
                  default:
                    hE === uE && gE.charCodeAt(NE + 1) === AE ? (jE = gE.indexOf("*/", NE + 2) + 1, 0 === jE && (WE || KE ? jE = gE.length : GE("comment")), fE = ["comment", gE.slice(NE, jE + 1), NE, jE], NE = jE) : (TE.lastIndex = NE + 1, TE.test(gE), jE = 0 === TE.lastIndex ? gE.length - 1 : TE.lastIndex - 2, fE = ["word", gE.slice(NE, jE + 1), NE, jE], FE.push(fE), NE = jE)
                }
                return NE++, fE
              },
              position: function() {
                return NE
              }
            }
          }, tm
        }(),
        XE = fX(),
        uE = FX(),
        OE = wX(),
        pE = vX();
      const lE = {
        empty: !0,
        space: !0
      };
      return qX = class {
        constructor(EE) {
          this.input = EE, this.root = new OE, this.current = this.root, this.spaces = "", this.semicolon = !1, this.createTokenizer(), this.root.source = {
            input: EE,
            start: {
              column: 1,
              line: 1,
              offset: 0
            }
          }
        }
        atrule(EE) {
          let mE, XE, OE, pE = new uE;
          pE.name = EE[1].slice(1), "" === pE.name && this.unnamedAtrule(pE, EE), this.init(pE, EE[2]);
          let lE = !1,
            UE = !1,
            DE = [],
            qE = [];
          for (; !this.tokenizer.endOfFile();) {
            if (mE = (EE = this.tokenizer.nextToken())[0], "(" === mE || "[" === mE ? qE.push("(" === mE ? ")" : "]") : "{" === mE && qE.length > 0 ? qE.push("}") : mE === qE[qE.length - 1] && qE.pop(), 0 === qE.length) {
              if (";" === mE) {
                pE.source.end = this.Fy(EE[2]), pE.source.end.offset++, this.semicolon = !0;
                break
              }
              if ("{" === mE) {
                UE = !0;
                break
              }
              if ("}" === mE) {
                if (DE.length > 0) {
                  for (OE = DE.length - 1, XE = DE[OE]; XE && "space" === XE[0];) XE = DE[--OE];
                  XE && (pE.source.end = this.Fy(XE[3] || XE[2]), pE.source.end.offset++)
                }
                this.end(EE);
                break
              }
              DE.push(EE)
            } else DE.push(EE);
            if (this.tokenizer.endOfFile()) {
              lE = !0;
              break
            }
          }
          pE.raws.between = this.spacesAndCommentsFromEnd(DE), DE.length ? (pE.raws.afterName = this.spacesAndCommentsFromStart(DE), this.raw(pE, "params", DE), lE && (EE = DE[DE.length - 1], pE.source.end = this.Fy(EE[3] || EE[2]), pE.source.end.offset++, this.spaces = pE.raws.between, pE.raws.between = "")) : (pE.raws.afterName = "", pE.params = ""), UE && (pE.nodes = [], this.current = pE)
        }
        checkMissedSemicolon(EE) {
          let mE = this.colon(EE);
          if (!1 === mE) return;
          let XE, uE = 0;
          for (let OE = mE - 1; OE >= 0 && (XE = EE[OE], "space" === XE[0] || (uE += 1, 2 !== uE)); OE--);
          throw this.input.error("Missed semicolon", "word" === XE[0] ? XE[3] + 1 : XE[2])
        }
        colon(EE) {
          let mE, XE, uE, OE = 0;
          for (let [pE, lE] of EE.entries()) {
            if (mE = lE, XE = mE[0], "(" === XE && (OE += 1), ")" === XE && (OE -= 1), 0 === OE && ":" === XE) {
              if (uE) {
                if ("word" === uE[0] && "progid" === uE[1]) continue;
                return pE
              }
              this.doubleColon(mE)
            }
            uE = mE
          }
          return !1
        }
        comment(EE) {
          let mE = new XE;
          this.init(mE, EE[2]), mE.source.end = this.Fy(EE[3] || EE[2]), mE.source.end.offset++;
          let uE = EE[1].slice(2, -2);
          if (/^\s*$/.test(uE)) mE.text = "", mE.raws.left = uE, mE.raws.right = "";
          else {
            let EE = uE.match(/^(\s*)([^]*\S)(\s*)$/);
            mE.text = EE[2], mE.raws.left = EE[1], mE.raws.right = EE[3]
          }
        }
        createTokenizer() {
          this.tokenizer = mE(this.input)
        }
        decl(mE, XE) {
          let uE = new EE;
          this.init(uE, mE[0][2]);
          let OE, pE = mE[mE.length - 1];
          for (";" === pE[0] && (this.semicolon = !0, mE.pop()), uE.source.end = this.Fy(pE[3] || pE[2] || function(EE) {
              for (let mE = EE.length - 1; mE >= 0; mE--) {
                let XE = EE[mE],
                  uE = XE[3] || XE[2];
                if (uE) return uE
              }
            }(mE)), uE.source.end.offset++;
            "word" !== mE[0][0];) 1 === mE.length && this.unknownWord(mE), uE.raws.before += mE.shift()[1];
          for (uE.source.start = this.Fy(mE[0][2]), uE.prop = ""; mE.length;) {
            let EE = mE[0][0];
            if (":" === EE || "space" === EE || "comment" === EE) break;
            uE.prop += mE.shift()[1]
          }
          for (uE.raws.between = ""; mE.length;) {
            if (OE = mE.shift(), ":" === OE[0]) {
              uE.raws.between += OE[1];
              break
            }
            "word" === OE[0] && /\w/.test(OE[1]) && this.unknownWord([OE]), uE.raws.between += OE[1]
          }
          "_" !== uE.prop[0] && "*" !== uE.prop[0] || (uE.raws.before += uE.prop[0], uE.prop = uE.prop.slice(1));
          let lE, UE = [];
          for (; mE.length && (lE = mE[0][0], "space" === lE || "comment" === lE);) UE.push(mE.shift());
          this.precheckMissedSemicolon(mE);
          for (let EE = mE.length - 1; EE >= 0; EE--) {
            if (OE = mE[EE], "!important" === OE[1].toLowerCase()) {
              uE.important = !0;
              let XE = this.stringFrom(mE, EE);
              XE = this.spacesFromEnd(mE) + XE, " !important" !== XE && (uE.raws.important = XE);
              break
            }
            if ("important" === OE[1].toLowerCase()) {
              let XE = mE.slice(0),
                OE = "";
              for (let mE = EE; mE > 0; mE--) {
                let EE = XE[mE][0];
                if (0 === OE.trim().indexOf("!") && "space" !== EE) break;
                OE = XE.pop()[1] + OE
              }
              0 === OE.trim().indexOf("!") && (uE.important = !0, uE.raws.important = OE, mE = XE)
            }
            if ("space" !== OE[0] && "comment" !== OE[0]) break
          }
          mE.some((EE => "space" !== EE[0] && "comment" !== EE[0])) && (uE.raws.between += UE.map((EE => EE[1])).join(""), UE = []), this.raw(uE, "value", UE.concat(mE), XE), uE.value.includes(":") && !XE && this.checkMissedSemicolon(mE)
        }
        doubleColon(EE) {
          throw this.input.error("Double colon", {
            offset: EE[2]
          }, {
            offset: EE[2] + EE[1].length
          })
        }
        emptyRule(EE) {
          let mE = new pE;
          this.init(mE, EE[2]), mE.selector = "", mE.raws.between = "", this.current = mE
        }
        end(EE) {
          this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.semicolon = !1, this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.spaces = "", this.current.parent ? (this.current.source.end = this.Fy(EE[2]), this.current.source.end.offset++, this.current = this.current.parent) : this.unexpectedClose(EE)
        }
        endFile() {
          this.current.parent && this.unclosedBlock(), this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.root.source.end = this.Fy(this.tokenizer.position())
        }
        freeSemicolon(EE) {
          if (this.spaces += EE[1], this.current.nodes) {
            let EE = this.current.nodes[this.current.nodes.length - 1];
            EE && "rule" === EE.type && !EE.raws.ownSemicolon && (EE.raws.ownSemicolon = this.spaces, this.spaces = "")
          }
        }
        Fy(EE) {
          let mE = this.input.fromOffset(EE);
          return {
            column: mE.col,
            line: mE.line,
            offset: EE
          }
        }
        init(EE, mE) {
          this.current.push(EE), EE.source = {
            input: this.input,
            start: this.Fy(mE)
          }, EE.raws.before = this.spaces, this.spaces = "", "comment" !== EE.type && (this.semicolon = !1)
        }
        other(EE) {
          let mE = !1,
            XE = null,
            uE = !1,
            OE = null,
            pE = [],
            lE = EE[1].startsWith("--"),
            UE = [],
            DE = EE;
          for (; DE;) {
            if (XE = DE[0], UE.push(DE), "(" === XE || "[" === XE) OE || (OE = DE), pE.push("(" === XE ? ")" : "]");
            else if (lE && uE && "{" === XE) OE || (OE = DE), pE.push("}");
            else if (0 === pE.length) {
              if (";" === XE) {
                if (uE) return void this.decl(UE, lE);
                break
              }
              if ("{" === XE) return void this.rule(UE);
              if ("}" === XE) {
                this.tokenizer.back(UE.pop()), mE = !0;
                break
              }
              ":" === XE && (uE = !0)
            } else XE === pE[pE.length - 1] && (pE.pop(), 0 === pE.length && (OE = null));
            DE = this.tokenizer.nextToken()
          }
          if (this.tokenizer.endOfFile() && (mE = !0), pE.length > 0 && this.unclosedBracket(OE), mE && uE) {
            if (!lE)
              for (; UE.length && (DE = UE[UE.length - 1][0], "space" === DE || "comment" === DE);) this.tokenizer.back(UE.pop());
            this.decl(UE, lE)
          } else this.unknownWord(UE)
        }
        parse() {
          let EE;
          for (; !this.tokenizer.endOfFile();) switch (EE = this.tokenizer.nextToken(), EE[0]) {
            case "space":
              this.spaces += EE[1];
              break;
            case ";":
              this.freeSemicolon(EE);
              break;
            case "}":
              this.end(EE);
              break;
            case "comment":
              this.comment(EE);
              break;
            case "at-word":
              this.atrule(EE);
              break;
            case "{":
              this.emptyRule(EE);
              break;
            default:
              this.other(EE)
          }
          this.endFile()
        }
        precheckMissedSemicolon() {}
        raw(EE, mE, XE, uE) {
          let OE, pE, UE, DE, qE = XE.length,
            CE = "",
            IE = !0;
          for (let cE = 0; cE < qE; cE += 1) OE = XE[cE], pE = OE[0], "space" !== pE || cE !== qE - 1 || uE ? "comment" === pE ? (DE = XE[cE - 1] ? XE[cE - 1][0] : "empty", UE = XE[cE + 1] ? XE[cE + 1][0] : "empty", lE[DE] || lE[UE] || "," === CE.slice(-1) ? IE = !1 : CE += OE[1]) : CE += OE[1] : IE = !1;
          if (!IE) {
            let uE = XE.reduce(((EE, mE) => EE + mE[1]), "");
            EE.raws[mE] = {
              raw: uE,
              value: CE
            }
          }
          EE[mE] = CE
        }
        rule(EE) {
          EE.pop();
          let mE = new pE;
          this.init(mE, EE[0][2]), mE.raws.between = this.spacesAndCommentsFromEnd(EE), this.raw(mE, "selector", EE), this.current = mE
        }
        spacesAndCommentsFromEnd(EE) {
          let mE, XE = "";
          for (; EE.length && (mE = EE[EE.length - 1][0], "space" === mE || "comment" === mE);) XE = EE.pop()[1] + XE;
          return XE
        }
        spacesAndCommentsFromStart(EE) {
          let mE, XE = "";
          for (; EE.length && (mE = EE[0][0], "space" === mE || "comment" === mE);) XE += EE.shift()[1];
          return XE
        }
        spacesFromEnd(EE) {
          let mE, XE = "";
          for (; EE.length && (mE = EE[EE.length - 1][0], "space" === mE);) XE = EE.pop()[1] + XE;
          return XE
        }
        stringFrom(EE, mE) {
          let XE = "";
          for (let uE = mE; uE < EE.length; uE++) XE += EE[uE][1];
          return EE.splice(mE, EE.length - mE), XE
        }
        unclosedBlock() {
          let EE = this.current.source.start;
          throw this.input.error("Unclosed block", EE.line, EE.column)
        }
        unclosedBracket(EE) {
          throw this.input.error("Unclosed bracket", {
            offset: EE[2]
          }, {
            offset: EE[2] + 1
          })
        }
        unexpectedClose(EE) {
          throw this.input.error("Unexpected }", {
            offset: EE[2]
          }, {
            offset: EE[2] + 1
          })
        }
        unknownWord(EE) {
          throw this.input.error("Unknown word", {
            offset: EE[0][2]
          }, {
            offset: EE[0][2] + EE[0][1].length
          })
        }
        unnamedAtrule(EE, mE) {
          throw this.input.error("At-rule without name", {
            offset: mE[2]
          }, {
            offset: mE[2] + mE[1].length
          })
        }
      }
    }

    function VX() {
      if (cX) return IX;
      cX = 1;
      let EE = KX(),
        mE = nX(),
        XE = RX();

      function uE(EE, uE) {
        let OE = new XE(EE, uE),
          pE = new mE(OE);
        try {
          pE.parse()
        } catch (lE) {
          throw lE
        }
        return pE.root
      }
      return IX = uE, uE.default = uE, EE.registerParse(uE), IX
    }

    function YX() {
      if (MX) return LX;
      MX = 1;
      let {
        isClean: EE,
        my: mE
      } = hX(), XE = BX(), uE = zX(), OE = KX(), pE = gX(), lE = (WX(), NX()), UE = VX(), DE = wX();
      const qE = {
          atrule: "AtRule",
          comment: "Comment",
          decl: "Declaration",
          document: "Document",
          root: "Root",
          rule: "Rule"
        },
        CE = {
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
        IE = {
          Once: !0,
          postcssPlugin: !0,
          prepare: !0
        };

      function cE(EE) {
        return "object" === typeof EE && "function" === typeof EE.then
      }

      function LE(EE) {
        let mE = !1,
          XE = qE[EE.type];
        return "decl" === EE.type ? mE = EE.prop.toLowerCase() : "atrule" === EE.type && (mE = EE.name.toLowerCase()), mE && EE.append ? [XE, XE + "-" + mE, 0, XE + "Exit", XE + "Exit-" + mE] : mE ? [XE, XE + "-" + mE, XE + "Exit", XE + "Exit-" + mE] : EE.append ? [XE, 0, XE + "Exit"] : [XE, XE + "Exit"]
      }

      function ME(EE) {
        let mE;
        return mE = "document" === EE.type ? ["Document", 0, "DocumentExit"] : "root" === EE.type ? ["Root", 0, "RootExit"] : LE(EE), {
          eventIndex: 0,
          events: mE,
          iterator: 0,
          node: EE,
          visitorIndex: 0,
          visitors: []
        }
      }

      function eE(mE) {
        return mE[EE] = !1, mE.nodes && mE.nodes.forEach((EE => eE(EE))), mE
      }
      let AE = {};
      class PE {
        constructor(EE, XE, uE) {
          let pE;
          if (this.stringified = !1, this.processed = !1, "object" !== typeof XE || null === XE || "root" !== XE.type && "document" !== XE.type)
            if (XE instanceof PE || XE instanceof lE) pE = eE(XE.root), XE.map && ("undefined" === typeof uE.map && (uE.map = {}), uE.map.inline || (uE.map.inline = !1), uE.map.prev = XE.map);
            else {
              let EE = UE;
              uE.syntax && (EE = uE.syntax.parse), uE.parser && (EE = uE.parser), EE.parse && (EE = EE.parse);
              try {
                pE = EE(XE, uE)
              } catch (DE) {
                this.processed = !0, this.error = DE
              }
              pE && !pE[mE] && OE.rebuild(pE)
            }
          else pE = eE(XE);
          this.result = new lE(EE, pE, uE), this.helpers = {
            ...AE,
            postcss: AE,
            result: this.result
          }, this.plugins = this.processor.plugins.map((EE => "object" === typeof EE && EE.prepare ? {
            ...EE,
            ...EE.prepare(this.result)
          } : EE))
        }
        async () {
          return this.error ? Promise.reject(this.error) : this.processed ? Promise.resolve(this.result) : (this.processing || (this.processing = this.runAsync()), this.processing)
        } catch (EE) {
          return this.async().catch(EE)
        } finally(EE) {
          return this.async().then(EE, EE)
        }
        getAsyncError() {
          throw new Error("Use process(css).then(cb) to work with async plugins")
        }
        handleError(EE, mE) {
          let XE = this.result.lastPlugin;
          try {
            mE && mE.addToError(EE), this.error = EE, "CssSyntaxError" !== EE.name || EE.plugin ? XE.postcssVersion : (EE.plugin = XE.postcssPlugin, EE.setMessage())
          } catch (uE) {
            console && console.error && console.error(uE)
          }
          return EE
        }
        prepareVisitors() {
          this.listeners = {};
          let EE = (EE, mE, XE) => {
            this.listeners[mE] || (this.listeners[mE] = []), this.listeners[mE].push([EE, XE])
          };
          for (let mE of this.plugins)
            if ("object" === typeof mE)
              for (let XE in mE) {
                if (!CE[XE] && /^[A-Z]/.test(XE)) throw new Error(`Unknown event ${XE} in ${mE.postcssPlugin}. Try to update PostCSS (${this.processor.version} now).`);
                if (!IE[XE])
                  if ("object" === typeof mE[XE])
                    for (let uE in mE[XE]) EE(mE, "*" === uE ? XE : XE + "-" + uE.toLowerCase(), mE[XE][uE]);
                  else "function" === typeof mE[XE] && EE(mE, XE, mE[XE])
              }
          this.hasListener = Object.keys(this.listeners).length > 0
        }
        async runAsync() {
          this.plugin = 0;
          for (let EE = 0; EE < this.plugins.length; EE++) {
            let XE = this.plugins[EE],
              uE = this.runOnRoot(XE);
            if (cE(uE)) try {
              await uE
            } catch (mE) {
              throw this.handleError(mE)
            }
          }
          if (this.prepareVisitors(), this.hasListener) {
            let mE = this.result.root;
            for (; !mE[EE];) {
              mE[EE] = !0;
              let uE = [ME(mE)];
              for (; uE.length > 0;) {
                let EE = this.visitTick(uE);
                if (cE(EE)) try {
                  await EE
                } catch (XE) {
                  let EE = uE[uE.length - 1].node;
                  throw this.handleError(XE, EE)
                }
              }
            }
            if (this.listeners.OnceExit)
              for (let [EE, uE] of this.listeners.OnceExit) {
                this.result.lastPlugin = EE;
                try {
                  if ("document" === mE.type) {
                    let EE = mE.nodes.map((EE => uE(EE, this.helpers)));
                    await Promise.all(EE)
                  } else await uE(mE, this.helpers)
                } catch (XE) {
                  throw this.handleError(XE)
                }
              }
          }
          return this.processed = !0, this.stringify()
        }
        runOnRoot(EE) {
          this.result.lastPlugin = EE;
          try {
            if ("object" === typeof EE && EE.Once) {
              if ("document" === this.result.root.type) {
                let mE = this.result.root.nodes.map((mE => EE.Once(mE, this.helpers)));
                return cE(mE[0]) ? Promise.all(mE) : mE
              }
              return EE.Once(this.result.root, this.helpers)
            }
            if ("function" === typeof EE) return EE(this.result.root, this.result)
          } catch (mE) {
            throw this.handleError(mE)
          }
        }
        stringify() {
          if (this.error) throw this.error;
          if (this.stringified) return this.result;
          this.stringified = !0, this.sync();
          let EE = this.result.opts,
            mE = uE;
          EE.syntax && (mE = EE.syntax.stringify), EE.stringifier && (mE = EE.stringifier), mE.stringify && (mE = mE.stringify);
          let OE = new XE(mE, this.result.root, this.result.opts).generate();
          return this.result.css = OE[0], this.result.map = OE[1], this.result
        }
        sync() {
          if (this.error) throw this.error;
          if (this.processed) return this.result;
          if (this.processed = !0, this.processing) throw this.getAsyncError();
          for (let EE of this.plugins) {
            if (cE(this.runOnRoot(EE))) throw this.getAsyncError()
          }
          if (this.prepareVisitors(), this.hasListener) {
            let mE = this.result.root;
            for (; !mE[EE];) mE[EE] = !0, this.walkSync(mE);
            if (this.listeners.OnceExit)
              if ("document" === mE.type)
                for (let EE of mE.nodes) this.visitSync(this.listeners.OnceExit, EE);
              else this.visitSync(this.listeners.OnceExit, mE)
          }
          return this.result
        }
        then(EE, mE) {
          return this.async().then(EE, mE)
        }
        toString() {
          return this.css
        }
        visitSync(EE, mE) {
          for (let [uE, OE] of EE) {
            let EE;
            this.result.lastPlugin = uE;
            try {
              EE = OE(mE, this.helpers)
            } catch (XE) {
              throw this.handleError(XE, mE.proxyOf)
            }
            if ("root" !== mE.type && "document" !== mE.type && !mE.parent) return !0;
            if (cE(EE)) throw this.getAsyncError()
          }
        }
        visitTick(mE) {
          let XE = mE[mE.length - 1],
            {
              node: uE,
              visitors: OE
            } = XE;
          if ("root" !== uE.type && "document" !== uE.type && !uE.parent) return void mE.pop();
          if (OE.length > 0 && XE.visitorIndex < OE.length) {
            let [EE, mE] = OE[XE.visitorIndex];
            XE.visitorIndex += 1, XE.visitorIndex === OE.length && (XE.visitors = [], XE.visitorIndex = 0), this.result.lastPlugin = EE;
            try {
              return mE(uE.toProxy(), this.helpers)
            } catch (lE) {
              throw this.handleError(lE, uE)
            }
          }
          if (0 !== XE.iterator) {
            let OE, pE = XE.iterator;
            for (; OE = uE.nodes[uE.indexes[pE]];)
              if (uE.indexes[pE] += 1, !OE[EE]) return OE[EE] = !0, void mE.push(ME(OE));
            XE.iterator = 0, delete uE.indexes[pE]
          }
          let pE = XE.events;
          for (; XE.eventIndex < pE.length;) {
            let mE = pE[XE.eventIndex];
            if (XE.eventIndex += 1, 0 === mE) return void(uE.nodes && uE.nodes.length && (uE[EE] = !0, XE.iterator = uE.getIterator()));
            if (this.listeners[mE]) return void(XE.visitors = this.listeners[mE])
          }
          mE.pop()
        }
        walkSync(mE) {
          mE[EE] = !0;
          let XE = LE(mE);
          for (let uE of XE)
            if (0 === uE) mE.nodes && mE.each((mE => {
              mE[EE] || this.walkSync(mE)
            }));
            else {
              let EE = this.listeners[uE];
              if (EE && this.visitSync(EE, mE.toProxy())) return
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
      return PE.registerPostcss = EE => {
        AE = EE
      }, LX = PE, PE.default = PE, DE.registerLazyResult(PE), pE.registerLazyResult(PE), LX
    }

    function kX() {
      if (oX) return PX;
      oX = 1;
      let EE = function() {
          if (AX) return eX;
          AX = 1;
          let EE = BX(),
            mE = zX(),
            XE = (WX(), VX());
          const uE = NX();
          class OE {
            constructor(XE, OE, pE) {
              let lE;
              OE = OE.toString(), this.stringified = !1, this._processor = XE, this._css = OE, this._opts = pE, this._map = void 0;
              let UE = mE;
              this.result = new uE(this._processor, lE, this._opts), this.result.css = OE;
              let DE = this;
              Object.defineProperty(this.result, "root", {
                get: () => DE.root
              });
              let qE = new EE(UE, lE, this._opts, OE);
              if (qE.isMap()) {
                let [EE, mE] = qE.generate();
                EE && (this.result.css = EE), mE && (this.result.map = mE)
              } else qE.clearAnnotation(), this.result.css = qE.css
            }
            async () {
              return this.error ? Promise.reject(this.error) : Promise.resolve(this.result)
            } catch (EE) {
              return this.async().catch(EE)
            } finally(EE) {
              return this.async().then(EE, EE)
            }
            sync() {
              if (this.error) throw this.error;
              return this.result
            }
            then(EE, mE) {
              return this.async().then(EE, mE)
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
              let EE, mE = XE;
              try {
                EE = mE(this._css, this._opts)
              } catch (uE) {
                this.error = uE
              }
              if (this.error) throw this.error;
              return this._root = EE, EE
            }
            get[Symbol.toStringTag]() {
              return "NoWorkResult"
            }
          }
          return eX = OE, OE.default = OE, eX
        }(),
        mE = YX(),
        XE = gX(),
        uE = wX();
      class OE {
        constructor() {
          let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
          this.version = "8.4.38", this.plugins = this.normalize(EE)
        }
        normalize(EE) {
          let mE = [];
          for (let XE of EE)
            if (!0 === XE.postcss ? XE = XE() : XE.postcss && (XE = XE.postcss), "object" === typeof XE && Array.isArray(XE.plugins)) mE = mE.concat(XE.plugins);
            else if ("object" === typeof XE && XE.postcssPlugin) mE.push(XE);
          else if ("function" === typeof XE) mE.push(XE);
          else {
            if ("object" !== typeof XE || !XE.parse && !XE.stringify) throw new Error(XE + " is not a PostCSS plugin")
          }
          return mE
        }
        process(XE) {
          let uE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          return this.plugins.length || uE.parser || uE.stringifier || uE.syntax ? new mE(this, XE, uE) : new EE(this, XE, uE)
        }
        use(EE) {
          return this.plugins = this.plugins.concat(this.normalize([EE])), this
        }
      }
      return PX = OE, OE.default = OE, uE.registerProcessor(OE), XE.registerProcessor(OE), PX
    }
    const rX = cm(function() {
      if (bX) return yX;
      bX = 1;
      let EE = Tm(),
        mE = SX(),
        XE = YX(),
        uE = KX(),
        OE = kX(),
        pE = zX(),
        lE = function() {
          if (TX) return JX;
          TX = 1;
          let EE = SX(),
            mE = sX(),
            XE = fX(),
            uE = FX(),
            OE = RX(),
            pE = wX(),
            lE = vX();

          function UE(DE, qE) {
            if (Array.isArray(DE)) return DE.map((EE => UE(EE)));
            let {
              inputs: CE,
              ...IE
            } = DE;
            if (CE) {
              qE = [];
              for (let EE of CE) {
                let XE = {
                  ...EE,
                  __proto__: OE.prototype
                };
                XE.map && (XE.map = {
                  ...XE.map,
                  __proto__: mE.prototype
                }), qE.push(XE)
              }
            }
            if (IE.nodes && (IE.nodes = DE.nodes.map((EE => UE(EE, qE)))), IE.source) {
              let {
                inputId: EE,
                ...mE
              } = IE.source;
              IE.source = mE, null != EE && (IE.source.input = qE[EE])
            }
            if ("root" === IE.type) return new pE(IE);
            if ("decl" === IE.type) return new EE(IE);
            if ("rule" === IE.type) return new lE(IE);
            if ("comment" === IE.type) return new XE(IE);
            if ("atrule" === IE.type) return new uE(IE);
            throw new Error("Unknown node type: " + DE.type)
          }
          return JX = UE, UE.default = UE, JX
        }(),
        UE = gX(),
        DE = xX(),
        qE = fX(),
        CE = FX(),
        IE = NX(),
        cE = RX(),
        LE = VX(),
        ME = GX(),
        eE = vX(),
        AE = wX(),
        PE = QX();

      function oE() {
        for (var EE = arguments.length, mE = new Array(EE), XE = 0; XE < EE; XE++) mE[XE] = arguments[XE];
        return 1 === mE.length && Array.isArray(mE[0]) && (mE = mE[0]), new OE(mE)
      }
      return oE.plugin = function(EE, mE) {
        let XE, uE = !1;

        function pE() {
          console && console.warn && !uE && (uE = !0, console.warn(EE + ": postcss.plugin was deprecated. Migration guide:\nhttps://evilmartians.com/chronicles/postcss-8-plugin-migration"), {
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
          }.LANG.startsWith("cn") && console.warn(EE + ": \u91cc\u9762 postcss.plugin \u88ab\u5f03\u7528. \u8fc1\u79fb\u6307\u5357:\nhttps://www.w3ctech.com/topic/2226"));
          let XE = mE(...arguments);
          return XE.postcssPlugin = EE, XE.postcssVersion = (new OE).version, XE
        }
        return Object.defineProperty(pE, "postcss", {
          get: () => (XE || (XE = pE()), XE)
        }), pE.process = function(EE, mE, XE) {
          return oE([pE(XE)]).process(EE, mE)
        }, pE
      }, oE.stringify = pE, oE.parse = LE, oE.fromJSON = lE, oE.list = ME, oE.comment = EE => new qE(EE), oE.atRule = EE => new CE(EE), oE.decl = EE => new mE(EE), oE.rule = EE => new eE(EE), oE.root = EE => new AE(EE), oE.document = EE => new UE(EE), oE.CssSyntaxError = EE, oE.Declaration = mE, oE.YXE = uE, oE.Processor = OE, oE.Document = UE, oE.Comment = qE, oE.Warning = DE, oE.AtRule = CE, oE.Result = IE, oE.Input = cE, oE.Rule = eE, oE.Root = AE, oE.Node = PE, XE.registerPostcss(oE), yX = oE, oE.default = oE, yX
    }());
    rX.stringify, rX.fromJSON, rX.plugin, rX.parse, rX.list, rX.document, rX.comment, rX.atRule, rX.rule, rX.decl, rX.root, rX.CssSyntaxError, rX.Declaration, rX.YXE, rX.Processor, rX.Document, rX.Comment, rX.Warning, rX.AtRule, rX.Result, rX.Input, rX.Rule, rX.Root, rX.Node;
    const ZX = {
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

    function dX(EE, mE) {
      const XE = null == mE ? void 0 : mE.stylesWithHoverClass.get(EE);
      if (XE) return XE;
      let uE = EE;
      try {
        uE = rX([Cm, Im]).process(EE).css
      } catch (OE) {
        console.warn("Failed to adapt css for replay", OE)
      }
      return null == mE || mE.stylesWithHoverClass.set(EE, uE), uE
    }

    function aX() {
      return {
        stylesWithHoverClass: new Map
      }
    }
    const tX = "rrweb-snapshot.createSandboxedIframe() requires root to be connected to a document before creating a sandboxed iframe.",
      Eu = new WeakSet;

    function mu(EE) {
      if (EE.UNSAFE_allowUnprotectedRebuild) return;
      const mE = EE.doc.defaultView;
      if (mE && (!Eu.has(EE.doc) || ! function(EE) {
          if (!EE || "IFRAME" !== EE.tagName) return !1;
          if (!("sandbox" in EE)) return !1;
          const mE = Array.from(EE.sandbox);
          return 1 === mE.length && "allow-same-origin" === mE[0]
        }(mE.frameElement))) throw new Error("rrweb-snapshot.rebuild() cannot rebuild into an unprotected browser document. Use rebuildIntoSandboxedIframe() or set UNSAFE_allowUnprotectedRebuild: true only when you accept the script-execution risk.")
    }

    function Xu(EE, mE, XE, uE) {
      const {
        doc: OE,
        hackCss: pE,
        cache: lE
      } = uE;
      EE.childNodes.length ? function(EE, mE, XE, uE) {
        const OE = [];
        for (const CE of EE.childNodes) CE.type === DE.Text && OE.push(CE);
        const pE = mE.split("/* rr_split */");
        for (; pE.length > 1 && pE.length > OE.length;) pE.splice(-2, 2, pE.slice(-2).join(""));
        let lE = "";
        XE && (lE = dX(pE.join(""), uE));
        let UE = 0,
          qE = -1;
        for (let DE = 0; DE < OE.length && DE !== pE.length; DE++) {
          const EE = OE[DE];
          let mE = pE[DE];
          const uE = DE < pE.length - 1 ? pE[DE + 1] : null;
          if (XE && uE) {
            let EE = UE,
              XE = uE.length;
            XE = Math.min(XE, 30);
            let OE = !1;
            for (; XE > 2; XE--) {
              const mE = uE.substring(0, XE),
                pE = lE.substring(UE).indexOf(mE);
              if (OE = -1 !== pE, OE) {
                EE += pE;
                break
              }
            }
            OE || (EE += mE.length), mE = lE.substring(UE, EE), UE = EE
          } else XE && (mE = lE.substring(UE)); - 1 !== qE && (mE = mE.substring(qE)), uE && (-1 !== qE || mE.endsWith("0p") && uE.startsWith("x")) && (qE = uE.indexOf("}"), -1 !== qE && (qE += 1, mE += uE.substring(0, qE))), EE.textContent = mE
        }
      }(EE, XE, pE, lE) : (pE && (XE = dX(XE, lE)), mE.appendChild(OE.createTextNode(XE)))
    }

    function uu(EE, mE) {
      var XE;
      const {
        doc: uE,
        hackCss: OE,
        cache: pE
      } = mE;
      switch (EE.type) {
        case DE.Document:
          return uE.implementation.createDocument(null, "", null);
        case DE.DocumentType:
          return uE.implementation.createDocumentType(EE.name || "html", EE.publicId, EE.systemId);
        case DE.Element: {
          const OE = function(EE) {
            let mE = ZX[EE.tagName] ? ZX[EE.tagName] : EE.tagName;
            return "link" === mE && EE.attributes._cssText && (mE = "style"), mE
          }(EE);
          let pE;
          EE.isSVG ? pE = uE.createElementNS("http://www.w3.org/2000/svg", OE) : (EE.isCustom && (null == (XE = uE.defaultView) ? void 0 : XE.customElements) && !uE.defaultView.customElements.get(EE.tagName) && uE.defaultView.customElements.define(EE.tagName, class extends uE.defaultView.HTMLElement {}), pE = uE.createElement(OE));
          const UE = {};
          for (const XE in EE.attributes) {
            if (!Object.prototype.hasOwnProperty.call(EE.attributes, XE)) continue;
            let DE = EE.attributes[XE];
            if (("option" !== OE || "selected" !== XE || !1 !== DE) && null !== DE)
              if (!0 === DE && (DE = ""), XE.startsWith("rr_")) UE[XE] = DE;
              else {
                if ("string" !== typeof DE);
                else {
                  if ("style" === OE && "_cssText" === XE) {
                    Xu(EE, pE, DE, mE);
                    continue
                  }
                  if ("textarea" === OE && "value" === XE) {
                    pE.appendChild(uE.createTextNode(DE)), EE.childNodes = [];
                    continue
                  }
                }
                try {
                  if (EE.isSVG && "xlink:href" === XE) pE.setAttributeNS("http://www.w3.org/1999/xlink", XE, DE.toString());
                  else if ("onload" === XE || "onclick" === XE || "onmouse" === XE.substring(0, 7)) pE.setAttribute("_" + XE, DE.toString());
                  else {
                    if ("meta" === OE && "Content-Security-Policy" === EE.attributes["http-equiv"] && "content" === XE) {
                      pE.setAttribute("csp-content", DE.toString());
                      continue
                    }
                    "link" === OE && ("preload" === EE.attributes.rel && "script" === EE.attributes.as || "modulepreload" === EE.attributes.rel) || "link" === OE && "prefetch" === EE.attributes.rel && "string" === typeof EE.attributes.href && "js" === RE(EE.attributes.href) || ("img" === OE && EE.attributes.srcset && EE.attributes.rr_dataURL ? pE.setAttribute("rrweb-original-srcset", EE.attributes.srcset) : pE.setAttribute(XE, DE.toString()))
                  }
                } catch (lE) {}
              }
          }
          for (const mE in UE) {
            const XE = UE[mE];
            if ("canvas" === OE && "rr_dataURL" === mE) {
              const EE = uE.createElement("img");
              EE.onload = () => {
                const mE = pE.getContext("2d");
                mE && mE.drawImage(EE, 0, 0, EE.width, EE.height)
              }, EE.src = XE.toString(), pE.RRNodeType && (pE.rr_dataURL = XE.toString())
            } else if ("img" === OE && "rr_dataURL" === mE) {
              const mE = pE;
              mE.currentSrc.startsWith("data:") || (mE.setAttribute("rrweb-original-src", EE.attributes.src), mE.src = XE.toString())
            }
            if ("rr_width" === mE) pE.style.setProperty("width", XE.toString());
            else if ("rr_height" === mE) pE.style.setProperty("height", XE.toString());
            else if ("rr_mediaCurrentTime" === mE && "number" === typeof XE) pE.currentTime = XE;
            else if ("rr_mediaState" === mE) switch (XE) {
              case "played":
                pE.play().catch((EE => console.warn("media playback error", EE)));
                break;
              case "paused":
                pE.pause()
            } else "rr_mediaPlaybackRate" === mE && "number" === typeof XE ? pE.playbackRate = XE : "rr_mediaMuted" === mE && "boolean" === typeof XE ? pE.muted = XE : "rr_mediaLoop" === mE && "boolean" === typeof XE ? pE.loop = XE : "rr_mediaVolume" === mE && "number" === typeof XE ? pE.volume = XE : "rr_open_mode" === mE && pE.setAttribute("rr_open_mode", XE)
          }
          if (EE.isShadowHost)
            if (pE.shadowRoot)
              for (; pE.shadowRoot.firstChild;) pE.shadowRoot.removeChild(pE.shadowRoot.firstChild);
            else pE.attachShadow({
              mode: "open"
            });
          return "input" !== OE && "textarea" !== OE || pE.setAttribute("autocomplete", "off"), pE
        }
        case DE.Text:
          return EE.isStyle && OE ? uE.createTextNode(dX(EE.textContent, pE)) : uE.createTextNode(EE.textContent);
        case DE.CDATA:
          return uE.createCDATASection(EE.textContent);
        case DE.Comment:
          return uE.createComment(EE.textContent);
        default:
          return null
      }
    }

    function Ou(EE, mE) {
      const {
        doc: XE,
        mirror: uE,
        skipChild: OE = !1,
        hackCss: pE = !0,
        afterAppend: lE,
        cache: UE
      } = mE;
      if (uE.has(EE.id)) {
        const mE = uE.Qv(EE.id),
          XE = uE.getMeta(mE);
        if (CE = EE, (qE = XE) && CE && qE.type === CE.type && (qE.type === DE.Document ? qE.compatMode === CE.compatMode : qE.type === DE.DocumentType ? qE.name === CE.name && qE.publicId === CE.publicId && qE.systemId === CE.systemId : qE.type === DE.Comment || qE.type === DE.Text || qE.type === DE.CDATA ? qE.textContent === CE.textContent : qE.type === DE.Element && qE.tagName === CE.tagName && JSON.stringify(qE.attributes) === JSON.stringify(CE.attributes) && qE.isSVG === CE.isSVG && qE.needBlock === CE.needBlock)) return uE.Qv(EE.id)
      }
      var qE, CE;
      let IE = uu(EE, {
        doc: XE,
        hackCss: pE,
        cache: UE
      });
      if (!IE) return null;
      if (EE.rootId && uE.Qv(EE.rootId) !== XE && uE.replace(EE.rootId, XE), EE.type === DE.Document && (XE.close(), XE.open(), "BackCompat" === EE.compatMode && EE.childNodes && EE.childNodes[0].type !== DE.DocumentType && (EE.childNodes[0].type === DE.Element && "xmlns" in EE.childNodes[0].attributes && "http://www.w3.org/1999/xhtml" === EE.childNodes[0].attributes.xmlns ? XE.write('<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "">') : XE.write('<!DOCTYPE html PUBLIC "-//W3C//DTD HTML 4.0 Transitional//EN" "">')), IE = XE), uE.add(IE, EE), (EE.type === DE.Document || EE.type === DE.Element) && !OE)
        for (const cE of EE.childNodes) {
          const mE = Ou(cE, {
            doc: XE,
            mirror: uE,
            skipChild: !1,
            hackCss: pE,
            afterAppend: lE,
            cache: UE
          });
          if (mE) {
            if (cE.isShadow && TE(IE) && IE.shadowRoot) IE.shadowRoot.appendChild(mE);
            else if (EE.type === DE.Document && cE.type == DE.Element) {
              const EE = mE;
              let XE = null;
              EE.childNodes.forEach((EE => {
                "BODY" === EE.nodeName && (XE = EE)
              })), XE ? (EE.removeChild(XE), IE.appendChild(mE), EE.appendChild(XE)) : IE.appendChild(mE)
            } else IE.appendChild(mE);
            lE && lE(mE, cE.id)
          } else console.warn("Failed to rebuild", cE)
        }
      return IE
    }

    function pu(EE, mE) {
      mu(mE);
      const {
        doc: XE,
        onVisit: uE,
        hackCss: OE = !0,
        afterAppend: pE,
        cache: lE,
        mirror: UE = new jE
      } = mE, qE = Ou(EE, {
        doc: XE,
        mirror: UE,
        skipChild: !1,
        hackCss: OE,
        afterAppend: pE,
        cache: lE
      });
      return function(EE, mE) {
        for (const uE of EE.getIds()) EE.has(uE) && (XE = EE.Qv(uE), mE(XE));
        var XE
      }(UE, (EE => {
        uE && uE(EE),
          function(EE, mE) {
            const XE = mE.getMeta(EE);
            if ((null == XE ? void 0 : XE.type) !== DE.Element) return;
            const uE = EE;
            for (const OE in XE.attributes) {
              if (!Object.prototype.hasOwnProperty.call(XE.attributes, OE) || !OE.startsWith("rr_")) continue;
              const EE = XE.attributes[OE];
              "rr_scrollLeft" === OE && (uE.scrollLeft = EE), "rr_scrollTop" === OE && (uE.scrollTop = EE)
            }
          }(EE, UE)
      })), qE
    }
    var lu = Object.defineProperty,
      Uu = (EE, mE, XE) => ((EE, mE, XE) => mE in EE ? lu(EE, mE, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: XE
      }) : EE[mE] = XE)(EE, "symbol" !== typeof mE ? mE + "" : mE, XE),
      Du = Object.defineProperty,
      qu = (EE, mE, XE) => ((EE, mE, XE) => mE in EE ? Du(EE, mE, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: XE
      }) : EE[mE] = XE)(EE, "symbol" !== typeof mE ? mE + "" : mE, XE);
    Date.now().toString();
    let Cu = class {
      constructor() {
        qu(this, "idNodeMap", new Map), qu(this, "nodeMetaMap", new WeakMap)
      }
      getId(EE) {
        var mE;
        if (!EE) return -1;
        return (null == (mE = this.getMeta(EE)) ? void 0 : mE.id) ?? -1
      }
      Qv(EE) {
        return this.idNodeMap.get(EE) || null
      }
      getIds() {
        return Array.from(this.idNodeMap.keys())
      }
      getMeta(EE) {
        return this.nodeMetaMap.get(EE) || null
      }
      removeNodeFromMap(EE) {
        const mE = this.getId(EE);
        this.idNodeMap.delete(mE), EE.childNodes && EE.childNodes.forEach((EE => this.removeNodeFromMap(EE)))
      }
      has(EE) {
        return this.idNodeMap.has(EE)
      }
      hasNode(EE) {
        return this.nodeMetaMap.has(EE)
      }
      add(EE, mE) {
        const XE = mE.id;
        this.idNodeMap.set(XE, EE), this.nodeMetaMap.set(EE, mE)
      }
      replace(EE, mE) {
        const XE = this.Qv(EE);
        if (XE) {
          const EE = this.nodeMetaMap.get(XE);
          EE && this.nodeMetaMap.set(mE, EE)
        }
        this.idNodeMap.set(EE, mE)
      }
      reset() {
        this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
      }
    };

    function Iu(EE) {
      return EE && EE.__esModule && Object.prototype.hasOwnProperty.call(EE, "default") ? EE.default : EE
    }

    function cu(EE) {
      if (EE.__esModule) return EE;
      var mE = EE.default;
      if ("function" == typeof mE) {
        var XE = function EE() {
          return this instanceof EE ? Reflect.construct(mE, arguments, this.constructor) : mE.apply(this, arguments)
        };
        XE.prototype = mE.prototype
      } else XE = {};
      return Object.defineProperty(XE, "__esModule", {
        value: !0
      }), Object.keys(EE).forEach((function(mE) {
        var uE = Object.getOwnPropertyDescriptor(EE, mE);
        Object.defineProperty(XE, mE, uE.get ? uE : {
          enumerable: !0,
          get: function() {
            return EE[mE]
          }
        })
      })), XE
    }
    var Lu, Mu = {
      exports: {}
    };

    function eu() {
      if (Lu) return Mu.exports;
      Lu = 1;
      var EE = String,
        mE = function() {
          return {
            isColorSupported: !1,
            reset: EE,
            bold: EE,
            dim: EE,
            italic: EE,
            underline: EE,
            inverse: EE,
            hidden: EE,
            strikethrough: EE,
            black: EE,
            red: EE,
            green: EE,
            yellow: EE,
            blue: EE,
            magenta: EE,
            cyan: EE,
            white: EE,
            gray: EE,
            bgBlack: EE,
            bgRed: EE,
            bgGreen: EE,
            bgYellow: EE,
            bgBlue: EE,
            bgMagenta: EE,
            bgCyan: EE,
            bgWhite: EE
          }
        };
      return Mu.exports = mE(), Mu.exports.createColors = mE, Mu.exports
    }
    const Au = cu(Object.freeze(Object.defineProperty({
      __proto__: null,
      default: {}
    }, Symbol.toStringTag, {
      value: "Module"
    })));
    var Pu, ou;

    function Ju() {
      if (ou) return Pu;
      ou = 1;
      let EE = eu(),
        mE = Au;
      class XE extends Error {
        constructor(EE, mE, uE, OE, pE, lE) {
          super(EE), this.name = "CssSyntaxError", this.reason = EE, pE && (this.file = pE), OE && (this.source = OE), lE && (this.plugin = lE), "undefined" !== typeof mE && "undefined" !== typeof uE && ("number" === typeof mE ? (this.line = mE, this.column = uE) : (this.line = mE.line, this.column = mE.column, this.endLine = uE.line, this.endColumn = uE.column)), this.setMessage(), Error.captureStackTrace && Error.captureStackTrace(this, XE)
        }
        setMessage() {
          this.message = this.plugin ? this.plugin + ": " : "", this.message += this.file ? this.file : "<css input>", "undefined" !== typeof this.line && (this.message += ":" + this.line + ":" + this.column), this.message += ": " + this.reason
        }
        showSourceCode(XE) {
          if (!this.source) return "";
          let uE = this.source;
          null == XE && (XE = EE.isColorSupported), mE && XE && (uE = mE(uE));
          let OE, pE, lE = uE.split(/\r?\n/),
            UE = Math.max(this.line - 3, 0),
            DE = Math.min(this.line + 2, lE.length),
            qE = String(DE).length;
          if (XE) {
            let {
              bold: mE,
              gray: XE,
              red: uE
            } = EE.createColors(!0);
            OE = EE => mE(uE(EE)), pE = EE => XE(EE)
          } else OE = pE = EE => EE;
          return lE.slice(UE, DE).map(((EE, mE) => {
            let XE = UE + 1 + mE,
              uE = " " + (" " + XE).slice(-qE) + " | ";
            if (XE === this.line) {
              let mE = pE(uE.replace(/\d/g, " ")) + EE.slice(0, this.column - 1).replace(/[^\t]/g, " ");
              return OE(">") + pE(uE) + EE + "\n " + mE + OE("^")
            }
            return " " + pE(uE) + EE
          })).join("\n")
        }
        toString() {
          let EE = this.showSourceCode();
          return EE && (EE = "\n\n" + EE + "\n"), this.name + ": " + this.message + EE
        }
      }
      return Pu = XE, XE.default = XE, Pu
    }
    var Tu, yu, bu, Hu, hu, ju, zu, Qu, Su, iu, su, Ru, Bu, fu, Ku, gu, Wu, xu, Nu, Fu, wu, Gu, vu, nu, Vu, Yu, ku, ru, Zu, du, au, tu, EO, mO, XO, uO, OO, pO, lO, UO, DO, qO, CO, IO, cO, LO, MO, eO, AO, PO, oO, JO, TO, yO = {};

    function bO() {
      return Tu || (Tu = 1, yO.isClean = Symbol("isClean"), yO.my = Symbol("my")), yO
    }

    function HO() {
      if (bu) return yu;
      bu = 1;
      const EE = {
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
      class mE {
        constructor(EE) {
          this.builder = EE
        }
        atrule(EE, mE) {
          let XE = "@" + EE.name,
            uE = EE.params ? this.rawValue(EE, "params") : "";
          if ("undefined" !== typeof EE.raws.afterName ? XE += EE.raws.afterName : uE && (XE += " "), EE.nodes) this.block(EE, XE + uE);
          else {
            let OE = (EE.raws.between || "") + (mE ? ";" : "");
            this.builder(XE + uE + OE, EE)
          }
        }
        beforeAfter(EE, mE) {
          let XE;
          XE = "decl" === EE.type ? this.raw(EE, null, "beforeDecl") : "comment" === EE.type ? this.raw(EE, null, "beforeComment") : "before" === mE ? this.raw(EE, null, "beforeRule") : this.raw(EE, null, "beforeClose");
          let uE = EE.parent,
            OE = 0;
          for (; uE && "root" !== uE.type;) OE += 1, uE = uE.parent;
          if (XE.includes("\n")) {
            let mE = this.raw(EE, null, "indent");
            if (mE.length)
              for (let EE = 0; EE < OE; EE++) XE += mE
          }
          return XE
        }
        block(EE, mE) {
          let XE, uE = this.raw(EE, "between", "beforeOpen");
          this.builder(mE + uE + "{", EE, "start"), EE.nodes && EE.nodes.length ? (this.body(EE), XE = this.raw(EE, "after")) : XE = this.raw(EE, "after", "emptyBody"), XE && this.builder(XE), this.builder("}", EE, "end")
        }
        body(EE) {
          let mE = EE.nodes.length - 1;
          for (; mE > 0 && "comment" === EE.nodes[mE].type;) mE -= 1;
          let XE = this.raw(EE, "semicolon");
          for (let uE = 0; uE < EE.nodes.length; uE++) {
            let OE = EE.nodes[uE],
              pE = this.raw(OE, "before");
            pE && this.builder(pE), this.stringify(OE, mE !== uE || XE)
          }
        }
        comment(EE) {
          let mE = this.raw(EE, "left", "commentLeft"),
            XE = this.raw(EE, "right", "commentRight");
          this.builder("/*" + mE + EE.text + XE + "*/", EE)
        }
        decl(EE, mE) {
          let XE = this.raw(EE, "between", "colon"),
            uE = EE.prop + XE + this.rawValue(EE, "value");
          EE.important && (uE += EE.raws.important || " !important"), mE && (uE += ";"), this.builder(uE, EE)
        }
        document(EE) {
          this.body(EE)
        }
        raw(mE, XE, uE) {
          let OE;
          if (uE || (uE = XE), XE && (OE = mE.raws[XE], "undefined" !== typeof OE)) return OE;
          let pE = mE.parent;
          if ("before" === uE) {
            if (!pE || "root" === pE.type && pE.first === mE) return "";
            if (pE && "document" === pE.type) return ""
          }
          if (!pE) return EE[uE];
          let lE = mE.root();
          if (lE.rawCache || (lE.rawCache = {}), "undefined" !== typeof lE.rawCache[uE]) return lE.rawCache[uE];
          if ("before" === uE || "after" === uE) return this.beforeAfter(mE, uE);
          {
            let EE = "raw" + ((UE = uE)[0].toUpperCase() + UE.slice(1));
            this[EE] ? OE = this[EE](lE, mE) : lE.walk((EE => {
              if (OE = EE.raws[XE], "undefined" !== typeof OE) return !1
            }))
          }
          var UE;
          return "undefined" === typeof OE && (OE = EE[uE]), lE.rawCache[uE] = OE, OE
        }
        rawBeforeClose(EE) {
          let mE;
          return EE.walk((EE => {
            if (EE.nodes && EE.nodes.length > 0 && "undefined" !== typeof EE.raws.after) return mE = EE.raws.after, mE.includes("\n") && (mE = mE.replace(/[^\n]+$/, "")), !1
          })), mE && (mE = mE.replace(/\S/g, "")), mE
        }
        rawBeforeComment(EE, mE) {
          let XE;
          return EE.walkComments((EE => {
            if ("undefined" !== typeof EE.raws.before) return XE = EE.raws.before, XE.includes("\n") && (XE = XE.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof XE ? XE = this.raw(mE, null, "beforeDecl") : XE && (XE = XE.replace(/\S/g, "")), XE
        }
        rawBeforeDecl(EE, mE) {
          let XE;
          return EE.walkDecls((EE => {
            if ("undefined" !== typeof EE.raws.before) return XE = EE.raws.before, XE.includes("\n") && (XE = XE.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof XE ? XE = this.raw(mE, null, "beforeRule") : XE && (XE = XE.replace(/\S/g, "")), XE
        }
        rawBeforeOpen(EE) {
          let mE;
          return EE.walk((EE => {
            if ("decl" !== EE.type && (mE = EE.raws.between, "undefined" !== typeof mE)) return !1
          })), mE
        }
        rawBeforeRule(EE) {
          let mE;
          return EE.walk((XE => {
            if (XE.nodes && (XE.parent !== EE || EE.first !== XE) && "undefined" !== typeof XE.raws.before) return mE = XE.raws.before, mE.includes("\n") && (mE = mE.replace(/[^\n]+$/, "")), !1
          })), mE && (mE = mE.replace(/\S/g, "")), mE
        }
        rawColon(EE) {
          let mE;
          return EE.walkDecls((EE => {
            if ("undefined" !== typeof EE.raws.between) return mE = EE.raws.between.replace(/[^\s:]/g, ""), !1
          })), mE
        }
        rawEmptyBody(EE) {
          let mE;
          return EE.walk((EE => {
            if (EE.nodes && 0 === EE.nodes.length && (mE = EE.raws.after, "undefined" !== typeof mE)) return !1
          })), mE
        }
        rawIndent(EE) {
          if (EE.raws.indent) return EE.raws.indent;
          let mE;
          return EE.walk((XE => {
            let uE = XE.parent;
            if (uE && uE !== EE && uE.parent && uE.parent === EE && "undefined" !== typeof XE.raws.before) {
              let EE = XE.raws.before.split("\n");
              return mE = EE[EE.length - 1], mE = mE.replace(/\S/g, ""), !1
            }
          })), mE
        }
        rawSemicolon(EE) {
          let mE;
          return EE.walk((EE => {
            if (EE.nodes && EE.nodes.length && "decl" === EE.last.type && (mE = EE.raws.semicolon, "undefined" !== typeof mE)) return !1
          })), mE
        }
        rawValue(EE, mE) {
          let XE = EE[mE],
            uE = EE.raws[mE];
          return uE && uE.value === XE ? uE.raw : XE
        }
        root(EE) {
          this.body(EE), EE.raws.after && this.builder(EE.raws.after)
        }
        rule(EE) {
          this.block(EE, this.rawValue(EE, "selector")), EE.raws.ownSemicolon && this.builder(EE.raws.ownSemicolon, EE, "end")
        }
        stringify(EE, mE) {
          if (!this[EE.type]) throw new Error("Unknown AST node type " + EE.type + ". Maybe you need to change PostCSS stringifier.");
          this[EE.type](EE, mE)
        }
      }
      return yu = mE, mE.default = mE, yu
    }

    function hO() {
      if (hu) return Hu;
      hu = 1;
      let EE = HO();

      function mE(mE, XE) {
        new EE(XE).stringify(mE)
      }
      return Hu = mE, mE.default = mE, Hu
    }

    function jO() {
      if (zu) return ju;
      zu = 1;
      let {
        isClean: EE,
        my: mE
      } = bO(), XE = Ju(), uE = HO(), OE = hO();

      function pE(EE, mE) {
        let XE = new EE.constructor;
        for (let uE in EE) {
          if (!Object.prototype.hasOwnProperty.call(EE, uE)) continue;
          if ("proxyCache" === uE) continue;
          let OE = EE[uE],
            lE = typeof OE;
          "parent" === uE && "object" === lE ? mE && (XE[uE] = mE) : "source" === uE ? XE[uE] = OE : Array.isArray(OE) ? XE[uE] = OE.map((EE => pE(EE, XE))) : ("object" === lE && null !== OE && (OE = pE(OE)), XE[uE] = OE)
        }
        return XE
      }
      class lE {
        constructor() {
          let XE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          this.raws = {}, this[EE] = !1, this[mE] = !0;
          for (let EE in XE)
            if ("nodes" === EE) {
              this.nodes = [];
              for (let mE of XE[EE]) "function" === typeof mE.clone ? this.append(mE.clone()) : this.append(mE)
            } else this[EE] = XE[EE]
        }
        addToError(EE) {
          if (EE.postcssNode = this, EE.stack && this.source && /\n\s{4}at /.test(EE.stack)) {
            let mE = this.source;
            EE.stack = EE.stack.replace(/\n\s{4}at /, `$&${mE.input.from}:${mE.start.line}:${mE.start.column}$&`)
          }
          return EE
        }
        after(EE) {
          return this.parent.insertAfter(this, EE), this
        }
        assign() {
          let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          for (let mE in EE) this[mE] = EE[mE];
          return this
        }
        before(EE) {
          return this.parent.insertBefore(this, EE), this
        }
        cleanRaws(EE) {
          delete this.raws.before, delete this.raws.after, EE || delete this.raws.between
        }
        clone() {
          let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            mE = pE(this);
          for (let XE in EE) mE[XE] = EE[XE];
          return mE
        }
        cloneAfter() {
          let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            mE = this.clone(EE);
          return this.parent.insertAfter(this, mE), mE
        }
        cloneBefore() {
          let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            mE = this.clone(EE);
          return this.parent.insertBefore(this, mE), mE
        }
        error(EE) {
          let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.source) {
            let {
              end: XE,
              start: uE
            } = this.rangeBy(mE);
            return this.source.input.error(EE, {
              column: uE.column,
              line: uE.line
            }, {
              column: XE.column,
              line: XE.line
            }, mE)
          }
          return new XE(EE)
        }
        getProxyProcessor() {
          return {
            get: (EE, mE) => "proxyOf" === mE ? EE : "root" === mE ? () => EE.root().toProxy() : EE[mE],
            set: (EE, mE, XE) => (EE[mE] === XE || (EE[mE] = XE, "prop" !== mE && "value" !== mE && "name" !== mE && "params" !== mE && "important" !== mE && "text" !== mE || EE.markDirty()), !0)
          }
        }
        markDirty() {
          if (this[EE]) {
            this[EE] = !1;
            let mE = this;
            for (; mE = mE.parent;) mE[EE] = !1
          }
        }
        next() {
          if (!this.parent) return;
          let EE = this.parent.index(this);
          return this.parent.nodes[EE + 1]
        }
        positionBy(EE, mE) {
          let XE = this.source.start;
          if (EE.index) XE = this.positionInside(EE.index, mE);
          else if (EE.word) {
            let uE = (mE = this.toString()).indexOf(EE.word); - 1 !== uE && (XE = this.positionInside(uE, mE))
          }
          return XE
        }
        positionInside(EE, mE) {
          let XE = mE || this.toString(),
            uE = this.source.start.column,
            OE = this.source.start.line;
          for (let pE = 0; pE < EE; pE++) "\n" === XE[pE] ? (uE = 1, OE += 1) : uE += 1;
          return {
            column: uE,
            line: OE
          }
        }
        prev() {
          if (!this.parent) return;
          let EE = this.parent.index(this);
          return this.parent.nodes[EE - 1]
        }
        rangeBy(EE) {
          let mE = {
              column: this.source.start.column,
              line: this.source.start.line
            },
            XE = this.source.end ? {
              column: this.source.end.column + 1,
              line: this.source.end.line
            } : {
              column: mE.column + 1,
              line: mE.line
            };
          if (EE.word) {
            let uE = this.toString(),
              OE = uE.indexOf(EE.word); - 1 !== OE && (mE = this.positionInside(OE, uE), XE = this.positionInside(OE + EE.word.length, uE))
          } else EE.start ? mE = {
            column: EE.start.column,
            line: EE.start.line
          } : EE.index && (mE = this.positionInside(EE.index)), EE.end ? XE = {
            column: EE.end.column,
            line: EE.end.line
          } : "number" === typeof EE.endIndex ? XE = this.positionInside(EE.endIndex) : EE.index && (XE = this.positionInside(EE.index + 1));
          return (XE.line < mE.line || XE.line === mE.line && XE.column <= mE.column) && (XE = {
            column: mE.column + 1,
            line: mE.line
          }), {
            end: XE,
            start: mE
          }
        }
        raw(EE, mE) {
          return (new uE).raw(this, EE, mE)
        }
        remove() {
          return this.parent && this.parent.removeChild(this), this.parent = void 0, this
        }
        replaceWith() {
          if (this.parent) {
            let uE = this,
              OE = !1;
            for (var EE = arguments.length, mE = new Array(EE), XE = 0; XE < EE; XE++) mE[XE] = arguments[XE];
            for (let EE of mE) EE === this ? OE = !0 : OE ? (this.parent.insertAfter(uE, EE), uE = EE) : this.parent.insertBefore(uE, EE);
            OE || this.remove()
          }
          return this
        }
        root() {
          let EE = this;
          for (; EE.parent && "document" !== EE.parent.type;) EE = EE.parent;
          return EE
        }
        toJSON(EE, mE) {
          let XE = {},
            uE = null == mE;
          mE = mE || new Map;
          let OE = 0;
          for (let pE in this) {
            if (!Object.prototype.hasOwnProperty.call(this, pE)) continue;
            if ("parent" === pE || "proxyCache" === pE) continue;
            let EE = this[pE];
            if (Array.isArray(EE)) XE[pE] = EE.map((EE => "object" === typeof EE && EE.toJSON ? EE.toJSON(null, mE) : EE));
            else if ("object" === typeof EE && EE.toJSON) XE[pE] = EE.toJSON(null, mE);
            else if ("source" === pE) {
              let uE = mE.get(EE.input);
              null == uE && (uE = OE, mE.set(EE.input, OE), OE++), XE[pE] = {
                end: EE.end,
                inputId: uE,
                start: EE.start
              }
            } else XE[pE] = EE
          }
          return uE && (XE.inputs = [...mE.keys()].map((EE => EE.toJSON()))), XE
        }
        toProxy() {
          return this.proxyCache || (this.proxyCache = new Proxy(this, this.getProxyProcessor())), this.proxyCache
        }
        toString() {
          let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : OE;
          EE.stringify && (EE = EE.stringify);
          let mE = "";
          return EE(this, (EE => {
            mE += EE
          })), mE
        }
        warn(EE, mE, XE) {
          let uE = {
            node: this
          };
          for (let OE in XE) uE[OE] = XE[OE];
          return EE.warn(mE, uE)
        }
        get proxyOf() {
          return this
        }
      }
      return ju = lE, lE.default = lE, ju
    }

    function zO() {
      if (Su) return Qu;
      Su = 1;
      let EE = jO();
      class mE extends EE {
        constructor(EE) {
          EE && "undefined" !== typeof EE.value && "string" !== typeof EE.value && (EE = {
            ...EE,
            value: String(EE.value)
          }), super(EE), this.type = "decl"
        }
        get variable() {
          return this.prop.startsWith("--") || "$" === this.prop[0]
        }
      }
      return Qu = mE, mE.default = mE, Qu
    }

    function QO() {
      if (su) return iu;
      su = 1;
      return iu = {
        nanoid: function() {
          let EE = "",
            mE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 21;
          for (; mE--;) EE += "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict" [64 * Math.random() | 0];
          return EE
        },
        customAlphabet: function(EE) {
          let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 21;
          return function() {
            let XE = "",
              uE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : mE;
            for (; uE--;) XE += EE[Math.random() * EE.length | 0];
            return XE
          }
        }
      }, iu
    }

    function SO() {
      if (Bu) return Ru;
      Bu = 1;
      let {
        SourceMapConsumer: EE,
        SourceMapGenerator: mE
      } = Au, {
        existsSync: XE,
        readFileSync: uE
      } = Au, {
        dirname: OE,
        join: pE
      } = Au;
      class lE {
        constructor(EE, mE) {
          if (!1 === mE.map) return;
          this.loadAnnotation(EE), this.inline = this.startWith(this.annotation, "data:");
          let XE = mE.map ? mE.map.prev : void 0,
            uE = this.loadMap(mE.from, XE);
          !this.mapFile && mE.from && (this.mapFile = mE.from), this.mapFile && (this.root = OE(this.mapFile)), uE && (this.text = uE)
        }
        consumer() {
          return this.consumerCache || (this.consumerCache = new EE(this.text)), this.consumerCache
        }
        decodeInline(EE) {
          if (/^data:application\/json;charset=utf-?8,/.test(EE) || /^data:application\/json,/.test(EE)) return decodeURIComponent(EE.substr(RegExp.lastMatch.length));
          if (/^data:application\/json;charset=utf-?8;base64,/.test(EE) || /^data:application\/json;base64,/.test(EE)) return mE = EE.substr(RegExp.lastMatch.length), Buffer ? Buffer.from(mE, "base64").toString() : window.atob(mE);
          var mE;
          let XE = EE.match(/data:application\/json;([^,]+),/)[1];
          throw new Error("Unsupported source map encoding " + XE)
        }
        getAnnotationURL(EE) {
          return EE.replace(/^\/\*\s*# sourceMappingURL=/, "").trim()
        }
        isMap(EE) {
          return "object" === typeof EE && ("string" === typeof EE.mappings || "string" === typeof EE._mappings || Array.isArray(EE.sections))
        }
        loadAnnotation(EE) {
          let mE = EE.match(/\/\*\s*# sourceMappingURL=/gm);
          if (!mE) return;
          let XE = EE.lastIndexOf(mE.pop()),
            uE = EE.indexOf("*/", XE);
          XE > -1 && uE > -1 && (this.annotation = this.getAnnotationURL(EE.substring(XE, uE)))
        }
        loadFile(EE) {
          if (this.root = OE(EE), XE(EE)) return this.mapFile = EE, uE(EE, "utf-8").toString().trim()
        }
        loadMap(XE, uE) {
          if (!1 === uE) return !1;
          if (uE) {
            if ("string" === typeof uE) return uE;
            if ("function" !== typeof uE) {
              if (uE instanceof EE) return mE.fromSourceMap(uE).toString();
              if (uE instanceof mE) return uE.toString();
              if (this.isMap(uE)) return JSON.stringify(uE);
              throw new Error("Unsupported previous source map format: " + uE.toString())
            } {
              let EE = uE(XE);
              if (EE) {
                let mE = this.loadFile(EE);
                if (!mE) throw new Error("Unable to load previous source map: " + EE.toString());
                return mE
              }
            }
          } else {
            if (this.inline) return this.decodeInline(this.annotation);
            if (this.annotation) {
              let EE = this.annotation;
              return XE && (EE = pE(OE(XE), EE)), this.loadFile(EE)
            }
          }
        }
        startWith(EE, mE) {
          return !!EE && EE.substr(0, mE.length) === mE
        }
        withContent() {
          return !!(this.consumer().sourcesContent && this.consumer().sourcesContent.length > 0)
        }
      }
      return Ru = lE, lE.default = lE, Ru
    }

    function iO() {
      if (Ku) return fu;
      Ku = 1;
      let {
        SourceMapConsumer: EE,
        SourceMapGenerator: mE
      } = Au, {
        fileURLToPath: XE,
        pathToFileURL: uE
      } = Au, {
        isAbsolute: OE,
        resolve: pE
      } = Au, {
        nanoid: lE
      } = QO(), UE = Au, DE = Ju(), qE = SO(), CE = Symbol("fromOffsetCache"), IE = Boolean(EE && mE), cE = Boolean(pE && OE);
      class LE {
        constructor(EE) {
          let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (null === EE || "undefined" === typeof EE || "object" === typeof EE && !EE.toString) throw new Error(`PostCSS received ${EE} instead of CSS string`);
          if (this.css = EE.toString(), "\ufeff" === this.css[0] || "\ufffe" === this.css[0] ? (this.hasBOM = !0, this.css = this.css.slice(1)) : this.hasBOM = !1, mE.from && (!cE || /^\w+:\/\//.test(mE.from) || OE(mE.from) ? this.file = mE.from : this.file = pE(mE.from)), cE && IE) {
            let EE = new qE(this.css, mE);
            if (EE.text) {
              this.map = EE;
              let mE = EE.consumer().file;
              !this.file && mE && (this.file = this.mapResolve(mE))
            }
          }
          this.file || (this.id = "<input css " + lE(6) + ">"), this.map && (this.map.file = this.from)
        }
        error(EE, mE, XE) {
          let OE, pE, lE, UE = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
          if (mE && "object" === typeof mE) {
            let EE = mE,
              uE = XE;
            if ("number" === typeof EE.offset) {
              let uE = this.fromOffset(EE.offset);
              mE = uE.line, XE = uE.col
            } else mE = EE.line, XE = EE.column;
            if ("number" === typeof uE.offset) {
              let EE = this.fromOffset(uE.offset);
              pE = EE.line, lE = EE.col
            } else pE = uE.line, lE = uE.column
          } else if (!XE) {
            let EE = this.fromOffset(mE);
            mE = EE.line, XE = EE.col
          }
          let qE = this.origin(mE, XE, pE, lE);
          return OE = qE ? new DE(EE, void 0 === qE.endLine ? qE.line : {
            column: qE.column,
            line: qE.line
          }, void 0 === qE.endLine ? qE.column : {
            column: qE.endColumn,
            line: qE.endLine
          }, qE.source, qE.file, UE.plugin) : new DE(EE, void 0 === pE ? mE : {
            column: XE,
            line: mE
          }, void 0 === pE ? XE : {
            column: lE,
            line: pE
          }, this.css, this.file, UE.plugin), OE.input = {
            column: XE,
            endColumn: lE,
            endLine: pE,
            line: mE,
            source: this.css
          }, this.file && (uE && (OE.input.url = uE(this.file).toString()), OE.input.file = this.file), OE
        }
        fromOffset(EE) {
          let mE, XE;
          if (this[CE]) XE = this[CE];
          else {
            let EE = this.css.split("\n");
            XE = new Array(EE.length);
            let mE = 0;
            for (let uE = 0, OE = EE.length; uE < OE; uE++) XE[uE] = mE, mE += EE[uE].length + 1;
            this[CE] = XE
          }
          mE = XE[XE.length - 1];
          let uE = 0;
          if (EE >= mE) uE = XE.length - 1;
          else {
            let mE, OE = XE.length - 2;
            for (; uE < OE;)
              if (mE = uE + (OE - uE >> 1), EE < XE[mE]) OE = mE - 1;
              else {
                if (!(EE >= XE[mE + 1])) {
                  uE = mE;
                  break
                }
                uE = mE + 1
              }
          }
          return {
            col: EE - XE[uE] + 1,
            line: uE + 1
          }
        }
        mapResolve(EE) {
          return /^\w+:\/\//.test(EE) ? EE : pE(this.map.consumer().sourceRoot || this.map.root || ".", EE)
        }
        origin(EE, mE, pE, lE) {
          if (!this.map) return !1;
          let UE, DE, qE = this.map.consumer(),
            CE = qE.originalPositionFor({
              column: mE,
              line: EE
            });
          if (!CE.source) return !1;
          "number" === typeof pE && (UE = qE.originalPositionFor({
            column: lE,
            line: pE
          })), DE = OE(CE.source) ? uE(CE.source) : new URL(CE.source, this.map.consumer().sourceRoot || uE(this.map.mapFile));
          let IE = {
            column: CE.column,
            endColumn: UE && UE.column,
            endLine: UE && UE.line,
            line: CE.line,
            url: DE.toString()
          };
          if ("file:" === DE.protocol) {
            if (!XE) throw new Error("file: protocol is not available in this PostCSS build");
            IE.file = XE(DE)
          }
          let cE = qE.sourceContentFor(CE.source);
          return cE && (IE.source = cE), IE
        }
        toJSON() {
          let EE = {};
          for (let mE of ["hasBOM", "css", "file", "id"]) null != this[mE] && (EE[mE] = this[mE]);
          return this.map && (EE.map = {
            ...this.map
          }, EE.map.consumerCache && (EE.map.consumerCache = void 0)), EE
        }
        get from() {
          return this.file || this.id
        }
      }
      return fu = LE, LE.default = LE, UE && UE.registerInput && UE.registerInput(LE), fu
    }

    function sO() {
      if (Wu) return gu;
      Wu = 1;
      let {
        SourceMapConsumer: EE,
        SourceMapGenerator: mE
      } = Au, {
        dirname: XE,
        relative: uE,
        resolve: OE,
        sep: pE
      } = Au, {
        pathToFileURL: lE
      } = Au, UE = iO(), DE = Boolean(EE && mE), qE = Boolean(XE && OE && uE && pE);
      return gu = class {
        constructor(EE, mE, XE, uE) {
          this.stringify = EE, this.mapOpts = XE.map || {}, this.root = mE, this.opts = XE, this.css = uE, this.originalCSS = uE, this.usesFileUrls = !this.mapOpts.from && this.mapOpts.absolute, this.memoizedFileURLs = new Map, this.memoizedPaths = new Map, this.memoizedURLs = new Map
        }
        addAnnotation() {
          let EE;
          EE = this.isInline() ? "data:application/json;base64," + this.toBase64(this.map.toString()) : "string" === typeof this.mapOpts.annotation ? this.mapOpts.annotation : "function" === typeof this.mapOpts.annotation ? this.mapOpts.annotation(this.opts.to, this.root) : this.outputFile() + ".map";
          let mE = "\n";
          this.css.includes("\r\n") && (mE = "\r\n"), this.css += mE + "/*# sourceMappingURL=" + EE + " */"
        }
        applyPrevMaps() {
          for (let mE of this.previous()) {
            let uE, OE = this.toUrl(this.path(mE.file)),
              pE = mE.root || XE(mE.file);
            !1 === this.mapOpts.sourcesContent ? (uE = new EE(mE.text), uE.sourcesContent && (uE.sourcesContent = null)) : uE = mE.consumer(), this.map.applySourceMap(uE, OE, this.toUrl(this.path(pE)))
          }
        }
        clearAnnotation() {
          if (!1 !== this.mapOpts.annotation)
            if (this.root) {
              let EE;
              for (let mE = this.root.nodes.length - 1; mE >= 0; mE--) EE = this.root.nodes[mE], "comment" === EE.type && 0 === EE.text.indexOf("# sourceMappingURL=") && this.root.removeChild(mE)
            } else this.css && (this.css = this.css.replace(/\n*?\/\*#[\S\s]*?\*\/$/gm, ""))
        }
        generate() {
          if (this.clearAnnotation(), qE && DE && this.isMap()) return this.generateMap();
          {
            let EE = "";
            return this.stringify(this.root, (mE => {
              EE += mE
            })), [EE]
          }
        }
        generateMap() {
          if (this.root) this.generateString();
          else if (1 === this.previous().length) {
            let EE = this.previous()[0].consumer();
            EE.file = this.outputFile(), this.map = mE.fromSourceMap(EE, {
              ignoreInvalidMapping: !0
            })
          } else this.map = new mE({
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
          this.css = "", this.map = new mE({
            file: this.outputFile(),
            ignoreInvalidMapping: !0
          });
          let EE, XE, uE = 1,
            OE = 1,
            pE = "<no source>",
            lE = {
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
          this.stringify(this.root, ((mE, UE, DE) => {
            if (this.css += mE, UE && "end" !== DE && (lE.generated.line = uE, lE.generated.column = OE - 1, UE.source && UE.source.start ? (lE.source = this.sourcePath(UE), lE.original.line = UE.source.start.line, lE.original.column = UE.source.start.column - 1, this.map.addMapping(lE)) : (lE.source = pE, lE.original.line = 1, lE.original.column = 0, this.map.addMapping(lE))), EE = mE.match(/\n/g), EE ? (uE += EE.length, XE = mE.lastIndexOf("\n"), OE = mE.length - XE) : OE += mE.length, UE && "start" !== DE) {
              let EE = UE.parent || {
                raws: {}
              };
              ("decl" === UE.type || "atrule" === UE.type && !UE.nodes) && UE === EE.last && !EE.raws.semicolon || (UE.source && UE.source.end ? (lE.source = this.sourcePath(UE), lE.original.line = UE.source.end.line, lE.original.column = UE.source.end.column - 1, lE.generated.line = uE, lE.generated.column = OE - 2, this.map.addMapping(lE)) : (lE.source = pE, lE.original.line = 1, lE.original.column = 0, lE.generated.line = uE, lE.generated.column = OE - 1, this.map.addMapping(lE)))
            }
          }))
        }
        isAnnotation() {
          return !!this.isInline() || ("undefined" !== typeof this.mapOpts.annotation ? this.mapOpts.annotation : !this.previous().length || this.previous().some((EE => EE.annotation)))
        }
        isInline() {
          if ("undefined" !== typeof this.mapOpts.inline) return this.mapOpts.inline;
          let EE = this.mapOpts.annotation;
          return ("undefined" === typeof EE || !0 === EE) && (!this.previous().length || this.previous().some((EE => EE.inline)))
        }
        isMap() {
          return "undefined" !== typeof this.opts.map ? !!this.opts.map : this.previous().length > 0
        }
        isSourcesContent() {
          return "undefined" !== typeof this.mapOpts.sourcesContent ? this.mapOpts.sourcesContent : !this.previous().length || this.previous().some((EE => EE.withContent()))
        }
        outputFile() {
          return this.opts.to ? this.path(this.opts.to) : this.opts.from ? this.path(this.opts.from) : "to.css"
        }
        path(EE) {
          if (this.mapOpts.absolute) return EE;
          if (60 === EE.charCodeAt(0)) return EE;
          if (/^\w+:\/\//.test(EE)) return EE;
          let mE = this.memoizedPaths.get(EE);
          if (mE) return mE;
          let pE = this.opts.to ? XE(this.opts.to) : ".";
          "string" === typeof this.mapOpts.annotation && (pE = XE(OE(pE, this.mapOpts.annotation)));
          let lE = uE(pE, EE);
          return this.memoizedPaths.set(EE, lE), lE
        }
        previous() {
          if (!this.previousMaps)
            if (this.previousMaps = [], this.root) this.root.walk((EE => {
              if (EE.source && EE.source.input.map) {
                let mE = EE.source.input.map;
                this.previousMaps.includes(mE) || this.previousMaps.push(mE)
              }
            }));
            else {
              let EE = new UE(this.originalCSS, this.opts);
              EE.map && this.previousMaps.push(EE.map)
            } return this.previousMaps
        }
        setSourcesContent() {
          let EE = {};
          if (this.root) this.root.walk((mE => {
            if (mE.source) {
              let XE = mE.source.input.from;
              if (XE && !EE[XE]) {
                EE[XE] = !0;
                let uE = this.usesFileUrls ? this.toFileUrl(XE) : this.toUrl(this.path(XE));
                this.map.setSourceContent(uE, mE.source.input.css)
              }
            }
          }));
          else if (this.css) {
            let EE = this.opts.from ? this.toUrl(this.path(this.opts.from)) : "<no source>";
            this.map.setSourceContent(EE, this.css)
          }
        }
        sourcePath(EE) {
          return this.mapOpts.from ? this.toUrl(this.mapOpts.from) : this.usesFileUrls ? this.toFileUrl(EE.source.input.from) : this.toUrl(this.path(EE.source.input.from))
        }
        toBase64(EE) {
          return Buffer ? Buffer.from(EE).toString("base64") : window.btoa(unescape(encodeURIComponent(EE)))
        }
        toFileUrl(EE) {
          let mE = this.memoizedFileURLs.get(EE);
          if (mE) return mE;
          if (lE) {
            let mE = lE(EE).toString();
            return this.memoizedFileURLs.set(EE, mE), mE
          }
          throw new Error("`map.absolute` option is not available in this PostCSS build")
        }
        toUrl(EE) {
          let mE = this.memoizedURLs.get(EE);
          if (mE) return mE;
          "\\" === pE && (EE = EE.replace(/\\/g, "/"));
          let XE = encodeURI(EE).replace(/[#?]/g, encodeURIComponent);
          return this.memoizedURLs.set(EE, XE), XE
        }
      }
    }

    function RO() {
      if (Nu) return xu;
      Nu = 1;
      let EE = jO();
      class mE extends EE {
        constructor(EE) {
          super(EE), this.type = "comment"
        }
      }
      return xu = mE, mE.default = mE, xu
    }

    function BO() {
      if (wu) return Fu;
      wu = 1;
      let EE, mE, XE, uE, {
          isClean: OE,
          my: pE
        } = bO(),
        lE = zO(),
        UE = RO(),
        DE = jO();

      function qE(EE) {
        return EE.map((EE => (EE.nodes && (EE.nodes = qE(EE.nodes)), delete EE.source, EE)))
      }

      function CE(EE) {
        if (EE[OE] = !1, EE.proxyOf.nodes)
          for (let mE of EE.proxyOf.nodes) CE(mE)
      }
      class IE extends DE {
        append() {
          for (var EE = arguments.length, mE = new Array(EE), XE = 0; XE < EE; XE++) mE[XE] = arguments[XE];
          for (let uE of mE) {
            let EE = this.normalize(uE, this.last);
            for (let mE of EE) this.proxyOf.nodes.push(mE)
          }
          return this.markDirty(), this
        }
        cleanRaws(EE) {
          if (super.cleanRaws(EE), this.nodes)
            for (let mE of this.nodes) mE.cleanRaws(EE)
        }
        each(EE) {
          if (!this.proxyOf.nodes) return;
          let mE, XE, uE = this.getIterator();
          for (; this.indexes[uE] < this.proxyOf.nodes.length && (mE = this.indexes[uE], XE = EE(this.proxyOf.nodes[mE], mE), !1 !== XE);) this.indexes[uE] += 1;
          return delete this.indexes[uE], XE
        }
        every(EE) {
          return this.nodes.every(EE)
        }
        getIterator() {
          this.lastEach || (this.lastEach = 0), this.indexes || (this.indexes = {}), this.lastEach += 1;
          let EE = this.lastEach;
          return this.indexes[EE] = 0, EE
        }
        getProxyProcessor() {
          return {
            get: (EE, mE) => "proxyOf" === mE ? EE : EE[mE] ? "each" === mE || "string" === typeof mE && mE.startsWith("walk") ? function() {
              for (var XE = arguments.length, uE = new Array(XE), OE = 0; OE < XE; OE++) uE[OE] = arguments[OE];
              return EE[mE](...uE.map((EE => "function" === typeof EE ? (mE, XE) => EE(mE.toProxy(), XE) : EE)))
            } : "every" === mE || "some" === mE ? XE => EE[mE]((function(EE) {
              for (var mE = arguments.length, uE = new Array(mE > 1 ? mE - 1 : 0), OE = 1; OE < mE; OE++) uE[OE - 1] = arguments[OE];
              return XE(EE.toProxy(), ...uE)
            })) : "root" === mE ? () => EE.root().toProxy() : "nodes" === mE ? EE.nodes.map((EE => EE.toProxy())) : "first" === mE || "last" === mE ? EE[mE].toProxy() : EE[mE] : EE[mE],
            set: (EE, mE, XE) => (EE[mE] === XE || (EE[mE] = XE, "name" !== mE && "params" !== mE && "selector" !== mE || EE.markDirty()), !0)
          }
        }
        index(EE) {
          return "number" === typeof EE ? EE : (EE.proxyOf && (EE = EE.proxyOf), this.proxyOf.nodes.indexOf(EE))
        }
        insertAfter(EE, mE) {
          let XE, uE = this.index(EE),
            OE = this.normalize(mE, this.proxyOf.nodes[uE]).reverse();
          uE = this.index(EE);
          for (let pE of OE) this.proxyOf.nodes.splice(uE + 1, 0, pE);
          for (let pE in this.indexes) XE = this.indexes[pE], uE < XE && (this.indexes[pE] = XE + OE.length);
          return this.markDirty(), this
        }
        insertBefore(EE, mE) {
          let XE, uE = this.index(EE),
            OE = 0 === uE && "prepend",
            pE = this.normalize(mE, this.proxyOf.nodes[uE], OE).reverse();
          uE = this.index(EE);
          for (let lE of pE) this.proxyOf.nodes.splice(uE, 0, lE);
          for (let lE in this.indexes) XE = this.indexes[lE], uE <= XE && (this.indexes[lE] = XE + pE.length);
          return this.markDirty(), this
        }
        normalize(uE, DE) {
          if ("string" === typeof uE) uE = qE(EE(uE).nodes);
          else if ("undefined" === typeof uE) uE = [];
          else if (Array.isArray(uE)) {
            uE = uE.slice(0);
            for (let EE of uE) EE.parent && EE.parent.removeChild(EE, "ignore")
          } else if ("root" === uE.type && "document" !== this.type) {
            uE = uE.nodes.slice(0);
            for (let EE of uE) EE.parent && EE.parent.removeChild(EE, "ignore")
          } else if (uE.type) uE = [uE];
          else if (uE.prop) {
            if ("undefined" === typeof uE.value) throw new Error("Value field is missed in node creation");
            "string" !== typeof uE.value && (uE.value = String(uE.value)), uE = [new lE(uE)]
          } else if (uE.selector) uE = [new mE(uE)];
          else if (uE.name) uE = [new XE(uE)];
          else {
            if (!uE.text) throw new Error("Unknown node type in node creation");
            uE = [new UE(uE)]
          }
          return uE.map((EE => (EE[pE] || IE.rebuild(EE), (EE = EE.proxyOf).parent && EE.parent.removeChild(EE), EE[OE] && CE(EE), "undefined" === typeof EE.raws.before && DE && "undefined" !== typeof DE.raws.before && (EE.raws.before = DE.raws.before.replace(/\S/g, "")), EE.parent = this.proxyOf, EE)))
        }
        prepend() {
          for (var EE = arguments.length, mE = new Array(EE), XE = 0; XE < EE; XE++) mE[XE] = arguments[XE];
          mE = mE.reverse();
          for (let uE of mE) {
            let EE = this.normalize(uE, this.first, "prepend").reverse();
            for (let mE of EE) this.proxyOf.nodes.unshift(mE);
            for (let mE in this.indexes) this.indexes[mE] = this.indexes[mE] + EE.length
          }
          return this.markDirty(), this
        }
        push(EE) {
          return EE.parent = this, this.proxyOf.nodes.push(EE), this
        }
        removeAll() {
          for (let EE of this.proxyOf.nodes) EE.parent = void 0;
          return this.proxyOf.nodes = [], this.markDirty(), this
        }
        removeChild(EE) {
          let mE;
          EE = this.index(EE), this.proxyOf.nodes[EE].parent = void 0, this.proxyOf.nodes.splice(EE, 1);
          for (let XE in this.indexes) mE = this.indexes[XE], mE >= EE && (this.indexes[XE] = mE - 1);
          return this.markDirty(), this
        }
        replaceValues(EE, mE, XE) {
          return XE || (XE = mE, mE = {}), this.walkDecls((uE => {
            mE.props && !mE.props.includes(uE.prop) || mE.fast && !uE.value.includes(mE.fast) || (uE.value = uE.value.replace(EE, XE))
          })), this.markDirty(), this
        }
        some(EE) {
          return this.nodes.some(EE)
        }
        walk(EE) {
          return this.each(((mE, XE) => {
            let uE;
            try {
              uE = EE(mE, XE)
            } catch (OE) {
              throw mE.addToError(OE)
            }
            return !1 !== uE && mE.walk && (uE = mE.walk(EE)), uE
          }))
        }
        walkAtRules(EE, mE) {
          return mE ? EE instanceof RegExp ? this.walk(((XE, uE) => {
            if ("atrule" === XE.type && EE.test(XE.name)) return mE(XE, uE)
          })) : this.walk(((XE, uE) => {
            if ("atrule" === XE.type && XE.name === EE) return mE(XE, uE)
          })) : (mE = EE, this.walk(((EE, XE) => {
            if ("atrule" === EE.type) return mE(EE, XE)
          })))
        }
        walkComments(EE) {
          return this.walk(((mE, XE) => {
            if ("comment" === mE.type) return EE(mE, XE)
          }))
        }
        walkDecls(EE, mE) {
          return mE ? EE instanceof RegExp ? this.walk(((XE, uE) => {
            if ("decl" === XE.type && EE.test(XE.prop)) return mE(XE, uE)
          })) : this.walk(((XE, uE) => {
            if ("decl" === XE.type && XE.prop === EE) return mE(XE, uE)
          })) : (mE = EE, this.walk(((EE, XE) => {
            if ("decl" === EE.type) return mE(EE, XE)
          })))
        }
        walkRules(EE, mE) {
          return mE ? EE instanceof RegExp ? this.walk(((XE, uE) => {
            if ("rule" === XE.type && EE.test(XE.selector)) return mE(XE, uE)
          })) : this.walk(((XE, uE) => {
            if ("rule" === XE.type && XE.selector === EE) return mE(XE, uE)
          })) : (mE = EE, this.walk(((EE, XE) => {
            if ("rule" === EE.type) return mE(EE, XE)
          })))
        }
        get first() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[0]
        }
        get last() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[this.proxyOf.nodes.length - 1]
        }
      }
      return IE.registerParse = mE => {
        EE = mE
      }, IE.registerRule = EE => {
        mE = EE
      }, IE.registerAtRule = EE => {
        XE = EE
      }, IE.registerRoot = EE => {
        uE = EE
      }, Fu = IE, IE.default = IE, IE.rebuild = EE => {
        "atrule" === EE.type ? Object.setPrototypeOf(EE, XE.prototype) : "rule" === EE.type ? Object.setPrototypeOf(EE, mE.prototype) : "decl" === EE.type ? Object.setPrototypeOf(EE, lE.prototype) : "comment" === EE.type ? Object.setPrototypeOf(EE, UE.prototype) : "root" === EE.type && Object.setPrototypeOf(EE, uE.prototype), EE[pE] = !0, EE.nodes && EE.nodes.forEach((EE => {
          IE.rebuild(EE)
        }))
      }, Fu
    }

    function fO() {
      if (vu) return Gu;
      vu = 1;
      let EE, mE, XE = BO();
      class uE extends XE {
        constructor(EE) {
          super({
            type: "document",
            ...EE
          }), this.nodes || (this.nodes = [])
        }
        toResult() {
          let XE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new EE(new mE, this, XE).stringify()
        }
      }
      return uE.registerLazyResult = mE => {
        EE = mE
      }, uE.registerProcessor = EE => {
        mE = EE
      }, Gu = uE, uE.default = uE, Gu
    }

    function KO() {
      if (Vu) return nu;
      Vu = 1;
      let EE = {};
      return nu = function(mE) {
        EE[mE] || (EE[mE] = !0, "undefined" !== typeof console && console.warn && console.warn(mE))
      }
    }

    function gO() {
      if (ku) return Yu;
      ku = 1;
      class EE {
        constructor(EE) {
          let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.type = "warning", this.text = EE, mE.node && mE.node.source) {
            let EE = mE.node.rangeBy(mE);
            this.line = EE.start.line, this.column = EE.start.column, this.endLine = EE.end.line, this.endColumn = EE.end.column
          }
          for (let XE in mE) this[XE] = mE[XE]
        }
        toString() {
          return this.node ? this.node.error(this.text, {
            index: this.index,
            plugin: this.plugin,
            word: this.word
          }).message : this.plugin ? this.plugin + ": " + this.text : this.text
        }
      }
      return Yu = EE, EE.default = EE, Yu
    }

    function WO() {
      if (Zu) return ru;
      Zu = 1;
      let EE = gO();
      class mE {
        constructor(EE, mE, XE) {
          this.processor = EE, this.messages = [], this.root = mE, this.opts = XE, this.css = void 0, this.map = void 0
        }
        toString() {
          return this.css
        }
        warn(mE) {
          let XE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          XE.plugin || this.lastPlugin && this.lastPlugin.postcssPlugin && (XE.plugin = this.lastPlugin.postcssPlugin);
          let uE = new EE(mE, XE);
          return this.messages.push(uE), uE
        }
        warnings() {
          return this.messages.filter((EE => "warning" === EE.type))
        }
        get content() {
          return this.css
        }
      }
      return ru = mE, mE.default = mE, ru
    }

    function xO() {
      if (EO) return tu;
      EO = 1;
      let EE = BO();
      class mE extends EE {
        constructor(EE) {
          super(EE), this.type = "atrule"
        }
        append() {
          return this.proxyOf.nodes || (this.nodes = []), super.append(...arguments)
        }
        prepend() {
          return this.proxyOf.nodes || (this.nodes = []), super.prepend(...arguments)
        }
      }
      return tu = mE, mE.default = mE, EE.registerAtRule(mE), tu
    }

    function NO() {
      if (XO) return mO;
      XO = 1;
      let EE, mE, XE = BO();
      class uE extends XE {
        constructor(EE) {
          super(EE), this.type = "root", this.nodes || (this.nodes = [])
        }
        normalize(EE, mE, XE) {
          let uE = super.normalize(EE);
          if (mE)
            if ("prepend" === XE) this.nodes.length > 1 ? mE.raws.before = this.nodes[1].raws.before : delete mE.raws.before;
            else if (this.first !== mE)
            for (let OE of uE) OE.raws.before = mE.raws.before;
          return uE
        }
        removeChild(EE, mE) {
          let XE = this.index(EE);
          return !mE && 0 === XE && this.nodes.length > 1 && (this.nodes[1].raws.before = this.nodes[XE].raws.before), super.removeChild(EE)
        }
        toResult() {
          let XE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new EE(new mE, this, XE).stringify()
        }
      }
      return uE.registerLazyResult = mE => {
        EE = mE
      }, uE.registerProcessor = EE => {
        mE = EE
      }, mO = uE, uE.default = uE, XE.registerRoot(uE), mO
    }

    function FO() {
      if (OO) return uO;
      OO = 1;
      let EE = {
        comma: mE => EE.split(mE, [","], !0),
        space: mE => EE.split(mE, [" ", "\n", "\t"]),
        split(EE, mE, XE) {
          let uE = [],
            OE = "",
            pE = !1,
            lE = 0,
            UE = !1,
            DE = "",
            qE = !1;
          for (let CE of EE) qE ? qE = !1 : "\\" === CE ? qE = !0 : UE ? CE === DE && (UE = !1) : '"' === CE || "'" === CE ? (UE = !0, DE = CE) : "(" === CE ? lE += 1 : ")" === CE ? lE > 0 && (lE -= 1) : 0 === lE && mE.includes(CE) && (pE = !0), pE ? ("" !== OE && uE.push(OE.trim()), OE = "", pE = !1) : OE += CE;
          return (XE || "" !== OE) && uE.push(OE.trim()), uE
        }
      };
      return uO = EE, EE.default = EE, uO
    }

    function wO() {
      if (lO) return pO;
      lO = 1;
      let EE = BO(),
        mE = FO();
      class XE extends EE {
        constructor(EE) {
          super(EE), this.type = "rule", this.nodes || (this.nodes = [])
        }
        get selectors() {
          return mE.comma(this.selector)
        }
        set selectors(EE) {
          let mE = this.selector ? this.selector.match(/,\s*/) : null,
            XE = mE ? mE[0] : "," + this.raw("between", "beforeOpen");
          this.selector = EE.join(XE)
        }
      }
      return pO = XE, XE.default = XE, EE.registerRule(XE), pO
    }

    function GO() {
      if (DO) return UO;
      DO = 1;
      let EE = zO(),
        mE = function() {
          if (au) return du;
          au = 1;
          const EE = "'".charCodeAt(0),
            mE = '"'.charCodeAt(0),
            XE = "\\".charCodeAt(0),
            uE = "/".charCodeAt(0),
            OE = "\n".charCodeAt(0),
            pE = " ".charCodeAt(0),
            lE = "\f".charCodeAt(0),
            UE = "\t".charCodeAt(0),
            DE = "\r".charCodeAt(0),
            qE = "[".charCodeAt(0),
            CE = "]".charCodeAt(0),
            IE = "(".charCodeAt(0),
            cE = ")".charCodeAt(0),
            LE = "{".charCodeAt(0),
            ME = "}".charCodeAt(0),
            eE = ";".charCodeAt(0),
            AE = "*".charCodeAt(0),
            PE = ":".charCodeAt(0),
            oE = "@".charCodeAt(0),
            JE = /[\t\n\f\r "#'()/;[\\\]{}]/g,
            TE = /[\t\n\f\r !"#'():;@[\\\]{}]|\/(?=\*)/g,
            yE = /.[\r\n"'(/\\]/,
            bE = /[\da-f]/i;
          return du = function(HE) {
            let hE, jE, zE, QE, SE, iE, sE, RE, BE, fE, KE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
              gE = HE.css.valueOf(),
              WE = KE.ignoreErrors,
              xE = gE.length,
              NE = 0,
              FE = [],
              wE = [];

            function GE(EE) {
              throw HE.error("Unclosed " + EE, NE)
            }
            return {
              back: function(EE) {
                wE.push(EE)
              },
              endOfFile: function() {
                return 0 === wE.length && NE >= xE
              },
              nextToken: function(HE) {
                if (wE.length) return wE.pop();
                if (NE >= xE) return;
                let KE = !!HE && HE.ignoreUnclosed;
                switch (hE = gE.charCodeAt(NE), hE) {
                  case OE:
                  case pE:
                  case UE:
                  case DE:
                  case lE:
                    jE = NE;
                    do {
                      jE += 1, hE = gE.charCodeAt(jE)
                    } while (hE === pE || hE === OE || hE === UE || hE === DE || hE === lE);
                    fE = ["space", gE.slice(NE, jE)], NE = jE - 1;
                    break;
                  case qE:
                  case CE:
                  case LE:
                  case ME:
                  case PE:
                  case eE:
                  case cE: {
                    let EE = String.fromCharCode(hE);
                    fE = [EE, EE, NE];
                    break
                  }
                  case IE:
                    if (RE = FE.length ? FE.pop()[1] : "", BE = gE.charCodeAt(NE + 1), "url" === RE && BE !== EE && BE !== mE && BE !== pE && BE !== OE && BE !== UE && BE !== lE && BE !== DE) {
                      jE = NE;
                      do {
                        if (iE = !1, jE = gE.indexOf(")", jE + 1), -1 === jE) {
                          if (WE || KE) {
                            jE = NE;
                            break
                          }
                          GE("bracket")
                        }
                        for (sE = jE; gE.charCodeAt(sE - 1) === XE;) sE -= 1, iE = !iE
                      } while (iE);
                      fE = ["brackets", gE.slice(NE, jE + 1), NE, jE], NE = jE
                    } else jE = gE.indexOf(")", NE + 1), QE = gE.slice(NE, jE + 1), -1 === jE || yE.test(QE) ? fE = ["(", "(", NE] : (fE = ["brackets", QE, NE, jE], NE = jE);
                    break;
                  case EE:
                  case mE:
                    zE = hE === EE ? "'" : '"', jE = NE;
                    do {
                      if (iE = !1, jE = gE.indexOf(zE, jE + 1), -1 === jE) {
                        if (WE || KE) {
                          jE = NE + 1;
                          break
                        }
                        GE("string")
                      }
                      for (sE = jE; gE.charCodeAt(sE - 1) === XE;) sE -= 1, iE = !iE
                    } while (iE);
                    fE = ["string", gE.slice(NE, jE + 1), NE, jE], NE = jE;
                    break;
                  case oE:
                    JE.lastIndex = NE + 1, JE.test(gE), jE = 0 === JE.lastIndex ? gE.length - 1 : JE.lastIndex - 2, fE = ["at-word", gE.slice(NE, jE + 1), NE, jE], NE = jE;
                    break;
                  case XE:
                    for (jE = NE, SE = !0; gE.charCodeAt(jE + 1) === XE;) jE += 1, SE = !SE;
                    if (hE = gE.charCodeAt(jE + 1), SE && hE !== uE && hE !== pE && hE !== OE && hE !== UE && hE !== DE && hE !== lE && (jE += 1, bE.test(gE.charAt(jE)))) {
                      for (; bE.test(gE.charAt(jE + 1));) jE += 1;
                      gE.charCodeAt(jE + 1) === pE && (jE += 1)
                    }
                    fE = ["word", gE.slice(NE, jE + 1), NE, jE], NE = jE;
                    break;
                  default:
                    hE === uE && gE.charCodeAt(NE + 1) === AE ? (jE = gE.indexOf("*/", NE + 2) + 1, 0 === jE && (WE || KE ? jE = gE.length : GE("comment")), fE = ["comment", gE.slice(NE, jE + 1), NE, jE], NE = jE) : (TE.lastIndex = NE + 1, TE.test(gE), jE = 0 === TE.lastIndex ? gE.length - 1 : TE.lastIndex - 2, fE = ["word", gE.slice(NE, jE + 1), NE, jE], FE.push(fE), NE = jE)
                }
                return NE++, fE
              },
              position: function() {
                return NE
              }
            }
          }, du
        }(),
        XE = RO(),
        uE = xO(),
        OE = NO(),
        pE = wO();
      const lE = {
        empty: !0,
        space: !0
      };
      return UO = class {
        constructor(EE) {
          this.input = EE, this.root = new OE, this.current = this.root, this.spaces = "", this.semicolon = !1, this.createTokenizer(), this.root.source = {
            input: EE,
            start: {
              column: 1,
              line: 1,
              offset: 0
            }
          }
        }
        atrule(EE) {
          let mE, XE, OE, pE = new uE;
          pE.name = EE[1].slice(1), "" === pE.name && this.unnamedAtrule(pE, EE), this.init(pE, EE[2]);
          let lE = !1,
            UE = !1,
            DE = [],
            qE = [];
          for (; !this.tokenizer.endOfFile();) {
            if (mE = (EE = this.tokenizer.nextToken())[0], "(" === mE || "[" === mE ? qE.push("(" === mE ? ")" : "]") : "{" === mE && qE.length > 0 ? qE.push("}") : mE === qE[qE.length - 1] && qE.pop(), 0 === qE.length) {
              if (";" === mE) {
                pE.source.end = this.Fy(EE[2]), pE.source.end.offset++, this.semicolon = !0;
                break
              }
              if ("{" === mE) {
                UE = !0;
                break
              }
              if ("}" === mE) {
                if (DE.length > 0) {
                  for (OE = DE.length - 1, XE = DE[OE]; XE && "space" === XE[0];) XE = DE[--OE];
                  XE && (pE.source.end = this.Fy(XE[3] || XE[2]), pE.source.end.offset++)
                }
                this.end(EE);
                break
              }
              DE.push(EE)
            } else DE.push(EE);
            if (this.tokenizer.endOfFile()) {
              lE = !0;
              break
            }
          }
          pE.raws.between = this.spacesAndCommentsFromEnd(DE), DE.length ? (pE.raws.afterName = this.spacesAndCommentsFromStart(DE), this.raw(pE, "params", DE), lE && (EE = DE[DE.length - 1], pE.source.end = this.Fy(EE[3] || EE[2]), pE.source.end.offset++, this.spaces = pE.raws.between, pE.raws.between = "")) : (pE.raws.afterName = "", pE.params = ""), UE && (pE.nodes = [], this.current = pE)
        }
        checkMissedSemicolon(EE) {
          let mE = this.colon(EE);
          if (!1 === mE) return;
          let XE, uE = 0;
          for (let OE = mE - 1; OE >= 0 && (XE = EE[OE], "space" === XE[0] || (uE += 1, 2 !== uE)); OE--);
          throw this.input.error("Missed semicolon", "word" === XE[0] ? XE[3] + 1 : XE[2])
        }
        colon(EE) {
          let mE, XE, uE, OE = 0;
          for (let [pE, lE] of EE.entries()) {
            if (mE = lE, XE = mE[0], "(" === XE && (OE += 1), ")" === XE && (OE -= 1), 0 === OE && ":" === XE) {
              if (uE) {
                if ("word" === uE[0] && "progid" === uE[1]) continue;
                return pE
              }
              this.doubleColon(mE)
            }
            uE = mE
          }
          return !1
        }
        comment(EE) {
          let mE = new XE;
          this.init(mE, EE[2]), mE.source.end = this.Fy(EE[3] || EE[2]), mE.source.end.offset++;
          let uE = EE[1].slice(2, -2);
          if (/^\s*$/.test(uE)) mE.text = "", mE.raws.left = uE, mE.raws.right = "";
          else {
            let EE = uE.match(/^(\s*)([^]*\S)(\s*)$/);
            mE.text = EE[2], mE.raws.left = EE[1], mE.raws.right = EE[3]
          }
        }
        createTokenizer() {
          this.tokenizer = mE(this.input)
        }
        decl(mE, XE) {
          let uE = new EE;
          this.init(uE, mE[0][2]);
          let OE, pE = mE[mE.length - 1];
          for (";" === pE[0] && (this.semicolon = !0, mE.pop()), uE.source.end = this.Fy(pE[3] || pE[2] || function(EE) {
              for (let mE = EE.length - 1; mE >= 0; mE--) {
                let XE = EE[mE],
                  uE = XE[3] || XE[2];
                if (uE) return uE
              }
            }(mE)), uE.source.end.offset++;
            "word" !== mE[0][0];) 1 === mE.length && this.unknownWord(mE), uE.raws.before += mE.shift()[1];
          for (uE.source.start = this.Fy(mE[0][2]), uE.prop = ""; mE.length;) {
            let EE = mE[0][0];
            if (":" === EE || "space" === EE || "comment" === EE) break;
            uE.prop += mE.shift()[1]
          }
          for (uE.raws.between = ""; mE.length;) {
            if (OE = mE.shift(), ":" === OE[0]) {
              uE.raws.between += OE[1];
              break
            }
            "word" === OE[0] && /\w/.test(OE[1]) && this.unknownWord([OE]), uE.raws.between += OE[1]
          }
          "_" !== uE.prop[0] && "*" !== uE.prop[0] || (uE.raws.before += uE.prop[0], uE.prop = uE.prop.slice(1));
          let lE, UE = [];
          for (; mE.length && (lE = mE[0][0], "space" === lE || "comment" === lE);) UE.push(mE.shift());
          this.precheckMissedSemicolon(mE);
          for (let EE = mE.length - 1; EE >= 0; EE--) {
            if (OE = mE[EE], "!important" === OE[1].toLowerCase()) {
              uE.important = !0;
              let XE = this.stringFrom(mE, EE);
              XE = this.spacesFromEnd(mE) + XE, " !important" !== XE && (uE.raws.important = XE);
              break
            }
            if ("important" === OE[1].toLowerCase()) {
              let XE = mE.slice(0),
                OE = "";
              for (let mE = EE; mE > 0; mE--) {
                let EE = XE[mE][0];
                if (0 === OE.trim().indexOf("!") && "space" !== EE) break;
                OE = XE.pop()[1] + OE
              }
              0 === OE.trim().indexOf("!") && (uE.important = !0, uE.raws.important = OE, mE = XE)
            }
            if ("space" !== OE[0] && "comment" !== OE[0]) break
          }
          mE.some((EE => "space" !== EE[0] && "comment" !== EE[0])) && (uE.raws.between += UE.map((EE => EE[1])).join(""), UE = []), this.raw(uE, "value", UE.concat(mE), XE), uE.value.includes(":") && !XE && this.checkMissedSemicolon(mE)
        }
        doubleColon(EE) {
          throw this.input.error("Double colon", {
            offset: EE[2]
          }, {
            offset: EE[2] + EE[1].length
          })
        }
        emptyRule(EE) {
          let mE = new pE;
          this.init(mE, EE[2]), mE.selector = "", mE.raws.between = "", this.current = mE
        }
        end(EE) {
          this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.semicolon = !1, this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.spaces = "", this.current.parent ? (this.current.source.end = this.Fy(EE[2]), this.current.source.end.offset++, this.current = this.current.parent) : this.unexpectedClose(EE)
        }
        endFile() {
          this.current.parent && this.unclosedBlock(), this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.root.source.end = this.Fy(this.tokenizer.position())
        }
        freeSemicolon(EE) {
          if (this.spaces += EE[1], this.current.nodes) {
            let EE = this.current.nodes[this.current.nodes.length - 1];
            EE && "rule" === EE.type && !EE.raws.ownSemicolon && (EE.raws.ownSemicolon = this.spaces, this.spaces = "")
          }
        }
        Fy(EE) {
          let mE = this.input.fromOffset(EE);
          return {
            column: mE.col,
            line: mE.line,
            offset: EE
          }
        }
        init(EE, mE) {
          this.current.push(EE), EE.source = {
            input: this.input,
            start: this.Fy(mE)
          }, EE.raws.before = this.spaces, this.spaces = "", "comment" !== EE.type && (this.semicolon = !1)
        }
        other(EE) {
          let mE = !1,
            XE = null,
            uE = !1,
            OE = null,
            pE = [],
            lE = EE[1].startsWith("--"),
            UE = [],
            DE = EE;
          for (; DE;) {
            if (XE = DE[0], UE.push(DE), "(" === XE || "[" === XE) OE || (OE = DE), pE.push("(" === XE ? ")" : "]");
            else if (lE && uE && "{" === XE) OE || (OE = DE), pE.push("}");
            else if (0 === pE.length) {
              if (";" === XE) {
                if (uE) return void this.decl(UE, lE);
                break
              }
              if ("{" === XE) return void this.rule(UE);
              if ("}" === XE) {
                this.tokenizer.back(UE.pop()), mE = !0;
                break
              }
              ":" === XE && (uE = !0)
            } else XE === pE[pE.length - 1] && (pE.pop(), 0 === pE.length && (OE = null));
            DE = this.tokenizer.nextToken()
          }
          if (this.tokenizer.endOfFile() && (mE = !0), pE.length > 0 && this.unclosedBracket(OE), mE && uE) {
            if (!lE)
              for (; UE.length && (DE = UE[UE.length - 1][0], "space" === DE || "comment" === DE);) this.tokenizer.back(UE.pop());
            this.decl(UE, lE)
          } else this.unknownWord(UE)
        }
        parse() {
          let EE;
          for (; !this.tokenizer.endOfFile();) switch (EE = this.tokenizer.nextToken(), EE[0]) {
            case "space":
              this.spaces += EE[1];
              break;
            case ";":
              this.freeSemicolon(EE);
              break;
            case "}":
              this.end(EE);
              break;
            case "comment":
              this.comment(EE);
              break;
            case "at-word":
              this.atrule(EE);
              break;
            case "{":
              this.emptyRule(EE);
              break;
            default:
              this.other(EE)
          }
          this.endFile()
        }
        precheckMissedSemicolon() {}
        raw(EE, mE, XE, uE) {
          let OE, pE, UE, DE, qE = XE.length,
            CE = "",
            IE = !0;
          for (let cE = 0; cE < qE; cE += 1) OE = XE[cE], pE = OE[0], "space" !== pE || cE !== qE - 1 || uE ? "comment" === pE ? (DE = XE[cE - 1] ? XE[cE - 1][0] : "empty", UE = XE[cE + 1] ? XE[cE + 1][0] : "empty", lE[DE] || lE[UE] || "," === CE.slice(-1) ? IE = !1 : CE += OE[1]) : CE += OE[1] : IE = !1;
          if (!IE) {
            let uE = XE.reduce(((EE, mE) => EE + mE[1]), "");
            EE.raws[mE] = {
              raw: uE,
              value: CE
            }
          }
          EE[mE] = CE
        }
        rule(EE) {
          EE.pop();
          let mE = new pE;
          this.init(mE, EE[0][2]), mE.raws.between = this.spacesAndCommentsFromEnd(EE), this.raw(mE, "selector", EE), this.current = mE
        }
        spacesAndCommentsFromEnd(EE) {
          let mE, XE = "";
          for (; EE.length && (mE = EE[EE.length - 1][0], "space" === mE || "comment" === mE);) XE = EE.pop()[1] + XE;
          return XE
        }
        spacesAndCommentsFromStart(EE) {
          let mE, XE = "";
          for (; EE.length && (mE = EE[0][0], "space" === mE || "comment" === mE);) XE += EE.shift()[1];
          return XE
        }
        spacesFromEnd(EE) {
          let mE, XE = "";
          for (; EE.length && (mE = EE[EE.length - 1][0], "space" === mE);) XE = EE.pop()[1] + XE;
          return XE
        }
        stringFrom(EE, mE) {
          let XE = "";
          for (let uE = mE; uE < EE.length; uE++) XE += EE[uE][1];
          return EE.splice(mE, EE.length - mE), XE
        }
        unclosedBlock() {
          let EE = this.current.source.start;
          throw this.input.error("Unclosed block", EE.line, EE.column)
        }
        unclosedBracket(EE) {
          throw this.input.error("Unclosed bracket", {
            offset: EE[2]
          }, {
            offset: EE[2] + 1
          })
        }
        unexpectedClose(EE) {
          throw this.input.error("Unexpected }", {
            offset: EE[2]
          }, {
            offset: EE[2] + 1
          })
        }
        unknownWord(EE) {
          throw this.input.error("Unknown word", {
            offset: EE[0][2]
          }, {
            offset: EE[0][2] + EE[0][1].length
          })
        }
        unnamedAtrule(EE, mE) {
          throw this.input.error("At-rule without name", {
            offset: mE[2]
          }, {
            offset: mE[2] + mE[1].length
          })
        }
      }
    }

    function vO() {
      if (CO) return qO;
      CO = 1;
      let EE = BO(),
        mE = GO(),
        XE = iO();

      function uE(EE, uE) {
        let OE = new XE(EE, uE),
          pE = new mE(OE);
        try {
          pE.parse()
        } catch (lE) {
          throw lE
        }
        return pE.root
      }
      return qO = uE, uE.default = uE, EE.registerParse(uE), qO
    }

    function nO() {
      if (cO) return IO;
      cO = 1;
      let {
        isClean: EE,
        my: mE
      } = bO(), XE = sO(), uE = hO(), OE = BO(), pE = fO(), lE = (KO(), WO()), UE = vO(), DE = NO();
      const qE = {
          atrule: "AtRule",
          comment: "Comment",
          decl: "Declaration",
          document: "Document",
          root: "Root",
          rule: "Rule"
        },
        CE = {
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
        IE = {
          Once: !0,
          postcssPlugin: !0,
          prepare: !0
        };

      function cE(EE) {
        return "object" === typeof EE && "function" === typeof EE.then
      }

      function LE(EE) {
        let mE = !1,
          XE = qE[EE.type];
        return "decl" === EE.type ? mE = EE.prop.toLowerCase() : "atrule" === EE.type && (mE = EE.name.toLowerCase()), mE && EE.append ? [XE, XE + "-" + mE, 0, XE + "Exit", XE + "Exit-" + mE] : mE ? [XE, XE + "-" + mE, XE + "Exit", XE + "Exit-" + mE] : EE.append ? [XE, 0, XE + "Exit"] : [XE, XE + "Exit"]
      }

      function ME(EE) {
        let mE;
        return mE = "document" === EE.type ? ["Document", 0, "DocumentExit"] : "root" === EE.type ? ["Root", 0, "RootExit"] : LE(EE), {
          eventIndex: 0,
          events: mE,
          iterator: 0,
          node: EE,
          visitorIndex: 0,
          visitors: []
        }
      }

      function eE(mE) {
        return mE[EE] = !1, mE.nodes && mE.nodes.forEach((EE => eE(EE))), mE
      }
      let AE = {};
      class PE {
        constructor(EE, XE, uE) {
          let pE;
          if (this.stringified = !1, this.processed = !1, "object" !== typeof XE || null === XE || "root" !== XE.type && "document" !== XE.type)
            if (XE instanceof PE || XE instanceof lE) pE = eE(XE.root), XE.map && ("undefined" === typeof uE.map && (uE.map = {}), uE.map.inline || (uE.map.inline = !1), uE.map.prev = XE.map);
            else {
              let EE = UE;
              uE.syntax && (EE = uE.syntax.parse), uE.parser && (EE = uE.parser), EE.parse && (EE = EE.parse);
              try {
                pE = EE(XE, uE)
              } catch (DE) {
                this.processed = !0, this.error = DE
              }
              pE && !pE[mE] && OE.rebuild(pE)
            }
          else pE = eE(XE);
          this.result = new lE(EE, pE, uE), this.helpers = {
            ...AE,
            postcss: AE,
            result: this.result
          }, this.plugins = this.processor.plugins.map((EE => "object" === typeof EE && EE.prepare ? {
            ...EE,
            ...EE.prepare(this.result)
          } : EE))
        }
        async () {
          return this.error ? Promise.reject(this.error) : this.processed ? Promise.resolve(this.result) : (this.processing || (this.processing = this.runAsync()), this.processing)
        } catch (EE) {
          return this.async().catch(EE)
        } finally(EE) {
          return this.async().then(EE, EE)
        }
        getAsyncError() {
          throw new Error("Use process(css).then(cb) to work with async plugins")
        }
        handleError(EE, mE) {
          let XE = this.result.lastPlugin;
          try {
            mE && mE.addToError(EE), this.error = EE, "CssSyntaxError" !== EE.name || EE.plugin ? XE.postcssVersion : (EE.plugin = XE.postcssPlugin, EE.setMessage())
          } catch (uE) {
            console && console.error && console.error(uE)
          }
          return EE
        }
        prepareVisitors() {
          this.listeners = {};
          let EE = (EE, mE, XE) => {
            this.listeners[mE] || (this.listeners[mE] = []), this.listeners[mE].push([EE, XE])
          };
          for (let mE of this.plugins)
            if ("object" === typeof mE)
              for (let XE in mE) {
                if (!CE[XE] && /^[A-Z]/.test(XE)) throw new Error(`Unknown event ${XE} in ${mE.postcssPlugin}. Try to update PostCSS (${this.processor.version} now).`);
                if (!IE[XE])
                  if ("object" === typeof mE[XE])
                    for (let uE in mE[XE]) EE(mE, "*" === uE ? XE : XE + "-" + uE.toLowerCase(), mE[XE][uE]);
                  else "function" === typeof mE[XE] && EE(mE, XE, mE[XE])
              }
          this.hasListener = Object.keys(this.listeners).length > 0
        }
        async runAsync() {
          this.plugin = 0;
          for (let EE = 0; EE < this.plugins.length; EE++) {
            let XE = this.plugins[EE],
              uE = this.runOnRoot(XE);
            if (cE(uE)) try {
              await uE
            } catch (mE) {
              throw this.handleError(mE)
            }
          }
          if (this.prepareVisitors(), this.hasListener) {
            let mE = this.result.root;
            for (; !mE[EE];) {
              mE[EE] = !0;
              let uE = [ME(mE)];
              for (; uE.length > 0;) {
                let EE = this.visitTick(uE);
                if (cE(EE)) try {
                  await EE
                } catch (XE) {
                  let EE = uE[uE.length - 1].node;
                  throw this.handleError(XE, EE)
                }
              }
            }
            if (this.listeners.OnceExit)
              for (let [EE, uE] of this.listeners.OnceExit) {
                this.result.lastPlugin = EE;
                try {
                  if ("document" === mE.type) {
                    let EE = mE.nodes.map((EE => uE(EE, this.helpers)));
                    await Promise.all(EE)
                  } else await uE(mE, this.helpers)
                } catch (XE) {
                  throw this.handleError(XE)
                }
              }
          }
          return this.processed = !0, this.stringify()
        }
        runOnRoot(EE) {
          this.result.lastPlugin = EE;
          try {
            if ("object" === typeof EE && EE.Once) {
              if ("document" === this.result.root.type) {
                let mE = this.result.root.nodes.map((mE => EE.Once(mE, this.helpers)));
                return cE(mE[0]) ? Promise.all(mE) : mE
              }
              return EE.Once(this.result.root, this.helpers)
            }
            if ("function" === typeof EE) return EE(this.result.root, this.result)
          } catch (mE) {
            throw this.handleError(mE)
          }
        }
        stringify() {
          if (this.error) throw this.error;
          if (this.stringified) return this.result;
          this.stringified = !0, this.sync();
          let EE = this.result.opts,
            mE = uE;
          EE.syntax && (mE = EE.syntax.stringify), EE.stringifier && (mE = EE.stringifier), mE.stringify && (mE = mE.stringify);
          let OE = new XE(mE, this.result.root, this.result.opts).generate();
          return this.result.css = OE[0], this.result.map = OE[1], this.result
        }
        sync() {
          if (this.error) throw this.error;
          if (this.processed) return this.result;
          if (this.processed = !0, this.processing) throw this.getAsyncError();
          for (let EE of this.plugins) {
            if (cE(this.runOnRoot(EE))) throw this.getAsyncError()
          }
          if (this.prepareVisitors(), this.hasListener) {
            let mE = this.result.root;
            for (; !mE[EE];) mE[EE] = !0, this.walkSync(mE);
            if (this.listeners.OnceExit)
              if ("document" === mE.type)
                for (let EE of mE.nodes) this.visitSync(this.listeners.OnceExit, EE);
              else this.visitSync(this.listeners.OnceExit, mE)
          }
          return this.result
        }
        then(EE, mE) {
          return this.async().then(EE, mE)
        }
        toString() {
          return this.css
        }
        visitSync(EE, mE) {
          for (let [uE, OE] of EE) {
            let EE;
            this.result.lastPlugin = uE;
            try {
              EE = OE(mE, this.helpers)
            } catch (XE) {
              throw this.handleError(XE, mE.proxyOf)
            }
            if ("root" !== mE.type && "document" !== mE.type && !mE.parent) return !0;
            if (cE(EE)) throw this.getAsyncError()
          }
        }
        visitTick(mE) {
          let XE = mE[mE.length - 1],
            {
              node: uE,
              visitors: OE
            } = XE;
          if ("root" !== uE.type && "document" !== uE.type && !uE.parent) return void mE.pop();
          if (OE.length > 0 && XE.visitorIndex < OE.length) {
            let [EE, mE] = OE[XE.visitorIndex];
            XE.visitorIndex += 1, XE.visitorIndex === OE.length && (XE.visitors = [], XE.visitorIndex = 0), this.result.lastPlugin = EE;
            try {
              return mE(uE.toProxy(), this.helpers)
            } catch (lE) {
              throw this.handleError(lE, uE)
            }
          }
          if (0 !== XE.iterator) {
            let OE, pE = XE.iterator;
            for (; OE = uE.nodes[uE.indexes[pE]];)
              if (uE.indexes[pE] += 1, !OE[EE]) return OE[EE] = !0, void mE.push(ME(OE));
            XE.iterator = 0, delete uE.indexes[pE]
          }
          let pE = XE.events;
          for (; XE.eventIndex < pE.length;) {
            let mE = pE[XE.eventIndex];
            if (XE.eventIndex += 1, 0 === mE) return void(uE.nodes && uE.nodes.length && (uE[EE] = !0, XE.iterator = uE.getIterator()));
            if (this.listeners[mE]) return void(XE.visitors = this.listeners[mE])
          }
          mE.pop()
        }
        walkSync(mE) {
          mE[EE] = !0;
          let XE = LE(mE);
          for (let uE of XE)
            if (0 === uE) mE.nodes && mE.each((mE => {
              mE[EE] || this.walkSync(mE)
            }));
            else {
              let EE = this.listeners[uE];
              if (EE && this.visitSync(EE, mE.toProxy())) return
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
      return PE.registerPostcss = EE => {
        AE = EE
      }, IO = PE, PE.default = PE, DE.registerLazyResult(PE), pE.registerLazyResult(PE), IO
    }

    function VO() {
      if (AO) return eO;
      AO = 1;
      let EE = function() {
          if (MO) return LO;
          MO = 1;
          let EE = sO(),
            mE = hO(),
            XE = (KO(), vO());
          const uE = WO();
          class OE {
            constructor(XE, OE, pE) {
              let lE;
              OE = OE.toString(), this.stringified = !1, this._processor = XE, this._css = OE, this._opts = pE, this._map = void 0;
              let UE = mE;
              this.result = new uE(this._processor, lE, this._opts), this.result.css = OE;
              let DE = this;
              Object.defineProperty(this.result, "root", {
                get: () => DE.root
              });
              let qE = new EE(UE, lE, this._opts, OE);
              if (qE.isMap()) {
                let [EE, mE] = qE.generate();
                EE && (this.result.css = EE), mE && (this.result.map = mE)
              } else qE.clearAnnotation(), this.result.css = qE.css
            }
            async () {
              return this.error ? Promise.reject(this.error) : Promise.resolve(this.result)
            } catch (EE) {
              return this.async().catch(EE)
            } finally(EE) {
              return this.async().then(EE, EE)
            }
            sync() {
              if (this.error) throw this.error;
              return this.result
            }
            then(EE, mE) {
              return this.async().then(EE, mE)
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
              let EE, mE = XE;
              try {
                EE = mE(this._css, this._opts)
              } catch (uE) {
                this.error = uE
              }
              if (this.error) throw this.error;
              return this._root = EE, EE
            }
            get[Symbol.toStringTag]() {
              return "NoWorkResult"
            }
          }
          return LO = OE, OE.default = OE, LO
        }(),
        mE = nO(),
        XE = fO(),
        uE = NO();
      class OE {
        constructor() {
          let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
          this.version = "8.4.38", this.plugins = this.normalize(EE)
        }
        normalize(EE) {
          let mE = [];
          for (let XE of EE)
            if (!0 === XE.postcss ? XE = XE() : XE.postcss && (XE = XE.postcss), "object" === typeof XE && Array.isArray(XE.plugins)) mE = mE.concat(XE.plugins);
            else if ("object" === typeof XE && XE.postcssPlugin) mE.push(XE);
          else if ("function" === typeof XE) mE.push(XE);
          else {
            if ("object" !== typeof XE || !XE.parse && !XE.stringify) throw new Error(XE + " is not a PostCSS plugin")
          }
          return mE
        }
        process(XE) {
          let uE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          return this.plugins.length || uE.parser || uE.stringifier || uE.syntax ? new mE(this, XE, uE) : new EE(this, XE, uE)
        }
        use(EE) {
          return this.plugins = this.plugins.concat(this.normalize([EE])), this
        }
      }
      return eO = OE, OE.default = OE, uE.registerProcessor(OE), XE.registerProcessor(OE), eO
    }
    const YO = Iu(function() {
      if (TO) return JO;
      TO = 1;
      let EE = Ju(),
        mE = zO(),
        XE = nO(),
        uE = BO(),
        OE = VO(),
        pE = hO(),
        lE = function() {
          if (oO) return PO;
          oO = 1;
          let EE = zO(),
            mE = SO(),
            XE = RO(),
            uE = xO(),
            OE = iO(),
            pE = NO(),
            lE = wO();

          function UE(DE, qE) {
            if (Array.isArray(DE)) return DE.map((EE => UE(EE)));
            let {
              inputs: CE,
              ...IE
            } = DE;
            if (CE) {
              qE = [];
              for (let EE of CE) {
                let XE = {
                  ...EE,
                  __proto__: OE.prototype
                };
                XE.map && (XE.map = {
                  ...XE.map,
                  __proto__: mE.prototype
                }), qE.push(XE)
              }
            }
            if (IE.nodes && (IE.nodes = DE.nodes.map((EE => UE(EE, qE)))), IE.source) {
              let {
                inputId: EE,
                ...mE
              } = IE.source;
              IE.source = mE, null != EE && (IE.source.input = qE[EE])
            }
            if ("root" === IE.type) return new pE(IE);
            if ("decl" === IE.type) return new EE(IE);
            if ("rule" === IE.type) return new lE(IE);
            if ("comment" === IE.type) return new XE(IE);
            if ("atrule" === IE.type) return new uE(IE);
            throw new Error("Unknown node type: " + DE.type)
          }
          return PO = UE, UE.default = UE, PO
        }(),
        UE = fO(),
        DE = gO(),
        qE = RO(),
        CE = xO(),
        IE = WO(),
        cE = iO(),
        LE = vO(),
        ME = FO(),
        eE = wO(),
        AE = NO(),
        PE = jO();

      function oE() {
        for (var EE = arguments.length, mE = new Array(EE), XE = 0; XE < EE; XE++) mE[XE] = arguments[XE];
        return 1 === mE.length && Array.isArray(mE[0]) && (mE = mE[0]), new OE(mE)
      }
      return oE.plugin = function(EE, mE) {
        let XE, uE = !1;

        function pE() {
          console && console.warn && !uE && (uE = !0, console.warn(EE + ": postcss.plugin was deprecated. Migration guide:\nhttps://evilmartians.com/chronicles/postcss-8-plugin-migration"), {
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
          }.LANG.startsWith("cn") && console.warn(EE + ": \u91cc\u9762 postcss.plugin \u88ab\u5f03\u7528. \u8fc1\u79fb\u6307\u5357:\nhttps://www.w3ctech.com/topic/2226"));
          let XE = mE(...arguments);
          return XE.postcssPlugin = EE, XE.postcssVersion = (new OE).version, XE
        }
        return Object.defineProperty(pE, "postcss", {
          get: () => (XE || (XE = pE()), XE)
        }), pE.process = function(EE, mE, XE) {
          return oE([pE(XE)]).process(EE, mE)
        }, pE
      }, oE.stringify = pE, oE.parse = LE, oE.fromJSON = lE, oE.list = ME, oE.comment = EE => new qE(EE), oE.atRule = EE => new CE(EE), oE.decl = EE => new mE(EE), oE.rule = EE => new eE(EE), oE.root = EE => new AE(EE), oE.document = EE => new UE(EE), oE.CssSyntaxError = EE, oE.Declaration = mE, oE.YXE = uE, oE.Processor = OE, oE.Document = UE, oE.Comment = qE, oE.Warning = DE, oE.AtRule = CE, oE.Result = IE, oE.Input = cE, oE.Rule = eE, oE.Root = AE, oE.Node = PE, XE.registerPostcss(oE), JO = oE, oE.default = oE, JO
    }());
    YO.stringify, YO.fromJSON, YO.plugin, YO.parse, YO.list, YO.document, YO.comment, YO.atRule, YO.rule, YO.decl, YO.root, YO.CssSyntaxError, YO.Declaration, YO.YXE, YO.Processor, YO.Document, YO.Comment, YO.Warning, YO.AtRule, YO.Result, YO.Input, YO.Rule, YO.Root, YO.Node;
    var kO = (EE => (EE[EE.Document = 0] = "Document", EE[EE.DocumentType = 1] = "DocumentType", EE[EE.Element = 2] = "Element", EE[EE.Text = 3] = "Text", EE[EE.CDATA = 4] = "CDATA", EE[EE.Comment = 5] = "Comment", EE))(kO || {});

    function rO(EE) {
      const mE = [];
      for (const XE in EE) {
        const uE = EE[XE];
        if ("string" !== typeof uE) continue;
        const OE = Ep(XE);
        mE.push(`${OE}: ${uE};`)
      }
      return mE.join(" ")
    }
    const ZO = /-([a-z])/g,
      dO = /^--[a-zA-Z0-9-]+$/,
      aO = EE => dO.test(EE) ? EE : EE.replace(ZO, ((EE, mE) => mE ? mE.toUpperCase() : "")),
      tO = /\B([A-Z])/g,
      Ep = EE => EE.replace(tO, "-$1").toLowerCase();
    class mp {
      constructor() {
        Uu(this, "parentElement", null), Uu(this, "parentNode", null), Uu(this, "ownerDocument"), Uu(this, "firstChild", null), Uu(this, "lastChild", null), Uu(this, "previousSibling", null), Uu(this, "nextSibling", null), Uu(this, "ELEMENT_NODE", 1), Uu(this, "TEXT_NODE", 3), Uu(this, "nodeType"), Uu(this, "nodeName"), Uu(this, "RRNodeType")
      }
      get childNodes() {
        const EE = [];
        let mE = this.firstChild;
        for (; mE;) EE.push(mE), mE = mE.nextSibling;
        return EE
      }
      contains(EE) {
        if (!(EE instanceof mp)) return !1;
        if (EE.ownerDocument !== this.ownerDocument) return !1;
        if (EE === this) return !0;
        for (; EE.parentNode;) {
          if (EE.parentNode === this) return !0;
          EE = EE.parentNode
        }
        return !1
      }
      appendChild(EE) {
        throw new Error("RRDomException: Failed to execute 'appendChild' on 'RRNode': This RRNode type does not support this method.")
      }
      insertBefore(EE, mE) {
        throw new Error("RRDomException: Failed to execute 'insertBefore' on 'RRNode': This RRNode type does not support this method.")
      }
      removeChild(EE) {
        throw new Error("RRDomException: Failed to execute 'removeChild' on 'RRNode': This RRNode type does not support this method.")
      }
      toString() {
        return "RRNode"
      }
    }
    class Xp extends mp {
      constructor() {
        for (var EE = arguments.length, mE = new Array(EE), XE = 0; XE < EE; XE++) mE[XE] = arguments[XE];
        super(mE), Uu(this, "nodeType", 9), Uu(this, "nodeName", "#document"), Uu(this, "compatMode", "CSS1Compat"), Uu(this, "RRNodeType", kO.Document), Uu(this, "textContent", null), this.ownerDocument = this
      }
      get documentElement() {
        return this.childNodes.find((EE => EE.RRNodeType === kO.Element && "HTML" === EE.tagName)) || null
      }
      get body() {
        var EE;
        return (null == (EE = this.documentElement) ? void 0 : EE.childNodes.find((EE => EE.RRNodeType === kO.Element && "BODY" === EE.tagName))) || null
      }
      get head() {
        var EE;
        return (null == (EE = this.documentElement) ? void 0 : EE.childNodes.find((EE => EE.RRNodeType === kO.Element && "HEAD" === EE.tagName))) || null
      }
      get implementation() {
        return this
      }
      get firstElementChild() {
        return this.documentElement
      }
      appendChild(EE) {
        const mE = EE.RRNodeType;
        if ((mE === kO.Element || mE === kO.DocumentType) && this.childNodes.some((EE => EE.RRNodeType === mE))) throw new Error(`RRDomException: Failed to execute 'appendChild' on 'RRNode': Only one ${mE===kO.Element?"RRElement":"RRDoctype"} on RRDocument allowed.`);
        const XE = cp(this, EE);
        return XE.parentElement = null, XE
      }
      insertBefore(EE, mE) {
        const XE = EE.RRNodeType;
        if ((XE === kO.Element || XE === kO.DocumentType) && this.childNodes.some((EE => EE.RRNodeType === XE))) throw new Error(`RRDomException: Failed to execute 'insertBefore' on 'RRNode': Only one ${XE===kO.Element?"RRElement":"RRDoctype"} on RRDocument allowed.`);
        const uE = Lp(this, EE, mE);
        return uE.parentElement = null, uE
      }
      removeChild(EE) {
        return Mp(this, EE)
      }
      open() {
        this.firstChild = null, this.lastChild = null
      }
      close() {}
      write(EE) {
        let mE;
        if ('<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "">' === EE ? mE = "-//W3C//DTD XHTML 1.0 Transitional//EN" : '<!DOCTYPE html PUBLIC "-//W3C//DTD HTML 4.0 Transitional//EN" "">' === EE && (mE = "-//W3C//DTD HTML 4.0 Transitional//EN"), mE) {
          const EE = this.createDocumentType("html", mE, "");
          this.open(), this.appendChild(EE)
        }
      }
      createDocument(EE, mE, XE) {
        return new Xp
      }
      createDocumentType(EE, mE, XE) {
        const uE = new Op(EE, mE, XE);
        return uE.ownerDocument = this, uE
      }
      createElement(EE) {
        const mE = new pp(EE);
        return mE.ownerDocument = this, mE
      }
      createElementNS(EE, mE) {
        return this.createElement(mE)
      }
      createTextNode(EE) {
        const mE = new Dp(EE);
        return mE.ownerDocument = this, mE
      }
      createComment(EE) {
        const mE = new qp(EE);
        return mE.ownerDocument = this, mE
      }
      createCDATASection(EE) {
        const mE = new Cp(EE);
        return mE.ownerDocument = this, mE
      }
      toString() {
        return "RRDocument"
      }
    }
    class Op extends mp {
      constructor(EE, mE, XE) {
        super(), Uu(this, "nodeType", 10), Uu(this, "RRNodeType", kO.DocumentType), Uu(this, "name"), Uu(this, "publicId"), Uu(this, "systemId"), Uu(this, "textContent", null), this.name = EE, this.publicId = mE, this.systemId = XE, this.nodeName = EE
      }
      toString() {
        return "RRDocumentType"
      }
    }
    class pp extends mp {
      constructor(EE) {
        super(), Uu(this, "nodeType", 1), Uu(this, "RRNodeType", kO.Element), Uu(this, "tagName"), Uu(this, "attributes", {}), Uu(this, "shadowRoot", null), Uu(this, "scrollLeft"), Uu(this, "scrollTop"), this.tagName = EE.toUpperCase(), this.nodeName = EE.toUpperCase()
      }
      get textContent() {
        let EE = "";
        return this.childNodes.forEach((mE => EE += mE.textContent)), EE
      }
      set textContent(EE) {
        this.firstChild = null, this.lastChild = null, this.appendChild(this.ownerDocument.createTextNode(EE))
      }
      get classList() {
        return new Ip(this.attributes.class, (EE => {
          this.attributes.class = EE
        }))
      }
      get id() {
        return this.attributes.id || ""
      }
      get className() {
        return this.attributes.class || ""
      }
      get style() {
        const EE = this.attributes.style ? function(EE) {
            const mE = {},
              XE = /:(.+)/;
            return EE.replace(/\/\*.*?\*\//g, "").split(/;(?![^(]*\))/g).forEach((function(EE) {
              if (EE) {
                const uE = EE.split(XE);
                uE.length > 1 && (mE[aO(uE[0].trim())] = uE[1].trim())
              }
            })), mE
          }(this.attributes.style) : {},
          mE = /\B([A-Z])/g;
        return EE.setProperty = (XE, uE, OE) => {
          if (mE.test(XE)) return;
          const pE = aO(XE);
          uE ? EE[pE] = uE : delete EE[pE], "important" === OE && (EE[pE] += " !important"), this.attributes.style = rO(EE)
        }, EE.removeProperty = XE => {
          if (mE.test(XE)) return "";
          const uE = aO(XE),
            OE = EE[uE] || "";
          return delete EE[uE], this.attributes.style = rO(EE), OE
        }, EE
      }
      getAttribute(EE) {
        return void 0 === this.attributes[EE] ? null : this.attributes[EE]
      }
      setAttribute(EE, mE) {
        this.attributes[EE] = mE
      }
      setAttributeNS(EE, mE, XE) {
        this.setAttribute(mE, XE)
      }
      removeAttribute(EE) {
        delete this.attributes[EE]
      }
      appendChild(EE) {
        return cp(this, EE)
      }
      insertBefore(EE, mE) {
        return Lp(this, EE, mE)
      }
      removeChild(EE) {
        return Mp(this, EE)
      }
      attachShadow(EE) {
        const mE = this.ownerDocument.createElement("SHADOWROOT");
        return this.shadowRoot = mE, mE
      }
      dispatchEvent(EE) {
        return !0
      }
      toString() {
        let EE = "";
        for (const mE in this.attributes) EE += `${mE}="${this.attributes[mE]}" `;
        return `${this.tagName} ${EE}`
      }
    }
    class lp extends pp {
      constructor() {
        super(...arguments), Uu(this, "currentTime"), Uu(this, "volume"), Uu(this, "paused"), Uu(this, "muted"), Uu(this, "playbackRate"), Uu(this, "loop")
      }
      attachShadow(EE) {
        throw new Error("RRDomException: Failed to execute 'attachShadow' on 'RRElement': This RRElement does not support attachShadow")
      }
      play() {
        this.paused = !1
      }
      pause() {
        this.paused = !0
      }
    }
    class Up extends pp {
      constructor() {
        super(...arguments), Uu(this, "tagName", "DIALOG"), Uu(this, "nodeName", "DIALOG")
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
    class Dp extends mp {
      constructor(EE) {
        super(), Uu(this, "nodeType", 3), Uu(this, "nodeName", "#text"), Uu(this, "RRNodeType", kO.Text), Uu(this, "data"), this.data = EE
      }
      get textContent() {
        return this.data
      }
      set textContent(EE) {
        this.data = EE
      }
      toString() {
        return `RRText text=${JSON.stringify(this.data)}`
      }
    }
    class qp extends mp {
      constructor(EE) {
        super(), Uu(this, "nodeType", 8), Uu(this, "nodeName", "#comment"), Uu(this, "RRNodeType", kO.Comment), Uu(this, "data"), this.data = EE
      }
      get textContent() {
        return this.data
      }
      set textContent(EE) {
        this.data = EE
      }
      toString() {
        return `RRComment text=${JSON.stringify(this.data)}`
      }
    }
    class Cp extends mp {
      constructor(EE) {
        super(), Uu(this, "nodeName", "#cdata-section"), Uu(this, "nodeType", 4), Uu(this, "RRNodeType", kO.CDATA), Uu(this, "data"), this.data = EE
      }
      get textContent() {
        return this.data
      }
      set textContent(EE) {
        this.data = EE
      }
      toString() {
        return `RRCDATASection data=${JSON.stringify(this.data)}`
      }
    }
    class Ip {
      constructor(EE, mE) {
        var XE = this;
        if (Uu(this, "onChange"), Uu(this, "classes", []), Uu(this, "add", (function() {
            for (var EE = arguments.length, mE = new Array(EE), uE = 0; uE < EE; uE++) mE[uE] = arguments[uE];
            for (const OE of mE) {
              const EE = String(OE);
              XE.classes.indexOf(EE) >= 0 || XE.classes.push(EE)
            }
            XE.onChange && XE.onChange(XE.classes.join(" "))
          })), Uu(this, "remove", (function() {
            for (var EE = arguments.length, mE = new Array(EE), uE = 0; uE < EE; uE++) mE[uE] = arguments[uE];
            XE.classes = XE.classes.filter((EE => -1 === mE.indexOf(EE))), XE.onChange && XE.onChange(XE.classes.join(" "))
          })), EE) {
          const mE = EE.trim().split(/\s+/);
          this.classes.push(...mE)
        }
        this.onChange = mE
      }
    }

    function cp(EE, mE) {
      return mE.parentNode && mE.parentNode.removeChild(mE), EE.lastChild ? (EE.lastChild.nextSibling = mE, mE.previousSibling = EE.lastChild) : (EE.firstChild = mE, mE.previousSibling = null), EE.lastChild = mE, mE.nextSibling = null, mE.parentNode = EE, mE.parentElement = EE, mE.ownerDocument = EE.ownerDocument, mE
    }

    function Lp(EE, mE, XE) {
      if (!XE) return cp(EE, mE);
      if (XE.parentNode !== EE) throw new Error("Failed to execute 'insertBefore' on 'RRNode': The RRNode before which the new node is to be inserted is not a child of this RRNode.");
      return mE === XE || (mE.parentNode && mE.parentNode.removeChild(mE), mE.previousSibling = XE.previousSibling, XE.previousSibling = mE, mE.nextSibling = XE, mE.previousSibling ? mE.previousSibling.nextSibling = mE : EE.firstChild = mE, mE.parentElement = EE, mE.parentNode = EE, mE.ownerDocument = EE.ownerDocument), mE
    }

    function Mp(EE, mE) {
      if (mE.parentNode !== EE) throw new Error("Failed to execute 'removeChild' on 'RRNode': The RRNode to be removed is not a child of this RRNode.");
      return mE.previousSibling ? mE.previousSibling.nextSibling = mE.nextSibling : EE.firstChild = mE.nextSibling, mE.nextSibling ? mE.nextSibling.previousSibling = mE.previousSibling : EE.lastChild = mE.previousSibling, mE.previousSibling = null, mE.nextSibling = null, mE.parentElement = null, mE.parentNode = null, mE
    }
    var ep = (EE => (EE[EE.PLACEHOLDER = 0] = "PLACEHOLDER", EE[EE.ELEMENT_NODE = 1] = "ELEMENT_NODE", EE[EE.ATTRIBUTE_NODE = 2] = "ATTRIBUTE_NODE", EE[EE.TEXT_NODE = 3] = "TEXT_NODE", EE[EE.CDATA_SECTION_NODE = 4] = "CDATA_SECTION_NODE", EE[EE.ENTITY_REFERENCE_NODE = 5] = "ENTITY_REFERENCE_NODE", EE[EE.ENTITY_NODE = 6] = "ENTITY_NODE", EE[EE.PROCESSING_INSTRUCTION_NODE = 7] = "PROCESSING_INSTRUCTION_NODE", EE[EE.COMMENT_NODE = 8] = "COMMENT_NODE", EE[EE.DOCUMENT_NODE = 9] = "DOCUMENT_NODE", EE[EE.DOCUMENT_TYPE_NODE = 10] = "DOCUMENT_TYPE_NODE", EE[EE.DOCUMENT_FRAGMENT_NODE = 11] = "DOCUMENT_FRAGMENT_NODE", EE))(ep || {});
    const Ap = {
        svg: "http://www.w3.org/2000/svg",
        "xlink:href": "http://www.w3.org/1999/xlink",
        xmlns: "http://www.w3.org/2000/xmlns/"
      },
      Pp = {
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
    let op = null;

    function Jp(EE, mE, XE) {
      let uE = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : mE.mirror || mE.ownerDocument.mirror;
      EE = function(EE, mE, XE, uE) {
          var OE;
          XE.afterAppend && !op && (op = new WeakSet, setTimeout((() => {
            op = null
          }), 0));
          if (!bp(EE, mE)) {
            const pE = yp(mE, XE.mirror, uE);
            null == (OE = EE.parentNode) || OE.replaceChild(pE, EE), EE = pE
          }
          switch (mE.RRNodeType) {
            case kO.Document:
              if (!Hp(EE, mE, XE.mirror, uE)) {
                const OE = uE.getMeta(mE);
                OE && (XE.mirror.removeNodeFromMap(EE), EE.close(), EE.open(), XE.mirror.add(EE, OE), null == op || op.add(EE))
              }
              break;
            case kO.Element: {
              const OE = EE,
                pE = mE;
              switch (pE.tagName) {
                case "IFRAME": {
                  const OE = EE.contentDocument;
                  if (!OE) break;
                  Jp(OE, mE.contentDocument, XE, uE);
                  break
                }
              }
              pE.shadowRoot && (OE.shadowRoot || OE.attachShadow({
                  mode: "open"
                }), Tp(OE.shadowRoot, pE.shadowRoot, XE, uE)),
                function(EE, mE, XE) {
                  const uE = EE.attributes,
                    OE = mE.attributes;
                  for (const lE in OE) {
                    const uE = OE[lE],
                      UE = XE.getMeta(mE);
                    if ((null == UE ? void 0 : UE.isSVG) && Ap[lE]) EE.setAttributeNS(Ap[lE], lE, uE);
                    else if ("CANVAS" === mE.tagName && "rr_dataURL" === lE) {
                      const mE = document.createElement("img");
                      mE.src = uE, mE.onload = () => {
                        const XE = EE.getContext("2d");
                        XE && XE.drawImage(mE, 0, 0, mE.width, mE.height)
                      }
                    } else {
                      if ("IFRAME" === mE.tagName && "srcdoc" === lE) continue;
                      try {
                        EE.setAttribute(lE, uE)
                      } catch (pE) {
                        console.warn(pE)
                      }
                    }
                  }
                  for (const {
                      name: lE
                    }
                    of Array.from(uE)) lE in OE || EE.removeAttribute(lE);
                  mE.scrollLeft && (EE.scrollLeft = mE.scrollLeft), mE.scrollTop && (EE.scrollTop = mE.scrollTop)
                }(OE, pE, uE);
              break
            }
          }
          return EE
        }(EE, mE, XE, uE), Tp(EE, mE, XE, uE),
        function(EE, mE, XE) {
          var uE;
          switch (mE.RRNodeType) {
            case kO.Document: {
              const EE = mE.scrollData;
              EE && XE.applyScroll(EE, !0);
              break
            }
            case kO.Element: {
              const uE = EE,
                pE = mE;
              switch (pE.scrollData && XE.applyScroll(pE.scrollData, !0), pE.inputData && XE.applyInput(pE.inputData), pE.tagName) {
                case "AUDIO":
                case "VIDEO": {
                  const mE = EE,
                    XE = pE;
                  void 0 !== XE.paused && (XE.paused ? mE.pause() : mE.play()), void 0 !== XE.muted && (mE.muted = XE.muted), void 0 !== XE.volume && (mE.volume = XE.volume), void 0 !== XE.currentTime && (mE.currentTime = XE.currentTime), void 0 !== XE.playbackRate && (mE.playbackRate = XE.playbackRate), void 0 !== XE.loop && (mE.loop = XE.loop);
                  break
                }
                case "CANVAS": {
                  const OE = mE;
                  if (null !== OE.rr_dataURL) {
                    const EE = document.createElement("img");
                    EE.onload = () => {
                      const mE = uE.getContext("2d");
                      mE && mE.drawImage(EE, 0, 0, EE.width, EE.height)
                    }, EE.src = OE.rr_dataURL
                  }
                  OE.canvasMutations.forEach((mE => XE.applyCanvas(mE.event, mE.mutation, EE)));
                  break
                }
                case "STYLE": {
                  const EE = uE.sheet;
                  EE && mE.rules.forEach((mE => XE.applyStyleSheetMutation(mE, EE)));
                  break
                }
                case "DIALOG": {
                  const EE = uE,
                    mE = pE,
                    XE = EE.open,
                    lE = EE.matches("dialog:modal"),
                    UE = mE.open,
                    DE = mE.isModal,
                    qE = lE !== DE,
                    CE = XE !== UE;
                  if ((qE || XE && CE) && EE.close(), UE && (CE || qE)) try {
                    DE ? EE.showModal() : EE.show()
                  } catch (OE) {
                    console.warn(OE)
                  }
                  break
                }
              }
              break
            }
            case kO.Text:
            case kO.Comment:
            case kO.CDATA:
              EE.textContent !== mE.data && (EE.textContent = mE.data)
          }(null == op ? void 0 : op.has(EE)) && (op.delete(EE), null == (uE = XE.afterAppend) || uE.call(XE, EE, XE.mirror.getId(EE)))
        }(EE, mE, XE)
    }

    function Tp(EE, mE, XE, uE) {
      const OE = Array.from(EE.childNodes),
        pE = mE.childNodes;
      if (0 === OE.length && 0 === pE.length) return;
      let lE, UE, DE = 0,
        qE = OE.length - 1,
        CE = 0,
        IE = pE.length - 1,
        cE = OE[DE],
        LE = OE[qE],
        ME = pE[CE],
        eE = pE[IE];
      for (; DE <= qE && CE <= IE;)
        if (void 0 === cE) cE = OE[++DE];
        else if (void 0 === LE) LE = OE[--qE];
      else if (Hp(cE, ME, XE.mirror, uE)) cE = OE[++DE], ME = pE[++CE];
      else if (Hp(LE, eE, XE.mirror, uE)) LE = OE[--qE], eE = pE[--IE];
      else if (Hp(cE, eE, XE.mirror, uE)) {
        try {
          EE.insertBefore(cE, LE.nextSibling)
        } catch (oE) {
          console.warn(oE)
        }
        cE = OE[++DE], eE = pE[--IE]
      } else if (Hp(LE, ME, XE.mirror, uE)) {
        try {
          EE.insertBefore(LE, cE)
        } catch (oE) {
          console.warn(oE)
        }
        LE = OE[--qE], ME = pE[++CE]
      } else {
        if (!lE) {
          lE = {};
          for (let EE = DE; EE <= qE; EE++) {
            const mE = OE[EE];
            mE && XE.mirror.hasNode(mE) && (lE[XE.mirror.getId(mE)] = EE)
          }
        }
        UE = lE[uE.getId(ME)];
        const mE = OE[UE];
        if (void 0 !== UE && mE && Hp(mE, ME, XE.mirror, uE)) {
          try {
            EE.insertBefore(mE, cE)
          } catch (oE) {
            console.warn(oE)
          }
          OE[UE] = void 0
        } else {
          const mE = yp(ME, XE.mirror, uE);
          "#document" === EE.nodeName && cE && (mE.nodeType === mE.DOCUMENT_TYPE_NODE && cE.nodeType === cE.DOCUMENT_TYPE_NODE || mE.nodeType === mE.ELEMENT_NODE && cE.nodeType === cE.ELEMENT_NODE) && (EE.removeChild(cE), XE.mirror.removeNodeFromMap(cE), cE = OE[++DE]);
          try {
            EE.insertBefore(mE, cE || null)
          } catch (oE) {
            console.warn(oE)
          }
        }
        ME = pE[++CE]
      }
      if (DE > qE) {
        const mE = pE[IE + 1];
        let OE = null;
        for (mE && (OE = XE.mirror.Qv(uE.getId(mE))); CE <= IE; ++CE) {
          const mE = yp(pE[CE], XE.mirror, uE);
          try {
            EE.insertBefore(mE, OE)
          } catch (oE) {
            console.warn(oE)
          }
        }
      } else if (CE > IE)
        for (; DE <= qE; DE++) {
          const mE = OE[DE];
          if (mE && mE.parentNode === EE) try {
            EE.removeChild(mE), XE.mirror.removeNodeFromMap(mE)
          } catch (oE) {
            console.warn(oE)
          }
        }
      let AE = EE.firstChild,
        PE = mE.firstChild;
      for (; null !== AE && null !== PE;) Jp(AE, PE, XE, uE), AE = AE.nextSibling, PE = PE.nextSibling
    }

    function yp(EE, mE, XE) {
      const uE = XE.getId(EE),
        OE = XE.getMeta(EE);
      let pE = null;
      if (uE > -1 && (pE = mE.Qv(uE)), null !== pE && bp(pE, EE)) return pE;
      switch (EE.RRNodeType) {
        case kO.Document:
          pE = new Document;
          break;
        case kO.DocumentType:
          pE = document.implementation.createDocumentType(EE.name, EE.publicId, EE.systemId);
          break;
        case kO.Element: {
          let mE = EE.tagName.toLowerCase();
          mE = Pp[mE] || mE, pE = OE && "isSVG" in OE && (null == OE ? void 0 : OE.isSVG) ? document.createElementNS(Ap.svg, mE) : document.createElement(EE.tagName);
          break
        }
        case kO.Text:
          pE = document.createTextNode(EE.data);
          break;
        case kO.Comment:
          pE = document.createComment(EE.data);
          break;
        case kO.CDATA:
          pE = document.createCDATASection(EE.data)
      }
      OE && mE.add(pE, {
        ...OE
      });
      try {
        null == op || op.add(pE)
      } catch (lE) {}
      return pE
    }

    function bp(EE, mE) {
      return EE.nodeType === mE.nodeType && (EE.nodeType !== EE.ELEMENT_NODE || EE.tagName.toUpperCase() === mE.tagName)
    }

    function Hp(EE, mE, XE, uE) {
      const OE = XE.getId(EE),
        pE = uE.getId(mE);
      return -1 !== OE && OE === pE && bp(EE, mE)
    }
    class hp extends Xp {
      constructor(EE) {
        super(), Uu(this, "UNSERIALIZED_STARTING_ID", -2), Uu(this, "_unserializedId", this.UNSERIALIZED_STARTING_ID), Uu(this, "mirror", new xp), Uu(this, "scrollData", null), EE && (this.mirror = EE)
      }
      get unserializedId() {
        return this._unserializedId--
      }
      createDocument(EE, mE, XE) {
        return new hp
      }
      createDocumentType(EE, mE, XE) {
        const uE = new jp(EE, mE, XE);
        return uE.ownerDocument = this, uE
      }
      createElement(EE) {
        const mE = EE.toUpperCase();
        let XE;
        switch (mE) {
          case "AUDIO":
          case "VIDEO":
            XE = new Qp(mE);
            break;
          case "IFRAME":
            XE = new Rp(mE, this.mirror);
            break;
          case "CANVAS":
            XE = new ip(mE);
            break;
          case "STYLE":
            XE = new sp(mE);
            break;
          case "DIALOG":
            XE = new Sp(mE);
            break;
          default:
            XE = new zp(mE)
        }
        return XE.ownerDocument = this, XE
      }
      createComment(EE) {
        const mE = new fp(EE);
        return mE.ownerDocument = this, mE
      }
      createCDATASection(EE) {
        const mE = new Kp(EE);
        return mE.ownerDocument = this, mE
      }
      createTextNode(EE) {
        const mE = new Bp(EE);
        return mE.ownerDocument = this, mE
      }
      destroyTree() {
        this.firstChild = null, this.lastChild = null, this.mirror.reset()
      }
      open() {
        super.open(), this._unserializedId = this.UNSERIALIZED_STARTING_ID
      }
    }
    const jp = Op;
    class zp extends pp {
      constructor() {
        super(...arguments), Uu(this, "inputData", null), Uu(this, "scrollData", null)
      }
    }
    class Qp extends lp {}
    class Sp extends Up {}
    class ip extends zp {
      constructor() {
        super(...arguments), Uu(this, "rr_dataURL", null), Uu(this, "canvasMutations", [])
      }
      getContext() {
        return null
      }
    }
    class sp extends zp {
      constructor() {
        super(...arguments), Uu(this, "rules", [])
      }
    }
    class Rp extends zp {
      constructor(EE, mE) {
        super(EE), Uu(this, "contentDocument", new hp), this.contentDocument.mirror = mE
      }
    }
    const Bp = Dp,
      fp = qp,
      Kp = Cp;

    function gp(EE, mE, XE, uE) {
      let OE;
      switch (EE.nodeType) {
        case ep.DOCUMENT_NODE:
          uE && "IFRAME" === uE.nodeName ? OE = uE.contentDocument : (OE = mE, OE.compatMode = EE.compatMode);
          break;
        case ep.DOCUMENT_TYPE_NODE: {
          const XE = EE;
          OE = mE.createDocumentType(XE.name, XE.publicId, XE.systemId);
          break
        }
        case ep.ELEMENT_NODE: {
          const XE = EE,
            uE = (pE = XE) instanceof HTMLFormElement ? "FORM" : pE.tagName.toUpperCase();
          OE = mE.createElement(uE);
          const lE = OE;
          for (const {
              name: EE,
              value: mE
            }
            of Array.from(XE.attributes)) lE.attributes[EE] = mE;
          XE.scrollLeft && (lE.scrollLeft = XE.scrollLeft), XE.scrollTop && (lE.scrollTop = XE.scrollTop);
          break
        }
        case ep.TEXT_NODE:
          OE = mE.createTextNode(EE.textContent || "");
          break;
        case ep.CDATA_SECTION_NODE:
          OE = mE.createCDATASection(EE.data);
          break;
        case ep.COMMENT_NODE:
          OE = mE.createComment(EE.textContent || "");
          break;
        case ep.DOCUMENT_FRAGMENT_NODE:
          OE = uE.attachShadow({
            mode: "open"
          });
          break;
        default:
          return null
      }
      var pE;
      let lE = XE.getMeta(EE);
      return mE instanceof hp && (lE || (lE = Np(OE, mE.unserializedId), XE.add(EE, lE)), mE.mirror.add(OE, {
        ...lE
      })), OE
    }

    function Wp(EE) {
      let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Cu,
        XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new hp;
      return function EE(uE, OE) {
        const pE = gp(uE, XE, mE, OE);
        if (null !== pE)
          if ("IFRAME" !== (null == OE ? void 0 : OE.nodeName) && uE.nodeType !== ep.DOCUMENT_FRAGMENT_NODE && (null == OE || OE.appendChild(pE), pE.parentNode = OE, pE.parentElement = OE), "IFRAME" === uE.nodeName) {
            const mE = uE.contentDocument;
            mE && EE(mE, pE)
          } else uE.nodeType !== ep.DOCUMENT_NODE && uE.nodeType !== ep.ELEMENT_NODE && uE.nodeType !== ep.DOCUMENT_FRAGMENT_NODE || (uE.nodeType === ep.ELEMENT_NODE && uE.shadowRoot && EE(uE.shadowRoot, pE), uE.childNodes.forEach((mE => EE(mE, pE))))
      }(EE, null), XE
    }
    class xp {
      constructor() {
        Uu(this, "idNodeMap", new Map), Uu(this, "nodeMetaMap", new WeakMap)
      }
      getId(EE) {
        var mE;
        if (!EE) return -1;
        return (null == (mE = this.getMeta(EE)) ? void 0 : mE.id) ?? -1
      }
      Qv(EE) {
        return this.idNodeMap.get(EE) || null
      }
      getIds() {
        return Array.from(this.idNodeMap.keys())
      }
      getMeta(EE) {
        return this.nodeMetaMap.get(EE) || null
      }
      removeNodeFromMap(EE) {
        const mE = this.getId(EE);
        this.idNodeMap.delete(mE), EE.childNodes && EE.childNodes.forEach((EE => this.removeNodeFromMap(EE)))
      }
      has(EE) {
        return this.idNodeMap.has(EE)
      }
      hasNode(EE) {
        return this.nodeMetaMap.has(EE)
      }
      add(EE, mE) {
        const XE = mE.id;
        this.idNodeMap.set(XE, EE), this.nodeMetaMap.set(EE, mE)
      }
      replace(EE, mE) {
        const XE = this.Qv(EE);
        if (XE) {
          const EE = this.nodeMetaMap.get(XE);
          EE && this.nodeMetaMap.set(mE, EE)
        }
        this.idNodeMap.set(EE, mE)
      }
      reset() {
        this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
      }
    }

    function Np(EE, mE) {
      switch (EE.RRNodeType) {
        case kO.Document:
          return {
            id: mE, type: EE.RRNodeType, childNodes: []
          };
        case kO.DocumentType: {
          const XE = EE;
          return {
            id: mE,
            type: EE.RRNodeType,
            name: XE.name,
            publicId: XE.publicId,
            systemId: XE.systemId
          }
        }
        case kO.Element:
          return {
            id: mE, type: EE.RRNodeType, tagName: EE.tagName.toLowerCase(), attributes: {}, childNodes: []
          };
        case kO.Text:
        case kO.Comment:
          return {
            id: mE, type: EE.RRNodeType, textContent: EE.textContent || ""
          };
        case kO.CDATA:
          return {
            id: mE, type: EE.RRNodeType, textContent: ""
          }
      }
    }
    const Fp = {
        Node: ["childNodes", "parentNode", "parentElement", "textContent", "ownerDocument", "firstChild", "lastChild", "nextSibling", "previousSibling"],
        ShadowRoot: ["host", "styleSheets"],
        Element: ["shadowRoot", "querySelector", "querySelectorAll"],
        MutationObserver: []
      },
      wp = {
        Node: ["contains", "getRootNode"],
        ShadowRoot: ["getSelection"],
        Element: [],
        MutationObserver: ["constructor"]
      },
      Gp = {},
      vp = {};

    function np(EE) {
      if (Gp[EE]) return Gp[EE];
      const mE = globalThis[EE],
        XE = mE.prototype,
        uE = EE in Fp ? Fp[EE] : void 0,
        OE = Boolean(uE && uE.every((EE => {
          var mE, uE;
          return Boolean(null == (uE = null == (mE = Object.getOwnPropertyDescriptor(XE, EE)) ? void 0 : mE.get) ? void 0 : uE.toString().includes("[native code]"))
        }))),
        pE = EE in wp ? wp[EE] : void 0,
        lE = Boolean(pE && pE.every((EE => {
          var mE;
          return "function" === typeof XE[EE] && (null == (mE = XE[EE]) ? void 0 : mE.toString().includes("[native code]"))
        })));
      if (OE && lE && !globalThis.Zone) return Gp[EE] = mE.prototype, mE.prototype;
      try {
        const uE = document.createElement("iframe");
        uE.style.display = "none", document.body.appendChild(uE);
        const OE = uE.contentWindow;
        if (!OE) return mE.prototype;
        const pE = OE[EE].prototype;
        if (!pE) return uE.remove(), XE;
        const lE = navigator.userAgent;
        return lE.includes("Safari") && !lE.includes("Chrome") ? (uE.classList.add("rr-block"), uE.setAttribute("__rrwebUntaintedMutationObserver", ""), vp[EE] = () => uE.remove()) : uE.remove(), Gp[EE] = pE
      } catch {
        return XE
      }
    }
    const Vp = {};

    function Yp(EE, mE, XE) {
      var uE, OE;
      const pE = null == (uE = Vp[EE]) ? void 0 : uE[XE];
      if (pE) return pE.call(mE);
      const lE = np(EE),
        UE = null == (OE = Object.getOwnPropertyDescriptor(lE, XE)) ? void 0 : OE.get;
      return UE ? ((Vp[EE] || (Vp[EE] = {}))[XE] = UE, UE.call(mE)) : mE[XE]
    }
    const kp = {};

    function rp(EE, mE, XE) {
      const uE = `${EE}.${String(XE)}`;
      if (kp[uE]) return kp[uE].bind(mE);
      const OE = np(EE)[XE];
      return "function" !== typeof OE ? mE[XE] : (kp[uE] = OE, OE.bind(mE))
    }

    function Zp() {
      return [np("MutationObserver").constructor, vp.MutationObserver ?? (() => {})]
    }
    let dp = Date.now;

    function ap(EE, mE, XE) {
      try {
        if (!(mE in EE)) return () => {};
        const uE = EE[mE],
          OE = XE(uE);
        return "function" === typeof OE && (OE.prototype = OE.prototype || {}, Object.defineProperties(OE, {
          __rrweb_original__: {
            enumerable: !1,
            value: uE
          }
        })), EE[mE] = OE, () => {
          EE[mE] = uE
        }
      } catch {
        return () => {}
      }
    }
    /[1-9][0-9]{12}/.test(Date.now().toString()) || (dp = () => (new Date).getTime());
    const tp = {
      ownerDocument: function(EE) {
        return Yp("Node", EE, "ownerDocument")
      },
      childNodes: function(EE) {
        return Yp("Node", EE, "childNodes")
      },
      parentNode: function(EE) {
        return Yp("Node", EE, "parentNode")
      },
      parentElement: function(EE) {
        return Yp("Node", EE, "parentElement")
      },
      textContent: function(EE) {
        return Yp("Node", EE, "textContent")
      },
      firstChild: function(EE) {
        return Yp("Node", EE, "firstChild")
      },
      lastChild: function(EE) {
        return Yp("Node", EE, "lastChild")
      },
      nextSibling: function(EE) {
        return Yp("Node", EE, "nextSibling")
      },
      previousSibling: function(EE) {
        return Yp("Node", EE, "previousSibling")
      },
      contains: function(EE, mE) {
        return rp("Node", EE, "contains")(mE)
      },
      getRootNode: function(EE) {
        return rp("Node", EE, "getRootNode")()
      },
      host: function(EE) {
        return EE && "host" in EE ? Yp("ShadowRoot", EE, "host") : null
      },
      styleSheets: function(EE) {
        return EE.styleSheets
      },
      shadowRoot: function(EE) {
        return EE && "shadowRoot" in EE ? Yp("Element", EE, "shadowRoot") : null
      },
      querySelector: function(EE, mE) {
        return Yp("Element", EE, "querySelector")(mE)
      },
      querySelectorAll: function(EE, mE) {
        return Yp("Element", EE, "querySelectorAll")(mE)
      },
      nowTimestamp: dp,
      mutationObserverCtor: Zp,
      patch: ap
    };

    function El(EE, mE) {
      let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : document;
      const uE = {
        capture: !0,
        passive: !0
      };
      return XE.addEventListener(EE, mE, uE), () => XE.removeEventListener(EE, mE, uE)
    }
    const ml = "Please stop import mirror directly. Instead of that,\r\nnow you can use replayer.getMirror() to access the mirror instance of a replayer,\r\nor you can use record.mirror to access the mirror instance during recording.";
    let Xl = {
      map: {},
      getId: () => (console.error(ml), -1),
      Qv: () => (console.error(ml), null),
      removeNodeFromMap() {
        console.error(ml)
      },
      has: () => (console.error(ml), !1),
      reset() {
        console.error(ml)
      }
    };

    function ul(EE, mE) {
      let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        uE = null,
        OE = 0;
      return function() {
        for (var pE = arguments.length, lE = new Array(pE), UE = 0; UE < pE; UE++) lE[UE] = arguments[UE];
        const DE = Date.now();
        OE || !1 !== XE.leading || (OE = DE);
        const qE = mE - (DE - OE),
          CE = this;
        qE <= 0 || qE > mE ? (uE && (clearTimeout(uE), uE = null), OE = DE, EE.apply(CE, lE)) : uE || !1 === XE.trailing || (uE = setTimeout((() => {
          OE = !1 === XE.leading ? 0 : Date.now(), uE = null, EE.apply(CE, lE)
        }), qE))
      }
    }

    function Ol(EE, mE, XE, uE) {
      let OE = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : window;
      const pE = OE.Object.getOwnPropertyDescriptor(EE, mE);
      return OE.Object.defineProperty(EE, mE, uE ? XE : {
        set(EE) {
          setTimeout((() => {
            XE.set.call(this, EE)
          }), 0), pE && pE.set && pE.set.call(this, EE)
        }
      }), () => Ol(EE, mE, pE || {}, !0)
    }

    function pl(EE) {
      var mE, XE, uE, OE;
      const pE = EE.document;
      return {
        left: pE.scrollingElement ? pE.scrollingElement.scrollLeft : void 0 !== EE.pageXOffset ? EE.pageXOffset : pE.documentElement.scrollLeft || (null == pE ? void 0 : pE.body) && (null == (mE = tp.parentElement(pE.body)) ? void 0 : mE.scrollLeft) || (null == (XE = null == pE ? void 0 : pE.body) ? void 0 : XE.scrollLeft) || 0,
        top: pE.scrollingElement ? pE.scrollingElement.scrollTop : void 0 !== EE.pageYOffset ? EE.pageYOffset : (null == pE ? void 0 : pE.documentElement.scrollTop) || (null == pE ? void 0 : pE.body) && (null == (uE = tp.parentElement(pE.body)) ? void 0 : uE.scrollTop) || (null == (OE = null == pE ? void 0 : pE.body) ? void 0 : OE.scrollTop) || 0
      }
    }

    function ll() {
      return window.innerHeight || document.documentElement && document.documentElement.clientHeight || document.body && document.body.clientHeight
    }

    function Ul() {
      return window.innerWidth || document.documentElement && document.documentElement.clientWidth || document.body && document.body.clientWidth
    }

    function Dl(EE) {
      if (!EE) return null;
      return EE.nodeType === EE.ELEMENT_NODE ? EE : tp.parentElement(EE)
    }

    function ql(EE, mE, XE, uE) {
      if (!EE) return !1;
      const OE = Dl(EE);
      if (!OE) return !1;
      try {
        if ("string" === typeof mE) {
          if (OE.classList.contains(mE)) return !0;
          if (uE && null !== OE.closest("." + mE)) return !0
        } else if (um(OE, mE, uE)) return !0
      } catch (pE) {}
      if (XE) {
        if (OE.matches(XE)) return !0;
        if (uE && null !== OE.closest(XE)) return !0
      }
      return !1
    }

    function Cl(EE, mE) {
      return -1 !== mE.getId(EE)
    }

    function Il(EE, mE, XE) {
      return !("TITLE" !== EE.tagName || !XE.headTitleMutations) || -2 === mE.getId(EE)
    }

    function cl(EE, mE) {
      if (yE(EE)) return !1;
      const XE = mE.getId(EE);
      if (!mE.has(XE)) return !0;
      const uE = tp.parentNode(EE);
      return (!uE || uE.nodeType !== EE.DOCUMENT_NODE) && (!uE || cl(uE, mE))
    }

    function Ll(EE) {
      return Boolean(EE.changedTouches)
    }

    function Ml() {
      let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
      "NodeList" in EE && !EE.NodeList.prototype.forEach && (EE.NodeList.prototype.forEach = Array.prototype.forEach), "DOMTokenList" in EE && !EE.DOMTokenList.prototype.forEach && (EE.DOMTokenList.prototype.forEach = Array.prototype.forEach)
    }

    function el(EE) {
      const mE = {},
        XE = (EE, XE) => {
          const uE = {
            value: EE,
            parent: XE,
            children: []
          };
          return mE[EE.node.id] = uE, uE
        },
        uE = [];
      for (const OE of EE) {
        const {
          nextId: EE,
          parentId: pE
        } = OE;
        if (EE && EE in mE) {
          const pE = mE[EE];
          if (pE.parent) {
            const EE = pE.parent.children.indexOf(pE);
            pE.parent.children.splice(EE, 0, XE(OE, pE.parent))
          } else {
            const EE = uE.indexOf(pE);
            uE.splice(EE, 0, XE(OE, null))
          }
        } else if (pE in mE) {
          const EE = mE[pE];
          EE.children.push(XE(OE, EE))
        } else uE.push(XE(OE, null))
      }
      return uE
    }

    function Al(EE, mE) {
      mE(EE.value);
      for (let XE = EE.children.length - 1; XE >= 0; XE--) Al(EE.children[XE], mE)
    }

    function Pl(EE, mE) {
      return Boolean("IFRAME" === EE.nodeName && mE.getMeta(EE))
    }

    function ol(EE, mE) {
      return Boolean("LINK" === EE.nodeName && EE.nodeType === EE.ELEMENT_NODE && EE.getAttribute && "stylesheet" === EE.getAttribute("rel") && mE.getMeta(EE))
    }

    function Jl(EE, mE) {
      var XE, uE;
      const OE = null == (uE = null == (XE = EE.ownerDocument) ? void 0 : XE.defaultView) ? void 0 : uE.frameElement;
      if (!OE || OE === mE) return {
        x: 0,
        y: 0,
        relativeScale: 1,
        absoluteScale: 1
      };
      const pE = OE.getBoundingClientRect(),
        lE = Jl(OE, mE),
        UE = pE.height / OE.clientHeight;
      return {
        x: pE.x * lE.relativeScale + lE.x,
        y: pE.y * lE.relativeScale + lE.y,
        relativeScale: UE,
        absoluteScale: lE.absoluteScale * UE
      }
    }

    function Tl(EE) {
      return !!EE && (EE instanceof mp && "shadowRoot" in EE ? Boolean(EE.shadowRoot) : Boolean(tp.shadowRoot(EE)))
    }

    function yl(EE, mE) {
      const XE = null == EE ? void 0 : EE[mE[0]];
      return XE ? 1 === mE.length ? XE : yl(XE.cssRules, mE.slice(1)) : null
    }

    function bl(EE) {
      const mE = [...EE],
        XE = mE.pop();
      return {
        positions: mE,
        index: XE
      }
    }

    function Hl(EE) {
      const mE = new Set,
        XE = [];
      for (let uE = EE.length; uE--;) {
        const OE = EE[uE];
        mE.has(OE.id) || (XE.push(OE), mE.add(OE.id))
      }
      return XE
    }
    "undefined" !== typeof window && window.Proxy && window.Reflect && (Xl = new Proxy(Xl, {
      get: (EE, mE, XE) => ("map" === mE && console.error(ml), Reflect.get(EE, mE, XE))
    }));
    class hl {
      constructor() {
        pE(this, "id", 1), pE(this, "styleIDMap", new WeakMap), pE(this, "idStyleMap", new Map)
      }
      getId(EE) {
        return this.styleIDMap.get(EE) ?? -1
      }
      has(EE) {
        return this.styleIDMap.has(EE)
      }
      add(EE, mE) {
        if (this.has(EE)) return this.getId(EE);
        let XE;
        return XE = void 0 === mE ? this.id++ : mE, this.styleIDMap.set(EE, XE), this.idStyleMap.set(XE, EE), XE
      }
      getStyle(EE) {
        return this.idStyleMap.get(EE) || null
      }
      reset() {
        this.styleIDMap = new WeakMap, this.idStyleMap = new Map, this.id = 1
      }
      generateId() {
        return this.id++
      }
    }

    function jl(EE) {
      var mE;
      let XE = null;
      return "getRootNode" in EE && (null == (mE = tp.getRootNode(EE)) ? void 0 : mE.nodeType) === Node.DOCUMENT_FRAGMENT_NODE && tp.host(tp.getRootNode(EE)) && (XE = tp.host(tp.getRootNode(EE))), XE
    }

    function zl(EE) {
      let mE, XE = EE;
      for (; mE = jl(XE);) XE = mE;
      return XE
    }

    function Ql(EE) {
      const mE = tp.ownerDocument(EE);
      if (!mE) return !1;
      const XE = zl(EE);
      return tp.contains(mE, XE)
    }

    function Sl(EE) {
      const mE = tp.ownerDocument(EE);
      return !!mE && (tp.contains(mE, EE) || Ql(EE))
    }
    Symbol.toStringTag;
    var il = (EE => (EE[EE.DomContentLoaded = 0] = "DomContentLoaded", EE[EE.Load = 1] = "Load", EE[EE.FullSnapshot = 2] = "FullSnapshot", EE[EE.IncrementalSnapshot = 3] = "IncrementalSnapshot", EE[EE.Meta = 4] = "Meta", EE[EE.Custom = 5] = "Custom", EE[EE.Plugin = 6] = "Plugin", EE[EE.Asset = 7] = "Asset", EE))(il || {}),
      sl = (EE => (EE[EE.Mutation = 0] = "Mutation", EE[EE.MouseMove = 1] = "MouseMove", EE[EE.MouseInteraction = 2] = "MouseInteraction", EE[EE.Scroll = 3] = "Scroll", EE[EE.ViewportResize = 4] = "ViewportResize", EE[EE.Input = 5] = "Input", EE[EE.TouchMove = 6] = "TouchMove", EE[EE.MediaInteraction = 7] = "MediaInteraction", EE[EE.StyleSheetRule = 8] = "StyleSheetRule", EE[EE.CanvasMutation = 9] = "CanvasMutation", EE[EE.Font = 10] = "Font", EE[EE.Log = 11] = "Log", EE[EE.Drag = 12] = "Drag", EE[EE.StyleDeclaration = 13] = "StyleDeclaration", EE[EE.Selection = 14] = "Selection", EE[EE.AdoptedStyleSheet = 15] = "AdoptedStyleSheet", EE[EE.CustomElement = 16] = "CustomElement", EE))(sl || {}),
      Rl = (EE => (EE[EE.MouseUp = 0] = "MouseUp", EE[EE.MouseDown = 1] = "MouseDown", EE[EE.Click = 2] = "Click", EE[EE.ContextMenu = 3] = "ContextMenu", EE[EE.DblClick = 4] = "DblClick", EE[EE.Focus = 5] = "Focus", EE[EE.Blur = 6] = "Blur", EE[EE.TouchStart = 7] = "TouchStart", EE[EE.TouchMove_Departed = 8] = "TouchMove_Departed", EE[EE.TouchEnd = 9] = "TouchEnd", EE[EE.TouchCancel = 10] = "TouchCancel", EE))(Rl || {}),
      Bl = (EE => (EE[EE.Mouse = 0] = "Mouse", EE[EE.Pen = 1] = "Pen", EE[EE.Touch = 2] = "Touch", EE))(Bl || {}),
      fl = (EE => (EE[EE["2D"] = 0] = "2D", EE[EE.WebGL = 1] = "WebGL", EE[EE.WebGL2 = 2] = "WebGL2", EE))(fl || {}),
      Kl = (EE => (EE[EE.Play = 0] = "Play", EE[EE.Pause = 1] = "Pause", EE[EE.Seeked = 2] = "Seeked", EE[EE.VolumeChange = 3] = "VolumeChange", EE[EE.RateChange = 4] = "RateChange", EE))(Kl || {}),
      gl = (EE => (EE.Start = "start", EE.Pause = "pause", EE.Resume = "resume", EE.Resize = "resize", EE.Finish = "finish", EE.FullsnapshotRebuilded = "fullsnapshot-rebuilded", EE.LoadStylesheetStart = "load-stylesheet-start", EE.LoadStylesheetEnd = "load-stylesheet-end", EE.SkipStart = "skip-start", EE.SkipEnd = "skip-end", EE.MouseInteraction = "mouse-interaction", EE.EventCast = "event-cast", EE.CustomEvent = "custom-event", EE.Flush = "flush", EE.StateChange = "state-change", EE.PlayBack = "play-back", EE.Destroy = "destroy", EE))(gl || {}),
      Wl = (EE => (EE[EE.Document = 0] = "Document", EE[EE.DocumentType = 1] = "DocumentType", EE[EE.Element = 2] = "Element", EE[EE.Text = 3] = "Text", EE[EE.CDATA = 4] = "CDATA", EE[EE.Comment = 5] = "Comment", EE))(Wl || {});
    const xl = (EE, mE) => `${EE}@${mE}`;
    class Nl {
      constructor() {
        pE(this, "frozen", !1), pE(this, "locked", !1), pE(this, "texts", []), pE(this, "attributes", []), pE(this, "attributeMap", new WeakMap), pE(this, "removes", []), pE(this, "mapRemoves", []), pE(this, "movedMap", {}), pE(this, "addedSet", new Set), pE(this, "movedSet", new Set), pE(this, "droppedSet", new Set), pE(this, "removesSubTreeCache", new Set), pE(this, "mutationCb"), pE(this, "blockClass"), pE(this, "blockSelector"), pE(this, "maskTextClass"), pE(this, "maskTextSelector"), pE(this, "inlineStylesheet"), pE(this, "maskInputOptions"), pE(this, "maskTextFn"), pE(this, "maskInputFn"), pE(this, "keepIframeSrcFn"), pE(this, "recordCanvas"), pE(this, "inlineImages"), pE(this, "slimDOMOptions"), pE(this, "dataURLOptions"), pE(this, "doc"), pE(this, "mirror"), pE(this, "iframeManager"), pE(this, "stylesheetManager"), pE(this, "shadowDomManager"), pE(this, "canvasManager"), pE(this, "processedNodeManager"), pE(this, "unattachedDoc"), pE(this, "processMutations", (EE => {
          EE.forEach(this.processMutation), this.emit()
        })), pE(this, "emit", (() => {
          if (this.frozen || this.locked) return;
          const EE = [],
            mE = new Set;
          for (; this.mapRemoves.length;) this.mirror.removeNodeFromMap(this.mapRemoves.shift());
          for (const IE of this.movedSet) {
            const EE = tp.parentNode(IE);
            this.removesSubTreeCache.has(EE) && !this.movedSet.has(EE) || this.addedSet.add(IE)
          }
          let XE = null,
            uE = null,
            OE = -1,
            pE = null,
            lE = !1;
          const UE = new Set,
            DE = this.addedSet.values();
          let qE = DE.next();
          for (; this.addedSet.size;) {
            if (null !== XE && this.addedSet.has(tp.previousSibling(XE))) pE = XE, XE = tp.previousSibling(XE);
            else {
              for (this.addedSet.has(qE.value) || (qE = DE.next()), XE = qE.value; uE = tp.parentNode(XE), this.addedSet.has(uE);) XE = uE;
              if (UE.has(uE)) uE = null;
              else if (uE) {
                if (Sl(uE) ? (lE = wl(this.droppedSet, uE) || this.removesSubTreeCache.has(uE), lE && wl(this.movedSet, XE) && (lE = !1)) : lE = !0, this.addedSet.has(tp.lastChild(uE))) XE = tp.lastChild(uE), pE = null;
                else
                  for (; pE = tp.nextSibling(XE), this.addedSet.has(pE);) XE = pE;
                if (OE = yE(uE) ? this.mirror.getId(jl(XE)) : this.mirror.getId(uE), -1 === OE && uE.nodeType === Node.DOCUMENT_FRAGMENT_NODE) {
                  const EE = tp.host(uE);
                  OE = this.mirror.getId(EE)
                }
              }
            }
            if (this.addedSet.delete(XE), !uE || -1 === OE) {
              UE.add(XE);
              continue
            }
            if (lE) {
              this.droppedSet.add(XE);
              continue
            }
            let CE = !1;
            if (XE.nodeType === Node.TEXT_NODE) {
              const EE = uE.tagName;
              if ("TEXTAREA" === EE) continue;
              "STYLE" === EE && mE.has(OE) && (CE = !0)
            }
            let IE = pE ? this.mirror.getId(pE) : null;
            for (; - 2 === IE;) pE = pE && tp.nextSibling(pE), IE = pE && this.mirror.getId(pE);
            if (-1 === IE) {
              console.warn("Couldn't record new node. Couldn't find mirror id for nextSibling:", pE), XE = null;
              continue
            }
            const cE = Dm(XE, {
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
              onSerialize: EE => {
                Pl(EE, this.mirror) && this.iframeManager.addIframe(EE), ol(EE, this.mirror) && this.stylesheetManager.trackLinkElement(EE), Tl(XE) && this.shadowDomManager.addShadowRoot(tp.shadowRoot(XE), this.doc)
              },
              onIframeLoad: (EE, mE) => {
                this.iframeManager.attachIframe(EE, mE), this.shadowDomManager.observeAttachShadow(EE)
              },
              onStylesheetLoad: (EE, mE) => {
                this.stylesheetManager.attachLinkElement(EE, mE)
              },
              cssCaptured: CE
            });
            cE && (EE.push({
              parentId: OE,
              nextId: IE,
              node: cE
            }), mE.add(cE.id))
          }
          const CE = {
            texts: this.texts.map((EE => {
              const mE = EE.node,
                XE = tp.parentNode(mE);
              return XE && "TEXTAREA" === XE.tagName && this.genTextAreaValueMutation(XE), {
                id: this.mirror.getId(mE),
                value: EE.value
              }
            })).filter((EE => !mE.has(EE.id))).filter((EE => this.mirror.has(EE.id))),
            attributes: this.attributes.map((EE => {
              const {
                attributes: mE
              } = EE;
              if ("string" === typeof mE.style) {
                const XE = JSON.stringify(EE.styleDiff),
                  uE = JSON.stringify(EE._unchangedStyles);
                XE.length < mE.style.length && (XE + uE).split("var(").length === mE.style.split("var(").length && (mE.style = EE.styleDiff)
              }
              return {
                id: this.mirror.getId(EE.node),
                attributes: mE
              }
            })).filter((EE => !mE.has(EE.id))).filter((EE => this.mirror.has(EE.id))),
            removes: this.removes,
            adds: EE
          };
          (CE.texts.length || CE.attributes.length || CE.removes.length || CE.adds.length) && (this.texts = [], this.attributes = [], this.attributeMap = new WeakMap, this.removes = [], this.addedSet = new Set, this.movedSet = new Set, this.droppedSet = new Set, this.removesSubTreeCache = new Set, this.movedMap = {}, this.mutationCb(CE))
        })), pE(this, "genTextAreaValueMutation", (EE => {
          let mE = this.attributeMap.get(EE);
          mE || (mE = {
            node: EE,
            attributes: {},
            styleDiff: {},
            _unchangedStyles: {}
          }, this.attributes.push(mE), this.attributeMap.set(EE, mE));
          const XE = Array.from(tp.childNodes(EE), (EE => tp.textContent(EE) || "")).join("");
          mE.attributes.value = QE({
            element: EE,
            maskInputOptions: this.maskInputOptions,
            tagName: EE.tagName,
            type: sE(EE),
            value: XE,
            maskInputFn: this.maskInputFn
          })
        })), pE(this, "processMutation", (EE => {
          if (!Il(EE.target, this.mirror, this.slimDOMOptions)) switch (EE.type) {
            case "characterData": {
              const mE = tp.textContent(EE.target);
              ql(EE.target, this.blockClass, this.blockSelector, !1) || mE === EE.oldValue || this.texts.push({
                value: Om(EE.target, this.maskTextClass, this.maskTextSelector, !0) && mE ? this.maskTextFn ? this.maskTextFn(mE, Dl(EE.target)) : mE.replace(/[\S]/g, "*") : mE,
                node: EE.target
              });
              break
            }
            case "attributes": {
              const XE = EE.target,
                uE = SE(XE.tagName);
              let OE = EE.attributeName,
                pE = EE.target.getAttribute(OE);
              if ("value" === OE) {
                const EE = sE(XE);
                pE = QE({
                  element: XE,
                  maskInputOptions: this.maskInputOptions,
                  tagName: XE.tagName,
                  type: EE,
                  value: pE,
                  maskInputFn: this.maskInputFn
                })
              }
              if (ql(EE.target, this.blockClass, this.blockSelector, !1) || pE === EE.oldValue) return;
              let lE = this.attributeMap.get(EE.target);
              if ("iframe" === uE && "src" === OE && !this.keepIframeSrcFn(pE)) {
                if (XE.contentDocument) return;
                OE = "rr_src"
              }
              if (lE || (lE = {
                  node: EE.target,
                  attributes: {},
                  styleDiff: {},
                  _unchangedStyles: {}
                }, this.attributes.push(lE), this.attributeMap.set(EE.target, lE)), "type" === OE && "input" === uE && "password" === (EE.oldValue || "").toLowerCase() && XE.setAttribute("data-rr-is-password", "true"), !Xm(uE, OE))
                if (lE.attributes[OE] = mm(this.doc, uE, SE(OE), pE), "style" === OE) {
                  if (!this.unattachedDoc) try {
                    this.unattachedDoc = document.implementation.createHTMLDocument()
                  } catch (mE) {
                    this.unattachedDoc = this.doc
                  }
                  const uE = this.unattachedDoc.createElement("span");
                  EE.oldValue && uE.setAttribute("style", EE.oldValue);
                  for (const EE of Array.from(XE.style)) {
                    const mE = XE.style.getPropertyValue(EE),
                      OE = XE.style.getPropertyPriority(EE);
                    mE !== uE.style.getPropertyValue(EE) || OE !== uE.style.getPropertyPriority(EE) ? lE.styleDiff[EE] = "" === OE ? mE : [mE, OE] : lE._unchangedStyles[EE] = [mE, OE]
                  }
                  for (const EE of Array.from(uE.style)) "" === XE.style.getPropertyValue(EE) && (lE.styleDiff[EE] = !1)
                } else "open" === OE && "DIALOG" === XE.tagName && (XE.matches("dialog:modal") ? lE.attributes.rr_open_mode = "modal" : lE.attributes.rr_open_mode = "non-modal");
              break
            }
            case "childList":
              if (ql(EE.target, this.blockClass, this.blockSelector, !0)) return;
              if ("TEXTAREA" === EE.target.tagName) return void this.genTextAreaValueMutation(EE.target);
              EE.addedNodes.forEach((mE => this.genAdds(mE, EE.target))), EE.removedNodes.forEach((mE => {
                const XE = this.mirror.getId(mE),
                  uE = yE(EE.target) ? this.mirror.getId(tp.host(EE.target)) : this.mirror.getId(EE.target);
                ql(EE.target, this.blockClass, this.blockSelector, !1) || Il(mE, this.mirror, this.slimDOMOptions) || !Cl(mE, this.mirror) || (this.addedSet.has(mE) ? (Fl(this.addedSet, mE), this.droppedSet.add(mE)) : this.addedSet.has(EE.target) && -1 === XE || cl(EE.target, this.mirror) || (this.movedSet.has(mE) && this.movedMap[xl(XE, uE)] ? Fl(this.movedSet, mE) : (this.removes.push({
                  parentId: uE,
                  id: XE,
                  isShadow: !(!yE(EE.target) || !bE(EE.target)) || void 0
                }), function(EE, mE) {
                  const XE = [EE];
                  for (; XE.length;) {
                    const EE = XE.pop();
                    mE.has(EE) || (mE.add(EE), tp.childNodes(EE).forEach((EE => XE.push(EE))))
                  }
                }(mE, this.removesSubTreeCache))), this.mapRemoves.push(mE))
              }))
          }
        })), pE(this, "genAdds", ((EE, mE) => {
          if (!this.processedNodeManager.inOtherBuffer(EE, this) && !this.addedSet.has(EE) && !this.movedSet.has(EE)) {
            if (this.mirror.hasNode(EE)) {
              if (Il(EE, this.mirror, this.slimDOMOptions)) return;
              this.movedSet.add(EE);
              let XE = null;
              mE && this.mirror.hasNode(mE) && (XE = this.mirror.getId(mE)), XE && -1 !== XE && (this.movedMap[xl(this.mirror.getId(EE), XE)] = !0)
            } else this.addedSet.add(EE), this.droppedSet.delete(EE);
            ql(EE, this.blockClass, this.blockSelector, !1) || (tp.childNodes(EE).forEach((EE => this.genAdds(EE))), Tl(EE) && tp.childNodes(tp.shadowRoot(EE)).forEach((mE => {
              this.processedNodeManager.add(mE, this), this.genAdds(mE, EE)
            })))
          }
        }))
      }
      init(EE) {
        ["mutationCb", "blockClass", "blockSelector", "maskTextClass", "maskTextSelector", "inlineStylesheet", "maskInputOptions", "maskTextFn", "maskInputFn", "keepIframeSrcFn", "recordCanvas", "inlineImages", "slimDOMOptions", "dataURLOptions", "doc", "mirror", "iframeManager", "stylesheetManager", "shadowDomManager", "canvasManager", "processedNodeManager"].forEach((mE => {
          this[mE] = EE[mE]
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

    function Fl(EE, mE) {
      EE.delete(mE), tp.childNodes(mE).forEach((mE => Fl(EE, mE)))
    }

    function wl(EE, mE) {
      return 0 !== EE.size && Gl(EE, mE)
    }

    function Gl(EE, mE) {
      if (EE.has(mE)) return !0;
      const XE = tp.parentNode(mE);
      return !!XE && Gl(EE, XE)
    }
    let vl;
    const nl = EE => {
        if (!vl) return EE;
        return function() {
          try {
            return EE(...arguments)
          } catch (mE) {
            if (vl && !0 === vl(mE)) return;
            throw mE
          }
        }
      },
      Vl = [];

    function Yl(EE) {
      try {
        if ("composedPath" in EE) {
          const mE = EE.composedPath();
          if (mE.length) return mE[0]
        } else if ("path" in EE && EE.path.length) return EE.path[0]
      } catch {}
      return EE && EE.target
    }

    function kl(EE, mE) {
      const XE = new Nl;
      Vl.push(XE), XE.init(EE);
      const [uE, OE] = Zp(), pE = new uE(nl(XE.processMutations.bind(XE)));
      return pE.observe(mE, {
        attributes: !0,
        attributeOldValue: !0,
        characterData: !0,
        characterDataOldValue: !0,
        childList: !0,
        subtree: !0
      }), [pE, OE]
    }

    function rl(EE) {
      let {
        mouseInteractionCb: mE,
        doc: XE,
        mirror: uE,
        blockClass: OE,
        blockSelector: pE,
        sampling: lE
      } = EE;
      if (!1 === lE.mouseInteraction) return () => {};
      const UE = !0 === lE.mouseInteraction || void 0 === lE.mouseInteraction ? {} : lE.mouseInteraction,
        DE = [];
      let qE = null;
      return Object.keys(Rl).filter((EE => Number.isNaN(Number(EE)) && !EE.endsWith("_Departed") && !1 !== UE[EE])).forEach((EE => {
        let lE = SE(EE);
        const UE = (EE => XE => {
          const lE = Yl(XE);
          if (ql(lE, OE, pE, !0)) return;
          let UE = null,
            DE = EE;
          if ("pointerType" in XE) {
            switch (XE.pointerType) {
              case "mouse":
                UE = Bl.Mouse;
                break;
              case "touch":
                UE = Bl.Touch;
                break;
              case "pen":
                UE = Bl.Pen
            }
            UE === Bl.Touch ? Rl[EE] === Rl.MouseDown ? DE = "TouchStart" : Rl[EE] === Rl.MouseUp && (DE = "TouchEnd") : Bl.Pen
          } else Ll(XE) && (UE = Bl.Touch);
          null !== UE ? (qE = UE, (DE.startsWith("Touch") && UE === Bl.Touch || DE.startsWith("Mouse") && UE === Bl.Mouse) && (UE = null)) : Rl[EE] === Rl.Click && (UE = qE, qE = null);
          const CE = Ll(XE) ? XE.changedTouches[0] : XE;
          if (!CE) return;
          const IE = uE.getId(lE),
            {
              clientX: cE,
              clientY: LE
            } = CE;
          nl(mE)({
            type: Rl[DE],
            id: IE,
            x: cE,
            y: LE,
            ...null !== UE && {
              pointerType: UE
            }
          })
        })(EE);
        if (window.PointerEvent) switch (Rl[EE]) {
          case Rl.MouseDown:
          case Rl.MouseUp:
            lE = lE.replace("mouse", "pointer");
            break;
          case Rl.TouchStart:
          case Rl.TouchEnd:
            return
        }
        DE.push(El(lE, UE, XE))
      })), nl((() => {
        DE.forEach((EE => EE()))
      }))
    }

    function Zl(EE) {
      let {
        scrollCb: mE,
        doc: XE,
        mirror: uE,
        blockClass: OE,
        blockSelector: pE,
        sampling: lE
      } = EE;
      const UE = nl(ul(nl((EE => {
        const lE = Yl(EE);
        if (!lE || ql(lE, OE, pE, !0)) return;
        const UE = uE.getId(lE);
        if (lE === XE && XE.defaultView) {
          const EE = pl(XE.defaultView);
          mE({
            id: UE,
            x: EE.left,
            y: EE.top
          })
        } else mE({
          id: UE,
          x: lE.scrollLeft,
          y: lE.scrollTop
        })
      })), lE.scroll || 100));
      return El("scroll", UE, XE)
    }
    const dl = ["INPUT", "TEXTAREA", "SELECT"],
      al = new WeakMap;

    function tl(EE) {
      return function EE(mE, XE) {
        if (uU("CSSGroupingRule") && mE.parentRule instanceof CSSGroupingRule || uU("CSSMediaRule") && mE.parentRule instanceof CSSMediaRule || uU("CSSSupportsRule") && mE.parentRule instanceof CSSSupportsRule || uU("CSSConditionRule") && mE.parentRule instanceof CSSConditionRule) {
          const uE = Array.from(mE.parentRule.cssRules).indexOf(mE);
          return XE.unshift(uE), EE(mE.parentRule, XE)
        }
        if (mE.parentStyleSheet) {
          const EE = Array.from(mE.parentStyleSheet.cssRules).indexOf(mE);
          XE.unshift(EE)
        }
        return XE
      }(EE, [])
    }

    function EU(EE, mE, XE) {
      let uE, OE;
      return EE ? (EE.ownerNode ? uE = mE.getId(EE.ownerNode) : OE = XE.getId(EE), {
        styleId: OE,
        id: uE
      }) : {}
    }

    function mU(EE, mE) {
      let {
        mirror: XE,
        stylesheetManager: uE
      } = EE;
      var OE, pE, lE;
      let UE = null;
      UE = "#document" === mE.nodeName ? XE.getId(mE) : XE.getId(tp.host(mE));
      const DE = "#document" === mE.nodeName ? null == (OE = mE.defaultView) ? void 0 : OE.Document : null == (lE = null == (pE = mE.ownerDocument) ? void 0 : pE.defaultView) ? void 0 : lE.ShadowRoot,
        qE = (null == DE ? void 0 : DE.prototype) ? Object.getOwnPropertyDescriptor(null == DE ? void 0 : DE.prototype, "adoptedStyleSheets") : void 0;
      return null !== UE && -1 !== UE && DE && qE ? (Object.defineProperty(mE, "adoptedStyleSheets", {
        configurable: qE.configurable,
        enumerable: qE.enumerable,
        get() {
          var EE;
          return null == (EE = qE.get) ? void 0 : EE.call(this)
        },
        set(EE) {
          var mE;
          const XE = null == (mE = qE.set) ? void 0 : mE.call(this, EE);
          if (null !== UE && -1 !== UE) try {
            uE.adoptStyleSheets(EE, UE)
          } catch (OE) {}
          return XE
        }
      }), nl((() => {
        Object.defineProperty(mE, "adoptedStyleSheets", {
          configurable: qE.configurable,
          enumerable: qE.enumerable,
          get: qE.get,
          set: qE.set
        })
      }))) : () => {}
    }

    function XU(EE) {
      let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const XE = EE.doc.defaultView;
      if (!XE) return () => {};
      let uE;
      ! function(EE, mE) {
        const {
          mutationCb: XE,
          mousemoveCb: uE,
          mouseInteractionCb: OE,
          scrollCb: pE,
          viewportResizeCb: lE,
          inputCb: UE,
          mediaInteractionCb: DE,
          styleSheetRuleCb: qE,
          styleDeclarationCb: CE,
          canvasMutationCb: IE,
          fontCb: cE,
          selectionCb: LE,
          customElementCb: ME
        } = EE;
        EE.mutationCb = function() {
          mE.mutation && mE.mutation(...arguments), XE(...arguments)
        }, EE.mousemoveCb = function() {
          mE.mousemove && mE.mousemove(...arguments), uE(...arguments)
        }, EE.mouseInteractionCb = function() {
          mE.mouseInteraction && mE.mouseInteraction(...arguments), OE(...arguments)
        }, EE.scrollCb = function() {
          mE.scroll && mE.scroll(...arguments), pE(...arguments)
        }, EE.viewportResizeCb = function() {
          mE.viewportResize && mE.viewportResize(...arguments), lE(...arguments)
        }, EE.inputCb = function() {
          mE.input && mE.input(...arguments), UE(...arguments)
        }, EE.mediaInteractionCb = function() {
          mE.mediaInteaction && mE.mediaInteaction(...arguments), DE(...arguments)
        }, EE.styleSheetRuleCb = function() {
          mE.styleSheetRule && mE.styleSheetRule(...arguments), qE(...arguments)
        }, EE.styleDeclarationCb = function() {
          mE.styleDeclaration && mE.styleDeclaration(...arguments), CE(...arguments)
        }, EE.canvasMutationCb = function() {
          mE.canvasMutation && mE.canvasMutation(...arguments), IE(...arguments)
        }, EE.fontCb = function() {
          mE.font && mE.font(...arguments), cE(...arguments)
        }, EE.selectionCb = function() {
          mE.selection && mE.selection(...arguments), LE(...arguments)
        }, EE.customElementCb = function() {
          mE.customElement && mE.customElement(...arguments), ME(...arguments)
        }
      }(EE, mE);
      let OE = () => {};
      EE.recordDOM && ([uE, OE] = kl(EE, EE.doc));
      const pE = function(EE) {
          let {
            mousemoveCb: mE,
            sampling: XE,
            doc: uE,
            mirror: OE
          } = EE;
          if (!1 === XE.mousemove) return () => {};
          const pE = "number" === typeof XE.mousemove ? XE.mousemove : 50,
            lE = "number" === typeof XE.mousemoveCallback ? XE.mousemoveCallback : 500;
          let UE, DE = [];
          const qE = ul(nl((EE => {
              const XE = Date.now() - UE;
              mE(DE.map((EE => (EE.timeOffset -= XE, EE))), EE), DE = [], UE = null
            })), lE),
            CE = nl(ul(nl((EE => {
              const mE = Yl(EE),
                {
                  clientX: XE,
                  clientY: uE
                } = Ll(EE) ? EE.changedTouches[0] : EE;
              UE || (UE = dp()), DE.push({
                x: XE,
                y: uE,
                id: OE.getId(mE),
                timeOffset: dp() - UE
              }), qE("undefined" !== typeof DragEvent && EE instanceof DragEvent ? sl.Drag : EE instanceof MouseEvent ? sl.MouseMove : sl.TouchMove)
            })), pE, {
              trailing: !1
            })),
            IE = [El("mousemove", CE, uE), El("touchmove", CE, uE), El("drag", CE, uE)];
          return nl((() => {
            IE.forEach((EE => EE()))
          }))
        }(EE),
        lE = rl(EE),
        UE = Zl(EE),
        DE = function(EE, mE) {
          let {
            viewportResizeCb: XE
          } = EE, {
            win: uE
          } = mE, OE = -1, pE = -1;
          return El("resize", nl(ul(nl((() => {
            const EE = ll(),
              mE = Ul();
            OE === EE && pE === mE || (XE({
              width: Number(mE),
              height: Number(EE)
            }), OE = EE, pE = mE)
          })), 200)), uE)
        }(EE, {
          win: XE
        }),
        qE = function(EE) {
          let {
            inputCb: mE,
            doc: XE,
            mirror: uE,
            blockClass: OE,
            blockSelector: pE,
            ignoreClass: lE,
            ignoreSelector: UE,
            maskInputOptions: DE,
            maskInputFn: qE,
            sampling: CE,
            userTriggeredOnInput: IE
          } = EE;

          function cE(EE) {
            let mE = Yl(EE);
            const uE = EE.isTrusted,
              CE = mE && mE.tagName;
            if (mE && "OPTION" === CE && (mE = tp.parentElement(mE)), !mE || !CE || dl.indexOf(CE) < 0 || ql(mE, OE, pE, !0)) return;
            if (mE.classList.contains(lE) || UE && mE.matches(UE)) return;
            let cE = mE.value,
              ME = !1;
            const eE = sE(mE) || "";
            "radio" === eE || "checkbox" === eE ? ME = mE.checked : (DE[CE.toLowerCase()] || DE[eE]) && (cE = QE({
              element: mE,
              maskInputOptions: DE,
              tagName: CE,
              type: eE,
              value: cE,
              maskInputFn: qE
            })), LE(mE, IE ? {
              text: cE,
              isChecked: ME,
              userTriggered: uE
            } : {
              text: cE,
              isChecked: ME
            });
            const AE = mE.name;
            "radio" === eE && AE && ME && XE.querySelectorAll(`input[type="radio"][name="${AE}"]`).forEach((EE => {
              if (EE !== mE) {
                const mE = EE.value;
                LE(EE, IE ? {
                  text: mE,
                  isChecked: !ME,
                  userTriggered: !1
                } : {
                  text: mE,
                  isChecked: !ME
                })
              }
            }))
          }

          function LE(EE, XE) {
            const OE = al.get(EE);
            if (!OE || OE.text !== XE.text || OE.isChecked !== XE.isChecked) {
              al.set(EE, XE);
              const OE = uE.getId(EE);
              nl(mE)({
                ...XE,
                id: OE
              })
            }
          }
          const ME = ("last" === CE.input ? ["change"] : ["input", "change"]).map((EE => El(EE, nl(cE), XE))),
            eE = XE.defaultView;
          if (!eE) return () => {
            ME.forEach((EE => EE()))
          };
          const AE = eE.Object.getOwnPropertyDescriptor(eE.HTMLInputElement.prototype, "value"),
            PE = [
              [eE.HTMLInputElement.prototype, "value"],
              [eE.HTMLInputElement.prototype, "checked"],
              [eE.HTMLSelectElement.prototype, "value"],
              [eE.HTMLTextAreaElement.prototype, "value"],
              [eE.HTMLSelectElement.prototype, "selectedIndex"],
              [eE.HTMLOptionElement.prototype, "selected"]
            ];
          return AE && AE.set && ME.push(...PE.map((EE => Ol(EE[0], EE[1], {
            set() {
              nl(cE)({
                target: this,
                isTrusted: !1
              })
            }
          }, !1, eE)))), nl((() => {
            ME.forEach((EE => EE()))
          }))
        }(EE),
        CE = function(EE) {
          let {
            mediaInteractionCb: mE,
            blockClass: XE,
            blockSelector: uE,
            mirror: OE,
            sampling: pE,
            doc: lE
          } = EE;
          const UE = nl((EE => ul(nl((pE => {
              const lE = Yl(pE);
              if (!lE || ql(lE, XE, uE, !0)) return;
              const {
                currentTime: UE,
                volume: DE,
                muted: qE,
                playbackRate: CE,
                loop: IE
              } = lE;
              mE({
                type: EE,
                id: OE.getId(lE),
                currentTime: UE,
                volume: DE,
                muted: qE,
                playbackRate: CE,
                loop: IE
              })
            })), pE.media || 500))),
            DE = [El("play", UE(Kl.Play), lE), El("pause", UE(Kl.Pause), lE), El("seeked", UE(Kl.Seeked), lE), El("volumechange", UE(Kl.VolumeChange), lE), El("ratechange", UE(Kl.RateChange), lE)];
          return nl((() => {
            DE.forEach((EE => EE()))
          }))
        }(EE);
      let IE = () => {},
        cE = () => {},
        LE = () => {},
        ME = () => {};
      EE.recordDOM && (IE = function(EE, mE) {
        let {
          styleSheetRuleCb: XE,
          mirror: uE,
          stylesheetManager: OE
        } = EE, {
          win: pE
        } = mE;
        if (!pE.CSSStyleSheet || !pE.CSSStyleSheet.prototype) return () => {};
        const lE = pE.CSSStyleSheet.prototype.insertRule;
        pE.CSSStyleSheet.prototype.insertRule = new Proxy(lE, {
          apply: nl(((EE, mE, pE) => {
            const [lE, UE] = pE, {
              id: DE,
              styleId: qE
            } = EU(mE, uE, OE.styleMirror);
            return (DE && -1 !== DE || qE && -1 !== qE) && XE({
              id: DE,
              styleId: qE,
              adds: [{
                rule: lE,
                index: UE
              }]
            }), EE.apply(mE, pE)
          }))
        }), pE.CSSStyleSheet.prototype.addRule = function(EE, mE) {
          let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.cssRules.length;
          const uE = `${EE} { ${mE} }`;
          return pE.CSSStyleSheet.prototype.insertRule.apply(this, [uE, XE])
        };
        const UE = pE.CSSStyleSheet.prototype.deleteRule;
        let DE, qE;
        pE.CSSStyleSheet.prototype.deleteRule = new Proxy(UE, {
          apply: nl(((EE, mE, pE) => {
            const [lE] = pE, {
              id: UE,
              styleId: DE
            } = EU(mE, uE, OE.styleMirror);
            return (UE && -1 !== UE || DE && -1 !== DE) && XE({
              id: UE,
              styleId: DE,
              removes: [{
                index: lE
              }]
            }), EE.apply(mE, pE)
          }))
        }), pE.CSSStyleSheet.prototype.removeRule = function(EE) {
          return pE.CSSStyleSheet.prototype.deleteRule.apply(this, [EE])
        }, pE.CSSStyleSheet.prototype.replace && (DE = pE.CSSStyleSheet.prototype.replace, pE.CSSStyleSheet.prototype.replace = new Proxy(DE, {
          apply: nl(((EE, mE, pE) => {
            const [lE] = pE, {
              id: UE,
              styleId: DE
            } = EU(mE, uE, OE.styleMirror);
            return (UE && -1 !== UE || DE && -1 !== DE) && XE({
              id: UE,
              styleId: DE,
              replace: lE
            }), EE.apply(mE, pE)
          }))
        })), pE.CSSStyleSheet.prototype.replaceSync && (qE = pE.CSSStyleSheet.prototype.replaceSync, pE.CSSStyleSheet.prototype.replaceSync = new Proxy(qE, {
          apply: nl(((EE, mE, pE) => {
            const [lE] = pE, {
              id: UE,
              styleId: DE
            } = EU(mE, uE, OE.styleMirror);
            return (UE && -1 !== UE || DE && -1 !== DE) && XE({
              id: UE,
              styleId: DE,
              replaceSync: lE
            }), EE.apply(mE, pE)
          }))
        }));
        const CE = {};
        OU("CSSGroupingRule") ? CE.CSSGroupingRule = pE.CSSGroupingRule : (OU("CSSMediaRule") && (CE.CSSMediaRule = pE.CSSMediaRule), OU("CSSConditionRule") && (CE.CSSConditionRule = pE.CSSConditionRule), OU("CSSSupportsRule") && (CE.CSSSupportsRule = pE.CSSSupportsRule));
        const IE = {};
        return Object.entries(CE).forEach((EE => {
          let [mE, pE] = EE;
          IE[mE] = {
            insertRule: pE.prototype.insertRule,
            deleteRule: pE.prototype.deleteRule
          }, pE.prototype.insertRule = new Proxy(IE[mE].insertRule, {
            apply: nl(((EE, mE, pE) => {
              const [lE, UE] = pE, {
                id: DE,
                styleId: qE
              } = EU(mE.parentStyleSheet, uE, OE.styleMirror);
              return (DE && -1 !== DE || qE && -1 !== qE) && XE({
                id: DE,
                styleId: qE,
                adds: [{
                  rule: lE,
                  index: [...tl(mE), UE || 0]
                }]
              }), EE.apply(mE, pE)
            }))
          }), pE.prototype.deleteRule = new Proxy(IE[mE].deleteRule, {
            apply: nl(((EE, mE, pE) => {
              const [lE] = pE, {
                id: UE,
                styleId: DE
              } = EU(mE.parentStyleSheet, uE, OE.styleMirror);
              return (UE && -1 !== UE || DE && -1 !== DE) && XE({
                id: UE,
                styleId: DE,
                removes: [{
                  index: [...tl(mE), lE]
                }]
              }), EE.apply(mE, pE)
            }))
          })
        })), nl((() => {
          pE.CSSStyleSheet.prototype.insertRule = lE, pE.CSSStyleSheet.prototype.deleteRule = UE, DE && (pE.CSSStyleSheet.prototype.replace = DE), qE && (pE.CSSStyleSheet.prototype.replaceSync = qE), Object.entries(CE).forEach((EE => {
            let [mE, XE] = EE;
            XE.prototype.insertRule = IE[mE].insertRule, XE.prototype.deleteRule = IE[mE].deleteRule
          }))
        }))
      }(EE, {
        win: XE
      }), cE = mU(EE, EE.doc), LE = function(EE, mE) {
        let {
          styleDeclarationCb: XE,
          mirror: uE,
          ignoreCSSAttributes: OE,
          stylesheetManager: pE
        } = EE, {
          win: lE
        } = mE;
        const UE = lE.CSSStyleDeclaration.prototype.setProperty;
        lE.CSSStyleDeclaration.prototype.setProperty = new Proxy(UE, {
          apply: nl(((EE, mE, lE) => {
            var DE;
            const [qE, CE, IE] = lE;
            if (OE.has(qE)) return UE.apply(mE, [qE, CE, IE]);
            const {
              id: cE,
              styleId: LE
            } = EU(null == (DE = mE.parentRule) ? void 0 : DE.parentStyleSheet, uE, pE.styleMirror);
            return (cE && -1 !== cE || LE && -1 !== LE) && XE({
              id: cE,
              styleId: LE,
              set: {
                property: qE,
                value: CE,
                priority: IE
              },
              index: tl(mE.parentRule)
            }), EE.apply(mE, lE)
          }))
        });
        const DE = lE.CSSStyleDeclaration.prototype.removeProperty;
        return lE.CSSStyleDeclaration.prototype.removeProperty = new Proxy(DE, {
          apply: nl(((EE, mE, lE) => {
            var UE;
            const [qE] = lE;
            if (OE.has(qE)) return DE.apply(mE, [qE]);
            const {
              id: CE,
              styleId: IE
            } = EU(null == (UE = mE.parentRule) ? void 0 : UE.parentStyleSheet, uE, pE.styleMirror);
            return (CE && -1 !== CE || IE && -1 !== IE) && XE({
              id: CE,
              styleId: IE,
              remove: {
                property: qE
              },
              index: tl(mE.parentRule)
            }), EE.apply(mE, lE)
          }))
        }), nl((() => {
          lE.CSSStyleDeclaration.prototype.setProperty = UE, lE.CSSStyleDeclaration.prototype.removeProperty = DE
        }))
      }(EE, {
        win: XE
      }), EE.collectFonts && (ME = function(EE) {
        let {
          fontCb: mE,
          doc: XE
        } = EE;
        const uE = XE.defaultView;
        if (!uE) return () => {};
        const OE = [],
          pE = new WeakMap,
          lE = uE.FontFace;
        uE.FontFace = function(EE, mE, XE) {
          const uE = new lE(EE, mE, XE);
          return pE.set(uE, {
            family: EE,
            buffer: "string" !== typeof mE,
            descriptors: XE,
            fontSource: "string" === typeof mE ? mE : JSON.stringify(Array.from(new Uint8Array(mE)))
          }), uE
        };
        const UE = ap(XE.fonts, "add", (function(EE) {
          return function(XE) {
            return setTimeout(nl((() => {
              const EE = pE.get(XE);
              EE && (mE(EE), pE.delete(XE))
            })), 0), EE.apply(this, [XE])
          }
        }));
        return OE.push((() => {
          uE.FontFace = lE
        })), OE.push(UE), nl((() => {
          OE.forEach((EE => EE()))
        }))
      }(EE)));
      const eE = function(EE) {
          const {
            doc: mE,
            mirror: XE,
            blockClass: uE,
            blockSelector: OE,
            selectionCb: pE
          } = EE;
          let lE = !0;
          const UE = nl((() => {
            const EE = mE.getSelection();
            if (!EE || lE && (null == EE ? void 0 : EE.isCollapsed)) return;
            lE = EE.isCollapsed || !1;
            const UE = [],
              DE = EE.rangeCount || 0;
            for (let mE = 0; mE < DE; mE++) {
              const pE = EE.getRangeAt(mE),
                {
                  startContainer: lE,
                  startOffset: DE,
                  endContainer: qE,
                  endOffset: CE
                } = pE;
              ql(lE, uE, OE, !0) || ql(qE, uE, OE, !0) || UE.push({
                start: XE.getId(lE),
                startOffset: DE,
                end: XE.getId(qE),
                endOffset: CE
              })
            }
            pE({
              Dc: UE
            })
          }));
          return UE(), El("selectionchange", UE)
        }(EE),
        AE = function(EE) {
          let {
            doc: mE,
            customElementCb: XE
          } = EE;
          const uE = mE.defaultView;
          return uE && uE.customElements ? ap(uE.customElements, "define", (function(EE) {
            return function(mE, uE, OE) {
              try {
                XE({
                  define: {
                    name: mE
                  }
                })
              } catch (pE) {
                console.warn(`Custom element callback failed for ${mE}`)
              }
              return EE.apply(this, [mE, uE, OE])
            }
          })) : () => {}
        }(EE),
        PE = [];
      for (const oE of EE.plugins) PE.push(oE.observer(oE.callback, XE, oE.options));
      return nl((() => {
        Vl.forEach((EE => EE.reset())), null == uE || uE.disconnect(), OE(), pE(), lE(), UE(), DE(), qE(), CE(), IE(), cE(), LE(), ME(), eE(), AE(), PE.forEach((EE => EE()))
      }))
    }

    function uU(EE) {
      return "undefined" !== typeof window[EE]
    }

    function OU(EE) {
      return Boolean("undefined" !== typeof window[EE] && window[EE].prototype && "insertRule" in window[EE].prototype && "deleteRule" in window[EE].prototype)
    }
    class pU {
      constructor(EE) {
        pE(this, "iframeIdToRemoteIdMap", new WeakMap), pE(this, "iframeRemoteIdToIdMap", new WeakMap), this.generateIdFn = EE
      }
      getId(EE, mE, XE, uE) {
        const OE = XE || this.getIdToRemoteIdMap(EE),
          pE = uE || this.getRemoteIdToIdMap(EE);
        let lE = OE.get(mE);
        return lE || (lE = this.generateIdFn(), OE.set(mE, lE), pE.set(lE, mE)), lE
      }
      getIds(EE, mE) {
        const XE = this.getIdToRemoteIdMap(EE),
          uE = this.getRemoteIdToIdMap(EE);
        return mE.map((mE => this.getId(EE, mE, XE, uE)))
      }
      getRemoteId(EE, mE, XE) {
        const uE = XE || this.getRemoteIdToIdMap(EE);
        if ("number" !== typeof mE) return mE;
        const OE = uE.get(mE);
        return OE || -1
      }
      getRemoteIds(EE, mE) {
        const XE = this.getRemoteIdToIdMap(EE);
        return mE.map((mE => this.getRemoteId(EE, mE, XE)))
      }
      reset(EE) {
        if (!EE) return this.iframeIdToRemoteIdMap = new WeakMap, void(this.iframeRemoteIdToIdMap = new WeakMap);
        this.iframeIdToRemoteIdMap.delete(EE), this.iframeRemoteIdToIdMap.delete(EE)
      }
      getIdToRemoteIdMap(EE) {
        let mE = this.iframeIdToRemoteIdMap.get(EE);
        return mE || (mE = new Map, this.iframeIdToRemoteIdMap.set(EE, mE)), mE
      }
      getRemoteIdToIdMap(EE) {
        let mE = this.iframeRemoteIdToIdMap.get(EE);
        return mE || (mE = new Map, this.iframeRemoteIdToIdMap.set(EE, mE)), mE
      }
    }
    class lU {
      constructor(EE) {
        pE(this, "iframes", new WeakMap), pE(this, "crossOriginIframeMap", new WeakMap), pE(this, "crossOriginIframeMirror", new pU(VE)), pE(this, "crossOriginIframeStyleMirror"), pE(this, "crossOriginIframeRootIdMap", new WeakMap), pE(this, "mirror"), pE(this, "mutationCb"), pE(this, "wrappedEmit"), pE(this, "loadListener"), pE(this, "stylesheetManager"), pE(this, "recordCrossOriginIframes"), this.mutationCb = EE.mutationCb, this.wrappedEmit = EE.wrappedEmit, this.stylesheetManager = EE.stylesheetManager, this.recordCrossOriginIframes = EE.recordCrossOriginIframes, this.crossOriginIframeStyleMirror = new pU(this.stylesheetManager.styleMirror.generateId.bind(this.stylesheetManager.styleMirror)), this.mirror = EE.mirror, this.recordCrossOriginIframes && window.addEventListener("message", this.handleMessage.bind(this))
      }
      addIframe(EE) {
        this.iframes.set(EE, !0), EE.contentWindow && this.crossOriginIframeMap.set(EE.contentWindow, EE)
      }
      addLoadListener(EE) {
        this.loadListener = EE
      }
      attachIframe(EE, mE) {
        var XE, uE;
        this.mutationCb({
          adds: [{
            parentId: this.mirror.getId(EE),
            nextId: null,
            node: mE
          }],
          removes: [],
          texts: [],
          attributes: [],
          isAttachIframe: !0
        }), this.recordCrossOriginIframes && (null == (XE = EE.contentWindow) || XE.addEventListener("message", this.handleMessage.bind(this))), null == (uE = this.loadListener) || uE.call(this, EE), EE.contentDocument && EE.contentDocument.adoptedStyleSheets && EE.contentDocument.adoptedStyleSheets.length > 0 && this.stylesheetManager.adoptStyleSheets(EE.contentDocument.adoptedStyleSheets, this.mirror.getId(EE.contentDocument))
      }
      handleMessage(EE) {
        const mE = EE;
        if ("rrweb" !== mE.data.type || mE.origin !== mE.data.origin) return;
        if (!EE.source) return;
        const XE = this.crossOriginIframeMap.get(EE.source);
        if (!XE) return;
        const uE = this.transformCrossOriginEvent(XE, mE.data.event);
        uE && this.wrappedEmit(uE, mE.data.isCheckout)
      }
      transformCrossOriginEvent(EE, mE) {
        var XE;
        switch (mE.type) {
          case il.FullSnapshot: {
            this.crossOriginIframeMirror.reset(EE), this.crossOriginIframeStyleMirror.reset(EE), this.replaceIdOnNode(mE.data.node, EE);
            const XE = mE.data.node.id;
            return this.crossOriginIframeRootIdMap.set(EE, XE), this.patchRootIdOnNode(mE.data.node, XE), {
              timestamp: mE.timestamp,
              type: il.IncrementalSnapshot,
              data: {
                source: sl.Mutation,
                adds: [{
                  parentId: this.mirror.getId(EE),
                  nextId: null,
                  node: mE.data.node
                }],
                removes: [],
                texts: [],
                attributes: [],
                isAttachIframe: !0
              }
            }
          }
          case il.Meta:
          case il.Load:
          case il.DomContentLoaded:
            return !1;
          case il.Plugin:
            return mE;
          case il.Custom:
            return this.replaceIds(mE.data.payload, EE, ["id", "parentId", "previousId", "nextId"]), mE;
          case il.IncrementalSnapshot:
            switch (mE.data.source) {
              case sl.Mutation:
                return mE.data.adds.forEach((mE => {
                  this.replaceIds(mE, EE, ["parentId", "nextId", "previousId"]), this.replaceIdOnNode(mE.node, EE);
                  const XE = this.crossOriginIframeRootIdMap.get(EE);
                  XE && this.patchRootIdOnNode(mE.node, XE)
                })), mE.data.removes.forEach((mE => {
                  this.replaceIds(mE, EE, ["parentId", "id"])
                })), mE.data.attributes.forEach((mE => {
                  this.replaceIds(mE, EE, ["id"])
                })), mE.data.texts.forEach((mE => {
                  this.replaceIds(mE, EE, ["id"])
                })), mE;
              case sl.Drag:
              case sl.TouchMove:
              case sl.MouseMove:
                return mE.data.positions.forEach((mE => {
                  this.replaceIds(mE, EE, ["id"])
                })), mE;
              case sl.ViewportResize:
                return !1;
              case sl.MediaInteraction:
              case sl.MouseInteraction:
              case sl.Scroll:
              case sl.CanvasMutation:
              case sl.Input:
                return this.replaceIds(mE.data, EE, ["id"]), mE;
              case sl.StyleSheetRule:
              case sl.StyleDeclaration:
                return this.replaceIds(mE.data, EE, ["id"]), this.replaceStyleIds(mE.data, EE, ["styleId"]), mE;
              case sl.Font:
                return mE;
              case sl.Selection:
                return mE.data.Dc.forEach((mE => {
                  this.replaceIds(mE, EE, ["start", "end"])
                })), mE;
              case sl.AdoptedStyleSheet:
                return this.replaceIds(mE.data, EE, ["id"]), this.replaceStyleIds(mE.data, EE, ["styleIds"]), null == (XE = mE.data.styles) || XE.forEach((mE => {
                  this.replaceStyleIds(mE, EE, ["styleId"])
                })), mE
            }
        }
        return !1
      }
      replace(EE, mE, XE, uE) {
        for (const OE of uE)(Array.isArray(mE[OE]) || "number" === typeof mE[OE]) && (Array.isArray(mE[OE]) ? mE[OE] = EE.getIds(XE, mE[OE]) : mE[OE] = EE.getId(XE, mE[OE]));
        return mE
      }
      replaceIds(EE, mE, XE) {
        return this.replace(this.crossOriginIframeMirror, EE, mE, XE)
      }
      replaceStyleIds(EE, mE, XE) {
        return this.replace(this.crossOriginIframeStyleMirror, EE, mE, XE)
      }
      replaceIdOnNode(EE, mE) {
        this.replaceIds(EE, mE, ["id", "rootId"]), "childNodes" in EE && EE.childNodes.forEach((EE => {
          this.replaceIdOnNode(EE, mE)
        }))
      }
      patchRootIdOnNode(EE, mE) {
        EE.type === Wl.Document || EE.rootId || (EE.rootId = mE), "childNodes" in EE && EE.childNodes.forEach((EE => {
          this.patchRootIdOnNode(EE, mE)
        }))
      }
    }
    class UU {
      constructor(EE) {
        pE(this, "shadowDoms", new WeakSet), pE(this, "mutationCb"), pE(this, "scrollCb"), pE(this, "bypassOptions"), pE(this, "mirror"), pE(this, "restoreHandlers", []), this.mutationCb = EE.mutationCb, this.scrollCb = EE.scrollCb, this.bypassOptions = EE.bypassOptions, this.mirror = EE.mirror, this.init()
      }
      init() {
        this.reset(), this.patchAttachShadow(Element, document)
      }
      addShadowRoot(EE, mE) {
        if (!bE(EE)) return;
        if (this.shadowDoms.has(EE)) return;
        this.shadowDoms.add(EE);
        const [XE] = kl({
          ...this.bypassOptions,
          doc: mE,
          mutationCb: this.mutationCb,
          mirror: this.mirror,
          shadowDomManager: this
        }, EE);
        this.restoreHandlers.push((() => XE.disconnect())), this.restoreHandlers.push(Zl({
          ...this.bypassOptions,
          scrollCb: this.scrollCb,
          doc: EE,
          mirror: this.mirror
        })), setTimeout((() => {
          EE.adoptedStyleSheets && EE.adoptedStyleSheets.length > 0 && this.bypassOptions.stylesheetManager.adoptStyleSheets(EE.adoptedStyleSheets, this.mirror.getId(tp.host(EE))), this.restoreHandlers.push(mU({
            mirror: this.mirror,
            stylesheetManager: this.bypassOptions.stylesheetManager
          }, EE))
        }), 0)
      }
      observeAttachShadow(EE) {
        EE.contentWindow && EE.contentDocument && this.patchAttachShadow(EE.contentWindow.Element, EE.contentDocument)
      }
      patchAttachShadow(EE, mE) {
        const XE = this;
        this.restoreHandlers.push(ap(EE.prototype, "attachShadow", (function(EE) {
          return function(uE) {
            const OE = EE.call(this, uE),
              pE = tp.shadowRoot(this);
            return pE && Sl(this) && XE.addShadowRoot(pE, mE), OE
          }
        })))
      }
      reset() {
        this.restoreHandlers.forEach((EE => {
          try {
            EE()
          } catch (mE) {}
        })), this.restoreHandlers = [], this.shadowDoms = new WeakSet
      }
    }
    for (var DU = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", qU = "undefined" === typeof Uint8Array ? [] : new Uint8Array(256), CU = 0; CU < 64; CU++) qU[DU.charCodeAt(CU)] = CU;
    const IU = new Map;
    const cU = (EE, mE, XE) => {
      if (!EE || !eU(EE, mE) && "object" !== typeof EE) return;
      const uE = function(EE, mE) {
        let XE = IU.get(EE);
        return XE || (XE = new Map, IU.set(EE, XE)), XE.has(mE) || XE.set(mE, []), XE.get(mE)
      }(XE, EE.constructor.name);
      let OE = uE.indexOf(EE);
      return -1 === OE && (OE = uE.length, uE.push(EE)), OE
    };

    function LU(EE, mE, XE) {
      if (EE instanceof Array) return EE.map((EE => LU(EE, mE, XE)));
      if (null === EE) return EE;
      if (EE instanceof Float32Array || EE instanceof Float64Array || EE instanceof Int32Array || EE instanceof Uint32Array || EE instanceof Uint8Array || EE instanceof Uint16Array || EE instanceof Int16Array || EE instanceof Int8Array || EE instanceof Uint8ClampedArray) {
        return {
          rr_type: EE.constructor.name,
          args: [Object.values(EE)]
        }
      }
      if (EE instanceof ArrayBuffer) {
        return {
          rr_type: EE.constructor.name,
          base64: function(EE) {
            var mE, XE = new Uint8Array(EE),
              uE = XE.length,
              OE = "";
            for (mE = 0; mE < uE; mE += 3) OE += DU[XE[mE] >> 2], OE += DU[(3 & XE[mE]) << 4 | XE[mE + 1] >> 4], OE += DU[(15 & XE[mE + 1]) << 2 | XE[mE + 2] >> 6], OE += DU[63 & XE[mE + 2]];
            return uE % 3 === 2 ? OE = OE.substring(0, OE.length - 1) + "=" : uE % 3 === 1 && (OE = OE.substring(0, OE.length - 2) + "=="), OE
          }(EE)
        }
      }
      if (EE instanceof DataView) {
        return {
          rr_type: EE.constructor.name,
          args: [LU(EE.buffer, mE, XE), EE.byteOffset, EE.byteLength]
        }
      }
      if (EE instanceof HTMLImageElement) {
        const mE = EE.constructor.name,
          {
            src: XE
          } = EE;
        return {
          rr_type: mE,
          src: XE
        }
      }
      if (EE instanceof HTMLCanvasElement) {
        return {
          rr_type: "HTMLImageElement",
          src: EE.toDataURL()
        }
      }
      if (EE instanceof ImageData) {
        return {
          rr_type: EE.constructor.name,
          args: [LU(EE.data, mE, XE), EE.width, EE.height]
        }
      }
      if (eU(EE, mE) || "object" === typeof EE) {
        return {
          rr_type: EE.constructor.name,
          index: cU(EE, mE, XE)
        }
      }
      return EE
    }
    const MU = (EE, mE, XE) => EE.map((EE => LU(EE, mE, XE))),
      eU = (EE, mE) => {
        const XE = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject", "WebGLVertexArrayObjectOES"].filter((EE => "function" === typeof mE[EE]));
        return Boolean(XE.find((XE => EE instanceof mE[XE])))
      };

    function AU(EE, mE, XE, uE) {
      const OE = [];
      try {
        const pE = ap(EE.HTMLCanvasElement.prototype, "getContext", (function(EE) {
          return function(OE) {
            for (var pE = arguments.length, lE = new Array(pE > 1 ? pE - 1 : 0), UE = 1; UE < pE; UE++) lE[UE - 1] = arguments[UE];
            if (!ql(this, mE, XE, !0)) {
              const EE = function(EE) {
                return "experimental-webgl" === EE ? "webgl" : EE
              }(OE);
              if ("__context" in this || (this.__context = EE), uE && ["webgl", "webgl2"].includes(EE))
                if (lE[0] && "object" === typeof lE[0]) {
                  const EE = lE[0];
                  EE.preserveDrawingBuffer || (EE.preserveDrawingBuffer = !0)
                } else lE.splice(0, 1, {
                  preserveDrawingBuffer: !0
                })
            }
            return EE.apply(this, [OE, ...lE])
          }
        }));
        OE.push(pE)
      } catch {
        console.error("failed to patch HTMLCanvasElement.prototype.getContext")
      }
      return () => {
        OE.forEach((EE => EE()))
      }
    }

    function PU(EE, mE, XE, uE, OE, pE) {
      const lE = [],
        UE = Object.getOwnPropertyNames(EE);
      for (const DE of UE)
        if (!["isContextLost", "canvas", "drawingBufferWidth", "drawingBufferHeight"].includes(DE)) try {
          if ("function" !== typeof EE[DE]) continue;
          const UE = ap(EE, DE, (function(EE) {
            return function() {
              for (var lE = arguments.length, UE = new Array(lE), qE = 0; qE < lE; qE++) UE[qE] = arguments[qE];
              const CE = EE.apply(this, UE);
              if (cU(CE, pE, this), "tagName" in this.canvas && !ql(this.canvas, uE, OE, !0)) {
                const EE = MU(UE, pE, this),
                  uE = {
                    type: mE,
                    property: DE,
                    args: EE
                  };
                XE(this.canvas, uE)
              }
              return CE
            }
          }));
          lE.push(UE)
        } catch {
          const uE = Ol(EE, DE, {
            set(EE) {
              XE(this.canvas, {
                type: mE,
                property: DE,
                args: [EE],
                setter: !0
              })
            }
          });
          lE.push(uE)
        }
      return lE
    }
    const oU = '(function() {\n  "use strict";\n  var chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";\n  var lookup = typeof Uint8Array === "undefined" ? [] : new Uint8Array(256);\n  for (var i = 0; i < chars.length; i++) {\n    lookup[chars.charCodeAt(i)] = i;\n  }\n  var encode = function(arraybuffer) {\n    var bytes = new Uint8Array(arraybuffer), i2, len = bytes.length, base64 = "";\n    for (i2 = 0; i2 < len; i2 += 3) {\n      base64 += chars[bytes[i2] >> 2];\n      base64 += chars[(bytes[i2] & 3) << 4 | bytes[i2 + 1] >> 4];\n      base64 += chars[(bytes[i2 + 1] & 15) << 2 | bytes[i2 + 2] >> 6];\n      base64 += chars[bytes[i2 + 2] & 63];\n    }\n    if (len % 3 === 2) {\n      base64 = base64.substring(0, base64.length - 1) + "=";\n    } else if (len % 3 === 1) {\n      base64 = base64.substring(0, base64.length - 2) + "==";\n    }\n    return base64;\n  };\n  const lastBlobMap = /* @__PURE__ */ new Map();\n  const transparentBlobMap = /* @__PURE__ */ new Map();\n  async function getTransparentBlobFor(width, height, dataURLOptions) {\n    const id = `${width}-${height}`;\n    if ("OffscreenCanvas" in globalThis) {\n      if (transparentBlobMap.has(id)) return transparentBlobMap.get(id);\n      const offscreen = new OffscreenCanvas(width, height);\n      offscreen.getContext("2d");\n      const blob = await offscreen.convertToBlob(dataURLOptions);\n      const arrayBuffer = await blob.arrayBuffer();\n      const base64 = encode(arrayBuffer);\n      transparentBlobMap.set(id, base64);\n      return base64;\n    } else {\n      return "";\n    }\n  }\n  const worker = self;\n  worker.onmessage = async function(e) {\n    if ("OffscreenCanvas" in globalThis) {\n      const { id, bitmap, width, height, dataURLOptions } = e.data;\n      const transparentBase64 = getTransparentBlobFor(\n        width,\n        height,\n        dataURLOptions\n      );\n      const offscreen = new OffscreenCanvas(width, height);\n      const ctx = offscreen.getContext("2d");\n      ctx.drawImage(bitmap, 0, 0);\n      bitmap.close();\n      const blob = await offscreen.convertToBlob(dataURLOptions);\n      const type = blob.type;\n      const arrayBuffer = await blob.arrayBuffer();\n      const base64 = encode(arrayBuffer);\n      if (!lastBlobMap.has(id) && await transparentBase64 === base64) {\n        lastBlobMap.set(id, base64);\n        return worker.postMessage({ id });\n      }\n      if (lastBlobMap.get(id) === base64) return worker.postMessage({ id });\n      worker.postMessage({\n        id,\n        type,\n        base64,\n        width,\n        height\n      });\n      lastBlobMap.set(id, base64);\n    } else {\n      return worker.postMessage({ id: e.data.id });\n    }\n  };\n})();\n//# sourceMappingURL=image-bitmap-data-url-worker-IJpC7g_b.js.map\n',
      JU = "undefined" !== typeof self && self.Blob && new Blob([oU], {
        type: "text/javascript;charset=utf-8"
      });

    function TU(EE) {
      let mE;
      try {
        if (mE = JU && (self.URL || self.webkitURL).createObjectURL(JU), !mE) throw "";
        const XE = new Worker(mE, {
          name: null == EE ? void 0 : EE.name
        });
        return XE.addEventListener("error", (() => {
          (self.URL || self.webkitURL).revokeObjectURL(mE)
        })), XE
      } catch (XE) {
        return new Worker("data:text/javascript;charset=utf-8," + encodeURIComponent(oU), {
          name: null == EE ? void 0 : EE.name
        })
      } finally {
        mE && (self.URL || self.webkitURL).revokeObjectURL(mE)
      }
    }
    class yU {
      constructor(EE) {
        pE(this, "pendingCanvasMutations", new Map), pE(this, "rafStamps", {
          latestId: 0,
          invokeId: null
        }), pE(this, "mirror"), pE(this, "mutationCb"), pE(this, "resetObservers"), pE(this, "frozen", !1), pE(this, "locked", !1), pE(this, "processMutation", ((EE, mE) => {
          !(this.rafStamps.invokeId && this.rafStamps.latestId !== this.rafStamps.invokeId) && this.rafStamps.invokeId || (this.rafStamps.invokeId = this.rafStamps.latestId), this.pendingCanvasMutations.has(EE) || this.pendingCanvasMutations.set(EE, []), this.pendingCanvasMutations.get(EE).push(mE)
        }));
        const {
          sampling: mE = "all",
          win: XE,
          blockClass: uE,
          blockSelector: OE,
          recordCanvas: lE,
          dataURLOptions: UE
        } = EE;
        this.mutationCb = EE.mutationCb, this.mirror = EE.mirror, lE && "all" === mE && this.initCanvasMutationObserver(XE, uE, OE), lE && "number" === typeof mE && this.initCanvasFPSObserver(mE, XE, uE, OE, {
          dataURLOptions: UE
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
      initCanvasFPSObserver(EE, mE, XE, uE, OE) {
        const pE = AU(mE, XE, uE, !0),
          lE = new Map,
          UE = new TU;
        UE.onmessage = EE => {
          const {
            id: mE
          } = EE.data;
          if (lE.set(mE, !1), !("base64" in EE.data)) return;
          const {
            base64: XE,
            type: uE,
            width: OE,
            height: pE
          } = EE.data;
          this.mutationCb({
            id: mE,
            type: fl["2D"],
            commands: [{
              property: "clearRect",
              args: [0, 0, OE, pE]
            }, {
              property: "drawImage",
              args: [{
                rr_type: "ImageBitmap",
                args: [{
                  rr_type: "Blob",
                  data: [{
                    rr_type: "ArrayBuffer",
                    base64: XE
                  }],
                  type: uE
                }]
              }, 0, 0]
            }]
          })
        };
        const DE = 1e3 / EE;
        let qE, CE = 0;
        const IE = EE => {
          CE && EE - CE < DE || (CE = EE, (() => {
            const EE = [];
            return mE.document.querySelectorAll("canvas").forEach((mE => {
              ql(mE, XE, uE, !0) || EE.push(mE)
            })), EE
          })().forEach((async EE => {
            var mE;
            const XE = this.mirror.getId(EE);
            if (lE.get(XE)) return;
            if (0 === EE.width || 0 === EE.height) return;
            if (lE.set(XE, !0), ["webgl", "webgl2"].includes(EE.__context)) {
              const XE = EE.getContext(EE.__context);
              !1 === (null == (mE = null == XE ? void 0 : XE.getContextAttributes()) ? void 0 : mE.preserveDrawingBuffer) && XE.clear(XE.COLOR_BUFFER_BIT)
            }
            const uE = await createImageBitmap(EE);
            UE.postMessage({
              id: XE,
              bitmap: uE,
              width: EE.width,
              height: EE.height,
              dataURLOptions: OE.dataURLOptions
            }, [uE])
          }))), qE = requestAnimationFrame(IE)
        };
        qE = requestAnimationFrame(IE), this.resetObservers = () => {
          pE(), cancelAnimationFrame(qE)
        }
      }
      initCanvasMutationObserver(EE, mE, XE) {
        this.startRAFTimestamping(), this.startPendingCanvasMutationFlusher();
        const uE = AU(EE, mE, XE, !1),
          OE = function(EE, mE, XE, uE) {
            const OE = [],
              pE = Object.getOwnPropertyNames(mE.CanvasRenderingContext2D.prototype);
            for (const lE of pE) try {
              if ("function" !== typeof mE.CanvasRenderingContext2D.prototype[lE]) continue;
              const pE = ap(mE.CanvasRenderingContext2D.prototype, lE, (function(OE) {
                return function() {
                  for (var pE = arguments.length, UE = new Array(pE), DE = 0; DE < pE; DE++) UE[DE] = arguments[DE];
                  return ql(this.canvas, XE, uE, !0) || setTimeout((() => {
                    const XE = MU(UE, mE, this);
                    EE(this.canvas, {
                      type: fl["2D"],
                      property: lE,
                      args: XE
                    })
                  }), 0), OE.apply(this, UE)
                }
              }));
              OE.push(pE)
            } catch {
              const XE = Ol(mE.CanvasRenderingContext2D.prototype, lE, {
                set(mE) {
                  EE(this.canvas, {
                    type: fl["2D"],
                    property: lE,
                    args: [mE],
                    setter: !0
                  })
                }
              });
              OE.push(XE)
            }
            return () => {
              OE.forEach((EE => EE()))
            }
          }(this.processMutation.bind(this), EE, mE, XE),
          pE = function(EE, mE, XE, uE) {
            const OE = [];
            return "undefined" !== typeof mE.WebGLRenderingContext && OE.push(...PU(mE.WebGLRenderingContext.prototype, fl.WebGL, EE, XE, uE, mE)), "undefined" !== typeof mE.WebGL2RenderingContext && OE.push(...PU(mE.WebGL2RenderingContext.prototype, fl.WebGL2, EE, XE, uE, mE)), () => {
              OE.forEach((EE => EE()))
            }
          }(this.processMutation.bind(this), EE, mE, XE);
        this.resetObservers = () => {
          uE(), OE(), pE()
        }
      }
      startPendingCanvasMutationFlusher() {
        requestAnimationFrame((() => this.flushPendingCanvasMutations()))
      }
      startRAFTimestamping() {
        const EE = mE => {
          this.rafStamps.latestId = mE, requestAnimationFrame(EE)
        };
        requestAnimationFrame(EE)
      }
      flushPendingCanvasMutations() {
        this.pendingCanvasMutations.forEach(((EE, mE) => {
          const XE = this.mirror.getId(mE);
          this.flushPendingCanvasMutationFor(mE, XE)
        })), requestAnimationFrame((() => this.flushPendingCanvasMutations()))
      }
      flushPendingCanvasMutationFor(EE, mE) {
        if (this.frozen || this.locked) return;
        const XE = this.pendingCanvasMutations.get(EE);
        if (!XE || -1 === mE) return;
        const uE = XE.map((EE => {
            const {
              type: mE,
              ...XE
            } = EE;
            return XE
          })),
          {
            type: OE
          } = XE[0];
        this.mutationCb({
          id: mE,
          type: OE,
          commands: uE
        }), this.pendingCanvasMutations.delete(EE)
      }
    }
    class bU {
      constructor(EE) {
        pE(this, "trackedLinkElements", new WeakSet), pE(this, "mutationCb"), pE(this, "adoptedStyleSheetCb"), pE(this, "styleMirror", new hl), this.mutationCb = EE.mutationCb, this.adoptedStyleSheetCb = EE.adoptedStyleSheetCb
      }
      attachLinkElement(EE, mE) {
        "_cssText" in mE.attributes && this.mutationCb({
          adds: [],
          removes: [],
          texts: [],
          attributes: [{
            id: mE.id,
            attributes: mE.attributes
          }]
        }), this.trackLinkElement(EE)
      }
      trackLinkElement(EE) {
        this.trackedLinkElements.has(EE) || (this.trackedLinkElements.add(EE), this.trackStylesheetInLinkElement(EE))
      }
      adoptStyleSheets(EE, mE) {
        if (0 === EE.length) return;
        const XE = {
            id: mE,
            styleIds: []
          },
          uE = [];
        for (const OE of EE) {
          let EE;
          this.styleMirror.has(OE) ? EE = this.styleMirror.getId(OE) : (EE = this.styleMirror.add(OE), uE.push({
            styleId: EE,
            rules: Array.from(OE.rules || CSSRule, ((EE, mE) => ({
              rule: hE(EE, OE.href),
              index: mE
            })))
          })), XE.styleIds.push(EE)
        }
        uE.length > 0 && (XE.styles = uE), this.adoptedStyleSheetCb(XE)
      }
      reset() {
        this.styleMirror.reset(), this.trackedLinkElements = new WeakSet
      }
      trackStylesheetInLinkElement(EE) {}
    }
    class HU {
      constructor() {
        pE(this, "nodeMap", new WeakMap), pE(this, "active", !1)
      }
      inOtherBuffer(EE, mE) {
        const XE = this.nodeMap.get(EE);
        return XE && Array.from(XE).some((EE => EE !== mE))
      }
      add(EE, mE) {
        this.active || (this.active = !0, requestAnimationFrame((() => {
          this.nodeMap = new WeakMap, this.active = !1
        }))), this.nodeMap.set(EE, (this.nodeMap.get(EE) || new Set).add(mE))
      }
      destroy() {}
    }
    let hU, jU, zU, QU = !1;
    try {
      if (2 !== Array.from([1], (EE => 2 * EE))[0]) {
        const EE = document.createElement("iframe");
        document.body.appendChild(EE), Array.from = (null == (uE = EE.contentWindow) ? void 0 : uE.Array.from) || Array.from, document.body.removeChild(EE)
      }
    } catch (LD) {
      console.debug("Unable to override Array.from", LD)
    }
    const SU = zE();

    function iU() {
      let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const {
        emit: mE,
        checkoutEveryNms: XE,
        checkoutEveryNth: uE,
        blockClass: OE = "rr-block",
        blockSelector: pE = null,
        ignoreClass: lE = "rr-ignore",
        ignoreSelector: UE = null,
        maskTextClass: DE = "rr-mask",
        maskTextSelector: qE = null,
        inlineStylesheet: CE = !0,
        maskAllInputs: IE,
        maskInputOptions: cE,
        slimDOMOptions: LE,
        maskInputFn: ME,
        maskTextFn: eE,
        hooks: AE,
        packFn: PE,
        sampling: oE = {},
        dataURLOptions: JE = {},
        mousemoveWait: TE,
        recordDOM: yE = !0,
        recordCanvas: bE = !1,
        recordCrossOriginIframes: HE = !1,
        recordAfter: hE = ("DOMContentLoaded" === EE.recordAfter ? EE.recordAfter : "load"),
        userTriggeredOnInput: zE = !1,
        collectFonts: QE = !1,
        inlineImages: SE = !1,
        plugins: iE,
        keepIframeSrcFn: sE = () => !1,
        ignoreCSSAttributes: RE = new Set([]),
        errorHandler: BE
      } = EE;
      vl = BE;
      const fE = !HE || window.parent === window;
      let KE = !1;
      if (!fE) try {
        window.parent.document && (KE = !1)
      } catch (rE) {
        KE = !0
      }
      if (fE && !mE) throw new Error("emit function is required");
      if (!fE && !KE) return () => {};
      void 0 !== TE && void 0 === oE.mousemove && (oE.mousemove = TE), SU.reset();
      const gE = !0 === IE ? {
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
        } : void 0 !== cE ? cE : {
          password: !0
        },
        WE = Um(LE);
      let xE;
      Ml();
      let NE = 0;
      const FE = EE => {
        for (const mE of iE || []) mE.eventProcessor && (EE = mE.eventProcessor(EE));
        return PE && !KE && (EE = PE(EE)), EE
      };
      hU = (EE, OE) => {
        var pE;
        const lE = EE;
        if (lE.timestamp = dp(), !(null == (pE = Vl[0]) ? void 0 : pE.isFrozen()) || lE.type === il.FullSnapshot || lE.type === il.IncrementalSnapshot && lE.data.source === sl.Mutation || Vl.forEach((EE => EE.unfreeze())), fE) null == mE || mE(FE(lE), OE);
        else if (KE) {
          const EE = {
            type: "rrweb",
            event: FE(lE),
            origin: window.location.origin,
            isCheckout: OE
          };
          window.parent.postMessage(EE, "*")
        }
        if (lE.type === il.FullSnapshot) xE = lE, NE = 0;
        else if (lE.type === il.IncrementalSnapshot) {
          if (lE.data.source === sl.Mutation && lE.data.isAttachIframe) return;
          NE++;
          const EE = uE && NE >= uE,
            mE = XE && lE.timestamp - xE.timestamp > XE;
          (EE || mE) && jU(!0)
        }
      };
      const wE = EE => {
          hU({
            type: il.IncrementalSnapshot,
            data: {
              source: sl.Mutation,
              ...EE
            }
          })
        },
        GE = EE => hU({
          type: il.IncrementalSnapshot,
          data: {
            source: sl.Scroll,
            ...EE
          }
        }),
        vE = EE => hU({
          type: il.IncrementalSnapshot,
          data: {
            source: sl.CanvasMutation,
            ...EE
          }
        }),
        nE = new bU({
          mutationCb: wE,
          adoptedStyleSheetCb: EE => hU({
            type: il.IncrementalSnapshot,
            data: {
              source: sl.AdoptedStyleSheet,
              ...EE
            }
          })
        }),
        VE = new lU({
          mirror: SU,
          mutationCb: wE,
          stylesheetManager: nE,
          recordCrossOriginIframes: HE,
          wrappedEmit: hU
        });
      for (const jE of iE || []) jE.getMirror && jE.getMirror({
        nodeMirror: SU,
        crossOriginIframeMirror: VE.crossOriginIframeMirror,
        crossOriginIframeStyleMirror: VE.crossOriginIframeStyleMirror
      });
      const YE = new HU;
      zU = new yU({
        recordCanvas: bE,
        mutationCb: vE,
        win: window,
        blockClass: OE,
        blockSelector: pE,
        mirror: SU,
        sampling: oE.canvas,
        dataURLOptions: JE
      });
      const kE = new UU({
        mutationCb: wE,
        scrollCb: GE,
        bypassOptions: {
          blockClass: OE,
          blockSelector: pE,
          maskTextClass: DE,
          maskTextSelector: qE,
          inlineStylesheet: CE,
          maskInputOptions: gE,
          dataURLOptions: JE,
          maskTextFn: eE,
          maskInputFn: ME,
          recordCanvas: bE,
          inlineImages: SE,
          sampling: oE,
          slimDOMOptions: WE,
          iframeManager: VE,
          stylesheetManager: nE,
          canvasManager: zU,
          keepIframeSrcFn: sE,
          processedNodeManager: YE
        },
        mirror: SU
      });
      jU = function() {
        let EE = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (!yE) return;
        hU({
          type: il.Meta,
          data: {
            href: window.location.href,
            width: Ul(),
            height: ll()
          }
        }, EE), nE.reset(), kE.init(), Vl.forEach((EE => EE.lock()));
        const mE = function(EE, mE) {
          const {
            mirror: XE = new jE,
            blockClass: uE = "rr-block",
            blockSelector: OE = null,
            maskTextClass: pE = "rr-mask",
            maskTextSelector: lE = null,
            inlineStylesheet: UE = !0,
            inlineImages: DE = !1,
            recordCanvas: qE = !1,
            maskAllInputs: CE = !1,
            maskTextFn: IE,
            maskInputFn: cE,
            slimDOM: LE = !1,
            dataURLOptions: ME,
            preserveWhiteSpace: eE,
            onSerialize: AE,
            onIframeLoad: PE,
            iframeLoadTimeout: oE,
            onStylesheetLoad: JE,
            stylesheetLoadTimeout: TE,
            keepIframeSrcFn: yE = () => !1
          } = mE;
          return Dm(EE, {
            doc: EE,
            mirror: XE,
            blockClass: uE,
            blockSelector: OE,
            maskTextClass: pE,
            maskTextSelector: lE,
            skipChild: !1,
            inlineStylesheet: UE,
            maskInputOptions: !0 === CE ? {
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
            } : !1 === CE ? {
              password: !0
            } : CE,
            maskTextFn: IE,
            maskInputFn: cE,
            slimDOMOptions: Um(LE),
            dataURLOptions: ME,
            inlineImages: DE,
            recordCanvas: qE,
            preserveWhiteSpace: eE,
            onSerialize: AE,
            onIframeLoad: PE,
            iframeLoadTimeout: oE,
            onStylesheetLoad: JE,
            stylesheetLoadTimeout: TE,
            keepIframeSrcFn: yE,
            newlyAddedElement: !1
          })
        }(document, {
          mirror: SU,
          blockClass: OE,
          blockSelector: pE,
          maskTextClass: DE,
          maskTextSelector: qE,
          inlineStylesheet: CE,
          maskAllInputs: gE,
          maskTextFn: eE,
          maskInputFn: ME,
          slimDOM: WE,
          dataURLOptions: JE,
          recordCanvas: bE,
          inlineImages: SE,
          onSerialize: EE => {
            Pl(EE, SU) && VE.addIframe(EE), ol(EE, SU) && nE.trackLinkElement(EE), Tl(EE) && kE.addShadowRoot(tp.shadowRoot(EE), document)
          },
          onIframeLoad: (EE, mE) => {
            VE.attachIframe(EE, mE), kE.observeAttachShadow(EE)
          },
          onStylesheetLoad: (EE, mE) => {
            nE.attachLinkElement(EE, mE)
          },
          keepIframeSrcFn: sE
        });
        if (!mE) return console.warn("Failed to snapshot the document");
        hU({
          type: il.FullSnapshot,
          data: {
            node: mE,
            initialOffset: pl(window)
          }
        }, EE), Vl.forEach((EE => EE.unlock())), document.adoptedStyleSheets && document.adoptedStyleSheets.length > 0 && nE.adoptStyleSheets(document.adoptedStyleSheets, SU.getId(document))
      };
      try {
        const EE = [],
          mE = EE => {
            var mE;
            return nl(XU)({
              mutationCb: wE,
              mousemoveCb: (EE, mE) => hU({
                type: il.IncrementalSnapshot,
                data: {
                  source: mE,
                  positions: EE
                }
              }),
              mouseInteractionCb: EE => hU({
                type: il.IncrementalSnapshot,
                data: {
                  source: sl.MouseInteraction,
                  ...EE
                }
              }),
              scrollCb: GE,
              viewportResizeCb: EE => hU({
                type: il.IncrementalSnapshot,
                data: {
                  source: sl.ViewportResize,
                  ...EE
                }
              }),
              inputCb: EE => hU({
                type: il.IncrementalSnapshot,
                data: {
                  source: sl.Input,
                  ...EE
                }
              }),
              mediaInteractionCb: EE => hU({
                type: il.IncrementalSnapshot,
                data: {
                  source: sl.MediaInteraction,
                  ...EE
                }
              }),
              styleSheetRuleCb: EE => hU({
                type: il.IncrementalSnapshot,
                data: {
                  source: sl.StyleSheetRule,
                  ...EE
                }
              }),
              styleDeclarationCb: EE => hU({
                type: il.IncrementalSnapshot,
                data: {
                  source: sl.StyleDeclaration,
                  ...EE
                }
              }),
              canvasMutationCb: vE,
              fontCb: EE => hU({
                type: il.IncrementalSnapshot,
                data: {
                  source: sl.Font,
                  ...EE
                }
              }),
              selectionCb: EE => {
                hU({
                  type: il.IncrementalSnapshot,
                  data: {
                    source: sl.Selection,
                    ...EE
                  }
                })
              },
              customElementCb: EE => {
                hU({
                  type: il.IncrementalSnapshot,
                  data: {
                    source: sl.CustomElement,
                    ...EE
                  }
                })
              },
              blockClass: OE,
              ignoreClass: lE,
              ignoreSelector: UE,
              maskTextClass: DE,
              maskTextSelector: qE,
              maskInputOptions: gE,
              inlineStylesheet: CE,
              sampling: oE,
              recordDOM: yE,
              recordCanvas: bE,
              inlineImages: SE,
              userTriggeredOnInput: zE,
              collectFonts: QE,
              doc: EE,
              maskInputFn: ME,
              maskTextFn: eE,
              keepIframeSrcFn: sE,
              blockSelector: pE,
              slimDOMOptions: WE,
              dataURLOptions: JE,
              mirror: SU,
              iframeManager: VE,
              stylesheetManager: nE,
              shadowDomManager: kE,
              processedNodeManager: YE,
              canvasManager: zU,
              ignoreCSSAttributes: RE,
              plugins: (null == (mE = null == iE ? void 0 : iE.filter((EE => EE.observer))) ? void 0 : mE.map((EE => ({
                observer: EE.observer,
                options: EE.options,
                callback: mE => hU({
                  type: il.Plugin,
                  data: {
                    plugin: EE.name,
                    payload: mE
                  }
                })
              })))) || []
            }, AE)
          };
        VE.addLoadListener((XE => {
          try {
            EE.push(mE(XE.contentDocument))
          } catch (uE) {
            console.warn(uE)
          }
        }));
        const XE = () => {
          jU(), EE.push(mE(document)), QU = !0
        };
        return ["interactive", "complete"].includes(document.readyState) ? XE() : (EE.push(El("DOMContentLoaded", (() => {
          hU({
            type: il.DomContentLoaded,
            data: {}
          }), "DOMContentLoaded" === hE && XE()
        }))), EE.push(El("load", (() => {
          hU({
            type: il.Load,
            data: {}
          }), "load" === hE && XE()
        }), window))), () => {
          EE.forEach((EE => {
            try {
              EE()
            } catch (mE) {
              String(mE).toLowerCase().includes("cross-origin") || console.warn(mE)
            }
          })), YE.destroy(), QU = !1, vl = void 0
        }
      } catch (ZE) {
        console.warn(ZE)
      }
    }

    function sU() {
      let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window,
        mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : document;
      if ("scrollBehavior" in mE.documentElement.style && !0 !== EE.__forceSmoothScrollPolyfill__) return;
      const XE = EE.HTMLElement || EE.Element,
        uE = {
          scroll: EE.scroll || EE.scrollTo,
          scrollBy: EE.scrollBy,
          elementScroll: XE.prototype.scroll || UE,
          scrollIntoView: XE.prototype.scrollIntoView
        },
        OE = EE.performance && EE.performance.now ? EE.performance.now.bind(EE.performance) : Date.now;
      const pE = (lE = EE.navigator.userAgent, new RegExp(["MSIE ", "Trident/", "Edge/"].join("|")).test(lE) ? 1 : 0);
      var lE;

      function UE(EE, mE) {
        this.scrollLeft = EE, this.scrollTop = mE
      }

      function DE(EE) {
        if (null === EE || "object" !== typeof EE || void 0 === EE.behavior || "auto" === EE.behavior || "instant" === EE.behavior) return !0;
        if ("object" === typeof EE && "smooth" === EE.behavior) return !1;
        throw new TypeError("behavior member of ScrollOptions " + EE.behavior + " is not a valid value for enumeration ScrollBehavior.")
      }

      function qE(EE, mE) {
        return "Y" === mE ? EE.clientHeight + pE < EE.scrollHeight : "X" === mE ? EE.clientWidth + pE < EE.scrollWidth : void 0
      }

      function CE(mE, XE) {
        const uE = EE.getComputedStyle(mE, null)["overflow" + XE];
        return "auto" === uE || "scroll" === uE
      }

      function IE(EE) {
        const mE = qE(EE, "Y") && CE(EE, "Y"),
          XE = qE(EE, "X") && CE(EE, "X");
        return mE || XE
      }

      function cE(mE) {
        let XE, uE, pE, lE = (OE() - mE.startTime) / 468;
        var UE;
        lE = lE > 1 ? 1 : lE, UE = lE, XE = .5 * (1 - Math.cos(Math.PI * UE)), uE = mE.startX + (mE.x - mE.startX) * XE, pE = mE.startY + (mE.y - mE.startY) * XE, mE.method.call(mE.scrollable, uE, pE), uE === mE.x && pE === mE.y || EE.requestAnimationFrame(cE.bind(EE, mE))
      }

      function LE(XE, pE, lE) {
        let DE, qE, CE, IE;
        const LE = OE();
        XE === mE.body ? (DE = EE, qE = EE.scrollX || EE.pageXOffset, CE = EE.scrollY || EE.pageYOffset, IE = uE.scroll) : (DE = XE, qE = XE.scrollLeft, CE = XE.scrollTop, IE = UE), cE({
          scrollable: DE,
          method: IE,
          startTime: LE,
          startX: qE,
          startY: CE,
          x: pE,
          y: lE
        })
      }
      EE.scroll = EE.scrollTo = function() {
        void 0 !== arguments[0] && (!0 !== DE(arguments[0]) ? LE.call(EE, mE.body, void 0 !== arguments[0].left ? ~~arguments[0].left : EE.scrollX || EE.pageXOffset, void 0 !== arguments[0].top ? ~~arguments[0].top : EE.scrollY || EE.pageYOffset) : uE.scroll.call(EE, void 0 !== arguments[0].left ? arguments[0].left : "object" !== typeof arguments[0] ? arguments[0] : EE.scrollX || EE.pageXOffset, void 0 !== arguments[0].top ? arguments[0].top : void 0 !== arguments[1] ? arguments[1] : EE.scrollY || EE.pageYOffset))
      }, EE.scrollBy = function() {
        void 0 !== arguments[0] && (DE(arguments[0]) ? uE.scrollBy.call(EE, void 0 !== arguments[0].left ? arguments[0].left : "object" !== typeof arguments[0] ? arguments[0] : 0, void 0 !== arguments[0].top ? arguments[0].top : void 0 !== arguments[1] ? arguments[1] : 0) : LE.call(EE, mE.body, ~~arguments[0].left + (EE.scrollX || EE.pageXOffset), ~~arguments[0].top + (EE.scrollY || EE.pageYOffset)))
      }, XE.prototype.scroll = XE.prototype.scrollTo = function() {
        if (void 0 === arguments[0]) return;
        if (!0 === DE(arguments[0])) {
          if ("number" === typeof arguments[0] && void 0 === arguments[1]) throw new SyntaxError("Value could not be converted");
          return void uE.elementScroll.call(this, void 0 !== arguments[0].left ? ~~arguments[0].left : "object" !== typeof arguments[0] ? ~~arguments[0] : this.scrollLeft, void 0 !== arguments[0].top ? ~~arguments[0].top : void 0 !== arguments[1] ? ~~arguments[1] : this.scrollTop)
        }
        const EE = arguments[0].left,
          mE = arguments[0].top;
        LE.call(this, this, "undefined" === typeof EE ? this.scrollLeft : ~~EE, "undefined" === typeof mE ? this.scrollTop : ~~mE)
      }, XE.prototype.scrollBy = function() {
        void 0 !== arguments[0] && (!0 !== DE(arguments[0]) ? this.scroll({
          left: ~~arguments[0].left + this.scrollLeft,
          top: ~~arguments[0].top + this.scrollTop,
          behavior: arguments[0].behavior
        }) : uE.elementScroll.call(this, void 0 !== arguments[0].left ? ~~arguments[0].left + this.scrollLeft : ~~arguments[0] + this.scrollLeft, void 0 !== arguments[0].top ? ~~arguments[0].top + this.scrollTop : ~~arguments[1] + this.scrollTop))
      }, XE.prototype.scrollIntoView = function() {
        if (!0 === DE(arguments[0])) return void uE.scrollIntoView.call(this, void 0 === arguments[0] || arguments[0]);
        const XE = function(EE) {
            for (; EE !== mE.body && !1 === IE(EE);) EE = EE.parentNode || EE.host;
            return EE
          }(this),
          OE = XE.getBoundingClientRect(),
          pE = this.getBoundingClientRect();
        XE !== mE.body ? (LE.call(this, XE, XE.scrollLeft + pE.left - OE.left, XE.scrollTop + pE.top - OE.top), "fixed" !== EE.getComputedStyle(XE).position && EE.scrollBy({
          left: OE.left,
          top: OE.top,
          behavior: "smooth"
        })) : EE.scrollBy({
          left: pE.left,
          top: pE.top,
          behavior: "smooth"
        })
      }
    }
    iU.addCustomEvent = (EE, mE) => {
      if (!QU) throw new Error("please add custom event after start recording");
      hU({
        type: il.Custom,
        data: {
          tag: EE,
          payload: mE
        }
      })
    }, iU.freezePage = () => {
      Vl.forEach((EE => EE.freeze()))
    }, iU.takeFullSnapshot = EE => {
      if (!QU) throw new Error("please take full snapshot after start recording");
      jU(EE)
    }, iU.mirror = SU;
    class RU {
      constructor() {
        let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
          mE = arguments.length > 1 ? arguments[1] : void 0;
        pE(this, "timeOffset", 0), pE(this, "speed"), pE(this, "actions"), pE(this, "raf", null), pE(this, "lastTimestamp"), this.actions = EE, this.speed = mE.speed
      }
      addAction(EE) {
        const mE = !0 === this.raf;
        if (!this.actions.length || this.actions[this.actions.length - 1].delay <= EE.delay) this.actions.push(EE);
        else {
          const mE = this.findActionIndex(EE);
          this.actions.splice(mE, 0, EE)
        }
        mE && (this.raf = requestAnimationFrame(this.rafCheck.bind(this)))
      }
      start() {
        this.timeOffset = 0, this.lastTimestamp = performance.now(), this.raf = requestAnimationFrame(this.rafCheck.bind(this))
      }
      updateLiveTime() {
        !0 === this.raf && this.rafCheck()
      }
      rafCheck() {
        const EE = performance.now();
        for (this.timeOffset += (EE - this.lastTimestamp) * this.speed, this.lastTimestamp = EE; this.actions.length;) {
          const EE = this.actions[0];
          if (!(this.timeOffset >= EE.delay)) break;
          this.actions.shift(), EE.doAction()
        }
        this.actions.length > 0 ? this.raf = requestAnimationFrame(this.rafCheck.bind(this)) : this.raf = !0
      }
      clear() {
        this.raf && (!0 !== this.raf && cancelAnimationFrame(this.raf), this.raf = null), this.actions.length = 0
      }
      setSpeed(EE) {
        this.speed = EE
      }
      isActive() {
        return null !== this.raf
      }
      findActionIndex(EE) {
        let mE = 0,
          XE = this.actions.length - 1;
        for (; mE <= XE;) {
          const uE = Math.floor((mE + XE) / 2);
          if (this.actions[uE].delay < EE.delay) mE = uE + 1;
          else {
            if (!(this.actions[uE].delay > EE.delay)) return uE + 1;
            XE = uE - 1
          }
        }
        return mE
      }
    }

    function BU(EE, mE) {
      if (EE.type === il.IncrementalSnapshot && EE.data.source === sl.MouseMove && EE.data.positions && EE.data.positions.length) {
        const XE = EE.data.positions[0].timeOffset,
          uE = EE.timestamp + XE;
        return EE.delay = uE - mE, uE - mE
      }
      return EE.delay = EE.timestamp - mE, EE.delay
    }

    function fU(EE, mE) {
      var XE = "function" == typeof Symbol && EE[Symbol.iterator];
      if (!XE) return EE;
      var uE, OE, pE = XE.call(EE),
        lE = [];
      try {
        for (;
          (void 0 === mE || mE-- > 0) && !(uE = pE.next()).done;) lE.push(uE.value)
      } catch (UE) {
        OE = {
          error: UE
        }
      } finally {
        try {
          uE && !uE.done && (XE = pE.return) && XE.call(pE)
        } finally {
          if (OE) throw OE.error
        }
      }
      return lE
    }
    var KU, gU;
    (gU = KU || (KU = {}))[gU.NotStarted = 0] = "NotStarted", gU[gU.Running = 1] = "Running", gU[gU.Stopped = 2] = "Stopped";
    var WU = {
      type: "xstate.init"
    };

    function xU(EE) {
      return void 0 === EE ? [] : [].concat(EE)
    }

    function NU(EE) {
      return {
        type: "xstate.assign",
        assignment: EE
      }
    }

    function FU(EE, mE) {
      return "string" == typeof(EE = "string" == typeof EE && mE && mE[EE] ? mE[EE] : EE) ? {
        type: EE
      } : "function" == typeof EE ? {
        type: EE.name,
        exec: EE
      } : EE
    }

    function wU(EE) {
      return function(mE) {
        return EE === mE
      }
    }

    function GU(EE) {
      return "string" == typeof EE ? {
        type: EE
      } : EE
    }

    function vU(EE, mE) {
      return {
        value: EE,
        context: mE,
        actions: [],
        changed: !1,
        matches: wU(EE)
      }
    }

    function nU(EE, mE, XE) {
      var uE = mE,
        OE = !1;
      return [EE.filter((function(EE) {
        if ("xstate.assign" === EE.type) {
          OE = !0;
          var mE = Object.assign({}, uE);
          return "function" == typeof EE.assignment ? mE = EE.assignment(uE, XE) : Object.keys(EE.assignment).forEach((function(OE) {
            mE[OE] = "function" == typeof EE.assignment[OE] ? EE.assignment[OE](uE, XE) : EE.assignment[OE]
          })), uE = mE, !1
        }
        return !0
      })), uE, OE]
    }

    function VU(EE, mE) {
      void 0 === mE && (mE = {});
      var XE = fU(nU(xU(EE.states[EE.initial].entry).map((function(EE) {
          return FU(EE, mE.actions)
        })), EE.context, WU), 2),
        uE = XE[0],
        OE = XE[1],
        pE = {
          config: EE,
          _options: mE,
          initialState: {
            value: EE.initial,
            actions: uE,
            context: OE,
            matches: wU(EE.initial)
          },
          transition: function(mE, XE) {
            var uE, OE, lE = "string" == typeof mE ? {
                value: mE,
                context: EE.context
              } : mE,
              UE = lE.value,
              DE = lE.context,
              qE = GU(XE),
              CE = EE.states[UE];
            if (CE.on) {
              var IE = xU(CE.on[qE.type]);
              try {
                for (var cE = function(EE) {
                    var mE = "function" == typeof Symbol && Symbol.iterator,
                      XE = mE && EE[mE],
                      uE = 0;
                    if (XE) return XE.call(EE);
                    if (EE && "number" == typeof EE.length) return {
                      next: function() {
                        return EE && uE >= EE.length && (EE = void 0), {
                          value: EE && EE[uE++],
                          done: !EE
                        }
                      }
                    };
                    throw new TypeError(mE ? "Object is not iterable." : "Symbol.iterator is not defined.")
                  }(IE), LE = cE.next(); !LE.done; LE = cE.next()) {
                  var ME = LE.value;
                  if (void 0 === ME) return vU(UE, DE);
                  var eE = "string" == typeof ME ? {
                      target: ME
                    } : ME,
                    AE = eE.target,
                    PE = eE.actions,
                    oE = void 0 === PE ? [] : PE,
                    JE = eE.cond,
                    TE = void 0 === JE ? function() {
                      return !0
                    } : JE,
                    yE = void 0 === AE,
                    bE = null != AE ? AE : UE,
                    HE = EE.states[bE];
                  if (TE(DE, qE)) {
                    var hE = fU(nU((yE ? xU(oE) : [].concat(CE.exit, oE, HE.entry).filter((function(EE) {
                        return EE
                      }))).map((function(EE) {
                        return FU(EE, pE._options.actions)
                      })), DE, qE), 3),
                      jE = hE[0],
                      zE = hE[1],
                      QE = hE[2],
                      SE = null != AE ? AE : UE;
                    return {
                      value: SE,
                      context: zE,
                      actions: jE,
                      changed: AE !== UE || jE.length > 0 || QE,
                      matches: wU(SE)
                    }
                  }
                }
              } catch (gU) {
                uE = {
                  error: gU
                }
              } finally {
                try {
                  LE && !LE.done && (OE = cE.return) && OE.call(cE)
                } finally {
                  if (uE) throw uE.error
                }
              }
            }
            return vU(UE, DE)
          }
        };
      return pE
    }
    var YU = function(EE, mE) {
      return EE.actions.forEach((function(XE) {
        var uE = XE.exec;
        return uE && uE(EE.context, mE)
      }))
    };

    function kU(EE) {
      var mE = EE.initialState,
        XE = KU.NotStarted,
        uE = new Set,
        OE = {
          _machine: EE,
          send: function(OE) {
            XE === KU.Running && (mE = EE.transition(mE, OE), YU(mE, GU(OE)), uE.forEach((function(EE) {
              return EE(mE)
            })))
          },
          subscribe: function(EE) {
            return uE.add(EE), EE(mE), {
              unsubscribe: function() {
                return uE.delete(EE)
              }
            }
          },
          start: function(uE) {
            if (uE) {
              var pE = "object" == typeof uE ? uE : {
                context: EE.config.context,
                value: uE
              };
              mE = {
                value: pE.value,
                actions: [],
                context: pE.context,
                matches: wU(pE.value)
              }
            }
            return XE = KU.Running, YU(mE, WU), OE
          },
          stop: function() {
            return XE = KU.Stopped, uE.clear(), OE
          },
          get state() {
            return mE
          },
          get status() {
            return XE
          }
        };
      return OE
    }

    function rU(EE, mE) {
      let {
        getCastFn: XE,
        applyEventsSynchronously: uE,
        emitter: OE
      } = mE;
      return kU(VU({
        id: "player",
        context: EE,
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
          castEvent: NU({
            lastPlayedEvent: (EE, mE) => "CAST_EVENT" === mE.type ? mE.payload.event : EE.lastPlayedEvent
          }),
          recordTimeOffset: NU(((EE, mE) => {
            let XE = EE.timeOffset;
            return "payload" in mE && "timeOffset" in mE.payload && (XE = mE.payload.timeOffset), {
              ...EE,
              timeOffset: XE,
              baselineTime: EE.events[0].timestamp + XE
            }
          })),
          play(EE) {
            var mE;
            const {
              timer: pE,
              events: lE,
              baselineTime: UE,
              lastPlayedEvent: DE
            } = EE;
            pE.clear();
            for (const XE of lE) BU(XE, UE);
            const qE = function(EE, mE) {
              for (let XE = EE.length - 1; XE >= 0; XE--) {
                const uE = EE[XE];
                if (uE.type === il.Meta && uE.timestamp <= mE) return EE.slice(XE)
              }
              return EE
            }(lE, UE);
            let CE = null == DE ? void 0 : DE.timestamp;
            (null == DE ? void 0 : DE.type) === il.IncrementalSnapshot && DE.data.source === sl.MouseMove && (CE = DE.timestamp + (null == (mE = DE.data.positions[0]) ? void 0 : mE.timeOffset)), UE < (CE || 0) && OE.emit(gl.PlayBack);
            const IE = new Array;
            for (const uE of qE)
              if (!(CE && CE < UE && (uE.timestamp <= CE || uE === DE)))
                if (uE.timestamp < UE) IE.push(uE);
                else {
                  const EE = XE(uE, !1);
                  pE.addAction({
                    doAction: () => {
                      EE()
                    },
                    delay: uE.delay
                  })
                } uE(IE), OE.emit(gl.Flush), pE.start()
          },
          pause(EE) {
            EE.timer.clear()
          },
          resetLastPlayedEvent: NU((EE => ({
            ...EE,
            lastPlayedEvent: null
          }))),
          startLive: NU({
            baselineTime: (EE, mE) => (EE.timer.start(), "TO_LIVE" === mE.type && mE.payload.baselineTime ? mE.payload.baselineTime : Date.now())
          }),
          addEvent: NU(((EE, mE) => {
            const {
              baselineTime: uE,
              timer: OE,
              events: pE
            } = EE;
            if ("ADD_EVENT" === mE.type) {
              const {
                event: EE
              } = mE.payload;
              BU(EE, uE);
              let lE = pE.length - 1;
              if (!pE[lE] || pE[lE].timestamp <= EE.timestamp) pE.push(EE);
              else {
                let mE = -1,
                  XE = 0;
                for (; XE <= lE;) {
                  const mE = Math.floor((XE + lE) / 2);
                  pE[mE].timestamp <= EE.timestamp ? XE = mE + 1 : lE = mE - 1
                } - 1 === mE && (mE = XE), pE.splice(mE, 0, EE)
              }
              const UE = EE.timestamp < uE,
                DE = XE(EE, UE);
              UE ? DE() : OE.isActive() && OE.addAction({
                doAction: () => {
                  DE()
                },
                delay: EE.delay
              })
            }
            return {
              ...EE,
              events: pE
            }
          }))
        }
      }))
    }
    const ZU = new Map;

    function dU(EE, mE) {
      let XE = ZU.get(EE);
      return XE || (XE = new Map, ZU.set(EE, XE)), XE.has(mE) || XE.set(mE, []), XE.get(mE)
    }

    function aU(EE, mE, XE) {
      return async uE => {
        if (uE && "object" === typeof uE && "rr_type" in uE) {
          if (XE && (XE.isUnchanged = !1), "ImageBitmap" === uE.rr_type && "args" in uE) {
            const OE = await aU(EE, mE, XE)(uE.args);
            return await createImageBitmap.apply(null, OE)
          }
          if ("index" in uE) {
            if (XE || null === mE) return uE;
            const {
              rr_type: EE,
              index: OE
            } = uE;
            return dU(mE, EE)[OE]
          }
          if ("args" in uE) {
            const {
              rr_type: OE,
              args: pE
            } = uE;
            return new(0, window[OE])(...await Promise.all(pE.map(aU(EE, mE, XE))))
          }
          if ("base64" in uE) return function(EE) {
            var mE, XE, uE, OE, pE, lE = .75 * EE.length,
              UE = EE.length,
              DE = 0;
            "=" === EE[EE.length - 1] && (lE--, "=" === EE[EE.length - 2] && lE--);
            var qE = new ArrayBuffer(lE),
              CE = new Uint8Array(qE);
            for (mE = 0; mE < UE; mE += 4) XE = qU[EE.charCodeAt(mE)], uE = qU[EE.charCodeAt(mE + 1)], OE = qU[EE.charCodeAt(mE + 2)], pE = qU[EE.charCodeAt(mE + 3)], CE[DE++] = XE << 2 | uE >> 4, CE[DE++] = (15 & uE) << 4 | OE >> 2, CE[DE++] = (3 & OE) << 6 | 63 & pE;
            return qE
          }(uE.base64);
          if ("src" in uE) {
            const mE = EE.get(uE.src);
            if (mE) return mE;
            {
              const mE = new Image;
              return mE.src = uE.src, EE.set(uE.src, mE), mE
            }
          }
          if ("data" in uE && "Blob" === uE.rr_type) {
            const OE = await Promise.all(uE.data.map(aU(EE, mE, XE)));
            return new Blob(OE, {
              type: uE.type
            })
          }
        } else if (Array.isArray(uE)) {
          return await Promise.all(uE.map(aU(EE, mE, XE)))
        }
        return uE
      }
    }
    const tU = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject"];
    async function ED(EE) {
      let {
        mutation: mE,
        target: XE,
        type: uE,
        imageMap: OE,
        errorHandler: pE
      } = EE;
      try {
        const EE = function(EE, mE) {
          try {
            return mE === fl.WebGL ? EE.getContext("webgl") || EE.getContext("experimental-webgl") : EE.getContext("webgl2")
          } catch (XE) {
            return null
          }
        }(XE, uE);
        if (!EE) return;
        if (mE.setter) return void(EE[mE.property] = mE.args[0]);
        const pE = EE[mE.property],
          lE = await Promise.all(mE.args.map(aU(OE, EE)));
        ! function(EE, mE) {
          if (!(null == mE ? void 0 : mE.constructor)) return;
          const {
            name: XE
          } = mE.constructor;
          if (!tU.includes(XE)) return;
          const uE = dU(EE, XE);
          uE.includes(mE) || uE.push(mE)
        }(EE, pE.apply(EE, lE))
      } catch (lE) {
        pE(mE, lE)
      }
    }
    async function mD(EE) {
      let {
        event: mE,
        mutation: XE,
        target: uE,
        imageMap: OE,
        canvasEventMap: pE,
        errorHandler: lE
      } = EE;
      try {
        const EE = pE.get(mE) || XE,
          UE = "commands" in EE ? EE.commands : [EE];
        if ([fl.WebGL, fl.WebGL2].includes(XE.type)) {
          for (let EE = 0; EE < UE.length; EE++) {
            const mE = UE[EE];
            await ED({
              mutation: mE,
              type: XE.type,
              target: uE,
              imageMap: OE,
              errorHandler: lE
            })
          }
          return
        }
        await async function(EE) {
          let {
            event: mE,
            mutations: XE,
            target: uE,
            imageMap: OE,
            errorHandler: pE
          } = EE;
          const lE = uE.getContext("2d");
          if (!lE) return void pE(XE[0], new Error("Canvas context is null"));
          const UE = XE.map((async EE => Promise.all(EE.args.map(aU(OE, lE)))));
          (await Promise.all(UE)).forEach(((EE, uE) => {
            const UE = XE[uE];
            try {
              if (UE.setter) return void(lE[UE.property] = UE.args[0]);
              const XE = lE[UE.property];
              "drawImage" === UE.property && "string" === typeof UE.args[0] ? (OE.get(mE), XE.apply(lE, UE.args)) : XE.apply(lE, EE)
            } catch (DE) {
              pE(UE, DE)
            }
          }))
        }({
          event: mE,
          mutations: UE,
          target: uE,
          imageMap: OE,
          errorHandler: lE
        })
      } catch (UE) {
        lE(XE, UE)
      }
    }
    class XD {
      constructor(EE) {
        pE(this, "mediaMap", new Map), pE(this, "warn"), pE(this, "service"), pE(this, "speedService"), pE(this, "emitter"), pE(this, "getCurrentTime"), pE(this, "metadataCallbackMap", new Map), this.warn = EE.warn, this.service = EE.service, this.speedService = EE.speedService, this.emitter = EE.emitter, this.getCurrentTime = EE.getCurrentTime, this.emitter.on(gl.Start, this.start.bind(this)), this.emitter.on(gl.SkipStart, this.start.bind(this)), this.emitter.on(gl.Pause, this.pause.bind(this)), this.emitter.on(gl.Finish, this.pause.bind(this)), this.speedService.subscribe((() => {
          this.syncAllMediaElements()
        }))
      }
      syncAllMediaElements() {
        let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          pause: !1
        };
        this.mediaMap.forEach(((mE, XE) => {
          this.syncTargetWithState(XE), EE.pause && XE.pause()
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
      seekTo(EE) {
        let {
          time: mE,
          target: XE,
          mediaState: uE
        } = EE;
        if (uE.isPlaying) {
          const EE = (mE - uE.lastInteractionTimeOffset) / 1e3 * uE.playbackRate,
            OE = "duration" in XE && XE.duration;
          if (Number.isNaN(OE)) return void this.waitForMetadata(XE);
          let pE = uE.currentTimeAtLastInteraction + EE;
          XE.loop && !1 !== OE && (pE %= OE), XE.currentTime = pE
        } else XE.pause(), XE.currentTime = uE.currentTimeAtLastInteraction
      }
      waitForMetadata(EE) {
        if (this.metadataCallbackMap.has(EE)) return;
        if (!("addEventListener" in EE)) return;
        const mE = () => {
          this.metadataCallbackMap.delete(EE);
          const mE = this.mediaMap.get(EE);
          mE && this.seekTo({
            time: this.getCurrentTime(),
            target: EE,
            mediaState: mE
          })
        };
        this.metadataCallbackMap.set(EE, mE), EE.addEventListener("loadedmetadata", mE, {
          once: !0
        })
      }
      getMediaStateFromMutation(EE) {
        let {
          target: mE,
          timeOffset: XE,
          mutation: uE
        } = EE;
        const OE = this.mediaMap.get(mE),
          {
            type: pE,
            playbackRate: lE,
            currentTime: UE,
            muted: DE,
            volume: qE,
            loop: CE
          } = uE;
        return {
          isPlaying: pE === Kl.Play || pE !== Kl.Pause && ((null == OE ? void 0 : OE.isPlaying) || null !== mE.getAttribute("autoplay")),
          currentTimeAtLastInteraction: UE ?? (null == OE ? void 0 : OE.currentTimeAtLastInteraction) ?? 0,
          lastInteractionTimeOffset: XE,
          playbackRate: lE ?? (null == OE ? void 0 : OE.playbackRate) ?? 1,
          volume: qE ?? (null == OE ? void 0 : OE.volume) ?? 1,
          muted: DE ?? (null == OE ? void 0 : OE.muted) ?? null === mE.getAttribute("muted"),
          loop: CE ?? (null == OE ? void 0 : OE.loop) ?? null === mE.getAttribute("loop")
        }
      }
      syncTargetWithState(EE) {
        const mE = this.mediaMap.get(EE);
        if (!mE) return;
        const {
          muted: XE,
          loop: uE,
          volume: OE,
          isPlaying: pE
        } = mE, lE = this.service.state.matches("paused"), UE = mE.playbackRate * this.speedService.state.context.timer.speed;
        try {
          this.seekTo({
            time: this.getCurrentTime(),
            target: EE,
            mediaState: mE
          }), EE.volume !== OE && (EE.volume = OE), EE.muted = XE, EE.loop = uE, EE.playbackRate !== UE && (EE.playbackRate = UE), pE && !lE ? EE.play() : EE.pause()
        } catch (DE) {
          this.warn(`Failed to replay media interactions: ${DE.message||DE}`)
        }
      }
      addMediaElements(EE, mE, XE) {
        if (!["AUDIO", "VIDEO"].includes(EE.nodeName)) return;
        const uE = EE,
          OE = XE.getMeta(uE);
        if (!OE || !("attributes" in OE)) return;
        const pE = this.service.state.matches("paused"),
          lE = OE.attributes;
        let UE = !1;
        UE = lE.rr_mediaState ? "played" === lE.rr_mediaState : null !== uE.getAttribute("autoplay"), UE && pE && uE.pause();
        let DE = 1;
        "number" === typeof lE.rr_mediaPlaybackRate && (DE = lE.rr_mediaPlaybackRate);
        let qE = !1;
        qE = "boolean" === typeof lE.rr_mediaMuted ? lE.rr_mediaMuted : null !== uE.getAttribute("muted");
        let CE = !1;
        CE = "boolean" === typeof lE.rr_mediaLoop ? lE.rr_mediaLoop : null !== uE.getAttribute("loop");
        let IE = 1;
        "number" === typeof lE.rr_mediaVolume && (IE = lE.rr_mediaVolume);
        let cE = 0;
        "number" === typeof lE.rr_mediaCurrentTime && (cE = lE.rr_mediaCurrentTime), this.mediaMap.set(uE, {
          isPlaying: UE,
          currentTimeAtLastInteraction: cE,
          lastInteractionTimeOffset: mE,
          playbackRate: DE,
          volume: IE,
          muted: qE,
          loop: CE
        }), this.syncTargetWithState(uE)
      }
      mediaMutation(EE) {
        let {
          target: mE,
          timeOffset: XE,
          mutation: uE
        } = EE;
        this.mediaMap.set(mE, this.getMediaStateFromMutation({
          target: mE,
          timeOffset: XE,
          mutation: uE
        })), this.syncTargetWithState(mE)
      }
      isSupportedMediaElement(EE) {
        return ["AUDIO", "VIDEO"].includes(EE.nodeName)
      }
      reset() {
        this.mediaMap.clear()
      }
    }

    function uD(EE, mE) {
      if ("DIALOG" !== EE.nodeName || EE instanceof mp) return;
      const XE = EE,
        uE = XE.open,
        OE = uE && XE.matches("dialog:modal"),
        pE = XE.getAttribute("rr_open_mode"),
        lE = "string" === typeof(null == mE ? void 0 : mE.attributes.open) || "string" === typeof XE.getAttribute("open"),
        UE = "modal" === pE;
      uE && !(OE && "non-modal" === pE || !OE && UE) || (XE.isConnected ? (uE && XE.close(), lE && (UE ? XE.showModal() : XE.show())) : console.warn("dialog is not attached to the dom", XE))
    }

    function OD(EE, mE) {
      if ("DIALOG" !== EE.nodeName || EE instanceof mp) return;
      const XE = EE;
      XE.isConnected ? null === mE.attributes.open && (XE.removeAttribute("open"), XE.removeAttribute("rr_open_mode")) : console.warn("dialog is not attached to the dom", XE)
    }
    const pD = function(EE) {
        return {
          all: EE = EE || new Map,
          on: function(mE, XE) {
            var uE = EE.get(mE);
            uE ? uE.push(XE) : EE.set(mE, [XE])
          },
          off: function(mE, XE) {
            var uE = EE.get(mE);
            uE && (XE ? uE.splice(uE.indexOf(XE) >>> 0, 1) : EE.set(mE, []))
          },
          emit: function(mE, XE) {
            var uE = EE.get(mE);
            uE && uE.slice().map((function(EE) {
              EE(XE)
            })), (uE = EE.get("*")) && uE.slice().map((function(EE) {
              EE(mE, XE)
            }))
          }
        }
      },
      lD = "[replayer]",
      UD = {
        duration: 500,
        lineCap: "round",
        lineWidth: 3,
        strokeStyle: "red"
      };

    function DD(EE) {
      return EE.type == il.IncrementalSnapshot && (EE.data.source == sl.TouchMove || EE.data.source == sl.MouseInteraction && EE.data.type == Rl.TouchStart)
    }
    class qD {
      constructor(EE, mE) {
        var XE = this;
        if (pE(this, "wrapper"), pE(this, "iframe"), pE(this, "UNSAFE_replayCanvas", !1), pE(this, "service"), pE(this, "speedService"), pE(this, "config"), pE(this, "usingVirtualDom", !1), pE(this, "virtualDom", new hp), pE(this, "mouse"), pE(this, "mouseTail", null), pE(this, "tailPositions", []), pE(this, "emitter", pD()), pE(this, "nextUserInteractionEvent"), pE(this, "legacy_missingNodeRetryMap", {}), pE(this, "cache", aX()), pE(this, "imageMap", new Map), pE(this, "canvasEventMap", new Map), pE(this, "mirror", zE()), pE(this, "styleMirror", new hl), pE(this, "mediaManager"), pE(this, "firstFullSnapshot", null), pE(this, "newDocumentQueue", []), pE(this, "mousePos", null), pE(this, "touchActive", null), pE(this, "lastMouseDownEvent", null), pE(this, "lastHoveredRootNode"), pE(this, "lastSelectionData", null), pE(this, "constructedStyleMutations", []), pE(this, "adoptedStyleSheets", []), pE(this, "handleResize", (EE => {
            this.iframe.style.display = "inherit";
            for (const mE of [this.mouseTail, this.iframe]) mE && (mE.setAttribute("width", String(EE.width)), mE.setAttribute("height", String(EE.height)))
          })), pE(this, "applyEventsSynchronously", (EE => {
            for (const mE of EE) {
              switch (mE.type) {
                case il.DomContentLoaded:
                case il.Load:
                  continue;
                case il.FullSnapshot:
                case il.Meta:
                case il.Plugin:
                case il.IncrementalSnapshot:
              }
              this.getCastFn(mE, !0)()
            }
          })), pE(this, "getCastFn", (function(EE) {
            let mE, uE = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            switch (EE.type) {
              case il.DomContentLoaded:
              case il.Load:
                break;
              case il.Custom:
                mE = () => {
                  XE.emitter.emit(gl.CustomEvent, EE)
                };
                break;
              case il.Meta:
                mE = () => XE.emitter.emit(gl.Resize, {
                  width: EE.data.width,
                  height: EE.data.height
                });
                break;
              case il.FullSnapshot:
                mE = () => {
                  var mE;
                  if (XE.firstFullSnapshot) {
                    if (XE.firstFullSnapshot === EE) return void(XE.firstFullSnapshot = !0)
                  } else XE.firstFullSnapshot = !0;
                  XE.mediaManager.reset(), XE.styleMirror.reset(), XE.rebuildFullSnapshot(EE, uE), null == (mE = XE.iframe.contentWindow) || mE.scrollTo(EE.data.initialOffset)
                };
                break;
              case il.IncrementalSnapshot:
                mE = () => {
                  if (XE.applyIncremental(EE, uE), !uE && (EE === XE.nextUserInteractionEvent && (XE.nextUserInteractionEvent = null, XE.backToNormal()), XE.config.skipInactive && !XE.nextUserInteractionEvent)) {
                    for (const mE of XE.service.state.context.events)
                      if (!(mE.timestamp <= EE.timestamp) && XE.isUserInteraction(mE)) {
                        mE.delay - EE.delay > XE.config.inactivePeriodThreshold * XE.speedService.state.context.timer.speed && (XE.nextUserInteractionEvent = mE);
                        break
                      } if (XE.nextUserInteractionEvent) {
                      const mE = XE.nextUserInteractionEvent.delay - EE.delay,
                        uE = {
                          speed: Math.min(Math.round(mE / 5e3), XE.config.maxSpeed)
                        };
                      XE.speedService.send({
                        type: "FAST_FORWARD",
                        payload: uE
                      }), XE.emitter.emit(gl.SkipStart, uE)
                    }
                  }
                }
            }
            return () => {
              mE && mE();
              for (const mE of XE.config.plugins || []) mE.handler && mE.handler(EE, uE, {
                replayer: XE
              });
              XE.service.send({
                type: "CAST_EVENT",
                payload: {
                  event: EE
                }
              });
              const OE = XE.service.state.context.events.length - 1;
              if (!XE.config.liveMode && EE === XE.service.state.context.events[OE]) {
                const mE = () => {
                  OE < XE.service.state.context.events.length - 1 || (XE.backToNormal(), XE.service.send("END"), XE.emitter.emit(gl.Finish))
                };
                let uE = 50;
                EE.type === il.IncrementalSnapshot && EE.data.source === sl.MouseMove && EE.data.positions.length && (uE += Math.max(0, -EE.data.positions[0].timeOffset)), setTimeout(mE, uE)
              }
              XE.emitter.emit(gl.EventCast, EE)
            }
          })), !(null == mE ? void 0 : mE.liveMode) && EE.length < 2) throw new Error("Replayer need at least 2 events.");
        const uE = {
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
          mouseTail: UD,
          useVirtualDom: !0,
          logger: console
        };
        this.config = Object.assign({}, uE, mE), this.handleResize = this.handleResize.bind(this), this.getCastFn = this.getCastFn.bind(this), this.applyEventsSynchronously = this.applyEventsSynchronously.bind(this), this.emitter.on(gl.Resize, this.handleResize), this.setupDom();
        for (const pE of this.config.plugins || []) pE.getMirror && pE.getMirror({
          nodeMirror: this.mirror
        });
        this.emitter.on(gl.Flush, (() => {
          if (this.usingVirtualDom) {
            const XE = {
              mirror: this.mirror,
              applyCanvas: (EE, mE, XE) => {
                mD({
                  event: EE,
                  mutation: mE,
                  target: XE,
                  imageMap: this.imageMap,
                  canvasEventMap: this.canvasEventMap,
                  errorHandler: this.warnCanvasMutationFailed.bind(this)
                })
              },
              applyInput: this.applyInput.bind(this),
              applyScroll: this.applyScroll.bind(this),
              applyStyleSheetMutation: (EE, mE) => {
                EE.source === sl.StyleSheetRule ? this.applyStyleSheetRule(EE, mE) : EE.source === sl.StyleDeclaration && this.applyStyleDeclaration(EE, mE)
              },
              afterAppend: (EE, mE) => {
                for (const XE of this.config.plugins || []) XE.onBuild && XE.onBuild(EE, {
                  id: mE,
                  replayer: this
                })
              }
            };
            if (this.iframe.contentDocument) try {
              Jp(this.iframe.contentDocument, this.virtualDom, XE, this.virtualDom.mirror)
            } catch (EE) {
              this.warn(EE)
            }
            if (this.virtualDom.destroyTree(), this.usingVirtualDom = !1, Object.keys(this.legacy_missingNodeRetryMap).length)
              for (const EE in this.legacy_missingNodeRetryMap) try {
                const mE = this.legacy_missingNodeRetryMap[EE],
                  uE = yp(mE.node, this.mirror, this.virtualDom.mirror);
                Jp(uE, mE.node, XE, this.virtualDom.mirror), mE.node = uE
              } catch (mE) {
                this.warn(mE)
              }
            this.constructedStyleMutations.forEach((EE => {
              this.applyStyleSheetMutation(EE)
            })), this.constructedStyleMutations = [], this.adoptedStyleSheets.forEach((EE => {
              this.applyAdoptedStyleSheet(EE)
            })), this.adoptedStyleSheets = []
          }
          if (this.mousePos && (this.moveAndHover(this.mousePos.x, this.mousePos.y, this.mousePos.id, !0, this.mousePos.debugData), this.mousePos = null), !0 === this.touchActive ? this.mouse.classList.add("touch-active") : !1 === this.touchActive && this.mouse.classList.remove("touch-active"), this.touchActive = null, this.lastMouseDownEvent) {
            const [EE, mE] = this.lastMouseDownEvent;
            EE.dispatchEvent(mE)
          }
          this.lastMouseDownEvent = null, this.lastSelectionData && (this.applySelection(this.lastSelectionData), this.lastSelectionData = null)
        })), this.emitter.on(gl.PlayBack, (() => {
          this.firstFullSnapshot = null, this.mirror.reset(), this.styleMirror.reset(), this.mediaManager.reset()
        }));
        const OE = new RU([], {
          speed: this.config.speed
        });
        this.service = rU({
          events: EE.map((EE => mE && mE.unpackFn ? mE.unpackFn(EE) : EE)).sort(((EE, mE) => EE.timestamp - mE.timestamp)),
          timer: OE,
          timeOffset: 0,
          baselineTime: 0,
          lastPlayedEvent: null
        }, {
          getCastFn: this.getCastFn,
          applyEventsSynchronously: this.applyEventsSynchronously,
          emitter: this.emitter
        }), this.service.start(), this.service.subscribe((EE => {
          this.emitter.emit(gl.StateChange, {
            player: EE
          })
        })), this.speedService = kU(VU({
          id: "speed",
          context: {
            normalSpeed: -1,
            timer: OE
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
            setSpeed: (EE, mE) => {
              "payload" in mE && EE.timer.setSpeed(mE.payload.speed)
            },
            recordSpeed: NU({
              normalSpeed: EE => EE.timer.speed
            }),
            restoreSpeed: EE => {
              EE.timer.setSpeed(EE.normalSpeed)
            }
          }
        })), this.speedService.start(), this.speedService.subscribe((EE => {
          this.emitter.emit(gl.StateChange, {
            speed: EE
          })
        })), this.mediaManager = new XD({
          warn: this.warn.bind(this),
          service: this.service,
          speedService: this.speedService,
          emitter: this.emitter,
          getCurrentTime: this.getCurrentTime.bind(this)
        });
        const lE = this.service.state.context.events.find((EE => EE.type === il.Meta)),
          UE = this.service.state.context.events.find((EE => EE.type === il.FullSnapshot));
        if (lE) {
          const {
            width: EE,
            height: mE
          } = lE.data;
          setTimeout((() => {
            this.emitter.emit(gl.Resize, {
              width: EE,
              height: mE
            })
          }), 0)
        }
        UE && setTimeout((() => {
          var EE;
          this.firstFullSnapshot || (this.firstFullSnapshot = UE, this.rebuildFullSnapshot(UE), null == (EE = this.iframe.contentWindow) || EE.scrollTo(UE.data.initialOffset))
        }), 1), this.service.state.context.events.find(DD) && this.mouse.classList.add("touch-device")
      }
      get timer() {
        return this.service.state.context.timer
      }
      on(EE, mE) {
        return this.emitter.on(EE, mE), this
      }
      off(EE, mE) {
        return this.emitter.off(EE, mE), this
      }
      setConfig(EE) {
        Object.keys(EE).forEach((mE => {
          EE[mE], this.config[mE] = EE[mE]
        })), this.config.skipInactive || this.backToNormal(), "undefined" !== typeof EE.speed && this.speedService.send({
          type: "SET_SPEED",
          payload: {
            speed: EE.speed
          }
        }), "undefined" !== typeof EE.mouseTail && (!1 === EE.mouseTail ? this.mouseTail && (this.mouseTail.style.display = "none") : (this.mouseTail || (this.mouseTail = document.createElement("canvas"), this.mouseTail.width = Number.parseFloat(this.iframe.width), this.mouseTail.height = Number.parseFloat(this.iframe.height), this.mouseTail.classList.add("replayer-mouse-tail"), this.wrapper.insertBefore(this.mouseTail, this.iframe)), this.mouseTail.style.display = "inherit"))
      }
      getMetaData() {
        const EE = this.service.state.context.events[0],
          mE = this.service.state.context.events[this.service.state.context.events.length - 1];
        return {
          startTime: EE.timestamp,
          endTime: mE.timestamp,
          totalTime: mE.timestamp - EE.timestamp
        }
      }
      getCurrentTime() {
        return this.config.liveMode && this.timer.updateLiveTime(), this.timer.timeOffset + this.getTimeOffset()
      }
      getTimeOffset() {
        const {
          baselineTime: EE,
          events: mE
        } = this.service.state.context;
        return EE - mE[0].timestamp
      }
      getMirror() {
        return this.mirror
      }
      play() {
        let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        var mE, XE;
        this.service.state.matches("paused") || this.service.send({
          type: "PAUSE"
        }), this.service.send({
          type: "PLAY",
          payload: {
            timeOffset: EE
          }
        }), null == (XE = null == (mE = this.iframe.contentDocument) ? void 0 : mE.getElementsByTagName("html")[0]) || XE.classList.remove("rrweb-paused"), this.emitter.emit(gl.Start)
      }
      pause(EE) {
        var mE, XE;
        void 0 === EE && this.service.state.matches("playing") && this.service.send({
          type: "PAUSE"
        }), "number" === typeof EE && (this.play(EE), this.service.send({
          type: "PAUSE"
        })), null == (XE = null == (mE = this.iframe.contentDocument) ? void 0 : mE.getElementsByTagName("html")[0]) || XE.classList.add("rrweb-paused"), this.emitter.emit(gl.Pause)
      }
      resume() {
        let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        this.warn("The 'resume' was deprecated in 1.0. Please use 'play' method which has the same interface."), this.play(EE), this.emitter.emit(gl.Resume)
      }
      destroy() {
        this.pause(), this.mirror.reset(), this.styleMirror.reset(), this.mediaManager.reset(), this.config.root.removeChild(this.wrapper), this.emitter.emit(gl.Destroy)
      }
      startLive(EE) {
        this.service.send({
          type: "TO_LIVE",
          payload: {
            baselineTime: EE
          }
        })
      }
      addEvent(EE) {
        const mE = this.config.unpackFn ? this.config.unpackFn(EE) : EE;
        DD(mE) && this.mouse.classList.add("touch-device"), Promise.resolve().then((() => this.service.send({
          type: "ADD_EVENT",
          payload: {
            event: mE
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
        this.cache = aX()
      }
      setupDom() {
        this.wrapper = document.createElement("div"), this.wrapper.classList.add("replayer-wrapper"), this.config.root.appendChild(this.wrapper), this.mouse = document.createElement("div"), this.mouse.classList.add("replayer-mouse"), this.wrapper.appendChild(this.mouse), !1 !== this.config.mouseTail && (this.mouseTail = document.createElement("canvas"), this.mouseTail.classList.add("replayer-mouse-tail"), this.mouseTail.style.display = "inherit", this.wrapper.appendChild(this.mouseTail)), this.config.UNSAFE_replayCanvas ? (this.iframe = document.createElement("iframe"), this.iframe.setAttribute("sandbox", "allow-same-origin allow-scripts"), this.wrapper.appendChild(this.iframe), this.UNSAFE_replayCanvas = !0) : (this.iframe = function(EE) {
          var mE;
          if (!EE.root.isConnected) throw new Error(tX);
          const XE = EE.root.ownerDocument.createElement("iframe");
          for (const [OE, pE] of Object.entries(EE.iframeAttributes || {})) "sandbox" !== OE && XE.setAttribute(OE, pE);
          XE.setAttribute("sandbox", "allow-same-origin"), EE.root.appendChild(XE);
          const uE = XE.contentDocument;
          if (!uE || !XE.contentWindow) throw null == (mE = XE.parentNode) || mE.removeChild(XE), new Error(tX);
          return Eu.add(uE), XE
        }({
          root: this.wrapper
        }), this.UNSAFE_replayCanvas = !1), this.iframe.style.display = "none", this.disableInteract(), this.iframe.contentWindow && this.iframe.contentDocument && (sU(this.iframe.contentWindow, this.iframe.contentDocument), Ml(this.iframe.contentWindow))
      }
      rebuildFullSnapshot(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (!this.iframe.contentDocument) return this.warn("Looks like your replayer has been destroyed.");
        Object.keys(this.legacy_missingNodeRetryMap).length && this.warn("Found unresolved missing node map", this.legacy_missingNodeRetryMap), this.legacy_missingNodeRetryMap = {};
        const XE = [],
          uE = new Set,
          OE = (mE, OE) => {
            if ("DIALOG" === mE.nodeName && uE.add(mE), this.collectIframeAndAttachDocument(XE, mE), this.mediaManager.isSupportedMediaElement(mE)) {
              const {
                events: XE
              } = this.service.state.context;
              this.mediaManager.addMediaElements(mE, EE.timestamp - XE[0].timestamp, this.mirror)
            }
            for (const EE of this.config.plugins || []) EE.onBuild && EE.onBuild(mE, {
              id: OE,
              replayer: this
            })
          };
        this.usingVirtualDom && (this.virtualDom.destroyTree(), this.usingVirtualDom = !1), this.mirror.reset(), pu(EE.data.node, {
          doc: this.iframe.contentDocument,
          afterAppend: OE,
          cache: this.cache,
          mirror: this.mirror,
          UNSAFE_allowUnprotectedRebuild: this.UNSAFE_replayCanvas
        }), OE(this.iframe.contentDocument, EE.data.node.id);
        for (const {
            mutationInQueue: UE,
            builtNode: DE
          }
          of XE) this.attachDocumentToIframe(UE, DE), this.newDocumentQueue = this.newDocumentQueue.filter((EE => EE !== UE));
        const {
          documentElement: pE,
          head: lE
        } = this.iframe.contentDocument;
        this.insertStyleRules(pE, lE), uE.forEach((EE => uD(EE))), this.service.state.matches("playing") || this.iframe.contentDocument.getElementsByTagName("html")[0].classList.add("rrweb-paused"), this.emitter.emit(gl.FullsnapshotRebuilded, EE), mE || this.waitForStylesheetLoad(), this.config.UNSAFE_replayCanvas && this.preloadAllImages()
      }
      insertStyleRules(EE, mE) {
        var XE;
        const uE = (OE = this.config.blockClass, [`.${OE} { background: currentColor }`, "noscript { display: none !important; }"]).concat(this.config.insertStyleRules);
        var OE;
        if (this.config.pauseAnimation && uE.push("html.rrweb-paused *, html.rrweb-paused *:before, html.rrweb-paused *:after { animation-play-state: paused !important; }"), uE.length)
          if (this.usingVirtualDom) {
            const XE = this.virtualDom.createElement("style");
            this.virtualDom.mirror.add(XE, Np(XE, this.virtualDom.unserializedId)), EE.insertBefore(XE, mE), XE.rules.push({
              source: sl.StyleSheetRule,
              adds: uE.map(((EE, mE) => ({
                rule: EE,
                index: mE
              })))
            })
          } else {
            const OE = document.createElement("style");
            EE.insertBefore(OE, mE);
            for (let EE = 0; EE < uE.length; EE++) null == (XE = OE.sheet) || XE.insertRule(uE[EE], EE)
          }
      }
      attachDocumentToIframe(EE, mE) {
        const XE = this.usingVirtualDom ? this.virtualDom.mirror : this.mirror,
          uE = [],
          OE = new Set,
          pE = (EE, pE) => {
            "DIALOG" === EE.nodeName && OE.add(EE), this.collectIframeAndAttachDocument(uE, EE);
            const lE = XE.getMeta(EE);
            if ((null == lE ? void 0 : lE.type) === Wl.Element && "HTML" === (null == lE ? void 0 : lE.tagName.toUpperCase())) {
              const {
                documentElement: EE,
                head: XE
              } = mE.contentDocument;
              this.insertStyleRules(EE, XE)
            }
            if (!this.usingVirtualDom)
              for (const mE of this.config.plugins || []) mE.onBuild && mE.onBuild(EE, {
                id: pE,
                replayer: this
              })
          };
        Ou(EE.node, {
          doc: mE.contentDocument,
          mirror: XE,
          hackCss: !0,
          skipChild: !1,
          afterAppend: pE,
          cache: this.cache
        }), pE(mE.contentDocument, EE.node.id);
        for (const {
            mutationInQueue: lE,
            builtNode: UE
          }
          of uE) this.attachDocumentToIframe(lE, UE), this.newDocumentQueue = this.newDocumentQueue.filter((EE => EE !== lE));
        OE.forEach((EE => uD(EE)))
      }
      collectIframeAndAttachDocument(EE, mE) {
        if (Pl(mE, this.mirror)) {
          const XE = this.newDocumentQueue.find((EE => EE.parentId === this.mirror.getId(mE)));
          XE && EE.push({
            mutationInQueue: XE,
            builtNode: mE
          })
        }
      }
      waitForStylesheetLoad() {
        var EE;
        const mE = null == (EE = this.iframe.contentDocument) ? void 0 : EE.head;
        if (mE) {
          const EE = new Set;
          let XE, uE = this.service.state;
          const OE = () => {
            uE = this.service.state
          };
          this.emitter.on(gl.Start, OE), this.emitter.on(gl.Pause, OE);
          const pE = () => {
            this.emitter.off(gl.Start, OE), this.emitter.off(gl.Pause, OE)
          };
          mE.querySelectorAll('link[rel="stylesheet"]').forEach((mE => {
            mE.sheet || (EE.add(mE), mE.addEventListener("load", (() => {
              EE.delete(mE), 0 === EE.size && -1 !== XE && (uE.matches("playing") && this.play(this.getCurrentTime()), this.emitter.emit(gl.LoadStylesheetEnd), XE && clearTimeout(XE), pE())
            })))
          })), EE.size > 0 && (this.service.send({
            type: "PAUSE"
          }), this.emitter.emit(gl.LoadStylesheetStart), XE = setTimeout((() => {
            uE.matches("playing") && this.play(this.getCurrentTime()), XE = -1, pE()
          }), this.config.loadTimeout))
        }
      }
      async preloadAllImages() {
        const EE = [];
        for (const mE of this.service.state.context.events)
          if (mE.type === il.IncrementalSnapshot && mE.data.source === sl.CanvasMutation) {
            EE.push(this.deserializeAndPreloadCanvasEvents(mE.data, mE));
            ("commands" in mE.data ? mE.data.commands : [mE.data]).forEach((EE => {
              this.preloadImages(EE, mE)
            }))
          } return Promise.all(EE)
      }
      preloadImages(EE, mE) {
        if ("drawImage" === EE.property && "string" === typeof EE.args[0] && !this.imageMap.has(mE)) {
          const EE = document.createElement("canvas"),
            mE = EE.getContext("2d"),
            XE = null == mE ? void 0 : mE.createImageData(EE.width, EE.height);
          null == mE || mE.putImageData(XE, 0, 0)
        }
      }
      async deserializeAndPreloadCanvasEvents(EE, mE) {
        if (!this.canvasEventMap.has(mE)) {
          const XE = {
            isUnchanged: !0
          };
          if ("commands" in EE) {
            const uE = await Promise.all(EE.commands.map((async EE => {
              const mE = await Promise.all(EE.args.map(aU(this.imageMap, null, XE)));
              return {
                ...EE,
                args: mE
              }
            })));
            !1 === XE.isUnchanged && this.canvasEventMap.set(mE, {
              ...EE,
              commands: uE
            })
          } else {
            const uE = await Promise.all(EE.args.map(aU(this.imageMap, null, XE)));
            !1 === XE.isUnchanged && this.canvasEventMap.set(mE, {
              ...EE,
              args: uE
            })
          }
        }
      }
      applyIncremental(EE, mE) {
        var XE, uE, OE;
        const {
          data: pE
        } = EE;
        switch (pE.source) {
          case sl.Mutation:
            try {
              this.applyMutation(pE, mE)
            } catch (lE) {
              this.warn(`Exception in mutation ${lE.message||lE}`, pE)
            }
            break;
          case sl.Drag:
          case sl.TouchMove:
          case sl.MouseMove:
            if (mE) {
              const EE = pE.positions[pE.positions.length - 1];
              this.mousePos = {
                x: EE.x,
                y: EE.y,
                id: EE.id,
                debugData: pE
              }
            } else pE.positions.forEach((XE => {
              const uE = {
                doAction: () => {
                  this.moveAndHover(XE.x, XE.y, XE.id, mE, pE)
                },
                delay: XE.timeOffset + EE.timestamp - this.service.state.context.baselineTime
              };
              this.timer.addAction(uE)
            })), this.timer.addAction({
              doAction() {},
              delay: EE.delay - (null == (XE = pE.positions[0]) ? void 0 : XE.timeOffset)
            });
            break;
          case sl.MouseInteraction: {
            if (-1 === pE.id) break;
            const EE = new Event(SE(Rl[pE.type])),
              XE = this.mirror.Qv(pE.id);
            if (!XE) return this.debugNodeNotFound(pE, pE.id);
            this.emitter.emit(gl.MouseInteraction, {
              type: pE.type,
              target: XE
            });
            const {
              triggerFocus: uE
            } = this.config;
            switch (pE.type) {
              case Rl.Blur:
                "blur" in XE && XE.blur();
                break;
              case Rl.Focus:
                uE && XE.focus && XE.focus({
                  preventScroll: !0
                });
                break;
              case Rl.Click:
              case Rl.TouchStart:
              case Rl.TouchEnd:
              case Rl.MouseDown:
              case Rl.MouseUp:
                mE ? (pE.type === Rl.TouchStart ? this.touchActive = !0 : pE.type === Rl.TouchEnd && (this.touchActive = !1), pE.type === Rl.MouseDown ? this.lastMouseDownEvent = [XE, EE] : pE.type === Rl.MouseUp && (this.lastMouseDownEvent = null), this.mousePos = {
                  x: pE.x || 0,
                  y: pE.y || 0,
                  id: pE.id,
                  debugData: pE
                }) : (pE.type === Rl.TouchStart && (this.tailPositions.length = 0), this.moveAndHover(pE.x || 0, pE.y || 0, pE.id, mE, pE), pE.type === Rl.Click ? (this.mouse.classList.remove("active"), this.mouse.offsetWidth, this.mouse.classList.add("active")) : pE.type === Rl.TouchStart ? (this.mouse.offsetWidth, this.mouse.classList.add("touch-active")) : pE.type === Rl.TouchEnd ? this.mouse.classList.remove("touch-active") : XE.dispatchEvent(EE));
                break;
              case Rl.TouchCancel:
                mE ? this.touchActive = !1 : this.mouse.classList.remove("touch-active");
                break;
              default:
                XE.dispatchEvent(EE)
            }
            break
          }
          case sl.Scroll:
            if (-1 === pE.id) break;
            if (this.usingVirtualDom) {
              const EE = this.virtualDom.mirror.Qv(pE.id);
              if (!EE) return this.debugNodeNotFound(pE, pE.id);
              EE.scrollData = pE;
              break
            }
            this.applyScroll(pE, mE);
            break;
          case sl.ViewportResize:
            this.emitter.emit(gl.Resize, {
              width: pE.width,
              height: pE.height
            });
            break;
          case sl.Input:
            if (-1 === pE.id) break;
            if (this.usingVirtualDom) {
              const EE = this.virtualDom.mirror.Qv(pE.id);
              if (!EE) return this.debugNodeNotFound(pE, pE.id);
              EE.inputData = pE;
              break
            }
            this.applyInput(pE);
            break;
          case sl.MediaInteraction: {
            const mE = this.usingVirtualDom ? this.virtualDom.mirror.Qv(pE.id) : this.mirror.Qv(pE.id);
            if (!mE) return this.debugNodeNotFound(pE, pE.id);
            const XE = mE,
              {
                events: uE
              } = this.service.state.context;
            this.mediaManager.mediaMutation({
              target: XE,
              timeOffset: EE.timestamp - uE[0].timestamp,
              mutation: pE
            });
            break
          }
          case sl.StyleSheetRule:
          case sl.StyleDeclaration:
            this.usingVirtualDom ? pE.styleId ? this.constructedStyleMutations.push(pE) : pE.id && (null == (uE = this.virtualDom.mirror.Qv(pE.id)) || uE.rules.push(pE)) : this.applyStyleSheetMutation(pE);
            break;
          case sl.CanvasMutation:
            if (!this.config.UNSAFE_replayCanvas) return;
            if (this.usingVirtualDom) {
              const mE = this.virtualDom.mirror.Qv(pE.id);
              if (!mE) return this.debugNodeNotFound(pE, pE.id);
              mE.canvasMutations.push({
                event: EE,
                mutation: pE
              })
            } else {
              const mE = this.mirror.Qv(pE.id);
              if (!mE) return this.debugNodeNotFound(pE, pE.id);
              mD({
                event: EE,
                mutation: pE,
                target: mE,
                imageMap: this.imageMap,
                canvasEventMap: this.canvasEventMap,
                errorHandler: this.warnCanvasMutationFailed.bind(this)
              })
            }
            break;
          case sl.Font:
            try {
              const EE = new FontFace(pE.family, pE.buffer ? new Uint8Array(JSON.parse(pE.fontSource)) : pE.fontSource, pE.descriptors);
              null == (OE = this.iframe.contentDocument) || OE.fonts.add(EE)
            } catch (lE) {
              this.warn(lE)
            }
            break;
          case sl.Selection:
            if (mE) {
              this.lastSelectionData = pE;
              break
            }
            this.applySelection(pE);
            break;
          case sl.AdoptedStyleSheet:
            this.usingVirtualDom ? this.adoptedStyleSheets.push(pE) : this.applyAdoptedStyleSheet(pE)
        }
      }
      applyMutation(EE, mE) {
        if (this.config.useVirtualDom && !this.usingVirtualDom && mE && (this.usingVirtualDom = !0, Wp(this.iframe.contentDocument, this.mirror, this.virtualDom), Object.keys(this.legacy_missingNodeRetryMap).length))
          for (const DE in this.legacy_missingNodeRetryMap) try {
            const EE = this.legacy_missingNodeRetryMap[DE],
              mE = gp(EE.node, this.virtualDom, this.mirror);
            mE && (EE.node = mE)
          } catch (UE) {
            this.warn(UE)
          }
        const XE = this.usingVirtualDom ? this.virtualDom.mirror : this.mirror;
        EE.removes = EE.removes.filter((mE => !!XE.Qv(mE.id) || (this.warnNodeNotFound(EE, mE.id), !1))), EE.removes.forEach((mE => {
          var uE;
          const OE = XE.Qv(mE.id);
          if (!OE) return;
          let pE = XE.Qv(mE.parentId);
          if (!pE) return this.warnNodeNotFound(EE, mE.parentId);
          if (mE.isShadow && Tl(pE) && (pE = pE.shadowRoot), XE.removeNodeFromMap(OE), pE) try {
            pE.removeChild(OE), this.usingVirtualDom && "#text" === OE.nodeName && "STYLE" === pE.nodeName && (null == (uE = pE.rules) ? void 0 : uE.length) > 0 && (pE.rules = [])
          } catch (UE) {
            if (!(UE instanceof DOMException)) throw UE;
            this.warn("parent could not remove child in mutation", pE, OE, EE)
          }
        }));
        const uE = {
            ...this.legacy_missingNodeRetryMap
          },
          OE = [],
          pE = EE => {
            var mE, pE;
            if (!this.iframe.contentDocument) return this.warn("Looks like your replayer has been destroyed.");
            let lE = XE.Qv(EE.parentId);
            if (!lE) return EE.node.type === Wl.Document ? this.newDocumentQueue.push(EE) : OE.push(EE);
            EE.node.isShadow && (Tl(lE) || lE.attachShadow({
              mode: "open"
            }), lE = lE.shadowRoot);
            let UE = null,
              DE = null;
            if (EE.previousId && (UE = XE.Qv(EE.previousId)), EE.nextId && (DE = XE.Qv(EE.nextId)), (EE => {
                let mE = null;
                return EE.nextId && (mE = XE.Qv(EE.nextId)), null !== EE.nextId && void 0 !== EE.nextId && -1 !== EE.nextId && !mE
              })(EE)) return OE.push(EE);
            if (EE.node.rootId && !XE.Qv(EE.node.rootId)) return;
            const qE = EE.node.rootId ? XE.Qv(EE.node.rootId) : this.usingVirtualDom ? this.virtualDom : this.iframe.contentDocument;
            if (Pl(lE, XE)) return void this.attachDocumentToIframe(EE, lE);
            const CE = (EE, mE) => {
                if (!this.usingVirtualDom) {
                  uD(EE);
                  for (const XE of this.config.plugins || []) XE.onBuild && XE.onBuild(EE, {
                    id: mE,
                    replayer: this
                  })
                }
              },
              IE = Ou(EE.node, {
                doc: qE,
                mirror: XE,
                skipChild: !0,
                hackCss: !0,
                cache: this.cache,
                afterAppend: CE
              });
            if (-1 === EE.previousId || -1 === EE.nextId) return void(uE[EE.node.id] = {
              node: IE,
              mutation: EE
            });
            const cE = XE.getMeta(lE);
            if (cE && cE.type === Wl.Element && EE.node.type === Wl.Text) {
              const EE = Array.isArray(lE.childNodes) ? lE.childNodes : Array.from(lE.childNodes);
              if ("textarea" === cE.tagName)
                for (const mE of EE) mE.nodeType === lE.TEXT_NODE && lE.removeChild(mE);
              else if ("style" === cE.tagName && 1 === EE.length)
                for (const mE of EE) mE.nodeType !== lE.TEXT_NODE || XE.hasNode(mE) || (IE.textContent = mE.textContent, lE.removeChild(mE))
            } else if ((null == cE ? void 0 : cE.type) === Wl.Document) {
              const XE = lE;
              EE.node.type === Wl.DocumentType && (null == (mE = XE.childNodes[0]) ? void 0 : mE.nodeType) === Node.DOCUMENT_TYPE_NODE && XE.removeChild(XE.childNodes[0]), "HTML" === IE.nodeName && XE.documentElement && XE.removeChild(XE.documentElement)
            }
            if (UE && UE.nextSibling && UE.nextSibling.parentNode ? lE.insertBefore(IE, UE.nextSibling) : DE && DE.parentNode ? lE.contains(DE) ? lE.insertBefore(IE, DE) : lE.insertBefore(IE, null) : lE.appendChild(IE), CE(IE, EE.node.id), this.usingVirtualDom && "#text" === IE.nodeName && "STYLE" === lE.nodeName && (null == (pE = lE.rules) ? void 0 : pE.length) > 0 && (lE.rules = []), Pl(IE, this.mirror)) {
              const EE = this.mirror.getId(IE),
                mE = this.newDocumentQueue.find((mE => mE.parentId === EE));
              mE && (this.attachDocumentToIframe(mE, IE), this.newDocumentQueue = this.newDocumentQueue.filter((EE => EE !== mE)))
            }(EE.previousId || EE.nextId) && this.legacy_resolveMissingNode(uE, lE, IE, EE)
          };
        EE.adds.forEach((EE => {
          pE(EE)
        }));
        const lE = Date.now();
        for (; OE.length;) {
          const EE = el(OE);
          if (OE.length = 0, Date.now() - lE > 500) {
            this.warn("Timeout in the loop, please check the resolve tree data:", EE);
            break
          }
          for (const mE of EE) {
            XE.Qv(mE.value.parentId) ? Al(mE, (EE => {
              pE(EE)
            })) : this.debug("Drop resolve tree since there is no parent for the root node.", mE)
          }
        }
        Object.keys(uE).length && Object.assign(this.legacy_missingNodeRetryMap, uE), Hl(EE.texts).forEach((mE => {
          var uE;
          const OE = XE.Qv(mE.id);
          if (!OE) {
            if (EE.removes.find((EE => EE.id === mE.id))) return;
            return this.warnNodeNotFound(EE, mE.id)
          }
          const pE = OE.parentElement;
          if (mE.value && pE && "STYLE" === pE.tagName ? OE.textContent = dX(mE.value, this.cache) : OE.textContent = mE.value, this.usingVirtualDom) {
            const EE = OE.parentNode;
            (null == (uE = null == EE ? void 0 : EE.rules) ? void 0 : uE.length) > 0 && (EE.rules = [])
          }
        })), EE.attributes.forEach((mE => {
          var uE;
          const OE = XE.Qv(mE.id);
          if (!OE) {
            if (EE.removes.find((EE => EE.id === mE.id))) return;
            return this.warnNodeNotFound(EE, mE.id)
          }
          for (const EE in mE.attributes)
            if ("string" === typeof EE) {
              const lE = mE.attributes[EE];
              if (null === lE) OE.removeAttribute(EE), "open" === EE && OD(OE, mE);
              else if ("string" === typeof lE) try {
                if ("_cssText" === EE && ("LINK" === OE.nodeName || "STYLE" === OE.nodeName)) try {
                  const EE = XE.getMeta(OE),
                    uE = Ou({
                      ...EE,
                      attributes: {
                        ...EE.attributes,
                        ...mE.attributes
                      }
                    }, {
                      doc: OE.ownerDocument,
                      mirror: XE,
                      skipChild: !0,
                      hackCss: !0,
                      cache: this.cache
                    });
                  Object.assign(EE.attributes, mE.attributes);
                  const pE = OE.nextSibling,
                    lE = OE.parentNode;
                  if (uE && lE) {
                    lE.removeChild(OE), lE.insertBefore(uE, pE), XE.replace(mE.id, uE);
                    break
                  }
                } catch (pE) {}
                if ("value" === EE && "TEXTAREA" === OE.nodeName) {
                  const EE = OE;
                  EE.childNodes.forEach((mE => EE.removeChild(mE)));
                  const mE = null == (uE = OE.ownerDocument) ? void 0 : uE.createTextNode(lE);
                  mE && EE.appendChild(mE)
                } else OE.setAttribute(EE, lE);
                "rr_open_mode" === EE && "DIALOG" === OE.nodeName && uD(OE, mE)
              } catch (UE) {
                this.warn("An error occurred may due to the checkout feature.", UE)
              } else if ("style" === EE) {
                const EE = lE,
                  mE = OE;
                for (const XE in EE)
                  if (!1 === EE[XE]) mE.style.removeProperty(XE);
                  else if (EE[XE] instanceof Array) {
                  const uE = EE[XE];
                  mE.style.setProperty(XE, uE[0], uE[1])
                } else {
                  const uE = EE[XE];
                  mE.style.setProperty(XE, uE)
                }
              }
            }
        }))
      }
      applyScroll(EE, mE) {
        var XE, uE;
        const OE = this.mirror.Qv(EE.id);
        if (!OE) return this.debugNodeNotFound(EE, EE.id);
        const pE = this.mirror.getMeta(OE);
        if (OE === this.iframe.contentDocument) null == (XE = this.iframe.contentWindow) || XE.scrollTo({
          top: EE.y,
          left: EE.x,
          behavior: mE ? "auto" : "smooth"
        });
        else if ((null == pE ? void 0 : pE.type) === Wl.Document) null == (uE = OE.defaultView) || uE.scrollTo({
          top: EE.y,
          left: EE.x,
          behavior: mE ? "auto" : "smooth"
        });
        else try {
          OE.scrollTo({
            top: EE.y,
            left: EE.x,
            behavior: mE ? "auto" : "smooth"
          })
        } catch (lE) {}
      }
      applyInput(EE) {
        const mE = this.mirror.Qv(EE.id);
        if (!mE) return this.debugNodeNotFound(EE, EE.id);
        try {
          mE.checked = EE.isChecked, mE.value = EE.text
        } catch (XE) {}
      }
      applySelection(EE) {
        try {
          const mE = new Set,
            XE = EE.Dc.map((EE => {
              let {
                start: XE,
                startOffset: uE,
                end: OE,
                endOffset: pE
              } = EE;
              const lE = this.mirror.Qv(XE),
                UE = this.mirror.Qv(OE);
              if (!lE || !UE) return;
              const DE = new Range;
              DE.setStart(lE, uE), DE.setEnd(UE, pE);
              const qE = lE.ownerDocument,
                CE = null == qE ? void 0 : qE.getSelection();
              return CE && mE.add(CE), {
                range: DE,
                selection: CE
              }
            }));
          mE.forEach((EE => EE.removeAllRanges())), XE.forEach((EE => {
            var mE;
            return EE && (null == (mE = EE.selection) ? void 0 : mE.addRange(EE.range))
          }))
        } catch (mE) {}
      }
      applyStyleSheetMutation(EE) {
        var mE;
        let XE = null;
        EE.styleId ? XE = this.styleMirror.getStyle(EE.styleId) : EE.id && (XE = (null == (mE = this.mirror.Qv(EE.id)) ? void 0 : mE.sheet) || null), XE && (EE.source === sl.StyleSheetRule ? this.applyStyleSheetRule(EE, XE) : EE.source === sl.StyleDeclaration && this.applyStyleDeclaration(EE, XE))
      }
      applyStyleSheetRule(EE, mE) {
        var XE, uE, OE, pE;
        if (null == (XE = EE.adds) || XE.forEach((EE => {
            let {
              rule: XE,
              index: uE
            } = EE;
            try {
              if (Array.isArray(uE)) {
                const {
                  positions: EE,
                  index: OE
                } = bl(uE), pE = yl(mE.cssRules, EE);
                null == pE || pE.insertRule(XE, OE)
              } else {
                const EE = void 0 === uE ? void 0 : Math.min(uE, mE.cssRules.length);
                null == mE || mE.insertRule(XE, EE)
              }
            } catch (OE) {}
          })), null == (uE = EE.removes) || uE.forEach((EE => {
            let {
              index: XE
            } = EE;
            try {
              if (Array.isArray(XE)) {
                const {
                  positions: EE,
                  index: uE
                } = bl(XE), OE = yl(mE.cssRules, EE);
                null == OE || OE.deleteRule(uE || 0)
              } else null == mE || mE.deleteRule(XE)
            } catch (uE) {}
          })), "string" === typeof EE.replace) try {
          null == (OE = mE.replace) || OE.call(mE, EE.replace)
        } catch (lE) {}
        if ("string" === typeof EE.replaceSync) try {
          null == (pE = mE.replaceSync) || pE.call(mE, EE.replaceSync)
        } catch (lE) {}
      }
      applyStyleDeclaration(EE, mE) {
        if (EE.set) {
          const XE = yl(mE.rules, EE.index);
          (null == XE ? void 0 : XE.style) && XE.style.setProperty(EE.set.property, EE.set.value, EE.set.priority)
        }
        if (EE.remove) {
          const XE = yl(mE.rules, EE.index);
          (null == XE ? void 0 : XE.style) && XE.style.removeProperty(EE.remove.property)
        }
      }
      applyAdoptedStyleSheet(EE) {
        var mE;
        const XE = this.mirror.Qv(EE.id);
        if (!XE) return;
        null == (mE = EE.styles) || mE.forEach((EE => {
          var mE;
          let uE = null,
            OE = null;
          if (Tl(XE) ? OE = (null == (mE = XE.ownerDocument) ? void 0 : mE.defaultView) || null : "#document" === XE.nodeName && (OE = XE.defaultView), OE) try {
            uE = new OE.CSSStyleSheet, this.styleMirror.add(uE, EE.styleId), this.applyStyleSheetRule({
              source: sl.StyleSheetRule,
              adds: EE.rules
            }, uE)
          } catch (pE) {}
        }));
        let uE = 0;
        const OE = (EE, mE) => {
          const XE = mE.map((EE => this.styleMirror.getStyle(EE))).filter((EE => null !== EE));
          Tl(EE) ? EE.shadowRoot.adoptedStyleSheets = XE : "#document" === EE.nodeName && (EE.adoptedStyleSheets = XE), XE.length !== mE.length && uE < 10 && (setTimeout((() => OE(EE, mE)), 0 + 100 * uE), uE++)
        };
        OE(XE, EE.styleIds)
      }
      legacy_resolveMissingNode(EE, mE, XE, uE) {
        const {
          previousId: OE,
          nextId: pE
        } = uE, lE = OE && EE[OE], UE = pE && EE[pE];
        if (lE) {
          const {
            node: uE,
            mutation: OE
          } = lE;
          mE.insertBefore(uE, XE), delete EE[OE.node.id], delete this.legacy_missingNodeRetryMap[OE.node.id], (OE.previousId || OE.nextId) && this.legacy_resolveMissingNode(EE, mE, uE, OE)
        }
        if (UE) {
          const {
            node: uE,
            mutation: OE
          } = UE;
          mE.insertBefore(uE, XE.nextSibling), delete EE[OE.node.id], delete this.legacy_missingNodeRetryMap[OE.node.id], (OE.previousId || OE.nextId) && this.legacy_resolveMissingNode(EE, mE, uE, OE)
        }
      }
      moveAndHover(EE, mE, XE, uE, OE) {
        const pE = this.mirror.Qv(XE);
        if (!pE) return this.debugNodeNotFound(OE, XE);
        const lE = Jl(pE, this.iframe),
          UE = EE * lE.absoluteScale + lE.x,
          DE = mE * lE.absoluteScale + lE.y;
        this.mouse.style.left = `${UE}px`, this.mouse.style.top = `${DE}px`, uE || this.drawMouseTail({
          x: UE,
          y: DE
        }), this.hoverElements(pE)
      }
      drawMouseTail(EE) {
        if (!this.mouseTail) return;
        const {
          lineCap: mE,
          lineWidth: XE,
          strokeStyle: uE,
          duration: OE
        } = !0 === this.config.mouseTail ? UD : Object.assign({}, UD, this.config.mouseTail), pE = () => {
          if (!this.mouseTail) return;
          const EE = this.mouseTail.getContext("2d");
          EE && this.tailPositions.length && (EE.clearRect(0, 0, this.mouseTail.width, this.mouseTail.height), EE.beginPath(), EE.lineWidth = XE, EE.lineCap = mE, EE.strokeStyle = uE, EE.moveTo(this.tailPositions[0].x, this.tailPositions[0].y), this.tailPositions.forEach((mE => EE.lineTo(mE.x, mE.y))), EE.stroke())
        };
        this.tailPositions.push(EE), pE(), setTimeout((() => {
          this.tailPositions = this.tailPositions.filter((mE => mE !== EE)), pE()
        }), OE / this.speedService.state.context.timer.speed)
      }
      hoverElements(EE) {
        var mE;
        null == (mE = this.lastHoveredRootNode || this.iframe.contentDocument) || mE.querySelectorAll(".\\:hover").forEach((EE => {
          EE.classList.remove(":hover")
        })), this.lastHoveredRootNode = EE.getRootNode();
        let XE = EE;
        for (; XE;) XE.classList && XE.classList.add(":hover"), XE = XE.parentElement
      }
      isUserInteraction(EE) {
        return EE.type === il.IncrementalSnapshot && (EE.data.source > sl.Mutation && EE.data.source <= sl.Input)
      }
      backToNormal() {
        this.nextUserInteractionEvent = null, this.speedService.state.matches("normal") || (this.speedService.send({
          type: "BACK_TO_NORMAL"
        }), this.emitter.emit(gl.SkipEnd, {
          speed: this.speedService.state.context.normalSpeed
        }))
      }
      warnNodeNotFound(EE, mE) {
        this.warn(`Node with id '${mE}' not found. `, EE)
      }
      warnCanvasMutationFailed(EE, mE) {
        this.warn("Has error on canvas update", mE, "canvas mutation:", EE)
      }
      debugNodeNotFound(EE, mE) {
        this.debug(`Node with id '${mE}' not found. `, EE)
      }
      warn() {
        if (this.config.showWarning) {
          for (var EE = arguments.length, mE = new Array(EE), XE = 0; XE < EE; XE++) mE[XE] = arguments[XE];
          this.config.logger.warn(lD, ...mE)
        }
      }
      debug() {
        if (this.config.showDebug) {
          for (var EE = arguments.length, mE = new Array(EE), XE = 0; XE < EE; XE++) mE[XE] = arguments[XE];
          this.config.logger.log(lD, ...mE)
        }
      }
    }
    const {
      addCustomEvent: CD
    } = iU, {
      freezePage: ID
    } = iU, {
      takeFullSnapshot: cD
    } = iU
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);