/*! For license information please see 49qi7v.340.53b18113.chunk.js.LICENSE.txt */
export const id = 340;
export const ids = [340];
export const modules = {
  44317: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => JX,
      g: () => MX,
      i: () => OX,
      j: () => Ur
    });
    var pK, aK = Object.defineProperty,
      AK = (KK, wK, iK) => ((KK, wK, iK) => wK in KK ? aK(KK, wK, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: iK
      }) : KK[wK] = iK)(KK, "symbol" !== typeof wK ? wK + "" : wK, iK),
      XK = Object.defineProperty,
      VK = (KK, wK, iK) => ((KK, wK, iK) => wK in KK ? XK(KK, wK, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: iK
      }) : KK[wK] = iK)(KK, "symbol" !== typeof wK ? wK + "" : wK, iK),
      rK = (KK => (KK[KK.Document = 0] = "Document", KK[KK.DocumentType = 1] = "DocumentType", KK[KK.Element = 2] = "Element", KK[KK.Text = 3] = "Text", KK[KK.CDATA = 4] = "CDATA", KK[KK.Comment = 5] = "Comment", KK))(rK || {});
    const QK = {
        Node: ["childNodes", "parentNode", "parentElement", "textContent", "ownerDocument", "firstChild", "lastChild", "nextSibling", "previousSibling"],
        ShadowRoot: ["host", "styleSheets"],
        Element: ["shadowRoot", "querySelector", "querySelectorAll"],
        MutationObserver: []
      },
      WK = {
        Node: ["contains", "getRootNode"],
        ShadowRoot: ["getSelection"],
        Element: [],
        MutationObserver: ["constructor"]
      },
      UK = {},
      vK = {};

    function sK(KK) {
      if (UK[KK]) return UK[KK];
      const wK = globalThis[KK],
        iK = wK.prototype,
        pK = KK in QK ? QK[KK] : void 0,
        aK = Boolean(pK && pK.every((KK => {
          var wK, pK;
          return Boolean(null == (pK = null == (wK = Object.getOwnPropertyDescriptor(iK, KK)) ? void 0 : wK.get) ? void 0 : pK.toString().includes("[native code]"))
        }))),
        AK = KK in WK ? WK[KK] : void 0,
        XK = Boolean(AK && AK.every((KK => {
          var wK;
          return "function" === typeof iK[KK] && (null == (wK = iK[KK]) ? void 0 : wK.toString().includes("[native code]"))
        })));
      if (aK && XK && !globalThis.Zone) return UK[KK] = wK.prototype, wK.prototype;
      try {
        const pK = document.createElement("iframe");
        pK.style.display = "none", document.body.appendChild(pK);
        const aK = pK.contentWindow;
        if (!aK) return wK.prototype;
        const AK = aK[KK].prototype;
        if (!AK) return pK.remove(), iK;
        const XK = navigator.userAgent;
        return XK.includes("Safari") && !XK.includes("Chrome") ? (pK.classList.add("rr-block"), pK.setAttribute("__rrwebUntaintedMutationObserver", ""), vK[KK] = () => pK.remove()) : pK.remove(), UK[KK] = AK
      } catch {
        return iK
      }
    }
    const jK = {};

    function tK(KK, wK, iK) {
      var pK, aK;
      const AK = null == (pK = jK[KK]) ? void 0 : pK[iK];
      if (AK) return AK.call(wK);
      const XK = sK(KK),
        VK = null == (aK = Object.getOwnPropertyDescriptor(XK, iK)) ? void 0 : aK.get;
      return VK ? ((jK[KK] || (jK[KK] = {}))[iK] = VK, VK.call(wK)) : wK[iK]
    }
    const RK = {};

    function cK(KK, wK, iK) {
      const pK = `${KK}.${String(iK)}`;
      if (RK[pK]) return RK[pK].bind(wK);
      const aK = sK(KK)[iK];
      return "function" !== typeof aK ? wK[iK] : (RK[pK] = aK, aK.bind(wK))
    }
    let PK = Date.now;
    /[1-9][0-9]{12}/.test(Date.now().toString()) || (PK = () => (new Date).getTime());
    const uK = {
      ownerDocument: function(KK) {
        return tK("Node", KK, "ownerDocument")
      },
      childNodes: function(KK) {
        return tK("Node", KK, "childNodes")
      },
      parentNode: function(KK) {
        return tK("Node", KK, "parentNode")
      },
      parentElement: function(KK) {
        return tK("Node", KK, "parentElement")
      },
      textContent: function(KK) {
        return tK("Node", KK, "textContent")
      },
      firstChild: function(KK) {
        return tK("Node", KK, "firstChild")
      },
      lastChild: function(KK) {
        return tK("Node", KK, "lastChild")
      },
      nextSibling: function(KK) {
        return tK("Node", KK, "nextSibling")
      },
      previousSibling: function(KK) {
        return tK("Node", KK, "previousSibling")
      },
      contains: function(KK, wK) {
        return cK("Node", KK, "contains")(wK)
      },
      getRootNode: function(KK) {
        return cK("Node", KK, "getRootNode")()
      },
      host: function(KK) {
        return KK && "host" in KK ? tK("ShadowRoot", KK, "host") : null
      },
      styleSheets: function(KK) {
        return KK.styleSheets
      },
      shadowRoot: function(KK) {
        return KK && "shadowRoot" in KK ? tK("Element", KK, "shadowRoot") : null
      },
      querySelector: function(KK, wK) {
        return tK("Element", KK, "querySelector")(wK)
      },
      querySelectorAll: function(KK, wK) {
        return tK("Element", KK, "querySelectorAll")(wK)
      },
      nowTimestamp: PK,
      mutationObserverCtor: function() {
        return [sK("MutationObserver").constructor, vK.MutationObserver ?? (() => {})]
      },
      patch: function(KK, wK, iK) {
        try {
          if (!(wK in KK)) return () => {};
          const pK = KK[wK],
            aK = iK(pK);
          return "function" === typeof aK && (aK.prototype = aK.prototype || {}, Object.defineProperties(aK, {
            __rrweb_original__: {
              enumerable: !1,
              value: pK
            }
          })), KK[wK] = aK, () => {
            KK[wK] = pK
          }
        } catch {
          return () => {}
        }
      }
    };

    function YK(KK) {
      return KK.nodeType === KK.ELEMENT_NODE
    }

    function qK(KK) {
      const wK = KK && "host" in KK && "mode" in KK && uK.host(KK) || null;
      return Boolean(wK && "shadowRoot" in wK && uK.shadowRoot(wK) === KK)
    }

    function gK(KK) {
      return "[object ShadowRoot]" === Object.prototype.toString.call(KK)
    }

    function IK(KK) {
      try {
        const iK = KK.rules || KK.cssRules;
        if (!iK) return null;
        let pK = KK.href;
        !pK && KK.ownerNode && (pK = KK.ownerNode.baseURI);
        const aK = Array.from(iK, (KK => LK(KK, pK))).join("");
        return (wK = aK).includes(" background-clip: text;") && !wK.includes(" -webkit-background-clip: text;") && (wK = wK.replace(/\sbackground-clip:\s*text;/g, " -webkit-background-clip: text; background-clip: text;")), wK
      } catch (iK) {
        return null
      }
      var wK
    }

    function LK(KK, wK) {
      if (function(KK) {
          return "styleSheet" in KK
        }(KK)) {
        let wK;
        try {
          wK = IK(KK.styleSheet) || function(KK) {
            const {
              cssText: wK
            } = KK;
            if (wK.split('"').length < 3) return wK;
            const iK = ["@import", `url(${JSON.stringify(KK.href)})`];
            return "" === KK.layerName ? iK.push("layer") : KK.layerName && iK.push(`layer(${KK.layerName})`), KK.supportsText && iK.push(`supports(${KK.supportsText})`), KK.media.length && iK.push(KK.media.mediaText), iK.join(" ") + ";"
          }(KK)
        } catch (iK) {
          wK = KK.cssText
        }
        return KK.styleSheet.href ? eK(wK, KK.styleSheet.href) : wK
      } {
        let iK = KK.cssText;
        return function(KK) {
          return "selectorText" in KK
        }(KK) && KK.selectorText.includes(":") && (iK = function(KK) {
          const wK = /(\[(?:[\w-]+)[^\\])(:(?:[\w-]+)\])/gm;
          return KK.replace(wK, "$1\\$2")
        }(iK)), wK ? eK(iK, wK) : iK
      }
    }
    class HK {
      constructor() {
        VK(this, "idNodeMap", new Map), VK(this, "nodeMetaMap", new WeakMap)
      }
      getId(KK) {
        var wK;
        if (!KK) return -1;
        return (null == (wK = this.getMeta(KK)) ? void 0 : wK.id) ?? -1
      }
      getNode(KK) {
        return this.idNodeMap.get(KK) || null
      }
      getIds() {
        return Array.from(this.idNodeMap.keys())
      }
      getMeta(KK) {
        return this.nodeMetaMap.get(KK) || null
      }
      removeNodeFromMap(KK) {
        const wK = this.getId(KK);
        this.idNodeMap.delete(wK), KK.childNodes && KK.childNodes.forEach((KK => this.removeNodeFromMap(KK)))
      }
      has(KK) {
        return this.idNodeMap.has(KK)
      }
      hasNode(KK) {
        return this.nodeMetaMap.has(KK)
      }
      add(KK, wK) {
        const iK = wK.id;
        this.idNodeMap.set(iK, KK), this.nodeMetaMap.set(KK, wK)
      }
      replace(KK, wK) {
        const iK = this.getNode(KK);
        if (iK) {
          const KK = this.nodeMetaMap.get(iK);
          KK && this.nodeMetaMap.set(wK, KK)
        }
        this.idNodeMap.set(KK, wK)
      }
      reset() {
        this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
      }
    }

    function hK() {
      return new HK
    }

    function NK(KK) {
      let {
        element: wK,
        maskInputOptions: iK,
        tagName: pK,
        type: aK,
        value: AK,
        maskInputFn: XK
      } = KK, VK = AK || "";
      const rK = aK && bK(aK);
      return (iK[pK.toLowerCase()] || rK && iK[rK]) && (VK = XK ? XK(VK, wK) : "*".repeat(VK.length)), VK
    }

    function bK(KK) {
      return KK.toLowerCase()
    }
    const CK = "__rrweb_original__";

    function DK(KK) {
      const wK = KK.type;
      return KK.hasAttribute("data-rr-is-password") ? "password" : wK ? bK(wK) : null
    }

    function JK(KK, wK) {
      let iK;
      try {
        iK = new URL(KK, wK ?? window.location.href)
      } catch (aK) {
        return null
      }
      const pK = iK.pathname.match(/\.([0-9a-z]+)(?:$)/i);
      return (null == pK ? void 0 : pK[1]) ?? null
    }
    const MK = /url\((?:(')([^']*)'|(")(.*?)"|([^)]*))\)/gm,
      OK = /^(?:[a-z+]+:)?\/\//i,
      dK = /^www\..*/i,
      fK = /^(data:)([^,]*),(.*)/i;

    function eK(KK, wK) {
      return (KK || "").replace(MK, ((KK, iK, pK, aK, AK, XK) => {
        const VK = pK || AK || XK,
          rK = iK || aK || "";
        if (!VK) return KK;
        if (OK.test(VK) || dK.test(VK)) return `url(${rK}${VK}${rK})`;
        if (fK.test(VK)) return `url(${rK}${VK}${rK})`;
        if ("/" === VK[0]) return `url(${rK}${function(KK){let wK="";return wK=KK.indexOf("//")>-1?KK.split("/").slice(0,3).join("/"):KK.split("/")[0],wK=wK.split("?")[0],wK}(wK)+VK}${rK})`;
        const QK = VK.split("#")[0],
          WK = VK.substring(QK.length),
          UK = wK.split("#")[0].split("/"),
          vK = QK.split("/");
        UK.pop();
        for (const wK of vK) "." !== wK && (".." === wK ? UK.pop() : UK.push(wK));
        return `url(${rK}${UK.join("/")}${WK}${rK})`
      }))
    }
    const oK = "(?:/\\*[^*]*\\*/)|[\\s;]",
      FK = new RegExp(`${oK}|\\b(0)px?`, "g"),
      ZK = new RegExp(oK, "g");

    function xK(KK) {
      return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? KK.replace(ZK, "") : KK.replace(FK, "$1")
    }

    function yK(KK, wK) {
      return function(KK, wK) {
        let iK = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const pK = Array.from(wK.childNodes),
          aK = [];
        let AK = 0;
        if (pK.length > 1 && KK && "string" === typeof KK) {
          let wK = xK(KK, iK);
          const XK = wK.length / KK.length;
          for (let VK = 1; VK < pK.length; VK++)
            if (pK[VK].textContent && "string" === typeof pK[VK].textContent) {
              const rK = xK(pK[VK].textContent, iK),
                QK = 100;
              let WK = 3;
              for (; WK < rK.length && (rK[WK].match(/[a-zA-Z0-9]/) || -1 !== rK.indexOf(rK.substring(0, WK), 1)); WK++);
              for (; WK < rK.length; WK++) {
                let UK = rK.substring(0, WK),
                  vK = wK.split(UK),
                  sK = -1;
                if (2 === vK.length) sK = vK[0].length;
                else if (vK.length > 2 && "" === vK[0] && "" !== pK[VK - 1].textContent) sK = wK.indexOf(UK, 1);
                else if (1 === vK.length) {
                  if (UK = UK.substring(0, UK.length - 1), vK = wK.split(UK), vK.length <= 1) return aK.push(KK), aK;
                  WK = QK + 1
                } else WK === rK.length - 1 && (sK = wK.indexOf(UK));
                if (vK.length >= 2 && WK > QK) {
                  const KK = pK[VK - 1].textContent;
                  if (KK && "string" === typeof KK) {
                    const iK = xK(KK).length;
                    sK = wK.indexOf(UK, iK)
                  } - 1 === sK && (sK = vK[0].length)
                }
                if (-1 !== sK) {
                  let VK = Math.floor(sK / XK);
                  for (; VK > 0 && VK < KK.length;) {
                    if (AK += 1, AK > 50 * pK.length) return aK.push(KK), aK;
                    const rK = xK(KK.substring(0, VK), iK);
                    if (rK.length === sK) {
                      aK.push(KK.substring(0, VK)), KK = KK.substring(VK), wK = wK.substring(sK);
                      break
                    }
                    rK.length < sK ? VK += Math.max(1, Math.floor((sK - rK.length) / XK)) : VK -= Math.max(1, Math.floor((rK.length - sK) * XK))
                  }
                  break
                }
              }
            }
        }
        return aK.push(KK), aK
      }(KK, wK).join("/* rr_split */")
    }
    let zK = 1;
    const SK = new RegExp("[^a-z0-9-_:]");

    function mK() {
      return zK++
    }
    let TK, GK;
    const EK = /^[^ \t\n\r\u000c]+/,
      kK = /^[, \t\n\r\u000c]+/;
    const lK = new WeakMap;

    function nK(KK, wK) {
      return wK && "" !== wK.trim() ? Kw(KK, wK) : wK
    }

    function BK(KK) {
      return Boolean("svg" === KK.tagName || KK.ownerSVGElement)
    }

    function Kw(KK, wK) {
      let iK = lK.get(KK);
      if (iK || (iK = KK.createElement("a"), lK.set(KK, iK)), wK) {
        if (wK.startsWith("blob:") || wK.startsWith("data:")) return wK
      } else wK = "";
      return iK.setAttribute("href", wK), iK.href
    }

    function ww(KK, wK, iK, pK) {
      return pK ? "src" === iK || "href" === iK && ("use" !== wK || "#" !== pK[0]) || "xlink:href" === iK && "#" !== pK[0] || "background" === iK && ["table", "td", "th"].includes(wK) ? nK(KK, pK) : "srcset" === iK ? function(KK, wK) {
        if ("" === wK.trim()) return wK;
        let iK = 0;

        function pK(KK) {
          let pK;
          const aK = KK.exec(wK.substring(iK));
          return aK ? (pK = aK[0], iK += pK.length, pK) : ""
        }
        const aK = [];
        for (; pK(kK), !(iK >= wK.length);) {
          let AK = pK(EK);
          if ("," === AK.slice(-1)) AK = nK(KK, AK.substring(0, AK.length - 1)), aK.push(AK);
          else {
            let pK = "";
            AK = nK(KK, AK);
            let XK = !1;
            for (;;) {
              const KK = wK.charAt(iK);
              if ("" === KK) {
                aK.push((AK + pK).trim());
                break
              }
              if (XK) ")" === KK && (XK = !1);
              else {
                if ("," === KK) {
                  iK += 1, aK.push((AK + pK).trim());
                  break
                }
                "(" === KK && (XK = !0)
              }
              pK += KK, iK += 1
            }
          }
        }
        return aK.join(", ")
      }(KK, pK) : "style" === iK ? eK(pK, Kw(KK)) : "object" === wK && "data" === iK ? nK(KK, pK) : pK : pK
    }

    function iw(KK, wK, iK) {
      return ["video", "audio"].includes(KK) && "autoplay" === bK(wK)
    }

    function pw(KK, wK, iK) {
      if (!KK) return !1;
      if (KK.nodeType !== KK.ELEMENT_NODE) return !!iK && pw(uK.parentNode(KK), wK, iK);
      for (let pK = KK.classList.length; pK--;) {
        const iK = KK.classList[pK];
        if (wK.test(iK)) return !0
      }
      return !!iK && pw(uK.parentNode(KK), wK, iK)
    }

    function aw(KK, wK, iK, pK) {
      let aK;
      if (YK(KK)) {
        if (aK = KK, !uK.childNodes(aK).length) return !1
      } else {
        if (null === uK.parentElement(KK)) return !1;
        aK = uK.parentElement(KK)
      }
      try {
        if ("string" === typeof wK) {
          if (pK) {
            if (aK.closest(`.${wK}`)) return !0
          } else if (aK.classList.contains(wK)) return !0
        } else if (pw(aK, wK, pK)) return !0;
        if (iK)
          if (pK) {
            if (aK.closest(iK)) return !0
          } else if (aK.matches(iK)) return !0
      } catch (AK) {}
      return !1
    }

    function Aw(KK, wK) {
      const {
        doc: iK,
        mirror: pK,
        blockClass: aK,
        blockSelector: AK,
        needsMask: XK,
        inlineStylesheet: VK,
        maskInputOptions: QK = {},
        maskTextFn: WK,
        maskInputFn: UK,
        dataURLOptions: vK = {},
        inlineImages: sK,
        recordCanvas: jK,
        keepIframeSrcFn: tK,
        newlyAddedElement: RK = !1,
        cssCaptured: cK = !1
      } = wK, PK = function(KK, wK) {
        if (!wK.hasNode(KK)) return;
        const iK = wK.getId(KK);
        return 1 === iK ? void 0 : iK
      }(iK, pK);
      switch (KK.nodeType) {
        case KK.DOCUMENT_NODE:
          return "CSS1Compat" !== KK.compatMode ? {
            type: rK.Document,
            childNodes: [],
            compatMode: KK.compatMode
          } : {
            type: rK.Document,
            childNodes: []
          };
        case KK.DOCUMENT_TYPE_NODE:
          return {
            type: rK.DocumentType, name: KK.name, publicId: KK.publicId, systemId: KK.systemId, rootId: PK
          };
        case KK.ELEMENT_NODE:
          return function(KK, wK) {
            const {
              doc: iK,
              blockClass: pK,
              blockSelector: aK,
              inlineStylesheet: AK,
              maskInputOptions: XK = {},
              maskInputFn: VK,
              dataURLOptions: QK = {},
              inlineImages: WK,
              recordCanvas: UK,
              keepIframeSrcFn: vK,
              newlyAddedElement: sK = !1,
              rootId: jK
            } = wK, tK = function(KK, wK, iK) {
              try {
                if ("string" === typeof wK) {
                  if (KK.classList.contains(wK)) return !0
                } else
                  for (let iK = KK.classList.length; iK--;) {
                    const pK = KK.classList[iK];
                    if (wK.test(pK)) return !0
                  }
                if (iK) return KK.matches(iK)
              } catch (pK) {}
              return !1
            }(KK, pK, aK), RK = function(KK) {
              if (KK instanceof HTMLFormElement) return "form";
              const wK = bK(KK.tagName);
              return SK.test(wK) ? "div" : wK
            }(KK);
            let cK = {};
            const PK = KK.attributes.length;
            for (let rK = 0; rK < PK; rK++) {
              const wK = KK.attributes[rK];
              iw(RK, wK.name, wK.value) || (cK[wK.name] = ww(iK, RK, bK(wK.name), wK.value))
            }
            if ("link" === RK && AK) {
              const wK = Array.from(iK.styleSheets).find((wK => wK.href === KK.href));
              let pK = null;
              wK && (pK = IK(wK)), pK && (delete cK.rel, delete cK.href, cK._cssText = pK)
            }
            if ("style" === RK && KK.sheet) {
              let wK = IK(KK.sheet);
              wK && (KK.childNodes.length > 1 && (wK = yK(wK, KK)), cK._cssText = wK)
            }
            if (["input", "textarea", "select"].includes(RK)) {
              const wK = KK.value,
                iK = KK.checked;
              "radio" !== cK.type && "checkbox" !== cK.type && "submit" !== cK.type && "button" !== cK.type && wK ? cK.value = NK({
                element: KK,
                type: DK(KK),
                tagName: RK,
                value: wK,
                maskInputOptions: XK,
                maskInputFn: VK
              }) : iK && (cK.checked = iK)
            }
            "option" === RK && (KK.selected && !XK.select ? cK.selected = !0 : delete cK.selected);
            "dialog" === RK && KK.open && (cK.rr_open_mode = KK.matches("dialog:modal") ? "modal" : "non-modal");
            if ("canvas" === RK && UK)
              if ("2d" === KK.__context)(function(KK) {
                const wK = KK.getContext("2d");
                if (!wK) return !0;
                for (let iK = 0; iK < KK.width; iK += 50)
                  for (let pK = 0; pK < KK.height; pK += 50) {
                    const aK = wK.getImageData,
                      AK = CK in aK ? aK[CK] : aK;
                    if (new Uint32Array(AK.call(wK, iK, pK, Math.min(50, KK.width - iK), Math.min(50, KK.height - pK)).data.buffer).some((KK => 0 !== KK))) return !1
                  }
                return !0
              })(KK) || (cK.rr_dataURL = KK.toDataURL(QK.type, QK.quality));
              else if (!("__context" in KK)) {
              const wK = KK.toDataURL(QK.type, QK.quality),
                pK = iK.createElement("canvas");
              pK.width = KK.width, pK.height = KK.height;
              wK !== pK.toDataURL(QK.type, QK.quality) && (cK.rr_dataURL = wK)
            }
            if ("img" === RK && WK) {
              TK || (TK = iK.createElement("canvas"), GK = TK.getContext("2d"));
              const wK = KK,
                pK = wK.currentSrc || wK.getAttribute("src") || "<unknown-src>",
                aK = wK.crossOrigin,
                AK = () => {
                  wK.removeEventListener("load", AK);
                  try {
                    TK.width = wK.naturalWidth, TK.height = wK.naturalHeight, GK.drawImage(wK, 0, 0), cK.rr_dataURL = TK.toDataURL(QK.type, QK.quality)
                  } catch (KK) {
                    if ("anonymous" !== wK.crossOrigin) return wK.crossOrigin = "anonymous", void(wK.complete && 0 !== wK.naturalWidth ? AK() : wK.addEventListener("load", AK));
                    console.warn(`Cannot inline img src=${pK}! Error: ${KK}`)
                  }
                  "anonymous" === wK.crossOrigin && (aK ? cK.crossOrigin = aK : wK.removeAttribute("crossorigin"))
                };
              wK.complete && 0 !== wK.naturalWidth ? AK() : wK.addEventListener("load", AK)
            }
            if (["audio", "video"].includes(RK)) {
              const wK = cK;
              wK.rr_mediaState = KK.paused ? "paused" : "played", wK.rr_mediaCurrentTime = KK.currentTime, wK.rr_mediaPlaybackRate = KK.playbackRate, wK.rr_mediaMuted = KK.muted, wK.rr_mediaLoop = KK.loop, wK.rr_mediaVolume = KK.volume
            }
            sK || (KK.scrollLeft && (cK.rr_scrollLeft = KK.scrollLeft), KK.scrollTop && (cK.rr_scrollTop = KK.scrollTop));
            if (tK) {
              const {
                width: wK,
                height: iK
              } = KK.getBoundingClientRect();
              cK = {
                class: cK.class,
                rr_width: `${wK}px`,
                rr_height: `${iK}px`
              }
            }
            "iframe" !== RK || vK(cK.src) || (KK.contentDocument || (cK.rr_src = cK.src), delete cK.src);
            let uK;
            try {
              customElements.get(RK) && (uK = !0)
            } catch (YK) {}
            return {
              type: rK.Element,
              tagName: RK,
              attributes: cK,
              childNodes: [],
              isSVG: BK(KK) || void 0,
              needBlock: tK,
              rootId: jK,
              isCustom: uK
            }
          }(KK, {
            doc: iK,
            blockClass: aK,
            blockSelector: AK,
            inlineStylesheet: VK,
            maskInputOptions: QK,
            maskInputFn: UK,
            dataURLOptions: vK,
            inlineImages: sK,
            recordCanvas: jK,
            keepIframeSrcFn: tK,
            newlyAddedElement: RK,
            rootId: PK
          });
        case KK.TEXT_NODE:
          return function(KK, wK) {
            const {
              needsMask: iK,
              maskTextFn: pK,
              rootId: aK,
              cssCaptured: AK
            } = wK, XK = uK.parentNode(KK), VK = XK && XK.tagName;
            let QK = "";
            const WK = "STYLE" === VK || void 0,
              UK = "SCRIPT" === VK || void 0;
            UK ? QK = "SCRIPT_PLACEHOLDER" : AK || (QK = uK.textContent(KK), WK && QK && (QK = eK(QK, Kw(wK.doc))));
            !WK && !UK && QK && iK && (QK = pK ? pK(QK, uK.parentElement(KK)) : QK.replace(/[\S]/g, "*"));
            return {
              type: rK.Text,
              textContent: QK || "",
              rootId: aK
            }
          }(KK, {
            doc: iK,
            needsMask: XK,
            maskTextFn: WK,
            rootId: PK,
            cssCaptured: cK
          });
        case KK.CDATA_SECTION_NODE:
          return {
            type: rK.CDATA, textContent: "", rootId: PK
          };
        case KK.COMMENT_NODE:
          return {
            type: rK.Comment, textContent: uK.textContent(KK) || "", rootId: PK
          };
        default:
          return !1
      }
    }

    function Xw(KK) {
      return void 0 === KK || null === KK ? "" : KK.toLowerCase()
    }

    function Vw(KK) {
      return !0 === KK || "all" === KK ? {
        script: !0,
        comment: !0,
        headFavicon: !0,
        headWhitespace: !0,
        headMetaSocial: !0,
        headMetaRobots: !0,
        headMetaHttpEquiv: !0,
        headMetaVerification: !0,
        headMetaAuthorship: "all" === KK,
        headMetaDescKeywords: "all" === KK,
        headTitleMutations: "all" === KK
      } : KK || {}
    }

    function rw(KK, wK) {
      const {
        doc: iK,
        mirror: pK,
        blockClass: aK,
        blockSelector: AK,
        maskTextClass: XK,
        maskTextSelector: VK,
        skipChild: QK = !1,
        inlineStylesheet: WK = !0,
        maskInputOptions: UK = {},
        maskTextFn: vK,
        maskInputFn: sK,
        slimDOMOptions: jK,
        dataURLOptions: tK = {},
        inlineImages: RK = !1,
        recordCanvas: cK = !1,
        onSerialize: PK,
        onIframeLoad: IK,
        iframeLoadTimeout: LK = 5e3,
        onStylesheetLoad: HK,
        stylesheetLoadTimeout: hK = 5e3,
        keepIframeSrcFn: NK = () => !1,
        newlyAddedElement: bK = !1,
        cssCaptured: CK = !1
      } = wK;
      let {
        needsMask: DK
      } = wK, {
        preserveWhiteSpace: MK = !0
      } = wK;
      if (!DK) {
        DK = aw(KK, XK, VK, void 0 === DK)
      }
      const OK = Aw(KK, {
        doc: iK,
        mirror: pK,
        blockClass: aK,
        blockSelector: AK,
        needsMask: DK,
        inlineStylesheet: WK,
        maskInputOptions: UK,
        maskTextFn: vK,
        maskInputFn: sK,
        dataURLOptions: tK,
        inlineImages: RK,
        recordCanvas: cK,
        keepIframeSrcFn: NK,
        newlyAddedElement: bK,
        cssCaptured: CK
      });
      if (!OK) return console.warn(KK, "not serialized"), null;
      let dK;
      dK = pK.hasNode(KK) ? pK.getId(KK) : function(KK, wK) {
        if (wK.comment && KK.type === rK.Comment) return !0;
        if (KK.type === rK.Element) {
          if (wK.script && ("script" === KK.tagName || "link" === KK.tagName && ("preload" === KK.attributes.rel && "script" === KK.attributes.as || "modulepreload" === KK.attributes.rel) || "link" === KK.tagName && "prefetch" === KK.attributes.rel && "string" === typeof KK.attributes.href && "js" === JK(KK.attributes.href))) return !0;
          if (wK.headFavicon && ("link" === KK.tagName && "shortcut icon" === KK.attributes.rel || "meta" === KK.tagName && (Xw(KK.attributes.name).match(/^msapplication-tile(image|color)$/) || "application-name" === Xw(KK.attributes.name) || "icon" === Xw(KK.attributes.rel) || "apple-touch-icon" === Xw(KK.attributes.rel) || "shortcut icon" === Xw(KK.attributes.rel)))) return !0;
          if ("meta" === KK.tagName) {
            if (wK.headMetaDescKeywords && Xw(KK.attributes.name).match(/^description|keywords$/)) return !0;
            if (wK.headMetaSocial && (Xw(KK.attributes.property).match(/^(og|twitter|fb):/) || Xw(KK.attributes.name).match(/^(og|twitter):/) || "pinterest" === Xw(KK.attributes.name))) return !0;
            if (wK.headMetaRobots && ("robots" === Xw(KK.attributes.name) || "googlebot" === Xw(KK.attributes.name) || "bingbot" === Xw(KK.attributes.name))) return !0;
            if (wK.headMetaHttpEquiv && void 0 !== KK.attributes["http-equiv"]) return !0;
            if (wK.headMetaAuthorship && ("author" === Xw(KK.attributes.name) || "generator" === Xw(KK.attributes.name) || "framework" === Xw(KK.attributes.name) || "publisher" === Xw(KK.attributes.name) || "progid" === Xw(KK.attributes.name) || Xw(KK.attributes.property).match(/^article:/) || Xw(KK.attributes.property).match(/^product:/))) return !0;
            if (wK.headMetaVerification && ("google-site-verification" === Xw(KK.attributes.name) || "yandex-verification" === Xw(KK.attributes.name) || "csrf-token" === Xw(KK.attributes.name) || "p:domain_verify" === Xw(KK.attributes.name) || "verify-v1" === Xw(KK.attributes.name) || "verification" === Xw(KK.attributes.name) || "shopify-checkout-api-token" === Xw(KK.attributes.name))) return !0
          }
        }
        return !1
      }(OK, jK) || !MK && OK.type === rK.Text && !OK.textContent.replace(/^\s+|\s+$/gm, "").length ? -2 : mK();
      const fK = Object.assign(OK, {
        id: dK
      });
      if (pK.add(KK, fK), -2 === dK) return null;
      PK && PK(KK);
      let eK = !QK;
      if (fK.type === rK.Element) {
        eK = eK && !fK.needBlock, delete fK.needBlock;
        const wK = uK.shadowRoot(KK);
        wK && gK(wK) && (fK.isShadowHost = !0)
      }
      if ((fK.type === rK.Document || fK.type === rK.Element) && eK) {
        jK.headWhitespace && fK.type === rK.Element && "head" === fK.tagName && (MK = !1);
        const wK = {
          doc: iK,
          mirror: pK,
          blockClass: aK,
          blockSelector: AK,
          needsMask: DK,
          maskTextClass: XK,
          maskTextSelector: VK,
          skipChild: QK,
          inlineStylesheet: WK,
          maskInputOptions: UK,
          maskTextFn: vK,
          maskInputFn: sK,
          slimDOMOptions: jK,
          dataURLOptions: tK,
          inlineImages: RK,
          recordCanvas: cK,
          preserveWhiteSpace: MK,
          onSerialize: PK,
          onIframeLoad: IK,
          iframeLoadTimeout: LK,
          onStylesheetLoad: HK,
          stylesheetLoadTimeout: hK,
          keepIframeSrcFn: NK,
          cssCaptured: !1
        };
        if (fK.type === rK.Element && "textarea" === fK.tagName && void 0 !== fK.attributes.value);
        else {
          fK.type === rK.Element && void 0 !== fK.attributes._cssText && "string" === typeof fK.attributes._cssText && (wK.cssCaptured = !0);
          for (const iK of Array.from(uK.childNodes(KK))) {
            const KK = rw(iK, wK);
            KK && fK.childNodes.push(KK)
          }
        }
        let qK = null;
        if (YK(KK) && (qK = uK.shadowRoot(KK)))
          for (const KK of Array.from(uK.childNodes(qK))) {
            const iK = rw(KK, wK);
            iK && (gK(qK) && (iK.isShadow = !0), fK.childNodes.push(iK))
          }
      }
      const oK = uK.parentNode(KK);
      return oK && qK(oK) && gK(oK) && (fK.isShadow = !0), fK.type === rK.Element && "iframe" === fK.tagName && function(KK, wK, iK) {
        const pK = KK.contentWindow;
        if (!pK) return;
        let aK, AK = !1;
        try {
          aK = pK.document.readyState
        } catch (VK) {
          return
        }
        if ("complete" !== aK) {
          const pK = setTimeout((() => {
            AK || (wK(), AK = !0)
          }), iK);
          return void KK.addEventListener("load", (() => {
            clearTimeout(pK), AK = !0, wK()
          }))
        }
        const XK = "about:blank";
        if (pK.location.href !== XK || KK.src === XK || "" === KK.src) return setTimeout(wK, 0), KK.addEventListener("load", wK);
        KK.addEventListener("load", wK)
      }(KK, (() => {
        const wK = KK.contentDocument;
        if (wK && IK) {
          const iK = rw(wK, {
            doc: wK,
            mirror: pK,
            blockClass: aK,
            blockSelector: AK,
            needsMask: DK,
            maskTextClass: XK,
            maskTextSelector: VK,
            skipChild: !1,
            inlineStylesheet: WK,
            maskInputOptions: UK,
            maskTextFn: vK,
            maskInputFn: sK,
            slimDOMOptions: jK,
            dataURLOptions: tK,
            inlineImages: RK,
            recordCanvas: cK,
            preserveWhiteSpace: MK,
            onSerialize: PK,
            onIframeLoad: IK,
            iframeLoadTimeout: LK,
            onStylesheetLoad: HK,
            stylesheetLoadTimeout: hK,
            keepIframeSrcFn: NK
          });
          iK && IK(KK, iK)
        }
      }), LK), fK.type === rK.Element && "link" === fK.tagName && "string" === typeof fK.attributes.rel && ("stylesheet" === fK.attributes.rel || "preload" === fK.attributes.rel && "string" === typeof fK.attributes.href && "css" === JK(fK.attributes.href)) && function(KK, wK, iK) {
        let pK, aK = !1;
        try {
          pK = KK.sheet
        } catch (XK) {
          return
        }
        if (pK) return;
        const AK = setTimeout((() => {
          aK || (wK(), aK = !0)
        }), iK);
        KK.addEventListener("load", (() => {
          clearTimeout(AK), aK = !0, wK()
        }))
      }(KK, (() => {
        if (HK) {
          const wK = rw(KK, {
            doc: iK,
            mirror: pK,
            blockClass: aK,
            blockSelector: AK,
            needsMask: DK,
            maskTextClass: XK,
            maskTextSelector: VK,
            skipChild: !1,
            inlineStylesheet: WK,
            maskInputOptions: UK,
            maskTextFn: vK,
            maskInputFn: sK,
            slimDOMOptions: jK,
            dataURLOptions: tK,
            inlineImages: RK,
            recordCanvas: cK,
            preserveWhiteSpace: MK,
            onSerialize: PK,
            onIframeLoad: IK,
            iframeLoadTimeout: LK,
            onStylesheetLoad: HK,
            stylesheetLoadTimeout: hK,
            keepIframeSrcFn: NK
          });
          wK && HK(KK, wK)
        }
      }), hK), fK
    }
    const Qw = new RegExp(/(max|min)-device-(width|height)/.source, "g"),
      Ww = {
        postcssPlugin: "postcss-custom-selectors",
        prepare: () => ({
          postcssPlugin: "postcss-custom-selectors",
          AtRule: function(KK) {
            KK.params.match(Qw) && (KK.params = KK.params.replace(Qw, "$1-$2"))
          }
        })
      },
      Uw = {
        postcssPlugin: "postcss-hover-classes",
        prepare: function() {
          const KK = [];
          return {
            Rule: function(wK) {
              -1 === KK.indexOf(wK) && (KK.push(wK), wK.selectors.forEach((function(KK) {
                KK.includes(":hover") && (wK.selector += ",\n" + KK.replace(/:hover/g, ".\\:hover"))
              })))
            }
          }
        }
      };

    function vw(KK) {
      return KK && KK.__esModule && Object.prototype.hasOwnProperty.call(KK, "default") ? KK.default : KK
    }

    function sw(KK) {
      if (KK.__esModule) return KK;
      var wK = KK.default;
      if ("function" == typeof wK) {
        var iK = function KK() {
          return this instanceof KK ? Reflect.construct(wK, arguments, this.constructor) : wK.apply(this, arguments)
        };
        iK.prototype = wK.prototype
      } else iK = {};
      return Object.defineProperty(iK, "__esModule", {
        value: !0
      }), Object.keys(KK).forEach((function(wK) {
        var pK = Object.getOwnPropertyDescriptor(KK, wK);
        Object.defineProperty(iK, wK, pK.get ? pK : {
          enumerable: !0,
          get: function() {
            return KK[wK]
          }
        })
      })), iK
    }
    var jw, tw = {
      exports: {}
    };

    function Rw() {
      if (jw) return tw.exports;
      jw = 1;
      var KK = String,
        wK = function() {
          return {
            isColorSupported: !1,
            reset: KK,
            bold: KK,
            dim: KK,
            italic: KK,
            underline: KK,
            inverse: KK,
            hidden: KK,
            strikethrough: KK,
            black: KK,
            red: KK,
            green: KK,
            yellow: KK,
            blue: KK,
            magenta: KK,
            cyan: KK,
            white: KK,
            gray: KK,
            bgBlack: KK,
            bgRed: KK,
            bgGreen: KK,
            bgYellow: KK,
            bgBlue: KK,
            bgMagenta: KK,
            bgCyan: KK,
            bgWhite: KK
          }
        };
      return tw.exports = wK(), tw.exports.createColors = wK, tw.exports
    }
    const Pw = sw(Object.freeze(Object.defineProperty({
      __proto__: null,
      default: {}
    }, Symbol.toStringTag, {
      value: "Module"
    })));
    var uw, Yw;

    function qw() {
      if (Yw) return uw;
      Yw = 1;
      let KK = Rw(),
        wK = Pw;
      class iK extends Error {
        constructor(KK, wK, pK, aK, AK, XK) {
          super(KK), this.name = "CssSyntaxError", this.reason = KK, AK && (this.file = AK), aK && (this.source = aK), XK && (this.plugin = XK), "undefined" !== typeof wK && "undefined" !== typeof pK && ("number" === typeof wK ? (this.line = wK, this.column = pK) : (this.line = wK.line, this.column = wK.column, this.endLine = pK.line, this.endColumn = pK.column)), this.setMessage(), Error.captureStackTrace && Error.captureStackTrace(this, iK)
        }
        setMessage() {
          this.message = this.plugin ? this.plugin + ": " : "", this.message += this.file ? this.file : "<css input>", "undefined" !== typeof this.line && (this.message += ":" + this.line + ":" + this.column), this.message += ": " + this.reason
        }
        showSourceCode(iK) {
          if (!this.source) return "";
          let pK = this.source;
          null == iK && (iK = KK.isColorSupported), wK && iK && (pK = wK(pK));
          let aK, AK, XK = pK.split(/\r?\n/),
            VK = Math.max(this.line - 3, 0),
            rK = Math.min(this.line + 2, XK.length),
            QK = String(rK).length;
          if (iK) {
            let {
              bold: wK,
              gray: iK,
              red: pK
            } = KK.createColors(!0);
            aK = KK => wK(pK(KK)), AK = KK => iK(KK)
          } else aK = AK = KK => KK;
          return XK.slice(VK, rK).map(((KK, wK) => {
            let iK = VK + 1 + wK,
              pK = " " + (" " + iK).slice(-QK) + " | ";
            if (iK === this.line) {
              let wK = AK(pK.replace(/\d/g, " ")) + KK.slice(0, this.column - 1).replace(/[^\t]/g, " ");
              return aK(">") + AK(pK) + KK + "\n " + wK + aK("^")
            }
            return " " + AK(pK) + KK
          })).join("\n")
        }
        toString() {
          let KK = this.showSourceCode();
          return KK && (KK = "\n\n" + KK + "\n"), this.name + ": " + this.message + KK
        }
      }
      return uw = iK, iK.default = iK, uw
    }
    var gw, Iw, Lw, Hw, hw, Nw, bw, Cw, Dw, Jw, Mw, Ow, dw, fw, ew, ow, Fw, Zw, xw, yw, zw, Sw, mw, Tw, Gw, Ew, kw, lw, nw, Bw, Ki, wi, ii, ai, Ai, Xi, Vi, ri, Qi, Wi, Ui, vi, si, ji, ti, Ri, ci, Pi, ui, Yi, qi, gi, Ii, Li = {};

    function Hi() {
      return gw || (gw = 1, Li.isClean = Symbol("isClean"), Li.my = Symbol("my")), Li
    }

    function Ni() {
      if (Lw) return Iw;
      Lw = 1;
      const KK = {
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
      class wK {
        constructor(KK) {
          this.builder = KK
        }
        atrule(KK, wK) {
          let iK = "@" + KK.name,
            pK = KK.params ? this.rawValue(KK, "params") : "";
          if ("undefined" !== typeof KK.raws.afterName ? iK += KK.raws.afterName : pK && (iK += " "), KK.nodes) this.block(KK, iK + pK);
          else {
            let aK = (KK.raws.between || "") + (wK ? ";" : "");
            this.builder(iK + pK + aK, KK)
          }
        }
        beforeAfter(KK, wK) {
          let iK;
          iK = "decl" === KK.type ? this.raw(KK, null, "beforeDecl") : "comment" === KK.type ? this.raw(KK, null, "beforeComment") : "before" === wK ? this.raw(KK, null, "beforeRule") : this.raw(KK, null, "beforeClose");
          let pK = KK.parent,
            aK = 0;
          for (; pK && "root" !== pK.type;) aK += 1, pK = pK.parent;
          if (iK.includes("\n")) {
            let wK = this.raw(KK, null, "indent");
            if (wK.length)
              for (let KK = 0; KK < aK; KK++) iK += wK
          }
          return iK
        }
        block(KK, wK) {
          let iK, pK = this.raw(KK, "between", "beforeOpen");
          this.builder(wK + pK + "{", KK, "start"), KK.nodes && KK.nodes.length ? (this.body(KK), iK = this.raw(KK, "after")) : iK = this.raw(KK, "after", "emptyBody"), iK && this.builder(iK), this.builder("}", KK, "end")
        }
        body(KK) {
          let wK = KK.nodes.length - 1;
          for (; wK > 0 && "comment" === KK.nodes[wK].type;) wK -= 1;
          let iK = this.raw(KK, "semicolon");
          for (let pK = 0; pK < KK.nodes.length; pK++) {
            let aK = KK.nodes[pK],
              AK = this.raw(aK, "before");
            AK && this.builder(AK), this.stringify(aK, wK !== pK || iK)
          }
        }
        comment(KK) {
          let wK = this.raw(KK, "left", "commentLeft"),
            iK = this.raw(KK, "right", "commentRight");
          this.builder("/*" + wK + KK.text + iK + "*/", KK)
        }
        decl(KK, wK) {
          let iK = this.raw(KK, "between", "colon"),
            pK = KK.prop + iK + this.rawValue(KK, "value");
          KK.important && (pK += KK.raws.important || " !important"), wK && (pK += ";"), this.builder(pK, KK)
        }
        document(KK) {
          this.body(KK)
        }
        raw(wK, iK, pK) {
          let aK;
          if (pK || (pK = iK), iK && (aK = wK.raws[iK], "undefined" !== typeof aK)) return aK;
          let AK = wK.parent;
          if ("before" === pK) {
            if (!AK || "root" === AK.type && AK.first === wK) return "";
            if (AK && "document" === AK.type) return ""
          }
          if (!AK) return KK[pK];
          let XK = wK.root();
          if (XK.rawCache || (XK.rawCache = {}), "undefined" !== typeof XK.rawCache[pK]) return XK.rawCache[pK];
          if ("before" === pK || "after" === pK) return this.beforeAfter(wK, pK);
          {
            let KK = "raw" + ((VK = pK)[0].toUpperCase() + VK.slice(1));
            this[KK] ? aK = this[KK](XK, wK) : XK.walk((KK => {
              if (aK = KK.raws[iK], "undefined" !== typeof aK) return !1
            }))
          }
          var VK;
          return "undefined" === typeof aK && (aK = KK[pK]), XK.rawCache[pK] = aK, aK
        }
        rawBeforeClose(KK) {
          let wK;
          return KK.walk((KK => {
            if (KK.nodes && KK.nodes.length > 0 && "undefined" !== typeof KK.raws.after) return wK = KK.raws.after, wK.includes("\n") && (wK = wK.replace(/[^\n]+$/, "")), !1
          })), wK && (wK = wK.replace(/\S/g, "")), wK
        }
        rawBeforeComment(KK, wK) {
          let iK;
          return KK.walkComments((KK => {
            if ("undefined" !== typeof KK.raws.before) return iK = KK.raws.before, iK.includes("\n") && (iK = iK.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof iK ? iK = this.raw(wK, null, "beforeDecl") : iK && (iK = iK.replace(/\S/g, "")), iK
        }
        rawBeforeDecl(KK, wK) {
          let iK;
          return KK.walkDecls((KK => {
            if ("undefined" !== typeof KK.raws.before) return iK = KK.raws.before, iK.includes("\n") && (iK = iK.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof iK ? iK = this.raw(wK, null, "beforeRule") : iK && (iK = iK.replace(/\S/g, "")), iK
        }
        rawBeforeOpen(KK) {
          let wK;
          return KK.walk((KK => {
            if ("decl" !== KK.type && (wK = KK.raws.between, "undefined" !== typeof wK)) return !1
          })), wK
        }
        rawBeforeRule(KK) {
          let wK;
          return KK.walk((iK => {
            if (iK.nodes && (iK.parent !== KK || KK.first !== iK) && "undefined" !== typeof iK.raws.before) return wK = iK.raws.before, wK.includes("\n") && (wK = wK.replace(/[^\n]+$/, "")), !1
          })), wK && (wK = wK.replace(/\S/g, "")), wK
        }
        rawColon(KK) {
          let wK;
          return KK.walkDecls((KK => {
            if ("undefined" !== typeof KK.raws.between) return wK = KK.raws.between.replace(/[^\s:]/g, ""), !1
          })), wK
        }
        rawEmptyBody(KK) {
          let wK;
          return KK.walk((KK => {
            if (KK.nodes && 0 === KK.nodes.length && (wK = KK.raws.after, "undefined" !== typeof wK)) return !1
          })), wK
        }
        rawIndent(KK) {
          if (KK.raws.indent) return KK.raws.indent;
          let wK;
          return KK.walk((iK => {
            let pK = iK.parent;
            if (pK && pK !== KK && pK.parent && pK.parent === KK && "undefined" !== typeof iK.raws.before) {
              let KK = iK.raws.before.split("\n");
              return wK = KK[KK.length - 1], wK = wK.replace(/\S/g, ""), !1
            }
          })), wK
        }
        rawSemicolon(KK) {
          let wK;
          return KK.walk((KK => {
            if (KK.nodes && KK.nodes.length && "decl" === KK.last.type && (wK = KK.raws.semicolon, "undefined" !== typeof wK)) return !1
          })), wK
        }
        rawValue(KK, wK) {
          let iK = KK[wK],
            pK = KK.raws[wK];
          return pK && pK.value === iK ? pK.raw : iK
        }
        root(KK) {
          this.body(KK), KK.raws.after && this.builder(KK.raws.after)
        }
        rule(KK) {
          this.block(KK, this.rawValue(KK, "selector")), KK.raws.ownSemicolon && this.builder(KK.raws.ownSemicolon, KK, "end")
        }
        stringify(KK, wK) {
          if (!this[KK.type]) throw new Error("Unknown AST node type " + KK.type + ". Maybe you need to change PostCSS stringifier.");
          this[KK.type](KK, wK)
        }
      }
      return Iw = wK, wK.default = wK, Iw
    }

    function bi() {
      if (hw) return Hw;
      hw = 1;
      let KK = Ni();

      function wK(wK, iK) {
        new KK(iK).stringify(wK)
      }
      return Hw = wK, wK.default = wK, Hw
    }

    function Ci() {
      if (bw) return Nw;
      bw = 1;
      let {
        isClean: KK,
        my: wK
      } = Hi(), iK = qw(), pK = Ni(), aK = bi();

      function AK(KK, wK) {
        let iK = new KK.constructor;
        for (let pK in KK) {
          if (!Object.prototype.hasOwnProperty.call(KK, pK)) continue;
          if ("proxyCache" === pK) continue;
          let aK = KK[pK],
            XK = typeof aK;
          "parent" === pK && "object" === XK ? wK && (iK[pK] = wK) : "source" === pK ? iK[pK] = aK : Array.isArray(aK) ? iK[pK] = aK.map((KK => AK(KK, iK))) : ("object" === XK && null !== aK && (aK = AK(aK)), iK[pK] = aK)
        }
        return iK
      }
      class XK {
        constructor() {
          let iK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          this.raws = {}, this[KK] = !1, this[wK] = !0;
          for (let KK in iK)
            if ("nodes" === KK) {
              this.nodes = [];
              for (let wK of iK[KK]) "function" === typeof wK.clone ? this.append(wK.clone()) : this.append(wK)
            } else this[KK] = iK[KK]
        }
        addToError(KK) {
          if (KK.postcssNode = this, KK.stack && this.source && /\n\s{4}at /.test(KK.stack)) {
            let wK = this.source;
            KK.stack = KK.stack.replace(/\n\s{4}at /, `$&${wK.input.from}:${wK.start.line}:${wK.start.column}$&`)
          }
          return KK
        }
        after(KK) {
          return this.parent.insertAfter(this, KK), this
        }
        assign() {
          let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          for (let wK in KK) this[wK] = KK[wK];
          return this
        }
        before(KK) {
          return this.parent.insertBefore(this, KK), this
        }
        cleanRaws(KK) {
          delete this.raws.before, delete this.raws.after, KK || delete this.raws.between
        }
        clone() {
          let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            wK = AK(this);
          for (let iK in KK) wK[iK] = KK[iK];
          return wK
        }
        cloneAfter() {
          let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            wK = this.clone(KK);
          return this.parent.insertAfter(this, wK), wK
        }
        cloneBefore() {
          let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            wK = this.clone(KK);
          return this.parent.insertBefore(this, wK), wK
        }
        error(KK) {
          let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.source) {
            let {
              end: iK,
              start: pK
            } = this.rangeBy(wK);
            return this.source.input.error(KK, {
              column: pK.column,
              line: pK.line
            }, {
              column: iK.column,
              line: iK.line
            }, wK)
          }
          return new iK(KK)
        }
        getProxyProcessor() {
          return {
            get: (KK, wK) => "proxyOf" === wK ? KK : "root" === wK ? () => KK.root().toProxy() : KK[wK],
            set: (KK, wK, iK) => (KK[wK] === iK || (KK[wK] = iK, "prop" !== wK && "value" !== wK && "name" !== wK && "params" !== wK && "important" !== wK && "text" !== wK || KK.markDirty()), !0)
          }
        }
        markDirty() {
          if (this[KK]) {
            this[KK] = !1;
            let wK = this;
            for (; wK = wK.parent;) wK[KK] = !1
          }
        }
        next() {
          if (!this.parent) return;
          let KK = this.parent.index(this);
          return this.parent.nodes[KK + 1]
        }
        positionBy(KK, wK) {
          let iK = this.source.start;
          if (KK.index) iK = this.positionInside(KK.index, wK);
          else if (KK.word) {
            let pK = (wK = this.toString()).indexOf(KK.word); - 1 !== pK && (iK = this.positionInside(pK, wK))
          }
          return iK
        }
        positionInside(KK, wK) {
          let iK = wK || this.toString(),
            pK = this.source.start.column,
            aK = this.source.start.line;
          for (let AK = 0; AK < KK; AK++) "\n" === iK[AK] ? (pK = 1, aK += 1) : pK += 1;
          return {
            column: pK,
            line: aK
          }
        }
        prev() {
          if (!this.parent) return;
          let KK = this.parent.index(this);
          return this.parent.nodes[KK - 1]
        }
        rangeBy(KK) {
          let wK = {
              column: this.source.start.column,
              line: this.source.start.line
            },
            iK = this.source.end ? {
              column: this.source.end.column + 1,
              line: this.source.end.line
            } : {
              column: wK.column + 1,
              line: wK.line
            };
          if (KK.word) {
            let pK = this.toString(),
              aK = pK.indexOf(KK.word); - 1 !== aK && (wK = this.positionInside(aK, pK), iK = this.positionInside(aK + KK.word.length, pK))
          } else KK.start ? wK = {
            column: KK.start.column,
            line: KK.start.line
          } : KK.index && (wK = this.positionInside(KK.index)), KK.end ? iK = {
            column: KK.end.column,
            line: KK.end.line
          } : "number" === typeof KK.endIndex ? iK = this.positionInside(KK.endIndex) : KK.index && (iK = this.positionInside(KK.index + 1));
          return (iK.line < wK.line || iK.line === wK.line && iK.column <= wK.column) && (iK = {
            column: wK.column + 1,
            line: wK.line
          }), {
            end: iK,
            start: wK
          }
        }
        raw(KK, wK) {
          return (new pK).raw(this, KK, wK)
        }
        remove() {
          return this.parent && this.parent.removeChild(this), this.parent = void 0, this
        }
        replaceWith() {
          if (this.parent) {
            let pK = this,
              aK = !1;
            for (var KK = arguments.length, wK = new Array(KK), iK = 0; iK < KK; iK++) wK[iK] = arguments[iK];
            for (let KK of wK) KK === this ? aK = !0 : aK ? (this.parent.insertAfter(pK, KK), pK = KK) : this.parent.insertBefore(pK, KK);
            aK || this.remove()
          }
          return this
        }
        root() {
          let KK = this;
          for (; KK.parent && "document" !== KK.parent.type;) KK = KK.parent;
          return KK
        }
        toJSON(KK, wK) {
          let iK = {},
            pK = null == wK;
          wK = wK || new Map;
          let aK = 0;
          for (let AK in this) {
            if (!Object.prototype.hasOwnProperty.call(this, AK)) continue;
            if ("parent" === AK || "proxyCache" === AK) continue;
            let KK = this[AK];
            if (Array.isArray(KK)) iK[AK] = KK.map((KK => "object" === typeof KK && KK.toJSON ? KK.toJSON(null, wK) : KK));
            else if ("object" === typeof KK && KK.toJSON) iK[AK] = KK.toJSON(null, wK);
            else if ("source" === AK) {
              let pK = wK.get(KK.input);
              null == pK && (pK = aK, wK.set(KK.input, aK), aK++), iK[AK] = {
                end: KK.end,
                inputId: pK,
                start: KK.start
              }
            } else iK[AK] = KK
          }
          return pK && (iK.inputs = [...wK.keys()].map((KK => KK.toJSON()))), iK
        }
        toProxy() {
          return this.proxyCache || (this.proxyCache = new Proxy(this, this.getProxyProcessor())), this.proxyCache
        }
        toString() {
          let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : aK;
          KK.stringify && (KK = KK.stringify);
          let wK = "";
          return KK(this, (KK => {
            wK += KK
          })), wK
        }
        warn(KK, wK, iK) {
          let pK = {
            node: this
          };
          for (let aK in iK) pK[aK] = iK[aK];
          return KK.warn(wK, pK)
        }
        get proxyOf() {
          return this
        }
      }
      return Nw = XK, XK.default = XK, Nw
    }

    function Di() {
      if (Dw) return Cw;
      Dw = 1;
      let KK = Ci();
      class wK extends KK {
        constructor(KK) {
          KK && "undefined" !== typeof KK.value && "string" !== typeof KK.value && (KK = {
            ...KK,
            value: String(KK.value)
          }), super(KK), this.type = "decl"
        }
        get variable() {
          return this.prop.startsWith("--") || "$" === this.prop[0]
        }
      }
      return Cw = wK, wK.default = wK, Cw
    }

    function Ji() {
      if (Mw) return Jw;
      Mw = 1;
      return Jw = {
        nanoid: function() {
          let KK = "",
            wK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 21;
          for (; wK--;) KK += "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict" [64 * Math.random() | 0];
          return KK
        },
        customAlphabet: function(KK) {
          let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 21;
          return function() {
            let iK = "",
              pK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : wK;
            for (; pK--;) iK += KK[Math.random() * KK.length | 0];
            return iK
          }
        }
      }, Jw
    }

    function Mi() {
      if (dw) return Ow;
      dw = 1;
      let {
        SourceMapConsumer: KK,
        SourceMapGenerator: wK
      } = Pw, {
        existsSync: iK,
        readFileSync: pK
      } = Pw, {
        dirname: aK,
        join: AK
      } = Pw;
      class XK {
        constructor(KK, wK) {
          if (!1 === wK.map) return;
          this.loadAnnotation(KK), this.inline = this.startWith(this.annotation, "data:");
          let iK = wK.map ? wK.map.prev : void 0,
            pK = this.loadMap(wK.from, iK);
          !this.mapFile && wK.from && (this.mapFile = wK.from), this.mapFile && (this.root = aK(this.mapFile)), pK && (this.text = pK)
        }
        consumer() {
          return this.consumerCache || (this.consumerCache = new KK(this.text)), this.consumerCache
        }
        decodeInline(KK) {
          if (/^data:application\/json;charset=utf-?8,/.test(KK) || /^data:application\/json,/.test(KK)) return decodeURIComponent(KK.substr(RegExp.lastMatch.length));
          if (/^data:application\/json;charset=utf-?8;base64,/.test(KK) || /^data:application\/json;base64,/.test(KK)) return wK = KK.substr(RegExp.lastMatch.length), Buffer ? Buffer.from(wK, "base64").toString() : window.atob(wK);
          var wK;
          let iK = KK.match(/data:application\/json;([^,]+),/)[1];
          throw new Error("Unsupported source map encoding " + iK)
        }
        getAnnotationURL(KK) {
          return KK.replace(/^\/\*\s*# sourceMappingURL=/, "").trim()
        }
        isMap(KK) {
          return "object" === typeof KK && ("string" === typeof KK.mappings || "string" === typeof KK._mappings || Array.isArray(KK.sections))
        }
        loadAnnotation(KK) {
          let wK = KK.match(/\/\*\s*# sourceMappingURL=/gm);
          if (!wK) return;
          let iK = KK.lastIndexOf(wK.pop()),
            pK = KK.indexOf("*/", iK);
          iK > -1 && pK > -1 && (this.annotation = this.getAnnotationURL(KK.substring(iK, pK)))
        }
        loadFile(KK) {
          if (this.root = aK(KK), iK(KK)) return this.mapFile = KK, pK(KK, "utf-8").toString().trim()
        }
        loadMap(iK, pK) {
          if (!1 === pK) return !1;
          if (pK) {
            if ("string" === typeof pK) return pK;
            if ("function" !== typeof pK) {
              if (pK instanceof KK) return wK.fromSourceMap(pK).toString();
              if (pK instanceof wK) return pK.toString();
              if (this.isMap(pK)) return JSON.stringify(pK);
              throw new Error("Unsupported previous source map format: " + pK.toString())
            } {
              let KK = pK(iK);
              if (KK) {
                let wK = this.loadFile(KK);
                if (!wK) throw new Error("Unable to load previous source map: " + KK.toString());
                return wK
              }
            }
          } else {
            if (this.inline) return this.decodeInline(this.annotation);
            if (this.annotation) {
              let KK = this.annotation;
              return iK && (KK = AK(aK(iK), KK)), this.loadFile(KK)
            }
          }
        }
        startWith(KK, wK) {
          return !!KK && KK.substr(0, wK.length) === wK
        }
        withContent() {
          return !!(this.consumer().sourcesContent && this.consumer().sourcesContent.length > 0)
        }
      }
      return Ow = XK, XK.default = XK, Ow
    }

    function Oi() {
      if (ew) return fw;
      ew = 1;
      let {
        SourceMapConsumer: KK,
        SourceMapGenerator: wK
      } = Pw, {
        fileURLToPath: iK,
        pathToFileURL: pK
      } = Pw, {
        isAbsolute: aK,
        resolve: AK
      } = Pw, {
        nanoid: XK
      } = Ji(), VK = Pw, rK = qw(), QK = Mi(), WK = Symbol("fromOffsetCache"), UK = Boolean(KK && wK), vK = Boolean(AK && aK);
      class sK {
        constructor(KK) {
          let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (null === KK || "undefined" === typeof KK || "object" === typeof KK && !KK.toString) throw new Error(`PostCSS received ${KK} instead of CSS string`);
          if (this.css = KK.toString(), "\ufeff" === this.css[0] || "\ufffe" === this.css[0] ? (this.hasBOM = !0, this.css = this.css.slice(1)) : this.hasBOM = !1, wK.from && (!vK || /^\w+:\/\//.test(wK.from) || aK(wK.from) ? this.file = wK.from : this.file = AK(wK.from)), vK && UK) {
            let KK = new QK(this.css, wK);
            if (KK.text) {
              this.map = KK;
              let wK = KK.consumer().file;
              !this.file && wK && (this.file = this.mapResolve(wK))
            }
          }
          this.file || (this.id = "<input css " + XK(6) + ">"), this.map && (this.map.file = this.from)
        }
        error(KK, wK, iK) {
          let aK, AK, XK, VK = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
          if (wK && "object" === typeof wK) {
            let KK = wK,
              pK = iK;
            if ("number" === typeof KK.offset) {
              let pK = this.fromOffset(KK.offset);
              wK = pK.line, iK = pK.col
            } else wK = KK.line, iK = KK.column;
            if ("number" === typeof pK.offset) {
              let KK = this.fromOffset(pK.offset);
              AK = KK.line, XK = KK.col
            } else AK = pK.line, XK = pK.column
          } else if (!iK) {
            let KK = this.fromOffset(wK);
            wK = KK.line, iK = KK.col
          }
          let QK = this.origin(wK, iK, AK, XK);
          return aK = QK ? new rK(KK, void 0 === QK.endLine ? QK.line : {
            column: QK.column,
            line: QK.line
          }, void 0 === QK.endLine ? QK.column : {
            column: QK.endColumn,
            line: QK.endLine
          }, QK.source, QK.file, VK.plugin) : new rK(KK, void 0 === AK ? wK : {
            column: iK,
            line: wK
          }, void 0 === AK ? iK : {
            column: XK,
            line: AK
          }, this.css, this.file, VK.plugin), aK.input = {
            column: iK,
            endColumn: XK,
            endLine: AK,
            line: wK,
            source: this.css
          }, this.file && (pK && (aK.input.url = pK(this.file).toString()), aK.input.file = this.file), aK
        }
        fromOffset(KK) {
          let wK, iK;
          if (this[WK]) iK = this[WK];
          else {
            let KK = this.css.split("\n");
            iK = new Array(KK.length);
            let wK = 0;
            for (let pK = 0, aK = KK.length; pK < aK; pK++) iK[pK] = wK, wK += KK[pK].length + 1;
            this[WK] = iK
          }
          wK = iK[iK.length - 1];
          let pK = 0;
          if (KK >= wK) pK = iK.length - 1;
          else {
            let wK, aK = iK.length - 2;
            for (; pK < aK;)
              if (wK = pK + (aK - pK >> 1), KK < iK[wK]) aK = wK - 1;
              else {
                if (!(KK >= iK[wK + 1])) {
                  pK = wK;
                  break
                }
                pK = wK + 1
              }
          }
          return {
            col: KK - iK[pK] + 1,
            line: pK + 1
          }
        }
        mapResolve(KK) {
          return /^\w+:\/\//.test(KK) ? KK : AK(this.map.consumer().sourceRoot || this.map.root || ".", KK)
        }
        origin(KK, wK, AK, XK) {
          if (!this.map) return !1;
          let VK, rK, QK = this.map.consumer(),
            WK = QK.originalPositionFor({
              column: wK,
              line: KK
            });
          if (!WK.source) return !1;
          "number" === typeof AK && (VK = QK.originalPositionFor({
            column: XK,
            line: AK
          })), rK = aK(WK.source) ? pK(WK.source) : new URL(WK.source, this.map.consumer().sourceRoot || pK(this.map.mapFile));
          let UK = {
            column: WK.column,
            endColumn: VK && VK.column,
            endLine: VK && VK.line,
            line: WK.line,
            url: rK.toString()
          };
          if ("file:" === rK.protocol) {
            if (!iK) throw new Error("file: protocol is not available in this PostCSS build");
            UK.file = iK(rK)
          }
          let vK = QK.sourceContentFor(WK.source);
          return vK && (UK.source = vK), UK
        }
        toJSON() {
          let KK = {};
          for (let wK of ["hasBOM", "css", "file", "id"]) null != this[wK] && (KK[wK] = this[wK]);
          return this.map && (KK.map = {
            ...this.map
          }, KK.map.consumerCache && (KK.map.consumerCache = void 0)), KK
        }
        get from() {
          return this.file || this.id
        }
      }
      return fw = sK, sK.default = sK, VK && VK.registerInput && VK.registerInput(sK), fw
    }

    function di() {
      if (Fw) return ow;
      Fw = 1;
      let {
        SourceMapConsumer: KK,
        SourceMapGenerator: wK
      } = Pw, {
        dirname: iK,
        relative: pK,
        resolve: aK,
        sep: AK
      } = Pw, {
        pathToFileURL: XK
      } = Pw, VK = Oi(), rK = Boolean(KK && wK), QK = Boolean(iK && aK && pK && AK);
      return ow = class {
        constructor(KK, wK, iK, pK) {
          this.stringify = KK, this.mapOpts = iK.map || {}, this.root = wK, this.opts = iK, this.css = pK, this.originalCSS = pK, this.usesFileUrls = !this.mapOpts.from && this.mapOpts.absolute, this.memoizedFileURLs = new Map, this.memoizedPaths = new Map, this.memoizedURLs = new Map
        }
        addAnnotation() {
          let KK;
          KK = this.isInline() ? "data:application/json;base64," + this.toBase64(this.map.toString()) : "string" === typeof this.mapOpts.annotation ? this.mapOpts.annotation : "function" === typeof this.mapOpts.annotation ? this.mapOpts.annotation(this.opts.to, this.root) : this.outputFile() + ".map";
          let wK = "\n";
          this.css.includes("\r\n") && (wK = "\r\n"), this.css += wK + "/*# sourceMappingURL=" + KK + " */"
        }
        applyPrevMaps() {
          for (let wK of this.previous()) {
            let pK, aK = this.toUrl(this.path(wK.file)),
              AK = wK.root || iK(wK.file);
            !1 === this.mapOpts.sourcesContent ? (pK = new KK(wK.text), pK.sourcesContent && (pK.sourcesContent = null)) : pK = wK.consumer(), this.map.applySourceMap(pK, aK, this.toUrl(this.path(AK)))
          }
        }
        clearAnnotation() {
          if (!1 !== this.mapOpts.annotation)
            if (this.root) {
              let KK;
              for (let wK = this.root.nodes.length - 1; wK >= 0; wK--) KK = this.root.nodes[wK], "comment" === KK.type && 0 === KK.text.indexOf("# sourceMappingURL=") && this.root.removeChild(wK)
            } else this.css && (this.css = this.css.replace(/\n*?\/\*#[\S\s]*?\*\/$/gm, ""))
        }
        generate() {
          if (this.clearAnnotation(), QK && rK && this.isMap()) return this.generateMap();
          {
            let KK = "";
            return this.stringify(this.root, (wK => {
              KK += wK
            })), [KK]
          }
        }
        generateMap() {
          if (this.root) this.generateString();
          else if (1 === this.previous().length) {
            let KK = this.previous()[0].consumer();
            KK.file = this.outputFile(), this.map = wK.fromSourceMap(KK, {
              ignoreInvalidMapping: !0
            })
          } else this.map = new wK({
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
          this.css = "", this.map = new wK({
            file: this.outputFile(),
            ignoreInvalidMapping: !0
          });
          let KK, iK, pK = 1,
            aK = 1,
            AK = "<no source>",
            XK = {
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
          this.stringify(this.root, ((wK, VK, rK) => {
            if (this.css += wK, VK && "end" !== rK && (XK.generated.line = pK, XK.generated.column = aK - 1, VK.source && VK.source.start ? (XK.source = this.sourcePath(VK), XK.original.line = VK.source.start.line, XK.original.column = VK.source.start.column - 1, this.map.addMapping(XK)) : (XK.source = AK, XK.original.line = 1, XK.original.column = 0, this.map.addMapping(XK))), KK = wK.match(/\n/g), KK ? (pK += KK.length, iK = wK.lastIndexOf("\n"), aK = wK.length - iK) : aK += wK.length, VK && "start" !== rK) {
              let KK = VK.parent || {
                raws: {}
              };
              ("decl" === VK.type || "atrule" === VK.type && !VK.nodes) && VK === KK.last && !KK.raws.semicolon || (VK.source && VK.source.end ? (XK.source = this.sourcePath(VK), XK.original.line = VK.source.end.line, XK.original.column = VK.source.end.column - 1, XK.generated.line = pK, XK.generated.column = aK - 2, this.map.addMapping(XK)) : (XK.source = AK, XK.original.line = 1, XK.original.column = 0, XK.generated.line = pK, XK.generated.column = aK - 1, this.map.addMapping(XK)))
            }
          }))
        }
        isAnnotation() {
          return !!this.isInline() || ("undefined" !== typeof this.mapOpts.annotation ? this.mapOpts.annotation : !this.previous().length || this.previous().some((KK => KK.annotation)))
        }
        isInline() {
          if ("undefined" !== typeof this.mapOpts.inline) return this.mapOpts.inline;
          let KK = this.mapOpts.annotation;
          return ("undefined" === typeof KK || !0 === KK) && (!this.previous().length || this.previous().some((KK => KK.inline)))
        }
        isMap() {
          return "undefined" !== typeof this.opts.map ? !!this.opts.map : this.previous().length > 0
        }
        isSourcesContent() {
          return "undefined" !== typeof this.mapOpts.sourcesContent ? this.mapOpts.sourcesContent : !this.previous().length || this.previous().some((KK => KK.withContent()))
        }
        outputFile() {
          return this.opts.to ? this.path(this.opts.to) : this.opts.from ? this.path(this.opts.from) : "to.css"
        }
        path(KK) {
          if (this.mapOpts.absolute) return KK;
          if (60 === KK.charCodeAt(0)) return KK;
          if (/^\w+:\/\//.test(KK)) return KK;
          let wK = this.memoizedPaths.get(KK);
          if (wK) return wK;
          let AK = this.opts.to ? iK(this.opts.to) : ".";
          "string" === typeof this.mapOpts.annotation && (AK = iK(aK(AK, this.mapOpts.annotation)));
          let XK = pK(AK, KK);
          return this.memoizedPaths.set(KK, XK), XK
        }
        previous() {
          if (!this.previousMaps)
            if (this.previousMaps = [], this.root) this.root.walk((KK => {
              if (KK.source && KK.source.input.map) {
                let wK = KK.source.input.map;
                this.previousMaps.includes(wK) || this.previousMaps.push(wK)
              }
            }));
            else {
              let KK = new VK(this.originalCSS, this.opts);
              KK.map && this.previousMaps.push(KK.map)
            } return this.previousMaps
        }
        setSourcesContent() {
          let KK = {};
          if (this.root) this.root.walk((wK => {
            if (wK.source) {
              let iK = wK.source.input.from;
              if (iK && !KK[iK]) {
                KK[iK] = !0;
                let pK = this.usesFileUrls ? this.toFileUrl(iK) : this.toUrl(this.path(iK));
                this.map.setSourceContent(pK, wK.source.input.css)
              }
            }
          }));
          else if (this.css) {
            let KK = this.opts.from ? this.toUrl(this.path(this.opts.from)) : "<no source>";
            this.map.setSourceContent(KK, this.css)
          }
        }
        sourcePath(KK) {
          return this.mapOpts.from ? this.toUrl(this.mapOpts.from) : this.usesFileUrls ? this.toFileUrl(KK.source.input.from) : this.toUrl(this.path(KK.source.input.from))
        }
        toBase64(KK) {
          return Buffer ? Buffer.from(KK).toString("base64") : window.btoa(unescape(encodeURIComponent(KK)))
        }
        toFileUrl(KK) {
          let wK = this.memoizedFileURLs.get(KK);
          if (wK) return wK;
          if (XK) {
            let wK = XK(KK).toString();
            return this.memoizedFileURLs.set(KK, wK), wK
          }
          throw new Error("`map.absolute` option is not available in this PostCSS build")
        }
        toUrl(KK) {
          let wK = this.memoizedURLs.get(KK);
          if (wK) return wK;
          "\\" === AK && (KK = KK.replace(/\\/g, "/"));
          let iK = encodeURI(KK).replace(/[#?]/g, encodeURIComponent);
          return this.memoizedURLs.set(KK, iK), iK
        }
      }
    }

    function fi() {
      if (xw) return Zw;
      xw = 1;
      let KK = Ci();
      class wK extends KK {
        constructor(KK) {
          super(KK), this.type = "comment"
        }
      }
      return Zw = wK, wK.default = wK, Zw
    }

    function ei() {
      if (zw) return yw;
      zw = 1;
      let KK, wK, iK, pK, {
          isClean: aK,
          my: AK
        } = Hi(),
        XK = Di(),
        VK = fi(),
        rK = Ci();

      function QK(KK) {
        return KK.map((KK => (KK.nodes && (KK.nodes = QK(KK.nodes)), delete KK.source, KK)))
      }

      function WK(KK) {
        if (KK[aK] = !1, KK.proxyOf.nodes)
          for (let wK of KK.proxyOf.nodes) WK(wK)
      }
      class UK extends rK {
        append() {
          for (var KK = arguments.length, wK = new Array(KK), iK = 0; iK < KK; iK++) wK[iK] = arguments[iK];
          for (let pK of wK) {
            let KK = this.normalize(pK, this.last);
            for (let wK of KK) this.proxyOf.nodes.push(wK)
          }
          return this.markDirty(), this
        }
        cleanRaws(KK) {
          if (super.cleanRaws(KK), this.nodes)
            for (let wK of this.nodes) wK.cleanRaws(KK)
        }
        each(KK) {
          if (!this.proxyOf.nodes) return;
          let wK, iK, pK = this.getIterator();
          for (; this.indexes[pK] < this.proxyOf.nodes.length && (wK = this.indexes[pK], iK = KK(this.proxyOf.nodes[wK], wK), !1 !== iK);) this.indexes[pK] += 1;
          return delete this.indexes[pK], iK
        }
        every(KK) {
          return this.nodes.every(KK)
        }
        getIterator() {
          this.lastEach || (this.lastEach = 0), this.indexes || (this.indexes = {}), this.lastEach += 1;
          let KK = this.lastEach;
          return this.indexes[KK] = 0, KK
        }
        getProxyProcessor() {
          return {
            get: (KK, wK) => "proxyOf" === wK ? KK : KK[wK] ? "each" === wK || "string" === typeof wK && wK.startsWith("walk") ? function() {
              for (var iK = arguments.length, pK = new Array(iK), aK = 0; aK < iK; aK++) pK[aK] = arguments[aK];
              return KK[wK](...pK.map((KK => "function" === typeof KK ? (wK, iK) => KK(wK.toProxy(), iK) : KK)))
            } : "every" === wK || "some" === wK ? iK => KK[wK]((function(KK) {
              for (var wK = arguments.length, pK = new Array(wK > 1 ? wK - 1 : 0), aK = 1; aK < wK; aK++) pK[aK - 1] = arguments[aK];
              return iK(KK.toProxy(), ...pK)
            })) : "root" === wK ? () => KK.root().toProxy() : "nodes" === wK ? KK.nodes.map((KK => KK.toProxy())) : "first" === wK || "last" === wK ? KK[wK].toProxy() : KK[wK] : KK[wK],
            set: (KK, wK, iK) => (KK[wK] === iK || (KK[wK] = iK, "name" !== wK && "params" !== wK && "selector" !== wK || KK.markDirty()), !0)
          }
        }
        index(KK) {
          return "number" === typeof KK ? KK : (KK.proxyOf && (KK = KK.proxyOf), this.proxyOf.nodes.indexOf(KK))
        }
        insertAfter(KK, wK) {
          let iK, pK = this.index(KK),
            aK = this.normalize(wK, this.proxyOf.nodes[pK]).reverse();
          pK = this.index(KK);
          for (let AK of aK) this.proxyOf.nodes.splice(pK + 1, 0, AK);
          for (let AK in this.indexes) iK = this.indexes[AK], pK < iK && (this.indexes[AK] = iK + aK.length);
          return this.markDirty(), this
        }
        insertBefore(KK, wK) {
          let iK, pK = this.index(KK),
            aK = 0 === pK && "prepend",
            AK = this.normalize(wK, this.proxyOf.nodes[pK], aK).reverse();
          pK = this.index(KK);
          for (let XK of AK) this.proxyOf.nodes.splice(pK, 0, XK);
          for (let XK in this.indexes) iK = this.indexes[XK], pK <= iK && (this.indexes[XK] = iK + AK.length);
          return this.markDirty(), this
        }
        normalize(pK, rK) {
          if ("string" === typeof pK) pK = QK(KK(pK).nodes);
          else if ("undefined" === typeof pK) pK = [];
          else if (Array.isArray(pK)) {
            pK = pK.slice(0);
            for (let KK of pK) KK.parent && KK.parent.removeChild(KK, "ignore")
          } else if ("root" === pK.type && "document" !== this.type) {
            pK = pK.nodes.slice(0);
            for (let KK of pK) KK.parent && KK.parent.removeChild(KK, "ignore")
          } else if (pK.type) pK = [pK];
          else if (pK.prop) {
            if ("undefined" === typeof pK.value) throw new Error("Value field is missed in node creation");
            "string" !== typeof pK.value && (pK.value = String(pK.value)), pK = [new XK(pK)]
          } else if (pK.selector) pK = [new wK(pK)];
          else if (pK.name) pK = [new iK(pK)];
          else {
            if (!pK.text) throw new Error("Unknown node type in node creation");
            pK = [new VK(pK)]
          }
          return pK.map((KK => (KK[AK] || UK.rebuild(KK), (KK = KK.proxyOf).parent && KK.parent.removeChild(KK), KK[aK] && WK(KK), "undefined" === typeof KK.raws.before && rK && "undefined" !== typeof rK.raws.before && (KK.raws.before = rK.raws.before.replace(/\S/g, "")), KK.parent = this.proxyOf, KK)))
        }
        prepend() {
          for (var KK = arguments.length, wK = new Array(KK), iK = 0; iK < KK; iK++) wK[iK] = arguments[iK];
          wK = wK.reverse();
          for (let pK of wK) {
            let KK = this.normalize(pK, this.first, "prepend").reverse();
            for (let wK of KK) this.proxyOf.nodes.unshift(wK);
            for (let wK in this.indexes) this.indexes[wK] = this.indexes[wK] + KK.length
          }
          return this.markDirty(), this
        }
        push(KK) {
          return KK.parent = this, this.proxyOf.nodes.push(KK), this
        }
        removeAll() {
          for (let KK of this.proxyOf.nodes) KK.parent = void 0;
          return this.proxyOf.nodes = [], this.markDirty(), this
        }
        removeChild(KK) {
          let wK;
          KK = this.index(KK), this.proxyOf.nodes[KK].parent = void 0, this.proxyOf.nodes.splice(KK, 1);
          for (let iK in this.indexes) wK = this.indexes[iK], wK >= KK && (this.indexes[iK] = wK - 1);
          return this.markDirty(), this
        }
        replaceValues(KK, wK, iK) {
          return iK || (iK = wK, wK = {}), this.walkDecls((pK => {
            wK.props && !wK.props.includes(pK.prop) || wK.fast && !pK.value.includes(wK.fast) || (pK.value = pK.value.replace(KK, iK))
          })), this.markDirty(), this
        }
        some(KK) {
          return this.nodes.some(KK)
        }
        walk(KK) {
          return this.each(((wK, iK) => {
            let pK;
            try {
              pK = KK(wK, iK)
            } catch (aK) {
              throw wK.addToError(aK)
            }
            return !1 !== pK && wK.walk && (pK = wK.walk(KK)), pK
          }))
        }
        walkAtRules(KK, wK) {
          return wK ? KK instanceof RegExp ? this.walk(((iK, pK) => {
            if ("atrule" === iK.type && KK.test(iK.name)) return wK(iK, pK)
          })) : this.walk(((iK, pK) => {
            if ("atrule" === iK.type && iK.name === KK) return wK(iK, pK)
          })) : (wK = KK, this.walk(((KK, iK) => {
            if ("atrule" === KK.type) return wK(KK, iK)
          })))
        }
        walkComments(KK) {
          return this.walk(((wK, iK) => {
            if ("comment" === wK.type) return KK(wK, iK)
          }))
        }
        walkDecls(KK, wK) {
          return wK ? KK instanceof RegExp ? this.walk(((iK, pK) => {
            if ("decl" === iK.type && KK.test(iK.prop)) return wK(iK, pK)
          })) : this.walk(((iK, pK) => {
            if ("decl" === iK.type && iK.prop === KK) return wK(iK, pK)
          })) : (wK = KK, this.walk(((KK, iK) => {
            if ("decl" === KK.type) return wK(KK, iK)
          })))
        }
        walkRules(KK, wK) {
          return wK ? KK instanceof RegExp ? this.walk(((iK, pK) => {
            if ("rule" === iK.type && KK.test(iK.selector)) return wK(iK, pK)
          })) : this.walk(((iK, pK) => {
            if ("rule" === iK.type && iK.selector === KK) return wK(iK, pK)
          })) : (wK = KK, this.walk(((KK, iK) => {
            if ("rule" === KK.type) return wK(KK, iK)
          })))
        }
        get first() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[0]
        }
        get last() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[this.proxyOf.nodes.length - 1]
        }
      }
      return UK.registerParse = wK => {
        KK = wK
      }, UK.registerRule = KK => {
        wK = KK
      }, UK.registerAtRule = KK => {
        iK = KK
      }, UK.registerRoot = KK => {
        pK = KK
      }, yw = UK, UK.default = UK, UK.rebuild = KK => {
        "atrule" === KK.type ? Object.setPrototypeOf(KK, iK.prototype) : "rule" === KK.type ? Object.setPrototypeOf(KK, wK.prototype) : "decl" === KK.type ? Object.setPrototypeOf(KK, XK.prototype) : "comment" === KK.type ? Object.setPrototypeOf(KK, VK.prototype) : "root" === KK.type && Object.setPrototypeOf(KK, pK.prototype), KK[AK] = !0, KK.nodes && KK.nodes.forEach((KK => {
          UK.rebuild(KK)
        }))
      }, yw
    }

    function oi() {
      if (mw) return Sw;
      mw = 1;
      let KK, wK, iK = ei();
      class pK extends iK {
        constructor(KK) {
          super({
            type: "document",
            ...KK
          }), this.nodes || (this.nodes = [])
        }
        toResult() {
          let iK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new KK(new wK, this, iK).stringify()
        }
      }
      return pK.registerLazyResult = wK => {
        KK = wK
      }, pK.registerProcessor = KK => {
        wK = KK
      }, Sw = pK, pK.default = pK, Sw
    }

    function Fi() {
      if (Gw) return Tw;
      Gw = 1;
      let KK = {};
      return Tw = function(wK) {
        KK[wK] || (KK[wK] = !0, "undefined" !== typeof console && console.warn && console.warn(wK))
      }
    }

    function Zi() {
      if (kw) return Ew;
      kw = 1;
      class KK {
        constructor(KK) {
          let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.type = "warning", this.text = KK, wK.node && wK.node.source) {
            let KK = wK.node.rangeBy(wK);
            this.line = KK.start.line, this.column = KK.start.column, this.endLine = KK.end.line, this.endColumn = KK.end.column
          }
          for (let iK in wK) this[iK] = wK[iK]
        }
        toString() {
          return this.node ? this.node.error(this.text, {
            index: this.index,
            plugin: this.plugin,
            word: this.word
          }).message : this.plugin ? this.plugin + ": " + this.text : this.text
        }
      }
      return Ew = KK, KK.default = KK, Ew
    }

    function xi() {
      if (nw) return lw;
      nw = 1;
      let KK = Zi();
      class wK {
        constructor(KK, wK, iK) {
          this.processor = KK, this.messages = [], this.root = wK, this.opts = iK, this.css = void 0, this.map = void 0
        }
        toString() {
          return this.css
        }
        warn(wK) {
          let iK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          iK.plugin || this.lastPlugin && this.lastPlugin.postcssPlugin && (iK.plugin = this.lastPlugin.postcssPlugin);
          let pK = new KK(wK, iK);
          return this.messages.push(pK), pK
        }
        warnings() {
          return this.messages.filter((KK => "warning" === KK.type))
        }
        get content() {
          return this.css
        }
      }
      return lw = wK, wK.default = wK, lw
    }

    function yi() {
      if (ii) return wi;
      ii = 1;
      let KK = ei();
      class wK extends KK {
        constructor(KK) {
          super(KK), this.type = "atrule"
        }
        append() {
          return this.proxyOf.nodes || (this.nodes = []), super.append(...arguments)
        }
        prepend() {
          return this.proxyOf.nodes || (this.nodes = []), super.prepend(...arguments)
        }
      }
      return wi = wK, wK.default = wK, KK.registerAtRule(wK), wi
    }

    function zi() {
      if (Ai) return ai;
      Ai = 1;
      let KK, wK, iK = ei();
      class pK extends iK {
        constructor(KK) {
          super(KK), this.type = "root", this.nodes || (this.nodes = [])
        }
        normalize(KK, wK, iK) {
          let pK = super.normalize(KK);
          if (wK)
            if ("prepend" === iK) this.nodes.length > 1 ? wK.raws.before = this.nodes[1].raws.before : delete wK.raws.before;
            else if (this.first !== wK)
            for (let aK of pK) aK.raws.before = wK.raws.before;
          return pK
        }
        removeChild(KK, wK) {
          let iK = this.index(KK);
          return !wK && 0 === iK && this.nodes.length > 1 && (this.nodes[1].raws.before = this.nodes[iK].raws.before), super.removeChild(KK)
        }
        toResult() {
          let iK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new KK(new wK, this, iK).stringify()
        }
      }
      return pK.registerLazyResult = wK => {
        KK = wK
      }, pK.registerProcessor = KK => {
        wK = KK
      }, ai = pK, pK.default = pK, iK.registerRoot(pK), ai
    }

    function Si() {
      if (Vi) return Xi;
      Vi = 1;
      let KK = {
        comma: wK => KK.split(wK, [","], !0),
        space: wK => KK.split(wK, [" ", "\n", "\t"]),
        split(KK, wK, iK) {
          let pK = [],
            aK = "",
            AK = !1,
            XK = 0,
            VK = !1,
            rK = "",
            QK = !1;
          for (let WK of KK) QK ? QK = !1 : "\\" === WK ? QK = !0 : VK ? WK === rK && (VK = !1) : '"' === WK || "'" === WK ? (VK = !0, rK = WK) : "(" === WK ? XK += 1 : ")" === WK ? XK > 0 && (XK -= 1) : 0 === XK && wK.includes(WK) && (AK = !0), AK ? ("" !== aK && pK.push(aK.trim()), aK = "", AK = !1) : aK += WK;
          return (iK || "" !== aK) && pK.push(aK.trim()), pK
        }
      };
      return Xi = KK, KK.default = KK, Xi
    }

    function mi() {
      if (Qi) return ri;
      Qi = 1;
      let KK = ei(),
        wK = Si();
      class iK extends KK {
        constructor(KK) {
          super(KK), this.type = "rule", this.nodes || (this.nodes = [])
        }
        get selectors() {
          return wK.comma(this.selector)
        }
        set selectors(KK) {
          let wK = this.selector ? this.selector.match(/,\s*/) : null,
            iK = wK ? wK[0] : "," + this.raw("between", "beforeOpen");
          this.selector = KK.join(iK)
        }
      }
      return ri = iK, iK.default = iK, KK.registerRule(iK), ri
    }

    function Ti() {
      if (Ui) return Wi;
      Ui = 1;
      let KK = Di(),
        wK = function() {
          if (Ki) return Bw;
          Ki = 1;
          const KK = "'".charCodeAt(0),
            wK = '"'.charCodeAt(0),
            iK = "\\".charCodeAt(0),
            pK = "/".charCodeAt(0),
            aK = "\n".charCodeAt(0),
            AK = " ".charCodeAt(0),
            XK = "\f".charCodeAt(0),
            VK = "\t".charCodeAt(0),
            rK = "\r".charCodeAt(0),
            QK = "[".charCodeAt(0),
            WK = "]".charCodeAt(0),
            UK = "(".charCodeAt(0),
            vK = ")".charCodeAt(0),
            sK = "{".charCodeAt(0),
            jK = "}".charCodeAt(0),
            tK = ";".charCodeAt(0),
            RK = "*".charCodeAt(0),
            cK = ":".charCodeAt(0),
            PK = "@".charCodeAt(0),
            uK = /[\t\n\f\r "#'()/;[\\\]{}]/g,
            YK = /[\t\n\f\r !"#'():;@[\\\]{}]|\/(?=\*)/g,
            qK = /.[\r\n"'(/\\]/,
            gK = /[\da-f]/i;
          return Bw = function(IK) {
            let LK, HK, hK, NK, bK, CK, DK, JK, MK, OK, dK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
              fK = IK.css.valueOf(),
              eK = dK.ignoreErrors,
              oK = fK.length,
              FK = 0,
              ZK = [],
              xK = [];

            function yK(KK) {
              throw IK.error("Unclosed " + KK, FK)
            }
            return {
              back: function(KK) {
                xK.push(KK)
              },
              endOfFile: function() {
                return 0 === xK.length && FK >= oK
              },
              nextToken: function(IK) {
                if (xK.length) return xK.pop();
                if (FK >= oK) return;
                let dK = !!IK && IK.ignoreUnclosed;
                switch (LK = fK.charCodeAt(FK), LK) {
                  case aK:
                  case AK:
                  case VK:
                  case rK:
                  case XK:
                    HK = FK;
                    do {
                      HK += 1, LK = fK.charCodeAt(HK)
                    } while (LK === AK || LK === aK || LK === VK || LK === rK || LK === XK);
                    OK = ["space", fK.slice(FK, HK)], FK = HK - 1;
                    break;
                  case QK:
                  case WK:
                  case sK:
                  case jK:
                  case cK:
                  case tK:
                  case vK: {
                    let KK = String.fromCharCode(LK);
                    OK = [KK, KK, FK];
                    break
                  }
                  case UK:
                    if (JK = ZK.length ? ZK.pop()[1] : "", MK = fK.charCodeAt(FK + 1), "url" === JK && MK !== KK && MK !== wK && MK !== AK && MK !== aK && MK !== VK && MK !== XK && MK !== rK) {
                      HK = FK;
                      do {
                        if (CK = !1, HK = fK.indexOf(")", HK + 1), -1 === HK) {
                          if (eK || dK) {
                            HK = FK;
                            break
                          }
                          yK("bracket")
                        }
                        for (DK = HK; fK.charCodeAt(DK - 1) === iK;) DK -= 1, CK = !CK
                      } while (CK);
                      OK = ["brackets", fK.slice(FK, HK + 1), FK, HK], FK = HK
                    } else HK = fK.indexOf(")", FK + 1), NK = fK.slice(FK, HK + 1), -1 === HK || qK.test(NK) ? OK = ["(", "(", FK] : (OK = ["brackets", NK, FK, HK], FK = HK);
                    break;
                  case KK:
                  case wK:
                    hK = LK === KK ? "'" : '"', HK = FK;
                    do {
                      if (CK = !1, HK = fK.indexOf(hK, HK + 1), -1 === HK) {
                        if (eK || dK) {
                          HK = FK + 1;
                          break
                        }
                        yK("string")
                      }
                      for (DK = HK; fK.charCodeAt(DK - 1) === iK;) DK -= 1, CK = !CK
                    } while (CK);
                    OK = ["string", fK.slice(FK, HK + 1), FK, HK], FK = HK;
                    break;
                  case PK:
                    uK.lastIndex = FK + 1, uK.test(fK), HK = 0 === uK.lastIndex ? fK.length - 1 : uK.lastIndex - 2, OK = ["at-word", fK.slice(FK, HK + 1), FK, HK], FK = HK;
                    break;
                  case iK:
                    for (HK = FK, bK = !0; fK.charCodeAt(HK + 1) === iK;) HK += 1, bK = !bK;
                    if (LK = fK.charCodeAt(HK + 1), bK && LK !== pK && LK !== AK && LK !== aK && LK !== VK && LK !== rK && LK !== XK && (HK += 1, gK.test(fK.charAt(HK)))) {
                      for (; gK.test(fK.charAt(HK + 1));) HK += 1;
                      fK.charCodeAt(HK + 1) === AK && (HK += 1)
                    }
                    OK = ["word", fK.slice(FK, HK + 1), FK, HK], FK = HK;
                    break;
                  default:
                    LK === pK && fK.charCodeAt(FK + 1) === RK ? (HK = fK.indexOf("*/", FK + 2) + 1, 0 === HK && (eK || dK ? HK = fK.length : yK("comment")), OK = ["comment", fK.slice(FK, HK + 1), FK, HK], FK = HK) : (YK.lastIndex = FK + 1, YK.test(fK), HK = 0 === YK.lastIndex ? fK.length - 1 : YK.lastIndex - 2, OK = ["word", fK.slice(FK, HK + 1), FK, HK], ZK.push(OK), FK = HK)
                }
                return FK++, OK
              },
              position: function() {
                return FK
              }
            }
          }, Bw
        }(),
        iK = fi(),
        pK = yi(),
        aK = zi(),
        AK = mi();
      const XK = {
        empty: !0,
        space: !0
      };
      return Wi = class {
        constructor(KK) {
          this.input = KK, this.root = new aK, this.current = this.root, this.spaces = "", this.semicolon = !1, this.createTokenizer(), this.root.source = {
            input: KK,
            start: {
              column: 1,
              line: 1,
              offset: 0
            }
          }
        }
        atrule(KK) {
          let wK, iK, aK, AK = new pK;
          AK.name = KK[1].slice(1), "" === AK.name && this.unnamedAtrule(AK, KK), this.init(AK, KK[2]);
          let XK = !1,
            VK = !1,
            rK = [],
            QK = [];
          for (; !this.tokenizer.endOfFile();) {
            if (wK = (KK = this.tokenizer.nextToken())[0], "(" === wK || "[" === wK ? QK.push("(" === wK ? ")" : "]") : "{" === wK && QK.length > 0 ? QK.push("}") : wK === QK[QK.length - 1] && QK.pop(), 0 === QK.length) {
              if (";" === wK) {
                AK.source.end = this.yI(KK[2]), AK.source.end.offset++, this.semicolon = !0;
                break
              }
              if ("{" === wK) {
                VK = !0;
                break
              }
              if ("}" === wK) {
                if (rK.length > 0) {
                  for (aK = rK.length - 1, iK = rK[aK]; iK && "space" === iK[0];) iK = rK[--aK];
                  iK && (AK.source.end = this.yI(iK[3] || iK[2]), AK.source.end.offset++)
                }
                this.end(KK);
                break
              }
              rK.push(KK)
            } else rK.push(KK);
            if (this.tokenizer.endOfFile()) {
              XK = !0;
              break
            }
          }
          AK.raws.between = this.spacesAndCommentsFromEnd(rK), rK.length ? (AK.raws.afterName = this.spacesAndCommentsFromStart(rK), this.raw(AK, "params", rK), XK && (KK = rK[rK.length - 1], AK.source.end = this.yI(KK[3] || KK[2]), AK.source.end.offset++, this.spaces = AK.raws.between, AK.raws.between = "")) : (AK.raws.afterName = "", AK.params = ""), VK && (AK.nodes = [], this.current = AK)
        }
        checkMissedSemicolon(KK) {
          let wK = this.colon(KK);
          if (!1 === wK) return;
          let iK, pK = 0;
          for (let aK = wK - 1; aK >= 0 && (iK = KK[aK], "space" === iK[0] || (pK += 1, 2 !== pK)); aK--);
          throw this.input.error("Missed semicolon", "word" === iK[0] ? iK[3] + 1 : iK[2])
        }
        colon(KK) {
          let wK, iK, pK, aK = 0;
          for (let [AK, XK] of KK.entries()) {
            if (wK = XK, iK = wK[0], "(" === iK && (aK += 1), ")" === iK && (aK -= 1), 0 === aK && ":" === iK) {
              if (pK) {
                if ("word" === pK[0] && "progid" === pK[1]) continue;
                return AK
              }
              this.doubleColon(wK)
            }
            pK = wK
          }
          return !1
        }
        comment(KK) {
          let wK = new iK;
          this.init(wK, KK[2]), wK.source.end = this.yI(KK[3] || KK[2]), wK.source.end.offset++;
          let pK = KK[1].slice(2, -2);
          if (/^\s*$/.test(pK)) wK.text = "", wK.raws.left = pK, wK.raws.right = "";
          else {
            let KK = pK.match(/^(\s*)([^]*\S)(\s*)$/);
            wK.text = KK[2], wK.raws.left = KK[1], wK.raws.right = KK[3]
          }
        }
        createTokenizer() {
          this.tokenizer = wK(this.input)
        }
        decl(wK, iK) {
          let pK = new KK;
          this.init(pK, wK[0][2]);
          let aK, AK = wK[wK.length - 1];
          for (";" === AK[0] && (this.semicolon = !0, wK.pop()), pK.source.end = this.yI(AK[3] || AK[2] || function(KK) {
              for (let wK = KK.length - 1; wK >= 0; wK--) {
                let iK = KK[wK],
                  pK = iK[3] || iK[2];
                if (pK) return pK
              }
            }(wK)), pK.source.end.offset++;
            "word" !== wK[0][0];) 1 === wK.length && this.unknownWord(wK), pK.raws.before += wK.shift()[1];
          for (pK.source.start = this.yI(wK[0][2]), pK.prop = ""; wK.length;) {
            let KK = wK[0][0];
            if (":" === KK || "space" === KK || "comment" === KK) break;
            pK.prop += wK.shift()[1]
          }
          for (pK.raws.between = ""; wK.length;) {
            if (aK = wK.shift(), ":" === aK[0]) {
              pK.raws.between += aK[1];
              break
            }
            "word" === aK[0] && /\w/.test(aK[1]) && this.unknownWord([aK]), pK.raws.between += aK[1]
          }
          "_" !== pK.prop[0] && "*" !== pK.prop[0] || (pK.raws.before += pK.prop[0], pK.prop = pK.prop.slice(1));
          let XK, VK = [];
          for (; wK.length && (XK = wK[0][0], "space" === XK || "comment" === XK);) VK.push(wK.shift());
          this.precheckMissedSemicolon(wK);
          for (let KK = wK.length - 1; KK >= 0; KK--) {
            if (aK = wK[KK], "!important" === aK[1].toLowerCase()) {
              pK.important = !0;
              let iK = this.stringFrom(wK, KK);
              iK = this.spacesFromEnd(wK) + iK, " !important" !== iK && (pK.raws.important = iK);
              break
            }
            if ("important" === aK[1].toLowerCase()) {
              let iK = wK.slice(0),
                aK = "";
              for (let wK = KK; wK > 0; wK--) {
                let KK = iK[wK][0];
                if (0 === aK.trim().indexOf("!") && "space" !== KK) break;
                aK = iK.pop()[1] + aK
              }
              0 === aK.trim().indexOf("!") && (pK.important = !0, pK.raws.important = aK, wK = iK)
            }
            if ("space" !== aK[0] && "comment" !== aK[0]) break
          }
          wK.some((KK => "space" !== KK[0] && "comment" !== KK[0])) && (pK.raws.between += VK.map((KK => KK[1])).join(""), VK = []), this.raw(pK, "value", VK.concat(wK), iK), pK.value.includes(":") && !iK && this.checkMissedSemicolon(wK)
        }
        doubleColon(KK) {
          throw this.input.error("Double colon", {
            offset: KK[2]
          }, {
            offset: KK[2] + KK[1].length
          })
        }
        emptyRule(KK) {
          let wK = new AK;
          this.init(wK, KK[2]), wK.selector = "", wK.raws.between = "", this.current = wK
        }
        end(KK) {
          this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.semicolon = !1, this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.spaces = "", this.current.parent ? (this.current.source.end = this.yI(KK[2]), this.current.source.end.offset++, this.current = this.current.parent) : this.unexpectedClose(KK)
        }
        endFile() {
          this.current.parent && this.unclosedBlock(), this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.root.source.end = this.yI(this.tokenizer.position())
        }
        freeSemicolon(KK) {
          if (this.spaces += KK[1], this.current.nodes) {
            let KK = this.current.nodes[this.current.nodes.length - 1];
            KK && "rule" === KK.type && !KK.raws.ownSemicolon && (KK.raws.ownSemicolon = this.spaces, this.spaces = "")
          }
        }
        yI(KK) {
          let wK = this.input.fromOffset(KK);
          return {
            column: wK.col,
            line: wK.line,
            offset: KK
          }
        }
        init(KK, wK) {
          this.current.push(KK), KK.source = {
            input: this.input,
            start: this.yI(wK)
          }, KK.raws.before = this.spaces, this.spaces = "", "comment" !== KK.type && (this.semicolon = !1)
        }
        other(KK) {
          let wK = !1,
            iK = null,
            pK = !1,
            aK = null,
            AK = [],
            XK = KK[1].startsWith("--"),
            VK = [],
            rK = KK;
          for (; rK;) {
            if (iK = rK[0], VK.push(rK), "(" === iK || "[" === iK) aK || (aK = rK), AK.push("(" === iK ? ")" : "]");
            else if (XK && pK && "{" === iK) aK || (aK = rK), AK.push("}");
            else if (0 === AK.length) {
              if (";" === iK) {
                if (pK) return void this.decl(VK, XK);
                break
              }
              if ("{" === iK) return void this.rule(VK);
              if ("}" === iK) {
                this.tokenizer.back(VK.pop()), wK = !0;
                break
              }
              ":" === iK && (pK = !0)
            } else iK === AK[AK.length - 1] && (AK.pop(), 0 === AK.length && (aK = null));
            rK = this.tokenizer.nextToken()
          }
          if (this.tokenizer.endOfFile() && (wK = !0), AK.length > 0 && this.unclosedBracket(aK), wK && pK) {
            if (!XK)
              for (; VK.length && (rK = VK[VK.length - 1][0], "space" === rK || "comment" === rK);) this.tokenizer.back(VK.pop());
            this.decl(VK, XK)
          } else this.unknownWord(VK)
        }
        parse() {
          let KK;
          for (; !this.tokenizer.endOfFile();) switch (KK = this.tokenizer.nextToken(), KK[0]) {
            case "space":
              this.spaces += KK[1];
              break;
            case ";":
              this.freeSemicolon(KK);
              break;
            case "}":
              this.end(KK);
              break;
            case "comment":
              this.comment(KK);
              break;
            case "at-word":
              this.atrule(KK);
              break;
            case "{":
              this.emptyRule(KK);
              break;
            default:
              this.other(KK)
          }
          this.endFile()
        }
        precheckMissedSemicolon() {}
        raw(KK, wK, iK, pK) {
          let aK, AK, VK, rK, QK = iK.length,
            WK = "",
            UK = !0;
          for (let vK = 0; vK < QK; vK += 1) aK = iK[vK], AK = aK[0], "space" !== AK || vK !== QK - 1 || pK ? "comment" === AK ? (rK = iK[vK - 1] ? iK[vK - 1][0] : "empty", VK = iK[vK + 1] ? iK[vK + 1][0] : "empty", XK[rK] || XK[VK] || "," === WK.slice(-1) ? UK = !1 : WK += aK[1]) : WK += aK[1] : UK = !1;
          if (!UK) {
            let pK = iK.reduce(((KK, wK) => KK + wK[1]), "");
            KK.raws[wK] = {
              raw: pK,
              value: WK
            }
          }
          KK[wK] = WK
        }
        rule(KK) {
          KK.pop();
          let wK = new AK;
          this.init(wK, KK[0][2]), wK.raws.between = this.spacesAndCommentsFromEnd(KK), this.raw(wK, "selector", KK), this.current = wK
        }
        spacesAndCommentsFromEnd(KK) {
          let wK, iK = "";
          for (; KK.length && (wK = KK[KK.length - 1][0], "space" === wK || "comment" === wK);) iK = KK.pop()[1] + iK;
          return iK
        }
        spacesAndCommentsFromStart(KK) {
          let wK, iK = "";
          for (; KK.length && (wK = KK[0][0], "space" === wK || "comment" === wK);) iK += KK.shift()[1];
          return iK
        }
        spacesFromEnd(KK) {
          let wK, iK = "";
          for (; KK.length && (wK = KK[KK.length - 1][0], "space" === wK);) iK = KK.pop()[1] + iK;
          return iK
        }
        stringFrom(KK, wK) {
          let iK = "";
          for (let pK = wK; pK < KK.length; pK++) iK += KK[pK][1];
          return KK.splice(wK, KK.length - wK), iK
        }
        unclosedBlock() {
          let KK = this.current.source.start;
          throw this.input.error("Unclosed block", KK.line, KK.column)
        }
        unclosedBracket(KK) {
          throw this.input.error("Unclosed bracket", {
            offset: KK[2]
          }, {
            offset: KK[2] + 1
          })
        }
        unexpectedClose(KK) {
          throw this.input.error("Unexpected }", {
            offset: KK[2]
          }, {
            offset: KK[2] + 1
          })
        }
        unknownWord(KK) {
          throw this.input.error("Unknown word", {
            offset: KK[0][2]
          }, {
            offset: KK[0][2] + KK[0][1].length
          })
        }
        unnamedAtrule(KK, wK) {
          throw this.input.error("At-rule without name", {
            offset: wK[2]
          }, {
            offset: wK[2] + wK[1].length
          })
        }
      }
    }

    function Gi() {
      if (si) return vi;
      si = 1;
      let KK = ei(),
        wK = Ti(),
        iK = Oi();

      function pK(KK, pK) {
        let aK = new iK(KK, pK),
          AK = new wK(aK);
        try {
          AK.parse()
        } catch (XK) {
          throw XK
        }
        return AK.root
      }
      return vi = pK, pK.default = pK, KK.registerParse(pK), vi
    }

    function Ei() {
      if (ti) return ji;
      ti = 1;
      let {
        isClean: KK,
        my: wK
      } = Hi(), iK = di(), pK = bi(), aK = ei(), AK = oi(), XK = (Fi(), xi()), VK = Gi(), rK = zi();
      const QK = {
          atrule: "AtRule",
          comment: "Comment",
          decl: "Declaration",
          document: "Document",
          root: "Root",
          rule: "Rule"
        },
        WK = {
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
        UK = {
          Once: !0,
          postcssPlugin: !0,
          prepare: !0
        };

      function vK(KK) {
        return "object" === typeof KK && "function" === typeof KK.then
      }

      function sK(KK) {
        let wK = !1,
          iK = QK[KK.type];
        return "decl" === KK.type ? wK = KK.prop.toLowerCase() : "atrule" === KK.type && (wK = KK.name.toLowerCase()), wK && KK.append ? [iK, iK + "-" + wK, 0, iK + "Exit", iK + "Exit-" + wK] : wK ? [iK, iK + "-" + wK, iK + "Exit", iK + "Exit-" + wK] : KK.append ? [iK, 0, iK + "Exit"] : [iK, iK + "Exit"]
      }

      function jK(KK) {
        let wK;
        return wK = "document" === KK.type ? ["Document", 0, "DocumentExit"] : "root" === KK.type ? ["Root", 0, "RootExit"] : sK(KK), {
          eventIndex: 0,
          events: wK,
          iterator: 0,
          node: KK,
          visitorIndex: 0,
          visitors: []
        }
      }

      function tK(wK) {
        return wK[KK] = !1, wK.nodes && wK.nodes.forEach((KK => tK(KK))), wK
      }
      let RK = {};
      class cK {
        constructor(KK, iK, pK) {
          let AK;
          if (this.stringified = !1, this.processed = !1, "object" !== typeof iK || null === iK || "root" !== iK.type && "document" !== iK.type)
            if (iK instanceof cK || iK instanceof XK) AK = tK(iK.root), iK.map && ("undefined" === typeof pK.map && (pK.map = {}), pK.map.inline || (pK.map.inline = !1), pK.map.prev = iK.map);
            else {
              let KK = VK;
              pK.syntax && (KK = pK.syntax.parse), pK.parser && (KK = pK.parser), KK.parse && (KK = KK.parse);
              try {
                AK = KK(iK, pK)
              } catch (rK) {
                this.processed = !0, this.error = rK
              }
              AK && !AK[wK] && aK.rebuild(AK)
            }
          else AK = tK(iK);
          this.result = new XK(KK, AK, pK), this.helpers = {
            ...RK,
            postcss: RK,
            result: this.result
          }, this.plugins = this.processor.plugins.map((KK => "object" === typeof KK && KK.prepare ? {
            ...KK,
            ...KK.prepare(this.result)
          } : KK))
        }
        async () {
          return this.error ? Promise.reject(this.error) : this.processed ? Promise.resolve(this.result) : (this.processing || (this.processing = this.runAsync()), this.processing)
        } catch (KK) {
          return this.async().catch(KK)
        } finally(KK) {
          return this.async().then(KK, KK)
        }
        getAsyncError() {
          throw new Error("Use process(css).then(cb) to work with async plugins")
        }
        handleError(KK, wK) {
          let iK = this.result.lastPlugin;
          try {
            wK && wK.addToError(KK), this.error = KK, "CssSyntaxError" !== KK.name || KK.plugin ? iK.postcssVersion : (KK.plugin = iK.postcssPlugin, KK.setMessage())
          } catch (pK) {
            console && console.error && console.error(pK)
          }
          return KK
        }
        prepareVisitors() {
          this.listeners = {};
          let KK = (KK, wK, iK) => {
            this.listeners[wK] || (this.listeners[wK] = []), this.listeners[wK].push([KK, iK])
          };
          for (let wK of this.plugins)
            if ("object" === typeof wK)
              for (let iK in wK) {
                if (!WK[iK] && /^[A-Z]/.test(iK)) throw new Error(`Unknown event ${iK} in ${wK.postcssPlugin}. Try to update PostCSS (${this.processor.version} now).`);
                if (!UK[iK])
                  if ("object" === typeof wK[iK])
                    for (let pK in wK[iK]) KK(wK, "*" === pK ? iK : iK + "-" + pK.toLowerCase(), wK[iK][pK]);
                  else "function" === typeof wK[iK] && KK(wK, iK, wK[iK])
              }
          this.hasListener = Object.keys(this.listeners).length > 0
        }
        async runAsync() {
          this.plugin = 0;
          for (let KK = 0; KK < this.plugins.length; KK++) {
            let iK = this.plugins[KK],
              pK = this.runOnRoot(iK);
            if (vK(pK)) try {
              await pK
            } catch (wK) {
              throw this.handleError(wK)
            }
          }
          if (this.prepareVisitors(), this.hasListener) {
            let wK = this.result.root;
            for (; !wK[KK];) {
              wK[KK] = !0;
              let pK = [jK(wK)];
              for (; pK.length > 0;) {
                let KK = this.visitTick(pK);
                if (vK(KK)) try {
                  await KK
                } catch (iK) {
                  let KK = pK[pK.length - 1].node;
                  throw this.handleError(iK, KK)
                }
              }
            }
            if (this.listeners.OnceExit)
              for (let [KK, pK] of this.listeners.OnceExit) {
                this.result.lastPlugin = KK;
                try {
                  if ("document" === wK.type) {
                    let KK = wK.nodes.map((KK => pK(KK, this.helpers)));
                    await Promise.all(KK)
                  } else await pK(wK, this.helpers)
                } catch (iK) {
                  throw this.handleError(iK)
                }
              }
          }
          return this.processed = !0, this.stringify()
        }
        runOnRoot(KK) {
          this.result.lastPlugin = KK;
          try {
            if ("object" === typeof KK && KK.Once) {
              if ("document" === this.result.root.type) {
                let wK = this.result.root.nodes.map((wK => KK.Once(wK, this.helpers)));
                return vK(wK[0]) ? Promise.all(wK) : wK
              }
              return KK.Once(this.result.root, this.helpers)
            }
            if ("function" === typeof KK) return KK(this.result.root, this.result)
          } catch (wK) {
            throw this.handleError(wK)
          }
        }
        stringify() {
          if (this.error) throw this.error;
          if (this.stringified) return this.result;
          this.stringified = !0, this.sync();
          let KK = this.result.opts,
            wK = pK;
          KK.syntax && (wK = KK.syntax.stringify), KK.stringifier && (wK = KK.stringifier), wK.stringify && (wK = wK.stringify);
          let aK = new iK(wK, this.result.root, this.result.opts).generate();
          return this.result.css = aK[0], this.result.map = aK[1], this.result
        }
        sync() {
          if (this.error) throw this.error;
          if (this.processed) return this.result;
          if (this.processed = !0, this.processing) throw this.getAsyncError();
          for (let KK of this.plugins) {
            if (vK(this.runOnRoot(KK))) throw this.getAsyncError()
          }
          if (this.prepareVisitors(), this.hasListener) {
            let wK = this.result.root;
            for (; !wK[KK];) wK[KK] = !0, this.walkSync(wK);
            if (this.listeners.OnceExit)
              if ("document" === wK.type)
                for (let KK of wK.nodes) this.visitSync(this.listeners.OnceExit, KK);
              else this.visitSync(this.listeners.OnceExit, wK)
          }
          return this.result
        }
        then(KK, wK) {
          return this.async().then(KK, wK)
        }
        toString() {
          return this.css
        }
        visitSync(KK, wK) {
          for (let [pK, aK] of KK) {
            let KK;
            this.result.lastPlugin = pK;
            try {
              KK = aK(wK, this.helpers)
            } catch (iK) {
              throw this.handleError(iK, wK.proxyOf)
            }
            if ("root" !== wK.type && "document" !== wK.type && !wK.parent) return !0;
            if (vK(KK)) throw this.getAsyncError()
          }
        }
        visitTick(wK) {
          let iK = wK[wK.length - 1],
            {
              node: pK,
              visitors: aK
            } = iK;
          if ("root" !== pK.type && "document" !== pK.type && !pK.parent) return void wK.pop();
          if (aK.length > 0 && iK.visitorIndex < aK.length) {
            let [KK, wK] = aK[iK.visitorIndex];
            iK.visitorIndex += 1, iK.visitorIndex === aK.length && (iK.visitors = [], iK.visitorIndex = 0), this.result.lastPlugin = KK;
            try {
              return wK(pK.toProxy(), this.helpers)
            } catch (XK) {
              throw this.handleError(XK, pK)
            }
          }
          if (0 !== iK.iterator) {
            let aK, AK = iK.iterator;
            for (; aK = pK.nodes[pK.indexes[AK]];)
              if (pK.indexes[AK] += 1, !aK[KK]) return aK[KK] = !0, void wK.push(jK(aK));
            iK.iterator = 0, delete pK.indexes[AK]
          }
          let AK = iK.events;
          for (; iK.eventIndex < AK.length;) {
            let wK = AK[iK.eventIndex];
            if (iK.eventIndex += 1, 0 === wK) return void(pK.nodes && pK.nodes.length && (pK[KK] = !0, iK.iterator = pK.getIterator()));
            if (this.listeners[wK]) return void(iK.visitors = this.listeners[wK])
          }
          wK.pop()
        }
        walkSync(wK) {
          wK[KK] = !0;
          let iK = sK(wK);
          for (let pK of iK)
            if (0 === pK) wK.nodes && wK.each((wK => {
              wK[KK] || this.walkSync(wK)
            }));
            else {
              let KK = this.listeners[pK];
              if (KK && this.visitSync(KK, wK.toProxy())) return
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
      return cK.registerPostcss = KK => {
        RK = KK
      }, ji = cK, cK.default = cK, rK.registerLazyResult(cK), AK.registerLazyResult(cK), ji
    }

    function ki() {
      if (ui) return Pi;
      ui = 1;
      let KK = function() {
          if (ci) return Ri;
          ci = 1;
          let KK = di(),
            wK = bi(),
            iK = (Fi(), Gi());
          const pK = xi();
          class aK {
            constructor(iK, aK, AK) {
              let XK;
              aK = aK.toString(), this.stringified = !1, this._processor = iK, this._css = aK, this._opts = AK, this._map = void 0;
              let VK = wK;
              this.result = new pK(this._processor, XK, this._opts), this.result.css = aK;
              let rK = this;
              Object.defineProperty(this.result, "root", {
                get: () => rK.root
              });
              let QK = new KK(VK, XK, this._opts, aK);
              if (QK.isMap()) {
                let [KK, wK] = QK.generate();
                KK && (this.result.css = KK), wK && (this.result.map = wK)
              } else QK.clearAnnotation(), this.result.css = QK.css
            }
            async () {
              return this.error ? Promise.reject(this.error) : Promise.resolve(this.result)
            } catch (KK) {
              return this.async().catch(KK)
            } finally(KK) {
              return this.async().then(KK, KK)
            }
            sync() {
              if (this.error) throw this.error;
              return this.result
            }
            then(KK, wK) {
              return this.async().then(KK, wK)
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
              let KK, wK = iK;
              try {
                KK = wK(this._css, this._opts)
              } catch (pK) {
                this.error = pK
              }
              if (this.error) throw this.error;
              return this._root = KK, KK
            }
            get[Symbol.toStringTag]() {
              return "NoWorkResult"
            }
          }
          return Ri = aK, aK.default = aK, Ri
        }(),
        wK = Ei(),
        iK = oi(),
        pK = zi();
      class aK {
        constructor() {
          let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
          this.version = "8.4.38", this.plugins = this.normalize(KK)
        }
        normalize(KK) {
          let wK = [];
          for (let iK of KK)
            if (!0 === iK.postcss ? iK = iK() : iK.postcss && (iK = iK.postcss), "object" === typeof iK && Array.isArray(iK.plugins)) wK = wK.concat(iK.plugins);
            else if ("object" === typeof iK && iK.postcssPlugin) wK.push(iK);
          else if ("function" === typeof iK) wK.push(iK);
          else {
            if ("object" !== typeof iK || !iK.parse && !iK.stringify) throw new Error(iK + " is not a PostCSS plugin")
          }
          return wK
        }
        process(iK) {
          let pK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          return this.plugins.length || pK.parser || pK.stringifier || pK.syntax ? new wK(this, iK, pK) : new KK(this, iK, pK)
        }
        use(KK) {
          return this.plugins = this.plugins.concat(this.normalize([KK])), this
        }
      }
      return Pi = aK, aK.default = aK, pK.registerProcessor(aK), iK.registerProcessor(aK), Pi
    }
    const li = vw(function() {
      if (Ii) return gi;
      Ii = 1;
      let KK = qw(),
        wK = Di(),
        iK = Ei(),
        pK = ei(),
        aK = ki(),
        AK = bi(),
        XK = function() {
          if (qi) return Yi;
          qi = 1;
          let KK = Di(),
            wK = Mi(),
            iK = fi(),
            pK = yi(),
            aK = Oi(),
            AK = zi(),
            XK = mi();

          function VK(rK, QK) {
            if (Array.isArray(rK)) return rK.map((KK => VK(KK)));
            let {
              inputs: WK,
              ...UK
            } = rK;
            if (WK) {
              QK = [];
              for (let KK of WK) {
                let iK = {
                  ...KK,
                  __proto__: aK.prototype
                };
                iK.map && (iK.map = {
                  ...iK.map,
                  __proto__: wK.prototype
                }), QK.push(iK)
              }
            }
            if (UK.nodes && (UK.nodes = rK.nodes.map((KK => VK(KK, QK)))), UK.source) {
              let {
                inputId: KK,
                ...wK
              } = UK.source;
              UK.source = wK, null != KK && (UK.source.input = QK[KK])
            }
            if ("root" === UK.type) return new AK(UK);
            if ("decl" === UK.type) return new KK(UK);
            if ("rule" === UK.type) return new XK(UK);
            if ("comment" === UK.type) return new iK(UK);
            if ("atrule" === UK.type) return new pK(UK);
            throw new Error("Unknown node type: " + rK.type)
          }
          return Yi = VK, VK.default = VK, Yi
        }(),
        VK = oi(),
        rK = Zi(),
        QK = fi(),
        WK = yi(),
        UK = xi(),
        vK = Oi(),
        sK = Gi(),
        jK = Si(),
        tK = mi(),
        RK = zi(),
        cK = Ci();

      function PK() {
        for (var KK = arguments.length, wK = new Array(KK), iK = 0; iK < KK; iK++) wK[iK] = arguments[iK];
        return 1 === wK.length && Array.isArray(wK[0]) && (wK = wK[0]), new aK(wK)
      }
      return PK.plugin = function(KK, wK) {
        let iK, pK = !1;

        function AK() {
          console && console.warn && !pK && (pK = !0, console.warn(KK + ": postcss.plugin was deprecated. Migration guide:\nhttps://evilmartians.com/chronicles/postcss-8-plugin-migration"), {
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
          }.LANG.startsWith("cn") && console.warn(KK + ": \u91cc\u9762 postcss.plugin \u88ab\u5f03\u7528. \u8fc1\u79fb\u6307\u5357:\nhttps://www.w3ctech.com/topic/2226"));
          let iK = wK(...arguments);
          return iK.postcssPlugin = KK, iK.postcssVersion = (new aK).version, iK
        }
        return Object.defineProperty(AK, "postcss", {
          get: () => (iK || (iK = AK()), iK)
        }), AK.process = function(KK, wK, iK) {
          return PK([AK(iK)]).process(KK, wK)
        }, AK
      }, PK.stringify = AK, PK.parse = sK, PK.fromJSON = XK, PK.list = jK, PK.comment = KK => new QK(KK), PK.atRule = KK => new WK(KK), PK.decl = KK => new wK(KK), PK.rule = KK => new tK(KK), PK.root = KK => new RK(KK), PK.document = KK => new VK(KK), PK.CssSyntaxError = KK, PK.Declaration = wK, PK.Container = pK, PK.Processor = aK, PK.Document = VK, PK.Comment = QK, PK.Warning = rK, PK.AtRule = WK, PK.Result = UK, PK.Input = vK, PK.Rule = tK, PK.Root = RK, PK.Node = cK, iK.registerPostcss(PK), gi = PK, PK.default = PK, gi
    }());
    li.stringify, li.fromJSON, li.plugin, li.parse, li.list, li.document, li.comment, li.atRule, li.rule, li.decl, li.root, li.CssSyntaxError, li.Declaration, li.Container, li.Processor, li.Document, li.Comment, li.Warning, li.AtRule, li.Result, li.Input, li.Rule, li.Root, li.Node;
    const ni = {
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

    function Bi(KK, wK) {
      const iK = null == wK ? void 0 : wK.stylesWithHoverClass.get(KK);
      if (iK) return iK;
      let pK = KK;
      try {
        pK = li([Ww, Uw]).process(KK).css
      } catch (aK) {
        console.warn("Failed to adapt css for replay", aK)
      }
      return null == wK || wK.stylesWithHoverClass.set(KK, pK), pK
    }

    function Kp() {
      return {
        stylesWithHoverClass: new Map
      }
    }
    const wp = "rrweb-snapshot.createSandboxedIframe() requires root to be connected to a document before creating a sandboxed iframe.",
      ip = new WeakSet;

    function pp(KK) {
      if (KK.UNSAFE_allowUnprotectedRebuild) return;
      const wK = KK.doc.defaultView;
      if (wK && (!ip.has(KK.doc) || ! function(KK) {
          if (!KK || "IFRAME" !== KK.tagName) return !1;
          if (!("sandbox" in KK)) return !1;
          const wK = Array.from(KK.sandbox);
          return 1 === wK.length && "allow-same-origin" === wK[0]
        }(wK.frameElement))) throw new Error("rrweb-snapshot.rebuild() cannot rebuild into an unprotected browser document. Use rebuildIntoSandboxedIframe() or set UNSAFE_allowUnprotectedRebuild: true only when you accept the script-execution risk.")
    }

    function ap(KK, wK, iK, pK) {
      const {
        doc: aK,
        hackCss: AK,
        cache: XK
      } = pK;
      KK.childNodes.length ? function(KK, wK, iK, pK) {
        const aK = [];
        for (const WK of KK.childNodes) WK.type === rK.Text && aK.push(WK);
        const AK = wK.split("/* rr_split */");
        for (; AK.length > 1 && AK.length > aK.length;) AK.splice(-2, 2, AK.slice(-2).join(""));
        let XK = "";
        iK && (XK = Bi(AK.join(""), pK));
        let VK = 0,
          QK = -1;
        for (let rK = 0; rK < aK.length && rK !== AK.length; rK++) {
          const KK = aK[rK];
          let wK = AK[rK];
          const pK = rK < AK.length - 1 ? AK[rK + 1] : null;
          if (iK && pK) {
            let KK = VK,
              iK = pK.length;
            iK = Math.min(iK, 30);
            let aK = !1;
            for (; iK > 2; iK--) {
              const wK = pK.substring(0, iK),
                AK = XK.substring(VK).indexOf(wK);
              if (aK = -1 !== AK, aK) {
                KK += AK;
                break
              }
            }
            aK || (KK += wK.length), wK = XK.substring(VK, KK), VK = KK
          } else iK && (wK = XK.substring(VK)); - 1 !== QK && (wK = wK.substring(QK)), pK && (-1 !== QK || wK.endsWith("0p") && pK.startsWith("x")) && (QK = pK.indexOf("}"), -1 !== QK && (QK += 1, wK += pK.substring(0, QK))), KK.textContent = wK
        }
      }(KK, iK, AK, XK) : (AK && (iK = Bi(iK, XK)), wK.appendChild(aK.createTextNode(iK)))
    }

    function Ap(KK, wK) {
      var iK;
      const {
        doc: pK,
        hackCss: aK,
        cache: AK
      } = wK;
      switch (KK.type) {
        case rK.Document:
          return pK.implementation.createDocument(null, "", null);
        case rK.DocumentType:
          return pK.implementation.createDocumentType(KK.name || "html", KK.publicId, KK.systemId);
        case rK.Element: {
          const aK = function(KK) {
            let wK = ni[KK.tagName] ? ni[KK.tagName] : KK.tagName;
            return "link" === wK && KK.attributes._cssText && (wK = "style"), wK
          }(KK);
          let AK;
          KK.isSVG ? AK = pK.createElementNS("http://www.w3.org/2000/svg", aK) : (KK.isCustom && (null == (iK = pK.defaultView) ? void 0 : iK.customElements) && !pK.defaultView.customElements.get(KK.tagName) && pK.defaultView.customElements.define(KK.tagName, class extends pK.defaultView.HTMLElement {}), AK = pK.createElement(aK));
          const VK = {};
          for (const iK in KK.attributes) {
            if (!Object.prototype.hasOwnProperty.call(KK.attributes, iK)) continue;
            let rK = KK.attributes[iK];
            if (("option" !== aK || "selected" !== iK || !1 !== rK) && null !== rK)
              if (!0 === rK && (rK = ""), iK.startsWith("rr_")) VK[iK] = rK;
              else {
                if ("string" !== typeof rK);
                else {
                  if ("style" === aK && "_cssText" === iK) {
                    ap(KK, AK, rK, wK);
                    continue
                  }
                  if ("textarea" === aK && "value" === iK) {
                    AK.appendChild(pK.createTextNode(rK)), KK.childNodes = [];
                    continue
                  }
                }
                try {
                  if (KK.isSVG && "xlink:href" === iK) AK.setAttributeNS("http://www.w3.org/1999/xlink", iK, rK.toString());
                  else if ("onload" === iK || "onclick" === iK || "onmouse" === iK.substring(0, 7)) AK.setAttribute("_" + iK, rK.toString());
                  else {
                    if ("meta" === aK && "Content-Security-Policy" === KK.attributes["http-equiv"] && "content" === iK) {
                      AK.setAttribute("csp-content", rK.toString());
                      continue
                    }
                    "link" === aK && ("preload" === KK.attributes.rel && "script" === KK.attributes.as || "modulepreload" === KK.attributes.rel) || "link" === aK && "prefetch" === KK.attributes.rel && "string" === typeof KK.attributes.href && "js" === JK(KK.attributes.href) || ("img" === aK && KK.attributes.srcset && KK.attributes.rr_dataURL ? AK.setAttribute("rrweb-original-srcset", KK.attributes.srcset) : AK.setAttribute(iK, rK.toString()))
                  }
                } catch (XK) {}
              }
          }
          for (const wK in VK) {
            const iK = VK[wK];
            if ("canvas" === aK && "rr_dataURL" === wK) {
              const KK = pK.createElement("img");
              KK.onload = () => {
                const wK = AK.getContext("2d");
                wK && wK.drawImage(KK, 0, 0, KK.width, KK.height)
              }, KK.src = iK.toString(), AK.RRNodeType && (AK.rr_dataURL = iK.toString())
            } else if ("img" === aK && "rr_dataURL" === wK) {
              const wK = AK;
              wK.currentSrc.startsWith("data:") || (wK.setAttribute("rrweb-original-src", KK.attributes.src), wK.src = iK.toString())
            }
            if ("rr_width" === wK) AK.style.setProperty("width", iK.toString());
            else if ("rr_height" === wK) AK.style.setProperty("height", iK.toString());
            else if ("rr_mediaCurrentTime" === wK && "number" === typeof iK) AK.currentTime = iK;
            else if ("rr_mediaState" === wK) switch (iK) {
              case "played":
                AK.play().catch((KK => console.warn("media playback error", KK)));
                break;
              case "paused":
                AK.pause()
            } else "rr_mediaPlaybackRate" === wK && "number" === typeof iK ? AK.playbackRate = iK : "rr_mediaMuted" === wK && "boolean" === typeof iK ? AK.muted = iK : "rr_mediaLoop" === wK && "boolean" === typeof iK ? AK.loop = iK : "rr_mediaVolume" === wK && "number" === typeof iK ? AK.volume = iK : "rr_open_mode" === wK && AK.setAttribute("rr_open_mode", iK)
          }
          if (KK.isShadowHost)
            if (AK.shadowRoot)
              for (; AK.shadowRoot.firstChild;) AK.shadowRoot.removeChild(AK.shadowRoot.firstChild);
            else AK.attachShadow({
              mode: "open"
            });
          return "input" !== aK && "textarea" !== aK || AK.setAttribute("autocomplete", "off"), AK
        }
        case rK.Text:
          return KK.isStyle && aK ? pK.createTextNode(Bi(KK.textContent, AK)) : pK.createTextNode(KK.textContent);
        case rK.CDATA:
          return pK.createCDATASection(KK.textContent);
        case rK.Comment:
          return pK.createComment(KK.textContent);
        default:
          return null
      }
    }

    function Xp(KK, wK) {
      const {
        doc: iK,
        mirror: pK,
        skipChild: aK = !1,
        hackCss: AK = !0,
        afterAppend: XK,
        cache: VK
      } = wK;
      if (pK.has(KK.id)) {
        const wK = pK.getNode(KK.id),
          iK = pK.getMeta(wK);
        if (WK = KK, (QK = iK) && WK && QK.type === WK.type && (QK.type === rK.Document ? QK.compatMode === WK.compatMode : QK.type === rK.DocumentType ? QK.name === WK.name && QK.publicId === WK.publicId && QK.systemId === WK.systemId : QK.type === rK.Comment || QK.type === rK.Text || QK.type === rK.CDATA ? QK.textContent === WK.textContent : QK.type === rK.Element && QK.tagName === WK.tagName && JSON.stringify(QK.attributes) === JSON.stringify(WK.attributes) && QK.isSVG === WK.isSVG && QK.needBlock === WK.needBlock)) return pK.getNode(KK.id)
      }
      var QK, WK;
      let UK = Ap(KK, {
        doc: iK,
        hackCss: AK,
        cache: VK
      });
      if (!UK) return null;
      if (KK.rootId && pK.getNode(KK.rootId) !== iK && pK.replace(KK.rootId, iK), KK.type === rK.Document && (iK.close(), iK.open(), "BackCompat" === KK.compatMode && KK.childNodes && KK.childNodes[0].type !== rK.DocumentType && (KK.childNodes[0].type === rK.Element && "xmlns" in KK.childNodes[0].attributes && "http://www.w3.org/1999/xhtml" === KK.childNodes[0].attributes.xmlns ? iK.write('<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "">') : iK.write('<!DOCTYPE html PUBLIC "-//W3C//DTD HTML 4.0 Transitional//EN" "">')), UK = iK), pK.add(UK, KK), (KK.type === rK.Document || KK.type === rK.Element) && !aK)
        for (const vK of KK.childNodes) {
          const wK = Xp(vK, {
            doc: iK,
            mirror: pK,
            skipChild: !1,
            hackCss: AK,
            afterAppend: XK,
            cache: VK
          });
          if (wK) {
            if (vK.isShadow && YK(UK) && UK.shadowRoot) UK.shadowRoot.appendChild(wK);
            else if (KK.type === rK.Document && vK.type == rK.Element) {
              const KK = wK;
              let iK = null;
              KK.childNodes.forEach((KK => {
                "BODY" === KK.nodeName && (iK = KK)
              })), iK ? (KK.removeChild(iK), UK.appendChild(wK), KK.appendChild(iK)) : UK.appendChild(wK)
            } else UK.appendChild(wK);
            XK && XK(wK, vK.id)
          } else console.warn("Failed to rebuild", vK)
        }
      return UK
    }

    function Vp(KK, wK) {
      pp(wK);
      const {
        doc: iK,
        onVisit: pK,
        hackCss: aK = !0,
        afterAppend: AK,
        cache: XK,
        mirror: VK = new HK
      } = wK, QK = Xp(KK, {
        doc: iK,
        mirror: VK,
        skipChild: !1,
        hackCss: aK,
        afterAppend: AK,
        cache: XK
      });
      return function(KK, wK) {
        for (const pK of KK.getIds()) KK.has(pK) && (iK = KK.getNode(pK), wK(iK));
        var iK
      }(VK, (KK => {
        pK && pK(KK),
          function(KK, wK) {
            const iK = wK.getMeta(KK);
            if ((null == iK ? void 0 : iK.type) !== rK.Element) return;
            const pK = KK;
            for (const aK in iK.attributes) {
              if (!Object.prototype.hasOwnProperty.call(iK.attributes, aK) || !aK.startsWith("rr_")) continue;
              const KK = iK.attributes[aK];
              "rr_scrollLeft" === aK && (pK.scrollLeft = KK), "rr_scrollTop" === aK && (pK.scrollTop = KK)
            }
          }(KK, VK)
      })), QK
    }
    var rp = Object.defineProperty,
      Qp = (KK, wK, iK) => ((KK, wK, iK) => wK in KK ? rp(KK, wK, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: iK
      }) : KK[wK] = iK)(KK, "symbol" !== typeof wK ? wK + "" : wK, iK),
      Wp = Object.defineProperty,
      Up = (KK, wK, iK) => ((KK, wK, iK) => wK in KK ? Wp(KK, wK, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: iK
      }) : KK[wK] = iK)(KK, "symbol" !== typeof wK ? wK + "" : wK, iK);
    Date.now().toString();
    let vp = class {
      constructor() {
        Up(this, "idNodeMap", new Map), Up(this, "nodeMetaMap", new WeakMap)
      }
      getId(KK) {
        var wK;
        if (!KK) return -1;
        return (null == (wK = this.getMeta(KK)) ? void 0 : wK.id) ?? -1
      }
      getNode(KK) {
        return this.idNodeMap.get(KK) || null
      }
      getIds() {
        return Array.from(this.idNodeMap.keys())
      }
      getMeta(KK) {
        return this.nodeMetaMap.get(KK) || null
      }
      removeNodeFromMap(KK) {
        const wK = this.getId(KK);
        this.idNodeMap.delete(wK), KK.childNodes && KK.childNodes.forEach((KK => this.removeNodeFromMap(KK)))
      }
      has(KK) {
        return this.idNodeMap.has(KK)
      }
      hasNode(KK) {
        return this.nodeMetaMap.has(KK)
      }
      add(KK, wK) {
        const iK = wK.id;
        this.idNodeMap.set(iK, KK), this.nodeMetaMap.set(KK, wK)
      }
      replace(KK, wK) {
        const iK = this.getNode(KK);
        if (iK) {
          const KK = this.nodeMetaMap.get(iK);
          KK && this.nodeMetaMap.set(wK, KK)
        }
        this.idNodeMap.set(KK, wK)
      }
      reset() {
        this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
      }
    };

    function sp(KK) {
      return KK && KK.__esModule && Object.prototype.hasOwnProperty.call(KK, "default") ? KK.default : KK
    }

    function jp(KK) {
      if (KK.__esModule) return KK;
      var wK = KK.default;
      if ("function" == typeof wK) {
        var iK = function KK() {
          return this instanceof KK ? Reflect.construct(wK, arguments, this.constructor) : wK.apply(this, arguments)
        };
        iK.prototype = wK.prototype
      } else iK = {};
      return Object.defineProperty(iK, "__esModule", {
        value: !0
      }), Object.keys(KK).forEach((function(wK) {
        var pK = Object.getOwnPropertyDescriptor(KK, wK);
        Object.defineProperty(iK, wK, pK.get ? pK : {
          enumerable: !0,
          get: function() {
            return KK[wK]
          }
        })
      })), iK
    }
    var tp, Rp = {
      exports: {}
    };

    function cp() {
      if (tp) return Rp.exports;
      tp = 1;
      var KK = String,
        wK = function() {
          return {
            isColorSupported: !1,
            reset: KK,
            bold: KK,
            dim: KK,
            italic: KK,
            underline: KK,
            inverse: KK,
            hidden: KK,
            strikethrough: KK,
            black: KK,
            red: KK,
            green: KK,
            yellow: KK,
            blue: KK,
            magenta: KK,
            cyan: KK,
            white: KK,
            gray: KK,
            bgBlack: KK,
            bgRed: KK,
            bgGreen: KK,
            bgYellow: KK,
            bgBlue: KK,
            bgMagenta: KK,
            bgCyan: KK,
            bgWhite: KK
          }
        };
      return Rp.exports = wK(), Rp.exports.createColors = wK, Rp.exports
    }
    const Pp = jp(Object.freeze(Object.defineProperty({
      __proto__: null,
      default: {}
    }, Symbol.toStringTag, {
      value: "Module"
    })));
    var Yp, qp;

    function gp() {
      if (qp) return Yp;
      qp = 1;
      let KK = cp(),
        wK = Pp;
      class iK extends Error {
        constructor(KK, wK, pK, aK, AK, XK) {
          super(KK), this.name = "CssSyntaxError", this.reason = KK, AK && (this.file = AK), aK && (this.source = aK), XK && (this.plugin = XK), "undefined" !== typeof wK && "undefined" !== typeof pK && ("number" === typeof wK ? (this.line = wK, this.column = pK) : (this.line = wK.line, this.column = wK.column, this.endLine = pK.line, this.endColumn = pK.column)), this.setMessage(), Error.captureStackTrace && Error.captureStackTrace(this, iK)
        }
        setMessage() {
          this.message = this.plugin ? this.plugin + ": " : "", this.message += this.file ? this.file : "<css input>", "undefined" !== typeof this.line && (this.message += ":" + this.line + ":" + this.column), this.message += ": " + this.reason
        }
        showSourceCode(iK) {
          if (!this.source) return "";
          let pK = this.source;
          null == iK && (iK = KK.isColorSupported), wK && iK && (pK = wK(pK));
          let aK, AK, XK = pK.split(/\r?\n/),
            VK = Math.max(this.line - 3, 0),
            rK = Math.min(this.line + 2, XK.length),
            QK = String(rK).length;
          if (iK) {
            let {
              bold: wK,
              gray: iK,
              red: pK
            } = KK.createColors(!0);
            aK = KK => wK(pK(KK)), AK = KK => iK(KK)
          } else aK = AK = KK => KK;
          return XK.slice(VK, rK).map(((KK, wK) => {
            let iK = VK + 1 + wK,
              pK = " " + (" " + iK).slice(-QK) + " | ";
            if (iK === this.line) {
              let wK = AK(pK.replace(/\d/g, " ")) + KK.slice(0, this.column - 1).replace(/[^\t]/g, " ");
              return aK(">") + AK(pK) + KK + "\n " + wK + aK("^")
            }
            return " " + AK(pK) + KK
          })).join("\n")
        }
        toString() {
          let KK = this.showSourceCode();
          return KK && (KK = "\n\n" + KK + "\n"), this.name + ": " + this.message + KK
        }
      }
      return Yp = iK, iK.default = iK, Yp
    }
    var Ip, Lp, Hp, hp, Np, bp, Cp, Dp, Jp, Mp, Op, dp, fp, ep, op, Fp, Zp, xp, yp, zp, Sp, mp, Tp, Gp, Ep, kp, lp, np, Bp, Ka, wa, ia, pa, aa, Aa, Xa, Va, ra, Qa, Wa, Ua, va, sa, ja, ta, Ra, ca, Pa, ua, Ya, qa, ga, Ia, La = {};

    function Ha() {
      return Ip || (Ip = 1, La.isClean = Symbol("isClean"), La.my = Symbol("my")), La
    }

    function ha() {
      if (Hp) return Lp;
      Hp = 1;
      const KK = {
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
      class wK {
        constructor(KK) {
          this.builder = KK
        }
        atrule(KK, wK) {
          let iK = "@" + KK.name,
            pK = KK.params ? this.rawValue(KK, "params") : "";
          if ("undefined" !== typeof KK.raws.afterName ? iK += KK.raws.afterName : pK && (iK += " "), KK.nodes) this.block(KK, iK + pK);
          else {
            let aK = (KK.raws.between || "") + (wK ? ";" : "");
            this.builder(iK + pK + aK, KK)
          }
        }
        beforeAfter(KK, wK) {
          let iK;
          iK = "decl" === KK.type ? this.raw(KK, null, "beforeDecl") : "comment" === KK.type ? this.raw(KK, null, "beforeComment") : "before" === wK ? this.raw(KK, null, "beforeRule") : this.raw(KK, null, "beforeClose");
          let pK = KK.parent,
            aK = 0;
          for (; pK && "root" !== pK.type;) aK += 1, pK = pK.parent;
          if (iK.includes("\n")) {
            let wK = this.raw(KK, null, "indent");
            if (wK.length)
              for (let KK = 0; KK < aK; KK++) iK += wK
          }
          return iK
        }
        block(KK, wK) {
          let iK, pK = this.raw(KK, "between", "beforeOpen");
          this.builder(wK + pK + "{", KK, "start"), KK.nodes && KK.nodes.length ? (this.body(KK), iK = this.raw(KK, "after")) : iK = this.raw(KK, "after", "emptyBody"), iK && this.builder(iK), this.builder("}", KK, "end")
        }
        body(KK) {
          let wK = KK.nodes.length - 1;
          for (; wK > 0 && "comment" === KK.nodes[wK].type;) wK -= 1;
          let iK = this.raw(KK, "semicolon");
          for (let pK = 0; pK < KK.nodes.length; pK++) {
            let aK = KK.nodes[pK],
              AK = this.raw(aK, "before");
            AK && this.builder(AK), this.stringify(aK, wK !== pK || iK)
          }
        }
        comment(KK) {
          let wK = this.raw(KK, "left", "commentLeft"),
            iK = this.raw(KK, "right", "commentRight");
          this.builder("/*" + wK + KK.text + iK + "*/", KK)
        }
        decl(KK, wK) {
          let iK = this.raw(KK, "between", "colon"),
            pK = KK.prop + iK + this.rawValue(KK, "value");
          KK.important && (pK += KK.raws.important || " !important"), wK && (pK += ";"), this.builder(pK, KK)
        }
        document(KK) {
          this.body(KK)
        }
        raw(wK, iK, pK) {
          let aK;
          if (pK || (pK = iK), iK && (aK = wK.raws[iK], "undefined" !== typeof aK)) return aK;
          let AK = wK.parent;
          if ("before" === pK) {
            if (!AK || "root" === AK.type && AK.first === wK) return "";
            if (AK && "document" === AK.type) return ""
          }
          if (!AK) return KK[pK];
          let XK = wK.root();
          if (XK.rawCache || (XK.rawCache = {}), "undefined" !== typeof XK.rawCache[pK]) return XK.rawCache[pK];
          if ("before" === pK || "after" === pK) return this.beforeAfter(wK, pK);
          {
            let KK = "raw" + ((VK = pK)[0].toUpperCase() + VK.slice(1));
            this[KK] ? aK = this[KK](XK, wK) : XK.walk((KK => {
              if (aK = KK.raws[iK], "undefined" !== typeof aK) return !1
            }))
          }
          var VK;
          return "undefined" === typeof aK && (aK = KK[pK]), XK.rawCache[pK] = aK, aK
        }
        rawBeforeClose(KK) {
          let wK;
          return KK.walk((KK => {
            if (KK.nodes && KK.nodes.length > 0 && "undefined" !== typeof KK.raws.after) return wK = KK.raws.after, wK.includes("\n") && (wK = wK.replace(/[^\n]+$/, "")), !1
          })), wK && (wK = wK.replace(/\S/g, "")), wK
        }
        rawBeforeComment(KK, wK) {
          let iK;
          return KK.walkComments((KK => {
            if ("undefined" !== typeof KK.raws.before) return iK = KK.raws.before, iK.includes("\n") && (iK = iK.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof iK ? iK = this.raw(wK, null, "beforeDecl") : iK && (iK = iK.replace(/\S/g, "")), iK
        }
        rawBeforeDecl(KK, wK) {
          let iK;
          return KK.walkDecls((KK => {
            if ("undefined" !== typeof KK.raws.before) return iK = KK.raws.before, iK.includes("\n") && (iK = iK.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof iK ? iK = this.raw(wK, null, "beforeRule") : iK && (iK = iK.replace(/\S/g, "")), iK
        }
        rawBeforeOpen(KK) {
          let wK;
          return KK.walk((KK => {
            if ("decl" !== KK.type && (wK = KK.raws.between, "undefined" !== typeof wK)) return !1
          })), wK
        }
        rawBeforeRule(KK) {
          let wK;
          return KK.walk((iK => {
            if (iK.nodes && (iK.parent !== KK || KK.first !== iK) && "undefined" !== typeof iK.raws.before) return wK = iK.raws.before, wK.includes("\n") && (wK = wK.replace(/[^\n]+$/, "")), !1
          })), wK && (wK = wK.replace(/\S/g, "")), wK
        }
        rawColon(KK) {
          let wK;
          return KK.walkDecls((KK => {
            if ("undefined" !== typeof KK.raws.between) return wK = KK.raws.between.replace(/[^\s:]/g, ""), !1
          })), wK
        }
        rawEmptyBody(KK) {
          let wK;
          return KK.walk((KK => {
            if (KK.nodes && 0 === KK.nodes.length && (wK = KK.raws.after, "undefined" !== typeof wK)) return !1
          })), wK
        }
        rawIndent(KK) {
          if (KK.raws.indent) return KK.raws.indent;
          let wK;
          return KK.walk((iK => {
            let pK = iK.parent;
            if (pK && pK !== KK && pK.parent && pK.parent === KK && "undefined" !== typeof iK.raws.before) {
              let KK = iK.raws.before.split("\n");
              return wK = KK[KK.length - 1], wK = wK.replace(/\S/g, ""), !1
            }
          })), wK
        }
        rawSemicolon(KK) {
          let wK;
          return KK.walk((KK => {
            if (KK.nodes && KK.nodes.length && "decl" === KK.last.type && (wK = KK.raws.semicolon, "undefined" !== typeof wK)) return !1
          })), wK
        }
        rawValue(KK, wK) {
          let iK = KK[wK],
            pK = KK.raws[wK];
          return pK && pK.value === iK ? pK.raw : iK
        }
        root(KK) {
          this.body(KK), KK.raws.after && this.builder(KK.raws.after)
        }
        rule(KK) {
          this.block(KK, this.rawValue(KK, "selector")), KK.raws.ownSemicolon && this.builder(KK.raws.ownSemicolon, KK, "end")
        }
        stringify(KK, wK) {
          if (!this[KK.type]) throw new Error("Unknown AST node type " + KK.type + ". Maybe you need to change PostCSS stringifier.");
          this[KK.type](KK, wK)
        }
      }
      return Lp = wK, wK.default = wK, Lp
    }

    function Na() {
      if (Np) return hp;
      Np = 1;
      let KK = ha();

      function wK(wK, iK) {
        new KK(iK).stringify(wK)
      }
      return hp = wK, wK.default = wK, hp
    }

    function ba() {
      if (Cp) return bp;
      Cp = 1;
      let {
        isClean: KK,
        my: wK
      } = Ha(), iK = gp(), pK = ha(), aK = Na();

      function AK(KK, wK) {
        let iK = new KK.constructor;
        for (let pK in KK) {
          if (!Object.prototype.hasOwnProperty.call(KK, pK)) continue;
          if ("proxyCache" === pK) continue;
          let aK = KK[pK],
            XK = typeof aK;
          "parent" === pK && "object" === XK ? wK && (iK[pK] = wK) : "source" === pK ? iK[pK] = aK : Array.isArray(aK) ? iK[pK] = aK.map((KK => AK(KK, iK))) : ("object" === XK && null !== aK && (aK = AK(aK)), iK[pK] = aK)
        }
        return iK
      }
      class XK {
        constructor() {
          let iK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          this.raws = {}, this[KK] = !1, this[wK] = !0;
          for (let KK in iK)
            if ("nodes" === KK) {
              this.nodes = [];
              for (let wK of iK[KK]) "function" === typeof wK.clone ? this.append(wK.clone()) : this.append(wK)
            } else this[KK] = iK[KK]
        }
        addToError(KK) {
          if (KK.postcssNode = this, KK.stack && this.source && /\n\s{4}at /.test(KK.stack)) {
            let wK = this.source;
            KK.stack = KK.stack.replace(/\n\s{4}at /, `$&${wK.input.from}:${wK.start.line}:${wK.start.column}$&`)
          }
          return KK
        }
        after(KK) {
          return this.parent.insertAfter(this, KK), this
        }
        assign() {
          let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          for (let wK in KK) this[wK] = KK[wK];
          return this
        }
        before(KK) {
          return this.parent.insertBefore(this, KK), this
        }
        cleanRaws(KK) {
          delete this.raws.before, delete this.raws.after, KK || delete this.raws.between
        }
        clone() {
          let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            wK = AK(this);
          for (let iK in KK) wK[iK] = KK[iK];
          return wK
        }
        cloneAfter() {
          let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            wK = this.clone(KK);
          return this.parent.insertAfter(this, wK), wK
        }
        cloneBefore() {
          let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            wK = this.clone(KK);
          return this.parent.insertBefore(this, wK), wK
        }
        error(KK) {
          let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.source) {
            let {
              end: iK,
              start: pK
            } = this.rangeBy(wK);
            return this.source.input.error(KK, {
              column: pK.column,
              line: pK.line
            }, {
              column: iK.column,
              line: iK.line
            }, wK)
          }
          return new iK(KK)
        }
        getProxyProcessor() {
          return {
            get: (KK, wK) => "proxyOf" === wK ? KK : "root" === wK ? () => KK.root().toProxy() : KK[wK],
            set: (KK, wK, iK) => (KK[wK] === iK || (KK[wK] = iK, "prop" !== wK && "value" !== wK && "name" !== wK && "params" !== wK && "important" !== wK && "text" !== wK || KK.markDirty()), !0)
          }
        }
        markDirty() {
          if (this[KK]) {
            this[KK] = !1;
            let wK = this;
            for (; wK = wK.parent;) wK[KK] = !1
          }
        }
        next() {
          if (!this.parent) return;
          let KK = this.parent.index(this);
          return this.parent.nodes[KK + 1]
        }
        positionBy(KK, wK) {
          let iK = this.source.start;
          if (KK.index) iK = this.positionInside(KK.index, wK);
          else if (KK.word) {
            let pK = (wK = this.toString()).indexOf(KK.word); - 1 !== pK && (iK = this.positionInside(pK, wK))
          }
          return iK
        }
        positionInside(KK, wK) {
          let iK = wK || this.toString(),
            pK = this.source.start.column,
            aK = this.source.start.line;
          for (let AK = 0; AK < KK; AK++) "\n" === iK[AK] ? (pK = 1, aK += 1) : pK += 1;
          return {
            column: pK,
            line: aK
          }
        }
        prev() {
          if (!this.parent) return;
          let KK = this.parent.index(this);
          return this.parent.nodes[KK - 1]
        }
        rangeBy(KK) {
          let wK = {
              column: this.source.start.column,
              line: this.source.start.line
            },
            iK = this.source.end ? {
              column: this.source.end.column + 1,
              line: this.source.end.line
            } : {
              column: wK.column + 1,
              line: wK.line
            };
          if (KK.word) {
            let pK = this.toString(),
              aK = pK.indexOf(KK.word); - 1 !== aK && (wK = this.positionInside(aK, pK), iK = this.positionInside(aK + KK.word.length, pK))
          } else KK.start ? wK = {
            column: KK.start.column,
            line: KK.start.line
          } : KK.index && (wK = this.positionInside(KK.index)), KK.end ? iK = {
            column: KK.end.column,
            line: KK.end.line
          } : "number" === typeof KK.endIndex ? iK = this.positionInside(KK.endIndex) : KK.index && (iK = this.positionInside(KK.index + 1));
          return (iK.line < wK.line || iK.line === wK.line && iK.column <= wK.column) && (iK = {
            column: wK.column + 1,
            line: wK.line
          }), {
            end: iK,
            start: wK
          }
        }
        raw(KK, wK) {
          return (new pK).raw(this, KK, wK)
        }
        remove() {
          return this.parent && this.parent.removeChild(this), this.parent = void 0, this
        }
        replaceWith() {
          if (this.parent) {
            let pK = this,
              aK = !1;
            for (var KK = arguments.length, wK = new Array(KK), iK = 0; iK < KK; iK++) wK[iK] = arguments[iK];
            for (let KK of wK) KK === this ? aK = !0 : aK ? (this.parent.insertAfter(pK, KK), pK = KK) : this.parent.insertBefore(pK, KK);
            aK || this.remove()
          }
          return this
        }
        root() {
          let KK = this;
          for (; KK.parent && "document" !== KK.parent.type;) KK = KK.parent;
          return KK
        }
        toJSON(KK, wK) {
          let iK = {},
            pK = null == wK;
          wK = wK || new Map;
          let aK = 0;
          for (let AK in this) {
            if (!Object.prototype.hasOwnProperty.call(this, AK)) continue;
            if ("parent" === AK || "proxyCache" === AK) continue;
            let KK = this[AK];
            if (Array.isArray(KK)) iK[AK] = KK.map((KK => "object" === typeof KK && KK.toJSON ? KK.toJSON(null, wK) : KK));
            else if ("object" === typeof KK && KK.toJSON) iK[AK] = KK.toJSON(null, wK);
            else if ("source" === AK) {
              let pK = wK.get(KK.input);
              null == pK && (pK = aK, wK.set(KK.input, aK), aK++), iK[AK] = {
                end: KK.end,
                inputId: pK,
                start: KK.start
              }
            } else iK[AK] = KK
          }
          return pK && (iK.inputs = [...wK.keys()].map((KK => KK.toJSON()))), iK
        }
        toProxy() {
          return this.proxyCache || (this.proxyCache = new Proxy(this, this.getProxyProcessor())), this.proxyCache
        }
        toString() {
          let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : aK;
          KK.stringify && (KK = KK.stringify);
          let wK = "";
          return KK(this, (KK => {
            wK += KK
          })), wK
        }
        warn(KK, wK, iK) {
          let pK = {
            node: this
          };
          for (let aK in iK) pK[aK] = iK[aK];
          return KK.warn(wK, pK)
        }
        get proxyOf() {
          return this
        }
      }
      return bp = XK, XK.default = XK, bp
    }

    function Ca() {
      if (Jp) return Dp;
      Jp = 1;
      let KK = ba();
      class wK extends KK {
        constructor(KK) {
          KK && "undefined" !== typeof KK.value && "string" !== typeof KK.value && (KK = {
            ...KK,
            value: String(KK.value)
          }), super(KK), this.type = "decl"
        }
        get variable() {
          return this.prop.startsWith("--") || "$" === this.prop[0]
        }
      }
      return Dp = wK, wK.default = wK, Dp
    }

    function Da() {
      if (Op) return Mp;
      Op = 1;
      return Mp = {
        nanoid: function() {
          let KK = "",
            wK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 21;
          for (; wK--;) KK += "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict" [64 * Math.random() | 0];
          return KK
        },
        customAlphabet: function(KK) {
          let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 21;
          return function() {
            let iK = "",
              pK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : wK;
            for (; pK--;) iK += KK[Math.random() * KK.length | 0];
            return iK
          }
        }
      }, Mp
    }

    function Ja() {
      if (fp) return dp;
      fp = 1;
      let {
        SourceMapConsumer: KK,
        SourceMapGenerator: wK
      } = Pp, {
        existsSync: iK,
        readFileSync: pK
      } = Pp, {
        dirname: aK,
        join: AK
      } = Pp;
      class XK {
        constructor(KK, wK) {
          if (!1 === wK.map) return;
          this.loadAnnotation(KK), this.inline = this.startWith(this.annotation, "data:");
          let iK = wK.map ? wK.map.prev : void 0,
            pK = this.loadMap(wK.from, iK);
          !this.mapFile && wK.from && (this.mapFile = wK.from), this.mapFile && (this.root = aK(this.mapFile)), pK && (this.text = pK)
        }
        consumer() {
          return this.consumerCache || (this.consumerCache = new KK(this.text)), this.consumerCache
        }
        decodeInline(KK) {
          if (/^data:application\/json;charset=utf-?8,/.test(KK) || /^data:application\/json,/.test(KK)) return decodeURIComponent(KK.substr(RegExp.lastMatch.length));
          if (/^data:application\/json;charset=utf-?8;base64,/.test(KK) || /^data:application\/json;base64,/.test(KK)) return wK = KK.substr(RegExp.lastMatch.length), Buffer ? Buffer.from(wK, "base64").toString() : window.atob(wK);
          var wK;
          let iK = KK.match(/data:application\/json;([^,]+),/)[1];
          throw new Error("Unsupported source map encoding " + iK)
        }
        getAnnotationURL(KK) {
          return KK.replace(/^\/\*\s*# sourceMappingURL=/, "").trim()
        }
        isMap(KK) {
          return "object" === typeof KK && ("string" === typeof KK.mappings || "string" === typeof KK._mappings || Array.isArray(KK.sections))
        }
        loadAnnotation(KK) {
          let wK = KK.match(/\/\*\s*# sourceMappingURL=/gm);
          if (!wK) return;
          let iK = KK.lastIndexOf(wK.pop()),
            pK = KK.indexOf("*/", iK);
          iK > -1 && pK > -1 && (this.annotation = this.getAnnotationURL(KK.substring(iK, pK)))
        }
        loadFile(KK) {
          if (this.root = aK(KK), iK(KK)) return this.mapFile = KK, pK(KK, "utf-8").toString().trim()
        }
        loadMap(iK, pK) {
          if (!1 === pK) return !1;
          if (pK) {
            if ("string" === typeof pK) return pK;
            if ("function" !== typeof pK) {
              if (pK instanceof KK) return wK.fromSourceMap(pK).toString();
              if (pK instanceof wK) return pK.toString();
              if (this.isMap(pK)) return JSON.stringify(pK);
              throw new Error("Unsupported previous source map format: " + pK.toString())
            } {
              let KK = pK(iK);
              if (KK) {
                let wK = this.loadFile(KK);
                if (!wK) throw new Error("Unable to load previous source map: " + KK.toString());
                return wK
              }
            }
          } else {
            if (this.inline) return this.decodeInline(this.annotation);
            if (this.annotation) {
              let KK = this.annotation;
              return iK && (KK = AK(aK(iK), KK)), this.loadFile(KK)
            }
          }
        }
        startWith(KK, wK) {
          return !!KK && KK.substr(0, wK.length) === wK
        }
        withContent() {
          return !!(this.consumer().sourcesContent && this.consumer().sourcesContent.length > 0)
        }
      }
      return dp = XK, XK.default = XK, dp
    }

    function Ma() {
      if (op) return ep;
      op = 1;
      let {
        SourceMapConsumer: KK,
        SourceMapGenerator: wK
      } = Pp, {
        fileURLToPath: iK,
        pathToFileURL: pK
      } = Pp, {
        isAbsolute: aK,
        resolve: AK
      } = Pp, {
        nanoid: XK
      } = Da(), VK = Pp, rK = gp(), QK = Ja(), WK = Symbol("fromOffsetCache"), UK = Boolean(KK && wK), vK = Boolean(AK && aK);
      class sK {
        constructor(KK) {
          let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (null === KK || "undefined" === typeof KK || "object" === typeof KK && !KK.toString) throw new Error(`PostCSS received ${KK} instead of CSS string`);
          if (this.css = KK.toString(), "\ufeff" === this.css[0] || "\ufffe" === this.css[0] ? (this.hasBOM = !0, this.css = this.css.slice(1)) : this.hasBOM = !1, wK.from && (!vK || /^\w+:\/\//.test(wK.from) || aK(wK.from) ? this.file = wK.from : this.file = AK(wK.from)), vK && UK) {
            let KK = new QK(this.css, wK);
            if (KK.text) {
              this.map = KK;
              let wK = KK.consumer().file;
              !this.file && wK && (this.file = this.mapResolve(wK))
            }
          }
          this.file || (this.id = "<input css " + XK(6) + ">"), this.map && (this.map.file = this.from)
        }
        error(KK, wK, iK) {
          let aK, AK, XK, VK = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
          if (wK && "object" === typeof wK) {
            let KK = wK,
              pK = iK;
            if ("number" === typeof KK.offset) {
              let pK = this.fromOffset(KK.offset);
              wK = pK.line, iK = pK.col
            } else wK = KK.line, iK = KK.column;
            if ("number" === typeof pK.offset) {
              let KK = this.fromOffset(pK.offset);
              AK = KK.line, XK = KK.col
            } else AK = pK.line, XK = pK.column
          } else if (!iK) {
            let KK = this.fromOffset(wK);
            wK = KK.line, iK = KK.col
          }
          let QK = this.origin(wK, iK, AK, XK);
          return aK = QK ? new rK(KK, void 0 === QK.endLine ? QK.line : {
            column: QK.column,
            line: QK.line
          }, void 0 === QK.endLine ? QK.column : {
            column: QK.endColumn,
            line: QK.endLine
          }, QK.source, QK.file, VK.plugin) : new rK(KK, void 0 === AK ? wK : {
            column: iK,
            line: wK
          }, void 0 === AK ? iK : {
            column: XK,
            line: AK
          }, this.css, this.file, VK.plugin), aK.input = {
            column: iK,
            endColumn: XK,
            endLine: AK,
            line: wK,
            source: this.css
          }, this.file && (pK && (aK.input.url = pK(this.file).toString()), aK.input.file = this.file), aK
        }
        fromOffset(KK) {
          let wK, iK;
          if (this[WK]) iK = this[WK];
          else {
            let KK = this.css.split("\n");
            iK = new Array(KK.length);
            let wK = 0;
            for (let pK = 0, aK = KK.length; pK < aK; pK++) iK[pK] = wK, wK += KK[pK].length + 1;
            this[WK] = iK
          }
          wK = iK[iK.length - 1];
          let pK = 0;
          if (KK >= wK) pK = iK.length - 1;
          else {
            let wK, aK = iK.length - 2;
            for (; pK < aK;)
              if (wK = pK + (aK - pK >> 1), KK < iK[wK]) aK = wK - 1;
              else {
                if (!(KK >= iK[wK + 1])) {
                  pK = wK;
                  break
                }
                pK = wK + 1
              }
          }
          return {
            col: KK - iK[pK] + 1,
            line: pK + 1
          }
        }
        mapResolve(KK) {
          return /^\w+:\/\//.test(KK) ? KK : AK(this.map.consumer().sourceRoot || this.map.root || ".", KK)
        }
        origin(KK, wK, AK, XK) {
          if (!this.map) return !1;
          let VK, rK, QK = this.map.consumer(),
            WK = QK.originalPositionFor({
              column: wK,
              line: KK
            });
          if (!WK.source) return !1;
          "number" === typeof AK && (VK = QK.originalPositionFor({
            column: XK,
            line: AK
          })), rK = aK(WK.source) ? pK(WK.source) : new URL(WK.source, this.map.consumer().sourceRoot || pK(this.map.mapFile));
          let UK = {
            column: WK.column,
            endColumn: VK && VK.column,
            endLine: VK && VK.line,
            line: WK.line,
            url: rK.toString()
          };
          if ("file:" === rK.protocol) {
            if (!iK) throw new Error("file: protocol is not available in this PostCSS build");
            UK.file = iK(rK)
          }
          let vK = QK.sourceContentFor(WK.source);
          return vK && (UK.source = vK), UK
        }
        toJSON() {
          let KK = {};
          for (let wK of ["hasBOM", "css", "file", "id"]) null != this[wK] && (KK[wK] = this[wK]);
          return this.map && (KK.map = {
            ...this.map
          }, KK.map.consumerCache && (KK.map.consumerCache = void 0)), KK
        }
        get from() {
          return this.file || this.id
        }
      }
      return ep = sK, sK.default = sK, VK && VK.registerInput && VK.registerInput(sK), ep
    }

    function Oa() {
      if (Zp) return Fp;
      Zp = 1;
      let {
        SourceMapConsumer: KK,
        SourceMapGenerator: wK
      } = Pp, {
        dirname: iK,
        relative: pK,
        resolve: aK,
        sep: AK
      } = Pp, {
        pathToFileURL: XK
      } = Pp, VK = Ma(), rK = Boolean(KK && wK), QK = Boolean(iK && aK && pK && AK);
      return Fp = class {
        constructor(KK, wK, iK, pK) {
          this.stringify = KK, this.mapOpts = iK.map || {}, this.root = wK, this.opts = iK, this.css = pK, this.originalCSS = pK, this.usesFileUrls = !this.mapOpts.from && this.mapOpts.absolute, this.memoizedFileURLs = new Map, this.memoizedPaths = new Map, this.memoizedURLs = new Map
        }
        addAnnotation() {
          let KK;
          KK = this.isInline() ? "data:application/json;base64," + this.toBase64(this.map.toString()) : "string" === typeof this.mapOpts.annotation ? this.mapOpts.annotation : "function" === typeof this.mapOpts.annotation ? this.mapOpts.annotation(this.opts.to, this.root) : this.outputFile() + ".map";
          let wK = "\n";
          this.css.includes("\r\n") && (wK = "\r\n"), this.css += wK + "/*# sourceMappingURL=" + KK + " */"
        }
        applyPrevMaps() {
          for (let wK of this.previous()) {
            let pK, aK = this.toUrl(this.path(wK.file)),
              AK = wK.root || iK(wK.file);
            !1 === this.mapOpts.sourcesContent ? (pK = new KK(wK.text), pK.sourcesContent && (pK.sourcesContent = null)) : pK = wK.consumer(), this.map.applySourceMap(pK, aK, this.toUrl(this.path(AK)))
          }
        }
        clearAnnotation() {
          if (!1 !== this.mapOpts.annotation)
            if (this.root) {
              let KK;
              for (let wK = this.root.nodes.length - 1; wK >= 0; wK--) KK = this.root.nodes[wK], "comment" === KK.type && 0 === KK.text.indexOf("# sourceMappingURL=") && this.root.removeChild(wK)
            } else this.css && (this.css = this.css.replace(/\n*?\/\*#[\S\s]*?\*\/$/gm, ""))
        }
        generate() {
          if (this.clearAnnotation(), QK && rK && this.isMap()) return this.generateMap();
          {
            let KK = "";
            return this.stringify(this.root, (wK => {
              KK += wK
            })), [KK]
          }
        }
        generateMap() {
          if (this.root) this.generateString();
          else if (1 === this.previous().length) {
            let KK = this.previous()[0].consumer();
            KK.file = this.outputFile(), this.map = wK.fromSourceMap(KK, {
              ignoreInvalidMapping: !0
            })
          } else this.map = new wK({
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
          this.css = "", this.map = new wK({
            file: this.outputFile(),
            ignoreInvalidMapping: !0
          });
          let KK, iK, pK = 1,
            aK = 1,
            AK = "<no source>",
            XK = {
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
          this.stringify(this.root, ((wK, VK, rK) => {
            if (this.css += wK, VK && "end" !== rK && (XK.generated.line = pK, XK.generated.column = aK - 1, VK.source && VK.source.start ? (XK.source = this.sourcePath(VK), XK.original.line = VK.source.start.line, XK.original.column = VK.source.start.column - 1, this.map.addMapping(XK)) : (XK.source = AK, XK.original.line = 1, XK.original.column = 0, this.map.addMapping(XK))), KK = wK.match(/\n/g), KK ? (pK += KK.length, iK = wK.lastIndexOf("\n"), aK = wK.length - iK) : aK += wK.length, VK && "start" !== rK) {
              let KK = VK.parent || {
                raws: {}
              };
              ("decl" === VK.type || "atrule" === VK.type && !VK.nodes) && VK === KK.last && !KK.raws.semicolon || (VK.source && VK.source.end ? (XK.source = this.sourcePath(VK), XK.original.line = VK.source.end.line, XK.original.column = VK.source.end.column - 1, XK.generated.line = pK, XK.generated.column = aK - 2, this.map.addMapping(XK)) : (XK.source = AK, XK.original.line = 1, XK.original.column = 0, XK.generated.line = pK, XK.generated.column = aK - 1, this.map.addMapping(XK)))
            }
          }))
        }
        isAnnotation() {
          return !!this.isInline() || ("undefined" !== typeof this.mapOpts.annotation ? this.mapOpts.annotation : !this.previous().length || this.previous().some((KK => KK.annotation)))
        }
        isInline() {
          if ("undefined" !== typeof this.mapOpts.inline) return this.mapOpts.inline;
          let KK = this.mapOpts.annotation;
          return ("undefined" === typeof KK || !0 === KK) && (!this.previous().length || this.previous().some((KK => KK.inline)))
        }
        isMap() {
          return "undefined" !== typeof this.opts.map ? !!this.opts.map : this.previous().length > 0
        }
        isSourcesContent() {
          return "undefined" !== typeof this.mapOpts.sourcesContent ? this.mapOpts.sourcesContent : !this.previous().length || this.previous().some((KK => KK.withContent()))
        }
        outputFile() {
          return this.opts.to ? this.path(this.opts.to) : this.opts.from ? this.path(this.opts.from) : "to.css"
        }
        path(KK) {
          if (this.mapOpts.absolute) return KK;
          if (60 === KK.charCodeAt(0)) return KK;
          if (/^\w+:\/\//.test(KK)) return KK;
          let wK = this.memoizedPaths.get(KK);
          if (wK) return wK;
          let AK = this.opts.to ? iK(this.opts.to) : ".";
          "string" === typeof this.mapOpts.annotation && (AK = iK(aK(AK, this.mapOpts.annotation)));
          let XK = pK(AK, KK);
          return this.memoizedPaths.set(KK, XK), XK
        }
        previous() {
          if (!this.previousMaps)
            if (this.previousMaps = [], this.root) this.root.walk((KK => {
              if (KK.source && KK.source.input.map) {
                let wK = KK.source.input.map;
                this.previousMaps.includes(wK) || this.previousMaps.push(wK)
              }
            }));
            else {
              let KK = new VK(this.originalCSS, this.opts);
              KK.map && this.previousMaps.push(KK.map)
            } return this.previousMaps
        }
        setSourcesContent() {
          let KK = {};
          if (this.root) this.root.walk((wK => {
            if (wK.source) {
              let iK = wK.source.input.from;
              if (iK && !KK[iK]) {
                KK[iK] = !0;
                let pK = this.usesFileUrls ? this.toFileUrl(iK) : this.toUrl(this.path(iK));
                this.map.setSourceContent(pK, wK.source.input.css)
              }
            }
          }));
          else if (this.css) {
            let KK = this.opts.from ? this.toUrl(this.path(this.opts.from)) : "<no source>";
            this.map.setSourceContent(KK, this.css)
          }
        }
        sourcePath(KK) {
          return this.mapOpts.from ? this.toUrl(this.mapOpts.from) : this.usesFileUrls ? this.toFileUrl(KK.source.input.from) : this.toUrl(this.path(KK.source.input.from))
        }
        toBase64(KK) {
          return Buffer ? Buffer.from(KK).toString("base64") : window.btoa(unescape(encodeURIComponent(KK)))
        }
        toFileUrl(KK) {
          let wK = this.memoizedFileURLs.get(KK);
          if (wK) return wK;
          if (XK) {
            let wK = XK(KK).toString();
            return this.memoizedFileURLs.set(KK, wK), wK
          }
          throw new Error("`map.absolute` option is not available in this PostCSS build")
        }
        toUrl(KK) {
          let wK = this.memoizedURLs.get(KK);
          if (wK) return wK;
          "\\" === AK && (KK = KK.replace(/\\/g, "/"));
          let iK = encodeURI(KK).replace(/[#?]/g, encodeURIComponent);
          return this.memoizedURLs.set(KK, iK), iK
        }
      }
    }

    function da() {
      if (yp) return xp;
      yp = 1;
      let KK = ba();
      class wK extends KK {
        constructor(KK) {
          super(KK), this.type = "comment"
        }
      }
      return xp = wK, wK.default = wK, xp
    }

    function fa() {
      if (Sp) return zp;
      Sp = 1;
      let KK, wK, iK, pK, {
          isClean: aK,
          my: AK
        } = Ha(),
        XK = Ca(),
        VK = da(),
        rK = ba();

      function QK(KK) {
        return KK.map((KK => (KK.nodes && (KK.nodes = QK(KK.nodes)), delete KK.source, KK)))
      }

      function WK(KK) {
        if (KK[aK] = !1, KK.proxyOf.nodes)
          for (let wK of KK.proxyOf.nodes) WK(wK)
      }
      class UK extends rK {
        append() {
          for (var KK = arguments.length, wK = new Array(KK), iK = 0; iK < KK; iK++) wK[iK] = arguments[iK];
          for (let pK of wK) {
            let KK = this.normalize(pK, this.last);
            for (let wK of KK) this.proxyOf.nodes.push(wK)
          }
          return this.markDirty(), this
        }
        cleanRaws(KK) {
          if (super.cleanRaws(KK), this.nodes)
            for (let wK of this.nodes) wK.cleanRaws(KK)
        }
        each(KK) {
          if (!this.proxyOf.nodes) return;
          let wK, iK, pK = this.getIterator();
          for (; this.indexes[pK] < this.proxyOf.nodes.length && (wK = this.indexes[pK], iK = KK(this.proxyOf.nodes[wK], wK), !1 !== iK);) this.indexes[pK] += 1;
          return delete this.indexes[pK], iK
        }
        every(KK) {
          return this.nodes.every(KK)
        }
        getIterator() {
          this.lastEach || (this.lastEach = 0), this.indexes || (this.indexes = {}), this.lastEach += 1;
          let KK = this.lastEach;
          return this.indexes[KK] = 0, KK
        }
        getProxyProcessor() {
          return {
            get: (KK, wK) => "proxyOf" === wK ? KK : KK[wK] ? "each" === wK || "string" === typeof wK && wK.startsWith("walk") ? function() {
              for (var iK = arguments.length, pK = new Array(iK), aK = 0; aK < iK; aK++) pK[aK] = arguments[aK];
              return KK[wK](...pK.map((KK => "function" === typeof KK ? (wK, iK) => KK(wK.toProxy(), iK) : KK)))
            } : "every" === wK || "some" === wK ? iK => KK[wK]((function(KK) {
              for (var wK = arguments.length, pK = new Array(wK > 1 ? wK - 1 : 0), aK = 1; aK < wK; aK++) pK[aK - 1] = arguments[aK];
              return iK(KK.toProxy(), ...pK)
            })) : "root" === wK ? () => KK.root().toProxy() : "nodes" === wK ? KK.nodes.map((KK => KK.toProxy())) : "first" === wK || "last" === wK ? KK[wK].toProxy() : KK[wK] : KK[wK],
            set: (KK, wK, iK) => (KK[wK] === iK || (KK[wK] = iK, "name" !== wK && "params" !== wK && "selector" !== wK || KK.markDirty()), !0)
          }
        }
        index(KK) {
          return "number" === typeof KK ? KK : (KK.proxyOf && (KK = KK.proxyOf), this.proxyOf.nodes.indexOf(KK))
        }
        insertAfter(KK, wK) {
          let iK, pK = this.index(KK),
            aK = this.normalize(wK, this.proxyOf.nodes[pK]).reverse();
          pK = this.index(KK);
          for (let AK of aK) this.proxyOf.nodes.splice(pK + 1, 0, AK);
          for (let AK in this.indexes) iK = this.indexes[AK], pK < iK && (this.indexes[AK] = iK + aK.length);
          return this.markDirty(), this
        }
        insertBefore(KK, wK) {
          let iK, pK = this.index(KK),
            aK = 0 === pK && "prepend",
            AK = this.normalize(wK, this.proxyOf.nodes[pK], aK).reverse();
          pK = this.index(KK);
          for (let XK of AK) this.proxyOf.nodes.splice(pK, 0, XK);
          for (let XK in this.indexes) iK = this.indexes[XK], pK <= iK && (this.indexes[XK] = iK + AK.length);
          return this.markDirty(), this
        }
        normalize(pK, rK) {
          if ("string" === typeof pK) pK = QK(KK(pK).nodes);
          else if ("undefined" === typeof pK) pK = [];
          else if (Array.isArray(pK)) {
            pK = pK.slice(0);
            for (let KK of pK) KK.parent && KK.parent.removeChild(KK, "ignore")
          } else if ("root" === pK.type && "document" !== this.type) {
            pK = pK.nodes.slice(0);
            for (let KK of pK) KK.parent && KK.parent.removeChild(KK, "ignore")
          } else if (pK.type) pK = [pK];
          else if (pK.prop) {
            if ("undefined" === typeof pK.value) throw new Error("Value field is missed in node creation");
            "string" !== typeof pK.value && (pK.value = String(pK.value)), pK = [new XK(pK)]
          } else if (pK.selector) pK = [new wK(pK)];
          else if (pK.name) pK = [new iK(pK)];
          else {
            if (!pK.text) throw new Error("Unknown node type in node creation");
            pK = [new VK(pK)]
          }
          return pK.map((KK => (KK[AK] || UK.rebuild(KK), (KK = KK.proxyOf).parent && KK.parent.removeChild(KK), KK[aK] && WK(KK), "undefined" === typeof KK.raws.before && rK && "undefined" !== typeof rK.raws.before && (KK.raws.before = rK.raws.before.replace(/\S/g, "")), KK.parent = this.proxyOf, KK)))
        }
        prepend() {
          for (var KK = arguments.length, wK = new Array(KK), iK = 0; iK < KK; iK++) wK[iK] = arguments[iK];
          wK = wK.reverse();
          for (let pK of wK) {
            let KK = this.normalize(pK, this.first, "prepend").reverse();
            for (let wK of KK) this.proxyOf.nodes.unshift(wK);
            for (let wK in this.indexes) this.indexes[wK] = this.indexes[wK] + KK.length
          }
          return this.markDirty(), this
        }
        push(KK) {
          return KK.parent = this, this.proxyOf.nodes.push(KK), this
        }
        removeAll() {
          for (let KK of this.proxyOf.nodes) KK.parent = void 0;
          return this.proxyOf.nodes = [], this.markDirty(), this
        }
        removeChild(KK) {
          let wK;
          KK = this.index(KK), this.proxyOf.nodes[KK].parent = void 0, this.proxyOf.nodes.splice(KK, 1);
          for (let iK in this.indexes) wK = this.indexes[iK], wK >= KK && (this.indexes[iK] = wK - 1);
          return this.markDirty(), this
        }
        replaceValues(KK, wK, iK) {
          return iK || (iK = wK, wK = {}), this.walkDecls((pK => {
            wK.props && !wK.props.includes(pK.prop) || wK.fast && !pK.value.includes(wK.fast) || (pK.value = pK.value.replace(KK, iK))
          })), this.markDirty(), this
        }
        some(KK) {
          return this.nodes.some(KK)
        }
        walk(KK) {
          return this.each(((wK, iK) => {
            let pK;
            try {
              pK = KK(wK, iK)
            } catch (aK) {
              throw wK.addToError(aK)
            }
            return !1 !== pK && wK.walk && (pK = wK.walk(KK)), pK
          }))
        }
        walkAtRules(KK, wK) {
          return wK ? KK instanceof RegExp ? this.walk(((iK, pK) => {
            if ("atrule" === iK.type && KK.test(iK.name)) return wK(iK, pK)
          })) : this.walk(((iK, pK) => {
            if ("atrule" === iK.type && iK.name === KK) return wK(iK, pK)
          })) : (wK = KK, this.walk(((KK, iK) => {
            if ("atrule" === KK.type) return wK(KK, iK)
          })))
        }
        walkComments(KK) {
          return this.walk(((wK, iK) => {
            if ("comment" === wK.type) return KK(wK, iK)
          }))
        }
        walkDecls(KK, wK) {
          return wK ? KK instanceof RegExp ? this.walk(((iK, pK) => {
            if ("decl" === iK.type && KK.test(iK.prop)) return wK(iK, pK)
          })) : this.walk(((iK, pK) => {
            if ("decl" === iK.type && iK.prop === KK) return wK(iK, pK)
          })) : (wK = KK, this.walk(((KK, iK) => {
            if ("decl" === KK.type) return wK(KK, iK)
          })))
        }
        walkRules(KK, wK) {
          return wK ? KK instanceof RegExp ? this.walk(((iK, pK) => {
            if ("rule" === iK.type && KK.test(iK.selector)) return wK(iK, pK)
          })) : this.walk(((iK, pK) => {
            if ("rule" === iK.type && iK.selector === KK) return wK(iK, pK)
          })) : (wK = KK, this.walk(((KK, iK) => {
            if ("rule" === KK.type) return wK(KK, iK)
          })))
        }
        get first() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[0]
        }
        get last() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[this.proxyOf.nodes.length - 1]
        }
      }
      return UK.registerParse = wK => {
        KK = wK
      }, UK.registerRule = KK => {
        wK = KK
      }, UK.registerAtRule = KK => {
        iK = KK
      }, UK.registerRoot = KK => {
        pK = KK
      }, zp = UK, UK.default = UK, UK.rebuild = KK => {
        "atrule" === KK.type ? Object.setPrototypeOf(KK, iK.prototype) : "rule" === KK.type ? Object.setPrototypeOf(KK, wK.prototype) : "decl" === KK.type ? Object.setPrototypeOf(KK, XK.prototype) : "comment" === KK.type ? Object.setPrototypeOf(KK, VK.prototype) : "root" === KK.type && Object.setPrototypeOf(KK, pK.prototype), KK[AK] = !0, KK.nodes && KK.nodes.forEach((KK => {
          UK.rebuild(KK)
        }))
      }, zp
    }

    function ea() {
      if (Tp) return mp;
      Tp = 1;
      let KK, wK, iK = fa();
      class pK extends iK {
        constructor(KK) {
          super({
            type: "document",
            ...KK
          }), this.nodes || (this.nodes = [])
        }
        toResult() {
          let iK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new KK(new wK, this, iK).stringify()
        }
      }
      return pK.registerLazyResult = wK => {
        KK = wK
      }, pK.registerProcessor = KK => {
        wK = KK
      }, mp = pK, pK.default = pK, mp
    }

    function oa() {
      if (Ep) return Gp;
      Ep = 1;
      let KK = {};
      return Gp = function(wK) {
        KK[wK] || (KK[wK] = !0, "undefined" !== typeof console && console.warn && console.warn(wK))
      }
    }

    function Fa() {
      if (lp) return kp;
      lp = 1;
      class KK {
        constructor(KK) {
          let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.type = "warning", this.text = KK, wK.node && wK.node.source) {
            let KK = wK.node.rangeBy(wK);
            this.line = KK.start.line, this.column = KK.start.column, this.endLine = KK.end.line, this.endColumn = KK.end.column
          }
          for (let iK in wK) this[iK] = wK[iK]
        }
        toString() {
          return this.node ? this.node.error(this.text, {
            index: this.index,
            plugin: this.plugin,
            word: this.word
          }).message : this.plugin ? this.plugin + ": " + this.text : this.text
        }
      }
      return kp = KK, KK.default = KK, kp
    }

    function Za() {
      if (Bp) return np;
      Bp = 1;
      let KK = Fa();
      class wK {
        constructor(KK, wK, iK) {
          this.processor = KK, this.messages = [], this.root = wK, this.opts = iK, this.css = void 0, this.map = void 0
        }
        toString() {
          return this.css
        }
        warn(wK) {
          let iK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          iK.plugin || this.lastPlugin && this.lastPlugin.postcssPlugin && (iK.plugin = this.lastPlugin.postcssPlugin);
          let pK = new KK(wK, iK);
          return this.messages.push(pK), pK
        }
        warnings() {
          return this.messages.filter((KK => "warning" === KK.type))
        }
        get content() {
          return this.css
        }
      }
      return np = wK, wK.default = wK, np
    }

    function xa() {
      if (pa) return ia;
      pa = 1;
      let KK = fa();
      class wK extends KK {
        constructor(KK) {
          super(KK), this.type = "atrule"
        }
        append() {
          return this.proxyOf.nodes || (this.nodes = []), super.append(...arguments)
        }
        prepend() {
          return this.proxyOf.nodes || (this.nodes = []), super.prepend(...arguments)
        }
      }
      return ia = wK, wK.default = wK, KK.registerAtRule(wK), ia
    }

    function ya() {
      if (Aa) return aa;
      Aa = 1;
      let KK, wK, iK = fa();
      class pK extends iK {
        constructor(KK) {
          super(KK), this.type = "root", this.nodes || (this.nodes = [])
        }
        normalize(KK, wK, iK) {
          let pK = super.normalize(KK);
          if (wK)
            if ("prepend" === iK) this.nodes.length > 1 ? wK.raws.before = this.nodes[1].raws.before : delete wK.raws.before;
            else if (this.first !== wK)
            for (let aK of pK) aK.raws.before = wK.raws.before;
          return pK
        }
        removeChild(KK, wK) {
          let iK = this.index(KK);
          return !wK && 0 === iK && this.nodes.length > 1 && (this.nodes[1].raws.before = this.nodes[iK].raws.before), super.removeChild(KK)
        }
        toResult() {
          let iK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new KK(new wK, this, iK).stringify()
        }
      }
      return pK.registerLazyResult = wK => {
        KK = wK
      }, pK.registerProcessor = KK => {
        wK = KK
      }, aa = pK, pK.default = pK, iK.registerRoot(pK), aa
    }

    function za() {
      if (Va) return Xa;
      Va = 1;
      let KK = {
        comma: wK => KK.split(wK, [","], !0),
        space: wK => KK.split(wK, [" ", "\n", "\t"]),
        split(KK, wK, iK) {
          let pK = [],
            aK = "",
            AK = !1,
            XK = 0,
            VK = !1,
            rK = "",
            QK = !1;
          for (let WK of KK) QK ? QK = !1 : "\\" === WK ? QK = !0 : VK ? WK === rK && (VK = !1) : '"' === WK || "'" === WK ? (VK = !0, rK = WK) : "(" === WK ? XK += 1 : ")" === WK ? XK > 0 && (XK -= 1) : 0 === XK && wK.includes(WK) && (AK = !0), AK ? ("" !== aK && pK.push(aK.trim()), aK = "", AK = !1) : aK += WK;
          return (iK || "" !== aK) && pK.push(aK.trim()), pK
        }
      };
      return Xa = KK, KK.default = KK, Xa
    }

    function Sa() {
      if (Qa) return ra;
      Qa = 1;
      let KK = fa(),
        wK = za();
      class iK extends KK {
        constructor(KK) {
          super(KK), this.type = "rule", this.nodes || (this.nodes = [])
        }
        get selectors() {
          return wK.comma(this.selector)
        }
        set selectors(KK) {
          let wK = this.selector ? this.selector.match(/,\s*/) : null,
            iK = wK ? wK[0] : "," + this.raw("between", "beforeOpen");
          this.selector = KK.join(iK)
        }
      }
      return ra = iK, iK.default = iK, KK.registerRule(iK), ra
    }

    function ma() {
      if (Ua) return Wa;
      Ua = 1;
      let KK = Ca(),
        wK = function() {
          if (wa) return Ka;
          wa = 1;
          const KK = "'".charCodeAt(0),
            wK = '"'.charCodeAt(0),
            iK = "\\".charCodeAt(0),
            pK = "/".charCodeAt(0),
            aK = "\n".charCodeAt(0),
            AK = " ".charCodeAt(0),
            XK = "\f".charCodeAt(0),
            VK = "\t".charCodeAt(0),
            rK = "\r".charCodeAt(0),
            QK = "[".charCodeAt(0),
            WK = "]".charCodeAt(0),
            UK = "(".charCodeAt(0),
            vK = ")".charCodeAt(0),
            sK = "{".charCodeAt(0),
            jK = "}".charCodeAt(0),
            tK = ";".charCodeAt(0),
            RK = "*".charCodeAt(0),
            cK = ":".charCodeAt(0),
            PK = "@".charCodeAt(0),
            uK = /[\t\n\f\r "#'()/;[\\\]{}]/g,
            YK = /[\t\n\f\r !"#'():;@[\\\]{}]|\/(?=\*)/g,
            qK = /.[\r\n"'(/\\]/,
            gK = /[\da-f]/i;
          return Ka = function(IK) {
            let LK, HK, hK, NK, bK, CK, DK, JK, MK, OK, dK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
              fK = IK.css.valueOf(),
              eK = dK.ignoreErrors,
              oK = fK.length,
              FK = 0,
              ZK = [],
              xK = [];

            function yK(KK) {
              throw IK.error("Unclosed " + KK, FK)
            }
            return {
              back: function(KK) {
                xK.push(KK)
              },
              endOfFile: function() {
                return 0 === xK.length && FK >= oK
              },
              nextToken: function(IK) {
                if (xK.length) return xK.pop();
                if (FK >= oK) return;
                let dK = !!IK && IK.ignoreUnclosed;
                switch (LK = fK.charCodeAt(FK), LK) {
                  case aK:
                  case AK:
                  case VK:
                  case rK:
                  case XK:
                    HK = FK;
                    do {
                      HK += 1, LK = fK.charCodeAt(HK)
                    } while (LK === AK || LK === aK || LK === VK || LK === rK || LK === XK);
                    OK = ["space", fK.slice(FK, HK)], FK = HK - 1;
                    break;
                  case QK:
                  case WK:
                  case sK:
                  case jK:
                  case cK:
                  case tK:
                  case vK: {
                    let KK = String.fromCharCode(LK);
                    OK = [KK, KK, FK];
                    break
                  }
                  case UK:
                    if (JK = ZK.length ? ZK.pop()[1] : "", MK = fK.charCodeAt(FK + 1), "url" === JK && MK !== KK && MK !== wK && MK !== AK && MK !== aK && MK !== VK && MK !== XK && MK !== rK) {
                      HK = FK;
                      do {
                        if (CK = !1, HK = fK.indexOf(")", HK + 1), -1 === HK) {
                          if (eK || dK) {
                            HK = FK;
                            break
                          }
                          yK("bracket")
                        }
                        for (DK = HK; fK.charCodeAt(DK - 1) === iK;) DK -= 1, CK = !CK
                      } while (CK);
                      OK = ["brackets", fK.slice(FK, HK + 1), FK, HK], FK = HK
                    } else HK = fK.indexOf(")", FK + 1), NK = fK.slice(FK, HK + 1), -1 === HK || qK.test(NK) ? OK = ["(", "(", FK] : (OK = ["brackets", NK, FK, HK], FK = HK);
                    break;
                  case KK:
                  case wK:
                    hK = LK === KK ? "'" : '"', HK = FK;
                    do {
                      if (CK = !1, HK = fK.indexOf(hK, HK + 1), -1 === HK) {
                        if (eK || dK) {
                          HK = FK + 1;
                          break
                        }
                        yK("string")
                      }
                      for (DK = HK; fK.charCodeAt(DK - 1) === iK;) DK -= 1, CK = !CK
                    } while (CK);
                    OK = ["string", fK.slice(FK, HK + 1), FK, HK], FK = HK;
                    break;
                  case PK:
                    uK.lastIndex = FK + 1, uK.test(fK), HK = 0 === uK.lastIndex ? fK.length - 1 : uK.lastIndex - 2, OK = ["at-word", fK.slice(FK, HK + 1), FK, HK], FK = HK;
                    break;
                  case iK:
                    for (HK = FK, bK = !0; fK.charCodeAt(HK + 1) === iK;) HK += 1, bK = !bK;
                    if (LK = fK.charCodeAt(HK + 1), bK && LK !== pK && LK !== AK && LK !== aK && LK !== VK && LK !== rK && LK !== XK && (HK += 1, gK.test(fK.charAt(HK)))) {
                      for (; gK.test(fK.charAt(HK + 1));) HK += 1;
                      fK.charCodeAt(HK + 1) === AK && (HK += 1)
                    }
                    OK = ["word", fK.slice(FK, HK + 1), FK, HK], FK = HK;
                    break;
                  default:
                    LK === pK && fK.charCodeAt(FK + 1) === RK ? (HK = fK.indexOf("*/", FK + 2) + 1, 0 === HK && (eK || dK ? HK = fK.length : yK("comment")), OK = ["comment", fK.slice(FK, HK + 1), FK, HK], FK = HK) : (YK.lastIndex = FK + 1, YK.test(fK), HK = 0 === YK.lastIndex ? fK.length - 1 : YK.lastIndex - 2, OK = ["word", fK.slice(FK, HK + 1), FK, HK], ZK.push(OK), FK = HK)
                }
                return FK++, OK
              },
              position: function() {
                return FK
              }
            }
          }, Ka
        }(),
        iK = da(),
        pK = xa(),
        aK = ya(),
        AK = Sa();
      const XK = {
        empty: !0,
        space: !0
      };
      return Wa = class {
        constructor(KK) {
          this.input = KK, this.root = new aK, this.current = this.root, this.spaces = "", this.semicolon = !1, this.createTokenizer(), this.root.source = {
            input: KK,
            start: {
              column: 1,
              line: 1,
              offset: 0
            }
          }
        }
        atrule(KK) {
          let wK, iK, aK, AK = new pK;
          AK.name = KK[1].slice(1), "" === AK.name && this.unnamedAtrule(AK, KK), this.init(AK, KK[2]);
          let XK = !1,
            VK = !1,
            rK = [],
            QK = [];
          for (; !this.tokenizer.endOfFile();) {
            if (wK = (KK = this.tokenizer.nextToken())[0], "(" === wK || "[" === wK ? QK.push("(" === wK ? ")" : "]") : "{" === wK && QK.length > 0 ? QK.push("}") : wK === QK[QK.length - 1] && QK.pop(), 0 === QK.length) {
              if (";" === wK) {
                AK.source.end = this.yI(KK[2]), AK.source.end.offset++, this.semicolon = !0;
                break
              }
              if ("{" === wK) {
                VK = !0;
                break
              }
              if ("}" === wK) {
                if (rK.length > 0) {
                  for (aK = rK.length - 1, iK = rK[aK]; iK && "space" === iK[0];) iK = rK[--aK];
                  iK && (AK.source.end = this.yI(iK[3] || iK[2]), AK.source.end.offset++)
                }
                this.end(KK);
                break
              }
              rK.push(KK)
            } else rK.push(KK);
            if (this.tokenizer.endOfFile()) {
              XK = !0;
              break
            }
          }
          AK.raws.between = this.spacesAndCommentsFromEnd(rK), rK.length ? (AK.raws.afterName = this.spacesAndCommentsFromStart(rK), this.raw(AK, "params", rK), XK && (KK = rK[rK.length - 1], AK.source.end = this.yI(KK[3] || KK[2]), AK.source.end.offset++, this.spaces = AK.raws.between, AK.raws.between = "")) : (AK.raws.afterName = "", AK.params = ""), VK && (AK.nodes = [], this.current = AK)
        }
        checkMissedSemicolon(KK) {
          let wK = this.colon(KK);
          if (!1 === wK) return;
          let iK, pK = 0;
          for (let aK = wK - 1; aK >= 0 && (iK = KK[aK], "space" === iK[0] || (pK += 1, 2 !== pK)); aK--);
          throw this.input.error("Missed semicolon", "word" === iK[0] ? iK[3] + 1 : iK[2])
        }
        colon(KK) {
          let wK, iK, pK, aK = 0;
          for (let [AK, XK] of KK.entries()) {
            if (wK = XK, iK = wK[0], "(" === iK && (aK += 1), ")" === iK && (aK -= 1), 0 === aK && ":" === iK) {
              if (pK) {
                if ("word" === pK[0] && "progid" === pK[1]) continue;
                return AK
              }
              this.doubleColon(wK)
            }
            pK = wK
          }
          return !1
        }
        comment(KK) {
          let wK = new iK;
          this.init(wK, KK[2]), wK.source.end = this.yI(KK[3] || KK[2]), wK.source.end.offset++;
          let pK = KK[1].slice(2, -2);
          if (/^\s*$/.test(pK)) wK.text = "", wK.raws.left = pK, wK.raws.right = "";
          else {
            let KK = pK.match(/^(\s*)([^]*\S)(\s*)$/);
            wK.text = KK[2], wK.raws.left = KK[1], wK.raws.right = KK[3]
          }
        }
        createTokenizer() {
          this.tokenizer = wK(this.input)
        }
        decl(wK, iK) {
          let pK = new KK;
          this.init(pK, wK[0][2]);
          let aK, AK = wK[wK.length - 1];
          for (";" === AK[0] && (this.semicolon = !0, wK.pop()), pK.source.end = this.yI(AK[3] || AK[2] || function(KK) {
              for (let wK = KK.length - 1; wK >= 0; wK--) {
                let iK = KK[wK],
                  pK = iK[3] || iK[2];
                if (pK) return pK
              }
            }(wK)), pK.source.end.offset++;
            "word" !== wK[0][0];) 1 === wK.length && this.unknownWord(wK), pK.raws.before += wK.shift()[1];
          for (pK.source.start = this.yI(wK[0][2]), pK.prop = ""; wK.length;) {
            let KK = wK[0][0];
            if (":" === KK || "space" === KK || "comment" === KK) break;
            pK.prop += wK.shift()[1]
          }
          for (pK.raws.between = ""; wK.length;) {
            if (aK = wK.shift(), ":" === aK[0]) {
              pK.raws.between += aK[1];
              break
            }
            "word" === aK[0] && /\w/.test(aK[1]) && this.unknownWord([aK]), pK.raws.between += aK[1]
          }
          "_" !== pK.prop[0] && "*" !== pK.prop[0] || (pK.raws.before += pK.prop[0], pK.prop = pK.prop.slice(1));
          let XK, VK = [];
          for (; wK.length && (XK = wK[0][0], "space" === XK || "comment" === XK);) VK.push(wK.shift());
          this.precheckMissedSemicolon(wK);
          for (let KK = wK.length - 1; KK >= 0; KK--) {
            if (aK = wK[KK], "!important" === aK[1].toLowerCase()) {
              pK.important = !0;
              let iK = this.stringFrom(wK, KK);
              iK = this.spacesFromEnd(wK) + iK, " !important" !== iK && (pK.raws.important = iK);
              break
            }
            if ("important" === aK[1].toLowerCase()) {
              let iK = wK.slice(0),
                aK = "";
              for (let wK = KK; wK > 0; wK--) {
                let KK = iK[wK][0];
                if (0 === aK.trim().indexOf("!") && "space" !== KK) break;
                aK = iK.pop()[1] + aK
              }
              0 === aK.trim().indexOf("!") && (pK.important = !0, pK.raws.important = aK, wK = iK)
            }
            if ("space" !== aK[0] && "comment" !== aK[0]) break
          }
          wK.some((KK => "space" !== KK[0] && "comment" !== KK[0])) && (pK.raws.between += VK.map((KK => KK[1])).join(""), VK = []), this.raw(pK, "value", VK.concat(wK), iK), pK.value.includes(":") && !iK && this.checkMissedSemicolon(wK)
        }
        doubleColon(KK) {
          throw this.input.error("Double colon", {
            offset: KK[2]
          }, {
            offset: KK[2] + KK[1].length
          })
        }
        emptyRule(KK) {
          let wK = new AK;
          this.init(wK, KK[2]), wK.selector = "", wK.raws.between = "", this.current = wK
        }
        end(KK) {
          this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.semicolon = !1, this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.spaces = "", this.current.parent ? (this.current.source.end = this.yI(KK[2]), this.current.source.end.offset++, this.current = this.current.parent) : this.unexpectedClose(KK)
        }
        endFile() {
          this.current.parent && this.unclosedBlock(), this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.root.source.end = this.yI(this.tokenizer.position())
        }
        freeSemicolon(KK) {
          if (this.spaces += KK[1], this.current.nodes) {
            let KK = this.current.nodes[this.current.nodes.length - 1];
            KK && "rule" === KK.type && !KK.raws.ownSemicolon && (KK.raws.ownSemicolon = this.spaces, this.spaces = "")
          }
        }
        yI(KK) {
          let wK = this.input.fromOffset(KK);
          return {
            column: wK.col,
            line: wK.line,
            offset: KK
          }
        }
        init(KK, wK) {
          this.current.push(KK), KK.source = {
            input: this.input,
            start: this.yI(wK)
          }, KK.raws.before = this.spaces, this.spaces = "", "comment" !== KK.type && (this.semicolon = !1)
        }
        other(KK) {
          let wK = !1,
            iK = null,
            pK = !1,
            aK = null,
            AK = [],
            XK = KK[1].startsWith("--"),
            VK = [],
            rK = KK;
          for (; rK;) {
            if (iK = rK[0], VK.push(rK), "(" === iK || "[" === iK) aK || (aK = rK), AK.push("(" === iK ? ")" : "]");
            else if (XK && pK && "{" === iK) aK || (aK = rK), AK.push("}");
            else if (0 === AK.length) {
              if (";" === iK) {
                if (pK) return void this.decl(VK, XK);
                break
              }
              if ("{" === iK) return void this.rule(VK);
              if ("}" === iK) {
                this.tokenizer.back(VK.pop()), wK = !0;
                break
              }
              ":" === iK && (pK = !0)
            } else iK === AK[AK.length - 1] && (AK.pop(), 0 === AK.length && (aK = null));
            rK = this.tokenizer.nextToken()
          }
          if (this.tokenizer.endOfFile() && (wK = !0), AK.length > 0 && this.unclosedBracket(aK), wK && pK) {
            if (!XK)
              for (; VK.length && (rK = VK[VK.length - 1][0], "space" === rK || "comment" === rK);) this.tokenizer.back(VK.pop());
            this.decl(VK, XK)
          } else this.unknownWord(VK)
        }
        parse() {
          let KK;
          for (; !this.tokenizer.endOfFile();) switch (KK = this.tokenizer.nextToken(), KK[0]) {
            case "space":
              this.spaces += KK[1];
              break;
            case ";":
              this.freeSemicolon(KK);
              break;
            case "}":
              this.end(KK);
              break;
            case "comment":
              this.comment(KK);
              break;
            case "at-word":
              this.atrule(KK);
              break;
            case "{":
              this.emptyRule(KK);
              break;
            default:
              this.other(KK)
          }
          this.endFile()
        }
        precheckMissedSemicolon() {}
        raw(KK, wK, iK, pK) {
          let aK, AK, VK, rK, QK = iK.length,
            WK = "",
            UK = !0;
          for (let vK = 0; vK < QK; vK += 1) aK = iK[vK], AK = aK[0], "space" !== AK || vK !== QK - 1 || pK ? "comment" === AK ? (rK = iK[vK - 1] ? iK[vK - 1][0] : "empty", VK = iK[vK + 1] ? iK[vK + 1][0] : "empty", XK[rK] || XK[VK] || "," === WK.slice(-1) ? UK = !1 : WK += aK[1]) : WK += aK[1] : UK = !1;
          if (!UK) {
            let pK = iK.reduce(((KK, wK) => KK + wK[1]), "");
            KK.raws[wK] = {
              raw: pK,
              value: WK
            }
          }
          KK[wK] = WK
        }
        rule(KK) {
          KK.pop();
          let wK = new AK;
          this.init(wK, KK[0][2]), wK.raws.between = this.spacesAndCommentsFromEnd(KK), this.raw(wK, "selector", KK), this.current = wK
        }
        spacesAndCommentsFromEnd(KK) {
          let wK, iK = "";
          for (; KK.length && (wK = KK[KK.length - 1][0], "space" === wK || "comment" === wK);) iK = KK.pop()[1] + iK;
          return iK
        }
        spacesAndCommentsFromStart(KK) {
          let wK, iK = "";
          for (; KK.length && (wK = KK[0][0], "space" === wK || "comment" === wK);) iK += KK.shift()[1];
          return iK
        }
        spacesFromEnd(KK) {
          let wK, iK = "";
          for (; KK.length && (wK = KK[KK.length - 1][0], "space" === wK);) iK = KK.pop()[1] + iK;
          return iK
        }
        stringFrom(KK, wK) {
          let iK = "";
          for (let pK = wK; pK < KK.length; pK++) iK += KK[pK][1];
          return KK.splice(wK, KK.length - wK), iK
        }
        unclosedBlock() {
          let KK = this.current.source.start;
          throw this.input.error("Unclosed block", KK.line, KK.column)
        }
        unclosedBracket(KK) {
          throw this.input.error("Unclosed bracket", {
            offset: KK[2]
          }, {
            offset: KK[2] + 1
          })
        }
        unexpectedClose(KK) {
          throw this.input.error("Unexpected }", {
            offset: KK[2]
          }, {
            offset: KK[2] + 1
          })
        }
        unknownWord(KK) {
          throw this.input.error("Unknown word", {
            offset: KK[0][2]
          }, {
            offset: KK[0][2] + KK[0][1].length
          })
        }
        unnamedAtrule(KK, wK) {
          throw this.input.error("At-rule without name", {
            offset: wK[2]
          }, {
            offset: wK[2] + wK[1].length
          })
        }
      }
    }

    function Ta() {
      if (sa) return va;
      sa = 1;
      let KK = fa(),
        wK = ma(),
        iK = Ma();

      function pK(KK, pK) {
        let aK = new iK(KK, pK),
          AK = new wK(aK);
        try {
          AK.parse()
        } catch (XK) {
          throw XK
        }
        return AK.root
      }
      return va = pK, pK.default = pK, KK.registerParse(pK), va
    }

    function Ga() {
      if (ta) return ja;
      ta = 1;
      let {
        isClean: KK,
        my: wK
      } = Ha(), iK = Oa(), pK = Na(), aK = fa(), AK = ea(), XK = (oa(), Za()), VK = Ta(), rK = ya();
      const QK = {
          atrule: "AtRule",
          comment: "Comment",
          decl: "Declaration",
          document: "Document",
          root: "Root",
          rule: "Rule"
        },
        WK = {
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
        UK = {
          Once: !0,
          postcssPlugin: !0,
          prepare: !0
        };

      function vK(KK) {
        return "object" === typeof KK && "function" === typeof KK.then
      }

      function sK(KK) {
        let wK = !1,
          iK = QK[KK.type];
        return "decl" === KK.type ? wK = KK.prop.toLowerCase() : "atrule" === KK.type && (wK = KK.name.toLowerCase()), wK && KK.append ? [iK, iK + "-" + wK, 0, iK + "Exit", iK + "Exit-" + wK] : wK ? [iK, iK + "-" + wK, iK + "Exit", iK + "Exit-" + wK] : KK.append ? [iK, 0, iK + "Exit"] : [iK, iK + "Exit"]
      }

      function jK(KK) {
        let wK;
        return wK = "document" === KK.type ? ["Document", 0, "DocumentExit"] : "root" === KK.type ? ["Root", 0, "RootExit"] : sK(KK), {
          eventIndex: 0,
          events: wK,
          iterator: 0,
          node: KK,
          visitorIndex: 0,
          visitors: []
        }
      }

      function tK(wK) {
        return wK[KK] = !1, wK.nodes && wK.nodes.forEach((KK => tK(KK))), wK
      }
      let RK = {};
      class cK {
        constructor(KK, iK, pK) {
          let AK;
          if (this.stringified = !1, this.processed = !1, "object" !== typeof iK || null === iK || "root" !== iK.type && "document" !== iK.type)
            if (iK instanceof cK || iK instanceof XK) AK = tK(iK.root), iK.map && ("undefined" === typeof pK.map && (pK.map = {}), pK.map.inline || (pK.map.inline = !1), pK.map.prev = iK.map);
            else {
              let KK = VK;
              pK.syntax && (KK = pK.syntax.parse), pK.parser && (KK = pK.parser), KK.parse && (KK = KK.parse);
              try {
                AK = KK(iK, pK)
              } catch (rK) {
                this.processed = !0, this.error = rK
              }
              AK && !AK[wK] && aK.rebuild(AK)
            }
          else AK = tK(iK);
          this.result = new XK(KK, AK, pK), this.helpers = {
            ...RK,
            postcss: RK,
            result: this.result
          }, this.plugins = this.processor.plugins.map((KK => "object" === typeof KK && KK.prepare ? {
            ...KK,
            ...KK.prepare(this.result)
          } : KK))
        }
        async () {
          return this.error ? Promise.reject(this.error) : this.processed ? Promise.resolve(this.result) : (this.processing || (this.processing = this.runAsync()), this.processing)
        } catch (KK) {
          return this.async().catch(KK)
        } finally(KK) {
          return this.async().then(KK, KK)
        }
        getAsyncError() {
          throw new Error("Use process(css).then(cb) to work with async plugins")
        }
        handleError(KK, wK) {
          let iK = this.result.lastPlugin;
          try {
            wK && wK.addToError(KK), this.error = KK, "CssSyntaxError" !== KK.name || KK.plugin ? iK.postcssVersion : (KK.plugin = iK.postcssPlugin, KK.setMessage())
          } catch (pK) {
            console && console.error && console.error(pK)
          }
          return KK
        }
        prepareVisitors() {
          this.listeners = {};
          let KK = (KK, wK, iK) => {
            this.listeners[wK] || (this.listeners[wK] = []), this.listeners[wK].push([KK, iK])
          };
          for (let wK of this.plugins)
            if ("object" === typeof wK)
              for (let iK in wK) {
                if (!WK[iK] && /^[A-Z]/.test(iK)) throw new Error(`Unknown event ${iK} in ${wK.postcssPlugin}. Try to update PostCSS (${this.processor.version} now).`);
                if (!UK[iK])
                  if ("object" === typeof wK[iK])
                    for (let pK in wK[iK]) KK(wK, "*" === pK ? iK : iK + "-" + pK.toLowerCase(), wK[iK][pK]);
                  else "function" === typeof wK[iK] && KK(wK, iK, wK[iK])
              }
          this.hasListener = Object.keys(this.listeners).length > 0
        }
        async runAsync() {
          this.plugin = 0;
          for (let KK = 0; KK < this.plugins.length; KK++) {
            let iK = this.plugins[KK],
              pK = this.runOnRoot(iK);
            if (vK(pK)) try {
              await pK
            } catch (wK) {
              throw this.handleError(wK)
            }
          }
          if (this.prepareVisitors(), this.hasListener) {
            let wK = this.result.root;
            for (; !wK[KK];) {
              wK[KK] = !0;
              let pK = [jK(wK)];
              for (; pK.length > 0;) {
                let KK = this.visitTick(pK);
                if (vK(KK)) try {
                  await KK
                } catch (iK) {
                  let KK = pK[pK.length - 1].node;
                  throw this.handleError(iK, KK)
                }
              }
            }
            if (this.listeners.OnceExit)
              for (let [KK, pK] of this.listeners.OnceExit) {
                this.result.lastPlugin = KK;
                try {
                  if ("document" === wK.type) {
                    let KK = wK.nodes.map((KK => pK(KK, this.helpers)));
                    await Promise.all(KK)
                  } else await pK(wK, this.helpers)
                } catch (iK) {
                  throw this.handleError(iK)
                }
              }
          }
          return this.processed = !0, this.stringify()
        }
        runOnRoot(KK) {
          this.result.lastPlugin = KK;
          try {
            if ("object" === typeof KK && KK.Once) {
              if ("document" === this.result.root.type) {
                let wK = this.result.root.nodes.map((wK => KK.Once(wK, this.helpers)));
                return vK(wK[0]) ? Promise.all(wK) : wK
              }
              return KK.Once(this.result.root, this.helpers)
            }
            if ("function" === typeof KK) return KK(this.result.root, this.result)
          } catch (wK) {
            throw this.handleError(wK)
          }
        }
        stringify() {
          if (this.error) throw this.error;
          if (this.stringified) return this.result;
          this.stringified = !0, this.sync();
          let KK = this.result.opts,
            wK = pK;
          KK.syntax && (wK = KK.syntax.stringify), KK.stringifier && (wK = KK.stringifier), wK.stringify && (wK = wK.stringify);
          let aK = new iK(wK, this.result.root, this.result.opts).generate();
          return this.result.css = aK[0], this.result.map = aK[1], this.result
        }
        sync() {
          if (this.error) throw this.error;
          if (this.processed) return this.result;
          if (this.processed = !0, this.processing) throw this.getAsyncError();
          for (let KK of this.plugins) {
            if (vK(this.runOnRoot(KK))) throw this.getAsyncError()
          }
          if (this.prepareVisitors(), this.hasListener) {
            let wK = this.result.root;
            for (; !wK[KK];) wK[KK] = !0, this.walkSync(wK);
            if (this.listeners.OnceExit)
              if ("document" === wK.type)
                for (let KK of wK.nodes) this.visitSync(this.listeners.OnceExit, KK);
              else this.visitSync(this.listeners.OnceExit, wK)
          }
          return this.result
        }
        then(KK, wK) {
          return this.async().then(KK, wK)
        }
        toString() {
          return this.css
        }
        visitSync(KK, wK) {
          for (let [pK, aK] of KK) {
            let KK;
            this.result.lastPlugin = pK;
            try {
              KK = aK(wK, this.helpers)
            } catch (iK) {
              throw this.handleError(iK, wK.proxyOf)
            }
            if ("root" !== wK.type && "document" !== wK.type && !wK.parent) return !0;
            if (vK(KK)) throw this.getAsyncError()
          }
        }
        visitTick(wK) {
          let iK = wK[wK.length - 1],
            {
              node: pK,
              visitors: aK
            } = iK;
          if ("root" !== pK.type && "document" !== pK.type && !pK.parent) return void wK.pop();
          if (aK.length > 0 && iK.visitorIndex < aK.length) {
            let [KK, wK] = aK[iK.visitorIndex];
            iK.visitorIndex += 1, iK.visitorIndex === aK.length && (iK.visitors = [], iK.visitorIndex = 0), this.result.lastPlugin = KK;
            try {
              return wK(pK.toProxy(), this.helpers)
            } catch (XK) {
              throw this.handleError(XK, pK)
            }
          }
          if (0 !== iK.iterator) {
            let aK, AK = iK.iterator;
            for (; aK = pK.nodes[pK.indexes[AK]];)
              if (pK.indexes[AK] += 1, !aK[KK]) return aK[KK] = !0, void wK.push(jK(aK));
            iK.iterator = 0, delete pK.indexes[AK]
          }
          let AK = iK.events;
          for (; iK.eventIndex < AK.length;) {
            let wK = AK[iK.eventIndex];
            if (iK.eventIndex += 1, 0 === wK) return void(pK.nodes && pK.nodes.length && (pK[KK] = !0, iK.iterator = pK.getIterator()));
            if (this.listeners[wK]) return void(iK.visitors = this.listeners[wK])
          }
          wK.pop()
        }
        walkSync(wK) {
          wK[KK] = !0;
          let iK = sK(wK);
          for (let pK of iK)
            if (0 === pK) wK.nodes && wK.each((wK => {
              wK[KK] || this.walkSync(wK)
            }));
            else {
              let KK = this.listeners[pK];
              if (KK && this.visitSync(KK, wK.toProxy())) return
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
      return cK.registerPostcss = KK => {
        RK = KK
      }, ja = cK, cK.default = cK, rK.registerLazyResult(cK), AK.registerLazyResult(cK), ja
    }

    function Ea() {
      if (ua) return Pa;
      ua = 1;
      let KK = function() {
          if (ca) return Ra;
          ca = 1;
          let KK = Oa(),
            wK = Na(),
            iK = (oa(), Ta());
          const pK = Za();
          class aK {
            constructor(iK, aK, AK) {
              let XK;
              aK = aK.toString(), this.stringified = !1, this._processor = iK, this._css = aK, this._opts = AK, this._map = void 0;
              let VK = wK;
              this.result = new pK(this._processor, XK, this._opts), this.result.css = aK;
              let rK = this;
              Object.defineProperty(this.result, "root", {
                get: () => rK.root
              });
              let QK = new KK(VK, XK, this._opts, aK);
              if (QK.isMap()) {
                let [KK, wK] = QK.generate();
                KK && (this.result.css = KK), wK && (this.result.map = wK)
              } else QK.clearAnnotation(), this.result.css = QK.css
            }
            async () {
              return this.error ? Promise.reject(this.error) : Promise.resolve(this.result)
            } catch (KK) {
              return this.async().catch(KK)
            } finally(KK) {
              return this.async().then(KK, KK)
            }
            sync() {
              if (this.error) throw this.error;
              return this.result
            }
            then(KK, wK) {
              return this.async().then(KK, wK)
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
              let KK, wK = iK;
              try {
                KK = wK(this._css, this._opts)
              } catch (pK) {
                this.error = pK
              }
              if (this.error) throw this.error;
              return this._root = KK, KK
            }
            get[Symbol.toStringTag]() {
              return "NoWorkResult"
            }
          }
          return Ra = aK, aK.default = aK, Ra
        }(),
        wK = Ga(),
        iK = ea(),
        pK = ya();
      class aK {
        constructor() {
          let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
          this.version = "8.4.38", this.plugins = this.normalize(KK)
        }
        normalize(KK) {
          let wK = [];
          for (let iK of KK)
            if (!0 === iK.postcss ? iK = iK() : iK.postcss && (iK = iK.postcss), "object" === typeof iK && Array.isArray(iK.plugins)) wK = wK.concat(iK.plugins);
            else if ("object" === typeof iK && iK.postcssPlugin) wK.push(iK);
          else if ("function" === typeof iK) wK.push(iK);
          else {
            if ("object" !== typeof iK || !iK.parse && !iK.stringify) throw new Error(iK + " is not a PostCSS plugin")
          }
          return wK
        }
        process(iK) {
          let pK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          return this.plugins.length || pK.parser || pK.stringifier || pK.syntax ? new wK(this, iK, pK) : new KK(this, iK, pK)
        }
        use(KK) {
          return this.plugins = this.plugins.concat(this.normalize([KK])), this
        }
      }
      return Pa = aK, aK.default = aK, pK.registerProcessor(aK), iK.registerProcessor(aK), Pa
    }
    const ka = sp(function() {
      if (Ia) return ga;
      Ia = 1;
      let KK = gp(),
        wK = Ca(),
        iK = Ga(),
        pK = fa(),
        aK = Ea(),
        AK = Na(),
        XK = function() {
          if (qa) return Ya;
          qa = 1;
          let KK = Ca(),
            wK = Ja(),
            iK = da(),
            pK = xa(),
            aK = Ma(),
            AK = ya(),
            XK = Sa();

          function VK(rK, QK) {
            if (Array.isArray(rK)) return rK.map((KK => VK(KK)));
            let {
              inputs: WK,
              ...UK
            } = rK;
            if (WK) {
              QK = [];
              for (let KK of WK) {
                let iK = {
                  ...KK,
                  __proto__: aK.prototype
                };
                iK.map && (iK.map = {
                  ...iK.map,
                  __proto__: wK.prototype
                }), QK.push(iK)
              }
            }
            if (UK.nodes && (UK.nodes = rK.nodes.map((KK => VK(KK, QK)))), UK.source) {
              let {
                inputId: KK,
                ...wK
              } = UK.source;
              UK.source = wK, null != KK && (UK.source.input = QK[KK])
            }
            if ("root" === UK.type) return new AK(UK);
            if ("decl" === UK.type) return new KK(UK);
            if ("rule" === UK.type) return new XK(UK);
            if ("comment" === UK.type) return new iK(UK);
            if ("atrule" === UK.type) return new pK(UK);
            throw new Error("Unknown node type: " + rK.type)
          }
          return Ya = VK, VK.default = VK, Ya
        }(),
        VK = ea(),
        rK = Fa(),
        QK = da(),
        WK = xa(),
        UK = Za(),
        vK = Ma(),
        sK = Ta(),
        jK = za(),
        tK = Sa(),
        RK = ya(),
        cK = ba();

      function PK() {
        for (var KK = arguments.length, wK = new Array(KK), iK = 0; iK < KK; iK++) wK[iK] = arguments[iK];
        return 1 === wK.length && Array.isArray(wK[0]) && (wK = wK[0]), new aK(wK)
      }
      return PK.plugin = function(KK, wK) {
        let iK, pK = !1;

        function AK() {
          console && console.warn && !pK && (pK = !0, console.warn(KK + ": postcss.plugin was deprecated. Migration guide:\nhttps://evilmartians.com/chronicles/postcss-8-plugin-migration"), {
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
          }.LANG.startsWith("cn") && console.warn(KK + ": \u91cc\u9762 postcss.plugin \u88ab\u5f03\u7528. \u8fc1\u79fb\u6307\u5357:\nhttps://www.w3ctech.com/topic/2226"));
          let iK = wK(...arguments);
          return iK.postcssPlugin = KK, iK.postcssVersion = (new aK).version, iK
        }
        return Object.defineProperty(AK, "postcss", {
          get: () => (iK || (iK = AK()), iK)
        }), AK.process = function(KK, wK, iK) {
          return PK([AK(iK)]).process(KK, wK)
        }, AK
      }, PK.stringify = AK, PK.parse = sK, PK.fromJSON = XK, PK.list = jK, PK.comment = KK => new QK(KK), PK.atRule = KK => new WK(KK), PK.decl = KK => new wK(KK), PK.rule = KK => new tK(KK), PK.root = KK => new RK(KK), PK.document = KK => new VK(KK), PK.CssSyntaxError = KK, PK.Declaration = wK, PK.Container = pK, PK.Processor = aK, PK.Document = VK, PK.Comment = QK, PK.Warning = rK, PK.AtRule = WK, PK.Result = UK, PK.Input = vK, PK.Rule = tK, PK.Root = RK, PK.Node = cK, iK.registerPostcss(PK), ga = PK, PK.default = PK, ga
    }());
    ka.stringify, ka.fromJSON, ka.plugin, ka.parse, ka.list, ka.document, ka.comment, ka.atRule, ka.rule, ka.decl, ka.root, ka.CssSyntaxError, ka.Declaration, ka.Container, ka.Processor, ka.Document, ka.Comment, ka.Warning, ka.AtRule, ka.Result, ka.Input, ka.Rule, ka.Root, ka.Node;
    var la = (KK => (KK[KK.Document = 0] = "Document", KK[KK.DocumentType = 1] = "DocumentType", KK[KK.Element = 2] = "Element", KK[KK.Text = 3] = "Text", KK[KK.CDATA = 4] = "CDATA", KK[KK.Comment = 5] = "Comment", KK))(la || {});

    function na(KK) {
      const wK = [];
      for (const iK in KK) {
        const pK = KK[iK];
        if ("string" !== typeof pK) continue;
        const aK = pA(iK);
        wK.push(`${aK}: ${pK};`)
      }
      return wK.join(" ")
    }
    const Ba = /-([a-z])/g,
      KA = /^--[a-zA-Z0-9-]+$/,
      wA = KK => KA.test(KK) ? KK : KK.replace(Ba, ((KK, wK) => wK ? wK.toUpperCase() : "")),
      iA = /\B([A-Z])/g,
      pA = KK => KK.replace(iA, "-$1").toLowerCase();
    class aA {
      constructor() {
        Qp(this, "parentElement", null), Qp(this, "parentNode", null), Qp(this, "ownerDocument"), Qp(this, "firstChild", null), Qp(this, "lastChild", null), Qp(this, "previousSibling", null), Qp(this, "nextSibling", null), Qp(this, "ELEMENT_NODE", 1), Qp(this, "TEXT_NODE", 3), Qp(this, "nodeType"), Qp(this, "nodeName"), Qp(this, "RRNodeType")
      }
      get childNodes() {
        const KK = [];
        let wK = this.firstChild;
        for (; wK;) KK.push(wK), wK = wK.nextSibling;
        return KK
      }
      contains(KK) {
        if (!(KK instanceof aA)) return !1;
        if (KK.ownerDocument !== this.ownerDocument) return !1;
        if (KK === this) return !0;
        for (; KK.parentNode;) {
          if (KK.parentNode === this) return !0;
          KK = KK.parentNode
        }
        return !1
      }
      appendChild(KK) {
        throw new Error("RRDomException: Failed to execute 'appendChild' on 'RRNode': This RRNode type does not support this method.")
      }
      insertBefore(KK, wK) {
        throw new Error("RRDomException: Failed to execute 'insertBefore' on 'RRNode': This RRNode type does not support this method.")
      }
      removeChild(KK) {
        throw new Error("RRDomException: Failed to execute 'removeChild' on 'RRNode': This RRNode type does not support this method.")
      }
      toString() {
        return "RRNode"
      }
    }
    class AA extends aA {
      constructor() {
        for (var KK = arguments.length, wK = new Array(KK), iK = 0; iK < KK; iK++) wK[iK] = arguments[iK];
        super(wK), Qp(this, "nodeType", 9), Qp(this, "nodeName", "#document"), Qp(this, "compatMode", "CSS1Compat"), Qp(this, "RRNodeType", la.Document), Qp(this, "textContent", null), this.ownerDocument = this
      }
      get documentElement() {
        return this.childNodes.find((KK => KK.RRNodeType === la.Element && "HTML" === KK.tagName)) || null
      }
      get body() {
        var KK;
        return (null == (KK = this.documentElement) ? void 0 : KK.childNodes.find((KK => KK.RRNodeType === la.Element && "BODY" === KK.tagName))) || null
      }
      get head() {
        var KK;
        return (null == (KK = this.documentElement) ? void 0 : KK.childNodes.find((KK => KK.RRNodeType === la.Element && "HEAD" === KK.tagName))) || null
      }
      get implementation() {
        return this
      }
      get firstElementChild() {
        return this.documentElement
      }
      appendChild(KK) {
        const wK = KK.RRNodeType;
        if ((wK === la.Element || wK === la.DocumentType) && this.childNodes.some((KK => KK.RRNodeType === wK))) throw new Error(`RRDomException: Failed to execute 'appendChild' on 'RRNode': Only one ${wK===la.Element?"RRElement":"RRDoctype"} on RRDocument allowed.`);
        const iK = jA(this, KK);
        return iK.parentElement = null, iK
      }
      insertBefore(KK, wK) {
        const iK = KK.RRNodeType;
        if ((iK === la.Element || iK === la.DocumentType) && this.childNodes.some((KK => KK.RRNodeType === iK))) throw new Error(`RRDomException: Failed to execute 'insertBefore' on 'RRNode': Only one ${iK===la.Element?"RRElement":"RRDoctype"} on RRDocument allowed.`);
        const pK = tA(this, KK, wK);
        return pK.parentElement = null, pK
      }
      removeChild(KK) {
        return RA(this, KK)
      }
      open() {
        this.firstChild = null, this.lastChild = null
      }
      close() {}
      write(KK) {
        let wK;
        if ('<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "">' === KK ? wK = "-//W3C//DTD XHTML 1.0 Transitional//EN" : '<!DOCTYPE html PUBLIC "-//W3C//DTD HTML 4.0 Transitional//EN" "">' === KK && (wK = "-//W3C//DTD HTML 4.0 Transitional//EN"), wK) {
          const KK = this.createDocumentType("html", wK, "");
          this.open(), this.appendChild(KK)
        }
      }
      createDocument(KK, wK, iK) {
        return new AA
      }
      createDocumentType(KK, wK, iK) {
        const pK = new XA(KK, wK, iK);
        return pK.ownerDocument = this, pK
      }
      createElement(KK) {
        const wK = new VA(KK);
        return wK.ownerDocument = this, wK
      }
      createElementNS(KK, wK) {
        return this.createElement(wK)
      }
      createTextNode(KK) {
        const wK = new WA(KK);
        return wK.ownerDocument = this, wK
      }
      createComment(KK) {
        const wK = new UA(KK);
        return wK.ownerDocument = this, wK
      }
      createCDATASection(KK) {
        const wK = new vA(KK);
        return wK.ownerDocument = this, wK
      }
      toString() {
        return "RRDocument"
      }
    }
    class XA extends aA {
      constructor(KK, wK, iK) {
        super(), Qp(this, "nodeType", 10), Qp(this, "RRNodeType", la.DocumentType), Qp(this, "name"), Qp(this, "publicId"), Qp(this, "systemId"), Qp(this, "textContent", null), this.name = KK, this.publicId = wK, this.systemId = iK, this.nodeName = KK
      }
      toString() {
        return "RRDocumentType"
      }
    }
    class VA extends aA {
      constructor(KK) {
        super(), Qp(this, "nodeType", 1), Qp(this, "RRNodeType", la.Element), Qp(this, "tagName"), Qp(this, "attributes", {}), Qp(this, "shadowRoot", null), Qp(this, "scrollLeft"), Qp(this, "scrollTop"), this.tagName = KK.toUpperCase(), this.nodeName = KK.toUpperCase()
      }
      get textContent() {
        let KK = "";
        return this.childNodes.forEach((wK => KK += wK.textContent)), KK
      }
      set textContent(KK) {
        this.firstChild = null, this.lastChild = null, this.appendChild(this.ownerDocument.createTextNode(KK))
      }
      get classList() {
        return new sA(this.attributes.class, (KK => {
          this.attributes.class = KK
        }))
      }
      get id() {
        return this.attributes.id || ""
      }
      get className() {
        return this.attributes.class || ""
      }
      get style() {
        const KK = this.attributes.style ? function(KK) {
            const wK = {},
              iK = /:(.+)/;
            return KK.replace(/\/\*.*?\*\//g, "").split(/;(?![^(]*\))/g).forEach((function(KK) {
              if (KK) {
                const pK = KK.split(iK);
                pK.length > 1 && (wK[wA(pK[0].trim())] = pK[1].trim())
              }
            })), wK
          }(this.attributes.style) : {},
          wK = /\B([A-Z])/g;
        return KK.setProperty = (iK, pK, aK) => {
          if (wK.test(iK)) return;
          const AK = wA(iK);
          pK ? KK[AK] = pK : delete KK[AK], "important" === aK && (KK[AK] += " !important"), this.attributes.style = na(KK)
        }, KK.removeProperty = iK => {
          if (wK.test(iK)) return "";
          const pK = wA(iK),
            aK = KK[pK] || "";
          return delete KK[pK], this.attributes.style = na(KK), aK
        }, KK
      }
      getAttribute(KK) {
        return void 0 === this.attributes[KK] ? null : this.attributes[KK]
      }
      setAttribute(KK, wK) {
        this.attributes[KK] = wK
      }
      setAttributeNS(KK, wK, iK) {
        this.setAttribute(wK, iK)
      }
      removeAttribute(KK) {
        delete this.attributes[KK]
      }
      appendChild(KK) {
        return jA(this, KK)
      }
      insertBefore(KK, wK) {
        return tA(this, KK, wK)
      }
      removeChild(KK) {
        return RA(this, KK)
      }
      attachShadow(KK) {
        const wK = this.ownerDocument.createElement("SHADOWROOT");
        return this.shadowRoot = wK, wK
      }
      dispatchEvent(KK) {
        return !0
      }
      toString() {
        let KK = "";
        for (const wK in this.attributes) KK += `${wK}="${this.attributes[wK]}" `;
        return `${this.tagName} ${KK}`
      }
    }
    class rA extends VA {
      constructor() {
        super(...arguments), Qp(this, "currentTime"), Qp(this, "volume"), Qp(this, "paused"), Qp(this, "muted"), Qp(this, "playbackRate"), Qp(this, "loop")
      }
      attachShadow(KK) {
        throw new Error("RRDomException: Failed to execute 'attachShadow' on 'RRElement': This RRElement does not support attachShadow")
      }
      play() {
        this.paused = !1
      }
      pause() {
        this.paused = !0
      }
    }
    class QA extends VA {
      constructor() {
        super(...arguments), Qp(this, "tagName", "DIALOG"), Qp(this, "nodeName", "DIALOG")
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
    class WA extends aA {
      constructor(KK) {
        super(), Qp(this, "nodeType", 3), Qp(this, "nodeName", "#text"), Qp(this, "RRNodeType", la.Text), Qp(this, "data"), this.data = KK
      }
      get textContent() {
        return this.data
      }
      set textContent(KK) {
        this.data = KK
      }
      toString() {
        return `RRText text=${JSON.stringify(this.data)}`
      }
    }
    class UA extends aA {
      constructor(KK) {
        super(), Qp(this, "nodeType", 8), Qp(this, "nodeName", "#comment"), Qp(this, "RRNodeType", la.Comment), Qp(this, "data"), this.data = KK
      }
      get textContent() {
        return this.data
      }
      set textContent(KK) {
        this.data = KK
      }
      toString() {
        return `RRComment text=${JSON.stringify(this.data)}`
      }
    }
    class vA extends aA {
      constructor(KK) {
        super(), Qp(this, "nodeName", "#cdata-section"), Qp(this, "nodeType", 4), Qp(this, "RRNodeType", la.CDATA), Qp(this, "data"), this.data = KK
      }
      get textContent() {
        return this.data
      }
      set textContent(KK) {
        this.data = KK
      }
      toString() {
        return `RRCDATASection data=${JSON.stringify(this.data)}`
      }
    }
    class sA {
      constructor(KK, wK) {
        var iK = this;
        if (Qp(this, "onChange"), Qp(this, "classes", []), Qp(this, "add", (function() {
            for (var KK = arguments.length, wK = new Array(KK), pK = 0; pK < KK; pK++) wK[pK] = arguments[pK];
            for (const aK of wK) {
              const KK = String(aK);
              iK.classes.indexOf(KK) >= 0 || iK.classes.push(KK)
            }
            iK.onChange && iK.onChange(iK.classes.join(" "))
          })), Qp(this, "remove", (function() {
            for (var KK = arguments.length, wK = new Array(KK), pK = 0; pK < KK; pK++) wK[pK] = arguments[pK];
            iK.classes = iK.classes.filter((KK => -1 === wK.indexOf(KK))), iK.onChange && iK.onChange(iK.classes.join(" "))
          })), KK) {
          const wK = KK.trim().split(/\s+/);
          this.classes.push(...wK)
        }
        this.onChange = wK
      }
    }

    function jA(KK, wK) {
      return wK.parentNode && wK.parentNode.removeChild(wK), KK.lastChild ? (KK.lastChild.nextSibling = wK, wK.previousSibling = KK.lastChild) : (KK.firstChild = wK, wK.previousSibling = null), KK.lastChild = wK, wK.nextSibling = null, wK.parentNode = KK, wK.parentElement = KK, wK.ownerDocument = KK.ownerDocument, wK
    }

    function tA(KK, wK, iK) {
      if (!iK) return jA(KK, wK);
      if (iK.parentNode !== KK) throw new Error("Failed to execute 'insertBefore' on 'RRNode': The RRNode before which the new node is to be inserted is not a child of this RRNode.");
      return wK === iK || (wK.parentNode && wK.parentNode.removeChild(wK), wK.previousSibling = iK.previousSibling, iK.previousSibling = wK, wK.nextSibling = iK, wK.previousSibling ? wK.previousSibling.nextSibling = wK : KK.firstChild = wK, wK.parentElement = KK, wK.parentNode = KK, wK.ownerDocument = KK.ownerDocument), wK
    }

    function RA(KK, wK) {
      if (wK.parentNode !== KK) throw new Error("Failed to execute 'removeChild' on 'RRNode': The RRNode to be removed is not a child of this RRNode.");
      return wK.previousSibling ? wK.previousSibling.nextSibling = wK.nextSibling : KK.firstChild = wK.nextSibling, wK.nextSibling ? wK.nextSibling.previousSibling = wK.previousSibling : KK.lastChild = wK.previousSibling, wK.previousSibling = null, wK.nextSibling = null, wK.parentElement = null, wK.parentNode = null, wK
    }
    var cA = (KK => (KK[KK.PLACEHOLDER = 0] = "PLACEHOLDER", KK[KK.ELEMENT_NODE = 1] = "ELEMENT_NODE", KK[KK.ATTRIBUTE_NODE = 2] = "ATTRIBUTE_NODE", KK[KK.TEXT_NODE = 3] = "TEXT_NODE", KK[KK.CDATA_SECTION_NODE = 4] = "CDATA_SECTION_NODE", KK[KK.ENTITY_REFERENCE_NODE = 5] = "ENTITY_REFERENCE_NODE", KK[KK.ENTITY_NODE = 6] = "ENTITY_NODE", KK[KK.PROCESSING_INSTRUCTION_NODE = 7] = "PROCESSING_INSTRUCTION_NODE", KK[KK.COMMENT_NODE = 8] = "COMMENT_NODE", KK[KK.DOCUMENT_NODE = 9] = "DOCUMENT_NODE", KK[KK.DOCUMENT_TYPE_NODE = 10] = "DOCUMENT_TYPE_NODE", KK[KK.DOCUMENT_FRAGMENT_NODE = 11] = "DOCUMENT_FRAGMENT_NODE", KK))(cA || {});
    const PA = {
        svg: "http://www.w3.org/2000/svg",
        "xlink:href": "http://www.w3.org/1999/xlink",
        xmlns: "http://www.w3.org/2000/xmlns/"
      },
      uA = {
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
    let YA = null;

    function qA(KK, wK, iK) {
      let pK = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : wK.mirror || wK.ownerDocument.mirror;
      KK = function(KK, wK, iK, pK) {
          var aK;
          iK.afterAppend && !YA && (YA = new WeakSet, setTimeout((() => {
            YA = null
          }), 0));
          if (!LA(KK, wK)) {
            const AK = IA(wK, iK.mirror, pK);
            null == (aK = KK.parentNode) || aK.replaceChild(AK, KK), KK = AK
          }
          switch (wK.RRNodeType) {
            case la.Document:
              if (!HA(KK, wK, iK.mirror, pK)) {
                const aK = pK.getMeta(wK);
                aK && (iK.mirror.removeNodeFromMap(KK), KK.close(), KK.open(), iK.mirror.add(KK, aK), null == YA || YA.add(KK))
              }
              break;
            case la.Element: {
              const aK = KK,
                AK = wK;
              switch (AK.tagName) {
                case "IFRAME": {
                  const aK = KK.contentDocument;
                  if (!aK) break;
                  qA(aK, wK.contentDocument, iK, pK);
                  break
                }
              }
              AK.shadowRoot && (aK.shadowRoot || aK.attachShadow({
                  mode: "open"
                }), gA(aK.shadowRoot, AK.shadowRoot, iK, pK)),
                function(KK, wK, iK) {
                  const pK = KK.attributes,
                    aK = wK.attributes;
                  for (const XK in aK) {
                    const pK = aK[XK],
                      VK = iK.getMeta(wK);
                    if ((null == VK ? void 0 : VK.isSVG) && PA[XK]) KK.setAttributeNS(PA[XK], XK, pK);
                    else if ("CANVAS" === wK.tagName && "rr_dataURL" === XK) {
                      const wK = document.createElement("img");
                      wK.src = pK, wK.onload = () => {
                        const iK = KK.getContext("2d");
                        iK && iK.drawImage(wK, 0, 0, wK.width, wK.height)
                      }
                    } else {
                      if ("IFRAME" === wK.tagName && "srcdoc" === XK) continue;
                      try {
                        KK.setAttribute(XK, pK)
                      } catch (AK) {
                        console.warn(AK)
                      }
                    }
                  }
                  for (const {
                      name: XK
                    }
                    of Array.from(pK)) XK in aK || KK.removeAttribute(XK);
                  wK.scrollLeft && (KK.scrollLeft = wK.scrollLeft), wK.scrollTop && (KK.scrollTop = wK.scrollTop)
                }(aK, AK, pK);
              break
            }
          }
          return KK
        }(KK, wK, iK, pK), gA(KK, wK, iK, pK),
        function(KK, wK, iK) {
          var pK;
          switch (wK.RRNodeType) {
            case la.Document: {
              const KK = wK.scrollData;
              KK && iK.applyScroll(KK, !0);
              break
            }
            case la.Element: {
              const pK = KK,
                AK = wK;
              switch (AK.scrollData && iK.applyScroll(AK.scrollData, !0), AK.inputData && iK.applyInput(AK.inputData), AK.tagName) {
                case "AUDIO":
                case "VIDEO": {
                  const wK = KK,
                    iK = AK;
                  void 0 !== iK.paused && (iK.paused ? wK.pause() : wK.play()), void 0 !== iK.muted && (wK.muted = iK.muted), void 0 !== iK.volume && (wK.volume = iK.volume), void 0 !== iK.currentTime && (wK.currentTime = iK.currentTime), void 0 !== iK.playbackRate && (wK.playbackRate = iK.playbackRate), void 0 !== iK.loop && (wK.loop = iK.loop);
                  break
                }
                case "CANVAS": {
                  const aK = wK;
                  if (null !== aK.rr_dataURL) {
                    const KK = document.createElement("img");
                    KK.onload = () => {
                      const wK = pK.getContext("2d");
                      wK && wK.drawImage(KK, 0, 0, KK.width, KK.height)
                    }, KK.src = aK.rr_dataURL
                  }
                  aK.canvasMutations.forEach((wK => iK.applyCanvas(wK.event, wK.mutation, KK)));
                  break
                }
                case "STYLE": {
                  const KK = pK.sheet;
                  KK && wK.rules.forEach((wK => iK.applyStyleSheetMutation(wK, KK)));
                  break
                }
                case "DIALOG": {
                  const KK = pK,
                    wK = AK,
                    iK = KK.open,
                    XK = KK.matches("dialog:modal"),
                    VK = wK.open,
                    rK = wK.isModal,
                    QK = XK !== rK,
                    WK = iK !== VK;
                  if ((QK || iK && WK) && KK.close(), VK && (WK || QK)) try {
                    rK ? KK.showModal() : KK.show()
                  } catch (aK) {
                    console.warn(aK)
                  }
                  break
                }
              }
              break
            }
            case la.Text:
            case la.Comment:
            case la.CDATA:
              KK.textContent !== wK.data && (KK.textContent = wK.data)
          }(null == YA ? void 0 : YA.has(KK)) && (YA.delete(KK), null == (pK = iK.afterAppend) || pK.call(iK, KK, iK.mirror.getId(KK)))
        }(KK, wK, iK)
    }

    function gA(KK, wK, iK, pK) {
      const aK = Array.from(KK.childNodes),
        AK = wK.childNodes;
      if (0 === aK.length && 0 === AK.length) return;
      let XK, VK, rK = 0,
        QK = aK.length - 1,
        WK = 0,
        UK = AK.length - 1,
        vK = aK[rK],
        sK = aK[QK],
        jK = AK[WK],
        tK = AK[UK];
      for (; rK <= QK && WK <= UK;)
        if (void 0 === vK) vK = aK[++rK];
        else if (void 0 === sK) sK = aK[--QK];
      else if (HA(vK, jK, iK.mirror, pK)) vK = aK[++rK], jK = AK[++WK];
      else if (HA(sK, tK, iK.mirror, pK)) sK = aK[--QK], tK = AK[--UK];
      else if (HA(vK, tK, iK.mirror, pK)) {
        try {
          KK.insertBefore(vK, sK.nextSibling)
        } catch (PK) {
          console.warn(PK)
        }
        vK = aK[++rK], tK = AK[--UK]
      } else if (HA(sK, jK, iK.mirror, pK)) {
        try {
          KK.insertBefore(sK, vK)
        } catch (PK) {
          console.warn(PK)
        }
        sK = aK[--QK], jK = AK[++WK]
      } else {
        if (!XK) {
          XK = {};
          for (let KK = rK; KK <= QK; KK++) {
            const wK = aK[KK];
            wK && iK.mirror.hasNode(wK) && (XK[iK.mirror.getId(wK)] = KK)
          }
        }
        VK = XK[pK.getId(jK)];
        const wK = aK[VK];
        if (void 0 !== VK && wK && HA(wK, jK, iK.mirror, pK)) {
          try {
            KK.insertBefore(wK, vK)
          } catch (PK) {
            console.warn(PK)
          }
          aK[VK] = void 0
        } else {
          const wK = IA(jK, iK.mirror, pK);
          "#document" === KK.nodeName && vK && (wK.nodeType === wK.DOCUMENT_TYPE_NODE && vK.nodeType === vK.DOCUMENT_TYPE_NODE || wK.nodeType === wK.ELEMENT_NODE && vK.nodeType === vK.ELEMENT_NODE) && (KK.removeChild(vK), iK.mirror.removeNodeFromMap(vK), vK = aK[++rK]);
          try {
            KK.insertBefore(wK, vK || null)
          } catch (PK) {
            console.warn(PK)
          }
        }
        jK = AK[++WK]
      }
      if (rK > QK) {
        const wK = AK[UK + 1];
        let aK = null;
        for (wK && (aK = iK.mirror.getNode(pK.getId(wK))); WK <= UK; ++WK) {
          const wK = IA(AK[WK], iK.mirror, pK);
          try {
            KK.insertBefore(wK, aK)
          } catch (PK) {
            console.warn(PK)
          }
        }
      } else if (WK > UK)
        for (; rK <= QK; rK++) {
          const wK = aK[rK];
          if (wK && wK.parentNode === KK) try {
            KK.removeChild(wK), iK.mirror.removeNodeFromMap(wK)
          } catch (PK) {
            console.warn(PK)
          }
        }
      let RK = KK.firstChild,
        cK = wK.firstChild;
      for (; null !== RK && null !== cK;) qA(RK, cK, iK, pK), RK = RK.nextSibling, cK = cK.nextSibling
    }

    function IA(KK, wK, iK) {
      const pK = iK.getId(KK),
        aK = iK.getMeta(KK);
      let AK = null;
      if (pK > -1 && (AK = wK.getNode(pK)), null !== AK && LA(AK, KK)) return AK;
      switch (KK.RRNodeType) {
        case la.Document:
          AK = new Document;
          break;
        case la.DocumentType:
          AK = document.implementation.createDocumentType(KK.name, KK.publicId, KK.systemId);
          break;
        case la.Element: {
          let wK = KK.tagName.toLowerCase();
          wK = uA[wK] || wK, AK = aK && "isSVG" in aK && (null == aK ? void 0 : aK.isSVG) ? document.createElementNS(PA.svg, wK) : document.createElement(KK.tagName);
          break
        }
        case la.Text:
          AK = document.createTextNode(KK.data);
          break;
        case la.Comment:
          AK = document.createComment(KK.data);
          break;
        case la.CDATA:
          AK = document.createCDATASection(KK.data)
      }
      aK && wK.add(AK, {
        ...aK
      });
      try {
        null == YA || YA.add(AK)
      } catch (XK) {}
      return AK
    }

    function LA(KK, wK) {
      return KK.nodeType === wK.nodeType && (KK.nodeType !== KK.ELEMENT_NODE || KK.tagName.toUpperCase() === wK.tagName)
    }

    function HA(KK, wK, iK, pK) {
      const aK = iK.getId(KK),
        AK = pK.getId(wK);
      return -1 !== aK && aK === AK && LA(KK, wK)
    }
    class hA extends AA {
      constructor(KK) {
        super(), Qp(this, "UNSERIALIZED_STARTING_ID", -2), Qp(this, "_unserializedId", this.UNSERIALIZED_STARTING_ID), Qp(this, "mirror", new ZA), Qp(this, "scrollData", null), KK && (this.mirror = KK)
      }
      get unserializedId() {
        return this._unserializedId--
      }
      createDocument(KK, wK, iK) {
        return new hA
      }
      createDocumentType(KK, wK, iK) {
        const pK = new NA(KK, wK, iK);
        return pK.ownerDocument = this, pK
      }
      createElement(KK) {
        const wK = KK.toUpperCase();
        let iK;
        switch (wK) {
          case "AUDIO":
          case "VIDEO":
            iK = new CA(wK);
            break;
          case "IFRAME":
            iK = new OA(wK, this.mirror);
            break;
          case "CANVAS":
            iK = new JA(wK);
            break;
          case "STYLE":
            iK = new MA(wK);
            break;
          case "DIALOG":
            iK = new DA(wK);
            break;
          default:
            iK = new bA(wK)
        }
        return iK.ownerDocument = this, iK
      }
      createComment(KK) {
        const wK = new fA(KK);
        return wK.ownerDocument = this, wK
      }
      createCDATASection(KK) {
        const wK = new eA(KK);
        return wK.ownerDocument = this, wK
      }
      createTextNode(KK) {
        const wK = new dA(KK);
        return wK.ownerDocument = this, wK
      }
      destroyTree() {
        this.firstChild = null, this.lastChild = null, this.mirror.reset()
      }
      open() {
        super.open(), this._unserializedId = this.UNSERIALIZED_STARTING_ID
      }
    }
    const NA = XA;
    class bA extends VA {
      constructor() {
        super(...arguments), Qp(this, "inputData", null), Qp(this, "scrollData", null)
      }
    }
    class CA extends rA {}
    class DA extends QA {}
    class JA extends bA {
      constructor() {
        super(...arguments), Qp(this, "rr_dataURL", null), Qp(this, "canvasMutations", [])
      }
      getContext() {
        return null
      }
    }
    class MA extends bA {
      constructor() {
        super(...arguments), Qp(this, "rules", [])
      }
    }
    class OA extends bA {
      constructor(KK, wK) {
        super(KK), Qp(this, "contentDocument", new hA), this.contentDocument.mirror = wK
      }
    }
    const dA = WA,
      fA = UA,
      eA = vA;

    function oA(KK, wK, iK, pK) {
      let aK;
      switch (KK.nodeType) {
        case cA.DOCUMENT_NODE:
          pK && "IFRAME" === pK.nodeName ? aK = pK.contentDocument : (aK = wK, aK.compatMode = KK.compatMode);
          break;
        case cA.DOCUMENT_TYPE_NODE: {
          const iK = KK;
          aK = wK.createDocumentType(iK.name, iK.publicId, iK.systemId);
          break
        }
        case cA.ELEMENT_NODE: {
          const iK = KK,
            pK = (AK = iK) instanceof HTMLFormElement ? "FORM" : AK.tagName.toUpperCase();
          aK = wK.createElement(pK);
          const XK = aK;
          for (const {
              name: KK,
              value: wK
            }
            of Array.from(iK.attributes)) XK.attributes[KK] = wK;
          iK.scrollLeft && (XK.scrollLeft = iK.scrollLeft), iK.scrollTop && (XK.scrollTop = iK.scrollTop);
          break
        }
        case cA.TEXT_NODE:
          aK = wK.createTextNode(KK.textContent || "");
          break;
        case cA.CDATA_SECTION_NODE:
          aK = wK.createCDATASection(KK.data);
          break;
        case cA.COMMENT_NODE:
          aK = wK.createComment(KK.textContent || "");
          break;
        case cA.DOCUMENT_FRAGMENT_NODE:
          aK = pK.attachShadow({
            mode: "open"
          });
          break;
        default:
          return null
      }
      var AK;
      let XK = iK.getMeta(KK);
      return wK instanceof hA && (XK || (XK = xA(aK, wK.unserializedId), iK.add(KK, XK)), wK.mirror.add(aK, {
        ...XK
      })), aK
    }

    function FA(KK) {
      let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new vp,
        iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new hA;
      return function KK(pK, aK) {
        const AK = oA(pK, iK, wK, aK);
        if (null !== AK)
          if ("IFRAME" !== (null == aK ? void 0 : aK.nodeName) && pK.nodeType !== cA.DOCUMENT_FRAGMENT_NODE && (null == aK || aK.appendChild(AK), AK.parentNode = aK, AK.parentElement = aK), "IFRAME" === pK.nodeName) {
            const wK = pK.contentDocument;
            wK && KK(wK, AK)
          } else pK.nodeType !== cA.DOCUMENT_NODE && pK.nodeType !== cA.ELEMENT_NODE && pK.nodeType !== cA.DOCUMENT_FRAGMENT_NODE || (pK.nodeType === cA.ELEMENT_NODE && pK.shadowRoot && KK(pK.shadowRoot, AK), pK.childNodes.forEach((wK => KK(wK, AK))))
      }(KK, null), iK
    }
    class ZA {
      constructor() {
        Qp(this, "idNodeMap", new Map), Qp(this, "nodeMetaMap", new WeakMap)
      }
      getId(KK) {
        var wK;
        if (!KK) return -1;
        return (null == (wK = this.getMeta(KK)) ? void 0 : wK.id) ?? -1
      }
      getNode(KK) {
        return this.idNodeMap.get(KK) || null
      }
      getIds() {
        return Array.from(this.idNodeMap.keys())
      }
      getMeta(KK) {
        return this.nodeMetaMap.get(KK) || null
      }
      removeNodeFromMap(KK) {
        const wK = this.getId(KK);
        this.idNodeMap.delete(wK), KK.childNodes && KK.childNodes.forEach((KK => this.removeNodeFromMap(KK)))
      }
      has(KK) {
        return this.idNodeMap.has(KK)
      }
      hasNode(KK) {
        return this.nodeMetaMap.has(KK)
      }
      add(KK, wK) {
        const iK = wK.id;
        this.idNodeMap.set(iK, KK), this.nodeMetaMap.set(KK, wK)
      }
      replace(KK, wK) {
        const iK = this.getNode(KK);
        if (iK) {
          const KK = this.nodeMetaMap.get(iK);
          KK && this.nodeMetaMap.set(wK, KK)
        }
        this.idNodeMap.set(KK, wK)
      }
      reset() {
        this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
      }
    }

    function xA(KK, wK) {
      switch (KK.RRNodeType) {
        case la.Document:
          return {
            id: wK, type: KK.RRNodeType, childNodes: []
          };
        case la.DocumentType: {
          const iK = KK;
          return {
            id: wK,
            type: KK.RRNodeType,
            name: iK.name,
            publicId: iK.publicId,
            systemId: iK.systemId
          }
        }
        case la.Element:
          return {
            id: wK, type: KK.RRNodeType, tagName: KK.tagName.toLowerCase(), attributes: {}, childNodes: []
          };
        case la.Text:
        case la.Comment:
          return {
            id: wK, type: KK.RRNodeType, textContent: KK.textContent || ""
          };
        case la.CDATA:
          return {
            id: wK, type: KK.RRNodeType, textContent: ""
          }
      }
    }
    const yA = {
        Node: ["childNodes", "parentNode", "parentElement", "textContent", "ownerDocument", "firstChild", "lastChild", "nextSibling", "previousSibling"],
        ShadowRoot: ["host", "styleSheets"],
        Element: ["shadowRoot", "querySelector", "querySelectorAll"],
        MutationObserver: []
      },
      zA = {
        Node: ["contains", "getRootNode"],
        ShadowRoot: ["getSelection"],
        Element: [],
        MutationObserver: ["constructor"]
      },
      SA = {},
      mA = {};

    function TA(KK) {
      if (SA[KK]) return SA[KK];
      const wK = globalThis[KK],
        iK = wK.prototype,
        pK = KK in yA ? yA[KK] : void 0,
        aK = Boolean(pK && pK.every((KK => {
          var wK, pK;
          return Boolean(null == (pK = null == (wK = Object.getOwnPropertyDescriptor(iK, KK)) ? void 0 : wK.get) ? void 0 : pK.toString().includes("[native code]"))
        }))),
        AK = KK in zA ? zA[KK] : void 0,
        XK = Boolean(AK && AK.every((KK => {
          var wK;
          return "function" === typeof iK[KK] && (null == (wK = iK[KK]) ? void 0 : wK.toString().includes("[native code]"))
        })));
      if (aK && XK && !globalThis.Zone) return SA[KK] = wK.prototype, wK.prototype;
      try {
        const pK = document.createElement("iframe");
        pK.style.display = "none", document.body.appendChild(pK);
        const aK = pK.contentWindow;
        if (!aK) return wK.prototype;
        const AK = aK[KK].prototype;
        if (!AK) return pK.remove(), iK;
        const XK = navigator.userAgent;
        return XK.includes("Safari") && !XK.includes("Chrome") ? (pK.classList.add("rr-block"), pK.setAttribute("__rrwebUntaintedMutationObserver", ""), mA[KK] = () => pK.remove()) : pK.remove(), SA[KK] = AK
      } catch {
        return iK
      }
    }
    const GA = {};

    function EA(KK, wK, iK) {
      var pK, aK;
      const AK = null == (pK = GA[KK]) ? void 0 : pK[iK];
      if (AK) return AK.call(wK);
      const XK = TA(KK),
        VK = null == (aK = Object.getOwnPropertyDescriptor(XK, iK)) ? void 0 : aK.get;
      return VK ? ((GA[KK] || (GA[KK] = {}))[iK] = VK, VK.call(wK)) : wK[iK]
    }
    const kA = {};

    function lA(KK, wK, iK) {
      const pK = `${KK}.${String(iK)}`;
      if (kA[pK]) return kA[pK].bind(wK);
      const aK = TA(KK)[iK];
      return "function" !== typeof aK ? wK[iK] : (kA[pK] = aK, aK.bind(wK))
    }

    function nA() {
      return [TA("MutationObserver").constructor, mA.MutationObserver ?? (() => {})]
    }
    let BA = Date.now;

    function KX(KK, wK, iK) {
      try {
        if (!(wK in KK)) return () => {};
        const pK = KK[wK],
          aK = iK(pK);
        return "function" === typeof aK && (aK.prototype = aK.prototype || {}, Object.defineProperties(aK, {
          __rrweb_original__: {
            enumerable: !1,
            value: pK
          }
        })), KK[wK] = aK, () => {
          KK[wK] = pK
        }
      } catch {
        return () => {}
      }
    }
    /[1-9][0-9]{12}/.test(Date.now().toString()) || (BA = () => (new Date).getTime());
    const wX = {
      ownerDocument: function(KK) {
        return EA("Node", KK, "ownerDocument")
      },
      childNodes: function(KK) {
        return EA("Node", KK, "childNodes")
      },
      parentNode: function(KK) {
        return EA("Node", KK, "parentNode")
      },
      parentElement: function(KK) {
        return EA("Node", KK, "parentElement")
      },
      textContent: function(KK) {
        return EA("Node", KK, "textContent")
      },
      firstChild: function(KK) {
        return EA("Node", KK, "firstChild")
      },
      lastChild: function(KK) {
        return EA("Node", KK, "lastChild")
      },
      nextSibling: function(KK) {
        return EA("Node", KK, "nextSibling")
      },
      previousSibling: function(KK) {
        return EA("Node", KK, "previousSibling")
      },
      contains: function(KK, wK) {
        return lA("Node", KK, "contains")(wK)
      },
      getRootNode: function(KK) {
        return lA("Node", KK, "getRootNode")()
      },
      host: function(KK) {
        return KK && "host" in KK ? EA("ShadowRoot", KK, "host") : null
      },
      styleSheets: function(KK) {
        return KK.styleSheets
      },
      shadowRoot: function(KK) {
        return KK && "shadowRoot" in KK ? EA("Element", KK, "shadowRoot") : null
      },
      querySelector: function(KK, wK) {
        return EA("Element", KK, "querySelector")(wK)
      },
      querySelectorAll: function(KK, wK) {
        return EA("Element", KK, "querySelectorAll")(wK)
      },
      nowTimestamp: BA,
      mutationObserverCtor: nA,
      patch: KX
    };

    function iX(KK, wK) {
      let iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : document;
      const pK = {
        capture: !0,
        passive: !0
      };
      return iK.addEventListener(KK, wK, pK), () => iK.removeEventListener(KK, wK, pK)
    }
    const pX = "Please stop import mirror directly. Instead of that,\r\nnow you can use replayer.getMirror() to access the mirror instance of a replayer,\r\nor you can use record.mirror to access the mirror instance during recording.";
    let aX = {
      map: {},
      getId: () => (console.error(pX), -1),
      getNode: () => (console.error(pX), null),
      removeNodeFromMap() {
        console.error(pX)
      },
      has: () => (console.error(pX), !1),
      reset() {
        console.error(pX)
      }
    };

    function AX(KK, wK) {
      let iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        pK = null,
        aK = 0;
      return function() {
        for (var AK = arguments.length, XK = new Array(AK), VK = 0; VK < AK; VK++) XK[VK] = arguments[VK];
        const rK = Date.now();
        aK || !1 !== iK.leading || (aK = rK);
        const QK = wK - (rK - aK),
          WK = this;
        QK <= 0 || QK > wK ? (pK && (clearTimeout(pK), pK = null), aK = rK, KK.apply(WK, XK)) : pK || !1 === iK.trailing || (pK = setTimeout((() => {
          aK = !1 === iK.leading ? 0 : Date.now(), pK = null, KK.apply(WK, XK)
        }), QK))
      }
    }

    function XX(KK, wK, iK, pK) {
      let aK = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : window;
      const AK = aK.Object.getOwnPropertyDescriptor(KK, wK);
      return aK.Object.defineProperty(KK, wK, pK ? iK : {
        set(KK) {
          setTimeout((() => {
            iK.set.call(this, KK)
          }), 0), AK && AK.set && AK.set.call(this, KK)
        }
      }), () => XX(KK, wK, AK || {}, !0)
    }

    function VX(KK) {
      var wK, iK, pK, aK;
      const AK = KK.document;
      return {
        left: AK.scrollingElement ? AK.scrollingElement.scrollLeft : void 0 !== KK.pageXOffset ? KK.pageXOffset : AK.documentElement.scrollLeft || (null == AK ? void 0 : AK.body) && (null == (wK = wX.parentElement(AK.body)) ? void 0 : wK.scrollLeft) || (null == (iK = null == AK ? void 0 : AK.body) ? void 0 : iK.scrollLeft) || 0,
        top: AK.scrollingElement ? AK.scrollingElement.scrollTop : void 0 !== KK.pageYOffset ? KK.pageYOffset : (null == AK ? void 0 : AK.documentElement.scrollTop) || (null == AK ? void 0 : AK.body) && (null == (pK = wX.parentElement(AK.body)) ? void 0 : pK.scrollTop) || (null == (aK = null == AK ? void 0 : AK.body) ? void 0 : aK.scrollTop) || 0
      }
    }

    function rX() {
      return window.innerHeight || document.documentElement && document.documentElement.clientHeight || document.body && document.body.clientHeight
    }

    function QX() {
      return window.innerWidth || document.documentElement && document.documentElement.clientWidth || document.body && document.body.clientWidth
    }

    function WX(KK) {
      if (!KK) return null;
      return KK.nodeType === KK.ELEMENT_NODE ? KK : wX.parentElement(KK)
    }

    function UX(KK, wK, iK, pK) {
      if (!KK) return !1;
      const aK = WX(KK);
      if (!aK) return !1;
      try {
        if ("string" === typeof wK) {
          if (aK.classList.contains(wK)) return !0;
          if (pK && null !== aK.closest("." + wK)) return !0
        } else if (pw(aK, wK, pK)) return !0
      } catch (AK) {}
      if (iK) {
        if (aK.matches(iK)) return !0;
        if (pK && null !== aK.closest(iK)) return !0
      }
      return !1
    }

    function vX(KK, wK) {
      return -1 !== wK.getId(KK)
    }

    function sX(KK, wK, iK) {
      return !("TITLE" !== KK.tagName || !iK.headTitleMutations) || -2 === wK.getId(KK)
    }

    function jX(KK, wK) {
      if (qK(KK)) return !1;
      const iK = wK.getId(KK);
      if (!wK.has(iK)) return !0;
      const pK = wX.parentNode(KK);
      return (!pK || pK.nodeType !== KK.DOCUMENT_NODE) && (!pK || jX(pK, wK))
    }

    function tX(KK) {
      return Boolean(KK.changedTouches)
    }

    function RX() {
      let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
      "NodeList" in KK && !KK.NodeList.prototype.forEach && (KK.NodeList.prototype.forEach = Array.prototype.forEach), "DOMTokenList" in KK && !KK.DOMTokenList.prototype.forEach && (KK.DOMTokenList.prototype.forEach = Array.prototype.forEach)
    }

    function cX(KK) {
      const wK = {},
        iK = (KK, iK) => {
          const pK = {
            value: KK,
            parent: iK,
            children: []
          };
          return wK[KK.node.id] = pK, pK
        },
        pK = [];
      for (const aK of KK) {
        const {
          nextId: KK,
          parentId: AK
        } = aK;
        if (KK && KK in wK) {
          const AK = wK[KK];
          if (AK.parent) {
            const KK = AK.parent.children.indexOf(AK);
            AK.parent.children.splice(KK, 0, iK(aK, AK.parent))
          } else {
            const KK = pK.indexOf(AK);
            pK.splice(KK, 0, iK(aK, null))
          }
        } else if (AK in wK) {
          const KK = wK[AK];
          KK.children.push(iK(aK, KK))
        } else pK.push(iK(aK, null))
      }
      return pK
    }

    function PX(KK, wK) {
      wK(KK.value);
      for (let iK = KK.children.length - 1; iK >= 0; iK--) PX(KK.children[iK], wK)
    }

    function uX(KK, wK) {
      return Boolean("IFRAME" === KK.nodeName && wK.getMeta(KK))
    }

    function YX(KK, wK) {
      return Boolean("LINK" === KK.nodeName && KK.nodeType === KK.ELEMENT_NODE && KK.getAttribute && "stylesheet" === KK.getAttribute("rel") && wK.getMeta(KK))
    }

    function qX(KK, wK) {
      var iK, pK;
      const aK = null == (pK = null == (iK = KK.ownerDocument) ? void 0 : iK.defaultView) ? void 0 : pK.frameElement;
      if (!aK || aK === wK) return {
        x: 0,
        y: 0,
        relativeScale: 1,
        absoluteScale: 1
      };
      const AK = aK.getBoundingClientRect(),
        XK = qX(aK, wK),
        VK = AK.height / aK.clientHeight;
      return {
        x: AK.x * XK.relativeScale + XK.x,
        y: AK.y * XK.relativeScale + XK.y,
        relativeScale: VK,
        absoluteScale: XK.absoluteScale * VK
      }
    }

    function gX(KK) {
      return !!KK && (KK instanceof aA && "shadowRoot" in KK ? Boolean(KK.shadowRoot) : Boolean(wX.shadowRoot(KK)))
    }

    function IX(KK, wK) {
      const iK = null == KK ? void 0 : KK[wK[0]];
      return iK ? 1 === wK.length ? iK : IX(iK.cssRules, wK.slice(1)) : null
    }

    function LX(KK) {
      const wK = [...KK],
        iK = wK.pop();
      return {
        positions: wK,
        index: iK
      }
    }

    function HX(KK) {
      const wK = new Set,
        iK = [];
      for (let pK = KK.length; pK--;) {
        const aK = KK[pK];
        wK.has(aK.id) || (iK.push(aK), wK.add(aK.id))
      }
      return iK
    }
    "undefined" !== typeof window && window.Proxy && window.Reflect && (aX = new Proxy(aX, {
      get: (KK, wK, iK) => ("map" === wK && console.error(pX), Reflect.get(KK, wK, iK))
    }));
    class hX {
      constructor() {
        AK(this, "id", 1), AK(this, "styleIDMap", new WeakMap), AK(this, "idStyleMap", new Map)
      }
      getId(KK) {
        return this.styleIDMap.get(KK) ?? -1
      }
      has(KK) {
        return this.styleIDMap.has(KK)
      }
      add(KK, wK) {
        if (this.has(KK)) return this.getId(KK);
        let iK;
        return iK = void 0 === wK ? this.id++ : wK, this.styleIDMap.set(KK, iK), this.idStyleMap.set(iK, KK), iK
      }
      getStyle(KK) {
        return this.idStyleMap.get(KK) || null
      }
      reset() {
        this.styleIDMap = new WeakMap, this.idStyleMap = new Map, this.id = 1
      }
      generateId() {
        return this.id++
      }
    }

    function NX(KK) {
      var wK;
      let iK = null;
      return "getRootNode" in KK && (null == (wK = wX.getRootNode(KK)) ? void 0 : wK.nodeType) === Node.DOCUMENT_FRAGMENT_NODE && wX.host(wX.getRootNode(KK)) && (iK = wX.host(wX.getRootNode(KK))), iK
    }

    function bX(KK) {
      let wK, iK = KK;
      for (; wK = NX(iK);) iK = wK;
      return iK
    }

    function CX(KK) {
      const wK = wX.ownerDocument(KK);
      if (!wK) return !1;
      const iK = bX(KK);
      return wX.contains(wK, iK)
    }

    function DX(KK) {
      const wK = wX.ownerDocument(KK);
      return !!wK && (wX.contains(wK, KK) || CX(KK))
    }
    Symbol.toStringTag;
    var JX = (KK => (KK[KK.DomContentLoaded = 0] = "DomContentLoaded", KK[KK.Load = 1] = "Load", KK[KK.FullSnapshot = 2] = "FullSnapshot", KK[KK.IncrementalSnapshot = 3] = "IncrementalSnapshot", KK[KK.Meta = 4] = "Meta", KK[KK.Custom = 5] = "Custom", KK[KK.Plugin = 6] = "Plugin", KK[KK.Asset = 7] = "Asset", KK))(JX || {}),
      MX = (KK => (KK[KK.Mutation = 0] = "Mutation", KK[KK.MouseMove = 1] = "MouseMove", KK[KK.MouseInteraction = 2] = "MouseInteraction", KK[KK.Scroll = 3] = "Scroll", KK[KK.ViewportResize = 4] = "ViewportResize", KK[KK.Input = 5] = "Input", KK[KK.TouchMove = 6] = "TouchMove", KK[KK.MediaInteraction = 7] = "MediaInteraction", KK[KK.StyleSheetRule = 8] = "StyleSheetRule", KK[KK.CanvasMutation = 9] = "CanvasMutation", KK[KK.Font = 10] = "Font", KK[KK.Log = 11] = "Log", KK[KK.Drag = 12] = "Drag", KK[KK.StyleDeclaration = 13] = "StyleDeclaration", KK[KK.Selection = 14] = "Selection", KK[KK.AdoptedStyleSheet = 15] = "AdoptedStyleSheet", KK[KK.CustomElement = 16] = "CustomElement", KK))(MX || {}),
      OX = (KK => (KK[KK.MouseUp = 0] = "MouseUp", KK[KK.MouseDown = 1] = "MouseDown", KK[KK.Click = 2] = "Click", KK[KK.ContextMenu = 3] = "ContextMenu", KK[KK.DblClick = 4] = "DblClick", KK[KK.Focus = 5] = "Focus", KK[KK.Blur = 6] = "Blur", KK[KK.TouchStart = 7] = "TouchStart", KK[KK.TouchMove_Departed = 8] = "TouchMove_Departed", KK[KK.TouchEnd = 9] = "TouchEnd", KK[KK.TouchCancel = 10] = "TouchCancel", KK))(OX || {}),
      dX = (KK => (KK[KK.Mouse = 0] = "Mouse", KK[KK.Pen = 1] = "Pen", KK[KK.Touch = 2] = "Touch", KK))(dX || {}),
      fX = (KK => (KK[KK["2D"] = 0] = "2D", KK[KK.WebGL = 1] = "WebGL", KK[KK.WebGL2 = 2] = "WebGL2", KK))(fX || {}),
      eX = (KK => (KK[KK.Play = 0] = "Play", KK[KK.Pause = 1] = "Pause", KK[KK.Seeked = 2] = "Seeked", KK[KK.VolumeChange = 3] = "VolumeChange", KK[KK.RateChange = 4] = "RateChange", KK))(eX || {}),
      oX = (KK => (KK.Start = "start", KK.Pause = "pause", KK.Resume = "resume", KK.Resize = "resize", KK.Finish = "finish", KK.FullsnapshotRebuilded = "fullsnapshot-rebuilded", KK.LoadStylesheetStart = "load-stylesheet-start", KK.LoadStylesheetEnd = "load-stylesheet-end", KK.SkipStart = "skip-start", KK.SkipEnd = "skip-end", KK.MouseInteraction = "mouse-interaction", KK.EventCast = "event-cast", KK.CustomEvent = "custom-event", KK.Flush = "flush", KK.StateChange = "state-change", KK.PlayBack = "play-back", KK.Destroy = "destroy", KK))(oX || {}),
      FX = (KK => (KK[KK.Document = 0] = "Document", KK[KK.DocumentType = 1] = "DocumentType", KK[KK.Element = 2] = "Element", KK[KK.Text = 3] = "Text", KK[KK.CDATA = 4] = "CDATA", KK[KK.Comment = 5] = "Comment", KK))(FX || {});
    const ZX = (KK, wK) => `${KK}@${wK}`;
    class xX {
      constructor() {
        AK(this, "frozen", !1), AK(this, "locked", !1), AK(this, "texts", []), AK(this, "attributes", []), AK(this, "attributeMap", new WeakMap), AK(this, "removes", []), AK(this, "mapRemoves", []), AK(this, "movedMap", {}), AK(this, "addedSet", new Set), AK(this, "movedSet", new Set), AK(this, "droppedSet", new Set), AK(this, "removesSubTreeCache", new Set), AK(this, "mutationCb"), AK(this, "blockClass"), AK(this, "blockSelector"), AK(this, "maskTextClass"), AK(this, "maskTextSelector"), AK(this, "inlineStylesheet"), AK(this, "maskInputOptions"), AK(this, "maskTextFn"), AK(this, "maskInputFn"), AK(this, "keepIframeSrcFn"), AK(this, "recordCanvas"), AK(this, "inlineImages"), AK(this, "slimDOMOptions"), AK(this, "dataURLOptions"), AK(this, "doc"), AK(this, "mirror"), AK(this, "iframeManager"), AK(this, "stylesheetManager"), AK(this, "shadowDomManager"), AK(this, "canvasManager"), AK(this, "processedNodeManager"), AK(this, "unattachedDoc"), AK(this, "processMutations", (KK => {
          KK.forEach(this.processMutation), this.emit()
        })), AK(this, "emit", (() => {
          if (this.frozen || this.locked) return;
          const KK = [],
            wK = new Set;
          for (; this.mapRemoves.length;) this.mirror.removeNodeFromMap(this.mapRemoves.shift());
          for (const UK of this.movedSet) {
            const KK = wX.parentNode(UK);
            this.removesSubTreeCache.has(KK) && !this.movedSet.has(KK) || this.addedSet.add(UK)
          }
          let iK = null,
            pK = null,
            aK = -1,
            AK = null,
            XK = !1;
          const VK = new Set,
            rK = this.addedSet.values();
          let QK = rK.next();
          for (; this.addedSet.size;) {
            if (null !== iK && this.addedSet.has(wX.previousSibling(iK))) AK = iK, iK = wX.previousSibling(iK);
            else {
              for (this.addedSet.has(QK.value) || (QK = rK.next()), iK = QK.value; pK = wX.parentNode(iK), this.addedSet.has(pK);) iK = pK;
              if (VK.has(pK)) pK = null;
              else if (pK) {
                if (DX(pK) ? (XK = zX(this.droppedSet, pK) || this.removesSubTreeCache.has(pK), XK && zX(this.movedSet, iK) && (XK = !1)) : XK = !0, this.addedSet.has(wX.lastChild(pK))) iK = wX.lastChild(pK), AK = null;
                else
                  for (; AK = wX.nextSibling(iK), this.addedSet.has(AK);) iK = AK;
                if (aK = qK(pK) ? this.mirror.getId(NX(iK)) : this.mirror.getId(pK), -1 === aK && pK.nodeType === Node.DOCUMENT_FRAGMENT_NODE) {
                  const KK = wX.host(pK);
                  aK = this.mirror.getId(KK)
                }
              }
            }
            if (this.addedSet.delete(iK), !pK || -1 === aK) {
              VK.add(iK);
              continue
            }
            if (XK) {
              this.droppedSet.add(iK);
              continue
            }
            let WK = !1;
            if (iK.nodeType === Node.TEXT_NODE) {
              const KK = pK.tagName;
              if ("TEXTAREA" === KK) continue;
              "STYLE" === KK && wK.has(aK) && (WK = !0)
            }
            let UK = AK ? this.mirror.getId(AK) : null;
            for (; - 2 === UK;) AK = AK && wX.nextSibling(AK), UK = AK && this.mirror.getId(AK);
            if (-1 === UK) {
              console.warn("Couldn't record new node. Couldn't find mirror id for nextSibling:", AK), iK = null;
              continue
            }
            const vK = rw(iK, {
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
              onSerialize: KK => {
                uX(KK, this.mirror) && this.iframeManager.addIframe(KK), YX(KK, this.mirror) && this.stylesheetManager.trackLinkElement(KK), gX(iK) && this.shadowDomManager.addShadowRoot(wX.shadowRoot(iK), this.doc)
              },
              onIframeLoad: (KK, wK) => {
                this.iframeManager.attachIframe(KK, wK), this.shadowDomManager.observeAttachShadow(KK)
              },
              onStylesheetLoad: (KK, wK) => {
                this.stylesheetManager.attachLinkElement(KK, wK)
              },
              cssCaptured: WK
            });
            vK && (KK.push({
              parentId: aK,
              nextId: UK,
              node: vK
            }), wK.add(vK.id))
          }
          const WK = {
            texts: this.texts.map((KK => {
              const wK = KK.node,
                iK = wX.parentNode(wK);
              return iK && "TEXTAREA" === iK.tagName && this.genTextAreaValueMutation(iK), {
                id: this.mirror.getId(wK),
                value: KK.value
              }
            })).filter((KK => !wK.has(KK.id))).filter((KK => this.mirror.has(KK.id))),
            attributes: this.attributes.map((KK => {
              const {
                attributes: wK
              } = KK;
              if ("string" === typeof wK.style) {
                const iK = JSON.stringify(KK.styleDiff),
                  pK = JSON.stringify(KK._unchangedStyles);
                iK.length < wK.style.length && (iK + pK).split("var(").length === wK.style.split("var(").length && (wK.style = KK.styleDiff)
              }
              return {
                id: this.mirror.getId(KK.node),
                attributes: wK
              }
            })).filter((KK => !wK.has(KK.id))).filter((KK => this.mirror.has(KK.id))),
            removes: this.removes,
            adds: KK
          };
          (WK.texts.length || WK.attributes.length || WK.removes.length || WK.adds.length) && (this.texts = [], this.attributes = [], this.attributeMap = new WeakMap, this.removes = [], this.addedSet = new Set, this.movedSet = new Set, this.droppedSet = new Set, this.removesSubTreeCache = new Set, this.movedMap = {}, this.mutationCb(WK))
        })), AK(this, "genTextAreaValueMutation", (KK => {
          let wK = this.attributeMap.get(KK);
          wK || (wK = {
            node: KK,
            attributes: {},
            styleDiff: {},
            _unchangedStyles: {}
          }, this.attributes.push(wK), this.attributeMap.set(KK, wK));
          const iK = Array.from(wX.childNodes(KK), (KK => wX.textContent(KK) || "")).join("");
          wK.attributes.value = NK({
            element: KK,
            maskInputOptions: this.maskInputOptions,
            tagName: KK.tagName,
            type: DK(KK),
            value: iK,
            maskInputFn: this.maskInputFn
          })
        })), AK(this, "processMutation", (KK => {
          if (!sX(KK.target, this.mirror, this.slimDOMOptions)) switch (KK.type) {
            case "characterData": {
              const wK = wX.textContent(KK.target);
              UX(KK.target, this.blockClass, this.blockSelector, !1) || wK === KK.oldValue || this.texts.push({
                value: aw(KK.target, this.maskTextClass, this.maskTextSelector, !0) && wK ? this.maskTextFn ? this.maskTextFn(wK, WX(KK.target)) : wK.replace(/[\S]/g, "*") : wK,
                node: KK.target
              });
              break
            }
            case "attributes": {
              const iK = KK.target,
                pK = bK(iK.tagName);
              let aK = KK.attributeName,
                AK = KK.target.getAttribute(aK);
              if ("value" === aK) {
                const KK = DK(iK);
                AK = NK({
                  element: iK,
                  maskInputOptions: this.maskInputOptions,
                  tagName: iK.tagName,
                  type: KK,
                  value: AK,
                  maskInputFn: this.maskInputFn
                })
              }
              if (UX(KK.target, this.blockClass, this.blockSelector, !1) || AK === KK.oldValue) return;
              let XK = this.attributeMap.get(KK.target);
              if ("iframe" === pK && "src" === aK && !this.keepIframeSrcFn(AK)) {
                if (iK.contentDocument) return;
                aK = "rr_src"
              }
              if (XK || (XK = {
                  node: KK.target,
                  attributes: {},
                  styleDiff: {},
                  _unchangedStyles: {}
                }, this.attributes.push(XK), this.attributeMap.set(KK.target, XK)), "type" === aK && "input" === pK && "password" === (KK.oldValue || "").toLowerCase() && iK.setAttribute("data-rr-is-password", "true"), !iw(pK, aK))
                if (XK.attributes[aK] = ww(this.doc, pK, bK(aK), AK), "style" === aK) {
                  if (!this.unattachedDoc) try {
                    this.unattachedDoc = document.implementation.createHTMLDocument()
                  } catch (wK) {
                    this.unattachedDoc = this.doc
                  }
                  const pK = this.unattachedDoc.createElement("span");
                  KK.oldValue && pK.setAttribute("style", KK.oldValue);
                  for (const KK of Array.from(iK.style)) {
                    const wK = iK.style.getPropertyValue(KK),
                      aK = iK.style.getPropertyPriority(KK);
                    wK !== pK.style.getPropertyValue(KK) || aK !== pK.style.getPropertyPriority(KK) ? XK.styleDiff[KK] = "" === aK ? wK : [wK, aK] : XK._unchangedStyles[KK] = [wK, aK]
                  }
                  for (const KK of Array.from(pK.style)) "" === iK.style.getPropertyValue(KK) && (XK.styleDiff[KK] = !1)
                } else "open" === aK && "DIALOG" === iK.tagName && (iK.matches("dialog:modal") ? XK.attributes.rr_open_mode = "modal" : XK.attributes.rr_open_mode = "non-modal");
              break
            }
            case "childList":
              if (UX(KK.target, this.blockClass, this.blockSelector, !0)) return;
              if ("TEXTAREA" === KK.target.tagName) return void this.genTextAreaValueMutation(KK.target);
              KK.addedNodes.forEach((wK => this.genAdds(wK, KK.target))), KK.removedNodes.forEach((wK => {
                const iK = this.mirror.getId(wK),
                  pK = qK(KK.target) ? this.mirror.getId(wX.host(KK.target)) : this.mirror.getId(KK.target);
                UX(KK.target, this.blockClass, this.blockSelector, !1) || sX(wK, this.mirror, this.slimDOMOptions) || !vX(wK, this.mirror) || (this.addedSet.has(wK) ? (yX(this.addedSet, wK), this.droppedSet.add(wK)) : this.addedSet.has(KK.target) && -1 === iK || jX(KK.target, this.mirror) || (this.movedSet.has(wK) && this.movedMap[ZX(iK, pK)] ? yX(this.movedSet, wK) : (this.removes.push({
                  parentId: pK,
                  id: iK,
                  isShadow: !(!qK(KK.target) || !gK(KK.target)) || void 0
                }), function(KK, wK) {
                  const iK = [KK];
                  for (; iK.length;) {
                    const KK = iK.pop();
                    wK.has(KK) || (wK.add(KK), wX.childNodes(KK).forEach((KK => iK.push(KK))))
                  }
                }(wK, this.removesSubTreeCache))), this.mapRemoves.push(wK))
              }))
          }
        })), AK(this, "genAdds", ((KK, wK) => {
          if (!this.processedNodeManager.inOtherBuffer(KK, this) && !this.addedSet.has(KK) && !this.movedSet.has(KK)) {
            if (this.mirror.hasNode(KK)) {
              if (sX(KK, this.mirror, this.slimDOMOptions)) return;
              this.movedSet.add(KK);
              let iK = null;
              wK && this.mirror.hasNode(wK) && (iK = this.mirror.getId(wK)), iK && -1 !== iK && (this.movedMap[ZX(this.mirror.getId(KK), iK)] = !0)
            } else this.addedSet.add(KK), this.droppedSet.delete(KK);
            UX(KK, this.blockClass, this.blockSelector, !1) || (wX.childNodes(KK).forEach((KK => this.genAdds(KK))), gX(KK) && wX.childNodes(wX.shadowRoot(KK)).forEach((wK => {
              this.processedNodeManager.add(wK, this), this.genAdds(wK, KK)
            })))
          }
        }))
      }
      init(KK) {
        ["mutationCb", "blockClass", "blockSelector", "maskTextClass", "maskTextSelector", "inlineStylesheet", "maskInputOptions", "maskTextFn", "maskInputFn", "keepIframeSrcFn", "recordCanvas", "inlineImages", "slimDOMOptions", "dataURLOptions", "doc", "mirror", "iframeManager", "stylesheetManager", "shadowDomManager", "canvasManager", "processedNodeManager"].forEach((wK => {
          this[wK] = KK[wK]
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

    function yX(KK, wK) {
      KK.delete(wK), wX.childNodes(wK).forEach((wK => yX(KK, wK)))
    }

    function zX(KK, wK) {
      return 0 !== KK.size && SX(KK, wK)
    }

    function SX(KK, wK) {
      if (KK.has(wK)) return !0;
      const iK = wX.parentNode(wK);
      return !!iK && SX(KK, iK)
    }
    let mX;
    const TX = KK => {
        if (!mX) return KK;
        return function() {
          try {
            return KK(...arguments)
          } catch (wK) {
            if (mX && !0 === mX(wK)) return;
            throw wK
          }
        }
      },
      GX = [];

    function EX(KK) {
      try {
        if ("composedPath" in KK) {
          const wK = KK.composedPath();
          if (wK.length) return wK[0]
        } else if ("path" in KK && KK.path.length) return KK.path[0]
      } catch {}
      return KK && KK.target
    }

    function kX(KK, wK) {
      const iK = new xX;
      GX.push(iK), iK.init(KK);
      const [pK, aK] = nA(), AK = new pK(TX(iK.processMutations.bind(iK)));
      return AK.observe(wK, {
        attributes: !0,
        attributeOldValue: !0,
        characterData: !0,
        characterDataOldValue: !0,
        childList: !0,
        subtree: !0
      }), [AK, aK]
    }

    function lX(KK) {
      let {
        mouseInteractionCb: wK,
        doc: iK,
        mirror: pK,
        blockClass: aK,
        blockSelector: AK,
        sampling: XK
      } = KK;
      if (!1 === XK.mouseInteraction) return () => {};
      const VK = !0 === XK.mouseInteraction || void 0 === XK.mouseInteraction ? {} : XK.mouseInteraction,
        rK = [];
      let QK = null;
      return Object.keys(OX).filter((KK => Number.isNaN(Number(KK)) && !KK.endsWith("_Departed") && !1 !== VK[KK])).forEach((KK => {
        let XK = bK(KK);
        const VK = (KK => iK => {
          const XK = EX(iK);
          if (UX(XK, aK, AK, !0)) return;
          let VK = null,
            rK = KK;
          if ("pointerType" in iK) {
            switch (iK.pointerType) {
              case "mouse":
                VK = dX.Mouse;
                break;
              case "touch":
                VK = dX.Touch;
                break;
              case "pen":
                VK = dX.Pen
            }
            VK === dX.Touch ? OX[KK] === OX.MouseDown ? rK = "TouchStart" : OX[KK] === OX.MouseUp && (rK = "TouchEnd") : dX.Pen
          } else tX(iK) && (VK = dX.Touch);
          null !== VK ? (QK = VK, (rK.startsWith("Touch") && VK === dX.Touch || rK.startsWith("Mouse") && VK === dX.Mouse) && (VK = null)) : OX[KK] === OX.Click && (VK = QK, QK = null);
          const WK = tX(iK) ? iK.changedTouches[0] : iK;
          if (!WK) return;
          const UK = pK.getId(XK),
            {
              clientX: vK,
              clientY: sK
            } = WK;
          TX(wK)({
            type: OX[rK],
            id: UK,
            x: vK,
            y: sK,
            ...null !== VK && {
              pointerType: VK
            }
          })
        })(KK);
        if (window.PointerEvent) switch (OX[KK]) {
          case OX.MouseDown:
          case OX.MouseUp:
            XK = XK.replace("mouse", "pointer");
            break;
          case OX.TouchStart:
          case OX.TouchEnd:
            return
        }
        rK.push(iX(XK, VK, iK))
      })), TX((() => {
        rK.forEach((KK => KK()))
      }))
    }

    function nX(KK) {
      let {
        scrollCb: wK,
        doc: iK,
        mirror: pK,
        blockClass: aK,
        blockSelector: AK,
        sampling: XK
      } = KK;
      const VK = TX(AX(TX((KK => {
        const XK = EX(KK);
        if (!XK || UX(XK, aK, AK, !0)) return;
        const VK = pK.getId(XK);
        if (XK === iK && iK.defaultView) {
          const KK = VX(iK.defaultView);
          wK({
            id: VK,
            x: KK.left,
            y: KK.top
          })
        } else wK({
          id: VK,
          x: XK.scrollLeft,
          y: XK.scrollTop
        })
      })), XK.scroll || 100));
      return iX("scroll", VK, iK)
    }
    const BX = ["INPUT", "TEXTAREA", "SELECT"],
      KV = new WeakMap;

    function wV(KK) {
      return function KK(wK, iK) {
        if (AV("CSSGroupingRule") && wK.parentRule instanceof CSSGroupingRule || AV("CSSMediaRule") && wK.parentRule instanceof CSSMediaRule || AV("CSSSupportsRule") && wK.parentRule instanceof CSSSupportsRule || AV("CSSConditionRule") && wK.parentRule instanceof CSSConditionRule) {
          const pK = Array.from(wK.parentRule.cssRules).indexOf(wK);
          return iK.unshift(pK), KK(wK.parentRule, iK)
        }
        if (wK.parentStyleSheet) {
          const KK = Array.from(wK.parentStyleSheet.cssRules).indexOf(wK);
          iK.unshift(KK)
        }
        return iK
      }(KK, [])
    }

    function iV(KK, wK, iK) {
      let pK, aK;
      return KK ? (KK.ownerNode ? pK = wK.getId(KK.ownerNode) : aK = iK.getId(KK), {
        styleId: aK,
        id: pK
      }) : {}
    }

    function pV(KK, wK) {
      let {
        mirror: iK,
        stylesheetManager: pK
      } = KK;
      var aK, AK, XK;
      let VK = null;
      VK = "#document" === wK.nodeName ? iK.getId(wK) : iK.getId(wX.host(wK));
      const rK = "#document" === wK.nodeName ? null == (aK = wK.defaultView) ? void 0 : aK.Document : null == (XK = null == (AK = wK.ownerDocument) ? void 0 : AK.defaultView) ? void 0 : XK.ShadowRoot,
        QK = (null == rK ? void 0 : rK.prototype) ? Object.getOwnPropertyDescriptor(null == rK ? void 0 : rK.prototype, "adoptedStyleSheets") : void 0;
      return null !== VK && -1 !== VK && rK && QK ? (Object.defineProperty(wK, "adoptedStyleSheets", {
        configurable: QK.configurable,
        enumerable: QK.enumerable,
        get() {
          var KK;
          return null == (KK = QK.get) ? void 0 : KK.call(this)
        },
        set(KK) {
          var wK;
          const iK = null == (wK = QK.set) ? void 0 : wK.call(this, KK);
          if (null !== VK && -1 !== VK) try {
            pK.adoptStyleSheets(KK, VK)
          } catch (aK) {}
          return iK
        }
      }), TX((() => {
        Object.defineProperty(wK, "adoptedStyleSheets", {
          configurable: QK.configurable,
          enumerable: QK.enumerable,
          get: QK.get,
          set: QK.set
        })
      }))) : () => {}
    }

    function aV(KK) {
      let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const iK = KK.doc.defaultView;
      if (!iK) return () => {};
      let pK;
      ! function(KK, wK) {
        const {
          mutationCb: iK,
          mousemoveCb: pK,
          mouseInteractionCb: aK,
          scrollCb: AK,
          viewportResizeCb: XK,
          inputCb: VK,
          mediaInteractionCb: rK,
          styleSheetRuleCb: QK,
          styleDeclarationCb: WK,
          canvasMutationCb: UK,
          fontCb: vK,
          selectionCb: sK,
          customElementCb: jK
        } = KK;
        KK.mutationCb = function() {
          wK.mutation && wK.mutation(...arguments), iK(...arguments)
        }, KK.mousemoveCb = function() {
          wK.mousemove && wK.mousemove(...arguments), pK(...arguments)
        }, KK.mouseInteractionCb = function() {
          wK.mouseInteraction && wK.mouseInteraction(...arguments), aK(...arguments)
        }, KK.scrollCb = function() {
          wK.scroll && wK.scroll(...arguments), AK(...arguments)
        }, KK.viewportResizeCb = function() {
          wK.viewportResize && wK.viewportResize(...arguments), XK(...arguments)
        }, KK.inputCb = function() {
          wK.input && wK.input(...arguments), VK(...arguments)
        }, KK.mediaInteractionCb = function() {
          wK.mediaInteaction && wK.mediaInteaction(...arguments), rK(...arguments)
        }, KK.styleSheetRuleCb = function() {
          wK.styleSheetRule && wK.styleSheetRule(...arguments), QK(...arguments)
        }, KK.styleDeclarationCb = function() {
          wK.styleDeclaration && wK.styleDeclaration(...arguments), WK(...arguments)
        }, KK.canvasMutationCb = function() {
          wK.canvasMutation && wK.canvasMutation(...arguments), UK(...arguments)
        }, KK.fontCb = function() {
          wK.font && wK.font(...arguments), vK(...arguments)
        }, KK.selectionCb = function() {
          wK.selection && wK.selection(...arguments), sK(...arguments)
        }, KK.customElementCb = function() {
          wK.customElement && wK.customElement(...arguments), jK(...arguments)
        }
      }(KK, wK);
      let aK = () => {};
      KK.recordDOM && ([pK, aK] = kX(KK, KK.doc));
      const AK = function(KK) {
          let {
            mousemoveCb: wK,
            sampling: iK,
            doc: pK,
            mirror: aK
          } = KK;
          if (!1 === iK.mousemove) return () => {};
          const AK = "number" === typeof iK.mousemove ? iK.mousemove : 50,
            XK = "number" === typeof iK.mousemoveCallback ? iK.mousemoveCallback : 500;
          let VK, rK = [];
          const QK = AX(TX((KK => {
              const iK = Date.now() - VK;
              wK(rK.map((KK => (KK.timeOffset -= iK, KK))), KK), rK = [], VK = null
            })), XK),
            WK = TX(AX(TX((KK => {
              const wK = EX(KK),
                {
                  clientX: iK,
                  clientY: pK
                } = tX(KK) ? KK.changedTouches[0] : KK;
              VK || (VK = BA()), rK.push({
                x: iK,
                y: pK,
                id: aK.getId(wK),
                timeOffset: BA() - VK
              }), QK("undefined" !== typeof DragEvent && KK instanceof DragEvent ? MX.Drag : KK instanceof MouseEvent ? MX.MouseMove : MX.TouchMove)
            })), AK, {
              trailing: !1
            })),
            UK = [iX("mousemove", WK, pK), iX("touchmove", WK, pK), iX("drag", WK, pK)];
          return TX((() => {
            UK.forEach((KK => KK()))
          }))
        }(KK),
        XK = lX(KK),
        VK = nX(KK),
        rK = function(KK, wK) {
          let {
            viewportResizeCb: iK
          } = KK, {
            win: pK
          } = wK, aK = -1, AK = -1;
          return iX("resize", TX(AX(TX((() => {
            const KK = rX(),
              wK = QX();
            aK === KK && AK === wK || (iK({
              width: Number(wK),
              height: Number(KK)
            }), aK = KK, AK = wK)
          })), 200)), pK)
        }(KK, {
          win: iK
        }),
        QK = function(KK) {
          let {
            inputCb: wK,
            doc: iK,
            mirror: pK,
            blockClass: aK,
            blockSelector: AK,
            ignoreClass: XK,
            ignoreSelector: VK,
            maskInputOptions: rK,
            maskInputFn: QK,
            sampling: WK,
            userTriggeredOnInput: UK
          } = KK;

          function vK(KK) {
            let wK = EX(KK);
            const pK = KK.isTrusted,
              WK = wK && wK.tagName;
            if (wK && "OPTION" === WK && (wK = wX.parentElement(wK)), !wK || !WK || BX.indexOf(WK) < 0 || UX(wK, aK, AK, !0)) return;
            if (wK.classList.contains(XK) || VK && wK.matches(VK)) return;
            let vK = wK.value,
              jK = !1;
            const tK = DK(wK) || "";
            "radio" === tK || "checkbox" === tK ? jK = wK.checked : (rK[WK.toLowerCase()] || rK[tK]) && (vK = NK({
              element: wK,
              maskInputOptions: rK,
              tagName: WK,
              type: tK,
              value: vK,
              maskInputFn: QK
            })), sK(wK, UK ? {
              text: vK,
              isChecked: jK,
              userTriggered: pK
            } : {
              text: vK,
              isChecked: jK
            });
            const RK = wK.name;
            "radio" === tK && RK && jK && iK.querySelectorAll(`input[type="radio"][name="${RK}"]`).forEach((KK => {
              if (KK !== wK) {
                const wK = KK.value;
                sK(KK, UK ? {
                  text: wK,
                  isChecked: !jK,
                  userTriggered: !1
                } : {
                  text: wK,
                  isChecked: !jK
                })
              }
            }))
          }

          function sK(KK, iK) {
            const aK = KV.get(KK);
            if (!aK || aK.text !== iK.text || aK.isChecked !== iK.isChecked) {
              KV.set(KK, iK);
              const aK = pK.getId(KK);
              TX(wK)({
                ...iK,
                id: aK
              })
            }
          }
          const jK = ("last" === WK.input ? ["change"] : ["input", "change"]).map((KK => iX(KK, TX(vK), iK))),
            tK = iK.defaultView;
          if (!tK) return () => {
            jK.forEach((KK => KK()))
          };
          const RK = tK.Object.getOwnPropertyDescriptor(tK.HTMLInputElement.prototype, "value"),
            cK = [
              [tK.HTMLInputElement.prototype, "value"],
              [tK.HTMLInputElement.prototype, "checked"],
              [tK.HTMLSelectElement.prototype, "value"],
              [tK.HTMLTextAreaElement.prototype, "value"],
              [tK.HTMLSelectElement.prototype, "selectedIndex"],
              [tK.HTMLOptionElement.prototype, "selected"]
            ];
          return RK && RK.set && jK.push(...cK.map((KK => XX(KK[0], KK[1], {
            set() {
              TX(vK)({
                target: this,
                isTrusted: !1
              })
            }
          }, !1, tK)))), TX((() => {
            jK.forEach((KK => KK()))
          }))
        }(KK),
        WK = function(KK) {
          let {
            mediaInteractionCb: wK,
            blockClass: iK,
            blockSelector: pK,
            mirror: aK,
            sampling: AK,
            doc: XK
          } = KK;
          const VK = TX((KK => AX(TX((AK => {
              const XK = EX(AK);
              if (!XK || UX(XK, iK, pK, !0)) return;
              const {
                currentTime: VK,
                volume: rK,
                muted: QK,
                playbackRate: WK,
                loop: UK
              } = XK;
              wK({
                type: KK,
                id: aK.getId(XK),
                currentTime: VK,
                volume: rK,
                muted: QK,
                playbackRate: WK,
                loop: UK
              })
            })), AK.media || 500))),
            rK = [iX("play", VK(eX.Play), XK), iX("pause", VK(eX.Pause), XK), iX("seeked", VK(eX.Seeked), XK), iX("volumechange", VK(eX.VolumeChange), XK), iX("ratechange", VK(eX.RateChange), XK)];
          return TX((() => {
            rK.forEach((KK => KK()))
          }))
        }(KK);
      let UK = () => {},
        vK = () => {},
        sK = () => {},
        jK = () => {};
      KK.recordDOM && (UK = function(KK, wK) {
        let {
          styleSheetRuleCb: iK,
          mirror: pK,
          stylesheetManager: aK
        } = KK, {
          win: AK
        } = wK;
        if (!AK.CSSStyleSheet || !AK.CSSStyleSheet.prototype) return () => {};
        const XK = AK.CSSStyleSheet.prototype.insertRule;
        AK.CSSStyleSheet.prototype.insertRule = new Proxy(XK, {
          apply: TX(((KK, wK, AK) => {
            const [XK, VK] = AK, {
              id: rK,
              styleId: QK
            } = iV(wK, pK, aK.styleMirror);
            return (rK && -1 !== rK || QK && -1 !== QK) && iK({
              id: rK,
              styleId: QK,
              adds: [{
                rule: XK,
                index: VK
              }]
            }), KK.apply(wK, AK)
          }))
        }), AK.CSSStyleSheet.prototype.addRule = function(KK, wK) {
          let iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.cssRules.length;
          const pK = `${KK} { ${wK} }`;
          return AK.CSSStyleSheet.prototype.insertRule.apply(this, [pK, iK])
        };
        const VK = AK.CSSStyleSheet.prototype.deleteRule;
        let rK, QK;
        AK.CSSStyleSheet.prototype.deleteRule = new Proxy(VK, {
          apply: TX(((KK, wK, AK) => {
            const [XK] = AK, {
              id: VK,
              styleId: rK
            } = iV(wK, pK, aK.styleMirror);
            return (VK && -1 !== VK || rK && -1 !== rK) && iK({
              id: VK,
              styleId: rK,
              removes: [{
                index: XK
              }]
            }), KK.apply(wK, AK)
          }))
        }), AK.CSSStyleSheet.prototype.removeRule = function(KK) {
          return AK.CSSStyleSheet.prototype.deleteRule.apply(this, [KK])
        }, AK.CSSStyleSheet.prototype.replace && (rK = AK.CSSStyleSheet.prototype.replace, AK.CSSStyleSheet.prototype.replace = new Proxy(rK, {
          apply: TX(((KK, wK, AK) => {
            const [XK] = AK, {
              id: VK,
              styleId: rK
            } = iV(wK, pK, aK.styleMirror);
            return (VK && -1 !== VK || rK && -1 !== rK) && iK({
              id: VK,
              styleId: rK,
              replace: XK
            }), KK.apply(wK, AK)
          }))
        })), AK.CSSStyleSheet.prototype.replaceSync && (QK = AK.CSSStyleSheet.prototype.replaceSync, AK.CSSStyleSheet.prototype.replaceSync = new Proxy(QK, {
          apply: TX(((KK, wK, AK) => {
            const [XK] = AK, {
              id: VK,
              styleId: rK
            } = iV(wK, pK, aK.styleMirror);
            return (VK && -1 !== VK || rK && -1 !== rK) && iK({
              id: VK,
              styleId: rK,
              replaceSync: XK
            }), KK.apply(wK, AK)
          }))
        }));
        const WK = {};
        XV("CSSGroupingRule") ? WK.CSSGroupingRule = AK.CSSGroupingRule : (XV("CSSMediaRule") && (WK.CSSMediaRule = AK.CSSMediaRule), XV("CSSConditionRule") && (WK.CSSConditionRule = AK.CSSConditionRule), XV("CSSSupportsRule") && (WK.CSSSupportsRule = AK.CSSSupportsRule));
        const UK = {};
        return Object.entries(WK).forEach((KK => {
          let [wK, AK] = KK;
          UK[wK] = {
            insertRule: AK.prototype.insertRule,
            deleteRule: AK.prototype.deleteRule
          }, AK.prototype.insertRule = new Proxy(UK[wK].insertRule, {
            apply: TX(((KK, wK, AK) => {
              const [XK, VK] = AK, {
                id: rK,
                styleId: QK
              } = iV(wK.parentStyleSheet, pK, aK.styleMirror);
              return (rK && -1 !== rK || QK && -1 !== QK) && iK({
                id: rK,
                styleId: QK,
                adds: [{
                  rule: XK,
                  index: [...wV(wK), VK || 0]
                }]
              }), KK.apply(wK, AK)
            }))
          }), AK.prototype.deleteRule = new Proxy(UK[wK].deleteRule, {
            apply: TX(((KK, wK, AK) => {
              const [XK] = AK, {
                id: VK,
                styleId: rK
              } = iV(wK.parentStyleSheet, pK, aK.styleMirror);
              return (VK && -1 !== VK || rK && -1 !== rK) && iK({
                id: VK,
                styleId: rK,
                removes: [{
                  index: [...wV(wK), XK]
                }]
              }), KK.apply(wK, AK)
            }))
          })
        })), TX((() => {
          AK.CSSStyleSheet.prototype.insertRule = XK, AK.CSSStyleSheet.prototype.deleteRule = VK, rK && (AK.CSSStyleSheet.prototype.replace = rK), QK && (AK.CSSStyleSheet.prototype.replaceSync = QK), Object.entries(WK).forEach((KK => {
            let [wK, iK] = KK;
            iK.prototype.insertRule = UK[wK].insertRule, iK.prototype.deleteRule = UK[wK].deleteRule
          }))
        }))
      }(KK, {
        win: iK
      }), vK = pV(KK, KK.doc), sK = function(KK, wK) {
        let {
          styleDeclarationCb: iK,
          mirror: pK,
          ignoreCSSAttributes: aK,
          stylesheetManager: AK
        } = KK, {
          win: XK
        } = wK;
        const VK = XK.CSSStyleDeclaration.prototype.setProperty;
        XK.CSSStyleDeclaration.prototype.setProperty = new Proxy(VK, {
          apply: TX(((KK, wK, XK) => {
            var rK;
            const [QK, WK, UK] = XK;
            if (aK.has(QK)) return VK.apply(wK, [QK, WK, UK]);
            const {
              id: vK,
              styleId: sK
            } = iV(null == (rK = wK.parentRule) ? void 0 : rK.parentStyleSheet, pK, AK.styleMirror);
            return (vK && -1 !== vK || sK && -1 !== sK) && iK({
              id: vK,
              styleId: sK,
              set: {
                property: QK,
                value: WK,
                priority: UK
              },
              index: wV(wK.parentRule)
            }), KK.apply(wK, XK)
          }))
        });
        const rK = XK.CSSStyleDeclaration.prototype.removeProperty;
        return XK.CSSStyleDeclaration.prototype.removeProperty = new Proxy(rK, {
          apply: TX(((KK, wK, XK) => {
            var VK;
            const [QK] = XK;
            if (aK.has(QK)) return rK.apply(wK, [QK]);
            const {
              id: WK,
              styleId: UK
            } = iV(null == (VK = wK.parentRule) ? void 0 : VK.parentStyleSheet, pK, AK.styleMirror);
            return (WK && -1 !== WK || UK && -1 !== UK) && iK({
              id: WK,
              styleId: UK,
              remove: {
                property: QK
              },
              index: wV(wK.parentRule)
            }), KK.apply(wK, XK)
          }))
        }), TX((() => {
          XK.CSSStyleDeclaration.prototype.setProperty = VK, XK.CSSStyleDeclaration.prototype.removeProperty = rK
        }))
      }(KK, {
        win: iK
      }), KK.collectFonts && (jK = function(KK) {
        let {
          fontCb: wK,
          doc: iK
        } = KK;
        const pK = iK.defaultView;
        if (!pK) return () => {};
        const aK = [],
          AK = new WeakMap,
          XK = pK.FontFace;
        pK.FontFace = function(KK, wK, iK) {
          const pK = new XK(KK, wK, iK);
          return AK.set(pK, {
            family: KK,
            buffer: "string" !== typeof wK,
            descriptors: iK,
            fontSource: "string" === typeof wK ? wK : JSON.stringify(Array.from(new Uint8Array(wK)))
          }), pK
        };
        const VK = KX(iK.fonts, "add", (function(KK) {
          return function(iK) {
            return setTimeout(TX((() => {
              const KK = AK.get(iK);
              KK && (wK(KK), AK.delete(iK))
            })), 0), KK.apply(this, [iK])
          }
        }));
        return aK.push((() => {
          pK.FontFace = XK
        })), aK.push(VK), TX((() => {
          aK.forEach((KK => KK()))
        }))
      }(KK)));
      const tK = function(KK) {
          const {
            doc: wK,
            mirror: iK,
            blockClass: pK,
            blockSelector: aK,
            selectionCb: AK
          } = KK;
          let XK = !0;
          const VK = TX((() => {
            const KK = wK.getSelection();
            if (!KK || XK && (null == KK ? void 0 : KK.isCollapsed)) return;
            XK = KK.isCollapsed || !1;
            const VK = [],
              rK = KK.rangeCount || 0;
            for (let wK = 0; wK < rK; wK++) {
              const AK = KK.getRangeAt(wK),
                {
                  startContainer: XK,
                  startOffset: rK,
                  endContainer: QK,
                  endOffset: WK
                } = AK;
              UX(XK, pK, aK, !0) || UX(QK, pK, aK, !0) || VK.push({
                start: iK.getId(XK),
                startOffset: rK,
                end: iK.getId(QK),
                endOffset: WK
              })
            }
            AK({
              bv: VK
            })
          }));
          return VK(), iX("selectionchange", VK)
        }(KK),
        RK = function(KK) {
          let {
            doc: wK,
            customElementCb: iK
          } = KK;
          const pK = wK.defaultView;
          return pK && pK.customElements ? KX(pK.customElements, "define", (function(KK) {
            return function(wK, pK, aK) {
              try {
                iK({
                  define: {
                    name: wK
                  }
                })
              } catch (AK) {
                console.warn(`Custom element callback failed for ${wK}`)
              }
              return KK.apply(this, [wK, pK, aK])
            }
          })) : () => {}
        }(KK),
        cK = [];
      for (const PK of KK.plugins) cK.push(PK.observer(PK.callback, iK, PK.options));
      return TX((() => {
        GX.forEach((KK => KK.reset())), null == pK || pK.disconnect(), aK(), AK(), XK(), VK(), rK(), QK(), WK(), UK(), vK(), sK(), jK(), tK(), RK(), cK.forEach((KK => KK()))
      }))
    }

    function AV(KK) {
      return "undefined" !== typeof window[KK]
    }

    function XV(KK) {
      return Boolean("undefined" !== typeof window[KK] && window[KK].prototype && "insertRule" in window[KK].prototype && "deleteRule" in window[KK].prototype)
    }
    class VV {
      constructor(KK) {
        AK(this, "iframeIdToRemoteIdMap", new WeakMap), AK(this, "iframeRemoteIdToIdMap", new WeakMap), this.generateIdFn = KK
      }
      getId(KK, wK, iK, pK) {
        const aK = iK || this.getIdToRemoteIdMap(KK),
          AK = pK || this.getRemoteIdToIdMap(KK);
        let XK = aK.get(wK);
        return XK || (XK = this.generateIdFn(), aK.set(wK, XK), AK.set(XK, wK)), XK
      }
      getIds(KK, wK) {
        const iK = this.getIdToRemoteIdMap(KK),
          pK = this.getRemoteIdToIdMap(KK);
        return wK.map((wK => this.getId(KK, wK, iK, pK)))
      }
      getRemoteId(KK, wK, iK) {
        const pK = iK || this.getRemoteIdToIdMap(KK);
        if ("number" !== typeof wK) return wK;
        const aK = pK.get(wK);
        return aK || -1
      }
      getRemoteIds(KK, wK) {
        const iK = this.getRemoteIdToIdMap(KK);
        return wK.map((wK => this.getRemoteId(KK, wK, iK)))
      }
      reset(KK) {
        if (!KK) return this.iframeIdToRemoteIdMap = new WeakMap, void(this.iframeRemoteIdToIdMap = new WeakMap);
        this.iframeIdToRemoteIdMap.delete(KK), this.iframeRemoteIdToIdMap.delete(KK)
      }
      getIdToRemoteIdMap(KK) {
        let wK = this.iframeIdToRemoteIdMap.get(KK);
        return wK || (wK = new Map, this.iframeIdToRemoteIdMap.set(KK, wK)), wK
      }
      getRemoteIdToIdMap(KK) {
        let wK = this.iframeRemoteIdToIdMap.get(KK);
        return wK || (wK = new Map, this.iframeRemoteIdToIdMap.set(KK, wK)), wK
      }
    }
    class rV {
      constructor(KK) {
        AK(this, "iframes", new WeakMap), AK(this, "crossOriginIframeMap", new WeakMap), AK(this, "crossOriginIframeMirror", new VV(mK)), AK(this, "crossOriginIframeStyleMirror"), AK(this, "crossOriginIframeRootIdMap", new WeakMap), AK(this, "mirror"), AK(this, "mutationCb"), AK(this, "wrappedEmit"), AK(this, "loadListener"), AK(this, "stylesheetManager"), AK(this, "recordCrossOriginIframes"), this.mutationCb = KK.mutationCb, this.wrappedEmit = KK.wrappedEmit, this.stylesheetManager = KK.stylesheetManager, this.recordCrossOriginIframes = KK.recordCrossOriginIframes, this.crossOriginIframeStyleMirror = new VV(this.stylesheetManager.styleMirror.generateId.bind(this.stylesheetManager.styleMirror)), this.mirror = KK.mirror, this.recordCrossOriginIframes && window.addEventListener("message", this.handleMessage.bind(this))
      }
      addIframe(KK) {
        this.iframes.set(KK, !0), KK.contentWindow && this.crossOriginIframeMap.set(KK.contentWindow, KK)
      }
      addLoadListener(KK) {
        this.loadListener = KK
      }
      attachIframe(KK, wK) {
        var iK, pK;
        this.mutationCb({
          adds: [{
            parentId: this.mirror.getId(KK),
            nextId: null,
            node: wK
          }],
          removes: [],
          texts: [],
          attributes: [],
          isAttachIframe: !0
        }), this.recordCrossOriginIframes && (null == (iK = KK.contentWindow) || iK.addEventListener("message", this.handleMessage.bind(this))), null == (pK = this.loadListener) || pK.call(this, KK), KK.contentDocument && KK.contentDocument.adoptedStyleSheets && KK.contentDocument.adoptedStyleSheets.length > 0 && this.stylesheetManager.adoptStyleSheets(KK.contentDocument.adoptedStyleSheets, this.mirror.getId(KK.contentDocument))
      }
      handleMessage(KK) {
        const wK = KK;
        if ("rrweb" !== wK.data.type || wK.origin !== wK.data.origin) return;
        if (!KK.source) return;
        const iK = this.crossOriginIframeMap.get(KK.source);
        if (!iK) return;
        const pK = this.transformCrossOriginEvent(iK, wK.data.event);
        pK && this.wrappedEmit(pK, wK.data.isCheckout)
      }
      transformCrossOriginEvent(KK, wK) {
        var iK;
        switch (wK.type) {
          case JX.FullSnapshot: {
            this.crossOriginIframeMirror.reset(KK), this.crossOriginIframeStyleMirror.reset(KK), this.replaceIdOnNode(wK.data.node, KK);
            const iK = wK.data.node.id;
            return this.crossOriginIframeRootIdMap.set(KK, iK), this.patchRootIdOnNode(wK.data.node, iK), {
              timestamp: wK.timestamp,
              type: JX.IncrementalSnapshot,
              data: {
                source: MX.Mutation,
                adds: [{
                  parentId: this.mirror.getId(KK),
                  nextId: null,
                  node: wK.data.node
                }],
                removes: [],
                texts: [],
                attributes: [],
                isAttachIframe: !0
              }
            }
          }
          case JX.Meta:
          case JX.Load:
          case JX.DomContentLoaded:
            return !1;
          case JX.Plugin:
            return wK;
          case JX.Custom:
            return this.replaceIds(wK.data.payload, KK, ["id", "parentId", "previousId", "nextId"]), wK;
          case JX.IncrementalSnapshot:
            switch (wK.data.source) {
              case MX.Mutation:
                return wK.data.adds.forEach((wK => {
                  this.replaceIds(wK, KK, ["parentId", "nextId", "previousId"]), this.replaceIdOnNode(wK.node, KK);
                  const iK = this.crossOriginIframeRootIdMap.get(KK);
                  iK && this.patchRootIdOnNode(wK.node, iK)
                })), wK.data.removes.forEach((wK => {
                  this.replaceIds(wK, KK, ["parentId", "id"])
                })), wK.data.attributes.forEach((wK => {
                  this.replaceIds(wK, KK, ["id"])
                })), wK.data.texts.forEach((wK => {
                  this.replaceIds(wK, KK, ["id"])
                })), wK;
              case MX.Drag:
              case MX.TouchMove:
              case MX.MouseMove:
                return wK.data.positions.forEach((wK => {
                  this.replaceIds(wK, KK, ["id"])
                })), wK;
              case MX.ViewportResize:
                return !1;
              case MX.MediaInteraction:
              case MX.MouseInteraction:
              case MX.Scroll:
              case MX.CanvasMutation:
              case MX.Input:
                return this.replaceIds(wK.data, KK, ["id"]), wK;
              case MX.StyleSheetRule:
              case MX.StyleDeclaration:
                return this.replaceIds(wK.data, KK, ["id"]), this.replaceStyleIds(wK.data, KK, ["styleId"]), wK;
              case MX.Font:
                return wK;
              case MX.Selection:
                return wK.data.bv.forEach((wK => {
                  this.replaceIds(wK, KK, ["start", "end"])
                })), wK;
              case MX.AdoptedStyleSheet:
                return this.replaceIds(wK.data, KK, ["id"]), this.replaceStyleIds(wK.data, KK, ["styleIds"]), null == (iK = wK.data.styles) || iK.forEach((wK => {
                  this.replaceStyleIds(wK, KK, ["styleId"])
                })), wK
            }
        }
        return !1
      }
      replace(KK, wK, iK, pK) {
        for (const aK of pK)(Array.isArray(wK[aK]) || "number" === typeof wK[aK]) && (Array.isArray(wK[aK]) ? wK[aK] = KK.getIds(iK, wK[aK]) : wK[aK] = KK.getId(iK, wK[aK]));
        return wK
      }
      replaceIds(KK, wK, iK) {
        return this.replace(this.crossOriginIframeMirror, KK, wK, iK)
      }
      replaceStyleIds(KK, wK, iK) {
        return this.replace(this.crossOriginIframeStyleMirror, KK, wK, iK)
      }
      replaceIdOnNode(KK, wK) {
        this.replaceIds(KK, wK, ["id", "rootId"]), "childNodes" in KK && KK.childNodes.forEach((KK => {
          this.replaceIdOnNode(KK, wK)
        }))
      }
      patchRootIdOnNode(KK, wK) {
        KK.type === FX.Document || KK.rootId || (KK.rootId = wK), "childNodes" in KK && KK.childNodes.forEach((KK => {
          this.patchRootIdOnNode(KK, wK)
        }))
      }
    }
    class QV {
      constructor(KK) {
        AK(this, "shadowDoms", new WeakSet), AK(this, "mutationCb"), AK(this, "scrollCb"), AK(this, "bypassOptions"), AK(this, "mirror"), AK(this, "restoreHandlers", []), this.mutationCb = KK.mutationCb, this.scrollCb = KK.scrollCb, this.bypassOptions = KK.bypassOptions, this.mirror = KK.mirror, this.init()
      }
      init() {
        this.reset(), this.patchAttachShadow(Element, document)
      }
      addShadowRoot(KK, wK) {
        if (!gK(KK)) return;
        if (this.shadowDoms.has(KK)) return;
        this.shadowDoms.add(KK);
        const [iK] = kX({
          ...this.bypassOptions,
          doc: wK,
          mutationCb: this.mutationCb,
          mirror: this.mirror,
          shadowDomManager: this
        }, KK);
        this.restoreHandlers.push((() => iK.disconnect())), this.restoreHandlers.push(nX({
          ...this.bypassOptions,
          scrollCb: this.scrollCb,
          doc: KK,
          mirror: this.mirror
        })), setTimeout((() => {
          KK.adoptedStyleSheets && KK.adoptedStyleSheets.length > 0 && this.bypassOptions.stylesheetManager.adoptStyleSheets(KK.adoptedStyleSheets, this.mirror.getId(wX.host(KK))), this.restoreHandlers.push(pV({
            mirror: this.mirror,
            stylesheetManager: this.bypassOptions.stylesheetManager
          }, KK))
        }), 0)
      }
      observeAttachShadow(KK) {
        KK.contentWindow && KK.contentDocument && this.patchAttachShadow(KK.contentWindow.Element, KK.contentDocument)
      }
      patchAttachShadow(KK, wK) {
        const iK = this;
        this.restoreHandlers.push(KX(KK.prototype, "attachShadow", (function(KK) {
          return function(pK) {
            const aK = KK.call(this, pK),
              AK = wX.shadowRoot(this);
            return AK && DX(this) && iK.addShadowRoot(AK, wK), aK
          }
        })))
      }
      reset() {
        this.restoreHandlers.forEach((KK => {
          try {
            KK()
          } catch (wK) {}
        })), this.restoreHandlers = [], this.shadowDoms = new WeakSet
      }
    }
    for (var WV = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", UV = "undefined" === typeof Uint8Array ? [] : new Uint8Array(256), vV = 0; vV < 64; vV++) UV[WV.charCodeAt(vV)] = vV;
    const sV = new Map;
    const jV = (KK, wK, iK) => {
      if (!KK || !cV(KK, wK) && "object" !== typeof KK) return;
      const pK = function(KK, wK) {
        let iK = sV.get(KK);
        return iK || (iK = new Map, sV.set(KK, iK)), iK.has(wK) || iK.set(wK, []), iK.get(wK)
      }(iK, KK.constructor.name);
      let aK = pK.indexOf(KK);
      return -1 === aK && (aK = pK.length, pK.push(KK)), aK
    };

    function tV(KK, wK, iK) {
      if (KK instanceof Array) return KK.map((KK => tV(KK, wK, iK)));
      if (null === KK) return KK;
      if (KK instanceof Float32Array || KK instanceof Float64Array || KK instanceof Int32Array || KK instanceof Uint32Array || KK instanceof Uint8Array || KK instanceof Uint16Array || KK instanceof Int16Array || KK instanceof Int8Array || KK instanceof Uint8ClampedArray) {
        return {
          rr_type: KK.constructor.name,
          args: [Object.values(KK)]
        }
      }
      if (KK instanceof ArrayBuffer) {
        return {
          rr_type: KK.constructor.name,
          base64: function(KK) {
            var wK, iK = new Uint8Array(KK),
              pK = iK.length,
              aK = "";
            for (wK = 0; wK < pK; wK += 3) aK += WV[iK[wK] >> 2], aK += WV[(3 & iK[wK]) << 4 | iK[wK + 1] >> 4], aK += WV[(15 & iK[wK + 1]) << 2 | iK[wK + 2] >> 6], aK += WV[63 & iK[wK + 2]];
            return pK % 3 === 2 ? aK = aK.substring(0, aK.length - 1) + "=" : pK % 3 === 1 && (aK = aK.substring(0, aK.length - 2) + "=="), aK
          }(KK)
        }
      }
      if (KK instanceof DataView) {
        return {
          rr_type: KK.constructor.name,
          args: [tV(KK.buffer, wK, iK), KK.byteOffset, KK.byteLength]
        }
      }
      if (KK instanceof HTMLImageElement) {
        const wK = KK.constructor.name,
          {
            src: iK
          } = KK;
        return {
          rr_type: wK,
          src: iK
        }
      }
      if (KK instanceof HTMLCanvasElement) {
        return {
          rr_type: "HTMLImageElement",
          src: KK.toDataURL()
        }
      }
      if (KK instanceof ImageData) {
        return {
          rr_type: KK.constructor.name,
          args: [tV(KK.data, wK, iK), KK.width, KK.height]
        }
      }
      if (cV(KK, wK) || "object" === typeof KK) {
        return {
          rr_type: KK.constructor.name,
          index: jV(KK, wK, iK)
        }
      }
      return KK
    }
    const RV = (KK, wK, iK) => KK.map((KK => tV(KK, wK, iK))),
      cV = (KK, wK) => {
        const iK = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject", "WebGLVertexArrayObjectOES"].filter((KK => "function" === typeof wK[KK]));
        return Boolean(iK.find((iK => KK instanceof wK[iK])))
      };

    function PV(KK, wK, iK, pK) {
      const aK = [];
      try {
        const AK = KX(KK.HTMLCanvasElement.prototype, "getContext", (function(KK) {
          return function(aK) {
            for (var AK = arguments.length, XK = new Array(AK > 1 ? AK - 1 : 0), VK = 1; VK < AK; VK++) XK[VK - 1] = arguments[VK];
            if (!UX(this, wK, iK, !0)) {
              const KK = function(KK) {
                return "experimental-webgl" === KK ? "webgl" : KK
              }(aK);
              if ("__context" in this || (this.__context = KK), pK && ["webgl", "webgl2"].includes(KK))
                if (XK[0] && "object" === typeof XK[0]) {
                  const KK = XK[0];
                  KK.preserveDrawingBuffer || (KK.preserveDrawingBuffer = !0)
                } else XK.splice(0, 1, {
                  preserveDrawingBuffer: !0
                })
            }
            return KK.apply(this, [aK, ...XK])
          }
        }));
        aK.push(AK)
      } catch {
        console.error("failed to patch HTMLCanvasElement.prototype.getContext")
      }
      return () => {
        aK.forEach((KK => KK()))
      }
    }

    function uV(KK, wK, iK, pK, aK, AK) {
      const XK = [],
        VK = Object.getOwnPropertyNames(KK);
      for (const rK of VK)
        if (!["isContextLost", "canvas", "drawingBufferWidth", "drawingBufferHeight"].includes(rK)) try {
          if ("function" !== typeof KK[rK]) continue;
          const VK = KX(KK, rK, (function(KK) {
            return function() {
              for (var XK = arguments.length, VK = new Array(XK), QK = 0; QK < XK; QK++) VK[QK] = arguments[QK];
              const WK = KK.apply(this, VK);
              if (jV(WK, AK, this), "tagName" in this.canvas && !UX(this.canvas, pK, aK, !0)) {
                const KK = RV(VK, AK, this),
                  pK = {
                    type: wK,
                    property: rK,
                    args: KK
                  };
                iK(this.canvas, pK)
              }
              return WK
            }
          }));
          XK.push(VK)
        } catch {
          const pK = XX(KK, rK, {
            set(KK) {
              iK(this.canvas, {
                type: wK,
                property: rK,
                args: [KK],
                setter: !0
              })
            }
          });
          XK.push(pK)
        }
      return XK
    }
    const YV = '(function() {\n  "use strict";\n  var chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";\n  var lookup = typeof Uint8Array === "undefined" ? [] : new Uint8Array(256);\n  for (var i = 0; i < chars.length; i++) {\n    lookup[chars.charCodeAt(i)] = i;\n  }\n  var encode = function(arraybuffer) {\n    var bytes = new Uint8Array(arraybuffer), i2, len = bytes.length, base64 = "";\n    for (i2 = 0; i2 < len; i2 += 3) {\n      base64 += chars[bytes[i2] >> 2];\n      base64 += chars[(bytes[i2] & 3) << 4 | bytes[i2 + 1] >> 4];\n      base64 += chars[(bytes[i2 + 1] & 15) << 2 | bytes[i2 + 2] >> 6];\n      base64 += chars[bytes[i2 + 2] & 63];\n    }\n    if (len % 3 === 2) {\n      base64 = base64.substring(0, base64.length - 1) + "=";\n    } else if (len % 3 === 1) {\n      base64 = base64.substring(0, base64.length - 2) + "==";\n    }\n    return base64;\n  };\n  const lastBlobMap = /* @__PURE__ */ new Map();\n  const transparentBlobMap = /* @__PURE__ */ new Map();\n  async function getTransparentBlobFor(width, height, dataURLOptions) {\n    const id = `${width}-${height}`;\n    if ("OffscreenCanvas" in globalThis) {\n      if (transparentBlobMap.has(id)) return transparentBlobMap.get(id);\n      const offscreen = new OffscreenCanvas(width, height);\n      offscreen.getContext("2d");\n      const blob = await offscreen.convertToBlob(dataURLOptions);\n      const arrayBuffer = await blob.arrayBuffer();\n      const base64 = encode(arrayBuffer);\n      transparentBlobMap.set(id, base64);\n      return base64;\n    } else {\n      return "";\n    }\n  }\n  const worker = self;\n  worker.onmessage = async function(e) {\n    if ("OffscreenCanvas" in globalThis) {\n      const { id, bitmap, width, height, dataURLOptions } = e.data;\n      const transparentBase64 = getTransparentBlobFor(\n        width,\n        height,\n        dataURLOptions\n      );\n      const offscreen = new OffscreenCanvas(width, height);\n      const ctx = offscreen.getContext("2d");\n      ctx.drawImage(bitmap, 0, 0);\n      bitmap.close();\n      const blob = await offscreen.convertToBlob(dataURLOptions);\n      const type = blob.type;\n      const arrayBuffer = await blob.arrayBuffer();\n      const base64 = encode(arrayBuffer);\n      if (!lastBlobMap.has(id) && await transparentBase64 === base64) {\n        lastBlobMap.set(id, base64);\n        return worker.postMessage({ id });\n      }\n      if (lastBlobMap.get(id) === base64) return worker.postMessage({ id });\n      worker.postMessage({\n        id,\n        type,\n        base64,\n        width,\n        height\n      });\n      lastBlobMap.set(id, base64);\n    } else {\n      return worker.postMessage({ id: e.data.id });\n    }\n  };\n})();\n//# sourceMappingURL=image-bitmap-data-url-worker-IJpC7g_b.js.map\n',
      qV = "undefined" !== typeof self && self.Blob && new Blob([YV], {
        type: "text/javascript;charset=utf-8"
      });

    function gV(KK) {
      let wK;
      try {
        if (wK = qV && (self.URL || self.webkitURL).createObjectURL(qV), !wK) throw "";
        const iK = new Worker(wK, {
          name: null == KK ? void 0 : KK.name
        });
        return iK.addEventListener("error", (() => {
          (self.URL || self.webkitURL).revokeObjectURL(wK)
        })), iK
      } catch (iK) {
        return new Worker("data:text/javascript;charset=utf-8," + encodeURIComponent(YV), {
          name: null == KK ? void 0 : KK.name
        })
      } finally {
        wK && (self.URL || self.webkitURL).revokeObjectURL(wK)
      }
    }
    class IV {
      constructor(KK) {
        AK(this, "pendingCanvasMutations", new Map), AK(this, "rafStamps", {
          latestId: 0,
          invokeId: null
        }), AK(this, "mirror"), AK(this, "mutationCb"), AK(this, "resetObservers"), AK(this, "frozen", !1), AK(this, "locked", !1), AK(this, "processMutation", ((KK, wK) => {
          !(this.rafStamps.invokeId && this.rafStamps.latestId !== this.rafStamps.invokeId) && this.rafStamps.invokeId || (this.rafStamps.invokeId = this.rafStamps.latestId), this.pendingCanvasMutations.has(KK) || this.pendingCanvasMutations.set(KK, []), this.pendingCanvasMutations.get(KK).push(wK)
        }));
        const {
          sampling: wK = "all",
          win: iK,
          blockClass: pK,
          blockSelector: aK,
          recordCanvas: XK,
          dataURLOptions: VK
        } = KK;
        this.mutationCb = KK.mutationCb, this.mirror = KK.mirror, XK && "all" === wK && this.initCanvasMutationObserver(iK, pK, aK), XK && "number" === typeof wK && this.initCanvasFPSObserver(wK, iK, pK, aK, {
          dataURLOptions: VK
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
      initCanvasFPSObserver(KK, wK, iK, pK, aK) {
        const AK = PV(wK, iK, pK, !0),
          XK = new Map,
          VK = new gV;
        VK.onmessage = KK => {
          const {
            id: wK
          } = KK.data;
          if (XK.set(wK, !1), !("base64" in KK.data)) return;
          const {
            base64: iK,
            type: pK,
            width: aK,
            height: AK
          } = KK.data;
          this.mutationCb({
            id: wK,
            type: fX["2D"],
            commands: [{
              property: "clearRect",
              args: [0, 0, aK, AK]
            }, {
              property: "drawImage",
              args: [{
                rr_type: "ImageBitmap",
                args: [{
                  rr_type: "Blob",
                  data: [{
                    rr_type: "ArrayBuffer",
                    base64: iK
                  }],
                  type: pK
                }]
              }, 0, 0]
            }]
          })
        };
        const rK = 1e3 / KK;
        let QK, WK = 0;
        const UK = KK => {
          WK && KK - WK < rK || (WK = KK, (() => {
            const KK = [];
            return wK.document.querySelectorAll("canvas").forEach((wK => {
              UX(wK, iK, pK, !0) || KK.push(wK)
            })), KK
          })().forEach((async KK => {
            var wK;
            const iK = this.mirror.getId(KK);
            if (XK.get(iK)) return;
            if (0 === KK.width || 0 === KK.height) return;
            if (XK.set(iK, !0), ["webgl", "webgl2"].includes(KK.__context)) {
              const iK = KK.getContext(KK.__context);
              !1 === (null == (wK = null == iK ? void 0 : iK.getContextAttributes()) ? void 0 : wK.preserveDrawingBuffer) && iK.clear(iK.COLOR_BUFFER_BIT)
            }
            const pK = await createImageBitmap(KK);
            VK.postMessage({
              id: iK,
              bitmap: pK,
              width: KK.width,
              height: KK.height,
              dataURLOptions: aK.dataURLOptions
            }, [pK])
          }))), QK = requestAnimationFrame(UK)
        };
        QK = requestAnimationFrame(UK), this.resetObservers = () => {
          AK(), cancelAnimationFrame(QK)
        }
      }
      initCanvasMutationObserver(KK, wK, iK) {
        this.startRAFTimestamping(), this.startPendingCanvasMutationFlusher();
        const pK = PV(KK, wK, iK, !1),
          aK = function(KK, wK, iK, pK) {
            const aK = [],
              AK = Object.getOwnPropertyNames(wK.CanvasRenderingContext2D.prototype);
            for (const XK of AK) try {
              if ("function" !== typeof wK.CanvasRenderingContext2D.prototype[XK]) continue;
              const AK = KX(wK.CanvasRenderingContext2D.prototype, XK, (function(aK) {
                return function() {
                  for (var AK = arguments.length, VK = new Array(AK), rK = 0; rK < AK; rK++) VK[rK] = arguments[rK];
                  return UX(this.canvas, iK, pK, !0) || setTimeout((() => {
                    const iK = RV(VK, wK, this);
                    KK(this.canvas, {
                      type: fX["2D"],
                      property: XK,
                      args: iK
                    })
                  }), 0), aK.apply(this, VK)
                }
              }));
              aK.push(AK)
            } catch {
              const iK = XX(wK.CanvasRenderingContext2D.prototype, XK, {
                set(wK) {
                  KK(this.canvas, {
                    type: fX["2D"],
                    property: XK,
                    args: [wK],
                    setter: !0
                  })
                }
              });
              aK.push(iK)
            }
            return () => {
              aK.forEach((KK => KK()))
            }
          }(this.processMutation.bind(this), KK, wK, iK),
          AK = function(KK, wK, iK, pK) {
            const aK = [];
            return "undefined" !== typeof wK.WebGLRenderingContext && aK.push(...uV(wK.WebGLRenderingContext.prototype, fX.WebGL, KK, iK, pK, wK)), "undefined" !== typeof wK.WebGL2RenderingContext && aK.push(...uV(wK.WebGL2RenderingContext.prototype, fX.WebGL2, KK, iK, pK, wK)), () => {
              aK.forEach((KK => KK()))
            }
          }(this.processMutation.bind(this), KK, wK, iK);
        this.resetObservers = () => {
          pK(), aK(), AK()
        }
      }
      startPendingCanvasMutationFlusher() {
        requestAnimationFrame((() => this.flushPendingCanvasMutations()))
      }
      startRAFTimestamping() {
        const KK = wK => {
          this.rafStamps.latestId = wK, requestAnimationFrame(KK)
        };
        requestAnimationFrame(KK)
      }
      flushPendingCanvasMutations() {
        this.pendingCanvasMutations.forEach(((KK, wK) => {
          const iK = this.mirror.getId(wK);
          this.flushPendingCanvasMutationFor(wK, iK)
        })), requestAnimationFrame((() => this.flushPendingCanvasMutations()))
      }
      flushPendingCanvasMutationFor(KK, wK) {
        if (this.frozen || this.locked) return;
        const iK = this.pendingCanvasMutations.get(KK);
        if (!iK || -1 === wK) return;
        const pK = iK.map((KK => {
            const {
              type: wK,
              ...iK
            } = KK;
            return iK
          })),
          {
            type: aK
          } = iK[0];
        this.mutationCb({
          id: wK,
          type: aK,
          commands: pK
        }), this.pendingCanvasMutations.delete(KK)
      }
    }
    class LV {
      constructor(KK) {
        AK(this, "trackedLinkElements", new WeakSet), AK(this, "mutationCb"), AK(this, "adoptedStyleSheetCb"), AK(this, "styleMirror", new hX), this.mutationCb = KK.mutationCb, this.adoptedStyleSheetCb = KK.adoptedStyleSheetCb
      }
      attachLinkElement(KK, wK) {
        "_cssText" in wK.attributes && this.mutationCb({
          adds: [],
          removes: [],
          texts: [],
          attributes: [{
            id: wK.id,
            attributes: wK.attributes
          }]
        }), this.trackLinkElement(KK)
      }
      trackLinkElement(KK) {
        this.trackedLinkElements.has(KK) || (this.trackedLinkElements.add(KK), this.trackStylesheetInLinkElement(KK))
      }
      adoptStyleSheets(KK, wK) {
        if (0 === KK.length) return;
        const iK = {
            id: wK,
            styleIds: []
          },
          pK = [];
        for (const aK of KK) {
          let KK;
          this.styleMirror.has(aK) ? KK = this.styleMirror.getId(aK) : (KK = this.styleMirror.add(aK), pK.push({
            styleId: KK,
            rules: Array.from(aK.rules || CSSRule, ((KK, wK) => ({
              rule: LK(KK, aK.href),
              index: wK
            })))
          })), iK.styleIds.push(KK)
        }
        pK.length > 0 && (iK.styles = pK), this.adoptedStyleSheetCb(iK)
      }
      reset() {
        this.styleMirror.reset(), this.trackedLinkElements = new WeakSet
      }
      trackStylesheetInLinkElement(KK) {}
    }
    class HV {
      constructor() {
        AK(this, "nodeMap", new WeakMap), AK(this, "active", !1)
      }
      inOtherBuffer(KK, wK) {
        const iK = this.nodeMap.get(KK);
        return iK && Array.from(iK).some((KK => KK !== wK))
      }
      add(KK, wK) {
        this.active || (this.active = !0, requestAnimationFrame((() => {
          this.nodeMap = new WeakMap, this.active = !1
        }))), this.nodeMap.set(KK, (this.nodeMap.get(KK) || new Set).add(wK))
      }
      destroy() {}
    }
    let hV, NV, bV, CV = !1;
    try {
      if (2 !== Array.from([1], (KK => 2 * KK))[0]) {
        const KK = document.createElement("iframe");
        document.body.appendChild(KK), Array.from = (null == (pK = KK.contentWindow) ? void 0 : pK.Array.from) || Array.from, document.body.removeChild(KK)
      }
    } catch (tr) {
      console.debug("Unable to override Array.from", tr)
    }
    const DV = hK();

    function JV() {
      let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const {
        emit: wK,
        checkoutEveryNms: iK,
        checkoutEveryNth: pK,
        blockClass: aK = "rr-block",
        blockSelector: AK = null,
        ignoreClass: XK = "rr-ignore",
        ignoreSelector: VK = null,
        maskTextClass: rK = "rr-mask",
        maskTextSelector: QK = null,
        inlineStylesheet: WK = !0,
        maskAllInputs: UK,
        maskInputOptions: vK,
        slimDOMOptions: sK,
        maskInputFn: jK,
        maskTextFn: tK,
        hooks: RK,
        packFn: cK,
        sampling: PK = {},
        dataURLOptions: uK = {},
        mousemoveWait: YK,
        recordDOM: qK = !0,
        recordCanvas: gK = !1,
        recordCrossOriginIframes: IK = !1,
        recordAfter: LK = ("DOMContentLoaded" === KK.recordAfter ? KK.recordAfter : "load"),
        userTriggeredOnInput: hK = !1,
        collectFonts: NK = !1,
        inlineImages: bK = !1,
        plugins: CK,
        keepIframeSrcFn: DK = () => !1,
        ignoreCSSAttributes: JK = new Set([]),
        errorHandler: MK
      } = KK;
      mX = MK;
      const OK = !IK || window.parent === window;
      let dK = !1;
      if (!OK) try {
        window.parent.document && (dK = !1)
      } catch (EK) {
        dK = !0
      }
      if (OK && !wK) throw new Error("emit function is required");
      if (!OK && !dK) return () => {};
      void 0 !== YK && void 0 === PK.mousemove && (PK.mousemove = YK), DV.reset();
      const fK = !0 === UK ? {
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
        } : void 0 !== vK ? vK : {
          password: !0
        },
        eK = Vw(sK);
      let oK;
      RX();
      let FK = 0;
      const ZK = KK => {
        for (const wK of CK || []) wK.eventProcessor && (KK = wK.eventProcessor(KK));
        return cK && !dK && (KK = cK(KK)), KK
      };
      hV = (KK, aK) => {
        var AK;
        const XK = KK;
        if (XK.timestamp = BA(), !(null == (AK = GX[0]) ? void 0 : AK.isFrozen()) || XK.type === JX.FullSnapshot || XK.type === JX.IncrementalSnapshot && XK.data.source === MX.Mutation || GX.forEach((KK => KK.unfreeze())), OK) null == wK || wK(ZK(XK), aK);
        else if (dK) {
          const KK = {
            type: "rrweb",
            event: ZK(XK),
            origin: window.location.origin,
            isCheckout: aK
          };
          window.parent.postMessage(KK, "*")
        }
        if (XK.type === JX.FullSnapshot) oK = XK, FK = 0;
        else if (XK.type === JX.IncrementalSnapshot) {
          if (XK.data.source === MX.Mutation && XK.data.isAttachIframe) return;
          FK++;
          const KK = pK && FK >= pK,
            wK = iK && XK.timestamp - oK.timestamp > iK;
          (KK || wK) && NV(!0)
        }
      };
      const xK = KK => {
          hV({
            type: JX.IncrementalSnapshot,
            data: {
              source: MX.Mutation,
              ...KK
            }
          })
        },
        yK = KK => hV({
          type: JX.IncrementalSnapshot,
          data: {
            source: MX.Scroll,
            ...KK
          }
        }),
        zK = KK => hV({
          type: JX.IncrementalSnapshot,
          data: {
            source: MX.CanvasMutation,
            ...KK
          }
        }),
        SK = new LV({
          mutationCb: xK,
          adoptedStyleSheetCb: KK => hV({
            type: JX.IncrementalSnapshot,
            data: {
              source: MX.AdoptedStyleSheet,
              ...KK
            }
          })
        }),
        mK = new rV({
          mirror: DV,
          mutationCb: xK,
          stylesheetManager: SK,
          recordCrossOriginIframes: IK,
          wrappedEmit: hV
        });
      for (const HK of CK || []) HK.getMirror && HK.getMirror({
        nodeMirror: DV,
        crossOriginIframeMirror: mK.crossOriginIframeMirror,
        crossOriginIframeStyleMirror: mK.crossOriginIframeStyleMirror
      });
      const TK = new HV;
      bV = new IV({
        recordCanvas: gK,
        mutationCb: zK,
        win: window,
        blockClass: aK,
        blockSelector: AK,
        mirror: DV,
        sampling: PK.canvas,
        dataURLOptions: uK
      });
      const GK = new QV({
        mutationCb: xK,
        scrollCb: yK,
        bypassOptions: {
          blockClass: aK,
          blockSelector: AK,
          maskTextClass: rK,
          maskTextSelector: QK,
          inlineStylesheet: WK,
          maskInputOptions: fK,
          dataURLOptions: uK,
          maskTextFn: tK,
          maskInputFn: jK,
          recordCanvas: gK,
          inlineImages: bK,
          sampling: PK,
          slimDOMOptions: eK,
          iframeManager: mK,
          stylesheetManager: SK,
          canvasManager: bV,
          keepIframeSrcFn: DK,
          processedNodeManager: TK
        },
        mirror: DV
      });
      NV = function() {
        let KK = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (!qK) return;
        hV({
          type: JX.Meta,
          data: {
            href: window.location.href,
            width: QX(),
            height: rX()
          }
        }, KK), SK.reset(), GK.init(), GX.forEach((KK => KK.lock()));
        const wK = function(KK, wK) {
          const {
            mirror: iK = new HK,
            blockClass: pK = "rr-block",
            blockSelector: aK = null,
            maskTextClass: AK = "rr-mask",
            maskTextSelector: XK = null,
            inlineStylesheet: VK = !0,
            inlineImages: rK = !1,
            recordCanvas: QK = !1,
            maskAllInputs: WK = !1,
            maskTextFn: UK,
            maskInputFn: vK,
            slimDOM: sK = !1,
            dataURLOptions: jK,
            preserveWhiteSpace: tK,
            onSerialize: RK,
            onIframeLoad: cK,
            iframeLoadTimeout: PK,
            onStylesheetLoad: uK,
            stylesheetLoadTimeout: YK,
            keepIframeSrcFn: qK = () => !1
          } = wK;
          return rw(KK, {
            doc: KK,
            mirror: iK,
            blockClass: pK,
            blockSelector: aK,
            maskTextClass: AK,
            maskTextSelector: XK,
            skipChild: !1,
            inlineStylesheet: VK,
            maskInputOptions: !0 === WK ? {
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
            } : !1 === WK ? {
              password: !0
            } : WK,
            maskTextFn: UK,
            maskInputFn: vK,
            slimDOMOptions: Vw(sK),
            dataURLOptions: jK,
            inlineImages: rK,
            recordCanvas: QK,
            preserveWhiteSpace: tK,
            onSerialize: RK,
            onIframeLoad: cK,
            iframeLoadTimeout: PK,
            onStylesheetLoad: uK,
            stylesheetLoadTimeout: YK,
            keepIframeSrcFn: qK,
            newlyAddedElement: !1
          })
        }(document, {
          mirror: DV,
          blockClass: aK,
          blockSelector: AK,
          maskTextClass: rK,
          maskTextSelector: QK,
          inlineStylesheet: WK,
          maskAllInputs: fK,
          maskTextFn: tK,
          maskInputFn: jK,
          slimDOM: eK,
          dataURLOptions: uK,
          recordCanvas: gK,
          inlineImages: bK,
          onSerialize: KK => {
            uX(KK, DV) && mK.addIframe(KK), YX(KK, DV) && SK.trackLinkElement(KK), gX(KK) && GK.addShadowRoot(wX.shadowRoot(KK), document)
          },
          onIframeLoad: (KK, wK) => {
            mK.attachIframe(KK, wK), GK.observeAttachShadow(KK)
          },
          onStylesheetLoad: (KK, wK) => {
            SK.attachLinkElement(KK, wK)
          },
          keepIframeSrcFn: DK
        });
        if (!wK) return console.warn("Failed to snapshot the document");
        hV({
          type: JX.FullSnapshot,
          data: {
            node: wK,
            initialOffset: VX(window)
          }
        }, KK), GX.forEach((KK => KK.unlock())), document.adoptedStyleSheets && document.adoptedStyleSheets.length > 0 && SK.adoptStyleSheets(document.adoptedStyleSheets, DV.getId(document))
      };
      try {
        const KK = [],
          wK = KK => {
            var wK;
            return TX(aV)({
              mutationCb: xK,
              mousemoveCb: (KK, wK) => hV({
                type: JX.IncrementalSnapshot,
                data: {
                  source: wK,
                  positions: KK
                }
              }),
              mouseInteractionCb: KK => hV({
                type: JX.IncrementalSnapshot,
                data: {
                  source: MX.MouseInteraction,
                  ...KK
                }
              }),
              scrollCb: yK,
              viewportResizeCb: KK => hV({
                type: JX.IncrementalSnapshot,
                data: {
                  source: MX.ViewportResize,
                  ...KK
                }
              }),
              inputCb: KK => hV({
                type: JX.IncrementalSnapshot,
                data: {
                  source: MX.Input,
                  ...KK
                }
              }),
              mediaInteractionCb: KK => hV({
                type: JX.IncrementalSnapshot,
                data: {
                  source: MX.MediaInteraction,
                  ...KK
                }
              }),
              styleSheetRuleCb: KK => hV({
                type: JX.IncrementalSnapshot,
                data: {
                  source: MX.StyleSheetRule,
                  ...KK
                }
              }),
              styleDeclarationCb: KK => hV({
                type: JX.IncrementalSnapshot,
                data: {
                  source: MX.StyleDeclaration,
                  ...KK
                }
              }),
              canvasMutationCb: zK,
              fontCb: KK => hV({
                type: JX.IncrementalSnapshot,
                data: {
                  source: MX.Font,
                  ...KK
                }
              }),
              selectionCb: KK => {
                hV({
                  type: JX.IncrementalSnapshot,
                  data: {
                    source: MX.Selection,
                    ...KK
                  }
                })
              },
              customElementCb: KK => {
                hV({
                  type: JX.IncrementalSnapshot,
                  data: {
                    source: MX.CustomElement,
                    ...KK
                  }
                })
              },
              blockClass: aK,
              ignoreClass: XK,
              ignoreSelector: VK,
              maskTextClass: rK,
              maskTextSelector: QK,
              maskInputOptions: fK,
              inlineStylesheet: WK,
              sampling: PK,
              recordDOM: qK,
              recordCanvas: gK,
              inlineImages: bK,
              userTriggeredOnInput: hK,
              collectFonts: NK,
              doc: KK,
              maskInputFn: jK,
              maskTextFn: tK,
              keepIframeSrcFn: DK,
              blockSelector: AK,
              slimDOMOptions: eK,
              dataURLOptions: uK,
              mirror: DV,
              iframeManager: mK,
              stylesheetManager: SK,
              shadowDomManager: GK,
              processedNodeManager: TK,
              canvasManager: bV,
              ignoreCSSAttributes: JK,
              plugins: (null == (wK = null == CK ? void 0 : CK.filter((KK => KK.observer))) ? void 0 : wK.map((KK => ({
                observer: KK.observer,
                options: KK.options,
                callback: wK => hV({
                  type: JX.Plugin,
                  data: {
                    plugin: KK.name,
                    payload: wK
                  }
                })
              })))) || []
            }, RK)
          };
        mK.addLoadListener((iK => {
          try {
            KK.push(wK(iK.contentDocument))
          } catch (pK) {
            console.warn(pK)
          }
        }));
        const iK = () => {
          NV(), KK.push(wK(document)), CV = !0
        };
        return ["interactive", "complete"].includes(document.readyState) ? iK() : (KK.push(iX("DOMContentLoaded", (() => {
          hV({
            type: JX.DomContentLoaded,
            data: {}
          }), "DOMContentLoaded" === LK && iK()
        }))), KK.push(iX("load", (() => {
          hV({
            type: JX.Load,
            data: {}
          }), "load" === LK && iK()
        }), window))), () => {
          KK.forEach((KK => {
            try {
              KK()
            } catch (wK) {
              String(wK).toLowerCase().includes("cross-origin") || console.warn(wK)
            }
          })), TK.destroy(), CV = !1, mX = void 0
        }
      } catch (kK) {
        console.warn(kK)
      }
    }

    function MV() {
      let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window,
        wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : document;
      if ("scrollBehavior" in wK.documentElement.style && !0 !== KK.__forceSmoothScrollPolyfill__) return;
      const iK = KK.HTMLElement || KK.Element,
        pK = {
          scroll: KK.scroll || KK.scrollTo,
          scrollBy: KK.scrollBy,
          elementScroll: iK.prototype.scroll || VK,
          scrollIntoView: iK.prototype.scrollIntoView
        },
        aK = KK.performance && KK.performance.now ? KK.performance.now.bind(KK.performance) : Date.now;
      const AK = (XK = KK.navigator.userAgent, new RegExp(["MSIE ", "Trident/", "Edge/"].join("|")).test(XK) ? 1 : 0);
      var XK;

      function VK(KK, wK) {
        this.scrollLeft = KK, this.scrollTop = wK
      }

      function rK(KK) {
        if (null === KK || "object" !== typeof KK || void 0 === KK.behavior || "auto" === KK.behavior || "instant" === KK.behavior) return !0;
        if ("object" === typeof KK && "smooth" === KK.behavior) return !1;
        throw new TypeError("behavior member of ScrollOptions " + KK.behavior + " is not a valid value for enumeration ScrollBehavior.")
      }

      function QK(KK, wK) {
        return "Y" === wK ? KK.clientHeight + AK < KK.scrollHeight : "X" === wK ? KK.clientWidth + AK < KK.scrollWidth : void 0
      }

      function WK(wK, iK) {
        const pK = KK.getComputedStyle(wK, null)["overflow" + iK];
        return "auto" === pK || "scroll" === pK
      }

      function UK(KK) {
        const wK = QK(KK, "Y") && WK(KK, "Y"),
          iK = QK(KK, "X") && WK(KK, "X");
        return wK || iK
      }

      function vK(wK) {
        let iK, pK, AK, XK = (aK() - wK.startTime) / 468;
        var VK;
        XK = XK > 1 ? 1 : XK, VK = XK, iK = .5 * (1 - Math.cos(Math.PI * VK)), pK = wK.startX + (wK.x - wK.startX) * iK, AK = wK.startY + (wK.y - wK.startY) * iK, wK.method.call(wK.scrollable, pK, AK), pK === wK.x && AK === wK.y || KK.requestAnimationFrame(vK.bind(KK, wK))
      }

      function sK(iK, AK, XK) {
        let rK, QK, WK, UK;
        const sK = aK();
        iK === wK.body ? (rK = KK, QK = KK.scrollX || KK.pageXOffset, WK = KK.scrollY || KK.pageYOffset, UK = pK.scroll) : (rK = iK, QK = iK.scrollLeft, WK = iK.scrollTop, UK = VK), vK({
          scrollable: rK,
          method: UK,
          startTime: sK,
          startX: QK,
          startY: WK,
          x: AK,
          y: XK
        })
      }
      KK.scroll = KK.scrollTo = function() {
        void 0 !== arguments[0] && (!0 !== rK(arguments[0]) ? sK.call(KK, wK.body, void 0 !== arguments[0].left ? ~~arguments[0].left : KK.scrollX || KK.pageXOffset, void 0 !== arguments[0].top ? ~~arguments[0].top : KK.scrollY || KK.pageYOffset) : pK.scroll.call(KK, void 0 !== arguments[0].left ? arguments[0].left : "object" !== typeof arguments[0] ? arguments[0] : KK.scrollX || KK.pageXOffset, void 0 !== arguments[0].top ? arguments[0].top : void 0 !== arguments[1] ? arguments[1] : KK.scrollY || KK.pageYOffset))
      }, KK.scrollBy = function() {
        void 0 !== arguments[0] && (rK(arguments[0]) ? pK.scrollBy.call(KK, void 0 !== arguments[0].left ? arguments[0].left : "object" !== typeof arguments[0] ? arguments[0] : 0, void 0 !== arguments[0].top ? arguments[0].top : void 0 !== arguments[1] ? arguments[1] : 0) : sK.call(KK, wK.body, ~~arguments[0].left + (KK.scrollX || KK.pageXOffset), ~~arguments[0].top + (KK.scrollY || KK.pageYOffset)))
      }, iK.prototype.scroll = iK.prototype.scrollTo = function() {
        if (void 0 === arguments[0]) return;
        if (!0 === rK(arguments[0])) {
          if ("number" === typeof arguments[0] && void 0 === arguments[1]) throw new SyntaxError("Value could not be converted");
          return void pK.elementScroll.call(this, void 0 !== arguments[0].left ? ~~arguments[0].left : "object" !== typeof arguments[0] ? ~~arguments[0] : this.scrollLeft, void 0 !== arguments[0].top ? ~~arguments[0].top : void 0 !== arguments[1] ? ~~arguments[1] : this.scrollTop)
        }
        const KK = arguments[0].left,
          wK = arguments[0].top;
        sK.call(this, this, "undefined" === typeof KK ? this.scrollLeft : ~~KK, "undefined" === typeof wK ? this.scrollTop : ~~wK)
      }, iK.prototype.scrollBy = function() {
        void 0 !== arguments[0] && (!0 !== rK(arguments[0]) ? this.scroll({
          left: ~~arguments[0].left + this.scrollLeft,
          top: ~~arguments[0].top + this.scrollTop,
          behavior: arguments[0].behavior
        }) : pK.elementScroll.call(this, void 0 !== arguments[0].left ? ~~arguments[0].left + this.scrollLeft : ~~arguments[0] + this.scrollLeft, void 0 !== arguments[0].top ? ~~arguments[0].top + this.scrollTop : ~~arguments[1] + this.scrollTop))
      }, iK.prototype.scrollIntoView = function() {
        if (!0 === rK(arguments[0])) return void pK.scrollIntoView.call(this, void 0 === arguments[0] || arguments[0]);
        const iK = function(KK) {
            for (; KK !== wK.body && !1 === UK(KK);) KK = KK.parentNode || KK.host;
            return KK
          }(this),
          aK = iK.getBoundingClientRect(),
          AK = this.getBoundingClientRect();
        iK !== wK.body ? (sK.call(this, iK, iK.scrollLeft + AK.left - aK.left, iK.scrollTop + AK.top - aK.top), "fixed" !== KK.getComputedStyle(iK).position && KK.scrollBy({
          left: aK.left,
          top: aK.top,
          behavior: "smooth"
        })) : KK.scrollBy({
          left: AK.left,
          top: AK.top,
          behavior: "smooth"
        })
      }
    }
    JV.addCustomEvent = (KK, wK) => {
      if (!CV) throw new Error("please add custom event after start recording");
      hV({
        type: JX.Custom,
        data: {
          tag: KK,
          payload: wK
        }
      })
    }, JV.freezePage = () => {
      GX.forEach((KK => KK.freeze()))
    }, JV.takeFullSnapshot = KK => {
      if (!CV) throw new Error("please take full snapshot after start recording");
      NV(KK)
    }, JV.mirror = DV;
    class OV {
      constructor() {
        let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
          wK = arguments.length > 1 ? arguments[1] : void 0;
        AK(this, "timeOffset", 0), AK(this, "speed"), AK(this, "actions"), AK(this, "raf", null), AK(this, "lastTimestamp"), this.actions = KK, this.speed = wK.speed
      }
      addAction(KK) {
        const wK = !0 === this.raf;
        if (!this.actions.length || this.actions[this.actions.length - 1].delay <= KK.delay) this.actions.push(KK);
        else {
          const wK = this.findActionIndex(KK);
          this.actions.splice(wK, 0, KK)
        }
        wK && (this.raf = requestAnimationFrame(this.rafCheck.bind(this)))
      }
      start() {
        this.timeOffset = 0, this.lastTimestamp = performance.now(), this.raf = requestAnimationFrame(this.rafCheck.bind(this))
      }
      updateLiveTime() {
        !0 === this.raf && this.rafCheck()
      }
      rafCheck() {
        const KK = performance.now();
        for (this.timeOffset += (KK - this.lastTimestamp) * this.speed, this.lastTimestamp = KK; this.actions.length;) {
          const KK = this.actions[0];
          if (!(this.timeOffset >= KK.delay)) break;
          this.actions.shift(), KK.doAction()
        }
        this.actions.length > 0 ? this.raf = requestAnimationFrame(this.rafCheck.bind(this)) : this.raf = !0
      }
      clear() {
        this.raf && (!0 !== this.raf && cancelAnimationFrame(this.raf), this.raf = null), this.actions.length = 0
      }
      setSpeed(KK) {
        this.speed = KK
      }
      isActive() {
        return null !== this.raf
      }
      findActionIndex(KK) {
        let wK = 0,
          iK = this.actions.length - 1;
        for (; wK <= iK;) {
          const pK = Math.floor((wK + iK) / 2);
          if (this.actions[pK].delay < KK.delay) wK = pK + 1;
          else {
            if (!(this.actions[pK].delay > KK.delay)) return pK + 1;
            iK = pK - 1
          }
        }
        return wK
      }
    }

    function dV(KK, wK) {
      if (KK.type === JX.IncrementalSnapshot && KK.data.source === MX.MouseMove && KK.data.positions && KK.data.positions.length) {
        const iK = KK.data.positions[0].timeOffset,
          pK = KK.timestamp + iK;
        return KK.delay = pK - wK, pK - wK
      }
      return KK.delay = KK.timestamp - wK, KK.delay
    }

    function fV(KK, wK) {
      var iK = "function" == typeof Symbol && KK[Symbol.iterator];
      if (!iK) return KK;
      var pK, aK, AK = iK.call(KK),
        XK = [];
      try {
        for (;
          (void 0 === wK || wK-- > 0) && !(pK = AK.next()).done;) XK.push(pK.value)
      } catch (VK) {
        aK = {
          error: VK
        }
      } finally {
        try {
          pK && !pK.done && (iK = AK.return) && iK.call(AK)
        } finally {
          if (aK) throw aK.error
        }
      }
      return XK
    }
    var eV, oV;
    (oV = eV || (eV = {}))[oV.NotStarted = 0] = "NotStarted", oV[oV.Running = 1] = "Running", oV[oV.Stopped = 2] = "Stopped";
    var FV = {
      type: "xstate.init"
    };

    function ZV(KK) {
      return void 0 === KK ? [] : [].concat(KK)
    }

    function xV(KK) {
      return {
        type: "xstate.assign",
        assignment: KK
      }
    }

    function yV(KK, wK) {
      return "string" == typeof(KK = "string" == typeof KK && wK && wK[KK] ? wK[KK] : KK) ? {
        type: KK
      } : "function" == typeof KK ? {
        type: KK.name,
        exec: KK
      } : KK
    }

    function zV(KK) {
      return function(wK) {
        return KK === wK
      }
    }

    function SV(KK) {
      return "string" == typeof KK ? {
        type: KK
      } : KK
    }

    function mV(KK, wK) {
      return {
        value: KK,
        context: wK,
        actions: [],
        changed: !1,
        matches: zV(KK)
      }
    }

    function TV(KK, wK, iK) {
      var pK = wK,
        aK = !1;
      return [KK.filter((function(KK) {
        if ("xstate.assign" === KK.type) {
          aK = !0;
          var wK = Object.assign({}, pK);
          return "function" == typeof KK.assignment ? wK = KK.assignment(pK, iK) : Object.keys(KK.assignment).forEach((function(aK) {
            wK[aK] = "function" == typeof KK.assignment[aK] ? KK.assignment[aK](pK, iK) : KK.assignment[aK]
          })), pK = wK, !1
        }
        return !0
      })), pK, aK]
    }

    function GV(KK, wK) {
      void 0 === wK && (wK = {});
      var iK = fV(TV(ZV(KK.states[KK.initial].entry).map((function(KK) {
          return yV(KK, wK.actions)
        })), KK.context, FV), 2),
        pK = iK[0],
        aK = iK[1],
        AK = {
          config: KK,
          _options: wK,
          initialState: {
            value: KK.initial,
            actions: pK,
            context: aK,
            matches: zV(KK.initial)
          },
          transition: function(wK, iK) {
            var pK, aK, XK = "string" == typeof wK ? {
                value: wK,
                context: KK.context
              } : wK,
              VK = XK.value,
              rK = XK.context,
              QK = SV(iK),
              WK = KK.states[VK];
            if (WK.on) {
              var UK = ZV(WK.on[QK.type]);
              try {
                for (var vK = function(KK) {
                    var wK = "function" == typeof Symbol && Symbol.iterator,
                      iK = wK && KK[wK],
                      pK = 0;
                    if (iK) return iK.call(KK);
                    if (KK && "number" == typeof KK.length) return {
                      next: function() {
                        return KK && pK >= KK.length && (KK = void 0), {
                          value: KK && KK[pK++],
                          done: !KK
                        }
                      }
                    };
                    throw new TypeError(wK ? "Object is not iterable." : "Symbol.iterator is not defined.")
                  }(UK), sK = vK.next(); !sK.done; sK = vK.next()) {
                  var jK = sK.value;
                  if (void 0 === jK) return mV(VK, rK);
                  var tK = "string" == typeof jK ? {
                      target: jK
                    } : jK,
                    RK = tK.target,
                    cK = tK.actions,
                    PK = void 0 === cK ? [] : cK,
                    uK = tK.cond,
                    YK = void 0 === uK ? function() {
                      return !0
                    } : uK,
                    qK = void 0 === RK,
                    gK = null != RK ? RK : VK,
                    IK = KK.states[gK];
                  if (YK(rK, QK)) {
                    var LK = fV(TV((qK ? ZV(PK) : [].concat(WK.exit, PK, IK.entry).filter((function(KK) {
                        return KK
                      }))).map((function(KK) {
                        return yV(KK, AK._options.actions)
                      })), rK, QK), 3),
                      HK = LK[0],
                      hK = LK[1],
                      NK = LK[2],
                      bK = null != RK ? RK : VK;
                    return {
                      value: bK,
                      context: hK,
                      actions: HK,
                      changed: RK !== VK || HK.length > 0 || NK,
                      matches: zV(bK)
                    }
                  }
                }
              } catch (oV) {
                pK = {
                  error: oV
                }
              } finally {
                try {
                  sK && !sK.done && (aK = vK.return) && aK.call(vK)
                } finally {
                  if (pK) throw pK.error
                }
              }
            }
            return mV(VK, rK)
          }
        };
      return AK
    }
    var EV = function(KK, wK) {
      return KK.actions.forEach((function(iK) {
        var pK = iK.exec;
        return pK && pK(KK.context, wK)
      }))
    };

    function kV(KK) {
      var wK = KK.initialState,
        iK = eV.NotStarted,
        pK = new Set,
        aK = {
          _machine: KK,
          send: function(aK) {
            iK === eV.Running && (wK = KK.transition(wK, aK), EV(wK, SV(aK)), pK.forEach((function(KK) {
              return KK(wK)
            })))
          },
          subscribe: function(KK) {
            return pK.add(KK), KK(wK), {
              unsubscribe: function() {
                return pK.delete(KK)
              }
            }
          },
          start: function(pK) {
            if (pK) {
              var AK = "object" == typeof pK ? pK : {
                context: KK.config.context,
                value: pK
              };
              wK = {
                value: AK.value,
                actions: [],
                context: AK.context,
                matches: zV(AK.value)
              }
            }
            return iK = eV.Running, EV(wK, FV), aK
          },
          stop: function() {
            return iK = eV.Stopped, pK.clear(), aK
          },
          get state() {
            return wK
          },
          get status() {
            return iK
          }
        };
      return aK
    }

    function lV(KK, wK) {
      let {
        getCastFn: iK,
        applyEventsSynchronously: pK,
        emitter: aK
      } = wK;
      return kV(GV({
        id: "player",
        context: KK,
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
          castEvent: xV({
            lastPlayedEvent: (KK, wK) => "CAST_EVENT" === wK.type ? wK.payload.event : KK.lastPlayedEvent
          }),
          recordTimeOffset: xV(((KK, wK) => {
            let iK = KK.timeOffset;
            return "payload" in wK && "timeOffset" in wK.payload && (iK = wK.payload.timeOffset), {
              ...KK,
              timeOffset: iK,
              baselineTime: KK.events[0].timestamp + iK
            }
          })),
          play(KK) {
            var wK;
            const {
              timer: AK,
              events: XK,
              baselineTime: VK,
              lastPlayedEvent: rK
            } = KK;
            AK.clear();
            for (const iK of XK) dV(iK, VK);
            const QK = function(KK, wK) {
              for (let iK = KK.length - 1; iK >= 0; iK--) {
                const pK = KK[iK];
                if (pK.type === JX.Meta && pK.timestamp <= wK) return KK.slice(iK)
              }
              return KK
            }(XK, VK);
            let WK = null == rK ? void 0 : rK.timestamp;
            (null == rK ? void 0 : rK.type) === JX.IncrementalSnapshot && rK.data.source === MX.MouseMove && (WK = rK.timestamp + (null == (wK = rK.data.positions[0]) ? void 0 : wK.timeOffset)), VK < (WK || 0) && aK.emit(oX.PlayBack);
            const UK = new Array;
            for (const pK of QK)
              if (!(WK && WK < VK && (pK.timestamp <= WK || pK === rK)))
                if (pK.timestamp < VK) UK.push(pK);
                else {
                  const KK = iK(pK, !1);
                  AK.addAction({
                    doAction: () => {
                      KK()
                    },
                    delay: pK.delay
                  })
                } pK(UK), aK.emit(oX.Flush), AK.start()
          },
          pause(KK) {
            KK.timer.clear()
          },
          resetLastPlayedEvent: xV((KK => ({
            ...KK,
            lastPlayedEvent: null
          }))),
          startLive: xV({
            baselineTime: (KK, wK) => (KK.timer.start(), "TO_LIVE" === wK.type && wK.payload.baselineTime ? wK.payload.baselineTime : Date.now())
          }),
          addEvent: xV(((KK, wK) => {
            const {
              baselineTime: pK,
              timer: aK,
              events: AK
            } = KK;
            if ("ADD_EVENT" === wK.type) {
              const {
                event: KK
              } = wK.payload;
              dV(KK, pK);
              let XK = AK.length - 1;
              if (!AK[XK] || AK[XK].timestamp <= KK.timestamp) AK.push(KK);
              else {
                let wK = -1,
                  iK = 0;
                for (; iK <= XK;) {
                  const wK = Math.floor((iK + XK) / 2);
                  AK[wK].timestamp <= KK.timestamp ? iK = wK + 1 : XK = wK - 1
                } - 1 === wK && (wK = iK), AK.splice(wK, 0, KK)
              }
              const VK = KK.timestamp < pK,
                rK = iK(KK, VK);
              VK ? rK() : aK.isActive() && aK.addAction({
                doAction: () => {
                  rK()
                },
                delay: KK.delay
              })
            }
            return {
              ...KK,
              events: AK
            }
          }))
        }
      }))
    }
    const nV = new Map;

    function BV(KK, wK) {
      let iK = nV.get(KK);
      return iK || (iK = new Map, nV.set(KK, iK)), iK.has(wK) || iK.set(wK, []), iK.get(wK)
    }

    function Kr(KK, wK, iK) {
      return async pK => {
        if (pK && "object" === typeof pK && "rr_type" in pK) {
          if (iK && (iK.isUnchanged = !1), "ImageBitmap" === pK.rr_type && "args" in pK) {
            const aK = await Kr(KK, wK, iK)(pK.args);
            return await createImageBitmap.apply(null, aK)
          }
          if ("index" in pK) {
            if (iK || null === wK) return pK;
            const {
              rr_type: KK,
              index: aK
            } = pK;
            return BV(wK, KK)[aK]
          }
          if ("args" in pK) {
            const {
              rr_type: aK,
              args: AK
            } = pK;
            return new(0, window[aK])(...await Promise.all(AK.map(Kr(KK, wK, iK))))
          }
          if ("base64" in pK) return function(KK) {
            var wK, iK, pK, aK, AK, XK = .75 * KK.length,
              VK = KK.length,
              rK = 0;
            "=" === KK[KK.length - 1] && (XK--, "=" === KK[KK.length - 2] && XK--);
            var QK = new ArrayBuffer(XK),
              WK = new Uint8Array(QK);
            for (wK = 0; wK < VK; wK += 4) iK = UV[KK.charCodeAt(wK)], pK = UV[KK.charCodeAt(wK + 1)], aK = UV[KK.charCodeAt(wK + 2)], AK = UV[KK.charCodeAt(wK + 3)], WK[rK++] = iK << 2 | pK >> 4, WK[rK++] = (15 & pK) << 4 | aK >> 2, WK[rK++] = (3 & aK) << 6 | 63 & AK;
            return QK
          }(pK.base64);
          if ("src" in pK) {
            const wK = KK.get(pK.src);
            if (wK) return wK;
            {
              const wK = new Image;
              return wK.src = pK.src, KK.set(pK.src, wK), wK
            }
          }
          if ("data" in pK && "Blob" === pK.rr_type) {
            const aK = await Promise.all(pK.data.map(Kr(KK, wK, iK)));
            return new Blob(aK, {
              type: pK.type
            })
          }
        } else if (Array.isArray(pK)) {
          return await Promise.all(pK.map(Kr(KK, wK, iK)))
        }
        return pK
      }
    }
    const wr = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject"];
    async function ir(KK) {
      let {
        mutation: wK,
        target: iK,
        type: pK,
        imageMap: aK,
        errorHandler: AK
      } = KK;
      try {
        const KK = function(KK, wK) {
          try {
            return wK === fX.WebGL ? KK.getContext("webgl") || KK.getContext("experimental-webgl") : KK.getContext("webgl2")
          } catch (iK) {
            return null
          }
        }(iK, pK);
        if (!KK) return;
        if (wK.setter) return void(KK[wK.property] = wK.args[0]);
        const AK = KK[wK.property],
          XK = await Promise.all(wK.args.map(Kr(aK, KK)));
        ! function(KK, wK) {
          if (!(null == wK ? void 0 : wK.constructor)) return;
          const {
            name: iK
          } = wK.constructor;
          if (!wr.includes(iK)) return;
          const pK = BV(KK, iK);
          pK.includes(wK) || pK.push(wK)
        }(KK, AK.apply(KK, XK))
      } catch (XK) {
        AK(wK, XK)
      }
    }
    async function pr(KK) {
      let {
        event: wK,
        mutation: iK,
        target: pK,
        imageMap: aK,
        canvasEventMap: AK,
        errorHandler: XK
      } = KK;
      try {
        const KK = AK.get(wK) || iK,
          VK = "commands" in KK ? KK.commands : [KK];
        if ([fX.WebGL, fX.WebGL2].includes(iK.type)) {
          for (let KK = 0; KK < VK.length; KK++) {
            const wK = VK[KK];
            await ir({
              mutation: wK,
              type: iK.type,
              target: pK,
              imageMap: aK,
              errorHandler: XK
            })
          }
          return
        }
        await async function(KK) {
          let {
            event: wK,
            mutations: iK,
            target: pK,
            imageMap: aK,
            errorHandler: AK
          } = KK;
          const XK = pK.getContext("2d");
          if (!XK) return void AK(iK[0], new Error("Canvas context is null"));
          const VK = iK.map((async KK => Promise.all(KK.args.map(Kr(aK, XK)))));
          (await Promise.all(VK)).forEach(((KK, pK) => {
            const VK = iK[pK];
            try {
              if (VK.setter) return void(XK[VK.property] = VK.args[0]);
              const iK = XK[VK.property];
              "drawImage" === VK.property && "string" === typeof VK.args[0] ? (aK.get(wK), iK.apply(XK, VK.args)) : iK.apply(XK, KK)
            } catch (rK) {
              AK(VK, rK)
            }
          }))
        }({
          event: wK,
          mutations: VK,
          target: pK,
          imageMap: aK,
          errorHandler: XK
        })
      } catch (VK) {
        XK(iK, VK)
      }
    }
    class ar {
      constructor(KK) {
        AK(this, "mediaMap", new Map), AK(this, "warn"), AK(this, "service"), AK(this, "speedService"), AK(this, "emitter"), AK(this, "getCurrentTime"), AK(this, "metadataCallbackMap", new Map), this.warn = KK.warn, this.service = KK.service, this.speedService = KK.speedService, this.emitter = KK.emitter, this.getCurrentTime = KK.getCurrentTime, this.emitter.on(oX.Start, this.start.bind(this)), this.emitter.on(oX.SkipStart, this.start.bind(this)), this.emitter.on(oX.Pause, this.pause.bind(this)), this.emitter.on(oX.Finish, this.pause.bind(this)), this.speedService.subscribe((() => {
          this.syncAllMediaElements()
        }))
      }
      syncAllMediaElements() {
        let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          pause: !1
        };
        this.mediaMap.forEach(((wK, iK) => {
          this.syncTargetWithState(iK), KK.pause && iK.pause()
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
      seekTo(KK) {
        let {
          time: wK,
          target: iK,
          mediaState: pK
        } = KK;
        if (pK.isPlaying) {
          const KK = (wK - pK.lastInteractionTimeOffset) / 1e3 * pK.playbackRate,
            aK = "duration" in iK && iK.duration;
          if (Number.isNaN(aK)) return void this.waitForMetadata(iK);
          let AK = pK.currentTimeAtLastInteraction + KK;
          iK.loop && !1 !== aK && (AK %= aK), iK.currentTime = AK
        } else iK.pause(), iK.currentTime = pK.currentTimeAtLastInteraction
      }
      waitForMetadata(KK) {
        if (this.metadataCallbackMap.has(KK)) return;
        if (!("addEventListener" in KK)) return;
        const wK = () => {
          this.metadataCallbackMap.delete(KK);
          const wK = this.mediaMap.get(KK);
          wK && this.seekTo({
            time: this.getCurrentTime(),
            target: KK,
            mediaState: wK
          })
        };
        this.metadataCallbackMap.set(KK, wK), KK.addEventListener("loadedmetadata", wK, {
          once: !0
        })
      }
      getMediaStateFromMutation(KK) {
        let {
          target: wK,
          timeOffset: iK,
          mutation: pK
        } = KK;
        const aK = this.mediaMap.get(wK),
          {
            type: AK,
            playbackRate: XK,
            currentTime: VK,
            muted: rK,
            volume: QK,
            loop: WK
          } = pK;
        return {
          isPlaying: AK === eX.Play || AK !== eX.Pause && ((null == aK ? void 0 : aK.isPlaying) || null !== wK.getAttribute("autoplay")),
          currentTimeAtLastInteraction: VK ?? (null == aK ? void 0 : aK.currentTimeAtLastInteraction) ?? 0,
          lastInteractionTimeOffset: iK,
          playbackRate: XK ?? (null == aK ? void 0 : aK.playbackRate) ?? 1,
          volume: QK ?? (null == aK ? void 0 : aK.volume) ?? 1,
          muted: rK ?? (null == aK ? void 0 : aK.muted) ?? null === wK.getAttribute("muted"),
          loop: WK ?? (null == aK ? void 0 : aK.loop) ?? null === wK.getAttribute("loop")
        }
      }
      syncTargetWithState(KK) {
        const wK = this.mediaMap.get(KK);
        if (!wK) return;
        const {
          muted: iK,
          loop: pK,
          volume: aK,
          isPlaying: AK
        } = wK, XK = this.service.state.matches("paused"), VK = wK.playbackRate * this.speedService.state.context.timer.speed;
        try {
          this.seekTo({
            time: this.getCurrentTime(),
            target: KK,
            mediaState: wK
          }), KK.volume !== aK && (KK.volume = aK), KK.muted = iK, KK.loop = pK, KK.playbackRate !== VK && (KK.playbackRate = VK), AK && !XK ? KK.play() : KK.pause()
        } catch (rK) {
          this.warn(`Failed to replay media interactions: ${rK.message||rK}`)
        }
      }
      addMediaElements(KK, wK, iK) {
        if (!["AUDIO", "VIDEO"].includes(KK.nodeName)) return;
        const pK = KK,
          aK = iK.getMeta(pK);
        if (!aK || !("attributes" in aK)) return;
        const AK = this.service.state.matches("paused"),
          XK = aK.attributes;
        let VK = !1;
        VK = XK.rr_mediaState ? "played" === XK.rr_mediaState : null !== pK.getAttribute("autoplay"), VK && AK && pK.pause();
        let rK = 1;
        "number" === typeof XK.rr_mediaPlaybackRate && (rK = XK.rr_mediaPlaybackRate);
        let QK = !1;
        QK = "boolean" === typeof XK.rr_mediaMuted ? XK.rr_mediaMuted : null !== pK.getAttribute("muted");
        let WK = !1;
        WK = "boolean" === typeof XK.rr_mediaLoop ? XK.rr_mediaLoop : null !== pK.getAttribute("loop");
        let UK = 1;
        "number" === typeof XK.rr_mediaVolume && (UK = XK.rr_mediaVolume);
        let vK = 0;
        "number" === typeof XK.rr_mediaCurrentTime && (vK = XK.rr_mediaCurrentTime), this.mediaMap.set(pK, {
          isPlaying: VK,
          currentTimeAtLastInteraction: vK,
          lastInteractionTimeOffset: wK,
          playbackRate: rK,
          volume: UK,
          muted: QK,
          loop: WK
        }), this.syncTargetWithState(pK)
      }
      mediaMutation(KK) {
        let {
          target: wK,
          timeOffset: iK,
          mutation: pK
        } = KK;
        this.mediaMap.set(wK, this.getMediaStateFromMutation({
          target: wK,
          timeOffset: iK,
          mutation: pK
        })), this.syncTargetWithState(wK)
      }
      isSupportedMediaElement(KK) {
        return ["AUDIO", "VIDEO"].includes(KK.nodeName)
      }
      reset() {
        this.mediaMap.clear()
      }
    }

    function Ar(KK, wK) {
      if ("DIALOG" !== KK.nodeName || KK instanceof aA) return;
      const iK = KK,
        pK = iK.open,
        aK = pK && iK.matches("dialog:modal"),
        AK = iK.getAttribute("rr_open_mode"),
        XK = "string" === typeof(null == wK ? void 0 : wK.attributes.open) || "string" === typeof iK.getAttribute("open"),
        VK = "modal" === AK;
      pK && !(aK && "non-modal" === AK || !aK && VK) || (iK.isConnected ? (pK && iK.close(), XK && (VK ? iK.showModal() : iK.show())) : console.warn("dialog is not attached to the dom", iK))
    }

    function Xr(KK, wK) {
      if ("DIALOG" !== KK.nodeName || KK instanceof aA) return;
      const iK = KK;
      iK.isConnected ? null === wK.attributes.open && (iK.removeAttribute("open"), iK.removeAttribute("rr_open_mode")) : console.warn("dialog is not attached to the dom", iK)
    }
    const Vr = function(KK) {
        return {
          all: KK = KK || new Map,
          on: function(wK, iK) {
            var pK = KK.get(wK);
            pK ? pK.push(iK) : KK.set(wK, [iK])
          },
          off: function(wK, iK) {
            var pK = KK.get(wK);
            pK && (iK ? pK.splice(pK.indexOf(iK) >>> 0, 1) : KK.set(wK, []))
          },
          emit: function(wK, iK) {
            var pK = KK.get(wK);
            pK && pK.slice().map((function(KK) {
              KK(iK)
            })), (pK = KK.get("*")) && pK.slice().map((function(KK) {
              KK(wK, iK)
            }))
          }
        }
      },
      rr = "[replayer]",
      Qr = {
        duration: 500,
        lineCap: "round",
        lineWidth: 3,
        strokeStyle: "red"
      };

    function Wr(KK) {
      return KK.type == JX.IncrementalSnapshot && (KK.data.source == MX.TouchMove || KK.data.source == MX.MouseInteraction && KK.data.type == OX.TouchStart)
    }
    class Ur {
      constructor(KK, wK) {
        var iK = this;
        if (AK(this, "wrapper"), AK(this, "iframe"), AK(this, "UNSAFE_replayCanvas", !1), AK(this, "service"), AK(this, "speedService"), AK(this, "config"), AK(this, "usingVirtualDom", !1), AK(this, "virtualDom", new hA), AK(this, "mouse"), AK(this, "mouseTail", null), AK(this, "tailPositions", []), AK(this, "emitter", Vr()), AK(this, "nextUserInteractionEvent"), AK(this, "legacy_missingNodeRetryMap", {}), AK(this, "cache", Kp()), AK(this, "imageMap", new Map), AK(this, "canvasEventMap", new Map), AK(this, "mirror", hK()), AK(this, "styleMirror", new hX), AK(this, "mediaManager"), AK(this, "firstFullSnapshot", null), AK(this, "newDocumentQueue", []), AK(this, "mousePos", null), AK(this, "touchActive", null), AK(this, "lastMouseDownEvent", null), AK(this, "lastHoveredRootNode"), AK(this, "lastSelectionData", null), AK(this, "constructedStyleMutations", []), AK(this, "adoptedStyleSheets", []), AK(this, "handleResize", (KK => {
            this.iframe.style.display = "inherit";
            for (const wK of [this.mouseTail, this.iframe]) wK && (wK.setAttribute("width", String(KK.width)), wK.setAttribute("height", String(KK.height)))
          })), AK(this, "applyEventsSynchronously", (KK => {
            for (const wK of KK) {
              switch (wK.type) {
                case JX.DomContentLoaded:
                case JX.Load:
                  continue;
                case JX.FullSnapshot:
                case JX.Meta:
                case JX.Plugin:
                case JX.IncrementalSnapshot:
              }
              this.getCastFn(wK, !0)()
            }
          })), AK(this, "getCastFn", (function(KK) {
            let wK, pK = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            switch (KK.type) {
              case JX.DomContentLoaded:
              case JX.Load:
                break;
              case JX.Custom:
                wK = () => {
                  iK.emitter.emit(oX.CustomEvent, KK)
                };
                break;
              case JX.Meta:
                wK = () => iK.emitter.emit(oX.Resize, {
                  width: KK.data.width,
                  height: KK.data.height
                });
                break;
              case JX.FullSnapshot:
                wK = () => {
                  var wK;
                  if (iK.firstFullSnapshot) {
                    if (iK.firstFullSnapshot === KK) return void(iK.firstFullSnapshot = !0)
                  } else iK.firstFullSnapshot = !0;
                  iK.mediaManager.reset(), iK.styleMirror.reset(), iK.rebuildFullSnapshot(KK, pK), null == (wK = iK.iframe.contentWindow) || wK.scrollTo(KK.data.initialOffset)
                };
                break;
              case JX.IncrementalSnapshot:
                wK = () => {
                  if (iK.applyIncremental(KK, pK), !pK && (KK === iK.nextUserInteractionEvent && (iK.nextUserInteractionEvent = null, iK.backToNormal()), iK.config.skipInactive && !iK.nextUserInteractionEvent)) {
                    for (const wK of iK.service.state.context.events)
                      if (!(wK.timestamp <= KK.timestamp) && iK.isUserInteraction(wK)) {
                        wK.delay - KK.delay > iK.config.inactivePeriodThreshold * iK.speedService.state.context.timer.speed && (iK.nextUserInteractionEvent = wK);
                        break
                      } if (iK.nextUserInteractionEvent) {
                      const wK = iK.nextUserInteractionEvent.delay - KK.delay,
                        pK = {
                          speed: Math.min(Math.round(wK / 5e3), iK.config.maxSpeed)
                        };
                      iK.speedService.send({
                        type: "FAST_FORWARD",
                        payload: pK
                      }), iK.emitter.emit(oX.SkipStart, pK)
                    }
                  }
                }
            }
            return () => {
              wK && wK();
              for (const wK of iK.config.plugins || []) wK.handler && wK.handler(KK, pK, {
                replayer: iK
              });
              iK.service.send({
                type: "CAST_EVENT",
                payload: {
                  event: KK
                }
              });
              const aK = iK.service.state.context.events.length - 1;
              if (!iK.config.liveMode && KK === iK.service.state.context.events[aK]) {
                const wK = () => {
                  aK < iK.service.state.context.events.length - 1 || (iK.backToNormal(), iK.service.send("END"), iK.emitter.emit(oX.Finish))
                };
                let pK = 50;
                KK.type === JX.IncrementalSnapshot && KK.data.source === MX.MouseMove && KK.data.positions.length && (pK += Math.max(0, -KK.data.positions[0].timeOffset)), setTimeout(wK, pK)
              }
              iK.emitter.emit(oX.EventCast, KK)
            }
          })), !(null == wK ? void 0 : wK.liveMode) && KK.length < 2) throw new Error("Replayer need at least 2 events.");
        const pK = {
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
          mouseTail: Qr,
          useVirtualDom: !0,
          logger: console
        };
        this.config = Object.assign({}, pK, wK), this.handleResize = this.handleResize.bind(this), this.getCastFn = this.getCastFn.bind(this), this.applyEventsSynchronously = this.applyEventsSynchronously.bind(this), this.emitter.on(oX.Resize, this.handleResize), this.setupDom();
        for (const AK of this.config.plugins || []) AK.getMirror && AK.getMirror({
          nodeMirror: this.mirror
        });
        this.emitter.on(oX.Flush, (() => {
          if (this.usingVirtualDom) {
            const iK = {
              mirror: this.mirror,
              applyCanvas: (KK, wK, iK) => {
                pr({
                  event: KK,
                  mutation: wK,
                  target: iK,
                  imageMap: this.imageMap,
                  canvasEventMap: this.canvasEventMap,
                  errorHandler: this.warnCanvasMutationFailed.bind(this)
                })
              },
              applyInput: this.applyInput.bind(this),
              applyScroll: this.applyScroll.bind(this),
              applyStyleSheetMutation: (KK, wK) => {
                KK.source === MX.StyleSheetRule ? this.applyStyleSheetRule(KK, wK) : KK.source === MX.StyleDeclaration && this.applyStyleDeclaration(KK, wK)
              },
              afterAppend: (KK, wK) => {
                for (const iK of this.config.plugins || []) iK.onBuild && iK.onBuild(KK, {
                  id: wK,
                  replayer: this
                })
              }
            };
            if (this.iframe.contentDocument) try {
              qA(this.iframe.contentDocument, this.virtualDom, iK, this.virtualDom.mirror)
            } catch (KK) {
              this.warn(KK)
            }
            if (this.virtualDom.destroyTree(), this.usingVirtualDom = !1, Object.keys(this.legacy_missingNodeRetryMap).length)
              for (const KK in this.legacy_missingNodeRetryMap) try {
                const wK = this.legacy_missingNodeRetryMap[KK],
                  pK = IA(wK.node, this.mirror, this.virtualDom.mirror);
                qA(pK, wK.node, iK, this.virtualDom.mirror), wK.node = pK
              } catch (wK) {
                this.warn(wK)
              }
            this.constructedStyleMutations.forEach((KK => {
              this.applyStyleSheetMutation(KK)
            })), this.constructedStyleMutations = [], this.adoptedStyleSheets.forEach((KK => {
              this.applyAdoptedStyleSheet(KK)
            })), this.adoptedStyleSheets = []
          }
          if (this.mousePos && (this.moveAndHover(this.mousePos.x, this.mousePos.y, this.mousePos.id, !0, this.mousePos.debugData), this.mousePos = null), !0 === this.touchActive ? this.mouse.classList.add("touch-active") : !1 === this.touchActive && this.mouse.classList.remove("touch-active"), this.touchActive = null, this.lastMouseDownEvent) {
            const [KK, wK] = this.lastMouseDownEvent;
            KK.dispatchEvent(wK)
          }
          this.lastMouseDownEvent = null, this.lastSelectionData && (this.applySelection(this.lastSelectionData), this.lastSelectionData = null)
        })), this.emitter.on(oX.PlayBack, (() => {
          this.firstFullSnapshot = null, this.mirror.reset(), this.styleMirror.reset(), this.mediaManager.reset()
        }));
        const aK = new OV([], {
          speed: this.config.speed
        });
        this.service = lV({
          events: KK.map((KK => wK && wK.unpackFn ? wK.unpackFn(KK) : KK)).sort(((KK, wK) => KK.timestamp - wK.timestamp)),
          timer: aK,
          timeOffset: 0,
          baselineTime: 0,
          lastPlayedEvent: null
        }, {
          getCastFn: this.getCastFn,
          applyEventsSynchronously: this.applyEventsSynchronously,
          emitter: this.emitter
        }), this.service.start(), this.service.subscribe((KK => {
          this.emitter.emit(oX.StateChange, {
            player: KK
          })
        })), this.speedService = kV(GV({
          id: "speed",
          context: {
            normalSpeed: -1,
            timer: aK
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
            setSpeed: (KK, wK) => {
              "payload" in wK && KK.timer.setSpeed(wK.payload.speed)
            },
            recordSpeed: xV({
              normalSpeed: KK => KK.timer.speed
            }),
            restoreSpeed: KK => {
              KK.timer.setSpeed(KK.normalSpeed)
            }
          }
        })), this.speedService.start(), this.speedService.subscribe((KK => {
          this.emitter.emit(oX.StateChange, {
            speed: KK
          })
        })), this.mediaManager = new ar({
          warn: this.warn.bind(this),
          service: this.service,
          speedService: this.speedService,
          emitter: this.emitter,
          getCurrentTime: this.getCurrentTime.bind(this)
        });
        const XK = this.service.state.context.events.find((KK => KK.type === JX.Meta)),
          VK = this.service.state.context.events.find((KK => KK.type === JX.FullSnapshot));
        if (XK) {
          const {
            width: KK,
            height: wK
          } = XK.data;
          setTimeout((() => {
            this.emitter.emit(oX.Resize, {
              width: KK,
              height: wK
            })
          }), 0)
        }
        VK && setTimeout((() => {
          var KK;
          this.firstFullSnapshot || (this.firstFullSnapshot = VK, this.rebuildFullSnapshot(VK), null == (KK = this.iframe.contentWindow) || KK.scrollTo(VK.data.initialOffset))
        }), 1), this.service.state.context.events.find(Wr) && this.mouse.classList.add("touch-device")
      }
      get timer() {
        return this.service.state.context.timer
      }
      on(KK, wK) {
        return this.emitter.on(KK, wK), this
      }
      off(KK, wK) {
        return this.emitter.off(KK, wK), this
      }
      setConfig(KK) {
        Object.keys(KK).forEach((wK => {
          KK[wK], this.config[wK] = KK[wK]
        })), this.config.skipInactive || this.backToNormal(), "undefined" !== typeof KK.speed && this.speedService.send({
          type: "SET_SPEED",
          payload: {
            speed: KK.speed
          }
        }), "undefined" !== typeof KK.mouseTail && (!1 === KK.mouseTail ? this.mouseTail && (this.mouseTail.style.display = "none") : (this.mouseTail || (this.mouseTail = document.createElement("canvas"), this.mouseTail.width = Number.parseFloat(this.iframe.width), this.mouseTail.height = Number.parseFloat(this.iframe.height), this.mouseTail.classList.add("replayer-mouse-tail"), this.wrapper.insertBefore(this.mouseTail, this.iframe)), this.mouseTail.style.display = "inherit"))
      }
      getMetaData() {
        const KK = this.service.state.context.events[0],
          wK = this.service.state.context.events[this.service.state.context.events.length - 1];
        return {
          startTime: KK.timestamp,
          endTime: wK.timestamp,
          totalTime: wK.timestamp - KK.timestamp
        }
      }
      getCurrentTime() {
        return this.config.liveMode && this.timer.updateLiveTime(), this.timer.timeOffset + this.getTimeOffset()
      }
      getTimeOffset() {
        const {
          baselineTime: KK,
          events: wK
        } = this.service.state.context;
        return KK - wK[0].timestamp
      }
      getMirror() {
        return this.mirror
      }
      play() {
        let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        var wK, iK;
        this.service.state.matches("paused") || this.service.send({
          type: "PAUSE"
        }), this.service.send({
          type: "PLAY",
          payload: {
            timeOffset: KK
          }
        }), null == (iK = null == (wK = this.iframe.contentDocument) ? void 0 : wK.getElementsByTagName("html")[0]) || iK.classList.remove("rrweb-paused"), this.emitter.emit(oX.Start)
      }
      pause(KK) {
        var wK, iK;
        void 0 === KK && this.service.state.matches("playing") && this.service.send({
          type: "PAUSE"
        }), "number" === typeof KK && (this.play(KK), this.service.send({
          type: "PAUSE"
        })), null == (iK = null == (wK = this.iframe.contentDocument) ? void 0 : wK.getElementsByTagName("html")[0]) || iK.classList.add("rrweb-paused"), this.emitter.emit(oX.Pause)
      }
      resume() {
        let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        this.warn("The 'resume' was deprecated in 1.0. Please use 'play' method which has the same interface."), this.play(KK), this.emitter.emit(oX.Resume)
      }
      destroy() {
        this.pause(), this.mirror.reset(), this.styleMirror.reset(), this.mediaManager.reset(), this.config.root.removeChild(this.wrapper), this.emitter.emit(oX.Destroy)
      }
      startLive(KK) {
        this.service.send({
          type: "TO_LIVE",
          payload: {
            baselineTime: KK
          }
        })
      }
      addEvent(KK) {
        const wK = this.config.unpackFn ? this.config.unpackFn(KK) : KK;
        Wr(wK) && this.mouse.classList.add("touch-device"), Promise.resolve().then((() => this.service.send({
          type: "ADD_EVENT",
          payload: {
            event: wK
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
        this.cache = Kp()
      }
      setupDom() {
        this.wrapper = document.createElement("div"), this.wrapper.classList.add("replayer-wrapper"), this.config.root.appendChild(this.wrapper), this.mouse = document.createElement("div"), this.mouse.classList.add("replayer-mouse"), this.wrapper.appendChild(this.mouse), !1 !== this.config.mouseTail && (this.mouseTail = document.createElement("canvas"), this.mouseTail.classList.add("replayer-mouse-tail"), this.mouseTail.style.display = "inherit", this.wrapper.appendChild(this.mouseTail)), this.config.UNSAFE_replayCanvas ? (this.iframe = document.createElement("iframe"), this.iframe.setAttribute("sandbox", "allow-same-origin allow-scripts"), this.wrapper.appendChild(this.iframe), this.UNSAFE_replayCanvas = !0) : (this.iframe = function(KK) {
          var wK;
          if (!KK.root.isConnected) throw new Error(wp);
          const iK = KK.root.ownerDocument.createElement("iframe");
          for (const [aK, AK] of Object.entries(KK.iframeAttributes || {})) "sandbox" !== aK && iK.setAttribute(aK, AK);
          iK.setAttribute("sandbox", "allow-same-origin"), KK.root.appendChild(iK);
          const pK = iK.contentDocument;
          if (!pK || !iK.contentWindow) throw null == (wK = iK.parentNode) || wK.removeChild(iK), new Error(wp);
          return ip.add(pK), iK
        }({
          root: this.wrapper
        }), this.UNSAFE_replayCanvas = !1), this.iframe.style.display = "none", this.disableInteract(), this.iframe.contentWindow && this.iframe.contentDocument && (MV(this.iframe.contentWindow, this.iframe.contentDocument), RX(this.iframe.contentWindow))
      }
      rebuildFullSnapshot(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (!this.iframe.contentDocument) return this.warn("Looks like your replayer has been destroyed.");
        Object.keys(this.legacy_missingNodeRetryMap).length && this.warn("Found unresolved missing node map", this.legacy_missingNodeRetryMap), this.legacy_missingNodeRetryMap = {};
        const iK = [],
          pK = new Set,
          aK = (wK, aK) => {
            if ("DIALOG" === wK.nodeName && pK.add(wK), this.collectIframeAndAttachDocument(iK, wK), this.mediaManager.isSupportedMediaElement(wK)) {
              const {
                events: iK
              } = this.service.state.context;
              this.mediaManager.addMediaElements(wK, KK.timestamp - iK[0].timestamp, this.mirror)
            }
            for (const KK of this.config.plugins || []) KK.onBuild && KK.onBuild(wK, {
              id: aK,
              replayer: this
            })
          };
        this.usingVirtualDom && (this.virtualDom.destroyTree(), this.usingVirtualDom = !1), this.mirror.reset(), Vp(KK.data.node, {
          doc: this.iframe.contentDocument,
          afterAppend: aK,
          cache: this.cache,
          mirror: this.mirror,
          UNSAFE_allowUnprotectedRebuild: this.UNSAFE_replayCanvas
        }), aK(this.iframe.contentDocument, KK.data.node.id);
        for (const {
            mutationInQueue: VK,
            builtNode: rK
          }
          of iK) this.attachDocumentToIframe(VK, rK), this.newDocumentQueue = this.newDocumentQueue.filter((KK => KK !== VK));
        const {
          documentElement: AK,
          head: XK
        } = this.iframe.contentDocument;
        this.insertStyleRules(AK, XK), pK.forEach((KK => Ar(KK))), this.service.state.matches("playing") || this.iframe.contentDocument.getElementsByTagName("html")[0].classList.add("rrweb-paused"), this.emitter.emit(oX.FullsnapshotRebuilded, KK), wK || this.waitForStylesheetLoad(), this.config.UNSAFE_replayCanvas && this.preloadAllImages()
      }
      insertStyleRules(KK, wK) {
        var iK;
        const pK = (aK = this.config.blockClass, [`.${aK} { background: currentColor }`, "noscript { display: none !important; }"]).concat(this.config.insertStyleRules);
        var aK;
        if (this.config.pauseAnimation && pK.push("html.rrweb-paused *, html.rrweb-paused *:before, html.rrweb-paused *:after { animation-play-state: paused !important; }"), pK.length)
          if (this.usingVirtualDom) {
            const iK = this.virtualDom.createElement("style");
            this.virtualDom.mirror.add(iK, xA(iK, this.virtualDom.unserializedId)), KK.insertBefore(iK, wK), iK.rules.push({
              source: MX.StyleSheetRule,
              adds: pK.map(((KK, wK) => ({
                rule: KK,
                index: wK
              })))
            })
          } else {
            const aK = document.createElement("style");
            KK.insertBefore(aK, wK);
            for (let KK = 0; KK < pK.length; KK++) null == (iK = aK.sheet) || iK.insertRule(pK[KK], KK)
          }
      }
      attachDocumentToIframe(KK, wK) {
        const iK = this.usingVirtualDom ? this.virtualDom.mirror : this.mirror,
          pK = [],
          aK = new Set,
          AK = (KK, AK) => {
            "DIALOG" === KK.nodeName && aK.add(KK), this.collectIframeAndAttachDocument(pK, KK);
            const XK = iK.getMeta(KK);
            if ((null == XK ? void 0 : XK.type) === FX.Element && "HTML" === (null == XK ? void 0 : XK.tagName.toUpperCase())) {
              const {
                documentElement: KK,
                head: iK
              } = wK.contentDocument;
              this.insertStyleRules(KK, iK)
            }
            if (!this.usingVirtualDom)
              for (const wK of this.config.plugins || []) wK.onBuild && wK.onBuild(KK, {
                id: AK,
                replayer: this
              })
          };
        Xp(KK.node, {
          doc: wK.contentDocument,
          mirror: iK,
          hackCss: !0,
          skipChild: !1,
          afterAppend: AK,
          cache: this.cache
        }), AK(wK.contentDocument, KK.node.id);
        for (const {
            mutationInQueue: XK,
            builtNode: VK
          }
          of pK) this.attachDocumentToIframe(XK, VK), this.newDocumentQueue = this.newDocumentQueue.filter((KK => KK !== XK));
        aK.forEach((KK => Ar(KK)))
      }
      collectIframeAndAttachDocument(KK, wK) {
        if (uX(wK, this.mirror)) {
          const iK = this.newDocumentQueue.find((KK => KK.parentId === this.mirror.getId(wK)));
          iK && KK.push({
            mutationInQueue: iK,
            builtNode: wK
          })
        }
      }
      waitForStylesheetLoad() {
        var KK;
        const wK = null == (KK = this.iframe.contentDocument) ? void 0 : KK.head;
        if (wK) {
          const KK = new Set;
          let iK, pK = this.service.state;
          const aK = () => {
            pK = this.service.state
          };
          this.emitter.on(oX.Start, aK), this.emitter.on(oX.Pause, aK);
          const AK = () => {
            this.emitter.off(oX.Start, aK), this.emitter.off(oX.Pause, aK)
          };
          wK.querySelectorAll('link[rel="stylesheet"]').forEach((wK => {
            wK.sheet || (KK.add(wK), wK.addEventListener("load", (() => {
              KK.delete(wK), 0 === KK.size && -1 !== iK && (pK.matches("playing") && this.play(this.getCurrentTime()), this.emitter.emit(oX.LoadStylesheetEnd), iK && clearTimeout(iK), AK())
            })))
          })), KK.size > 0 && (this.service.send({
            type: "PAUSE"
          }), this.emitter.emit(oX.LoadStylesheetStart), iK = setTimeout((() => {
            pK.matches("playing") && this.play(this.getCurrentTime()), iK = -1, AK()
          }), this.config.loadTimeout))
        }
      }
      async preloadAllImages() {
        const KK = [];
        for (const wK of this.service.state.context.events)
          if (wK.type === JX.IncrementalSnapshot && wK.data.source === MX.CanvasMutation) {
            KK.push(this.deserializeAndPreloadCanvasEvents(wK.data, wK));
            ("commands" in wK.data ? wK.data.commands : [wK.data]).forEach((KK => {
              this.preloadImages(KK, wK)
            }))
          } return Promise.all(KK)
      }
      preloadImages(KK, wK) {
        if ("drawImage" === KK.property && "string" === typeof KK.args[0] && !this.imageMap.has(wK)) {
          const KK = document.createElement("canvas"),
            wK = KK.getContext("2d"),
            iK = null == wK ? void 0 : wK.createImageData(KK.width, KK.height);
          null == wK || wK.putImageData(iK, 0, 0)
        }
      }
      async deserializeAndPreloadCanvasEvents(KK, wK) {
        if (!this.canvasEventMap.has(wK)) {
          const iK = {
            isUnchanged: !0
          };
          if ("commands" in KK) {
            const pK = await Promise.all(KK.commands.map((async KK => {
              const wK = await Promise.all(KK.args.map(Kr(this.imageMap, null, iK)));
              return {
                ...KK,
                args: wK
              }
            })));
            !1 === iK.isUnchanged && this.canvasEventMap.set(wK, {
              ...KK,
              commands: pK
            })
          } else {
            const pK = await Promise.all(KK.args.map(Kr(this.imageMap, null, iK)));
            !1 === iK.isUnchanged && this.canvasEventMap.set(wK, {
              ...KK,
              args: pK
            })
          }
        }
      }
      applyIncremental(KK, wK) {
        var iK, pK, aK;
        const {
          data: AK
        } = KK;
        switch (AK.source) {
          case MX.Mutation:
            try {
              this.applyMutation(AK, wK)
            } catch (XK) {
              this.warn(`Exception in mutation ${XK.message||XK}`, AK)
            }
            break;
          case MX.Drag:
          case MX.TouchMove:
          case MX.MouseMove:
            if (wK) {
              const KK = AK.positions[AK.positions.length - 1];
              this.mousePos = {
                x: KK.x,
                y: KK.y,
                id: KK.id,
                debugData: AK
              }
            } else AK.positions.forEach((iK => {
              const pK = {
                doAction: () => {
                  this.moveAndHover(iK.x, iK.y, iK.id, wK, AK)
                },
                delay: iK.timeOffset + KK.timestamp - this.service.state.context.baselineTime
              };
              this.timer.addAction(pK)
            })), this.timer.addAction({
              doAction() {},
              delay: KK.delay - (null == (iK = AK.positions[0]) ? void 0 : iK.timeOffset)
            });
            break;
          case MX.MouseInteraction: {
            if (-1 === AK.id) break;
            const KK = new Event(bK(OX[AK.type])),
              iK = this.mirror.getNode(AK.id);
            if (!iK) return this.debugNodeNotFound(AK, AK.id);
            this.emitter.emit(oX.MouseInteraction, {
              type: AK.type,
              target: iK
            });
            const {
              triggerFocus: pK
            } = this.config;
            switch (AK.type) {
              case OX.Blur:
                "blur" in iK && iK.blur();
                break;
              case OX.Focus:
                pK && iK.focus && iK.focus({
                  preventScroll: !0
                });
                break;
              case OX.Click:
              case OX.TouchStart:
              case OX.TouchEnd:
              case OX.MouseDown:
              case OX.MouseUp:
                wK ? (AK.type === OX.TouchStart ? this.touchActive = !0 : AK.type === OX.TouchEnd && (this.touchActive = !1), AK.type === OX.MouseDown ? this.lastMouseDownEvent = [iK, KK] : AK.type === OX.MouseUp && (this.lastMouseDownEvent = null), this.mousePos = {
                  x: AK.x || 0,
                  y: AK.y || 0,
                  id: AK.id,
                  debugData: AK
                }) : (AK.type === OX.TouchStart && (this.tailPositions.length = 0), this.moveAndHover(AK.x || 0, AK.y || 0, AK.id, wK, AK), AK.type === OX.Click ? (this.mouse.classList.remove("active"), this.mouse.offsetWidth, this.mouse.classList.add("active")) : AK.type === OX.TouchStart ? (this.mouse.offsetWidth, this.mouse.classList.add("touch-active")) : AK.type === OX.TouchEnd ? this.mouse.classList.remove("touch-active") : iK.dispatchEvent(KK));
                break;
              case OX.TouchCancel:
                wK ? this.touchActive = !1 : this.mouse.classList.remove("touch-active");
                break;
              default:
                iK.dispatchEvent(KK)
            }
            break
          }
          case MX.Scroll:
            if (-1 === AK.id) break;
            if (this.usingVirtualDom) {
              const KK = this.virtualDom.mirror.getNode(AK.id);
              if (!KK) return this.debugNodeNotFound(AK, AK.id);
              KK.scrollData = AK;
              break
            }
            this.applyScroll(AK, wK);
            break;
          case MX.ViewportResize:
            this.emitter.emit(oX.Resize, {
              width: AK.width,
              height: AK.height
            });
            break;
          case MX.Input:
            if (-1 === AK.id) break;
            if (this.usingVirtualDom) {
              const KK = this.virtualDom.mirror.getNode(AK.id);
              if (!KK) return this.debugNodeNotFound(AK, AK.id);
              KK.inputData = AK;
              break
            }
            this.applyInput(AK);
            break;
          case MX.MediaInteraction: {
            const wK = this.usingVirtualDom ? this.virtualDom.mirror.getNode(AK.id) : this.mirror.getNode(AK.id);
            if (!wK) return this.debugNodeNotFound(AK, AK.id);
            const iK = wK,
              {
                events: pK
              } = this.service.state.context;
            this.mediaManager.mediaMutation({
              target: iK,
              timeOffset: KK.timestamp - pK[0].timestamp,
              mutation: AK
            });
            break
          }
          case MX.StyleSheetRule:
          case MX.StyleDeclaration:
            this.usingVirtualDom ? AK.styleId ? this.constructedStyleMutations.push(AK) : AK.id && (null == (pK = this.virtualDom.mirror.getNode(AK.id)) || pK.rules.push(AK)) : this.applyStyleSheetMutation(AK);
            break;
          case MX.CanvasMutation:
            if (!this.config.UNSAFE_replayCanvas) return;
            if (this.usingVirtualDom) {
              const wK = this.virtualDom.mirror.getNode(AK.id);
              if (!wK) return this.debugNodeNotFound(AK, AK.id);
              wK.canvasMutations.push({
                event: KK,
                mutation: AK
              })
            } else {
              const wK = this.mirror.getNode(AK.id);
              if (!wK) return this.debugNodeNotFound(AK, AK.id);
              pr({
                event: KK,
                mutation: AK,
                target: wK,
                imageMap: this.imageMap,
                canvasEventMap: this.canvasEventMap,
                errorHandler: this.warnCanvasMutationFailed.bind(this)
              })
            }
            break;
          case MX.Font:
            try {
              const KK = new FontFace(AK.family, AK.buffer ? new Uint8Array(JSON.parse(AK.fontSource)) : AK.fontSource, AK.descriptors);
              null == (aK = this.iframe.contentDocument) || aK.fonts.add(KK)
            } catch (XK) {
              this.warn(XK)
            }
            break;
          case MX.Selection:
            if (wK) {
              this.lastSelectionData = AK;
              break
            }
            this.applySelection(AK);
            break;
          case MX.AdoptedStyleSheet:
            this.usingVirtualDom ? this.adoptedStyleSheets.push(AK) : this.applyAdoptedStyleSheet(AK)
        }
      }
      applyMutation(KK, wK) {
        if (this.config.useVirtualDom && !this.usingVirtualDom && wK && (this.usingVirtualDom = !0, FA(this.iframe.contentDocument, this.mirror, this.virtualDom), Object.keys(this.legacy_missingNodeRetryMap).length))
          for (const rK in this.legacy_missingNodeRetryMap) try {
            const KK = this.legacy_missingNodeRetryMap[rK],
              wK = oA(KK.node, this.virtualDom, this.mirror);
            wK && (KK.node = wK)
          } catch (VK) {
            this.warn(VK)
          }
        const iK = this.usingVirtualDom ? this.virtualDom.mirror : this.mirror;
        KK.removes = KK.removes.filter((wK => !!iK.getNode(wK.id) || (this.warnNodeNotFound(KK, wK.id), !1))), KK.removes.forEach((wK => {
          var pK;
          const aK = iK.getNode(wK.id);
          if (!aK) return;
          let AK = iK.getNode(wK.parentId);
          if (!AK) return this.warnNodeNotFound(KK, wK.parentId);
          if (wK.isShadow && gX(AK) && (AK = AK.shadowRoot), iK.removeNodeFromMap(aK), AK) try {
            AK.removeChild(aK), this.usingVirtualDom && "#text" === aK.nodeName && "STYLE" === AK.nodeName && (null == (pK = AK.rules) ? void 0 : pK.length) > 0 && (AK.rules = [])
          } catch (VK) {
            if (!(VK instanceof DOMException)) throw VK;
            this.warn("parent could not remove child in mutation", AK, aK, KK)
          }
        }));
        const pK = {
            ...this.legacy_missingNodeRetryMap
          },
          aK = [],
          AK = KK => {
            var wK, AK;
            if (!this.iframe.contentDocument) return this.warn("Looks like your replayer has been destroyed.");
            let XK = iK.getNode(KK.parentId);
            if (!XK) return KK.node.type === FX.Document ? this.newDocumentQueue.push(KK) : aK.push(KK);
            KK.node.isShadow && (gX(XK) || XK.attachShadow({
              mode: "open"
            }), XK = XK.shadowRoot);
            let VK = null,
              rK = null;
            if (KK.previousId && (VK = iK.getNode(KK.previousId)), KK.nextId && (rK = iK.getNode(KK.nextId)), (KK => {
                let wK = null;
                return KK.nextId && (wK = iK.getNode(KK.nextId)), null !== KK.nextId && void 0 !== KK.nextId && -1 !== KK.nextId && !wK
              })(KK)) return aK.push(KK);
            if (KK.node.rootId && !iK.getNode(KK.node.rootId)) return;
            const QK = KK.node.rootId ? iK.getNode(KK.node.rootId) : this.usingVirtualDom ? this.virtualDom : this.iframe.contentDocument;
            if (uX(XK, iK)) return void this.attachDocumentToIframe(KK, XK);
            const WK = (KK, wK) => {
                if (!this.usingVirtualDom) {
                  Ar(KK);
                  for (const iK of this.config.plugins || []) iK.onBuild && iK.onBuild(KK, {
                    id: wK,
                    replayer: this
                  })
                }
              },
              UK = Xp(KK.node, {
                doc: QK,
                mirror: iK,
                skipChild: !0,
                hackCss: !0,
                cache: this.cache,
                afterAppend: WK
              });
            if (-1 === KK.previousId || -1 === KK.nextId) return void(pK[KK.node.id] = {
              node: UK,
              mutation: KK
            });
            const vK = iK.getMeta(XK);
            if (vK && vK.type === FX.Element && KK.node.type === FX.Text) {
              const KK = Array.isArray(XK.childNodes) ? XK.childNodes : Array.from(XK.childNodes);
              if ("textarea" === vK.tagName)
                for (const wK of KK) wK.nodeType === XK.TEXT_NODE && XK.removeChild(wK);
              else if ("style" === vK.tagName && 1 === KK.length)
                for (const wK of KK) wK.nodeType !== XK.TEXT_NODE || iK.hasNode(wK) || (UK.textContent = wK.textContent, XK.removeChild(wK))
            } else if ((null == vK ? void 0 : vK.type) === FX.Document) {
              const iK = XK;
              KK.node.type === FX.DocumentType && (null == (wK = iK.childNodes[0]) ? void 0 : wK.nodeType) === Node.DOCUMENT_TYPE_NODE && iK.removeChild(iK.childNodes[0]), "HTML" === UK.nodeName && iK.documentElement && iK.removeChild(iK.documentElement)
            }
            if (VK && VK.nextSibling && VK.nextSibling.parentNode ? XK.insertBefore(UK, VK.nextSibling) : rK && rK.parentNode ? XK.contains(rK) ? XK.insertBefore(UK, rK) : XK.insertBefore(UK, null) : XK.appendChild(UK), WK(UK, KK.node.id), this.usingVirtualDom && "#text" === UK.nodeName && "STYLE" === XK.nodeName && (null == (AK = XK.rules) ? void 0 : AK.length) > 0 && (XK.rules = []), uX(UK, this.mirror)) {
              const KK = this.mirror.getId(UK),
                wK = this.newDocumentQueue.find((wK => wK.parentId === KK));
              wK && (this.attachDocumentToIframe(wK, UK), this.newDocumentQueue = this.newDocumentQueue.filter((KK => KK !== wK)))
            }(KK.previousId || KK.nextId) && this.legacy_resolveMissingNode(pK, XK, UK, KK)
          };
        KK.adds.forEach((KK => {
          AK(KK)
        }));
        const XK = Date.now();
        for (; aK.length;) {
          const KK = cX(aK);
          if (aK.length = 0, Date.now() - XK > 500) {
            this.warn("Timeout in the loop, please check the resolve tree data:", KK);
            break
          }
          for (const wK of KK) {
            iK.getNode(wK.value.parentId) ? PX(wK, (KK => {
              AK(KK)
            })) : this.debug("Drop resolve tree since there is no parent for the root node.", wK)
          }
        }
        Object.keys(pK).length && Object.assign(this.legacy_missingNodeRetryMap, pK), HX(KK.texts).forEach((wK => {
          var pK;
          const aK = iK.getNode(wK.id);
          if (!aK) {
            if (KK.removes.find((KK => KK.id === wK.id))) return;
            return this.warnNodeNotFound(KK, wK.id)
          }
          const AK = aK.parentElement;
          if (wK.value && AK && "STYLE" === AK.tagName ? aK.textContent = Bi(wK.value, this.cache) : aK.textContent = wK.value, this.usingVirtualDom) {
            const KK = aK.parentNode;
            (null == (pK = null == KK ? void 0 : KK.rules) ? void 0 : pK.length) > 0 && (KK.rules = [])
          }
        })), KK.attributes.forEach((wK => {
          var pK;
          const aK = iK.getNode(wK.id);
          if (!aK) {
            if (KK.removes.find((KK => KK.id === wK.id))) return;
            return this.warnNodeNotFound(KK, wK.id)
          }
          for (const KK in wK.attributes)
            if ("string" === typeof KK) {
              const XK = wK.attributes[KK];
              if (null === XK) aK.removeAttribute(KK), "open" === KK && Xr(aK, wK);
              else if ("string" === typeof XK) try {
                if ("_cssText" === KK && ("LINK" === aK.nodeName || "STYLE" === aK.nodeName)) try {
                  const KK = iK.getMeta(aK),
                    pK = Xp({
                      ...KK,
                      attributes: {
                        ...KK.attributes,
                        ...wK.attributes
                      }
                    }, {
                      doc: aK.ownerDocument,
                      mirror: iK,
                      skipChild: !0,
                      hackCss: !0,
                      cache: this.cache
                    });
                  Object.assign(KK.attributes, wK.attributes);
                  const AK = aK.nextSibling,
                    XK = aK.parentNode;
                  if (pK && XK) {
                    XK.removeChild(aK), XK.insertBefore(pK, AK), iK.replace(wK.id, pK);
                    break
                  }
                } catch (AK) {}
                if ("value" === KK && "TEXTAREA" === aK.nodeName) {
                  const KK = aK;
                  KK.childNodes.forEach((wK => KK.removeChild(wK)));
                  const wK = null == (pK = aK.ownerDocument) ? void 0 : pK.createTextNode(XK);
                  wK && KK.appendChild(wK)
                } else aK.setAttribute(KK, XK);
                "rr_open_mode" === KK && "DIALOG" === aK.nodeName && Ar(aK, wK)
              } catch (VK) {
                this.warn("An error occurred may due to the checkout feature.", VK)
              } else if ("style" === KK) {
                const KK = XK,
                  wK = aK;
                for (const iK in KK)
                  if (!1 === KK[iK]) wK.style.removeProperty(iK);
                  else if (KK[iK] instanceof Array) {
                  const pK = KK[iK];
                  wK.style.setProperty(iK, pK[0], pK[1])
                } else {
                  const pK = KK[iK];
                  wK.style.setProperty(iK, pK)
                }
              }
            }
        }))
      }
      applyScroll(KK, wK) {
        var iK, pK;
        const aK = this.mirror.getNode(KK.id);
        if (!aK) return this.debugNodeNotFound(KK, KK.id);
        const AK = this.mirror.getMeta(aK);
        if (aK === this.iframe.contentDocument) null == (iK = this.iframe.contentWindow) || iK.scrollTo({
          top: KK.y,
          left: KK.x,
          behavior: wK ? "auto" : "smooth"
        });
        else if ((null == AK ? void 0 : AK.type) === FX.Document) null == (pK = aK.defaultView) || pK.scrollTo({
          top: KK.y,
          left: KK.x,
          behavior: wK ? "auto" : "smooth"
        });
        else try {
          aK.scrollTo({
            top: KK.y,
            left: KK.x,
            behavior: wK ? "auto" : "smooth"
          })
        } catch (XK) {}
      }
      applyInput(KK) {
        const wK = this.mirror.getNode(KK.id);
        if (!wK) return this.debugNodeNotFound(KK, KK.id);
        try {
          wK.checked = KK.isChecked, wK.value = KK.text
        } catch (iK) {}
      }
      applySelection(KK) {
        try {
          const wK = new Set,
            iK = KK.bv.map((KK => {
              let {
                start: iK,
                startOffset: pK,
                end: aK,
                endOffset: AK
              } = KK;
              const XK = this.mirror.getNode(iK),
                VK = this.mirror.getNode(aK);
              if (!XK || !VK) return;
              const rK = new Range;
              rK.setStart(XK, pK), rK.setEnd(VK, AK);
              const QK = XK.ownerDocument,
                WK = null == QK ? void 0 : QK.getSelection();
              return WK && wK.add(WK), {
                range: rK,
                selection: WK
              }
            }));
          wK.forEach((KK => KK.removeAllRanges())), iK.forEach((KK => {
            var wK;
            return KK && (null == (wK = KK.selection) ? void 0 : wK.addRange(KK.range))
          }))
        } catch (wK) {}
      }
      applyStyleSheetMutation(KK) {
        var wK;
        let iK = null;
        KK.styleId ? iK = this.styleMirror.getStyle(KK.styleId) : KK.id && (iK = (null == (wK = this.mirror.getNode(KK.id)) ? void 0 : wK.sheet) || null), iK && (KK.source === MX.StyleSheetRule ? this.applyStyleSheetRule(KK, iK) : KK.source === MX.StyleDeclaration && this.applyStyleDeclaration(KK, iK))
      }
      applyStyleSheetRule(KK, wK) {
        var iK, pK, aK, AK;
        if (null == (iK = KK.adds) || iK.forEach((KK => {
            let {
              rule: iK,
              index: pK
            } = KK;
            try {
              if (Array.isArray(pK)) {
                const {
                  positions: KK,
                  index: aK
                } = LX(pK), AK = IX(wK.cssRules, KK);
                null == AK || AK.insertRule(iK, aK)
              } else {
                const KK = void 0 === pK ? void 0 : Math.min(pK, wK.cssRules.length);
                null == wK || wK.insertRule(iK, KK)
              }
            } catch (aK) {}
          })), null == (pK = KK.removes) || pK.forEach((KK => {
            let {
              index: iK
            } = KK;
            try {
              if (Array.isArray(iK)) {
                const {
                  positions: KK,
                  index: pK
                } = LX(iK), aK = IX(wK.cssRules, KK);
                null == aK || aK.deleteRule(pK || 0)
              } else null == wK || wK.deleteRule(iK)
            } catch (pK) {}
          })), "string" === typeof KK.replace) try {
          null == (aK = wK.replace) || aK.call(wK, KK.replace)
        } catch (XK) {}
        if ("string" === typeof KK.replaceSync) try {
          null == (AK = wK.replaceSync) || AK.call(wK, KK.replaceSync)
        } catch (XK) {}
      }
      applyStyleDeclaration(KK, wK) {
        if (KK.set) {
          const iK = IX(wK.rules, KK.index);
          (null == iK ? void 0 : iK.style) && iK.style.setProperty(KK.set.property, KK.set.value, KK.set.priority)
        }
        if (KK.remove) {
          const iK = IX(wK.rules, KK.index);
          (null == iK ? void 0 : iK.style) && iK.style.removeProperty(KK.remove.property)
        }
      }
      applyAdoptedStyleSheet(KK) {
        var wK;
        const iK = this.mirror.getNode(KK.id);
        if (!iK) return;
        null == (wK = KK.styles) || wK.forEach((KK => {
          var wK;
          let pK = null,
            aK = null;
          if (gX(iK) ? aK = (null == (wK = iK.ownerDocument) ? void 0 : wK.defaultView) || null : "#document" === iK.nodeName && (aK = iK.defaultView), aK) try {
            pK = new aK.CSSStyleSheet, this.styleMirror.add(pK, KK.styleId), this.applyStyleSheetRule({
              source: MX.StyleSheetRule,
              adds: KK.rules
            }, pK)
          } catch (AK) {}
        }));
        let pK = 0;
        const aK = (KK, wK) => {
          const iK = wK.map((KK => this.styleMirror.getStyle(KK))).filter((KK => null !== KK));
          gX(KK) ? KK.shadowRoot.adoptedStyleSheets = iK : "#document" === KK.nodeName && (KK.adoptedStyleSheets = iK), iK.length !== wK.length && pK < 10 && (setTimeout((() => aK(KK, wK)), 0 + 100 * pK), pK++)
        };
        aK(iK, KK.styleIds)
      }
      legacy_resolveMissingNode(KK, wK, iK, pK) {
        const {
          previousId: aK,
          nextId: AK
        } = pK, XK = aK && KK[aK], VK = AK && KK[AK];
        if (XK) {
          const {
            node: pK,
            mutation: aK
          } = XK;
          wK.insertBefore(pK, iK), delete KK[aK.node.id], delete this.legacy_missingNodeRetryMap[aK.node.id], (aK.previousId || aK.nextId) && this.legacy_resolveMissingNode(KK, wK, pK, aK)
        }
        if (VK) {
          const {
            node: pK,
            mutation: aK
          } = VK;
          wK.insertBefore(pK, iK.nextSibling), delete KK[aK.node.id], delete this.legacy_missingNodeRetryMap[aK.node.id], (aK.previousId || aK.nextId) && this.legacy_resolveMissingNode(KK, wK, pK, aK)
        }
      }
      moveAndHover(KK, wK, iK, pK, aK) {
        const AK = this.mirror.getNode(iK);
        if (!AK) return this.debugNodeNotFound(aK, iK);
        const XK = qX(AK, this.iframe),
          VK = KK * XK.absoluteScale + XK.x,
          rK = wK * XK.absoluteScale + XK.y;
        this.mouse.style.left = `${VK}px`, this.mouse.style.top = `${rK}px`, pK || this.drawMouseTail({
          x: VK,
          y: rK
        }), this.hoverElements(AK)
      }
      drawMouseTail(KK) {
        if (!this.mouseTail) return;
        const {
          lineCap: wK,
          lineWidth: iK,
          strokeStyle: pK,
          duration: aK
        } = !0 === this.config.mouseTail ? Qr : Object.assign({}, Qr, this.config.mouseTail), AK = () => {
          if (!this.mouseTail) return;
          const KK = this.mouseTail.getContext("2d");
          KK && this.tailPositions.length && (KK.clearRect(0, 0, this.mouseTail.width, this.mouseTail.height), KK.beginPath(), KK.lineWidth = iK, KK.lineCap = wK, KK.strokeStyle = pK, KK.moveTo(this.tailPositions[0].x, this.tailPositions[0].y), this.tailPositions.forEach((wK => KK.lineTo(wK.x, wK.y))), KK.stroke())
        };
        this.tailPositions.push(KK), AK(), setTimeout((() => {
          this.tailPositions = this.tailPositions.filter((wK => wK !== KK)), AK()
        }), aK / this.speedService.state.context.timer.speed)
      }
      hoverElements(KK) {
        var wK;
        null == (wK = this.lastHoveredRootNode || this.iframe.contentDocument) || wK.querySelectorAll(".\\:hover").forEach((KK => {
          KK.classList.remove(":hover")
        })), this.lastHoveredRootNode = KK.getRootNode();
        let iK = KK;
        for (; iK;) iK.classList && iK.classList.add(":hover"), iK = iK.parentElement
      }
      isUserInteraction(KK) {
        return KK.type === JX.IncrementalSnapshot && (KK.data.source > MX.Mutation && KK.data.source <= MX.Input)
      }
      backToNormal() {
        this.nextUserInteractionEvent = null, this.speedService.state.matches("normal") || (this.speedService.send({
          type: "BACK_TO_NORMAL"
        }), this.emitter.emit(oX.SkipEnd, {
          speed: this.speedService.state.context.normalSpeed
        }))
      }
      warnNodeNotFound(KK, wK) {
        this.warn(`Node with id '${wK}' not found. `, KK)
      }
      warnCanvasMutationFailed(KK, wK) {
        this.warn("Has error on canvas update", wK, "canvas mutation:", KK)
      }
      debugNodeNotFound(KK, wK) {
        this.debug(`Node with id '${wK}' not found. `, KK)
      }
      warn() {
        if (this.config.showWarning) {
          for (var KK = arguments.length, wK = new Array(KK), iK = 0; iK < KK; iK++) wK[iK] = arguments[iK];
          this.config.logger.warn(rr, ...wK)
        }
      }
      debug() {
        if (this.config.showDebug) {
          for (var KK = arguments.length, wK = new Array(KK), iK = 0; iK < KK; iK++) wK[iK] = arguments[iK];
          this.config.logger.log(rr, ...wK)
        }
      }
    }
    const {
      addCustomEvent: vr
    } = JV, {
      freezePage: sr
    } = JV, {
      takeFullSnapshot: jr
    } = JV
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);