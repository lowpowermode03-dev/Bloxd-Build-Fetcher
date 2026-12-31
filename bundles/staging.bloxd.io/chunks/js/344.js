/*! For license information please see emduab.344.41999726.chunk.js.LICENSE.txt */
export const id = 344;
export const ids = [344];
export const modules = {
  44824: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => MH,
      f: () => KH,
      j: () => VH,
      k: () => Ch
    });
    var EU, cU = Object.defineProperty,
      XU = (UU, pU, aU) => pU in UU ? cU(UU, pU, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: aU
      }) : UU[pU] = aU,
      dU = (UU, pU, aU) => XU(UU, "symbol" !== typeof pU ? pU + "" : pU, aU),
      HU = Object.defineProperty,
      sU = (UU, pU, aU) => pU in UU ? HU(UU, pU, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: aU
      }) : UU[pU] = aU,
      hU = (UU, pU, aU) => sU(UU, "symbol" !== typeof pU ? pU + "" : pU, aU),
      DU = (UU => (UU[UU.Document = 0] = "Document", UU[UU.DocumentType = 1] = "DocumentType", UU[UU.Element = 2] = "Element", UU[UU.Text = 3] = "Text", UU[UU.CDATA = 4] = "CDATA", UU[UU.Comment = 5] = "Comment", UU))(DU || {});
    const vU = {
        Node: ["childNodes", "parentNode", "parentElement", "textContent", "ownerDocument", "firstChild", "lastChild", "nextSibling", "previousSibling"],
        ShadowRoot: ["host", "styleSheets"],
        Element: ["shadowRoot", "querySelector", "querySelectorAll"],
        MutationObserver: []
      },
      AU = {
        Node: ["contains", "getRootNode"],
        ShadowRoot: ["getSelection"],
        Element: [],
        MutationObserver: ["constructor"]
      },
      nU = {},
      MU = {};

    function KU(UU) {
      if (nU[UU]) return nU[UU];
      const pU = globalThis[UU],
        aU = pU.prototype,
        EU = UU in vU ? vU[UU] : void 0,
        cU = Boolean(EU && EU.every((UU => {
          var pU, EU;
          return Boolean(null == (EU = null == (pU = Object.getOwnPropertyDescriptor(aU, UU)) ? void 0 : pU.get) ? void 0 : EU.toString().includes("[native code]"))
        }))),
        XU = UU in AU ? AU[UU] : void 0,
        dU = Boolean(XU && XU.every((UU => {
          var pU;
          return "function" === typeof aU[UU] && (null == (pU = aU[UU]) ? void 0 : pU.toString().includes("[native code]"))
        })));
      if (cU && dU && !globalThis.Zone) return nU[UU] = pU.prototype, pU.prototype;
      try {
        const EU = document.createElement("iframe");
        EU.style.display = "none", document.body.appendChild(EU);
        const cU = EU.contentWindow;
        if (!cU) return pU.prototype;
        const XU = cU[UU].prototype;
        if (!XU) return EU.remove(), aU;
        const dU = navigator.userAgent;
        return dU.includes("Safari") && !dU.includes("Chrome") ? (EU.classList.add("rr-block"), EU.setAttribute("__rrwebUntaintedMutationObserver", ""), MU[UU] = () => EU.remove()) : EU.remove(), nU[UU] = XU
      } catch {
        return aU
      }
    }
    const VU = {};

    function bU(UU, pU, aU) {
      var EU, cU;
      const XU = null == (EU = VU[UU]) ? void 0 : EU[aU];
      if (XU) return XU.call(pU);
      const dU = KU(UU),
        HU = null == (cU = Object.getOwnPropertyDescriptor(dU, aU)) ? void 0 : cU.get;
      return HU ? ((VU[UU] || (VU[UU] = {}))[aU] = HU, HU.call(pU)) : pU[aU]
    }
    const CU = {};

    function rU(UU, pU, aU) {
      const EU = `${UU}.${String(aU)}`;
      if (CU[EU]) return CU[EU].bind(pU);
      const cU = KU(UU)[aU];
      return "function" !== typeof cU ? pU[aU] : (CU[EU] = cU, cU.bind(pU))
    }
    let TU = Date.now;
    /[1-9][0-9]{12}/.test(Date.now().toString()) || (TU = () => (new Date).getTime());
    const fU = {
      ownerDocument: function(UU) {
        return bU("Node", UU, "ownerDocument")
      },
      childNodes: function(UU) {
        return bU("Node", UU, "childNodes")
      },
      parentNode: function(UU) {
        return bU("Node", UU, "parentNode")
      },
      parentElement: function(UU) {
        return bU("Node", UU, "parentElement")
      },
      textContent: function(UU) {
        return bU("Node", UU, "textContent")
      },
      firstChild: function(UU) {
        return bU("Node", UU, "firstChild")
      },
      lastChild: function(UU) {
        return bU("Node", UU, "lastChild")
      },
      nextSibling: function(UU) {
        return bU("Node", UU, "nextSibling")
      },
      previousSibling: function(UU) {
        return bU("Node", UU, "previousSibling")
      },
      contains: function(UU, pU) {
        return rU("Node", UU, "contains")(pU)
      },
      getRootNode: function(UU) {
        return rU("Node", UU, "getRootNode")()
      },
      host: function(UU) {
        return UU && "host" in UU ? bU("ShadowRoot", UU, "host") : null
      },
      styleSheets: function(UU) {
        return UU.styleSheets
      },
      shadowRoot: function(UU) {
        return UU && "shadowRoot" in UU ? bU("Element", UU, "shadowRoot") : null
      },
      querySelector: function(UU, pU) {
        return bU("Element", UU, "querySelector")(pU)
      },
      querySelectorAll: function(UU, pU) {
        return bU("Element", UU, "querySelectorAll")(pU)
      },
      nowTimestamp: TU,
      mutationObserverCtor: function() {
        return [KU("MutationObserver").constructor, MU.MutationObserver ?? (() => {})]
      },
      patch: function(UU, pU, aU) {
        try {
          if (!(pU in UU)) return () => {};
          const EU = UU[pU],
            cU = aU(EU);
          return "function" === typeof cU && (cU.prototype = cU.prototype || {}, Object.defineProperties(cU, {
            __rrweb_original__: {
              enumerable: !1,
              value: EU
            }
          })), UU[pU] = cU, () => {
            UU[pU] = EU
          }
        } catch {
          return () => {}
        }
      }
    };

    function WU(UU) {
      return UU.nodeType === UU.ELEMENT_NODE
    }

    function qU(UU) {
      const pU = UU && "host" in UU && "mode" in UU && fU.host(UU) || null;
      return Boolean(pU && "shadowRoot" in pU && fU.shadowRoot(pU) === UU)
    }

    function lU(UU) {
      return "[object ShadowRoot]" === Object.prototype.toString.call(UU)
    }

    function RU(UU) {
      const {
        cssText: pU
      } = UU;
      if (pU.split('"').length < 3) return pU;
      const aU = ["@import", `url(${JSON.stringify(UU.href)})`];
      return "" === UU.layerName ? aU.push("layer") : UU.layerName && aU.push(`layer(${UU.layerName})`), UU.supportsText && aU.push(`supports(${UU.supportsText})`), UU.media.length && aU.push(UU.media.mediaText), aU.join(" ") + ";"
    }

    function FU(UU) {
      try {
        const aU = UU.rules || UU.cssRules;
        if (!aU) return null;
        let EU = UU.href;
        !EU && UU.ownerNode && (EU = UU.ownerNode.baseURI);
        const cU = Array.from(aU, (UU => PU(UU, EU))).join("");
        return (pU = cU).includes(" background-clip: text;") && !pU.includes(" -webkit-background-clip: text;") && (pU = pU.replace(/\sbackground-clip:\s*text;/g, " -webkit-background-clip: text; background-clip: text;")), pU
      } catch (aU) {
        return null
      }
      var pU
    }

    function PU(UU, pU) {
      if (ZU(UU)) {
        let pU;
        try {
          pU = FU(UU.styleSheet) || RU(UU)
        } catch (aU) {
          pU = UU.cssText
        }
        return UU.styleSheet.href ? JU(pU, UU.styleSheet.href) : pU
      } {
        let aU = UU.cssText;
        return xU(UU) && UU.selectorText.includes(":") && (aU = IU(aU)), pU ? JU(aU, pU) : aU
      }
    }

    function IU(UU) {
      return UU.replace(/(\[(?:[\w-]+)[^\\])(:(?:[\w-]+)\])/gm, "$1\\$2")
    }

    function ZU(UU) {
      return "styleSheet" in UU
    }

    function xU(UU) {
      return "selectorText" in UU
    }
    class zU {
      constructor() {
        hU(this, "idNodeMap", new Map), hU(this, "nodeMetaMap", new WeakMap)
      }
      getId(UU) {
        var pU;
        if (!UU) return -1;
        return (null == (pU = this.getMeta(UU)) ? void 0 : pU.id) ?? -1
      }
      getNode(UU) {
        return this.idNodeMap.get(UU) || null
      }
      getIds() {
        return Array.from(this.idNodeMap.keys())
      }
      getMeta(UU) {
        return this.nodeMetaMap.get(UU) || null
      }
      removeNodeFromMap(UU) {
        const pU = this.getId(UU);
        this.idNodeMap.delete(pU), UU.childNodes && UU.childNodes.forEach((UU => this.removeNodeFromMap(UU)))
      }
      has(UU) {
        return this.idNodeMap.has(UU)
      }
      hasNode(UU) {
        return this.nodeMetaMap.has(UU)
      }
      add(UU, pU) {
        const aU = pU.id;
        this.idNodeMap.set(aU, UU), this.nodeMetaMap.set(UU, pU)
      }
      replace(UU, pU) {
        const aU = this.getNode(UU);
        if (aU) {
          const UU = this.nodeMetaMap.get(aU);
          UU && this.nodeMetaMap.set(pU, UU)
        }
        this.idNodeMap.set(UU, pU)
      }
      reset() {
        this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
      }
    }

    function BU() {
      return new zU
    }

    function uU(UU) {
      let {
        element: pU,
        maskInputOptions: aU,
        tagName: EU,
        type: cU,
        value: XU,
        maskInputFn: dU
      } = UU, HU = XU || "";
      const sU = cU && YU(cU);
      return (aU[EU.toLowerCase()] || sU && aU[sU]) && (HU = dU ? dU(HU, pU) : "*".repeat(HU.length)), HU
    }

    function YU(UU) {
      return UU.toLowerCase()
    }
    const NU = "__rrweb_original__";

    function LU(UU) {
      const pU = UU.getContext("2d");
      if (!pU) return !0;
      for (let aU = 0; aU < UU.width; aU += 50)
        for (let EU = 0; EU < UU.height; EU += 50) {
          const cU = pU.getImageData,
            XU = NU in cU ? cU[NU] : cU;
          if (new Uint32Array(XU.call(pU, aU, EU, Math.min(50, UU.width - aU), Math.min(50, UU.height - EU)).data.buffer).some((UU => 0 !== UU))) return !1
        }
      return !0
    }

    function GU(UU) {
      const pU = UU.type;
      return UU.hasAttribute("data-rr-is-password") ? "password" : pU ? YU(pU) : null
    }

    function SU(UU, pU) {
      let aU;
      try {
        aU = new URL(UU, pU ?? window.location.href)
      } catch (cU) {
        return null
      }
      const EU = aU.pathname.match(/\.([0-9a-z]+)(?:$)/i);
      return (null == EU ? void 0 : EU[1]) ?? null
    }

    function iU(UU) {
      let pU = "";
      return pU = UU.indexOf("//") > -1 ? UU.split("/").slice(0, 3).join("/") : UU.split("/")[0], pU = pU.split("?")[0], pU
    }
    const jU = /url\((?:(')([^']*)'|(")(.*?)"|([^)]*))\)/gm,
      eU = /^(?:[a-z+]+:)?\/\//i,
      QU = /^www\..*/i,
      tU = /^(data:)([^,]*),(.*)/i;

    function JU(UU, pU) {
      return (UU || "").replace(jU, ((UU, aU, EU, cU, XU, dU) => {
        const HU = EU || XU || dU,
          sU = aU || cU || "";
        if (!HU) return UU;
        if (eU.test(HU) || QU.test(HU)) return `url(${sU}${HU}${sU})`;
        if (tU.test(HU)) return `url(${sU}${HU}${sU})`;
        if ("/" === HU[0]) return `url(${sU}${iU(pU)+HU}${sU})`;
        const hU = HU.split("#")[0],
          DU = HU.substring(hU.length),
          vU = pU.split("#")[0].split("/"),
          AU = hU.split("/");
        vU.pop();
        for (const pU of AU) "." !== pU && (".." === pU ? vU.pop() : vU.push(pU));
        return `url(${sU}${vU.join("/")}${DU}${sU})`
      }))
    }
    const yU = "(?:/\\*[^*]*\\*/)|[\\s;]",
      kU = new RegExp(`${yU}|\\b(0)px?`, "g"),
      oU = new RegExp(yU, "g");

    function gU(UU) {
      return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? UU.replace(oU, "") : UU.replace(kU, "$1")
    }

    function mU(UU, pU) {
      let aU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const EU = Array.from(pU.childNodes),
        cU = [];
      let XU = 0;
      if (EU.length > 1 && UU && "string" === typeof UU) {
        let pU = gU(UU, aU);
        const dU = pU.length / UU.length;
        for (let HU = 1; HU < EU.length; HU++)
          if (EU[HU].textContent && "string" === typeof EU[HU].textContent) {
            const sU = gU(EU[HU].textContent, aU),
              hU = 100;
            let DU = 3;
            for (; DU < sU.length && (sU[DU].match(/[a-zA-Z0-9]/) || -1 !== sU.indexOf(sU.substring(0, DU), 1)); DU++);
            for (; DU < sU.length; DU++) {
              let vU = sU.substring(0, DU),
                AU = pU.split(vU),
                nU = -1;
              if (2 === AU.length) nU = AU[0].length;
              else if (AU.length > 2 && "" === AU[0] && "" !== EU[HU - 1].textContent) nU = pU.indexOf(vU, 1);
              else if (1 === AU.length) {
                if (vU = vU.substring(0, vU.length - 1), AU = pU.split(vU), AU.length <= 1) return cU.push(UU), cU;
                DU = hU + 1
              } else DU === sU.length - 1 && (nU = pU.indexOf(vU));
              if (AU.length >= 2 && DU > hU) {
                const UU = EU[HU - 1].textContent;
                if (UU && "string" === typeof UU) {
                  const aU = gU(UU).length;
                  nU = pU.indexOf(vU, aU)
                } - 1 === nU && (nU = AU[0].length)
              }
              if (-1 !== nU) {
                let HU = Math.floor(nU / dU);
                for (; HU > 0 && HU < UU.length;) {
                  if (XU += 1, XU > 50 * EU.length) return cU.push(UU), cU;
                  const sU = gU(UU.substring(0, HU), aU);
                  if (sU.length === nU) {
                    cU.push(UU.substring(0, HU)), UU = UU.substring(HU), pU = pU.substring(nU);
                    break
                  }
                  sU.length < nU ? HU += Math.max(1, Math.floor((nU - sU.length) / dU)) : HU -= Math.max(1, Math.floor((sU.length - nU) * dU))
                }
                break
              }
            }
          }
      }
      return cU.push(UU), cU
    }

    function wU(UU, pU) {
      return mU(UU, pU).join("/* rr_split */")
    }
    let OU = 1;
    const Up = new RegExp("[^a-z0-9-_:]");

    function pp() {
      return OU++
    }

    function ap(UU) {
      if (UU instanceof HTMLFormElement) return "form";
      const pU = YU(UU.tagName);
      return Up.test(pU) ? "div" : pU
    }
    let Ep, cp;
    const Xp = /^[^ \t\n\r\u000c]+/,
      dp = /^[, \t\n\r\u000c]+/;

    function Hp(UU, pU) {
      if ("" === pU.trim()) return pU;
      let aU = 0;

      function EU(UU) {
        let EU;
        const cU = UU.exec(pU.substring(aU));
        return cU ? (EU = cU[0], aU += EU.length, EU) : ""
      }
      const cU = [];
      for (; EU(dp), !(aU >= pU.length);) {
        let XU = EU(Xp);
        if ("," === XU.slice(-1)) XU = hp(UU, XU.substring(0, XU.length - 1)), cU.push(XU);
        else {
          let EU = "";
          XU = hp(UU, XU);
          let dU = !1;
          for (;;) {
            const UU = pU.charAt(aU);
            if ("" === UU) {
              cU.push((XU + EU).trim());
              break
            }
            if (dU) ")" === UU && (dU = !1);
            else {
              if ("," === UU) {
                aU += 1, cU.push((XU + EU).trim());
                break
              }
              "(" === UU && (dU = !0)
            }
            EU += UU, aU += 1
          }
        }
      }
      return cU.join(", ")
    }
    const sp = new WeakMap;

    function hp(UU, pU) {
      return pU && "" !== pU.trim() ? Dp(UU, pU) : pU
    }

    function Dp(UU, pU) {
      let aU = sp.get(UU);
      if (aU || (aU = UU.createElement("a"), sp.set(UU, aU)), pU) {
        if (pU.startsWith("blob:") || pU.startsWith("data:")) return pU
      } else pU = "";
      return aU.setAttribute("href", pU), aU.href
    }

    function vp(UU, pU, aU, EU) {
      return EU ? "src" === aU || "href" === aU && ("use" !== pU || "#" !== EU[0]) || "xlink:href" === aU && "#" !== EU[0] || "background" === aU && ["table", "td", "th"].includes(pU) ? hp(UU, EU) : "srcset" === aU ? Hp(UU, EU) : "style" === aU ? JU(EU, Dp(UU)) : "object" === pU && "data" === aU ? hp(UU, EU) : EU : EU
    }

    function Ap(UU, pU, aU) {
      return ["video", "audio"].includes(UU) && "autoplay" === YU(pU)
    }

    function np(UU, pU, aU) {
      try {
        if ("string" === typeof pU) {
          if (UU.classList.contains(pU)) return !0
        } else
          for (let aU = UU.classList.length; aU--;) {
            const EU = UU.classList[aU];
            if (pU.test(EU)) return !0
          }
        if (aU) return UU.matches(aU)
      } catch (EU) {}
      return !1
    }

    function Mp(UU, pU, aU) {
      if (!UU) return !1;
      if (UU.nodeType !== UU.ELEMENT_NODE) return !!aU && Mp(fU.parentNode(UU), pU, aU);
      for (let EU = UU.classList.length; EU--;) {
        const aU = UU.classList[EU];
        if (pU.test(aU)) return !0
      }
      return !!aU && Mp(fU.parentNode(UU), pU, aU)
    }

    function Kp(UU, pU, aU, EU) {
      let cU;
      if (WU(UU)) {
        if (cU = UU, !fU.childNodes(cU).length) return !1
      } else {
        if (null === fU.parentElement(UU)) return !1;
        cU = fU.parentElement(UU)
      }
      try {
        if ("string" === typeof pU) {
          if (EU) {
            if (cU.closest(`.${pU}`)) return !0
          } else if (cU.classList.contains(pU)) return !0
        } else if (Mp(cU, pU, EU)) return !0;
        if (aU)
          if (EU) {
            if (cU.closest(aU)) return !0
          } else if (cU.matches(aU)) return !0
      } catch (XU) {}
      return !1
    }

    function Vp(UU, pU, aU) {
      const EU = UU.contentWindow;
      if (!EU) return;
      let cU, XU = !1;
      try {
        cU = EU.document.readyState
      } catch (HU) {
        return
      }
      if ("complete" !== cU) {
        const EU = setTimeout((() => {
          XU || (pU(), XU = !0)
        }), aU);
        return void UU.addEventListener("load", (() => {
          clearTimeout(EU), XU = !0, pU()
        }))
      }
      const dU = "about:blank";
      if (EU.location.href !== dU || UU.src === dU || "" === UU.src) return setTimeout(pU, 0), UU.addEventListener("load", pU);
      UU.addEventListener("load", pU)
    }

    function bp(UU, pU, aU) {
      let EU, cU = !1;
      try {
        EU = UU.sheet
      } catch (dU) {
        return
      }
      if (EU) return;
      const XU = setTimeout((() => {
        cU || (pU(), cU = !0)
      }), aU);
      UU.addEventListener("load", (() => {
        clearTimeout(XU), cU = !0, pU()
      }))
    }

    function Cp(UU, pU) {
      const {
        doc: aU,
        mirror: EU,
        blockClass: cU,
        blockSelector: XU,
        needsMask: dU,
        inlineStylesheet: HU,
        maskInputOptions: sU = {},
        maskTextFn: hU,
        maskInputFn: vU,
        dataURLOptions: AU = {},
        inlineImages: nU,
        recordCanvas: MU,
        keepIframeSrcFn: KU,
        newlyAddedElement: VU = !1,
        cssCaptured: bU = !1
      } = pU, CU = rp(aU, EU);
      switch (UU.nodeType) {
        case UU.DOCUMENT_NODE:
          return "CSS1Compat" !== UU.compatMode ? {
            type: DU.Document,
            childNodes: [],
            compatMode: UU.compatMode
          } : {
            type: DU.Document,
            childNodes: []
          };
        case UU.DOCUMENT_TYPE_NODE:
          return {
            type: DU.DocumentType, name: UU.name, publicId: UU.publicId, systemId: UU.systemId, rootId: CU
          };
        case UU.ELEMENT_NODE:
          return fp(UU, {
            doc: aU,
            blockClass: cU,
            blockSelector: XU,
            inlineStylesheet: HU,
            maskInputOptions: sU,
            maskInputFn: vU,
            dataURLOptions: AU,
            inlineImages: nU,
            recordCanvas: MU,
            keepIframeSrcFn: KU,
            newlyAddedElement: VU,
            rootId: CU
          });
        case UU.TEXT_NODE:
          return Tp(UU, {
            doc: aU,
            needsMask: dU,
            maskTextFn: hU,
            rootId: CU,
            cssCaptured: bU
          });
        case UU.CDATA_SECTION_NODE:
          return {
            type: DU.CDATA, textContent: "", rootId: CU
          };
        case UU.COMMENT_NODE:
          return {
            type: DU.Comment, textContent: fU.textContent(UU) || "", rootId: CU
          };
        default:
          return !1
      }
    }

    function rp(UU, pU) {
      if (!pU.hasNode(UU)) return;
      const aU = pU.getId(UU);
      return 1 === aU ? void 0 : aU
    }

    function Tp(UU, pU) {
      const {
        needsMask: aU,
        maskTextFn: EU,
        rootId: cU,
        cssCaptured: XU
      } = pU, dU = fU.parentNode(UU), HU = dU && dU.tagName;
      let sU = "";
      const hU = "STYLE" === HU || void 0,
        vU = "SCRIPT" === HU || void 0;
      return vU ? sU = "SCRIPT_PLACEHOLDER" : XU || (sU = fU.textContent(UU), hU && sU && (sU = JU(sU, Dp(pU.doc)))), !hU && !vU && sU && aU && (sU = EU ? EU(sU, fU.parentElement(UU)) : sU.replace(/[\S]/g, "*")), {
        type: DU.Text,
        textContent: sU || "",
        rootId: cU
      }
    }

    function fp(UU, pU) {
      const {
        doc: aU,
        blockClass: EU,
        blockSelector: cU,
        inlineStylesheet: XU,
        maskInputOptions: dU = {},
        maskInputFn: HU,
        dataURLOptions: sU = {},
        inlineImages: hU,
        recordCanvas: vU,
        keepIframeSrcFn: AU,
        newlyAddedElement: nU = !1,
        rootId: MU
      } = pU, KU = np(UU, EU, cU), VU = ap(UU);
      let bU = {};
      const CU = UU.attributes.length;
      for (let DU = 0; DU < CU; DU++) {
        const pU = UU.attributes[DU];
        Ap(VU, pU.name, pU.value) || (bU[pU.name] = vp(aU, VU, YU(pU.name), pU.value))
      }
      if ("link" === VU && XU) {
        const pU = Array.from(aU.styleSheets).find((pU => pU.href === UU.href));
        let EU = null;
        pU && (EU = FU(pU)), EU && (delete bU.rel, delete bU.href, bU._cssText = EU)
      }
      if ("style" === VU && UU.sheet) {
        let pU = FU(UU.sheet);
        pU && (UU.childNodes.length > 1 && (pU = wU(pU, UU)), bU._cssText = pU)
      }
      if (["input", "textarea", "select"].includes(VU)) {
        const pU = UU.value,
          aU = UU.checked;
        "radio" !== bU.type && "checkbox" !== bU.type && "submit" !== bU.type && "button" !== bU.type && pU ? bU.value = uU({
          element: UU,
          type: GU(UU),
          tagName: VU,
          value: pU,
          maskInputOptions: dU,
          maskInputFn: HU
        }) : aU && (bU.checked = aU)
      }
      if ("option" === VU && (UU.selected && !dU.select ? bU.selected = !0 : delete bU.selected), "dialog" === VU && UU.open && (bU.rr_open_mode = UU.matches("dialog:modal") ? "modal" : "non-modal"), "canvas" === VU && vU)
        if ("2d" === UU.__context) LU(UU) || (bU.rr_dataURL = UU.toDataURL(sU.type, sU.quality));
        else if (!("__context" in UU)) {
        const pU = UU.toDataURL(sU.type, sU.quality),
          EU = aU.createElement("canvas");
        EU.width = UU.width, EU.height = UU.height;
        pU !== EU.toDataURL(sU.type, sU.quality) && (bU.rr_dataURL = pU)
      }
      if ("img" === VU && hU) {
        Ep || (Ep = aU.createElement("canvas"), cp = Ep.getContext("2d"));
        const pU = UU,
          EU = pU.currentSrc || pU.getAttribute("src") || "<unknown-src>",
          cU = pU.crossOrigin,
          XU = () => {
            pU.removeEventListener("load", XU);
            try {
              Ep.width = pU.naturalWidth, Ep.height = pU.naturalHeight, cp.drawImage(pU, 0, 0), bU.rr_dataURL = Ep.toDataURL(sU.type, sU.quality)
            } catch (UU) {
              if ("anonymous" !== pU.crossOrigin) return pU.crossOrigin = "anonymous", void(pU.complete && 0 !== pU.naturalWidth ? XU() : pU.addEventListener("load", XU));
              console.warn(`Cannot inline img src=${EU}! Error: ${UU}`)
            }
            "anonymous" === pU.crossOrigin && (cU ? bU.crossOrigin = cU : pU.removeAttribute("crossorigin"))
          };
        pU.complete && 0 !== pU.naturalWidth ? XU() : pU.addEventListener("load", XU)
      }
      if (["audio", "video"].includes(VU)) {
        const pU = bU;
        pU.rr_mediaState = UU.paused ? "paused" : "played", pU.rr_mediaCurrentTime = UU.currentTime, pU.rr_mediaPlaybackRate = UU.playbackRate, pU.rr_mediaMuted = UU.muted, pU.rr_mediaLoop = UU.loop, pU.rr_mediaVolume = UU.volume
      }
      if (nU || (UU.scrollLeft && (bU.rr_scrollLeft = UU.scrollLeft), UU.scrollTop && (bU.rr_scrollTop = UU.scrollTop)), KU) {
        const {
          width: pU,
          height: aU
        } = UU.getBoundingClientRect();
        bU = {
          class: bU.class,
          rr_width: `${pU}px`,
          rr_height: `${aU}px`
        }
      }
      let rU;
      "iframe" !== VU || AU(bU.src) || (UU.contentDocument || (bU.rr_src = bU.src), delete bU.src);
      try {
        customElements.get(VU) && (rU = !0)
      } catch (fU) {}
      return {
        type: DU.Element,
        tagName: VU,
        attributes: bU,
        childNodes: [],
        isSVG: (TU = UU, Boolean("svg" === TU.tagName || TU.ownerSVGElement) || void 0),
        needBlock: KU,
        rootId: MU,
        isCustom: rU
      };
      var TU
    }

    function Wp(UU) {
      return void 0 === UU || null === UU ? "" : UU.toLowerCase()
    }

    function qp(UU) {
      return !0 === UU || "all" === UU ? {
        script: !0,
        comment: !0,
        headFavicon: !0,
        headWhitespace: !0,
        headMetaSocial: !0,
        headMetaRobots: !0,
        headMetaHttpEquiv: !0,
        headMetaVerification: !0,
        headMetaAuthorship: "all" === UU,
        headMetaDescKeywords: "all" === UU,
        headTitleMutations: "all" === UU
      } : UU || {}
    }

    function lp(UU, pU) {
      if (pU.comment && UU.type === DU.Comment) return !0;
      if (UU.type === DU.Element) {
        if (pU.script && ("script" === UU.tagName || "link" === UU.tagName && ("preload" === UU.attributes.rel && "script" === UU.attributes.as || "modulepreload" === UU.attributes.rel) || "link" === UU.tagName && "prefetch" === UU.attributes.rel && "string" === typeof UU.attributes.href && "js" === SU(UU.attributes.href))) return !0;
        if (pU.headFavicon && ("link" === UU.tagName && "shortcut icon" === UU.attributes.rel || "meta" === UU.tagName && (Wp(UU.attributes.name).match(/^msapplication-tile(image|color)$/) || "application-name" === Wp(UU.attributes.name) || "icon" === Wp(UU.attributes.rel) || "apple-touch-icon" === Wp(UU.attributes.rel) || "shortcut icon" === Wp(UU.attributes.rel)))) return !0;
        if ("meta" === UU.tagName) {
          if (pU.headMetaDescKeywords && Wp(UU.attributes.name).match(/^description|keywords$/)) return !0;
          if (pU.headMetaSocial && (Wp(UU.attributes.property).match(/^(og|twitter|fb):/) || Wp(UU.attributes.name).match(/^(og|twitter):/) || "pinterest" === Wp(UU.attributes.name))) return !0;
          if (pU.headMetaRobots && ("robots" === Wp(UU.attributes.name) || "googlebot" === Wp(UU.attributes.name) || "bingbot" === Wp(UU.attributes.name))) return !0;
          if (pU.headMetaHttpEquiv && void 0 !== UU.attributes["http-equiv"]) return !0;
          if (pU.headMetaAuthorship && ("author" === Wp(UU.attributes.name) || "generator" === Wp(UU.attributes.name) || "framework" === Wp(UU.attributes.name) || "publisher" === Wp(UU.attributes.name) || "progid" === Wp(UU.attributes.name) || Wp(UU.attributes.property).match(/^article:/) || Wp(UU.attributes.property).match(/^product:/))) return !0;
          if (pU.headMetaVerification && ("google-site-verification" === Wp(UU.attributes.name) || "yandex-verification" === Wp(UU.attributes.name) || "csrf-token" === Wp(UU.attributes.name) || "p:domain_verify" === Wp(UU.attributes.name) || "verify-v1" === Wp(UU.attributes.name) || "verification" === Wp(UU.attributes.name) || "shopify-checkout-api-token" === Wp(UU.attributes.name))) return !0
        }
      }
      return !1
    }

    function Rp(UU, pU) {
      const {
        doc: aU,
        mirror: EU,
        blockClass: cU,
        blockSelector: XU,
        maskTextClass: dU,
        maskTextSelector: HU,
        skipChild: sU = !1,
        inlineStylesheet: hU = !0,
        maskInputOptions: vU = {},
        maskTextFn: AU,
        maskInputFn: nU,
        slimDOMOptions: MU,
        dataURLOptions: KU = {},
        inlineImages: VU = !1,
        recordCanvas: bU = !1,
        onSerialize: CU,
        onIframeLoad: rU,
        iframeLoadTimeout: TU = 5e3,
        onStylesheetLoad: RU,
        stylesheetLoadTimeout: FU = 5e3,
        keepIframeSrcFn: PU = () => !1,
        newlyAddedElement: IU = !1,
        cssCaptured: ZU = !1
      } = pU;
      let {
        needsMask: xU
      } = pU, {
        preserveWhiteSpace: zU = !0
      } = pU;
      if (!xU) {
        xU = Kp(UU, dU, HU, void 0 === xU)
      }
      const BU = Cp(UU, {
        doc: aU,
        mirror: EU,
        blockClass: cU,
        blockSelector: XU,
        needsMask: xU,
        inlineStylesheet: hU,
        maskInputOptions: vU,
        maskTextFn: AU,
        maskInputFn: nU,
        dataURLOptions: KU,
        inlineImages: VU,
        recordCanvas: bU,
        keepIframeSrcFn: PU,
        newlyAddedElement: IU,
        cssCaptured: ZU
      });
      if (!BU) return console.warn(UU, "not serialized"), null;
      let uU;
      uU = EU.hasNode(UU) ? EU.getId(UU) : lp(BU, MU) || !zU && BU.type === DU.Text && !BU.textContent.replace(/^\s+|\s+$/gm, "").length ? -2 : pp();
      const YU = Object.assign(BU, {
        id: uU
      });
      if (EU.add(UU, YU), -2 === uU) return null;
      CU && CU(UU);
      let NU = !sU;
      if (YU.type === DU.Element) {
        NU = NU && !YU.needBlock, delete YU.needBlock;
        const pU = fU.shadowRoot(UU);
        pU && lU(pU) && (YU.isShadowHost = !0)
      }
      if ((YU.type === DU.Document || YU.type === DU.Element) && NU) {
        MU.headWhitespace && YU.type === DU.Element && "head" === YU.tagName && (zU = !1);
        const pU = {
          doc: aU,
          mirror: EU,
          blockClass: cU,
          blockSelector: XU,
          needsMask: xU,
          maskTextClass: dU,
          maskTextSelector: HU,
          skipChild: sU,
          inlineStylesheet: hU,
          maskInputOptions: vU,
          maskTextFn: AU,
          maskInputFn: nU,
          slimDOMOptions: MU,
          dataURLOptions: KU,
          inlineImages: VU,
          recordCanvas: bU,
          preserveWhiteSpace: zU,
          onSerialize: CU,
          onIframeLoad: rU,
          iframeLoadTimeout: TU,
          onStylesheetLoad: RU,
          stylesheetLoadTimeout: FU,
          keepIframeSrcFn: PU,
          cssCaptured: !1
        };
        if (YU.type === DU.Element && "textarea" === YU.tagName && void 0 !== YU.attributes.value);
        else {
          YU.type === DU.Element && void 0 !== YU.attributes._cssText && "string" === typeof YU.attributes._cssText && (pU.cssCaptured = !0);
          for (const aU of Array.from(fU.childNodes(UU))) {
            const UU = Rp(aU, pU);
            UU && YU.childNodes.push(UU)
          }
        }
        let qU = null;
        if (WU(UU) && (qU = fU.shadowRoot(UU)))
          for (const UU of Array.from(fU.childNodes(qU))) {
            const aU = Rp(UU, pU);
            aU && (lU(qU) && (aU.isShadow = !0), YU.childNodes.push(aU))
          }
      }
      const LU = fU.parentNode(UU);
      return LU && qU(LU) && lU(LU) && (YU.isShadow = !0), YU.type === DU.Element && "iframe" === YU.tagName && Vp(UU, (() => {
        const pU = UU.contentDocument;
        if (pU && rU) {
          const aU = Rp(pU, {
            doc: pU,
            mirror: EU,
            blockClass: cU,
            blockSelector: XU,
            needsMask: xU,
            maskTextClass: dU,
            maskTextSelector: HU,
            skipChild: !1,
            inlineStylesheet: hU,
            maskInputOptions: vU,
            maskTextFn: AU,
            maskInputFn: nU,
            slimDOMOptions: MU,
            dataURLOptions: KU,
            inlineImages: VU,
            recordCanvas: bU,
            preserveWhiteSpace: zU,
            onSerialize: CU,
            onIframeLoad: rU,
            iframeLoadTimeout: TU,
            onStylesheetLoad: RU,
            stylesheetLoadTimeout: FU,
            keepIframeSrcFn: PU
          });
          aU && rU(UU, aU)
        }
      }), TU), YU.type === DU.Element && "link" === YU.tagName && "string" === typeof YU.attributes.rel && ("stylesheet" === YU.attributes.rel || "preload" === YU.attributes.rel && "string" === typeof YU.attributes.href && "css" === SU(YU.attributes.href)) && bp(UU, (() => {
        if (RU) {
          const pU = Rp(UU, {
            doc: aU,
            mirror: EU,
            blockClass: cU,
            blockSelector: XU,
            needsMask: xU,
            maskTextClass: dU,
            maskTextSelector: HU,
            skipChild: !1,
            inlineStylesheet: hU,
            maskInputOptions: vU,
            maskTextFn: AU,
            maskInputFn: nU,
            slimDOMOptions: MU,
            dataURLOptions: KU,
            inlineImages: VU,
            recordCanvas: bU,
            preserveWhiteSpace: zU,
            onSerialize: CU,
            onIframeLoad: rU,
            iframeLoadTimeout: TU,
            onStylesheetLoad: RU,
            stylesheetLoadTimeout: FU,
            keepIframeSrcFn: PU
          });
          pU && RU(UU, pU)
        }
      }), FU), YU
    }

    function Fp(UU, pU) {
      const {
        mirror: aU = new zU,
        blockClass: EU = "rr-block",
        blockSelector: cU = null,
        maskTextClass: XU = "rr-mask",
        maskTextSelector: dU = null,
        inlineStylesheet: HU = !0,
        inlineImages: sU = !1,
        recordCanvas: hU = !1,
        maskAllInputs: DU = !1,
        maskTextFn: vU,
        maskInputFn: AU,
        slimDOM: nU = !1,
        dataURLOptions: MU,
        preserveWhiteSpace: KU,
        onSerialize: VU,
        onIframeLoad: bU,
        iframeLoadTimeout: CU,
        onStylesheetLoad: rU,
        stylesheetLoadTimeout: TU,
        keepIframeSrcFn: fU = () => !1
      } = pU;
      return Rp(UU, {
        doc: UU,
        mirror: aU,
        blockClass: EU,
        blockSelector: cU,
        maskTextClass: XU,
        maskTextSelector: dU,
        skipChild: !1,
        inlineStylesheet: HU,
        maskInputOptions: !0 === DU ? {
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
        } : !1 === DU ? {
          password: !0
        } : DU,
        maskTextFn: vU,
        maskInputFn: AU,
        slimDOMOptions: qp(nU),
        dataURLOptions: MU,
        inlineImages: sU,
        recordCanvas: hU,
        preserveWhiteSpace: KU,
        onSerialize: VU,
        onIframeLoad: bU,
        iframeLoadTimeout: CU,
        onStylesheetLoad: rU,
        stylesheetLoadTimeout: TU,
        keepIframeSrcFn: fU,
        newlyAddedElement: !1
      })
    }
    const Pp = new RegExp(/(max|min)-device-(width|height)/.source, "g"),
      Ip = {
        postcssPlugin: "postcss-custom-selectors",
        prepare: () => ({
          postcssPlugin: "postcss-custom-selectors",
          AtRule: function(UU) {
            UU.params.match(Pp) && (UU.params = UU.params.replace(Pp, "$1-$2"))
          }
        })
      },
      Zp = {
        postcssPlugin: "postcss-hover-classes",
        prepare: function() {
          const UU = [];
          return {
            Rule: function(pU) {
              -1 === UU.indexOf(pU) && (UU.push(pU), pU.selectors.forEach((function(UU) {
                UU.includes(":hover") && (pU.selector += ",\n" + UU.replace(/:hover/g, ".\\:hover"))
              })))
            }
          }
        }
      };

    function xp(UU) {
      return UU && UU.__esModule && Object.prototype.hasOwnProperty.call(UU, "default") ? UU.default : UU
    }

    function zp(UU) {
      if (UU.__esModule) return UU;
      var pU = UU.default;
      if ("function" == typeof pU) {
        var aU = function UU() {
          return this instanceof UU ? Reflect.construct(pU, arguments, this.constructor) : pU.apply(this, arguments)
        };
        aU.prototype = pU.prototype
      } else aU = {};
      return Object.defineProperty(aU, "__esModule", {
        value: !0
      }), Object.keys(UU).forEach((function(pU) {
        var EU = Object.getOwnPropertyDescriptor(UU, pU);
        Object.defineProperty(aU, pU, EU.get ? EU : {
          enumerable: !0,
          get: function() {
            return UU[pU]
          }
        })
      })), aU
    }
    var Bp, Yp = {
      exports: {}
    };

    function Np() {
      if (Bp) return Yp.exports;
      Bp = 1;
      var UU = String,
        pU = function() {
          return {
            isColorSupported: !1,
            reset: UU,
            bold: UU,
            dim: UU,
            italic: UU,
            underline: UU,
            inverse: UU,
            hidden: UU,
            strikethrough: UU,
            black: UU,
            red: UU,
            green: UU,
            yellow: UU,
            blue: UU,
            magenta: UU,
            cyan: UU,
            white: UU,
            gray: UU,
            bgBlack: UU,
            bgRed: UU,
            bgGreen: UU,
            bgYellow: UU,
            bgBlue: UU,
            bgMagenta: UU,
            bgCyan: UU,
            bgWhite: UU
          }
        };
      return Yp.exports = pU(), Yp.exports.createColors = pU, Yp.exports
    }
    const Lp = zp(Object.freeze(Object.defineProperty({
      __proto__: null,
      default: {}
    }, Symbol.toStringTag, {
      value: "Module"
    })));
    var Gp, Sp;

    function ip() {
      if (Sp) return Gp;
      Sp = 1;
      let UU = Np(),
        pU = Lp;
      class aU extends Error {
        constructor(UU, pU, EU, cU, XU, dU) {
          super(UU), this.name = "CssSyntaxError", this.reason = UU, XU && (this.file = XU), cU && (this.source = cU), dU && (this.plugin = dU), "undefined" !== typeof pU && "undefined" !== typeof EU && ("number" === typeof pU ? (this.line = pU, this.column = EU) : (this.line = pU.line, this.column = pU.column, this.endLine = EU.line, this.endColumn = EU.column)), this.setMessage(), Error.captureStackTrace && Error.captureStackTrace(this, aU)
        }
        setMessage() {
          this.message = this.plugin ? this.plugin + ": " : "", this.message += this.file ? this.file : "<css input>", "undefined" !== typeof this.line && (this.message += ":" + this.line + ":" + this.column), this.message += ": " + this.reason
        }
        showSourceCode(aU) {
          if (!this.source) return "";
          let EU = this.source;
          null == aU && (aU = UU.isColorSupported), pU && aU && (EU = pU(EU));
          let cU, XU, dU = EU.split(/\r?\n/),
            HU = Math.max(this.line - 3, 0),
            sU = Math.min(this.line + 2, dU.length),
            hU = String(sU).length;
          if (aU) {
            let {
              bold: pU,
              gray: aU,
              red: EU
            } = UU.createColors(!0);
            cU = UU => pU(EU(UU)), XU = UU => aU(UU)
          } else cU = XU = UU => UU;
          return dU.slice(HU, sU).map(((UU, pU) => {
            let aU = HU + 1 + pU,
              EU = " " + (" " + aU).slice(-hU) + " | ";
            if (aU === this.line) {
              let pU = XU(EU.replace(/\d/g, " ")) + UU.slice(0, this.column - 1).replace(/[^\t]/g, " ");
              return cU(">") + XU(EU) + UU + "\n " + pU + cU("^")
            }
            return " " + XU(EU) + UU
          })).join("\n")
        }
        toString() {
          let UU = this.showSourceCode();
          return UU && (UU = "\n\n" + UU + "\n"), this.name + ": " + this.message + UU
        }
      }
      return Gp = aU, aU.default = aU, Gp
    }
    var jp, ep, Qp, tp, Jp, yp, kp, op, gp, mp, wp, Op, Ua, pa, aa, Ea, ca, Xa, da, Ha, sa, ha, Da, va, Aa, na, Ma, Ka, Va, ba, Ca, ra, Ta, fa, Wa, qa, la, Ra, Fa, Pa, Ia, Za, xa, za, Ba, ua, Ya, Na, La, Ga, Sa, ia, ja, ea = {};

    function Qa() {
      return jp || (jp = 1, ea.isClean = Symbol("isClean"), ea.my = Symbol("my")), ea
    }

    function ta() {
      if (Qp) return ep;
      Qp = 1;
      const UU = {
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
      class pU {
        constructor(UU) {
          this.builder = UU
        }
        atrule(UU, pU) {
          let aU = "@" + UU.name,
            EU = UU.params ? this.rawValue(UU, "params") : "";
          if ("undefined" !== typeof UU.raws.afterName ? aU += UU.raws.afterName : EU && (aU += " "), UU.nodes) this.block(UU, aU + EU);
          else {
            let cU = (UU.raws.between || "") + (pU ? ";" : "");
            this.builder(aU + EU + cU, UU)
          }
        }
        beforeAfter(UU, pU) {
          let aU;
          aU = "decl" === UU.type ? this.raw(UU, null, "beforeDecl") : "comment" === UU.type ? this.raw(UU, null, "beforeComment") : "before" === pU ? this.raw(UU, null, "beforeRule") : this.raw(UU, null, "beforeClose");
          let EU = UU.parent,
            cU = 0;
          for (; EU && "root" !== EU.type;) cU += 1, EU = EU.parent;
          if (aU.includes("\n")) {
            let pU = this.raw(UU, null, "indent");
            if (pU.length)
              for (let UU = 0; UU < cU; UU++) aU += pU
          }
          return aU
        }
        block(UU, pU) {
          let aU, EU = this.raw(UU, "between", "beforeOpen");
          this.builder(pU + EU + "{", UU, "start"), UU.nodes && UU.nodes.length ? (this.body(UU), aU = this.raw(UU, "after")) : aU = this.raw(UU, "after", "emptyBody"), aU && this.builder(aU), this.builder("}", UU, "end")
        }
        body(UU) {
          let pU = UU.nodes.length - 1;
          for (; pU > 0 && "comment" === UU.nodes[pU].type;) pU -= 1;
          let aU = this.raw(UU, "semicolon");
          for (let EU = 0; EU < UU.nodes.length; EU++) {
            let cU = UU.nodes[EU],
              XU = this.raw(cU, "before");
            XU && this.builder(XU), this.stringify(cU, pU !== EU || aU)
          }
        }
        comment(UU) {
          let pU = this.raw(UU, "left", "commentLeft"),
            aU = this.raw(UU, "right", "commentRight");
          this.builder("/*" + pU + UU.text + aU + "*/", UU)
        }
        decl(UU, pU) {
          let aU = this.raw(UU, "between", "colon"),
            EU = UU.prop + aU + this.rawValue(UU, "value");
          UU.important && (EU += UU.raws.important || " !important"), pU && (EU += ";"), this.builder(EU, UU)
        }
        document(UU) {
          this.body(UU)
        }
        raw(pU, aU, EU) {
          let cU;
          if (EU || (EU = aU), aU && (cU = pU.raws[aU], "undefined" !== typeof cU)) return cU;
          let XU = pU.parent;
          if ("before" === EU) {
            if (!XU || "root" === XU.type && XU.first === pU) return "";
            if (XU && "document" === XU.type) return ""
          }
          if (!XU) return UU[EU];
          let dU = pU.root();
          if (dU.rawCache || (dU.rawCache = {}), "undefined" !== typeof dU.rawCache[EU]) return dU.rawCache[EU];
          if ("before" === EU || "after" === EU) return this.beforeAfter(pU, EU);
          {
            let UU = "raw" + ((HU = EU)[0].toUpperCase() + HU.slice(1));
            this[UU] ? cU = this[UU](dU, pU) : dU.walk((UU => {
              if (cU = UU.raws[aU], "undefined" !== typeof cU) return !1
            }))
          }
          var HU;
          return "undefined" === typeof cU && (cU = UU[EU]), dU.rawCache[EU] = cU, cU
        }
        rawBeforeClose(UU) {
          let pU;
          return UU.walk((UU => {
            if (UU.nodes && UU.nodes.length > 0 && "undefined" !== typeof UU.raws.after) return pU = UU.raws.after, pU.includes("\n") && (pU = pU.replace(/[^\n]+$/, "")), !1
          })), pU && (pU = pU.replace(/\S/g, "")), pU
        }
        rawBeforeComment(UU, pU) {
          let aU;
          return UU.walkComments((UU => {
            if ("undefined" !== typeof UU.raws.before) return aU = UU.raws.before, aU.includes("\n") && (aU = aU.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof aU ? aU = this.raw(pU, null, "beforeDecl") : aU && (aU = aU.replace(/\S/g, "")), aU
        }
        rawBeforeDecl(UU, pU) {
          let aU;
          return UU.walkDecls((UU => {
            if ("undefined" !== typeof UU.raws.before) return aU = UU.raws.before, aU.includes("\n") && (aU = aU.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof aU ? aU = this.raw(pU, null, "beforeRule") : aU && (aU = aU.replace(/\S/g, "")), aU
        }
        rawBeforeOpen(UU) {
          let pU;
          return UU.walk((UU => {
            if ("decl" !== UU.type && (pU = UU.raws.between, "undefined" !== typeof pU)) return !1
          })), pU
        }
        rawBeforeRule(UU) {
          let pU;
          return UU.walk((aU => {
            if (aU.nodes && (aU.parent !== UU || UU.first !== aU) && "undefined" !== typeof aU.raws.before) return pU = aU.raws.before, pU.includes("\n") && (pU = pU.replace(/[^\n]+$/, "")), !1
          })), pU && (pU = pU.replace(/\S/g, "")), pU
        }
        rawColon(UU) {
          let pU;
          return UU.walkDecls((UU => {
            if ("undefined" !== typeof UU.raws.between) return pU = UU.raws.between.replace(/[^\s:]/g, ""), !1
          })), pU
        }
        rawEmptyBody(UU) {
          let pU;
          return UU.walk((UU => {
            if (UU.nodes && 0 === UU.nodes.length && (pU = UU.raws.after, "undefined" !== typeof pU)) return !1
          })), pU
        }
        rawIndent(UU) {
          if (UU.raws.indent) return UU.raws.indent;
          let pU;
          return UU.walk((aU => {
            let EU = aU.parent;
            if (EU && EU !== UU && EU.parent && EU.parent === UU && "undefined" !== typeof aU.raws.before) {
              let UU = aU.raws.before.split("\n");
              return pU = UU[UU.length - 1], pU = pU.replace(/\S/g, ""), !1
            }
          })), pU
        }
        rawSemicolon(UU) {
          let pU;
          return UU.walk((UU => {
            if (UU.nodes && UU.nodes.length && "decl" === UU.last.type && (pU = UU.raws.semicolon, "undefined" !== typeof pU)) return !1
          })), pU
        }
        rawValue(UU, pU) {
          let aU = UU[pU],
            EU = UU.raws[pU];
          return EU && EU.value === aU ? EU.raw : aU
        }
        root(UU) {
          this.body(UU), UU.raws.after && this.builder(UU.raws.after)
        }
        rule(UU) {
          this.block(UU, this.rawValue(UU, "selector")), UU.raws.ownSemicolon && this.builder(UU.raws.ownSemicolon, UU, "end")
        }
        stringify(UU, pU) {
          if (!this[UU.type]) throw new Error("Unknown AST node type " + UU.type + ". Maybe you need to change PostCSS stringifier.");
          this[UU.type](UU, pU)
        }
      }
      return ep = pU, pU.default = pU, ep
    }

    function Ja() {
      if (Jp) return tp;
      Jp = 1;
      let UU = ta();

      function pU(pU, aU) {
        new UU(aU).stringify(pU)
      }
      return tp = pU, pU.default = pU, tp
    }

    function ya() {
      if (kp) return yp;
      kp = 1;
      let {
        isClean: UU,
        my: pU
      } = Qa(), aU = ip(), EU = ta(), cU = Ja();

      function XU(UU, pU) {
        let aU = new UU.constructor;
        for (let EU in UU) {
          if (!Object.prototype.hasOwnProperty.call(UU, EU)) continue;
          if ("proxyCache" === EU) continue;
          let cU = UU[EU],
            dU = typeof cU;
          "parent" === EU && "object" === dU ? pU && (aU[EU] = pU) : "source" === EU ? aU[EU] = cU : Array.isArray(cU) ? aU[EU] = cU.map((UU => XU(UU, aU))) : ("object" === dU && null !== cU && (cU = XU(cU)), aU[EU] = cU)
        }
        return aU
      }
      class dU {
        constructor() {
          let aU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          this.raws = {}, this[UU] = !1, this[pU] = !0;
          for (let UU in aU)
            if ("nodes" === UU) {
              this.nodes = [];
              for (let pU of aU[UU]) "function" === typeof pU.clone ? this.append(pU.clone()) : this.append(pU)
            } else this[UU] = aU[UU]
        }
        addToError(UU) {
          if (UU.postcssNode = this, UU.stack && this.source && /\n\s{4}at /.test(UU.stack)) {
            let pU = this.source;
            UU.stack = UU.stack.replace(/\n\s{4}at /, `$&${pU.input.from}:${pU.start.line}:${pU.start.column}$&`)
          }
          return UU
        }
        after(UU) {
          return this.parent.insertAfter(this, UU), this
        }
        assign() {
          let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          for (let pU in UU) this[pU] = UU[pU];
          return this
        }
        before(UU) {
          return this.parent.insertBefore(this, UU), this
        }
        cleanRaws(UU) {
          delete this.raws.before, delete this.raws.after, UU || delete this.raws.between
        }
        clone() {
          let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            pU = XU(this);
          for (let aU in UU) pU[aU] = UU[aU];
          return pU
        }
        cloneAfter() {
          let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            pU = this.clone(UU);
          return this.parent.insertAfter(this, pU), pU
        }
        cloneBefore() {
          let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            pU = this.clone(UU);
          return this.parent.insertBefore(this, pU), pU
        }
        error(UU) {
          let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.source) {
            let {
              end: aU,
              start: EU
            } = this.rangeBy(pU);
            return this.source.input.error(UU, {
              column: EU.column,
              line: EU.line
            }, {
              column: aU.column,
              line: aU.line
            }, pU)
          }
          return new aU(UU)
        }
        getProxyProcessor() {
          return {
            get: (UU, pU) => "proxyOf" === pU ? UU : "root" === pU ? () => UU.root().toProxy() : UU[pU],
            set: (UU, pU, aU) => (UU[pU] === aU || (UU[pU] = aU, "prop" !== pU && "value" !== pU && "name" !== pU && "params" !== pU && "important" !== pU && "text" !== pU || UU.markDirty()), !0)
          }
        }
        markDirty() {
          if (this[UU]) {
            this[UU] = !1;
            let pU = this;
            for (; pU = pU.parent;) pU[UU] = !1
          }
        }
        next() {
          if (!this.parent) return;
          let UU = this.parent.index(this);
          return this.parent.nodes[UU + 1]
        }
        positionBy(UU, pU) {
          let aU = this.source.start;
          if (UU.index) aU = this.positionInside(UU.index, pU);
          else if (UU.word) {
            let EU = (pU = this.toString()).indexOf(UU.word); - 1 !== EU && (aU = this.positionInside(EU, pU))
          }
          return aU
        }
        positionInside(UU, pU) {
          let aU = pU || this.toString(),
            EU = this.source.start.column,
            cU = this.source.start.line;
          for (let XU = 0; XU < UU; XU++) "\n" === aU[XU] ? (EU = 1, cU += 1) : EU += 1;
          return {
            column: EU,
            line: cU
          }
        }
        prev() {
          if (!this.parent) return;
          let UU = this.parent.index(this);
          return this.parent.nodes[UU - 1]
        }
        rangeBy(UU) {
          let pU = {
              column: this.source.start.column,
              line: this.source.start.line
            },
            aU = this.source.end ? {
              column: this.source.end.column + 1,
              line: this.source.end.line
            } : {
              column: pU.column + 1,
              line: pU.line
            };
          if (UU.word) {
            let EU = this.toString(),
              cU = EU.indexOf(UU.word); - 1 !== cU && (pU = this.positionInside(cU, EU), aU = this.positionInside(cU + UU.word.length, EU))
          } else UU.start ? pU = {
            column: UU.start.column,
            line: UU.start.line
          } : UU.index && (pU = this.positionInside(UU.index)), UU.end ? aU = {
            column: UU.end.column,
            line: UU.end.line
          } : "number" === typeof UU.endIndex ? aU = this.positionInside(UU.endIndex) : UU.index && (aU = this.positionInside(UU.index + 1));
          return (aU.line < pU.line || aU.line === pU.line && aU.column <= pU.column) && (aU = {
            column: pU.column + 1,
            line: pU.line
          }), {
            end: aU,
            start: pU
          }
        }
        raw(UU, pU) {
          return (new EU).raw(this, UU, pU)
        }
        remove() {
          return this.parent && this.parent.removeChild(this), this.parent = void 0, this
        }
        replaceWith() {
          if (this.parent) {
            let EU = this,
              cU = !1;
            for (var UU = arguments.length, pU = new Array(UU), aU = 0; aU < UU; aU++) pU[aU] = arguments[aU];
            for (let UU of pU) UU === this ? cU = !0 : cU ? (this.parent.insertAfter(EU, UU), EU = UU) : this.parent.insertBefore(EU, UU);
            cU || this.remove()
          }
          return this
        }
        root() {
          let UU = this;
          for (; UU.parent && "document" !== UU.parent.type;) UU = UU.parent;
          return UU
        }
        toJSON(UU, pU) {
          let aU = {},
            EU = null == pU;
          pU = pU || new Map;
          let cU = 0;
          for (let XU in this) {
            if (!Object.prototype.hasOwnProperty.call(this, XU)) continue;
            if ("parent" === XU || "proxyCache" === XU) continue;
            let UU = this[XU];
            if (Array.isArray(UU)) aU[XU] = UU.map((UU => "object" === typeof UU && UU.toJSON ? UU.toJSON(null, pU) : UU));
            else if ("object" === typeof UU && UU.toJSON) aU[XU] = UU.toJSON(null, pU);
            else if ("source" === XU) {
              let EU = pU.get(UU.input);
              null == EU && (EU = cU, pU.set(UU.input, cU), cU++), aU[XU] = {
                end: UU.end,
                inputId: EU,
                start: UU.start
              }
            } else aU[XU] = UU
          }
          return EU && (aU.inputs = [...pU.keys()].map((UU => UU.toJSON()))), aU
        }
        toProxy() {
          return this.proxyCache || (this.proxyCache = new Proxy(this, this.getProxyProcessor())), this.proxyCache
        }
        toString() {
          let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : cU;
          UU.stringify && (UU = UU.stringify);
          let pU = "";
          return UU(this, (UU => {
            pU += UU
          })), pU
        }
        warn(UU, pU, aU) {
          let EU = {
            node: this
          };
          for (let cU in aU) EU[cU] = aU[cU];
          return UU.warn(pU, EU)
        }
        get proxyOf() {
          return this
        }
      }
      return yp = dU, dU.default = dU, yp
    }

    function ka() {
      if (gp) return op;
      gp = 1;
      let UU = ya();
      class pU extends UU {
        constructor(UU) {
          UU && "undefined" !== typeof UU.value && "string" !== typeof UU.value && (UU = {
            ...UU,
            value: String(UU.value)
          }), super(UU), this.type = "decl"
        }
        get variable() {
          return this.prop.startsWith("--") || "$" === this.prop[0]
        }
      }
      return op = pU, pU.default = pU, op
    }

    function oa() {
      if (wp) return mp;
      wp = 1;
      return mp = {
        nanoid: function() {
          let UU = "",
            pU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 21;
          for (; pU--;) UU += "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict" [64 * Math.random() | 0];
          return UU
        },
        customAlphabet: function(UU) {
          let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 21;
          return function() {
            let aU = "",
              EU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : pU;
            for (; EU--;) aU += UU[Math.random() * UU.length | 0];
            return aU
          }
        }
      }, mp
    }

    function ga() {
      if (Ua) return Op;
      Ua = 1;
      let {
        SourceMapConsumer: UU,
        SourceMapGenerator: pU
      } = Lp, {
        existsSync: aU,
        readFileSync: EU
      } = Lp, {
        dirname: cU,
        join: XU
      } = Lp;
      class dU {
        constructor(UU, pU) {
          if (!1 === pU.map) return;
          this.loadAnnotation(UU), this.inline = this.startWith(this.annotation, "data:");
          let aU = pU.map ? pU.map.prev : void 0,
            EU = this.loadMap(pU.from, aU);
          !this.mapFile && pU.from && (this.mapFile = pU.from), this.mapFile && (this.root = cU(this.mapFile)), EU && (this.text = EU)
        }
        consumer() {
          return this.consumerCache || (this.consumerCache = new UU(this.text)), this.consumerCache
        }
        decodeInline(UU) {
          if (/^data:application\/json;charset=utf-?8,/.test(UU) || /^data:application\/json,/.test(UU)) return decodeURIComponent(UU.substr(RegExp.lastMatch.length));
          if (/^data:application\/json;charset=utf-?8;base64,/.test(UU) || /^data:application\/json;base64,/.test(UU)) return pU = UU.substr(RegExp.lastMatch.length), Buffer ? Buffer.from(pU, "base64").toString() : window.atob(pU);
          var pU;
          let aU = UU.match(/data:application\/json;([^,]+),/)[1];
          throw new Error("Unsupported source map encoding " + aU)
        }
        getAnnotationURL(UU) {
          return UU.replace(/^\/\*\s*# sourceMappingURL=/, "").trim()
        }
        isMap(UU) {
          return "object" === typeof UU && ("string" === typeof UU.mappings || "string" === typeof UU._mappings || Array.isArray(UU.sections))
        }
        loadAnnotation(UU) {
          let pU = UU.match(/\/\*\s*# sourceMappingURL=/gm);
          if (!pU) return;
          let aU = UU.lastIndexOf(pU.pop()),
            EU = UU.indexOf("*/", aU);
          aU > -1 && EU > -1 && (this.annotation = this.getAnnotationURL(UU.substring(aU, EU)))
        }
        loadFile(UU) {
          if (this.root = cU(UU), aU(UU)) return this.mapFile = UU, EU(UU, "utf-8").toString().trim()
        }
        loadMap(aU, EU) {
          if (!1 === EU) return !1;
          if (EU) {
            if ("string" === typeof EU) return EU;
            if ("function" !== typeof EU) {
              if (EU instanceof UU) return pU.fromSourceMap(EU).toString();
              if (EU instanceof pU) return EU.toString();
              if (this.isMap(EU)) return JSON.stringify(EU);
              throw new Error("Unsupported previous source map format: " + EU.toString())
            } {
              let UU = EU(aU);
              if (UU) {
                let pU = this.loadFile(UU);
                if (!pU) throw new Error("Unable to load previous source map: " + UU.toString());
                return pU
              }
            }
          } else {
            if (this.inline) return this.decodeInline(this.annotation);
            if (this.annotation) {
              let UU = this.annotation;
              return aU && (UU = XU(cU(aU), UU)), this.loadFile(UU)
            }
          }
        }
        startWith(UU, pU) {
          return !!UU && UU.substr(0, pU.length) === pU
        }
        withContent() {
          return !!(this.consumer().sourcesContent && this.consumer().sourcesContent.length > 0)
        }
      }
      return Op = dU, dU.default = dU, Op
    }

    function ma() {
      if (aa) return pa;
      aa = 1;
      let {
        SourceMapConsumer: UU,
        SourceMapGenerator: pU
      } = Lp, {
        fileURLToPath: aU,
        pathToFileURL: EU
      } = Lp, {
        isAbsolute: cU,
        resolve: XU
      } = Lp, {
        nanoid: dU
      } = oa(), HU = Lp, sU = ip(), hU = ga(), DU = Symbol("fromOffsetCache"), vU = Boolean(UU && pU), AU = Boolean(XU && cU);
      class nU {
        constructor(UU) {
          let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (null === UU || "undefined" === typeof UU || "object" === typeof UU && !UU.toString) throw new Error(`PostCSS received ${UU} instead of CSS string`);
          if (this.css = UU.toString(), "\ufeff" === this.css[0] || "\ufffe" === this.css[0] ? (this.hasBOM = !0, this.css = this.css.slice(1)) : this.hasBOM = !1, pU.from && (!AU || /^\w+:\/\//.test(pU.from) || cU(pU.from) ? this.file = pU.from : this.file = XU(pU.from)), AU && vU) {
            let UU = new hU(this.css, pU);
            if (UU.text) {
              this.map = UU;
              let pU = UU.consumer().file;
              !this.file && pU && (this.file = this.mapResolve(pU))
            }
          }
          this.file || (this.id = "<input css " + dU(6) + ">"), this.map && (this.map.file = this.from)
        }
        error(UU, pU, aU) {
          let cU, XU, dU, HU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
          if (pU && "object" === typeof pU) {
            let UU = pU,
              EU = aU;
            if ("number" === typeof UU.offset) {
              let EU = this.fromOffset(UU.offset);
              pU = EU.line, aU = EU.col
            } else pU = UU.line, aU = UU.column;
            if ("number" === typeof EU.offset) {
              let UU = this.fromOffset(EU.offset);
              XU = UU.line, dU = UU.col
            } else XU = EU.line, dU = EU.column
          } else if (!aU) {
            let UU = this.fromOffset(pU);
            pU = UU.line, aU = UU.col
          }
          let hU = this.origin(pU, aU, XU, dU);
          return cU = hU ? new sU(UU, void 0 === hU.endLine ? hU.line : {
            column: hU.column,
            line: hU.line
          }, void 0 === hU.endLine ? hU.column : {
            column: hU.endColumn,
            line: hU.endLine
          }, hU.source, hU.file, HU.plugin) : new sU(UU, void 0 === XU ? pU : {
            column: aU,
            line: pU
          }, void 0 === XU ? aU : {
            column: dU,
            line: XU
          }, this.css, this.file, HU.plugin), cU.input = {
            column: aU,
            endColumn: dU,
            endLine: XU,
            line: pU,
            source: this.css
          }, this.file && (EU && (cU.input.url = EU(this.file).toString()), cU.input.file = this.file), cU
        }
        fromOffset(UU) {
          let pU, aU;
          if (this[DU]) aU = this[DU];
          else {
            let UU = this.css.split("\n");
            aU = new Array(UU.length);
            let pU = 0;
            for (let EU = 0, cU = UU.length; EU < cU; EU++) aU[EU] = pU, pU += UU[EU].length + 1;
            this[DU] = aU
          }
          pU = aU[aU.length - 1];
          let EU = 0;
          if (UU >= pU) EU = aU.length - 1;
          else {
            let pU, cU = aU.length - 2;
            for (; EU < cU;)
              if (pU = EU + (cU - EU >> 1), UU < aU[pU]) cU = pU - 1;
              else {
                if (!(UU >= aU[pU + 1])) {
                  EU = pU;
                  break
                }
                EU = pU + 1
              }
          }
          return {
            col: UU - aU[EU] + 1,
            line: EU + 1
          }
        }
        mapResolve(UU) {
          return /^\w+:\/\//.test(UU) ? UU : XU(this.map.consumer().sourceRoot || this.map.root || ".", UU)
        }
        origin(UU, pU, XU, dU) {
          if (!this.map) return !1;
          let HU, sU, hU = this.map.consumer(),
            DU = hU.originalPositionFor({
              column: pU,
              line: UU
            });
          if (!DU.source) return !1;
          "number" === typeof XU && (HU = hU.originalPositionFor({
            column: dU,
            line: XU
          })), sU = cU(DU.source) ? EU(DU.source) : new URL(DU.source, this.map.consumer().sourceRoot || EU(this.map.mapFile));
          let vU = {
            column: DU.column,
            endColumn: HU && HU.column,
            endLine: HU && HU.line,
            line: DU.line,
            url: sU.toString()
          };
          if ("file:" === sU.protocol) {
            if (!aU) throw new Error("file: protocol is not available in this PostCSS build");
            vU.file = aU(sU)
          }
          let AU = hU.sourceContentFor(DU.source);
          return AU && (vU.source = AU), vU
        }
        toJSON() {
          let UU = {};
          for (let pU of ["hasBOM", "css", "file", "id"]) null != this[pU] && (UU[pU] = this[pU]);
          return this.map && (UU.map = {
            ...this.map
          }, UU.map.consumerCache && (UU.map.consumerCache = void 0)), UU
        }
        get from() {
          return this.file || this.id
        }
      }
      return pa = nU, nU.default = nU, HU && HU.registerInput && HU.registerInput(nU), pa
    }

    function wa() {
      if (ca) return Ea;
      ca = 1;
      let {
        SourceMapConsumer: UU,
        SourceMapGenerator: pU
      } = Lp, {
        dirname: aU,
        relative: EU,
        resolve: cU,
        sep: XU
      } = Lp, {
        pathToFileURL: dU
      } = Lp, HU = ma(), sU = Boolean(UU && pU), hU = Boolean(aU && cU && EU && XU);
      return Ea = class {
        constructor(UU, pU, aU, EU) {
          this.stringify = UU, this.mapOpts = aU.map || {}, this.root = pU, this.opts = aU, this.css = EU, this.originalCSS = EU, this.usesFileUrls = !this.mapOpts.from && this.mapOpts.absolute, this.memoizedFileURLs = new Map, this.memoizedPaths = new Map, this.memoizedURLs = new Map
        }
        addAnnotation() {
          let UU;
          UU = this.isInline() ? "data:application/json;base64," + this.toBase64(this.map.toString()) : "string" === typeof this.mapOpts.annotation ? this.mapOpts.annotation : "function" === typeof this.mapOpts.annotation ? this.mapOpts.annotation(this.opts.to, this.root) : this.outputFile() + ".map";
          let pU = "\n";
          this.css.includes("\r\n") && (pU = "\r\n"), this.css += pU + "/*# sourceMappingURL=" + UU + " */"
        }
        applyPrevMaps() {
          for (let pU of this.previous()) {
            let EU, cU = this.toUrl(this.path(pU.file)),
              XU = pU.root || aU(pU.file);
            !1 === this.mapOpts.sourcesContent ? (EU = new UU(pU.text), EU.sourcesContent && (EU.sourcesContent = null)) : EU = pU.consumer(), this.map.applySourceMap(EU, cU, this.toUrl(this.path(XU)))
          }
        }
        clearAnnotation() {
          if (!1 !== this.mapOpts.annotation)
            if (this.root) {
              let UU;
              for (let pU = this.root.nodes.length - 1; pU >= 0; pU--) UU = this.root.nodes[pU], "comment" === UU.type && 0 === UU.text.indexOf("# sourceMappingURL=") && this.root.removeChild(pU)
            } else this.css && (this.css = this.css.replace(/\n*?\/\*#[\S\s]*?\*\/$/gm, ""))
        }
        generate() {
          if (this.clearAnnotation(), hU && sU && this.isMap()) return this.generateMap();
          {
            let UU = "";
            return this.stringify(this.root, (pU => {
              UU += pU
            })), [UU]
          }
        }
        generateMap() {
          if (this.root) this.generateString();
          else if (1 === this.previous().length) {
            let UU = this.previous()[0].consumer();
            UU.file = this.outputFile(), this.map = pU.fromSourceMap(UU, {
              ignoreInvalidMapping: !0
            })
          } else this.map = new pU({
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
          this.css = "", this.map = new pU({
            file: this.outputFile(),
            ignoreInvalidMapping: !0
          });
          let UU, aU, EU = 1,
            cU = 1,
            XU = "<no source>",
            dU = {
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
          this.stringify(this.root, ((pU, HU, sU) => {
            if (this.css += pU, HU && "end" !== sU && (dU.generated.line = EU, dU.generated.column = cU - 1, HU.source && HU.source.start ? (dU.source = this.sourcePath(HU), dU.original.line = HU.source.start.line, dU.original.column = HU.source.start.column - 1, this.map.addMapping(dU)) : (dU.source = XU, dU.original.line = 1, dU.original.column = 0, this.map.addMapping(dU))), UU = pU.match(/\n/g), UU ? (EU += UU.length, aU = pU.lastIndexOf("\n"), cU = pU.length - aU) : cU += pU.length, HU && "start" !== sU) {
              let UU = HU.parent || {
                raws: {}
              };
              ("decl" === HU.type || "atrule" === HU.type && !HU.nodes) && HU === UU.last && !UU.raws.semicolon || (HU.source && HU.source.end ? (dU.source = this.sourcePath(HU), dU.original.line = HU.source.end.line, dU.original.column = HU.source.end.column - 1, dU.generated.line = EU, dU.generated.column = cU - 2, this.map.addMapping(dU)) : (dU.source = XU, dU.original.line = 1, dU.original.column = 0, dU.generated.line = EU, dU.generated.column = cU - 1, this.map.addMapping(dU)))
            }
          }))
        }
        isAnnotation() {
          return !!this.isInline() || ("undefined" !== typeof this.mapOpts.annotation ? this.mapOpts.annotation : !this.previous().length || this.previous().some((UU => UU.annotation)))
        }
        isInline() {
          if ("undefined" !== typeof this.mapOpts.inline) return this.mapOpts.inline;
          let UU = this.mapOpts.annotation;
          return ("undefined" === typeof UU || !0 === UU) && (!this.previous().length || this.previous().some((UU => UU.inline)))
        }
        isMap() {
          return "undefined" !== typeof this.opts.map ? !!this.opts.map : this.previous().length > 0
        }
        isSourcesContent() {
          return "undefined" !== typeof this.mapOpts.sourcesContent ? this.mapOpts.sourcesContent : !this.previous().length || this.previous().some((UU => UU.withContent()))
        }
        outputFile() {
          return this.opts.to ? this.path(this.opts.to) : this.opts.from ? this.path(this.opts.from) : "to.css"
        }
        path(UU) {
          if (this.mapOpts.absolute) return UU;
          if (60 === UU.charCodeAt(0)) return UU;
          if (/^\w+:\/\//.test(UU)) return UU;
          let pU = this.memoizedPaths.get(UU);
          if (pU) return pU;
          let XU = this.opts.to ? aU(this.opts.to) : ".";
          "string" === typeof this.mapOpts.annotation && (XU = aU(cU(XU, this.mapOpts.annotation)));
          let dU = EU(XU, UU);
          return this.memoizedPaths.set(UU, dU), dU
        }
        previous() {
          if (!this.previousMaps)
            if (this.previousMaps = [], this.root) this.root.walk((UU => {
              if (UU.source && UU.source.input.map) {
                let pU = UU.source.input.map;
                this.previousMaps.includes(pU) || this.previousMaps.push(pU)
              }
            }));
            else {
              let UU = new HU(this.originalCSS, this.opts);
              UU.map && this.previousMaps.push(UU.map)
            } return this.previousMaps
        }
        setSourcesContent() {
          let UU = {};
          if (this.root) this.root.walk((pU => {
            if (pU.source) {
              let aU = pU.source.input.from;
              if (aU && !UU[aU]) {
                UU[aU] = !0;
                let EU = this.usesFileUrls ? this.toFileUrl(aU) : this.toUrl(this.path(aU));
                this.map.setSourceContent(EU, pU.source.input.css)
              }
            }
          }));
          else if (this.css) {
            let UU = this.opts.from ? this.toUrl(this.path(this.opts.from)) : "<no source>";
            this.map.setSourceContent(UU, this.css)
          }
        }
        sourcePath(UU) {
          return this.mapOpts.from ? this.toUrl(this.mapOpts.from) : this.usesFileUrls ? this.toFileUrl(UU.source.input.from) : this.toUrl(this.path(UU.source.input.from))
        }
        toBase64(UU) {
          return Buffer ? Buffer.from(UU).toString("base64") : window.btoa(unescape(encodeURIComponent(UU)))
        }
        toFileUrl(UU) {
          let pU = this.memoizedFileURLs.get(UU);
          if (pU) return pU;
          if (dU) {
            let pU = dU(UU).toString();
            return this.memoizedFileURLs.set(UU, pU), pU
          }
          throw new Error("`map.absolute` option is not available in this PostCSS build")
        }
        toUrl(UU) {
          let pU = this.memoizedURLs.get(UU);
          if (pU) return pU;
          "\\" === XU && (UU = UU.replace(/\\/g, "/"));
          let aU = encodeURI(UU).replace(/[#?]/g, encodeURIComponent);
          return this.memoizedURLs.set(UU, aU), aU
        }
      }
    }

    function Oa() {
      if (da) return Xa;
      da = 1;
      let UU = ya();
      class pU extends UU {
        constructor(UU) {
          super(UU), this.type = "comment"
        }
      }
      return Xa = pU, pU.default = pU, Xa
    }

    function UE() {
      if (sa) return Ha;
      sa = 1;
      let UU, pU, aU, EU, {
          isClean: cU,
          my: XU
        } = Qa(),
        dU = ka(),
        HU = Oa(),
        sU = ya();

      function hU(UU) {
        return UU.map((UU => (UU.nodes && (UU.nodes = hU(UU.nodes)), delete UU.source, UU)))
      }

      function DU(UU) {
        if (UU[cU] = !1, UU.proxyOf.nodes)
          for (let pU of UU.proxyOf.nodes) DU(pU)
      }
      class vU extends sU {
        append() {
          for (var UU = arguments.length, pU = new Array(UU), aU = 0; aU < UU; aU++) pU[aU] = arguments[aU];
          for (let EU of pU) {
            let UU = this.normalize(EU, this.last);
            for (let pU of UU) this.proxyOf.nodes.push(pU)
          }
          return this.markDirty(), this
        }
        cleanRaws(UU) {
          if (super.cleanRaws(UU), this.nodes)
            for (let pU of this.nodes) pU.cleanRaws(UU)
        }
        each(UU) {
          if (!this.proxyOf.nodes) return;
          let pU, aU, EU = this.getIterator();
          for (; this.indexes[EU] < this.proxyOf.nodes.length && (pU = this.indexes[EU], aU = UU(this.proxyOf.nodes[pU], pU), !1 !== aU);) this.indexes[EU] += 1;
          return delete this.indexes[EU], aU
        }
        every(UU) {
          return this.nodes.every(UU)
        }
        getIterator() {
          this.lastEach || (this.lastEach = 0), this.indexes || (this.indexes = {}), this.lastEach += 1;
          let UU = this.lastEach;
          return this.indexes[UU] = 0, UU
        }
        getProxyProcessor() {
          return {
            get: (UU, pU) => "proxyOf" === pU ? UU : UU[pU] ? "each" === pU || "string" === typeof pU && pU.startsWith("walk") ? function() {
              for (var aU = arguments.length, EU = new Array(aU), cU = 0; cU < aU; cU++) EU[cU] = arguments[cU];
              return UU[pU](...EU.map((UU => "function" === typeof UU ? (pU, aU) => UU(pU.toProxy(), aU) : UU)))
            } : "every" === pU || "some" === pU ? aU => UU[pU]((function(UU) {
              for (var pU = arguments.length, EU = new Array(pU > 1 ? pU - 1 : 0), cU = 1; cU < pU; cU++) EU[cU - 1] = arguments[cU];
              return aU(UU.toProxy(), ...EU)
            })) : "root" === pU ? () => UU.root().toProxy() : "nodes" === pU ? UU.nodes.map((UU => UU.toProxy())) : "first" === pU || "last" === pU ? UU[pU].toProxy() : UU[pU] : UU[pU],
            set: (UU, pU, aU) => (UU[pU] === aU || (UU[pU] = aU, "name" !== pU && "params" !== pU && "selector" !== pU || UU.markDirty()), !0)
          }
        }
        index(UU) {
          return "number" === typeof UU ? UU : (UU.proxyOf && (UU = UU.proxyOf), this.proxyOf.nodes.indexOf(UU))
        }
        insertAfter(UU, pU) {
          let aU, EU = this.index(UU),
            cU = this.normalize(pU, this.proxyOf.nodes[EU]).reverse();
          EU = this.index(UU);
          for (let XU of cU) this.proxyOf.nodes.splice(EU + 1, 0, XU);
          for (let XU in this.indexes) aU = this.indexes[XU], EU < aU && (this.indexes[XU] = aU + cU.length);
          return this.markDirty(), this
        }
        insertBefore(UU, pU) {
          let aU, EU = this.index(UU),
            cU = 0 === EU && "prepend",
            XU = this.normalize(pU, this.proxyOf.nodes[EU], cU).reverse();
          EU = this.index(UU);
          for (let dU of XU) this.proxyOf.nodes.splice(EU, 0, dU);
          for (let dU in this.indexes) aU = this.indexes[dU], EU <= aU && (this.indexes[dU] = aU + XU.length);
          return this.markDirty(), this
        }
        normalize(EU, sU) {
          if ("string" === typeof EU) EU = hU(UU(EU).nodes);
          else if ("undefined" === typeof EU) EU = [];
          else if (Array.isArray(EU)) {
            EU = EU.slice(0);
            for (let UU of EU) UU.parent && UU.parent.removeChild(UU, "ignore")
          } else if ("root" === EU.type && "document" !== this.type) {
            EU = EU.nodes.slice(0);
            for (let UU of EU) UU.parent && UU.parent.removeChild(UU, "ignore")
          } else if (EU.type) EU = [EU];
          else if (EU.prop) {
            if ("undefined" === typeof EU.value) throw new Error("Value field is missed in node creation");
            "string" !== typeof EU.value && (EU.value = String(EU.value)), EU = [new dU(EU)]
          } else if (EU.selector) EU = [new pU(EU)];
          else if (EU.name) EU = [new aU(EU)];
          else {
            if (!EU.text) throw new Error("Unknown node type in node creation");
            EU = [new HU(EU)]
          }
          return EU.map((UU => (UU[XU] || vU.rebuild(UU), (UU = UU.proxyOf).parent && UU.parent.removeChild(UU), UU[cU] && DU(UU), "undefined" === typeof UU.raws.before && sU && "undefined" !== typeof sU.raws.before && (UU.raws.before = sU.raws.before.replace(/\S/g, "")), UU.parent = this.proxyOf, UU)))
        }
        prepend() {
          for (var UU = arguments.length, pU = new Array(UU), aU = 0; aU < UU; aU++) pU[aU] = arguments[aU];
          pU = pU.reverse();
          for (let EU of pU) {
            let UU = this.normalize(EU, this.first, "prepend").reverse();
            for (let pU of UU) this.proxyOf.nodes.unshift(pU);
            for (let pU in this.indexes) this.indexes[pU] = this.indexes[pU] + UU.length
          }
          return this.markDirty(), this
        }
        push(UU) {
          return UU.parent = this, this.proxyOf.nodes.push(UU), this
        }
        removeAll() {
          for (let UU of this.proxyOf.nodes) UU.parent = void 0;
          return this.proxyOf.nodes = [], this.markDirty(), this
        }
        removeChild(UU) {
          let pU;
          UU = this.index(UU), this.proxyOf.nodes[UU].parent = void 0, this.proxyOf.nodes.splice(UU, 1);
          for (let aU in this.indexes) pU = this.indexes[aU], pU >= UU && (this.indexes[aU] = pU - 1);
          return this.markDirty(), this
        }
        replaceValues(UU, pU, aU) {
          return aU || (aU = pU, pU = {}), this.walkDecls((EU => {
            pU.props && !pU.props.includes(EU.prop) || pU.fast && !EU.value.includes(pU.fast) || (EU.value = EU.value.replace(UU, aU))
          })), this.markDirty(), this
        }
        some(UU) {
          return this.nodes.some(UU)
        }
        walk(UU) {
          return this.each(((pU, aU) => {
            let EU;
            try {
              EU = UU(pU, aU)
            } catch (cU) {
              throw pU.addToError(cU)
            }
            return !1 !== EU && pU.walk && (EU = pU.walk(UU)), EU
          }))
        }
        walkAtRules(UU, pU) {
          return pU ? UU instanceof RegExp ? this.walk(((aU, EU) => {
            if ("atrule" === aU.type && UU.test(aU.name)) return pU(aU, EU)
          })) : this.walk(((aU, EU) => {
            if ("atrule" === aU.type && aU.name === UU) return pU(aU, EU)
          })) : (pU = UU, this.walk(((UU, aU) => {
            if ("atrule" === UU.type) return pU(UU, aU)
          })))
        }
        walkComments(UU) {
          return this.walk(((pU, aU) => {
            if ("comment" === pU.type) return UU(pU, aU)
          }))
        }
        walkDecls(UU, pU) {
          return pU ? UU instanceof RegExp ? this.walk(((aU, EU) => {
            if ("decl" === aU.type && UU.test(aU.prop)) return pU(aU, EU)
          })) : this.walk(((aU, EU) => {
            if ("decl" === aU.type && aU.prop === UU) return pU(aU, EU)
          })) : (pU = UU, this.walk(((UU, aU) => {
            if ("decl" === UU.type) return pU(UU, aU)
          })))
        }
        walkRules(UU, pU) {
          return pU ? UU instanceof RegExp ? this.walk(((aU, EU) => {
            if ("rule" === aU.type && UU.test(aU.selector)) return pU(aU, EU)
          })) : this.walk(((aU, EU) => {
            if ("rule" === aU.type && aU.selector === UU) return pU(aU, EU)
          })) : (pU = UU, this.walk(((UU, aU) => {
            if ("rule" === UU.type) return pU(UU, aU)
          })))
        }
        get first() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[0]
        }
        get last() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[this.proxyOf.nodes.length - 1]
        }
      }
      return vU.registerParse = pU => {
        UU = pU
      }, vU.registerRule = UU => {
        pU = UU
      }, vU.registerAtRule = UU => {
        aU = UU
      }, vU.registerRoot = UU => {
        EU = UU
      }, Ha = vU, vU.default = vU, vU.rebuild = UU => {
        "atrule" === UU.type ? Object.setPrototypeOf(UU, aU.prototype) : "rule" === UU.type ? Object.setPrototypeOf(UU, pU.prototype) : "decl" === UU.type ? Object.setPrototypeOf(UU, dU.prototype) : "comment" === UU.type ? Object.setPrototypeOf(UU, HU.prototype) : "root" === UU.type && Object.setPrototypeOf(UU, EU.prototype), UU[XU] = !0, UU.nodes && UU.nodes.forEach((UU => {
          vU.rebuild(UU)
        }))
      }, Ha
    }

    function pE() {
      if (Da) return ha;
      Da = 1;
      let UU, pU, aU = UE();
      class EU extends aU {
        constructor(UU) {
          super({
            type: "document",
            ...UU
          }), this.nodes || (this.nodes = [])
        }
        toResult() {
          let aU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new UU(new pU, this, aU).stringify()
        }
      }
      return EU.registerLazyResult = pU => {
        UU = pU
      }, EU.registerProcessor = UU => {
        pU = UU
      }, ha = EU, EU.default = EU, ha
    }

    function aE() {
      if (Aa) return va;
      Aa = 1;
      let UU = {};
      return va = function(pU) {
        UU[pU] || (UU[pU] = !0, "undefined" !== typeof console && console.warn && console.warn(pU))
      }
    }

    function EE() {
      if (Ma) return na;
      Ma = 1;
      class UU {
        constructor(UU) {
          let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.type = "warning", this.text = UU, pU.node && pU.node.source) {
            let UU = pU.node.rangeBy(pU);
            this.line = UU.start.line, this.column = UU.start.column, this.endLine = UU.end.line, this.endColumn = UU.end.column
          }
          for (let aU in pU) this[aU] = pU[aU]
        }
        toString() {
          return this.node ? this.node.error(this.text, {
            index: this.index,
            plugin: this.plugin,
            word: this.word
          }).message : this.plugin ? this.plugin + ": " + this.text : this.text
        }
      }
      return na = UU, UU.default = UU, na
    }

    function cE() {
      if (Va) return Ka;
      Va = 1;
      let UU = EE();
      class pU {
        constructor(UU, pU, aU) {
          this.processor = UU, this.messages = [], this.root = pU, this.opts = aU, this.css = void 0, this.map = void 0
        }
        toString() {
          return this.css
        }
        warn(pU) {
          let aU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          aU.plugin || this.lastPlugin && this.lastPlugin.postcssPlugin && (aU.plugin = this.lastPlugin.postcssPlugin);
          let EU = new UU(pU, aU);
          return this.messages.push(EU), EU
        }
        warnings() {
          return this.messages.filter((UU => "warning" === UU.type))
        }
        get content() {
          return this.css
        }
      }
      return Ka = pU, pU.default = pU, Ka
    }

    function XE() {
      if (Ca) return ba;
      Ca = 1;
      const UU = "'".charCodeAt(0),
        pU = '"'.charCodeAt(0),
        aU = "\\".charCodeAt(0),
        EU = "/".charCodeAt(0),
        cU = "\n".charCodeAt(0),
        XU = " ".charCodeAt(0),
        dU = "\f".charCodeAt(0),
        HU = "\t".charCodeAt(0),
        sU = "\r".charCodeAt(0),
        hU = "[".charCodeAt(0),
        DU = "]".charCodeAt(0),
        vU = "(".charCodeAt(0),
        AU = ")".charCodeAt(0),
        nU = "{".charCodeAt(0),
        MU = "}".charCodeAt(0),
        KU = ";".charCodeAt(0),
        VU = "*".charCodeAt(0),
        bU = ":".charCodeAt(0),
        CU = "@".charCodeAt(0),
        rU = /[\t\n\f\r "#'()/;[\\\]{}]/g,
        TU = /[\t\n\f\r !"#'():;@[\\\]{}]|\/(?=\*)/g,
        fU = /.[\r\n"'(/\\]/,
        WU = /[\da-f]/i;
      return ba = function(qU) {
        let lU, RU, FU, PU, IU, ZU, xU, zU, BU, uU, YU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          NU = qU.css.valueOf(),
          LU = YU.ignoreErrors,
          GU = NU.length,
          SU = 0,
          iU = [],
          jU = [];

        function eU(UU) {
          throw qU.error("Unclosed " + UU, SU)
        }
        return {
          back: function(UU) {
            jU.push(UU)
          },
          endOfFile: function() {
            return 0 === jU.length && SU >= GU
          },
          nextToken: function(qU) {
            if (jU.length) return jU.pop();
            if (SU >= GU) return;
            let YU = !!qU && qU.ignoreUnclosed;
            switch (lU = NU.charCodeAt(SU), lU) {
              case cU:
              case XU:
              case HU:
              case sU:
              case dU:
                RU = SU;
                do {
                  RU += 1, lU = NU.charCodeAt(RU)
                } while (lU === XU || lU === cU || lU === HU || lU === sU || lU === dU);
                uU = ["space", NU.slice(SU, RU)], SU = RU - 1;
                break;
              case hU:
              case DU:
              case nU:
              case MU:
              case bU:
              case KU:
              case AU: {
                let UU = String.fromCharCode(lU);
                uU = [UU, UU, SU];
                break
              }
              case vU:
                if (zU = iU.length ? iU.pop()[1] : "", BU = NU.charCodeAt(SU + 1), "url" === zU && BU !== UU && BU !== pU && BU !== XU && BU !== cU && BU !== HU && BU !== dU && BU !== sU) {
                  RU = SU;
                  do {
                    if (ZU = !1, RU = NU.indexOf(")", RU + 1), -1 === RU) {
                      if (LU || YU) {
                        RU = SU;
                        break
                      }
                      eU("bracket")
                    }
                    for (xU = RU; NU.charCodeAt(xU - 1) === aU;) xU -= 1, ZU = !ZU
                  } while (ZU);
                  uU = ["brackets", NU.slice(SU, RU + 1), SU, RU], SU = RU
                } else RU = NU.indexOf(")", SU + 1), PU = NU.slice(SU, RU + 1), -1 === RU || fU.test(PU) ? uU = ["(", "(", SU] : (uU = ["brackets", PU, SU, RU], SU = RU);
                break;
              case UU:
              case pU:
                FU = lU === UU ? "'" : '"', RU = SU;
                do {
                  if (ZU = !1, RU = NU.indexOf(FU, RU + 1), -1 === RU) {
                    if (LU || YU) {
                      RU = SU + 1;
                      break
                    }
                    eU("string")
                  }
                  for (xU = RU; NU.charCodeAt(xU - 1) === aU;) xU -= 1, ZU = !ZU
                } while (ZU);
                uU = ["string", NU.slice(SU, RU + 1), SU, RU], SU = RU;
                break;
              case CU:
                rU.lastIndex = SU + 1, rU.test(NU), RU = 0 === rU.lastIndex ? NU.length - 1 : rU.lastIndex - 2, uU = ["at-word", NU.slice(SU, RU + 1), SU, RU], SU = RU;
                break;
              case aU:
                for (RU = SU, IU = !0; NU.charCodeAt(RU + 1) === aU;) RU += 1, IU = !IU;
                if (lU = NU.charCodeAt(RU + 1), IU && lU !== EU && lU !== XU && lU !== cU && lU !== HU && lU !== sU && lU !== dU && (RU += 1, WU.test(NU.charAt(RU)))) {
                  for (; WU.test(NU.charAt(RU + 1));) RU += 1;
                  NU.charCodeAt(RU + 1) === XU && (RU += 1)
                }
                uU = ["word", NU.slice(SU, RU + 1), SU, RU], SU = RU;
                break;
              default:
                lU === EU && NU.charCodeAt(SU + 1) === VU ? (RU = NU.indexOf("*/", SU + 2) + 1, 0 === RU && (LU || YU ? RU = NU.length : eU("comment")), uU = ["comment", NU.slice(SU, RU + 1), SU, RU], SU = RU) : (TU.lastIndex = SU + 1, TU.test(NU), RU = 0 === TU.lastIndex ? NU.length - 1 : TU.lastIndex - 2, uU = ["word", NU.slice(SU, RU + 1), SU, RU], iU.push(uU), SU = RU)
            }
            return SU++, uU
          },
          position: function() {
            return SU
          }
        }
      }, ba
    }

    function dE() {
      if (Ta) return ra;
      Ta = 1;
      let UU = UE();
      class pU extends UU {
        constructor(UU) {
          super(UU), this.type = "atrule"
        }
        append() {
          return this.proxyOf.nodes || (this.nodes = []), super.append(...arguments)
        }
        prepend() {
          return this.proxyOf.nodes || (this.nodes = []), super.prepend(...arguments)
        }
      }
      return ra = pU, pU.default = pU, UU.registerAtRule(pU), ra
    }

    function HE() {
      if (Wa) return fa;
      Wa = 1;
      let UU, pU, aU = UE();
      class EU extends aU {
        constructor(UU) {
          super(UU), this.type = "root", this.nodes || (this.nodes = [])
        }
        normalize(UU, pU, aU) {
          let EU = super.normalize(UU);
          if (pU)
            if ("prepend" === aU) this.nodes.length > 1 ? pU.raws.before = this.nodes[1].raws.before : delete pU.raws.before;
            else if (this.first !== pU)
            for (let cU of EU) cU.raws.before = pU.raws.before;
          return EU
        }
        removeChild(UU, pU) {
          let aU = this.index(UU);
          return !pU && 0 === aU && this.nodes.length > 1 && (this.nodes[1].raws.before = this.nodes[aU].raws.before), super.removeChild(UU)
        }
        toResult() {
          let aU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new UU(new pU, this, aU).stringify()
        }
      }
      return EU.registerLazyResult = pU => {
        UU = pU
      }, EU.registerProcessor = UU => {
        pU = UU
      }, fa = EU, EU.default = EU, aU.registerRoot(EU), fa
    }

    function sE() {
      if (la) return qa;
      la = 1;
      let UU = {
        comma: pU => UU.split(pU, [","], !0),
        space: pU => UU.split(pU, [" ", "\n", "\t"]),
        split(UU, pU, aU) {
          let EU = [],
            cU = "",
            XU = !1,
            dU = 0,
            HU = !1,
            sU = "",
            hU = !1;
          for (let DU of UU) hU ? hU = !1 : "\\" === DU ? hU = !0 : HU ? DU === sU && (HU = !1) : '"' === DU || "'" === DU ? (HU = !0, sU = DU) : "(" === DU ? dU += 1 : ")" === DU ? dU > 0 && (dU -= 1) : 0 === dU && pU.includes(DU) && (XU = !0), XU ? ("" !== cU && EU.push(cU.trim()), cU = "", XU = !1) : cU += DU;
          return (aU || "" !== cU) && EU.push(cU.trim()), EU
        }
      };
      return qa = UU, UU.default = UU, qa
    }

    function hE() {
      if (Fa) return Ra;
      Fa = 1;
      let UU = UE(),
        pU = sE();
      class aU extends UU {
        constructor(UU) {
          super(UU), this.type = "rule", this.nodes || (this.nodes = [])
        }
        get selectors() {
          return pU.comma(this.selector)
        }
        set selectors(UU) {
          let pU = this.selector ? this.selector.match(/,\s*/) : null,
            aU = pU ? pU[0] : "," + this.raw("between", "beforeOpen");
          this.selector = UU.join(aU)
        }
      }
      return Ra = aU, aU.default = aU, UU.registerRule(aU), Ra
    }

    function DE() {
      if (Ia) return Pa;
      Ia = 1;
      let UU = ka(),
        pU = XE(),
        aU = Oa(),
        EU = dE(),
        cU = HE(),
        XU = hE();
      const dU = {
        empty: !0,
        space: !0
      };

      function HU(UU) {
        for (let pU = UU.length - 1; pU >= 0; pU--) {
          let aU = UU[pU],
            EU = aU[3] || aU[2];
          if (EU) return EU
        }
      }
      return Pa = class {
        constructor(UU) {
          this.input = UU, this.root = new cU, this.current = this.root, this.spaces = "", this.semicolon = !1, this.createTokenizer(), this.root.source = {
            input: UU,
            start: {
              column: 1,
              line: 1,
              offset: 0
            }
          }
        }
        atrule(UU) {
          let pU, aU, cU, XU = new EU;
          XU.name = UU[1].slice(1), "" === XU.name && this.unnamedAtrule(XU, UU), this.init(XU, UU[2]);
          let dU = !1,
            HU = !1,
            sU = [],
            hU = [];
          for (; !this.tokenizer.endOfFile();) {
            if (pU = (UU = this.tokenizer.nextToken())[0], "(" === pU || "[" === pU ? hU.push("(" === pU ? ")" : "]") : "{" === pU && hU.length > 0 ? hU.push("}") : pU === hU[hU.length - 1] && hU.pop(), 0 === hU.length) {
              if (";" === pU) {
                XU.source.end = this.uC(UU[2]), XU.source.end.offset++, this.semicolon = !0;
                break
              }
              if ("{" === pU) {
                HU = !0;
                break
              }
              if ("}" === pU) {
                if (sU.length > 0) {
                  for (cU = sU.length - 1, aU = sU[cU]; aU && "space" === aU[0];) aU = sU[--cU];
                  aU && (XU.source.end = this.uC(aU[3] || aU[2]), XU.source.end.offset++)
                }
                this.end(UU);
                break
              }
              sU.push(UU)
            } else sU.push(UU);
            if (this.tokenizer.endOfFile()) {
              dU = !0;
              break
            }
          }
          XU.raws.between = this.spacesAndCommentsFromEnd(sU), sU.length ? (XU.raws.afterName = this.spacesAndCommentsFromStart(sU), this.raw(XU, "params", sU), dU && (UU = sU[sU.length - 1], XU.source.end = this.uC(UU[3] || UU[2]), XU.source.end.offset++, this.spaces = XU.raws.between, XU.raws.between = "")) : (XU.raws.afterName = "", XU.params = ""), HU && (XU.nodes = [], this.current = XU)
        }
        checkMissedSemicolon(UU) {
          let pU = this.colon(UU);
          if (!1 === pU) return;
          let aU, EU = 0;
          for (let cU = pU - 1; cU >= 0 && (aU = UU[cU], "space" === aU[0] || (EU += 1, 2 !== EU)); cU--);
          throw this.input.error("Missed semicolon", "word" === aU[0] ? aU[3] + 1 : aU[2])
        }
        colon(UU) {
          let pU, aU, EU, cU = 0;
          for (let [XU, dU] of UU.entries()) {
            if (pU = dU, aU = pU[0], "(" === aU && (cU += 1), ")" === aU && (cU -= 1), 0 === cU && ":" === aU) {
              if (EU) {
                if ("word" === EU[0] && "progid" === EU[1]) continue;
                return XU
              }
              this.doubleColon(pU)
            }
            EU = pU
          }
          return !1
        }
        comment(UU) {
          let pU = new aU;
          this.init(pU, UU[2]), pU.source.end = this.uC(UU[3] || UU[2]), pU.source.end.offset++;
          let EU = UU[1].slice(2, -2);
          if (/^\s*$/.test(EU)) pU.text = "", pU.raws.left = EU, pU.raws.right = "";
          else {
            let UU = EU.match(/^(\s*)([^]*\S)(\s*)$/);
            pU.text = UU[2], pU.raws.left = UU[1], pU.raws.right = UU[3]
          }
        }
        createTokenizer() {
          this.tokenizer = pU(this.input)
        }
        decl(pU, aU) {
          let EU = new UU;
          this.init(EU, pU[0][2]);
          let cU, XU = pU[pU.length - 1];
          for (";" === XU[0] && (this.semicolon = !0, pU.pop()), EU.source.end = this.uC(XU[3] || XU[2] || HU(pU)), EU.source.end.offset++;
            "word" !== pU[0][0];) 1 === pU.length && this.unknownWord(pU), EU.raws.before += pU.shift()[1];
          for (EU.source.start = this.uC(pU[0][2]), EU.prop = ""; pU.length;) {
            let UU = pU[0][0];
            if (":" === UU || "space" === UU || "comment" === UU) break;
            EU.prop += pU.shift()[1]
          }
          for (EU.raws.between = ""; pU.length;) {
            if (cU = pU.shift(), ":" === cU[0]) {
              EU.raws.between += cU[1];
              break
            }
            "word" === cU[0] && /\w/.test(cU[1]) && this.unknownWord([cU]), EU.raws.between += cU[1]
          }
          "_" !== EU.prop[0] && "*" !== EU.prop[0] || (EU.raws.before += EU.prop[0], EU.prop = EU.prop.slice(1));
          let dU, sU = [];
          for (; pU.length && (dU = pU[0][0], "space" === dU || "comment" === dU);) sU.push(pU.shift());
          this.precheckMissedSemicolon(pU);
          for (let UU = pU.length - 1; UU >= 0; UU--) {
            if (cU = pU[UU], "!important" === cU[1].toLowerCase()) {
              EU.important = !0;
              let aU = this.stringFrom(pU, UU);
              aU = this.spacesFromEnd(pU) + aU, " !important" !== aU && (EU.raws.important = aU);
              break
            }
            if ("important" === cU[1].toLowerCase()) {
              let aU = pU.slice(0),
                cU = "";
              for (let pU = UU; pU > 0; pU--) {
                let UU = aU[pU][0];
                if (0 === cU.trim().indexOf("!") && "space" !== UU) break;
                cU = aU.pop()[1] + cU
              }
              0 === cU.trim().indexOf("!") && (EU.important = !0, EU.raws.important = cU, pU = aU)
            }
            if ("space" !== cU[0] && "comment" !== cU[0]) break
          }
          pU.some((UU => "space" !== UU[0] && "comment" !== UU[0])) && (EU.raws.between += sU.map((UU => UU[1])).join(""), sU = []), this.raw(EU, "value", sU.concat(pU), aU), EU.value.includes(":") && !aU && this.checkMissedSemicolon(pU)
        }
        doubleColon(UU) {
          throw this.input.error("Double colon", {
            offset: UU[2]
          }, {
            offset: UU[2] + UU[1].length
          })
        }
        emptyRule(UU) {
          let pU = new XU;
          this.init(pU, UU[2]), pU.selector = "", pU.raws.between = "", this.current = pU
        }
        end(UU) {
          this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.semicolon = !1, this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.spaces = "", this.current.parent ? (this.current.source.end = this.uC(UU[2]), this.current.source.end.offset++, this.current = this.current.parent) : this.unexpectedClose(UU)
        }
        endFile() {
          this.current.parent && this.unclosedBlock(), this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.root.source.end = this.uC(this.tokenizer.position())
        }
        freeSemicolon(UU) {
          if (this.spaces += UU[1], this.current.nodes) {
            let UU = this.current.nodes[this.current.nodes.length - 1];
            UU && "rule" === UU.type && !UU.raws.ownSemicolon && (UU.raws.ownSemicolon = this.spaces, this.spaces = "")
          }
        }
        uC(UU) {
          let pU = this.input.fromOffset(UU);
          return {
            column: pU.col,
            line: pU.line,
            offset: UU
          }
        }
        init(UU, pU) {
          this.current.push(UU), UU.source = {
            input: this.input,
            start: this.uC(pU)
          }, UU.raws.before = this.spaces, this.spaces = "", "comment" !== UU.type && (this.semicolon = !1)
        }
        other(UU) {
          let pU = !1,
            aU = null,
            EU = !1,
            cU = null,
            XU = [],
            dU = UU[1].startsWith("--"),
            HU = [],
            sU = UU;
          for (; sU;) {
            if (aU = sU[0], HU.push(sU), "(" === aU || "[" === aU) cU || (cU = sU), XU.push("(" === aU ? ")" : "]");
            else if (dU && EU && "{" === aU) cU || (cU = sU), XU.push("}");
            else if (0 === XU.length) {
              if (";" === aU) {
                if (EU) return void this.decl(HU, dU);
                break
              }
              if ("{" === aU) return void this.rule(HU);
              if ("}" === aU) {
                this.tokenizer.back(HU.pop()), pU = !0;
                break
              }
              ":" === aU && (EU = !0)
            } else aU === XU[XU.length - 1] && (XU.pop(), 0 === XU.length && (cU = null));
            sU = this.tokenizer.nextToken()
          }
          if (this.tokenizer.endOfFile() && (pU = !0), XU.length > 0 && this.unclosedBracket(cU), pU && EU) {
            if (!dU)
              for (; HU.length && (sU = HU[HU.length - 1][0], "space" === sU || "comment" === sU);) this.tokenizer.back(HU.pop());
            this.decl(HU, dU)
          } else this.unknownWord(HU)
        }
        parse() {
          let UU;
          for (; !this.tokenizer.endOfFile();) switch (UU = this.tokenizer.nextToken(), UU[0]) {
            case "space":
              this.spaces += UU[1];
              break;
            case ";":
              this.freeSemicolon(UU);
              break;
            case "}":
              this.end(UU);
              break;
            case "comment":
              this.comment(UU);
              break;
            case "at-word":
              this.atrule(UU);
              break;
            case "{":
              this.emptyRule(UU);
              break;
            default:
              this.other(UU)
          }
          this.endFile()
        }
        precheckMissedSemicolon() {}
        raw(UU, pU, aU, EU) {
          let cU, XU, HU, sU, hU = aU.length,
            DU = "",
            vU = !0;
          for (let AU = 0; AU < hU; AU += 1) cU = aU[AU], XU = cU[0], "space" !== XU || AU !== hU - 1 || EU ? "comment" === XU ? (sU = aU[AU - 1] ? aU[AU - 1][0] : "empty", HU = aU[AU + 1] ? aU[AU + 1][0] : "empty", dU[sU] || dU[HU] || "," === DU.slice(-1) ? vU = !1 : DU += cU[1]) : DU += cU[1] : vU = !1;
          if (!vU) {
            let EU = aU.reduce(((UU, pU) => UU + pU[1]), "");
            UU.raws[pU] = {
              raw: EU,
              value: DU
            }
          }
          UU[pU] = DU
        }
        rule(UU) {
          UU.pop();
          let pU = new XU;
          this.init(pU, UU[0][2]), pU.raws.between = this.spacesAndCommentsFromEnd(UU), this.raw(pU, "selector", UU), this.current = pU
        }
        spacesAndCommentsFromEnd(UU) {
          let pU, aU = "";
          for (; UU.length && (pU = UU[UU.length - 1][0], "space" === pU || "comment" === pU);) aU = UU.pop()[1] + aU;
          return aU
        }
        spacesAndCommentsFromStart(UU) {
          let pU, aU = "";
          for (; UU.length && (pU = UU[0][0], "space" === pU || "comment" === pU);) aU += UU.shift()[1];
          return aU
        }
        spacesFromEnd(UU) {
          let pU, aU = "";
          for (; UU.length && (pU = UU[UU.length - 1][0], "space" === pU);) aU = UU.pop()[1] + aU;
          return aU
        }
        stringFrom(UU, pU) {
          let aU = "";
          for (let EU = pU; EU < UU.length; EU++) aU += UU[EU][1];
          return UU.splice(pU, UU.length - pU), aU
        }
        unclosedBlock() {
          let UU = this.current.source.start;
          throw this.input.error("Unclosed block", UU.line, UU.column)
        }
        unclosedBracket(UU) {
          throw this.input.error("Unclosed bracket", {
            offset: UU[2]
          }, {
            offset: UU[2] + 1
          })
        }
        unexpectedClose(UU) {
          throw this.input.error("Unexpected }", {
            offset: UU[2]
          }, {
            offset: UU[2] + 1
          })
        }
        unknownWord(UU) {
          throw this.input.error("Unknown word", {
            offset: UU[0][2]
          }, {
            offset: UU[0][2] + UU[0][1].length
          })
        }
        unnamedAtrule(UU, pU) {
          throw this.input.error("At-rule without name", {
            offset: pU[2]
          }, {
            offset: pU[2] + pU[1].length
          })
        }
      }
    }

    function vE() {
      if (xa) return Za;
      xa = 1;
      let UU = UE(),
        pU = DE(),
        aU = ma();

      function EU(UU, EU) {
        let cU = new aU(UU, EU),
          XU = new pU(cU);
        try {
          XU.parse()
        } catch (dU) {
          throw dU
        }
        return XU.root
      }
      return Za = EU, EU.default = EU, UU.registerParse(EU), Za
    }

    function AE() {
      if (Ba) return za;
      Ba = 1;
      let {
        isClean: UU,
        my: pU
      } = Qa(), aU = wa(), EU = Ja(), cU = UE(), XU = pE(), dU = (aE(), cE()), HU = vE(), sU = HE();
      const hU = {
          atrule: "AtRule",
          comment: "Comment",
          decl: "Declaration",
          document: "Document",
          root: "Root",
          rule: "Rule"
        },
        DU = {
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
        vU = {
          Once: !0,
          postcssPlugin: !0,
          prepare: !0
        };

      function AU(UU) {
        return "object" === typeof UU && "function" === typeof UU.then
      }

      function nU(UU) {
        let pU = !1,
          aU = hU[UU.type];
        return "decl" === UU.type ? pU = UU.prop.toLowerCase() : "atrule" === UU.type && (pU = UU.name.toLowerCase()), pU && UU.append ? [aU, aU + "-" + pU, 0, aU + "Exit", aU + "Exit-" + pU] : pU ? [aU, aU + "-" + pU, aU + "Exit", aU + "Exit-" + pU] : UU.append ? [aU, 0, aU + "Exit"] : [aU, aU + "Exit"]
      }

      function MU(UU) {
        let pU;
        return pU = "document" === UU.type ? ["Document", 0, "DocumentExit"] : "root" === UU.type ? ["Root", 0, "RootExit"] : nU(UU), {
          eventIndex: 0,
          events: pU,
          iterator: 0,
          node: UU,
          visitorIndex: 0,
          visitors: []
        }
      }

      function KU(pU) {
        return pU[UU] = !1, pU.nodes && pU.nodes.forEach((UU => KU(UU))), pU
      }
      let VU = {};
      class bU {
        constructor(UU, aU, EU) {
          let XU;
          if (this.stringified = !1, this.processed = !1, "object" !== typeof aU || null === aU || "root" !== aU.type && "document" !== aU.type)
            if (aU instanceof bU || aU instanceof dU) XU = KU(aU.root), aU.map && ("undefined" === typeof EU.map && (EU.map = {}), EU.map.inline || (EU.map.inline = !1), EU.map.prev = aU.map);
            else {
              let UU = HU;
              EU.syntax && (UU = EU.syntax.parse), EU.parser && (UU = EU.parser), UU.parse && (UU = UU.parse);
              try {
                XU = UU(aU, EU)
              } catch (sU) {
                this.processed = !0, this.error = sU
              }
              XU && !XU[pU] && cU.rebuild(XU)
            }
          else XU = KU(aU);
          this.result = new dU(UU, XU, EU), this.helpers = {
            ...VU,
            postcss: VU,
            result: this.result
          }, this.plugins = this.processor.plugins.map((UU => "object" === typeof UU && UU.prepare ? {
            ...UU,
            ...UU.prepare(this.result)
          } : UU))
        }
        async () {
          return this.error ? Promise.reject(this.error) : this.processed ? Promise.resolve(this.result) : (this.processing || (this.processing = this.runAsync()), this.processing)
        } catch (UU) {
          return this.async().catch(UU)
        } finally(UU) {
          return this.async().then(UU, UU)
        }
        getAsyncError() {
          throw new Error("Use process(css).then(cb) to work with async plugins")
        }
        handleError(UU, pU) {
          let aU = this.result.lastPlugin;
          try {
            pU && pU.addToError(UU), this.error = UU, "CssSyntaxError" !== UU.name || UU.plugin ? aU.postcssVersion : (UU.plugin = aU.postcssPlugin, UU.setMessage())
          } catch (EU) {
            console && console.error && console.error(EU)
          }
          return UU
        }
        prepareVisitors() {
          this.listeners = {};
          let UU = (UU, pU, aU) => {
            this.listeners[pU] || (this.listeners[pU] = []), this.listeners[pU].push([UU, aU])
          };
          for (let pU of this.plugins)
            if ("object" === typeof pU)
              for (let aU in pU) {
                if (!DU[aU] && /^[A-Z]/.test(aU)) throw new Error(`Unknown event ${aU} in ${pU.postcssPlugin}. Try to update PostCSS (${this.processor.version} now).`);
                if (!vU[aU])
                  if ("object" === typeof pU[aU])
                    for (let EU in pU[aU]) UU(pU, "*" === EU ? aU : aU + "-" + EU.toLowerCase(), pU[aU][EU]);
                  else "function" === typeof pU[aU] && UU(pU, aU, pU[aU])
              }
          this.hasListener = Object.keys(this.listeners).length > 0
        }
        async runAsync() {
          this.plugin = 0;
          for (let UU = 0; UU < this.plugins.length; UU++) {
            let aU = this.plugins[UU],
              EU = this.runOnRoot(aU);
            if (AU(EU)) try {
              await EU
            } catch (pU) {
              throw this.handleError(pU)
            }
          }
          if (this.prepareVisitors(), this.hasListener) {
            let pU = this.result.root;
            for (; !pU[UU];) {
              pU[UU] = !0;
              let EU = [MU(pU)];
              for (; EU.length > 0;) {
                let UU = this.visitTick(EU);
                if (AU(UU)) try {
                  await UU
                } catch (aU) {
                  let UU = EU[EU.length - 1].node;
                  throw this.handleError(aU, UU)
                }
              }
            }
            if (this.listeners.OnceExit)
              for (let [UU, EU] of this.listeners.OnceExit) {
                this.result.lastPlugin = UU;
                try {
                  if ("document" === pU.type) {
                    let UU = pU.nodes.map((UU => EU(UU, this.helpers)));
                    await Promise.all(UU)
                  } else await EU(pU, this.helpers)
                } catch (aU) {
                  throw this.handleError(aU)
                }
              }
          }
          return this.processed = !0, this.stringify()
        }
        runOnRoot(UU) {
          this.result.lastPlugin = UU;
          try {
            if ("object" === typeof UU && UU.Once) {
              if ("document" === this.result.root.type) {
                let pU = this.result.root.nodes.map((pU => UU.Once(pU, this.helpers)));
                return AU(pU[0]) ? Promise.all(pU) : pU
              }
              return UU.Once(this.result.root, this.helpers)
            }
            if ("function" === typeof UU) return UU(this.result.root, this.result)
          } catch (pU) {
            throw this.handleError(pU)
          }
        }
        stringify() {
          if (this.error) throw this.error;
          if (this.stringified) return this.result;
          this.stringified = !0, this.sync();
          let UU = this.result.opts,
            pU = EU;
          UU.syntax && (pU = UU.syntax.stringify), UU.stringifier && (pU = UU.stringifier), pU.stringify && (pU = pU.stringify);
          let cU = new aU(pU, this.result.root, this.result.opts).generate();
          return this.result.css = cU[0], this.result.map = cU[1], this.result
        }
        sync() {
          if (this.error) throw this.error;
          if (this.processed) return this.result;
          if (this.processed = !0, this.processing) throw this.getAsyncError();
          for (let UU of this.plugins) {
            if (AU(this.runOnRoot(UU))) throw this.getAsyncError()
          }
          if (this.prepareVisitors(), this.hasListener) {
            let pU = this.result.root;
            for (; !pU[UU];) pU[UU] = !0, this.walkSync(pU);
            if (this.listeners.OnceExit)
              if ("document" === pU.type)
                for (let UU of pU.nodes) this.visitSync(this.listeners.OnceExit, UU);
              else this.visitSync(this.listeners.OnceExit, pU)
          }
          return this.result
        }
        then(UU, pU) {
          return this.async().then(UU, pU)
        }
        toString() {
          return this.css
        }
        visitSync(UU, pU) {
          for (let [EU, cU] of UU) {
            let UU;
            this.result.lastPlugin = EU;
            try {
              UU = cU(pU, this.helpers)
            } catch (aU) {
              throw this.handleError(aU, pU.proxyOf)
            }
            if ("root" !== pU.type && "document" !== pU.type && !pU.parent) return !0;
            if (AU(UU)) throw this.getAsyncError()
          }
        }
        visitTick(pU) {
          let aU = pU[pU.length - 1],
            {
              node: EU,
              visitors: cU
            } = aU;
          if ("root" !== EU.type && "document" !== EU.type && !EU.parent) return void pU.pop();
          if (cU.length > 0 && aU.visitorIndex < cU.length) {
            let [UU, pU] = cU[aU.visitorIndex];
            aU.visitorIndex += 1, aU.visitorIndex === cU.length && (aU.visitors = [], aU.visitorIndex = 0), this.result.lastPlugin = UU;
            try {
              return pU(EU.toProxy(), this.helpers)
            } catch (dU) {
              throw this.handleError(dU, EU)
            }
          }
          if (0 !== aU.iterator) {
            let cU, XU = aU.iterator;
            for (; cU = EU.nodes[EU.indexes[XU]];)
              if (EU.indexes[XU] += 1, !cU[UU]) return cU[UU] = !0, void pU.push(MU(cU));
            aU.iterator = 0, delete EU.indexes[XU]
          }
          let XU = aU.events;
          for (; aU.eventIndex < XU.length;) {
            let pU = XU[aU.eventIndex];
            if (aU.eventIndex += 1, 0 === pU) return void(EU.nodes && EU.nodes.length && (EU[UU] = !0, aU.iterator = EU.getIterator()));
            if (this.listeners[pU]) return void(aU.visitors = this.listeners[pU])
          }
          pU.pop()
        }
        walkSync(pU) {
          pU[UU] = !0;
          let aU = nU(pU);
          for (let EU of aU)
            if (0 === EU) pU.nodes && pU.each((pU => {
              pU[UU] || this.walkSync(pU)
            }));
            else {
              let UU = this.listeners[EU];
              if (UU && this.visitSync(UU, pU.toProxy())) return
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
      return bU.registerPostcss = UU => {
        VU = UU
      }, za = bU, bU.default = bU, sU.registerLazyResult(bU), XU.registerLazyResult(bU), za
    }

    function nE() {
      if (Ya) return ua;
      Ya = 1;
      let UU = wa(),
        pU = Ja(),
        aU = (aE(), vE());
      const EU = cE();
      class cU {
        constructor(aU, cU, XU) {
          let dU;
          cU = cU.toString(), this.stringified = !1, this._processor = aU, this._css = cU, this._opts = XU, this._map = void 0;
          let HU = pU;
          this.result = new EU(this._processor, dU, this._opts), this.result.css = cU;
          let sU = this;
          Object.defineProperty(this.result, "root", {
            get: () => sU.root
          });
          let hU = new UU(HU, dU, this._opts, cU);
          if (hU.isMap()) {
            let [UU, pU] = hU.generate();
            UU && (this.result.css = UU), pU && (this.result.map = pU)
          } else hU.clearAnnotation(), this.result.css = hU.css
        }
        async () {
          return this.error ? Promise.reject(this.error) : Promise.resolve(this.result)
        } catch (UU) {
          return this.async().catch(UU)
        } finally(UU) {
          return this.async().then(UU, UU)
        }
        sync() {
          if (this.error) throw this.error;
          return this.result
        }
        then(UU, pU) {
          return this.async().then(UU, pU)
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
          let UU, pU = aU;
          try {
            UU = pU(this._css, this._opts)
          } catch (EU) {
            this.error = EU
          }
          if (this.error) throw this.error;
          return this._root = UU, UU
        }
        get[Symbol.toStringTag]() {
          return "NoWorkResult"
        }
      }
      return ua = cU, cU.default = cU, ua
    }

    function ME() {
      if (La) return Na;
      La = 1;
      let UU = nE(),
        pU = AE(),
        aU = pE(),
        EU = HE();
      class cU {
        constructor() {
          let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
          this.version = "8.4.38", this.plugins = this.normalize(UU)
        }
        normalize(UU) {
          let pU = [];
          for (let aU of UU)
            if (!0 === aU.postcss ? aU = aU() : aU.postcss && (aU = aU.postcss), "object" === typeof aU && Array.isArray(aU.plugins)) pU = pU.concat(aU.plugins);
            else if ("object" === typeof aU && aU.postcssPlugin) pU.push(aU);
          else if ("function" === typeof aU) pU.push(aU);
          else {
            if ("object" !== typeof aU || !aU.parse && !aU.stringify) throw new Error(aU + " is not a PostCSS plugin")
          }
          return pU
        }
        process(aU) {
          let EU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          return this.plugins.length || EU.parser || EU.stringifier || EU.syntax ? new pU(this, aU, EU) : new UU(this, aU, EU)
        }
        use(UU) {
          return this.plugins = this.plugins.concat(this.normalize([UU])), this
        }
      }
      return Na = cU, cU.default = cU, EU.registerProcessor(cU), aU.registerProcessor(cU), Na
    }

    function KE() {
      if (Sa) return Ga;
      Sa = 1;
      let UU = ka(),
        pU = ga(),
        aU = Oa(),
        EU = dE(),
        cU = ma(),
        XU = HE(),
        dU = hE();

      function HU(sU, hU) {
        if (Array.isArray(sU)) return sU.map((UU => HU(UU)));
        let {
          inputs: DU,
          ...vU
        } = sU;
        if (DU) {
          hU = [];
          for (let UU of DU) {
            let aU = {
              ...UU,
              __proto__: cU.prototype
            };
            aU.map && (aU.map = {
              ...aU.map,
              __proto__: pU.prototype
            }), hU.push(aU)
          }
        }
        if (vU.nodes && (vU.nodes = sU.nodes.map((UU => HU(UU, hU)))), vU.source) {
          let {
            inputId: UU,
            ...pU
          } = vU.source;
          vU.source = pU, null != UU && (vU.source.input = hU[UU])
        }
        if ("root" === vU.type) return new XU(vU);
        if ("decl" === vU.type) return new UU(vU);
        if ("rule" === vU.type) return new dU(vU);
        if ("comment" === vU.type) return new aU(vU);
        if ("atrule" === vU.type) return new EU(vU);
        throw new Error("Unknown node type: " + sU.type)
      }
      return Ga = HU, HU.default = HU, Ga
    }
    const VE = xp(function() {
      if (ja) return ia;
      ja = 1;
      let UU = ip(),
        pU = ka(),
        aU = AE(),
        EU = UE(),
        cU = ME(),
        XU = Ja(),
        dU = KE(),
        HU = pE(),
        sU = EE(),
        hU = Oa(),
        DU = dE(),
        vU = cE(),
        AU = ma(),
        nU = vE(),
        MU = sE(),
        KU = hE(),
        VU = HE(),
        bU = ya();

      function CU() {
        for (var UU = arguments.length, pU = new Array(UU), aU = 0; aU < UU; aU++) pU[aU] = arguments[aU];
        return 1 === pU.length && Array.isArray(pU[0]) && (pU = pU[0]), new cU(pU)
      }
      return CU.plugin = function(UU, pU) {
        let aU, EU = !1;

        function XU() {
          console && console.warn && !EU && (EU = !0, console.warn(UU + ": postcss.plugin was deprecated. Migration guide:\nhttps://evilmartians.com/chronicles/postcss-8-plugin-migration"), {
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
          }.LANG.startsWith("cn") && console.warn(UU + ": \u91cc\u9762 postcss.plugin \u88ab\u5f03\u7528. \u8fc1\u79fb\u6307\u5357:\nhttps://www.w3ctech.com/topic/2226"));
          let aU = pU(...arguments);
          return aU.postcssPlugin = UU, aU.postcssVersion = (new cU).version, aU
        }
        return Object.defineProperty(XU, "postcss", {
          get: () => (aU || (aU = XU()), aU)
        }), XU.process = function(UU, pU, aU) {
          return CU([XU(aU)]).process(UU, pU)
        }, XU
      }, CU.stringify = XU, CU.parse = nU, CU.fromJSON = dU, CU.list = MU, CU.comment = UU => new hU(UU), CU.atRule = UU => new DU(UU), CU.decl = UU => new pU(UU), CU.rule = UU => new KU(UU), CU.root = UU => new VU(UU), CU.document = UU => new HU(UU), CU.CssSyntaxError = UU, CU.Declaration = pU, CU.Container = EU, CU.Processor = cU, CU.Document = HU, CU.Comment = hU, CU.Warning = sU, CU.AtRule = DU, CU.Result = vU, CU.Input = AU, CU.Rule = KU, CU.Root = VU, CU.Node = bU, aU.registerPostcss(CU), ia = CU, CU.default = CU, ia
    }());
    VE.stringify, VE.fromJSON, VE.plugin, VE.parse, VE.list, VE.document, VE.comment, VE.atRule, VE.rule, VE.decl, VE.root, VE.CssSyntaxError, VE.Declaration, VE.Container, VE.Processor, VE.Document, VE.Comment, VE.Warning, VE.AtRule, VE.Result, VE.Input, VE.Rule, VE.Root, VE.Node;
    const bE = {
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

    function CE(UU) {
      let pU = bE[UU.tagName] ? bE[UU.tagName] : UU.tagName;
      return "link" === pU && UU.attributes._cssText && (pU = "style"), pU
    }

    function rE(UU, pU) {
      const aU = null == pU ? void 0 : pU.stylesWithHoverClass.get(UU);
      if (aU) return aU;
      let EU = UU;
      try {
        EU = VE([Ip, Zp]).process(UU).css
      } catch (cU) {
        console.warn("Failed to adapt css for replay", cU)
      }
      return null == pU || pU.stylesWithHoverClass.set(UU, EU), EU
    }

    function TE() {
      return {
        stylesWithHoverClass: new Map
      }
    }
    const fE = "rrweb-snapshot.createSandboxedIframe() requires root to be connected to a document before creating a sandboxed iframe.",
      WE = new WeakSet;

    function qE(UU) {
      if (!UU || "IFRAME" !== UU.tagName) return !1;
      if (!("sandbox" in UU)) return !1;
      const pU = Array.from(UU.sandbox);
      return 1 === pU.length && "allow-same-origin" === pU[0]
    }

    function lE(UU) {
      if (UU.UNSAFE_allowUnprotectedRebuild) return;
      const pU = UU.doc.defaultView;
      if (pU && (!WE.has(UU.doc) || !qE(pU.frameElement))) throw new Error("rrweb-snapshot.rebuild() cannot rebuild into an unprotected browser document. Use rebuildIntoSandboxedIframe() or set UNSAFE_allowUnprotectedRebuild: true only when you accept the script-execution risk.")
    }

    function RE(UU, pU, aU, EU) {
      const cU = [];
      for (const hU of UU.childNodes) hU.type === DU.Text && cU.push(hU);
      const XU = pU.split("/* rr_split */");
      for (; XU.length > 1 && XU.length > cU.length;) XU.splice(-2, 2, XU.slice(-2).join(""));
      let dU = "";
      aU && (dU = rE(XU.join(""), EU));
      let HU = 0,
        sU = -1;
      for (let hU = 0; hU < cU.length && hU !== XU.length; hU++) {
        const UU = cU[hU];
        let pU = XU[hU];
        const EU = hU < XU.length - 1 ? XU[hU + 1] : null;
        if (aU && EU) {
          let UU = HU,
            aU = EU.length;
          aU = Math.min(aU, 30);
          let cU = !1;
          for (; aU > 2; aU--) {
            const pU = EU.substring(0, aU),
              XU = dU.substring(HU).indexOf(pU);
            if (cU = -1 !== XU, cU) {
              UU += XU;
              break
            }
          }
          cU || (UU += pU.length), pU = dU.substring(HU, UU), HU = UU
        } else aU && (pU = dU.substring(HU)); - 1 !== sU && (pU = pU.substring(sU)), EU && (-1 !== sU || pU.endsWith("0p") && EU.startsWith("x")) && (sU = EU.indexOf("}"), -1 !== sU && (sU += 1, pU += EU.substring(0, sU))), UU.textContent = pU
      }
    }

    function FE(UU, pU, aU, EU) {
      const {
        doc: cU,
        hackCss: XU,
        cache: dU
      } = EU;
      UU.childNodes.length ? RE(UU, aU, XU, dU) : (XU && (aU = rE(aU, dU)), pU.appendChild(cU.createTextNode(aU)))
    }

    function PE(UU, pU) {
      var aU;
      const {
        doc: EU,
        hackCss: cU,
        cache: XU
      } = pU;
      switch (UU.type) {
        case DU.Document:
          return EU.implementation.createDocument(null, "", null);
        case DU.DocumentType:
          return EU.implementation.createDocumentType(UU.name || "html", UU.publicId, UU.systemId);
        case DU.Element: {
          const cU = CE(UU);
          let XU;
          UU.isSVG ? XU = EU.createElementNS("http://www.w3.org/2000/svg", cU) : (UU.isCustom && (null == (aU = EU.defaultView) ? void 0 : aU.customElements) && !EU.defaultView.customElements.get(UU.tagName) && EU.defaultView.customElements.define(UU.tagName, class extends EU.defaultView.HTMLElement {}), XU = EU.createElement(cU));
          const HU = {};
          for (const aU in UU.attributes) {
            if (!Object.prototype.hasOwnProperty.call(UU.attributes, aU)) continue;
            let sU = UU.attributes[aU];
            if (("option" !== cU || "selected" !== aU || !1 !== sU) && null !== sU)
              if (!0 === sU && (sU = ""), aU.startsWith("rr_")) HU[aU] = sU;
              else {
                if ("string" !== typeof sU);
                else {
                  if ("style" === cU && "_cssText" === aU) {
                    FE(UU, XU, sU, pU);
                    continue
                  }
                  if ("textarea" === cU && "value" === aU) {
                    XU.appendChild(EU.createTextNode(sU)), UU.childNodes = [];
                    continue
                  }
                }
                try {
                  if (UU.isSVG && "xlink:href" === aU) XU.setAttributeNS("http://www.w3.org/1999/xlink", aU, sU.toString());
                  else if ("onload" === aU || "onclick" === aU || "onmouse" === aU.substring(0, 7)) XU.setAttribute("_" + aU, sU.toString());
                  else {
                    if ("meta" === cU && "Content-Security-Policy" === UU.attributes["http-equiv"] && "content" === aU) {
                      XU.setAttribute("csp-content", sU.toString());
                      continue
                    }
                    "link" === cU && ("preload" === UU.attributes.rel && "script" === UU.attributes.as || "modulepreload" === UU.attributes.rel) || "link" === cU && "prefetch" === UU.attributes.rel && "string" === typeof UU.attributes.href && "js" === SU(UU.attributes.href) || ("img" === cU && UU.attributes.srcset && UU.attributes.rr_dataURL ? XU.setAttribute("rrweb-original-srcset", UU.attributes.srcset) : XU.setAttribute(aU, sU.toString()))
                  }
                } catch (dU) {}
              }
          }
          for (const pU in HU) {
            const aU = HU[pU];
            if ("canvas" === cU && "rr_dataURL" === pU) {
              const UU = EU.createElement("img");
              UU.onload = () => {
                const pU = XU.getContext("2d");
                pU && pU.drawImage(UU, 0, 0, UU.width, UU.height)
              }, UU.src = aU.toString(), XU.RRNodeType && (XU.rr_dataURL = aU.toString())
            } else if ("img" === cU && "rr_dataURL" === pU) {
              const pU = XU;
              pU.currentSrc.startsWith("data:") || (pU.setAttribute("rrweb-original-src", UU.attributes.src), pU.src = aU.toString())
            }
            if ("rr_width" === pU) XU.style.setProperty("width", aU.toString());
            else if ("rr_height" === pU) XU.style.setProperty("height", aU.toString());
            else if ("rr_mediaCurrentTime" === pU && "number" === typeof aU) XU.currentTime = aU;
            else if ("rr_mediaState" === pU) switch (aU) {
              case "played":
                XU.play().catch((UU => console.warn("media playback error", UU)));
                break;
              case "paused":
                XU.pause()
            } else "rr_mediaPlaybackRate" === pU && "number" === typeof aU ? XU.playbackRate = aU : "rr_mediaMuted" === pU && "boolean" === typeof aU ? XU.muted = aU : "rr_mediaLoop" === pU && "boolean" === typeof aU ? XU.loop = aU : "rr_mediaVolume" === pU && "number" === typeof aU ? XU.volume = aU : "rr_open_mode" === pU && XU.setAttribute("rr_open_mode", aU)
          }
          if (UU.isShadowHost)
            if (XU.shadowRoot)
              for (; XU.shadowRoot.firstChild;) XU.shadowRoot.removeChild(XU.shadowRoot.firstChild);
            else XU.attachShadow({
              mode: "open"
            });
          return "input" !== cU && "textarea" !== cU || XU.setAttribute("autocomplete", "off"), XU
        }
        case DU.Text:
          return UU.isStyle && cU ? EU.createTextNode(rE(UU.textContent, XU)) : EU.createTextNode(UU.textContent);
        case DU.CDATA:
          return EU.createCDATASection(UU.textContent);
        case DU.Comment:
          return EU.createComment(UU.textContent);
        default:
          return null
      }
    }

    function IE(UU, pU) {
      const {
        doc: aU,
        mirror: EU,
        skipChild: cU = !1,
        hackCss: XU = !0,
        afterAppend: dU,
        cache: HU
      } = pU;
      if (EU.has(UU.id)) {
        const pU = EU.getNode(UU.id),
          aU = EU.getMeta(pU);
        if (hU = UU, (sU = aU) && hU && sU.type === hU.type && (sU.type === DU.Document ? sU.compatMode === hU.compatMode : sU.type === DU.DocumentType ? sU.name === hU.name && sU.publicId === hU.publicId && sU.systemId === hU.systemId : sU.type === DU.Comment || sU.type === DU.Text || sU.type === DU.CDATA ? sU.textContent === hU.textContent : sU.type === DU.Element && sU.tagName === hU.tagName && JSON.stringify(sU.attributes) === JSON.stringify(hU.attributes) && sU.isSVG === hU.isSVG && sU.needBlock === hU.needBlock)) return EU.getNode(UU.id)
      }
      var sU, hU;
      let vU = PE(UU, {
        doc: aU,
        hackCss: XU,
        cache: HU
      });
      if (!vU) return null;
      if (UU.rootId && EU.getNode(UU.rootId) !== aU && EU.replace(UU.rootId, aU), UU.type === DU.Document && (aU.close(), aU.open(), "BackCompat" === UU.compatMode && UU.childNodes && UU.childNodes[0].type !== DU.DocumentType && (UU.childNodes[0].type === DU.Element && "xmlns" in UU.childNodes[0].attributes && "http://www.w3.org/1999/xhtml" === UU.childNodes[0].attributes.xmlns ? aU.write('<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "">') : aU.write('<!DOCTYPE html PUBLIC "-//W3C//DTD HTML 4.0 Transitional//EN" "">')), vU = aU), EU.add(vU, UU), (UU.type === DU.Document || UU.type === DU.Element) && !cU)
        for (const AU of UU.childNodes) {
          const pU = IE(AU, {
            doc: aU,
            mirror: EU,
            skipChild: !1,
            hackCss: XU,
            afterAppend: dU,
            cache: HU
          });
          if (pU) {
            if (AU.isShadow && WU(vU) && vU.shadowRoot) vU.shadowRoot.appendChild(pU);
            else if (UU.type === DU.Document && AU.type == DU.Element) {
              const UU = pU;
              let aU = null;
              UU.childNodes.forEach((UU => {
                "BODY" === UU.nodeName && (aU = UU)
              })), aU ? (UU.removeChild(aU), vU.appendChild(pU), UU.appendChild(aU)) : vU.appendChild(pU)
            } else vU.appendChild(pU);
            dU && dU(pU, AU.id)
          } else console.warn("Failed to rebuild", AU)
        }
      return vU
    }

    function ZE(UU, pU) {
      for (const EU of UU.getIds()) UU.has(EU) && (aU = UU.getNode(EU), pU(aU));
      var aU
    }

    function xE(UU, pU) {
      const aU = pU.getMeta(UU);
      if ((null == aU ? void 0 : aU.type) !== DU.Element) return;
      const EU = UU;
      for (const cU in aU.attributes) {
        if (!Object.prototype.hasOwnProperty.call(aU.attributes, cU) || !cU.startsWith("rr_")) continue;
        const UU = aU.attributes[cU];
        "rr_scrollLeft" === cU && (EU.scrollLeft = UU), "rr_scrollTop" === cU && (EU.scrollTop = UU)
      }
    }

    function zE(UU, pU) {
      lE(pU);
      const {
        doc: aU,
        onVisit: EU,
        hackCss: cU = !0,
        afterAppend: XU,
        cache: dU,
        mirror: HU = new zU
      } = pU, sU = IE(UU, {
        doc: aU,
        mirror: HU,
        skipChild: !1,
        hackCss: cU,
        afterAppend: XU,
        cache: dU
      });
      return ZE(HU, (UU => {
        EU && EU(UU), xE(UU, HU)
      })), sU
    }

    function BE(UU) {
      var pU;
      if (!UU.root.isConnected) throw new Error(fE);
      const aU = UU.root.ownerDocument.createElement("iframe");
      for (const [cU, XU] of Object.entries(UU.iframeAttributes || {})) "sandbox" !== cU && aU.setAttribute(cU, XU);
      aU.setAttribute("sandbox", "allow-same-origin"), UU.root.appendChild(aU);
      const EU = aU.contentDocument;
      if (!EU || !aU.contentWindow) throw null == (pU = aU.parentNode) || pU.removeChild(aU), new Error(fE);
      return WE.add(EU), aU
    }
    var uE = Object.defineProperty,
      YE = (UU, pU, aU) => pU in UU ? uE(UU, pU, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: aU
      }) : UU[pU] = aU,
      NE = (UU, pU, aU) => YE(UU, "symbol" !== typeof pU ? pU + "" : pU, aU),
      LE = Object.defineProperty,
      GE = (UU, pU, aU) => pU in UU ? LE(UU, pU, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: aU
      }) : UU[pU] = aU,
      SE = (UU, pU, aU) => GE(UU, "symbol" !== typeof pU ? pU + "" : pU, aU);
    Date.now().toString();
    let iE = class {
      constructor() {
        SE(this, "idNodeMap", new Map), SE(this, "nodeMetaMap", new WeakMap)
      }
      getId(UU) {
        var pU;
        if (!UU) return -1;
        return (null == (pU = this.getMeta(UU)) ? void 0 : pU.id) ?? -1
      }
      getNode(UU) {
        return this.idNodeMap.get(UU) || null
      }
      getIds() {
        return Array.from(this.idNodeMap.keys())
      }
      getMeta(UU) {
        return this.nodeMetaMap.get(UU) || null
      }
      removeNodeFromMap(UU) {
        const pU = this.getId(UU);
        this.idNodeMap.delete(pU), UU.childNodes && UU.childNodes.forEach((UU => this.removeNodeFromMap(UU)))
      }
      has(UU) {
        return this.idNodeMap.has(UU)
      }
      hasNode(UU) {
        return this.nodeMetaMap.has(UU)
      }
      add(UU, pU) {
        const aU = pU.id;
        this.idNodeMap.set(aU, UU), this.nodeMetaMap.set(UU, pU)
      }
      replace(UU, pU) {
        const aU = this.getNode(UU);
        if (aU) {
          const UU = this.nodeMetaMap.get(aU);
          UU && this.nodeMetaMap.set(pU, UU)
        }
        this.idNodeMap.set(UU, pU)
      }
      reset() {
        this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
      }
    };

    function jE(UU) {
      return UU && UU.__esModule && Object.prototype.hasOwnProperty.call(UU, "default") ? UU.default : UU
    }

    function eE(UU) {
      if (UU.__esModule) return UU;
      var pU = UU.default;
      if ("function" == typeof pU) {
        var aU = function UU() {
          return this instanceof UU ? Reflect.construct(pU, arguments, this.constructor) : pU.apply(this, arguments)
        };
        aU.prototype = pU.prototype
      } else aU = {};
      return Object.defineProperty(aU, "__esModule", {
        value: !0
      }), Object.keys(UU).forEach((function(pU) {
        var EU = Object.getOwnPropertyDescriptor(UU, pU);
        Object.defineProperty(aU, pU, EU.get ? EU : {
          enumerable: !0,
          get: function() {
            return UU[pU]
          }
        })
      })), aU
    }
    var QE, tE = {
      exports: {}
    };

    function JE() {
      if (QE) return tE.exports;
      QE = 1;
      var UU = String,
        pU = function() {
          return {
            isColorSupported: !1,
            reset: UU,
            bold: UU,
            dim: UU,
            italic: UU,
            underline: UU,
            inverse: UU,
            hidden: UU,
            strikethrough: UU,
            black: UU,
            red: UU,
            green: UU,
            yellow: UU,
            blue: UU,
            magenta: UU,
            cyan: UU,
            white: UU,
            gray: UU,
            bgBlack: UU,
            bgRed: UU,
            bgGreen: UU,
            bgYellow: UU,
            bgBlue: UU,
            bgMagenta: UU,
            bgCyan: UU,
            bgWhite: UU
          }
        };
      return tE.exports = pU(), tE.exports.createColors = pU, tE.exports
    }
    const yE = eE(Object.freeze(Object.defineProperty({
      __proto__: null,
      default: {}
    }, Symbol.toStringTag, {
      value: "Module"
    })));
    var kE, oE;

    function gE() {
      if (oE) return kE;
      oE = 1;
      let UU = JE(),
        pU = yE;
      class aU extends Error {
        constructor(UU, pU, EU, cU, XU, dU) {
          super(UU), this.name = "CssSyntaxError", this.reason = UU, XU && (this.file = XU), cU && (this.source = cU), dU && (this.plugin = dU), "undefined" !== typeof pU && "undefined" !== typeof EU && ("number" === typeof pU ? (this.line = pU, this.column = EU) : (this.line = pU.line, this.column = pU.column, this.endLine = EU.line, this.endColumn = EU.column)), this.setMessage(), Error.captureStackTrace && Error.captureStackTrace(this, aU)
        }
        setMessage() {
          this.message = this.plugin ? this.plugin + ": " : "", this.message += this.file ? this.file : "<css input>", "undefined" !== typeof this.line && (this.message += ":" + this.line + ":" + this.column), this.message += ": " + this.reason
        }
        showSourceCode(aU) {
          if (!this.source) return "";
          let EU = this.source;
          null == aU && (aU = UU.isColorSupported), pU && aU && (EU = pU(EU));
          let cU, XU, dU = EU.split(/\r?\n/),
            HU = Math.max(this.line - 3, 0),
            sU = Math.min(this.line + 2, dU.length),
            hU = String(sU).length;
          if (aU) {
            let {
              bold: pU,
              gray: aU,
              red: EU
            } = UU.createColors(!0);
            cU = UU => pU(EU(UU)), XU = UU => aU(UU)
          } else cU = XU = UU => UU;
          return dU.slice(HU, sU).map(((UU, pU) => {
            let aU = HU + 1 + pU,
              EU = " " + (" " + aU).slice(-hU) + " | ";
            if (aU === this.line) {
              let pU = XU(EU.replace(/\d/g, " ")) + UU.slice(0, this.column - 1).replace(/[^\t]/g, " ");
              return cU(">") + XU(EU) + UU + "\n " + pU + cU("^")
            }
            return " " + XU(EU) + UU
          })).join("\n")
        }
        toString() {
          let UU = this.showSourceCode();
          return UU && (UU = "\n\n" + UU + "\n"), this.name + ": " + this.message + UU
        }
      }
      return kE = aU, aU.default = aU, kE
    }
    var mE, wE, OE, Uc, pc, ac, Ec, cc, Xc, dc, Hc, sc, hc, Dc, vc, Ac, nc, Mc, Kc, Vc, bc, Cc, rc, Tc, fc, Wc, qc, lc, Rc, Fc, Pc, Ic, Zc, xc, zc, Bc, uc, Yc, Nc, Lc, Gc, Sc, ic, jc, ec, Qc, tc, Jc, yc, kc, oc, gc, mc, wc = {};

    function Oc() {
      return mE || (mE = 1, wc.isClean = Symbol("isClean"), wc.my = Symbol("my")), wc
    }

    function UX() {
      if (OE) return wE;
      OE = 1;
      const UU = {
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
      class pU {
        constructor(UU) {
          this.builder = UU
        }
        atrule(UU, pU) {
          let aU = "@" + UU.name,
            EU = UU.params ? this.rawValue(UU, "params") : "";
          if ("undefined" !== typeof UU.raws.afterName ? aU += UU.raws.afterName : EU && (aU += " "), UU.nodes) this.block(UU, aU + EU);
          else {
            let cU = (UU.raws.between || "") + (pU ? ";" : "");
            this.builder(aU + EU + cU, UU)
          }
        }
        beforeAfter(UU, pU) {
          let aU;
          aU = "decl" === UU.type ? this.raw(UU, null, "beforeDecl") : "comment" === UU.type ? this.raw(UU, null, "beforeComment") : "before" === pU ? this.raw(UU, null, "beforeRule") : this.raw(UU, null, "beforeClose");
          let EU = UU.parent,
            cU = 0;
          for (; EU && "root" !== EU.type;) cU += 1, EU = EU.parent;
          if (aU.includes("\n")) {
            let pU = this.raw(UU, null, "indent");
            if (pU.length)
              for (let UU = 0; UU < cU; UU++) aU += pU
          }
          return aU
        }
        block(UU, pU) {
          let aU, EU = this.raw(UU, "between", "beforeOpen");
          this.builder(pU + EU + "{", UU, "start"), UU.nodes && UU.nodes.length ? (this.body(UU), aU = this.raw(UU, "after")) : aU = this.raw(UU, "after", "emptyBody"), aU && this.builder(aU), this.builder("}", UU, "end")
        }
        body(UU) {
          let pU = UU.nodes.length - 1;
          for (; pU > 0 && "comment" === UU.nodes[pU].type;) pU -= 1;
          let aU = this.raw(UU, "semicolon");
          for (let EU = 0; EU < UU.nodes.length; EU++) {
            let cU = UU.nodes[EU],
              XU = this.raw(cU, "before");
            XU && this.builder(XU), this.stringify(cU, pU !== EU || aU)
          }
        }
        comment(UU) {
          let pU = this.raw(UU, "left", "commentLeft"),
            aU = this.raw(UU, "right", "commentRight");
          this.builder("/*" + pU + UU.text + aU + "*/", UU)
        }
        decl(UU, pU) {
          let aU = this.raw(UU, "between", "colon"),
            EU = UU.prop + aU + this.rawValue(UU, "value");
          UU.important && (EU += UU.raws.important || " !important"), pU && (EU += ";"), this.builder(EU, UU)
        }
        document(UU) {
          this.body(UU)
        }
        raw(pU, aU, EU) {
          let cU;
          if (EU || (EU = aU), aU && (cU = pU.raws[aU], "undefined" !== typeof cU)) return cU;
          let XU = pU.parent;
          if ("before" === EU) {
            if (!XU || "root" === XU.type && XU.first === pU) return "";
            if (XU && "document" === XU.type) return ""
          }
          if (!XU) return UU[EU];
          let dU = pU.root();
          if (dU.rawCache || (dU.rawCache = {}), "undefined" !== typeof dU.rawCache[EU]) return dU.rawCache[EU];
          if ("before" === EU || "after" === EU) return this.beforeAfter(pU, EU);
          {
            let UU = "raw" + ((HU = EU)[0].toUpperCase() + HU.slice(1));
            this[UU] ? cU = this[UU](dU, pU) : dU.walk((UU => {
              if (cU = UU.raws[aU], "undefined" !== typeof cU) return !1
            }))
          }
          var HU;
          return "undefined" === typeof cU && (cU = UU[EU]), dU.rawCache[EU] = cU, cU
        }
        rawBeforeClose(UU) {
          let pU;
          return UU.walk((UU => {
            if (UU.nodes && UU.nodes.length > 0 && "undefined" !== typeof UU.raws.after) return pU = UU.raws.after, pU.includes("\n") && (pU = pU.replace(/[^\n]+$/, "")), !1
          })), pU && (pU = pU.replace(/\S/g, "")), pU
        }
        rawBeforeComment(UU, pU) {
          let aU;
          return UU.walkComments((UU => {
            if ("undefined" !== typeof UU.raws.before) return aU = UU.raws.before, aU.includes("\n") && (aU = aU.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof aU ? aU = this.raw(pU, null, "beforeDecl") : aU && (aU = aU.replace(/\S/g, "")), aU
        }
        rawBeforeDecl(UU, pU) {
          let aU;
          return UU.walkDecls((UU => {
            if ("undefined" !== typeof UU.raws.before) return aU = UU.raws.before, aU.includes("\n") && (aU = aU.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof aU ? aU = this.raw(pU, null, "beforeRule") : aU && (aU = aU.replace(/\S/g, "")), aU
        }
        rawBeforeOpen(UU) {
          let pU;
          return UU.walk((UU => {
            if ("decl" !== UU.type && (pU = UU.raws.between, "undefined" !== typeof pU)) return !1
          })), pU
        }
        rawBeforeRule(UU) {
          let pU;
          return UU.walk((aU => {
            if (aU.nodes && (aU.parent !== UU || UU.first !== aU) && "undefined" !== typeof aU.raws.before) return pU = aU.raws.before, pU.includes("\n") && (pU = pU.replace(/[^\n]+$/, "")), !1
          })), pU && (pU = pU.replace(/\S/g, "")), pU
        }
        rawColon(UU) {
          let pU;
          return UU.walkDecls((UU => {
            if ("undefined" !== typeof UU.raws.between) return pU = UU.raws.between.replace(/[^\s:]/g, ""), !1
          })), pU
        }
        rawEmptyBody(UU) {
          let pU;
          return UU.walk((UU => {
            if (UU.nodes && 0 === UU.nodes.length && (pU = UU.raws.after, "undefined" !== typeof pU)) return !1
          })), pU
        }
        rawIndent(UU) {
          if (UU.raws.indent) return UU.raws.indent;
          let pU;
          return UU.walk((aU => {
            let EU = aU.parent;
            if (EU && EU !== UU && EU.parent && EU.parent === UU && "undefined" !== typeof aU.raws.before) {
              let UU = aU.raws.before.split("\n");
              return pU = UU[UU.length - 1], pU = pU.replace(/\S/g, ""), !1
            }
          })), pU
        }
        rawSemicolon(UU) {
          let pU;
          return UU.walk((UU => {
            if (UU.nodes && UU.nodes.length && "decl" === UU.last.type && (pU = UU.raws.semicolon, "undefined" !== typeof pU)) return !1
          })), pU
        }
        rawValue(UU, pU) {
          let aU = UU[pU],
            EU = UU.raws[pU];
          return EU && EU.value === aU ? EU.raw : aU
        }
        root(UU) {
          this.body(UU), UU.raws.after && this.builder(UU.raws.after)
        }
        rule(UU) {
          this.block(UU, this.rawValue(UU, "selector")), UU.raws.ownSemicolon && this.builder(UU.raws.ownSemicolon, UU, "end")
        }
        stringify(UU, pU) {
          if (!this[UU.type]) throw new Error("Unknown AST node type " + UU.type + ". Maybe you need to change PostCSS stringifier.");
          this[UU.type](UU, pU)
        }
      }
      return wE = pU, pU.default = pU, wE
    }

    function pX() {
      if (pc) return Uc;
      pc = 1;
      let UU = UX();

      function pU(pU, aU) {
        new UU(aU).stringify(pU)
      }
      return Uc = pU, pU.default = pU, Uc
    }

    function aX() {
      if (Ec) return ac;
      Ec = 1;
      let {
        isClean: UU,
        my: pU
      } = Oc(), aU = gE(), EU = UX(), cU = pX();

      function XU(UU, pU) {
        let aU = new UU.constructor;
        for (let EU in UU) {
          if (!Object.prototype.hasOwnProperty.call(UU, EU)) continue;
          if ("proxyCache" === EU) continue;
          let cU = UU[EU],
            dU = typeof cU;
          "parent" === EU && "object" === dU ? pU && (aU[EU] = pU) : "source" === EU ? aU[EU] = cU : Array.isArray(cU) ? aU[EU] = cU.map((UU => XU(UU, aU))) : ("object" === dU && null !== cU && (cU = XU(cU)), aU[EU] = cU)
        }
        return aU
      }
      class dU {
        constructor() {
          let aU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          this.raws = {}, this[UU] = !1, this[pU] = !0;
          for (let UU in aU)
            if ("nodes" === UU) {
              this.nodes = [];
              for (let pU of aU[UU]) "function" === typeof pU.clone ? this.append(pU.clone()) : this.append(pU)
            } else this[UU] = aU[UU]
        }
        addToError(UU) {
          if (UU.postcssNode = this, UU.stack && this.source && /\n\s{4}at /.test(UU.stack)) {
            let pU = this.source;
            UU.stack = UU.stack.replace(/\n\s{4}at /, `$&${pU.input.from}:${pU.start.line}:${pU.start.column}$&`)
          }
          return UU
        }
        after(UU) {
          return this.parent.insertAfter(this, UU), this
        }
        assign() {
          let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          for (let pU in UU) this[pU] = UU[pU];
          return this
        }
        before(UU) {
          return this.parent.insertBefore(this, UU), this
        }
        cleanRaws(UU) {
          delete this.raws.before, delete this.raws.after, UU || delete this.raws.between
        }
        clone() {
          let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            pU = XU(this);
          for (let aU in UU) pU[aU] = UU[aU];
          return pU
        }
        cloneAfter() {
          let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            pU = this.clone(UU);
          return this.parent.insertAfter(this, pU), pU
        }
        cloneBefore() {
          let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            pU = this.clone(UU);
          return this.parent.insertBefore(this, pU), pU
        }
        error(UU) {
          let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.source) {
            let {
              end: aU,
              start: EU
            } = this.rangeBy(pU);
            return this.source.input.error(UU, {
              column: EU.column,
              line: EU.line
            }, {
              column: aU.column,
              line: aU.line
            }, pU)
          }
          return new aU(UU)
        }
        getProxyProcessor() {
          return {
            get: (UU, pU) => "proxyOf" === pU ? UU : "root" === pU ? () => UU.root().toProxy() : UU[pU],
            set: (UU, pU, aU) => (UU[pU] === aU || (UU[pU] = aU, "prop" !== pU && "value" !== pU && "name" !== pU && "params" !== pU && "important" !== pU && "text" !== pU || UU.markDirty()), !0)
          }
        }
        markDirty() {
          if (this[UU]) {
            this[UU] = !1;
            let pU = this;
            for (; pU = pU.parent;) pU[UU] = !1
          }
        }
        next() {
          if (!this.parent) return;
          let UU = this.parent.index(this);
          return this.parent.nodes[UU + 1]
        }
        positionBy(UU, pU) {
          let aU = this.source.start;
          if (UU.index) aU = this.positionInside(UU.index, pU);
          else if (UU.word) {
            let EU = (pU = this.toString()).indexOf(UU.word); - 1 !== EU && (aU = this.positionInside(EU, pU))
          }
          return aU
        }
        positionInside(UU, pU) {
          let aU = pU || this.toString(),
            EU = this.source.start.column,
            cU = this.source.start.line;
          for (let XU = 0; XU < UU; XU++) "\n" === aU[XU] ? (EU = 1, cU += 1) : EU += 1;
          return {
            column: EU,
            line: cU
          }
        }
        prev() {
          if (!this.parent) return;
          let UU = this.parent.index(this);
          return this.parent.nodes[UU - 1]
        }
        rangeBy(UU) {
          let pU = {
              column: this.source.start.column,
              line: this.source.start.line
            },
            aU = this.source.end ? {
              column: this.source.end.column + 1,
              line: this.source.end.line
            } : {
              column: pU.column + 1,
              line: pU.line
            };
          if (UU.word) {
            let EU = this.toString(),
              cU = EU.indexOf(UU.word); - 1 !== cU && (pU = this.positionInside(cU, EU), aU = this.positionInside(cU + UU.word.length, EU))
          } else UU.start ? pU = {
            column: UU.start.column,
            line: UU.start.line
          } : UU.index && (pU = this.positionInside(UU.index)), UU.end ? aU = {
            column: UU.end.column,
            line: UU.end.line
          } : "number" === typeof UU.endIndex ? aU = this.positionInside(UU.endIndex) : UU.index && (aU = this.positionInside(UU.index + 1));
          return (aU.line < pU.line || aU.line === pU.line && aU.column <= pU.column) && (aU = {
            column: pU.column + 1,
            line: pU.line
          }), {
            end: aU,
            start: pU
          }
        }
        raw(UU, pU) {
          return (new EU).raw(this, UU, pU)
        }
        remove() {
          return this.parent && this.parent.removeChild(this), this.parent = void 0, this
        }
        replaceWith() {
          if (this.parent) {
            let EU = this,
              cU = !1;
            for (var UU = arguments.length, pU = new Array(UU), aU = 0; aU < UU; aU++) pU[aU] = arguments[aU];
            for (let UU of pU) UU === this ? cU = !0 : cU ? (this.parent.insertAfter(EU, UU), EU = UU) : this.parent.insertBefore(EU, UU);
            cU || this.remove()
          }
          return this
        }
        root() {
          let UU = this;
          for (; UU.parent && "document" !== UU.parent.type;) UU = UU.parent;
          return UU
        }
        toJSON(UU, pU) {
          let aU = {},
            EU = null == pU;
          pU = pU || new Map;
          let cU = 0;
          for (let XU in this) {
            if (!Object.prototype.hasOwnProperty.call(this, XU)) continue;
            if ("parent" === XU || "proxyCache" === XU) continue;
            let UU = this[XU];
            if (Array.isArray(UU)) aU[XU] = UU.map((UU => "object" === typeof UU && UU.toJSON ? UU.toJSON(null, pU) : UU));
            else if ("object" === typeof UU && UU.toJSON) aU[XU] = UU.toJSON(null, pU);
            else if ("source" === XU) {
              let EU = pU.get(UU.input);
              null == EU && (EU = cU, pU.set(UU.input, cU), cU++), aU[XU] = {
                end: UU.end,
                inputId: EU,
                start: UU.start
              }
            } else aU[XU] = UU
          }
          return EU && (aU.inputs = [...pU.keys()].map((UU => UU.toJSON()))), aU
        }
        toProxy() {
          return this.proxyCache || (this.proxyCache = new Proxy(this, this.getProxyProcessor())), this.proxyCache
        }
        toString() {
          let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : cU;
          UU.stringify && (UU = UU.stringify);
          let pU = "";
          return UU(this, (UU => {
            pU += UU
          })), pU
        }
        warn(UU, pU, aU) {
          let EU = {
            node: this
          };
          for (let cU in aU) EU[cU] = aU[cU];
          return UU.warn(pU, EU)
        }
        get proxyOf() {
          return this
        }
      }
      return ac = dU, dU.default = dU, ac
    }

    function EX() {
      if (Xc) return cc;
      Xc = 1;
      let UU = aX();
      class pU extends UU {
        constructor(UU) {
          UU && "undefined" !== typeof UU.value && "string" !== typeof UU.value && (UU = {
            ...UU,
            value: String(UU.value)
          }), super(UU), this.type = "decl"
        }
        get variable() {
          return this.prop.startsWith("--") || "$" === this.prop[0]
        }
      }
      return cc = pU, pU.default = pU, cc
    }

    function cX() {
      if (Hc) return dc;
      Hc = 1;
      return dc = {
        nanoid: function() {
          let UU = "",
            pU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 21;
          for (; pU--;) UU += "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict" [64 * Math.random() | 0];
          return UU
        },
        customAlphabet: function(UU) {
          let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 21;
          return function() {
            let aU = "",
              EU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : pU;
            for (; EU--;) aU += UU[Math.random() * UU.length | 0];
            return aU
          }
        }
      }, dc
    }

    function XX() {
      if (hc) return sc;
      hc = 1;
      let {
        SourceMapConsumer: UU,
        SourceMapGenerator: pU
      } = yE, {
        existsSync: aU,
        readFileSync: EU
      } = yE, {
        dirname: cU,
        join: XU
      } = yE;
      class dU {
        constructor(UU, pU) {
          if (!1 === pU.map) return;
          this.loadAnnotation(UU), this.inline = this.startWith(this.annotation, "data:");
          let aU = pU.map ? pU.map.prev : void 0,
            EU = this.loadMap(pU.from, aU);
          !this.mapFile && pU.from && (this.mapFile = pU.from), this.mapFile && (this.root = cU(this.mapFile)), EU && (this.text = EU)
        }
        consumer() {
          return this.consumerCache || (this.consumerCache = new UU(this.text)), this.consumerCache
        }
        decodeInline(UU) {
          if (/^data:application\/json;charset=utf-?8,/.test(UU) || /^data:application\/json,/.test(UU)) return decodeURIComponent(UU.substr(RegExp.lastMatch.length));
          if (/^data:application\/json;charset=utf-?8;base64,/.test(UU) || /^data:application\/json;base64,/.test(UU)) return pU = UU.substr(RegExp.lastMatch.length), Buffer ? Buffer.from(pU, "base64").toString() : window.atob(pU);
          var pU;
          let aU = UU.match(/data:application\/json;([^,]+),/)[1];
          throw new Error("Unsupported source map encoding " + aU)
        }
        getAnnotationURL(UU) {
          return UU.replace(/^\/\*\s*# sourceMappingURL=/, "").trim()
        }
        isMap(UU) {
          return "object" === typeof UU && ("string" === typeof UU.mappings || "string" === typeof UU._mappings || Array.isArray(UU.sections))
        }
        loadAnnotation(UU) {
          let pU = UU.match(/\/\*\s*# sourceMappingURL=/gm);
          if (!pU) return;
          let aU = UU.lastIndexOf(pU.pop()),
            EU = UU.indexOf("*/", aU);
          aU > -1 && EU > -1 && (this.annotation = this.getAnnotationURL(UU.substring(aU, EU)))
        }
        loadFile(UU) {
          if (this.root = cU(UU), aU(UU)) return this.mapFile = UU, EU(UU, "utf-8").toString().trim()
        }
        loadMap(aU, EU) {
          if (!1 === EU) return !1;
          if (EU) {
            if ("string" === typeof EU) return EU;
            if ("function" !== typeof EU) {
              if (EU instanceof UU) return pU.fromSourceMap(EU).toString();
              if (EU instanceof pU) return EU.toString();
              if (this.isMap(EU)) return JSON.stringify(EU);
              throw new Error("Unsupported previous source map format: " + EU.toString())
            } {
              let UU = EU(aU);
              if (UU) {
                let pU = this.loadFile(UU);
                if (!pU) throw new Error("Unable to load previous source map: " + UU.toString());
                return pU
              }
            }
          } else {
            if (this.inline) return this.decodeInline(this.annotation);
            if (this.annotation) {
              let UU = this.annotation;
              return aU && (UU = XU(cU(aU), UU)), this.loadFile(UU)
            }
          }
        }
        startWith(UU, pU) {
          return !!UU && UU.substr(0, pU.length) === pU
        }
        withContent() {
          return !!(this.consumer().sourcesContent && this.consumer().sourcesContent.length > 0)
        }
      }
      return sc = dU, dU.default = dU, sc
    }

    function dX() {
      if (vc) return Dc;
      vc = 1;
      let {
        SourceMapConsumer: UU,
        SourceMapGenerator: pU
      } = yE, {
        fileURLToPath: aU,
        pathToFileURL: EU
      } = yE, {
        isAbsolute: cU,
        resolve: XU
      } = yE, {
        nanoid: dU
      } = cX(), HU = yE, sU = gE(), hU = XX(), DU = Symbol("fromOffsetCache"), vU = Boolean(UU && pU), AU = Boolean(XU && cU);
      class nU {
        constructor(UU) {
          let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (null === UU || "undefined" === typeof UU || "object" === typeof UU && !UU.toString) throw new Error(`PostCSS received ${UU} instead of CSS string`);
          if (this.css = UU.toString(), "\ufeff" === this.css[0] || "\ufffe" === this.css[0] ? (this.hasBOM = !0, this.css = this.css.slice(1)) : this.hasBOM = !1, pU.from && (!AU || /^\w+:\/\//.test(pU.from) || cU(pU.from) ? this.file = pU.from : this.file = XU(pU.from)), AU && vU) {
            let UU = new hU(this.css, pU);
            if (UU.text) {
              this.map = UU;
              let pU = UU.consumer().file;
              !this.file && pU && (this.file = this.mapResolve(pU))
            }
          }
          this.file || (this.id = "<input css " + dU(6) + ">"), this.map && (this.map.file = this.from)
        }
        error(UU, pU, aU) {
          let cU, XU, dU, HU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
          if (pU && "object" === typeof pU) {
            let UU = pU,
              EU = aU;
            if ("number" === typeof UU.offset) {
              let EU = this.fromOffset(UU.offset);
              pU = EU.line, aU = EU.col
            } else pU = UU.line, aU = UU.column;
            if ("number" === typeof EU.offset) {
              let UU = this.fromOffset(EU.offset);
              XU = UU.line, dU = UU.col
            } else XU = EU.line, dU = EU.column
          } else if (!aU) {
            let UU = this.fromOffset(pU);
            pU = UU.line, aU = UU.col
          }
          let hU = this.origin(pU, aU, XU, dU);
          return cU = hU ? new sU(UU, void 0 === hU.endLine ? hU.line : {
            column: hU.column,
            line: hU.line
          }, void 0 === hU.endLine ? hU.column : {
            column: hU.endColumn,
            line: hU.endLine
          }, hU.source, hU.file, HU.plugin) : new sU(UU, void 0 === XU ? pU : {
            column: aU,
            line: pU
          }, void 0 === XU ? aU : {
            column: dU,
            line: XU
          }, this.css, this.file, HU.plugin), cU.input = {
            column: aU,
            endColumn: dU,
            endLine: XU,
            line: pU,
            source: this.css
          }, this.file && (EU && (cU.input.url = EU(this.file).toString()), cU.input.file = this.file), cU
        }
        fromOffset(UU) {
          let pU, aU;
          if (this[DU]) aU = this[DU];
          else {
            let UU = this.css.split("\n");
            aU = new Array(UU.length);
            let pU = 0;
            for (let EU = 0, cU = UU.length; EU < cU; EU++) aU[EU] = pU, pU += UU[EU].length + 1;
            this[DU] = aU
          }
          pU = aU[aU.length - 1];
          let EU = 0;
          if (UU >= pU) EU = aU.length - 1;
          else {
            let pU, cU = aU.length - 2;
            for (; EU < cU;)
              if (pU = EU + (cU - EU >> 1), UU < aU[pU]) cU = pU - 1;
              else {
                if (!(UU >= aU[pU + 1])) {
                  EU = pU;
                  break
                }
                EU = pU + 1
              }
          }
          return {
            col: UU - aU[EU] + 1,
            line: EU + 1
          }
        }
        mapResolve(UU) {
          return /^\w+:\/\//.test(UU) ? UU : XU(this.map.consumer().sourceRoot || this.map.root || ".", UU)
        }
        origin(UU, pU, XU, dU) {
          if (!this.map) return !1;
          let HU, sU, hU = this.map.consumer(),
            DU = hU.originalPositionFor({
              column: pU,
              line: UU
            });
          if (!DU.source) return !1;
          "number" === typeof XU && (HU = hU.originalPositionFor({
            column: dU,
            line: XU
          })), sU = cU(DU.source) ? EU(DU.source) : new URL(DU.source, this.map.consumer().sourceRoot || EU(this.map.mapFile));
          let vU = {
            column: DU.column,
            endColumn: HU && HU.column,
            endLine: HU && HU.line,
            line: DU.line,
            url: sU.toString()
          };
          if ("file:" === sU.protocol) {
            if (!aU) throw new Error("file: protocol is not available in this PostCSS build");
            vU.file = aU(sU)
          }
          let AU = hU.sourceContentFor(DU.source);
          return AU && (vU.source = AU), vU
        }
        toJSON() {
          let UU = {};
          for (let pU of ["hasBOM", "css", "file", "id"]) null != this[pU] && (UU[pU] = this[pU]);
          return this.map && (UU.map = {
            ...this.map
          }, UU.map.consumerCache && (UU.map.consumerCache = void 0)), UU
        }
        get from() {
          return this.file || this.id
        }
      }
      return Dc = nU, nU.default = nU, HU && HU.registerInput && HU.registerInput(nU), Dc
    }

    function HX() {
      if (nc) return Ac;
      nc = 1;
      let {
        SourceMapConsumer: UU,
        SourceMapGenerator: pU
      } = yE, {
        dirname: aU,
        relative: EU,
        resolve: cU,
        sep: XU
      } = yE, {
        pathToFileURL: dU
      } = yE, HU = dX(), sU = Boolean(UU && pU), hU = Boolean(aU && cU && EU && XU);
      return Ac = class {
        constructor(UU, pU, aU, EU) {
          this.stringify = UU, this.mapOpts = aU.map || {}, this.root = pU, this.opts = aU, this.css = EU, this.originalCSS = EU, this.usesFileUrls = !this.mapOpts.from && this.mapOpts.absolute, this.memoizedFileURLs = new Map, this.memoizedPaths = new Map, this.memoizedURLs = new Map
        }
        addAnnotation() {
          let UU;
          UU = this.isInline() ? "data:application/json;base64," + this.toBase64(this.map.toString()) : "string" === typeof this.mapOpts.annotation ? this.mapOpts.annotation : "function" === typeof this.mapOpts.annotation ? this.mapOpts.annotation(this.opts.to, this.root) : this.outputFile() + ".map";
          let pU = "\n";
          this.css.includes("\r\n") && (pU = "\r\n"), this.css += pU + "/*# sourceMappingURL=" + UU + " */"
        }
        applyPrevMaps() {
          for (let pU of this.previous()) {
            let EU, cU = this.toUrl(this.path(pU.file)),
              XU = pU.root || aU(pU.file);
            !1 === this.mapOpts.sourcesContent ? (EU = new UU(pU.text), EU.sourcesContent && (EU.sourcesContent = null)) : EU = pU.consumer(), this.map.applySourceMap(EU, cU, this.toUrl(this.path(XU)))
          }
        }
        clearAnnotation() {
          if (!1 !== this.mapOpts.annotation)
            if (this.root) {
              let UU;
              for (let pU = this.root.nodes.length - 1; pU >= 0; pU--) UU = this.root.nodes[pU], "comment" === UU.type && 0 === UU.text.indexOf("# sourceMappingURL=") && this.root.removeChild(pU)
            } else this.css && (this.css = this.css.replace(/\n*?\/\*#[\S\s]*?\*\/$/gm, ""))
        }
        generate() {
          if (this.clearAnnotation(), hU && sU && this.isMap()) return this.generateMap();
          {
            let UU = "";
            return this.stringify(this.root, (pU => {
              UU += pU
            })), [UU]
          }
        }
        generateMap() {
          if (this.root) this.generateString();
          else if (1 === this.previous().length) {
            let UU = this.previous()[0].consumer();
            UU.file = this.outputFile(), this.map = pU.fromSourceMap(UU, {
              ignoreInvalidMapping: !0
            })
          } else this.map = new pU({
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
          this.css = "", this.map = new pU({
            file: this.outputFile(),
            ignoreInvalidMapping: !0
          });
          let UU, aU, EU = 1,
            cU = 1,
            XU = "<no source>",
            dU = {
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
          this.stringify(this.root, ((pU, HU, sU) => {
            if (this.css += pU, HU && "end" !== sU && (dU.generated.line = EU, dU.generated.column = cU - 1, HU.source && HU.source.start ? (dU.source = this.sourcePath(HU), dU.original.line = HU.source.start.line, dU.original.column = HU.source.start.column - 1, this.map.addMapping(dU)) : (dU.source = XU, dU.original.line = 1, dU.original.column = 0, this.map.addMapping(dU))), UU = pU.match(/\n/g), UU ? (EU += UU.length, aU = pU.lastIndexOf("\n"), cU = pU.length - aU) : cU += pU.length, HU && "start" !== sU) {
              let UU = HU.parent || {
                raws: {}
              };
              ("decl" === HU.type || "atrule" === HU.type && !HU.nodes) && HU === UU.last && !UU.raws.semicolon || (HU.source && HU.source.end ? (dU.source = this.sourcePath(HU), dU.original.line = HU.source.end.line, dU.original.column = HU.source.end.column - 1, dU.generated.line = EU, dU.generated.column = cU - 2, this.map.addMapping(dU)) : (dU.source = XU, dU.original.line = 1, dU.original.column = 0, dU.generated.line = EU, dU.generated.column = cU - 1, this.map.addMapping(dU)))
            }
          }))
        }
        isAnnotation() {
          return !!this.isInline() || ("undefined" !== typeof this.mapOpts.annotation ? this.mapOpts.annotation : !this.previous().length || this.previous().some((UU => UU.annotation)))
        }
        isInline() {
          if ("undefined" !== typeof this.mapOpts.inline) return this.mapOpts.inline;
          let UU = this.mapOpts.annotation;
          return ("undefined" === typeof UU || !0 === UU) && (!this.previous().length || this.previous().some((UU => UU.inline)))
        }
        isMap() {
          return "undefined" !== typeof this.opts.map ? !!this.opts.map : this.previous().length > 0
        }
        isSourcesContent() {
          return "undefined" !== typeof this.mapOpts.sourcesContent ? this.mapOpts.sourcesContent : !this.previous().length || this.previous().some((UU => UU.withContent()))
        }
        outputFile() {
          return this.opts.to ? this.path(this.opts.to) : this.opts.from ? this.path(this.opts.from) : "to.css"
        }
        path(UU) {
          if (this.mapOpts.absolute) return UU;
          if (60 === UU.charCodeAt(0)) return UU;
          if (/^\w+:\/\//.test(UU)) return UU;
          let pU = this.memoizedPaths.get(UU);
          if (pU) return pU;
          let XU = this.opts.to ? aU(this.opts.to) : ".";
          "string" === typeof this.mapOpts.annotation && (XU = aU(cU(XU, this.mapOpts.annotation)));
          let dU = EU(XU, UU);
          return this.memoizedPaths.set(UU, dU), dU
        }
        previous() {
          if (!this.previousMaps)
            if (this.previousMaps = [], this.root) this.root.walk((UU => {
              if (UU.source && UU.source.input.map) {
                let pU = UU.source.input.map;
                this.previousMaps.includes(pU) || this.previousMaps.push(pU)
              }
            }));
            else {
              let UU = new HU(this.originalCSS, this.opts);
              UU.map && this.previousMaps.push(UU.map)
            } return this.previousMaps
        }
        setSourcesContent() {
          let UU = {};
          if (this.root) this.root.walk((pU => {
            if (pU.source) {
              let aU = pU.source.input.from;
              if (aU && !UU[aU]) {
                UU[aU] = !0;
                let EU = this.usesFileUrls ? this.toFileUrl(aU) : this.toUrl(this.path(aU));
                this.map.setSourceContent(EU, pU.source.input.css)
              }
            }
          }));
          else if (this.css) {
            let UU = this.opts.from ? this.toUrl(this.path(this.opts.from)) : "<no source>";
            this.map.setSourceContent(UU, this.css)
          }
        }
        sourcePath(UU) {
          return this.mapOpts.from ? this.toUrl(this.mapOpts.from) : this.usesFileUrls ? this.toFileUrl(UU.source.input.from) : this.toUrl(this.path(UU.source.input.from))
        }
        toBase64(UU) {
          return Buffer ? Buffer.from(UU).toString("base64") : window.btoa(unescape(encodeURIComponent(UU)))
        }
        toFileUrl(UU) {
          let pU = this.memoizedFileURLs.get(UU);
          if (pU) return pU;
          if (dU) {
            let pU = dU(UU).toString();
            return this.memoizedFileURLs.set(UU, pU), pU
          }
          throw new Error("`map.absolute` option is not available in this PostCSS build")
        }
        toUrl(UU) {
          let pU = this.memoizedURLs.get(UU);
          if (pU) return pU;
          "\\" === XU && (UU = UU.replace(/\\/g, "/"));
          let aU = encodeURI(UU).replace(/[#?]/g, encodeURIComponent);
          return this.memoizedURLs.set(UU, aU), aU
        }
      }
    }

    function sX() {
      if (Kc) return Mc;
      Kc = 1;
      let UU = aX();
      class pU extends UU {
        constructor(UU) {
          super(UU), this.type = "comment"
        }
      }
      return Mc = pU, pU.default = pU, Mc
    }

    function hX() {
      if (bc) return Vc;
      bc = 1;
      let UU, pU, aU, EU, {
          isClean: cU,
          my: XU
        } = Oc(),
        dU = EX(),
        HU = sX(),
        sU = aX();

      function hU(UU) {
        return UU.map((UU => (UU.nodes && (UU.nodes = hU(UU.nodes)), delete UU.source, UU)))
      }

      function DU(UU) {
        if (UU[cU] = !1, UU.proxyOf.nodes)
          for (let pU of UU.proxyOf.nodes) DU(pU)
      }
      class vU extends sU {
        append() {
          for (var UU = arguments.length, pU = new Array(UU), aU = 0; aU < UU; aU++) pU[aU] = arguments[aU];
          for (let EU of pU) {
            let UU = this.normalize(EU, this.last);
            for (let pU of UU) this.proxyOf.nodes.push(pU)
          }
          return this.markDirty(), this
        }
        cleanRaws(UU) {
          if (super.cleanRaws(UU), this.nodes)
            for (let pU of this.nodes) pU.cleanRaws(UU)
        }
        each(UU) {
          if (!this.proxyOf.nodes) return;
          let pU, aU, EU = this.getIterator();
          for (; this.indexes[EU] < this.proxyOf.nodes.length && (pU = this.indexes[EU], aU = UU(this.proxyOf.nodes[pU], pU), !1 !== aU);) this.indexes[EU] += 1;
          return delete this.indexes[EU], aU
        }
        every(UU) {
          return this.nodes.every(UU)
        }
        getIterator() {
          this.lastEach || (this.lastEach = 0), this.indexes || (this.indexes = {}), this.lastEach += 1;
          let UU = this.lastEach;
          return this.indexes[UU] = 0, UU
        }
        getProxyProcessor() {
          return {
            get: (UU, pU) => "proxyOf" === pU ? UU : UU[pU] ? "each" === pU || "string" === typeof pU && pU.startsWith("walk") ? function() {
              for (var aU = arguments.length, EU = new Array(aU), cU = 0; cU < aU; cU++) EU[cU] = arguments[cU];
              return UU[pU](...EU.map((UU => "function" === typeof UU ? (pU, aU) => UU(pU.toProxy(), aU) : UU)))
            } : "every" === pU || "some" === pU ? aU => UU[pU]((function(UU) {
              for (var pU = arguments.length, EU = new Array(pU > 1 ? pU - 1 : 0), cU = 1; cU < pU; cU++) EU[cU - 1] = arguments[cU];
              return aU(UU.toProxy(), ...EU)
            })) : "root" === pU ? () => UU.root().toProxy() : "nodes" === pU ? UU.nodes.map((UU => UU.toProxy())) : "first" === pU || "last" === pU ? UU[pU].toProxy() : UU[pU] : UU[pU],
            set: (UU, pU, aU) => (UU[pU] === aU || (UU[pU] = aU, "name" !== pU && "params" !== pU && "selector" !== pU || UU.markDirty()), !0)
          }
        }
        index(UU) {
          return "number" === typeof UU ? UU : (UU.proxyOf && (UU = UU.proxyOf), this.proxyOf.nodes.indexOf(UU))
        }
        insertAfter(UU, pU) {
          let aU, EU = this.index(UU),
            cU = this.normalize(pU, this.proxyOf.nodes[EU]).reverse();
          EU = this.index(UU);
          for (let XU of cU) this.proxyOf.nodes.splice(EU + 1, 0, XU);
          for (let XU in this.indexes) aU = this.indexes[XU], EU < aU && (this.indexes[XU] = aU + cU.length);
          return this.markDirty(), this
        }
        insertBefore(UU, pU) {
          let aU, EU = this.index(UU),
            cU = 0 === EU && "prepend",
            XU = this.normalize(pU, this.proxyOf.nodes[EU], cU).reverse();
          EU = this.index(UU);
          for (let dU of XU) this.proxyOf.nodes.splice(EU, 0, dU);
          for (let dU in this.indexes) aU = this.indexes[dU], EU <= aU && (this.indexes[dU] = aU + XU.length);
          return this.markDirty(), this
        }
        normalize(EU, sU) {
          if ("string" === typeof EU) EU = hU(UU(EU).nodes);
          else if ("undefined" === typeof EU) EU = [];
          else if (Array.isArray(EU)) {
            EU = EU.slice(0);
            for (let UU of EU) UU.parent && UU.parent.removeChild(UU, "ignore")
          } else if ("root" === EU.type && "document" !== this.type) {
            EU = EU.nodes.slice(0);
            for (let UU of EU) UU.parent && UU.parent.removeChild(UU, "ignore")
          } else if (EU.type) EU = [EU];
          else if (EU.prop) {
            if ("undefined" === typeof EU.value) throw new Error("Value field is missed in node creation");
            "string" !== typeof EU.value && (EU.value = String(EU.value)), EU = [new dU(EU)]
          } else if (EU.selector) EU = [new pU(EU)];
          else if (EU.name) EU = [new aU(EU)];
          else {
            if (!EU.text) throw new Error("Unknown node type in node creation");
            EU = [new HU(EU)]
          }
          return EU.map((UU => (UU[XU] || vU.rebuild(UU), (UU = UU.proxyOf).parent && UU.parent.removeChild(UU), UU[cU] && DU(UU), "undefined" === typeof UU.raws.before && sU && "undefined" !== typeof sU.raws.before && (UU.raws.before = sU.raws.before.replace(/\S/g, "")), UU.parent = this.proxyOf, UU)))
        }
        prepend() {
          for (var UU = arguments.length, pU = new Array(UU), aU = 0; aU < UU; aU++) pU[aU] = arguments[aU];
          pU = pU.reverse();
          for (let EU of pU) {
            let UU = this.normalize(EU, this.first, "prepend").reverse();
            for (let pU of UU) this.proxyOf.nodes.unshift(pU);
            for (let pU in this.indexes) this.indexes[pU] = this.indexes[pU] + UU.length
          }
          return this.markDirty(), this
        }
        push(UU) {
          return UU.parent = this, this.proxyOf.nodes.push(UU), this
        }
        removeAll() {
          for (let UU of this.proxyOf.nodes) UU.parent = void 0;
          return this.proxyOf.nodes = [], this.markDirty(), this
        }
        removeChild(UU) {
          let pU;
          UU = this.index(UU), this.proxyOf.nodes[UU].parent = void 0, this.proxyOf.nodes.splice(UU, 1);
          for (let aU in this.indexes) pU = this.indexes[aU], pU >= UU && (this.indexes[aU] = pU - 1);
          return this.markDirty(), this
        }
        replaceValues(UU, pU, aU) {
          return aU || (aU = pU, pU = {}), this.walkDecls((EU => {
            pU.props && !pU.props.includes(EU.prop) || pU.fast && !EU.value.includes(pU.fast) || (EU.value = EU.value.replace(UU, aU))
          })), this.markDirty(), this
        }
        some(UU) {
          return this.nodes.some(UU)
        }
        walk(UU) {
          return this.each(((pU, aU) => {
            let EU;
            try {
              EU = UU(pU, aU)
            } catch (cU) {
              throw pU.addToError(cU)
            }
            return !1 !== EU && pU.walk && (EU = pU.walk(UU)), EU
          }))
        }
        walkAtRules(UU, pU) {
          return pU ? UU instanceof RegExp ? this.walk(((aU, EU) => {
            if ("atrule" === aU.type && UU.test(aU.name)) return pU(aU, EU)
          })) : this.walk(((aU, EU) => {
            if ("atrule" === aU.type && aU.name === UU) return pU(aU, EU)
          })) : (pU = UU, this.walk(((UU, aU) => {
            if ("atrule" === UU.type) return pU(UU, aU)
          })))
        }
        walkComments(UU) {
          return this.walk(((pU, aU) => {
            if ("comment" === pU.type) return UU(pU, aU)
          }))
        }
        walkDecls(UU, pU) {
          return pU ? UU instanceof RegExp ? this.walk(((aU, EU) => {
            if ("decl" === aU.type && UU.test(aU.prop)) return pU(aU, EU)
          })) : this.walk(((aU, EU) => {
            if ("decl" === aU.type && aU.prop === UU) return pU(aU, EU)
          })) : (pU = UU, this.walk(((UU, aU) => {
            if ("decl" === UU.type) return pU(UU, aU)
          })))
        }
        walkRules(UU, pU) {
          return pU ? UU instanceof RegExp ? this.walk(((aU, EU) => {
            if ("rule" === aU.type && UU.test(aU.selector)) return pU(aU, EU)
          })) : this.walk(((aU, EU) => {
            if ("rule" === aU.type && aU.selector === UU) return pU(aU, EU)
          })) : (pU = UU, this.walk(((UU, aU) => {
            if ("rule" === UU.type) return pU(UU, aU)
          })))
        }
        get first() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[0]
        }
        get last() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[this.proxyOf.nodes.length - 1]
        }
      }
      return vU.registerParse = pU => {
        UU = pU
      }, vU.registerRule = UU => {
        pU = UU
      }, vU.registerAtRule = UU => {
        aU = UU
      }, vU.registerRoot = UU => {
        EU = UU
      }, Vc = vU, vU.default = vU, vU.rebuild = UU => {
        "atrule" === UU.type ? Object.setPrototypeOf(UU, aU.prototype) : "rule" === UU.type ? Object.setPrototypeOf(UU, pU.prototype) : "decl" === UU.type ? Object.setPrototypeOf(UU, dU.prototype) : "comment" === UU.type ? Object.setPrototypeOf(UU, HU.prototype) : "root" === UU.type && Object.setPrototypeOf(UU, EU.prototype), UU[XU] = !0, UU.nodes && UU.nodes.forEach((UU => {
          vU.rebuild(UU)
        }))
      }, Vc
    }

    function DX() {
      if (rc) return Cc;
      rc = 1;
      let UU, pU, aU = hX();
      class EU extends aU {
        constructor(UU) {
          super({
            type: "document",
            ...UU
          }), this.nodes || (this.nodes = [])
        }
        toResult() {
          let aU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new UU(new pU, this, aU).stringify()
        }
      }
      return EU.registerLazyResult = pU => {
        UU = pU
      }, EU.registerProcessor = UU => {
        pU = UU
      }, Cc = EU, EU.default = EU, Cc
    }

    function vX() {
      if (fc) return Tc;
      fc = 1;
      let UU = {};
      return Tc = function(pU) {
        UU[pU] || (UU[pU] = !0, "undefined" !== typeof console && console.warn && console.warn(pU))
      }
    }

    function AX() {
      if (qc) return Wc;
      qc = 1;
      class UU {
        constructor(UU) {
          let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.type = "warning", this.text = UU, pU.node && pU.node.source) {
            let UU = pU.node.rangeBy(pU);
            this.line = UU.start.line, this.column = UU.start.column, this.endLine = UU.end.line, this.endColumn = UU.end.column
          }
          for (let aU in pU) this[aU] = pU[aU]
        }
        toString() {
          return this.node ? this.node.error(this.text, {
            index: this.index,
            plugin: this.plugin,
            word: this.word
          }).message : this.plugin ? this.plugin + ": " + this.text : this.text
        }
      }
      return Wc = UU, UU.default = UU, Wc
    }

    function nX() {
      if (Rc) return lc;
      Rc = 1;
      let UU = AX();
      class pU {
        constructor(UU, pU, aU) {
          this.processor = UU, this.messages = [], this.root = pU, this.opts = aU, this.css = void 0, this.map = void 0
        }
        toString() {
          return this.css
        }
        warn(pU) {
          let aU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          aU.plugin || this.lastPlugin && this.lastPlugin.postcssPlugin && (aU.plugin = this.lastPlugin.postcssPlugin);
          let EU = new UU(pU, aU);
          return this.messages.push(EU), EU
        }
        warnings() {
          return this.messages.filter((UU => "warning" === UU.type))
        }
        get content() {
          return this.css
        }
      }
      return lc = pU, pU.default = pU, lc
    }

    function MX() {
      if (Pc) return Fc;
      Pc = 1;
      const UU = "'".charCodeAt(0),
        pU = '"'.charCodeAt(0),
        aU = "\\".charCodeAt(0),
        EU = "/".charCodeAt(0),
        cU = "\n".charCodeAt(0),
        XU = " ".charCodeAt(0),
        dU = "\f".charCodeAt(0),
        HU = "\t".charCodeAt(0),
        sU = "\r".charCodeAt(0),
        hU = "[".charCodeAt(0),
        DU = "]".charCodeAt(0),
        vU = "(".charCodeAt(0),
        AU = ")".charCodeAt(0),
        nU = "{".charCodeAt(0),
        MU = "}".charCodeAt(0),
        KU = ";".charCodeAt(0),
        VU = "*".charCodeAt(0),
        bU = ":".charCodeAt(0),
        CU = "@".charCodeAt(0),
        rU = /[\t\n\f\r "#'()/;[\\\]{}]/g,
        TU = /[\t\n\f\r !"#'():;@[\\\]{}]|\/(?=\*)/g,
        fU = /.[\r\n"'(/\\]/,
        WU = /[\da-f]/i;
      return Fc = function(qU) {
        let lU, RU, FU, PU, IU, ZU, xU, zU, BU, uU, YU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          NU = qU.css.valueOf(),
          LU = YU.ignoreErrors,
          GU = NU.length,
          SU = 0,
          iU = [],
          jU = [];

        function eU(UU) {
          throw qU.error("Unclosed " + UU, SU)
        }
        return {
          back: function(UU) {
            jU.push(UU)
          },
          endOfFile: function() {
            return 0 === jU.length && SU >= GU
          },
          nextToken: function(qU) {
            if (jU.length) return jU.pop();
            if (SU >= GU) return;
            let YU = !!qU && qU.ignoreUnclosed;
            switch (lU = NU.charCodeAt(SU), lU) {
              case cU:
              case XU:
              case HU:
              case sU:
              case dU:
                RU = SU;
                do {
                  RU += 1, lU = NU.charCodeAt(RU)
                } while (lU === XU || lU === cU || lU === HU || lU === sU || lU === dU);
                uU = ["space", NU.slice(SU, RU)], SU = RU - 1;
                break;
              case hU:
              case DU:
              case nU:
              case MU:
              case bU:
              case KU:
              case AU: {
                let UU = String.fromCharCode(lU);
                uU = [UU, UU, SU];
                break
              }
              case vU:
                if (zU = iU.length ? iU.pop()[1] : "", BU = NU.charCodeAt(SU + 1), "url" === zU && BU !== UU && BU !== pU && BU !== XU && BU !== cU && BU !== HU && BU !== dU && BU !== sU) {
                  RU = SU;
                  do {
                    if (ZU = !1, RU = NU.indexOf(")", RU + 1), -1 === RU) {
                      if (LU || YU) {
                        RU = SU;
                        break
                      }
                      eU("bracket")
                    }
                    for (xU = RU; NU.charCodeAt(xU - 1) === aU;) xU -= 1, ZU = !ZU
                  } while (ZU);
                  uU = ["brackets", NU.slice(SU, RU + 1), SU, RU], SU = RU
                } else RU = NU.indexOf(")", SU + 1), PU = NU.slice(SU, RU + 1), -1 === RU || fU.test(PU) ? uU = ["(", "(", SU] : (uU = ["brackets", PU, SU, RU], SU = RU);
                break;
              case UU:
              case pU:
                FU = lU === UU ? "'" : '"', RU = SU;
                do {
                  if (ZU = !1, RU = NU.indexOf(FU, RU + 1), -1 === RU) {
                    if (LU || YU) {
                      RU = SU + 1;
                      break
                    }
                    eU("string")
                  }
                  for (xU = RU; NU.charCodeAt(xU - 1) === aU;) xU -= 1, ZU = !ZU
                } while (ZU);
                uU = ["string", NU.slice(SU, RU + 1), SU, RU], SU = RU;
                break;
              case CU:
                rU.lastIndex = SU + 1, rU.test(NU), RU = 0 === rU.lastIndex ? NU.length - 1 : rU.lastIndex - 2, uU = ["at-word", NU.slice(SU, RU + 1), SU, RU], SU = RU;
                break;
              case aU:
                for (RU = SU, IU = !0; NU.charCodeAt(RU + 1) === aU;) RU += 1, IU = !IU;
                if (lU = NU.charCodeAt(RU + 1), IU && lU !== EU && lU !== XU && lU !== cU && lU !== HU && lU !== sU && lU !== dU && (RU += 1, WU.test(NU.charAt(RU)))) {
                  for (; WU.test(NU.charAt(RU + 1));) RU += 1;
                  NU.charCodeAt(RU + 1) === XU && (RU += 1)
                }
                uU = ["word", NU.slice(SU, RU + 1), SU, RU], SU = RU;
                break;
              default:
                lU === EU && NU.charCodeAt(SU + 1) === VU ? (RU = NU.indexOf("*/", SU + 2) + 1, 0 === RU && (LU || YU ? RU = NU.length : eU("comment")), uU = ["comment", NU.slice(SU, RU + 1), SU, RU], SU = RU) : (TU.lastIndex = SU + 1, TU.test(NU), RU = 0 === TU.lastIndex ? NU.length - 1 : TU.lastIndex - 2, uU = ["word", NU.slice(SU, RU + 1), SU, RU], iU.push(uU), SU = RU)
            }
            return SU++, uU
          },
          position: function() {
            return SU
          }
        }
      }, Fc
    }

    function KX() {
      if (Zc) return Ic;
      Zc = 1;
      let UU = hX();
      class pU extends UU {
        constructor(UU) {
          super(UU), this.type = "atrule"
        }
        append() {
          return this.proxyOf.nodes || (this.nodes = []), super.append(...arguments)
        }
        prepend() {
          return this.proxyOf.nodes || (this.nodes = []), super.prepend(...arguments)
        }
      }
      return Ic = pU, pU.default = pU, UU.registerAtRule(pU), Ic
    }

    function VX() {
      if (zc) return xc;
      zc = 1;
      let UU, pU, aU = hX();
      class EU extends aU {
        constructor(UU) {
          super(UU), this.type = "root", this.nodes || (this.nodes = [])
        }
        normalize(UU, pU, aU) {
          let EU = super.normalize(UU);
          if (pU)
            if ("prepend" === aU) this.nodes.length > 1 ? pU.raws.before = this.nodes[1].raws.before : delete pU.raws.before;
            else if (this.first !== pU)
            for (let cU of EU) cU.raws.before = pU.raws.before;
          return EU
        }
        removeChild(UU, pU) {
          let aU = this.index(UU);
          return !pU && 0 === aU && this.nodes.length > 1 && (this.nodes[1].raws.before = this.nodes[aU].raws.before), super.removeChild(UU)
        }
        toResult() {
          let aU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new UU(new pU, this, aU).stringify()
        }
      }
      return EU.registerLazyResult = pU => {
        UU = pU
      }, EU.registerProcessor = UU => {
        pU = UU
      }, xc = EU, EU.default = EU, aU.registerRoot(EU), xc
    }

    function bX() {
      if (uc) return Bc;
      uc = 1;
      let UU = {
        comma: pU => UU.split(pU, [","], !0),
        space: pU => UU.split(pU, [" ", "\n", "\t"]),
        split(UU, pU, aU) {
          let EU = [],
            cU = "",
            XU = !1,
            dU = 0,
            HU = !1,
            sU = "",
            hU = !1;
          for (let DU of UU) hU ? hU = !1 : "\\" === DU ? hU = !0 : HU ? DU === sU && (HU = !1) : '"' === DU || "'" === DU ? (HU = !0, sU = DU) : "(" === DU ? dU += 1 : ")" === DU ? dU > 0 && (dU -= 1) : 0 === dU && pU.includes(DU) && (XU = !0), XU ? ("" !== cU && EU.push(cU.trim()), cU = "", XU = !1) : cU += DU;
          return (aU || "" !== cU) && EU.push(cU.trim()), EU
        }
      };
      return Bc = UU, UU.default = UU, Bc
    }

    function CX() {
      if (Nc) return Yc;
      Nc = 1;
      let UU = hX(),
        pU = bX();
      class aU extends UU {
        constructor(UU) {
          super(UU), this.type = "rule", this.nodes || (this.nodes = [])
        }
        get selectors() {
          return pU.comma(this.selector)
        }
        set selectors(UU) {
          let pU = this.selector ? this.selector.match(/,\s*/) : null,
            aU = pU ? pU[0] : "," + this.raw("between", "beforeOpen");
          this.selector = UU.join(aU)
        }
      }
      return Yc = aU, aU.default = aU, UU.registerRule(aU), Yc
    }

    function rX() {
      if (Gc) return Lc;
      Gc = 1;
      let UU = EX(),
        pU = MX(),
        aU = sX(),
        EU = KX(),
        cU = VX(),
        XU = CX();
      const dU = {
        empty: !0,
        space: !0
      };

      function HU(UU) {
        for (let pU = UU.length - 1; pU >= 0; pU--) {
          let aU = UU[pU],
            EU = aU[3] || aU[2];
          if (EU) return EU
        }
      }
      return Lc = class {
        constructor(UU) {
          this.input = UU, this.root = new cU, this.current = this.root, this.spaces = "", this.semicolon = !1, this.createTokenizer(), this.root.source = {
            input: UU,
            start: {
              column: 1,
              line: 1,
              offset: 0
            }
          }
        }
        atrule(UU) {
          let pU, aU, cU, XU = new EU;
          XU.name = UU[1].slice(1), "" === XU.name && this.unnamedAtrule(XU, UU), this.init(XU, UU[2]);
          let dU = !1,
            HU = !1,
            sU = [],
            hU = [];
          for (; !this.tokenizer.endOfFile();) {
            if (pU = (UU = this.tokenizer.nextToken())[0], "(" === pU || "[" === pU ? hU.push("(" === pU ? ")" : "]") : "{" === pU && hU.length > 0 ? hU.push("}") : pU === hU[hU.length - 1] && hU.pop(), 0 === hU.length) {
              if (";" === pU) {
                XU.source.end = this.uC(UU[2]), XU.source.end.offset++, this.semicolon = !0;
                break
              }
              if ("{" === pU) {
                HU = !0;
                break
              }
              if ("}" === pU) {
                if (sU.length > 0) {
                  for (cU = sU.length - 1, aU = sU[cU]; aU && "space" === aU[0];) aU = sU[--cU];
                  aU && (XU.source.end = this.uC(aU[3] || aU[2]), XU.source.end.offset++)
                }
                this.end(UU);
                break
              }
              sU.push(UU)
            } else sU.push(UU);
            if (this.tokenizer.endOfFile()) {
              dU = !0;
              break
            }
          }
          XU.raws.between = this.spacesAndCommentsFromEnd(sU), sU.length ? (XU.raws.afterName = this.spacesAndCommentsFromStart(sU), this.raw(XU, "params", sU), dU && (UU = sU[sU.length - 1], XU.source.end = this.uC(UU[3] || UU[2]), XU.source.end.offset++, this.spaces = XU.raws.between, XU.raws.between = "")) : (XU.raws.afterName = "", XU.params = ""), HU && (XU.nodes = [], this.current = XU)
        }
        checkMissedSemicolon(UU) {
          let pU = this.colon(UU);
          if (!1 === pU) return;
          let aU, EU = 0;
          for (let cU = pU - 1; cU >= 0 && (aU = UU[cU], "space" === aU[0] || (EU += 1, 2 !== EU)); cU--);
          throw this.input.error("Missed semicolon", "word" === aU[0] ? aU[3] + 1 : aU[2])
        }
        colon(UU) {
          let pU, aU, EU, cU = 0;
          for (let [XU, dU] of UU.entries()) {
            if (pU = dU, aU = pU[0], "(" === aU && (cU += 1), ")" === aU && (cU -= 1), 0 === cU && ":" === aU) {
              if (EU) {
                if ("word" === EU[0] && "progid" === EU[1]) continue;
                return XU
              }
              this.doubleColon(pU)
            }
            EU = pU
          }
          return !1
        }
        comment(UU) {
          let pU = new aU;
          this.init(pU, UU[2]), pU.source.end = this.uC(UU[3] || UU[2]), pU.source.end.offset++;
          let EU = UU[1].slice(2, -2);
          if (/^\s*$/.test(EU)) pU.text = "", pU.raws.left = EU, pU.raws.right = "";
          else {
            let UU = EU.match(/^(\s*)([^]*\S)(\s*)$/);
            pU.text = UU[2], pU.raws.left = UU[1], pU.raws.right = UU[3]
          }
        }
        createTokenizer() {
          this.tokenizer = pU(this.input)
        }
        decl(pU, aU) {
          let EU = new UU;
          this.init(EU, pU[0][2]);
          let cU, XU = pU[pU.length - 1];
          for (";" === XU[0] && (this.semicolon = !0, pU.pop()), EU.source.end = this.uC(XU[3] || XU[2] || HU(pU)), EU.source.end.offset++;
            "word" !== pU[0][0];) 1 === pU.length && this.unknownWord(pU), EU.raws.before += pU.shift()[1];
          for (EU.source.start = this.uC(pU[0][2]), EU.prop = ""; pU.length;) {
            let UU = pU[0][0];
            if (":" === UU || "space" === UU || "comment" === UU) break;
            EU.prop += pU.shift()[1]
          }
          for (EU.raws.between = ""; pU.length;) {
            if (cU = pU.shift(), ":" === cU[0]) {
              EU.raws.between += cU[1];
              break
            }
            "word" === cU[0] && /\w/.test(cU[1]) && this.unknownWord([cU]), EU.raws.between += cU[1]
          }
          "_" !== EU.prop[0] && "*" !== EU.prop[0] || (EU.raws.before += EU.prop[0], EU.prop = EU.prop.slice(1));
          let dU, sU = [];
          for (; pU.length && (dU = pU[0][0], "space" === dU || "comment" === dU);) sU.push(pU.shift());
          this.precheckMissedSemicolon(pU);
          for (let UU = pU.length - 1; UU >= 0; UU--) {
            if (cU = pU[UU], "!important" === cU[1].toLowerCase()) {
              EU.important = !0;
              let aU = this.stringFrom(pU, UU);
              aU = this.spacesFromEnd(pU) + aU, " !important" !== aU && (EU.raws.important = aU);
              break
            }
            if ("important" === cU[1].toLowerCase()) {
              let aU = pU.slice(0),
                cU = "";
              for (let pU = UU; pU > 0; pU--) {
                let UU = aU[pU][0];
                if (0 === cU.trim().indexOf("!") && "space" !== UU) break;
                cU = aU.pop()[1] + cU
              }
              0 === cU.trim().indexOf("!") && (EU.important = !0, EU.raws.important = cU, pU = aU)
            }
            if ("space" !== cU[0] && "comment" !== cU[0]) break
          }
          pU.some((UU => "space" !== UU[0] && "comment" !== UU[0])) && (EU.raws.between += sU.map((UU => UU[1])).join(""), sU = []), this.raw(EU, "value", sU.concat(pU), aU), EU.value.includes(":") && !aU && this.checkMissedSemicolon(pU)
        }
        doubleColon(UU) {
          throw this.input.error("Double colon", {
            offset: UU[2]
          }, {
            offset: UU[2] + UU[1].length
          })
        }
        emptyRule(UU) {
          let pU = new XU;
          this.init(pU, UU[2]), pU.selector = "", pU.raws.between = "", this.current = pU
        }
        end(UU) {
          this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.semicolon = !1, this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.spaces = "", this.current.parent ? (this.current.source.end = this.uC(UU[2]), this.current.source.end.offset++, this.current = this.current.parent) : this.unexpectedClose(UU)
        }
        endFile() {
          this.current.parent && this.unclosedBlock(), this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.root.source.end = this.uC(this.tokenizer.position())
        }
        freeSemicolon(UU) {
          if (this.spaces += UU[1], this.current.nodes) {
            let UU = this.current.nodes[this.current.nodes.length - 1];
            UU && "rule" === UU.type && !UU.raws.ownSemicolon && (UU.raws.ownSemicolon = this.spaces, this.spaces = "")
          }
        }
        uC(UU) {
          let pU = this.input.fromOffset(UU);
          return {
            column: pU.col,
            line: pU.line,
            offset: UU
          }
        }
        init(UU, pU) {
          this.current.push(UU), UU.source = {
            input: this.input,
            start: this.uC(pU)
          }, UU.raws.before = this.spaces, this.spaces = "", "comment" !== UU.type && (this.semicolon = !1)
        }
        other(UU) {
          let pU = !1,
            aU = null,
            EU = !1,
            cU = null,
            XU = [],
            dU = UU[1].startsWith("--"),
            HU = [],
            sU = UU;
          for (; sU;) {
            if (aU = sU[0], HU.push(sU), "(" === aU || "[" === aU) cU || (cU = sU), XU.push("(" === aU ? ")" : "]");
            else if (dU && EU && "{" === aU) cU || (cU = sU), XU.push("}");
            else if (0 === XU.length) {
              if (";" === aU) {
                if (EU) return void this.decl(HU, dU);
                break
              }
              if ("{" === aU) return void this.rule(HU);
              if ("}" === aU) {
                this.tokenizer.back(HU.pop()), pU = !0;
                break
              }
              ":" === aU && (EU = !0)
            } else aU === XU[XU.length - 1] && (XU.pop(), 0 === XU.length && (cU = null));
            sU = this.tokenizer.nextToken()
          }
          if (this.tokenizer.endOfFile() && (pU = !0), XU.length > 0 && this.unclosedBracket(cU), pU && EU) {
            if (!dU)
              for (; HU.length && (sU = HU[HU.length - 1][0], "space" === sU || "comment" === sU);) this.tokenizer.back(HU.pop());
            this.decl(HU, dU)
          } else this.unknownWord(HU)
        }
        parse() {
          let UU;
          for (; !this.tokenizer.endOfFile();) switch (UU = this.tokenizer.nextToken(), UU[0]) {
            case "space":
              this.spaces += UU[1];
              break;
            case ";":
              this.freeSemicolon(UU);
              break;
            case "}":
              this.end(UU);
              break;
            case "comment":
              this.comment(UU);
              break;
            case "at-word":
              this.atrule(UU);
              break;
            case "{":
              this.emptyRule(UU);
              break;
            default:
              this.other(UU)
          }
          this.endFile()
        }
        precheckMissedSemicolon() {}
        raw(UU, pU, aU, EU) {
          let cU, XU, HU, sU, hU = aU.length,
            DU = "",
            vU = !0;
          for (let AU = 0; AU < hU; AU += 1) cU = aU[AU], XU = cU[0], "space" !== XU || AU !== hU - 1 || EU ? "comment" === XU ? (sU = aU[AU - 1] ? aU[AU - 1][0] : "empty", HU = aU[AU + 1] ? aU[AU + 1][0] : "empty", dU[sU] || dU[HU] || "," === DU.slice(-1) ? vU = !1 : DU += cU[1]) : DU += cU[1] : vU = !1;
          if (!vU) {
            let EU = aU.reduce(((UU, pU) => UU + pU[1]), "");
            UU.raws[pU] = {
              raw: EU,
              value: DU
            }
          }
          UU[pU] = DU
        }
        rule(UU) {
          UU.pop();
          let pU = new XU;
          this.init(pU, UU[0][2]), pU.raws.between = this.spacesAndCommentsFromEnd(UU), this.raw(pU, "selector", UU), this.current = pU
        }
        spacesAndCommentsFromEnd(UU) {
          let pU, aU = "";
          for (; UU.length && (pU = UU[UU.length - 1][0], "space" === pU || "comment" === pU);) aU = UU.pop()[1] + aU;
          return aU
        }
        spacesAndCommentsFromStart(UU) {
          let pU, aU = "";
          for (; UU.length && (pU = UU[0][0], "space" === pU || "comment" === pU);) aU += UU.shift()[1];
          return aU
        }
        spacesFromEnd(UU) {
          let pU, aU = "";
          for (; UU.length && (pU = UU[UU.length - 1][0], "space" === pU);) aU = UU.pop()[1] + aU;
          return aU
        }
        stringFrom(UU, pU) {
          let aU = "";
          for (let EU = pU; EU < UU.length; EU++) aU += UU[EU][1];
          return UU.splice(pU, UU.length - pU), aU
        }
        unclosedBlock() {
          let UU = this.current.source.start;
          throw this.input.error("Unclosed block", UU.line, UU.column)
        }
        unclosedBracket(UU) {
          throw this.input.error("Unclosed bracket", {
            offset: UU[2]
          }, {
            offset: UU[2] + 1
          })
        }
        unexpectedClose(UU) {
          throw this.input.error("Unexpected }", {
            offset: UU[2]
          }, {
            offset: UU[2] + 1
          })
        }
        unknownWord(UU) {
          throw this.input.error("Unknown word", {
            offset: UU[0][2]
          }, {
            offset: UU[0][2] + UU[0][1].length
          })
        }
        unnamedAtrule(UU, pU) {
          throw this.input.error("At-rule without name", {
            offset: pU[2]
          }, {
            offset: pU[2] + pU[1].length
          })
        }
      }
    }

    function TX() {
      if (ic) return Sc;
      ic = 1;
      let UU = hX(),
        pU = rX(),
        aU = dX();

      function EU(UU, EU) {
        let cU = new aU(UU, EU),
          XU = new pU(cU);
        try {
          XU.parse()
        } catch (dU) {
          throw dU
        }
        return XU.root
      }
      return Sc = EU, EU.default = EU, UU.registerParse(EU), Sc
    }

    function fX() {
      if (ec) return jc;
      ec = 1;
      let {
        isClean: UU,
        my: pU
      } = Oc(), aU = HX(), EU = pX(), cU = hX(), XU = DX(), dU = (vX(), nX()), HU = TX(), sU = VX();
      const hU = {
          atrule: "AtRule",
          comment: "Comment",
          decl: "Declaration",
          document: "Document",
          root: "Root",
          rule: "Rule"
        },
        DU = {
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
        vU = {
          Once: !0,
          postcssPlugin: !0,
          prepare: !0
        };

      function AU(UU) {
        return "object" === typeof UU && "function" === typeof UU.then
      }

      function nU(UU) {
        let pU = !1,
          aU = hU[UU.type];
        return "decl" === UU.type ? pU = UU.prop.toLowerCase() : "atrule" === UU.type && (pU = UU.name.toLowerCase()), pU && UU.append ? [aU, aU + "-" + pU, 0, aU + "Exit", aU + "Exit-" + pU] : pU ? [aU, aU + "-" + pU, aU + "Exit", aU + "Exit-" + pU] : UU.append ? [aU, 0, aU + "Exit"] : [aU, aU + "Exit"]
      }

      function MU(UU) {
        let pU;
        return pU = "document" === UU.type ? ["Document", 0, "DocumentExit"] : "root" === UU.type ? ["Root", 0, "RootExit"] : nU(UU), {
          eventIndex: 0,
          events: pU,
          iterator: 0,
          node: UU,
          visitorIndex: 0,
          visitors: []
        }
      }

      function KU(pU) {
        return pU[UU] = !1, pU.nodes && pU.nodes.forEach((UU => KU(UU))), pU
      }
      let VU = {};
      class bU {
        constructor(UU, aU, EU) {
          let XU;
          if (this.stringified = !1, this.processed = !1, "object" !== typeof aU || null === aU || "root" !== aU.type && "document" !== aU.type)
            if (aU instanceof bU || aU instanceof dU) XU = KU(aU.root), aU.map && ("undefined" === typeof EU.map && (EU.map = {}), EU.map.inline || (EU.map.inline = !1), EU.map.prev = aU.map);
            else {
              let UU = HU;
              EU.syntax && (UU = EU.syntax.parse), EU.parser && (UU = EU.parser), UU.parse && (UU = UU.parse);
              try {
                XU = UU(aU, EU)
              } catch (sU) {
                this.processed = !0, this.error = sU
              }
              XU && !XU[pU] && cU.rebuild(XU)
            }
          else XU = KU(aU);
          this.result = new dU(UU, XU, EU), this.helpers = {
            ...VU,
            postcss: VU,
            result: this.result
          }, this.plugins = this.processor.plugins.map((UU => "object" === typeof UU && UU.prepare ? {
            ...UU,
            ...UU.prepare(this.result)
          } : UU))
        }
        async () {
          return this.error ? Promise.reject(this.error) : this.processed ? Promise.resolve(this.result) : (this.processing || (this.processing = this.runAsync()), this.processing)
        } catch (UU) {
          return this.async().catch(UU)
        } finally(UU) {
          return this.async().then(UU, UU)
        }
        getAsyncError() {
          throw new Error("Use process(css).then(cb) to work with async plugins")
        }
        handleError(UU, pU) {
          let aU = this.result.lastPlugin;
          try {
            pU && pU.addToError(UU), this.error = UU, "CssSyntaxError" !== UU.name || UU.plugin ? aU.postcssVersion : (UU.plugin = aU.postcssPlugin, UU.setMessage())
          } catch (EU) {
            console && console.error && console.error(EU)
          }
          return UU
        }
        prepareVisitors() {
          this.listeners = {};
          let UU = (UU, pU, aU) => {
            this.listeners[pU] || (this.listeners[pU] = []), this.listeners[pU].push([UU, aU])
          };
          for (let pU of this.plugins)
            if ("object" === typeof pU)
              for (let aU in pU) {
                if (!DU[aU] && /^[A-Z]/.test(aU)) throw new Error(`Unknown event ${aU} in ${pU.postcssPlugin}. Try to update PostCSS (${this.processor.version} now).`);
                if (!vU[aU])
                  if ("object" === typeof pU[aU])
                    for (let EU in pU[aU]) UU(pU, "*" === EU ? aU : aU + "-" + EU.toLowerCase(), pU[aU][EU]);
                  else "function" === typeof pU[aU] && UU(pU, aU, pU[aU])
              }
          this.hasListener = Object.keys(this.listeners).length > 0
        }
        async runAsync() {
          this.plugin = 0;
          for (let UU = 0; UU < this.plugins.length; UU++) {
            let aU = this.plugins[UU],
              EU = this.runOnRoot(aU);
            if (AU(EU)) try {
              await EU
            } catch (pU) {
              throw this.handleError(pU)
            }
          }
          if (this.prepareVisitors(), this.hasListener) {
            let pU = this.result.root;
            for (; !pU[UU];) {
              pU[UU] = !0;
              let EU = [MU(pU)];
              for (; EU.length > 0;) {
                let UU = this.visitTick(EU);
                if (AU(UU)) try {
                  await UU
                } catch (aU) {
                  let UU = EU[EU.length - 1].node;
                  throw this.handleError(aU, UU)
                }
              }
            }
            if (this.listeners.OnceExit)
              for (let [UU, EU] of this.listeners.OnceExit) {
                this.result.lastPlugin = UU;
                try {
                  if ("document" === pU.type) {
                    let UU = pU.nodes.map((UU => EU(UU, this.helpers)));
                    await Promise.all(UU)
                  } else await EU(pU, this.helpers)
                } catch (aU) {
                  throw this.handleError(aU)
                }
              }
          }
          return this.processed = !0, this.stringify()
        }
        runOnRoot(UU) {
          this.result.lastPlugin = UU;
          try {
            if ("object" === typeof UU && UU.Once) {
              if ("document" === this.result.root.type) {
                let pU = this.result.root.nodes.map((pU => UU.Once(pU, this.helpers)));
                return AU(pU[0]) ? Promise.all(pU) : pU
              }
              return UU.Once(this.result.root, this.helpers)
            }
            if ("function" === typeof UU) return UU(this.result.root, this.result)
          } catch (pU) {
            throw this.handleError(pU)
          }
        }
        stringify() {
          if (this.error) throw this.error;
          if (this.stringified) return this.result;
          this.stringified = !0, this.sync();
          let UU = this.result.opts,
            pU = EU;
          UU.syntax && (pU = UU.syntax.stringify), UU.stringifier && (pU = UU.stringifier), pU.stringify && (pU = pU.stringify);
          let cU = new aU(pU, this.result.root, this.result.opts).generate();
          return this.result.css = cU[0], this.result.map = cU[1], this.result
        }
        sync() {
          if (this.error) throw this.error;
          if (this.processed) return this.result;
          if (this.processed = !0, this.processing) throw this.getAsyncError();
          for (let UU of this.plugins) {
            if (AU(this.runOnRoot(UU))) throw this.getAsyncError()
          }
          if (this.prepareVisitors(), this.hasListener) {
            let pU = this.result.root;
            for (; !pU[UU];) pU[UU] = !0, this.walkSync(pU);
            if (this.listeners.OnceExit)
              if ("document" === pU.type)
                for (let UU of pU.nodes) this.visitSync(this.listeners.OnceExit, UU);
              else this.visitSync(this.listeners.OnceExit, pU)
          }
          return this.result
        }
        then(UU, pU) {
          return this.async().then(UU, pU)
        }
        toString() {
          return this.css
        }
        visitSync(UU, pU) {
          for (let [EU, cU] of UU) {
            let UU;
            this.result.lastPlugin = EU;
            try {
              UU = cU(pU, this.helpers)
            } catch (aU) {
              throw this.handleError(aU, pU.proxyOf)
            }
            if ("root" !== pU.type && "document" !== pU.type && !pU.parent) return !0;
            if (AU(UU)) throw this.getAsyncError()
          }
        }
        visitTick(pU) {
          let aU = pU[pU.length - 1],
            {
              node: EU,
              visitors: cU
            } = aU;
          if ("root" !== EU.type && "document" !== EU.type && !EU.parent) return void pU.pop();
          if (cU.length > 0 && aU.visitorIndex < cU.length) {
            let [UU, pU] = cU[aU.visitorIndex];
            aU.visitorIndex += 1, aU.visitorIndex === cU.length && (aU.visitors = [], aU.visitorIndex = 0), this.result.lastPlugin = UU;
            try {
              return pU(EU.toProxy(), this.helpers)
            } catch (dU) {
              throw this.handleError(dU, EU)
            }
          }
          if (0 !== aU.iterator) {
            let cU, XU = aU.iterator;
            for (; cU = EU.nodes[EU.indexes[XU]];)
              if (EU.indexes[XU] += 1, !cU[UU]) return cU[UU] = !0, void pU.push(MU(cU));
            aU.iterator = 0, delete EU.indexes[XU]
          }
          let XU = aU.events;
          for (; aU.eventIndex < XU.length;) {
            let pU = XU[aU.eventIndex];
            if (aU.eventIndex += 1, 0 === pU) return void(EU.nodes && EU.nodes.length && (EU[UU] = !0, aU.iterator = EU.getIterator()));
            if (this.listeners[pU]) return void(aU.visitors = this.listeners[pU])
          }
          pU.pop()
        }
        walkSync(pU) {
          pU[UU] = !0;
          let aU = nU(pU);
          for (let EU of aU)
            if (0 === EU) pU.nodes && pU.each((pU => {
              pU[UU] || this.walkSync(pU)
            }));
            else {
              let UU = this.listeners[EU];
              if (UU && this.visitSync(UU, pU.toProxy())) return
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
      return bU.registerPostcss = UU => {
        VU = UU
      }, jc = bU, bU.default = bU, sU.registerLazyResult(bU), XU.registerLazyResult(bU), jc
    }

    function WX() {
      if (tc) return Qc;
      tc = 1;
      let UU = HX(),
        pU = pX(),
        aU = (vX(), TX());
      const EU = nX();
      class cU {
        constructor(aU, cU, XU) {
          let dU;
          cU = cU.toString(), this.stringified = !1, this._processor = aU, this._css = cU, this._opts = XU, this._map = void 0;
          let HU = pU;
          this.result = new EU(this._processor, dU, this._opts), this.result.css = cU;
          let sU = this;
          Object.defineProperty(this.result, "root", {
            get: () => sU.root
          });
          let hU = new UU(HU, dU, this._opts, cU);
          if (hU.isMap()) {
            let [UU, pU] = hU.generate();
            UU && (this.result.css = UU), pU && (this.result.map = pU)
          } else hU.clearAnnotation(), this.result.css = hU.css
        }
        async () {
          return this.error ? Promise.reject(this.error) : Promise.resolve(this.result)
        } catch (UU) {
          return this.async().catch(UU)
        } finally(UU) {
          return this.async().then(UU, UU)
        }
        sync() {
          if (this.error) throw this.error;
          return this.result
        }
        then(UU, pU) {
          return this.async().then(UU, pU)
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
          let UU, pU = aU;
          try {
            UU = pU(this._css, this._opts)
          } catch (EU) {
            this.error = EU
          }
          if (this.error) throw this.error;
          return this._root = UU, UU
        }
        get[Symbol.toStringTag]() {
          return "NoWorkResult"
        }
      }
      return Qc = cU, cU.default = cU, Qc
    }

    function qX() {
      if (yc) return Jc;
      yc = 1;
      let UU = WX(),
        pU = fX(),
        aU = DX(),
        EU = VX();
      class cU {
        constructor() {
          let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
          this.version = "8.4.38", this.plugins = this.normalize(UU)
        }
        normalize(UU) {
          let pU = [];
          for (let aU of UU)
            if (!0 === aU.postcss ? aU = aU() : aU.postcss && (aU = aU.postcss), "object" === typeof aU && Array.isArray(aU.plugins)) pU = pU.concat(aU.plugins);
            else if ("object" === typeof aU && aU.postcssPlugin) pU.push(aU);
          else if ("function" === typeof aU) pU.push(aU);
          else {
            if ("object" !== typeof aU || !aU.parse && !aU.stringify) throw new Error(aU + " is not a PostCSS plugin")
          }
          return pU
        }
        process(aU) {
          let EU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          return this.plugins.length || EU.parser || EU.stringifier || EU.syntax ? new pU(this, aU, EU) : new UU(this, aU, EU)
        }
        use(UU) {
          return this.plugins = this.plugins.concat(this.normalize([UU])), this
        }
      }
      return Jc = cU, cU.default = cU, EU.registerProcessor(cU), aU.registerProcessor(cU), Jc
    }

    function lX() {
      if (oc) return kc;
      oc = 1;
      let UU = EX(),
        pU = XX(),
        aU = sX(),
        EU = KX(),
        cU = dX(),
        XU = VX(),
        dU = CX();

      function HU(sU, hU) {
        if (Array.isArray(sU)) return sU.map((UU => HU(UU)));
        let {
          inputs: DU,
          ...vU
        } = sU;
        if (DU) {
          hU = [];
          for (let UU of DU) {
            let aU = {
              ...UU,
              __proto__: cU.prototype
            };
            aU.map && (aU.map = {
              ...aU.map,
              __proto__: pU.prototype
            }), hU.push(aU)
          }
        }
        if (vU.nodes && (vU.nodes = sU.nodes.map((UU => HU(UU, hU)))), vU.source) {
          let {
            inputId: UU,
            ...pU
          } = vU.source;
          vU.source = pU, null != UU && (vU.source.input = hU[UU])
        }
        if ("root" === vU.type) return new XU(vU);
        if ("decl" === vU.type) return new UU(vU);
        if ("rule" === vU.type) return new dU(vU);
        if ("comment" === vU.type) return new aU(vU);
        if ("atrule" === vU.type) return new EU(vU);
        throw new Error("Unknown node type: " + sU.type)
      }
      return kc = HU, HU.default = HU, kc
    }
    const RX = jE(function() {
      if (mc) return gc;
      mc = 1;
      let UU = gE(),
        pU = EX(),
        aU = fX(),
        EU = hX(),
        cU = qX(),
        XU = pX(),
        dU = lX(),
        HU = DX(),
        sU = AX(),
        hU = sX(),
        DU = KX(),
        vU = nX(),
        AU = dX(),
        nU = TX(),
        MU = bX(),
        KU = CX(),
        VU = VX(),
        bU = aX();

      function CU() {
        for (var UU = arguments.length, pU = new Array(UU), aU = 0; aU < UU; aU++) pU[aU] = arguments[aU];
        return 1 === pU.length && Array.isArray(pU[0]) && (pU = pU[0]), new cU(pU)
      }
      return CU.plugin = function(UU, pU) {
        let aU, EU = !1;

        function XU() {
          console && console.warn && !EU && (EU = !0, console.warn(UU + ": postcss.plugin was deprecated. Migration guide:\nhttps://evilmartians.com/chronicles/postcss-8-plugin-migration"), {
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
          }.LANG.startsWith("cn") && console.warn(UU + ": \u91cc\u9762 postcss.plugin \u88ab\u5f03\u7528. \u8fc1\u79fb\u6307\u5357:\nhttps://www.w3ctech.com/topic/2226"));
          let aU = pU(...arguments);
          return aU.postcssPlugin = UU, aU.postcssVersion = (new cU).version, aU
        }
        return Object.defineProperty(XU, "postcss", {
          get: () => (aU || (aU = XU()), aU)
        }), XU.process = function(UU, pU, aU) {
          return CU([XU(aU)]).process(UU, pU)
        }, XU
      }, CU.stringify = XU, CU.parse = nU, CU.fromJSON = dU, CU.list = MU, CU.comment = UU => new hU(UU), CU.atRule = UU => new DU(UU), CU.decl = UU => new pU(UU), CU.rule = UU => new KU(UU), CU.root = UU => new VU(UU), CU.document = UU => new HU(UU), CU.CssSyntaxError = UU, CU.Declaration = pU, CU.Container = EU, CU.Processor = cU, CU.Document = HU, CU.Comment = hU, CU.Warning = sU, CU.AtRule = DU, CU.Result = vU, CU.Input = AU, CU.Rule = KU, CU.Root = VU, CU.Node = bU, aU.registerPostcss(CU), gc = CU, CU.default = CU, gc
    }());
    RX.stringify, RX.fromJSON, RX.plugin, RX.parse, RX.list, RX.document, RX.comment, RX.atRule, RX.rule, RX.decl, RX.root, RX.CssSyntaxError, RX.Declaration, RX.Container, RX.Processor, RX.Document, RX.Comment, RX.Warning, RX.AtRule, RX.Result, RX.Input, RX.Rule, RX.Root, RX.Node;
    var FX = (UU => (UU[UU.Document = 0] = "Document", UU[UU.DocumentType = 1] = "DocumentType", UU[UU.Element = 2] = "Element", UU[UU.Text = 3] = "Text", UU[UU.CDATA = 4] = "CDATA", UU[UU.Comment = 5] = "Comment", UU))(FX || {});

    function PX(UU) {
      const pU = {},
        aU = /:(.+)/;
      return UU.replace(/\/\*.*?\*\//g, "").split(/;(?![^(]*\))/g).forEach((function(UU) {
        if (UU) {
          const EU = UU.split(aU);
          EU.length > 1 && (pU[zX(EU[0].trim())] = EU[1].trim())
        }
      })), pU
    }

    function IX(UU) {
      const pU = [];
      for (const aU in UU) {
        const EU = UU[aU];
        if ("string" !== typeof EU) continue;
        const cU = uX(aU);
        pU.push(`${cU}: ${EU};`)
      }
      return pU.join(" ")
    }
    const ZX = /-([a-z])/g,
      xX = /^--[a-zA-Z0-9-]+$/,
      zX = UU => xX.test(UU) ? UU : UU.replace(ZX, ((UU, pU) => pU ? pU.toUpperCase() : "")),
      BX = /\B([A-Z])/g,
      uX = UU => UU.replace(BX, "-$1").toLowerCase();
    class YX {
      constructor() {
        NE(this, "parentElement", null), NE(this, "parentNode", null), NE(this, "ownerDocument"), NE(this, "firstChild", null), NE(this, "lastChild", null), NE(this, "previousSibling", null), NE(this, "nextSibling", null), NE(this, "ELEMENT_NODE", 1), NE(this, "TEXT_NODE", 3), NE(this, "nodeType"), NE(this, "nodeName"), NE(this, "RRNodeType")
      }
      get childNodes() {
        const UU = [];
        let pU = this.firstChild;
        for (; pU;) UU.push(pU), pU = pU.nextSibling;
        return UU
      }
      contains(UU) {
        if (!(UU instanceof YX)) return !1;
        if (UU.ownerDocument !== this.ownerDocument) return !1;
        if (UU === this) return !0;
        for (; UU.parentNode;) {
          if (UU.parentNode === this) return !0;
          UU = UU.parentNode
        }
        return !1
      }
      appendChild(UU) {
        throw new Error("RRDomException: Failed to execute 'appendChild' on 'RRNode': This RRNode type does not support this method.")
      }
      insertBefore(UU, pU) {
        throw new Error("RRDomException: Failed to execute 'insertBefore' on 'RRNode': This RRNode type does not support this method.")
      }
      removeChild(UU) {
        throw new Error("RRDomException: Failed to execute 'removeChild' on 'RRNode': This RRNode type does not support this method.")
      }
      toString() {
        return "RRNode"
      }
    }
    class NX extends YX {
      constructor() {
        for (var UU = arguments.length, pU = new Array(UU), aU = 0; aU < UU; aU++) pU[aU] = arguments[aU];
        super(pU), NE(this, "nodeType", 9), NE(this, "nodeName", "#document"), NE(this, "compatMode", "CSS1Compat"), NE(this, "RRNodeType", FX.Document), NE(this, "textContent", null), this.ownerDocument = this
      }
      get documentElement() {
        return this.childNodes.find((UU => UU.RRNodeType === FX.Element && "HTML" === UU.tagName)) || null
      }
      get body() {
        var UU;
        return (null == (UU = this.documentElement) ? void 0 : UU.childNodes.find((UU => UU.RRNodeType === FX.Element && "BODY" === UU.tagName))) || null
      }
      get head() {
        var UU;
        return (null == (UU = this.documentElement) ? void 0 : UU.childNodes.find((UU => UU.RRNodeType === FX.Element && "HEAD" === UU.tagName))) || null
      }
      get implementation() {
        return this
      }
      get firstElementChild() {
        return this.documentElement
      }
      appendChild(UU) {
        const pU = UU.RRNodeType;
        if ((pU === FX.Element || pU === FX.DocumentType) && this.childNodes.some((UU => UU.RRNodeType === pU))) throw new Error(`RRDomException: Failed to execute 'appendChild' on 'RRNode': Only one ${pU===FX.Element?"RRElement":"RRDoctype"} on RRDocument allowed.`);
        const aU = JX(this, UU);
        return aU.parentElement = null, aU
      }
      insertBefore(UU, pU) {
        const aU = UU.RRNodeType;
        if ((aU === FX.Element || aU === FX.DocumentType) && this.childNodes.some((UU => UU.RRNodeType === aU))) throw new Error(`RRDomException: Failed to execute 'insertBefore' on 'RRNode': Only one ${aU===FX.Element?"RRElement":"RRDoctype"} on RRDocument allowed.`);
        const EU = yX(this, UU, pU);
        return EU.parentElement = null, EU
      }
      removeChild(UU) {
        return kX(this, UU)
      }
      open() {
        this.firstChild = null, this.lastChild = null
      }
      close() {}
      write(UU) {
        let pU;
        if ('<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "">' === UU ? pU = "-//W3C//DTD XHTML 1.0 Transitional//EN" : '<!DOCTYPE html PUBLIC "-//W3C//DTD HTML 4.0 Transitional//EN" "">' === UU && (pU = "-//W3C//DTD HTML 4.0 Transitional//EN"), pU) {
          const UU = this.createDocumentType("html", pU, "");
          this.open(), this.appendChild(UU)
        }
      }
      createDocument(UU, pU, aU) {
        return new NX
      }
      createDocumentType(UU, pU, aU) {
        const EU = new LX(UU, pU, aU);
        return EU.ownerDocument = this, EU
      }
      createElement(UU) {
        const pU = new GX(UU);
        return pU.ownerDocument = this, pU
      }
      createElementNS(UU, pU) {
        return this.createElement(pU)
      }
      createTextNode(UU) {
        const pU = new jX(UU);
        return pU.ownerDocument = this, pU
      }
      createComment(UU) {
        const pU = new eX(UU);
        return pU.ownerDocument = this, pU
      }
      createCDATASection(UU) {
        const pU = new QX(UU);
        return pU.ownerDocument = this, pU
      }
      toString() {
        return "RRDocument"
      }
    }
    class LX extends YX {
      constructor(UU, pU, aU) {
        super(), NE(this, "nodeType", 10), NE(this, "RRNodeType", FX.DocumentType), NE(this, "name"), NE(this, "publicId"), NE(this, "systemId"), NE(this, "textContent", null), this.name = UU, this.publicId = pU, this.systemId = aU, this.nodeName = UU
      }
      toString() {
        return "RRDocumentType"
      }
    }
    class GX extends YX {
      constructor(UU) {
        super(), NE(this, "nodeType", 1), NE(this, "RRNodeType", FX.Element), NE(this, "tagName"), NE(this, "attributes", {}), NE(this, "shadowRoot", null), NE(this, "scrollLeft"), NE(this, "scrollTop"), this.tagName = UU.toUpperCase(), this.nodeName = UU.toUpperCase()
      }
      get textContent() {
        let UU = "";
        return this.childNodes.forEach((pU => UU += pU.textContent)), UU
      }
      set textContent(UU) {
        this.firstChild = null, this.lastChild = null, this.appendChild(this.ownerDocument.createTextNode(UU))
      }
      get classList() {
        return new tX(this.attributes.class, (UU => {
          this.attributes.class = UU
        }))
      }
      get id() {
        return this.attributes.id || ""
      }
      get className() {
        return this.attributes.class || ""
      }
      get style() {
        const UU = this.attributes.style ? PX(this.attributes.style) : {},
          pU = /\B([A-Z])/g;
        return UU.setProperty = (aU, EU, cU) => {
          if (pU.test(aU)) return;
          const XU = zX(aU);
          EU ? UU[XU] = EU : delete UU[XU], "important" === cU && (UU[XU] += " !important"), this.attributes.style = IX(UU)
        }, UU.removeProperty = aU => {
          if (pU.test(aU)) return "";
          const EU = zX(aU),
            cU = UU[EU] || "";
          return delete UU[EU], this.attributes.style = IX(UU), cU
        }, UU
      }
      getAttribute(UU) {
        return void 0 === this.attributes[UU] ? null : this.attributes[UU]
      }
      setAttribute(UU, pU) {
        this.attributes[UU] = pU
      }
      setAttributeNS(UU, pU, aU) {
        this.setAttribute(pU, aU)
      }
      removeAttribute(UU) {
        delete this.attributes[UU]
      }
      appendChild(UU) {
        return JX(this, UU)
      }
      insertBefore(UU, pU) {
        return yX(this, UU, pU)
      }
      removeChild(UU) {
        return kX(this, UU)
      }
      attachShadow(UU) {
        const pU = this.ownerDocument.createElement("SHADOWROOT");
        return this.shadowRoot = pU, pU
      }
      dispatchEvent(UU) {
        return !0
      }
      toString() {
        let UU = "";
        for (const pU in this.attributes) UU += `${pU}="${this.attributes[pU]}" `;
        return `${this.tagName} ${UU}`
      }
    }
    class SX extends GX {
      constructor() {
        super(...arguments), NE(this, "currentTime"), NE(this, "volume"), NE(this, "paused"), NE(this, "muted"), NE(this, "playbackRate"), NE(this, "loop")
      }
      attachShadow(UU) {
        throw new Error("RRDomException: Failed to execute 'attachShadow' on 'RRElement': This RRElement does not support attachShadow")
      }
      play() {
        this.paused = !1
      }
      pause() {
        this.paused = !0
      }
    }
    class iX extends GX {
      constructor() {
        super(...arguments), NE(this, "tagName", "DIALOG"), NE(this, "nodeName", "DIALOG")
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
    class jX extends YX {
      constructor(UU) {
        super(), NE(this, "nodeType", 3), NE(this, "nodeName", "#text"), NE(this, "RRNodeType", FX.Text), NE(this, "data"), this.data = UU
      }
      get textContent() {
        return this.data
      }
      set textContent(UU) {
        this.data = UU
      }
      toString() {
        return `RRText text=${JSON.stringify(this.data)}`
      }
    }
    class eX extends YX {
      constructor(UU) {
        super(), NE(this, "nodeType", 8), NE(this, "nodeName", "#comment"), NE(this, "RRNodeType", FX.Comment), NE(this, "data"), this.data = UU
      }
      get textContent() {
        return this.data
      }
      set textContent(UU) {
        this.data = UU
      }
      toString() {
        return `RRComment text=${JSON.stringify(this.data)}`
      }
    }
    class QX extends YX {
      constructor(UU) {
        super(), NE(this, "nodeName", "#cdata-section"), NE(this, "nodeType", 4), NE(this, "RRNodeType", FX.CDATA), NE(this, "data"), this.data = UU
      }
      get textContent() {
        return this.data
      }
      set textContent(UU) {
        this.data = UU
      }
      toString() {
        return `RRCDATASection data=${JSON.stringify(this.data)}`
      }
    }
    class tX {
      constructor(UU, pU) {
        var aU = this;
        if (NE(this, "onChange"), NE(this, "classes", []), NE(this, "add", (function() {
            for (var UU = arguments.length, pU = new Array(UU), EU = 0; EU < UU; EU++) pU[EU] = arguments[EU];
            for (const cU of pU) {
              const UU = String(cU);
              aU.classes.indexOf(UU) >= 0 || aU.classes.push(UU)
            }
            aU.onChange && aU.onChange(aU.classes.join(" "))
          })), NE(this, "remove", (function() {
            for (var UU = arguments.length, pU = new Array(UU), EU = 0; EU < UU; EU++) pU[EU] = arguments[EU];
            aU.classes = aU.classes.filter((UU => -1 === pU.indexOf(UU))), aU.onChange && aU.onChange(aU.classes.join(" "))
          })), UU) {
          const pU = UU.trim().split(/\s+/);
          this.classes.push(...pU)
        }
        this.onChange = pU
      }
    }

    function JX(UU, pU) {
      return pU.parentNode && pU.parentNode.removeChild(pU), UU.lastChild ? (UU.lastChild.nextSibling = pU, pU.previousSibling = UU.lastChild) : (UU.firstChild = pU, pU.previousSibling = null), UU.lastChild = pU, pU.nextSibling = null, pU.parentNode = UU, pU.parentElement = UU, pU.ownerDocument = UU.ownerDocument, pU
    }

    function yX(UU, pU, aU) {
      if (!aU) return JX(UU, pU);
      if (aU.parentNode !== UU) throw new Error("Failed to execute 'insertBefore' on 'RRNode': The RRNode before which the new node is to be inserted is not a child of this RRNode.");
      return pU === aU || (pU.parentNode && pU.parentNode.removeChild(pU), pU.previousSibling = aU.previousSibling, aU.previousSibling = pU, pU.nextSibling = aU, pU.previousSibling ? pU.previousSibling.nextSibling = pU : UU.firstChild = pU, pU.parentElement = UU, pU.parentNode = UU, pU.ownerDocument = UU.ownerDocument), pU
    }

    function kX(UU, pU) {
      if (pU.parentNode !== UU) throw new Error("Failed to execute 'removeChild' on 'RRNode': The RRNode to be removed is not a child of this RRNode.");
      return pU.previousSibling ? pU.previousSibling.nextSibling = pU.nextSibling : UU.firstChild = pU.nextSibling, pU.nextSibling ? pU.nextSibling.previousSibling = pU.previousSibling : UU.lastChild = pU.previousSibling, pU.previousSibling = null, pU.nextSibling = null, pU.parentElement = null, pU.parentNode = null, pU
    }
    var oX = (UU => (UU[UU.PLACEHOLDER = 0] = "PLACEHOLDER", UU[UU.ELEMENT_NODE = 1] = "ELEMENT_NODE", UU[UU.ATTRIBUTE_NODE = 2] = "ATTRIBUTE_NODE", UU[UU.TEXT_NODE = 3] = "TEXT_NODE", UU[UU.CDATA_SECTION_NODE = 4] = "CDATA_SECTION_NODE", UU[UU.ENTITY_REFERENCE_NODE = 5] = "ENTITY_REFERENCE_NODE", UU[UU.ENTITY_NODE = 6] = "ENTITY_NODE", UU[UU.PROCESSING_INSTRUCTION_NODE = 7] = "PROCESSING_INSTRUCTION_NODE", UU[UU.COMMENT_NODE = 8] = "COMMENT_NODE", UU[UU.DOCUMENT_NODE = 9] = "DOCUMENT_NODE", UU[UU.DOCUMENT_TYPE_NODE = 10] = "DOCUMENT_TYPE_NODE", UU[UU.DOCUMENT_FRAGMENT_NODE = 11] = "DOCUMENT_FRAGMENT_NODE", UU))(oX || {});
    const gX = {
        svg: "http://www.w3.org/2000/svg",
        "xlink:href": "http://www.w3.org/1999/xlink",
        xmlns: "http://www.w3.org/2000/xmlns/"
      },
      mX = {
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
    let wX = null;

    function OX(UU, pU, aU) {
      let EU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : pU.mirror || pU.ownerDocument.mirror;
      cd(UU = Ud(UU, pU, aU, EU), pU, aU, EU), pd(UU, pU, aU)
    }

    function Ud(UU, pU, aU, EU) {
      var cU;
      if (aU.afterAppend && !wX && (wX = new WeakSet, setTimeout((() => {
          wX = null
        }), 0)), !dd(UU, pU)) {
        const XU = Xd(pU, aU.mirror, EU);
        null == (cU = UU.parentNode) || cU.replaceChild(XU, UU), UU = XU
      }
      switch (pU.RRNodeType) {
        case FX.Document:
          if (!Hd(UU, pU, aU.mirror, EU)) {
            const cU = EU.getMeta(pU);
            cU && (aU.mirror.removeNodeFromMap(UU), UU.close(), UU.open(), aU.mirror.add(UU, cU), null == wX || wX.add(UU))
          }
          break;
        case FX.Element: {
          const cU = UU,
            XU = pU;
          switch (XU.tagName) {
            case "IFRAME": {
              const cU = UU.contentDocument;
              if (!cU) break;
              OX(cU, pU.contentDocument, aU, EU);
              break
            }
          }
          XU.shadowRoot && (cU.shadowRoot || cU.attachShadow({
            mode: "open"
          }), cd(cU.shadowRoot, XU.shadowRoot, aU, EU)), Ed(cU, XU, EU);
          break
        }
      }
      return UU
    }

    function pd(UU, pU, aU) {
      var EU;
      switch (pU.RRNodeType) {
        case FX.Document: {
          const UU = pU.scrollData;
          UU && aU.applyScroll(UU, !0);
          break
        }
        case FX.Element: {
          const EU = UU,
            XU = pU;
          switch (XU.scrollData && aU.applyScroll(XU.scrollData, !0), XU.inputData && aU.applyInput(XU.inputData), XU.tagName) {
            case "AUDIO":
            case "VIDEO": {
              const pU = UU,
                aU = XU;
              void 0 !== aU.paused && (aU.paused ? pU.pause() : pU.play()), void 0 !== aU.muted && (pU.muted = aU.muted), void 0 !== aU.volume && (pU.volume = aU.volume), void 0 !== aU.currentTime && (pU.currentTime = aU.currentTime), void 0 !== aU.playbackRate && (pU.playbackRate = aU.playbackRate), void 0 !== aU.loop && (pU.loop = aU.loop);
              break
            }
            case "CANVAS": {
              const cU = pU;
              if (null !== cU.rr_dataURL) {
                const UU = document.createElement("img");
                UU.onload = () => {
                  const pU = EU.getContext("2d");
                  pU && pU.drawImage(UU, 0, 0, UU.width, UU.height)
                }, UU.src = cU.rr_dataURL
              }
              cU.canvasMutations.forEach((pU => aU.applyCanvas(pU.event, pU.mutation, UU)));
              break
            }
            case "STYLE": {
              const UU = EU.sheet;
              UU && pU.rules.forEach((pU => aU.applyStyleSheetMutation(pU, UU)));
              break
            }
            case "DIALOG": {
              const UU = EU,
                pU = XU,
                aU = UU.open,
                dU = UU.matches("dialog:modal"),
                HU = pU.open,
                sU = pU.isModal,
                hU = dU !== sU,
                DU = aU !== HU;
              if ((hU || aU && DU) && UU.close(), HU && (DU || hU)) try {
                sU ? UU.showModal() : UU.show()
              } catch (cU) {
                console.warn(cU)
              }
              break
            }
          }
          break
        }
        case FX.Text:
        case FX.Comment:
        case FX.CDATA:
          UU.textContent !== pU.data && (UU.textContent = pU.data)
      }(null == wX ? void 0 : wX.has(UU)) && (wX.delete(UU), null == (EU = aU.afterAppend) || EU.call(aU, UU, aU.mirror.getId(UU)))
    }

    function Ed(UU, pU, aU) {
      const EU = UU.attributes,
        cU = pU.attributes;
      for (const dU in cU) {
        const EU = cU[dU],
          HU = aU.getMeta(pU);
        if ((null == HU ? void 0 : HU.isSVG) && gX[dU]) UU.setAttributeNS(gX[dU], dU, EU);
        else if ("CANVAS" === pU.tagName && "rr_dataURL" === dU) {
          const pU = document.createElement("img");
          pU.src = EU, pU.onload = () => {
            const aU = UU.getContext("2d");
            aU && aU.drawImage(pU, 0, 0, pU.width, pU.height)
          }
        } else {
          if ("IFRAME" === pU.tagName && "srcdoc" === dU) continue;
          try {
            UU.setAttribute(dU, EU)
          } catch (XU) {
            console.warn(XU)
          }
        }
      }
      for (const {
          name: dU
        }
        of Array.from(EU)) dU in cU || UU.removeAttribute(dU);
      pU.scrollLeft && (UU.scrollLeft = pU.scrollLeft), pU.scrollTop && (UU.scrollTop = pU.scrollTop)
    }

    function cd(UU, pU, aU, EU) {
      const cU = Array.from(UU.childNodes),
        XU = pU.childNodes;
      if (0 === cU.length && 0 === XU.length) return;
      let dU, HU, sU = 0,
        hU = cU.length - 1,
        DU = 0,
        vU = XU.length - 1,
        AU = cU[sU],
        nU = cU[hU],
        MU = XU[DU],
        KU = XU[vU];
      for (; sU <= hU && DU <= vU;)
        if (void 0 === AU) AU = cU[++sU];
        else if (void 0 === nU) nU = cU[--hU];
      else if (Hd(AU, MU, aU.mirror, EU)) AU = cU[++sU], MU = XU[++DU];
      else if (Hd(nU, KU, aU.mirror, EU)) nU = cU[--hU], KU = XU[--vU];
      else if (Hd(AU, KU, aU.mirror, EU)) {
        try {
          UU.insertBefore(AU, nU.nextSibling)
        } catch (CU) {
          console.warn(CU)
        }
        AU = cU[++sU], KU = XU[--vU]
      } else if (Hd(nU, MU, aU.mirror, EU)) {
        try {
          UU.insertBefore(nU, AU)
        } catch (CU) {
          console.warn(CU)
        }
        nU = cU[--hU], MU = XU[++DU]
      } else {
        if (!dU) {
          dU = {};
          for (let UU = sU; UU <= hU; UU++) {
            const pU = cU[UU];
            pU && aU.mirror.hasNode(pU) && (dU[aU.mirror.getId(pU)] = UU)
          }
        }
        HU = dU[EU.getId(MU)];
        const pU = cU[HU];
        if (void 0 !== HU && pU && Hd(pU, MU, aU.mirror, EU)) {
          try {
            UU.insertBefore(pU, AU)
          } catch (CU) {
            console.warn(CU)
          }
          cU[HU] = void 0
        } else {
          const pU = Xd(MU, aU.mirror, EU);
          "#document" === UU.nodeName && AU && (pU.nodeType === pU.DOCUMENT_TYPE_NODE && AU.nodeType === AU.DOCUMENT_TYPE_NODE || pU.nodeType === pU.ELEMENT_NODE && AU.nodeType === AU.ELEMENT_NODE) && (UU.removeChild(AU), aU.mirror.removeNodeFromMap(AU), AU = cU[++sU]);
          try {
            UU.insertBefore(pU, AU || null)
          } catch (CU) {
            console.warn(CU)
          }
        }
        MU = XU[++DU]
      }
      if (sU > hU) {
        const pU = XU[vU + 1];
        let cU = null;
        for (pU && (cU = aU.mirror.getNode(EU.getId(pU))); DU <= vU; ++DU) {
          const pU = Xd(XU[DU], aU.mirror, EU);
          try {
            UU.insertBefore(pU, cU)
          } catch (CU) {
            console.warn(CU)
          }
        }
      } else if (DU > vU)
        for (; sU <= hU; sU++) {
          const pU = cU[sU];
          if (pU && pU.parentNode === UU) try {
            UU.removeChild(pU), aU.mirror.removeNodeFromMap(pU)
          } catch (CU) {
            console.warn(CU)
          }
        }
      let VU = UU.firstChild,
        bU = pU.firstChild;
      for (; null !== VU && null !== bU;) OX(VU, bU, aU, EU), VU = VU.nextSibling, bU = bU.nextSibling
    }

    function Xd(UU, pU, aU) {
      const EU = aU.getId(UU),
        cU = aU.getMeta(UU);
      let XU = null;
      if (EU > -1 && (XU = pU.getNode(EU)), null !== XU && dd(XU, UU)) return XU;
      switch (UU.RRNodeType) {
        case FX.Document:
          XU = new Document;
          break;
        case FX.DocumentType:
          XU = document.implementation.createDocumentType(UU.name, UU.publicId, UU.systemId);
          break;
        case FX.Element: {
          let pU = UU.tagName.toLowerCase();
          pU = mX[pU] || pU, XU = cU && "isSVG" in cU && (null == cU ? void 0 : cU.isSVG) ? document.createElementNS(gX.svg, pU) : document.createElement(UU.tagName);
          break
        }
        case FX.Text:
          XU = document.createTextNode(UU.data);
          break;
        case FX.Comment:
          XU = document.createComment(UU.data);
          break;
        case FX.CDATA:
          XU = document.createCDATASection(UU.data)
      }
      cU && pU.add(XU, {
        ...cU
      });
      try {
        null == wX || wX.add(XU)
      } catch (dU) {}
      return XU
    }

    function dd(UU, pU) {
      return UU.nodeType === pU.nodeType && (UU.nodeType !== UU.ELEMENT_NODE || UU.tagName.toUpperCase() === pU.tagName)
    }

    function Hd(UU, pU, aU, EU) {
      const cU = aU.getId(UU),
        XU = EU.getId(pU);
      return -1 !== cU && cU === XU && dd(UU, pU)
    }
    class sd extends NX {
      constructor(UU) {
        super(), NE(this, "UNSERIALIZED_STARTING_ID", -2), NE(this, "_unserializedId", this.UNSERIALIZED_STARTING_ID), NE(this, "mirror", new fd), NE(this, "scrollData", null), UU && (this.mirror = UU)
      }
      get unserializedId() {
        return this._unserializedId--
      }
      createDocument(UU, pU, aU) {
        return new sd
      }
      createDocumentType(UU, pU, aU) {
        const EU = new hd(UU, pU, aU);
        return EU.ownerDocument = this, EU
      }
      createElement(UU) {
        const pU = UU.toUpperCase();
        let aU;
        switch (pU) {
          case "AUDIO":
          case "VIDEO":
            aU = new vd(pU);
            break;
          case "IFRAME":
            aU = new Kd(pU, this.mirror);
            break;
          case "CANVAS":
            aU = new nd(pU);
            break;
          case "STYLE":
            aU = new Md(pU);
            break;
          case "DIALOG":
            aU = new Ad(pU);
            break;
          default:
            aU = new Dd(pU)
        }
        return aU.ownerDocument = this, aU
      }
      createComment(UU) {
        const pU = new bd(UU);
        return pU.ownerDocument = this, pU
      }
      createCDATASection(UU) {
        const pU = new Cd(UU);
        return pU.ownerDocument = this, pU
      }
      createTextNode(UU) {
        const pU = new Vd(UU);
        return pU.ownerDocument = this, pU
      }
      destroyTree() {
        this.firstChild = null, this.lastChild = null, this.mirror.reset()
      }
      open() {
        super.open(), this._unserializedId = this.UNSERIALIZED_STARTING_ID
      }
    }
    const hd = LX;
    class Dd extends GX {
      constructor() {
        super(...arguments), NE(this, "inputData", null), NE(this, "scrollData", null)
      }
    }
    class vd extends SX {}
    class Ad extends iX {}
    class nd extends Dd {
      constructor() {
        super(...arguments), NE(this, "rr_dataURL", null), NE(this, "canvasMutations", [])
      }
      getContext() {
        return null
      }
    }
    class Md extends Dd {
      constructor() {
        super(...arguments), NE(this, "rules", [])
      }
    }
    class Kd extends Dd {
      constructor(UU, pU) {
        super(UU), NE(this, "contentDocument", new sd), this.contentDocument.mirror = pU
      }
    }
    const Vd = jX,
      bd = eX,
      Cd = QX;

    function rd(UU, pU, aU, EU) {
      let cU;
      switch (UU.nodeType) {
        case oX.DOCUMENT_NODE:
          EU && "IFRAME" === EU.nodeName ? cU = EU.contentDocument : (cU = pU, cU.compatMode = UU.compatMode);
          break;
        case oX.DOCUMENT_TYPE_NODE: {
          const aU = UU;
          cU = pU.createDocumentType(aU.name, aU.publicId, aU.systemId);
          break
        }
        case oX.ELEMENT_NODE: {
          const aU = UU,
            EU = (XU = aU) instanceof HTMLFormElement ? "FORM" : XU.tagName.toUpperCase();
          cU = pU.createElement(EU);
          const dU = cU;
          for (const {
              name: UU,
              value: pU
            }
            of Array.from(aU.attributes)) dU.attributes[UU] = pU;
          aU.scrollLeft && (dU.scrollLeft = aU.scrollLeft), aU.scrollTop && (dU.scrollTop = aU.scrollTop);
          break
        }
        case oX.TEXT_NODE:
          cU = pU.createTextNode(UU.textContent || "");
          break;
        case oX.CDATA_SECTION_NODE:
          cU = pU.createCDATASection(UU.data);
          break;
        case oX.COMMENT_NODE:
          cU = pU.createComment(UU.textContent || "");
          break;
        case oX.DOCUMENT_FRAGMENT_NODE:
          cU = EU.attachShadow({
            mode: "open"
          });
          break;
        default:
          return null
      }
      var XU;
      let dU = aU.getMeta(UU);
      return pU instanceof sd && (dU || (dU = Wd(cU, pU.unserializedId), aU.add(UU, dU)), pU.mirror.add(cU, {
        ...dU
      })), cU
    }

    function Td(UU) {
      let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new iE,
        aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new sd;
      return function UU(EU, cU) {
        const XU = rd(EU, aU, pU, cU);
        if (null !== XU)
          if ("IFRAME" !== (null == cU ? void 0 : cU.nodeName) && EU.nodeType !== oX.DOCUMENT_FRAGMENT_NODE && (null == cU || cU.appendChild(XU), XU.parentNode = cU, XU.parentElement = cU), "IFRAME" === EU.nodeName) {
            const pU = EU.contentDocument;
            pU && UU(pU, XU)
          } else EU.nodeType !== oX.DOCUMENT_NODE && EU.nodeType !== oX.ELEMENT_NODE && EU.nodeType !== oX.DOCUMENT_FRAGMENT_NODE || (EU.nodeType === oX.ELEMENT_NODE && EU.shadowRoot && UU(EU.shadowRoot, XU), EU.childNodes.forEach((pU => UU(pU, XU))))
      }(UU, null), aU
    }
    class fd {
      constructor() {
        NE(this, "idNodeMap", new Map), NE(this, "nodeMetaMap", new WeakMap)
      }
      getId(UU) {
        var pU;
        if (!UU) return -1;
        return (null == (pU = this.getMeta(UU)) ? void 0 : pU.id) ?? -1
      }
      getNode(UU) {
        return this.idNodeMap.get(UU) || null
      }
      getIds() {
        return Array.from(this.idNodeMap.keys())
      }
      getMeta(UU) {
        return this.nodeMetaMap.get(UU) || null
      }
      removeNodeFromMap(UU) {
        const pU = this.getId(UU);
        this.idNodeMap.delete(pU), UU.childNodes && UU.childNodes.forEach((UU => this.removeNodeFromMap(UU)))
      }
      has(UU) {
        return this.idNodeMap.has(UU)
      }
      hasNode(UU) {
        return this.nodeMetaMap.has(UU)
      }
      add(UU, pU) {
        const aU = pU.id;
        this.idNodeMap.set(aU, UU), this.nodeMetaMap.set(UU, pU)
      }
      replace(UU, pU) {
        const aU = this.getNode(UU);
        if (aU) {
          const UU = this.nodeMetaMap.get(aU);
          UU && this.nodeMetaMap.set(pU, UU)
        }
        this.idNodeMap.set(UU, pU)
      }
      reset() {
        this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
      }
    }

    function Wd(UU, pU) {
      switch (UU.RRNodeType) {
        case FX.Document:
          return {
            id: pU, type: UU.RRNodeType, childNodes: []
          };
        case FX.DocumentType: {
          const aU = UU;
          return {
            id: pU,
            type: UU.RRNodeType,
            name: aU.name,
            publicId: aU.publicId,
            systemId: aU.systemId
          }
        }
        case FX.Element:
          return {
            id: pU, type: UU.RRNodeType, tagName: UU.tagName.toLowerCase(), attributes: {}, childNodes: []
          };
        case FX.Text:
        case FX.Comment:
          return {
            id: pU, type: UU.RRNodeType, textContent: UU.textContent || ""
          };
        case FX.CDATA:
          return {
            id: pU, type: UU.RRNodeType, textContent: ""
          }
      }
    }
    const qd = {
        Node: ["childNodes", "parentNode", "parentElement", "textContent", "ownerDocument", "firstChild", "lastChild", "nextSibling", "previousSibling"],
        ShadowRoot: ["host", "styleSheets"],
        Element: ["shadowRoot", "querySelector", "querySelectorAll"],
        MutationObserver: []
      },
      ld = {
        Node: ["contains", "getRootNode"],
        ShadowRoot: ["getSelection"],
        Element: [],
        MutationObserver: ["constructor"]
      },
      Rd = {},
      Fd = {};

    function Pd(UU) {
      if (Rd[UU]) return Rd[UU];
      const pU = globalThis[UU],
        aU = pU.prototype,
        EU = UU in qd ? qd[UU] : void 0,
        cU = Boolean(EU && EU.every((UU => {
          var pU, EU;
          return Boolean(null == (EU = null == (pU = Object.getOwnPropertyDescriptor(aU, UU)) ? void 0 : pU.get) ? void 0 : EU.toString().includes("[native code]"))
        }))),
        XU = UU in ld ? ld[UU] : void 0,
        dU = Boolean(XU && XU.every((UU => {
          var pU;
          return "function" === typeof aU[UU] && (null == (pU = aU[UU]) ? void 0 : pU.toString().includes("[native code]"))
        })));
      if (cU && dU && !globalThis.Zone) return Rd[UU] = pU.prototype, pU.prototype;
      try {
        const EU = document.createElement("iframe");
        EU.style.display = "none", document.body.appendChild(EU);
        const cU = EU.contentWindow;
        if (!cU) return pU.prototype;
        const XU = cU[UU].prototype;
        if (!XU) return EU.remove(), aU;
        const dU = navigator.userAgent;
        return dU.includes("Safari") && !dU.includes("Chrome") ? (EU.classList.add("rr-block"), EU.setAttribute("__rrwebUntaintedMutationObserver", ""), Fd[UU] = () => EU.remove()) : EU.remove(), Rd[UU] = XU
      } catch {
        return aU
      }
    }
    const Id = {};

    function Zd(UU, pU, aU) {
      var EU, cU;
      const XU = null == (EU = Id[UU]) ? void 0 : EU[aU];
      if (XU) return XU.call(pU);
      const dU = Pd(UU),
        HU = null == (cU = Object.getOwnPropertyDescriptor(dU, aU)) ? void 0 : cU.get;
      return HU ? ((Id[UU] || (Id[UU] = {}))[aU] = HU, HU.call(pU)) : pU[aU]
    }
    const xd = {};

    function zd(UU, pU, aU) {
      const EU = `${UU}.${String(aU)}`;
      if (xd[EU]) return xd[EU].bind(pU);
      const cU = Pd(UU)[aU];
      return "function" !== typeof cU ? pU[aU] : (xd[EU] = cU, cU.bind(pU))
    }

    function Bd() {
      return [Pd("MutationObserver").constructor, Fd.MutationObserver ?? (() => {})]
    }
    let ud = Date.now;

    function Yd(UU, pU, aU) {
      try {
        if (!(pU in UU)) return () => {};
        const EU = UU[pU],
          cU = aU(EU);
        return "function" === typeof cU && (cU.prototype = cU.prototype || {}, Object.defineProperties(cU, {
          __rrweb_original__: {
            enumerable: !1,
            value: EU
          }
        })), UU[pU] = cU, () => {
          UU[pU] = EU
        }
      } catch {
        return () => {}
      }
    }
    /[1-9][0-9]{12}/.test(Date.now().toString()) || (ud = () => (new Date).getTime());
    const Nd = {
      ownerDocument: function(UU) {
        return Zd("Node", UU, "ownerDocument")
      },
      childNodes: function(UU) {
        return Zd("Node", UU, "childNodes")
      },
      parentNode: function(UU) {
        return Zd("Node", UU, "parentNode")
      },
      parentElement: function(UU) {
        return Zd("Node", UU, "parentElement")
      },
      textContent: function(UU) {
        return Zd("Node", UU, "textContent")
      },
      firstChild: function(UU) {
        return Zd("Node", UU, "firstChild")
      },
      lastChild: function(UU) {
        return Zd("Node", UU, "lastChild")
      },
      nextSibling: function(UU) {
        return Zd("Node", UU, "nextSibling")
      },
      previousSibling: function(UU) {
        return Zd("Node", UU, "previousSibling")
      },
      contains: function(UU, pU) {
        return zd("Node", UU, "contains")(pU)
      },
      getRootNode: function(UU) {
        return zd("Node", UU, "getRootNode")()
      },
      host: function(UU) {
        return UU && "host" in UU ? Zd("ShadowRoot", UU, "host") : null
      },
      styleSheets: function(UU) {
        return UU.styleSheets
      },
      shadowRoot: function(UU) {
        return UU && "shadowRoot" in UU ? Zd("Element", UU, "shadowRoot") : null
      },
      querySelector: function(UU, pU) {
        return Zd("Element", UU, "querySelector")(pU)
      },
      querySelectorAll: function(UU, pU) {
        return Zd("Element", UU, "querySelectorAll")(pU)
      },
      nowTimestamp: ud,
      mutationObserverCtor: Bd,
      patch: Yd
    };

    function Ld(UU, pU) {
      let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : document;
      const EU = {
        capture: !0,
        passive: !0
      };
      return aU.addEventListener(UU, pU, EU), () => aU.removeEventListener(UU, pU, EU)
    }
    const Gd = "Please stop import mirror directly. Instead of that,\r\nnow you can use replayer.getMirror() to access the mirror instance of a replayer,\r\nor you can use record.mirror to access the mirror instance during recording.";
    let Sd = {
      map: {},
      getId: () => (console.error(Gd), -1),
      getNode: () => (console.error(Gd), null),
      removeNodeFromMap() {
        console.error(Gd)
      },
      has: () => (console.error(Gd), !1),
      reset() {
        console.error(Gd)
      }
    };

    function jd(UU, pU) {
      let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        EU = null,
        cU = 0;
      return function() {
        for (var XU = arguments.length, dU = new Array(XU), HU = 0; HU < XU; HU++) dU[HU] = arguments[HU];
        const sU = Date.now();
        cU || !1 !== aU.leading || (cU = sU);
        const hU = pU - (sU - cU),
          DU = this;
        hU <= 0 || hU > pU ? (EU && (clearTimeout(EU), EU = null), cU = sU, UU.apply(DU, dU)) : EU || !1 === aU.trailing || (EU = setTimeout((() => {
          cU = !1 === aU.leading ? 0 : Date.now(), EU = null, UU.apply(DU, dU)
        }), hU))
      }
    }

    function ed(UU, pU, aU, EU) {
      let cU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : window;
      const XU = cU.Object.getOwnPropertyDescriptor(UU, pU);
      return cU.Object.defineProperty(UU, pU, EU ? aU : {
        set(UU) {
          setTimeout((() => {
            aU.set.call(this, UU)
          }), 0), XU && XU.set && XU.set.call(this, UU)
        }
      }), () => ed(UU, pU, XU || {}, !0)
    }

    function Qd(UU) {
      var pU, aU, EU, cU;
      const XU = UU.document;
      return {
        left: XU.scrollingElement ? XU.scrollingElement.scrollLeft : void 0 !== UU.pageXOffset ? UU.pageXOffset : XU.documentElement.scrollLeft || (null == XU ? void 0 : XU.body) && (null == (pU = Nd.parentElement(XU.body)) ? void 0 : pU.scrollLeft) || (null == (aU = null == XU ? void 0 : XU.body) ? void 0 : aU.scrollLeft) || 0,
        top: XU.scrollingElement ? XU.scrollingElement.scrollTop : void 0 !== UU.pageYOffset ? UU.pageYOffset : (null == XU ? void 0 : XU.documentElement.scrollTop) || (null == XU ? void 0 : XU.body) && (null == (EU = Nd.parentElement(XU.body)) ? void 0 : EU.scrollTop) || (null == (cU = null == XU ? void 0 : XU.body) ? void 0 : cU.scrollTop) || 0
      }
    }

    function td() {
      return window.innerHeight || document.documentElement && document.documentElement.clientHeight || document.body && document.body.clientHeight
    }

    function Jd() {
      return window.innerWidth || document.documentElement && document.documentElement.clientWidth || document.body && document.body.clientWidth
    }

    function yd(UU) {
      if (!UU) return null;
      return UU.nodeType === UU.ELEMENT_NODE ? UU : Nd.parentElement(UU)
    }

    function kd(UU, pU, aU, EU) {
      if (!UU) return !1;
      const cU = yd(UU);
      if (!cU) return !1;
      try {
        if ("string" === typeof pU) {
          if (cU.classList.contains(pU)) return !0;
          if (EU && null !== cU.closest("." + pU)) return !0
        } else if (Mp(cU, pU, EU)) return !0
      } catch (XU) {}
      if (aU) {
        if (cU.matches(aU)) return !0;
        if (EU && null !== cU.closest(aU)) return !0
      }
      return !1
    }

    function od(UU, pU) {
      return -1 !== pU.getId(UU)
    }

    function gd(UU, pU, aU) {
      return !("TITLE" !== UU.tagName || !aU.headTitleMutations) || -2 === pU.getId(UU)
    }

    function md(UU, pU) {
      if (qU(UU)) return !1;
      const aU = pU.getId(UU);
      if (!pU.has(aU)) return !0;
      const EU = Nd.parentNode(UU);
      return (!EU || EU.nodeType !== UU.DOCUMENT_NODE) && (!EU || md(EU, pU))
    }

    function wd(UU) {
      return Boolean(UU.changedTouches)
    }

    function Od() {
      let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
      "NodeList" in UU && !UU.NodeList.prototype.forEach && (UU.NodeList.prototype.forEach = Array.prototype.forEach), "DOMTokenList" in UU && !UU.DOMTokenList.prototype.forEach && (UU.DOMTokenList.prototype.forEach = Array.prototype.forEach)
    }

    function UH(UU) {
      const pU = {},
        aU = (UU, aU) => {
          const EU = {
            value: UU,
            parent: aU,
            children: []
          };
          return pU[UU.node.id] = EU, EU
        },
        EU = [];
      for (const cU of UU) {
        const {
          nextId: UU,
          parentId: XU
        } = cU;
        if (UU && UU in pU) {
          const XU = pU[UU];
          if (XU.parent) {
            const UU = XU.parent.children.indexOf(XU);
            XU.parent.children.splice(UU, 0, aU(cU, XU.parent))
          } else {
            const UU = EU.indexOf(XU);
            EU.splice(UU, 0, aU(cU, null))
          }
        } else if (XU in pU) {
          const UU = pU[XU];
          UU.children.push(aU(cU, UU))
        } else EU.push(aU(cU, null))
      }
      return EU
    }

    function pH(UU, pU) {
      pU(UU.value);
      for (let aU = UU.children.length - 1; aU >= 0; aU--) pH(UU.children[aU], pU)
    }

    function aH(UU, pU) {
      return Boolean("IFRAME" === UU.nodeName && pU.getMeta(UU))
    }

    function EH(UU, pU) {
      return Boolean("LINK" === UU.nodeName && UU.nodeType === UU.ELEMENT_NODE && UU.getAttribute && "stylesheet" === UU.getAttribute("rel") && pU.getMeta(UU))
    }

    function cH(UU, pU) {
      var aU, EU;
      const cU = null == (EU = null == (aU = UU.ownerDocument) ? void 0 : aU.defaultView) ? void 0 : EU.frameElement;
      if (!cU || cU === pU) return {
        x: 0,
        y: 0,
        relativeScale: 1,
        absoluteScale: 1
      };
      const XU = cU.getBoundingClientRect(),
        dU = cH(cU, pU),
        HU = XU.height / cU.clientHeight;
      return {
        x: XU.x * dU.relativeScale + dU.x,
        y: XU.y * dU.relativeScale + dU.y,
        relativeScale: HU,
        absoluteScale: dU.absoluteScale * HU
      }
    }

    function XH(UU) {
      return !!UU && (UU instanceof YX && "shadowRoot" in UU ? Boolean(UU.shadowRoot) : Boolean(Nd.shadowRoot(UU)))
    }

    function dH(UU, pU) {
      const aU = null == UU ? void 0 : UU[pU[0]];
      return aU ? 1 === pU.length ? aU : dH(aU.cssRules, pU.slice(1)) : null
    }

    function HH(UU) {
      const pU = [...UU],
        aU = pU.pop();
      return {
        positions: pU,
        index: aU
      }
    }

    function sH(UU) {
      const pU = new Set,
        aU = [];
      for (let EU = UU.length; EU--;) {
        const cU = UU[EU];
        pU.has(cU.id) || (aU.push(cU), pU.add(cU.id))
      }
      return aU
    }
    "undefined" !== typeof window && window.Proxy && window.Reflect && (Sd = new Proxy(Sd, {
      get: (UU, pU, aU) => ("map" === pU && console.error(Gd), Reflect.get(UU, pU, aU))
    }));
    class hH {
      constructor() {
        dU(this, "id", 1), dU(this, "styleIDMap", new WeakMap), dU(this, "idStyleMap", new Map)
      }
      getId(UU) {
        return this.styleIDMap.get(UU) ?? -1
      }
      has(UU) {
        return this.styleIDMap.has(UU)
      }
      add(UU, pU) {
        if (this.has(UU)) return this.getId(UU);
        let aU;
        return aU = void 0 === pU ? this.id++ : pU, this.styleIDMap.set(UU, aU), this.idStyleMap.set(aU, UU), aU
      }
      getStyle(UU) {
        return this.idStyleMap.get(UU) || null
      }
      reset() {
        this.styleIDMap = new WeakMap, this.idStyleMap = new Map, this.id = 1
      }
      generateId() {
        return this.id++
      }
    }

    function DH(UU) {
      var pU;
      let aU = null;
      return "getRootNode" in UU && (null == (pU = Nd.getRootNode(UU)) ? void 0 : pU.nodeType) === Node.DOCUMENT_FRAGMENT_NODE && Nd.host(Nd.getRootNode(UU)) && (aU = Nd.host(Nd.getRootNode(UU))), aU
    }

    function vH(UU) {
      let pU, aU = UU;
      for (; pU = DH(aU);) aU = pU;
      return aU
    }

    function AH(UU) {
      const pU = Nd.ownerDocument(UU);
      if (!pU) return !1;
      const aU = vH(UU);
      return Nd.contains(pU, aU)
    }

    function nH(UU) {
      const pU = Nd.ownerDocument(UU);
      return !!pU && (Nd.contains(pU, UU) || AH(UU))
    }
    Symbol.toStringTag;
    var MH = (UU => (UU[UU.DomContentLoaded = 0] = "DomContentLoaded", UU[UU.Load = 1] = "Load", UU[UU.FullSnapshot = 2] = "FullSnapshot", UU[UU.IncrementalSnapshot = 3] = "IncrementalSnapshot", UU[UU.Meta = 4] = "Meta", UU[UU.Custom = 5] = "Custom", UU[UU.Plugin = 6] = "Plugin", UU[UU.Asset = 7] = "Asset", UU))(MH || {}),
      KH = (UU => (UU[UU.Mutation = 0] = "Mutation", UU[UU.MouseMove = 1] = "MouseMove", UU[UU.MouseInteraction = 2] = "MouseInteraction", UU[UU.Scroll = 3] = "Scroll", UU[UU.ViewportResize = 4] = "ViewportResize", UU[UU.Input = 5] = "Input", UU[UU.TouchMove = 6] = "TouchMove", UU[UU.MediaInteraction = 7] = "MediaInteraction", UU[UU.StyleSheetRule = 8] = "StyleSheetRule", UU[UU.CanvasMutation = 9] = "CanvasMutation", UU[UU.Font = 10] = "Font", UU[UU.Log = 11] = "Log", UU[UU.Drag = 12] = "Drag", UU[UU.StyleDeclaration = 13] = "StyleDeclaration", UU[UU.Selection = 14] = "Selection", UU[UU.AdoptedStyleSheet = 15] = "AdoptedStyleSheet", UU[UU.CustomElement = 16] = "CustomElement", UU))(KH || {}),
      VH = (UU => (UU[UU.MouseUp = 0] = "MouseUp", UU[UU.MouseDown = 1] = "MouseDown", UU[UU.Click = 2] = "Click", UU[UU.ContextMenu = 3] = "ContextMenu", UU[UU.DblClick = 4] = "DblClick", UU[UU.Focus = 5] = "Focus", UU[UU.Blur = 6] = "Blur", UU[UU.TouchStart = 7] = "TouchStart", UU[UU.TouchMove_Departed = 8] = "TouchMove_Departed", UU[UU.TouchEnd = 9] = "TouchEnd", UU[UU.TouchCancel = 10] = "TouchCancel", UU))(VH || {}),
      bH = (UU => (UU[UU.Mouse = 0] = "Mouse", UU[UU.Pen = 1] = "Pen", UU[UU.Touch = 2] = "Touch", UU))(bH || {}),
      CH = (UU => (UU[UU["2D"] = 0] = "2D", UU[UU.WebGL = 1] = "WebGL", UU[UU.WebGL2 = 2] = "WebGL2", UU))(CH || {}),
      rH = (UU => (UU[UU.Play = 0] = "Play", UU[UU.Pause = 1] = "Pause", UU[UU.Seeked = 2] = "Seeked", UU[UU.VolumeChange = 3] = "VolumeChange", UU[UU.RateChange = 4] = "RateChange", UU))(rH || {}),
      TH = (UU => (UU.Start = "start", UU.Pause = "pause", UU.Resume = "resume", UU.Resize = "resize", UU.Finish = "finish", UU.FullsnapshotRebuilded = "fullsnapshot-rebuilded", UU.LoadStylesheetStart = "load-stylesheet-start", UU.LoadStylesheetEnd = "load-stylesheet-end", UU.SkipStart = "skip-start", UU.SkipEnd = "skip-end", UU.MouseInteraction = "mouse-interaction", UU.EventCast = "event-cast", UU.CustomEvent = "custom-event", UU.Flush = "flush", UU.StateChange = "state-change", UU.PlayBack = "play-back", UU.Destroy = "destroy", UU))(TH || {}),
      fH = (UU => (UU[UU.Document = 0] = "Document", UU[UU.DocumentType = 1] = "DocumentType", UU[UU.Element = 2] = "Element", UU[UU.Text = 3] = "Text", UU[UU.CDATA = 4] = "CDATA", UU[UU.Comment = 5] = "Comment", UU))(fH || {});
    const WH = (UU, pU) => `${UU}@${pU}`;
    class qH {
      constructor() {
        dU(this, "frozen", !1), dU(this, "locked", !1), dU(this, "texts", []), dU(this, "attributes", []), dU(this, "attributeMap", new WeakMap), dU(this, "removes", []), dU(this, "mapRemoves", []), dU(this, "movedMap", {}), dU(this, "addedSet", new Set), dU(this, "movedSet", new Set), dU(this, "droppedSet", new Set), dU(this, "removesSubTreeCache", new Set), dU(this, "mutationCb"), dU(this, "blockClass"), dU(this, "blockSelector"), dU(this, "maskTextClass"), dU(this, "maskTextSelector"), dU(this, "inlineStylesheet"), dU(this, "maskInputOptions"), dU(this, "maskTextFn"), dU(this, "maskInputFn"), dU(this, "keepIframeSrcFn"), dU(this, "recordCanvas"), dU(this, "inlineImages"), dU(this, "slimDOMOptions"), dU(this, "dataURLOptions"), dU(this, "doc"), dU(this, "mirror"), dU(this, "iframeManager"), dU(this, "stylesheetManager"), dU(this, "shadowDomManager"), dU(this, "canvasManager"), dU(this, "processedNodeManager"), dU(this, "unattachedDoc"), dU(this, "processMutations", (UU => {
          UU.forEach(this.processMutation), this.emit()
        })), dU(this, "emit", (() => {
          if (this.frozen || this.locked) return;
          const UU = [],
            pU = new Set;
          for (; this.mapRemoves.length;) this.mirror.removeNodeFromMap(this.mapRemoves.shift());
          for (const vU of this.movedSet) {
            const UU = Nd.parentNode(vU);
            this.removesSubTreeCache.has(UU) && !this.movedSet.has(UU) || this.addedSet.add(vU)
          }
          let aU = null,
            EU = null,
            cU = -1,
            XU = null,
            dU = !1;
          const HU = new Set,
            sU = this.addedSet.values();
          let hU = sU.next();
          for (; this.addedSet.size;) {
            if (null !== aU && this.addedSet.has(Nd.previousSibling(aU))) XU = aU, aU = Nd.previousSibling(aU);
            else {
              for (this.addedSet.has(hU.value) || (hU = sU.next()), aU = hU.value; EU = Nd.parentNode(aU), this.addedSet.has(EU);) aU = EU;
              if (HU.has(EU)) EU = null;
              else if (EU) {
                if (nH(EU) ? (dU = FH(this.droppedSet, EU) || this.removesSubTreeCache.has(EU), dU && FH(this.movedSet, aU) && (dU = !1)) : dU = !0, this.addedSet.has(Nd.lastChild(EU))) aU = Nd.lastChild(EU), XU = null;
                else
                  for (; XU = Nd.nextSibling(aU), this.addedSet.has(XU);) aU = XU;
                if (cU = qU(EU) ? this.mirror.getId(DH(aU)) : this.mirror.getId(EU), -1 === cU && EU.nodeType === Node.DOCUMENT_FRAGMENT_NODE) {
                  const UU = Nd.host(EU);
                  cU = this.mirror.getId(UU)
                }
              }
            }
            if (this.addedSet.delete(aU), !EU || -1 === cU) {
              HU.add(aU);
              continue
            }
            if (dU) {
              this.droppedSet.add(aU);
              continue
            }
            let DU = !1;
            if (aU.nodeType === Node.TEXT_NODE) {
              const UU = EU.tagName;
              if ("TEXTAREA" === UU) continue;
              "STYLE" === UU && pU.has(cU) && (DU = !0)
            }
            let vU = XU ? this.mirror.getId(XU) : null;
            for (; - 2 === vU;) XU = XU && Nd.nextSibling(XU), vU = XU && this.mirror.getId(XU);
            if (-1 === vU) {
              console.warn("Couldn't record new node. Couldn't find mirror id for nextSibling:", XU), aU = null;
              continue
            }
            const AU = Rp(aU, {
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
              onSerialize: UU => {
                aH(UU, this.mirror) && this.iframeManager.addIframe(UU), EH(UU, this.mirror) && this.stylesheetManager.trackLinkElement(UU), XH(aU) && this.shadowDomManager.addShadowRoot(Nd.shadowRoot(aU), this.doc)
              },
              onIframeLoad: (UU, pU) => {
                this.iframeManager.attachIframe(UU, pU), this.shadowDomManager.observeAttachShadow(UU)
              },
              onStylesheetLoad: (UU, pU) => {
                this.stylesheetManager.attachLinkElement(UU, pU)
              },
              cssCaptured: DU
            });
            AU && (UU.push({
              parentId: cU,
              nextId: vU,
              node: AU
            }), pU.add(AU.id))
          }
          const DU = {
            texts: this.texts.map((UU => {
              const pU = UU.node,
                aU = Nd.parentNode(pU);
              return aU && "TEXTAREA" === aU.tagName && this.genTextAreaValueMutation(aU), {
                id: this.mirror.getId(pU),
                value: UU.value
              }
            })).filter((UU => !pU.has(UU.id))).filter((UU => this.mirror.has(UU.id))),
            attributes: this.attributes.map((UU => {
              const {
                attributes: pU
              } = UU;
              if ("string" === typeof pU.style) {
                const aU = JSON.stringify(UU.styleDiff),
                  EU = JSON.stringify(UU._unchangedStyles);
                aU.length < pU.style.length && (aU + EU).split("var(").length === pU.style.split("var(").length && (pU.style = UU.styleDiff)
              }
              return {
                id: this.mirror.getId(UU.node),
                attributes: pU
              }
            })).filter((UU => !pU.has(UU.id))).filter((UU => this.mirror.has(UU.id))),
            removes: this.removes,
            adds: UU
          };
          (DU.texts.length || DU.attributes.length || DU.removes.length || DU.adds.length) && (this.texts = [], this.attributes = [], this.attributeMap = new WeakMap, this.removes = [], this.addedSet = new Set, this.movedSet = new Set, this.droppedSet = new Set, this.removesSubTreeCache = new Set, this.movedMap = {}, this.mutationCb(DU))
        })), dU(this, "genTextAreaValueMutation", (UU => {
          let pU = this.attributeMap.get(UU);
          pU || (pU = {
            node: UU,
            attributes: {},
            styleDiff: {},
            _unchangedStyles: {}
          }, this.attributes.push(pU), this.attributeMap.set(UU, pU));
          const aU = Array.from(Nd.childNodes(UU), (UU => Nd.textContent(UU) || "")).join("");
          pU.attributes.value = uU({
            element: UU,
            maskInputOptions: this.maskInputOptions,
            tagName: UU.tagName,
            type: GU(UU),
            value: aU,
            maskInputFn: this.maskInputFn
          })
        })), dU(this, "processMutation", (UU => {
          if (!gd(UU.target, this.mirror, this.slimDOMOptions)) switch (UU.type) {
            case "characterData": {
              const pU = Nd.textContent(UU.target);
              kd(UU.target, this.blockClass, this.blockSelector, !1) || pU === UU.oldValue || this.texts.push({
                value: Kp(UU.target, this.maskTextClass, this.maskTextSelector, !0) && pU ? this.maskTextFn ? this.maskTextFn(pU, yd(UU.target)) : pU.replace(/[\S]/g, "*") : pU,
                node: UU.target
              });
              break
            }
            case "attributes": {
              const aU = UU.target,
                EU = YU(aU.tagName);
              let cU = UU.attributeName,
                XU = UU.target.getAttribute(cU);
              if ("value" === cU) {
                const UU = GU(aU);
                XU = uU({
                  element: aU,
                  maskInputOptions: this.maskInputOptions,
                  tagName: aU.tagName,
                  type: UU,
                  value: XU,
                  maskInputFn: this.maskInputFn
                })
              }
              if (kd(UU.target, this.blockClass, this.blockSelector, !1) || XU === UU.oldValue) return;
              let dU = this.attributeMap.get(UU.target);
              if ("iframe" === EU && "src" === cU && !this.keepIframeSrcFn(XU)) {
                if (aU.contentDocument) return;
                cU = "rr_src"
              }
              if (dU || (dU = {
                  node: UU.target,
                  attributes: {},
                  styleDiff: {},
                  _unchangedStyles: {}
                }, this.attributes.push(dU), this.attributeMap.set(UU.target, dU)), "type" === cU && "input" === EU && "password" === (UU.oldValue || "").toLowerCase() && aU.setAttribute("data-rr-is-password", "true"), !Ap(EU, cU))
                if (dU.attributes[cU] = vp(this.doc, EU, YU(cU), XU), "style" === cU) {
                  if (!this.unattachedDoc) try {
                    this.unattachedDoc = document.implementation.createHTMLDocument()
                  } catch (pU) {
                    this.unattachedDoc = this.doc
                  }
                  const EU = this.unattachedDoc.createElement("span");
                  UU.oldValue && EU.setAttribute("style", UU.oldValue);
                  for (const UU of Array.from(aU.style)) {
                    const pU = aU.style.getPropertyValue(UU),
                      cU = aU.style.getPropertyPriority(UU);
                    pU !== EU.style.getPropertyValue(UU) || cU !== EU.style.getPropertyPriority(UU) ? dU.styleDiff[UU] = "" === cU ? pU : [pU, cU] : dU._unchangedStyles[UU] = [pU, cU]
                  }
                  for (const UU of Array.from(EU.style)) "" === aU.style.getPropertyValue(UU) && (dU.styleDiff[UU] = !1)
                } else "open" === cU && "DIALOG" === aU.tagName && (aU.matches("dialog:modal") ? dU.attributes.rr_open_mode = "modal" : dU.attributes.rr_open_mode = "non-modal");
              break
            }
            case "childList":
              if (kd(UU.target, this.blockClass, this.blockSelector, !0)) return;
              if ("TEXTAREA" === UU.target.tagName) return void this.genTextAreaValueMutation(UU.target);
              UU.addedNodes.forEach((pU => this.genAdds(pU, UU.target))), UU.removedNodes.forEach((pU => {
                const aU = this.mirror.getId(pU),
                  EU = qU(UU.target) ? this.mirror.getId(Nd.host(UU.target)) : this.mirror.getId(UU.target);
                kd(UU.target, this.blockClass, this.blockSelector, !1) || gd(pU, this.mirror, this.slimDOMOptions) || !od(pU, this.mirror) || (this.addedSet.has(pU) ? (lH(this.addedSet, pU), this.droppedSet.add(pU)) : this.addedSet.has(UU.target) && -1 === aU || md(UU.target, this.mirror) || (this.movedSet.has(pU) && this.movedMap[WH(aU, EU)] ? lH(this.movedSet, pU) : (this.removes.push({
                  parentId: EU,
                  id: aU,
                  isShadow: !(!qU(UU.target) || !lU(UU.target)) || void 0
                }), RH(pU, this.removesSubTreeCache))), this.mapRemoves.push(pU))
              }))
          }
        })), dU(this, "genAdds", ((UU, pU) => {
          if (!this.processedNodeManager.inOtherBuffer(UU, this) && !this.addedSet.has(UU) && !this.movedSet.has(UU)) {
            if (this.mirror.hasNode(UU)) {
              if (gd(UU, this.mirror, this.slimDOMOptions)) return;
              this.movedSet.add(UU);
              let aU = null;
              pU && this.mirror.hasNode(pU) && (aU = this.mirror.getId(pU)), aU && -1 !== aU && (this.movedMap[WH(this.mirror.getId(UU), aU)] = !0)
            } else this.addedSet.add(UU), this.droppedSet.delete(UU);
            kd(UU, this.blockClass, this.blockSelector, !1) || (Nd.childNodes(UU).forEach((UU => this.genAdds(UU))), XH(UU) && Nd.childNodes(Nd.shadowRoot(UU)).forEach((pU => {
              this.processedNodeManager.add(pU, this), this.genAdds(pU, UU)
            })))
          }
        }))
      }
      init(UU) {
        ["mutationCb", "blockClass", "blockSelector", "maskTextClass", "maskTextSelector", "inlineStylesheet", "maskInputOptions", "maskTextFn", "maskInputFn", "keepIframeSrcFn", "recordCanvas", "inlineImages", "slimDOMOptions", "dataURLOptions", "doc", "mirror", "iframeManager", "stylesheetManager", "shadowDomManager", "canvasManager", "processedNodeManager"].forEach((pU => {
          this[pU] = UU[pU]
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

    function lH(UU, pU) {
      UU.delete(pU), Nd.childNodes(pU).forEach((pU => lH(UU, pU)))
    }

    function RH(UU, pU) {
      const aU = [UU];
      for (; aU.length;) {
        const UU = aU.pop();
        pU.has(UU) || (pU.add(UU), Nd.childNodes(UU).forEach((UU => aU.push(UU))))
      }
    }

    function FH(UU, pU) {
      return 0 !== UU.size && PH(UU, pU)
    }

    function PH(UU, pU) {
      if (UU.has(pU)) return !0;
      const aU = Nd.parentNode(pU);
      return !!aU && PH(UU, aU)
    }
    let IH;
    const ZH = UU => {
        if (!IH) return UU;
        return function() {
          try {
            return UU(...arguments)
          } catch (pU) {
            if (IH && !0 === IH(pU)) return;
            throw pU
          }
        }
      },
      xH = [];

    function zH(UU) {
      try {
        if ("composedPath" in UU) {
          const pU = UU.composedPath();
          if (pU.length) return pU[0]
        } else if ("path" in UU && UU.path.length) return UU.path[0]
      } catch {}
      return UU && UU.target
    }

    function BH(UU, pU) {
      const aU = new qH;
      xH.push(aU), aU.init(UU);
      const [EU, cU] = Bd(), XU = new EU(ZH(aU.processMutations.bind(aU)));
      return XU.observe(pU, {
        attributes: !0,
        attributeOldValue: !0,
        characterData: !0,
        characterDataOldValue: !0,
        childList: !0,
        subtree: !0
      }), [XU, cU]
    }

    function uH(UU) {
      let {
        mousemoveCb: pU,
        sampling: aU,
        doc: EU,
        mirror: cU
      } = UU;
      if (!1 === aU.mousemove) return () => {};
      const XU = "number" === typeof aU.mousemove ? aU.mousemove : 50,
        dU = "number" === typeof aU.mousemoveCallback ? aU.mousemoveCallback : 500;
      let HU, sU = [];
      const hU = jd(ZH((UU => {
          const aU = Date.now() - HU;
          pU(sU.map((UU => (UU.timeOffset -= aU, UU))), UU), sU = [], HU = null
        })), dU),
        DU = ZH(jd(ZH((UU => {
          const pU = zH(UU),
            {
              clientX: aU,
              clientY: EU
            } = wd(UU) ? UU.changedTouches[0] : UU;
          HU || (HU = ud()), sU.push({
            x: aU,
            y: EU,
            id: cU.getId(pU),
            timeOffset: ud() - HU
          }), hU("undefined" !== typeof DragEvent && UU instanceof DragEvent ? KH.Drag : UU instanceof MouseEvent ? KH.MouseMove : KH.TouchMove)
        })), XU, {
          trailing: !1
        })),
        vU = [Ld("mousemove", DU, EU), Ld("touchmove", DU, EU), Ld("drag", DU, EU)];
      return ZH((() => {
        vU.forEach((UU => UU()))
      }))
    }

    function YH(UU) {
      let {
        mouseInteractionCb: pU,
        doc: aU,
        mirror: EU,
        blockClass: cU,
        blockSelector: XU,
        sampling: dU
      } = UU;
      if (!1 === dU.mouseInteraction) return () => {};
      const HU = !0 === dU.mouseInteraction || void 0 === dU.mouseInteraction ? {} : dU.mouseInteraction,
        sU = [];
      let hU = null;
      const DU = UU => aU => {
        const dU = zH(aU);
        if (kd(dU, cU, XU, !0)) return;
        let HU = null,
          sU = UU;
        if ("pointerType" in aU) {
          switch (aU.pointerType) {
            case "mouse":
              HU = bH.Mouse;
              break;
            case "touch":
              HU = bH.Touch;
              break;
            case "pen":
              HU = bH.Pen
          }
          HU === bH.Touch ? VH[UU] === VH.MouseDown ? sU = "TouchStart" : VH[UU] === VH.MouseUp && (sU = "TouchEnd") : bH.Pen
        } else wd(aU) && (HU = bH.Touch);
        null !== HU ? (hU = HU, (sU.startsWith("Touch") && HU === bH.Touch || sU.startsWith("Mouse") && HU === bH.Mouse) && (HU = null)) : VH[UU] === VH.Click && (HU = hU, hU = null);
        const DU = wd(aU) ? aU.changedTouches[0] : aU;
        if (!DU) return;
        const vU = EU.getId(dU),
          {
            clientX: AU,
            clientY: nU
          } = DU;
        ZH(pU)({
          type: VH[sU],
          id: vU,
          x: AU,
          y: nU,
          ...null !== HU && {
            pointerType: HU
          }
        })
      };
      return Object.keys(VH).filter((UU => Number.isNaN(Number(UU)) && !UU.endsWith("_Departed") && !1 !== HU[UU])).forEach((UU => {
        let pU = YU(UU);
        const EU = DU(UU);
        if (window.PointerEvent) switch (VH[UU]) {
          case VH.MouseDown:
          case VH.MouseUp:
            pU = pU.replace("mouse", "pointer");
            break;
          case VH.TouchStart:
          case VH.TouchEnd:
            return
        }
        sU.push(Ld(pU, EU, aU))
      })), ZH((() => {
        sU.forEach((UU => UU()))
      }))
    }

    function NH(UU) {
      let {
        scrollCb: pU,
        doc: aU,
        mirror: EU,
        blockClass: cU,
        blockSelector: XU,
        sampling: dU
      } = UU;
      const HU = ZH(jd(ZH((UU => {
        const dU = zH(UU);
        if (!dU || kd(dU, cU, XU, !0)) return;
        const HU = EU.getId(dU);
        if (dU === aU && aU.defaultView) {
          const UU = Qd(aU.defaultView);
          pU({
            id: HU,
            x: UU.left,
            y: UU.top
          })
        } else pU({
          id: HU,
          x: dU.scrollLeft,
          y: dU.scrollTop
        })
      })), dU.scroll || 100));
      return Ld("scroll", HU, aU)
    }

    function LH(UU, pU) {
      let {
        viewportResizeCb: aU
      } = UU, {
        win: EU
      } = pU, cU = -1, XU = -1;
      return Ld("resize", ZH(jd(ZH((() => {
        const UU = td(),
          pU = Jd();
        cU === UU && XU === pU || (aU({
          width: Number(pU),
          height: Number(UU)
        }), cU = UU, XU = pU)
      })), 200)), EU)
    }
    const GH = ["INPUT", "TEXTAREA", "SELECT"],
      SH = new WeakMap;

    function iH(UU) {
      let {
        inputCb: pU,
        doc: aU,
        mirror: EU,
        blockClass: cU,
        blockSelector: XU,
        ignoreClass: dU,
        ignoreSelector: HU,
        maskInputOptions: sU,
        maskInputFn: hU,
        sampling: DU,
        userTriggeredOnInput: vU
      } = UU;

      function AU(UU) {
        let pU = zH(UU);
        const EU = UU.isTrusted,
          DU = pU && pU.tagName;
        if (pU && "OPTION" === DU && (pU = Nd.parentElement(pU)), !pU || !DU || GH.indexOf(DU) < 0 || kd(pU, cU, XU, !0)) return;
        if (pU.classList.contains(dU) || HU && pU.matches(HU)) return;
        let AU = pU.value,
          MU = !1;
        const KU = GU(pU) || "";
        "radio" === KU || "checkbox" === KU ? MU = pU.checked : (sU[DU.toLowerCase()] || sU[KU]) && (AU = uU({
          element: pU,
          maskInputOptions: sU,
          tagName: DU,
          type: KU,
          value: AU,
          maskInputFn: hU
        })), nU(pU, vU ? {
          text: AU,
          isChecked: MU,
          userTriggered: EU
        } : {
          text: AU,
          isChecked: MU
        });
        const VU = pU.name;
        "radio" === KU && VU && MU && aU.querySelectorAll(`input[type="radio"][name="${VU}"]`).forEach((UU => {
          if (UU !== pU) {
            const pU = UU.value;
            nU(UU, vU ? {
              text: pU,
              isChecked: !MU,
              userTriggered: !1
            } : {
              text: pU,
              isChecked: !MU
            })
          }
        }))
      }

      function nU(UU, aU) {
        const cU = SH.get(UU);
        if (!cU || cU.text !== aU.text || cU.isChecked !== aU.isChecked) {
          SH.set(UU, aU);
          const cU = EU.getId(UU);
          ZH(pU)({
            ...aU,
            id: cU
          })
        }
      }
      const MU = ("last" === DU.input ? ["change"] : ["input", "change"]).map((UU => Ld(UU, ZH(AU), aU))),
        KU = aU.defaultView;
      if (!KU) return () => {
        MU.forEach((UU => UU()))
      };
      const VU = KU.Object.getOwnPropertyDescriptor(KU.HTMLInputElement.prototype, "value"),
        bU = [
          [KU.HTMLInputElement.prototype, "value"],
          [KU.HTMLInputElement.prototype, "checked"],
          [KU.HTMLSelectElement.prototype, "value"],
          [KU.HTMLTextAreaElement.prototype, "value"],
          [KU.HTMLSelectElement.prototype, "selectedIndex"],
          [KU.HTMLOptionElement.prototype, "selected"]
        ];
      return VU && VU.set && MU.push(...bU.map((UU => ed(UU[0], UU[1], {
        set() {
          ZH(AU)({
            target: this,
            isTrusted: !1
          })
        }
      }, !1, KU)))), ZH((() => {
        MU.forEach((UU => UU()))
      }))
    }

    function jH(UU) {
      return function UU(pU, aU) {
        if (OH("CSSGroupingRule") && pU.parentRule instanceof CSSGroupingRule || OH("CSSMediaRule") && pU.parentRule instanceof CSSMediaRule || OH("CSSSupportsRule") && pU.parentRule instanceof CSSSupportsRule || OH("CSSConditionRule") && pU.parentRule instanceof CSSConditionRule) {
          const EU = Array.from(pU.parentRule.cssRules).indexOf(pU);
          return aU.unshift(EU), UU(pU.parentRule, aU)
        }
        if (pU.parentStyleSheet) {
          const UU = Array.from(pU.parentStyleSheet.cssRules).indexOf(pU);
          aU.unshift(UU)
        }
        return aU
      }(UU, [])
    }

    function eH(UU, pU, aU) {
      let EU, cU;
      return UU ? (UU.ownerNode ? EU = pU.getId(UU.ownerNode) : cU = aU.getId(UU), {
        styleId: cU,
        id: EU
      }) : {}
    }

    function QH(UU, pU) {
      let {
        styleSheetRuleCb: aU,
        mirror: EU,
        stylesheetManager: cU
      } = UU, {
        win: XU
      } = pU;
      if (!XU.CSSStyleSheet || !XU.CSSStyleSheet.prototype) return () => {};
      const dU = XU.CSSStyleSheet.prototype.insertRule;
      XU.CSSStyleSheet.prototype.insertRule = new Proxy(dU, {
        apply: ZH(((UU, pU, XU) => {
          const [dU, HU] = XU, {
            id: sU,
            styleId: hU
          } = eH(pU, EU, cU.styleMirror);
          return (sU && -1 !== sU || hU && -1 !== hU) && aU({
            id: sU,
            styleId: hU,
            adds: [{
              rule: dU,
              index: HU
            }]
          }), UU.apply(pU, XU)
        }))
      }), XU.CSSStyleSheet.prototype.addRule = function(UU, pU) {
        let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.cssRules.length;
        const EU = `${UU} { ${pU} }`;
        return XU.CSSStyleSheet.prototype.insertRule.apply(this, [EU, aU])
      };
      const HU = XU.CSSStyleSheet.prototype.deleteRule;
      let sU, hU;
      XU.CSSStyleSheet.prototype.deleteRule = new Proxy(HU, {
        apply: ZH(((UU, pU, XU) => {
          const [dU] = XU, {
            id: HU,
            styleId: sU
          } = eH(pU, EU, cU.styleMirror);
          return (HU && -1 !== HU || sU && -1 !== sU) && aU({
            id: HU,
            styleId: sU,
            removes: [{
              index: dU
            }]
          }), UU.apply(pU, XU)
        }))
      }), XU.CSSStyleSheet.prototype.removeRule = function(UU) {
        return XU.CSSStyleSheet.prototype.deleteRule.apply(this, [UU])
      }, XU.CSSStyleSheet.prototype.replace && (sU = XU.CSSStyleSheet.prototype.replace, XU.CSSStyleSheet.prototype.replace = new Proxy(sU, {
        apply: ZH(((UU, pU, XU) => {
          const [dU] = XU, {
            id: HU,
            styleId: sU
          } = eH(pU, EU, cU.styleMirror);
          return (HU && -1 !== HU || sU && -1 !== sU) && aU({
            id: HU,
            styleId: sU,
            replace: dU
          }), UU.apply(pU, XU)
        }))
      })), XU.CSSStyleSheet.prototype.replaceSync && (hU = XU.CSSStyleSheet.prototype.replaceSync, XU.CSSStyleSheet.prototype.replaceSync = new Proxy(hU, {
        apply: ZH(((UU, pU, XU) => {
          const [dU] = XU, {
            id: HU,
            styleId: sU
          } = eH(pU, EU, cU.styleMirror);
          return (HU && -1 !== HU || sU && -1 !== sU) && aU({
            id: HU,
            styleId: sU,
            replaceSync: dU
          }), UU.apply(pU, XU)
        }))
      }));
      const DU = {};
      Us("CSSGroupingRule") ? DU.CSSGroupingRule = XU.CSSGroupingRule : (Us("CSSMediaRule") && (DU.CSSMediaRule = XU.CSSMediaRule), Us("CSSConditionRule") && (DU.CSSConditionRule = XU.CSSConditionRule), Us("CSSSupportsRule") && (DU.CSSSupportsRule = XU.CSSSupportsRule));
      const vU = {};
      return Object.entries(DU).forEach((UU => {
        let [pU, XU] = UU;
        vU[pU] = {
          insertRule: XU.prototype.insertRule,
          deleteRule: XU.prototype.deleteRule
        }, XU.prototype.insertRule = new Proxy(vU[pU].insertRule, {
          apply: ZH(((UU, pU, XU) => {
            const [dU, HU] = XU, {
              id: sU,
              styleId: hU
            } = eH(pU.parentStyleSheet, EU, cU.styleMirror);
            return (sU && -1 !== sU || hU && -1 !== hU) && aU({
              id: sU,
              styleId: hU,
              adds: [{
                rule: dU,
                index: [...jH(pU), HU || 0]
              }]
            }), UU.apply(pU, XU)
          }))
        }), XU.prototype.deleteRule = new Proxy(vU[pU].deleteRule, {
          apply: ZH(((UU, pU, XU) => {
            const [dU] = XU, {
              id: HU,
              styleId: sU
            } = eH(pU.parentStyleSheet, EU, cU.styleMirror);
            return (HU && -1 !== HU || sU && -1 !== sU) && aU({
              id: HU,
              styleId: sU,
              removes: [{
                index: [...jH(pU), dU]
              }]
            }), UU.apply(pU, XU)
          }))
        })
      })), ZH((() => {
        XU.CSSStyleSheet.prototype.insertRule = dU, XU.CSSStyleSheet.prototype.deleteRule = HU, sU && (XU.CSSStyleSheet.prototype.replace = sU), hU && (XU.CSSStyleSheet.prototype.replaceSync = hU), Object.entries(DU).forEach((UU => {
          let [pU, aU] = UU;
          aU.prototype.insertRule = vU[pU].insertRule, aU.prototype.deleteRule = vU[pU].deleteRule
        }))
      }))
    }

    function tH(UU, pU) {
      let {
        mirror: aU,
        stylesheetManager: EU
      } = UU;
      var cU, XU, dU;
      let HU = null;
      HU = "#document" === pU.nodeName ? aU.getId(pU) : aU.getId(Nd.host(pU));
      const sU = "#document" === pU.nodeName ? null == (cU = pU.defaultView) ? void 0 : cU.Document : null == (dU = null == (XU = pU.ownerDocument) ? void 0 : XU.defaultView) ? void 0 : dU.ShadowRoot,
        hU = (null == sU ? void 0 : sU.prototype) ? Object.getOwnPropertyDescriptor(null == sU ? void 0 : sU.prototype, "adoptedStyleSheets") : void 0;
      return null !== HU && -1 !== HU && sU && hU ? (Object.defineProperty(pU, "adoptedStyleSheets", {
        configurable: hU.configurable,
        enumerable: hU.enumerable,
        get() {
          var UU;
          return null == (UU = hU.get) ? void 0 : UU.call(this)
        },
        set(UU) {
          var pU;
          const aU = null == (pU = hU.set) ? void 0 : pU.call(this, UU);
          if (null !== HU && -1 !== HU) try {
            EU.adoptStyleSheets(UU, HU)
          } catch (cU) {}
          return aU
        }
      }), ZH((() => {
        Object.defineProperty(pU, "adoptedStyleSheets", {
          configurable: hU.configurable,
          enumerable: hU.enumerable,
          get: hU.get,
          set: hU.set
        })
      }))) : () => {}
    }

    function JH(UU, pU) {
      let {
        styleDeclarationCb: aU,
        mirror: EU,
        ignoreCSSAttributes: cU,
        stylesheetManager: XU
      } = UU, {
        win: dU
      } = pU;
      const HU = dU.CSSStyleDeclaration.prototype.setProperty;
      dU.CSSStyleDeclaration.prototype.setProperty = new Proxy(HU, {
        apply: ZH(((UU, pU, dU) => {
          var sU;
          const [hU, DU, vU] = dU;
          if (cU.has(hU)) return HU.apply(pU, [hU, DU, vU]);
          const {
            id: AU,
            styleId: nU
          } = eH(null == (sU = pU.parentRule) ? void 0 : sU.parentStyleSheet, EU, XU.styleMirror);
          return (AU && -1 !== AU || nU && -1 !== nU) && aU({
            id: AU,
            styleId: nU,
            set: {
              property: hU,
              value: DU,
              priority: vU
            },
            index: jH(pU.parentRule)
          }), UU.apply(pU, dU)
        }))
      });
      const sU = dU.CSSStyleDeclaration.prototype.removeProperty;
      return dU.CSSStyleDeclaration.prototype.removeProperty = new Proxy(sU, {
        apply: ZH(((UU, pU, dU) => {
          var HU;
          const [hU] = dU;
          if (cU.has(hU)) return sU.apply(pU, [hU]);
          const {
            id: DU,
            styleId: vU
          } = eH(null == (HU = pU.parentRule) ? void 0 : HU.parentStyleSheet, EU, XU.styleMirror);
          return (DU && -1 !== DU || vU && -1 !== vU) && aU({
            id: DU,
            styleId: vU,
            remove: {
              property: hU
            },
            index: jH(pU.parentRule)
          }), UU.apply(pU, dU)
        }))
      }), ZH((() => {
        dU.CSSStyleDeclaration.prototype.setProperty = HU, dU.CSSStyleDeclaration.prototype.removeProperty = sU
      }))
    }

    function yH(UU) {
      let {
        mediaInteractionCb: pU,
        blockClass: aU,
        blockSelector: EU,
        mirror: cU,
        sampling: XU,
        doc: dU
      } = UU;
      const HU = ZH((UU => jd(ZH((XU => {
          const dU = zH(XU);
          if (!dU || kd(dU, aU, EU, !0)) return;
          const {
            currentTime: HU,
            volume: sU,
            muted: hU,
            playbackRate: DU,
            loop: vU
          } = dU;
          pU({
            type: UU,
            id: cU.getId(dU),
            currentTime: HU,
            volume: sU,
            muted: hU,
            playbackRate: DU,
            loop: vU
          })
        })), XU.media || 500))),
        sU = [Ld("play", HU(rH.Play), dU), Ld("pause", HU(rH.Pause), dU), Ld("seeked", HU(rH.Seeked), dU), Ld("volumechange", HU(rH.VolumeChange), dU), Ld("ratechange", HU(rH.RateChange), dU)];
      return ZH((() => {
        sU.forEach((UU => UU()))
      }))
    }

    function kH(UU) {
      let {
        fontCb: pU,
        doc: aU
      } = UU;
      const EU = aU.defaultView;
      if (!EU) return () => {};
      const cU = [],
        XU = new WeakMap,
        dU = EU.FontFace;
      EU.FontFace = function(UU, pU, aU) {
        const EU = new dU(UU, pU, aU);
        return XU.set(EU, {
          family: UU,
          buffer: "string" !== typeof pU,
          descriptors: aU,
          fontSource: "string" === typeof pU ? pU : JSON.stringify(Array.from(new Uint8Array(pU)))
        }), EU
      };
      const HU = Yd(aU.fonts, "add", (function(UU) {
        return function(aU) {
          return setTimeout(ZH((() => {
            const UU = XU.get(aU);
            UU && (pU(UU), XU.delete(aU))
          })), 0), UU.apply(this, [aU])
        }
      }));
      return cU.push((() => {
        EU.FontFace = dU
      })), cU.push(HU), ZH((() => {
        cU.forEach((UU => UU()))
      }))
    }

    function oH(UU) {
      const {
        doc: pU,
        mirror: aU,
        blockClass: EU,
        blockSelector: cU,
        selectionCb: XU
      } = UU;
      let dU = !0;
      const HU = ZH((() => {
        const UU = pU.getSelection();
        if (!UU || dU && (null == UU ? void 0 : UU.isCollapsed)) return;
        dU = UU.isCollapsed || !1;
        const HU = [],
          sU = UU.rangeCount || 0;
        for (let pU = 0; pU < sU; pU++) {
          const XU = UU.getRangeAt(pU),
            {
              startContainer: dU,
              startOffset: sU,
              endContainer: hU,
              endOffset: DU
            } = XU;
          kd(dU, EU, cU, !0) || kd(hU, EU, cU, !0) || HU.push({
            start: aU.getId(dU),
            startOffset: sU,
            end: aU.getId(hU),
            endOffset: DU
          })
        }
        XU({
          LA: HU
        })
      }));
      return HU(), Ld("selectionchange", HU)
    }

    function gH(UU) {
      let {
        doc: pU,
        customElementCb: aU
      } = UU;
      const EU = pU.defaultView;
      if (!EU || !EU.customElements) return () => {};
      return Yd(EU.customElements, "define", (function(UU) {
        return function(pU, EU, cU) {
          try {
            aU({
              define: {
                name: pU
              }
            })
          } catch (XU) {
            console.warn(`Custom element callback failed for ${pU}`)
          }
          return UU.apply(this, [pU, EU, cU])
        }
      }))
    }

    function mH(UU, pU) {
      const {
        mutationCb: aU,
        mousemoveCb: EU,
        mouseInteractionCb: cU,
        scrollCb: XU,
        viewportResizeCb: dU,
        inputCb: HU,
        mediaInteractionCb: sU,
        styleSheetRuleCb: hU,
        styleDeclarationCb: DU,
        canvasMutationCb: vU,
        fontCb: AU,
        selectionCb: nU,
        customElementCb: MU
      } = UU;
      UU.mutationCb = function() {
        pU.mutation && pU.mutation(...arguments), aU(...arguments)
      }, UU.mousemoveCb = function() {
        pU.mousemove && pU.mousemove(...arguments), EU(...arguments)
      }, UU.mouseInteractionCb = function() {
        pU.mouseInteraction && pU.mouseInteraction(...arguments), cU(...arguments)
      }, UU.scrollCb = function() {
        pU.scroll && pU.scroll(...arguments), XU(...arguments)
      }, UU.viewportResizeCb = function() {
        pU.viewportResize && pU.viewportResize(...arguments), dU(...arguments)
      }, UU.inputCb = function() {
        pU.input && pU.input(...arguments), HU(...arguments)
      }, UU.mediaInteractionCb = function() {
        pU.mediaInteaction && pU.mediaInteaction(...arguments), sU(...arguments)
      }, UU.styleSheetRuleCb = function() {
        pU.styleSheetRule && pU.styleSheetRule(...arguments), hU(...arguments)
      }, UU.styleDeclarationCb = function() {
        pU.styleDeclaration && pU.styleDeclaration(...arguments), DU(...arguments)
      }, UU.canvasMutationCb = function() {
        pU.canvasMutation && pU.canvasMutation(...arguments), vU(...arguments)
      }, UU.fontCb = function() {
        pU.font && pU.font(...arguments), AU(...arguments)
      }, UU.selectionCb = function() {
        pU.selection && pU.selection(...arguments), nU(...arguments)
      }, UU.customElementCb = function() {
        pU.customElement && pU.customElement(...arguments), MU(...arguments)
      }
    }

    function wH(UU) {
      let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const aU = UU.doc.defaultView;
      if (!aU) return () => {};
      let EU;
      mH(UU, pU);
      let cU = () => {};
      UU.recordDOM && ([EU, cU] = BH(UU, UU.doc));
      const XU = uH(UU),
        dU = YH(UU),
        HU = NH(UU),
        sU = LH(UU, {
          win: aU
        }),
        hU = iH(UU),
        DU = yH(UU);
      let vU = () => {},
        AU = () => {},
        nU = () => {},
        MU = () => {};
      UU.recordDOM && (vU = QH(UU, {
        win: aU
      }), AU = tH(UU, UU.doc), nU = JH(UU, {
        win: aU
      }), UU.collectFonts && (MU = kH(UU)));
      const KU = oH(UU),
        VU = gH(UU),
        bU = [];
      for (const CU of UU.plugins) bU.push(CU.observer(CU.callback, aU, CU.options));
      return ZH((() => {
        xH.forEach((UU => UU.reset())), null == EU || EU.disconnect(), cU(), XU(), dU(), HU(), sU(), hU(), DU(), vU(), AU(), nU(), MU(), KU(), VU(), bU.forEach((UU => UU()))
      }))
    }

    function OH(UU) {
      return "undefined" !== typeof window[UU]
    }

    function Us(UU) {
      return Boolean("undefined" !== typeof window[UU] && window[UU].prototype && "insertRule" in window[UU].prototype && "deleteRule" in window[UU].prototype)
    }
    class ps {
      constructor(UU) {
        dU(this, "iframeIdToRemoteIdMap", new WeakMap), dU(this, "iframeRemoteIdToIdMap", new WeakMap), this.generateIdFn = UU
      }
      getId(UU, pU, aU, EU) {
        const cU = aU || this.getIdToRemoteIdMap(UU),
          XU = EU || this.getRemoteIdToIdMap(UU);
        let dU = cU.get(pU);
        return dU || (dU = this.generateIdFn(), cU.set(pU, dU), XU.set(dU, pU)), dU
      }
      getIds(UU, pU) {
        const aU = this.getIdToRemoteIdMap(UU),
          EU = this.getRemoteIdToIdMap(UU);
        return pU.map((pU => this.getId(UU, pU, aU, EU)))
      }
      getRemoteId(UU, pU, aU) {
        const EU = aU || this.getRemoteIdToIdMap(UU);
        if ("number" !== typeof pU) return pU;
        const cU = EU.get(pU);
        return cU || -1
      }
      getRemoteIds(UU, pU) {
        const aU = this.getRemoteIdToIdMap(UU);
        return pU.map((pU => this.getRemoteId(UU, pU, aU)))
      }
      reset(UU) {
        if (!UU) return this.iframeIdToRemoteIdMap = new WeakMap, void(this.iframeRemoteIdToIdMap = new WeakMap);
        this.iframeIdToRemoteIdMap.delete(UU), this.iframeRemoteIdToIdMap.delete(UU)
      }
      getIdToRemoteIdMap(UU) {
        let pU = this.iframeIdToRemoteIdMap.get(UU);
        return pU || (pU = new Map, this.iframeIdToRemoteIdMap.set(UU, pU)), pU
      }
      getRemoteIdToIdMap(UU) {
        let pU = this.iframeRemoteIdToIdMap.get(UU);
        return pU || (pU = new Map, this.iframeRemoteIdToIdMap.set(UU, pU)), pU
      }
    }
    class as {
      constructor(UU) {
        dU(this, "iframes", new WeakMap), dU(this, "crossOriginIframeMap", new WeakMap), dU(this, "crossOriginIframeMirror", new ps(pp)), dU(this, "crossOriginIframeStyleMirror"), dU(this, "crossOriginIframeRootIdMap", new WeakMap), dU(this, "mirror"), dU(this, "mutationCb"), dU(this, "wrappedEmit"), dU(this, "loadListener"), dU(this, "stylesheetManager"), dU(this, "recordCrossOriginIframes"), this.mutationCb = UU.mutationCb, this.wrappedEmit = UU.wrappedEmit, this.stylesheetManager = UU.stylesheetManager, this.recordCrossOriginIframes = UU.recordCrossOriginIframes, this.crossOriginIframeStyleMirror = new ps(this.stylesheetManager.styleMirror.generateId.bind(this.stylesheetManager.styleMirror)), this.mirror = UU.mirror, this.recordCrossOriginIframes && window.addEventListener("message", this.handleMessage.bind(this))
      }
      addIframe(UU) {
        this.iframes.set(UU, !0), UU.contentWindow && this.crossOriginIframeMap.set(UU.contentWindow, UU)
      }
      addLoadListener(UU) {
        this.loadListener = UU
      }
      attachIframe(UU, pU) {
        var aU, EU;
        this.mutationCb({
          adds: [{
            parentId: this.mirror.getId(UU),
            nextId: null,
            node: pU
          }],
          removes: [],
          texts: [],
          attributes: [],
          isAttachIframe: !0
        }), this.recordCrossOriginIframes && (null == (aU = UU.contentWindow) || aU.addEventListener("message", this.handleMessage.bind(this))), null == (EU = this.loadListener) || EU.call(this, UU), UU.contentDocument && UU.contentDocument.adoptedStyleSheets && UU.contentDocument.adoptedStyleSheets.length > 0 && this.stylesheetManager.adoptStyleSheets(UU.contentDocument.adoptedStyleSheets, this.mirror.getId(UU.contentDocument))
      }
      handleMessage(UU) {
        const pU = UU;
        if ("rrweb" !== pU.data.type || pU.origin !== pU.data.origin) return;
        if (!UU.source) return;
        const aU = this.crossOriginIframeMap.get(UU.source);
        if (!aU) return;
        const EU = this.transformCrossOriginEvent(aU, pU.data.event);
        EU && this.wrappedEmit(EU, pU.data.isCheckout)
      }
      transformCrossOriginEvent(UU, pU) {
        var aU;
        switch (pU.type) {
          case MH.FullSnapshot: {
            this.crossOriginIframeMirror.reset(UU), this.crossOriginIframeStyleMirror.reset(UU), this.replaceIdOnNode(pU.data.node, UU);
            const aU = pU.data.node.id;
            return this.crossOriginIframeRootIdMap.set(UU, aU), this.patchRootIdOnNode(pU.data.node, aU), {
              timestamp: pU.timestamp,
              type: MH.IncrementalSnapshot,
              data: {
                source: KH.Mutation,
                adds: [{
                  parentId: this.mirror.getId(UU),
                  nextId: null,
                  node: pU.data.node
                }],
                removes: [],
                texts: [],
                attributes: [],
                isAttachIframe: !0
              }
            }
          }
          case MH.Meta:
          case MH.Load:
          case MH.DomContentLoaded:
            return !1;
          case MH.Plugin:
            return pU;
          case MH.Custom:
            return this.replaceIds(pU.data.payload, UU, ["id", "parentId", "previousId", "nextId"]), pU;
          case MH.IncrementalSnapshot:
            switch (pU.data.source) {
              case KH.Mutation:
                return pU.data.adds.forEach((pU => {
                  this.replaceIds(pU, UU, ["parentId", "nextId", "previousId"]), this.replaceIdOnNode(pU.node, UU);
                  const aU = this.crossOriginIframeRootIdMap.get(UU);
                  aU && this.patchRootIdOnNode(pU.node, aU)
                })), pU.data.removes.forEach((pU => {
                  this.replaceIds(pU, UU, ["parentId", "id"])
                })), pU.data.attributes.forEach((pU => {
                  this.replaceIds(pU, UU, ["id"])
                })), pU.data.texts.forEach((pU => {
                  this.replaceIds(pU, UU, ["id"])
                })), pU;
              case KH.Drag:
              case KH.TouchMove:
              case KH.MouseMove:
                return pU.data.positions.forEach((pU => {
                  this.replaceIds(pU, UU, ["id"])
                })), pU;
              case KH.ViewportResize:
                return !1;
              case KH.MediaInteraction:
              case KH.MouseInteraction:
              case KH.Scroll:
              case KH.CanvasMutation:
              case KH.Input:
                return this.replaceIds(pU.data, UU, ["id"]), pU;
              case KH.StyleSheetRule:
              case KH.StyleDeclaration:
                return this.replaceIds(pU.data, UU, ["id"]), this.replaceStyleIds(pU.data, UU, ["styleId"]), pU;
              case KH.Font:
                return pU;
              case KH.Selection:
                return pU.data.LA.forEach((pU => {
                  this.replaceIds(pU, UU, ["start", "end"])
                })), pU;
              case KH.AdoptedStyleSheet:
                return this.replaceIds(pU.data, UU, ["id"]), this.replaceStyleIds(pU.data, UU, ["styleIds"]), null == (aU = pU.data.styles) || aU.forEach((pU => {
                  this.replaceStyleIds(pU, UU, ["styleId"])
                })), pU
            }
        }
        return !1
      }
      replace(UU, pU, aU, EU) {
        for (const cU of EU)(Array.isArray(pU[cU]) || "number" === typeof pU[cU]) && (Array.isArray(pU[cU]) ? pU[cU] = UU.getIds(aU, pU[cU]) : pU[cU] = UU.getId(aU, pU[cU]));
        return pU
      }
      replaceIds(UU, pU, aU) {
        return this.replace(this.crossOriginIframeMirror, UU, pU, aU)
      }
      replaceStyleIds(UU, pU, aU) {
        return this.replace(this.crossOriginIframeStyleMirror, UU, pU, aU)
      }
      replaceIdOnNode(UU, pU) {
        this.replaceIds(UU, pU, ["id", "rootId"]), "childNodes" in UU && UU.childNodes.forEach((UU => {
          this.replaceIdOnNode(UU, pU)
        }))
      }
      patchRootIdOnNode(UU, pU) {
        UU.type === fH.Document || UU.rootId || (UU.rootId = pU), "childNodes" in UU && UU.childNodes.forEach((UU => {
          this.patchRootIdOnNode(UU, pU)
        }))
      }
    }
    class Es {
      constructor(UU) {
        dU(this, "shadowDoms", new WeakSet), dU(this, "mutationCb"), dU(this, "scrollCb"), dU(this, "bypassOptions"), dU(this, "mirror"), dU(this, "restoreHandlers", []), this.mutationCb = UU.mutationCb, this.scrollCb = UU.scrollCb, this.bypassOptions = UU.bypassOptions, this.mirror = UU.mirror, this.init()
      }
      init() {
        this.reset(), this.patchAttachShadow(Element, document)
      }
      addShadowRoot(UU, pU) {
        if (!lU(UU)) return;
        if (this.shadowDoms.has(UU)) return;
        this.shadowDoms.add(UU);
        const [aU] = BH({
          ...this.bypassOptions,
          doc: pU,
          mutationCb: this.mutationCb,
          mirror: this.mirror,
          shadowDomManager: this
        }, UU);
        this.restoreHandlers.push((() => aU.disconnect())), this.restoreHandlers.push(NH({
          ...this.bypassOptions,
          scrollCb: this.scrollCb,
          doc: UU,
          mirror: this.mirror
        })), setTimeout((() => {
          UU.adoptedStyleSheets && UU.adoptedStyleSheets.length > 0 && this.bypassOptions.stylesheetManager.adoptStyleSheets(UU.adoptedStyleSheets, this.mirror.getId(Nd.host(UU))), this.restoreHandlers.push(tH({
            mirror: this.mirror,
            stylesheetManager: this.bypassOptions.stylesheetManager
          }, UU))
        }), 0)
      }
      observeAttachShadow(UU) {
        UU.contentWindow && UU.contentDocument && this.patchAttachShadow(UU.contentWindow.Element, UU.contentDocument)
      }
      patchAttachShadow(UU, pU) {
        const aU = this;
        this.restoreHandlers.push(Yd(UU.prototype, "attachShadow", (function(UU) {
          return function(EU) {
            const cU = UU.call(this, EU),
              XU = Nd.shadowRoot(this);
            return XU && nH(this) && aU.addShadowRoot(XU, pU), cU
          }
        })))
      }
      reset() {
        this.restoreHandlers.forEach((UU => {
          try {
            UU()
          } catch (pU) {}
        })), this.restoreHandlers = [], this.shadowDoms = new WeakSet
      }
    }
    for (var cs = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", Xs = "undefined" === typeof Uint8Array ? [] : new Uint8Array(256), ds = 0; ds < 64; ds++) Xs[cs.charCodeAt(ds)] = ds;
    var Hs = function(UU) {
        var pU, aU = new Uint8Array(UU),
          EU = aU.length,
          cU = "";
        for (pU = 0; pU < EU; pU += 3) cU += cs[aU[pU] >> 2], cU += cs[(3 & aU[pU]) << 4 | aU[pU + 1] >> 4], cU += cs[(15 & aU[pU + 1]) << 2 | aU[pU + 2] >> 6], cU += cs[63 & aU[pU + 2]];
        return EU % 3 === 2 ? cU = cU.substring(0, cU.length - 1) + "=" : EU % 3 === 1 && (cU = cU.substring(0, cU.length - 2) + "=="), cU
      },
      ss = function(UU) {
        var pU, aU, EU, cU, XU, dU = .75 * UU.length,
          HU = UU.length,
          sU = 0;
        "=" === UU[UU.length - 1] && (dU--, "=" === UU[UU.length - 2] && dU--);
        var hU = new ArrayBuffer(dU),
          DU = new Uint8Array(hU);
        for (pU = 0; pU < HU; pU += 4) aU = Xs[UU.charCodeAt(pU)], EU = Xs[UU.charCodeAt(pU + 1)], cU = Xs[UU.charCodeAt(pU + 2)], XU = Xs[UU.charCodeAt(pU + 3)], DU[sU++] = aU << 2 | EU >> 4, DU[sU++] = (15 & EU) << 4 | cU >> 2, DU[sU++] = (3 & cU) << 6 | 63 & XU;
        return hU
      };
    const hs = new Map;

    function Ds(UU, pU) {
      let aU = hs.get(UU);
      return aU || (aU = new Map, hs.set(UU, aU)), aU.has(pU) || aU.set(pU, []), aU.get(pU)
    }
    const vs = (UU, pU, aU) => {
      if (!UU || !Ms(UU, pU) && "object" !== typeof UU) return;
      const EU = Ds(aU, UU.constructor.name);
      let cU = EU.indexOf(UU);
      return -1 === cU && (cU = EU.length, EU.push(UU)), cU
    };

    function As(UU, pU, aU) {
      if (UU instanceof Array) return UU.map((UU => As(UU, pU, aU)));
      if (null === UU) return UU;
      if (UU instanceof Float32Array || UU instanceof Float64Array || UU instanceof Int32Array || UU instanceof Uint32Array || UU instanceof Uint8Array || UU instanceof Uint16Array || UU instanceof Int16Array || UU instanceof Int8Array || UU instanceof Uint8ClampedArray) {
        return {
          rr_type: UU.constructor.name,
          args: [Object.values(UU)]
        }
      }
      if (UU instanceof ArrayBuffer) {
        return {
          rr_type: UU.constructor.name,
          base64: Hs(UU)
        }
      }
      if (UU instanceof DataView) {
        return {
          rr_type: UU.constructor.name,
          args: [As(UU.buffer, pU, aU), UU.byteOffset, UU.byteLength]
        }
      }
      if (UU instanceof HTMLImageElement) {
        const pU = UU.constructor.name,
          {
            src: aU
          } = UU;
        return {
          rr_type: pU,
          src: aU
        }
      }
      if (UU instanceof HTMLCanvasElement) {
        return {
          rr_type: "HTMLImageElement",
          src: UU.toDataURL()
        }
      }
      if (UU instanceof ImageData) {
        return {
          rr_type: UU.constructor.name,
          args: [As(UU.data, pU, aU), UU.width, UU.height]
        }
      }
      if (Ms(UU, pU) || "object" === typeof UU) {
        return {
          rr_type: UU.constructor.name,
          index: vs(UU, pU, aU)
        }
      }
      return UU
    }
    const ns = (UU, pU, aU) => UU.map((UU => As(UU, pU, aU))),
      Ms = (UU, pU) => {
        const aU = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject", "WebGLVertexArrayObjectOES"].filter((UU => "function" === typeof pU[UU]));
        return Boolean(aU.find((aU => UU instanceof pU[aU])))
      };

    function Ks(UU, pU, aU, EU) {
      const cU = [],
        XU = Object.getOwnPropertyNames(pU.CanvasRenderingContext2D.prototype);
      for (const dU of XU) try {
        if ("function" !== typeof pU.CanvasRenderingContext2D.prototype[dU]) continue;
        const XU = Yd(pU.CanvasRenderingContext2D.prototype, dU, (function(cU) {
          return function() {
            for (var XU = arguments.length, HU = new Array(XU), sU = 0; sU < XU; sU++) HU[sU] = arguments[sU];
            return kd(this.canvas, aU, EU, !0) || setTimeout((() => {
              const aU = ns(HU, pU, this);
              UU(this.canvas, {
                type: CH["2D"],
                property: dU,
                args: aU
              })
            }), 0), cU.apply(this, HU)
          }
        }));
        cU.push(XU)
      } catch {
        const aU = ed(pU.CanvasRenderingContext2D.prototype, dU, {
          set(pU) {
            UU(this.canvas, {
              type: CH["2D"],
              property: dU,
              args: [pU],
              setter: !0
            })
          }
        });
        cU.push(aU)
      }
      return () => {
        cU.forEach((UU => UU()))
      }
    }

    function Vs(UU) {
      return "experimental-webgl" === UU ? "webgl" : UU
    }

    function bs(UU, pU, aU, EU) {
      const cU = [];
      try {
        const XU = Yd(UU.HTMLCanvasElement.prototype, "getContext", (function(UU) {
          return function(cU) {
            for (var XU = arguments.length, dU = new Array(XU > 1 ? XU - 1 : 0), HU = 1; HU < XU; HU++) dU[HU - 1] = arguments[HU];
            if (!kd(this, pU, aU, !0)) {
              const UU = Vs(cU);
              if ("__context" in this || (this.__context = UU), EU && ["webgl", "webgl2"].includes(UU))
                if (dU[0] && "object" === typeof dU[0]) {
                  const UU = dU[0];
                  UU.preserveDrawingBuffer || (UU.preserveDrawingBuffer = !0)
                } else dU.splice(0, 1, {
                  preserveDrawingBuffer: !0
                })
            }
            return UU.apply(this, [cU, ...dU])
          }
        }));
        cU.push(XU)
      } catch {
        console.error("failed to patch HTMLCanvasElement.prototype.getContext")
      }
      return () => {
        cU.forEach((UU => UU()))
      }
    }

    function Cs(UU, pU, aU, EU, cU, XU) {
      const dU = [],
        HU = Object.getOwnPropertyNames(UU);
      for (const sU of HU)
        if (!["isContextLost", "canvas", "drawingBufferWidth", "drawingBufferHeight"].includes(sU)) try {
          if ("function" !== typeof UU[sU]) continue;
          const HU = Yd(UU, sU, (function(UU) {
            return function() {
              for (var dU = arguments.length, HU = new Array(dU), hU = 0; hU < dU; hU++) HU[hU] = arguments[hU];
              const DU = UU.apply(this, HU);
              if (vs(DU, XU, this), "tagName" in this.canvas && !kd(this.canvas, EU, cU, !0)) {
                const UU = ns(HU, XU, this),
                  EU = {
                    type: pU,
                    property: sU,
                    args: UU
                  };
                aU(this.canvas, EU)
              }
              return DU
            }
          }));
          dU.push(HU)
        } catch {
          const EU = ed(UU, sU, {
            set(UU) {
              aU(this.canvas, {
                type: pU,
                property: sU,
                args: [UU],
                setter: !0
              })
            }
          });
          dU.push(EU)
        }
      return dU
    }

    function rs(UU, pU, aU, EU) {
      const cU = [];
      return "undefined" !== typeof pU.WebGLRenderingContext && cU.push(...Cs(pU.WebGLRenderingContext.prototype, CH.WebGL, UU, aU, EU, pU)), "undefined" !== typeof pU.WebGL2RenderingContext && cU.push(...Cs(pU.WebGL2RenderingContext.prototype, CH.WebGL2, UU, aU, EU, pU)), () => {
        cU.forEach((UU => UU()))
      }
    }
    const Ts = '(function() {\n  "use strict";\n  var chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";\n  var lookup = typeof Uint8Array === "undefined" ? [] : new Uint8Array(256);\n  for (var i = 0; i < chars.length; i++) {\n    lookup[chars.charCodeAt(i)] = i;\n  }\n  var encode = function(arraybuffer) {\n    var bytes = new Uint8Array(arraybuffer), i2, len = bytes.length, base64 = "";\n    for (i2 = 0; i2 < len; i2 += 3) {\n      base64 += chars[bytes[i2] >> 2];\n      base64 += chars[(bytes[i2] & 3) << 4 | bytes[i2 + 1] >> 4];\n      base64 += chars[(bytes[i2 + 1] & 15) << 2 | bytes[i2 + 2] >> 6];\n      base64 += chars[bytes[i2 + 2] & 63];\n    }\n    if (len % 3 === 2) {\n      base64 = base64.substring(0, base64.length - 1) + "=";\n    } else if (len % 3 === 1) {\n      base64 = base64.substring(0, base64.length - 2) + "==";\n    }\n    return base64;\n  };\n  const lastBlobMap = /* @__PURE__ */ new Map();\n  const transparentBlobMap = /* @__PURE__ */ new Map();\n  async function getTransparentBlobFor(width, height, dataURLOptions) {\n    const id = `${width}-${height}`;\n    if ("OffscreenCanvas" in globalThis) {\n      if (transparentBlobMap.has(id)) return transparentBlobMap.get(id);\n      const offscreen = new OffscreenCanvas(width, height);\n      offscreen.getContext("2d");\n      const blob = await offscreen.convertToBlob(dataURLOptions);\n      const arrayBuffer = await blob.arrayBuffer();\n      const base64 = encode(arrayBuffer);\n      transparentBlobMap.set(id, base64);\n      return base64;\n    } else {\n      return "";\n    }\n  }\n  const worker = self;\n  worker.onmessage = async function(e) {\n    if ("OffscreenCanvas" in globalThis) {\n      const { id, bitmap, width, height, dataURLOptions } = e.data;\n      const transparentBase64 = getTransparentBlobFor(\n        width,\n        height,\n        dataURLOptions\n      );\n      const offscreen = new OffscreenCanvas(width, height);\n      const ctx = offscreen.getContext("2d");\n      ctx.drawImage(bitmap, 0, 0);\n      bitmap.close();\n      const blob = await offscreen.convertToBlob(dataURLOptions);\n      const type = blob.type;\n      const arrayBuffer = await blob.arrayBuffer();\n      const base64 = encode(arrayBuffer);\n      if (!lastBlobMap.has(id) && await transparentBase64 === base64) {\n        lastBlobMap.set(id, base64);\n        return worker.postMessage({ id });\n      }\n      if (lastBlobMap.get(id) === base64) return worker.postMessage({ id });\n      worker.postMessage({\n        id,\n        type,\n        base64,\n        width,\n        height\n      });\n      lastBlobMap.set(id, base64);\n    } else {\n      return worker.postMessage({ id: e.data.id });\n    }\n  };\n})();\n//# sourceMappingURL=image-bitmap-data-url-worker-IJpC7g_b.js.map\n',
      fs = "undefined" !== typeof self && self.Blob && new Blob([Ts], {
        type: "text/javascript;charset=utf-8"
      });

    function Ws(UU) {
      let pU;
      try {
        if (pU = fs && (self.URL || self.webkitURL).createObjectURL(fs), !pU) throw "";
        const aU = new Worker(pU, {
          name: null == UU ? void 0 : UU.name
        });
        return aU.addEventListener("error", (() => {
          (self.URL || self.webkitURL).revokeObjectURL(pU)
        })), aU
      } catch (aU) {
        return new Worker("data:text/javascript;charset=utf-8," + encodeURIComponent(Ts), {
          name: null == UU ? void 0 : UU.name
        })
      } finally {
        pU && (self.URL || self.webkitURL).revokeObjectURL(pU)
      }
    }
    class qs {
      constructor(UU) {
        dU(this, "pendingCanvasMutations", new Map), dU(this, "rafStamps", {
          latestId: 0,
          invokeId: null
        }), dU(this, "mirror"), dU(this, "mutationCb"), dU(this, "resetObservers"), dU(this, "frozen", !1), dU(this, "locked", !1), dU(this, "processMutation", ((UU, pU) => {
          !(this.rafStamps.invokeId && this.rafStamps.latestId !== this.rafStamps.invokeId) && this.rafStamps.invokeId || (this.rafStamps.invokeId = this.rafStamps.latestId), this.pendingCanvasMutations.has(UU) || this.pendingCanvasMutations.set(UU, []), this.pendingCanvasMutations.get(UU).push(pU)
        }));
        const {
          sampling: pU = "all",
          win: aU,
          blockClass: EU,
          blockSelector: cU,
          recordCanvas: XU,
          dataURLOptions: HU
        } = UU;
        this.mutationCb = UU.mutationCb, this.mirror = UU.mirror, XU && "all" === pU && this.initCanvasMutationObserver(aU, EU, cU), XU && "number" === typeof pU && this.initCanvasFPSObserver(pU, aU, EU, cU, {
          dataURLOptions: HU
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
      initCanvasFPSObserver(UU, pU, aU, EU, cU) {
        const XU = bs(pU, aU, EU, !0),
          dU = new Map,
          HU = new Ws;
        HU.onmessage = UU => {
          const {
            id: pU
          } = UU.data;
          if (dU.set(pU, !1), !("base64" in UU.data)) return;
          const {
            base64: aU,
            type: EU,
            width: cU,
            height: XU
          } = UU.data;
          this.mutationCb({
            id: pU,
            type: CH["2D"],
            commands: [{
              property: "clearRect",
              args: [0, 0, cU, XU]
            }, {
              property: "drawImage",
              args: [{
                rr_type: "ImageBitmap",
                args: [{
                  rr_type: "Blob",
                  data: [{
                    rr_type: "ArrayBuffer",
                    base64: aU
                  }],
                  type: EU
                }]
              }, 0, 0]
            }]
          })
        };
        const sU = 1e3 / UU;
        let hU, DU = 0;
        const vU = () => {
            const UU = [];
            return pU.document.querySelectorAll("canvas").forEach((pU => {
              kd(pU, aU, EU, !0) || UU.push(pU)
            })), UU
          },
          AU = UU => {
            DU && UU - DU < sU || (DU = UU, vU().forEach((async UU => {
              var pU;
              const aU = this.mirror.getId(UU);
              if (dU.get(aU)) return;
              if (0 === UU.width || 0 === UU.height) return;
              if (dU.set(aU, !0), ["webgl", "webgl2"].includes(UU.__context)) {
                const aU = UU.getContext(UU.__context);
                !1 === (null == (pU = null == aU ? void 0 : aU.getContextAttributes()) ? void 0 : pU.preserveDrawingBuffer) && aU.clear(aU.COLOR_BUFFER_BIT)
              }
              const EU = await createImageBitmap(UU);
              HU.postMessage({
                id: aU,
                bitmap: EU,
                width: UU.width,
                height: UU.height,
                dataURLOptions: cU.dataURLOptions
              }, [EU])
            }))), hU = requestAnimationFrame(AU)
          };
        hU = requestAnimationFrame(AU), this.resetObservers = () => {
          XU(), cancelAnimationFrame(hU)
        }
      }
      initCanvasMutationObserver(UU, pU, aU) {
        this.startRAFTimestamping(), this.startPendingCanvasMutationFlusher();
        const EU = bs(UU, pU, aU, !1),
          cU = Ks(this.processMutation.bind(this), UU, pU, aU),
          XU = rs(this.processMutation.bind(this), UU, pU, aU);
        this.resetObservers = () => {
          EU(), cU(), XU()
        }
      }
      startPendingCanvasMutationFlusher() {
        requestAnimationFrame((() => this.flushPendingCanvasMutations()))
      }
      startRAFTimestamping() {
        const UU = pU => {
          this.rafStamps.latestId = pU, requestAnimationFrame(UU)
        };
        requestAnimationFrame(UU)
      }
      flushPendingCanvasMutations() {
        this.pendingCanvasMutations.forEach(((UU, pU) => {
          const aU = this.mirror.getId(pU);
          this.flushPendingCanvasMutationFor(pU, aU)
        })), requestAnimationFrame((() => this.flushPendingCanvasMutations()))
      }
      flushPendingCanvasMutationFor(UU, pU) {
        if (this.frozen || this.locked) return;
        const aU = this.pendingCanvasMutations.get(UU);
        if (!aU || -1 === pU) return;
        const EU = aU.map((UU => {
            const {
              type: pU,
              ...aU
            } = UU;
            return aU
          })),
          {
            type: cU
          } = aU[0];
        this.mutationCb({
          id: pU,
          type: cU,
          commands: EU
        }), this.pendingCanvasMutations.delete(UU)
      }
    }
    class ls {
      constructor(UU) {
        dU(this, "trackedLinkElements", new WeakSet), dU(this, "mutationCb"), dU(this, "adoptedStyleSheetCb"), dU(this, "styleMirror", new hH), this.mutationCb = UU.mutationCb, this.adoptedStyleSheetCb = UU.adoptedStyleSheetCb
      }
      attachLinkElement(UU, pU) {
        "_cssText" in pU.attributes && this.mutationCb({
          adds: [],
          removes: [],
          texts: [],
          attributes: [{
            id: pU.id,
            attributes: pU.attributes
          }]
        }), this.trackLinkElement(UU)
      }
      trackLinkElement(UU) {
        this.trackedLinkElements.has(UU) || (this.trackedLinkElements.add(UU), this.trackStylesheetInLinkElement(UU))
      }
      adoptStyleSheets(UU, pU) {
        if (0 === UU.length) return;
        const aU = {
            id: pU,
            styleIds: []
          },
          EU = [];
        for (const cU of UU) {
          let UU;
          this.styleMirror.has(cU) ? UU = this.styleMirror.getId(cU) : (UU = this.styleMirror.add(cU), EU.push({
            styleId: UU,
            rules: Array.from(cU.rules || CSSRule, ((UU, pU) => ({
              rule: PU(UU, cU.href),
              index: pU
            })))
          })), aU.styleIds.push(UU)
        }
        EU.length > 0 && (aU.styles = EU), this.adoptedStyleSheetCb(aU)
      }
      reset() {
        this.styleMirror.reset(), this.trackedLinkElements = new WeakSet
      }
      trackStylesheetInLinkElement(UU) {}
    }
    class Rs {
      constructor() {
        dU(this, "nodeMap", new WeakMap), dU(this, "active", !1)
      }
      inOtherBuffer(UU, pU) {
        const aU = this.nodeMap.get(UU);
        return aU && Array.from(aU).some((UU => UU !== pU))
      }
      add(UU, pU) {
        this.active || (this.active = !0, requestAnimationFrame((() => {
          this.nodeMap = new WeakMap, this.active = !1
        }))), this.nodeMap.set(UU, (this.nodeMap.get(UU) || new Set).add(pU))
      }
      destroy() {}
    }
    let Fs, Ps, Is, Zs = !1;
    try {
      if (2 !== Array.from([1], (UU => 2 * UU))[0]) {
        const UU = document.createElement("iframe");
        document.body.appendChild(UU), Array.from = (null == (EU = UU.contentWindow) ? void 0 : EU.Array.from) || Array.from, document.body.removeChild(UU)
      }
    } catch (Wh) {
      console.debug("Unable to override Array.from", Wh)
    }
    const xs = BU();

    function zs() {
      let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const {
        emit: pU,
        checkoutEveryNms: aU,
        checkoutEveryNth: EU,
        blockClass: cU = "rr-block",
        blockSelector: XU = null,
        ignoreClass: dU = "rr-ignore",
        ignoreSelector: HU = null,
        maskTextClass: sU = "rr-mask",
        maskTextSelector: hU = null,
        inlineStylesheet: DU = !0,
        maskAllInputs: vU,
        maskInputOptions: AU,
        slimDOMOptions: nU,
        maskInputFn: MU,
        maskTextFn: KU,
        hooks: VU,
        packFn: bU,
        sampling: CU = {},
        dataURLOptions: rU = {},
        mousemoveWait: TU,
        recordDOM: fU = !0,
        recordCanvas: WU = !1,
        recordCrossOriginIframes: qU = !1,
        recordAfter: lU = ("DOMContentLoaded" === UU.recordAfter ? UU.recordAfter : "load"),
        userTriggeredOnInput: RU = !1,
        collectFonts: FU = !1,
        inlineImages: PU = !1,
        plugins: IU,
        keepIframeSrcFn: ZU = () => !1,
        ignoreCSSAttributes: xU = new Set([]),
        errorHandler: zU
      } = UU;
      IH = zU;
      const BU = !qU || window.parent === window;
      let uU = !1;
      if (!BU) try {
        window.parent.document && (uU = !1)
      } catch (kU) {
        uU = !0
      }
      if (BU && !pU) throw new Error("emit function is required");
      if (!BU && !uU) return () => {};
      void 0 !== TU && void 0 === CU.mousemove && (CU.mousemove = TU), xs.reset();
      const YU = !0 === vU ? {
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
        } : void 0 !== AU ? AU : {
          password: !0
        },
        NU = qp(nU);
      let LU;
      Od();
      let GU = 0;
      const SU = UU => {
        for (const pU of IU || []) pU.eventProcessor && (UU = pU.eventProcessor(UU));
        return bU && !uU && (UU = bU(UU)), UU
      };
      Fs = (UU, cU) => {
        var XU;
        const dU = UU;
        if (dU.timestamp = ud(), !(null == (XU = xH[0]) ? void 0 : XU.isFrozen()) || dU.type === MH.FullSnapshot || dU.type === MH.IncrementalSnapshot && dU.data.source === KH.Mutation || xH.forEach((UU => UU.unfreeze())), BU) null == pU || pU(SU(dU), cU);
        else if (uU) {
          const UU = {
            type: "rrweb",
            event: SU(dU),
            origin: window.location.origin,
            isCheckout: cU
          };
          window.parent.postMessage(UU, "*")
        }
        if (dU.type === MH.FullSnapshot) LU = dU, GU = 0;
        else if (dU.type === MH.IncrementalSnapshot) {
          if (dU.data.source === KH.Mutation && dU.data.isAttachIframe) return;
          GU++;
          const UU = EU && GU >= EU,
            pU = aU && dU.timestamp - LU.timestamp > aU;
          (UU || pU) && Ps(!0)
        }
      };
      const iU = UU => {
          Fs({
            type: MH.IncrementalSnapshot,
            data: {
              source: KH.Mutation,
              ...UU
            }
          })
        },
        jU = UU => Fs({
          type: MH.IncrementalSnapshot,
          data: {
            source: KH.Scroll,
            ...UU
          }
        }),
        eU = UU => Fs({
          type: MH.IncrementalSnapshot,
          data: {
            source: KH.CanvasMutation,
            ...UU
          }
        }),
        QU = new ls({
          mutationCb: iU,
          adoptedStyleSheetCb: UU => Fs({
            type: MH.IncrementalSnapshot,
            data: {
              source: KH.AdoptedStyleSheet,
              ...UU
            }
          })
        }),
        tU = new as({
          mirror: xs,
          mutationCb: iU,
          stylesheetManager: QU,
          recordCrossOriginIframes: qU,
          wrappedEmit: Fs
        });
      for (const gU of IU || []) gU.getMirror && gU.getMirror({
        nodeMirror: xs,
        crossOriginIframeMirror: tU.crossOriginIframeMirror,
        crossOriginIframeStyleMirror: tU.crossOriginIframeStyleMirror
      });
      const JU = new Rs;
      Is = new qs({
        recordCanvas: WU,
        mutationCb: eU,
        win: window,
        blockClass: cU,
        blockSelector: XU,
        mirror: xs,
        sampling: CU.canvas,
        dataURLOptions: rU
      });
      const yU = new Es({
        mutationCb: iU,
        scrollCb: jU,
        bypassOptions: {
          blockClass: cU,
          blockSelector: XU,
          maskTextClass: sU,
          maskTextSelector: hU,
          inlineStylesheet: DU,
          maskInputOptions: YU,
          dataURLOptions: rU,
          maskTextFn: KU,
          maskInputFn: MU,
          recordCanvas: WU,
          inlineImages: PU,
          sampling: CU,
          slimDOMOptions: NU,
          iframeManager: tU,
          stylesheetManager: QU,
          canvasManager: Is,
          keepIframeSrcFn: ZU,
          processedNodeManager: JU
        },
        mirror: xs
      });
      Ps = function() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (!fU) return;
        Fs({
          type: MH.Meta,
          data: {
            href: window.location.href,
            width: Jd(),
            height: td()
          }
        }, UU), QU.reset(), yU.init(), xH.forEach((UU => UU.lock()));
        const pU = Fp(document, {
          mirror: xs,
          blockClass: cU,
          blockSelector: XU,
          maskTextClass: sU,
          maskTextSelector: hU,
          inlineStylesheet: DU,
          maskAllInputs: YU,
          maskTextFn: KU,
          maskInputFn: MU,
          slimDOM: NU,
          dataURLOptions: rU,
          recordCanvas: WU,
          inlineImages: PU,
          onSerialize: UU => {
            aH(UU, xs) && tU.addIframe(UU), EH(UU, xs) && QU.trackLinkElement(UU), XH(UU) && yU.addShadowRoot(Nd.shadowRoot(UU), document)
          },
          onIframeLoad: (UU, pU) => {
            tU.attachIframe(UU, pU), yU.observeAttachShadow(UU)
          },
          onStylesheetLoad: (UU, pU) => {
            QU.attachLinkElement(UU, pU)
          },
          keepIframeSrcFn: ZU
        });
        if (!pU) return console.warn("Failed to snapshot the document");
        Fs({
          type: MH.FullSnapshot,
          data: {
            node: pU,
            initialOffset: Qd(window)
          }
        }, UU), xH.forEach((UU => UU.unlock())), document.adoptedStyleSheets && document.adoptedStyleSheets.length > 0 && QU.adoptStyleSheets(document.adoptedStyleSheets, xs.getId(document))
      };
      try {
        const UU = [],
          pU = UU => {
            var pU;
            return ZH(wH)({
              mutationCb: iU,
              mousemoveCb: (UU, pU) => Fs({
                type: MH.IncrementalSnapshot,
                data: {
                  source: pU,
                  positions: UU
                }
              }),
              mouseInteractionCb: UU => Fs({
                type: MH.IncrementalSnapshot,
                data: {
                  source: KH.MouseInteraction,
                  ...UU
                }
              }),
              scrollCb: jU,
              viewportResizeCb: UU => Fs({
                type: MH.IncrementalSnapshot,
                data: {
                  source: KH.ViewportResize,
                  ...UU
                }
              }),
              inputCb: UU => Fs({
                type: MH.IncrementalSnapshot,
                data: {
                  source: KH.Input,
                  ...UU
                }
              }),
              mediaInteractionCb: UU => Fs({
                type: MH.IncrementalSnapshot,
                data: {
                  source: KH.MediaInteraction,
                  ...UU
                }
              }),
              styleSheetRuleCb: UU => Fs({
                type: MH.IncrementalSnapshot,
                data: {
                  source: KH.StyleSheetRule,
                  ...UU
                }
              }),
              styleDeclarationCb: UU => Fs({
                type: MH.IncrementalSnapshot,
                data: {
                  source: KH.StyleDeclaration,
                  ...UU
                }
              }),
              canvasMutationCb: eU,
              fontCb: UU => Fs({
                type: MH.IncrementalSnapshot,
                data: {
                  source: KH.Font,
                  ...UU
                }
              }),
              selectionCb: UU => {
                Fs({
                  type: MH.IncrementalSnapshot,
                  data: {
                    source: KH.Selection,
                    ...UU
                  }
                })
              },
              customElementCb: UU => {
                Fs({
                  type: MH.IncrementalSnapshot,
                  data: {
                    source: KH.CustomElement,
                    ...UU
                  }
                })
              },
              blockClass: cU,
              ignoreClass: dU,
              ignoreSelector: HU,
              maskTextClass: sU,
              maskTextSelector: hU,
              maskInputOptions: YU,
              inlineStylesheet: DU,
              sampling: CU,
              recordDOM: fU,
              recordCanvas: WU,
              inlineImages: PU,
              userTriggeredOnInput: RU,
              collectFonts: FU,
              doc: UU,
              maskInputFn: MU,
              maskTextFn: KU,
              keepIframeSrcFn: ZU,
              blockSelector: XU,
              slimDOMOptions: NU,
              dataURLOptions: rU,
              mirror: xs,
              iframeManager: tU,
              stylesheetManager: QU,
              shadowDomManager: yU,
              processedNodeManager: JU,
              canvasManager: Is,
              ignoreCSSAttributes: xU,
              plugins: (null == (pU = null == IU ? void 0 : IU.filter((UU => UU.observer))) ? void 0 : pU.map((UU => ({
                observer: UU.observer,
                options: UU.options,
                callback: pU => Fs({
                  type: MH.Plugin,
                  data: {
                    plugin: UU.name,
                    payload: pU
                  }
                })
              })))) || []
            }, VU)
          };
        tU.addLoadListener((aU => {
          try {
            UU.push(pU(aU.contentDocument))
          } catch (EU) {
            console.warn(EU)
          }
        }));
        const aU = () => {
          Ps(), UU.push(pU(document)), Zs = !0
        };
        return ["interactive", "complete"].includes(document.readyState) ? aU() : (UU.push(Ld("DOMContentLoaded", (() => {
          Fs({
            type: MH.DomContentLoaded,
            data: {}
          }), "DOMContentLoaded" === lU && aU()
        }))), UU.push(Ld("load", (() => {
          Fs({
            type: MH.Load,
            data: {}
          }), "load" === lU && aU()
        }), window))), () => {
          UU.forEach((UU => {
            try {
              UU()
            } catch (pU) {
              String(pU).toLowerCase().includes("cross-origin") || console.warn(pU)
            }
          })), JU.destroy(), Zs = !1, IH = void 0
        }
      } catch (oU) {
        console.warn(oU)
      }
    }

    function Bs() {
      let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window,
        pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : document;
      if ("scrollBehavior" in pU.documentElement.style && !0 !== UU.__forceSmoothScrollPolyfill__) return;
      const aU = UU.HTMLElement || UU.Element,
        EU = {
          scroll: UU.scroll || UU.scrollTo,
          scrollBy: UU.scrollBy,
          elementScroll: aU.prototype.scroll || HU,
          scrollIntoView: aU.prototype.scrollIntoView
        },
        cU = UU.performance && UU.performance.now ? UU.performance.now.bind(UU.performance) : Date.now;
      const XU = (dU = UU.navigator.userAgent, new RegExp(["MSIE ", "Trident/", "Edge/"].join("|")).test(dU) ? 1 : 0);
      var dU;

      function HU(UU, pU) {
        this.scrollLeft = UU, this.scrollTop = pU
      }

      function sU(UU) {
        if (null === UU || "object" !== typeof UU || void 0 === UU.behavior || "auto" === UU.behavior || "instant" === UU.behavior) return !0;
        if ("object" === typeof UU && "smooth" === UU.behavior) return !1;
        throw new TypeError("behavior member of ScrollOptions " + UU.behavior + " is not a valid value for enumeration ScrollBehavior.")
      }

      function hU(UU, pU) {
        return "Y" === pU ? UU.clientHeight + XU < UU.scrollHeight : "X" === pU ? UU.clientWidth + XU < UU.scrollWidth : void 0
      }

      function DU(pU, aU) {
        const EU = UU.getComputedStyle(pU, null)["overflow" + aU];
        return "auto" === EU || "scroll" === EU
      }

      function vU(UU) {
        const pU = hU(UU, "Y") && DU(UU, "Y"),
          aU = hU(UU, "X") && DU(UU, "X");
        return pU || aU
      }

      function AU(UU) {
        for (; UU !== pU.body && !1 === vU(UU);) UU = UU.parentNode || UU.host;
        return UU
      }

      function nU(pU) {
        let aU, EU, XU, dU = (cU() - pU.startTime) / 468;
        var HU;
        dU = dU > 1 ? 1 : dU, HU = dU, aU = .5 * (1 - Math.cos(Math.PI * HU)), EU = pU.startX + (pU.x - pU.startX) * aU, XU = pU.startY + (pU.y - pU.startY) * aU, pU.method.call(pU.scrollable, EU, XU), EU === pU.x && XU === pU.y || UU.requestAnimationFrame(nU.bind(UU, pU))
      }

      function MU(aU, XU, dU) {
        let sU, hU, DU, vU;
        const AU = cU();
        aU === pU.body ? (sU = UU, hU = UU.scrollX || UU.pageXOffset, DU = UU.scrollY || UU.pageYOffset, vU = EU.scroll) : (sU = aU, hU = aU.scrollLeft, DU = aU.scrollTop, vU = HU), nU({
          scrollable: sU,
          method: vU,
          startTime: AU,
          startX: hU,
          startY: DU,
          x: XU,
          y: dU
        })
      }
      UU.scroll = UU.scrollTo = function() {
        void 0 !== arguments[0] && (!0 !== sU(arguments[0]) ? MU.call(UU, pU.body, void 0 !== arguments[0].left ? ~~arguments[0].left : UU.scrollX || UU.pageXOffset, void 0 !== arguments[0].top ? ~~arguments[0].top : UU.scrollY || UU.pageYOffset) : EU.scroll.call(UU, void 0 !== arguments[0].left ? arguments[0].left : "object" !== typeof arguments[0] ? arguments[0] : UU.scrollX || UU.pageXOffset, void 0 !== arguments[0].top ? arguments[0].top : void 0 !== arguments[1] ? arguments[1] : UU.scrollY || UU.pageYOffset))
      }, UU.scrollBy = function() {
        void 0 !== arguments[0] && (sU(arguments[0]) ? EU.scrollBy.call(UU, void 0 !== arguments[0].left ? arguments[0].left : "object" !== typeof arguments[0] ? arguments[0] : 0, void 0 !== arguments[0].top ? arguments[0].top : void 0 !== arguments[1] ? arguments[1] : 0) : MU.call(UU, pU.body, ~~arguments[0].left + (UU.scrollX || UU.pageXOffset), ~~arguments[0].top + (UU.scrollY || UU.pageYOffset)))
      }, aU.prototype.scroll = aU.prototype.scrollTo = function() {
        if (void 0 === arguments[0]) return;
        if (!0 === sU(arguments[0])) {
          if ("number" === typeof arguments[0] && void 0 === arguments[1]) throw new SyntaxError("Value could not be converted");
          return void EU.elementScroll.call(this, void 0 !== arguments[0].left ? ~~arguments[0].left : "object" !== typeof arguments[0] ? ~~arguments[0] : this.scrollLeft, void 0 !== arguments[0].top ? ~~arguments[0].top : void 0 !== arguments[1] ? ~~arguments[1] : this.scrollTop)
        }
        const UU = arguments[0].left,
          pU = arguments[0].top;
        MU.call(this, this, "undefined" === typeof UU ? this.scrollLeft : ~~UU, "undefined" === typeof pU ? this.scrollTop : ~~pU)
      }, aU.prototype.scrollBy = function() {
        void 0 !== arguments[0] && (!0 !== sU(arguments[0]) ? this.scroll({
          left: ~~arguments[0].left + this.scrollLeft,
          top: ~~arguments[0].top + this.scrollTop,
          behavior: arguments[0].behavior
        }) : EU.elementScroll.call(this, void 0 !== arguments[0].left ? ~~arguments[0].left + this.scrollLeft : ~~arguments[0] + this.scrollLeft, void 0 !== arguments[0].top ? ~~arguments[0].top + this.scrollTop : ~~arguments[1] + this.scrollTop))
      }, aU.prototype.scrollIntoView = function() {
        if (!0 === sU(arguments[0])) return void EU.scrollIntoView.call(this, void 0 === arguments[0] || arguments[0]);
        const aU = AU(this),
          cU = aU.getBoundingClientRect(),
          XU = this.getBoundingClientRect();
        aU !== pU.body ? (MU.call(this, aU, aU.scrollLeft + XU.left - cU.left, aU.scrollTop + XU.top - cU.top), "fixed" !== UU.getComputedStyle(aU).position && UU.scrollBy({
          left: cU.left,
          top: cU.top,
          behavior: "smooth"
        })) : UU.scrollBy({
          left: XU.left,
          top: XU.top,
          behavior: "smooth"
        })
      }
    }
    zs.addCustomEvent = (UU, pU) => {
      if (!Zs) throw new Error("please add custom event after start recording");
      Fs({
        type: MH.Custom,
        data: {
          tag: UU,
          payload: pU
        }
      })
    }, zs.freezePage = () => {
      xH.forEach((UU => UU.freeze()))
    }, zs.takeFullSnapshot = UU => {
      if (!Zs) throw new Error("please take full snapshot after start recording");
      Ps(UU)
    }, zs.mirror = xs;
    class us {
      constructor() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
          pU = arguments.length > 1 ? arguments[1] : void 0;
        dU(this, "timeOffset", 0), dU(this, "speed"), dU(this, "actions"), dU(this, "raf", null), dU(this, "lastTimestamp"), this.actions = UU, this.speed = pU.speed
      }
      addAction(UU) {
        const pU = !0 === this.raf;
        if (!this.actions.length || this.actions[this.actions.length - 1].delay <= UU.delay) this.actions.push(UU);
        else {
          const pU = this.findActionIndex(UU);
          this.actions.splice(pU, 0, UU)
        }
        pU && (this.raf = requestAnimationFrame(this.rafCheck.bind(this)))
      }
      start() {
        this.timeOffset = 0, this.lastTimestamp = performance.now(), this.raf = requestAnimationFrame(this.rafCheck.bind(this))
      }
      updateLiveTime() {
        !0 === this.raf && this.rafCheck()
      }
      rafCheck() {
        const UU = performance.now();
        for (this.timeOffset += (UU - this.lastTimestamp) * this.speed, this.lastTimestamp = UU; this.actions.length;) {
          const UU = this.actions[0];
          if (!(this.timeOffset >= UU.delay)) break;
          this.actions.shift(), UU.doAction()
        }
        this.actions.length > 0 ? this.raf = requestAnimationFrame(this.rafCheck.bind(this)) : this.raf = !0
      }
      clear() {
        this.raf && (!0 !== this.raf && cancelAnimationFrame(this.raf), this.raf = null), this.actions.length = 0
      }
      setSpeed(UU) {
        this.speed = UU
      }
      isActive() {
        return null !== this.raf
      }
      findActionIndex(UU) {
        let pU = 0,
          aU = this.actions.length - 1;
        for (; pU <= aU;) {
          const EU = Math.floor((pU + aU) / 2);
          if (this.actions[EU].delay < UU.delay) pU = EU + 1;
          else {
            if (!(this.actions[EU].delay > UU.delay)) return EU + 1;
            aU = EU - 1
          }
        }
        return pU
      }
    }

    function Ys(UU, pU) {
      if (UU.type === MH.IncrementalSnapshot && UU.data.source === KH.MouseMove && UU.data.positions && UU.data.positions.length) {
        const aU = UU.data.positions[0].timeOffset,
          EU = UU.timestamp + aU;
        return UU.delay = EU - pU, EU - pU
      }
      return UU.delay = UU.timestamp - pU, UU.delay
    }

    function Ns(UU, pU) {
      var aU = "function" == typeof Symbol && UU[Symbol.iterator];
      if (!aU) return UU;
      var EU, cU, XU = aU.call(UU),
        dU = [];
      try {
        for (;
          (void 0 === pU || pU-- > 0) && !(EU = XU.next()).done;) dU.push(EU.value)
      } catch (HU) {
        cU = {
          error: HU
        }
      } finally {
        try {
          EU && !EU.done && (aU = XU.return) && aU.call(XU)
        } finally {
          if (cU) throw cU.error
        }
      }
      return dU
    }
    var Ls, Gs;
    (Gs = Ls || (Ls = {}))[Gs.NotStarted = 0] = "NotStarted", Gs[Gs.Running = 1] = "Running", Gs[Gs.Stopped = 2] = "Stopped";
    var Ss = {
      type: "xstate.init"
    };

    function es(UU) {
      return void 0 === UU ? [] : [].concat(UU)
    }

    function Qs(UU) {
      return {
        type: "xstate.assign",
        assignment: UU
      }
    }

    function ts(UU, pU) {
      return "string" == typeof(UU = "string" == typeof UU && pU && pU[UU] ? pU[UU] : UU) ? {
        type: UU
      } : "function" == typeof UU ? {
        type: UU.name,
        exec: UU
      } : UU
    }

    function ys(UU) {
      return function(pU) {
        return UU === pU
      }
    }

    function ks(UU) {
      return "string" == typeof UU ? {
        type: UU
      } : UU
    }

    function os(UU, pU) {
      return {
        value: UU,
        context: pU,
        actions: [],
        changed: !1,
        matches: ys(UU)
      }
    }

    function gs(UU, pU, aU) {
      var EU = pU,
        cU = !1;
      return [UU.filter((function(UU) {
        if ("xstate.assign" === UU.type) {
          cU = !0;
          var pU = Object.assign({}, EU);
          return "function" == typeof UU.assignment ? pU = UU.assignment(EU, aU) : Object.keys(UU.assignment).forEach((function(cU) {
            pU[cU] = "function" == typeof UU.assignment[cU] ? UU.assignment[cU](EU, aU) : UU.assignment[cU]
          })), EU = pU, !1
        }
        return !0
      })), EU, cU]
    }

    function ms(UU, pU) {
      void 0 === pU && (pU = {});
      var aU = Ns(gs(es(UU.states[UU.initial].entry).map((function(UU) {
          return ts(UU, pU.actions)
        })), UU.context, Ss), 2),
        EU = aU[0],
        cU = aU[1],
        XU = {
          config: UU,
          _options: pU,
          initialState: {
            value: UU.initial,
            actions: EU,
            context: cU,
            matches: ys(UU.initial)
          },
          transition: function(pU, aU) {
            var EU, cU, dU = "string" == typeof pU ? {
                value: pU,
                context: UU.context
              } : pU,
              HU = dU.value,
              sU = dU.context,
              hU = ks(aU),
              DU = UU.states[HU];
            if (DU.on) {
              var vU = es(DU.on[hU.type]);
              try {
                for (var AU = function(UU) {
                    var pU = "function" == typeof Symbol && Symbol.iterator,
                      aU = pU && UU[pU],
                      EU = 0;
                    if (aU) return aU.call(UU);
                    if (UU && "number" == typeof UU.length) return {
                      next: function() {
                        return UU && EU >= UU.length && (UU = void 0), {
                          value: UU && UU[EU++],
                          done: !UU
                        }
                      }
                    };
                    throw new TypeError(pU ? "Object is not iterable." : "Symbol.iterator is not defined.")
                  }(vU), nU = AU.next(); !nU.done; nU = AU.next()) {
                  var MU = nU.value;
                  if (void 0 === MU) return os(HU, sU);
                  var KU = "string" == typeof MU ? {
                      target: MU
                    } : MU,
                    VU = KU.target,
                    bU = KU.actions,
                    CU = void 0 === bU ? [] : bU,
                    rU = KU.cond,
                    TU = void 0 === rU ? function() {
                      return !0
                    } : rU,
                    fU = void 0 === VU,
                    WU = null != VU ? VU : HU,
                    qU = UU.states[WU];
                  if (TU(sU, hU)) {
                    var lU = Ns(gs((fU ? es(CU) : [].concat(DU.exit, CU, qU.entry).filter((function(UU) {
                        return UU
                      }))).map((function(UU) {
                        return ts(UU, XU._options.actions)
                      })), sU, hU), 3),
                      RU = lU[0],
                      FU = lU[1],
                      PU = lU[2],
                      IU = null != VU ? VU : HU;
                    return {
                      value: IU,
                      context: FU,
                      actions: RU,
                      changed: VU !== HU || RU.length > 0 || PU,
                      matches: ys(IU)
                    }
                  }
                }
              } catch (Gs) {
                EU = {
                  error: Gs
                }
              } finally {
                try {
                  nU && !nU.done && (cU = AU.return) && cU.call(AU)
                } finally {
                  if (EU) throw EU.error
                }
              }
            }
            return os(HU, sU)
          }
        };
      return XU
    }
    var ws = function(UU, pU) {
      return UU.actions.forEach((function(aU) {
        var EU = aU.exec;
        return EU && EU(UU.context, pU)
      }))
    };

    function Os(UU) {
      var pU = UU.initialState,
        aU = Ls.NotStarted,
        EU = new Set,
        cU = {
          _machine: UU,
          send: function(cU) {
            aU === Ls.Running && (pU = UU.transition(pU, cU), ws(pU, ks(cU)), EU.forEach((function(UU) {
              return UU(pU)
            })))
          },
          subscribe: function(UU) {
            return EU.add(UU), UU(pU), {
              unsubscribe: function() {
                return EU.delete(UU)
              }
            }
          },
          start: function(EU) {
            if (EU) {
              var XU = "object" == typeof EU ? EU : {
                context: UU.config.context,
                value: EU
              };
              pU = {
                value: XU.value,
                actions: [],
                context: XU.context,
                matches: ys(XU.value)
              }
            }
            return aU = Ls.Running, ws(pU, Ss), cU
          },
          stop: function() {
            return aU = Ls.Stopped, EU.clear(), cU
          },
          get state() {
            return pU
          },
          get status() {
            return aU
          }
        };
      return cU
    }

    function Uh(UU, pU) {
      for (let aU = UU.length - 1; aU >= 0; aU--) {
        const EU = UU[aU];
        if (EU.type === MH.Meta && EU.timestamp <= pU) return UU.slice(aU)
      }
      return UU
    }

    function ph(UU, pU) {
      let {
        getCastFn: aU,
        applyEventsSynchronously: EU,
        emitter: cU
      } = pU;
      return Os(ms({
        id: "player",
        context: UU,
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
          castEvent: Qs({
            lastPlayedEvent: (UU, pU) => "CAST_EVENT" === pU.type ? pU.payload.event : UU.lastPlayedEvent
          }),
          recordTimeOffset: Qs(((UU, pU) => {
            let aU = UU.timeOffset;
            return "payload" in pU && "timeOffset" in pU.payload && (aU = pU.payload.timeOffset), {
              ...UU,
              timeOffset: aU,
              baselineTime: UU.events[0].timestamp + aU
            }
          })),
          play(UU) {
            var pU;
            const {
              timer: XU,
              events: dU,
              baselineTime: HU,
              lastPlayedEvent: sU
            } = UU;
            XU.clear();
            for (const aU of dU) Ys(aU, HU);
            const hU = Uh(dU, HU);
            let DU = null == sU ? void 0 : sU.timestamp;
            (null == sU ? void 0 : sU.type) === MH.IncrementalSnapshot && sU.data.source === KH.MouseMove && (DU = sU.timestamp + (null == (pU = sU.data.positions[0]) ? void 0 : pU.timeOffset)), HU < (DU || 0) && cU.emit(TH.PlayBack);
            const vU = new Array;
            for (const EU of hU)
              if (!(DU && DU < HU && (EU.timestamp <= DU || EU === sU)))
                if (EU.timestamp < HU) vU.push(EU);
                else {
                  const UU = aU(EU, !1);
                  XU.addAction({
                    doAction: () => {
                      UU()
                    },
                    delay: EU.delay
                  })
                } EU(vU), cU.emit(TH.Flush), XU.start()
          },
          pause(UU) {
            UU.timer.clear()
          },
          resetLastPlayedEvent: Qs((UU => ({
            ...UU,
            lastPlayedEvent: null
          }))),
          startLive: Qs({
            baselineTime: (UU, pU) => (UU.timer.start(), "TO_LIVE" === pU.type && pU.payload.baselineTime ? pU.payload.baselineTime : Date.now())
          }),
          addEvent: Qs(((UU, pU) => {
            const {
              baselineTime: EU,
              timer: cU,
              events: XU
            } = UU;
            if ("ADD_EVENT" === pU.type) {
              const {
                event: UU
              } = pU.payload;
              Ys(UU, EU);
              let dU = XU.length - 1;
              if (!XU[dU] || XU[dU].timestamp <= UU.timestamp) XU.push(UU);
              else {
                let pU = -1,
                  aU = 0;
                for (; aU <= dU;) {
                  const pU = Math.floor((aU + dU) / 2);
                  XU[pU].timestamp <= UU.timestamp ? aU = pU + 1 : dU = pU - 1
                } - 1 === pU && (pU = aU), XU.splice(pU, 0, UU)
              }
              const HU = UU.timestamp < EU,
                sU = aU(UU, HU);
              HU ? sU() : cU.isActive() && cU.addAction({
                doAction: () => {
                  sU()
                },
                delay: UU.delay
              })
            }
            return {
              ...UU,
              events: XU
            }
          }))
        }
      }))
    }
    const ah = new Map;

    function Eh(UU, pU) {
      let aU = ah.get(UU);
      return aU || (aU = new Map, ah.set(UU, aU)), aU.has(pU) || aU.set(pU, []), aU.get(pU)
    }

    function ch(UU, pU, aU) {
      return async EU => {
        if (EU && "object" === typeof EU && "rr_type" in EU) {
          if (aU && (aU.isUnchanged = !1), "ImageBitmap" === EU.rr_type && "args" in EU) {
            const cU = await ch(UU, pU, aU)(EU.args);
            return await createImageBitmap.apply(null, cU)
          }
          if ("index" in EU) {
            if (aU || null === pU) return EU;
            const {
              rr_type: UU,
              index: cU
            } = EU;
            return Eh(pU, UU)[cU]
          }
          if ("args" in EU) {
            const {
              rr_type: cU,
              args: XU
            } = EU;
            return new(0, window[cU])(...await Promise.all(XU.map(ch(UU, pU, aU))))
          }
          if ("base64" in EU) return ss(EU.base64);
          if ("src" in EU) {
            const pU = UU.get(EU.src);
            if (pU) return pU;
            {
              const pU = new Image;
              return pU.src = EU.src, UU.set(EU.src, pU), pU
            }
          }
          if ("data" in EU && "Blob" === EU.rr_type) {
            const cU = await Promise.all(EU.data.map(ch(UU, pU, aU)));
            return new Blob(cU, {
              type: EU.type
            })
          }
        } else if (Array.isArray(EU)) {
          return await Promise.all(EU.map(ch(UU, pU, aU)))
        }
        return EU
      }
    }

    function Xh(UU, pU) {
      try {
        return pU === CH.WebGL ? UU.getContext("webgl") || UU.getContext("experimental-webgl") : UU.getContext("webgl2")
      } catch (aU) {
        return null
      }
    }
    const dh = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject"];

    function Hh(UU, pU) {
      if (!(null == pU ? void 0 : pU.constructor)) return;
      const {
        name: aU
      } = pU.constructor;
      if (!dh.includes(aU)) return;
      const EU = Eh(UU, aU);
      EU.includes(pU) || EU.push(pU)
    }
    async function sh(UU) {
      let {
        mutation: pU,
        target: aU,
        type: EU,
        imageMap: cU,
        errorHandler: XU
      } = UU;
      try {
        const UU = Xh(aU, EU);
        if (!UU) return;
        if (pU.setter) return void(UU[pU.property] = pU.args[0]);
        const XU = UU[pU.property],
          dU = await Promise.all(pU.args.map(ch(cU, UU)));
        Hh(UU, XU.apply(UU, dU))
      } catch (dU) {
        XU(pU, dU)
      }
    }
    async function hh(UU) {
      let {
        event: pU,
        mutations: aU,
        target: EU,
        imageMap: cU,
        errorHandler: XU
      } = UU;
      const dU = EU.getContext("2d");
      if (!dU) return void XU(aU[0], new Error("Canvas context is null"));
      const HU = aU.map((async UU => Promise.all(UU.args.map(ch(cU, dU)))));
      (await Promise.all(HU)).forEach(((UU, EU) => {
        const HU = aU[EU];
        try {
          if (HU.setter) return void(dU[HU.property] = HU.args[0]);
          const aU = dU[HU.property];
          "drawImage" === HU.property && "string" === typeof HU.args[0] ? (cU.get(pU), aU.apply(dU, HU.args)) : aU.apply(dU, UU)
        } catch (sU) {
          XU(HU, sU)
        }
      }))
    }
    async function Dh(UU) {
      let {
        event: pU,
        mutation: aU,
        target: EU,
        imageMap: cU,
        canvasEventMap: XU,
        errorHandler: dU
      } = UU;
      try {
        const UU = XU.get(pU) || aU,
          HU = "commands" in UU ? UU.commands : [UU];
        if ([CH.WebGL, CH.WebGL2].includes(aU.type)) {
          for (let UU = 0; UU < HU.length; UU++) {
            const pU = HU[UU];
            await sh({
              mutation: pU,
              type: aU.type,
              target: EU,
              imageMap: cU,
              errorHandler: dU
            })
          }
          return
        }
        await hh({
          event: pU,
          mutations: HU,
          target: EU,
          imageMap: cU,
          errorHandler: dU
        })
      } catch (HU) {
        dU(aU, HU)
      }
    }
    class vh {
      constructor(UU) {
        dU(this, "mediaMap", new Map), dU(this, "warn"), dU(this, "service"), dU(this, "speedService"), dU(this, "emitter"), dU(this, "getCurrentTime"), dU(this, "metadataCallbackMap", new Map), this.warn = UU.warn, this.service = UU.service, this.speedService = UU.speedService, this.emitter = UU.emitter, this.getCurrentTime = UU.getCurrentTime, this.emitter.on(TH.Start, this.start.bind(this)), this.emitter.on(TH.SkipStart, this.start.bind(this)), this.emitter.on(TH.Pause, this.pause.bind(this)), this.emitter.on(TH.Finish, this.pause.bind(this)), this.speedService.subscribe((() => {
          this.syncAllMediaElements()
        }))
      }
      syncAllMediaElements() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          pause: !1
        };
        this.mediaMap.forEach(((pU, aU) => {
          this.syncTargetWithState(aU), UU.pause && aU.pause()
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
      seekTo(UU) {
        let {
          time: pU,
          target: aU,
          mediaState: EU
        } = UU;
        if (EU.isPlaying) {
          const UU = (pU - EU.lastInteractionTimeOffset) / 1e3 * EU.playbackRate,
            cU = "duration" in aU && aU.duration;
          if (Number.isNaN(cU)) return void this.waitForMetadata(aU);
          let XU = EU.currentTimeAtLastInteraction + UU;
          aU.loop && !1 !== cU && (XU %= cU), aU.currentTime = XU
        } else aU.pause(), aU.currentTime = EU.currentTimeAtLastInteraction
      }
      waitForMetadata(UU) {
        if (this.metadataCallbackMap.has(UU)) return;
        if (!("addEventListener" in UU)) return;
        const pU = () => {
          this.metadataCallbackMap.delete(UU);
          const pU = this.mediaMap.get(UU);
          pU && this.seekTo({
            time: this.getCurrentTime(),
            target: UU,
            mediaState: pU
          })
        };
        this.metadataCallbackMap.set(UU, pU), UU.addEventListener("loadedmetadata", pU, {
          once: !0
        })
      }
      getMediaStateFromMutation(UU) {
        let {
          target: pU,
          timeOffset: aU,
          mutation: EU
        } = UU;
        const cU = this.mediaMap.get(pU),
          {
            type: XU,
            playbackRate: dU,
            currentTime: HU,
            muted: sU,
            volume: hU,
            loop: DU
          } = EU;
        return {
          isPlaying: XU === rH.Play || XU !== rH.Pause && ((null == cU ? void 0 : cU.isPlaying) || null !== pU.getAttribute("autoplay")),
          currentTimeAtLastInteraction: HU ?? (null == cU ? void 0 : cU.currentTimeAtLastInteraction) ?? 0,
          lastInteractionTimeOffset: aU,
          playbackRate: dU ?? (null == cU ? void 0 : cU.playbackRate) ?? 1,
          volume: hU ?? (null == cU ? void 0 : cU.volume) ?? 1,
          muted: sU ?? (null == cU ? void 0 : cU.muted) ?? null === pU.getAttribute("muted"),
          loop: DU ?? (null == cU ? void 0 : cU.loop) ?? null === pU.getAttribute("loop")
        }
      }
      syncTargetWithState(UU) {
        const pU = this.mediaMap.get(UU);
        if (!pU) return;
        const {
          muted: aU,
          loop: EU,
          volume: cU,
          isPlaying: XU
        } = pU, dU = this.service.state.matches("paused"), HU = pU.playbackRate * this.speedService.state.context.timer.speed;
        try {
          this.seekTo({
            time: this.getCurrentTime(),
            target: UU,
            mediaState: pU
          }), UU.volume !== cU && (UU.volume = cU), UU.muted = aU, UU.loop = EU, UU.playbackRate !== HU && (UU.playbackRate = HU), XU && !dU ? UU.play() : UU.pause()
        } catch (sU) {
          this.warn(`Failed to replay media interactions: ${sU.message||sU}`)
        }
      }
      addMediaElements(UU, pU, aU) {
        if (!["AUDIO", "VIDEO"].includes(UU.nodeName)) return;
        const EU = UU,
          cU = aU.getMeta(EU);
        if (!cU || !("attributes" in cU)) return;
        const XU = this.service.state.matches("paused"),
          dU = cU.attributes;
        let HU = !1;
        HU = dU.rr_mediaState ? "played" === dU.rr_mediaState : null !== EU.getAttribute("autoplay"), HU && XU && EU.pause();
        let sU = 1;
        "number" === typeof dU.rr_mediaPlaybackRate && (sU = dU.rr_mediaPlaybackRate);
        let hU = !1;
        hU = "boolean" === typeof dU.rr_mediaMuted ? dU.rr_mediaMuted : null !== EU.getAttribute("muted");
        let DU = !1;
        DU = "boolean" === typeof dU.rr_mediaLoop ? dU.rr_mediaLoop : null !== EU.getAttribute("loop");
        let vU = 1;
        "number" === typeof dU.rr_mediaVolume && (vU = dU.rr_mediaVolume);
        let AU = 0;
        "number" === typeof dU.rr_mediaCurrentTime && (AU = dU.rr_mediaCurrentTime), this.mediaMap.set(EU, {
          isPlaying: HU,
          currentTimeAtLastInteraction: AU,
          lastInteractionTimeOffset: pU,
          playbackRate: sU,
          volume: vU,
          muted: hU,
          loop: DU
        }), this.syncTargetWithState(EU)
      }
      mediaMutation(UU) {
        let {
          target: pU,
          timeOffset: aU,
          mutation: EU
        } = UU;
        this.mediaMap.set(pU, this.getMediaStateFromMutation({
          target: pU,
          timeOffset: aU,
          mutation: EU
        })), this.syncTargetWithState(pU)
      }
      isSupportedMediaElement(UU) {
        return ["AUDIO", "VIDEO"].includes(UU.nodeName)
      }
      reset() {
        this.mediaMap.clear()
      }
    }

    function Ah(UU, pU) {
      if ("DIALOG" !== UU.nodeName || UU instanceof YX) return;
      const aU = UU,
        EU = aU.open,
        cU = EU && aU.matches("dialog:modal"),
        XU = aU.getAttribute("rr_open_mode"),
        dU = "string" === typeof(null == pU ? void 0 : pU.attributes.open) || "string" === typeof aU.getAttribute("open"),
        HU = "modal" === XU;
      EU && !(cU && "non-modal" === XU || !cU && HU) || (aU.isConnected ? (EU && aU.close(), dU && (HU ? aU.showModal() : aU.show())) : console.warn("dialog is not attached to the dom", aU))
    }

    function nh(UU, pU) {
      if ("DIALOG" !== UU.nodeName || UU instanceof YX) return;
      const aU = UU;
      aU.isConnected ? null === pU.attributes.open && (aU.removeAttribute("open"), aU.removeAttribute("rr_open_mode")) : console.warn("dialog is not attached to the dom", aU)
    }
    const Mh = function(UU) {
        return {
          all: UU = UU || new Map,
          on: function(pU, aU) {
            var EU = UU.get(pU);
            EU ? EU.push(aU) : UU.set(pU, [aU])
          },
          off: function(pU, aU) {
            var EU = UU.get(pU);
            EU && (aU ? EU.splice(EU.indexOf(aU) >>> 0, 1) : UU.set(pU, []))
          },
          emit: function(pU, aU) {
            var EU = UU.get(pU);
            EU && EU.slice().map((function(UU) {
              UU(aU)
            })), (EU = UU.get("*")) && EU.slice().map((function(UU) {
              UU(pU, aU)
            }))
          }
        }
      },
      Kh = "[replayer]",
      Vh = {
        duration: 500,
        lineCap: "round",
        lineWidth: 3,
        strokeStyle: "red"
      };

    function bh(UU) {
      return UU.type == MH.IncrementalSnapshot && (UU.data.source == KH.TouchMove || UU.data.source == KH.MouseInteraction && UU.data.type == VH.TouchStart)
    }
    class Ch {
      constructor(UU, pU) {
        var aU = this;
        if (dU(this, "wrapper"), dU(this, "iframe"), dU(this, "UNSAFE_replayCanvas", !1), dU(this, "service"), dU(this, "speedService"), dU(this, "config"), dU(this, "usingVirtualDom", !1), dU(this, "virtualDom", new sd), dU(this, "mouse"), dU(this, "mouseTail", null), dU(this, "tailPositions", []), dU(this, "emitter", Mh()), dU(this, "nextUserInteractionEvent"), dU(this, "legacy_missingNodeRetryMap", {}), dU(this, "cache", TE()), dU(this, "imageMap", new Map), dU(this, "canvasEventMap", new Map), dU(this, "mirror", BU()), dU(this, "styleMirror", new hH), dU(this, "mediaManager"), dU(this, "firstFullSnapshot", null), dU(this, "newDocumentQueue", []), dU(this, "mousePos", null), dU(this, "touchActive", null), dU(this, "lastMouseDownEvent", null), dU(this, "lastHoveredRootNode"), dU(this, "lastSelectionData", null), dU(this, "constructedStyleMutations", []), dU(this, "adoptedStyleSheets", []), dU(this, "handleResize", (UU => {
            this.iframe.style.display = "inherit";
            for (const pU of [this.mouseTail, this.iframe]) pU && (pU.setAttribute("width", String(UU.width)), pU.setAttribute("height", String(UU.height)))
          })), dU(this, "applyEventsSynchronously", (UU => {
            for (const pU of UU) {
              switch (pU.type) {
                case MH.DomContentLoaded:
                case MH.Load:
                  continue;
                case MH.FullSnapshot:
                case MH.Meta:
                case MH.Plugin:
                case MH.IncrementalSnapshot:
              }
              this.getCastFn(pU, !0)()
            }
          })), dU(this, "getCastFn", (function(UU) {
            let pU, EU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            switch (UU.type) {
              case MH.DomContentLoaded:
              case MH.Load:
                break;
              case MH.Custom:
                pU = () => {
                  aU.emitter.emit(TH.CustomEvent, UU)
                };
                break;
              case MH.Meta:
                pU = () => aU.emitter.emit(TH.Resize, {
                  width: UU.data.width,
                  height: UU.data.height
                });
                break;
              case MH.FullSnapshot:
                pU = () => {
                  var pU;
                  if (aU.firstFullSnapshot) {
                    if (aU.firstFullSnapshot === UU) return void(aU.firstFullSnapshot = !0)
                  } else aU.firstFullSnapshot = !0;
                  aU.mediaManager.reset(), aU.styleMirror.reset(), aU.rebuildFullSnapshot(UU, EU), null == (pU = aU.iframe.contentWindow) || pU.scrollTo(UU.data.initialOffset)
                };
                break;
              case MH.IncrementalSnapshot:
                pU = () => {
                  if (aU.applyIncremental(UU, EU), !EU && (UU === aU.nextUserInteractionEvent && (aU.nextUserInteractionEvent = null, aU.backToNormal()), aU.config.skipInactive && !aU.nextUserInteractionEvent)) {
                    for (const pU of aU.service.state.context.events)
                      if (!(pU.timestamp <= UU.timestamp) && aU.isUserInteraction(pU)) {
                        pU.delay - UU.delay > aU.config.inactivePeriodThreshold * aU.speedService.state.context.timer.speed && (aU.nextUserInteractionEvent = pU);
                        break
                      } if (aU.nextUserInteractionEvent) {
                      const pU = aU.nextUserInteractionEvent.delay - UU.delay,
                        EU = {
                          speed: Math.min(Math.round(pU / 5e3), aU.config.maxSpeed)
                        };
                      aU.speedService.send({
                        type: "FAST_FORWARD",
                        payload: EU
                      }), aU.emitter.emit(TH.SkipStart, EU)
                    }
                  }
                }
            }
            return () => {
              pU && pU();
              for (const pU of aU.config.plugins || []) pU.handler && pU.handler(UU, EU, {
                replayer: aU
              });
              aU.service.send({
                type: "CAST_EVENT",
                payload: {
                  event: UU
                }
              });
              const cU = aU.service.state.context.events.length - 1;
              if (!aU.config.liveMode && UU === aU.service.state.context.events[cU]) {
                const pU = () => {
                  cU < aU.service.state.context.events.length - 1 || (aU.backToNormal(), aU.service.send("END"), aU.emitter.emit(TH.Finish))
                };
                let EU = 50;
                UU.type === MH.IncrementalSnapshot && UU.data.source === KH.MouseMove && UU.data.positions.length && (EU += Math.max(0, -UU.data.positions[0].timeOffset)), setTimeout(pU, EU)
              }
              aU.emitter.emit(TH.EventCast, UU)
            }
          })), !(null == pU ? void 0 : pU.liveMode) && UU.length < 2) throw new Error("Replayer need at least 2 events.");
        const EU = {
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
          mouseTail: Vh,
          useVirtualDom: !0,
          logger: console
        };
        this.config = Object.assign({}, EU, pU), this.handleResize = this.handleResize.bind(this), this.getCastFn = this.getCastFn.bind(this), this.applyEventsSynchronously = this.applyEventsSynchronously.bind(this), this.emitter.on(TH.Resize, this.handleResize), this.setupDom();
        for (const dU of this.config.plugins || []) dU.getMirror && dU.getMirror({
          nodeMirror: this.mirror
        });
        this.emitter.on(TH.Flush, (() => {
          if (this.usingVirtualDom) {
            const aU = {
              mirror: this.mirror,
              applyCanvas: (UU, pU, aU) => {
                Dh({
                  event: UU,
                  mutation: pU,
                  target: aU,
                  imageMap: this.imageMap,
                  canvasEventMap: this.canvasEventMap,
                  errorHandler: this.warnCanvasMutationFailed.bind(this)
                })
              },
              applyInput: this.applyInput.bind(this),
              applyScroll: this.applyScroll.bind(this),
              applyStyleSheetMutation: (UU, pU) => {
                UU.source === KH.StyleSheetRule ? this.applyStyleSheetRule(UU, pU) : UU.source === KH.StyleDeclaration && this.applyStyleDeclaration(UU, pU)
              },
              afterAppend: (UU, pU) => {
                for (const aU of this.config.plugins || []) aU.onBuild && aU.onBuild(UU, {
                  id: pU,
                  replayer: this
                })
              }
            };
            if (this.iframe.contentDocument) try {
              OX(this.iframe.contentDocument, this.virtualDom, aU, this.virtualDom.mirror)
            } catch (UU) {
              this.warn(UU)
            }
            if (this.virtualDom.destroyTree(), this.usingVirtualDom = !1, Object.keys(this.legacy_missingNodeRetryMap).length)
              for (const UU in this.legacy_missingNodeRetryMap) try {
                const pU = this.legacy_missingNodeRetryMap[UU],
                  EU = Xd(pU.node, this.mirror, this.virtualDom.mirror);
                OX(EU, pU.node, aU, this.virtualDom.mirror), pU.node = EU
              } catch (pU) {
                this.warn(pU)
              }
            this.constructedStyleMutations.forEach((UU => {
              this.applyStyleSheetMutation(UU)
            })), this.constructedStyleMutations = [], this.adoptedStyleSheets.forEach((UU => {
              this.applyAdoptedStyleSheet(UU)
            })), this.adoptedStyleSheets = []
          }
          if (this.mousePos && (this.moveAndHover(this.mousePos.x, this.mousePos.y, this.mousePos.id, !0, this.mousePos.debugData), this.mousePos = null), !0 === this.touchActive ? this.mouse.classList.add("touch-active") : !1 === this.touchActive && this.mouse.classList.remove("touch-active"), this.touchActive = null, this.lastMouseDownEvent) {
            const [UU, pU] = this.lastMouseDownEvent;
            UU.dispatchEvent(pU)
          }
          this.lastMouseDownEvent = null, this.lastSelectionData && (this.applySelection(this.lastSelectionData), this.lastSelectionData = null)
        })), this.emitter.on(TH.PlayBack, (() => {
          this.firstFullSnapshot = null, this.mirror.reset(), this.styleMirror.reset(), this.mediaManager.reset()
        }));
        const cU = new us([], {
          speed: this.config.speed
        });
        this.service = ph({
          events: UU.map((UU => pU && pU.unpackFn ? pU.unpackFn(UU) : UU)).sort(((UU, pU) => UU.timestamp - pU.timestamp)),
          timer: cU,
          timeOffset: 0,
          baselineTime: 0,
          lastPlayedEvent: null
        }, {
          getCastFn: this.getCastFn,
          applyEventsSynchronously: this.applyEventsSynchronously,
          emitter: this.emitter
        }), this.service.start(), this.service.subscribe((UU => {
          this.emitter.emit(TH.StateChange, {
            player: UU
          })
        })), this.speedService = Os(ms({
          id: "speed",
          context: {
            normalSpeed: -1,
            timer: cU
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
            setSpeed: (UU, pU) => {
              "payload" in pU && UU.timer.setSpeed(pU.payload.speed)
            },
            recordSpeed: Qs({
              normalSpeed: UU => UU.timer.speed
            }),
            restoreSpeed: UU => {
              UU.timer.setSpeed(UU.normalSpeed)
            }
          }
        })), this.speedService.start(), this.speedService.subscribe((UU => {
          this.emitter.emit(TH.StateChange, {
            speed: UU
          })
        })), this.mediaManager = new vh({
          warn: this.warn.bind(this),
          service: this.service,
          speedService: this.speedService,
          emitter: this.emitter,
          getCurrentTime: this.getCurrentTime.bind(this)
        });
        const XU = this.service.state.context.events.find((UU => UU.type === MH.Meta)),
          HU = this.service.state.context.events.find((UU => UU.type === MH.FullSnapshot));
        if (XU) {
          const {
            width: UU,
            height: pU
          } = XU.data;
          setTimeout((() => {
            this.emitter.emit(TH.Resize, {
              width: UU,
              height: pU
            })
          }), 0)
        }
        HU && setTimeout((() => {
          var UU;
          this.firstFullSnapshot || (this.firstFullSnapshot = HU, this.rebuildFullSnapshot(HU), null == (UU = this.iframe.contentWindow) || UU.scrollTo(HU.data.initialOffset))
        }), 1), this.service.state.context.events.find(bh) && this.mouse.classList.add("touch-device")
      }
      get timer() {
        return this.service.state.context.timer
      }
      on(UU, pU) {
        return this.emitter.on(UU, pU), this
      }
      off(UU, pU) {
        return this.emitter.off(UU, pU), this
      }
      setConfig(UU) {
        Object.keys(UU).forEach((pU => {
          UU[pU], this.config[pU] = UU[pU]
        })), this.config.skipInactive || this.backToNormal(), "undefined" !== typeof UU.speed && this.speedService.send({
          type: "SET_SPEED",
          payload: {
            speed: UU.speed
          }
        }), "undefined" !== typeof UU.mouseTail && (!1 === UU.mouseTail ? this.mouseTail && (this.mouseTail.style.display = "none") : (this.mouseTail || (this.mouseTail = document.createElement("canvas"), this.mouseTail.width = Number.parseFloat(this.iframe.width), this.mouseTail.height = Number.parseFloat(this.iframe.height), this.mouseTail.classList.add("replayer-mouse-tail"), this.wrapper.insertBefore(this.mouseTail, this.iframe)), this.mouseTail.style.display = "inherit"))
      }
      getMetaData() {
        const UU = this.service.state.context.events[0],
          pU = this.service.state.context.events[this.service.state.context.events.length - 1];
        return {
          startTime: UU.timestamp,
          endTime: pU.timestamp,
          totalTime: pU.timestamp - UU.timestamp
        }
      }
      getCurrentTime() {
        return this.config.liveMode && this.timer.updateLiveTime(), this.timer.timeOffset + this.getTimeOffset()
      }
      getTimeOffset() {
        const {
          baselineTime: UU,
          events: pU
        } = this.service.state.context;
        return UU - pU[0].timestamp
      }
      getMirror() {
        return this.mirror
      }
      play() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        var pU, aU;
        this.service.state.matches("paused") || this.service.send({
          type: "PAUSE"
        }), this.service.send({
          type: "PLAY",
          payload: {
            timeOffset: UU
          }
        }), null == (aU = null == (pU = this.iframe.contentDocument) ? void 0 : pU.getElementsByTagName("html")[0]) || aU.classList.remove("rrweb-paused"), this.emitter.emit(TH.Start)
      }
      pause(UU) {
        var pU, aU;
        void 0 === UU && this.service.state.matches("playing") && this.service.send({
          type: "PAUSE"
        }), "number" === typeof UU && (this.play(UU), this.service.send({
          type: "PAUSE"
        })), null == (aU = null == (pU = this.iframe.contentDocument) ? void 0 : pU.getElementsByTagName("html")[0]) || aU.classList.add("rrweb-paused"), this.emitter.emit(TH.Pause)
      }
      resume() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        this.warn("The 'resume' was deprecated in 1.0. Please use 'play' method which has the same interface."), this.play(UU), this.emitter.emit(TH.Resume)
      }
      destroy() {
        this.pause(), this.mirror.reset(), this.styleMirror.reset(), this.mediaManager.reset(), this.config.root.removeChild(this.wrapper), this.emitter.emit(TH.Destroy)
      }
      startLive(UU) {
        this.service.send({
          type: "TO_LIVE",
          payload: {
            baselineTime: UU
          }
        })
      }
      addEvent(UU) {
        const pU = this.config.unpackFn ? this.config.unpackFn(UU) : UU;
        bh(pU) && this.mouse.classList.add("touch-device"), Promise.resolve().then((() => this.service.send({
          type: "ADD_EVENT",
          payload: {
            event: pU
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
        this.cache = TE()
      }
      setupDom() {
        this.wrapper = document.createElement("div"), this.wrapper.classList.add("replayer-wrapper"), this.config.root.appendChild(this.wrapper), this.mouse = document.createElement("div"), this.mouse.classList.add("replayer-mouse"), this.wrapper.appendChild(this.mouse), !1 !== this.config.mouseTail && (this.mouseTail = document.createElement("canvas"), this.mouseTail.classList.add("replayer-mouse-tail"), this.mouseTail.style.display = "inherit", this.wrapper.appendChild(this.mouseTail)), this.config.UNSAFE_replayCanvas ? (this.iframe = document.createElement("iframe"), this.iframe.setAttribute("sandbox", "allow-same-origin allow-scripts"), this.wrapper.appendChild(this.iframe), this.UNSAFE_replayCanvas = !0) : (this.iframe = BE({
          root: this.wrapper
        }), this.UNSAFE_replayCanvas = !1), this.iframe.style.display = "none", this.disableInteract(), this.iframe.contentWindow && this.iframe.contentDocument && (Bs(this.iframe.contentWindow, this.iframe.contentDocument), Od(this.iframe.contentWindow))
      }
      rebuildFullSnapshot(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (!this.iframe.contentDocument) return this.warn("Looks like your replayer has been destroyed.");
        Object.keys(this.legacy_missingNodeRetryMap).length && this.warn("Found unresolved missing node map", this.legacy_missingNodeRetryMap), this.legacy_missingNodeRetryMap = {};
        const aU = [],
          EU = new Set,
          cU = (pU, cU) => {
            if ("DIALOG" === pU.nodeName && EU.add(pU), this.collectIframeAndAttachDocument(aU, pU), this.mediaManager.isSupportedMediaElement(pU)) {
              const {
                events: aU
              } = this.service.state.context;
              this.mediaManager.addMediaElements(pU, UU.timestamp - aU[0].timestamp, this.mirror)
            }
            for (const UU of this.config.plugins || []) UU.onBuild && UU.onBuild(pU, {
              id: cU,
              replayer: this
            })
          };
        this.usingVirtualDom && (this.virtualDom.destroyTree(), this.usingVirtualDom = !1), this.mirror.reset(), zE(UU.data.node, {
          doc: this.iframe.contentDocument,
          afterAppend: cU,
          cache: this.cache,
          mirror: this.mirror,
          UNSAFE_allowUnprotectedRebuild: this.UNSAFE_replayCanvas
        }), cU(this.iframe.contentDocument, UU.data.node.id);
        for (const {
            mutationInQueue: HU,
            builtNode: sU
          }
          of aU) this.attachDocumentToIframe(HU, sU), this.newDocumentQueue = this.newDocumentQueue.filter((UU => UU !== HU));
        const {
          documentElement: XU,
          head: dU
        } = this.iframe.contentDocument;
        this.insertStyleRules(XU, dU), EU.forEach((UU => Ah(UU))), this.service.state.matches("playing") || this.iframe.contentDocument.getElementsByTagName("html")[0].classList.add("rrweb-paused"), this.emitter.emit(TH.FullsnapshotRebuilded, UU), pU || this.waitForStylesheetLoad(), this.config.UNSAFE_replayCanvas && this.preloadAllImages()
      }
      insertStyleRules(UU, pU) {
        var aU;
        const EU = (cU = this.config.blockClass, [`.${cU} { background: currentColor }`, "noscript { display: none !important; }"]).concat(this.config.insertStyleRules);
        var cU;
        if (this.config.pauseAnimation && EU.push("html.rrweb-paused *, html.rrweb-paused *:before, html.rrweb-paused *:after { animation-play-state: paused !important; }"), EU.length)
          if (this.usingVirtualDom) {
            const aU = this.virtualDom.createElement("style");
            this.virtualDom.mirror.add(aU, Wd(aU, this.virtualDom.unserializedId)), UU.insertBefore(aU, pU), aU.rules.push({
              source: KH.StyleSheetRule,
              adds: EU.map(((UU, pU) => ({
                rule: UU,
                index: pU
              })))
            })
          } else {
            const cU = document.createElement("style");
            UU.insertBefore(cU, pU);
            for (let UU = 0; UU < EU.length; UU++) null == (aU = cU.sheet) || aU.insertRule(EU[UU], UU)
          }
      }
      attachDocumentToIframe(UU, pU) {
        const aU = this.usingVirtualDom ? this.virtualDom.mirror : this.mirror,
          EU = [],
          cU = new Set,
          XU = (UU, XU) => {
            "DIALOG" === UU.nodeName && cU.add(UU), this.collectIframeAndAttachDocument(EU, UU);
            const dU = aU.getMeta(UU);
            if ((null == dU ? void 0 : dU.type) === fH.Element && "HTML" === (null == dU ? void 0 : dU.tagName.toUpperCase())) {
              const {
                documentElement: UU,
                head: aU
              } = pU.contentDocument;
              this.insertStyleRules(UU, aU)
            }
            if (!this.usingVirtualDom)
              for (const pU of this.config.plugins || []) pU.onBuild && pU.onBuild(UU, {
                id: XU,
                replayer: this
              })
          };
        IE(UU.node, {
          doc: pU.contentDocument,
          mirror: aU,
          hackCss: !0,
          skipChild: !1,
          afterAppend: XU,
          cache: this.cache
        }), XU(pU.contentDocument, UU.node.id);
        for (const {
            mutationInQueue: dU,
            builtNode: HU
          }
          of EU) this.attachDocumentToIframe(dU, HU), this.newDocumentQueue = this.newDocumentQueue.filter((UU => UU !== dU));
        cU.forEach((UU => Ah(UU)))
      }
      collectIframeAndAttachDocument(UU, pU) {
        if (aH(pU, this.mirror)) {
          const aU = this.newDocumentQueue.find((UU => UU.parentId === this.mirror.getId(pU)));
          aU && UU.push({
            mutationInQueue: aU,
            builtNode: pU
          })
        }
      }
      waitForStylesheetLoad() {
        var UU;
        const pU = null == (UU = this.iframe.contentDocument) ? void 0 : UU.head;
        if (pU) {
          const UU = new Set;
          let aU, EU = this.service.state;
          const cU = () => {
            EU = this.service.state
          };
          this.emitter.on(TH.Start, cU), this.emitter.on(TH.Pause, cU);
          const XU = () => {
            this.emitter.off(TH.Start, cU), this.emitter.off(TH.Pause, cU)
          };
          pU.querySelectorAll('link[rel="stylesheet"]').forEach((pU => {
            pU.sheet || (UU.add(pU), pU.addEventListener("load", (() => {
              UU.delete(pU), 0 === UU.size && -1 !== aU && (EU.matches("playing") && this.play(this.getCurrentTime()), this.emitter.emit(TH.LoadStylesheetEnd), aU && clearTimeout(aU), XU())
            })))
          })), UU.size > 0 && (this.service.send({
            type: "PAUSE"
          }), this.emitter.emit(TH.LoadStylesheetStart), aU = setTimeout((() => {
            EU.matches("playing") && this.play(this.getCurrentTime()), aU = -1, XU()
          }), this.config.loadTimeout))
        }
      }
      async preloadAllImages() {
        const UU = [];
        for (const pU of this.service.state.context.events)
          if (pU.type === MH.IncrementalSnapshot && pU.data.source === KH.CanvasMutation) {
            UU.push(this.deserializeAndPreloadCanvasEvents(pU.data, pU));
            ("commands" in pU.data ? pU.data.commands : [pU.data]).forEach((UU => {
              this.preloadImages(UU, pU)
            }))
          } return Promise.all(UU)
      }
      preloadImages(UU, pU) {
        if ("drawImage" === UU.property && "string" === typeof UU.args[0] && !this.imageMap.has(pU)) {
          const UU = document.createElement("canvas"),
            pU = UU.getContext("2d"),
            aU = null == pU ? void 0 : pU.createImageData(UU.width, UU.height);
          null == pU || pU.putImageData(aU, 0, 0)
        }
      }
      async deserializeAndPreloadCanvasEvents(UU, pU) {
        if (!this.canvasEventMap.has(pU)) {
          const aU = {
            isUnchanged: !0
          };
          if ("commands" in UU) {
            const EU = await Promise.all(UU.commands.map((async UU => {
              const pU = await Promise.all(UU.args.map(ch(this.imageMap, null, aU)));
              return {
                ...UU,
                args: pU
              }
            })));
            !1 === aU.isUnchanged && this.canvasEventMap.set(pU, {
              ...UU,
              commands: EU
            })
          } else {
            const EU = await Promise.all(UU.args.map(ch(this.imageMap, null, aU)));
            !1 === aU.isUnchanged && this.canvasEventMap.set(pU, {
              ...UU,
              args: EU
            })
          }
        }
      }
      applyIncremental(UU, pU) {
        var aU, EU, cU;
        const {
          data: XU
        } = UU;
        switch (XU.source) {
          case KH.Mutation:
            try {
              this.applyMutation(XU, pU)
            } catch (dU) {
              this.warn(`Exception in mutation ${dU.message||dU}`, XU)
            }
            break;
          case KH.Drag:
          case KH.TouchMove:
          case KH.MouseMove:
            if (pU) {
              const UU = XU.positions[XU.positions.length - 1];
              this.mousePos = {
                x: UU.x,
                y: UU.y,
                id: UU.id,
                debugData: XU
              }
            } else XU.positions.forEach((aU => {
              const EU = {
                doAction: () => {
                  this.moveAndHover(aU.x, aU.y, aU.id, pU, XU)
                },
                delay: aU.timeOffset + UU.timestamp - this.service.state.context.baselineTime
              };
              this.timer.addAction(EU)
            })), this.timer.addAction({
              doAction() {},
              delay: UU.delay - (null == (aU = XU.positions[0]) ? void 0 : aU.timeOffset)
            });
            break;
          case KH.MouseInteraction: {
            if (-1 === XU.id) break;
            const UU = new Event(YU(VH[XU.type])),
              aU = this.mirror.getNode(XU.id);
            if (!aU) return this.debugNodeNotFound(XU, XU.id);
            this.emitter.emit(TH.MouseInteraction, {
              type: XU.type,
              target: aU
            });
            const {
              triggerFocus: EU
            } = this.config;
            switch (XU.type) {
              case VH.Blur:
                "blur" in aU && aU.blur();
                break;
              case VH.Focus:
                EU && aU.focus && aU.focus({
                  preventScroll: !0
                });
                break;
              case VH.Click:
              case VH.TouchStart:
              case VH.TouchEnd:
              case VH.MouseDown:
              case VH.MouseUp:
                pU ? (XU.type === VH.TouchStart ? this.touchActive = !0 : XU.type === VH.TouchEnd && (this.touchActive = !1), XU.type === VH.MouseDown ? this.lastMouseDownEvent = [aU, UU] : XU.type === VH.MouseUp && (this.lastMouseDownEvent = null), this.mousePos = {
                  x: XU.x || 0,
                  y: XU.y || 0,
                  id: XU.id,
                  debugData: XU
                }) : (XU.type === VH.TouchStart && (this.tailPositions.length = 0), this.moveAndHover(XU.x || 0, XU.y || 0, XU.id, pU, XU), XU.type === VH.Click ? (this.mouse.classList.remove("active"), this.mouse.offsetWidth, this.mouse.classList.add("active")) : XU.type === VH.TouchStart ? (this.mouse.offsetWidth, this.mouse.classList.add("touch-active")) : XU.type === VH.TouchEnd ? this.mouse.classList.remove("touch-active") : aU.dispatchEvent(UU));
                break;
              case VH.TouchCancel:
                pU ? this.touchActive = !1 : this.mouse.classList.remove("touch-active");
                break;
              default:
                aU.dispatchEvent(UU)
            }
            break
          }
          case KH.Scroll:
            if (-1 === XU.id) break;
            if (this.usingVirtualDom) {
              const UU = this.virtualDom.mirror.getNode(XU.id);
              if (!UU) return this.debugNodeNotFound(XU, XU.id);
              UU.scrollData = XU;
              break
            }
            this.applyScroll(XU, pU);
            break;
          case KH.ViewportResize:
            this.emitter.emit(TH.Resize, {
              width: XU.width,
              height: XU.height
            });
            break;
          case KH.Input:
            if (-1 === XU.id) break;
            if (this.usingVirtualDom) {
              const UU = this.virtualDom.mirror.getNode(XU.id);
              if (!UU) return this.debugNodeNotFound(XU, XU.id);
              UU.inputData = XU;
              break
            }
            this.applyInput(XU);
            break;
          case KH.MediaInteraction: {
            const pU = this.usingVirtualDom ? this.virtualDom.mirror.getNode(XU.id) : this.mirror.getNode(XU.id);
            if (!pU) return this.debugNodeNotFound(XU, XU.id);
            const aU = pU,
              {
                events: EU
              } = this.service.state.context;
            this.mediaManager.mediaMutation({
              target: aU,
              timeOffset: UU.timestamp - EU[0].timestamp,
              mutation: XU
            });
            break
          }
          case KH.StyleSheetRule:
          case KH.StyleDeclaration:
            this.usingVirtualDom ? XU.styleId ? this.constructedStyleMutations.push(XU) : XU.id && (null == (EU = this.virtualDom.mirror.getNode(XU.id)) || EU.rules.push(XU)) : this.applyStyleSheetMutation(XU);
            break;
          case KH.CanvasMutation:
            if (!this.config.UNSAFE_replayCanvas) return;
            if (this.usingVirtualDom) {
              const pU = this.virtualDom.mirror.getNode(XU.id);
              if (!pU) return this.debugNodeNotFound(XU, XU.id);
              pU.canvasMutations.push({
                event: UU,
                mutation: XU
              })
            } else {
              const pU = this.mirror.getNode(XU.id);
              if (!pU) return this.debugNodeNotFound(XU, XU.id);
              Dh({
                event: UU,
                mutation: XU,
                target: pU,
                imageMap: this.imageMap,
                canvasEventMap: this.canvasEventMap,
                errorHandler: this.warnCanvasMutationFailed.bind(this)
              })
            }
            break;
          case KH.Font:
            try {
              const UU = new FontFace(XU.family, XU.buffer ? new Uint8Array(JSON.parse(XU.fontSource)) : XU.fontSource, XU.descriptors);
              null == (cU = this.iframe.contentDocument) || cU.fonts.add(UU)
            } catch (dU) {
              this.warn(dU)
            }
            break;
          case KH.Selection:
            if (pU) {
              this.lastSelectionData = XU;
              break
            }
            this.applySelection(XU);
            break;
          case KH.AdoptedStyleSheet:
            this.usingVirtualDom ? this.adoptedStyleSheets.push(XU) : this.applyAdoptedStyleSheet(XU)
        }
      }
      applyMutation(UU, pU) {
        if (this.config.useVirtualDom && !this.usingVirtualDom && pU && (this.usingVirtualDom = !0, Td(this.iframe.contentDocument, this.mirror, this.virtualDom), Object.keys(this.legacy_missingNodeRetryMap).length))
          for (const hU in this.legacy_missingNodeRetryMap) try {
            const UU = this.legacy_missingNodeRetryMap[hU],
              pU = rd(UU.node, this.virtualDom, this.mirror);
            pU && (UU.node = pU)
          } catch (sU) {
            this.warn(sU)
          }
        const aU = this.usingVirtualDom ? this.virtualDom.mirror : this.mirror;
        UU.removes = UU.removes.filter((pU => !!aU.getNode(pU.id) || (this.warnNodeNotFound(UU, pU.id), !1))), UU.removes.forEach((pU => {
          var EU;
          const cU = aU.getNode(pU.id);
          if (!cU) return;
          let XU = aU.getNode(pU.parentId);
          if (!XU) return this.warnNodeNotFound(UU, pU.parentId);
          if (pU.isShadow && XH(XU) && (XU = XU.shadowRoot), aU.removeNodeFromMap(cU), XU) try {
            XU.removeChild(cU), this.usingVirtualDom && "#text" === cU.nodeName && "STYLE" === XU.nodeName && (null == (EU = XU.rules) ? void 0 : EU.length) > 0 && (XU.rules = [])
          } catch (sU) {
            if (!(sU instanceof DOMException)) throw sU;
            this.warn("parent could not remove child in mutation", XU, cU, UU)
          }
        }));
        const EU = {
            ...this.legacy_missingNodeRetryMap
          },
          cU = [],
          XU = UU => {
            let pU = null;
            return UU.nextId && (pU = aU.getNode(UU.nextId)), null !== UU.nextId && void 0 !== UU.nextId && -1 !== UU.nextId && !pU
          },
          dU = UU => {
            var pU, dU;
            if (!this.iframe.contentDocument) return this.warn("Looks like your replayer has been destroyed.");
            let HU = aU.getNode(UU.parentId);
            if (!HU) return UU.node.type === fH.Document ? this.newDocumentQueue.push(UU) : cU.push(UU);
            UU.node.isShadow && (XH(HU) || HU.attachShadow({
              mode: "open"
            }), HU = HU.shadowRoot);
            let sU = null,
              hU = null;
            if (UU.previousId && (sU = aU.getNode(UU.previousId)), UU.nextId && (hU = aU.getNode(UU.nextId)), XU(UU)) return cU.push(UU);
            if (UU.node.rootId && !aU.getNode(UU.node.rootId)) return;
            const DU = UU.node.rootId ? aU.getNode(UU.node.rootId) : this.usingVirtualDom ? this.virtualDom : this.iframe.contentDocument;
            if (aH(HU, aU)) return void this.attachDocumentToIframe(UU, HU);
            const vU = (UU, pU) => {
                if (!this.usingVirtualDom) {
                  Ah(UU);
                  for (const aU of this.config.plugins || []) aU.onBuild && aU.onBuild(UU, {
                    id: pU,
                    replayer: this
                  })
                }
              },
              AU = IE(UU.node, {
                doc: DU,
                mirror: aU,
                skipChild: !0,
                hackCss: !0,
                cache: this.cache,
                afterAppend: vU
              });
            if (-1 === UU.previousId || -1 === UU.nextId) return void(EU[UU.node.id] = {
              node: AU,
              mutation: UU
            });
            const nU = aU.getMeta(HU);
            if (nU && nU.type === fH.Element && UU.node.type === fH.Text) {
              const UU = Array.isArray(HU.childNodes) ? HU.childNodes : Array.from(HU.childNodes);
              if ("textarea" === nU.tagName)
                for (const pU of UU) pU.nodeType === HU.TEXT_NODE && HU.removeChild(pU);
              else if ("style" === nU.tagName && 1 === UU.length)
                for (const pU of UU) pU.nodeType !== HU.TEXT_NODE || aU.hasNode(pU) || (AU.textContent = pU.textContent, HU.removeChild(pU))
            } else if ((null == nU ? void 0 : nU.type) === fH.Document) {
              const aU = HU;
              UU.node.type === fH.DocumentType && (null == (pU = aU.childNodes[0]) ? void 0 : pU.nodeType) === Node.DOCUMENT_TYPE_NODE && aU.removeChild(aU.childNodes[0]), "HTML" === AU.nodeName && aU.documentElement && aU.removeChild(aU.documentElement)
            }
            if (sU && sU.nextSibling && sU.nextSibling.parentNode ? HU.insertBefore(AU, sU.nextSibling) : hU && hU.parentNode ? HU.contains(hU) ? HU.insertBefore(AU, hU) : HU.insertBefore(AU, null) : HU.appendChild(AU), vU(AU, UU.node.id), this.usingVirtualDom && "#text" === AU.nodeName && "STYLE" === HU.nodeName && (null == (dU = HU.rules) ? void 0 : dU.length) > 0 && (HU.rules = []), aH(AU, this.mirror)) {
              const UU = this.mirror.getId(AU),
                pU = this.newDocumentQueue.find((pU => pU.parentId === UU));
              pU && (this.attachDocumentToIframe(pU, AU), this.newDocumentQueue = this.newDocumentQueue.filter((UU => UU !== pU)))
            }(UU.previousId || UU.nextId) && this.legacy_resolveMissingNode(EU, HU, AU, UU)
          };
        UU.adds.forEach((UU => {
          dU(UU)
        }));
        const HU = Date.now();
        for (; cU.length;) {
          const UU = UH(cU);
          if (cU.length = 0, Date.now() - HU > 500) {
            this.warn("Timeout in the loop, please check the resolve tree data:", UU);
            break
          }
          for (const pU of UU) {
            aU.getNode(pU.value.parentId) ? pH(pU, (UU => {
              dU(UU)
            })) : this.debug("Drop resolve tree since there is no parent for the root node.", pU)
          }
        }
        Object.keys(EU).length && Object.assign(this.legacy_missingNodeRetryMap, EU), sH(UU.texts).forEach((pU => {
          var EU;
          const cU = aU.getNode(pU.id);
          if (!cU) {
            if (UU.removes.find((UU => UU.id === pU.id))) return;
            return this.warnNodeNotFound(UU, pU.id)
          }
          const XU = cU.parentElement;
          if (pU.value && XU && "STYLE" === XU.tagName ? cU.textContent = rE(pU.value, this.cache) : cU.textContent = pU.value, this.usingVirtualDom) {
            const UU = cU.parentNode;
            (null == (EU = null == UU ? void 0 : UU.rules) ? void 0 : EU.length) > 0 && (UU.rules = [])
          }
        })), UU.attributes.forEach((pU => {
          var EU;
          const cU = aU.getNode(pU.id);
          if (!cU) {
            if (UU.removes.find((UU => UU.id === pU.id))) return;
            return this.warnNodeNotFound(UU, pU.id)
          }
          for (const UU in pU.attributes)
            if ("string" === typeof UU) {
              const dU = pU.attributes[UU];
              if (null === dU) cU.removeAttribute(UU), "open" === UU && nh(cU, pU);
              else if ("string" === typeof dU) try {
                if ("_cssText" === UU && ("LINK" === cU.nodeName || "STYLE" === cU.nodeName)) try {
                  const UU = aU.getMeta(cU),
                    EU = IE({
                      ...UU,
                      attributes: {
                        ...UU.attributes,
                        ...pU.attributes
                      }
                    }, {
                      doc: cU.ownerDocument,
                      mirror: aU,
                      skipChild: !0,
                      hackCss: !0,
                      cache: this.cache
                    });
                  Object.assign(UU.attributes, pU.attributes);
                  const XU = cU.nextSibling,
                    dU = cU.parentNode;
                  if (EU && dU) {
                    dU.removeChild(cU), dU.insertBefore(EU, XU), aU.replace(pU.id, EU);
                    break
                  }
                } catch (XU) {}
                if ("value" === UU && "TEXTAREA" === cU.nodeName) {
                  const UU = cU;
                  UU.childNodes.forEach((pU => UU.removeChild(pU)));
                  const pU = null == (EU = cU.ownerDocument) ? void 0 : EU.createTextNode(dU);
                  pU && UU.appendChild(pU)
                } else cU.setAttribute(UU, dU);
                "rr_open_mode" === UU && "DIALOG" === cU.nodeName && Ah(cU, pU)
              } catch (sU) {
                this.warn("An error occurred may due to the checkout feature.", sU)
              } else if ("style" === UU) {
                const UU = dU,
                  pU = cU;
                for (const aU in UU)
                  if (!1 === UU[aU]) pU.style.removeProperty(aU);
                  else if (UU[aU] instanceof Array) {
                  const EU = UU[aU];
                  pU.style.setProperty(aU, EU[0], EU[1])
                } else {
                  const EU = UU[aU];
                  pU.style.setProperty(aU, EU)
                }
              }
            }
        }))
      }
      applyScroll(UU, pU) {
        var aU, EU;
        const cU = this.mirror.getNode(UU.id);
        if (!cU) return this.debugNodeNotFound(UU, UU.id);
        const XU = this.mirror.getMeta(cU);
        if (cU === this.iframe.contentDocument) null == (aU = this.iframe.contentWindow) || aU.scrollTo({
          top: UU.y,
          left: UU.x,
          behavior: pU ? "auto" : "smooth"
        });
        else if ((null == XU ? void 0 : XU.type) === fH.Document) null == (EU = cU.defaultView) || EU.scrollTo({
          top: UU.y,
          left: UU.x,
          behavior: pU ? "auto" : "smooth"
        });
        else try {
          cU.scrollTo({
            top: UU.y,
            left: UU.x,
            behavior: pU ? "auto" : "smooth"
          })
        } catch (dU) {}
      }
      applyInput(UU) {
        const pU = this.mirror.getNode(UU.id);
        if (!pU) return this.debugNodeNotFound(UU, UU.id);
        try {
          pU.checked = UU.isChecked, pU.value = UU.text
        } catch (aU) {}
      }
      applySelection(UU) {
        try {
          const pU = new Set,
            aU = UU.LA.map((UU => {
              let {
                start: aU,
                startOffset: EU,
                end: cU,
                endOffset: XU
              } = UU;
              const dU = this.mirror.getNode(aU),
                HU = this.mirror.getNode(cU);
              if (!dU || !HU) return;
              const sU = new Range;
              sU.setStart(dU, EU), sU.setEnd(HU, XU);
              const hU = dU.ownerDocument,
                DU = null == hU ? void 0 : hU.getSelection();
              return DU && pU.add(DU), {
                range: sU,
                selection: DU
              }
            }));
          pU.forEach((UU => UU.removeAllRanges())), aU.forEach((UU => {
            var pU;
            return UU && (null == (pU = UU.selection) ? void 0 : pU.addRange(UU.range))
          }))
        } catch (pU) {}
      }
      applyStyleSheetMutation(UU) {
        var pU;
        let aU = null;
        UU.styleId ? aU = this.styleMirror.getStyle(UU.styleId) : UU.id && (aU = (null == (pU = this.mirror.getNode(UU.id)) ? void 0 : pU.sheet) || null), aU && (UU.source === KH.StyleSheetRule ? this.applyStyleSheetRule(UU, aU) : UU.source === KH.StyleDeclaration && this.applyStyleDeclaration(UU, aU))
      }
      applyStyleSheetRule(UU, pU) {
        var aU, EU, cU, XU;
        if (null == (aU = UU.adds) || aU.forEach((UU => {
            let {
              rule: aU,
              index: EU
            } = UU;
            try {
              if (Array.isArray(EU)) {
                const {
                  positions: UU,
                  index: cU
                } = HH(EU), XU = dH(pU.cssRules, UU);
                null == XU || XU.insertRule(aU, cU)
              } else {
                const UU = void 0 === EU ? void 0 : Math.min(EU, pU.cssRules.length);
                null == pU || pU.insertRule(aU, UU)
              }
            } catch (cU) {}
          })), null == (EU = UU.removes) || EU.forEach((UU => {
            let {
              index: aU
            } = UU;
            try {
              if (Array.isArray(aU)) {
                const {
                  positions: UU,
                  index: EU
                } = HH(aU), cU = dH(pU.cssRules, UU);
                null == cU || cU.deleteRule(EU || 0)
              } else null == pU || pU.deleteRule(aU)
            } catch (EU) {}
          })), "string" === typeof UU.replace) try {
          null == (cU = pU.replace) || cU.call(pU, UU.replace)
        } catch (dU) {}
        if ("string" === typeof UU.replaceSync) try {
          null == (XU = pU.replaceSync) || XU.call(pU, UU.replaceSync)
        } catch (dU) {}
      }
      applyStyleDeclaration(UU, pU) {
        if (UU.set) {
          const aU = dH(pU.rules, UU.index);
          (null == aU ? void 0 : aU.style) && aU.style.setProperty(UU.set.property, UU.set.value, UU.set.priority)
        }
        if (UU.remove) {
          const aU = dH(pU.rules, UU.index);
          (null == aU ? void 0 : aU.style) && aU.style.removeProperty(UU.remove.property)
        }
      }
      applyAdoptedStyleSheet(UU) {
        var pU;
        const aU = this.mirror.getNode(UU.id);
        if (!aU) return;
        null == (pU = UU.styles) || pU.forEach((UU => {
          var pU;
          let EU = null,
            cU = null;
          if (XH(aU) ? cU = (null == (pU = aU.ownerDocument) ? void 0 : pU.defaultView) || null : "#document" === aU.nodeName && (cU = aU.defaultView), cU) try {
            EU = new cU.CSSStyleSheet, this.styleMirror.add(EU, UU.styleId), this.applyStyleSheetRule({
              source: KH.StyleSheetRule,
              adds: UU.rules
            }, EU)
          } catch (XU) {}
        }));
        let EU = 0;
        const cU = (UU, pU) => {
          const aU = pU.map((UU => this.styleMirror.getStyle(UU))).filter((UU => null !== UU));
          XH(UU) ? UU.shadowRoot.adoptedStyleSheets = aU : "#document" === UU.nodeName && (UU.adoptedStyleSheets = aU), aU.length !== pU.length && EU < 10 && (setTimeout((() => cU(UU, pU)), 0 + 100 * EU), EU++)
        };
        cU(aU, UU.styleIds)
      }
      legacy_resolveMissingNode(UU, pU, aU, EU) {
        const {
          previousId: cU,
          nextId: XU
        } = EU, dU = cU && UU[cU], HU = XU && UU[XU];
        if (dU) {
          const {
            node: EU,
            mutation: cU
          } = dU;
          pU.insertBefore(EU, aU), delete UU[cU.node.id], delete this.legacy_missingNodeRetryMap[cU.node.id], (cU.previousId || cU.nextId) && this.legacy_resolveMissingNode(UU, pU, EU, cU)
        }
        if (HU) {
          const {
            node: EU,
            mutation: cU
          } = HU;
          pU.insertBefore(EU, aU.nextSibling), delete UU[cU.node.id], delete this.legacy_missingNodeRetryMap[cU.node.id], (cU.previousId || cU.nextId) && this.legacy_resolveMissingNode(UU, pU, EU, cU)
        }
      }
      moveAndHover(UU, pU, aU, EU, cU) {
        const XU = this.mirror.getNode(aU);
        if (!XU) return this.debugNodeNotFound(cU, aU);
        const dU = cH(XU, this.iframe),
          HU = UU * dU.absoluteScale + dU.x,
          sU = pU * dU.absoluteScale + dU.y;
        this.mouse.style.left = `${HU}px`, this.mouse.style.top = `${sU}px`, EU || this.drawMouseTail({
          x: HU,
          y: sU
        }), this.hoverElements(XU)
      }
      drawMouseTail(UU) {
        if (!this.mouseTail) return;
        const {
          lineCap: pU,
          lineWidth: aU,
          strokeStyle: EU,
          duration: cU
        } = !0 === this.config.mouseTail ? Vh : Object.assign({}, Vh, this.config.mouseTail), XU = () => {
          if (!this.mouseTail) return;
          const UU = this.mouseTail.getContext("2d");
          UU && this.tailPositions.length && (UU.clearRect(0, 0, this.mouseTail.width, this.mouseTail.height), UU.beginPath(), UU.lineWidth = aU, UU.lineCap = pU, UU.strokeStyle = EU, UU.moveTo(this.tailPositions[0].x, this.tailPositions[0].y), this.tailPositions.forEach((pU => UU.lineTo(pU.x, pU.y))), UU.stroke())
        };
        this.tailPositions.push(UU), XU(), setTimeout((() => {
          this.tailPositions = this.tailPositions.filter((pU => pU !== UU)), XU()
        }), cU / this.speedService.state.context.timer.speed)
      }
      hoverElements(UU) {
        var pU;
        null == (pU = this.lastHoveredRootNode || this.iframe.contentDocument) || pU.querySelectorAll(".\\:hover").forEach((UU => {
          UU.classList.remove(":hover")
        })), this.lastHoveredRootNode = UU.getRootNode();
        let aU = UU;
        for (; aU;) aU.classList && aU.classList.add(":hover"), aU = aU.parentElement
      }
      isUserInteraction(UU) {
        return UU.type === MH.IncrementalSnapshot && (UU.data.source > KH.Mutation && UU.data.source <= KH.Input)
      }
      backToNormal() {
        this.nextUserInteractionEvent = null, this.speedService.state.matches("normal") || (this.speedService.send({
          type: "BACK_TO_NORMAL"
        }), this.emitter.emit(TH.SkipEnd, {
          speed: this.speedService.state.context.normalSpeed
        }))
      }
      warnNodeNotFound(UU, pU) {
        this.warn(`Node with id '${pU}' not found. `, UU)
      }
      warnCanvasMutationFailed(UU, pU) {
        this.warn("Has error on canvas update", pU, "canvas mutation:", UU)
      }
      debugNodeNotFound(UU, pU) {
        this.debug(`Node with id '${pU}' not found. `, UU)
      }
      warn() {
        if (this.config.showWarning) {
          for (var UU = arguments.length, pU = new Array(UU), aU = 0; aU < UU; aU++) pU[aU] = arguments[aU];
          this.config.logger.warn(Kh, ...pU)
        }
      }
      debug() {
        if (this.config.showDebug) {
          for (var UU = arguments.length, pU = new Array(UU), aU = 0; aU < UU; aU++) pU[aU] = arguments[aU];
          this.config.logger.log(Kh, ...pU)
        }
      }
    }
    const {
      addCustomEvent: rh
    } = zs, {
      freezePage: Th
    } = zs, {
      takeFullSnapshot: fh
    } = zs
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);